'use strict';
// Each row pairs the Vietnamese lesson with its English version. The same
// mathematical diagram and source identifier are shared by both pages.
const items = [
  ['7227023792332148011', 'x⁴ + y⁴ = 1000',
   ['Biết tổng hai lũy thừa, có biết tổng hai số?', 'Nếu cả hai số đều dương, bạn có chắc chỉ có một tổng?', 'Với x và y là số thực thỏa mãn đẳng thức trên, hãy xác định xem x + y có duy nhất hay không.', 'Thử cho x và y bằng nhau. Sau đó đặt y = 1 và tìm x dương.', 'Tổng x + y không duy nhất.',
    'Chọn x = y = ⁴√500. Mỗi lũy thừa bậc bốn bằng 500, nên tổng hai lũy thừa là 1000. Vì 4⁴ = 256 < 500 nên x + y > 8.',
    'Chọn x = ⁴√999 và y = 1. Ta vẫn có 999 + 1 = 1000. Vì 6⁴ = 1296 > 999 nên x + y < 7.',
    'Hai tổng nằm ở hai phía của khoảng từ 7 đến 8. Ngay cả khi chỉ xét hai số dương, ta vẫn có hai kết quả khác nhau.'],
   ['Can two fourth powers pin down a sum?', 'Would requiring both numbers to be positive settle the question?', 'For real x and y satisfying the equation, is x + y unique?', 'Try equal positive numbers, then set y = 1 and find a positive x.', 'The sum is not unique.',
    'Take x = y = ⁴√500. The fourth powers add to 1000. Since 4⁴ = 256 < 500, the sum x + y exceeds 8.',
    'Take x = ⁴√999 and y = 1. Again the fourth powers add to 1000. Since 6⁴ = 1296 > 999, this sum is below 7.',
    'The two sums differ even though all four numbers used are positive.']],
  ['7228174212438117678', '',
   ['Năm diện tích có đủ để tìm hai cạnh?', 'Biết diện tích từng mảnh của chiếc chong chóng, bạn có thể đoán được kích thước khung ngoài?', 'Hình chữ nhật gồm năm hình chữ nhật nhỏ có diện tích như hình, tính bằng cm². Có xác định được chiều dài và chiều rộng không?', 'Nếu kéo hình rộng gấp đôi, phải thay đổi chiều cao thế nào để giữ nguyên diện tích từng ô?', 'Diện tích là 236 cm². Hai kích thước chưa xác định.',
    'Cộng diện tích năm mảnh được 56 + 60 + 68 + 48 + 4 = 236 cm². Ta chỉ biết tích hai kích thước của khung.',
    'Từ một cách ghép đúng, nhân mọi độ dài ngang với 2 và chia mọi độ dài dọc cho 2. Ô rộng a, cao b trở thành ô rộng 2a, cao b/2. Diện tích vẫn bằng ab và các cạnh vẫn khớp nhau.',
    'Ta có thể thay 2 bằng bất kỳ hệ số dương nào, nên có vô số kích thước. Ô giữa có diện tích 4 cm² nhưng đề chưa cho nó là hình vuông.'],
   ['Can five areas determine two sides?', 'Can the areas of the five pinwheel tiles tell you the frame dimensions?', 'Five rectangles fill the large rectangle. All the areas shown are in cm². Are the side lengths determined?', 'Double every width. What must happen to the heights to keep every area unchanged?', 'The total area is 236 cm². The side lengths are not unique.',
    'Adding the five areas gives 56 + 60 + 68 + 48 + 4 = 236 cm². This fixes the product of the dimensions.',
    'Double all widths and halve all heights. Each tile changes from a by b to 2a by b/2. Its area stays ab, and all edges still fit together.',
    'Any positive scale factor and its reciprocal work. The central tile has area 4 cm² but is not specified to be a square.']],
  ['7236303850448391470', '',
   ['Hình vuông giữa hai dải giấy', 'Hai thước đo cùng đi qua hình vuông. Liệu có đủ để tìm diện tích của nó?', 'Ba phần có cùng chiều cao. Phần giữa là hình vuông. Hai đoạn được đánh dấu dài 9 cm và 12 cm. Diện tích hình vuông có duy nhất không?', 'Chọn cạnh hình vuông trước, rồi tìm bề rộng mỗi dải giấy còn lại.', 'Có nhiều đáp án, chẳng hạn 25 cm² và 49 cm².',
    'Gọi cạnh hình vuông là s cm. Dải trái rộng 9 − s, dải phải rộng 12 − s. Cả hai đều dương với mọi s thỏa 0 < s < 9.',
    'Chọn s = 5. Ba phần rộng 4, 5 và 7 cm. Hai thước đo chỉ 4 + 5 = 9 và 5 + 7 = 12. Diện tích là 5² = 25 cm².',
    'Chọn s = 7. Ba phần rộng 2, 7 và 5 cm. Vẫn có 2 + 7 = 9 và 7 + 5 = 12. Diện tích nay là 7² = 49 cm².',
    'Nếu biết chiều rộng cả khung là L cm, ta sẽ tìm được s = 21 − L vì hai thước đo đã tính phần giữa hai lần.'],
   ['The square between two strips', 'Two measurements overlap on a square. Do they fix its area?', 'The three pieces have the same height. The middle piece is a square. The marked spans are 9 cm and 12 cm. Is its area unique?', 'Pick a side length first and work out both remaining widths.', 'Several areas work, including 25 cm² and 49 cm².',
    'Let s cm be the side of the square. The two strips are 9 − s and 12 − s cm wide. Both are positive whenever 0 < s < 9.',
    'For s = 5, the widths are 4, 5 and 7 cm. The spans are 4 + 5 = 9 and 5 + 7 = 12. The area is 25 cm².',
    'For s = 7, the widths are 2, 7 and 5 cm. The spans are still 9 and 12, but the area is 49 cm².',
    'Knowing the full width L in centimetres would give s = 21 − L because the two measurements count the square twice.']],
  ['7217726789106388266', '<span class="cs-frac"><span>6⁹ × 120 + 4⁶ × 9⁵</span><span>3¹² × 8⁴ − 6¹¹</span></span>',
   ['Rút gọn mà không cần máy tính', 'Bạn có thể làm các số mũ lớn biến mất trước khi nhân không?', 'Tính giá trị phân số trên mà không khai triển các lũy thừa lớn.', 'Đổi 4, 8 và 9 thành lũy thừa của 2 hoặc 3. Tìm một lũy thừa của 6 trong mỗi tích.', 'Giá trị của phân số là 4/5.',
    'Ở tử số, 4⁶ × 9⁵ = 2¹² × 3¹⁰ = 4 × 6¹⁰ = 24 × 6⁹. Vậy tử số bằng (120 + 24) × 6⁹ = 144 × 6⁹.',
    'Ở mẫu số, 3¹² × 8⁴ = 3¹² × 2¹² = 6¹². Vì thế mẫu bằng 6¹² − 6¹¹ = 5 × 6¹¹.',
    'Chia cả tử và mẫu cho 6⁹ được 144/(5 × 36) = 144/180 = 4/5.'],
   ['Cancel the powers before multiplying', 'Can you make the large exponents disappear first?', 'Evaluate the fraction without expanding the large powers.', 'Write 4, 8 and 9 as powers of 2 or 3, then look for powers of 6.', 'The value is 4/5.',
    'In the numerator, 4⁶ × 9⁵ = 2¹² × 3¹⁰ = 4 × 6¹⁰ = 24 × 6⁹. So the numerator is 144 × 6⁹.',
    'In the denominator, 3¹² × 8⁴ = 3¹² × 2¹² = 6¹². Subtracting 6¹¹ leaves 5 × 6¹¹.',
    'Divide top and bottom by 6⁹ to get 144/(5 × 36) = 4/5.']],
  ['7219271590616255787', '',
   ['Góc ở trung điểm đáy', 'Hai góc ở đáy là 15° và 30°. Hạ một đường cao, bạn có thấy tam giác cân nào không?', 'Trong tam giác ABC, góc A bằng 15°, góc C bằng 30° và M là trung điểm AC. Tính góc BMC.', 'Hạ BH vuông góc với AC. So sánh hiệu AH − CH với hai lần chiều cao BH.', 'Góc BMC bằng 45°.',
    'Đặt BH = h. Hai tam giác vuông cho AH = h/tan 15° và CH = h/tan 30° = h√3.',
    'Từ tan(45° − 30°) = (√3 − 1)/(√3 + 1) = 2 − √3, suy ra AH = (2 + √3)h. Vậy AH > CH, nên H nằm giữa M và C.',
    'Do M là trung điểm, MH = (AH − CH)/2 = h = BH. Tam giác BMH vuông cân tại H nên góc BMH bằng 45°. Hai tia MH và MC trùng nhau.'],
   ['An angle at the midpoint', 'With 15° and 30° at the base, can an altitude reveal an isosceles triangle?', 'In triangle ABC, angle A is 15°, angle C is 30° and M bisects AC. Find angle BMC.', 'Drop altitude BH to AC. Compare AH − CH with twice BH.', 'Angle BMC is 45°.',
    'Write BH = h. The right triangles give AH = h/tan 15° and CH = h/tan 30° = h√3.',
    'Since tan(45° − 30°) = (√3 − 1)/(√3 + 1) = 2 − √3, we have AH = (2 + √3)h. Hence H lies between M and C.',
    'The midpoint gives MH = (AH − CH)/2 = h = BH. Triangle BMH is right isosceles at H, so angle BMH is 45°. Rays MH and MC coincide.']],
  ['7222600676432432426', '',
   ['Tam giác nằm giữa ba mảnh ghép', 'Ba góc có diện tích 56, 70 và 42 cm². Làm sao tìm phần ở giữa khi chưa biết hai cạnh ngoài?', 'Trong hình chữ nhật ABCD, E thuộc DC, F thuộc BC. Các tam giác ADE, ABF và ECF có diện tích lần lượt là 56, 70 và 42 cm². Tính diện tích AEF.', 'Gọi S là diện tích cả khung. So sánh hai lần diện tích mỗi tam giác góc với S để tìm tỉ số cạnh.', 'Diện tích AEF bằng 112 cm².',
    'Hai lần diện tích ADE bằng AD × DE = 112, còn AB × BF = 140. Chia cho S = AD × DC = AB × BC, ta có DE/DC = 112/S và BF/BC = 140/S.',
    'Do đó EC/DC = (S − 112)/S và FC/BC = (S − 140)/S. Tích hai tỉ số này là (EC × FC)/S = 84/S, vì diện tích ECF bằng 42.',
    'Nhân với S² được (S − 112)(S − 140) = 84S. Khai triển rồi đặt nhân tử cho S² − 336S + 15680 = (S − 56)(S − 280) = 0.',
    'Cả khung lớn hơn tổng ba mảnh là 168 cm² nên chỉ có S = 280. Trừ ba tam giác góc, còn 280 − 168 = 112 cm².'],
   ['The triangle between three corners', 'Can three corner areas reveal the missing piece without any side lengths?', 'In rectangle ABCD, E lies on DC and F on BC. Triangles ADE, ABF and ECF have areas 56, 70 and 42 cm² respectively. Find the area of AEF.', 'Let S be the whole area. Divide twice each corner area by S to get side ratios.', 'Triangle AEF has area 112 cm².',
    'Twice the first two areas give AD × DE = 112 and AB × BF = 140. Divide by S to obtain DE/DC = 112/S and BF/BC = 140/S.',
    'Hence EC/DC = (S − 112)/S and FC/BC = (S − 140)/S. Their product is (EC × FC)/S = 84/S because ECF has area 42.',
    'Multiplying by S² gives (S − 112)(S − 140) = 84S. Rearranging gives S² − 336S + 15680 = (S − 56)(S − 280) = 0.',
    'The three corners already cover 168 cm², so S = 280. Subtracting the corners leaves 280 − 168 = 112 cm².']],
  ['7224034237043723566', '5<sup>5<sup>5<sup>5</sup></sup></sup>　?　9<sup>9<sup>9</sup></sup>',
   ['Tháp bốn số 5 và tháp ba số 9', 'Một bên có cơ số lớn hơn, bên kia lại thêm một tầng. Bạn chọn bên nào?', 'So sánh hai tháp lũy thừa. Tính từ trên xuống, ví dụ tháp ba số 9 là 9 mũ (9 mũ 9).', 'Vì 5² > 9, hãy xem số mũ bên trái có lớn hơn hai lần số mũ bên phải không.', 'Tháp bốn số 5 lớn hơn.',
    'Đặt A = 5^(5⁵) = 5³¹²⁵ và B = 9⁹. Hai số cần so sánh là 5^A và 9^B.',
    'Ta có A > 5²⁰ = 25¹⁰ > 9¹⁰ = 9B > 2B. Như vậy số mũ bên trái còn lớn hơn hai lần số mũ bên phải.',
    'Suy ra 5^A > 5^(2B) = 25^B > 9^B. Việc ghép hai số 5 thành 25 giúp ta so sánh ở cùng số mũ B.'],
   ['Four fives or three nines?', 'One tower has a larger base. The other has an extra level. Which wins?', 'Compare the two power towers. Read from the top down, so the right tower means 9 raised to (9 raised to 9).', 'Since 5² > 9, check whether the exponent on the left exceeds twice the one on the right.', 'The tower of four fives is larger.',
    'Let A = 5^(5⁵) = 5³¹²⁵ and B = 9⁹. We are comparing 5^A and 9^B.',
    'Now A > 5²⁰ = 25¹⁰ > 9¹⁰ = 9B > 2B.',
    'Therefore 5^A > 5^(2B) = 25^B > 9^B. Pairing factors of 5 lets us use the same exponent B.']],
  ['7226280533028818222', '2¹⁴²　?　9⁴⁵',
   ['Số mũ lớn hơn có thắng không?', 'Một bên có số mũ 142, bên kia chỉ có 45. Bạn chọn số nào?', 'So sánh 2¹⁴² và 9⁴⁵ mà không tính trọn hai lũy thừa.', 'Đổi 9⁴⁵ thành 3⁹⁰. So sánh 3¹² và 2¹⁹ rồi xem còn dư bao nhiêu thừa số ở mỗi bên.', '9⁴⁵ lớn hơn 2¹⁴².',
    'Ta có 9⁴⁵ = (3²)⁴⁵ = 3⁹⁰. Thử một nhóm nhỏ được 3¹² = 531 441 > 524 288 = 2¹⁹.',
    'Nâng hai vế dương lên lũy thừa bảy được 3⁸⁴ > 2¹³³. Vì 90 − 84 = 6 và 142 − 133 = 9, ta còn phải so sánh 3⁶ và 2⁹.',
    'Ta có 3⁶ = 729 > 512 = 2⁹. Nhân hai bất đẳng thức cùng chiều với các vế dương được 3⁸⁴ × 3⁶ > 2¹³³ × 2⁹. Vậy 9⁴⁵ = 3⁹⁰ > 2¹⁴².'],
   ['Does the larger exponent win?', 'One exponent is 142 and the other is only 45. Which power would you pick?', 'Compare 2¹⁴² and 9⁴⁵ without evaluating either in full.', 'Write 9⁴⁵ as 3⁹⁰. Compare 3¹² with 2¹⁹, then count the remaining factors.', '9⁴⁵ is larger than 2¹⁴².',
    'We have 9⁴⁵ = (3²)⁴⁵ = 3⁹⁰. One smaller comparison gives 3¹² = 531,441 > 524,288 = 2¹⁹.',
    'Raise both positive sides to the seventh power to obtain 3⁸⁴ > 2¹³³. This leaves 90 − 84 = 6 factors of 3 and 142 − 133 = 9 factors of 2.',
    'Since 3⁶ = 729 > 512 = 2⁹, multiplying the positive inequalities gives 3⁸⁴ × 3⁶ > 2¹³³ × 2⁹. Thus 9⁴⁵ = 3⁹⁰ > 2¹⁴².']],
  ['7226334004935462186', '',
   ['Đường cao trong hình vuông', 'Một đoạn xiên khó đo có thể tìm được bằng cách đếm phần diện tích còn lại.', 'Hình vuông ABCD cạnh 50 cm. M và N lần lượt là trung điểm của AB và AD. Hạ MH vuông góc với NC tại H. Tính MH.', 'Lấy diện tích hình vuông trừ ba tam giác ở góc, rồi chọn NC làm đáy tam giác còn lại.', 'MH = 15√5 cm.',
    'Các đoạn AM, MB, AN và ND đều dài 25 cm. Tam giác AMN có diện tích 25 × 25 ÷ 2 = 312,5 cm². Mỗi tam giác MBC và NDC có diện tích 25 × 50 ÷ 2 = 625 cm².',
    'Diện tích MNC bằng 50² − 312,5 − 625 − 625 = 937,5 cm². Theo định lý Pythagore trong tam giác vuông NDC, NC = √(25² + 50²) = 25√5 cm.',
    'Vì NC × MH bằng hai lần diện tích MNC, ta được MH = 1875/(25√5) = 75/√5 = 15√5 cm.'],
   ['An altitude inside a square', 'Can an area calculation measure the sloping segment?', 'Square ABCD has side 50 cm. M and N are the midpoints of AB and AD. MH meets NC at a right angle at H. Find MH.', 'Subtract the three corner triangles, then take NC as the base of the triangle left over.', 'MH = 15√5 cm.',
    'AM, MB, AN and ND each measure 25 cm. Triangle AMN has area 312.5 cm². MBC and NDC each have area 25 × 50 ÷ 2 = 625 cm².',
    'The area of MNC is 50² − 312.5 − 625 − 625 = 937.5 cm². By Pythagoras in NDC, NC = √(25² + 50²) = 25√5 cm.',
    'The product NC × MH is twice the area of MNC. Thus MH = 1875/(25√5) = 75/√5 = 15√5 cm.']],
  ['7236303318807498026', '5<sup>a</sup> = 7<sup>b</sup> = 1225<br><span class="cs-frac"><span>ab</span><span>a + b</span></span> = ?',
   ['Hai số mũ và một phân số', 'Có cách nào tính tích chia cho tổng mà không cần tìm riêng a và b?', 'Cho a và b là số thực thỏa mãn đẳng thức trên. Tính ab/(a + b).', 'Hãy đảo phân số rồi thử viết cả 5 và 7 thành lũy thừa của 1225.', 'Giá trị cần tìm bằng 2.',
    'Vì 1225 > 1 nên a và b đều dương. Nghịch đảo của phân số cần tìm là (a + b)/(ab) = 1/a + 1/b.',
    'Từ giả thiết suy ra 5 = 1225^(1/a) và 7 = 1225^(1/b). Nhân hai đẳng thức với nhau được 35 = 1225^(1/a + 1/b).',
    'Mặt khác, 35² = 1225 nên 35 = 1225^(1/2). Hai lũy thừa bằng nhau có cùng cơ số lớn hơn 1 nên 1/a + 1/b = 1/2.',
    'Đảo lại được ab/(a + b) = 2. Kiểm tra nhanh bằng cách nhân 2 với 1/2, ta được 1.'],
   ['Two exponents and a fraction', 'Can you find the product divided by the sum without solving for each exponent?', 'Real numbers a and b satisfy the equation shown. Find ab/(a + b).', 'Take the reciprocal and write both 5 and 7 as powers of 1225.', 'The value is 2.',
    'Since 1225 > 1, both a and b are positive. The reciprocal is (a + b)/(ab) = 1/a + 1/b.',
    'We have 5 = 1225^(1/a) and 7 = 1225^(1/b). Multiplying gives 35 = 1225^(1/a + 1/b).',
    'Since 35² = 1225, we also have 35 = 1225^(1/2). Powers of the same base greater than one agree only when their exponents agree. Hence 1/a + 1/b = 1/2.',
    'Taking the reciprocal gives ab/(a + b) = 2. As a check, 2 times 1/2 is 1.']]
];
function diagram(n,title) {
 const frame = (x,y,w,h,c='#fff') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const line = (d,fill='none',extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
 const labels = rows=>rows.map(([x,y,t])=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#122d47" stroke="none" font-family="system-ui,sans-serif" font-size="18" font-weight="650">'+t+'</text>').join('');
 const mint='#96e5ca',gold='#ffe099',sky='#c6e3fe',peach='#ffd0b5',purple='#d6cffc';
 let h=240,s='';
 if(n===2){
   s=frame(20,24,144,112,sky)+frame(164,24,216,80,peach)+frame(200,104,180,108,purple)+frame(20,136,180,76,gold)+frame(164,104,36,32,mint)+labels([[92,86,56],[272,70,60],[290,165,68],[110,181,48],[182,127,4]]);
 } else if(n===3){
   s=frame(32,54,336,132,sky)+frame(122,54,132,132,mint)+line('M32 46V35H254V46 M122 194V205H368V194')+labels([[143,25,'9 cm'],[245,228,'12 cm'],[188,127,'? cm²']]);
 } else if(n===5){
   h=192;s=line('M25 140L264 76L375 140Z',sky)+line('M200 140L264 76')+line('M200 140h32A32 32 0 0 0 222.63 117.37Z',gold)+line('M109 134l6 12 M284 134l6 12')+labels([[24,168,'A'],[263,62,'B'],[377,168,'C'],[200,168,'M'],[144,134,'15°'],[304,134,'30°'],[243,131,'?']]);
 } else if(n===6){
   h=270;s=frame(34,32,332,200)+line('M34 32V232H166.8Z',sky)+line('M34 32H366V132Z',gold)+line('M166.8 232H366V132Z',peach)+line('M34 32L166.8 232L366 132Z',mint)+labels([[27,23,'A'],[373,23,'B'],[374,256,'C'],[26,256,'D'],[167,256,'E'],[382,138,'F'],[82,176,56],[271,69,70],[313,207,42],[185,137,'?']]);
 } else if(n===9){
   h=278;s=frame(90,30,220,220)+line('M200 30L90 140L310 250Z',sky)+line('M200 30L134 162','none','stroke="#ad235a" stroke-width="4"')+line('M139 152L149 157L144 167 M145 25V35 M255 25V35 M85 85H95 M85 195H95')+labels([[78,24,'A'],[322,24,'B'],[322,269,'C'],[78,269,'D'],[200,22,'M'],[73,145,'N'],[128,184,'H'],[177,111,'?'],[351,145,'50 cm']]);
 }
 return '<svg viewBox="0 0 400 '+h+'" style="display:block;width:100%;max-width:28rem;margin:auto" role="img" aria-label="'+title+'"><g stroke="#213953" stroke-width="2.2" stroke-linejoin="round">'+s+'</g></svg>';
}
module.exports = function scenery({vn, page, esc}) {
 const pick = (a,b)=>vn?a:b;
 const base='/'+pick('canh-dep','scenery');
 const series=pick('10 bài toán qua video','10 video challenges');
 const num=i=>String(i+1).padStart(2,'0');
 const styles='<style>.cs{font-size:1.06rem;line-height:1.65;padding:0 .25rem}.cs a{overflow-wrap:anywhere}.cs h1{font-size:clamp(1.56rem,5vw,2.1rem);line-height:1.25;margin:.65em 0}.cs p{margin:.85em 0}.cs .cs-task{color:#122d47;background:#f0f7fd;border-radius:18px;padding:1rem;text-align:center;margin:1rem 0;font-size:clamp(1rem,4.8vw,1.55rem);font-weight:650}.cs-task sup{font-size:.79em;line-height:1}.cs-frac{display:inline-grid;vertical-align:middle;text-align:center}.cs-frac span:first-child{border-bottom:2px solid currentColor}.cs details{border:1px solid #83a4b891;border-radius:14px;margin:1rem 0;padding:0 1em}.cs summary{padding:.8em 0;font-weight:700;cursor:pointer}.cs .cs-answer{border-left:4px solid #13a886;padding-left:.85em;font-weight:700}.cs .cs-card{display:flex;text-decoration:none;align-items:center;gap:1rem;padding:.9em .4em;border-bottom:1px solid #96b4c280;font-weight:650}.cs-card b{background:#d5f4e6;color:#115346;padding:.25em .55em;border-radius:9px}.cs .cs-next{display:block;margin-top:1.1em;font-weight:700}.cs small{display:block;margin:1em 0}</style>';
 const wrap=s=>styles+'<div class="cs">'+s+'</div>';
 const titles=items.map(row=>row[vn?2:3][0]);
 const intro=pick('Chọn một bài, thử tự giải rồi mở gợi ý hoặc xem từng bước tính.','Choose a challenge, try it, then open a hint or the worked solution.');
 page(base,series,intro,wrap('<a href="../">← '+pick('Câu đố video','Video puzzles')+'</a><h1>'+series+'</h1><p>'+intro+'</p>'+titles.map((t,i)=>'<a class="cs-card" href="'+num(i)+'/"><b>'+num(i)+'</b>'+esc(t)+'</a>').join('')));
 items.forEach((row,i)=>{
   const [video,formula]=row;
   const [title,lead,task,hint,answer,...steps]=row[vn?2:3];
   const creator=i<3?'hilaryedna':'vivianamity';
   const next=(i+1)%items.length;
   const src='https://www.tiktok.com/@'+creator+'/video/'+video;
   page(base+'/'+num(i),title,lead,wrap(
     '<a href="../">← '+series+'</a><small>'+pick('Bài ','Challenge ')+num(i)+' / 10</small><h1>'+esc(title)+'</h1><p>'+esc(lead)+'</p>'+
     '<div class="cs-task">'+(formula||diagram(i+1,esc(title)))+'</div><p>'+esc(task)+'</p>'+
     '<details><summary>'+pick('Mở gợi ý','Show a hint')+'</summary><p>'+esc(hint)+'</p></details>'+
     '<details open><summary>'+pick('Lời giải từng bước','Worked solution')+'</summary>'+
     steps.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p class="cs-answer">'+esc(answer)+'</p></details>'+
     '<small>'+pick('Đề phỏng theo ','Question adapted from ')+'<a href="'+src+'" rel="noopener noreferrer">@'+creator+' · TikTok</a></small>'+
     '<a class="cs-next" href="../'+num(next)+'/">'+pick('Bài tiếp theo','Next challenge')+' → '+esc(titles[next])+'</a>'));
 });
 return '<a class="cs-series" style="display:block;font-weight:700;padding:1em 0" href="'+base.slice(1)+'/">'+series+' →</a>';
};
