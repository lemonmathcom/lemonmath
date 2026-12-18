'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const publish = require('../exam-news');
test('Hanoi News has 20 paired articles with practice, sources and working links', () => {
  const pages = new Map();
  for(const lang of ['en','vi']) publish(lang,{
    pressDir:l=>l==='vi'?'vi/news':'news',other:l=>l==='vi'?'en':'vi',
    abs:d=>'https://lemonmath.com/'+d+'/',esc:s=>s.replaceAll('<','&lt;'),shell:x=>x,
    put:(l,d,alt,page)=>{assert.equal(l,lang);assert.equal(alt,page.altDir);assert(!pages.has(d));pages.set(d,page);}
  });
  assert.equal(pages.size,42);
  for(const [d,p] of pages){
    assert.equal(pages.get(p.altDir).altDir,d);
    assert.match(p.body,/\/vi\/on-hk1\/ha-noi-2026\//);
    assert.doesNotMatch(p.body,/undefined|NaN|\[object Object\]/);
    if(p.jsonld.length){
      assert.match(p.body,/<details><summary>.+?<\/summary><p>.+?<\/p><\/details>/);
      assert.equal(p.jsonld[0].inLanguage,p.lang);
      assert.notEqual(p.title,pages.get(p.altDir).title);
      assert(pages.get(d.slice(0,d.lastIndexOf('/'))).body.includes('href="'+d.split('/').pop()+'/"'));
    }
    for(const [,href] of p.body.matchAll(/href="([^"]+)"/g)){
      if(href.startsWith('/vi/on-hk1/'))continue;
      const u = new URL(href,'https://lemonmath.com/'+d+'/');
      const page=pages.get(u.pathname.slice(1,-1));
      assert(page,href);
      if(u.hash)assert(page.body.includes('id="'+u.hash.slice(1)+'"'));
    }
  }
});
