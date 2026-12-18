'use strict'
const f = v => typeof v === 'number' ? (Math.abs(v) >= 1000 ? v.toLocaleString('en-GB', { maximumFractionDigits: 9 }) : String(+v.toFixed(9))) : v
const fmt = n => f(Math.round(n*100)/100)
const {sqrt, abs, ceil, floor, min, max, hypot, round, sin, cos, tan, PI} = Math
function C(title, question, control, values, makeFrame) {
  return {title, question, control, frames:values.map((x,i)=>{
    const [label, drawing, caption, ...steps] = makeFrame(x,i)
    return {label, drawing, caption, steps}
  })}
}
const tri = (a,b,c) => ['segments',[[0,0,a,0],[a,0,b,c],[b,c,0,0]]]
const quad = (a,b,c,d,e) => ['segments',[[0,0,a,0],[a,0,b,c],[b,c,d,e],[d,e,0,0]]]
const B = (values,...labels) => ['bars',values,labels]
const F = (...labels) => ['flow',labels.map(f)]
const A = angle => ['angle',angle]
const S = (...lines) => ['segments',lines]
const P = (...points) => ['plot',points]
const R = (w,h) => ['rect',w,h]
const T = (w,h) => ['triangle',w,h]
const O = r => ['circle',r]
const L = (...v) => ['line',...v]
const D = (a,b,icon='dot') => ['dots',a,b,icon]
const U = (a,b) => ['strip',a,b]
const G = (a,b,c) => ['grid',a,b,c]
const W = (a,b) => ['pie',a,b]
const H = (...v) => ['cube',...v]

