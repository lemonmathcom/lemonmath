'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../data/spot-error.json');
const spot = require('../spot-error');

const grades = require('../../data/curriculum.json').grades;
const chapters = grades.flatMap(spot.topics);
const all = grades.flatMap(spot.activities);
const extra = require('../../data/spot-topics.json');

const die = [1,2,3,4,5,6];
const prime = n => n > 1 && !die.some(k => k > 1 && k < n && n % k === 0);
const keys = [8-2, 9+6, 5*4, 3*15/5, 60*(1-0.1), 1/4+1/6, 20/4*7, (11+4)/3,
  Math.sqrt((-7)**2), -8/(2*2), die.filter(n=>n%2===0 || prime(n)).length/6, 2*1**2+3];
function numeric(s) {
  const [num, den=1] = s.replace('−','-').split('/');
  return Number(num)/Number(den);
}

test('Original grade examples with independently checked transfer answers', () => {
  assert.deepEqual(data.map(d=>d.grade),Array.from({length:12},(_,i)=>i+1));
  assert.deepEqual(data.map(d=>d.step),[2,3,1,2,3,1,2,3,1,2,3,3]);
  data.forEach((d,i)=>{
    assert.equal(d.answers.length,3);
    assert.ok(Math.abs(numeric(d.answers[0])-keys[i]) < 1e-10);
    assert.ok(d.answers.slice(1).every(a=>!(Math.abs(numeric(a)-keys[i]) < 1e-10)));
    assert.ok([0,1].includes(d.reasonPos));
    assert.ok([0,1,2].includes(d.answerPos));
    for(const c of [d.vi,d.en]) {
      assert.equal(new Set(c.steps).size,3);
      assert.equal(new Set(c.reasons).size,2);
      assert.ok([c.title,c.question,c.check,c.fix,c.next,c.solution,c.home,...c.steps,...c.reasons].every(v=>v.trim()));
    }
  });
});
for(const lang of ['vi','en']) test(lang+' worksheets contain no answer key or correction',()=>{
  const packs=[];
  const {body}=spot.render(lang, d=>'../'+d.lesson+'/', '../journey/#mistakes', (n,html) => {
    packs.push(html);
    return 'g'+n+'.json';
  });
  assert.equal(packs.length,chapters.filter(c=>!c.pilot||c.name.lessons.length>1).length);
  assert.equal((body.match(/<template data-chapter/g)||[]).length,121);
  assert.equal((body.match(/<template data-index/g)||[]).length,12);
  assert.equal((body.match(/<option value/g)||[]).length,12+121+396);
  const rendered=body+packs.join('');
  assert.equal((rendered.match(/data-key/g)||[]).length,396*3);
  for(const item of all) {
    const parts=rendered.split('data-topic="'+item.hash+'"');
    assert.equal(parts.length,2,item.hash);
    const live=parts[1].split('<div class="se-paper">')[0];
    const paper=parts[1].split('<div class="se-paper">')[1].split('</section>')[0];
    assert.equal((paper.match(/<li>/g)||[]).length,3);
    assert.equal((live.match(/data-key/g)||[]).length,3);
    assert.ok(!/data-key|se-solution|se-live|se-flag|se-result/.test(paper));
  }
  assert.equal((body.match(/data-key/g)||[]).length,36);
  const sheets=body.split('<div class="se-paper">').slice(1);
  assert.equal(sheets.length,12);
  sheets.forEach((s,i)=>{
    const p=s.split('</section>')[0], c=data[i][lang];
    assert.equal((p.match(/<li>/g)||[]).length,3);
    assert.ok(!p.includes('data-key') && !p.includes(c.solution) && !p.includes(c.fix) && !p.includes(c.reasons[0]));
  });
});

test('Each lesson has its own bilingual activity and all legacy chapter targets survive',()=>{
  assert.equal(all.length,396);
  assert.equal(new Set(all.map(d=>d.hash)).size,396);
  assert.equal(new Set(all.map(d=>d.lesson)).size,396);
  assert.equal(chapters.length,121);
  assert.equal(new Set(chapters.map(d=>d.hash)).size,121);
  for(const c of chapters) {
    const defaults = all.filter(d => d.topic === c.hash && d.featured);
    assert.deepEqual(defaults.map(d=>d.lesson),[c.lesson]);
    assert.equal(defaults[0].pilot,c.pilot);
  }
  assert.equal(extra.length,109);
  for (const d of all) {
    assert.ok(d.hash.startsWith('g'+d.grade+'-'));
    assert.ok([1,2,3].includes(d.step));
    assert.equal(d.answers.length,3);
    assert.ok([0,1].includes(d.reasonPos));
    assert.ok([0,1,2].includes(d.answerPos));
    for(const c of [d.vi,d.en]){
      assert.equal(c.steps.length,3);
      assert.equal(c.reasons.length,2);
      assert.equal(new Set(c.steps).size,3);
      assert.equal(new Set(c.reasons).size,2);
      assert.notEqual(c.question,c.next);
      assert.ok([c.title,c.question,c.check,c.fix,c.next,c.solution,c.home,...c.steps,...c.reasons]
        .every(v=>v.trim()&&!v.includes('�')),d.hash);
    }
  }
});

