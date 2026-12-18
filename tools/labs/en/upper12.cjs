'use strict';
const N = x => x.toLocaleString('en-GB',{maximumFractionDigits:3});
const L=(title,question,control,values,fn,unit='')=>({title,question,control,frames:values.map((x,i)=>{
  const [drawing,caption,...steps]=fn(x,i);
  return {label:typeof x==='string'?x:N(x)+(x===1 && unit===' hours' ? ' hour' : unit),drawing,caption,steps};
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
const levels=[2,3,4], five=[5,10,15];
const peak=(title,item,unit,goal,c,vals=levels)=>L(title,`In this model of ${item}, y = ${c} + 2ax − x² for 0 ≤ x ≤ 6. ${goal}`,'Coefficient a',vals,a=>{
 const f=x=>c+2*a*x-x*x;
 return [plot(f,6,a),`Read x from left to right. The height of the curve shows ${unit}. The orange point marks the peak.`,
 `For a = ${a}, differentiate with respect to x to get y′ = ${2*a} − 2x. Setting y′ = 0 gives x = ${a}.`,
 `For 0 < x < ${a}, the derivative is positive, so y rises. For ${a} < x < 6, it is negative, so y falls. The peak value is ${c} + ${a}² = ${f(a)}.`,
 `The endpoint values are ${f(0)} and ${f(6)}. At x = ${a} the curve changes from rising to falling and reaches its maximum of ${f(a)}.`];
});
const cost=(title,thing,unit,vals)=>L(title,`In a model of ${thing} the cost is C(x) = x + a/x points for x > 0. Which value of x, the ${unit}, gives the lowest cost?`,'Coefficient a',vals,a=>{
 const x=Math.sqrt(a);return [plot(t=>t+a/t,2*x,x,x/2),`The horizontal axis shows the ${unit}. The vertical axis shows the cost. Only positive x values are shown.`,
 `As x increases, the first term rises while ${a}/x falls. Use the derivative C′(x) = 1 − ${a}/x² to locate the turning point.`,
 `C′(x) = 0 when x² = ${a}. The positive solution is x = ${x}. The derivative is negative before this point and positive after it.`,
 `Set the ${unit} to ${x}. The minimum cost is ${x} + ${a}/${x} = ${2*x} points. Doubling x would cost ${2.5*x} points.`];
});
const avg=(title,thing,fixed,rate,unit)=>L(title,`${thing} requires ${fixed} ${unit} for setup and another ${rate} ${unit} per item. As the number of items x grows without limit, what does the average per item approach?`,'Number of items',[5,20,50],x=>[
 B([fixed/x,rate,rate+fixed/x],'Set-up share','Per item','Mean total'),`The bars show ${unit} per item for x = ${x}.`,
 `Divide the total by x to obtain y = (${fixed} + ${rate}x)/x = ${rate} + ${fixed}/x.`,
 `For ${x} items, the initial amount adds ${fixed}/${x} = ${N(fixed/x)} per item. The average is ${N(rate+fixed/x)} ${unit}.`,
 `As x grows, the extra share approaches 0. The horizontal asymptote is y = ${rate}. For any finite batch the average stays above ${rate}.`]);
const curve=(t,obj,unit,vals)=>L(t,`In this model of ${obj}, height relative to a reference level is y = a(x³ − 3x) ${unit} from x = −2 to x = 2. Where does the curve switch between rising and falling?`,'Choose a',vals,a=>[
 plot(x=>a*(x**3-3*x),2,1,-2),`Read from left to right. Values below the horizontal axis are below the reference level. The orange point is a local minimum.`,
 `The derivative is 3a(x² − 1). Since a = ${N(a)} is positive, the sign depends on (x − 1)(x + 1).`,
 'The derivative is positive outside the two roots and negative between them. The curve rises to −1, falls to 1 and then rises again.',
 `At −1 the local maximum is ${N(2*a)} ${unit}. At 1 the local minimum is −${N(2*a)} ${unit}. The height difference is ${N(4*a)} ${unit}.`]);
function move(t,obj,w,d,vals,mode) {
 return L(t,`${obj} starts at O and moves along three mutually perpendicular directions. The positive x, y and z directions are right, forwards and up, respectively. It moves ${w} m to the right, ${d} m forwards and h metres up. ${mode===0?'How far is it from the start in a straight line?':mode===1?'Find the final coordinates and their projection on the floor.':'Which vector leads straight back to O?'}`,'Height h',vals,h=>{
 const l=w*w+d*d+h*h;return [V(w,d,h),`Start at the lower front left corner. The three edges show the movements. Finish at the opposite upper corner.`,
 `Point the x-axis to the right, y into the box and z upwards. The displacements add up to (${w}, ${d}, ${h}).`,
 mode===0?`On the floor the squared distance is ${w}² + ${d}² = ${w*w+d*d}. Add the vertical contribution ${h}² to get ${l}.`:mode===1?`Drop a vertical line to the floor. The x and y coordinates stay the same while the height falls from ${h} to 0.`:`Reverse each component to return to O. The return vector is (−${w}, −${d}, −${h}).`,
 mode===0?`The direct distance is √${l} ≈ ${N(Math.sqrt(l))} m, shorter than the ${w+d+h} m route along the edges.`:mode===1?`The final point is (${w}, ${d}, ${h}). Its projection is (${w}, ${d}, 0), a distance of ${h} m below it.`:`The outward and return vectors sum to (0, 0, 0). Reversing only the height would leave both horizontal offsets.`];},' m');
}
const grouped=(t,obj,u,vals)=>L(t,`Group ${obj} into 4 consecutive intervals of width w ${u}, starting at 0. Each has 10 observations. Estimate the range and interquartile range from the grouped data.`,'Width w',vals,w=>[
 B([10,10,10,10],...[0,1,2,3].map(i=>i*w+'–'+(i+1)*w)),`Include the left endpoint and exclude the right. Each bar has height 10. Horizontal labels are in ${u}.`,
 `The first lower boundary is 0. The last upper boundary is 4 × ${w} = ${4*w}. The grouped range is ${4*w} ${u}.`,
 `Of 40 observations, positions 40/4 = 10 and 3 × 40/4 = 30 fall at the ends of groups one and three. Hence Q₁ = ${w} and Q₃ = ${3*w}.`,
 `The interquartile range is ${3*w} − ${w} = ${2*w} ${u}. This estimates the spread of the middle half. Individual readings are unavailable.`]);
const spread=(t,obj,m,u,vals)=>L(t,`Divide ${obj} into 3 equally wide groups. The midpoints are ${m} − d, ${m} and ${m} + d ${u}, with frequencies 5, 10 and 5. How does the standard deviation change?`,'Spacing d',vals,d=>[
 B([5,10,5],m-d,m,m+d),`The horizontal axis gives the midpoints in ${u}. Bar heights show the frequencies.`,
 `The outer groups are equally far from ${m} and have equal frequencies. The estimated mean is ${m} ${u}.`,
 `Square each deviation and multiply by its frequency. The variance is (5 × ${d}² + 10 × 0 + 5 × ${d}²)/20 = ${N(d*d/2)}.`,
 `The standard deviation is about ${N(d/Math.sqrt(2))} ${u}. Doubling d doubles the estimated spread while the mean stays fixed.`]);
const primitive=(t,obj,rate,unit,vals)=>L(t,`${obj} starts with an amount a measured in ${unit}. At time t minutes the rate of increase is 2t + ${rate} ${unit} per minute. How much is there after 3 minutes?`,'Initial amount a',vals,a=>[
 plot(x=>x*x+rate*x+a,3,3),`Read minutes along the horizontal axis. The total starts at ${a} ${unit} and ends at the orange point.`,
 `Find a function with derivative 2t + ${rate}. An antiderivative is F(t) = t² + ${rate}t + C.`,
 `Substitute t = 0 to get F(0) = C = ${a}. Hence F(3) = 9 + ${3*rate} + ${a} = ${9+3*rate+a}.`,
 `The total is ${9+3*rate+a} ${unit}. The increase alone is ${9+3*rate} ${unit}. Change a to check that the increase stays the same.`]);
const integral=(t,obj,unit,clock,k,base,vals)=>L(t,`${obj} follows r(t) = ${base?base+" + ":""}${k===1?"":k}t ${unit} per ${clock.slice(0,-1)}. How much accumulates from the start up to the chosen time?`,'Time',vals,x=>{
 const y=base*x+k*x*x/2;
 return [plot(z=>base+k*z,Math.max(...vals),x),`Time is measured in ${clock}. The area under the rate graph from 0 to the orange point represents the total.`,
 `Split the time into short intervals. Adding rate times duration over smaller and smaller intervals gives the integral of r from 0 to ${x}.`,
 `An antiderivative is F(t) = ${base?base+"t + ":""}${k===2?"":N(k/2)}t². Subtract to get F(${x}) − F(0) = ${N(base*x)} + ${N(k*x*x/2)} = ${N(y)} ${unit}.`,
 `The rate increases steadily, so check with its mean. Multiply (${base} + ${N(base+k*x)})/2 by ${x} to get the same ${N(y)} ${unit}.`];},' '+clock);
const area=(t,obj,u,vals)=>L(t,`${obj} lies between y = ax and y = x² from 0 to a. Both axes are in ${u}. What area needs covering?`,'Choose a',vals,a=>{
 const ratio=a/Math.max(...vals), w=240*ratio, h=127*ratio**2;
 const pts=Array.from({length:25},(_,i)=>[35+w*i/24,152-h*(i/24)**2]);
 return [['svg',`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#a7dfd2" stroke="#087e78" stroke-width="2"/><path d="M35 152L${35+w} ${152-h}" stroke="#c64a08" stroke-width="3"/><text x="28" y="170">0</text><text x="${10+w}" y="${144-h}">(${a}; ${a*a})</text>`],
 'The green region lies below the orange line and above the parabola. Change a to compare its width and height.',
 `The curves meet where x² = ${a}x, giving x = 0 and x = ${a}. Each vertical strip has height x(${a} − x) ≥ 0.`,
 `An antiderivative of ${a}x − x² is ${a}x²/2 − x³/3. Subtract its value at 0 from its value at ${a} to get ${a**3}/2 − ${a**3}/3 = ${a**3}/6.`,
 `Cover about ${N(a**3/6)} ${u}². Doubling a doubles the width and multiplies the height by 4, so the area grows by a factor of 8.`]});
const plane=(title,obj,b,w)=>L(title,`The ${obj} is b = ${b} m high at x = 0 and h metres high at x = ${w} m. The height does not vary with y. Find the equation of the plane and the height halfway across.`,'Height h',levels,h=>[
 ['segments',[[0,0,0,b],[w,0,w,h],[0,b,w,h],[0,0,w,0]],'z'],`This cross-section runs along x. The vertical axis shows z. The ends are ${b} m and ${h} m high.`,
 `Each metre along x changes z by (${h} − ${b})/${w} = ${N((h-b)/w)} m. Moving along y leaves z unchanged.`,
 `The equation is z = ${b} + (${N((h-b)/w)})x. At x = ${w/2}, the height is z = ${N((b+h)/2)} m.`,
 `Check by averaging the two end heights. The middle should be ${N((b+h)/2)} m high.`],' m');
const route=(title,obj,x,y,z)=>L(title,`${obj} moves in a straight line from A(0, 0, ${z}) to B(${x}, ${y}, h). Find its coordinates halfway along the route. All distances are in metres.`,'Height h',even,h=>[
 ['segments',[[0,z,x,h],[0,0,0,z],[x,0,x,h],[x/2,0,x/2,(z+h)/2]],'z'],`Look along the y-axis. The horizontal axis shows x and the vertical axis shows height. The middle segment marks the halfway point.`,
 `Subtract the coordinates of A from those of B to get the direction vector (${x}, ${y}, ${h-z}).`,
 `Let t run from 0 to 1. The position is (${x}t, ${y}t, ${z} + (${h-z})t). Halfway means t = 1/2.`,
 `Mark (${x/2}, ${y/2}, ${N((z+h)/2)}). The last coordinate is the mean of the two end heights.`],' m');
const slope=(t,obj,d,vals)=>L(t,`${obj} has a horizontal span of ${d} m and a vertical rise of h metres. What angle does the line joining the ends make with the horizontal plane?`,'Rise h',vals,h=>{
 const l=Math.hypot(d,h);return [T(d,h),`The hypotenuse joins the ends. The perpendicular from the top meets the ground ${d} m from the lower end.`,
 `Take the x-axis along the horizontal projection. A direction vector is (${d}, 0, ${h}) and a normal to the horizontal plane is (0, 0, 1).`,
 `Call the angle α. The dot product is ${h}. Thus sin α = ${h}/√(${d}² + ${h}²) ≈ ${N(h/l)}.`,
 `In degree mode you get α ≈ ${N(Math.atan(h/d)*180/Math.PI)}°. Check with tan α = ${h}/${d}. A greater rise makes the angle larger.`];},' m');
const sphere=(t,obj,z,d,vals)=>L(t,`In a game, ${obj} covers a ball centred at I(0, 0, ${z}) with radius R metres, including its surface. Is M(${d}, 0, ${z}) within range?`,'Radius R',vals,r=>[
 ['svg',`<circle cx="130" cy="90" r="${10*r}" fill="#bfeae3" stroke="#147c78" stroke-width="2"/><path d="M130 90h${10*d}" stroke="#203760" stroke-width="2"/><circle cx="130" cy="90" r="4" fill="#1d3053"/><circle cx="${130+10*d}" cy="90" r="5" fill="#cc5016"/><text x="123" y="78">I</text><text x="${124+10*d}" y="78">M</text>`],
 'This horizontal slice passes through the centre. The orange point is M. The shaded disc shows the area in range at this height.',
 `The sphere has equation x² + y² + (z − ${z})² = ${r*r}. Use ≤ to include the inside.`,
 `Substitute M. The squared distance is IM² = ${d}² + 0² + 0² = ${d*d}. Compare this with R² = ${r*r}.`,
 `M is ${d===r?'on the surface and is in range':d<r?'inside, with a distance to the nearest boundary of '+(r-d)+' m':'outside. Increase the radius by at least '+(d-r)+' m'}.`],' m');
const cond=(t,group,n,feature,vals)=>L(t,`A pupil chosen at random from the school belongs to the ${group} group of ${n} pupils. What is the probability that this pupil ${feature}?`,'Members meeting the condition',vals,x=>[
 ['dots',x,n-x,'dot'],`Each dot is a member. The ${x} green dots meet the condition. The other ${n-x} dots are orange.`,
 `We know the group, so only its ${n} members can be the chosen pupil.`,
 `Count each group member who ${feature}. Divide by the group size to get the conditional probability ${x}/${n} ${100*x%n?"≈":"="} ${N(100*x/n)}%.`,
 `The remaining fraction is ${n-x}/${n}. The two fractions sum to 1. We need more information to estimate the proportion for the whole school.`]);
const bayes=(t,a,b,item,p,q)=>L(t,`Out of 100 items, ${a} supplies x% and ${b} supplies the rest. The percentages of items ${item} are ${p}% and ${q}% respectively. A randomly chosen item is known to be one ${item}. What is the probability it came from ${a}?`,'Share from the first source',[20,40,60],x=>{
 const u=x*p/100,v=(100-x)*q/100;return [B([u,v],'Source 1','Source 2'),`Both bars count only items ${item}. Source 1 is ${a} and source 2 is ${b}.`,
 `Of the 100 items, ${a} supplies ${x} and ${b} supplies ${100-x}.`,
 `Find ${p}% of ${x} to get ${u}, then ${q}% of ${100-x} to get ${v}. This leaves ${u+v} matching items.`,
 `Of these, ${u} came from ${a}. By Bayes’ rule the probability is ${u}/${u+v} ≈ ${N(100*u/(u+v))}%. Before seeing the feature, the first source accounted for ${x}%.`];},'%');
const exam=(title,minutes,task,n)=>L(title,`A practice paper lasts ${minutes} minutes. Spend ${task} minutes on the first section and set aside time to check. Split the rest equally among ${n} long questions. How much time can you spend on each?`,'Minutes for checking',five,x=>{
 const r=minutes-task-x;return [B([task,r,x],'Start','Long items','Checks'),'Each bar gives the minutes allowed for one part of the plan.',
 `Stop writing at minute ${minutes} − ${x} = ${minutes-x} to leave time for checks.`,
 `The long questions have ${minutes-x} − ${task} = ${r} minutes. Divide equally to get ${r} ÷ ${n} = ${N(r/n)} minutes per question.`,
 `At minute ${minutes-x}, check units, signs and unanswered questions. Check your plan adds up to ${task} + ${r} + ${x} = ${minutes} minutes.`]});
const twice=(t,obj,vals)=>L(t,`Two ${obj} are independent. Each has the same success probability p. What is the chance of at least one success?`,'Choose p',vals,p=>{
 const fail=(100-p)**2/100,ok=100-fail;return [['grid',10,10,ok],`Each square represents 1%. The shaded area shows the chance of at least one success.`,
 'Consider the opposite event. For zero successes both attempts must fail.',
 `The chance of failure each time is ${100-p}%. Multiply the independent probabilities to get ${N((100-p)/100)}² = ${fail}%.`,
 `Subtract to obtain 100% − ${fail}% = ${ok}%. Adding the two success probabilities directly would count two successes twice.`];},'%');
const growth=(t,obj,a,r,unit,vals)=>L(t,`${obj} starts at ${N(a)} ${unit}. In each round the new value is ${N(r)} times the previous value. How much is there after n rounds?`,'Number of rounds n',vals,n=>{
 const f=x=>a*r**x;return [plot(f,Math.max(...vals),n),`The orange point marks round ${n}. Read the whole-number positions from left to right.`,
 'The multiplier stays the same. The values form a geometric sequence starting at n = 0.',
 `After ${n} multiplications the result is ${N(a)} × (${N(r)})^${n} ≈ ${N(f(n))} ${unit}.`,
 `The previous value was about ${N(f(n-1))} ${unit}. The new value is ${r>1?'higher':'lower'}. Try a different n and compare.`]});
const cases=[
 ()=>[peak('Drying chamber','the first 6 minutes in a drying chamber','temperature in °C','During which intervals does the temperature rise or fall?',30),peak('A ride in a game','a roller coaster over 6 sections','height in metres','Where should you plant a flag at the highest point?',40)],
 ()=>[peak('Visitors at a stall','hourly visits to a stall','the expected number of visitors per hour','When should an extra helper arrive?',25),peak('Best signal','a receiver moving on a 6 m rail','the signal score','At which metre mark is the signal strongest?',50)],
 ()=>[avg('A labelling machine','A labelling machine',60,3,'seconds'),avg('Making uniforms','A uniform order',300,80,'thousand VND')],
 ()=>[curve('A winding track','a toy railway','cm',seq),curve('A canal profile','the bed of a canal','m',[.5,1,1.5])],
 ()=>[cost('Train speed','a train journey','speed',[100,400,900]),cost('Delivery schedule','delivery costs','number of trips',[4,9,16])],
 ()=>[move('A miniature crane','A crane hook',3,4,[2,5,12],0),move('Move a puppet','A puppet',2,3,seq,2)],
 ()=>[move('Position a spotlight','A stage light',2,3,levels,1),move('A ball pit marker','A ball',5,1,seq,1)],
 ()=>[move('An exploration vessel','A virtual ship',6,8,even,2),move('A vertical garden','A watering nozzle',1,2,levels,0)],
 ()=>[grouped('Speed reading','short story reading times','seconds',five),grouped('Charging a watch','charging times','minutes',[10,15,20])],
 ()=>[spread('Sorting apples','apple masses',150,'g',[10,20,30]),spread('Matching timber','lengths of wooden strips',50,'cm',seq)],
 ()=>[primitive('A water tank','A tank',3,'litres',five),primitive('Winding string','A reel',5,'m',even)],
 ()=>[integral('A water meter','The flow into a tank','litres','minutes',2,3,levels),integral('Conveyor speed','The speed of a fabric feed','m','seconds',1,2,even)],
 ()=>[area('Printing a curved design','A coloured patch on a bag','cm',seq),area('Tiling a courtyard','A decorative tile','m',levels)],
 ()=>[plane('A display board','display board',2,4),plane('A model roof','roof',3,8)],
 ()=>[route('A cable car stop','A cable car',10,0,5),route('A moving light','A light in a game',4,6,1)],
 ()=>[slope('A model ramp','A ramp',4,seq),slope('A supporting cable','A taut cable',5,[3,5,8])],
 ()=>[sphere('Sensor range','a sensor',3,4,[3,4,6]),sphere('Collecting stars','a star signal',2,5,[2,5,7])],
 ()=>[cond('Music club','music',20,'plays the guitar',five),cond('Swim team','swimming',12,'trains in the morning',[3,6,9])],
 ()=>[bayes('Boxes with bows','team A','team B','with a bow',10,25),bayes('Blue notebooks','the small workshop','the large workshop','with a blue cover',30,15)],
 ()=>[exam('Time a practice test',90,40,5),exam('A study session',60,20,4)],
 ()=>[curve('Ripples','the surface of water in a tank','cm',even),peak('Brightest point','lighting along a 6 m strip','relative brightness','Where would you put an object to get the most light?',35)],
 ()=>[cost('Divide a shipment','packing goods into batches','number of batches',[9,25,36]),cost('Printer speed','a test printer','printing speed',[16,36,64])],
 ()=>[integral('Rain in a schoolyard','The rainfall rate','mm','hours',2,0,seq),integral('Train journey','The speed of a train as it leaves the station','m','seconds',1,0,[2,5,10])],
 ()=>[slope('Camera angle','A line of sight',10,[2,4,10]),move('A wire in glass','The tip of a wire',3,6,even,0)],
 ()=>[route('Camera position','A camera',8,2,6),sphere('Signal coverage','a transmitter',1,3,[2,3,5])],
 ()=>[growth('Ideal paper folds','The paper thickness',.1,2,'mm',[3,5,7]),growth('Shrinking an image','The image width',128,.5,'px',seq)],
 ()=>[twice('Two quiz rounds','guesses',[50,60,80]),spread('Battery trial','battery lifetimes',24,'hours',even)],
 ()=>[slope('Looking up at a balloon','A sight line',100,[50,100,150]),avg('Engraving costs','An engraving job',150,4,'thousand VND')],
 ()=>[twice('Two game bells','scoring bells',[70,80,90]),growth('Cooling a bottle','The temperature difference between a water bottle and the room',40,.5,'°C',levels)],
 ()=>[growth('A virtual garden','The garden area',100,1.2,'m²',seq),area('A light shield','A frosted film','dm',even)],
 ()=>[bayes('Star labels','group A','group B','with a printed star',20,5),integral('Data transferred','The data transfer rate','MB','seconds',3,5,levels)]
];
module.exports = i=>cases[i]();
