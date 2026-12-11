'use strict';
// Emit a self-contained Chrome page that measures actual rendered text bounds.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const list=require('./reviewed-figure-replacements.json').map(r=>r.replacement);
list.push('/assets/img/dropbox/l1ocr-dong-ho-sang.svg','/assets/img/dropbox/l1ocr-dong-ho-sinh-hoat.svg');
const input=list.map(name=>({name,svg:fs.readFileSync(path.join(root,name.slice(1)),'utf8')}));
const script=`document.fonts.ready.then(()=>{
 const input=${JSON.stringify(input)},bad=[],overlap=[];
 for(const {name,svg} of input){
  const div=document.createElement('div');document.body.append(div);
  const sh=div.attachShadow({mode:'open'});sh.innerHTML=svg;
  const el=sh.querySelector('svg'),v=el.viewBox.baseVal,rects=[];
  for(const t of el.querySelectorAll('text')){
   if(!t.textContent.trim())continue;
   const b=t.getBBox(),m=el.getScreenCTM().inverse().multiply(t.getScreenCTM());
   const pts=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
   const r={x:Math.min(...pts.map(p=>p.x)),y:Math.min(...pts.map(p=>p.y)),right:Math.max(...pts.map(p=>p.x)),bottom:Math.max(...pts.map(p=>p.y)),label:t.textContent};
   if(r.x<1||r.y<1||r.right>v.width-1||r.bottom>v.height-1)bad.push({name,...r,width:v.width,height:v.height});
   for(const a of rects){
    const w=Math.min(a.right,r.right)-Math.max(a.x,r.x),h=Math.min(a.bottom,r.bottom)-Math.max(a.y,r.y);
    if(w>3&&h>3)overlap.push({name,labels:[a.label,r.label],intersection:[w,h]});
   }
   rects.push(r);
  }
  div.remove();
 }
 document.body.innerHTML='<pre id="results"></pre>';
 document.querySelector('pre').textContent=JSON.stringify({count:input.length,bad,overlap});
 document.title=bad.length||overlap.length?'SVG layout: review needed':'SVG layout: passed';
});`;
const dest=path.resolve(process.argv[2]||path.join(root,'tmp/svg-layout-audit.html'));
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest,'<!doctype html><meta charset="utf-8"><body><script>'+script.replaceAll('</script','<\\/script')+'</script>');
console.log(dest);
