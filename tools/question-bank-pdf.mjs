import { zipSync } from './vendor/fflate/browser.js';

const mmPerPixel = 25.4 / 96;
const margin = { top: 10, side: 11, bottom: 21 };
const contentWidth = 210 - 2 * margin.side;

async function prepareSheet(sheet, imageProxy, imageBlobs, signal) {
  if (window.katex) sheet.querySelectorAll('.tex').forEach(window.lmDocument.renderExportMath);
  const images = [...sheet.querySelectorAll('img')];
  const requestSignal = AbortSignal.any?.([signal, AbortSignal.timeout(25000)]) || signal;
  const loads = images.map(async (image) => {
    image.loading = 'eager';
    const url = new URL(image.currentSrc || image.src);
    if (url.protocol === 'https:' && url.origin !== location.origin) {
      const key = url.href;
      if (!imageBlobs.has(key)) {
        const asset = url.origin === 'https://tai-lieu.lemonmath.com' && imageProxy ?
          new URL(imageProxy, document.baseURI) : url;
        if (asset !== url) asset.searchParams.set('path', url.pathname);
        imageBlobs.set(key, fetch(asset, { credentials: 'omit', signal: requestSignal }).then(async (response) => {
          if (!response.ok) throw new Error('Could not load a worksheet image');
          return URL.createObjectURL(await response.blob());
        }));
      }
      image.removeAttribute('srcset');
      image.src = await imageBlobs.get(key);
    }
    await image.decode();
  });
  sheet.getBoundingClientRect();
  await Promise.all([document.fonts.ready, ...loads]);
  signal.throwIfAborted();
}

function pdfFile(PDF, title) {
  const pdf = new PDF({ unit: 'mm', format: 'a4', compress: true });
  pdf.setProperties({ title });
  return { pdf, pages: 0 };
}

function elementBox(rect, page, unit, offsetX) {
  return {
    x: offsetX + (rect.left - page.left) * unit,
    y: margin.top + (rect.top - page.top) * unit,
    width: rect.width * unit,
    height: rect.height * unit
  };
}

const renderedHeight = (page) => Math.max(Math.ceil(page.getBoundingClientRect().height), page.scrollHeight);

