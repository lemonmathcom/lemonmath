'use strict';
const vi = require('./video-puzzles.json');
const en = [
['Six and nine','60 or 47','Multiply the first number by one more than the second. This gives 5, 12, 21, 32 and finally 6 × 10 = 60. Alternatively, add each printed pair to the previous total. The last step is 32 + 6 + 9 = 47.'],
['Eight and eleven','40 or 96','Running totals give 5, 12, 21 and 21 + 8 + 11 = 40. Multiplying the first number by one more than the second also fits the examples and gives 8 × 12 = 96.'],
['Two fours','20 or 26','For a pair a, b, try 2a + b(b − 1). It gives 2, 10 and 18, then 8 + 4 × 3 = 20. Continuing only the right column by adding 8 gives 26.'],
['Two nines','63','Write 08, 15 and 24 as 4 × 2, 5 × 3 and 6 × 4. Multiply each input by the number two below it. The last pair gives 9 × 7 = 63.'],
['Five and eight','34 or 45','The running totals are 5, 12, 21 and 21 + 5 + 8 = 34. Using a × b + a for each pair also fits all three examples and gives 5 × 8 + 5 = 45.'],
['What follows 1, 3, 15, 139?','477 if the third differences stay constant','The increases are 2, 12 and 124. Their differences are 10 and 112, a gap of 102. Assuming that gap repeats gives 112 + 102 = 214, then 124 + 214 = 338, and finally 139 + 338 = 477. Other rules are possible.'],
['Hens, chicks and cows','15','A chick is 12 ÷ 3 = 4. A cow is (10 − 4) ÷ 2 = 3. A hen is (6 + 3) ÷ 2 = 4.5. Multiply first to get 4.5 × 4 − 3 = 15.'],
['How many monkeys?','−10','Use positive values. The hen is 4 because its square is 16. The bee is 3 since its square is 36 ÷ 4 = 9. Three monkeys are worth 72 ÷ 12 = 6, so one is worth 2. The result is 2 − 4 × 3 = −10.'],
['A dog and a giraffe','5','The groups are equal and total 12, so each is worth 6. One dog is 6 ÷ 3 = 2 and one giraffe is 6 ÷ 2 = 3. Their sum is 5.'],
['Two Halloween puzzles','13 and 12','Each pumpkin is 6, the dark moon is 7 and the crescent is 14 − 13 = 1. The sum is 6 + 6 + 1 = 13. Each face is 4, the castle is 6 and the web is 14 − 12 = 2, giving 4 + 6 + 2 = 12.'],
['Area of the red triangle','9 square units','Triangle ADG has base AD and its opposite vertex lies on BC, so it covers half the parallelogram. Triangles AED and EBF have bases that add to AB and the same height as the parallelogram. Together they also cover half. Cancel the two shared blue regions. The remaining areas satisfy 79 + 10 = x + 72 + 8, so x = 9.'],
['How tall is the table?','150 cm','Write h for the table height and d for the difference in animal heights. Adding h + d = 170 and h − d = 130 gives 2h = 300, so h = 150 cm.'],
['How much taller is the cat?','20 cm taller, with a 150 cm table','Swapping the animals changes the measurement by twice their height difference. Half of 170 − 130 is 20 cm. The table is 170 − 20 = 150 cm tall. Check that 150 − 20 = 130.']
];
const id = i => String(i + 1).padStart(2, '0');
function diagram() {
 const A=[125,400], B=[742,400], C=[869,829], D=[252,829], E=[327,400], F=[657,829], G=[827,687];
 function cross(a,b,c,d) {
  const u=b[0]-a[0],v=b[1]-a[1],x=d[0]-c[0],y=d[1]-c[1];
  const t=((c[0]-a[0])*y-(c[1]-a[1])*x)/(u*y-v*x);
  return [a[0]+u*t,a[1]+v*t];
 }
 const P=cross(A,G,D,E),Q=cross(A,G,E,F),R=cross(A,G,B,F),U=cross(D,G,E,F),V=cross(D,G,B,F);
 const poly=(pts,color)=>'<polygon points="'+pts.join(' ')+'" fill="'+color+'"/>';
 const y='#ffe257',blue='#b5dcf9';
 return '<svg viewBox="65 325 860 580" role="img" aria-label="ABCD · E ∈ AB, F ∈ DC, G ∈ BC"><g stroke="#162643" stroke-width="4">'+
 poly([A,B,C,D],'white')+poly([A,E,P],'#ff786a')+poly([A,P,D],blue)+poly([Q,R,V,U],blue)+poly([E,B,R,Q],y)+poly([D,P,Q,U],y)+poly([U,V,F],y)+poly([R,G,V],y)+'</g><g fill="#162643" font-size="40" text-anchor="middle" font-weight="bold">'+
 [[119,382,'A'],[742,382,'B'],[875,875,'C'],[250,875,'D'],[327,382,'E'],[657,875,'F'],[862,697,'G'],[263,437,'x'],[540,496,72],[405,671,79],[637,781,8],[733,684,10]].map(([x,y,s])=>'<text x="'+x+'" y="'+y+'">'+s+'</text>').join('')+'</g></svg>';
}
module.exports = ({lang,put,shell,esc})=>{
 const vn=lang==='vi', say=(a,b)=>vn?a:b;
 const base=say('vi/do-video','video-puzzles'),other=say('video-puzzles','vi/do-video');
 const label=say('Lời giải câu đố video','Video puzzle solutions');
 function page(suffix,title,description,body){
  const dir=base+suffix,altDir=other+suffix.replace(/^\/(?:canh-dep|scenery)(?=\/|$)/,say('/scenery','/canh-dep'));
  put(lang,dir,altDir,shell({lang,dir,altDir,title:title+' | LemonMath',description,math:false,body:'<article class="lmv" style="max-width:42rem;margin:auto;line-height:1.75">'+body+'</article>'}));
 }
 const name=i=>vn?vi[i][0]:en[i][0];
 const card='display:block;border:1px solid #90a9ba88;padding:.8em 1em;border-radius:14px;margin:.6em 0;text-decoration:none;font-weight:650';
 const scenery = require('./scenery-puzzles')({vn,page,esc});
 page('',label,say('Đối chiếu đáp án và xem từng bước giải cho 23 video đố toán.','Check your answer to each of 23 puzzles.'),'<h1>'+label+'</h1>'+scenery+vi.map((_,i)=>'<a style="'+card+'" href="'+id(i)+'/">'+id(i)+'　'+esc(name(i))+' →</a>').join(''));
 vi.forEach(([title,q,answer,...parts],i)=>{
  const task=i<6?say('Tìm một quy luật phù hợp với mọi dòng và điền dấu hỏi. Dấu cộng là ký hiệu của câu đố.','Find a rule that fits every row. The plus sign stands for the puzzle operation.'):i===10?say('Tìm diện tích tam giác đỏ trong hình bình hành ABCD. Hình không vẽ theo tỉ lệ.','Find the red area in parallelogram ABCD. Diagram not to scale.'):i>=11?say('Hai lần đo đều tính giữa hai đỉnh đầu. Chiếc bàn cao bao nhiêu?','Both gaps are measured between the tops of the animals’ heads. Find the table height.'):say('Các hình giống nhau có cùng giá trị. Tính dòng cuối.','Identical icons have equal values. Evaluate the last row.');
  const question=q==='geo'?diagram():q==='cats'?say('🐈 trên bàn · 🐢 dưới sàn → 170 cm<br>🐢 trên bàn · 🐈 dưới sàn → 130 cm','🐈 on top · 🐢 below → 170 cm<br>🐢 on top · 🐈 below → 130 cm'):q.split('|').map(s=>'<div style="white-space:nowrap">'+(esc(s)||'<hr>')+'</div>').join('');
  const source=['Mr.wow','BrainFans.com','BrainFans.com','MathEasily.com'][i-6];
  const steps=vn?parts.map(s=>s.includes('=')&&s.length<40?'<p style="font-size:1.15em;font-weight:700">'+esc(s)+'</p>':s.length<52&&!s.endsWith('.')?'<h3>'+esc(s)+'</h3>':'<p>'+esc(s)+'</p>').join(''):'<p>'+esc(en[i][2])+'</p>';
  page('/'+id(i),name(i),task,'<a href="../">← '+label+'</a><p>'+say('Tập ','Episode ')+id(i)+' / 13</p><h1>'+esc(name(i))+'</h1><p>'+task+'</p><div style="border-radius:20px;background:#f0f6fc;color:#14294d;padding:1em .25em;text-align:center;line-height:1.85;font-weight:700;font-size:clamp(15px,4.5vw,26px)">'+question+'</div><h2>'+say('Lời giải','Solution')+'</h2><p style="border-left:5px solid #19ac88;padding-left:1em;font-size:1.25em"><strong>'+esc(vn?answer:en[i][1])+'</strong></p>'+steps+(i<6?'<p><em>'+say('Các dòng mẫu chưa xác định một quy luật duy nhất. Nếu bạn có đáp án khác, hãy thử lại quy luật của mình trên từng dòng.','The examples do not determine a unique rule. Test any other proposal against every row.')+'</em></p>':'')+(source?'<small>'+say('Phỏng theo câu đố của ','Adapted from ')+source+'</small>':'')+'<a style="'+card+'" href="../'+id((i+1)%vi.length)+'/">'+say('Câu tiếp theo','Next puzzle')+' → '+esc(name((i+1)%vi.length))+'</a>');
 });
};
