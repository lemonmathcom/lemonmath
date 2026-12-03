import { strToU8, zipSync } from './vendor/fflate/browser.js';

const word = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const math = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
const officeRels = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const packageRels = 'http://schemas.openxmlformats.org/package/2006/relationships';
const drawing = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const contentWidth = 10318; // A4 minus two 14 mm margins, in twips
const escape = (value) => String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
  .replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
const tag = (node) => node.localName;
const matches = (node, selector) => node.nodeType === 1 && node.matches(selector);
const blockSelector = 'address,article,aside,blockquote,dd,div,dl,dt,figcaption,figure,footer,h1,h2,h3,h4,h5,h6,header,hr,main,ol,p,pre,section,table,ul,.katex-display';

function run(value, format = {}) {
  if (!value) return '';
  const props = `${format.bold ? '<w:b/>' : ''}${format.italic ? '<w:i/>' : ''}${format.script ? `<w:vertAlign w:val="${format.script}"/>` : ''}`;
  return `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${escape(value)}</w:t></w:r>`;
}

function paragraph(content, { style, center, keep } = {}) {
  const properties = `${style ? `<w:pStyle w:val="${style}"/>` : ''}${keep ? '<w:keepNext/>' : ''}${center ? '<w:jc w:val="center"/>' : ''}`;
  return `<w:p>${properties ? `<w:pPr>${properties}</w:pPr>` : ''}${content}</w:p>`;
}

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
      const accent = { '¯': '\u0305', '‾': '\u0305', '^': '\u0302', 'ˆ': '\u0302', '~': '\u0303', '˜': '\u0303', '→': '\u20d7', '←': '\u20d6', '˙': '\u0307', '¨': '\u0308', 'ˇ': '\u030c' }[second?.textContent];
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

async function png(source, maxWidth, maxHeight) {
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
  const size = Math.min(maxWidth / width, maxHeight / height);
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
    const response = await fetch(source, { signal: AbortSignal.timeout(25000) });
    if (!response.ok) throw new Error('Could not download a document image');
    blob = await response.blob();
  }
  const url = URL.createObjectURL(blob);
  try {
    const logo = node.closest('.lm-doc-brand');
    const qr = node.closest('.qb-sheet-qr, .ws-qrbox');
    const rect = node.getBoundingClientRect();
    return await png(url, logo ? 112 : qr ? 160 : Math.min(rect.width || 450, 500), logo ? 45 : qr ? 160 : 300);
  } finally { URL.revokeObjectURL(url); }
}

