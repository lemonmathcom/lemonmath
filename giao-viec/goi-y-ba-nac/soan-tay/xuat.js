const fs=require('fs'),path=require('path');const R='/home/claude/lemonmath/';
const bank=R+'dist/vi/giao-vien/bank/',files={},read=f=>files[f]??=JSON.parse(fs.readFileSync(bank+f,'utf8'));
const txt=h=>String(h||'').replace(/<annotation[^>]*>([\s\S]*?)<\/annotation>/g,'$1').replace(/<img[^>]*alt="([^"]*)"[^>]*>/g,'[HINH:$1]').replace(/<svg[\s\S]*?<\/svg>/g,'[SVG]').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const by={};for(const c of read('practice/g10.json').chapters)for(const l of c.lessons)for(const ref of l.items){const it=read(ref.file==='base'?'g10.json':'nh/g10-'+ref.file+'.json').items[ref.at];if(it.y==='mc')by[ref.key]={it,ch:c.id};}
const du=JSON.parse(fs.readFileSync(R+'giao-viec/goi-y-ba-nac/gemini/du-lieu.json','utf8'));const out={};let miss=[];
for(const[m,c]of Object.entries(du.cau)){const x=by[c.key];if(!x){miss.push(m);continue}const it=x.it;out[m]={key:c.key,q:txt(it.q),o:it.o.map(txt),k:'ABCD'[typeof it.a==='number'?it.a:'ABCD'.indexOf(it.a)]||it.a||it.k,e:txt(it.e),ch:x.ch,raw:Object.keys(it)}}
fs.writeFileSync('/home/claude/work/tay/cau.json',JSON.stringify(out));console.log(Object.keys(out).length,'thieu',miss);console.log(JSON.stringify(out['HB-T-001']));console.log(JSON.stringify(out['HB-001']));
