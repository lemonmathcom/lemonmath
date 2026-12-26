'use strict';
const syllabi = [null, require('./lab-p1.cjs'),require('./lab-p2.cjs'),require('./lab-p3.cjs')]; syllabi[10]=require('./lab-p10.cjs');
const num = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function C(title,question,control,values,render){
  const frames=values.map((v,k)=>{
    const [label,drawing,caption,...steps]=render(v,k);
    if(!label||!drawing||!caption||steps.length<3||steps.some(s=>!s)) throw Error('Khung chưa đủ dữ kiện '+title);
    return {label:String(label),drawing,caption,steps};
  });
  return {title,question,control,frames};
}
const day = ['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];
const compare = (x,y) => x<y?'<':x>y?'>':'=';
const place = ['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn'];
function cmp(a,b) {
  if(a===b) return 'Hai số giống nhau ở từng hàng nên bằng nhau.';
  if(String(a).length!==String(b).length) return `Số ${num(Math.max(a,b))} có nhiều chữ số hơn nên lớn hơn.`;
  const rank = [...String(a)].findIndex((d,i)=>d!==String(b)[i]);
  const x=String(a)[rank], y=String(b)[rank];
  return `So từ trái sang phải. Hàng ${place[String(a).length-1-rank]} là chỗ đầu tiên khác nhau, ${x} ${compare(+x,+y)} ${y}.`;
}
function asDigits(n) {
  const d=[...String(n)].reverse();
  return d.map((v,i)=>`${v} ${place[i]}`).reverse().join(', ');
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
      const why=relay?'Sau lần đổi trước, còn '+z+'. ':'';
      relay=loan?1:0;
      return `Hàng ${place[i]}. ${why}${loan?'Đổi 1 '+place[i+1]+' lấy 10 '+place[i]+'. ':''}${h} − ${y} = ${h-y}.`;
    }
    const s=x+y+relay;
    const msg=`Hàng ${place[i]}. ${x} + ${y}${relay?' + 1':''} = ${s}.${s>=10&&i<A.length-1?' Viết '+s%10+', nhớ 1 '+place[i+1]+'.':''}`;
    relay=Math.floor(s/10);
    return msg;
 });
}
const bars=(a,b,c,d)=>['bars',[a,b],[c,d]];
function calc(t,q,c,A,B,minus,unit,done,why,labels=['Ban đầu','Thay đổi']){
 return C(t,q,c,B,b=>{
  let a=A,r=minus?a-b:a+b,op=minus?'−':'+';
  const drawing=a<=10&&a+b<=20&&!minus?['dots',a,b,'dot']:bars(a,b,...labels);
  let steps=[];
  if(a<10&&minus)steps=[`Đếm lùi ${b} lần từ ${a}, em đọc ${Array.from({length:b},(_,k)=>a-k-1).join(', ')}.`];
  else if(r<=10&&!minus)steps=[`Từ ${a}, em đếm thêm ${b} lần, được ${Array.from({length:b},(_,k)=>a+k+1).join(', ')}.`];
  else if(a<20&&minus&&r<10)steps=[`Bớt ${a-10} để còn 10. Cần bớt tiếp ${b} − ${a-10} = ${b-a+10}.`,`Còn lại 10 − ${b-a+10} = ${r}.`];
  else if(a<10&&r>10&&!minus)steps=[`Từ ${a} cần thêm ${10-a} để được 10. Tách ${b} thành ${10-a} và ${r-10}.`,`Gộp phần còn lại với 10, được 10 + ${r-10} = ${r}.`];
  else steps=arithmetic(a,b,minus);
  return [`${num(b)} ${unit}`,drawing,`Quan sát hình từ trái sang phải. Nhóm đầu có ${num(a)} ${unit}, nhóm tiếp theo có ${num(b)} ${unit}.`,why,...steps,`${num(a)} ${op} ${num(b)} = ${num(r)}. ${done(num(r),b)}`];
 });
}
function table(t,q,c,vals,k,unit,group,success,divide=false){
 return C(t,q,c,vals,n=>{
  const total=n*k, items=Array.from({length:n},(_,i)=>k*(i+1));
  const label=divide?`${total} ${unit}`:`${n} ${group}`;
  return [label,['grid',k,n,total],`Mỗi ô thay cho một ${unit}. Mỗi hàng là một ${group} gồm ${k} ${unit}. ${divide?'Có tất cả '+total+' '+unit:'Có '+n+' '+group}.`,
    divide?`Tìm xem ${total} ${unit} xếp được bao nhiêu nhóm, mỗi nhóm ${k} ${unit}.`:`Các nhóm đều nhau. Mỗi hàng có ${k} ô. Em cộng ${k} với chính nó cho đủ ${n} số hạng.`,
    `Đếm theo từng hàng, em được ${items.join(', ')}. ${k} × ${n} = ${total}.`,
    divide?`Từ phép nhân, suy ra ${total} ÷ ${k} = ${n}. ${success(n,total)}`:success(n,total)
  ];
 });
}
const helpers={C,day,cmp,compare,asDigits,place,split,num,bars,calc,table};
module.exports = function(grade,index,id){
  const fn=syllabi[grade];
  if(!fn) throw Error('Lớp không hợp lệ '+grade);
  const pair=fn(index,helpers);
  if(pair?.length!==2) throw Error('Thiếu tình huống '+id);
  return pair;
};
