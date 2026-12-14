'use strict';

const scripts = require('../data/skill-video.json');
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function renderVideo(lang,skill) {
  if (!skill) return '';
  const entry = scripts[skill.id];
  if (!entry) throw new Error('Missing video for '+skill.id);
  const vi = lang==='vi', alt=vi?'en':'vi';
  const title = esc(skill.title[vi?0:1]);
  const base = '/assets/skill-video/'+skill.id+'-';
  const names = {vi:'Tiếng Việt',en:'English'};
  const switches = [lang,alt].map(code=>
    `<a class="sv-lang" lang="${code}" data-lang="${code}" aria-pressed="${code===lang}" href="${base+code}.mp4">${names[code]}</a>`
  ).join('');
  const panels=[lang,alt].map(code=>{
    const src=base+code, isVi=code==='vi', v=entry[code];
    return `<div class="sv-panel" lang="${code}"${code===lang?'':' hidden'}>
      <video preload="none" controls playsinline width="1280" height="720" poster="${src}.jpg" src="${src}.mp4" aria-label="${esc(skill.title[isVi?0:1])} · ${names[code]}">
        <track kind="captions" srclang="${code}" label="${names[code]}" src="${src}.vtt">
        <a href="${src}.mp4">${isVi?'Mở video':'Open video'}</a>
      </video>
      <div class="sv-meta"><span>${v.duration} ${isVi?'giây · Giọng tổng hợp':'sec · Synthetic voice'}</span>
        <a href="${src}.mp4" download="${skill.id}-${code}.mp4">${isVi?'Tải video':'Download video'}</a></div>
      <details class="sv-notes"><summary>${isVi?'Lời thuyết minh':'Transcript'}</summary>
        <ol>${v.lines.map(line=>'<li>'+esc(line)+'</li>').join('')}</ol>
        <small>${isVi?'Giọng đọc':'Voice'} · <a href="/assets/skill-video/credits.txt">${isVi?'VieNeu · Ngọc Linh':'Kokoro · Heart'}</a></small>
      </details>
    </div>`;
  }).join('');
  return `<details class="skill-video" id="video-${skill.id}" data-pagefind-ignore>
    <summary><span class="sv-play" aria-hidden="true">▶</span><span>${vi?'Video minh họa':'Worked example'} · ${title}</span></summary>
    <div class="sv-inner">
      <div class="sv-switch" role="group" aria-label="${vi?'Ngôn ngữ video':'Video language'}">${switches}</div>
      ${panels}
    </div>
  </details>`;
}
module.exports=renderVideo;
