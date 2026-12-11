'use strict';
// Inventory only: dimensions flag review candidates, never prove an image is blurred.
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname,'..');
const data = fs.readFileSync(path.join(root,'data/library-online.json'),'utf8');
const urls = [...new Set(data.match(/\/assets\/[^\s"<>\\)]+\.png/g)||[])];
const rows = urls.map(url=>{
 const file=path.join(root,url.slice(1));
 if(!fs.existsSync(file)) return {url,status:'missing'};
 const b=fs.readFileSync(file);
 if(b.length<24 || b.toString('hex',0,8)!=='89504e470d0a1a0a') return {url,status:'invalid-png'};
 const width=b.readUInt32BE(16),height=b.readUInt32BE(20);
 return {url,width,height,status: width<660 || height<160 ? 'review-small-source' : 'check-source-visually'};
});
console.log(JSON.stringify({note:'Small dimensions are a review signal only. Inspect source detail and rendered size before replacing. SVG diagrams must be checked against the question and answer.',images:rows},null,2));
