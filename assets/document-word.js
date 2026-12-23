import { strToU8, zipSync } from './vendor/fflate/browser.js';

const word = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const math = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
const officeRels = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const packageRels = 'http://schemas.openxmlformats.org/package/2006/relationships';
const drawing = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const contentWidth = 10658; // A4 minus two 11 mm margins, in twips
const wordBodyExcluded = '.lm-doc-brand,.lm-doc-footer,.qb-sheet-qr,.ws-qrbox';
const wp = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing';
const pic = 'http://schemas.openxmlformats.org/drawingml/2006/picture';
const escape = (value) => String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
  .replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
const tag = (node) => node.localName;
const matches = (node, selector) => node.nodeType === 1 && node.matches(selector);
const blockSelector = 'address,article,aside,blockquote,dd,div,dl,dt,figcaption,figure,footer,h1,h2,h3,h4,h5,h6,header,hr,main,ol,p,pre,section,table,ul,.katex-display,.lm-doc-exam strong,.lm-doc-exam em';

function run(value, format = {}) {
  if (!value) return '';
  const props = `${format.font ? `<w:rFonts w:ascii="${format.font}" w:hAnsi="${format.font}"/>` : ''}${format.bold ? '<w:b/>' : ''}${format.italic ? '<w:i/>' : ''}${format.color ? `<w:color w:val="${format.color}"/>` : ''}${format.size ? `<w:sz w:val="${format.size}"/>` : ''}${format.underline ? '<w:u w:val="single"/>' : ''}${format.script ? `<w:vertAlign w:val="${format.script}"/>` : ''}`;
  return `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${escape(value)}</w:t></w:r>`;
}

function paragraph(content, { style, center, keep, right, compact } = {}) {
  const spacing = compact ? '<w:spacing w:before="0" w:after="0" w:line="288" w:lineRule="auto"/>' : '';
  const properties = `${style ? `<w:pStyle w:val="${style}"/>` : ''}${keep ? '<w:keepNext/>' : ''}${spacing}${center ? '<w:jc w:val="center"/>' : right ? '<w:jc w:val="right"/>' : ''}`;
  return `<w:p>${properties ? `<w:pPr>${properties}</w:pPr>` : ''}${content}</w:p>`;
}

const questionEndParagraph = '<w:p><w:pPr><w:keepNext w:val="0"/><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>';

const mathRun = (value, plain = false) => `<m:r>${plain ? '<m:rPr><m:sty m:val="p"/></m:rPr>' : ''}<m:t xml:space="preserve">${escape(value)}</m:t></m:r>`;
const argument = (name, content = '') => `<m:${name}>${content}</m:${name}>`;
function mathNode(node) {
  if (!node) return '';
  const children = [...node.children];
  const [base, second, third] = children;
  const at = (index) => mathNode(children[index]);
  const wrap = (name, child) => argument(name, mathNode(child));
  const flatten = () => children.map(mathNode).join('');
  switch (tag(node)) {
    case 'annotation': case 'annotation-xml': return '';
    case 'mi': case 'mn': case 'mo': case 'mtext': case 'ms':
      if (children.length) return flatten();
      return mathRun(node.textContent, tag(node) === 'mtext' || node.getAttribute('mathvariant') === 'normal');
    case 'mspace': return mathRun(' ');
    case 'mfrac':
      return `<m:f>${parseFloat(node.getAttribute('linethickness')) === 0 ? '<m:fPr><m:type m:val="noBar"/></m:fPr>' : ''}${wrap('num', base)}${wrap('den', second)}</m:f>`;
    case 'msqrt': return `<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/>${argument('e', flatten())}</m:rad>`;
    case 'mroot': return `<m:rad>${wrap('deg', second)}${wrap('e', base)}</m:rad>`;
    case 'msup': return `<m:sSup>${wrap('e', base)}${wrap('sup', second)}</m:sSup>`;
    case 'msub': return `<m:sSub>${wrap('e', base)}${wrap('sub', second)}</m:sSub>`;
    case 'msubsup': return `<m:sSubSup>${wrap('e', base)}${wrap('sub', second)}${wrap('sup', third)}</m:sSubSup>`;
    case 'mover': {
      const accent = { '¯': '\u0305', '‾': '\u0305', '^': '\u0302', 'ˆ': '\u0302', '~': '\u0303', '˜': '\u0303', '→': '\u20d7', '\u20d7': '\u20d7', '←': '\u20d6', '˙': '\u0307', '¨': '\u0308', 'ˇ': '\u030c' }[second?.textContent];
      if (accent) return `<m:acc><m:accPr><m:chr m:val="${accent}"/></m:accPr>${wrap('e', base)}</m:acc>`;
      return `<m:limUpp>${wrap('e', base)}${wrap('lim', second)}</m:limUpp>`;
    }
    case 'munder': return `<m:limLow>${wrap('e', base)}${wrap('lim', second)}</m:limLow>`;
    case 'munderover': return `<m:limUpp>${argument('e', `<m:limLow>${wrap('e', base)}${wrap('lim', second)}</m:limLow>`)}${wrap('lim', third)}</m:limUpp>`;
    case 'mtable': return `<m:m>${flatten()}</m:m>`;
    case 'mtr': return `<m:mr>${flatten()}</m:mr>`;
    case 'mtd': return argument('e', flatten());
    case 'mfenced': {
      const left = node.getAttribute('open') ?? '(', right = node.getAttribute('close') ?? ')';
      return `<m:d><m:dPr><m:begChr m:val="${escape(left)}"/><m:endChr m:val="${escape(right)}"/></m:dPr>${children.map((_, i) => argument('e', at(i))).join('')}</m:d>`;
    }
    case 'mphantom': return `<m:phant>${argument('e', flatten())}</m:phant>`;
    default: return flatten();
  }
}

