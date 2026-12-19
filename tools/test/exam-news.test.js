'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const publish = require('../exam-news');
test('Exam News has 21 paired articles with practice, sources and working links', () => {
  const pages = new Map();
  for(const lang of ['en','vi']) publish(lang,{
    pressDir:l=>l==='vi'?'vi/news':'news',other:l=>l==='vi'?'en':'vi',
    abs:d=>'https://lemonmath.com/'+d+'/',esc:s=>s.replaceAll('<','&lt;'),shell:x=>x,
    put:(l,d,alt,page)=>{assert.equal(l,lang);assert.equal(alt,page.altDir);assert(!pages.has(d));pages.set(d,page);}
  });
  assert.equal(pages.size,44);
  for(const key of ['title','description']) assert.equal(new Set([...pages.values()].map(p=>p[key])).size,44);
  for(const [d,p] of pages){
    assert.equal(pages.get(p.altDir).altDir,d);
    const qn=d.endsWith("/quang-ninh-toan-9-hk1-2026");
    if(!qn) assert.match(p.body,/\/vi\/on-hk1\/ha-noi-2026\//);
    assert.doesNotMatch(p.body,/undefined|NaN|\[object Object\]/);
    if(qn){
      assert.match(p.title,/Quảng Ninh/);
      assert(p.body.includes('href="/assets/quang-ninh-2026/toan-9-hk1-quang-ninh-tron-bo.pdf"'));
      assert.equal(p.jsonld[0].datePublished,'2026-12-19');
      assert.equal(p.body.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g).length,10);
      assert(pages.get(d.slice(0,d.lastIndexOf('/'))).body.includes('href="quang-ninh-toan-9-hk1-2026/"'));
    } else if(p.jsonld.length){
      assert.match(p.title,/Hà Nội|Hanoi/);
      assert.match(p.description,/18\/12\/2026|18 December 2026/);
      assert.match(p.body,/2026–(20)?27/);
      const images=[...p.body.matchAll(/href="(\/vi\/on-hk1\/ha-noi-2026\/(\d+)\/(?:1216\/)?)"><img src="([^"]+)" width="(\d+)" height="(\d+)"[^>]+alt="([^"]+)"/g)];
      assert.equal(images.length,/\/(overview|seven-days)$/.test(d)?3:1,d);
      assert.equal(p.jsonld[0].image.length,images.length);
      for(const [,path,g,src,width,height,alt] of images){
        const png=require('node:fs').readFileSync(__dirname+'/../..'+src);
        assert.equal(png.readUInt32BE(16),+width);
        assert.equal(png.readUInt32BE(20),+height);
        assert(alt.includes(g));
        const n=src.match(/trang-(\d+)\.png$/)[1];
        const pdf='Toan-'+g+'-Ha-Noi-18-12-2026'+(g==='12'?'-ma-1216':'')+'.pdf';
        assert(require('node:fs').existsSync(__dirname+'/../hn18/papers/'+pdf));
        assert(p.body.includes('href="'+path+pdf+'#page='+n+'"'));
      }
      assert.match(p.body,/<details><summary>.+?<\/summary><p>.+?<\/p><\/details>/);
      assert.equal(p.jsonld[0].inLanguage,p.lang);
      assert.notEqual(p.title,pages.get(p.altDir).title);
      assert(pages.get(d.slice(0,d.lastIndexOf('/'))).body.includes('href="'+d.split('/').pop()+'/"'));
    }
    for(const [,href] of p.body.matchAll(/href="([^"]+)"/g)){
      if(qn && href.startsWith('/assets/quang-ninh-2026/')){
        assert(require('node:fs').existsSync(__dirname+'/../..'+href));
        continue;
      }
      if(href.startsWith('/vi/on-hk1/'))continue;
      const u = new URL(href,'https://lemonmath.com/'+d+'/');
      const page=pages.get(u.pathname.slice(1,-1));
      assert(page,href);
      if(u.hash)assert(page.body.includes('id="'+u.hash.slice(1)+'"'));
    }
  }
});
