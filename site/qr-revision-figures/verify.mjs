import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,readdir} from 'node:fs/promises';
import {setTimeout} from 'node:timers/promises';

const base='https://lemonmath.com';
const origin='https://lemonmath-qr.chanh101.workers.dev';
const prefix='/d/assets/hinh/on-tap-goc/';
const assets=new URL('./assets/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('./figures.json',import.meta.url)));
const config=JSON.parse(await readFile(new URL('./wrangler.json',import.meta.url)));
const paths=new Map();
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const expectedRoutes=[base+prefix+'*'];

for (const [code,record] of Object.entries(manifest.pages)) {
  assert.match(code,/^[a-z\d]{6}$/);
  expectedRoutes.push(base+'/d/'+code+'*');
  const items=[
    ...Object.values(record.questions).flatMap(rule=>rule.add),
    ...(record.catalog?.images||[]),
  ];
  for (const item of items) {
    assert.match(item.path,new RegExp('^'+prefix+code+'/[\\w-]+\\.(?:png|webp)$'));
    assert(item.width>0 && item.height>0 && item.alt.trim().length>0);
    assert.equal(new URL(item.source).hostname,'tai-lieu.lemonmath.com');
    assert(item.page>0);
    const bytes=await readFile(new URL(item.path.slice(1),assets));
    const isPng=item.path.endsWith('.png');
    assert.equal(isPng?bytes.subarray(0,8).toString('hex'):bytes.subarray(8,12).toString(),
                 isPng?'89504e470d0a1a0a':'WEBP');
    assert.equal(sha(bytes),item.sha256);
    assert(!paths.has(item.path));
    paths.set(item.path,{...item,type:isPng?'image/png':'image/webp'});
  }
}

assert.deepEqual(config.routes.map(route=>route.pattern).sort(),expectedRoutes.sort());
assert.equal((await readdir(assets,{recursive:true,withFileTypes:true})).filter(f=>f.isFile()).length,paths.size);
console.log('Validated',paths.size,'PDF assets for',Object.keys(manifest.pages).length,'lookup pages.');
if (!process.argv.includes('--live')) process.exit(0);

async function requested(url, type) {
  let problem;
  for(let attempt=1;attempt<=6;attempt++) {
    try {
      const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});
      assert.equal(response.status,200,url);
      assert((response.headers.get('content-type')??'').startsWith(type),url);
      return response;
    } catch(error) {
      problem=error;
      if(attempt<6) await setTimeout(3000);
    }
  }
  throw problem;
}

const removeAdditions=html=>html
  .replace(/\n<section class="panel" id="hinh-tu-pdf">.*?<\/section>\n/s,'')
  .replace(/\n(?:<p class="exam-source-figure"><img [^>]+><\/p>\n)+/g,'');

async function deployedHtml(url,firstFigure) {
  for(let attempt=1;attempt<=10;attempt++) {
    const html=await (await requested(url,'text/html')).text();
    if(html.includes('src="'+firstFigure+'"')) return html;
    if(attempt<10) await setTimeout(3500);
  }
  throw new Error('Updated figures did not become visible on '+url);
}

function getQuestion(html,anchor) {
  const start=html.indexOf('id="'+anchor+'"');
  const end=html.indexOf('</details>',start);
  assert(start>=0 && end>start,anchor);
  return html.slice(start,end);
}

for (const [code,record] of Object.entries(manifest.pages)) {
  const url=base+'/d/'+code;
  const first=record.catalog?.images[0] ?? Object.values(record.questions)[0].add[0];
  const [html,source]=await Promise.all([
    deployedHtml(url,first.path),
    requested(origin+'/d/'+code,'text/html').then(response=>response.text())
  ]);
  if (record.catalog) {
    const i=html.indexOf('id="hinh-tu-pdf"');
    const end=html.indexOf('</section>',i);
    assert(i>html.indexOf('id="muc-luc"') && end>i,url);
    const section=html.slice(i,end);
    for (const image of record.catalog.images) {
      const label='<summary>Trang '+image.page+'</summary>';
      const start=section.indexOf(label);
      const stop=section.indexOf('</details>',start);
      assert(start>=0 && stop>start && section.slice(start,stop).includes('src="'+image.path+'"'),url+' '+label);
      assert(section.slice(start,stop).includes('#page='+image.page+'"'),url);
    }
  }
  for (const [anchor, rule] of Object.entries(record.questions)) {
    const body=getQuestion(html,anchor);
    for (const image of rule.add) {
      const i=body.indexOf('src="'+image.path+'"');
      assert(i>=0,url+'#'+anchor);
      assert(i<body.indexOf('class="worksheet-answer"'),url+'#'+anchor);
      assert.equal(html.split('src="'+image.path+'"').length-1,1,url+'#'+anchor);
    }
  }
  assert.equal(removeAdditions(html),source,url);
  console.log('Verified',url);
}

const queue=[...paths.values()];
while (queue.length) {
  await Promise.all(queue.splice(0,8).map(async item=>{
    const response=await requested(base+item.path,item.type);
    assert.equal(sha(Buffer.from(await response.arrayBuffer())),item.sha256,item.path);
  }));
}
console.log('Validated live bytes for all',paths.size,'images.');