// Recompute transfer answers independently of the answer options, in curriculum order.
test('New transfer tasks have one and only one correct numeric answer',()=>{
  const expected=[
    2+1,4,2,5*10+2,Math.max(7,4),32+5,6,
    3-1,4+3,45+8,5+3,3*60,5*3,4,6*10,50/10,312+124,3,
    720-348,42/6,14/2,3*10+5,213*4,5000+200+8,4+6+7+9,2319+1239,50000+3000+200+40+1,
    31240+14320,4*5,12240*4,2+2+4,
    Math.round(57600/1000)*1000,65,7*10000,3*100,24608+12105,360/90,37*16,5,1/2+1/8,3/5*5/8,
    2*4+3,8+4/100,5*1000**2,3.26+1.5,6*7/2,3*2*5,3*3*6,14*2.5,10-5,2/5+1/3,
    3+4*5,43%8,-6+9,3*9,4,1.7+2.30,8+5,4*3,
    -1/2+3/4,Math.sqrt(16),47,180-38-87,1,3*6-4,2/6,Math.max(6,9),4**3,
    4*3,Math.sqrt(49),360-70-110-80,8*3/4,(100-80)/80*100,
    (8*2**2+12*2)/(4*2),4/8,6*8/4,4,(9+3)/2,
    (10+2)/3,5/Math.hypot(12,5),0,5**2-2*4,15/50*100,1/4,84/2,2**2*6/3,Math.sqrt(36+28)-3,
    new Set([1,2,2,4,6]).size,Math.floor((17-4)/3),5**2+7**2-2*5*7*Math.cos(Math.PI/3),
    Math.hypot(3+3,2+6),[1,3,5,7,9][2],-1-2*2,6*5/2,4/8,
    Math.cos(240*Math.PI/180),2+5*4,(5+15*3)/4,0,3/2,Math.log2(16)+Math.log(27)/Math.log(3),10*1+3,90,
    0,1-3,(10+(15-8)*5/8)-(5+(5-3)*5/5),-2*2,3/5,3**2-2**2
  ];
  assert.equal(expected.length,extra.length);
  extra.forEach((d,i)=>{
    const numbers=d.answers.map(numeric);
    assert.ok(numbers.every(Number.isFinite),d.lesson);
    assert.equal(new Set(numbers).size,3,d.lesson);
    assert.ok(Math.abs(numbers[0]-expected[i])<1e-9,d.lesson);
  });
});