// a fraction written in the words of a page (tools/plain-fractions.js): <lm-fr><lm-n>2</lm-n><lm-s>/</lm-s><lm-d>5</lm-d></lm-fr>
function wordFraction(node) {
  if (node.nodeType === 3) return mathRun(node.textContent, true);
  if (tag(node) !== 'lm-fr') return [...node.childNodes].map(wordFraction).join('');
  return `<m:f>${argument('num', wordFraction(node.querySelector('lm-n')))}${argument('den', wordFraction([...node.children].pop()))}</m:f>`;
}

async function png(source, maxWidth, maxHeight, enlarge) {
  const image = new Image();
  image.src = source;
  await image.decode();
  const width = image.naturalWidth, height = image.naturalHeight;
  const ratio = Math.min(1, 1350 / width, 1350 / height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  const bytes = Uint8Array.from(atob(canvas.toDataURL('image/png').split(',')[1]), (char) => char.charCodeAt(0));
  const size = Math.min(maxWidth / width, maxHeight / height, enlarge ? Infinity : 1);
  return { bytes, width: Math.round(width * size * 9525), height: Math.round(height * size * 9525) };
}

async function imageFile(node, proxy) {
  const isSvg = tag(node) === 'svg';
  let blob;
  if (isSvg) {
    const svg = node.cloneNode(true);
    if (!svg.hasAttribute('width') || !svg.hasAttribute('height')) {
      const { width, height } = node.viewBox.baseVal;
      svg.setAttribute('width', width || 450);
      svg.setAttribute('height', height || 240);
    }
    blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
  } else {
    const url = new URL(node.currentSrc || node.src, document.baseURI);
    let source = url;
    if (proxy && url.origin === 'https://tai-lieu.lemonmath.com') {
      source = new URL(proxy, document.baseURI);
      source.searchParams.set('path', url.pathname);
    }
    // one more try after a short wait: a figure must never be dropped from the file because of one network hiccup
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await fetch(source, { signal: AbortSignal.timeout(25000) });
        if (!response.ok) throw new Error('Could not download a document image');
        blob = await response.blob();
        break;
      } catch (error) {
        if (attempt) throw error;
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
    }
  }
  const url = URL.createObjectURL(blob);
  try {
    const rect = node.getBoundingClientRect();
    // width="…" is the size the picture had in its source (a formula picture from Word is text-sized)
    const width = !isSvg && Number(node.getAttribute('width')) || rect.width || 450;
    return await png(url, Math.min(width, 500), 246);
  } finally { URL.revokeObjectURL(url); }
}