function picture(image) {
  const { id, width, height, alt } = image;
  return `<w:r><w:drawing><wp:inline><wp:extent cx="${width}" cy="${height}"/><wp:docPr id="${id}" name="Image ${id}" descr="${escape(alt)}"/>
    <a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>
      <pic:nvPicPr><pic:cNvPr id="${id}" name="Image ${id}"/><pic:cNvPicPr/></pic:nvPicPr>
      <pic:blipFill><a:blip r:embed="rIdImage${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
      <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${width}" cy="${height}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>
    </pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}

function documentBody(sections, images) {
  function inline(node, format) {
    if (node.nodeType === 3) return run(node.textContent.replace(/[\t\r\n ]+/g, ' '), format);
    if (node.nodeType !== 1 || node.matches('[hidden],script,style,template,.katex-html')) return '';
    if (images.has(node)) return picture(images.get(node));
    if (node.matches('.katex') || tag(node) === 'math') {
      const equation = node.matches('.katex') ? node.querySelector('math') : node;
      if (equation) return `<m:oMath>${mathNode(equation)}</m:oMath>`;
    }
    if (tag(node) === 'br') return '<w:r><w:br/></w:r>';
    if (node.matches('.tq-fields i,.tq-ans i,.ws-fields i,.qb-sheet-student i')) return run(node.matches('.s') ? ' ________ ' : ' __________________ ', format);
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
      if (matches(child, blockSelector)) {
        if (line) result += paragraph(line, { center });
        line = '';
        result += block(child, center);
      } else if (child.nodeType !== 3 || child.textContent.trim() || line) line += inline(child, {});
    }
    return result + (line ? paragraph(line, { center }) : '');
  }
  function table(rows, center = false, bordered = false) {
    if (!rows.length) return '';
    const columns = Math.max(...rows.map((row) => row.reduce((count, cell) => count + cell.span, 0)));
    if (!columns) return '';
    const width = Math.floor(contentWidth / columns);
    const borders = bordered ? '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']
      .map((edge) => `<w:${edge} w:val="single" w:sz="4" w:color="B0B0B0"/>`).join('') + '</w:tblBorders>' : '';
    const grid = `<w:tblGrid>${`<w:gridCol w:w="${width}"/>`.repeat(columns)}</w:tblGrid>`;
    const cells = (row) => row.map(({ node, span, merge }) => {
      const content = (node && groups(node, center)) || '<w:p/>';
      const gridSpan = span > 1 ? `<w:gridSpan w:val="${span}"/>` : '';
      const vertical = merge ? `<w:vMerge w:val="${merge}"/>` : '';
      return `<w:tc><w:tcPr><w:tcW w:w="${span * width}" w:type="dxa"/>${gridSpan}${vertical}</w:tcPr>${content}${content.endsWith('</w:tbl>') ? '<w:p/>' : ''}</w:tc>`;
    }).join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="${contentWidth}" w:type="dxa"/>${borders}<w:tblLayout w:type="fixed"/></w:tblPr>${grid}${rows.map((row) =>
      `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cells(row)}</w:tr>`).join('')}</w:tbl>`;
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
    if (!node || node.matches('[hidden],script,style,template')) return '';
    const name = tag(node);
    if (/^h[1-6]$/.test(name)) {
      const style = name === 'h1' || node.matches('.tq-head h2') ? 'Title' : name === 'h2' ? 'Heading1' : 'Heading2';
      return paragraph(inlineContent(node), { style, center: center || style === 'Title', keep: true });
    }
    if (name === 'table') return table(tableRows(node), node.matches('.lm-doc-exam'), !node.matches('.lm-doc-exam'));
    if (name === 'ol' || name === 'ul') {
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
      const columns = Math.min(cells.length, gridColumns || (node.matches('.c4,.cols-4,[data-columns="4"]') ? 4 : node.matches('.c1,.cols-1,[data-columns="wrap"]') ? 1 : 2));
      const rows = [];
      for (let i = 0; i < cells.length; i += columns) rows.push(cells.slice(i, i + columns));
      return table(rows);
    }
    if (node.matches('.ws-space,.qb-sheet-writing-lines,.qb-sheet-short-line')) {
      const lines = node.matches('.ws-space') ? Math.max(2, Math.round((parseFloat(node.style.height) || 25) / 7.8)) : node.matches('.qb-sheet-short-line') ? 1 : 2;
      return paragraph(run('_____________________________________________________________________')).repeat(lines);
    }
    if (node.matches('.ws-sa')) return paragraph(run('☐ ☐ ☐ ☐'));
    if (node.matches('p,figcaption,.katex-display') || images.has(node)) {
      return paragraph(images.has(node) || node.matches('.katex-display') ? inline(node, {}) : inlineContent(node),
        { center: center || node.matches('.katex-display') });
    }
    return groups(node, center || node.matches('.tq-head'));
  }
  const pageBreak = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
  return sections.map((blocks) => blocks.map((node) => block(node)).join('')).join(pageBreak);
}

