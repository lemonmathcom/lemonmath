'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const {html,model,ranges,construct,divisors}=require('../../assets/discover-trials.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
function visit(key,fn,p=[]){
  if(p.length===ranges[key].length) return fn(p);
  const [,lo,end,step]=ranges[key][p.length];
  const max=typeof end==='function'?end(...p):end;
  for(let k=lo;k<=max;k+=step)visit(key,fn,p.concat(k));
}
const answer=(key,p)=>{
  const m=model(key,'en',p,true);
  return m.options[m.answer].replace('−','-');
};
test('All bilingual slider states have three distinct choices and finite diagrams',()=>{
  for(const key of Object.keys(ranges)) for(const lang of ['vi','en']){
    assert.match(html(key,lang),/role="status"/);
    visit(key,p=>{
      for(const show of [false,true]){
        const m=model(key,lang,p,show);
        assert.equal(new Set(m.options).size,3);
        assert.ok(m.options[m.answer]&&m.question&&m.why&&m.hint);
        assert.doesNotMatch(JSON.stringify(m),/undefined|NaN|Infinity/);
      }
    });
  }
});
test('Negative numbers with ties away from zero',()=>{
  visit('round',p=>assert.equal(+answer('round',p),-Math.round(-p[0]/100)));
});
test('Sequential discounts commute',()=>{
  visit('sale',([a,b])=>{
    assert.equal(answer('sale',[a,b]),answer('sale',[b,a]));
    near(parseFloat(answer('sale',[a,b])),a+b-a*b/100);
  });
});
test('Angle between the two segments',()=>{
  visit('bend',([a,b])=>{
    const r=Math.PI/180;
    const dot=Math.cos(a*r)*Math.cos(b*r)-Math.sin(a*r)*Math.sin(b*r);
    near(parseFloat(answer('bend',[a,b])),Math.acos(dot)/r);
  });
});
test('Sum from the unmodified fractions',()=>{
  visit('sum',([d,n])=>{
    let total=0;
    for(let i=1;i<1+n*d;i+=d)total+=d/(i*(i+d));
    const [a,b]=answer('sum',[d,n]).split('/');
    near(total,a/b);
  });
});
test('Positive pairs in ascending order agree with direct enumeration',()=>{
  for(let n=2;n<=9;n++){
    const pairs=[];
    for(let x=n+1;x<=2*n;x++)for(let y=x;y<=n*(n+1);y++)if(n*(x+y)===x*y)pairs.push([x,y]);
    assert.deepEqual(divisors(n).map(d=>[n+d,n+n*n/d]),pairs);
    assert.equal(+answer('pair',[n,1]),pairs.length);
    for(let d=1;d<=n;d++)assert.equal(model('pair','en',[n,d],true).image.includes('Both denominators'),n*n%d===0);
  }
});
test('Outward squares, square of centres and clockwise quarter turn about Q',()=>{
  visit('centres',([s,h])=>{
    const {base,squares,centres}=construct(s,h);
    const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]];
    function square(points){
      for(let i=0;i<4;i++){
        const u=sub(points[(i+3)%4],points[i]),v=sub(points[(i+1)%4],points[i]);
        near(u[0]*v[0]+u[1]*v[1],0);
        near(Math.hypot(...u),Math.hypot(...v));
      }
    }
    squares.forEach((sq,i)=>{
      square(sq);
      const v=sub(sq[1],sq[0]),w=sub(centres[i],sq[0]);
      assert.ok(v[0]*w[1]-v[1]*w[0]>0);
      near(2*centres[i][0],sq[0][0]+sq[2][0]);
      near(2*centres[i][1],sq[0][1]+sq[2][1]);
    });
    square(centres);
    const [P,Q,R]=centres;
    for(const [p,q] of [[base[1],base[2]],[P,R]]){
      const [x,y]=sub(p,Q);
      near(Q[0]-y,q[0]);
      near(Q[1]+x,q[1]);
    }
    near(Math.hypot(...sub(P,Q)),Math.hypot(8+h,s)/Math.SQRT2);
  });
});
