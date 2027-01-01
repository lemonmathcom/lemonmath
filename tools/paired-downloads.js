'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { PDFDocument } = require('pdf-lib');
const { DOMParser, XMLSerializer } = require('@xmldom/xmldom');
const { unzipSync, zipSync, strFromU8, strToU8 } = require('fflate');

async function joinPdf(paper, key) {
  const result = await PDFDocument.create({ updateMetadata: false });
  for (const bytes of [paper, key]) {
    const src = await PDFDocument.load(bytes, { updateMetadata: false });
    const pages = await result.copyPages(src, src.getPageIndices());
    for (const page of pages) result.addPage(page);
  }
  return result.save();
}

// These HS/GV pairs use the same Word template. Keep native equations, drawings
// and tables. Never silently reuse a relationship that points at different data.
function joinWord(paper, key) {
  const files = unzipSync(paper), answers = unzipSync(key);
  const main = 'word/document.xml', footer = 'word/footer1.xml';
  for (const name of Object.keys(answers)) {
    if (name === main || name === footer || name.startsWith('docProps/')) continue;
    if (!files[name] || !Buffer.from(files[name]).equals(answers[name])) {
      throw new Error('Hai mẫu Word khác nhau ở ' + name);
    }
  }
  const parse = (parts, name) => new DOMParser().parseFromString(strFromU8(parts[name]), 'application/xml');
  const save = (name, xml) => { files[name] = strToU8(new XMLSerializer().serializeToString(xml)); };
  const doc = parse(files, main), answer = parse(answers, main);
  const body = doc.getElementsByTagName('w:body')[0];
  const second = answer.getElementsByTagName('w:body')[0];
  if (doc.getElementsByTagName('w:sectPr').length !== 1 || answer.getElementsByTagName('w:sectPr').length !== 1) {
    throw new Error('Mỗi bản Word cần có một phần định dạng trang');
  }
  // Close the first section on its last paragraph, without adding a blank line.
  const [end, section] = Array.from(body.childNodes).filter(el => el.nodeType === 1).slice(-2);
  if (section.tagName !== 'w:sectPr' || end.tagName !== 'w:p') throw new Error('Thiếu đoạn cuối đề');
  const props = end.getElementsByTagName('w:pPr')[0] ||
    end.insertBefore(doc.createElementNS(end.namespaceURI, 'w:pPr'), end.firstChild);
  props.appendChild(section);
  if (answers[footer]) {
    const rels = 'word/_rels/document.xml.rels', types = '[Content_Types].xml';
    const links = parse(files, rels), content = parse(files, types);
    const ref = second.getElementsByTagName('w:footerReference')[0];
    const link = Array.from(links.getElementsByTagName('Relationship')).find(el => el.getAttribute('Id') === ref.getAttribute('r:id'));
    const type = Array.from(content.getElementsByTagName('Override')).find(el => el.getAttribute('PartName') === '/' + footer);
    if (link?.getAttribute('Target') !== 'footer1.xml' || !type || answers['word/_rels/footer1.xml.rels']) {
      throw new Error('Chân trang Word chưa được hỗ trợ');
    }
    const extra = links.documentElement.appendChild(link.cloneNode(true));
    extra.setAttribute('Id', 'rIdAnswerFooter');
    extra.setAttribute('Target', 'footer-answers.xml');
    ref.setAttribute('r:id', 'rIdAnswerFooter');
    content.documentElement.appendChild(type.cloneNode(true)).setAttribute('PartName', '/word/footer-answers.xml');
    files['word/footer-answers.xml'] = answers[footer];
    save(rels, links);
    save(types, content);
  }
  for (const child of Array.from(second.childNodes)) body.appendChild(doc.importNode(child, true));
  Array.from(body.getElementsByTagName('wp:docPr')).forEach((drawing, i) => drawing.setAttribute('id', String(i + 1)));
  save(main, doc);
  return zipSync(files);
}

