'use strict';
const syllabi = [null, require('./lab-p1.cjs'),require('./lab-p2.cjs'),require('./lab-p3.cjs')]; syllabi[10]=require('./lab-p10.cjs');
const num = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function C(title,question,control,values,render){
  const frames=values.map((v,k)=>{
    const [label,drawing,caption,...steps]=render(v,k);
    if(!label||!drawing||!caption||steps.length<3||steps.some(s=>!s)) throw Error('Incomplete frame for '+title);
    return {label:String(label),drawing,caption,steps};
  });
  return {title,question,control,frames};
}
const day = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const compare = (x,y) => x<y?'<':x>y?'>':'=';
const place = ['ones','tens','hundreds','thousands','ten thousands','hundred thousands'];
const singular = i=>place[i].slice(0,-1);
function cmp(a,b) {
  if(a===b) return 'The digits match in every place, so the numbers are equal.';
  if(String(a).length!==String(b).length) return `${num(Math.max(a,b))} has more digits, so it is larger.`;
  const rank = [...String(a)].findIndex((d,i)=>d!==String(b)[i]);
  const x=String(a)[rank], y=String(b)[rank];
  return `Read from the left. The first difference is in the ${place[String(a).length-1-rank]} place. Here ${x} ${compare(+x,+y)} ${y}.`;
}
function asDigits(n) {
  const d=[...String(n)].reverse();
  return d.map((v,i)=>`${v} ${v==="1"?singular(i):place[i]}`).reverse().join(', ');
}
function split(n) {
  return [...String(n)].reverse().map((d,k)=>Number(d)*10**k).filter(Boolean).reverse().map(num).join(' + ');
}
function arithmetic(a,b,minus){
 const A=[...String(a)].reverse().map(Number),B=[...String(b)].reverse().map(Number);
 let relay=0;
 return A.map((x,i)=>{
    const y=B[i]||0;
    if(minus){
      const z=x-relay, loan=z<y, h=z+10*(loan?1:0);
      const why=relay?'After the last exchange, you have '+z+'. ':'';
      relay=loan?1:0;
      return `Work in the ${place[i]} column. ${why}${loan?'Exchange 1 '+singular(i+1)+' for 10 '+place[i]+'. ':''}${h} − ${y} = ${h-y}.`;
    }
    const s=x+y+relay;
    const msg=`In the ${place[i]} column, ${x} + ${y}${relay?' + 1':''} = ${s}.${s>=10&&i<A.length-1?' Write '+s%10+' and carry 1 '+singular(i+1)+'.':''}`;
    relay=Math.floor(s/10);
    return msg;
 });
}
const bars=(a,b,c,d)=>['bars',[a,b],[c,d]];
function calc(t,q,c,A,B,minus,unit,done,why,labels=['Start','Change']){
 return C(t,q,c,B,b=>{
  let a=A,r=minus?a-b:a+b,op=minus?'−':'+';
  const drawing=a<=10&&a+b<=20&&!minus?['dots',a,b,'dot']:bars(a,b,...labels);
  const noun=b===1&&unit.endsWith('s')?unit.slice(0,-1):unit;
  let steps=[];
  if(a<10&&minus)steps=[`Count back ${b} step${b===1?"":"s"} from ${a}. Say ${Array.from({length:b},(_,k)=>a-k-1).join(', ')}.`];
  else if(r<=10&&!minus)steps=[`Start at ${a}. Count on ${b} more to get ${Array.from({length:b},(_,k)=>a+k+1).join(', ')}.`];
  else if(a<20&&minus&&r<10)steps=[`Take away ${a-10} to make 10. You still need to take away ${b} − ${a-10} = ${b-a+10}.`,`That leaves 10 − ${b-a+10} = ${r}.`];
  else if(a<10&&r>10&&!minus)steps=[`Start with ${a}. Add ${10-a} to make 10. Split ${b} into ${10-a} and ${r-10}.`,`Add the rest to 10. You get 10 + ${r-10} = ${r}.`];
  else steps=arithmetic(a,b,minus);
  return [`${num(b)} ${noun}`,drawing,`Look at the two groups. The first has ${num(a)} ${unit}. The second has ${num(b)} ${noun}.`,why,...steps,`${num(a)} ${op} ${num(b)} = ${num(r)}. ${done(num(r),b)}`];
 });
}
function table(t,q,c,vals,k,unit,group,success,divide=false){
 return C(t,q,c,vals,n=>{
  const total=n*k, items=Array.from({length:n},(_,i)=>k*(i+1));
  const label=divide?`${total} ${unit}`:`${n} ${group}`;
  return [label,['grid',k,n,total],`Each square stands for one item. Each row stands for a group of ${k} ${unit}. ${divide?'In total, '+total+' '+unit:'Count '+n+' '+group}.`,
    divide?`How many groups can you make from ${total} ${unit} with ${k} in each?`:`The groups are equal. Add ${k} a total of ${n} times.`,
    `Count row by row. Say ${items.join(', ')}. ${k} × ${n} = ${total}.`,
    divide?`Use the multiplication fact to divide. ${total} ÷ ${k} = ${n}. ${success(n,total)}`:success(n,total)
  ];
 });
}
const helpers={C,day,cmp,compare,asDigits,place,split,num,bars,calc,table};
module.exports = function(grade,index,id){
  const fn=syllabi[grade];
  if(!fn) throw Error('Unknown grade '+grade);
  const pair=fn(index,helpers);
  if(pair?.length!==2) throw Error('Missing experiments for '+id);
  return pair;
};