async function capturePage(page, stage, signal, shot, contentHeight) {
  signal.throwIfAborted();
  const box = page.getBoundingClientRect();
  const height = renderedHeight(page);
  const width = Math.max(Math.ceil(box.width), page.scrollWidth);
  // Include overflowing math and fit an oversized question within the paper margins.
  const unit = Math.min(mmPerPixel, contentHeight / height, contentWidth / width);
  const x = margin.side + (contentWidth - width * unit) / 2;
  const links = [...page.querySelectorAll('.qb-sheet-qr a[href]')].flatMap((anchor) =>
    [...anchor.getClientRects()].map((rect) => ({ ...elementBox(rect, box, unit, x), url: anchor.href }))
  );
  const qr = page.querySelector('.qb-sheet-qr img');
  const canvas = await shot(page, {
    backgroundColor: '#fff', scale: 2 * unit / mmPerPixel, width, height,
    scrollX: 0, scrollY: 0, windowHeight: Math.max(window.innerHeight, height),
    logging: false, useCORS: true, imageTimeout: 20000,
    ignoreElements: (element) => element.parentElement === document.body && element !== stage
  });
  try {
    signal.throwIfAborted();
    const image = canvas.toDataURL('image/jpeg', .96);
    if (!image.startsWith('data:image/jpeg;')) throw new Error('Could not render the page');
    return {
      image, x, y: margin.top, width: width * unit, height: height * unit,
      links, qr: qr && { ...elementBox(qr.getBoundingClientRect(), box, unit, x), src: qr.src }
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

function writePage(file, shot) {
  const { pdf } = file;
  if (file.pages) pdf.addPage();
  file.pages += 1;
  pdf.addImage(shot.image, 'JPEG', shot.x, shot.y, shot.width, shot.height);
  if (shot.qr) {
    const { src, x, y, width, height } = shot.qr;
    pdf.addImage(src, 'PNG', x, y, width, height);
  }
  for (const { x, y, width, height, url } of shot.links) pdf.link(x, y, width, height, { url });
}

function placeStudentQr(page, questions, qr, layoutWorksheet, overflows) {
  page.append(qr);
  if (!overflows(page)) return true;

  const qrWidth = qr.querySelector('img').getBoundingClientRect().width;
  const tail = document.createElement('div');
  tail.className = 'qb-sheet-qr-tail';
  tail.style.gridTemplateColumns = `minmax(0, 1fr) ${qrWidth}px`;
  const tailQuestions = document.createElement('div');
  tail.append(tailQuestions, qr);
  page.append(tail);

  // Keep the QR at its original print size and try it beside the last few questions.
  for (let index = questions.length - 1; index >= 0; index -= 1) {
    const question = questions[index];
    if (!question.classList.contains('qb-sheet-question') || questions[index - 1]?.hasAttribute('data-kwn')) break;
    question.remove();
    tailQuestions.prepend(question.cloneNode(true));
    layoutWorksheet?.(tailQuestions, { resizeFigures: false });
    if (!overflows(page) && tailQuestions.scrollWidth <= tailQuestions.clientWidth) return true;
  }
  page.replaceChildren(...questions);
  return false;
}

async function fillPages(page, blocks, flush, overflows) {
  let group = [];
  for (const block of blocks) {
    group.push(block);
    if (block.hasAttribute('data-kwn')) continue;
    const hasOtherContent = Boolean(page.firstElementChild);
    page.append(...group);
    if (hasOtherContent && overflows(page)) {
      group.forEach((element) => element.remove());
      await flush();
      page.replaceChildren(...group);
    }
    group = [];
  }
}

async function renderWorksheetPdfs({ sheet, qr, mode, title, layoutWorksheet, signal, imageProxy, onStage, footer }) {
  const contentHeight = 297 - margin.top - margin.bottom;
  const overflows = (page) => renderedHeight(page) * mmPerPixel > contentHeight;
  const { PDF, shot } = await window.lmDocument.pdfLibraries();
  signal.throwIfAborted();
  const stage = document.createElement('div');
  stage.className = 'qb-pdf-render';
  stage.setAttribute('aria-hidden', 'true');
  stage.inert = true;
  const page = document.createElement('section');
  page.className = 'qb-print';
  page.style.width = contentWidth + 'mm';
  sheet.style.width = page.style.width;
  stage.append(sheet);
  document.body.append(stage);
  const imageBlobs = new Map();
  try {
    if (qr) sheet.append(qr);
    await prepareSheet(sheet, imageProxy, imageBlobs, signal);
    layoutWorksheet?.(sheet);
    qr?.remove();
    const solutions = sheet.querySelector(':scope > .qb-sheet-solutions');
    const questions = [...sheet.children].filter((block) => block !== solutions);
    stage.replaceChildren(page);
    const student = mode !== 'teacher' && pdfFile(PDF, title);
    const teacher = mode !== 'student' && pdfFile(PDF, title);
    const capture = () => capturePage(page, stage, signal, shot, contentHeight);
    onStage('questions');
    await fillPages(page, questions, async () => {
      const printed = await capture();
      if (student) writePage(student, printed);
      if (teacher) writePage(teacher, printed);
    }, overflows);
    if (student && qr) {
      const lastQuestions = [...page.children];
      if (!placeStudentQr(page, lastQuestions, qr, layoutWorksheet, overflows)) {
        writePage(student, await capture());
        page.replaceChildren(qr);
      }
      writePage(student, await capture());
      page.replaceChildren(...lastQuestions);
    } else if (student) writePage(student, await capture());
    if (teacher) {
      onStage('answers');
      writePage(teacher, await capture());
      page.replaceChildren();
      const finishAnswers = async () => writePage(teacher, await capture());
      await fillPages(page, [...solutions.children], finishAnswers, overflows);
      await finishAnswers();
    }
    if (footer) {
      for (const file of [student, teacher]) {
        signal.throwIfAborted();
        if (file) await window.lmDocument.addPdfFooters(file.pdf, footer, getComputedStyle(page));
      }
    }
    return { student, teacher };
  } finally {
    stage.remove();
    for (const url of imageBlobs.values()) url.then((address) => URL.revokeObjectURL(address), () => {});
  }
}

export async function worksheetPdfFile(options) {
  const { student, teacher } = await renderWorksheetPdfs(options);
  const pdf = (student || teacher).pdf;
  return new Blob([pdf.output('arraybuffer')], { type: 'application/pdf' });
}

export async function worksheetPdfPair(options) {
  const { student, teacher } = await renderWorksheetPdfs(options);
  const files = {
    [options.names.student]: new Uint8Array(student.pdf.output('arraybuffer')),
    [options.names.teacher]: new Uint8Array(teacher.pdf.output('arraybuffer'))
  };
  return new Blob([zipSync(files, { level: 0 })], { type: 'application/zip' });
}
