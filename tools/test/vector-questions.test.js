const test = require('node:test'), assert = require('node:assert/strict');
const make = require('../../assets/tools/vector-questions');
const { hintSteps } = require('../../assets/tools/math-practice-bank');
for (let kind = 0; kind < 9; kind++) test('Vectors · 10 000 seeds in both languages, type '+kind, () => {
  for (let seed = 1; seed <= 10000; seed++) {
    for (const vi of [true,false]) {
      const item = make(seed, kind, vi);
      const [a,b,c,d,e,f,k] = item.args;
      assert.ok(item.args.every(n => Number.isInteger(n) && Math.abs(n) <= 9));
      assert.equal(new Set(item.o).size, 4);
      assert.ok(!/NaN|undefined|Infinity/.test(item.q + item.e + item.o));
      const keys = item.o.map(html => {
        const s = html.replace(/<[^>]+>/g, '');
        if (kind === 4) {
          const m = s.match(/^(\d*)\\sqrt\{(\d+)\}$/);
          if (m) for (let f = 2; f*f <= Number(m[2]); f++) assert.notEqual(+m[2]%(f*f),0);
          return (m ? Number(m[1]||1)**2*Number(m[2]) : Number(s)**2) === a*a + b*b;
        }
        if (kind === 7) return 2*Number(s) === (a+c)**2+(b+d)**2-a*a-b*b-c*c-d*d;
        const [x,y] = s.slice(1,-1).split(/[;,]/).map(Number);
        switch (kind) {
          case 0: return a+x===c && b+y===d;
          case 1: return x-c===a && y-d===b;
          case 2: return x+c===a && y+d===b;
          case 3: return x/k===a && y/k===b;
          case 5: return x-a===c-x && y-b===d-y;
          case 6: return (x-a)+(x-c)+(x-e)===0 && (y-b)+(y-d)+(y-f)===0;
          case 8: return x*a+y*b===0;
        }
      });
      assert.equal(keys.filter(Boolean).length,1);
      assert.equal('ABCD'[keys.indexOf(true)],item.k);
      if (seed < 20) assert.ok(hintSteps(item).length);
    }
  }
});