const paperFont = 'Schola Print';
const fallbackFont = 'Times New Roman';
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
  parts['word/fontTable.xml'] = strToU8(`${xml}<w:fonts xmlns:w="${word}" xmlns:r="${officeRels}"><w:font w:name="${paperFont}"><w:altName w:val="${fallbackFont}"/><w:family w:val="roman"/>${faces.map(({ style, id, key }) => `<w:embed${style} r:id="${id}" w:fontKey="{${key.toUpperCase()}}"/>`).join('')}</w:font></w:fonts>`);
  parts['word/_rels/fontTable.xml.rels'] = strToU8(`<Relationships xmlns="${packageRels}">${faces.map(({ id, target }) => `<Relationship Id="${id}" Type="${officeRels}/font" Target="${target}"/>`).join('')}</Relationships>`);
  return parts;
}

function styles(language, font) {
  const heading = (id, name, size) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="120" w:after="80"/></w:pPr><w:rPr><w:b/><w:sz w:val="${size}"/></w:rPr></w:style>`;
  return `${xml}<w:styles xmlns:w="${word}"><w:docDefaults><w:rPrDefault><w:rPr>
    <w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/><w:sz w:val="24"/><w:lang w:val="${language === 'vi' ? 'vi-VN' : 'en-GB'}"/>
    </w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="75" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
    <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
    ${heading('Title', 'Title', 34)}${heading('Heading1', 'heading 1', 28)}${heading('Heading2', 'heading 2', 24)}</w:styles>`;
}

export async function makeDocx(sections, { language = document.documentElement.lang, imageProxy } = {}) {
  const fontsReady = embeddedFonts().catch(() => null);
  const imageSelector = 'img,svg:not(.katex svg):not(svg svg)';
  const figures = [...new Set(sections.flat().flatMap((block) => [
    ...(block.matches(imageSelector) ? [block] : []), ...block.querySelectorAll(imageSelector)
  ]))];
  const images = new Map();
  const media = {};
  const relationships = [];
  const imageCache = new Map();
  // Work in batches to keep results usable on phones with many figures.
  for (let start = 0; start < figures.length; start += 6) {
    await Promise.all(figures.slice(start, start + 6).map(async (node, index) => {
      const id = start + index + 1;
      const key = tag(node) === 'img' && node.closest('.lm-doc-brand') ? node.src : node;
      if (!imageCache.has(key)) imageCache.set(key, imageFile(node, imageProxy));
      const file = await imageCache.get(key);
      images.set(node, { ...file, id, alt: node.getAttribute('alt') || node.getAttribute('aria-label') || '' });
      media[`word/media/image${id}.png`] = file.bytes;
      relationships.push(`<Relationship Id="rIdImage${id}" Type="${officeRels}/image" Target="media/image${id}.png"/>`);
    }));
  }
  const body = documentBody(sections, images);
  const fonts = await fontsReady;
  const fontType = fonts ? '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/>' : '';
  const fontTableType = fonts ? '<Override PartName="/word/fontTable.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml"/>' : '';
  if (fonts) relationships.push(`<Relationship Id="rIdFontTable" Type="${officeRels}/fontTable" Target="fontTable.xml"/>`);
  const parts = {
    '[Content_Types].xml': `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/>${fontType}<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>${fontTableType}</Types>`,
    '_rels/.rels': `<Relationships xmlns="${packageRels}"><Relationship Id="rId1" Type="${officeRels}/officeDocument" Target="word/document.xml"/></Relationships>`,
    'word/_rels/document.xml.rels': `<Relationships xmlns="${packageRels}"><Relationship Id="rIdStyles" Type="${officeRels}/styles" Target="styles.xml"/>${relationships.join('')}</Relationships>`,
    'word/styles.xml': styles(language, fonts ? paperFont : fallbackFont),
    'word/document.xml': `${xml}<w:document xmlns:w="${word}" xmlns:m="${math}" xmlns:r="${officeRels}" xmlns:a="${drawing}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="794" w:right="794" w:bottom="907" w:left="794" w:header="400" w:footer="450" w:gutter="0"/></w:sectPr></w:body></w:document>`
  };
  for (const [name, contents] of Object.entries(parts)) media[name] = strToU8(contents);
  return new Blob([zipSync({ ...media, ...fonts }, { level: 3 })], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
