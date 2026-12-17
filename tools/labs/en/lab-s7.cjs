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
  "set-of-rational-numbers": () => [
    C("Sharpening a pencil", "Sharpening removes a few quarter-centimetres. What signed number shows the change in length?", "Length removed", [1,2,3], (x,i) => {
      return [`${f(x)}/4 cm`, L(0,-x/4,-1,1),
        `Start at 0. Each quarter lost takes you left.`,
        `Use positive numbers for gains and negative numbers for losses.`,
        `Each part is 1/4 cm. Removing ${f(x)} ${x===1?"part":"parts"} changes the length by −${f(x)}/4 = −${f(x/4)} cm.`,
        `Record −${f(x/4)} cm. The change is negative, but the pencil still has a positive length.`
      ]
    }),
    C("Bonus points", "Each star earns 0.2 points. What fraction do you earn? Is it more than half a point?", "Stars", [1,2,4], (x,i) => {
      return [`Stars: ${f(x)}`, D(x,0,'star'),
        `Each green star adds 0.2 points.`,
        `Simplify 0.2 = 2/10 = 1/5. This is a rational number.`,
        `For ${f(x)} ${x===1?"star":"stars"} you get ${f(x)} × 1/5 = ${f(x)}/5. Express this and 1/2 in tenths to get ${f(2*x)}/10 and 5/10.`,
        `You are ${f(x<3?'below':'above')} half a point because ${f(2*x)} ${f(x<3?'<':'>')} 5. Record a gain with a plus sign.`
      ]
    }),
  ],
  "rational-number-operations": () => [
    C("Mixing colours", "Add water to 3/4 litre of coloured water and share the mixture equally among 3 tables. How much does each get?", "Water added", [1,2,3], (x,i) => {
      return [`${f(x)}/4 l`, B([3,x],'Start','Added'),
        `Each unit is 1/4 litre. Start with 3 units and add ${f(x)}.`,
        `The denominators match. Add the numerators and keep the denominator 4.`,
        `You have (3 + ${f(x)})/4 = ${f(x+3)}/4 litres. Dividing by 3 means multiplying by 1/3, giving ${f(x+3)}/12 litres per table.`,
        `Measure out ${f(x+3)}/12 litres for each table. Multiply by 3 to check you used all ${f(x+3)}/4 litres.`
      ]
    }),
    C("Cold storage", "A cold room starts at −2.5 °C and cools by 0.75 °C each hour. What will the thermometer show?", "Time", [1,2,4], (x,i) => {
      const y=-2.5-.75*x
      return [`${f(x)} h`, L(-2.5,y,-6,0),
        `The arrow starts at −2.5 and moves towards colder temperatures over ${f(x)} h.`,
        `A drop means adding a negative number. Find the total change first.`,
        `Over ${f(x)} h the change is (−0.75) × ${f(x)} = −${f(.75*x)} °C. The new reading is −2.5 − ${f(x*.75)} = ${f(y)} °C.`,
        `Record ${f(y)} °C. Adding back ${f(x*.75)} °C should give −2.5 °C.`
      ]
    }),
  ],
  "powers-of-rational-numbers": () => [
    C("Light through glass", "Each coloured pane lets through 1/2 of the light reaching it. How much of the original 80 units gets through the stack?", "Panes", [1,2,3], (x,i) => {
      const y=80/2**x
      return [`Panes: ${f(x)}`, B([80,y],'Start','After'),
        `The first bar shows the original light. The second shows what gets through a stack of ${f(x)}.`,
        `Each pane halves the light reaching it. Multiply by 1/2 each time.`,
        `With ${f(x)} ${x===1?"factor":"factors"} of 1/2, you get 80 × (1/2)^${f(x)} = 80 ÷ ${f(2**x)} = ${f(y)}.`,
        `The stack lets through ${f(y)} units. Remove one pane to double that amount.`
      ]
    }),
    C("Running plan", "Minh starts with 8 minutes and plans to run for 1.5 times as long each day. What time goes on the plan?", "Increases", [1,2,3], (x,i) => {
      const y=8*1.5**x
      return [`Increases: ${f(x)}`, P(...Array.from({length:x+1},(_,j)=>[j,8*1.5**j])),
        `Read increases across from 0 and minutes upwards. The first run takes 8 minutes.`,
        `Each increase uses the previous day's time. Multiply repeatedly.`,
        `After ${f(x)} ${x===1?"increase":"increases"} the time is 8 × (1.5)^${f(x)} = 8 × ${f(1.5**x)} = ${f(y)} minutes.`,
        `Write ${f(y)} minutes for day ${f(x+1)}. Divide ${f(y)} by 1.5 to recover the previous time of ${f(y/1.5)} minutes.`
      ]
    }),
  ],
  "operations-and-transposition": () => [
    C("Swimming tickets", "Four friends pay the same price per ticket and share a locker costing VND 12,000. Find each ticket price from the receipt.", "Total", [92,112,132], (x,i) => {
      const y=(x-12)/4
      return [`VND ${f(x)},000`, B([x-12,12],'4 tickets','Locker'),
        `The bars add to VND ${f(x)},000. Count the locker once.`,
        `Let a be one ticket price in thousands of dong. Multiply by 4 before adding the locker fee.`,
        `From 4a + 12 = ${f(x)}, subtract 12 from both sides to get 4a = ${f(x-12)}. Divide by 4 for a = ${f(y)}.`,
        `Each ticket costs VND ${f(y)},000. Check in thousands using 4 × ${f(y)} + 12 = ${f(x)}.`
      ]
    }),
    C("Mystery bookshelf", "Each of 5 shelves held the same number of books. You took 2 from each shelf. How many were on each shelf originally?", "Books left", [15,25,40], (x,i) => {
      const y=x/5
      return [`${f(x)} books`, G(x/5,5,x),
        `Each row shows one shelf after removal. The 5 shelves now hold ${f(x)} books.`,
        `Call the original number per shelf a. Each now holds a − 2, giving 5(a − 2) in all.`,
        `Divide 5(a − 2) = ${f(x)} by 5 to get a − 2 = ${f(y)}. Add 2 for a = ${f(y+2)}.`,
        `Each shelf held ${f(y+2)} books. Subtract 2 and multiply by 5 to get ${f(x)} again.`
      ]
    }),
  ],
  "recurring-decimals": () => [
    C("A minute on air", "Share one minute of radio time equally. What fraction does each speaker get? Does its decimal end?", "Speakers", [3,4,6], (x,i) => {
      return [`${f(x)} speakers`, W(1,x),
        `The whole circle is one minute. The shaded part is one share out of ${f(x)}.`,
        `Each speaker gets 1/${f(x)} minute. Divide 1 by ${f(x)} and follow the remainders.`,
        `${['10 ÷ 3 gives 3 with 1 left. Bring down 0 to get 10 again, so 3 repeats.','10 ÷ 4 gives 2 with 2 left. Bring down 0. Now 20 ÷ 4 gives 5 with nothing left, so stop.','10 ÷ 6 gives 1 with 4 left. Bring down 0. Now 40 ÷ 6 gives 6 with 4 left, so 6 repeats.'][i]}`,
        `Each gets ${f(['0.333…','0.25','0.1666…'][i])} minutes. For exact timing, divide 60 seconds by ${f(x)} to get ${f(60/x)} seconds each.`
      ]
    }),
    C("A square mosaic", "Each square bead has a side of 1 cm. Can you use every bead to make a filled square with a whole number of centimetres on each side?", "Beads", [16,18,25], (x,i) => {
      const y=sqrt(x)
      return [`${f(x)} beads`, B([floor(y)**2,x,ceil(y)**2],'Lower','Area','Upper'),
        `The middle bar shows ${f(x)} cm². The others show nearby square numbers, which can coincide.`,
        `Let the side be a cm. As a is positive and a² = ${f(x)}, a is the positive square root of ${f(x)}.`,
        `${i===1?'4² = 16 < 18 < 25 = 5², so 4 < √18 < 5.':y+' × '+y+' = '+x+', so √'+x+' = '+y+'.'}`,
        `${i===1?'18 is not a perfect square. Its square root is irrational, so a whole number of beads cannot fit each side.':'Make '+y+' rows of '+y+' beads. Each side is '+y+' cm.'}`
      ]
    }),
  ],
  "set-of-real-numbers": () => [
    C("The jumping line", "The target is √5 m to the right of zero. Has the jumper gone past it?", "Landing point", [2.2,2.23,2.25], (x,i) => {
      return [`${f(x)} m`, L(2,x,2,2.3),
        `The arrow runs from 2 m to ${f(x)} m. Compare squares to locate the target.`,
        `Both distances are positive, so the longer one has the larger square.`,
        `Square the landing distance to get ${f(x)}² = ${f(x*x)}. Since (√5)² = 5, compare ${f(x*x)} ${f(x*x>5?'>':'<')} 5.`,
        `You have ${x*x>5?'passed':'yet to pass'} the √5 m mark. Rounding to one decimal place can hide the difference.`
      ]
    }),
    C("Under the stage", "The stage is at 0 m. A light sits at a negative height below the floor. How far below the stage is it?", "Height", [-1.6,-.8,-.25], (x,i) => {
      return [`${f(x)} m`, L(x,0,-2,1),
        `The arrow runs from ${f(x)} m to the stage at 0.`,
        `Distance from zero is the absolute value of the height.`,
        `The height ${f(x)} is negative. Take its opposite to find the distance 0 − (${f(x)}) = ${f(-x)} m.`,
        `The distance is ${f(-x)} m and the height is ${f(x)} m. The sign tells you which side of zero the light is on.`
      ]
    }),
  ],
  "angle-pairs-bisectors": () => [
    C("A stage spotlight", "Aim the middle of a beam at a singer. How many degrees separate this direction from each edge?", "Beam angle", [50,84,130], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The two edges of the beam form an angle of ${f(x)}°.`,
        `The central ray divides the angle into equal halves. It is called the angle bisector.`,
        `Divide the full angle by 2 to get ${f(x)}° ÷ 2 = ${f(x/2)}°.`,
        `Aim ${f(x/2)}° from either edge. The halves add up to ${f(x)}°.`
      ]
    }),
    C("Turning a lever", "A lever turns from the left end of a semicircular slot. How much further must it turn to reach the right end?", "Turn so far", [35,95,145], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The lever has swept out ${f(x)}° of a semicircle.`,
        `The ends and centre lie on one line. The two adjacent angles are supplementary.`,
        `A straight angle is 180°. The remaining angle is 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Turn another ${f(180-x)}° in the same direction. Both turns together should make half a revolution.`
      ]
    }),
  ],
  "identifying-parallel-lines": () => [
    C("Paper edging", "A line crosses two straight edges of paper. The upper corresponding angle is 75°. Are the edges parallel?", "Lower angle", [65,75,85], (x,i) => {
      return [`${f(x)}°`, B([75,x],'Upper','Lower'),
        `The bars show angles in matching positions at the two crossings.`,
        `Parallel lines make equal corresponding angles with a transversal. The converse also holds.`,
        `Compare ${f(x)}° with 75°. The difference is ${f(abs(x-75))}°.`,
        `${x===75?'The edges are parallel. Leave them in place.':'Adjust the lower angle to 75° to make the edges parallel before gluing.'}`
      ]
    }),
    C("Hallway tiles", "A diagonal border crosses two parallel tile lines. You know one interior angle. What angle should you cut on the same side of the border?", "First interior angle", [58,76,115], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The known angle is ${f(x)}°. Look inside the parallel lines on the same side of the crossing line.`,
        `Co-interior angles on parallel lines add up to 180°.`,
        `The missing angle is 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Draw a ${f(180-x)}° template. Check ${f(x)}° + ${f(180-x)}° = 180° to keep the border straight.`
      ]
    }),
  ],
  "theorems-and-proofs": () => [
    C("A straight court line?", "Two adjacent court angles meet at O. One is 73°. Do the outer edges form a straight line?", "Next angle", [97,107,117], (x,i) => {
      return [`${f(x)}°`, B([73,x],'First','Second'),
        `The angles of 73° and ${f(x)}° share a side.`,
        `The outer rays point in opposite directions if the angles make a straight angle.`,
        `Compare 73° + ${f(x)}° = ${f(73+x)}° with 180°.`,
        `${x===107?'Exactly 180°. Draw one straight line through O.':'The line bends at O. Change the second angle to 107°.'}`
      ]
    }),
    C("Two upright bars", "Two separate window bars are perpendicular to the base in a drawing. Could they meet if extended?", "Gap at base", [2,4,7], (x,i) => {
      return [`${f(x)} cm`, S([0,0,9,0],[1,0,1,5],[x+1,0,x+1,5]),
        `The bars stand at right angles to the base, ${f(x)} cm apart.`,
        `Use the base as a transversal. Compare the upper right angles at the crossings.`,
        `Each measures 90°. Their difference is 90° − 90° = 0°.`,
        `Equal corresponding angles prove the bars parallel. Even with a gap of ${f(x)} cm, they never meet.`
      ]
    }),
  ],
  "triangle-angle-sum": () => [
    C("Roof peak", "A triangular roof has one base angle of 52°. Choose the other and find the top angle for a paper pattern.", "Right base angle", [38,58,78], (x,i) => {
      const h=8/(1/tan(52*PI/180)+1/tan(x*PI/180))
      return [`${f(x)}°`, tri(8,h/tan(52*PI/180),h),
        `The base angles are 52° and ${f(x)}°. The slopes meet at the top.`,
        `The three angles total 180°. Subtract both base angles.`,
        `The base angles total 52° + ${f(x)}° = ${f(52+x)}°. The peak measures 180° − ${f(52+x)}° = ${f(128-x)}°.`,
        `Draw ${f(128-x)}°. Check your protractor for ${x===38?'a right':'an acute'} angle.`
      ]
    }),
    C("A turn outdoors", "Paths form triangle ABC with A = 42°. Extend BC beyond C. Find the exterior angle at C.", "Angle B", [30,55,82], (x,i) => {
      return [`${f(x)}°`, A(x),
        `B measures ${f(x)}°. The two remote interior angles are A and B.`,
        `The exterior angle plus C equals 180°. So does A + B + C.`,
        `Subtract C from both totals. The exterior angle is 42° + ${f(x)}° = ${f(42+x)}°.`,
        `Draw ${f(42+x)}°. Adding angle C of ${f(138-x)}° should give a straight line.`
      ]
    }),
  ],
  "congruent-triangles-sss": () => [
    C("Replacing a triangular tile", "A broken tile has sides 6, 7 and 9 cm. A replacement has sides 6 and 7 cm. Will it fit?", "Last side", [8,9,10], (x,i) => {
      return [`${f(x)} cm`, B([6,7,x],'Side A','Side B','Side C'),
        `The bars show side lengths in cm. Two sides match.`,
        `Compare corresponding sides. Three matching pairs prove congruence.`,
        `We have 6 = 6 and 7 = 7. The last pair differs by ${f(abs(9-x))} cm, comparing 9 cm with ${f(x)} cm.`,
        `${x===9?'All three match. Rotate the tile into place.':'Choose another tile. Rotation cannot change a side length.'}`
      ]
    }),
    C("Model chassis", "Two triangular frames have sides of 5 cm, 8 cm and the same adjustable length. One is flipped. Do you need two plans?", "Adjustable side", [4,6,9], (x,i) => {
      const b=(89-x*x)/16
      return [`${f(x)} cm`, tri(8,b,sqrt(25-b*b)),
        `The diagram shows one frame. Both have sides of 5, 8 and ${f(x)} cm.`,
        `Flipping preserves lengths. Compare corresponding sides.`,
        `All three pairs match, proving congruence. Each perimeter is 5 + 8 + ${f(x)} = ${f(13+x)} cm.`,
        `Use one plan and flip it. Equal perimeters of ${f(13+x)} cm alone would not prove congruence.`
      ]
    }),
  ],
  "congruence-sas-asa": () => [
    C("Matching set squares", "Both triangles have a 15 cm side. Its end angles are 40° and 65° on the original. The copy has 40° and your chosen angle. Are they interchangeable?", "Test angle", [55,65,75], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The 15 cm side ends at the test angle of ${f(x)}°.`,
        `Use angle–side–angle. The 15 cm side must lie between the angles.`,
        `The 40° angle and 15 cm side match. The other angle differs from 65° by ${f(abs(x-65))}°.`,
        `${x===65?'Both angles and the included side match. Use the copy.':'Adjust the other end to 65° before using the copy.'}`
      ]
    }),
    C("Toy fan blades", "Two triangular blades have sides of 4 cm and 7 cm. Will matching the angle between them guarantee a fit?", "Included angle", [45,70,110], (x,i) => {
      return [`${f(x)}°`, tri(7,4*cos(x*PI/180),4*sin(x*PI/180)),
        `The 7 cm base and 4 cm side meet at ${f(x)}°.`,
        `Align the 7 cm sides and the vertices of the chosen angles.`,
        `The difference is ${f(x)}° − ${f(x)}° = 0°. With both blades facing the same way, the 4 cm sides coincide.`,
        `The blades match by side–angle–side. Always measure between the two known sides.`
      ]
    }),
  ],
  "right-triangle-congruence": () => [
    C("Model ladder", "Two right-angled supports are 12 cm high. The original has a hypotenuse of 13 cm and a 5 cm base. Does the new one match?", "New hypotenuse", [13,15,17], (x,i) => {
      return [`${f(x)} cm`, B([13,x],'Original','New'),
        `Compare the hypotenuses. Both heights are 12 cm.`,
        `Right triangles are congruent if their hypotenuses and one corresponding shorter side match.`,
        `The heights match. The hypotenuses differ by ${f(x)} − 13 = ${f(x-13)} cm.`,
        `${x===13?'The triangles match. The base is also 5 cm, so reuse the pattern.':'The hypotenuses differ. The supports cannot fit exactly.'}`
      ]
    }),
    C("Folding napkins", "Two right-angled napkins have a 14 cm side and the same acute angle at its end. Can they overlap exactly?", "Acute angle", [25,40,60], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The 14 cm side lies between ${f(x)}° and a right angle.`,
        `Align the right angles and the known sides. Check the adjacent acute angles.`,
        `Both measure ${f(x)}°. Each remaining angle is 90° − ${f(x)}° = ${f(90-x)}°.`,
        `Two matching angles and the side between prove congruence. Align the 14 cm sides and flip if needed.`
      ]
    }),
  ],
  "isosceles-perpendicular-bisector": () => [
    C("Hanging a sign", "Equal cords run from hook O to ends A and B of a sign. What is the angle between the cords?", "Angle at A", [35,50,65], (x,i) => {
      return [`${f(x)}°`, tri(8,4,4*tan(x*PI/180)),
        `The cords are equal sides. Angle A measures ${f(x)}°.`,
        `OA = OB makes OAB isosceles. The base angles are equal.`,
        `B also measures ${f(x)}°. At O the angle is 180° − 2 × ${f(x)}° = ${f(180-2*x)}°.`,
        `Choose a hook opening of ${f(180-2*x)}°. Larger base angles mean a smaller angle at the hook.`
      ]
    }),
    C("Placing a speaker", "Groups A and B are 10 m apart. Speaker P stands on the perpendicular to AB at M. Move M to keep P equally far from both groups.", "Length AM", [3,5,7], (x,i) => {
      return [`${f(x)} m`, S([0,0,10,0],[x,0,x,4],[0,0,x,4],[10,0,x,4]),
        `M is ${f(x)} m from A. Draw MP perpendicular to AB.`,
        `Points equally far from A and B lie on the perpendicular bisector through the midpoint.`,
        `MB = 10 − ${f(x)} = ${f(10-x)} m. Compare with AM = ${f(x)} m. The lengths are ${x===5?'equal':'different'}.`,
        `${x===5?'Use P. PM is the perpendicular bisector.':'Move M to 5 m from A and redraw the perpendicular.'}`
      ]
    }),
  ],
  "g7-collecting-classifying-data": () => [
    C("Sorting donations", "A class receives 24 books and toys altogether. What angle represents the books in a pie chart?", "Books", [6,10,16], (x,i) => {
      return [`${f(x)} books`, W(x,24),
        `The circle covers all 24 items. The shaded sector represents ${f(x)} books.`,
        `Sort the items into ${f(x)} books and 24 − ${f(x)} = ${f(24-x)} toys.`,
        `Each item gets 360° ÷ 24 = 15°. Books get ${f(x)} × 15° = ${f(x*15)}°.`,
        `Shade ${f(x*15)}° for books and ${f(360-15*x)}° for toys. Check the total is 360°.`
      ]
    }),
    C("Class T-shirts", "Of 20 votes, 6 are for white, some for green and the rest for orange. How many votes go in the orange row?", "Green votes", [4,8,11], (x,i) => {
      return [`${f(x)} votes`, B([6,x,14-x],'White','Green','Orange'),
        `The bars show 20 votes, one colour per vote.`,
        `Add the known groups, counting each vote once.`,
        `White and green get 6 + ${f(x)} = ${f(6+x)} votes. Orange gets 20 − ${f(6+x)} = ${f(14-x)}.`,
        `Record ${f(14-x)} for orange. On a pie chart this takes ${f(14-x)}/20 of the circle.`
      ]
    }),
  ],
  "line-graphs": () => [
    C("Bookstall visitors", "There are 12 visitors in the morning and 18 in the afternoon. Change the midday count. Which part of the graph rises faster?", "Midday visitors", [13,15,17], (x,i) => {
      return [`${f(x)} visitors`, P([1,12],[2,x],[3,18]),
        `Points 1, 2 and 3 show morning, midday and afternoon counts of 12, ${f(x)} and 18.`,
        `For each interval subtract the earlier count from the later one.`,
        `First increase = ${f(x)} − 12 = ${f(x-12)}. Second increase = 18 − ${f(x)} = ${f(18-x)}.`,
        `${x===15?'Both rises are equal.':x>15?'The morning to midday rise is larger.':'The midday to afternoon rise is larger.'} Use this to plan extra space.`
      ]
    }),
    C("Speaker battery", "A speaker starts at 90% charge and has 65% after an hour. Choose the level after two hours. Which hour used more charge?", "Final charge", [30,40,50], (x,i) => {
      return [`${f(x)}%`, P([0,90],[1,65],[2,x]),
        `Read hours across and percentage up. The final reading is ${f(x)}%.`,
        `Subtract each new level from the previous one to measure the drop.`,
        `First hour, 90 − 65 = 25 percentage points. Second hour, 65 − ${f(x)} = ${f(65-x)} percentage points.`,
        `${x===40?'The drops are equal.':x===30?'The second hour used more.':'The first hour used more.'} The speaker has ${f(x)}% left.`
      ]
    }),
  ],
  "proportions": () => [
    C("Mixing lemonade", "Mix lemon juice and water in the ratio 1 : 4. If the volumes add together, how much of each do you need?", "Total", [250,500,750], (x,i) => {
      const y=x/5
      return [`${f(x)} ml`, B([x/5,4*x/5],'Juice','Water'),
        `Split ${f(x)} ml into 1 part juice and 4 parts water.`,
        `There are 1 + 4 = 5 equal parts. Let each hold a ml.`,
        `One part is a = ${f(x)} ÷ 5 = ${f(y)} ml. Water takes 4 × ${f(y)} = ${f(4*y)} ml.`,
        `Measure ${f(y)} ml of juice and ${f(4*y)} ml of water. Check the total is ${f(x)} ml.`
      ]
    }),
    C("Model bicycle wheels", "For every 3 turns of the front wheel, the rear wheel turns 4 times. How many turns does the rear wheel make at this fixed ratio?", "Front wheel", [6,9,15], (x,i) => {
      const y=x/3*4
      return [`${f(x)} turns`, B([x,y],'Front','Rear'),
        `Both bars count turns over the same distance.`,
        `The ratio is 3 : 4. Compare the front count with 3 turns.`,
        `The scale factor is ${f(x)} ÷ 3 = ${f(x/3)}. Multiply the rear count by it to get 4 × ${f(x/3)} = ${f(y)} turns.`,
        `Record ${f(y)} rear turns. Cross-check ${f(x)} × 4 = ${f(y)} × 3 = ${f(4*x)}.`
      ]
    }),
  ],
  "direct-proportion": () => [
    C("Festival flags", "Each set of flags needs 1.5 m of string with no extra allowance. How much should you buy?", "Sets", [3,6,8], (x,i) => {
      return [`Sets: ${f(x)}`, P([0,0],[x,1.5*x]),
        `The line rises steadily from 0 sets to ${f(x)}.`,
        `A fixed 1.5 m per set makes length directly proportional to the number of sets.`,
        `Multiply 1.5 × ${f(x)} = ${f(1.5*x)} m.`,
        `Buy ${f(1.5*x)} m. Dividing by ${f(x)} gives 1.5 m per set.`
      ]
    }),
    C("Sorting books", "One pupil sorts a batch in 24 minutes. How long will equally fast pupils take if they share the work equally?", "Pupils", [2,3,6], (x,i) => {
      const y=24/x
      return [`Pupils: ${f(x)}`, B([24,y],'Alone','Group'),
        `Compare the time working alone with the time for a group of ${f(x)}.`,
        `The work is fixed. Pupils and minutes are inversely proportional, so their product stays 24.`,
        `Group time = 24 ÷ ${f(x)} = ${f(y)} minutes.`,
        `Allow ${f(y)} minutes for a group of ${f(x)}. Check ${f(x)} × ${f(y)} = 24.`
      ]
    }),
  ],
  "algebraic-expressions": () => [
    C("Roping off a court", "A rectangular court is x metres wide and 3 m longer than it is wide. Find an expression for the rope needed around it.", "Width", [4,6,9], (x,i) => {
      return [`${f(x)} m`, R(x+3,x),
        `The court is ${f(x)} m wide and ${f(x+3)} m long.`,
        `Opposite sides match. Double the sum of length and width.`,
        `Simplify 2(x + 3 + x) = 4x + 6. At x = ${f(x)} this gives 4 × ${f(x)} + 6 = ${f(4*x+6)} m.`,
        `Allow ${f(4*x+6)} m if the ends just touch. Check by adding the four sides.`
      ]
    }),
    C("Biscuit trays", "Each square tray has x rows of x biscuits. How many biscuits fill two trays with 3 extra for tasting?", "Rows", [3,5,7], (x,i) => {
      return [`${f(x)} rows`, G(x,x,x*x),
        `Each of two trays has ${f(x)} rows and ${f(x)} columns.`,
        `One tray holds x × x = x². Double this before adding the tasters.`,
        `Use 2x² + 3. At x = ${f(x)}, calculate 2 × ${f(x)}² + 3 = ${f(2*x*x+3)}.`,
        `Bake ${f(2*x*x+3)} biscuits. Put ${f(x*x)} on each tray and keep 3 aside.`
      ]
    }),
  ],
  "g7-add-subtract-polynomials": () => [
    C("Two flower gardens", "One garden has 2x + 5 flowers and another has 3x − 1. How many tags do you need at one per flower?", "Value of x", [2,4,7], (x,i) => {
      return [`x = ${f(x)}`, B([2*x+5,3*x-1],'Garden 1','Garden 2'),
        `The bars show flower counts at x = ${f(x)}.`,
        `Collect like terms. Add the x terms and then the constants.`,
        `(2x + 5) + (3x − 1) = 5x + 4. Substitute to get 5 × ${f(x)} + 4 = ${f(5*x+4)}.`,
        `Take ${f(5*x+4)} tags. Check the gardens total ${f(2*x+5)} + ${f(3*x-1)} = ${f(5*x+4)} flowers.`
      ]
    }),
    C("Leaving a walkway", "A floor measures x m by x + 4 m. A walkway takes 2x m². What area needs carpet?", "Value of x", [3,5,8], (x,i) => {
      return [`${f(x)} m`, B([x*(x+4),2*x],'Floor','Path'),
        `The bars show the floor and walkway areas in m².`,
        `Multiply length by width then subtract the walkway.`,
        `Simplify x(x + 4) − 2x = x² + 4x − 2x = x² + 2x. At x = ${f(x)}, this gives ${f(x*x)} + ${f(2*x)} = ${f(x*x+2*x)} m².`,
        `Carpet ${f(x*x+2*x)} m². Add the ${f(2*x)} m² walkway to recover ${f(x*(x+4))} m².`
      ]
    }),
  ],
  "dividing-polynomials": () => [
    C("Vegetable beds", "A garden has 4x² + 8x plants shared equally among x beds. How many plants go in each?", "Beds", [2,3,5], (x,i) => {
      return [`${f(x)} beds`, F(4*x*x+8*x,'÷ '+x,4*x+8),
        `Read from total plants to beds and then plants per bed.`,
        `Since x is positive, divide each term by x.`,
        `(4x² + 8x) ÷ x = 4x + 8. At x = ${f(x)}, each bed gets 4 × ${f(x)} + 8 = ${f(4*x+8)} plants.`,
        `Plant ${f(4*x+8)} per bed. Check ${f(x)} × ${f(4*x+8)} = ${f(4*x*x+8*x)} plants.`
      ]
    }),
    C("Rows of seats", "A theatre has x² + 5x + 6 seats with x + 2 per row. How many rows are there?", "Value of x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, G(x+2,x+3,(x+2)*(x+3)),
        `Each row has ${f(x+2)} squares. Each square is a seat.`,
        `Divide x² by x to get x. Subtract x(x + 2) from the total to leave 3x + 6.`,
        `Since 3x + 6 = 3(x + 2), the quotient is x + 3. At x = ${f(x)}, that gives ${f(x)} + 3 = ${f(x+3)} rows.`,
        `Arrange ${f(x+3)} rows of ${f(x+2)} seats. Check ${f(x+3)} × ${f(x+2)} = ${f((x+2)*(x+3))} seats.`
      ]
    }),
  ],
  "intro-to-events": () => [
    C("A marble jar", "Choose a green marble count from 0 to 8. The rest are orange. If you draw one without looking, is getting green certain, impossible or uncertain?", "Green marbles", [0,3,8], (x,i) => {
      return [`Green: ${f(x)}`, D(x,8-x,'ball'),
        `The jar holds ${f(x)} green and ${f(8-x)} orange marbles.`,
        `Consider both favourable and unfavourable outcomes.`,
        `Of 8 marbles, ${f(x)} are green and 8 − ${f(x)} = ${f(8-x)} are orange.`,
        `${x===0?'There are 0 green marbles, so green is impossible.':x===8?'All are green, so green is certain.':'Either colour can come out. Getting green is uncertain.'}`
      ]
    }),
    C("Number challenge", "A machine picks an integer from 1 to 6. You win if it beats your target. Are you sure to win?", "Target", [0,4,6], (x,i) => {
      return [`Target: ${f(x)}`, D(6-x,x),
        `Each dot is a possible result. The ${f(6-x)} green dots are wins.`,
        `List 1, 2, 3, 4, 5, 6. Cross out numbers at or below the target.`,
        `A target of ${f(x)} rules out ${f(x)} results, leaving 6 − ${f(x)} = ${f(6-x)} winning numbers.`,
        `${x===0?'Every number is positive, so winning is certain.':x===6?'The highest is 6, so winning is impossible.':'Only 5 and 6 win, so victory is uncertain.'}`
      ]
    }),
  ],
  "intro-to-probability": () => [
    C("Treasure chest", "Only one of several identical-looking keys opens the chest. Choose one at random. What is your chance of success?", "Keys", [3,5,10], (x,i) => {
      return [`${f(x)} keys`, W(1,x),
        `The coloured sector is the right key among ${f(x)} equally likely choices.`,
        `Count all possible keys and those that work.`,
        `There is 1 success among ${f(x)} outcomes. The probability is 1/${f(x)}.`,
        `Record 1/${f(x)}. Adding wrong keys reduces your chance.`
      ]
    }),
    C("Cinema seats", "A teacher shuffles 20 tickets, one per seat. What is your chance of drawing a front-row seat?", "Front-row seats", [4,6,10], (x,i) => {
      return [`${f(x)} seats`, U(x,20),
        `Each square is a ticket. The ${f(x)} shaded squares represent the front row.`,
        `All tickets are equally likely. Divide front-row tickets by total tickets.`,
        `The probability is ${f(x)}/20 = ${f(x/20)}, or ${f(5*x)}%.`,
        `The chance is ${f(5*x)}%. With ${f(20-x)} tickets for other rows, the front row is not guaranteed.`
      ]
    }),
  ],
  "angles-and-opposite-sides": () => [
    C("Walking to the lake", "From hut A a 6 m path AH meets a straight bank at right angles. Jetty B is further along the bank. Is AH or AB shorter?", "Distance HB", [2,5,9], (x,i) => {
      return [`${f(x)} m`, T(x,6),
        `AH is 6 m tall, HB is ${f(x)} m across and AB is sloping.`,
        `The shortest route from a point to a straight line is perpendicular to it.`,
        `HB = ${f(x)} m is greater than 0, so B differs from H. AB lies opposite the 90° angle at H and is longest.`,
        `Walk 6 m along AH to reach the bank. Going straight to B takes more than 6 m.`
      ]
    }),
    C("Edging a sail", "A triangular sail ABC has angle A of 60°. Change B. Which side needs the longest edging?", "Angle B", [40,60,85], (x,i) => {
      return [`${f(x)}°`, B([60,x,120-x],'Angle A','Angle B','Angle C'),
        `The bars show the three angles, with B = ${f(x)}°.`,
        `The longest side faces the largest angle. Find C to compare all three.`,
        `C = 180° − 60° − ${f(x)}° = ${f(120-x)}°. The largest angle is ${f(max(x,120-x))}°.`,
        `${x===60?'Three equal angles mean three equal strips.':x<60?'C is largest. Use the longest strip on AB.':'B is largest. Use the longest strip on AC.'}`
      ]
    }),
  ],
  "triangle-inequality": () => [
    C("Island bridges", "Three straight bridges link three model islands in pairs. Two measure 7 cm and 10 cm. Can the third complete a triangle?", "Third bridge", [3,8,18], (x,i) => {
      return [`${f(x)} cm`, B([7,10,x],'Bridge A','Bridge B','Bridge C'),
        `Compare the three bridge lengths in cm.`,
        `The third length must exceed the difference and be less than the sum of the other two.`,
        `The limits are 10 − 7 = 3 and 10 + 7 = 17. Test ${f(x)} cm.`,
        `${x===8?'3 < 8 < 17, so a triangle works.':x===3?'3 cm equals the difference. The islands line up. Try a longer bridge.':'18 cm exceeds 17 cm. Choose a length strictly between 3 and 17 cm.'}`
      ]
    }),
    C("Rope around three posts", "Posts A and B stand 12 m apart. Stretch a rope in two equal sections via C off line AB. Is it long enough?", "Rope length", [10,12,16], (x,i) => {
      return [`${f(x)} m`, B([x/2,x/2,12],'AC','CB','AB'),
        `Each sloping section measures ${f(x/2)} m. The base is 12 m.`,
        `The posts form a triangle. AC + CB must exceed AB.`,
        `Split ${f(x)} m into two lengths of ${f(x/2)} m. Compare their total of ${f(x)} m with 12 m.`,
        `${x>12?'It works because 8 + 8 > 12.':x===12?'The rope only reaches directly from A to B. It cannot bend around C.':'The rope cannot even reach B. Use more than 12 m.'}`
      ]
    }),
  ],
  "medians-angle-bisectors": () => [
    C("Lawn sprinkler", "A sprinkler sits where the angle bisectors of a triangular lawn meet. Will a spray radius of 3 m reach all three edges?", "Distance to first edge", [2,3,4], (x,i) => {
      return [`${f(x)} m`, B([x,3],'To edge','Radius'),
        `Compare perpendicular distance and the 3 m radius.`,
        `The angle bisectors meet equally far from all sides. Measure one distance.`,
        `Each edge is ${f(x)} m away. The margin is 3 − ${f(x)} = ${f(3-x)} m.`,
        `${x===3?'The spray just touches all three edges.':x<3?'Water reaches past each edge. Reduce the radius to avoid overspray.':'The spray falls short. Add 1 m to the radius to touch each edge.'}`
      ]
    }),
    C("A logo median", "The medians of a triangular logo meet at G. Choose AG from vertex A. How long is median AM?", "Length AG", [4,8,14], (x,i) => {
      return [`${f(x)} cm`, L(0,x,0,x*1.5),
        `The scale runs from A to M. The arrow ends at G, ${f(x)} cm from A.`,
        `The centroid G divides the median in the ratio AG : GM = 2 : 1.`,
        `GM = ${f(x)} ÷ 2 = ${f(x/2)} cm. So AM = ${f(x)} + ${f(x/2)} = ${f(1.5*x)} cm.`,
        `Draw AM at ${f(1.5*x)} cm. G lies ${f(x/2)} cm from M, half of AG.`
      ]
    }),
  ],
  "perpendicular-bisectors-altitudes": () => [
    C("Triangular court plan", "Two altitudes meet at H. Measure where the line from the remaining vertex through H meets the opposite side. Is the plan consistent?", "Measured angle", [80,90,95], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The plan of the acute triangle shows ${f(x)}° at that crossing.`,
        `The altitudes meet at the orthocentre. The third must also be perpendicular to its opposite side.`,
        `The difference is ${f(abs(90-x))}° when comparing ${f(x)}° with 90°.`,
        `${x===90?'The angle fits. Check the first two altitudes with a set square.':'This is not a right angle. Check H before drawing the third altitude.'}`
      ]
    }),
    C("Playground circle", "A, B and C are not in a straight line. The perpendicular bisectors of AB and BC meet at O. How much rope joins O directly to all three points?", "Length OA", [2,4,5], (x,i) => {
      return [`${f(x)} m`, O(x),
        `A lies on a circle centred at O with radius ${f(x)} m. Consider B and C.`,
        `O lies on the bisector of AB so OA = OB. Likewise OB = OC.`,
        `Each rope is ${f(x)} m. Together they measure 3 × ${f(x)} = ${f(3*x)} m.`,
        `Allow ${f(3*x)} m before knots. Check O if the ends do not reach the same circle.`
      ]
    }),
  ],
  "g7-cuboids-and-cubes": () => [
    C("Lining a drawer", "A rectangular drawer is 24 cm wide and 8 cm high. How much paper covers the base and both long sides, ignoring overlaps?", "Length", [30,36,42], (x,i) => {
      return [`${f(x)} cm`, H(x,24,8),
        `The base measures ${f(x)} cm × 24 cm. Leave the short ends of this 8 cm high drawer bare.`,
        `Calculate the base and two equal long sides separately.`,
        `Base = ${f(x)} × 24 = ${f(24*x)} cm². Long sides = 2 × ${f(x)} × 8 = ${f(16*x)} cm².`,
        `Cut ${f(40*x)} cm² of paper into a base and two pieces measuring ${f(x)} cm × 8 cm.`
      ]
    }),
    C("A clay prism", "A right prism has a right-angled triangular end with perpendicular sides of 3 cm and 4 cm. How much clay does it need?", "Length", [5,8,12], (x,i) => {
      return [`${f(x)} cm`, F('3 × 4 ÷ 2',x+' cm',6*x+' cm³'),
        `Follow the diagram from end area through length ${f(x)} cm to volume.`,
        `Halve the product of the perpendicular sides. End area = 3 × 4 ÷ 2 = 6 cm².`,
        `Multiply by the distance between ends. Volume = 6 × ${f(x)} = ${f(6*x)} cm³.`,
        `Use ${f(6*x)} cm³ of clay. Every extra 1 cm needs 6 cm³ more because the cross-section stays constant.`
      ]
    }),
  ],
}
