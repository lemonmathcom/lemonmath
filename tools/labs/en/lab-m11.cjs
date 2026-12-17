'use strict';
const N = v => v.toLocaleString('en-GB',{maximumFractionDigits:8});
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const F=(a,b)=>{let g=gcd(a,b);return g===b?N(a/b):N(a/g)+'/'+N(b/g)};

const L=(title,question,control,unit,values,build)=>({title,question,control,frames:values.map(x=>{
  const [drawing,caption,...steps]=build(x);
  const label=(typeof x==='number'?N(x):x)+(unit==='°'?unit:unit?' '+unit:'');
  return {label,drawing,caption,steps};
})});
const B=(v,...names)=>['bars',v,names];
const R=(...s)=>['flow',s.map(v=>typeof v==='number'?N(v):v)];
const P=(n,d)=>['strip',n,d];
const T=(s,e,a,b)=>['line',s,e,a,b];
const G=(w,h,n=w*h)=>['grid',w,h,n];
const D=(a,b=0,icon='dot')=>['dots',a,b,icon];
const A=x=>['angle',x];
const E=(...s)=>['segments',s];
const C=(w,d=w,h=w)=>['cube',w,d,h];
const U=(n,d)=>['pie',n,d];

const rad = x => x*Math.PI/180, sin = x => Math.sin(rad(x)), cos = x => Math.cos(rad(x));
const fmt = (v,n=2)=>N(Number(v.toFixed(n)));
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const plot=(n,f)=>['plot',seq(n+1,i=>f(i/n))];
const svg=(...parts)=>['svg',parts.flat(Infinity).join('')];
const navy='#23446b',gold='#cf650a',aqua='#138678',pale='#d9f0ea';
function path(d,stroke=navy,fill='none',width=2,dash=''){
 return '<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
}
const line=(a,b,c,d,color=navy,w=2,dash='')=>path('M'+a+' '+b+'L'+c+' '+d,color,'none',w,dash);
const dot=(x,y,r=4,fill=gold,stroke=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const txt=(x,y,t,color=navy)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="13">'+t+'</text>';
const project=(x,clock)=>{
 const a=clock?90-x:x,m=160+70*cos(a),n=90-70*sin(a);
 return svg(dot(160,90,70,'none',aqua),line(160,12,160,168),line(82,90,238,90),line(160,90,m,n,navy,3),
 clock?line(160,n,m,n,gold,4):line(m,n,m,90,gold,4),dot(m,n),txt(54,67,N(x)+'°'),txt(268,120,clock?'horizontal':'vertical',gold));
}
const groups=(rows,w)=>seq(6/w,i=>rows.slice(w*i,w*(i+1)).reduce((a,b)=>a+b,0));
const hist=(rows,w,lo)=>B(groups(rows,w),...seq(6/w,i=>N(lo+w*i)+'–'+N(lo+w*(i+1))));
const floorPlane=(y)=>path('M48 '+y+'l166 0 54 -30 -166 0Z',aqua,'#e9f6f2');
const arrows=(v)=>svg(floorPlane(155),floorPlane(155-v),line(75,155,75,155-v,gold,3),txt(42,159-v/2,N(v)+' cm',gold));
const extent=(base,top)=>svg(path('M65 145L237 145 272 115 100 115Z',aqua,pale),path('M65 145L160 15 237 145M160 15L272 115M160 15L100 115',navy),path('M'+(160-95*base)+' '+(15+130*base)+'l'+(172*base)+' 0 '+(35*base)+' '+(-30*base)+' '+(-172*base)+' 0Z',gold,'#ffdeb4'),txt(45,54,top,gold));
const curve=(a,f)=>path(seq(61,i=>{let t=i/60;return (i?'L':'M')+Nsvg(40+t*240)+' '+Nsvg(146-a*f(t))}).join(' '),aqua,'none',3);
const Nsvg=x=>Number(x.toFixed(2));
const axes=()=>[line(40,18,40,146),line(40,146,291,146)];
const cases = [
  // angle-trig-values
  L("Fan blade tip", "Look straight at a fan. Each blade tip is 40 cm from the centre. Measure the angle anticlockwise from the horizontal ray pointing right. How far above the centre is the tip?", "Angle of rotation", "°", [30,90,150], x => [project(x,false),
    `At ${N(x)}°, the orange line shows the height above the centre. The tip moves on the circle.`,
    `Put the origin at the centre. A point on a circle of radius R has vertical coordinate R sin α.`,
    `At α = ${N(x)}°, sin α = ${N(sin(x))}. Multiply by the radius to get 40 × ${N(sin(x))} = ${N(40*sin(x))} cm.`,
    `The tip is ${N(40*sin(x))} cm above the centre. Compare 30° and 150°. The two positions are mirror images at the same height.`]),
  L("The minute hand", "A 10 cm minute hand turns clockwise from 12. How far to the right of the vertical axis is its tip?", "Angle from 12", "°", [60,90,120], x => [project(x,true),
    `The orange line shows the horizontal distance after a turn of ${N(x)}°.`,
    `Here we measure from the vertical. The horizontal component on the right of the clock is 10 sin θ.`,
    `Substitute θ = ${N(x)}°. Then 10 sin ${N(x)}° ${x===90?'= 10':'= 5√3 ≈ 8.66'} cm.`,
    `Mark a point ${fmt(10*sin(x))} cm to the right of the axis. The distance is greatest at 90°, when the hand is horizontal.`]),
  // trig-formulas
  L("Kicking a ball", "A ball leaves the ground at 10 m/s and lands at the same height. Ignore air resistance and use g = 10 m/s². How does the launch angle affect the range R = 2v² sin α cos α/g?", "Launch angle", "°", [30,45,60], x => [plot(24,t=>[10*sin(2*x)*t,20*sin(x)**2*t*(1-t)]),
    `Follow the path for ${N(x)}°. Measure the horizontal distance between the two points at height 0.`,
    `Use the double-angle identity 2 sin α cos α = sin(2α). This gives R = 10 sin(2α) metres.`,
    `Double ${N(x)}° to get ${N(2*x)}°. Now 10 sin ${N(2*x)}° ${x===45?'= 10':'= 5√3 ≈ 8.66'} m.`,
    `The ball travels about ${fmt(10*sin(2*x))} m horizontally. Compare the three kicks. In this model 45° gives the greatest range.`]),
  L("Tilting binoculars", "Your binoculars point upwards at an angle α with tan α = 1/2. Tilt them up by an acute angle β with tan β = 1/n. A wall is 14 m away horizontally. How far above the binoculars is the new spot?", "Denominator n", "", [3,4,5], x => [E([0,0,14,0],[0,0,14,7],[0,0,14,14*(x+2)/(2*x-1)],[14,0,14,14*(x+2)/(2*x-1)]),
    `The two lines of sight meet the wall at different heights. For the added angle, tan β = 1/${N(x)}.`,
    `The new angle is α + β. Use tan(α + β) = (tan α + tan β)/(1 − tan α tan β).`,
    `Substitute 1/2 and 1/${N(x)}. Multiply the numerator and denominator by ${N(2*x)} to get ${N(x+2)}/${N(2*x-1)}.`,
    `Multiply by the horizontal distance. The spot is 14 × ${N(x+2)}/${N(2*x-1)} ≈ ${fmt(14*(x+2)/(2*x-1))} m above the binoculars. Adding the two tangents directly would give a different result.`]),
  // trig-function-graphs
  L("A weight on a spring", "The displacement is y = A sin(πt) cm, where t is time in seconds. How far can the weight move from the centre? When does it first reach the top?", "Amplitude", "cm", [2,3,4], x => [plot(32,t=>[4*t,x*Math.sin(4*Math.PI*t)]),
    `The graph shows 4 seconds with A = ${N(x)} cm. The equilibrium position is y = 0.`,
    `Since −1 ≤ sin(πt) ≤ 1, the displacement satisfies −${N(x)} ≤ y ≤ ${N(x)}.`,
    `The first positive peak occurs at πt = π/2, so t = 0.5 seconds. Here y = ${N(x)} cm.`,
    `Allow ${N(x)} cm of space on each side. Changing A changes the distance travelled, but the period is still 2 seconds.`]),
  L("Flashing light", "Brightness follows L = 50 + 30 sin(2πt/T), with time in seconds. When is the first flash brightest? How long is the gap between peaks?", "Period T", "s", [2,4,6], x => [plot(48,t=>[12*t,50+30*Math.sin(24*Math.PI*t/x)]),
    `The graph shows 12 seconds with T = ${N(x)} seconds. Look at the highest points.`,
    `The largest sine value is 1, so the maximum brightness is 50 + 30 = 80.`,
    `The first peak occurs at 2πt/T = π/2, so t = T/4 = ${N(x/4)} seconds.`,
    `The next peak is ${N(x)} seconds later, at t = ${N(x*1.25)} seconds. A larger T means slower flashes.`]),
  // basic-trig-equations
  L("A model swing", "A swing hangs from a 3 m rope. Its seat rises h = 3 − 3 cos α metres above its lowest point. Find the angle from the vertical between 0° and 90° for each height.", "Height h", "m", [0,1.5,3], x => [E([0,3,0,0],[0,3,Math.sqrt(9-(3-x)**2),x],[-1,0,4,0]),
    `The rope runs from a point 3 m high to the seat at ${N(x)} m. The horizontal line marks zero height.`,
    `Rearrange the equation and divide by 3 to get cos α = 1 − h/3.`,
    `For h = ${N(x)}, cos α = ${N(1-x/3)}. Only one angle between 0° and 90° has this cosine.`,
    `Use ${N(x===0?0:x===1.5?60:90)}°. Check the height by substituting back. You get 3 − 3 × ${N(1-x/3)} = ${N(x)} m.`]),
  L("A sloping roof", "The slope m of a straight roof is its vertical rise divided by the horizontal run. What angle α does the roof make with the horizontal as m changes?", "Slope m", "", ['1/√3','1','√3'], x => [['triangle',1,x==='1'?1:x==='√3'?Math.sqrt(3):1/Math.sqrt(3)],
    `The cross-section shows a run of 1 m and a rise of ${x} m.`,
    `The slope is the opposite side divided by the adjacent side, so tan α = ${x}.`,
    `The roof angle is acute. Tangent increases over this interval, so there is only one solution.`,
    `Set the roof at ${N(x==='1'?45:x==='√3'?60:30)}°. Check the exact values to see that tan ${N(x==='1'?45:x==='√3'?60:30)}° = ${x}.`]),
  // sequences-intro
  L("A strip of triangles", "Make a row of equilateral triangles from equal sticks. Each new triangle shares exactly one side with the previous one. How many sticks will you need?", "Number of triangles", "", [3,5,8], x => [E(...seq(x+1,i=>[i,i%2*Math.sqrt(3),i+1,(1-i%2)*Math.sqrt(3)]),...seq(x,i=>[i,i%2*Math.sqrt(3),i+2,i%2*Math.sqrt(3)])),
    `The strip contains ${N(x)} triangles. Count each shared side just once.`,
    `The first triangle takes 3 sticks. Each new triangle adds 2.`,
    `At step n, the total is uₙ = 3 + 2(n − 1) = 2n + 1.`,
    `Take 2 × ${N(x)} + 1 = ${N(2*x+1)} sticks. To extend the strip by one triangle, add just 2 more.`]),
  L("Brick steps", "Build solid steps one brick deep. The first column is one brick high and each new column is one brick taller. How many bricks are there up to column n?", "Number of steps", "", [3,4,5], x => [B(seq(x,i=>i+1),...seq(x,i=>'C'+(i+1))),
    `Each column is one step. The last column is ${N(x)} bricks high.`,
    `Add 1 + 2 + … + ${N(x)}. Imagine a second staircase turned through half a turn.`,
    `Together they form a rectangle ${N(x)} bricks wide and ${N(x+1)} bricks high. It contains ${N(x)} × ${N(x+1)} = ${N(x*(x+1))} bricks.`,
    `One staircase uses ${N(x*(x+1))} ÷ 2 = ${N(x*(x+1)/2)} bricks. In general uₙ = n(n + 1)/2.`]),
  // arithmetic-progressions
  L("A virtual running challenge", "In a game, a runner covers 1 km on day one and adds the same distance each day. How far does the runner travel in 7 days?", "Daily increase", "km", [0.5,1,1.5], x => [['plot',seq(7,i=>[i+1,1+x*i])],
    `Each point gives the distance for one day. The daily increase is ${N(x)} km.`,
    `The seven terms form an arithmetic sequence starting at 1 with common difference ${N(x)}. There are 6 increases.`,
    `On the last day the runner covers 1 + 6 × ${N(x)} = ${N(1+6*x)} km. The mean of the first and last distances is ${N(1+3*x)} km.`,
    `The total is 7 × ${N(1+3*x)} = ${N(7*(1+3*x))} km. Pair the first and last days, then the second and sixth, to check the pattern.`]),
  L("Ten bamboo bars", "A stage prop has 10 horizontal bars. The bottom one is 60 cm long. Each bar above it is shorter by the same amount. How much bamboo is needed if there is no waste?", "Decrease per bar", "cm", [2,3,4], x => [svg(seq(10,i=>line(160-(60-i*x)*2,154-14*i,160+(60-i*x)*2,154-14*i,aqua,6))),
    `Read upwards. Each of the ten bars after the first is ${N(x)} cm shorter than the one below it.`,
    `The lengths form an arithmetic sequence with common difference −${N(x)}. There are 9 decreases.`,
    `The last bar is 60 − 9 × ${N(x)} = ${N(60-9*x)} cm long. Pairing from opposite ends gives 5 pairs, each totalling ${N(120-9*x)} cm.`,
    `Cut 5 × ${N(120-9*x)} = ${N(5*(120-9*x))} cm of bamboo in all. Check that the shortest length is positive.`]),
  // geometric-progressions
  L("Folded paper", "Paper is 0.1 mm thick. In this model every fold doubles the thickness and leaves no gaps. How thick is the stack after the selected folds?", "Number of folds", "", [4,6,8], x => [['plot',seq(x+1,i=>[i,Number((.1*2**i).toFixed(2))])],
    `The first point shows the unfolded paper at 0. The last point shows ${N(x)} folds.`,
    `Each step multiplies the thickness by 2. This geometric sequence starts at 0.1 mm.`,
    `After ${N(x)} folds there are 2^${N(x)} = ${N(2**x)} layers. The thickness is 0.1 × ${N(2**x)} mm.`,
    `The model predicts ${N(.1*2**x)} mm. Real folds may leave small air gaps.`]),
  L("Game rewards", "Start with 1,000,000 points. At the end of each season you earn a percentage of your current score. You spend no points. How many will you have after three seasons?", "Seasonal bonus", "%", [4,6,8], x => [B(seq(4,i=>Math.round(1e6*(1+x/100)**i)),'Start','Season 1','Season 2','Season 3'),
    `Each season adds ${N(x)}% of the score at the start of that season.`,
    `Keep 100% and add ${N(x)}%. This multiplies the score by ${N(1+x/100)}, the common ratio.`,
    `After three seasons you have 1,000,000 × (${N(1+x/100)})³ = ${N(1e6*(1+x/100)**3)} points.`,
    `You gained ${N(1e6*(1+x/100)**3-1e6)} points. Each bonus includes a reward on the previous bonuses.`]),
  // grouped-data
  L("Weighing school bags", "For 40 bags, six 1 kg intervals from 1 kg to just below 7 kg have frequencies 2, 6, 12, 10, 7, 3. Combine the intervals. What percentage falls in the first new group?", "Group width", "kg", [1,2,3], x => [hist([2,6,12,10,7,3],x,1),
    `Each bar covers ${N(x)} kg. Include the lower endpoint and exclude the upper one.`,
    `The first group runs from 1 kg to just below ${N(1+x)} kg. Combine the first ${N(x)} original intervals.`,
    `Their frequencies give ${[2,6,12].slice(0,x).join(' + ')} = ${N([2,8,20][x-1])}. Divide by 40 to find the proportion.`,
    `The first group contains ${N([2,8,20][x-1]/40*100)}% of the bags. The frequencies still add up to 40 for every width.`]),
  L("Times for a 50 m run", "In 50 simulated runs, the six one-second intervals from 7 seconds to just below 13 have frequencies 4, 9, 15, 12, 7, 3. How many runs fall in the final combined group?", "Group width", "s", [1,2,3], x => [hist([4,9,15,12,7,3],x,7),
    `The last interval is ${N(x)} seconds wide and ends just before 13 seconds.`,
    `It includes times from ${N(13-x)} seconds up to, but excluding, 13 seconds. Take the last ${N(x)} frequencies.`,
    `Add them to get ${[12,7,3].slice(-x).join(' + ')} = ${N([3,10,22][x-1])} runs.`,
    `Record ${N([3,10,22][x-1])} runs, or ${N([3,10,22][x-1]*2)}% of all runs. Mark the endpoints carefully so that no run is counted twice.`]),
  // grouped-central-tendency
  L("Seedlings in a garden", "Group 20 plants from 10 cm to just under 40 cm into three 10 cm intervals. There are 4 in the shortest group. Change the number in the tallest group and put the rest in the middle. Estimate the mean height.", "Tallest group", "plants", [2,6,10], x => [B([4,16-x,x],'10–20','20–30','30–40'),
    `From shortest to tallest the frequencies are 4, ${N(16-x)} and ${N(x)}. Each interval includes only its lower endpoint.`,
    `Represent the plants in each group by its midpoint, 15, 25 or 35 cm.`,
    `The estimated total height is 15 × 4 + 25 × ${N(16-x)} + 35 × ${N(x)} = ${N(460+10*x)} cm.`,
    `Divide by 20 to get a mean of about ${N(23+.5*x)} cm. Moving more plants into the tallest group raises this estimate.`]),
  L("Weekly reading", "Of 20 readers, 6 read fewer than 20 pages a week. The others read from 20 to under 40 or from 40 to under 60. Change the last group and estimate the mean.", "Last group", "readers", [2,6,10], x => [B([6,14-x,x],'0–20','20–40','40–60'),
    `The groups contain 6, ${N(14-x)} and ${N(x)} readers. Include the lower endpoint only.`,
    `Use the midpoints 10, 30 and 50 pages. The groups differ in size, so adding the midpoints and dividing by 3 would give each group the same weight.`,
    `Weight each midpoint by its frequency. The total is 6 × 10 + ${N(14-x)} × 30 + ${N(x)} × 50 = ${N(480+20*x)}.`,
    `Divide by 20 to get about ${N(24+x)} pages per week. This is an estimate because we do not know each reading total.`]),
  // lines-planes-space
  L("A model table", "Three feet of a table touch a flat floor at points that do not lie on one line. The fourth foot has an adjustable gap beneath it. Do all four feet lie in one plane?", "Gap", "cm", [0,1,2], x => [svg(floorPlane(152),floorPlane(68),line(48,68,48,152),line(102,38,102,122),line(268,38,268,122),line(214,68,214,152-x*10,navy,4),dot(214,152-x*10),txt(260,162,x+' cm',gold)),
    `Three feet touch the green floor. The orange dot is ${N(x)} cm above it.`,
    `Three points that are not on one line determine exactly one plane. Here it is the floor.`,
    `The fourth foot is ${N(x)} cm from that plane. It lies in the plane exactly when this distance is 0.`,
    `${x?'The four feet are not coplanar. Fill the gap of '+x+' cm under this foot.':'The four feet are coplanar. No packing is needed.'}`]),
  L("Two hinged cards", "Two rectangular cards share a 20 cm hinge along one edge. As they open, what happens to the line where their planes intersect?", "Opening angle", "°", [30,60,90], x => [svg(path('M150 35L190 145L75 160L35 50Z',aqua,pale),path('M150 35L190 145l'+Nsvg(115*sin(x))+' '+Nsvg(-30*cos(x))+'L'+Nsvg(150+115*sin(x))+' '+Nsvg(35-30*cos(x))+'Z',navy,'#dde8fd'),line(150,35,190,145,gold,5),txt(150,24,'A'),txt(208,164,'B')),
    `The cards open to ${N(x)}°. The orange segment AB is the 20 cm hinge.`,
    `A and B are two different points in both planes.`,
    `Since 0° < ${N(x)}° < 180°, the planes are distinct. They both contain the line through A and B.`,
    `The intersection is always the line AB. The hinge itself is a 20 cm segment on that line.`]),
  // parallel-lines-space
  L("A prism lantern", "One side face of a prism lantern has a base edge of 6 cm and a side edge of 8 cm. Do the two base edges stay parallel when the angle changes? What area needs covering?", "Base angle", "°", [60,75,90], x => [E([0,0,6,0],[0,0,8*cos(x),8*sin(x)],[6,0,6+8*cos(x),8*sin(x)],[8*cos(x),8*sin(x),6+8*cos(x),8*sin(x)],[8*cos(x),8*sin(x),8*cos(x),0]),
    `The side face is shown at ${N(x)}°. The two 6 cm bars belong to opposite bases.`,
    `A side face of a prism is a parallelogram. The bars are opposite sides, so they remain parallel.`,
    `The perpendicular distance between the bars is 8 sin ${N(x)}° ≈ ${fmt(8*sin(x))} cm.`,
    `Cover 6 × 8 × sin ${N(x)}° ≈ ${fmt(48*sin(x))} cm². The full 8 cm is the height only at a right angle.`]),
  L("Three washing lines", "Three straight, parallel washing lines are at the same height. The middle one is 30 cm from the left one. Choose the gap to the right one. How far apart are the outer lines?", "Second gap", "cm", [30,40,50], x => [E([0,0,140,0],[0,30,140,30],[0,30+x,140,30+x],[70,0,70,30+x]),
    `Viewed from above, a perpendicular line measures gaps of 30 cm and ${N(x)} cm.`,
    `A line in this plane perpendicular to one of the three parallel lines is perpendicular to them all.`,
    `The middle line lies between the others, so add the gaps. You get 30 + ${N(x)} = ${N(30+x)} cm.`,
    `Allow ${N(30+x)} cm across the outer lines. Measuring at a slant would give a longer distance.`]),
  // line-plane-parallel
  L("A hanging light", "A straight light bar hangs from a level ceiling on two equal vertical wires. If you change both lengths together, does the line through the light stay parallel to the ceiling?", "Wire length", "m", [0.5,1,1.5], x => [svg(floorPlane(50),line(92,41,92,41+65*x,navy,2,'4 4'),line(200,41,200,41+65*x,navy,2,'4 4'),line(92,41+65*x,200,41+65*x,gold,7),line(92,41,200,41,aqua,3)),
    `The orange bar hangs below the ceiling. Each wire is ${N(x)} m long and perpendicular to the ceiling.`,
    `Join the two fixing points on the ceiling. This segment, the wires and the light form a rectangle.`,
    `The bar is parallel to the top segment and is ${N(x)} m below the ceiling, a positive distance.`,
    `Its line is parallel to the ceiling. If the bar stays straight, the gap at its centre is also ${N(x)} m.`]),
  L("A ruler and its shadow", "A ruler lies parallel to a table, 12 cm above it. Light shines straight down, perpendicular to the table. How far apart are the shadows of its ends as you change its length?", "Ruler length", "cm", [20,30,40], x => [svg(floorPlane(152),line(160-2*x,52,160+2*x,52,gold,5),line(160-2*x,137,160+2*x,137,navy,5),[-1,1].map(i=>line(160+i*2*x,52,160+i*2*x,137,aqua,2,'4 4'))),
    `The orange ruler is ${N(x)} cm long. Each dashed line joins an end to its shadow.`,
    `The two rays are parallel and perpendicular to the table. Both vertical distances are 12 cm.`,
    `The ends of the ruler and the ends of the shadow form a rectangle. Opposite sides have equal lengths.`,
    `The shadow is ${N(x)} cm long. Tilting one end higher would change the result.`]),
  // parallel-planes
  L("Cutting a pyramid candle", "A pyramid candle has a base area of 36 cm². Cut parallel to the base so that the top piece keeps the chosen fraction of the original height. What is the area of the cut?", "Height ratio", "", ['1/3','1/2','2/3'], x => [extent(Number(x[0])/Number(x[2]),x),
    `The orange face is parallel to the base. The small pyramid has ${x} of the original height.`,
    `A plane parallel to the base cuts all side edges in the same ratio. The new face is similar to the base.`,
    `Lengths scale by ${x}, so areas scale by (${x})².`,
    `The cut has area 36 × (${x})² = ${N(36*(Number(x[0])/Number(x[2]))**2)} cm². This is how much of the candle end you need to cover.`]),
  L("A shelf support", "Two parallel shelves are 30 cm apart. A support meets the lower shelf at the chosen angle. How long must it be, ignoring the joints?", "Angle to shelf", "°", [30,45,60], x => [E([0,0,66,0],[0,30,66,30],[4,0,4+30*cos(x)/sin(x),30],[4,0,4,30]),
    `The vertical cross-section shows the support at ${N(x)}° and the perpendicular gap.`,
    `The perpendicular distance between the parallel shelves stays at 30 cm.`,
    `Let L be the length of the support. In the right triangle, sin ${N(x)}° = 30/L.`,
    `Choose L = 30/sin ${N(x)}° ≈ ${fmt(30/sin(x))} cm. A smaller angle needs a longer support for the same gap.`]),
  // parallel-projection
  L("Sketch a toolbox", "A parallel projection shows the front face at its true size of 12 cm × 8 cm. Draw depth edges at 45° and half their actual length. How long should you draw each one?", "Actual depth", "cm", [8,10,12], x => [svg([0,1].map(i=>path('M'+(58+i*x*3.5)+' '+(146-i*x*3.5)+'h120v-80h-120Z',navy)),[58,178].map(a=>[66,146].map(b=>line(a,b,a+x*3.5,b-x*3.5,gold,3)))),
    `The orange lines represent a depth of ${N(x)} cm. They are parallel and equally long.`,
    `For this drawing only, the scale in the depth direction is one half.`,
    `The drawn length is ${N(x)} × 1/2 = ${N(x/2)} cm.`,
    `Draw four segments of ${N(x/2)} cm in the same 45° direction. Label the true depth of ${N(x)} cm so the reader knows the real size.`]),
  L("The shadow of a sign", "A flat sign of area 100 cm² tilts at angle θ to a level floor. Light rays travel straight down. The shadow area equals the sign area times cos θ. How large is it?", "Tilt angle", "°", [30,45,60], x => [svg(floorPlane(158),path('M75 147L'+(75+130*cos(x))+' 147l28 -14h'+(-130*cos(x))+'Z',aqua,pale),line(75,147,75+130*cos(x),147-130*sin(x),gold,5),line(75+130*cos(x),147-130*sin(x),75+130*cos(x),147,navy,2,'5 3')),
    `The orange edge tilts at ${N(x)}°. The dashed line shows the projection onto the floor.`,
    `Lengths along the hinge direction stay the same. Perpendicular lengths scale by cos ${N(x)}°.`,
    `Use S′ = 100 × cos ${N(x)}°. The cosine is about ${fmt(cos(x),4)}.`,
    `The shadow covers about ${fmt(100*cos(x))} cm². Increasing the angle makes the projection narrower.`]),
  // sequence-limits
  L("Filling a tank", "A 10 litre tank starts empty. After each pump stroke, a fraction q of the previous empty space remains. What volume of water does the tank approach after many strokes?", "Fraction left empty q", "", ['1/2','1/3','1/4'], x => [['plot',seq(8,i=>[i,Number((10*(1-(1/Number(x[2]))**i)).toFixed(5))])],
    `At stroke 0 the tank is empty. Each stroke leaves ${x} of the previous gap.`,
    `After n strokes the gap is 10 × (${x})ⁿ litres. The water volume is 10[1 − (${x})ⁿ].`,
    `Since 0 < ${x} < 1, (${x})ⁿ tends to 0 as n increases without bound.`,
    `The water approaches 10 litres. After 3 strokes there are about ${fmt(10*(1-(1/Number(x[2]))**3))} litres. Every finite number of strokes still leaves a gap in this model.`]),
  L("Average download speed", "An app receives a one-off extra amount of data in the first second on top of a steady 8 MB/s. What does the average download speed approach over n seconds?", "Extra data", "MB", [4,10,20], x => [['plot',seq(10,i=>[i+1,Number((8+x/(i+1)).toFixed(3))])],
    `The graph starts at second 1. Count the extra ${N(x)} MB only once.`,
    `After n seconds the app has received 8n + ${N(x)} MB. Divide by n to find the mean rate.`,
    `The average is 8 + ${N(x)}/n MB/s. After 10 seconds it is ${N(8+x/10)} MB/s.`,
    `As n grows, ${N(x)}/n tends to 0. The average approaches 8 MB/s from above.`]),
  // function-limits
  L("Enlarging a square floor", "A square floor has side a metres. Change it to a nearby length x. The mean area change per metre is (x² − a²)/(x − a). What happens as x approaches a?", "Original side", "m", [2,3,4], x => [svg(path('M86 155H228V13H86Z',gold,'#ffe4bf'),path('M86 155h'+x*25+'v-'+x*25+'h-'+x*25+'Z',aqua,pale),txt(154,172,'a = '+x+' m')),
    `The inner square has side ${N(x)} m. The outer strip shows the extra area for x greater than ${N(x)}. The sketch is not to scale.`,
    `Substituting x = ${N(x)} gives a zero denominator. For x different from ${N(x)}, factor x² − ${N(x)}² as (x − ${N(x)})(x + ${N(x)}).`,
    `Cancel the common factor to get x + ${N(x)}. As x approaches ${N(x)}, this tends to ${N(x)} + ${N(x)} = ${N(2*x)}.`,
    `The limit is ${N(2*x)} m² per metre of side length. An increase of 0.01 m adds roughly ${N(.02*x)} m².`]),
  L("An arc and its chord", "Bend a thin rod into a circular arc of radius 1 m with central angle x radians. What does the ratio of the straight chord length to the arc length approach as the angle shrinks?", "Angle x", "rad", [0.5,0.2,0.1], x => [svg(path('M80 145L260 145A180 180 0 0 0 '+Nsvg(80+180*Math.cos(x))+' '+Nsvg(145-180*Math.sin(x))+'Z',aqua),line(260,145,80+180*Math.cos(x),145-180*Math.sin(x),gold,4),txt(125,65,N(x)+' rad')),
    `The orange chord joins the ends of the arc at ${N(x)} radians. Compare the two paths.`,
    `The arc is x metres long and the chord is 2 sin(x/2) metres long. Their ratio is sin(x/2)/(x/2).`,
    `For x = ${N(x)}, use radian mode to get a ratio of about ${fmt(2*Math.sin(x/2)/x,6)}.`,
    `As x tends to 0, use the limit of sin u/u, which is 1. A very short arc and its chord are nearly equal in length.`]),
  // continuity
  L("Joining a slide", "A slide follows y = x² up to and including x = a, then y = mx. Which m joins the two sections without a gap at a?", "Join at a", "", [1,2,3], x => [plot(36,t=>[6*t,6*t<=x?(6*t)**2:x*6*t]),
    `The graph shows the two sections meeting continuously at x = ${N(x)}.`,
    `From the left the height tends to ${N(x)}² = ${N(x*x)}, also the height at the join.`,
    `From the right the limit is ${N(x)}m. For continuity we need ${N(x)}m = ${N(x*x)}.`,
    `Choose m = ${N(x*x)} ÷ ${N(x)} = ${N(x)}. The heights now agree. You would need to check the slopes too to rule out a sharp corner.`]),
  L("Parcel charges", "A parcel weighing up to and including 2 kg costs 20 thousand VND to send. A fixed extra charge applies immediately above 2 kg. Is the fee continuous at 2 kg?", "Extra charge", "thousand VND", [0,5,10], x => [svg(axes(),line(40,96,160,96,aqua,4),line(160,96-5*x,280,96-5*x,gold,4),x?dot(160,96-5*x,5,'white',gold):'',dot(160,96,4,aqua,aqua),txt(160,165,'2 kg'),txt(88,82,'20'),txt(242,82-5*x,N(20+x))),
    `The solid point shows the fee at 2 kg. The orange part includes the extra ${N(x)} thousand VND for heavier parcels.`,
    `At 2 kg and in the limit from the left, the fee is 20 thousand VND.`,
    `From the right the fee tends to 20 + ${N(x)} = ${N(20+x)} thousand VND. Compare both limits with the fee at the point.`,
    `${x===0?'The fee is continuous because all three values are 20.':'The fee jumps. Crossing the limit by even a tiny amount adds '+x+' thousand VND.'}`]),
];
module.exports = index => cases.slice(index*2,index*2+2);
