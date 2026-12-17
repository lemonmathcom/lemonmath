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
  "monomials": () => [
    C("Wall tiles", "A tile measures 3x cm by 2x cm. How does its area depend on x?", "Value of x", [2,3,5], (x,i) => {
      return [`x = ${f(x)}`, R(3*x,2*x),
        `The sides measure ${f(3*x)} cm and ${f(2*x)} cm.`,
        `Multiply length by width. Multiply the numbers and variables separately.`,
        `(3x)(2x) = 6x². At x = ${f(x)} we get 6 × ${f(x)}² = ${f(6*x*x)} cm².`,
        `Each covers ${f(6*x*x)} cm². Check using ${f(3*x)} × ${f(2*x)}.`
      ]
    }),
    C("Toy wheels", "A shop packs x boxes of 2x cars. Each car needs 4 wheels. How many wheels should the shop order?", "Boxes", [2,3,4], (x,i) => {
      return [`${f(x)} boxes`, F(x+' boxes',2*x*x+' cars',8*x*x+' wheels'),
        `Start with ${f(x)} boxes, count the cars, then count wheels.`,
        `Each box holds 2x cars, giving x × 2x = 2x² cars.`,
        `Wheels = 4 × 2x² = 8x². Substitute to get 8 × ${f(x)}² = ${f(8*x*x)} wheels.`,
        `Order ${f(8*x*x)} wheels. Divide by 4 to recover ${f(2*x*x)} cars.`
      ]
    }),
  ],
  "polynomials-several-variables": () => [
    C("Combining seeds", "Bag A holds 2x + y grams and B holds x + 3y grams. Find their total when y = 5.", "Value of x", [3,6,9], (x,i) => {
      return [`x = ${f(x)}`, B([2*x+5,x+15],'Bag A','Bag B'),
        `The bars give masses in grams at x = ${f(x)}.`,
        `Collect like terms by adding their coefficients.`,
        `(2x + y) + (x + 3y) = 3x + 4y. With y = 5 this gives 3 × ${f(x)} + 20 = ${f(3*x+20)} g.`,
        `Record ${f(3*x+20)} g. Check by adding ${f(2*x+5)} + ${f(x+15)}.`
      ]
    }),
    C("Wood left over", "Cut 2xy + x cm² from a board of area 5xy + 2x cm². How much remains when y = 4?", "Value of x", [4,7,10], (x,i) => {
      return [`x = ${f(x)}`, B([22*x,9*x],'Start','Cut'),
        `The board covers ${f(22*x)} cm² and the cut takes ${f(9*x)} cm².`,
        `Subtract both terms inside the brackets.`,
        `5xy + 2x − (2xy + x) = 3xy + x. Substitute to get 3 × ${f(x)} × 4 + ${f(x)} = ${f(13*x)} cm².`,
        `Use ${f(13*x)} cm². Check ${f(13*x)} + ${f(9*x)} = ${f(22*x)} cm².`
      ]
    }),
  ],
  "g8-multiplying-polynomials": () => [
    C("Rows of trees", "A garden needs x + 2 rows of x + 3 trees. How many trees should you order?", "Value of x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, G(x+3,x+2,(x+2)*(x+3)),
        `There are ${f(x+2)} rows of ${f(x+3)} planting spaces.`,
        `Multiply each term in the first bracket by the whole second bracket.`,
        `(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6. This gives ${f(x*x)} + ${f(5*x)} + 6 = ${f((x+2)*(x+3))}.`,
        `Buy ${f((x+2)*(x+3))} trees. Check by rows using ${f(x+2)} × ${f(x+3)}.`
      ]
    }),
    C("Label strips", "Share 6x² + 4x labels equally among 2x strips. How many labels go on each?", "Value of x", [1,3,5], (x,i) => {
      return [`x = ${f(x)}`, F((6*x*x+4*x)+' labels',2*x+' strips',3*x+2+' each'),
        `Share ${f(6*x*x+4*x)} labels among ${f(2*x)} strips.`,
        `Since x is positive, divide each term by 2x.`,
        `6x² ÷ (2x) = 3x and 4x ÷ (2x) = 2. Each strip gets 3 × ${f(x)} + 2 = ${f(3*x+2)} labels.`,
        `Cut strips of ${f(3*x+2)} labels. Multiply by ${f(2*x)} strips to check the total.`
      ]
    }),
  ],
  "squares-identities": () => [
    C("Light panel", "A 30 cm square panel has an internal border x cm wide on each edge. What area lights up?", "Border width", [1,2,4], (x,i) => {
      return [`${f(x)} cm`, R(30-2*x,30-2*x),
        `The inner square loses ${f(x)} cm at each edge.`,
        `Subtract the border twice. The new side is 30 − 2x.`,
        `(30 − 2x)² = 900 − 120x + 4x². At x = ${f(x)} we get 900 − ${f(120*x)} + ${f(4*x*x)} = ${f((30-2*x)**2)} cm².`,
        `The lit area is ${f((30-2*x)**2)} cm². Check using ${f(30-2*x)} × ${f(30-2*x)}.`
      ]
    }),
    C("Counting stamps", "A sheet has 50 + x rows of 50 − x stamps. Find a quick way to count them.", "Offset x", [1,3,6], (x,i) => {
      return [`x = ${f(x)}`, B([50+x,50-x],'Rows','Per row'),
        `One factor is ${f(x)} above 50 and the other is ${f(x)} below it.`,
        `A sum times the matching difference gives a difference of squares.`,
        `(50 + x)(50 − x) = 50² − x². At x = ${f(x)}, count 2,500 − ${f(x*x)} = ${f(2500-x*x)} stamps.`,
        `Record ${f(2500-x*x)} stamps. This is ${f(x*x)} fewer than 50 rows of 50.`
      ]
    }),
  ],
  "cubes-of-sums-differences": () => [
    C("A bigger tea tin", "A cube has an internal side of 10 cm. Increase each dimension by x cm. What is its new capacity?", "Increase", [1,2,3], (x,i) => {
      return [`${f(x)} cm`, H(10+x,10+x,10+x),
        `All three dimensions are now ${f(10+x)} cm.`,
        `Cube the new side. Expand (10 + x)³ = 1,000 + 300x + 30x² + x³.`,
        `At x = ${f(x)}, the volume is 1,000 + ${f(300*x)} + ${f(30*x*x)} + ${f(x**3)} = ${f((10+x)**3)} cm³.`,
        `Record ${f((10+x)**3)} cm³. Check using ${f(10+x)} × ${f(10+x)} × ${f(10+x)}.`
      ]
    }),
    C("Combining clay", "Combine cubes of sides 6 cm and x cm without loss. Use an identity to find the total volume.", "Second side", [2,4,5], (x,i) => {
      return [`${f(x)} cm`, B([216,x**3],'First','Second'),
        `Compare volumes in cm³. The second side is ${f(x)} cm.`,
        `Each volume is a cube. Use the sum of cubes identity.`,
        `6³ + x³ = (6 + x)(36 − 6x + x²). Substitution gives ${f(6+x)} × ${f(36-6*x+x*x)} = ${f(216+x**3)} cm³.`,
        `You have ${f(216+x**3)} cm³ of clay. Check with 216 + ${f(x**3)}.`
      ]
    }),
  ],
  "factorising-polynomials": () => [
    C("Measuring canvas", "A rectangle of canvas is x + 2 m wide and covers x² + 7x + 10 m². How long is it?", "Value of x", [1,2,4], (x,i) => {
      return [`x = ${f(x)}`, R(x+5,x+2),
        `The width is ${f(x+2)} m and the area is ${f((x+2)*(x+5))} m².`,
        `Find two numbers with sum 7 and product 10. They are 2 and 5.`,
        `Factor x² + 2x + 5x + 10 = (x + 2)(x + 5). Divide by the positive width for x + 5 = ${f(x+5)} m.`,
        `Measure ${f(x+5)} m. Check ${f(x+2)} × ${f(x+5)} = ${f((x+2)*(x+5))} m².`
      ]
    }),
    C("A strip of card", "Cut a 3 cm square from the corner of an x cm square. Rearrange the rest into a strip x − 3 cm wide. How long is it?", "Original side", [5,7,10], (x,i) => {
      return [`${f(x)} cm`, B([x*x,9],'Sheet','Cut'),
        `The bars show the full and removed areas in cm².`,
        `The area left is x² − 9. Factor this difference of squares.`,
        `x² − 3² = (x − 3)(x + 3). Divide by the width ${f(x-3)} cm for x + 3 = ${f(x+3)} cm.`,
        `Make a strip ${f(x+3)} cm long by ${f(x-3)} cm wide. It uses all ${f(x*x-9)} cm².`
      ]
    }),
  ],
  "quadrilaterals": () => [
    C("Calendar corners", "A convex four-sided calendar has corners of 80° and 95°. Choose a third angle. What is the last one?", "Third angle", [70,90,115], (x,i) => {
      return [`${f(x)}°`, B([80,95,x,185-x],'A','B','C','D'),
        `The first three bars are known angles. Check the last one.`,
        `A diagonal makes two triangles. Their angles total 2 × 180° = 360°.`,
        `The last angle is 360° − 80° − 95° − ${f(x)}° = ${f(185-x)}°.`,
        `Cut ${f(185-x)}°. Add all four angles to check for 360°.`
      ]
    }),
    C("A kite frame", "Two opposite angles of a four-sided frame are x degrees each. The others are both 100°. Which x gives the right total?", "Angle x", [70,80,90], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Use ${f(x)}° at opposite corners.`,
        `A quadrilateral needs 360°. Count each angle twice.`,
        `The total is 2 × ${f(x)}° + 2 × 100° = ${f(200+2*x)}°.`,
        `${x===80?'Exactly 360°. Use this angle.':'The total is wrong. Share the remaining 160° equally to get 80° each.'}`
      ]
    }),
  ],
  "isosceles-trapeziums": () => [
    C("Skirt edging", "A skirt panel is an isosceles trapezium with bases of 30 and 50 cm. How much edging goes around it?", "Sloping side", [20,25,30], (x,i) => {
      return [`${f(x)} cm`, B([30,50,x,x],'Top','Bottom','Left','Right'),
        `The final bars show the sloping sides.`,
        `The sloping sides are equal. Add both bases and twice one side.`,
        `Perimeter = 30 + 50 + 2 × ${f(x)} = ${f(80+2*x)} cm.`,
        `Cut ${f(80+2*x)} cm before allowing for joins. Keep the side pieces equal.`
      ]
    }),
    C("Checking a sign", "A trapezium sign has unequal bases. One diagonal is 80 cm. Change the other. Is the trapezium isosceles?", "Second diagonal", [77,80,83], (x,i) => {
      return [`${f(x)} cm`, B([80,x],'Brace A','Brace B'),
        `The diagonals join opposite corners and measure 80 and ${f(x)} cm.`,
        `A trapezium with equal diagonals is isosceles.`,
        `The difference is ${f(abs(x-80))} cm between ${f(x)} cm and 80 cm.`,
        `${x===80?'The sign is isosceles. Keep the frame.':'Adjust the frame until both diagonals measure 80 cm.'}`
      ]
    }),
  ],
  "parallelograms": () => [
    C("Folding frame", "One side of a parallelogram frame is 14 cm. Choose an adjacent side. How long are the four bars together?", "Adjacent side", [6,8,12], (x,i) => {
      return [`${f(x)} cm`, quad(14,14+.6*x,.8*x,.6*x,.8*x),
        `Two horizontal bars measure 14 cm. One sloping bar measures ${f(x)} cm.`,
        `Opposite sides match. The other sloping bar is also ${f(x)} cm.`,
        `Perimeter = 2 × (14 + ${f(x)}) = ${f(28+2*x)} cm.`,
        `Allow ${f(28+2*x)} cm in total. Cut two matching pairs.`
      ]
    }),
    C("Sliding gate", "A gate section ABCD is a parallelogram. Change angle A. What are angles B and C?", "Angle A", [40,75,105], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Angle A measures ${f(x)}°.`,
        `Opposite angles match. Neighbours add to 180°.`,
        `C = ${f(x)}°. B = 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Set the opposite angle to ${f(x)}° and the next to ${f(180-x)}°. Check the adjacent sum is 180°.`
      ]
    }),
  ],
  "rectangles": () => [
    C("Building a board", "A frame is already a parallelogram. Can one angle tell you whether it is rectangular?", "Measured angle", [87,90,93], (x,i) => {
      return [`${f(x)}°`, A(x),
        `One corner measures ${f(x)}°.`,
        `One right angle in a parallelogram forces all four to be right angles.`,
        `The next angle is 180° − ${f(x)}° = ${f(180-x)}°. Compare both with 90°.`,
        `${x===90?'Both are right angles. The frame is rectangular.':'Adjust the angle to 90° before attaching the board.'}`
      ]
    }),
    C("Window braces", "A rectangular window has one diagonal brace. Add another to make an X. How long are both braces together?", "First brace", [45,55,70], (x,i) => {
      return [`${f(x)} cm`, B([x,x],'Brace A','Brace B'),
        `The first bar shows ${f(x)} cm. The second is the other diagonal.`,
        `The diagonals of a rectangle have equal lengths.`,
        `Together they measure ${f(x)} + ${f(x)} = ${f(2*x)} cm.`,
        `Buy another ${f(x)} cm for ${f(2*x)} cm altogether. They cross at their midpoints.`
      ]
    }),
  ],
  "rhombuses-and-squares": () => [
    C("Rhombus pattern", "One diagonal of a rhombus is 12 cm. Choose the other. What area does the piece cover?", "Second diagonal", [8,12,16], (x,i) => {
      return [`${f(x)} cm`, quad(6,x/2,12,0,6,-x/2),
        `The diagonals of 12 cm and ${f(x)} cm meet at their midpoints.`,
        `They cross at right angles. Four triangles together have half the area of a 12 cm by ${f(x)} cm rectangle.`,
        `Area = 12 × ${f(x)} ÷ 2 = ${f(6*x)} cm².`,
        `Allow ${f(6*x)} cm². ${x===12?'Equal diagonals make this rhombus a square.':'Unequal diagonals rule out a square.'}`
      ]
    }),
    C("A square cloth?", "A rectangular cloth has one side of 40 cm. Change the adjacent side. Is it square?", "Adjacent side", [32,40,46], (x,i) => {
      return [`${f(x)} cm`, R(40,x),
        `The cloth has four right angles and sides of 40 cm and ${f(x)} cm.`,
        `Opposite sides match. Check whether adjacent sides also match.`,
        `The difference is ${f(abs(40-x))} cm between ${f(x)} cm and 40 cm.`,
        `${x===40?'It is square. A quarter turn leaves it fitting the same space.':'The adjacent sides differ. Change the second side to 40 cm for a square.'}`
      ]
    }),
  ],
  "thales-theorem-triangle": () => [
    C("Triangular bag", "Bag ABC has BC = 36 cm and AB = 24 cm. Trim DE runs parallel to BC from D on AB to E on AC. Change AD. How long is DE?", "Length AD", [6,12,18], (x,i) => {
      return [`${f(x)} cm`, S([0,0,36,0],[0,0,0,24],[0,24,36,0],[0,24-x,1.5*x,24-x]),
        `The upright side is 24 cm. Mark D at ${f(x)} cm from A.`,
        `Parallel lines give proportional lengths, so DE/BC = AD/AB.`,
        `Substitute to get DE = 36 × ${f(x)}/24 = ${f(1.5*x)} cm.`,
        `Cut ${f(1.5*x)} cm of trim. Its ratio to the base is ${f(x)}/24, matching the mark.`
      ]
    }),
    C("Testing parallel lines", "In triangle MNP, A lies on MN and B on MP. MA = 4 cm, MN = 10 cm and MP = 15 cm. Is AB parallel to NP?", "Length MB", [5,6,8], (x,i) => {
      return [`${f(x)} cm`, S([0,0,10,0],[0,0,0,15],[10,0,0,15],[4,0,0,x]),
        `M is the right angle. B lies ${f(x)} cm from M.`,
        `The converse of the intercept theorem requires MA/MN = MB/MP.`,
        `Compare 4/10 with ${f(x)}/15 by cross multiplication. We get 4 × 15 = 60 and 10 × ${f(x)} = ${f(10*x)}.`,
        `${x===6?'The products match. AB is parallel to NP.':'Move B to 6 cm from M to make the ratios equal.'}`
      ]
    }),
  ],
  "triangle-midline": () => [
    C("Kite brace", "A brace joins the midpoints of two sides of a triangular frame. How long should it be?", "Third side", [30,44,58], (x,i) => {
      return [`${f(x)} cm`, S([0,0,x,0],[0,0,x/2,24],[x/2,24,x,0],[x/4,12,3*x/4,12]),
        `The brace spans the triangle above its ${f(x)} cm base.`,
        `The midpoint segment runs parallel to the base and is half as long.`,
        `Calculate ${f(x)} ÷ 2 = ${f(x/2)} cm.`,
        `Cut ${f(x/2)} cm. Attach at both midpoints to keep it parallel.`
      ]
    }),
    C("Garden shortcut", "Two sides of a triangular garden are 20 and 24 m. How much does walking straight between their midpoints save over going via their common vertex?", "Base", [16,22,30], (x,i) => {
      return [`${f(x)} m`, B([10+12,x/2],'Via top','Shortcut'),
        `Compare both routes for a base of ${f(x)} m.`,
        `Via the vertex, walk half of each side, giving 10 + 12 = 22 m.`,
        `The midpoint segment measures ${f(x)} ÷ 2 = ${f(x/2)} m.`,
        `Save 22 − ${f(x/2)} = ${f(22-x/2)} m each trip.`
      ]
    }),
  ],
  "angle-bisector-theorem": () => [
    C("Dividing a logo", "In triangle ABC, AB = 6 cm and AC = 9 cm. Angle bisector AD meets BC at D. Where should D go?", "Length BC", [5,10,12.5], (x,i) => {
      return [`${f(x)} cm`, L(0,.4*x,0,x),
        `Start at B, marked 0. The arrow ends at D on the ${f(x)} cm base.`,
        `The angle bisector gives BD : DC = AB : AC = 6 : 9 = 2 : 3.`,
        `BD takes 2 of 5 parts, so BD = ${f(x)} × 2/5 = ${f(.4*x)} cm.`,
        `Measure ${f(.4*x)} cm from B. The remaining ${f(.6*x)} cm to C gives 3 parts.`
      ]
    }),
    C("Garden entrance", "In triangular garden ABC, path AD bisects A and meets BC at D. AB is 15 m and BD is 10 m. How long is AC?", "Length DC", [6,8,12], (x,i) => {
      return [`${f(x)} m`, B([10,x],'BD','DC'),
        `The bisector divides BC into 10 m and ${f(x)} m.`,
        `Match AB with BD and AC with DC. Then AB/AC = BD/DC.`,
        `Substitute to get AC = 15 × ${f(x)}/10 = ${f(1.5*x)} m.`,
        `Record ${f(1.5*x)} m for AC. Check ${f(1.5*x)} × 10 = 15 × ${f(x)}.`
      ]
    }),
  ],
  "g8-collecting-classifying-data": () => [
    C("Swimming pool register", "There are 12 morning swimmers and 8 at midday. Choose the afternoon count. Each person registers once. How many wristbands are needed?", "Afternoon", [6,9,14], (x,i) => {
      return [`${f(x)} people`, B([12,8,x],'Morning','Midday','Afternoon'),
        `One bar per session. The last counts ${f(x)} swimmers.`,
        `Sessions are categories. Their frequencies count different people, so add them.`,
        `Total = 12 + 8 + ${f(x)} = ${f(20+x)} swimmers.`,
        `Prepare ${f(20+x)} wristbands. Compare with the register to spot omissions.`
      ]
    }),
    C("Ink choices", "Each of 30 pupils chooses purple or blue ink. Complete the missing blue entry.", "Purple votes", [9,15,21], (x,i) => {
      return [`${f(x)} votes`, W(x,30),
        `Shading shows ${f(x)} purple votes out of 30.`,
        `One vote each means both counts add to 30.`,
        `Blue votes = 30 − ${f(x)} = ${f(30-x)}. The blue share is ${f(30-x)}/30 = ${f((30-x)*100/30)}%.`,
        `Enter ${f(30-x)} for blue. Check both sectors fill the circle.`
      ]
    }),
  ],
  "analysing-charts": () => [
    C("Bread sales", "The bakery sells 30 loaves, then 45, then your chosen number. Do sales rise every day?", "Last day", [35,45,55], (x,i) => {
      return [`${f(x)} loaves`, P([1,30],[2,45],[3,x]),
        `Read days across and loaves up. The final count is ${f(x)}.`,
        `Check both intervals. Each new value must exceed the previous one.`,
        `First rise = 45 − 30 = 15 loaves. Last change = ${f(x)} − 45 = ${f(x-45)} loaves.`,
        `${x>45?'Both changes are positive. Sales rise every day.':x===45?'The last section is flat. Sales only rose on day two.':'The last section falls. Sales end above day one but do not rise every day.'}`
      ]
    }),
    C("Visitor chart", "Bars start at zero and rise 8 and 5 scale intervals. How many more visitors does the taller bar represent?", "Visitors per interval", [2,5,10], (x,i) => {
      return [`${f(x)} visitors`, B([8*x,5*x],'Area A','Area B'),
        `Both bars start at 0. The chart converts each interval into ${f(x)} visitors.`,
        `The difference is 8 − 5 = 3 intervals. Multiply by the scale.`,
        `A has ${f(8*x)} visitors and B has ${f(5*x)}. Difference = ${f(8*x)} − ${f(5*x)} = ${f(3*x)}.`,
        `A has ${f(3*x)} more visitors. The 3 counts intervals, not people.`
      ]
    }),
  ],
  "intro-algebraic-fractions": () => [
    C("String per reel", "Divide 3x² + 6x metres of string into 3x equal reels. For x > 0 with 3x a whole number, what length goes on each reel?", "Value of x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, F((3*x*x+6*x)+' m',3*x+' reels',x+2+' m/reel'),
        `Divide ${f(3*x*x+6*x)} m among ${f(3*x)} reels.`,
        `The denominator 3x counts reels and cannot be zero. Factor 3x out of the numerator.`,
        `Simplify (3x² + 6x)/(3x) = x + 2. At x = ${f(x)}, get ${f(x)} + 2 = ${f(x+2)} m.`,
        `Label each reel ${f(x+2)} m. Multiply by ${f(3*x)} reels to recover ${f(3*x*x+6*x)} m.`
      ]
    }),
    C("Illustrated books", "A library has 2x illustrated books among 5x + 10 books. Simplify the fraction illustrated as the collection changes.", "Value of x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, B([2*x,5*x+10],'Illustrated','All'),
        `Compare ${f(2*x)} illustrated books with ${f(5*x+10)} books in total.`,
        `Use 2x/(5x + 10). Only cancel factors common to the whole numerator and denominator.`,
        `At x = ${f(x)} we get ${f(2*x)}/${f(5*x+10)}. Divide both by ${f([4,2,4][i])} to get ${f([1,4,3][i])}/${f([5,15,10][i])}.`,
        `Record ${f([1,4,3][i])}/${f([5,15,10][i])}. The 10 in the sum has no factor x, so cancelling x directly would fail.`
      ]
    }),
  ],
  "add-subtract-algebraic-fractions": () => [
    C("Two paint layers", "The base needs 3/x litres and the pattern needs 1/(2x) litres. How much paint do you need for positive x?", "Value of x", [2,4,5], (x,i) => {
      return [`x = ${f(x)}`, B([3/x,1/(2*x)],'Base','Pattern'),
        `The bars show litres for each layer at x = ${f(x)}.`,
        `Use denominator 2x. Rewrite 3/x as 6/(2x).`,
        `Total = (6 + 1)/(2x) = 7/(2x). At x = ${f(x)} this is 7/${f(2*x)} = ${f(7/(2*x))} litres.`,
        `Prepare ${f(7/(2*x))} litres. Remove ${f(1/(2*x))} litres for the pattern to leave ${f(3/x)} litres for the base.`
      ]
    }),
    C("Faster deliveries", "A vehicle travels 24 km without stopping at either x or x + 4 km/h. How much time does the faster journey save?", "First speed", [4,8,12], (x,i) => {
      return [`${f(x)} km/h`, B([24/x,24/(x+4)],'Original','New'),
        `Compare times over 24 km at ${f(x)} and ${f(x+4)} km/h.`,
        `Divide distance by speed. Subtract the shorter time from the longer.`,
        `For 24/x − 24/(x + 4), use denominator x(x + 4). The numerator becomes 24(x + 4) − 24x = 96.`,
        `Save 96/(${f(x)} × ${f(x+4)}) = ${f(96/x/(x+4))} h, about ${f(5760/x/(x+4))} minutes.`
      ]
    }),
  ],
  "multiply-divide-algebraic-fractions": () => [
    C("Fabric sample", "A rectangle of fabric measures 6/x m by x/8 m. Does changing positive x change its area?", "Value of x", [2,3,6], (x,i) => {
      return [`x = ${f(x)}`, R(6/x,x/8),
        `The dimensions are ${f(6/x)} m and ${f(x/8)} m.`,
        `Multiply the numerators together and the denominators together.`,
        `(6/x) × (x/8) = 6x/(8x) = 3/4 since x > 0. Check ${f(6/x)} × ${f(x/8)} = 0.75.`,
        `The area stays 0.75 m². You can change the shape without using more fabric.`
      ]
    }),
    C("Packing pigment", "Pack 12/x kg of powder into bags holding 1/(2x) kg each. Does the count change with positive x?", "Value of x", [1,2,4], (x,i) => {
      return [`x = ${f(x)}`, B([12/x,1/(2*x)],'Batch','One bag'),
        `Compare the total mass with the smaller mass of one bag.`,
        `Divide the total by one bag's mass by multiplying by its reciprocal.`,
        `(12/x) ÷ (1/(2x)) = (12/x) × 2x = 24. At x = ${f(x)}, check ${f(12/x)} ÷ ${f(1/(2*x))} = 24.`,
        `Always use 24 bags. Both masses scale by the same factor.`
      ]
    }),
  ],
  "linear-equations-one-unknown": () => [
    C("Three rounds", "A team starts with 8 points and gains the same amount each round. After 3 rounds, what was the gain per round?", "Final score", [23,29,38], (x,i) => {
      return [`${f(x)} points`, F('8 points','3 rounds',x+' points'),
        `Start at 8. Three rounds bring the score to ${f(x)}.`,
        `Call the gain a. Then 8 + 3a = ${f(x)}.`,
        `Subtract 8 from both sides, then divide by 3. This gives a = (${f(x)} − 8) ÷ 3 = ${f((x-8)/3)}.`,
        `Record ${f((x-8)/3)} points per round. Check 8 + 3 × ${f((x-8)/3)} = ${f(x)}.`
      ]
    }),
    C("Reward points", "Each purchase earns 4 points. You have spent 12 points. Use the balance to find how many purchases you made.", "Balance", [8,16,24], (x,i) => {
      return [`${f(x)} points`, B([x,12],'Left','Spent'),
        `There are ${f(x)} points left after spending 12.`,
        `For n purchases, the balance is ${f(x)}, so 4n − 12 = ${f(x)}.`,
        `Add the spent points back to get 4n = ${f(x+12)}. Divide by 4 for n = ${f((x+12)/4)}.`,
        `You made ${f((x+12)/4)} purchases. Check ${f((x+12)/4)} × 4 − 12 = ${f(x)} points.`
      ]
    }),
  ],
  "g8-equation-word-problems": () => [
    C("Two kinds of flower", "A bouquet has 3 more daisies than twice the number of roses. How many of each are there?", "Total", [12,18,24], (x,i) => {
      const y=(x-3)/3
      return [`${f(x)} flowers`, D(y,2*y+3,'flower'),
        `Roses come first and daisies second. Together there are ${f(x)} flowers.`,
        `Let a count roses. There are 2a + 3 daisies, so a + 2a + 3 = ${f(x)}.`,
        `Collect terms and subtract 3 for 3a = ${f(x-3)}. Divide by 3 for a = ${f(y)}.`,
        `Arrange ${f(y)} roses and ${f(2*y+3)} daisies. They total ${f(x)} flowers.`
      ]
    }),
    C("Two brothers", "One brother is 6 years older. Use their combined ages to find both ages.", "Combined age", [20,24,30], (x,i) => {
      const y=(x-6)/2
      return [`${f(x)} years`, B([y,y+6],'Younger','Older'),
        `The bars total ${f(x)} years. One is 6 units taller.`,
        `Let a be the younger age. Then a + (a + 6) = ${f(x)}.`,
        `Simplify to 2a = ${f(x)} − 6 = ${f(x-6)}. Halve this for a = ${f(y)}.`,
        `Their ages are ${f(y)} and ${f(y+6)}. Check their sum is ${f(x)} and the difference is 6.`
      ]
    }),
  ],
  "intro-functions-graphs": () => [
    C("Hours to minutes", "A study app records hours. Find the point showing the same time in minutes.", "Hours", [0.5,1.5,2], (x,i) => {
      return [`${f(x)} h`, P([0,0],[x,60*x]),
        `Read hours across and minutes up. Use x = ${f(x)}.`,
        `Each input gives one output, so minutes are a function of hours.`,
        `Use 60 minutes per hour. Then y = 60x gives 60 × ${f(x)} = ${f(60*x)}.`,
        `Plot (${f(x)} h, ${f(60*x)} min). Divide ${f(60*x)} by 60 to return to hours.`
      ]
    }),
    C("Square windows", "A drawing app takes side x in dm for a square window. Is area a function of the side?", "Side", [2,3,5], (x,i) => {
      return [`${f(x)} dm`, P(...Array.from({length:x+1},(_,j)=>[j,j*j])),
        `The graph joins sample points. Read side length across and area up.`,
        `Each positive side gives exactly one area, y = x².`,
        `For a side of ${f(x)} dm, the area is ${f(x)} × ${f(x)} = ${f(x*x)} dm².`,
        `Mark (${f(x)}, ${f(x*x)}). Doubling the side quadruples the area.`
      ]
    }),
  ],
  "linear-functions-graphs": () => [
    C("Library card", "Your card starts with VND 20,000. Add VND 5,000 weekly without spending. Which point represents the balance?", "Weeks", [2,4,7], (x,i) => {
      return [`Weeks: ${f(x)}`, P([0,20],[x,20+5*x]),
        `Start at 20 thousand dong. The final point is week ${f(x)}.`,
        `In thousands of dong, add the weekly gain to the starting amount.`,
        `At x = ${f(x)}, y = 5 × ${f(x)} + 20 = ${f(5*x+20)} thousand dong.`,
        `Plot (${f(x)}, ${f(5*x+20)}). The card holds VND ${f(5*x+20)},000.`
      ]
    }),
    C("Printer roll", "A printer uses 3 m of paper per minute from a 40 m roll. How much remains and which way does the graph go?", "Time", [3,7,12], (x,i) => {
      return [`${f(x)} min`, P([0,40],[x,40-3*x]),
        `The line starts at 40 m and ends at ${f(x)} minutes.`,
        `Losing 3 m per minute makes the coefficient of x negative.`,
        `After ${f(x)} min the roll holds 40 − 3 × ${f(x)} = ${f(40-3*x)} m.`,
        `Record ${f(40-3*x)} m. The graph slopes down as paper is used.`
      ]
    }),
  ],
  "gradient-of-a-line": () => [
    C("Race track gradient", "A straight track rises over a horizontal distance of 10 m. What is its gradient?", "Rise", [1,2,4], (x,i) => {
      return [`${f(x)} m`, P([0,0],[10,x]),
        `The line goes 10 m right and ${f(x)} m up.`,
        `Divide vertical change by horizontal change.`,
        `Gradient = (${f(x)} − 0)/(10 − 0) = ${f(x/10)}.`,
        `Each metre across adds ${f(x/10)} m of height. A larger gradient means a steeper track.`
      ]
    }),
    C("Cooling room", "Temperature falls in a straight line from 30 °C to your chosen level over 5 hours. What does the gradient mean?", "Final temperature", [20,24,28], (x,i) => {
      return [`${f(x)} °C`, P([0,30],[5,x]),
        `Over 5 hours the reading goes from 30 °C to ${f(x)} °C.`,
        `Use final minus initial for both temperature and time.`,
        `Gradient = (${f(x)} − 30)/(5 − 0) = ${f((x-30)/5)}.`,
        `The negative sign means cooling by ${f((30-x)/5)} °C per hour, or ${f(30-x)} °C over 5 hours.`
      ]
    }),
  ],
  "possible-favourable-outcomes": () => [
    C("Book prize draw", "A box holds 16 matching tickets for books or pens. Pick one at random. What is the probability of a book?", "Book tickets", [2,6,12], (x,i) => {
      return [`${f(x)} tickets`, D(x,16-x,'book'),
        `Each symbol is a ticket. The ${f(x)} green ones win books.`,
        `Divide book tickets by all equally likely tickets.`,
        `Probability = ${f(x)}/16 = ${f(x/16)}, or ${f(x/16*100)}%.`,
        `There is a ${f(x/16*100)}% chance of a book. The other ${f(16-x)} tickets win pens.`
      ]
    }),
    C("Seats by the door", "Each number from 1 to n appears once. Draw one at random. An even number wins a seat by the door. What are your chances?", "Tickets n", [5,8,11], (x,i) => {
      return [`${f(x)} tickets`, D(floor(x/2),ceil(x/2)),
        `Of ${f(x)} tickets, even numbers are green and odd numbers orange.`,
        `Pair each odd number with the next even number.`,
        `There are ${f(floor(x/2))} complete pairs and therefore ${f(floor(x/2))} even numbers out of ${f(x)}.`,
        `Your chance is ${f(floor(x/2))}/${f(x)}. Any unpaired final number is odd.`
      ]
    }),
  ],
  "experimental-theoretical-probability": () => [
    C("Bead colours", "A bag holds 3 green and 7 yellow beads. Draw randomly 40 times, replacing and mixing each time. How far is the green rate from theory?", "Green draws", [8,12,15], (x,i) => {
      return [`${f(x)} draws`, B([30,2.5*x],'Theory','Observed'),
        `The first bar shows 30%. The next uses ${f(x)} green draws.`,
        `Theory gives 3/10 = 30%. Divide observed green draws by 40.`,
        `Observed rate = ${f(x)}/40 = ${f(2.5*x)}%. It differs from 30% by ${f(abs(2.5*x-30))} percentage points.`,
        `Record the trial count too. A fair sample of 40 can still differ from theory.`
      ]
    }),
    C("Prize spinner", "One of 4 equally likely sectors wins. Use the results of 80 spins to estimate wins over the next 40.", "Wins so far", [16,20,24], (x,i) => {
      return [`${f(x)} wins`, B([x/80*40,10],'Estimate','Theory'),
        `Compare the sample forecast with the theoretical 10 wins in 40 spins.`,
        `Compare the observed probability ${f(x)}/80 with the theoretical 1/4.`,
        `Estimate 40 × ${f(x)}/80 = ${f(x/2)} wins.`,
        `Expect about ${f(x/2)} wins from this sample. Allow spare prizes because results can vary.`
      ]
    }),
  ],
  "similar-triangles": () => [
    C("Enlarging a sign", "Two triangular signs are similar. The smaller has base 20 cm and height 12 cm. Find the larger height.", "Larger base", [30,40,50], (x,i) => {
      return [`${f(x)} cm`, tri(x,x/2,.6*x),
        `The new base is ${f(x)} cm. The shape stays the same.`,
        `Corresponding bases and heights scale by the same factor.`,
        `Scale factor = ${f(x)}/20 = ${f(x/20)}. New height = 12 × ${f(x/20)} = ${f(.6*x)} cm.`,
        `Measure ${f(.6*x)} cm perpendicular to the base. Height divided by base stays 12/20.`
      ]
    }),
    C("Model track", "A triangular track has perimeter 360 m. On a similar model, 1 m represents n real metres. How much string outlines the model?", "Real metres n", [30,45,60], (x,i) => {
      return [`${f(x)} m`, B([360/x,360/(x*2)],'Perimeter','Half'),
        `Compare one model lap with half a lap for scale 1 to ${f(x)}.`,
        `Divide every side by ${f(x)}. The perimeter is also divided by ${f(x)}.`,
        `Model perimeter = 360 ÷ ${f(x)} = ${f(360/x)} m.`,
        `Use ${f(360/x)} m of string. Multiplying by ${f(x)} should give 360 m.`
      ]
    }),
  ],
  "triangle-similarity-conditions": () => [
    C("Folding a cloth", "A triangular pattern has angles of 50° and 60°. A new cloth has 50° and your chosen angle below 70°. Are they similar?", "New angle", [45,60,65], (x,i) => {
      return [`${f(x)}°`, A(x),
        `The new angles are 50° and ${f(x)}°.`,
        `Two pairs of equal angles prove similarity. Compare the angle sets.`,
        `The pattern ends with 180° − 50° − 60° = 70°. The cloth ends with 180° − 50° − ${f(x)}° = ${f(130-x)}°.`,
        `${x===60?'The angles match. Enlarge the pattern without changing shape.':'The angles differ. Resizing cannot make the triangles similar.'}`
      ]
    }),
    C("Matching model frames", "Bars of 4 and 6 cm meet at 50°. On another triangle the corresponding bars are 8 cm and your chosen length, also meeting at 50°. Are the frames similar?", "Second bar", [10,12,14], (x,i) => {
      return [`${f(x)} cm`, B([8/4,x/6],'First','Second'),
        `Compare the two ratios for sides around the same 50° angle.`,
        `For side–angle–side similarity, both ratios must match.`,
        `The first ratio is 8/4 = 2. For the same ratio the other bar must be 6 × 2 = 12 cm.`,
        `${x===12?'A 12 cm bar doubles the original dimensions correctly.':'The '+x+' cm bar fails. Try 12 cm.'}`
      ]
    }),
  ],
  "pythagoras-theorem": () => [
    C("A flag rope", "Two anchors at equal heights stand at opposite corners of a rectangular court 12 m wide. How long is a straight connecting rope?", "Court length", [16,35,9], (x,i) => {
      return [`${f(x)} m`, T(x,12),
        `The perpendicular sides measure ${f(x)} m and 12 m. Find the diagonal.`,
        `Add the squares of the two perpendicular sides, then take the square root.`,
        `Rope length = √(${f(x)}² + 12²) = √${f(x*x+144)} = ${f(hypot(x,12))} m.`,
        `Allow at least ${f(hypot(x,12))} m plus extra for any knots.`
      ]
    }),
    C("Checking a court corner", "Mark A and B at distances 9 m and 12 m from O along two edges. Does AB show a right angle at O?", "Distance AB", [14,15,16], (x,i) => {
      return [`${f(x)} m`, B([225,x*x],'OA² + OB²','AB²'),
        `Compare the sum of the two squares with the square of AB.`,
        `By the converse of Pythagoras, equality means a right angle at O.`,
        `Compare 9² + 12² = 225 with ${f(x)}² = ${f(x*x)}.`,
        `${x===15?'The squares match, so the corner is square.':'Keep OA and OB fixed. Adjust until AB is 15 m.'}`
      ]
    }),
  ],
  "right-triangle-similarity": () => [
    C("Puppet shadows", "A 12 cm puppet stands 20 cm from a point light along a horizontal line through its feet. Puppet and screen are vertical. How tall is the shadow?", "Light to screen", [40,60,90], (x,i) => {
      return [`${f(x)} cm`, S([0,0,x,0],[20,0,20,12],[x,0,x,.6*x],[0,0,x,.6*x]),
        `A ray through the head reaches the screen ${f(x)} cm away.`,
        `The right triangles share the angle at the light, so they are similar.`,
        `Shadow height divided by 12 equals ${f(x)}/20. Height = 12 × ${f(x)} ÷ 20 = ${f(.6*x)} cm.`,
        `Allow at least ${f(.6*x)} cm of screen height. Moving the screen further away enlarges the shadow.`
      ]
    }),
    C("A model bridge slope", "A right triangle has a run of 8 cm and a rise of 6 cm. A larger model runs 24 cm. Choose a rise that keeps the same slope.", "Rise", [15,18,21], (x,i) => {
      return [`${f(x)} cm`, T(24,x),
        `The larger right triangle measures 24 cm across and ${f(x)} cm up.`,
        `Similar right triangles have proportional corresponding legs.`,
        `Run scales by 24 ÷ 8 = 3. Rise must be 6 × 3 = 18 cm.`,
        `${x===18?'18 cm preserves the slope.':'Change the rise from '+x+' cm to 18 cm.'}`
      ]
    }),
  ],
  "similar-shapes": () => [
    C("Enlarging a flower", "A printed flower covers 6 cm². Scale every length equally. What is its new area?", "Scale factor", [2,3,4], (x,i) => {
      return [`× ${f(x)}`, B([6,6*x*x],'Before','After'),
        `Compare areas before and after scaling lengths by ${f(x)}.`,
        `Imagine small squares. Both width and height grow, so square the scale factor.`,
        `New area = 6 × ${f(x)}² = ${f(6*x*x)} cm².`,
        `Allow ${f(6*x*x)} cm² of ink coverage. Multiplying by ${f(x)} just once scales one dimension.`
      ]
    }),
    C("A smaller pitch plan", "A rectangular pitch outline measures 90 cm in total. Reduce the drawing to the chosen percentage. How long is the new outline?", "Percentage retained", [40,60,80], (x,i) => {
      return [`${f(x)}%`, B([90,.9*x],'Original','Copy'),
        `Each side keeps ${f(x)}% of its original length.`,
        `Since all sides scale equally, their sum scales the same way.`,
        `Scale factor = ${f(x)}/100 = ${f(x/100)}. Outline = 90 × ${f(x/100)} = ${f(.9*x)} cm.`,
        `Allow ${f(.9*x)} cm of edging. Divide by ${f(x/100)} to get 90 cm again.`
      ]
    }),
  ],
  "regular-triangular-pyramids": () => [
    C("Display pyramid", "A regular square pyramid has base side 9 cm. How does its volume change with perpendicular height?", "Height", [4,6,10], (x,i) => {
      return [`${f(x)} cm`, F('81 cm²',x+' cm',27*x+' cm³'),
        `Start from base area 81 cm² and height ${f(x)} cm.`,
        `The base covers 9² = 81 cm². A pyramid fills one third of the matching prism.`,
        `Volume = 81 × ${f(x)} ÷ 3 = ${f(27*x)} cm³.`,
        `Use ${f(27*x)} cm³ for a solid model. Measure the perpendicular height rather than a sloping edge.`
      ]
    }),
    C("Wrapping a pyramid", "A regular triangular pyramid has base edges of 8 cm. Choose the height down each side face from apex to edge midpoint. How much paper covers the three side faces?", "Face height", [5,7,9], (x,i) => {
      return [`${f(x)} cm`, tri(8,4,x),
        `One of three matching triangular faces has height ${f(x)} cm.`,
        `For one triangle, halve the product of base and face height.`,
        `One face takes 8 × ${f(x)} ÷ 2 = ${f(4*x)} cm². Three take 3 × ${f(4*x)} = ${f(12*x)} cm².`,
        `Allow ${f(12*x)} cm² before overlaps. Leave the base uncovered.`
      ]
    }),
  ],
}
