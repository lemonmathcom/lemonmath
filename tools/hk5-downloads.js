'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { unzipSync } = require('fflate');

const folder = 'toan5-hk1-60';
const groups = [['de-bai','Đề bài học sinh'],['loi-giai','Lời giải và hướng dẫn chấm']];
const formats = [['docx','Word'],['pdf','PDF']];

function prepare(out) {
  const dest = path.join(out,'assets',folder);
  for (const [kind] of groups) {
    for (const [ext,label] of formats) {
      const file = path.join(dest,kind + '-' + label.toLowerCase() + '.zip');
      const entries = unzipSync(fs.readFileSync(file));
      if (Object.keys(entries).length !== 60) throw Error('Thiếu tệp trong ' + file);
      for (let i=1; i<=60; i++) {
        const name = 'toan-5-hk1-' + kind + '-' + String(i).padStart(2,'0') + '.' + ext;
        if (!entries[name]?.length) throw Error('Thiếu ' + name);
        fs.writeFileSync(path.join(dest,name), entries[name]);
      }
      fs.accessSync(path.join(dest,'toan-5-hk1-60-' + kind + '.' + ext));
    }
  }
}
function downloads(id) {
  const link = (file,txt,desc) => '<a download class="btn btn-ghost" href="/assets/' + folder + '/' + file + '" aria-label="' + desc + ' · ' + txt + '">' + txt + '</a>';
  return '<section class="box no-print"><h2>' + (id ? 'Tải trực tiếp đề ' + id : 'Tải trọn bộ cho giáo viên') + '</h2>' +
    '<p>Thang điểm 10. Mỗi câu trắc nghiệm đúng được 0,5 điểm. Bản giáo viên ghi điểm từng bước tự luận. Chấp nhận cách giải đúng tương đương.</p>' +
    (id ? '' : '<p>Mỗi tệp tổng hợp gồm 60 trang A4. Chọn gói ZIP nếu cần từng đề riêng.</p>') +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1rem">' +
    groups.map(([kind,title]) => {
      const desc = title + (id ? ' · Đề ' + id : ' · 60 đề');
      const stem = 'toan-5-hk1-' + (id ? kind + '-' + id : '60-' + kind);
      return '<div><h3>' + title + '</h3><p>' + formats.map(([ext,label]) => link(stem+'.'+ext,label,desc)).join(' ') +
        '</p>' + (id ? '' : '<p>' + formats.map(([,label]) => link(kind+'-'+label.toLowerCase()+'.zip','ZIP · 60 tệp '+label,desc)).join(' ') + '</p>') + '</div>';
    }).join('') + '</div></section>';
}
module.exports = { prepare, downloads };