test('Additional lesson answers match the worked transfer tasks',()=>{
  const rows=require('../../data/spot-lessons.json');
  const answers={
    "numbers-6-to-10": 7+1,
    "more-fewer-same": 5-5,
    "g1-comparing-numbers": Math.max(4,9,5),
    "number-bonds": 9-6,
    "addition-within-10": 5+3,
    "addition-subtraction-facts-to-10": 10-4,
    "position-and-direction": 8,
    "comparing-two-digit-numbers": Math.max(48,27,51),
    "hundred-square": 52+10,
    "add-2-digit-numbers": 43+26,
    "subtract-1-digit-from-2-digit": 76-4,
    "subtract-2-digit-numbers": 85-32,
    "how-many-more-or-fewer": 12-8,
    "addition-facts-crossing-10": 8+7,
    "adding-on-taking-away-problems": 12-3,
    "subtraction-crossing-10": 13-8,
    "regroup-add-2-digit": 46+35,
    "regroup-subtract-1-digit": 53-9,
    "regroup-subtract-2-digit": 72-38,
    "points-lines-curves": 3-1,
    "two-times-table": 2*7,
    "intro-to-division": 18/2,
    "division-facts-for-2": 45/5,
    "multiples-of-10-and-100": 600+5*10,
    "comparing-multiples-of-10-100": Math.max(590,600,580),
    "three-digit-numbers": 700+3,
    "partitioning-hundreds-tens-ones": 475-400-5,
    "comparing-three-digit-numbers": Math.min(638,624,619),
    "vietnamese-money": 3*200+100,
    "subtract-within-1000-no-regrouping": 463-237,
    "certain-possible-impossible": 1+1+1,
    "three-times-table": 3*7,
    "four-times-table": 32/4,
    "seven-times-table": 7*9,
    "eight-times-table": 40/8,
    "nine-times-table": 9*6,
    "missing-numbers-multiply-divide": 48/8,
    "unit-fractions": 20/4,
    "circle-centre-radius-diameter": 9*2,
    "right-angles": 1+0,
    "triangles-quadrilaterals-rectangles": 2*2,
    "g3-cubes-and-cuboids": 2*(4+4),
    "multiply-2-digit-by-1-digit": 37*4,
    "division-with-remainders": 38%5,
    "two-step-problems": 8*5-3,
    "millilitres": 2*1000-450,
    "numerical-expressions": 20-3*4,
    "how-many-times-larger": 35/7,
    "roman-numerals": 10+10-1,
    "rounding-to-tens-hundreds": Math.round(538/10)*10,
    "area-square-centimetres": 8*4,
    "multiply-4-digit-by-1-digit": 2103*4,
    "divide-4-digit-by-1-digit": 6315/3,
    "rounding-thousands-ten-thousands": Math.round(67230/1000)*1000,
    "g3-vietnamese-money": 50000-3*6000,
    "likelihood-of-an-event": 1+1+0+1+0,
    "review-calculations-to-100000": 48000-6000*5,
    "odd-and-even-numbers": 1+1+1,
    "expressions-with-letters": 7*3+7,
    "three-step-problems": (15*4-12)/6,
    "numbers-in-the-millions": Math.max(5270000,5309000,5299000),
    "rounding-hundred-thousands": Math.round(851200/100000)*100000,
    "square-dm-m-mm": 7*10*10,
    "commutative-associative-addition": 235+42+65,
    "sum-and-difference-problems": (70-14)/2,
    "parallelograms-and-rhombuses": 9*4,
    "multiply-by-1-digit": 23506*3,
    "commutative-associative-multiplication": 6*(30+4),
    "multiply-divide-by-10-100-1000": 75000/100,
    "divide-by-2-digit": 832/16,
    "finding-the-mean": (8+8+14)/3,
    "unitary-method": 35/5*8,
    "g4-bar-charts": 6*3,
    "event-frequency": 1+1+0+1+0+1,
    "what-is-a-fraction": 4/9,
    "fractions-and-division": 4/7,
    "simplifying-fractions": 15/25,
    "g4-comparing-fractions": Math.max(2/7,2/3,2/5),
    "fraction-of-an-amount": 35*2/5,
    "review-natural-numbers": 249999+1,
    "review-natural-number-operations": 960/8*3,
    "review-fractions": 5*24/6,
    "decimal-fractions": 9*100/25,
    "review-fraction-operations": (3/7)/(2/5),
    "add-subtract-unlike-fractions": 5/6-3/4,
    "review-geometry-measures": 3*100*40,
    "measures-as-decimals": 6+9/100,
    "subtracting-decimals": 8.4-2.65,
    "multiplying-decimals": 2.3*0.6,
    "dividing-decimals": 6.3/0.9,
    "decimals-by-powers-of-ten": 2.45/0.01,
    "circumference-area-circle": 3.14*(8/2)**2,
    "ratios-and-percentages": 3*2000/100,
    "sum-and-ratio-problems": 56/(3+5)*3,
    "one-number-as-percentage": 9/30*100,
    "using-a-calculator": 250*18/100,
    "surface-area-of-a-cuboid": (8+5)*2*4,
    "surface-area-of-a-cube": 3*3*6,
    "volume-of-a-cuboid": 8*3*4,
    "volume-of-a-cube": 5*5*5,
    "units-of-time": 60+50+120+25,
    "multiplying-dividing-times": (120+15)/3,
    "g5-pie-charts": 60*30/100,
    "g5-review-decimals-percent": 0.072*100,
    "g5-review-geometry-measures": 9*8/2,
    "g5-review-motion-word-problems": 100/(1+15/60),
    "g5-practice-paper-1": 180-180*40/100,
    "g5-practice-paper-2": (20+12)*2-3,
    "intro-to-sets": 1+1+1+1,
    "writing-natural-numbers": 7*10**3,
    "add-subtract-natural-numbers": 91/7,
    "powers-natural-exponents": 2**5,
    "prime-numbers": [1,2,3,5,7,9].filter(prime).length,
    "highest-common-factor": 2**2*3,
    "lowest-common-multiple": 2**3*3,
    "set-of-integers": Math.max(-3,-8),
    "multiplying-integers": (-21)/(-3),
    "quadrilateral-perimeter-area": 7*4,
    "g6-equivalent-fractions": -3*3,
    "comparing-fractions-mixed-numbers": 5/8,
    "g6-multiply-divide-fractions": (1/2)/(2/3),
    "two-fraction-problems": 12/(2/5),
    "rounding-and-estimating": 63/10,
    "ratio-percentage-problems": 100*8/32,
    "points-and-lines": 1+1,
    "intro-to-angles": 180-65,
    "g6-bar-charts": (8-5)*2,
    "outcomes-and-events": 9/30,
    "set-of-rational-numbers": 4,
    "powers-of-rational-numbers": (-3/5)**2,
    "operations-and-transposition": 9+5,
    "set-of-real-numbers": 4+3,
    "identifying-parallel-lines": 180-68,
    "theorems-and-proofs": 180-110,
    "congruent-triangles-sss": 8,
    "congruence-sas-asa": 10,
    "right-triangle-congruence": 12,
    "isosceles-perpendicular-bisector": 9,
    "line-graphs": 8-4,
    "proportions": 18*2/3,
    "g7-add-subtract-polynomials": 7-3,
    "dividing-polynomials": 8/2,
    "intro-to-events": 1,
    "triangle-inequality": 4+5-1,
    "medians-angle-bisectors": 12*2/3,
    "perpendicular-bisectors-altitudes": 7,
    "polynomials-several-variables": 7-3,
    "g8-multiplying-polynomials": 3*5,
    "cubes-of-sums-differences": 3*3,
    "factorising-polynomials": 12/3,
    "isosceles-trapeziums": 67,
    "parallelograms": 16/2,
    "rectangles": 20/2,
    "rhombuses-and-squares": 90/2,
    "triangle-midline": 9*2,
    "angle-bisector-theorem": 12*15/20,
    "g8-collecting-classifying-data": 2,
    "add-subtract-algebraic-fractions": (7+3)/2,
    "multiply-divide-algebraic-fractions": (8/2)/(2/3),
    "g8-equation-word-problems": (30-3)/3,
    "intro-functions-graphs": 3*4+2,
    "linear-functions-graphs": 4,
    "gradient-of-a-line": (11-2)/(5-2),
    "experimental-theoretical-probability": 200*(12/40),
    "triangle-similarity-conditions": 6*(10/5),
    "pythagoras-theorem": Math.sqrt(5**2+12**2),
    "right-triangle-similarity": 5*9/3,
    "similar-shapes": 6*3**2,
    "simultaneous-equations-intro": +(3+2===4)+Number(3-2===1),
    "simultaneous-equation-problems": (34-2*12)/2,
    "equations-reducible-to-linear": +(8-4!==4),
    "inequalities-and-properties": -2*3,
    "square-roots-multiply-divide": Math.sqrt(144/9),
    "simplifying-root-expressions": Math.sqrt(32/2)+Math.sqrt(8/2),
    "cube-roots": Math.cbrt(-125),
    "right-triangle-side-angle-relations": 12*Math.sin(Math.PI/6),
    "intro-to-circles": 2*5,
    "arcs-and-chords": 2*Math.sqrt(10**2-8**2),
    "arc-length-sector-area": 2*9*60/360,
    "two-circle-positions": +(7-3===4),
    "function-y-equals-ax2": -3*(-2)**2,
    "quadratic-equations": (5+Math.sqrt(25-24))/2,
    "g9-equation-word-problems": (-2+Math.sqrt(4+4*24))/2,
    "frequency-tables-charts": [2,1,2,3,2,4].filter(n=>n===2).length,
    "grouped-frequency-tables": [3,4,6,8,8].filter(n=>n>=4&&n<8).length,
    "random-experiments-sample-space": 2**3,
    "circumcircle-incircle": 26/2,
    "cyclic-quadrilaterals": 180-110,
    "regular-polygons": 360/8,
    "spheres": 4*(10/2)**2,
    "entrance-exam-overview": (90-15)/5,
    "review-quadratic-vieta": -(-10)/2,
    "review-word-problems-equations": 9/(90/60),
    "review-parabola-line": 2*Number(8/2>0),
    "review-circle-geometry": Math.sqrt(13**2-5**2),
    "review-right-triangle-real-life": Math.sqrt(10**2-6**2),
    "review-statistics-probability-g9": 3/(3+5),
    "practice-paper-grade10-1": 2*Math.sqrt(16)-1,
    "practice-paper-grade10-2": (10+4)/2,
    "practice-paper-grade10-3": 90-150/2,
    "statements": [2>1,3>2,4<3].filter(Boolean).length,
    "systems-linear-inequalities": Math.min(8-3,9-2*3),
    "trig-ratios-0-180": Math.cos(2*Math.PI/3),
    "vector-basics": 4*3,
    "vector-sum-difference": 8+3,
    "scalar-multiplication": Math.abs(-3)*4,
    "dot-product": 2*5*Math.cos(Math.PI/3),
    "approximations-errors": Math.abs(100-103),
    "dispersion": 15-4,
    "functions": Math.sqrt(9-5),
    "sign-of-quadratic": 6-2-1,
    "equations-reducible-quadratic": [3,-2].filter(x=>Math.sqrt(x+6)===x).length,
    "lines-angles-distances": 15/Math.hypot(3,4),
    "circles": -2,
    "conic-sections": Math.sqrt(25-9),
    "counting-rules": 3*4,
    "binomial-theorem": 5*4/2,
    "probability-practice": 6/36,
    "trig-formulas": 2*Math.sin(Math.PI/4)*Math.cos(Math.PI/4),
    "trig-function-graphs": 2/(1/2),
    "basic-trig-equations": [60,120,240,300].filter(x=>Math.sin(x*Math.PI/180)>0).length,
    "sequences-intro": 4**2+1,
    "geometric-progressions": 3*2**3,
    "grouped-data": (10+20)/2,
    "lines-planes-space": Number(1!==0),
    "line-plane-parallel": Number(1===0),
    "parallel-planes": 6/2,
    "parallel-projection": 12/3,
    "function-limits": 3+3,
    "continuity": 2*3+1,
    "real-exponents": 9**(3/2),
    "exp-log-functions": [0,1,2,3,4].filter(x=>x-1>0).length,
    "exp-log-equations": Math.round(Math.log(1/9)/Math.log(1/3))+1,
    "derivative-definition": 2*3,
    "second-derivative": 6*2,
    "perpendicular-lines-space": 180/2,
    "orthogonal-projection-angle": 90-60,
    "perpendicular-planes": 6-2,
    "distances-space": Math.sqrt(13**2-5**2),
    "volumes": 12*6/3,
    "union-intersection-events": [1,3,5].filter(x=>x>2).length,
    "multiplication-rule": (1/2)*(1/4),
    "max-min-values": Math.max((-3)**2,4**2,0),
    "asymptotes": 6/2,
    "graphing-functions": 2**2-4*2,
    "derivative-real-problems": 24/4,
    "vectors-in-space": 3+4,
    "vector-coordinate-operations": 1*2+2*1+3*1,
    "grouped-variance-sd": ((2-4)**2+(6-4)**2)/2,
    "definite-integrals": 2*(1-4),
    "integral-applications": 2*2**2/2,
    "line-equation-space": 2-3,
    "angle-formulas-space": 180-120,
    "sphere-equation": Math.sqrt(36),
    "total-probability-bayes": (0.5*0.5)/(0.5*0.5+0.5*0.25),
    "exam-format-strategy": 90-30-28-20,
    "review-functions-derivatives": 2*Number(4>0),
    "review-optimisation-real-life": 12/2,
    "review-space-geometry": Math.hypot(3,4,12),
    "review-coordinates-space": (2+8)/2,
    "review-trig-exp-log-sequences": Math.log2(32),
    "review-statistics-probability": 3/(3+2),
    "practice-paper-thpt-1": 3**2,
    "practice-paper-thpt-2": Math.hypot(0,5,12),
    "practice-paper-thpt-3": 1-(2/3)**2,
    "practice-paper-thpt-4": 2**4,
    // Nine extension lessons (Common Core / England), added 23/12/2026.
    "combining-shapes": 3*2,
    "number-shape-patterns": 3+(6-1)*5,
    "us-customary-units": 4*12,
    "line-plots-fractions": (2+2+3)/4,
    "standard-form": Math.floor(Math.log10(0.0036)),
    "random-samples": 600*10/40,
    "cross-sections-of-solids": 10*6,
    "scatter-plots-two-way-tables": 2*12+15,
    "coordinate-transformations": -5,
  };
  assert.equal(rows.length,275);
  assert.equal(Object.keys(answers).length,rows.length);
  for (const d of rows){
    const options=d.answers.map(numeric), expected=answers[d.lesson];
    assert.ok(options.every(Number.isFinite),d.lesson);
    assert.equal(new Set(options).size,3,d.lesson);
    assert.ok(Math.abs(options[0]-expected)<1e-9,d.lesson);
    assert.equal(options.filter(x=>Math.abs(x-expected)<1e-9).length,1,d.lesson);
  }
});
