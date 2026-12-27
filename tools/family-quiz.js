'use strict';
const puzzles = `sticks|1–3|Hàng nào dài hơn?|Which row is longer?|Nhìn chữ T ngược trong hai giây. Các que giống hệt nhau, xếp nối đầu. Hàng nào dài hơn?|Look at this upside-down T. The sticks are identical and touch end to end. Which row is longer?|Dọc;Ngang;Bằng nhau|Vertical;Horizontal;Equal|1|Xoay hàng dọc, đặt hai đầu cùng vạch. Hàng dọc có 5 que, hàng ngang có 6. Hàng ngang dài hơn đúng 1 que.|Rotate the vertical row and align the ends. Five sticks line up with five of the six horizontal sticks. The horizontal row wins by one.
cake|3–8|Ba đường cắt bánh|Three cuts|Kẻ 3 đường thẳng qua hình tròn phẳng, từ mép này đến mép kia. Giữ nguyên vị trí các phần. Nhiều nhất được mấy miếng?|Draw three straight cuts across a flat round cake without moving or stacking pieces. What is the maximum number of pieces?|6;7;8|6;7;8|1|Đường đầu tạo 2 miếng. Đường thứ hai đi qua cả hai miếng, thành 4. Đường cuối cắt hai đường trước tại hai điểm khác nhau trong bánh, chia thêm 3 miếng. Vậy tối đa là 7.|The first cut makes two pieces. The second crosses both, making four. Cut across both lines at different points inside the cake to gain three more. The maximum is seven.
grid|3–6|Ô vuông trốn ở đâu?|Hidden squares|Trên lưới 3 × 3, có bao nhiêu hình vuông có cạnh nằm trên đường kẻ? Đừng quên các hình lồng nhau.|How many squares have sides on these grid lines? Remember to look for larger squares too.|9;13;14|9;13;14|2|Có 9 hình cỡ 1 × 1, 4 hình cỡ 2 × 2 và cả khung 3 × 3. Đừng bỏ sót khung ngoài cùng. Tổng là 14.|Nine small squares, four two-by-two squares and the entire three-by-three frame. That makes fourteen.
cups|1–4|Chỉ nhấc một cốc|Lift just one glass|Ba cốc đầu đầy nước. Ba cốc sau trống. Nhấc một cốc để rót sang một cốc khác rồi đặt về chỗ cũ. Làm sao để đầy và trống xen kẽ, bắt đầu bằng đầy?|The first three glasses are full. The last three are empty. Lift one glass, pour it into another and put it back. Which move makes them alternate, starting full?|1 → 4;3 → 6;2 → 5|1 → 4;3 → 6;2 → 5|2|Chỉ vị trí 2 cần trống đi và vị trí 5 cần đầy lên. Rót hết nước từ cốc 2 sang cốc 5. Không đổi chỗ cốc nào cả!|Only glass 2 needs to be emptied and glass 5 filled. Pour from 2 into 5 and put the empty glass back.
coins|4–9|Lật hai đồng liền nhau|Flip two neighbors|Ba đồng xu xếp thành hàng thẳng. Hai đồng ngoài ngửa, đồng giữa sấp. Mỗi lượt phải lật đúng hai đồng liền kề. Ít nhất mấy lượt để cả ba cùng ngửa?|In a straight row, heads, tails, heads. Each turn flips exactly two neighboring coins. How many turns do you need for all heads?|1;2;Không thể|1;2;Impossible|2|Số mặt sấp chỉ có thể tăng 2, giảm 2 hoặc giữ nguyên. Bắt đầu bằng 1 mặt sấp, số ấy luôn lẻ nên không thể về 0. Thử bấm từng cặp nhé!|The number of tails changes by two or stays the same. It starts at one, so it stays odd and can never reach zero. Try flipping either pair.
candy|2–5|Kẹo chạy đi đâu?|Where did the sweets go?|Ba bạn đổi kẹo nhiều lần, không ăn hay thêm kẹo. Cuối cùng mỗi bạn có 4 viên. Lúc đầu cả nhóm có bao nhiêu viên?|Three friends trade sweets. None are eaten or added. They finish with four each. How many sweets did they start with in total?|12;16;24|12;16;24|0|Kẹo chỉ đổi người giữ. Ba nhóm, mỗi nhóm 4 viên, luôn có tổng 3 × 4 = 12 viên. Không cần biết ai đưa cho ai.|The sweets only change hands. Three groups of four make twelve. The trades never change the total.
seats|2–5|Chiếc ghế thứ hai mươi|Seat twenty|Dãy ghế lặp lại theo nhóm đỏ, đỏ, xanh từ ghế số 1. Ghế số 20 và 21 lần lượt màu gì?|Starting at seat 1 the pattern repeats red, red, blue. What colors are seats 20 and 21, in order?|Đỏ, xanh;Xanh, đỏ;Đỏ, đỏ|Red, blue;Blue, red;Red, red|0|Sáu nhóm chiếm 18 ghế. Ba ghế tiếp theo là 19 đỏ, 20 đỏ, 21 xanh. Ghế xanh luôn mang số chia hết cho 3.|Six groups fill eighteen seats. Seats 19, 20 and 21 are red, red and blue. Every multiple of three is blue.
digit|5–9|Chữ số bị che|The hidden digit|Không dùng máy tính, tìm chữ số nằm dưới dấu hỏi trong tích này.|Without a calculator, find the missing digit in this product.|7;8;9|7;8;9|1|999 × 999 = 999 × (1000 − 1) = 999000 − 999 = 998001. Chữ số hàng nghìn là 8.|999 × 999 = 999 × (1000 − 1) = 999000 − 999 = 998001. The thousands digit is 8.
paths|4–8|Đường qua điểm vàng|Through the golden dot|Đi trên đường kẻ từ A đến B, chỉ được sang phải hoặc đi lên. Có mấy đường đi qua điểm vàng ở giữa?|Follow the grid from A to B, moving only right or up. How many routes pass through the golden center point?|2;4;6|2;4;6|1|Đến tâm có 2 cách, từ tâm đến B lại có 2 cách. Mỗi cách ở nửa đầu ghép được với cả hai cách ở nửa sau. Vậy có 2 × 2 = 4 đường.|There are two routes to the center and two from there to B. Each first half works with either second half. Two times two makes four.
speed|5–10|Về nhanh gấp đôi|Twice as fast back|Xe đi 60 km với tốc độ 30 km/h rồi về cùng đường với tốc độ 60 km/h, không nghỉ. Tốc độ trung bình cả chuyến là bao nhiêu?|A car travels 60 km at 30 km/h and returns along the same road at 60 km/h without stopping. What is its average speed?|40 km/h;45 km/h;50 km/h|40 km/h;45 km/h;50 km/h|0|Lúc đi mất 2 giờ, về mất 1 giờ. Tổng quãng đường là 120 km, tổng thời gian là 3 giờ. Lấy 120 chia 3 được 40 km/h.|The outward trip takes two hours and the return takes one. Divide the total distance of 120 km by three hours to get 40 km/h.
toss|9–12|Hai đồng xu, một manh mối|Two coins, one clue|Tung hai đồng xu cân đối, độc lập. Chỉ giữ các lần có ít nhất một mặt ngửa. Trong các lần được giữ, xác suất cả hai ngửa là bao nhiêu?|Toss two independent fair coins. Keep only tosses with at least one head. Among those, what is the probability of two heads?|1/2;1/4;1/3|1/2;1/4;1/3|2|Loại sấp–sấp. Ba cặp còn lại có cơ hội như nhau. Chỉ ngửa–ngửa thỏa yêu cầu. Hai đồng có màu khác nhau để phân biệt thứ tự.|Remove tails–tails. Three equally likely pairs remain. Only heads–heads works. The coin colors keep the order clear.
pond|4–11|Nửa hồ lá sen|Half a pond|Diện tích lá phủ trong câu đố tăng gấp đôi mỗi ngày, vừa kín hồ vào cuối ngày 30. Cuối ngày nào hồ được phủ một nửa?|The covered area doubles daily and fills the pond exactly at the end of day 30. At the end of which day was it half full?|15;29;28|15;29;28|1|Tua ngược một ngày là chia đôi. Ngày 29 phủ nửa hồ. Ngày 28 phủ một phần tư. Ngày 27 chỉ phủ một phần tám.|Move back one day and divide by two. Day 29 is half full, day 28 is one quarter and day 27 is one eighth.
squares|2–5|Năm ô chung cạnh|Five joined squares|Ba ô vuông bằng nhau xếp thành hàng thẳng cần 10 que. Mỗi cạnh dài đúng một que, hai ô kề dùng chung một cạnh. Năm ô như vậy cần mấy que?|Three equal squares in a straight row use ten sticks. Each side is one stick long and neighbors share a side. How many sticks make five squares in a row?|15;16;20|15;16;20|1|Ô đầu cần 4 que. Mỗi ô ghép thêm dùng lại một cạnh nên chỉ cần thêm 3 que. Với 5 ô, ta có 4 + 4 × 3 = 16 que.|Start with four sticks. Each new square shares a side and needs three more sticks. Five squares take 4 + 4 × 3 = 16 sticks.
bell|3–6|Mười hai tiếng chuông|Twelve chimes|Chuông ngân đều. Từ lúc bắt đầu tiếng thứ nhất đến lúc bắt đầu tiếng thứ sáu là 10 giây. Giữ nhịp đó, từ lúc bắt đầu tiếng thứ nhất đến lúc bắt đầu tiếng thứ mười hai là bao lâu?|Chimes start at equal intervals. From the start of the first chime to the start of the sixth takes 10 seconds. How long from the start of the first to the start of the twelfth at the same pace?|20 giây;24 giây;22 giây|20 seconds;24 seconds;22 seconds|2|Sáu tiếng có 5 khoảng, mỗi khoảng 10 ÷ 5 = 2 giây. Mười hai tiếng có 11 khoảng. Vậy cần 11 × 2 = 22 giây.|Six chimes mark five gaps of 10 ÷ 5 = 2 seconds each. Twelve chimes mark eleven gaps. That takes 11 × 2 = 22 seconds.
four-coins|3–7|Bốn đồng xu một hàng|Four coins in a row|Bốn đồng xu xếp thành hàng thẳng, hai đồng ngoài sấp và hai đồng giữa ngửa. Mỗi lượt lật cả hai đồng trong một cặp liền kề. Ít nhất mấy lượt để tất cả ngửa?|Four coins lie in a straight row, tails at both ends and heads in the middle. Each move flips both coins in one adjacent pair. What is the fewest moves to get all heads?|3;2;4|3;2;4|0|Phải lật cặp 1–2 và 3–4 để đổi hai đầu. Chỉ hai lượt ấy thì hai đồng giữa lại sấp. Lật thêm 2–3 là đủ. Thử ba cặp theo thứ tự trên nhé!|You must flip pairs 1–2 and 3–4 to change the ends. Those two moves leave both middle coins tails. Flip 2–3 as well. Try those three moves below!
four-cuts|5–9|Thêm một đường cắt|One more cut|Kẻ 4 đường thẳng qua một hình tròn phẳng. Nhiều nhất có bao nhiêu phần bên trong hình tròn? Các đường không nhất thiết đi qua tâm.|Draw four straight lines across a flat disk. What is the largest number of regions inside it? The lines need not pass through the center.|8;10;11|8;10;11|2|Ban đầu có 1 phần. Đường thứ nhất thêm 1 phần, đường thứ hai thêm tối đa 2, đường thứ ba thêm 3. Đường cuối cắt 3 đường trước tại 3 điểm riêng bên trong, thêm 4. Tổng là 1 + 1 + 2 + 3 + 4 = 11.|Start with one region. Each line adds at most one more region than the previous line. The fourth crosses the other three at distinct interior points, adding four. The maximum is 1 + 1 + 2 + 3 + 4 = 11.
product|5–9|Tích gần một triệu|Nearly a million|Trong tích 998 × 999, chữ số hàng nghìn bị che là gì?|Which digit is hidden in the thousands place of 998 × 999?|8;7;9|8;7;9|1|998 × 999 = 998000 − 998. Bớt 1000 rồi bù 2, được 997002. Chữ số hàng nghìn là 7.|998 × 999 = 998000 − 998. Subtract 1000 and add 2 back to get 997002. The thousands digit is 7.
return|5–10|Chuyến đi thứ hai|Another round trip|Xe đi 120 km với tốc độ 40 km/h, quay về ngay cùng đường với tốc độ 60 km/h. Tốc độ trung bình cả chuyến là bao nhiêu?|A car travels 120 km at 40 km/h and immediately returns along the same road at 60 km/h. What is the average speed for the whole trip?|48 km/h;50 km/h;52 km/h|48 km/h;50 km/h;52 km/h|0|Lượt đi mất 120 ÷ 40 = 3 giờ, lượt về mất 120 ÷ 60 = 2 giờ. Cả chuyến đi 240 km trong 5 giờ, trung bình 48 km/h.|The two legs take three and two hours. Divide 240 km by five hours to get 48 km/h.`.split('\n').map(x => x.split('|'));
const hints = `Thử xoay hàng dọc rồi căn hai đầu cùng một vạch.|Turn the vertical row and align the starting ends.
Đường cuối có nhất thiết phải đi qua giao điểm hai đường đầu không?|Must the final cut pass through the intersection of the first two?
Thử trượt một khung 2 × 2 trên lưới. Đừng quên khung ngoài.|Slide a two-by-two frame across the grid. Remember the outside border.
So vị trí 2 và 5 với mẫu đầy, trống, đầy, trống, đầy, trống.|Compare positions 2 and 5 with full, empty, full, empty, full, empty.
Lật hai đồng cùng mặt thì số mặt sấp thay đổi bao nhiêu? Hai đồng khác mặt thì sao?|How does the number of tails change if the coins match? What if they differ?
Có viên kẹo nào ra khỏi nhóm ba bạn không?|Did any sweets leave the group?
Từ ghế 1 đến 18 có mấy nhóm đủ ba chiếc?|How many complete groups of three fit into the first eighteen seats?
Thay một thừa số bằng 1000 − 1.|Rewrite one factor as 1000 − 1.
Tách đường đi thành hai chặng, trước và sau điểm vàng.|Count routes to the golden dot and routes from there separately.
Mỗi chiều mất bao lâu? Cộng thời gian trước khi chia.|How long does each leg take? Add the times first.
Viết đủ bốn cặp theo thứ tự màu rồi bỏ cặp không được giữ.|List all four ordered pairs, then cross out the excluded pair.
Nếu tiến một ngày là nhân đôi thì lùi một ngày làm phép gì?|If going forward doubles the area, what does going back one day do?
Khi ghép thêm một ô vuông, cạnh nào đã có sẵn?|Which side is already there when you add a square?
Vẽ một chấm cho mỗi tiếng. Đếm khoảng trống giữa các chấm.|Draw a dot for each chime. Count the spaces between dots.
Muốn đổi hai đồng ngoài cùng, bắt buộc phải dùng những cặp nào?|Which pairs must you flip to change the two ends?
Thử cho đường cuối cắt ba đường trước ở ba điểm khác nhau.|Try crossing the first three lines at three distinct points.
Viết 999 thành 1000 − 1 rồi tính nhẩm.|Write 999 as 1000 − 1 and multiply.
Hai chiều dài bằng nhau. Thời gian đi mỗi chiều có bằng nhau không?|The distances match. Do the times match too?`.split('\n').map(x=>x.split('|'));
const bonus = {sticks:'squares',cake:'four-cuts',coins:'four-coins',digit:'product',speed:'return',seats:'bell'};
const groups = [['Đánh lừa đôi mắt','Trick your eyes'],['Thử ngay trên bàn','Tabletop puzzles'],['Giải mã quy luật','Crack the pattern'],['Bẫy trực giác','Think twice'],['Đố lại người thân','Challenge the family'],['Thử thêm một bước','One step further']];
const more = require('./family-more');
for(const row of more.rows){
 puzzles.push(row.slice(0,11));
 hints.push(row.slice(11,13));
}
groups.push(...more.topics);
Object.assign(bonus,{corner:'diamond',flowers:'fold',fold:'corner',stack:'dice',marbles:'rice',rice:'marbles',table:'ages',reverse:'wrong',wrong:'reverse',race:'rank',rank:'race',cloth:'ribbon',boxes:'oranges',socks:'cards',garden:'odd-garden',paint:'corners',loop:'fold',tubes:'garden',labels:'boxes',tower:'gears',minutes:'mirror',gears:'tower',cards:'dice',diamond:'fraction',fraction:'diamond',mirror:'minutes',ribbon:'cloth',dice:'cards',corners:'paint'});
const root = l => l === 'vi' ? 'vi/do-ca-nha' : 'family-quiz';
function figure(id, en, reveal) {
 const k='#103f3d',g='#138778',y='#ffd352',red='#d94c37',blue='#2662a6';
 const text=(x,h,s,n=18,c=k)=>`<text x="${x}" y="${h}" fill="${c}" font-weight="700" font-size="${n}" text-anchor="middle">${s}</text>`;
 const rect=(x,t,w,h,c,r=6)=>`<rect x="${x}" y="${t}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const line=(x,t,b,h,c=k,w=3)=>`<path d="M${x} ${t} L${b} ${h}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const ball=(x,t,r,c)=>`<circle cx="${x}" cy="${t}" r="${r}" fill="${c}"/>`;
 const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const grid=(x,t,n,s)=>times(n+1,i=>line(x+i*s,t,x+i*s,t+n*s)+line(x,t+s*i,x+n*s,t+s*i));
 const coin=(x,t,face,c=y)=>ball(x,t,27,k)+ball(x,t-2,25,c)+text(x,t+5,face?(en?'H':'N'):(en?'T':'S'),20);
 let a='';
 switch(id){
 default:a=more.art(id,en,reveal,{text,rect,line,ball,times,k,g,y,red,blue});break;
case 'squares':{
  const n=reveal?5:3;
  a=times(n,j=>{const x=180-n*31+62*j;return line(x+4,74,x+58,74,g,7)+line(x+4,136,x+58,136,g,7)+line(x,79,x,131,j?red:g,7)+text(x+31,112,j+1,16)})+line(180+n*31,79,180+n*31,131,g,7)+text(180,181,reveal?'4 + 3 + 3 + 3 + 3':'10',22);break;
 }
 case 'bell':{
  const count=reveal?12:6, gap=308/(count-1);
  a=text(180,55,en?'Chimes':'Tiếng chuông')+line(26,112,334,112,g,3)+times(count,j=>ball(26+j*gap,112,8,g)+text(26+j*gap,91,j+1,13))+
  text(180,166,reveal?'11 × 2 s = 22 s':'10 s',23);break;
 }
 case 'four-coins':a=times(4,i=>`<g data-fqcoin="${i}">${coin(57+82*i,95,i===1||i===2)}</g>`+text(57+82*i,146,i+1,14))+text(180,190,en?'H = heads   ·   T = tails':'N = ngửa   ·   S = sấp',16);break;
 case 'four-cuts':a=ball(180,112,98,k)+ball(180,112,95,y);
 if(reveal)a+='<clipPath id="disk"><circle cx="180" cy="112" r="96"/></clipPath><g clip-path="url(#disk)">'+line(80,81,280,81)+line(100,12,260,212)+line(260,12,100,212)+line(128,10,128,213,red,4)+'</g>';break;
 case 'product':a=text(180,80,'998 × 999',35)+times(6,i=>rect(16+i*55,108,50,66,i===2?y:'#d9eae4')+text(41+i*55,152,(reveal?'997002':'99?002')[i],30));break;
 case 'return':a=text(180,48,'40 km/h'+(reveal?'   ·   3 h':''),22)+line(42,72,315,72,g,6)+text(316,81,'›',34,g)+text(180,118,'120 km',19)+line(42,150,315,150,red,6)+text(43,159,'‹',34,red)+text(180,192,'60 km/h'+(reveal?'   ·   2 h':''),22);break;

 case 'sticks':a=times(6,i=>rect(72+i*36,reveal?123:193,35,10,g,4))+times(5,i=>reveal?rect(72+i*36,79,35,10,red,4):rect(175,13+36*i,10,35,red,4));if(reveal)a+=text(162,64,'5')+text(180,161,'6');break;
 case 'cake':a=ball(180,112,97,'#d88739')+ball(180,112,89,y)+times(8,i=>ball(180+67*Math.cos(.4+i*Math.PI/4),112+67*Math.sin(.4+i*Math.PI/4),9,red));if(reveal)a+='<clipPath id="slice"><circle cx="180" cy="112" r="97"/></clipPath><g clip-path="url(#slice)">'+line(80,81,280,81)+line(100,12,260,212)+line(260,12,100,212)+'</g>';break;
 case 'grid':a=grid(87,19,3,62);if(reveal)a+=times(4,i=>`<rect x="${89+i%2*62}" y="${21+(i>>1)*62}" width="120" height="120" fill="none" stroke="${[red,g,blue,'#9346aa'][i]}" stroke-width="5" rx="7"/>`);break;
 case 'cups':a=times(6,i=>{let x=13+i*57;return rect(x,57,48,102,k)+rect(x+3,60,42,96,'#fff')+((reveal?i%2===0:i<3)?rect(x+4,66,40,89,'#38b6d8'): '')+text(x+24,184,i+1)});if(reveal)a+=text(180,40,'2  →  5',25);break;
 case 'coins':a=times(3,i=>`<g data-fqcoin="${i}">${coin(86+94*i,100,i!==1)}</g>`)+text(180,168,en?'H = heads    ·    T = tails':'N = ngửa    ·    S = sấp',16);break;
 case 'candy':a=times(3,i=>rect(14+114*i,51,104,119,'#d9eae4',18)+times(4,j=>ball(46+i*114+j%2*40,88+(j>>1)*42,16,[red,blue,g][i])));if(reveal)a+=text(180,203,'4 + 4 + 4 = 12');break;
 case 'seats':a=times(9,i=>{let x=18+110*(i%3),t=6+71*Math.floor(i/3),n=i<6?i+1:i+13;return rect(x,t,102,59,i>6&&!reveal?k:i%3===2?blue:red,13)+text(x+51,t+36,i>6&&!reveal?n+' ?':n,20,'white')});break;
 case 'digit':a=text(180,80,'999 × 999',35)+times(6,i=>rect(16+i*55,108,50,66,i===2?y:'#d9eae4')+text(41+i*55,152,(reveal?'998001':'99?001')[i],30));break;
 case 'paths':a=grid(94,24,2,86)+text(73,202,'A')+text(286,32,'B');if(reveal)a+='<path d="M94 196h86v-86H94z M180 110h86V24h-86z" stroke="#158675" stroke-width="6" fill="none"/>';a+=ball(180,110,11,y);break;
 case 'speed':a=text(180,48,'30 km/h'+(reveal?'   ·   2 h':''),22)+line(42,72,315,72,g,6)+text(316,81,'›',34,g)+text(180,118,'60 km',19)+line(42,150,315,150,red,6)+text(43,159,'‹',34,red)+text(180,192,'60 km/h'+(reveal?'   ·   1 h':''),22);break;
 case 'toss':a=times(4,i=>{let x=62+i%2*172,t=51+Math.floor(i/2)*81;return coin(x,t,i<2)+coin(x+60,t,i%2===0,'#8edecb')+(i===3?line(x-23,t+27,x+83,t-29,red,6):'')})+text(180,201,en?'H = heads    ·    T = tails':'N = ngửa    ·    S = sấp',16);break;
 case 'pond':a=rect(34,19,292,152,'#acddea',18)+times(reveal?8:16,i=>ball(53+i%8*36,59+Math.floor(i/8)*70,17,g))+text(180,202,(en?'Day ':'Ngày ')+(reveal?29:30));break;
 }
 return '<svg viewBox="0 0 360 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+a+'</svg>';
}
module.exports=function buildFamily({lang,put,shell,relDir,esc}){
 const en=lang==='en',n=+en,base=root(lang),other=root(en?'vi':'en'),label=en?'Family puzzles':'Đố cả nhà';
 const say=(v,e)=>en?e:v;
 function page(suffix,title,description,body){
  const dir=base+suffix,altDir=other+suffix;
  put(lang,dir,altDir,shell({lang,dir,altDir,title:title+' | LemonMath',description,styles:['assets/family-quiz.css'],scripts:['assets/family-quiz.js'],body:'<article class="fq">'+body+'</article>',math:false}));
 }
 const hub=say('Chọn một câu, đoán trước khi xem lời giải rồi gửi cho người thân thử sức.','Pick a puzzle, make a guess, then challenge your family.');
 page('',label,hub,'<div class="fq-head"><strong>LEMONMATH / '+puzzles.length+' '+say('CÂU ĐỐ','PUZZLES')+'</strong><h1>'+label+'</h1><p>'+hub+'</p></div><nav>'+groups.map((g,i)=>'<a href="#t'+i+'">'+g[n]+'</a>').join('')+'</nav>'+groups.map((g,i)=>'<section id="t'+i+'"><h2>'+g[n]+'</h2><div class="fq-cards">'+puzzles.slice(3*i,3*i+3).map(r=>'<a href="'+relDir(base,base+'/'+r[0])+'">'+figure(r[0],en,false)+'<small>'+say('Lớp ','Grades ')+r[1]+'</small><b>'+r[2+n]+' →</b></a>').join('')+'</div></section>').join(''));
 puzzles.forEach((r,i)=>{
  const [id,grade]=r,dir=base+'/'+id,t=r[2+n],q=r[4+n],opts=r[6+n].split(';'),next=puzzles[(i+1)%puzzles.length];
  const count = id==='four-coins'?4:id==='coins'?3:0;
  const flip=count?'<div class="fq-flips">'+Array.from({length:count-1},(_,j)=>'<button data-flip="'+j+'">'+say('Lật ','Flip ')+(j+1)+' + '+(j+2)+'</button>').join('')+'<button data-reset>'+say('Xếp lại','Reset')+'</button><output aria-live="polite"></output></div>':'';
  const extra=puzzles.find(row=>row[0]===bonus[id]);
  const challenge=extra?'<a class="fq-extra" href="'+relDir(dir,base+'/'+extra[0])+'">'+say('Đã xem video? Đố tiếp','Seen the video? Try')+' · '+extra[2+n]+' →</a>':'';
  page('/'+id,t,q,`<a class="fq-back" href="${relDir(dir,base)}#t${Math.floor(i/3)}">← ${label}</a>
  <div class="fq-play" data-correct="${r[8]}" data-en="${n}"><small>${groups[Math.floor(i/3)][n]} · ${say('Lớp ','Grades ')+grade}</small>
  <h1>${t}</h1>${challenge}<p>${q}</p><div class="fq-art">${figure(id,en,false)}</div>${flip}
  <div class="fq-options">${opts.map((o,j)=>'<button data-pick="'+j+'">'+esc(o)+'</button>').join('')}</div>
  <div class="fq-help" role="status" hidden><b>${say('Thử nghĩ thêm nhé!','Try one more idea.')}</b> ${hints[i][n]} <button data-show>${say('Xem lời giải','Show solution')}</button></div>
  <div class="fq-answer" hidden><strong role="status"></strong><p>${r[9+n]}</p>${count?'':'<div class="fq-art">'+figure(id,en,true)+'</div>'}<button data-retry>${say('Đố người tiếp theo','Let someone else try')}</button></div>
  ${more.picture(id,en)}
  <div class="fq-end"><button data-share>${say('Sao chép link đố bạn','Copy challenge link')}</button><a href="${relDir(dir,base+'/'+next[0])}">${say('Câu tiếp','Next puzzle')} →</a></div><output data-copied aria-live="polite"></output>
  <noscript><details><summary>${say('Xem đáp án','Show answer')}</summary>${opts[+r[8]]} · ${r[9+n]}</details></noscript></div>`);
 });
};