function picture(image) {
  const { id, width, height, alt, lower } = image;
  return `<w:r>${lower ? `<w:rPr><w:position w:val="-${lower}"/></w:rPr>` : ''}<w:drawing><wp:inline><wp:extent cx="${width}" cy="${height}"/><wp:docPr id="${id}" name="Image ${id}" descr="${escape(alt)}"/>
    <a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>
      <pic:nvPicPr><pic:cNvPr id="${id}" name="Image ${id}"/><pic:cNvPicPr/></pic:nvPicPr>
      <pic:blipFill><a:blip r:embed="rIdImage${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
      <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${width}" cy="${height}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>
    </pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}

async function measureWorksheetLayout(sections) {
  const blocks = sections.flat();
  const lists = blocks.flatMap((block) => [...block.querySelectorAll('.qb-sheet-content > .qb-options')])
    .filter((list) => list.childElementCount === 4 && list.firstElementChild.firstElementChild?.textContent === 'A.');
  const tables = blocks.flatMap((block) => [...block.querySelectorAll(':is(.qb-sheet-question, .qb-sheet-answer) table')])
    .filter((table) => {
      const count = table.rows[0]?.cells.length;
      return count >= 8 && [...table.rows].every((row) => row.cells.length === count &&
        [...row.cells].every((cell) => cell.colSpan === 1 && cell.rowSpan === 1 && !cell.childElementCount));
    });
  const columns = new Map(), formulaImages = new Map(), tableWidths = new Map();
  if (!lists.length && !tables.length) return { columns, formulaImages, tableWidths };

  // Word's default table cell margins are 108 twips on each side.
  const cellWidth = (count) => (contentWidth / count - 2 * 108) / 15;
  // Allow room for the label and for Word's math font to be wider than KaTeX.
  const mathWidth = (count) => (cellWidth(count) - 28) * .9;
  const stage = document.createElement('div');
  stage.className = 'qb-pdf-render';
  stage.inert = true;
  const sheet = document.createElement('section');
  sheet.className = 'qb-print';
  const copies = lists.map((list) => list.cloneNode(true));
  for (const list of copies) {
    for (const option of list.children) option.style.width = 'max-content';
  }
  sheet.append(...copies);
  const tableCopies = document.createElement('div');
  tableCopies.className = 'qb-sheet-question';
  tableCopies.style.width = `${contentWidth / 15}px`;
  tableCopies.append(...tables.map((table) => table.cloneNode(true)));
  if (tables.length) sheet.append(tableCopies);
  stage.append(sheet);
  document.body.append(stage);
  try {
    // Lay out the options so the worksheet font starts loading before measuring.
    stage.getBoundingClientRect();
    await document.fonts.ready;
    for (const [index, table] of tables.entries()) {
      const copy = tableCopies.children[index];
      if (copy.getBoundingClientRect().width > contentWidth / 15 + 1) continue;
      const { left, width } = copy.rows[0].getBoundingClientRect();
      let end = 0;
      tableWidths.set(table, [...copy.rows[0].cells].map((cell, col, cells) => {
        const next = col === cells.length - 1 ? contentWidth : Math.round((cell.getBoundingClientRect().right - left) * contentWidth / width);
        const span = next - end;
        end = next;
        return span;
      }));
    }
    for (const [index, list] of lists.entries()) {
      const copy = copies[index];
      const formulas = [...copy.querySelectorAll('.katex')];
      const widths = formulas.map((formula) => formula.getBoundingClientRect().width);
      const widest = Math.max(0, ...widths);
      const compact = widest <= mathWidth(4) && [...copy.children].every((option) =>
        option.getBoundingClientRect().width <= cellWidth(4) && !option.querySelector('img,svg:not(.katex-html *)'));
      columns.set(list, compact ? 4 : widest > mathWidth(2) ? 1 : 2);
      if (widest <= mathWidth(1)) continue;

      // Word can clip a single equation even in a full-width cell.
      const originals = [...list.querySelectorAll('.katex')];
      const { shot } = await window.lmDocument.pdfLibraries();
      for (const [i, formula] of formulas.entries()) {
        if (widths[i] <= mathWidth(1)) continue;
        const canvas = await shot(formula, { scale: 2, backgroundColor: null, logging: false });
        const image = await png(canvas.toDataURL('image/png'), cellWidth(1) - 28, 246);
        formulaImages.set(originals[i], image);
      }
    }
    return { columns, formulaImages, tableWidths };
  } finally {
    stage.remove();
  }
}

function documentBody(sections, images, optionColumns, tableWidths) {
  // <p class="img-p"> (tools/render.js), or any paragraph with pictures and no text
  function figureParagraph(node) {
    return node.matches('.img-p') || (node.querySelector('img,svg:not(.katex svg)') &&
      ![...node.childNodes].some((child) => !images.has(child) && child.textContent.trim()));
  }
  function inline(node, format) {
    if (node.nodeType === 3) return run(node.textContent.replace(/[\t\r\n ]+/g, ' '), format);
    if (node.nodeType !== 1 || node.matches('[hidden],script,style,template,.katex-html')) return '';
    if (images.has(node)) return picture(images.get(node));
    if (node.matches('.katex') || tag(node) === 'math') {
      const equation = node.matches('.katex') ? node.querySelector('math') : node;
      if (equation) return `<m:oMath>${mathNode(equation)}</m:oMath>`;
    }
    if (tag(node) === 'lm-fr') return `<m:oMath>${wordFraction(node)}</m:oMath>`;
    if (tag(node) === 'br') return '<w:r><w:br/></w:r>';
    if (node.matches('.tq-fields i,.tq-ans i,.ws-fields i,.ws-info i,.qb-sheet-student i,.ws-line')) return run(node.matches('.s,.ws-info i,.ws-line,.qb-sheet-student span:not(:first-child) i') ? ' .............. ' : ' ................................................ ', format);
    if (node.matches('.tq-tf td i')) return run('☐', format);
    const options = { ...format };
    if (node.matches('b,strong')) options.bold = true;
    if (node.matches('em,i')) options.italic = true;
    if (node.matches('sup,sub')) options.script = tag(node) === 'sup' ? 'superscript' : 'subscript';
    return inlineContent(node, options);
  }
  function inlineContent(node, format = {}) {
    return [...node.childNodes].map((child) => inline(child, format)).join('');
  }
  function groups(node, center) {
    let result = '', line = '';
    for (const child of node.childNodes) {
      if (images.has(child) || matches(child, blockSelector)) {
        if (line && child.matches('p') && child.previousElementSibling?.matches('b') && !figureParagraph(child) &&
            node.matches('.tq-stem,.tq-statements > div,.qb-sheet-content') && !child.querySelector('svg:not(.katex-html *),.katex-display')) {
          line += inlineContent(child);
          continue;
        }
        if (line && node.matches('.qb-options li') && child.matches('div') &&
            !child.querySelector('img,svg:not(.katex-html *),figure,table,ul,ol,blockquote,pre,div,p ~ p')) {
          // KaTeX uses SVG for accents, which Word exports as part of the inline equation.
          line += run('\u00a0') + inlineContent(child);
          continue;
        }
        if (line) result += paragraph(line, { center });
        line = '';
        result += block(child, center);
      } else if (child.nodeType !== 3 || child.textContent.trim() || line) line += inline(child, {});
    }
    return result + (line ? paragraph(line, { center }) : '');
  }
  function keepWithNext(content) {
    return content.replace(/<w:p>(?:<w:pPr>(<w:pStyle[^>]+\/>)?(.*?)<\/w:pPr>)?/g,
      (start, style = '', properties = '') => properties.includes('<w:keepNext/>') ? start :
        `<w:p><w:pPr>${style}<w:keepNext/>${properties}</w:pPr>`);
  }
  function table(rows, center = false, bordered = false, proportions, measuredWidths, keepRows = false, lines) {
    if (!rows.length) return '';
    const columns = Math.max(...rows.map((row) => row.reduce((count, cell) => count + cell.span, 0)));
    if (!columns) return '';
    const widths = measuredWidths || Array.from({ length: columns }, (_, i) => Math.floor(contentWidth * (proportions?.[i] ?? 1 / columns)));
    const margins = measuredWidths ? '<w:tblCellMar><w:top w:w="28" w:type="dxa"/><w:left w:w="52" w:type="dxa"/><w:bottom w:w="28" w:type="dxa"/><w:right w:w="52" w:type="dxa"/></w:tblCellMar>' : '';
    const borders = lines ? lines.table : bordered ? '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']
      .map((edge) => `<w:${edge} w:val="single" w:sz="4" w:color="B0B0B0"/>`).join('') + '</w:tblBorders>' : '';
    const grid = `<w:tblGrid>${widths.map((width) => `<w:gridCol w:w="${width}"/>`).join('')}</w:tblGrid>`;
    const cells = (row, keep, r) => {
      let column = 0;
      return row.map(({ node, span, merge }) => {
        const width = widths.slice(column, column + span).reduce((sum, size) => sum + size, 0);
        column += span;
        const code = node?.matches('.tq-code');
        const at = column - span, middle = lines ? lines.center(at, r) : center;
        const content = measuredWidths && node ? paragraph(inlineContent(node, { size: 22, bold: tag(node) === 'th' }), { center, compact: true })
          : code ? paragraph(inline(node, { bold: true }), { center: true }) : (node && groups(node, middle)) || '<w:p/>';
        const gridSpan = span > 1 ? `<w:gridSpan w:val="${span}"/>` : '';
        const vertical = merge ? `<w:vMerge w:val="${merge}"/>` : '';
        const border = lines ? lines.cell(at, r) : code ? '<w:tcBorders><w:top w:val="single" w:sz="6"/><w:left w:val="single" w:sz="6"/><w:bottom w:val="single" w:sz="6"/><w:right w:val="single" w:sz="6"/></w:tcBorders><w:vAlign w:val="bottom"/>' : '';
        const body = content.endsWith('</w:tbl>') ? content + '<w:p></w:p>' : content;
        return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${gridSpan}${vertical}${border}</w:tcPr>${keep ? keepWithNext(body) : body}</w:tc>`;
      }).join('');
    };
    return `<w:tbl><w:tblPr><w:tblW w:w="${contentWidth}" w:type="dxa"/>${borders}<w:tblLayout w:type="fixed"/>${margins}</w:tblPr>${grid}${rows.map((row, index) =>
      `<w:tr><w:trPr><w:cantSplit/>${lines?.header && !index ? '<w:tblHeader/>' : ''}</w:trPr>${cells(row, keepRows && index < rows.length - 1, index)}</w:tr>`).join('')}</w:tbl>`;
  }
  // The mark scheme (paper-download.js markTable) comes as one table per part, so that the page breaks fall
  // between parts; Word gets them back as one table, header row repeated on every page. Rules: solid between
  // questions, dashed between the parts of a question (none in the Câu column), none between the steps of a part.
  // Câu, Ý and Điểm are centred.
  function keyTable(tables) {
    const rows = [], ends = [], head = tables[0].matches('.kt-head');
    tables.forEach((part) => tableRows(part).forEach((row, i, all) => {
      rows.push(row);
      ends.push(i < all.length - 1 ? '' : part.matches('.kt-head,.kt-endq') ? 'solid' : 'dashed');
    }));
    const solid = 'w:val="single" w:sz="4" w:color="555555"', dashed = 'w:val="dashed" w:sz="4" w:color="888888"', none = 'w:val="nil"';
    const lines = {
      table: `<w:tblBorders><w:top ${solid}/><w:left ${solid}/><w:bottom ${solid}/><w:right ${solid}/><w:insideH ${none}/><w:insideV ${solid}/></w:tblBorders>`,
      cell: (column, r) => !ends[r] ? '' : `<w:tcBorders><w:bottom ${ends[r] === 'solid' ? solid : column ? dashed : none}/></w:tcBorders>`,
      center: (column, r) => (head && !r) || column !== 2,
      header: head
    };
    return table(rows, false, true, [.14, .07, .68, .11], undefined, false, lines);
  }
  function tableRows(node) {
    const active = new Map();
    return [...node.rows].map((row) => {
      const cells = [...row.cells], output = [];
      let column = 0;
      while (cells.length || [...active.keys()].some((index) => index >= column)) {
        if (active.has(column)) {
          const span = active.get(column);
          output.push({ span: span.span, merge: 'continue' });
          if (--span.rows === 0) active.delete(column);
          column += span.span;
        } else {
          const cell = cells.shift();
          const span = cell?.colSpan || 1;
          const merge = cell?.rowSpan > 1 ? 'restart' : '';
          if (merge) active.set(column, { span, rows: cell.rowSpan - 1 });
          output.push({ node: cell, span, merge });
          column += span;
        }
      }
      return output;
    });
  }
  function block(node, center = false) {
    if (!node || node.matches('[hidden],script,style,template,' + wordBodyExcluded)) return '';
    const name = tag(node);
    if (node.matches('.lm-doc-page-count')) {
      const [before, after] = node.textContent.split(/\d+/);
      return paragraph(run(before, { italic: true }) + field('SECTIONPAGES') + run(after, { italic: true }), { center: true });
    }
    if (node.matches('.lm-doc-exam strong,.lm-doc-exam em')) {
      return paragraph(inline(node, { underline: node.matches('.lm-doc-authority') }), { center: true });
    }
    if (node.matches('.lm-doc-ending')) return paragraph(run('—————— ' + node.textContent + ' ——————', { bold: true }), { center: true });
    if (node.matches('.lm-doc-part')) {
      const note = node.querySelector(':scope > span');
      const title = paragraph(run(note ? node.firstChild.textContent : node.textContent, { bold: true }), { style: 'Heading2', keep: true });
      return title + (note ? paragraph(inlineContent(note), { keep: true }) : '');
    }
    if (node.matches('.tq-q,.ws-qi,.ws-ex,.qb-sheet-question')) {
      const content = groups(node, center);
      // Word keeps the linked paragraphs together when they fit on a page.
      // An oversized question can flow across pages without a non-splitting outer table.
      const paragraphs = [...content.matchAll(/<w:p>/g)];
      // Large keep-with-next chains can strand the worksheet header on a page by itself.
      if (paragraphs.length > 24) return content;
      const last = paragraphs.at(-1)?.index ?? 0;
      // Word can carry the keep chain past a table even when its last cell is unlinked.
      const end = content.endsWith('</w:tbl>') ? questionEndParagraph : '';
      return keepWithNext(content.slice(0, last)) + content.slice(last) + end;
    }
    if (node.matches('.tq-part')) return paragraph(inlineContent(node, { bold: true }), { keep: true });
    // name line of a Lemonmath paper's heading ("ĐÁP ÁN – THANG ĐIỂM", the paper's title): bold as on the page
    if (node.matches('.lm-ph-name')) return paragraph(inlineContent(node, { bold: true, size: 28 }), { center: true, keep: true });
    if (node.matches('.qb-sheet-identification')) {
      const [student, code] = node.children;
      return table([[{ node: student, span: 1 }, { node: code, span: 1 }]], false, false, [.76, .24]);
    }
    if (node.matches('.tq-fields')) {
      const fields = document.createElement('div');
      fields.className = 'tq-fields';
      for (const line of node.querySelectorAll(':scope > span')) {
        const row = document.createElement('p');
        const bold = document.createElement('strong');
        bold.append(...Array.from(line.childNodes, (child) => child.cloneNode(true)));
        row.append(bold);
        fields.append(row);
      }
      const code = node.querySelector('.tq-code');
      return code ? table([[{ node: fields, span: 1 }, { node: code, span: 1 }]], false, false, [.77, .23]) : groups(fields);
    }
    if (/^h[1-6]$/.test(name)) {
      const style = name === 'h1' || node.matches('.tq-head h2') ? 'Title' : name === 'h2' ? 'Heading1' : 'Heading2';
      return paragraph(inlineContent(node), { style, center: center || style === 'Title', keep: true });
    }
    // mark scheme of the entrance papers (paper-download.js): Câu · Ý · Đáp án · Điểm, cell contents keep their paragraphs
    if (name === 'table' && node.matches('.lm-key-table')) return keyTable([node]);
    if (name === 'table') return node.matches('.lm-doc-exam') ? table(tableRows(node), true, false, node.rows[0]?.cells.length === 2 ? [.34, .66] : undefined)
      : table(tableRows(node), true, true, undefined, tableWidths.get(node));
    if ((name === 'ol' || name === 'ul') && !node.matches('.qb-options')) {
      let index = node.start || 1;
      return [...node.children].map((item) => {
        if (item.hasAttribute('value')) index = item.value;
        const prefix = run(name === 'ul' ? '• ' : `${index++}. `);
        const content = groups(item, center);
        return content.startsWith('<w:p>') ? content.replace('<w:p>', '<w:p>' + prefix) : paragraph(prefix) + content;
      }).join('');
    }
    if (node.matches('.tq-opts,.ws-mc,.qb-sheet-content > .qb-options,.tq-kg,.ws-row')) {
      const cells = [...node.children].map((item) => ({ node: item, span: 1 }));
      const gridColumns = Number(node.style.gridTemplateColumns.match(/repeat\((\d+),/)?.[1]);
      const singleColumn = node.matches('.c1,.cols-1,[data-columns="wrap"], [data-question-type="tf"] .qb-options');
      const columns = Math.min(cells.length, optionColumns.get(node) || gridColumns ||
        (node.matches('.c4,.cols-4,[data-columns="4"]') ? 4 : singleColumn ? 1 : 2));
      const rows = [];
      for (let i = 0; i < cells.length; i += columns) rows.push(cells.slice(i, i + columns));
      const keepRows = node.matches('.qb-sheet-content > .qb-options') &&
        cells.length === 4 && cells[0].node.firstElementChild?.textContent === 'A.';
      return table(rows, false, false, undefined, undefined, keepRows);
    }
    if (node.matches('.ws-space,.qb-sheet-writing-lines,.qb-sheet-short-line')) {
      const lines = node.matches('.ws-space') ? Math.max(2, Math.round((parseFloat(node.style.height) || 25) / 7.8)) : node.matches('.qb-sheet-short-line') ? 1 : 2;
      return paragraph(run('_____________________________________________________________________')).repeat(lines);
    }
    if (node.matches('.ws-sa')) return paragraph(run('☐ ☐ ☐ ☐'));
    if (node.matches('p,figcaption,.katex-display') || images.has(node)) {
      if (node.matches('p') && [...node.children].some((child) => images.has(child))) {
        // A picture inside a sentence (a formula picture from Word) stays in its line, as on the page;
        // a paragraph of pictures only is a figure: one centred line.
        return paragraph(inlineContent(node), { center: center || figureParagraph(node) });
      }
      return paragraph(images.has(node) || node.matches('.katex-display') ? inline(node, {}) : inlineContent(node),
        { center: center || images.has(node) || node.matches('.katex-display') });
    }
    return groups(node, center || node.matches('.tq-head'));
  }
  return sections.map((blocks) => {
    let out = '';
    for (let i = 0; i < blocks.length; i++) {
      if (!blocks[i]?.matches?.('table.lm-key-table')) { out += block(blocks[i]); continue; }
      const tables = [blocks[i]];
      while (blocks[i + 1]?.matches?.('table.lm-key-table')) tables.push(blocks[++i]);
      out += keyTable(tables);
    }
    return out;
  });
}

