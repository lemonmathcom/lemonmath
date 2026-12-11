const fs = require('node:fs'), path = require('node:path');
const out = path.join(__dirname, '../assets/img/dropbox');
function clock(h,x,y) {
 let s=`<g transform="translate(${x} ${y})" data-hour="${h}"><circle r="70" fill="white" stroke="#087f9c" stroke-width="3"/>`;
 for(let n=1;n<=12;n++){let a=n*Math.PI/6;s+=`<text x="${(52*Math.sin(a)).toFixed(2)}" y="${(-52*Math.cos(a)+6).toFixed(2)}">${n}</text>`;}
 let a=h*Math.PI/6;
 return s+`<path data-hand="minute" d="M0 0V-39" stroke-width="3.5"/><path data-hand="hour" d="M0 0L${(28*Math.sin(a)).toFixed(2)} ${(-28*Math.cos(a)).toFixed(2)}" stroke-width="7"/><circle r="4.5" fill="#172b3a"/></g>`;
}
function svg(w,h,title,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title"><title id="title">${title}</title><rect width="${w}" height="${h}" fill="white"/><g fill="#172b3a" stroke="#172b3a" stroke-linecap="round" stroke-linejoin="round"><style>text{stroke:none;font-family:Arial,sans-serif;font-size:18px;font-weight:700;text-anchor:middle}</style>${body}</g></svg>\n`;}
fs.writeFileSync(path.join(out,'l1ocr-dong-ho-sang.svg'),svg(800,160,'Năm mặt đồng hồ từ trái sang phải',[8,9,10,11,12].map((h,i)=>clock(h,80+160*i,80)).join('')));
const scenes=[
`<rect x="27" y="231" width="186" height="55" rx="8" fill="#dcf3f7"/><rect x="35" y="237" width="47" height="28" rx="9" fill="white"/><circle cx="62" cy="245" r="17" fill="#fff0dc"/><path d="M47 239q13-20 29 0M53 247h7m5 0h7"/><path d="M86 249q54-16 115 10v23H85Z" fill="#28a5c0"/><path d="M25 223v79m190-70v70M25 286h190"/>`,
`<circle cx="120" cy="220" r="23" fill="#fff0dc"/><path d="M99 213q20-29 42 0M111 224h1m16 0h1m-16 8q7 5 14 0"/><path d="M100 246h40l8 43H92Z" fill="#28a5c0"/><path d="M101 252L76 235l-13-30m76 47 25-17 13-30M105 290l-14 24m43-24 14 24" stroke-width="9"/>`,
`<rect x="72" y="246" width="35" height="47" rx="9" fill="#f8c55b"/><circle cx="126" cy="220" r="23" fill="#fff0dc"/><path d="M105 212q20-28 42 0M120 222h1m15 0h1m-16 9q8 5 15-2"/><path d="M108 246h35l7 41h-48Z" fill="#28a5c0"/><path d="M111 253l-25 20m53-20 22 15 15-12M114 290l-27 22m48-22 28 16" stroke-width="9"/>`];
const labels=['Đang ngủ','Tập thể dục','Đi học'];
fs.writeFileSync(path.join(out,'l1ocr-dong-ho-sinh-hoat.svg'),svg(720,366,'Ba hoạt động buổi sáng với đồng hồ',[5,6,7].map((h,i)=>`<g transform="translate(${i*240} 0)">${clock(h,120,83)}<text x="120" y="180" style="font-size:21px">${h} giờ</text><g fill="none" stroke-width="3">${scenes[i]}</g><text x="120" y="348" style="font-size:20px">${labels[i]}</text></g>`).join('')));