function controls(base, number) {
  const choice = (ext, label, checked) =>
    '<input type="radio" name="paper-format" id="paper-' + ext + '" value="' + ext + '"' + (checked ? ' checked' : '') + '>' +
    '<label for="paper-' + ext + '">' + label + '</label>' +
    '<a class="btn" download href="' + base + '.' + ext + '" aria-label="Tải (Đề + Đáp Án) · Đề ' + number + ' · ' + label + '">Tải (Đề + Đáp Án)</a>';
  return '<div class="paper-pair" role="group" aria-label="Tải đề ' + number + ' và đáp án">' +
    choice('pdf', 'PDF', true) + choice('docx', 'Word', false) + '</div>';
}

// Below the one download button, one quiet line only (01/01/2027, chủ dự án gửi ảnh khung "Tải trọn bộ 3 đề · Word, PDF và
// ZIP" mở ra mười mấy nút: "đừng để rối mắt thế này, chỉ tập trung tính năng chính, tối giản nhất có thể"): the whole set
// with its answers as one PDF or one Word file, and the other papers of the set as plain links. No ZIP, no student-only pack.
function packLine(rest, base) {
  const href = (re) => (rest.match(re) || [])[1];
  const size = +(rest.match(/Tải trọn bộ (\d+) (?:đề|phiếu)/) || [])[1] || 0;
  const kind = /Tải trọn bộ \d+ phiếu/.test(rest) ? 'phiếu' : 'đề';
  const pdf = href(/href="([^"]*GV-Tong-hop\.pdf)"/), word = href(/href="([^"]*GV-Tong-hop\.docx)"/);
  const self = base.replace(/-Dap-an$/, '');
  const siblings = [...rest.matchAll(/<a class="btn btn-ghost" href="(\/vi\/[^"]+)">([^<]+)<\/a>/g)]
    .filter(([, url]) => !/\.(?:pdf|docx|zip)$/.test(url)).map(([, url, label]) => ({ url, label }));
  const number = self.match(/De-(\d+)$/)?.[1];
  const others = siblings.filter(x => !number || !new RegExp('^(?:Đề|Phiếu) ' + number + '\\b').test(x.label));
  const parts = [];
  if (size > 1 && (pdf || word)) parts.push('Cả bộ ' + size + ' ' + kind + ' kèm đáp án: ' +
    [pdf && '<a download href="' + pdf + '">PDF</a>', word && '<a download href="' + word + '">Word</a>'].filter(Boolean).join(' · '));
  if (others.length) parts.push('Cùng bộ: ' + others.map(x => '<a href="' + x.url + '">' + x.label + '</a>').join(' · '));
  return parts.length ? '<p class="paper-more">' + parts.join('<br>') + '</p>' : '';
}

// Read only the individual files already copied to the public site. Keep the
// original pack downloads and sibling links supplied by the publishing scripts.
async function prepare(out, documents, downloads) {
  const result = {};
  for (const code of Object.keys(documents)) {
    const html = downloads[code];
    if (!html) continue;
    const first = html.match(/^<section\b[\s\S]*?<\/p>/)?.[0] || '';
    const match = first.match(/href="(\/assets\/de-kiem-tra\/[a-z0-9-]+\/)HS-(\d+)\.(?:pdf|docx)"/i);
    if (!match) throw new Error('Thiếu đường dẫn tải đề ' + code);
    const [, dir, number] = match;
    const base = dir + 'De-' + number + '-Dap-an';
    for (const [ext, merge] of [['pdf', joinPdf], ['docx', joinWord]]) {
      const sources = ['HS', 'GV'].map(role => {
        const url = dir + role + '-' + number + '.' + ext;
        if (!first.includes('href="' + url + '"')) throw new Error('Thiếu ' + url);
        return fs.readFileSync(path.join(out, url));
      });
      fs.writeFileSync(path.join(out, base + '.' + ext), await merge(...sources));
    }
    result[code] = '<section class="box no-print paper-downloads" id="tai-de" aria-label="Tải tài liệu">' +
      controls(base, number) + packLine(html.slice(first.length), base) + '</section>';
  }
  return result;
}

module.exports = { prepare };