const paperFont = 'Schola Print';
const fallbackFont = 'Times New Roman';
const bodySize = 24;
const fontFaces = [
  ['Regular', 'regular'],
  ['Bold', 'bold'],
  ['Italic', 'italic'],
  ['BoldItalic', 'bolditalic']
];

async function embeddedFonts() {
  const faces = await Promise.all(fontFaces.map(async ([style, name]) => {
    const url = new URL(`fonts/tex-gyre-schola-2.005/schola-print-${name}.ttf`, import.meta.url);
    const response = await fetch(url);
    if (!response.ok) throw new Error('Could not load the document font');
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length < 32 || new DataView(bytes.buffer).getUint32(0) !== 0x00010000) {
      throw new Error('Invalid TrueType font');
    }
    // OOXML stores the first 32 bytes XORed with the reversed bytes of the font key.
    const key = crypto.randomUUID();
    const keyBytes = key.replace(/-/g, '').match(/../g).reverse().map((pair) => parseInt(pair, 16));
    for (let i = 0; i < 32; i++) bytes[i] ^= keyBytes[i % 16];
    return { style, key, bytes, target: `fonts/schola-${name}.odttf`, id: `rIdSchola${style}` };
  }));
  const parts = Object.fromEntries(faces.map(({ target, bytes }) => [`word/${target}`, bytes]));
  parts['word/fontTable.xml'] = strToU8(`${xml}<w:fonts xmlns:w="${word}" xmlns:r="${officeRels}"><w:font w:name="${fallbackFont}"><w:altName w:val="${paperFont}"/><w:family w:val="roman"/></w:font><w:font w:name="${paperFont}"><w:family w:val="roman"/>${faces.map(({ style, id, key }) => `<w:embed${style} r:id="${id}" w:fontKey="{${key.toUpperCase()}}"/>`).join('')}</w:font></w:fonts>`);
  parts['word/_rels/fontTable.xml.rels'] = strToU8(`<Relationships xmlns="${packageRels}">${faces.map(({ id, target }) => `<Relationship Id="${id}" Type="${officeRels}/font" Target="${target}"/>`).join('')}</Relationships>`);
  return parts;
}

