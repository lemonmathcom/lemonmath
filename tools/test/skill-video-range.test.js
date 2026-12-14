const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Native playback and seeking on all 24 clips when the origin ignores Range', async () => {
  const worker = (await import('../../site/dropbox-preview-worker.mjs')).default;
  const base = 'https://lemonmath.com/assets/skill-video/';
  const directory = path.join(__dirname,'../../assets/skill-video');
  const files = fs.readdirSync(directory).filter(f=>f.endsWith('.mp4'));
  assert.equal(files.length,24);
  for (const file of files) {
    const data = fs.readFileSync(path.join(directory,file));
    const size = data.length;
    const ASSETS = {fetch: async req => new Response(req.method === 'HEAD' ? null : data, {
      headers: { 'Content-Length': String(size), 'Content-Type':'video/mp4', ETag:'"sample"' }
    })};
    const get = (headers={},method='GET') => worker.fetch(new Request(base+file,{headers,method}),{ASSETS});
    assert.ok(size < 5000000);
    const unknownSize = await worker.fetch(new Request(base+file,{headers:{Range:'bytes=0-1'}}), {
      ASSETS:{fetch:async()=>new Response(data,{headers:{'Content-Type':'video/mp4'}})}
    });
    assert.equal(unknownSize.status,206);
    assert.equal(unknownSize.headers.get('Content-Range'),'bytes 0-1/'+size);
    assert.ok(Buffer.from(await unknownSize.arrayBuffer()).equals(data.subarray(0,2)));
    const head = await get({},'HEAD');
    assert.equal(head.headers.get('Accept-Ranges'),'bytes');
    assert.equal(head.body,null);
    for (const [spec,start,end] of [['0-1',0,1],['116-199',116,199],['-300',size-300,size-1],
        ['15-',15,size-1],['0-',0,size-1],['0-9999999',0,size-1]]) {
      const r=await get({Range:'bytes='+spec});
      assert.equal(r.status,206);
      assert.equal(r.headers.get('Content-Range'),'bytes '+start+'-'+end+'/'+size);
      assert.equal(Number(r.headers.get('Content-Length')),end-start+1);
      assert.ok(Buffer.from(await r.arrayBuffer()).equals(data.subarray(start,end+1)));
    }
    for (const spec of ['-0','20-10',size+'-']) assert.equal((await get({Range:'bytes='+spec})).status,416);
    for (const headers of [{},{Range:'bytes=1-2','If-Range':'"old"'},{Range:'bytes=1-2,4-6'}]) {
      const r=await get(headers);
      assert.equal(r.status,200);
      assert.ok(Buffer.from(await r.arrayBuffer()).equals(data));
    }
  }
});
test('Non-video paths stay out of the video handler and native partial responses pass through', async()=>{
  const {skillVideo}=await import('../../site/skill-video.mjs');
  const base='https://lemonmath.com/';
  for (const p of ['api/dropbox-preview/sample','assets/skill-video/S03-vi.vtt','assets/x.mp4','']) {
    assert.equal(await skillVideo(new Request(base+p),null),null);
  }
  const native=new Response('a',{status:206});
  assert.equal(await skillVideo(new Request(base+'assets/skill-video/S03-vi.mp4'),{fetch:()=>native}),native);
});