module.exports = {
  "simultaneous-equations-intro": () => [
    C("Toy train", "Build an 8-carriage toy train for 40 passengers. Small carriages seat 4 and large ones seat 6. How many small carriages give everyone a seat with none to spare?", "Small carriages", [2,4,6], (x,i) => {
      return [`Small: ${f(x)}`, B([x,8-x],'Small','Large'),
        `Count ${f(x)} small and ${f(8-x)} large carriages.`,
        `Let a count small ones and b large ones. Require a + b = 8 and 4a + 6b = 40.`,
        `Test (${f(x)}, ${f(8-x)}). There are 8 carriages with 4 × ${f(x)} + 6 × ${f(8-x)} = ${f(48-2*x)} seats.`,
        `${x===4?'Both equations hold. Assemble the train.':'The count is right but the seats do not total 40. Try again.'}`
      ]
    }),
    C("Packing pens", "You need exactly 30 pens for gifts. Pack A holds 3 pens and pack B holds 5. Choose the number of B packs. Can whole A packs complete the order?", "B bags", [2,3,6], (x,i) => {
      return [`B bags: ${f(x)}`, B([5*x,30-5*x],'B pens','Still needed'),
        `The ${f(x)} B bags hold ${f(5*x)} pens. Put the rest in A bags.`,
        `For a and b bags of each kind, solve 3a + 5b = 30 in whole numbers.`,
        `With b = ${f(x)}, 3a = 30 − ${f(5*x)} = ${f(30-5*x)}, so a = ${f(30-5*x)}/3.`,
        `${x===2?'20 is not divisible by 3. This choice cannot work.':'Take '+(30-5*x)/3+' A bags for exactly 30 pens.'}`
      ]
    }),
  ],
  "solving-simultaneous-equations": () => [
    C("Two coaches", "Two coaches leave for a trip. The first has 6 more passengers than the second. Given the total, how many packed lunches does each coach need, one per passenger?", "Passengers", [28,32,40], (x,i) => {
      return [`${f(x)} passengers`, B([x/2+3,x/2-3],'First','Second'),
        `The bars total ${f(x)} people and differ by 6.`,
        `Call the counts a and b. Then a + b = ${f(x)} and a − b = 6.`,
        `Add to eliminate b. Then 2a = ${f(x+6)}, so a = ${f(x/2+3)} and b = ${f(x)} − ${f(x/2+3)} = ${f(x/2-3)}.`,
        `Seat ${f(x/2+3)} in the first coach and ${f(x/2-3)} in the second. Check the difference is 6.`
      ]
    }),
    C("Paint prices", "One paint set and two brushes cost VND 70,000. A friend buys two sets and one brush at the same prices. Can you use the second bill to find each price?", "Second order", [80,95,110], (x,i) => {
      const a=(2*x-70)/3,b=(70-a)/2
      return [`VND ${f(x)},000`, B([a,b],'Set','Brush'),
        `The bars show prices in thousands of dong for a second order of ${f(x)} thousand.`,
        `Let a and b be the prices of a set and a brush in thousands. Then a + 2b = 70 and 2a + b = ${f(x)}.`,
        `Double the second equation and subtract the first. This gives 3a = ${f(2*x-70)}, so a = ${f(a)} and b = (70 − ${f(a)}) ÷ 2 = ${f(b)}.`,
        `Allow VND ${f(a)},000 per set and VND ${f(b)},000 per brush. Check 2 × ${f(a)} + ${f(b)} = ${f(x)}.`
      ]
    }),
  ],
  "simultaneous-equation-problems": () => [
    C("Paper animals", "A display holds 15 paper animals, all chickens with two legs or rabbits with four. You can count the legs. How many of each animal are behind the glass?", "Total legs", [36,44,54], (x,i) => {
      const y=(x-30)/2
      return [`${f(x)} legs`, B([15-y,y],'Chickens','Rabbits'),
        `The bars count animals. Aim for ${f(x)} legs.`,
        `Let a count chickens and b rabbits. Then a + b = 15 and 2a + 4b = ${f(x)}.`,
        `Subtract twice the first equation from the second. Then 2b = ${f(x-30)}, so b = ${f(y)} and a = ${f(15-y)}.`,
        `Make ${f(15-y)} chickens and ${f(y)} rabbits. Check ${f(2*(15-y))} + ${f(4*y)} = ${f(x)} legs.`
      ]
    }),
    C("Mixing dye", "Mix 1,000 ml of dye solution for a stage backdrop. A contains 10% dye and B contains 40% by volume. Assuming volumes add, how much of each gives your chosen concentration?", "Dye content", [16,25,34], (x,i) => {
      const y=(10*x-100)/.3
      return [`${f(x)}%`, B([1000-y,y],'Bottle A','Bottle B'),
        `The bars show ml needed from each bottle for ${f(x)}% dye.`,
        `Let a and b be the volumes in ml. Then a + b = 1,000 and 0.1a + 0.4b = ${f(10*x)}.`,
        `Substitute a = 1,000 − b. Then 100 + 0.3b = ${f(10*x)}, giving b = ${f(y)} and a = ${f(1000-y)}.`,
        `Mix ${f(1000-y)} ml from A with ${f(y)} ml from B. You have ${f(10*x)} ml of dye in 1,000 ml.`
      ]
    }),
  ],
  "equations-reducible-to-linear": () => [
    C("Two more players share the court", "A group hires a court for VND 240,000. Two more friends arrive and everyone shares the cost equally. Use the new cost per person to find the original group size.", "Each share", [20,24,30], (x,i) => {
      return [`VND ${f(x)},000`, F('240k VND',x+'k each',240/x+' players'),
        `Divide the total into shares of VND ${f(x)},000.`,
        `Let a count the original players. Solve 240/(a + 2) = ${f(x)} in thousands of dong.`,
        `Multiply by a + 2 and divide by ${f(x)}. Then a + 2 = ${f(240/x)}, so a = ${f(240/x-2)}.`,
        `Originally there were ${f(240/x-2)} players. With two more they pay ${f(240/x)} × ${f(x)} = 240 thousand dong.`
      ]
    }),
    C("Original card size", "Cut a square of side 2 cm from a corner of a square card of side a cm. Rearrange the rest into a strip a − 2 cm wide. Use the strip length to recover the original side.", "Strip length", [7,10,14], (x,i) => {
      return [`${f(x)} cm`, R(x,x-4),
        `The strip is ${f(x)} cm long. Its width is 2 cm less than the original side.`,
        `Since a > 2, the denominator is greater than 0. Divide to get (a² − 4)/(a − 2) = ${f(x)}.`,
        `Factor a² − 4 = (a − 2)(a + 2). Cancel to get a + 2 = ${f(x)}, so a = ${f(x-2)}.`,
        `Start with a ${f(x-2)} cm square. Check ${f(x-2)} > 2 so the cut fits.`
      ]
    }),
  ],
  "inequalities-and-properties": () => [
    C("Equal bonuses", "Before the bonus round, team A has 24 points and team B has 29. Both earn the same bonus. Could it put A in the lead?", "Bonus", [3,8,15], (x,i) => {
      return [`${f(x)} points`, B([24+x,29+x],'Team A','Team B'),
        `Both teams receive ${f(x)} points.`,
        `Adding the same number preserves an inequality.`,
        `From 24 < 29 get 24 + ${f(x)} < 29 + ${f(x)}, giving ${f(24+x)} < ${f(29+x)}.`,
        `A still trails by 5. Equal bonuses preserve the lead.`
      ]
    }),
    C("Penalty points", "Lan and Binh each start with 50 points. Lan makes 2 mistakes and Binh makes 5. Each mistake costs the same positive number of points. Does changing the penalty change who leads?", "Penalty per error", [1,3,6], (x,i) => {
      return [`Points: ${f(x)}`, B([50-2*x,50-5*x],'Lan','Binh'),
        `Each error costs ${f(x)} ${x===1?"point":"points"} from 50.`,
        `Multiply 2 < 5 by −${f(x)}. The inequality reverses to −${f(2*x)} > −${f(5*x)}.`,
        `Add 50 to both sides. Then 50 − ${f(2*x)} > 50 − ${f(5*x)}, giving ${f(50-2*x)} > ${f(50-5*x)}.`,
        `Lan leads by ${f(3*x)} points. Binh's 3 extra errors cost 3 × ${f(x)} = ${f(3*x)} points.`
      ]
    }),
  ],
  "linear-inequalities-one-unknown": () => [
    C("Loading boxes", "A van can carry up to 500 kg of goods. Check the weight already loaded. What is the largest number of complete 35 kg boxes that can still go in?", "Current load", [80,130,210], (x,i) => {
      const y=floor((500-x)/35)
      return [`${f(x)} kg`, B([x,35*y,500],'Current','Added','Limit'),
        `Compare the existing and added loads with the 500 kg limit.`,
        `For n boxes, require ${f(x)} + 35n ≤ 500. Subtract the existing load.`,
        `Divide by 35 to get n ≤ ${f(500-x)}/35. The largest whole number allowed is ${f(y)}.`,
        `Load ${f(y)} boxes for ${f(x+35*y)} kg. One more would give ${f(x+35*y+35)} kg, over the limit.`
      ]
    }),
    C("Finishing a story", "You want to finish a library book before it is due. You can read up to 18 pages each evening. How many evenings will you need at least, including a shorter final one?", "Pages left", [72,89,112], (x,i) => {
      return [`${f(x)} pages`, F(x+' pages','18 per night',ceil(x/18)+' nights'),
        `Finish ${f(x)} pages at 18 per evening.`,
        `For n evenings you need 18n ≥ ${f(x)}.`,
        `So n ≥ ${f(x)}/18. Round up to the smallest possible integer, ${f(ceil(x/18))}.`,
        `Allow ${f(ceil(x/18))} evenings. After ${f(ceil(x/18)-1)} evenings, ${f(x-18*(ceil(x/18)-1))} pages remain for the last one.`
      ]
    }),
  ],
  "square-roots-radicals": () => [
    C("Card diagonal", "Draw a diagonal across a rectangular card 6 cm wide. Choose the length, express the diagonal as a square root and check whether a 15 cm ruler spans it in one go.", "Length", [8,12,16], (x,i) => {
      const a=36+x*x
      return [`${f(x)} cm`, T(x,6),
        `The diagonal is the hypotenuse with shorter sides ${f(x)} cm and 6 cm.`,
        `By Pythagoras, add the squares of the sides.`,
        `d² = ${f(x)}² + 6² = ${f(a)}. Take the positive root for d = √${f(a)} cm.`,
        `Since ${f(a)} ${f(a<=225?'<':'>')} 15², the ruler is ${a<=225?'long enough':'too short'} for one measurement.`
      ]
    }),
    C("Square mosaic", "Build a square mosaic from unit squares. Can you use them all without cuts or gaps, with the same whole number of tiles along each side?", "Tiles", [36,42,64], (x,i) => {
      const n=floor(sqrt(x))
      return [`${f(x)} tiles`, B([x,floor(sqrt(x))**2],'Current','Used'),
        `Compare ${f(x)} tiles with the largest square you can fill.`,
        `A square with n rows of n tiles uses n² tiles.`,
        `Since ${f(n)}² = ${f(n*n)} and ${f(n+1)}² = ${f((n+1)**2)}, the largest integer no greater than √${f(x)} is ${f(n)}.`,
        `Make ${f(n)} rows of ${f(n)} tiles. ${n*n===x?'Every tile fits.':'Tiles left over: '+(x-n*n)+'. A single square cannot use them all.'}`
      ]
    }),
  ],
  "square-roots-multiply-divide": () => [
    C("Window panes", "A square window has area 900 cm². Divide it into a square grid of equal square panes. What side length should you cut for each coloured pane?", "Panes", [4,9,25], (x,i) => {
      return [`${f(x)} panes`, G(sqrt(x),sqrt(x),x),
        `Count ${f(sqrt(x))} panes each way and ${f(x)} in total.`,
        `Each pane has area 900/${f(x)} cm². Take its square root.`,
        `√(900/${f(x)}) = √900/√${f(x)} = 30/${f(sqrt(x))} = ${f(30/sqrt(x))} cm.`,
        `Cut ${f(30/sqrt(x))} cm squares. Line up ${f(sqrt(x))} panes for 30 cm.`
      ]
    }),
    C("Scaling a court", "A square playground covers 49 m². Design a new square playground with the chosen multiple of that area. How long is each new side?", "Area factor", [4,9,16], (x,i) => {
      return [`× ${f(x)}`, R(7*sqrt(x),7*sqrt(x)),
        `The new area is 49 × ${f(x)} = ${f(49*x)} m².`,
        `Take the square root of the area to find the side.`,
        `√(49 × ${f(x)}) = √49 × √${f(x)} = 7 × ${f(sqrt(x))} = ${f(7*sqrt(x))} m.`,
        `Measure ${f(7*sqrt(x))} m. Area scales by ${f(x)} but length scales by ${f(sqrt(x))}.`
      ]
    }),
  ],
  "simplifying-root-expressions": () => [
    C("Diagonal lights", "Each square stage panel has 3 m sides. Run a string of lights along one diagonal of each panel. How many metres do you need, excluding links between panels?", "Panels", [2,3,5], (x,i) => {
      return [`Panels: ${f(x)}`, B([x*3,3*x*sqrt(2)],'Sides','Diagonals'),
        `Compare ${f(x)} sides with ${f(x)} diagonals in metres.`,
        `One diagonal is √(3² + 3²) = √18 = √(9 × 2) = 3√2 m.`,
        `Multiply to get ${f(x)} × 3√2 = ${f(3*x)}√2 m, about ${f(fmt(3*x*sqrt(2)))} m.`,
        `Buying whole metres, round up to at least ${f(ceil(3*x*sqrt(2)))} m.`
      ]
    }),
    C("Joining bamboo", "Join a bamboo rod of length √75 dm to a second rod to make a flagpole. Their ends meet without overlapping. Choose the second rod and simplify the total length.", "Second pole", [12,27,48], (x,i) => {
      const n=sqrt(x/3)
      return [`√${f(x)} dm`, B([sqrt(75),sqrt(x)],'Bar A','Bar B'),
        `The bars show √75 and √${f(x)} dm.`,
        `Take perfect square factors outside the roots.`,
        `√75 = 5√3 and √${f(x)} = ${f(n)}√3. Add to get (5 + ${f(n)})√3 = ${f(5+n)}√3 dm.`,
        `Record about ${f(fmt((5+n)*sqrt(3)))} dm. Add coefficients of like roots, keeping the radicand fixed.`
      ]
    }),
  ],
  "cube-roots": () => [
    C("Ice cube mould", "Make a cube of ice for a model. Given the required volume of the finished cube, what inside edge length in centimetres should the mould have?", "Volume", [27,64,216], (x,i) => {
      const n=round(Math.cbrt(x))
      return [`${f(x)} cm³`, H(n,n,n),
        `All dimensions are equal. The mould holds ${f(x)} cm³.`,
        `Let a be the side. Volume is a³, so take its cube root.`,
        `∛${f(x)} = ${f(n)} because ${f(n)} × ${f(n)} × ${f(n)} = ${f(x)}.`,
        `Choose ${f(n)} cm inside. Check the height too. A square base alone is insufficient.`
      ]
    }),
    C("Stacking cubes", "Pack small cubes with 2 cm edges into a solid larger cube. Given the number of small cubes, how much height should you leave on the shelf?", "Small cubes", [8,27,125], (x,i) => {
      const n=round(Math.cbrt(x))
      return [`${f(x)} cubes`, H(2*n,2*n,2*n),
        `The same count goes each way among ${f(x)} cubes.`,
        `The cube root of the total gives the layer count.`,
        `There are ∛${f(x)} = ${f(n)} layers. Height = ${f(n)} × 2 = ${f(2*n)} cm.`,
        `Allow at least ${f(2*n)} cm. Check for ${f(n)} layers of ${f(n*n)} cubes.`
      ]
    }),
  ],
  "acute-angle-trig-ratios": () => [
    C("Skate ramp", "Test model ramps with a fixed horizontal run of 8 dm. Change the rise. What is the tangent of the angle between the ramp and the floor?", "Height", [2,4,6], (x,i) => {
      return [`${f(x)} dm`, T(8,x),
        `The ramp runs 8 dm across and rises ${f(x)} dm.`,
        `Use the angle at the foot. Height is opposite and the horizontal run adjacent.`,
        `Opposite over adjacent gives tan α = ${f(x)}/8 = ${f(x/8)}.`,
        `Record tan α = ${f(x/8)}. A greater rise over the same run makes the ramp steeper.`
      ]
    }),
    C("Sail rope", "Stretch a 10 m cord taut between hooks at different heights. Use the difference in height to find the sine of the angle the cord makes with the horizontal.", "Rise", [3,6,8], (x,i) => {
      return [`${f(x)} m`, T(sqrt(100-x*x),x),
        `The rope is the 10 m hypotenuse. The rise is ${f(x)} m.`,
        `The vertical side faces the angle at the lower end.`,
        `Opposite over hypotenuse gives sin α = ${f(x)}/10 = ${f(x/10)}.`,
        `Use sin α = ${f(x/10)} to compare ropes. Greater rise means a greater angle.`
      ]
    }),
  ],
  "right-triangle-side-angle-relations": () => [
    C("Crane reach", "A model crane has a 12 cm arm. Raise it to the chosen angle above the horizontal. How far horizontally does its tip reach from the pivot?", "Angle of elevation", [30,45,60], (x,i) => {
      const a=x*PI/180
      return [`${f(x)}°`, T(12*cos(a),12*sin(a)),
        `The sloping arm is 12 cm long and makes ${f(x)}° with the base.`,
        `Horizontal reach is adjacent. The arm is the hypotenuse.`,
        `Since cos ${f(x)}° = d/12, d = 12 × cos ${f(x)}° ≈ ${f(fmt(12*cos(a)))} cm.`,
        `Mark about ${f(fmt(12*cos(a)))} cm horizontally. Raising the angle shortens the reach.`
      ]
    }),
    C("Tent height", "Viewed end-on, the tent edge is 2 m horizontally from the point below the peak. Use the roof angle to the ground in this view to find the tent height.", "Slope angle", [30,45,60], (x,i) => {
      const h=2*tan(x*PI/180)
      return [`${f(x)}°`, T(2,h),
        `The base is 2 m and the angle at the edge is ${f(x)}°.`,
        `Height is opposite this angle. The 2 m base is adjacent.`,
        `Since tan ${f(x)}° = h/2, h = 2 × tan ${f(x)}° ≈ ${f(fmt(h))} m.`,
        `The peak is about ${f(fmt(h))} m high. Measure vertically. The sloping side is longer.`
      ]
    }),
  ],
  "intro-to-circles": () => [
    C("Wheel spokes", "Make a model wheel with straight spokes from the centre to the rim. Given the diameter, how long should each spoke be, ignoring the fittings?", "Diameter", [36,48,64], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `The axle is at the centre of a wheel ${f(x)} cm across.`,
        `Every point on the rim lies one radius from the centre. This is half the diameter.`,
        `Spoke length = ${f(x)} ÷ 2 = ${f(x/2)} cm.`,
        `Use ${f(x/2)} cm spokes. Two pointing in opposite directions span the ${f(x)} cm diameter.`
      ]
    }),
    C("Pond bridges", "Sketch two parallel bridges across a circular pond, one through the centre and one to the side. Which spans more water? How long is the central span?", "Radius", [3,5,7], (x,i) => {
      return [`${f(x)} m`, O(x),
        `Imagine a straight crossing through the centre of a pond of radius ${f(x)} m.`,
        `This crossing is a diameter, the longest chord.`,
        `Central length = 2 × ${f(x)} = ${f(2*x)} m.`,
        `Allow ${f(2*x)} m above water through the centre. Moving sideways shortens the crossing.`
      ]
    }),
  ],
  "arcs-and-chords": () => [
    C("Across a drum", "Lay a wooden strip across a drum of radius 10 cm so both ends meet the rim. Given its perpendicular distance from the centre, how long should you cut the strip?", "Distance to centre", [6,8,9], (x,i) => {
      const n=sqrt(100-x*x)
      return [`${f(x)} cm`, T(sqrt(100-x*x),x),
        `The hypotenuse is 10 cm. One shorter side is ${f(x)} cm.`,
        `The perpendicular from the centre bisects the chord. Use Pythagoras for one half.`,
        `Half = √(10² − ${f(x)}²) ≈ ${f(fmt(n))} cm. The full chord measures 2√${f(100-x*x)} ≈ ${f(fmt(2*n))} cm.`,
        `Cut about ${f(fmt(2*n))} cm. Chords shorten as they move away from the centre.`
      ]
    }),
    C("Turntable marks", "Mark two points on a circular tray to colour the longer arc. You measure the central angle for the shorter arc. How many degrees does the longer arc cover?", "Central angle", [50,90,140], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `The sector spans ${f(x)}° between the marks.`,
        `The minor arc has the same angular measure as its central angle. Both arcs form one turn.`,
        `Major arc = 360° − ${f(x)}° = ${f(360-x)}°.`,
        `Turn ${f(360-x)}° for the longer route. Adding ${f(x)}° completes one turn.`
      ]
    }),
  ],
  "arc-length-sector-area": () => [
    C("Circular running track", "Run between two flags on a circular track of radius 30 m along the chosen arc. Use its central angle to find the distance, taking π ≈ 3.14.", "Angle", [60,90,120], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Run around the curved edge of the ${f(x)}° sector.`,
        `One lap is about 2 × 3.14 × 30 = 188.4 m. Use ${f(x)}/360 of it.`,
        `Arc length ≈ 188.4 × ${f(x)}/360 = ${f(188.4*x/360)} m.`,
        `Record about ${f(188.4*x/360)} m. Measure along the curve. A straight line would be shorter.`
      ]
    }),
    C("Cake slice", "Cut a round cake of radius 12 cm from the centre to the edge along two radii. How much top surface needs icing on the slice with your chosen angle? Keep π in your calculation, then round to two decimal places.", "Slice angle", [45,90,135], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `The two radii enclose an angle of ${f(x)}°.`,
        `The full top covers π × 12² = 144π cm². Take ${f(x)}/360 of this.`,
        `Multiply 144π × ${f(x)}/360 = ${f(.4*x)}π cm².`,
        `The slice covers about ${f(fmt(.4*x*PI))} cm². Doubling the angle doubles the area.`
      ]
    }),
  ],
  "line-circle-positions": () => [
    C("A rail near a wheel", "Position a straight model rail near a circle of radius 6 cm. Change its perpendicular distance from the centre. Does it cross the circle twice, touch once or miss it?", "Distance to centre", [4,6,9], (x,i) => {
      return [`${f(x)} cm`, B([x,6],'Distance','Radius'),
        `Compare the perpendicular distance with the radius.`,
        `Distance below the radius means two crossings. Equality means tangency. A greater distance misses.`,
        `Calculate d − r = ${f(x)} − 6 = ${f(x-6)} cm.`,
        `${x===6?'Mark one point of contact.':x<6?'Mark two crossings.':'The rail misses the circle. There are no crossings to mark.'}`
      ]
    }),
    C("Tangent ribbon", "Stretch ribbon from P outside a circular frame so its line is tangent at T. The frame has centre O and radius 5 cm. Given OP, what length PT should you cut?", "Length OP", [13,10,8], (x,i) => {
      return [`${f(x)} cm`, T(sqrt(x*x-25),5),
        `OT is 5 cm. The hypotenuse OP measures ${f(x)} cm.`,
        `Radius OT meets tangent PT at right angles. Use Pythagoras.`,
        `PT = √(${f(x)}² − 5²) = √${f(x*x-25)} ≈ ${f(fmt(sqrt(x*x-25)))} cm.`,
        `Cut about ${f(fmt(sqrt(x*x-25)))} cm for the tangent. Allow extra for any knot.`
      ]
    }),
  ],
  "two-circle-positions": () => [
    C("Model gears", "Lay two flat wheels of radii 3 cm and 5 cm on a table. How far apart should their centres be for the rims to touch externally without overlap?", "Centre distance", [7,8,10], (x,i) => {
      return [`${f(x)} cm`, B([x,8],'Centres','Radius sum'),
        `Compare ${f(x)} cm between centres with the sum of radii.`,
        `For external tangency the centres must be 3 + 5 = 8 cm apart.`,
        `The difference is ${f(x)} − 8 = ${f(x-8)} cm.`,
        `${x===8?'The rims just touch externally.':x<8?'The discs overlap. Move the centres 1 cm further apart.':'A 2 cm gap remains. Move the centres 2 cm closer.'}`
      ]
    }),
    C("A hole in a badge", "Plan a hole of radius 2 cm in a circular badge of radius 9 cm. Move the hole away from the badge centre. When does a strip of material still separate the two edges?", "Offset", [4,7,8], (x,i) => {
      return [`${f(x)} cm`, B([x+2,9],'Farthest','Rim'),
        `The far edge of the hole is ${f(x+2)} cm from the badge centre.`,
        `For clearance, offset plus hole radius must be less than the outer radius.`,
        `Calculate ${f(x)} + 2 = ${f(x+2)} cm. Compare with 9 cm.`,
        `${x===7?'The circles touch internally. No clearance remains.':x===4?'The hole fits with 3 cm to spare.':'The hole extends 1 cm beyond the rim. Move it inwards.'}`
      ]
    }),
  ],
  "function-y-equals-ax2": () => [
    C("Fountain jet", "Watch a fountain jet. At a horizontal distance x metres from its peak, the jet has dropped y = 0.2x² metres. How does the drop change as you look farther from the peak?", "Horizontal distance", [1,2,4], (x,i) => {
      return [`${f(x)} m`, P(...Array.from({length:2*x+1},(_,j)=>[j-x,.2*(j-x)**2])),
        `The vertical axis shows drop. Compare points ${f(x)} m either side of the peak.`,
        `Square the horizontal displacement before multiplying by 0.2.`,
        `Drop y = 0.2 × ${f(x)}² = ${f(.2*x*x)} m. Opposite the peak, (−${f(x)})² also equals ${f(x*x)}.`,
        `Record ${f(.2*x*x)} m at both points. A larger drop means a lower jet.`
      ]
    }),
    C("Square printing", "A print shop charges VND 5,000 per dm². You want a square print of side x dm. Try several sizes. How does the price change as the side grows?", "Side length", [2,3,5], (x,i) => {
      return [`${f(x)} dm`, P(...Array.from({length:x+1},(_,j)=>[j,5*j*j])),
        `Read length across and cost in thousands of dong up.`,
        `Area is x², so y = 5x² for positive x.`,
        `At x = ${f(x)} the price is 5 × ${f(x)}² = ${f(5*x*x)} thousand dong.`,
        `Budget VND ${f(5*x*x)},000. Doubling the side quadruples the cost.`
      ]
    }),
  ],
  "quadratic-equations": () => [
    C("Playground fencing", "A rectangular yard is x m wide and 3 m longer than it is wide. The record gives only the area. Find the width so you can plan the fence.", "Area", [28,54,88], (x,i) => {
      const y=(sqrt(9+4*x)-3)/2
      return [`${f(x)} m²`, R(y+3,y),
        `The sides differ by 3 m and enclose ${f(x)} m².`,
        `Set x(x + 3) = ${f(x)}. Rearrange to x² + 3x − ${f(x)} = 0.`,
        `The discriminant is 9 + 4 × ${f(x)} = ${f(9+4*x)}. Take the positive root (−3 + √${f(9+4*x)})/2 = ${f(y)}.`,
        `Fence a rectangle ${f(y)} m by ${f(y+3)} m. Reject negative lengths and check the product is ${f(x)} m².`
      ]
    }),
    C("Confetti in a game", "In a game a ball reaches height h = 8t − t² metres after t seconds. You want a photo level with a chosen mark. At which times can you take it?", "Target height", [7,12,16], (x,i) => {
      const n=sqrt(16-x)
      return [`${f(x)} m`, S(...Array.from({length:8},(_,j)=>[j,8*j-j*j,j+1,8*(j+1)-(j+1)**2]),[0,x,8,x]),
        `Read seconds across and height up. Look for ${f(x)} m.`,
        `Solve 8t − t² = ${f(x)}. Complete the square to get (t − 4)² = 16 − ${f(x)}.`,
        `So t − 4 equals ${f(n)} or −${f(n)}. The times are ${f(4-n)} and ${f(4+n)} seconds.`,
        `${x===16?'The roots coincide. The confetti touches this height once at the peak.':'Record both times, first rising and then falling.'}`
      ]
    }),
  ],
  "vietes-theorem": () => [
    C("Joining lengths", "Cut two pieces whose lengths in cm are the positive roots of t² − bt + 12 = 0. With no waste, how long must the original strip be? Find the sum without solving for each root.", "Coefficient b", [7,8,13], (x,i) => {
      const a=(x-sqrt(x*x-48))/2,b=x-a
      return [`b = ${f(x)}`, B([a,b],'Bar A','Bar B'),
        `The bars show the roots for b = ${f(x)}.`,
        `By Vieta's formula, negate the linear coefficient and divide by the leading coefficient.`,
        `The linear coefficient is −${f(x)}. The sum is −(−${f(x)})/1 = ${f(x)}.`,
        `Allow ${f(x)} cm before cutting losses. Check that ${f(a)} and ${f(b)} multiply to 12.`
      ]
    }),
    C("Table dimensions", "The side lengths of a rectangular tabletop in dm are the roots of t² − 12t + c = 0. Change c. Does the area of wood change, the length of edging, or both?", "Coefficient c", [20,27,35], (x,i) => {
      const a=6+sqrt(36-x),b=12-a
      return [`c = ${f(x)}`, R(a,b),
        `The sides are the positive roots for c = ${f(x)}.`,
        `By Vieta's formula, the sum is 12 and the product is c.`,
        `Area = ${f(x)} dm². Perimeter = 2 × 12 = 24 dm.`,
        `Cut a top of ${f(x)} dm². All three designs need 24 dm of edging because the sum stays fixed.`
      ]
    }),
  ],
  "g9-equation-word-problems": () => [
    C("Miniature train", "Design a model train with 2 more seats in each carriage than the number of carriages. Given the total seats, how many identical carriages must you build?", "Seats", [15,35,63], (x,i) => {
      const n=sqrt(1+x)-1
      return [`${f(x)} seats`, G(n+2,n,x),
        `Each row is one carriage. There are ${f(x)} seats in all.`,
        `Let a be the positive whole number of carriages. Each seats a + 2, so a(a + 2) = ${f(x)}.`,
        `Add 1 to get (a + 1)² = ${f(x+1)}. Since a is positive, a + 1 = ${f(n+1)}.`,
        `Use ${f(n)} carriages of ${f(n+2)} seats. Check ${f(n)} × ${f(n+2)} = ${f(x)}.`
      ]
    }),
    C("Making crafts", "Your team makes 6 items per hour one day and 9 per hour the next, working equally long each day. Use the extra output to find the hours worked each day.", "Extra items", [9,15,21], (x,i) => {
      return [`${f(x)} items`, B([2*x,3*x],'First','Next'),
        `The second bar exceeds the first by ${f(x)} items.`,
        `For t hours each day, the totals are 6t and 9t.`,
        `Solve 9t − 6t = ${f(x)}. Then 3t = ${f(x)}, so t = ${f(x/3)} hours.`,
        `Work ${f(x/3)} hours each day. Check ${f(3*x)} − ${f(2*x)} = ${f(x)} items.`
      ]
    }),
  ],
  "frequency-tables-charts": () => [
    C("Team shirt sizes", "For team shirts, 8 players choose small and 10 choose medium. Add the large orders. Which size is most popular? Could two sizes share first place?", "Large shirts", [6,10,14], (x,i) => {
      return [`${f(x)} shirts`, B([8,10,x],'Small','Medium','Large'),
        `The third bar shows ${f(x)} large shirts.`,
        `Frequency counts votes for a size. Every size with the highest frequency is a mode.`,
        `Of 8, 10 and ${f(x)}, the largest count is ${f(max(10,x))}. The total is ${f(18+x)} votes.`,
        `${x===10?'Medium and large are joint modes. Order 10 of each.':x>10?'Large is the mode. Allow 14 large shirts.':'Medium is the mode. Allow 10 medium shirts.'}`
      ]
    }),
    C("Library duties", "The monthly rota has 30 shifts including 12 mornings. Enter the afternoon count. How many evening shifts fill the gap in the table?", "Afternoons", [7,11,16], (x,i) => {
      return [`${f(x)} shifts`, B([12,x,18-x],'Morning','Afternoon','Evening'),
        `Frequency counts shifts. The afternoon bar shows ${f(x)}.`,
        `Every shift belongs to one category. Frequencies must total 30.`,
        `Mornings and afternoons total 12 + ${f(x)} = ${f(12+x)}. Evenings = 30 − ${f(12+x)} = ${f(18-x)}.`,
        `Enter ${f(18-x)} evening shifts. Add the three bars to check for 30.`
      ]
    }),
  ],
  "relative-frequency-tables": () => [
    C("Book vote", "Each of 50 readers votes for one favourite genre. Use the votes for science stories to find their percentage of all votes.", "Science fiction votes", [9,20,32], (x,i) => {
      return [`${f(x)} votes`, W(x,50),
        `The sector covers ${f(x)} of 50 votes.`,
        `Divide votes for this genre by all votes. Multiply by 100 for a percentage.`,
        `Calculate ${f(x)}/50 × 100% = ${f(2*x)}%.`,
        `Record ${f(2*x)}% for science fiction and ${f(100-2*x)}% for other genres.`
      ]
    }),
    C("Device loans", "Room A records 12 loans in 40 visits. Room B has 60 visits. Each visit allows at most one loan. Enter the loans in B. Which room has the higher loan rate?", "Loans in B", [15,18,24], (x,i) => {
      return [`${f(x)} loans`, B([30,x/60*100],'A (%)','B (%)'),
        `Each bar shows the percentage of visits with a loan.`,
        `Different visit counts require relative frequencies.`,
        `A records 12/40 = 30%. B records ${f(x)}/60 = ${f(x/60*100)}%.`,
        `${x===18?'The rates match even though B makes more loans.':x<18?'A has the higher rate despite more loans in B.':'B leads by 10 percentage points.'}`
      ]
    }),
  ],
  "grouped-frequency-tables": () => [
    C("Grouping throws", "Log a throw at sports day. The groups run from 0 to under 5 m, 5 to under 10 m and 10 to under 15 m. Where does the latest throw belong?", "Distance", [4.8,5,10], (x,i) => {
      return [`${f(x)} m`, L(0,x,0,15),
        `The scale ends at 15 m. The arrow reaches ${f(x)} m.`,
        `Each interval includes its lower limit and excludes its upper limit.`,
        `Check ${f(i*5)} ≤ ${f(x)} < ${f(i*5+5)}.`,
        `Add one to the group from ${f(i*5)} to under ${f(i*5+5)} m. Count each throw once.`
      ]
    }),
    C("Game times", "Review 40 games. Of these, 8 took under 2 minutes. Enter the number lasting at least 4 minutes. What percentage lasted from 2 to under 4 minutes?", "Final group", [6,12,20], (x,i) => {
      return [`${f(x)} games`, B([8,32-x,x],'Under 2','2 to <4','4 or more'),
        `The bars run from fastest to slowest. The last contains ${f(x)} games.`,
        `The groups cover all 40 games without overlap.`,
        `Middle count = 40 − 8 − ${f(x)} = ${f(32-x)}. Its share is ${f(32-x)}/40 × 100% = ${f((32-x)*2.5)}%.`,
        `Record ${f((32-x)*2.5)}% for the middle. Exactly 4 minutes belongs in the last group.`
      ]
    }),
  ],
  "random-experiments-sample-space": () => [
    C("Training outfits", "Your wardrobe has 3 different tops and several different pairs of trousers. Pick one of each at random. How many outfits are in your sample space?", "Pairs of shorts", [2,4,5], (x,i) => {
      return [`${f(x)} pairs`, G(x,3,x*3),
        `Each row is a top. Each column is a pair of shorts.`,
        `Each outcome combines one top with one of ${f(x)} pairs of shorts.`,
        `There are 3 rows of ${f(x)} cells, giving 3 × ${f(x)} = ${f(3*x)} outfits.`,
        `List ${f(3*x)} outfits row by row. Changing the shorts creates a different outcome.`
      ]
    }),
    C("Repeated coin tosses", "Toss a coin repeatedly and record heads or tails in order. For each number of tosses, how many lines do you need to list all possible sequences?", "Tosses", [2,3,4], (x,i) => {
      return [`${f(x)} tosses`, D(2**(x-1),2**(x-1)),
        `Each dot is a sequence. Colours split the possibilities into two equal groups.`,
        `Each extra toss extends every sequence in two possible ways.`,
        `After ${f(x)} tosses there are 2^${f(x)} = ${f(2**x)} sequences, with ${f(2**(x-1))} per colour.`,
        `Allow ${f(2**x)} lines in the list. Heads then tails differs from tails then heads.`
      ]
    }),
  ],
  "event-probability-experiments": () => [
    C("Matching digits", "A game has two independent displays. Each is equally likely to show any digit from 1 to n. You win if the digits match. What is your chance of winning?", "Limit n", [2,3,5], (x,i) => {
      return [`n = ${f(x)}`, B([x,x*x],'Matches','All pairs'),
        `Each place has ${f(x)} choices. The first bar counts matching pairs.`,
        `Order matters. Multiply the two choice counts to count ordered pairs.`,
        `Of ${f(x*x)} pairs, ${f(x)} match, one per digit. Probability = ${f(x)}/${f(x*x)} = 1/${f(x)}.`,
        `Record 1/${f(x)}. Once the first digit is known, just one second choice matches.`
      ]
    }),
    C("Two marble draws", "A bag holds 3 green marbles and some red ones. Draw one at random, replace it, mix well and draw again. How likely are two green draws?", "Red marbles", [1,2,3], (x,i) => {
      return [`Red: ${f(x)}`, D(3,x,'ball'),
        `There are 3 green and ${f(x)} red marbles. Both draws use the same bag contents.`,
        `Number each marble. Each draw has ${f(x+3)} choices, giving ${f(x+3)} × ${f(x+3)} ordered pairs.`,
        `Green pairs number 3 × 3 = 9. The probability is 9/${f((x+3)**2)}.`,
        `The chance is about ${f(fmt(900/(x+3)**2))}%. Without replacement you would need a different count.`
      ]
    }),
  ],
  "inscribed-angles": () => [
    C("Viewing a screen", "The ends A and B of a screen lie on a circular boundary. From M on the major arc AB you measure viewing angle AMB. What is the measure of the minor arc AB?", "Viewing angle AMB", [25,40,65], (x,i) => {
      return [`${f(x)}°`, A(x),
        `M is on the circle. The viewing angle is ${f(x)}°.`,
        `An angle at the circumference is half the measure of the arc opposite it.`,
        `Minor arc AB measures 2 × ${f(x)}° = ${f(2*x)}°.`,
        `Mark an arc of ${f(2*x)}°. The central angle over it must also measure ${f(2*x)}°.`
      ]
    }),
    C("Circular frame", "Bar AB runs across a circular frame through its centre. Put peg C elsewhere on the rim. If you use another diameter, does angle ACB change?", "Diameter", [20,28,36], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `The frame is ${f(x)} cm across. C sits on a semicircle.`,
        `Diameter AB divides the rim into arcs of 180° each.`,
        `Angle ACB is 180° ÷ 2 = 90°, even with radius ${f(x/2)} cm.`,
        `Use C as a right-angle guide on the ${f(x)} cm frame. Resizing preserves the right angle.`
      ]
    }),
  ],
  "circumcircle-incircle": () => [
    C("Badge circle", "Draw a circle just touching all three sides of an equilateral badge of height h. What radius should you set on the compasses?", "Height", [6,9,15], (x,i) => {
      return [`${f(x)} cm`, O(x/3),
        `The circle touches all three sides. The triangle is ${f(x)} cm high.`,
        `In an equilateral triangle, the altitude is also a median. The incentre coincides with the centroid.`,
        `The centre is one third of the height above the base. Radius = ${f(x)} ÷ 3 = ${f(x/3)} cm.`,
        `Open the compasses to ${f(x/3)} cm. Check the circle just touches each side.`
      ]
    }),
    C("Light ring", "Three lights form an equilateral triangle. Bend a hoop to pass through all three. Given the triangle height, what radius should the hoop have?", "Height", [3,4.5,6], (x,i) => {
      return [`${f(x)} m`, O(2*x/3),
        `The ring is the circumcircle. The triangle is ${f(x)} m high.`,
        `In an equilateral triangle, perpendicular bisectors coincide with medians. The centre is the centroid.`,
        `Vertex to centre is 2/3 of the height, giving ${f(x)} × 2/3 = ${f(2*x/3)} m.`,
        `Choose radius ${f(2*x/3)} m. Measure from the centre to each light to check.`
      ]
    }),
  ],
  "cyclic-quadrilaterals": () => [
    C("Four chairs", "Join the centres of four chairs in order to form a convex quadrilateral. One angle is 86°. Which opposite angle puts all four centres on one circle?", "Opposite angle", [90,94,98], (x,i) => {
      return [`${f(x)}°`, B([86,x],'Angle A','Angle C'),
        `The bars show opposite angles of 86° and ${f(x)}°.`,
        `A convex quadrilateral is cyclic exactly when opposite angles sum to 180°.`,
        `Add 86° + ${f(x)}° = ${f(86+x)}°.`,
        `${x===94?'Exactly 180°. One circle passes through all four centres.':'The sum differs from 180°. Adjust the opposite angle to 94°.'}`
      ]
    }),
    C("Round tray outline", "Stretch string between pins A, B, C and D in order around a circle. Extend AB past B. Use angle D to find the exterior angle between that extension and BC.", "Angle D", [62,80,112], (x,i) => {
      return [`${f(x)}°`, A(x),
        `D measures ${f(x)}°. The exterior angle supplements B.`,
        `Opposite angles of a cyclic quadrilateral sum to 180°. Hence B = 180° − ${f(x)}° = ${f(180-x)}°.`,
        `The exterior angle at B is 180° − ${f(180-x)}° = ${f(x)}°.`,
        `Copy the ${f(x)}° angle at D directly to the outside of B when drawing the outline.`
      ]
    }),
  ],
  "regular-polygons": () => [
    C("Wreath lights", "Space lights evenly around a circular rim. Through how many degrees should you turn a radius to mark the next light?", "Lights", [5,8,10], (x,i) => {
      return [`${f(x)} lights`, W(1,x),
        `The shading marks one gap among ${f(x)} equal gaps.`,
        `The lights form a regular polygon. Split one full turn equally.`,
        `Central angle = 360° ÷ ${f(x)} = ${f(360/x)}°.`,
        `Mark every ${f(360/x)}°. Multiply by ${f(x)} to check the gaps cover 360°.`
      ]
    }),
    C("Regular tiles", "Fit identical regular tiles around a point, matching whole edges. Will the shape you choose fit without gaps or overlaps?", "Sides", [5,6,8], (x,i) => {
      const a=180-360/x
      return [`${f(x)} sides`, A(a),
        `The angle shows one corner of a regular ${f(x)}-sided tile.`,
        `Exterior angle = 360° divided by the side count. Subtract it from 180°.`,
        `Interior angle = 180° − 360°/${f(x)} = ${f(a)}°. Fit ${f(floor(360/a))} tiles to cover ${f(floor(360/a)*a)}°.`,
        `${x===6?'Three tiles fill 360° exactly.':'The remaining gap is '+(360-floor(360/a)*a)+'°. Another tile would overlap. Try another shape.'}`
      ]
    }),
  ],
  "cylinders-and-cones": () => [
    C("Poster tube", "Wrap paper once around a cylinder of radius 4 cm. Choose the length and find the paper area using π ≈ 3.14. Ignore wall thickness and overlap.", "Length", [18,25,32], (x,i) => {
      return [`${f(x)} cm`, R(25.12,x),
        `Unroll the tube into a rectangle of length ${f(x)} cm.`,
        `The other side equals the circumference, about 2 × 3.14 × 4 = 25.12 cm.`,
        `Using this value of π, area = 25.12 × ${f(x)} = ${f(25.12*x)} cm².`,
        `Cut about ${f(25.12*x)} cm² as a rectangle. Allow separately for any circular ends.`
      ]
    }),
    C("Party hat", "Make an open paper cone hat of rim radius 6 cm. Given the slant height from tip to rim, how much paper do you need without overlap? Use π ≈ 3.14.", "Slant height", [10,15,20], (x,i) => {
      return [`${f(x)} cm`, F('r = 6','l = '+x,f(18.84*x)+' cm²'),
        `Use radius 6 cm and slant height ${f(x)} cm.`,
        `Unrolling gives a sector with area π times radius times slant height.`,
        `Substitute to get 3.14 × 6 × ${f(x)} = ${f(18.84*x)} cm².`,
        `Cut a sector of about ${f(18.84*x)} cm². Allow extra for a glue tab.`
      ]
    }),
  ],
  "spheres": () => [
    C("Painting a globe", "Give a globe one full coat of paint before drawing the map. Choose the radius and find the surface area to paint using π ≈ 3.14.", "Radius", [5,8,12], (x,i) => {
      return [`${f(x)} cm`, O(x),
        `A circular section through the centre has radius ${f(x)} cm.`,
        `The surface area is four times the area of that circle.`,
        `Calculate 4 × 3.14 × ${f(x)}² = ${f(12.56*x*x)} cm².`,
        `Allow for about ${f(12.56*x*x)} cm². A single πr² covers just one quarter of the sphere.`
      ]
    }),
    C("Wax sphere", "Make a solid wax ball. Given the inside diameter of the mould, how many cm³ of wax fill it? Use π ≈ 3.14 and ignore waste.", "Diameter", [6,12,18], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `A diameter of ${f(x)} cm gives a radius of ${f(x/2)} cm.`,
        `Use sphere volume V = 4πr³/3. Cube the radius.`,
        `Substitute to get 4 × 3.14 × ${f(x/2)}³ ÷ 3 = ${f(4*3.14*(x/2)**3/3)} cm³.`,
        `Measure about ${f(4*3.14*(x/2)**3/3)} cm³ of wax. Doubling the diameter uses eight times as much.`
      ]
    }),
  ],
  "entrance-exam-overview": () => [
    C("Revision timetable", "Your practice paper has 4 sections. Reserve the first 10 minutes for reading and the last 10 for checking. How many minutes per section are left if you divide the time equally?", "Total time", [80,100,120], (x,i) => {
      return [`${f(x)} min`, B([10,x-20,10],'Read','Solve','Review'),
        `The session lasts ${f(x)} minutes. The short bars show reserved time.`,
        `Subtract both reservations before dividing.`,
        `That leaves ${f(x)} − 10 − 10 = ${f(x-20)} minutes. Divide by 4 for ${f((x-20)/4)} minutes per section.`,
        `Set a timer for ${f((x-20)/4)} minutes per section. Mark difficult questions to revisit during corrections.`
      ]
    }),
    C("Choosing what to revise", "A test has 20 questions including 8 on geometry. You missed 2 of the other 12. Add your geometry mistakes. Which topic has the higher error rate and needs attention first?", "Geometry mistakes", [1,2,4], (x,i) => {
      return [`Mistakes: ${f(x)}`, B([x/8*100,100/6],'Geometry %','Other %'),
        `Compare the percentage wrong in each section.`,
        `Divide mistakes by questions in that section.`,
        `Geometry = ${f(x)}/8 = ${f(12.5*x)}%. Other questions = 2/12 ≈ 16.67%.`,
        `${x===1?'Revise the other section first.':'Revise geometry first.'} Compare your next error rate with this one.`
      ]
    }),
  ],
  "review-radical-expressions": () => [
    C("A sloping route", "A route has two stages of lengths √8 m and √(2x²) m, with x positive. Simplify the total distance for the map label.", "Value of x", [2,3,6], (x,i) => {
      return [`x = ${f(x)}`, B([sqrt(8),x*sqrt(2)],'First','Next'),
        `The second stretch measures √${f(2*x*x)} m when x = ${f(x)}.`,
        `Take square factors outside each root. Since x is positive, √(x²) = x.`,
        `√8 + √${f(2*x*x)} = 2√2 + ${f(x)}√2 = ${f(x+2)}√2 m.`,
        `Record about ${f(fmt((x+2)*sqrt(2)))} m. Only round after adding the like roots.`
      ]
    }),
    C("Loops of cord", "You have x − 4 metres of cord for decorations, each loop taking √x + 2 metres. For each given x, how many complete loops use the cord exactly with no waste?", "Value of x", [9,16,36], (x,i) => {
      return [`x = ${f(x)}`, F((x-4)+' m',(sqrt(x)+2)+' m/loop',sqrt(x)-2+(x===9?' loop':' loops')),
        `Divide ${f(x-4)} m by the length needed per loop.`,
        `For x > 4 the denominator is positive. Factor x − 4 = (√x − 2)(√x + 2).`,
        `Divide by √x + 2 to get √x − 2 = √${f(x)} − 2 = ${f(sqrt(x)-2)}.`,
        `Make ${f(sqrt(x)-2)} ${x===9?"loop":"loops"}. Check ${f(sqrt(x)-2)} × ${f(sqrt(x)+2)} = ${f(x-4)} m.`
      ]
    }),
  ],
  "review-quadratic-vieta": () => [
    C("Glass frame", "Two adjacent sides of a rectangular picture opening total 10 dm. Given its area, use Vieta’s formulas to find the dimensions for trimming a photo to fit.", "Area", [9,16,24], (x,i) => {
      const a=5+sqrt(25-x)
      return [`${f(x)} dm²`, R(a,10-a),
        `The dimensions sum to 10 dm and multiply to ${f(x)} dm².`,
        `Lengths with this sum and product solve t² − 10t + ${f(x)} = 0.`,
        `Complete the square to get (t − 5)² = ${f(25-x)}. Thus t = 5 ± ${f(sqrt(25-x))}, giving ${f(a)} or ${f(10-a)}.`,
        `Cut a frame ${f(a)} dm by ${f(10-a)} dm. Check the sum is 10 and the product is ${f(x)}.`
      ]
    }),
    C("Two grooves", "Two grooves have lengths in cm given by the roots of t² − bt + 16 = 0. How much must you add to the shorter groove to match the longer one? Find the difference without solving for each root.", "Coefficient b", [8,10,17], (x,i) => {
      return [`b = ${f(x)}`, B([x*x,64],'Sum²','4 × product'),
        `Compare the squared sum with four times the product.`,
        `Vieta gives u + v = ${f(x)} and uv = 16. Use (u − v)² = (u + v)² − 4uv.`,
        `Squared difference = ${f(x)}² − 64 = ${f(x*x-64)}. The positive or zero root gives ${f(sqrt(x*x-64))} cm.`,
        `${x===8?'They match. No extension is needed.':'Extend the shorter groove by '+f(sqrt(x*x-64))+' cm.'}`
      ]
    }),
  ],
  "review-word-problems-equations": () => [
    C("Two kinds of tree", "A garden has 30 orange and guava trees in all. Each orange tree gets 2 litres of water and each guava tree 3 litres. Use the total water to find each tree count.", "Water used", [66,75,84], (x,i) => {
      return [`${f(x)} litres`, D(90-x,x-60,'flower'),
        `The two groups represent orange and guava trees using ${f(x)} litres.`,
        `Call the counts a and b. Then a + b = 30 and 2a + 3b = ${f(x)}.`,
        `Subtract twice the first equation from the second. Then b = ${f(x)} − 60 = ${f(x-60)} and a = ${f(90-x)}.`,
        `Water ${f(90-x)} orange and ${f(x-60)} guava trees. Check ${f(2*(90-x))} + ${f(3*(x-60))} = ${f(x)} litres.`
      ]
    }),
    C("Meeting on the road", "Two friends set off together from opposite ends of a path. They walk towards each other at 4 and 6 km/h. Given the path length, how long until they meet?", "Road length", [5,10,15], (x,i) => {
      return [`${f(x)} km`, L(0,.4*x,0,x),
        `The arrow shows the slower walker's share of ${f(x)} km.`,
        `In t hours the distances add to the road length.`,
        `4t + 6t = ${f(x)} gives t = ${f(x)}/10 = ${f(x/10)} h.`,
        `Meet after ${f(6*x)} minutes. The first walks ${f(.4*x)} km and the second ${f(.6*x)} km.`
      ]
    }),
  ],
  "review-parabola-line": () => [
    C("A bar across a trough", "A trough has cross-section y = x² with coordinates in dm. Fit a horizontal brace at height h between its sides. How long should you cut it?", "Height h", [1,4,9], (x,i) => {
      const n=sqrt(x)
      return [`${f(x)} dm`, S(...Array.from({length:12},(_,j)=>[j/2-3,(j/2-3)**2,j/2-2.5,(j/2-2.5)**2]),[-n,x,n,x]),
        `The line y = ${f(x)} meets both branches of the parabola.`,
        `At both ends x² = ${f(x)}. Take both square roots.`,
        `The horizontal coordinates are −${f(n)} and ${f(n)}. Length = ${f(n)} − (−${f(n)}) = ${f(2*n)} dm.`,
        `Cut a ${f(2*n)} dm bar. Its midpoint lies on the symmetry axis x = 0.`
      ]
    }),
    C("Line and arch", "Sketch a curved edge y = x². Slide a straightedge along parallel positions y = 2x + b. For each b, how many contact points should you mark?", "Offset b", [-2,-1,0], (x,i) => {
      return [`b = ${f(x)}`, S(...Array.from({length:8},(_,j)=>[j/2-1,(j/2-1)**2,j/2-.5,(j/2-.5)**2]),[-1,x-2,3,x+6]),
        `Move the sloping line vertically with b = ${f(x)}.`,
        `Set x² = 2x + b and complete the square to get (x − 1)² = 1 + b.`,
        `The right side is 1 + (${f(x)}) = ${f(1+x)}. A square cannot be negative.`,
        `${x===-2?'No intersection.':x===-1?'One intersection at x = 1. The line is tangent.':'Mark two intersections at x = 0 and x = 2.'}`
      ]
    }),
  ],
  "review-circle-geometry": () => [
    C("A bar across a circle", "Bar AB spans a circular board through the centre. Pin C is on the rim 6 cm from A. Choose the length AB and find how much string joins C to B.", "Length AB", [10,12,15], (x,i) => {
      const n=sqrt(x*x-36)
      return [`${f(x)} cm`, T(6,n),
        `The hypotenuse AB measures ${f(x)} cm and AC measures 6 cm.`,
        `AB is a diameter, so angle ACB in the semicircle measures 90°.`,
        `By Pythagoras, BC = √(${f(x)}² − 6²) = √${f(x*x-36)} ≈ ${f(fmt(n))} cm.`,
        `Join C to B with about ${f(fmt(n))} cm. Check AC still measures 6 cm.`
      ]
    }),
    C("Crossing diameters", "Draw two diameters AB and CD of a circle with centre O. Use the central angle AOC to predict angle ABC on the rim before checking with a protractor.", "Angle AOC", [40,100,150], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `The sector spans ${f(x)}°. B is opposite A.`,
        `Angle ABC stands on minor arc AC. Its central angle is twice as large.`,
        `Angle ABC = ${f(x)}° ÷ 2 = ${f(x/2)}°.`,
        `Draw ${f(x/2)}° at B. Double it to recover the central angle.`
      ]
    }),
  ],
  "review-right-triangle-real-life": () => [
    C("Street flags", "A taut cord runs from a mark on level ground to a vertical wall 6 m away along the ground. Choose its angle to the ground. How high is the fixing on the wall?", "Angle of elevation", [30,45,60], (x,i) => {
      const n=6*tan(x*PI/180)
      return [`${f(x)}°`, T(6,n),
        `The angle is ${f(x)}° and the adjacent side measures 6 m.`,
        `Height h is opposite. Tangent relates opposite to adjacent.`,
        `Since tan ${f(x)}° = h/6, h = 6 × tan ${f(x)}° ≈ ${f(fmt(n))} m.`,
        `Mark about ${f(fmt(n))} m. Set your calculator to degrees before finding the tangent.`
      ]
    }),
    C("Projector position", "A 10 m beam slopes down from a projector to the centre of a vertical screen. The beam lies in a vertical plane perpendicular to the screen. Find the horizontal gap.", "Downward angle", [15,30,45], (x,i) => {
      const a=x*PI/180
      return [`${f(x)}°`, T(10*cos(a),10*sin(a)),
        `The 10 m beam makes ${f(x)}° with the horizontal.`,
        `Horizontal distance is adjacent. Cosine equals adjacent over hypotenuse.`,
        `Distance d = 10 × cos ${f(x)}° ≈ ${f(fmt(10*cos(a)))} m.`,
        `Plan for about ${f(fmt(10*cos(a)))} m horizontally. Measuring along the beam gives a longer distance.`
      ]
    }),
  ],
  "review-statistics-probability-g9": () => [
    C("Forecasting library visits", "The library asks 100 randomly chosen pupils about visiting on Saturday. If the same proportion of the remaining 300 plan to visit, how many extra visitors should it expect?", "Yes responses", [24,38,52], (x,i) => {
      return [`${f(x)} pupils`, W(x,100),
        `The shaded share shows ${f(x)} yes responses among 100.`,
        `Estimate the rate from the sample. Apply it to the remaining group.`,
        `Sample rate = ${f(x)}/100 = ${f(x)}%. Multiply by 300 to get 300 × ${f(x)}/100 = ${f(3*x)} pupils.`,
        `Expect about ${f(3*x)} more visits. The actual count may differ because this is a sample.`
      ]
    }),
    C("Contest cards", "Shuffle 20 cards numbered from 1 to 20, each number once. Draw a card. You win if its number is divisible by the chosen divisor. What is your chance?", "Divisor", [3,4,5], (x,i) => {
      return [`${f(x)}`, D(floor(20/x),20-floor(20/x)),
        `Green marks multiples of ${f(x)} greater than 0 and at most 20.`,
        `Count from ${f(x)} up to the largest multiple within the range.`,
        `20 divided by ${f(x)} gives ${f(floor(20/x))} remainder ${f(20%x)}. This gives ${f(floor(20/x))} favourable outcomes among 20.`,
        `Probability = ${f(floor(20/x))}/20 = ${f(floor(20/x)*5)}%. Check the last multiple is ${f(floor(20/x)*x)}.`
      ]
    }),
  ],
  "practice-paper-grade10-1": () => [
    C("Practice with printers", "Two printers start together at 15 and 10 pages per minute. Share the pages in proportion to their speeds so they finish together. How long will the job take?", "Total pages", [150,225,350], (x,i) => {
      return [`${f(x)} pages`, B([.6*x,.4*x],'Printer A','Printer B'),
        `The bars split ${f(x)} pages between the printers.`,
        `In t minutes the printers complete 15t and 10t pages.`,
        `From 15t + 10t = ${f(x)}, get 25t = ${f(x)} and t = ${f(x/25)} minutes.`,
        `Run both for ${f(x/25)} minutes. Give the faster one ${f(.6*x)} pages and the slower one ${f(.4*x)} to finish together.`
      ]
    }),
    C("Footbridge lights", "A footbridge arch follows y = 9 − x² in metres. Hang a lamp on the arch at the chosen horizontal distance from its centre line. How high is it above water level y = 0?", "Distance from axis", [0.5,1,2], (x,i) => {
      return [`${f(x)} m`, S(...Array.from({length:12},(_,j)=>[j/2-3,9-(j/2-3)**2,j/2-2.5,9-(j/2-2.5)**2]),[0,0,x,0],[x,0,x,9-x*x]),
        `Move ${f(x)} m sideways from the middle at water level.`,
        `Equal distances on either side give equal heights because x is squared.`,
        `Substitute x = ${f(x)} to get y = 9 − ${f(x)}² = ${f(9-x*x)} m.`,
        `${x===3?'This point is at water level. Choose a point nearer the middle for a higher lamp.':'Mark '+f(9-x*x)+' m. The opposite point has the same height.'}`
      ]
    }),
  ],
  "practice-paper-grade10-2": () => [
    C("Path around a lake", "Plan a path 1 m wide all the way round the outside of a circular pond. Given the pond diameter, how much paving should you order? Use π ≈ 3.14.", "Diameter", [8,12,20], (x,i) => {
      const n=x/2
      return [`${f(x)} m`, B([n*n*3.14,(n+1)**2*3.14],'Lake','Total'),
        `Compare the lake area with the whole area including the path.`,
        `Lake radius = ${f(x)} ÷ 2 = ${f(n)} m. Add 1 m for an outer radius of ${f(n+1)} m.`,
        `Ring area ≈ 3.14 × (${f(n+1)}² − ${f(n)}²) = ${f(3.14*(2*n+1))} m².`,
        `Budget for about ${f(3.14*(2*n+1))} m² of paving. Subtract the lake area only once.`
      ]
    }),
    C("Backpack discount", "A backpack label shows only the price after a 20% discount. Recover the original price in thousands of VND and check how much you save.", "New price", [160,200,280], (x,i) => {
      return [`VND ${f(x)},000`, B([x/0.8,x],'Original','Sale'),
        `The new price is ${f(x)} thousand dong after the discount.`,
        `Let a be the original price in thousands. After 20% off you pay 80%, or 0.8a.`,
        `Solve 0.8a = ${f(x)} to get a = ${f(x)} ÷ 0.8 = ${f(x/.8)}.`,
        `The original price was VND ${f(x/.8)},000. Subtract 20%, or VND ${f(x/4)},000, to check the new price.`
      ]
    }),
  ],
  "practice-paper-grade10-3": () => [
    C("A shipment of boxes", "A delivery note lists 60 boxes, small ones of 2 kg and large ones of 5 kg. Use the total mass to recover the count of each size.", "Total mass", [150,210,270], (x,i) => {
      const n=(x-120)/3
      return [`${f(x)} kg`, B([60-n,n],'Small','Large'),
        `The counts give a combined mass of ${f(x)} kg.`,
        `Call the counts a and b. Then a + b = 60 and 2a + 5b = ${f(x)}.`,
        `Subtract twice the first equation from the second to get 3b = ${f(x-120)}. Hence b = ${f(n)} and a = ${f(60-n)}.`,
        `Mark ${f(60-n)} small and ${f(n)} large boxes. Check ${f(2*(60-n))} + ${f(5*n)} = ${f(x)} kg.`
      ]
    }),
    C("Water in a fish tank", "A cylindrical tank has an inside radius of 1 m. Measure the water depth to find how many litres remain. Use π ≈ 3.14 and remember that 1 m³ = 1,000 litres.", "Water depth", [0.3,0.5,0.8], (x,i) => {
      return [`${f(x)} m`, F('3.14 m²',f(x)+' m',f(3140*x)+' litres'),
        `Follow the diagram from a base of about 3.14 m² through water depth ${f(x)} m to litres.`,
        `Base area ≈ 3.14 × 1² = 3.14 m². Multiply by water depth.`,
        `Volume ≈ 3.14 × ${f(x)} = ${f(3.14*x)} m³. Multiply by 1,000 to obtain ${f(3140*x)} litres.`,
        `Record about ${f(3140*x)} litres. If the tank is partly full, use only the water depth.`
      ]
    }),
  ],
}