function styles(language, font) {
  const heading = (id, name, size) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="120" w:after="80"/></w:pPr><w:rPr><w:b/><w:sz w:val="${size}"/></w:rPr></w:style>`;
  return `${xml}<w:styles xmlns:w="${word}"><w:docDefaults><w:rPrDefault><w:rPr>
    <w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/><w:sz w:val="${bodySize}"/><w:lang w:val="${language === 'vi' ? 'vi-VN' : 'en-GB'}"/>
    </w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:keepLines/><w:spacing w:after="45" w:line="306" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
    <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
    ${heading('Title', 'Title', 34)}${heading('Heading1', 'heading 1', 28)}${heading('Heading2', 'heading 2', 24)}</w:styles>`;
}

function field(name, format = { size: 20 }) {
  return `<w:fldSimple w:instr="${name}">${run('1', format)}</w:fldSimple>`;
}

async function footerAssets(info, firstId) {
  // bản nhẹ (20/12/2026): no logo, a QR code about 1 cm wide
  // 21/12/2026: narrow top and bottom margins (7 mm and 14 mm), a QR code of 9 mm
  const qr = info.qr && await png(info.qr, 34, 34, true).catch(() => null);
  return { qr: qr && { ...qr, id: firstId + 1, alt: 'QR Lemonmath' } };
}

/* The Word footer, the same on every page. Bản nhẹ (21/12/2026): small grey text: one short line with the link, the page
 * number and a QR code of 9 mm (21/12/2026: "đơn giản gọn nhẹ nhất có thể"). */
function footer(info, { qr }, code, through) {
  const vi = info.language === 'vi';
  const small = { font: 'Arial', size: 14, color: '777777' };
  const link = (content) => `<w:hyperlink r:id="rIdSource">${content}</w:hyperlink>`;
  const main = run(info.prompt, small) + link(run(info.label, { ...small, color: '2F6B4A' }));
  const numbers = field('PAGE', small) + run('/', small) + field(through ? 'NUMPAGES' : 'SECTIONPAGES', small);
  const examCode = code ? run((vi ? 'Mã đề thi ' : 'Test code ') + code, small) : '';
  const widths = [contentWidth - 1474 - 700, 1474, 700];
  const p = (content, right = false) => `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/>${right ? '<w:jc w:val="right"/>' : ''}<w:rPr><w:sz w:val="14"/></w:rPr></w:pPr>${content}</w:p>`;
  const cell = (content, index) => `<w:tc><w:tcPr><w:tcW w:w="${widths[index]}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${content}</w:tc>`;
  const cells = [p(main) + (info.note ? p(run(info.note, small)) : ''), p(numbers, true) + (examCode ? p(examCode, true) : ''),
    p(qr ? link(picture(qr)) : '', true)];
  return `${xml}<w:ftr xmlns:w="${word}" xmlns:r="${officeRels}" xmlns:a="${drawing}" xmlns:wp="${wp}" xmlns:pic="${pic}"><w:tbl>
    <w:tblPr><w:tblW w:w="${contentWidth}" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="2" w:color="DDDDDD"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="44" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr>
    <w:tblGrid>${widths.map((width) => `<w:gridCol w:w="${width}"/>`).join('')}</w:tblGrid><w:tr>${cells.map(cell).join('')}</w:tr></w:tbl></w:ftr>`;
}

