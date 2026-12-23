'use strict';

const { skills: primary } = require('./lemonmath-matrix-practice-content.cjs');
const secondary = require('./lemonmath-matrix-practice-secondary.cjs');
const { skills: written, paper } = require('./lemonmath-matrix-practice-written.cjs');
const metadata = require('../data/skill-practice.json');
const { stackFractions } = require('./plain-fractions.js');
const builders = { ...primary, ...secondary, ...written };

const directory = 'vi/tien-ich/luyen-ky-nang';
const url = '/' + directory + '/';
const kinds = new Set(['clock','ruler','angle','point','bars','number','choice','written']);
const samples = (builder) => [...new Map(Array.from({ length:12 }, (_, i) => {
  const one=builder(i);
  return [JSON.stringify(one),one];
})).values()];

function checkedSteps(steps) {
  if (!steps.length) throw new Error('Bài luyện thiếu bước');
  for (const step of steps) {
    if (!kinds.has(step.kind) || !step.label || step.answer===undefined) throw new Error('Dữ kiện bước luyện chưa đủ');
    if (step.kind==='choice' && (!step.options.includes(step.answer) || new Set(step.options).size!==step.options.length)) {
      throw new Error('Phương án luyện chưa hợp lệ: ' + step.label);
    }
    if (step.kind==='written' && (!step.criteria.length || !step.answer)) throw new Error('Thiếu tiêu chí tự chấm');
    if (step.kind!=='written' && !step.reason) throw new Error('Thiếu giải thích của bước');
  }
}

/* a fraction in the words of a task goes to the browser as ⁅numerator¦denominator⁆; assets/skill-practice.js draws it, numerator
   above denominator. The options of a menu and their key stay as typed: a menu cannot show a drawn fraction. */
const mark = (text) => typeof text==='string' ? stackFractions(text,(tex,source,above,below)=>'⁅'+above+'¦'+below+'⁆',true) : text;
function drawn(item) {
  if (item.sections) return {...item, sections:item.sections.map(drawn)};
  return {...item, prompt:mark(item.prompt), steps:item.steps.map(step=>{
    if (step.kind==='choice' && step.options.some(option=>mark(option)!==option)) throw new Error('Phương án trong danh sách chọn có phân số gạch chéo: ' + step.label);
    const next={...step, label:mark(step.label)};
    if (step.reason) next.reason=mark(step.reason);
    if (step.kind==='written') { next.answer=mark(step.answer); next.criteria=step.criteria.map(mark); }
    return next;
  })};
}

function bank() {
  if (metadata.length!==Object.keys(builders).length) throw new Error('Danh mục kỹ năng chưa khớp bộ sinh');
  const skills = metadata.map(({id,title,scope,lesson}) => {
    const variants=samples(builders[id]);
    if (variants.length<2 || variants.some(({prompt})=>!prompt)) throw new Error('Thiếu biến thể cho ' + id);
    variants.forEach(({steps})=>checkedSteps(steps));
    return {id,title,scope,lesson,variants:variants.map(drawn)};
  });
  const papers=['ha-noi','tp-hcm'].map((id,i)=>{
    const variants=samples(n=>paper(id,n));
    const expected=i===0?[2,3,3,5,1]:[2,2,3,2,2,1,3];
    for (const variant of variants) {
      const steps=variant.sections.flatMap(section=>section.steps);
      if (expected.join()!==variant.sections.map(section=>section.steps.length).join() ||
          steps.reduce((sum,step)=>sum+step.score,0)!==1000) throw new Error('Đề không khớp cấu trúc: ' + id);
      checkedSteps(steps);
    }
    return {id,title:variants[0].title,scope:'Đề tự luận vào lớp 10',variants:variants.map(drawn)};
  });
  return { skills, papers };
}

function escape(value) {
  return value.replace(/[&<>"]/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
}

function lessonLinks(lesson) {
  const skills=metadata.filter((entry)=>entry.lesson===lesson);
  if (!skills.length) return '';
  return '<section class="prose"><h2>Luyện kỹ năng</h2><ul>' +
    skills.map(({ id,title })=>'<li><a href="'+url+'#'+escape(id)+'">'+escape(title)+'</a></li>').join('') +
    '</ul></section>';
}

function practiceBody() {
  return '<header class="gradehead"><div><h1>Luyện Toán theo kỹ năng</h1><p class="lead">Luyện từng bước, thao tác ngay trên hình và tự đối chiếu bài tự luận với lời giải. Hiểu mạch giải sẽ bớt lỗi vặt.</p></div></header>'+
    '<div class="prose sp-body" data-skill-practice="'+url+'bai-luyen.json">'+
    '<p><a href="#ha-noi">Đề tự luận vào 10 Hà Nội</a> · <a href="#tp-hcm">Đề tự luận vào 10 TP.HCM</a></p>'+
    '<p data-skill-status role="status">Đang tải bài luyện…</p><noscript><p>Bật JavaScript để làm bài.</p></noscript>'+
    '<div class="sp-controls" data-skill-controls hidden><label>Phạm vi<select data-skill-grade></select></label>'+
    '<label>Kỹ năng hoặc đề<select data-skill-select></select></label>'+
    '<button class="btn btn-outline" type="button" data-skill-refresh>Đổi bài</button></div>'+
    '<div data-skill-mount></div>'+
    '<p>Đề tự luận mô phỏng cấu trúc năm học 2026–2027. <a href="https://hanoi.edu.vn/phong-quan-ly-thi-va-kdcl/ha-noi-cong-bo-de-thi-va-dap-an-cac-mon-toan-ngu-van-ngoai-ngu-khong-chuyen-ky/ctmb/552/16984">Đề của Sở Hà Nội</a> · '+
    '<a href="https://thcsanphudong.hcm.edu.vn/chuyen-mon/thong-bao-cau-truc-yeu-cau-danh-gia-va-bang-nang-luc-cap-do-tu-duy-de-tuyen-sin/ctmb/12617/721647">Thông báo của Sở TP.HCM</a></p></div>';
}

module.exports = { directory, url, bank, lessonLinks, practiceBody };
