'use strict';
const path=require('path'),fs=require('fs'),{unzipSync}=require('fflate');
module.exports=function buildBank(out){
 const dir='vi/ngan-hang-cau-hoi/cuoi-hk2',root=path.join(__dirname,'final2-bank'),dest=path.join(out,dir);
 fs.mkdirSync(dest,{recursive:true});
 fs.copyFileSync(path.join(root,'index.html'),path.join(dest,'index.html'));
 const written=new Set();
 for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.zip'))){
  const data=unzipSync(fs.readFileSync(path.join(root,name)));
  for(const [n,buf] of Object.entries(data)){
   if(!/^[a-z0-9-]+\.json$/.test(n)||written.has(n))throw Error('Unexpected bank entry '+n);
   fs.writeFileSync(path.join(dest,n),buf);written.add(n);
  }
 }
 const items=JSON.parse(fs.readFileSync(path.join(dest,'index.json'),'utf8'));
 if(new Set(items.map(x=>x.id)).size!==items.length)throw Error('Repeated exam question');
 for(const q of items)if(!written.has(q.d+'-'+String(q.i).padStart(2,'0')+'.json'))throw Error(q.id);
 return dir;
};
