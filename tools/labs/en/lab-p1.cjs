'use strict';
module.exports=function(index,{C,day,cmp,compare,asDigits,bars,calc}){
 function count(t,q,c,icon,vals,u,finish){
  return C(t,q,c,vals,n=>[n?`Set of ${n}`:'Empty',['dots',n,0,icon],n?`Each picture stands for one ${u}. Count from left to right.`:'Look across the empty space. Can you see anything to count?',
    n?'Point to each picture once. Say one number each time you point.':'Look again from left to right. Did you miss anything?',
    n?`Say ${Array.from({length:n},(_,i)=>i+1).join(', ')}. The last number is ${n}.`:'There are none. We write 0.',
    finish(n)]);
 }
 function pair(t,q,c,a,b,vals,icon,check){
  return C(t,q,c,vals,x=>[`${x} ${b}${x===1?"":"s"}`,['dots',a,x,icon],`Count ${a} green shapes and ${x} orange shapes. Each one stands for a ${b}.`,
   'Match each green shape with an orange one. Use each shape only once.',
   x===a?'They all have partners. The groups are equal.':`Count the shapes left over. You get ${Math.abs(a-x)} in ${x>a?'orange':'green'}. The ${x>a?'orange':'green'} group has more.`,
   check(x)]);
 }
 function splitSet(t,q,c,total,vals,u,ending){
   return C(t,q,c,vals,n=>[`${n} ${u}${n===1?"":"s"}`,['strip',n,total],`There are ${total} boxes. Each stands for a ${u}. We have coloured in ${n}.`,
    'Cover the coloured boxes with your hand. Count only the white ones.',
    `There are ${total-n} white boxes. So ${total} is made of ${n} and ${total-n}.`,ending(total-n,n)]);
 }
 function comp(t,q,c,a,vals,u,x,y,result){
  return C(t,q,c,vals,b=>[`${b} ${u}`,bars(a,b,x,y),`${x} shows ${a} ${u}. ${y} shows ${b} ${u}.`,
    a>=10?cmp(a,b):'Count up from the smaller number. The one you say later is larger.',
    `Compare the two numbers. ${a} ${compare(a,b)} ${b}. ${a===b?'Both groups are equal.':'The pointed end of the sign faces the smaller number, '+Math.min(a,b)+'.'}`,result(b)]);
 }
 switch(index){
 case 0:return [
 count('Fish at the surface','How many fish can you see at the top of the pond? Pick a picture and write down your count.','Pond','fish',[0,2,5],'fish',n=>n?`Write down ${n} fish. Count only the fish you can see at the top.`:'Write 0 fish at the top. Some may be swimming below.'),
 count('Apples on plates','Put one apple on each small plate. How many plates do you need?','Basket','apple',[1,3,4],'apple',n=>`Take ${n} plate${n===1?"":"s"}. Put an apple on each plate. They all fit!`)];
 case 1:return [
 count('Stars on a curtain','Sew a star on every mark on a curtain. How many stars will you sew?','Pattern','star',[6,8,10],'star',n=>`Sew ${n} stars. Start at one end so you never sew the same spot twice.`),
 count('Balls for playtime','Give one ball to each child until you run out of balls. How many children will get one?','Basket','ball',[7,9,10],'ball',n=>`You can give balls to ${n} children. Child number ${n} gets the last ball.`)];
 case 2:return [
 pair('Stacking books','The green team stacks 4 books. The orange team changes its stack each turn. Is it a draw? If not, who has more?','Orange team',4,'book',[3,4,5],'book',n=>n===4?'Both teams have 4 books. It is a draw!':`The ${n>4?'orange':'green'} team has one more book. The other team needs one more to draw.`),
 pair('Flowers in pairs','Each bunch needs a green flower and an orange flower. You have 3 green flowers. Can you use all the flowers?','Orange flowers',3,'flower',[1,3,5],'flower',n=>n===3?'Make 3 bunches. No flowers are left over.':`You can make ${Math.min(n,3)} ${n===1?"bunch":"bunches"}. Set the 2 spare ${n>3?'orange':'green'} flowers aside.`)];
 case 3:return [
 comp('Choose a tray','Take the tray with more cakes to share. If the two trays have the same number, take either. Which will you pick?','Cakes on tray B',6,[4,6,9],'cakes','Tray A','Tray B',n=>n===6?'Each tray holds 6 cakes. Pick either tray.':`Take tray ${n>6?'B':'A'} with ${Math.max(n,6)} cakes.`),
 comp('Ring toss','The Squirrels have 8 points. The Rabbits need more points than the Squirrels to carry the flag. Can they carry it?','Rabbit score',8,[7,8,10],'points','Squirrels','Rabbits',n=>n>8?'The Rabbits have more points. They carry the flag!':n===8?'It is a draw. The Rabbits need more than 8 points.':'The Rabbits have fewer points. They cannot carry the flag yet.')];
 case 4:return [
 splitSet('Two shelves','There are 7 cakes. The coloured boxes show cakes on the top shelf. How many go on the bottom shelf?','Top shelf',7,[2,3,5],'cake',r=>`Put ${r} cakes on the bottom shelf. Now there are 7 cakes in all.`),
 splitSet('Porch lights','There are 9 porch lights. Each coloured box shows a light that is on. How many are off?','Lights on',9,[1,4,7],'light',r=>`Mark the ${r} lights that are off. Switch them on to light up all 9.`)];
 case 5:return [
 C('A puzzle piece','Find a card with four equal straight sides and four square corners like the corners of a sheet of paper. Does this one fit?','Card',['Square','Long','Round'],(x,k)=>[x,[['rect',3,3],['rect',5,2],['circle',2]][k],['All four sides are 3 cm long.','Two sides are 5 cm long and two are 2 cm long.','The edge curves all the way round.'][k],'Trace the edge with your finger. Count straight sides and corners.',k===2?'No straight sides and no corners. This is a circle.':k===1?'Four square corners, but the sides that meet are different lengths. It is a long rectangle.':'Four equal straight sides and four square corners make a square.',k?'Set this aside. Look for four equal sides and four square corners.':'Use this card to fill the square space in the puzzle.']),
 C('Paper melon slice','You want a melon slice with exactly three straight sides. Which pattern works?','Pattern',['Card A','Card B','Card C'],(v,i)=>[v,[['triangle',4,3],['rect',4,2],['circle',3]][i],'The outline shows the paper shape after cutting.','Start at a corner if there is one. Trace all the way round.', ['After 3 straight sides you are back at the start. It is a triangle.','There are 4 straight sides. That is one too many.','The edge curves. There are no straight sides.'][i],i?'Try a different pattern. Look for exactly three corners.':'Choose this one. Three straight lines make your melon slice.'])];
 case 6:return [
 calc('Back to the nest','There are 3 birds in a nest. More fly in. How many birds are in the nest now?','Flying in',3,[1,4,6],false,'birds',r=>`The mother bird has ${r} birds to feed.`,'All the birds stay in the nest. Add the two groups.',['Green','Orange']),
 calc('A wooden bridge','The first part of a bridge has 5 planks. A builder adds another part. How many planks are there now?','New part',5,[2,3,5],false,'planks',r=>`The whole bridge has ${r} planks in a row.`,'No planks came off. Add the two parts together.',['First part','New part'])];
 case 7:return [
 calc('Hiding snails','You see 8 snails. Some hide under leaves. How many can you still see?','Hiding',8,[2,5,8],true,'snails',r=>`You can still see ${r} snails on the leaves.`,'Take away the snails that have gone out of sight.',['Start','Hidden']),
 calc('Giving pictures away','Nam has 9 pictures. He gives some to a friend. How many can he hang by his desk?','Given away',9,[1,3,6],true,'pictures',r=>`Nam can hang up ${r} pictures.`,'Start with all the pictures. Take away the ones he gave to his friend.',['Start','Gift'])];
 case 8:return [
 C('A musical box','The box holds 10 bells. Each coloured box shows a bell already in place. How many more do you need?','Bells in place',[2,6,9],n=>[`${n} bells`,['strip',n,10],`Of the 10 boxes, ${n} are coloured. The rest need bells.`,'Start with the coloured boxes. What can you add to make 10?',`Count the empty boxes. There are ${10-n}. Check that ${n} + ${10-n} = 10.`,`So 10 − ${n} = ${10-n}. Add ${10-n} bell${n===9?"":"s"}.`]),
 C('Two bags of chestnuts','One bag has 4 nuts. The orange dots show the nuts in the other bag. How many are there in all?','Second bag',[3,5,6],n=>[`${n} nuts`,['dots',4,n,'dot'],`Green stands for 4 nuts. Orange stands for ${n} nuts.`,'Add the two groups. Try saying the numbers both ways round.',`We get 4 + ${n} = ${n+4}. Swap the bags. ${n} + 4 still gives ${n+4}.`,`Take away the green group. ${n+4} − 4 = ${n}. The ${n} orange dots are left.`])];
case 9:return [
 C('A toy ice cube','You need a mould with equal length, width and height. The numbers are in centimetres. Which mould makes a cube?','Mould',[[3,3,3],[4,3,3],[2,2,5]],(v,i)=>['ABC'[i],['cube',...v],`The three lengths are ${v.join(', ')} cm.`,'Compare the lengths in all three directions.',i?`Two lengths are different. The mould is a cuboid with some longer edges.`:'All three lengths are 3 cm. Each face is a square of the same size.',i?'Try a mould with three equal lengths.':'Pick A for a cube.']),
 C('A box for soap','A long bar of soap needs a box with one side much longer than the other two. Which box works?','Box',[[4,4,4],[8,4,3],[6,6,6]],(v,i)=>['ABC'[i],['cube',...v],`The three lengths are ${v.join(', ')} cm.`,'Look at the three edges that meet at one corner. Is one longer than both the others?',i===1?'The 8 cm edge is longer than both the 4 cm and 3 cm edges. This is a long cuboid.':'All three edges are equal. This cube has no longer edge.',i===1?'Pick B. Lay the soap along the longest edge.':'Keep this box for a cube.'])];
 case 10:return [
 C('Next to the ice cream','Look straight at the three stalls. Which stall is on each side of the ice cream stall?','Stall order',[['Milk','Ice cream','Cakes'],['Flowers','Ice cream','Fruit'],['Cakes','Ice cream','Milk']],(v,i)=>[`Row ${i+1}`,['flow',v],'Each box is a stall. Read from left to right.','Find Ice cream in the middle. Hold up both hands.',`Your left hand is on the side of ${v[0]}. Your right hand is on the side of ${v[2]}.`,`To go from Ice cream to ${v[2]}, move one stall to the right.`]),
 C('Where is the sparrow?','A birdhouse has three floors. Is the sparrow at the top, in the middle or at the bottom?','Position',[0,1,2],i=>[`View ${i+1}`,['svg',[0,1,2].map(k=>`<rect x="112" y="${9+k*55}" width="96" height="50" rx="5" fill="${i===k?'#f6b453':'#dbeafe'}" stroke="#325789"/>`).join('')+`<circle cx="160" cy="${34+i*55}" r="15" fill="#275478"/><circle cx="165" cy="${30+i*55}" r="3" fill="white"/><path d="M175 ${30+i*55}h11l-11 7Z" fill="#bc4916"/>`],'The dot with an eye and a beak is the sparrow. Each box is one floor.','Look from the top floor down to the bottom.',`Count the floors above the bird. You get ${i}. Now count below. You get ${2-i}.`,`The bird is on ${['the top floor','the middle floor','the bottom floor'][i]}. Leave some food there.`])];
 case 11:return [
 C('Counting staples','Each full row has 10 staples. Count the rows and the extra staples. How many are in the box?','Arrangement',[12,24,36],n=>[`${Math.floor(n/10)} full row${n<20?"":"s"}`,['grid',10,4,n],`Each coloured square is a staple. Count ${Math.floor(n/10)} full row${n<20?"":"s"} and ${n%10} extra coloured squares.`,'Each full row is one ten. The extras are ones.',`You have ${asDigits(n)}. Write the tens digit first, then the ones digit.`,`Write ${n} staples. Check that ${Math.floor(n/10)*10} plus ${n%10} makes ${n}.`]),
 C('A song code','A song has a two-digit code. The first box shows tens and the next shows ones. What code will play your song?','Song card',[20,43,78],(n,k)=>[`Card ${k+1}`,['flow',[`${Math.floor(n/10)} tens`,`${n%10} ones`]],'The boxes show the left digit and then the right digit.','Read the tens first. That is the first key to press.',`Press ${Math.floor(n/10)} and then ${n%10}.${n%10===0?' Even with no spare ones, you must press 0.':''}`,`Your code is ${n}. Check that the tens digit on the screen is ${Math.floor(n/10)}.`])];
 case 12:return [
 comp('Pick a box of towels','Take the box with more towels for the trip. If the boxes hold the same number, take A. Which one will you take?','Box B',52,[49,52,58],'towels','Box A','Box B',b=>`Take box ${b>52?'B':'A'} with ${Math.max(52,b)} towels.`),
 comp('Room on the bus?','Each of the 38 people needs one seat. Does this bus have room for everyone?','Seats',38,[35,38,40],'seats','Group','Bus',n=>n>=38?n===38?'Every seat will be taken. The bus is just right.':'Everyone fits and there are spare seats.':'There are too few seats. Look for a bigger bus.')];
 case 13:return [
 C('Jump down one row','A board shows 1 to 100 in rows of 10 from left to right. Start on the last coloured square. Jump down one row in the same column. Where do you land?','Start',[19,41,80],n=>[`Square ${n}`,['grid',10,10,n],`The last coloured square is ${n}.`,'Each row has 10 squares. Stay in the same column as you move down.',`The number goes up by 10. Work out ${n} + 10 = ${n+10}.`,`Stop on ${n+10}. Hop back up one row to check that you reach ${n}.`]),
 C('A new calendar row','A 100-day chart shows 1 to 100 in rows of 10. Yesterday ended a row. Which number starts the new row today?','Yesterday',[20,50,90],n=>[`Day ${n}`,['grid',10,10,n],`You have marked ${n/10} whole rows, up to day ${n}.`,'Move from the end of the row to the first box in the row below.',`Today is one day later. Add ${n} + 1 = ${n+1}.`,`Colour box ${n+1}. It starts row ${n/10+1}.`])];
 case 14:return [
 comp('A snail race','Two snails race on separate tracks. Each bar shows the distance one snail has gone. Which has gone further?','Snail B',12,[9,12,15],'cm','Snail A','Snail B',n=>n===12?'Both snails have gone the same distance.':`Snail ${n>12?'B':'A'} has gone further, a distance of ${Math.max(n,12)} cm.`),
 C('Measure a crayon','One end of a crayon is at 0 on a ruler. Move the other end. How many centimetres long is the crayon?','End mark',[4,7,10],n=>[`Mark ${n}`,['line',0,n,0,12],`The arrow runs along the crayon from 0 to ${n}. Each gap is 1 cm.`,'Start at 0 and count each little gap up to the other end.',`You count ${n} gaps. Each is 1 cm, so the crayon is ${n} cm long.`,`Write ${n} cm. Count the gaps between marks. Leave out the starting mark.`])];
 case 15:return [
 calc('New buds','A tree has 31 buds. More appear at the weekend. How many buds are there now?','New buds',31,[2,5,8],false,'buds',r=>`Record ${r} buds in your garden diary.`,'The old buds are still there. Add the new ones.',['Old group','New group']),
 calc('Paper boats','There are 52 paper boats at the jetty. Some friends float more boats over. How many are there in all?','Arriving',52,[1,4,7],false,'boats',r=>`Make room at the jetty for ${r} boats.`,'Add the boats at the jetty and the ones sailing in.',['Jetty','Arrival'])];
 case 16:return [
 calc('Two vegetable beds','The first bed has 32 plants. The second bar shows the other bed. How many plants are there altogether?','Second bed',32,[14,25,36],false,'plants',r=>`You need to water ${r} plants.`,'Each plant grows in just one bed. Add both groups.',['First bed','Second bed']),
 calc('Post for two streets','The postman has 41 letters for Mai Street and a bag for Dao Street. How many letters does he have in all?','Dao Street',41,[12,23,48],false,'letters',r=>`The postman takes ${r} letters with him.`,'He carries both bags. Add their letters together.',['Mai Street','Dao Street'])];
 case 17:return [
 calc('Ducks leave the yard','There are 29 ducks in the yard. Some go to the pond. How many stay in the yard?','At the pond',29,[3,6,9],true,'ducks',r=>`Count again. You should find ${r} ducks in the yard.`,'Take away the ducks that went to the pond.',['Start','Pond']),
 calc('Pens for sale','A shop has 67 pens. A customer buys some. How many pens stay on the shelf?','Bought',67,[1,4,7],true,'pens',r=>`Write down ${r} pens left on the shelf.`,'Subtract the pens the customer has taken away.',['Stock','Sale'])];
 case 18:return [
 calc('Feed for the hens','There are 86 bags of grain in a store. Some go to the hen house. How many stay in the store?','Bags moved',86,[12,35,46],true,'bags',r=>`Label the store with ${r} bags left.`,'Start with all the bags. Subtract the ones moved.',['Store','Hen house']),
 calc('After playtime','There are 78 children outside. At the bell, one group goes back to class. How many are still outside?','Back in class',78,[13,26,58],true,'children',r=>`Call the remaining ${r} children back to class.`,'The first group has left. Take that group away.',['Start','Class'])];
 case 19:return [
 C('Is the gallery open?','The gallery opens at 9 in the morning and stays open until noon. Look at the clock this morning. Can you go in?','Clock',[8,9,10],n=>[`View ${n-7}`,['clock',n,0],`The long hand points to 12. The short hand points to ${n}.`,'The long hand points to 12, so it is an exact hour. Read the short hand.',`It is ${n} o’clock in the morning. Compare ${n} ${compare(n,9)} 9.`,n<9?'It is too early. Wait one more hour.':n===9?'It has just opened. You can go in!':'It is after opening time and before noon. You can go in.']),
 C('Today and tomorrow','Return your costume the day after the dance show. Which day will that be?','Show day',[2,5,6],k=>[day[k],['flow',[day[k],'Next day']],`The show is on ${day[k]}. Follow the arrow to the next day.`,'Say the days of the week in order.',k===6?'Sunday ends the week. The next day starts a new week.':`Say the days together, ${day[k]} then ${day[k+1]}.`,`Return the costume on ${day[(k+1)%7]}. Mark your calendar.`])];
 }
};
