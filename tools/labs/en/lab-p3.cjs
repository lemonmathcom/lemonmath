'use strict';
module.exports=function(index,{C,cmp,compare,asDigits,place,split,num,bars,calc,table}){
 const sets=[
  [3,'Seed packets','seeds','packets','plant one packet per pot','Banana plates','bananas','plates','set the table'],
  [4,'Pinwheel blades','blades','pinwheels','make festival gifts','Four-player games','players','tables','seat all the players'],
  [6,'Guitar strings','strings','guitars','fit out the class guitars','Biscuit bags','biscuits','bags','pack the biscuits'],
  [7,'Rainbow bunting','flags','strings','decorate the classroom','Beaded flowers','beads','flowers','make a necklace'],
  [8,'Clay spiders','legs','spiders','finish the clay spiders','Battery display','batteries','boxes','fill the display'],
  [9,'Trees at school','trees','rows','plant the school garden','Dance contest','dancers','teams','plan the contest']
 ];
 function product(t,q,c,vals,k,u,group,last){
  return C(t,q,c,vals,x=>{
   const a=+String(x)[0]*10**(String(x).length-1),b=x-a;
   return [`${k} × ${num(x)}`,['flow',[`${num(x)} ${u}`,`× ${k}`,`? ${u}`]],`There are ${k} ${group}${group==="batch"?"es":"s"}. Each ${group} has ${num(x)} ${u}.`,
    `For equal groups multiply ${num(x)} by ${k}. For mental maths split ${num(x)} = ${num(a)} + ${num(b)}.`,
    `Multiply each part. ${num(a)} × ${k} = ${num(a*k)} and ${num(b)} × ${k} = ${num(b*k)}.`,
    `Add the results. ${num(a*k)} + ${num(b*k)} = ${num(x*k)}. ${last(num(x*k))}`];
  });
 }
 function divide(t,q,c,vals,k,u,group,last){
  return C(t,q,c,vals,x=>{
   const r=x/k,z=10**(String(r).length-1),a=Math.floor(r/z)*z*k,b=x-a;
   return [`${num(x)} ${u}`,['flow',[`${num(x)} ${u}`,`÷ ${k}`,`? ${u}`]],`Share ${num(x)} ${u} equally between ${k} ${group}${group==="class"?"es":"s"}.`,
    `Split the total into two parts that divide exactly by ${k}. Use ${num(x)} = ${num(a)} + ${num(b)}.`,
    `Divide each part. ${num(a)} ÷ ${k} = ${num(a/k)} and ${num(b)} ÷ ${k} = ${num(b/k)}.`,
    `Each ${group} gets ${num(a/k)} + ${num(b/k)} = ${num(r)} ${u}. ${last(num(r))}`,
    `Check that ${num(r)} × ${k} = ${num(x)} ${u}, the original total.`];
  });
 }
 function round(t,q,c,vals,rank,u,note){
  const z=10**rank;
  return C(t,q,c,vals,x=>{
    const lo=Math.floor(x/z)*z,hi=lo+z,d=Math.floor((x-lo)*10/z),r=d>=5?hi:lo;
    return [`${num(x)}`,['line',lo,x,lo,hi],`The count of ${num(x)} ${u} lies between ${num(lo)} and ${num(hi)}. Round to the ${place[rank]} place.`,
    `Look at the ${place[rank-1]} place just to the right. The digit there is ${d}.`,
    `Since ${d} ${d>=5?'≥':'<'} 5, ${d>=5?'raise the rounding digit by one':'keep the rounding digit'}. Write 0 in every place to the right.`,
    `Report about ${num(r)} ${u}. ${note}`];
  });
 }
 function larger(t,q,c,a,vals,u,names,end){
  return C(t,q,c,vals,b=>[num(b),bars(a,b,...names),`${names[0]} shows ${num(a)} ${u}. ${names[1]} shows ${num(b)} ${u}.`,cmp(a,b),`${num(a)} ${compare(a,b)} ${num(b)}. ${a===b?'The numbers are equal.':'The larger number is '+num(Math.max(a,b))+'.'}`,end(b)]);
 }
 function clock(t,q,c,h,m,choices,end){
  return C(t,q,c,choices,n=>{
   const k=Math.floor((m+n)/60),minute=(m+n)%60;
   return [`${n} minutes`,['clock',h+k,minute],`Start at ${h}:${m}. The clock shows the time ${n} minutes later.`,
    `From ${h}:${m} to ${h+1} o’clock there are 60 − ${m} = ${60-m} minutes.`,
    `After the hour, add another ${n} − ${60-m} = ${minute} minutes.`,
    `${end} at ${h+1}:${String(minute).padStart(2,'0')}. Check the long hand against the minutes.`];
  });
 }
 if(index>=1&&index<=6){
  const [k,t,u,g,w,j,m,h,l]=sets[index-1];
  return [
    table(t,`When making ${g}, allow ${k} ${u} for each one. How many ${u} do you need in all to ${w}?`,`Number of ${g}`,[3,5,8],k,u,g,(n,s)=>`Get ${s} ${u} ready. Check by dividing. ${s} ÷ ${k} = ${n} ${g}, as planned.`),
    table(j,`Put ${k} ${m} in each of the ${h}. Use all the ${m} shown. How many ${h} can you fill to ${l}?`,`Number of ${m}`,[2,6,9],k,m,h,(n,s)=>`There are ${n} complete ${h} with no ${m} left over.`,true)];
 }
 switch(index){
 case 0:return [
 C('New storybooks','Our class had 28 storybooks. The picture shows the new total. How many books did we get?','New total',[35,44,57],n=>[`${n} books`,['flow',['28 books','+ ? ',`${n} books`]],`The collection grew from 28 books to ${n} books.`,`Write 28 + □ = ${n}. The square is the missing addend.`,`Subtract the known part from the total. ${n} − 28 = ${n-28}.`,`We got ${n-28} books. Check that 28 + ${n-28} = ${n}.`]),
 C('Flags for the class','Your teacher has 64 flags to give out. Look at the number left and find how many she gave away.','Left',[19,37,46],r=>[`${r} flags`,['flow',['64 flags','− ?',`${r} flags`]],`Start with 64 flags. There are ${r} left.`,`In 64 − □ = ${r}, the square is the number taken away.`,`Subtract the number left from the start. 64 − ${r} = ${64-r}.`,`She gave out ${64-r} flags. Add the ${r} left to the ${64-r} given away to get 64.`])];
 case 7:return [
 C('Cakes per box','Four boxes hold equal numbers of cakes. You know the total. How many are in each box?','Cakes',[20,28,36],s=>[`${s} cakes`, ['grid',s/4,4,s],`The 4 rows are the boxes. The ${s} coloured squares are cakes.`,`Cakes per box times 4 gives ${s}. Write □ × 4 = ${s}.`,`For a missing factor divide the product by the known factor. ${s} ÷ 4 = ${s/4}.`,`Write ${s/4} cakes per box. Check that the first row has ${s/4} squares.`]),
 C('How many seeds at first?','Share a bag of seeds equally among 5 pots. Choose the number in each pot. How many seeds were in the bag?','Per pot',[3,6,8],n=>[`${n} seeds`,['grid',n,5,n*5],`Each of the 5 rows shows ${n} seeds for one pot.`,`Write □ ÷ 5 = ${n}. The missing number is the dividend.`,`Multiply the quotient by the divisor to put the shares together. ${n} × 5 = ${5*n}.`,`Start with ${5*n} seeds. Check that ${5*n} ÷ 5 = ${n} seeds per pot.`])];
 case 8:return [
 C('Paper fan','Divide a paper circle into equal parts. Colour one part for a fan blade. What fraction of the circle is it?','Parts',[3,5,8],n=>[`${n} parts`,['pie',1,n],`Of ${n} equal parts, exactly 1 is coloured.`,'Count all the equal parts to find the bottom number.',`Write ${n} below the line. Write 1 above it because one part is coloured.`,`The blade covers 1/${n} of the circle. Put ${n} such blades together to cover it all.`]),
 C('A seed tray','A tray has 24 spaces for seeds. Share them equally. What fraction is one child’s coloured share? How many spaces is that?','Children',[2,4,6],n=>[`${n} children`,['strip',24/n,24],`We split 24 spaces into ${n} equal groups. Only one is coloured.`,`Each child gets one of ${n} equal parts, or 1/${n} of the tray.`,`Divide to count the spaces in a share. 24 ÷ ${n} = ${24/n}.`,`Look after ${24/n} spaces. With ${n} children, ${24/n} × ${n} = 24 spaces are covered.`])];
 case 9:return [
 C('A latch in the middle','The straight edge AB of a box is 20 cm long. Put a latch at M. Is M at the midpoint?','Length AM',[7,10,14],n=>[`${n} cm`,['line',0,n,0,20],`A is at 0, B at 20 and M at ${n} on AB.`,'M lies between A and B. Check whether AM and MB are equal.',`MB = 20 − ${n} = ${20-n} cm. Compare ${n} ${compare(n,20-n)} ${20-n}.`,n===10?'M is the midpoint. Keep the latch here.':`Move the latch ${Math.abs(10-n)} cm towards ${n<10?'B':'A'}. Then both sides measure 10 cm.`]),
 C('Relay changeover','Two friends run a relay along straight track AB. They swap at the midpoint M. How far does each run?','Track length',[40,70,90],n=>[`${n} m`,['line',0,n/2,0,n],`The arrow goes from A to M. The whole track AB is ${n} m.`,'M is the midpoint. AM and MB must be equal.',`Split the track in half. ${n} ÷ 2 = ${n/2} m.`,`Mark the changeover at ${n/2} m. The second runner covers ${n} − ${n/2} = ${n/2} m to reach B.`])];
 case 10:return [
 C('Draw a badge','Choose the diameter of a round badge. How many centimetres apart should the tips of your compasses be?','Diameter',[6,10,14],n=>[`${n} cm`,['circle',n/2],`The diameter through the centre is ${n} cm. Set your compasses from centre to edge.`,'The diameter is two equal radii in a straight line.',`The radius is ${n} ÷ 2 = ${n/2} cm.`,`Put the point at the centre. Open the compasses to ${n/2} cm and turn all the way round.`]),
 C('Will the pizza fit?','Choose the radius of a round pizza. The square box measures 24 cm on each side inside. Will it fit?','Radius',[9,12,14],r=>[`${r} cm`,['circle',r],`It is ${r} cm from the centre to the crust. The box is 24 cm wide.`,'Find the width through the centre. This is the diameter.',`The diameter is ${r} × 2 = ${2*r} cm. Compare ${2*r} ${compare(2*r,24)} 24.`,r<=12?r===12?'It fits exactly when centred.':'It fits with room to spare.':'The pizza is too wide. Get a larger box.'])];
case 11:return [
 C('Check a paper corner','Check a paper corner with a set square. Is it a right angle?','Paper',[65,90,125],(n,k)=>[`Sheet ${k+1}`,['angle',n],'Two rays meet at the corner.','Put the right angle of the set square on the corner. Line up one side with the bottom edge.',k===1?'The other side lines up with the other edge too.':`The paper angle is ${k?'wider':'narrower'} than a right angle. The second edges miss each other.`,k===1?'This right angle is good for drawing a frame.':'This angle is not a right angle. Try another sheet.']),
 C('Clock angles','At an exact hour, do the hands make a right angle? Look at the smaller angle between them.','Hour',[2,3,5],h=>[`${h} o’clock`,['clock',h,0],`The long hand points to 12. The short one points to ${h}. They meet at the centre.`,'Use the turn from 12 to 3 as a right angle. That is a quarter turn.',`Going clockwise from 12, the short hand is ${h===3?'right on':h<3?'before':'past'} the 3.`,h===3?'This is a right angle. Check with your set square.':`The angle is ${h<3?'smaller':'larger'} than a right angle.`])];
 case 12:return [
 C('Tea box liner','A liner has four right angles. Change its size to cover the bottom of a square box with sides of 6 cm exactly.','Other side',[4,6,9],b=>[`${b} cm`,['rect',6,b],`The sides meeting at a corner are 6 cm and ${b} cm. Opposite sides are equal.`,'The rectangle has four right angles. It needs equal sides to be a square.',`Compare ${b} ${compare(b,6)} 6. The two sides are ${b===6?'equal':'different'}.`,b===6?'This square has sides of 6 cm. It fits exactly.':b<6?'The liner leaves a gap.':'The liner is too long.']),
 C('A patchwork sail','A boat needs a sail with exactly three corners. Is your piece of cloth a triangle?','Cloth',[0,1,2],i=>[`Piece ${i+1}`,[['triangle',6,4],['rect',8,4],['rect',5,5]][i],'Check the sides and vertices around the edge.','Start at one corner. Touch each corner in turn until you get back.',i?'Four vertices and four sides make a quadrilateral.':'Three vertices and three sides make a triangle.',i?'Save this piece for the hull.':'It has three corners. Use it for the sail.'])];
 case 13:return [
 C('Build a box frame','A model cuboid is 8 cm long and 5 cm wide. Choose the height. How much wood will you need for all its edges?','Height',[3,4,6],h=>[`${h} cm`,['cube',8,5,h],`The lengths are 8 cm, 5 cm and ${h} cm.`,'Count 12 edges, including the hidden ones. In each direction there are 4 equal edges.',`Take one edge in each direction. 8 + 5 + ${h} = ${13+h} cm.`,`You need ${13+h} × 4 = ${4*(13+h)} cm of wood. Cut 4 pieces for each direction.`]),
 C('Paint a wooden cube','Some faces of a cube are painted. How many more need paint, including the bottom?','Painted',[1,3,5],n=>[`${n} faces`,['grid',3,2,n],`Lay the six faces out as separate squares. There are ${n} painted faces.`,'There are three pairs of opposite faces, so 2 × 3 = 6 faces.',`Faces left to paint equal 6 − ${n} = ${6-n}.`,`Colour the last ${6-n} white squares. Check that all 6 are coloured.`])];
 case 14:return [
 product('Milk for the teams','Three teams get equal numbers of milk cartons. How many cartons does the teacher need?','Per team',[14,18,27],3,'cartons','team',s=>`Bring ${s} cartons of milk.`),
 product('Theatre seats','The theatre has 4 rows with the same number of tickets sold per row. How many tickets did it sell?','Per row',[12,16,24],4,'tickets','row',s=>`The theatre sold ${s} tickets.`)];
 case 15:return [
 C('Extend the track','A model railway is 9 dm long. Choose how many times as long to make it. What will the new length be?','Scale factor',[2,3,5],n=>[`${n} times`,['grid',9,n,9*n],`Each row is the original length of 9 dm. There are ${n} equal rows.`,'Lay several copies of the original track end to end.',`Work out 9 × ${n} = ${9*n} dm.`,`The track will be ${9*n} dm long. You already have 9 dm, so add ${9*n-9} dm.`]),
 C('Shrink a picture','A picture is 36 cm wide. Scale it down to print on a card. How wide should the card be?','Divide width by',[2,3,4],n=>[`${n} parts`,['strip',36/n,36],`The 36 boxes each stand for 1 cm. The coloured part is one of ${n} equal shares.`,'Split the width equally and keep just one share.',`The new width is 36 ÷ ${n} = ${36/n} cm.`,`Pick a card ${36/n} cm wide. Line up ${n} cards to check the original width.`])];
 case 16:return [
 C('Steaming buns','Each tray holds up to 6 buns. What is the fewest trays you need to steam all the buns at once?','Buns',[24,26,29],n=>[`${n} buns`,['grid',6,5,n],`A row of 6 spaces is a tray. The ${n} coloured spaces are buns.`,'Fill one tray at a time. Any extra buns need another tray.',`6 × 4 = 24. That leaves ${n} − 24 = ${n-24}, a remainder less than 6.`,n===24?'The buns fit exactly on 4 trays.':`The remaining buns (${n-24}) need another tray. Take 5 trays in all.`]),
 C('Kite string','Cut a roll of string into pieces of exactly 8 dm. How many whole pieces can you cut and how much string is left?','Roll length',[32,35,39],n=>[`${n} dm`,['strip',32,n],`The strip is ${n} dm long, with 1 dm per box. The coloured boxes make complete lengths of 8 dm.`,'Find the greatest multiple of 8 that fits in the roll.',`8 × 4 = 32 but 8 × 5 = 40 exceeds ${n}. Cut 4 pieces. That leaves ${n} − 32 = ${n-32} dm.`,n===32?'You used the whole roll. Nothing is left.':`Keep the spare ${n-32} dm. It is too short for a fifth piece of 8 dm.`])];
 case 17:return [
 C('Bottles of water','There are 6 packs of 4 bottles. A teacher hands out some bottles. How many are left?','Given out',[5,9,16],n=>[`${n} bottles`,['flow',['6 packs','4 per pack',`Take ${n}`]],'Find the total first, then find how many remain.','All six packs are equal. Multiply bottles per pack by packs.',`Start with 4 × 6 = 24 bottles. Now there are 24 − ${n} = ${24-n} bottles.`,`Store ${24-n} bottles. Check that ${24-n} + ${n} = 24 bottles.`]),
 C('Library helpers','There are 12 helpers in the morning and a different group later. Tomorrow they will form 4 equal teams. How many in each?','Afternoon group',[8,12,16],n=>[`${n} helpers`,bars(12,n,'Morning','Afternoon'),`The morning has 12 helpers. Another ${n} help later.`,'Nobody is counted twice. Add both groups before splitting into teams.',`There are 12 + ${n} = ${n+12} helpers. Divide ${n+12} ÷ 4 = ${(n+12)/4} per team.`,`Put ${(n+12)/4} names on each list. The four lists cover all ${n+12} helpers.`])];
 case 18:return [
 C('Button width','The left edge of a button is at 2 mm on a ruler. Choose a mark for its right edge. How many millimetres wide is it?','Right edge',[9,12,17],n=>[`${n} mm`,['line',2,n,0,20],`The width runs from 2 to ${n}. Each gap measures 1 mm.`,'The button starts away from 0. Subtract the start mark from the end mark.',`${n} − 2 = ${n-2} mm.`,`Pick a button ${n-2} mm wide. Add 2 mm to check you reach mark ${n}.`]),
 C('Just the sweets','An empty box weighs 80 g. Choose the weight with the sweets inside. How much do the sweets weigh on their own?','Full box',[250,320,450],n=>[`${n} g`,bars(80,n,'Empty','Full'),`The empty box weighs 80 g. With sweets it weighs ${n} g.`,'The scales include the box. Subtract its weight to find the weight of the sweets.',`${n} − 80 = ${n-80} g.`,`The sweets weigh ${n-80} g. Check ${n-80} + 80 = ${n} g.`])];
 case 19:return [
 C('Water for paint','A jug holds 500 ml. Each child uses 100 ml to mix paint. How many millilitres remain?','Children',[2,3,5],n=>[`${n} children`,['strip',n,5],`Each box stands for 100 ml. The ${n} coloured boxes show water used.`,'Work out how much was used, then subtract from the start.',`They use 100 × ${n} = ${n*100} ml. That leaves 500 − ${n*100} = ${500-n*100} ml.`,n===5?'The jug is empty. Refill it for the next child.':`Record ${500-n*100} ml left. Count the ${5-n} white boxes to check.`]),
 C('Weather diary','It was 24 °C this morning. Choose the noon reading. Did the temperature rise or fall? By how many degrees?','Noon',[21,27,31],n=>[`${n} °C`,bars(24,n,'Morning','Noon'),`It was 24 °C in the morning and ${n} °C at noon.`,`Compare ${n} ${compare(n,24)} 24. The temperature ${n>24?'rose':'fell'}.`,`The difference is ${Math.max(n,24)} − ${Math.min(n,24)} = ${Math.abs(24-n)} °C.`,`At noon it was ${n>24?'warmer':'cooler'} by ${Math.abs(24-n)} °C compared with the morning.`])];
case 20:return [
 product('Folding leaflets','Three groups each fold the same number of leaflets. How many do they finish in all?','Per group',[123,215,307],3,'leaflets','group',r=>`Pack ${r} leaflets for delivery.`),
 divide('Tomato seeds','Share tomato seeds equally among 4 classes. How many seeds does each class get?','Seeds',[448,632,924],4,'seeds','class',r=>`Put ${r} seeds in each packet.`)];
 case 21:return [
 C('More drawing paper','A table has 15 loose sheets. Your teacher adds packs of 8 sheets. Write an expression for the total.','Packs',[3,5,8],n=>[`${n} packs`,['flow',['15 sheets',`+ ${n} packs`,'8 per pack']],'The first box shows loose paper. The next two describe the new packs.','Multiply first to count the sheets in the packs. Then add.',`15 + 8 × ${n} = 15 + ${n*8} = ${15+n*8}.`,`There are ${15+n*8} sheets. Only the ${n} equal packs get multiplied. Add the 15 loose sheets once.`]),
 C('Share the books','The top shelf holds 18 books. Choose the number on the bottom shelf. Share all the books equally among 3 boxes. How many per box?','Bottom shelf',[9,15,24],n=>[`${n} books`,bars(18,n,'Top','Bottom'),`The top shelf holds 18 books and the bottom one holds ${n}.`,'Put the sum in brackets so you add before dividing.',`(18 + ${n}) ÷ 3 = ${18+n} ÷ 3 = ${(18+n)/3}.`,`Pack ${(18+n)/3} books in each box. The 3 boxes hold ${18+n} books.`])];
 case 22:return [
 C('Two paper boats','A small boat is 8 cm long. How many times as long is the larger boat?','Large boat',[16,32,56],n=>[`${n} cm`,bars(8,n,'Small','Large'),`The boats measure 8 cm and ${n} cm.`,'Both lengths use centimetres. Divide the longer length by the shorter one.',`${n} ÷ 8 = ${n/8}.`,`The larger boat is ${n/8} times as long. Join ${n/8} lengths of 8 cm to make ${n} cm.`]),
 C('How many cups?','A measuring cup holds 100 ml. Choose how much the big jug holds. How many times as much does it hold as the cup?','Jug capacity',[300,500,900],n=>[`${n} ml`,['strip',1,n/100],`Each box is 100 ml. The full strip is ${n} ml.`,'Divide the jug capacity by the cup capacity to count cupfuls.',`${n} ÷ 100 = ${n/100}.`,`The jug holds ${n/100} times as much. Pour in ${n/100} full cups without spilling.`])];
 case 23:return [
 larger('Two stamp collections','Two schools collect stamps. Which school has more?','School B',4072,[3999,4027,4100],'stamps',['School A','School B'],b=>`School ${b>4072?'B':'A'} has more stamps to display.`),
 larger('Reading goal','The year group aims to read 10,000 pages. Has it reached the goal?','Pages read',10000,[9800,9999,10000],'pages',['Target','Report'],b=>b===10000?'The group has reached its goal.':`Read ${10000-b} more page${b===9999?"":"s"} to reach the goal.`)];
 case 24:return [
 C('Clock tower','An old clock uses Roman numerals. The long hand points to XII. Read the numeral at the short hand to tell the hour.','Numeral',[[4,'IV'],[6,'VI'],[9,'IX']],([n,s])=>[s,['clock',n,0],`The short hand points to ${s} on the old clock. The picture uses ordinary digits.`,'I is one, V is five and X is ten. Before V or X, subtract I.',n===4?'IV means 5 − 1 = 4.':n===6?'VI means 5 + 1 = 6.':'IX means 10 − 1 = 9.',`Read ${n} o’clock. Check that the short hand points to ${n}.`]),
 C('Chapter markers','A book uses Roman numerals for chapters. Which numeral goes on your chapter marker?','Chapter',[7,11,12],n=>[`Chapter ${n}`,['flow',[`Chapter ${n}`,'Roman']],'Follow the arrow to change the number into a Roman numeral.','Start with five or ten, then add ones.',`${n} = ${n===7?5:10} + ${n===7?2:n-10}. Write ${n===7?'V':'X'} followed by ${n===11?'one I':'two Is'}.`,`Mark the chapter ${n===7?'VII':n===11?'XI':'XII'}. Read it back as ${n}.`])];
 case 25:return [
 round('Gallery visitors','Give a quick estimate of visits rounded to the nearest ten. What will you report?','Actual visits',[243,265,378],1,'visits','Keep the exact number in the visitors’ book.'),
 round('Garden trail','A sign shows the distance rounded to the nearest hundred metres. What should it say?','Length',[1224,1550,1879],2,'m','Whole hundreds help walkers estimate how far they have to go.')];
 case 26:return [
 C('Trim a square cloth','Sew trim around a square handkerchief with no overlap. How many centimetres of trim do you need?','Side',[15,18,22],n=>[`${n} cm`,['rect',n,n],`All four sides are equal at ${n} cm each.`,'The trim runs round the perimeter. Count each side once.',`Four equal sides give ${n} × 4 = ${4*n} cm.`,`Cut ${4*n} cm. Divide into four equal parts to check that each side gets ${n} cm.`]),
 C('A garden lap','A vegetable garden is a rectangle 24 m long. Change its width. How far is one lap around it?','Width',[8,12,16],n=>[`${n} m`,['rect',24,n],`Two sides are 24 m long. The other two measure ${n} m.`,'One length and one width give half the perimeter.',`Half is 24 + ${n} = ${24+n} m. One lap is ${24+n} × 2 = ${48+2*n} m.`,`Record ${48+2*n} m per lap. Another half lap adds ${24+n} m.`])];
 case 27:return [
 C('Tile a card','A rectangular card is 4 cm wide. Cover it with squares of side 1 cm. How many squares do you need for the chosen length?','Length',[6,9,12],n=>[`${n} cm`,['grid',n,4,n*4],`Count 4 rows with ${n} unit squares in each.`,'A square of side 1 cm has area 1 cm². Multiply to count them all.',`The card has area ${n} × 4 = ${4*n} cm².`,`Take ${4*n} squares and fit them edge to edge with no gaps or overlaps.`]),
 C('Square label','A square label covers part of a box. How many square centimetres does it cover?','Side',[3,5,8],n=>[`${n} cm`,['rect',n,n],`The label measures ${n} cm in both directions.`,'For a square multiply one side length by itself.',`Calculate ${n} × ${n} = ${n*n} cm².`,`The label covers ${n*n} cm². In ${n} rows there are ${n} squares of 1 cm² per row.`])];
 case 28:return [
 calc('Counting votes','There were 2,436 votes in the morning. More arrived later. How many votes came in all day?','Afternoon',2436,[1235,2514,3987],false,'votes',s=>`Check all ${s} votes before announcing the result.`,'Add by column from ones to thousands.',['Morning','Afternoon']),
 calc('Flag fabric','A store has 7,863 m of cloth. A workshop receives some. How many metres are left?','Delivered',7863,[2152,3428,4567],true,'m',s=>`The store has ${s} m for the next order.`,'Subtract the delivery from the original length.',['Store','Workshop'])];
 case 29:return [
 product('Tree nursery','Each section holds the same number of trees. How many trees are in three sections?','Per section',[1234,2215,3048],3,'trees','section',r=>`Make space to plant ${r} trees.`),
 product('School newspaper','A team prints 4 equal batches. How many copies are there altogether?','Per batch',[1125,1625,2316],4,'copies','batch',r=>`Record ${r} copies after four batches.`)];
 case 30:return [
 divide('Coloured paper','Share coloured sheets equally among 3 schools. How many sheets per school?','Sheets',[3690,4824,7536],3,'sheets','school',r=>`Mark each parcel with ${r} sheets.`),
 divide('Loading milk','Four vans carry equal numbers of milk cartons. How many go in each van?','In stock',[4128,6264,9888],4,'cartons','van',r=>`Load ${r} cartons into each van.`)];
 case 31:return [
 larger('Photo collection','Back up the folder with more photos first. Which one should you choose?','Folder B',45108,[45081,45180,50418],'photos',['Folder A','Folder B'],n=>`Back up folder ${n>45108?'B':'A'} first.`),
 larger('School step count','Our school wants to walk 100,000 steps in all. Have we reached our target?','Count',100000,[90000,99999,100000],'steps',['Target','Walked'],n=>n===100000?'We have just reached one hundred thousand steps.':`We still need ${num(100000-n)} step${n===99999?"":"s"}.`)];
 case 32:return [
 round('Visitor figures','Round the monthly visitor count to the nearest thousand. What number goes in the report?','Visitors',[23410,26500,39789],3,'visits','Keep the exact count to check at the end of the month.'),
 round('Map the forest','A newsletter needs the tree count rounded to the nearest ten thousand. What will you report?','Count',[34250,56810,95740],4,'trees','Use this estimate in the newsletter. Keep the exact count in the records.')];
 case 33:return [
 calc('Packing beans','A factory fills 21,574 bags in the first batch. It fills more in the next. How many bags are there in both batches?','Next batch',21574,[12035,32568,43687],false,'bags',s=>`Record a delivery of ${s} bags from the factory.`,'Line up matching places. Add from right to left.',['First batch','Next batch']),
 calc('Fair tickets','The fair has 85,673 tickets. The stand records tickets given out. How many are left?','Given out',85673,[12151,23428,45796],true,'tickets',s=>`Keep ${s} tickets for the next visitors.`,'Subtract by column to find the number left.',['Total','Given out'])];
case 34:return [
 clock('Music practice','Practice starts at 8:45. Change its length to find the finishing time.','Duration',8,45,[20,30,50],'Practice ends'),
 C('A birthday at month end','Your party is on the last day of a month in 2026. Tomorrow is day 1 of the next month. What is the date today?','Month',[2,4,12],(n,i)=>[`Month ${n}`,['flow',[`Month ${n}`,'Last day',`1/${n===12?1:n+1}`]],`Today ends month ${n} of 2026.`,'Check the calendar for the correct year to find the length of this month.',`Month ${n} of 2026 has ${[28,30,31][i]} days. The last day is day ${[28,30,31][i]}.`,`Write the date as ${[28,30,31][i]}/${n}/2026, day first. Tomorrow is 1/${n===12?1:n+1}/${n===12?2027:2026}.`])];
 case 35:return [
 C('Buy a storybook','Pay with 50,000 VND. Use the cover price to find your change.','Price',[18000,25000,37000],n=>[`${num(n)} VND`,bars(50000,n,'Paid','Price'),`You pay 50,000 VND for a book costing ${num(n)} VND.`,'The shop keeps the price of the book. You get the rest back.',`50,000 − ${num(n)} = ${num(50000-n)} VND.`,`Take ${num(50000-n)} VND. The change and the price should add up to 50,000 VND.`]),
 C('Buying notebooks','Each notebook costs 7,000 VND. You have 30,000 VND. Can you buy the chosen number?','Notebooks',[3,4,5],n=>[`${n} books`,['flow',[`${n} books`,'× 7,000','30,000 ?']],'Multiply the price by the number of books. Compare with your money.',`For ${n} notebooks you need 7,000 × ${n} = ${num(7000*n)} VND.`,`Compare ${num(n*7000)} ${compare(n*7000,30000)} 30,000.`,n>4?'You need another 5,000 VND. Buy one fewer.':`You can buy them and keep ${num(30000-7000*n)} VND.`])];
 case 36:return [
 product('Seeds for three districts','Three districts receive equal shipments of seeds. How many packets must the factory send?','Per district',[12450,21346,32105],3,'packets','district',s=>`Prepare ${s} packets for the three deliveries.`),
 divide('Printing paper','Four stores receive equal amounts of paper. How many sheets will each receive?','Total',[45360,67284,96328],4,'sheets','store',s=>`Check that each store gets ${s} sheets.`)];
 case 37:return [
 C('Reuse project','Each team counts bottles, cans and boxes. Record one row of data and add to find the total.','Team',[[6,4,5],[8,7,6],[5,9,8]],(v,i)=>[`Team ${i+1}`,['bars',v,['Bottles','Cans','Boxes']],`Team ${i+1} counts bottles, cans and boxes in that order.`,'Start a row with the team name. Label a column for each type of item.',`Record ${v[0]} bottles, ${v[1]} cans and ${v[2]} boxes. Add ${v.join(' + ')} = ${v.reduce((s,n)=>s+n)}.`,`Write ${v.reduce((s,n)=>s+n)} items in the total column. Check the headings so you do not swap bottles and cans.`]),
 C('Who ran furthest?','Three teams record laps each day. Who leads and how many more laps did they run than the last team?','Day',[[7,10,6],[9,8,12],[11,9,7]],(v,i)=>{const names=['Mai','Lan','Dao'],a=Math.max(...v),b=Math.min(...v);return [`Day ${i+1}`,['bars',v,names],`Read the laps for Mai, Lan and Dao in order. You get ${v.join(', ')}.`,'Find the tallest and shortest bars. Read their team names.',`The most is ${a} laps and the fewest is ${b}. The gap is ${a} − ${b} = ${a-b} laps.`,`Team ${names[v.indexOf(a)]} leads team ${names[v.indexOf(b)]} by ${a-b} laps.`]})];
 case 38:return [
 C('Pick a marble','Mix equal-sized green and orange marbles. Draw one at random. Which colour is more likely?','Green marbles',[2,5,8],n=>[`${n} green`,['dots',n,10-n,'ball'],`There are ${n} green and ${10-n} orange marbles out of 10.`,'Every marble has the same chance. Compare the counts for each colour.',`Compare ${n} ${compare(n,10-n)} ${10-n}.`,n===5?'Equal counts mean both colours are equally likely.':`The ${n>5?'green':'orange'} colour is more likely. You could still pick the other colour.`]),
 C('Predict the spin','A fair spinner has 8 equal parts. Would you choose the coloured or the white parts before it spins?','Coloured',[1,4,6],n=>[`${n} part${n===1?"":"s"}`,['pie',n,8],`Of the 8 equal parts, ${n} ${n===1?"is":"are"} coloured.`,'Find the number of white parts to compare your choices.',`There are 8 − ${n} = ${8-n} white parts. Compare ${n} ${compare(n,8-n)} ${8-n}.`,n===4?'Both have the same number of parts. They are equally likely.':`Choose the ${n>4?'coloured':'white'} parts as there are more of them. One spin can still land on the other colour.`])];
 }
};
