const { test } = require('node:test');
const assert = require('node:assert/strict');
const { models, picture, html } = require('../../assets/discover-area.js');

test('Every slider has a single reachable target and a static starting illustration', () => {
  for (const [key, model] of Object.entries(models)) {
    const [min, max, step, start] = model.range;
    for (const lang of ['vi', 'en']) {
      assert.ok(html(key, lang).includes(picture(key, lang, start)));
      let hits = 0;
      for (let v = min; v <= max; v += step) {
        const markup = picture(key, lang, v);
        assert.doesNotMatch(markup, /NaN|Infinity|undefined/);
        if (markup.includes('class="area-hit"')) hits++;
      }
      assert.equal(hits, 1, key);
    }
  }
});

test('Displayed measurements match independent area calculations', () => {
  for (let d=0; d<=5; d++) assert.match(picture('shear','vi',d), /18 cm²/);
  for (let m=1; m<10; m++) {
    const left=30*m/10;
    const text=picture('median','en',m);
    assert.ok(text.includes('S(ABM) = '+left+' m²') && text.includes('S(AMC) = '+(30-left)+' m²'));
  }
  for (let b=1; b<=8; b++) assert.ok(picture('tiles','vi',b).includes('= '+(100-b*b)+' cm²'));
  for (let a=30; a<=150; a+=5) {
    const area = 24*Math.cos((a-90)*Math.PI/180);
    const shown = picture('hinge','en',a).match(/S [≈=] ([\d.]+) cm²/);
    assert.ok(Math.abs(Number(shown[1])-area)<0.00501);
  }
  for (let t=0; t<=6; t++) {
    const text=picture('signed','en',t);
    assert.equal(Number(text.match(/I = [^=]+ = (-?[\d.]+)/)[1]),18-6*t);
    assert.equal(Number(text.match(/S = [^=]+ = ([\d.]+)/)[1]),(t-3)**2+9);
  }
});
