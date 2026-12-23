// Câu đã sửa đề/phương án thì khoá đổi: tìm khoá mới theo đề và phương án gần giống nhất, cập nhật du-lieu.json và data/hints
const fs=require('fs');const R='/home/claude/lemonmath/';const bank=R+'dist/vi/giao-vien/bank/',files={},read=f=>files[f]??=JSON.parse(fs.readFileSync(bank+f,'utf8'));
const cur={};for(const c of read('practice/g10.json').chapters)for(const l of c.lessons)for(const ref of l.items){const it=read(ref.file==='base'?'g10.json':'nh/g10-'+ref.file+'.json').items[ref.at];if(it.y==='mc')cur[ref.key]={it,ch:c.id}}
const norm=s=>String(s).replace(/<annotation[^>]*>([\s\S]*?)<\/annotation>/g,'$1').replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ').replace(/HINH/g,'').toLowerCase().match(/[\p{L}\d]+/gu)||[];
const giong=(a,b)=>{const m=new Map();for(const x of a)m.set(x,(m.get(x)||0)+1);let n=0;for(const x of b)if(m.get(x)>0){n++;m.set(x,m.get(x)-1)}return 2*n/(a.length+b.length||1)};
const P=R+'giao-viec/goi-y-ba-nac/gemini/du-lieu.json';const raw=fs.readFileSync(P,'utf8');const du=JSON.parse(raw);const old=JSON.parse(fs.readFileSync('/home/claude/work/tay/cau.json','utf8'));
const used=new Set(Object.values(du.cau).map(c=>c.key));const map={};
for(const[m,c]of Object.entries(du.cau)){if(cur[c.key])continue;const a=norm(old[m].q),o=norm(old[m].o.join(' '));
 const d=Object.entries(cur).filter(([k,x])=>!used.has(k)&&x.ch===old[m].ch).map(([k,x])=>[(a.join(' ')===norm(x.it.q).join(' ')?1:0)+giong(a,norm(x.it.q))+giong(o,norm(x.it.o.join(' '))),k,x]).sort((p,q)=>q[0]-p[0]);
 const t=d[0];console.log(m,c.key,'->',t?t[0].toFixed(2)+' '+t[1]+' | nhì '+(d[1]?d[1][0].toFixed(2):'-')+' | '+norm(t[2].it.q).join(' ').slice(0,110):'không có');if(t&&t[0]>1.5){map[c.key]=t[1];used.add(t[1])}}
let out=raw;for(const[a,b]of Object.entries(map)){out=out.split(a).join(b);for(const f of fs.readdirSync(R+'data/hints/vi')){const p=R+'data/hints/vi/'+f;const s=fs.readFileSync(p,'utf8');if(s.includes(a))fs.writeFileSync(p,s.split(a).join(b))}}
if(Object.keys(map).length)fs.writeFileSync(P,out);console.log('đổi',Object.keys(map).length);
