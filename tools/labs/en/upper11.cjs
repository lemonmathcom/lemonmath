'use strict';
const N = x => x.toLocaleString('en-GB',{maximumFractionDigits:3});
const L=(title,question,control,values,fn,unit='')=>({title,question,control,frames:values.map((x,i)=>{
  const [drawing,caption,...steps]=fn(x,i);
  return {label:typeof x==='string'?x:N(x)+unit,drawing,caption,steps};
})});
const B=(a,...b)=>['bars',a,b], flow=(...s)=>['flow',s], P=(n,d)=>['pie',n,d];
// Include the actual chosen abscissa even if it falls between sample points.
const plot=(f,end,x,start=0)=>{
 const xs=Array.from({length:49},(_,i)=>start+(end-start)*i/48);
 const index=Math.round((x-start)*48/(end-start));
 xs[index]=x;
 return ['plot',xs.map(t=>[t,f(t)]),index];
};
const T=(x,y)=>['triangle',x,y], V=(x,y,z)=>['cube',x,y,z], seq=[1,2,3], even=[2,4,6];
const logLab=(t,q,u,base,values,unit)=>L(t,q,u,values.map(x=>base**x),y=>{
  const x=Math.round(Math.log(y)/Math.log(base));
  return [B([1,y],'Start','Target'),`The count rises from 1 to ${y}.${unit}`,
    `Each round multiplies the count by ${base}. After n rounds the multiplier is ${base}ⁿ.`,
    `Find the exponent in ${base}ⁿ = ${y}. Multiply repeatedly to get ${Array.from({length:x},(_,j)=>base**(j+1)).join(', ')}.`,
    `The logarithm of ${y} to base ${base} is ${x}. You need exactly ${x} rounds to reach the target.`];
});
const lift=(t,q,a,b,what,unit,vals)=>L(t,q,'Time t',vals,x=>{
  const f=t=>a*t*t+b*t;
  return [plot(f,Math.max(...vals)+1,x),`Time runs along the horizontal axis. The orange point (${x}, ${f(x)}) marks the ${what} at that time.`,
    `Take a short interval h after time ${x}. The average rate is [f(${x} + h) − f(${x})] / h.`,
    `Expand and divide by non-zero h to get ${2*a*x} + ${a===1?'':a}h + ${b}. As h approaches 0, the term ${a===1?'':a}h approaches 0 too.`,
    `At time ${x}, the instantaneous rate is ${2*a*x+b} ${unit}. The graph shows a total of ${f(x)} metres. Its slope gives the rate.`];
});
const range=[2,3,4];
const later11=[
()=>[
 L('Wrapping a building block','A cube has volume V cm³. How much paper covers all 6 faces without overlap?','Volume V',[8,64,125],x=>{
   const a=Math.round(Math.cbrt(x));return [V(a,a,a),`All three dimensions measure ${a} cm. The drawing shows the cube in perspective.`,
   'Cubing the edge length gives the volume. Take the cube root of the volume to recover the edge length.',
   `One face has area V^(2/3). With V = ${x}, each edge measures ${a} cm, so one face covers ${a*a} cm².`,
   `Allow at least 6 × ${a*a} = ${6*a*a} cm² of paper. Doubling the edge length would multiply the area of each face by 4.`]},' cm³'),
 L('Enlarging a square photo','A square photo has sides of 10 cm. Choose an area multiplier. How long must each new side be to keep the photo square?','Area multiplier',[4,9,16],x=>[
   ['rect',10*Math.sqrt(x),10*Math.sqrt(x)],'The numbers below and to the left show side lengths in centimetres.',
   'Multiplying each side by k multiplies the area by k². To find k, raise the area multiplier to the power 1/2.',
   `Here k = ${x}^(1/2) = √${x} = ${Math.sqrt(x)}. The new side is 10 × ${Math.sqrt(x)} = ${10*Math.sqrt(x)} cm.`,
   `Check the new area of ${N(100*x)} cm². It is exactly ${x} times the original area of 100 cm².`],'×')],
()=>[
 logLab('Splitting a dance group','Start with one group. In each round split every group into two. Assuming enough dancers, how many rounds reach your target?','Target number of groups',2,[2,3,4],' Each unit is one group.'),
 L('Reading a signal meter','A signal is A times as strong as a reference signal. The meter shows M = log₁₀ A. What will you see?','Factor A',[10,100,1000],x=>[
  flow('1',N(x),'M = ?'),`Compare a signal of strength ${N(x)} with reference level 1.`,'A base-10 logarithm asks which power of 10 gives A.',
  `Write ${N(x)} as ${Array(Math.log10(x)).fill('10').join(' × ')}. The number of 10s in this product is ${Math.log10(x)}.`,
  `The display reads ${Math.log10(x)}. Multiplying A by 10 increases the reading by just 1.`])],
()=>[
 ...[['Copying a pattern','A design starts with 2 leaves. Each round of copying doubles the leaf count. How many leaves are there after n rounds?',2,2,'leaves'],['An echo in a game','A sound starts at 64 units. Its level halves each second. What level remains after n seconds?',64,.5,'units']].map(([t,q,a,r,u])=>L(t,q,'Choose n',seq,x=>[
  plot(z=>a*r**z,4,x),`The horizontal axis shows n. The orange dot marks n = ${x}. Read the curve at whole numbers.`,
  `Each step multiplies the previous value by ${N(r)}. Start at ${a} when n = 0.`,
  `After step ${x} the value is ${a} × (${N(r)})^${x} = ${a*r**x} ${u}.`,
  `The multiplier ${N(r)} ${r>1?'is above 1 so the curve rises':'lies between 0 and 1 so the curve falls'}. The next value is ${a*r**(x+1)} ${u}.`]))],
()=>[
 ...[['Compressing a video','A video starts at 128 MB. Each compression halves the file size. What is the fewest rounds needed to meet the size limit?',[16,32,64],128,.5,'MB'],['Drawing a tree','Start with one growing tip. Each drawing round replaces every tip with 3 new tips. How many rounds will first reach or exceed the target?',[5,15,30],1,3,'tips']].map(([t,q,vals,a,r,u])=>L(t,q,'Target',vals,x=>{
   const n=Math.ceil(Math.log(x/a)/Math.log(r));return [B([a*r**(n-1),x,a*r**n],'Before','Target','After'),`The outer bars show the values in ${u} just before and after the first round that meets the target.`,
   `After n rounds the value is ${a} × (${N(r)})ⁿ. We need this to be ${r<1?'at most':'at least'} ${x}.`,
   `Take logarithms and divide by ln(${N(r)}). ${r<1?'The divisor is negative, so reverse the inequality.':'The divisor is positive, so keep the inequality direction.'} This gives n ≥ ln(${x}/${a}) / ln(${N(r)}) ≈ ${N(Math.log(x/a)/Math.log(r))}.`,
   `The first whole number that works is ${n}. Round ${n-1} gives ${a*r**(n-1)} ${u} and round ${n} gives ${a*r**n} ${u}.`]},' '+u))],
()=>[
 lift('Speed of a toy car','On a straight track a car travels f(t) = 2t² + 3t metres in t seconds. What does its speedometer show at your chosen time?',2,3,'distance','m/s',seq),
 lift('Winding thread','A machine winds f(t) = t² + 5t metres of thread in t minutes. How fast is it winding at time t?',1,5,'length','m/min',even)],
()=>[
 ...[['Printing cards','print cards',120,3],['Making badges','make badges',60,5]].map(([t,job,a,b])=>L(t,`To ${job}, a shop spends ${a} thousand VND on setup and ${b} thousand VND per item. How fast does the average cost per item change at a batch size of x?`,'Batch size x',[10,20,30],x=>[
  plot(z=>a/z+b,35,x,5),'The axes show item count and average cost in thousands of VND. We use a continuous curve to estimate the change.',
  `Divide total cost by x. Then C(x) = (${a} + ${b}x)/x = ${a}/x + ${b}.`,
  `The derivative of 1/x is −1/x² and that of a constant is 0. So C′(${x}) = −${a}/${x}² ≈ −${N(a/x**2)}.`,
  `For one more item, the derivative predicts a fall of about ${N(a/x**2)} thousand VND per item. Direct subtraction gives a fall of about ${N(a/x-a/(x+1))} thousand VND.`]))],
()=>[
 ...[['An on-screen train','train',2,1],['A slider on a rail','slider',1,4]].map(([t,obj,a,b])=>L(t,`The model gives the position of a ${obj} as s(t) = ${a===1?"":a}t³ + ${b===1?"":b}t metres after t seconds. What is its acceleration at your chosen time?`,'Time',seq,x=>[
  plot(z=>3*a*z*z+b,4,x),'The graph shows velocity against time. Its slope at the orange point gives acceleration.',
  `Differentiate position once to find velocity. v(t) = ${3*a}t² + ${b} metres per second.`,
  `Differentiate again to get a(t) = ${6*a}t. At t = ${x}, the acceleration is ${6*a*x} m/s².`,
  `The velocity is ${3*a*x*x+b} m/s. Both velocity and acceleration are positive, so the ${obj} is speeding up.`],' s'))],
()=>{
 const q=(t,body)=>L(t,body,'Offset k',[-1,0,1],k=>[
  ['segments',[[0,0,3,0],[0,0,k,3]]],`Seen from above, the directions have vectors (3, 0, 0) and (${k}, 3, 0). The horizontal segments are at different heights.`,
  'Move both direction vectors to the same origin without rotating them. They make a 90° angle if their dot product is zero.',
  `Compute 3 × (${k}) + 0 × 3 + 0 × 0 = ${3*k}.`,
  `The directions are ${k===0?'perpendicular because the product is 0':'not perpendicular. Set k to 0 to correct the angle'}. We can compare directions even when the lines do not meet.`]);
 return [q('Camera rail','A ceiling rail runs across a room. A line on the floor moves k squares along the rail’s direction for every 3 squares forward. Forward is perpendicular to the rail. Are their directions perpendicular?'),q('Flight over a pitch','A toy plane flies level above a pitch marked with an eastward line. Its flight takes it k metres east and 3 metres north. Negative k means west. Is its direction perpendicular to the line?')];},
()=>[
 ...[['Model flagpole','flagpole',3],['A display stand','lamp post',4]].map(([t,obj,k])=>L(t,`A model ${obj} is ${k} cm long. At its foot O it is perpendicular to one line on the ground. Choose a point M other than O on a second ground line that crosses the first at O. How far must the top S be from M for the post to be perpendicular to the ground?`,'Distance OM',range.map(x=>x*k),x=>{
  const d=Math.hypot(k,x);return [T(x,k),`The cross-section shows the upright post and the second line. The perpendicular sides are ${x} cm and ${k} cm.`,
  'Check that the post is perpendicular to two intersecting lines in the ground plane. The first is known, so test angle SOM.',
  `By Pythagoras, SM² = ${k}² + ${x}² = ${k*k+x*x}. So SM = √${k*k+x*x} ≈ ${N(d)} cm.`,
  'If the measured length squared equals that sum, the converse of Pythagoras gives a right angle at O. Both conditions now hold and the post is perpendicular to the ground.']},' cm'))],
()=>[
 ...[['The angle of a light beam','A lamp',3],['Flight to a landing point','A balloon in a game',6]].map(([t,obj,h])=>L(t,`${obj} is ${h} m high. Join it to a ground marker d metres from the point directly below it. What angle does this line make with the ground?`,'Horizontal distance d',seq.map(x=>x*h),d=>[
  T(d,h),`The horizontal projection measures ${d} m and the vertical side shows the height of ${h} m.`,
  'Find the angle between the hypotenuse and the base at the ground marker.',
  `Opposite divided by adjacent gives tan α = ${h}/${d}. Use arctan in degree mode to get α ≈ ${N(Math.atan(h/d)*180/Math.PI)}°.`,
  'Keep the height fixed and move the marker away. The line becomes less steep. Compare the first and last positions.'],' m'))],
()=>[
 ...[['Opening a laptop','screen',20],['A pop-up card','card panel',12]].map(([t,obj,h])=>L(t,`A ${obj} pivots on a hinge along a table. Its side edge is ${h} cm long and perpendicular to the hinge. At this opening angle, are the two surfaces perpendicular? How high is the top edge?`,'Opening angle',[60,90,120],x=>[
  ['angle',x],`Look along the hinge. The horizontal ray represents the table. The rotating ray represents the ${obj}.`,
  'Take a cross-section perpendicular to the hinge. The two planes are perpendicular when their lines in this section form a right angle.',
  `The height is ${h} × sin ${x}° ≈ ${N(h*Math.sin(x*Math.PI/180))} cm. The smaller angle between the planes is ${Math.min(x,180-x)}°.`,
  `The surfaces are ${x===90?'perpendicular and the top edge reaches its greatest height':'not perpendicular. Opening angles that add to 180° give the same height'}.`],'°'))],
()=>[
 ...[['Skew edges on a box','pencil box',18,6],['Distance between two rails','display frame',30,15]].map(([t,obj,w,d])=>L(t,`On a cuboid-shaped ${obj}, find the bottom front edge and the top right edge running from front to back. How far apart are the lines containing those edges?`,'Height',[3,6,9],h=>[
  V(w,d,h),`The cuboid is ${w} cm wide, ${d} cm deep and ${h} cm high. Locate the front right vertical edge.`,
  'The bottom of that edge lies on the first line and the top lies on the second.',
  `This vertical edge is perpendicular to both lines. It is their common perpendicular and measures ${h} cm.`,
  `The distance is ${h} cm. Changing the width while keeping the height fixed leaves the distance unchanged.`],' cm'))],
()=>[
 ...[['A flour container','flour container',8,5],['Filling a seed tray','seed tray',25,12]].map(([t,obj,w,d])=>L(t,`The inside of a rectangular ${obj} has a base of ${w} cm × ${d} cm. How many litres of material fill it evenly to the chosen depth?`,'Depth of material',[2,5,8],h=>[
  V(w,d,h),`The diagram shows a layer ${h} cm deep. Empty space above it is excluded.`,
  `Each 1 cm layer covers a base of ${w} × ${d} = ${w*d} cm².`,
  `Multiply by the depth to obtain V = ${w*d} × ${h} = ${N(w*d*h)} cm³.`,
  `Since 1 litre is 1,000 cm³, the volume in litres is ${N(w*d*h/1000)}. Measure inside to exclude the thickness of the base.`],' cm'))],
()=>[
 ...[['Relay number cards','cards',6],['A prize wheel','sectors on a wheel',8]].map(([t,obj,n])=>L(t,`There are ${n} ${obj} numbered 1 to ${n}. Each number is equally likely. Event A means an even number and B means a number at most k. Are A and B independent?`,'Limit k',range,k=>[
  ['strip',k,n],`Number the squares from left to right. Count even positions in the ${k} shaded squares.`,
  `Half the numbers are even, so P(A) = 1/2. There are ${k} numbers at most ${k}, so P(B) = ${k}/${n}.`,
  `There ${k===4?"are":"is"} ${Math.floor(k/2)} even ${k===4?"numbers":"number"} in the intersection. Compare P(A ∩ B) = ${Math.floor(k/2)}/${n} with P(A) × P(B) = ${k}/${2*n}.`,
  `The probabilities ${k%2?'differ so A and B are dependent':'match so A and B are independent'}. Knowing the number lies in the shaded region ${k%2?'changes':'does not change'} the chance of an even number.`]))],
()=>[
 ...[['A book fair stall','buy a storybook','buy a pen',16,12],['Music rehearsals','come on Saturday','come on Sunday',20,10]].map(([t,u,v,a,b])=>L(t,`Among 40 pupils, ${a} ${u} and ${b} ${v}. Choose a pupil at random. What is the probability they ${u==="buy a storybook"?"receive a bookmark":"attend at least one rehearsal"}?`,'Pupils doing both',even,x=>[
  B([a-x,x,b-x,40-a-b+x],'A only','Both','B only','Neither'),`Activity A is “${u}” and B is “${v}”. Each pupil belongs to exactly one bar.`,
  `Adding ${a} and ${b} counts ${x} pupils twice. Subtract the overlap once.`,
  `The count is ${a} + ${b} − ${x} = ${a+b-x}. The probability is ${a+b-x}/40 = ${N((a+b-x)*2.5)}%.`,
  `Check the remaining group. Another ${40-a-b+x} pupils do neither, bringing the total to 40.`]))],
()=>[
 ...[['Two spins','landing on a flower',.25],['Two throws at a target','hitting the target',.8]].map(([t,u,p])=>L(t,`Two attempts are independent. The chance of ${u} on the first attempt is ${p*100}%. Choose the second chance. What is the probability of success on both attempts?`,'Second chance of success',[20,40,80],x=>[
  ['grid',10,10,Math.round(p*x)],'The 100 squares represent the whole probability. Shading shows the share for two successes.',
  `First successes account for ${p*100} of 100 equal parts. Independence means the chance of a second success within this group stays at ${x}%.`,
  `Multiply the probabilities. P = ${N(p)} × ${N(x/100)} = ${N(p*x/100)}, or ${N(p*x)}%.`,
  'The chance of both successes cannot exceed either individual chance. The squares show proportions in the model. Results in 100 actual games can vary.'],'%'))]
];

module.exports=i=>later11[i-17]();