export async function makeDocx(sections, { language = document.documentElement.lang, imageProxy, exam = false, footer: info } = {}) {
  const fontsReady = exam ? null : embeddedFonts().catch(() => null);
  const { columns: optionColumns, formulaImages, tableWidths } = await measureWorksheetLayout(sections);
  const api = document.querySelector('meta[name="lm-api"]')?.content;
  const proxy = imageProxy || (api ? api.replace(/\/+$/, '') + '/v1/worksheet-image' : '');
  const imageSelector = 'img,svg:not(.katex svg):not(svg svg)';
  const figures = [...new Set(sections.flat().flatMap((block) => [
    ...(block.matches(imageSelector) ? [block] : []), ...block.querySelectorAll(imageSelector)
  ]))].filter((node) => !node.closest(wordBodyExcluded)).concat([...formulaImages.keys()]);
  const images = new Map();
  const media = {};
  const relationships = [];
  // Work in batches to keep results usable on phones with many figures.
  for (let start = 0; start < figures.length; start += 6) {
    await Promise.all(figures.slice(start, start + 6).map(async (node, index) => {
      const id = start + index + 1;
      const file = formulaImages.get(node) || await imageFile(node, proxy);
      const alt = node.getAttribute('alt') || node.getAttribute('aria-label') || node.querySelector('annotation')?.textContent || '';
      // a formula picture from Word sits lowered on the line (style="vertical-align:-4px"): keep that in the .docx
      const lower = tag(node) === 'img' ? -parseFloat(node.style.verticalAlign) || 0 : 0;
      images.set(node, { ...file, id, alt, lower: lower > 0 ? Math.round(lower * 1.5) : 0 });
      media[`word/media/image${id}.png`] = file.bytes;
      relationships.push(`<Relationship Id="rIdImage${id}" Type="${officeRels}/image" Target="media/image${id}.png"/>`);
    }));
  }
  const brand = info && await footerAssets(info, figures.length + 1);
  const footerImages = brand ? [brand.qr].filter(Boolean) : [];
  for (const image of footerImages) media[`word/media/image${image.id}.png`] = image.bytes;
  const footerRels = info && `<Relationships xmlns="${packageRels}"><Relationship Id="rIdSource" Type="${officeRels}/hyperlink" Target="${escape(info.url)}" TargetMode="External"/>${footerImages.map(({ id }) => `<Relationship Id="rIdImage${id}" Type="${officeRels}/image" Target="media/image${id}.png"/>`).join('')}</Relationships>`;
  const fonts = await fontsReady;
  const font = fonts ? paperFont : fallbackFont;
  // a document of ours without test codes is numbered straight through, "2/5" on every page (22/12/2026); a test with
  // several codes keeps its own count for each code
  const codeOf = (blocks) => blocks.find((node) => node.hasAttribute('data-exam-code'))?.getAttribute('data-exam-code');
  const through = Boolean(info?.own) && !sections.some(codeOf);
  const footers = documentBody(sections, images, optionColumns, tableWidths).map((body, index) => {
    const n = index + 1;
    let reference = '', type = '';
    if (info) {
      const code = codeOf(sections[index]);
      const name = `footer${n}`;
      media[`word/${name}.xml`] = strToU8(footer(info, brand, code, through));
      media[`word/_rels/${name}.xml.rels`] = strToU8(footerRels);
      relationships.push(`<Relationship Id="rId${name}" Type="${officeRels}/footer" Target="${name}.xml"/>`);
      type += `<Override PartName="/word/${name}.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>`;
      reference = `<w:footerReference w:type="default" r:id="rId${name}"/>`;
    }
    const props = `<w:sectPr>${reference}<w:type w:val="nextPage"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="397" w:right="624" w:bottom="794" w:left="624" w:header="0" w:footer="170" w:gutter="0"/>${through && index ? '' : '<w:pgNumType w:start="1"/>'}</w:sectPr>`;
    return { body: body + (n === sections.length ? props : `<w:p><w:pPr>${props}</w:pPr></w:p>`), type };
  });
  const fontType = fonts ? '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/>' : '';
  const fontTableType = fonts ? '<Override PartName="/word/fontTable.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml"/>' : '';
  if (fonts) relationships.push(`<Relationship Id="rIdFontTable" Type="${officeRels}/fontTable" Target="fontTable.xml"/>`);
  const parts = {
    '[Content_Types].xml': `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/>${fontType}<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>${fontTableType}${footers.map((page) => page.type).join('')}</Types>`,
    '_rels/.rels': `<Relationships xmlns="${packageRels}"><Relationship Id="rId1" Type="${officeRels}/officeDocument" Target="word/document.xml"/></Relationships>`,
    'word/_rels/document.xml.rels': `<Relationships xmlns="${packageRels}"><Relationship Id="rIdStyles" Type="${officeRels}/styles" Target="styles.xml"/>${relationships.join('')}</Relationships>`,
    'word/styles.xml': styles(language, font),
    'word/document.xml': `${xml}<w:document xmlns:w="${word}" xmlns:m="${math}" xmlns:r="${officeRels}" xmlns:a="${drawing}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${footers.map((page) => page.body).join('')}</w:body></w:document>`
  };
  for (const [name, contents] of Object.entries(parts)) media[name] = strToU8(contents);
  return new Blob([zipSync({ ...media, ...fonts }, { level: 3 })], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
