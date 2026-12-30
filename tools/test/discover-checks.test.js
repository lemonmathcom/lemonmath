const { test } = require('node:test');
const assert = require('node:assert/strict');
const { models, html, picture, response } = require('../../assets/discover-checks.js');

test('Each prediction has three choices with individual feedback in both languages', () => {
  const answers = { brackets: 1, square: 0, parabola: 2, quartiles: 1 };
  for (const lang of ['vi','en']) {
    for (const [id, correct] of Object.entries(answers)) {
      const m = models[id], [min,max,start] = m.range;
      const page = html(id,lang);
      assert.ok(page.includes(picture(id,lang,start)));
      assert.equal((page.match(/data-pick=/g)||[]).length,3);
      assert.equal((page.match(/data-step=/g)||[]).length,id==='quartiles'?3:0);
      const feedback = m.choices.map((_,i) => response(id,lang,i));
      assert.equal(new Set(feedback).size,3);
      feedback.forEach((message,i) => {
        assert.equal(message.startsWith(lang==='vi'?'Đúng rồi!':'Correct!'),i===correct);
      });
      for(let v=min;v<=max;v++) assert.doesNotMatch(picture(id,lang,v),/undefined|NaN|Infinity|−0\b/);
      assert.throws(()=>picture(id,lang,max+1),RangeError);
    }
  }
});

test('The incorrect expression charges ten more than the original bill', () => {
  for(let x=0;x<=6;x++) {
    const values = [...picture('brackets','en',x).matchAll(/<b>([−\d]+)<\/b>/g)].map(m=>Number(m[1].replace('−','-')));
    assert.deepEqual(values,[17-3*x,7-3*x,7-3*x]);
  }
});
test('Shifted square has a unique minimum and symmetric values', () => {
  for(let x=0;x<=8;x++) {
    const markup=picture('square','vi',x);
    assert.ok(markup.includes('<b>'+(x*x-8*x+23)+'</b>'));
    assert.equal(markup.includes('class="ck-target"'),x===4);
  }
});
test('Discriminant and intercepts agree with the curve at each height', () => {
  for(let k=-4;k<=4;k++){
    const markup=picture('parabola','en',k);
    const delta=16-4*(4+k);
    assert.ok(markup.replaceAll('−','-').includes('Δ = '+delta+'<'));
    const roots=[...markup.matchAll(/<circle cx="([\d.]+)" cy="138" r="6" fill="#b83928"/g)];
    assert.equal(roots.length,delta===0?1:delta>0?2:0);
    for(const p of roots){
      const x=2+(Number(p[1])-200)/53;
      assert.ok(Math.abs(x*x-4*x+4+k)<1e-10);
    }
    const curve=markup.match(/M([\d.]+) ([\d.]+) Q200 ([\d.]+) ([\d.]+) ([\d.]+)/);
    const [x0,y0,ym,x1,y1]=curve.slice(1).map(Number);
    for(let n=0;n<=8;n++){
      const t=n/8;
      const x=2+((1-t)*x0+t*x1-200)/53;
      const y=(138-((1-t)**2*y0+2*(1-t)*t*ym+t*t*y1))/21;
      assert.ok(Math.abs(y-((x-2)**2+k))<1e-9);
    }
  }
});
test('Only the second edit changes the IQR', () => {
  for(const [step,range,iqr] of [[0,7,4],[1,79,4],[2,79,35.5]]){
    const m=picture('quartiles','en',step);
    assert.ok(m.includes('= <b>'+range+'</b><br>IQR'));
    assert.ok(m.endsWith('= <b>'+iqr+'</b></div>'));
    assert.ok(picture('quartiles','vi',step).includes('= <b>'+String(iqr).replace('.',',')+'</b>'));
  }
});
