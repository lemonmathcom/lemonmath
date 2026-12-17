'use strict'
const f = v => typeof v === 'number' ? String(+v.toFixed(9)).replace('.', ',') : v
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
    C("Bút chì ngắn đi", "Mỗi lần gọt, bút ngắn đi vài phần tư xăng-ti-mét. Viết sự thay đổi bằng số hữu tỉ có dấu thế nào?", "Phần bút bị gọt", [1,2,3], (x,i) => {
      return [`${f(x)}/4 cm`, L(0,-x/4,-1,1),
        `Từ mốc 0, mỗi phần tư xăng-ti-mét bị mất làm mũi tên đi sang trái.`,
        `Lấy chiều dài tăng làm chiều dương. Gọt ngắn đi thì dùng dấu âm.`,
        `Mỗi phần là 1/4 cm. Gọt ${f(x)} phần nên độ thay đổi là −${f(x)}/4 = −${f(x/4)} cm.`,
        `Ghi −${f(x/4)} cm vào cột thay đổi. Số âm chỉ phần giảm, còn bản thân cây bút vẫn có độ dài dương.`
      ]
    }),
    C("Điểm cộng trò chơi", "Mỗi ngôi sao thưởng 0,2 điểm. Có thể ghi tổng điểm thưởng thành phân số nào để so với mốc nửa điểm?", "Số sao", [1,2,4], (x,i) => {
      return [`${f(x)} sao`, D(x,0,'star'),
        `Mỗi sao xanh đại diện cho một lần cộng 0,2 điểm.`,
        `Viết 0,2 thành 2/10 rồi rút gọn thành 1/5. Đó là một số hữu tỉ.`,
        `Nhận ${f(x)} sao thì được ${f(x)} × 1/5 = ${f(x)}/5 điểm. Quy đồng với 1/2 thành ${f(2*x)}/10 và 5/10.`,
        `Em ${f(x<3?'chưa đạt':'đã vượt')} mốc nửa điểm vì ${f(2*x)} ${f(x<3?'<':'>')} 5. Đây là điểm thưởng nên ghi dấu cộng.`
      ]
    }),
  ],
  "rational-number-operations": () => [
    C("Pha nước màu", "Bình đang có 3/4 lít nước màu. Em pha thêm nước rồi chia đều cho 3 bàn. Mỗi bàn được bao nhiêu lít?", "Nước pha thêm", [1,2,3], (x,i) => {
      return [`${f(x)}/4 l`, B([3,x],'Có sẵn','Thêm'),
        `Mỗi đơn vị trên cột là 1/4 lít. Bình đã có 3 phần, thêm ${f(x)} phần.`,
        `Hai lượng cùng mẫu số nên cộng các tử số, giữ mẫu 4.`,
        `Tổng là (3 + ${f(x)})/4 = ${f(x+3)}/4 lít. Chia cho 3 tức nhân với 1/3, được ${f(x+3)}/12 lít mỗi bàn.`,
        `Đong ${f(x+3)}/12 lít vào mỗi bình nhỏ. Nhân lại với 3 sẽ có đủ ${f(x+3)}/4 lít ban đầu sau khi pha.`
      ]
    }),
    C("Nhiệt độ kho lạnh", "Kho đang ở −2,5 °C. Mỗi giờ nhiệt độ giảm đều 0,75 °C. Nhiệt kế sẽ chỉ gì nếu máy cứ chạy?", "Thời gian", [1,2,4], (x,i) => {
      const y=-2.5-.75*x
      return [`${f(x)} giờ`, L(-2.5,y,-6,0),
        `Mũi tên bắt đầu ở −2,5 và lùi về phía lạnh hơn trong ${f(x)} giờ.`,
        `Mỗi giờ giảm nên cộng thêm một số âm. Tính cả phần giảm trước.`,
        `Sau ${f(x)} giờ, mức thay đổi là (−0,75) × ${f(x)} = −${f(.75*x)} °C. Nhiệt độ mới bằng −2,5 − ${f(x*.75)} = ${f(y)} °C.`,
        `Ghi ${f(y)} °C. Cộng trở lại ${f(x*.75)} °C phải được −2,5 °C.`
      ]
    }),
  ],
  "powers-of-rational-numbers": () => [
    C("Ánh sáng qua kính", "Mỗi tấm kính màu chỉ cho 1/2 lượng sáng chiếu vào nó đi qua. Ban đầu có 80 đơn vị sáng. Đặt nhiều tấm nối tiếp thì còn bao nhiêu?", "Số tấm", [1,2,3], (x,i) => {
      const y=80/2**x
      return [`${f(x)} tấm`, B([80,y],'Ban đầu','Sau kính'),
        `Cột đầu là ánh sáng ban đầu. Cột sau là phần vượt qua ${f(x)} tấm kính.`,
        `Mỗi tấm cho một nửa lượng vừa đến đi tiếp nên mỗi lượt nhân 1/2.`,
        `Có ${f(x)} thừa số 1/2. Lượng đi qua là 80 × (1/2)^${f(x)} = 80 : ${f(2**x)} = ${f(y)}.`,
        `Sau kính còn ${f(y)} đơn vị sáng. Thử bỏ một tấm, ánh sáng sẽ gấp đôi mức này.`
      ]
    }),
    C("Nhịp tập chạy", "Ngày đầu Minh chạy 8 phút. Mỗi ngày sau, Minh dự tính chạy lâu gấp 1,5 lần ngày trước. Sau vài lần tăng, lịch tập ghi bao nhiêu phút?", "Số lần tăng", [1,2,3], (x,i) => {
      const y=8*1.5**x
      return [`${f(x)} lần`, P(...Array.from({length:x+1},(_,j)=>[j,8*1.5**j])),
        `Trục ngang đếm số lần tăng từ 0. Trục đứng ghi số phút, bắt đầu ở 8.`,
        `Mỗi lần dùng thời lượng của hôm trước làm mốc nên phải nhân lặp lại.`,
        `Sau ${f(x)} lần, số phút là 8 × (1,5)^${f(x)} = 8 × ${f(1.5**x)} = ${f(y)}.`,
        `Điền ${f(y)} phút cho ngày thứ ${f(x+1)}. Chia ${f(y)} cho 1,5 được ${f(y/1.5)} phút của ngày trước.`
      ]
    }),
  ],
  "operations-and-transposition": () => [
    C("Giá vé bơi theo nhóm", "Bốn bạn mua vé bơi cùng giá và thuê chung tủ giá 12 nghìn đồng. Nhìn tổng tiền trên phiếu, tìm giá mỗi vé.", "Tổng tiền", [92,112,132], (x,i) => {
      const y=(x-12)/4
      return [`${f(x)} nghìn`, B([x-12,12],'Bốn vé','Tủ đồ'),
        `Tổng hai cột là ${f(x)} nghìn đồng. Tủ đồ chỉ tính một lần.`,
        `Gọi giá một vé là a nghìn đồng. Nhân tiền vé với 4 trước rồi mới cộng phí tủ.`,
        `Từ 4a + 12 = ${f(x)}, trừ 12 hai vế được 4a = ${f(x-12)}. Chia tiếp cho 4 được a = ${f(y)}.`,
        `Ghi giá vé ${f(y)} nghìn đồng mỗi bạn. Thử lại 4 × ${f(y)} + 12 = ${f(x)} nghìn.`
      ]
    }),
    C("Mật mã số sách", "Có 5 ngăn, mỗi ngăn ban đầu có cùng số sách. Sau khi lấy 2 cuốn ở mỗi ngăn, còn lại một số cuốn. Lúc đầu mỗi ngăn có mấy cuốn?", "Sách còn lại", [15,25,40], (x,i) => {
      const y=x/5
      return [`${f(x)} cuốn`, G(x/5,5,x),
        `Mỗi hàng mô tả một ngăn sau khi lấy sách. Có 5 ngăn với tổng ${f(x)} cuốn.`,
        `Gọi số sách ban đầu mỗi ngăn là a. Mỗi ngăn còn a − 2 nên cả tủ còn 5(a − 2).`,
        `Từ 5(a − 2) = ${f(x)}, chia hai vế cho 5 được a − 2 = ${f(y)}. Cộng lại 2 được a = ${f(y+2)}.`,
        `Mỗi ngăn từng có ${f(y+2)} cuốn. Bớt 2 rồi nhân 5 sẽ trở về ${f(x)} cuốn.`
      ]
    }),
  ],
  "recurring-decimals": () => [
    C("Chia một phút phát thanh", "Một phút phát thanh chia đều cho các bạn. Mỗi bạn dùng bao nhiêu phần của một phút? Viết thập phân có hết không?", "Số bạn", [3,4,6], (x,i) => {
      return [`${f(x)} bạn`, W(1,x),
        `Hình tròn là một phút. Phần màu là lượt của một trong ${f(x)} bạn.`,
        `Mỗi bạn có 1/${f(x)} phút. Đặt phép chia 1 cho ${f(x)} rồi theo dõi số dư.`,
        `${f(['10 chia 3 được 3 dư 1. Hạ 0 lại được 10, vì vậy chữ số 3 lặp mãi.','10 chia 4 được 2 dư 2. Hạ 0 được 20, chia 4 được 5 dư 0 nên dừng.','10 chia 6 được 1 dư 4. Hạ 0 được 40, chia 6 được 6 dư 4 nên chữ số 6 lặp mãi.'][i])}`,
        `Số phút là ${f(['0,333…','0,25','0,1666…'][i])}. Để bấm giờ chính xác, chia 60 giây cho ${f(x)}, được ${f(60/x)} giây mỗi bạn.`
      ]
    }),
    C("Bảng ghép hạt vuông", "Mỗi hạt ghép là một ô vuông cạnh 1 cm. Em có thể dùng hết số hạt đã chọn để xếp thành bảng vuông kín, mỗi cạnh dài một số nguyên xăng-ti-mét không?", "Số hạt", [16,18,25], (x,i) => {
      const y=sqrt(x)
      return [`${f(x)} hạt`, B([floor(y)**2,x,ceil(y)**2],'Vuông bé','Diện tích','Vuông lớn'),
        `Cột giữa ghi diện tích ${f(x)} cm². Hai cột bên dùng các số chính phương sát nó, có thể trùng nhau.`,
        `Gọi cạnh là a cm. Vì a dương và a² = ${f(x)}, cạnh là căn bậc hai số học của ${f(x)}.`,
        `${f(i===1?'Ta có 4² = 16 < 18 < 25 = 5². Vậy 4 < √18 < 5.':'Ta có '+y+' × '+y+' = '+x+', suy ra √'+x+' = '+y+'.')}`,
        `${f(i===1?'Cạnh √18 cm là số vô tỉ vì 18 không phải số chính phương. Không thể xếp hết thành các hàng và cột vuông đều.':'Xếp '+y+' hàng, mỗi hàng '+y+' hạt. Bảng vuông có cạnh nguyên '+y+' cm.')}`
      ]
    }),
  ],
  "set-of-real-numbers": () => [
    C("Bước nhảy trên sân", "Mốc đích cách vạch chuẩn √5 m về bên phải. Một bạn nhảy tới một mốc thập phân trên cùng trục. Bạn đã vượt đích chưa?", "Vị trí dừng", [2.2,2.23,2.25], (x,i) => {
      return [`${f(x)} m`, L(2,x,2,2.3),
        `Mũi tên cho thấy đoạn từ vạch 2 m đến chỗ dừng ${f(x)} m. Hãy xác định đích bằng cách so sánh bình phương.`,
        `Vì các khoảng cách đều dương, số lớn hơn có bình phương lớn hơn.`,
        `Bình phương vị trí dừng được ${f(x)}² = ${f(x*x)}. Còn (√5)² = 5. Ta có ${f(x*x)} ${f(x*x>5?'>':'<')} 5.`,
        `Bạn ${f(x*x>5?'đã vượt':'chưa vượt')} mốc √5 m. Làm tròn cả hai số tới một chữ số thập phân có thể che mất chênh lệch.`
      ]
    }),
    C("Trục cao độ nhà hát", "Mặt sân khấu là 0 m. Đèn hắt ở cao độ âm dưới sàn. Chọn một vị trí để biết đèn cách mặt sân khấu bao xa.", "Cao độ đèn", [-1.6,-.8,-.25], (x,i) => {
      return [`${f(x)} m`, L(x,0,-2,1),
        `Từ điểm ${f(x)} m, mũi tên đi tới 0 là mặt sân khấu.`,
        `Khoảng cách đến mốc 0 chính là giá trị tuyệt đối của số thực chỉ cao độ.`,
        `Cao độ ${f(x)} âm nên lấy số đối. Ta có khoảng cách 0 − (${f(x)}) = ${f(-x)} m.`,
        `Ghi khoảng cách ${f(-x)} m, còn cao độ vẫn ghi ${f(x)} m. Hai cách ghi giúp phân biệt độ dài với vị trí.`
      ]
    }),
  ],
  "angle-pairs-bisectors": () => [
    C("Chia vùng chiếu đèn", "Đèn sân khấu tỏa thành một góc. Em đánh dấu tia chính giữa để hướng về ca sĩ. Tia này cách mỗi mép bao nhiêu độ?", "Độ mở", [50,84,130], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Hai cạnh góc là hai mép của vùng sáng mở ${f(x)}°.`,
        `Tia nằm chính giữa chia góc thành hai góc bằng nhau, gọi là tia phân giác.`,
        `Lấy số đo toàn góc chia 2, được ${f(x)}° : 2 = ${f(x/2)}°.`,
        `Đặt hướng chính cách mỗi mép ${f(x/2)}°. Hai góc gộp lại cho đúng ${f(x)}°.`
      ]
    }),
    C("Xoay cần gạt", "Cần gạt xuất phát ở đầu trái của một rãnh nửa vòng tròn. Sau khi quay một góc, còn bao nhiêu độ mới tới đầu phải?", "Góc đã quay", [35,95,145], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Phần đã quét là ${f(x)}° trên nửa vòng tròn.`,
        `Hai đầu rãnh và tâm thẳng hàng. Góc đã quay và góc còn lại là hai góc kề bù.`,
        `Góc bẹt có 180°. Góc còn lại bằng 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Cần quay tiếp ${f(180-x)}° cùng chiều. Cộng với phần đã quay phải vừa đủ nửa vòng.`
      ]
    }),
  ],
  "identifying-parallel-lines": () => [
    C("Nẹp hai bên trang", "Một đường thẳng cắt hai mép giấy thẳng, tạo hai góc đồng vị. Góc trên là 75°, góc dưới thay đổi. Hai mép giấy có song song không?", "Góc dưới", [65,75,85], (x,i) => {
      return [`${f(x)}°`, B([75,x],'Góc trên','Góc dưới'),
        `Hai cột ghi độ lớn của hai góc ở cùng vị trí tại hai giao điểm.`,
        `Khi hai đường song song bị một đường cắt, hai góc đồng vị bằng nhau. Điều ngược lại cũng đúng.`,
        `So ${f(x)}° với 75°. Hai góc lệch nhau ${f(abs(x-75))}°.`,
        `${f(x===75?'Hai mép đã song song, em giữ nguyên.':'Hai mép chưa song song. Chỉnh góc dưới về 75° trước khi dán nẹp.')}`
      ]
    }),
    C("Lát nền hành lang", "Đường viền chéo cắt hai đường gạch song song. Ở cùng một bên đường viền, một góc trong đã biết. Cần cắt góc trong còn lại thế nào?", "Góc trong đầu", [58,76,115], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc cho trước rộng ${f(x)}°. Góc cần tìm nằm phía trong, cùng bên đường cắt.`,
        `Hai góc trong cùng phía có tổng 180° khi hai đường gạch song song.`,
        `Góc còn thiếu bằng 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Vẽ mẫu góc ${f(180-x)}°. Kiểm tra ${f(x)}° + ${f(180-x)}° = 180° để đường viền không lệch.`
      ]
    }),
  ],
  "theorems-and-proofs": () => [
    C("Vì sao đường kẻ thẳng hàng?", "Hai ô sân chung đỉnh O có hai góc kề nhau. Góc đầu là 73°. Hai cạnh ngoài có tạo thành một đường thẳng không?", "Góc kế bên", [97,107,117], (x,i) => {
      return [`${f(x)}°`, B([73,x],'Ô đầu','Ô sau'),
        `Hai góc nằm sát nhau, có một cạnh chung và số đo 73°, ${f(x)}°.`,
        `Muốn chứng minh hai tia ngoài đối nhau, cần chứng minh hai góc kề tạo thành góc bẹt.`,
        `Cộng hai góc được 73° + ${f(x)}° = ${f(73+x)}°. So tổng này với 180°.`,
        `${f(x===107?'Tổng đúng 180° nên hai tia đối nhau. Có thể kẻ một nét thẳng qua O.':'Tổng khác 180° nên đường viền đang gãy tại O. Sửa góc thứ hai thành 107°.')}`
      ]
    }),
    C("Hai thanh cùng vuông góc", "Trên bản vẽ phẳng, hai nan cửa khác nhau cùng vuông góc với thanh đáy. Khoảng cách hai chân nan thay đổi. Hai nan có thể cắt nhau nếu kéo dài không?", "Khoảng cách chân", [2,4,7], (x,i) => {
      return [`${f(x)} cm`, S([0,0,9,0],[1,0,1,5],[x+1,0,x+1,5]),
        `Hai chân trên thanh đáy cách nhau ${f(x)} cm. Hai nan đều dựng vuông góc.`,
        `Lấy thanh đáy làm đường cắt hai nan. Xét hai góc đồng vị ở phía trên bên phải mỗi giao điểm.`,
        `Mỗi góc bằng 90°. Hiệu hai góc là 90° − 90° = 0° nên chúng bằng nhau.`,
        `Nhờ dấu hiệu hai góc đồng vị bằng nhau, hai nan song song. Đổi khoảng cách sang ${f(x)} cm vẫn không khiến chúng gặp nhau.`
      ]
    }),
  ],
  "triangle-angle-sum": () => [
    C("Đỉnh mái che", "Hai góc chân mái tam giác lần lượt là 52° và góc em chọn. Tìm góc ở đỉnh để cắt mẫu giấy.", "Góc chân phải", [38,58,78], (x,i) => {
      const h=8/(1/tan(52*PI/180)+1/tan(x*PI/180))
      return [`${f(x)}°`, tri(8,h/tan(52*PI/180),h),
        `Mái có hai góc dưới 52° và ${f(x)}°. Đỉnh là nơi hai cạnh xiên gặp nhau.`,
        `Ba góc trong tam giác có tổng 180°. Trừ đi hai góc đã biết.`,
        `Hai góc dưới cộng lại bằng 52° + ${f(x)}° = ${f(52+x)}°. Đỉnh bằng 180° − ${f(52+x)}° = ${f(128-x)}°.`,
        `Vẽ đỉnh ${f(128-x)}°. Đây là góc ${f(x===38?'vuông':'nhọn')} nên hãy kiểm tra hướng thước trước khi kẻ.`
      ]
    }),
    C("Đường rẽ ngoài sân", "Lối đi tạo tam giác ABC có góc A bằng 42°. Biết thêm góc B, hãy tìm góc ngoài kề góc C khi kéo dài BC qua C.", "Góc B", [30,55,82], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc tại B là ${f(x)}°. Hai góc trong không kề góc ngoài là A và B.`,
        `Góc ngoài và góc C cộng thành 180°. Tổng ba góc trong cũng là 180°.`,
        `Bớt góc C khỏi cả hai tổng thì góc ngoài bằng 42° + ${f(x)}° = ${f(42+x)}°.`,
        `Kẻ góc ngoài ${f(42+x)}°. Thử ghép với góc C bằng ${f(138-x)}° sẽ tạo đường thẳng.`
      ]
    }),
  ],
  "congruent-triangles-sss": () => [
    C("Gạch tam giác thay thế", "Viên gạch vỡ có ba cạnh dài 6, 7, 9 cm. Viên mới có hai cạnh 6 và 7 cm. Cạnh cuối có giúp viên mới khớp khuôn cũ không?", "Cạnh cuối", [8,9,10], (x,i) => {
      return [`${f(x)} cm`, B([6,7,x],'Cạnh A','Cạnh B','Cạnh C'),
        `Các cột biểu diễn ba cạnh viên mới theo cm. Hai cạnh đầu đã khớp.`,
        `Xếp độ dài mỗi bộ theo thứ tự tăng rồi so từng cặp. Ba cặp bằng nhau thì hai tam giác bằng nhau.`,
        `Hai cặp đầu là 6 = 6 và 7 = 7. Cặp cuối lệch ${f(abs(9-x))} cm vì mẫu cần 9 cm, viên mới dài ${f(x)} cm.`,
        `${f(x===9?'Chọn viên này vì ba cặp cạnh cùng khớp. Có thể xoay viên gạch cho đúng vị trí.':'Loại viên này. Xoay viên gạch không thể thay đổi chiều dài cạnh cuối.')}`
      ]
    }),
    C("Lắp khung xe mô hình", "Hai khung tam giác có cạnh 5 cm, 8 cm và một cạnh điều chỉnh giống nhau. Một khung được lắp lật mặt. Có cần bản vẽ mới cho khung kia không?", "Cạnh điều chỉnh", [4,6,9], (x,i) => {
      const b=(89-x*x)/16
      return [`${f(x)} cm`, tri(8,b,sqrt(25-b*b)),
        `Mỗi khung có ba cạnh 5, 8 và ${f(x)} cm. Hình minh họa một khung.`,
        `Lật một hình không làm đổi độ dài cạnh. So từng cặp cạnh tương ứng của hai khung.`,
        `Cả hai có cùng ba cạnh, chu vi mỗi khung là 5 + 8 + ${f(x)} = ${f(13+x)} cm. Chính ba cặp cạnh bằng nhau bảo đảm hai tam giác bằng nhau.`,
        `Dùng chung bản vẽ và lật lại khi ráp. Chỉ biết cùng chu vi ${f(13+x)} cm thì chưa đủ để kết luận.`
      ]
    }),
  ],
  "congruence-sas-asa": () => [
    C("Làm thước góc đôi", "Mỗi miếng trong hai miếng thước hình tam giác có một cạnh dài 15 cm. Các góc ở hai đầu cạnh này là 40° và 65° trên mẫu, còn bản thử là 40° và góc em chọn. Dùng thay nhau được không?", "Góc thử", [55,65,75], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Cạnh chuẩn dài 15 cm. Góc thử ở đầu kia là ${f(x)}°.`,
        `Xét trường hợp góc – cạnh – góc. Cạnh 15 cm phải nằm giữa hai góc đang so.`,
        `Góc 40° và cạnh 15 cm đã khớp. Góc còn lại lệch ${f(abs(x-65))}° so với góc mẫu 65°.`,
        `${f(x===65?'Hai góc và cạnh xen giữa đều bằng nhau. Có thể dùng bản thử thay thước mẫu.':'Góc ở đầu kia chưa đúng. Chỉnh về 65° để thước đo cho cùng kết quả.')}`
      ]
    }),
    C("Cánh quạt đồ chơi", "Mỗi cánh quạt hình tam giác có hai cạnh 4 cm và 7 cm, cùng góc xen giữa do em chọn. Dùng cùng góc xen giữa ở cả hai cánh có tạo hai cánh bằng nhau không?", "Góc xen giữa", [45,70,110], (x,i) => {
      return [`${f(x)}°`, tri(7,4*cos(x*PI/180),4*sin(x*PI/180)),
        `Một cánh có đáy 7 cm, cạnh bên 4 cm, góc giữa hai cạnh là ${f(x)}°.`,
        `Đặt hai cạnh 7 cm chồng lên nhau. Cho hai đỉnh của góc xen giữa trùng nhau.`,
        `Hiệu hai góc là ${f(x)}° − ${f(x)}° = 0°. Từ đỉnh chung, hai cạnh dài 4 cm đi theo cùng hướng nếu đã lật cánh về cùng phía.`,
        `Hai cánh khớp theo cạnh – góc – cạnh. Nếu đổi mẫu, nhớ đo lại đúng góc giữa hai cạnh đã biết.`
      ]
    }),
  ],
  "right-triangle-congruence": () => [
    C("Sườn thang mô hình", "Hai sườn là các tam giác vuông cùng cao 12 cm. Sườn mẫu có cạnh huyền 13 cm và đáy 5 cm. Đổi chiều dài cạnh huyền sườn mới có giữ được hình cũ không?", "Cạnh huyền mới", [13,15,17], (x,i) => {
      return [`${f(x)} cm`, B([13,x],'Sườn mẫu','Sườn mới'),
        `Hai cột là hai cạnh huyền. Cạnh đứng của hai sườn đều dài 12 cm.`,
        `Hai tam giác vuông bằng nhau nếu có cạnh huyền và một cạnh góc vuông tương ứng bằng nhau.`,
        `Cạnh đứng đã khớp. Độ lệch cạnh huyền là ${f(x)} − 13 = ${f(x-13)} cm.`,
        `${f(x===13?'Sườn mới bằng sườn cũ, nên đáy cũng dài 5 cm. Dùng lại mẫu cũ được.':'Hai cạnh huyền khác nhau. Không thể ghép sườn mới vừa khít sườn cũ.')}`
      ]
    }),
    C("Gấp góc khăn ăn", "Hai khăn tam giác vuông có một cạnh góc vuông cùng dài 14 cm. Ở đầu nhọn của cạnh này, mỗi khăn có cùng một góc được chọn. Hai khăn có thể gấp chồng khít không?", "Góc nhọn", [25,40,60], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc nhọn ${f(x)}° kề cạnh 14 cm. Đầu kia của cạnh là góc vuông.`,
        `Hai khăn cùng có góc vuông và cạnh kề đã biết. Kiểm tra góc nhọn sát cạnh đó.`,
        `Góc nhọn cùng bằng ${f(x)}°. Góc còn lại của mỗi khăn là 90° − ${f(x)}° = ${f(90-x)}°.`,
        `Hai tam giác vuông bằng nhau theo cạnh góc vuông và góc nhọn kề cạnh ấy. Xếp trùng cạnh 14 cm rồi lật nếu cần.`
      ]
    }),
  ],
  "isosceles-perpendicular-bisector": () => [
    C("Hai dây treo bảng", "Hai dây dài bằng nhau nối từ móc O tới hai đầu bảng A, B. Góc mỗi dây với mép bảng thay đổi. Góc giữa hai dây ở O là bao nhiêu?", "Góc tại A", [35,50,65], (x,i) => {
      return [`${f(x)}°`, tri(8,4,4*tan(x*PI/180)),
        `Hai dây là hai cạnh bằng nhau. Góc ở A bằng ${f(x)}°.`,
        `Vì OA = OB nên tam giác OAB cân ở O. Hai góc ở đáy bằng nhau.`,
        `Góc B cũng là ${f(x)}°. Góc ở O = 180° − 2 × ${f(x)}° = ${f(180-2*x)}°.`,
        `Chọn mẫu móc mở ${f(180-2*x)}°. Khi góc sát bảng lớn lên, góc ở móc sẽ nhỏ đi.`
      ]
    }),
    C("Điểm đặt loa giữa sân", "Hai nhóm ở A và B cách nhau 10 m. Loa đặt tại P trên đường vuông góc với AB tại M. Hãy đổi vị trí M để tìm chỗ loa cách đều hai nhóm.", "Đoạn AM", [3,5,7], (x,i) => {
      return [`${f(x)} m`, S([0,0,10,0],[x,0,x,4],[0,0,x,4],[10,0,x,4]),
        `M ở cách A ${f(x)} m. Từ M kẻ đường vuông góc đến P.`,
        `Điểm cách đều hai đầu đoạn thẳng nằm trên đường trung trực, đường vuông góc tại trung điểm.`,
        `Đoạn MB dài 10 − ${f(x)} = ${f(10-x)} m. So với AM dài ${f(x)} m, hai đoạn ${f(x===5?'bằng nhau':'khác nhau')}.`,
        `${f(x===5?'Đặt loa tại P được vì PM đúng là đường trung trực.':'Dời M về vị trí cách A 5 m rồi dựng lại đường vuông góc để hai nhóm cách loa như nhau.')}`
      ]
    }),
  ],
  "g7-collecting-classifying-data": () => [
    C("Phân loại đồ quyên góp", "Lớp nhận 24 món gồm sách và đồ chơi. Khi số sách thay đổi, em vẽ phần sách trên biểu đồ tròn bao nhiêu độ?", "Số sách", [6,10,16], (x,i) => {
      return [`${f(x)} cuốn`, W(x,24),
        `Hình tròn chứa 24 món. Phần màu ứng với ${f(x)} cuốn sách.`,
        `Phân loại trước. Sách có ${f(x)} món, đồ chơi có 24 − ${f(x)} = ${f(24-x)} món.`,
        `Mỗi món chiếm 360° : 24 = 15°. Phần sách chiếm ${f(x)} × 15° = ${f(x*15)}°.`,
        `Tô góc ${f(x*15)}° cho sách, phần còn lại ${f(360-15*x)}° cho đồ chơi. Tổng đủ 360°.`
      ]
    }),
    C("Chọn màu áo lớp", "Trong 20 phiếu, có 6 phiếu chọn trắng, một số chọn xanh và còn lại chọn cam. Em cần bổ sung ô cam còn khuyết trong bảng. Màu cam nhận bao nhiêu phiếu?", "Phiếu xanh", [4,8,11], (x,i) => {
      return [`${f(x)} phiếu`, B([6,x,14-x],'Trắng','Xanh','Cam'),
        `Ba cột là số phiếu từng màu. Cả lớp có 20 phiếu, mỗi phiếu một màu.`,
        `Cộng hai nhóm đã biết. Mỗi phiếu chỉ ghi một lần vào đúng hàng màu của mình.`,
        `Trắng và xanh có 6 + ${f(x)} = ${f(6+x)} phiếu. Cam còn 20 − ${f(6+x)} = ${f(14-x)} phiếu.`,
        `Ghi ${f(14-x)} vào ô cam. Nếu vẽ biểu đồ tròn, phần cam chiếm ${f(14-x)}/20 hình tròn.`
      ]
    }),
  ],
  "line-graphs": () => [
    C("Lượt ghé quầy sách", "Sáng, trưa, chiều lần lượt có 12 khách, một số khách và 18 khách. Đổi số khách buổi trưa để xem đoạn nào của biểu đồ tăng nhanh hơn.", "Khách buổi trưa", [13,15,17], (x,i) => {
      return [`${f(x)} khách`, P([1,12],[2,x],[3,18]),
        `Các mốc 1, 2, 3 lần lượt là sáng, trưa, chiều. Đường nối đi qua 12, ${f(x)}, 18 khách.`,
        `Lấy số ở mốc sau trừ số ở mốc trước cho từng cặp buổi liên tiếp.`,
        `Mức tăng đầu là ${f(x)} − 12 = ${f(x-12)} khách. Mức tăng sau là 18 − ${f(x)} = ${f(18-x)} khách.`,
        `${f(x===15?'Hai đoạn tăng bằng nhau.':x>15?'Đoạn sáng tới trưa tăng mạnh hơn.':'Đoạn trưa tới chiều tăng mạnh hơn.')} Dựa vào mức tăng này để chuẩn bị thêm chỗ vào buổi tiếp theo.`
      ]
    }),
    C("Pin loa sau buổi tập", "Loa còn 90% lúc bắt đầu, 65% sau một giờ và còn mức em chọn sau hai giờ. Pin giảm nhiều hơn trong giờ nào?", "Mức pin cuối", [30,40,50], (x,i) => {
      return [`${f(x)}%`, P([0,90],[1,65],[2,x]),
        `Trục ngang ghi giờ, trục đứng ghi mức pin theo phần trăm. Điểm cuối ở ${f(x)}%.`,
        `Đọc độ giảm bằng cách lấy số cũ trừ số mới, vì các điểm sau thấp hơn.`,
        `Giờ đầu giảm 90 − 65 = 25 điểm phần trăm. Giờ sau giảm 65 − ${f(x)} = ${f(65-x)} điểm phần trăm.`,
        `${f(x===40?'Pin giảm đều qua hai giờ.':x===30?'Pin giảm nhiều hơn trong giờ thứ hai.':'Pin giảm nhiều hơn trong giờ đầu.')} Cuối buổi loa còn ${f(x)}% pin.`
      ]
    }),
  ],
  "proportions": () => [
    C("Pha nước chanh loãng", "Nước cốt và nước lọc theo tỉ lệ 1 : 4. Biết tổng dung tích muốn pha, em cần đong bao nhiêu mỗi loại nếu các thể tích cộng được?", "Tổng lượng", [250,500,750], (x,i) => {
      const y=x/5
      return [`${f(x)} ml`, B([x/5,4*x/5],'Cốt','Nước'),
        `${f(x)} ml được chia theo tỉ lệ 1 phần nước cốt và 4 phần nước lọc.`,
        `Tổng số phần bằng nhau là 1 + 4 = 5. Gọi lượng mỗi phần là a ml.`,
        `Ta có a = ${f(x)} : 5 = ${f(y)} ml. Nước lọc chiếm 4 phần nên bằng 4 × ${f(y)} = ${f(4*y)} ml.`,
        `Đong ${f(y)} ml nước cốt và ${f(4*y)} ml nước lọc. Tổng đúng ${f(x)} ml.`
      ]
    }),
    C("Tỉ lệ bánh xe đạp", "Bánh trước của xe mô hình quay 3 vòng thì bánh sau quay 4 vòng. Giả sử tỉ lệ luôn giữ nguyên. Bánh sau quay được mấy vòng khi đổi số vòng bánh trước?", "Bánh trước", [6,9,15], (x,i) => {
      const y=x/3*4
      return [`${f(x)} vòng`, B([x,y],'Trước','Sau'),
        `Hai cột biểu diễn số vòng của hai bánh trong cùng một quãng đường.`,
        `Số vòng bánh trước và sau giữ tỉ lệ 3 : 4. So bánh trước với mốc 3 vòng.`,
        `Bánh trước quay gấp ${f(x)} : 3 = ${f(x/3)} lần mốc. Bánh sau cũng gấp bấy nhiêu, tức 4 × ${f(x/3)} = ${f(y)} vòng.`,
        `Ghi ${f(y)} vòng bánh sau. Kiểm tra nhân chéo, ${f(x)} × 4 = ${f(y)} × 3 = ${f(4*x)}.`
      ]
    }),
  ],
  "direct-proportion": () => [
    C("Cắt dây cờ hội", "Mỗi cụm cờ dùng 1,5 m dây, không có phần buộc thêm. Đổi số cụm cờ để xem cần mua bao nhiêu dây.", "Số cụm", [3,6,8], (x,i) => {
      return [`${f(x)} cụm`, P([0,0],[x,1.5*x]),
        `Đường qua gốc cho thấy từ 0 cụm đến ${f(x)} cụm, lượng dây tăng đều.`,
        `Mỗi cụm cần như nhau nên chiều dài dây tỉ lệ thuận với số cụm. Tỉ số luôn là 1,5 m mỗi cụm.`,
        `Nhân 1,5 × ${f(x)} = ${f(1.5*x)} m.`,
        `Mua ${f(1.5*x)} m dây. Chia lại cho ${f(x)} cụm thu được đúng 1,5 m mỗi cụm.`
      ]
    }),
    C("Chuyển sách vào kho", "Một bạn phân loại hết lô sách trong 24 phút. Nếu nhiều bạn làm cùng tốc độ và chia việc đều, cần bao lâu?", "Số bạn", [2,3,6], (x,i) => {
      const y=24/x
      return [`${f(x)} bạn`, B([24,y],'Một bạn','Cả nhóm'),
        `Hai cột là thời gian khi làm một mình và khi ${f(x)} bạn cùng làm.`,
        `Khối lượng công việc cố định, số bạn và số phút tỉ lệ nghịch. Tích của hai số luôn bằng 24.`,
        `Thời gian cho nhóm là 24 : ${f(x)} = ${f(y)} phút.`,
        `Dự tính ${f(y)} phút khi ${f(x)} bạn làm cùng lúc. Kiểm tra ${f(x)} × ${f(y)} = 24.`
      ]
    }),
  ],
  "algebraic-expressions": () => [
    C("Viền sân tập", "Một sân chữ nhật rộng x mét, dài hơn rộng 3 m. Biểu thức nào giúp tính nhanh chiều dài dây căng quanh sân khi đổi x?", "Chiều rộng", [4,6,9], (x,i) => {
      return [`${f(x)} m`, R(x+3,x),
        `Hình chữ nhật có chiều rộng ${f(x)} m, chiều dài ${f(x+3)} m.`,
        `Hai cạnh dài bằng nhau và hai cạnh rộng bằng nhau nên chu vi bằng hai lần tổng dài và rộng.`,
        `Lập đa thức 2(x + 3 + x) = 4x + 6. Thay x = ${f(x)} được 4 × ${f(x)} + 6 = ${f(4*x+6)} m.`,
        `Chuẩn bị ${f(4*x+6)} m dây nếu hai đầu vừa chạm nhau. Tuần tự cộng bốn cạnh cũng được kết quả ấy.`
      ]
    }),
    C("Bánh quy trong khay", "Mỗi khay vuông có x hàng, mỗi hàng x chiếc bánh. Ngoài khay còn 3 chiếc để nếm. Làm hai khay cần tất cả mấy chiếc?", "Số hàng", [3,5,7], (x,i) => {
      return [`${f(x)} hàng`, G(x,x,x*x),
        `Một khay có ${f(x)} hàng và ${f(x)} cột. Có hai khay như thế.`,
        `Mỗi khay có x × x = x² ô. Nhân đôi số ô rồi mới cộng phần để nếm.`,
        `Đa thức là 2x² + 3. Thay x = ${f(x)}, ta có 2 × ${f(x)}² + 3 = ${f(2*x*x+3)}.`,
        `Làm ${f(2*x*x+3)} chiếc. Xếp đủ hai khay, mỗi khay ${f(x*x)} chiếc, rồi để riêng 3 chiếc.`
      ]
    }),
  ],
  "g7-add-subtract-polynomials": () => [
    C("Hai vườn hoa", "Vườn đầu có 2x + 5 bông, vườn sau có 3x − 1 bông. Đổi x để biết cần bao nhiêu thẻ đánh dấu nếu mỗi bông gắn một thẻ.", "Giá trị x", [2,4,7], (x,i) => {
      return [`x = ${f(x)}`, B([2*x+5,3*x-1],'Vườn đầu','Vườn sau'),
        `Hai cột cho số hoa theo x = ${f(x)}.`,
        `Khi cộng hai đa thức, gộp những hạng tử cùng bậc. Cộng phần có x riêng và số tự do riêng.`,
        `(2x + 5) + (3x − 1) = 5x + 4. Thay số được 5 × ${f(x)} + 4 = ${f(5*x+4)}.`,
        `Lấy ${f(5*x+4)} thẻ. Đối chiếu hai vườn có ${f(2*x+5)} + ${f(3*x-1)} = ${f(5*x+4)} bông.`
      ]
    }),
    C("Trừ lối đi khỏi nền", "Nền rộng x m, dài x + 4 m. Một lối đi chiếm 2x m². Phần còn lại trải thảm rộng bao nhiêu?", "Giá trị x", [3,5,8], (x,i) => {
      return [`${f(x)} m`, B([x*(x+4),2*x],'Cả nền','Lối đi'),
        `Cột đầu là diện tích nền, cột sau là lối đi, cùng tính bằng m².`,
        `Nhân hai kích thước của nền rồi trừ phần lối đi.`,
        `Ta có x(x + 4) − 2x = x² + 4x − 2x = x² + 2x. Thay x = ${f(x)} được ${f(x*x)} + ${f(2*x)} = ${f(x*x+2*x)} m².`,
        `Trải thảm cho ${f(x*x+2*x)} m². Cộng lại ${f(2*x)} m² lối đi sẽ đủ ${f(x*(x+4))} m².`
      ]
    }),
  ],
  "dividing-polynomials": () => [
    C("Chia luống rau", "Vườn có 4x² + 8x cây trồng thành x luống đều nhau. Khi thay số luống theo mô hình này, mỗi luống có mấy cây?", "Số luống", [2,3,5], (x,i) => {
      return [`${f(x)} luống`, F(4*x*x+8*x,'Chia '+x,4*x+8),
        `Sơ đồ đọc từ tổng số cây đến số luống và số cây từng luống.`,
        `Vì x là số luống dương, ta chia từng hạng tử của tổng cho x.`,
        `(4x² + 8x) : x = 4x + 8. Với x = ${f(x)}, mỗi luống có 4 × ${f(x)} + 8 = ${f(4*x+8)} cây.`,
        `Xếp ${f(4*x+8)} cây một luống. Tổng ${f(x)} × ${f(4*x+8)} = ${f(4*x*x+8*x)} cây.`
      ]
    }),
    C("Tìm số hàng ghế", "Sân khấu có x² + 5x + 6 chỗ. Mỗi hàng x + 2 chỗ. Với cách bố trí mới theo x, sân có mấy hàng?", "Giá trị x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, G(x+2,x+3,(x+2)*(x+3)),
        `Mỗi hàng ngang có ${f(x+2)} ô. Mỗi ô là một chỗ ngồi.`,
        `Chia x² cho x được x. Trừ x(x + 2) khỏi đa thức ban đầu, còn 3x + 6.`,
        `Vì 3x + 6 = 3(x + 2), thương là x + 3. Thay x = ${f(x)} được ${f(x)} + 3 = ${f(x+3)} hàng.`,
        `Xếp ${f(x+3)} hàng, mỗi hàng ${f(x+2)} ghế. Kiểm lại có ${f(x+3)} × ${f(x+2)} = ${f((x+2)*(x+3))} ghế.`
      ]
    }),
  ],
  "intro-to-events": () => [
    C("Lọ bi thủy tinh", "Lọ có 8 viên. Em chọn số viên xanh từ 0 tới 8, các viên còn lại màu cam. Lấy một viên không nhìn. Biến cố lấy trúng viên xanh thuộc loại nào?", "Số bi xanh", [0,3,8], (x,i) => {
      return [`${f(x)} viên`, D(x,8-x,'ball'),
        `Có ${f(x)} viên xanh và ${f(8-x)} viên cam trong lọ.`,
        `Xét cả những viên thuận lợi và những viên có thể làm dự đoán sai.`,
        `Trong 8 viên, có ${f(x)} viên đúng màu và 8 − ${f(x)} = ${f(8-x)} viên khác màu.`,
        `${f(x===0?'Không có bi xanh nên biến cố không thể xảy ra.':x===8?'Tất cả đều xanh nên biến cố chắc chắn xảy ra.':'Có cả hai màu nên đây là biến cố ngẫu nhiên. Muốn chắc chắn lấy xanh, em phải nhìn để chọn.')}`
      ]
    }),
    C("Thử thách chọn số", "Máy phát một số nguyên từ 1 đến 6. Em thắng nếu số được chọn lớn hơn mốc. Đổi mốc để xem có chắc thắng hay không.", "Mốc điểm", [0,4,6], (x,i) => {
      return [`${f(x)} điểm`, D(6-x,x),
        `Mỗi chấm là một kết quả. Có ${f(6-x)} chấm xanh ứng với kết quả thắng.`,
        `Liệt kê 1, 2, 3, 4, 5, 6 rồi gạch các số nhỏ hơn hoặc bằng mốc.`,
        `Mốc ${f(x)} loại ${f(x)} kết quả, còn 6 − ${f(x)} = ${f(6-x)} số giúp em thắng.`,
        `${f(x===0?'Thắng là chắc chắn vì mọi số đều dương.':x===6?'Thắng là không thể vì máy chỉ phát đến 6.':'Thắng là ngẫu nhiên vì chỉ 5 và 6 vượt mốc.')}`
      ]
    }),
  ],
  "intro-to-probability": () => [
    C("Chìa mở rương", "Trò chơi có nhiều chìa khóa giống bề ngoài. Chỉ một chìa mở được rương. Em chọn đều ngẫu nhiên một chìa. Cơ hội mở đúng là bao nhiêu?", "Số chìa", [3,5,10], (x,i) => {
      return [`${f(x)} chìa`, W(1,x),
        `Phần màu cho một chìa đúng trong ${f(x)} chìa có cơ hội được lấy như nhau.`,
        `Đếm tất cả kết quả và đếm riêng số kết quả mở được rương.`,
        `Có 1 kết quả thuận lợi trong ${f(x)} kết quả. Xác suất là 1/${f(x)}.`,
        `Ghi cơ hội 1/${f(x)}. Khi tăng số chìa mà vẫn chỉ có một chìa đúng, cơ hội mở rương giảm.`
      ]
    }),
    C("Phiếu giữ chỗ", "Có 20 chỗ xem phim, vài chỗ ở hàng đầu. Cô trộn đều 20 phiếu, mỗi phiếu ứng với một chỗ. Xác suất rút đúng hàng đầu là bao nhiêu?", "Chỗ hàng đầu", [4,6,10], (x,i) => {
      return [`${f(x)} chỗ`, U(x,20),
        `Mỗi ô là một phiếu. ${f(x)} ô màu đại diện cho hàng đầu.`,
        `Mỗi phiếu có cùng cơ hội. Chia số phiếu hàng đầu cho tổng số phiếu.`,
        `Xác suất là ${f(x)}/20 = ${f(x/20)}, tức ${f(5*x)}%.`,
        `Cơ hội ngồi hàng đầu là ${f(5*x)}%. Có ${f(20-x)} phiếu thuộc các hàng khác, nên một lượt rút không đảm bảo chỗ mong muốn.`
      ]
    }),
  ],
  "angles-and-opposite-sides": () => [
    C("Đi bộ đến bờ hồ", "Bờ hồ là đường thẳng. Từ chòi A có lối AH vuông góc bờ dài 6 m. Một bến B cách H dọc bờ. Đi thẳng tới H hay B ngắn hơn?", "Khoảng HB", [2,5,9], (x,i) => {
      return [`${f(x)} m`, T(x,6),
        `Cạnh đứng là AH dài 6 m. Cạnh ngang HB dài ${f(x)} m. Đường xiên là AB.`,
        `Từ một điểm ngoài đường thẳng, đoạn vuông góc ngắn hơn mọi đoạn xiên đến đường ấy.`,
        `HB = ${f(x)} m lớn hơn 0 nên B khác H. Tam giác AHB vuông tại H, cạnh đối diện góc 90° là AB dài nhất.`,
        `Chọn đường AH dài 6 m nếu chỉ cần đến bờ. Đi thẳng tới B luôn dài hơn 6 m.`
      ]
    }),
    C("Đường viền cánh buồm", "Cánh buồm tam giác ABC có góc A là 60°, góc B thay đổi. Cạnh đối diện góc nào cần dải viền dài nhất?", "Góc B", [40,60,85], (x,i) => {
      return [`${f(x)}°`, B([60,x,120-x],'Góc A','Góc B','Góc C'),
        `Ba cột cho số đo ba góc của buồm. Góc B bằng ${f(x)}°.`,
        `Cạnh dài hơn đối diện góc lớn hơn. Tìm nốt góc C để so đủ ba góc.`,
        `Góc C = 180° − 60° − ${f(x)}° = ${f(120-x)}°. Góc lớn nhất là ${f(max(x,120-x))}°.`,
        `${f(x===60?'Ba góc bằng nhau nên dùng ba dải dài như nhau.':x<60?'Góc C lớn nhất. Dành dải dài nhất cho cạnh AB.':'Góc B lớn nhất. Dành dải dài nhất cho cạnh AC.')}`
      ]
    }),
  ],
  "triangle-inequality": () => [
    C("Cầu nối ba đảo", "Trên sa bàn, ba đảo được nối thẳng từng cặp. Hai cầu dài 7 cm và 10 cm. Cầu thứ ba dài như em chọn có tạo tam giác không?", "Cầu thứ ba", [3,8,18], (x,i) => {
      return [`${f(x)} cm`, B([7,10,x],'Cầu A','Cầu B','Cầu C'),
        `Ba cột biểu diễn chiều dài cầu, đơn vị cm.`,
        `Cạnh thứ ba phải lớn hơn hiệu và nhỏ hơn tổng của hai cạnh đã biết.`,
        `Hai giới hạn là 10 − 7 = 3 và 10 + 7 = 17. Độ dài đang thử là ${f(x)} cm.`,
        `${f(x===8?'Vì 3 < 8 < 17, ba đảo đặt được thành tam giác.':x===3?'Cầu 3 cm chỉ bằng hiệu. Ba đảo sẽ thẳng hàng nên cần cầu dài hơn.':'Cầu 18 cm dài hơn tổng 17 cm. Hãy đổi cầu ngắn hơn 17 cm nhưng dài hơn 3 cm.')}`
      ]
    }),
    C("Dây quanh ba cọc", "Hai cọc A và B cách nhau 12 m. Dây căng thẳng từ A qua cọc C về B phải tạo hai đoạn bằng nhau, với C nằm ngoài đường AB. Dây có đủ dài không?", "Chiều dài dây", [10,12,16], (x,i) => {
      return [`${f(x)} m`, B([x/2,x/2,12],'AC','CB','AB'),
        `Mỗi đoạn xiên dự kiến dài ${f(x/2)} m. Khoảng cách hai cọc cũ là 12 m.`,
        `Ba cọc không thẳng hàng tạo thành tam giác. Tổng AC và CB phải lớn hơn AB.`,
        `Chia ${f(x)} m dây làm hai đoạn ${f(x/2)} m. Tổng hai đoạn là ${f(x)} m, so với đáy 12 m.`,
        `${f(x>12?'Dây đủ tạo hai cạnh bằng nhau vì 8 + 8 > 12.':x===12?'Dây chỉ vừa căng thẳng giữa A và B, chưa vòng qua được cọc ngoài đường.':'Dây ngắn hơn khoảng cách hai cọc. Cần đổi dây dài hơn 12 m.')}`
      ]
    }),
  ],
  "medians-angle-bisectors": () => [
    C("Chọn chỗ cắm vòi phun", "Bồn cỏ tam giác có ba mép thẳng. Vòi ở giao điểm các đường phân giác, cách mép đầu một khoảng. Bán kính tưới 3 m có chạm cả ba mép không?", "Cách mép đầu", [2,3,4], (x,i) => {
      return [`${f(x)} m`, B([x,3],'Tới mép','Bán kính'),
        `So khoảng cách vuông góc tới mép với bán kính tưới 3 m.`,
        `Giao điểm ba đường phân giác cách đều ba cạnh. Chỉ cần đo khoảng cách tới một mép.`,
        `Mỗi mép cách vòi ${f(x)} m. Bán kính trừ khoảng cách là 3 − ${f(x)} = ${f(3-x)} m.`,
        `${f(x===3?'Vùng tưới tiếp xúc cả ba mép.':x<3?'Nước vươn qua mỗi mép ở chỗ gần nhất. Giảm bán kính nếu muốn tránh tưới ra ngoài.':'Nước chưa tới mép. Tăng bán kính thêm 1 m để vừa chạm cả ba.')}`
      ]
    }),
    C("Tìm đường trung tuyến", "Trên logo tam giác, từ đỉnh A đến giao điểm G của ba trung tuyến có độ dài em chọn. Trung tuyến AM dài bao nhiêu?", "Đoạn AG", [4,8,14], (x,i) => {
      return [`${f(x)} cm`, L(0,x,0,x*1.5),
        `Toàn trục tính từ A tới M. Mũi tên đi đến G, cách A ${f(x)} cm.`,
        `Trọng tâm G chia trung tuyến thành hai đoạn theo tỉ lệ AG : GM = 2 : 1.`,
        `GM dài ${f(x)} : 2 = ${f(x/2)} cm. Cả AM bằng ${f(x)} + ${f(x/2)} = ${f(1.5*x)} cm.`,
        `Kẻ AM dài ${f(1.5*x)} cm. G cách M đúng ${f(x/2)} cm, bằng nửa AG.`
      ]
    }),
  ],
  "perpendicular-bisectors-altitudes": () => [
    C("Bản vẽ sân tam giác", "Hai đường cao của sân tam giác gặp ở H. Đường từ đỉnh còn lại qua H tạo góc em đo được với cạnh đối diện. Bản vẽ có khớp tính chất ba đường cao không?", "Góc đo", [80,90,95], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc giữa đường qua H và cạnh đối diện được đo là ${f(x)}° trên bản vẽ sân tam giác nhọn.`,
        `Ba đường cao đồng quy tại trực tâm. Đường thứ ba cũng phải vuông góc với cạnh đối diện.`,
        `Độ lệch so với góc vuông là ${f(abs(90-x))}° khi so ${f(x)}° với 90°.`,
        `${f(x===90?'Góc đo phù hợp. Kiểm tra lại hai đường cao ban đầu bằng ê ke.':'Góc chưa vuông. Kiểm tra lại giao điểm H trước khi chốt đường cao thứ ba.')}`
      ]
    }),
    C("Chia vòng tròn sân chơi", "Ba chấm A, B, C không thẳng hàng. O là giao điểm trung trực AB và BC. Nếu OA thay đổi theo mẫu, em cần bao nhiêu dây nối thẳng O tới cả ba chấm?", "Độ dài OA", [2,4,5], (x,i) => {
      return [`${f(x)} m`, O(x),
        `Vành tròn tâm O bán kính ${f(x)} m đi qua A. Xét thêm vị trí B và C.`,
        `O nằm trên trung trực AB nên OA = OB. O trên trung trực BC nên OB = OC.`,
        `Cả ba dây dài ${f(x)} m mỗi sợi. Cộng lại được 3 × ${f(x)} = ${f(3*x)} m.`,
        `Chuẩn bị ${f(3*x)} m dây, chưa tính nút buộc. Nếu ba đầu không tới cùng một vành tròn, hãy kiểm tra lại O.`
      ]
    }),
  ],
  "g7-cuboids-and-cubes": () => [
    C("Lót đáy ngăn kéo", "Lòng ngăn kéo hình hộp chữ nhật rộng 24 cm, cao 8 cm và thay đổi chiều dài. Cần bao nhiêu giấy phủ đáy và hai mặt dài, bỏ qua mép dán?", "Chiều dài", [30,36,42], (x,i) => {
      return [`${f(x)} cm`, H(x,24,8),
        `Hộp có đáy ${f(x)} cm × 24 cm và cao 8 cm. Hai đầu ngắn được để trống.`,
        `Tính riêng diện tích đáy và hai mặt bên có cùng chiều dài với đáy.`,
        `Đáy cần ${f(x)} × 24 = ${f(24*x)} cm². Hai mặt dài cần 2 × ${f(x)} × 8 = ${f(16*x)} cm².`,
        `Cắt tổng cộng ${f(40*x)} cm² giấy. Chia lại thành một tấm đáy và hai tấm ${f(x)} cm × 8 cm.`
      ]
    }),
    C("Thanh đất nặn lăng trụ", "Thanh đất là lăng trụ đứng có mặt đầu là tam giác vuông với hai cạnh góc vuông 3 cm và 4 cm. Đổi chiều dài thanh thì cần bao nhiêu đất?", "Chiều dài thanh", [5,8,12], (x,i) => {
      return [`${f(x)} cm`, F('3 × 4 : 2',x+' cm',6*x+' cm³'),
        `Sơ đồ đi từ diện tích mặt đầu qua chiều dài ${f(x)} cm đến thể tích.`,
        `Tam giác vuông có diện tích bằng nửa tích hai cạnh góc vuông. Mặt đầu rộng 3 × 4 : 2 = 6 cm².`,
        `Nhân diện tích mặt đầu với khoảng cách hai đầu. Thể tích là 6 × ${f(x)} = ${f(6*x)} cm³.`,
        `Dùng ${f(6*x)} cm³ đất. Thanh dài thêm 1 cm sẽ cần thêm 6 cm³ vì mặt cắt không đổi.`
      ]
    }),
  ],
}
