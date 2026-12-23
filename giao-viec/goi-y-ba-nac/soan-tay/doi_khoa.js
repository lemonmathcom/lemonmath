// Câu đã sửa đề/phương án thì khoá đổi: tìm khoá mới theo mã neo, cập nhật du-lieu.json và data/hints
const fs=require('fs');const R='/home/claude/lemonmath/';const bank=R+'dist/vi/giao-vien/bank/',files={},read=f=>files[f]??=JSON.parse(fs.readFileSync(bank+f,'utf8'));
const cur={};for(const c of read('practice/g10.json').chapters)for(const l of c.lessons)for(const ref of l.items){const it=read(ref.file==='base'?'g10.json':'nh/g10-'+ref.file+'.json').items[ref.at];if(it.y==='mc')cur[ref.key]={it,ch:c.id}}
const norm=s=>String(s).replace(/<[^>]+>/g,' ').replace(/[^\p{L}\d]+/gu,'').slice(0,160);const P=R+'giao-viec/goi-y-ba-nac/gemini/du-lieu.json';const raw=fs.readFileSync(P,'utf8');const du=JSON.parse(raw);const old=JSON.parse(fs.readFileSync('/home/claude/work/tay/cau.json','utf8'));
const used=new Set(Object.values(du.cau).map(c=>c.key));const map={};
for(const[m,c]of Object.entries(du.cau)){if(cur[c.key])continue;const cand=Object.entries(cur).filter(([k,x])=>!used.has(k)&&x.ch===old[m].ch&&norm(x.it.q).slice(0,60)===norm(old[m].q).slice(0,60));console.log(m,c.key,'->',cand.map(([k,x])=>k+' '+x.it.o.map(o=>o.replace(/<[^>]+>/g,'')).join(' | ')));if(cand.length===1)map[c.key]=cand[0][0]}
let out=raw;for(const[a,b]of Object.entries(map)){out=out.split(a).join(b);for(const f of fs.readdirSync(R+'data/hints/vi')){const p=R+'data/hints/vi/'+f;const s=fs.readFileSync(p,'utf8');if(s.includes(a))fs.writeFileSync(p,s.split(a).join(b))}}
if(Object.keys(map).length)fs.writeFileSync(P,out);console.log('đổi',Object.keys(map).length);
