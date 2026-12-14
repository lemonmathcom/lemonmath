const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const skills=require('../../data/core-skills.json');
const video=require('../../data/skill-video.json');
const core=require('../core-skills.js');
const folder=path.join(__dirname,'../../assets/skill-video');
test('All skill videos have paired languages, captions, previews and transcripts',()=>{
  assert.deepEqual(Object.keys(video),skills.map(s=>s.id));
  for(const skill of skills)for(const l of ['vi','en']){
    const name=skill.id+'-'+l;
    const info=video[skill.id][l];
    assert.equal(info.lines.length,8);
    assert.ok(info.duration>12 && info.duration<90);
    const file=ext=>path.join(folder,name+'.'+ext);
    assert.ok(fs.statSync(file('mp4')).size>100000);
    assert.ok(fs.statSync(file('jpg')).size>4000);
    const captions=fs.readFileSync(file('vtt'),'utf8');
    assert.ok(captions.startsWith('WEBVTT'));
    assert.equal((captions.match(/-->/g)||[]).length,8);
    info.lines.forEach(line=>assert.ok(captions.replace(/\s+/g,' ').includes(line)));
    const cues=captions.trim().split(/\r?\n\r?\n/).slice(1);
    const seconds=t=>t.split(':').reduce((a,b)=>a*60+Number(b),0);
    let last=0;
    cues.forEach((cue,index)=>{
      const [times,...rows]=cue.split(/\r?\n/);
      const [a,b]=times.split(' --> ').map(seconds);
      assert.ok(a>=last && b>a && b<=info.duration);
      assert.ok(rows.length<=2 && rows.every(s=>s.length<=42),name);
      assert.equal(rows.join(' '),info.lines[index]);
      assert.ok(info.lines[index].length/(b-a)<17.1);
      last=b;
    });
    const block=core.lessonVideo(l,skill.lesson);
    assert.equal((block.match(/<video /g)||[]).length,2);
    assert.equal((block.match(/<track kind="captions"/g)||[]).length,2);
    assert.ok(block.includes('id="video-'+skill.id+'"'));
    assert.ok(block.includes('data-lang="'+l+'" aria-pressed="true"'));
    assert.ok(block.includes('class="sv-panel" lang="'+l+'">'));
    assert.doesNotMatch(block,/autoplay/);
  }
});
test('Video on B only, no remote assets on offline pages or unrelated lessons',()=>{
  for(const l of ['en','vi']){
    assert.equal(core.lessonVideo(l,'unknown'),'');
    assert.doesNotMatch(core.offline(l),/<video|<track|skill-video/);
    const pages=[];
    core.write({lang:l,lessons:skills.map(s=>({id:s.lesson})),lessonDir:(_,s)=>s.id,relDir:(_,d)=>d,other:()=>l==='en'?'vi':'en',put:(_,d,alt,body)=>pages.push(body),shell:({body})=>body});
    const tasks=pages[0].split('<details class="c-task"').slice(1);
    assert.equal(tasks.length,36);
    for(const task of tasks)assert.equal(task.includes('class="skill-video"'),task.split('>')[0].endsWith('-B"'));
  }
});
