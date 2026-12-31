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
  "monomials": () => [
    C("Gạch trang trí tường", "Xưởng gốm thử làm gạch chữ nhật dài 3x cm, rộng 2x cm. Bạn cần biết một viên phủ được bao nhiêu xăng-ti-mét vuông nền. Nếu đổi x thì sao?", "Giá trị x", [2,3,5], (x,i) => {
      return [`x = ${f(x)}`, R(3*x,2*x),
        `Hai cạnh viên gạch dài ${f(3*x)} cm và ${f(2*x)} cm.`,
        `Nhân chiều dài với chiều rộng. Nhóm hai hệ số với nhau và hai biến với nhau.`,
        `(3x)(2x) = 6x². Thay x = ${f(x)} được 6 × ${f(x)}² = ${f(6*x*x)} cm².`,
        `Mỗi viên phủ ${f(6*x*x)} cm². Kiểm tra bằng phép nhân ${f(3*x)} × ${f(2*x)}.`
      ]
    }),
    C("Bánh xe đồ chơi", "Xưởng đồ chơi sắp đóng x thùng, mỗi thùng 2x ô tô. Mỗi xe cần 4 bánh. Bạn giúp xưởng đặt vừa đủ số bánh cho cả lô nhé.", "Số thùng", [2,3,4], (x,i) => {
      return [`${f(x)} thùng`, F(x+' thùng',2*x*x+' xe',8*x*x+' bánh'),
        `Từ ${f(x)} thùng, tính tổng số xe rồi mới tính bánh.`,
        `Mỗi thùng có 2x xe nên cả lô có x × 2x = 2x² xe.`,
        `Số bánh là 4 × 2x² = 8x². Thay số được 8 × ${f(x)}² = ${f(8*x*x)} bánh.`,
        `Đặt ${f(8*x*x)} bánh. Chia lại cho 4 được ${f(2*x*x)} xe.`
      ]
    }),
  ],
  "polynomials-several-variables": () => [
    C("Gom hai bao hạt", "Bạn gộp hạt giống từ bao A có 2x + y gam và bao B có x + 3y gam. Giữ y = 5, đổi x rồi tính khối lượng hạt cần ghi lên túi mới.", "Giá trị x", [3,6,9], (x,i) => {
      return [`x = ${f(x)}`, B([2*x+5,x+15],'Bao A','Bao B'),
        `Hai cột ghi khối lượng từng bao theo gam ở x = ${f(x)}.`,
        `Gộp các hạng tử chứa cùng biến, cộng hệ số của chúng.`,
        `(2x + y) + (x + 3y) = 3x + 4y. Với y = 5, tổng là 3 × ${f(x)} + 20 = ${f(3*x+20)} g.`,
        `Ghi ${f(3*x+20)} g. Cộng riêng hai cột ${f(2*x+5)} + ${f(x+15)} cũng được số ấy.`
      ]
    }),
    C("Tấm gỗ còn lại", "Từ tấm gỗ rộng 5xy + 2x cm², bạn cắt 2xy + x cm² làm biển tên. Với y = 4, phần gỗ còn lại để làm giá đỡ có diện tích bao nhiêu theo x?", "Giá trị x", [4,7,10], (x,i) => {
      return [`x = ${f(x)}`, B([22*x,9*x],'Ban đầu','Cắt đi'),
        `Tấm gỗ có ${f(22*x)} cm², phần cắt đi có ${f(9*x)} cm².`,
        `Dấu trừ đứng trước ngoặc làm cả hai hạng tử trong ngoặc đổi dấu.`,
        `5xy + 2x − (2xy + x) = 3xy + x. Thay số được 3 × ${f(x)} × 4 + ${f(x)} = ${f(13*x)} cm².`,
        `Dùng được ${f(13*x)} cm². Kiểm tra ${f(13*x)} + ${f(9*x)} = ${f(22*x)} cm².`
      ]
    }),
  ],
  "g8-multiplying-polynomials": () => [
    C("Thêm hàng cây", "Vườn trường chia thành x + 2 hàng, mỗi hàng đủ chỗ cho x + 3 cây. Bạn thử đổi x để lên đơn đặt cây giống cho cả vườn nhé.", "Giá trị x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, G(x+3,x+2,(x+2)*(x+3)),
        `Có ${f(x+2)} hàng, mỗi hàng ${f(x+3)} ô trồng.`,
        `Nhân từng hạng tử trong ngoặc đầu với cả ngoặc sau.`,
        `(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6. Thay số được ${f(x*x)} + ${f(5*x)} + 6 = ${f((x+2)*(x+3))}.`,
        `Mua ${f((x+2)*(x+3))} cây. Đếm theo hàng bằng ${f(x+2)} × ${f(x+3)} để kiểm tra.`
      ]
    }),
    C("Phân dải nhãn", "Máy in vừa in 6x² + 4x nhãn. Bạn chia đều số nhãn thành 2x dải để phát cho các bàn. Mỗi dải cần cắt ở đâu để có đúng số nhãn?", "Giá trị x", [1,3,5], (x,i) => {
      return [`x = ${f(x)}`, F((6*x*x+4*x)+' nhãn',2*x+' dải',3*x+2+' mỗi dải'),
        `Từ ${f(6*x*x+4*x)} nhãn chia đều cho ${f(2*x)} dải.`,
        `Vì x dương, chia riêng từng hạng tử cho 2x rồi cộng kết quả.`,
        `6x² : (2x) = 3x và 4x : (2x) = 2. Mỗi dải có 3 × ${f(x)} + 2 = ${f(3*x+2)} nhãn.`,
        `Cắt mỗi dải ${f(3*x+2)} nhãn. Nhân với ${f(2*x)} dải thu lại đủ số nhãn ban đầu.`
      ]
    }),
  ],
  "squares-identities": () => [
    C("Bề mặt sáng của bảng", "Biển đèn hình vuông cạnh 30 cm có khung lấn vào trong x cm ở cả bốn phía. Bạn muốn dán chữ vào phần còn sáng. Diện tích ấy bằng bao nhiêu?", "Bề rộng khung", [1,2,4], (x,i) => {
      return [`${f(x)} cm`, R(30-2*x,30-2*x),
        `Hình vuông bên trong đã bớt ${f(x)} cm ở mỗi mép.`,
        `Cạnh còn lại là 30 − 2x vì có hai mép đối diện. Bình phương cả hiệu để tìm diện tích.`,
        `(30 − 2x)² = 900 − 120x + 4x². Thay x = ${f(x)} được 900 − ${f(120*x)} + ${f(4*x*x)} = ${f((30-2*x)**2)} cm².`,
        `Phần sáng rộng ${f((30-2*x)**2)} cm², đúng bằng ${f(30-2*x)} × ${f(30-2*x)}.`
      ]
    }),
    C("Tính nhẩm số tem", "Bạn kiểm kê một tờ tem có 50 + x hàng, mỗi hàng 50 − x con tem. Có cách nào tính nhanh tổng số tem mà không cần đếm từng con không?", "Độ lệch x", [1,3,6], (x,i) => {
      return [`x = ${f(x)}`, B([50+x,50-x],'Hàng','Tem/hàng'),
        `Một số lớn hơn 50 đúng ${f(x)}, số kia nhỏ hơn 50 đúng ${f(x)}.`,
        `Nhân tổng với hiệu của cùng hai số để dùng hằng đẳng thức hiệu hai bình phương.`,
        `(50 + x)(50 − x) = 50² − x². Với x = ${f(x)}, có 2500 − ${f(x*x)} = ${f(2500-x*x)} tem.`,
        `Ghi ${f(2500-x*x)} tem. So với 50 hàng đủ 50 tem mỗi hàng, tờ này ít hơn ${f(x*x)} tem.`
      ]
    }),
  ],
  "cubes-of-sums-differences": () => [
    C("Tăng cỡ hộp trà", "Lòng hộp đựng đồ là khối lập phương cạnh 10 cm. Bạn làm hộp mới, tăng cả ba kích thước bên trong thêm x cm. Hộp mới chứa được bao nhiêu xăng-ti-mét khối?", "Phần tăng", [1,2,3], (x,i) => {
      return [`${f(x)} cm`, H(10+x,10+x,10+x),
        `Hộp mới có ba kích thước cùng bằng ${f(10+x)} cm.`,
        `Thể tích là lập phương của cạnh mới. Khai triển (10 + x)³ = 1000 + 300x + 30x² + x³.`,
        `Với x = ${f(x)}, dung tích là 1000 + ${f(300*x)} + ${f(30*x*x)} + ${f(x**3)} = ${f((10+x)**3)} cm³.`,
        `Ghi ${f((10+x)**3)} cm³ cho hộp mới. Kiểm tra bằng tích ${f(10+x)} × ${f(10+x)} × ${f(10+x)}.`
      ]
    }),
    C("Gộp đất sét màu", "Bạn gộp hai khối đất nặn hình lập phương cạnh 6 cm và x cm để nặn một chú voi. Không mất chút đất nào, bạn có bao nhiêu đất? Thử dùng hằng đẳng thức tổng hai lập phương.", "Cạnh khối sau", [2,4,5], (x,i) => {
      return [`${f(x)} cm`, B([216,x**3],'Khối đầu','Khối sau'),
        `So hai thể tích theo cm³, khối sau có cạnh ${f(x)} cm.`,
        `Cộng hai lập phương vì mỗi khối có ba chiều bằng nhau. Không cộng cạnh trước khi lập phương.`,
        `6³ + x³ = (6 + x)(36 − 6x + x²). Thay vào được ${f(6+x)} × ${f(36-6*x+x*x)} = ${f(216+x**3)} cm³.`,
        `Gộp được ${f(216+x**3)} cm³ đất. Kiểm tra bằng 216 + ${f(x**3)}.`
      ]
    }),
  ],
  "factorising-polynomials": () => [
    C("Chọn kích thước bạt", "Câu lạc bộ cần tấm bạt chữ nhật rộng x + 2 m, diện tích x² + 7x + 10 m². Bạn tính chiều dài để đánh dấu chỗ cắt trên cuộn bạt nhé.", "Giá trị x", [1,2,4], (x,i) => {
      return [`x = ${f(x)}`, R(x+5,x+2),
        `Hình chữ nhật có chiều rộng ${f(x+2)} m, diện tích ${f((x+2)*(x+5))} m².`,
        `Tìm hai số có tổng 7, tích 10. Đó là 2 và 5, giúp tách hạng tử 7x.`,
        `Nhóm x² + 2x + 5x + 10 = (x + 2)(x + 5). Chia cho chiều rộng dương, còn x + 5 = ${f(x+5)} m.`,
        `Đo chiều dài ${f(x+5)} m. Hai cạnh nhân lại được ${f(x+2)} × ${f(x+5)} = ${f((x+2)*(x+5))} m².`
      ]
    }),
    C("Cắt tấm bìa thành dải", "Tấm bìa vuông cạnh x cm đã mất một ô vuông cạnh 3 cm ở góc. Bạn muốn cắt ghép toàn bộ phần còn lại thành dải chữ nhật rộng x − 3 cm. Dải dài bao nhiêu?", "Cạnh ban đầu", [5,7,10], (x,i) => {
      return [`${f(x)} cm`, B([x*x,9],'Cả tấm','Ô cắt'),
        `Hai cột cho diện tích cả tấm và ô bỏ đi theo cm².`,
        `Diện tích còn lại là x² − 9. Phân tích thành tích để tìm chiều dài còn thiếu.`,
        `x² − 3² = (x − 3)(x + 3). Chia cho bề rộng ${f(x-3)} cm, được x + 3 = ${f(x+3)} cm.`,
        `Ghép dải dài ${f(x+3)} cm và rộng ${f(x-3)} cm, diện tích ${f(x*x-9)} cm² đúng bằng phần còn lại.`
      ]
    }),
  ],
  "quadrilaterals": () => [
    C("Cắt góc bìa lịch", "Bạn thiết kế lịch hình tứ giác lồi. Hai góc đầu là 80° và 95°. Sau khi chọn góc thứ ba, bạn cần vẽ góc cuối bao nhiêu độ để khép kín tấm lịch?", "Góc thứ ba", [70,90,115], (x,i) => {
      return [`${f(x)}°`, B([80,95,x,185-x],'A','B','C','D'),
        `Ba cột đầu là góc đã biết, cột cuối là góc cần kiểm tra.`,
        `Kẻ một đường chéo tạo hai tam giác. Tổng bốn góc là 2 × 180° = 360°.`,
        `Góc cuối bằng 360° − 80° − 95° − ${f(x)}° = ${f(185-x)}°.`,
        `Cắt góc ${f(185-x)}°. Cộng bốn số đo để kiểm tra tổng đúng 360°.`
      ]
    }),
    C("Nắn khung diều", "Bạn kiểm tra khung tranh bốn cạnh. Hai góc đối đều bằng x độ, hai góc kia đều bằng 100°. Chọn x nào để bốn góc có tổng đúng?", "Góc đối x", [70,80,90], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc mẫu ${f(x)}° được dùng ở hai đỉnh đối diện.`,
        `Tứ giác cần tổng 360°. Tính cả hai lần mỗi loại góc.`,
        `Tổng hiện tại là 2 × ${f(x)}° + 2 × 100° = ${f(200+2*x)}°.`,
        `${f(x===80?'Tổng đúng 360°. Dùng góc này để phác khung.':'Tổng chưa đúng. Hai góc cần chọn phải chia đều 160°, mỗi góc 80°.')}`
      ]
    }),
  ],
  "isosceles-trapeziums": () => [
    C("Hai mép váy", "Mảnh vải may váy là hình thang cân có hai đáy 30 cm và 50 cm. Bạn đo một cạnh bên rồi tính xem cần cắt bao nhiêu xăng-ti-mét nẹp để viền trọn mảnh vải.", "Cạnh bên", [20,25,30], (x,i) => {
      return [`${f(x)} cm`, B([30,50,x,x],'Trên','Dưới','Trái','Phải'),
        `Hai cột cuối là hai cạnh bên của hình thang cân.`,
        `Hình thang cân có hai cạnh bên bằng nhau nên chỉ cần đo một bên.`,
        `Tổng viền là 30 + 50 + 2 × ${f(x)} = ${f(80+2*x)} cm.`,
        `Cắt ${f(80+2*x)} cm nẹp, chưa tính chỗ nối. Hai đoạn bên cần bằng nhau.`
      ]
    }),
    C("Chỉnh đường chéo biển", "Tấm biển hình thang có hai đáy khác độ dài. Bạn đo một đường chéo được 80 cm. Đường chéo kia phải dài bao nhiêu để biết tấm biển có dạng hình thang cân?", "Đường chéo sau", [77,80,83], (x,i) => {
      return [`${f(x)} cm`, B([80,x],'Chéo A','Chéo B'),
        `Hai đường chéo nối các đỉnh đối diện, dài 80 và ${f(x)} cm.`,
        `Hình thang có hai đường chéo bằng nhau là hình thang cân. Hình thang cân cũng luôn có hai đường chéo bằng nhau.`,
        `Hai số đo lệch ${f(abs(x-80))} cm khi so ${f(x)} cm với 80 cm.`,
        `${f(x===80?'Biển có dạng hình thang cân. Có thể giữ khung.':'Biển chưa cân. Điều chỉnh để hai đường chéo cùng dài 80 cm.')}`
      ]
    }),
  ],
  "parallelograms": () => [
    C("Bộ khung xếp", "Bạn ghép khung hình bình hành bằng bốn thanh gỗ. Một thanh dài 14 cm. Chọn chiều dài thanh kề để tính tổng chiều dài gỗ cần cắt.", "Cạnh kề", [6,8,12], (x,i) => {
      return [`${f(x)} cm`, quad(14,14+.6*x,.8*x,.6*x,.8*x),
        `Hai thanh ngang dài 14 cm. Một thanh xiên dài ${f(x)} cm.`,
        `Hình bình hành có từng đôi cạnh đối bằng nhau. Thanh xiên còn lại cũng dài ${f(x)} cm.`,
        `Chu vi khung bằng 2 × (14 + ${f(x)}) = ${f(28+2*x)} cm.`,
        `Chuẩn bị ${f(28+2*x)} cm thanh. Cắt thành hai đôi bằng nhau theo từng loại.`
      ]
    }),
    C("Nan cửa kéo", "Khi bạn đẩy cửa kéo, ô ABCD đổi dáng nhưng vẫn là hình bình hành. Biết góc A, bạn đoán được số đo hai góc B và C mà không cần đặt thước vào cửa không?", "Góc A", [40,75,105], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc ở đỉnh A rộng ${f(x)}° trong mắt cửa.`,
        `Hai góc đối của hình bình hành bằng nhau. Hai góc kề một cạnh bù nhau.`,
        `Góc C bằng ${f(x)}°. Góc B = 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Đặt góc đối bằng ${f(x)}° và góc kế bằng ${f(180-x)}°. Tổng một cặp kề phải đúng 180°.`
      ]
    }),
  ],
  "rectangles": () => [
    C("Bốn thanh làm bảng", "Khung bảng đã có hai cặp cạnh đối song song. Bạn chỉ được đo một góc trước khi lắp bảng. Số đo nào giúp bạn chắc chắn đó là hình chữ nhật?", "Góc đo", [87,90,93], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc ở một đỉnh của bảng đo được ${f(x)}°.`,
        `Hình bình hành có một góc vuông sẽ có cả bốn góc vuông nhờ các góc đối bằng nhau, các góc kề bù nhau.`,
        `Góc kề bằng 180° − ${f(x)}° = ${f(180-x)}°. So cả hai với 90°.`,
        `${f(x===90?'Cả hai đều vuông, khung là hình chữ nhật.':'Nắn lại khung để góc đo bằng 90° trước khi gắn mặt bảng.')}`
      ]
    }),
    C("Nối hai góc ô kính", "Bạn ghép hai thanh chéo thành chữ X trên ô kính chữ nhật. Biết độ dài một thanh, bạn tính xem cần bao nhiêu vật liệu cho cả hai thanh nhé.", "Thanh đã đo", [45,55,70], (x,i) => {
      return [`${f(x)} cm`, B([x,x],'Chéo A','Chéo B'),
        `Cột đầu là số đo ${f(x)} cm. Cột còn lại là độ dài đường chéo đối xứng.`,
        `Hai đường chéo hình chữ nhật bằng nhau nên thanh thứ hai phải cùng chiều dài.`,
        `Tổng hai thanh là ${f(x)} + ${f(x)} = ${f(2*x)} cm.`,
        `Mua thêm thanh ${f(x)} cm, cả hai dùng ${f(2*x)} cm. Chỗ giao nằm giữa mỗi thanh.`
      ]
    }),
  ],
  "rhombuses-and-squares": () => [
    C("Ráp hoa văn hình thoi", "Bạn ghép hoa văn hình thoi lên bìa sổ. Một đường chéo dài 12 cm. Khi đổi độ dài đường chéo kia, miếng ghép che bao nhiêu diện tích bìa?", "Đường chéo sau", [8,12,16], (x,i) => {
      return [`${f(x)} cm`, quad(6,x/2,12,0,6,-x/2),
        `Hai đường chéo dài 12 cm và ${f(x)} cm, gặp nhau ở giữa.`,
        `Hai đường chéo vuông góc. Chia hình thành hai tam giác chung đáy 12 cm, tổng hai chiều cao bằng ${f(x)} cm.`,
        `Diện tích bằng 12 × ${f(x)} : 2 = ${f(6*x)} cm².`,
        `Dành ${f(6*x)} cm² cho miếng ghép. ${f(x===12?'Hai đường chéo bằng nhau nên miếng này cũng là hình vuông.':'Hai đường chéo khác nhau nên miếng này không phải hình vuông.')}`
      ]
    }),
    C("Kiểm tra khăn vuông", "Bạn tìm một chiếc khăn vuông để gấp hoa. Những chiếc khăn chữ nhật đều có một cạnh 40 cm. Cạnh kề dài bao nhiêu thì bạn chọn được khăn vuông?", "Cạnh kề", [32,40,46], (x,i) => {
      return [`${f(x)} cm`, R(40,x),
        `Khăn có bốn góc vuông và hai kích thước 40 cm, ${f(x)} cm.`,
        `Trong hình chữ nhật, hai cạnh đối bằng nhau. Hai cạnh kề bằng nhau thì cả bốn cạnh bằng nhau.`,
        `Chênh lệch độ dài cạnh là ${f(abs(40-x))} cm khi so ${f(x)} cm với 40 cm.`,
        `${f(x===40?'Đúng hình vuông. Bạn có thể xoay khăn một phần tư vòng mà vẫn vừa chỗ cũ.':'Đây là hình chữ nhật có hai cạnh kề khác nhau. Muốn khăn vuông cần chỉnh cạnh kề về 40 cm.')}`
      ]
    }),
  ],
  "thales-theorem-triangle": () => [
    C("May túi tam giác", "Bạn may dải trang trí DE ngang túi tam giác ABC, song song đáy BC dài 36 cm. D nằm trên AB, E trên AC và AB = 24 cm. Khi bạn đổi vị trí D bằng cách đổi AD, cần cắt DE dài bao nhiêu?", "Độ dài AD", [6,12,18], (x,i) => {
      return [`${f(x)} cm`, S([0,0,36,0],[0,0,0,24],[0,24,36,0],[0,24-x,1.5*x,24-x]),
        `Cạnh bên thẳng đứng dài 24 cm. Dải DE song song đáy, cách đỉnh trên ${f(x)} cm dọc cạnh ấy.`,
        `Vì DE song song BC, định lí Thalès cho DE/BC = AD/AB.`,
        `Thay số được DE = 36 × ${f(x)}/24 = ${f(1.5*x)} cm.`,
        `Cắt dải dài ${f(1.5*x)} cm. Tỉ lệ với đáy bằng ${f(x)}/24, đúng vị trí đánh dấu.`
      ]
    }),
    C("Kiểm tra nét kẻ song song", "Trên lá cờ tam giác MNP, bạn nối A trên MN với B trên MP. Biết MA = 4 cm, MN = 10 cm, MP = 15 cm. Đặt B cách M bao nhiêu để sọc AB song song với NP?", "Độ dài MB", [5,6,8], (x,i) => {
      return [`${f(x)} cm`, S([0,0,10,0],[0,0,0,15],[10,0,0,15],[4,0,0,x]),
        `M ở góc vuông của hình minh họa. A và B cách M lần lượt 4 cm và ${f(x)} cm.`,
        `Theo định lí Thalès đảo, nếu MA/MN = MB/MP thì AB song song NP.`,
        `So 4/10 với ${f(x)}/15 bằng nhân chéo. Ta có 4 × 15 = 60 và 10 × ${f(x)} = ${f(10*x)}.`,
        `${f(x===6?'Hai tích bằng nhau, nét AB song song cạnh NP.':'Hai tỉ số khác nhau. Dời B về mốc 6 cm từ M rồi kẻ lại.')}`
      ]
    }),
  ],
  "triangle-midline": () => [
    C("Giằng giữa cánh diều", "Bạn làm khung tam giác cho chiếc diều. Thanh giằng nối trung điểm hai cạnh. Khi đổi độ dài cạnh thứ ba, cần cắt thanh giằng dài bao nhiêu?", "Cạnh thứ ba", [30,44,58], (x,i) => {
      return [`${f(x)} cm`, S([0,0,x,0],[0,0,x/2,24],[x/2,24,x,0],[x/4,12,3*x/4,12]),
        `Đáy dài ${f(x)} cm. Thanh ngang ở giữa hai cạnh bên.`,
        `Đoạn nối hai trung điểm là đường trung bình, dài bằng nửa cạnh thứ ba.`,
        `Lấy ${f(x)} : 2 = ${f(x/2)} cm.`,
        `Cắt thanh ${f(x/2)} cm. Lắp đúng hai trung điểm thì thanh song song với đáy.`
      ]
    }),
    C("Đường tắt vườn đồi", "Bạn đứng ở trung điểm một cạnh bên của sân tam giác và muốn sang trung điểm cạnh bên kia. Hai cạnh ấy dài 20 m và 24 m. Với độ dài đáy bạn chọn, đi tắt tiết kiệm bao nhiêu mét so với đi qua đỉnh chung?", "Đáy sân", [16,22,30], (x,i) => {
      return [`${f(x)} m`, B([10+12,x/2],'Qua đỉnh','Đường tắt'),
        `Hai cột so đường qua đỉnh và đoạn nối trung điểm. Đáy sân dài ${f(x)} m.`,
        `Đi qua đỉnh mất nửa mỗi cạnh bên, bằng 20 : 2 + 24 : 2 = 22 m.`,
        `Đường tắt là đường trung bình nên dài ${f(x)} : 2 = ${f(x/2)} m.`,
        `Đi thẳng tiết kiệm 22 − ${f(x/2)} = ${f(22-x/2)} m mỗi lượt.`
      ]
    }),
  ],
  "angle-bisector-theorem": () => [
    C("Chia đáy logo", "Bạn gấp tam giác giấy ABC sao cho hai cạnh AB = 6 cm và AC = 9 cm nằm trên cùng một tia. Nếp gấp chia đôi góc A và gặp BC tại D. Với đáy bạn chọn, D cách B bao xa?", "Độ dài BC", [5,10,12.5], (x,i) => {
      return [`${f(x)} cm`, L(0,.4*x,0,x),
        `Mốc 0 là B. Mũi tên tới D nằm trên đáy dài ${f(x)} cm.`,
        `Đường phân giác chia đáy theo tỉ lệ hai cạnh kề nên BD : DC = 6 : 9 = 2 : 3.`,
        `Đáy gồm 5 phần, BD lấy 2 phần nên BD = ${f(x)} × 2/5 = ${f(.4*x)} cm.`,
        `Từ B đo ${f(.4*x)} cm. Phần còn lại tới C dài ${f(.6*x)} cm, đúng 3 phần.`
      ]
    }),
    C("Lối vào vườn", "Vườn tam giác ABC có lối đi AD chia đôi góc A, gặp BC tại D. Bạn đo được AB dài 15 m và BD dài 10 m. Biết thêm DC, bạn tính được chiều dài hàng rào AC không?", "Đoạn DC", [6,8,12], (x,i) => {
      return [`${f(x)} m`, B([10,x],'BD','DC'),
        `Hai phần của BC do phân giác tạo ra dài 10 m và ${f(x)} m.`,
        `Cạnh AB ứng với đoạn BD, còn cạnh AC ứng với DC. Tỉ số AC/AB bằng DC/BD.`,
        `Thay số được AC = 15 × ${f(x)}/10 = ${f(1.5*x)} m.`,
        `Ghi AC dài ${f(1.5*x)} m. Kiểm tra ${f(1.5*x)} × 10 = 15 × ${f(x)}.`
      ]
    }),
  ],
  "g8-collecting-classifying-data": () => [
    C("Thống kê người đến bể bơi", "Hội sách có 12 bạn đăng kí buổi sáng và 8 bạn buổi trưa. Mỗi bạn chỉ đến một buổi. Khi biết thêm số bạn buổi chiều, bạn cần chuẩn bị bao nhiêu vòng tay, mỗi bạn một chiếc?", "Buổi chiều", [6,9,14], (x,i) => {
      return [`${f(x)} người`, B([12,8,x],'Sáng','Trưa','Chiều'),
        `Mỗi cột là số người ở một buổi. Cột cuối có ${f(x)} người.`,
        `Tên buổi là nhóm phân loại, số người là số liệu đếm. Ghi mỗi người vào đúng một nhóm.`,
        `Cộng các cột được 12 + 8 + ${f(x)} = ${f(20+x)} người.`,
        `Chuẩn bị ${f(20+x)} vòng tay. So tổng này với số dòng trong sổ để phát hiện đếm thiếu.`
      ]
    }),
    C("Phiếu chọn màu mực", "Lớp chọn bút làm quà. Mỗi bạn trong 30 bạn chọn mực tím hoặc xanh. Bạn đã đếm xong phiếu tím. Điền số nào vào ô phiếu xanh để biết cần mua bao nhiêu bút xanh?", "Chọn tím", [9,15,21], (x,i) => {
      return [`${f(x)} bạn`, W(x,30),
        `Phần tô màu ứng với ${f(x)} người chọn mực tím trên 30 người.`,
        `Vì mỗi bạn chỉ chọn một màu nên hai hàng phải cộng thành 30.`,
        `Số chọn xanh bằng 30 − ${f(x)} = ${f(30-x)}. Tỉ lệ chọn xanh là ${f(30-x)}/30 = ${f((30-x)*100/30)}%.`,
        `Điền ${f(30-x)} vào ô xanh. Kiểm tra hai phần hình tròn cộng lại vừa kín cả hình.`
      ]
    }),
  ],
  "analysing-charts": () => [
    C("Bánh bán trong ba ngày", "Tiệm bánh mới mở bán được 30 ổ ngày đầu và 45 ổ ngày sau. Thêm số ổ bán ngày thứ ba vào biểu đồ. Có đúng là mỗi ngày tiệm đều bán nhiều hơn hôm trước không?", "Ngày cuối", [35,45,55], (x,i) => {
      return [`${f(x)} ổ`, P([1,30],[2,45],[3,x]),
        `Trục ngang là ngày, trục đứng là số ổ. Ngày thứ ba bán ${f(x)} ổ.`,
        `Đọc từng đoạn liên tiếp. Muốn tăng liên tục thì ngày sau phải nhiều hơn ngày trước.`,
        `Đoạn đầu tăng 45 − 30 = 15 ổ. Đoạn sau thay đổi ${f(x)} − 45 = ${f(x-45)} ổ.`,
        `${f(x>45?'Cả hai đoạn đều tăng, có thể báo số ổ bán ra tăng qua từng ngày.':x===45?'Ngày cuối đi ngang, chỉ tăng từ ngày đầu sang ngày thứ hai.':'Đoạn cuối đi xuống. Dù ngày cuối bán nhiều hơn ngày đầu, không thể nói tăng liên tục.')}`
      ]
    }),
    C("Đọc cột khách tham quan", "Bản tin thư viện có hai cột khách đọc sách cao 8 và 5 khoảng vạch tính từ 0. Bạn thử đổi số khách ứng với mỗi khoảng. Hai cột chênh nhau bao nhiêu khách?", "Mỗi khoảng", [2,5,10], (x,i) => {
      return [`${f(x)} khách`, B([8*x,5*x],'Khu A','Khu B'),
        `Hình đã đổi sang số khách. Mỗi khoảng trên biểu đồ gốc là ${f(x)} khách.`,
        `Hai cột chênh 8 − 5 = 3 khoảng. Muốn ra số khách phải nhân với giá trị một khoảng.`,
        `Khu A có ${f(8*x)} khách, khu B có ${f(5*x)} khách, chênh ${f(8*x)} − ${f(5*x)} = ${f(3*x)} khách.`,
        `Khu A đông hơn ${f(3*x)} khách. Đừng ghi chênh 3 khách khi 3 chỉ là số khoảng vạch.`
      ]
    }),
  ],
  "intro-algebraic-fractions": () => [
    C("Dây trên từng cuộn", "Cửa hàng chia đều 3x² + 6x mét dây thành 3x cuộn. Chọn x dương sao cho 3x là số nguyên. Mỗi cuộn cần ghi bao nhiêu mét trên nhãn?", "Giá trị x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, F((3*x*x+6*x)+' m',3*x+' cuộn',x+2+' m/cuộn'),
        `Chia ${f(3*x*x+6*x)} m cho ${f(3*x)} cuộn giống nhau.`,
        `Mẫu số đếm số cuộn, phải khác 0. Phân tích tử thành 3x(x + 2).`,
        `Rút gọn (3x² + 6x)/(3x) = x + 2. Với x = ${f(x)}, ta có ${f(x)} + 2 = ${f(x+2)} m.`,
        `Ghi ${f(x+2)} m lên nhãn mỗi cuộn. Nhân lại với ${f(3*x)} cuộn được ${f(3*x*x+6*x)} m.`
      ]
    }),
    C("Tỉ lệ sách minh họa", "Tủ sách có 2x cuốn minh họa trong tổng số 5x + 10 cuốn. Bạn muốn theo dõi tỉ lệ sách minh họa khi tủ lớn dần. Với mỗi giá trị x bạn chọn, hãy thay số rồi rút gọn phân số chỉ phần sách minh họa.", "Giá trị x", [2,4,6], (x,i) => {
      return [`x = ${f(x)}`, B([2*x,5*x+10],'Minh họa','Tất cả'),
        `So ${f(2*x)} cuốn minh họa với ${f(5*x+10)} cuốn cả kho.`,
        `Tỉ lệ cần tìm là 2x/(5x + 10). Chỉ được khử nhân tử chung của cả tử và mẫu.`,
        `Thay x = ${f(x)} được ${f(2*x)}/${f(5*x+10)}. Chia cả hai cho ${f([4,2,4][i])}, được ${f([1,4,3][i])}/${f([5,15,10][i])}.`,
        `Ghi tỉ lệ ${f([1,4,3][i])}/${f([5,15,10][i])}. Không gạch bỏ x trong một phép cộng vì 10 không chứa nhân tử x.`
      ]
    }),
  ],
  "add-subtract-algebraic-fractions": () => [
    C("Hai lớp màu", "Bạn sơn nền một tấm biển hết 3/x lít, rồi vẽ họa tiết hết 1/(2x) lít. Với mỗi x dương, cần chuẩn bị tổng cộng bao nhiêu lít sơn?", "Giá trị x", [2,4,5], (x,i) => {
      return [`x = ${f(x)}`, B([3/x,1/(2*x)],'Nền','Họa tiết'),
        `Hai cột là số lít dùng cho từng phần khi x = ${f(x)}.`,
        `Cần cộng hai phân thức khác mẫu. Quy đồng 3/x thành 6/(2x).`,
        `Tổng là (6 + 1)/(2x) = 7/(2x). Với x = ${f(x)}, lượng sơn là 7/${f(2*x)} = ${f(7/(2*x))} lít.`,
        `Chuẩn bị ${f(7/(2*x))} lít. Trừ phần họa tiết ${f(1/(2*x))} lít sẽ còn đúng ${f(3/x)} lít cho nền.`
      ]
    }),
    C("Rút ngắn lượt giao hàng", "Cùng một tuyến đường dài 24 km, xe có thể chạy đều với tốc độ x hoặc x + 4 km/h. Nếu đi liền một mạch, chọn tốc độ cao hơn giúp bạn tới sớm bao nhiêu giờ?", "Tốc độ đầu", [4,8,12], (x,i) => {
      return [`${f(x)} km/h`, B([24/x,24/(x+4)],'Lượt cũ','Lượt mới'),
        `Hai cột là thời gian đi 24 km với tốc độ ${f(x)} và ${f(x+4)} km/h.`,
        `Thời gian là quãng đường chia vận tốc. Lấy thời gian chậm trừ thời gian nhanh.`,
        `Hiệu 24/x − 24/(x + 4) có tử số sau quy đồng là 24(x + 4) − 24x = 96. Mẫu là x(x + 4).`,
        `Tiết kiệm 96/(${f(x)} × ${f(x+4)}) = ${f(96/x/(x+4))} giờ, tức ${f(5760/x/(x+4))} phút.`
      ]
    }),
  ],
  "multiply-divide-algebraic-fractions": () => [
    C("Xẻ tấm vải mẫu", "Bạn thử cắt vải chữ nhật dài 6/x m, rộng x/8 m. Khi đổi x dương, dáng mảnh vải thay đổi. Còn lượng vải tính bằng mét vuông có đổi không?", "Giá trị x", [2,3,6], (x,i) => {
      return [`x = ${f(x)}`, R(6/x,x/8),
        `Hai kích thước là ${f(6/x)} m và ${f(x/8)} m.`,
        `Nhân phân thức bằng cách nhân tử với tử, mẫu với mẫu.`,
        `(6/x) × (x/8) = 6x/(8x) = 3/4 vì x khác 0. Thử ${f(6/x)} × ${f(x/8)} = 0,75.`,
        `Diện tích luôn là 0,75 m². Bạn có thể đổi dáng tấm vải mà vẫn dùng cùng lượng vải.`
      ]
    }),
    C("Chia gói bột màu", "Xưởng có 12/x kg bột và muốn chia đều vào các túi, mỗi túi 1/(2x) kg. Đổi x dương, bạn có cần lấy thêm túi không?", "Giá trị x", [1,2,4], (x,i) => {
      return [`x = ${f(x)}`, B([12/x,1/(2*x)],'Cả lô','Một túi'),
        `Cột cao là khối lượng cả lô, cột thấp là khối lượng một túi, theo kg.`,
        `Chia khối lượng cả lô cho khối lượng mỗi túi. Đảo phân thức thứ hai rồi nhân.`,
        `(12/x) : (1/(2x)) = (12/x) × 2x = 24. Với x = ${f(x)}, tính trực tiếp ${f(12/x)} : ${f(1/(2*x))} = 24.`,
        `Luôn cần 24 túi. Khi khối lượng cả lô giảm thì khối lượng từng túi cũng giảm cùng tỉ lệ.`
      ]
    }),
  ],
  "linear-equations-one-unknown": () => [
    C("Điểm sau ba vòng", "Đội bạn vào cuộc với 8 điểm và ghi thêm số điểm bằng nhau trong 3 vòng. Bảng chỉ còn hiện tổng điểm cuối cùng. Bạn nhớ lại xem mỗi vòng đội ghi thêm bao nhiêu điểm nhé.", "Tổng điểm", [23,29,38], (x,i) => {
      return [`${f(x)} điểm`, F('8 điểm','3 vòng',x+' điểm'),
        `Bắt đầu từ 8, sau 3 vòng có ${f(x)} điểm.`,
        `Gọi a là số điểm mỗi vòng. Cộng ba lần vào điểm đầu, ta được 8 + 3a = ${f(x)}.`,
        `Trừ 8 ở hai vế rồi chia cho 3, được a = (${f(x)} − 8) : 3 = ${f((x-8)/3)}.`,
        `Ghi ${f((x-8)/3)} điểm mỗi vòng. Cộng 8 + 3 × ${f((x-8)/3)} được đúng ${f(x)}.`
      ]
    }),
    C("Mức thưởng thành viên", "Thẻ thành viên bắt đầu từ 0 điểm. Mỗi lần mua hàng, bạn tích 4 điểm. Bạn đã dùng 12 điểm đổi quà. Nhìn số dư, bạn biết mình đã mua hàng bao nhiêu lần chưa?", "Điểm còn lại", [8,16,24], (x,i) => {
      return [`${f(x)} điểm`, B([x,12],'Còn lại','Đã đổi'),
        `Điểm còn ${f(x)}, đã dùng 12 điểm. Mỗi lượt mua có mức thưởng cố định.`,
        `Gọi n là số lượt. Điểm ban đầu 4n bớt 12 còn ${f(x)}, nên 4n − 12 = ${f(x)}.`,
        `Hoàn lại số đã đổi, 4n = ${f(x+12)}. Chia cho 4 được n = ${f((x+12)/4)}.`,
        `Có ${f((x+12)/4)} lượt mua. Kiểm tra ${f((x+12)/4)} × 4 − 12 = ${f(x)} điểm.`
      ]
    }),
  ],
  "g8-equation-word-problems": () => [
    C("Phối hai loại hoa", "Bạn bó hoa tặng cô. Cứ mỗi bông hồng, bạn ghép 2 bông cúc, rồi thêm 3 bông cúc cho cả bó. Biết tổng số hoa, bạn cần bao nhiêu bông mỗi loại?", "Tổng số hoa", [12,18,24], (x,i) => {
      const y=(x-3)/3
      return [`${f(x)} bông`, D(y,2*y+3,'flower'),
        `Hoa hồng là nhóm đầu, cúc là nhóm sau. Cả bó có ${f(x)} bông.`,
        `Gọi số hồng là a. Cúc có 2a + 3 bông nên a + 2a + 3 = ${f(x)}.`,
        `Gộp rồi trừ 3, ta có 3a = ${f(x-3)}. Chia cho 3 được a = ${f(y)}.`,
        `Cắm ${f(y)} hồng và ${f(2*y+3)} cúc. Cộng lại có đủ ${f(x)} bông.`
      ]
    }),
    C("Tuổi của hai anh em", "Hai anh em đố nhau đoán tuổi. Anh hơn bạn 6 tuổi và chỉ tiết lộ tổng số tuổi năm nay. Bạn tìm được tuổi từng người từ hai manh mối ấy không?", "Tổng số tuổi", [20,24,30], (x,i) => {
      const y=(x-6)/2
      return [`${f(x)} tuổi`, B([y,y+6],'Bạn','Anh'),
        `Tổng hai cột là ${f(x)} tuổi. Cột anh cao hơn 6 đơn vị.`,
        `Đặt tuổi bạn là a. Tuổi anh là a + 6, vậy a + (a + 6) = ${f(x)}.`,
        `Rút gọn 2a = ${f(x)} − 6 = ${f(x-6)}. Chia đôi được a = ${f(y)}.`,
        `Bạn ${f(y)} tuổi, anh ${f(y+6)} tuổi. Kiểm tra cả tổng ${f(x)} và hiệu 6.`
      ]
    }),
  ],
  "intro-functions-graphs": () => [
    C("Đổi giờ sang phút", "Nhật kí học tập lưu thời gian bằng giờ, còn biểu đồ của lớp dùng phút. Với số giờ bạn chọn, cần đánh dấu điểm nào trên đồ thị giờ và phút?", "Số giờ", [0.5,1.5,2], (x,i) => {
      return [`${f(x)} giờ`, P([0,0],[x,60*x]),
        `Trục ngang là số giờ, trục đứng là số phút. Chọn hoành độ ${f(x)}.`,
        `Mỗi số giờ ứng với đúng một số phút nên số phút là hàm số của số giờ.`,
        `Vì mỗi giờ có 60 phút, ta dùng y = 60x. Thay số được 60 × ${f(x)} = ${f(60*x)}.`,
        `Ghi điểm (${f(x)} giờ, ${f(60*x)} phút). Chia ${f(60*x)} cho 60 để đổi ngược về giờ.`
      ]
    }),
    C("Diện tích ô cửa vuông", "Bạn nhập cạnh x dm vào ứng dụng vẽ cửa sổ vuông. Mỗi độ dài có cho đúng một diện tích không? Thử vài giá trị để xem diện tích có là hàm số của x không nhé.", "Cạnh cửa", [2,3,5], (x,i) => {
      return [`${f(x)} dm`, P(...Array.from({length:x+1},(_,j)=>[j,j*j])),
        `Đồ thị nối các điểm mẫu, trục ngang là cạnh, trục đứng là diện tích.`,
        `Mỗi giá trị x dương xác định duy nhất diện tích y = x² nên đây là hàm số.`,
        `Khi cạnh ${f(x)} dm, diện tích là ${f(x)} × ${f(x)} = ${f(x*x)} dm².`,
        `Đánh dấu điểm (${f(x)}, ${f(x*x)}) trên đồ thị. Nếu cạnh gấp đôi thì diện tích gấp bốn lần.`
      ]
    }),
  ],
  "linear-functions-graphs": () => [
    C("Nạp thẻ thư viện", "Thẻ đọc sách có sẵn 20 nghìn đồng. Cuối mỗi tuần bạn nạp 5 nghìn đồng và chưa tiêu khoản nào. Sau lần nạp của tuần đã chọn, bạn đánh dấu số dư ở điểm nào trên đồ thị?", "Số tuần", [2,4,7], (x,i) => {
      return [`${f(x)} tuần`, P([0,20],[x,20+5*x]),
        `Điểm đầu ứng với 20 nghìn. Điểm cuối ở tuần ${f(x)}.`,
        `Số dư gồm phần ban đầu và phần tăng theo số tuần nên dùng hàm bậc nhất y = 5x + 20.`,
        `Thay x = ${f(x)} được y = 5 × ${f(x)} + 20 = ${f(5*x+20)} nghìn đồng.`,
        `Đánh dấu điểm (${f(x)}, ${f(5*x+20)}). Số dư lúc này đủ chi ${f(5*x+20)} nghìn đồng.`
      ]
    }),
    C("Băng giấy máy in", "Máy in bắt đầu với cuộn giấy dài 40 m, mỗi phút dùng đều 3 m. Đến lúc bạn kiểm tra, còn bao nhiêu mét giấy? Đường biểu diễn số giấy còn lại đi lên hay đi xuống?", "Thời gian", [3,7,12], (x,i) => {
      return [`${f(x)} phút`, P([0,40],[x,40-3*x]),
        `Đường đi từ mức 40 m đến điểm có hoành độ ${f(x)} phút.`,
        `Mỗi phút giảm 3 m nên hệ số của x là −3. Hàm số là y = 40 − 3x khi giấy chưa hết.`,
        `Sau ${f(x)} phút còn 40 − 3 × ${f(x)} = ${f(40-3*x)} m.`,
        `Ghi còn ${f(40-3*x)} m. Đồ thị đi xuống vì mỗi phút máy lấy bớt giấy.`
      ]
    }),
  ],
  "gradient-of-a-line": () => [
    C("Bậc dốc đường đua", "Bạn vẽ mặt cắt đường chạy trên sườn đồi. Cứ đi ngang 10 m thì mặt đường cao thêm một đoạn. Từ độ tăng ấy, bạn ghi hệ số góc nào lên bản vẽ?", "Độ cao tăng", [1,2,4], (x,i) => {
      return [`${f(x)} m`, P([0,0],[10,x]),
        `Đoạn thẳng đi sang phải 10 m và đi lên ${f(x)} m.`,
        `Hệ số góc là độ thay đổi theo chiều đứng chia cho độ thay đổi theo chiều ngang.`,
        `Hệ số góc bằng (${f(x)} − 0)/(10 − 0) = ${f(x/10)}.`,
        `Mỗi mét ngang tăng ${f(x/10)} m. Hệ số càng lớn thì đoạn dốc càng cao trên cùng chiều ngang.`
      ]
    }),
    C("Giảm nhiệt trong phòng", "Khi bắt đầu quan sát, nhiệt kế chỉ 30 °C. Nhiệt độ giảm đều trong 5 giờ. Từ số đo cuối, bạn tìm hệ số góc và giải thích mỗi giờ trời lạnh thêm bao nhiêu nhé.", "Nhiệt độ cuối", [20,24,28], (x,i) => {
      return [`${f(x)} °C`, P([0,30],[5,x]),
        `Sau 5 giờ đường nhiệt độ đi từ 30 °C tới ${f(x)} °C.`,
        `Giữ thứ tự cuối trừ đầu ở cả trục nhiệt độ và trục thời gian.`,
        `Tính hệ số góc (${f(x)} − 30)/(5 − 0) = ${f((x-30)/5)}.`,
        `Dấu âm báo nhiệt độ giảm. Trung bình mỗi giờ giảm ${f((30-x)/5)} °C, trong 5 giờ giảm ${f(30-x)} °C.`
      ]
    }),
  ],
  "possible-favourable-outcomes": () => [
    C("Thăm nhận quà sách", "Ở hội sách, hộp có 16 thăm giống nhau bên ngoài. Một số thăm được sách, còn lại được bút. Trộn đều rồi rút một thăm, cơ hội bạn nhận được sách là bao nhiêu?", "Thăm nhận sách", [2,6,12], (x,i) => {
      return [`${f(x)} thăm`, D(x,16-x,'book'),
        `Mỗi biểu tượng là một thăm. Nhóm xanh gồm ${f(x)} thăm nhận sách.`,
        `Mỗi thăm có cùng cơ hội. Chia số thăm phù hợp cho tổng số thăm.`,
        `Xác suất là ${f(x)}/16 = ${f(x/16)}, tức ${f(x/16*100)}%.`,
        `Ghi ${f(x/16*100)}% cơ hội nhận sách. Có ${f(16-x)} thăm khác nên vẫn có thể nhận bút.`
      ]
    }),
    C("Bốc số hàng ghế", "Trên chuyến xe dã ngoại, mỗi thẻ ghi một số khác nhau từ 1 tới n. Rút được số chẵn thì ngồi gần cửa. Nếu thẻ nào cũng dễ được rút như nhau, cơ hội ngồi gần cửa là bao nhiêu?", "Số thăm n", [5,8,11], (x,i) => {
      return [`${f(x)} thăm`, D(floor(x/2),ceil(x/2)),
        `Nhóm xanh là thăm chẵn, nhóm cam là thăm lẻ trong ${f(x)} thăm.`,
        `Đếm số chẵn bằng cách ghép từng cặp liên tiếp kể từ 1. Mỗi cặp gồm một lẻ và một chẵn.`,
        `Có ${f(floor(x/2))} cặp trọn vẹn nên có ${f(floor(x/2))} số chẵn trong ${f(x)} số.`,
        `Cơ hội ngồi gần cửa là ${f(floor(x/2))}/${f(x)}. Nếu còn một số thừa cuối dãy thì số ấy lẻ.`
      ]
    }),
  ],
  "experimental-theoretical-probability": () => [
    C("Đoán màu hạt", "Bạn thử vận may với 3 hạt xanh và 7 hạt vàng cùng kích thước. Mỗi lượt bạn rút ngẫu nhiên một hạt, bỏ lại rồi trộn đều. Sau 40 lượt, tỉ lệ rút được hạt xanh lệch bao nhiêu điểm phần trăm so với lí thuyết?", "Số lượt xanh", [8,12,15], (x,i) => {
      return [`${f(x)} lượt`, B([30,2.5*x],'Lí thuyết','Đã thử'),
        `Cột đầu là 30% theo thành phần túi. Cột sau theo ${f(x)} lượt xanh trong 40 lần thử.`,
        `Lí thuyết cho 3/10 = 30%. Thực nghiệm dùng số lần xanh chia tổng lần rút.`,
        `Thực nghiệm là ${f(x)}/40 = ${f(2.5*x)}%. Độ lệch so với 30% là ${f(abs(2.5*x-30))} điểm phần trăm.`,
        `Ghi lại cả số lần thử. Một đợt 40 lần có thể cho tỉ lệ khác lí thuyết dù rút ngẫu nhiên đúng cách.`
      ]
    }),
    C("Vòng quay phần thưởng", "Vòng quay có 4 phần đều nhau và dễ trúng như nhau, chỉ một phần có quà. Bạn ghi kết quả 80 lượt đầu. Dùng tần suất vừa quan sát, bạn dự đoán 40 lượt tới có bao nhiêu lượt trúng quà?", "Lượt đã trúng", [16,20,24], (x,i) => {
      return [`${f(x)} lượt`, B([x/80*40,10],'Ước tính','Lí thuyết'),
        `Hai cột so số lượt dự đoán trong 40 lần từ dữ liệu và từ mô hình vòng quay.`,
        `Dùng ${f(x)}/80 làm xác suất thực nghiệm. Lí thuyết là 1/4 nên trung bình 40 lượt có 10 lượt trúng.`,
        `Ước lượng theo dữ liệu được 40 × ${f(x)}/80 = ${f(x/2)} lượt.`,
        `Dự trù khoảng ${f(x/2)} lượt trúng theo mẫu. Số thực tế vẫn có thể thay đổi nên đừng coi đây là giới hạn phần thưởng.`
      ]
    }),
  ],
  "similar-triangles": () => [
    C("Kéo lớn biển chỉ đường", "Bạn phóng to biển tam giác có đáy 20 cm, chiều cao 12 cm, giữ nguyên hình dạng. Chọn độ dài đáy mới rồi tính chiều cao tương ứng để cắt biển lớn nhé.", "Đáy lớn", [30,40,50], (x,i) => {
      return [`${f(x)} cm`, tri(x,x/2,.6*x),
        `Biển lớn có đáy ${f(x)} cm, cùng dáng với biển mẫu.`,
        `Hai tam giác đồng dạng có tỉ số chiều cao bằng tỉ số hai cạnh đáy tương ứng.`,
        `Hệ số phóng là ${f(x)}/20 = ${f(x/20)}. Chiều cao mới bằng 12 × ${f(x/20)} = ${f(.6*x)} cm.`,
        `Đo ${f(.6*x)} cm vuông góc với đáy. Chia chiều cao cho đáy vẫn được 12/20.`
      ]
    }),
    C("Thu nhỏ đường chạy", "Bạn dựng mô hình đường chạy tam giác có chu vi thật 360 m. Trên mô hình, 1 m ứng với n mét ngoài đời. Bạn cần cắt bao nhiêu mét dây viền trọn một vòng?", "Số mét thật n", [30,45,60], (x,i) => {
      return [`${f(x)} m`, B([360/x,360/(x*2)],'Chu vi','Nửa vòng'),
        `Cột đầu là chu vi thu nhỏ, cột sau là nửa chu vi. Tỉ lệ 1 trên ${f(x)}.`,
        `Mỗi cạnh cùng chia cho ${f(x)} thì tổng ba cạnh cũng chia cho ${f(x)}.`,
        `Chu vi mô hình là 360 : ${f(x)} = ${f(360/x)} m.`,
        `Lấy ${f(360/x)} m dây cho trọn vòng. Nhân lại ${f(x)} lần sẽ tương ứng 360 m.`
      ]
    }),
  ],
  "triangle-similarity-conditions": () => [
    C("Mẫu gấp góc khăn", "Khăn tam giác mẫu có hai góc 50° và 60°. Khăn mới có một góc 50°, góc bạn chọn nhỏ hơn 70°. Hai khăn có cùng hình dạng dù kích thước có thể khác nhau không?", "Góc mới", [45,60,65], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Một góc khăn mới là 50°, góc đang thử là ${f(x)}°.`,
        `Hai góc tương ứng bằng nhau thì hai tam giác đồng dạng. Nếu không khớp, so đủ ba góc để tránh bỏ sót cách xoay.`,
        `Góc cuối mẫu là 180° − 50° − 60° = 70°. Góc cuối khăn mới là 180° − 50° − ${f(x)}° = ${f(130-x)}°.`,
        `${f(x===60?'Hai bộ góc giống nhau. Có thể phóng mẫu mà vẫn giữ dáng khăn.':'Bộ góc khác nhau. Phóng to hay thu nhỏ cũng không làm hai khăn đồng dạng.')}`
      ]
    }),
    C("Mảnh ghép mô hình", "Bạn phóng to khung tam giác có hai thanh 4 cm và 6 cm kẹp góc 50°. Trên khung mới, thanh 4 cm thành 8 cm, góc giữ nguyên. Độ dài bạn chọn cho thanh kia có giữ đúng tỉ lệ không?", "Thanh thứ hai", [10,12,14], (x,i) => {
      return [`${f(x)} cm`, B([8/4,x/6],'Cặp đầu','Cặp sau'),
        `Hai cột biểu diễn tỉ số các cặp cạnh kề cùng góc 50°.`,
        `Dùng trường hợp cạnh – góc – cạnh. Góc xen giữa đã bằng nhau nên chỉ cần so hai tỉ số.`,
        `Tỉ số đầu là 8/4 = 2. Để tỉ số sau cũng bằng 2, thanh thứ hai phải dài 6 × 2 = 12 cm.`,
        `${f(x===12?'Thanh 12 cm đạt yêu cầu, khung lớn gấp đôi khung mẫu.':'Thanh '+x+' cm không khớp. Đổi sang 12 cm nếu muốn khung lớn giống mẫu.')}`
      ]
    }),
  ],
  "pythagoras-theorem": () => [
    C("Dây kéo cờ ngang sân", "Bạn căng dây trang trí từ góc này tới góc đối diện của sân chữ nhật rộng 12 m. Hai đầu dây cao bằng nhau. Với chiều dài sân bạn chọn, cần bao nhiêu mét dây căng thẳng?", "Chiều dài sân", [16,35,9], (x,i) => {
      return [`${f(x)} m`, T(x,12),
        `Hai cạnh góc vuông dài ${f(x)} m và 12 m. Dây đi theo cạnh huyền.`,
        `Tính bình phương mỗi cạnh góc vuông rồi cộng lại theo định lí Pythagore.`,
        `Độ dài dây là √(${f(x)}² + 12²) = √${f(x*x+144)} = ${f(hypot(x,12))} m.`,
        `Chuẩn bị ít nhất ${f(hypot(x,12))} m cho đoạn thẳng. Chừa thêm nếu cần thắt nút.`
      ]
    }),
    C("Đo góc sân bằng dây", "Muốn kiểm tra góc sân O, bạn đánh dấu A và B trên hai cạnh, cách O lần lượt 9 m và 12 m. Số đo AB nào xác nhận đây là góc vuông?", "Khoảng AB", [14,15,16], (x,i) => {
      return [`${f(x)} m`, B([225,x*x],'OA² + OB²','AB²'),
        `Cột thứ nhất là tổng bình phương hai cạnh, cột sau là bình phương đoạn nối hai mốc.`,
        `Dùng định lí Pythagore đảo. Góc tại O vuông khi và chỉ khi AB² = OA² + OB².`,
        `Ta có 9² + 12² = 225, còn ${f(x)}² = ${f(x*x)}.`,
        `${f(x===15?'Hai kết quả bằng nhau nên góc sân vuông.':'Góc chưa vuông. Giữ hai khoảng từ O cố định và chỉnh đến khi AB bằng 15 m.')}`
      ]
    }),
  ],
  "right-triangle-similarity": () => [
    C("Đèn chiếu bóng rối", "Bạn diễn rối bóng với một đèn nhỏ coi như nguồn sáng điểm. Chân rối cách đèn 20 cm trên đường ngang. Rối cao 12 cm, rối và màn đều vuông góc đường ấy. Dời màn ra phía sau rối, bóng cao bao nhiêu?", "Đèn đến màn", [40,60,90], (x,i) => {
      return [`${f(x)} cm`, S([0,0,x,0],[20,0,20,12],[x,0,x,.6*x],[0,0,x,.6*x]),
        `Tia qua đầu rối chạm màn cách đèn ${f(x)} cm.`,
        `Hai tam giác vuông chung góc ở đèn nên đồng dạng.`,
        `Chiều cao bóng chia cho 12 bằng ${f(x)}/20. Vậy bóng cao 12 × ${f(x)} : 20 = ${f(.6*x)} cm.`,
        `Dành ít nhất ${f(.6*x)} cm chiều cao màn cho bóng. Đưa màn ra xa làm bóng lớn lên.`
      ]
    }),
    C("Dốc cầu mô hình", "Bạn làm cầu dốc theo mẫu tam giác vuông có cạnh ngang 8 cm và cạnh đứng 6 cm. Cầu lớn có cạnh ngang 24 cm. Bạn chọn chiều cao bao nhiêu để giữ nguyên độ dốc?", "Cạnh đứng", [15,18,21], (x,i) => {
      return [`${f(x)} cm`, T(24,x),
        `Tam giác vuông lớn có hai cạnh góc vuông 24 cm và ${f(x)} cm.`,
        `Hai tam giác vuông đồng dạng nếu hai cặp cạnh góc vuông tương ứng cùng tỉ số.`,
        `Cạnh ngang tăng 24 : 8 = 3 lần. Cạnh đứng cần bằng 6 × 3 = 18 cm.`,
        `${f(x===18?'Cao 18 cm giữ nguyên góc dốc.':'Điều chỉnh độ cao từ '+x+' cm về 18 cm để khớp độ dốc mẫu.')}`
      ]
    }),
  ],
  "similar-shapes": () => [
    C("Phóng hình bông hoa", "Bạn in bông hoa rộng 6 cm² lên thiệp. Máy nhân mọi độ dài với cùng một hệ số. Bông hoa sau khi phóng to chiếm bao nhiêu diện tích giấy?", "Mức phóng", [2,3,4], (x,i) => {
      return [`${f(x)} lần`, B([6,6*x*x],'Cũ','Mới'),
        `Hai cột là diện tích trước và sau khi tăng chiều dài ${f(x)} lần.`,
        `Chia hình thành các ô nhỏ. Chiều ngang và dọc cùng tăng nên diện tích nhân bình phương hệ số.`,
        `Diện tích mới bằng 6 × ${f(x)}² = ${f(6*x*x)} cm².`,
        `Dự trù ${f(6*x*x)} cm² màu. Nếu chỉ nhân ${f(x)} lần thì bạn mới tính tăng một chiều.`
      ]
    }),
    C("Thu nhỏ bản vẽ sân bóng", "Trên bản vẽ gốc, đường viền sân chữ nhật dài tổng cộng 90 cm. Bạn thu nhỏ cả hình theo cùng một tỉ lệ. Cần bao nhiêu xăng-ti-mét chỉ để đi hết đường viền bản sao?", "Tỉ lệ giữ lại", [40,60,80], (x,i) => {
      return [`${f(x)}%`, B([90,.9*x],'Gốc','Bản sao'),
        `Chiều dài mỗi cạnh còn ${f(x)}% so với bản gốc.`,
        `Chu vi là tổng độ dài các cạnh. Mọi cạnh cùng nhân một hệ số thì chu vi cũng nhân hệ số đó.`,
        `Hệ số thu nhỏ là ${f(x)}/100 = ${f(x/100)}. Đường biên dài 90 × ${f(x/100)} = ${f(.9*x)} cm.`,
        `Chuẩn bị ${f(.9*x)} cm viền. Chia ngược cho ${f(x/100)} sẽ được 90 cm.`
      ]
    }),
  ],
  "regular-triangular-pyramids": () => [
    C("Khối chóp trưng bày", "Bạn làm mô hình kim tự tháp có đáy vuông cạnh 9 cm và đỉnh nằm trên tâm đáy. Khi đổi chiều cao vuông góc với đáy, thể tích mô hình thay đổi thế nào?", "Chiều cao", [4,6,10], (x,i) => {
      return [`${f(x)} cm`, F('81 cm²',x+' cm',27*x+' cm³'),
        `Từ diện tích đáy 81 cm² và chiều cao ${f(x)} cm suy ra thể tích.`,
        `Cạnh đáy 9 cm cho diện tích 9² = 81 cm². Chóp chỉ chiếm một phần ba thể tích lăng trụ cùng đáy và chiều cao.`,
        `Thể tích chóp bằng 81 × ${f(x)} : 3 = ${f(27*x)} cm³.`,
        `Dùng ${f(27*x)} cm³ vật liệu nếu đúc đặc. Không dùng độ dài cạnh bên thay chiều cao.`
      ]
    }),
    C("Bọc mặt bên hộp chóp", "Bạn bọc ba mặt bên của hộp hình chóp tam giác đều. Mỗi cạnh đáy dài 8 cm. Chọn chiều cao mặt bên từ đỉnh tới trung điểm cạnh đáy. Không bọc đáy, bạn cần bao nhiêu giấy?", "Chiều cao mặt bên", [5,7,9], (x,i) => {
      return [`${f(x)} cm`, tri(8,4,x),
        `Hình là một trong ba mặt bên giống nhau, đáy 8 cm, cao ${f(x)} cm.`,
        `Tính diện tích một tam giác bên bằng nửa tích đáy và chiều cao mặt ấy.`,
        `Một mặt cần 8 × ${f(x)} : 2 = ${f(4*x)} cm². Ba mặt cần 3 × ${f(4*x)} = ${f(12*x)} cm².`,
        `Lấy ${f(12*x)} cm² giấy, chưa tính mép dán. Không cộng đáy vì chỉ bọc ba mặt bên.`
      ]
    }),
  ],
  "coordinate-transformations": () => [
    C("Ảnh của điểm A", "Trên mặt phẳng toạ độ có điểm A(3; 2). Bạn chọn một phép đối xứng. Ảnh A' của A có toạ độ thế nào?", "Phép đối xứng", ['qua trục Ox','qua trục Oy','qua gốc O'], (x,i) => {
      const img = [[3,-2],[-3,2],[-3,-2]][i], m = v => f(v).replace('-','−')
      return [x, P([3,2],img),
        `Hai chấm là A(3; 2) và ảnh A'(${m(img[0])}; ${m(img[1])}).`,
        [`Đối xứng qua trục Ox giữ nguyên hoành độ, đổi dấu tung độ.`,`Đối xứng qua trục Oy giữ nguyên tung độ, đổi dấu hoành độ.`,`Đối xứng qua gốc O đổi dấu cả hoành độ lẫn tung độ.`][i],
        `Từ A(3; 2) ta được A'(${m(img[0])}; ${m(img[1])}).`,
        `Kiểm tra: trung điểm AA' là (${m((3+img[0])/2)}; ${m((2+img[1])/2)}), ${['nằm trên trục Ox','nằm trên trục Oy','trùng với gốc O'][i]}.`
      ]
    }),
    C("Robot đi trên lưới", "Robot đứng ở điểm M(2; 1). Bạn ra lệnh cho robot tịnh tiến theo một vectơ. Robot dừng ở điểm nào?", "Vectơ tịnh tiến", ['(3; 0)','(0; −4)','(−2; 3)'], (x,i) => {
      const [a,b] = [[3,0],[0,-4],[-2,3]][i], m = v => f(v).replace('-','−'), plus = v => v<0 ? '('+m(v)+')' : f(v)
      return [x, S([2,1,2+a,1+b]),
        `Mũi tên đi từ M(2; 1) đến điểm robot dừng lại.`,
        `Tịnh tiến theo vectơ (a; b): cộng a vào hoành độ, cộng b vào tung độ.`,
        `Hoành độ mới 2 + ${plus(a)} = ${m(2+a)}, tung độ mới 1 + ${plus(b)} = ${m(1+b)}.`,
        `Robot dừng ở M'(${m(2+a)}; ${m(1+b)}). Đoạn MM' song song và bằng vectơ đã cho.`
      ]
    }),
  ],
  "scatter-plots-two-way-tables": () => [
    C("Giờ tự học và điểm", "Biểu đồ phân tán ghi số giờ tự học mỗi tuần và điểm kiểm tra của năm bạn. Đường xu hướng gần đúng là y = 2x + 15. Với số giờ bạn chọn, dự đoán điểm (thang 50).", "Số giờ tự học", [4,8,12], (x,i) => {
      return [`${f(x)} giờ`, P([2,19],[4,24],[6,26],[8,32],[10,34],[x,2*x+15]),
        `Năm chấm là dữ liệu đã có. Chấm cuối là dự đoán cho ${f(x)} giờ.`,
        `Các chấm đi lên gần một đường thẳng: học nhiều hơn thì điểm thường cao hơn.`,
        `Thay x = ${f(x)} vào đường xu hướng: y = 2 · ${f(x)} + 15 = ${f(2*x+15)}.`,
        `Dự đoán khoảng ${f(2*x+15)} điểm. Đây là xu hướng chung, không chắc đúng cho từng bạn.`
      ]
    }),
    C("Bảng hai chiều", "Lớp có 25 bạn nữ. Bảng hai chiều ghi số bạn nữ thích và không thích chơi thể thao. Trong các bạn nữ, tỉ lệ thích thể thao là bao nhiêu phần trăm?", "Nữ thích thể thao", [12,15,20], (x,i) => {
      return [`${f(x)} bạn`, B([x,25-x],'Nữ thích','Nữ không thích'),
        `Hai cột là hàng "Nữ" của bảng: ${f(x)} bạn thích, ${f(25-x)} bạn không thích.`,
        `Tỉ lệ theo hàng: chia cho tổng của hàng "Nữ" là 25, không chia cho cả lớp.`,
        `${f(x)} : 25 = ${f(x/25)}.`,
        `${f(x*4)}% bạn nữ thích thể thao.`
      ]
    }),
  ],
}
