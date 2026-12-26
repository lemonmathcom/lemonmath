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
  "simultaneous-equations-intro": () => [
    C("Ghép toa tàu", "Bạn lắp đoàn tàu đồ chơi 8 toa cho 40 hành khách. Toa nhỏ có 4 ghế, toa lớn có 6 ghế. Chọn bao nhiêu toa nhỏ để mỗi người có đúng một ghế, không thừa ghế nào?", "Toa nhỏ", [2,4,6], (x,i) => {
      return [`${f(x)} toa`, B([x,8-x],'Nhỏ','Lớn'),
        `Có ${f(x)} toa nhỏ và ${f(8-x)} toa lớn.`,
        `Gọi số toa nhỏ và lớn là a, b. Điều kiện là a + b = 8 và 4a + 6b = 40.`,
        `Thử cặp (${f(x)}, ${f(8-x)}). Tổng toa bằng 8, tổng ghế bằng 4 × ${f(x)} + 6 × ${f(8-x)} = ${f(48-2*x)}.`,
        `${f(x===4?'Cặp này thỏa cả hai phương trình, có thể ráp tàu.':'Đủ toa nhưng chưa đúng 40 ghế. Thử đổi số toa nhỏ.')}`
      ]
    }),
    C("Đóng gói bút màu", "Bạn cần 30 bút làm quà. Túi A có 3 bút, túi B có 5 bút, cửa hàng chỉ bán nguyên túi. Chọn số túi B rồi xem bạn có thể mua vừa đủ bằng cách thêm túi A không nhé.", "Túi B", [2,3,6], (x,i) => {
      return [`${f(x)} túi`, B([5*x,30-5*x],'Bút túi B','Bút còn lại'),
        `Đã có ${f(x)} túi B với ${f(5*x)} bút. Phần còn lại dành cho túi A.`,
        `Gọi a và b là số túi. Phương trình hai ẩn 3a + 5b = 30 chỉ nhận số túi nguyên không âm trong thực tế.`,
        `Thay b = ${f(x)} được 3a = 30 − ${f(5*x)} = ${f(30-5*x)}, nên a = ${f(30-5*x)}/3.`,
        `${f(x===2?'20 không chia hết cho 3, không thể đóng đúng số bút với lựa chọn này.':'Lấy '+(30-5*x)/3+' túi A. Hai loại vừa đủ 30 bút.')}`
      ]
    }),
  ],
  "solving-simultaneous-equations": () => [
    C("Số người trên hai xe", "Hai xe cùng chở khách đi tham quan. Xe đầu nhiều hơn xe sau 6 khách. Nhìn tổng số khách, bạn tính mỗi xe cần bao nhiêu suất ăn, mỗi khách một suất nhé.", "Tổng khách", [28,32,40], (x,i) => {
      return [`${f(x)} khách`, B([x/2+3,x/2-3],'Xe đầu','Xe sau'),
        `Tổng hai cột là ${f(x)} người, chênh 6 người.`,
        `Gọi số người là a và b. Ta có a + b = ${f(x)} và a − b = 6.`,
        `Cộng hai phương trình để khử b, được 2a = ${f(x+6)}. Vậy a = ${f(x/2+3)} và b = ${f(x)} − ${f(x/2+3)} = ${f(x/2-3)}.`,
        `Xếp ${f(x/2+3)} người lên xe đầu và ${f(x/2-3)} lên xe sau. Hiệu đúng 6.`
      ]
    }),
    C("Giá bộ màu", "Tiệm vẽ tính 70 nghìn đồng cho một bộ màu và hai cây cọ. Một người bạn mua hai bộ màu và một cây cọ. Biết thêm số tiền bạn trả, bạn tìm được giá từng món không?", "Đơn thứ hai", [80,95,110], (x,i) => {
      const a=(2*x-70)/3,b=(70-a)/2
      return [`${f(x)} nghìn`, B([a,b],'Bộ màu','Cọ'),
        `Hai cột ghi đơn giá theo nghìn đồng. Tổng đơn thứ hai là ${f(x)} nghìn.`,
        `Đặt giá bộ màu là a, cọ là b. Ta có a + 2b = 70 và 2a + b = ${f(x)}.`,
        `Nhân phương trình sau với 2 rồi trừ phương trình đầu được 3a = ${f(2*x-70)}. Suy ra a = ${f(a)}, b = (70 − ${f(a)}) : 2 = ${f(b)}.`,
        `Ghi ${f(a)} nghìn mỗi bộ, ${f(b)} nghìn mỗi cọ. Kiểm tra 2 × ${f(a)} + ${f(b)} = ${f(x)}.`
      ]
    }),
  ],
  "simultaneous-equation-problems": () => [
    C("Gà và thỏ giấy", "Tủ trưng bày có 15 con vật giấy, chỉ gồm gà hai chân và thỏ bốn chân. Bạn đã đếm hết số chân. Có cách nào biết số gà và số thỏ mà không cần mở tủ không?", "Tổng số chân", [36,44,54], (x,i) => {
      const y=(x-30)/2
      return [`${f(x)} chân`, B([15-y,y],'Gà','Thỏ'),
        `Hai cột là số con. Tổng chân cần đạt là ${f(x)}.`,
        `Đặt số gà và thỏ là a, b. Theo đầu và chân có a + b = 15 và 2a + 4b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau. Ta có 2b = ${f(x-30)}, nên b = ${f(y)} và a = ${f(15-y)}.`,
        `Làm ${f(15-y)} con gà và ${f(y)} con thỏ. Kiểm tra tổng chân ${f(2*(15-y))} + ${f(4*y)} = ${f(x)}.`
      ]
    }),
    C("Pha màu từ hai bình", "Để tô phông sân khấu, bạn cần 1 000 ml nước màu. Bình A chứa 10% màu, bình B chứa 40% màu theo thể tích. Giả sử các thể tích cộng được, bạn đong mỗi bình bao nhiêu để đạt nồng độ đã chọn?", "Tỉ lệ màu", [16,25,34], (x,i) => {
      const y=(10*x-100)/.3
      return [`${f(x)}%`, B([1000-y,y],'Bình A','Bình B'),
        `Hai cột là số ml từ từng bình để đạt ${f(x)}% màu.`,
        `Gọi lượng lấy là a, b ml. Tổng thể tích a + b = 1000, tổng lượng màu 0,1a + 0,4b = ${f(10*x)}.`,
        `Thay a = 1000 − b, ta có 100 + 0,3b = ${f(10*x)}. Suy ra b = ${f(y)}, a = ${f(1000-y)}.`,
        `Đong ${f(1000-y)} ml từ A và ${f(y)} ml từ B. Riêng màu chiếm ${f(10*x)} ml trên 1000 ml.`
      ]
    }),
  ],
  "equations-reducible-to-linear": () => [
    C("Chia tiền sân cầu", "Nhóm của bạn thuê sân hết 240 nghìn đồng. Hai bạn nữa đến kịp giờ chơi nên cả nhóm chia đều tiền sân lại. Từ số tiền mỗi người trả, bạn tìm số bạn ban đầu nhé.", "Mỗi người", [20,24,30], (x,i) => {
      return [`${f(x)} nghìn`, F('240 nghìn',x+' mỗi bạn',240/x+' bạn'),
        `Chia tổng tiền sân theo mức góp ${f(x)} nghìn cho mỗi người.`,
        `Nếu ban đầu có a bạn, nhóm mới có a + 2 bạn. Ta có 240/(a + 2) = ${f(x)} với a dương.`,
        `Nhân cả hai vế với a + 2 rồi chia cho ${f(x)}. Được a + 2 = ${f(240/x)}, suy ra a = ${f(240/x-2)}.`,
        `Lúc đầu có ${f(240/x-2)} bạn. Thêm hai bạn, thu ${f(240/x)} × ${f(x)} = 240 nghìn.`
      ]
    }),
    C("Tìm cỡ bìa gốc", "Bạn cắt một ô vuông cạnh 2 cm khỏi góc tấm bìa vuông cạnh a cm. Ghép hết phần còn lại thành dải rộng a − 2 cm. Biết chiều dài dải, bạn tìm được cạnh tấm bìa ban đầu không?", "Chiều dài dải", [7,10,14], (x,i) => {
      return [`${f(x)} cm`, R(x,x-4),
        `Dải ghép có chiều dài ${f(x)} cm và bề rộng bằng cạnh bìa trừ 2 cm.`,
        `Cạnh a lớn hơn 2 nên mẫu khác 0. Lập phương trình (a² − 4)/(a − 2) = ${f(x)}.`,
        `Tách a² − 4 = (a − 2)(a + 2). Rút gọn được a + 2 = ${f(x)}, suy ra a = ${f(x-2)}.`,
        `Cắt bìa vuông cạnh ${f(x-2)} cm. Kiểm tra ${f(x-2)} > 2 nên ô khoét nằm vừa.`
      ]
    }),
  ],
  "inequalities-and-properties": () => [
    C("Thưởng đều cho hai đội", "Trước vòng thưởng, đội A có 24 điểm còn đội B có 29 điểm. Cả hai cùng được cộng một số điểm như nhau. Liệu phần thưởng ấy có thể đưa đội A lên trước không?", "Điểm cộng", [3,8,15], (x,i) => {
      return [`${f(x)} điểm`, B([24+x,29+x],'Đội A','Đội B'),
        `Hai đội đều vừa nhận ${f(x)} điểm.`,
        `Cộng cùng một số vào hai vế của bất đẳng thức giữ nguyên chiều so sánh.`,
        `Từ 24 < 29 suy ra 24 + ${f(x)} < 29 + ${f(x)}, tức ${f(24+x)} < ${f(29+x)}.`,
        `A vẫn kém 5 điểm. Cộng đều không làm thay đổi đội dẫn đầu.`
      ]
    }),
    C("Bớt điểm vì lỗi", "Lan và Bình đều xuất phát với 50 điểm. Lan mắc 2 lỗi, Bình mắc 5 lỗi. Mỗi lỗi đều bị trừ cùng một số điểm lớn hơn 0. Đổi mức trừ có làm thay đổi người dẫn đầu không?", "Mỗi lỗi trừ", [1,3,6], (x,i) => {
      return [`${f(x)} điểm`, B([50-2*x,50-5*x],'Lan','Bình'),
        `Mỗi lỗi làm mất ${f(x)} điểm. Cả hai cùng xuất phát từ 50.`,
        `Vì 2 < 5, nhân hai vế với −${f(x)} phải đổi chiều, nên −${f(2*x)} > −${f(5*x)}.`,
        `Cộng 50 vào cả hai vế, được 50 − ${f(2*x)} > 50 − ${f(5*x)}, tức ${f(50-2*x)} > ${f(50-5*x)}.`,
        `Lan hơn ${f(3*x)} điểm. Bình mắc thêm 3 lỗi nên mất thêm đúng 3 × ${f(x)} điểm.`
      ]
    }),
  ],
  "linear-inequalities-one-unknown": () => [
    C("Xếp thùng lên xe", "Xe chỉ được chở tối đa 500 kg hàng. Sau khi cân phần đã xếp lên xe, bạn cần tính xem có thể thêm nhiều nhất bao nhiêu thùng nguyên, mỗi thùng nặng 35 kg.", "Hàng có sẵn", [80,130,210], (x,i) => {
      const y=floor((500-x)/35)
      return [`${f(x)} kg`, B([x,35*y,500],'Đã có','Thêm','Tối đa'),
        `Cột cuối là giới hạn 500 kg, hai cột trước là các phần tải trọng.`,
        `Với n thùng, cần ${f(x)} + 35n ≤ 500. Trừ tải có sẵn trước.`,
        `Chia cho 35 được n ≤ ${f(500-x)}/35. Số nguyên lớn nhất thỏa điều kiện là ${f(y)}.`,
        `Xếp ${f(y)} thùng, tổng ${f(x+35*y)} kg. Nếu thêm một thùng sẽ thành ${f(x+35*y+35)} kg, vượt giới hạn.`
      ]
    }),
    C("Đọc cho hết truyện", "Bạn muốn đọc xong sách trước ngày trả. Mỗi tối bạn đọc được nhiều nhất 18 trang. Với số trang còn lại, cần dành ít nhất bao nhiêu buổi tối, kể cả tối đọc dở một phần?", "Trang còn lại", [72,89,112], (x,i) => {
      return [`${f(x)} trang`, F(x+' trang','18 mỗi tối',ceil(x/18)+' tối'),
        `Số trang cần đọc là ${f(x)}. Mỗi tối đọc tối đa 18 trang.`,
        `Gọi n là số tối, ta cần 18n ≥ ${f(x)} để đủ thời gian.`,
        `Suy ra n ≥ ${f(x)}/18. Chọn số nguyên nhỏ nhất không thấp hơn thương, được ${f(ceil(x/18))}.`,
        `Dành ${f(ceil(x/18))} tối. Sau ${f(ceil(x/18)-1)} tối, còn ${f(x-18*(ceil(x/18)-1))} trang cho tối cuối.`
      ]
    }),
  ],
  "square-roots-radicals": () => [
    C("Đường chéo của bìa", "Bạn kẻ đường chéo trên tấm bìa chữ nhật rộng 6 cm. Chọn chiều dài, tính đường chéo dưới dạng căn rồi xem thước 15 cm có đủ đo một lần không.", "Chiều dài", [8,12,16], (x,i) => {
      const a=36+x*x
      return [`${f(x)} cm`, T(x,6),
        `Đường chéo là cạnh huyền của tam giác vuông có hai cạnh ${f(x)} và 6 cm.`,
        `Theo Pythagore, bình phương đường chéo bằng tổng bình phương hai cạnh.`,
        `Ta có d² = ${f(x)}² + 6² = ${f(a)}. Lấy căn không âm được d = √${f(a)} cm.`,
        `Vì ${f(a)} ${f(a<=225?'<':'>')} 15² nên thước ${f(a<=225?'đủ':'không đủ')} dài để đo một lần.`
      ]
    }),
    C("Mặt ghép vuông", "Bạn muốn ghép tranh vuông bằng các ô vuông đơn vị. Dùng hết ô, không cắt và không chừa khe, bạn có xếp được số ô nguyên bằng nhau theo cả hai chiều không?", "Số ô", [36,42,64], (x,i) => {
      const n=floor(sqrt(x))
      return [`${f(x)} ô`, B([x,floor(sqrt(x))**2],'Đã có','Ghép được'),
        `Cột đầu là ${f(x)} ô, cột sau là hình vuông lớn nhất ghép được.`,
        `Một hình vuông có n hàng, mỗi hàng n ô nên cần n² ô.`,
        `Vì ${f(n)}² = ${f(n*n)} và ${f(n+1)}² = ${f((n+1)**2)}, số nguyên lớn nhất không vượt √${f(x)} là ${f(n)}.`,
        `Ghép ${f(n)} hàng, mỗi hàng ${f(n)} ô. ${f(n*n===x?'Vừa đủ toàn bộ số ô.':'Còn '+(x-n*n)+' ô, không thể dùng hết thành một hình vuông.')}`
      ]
    }),
  ],
  "square-roots-multiply-divide": () => [
    C("Ô cửa ghép kính", "Ô cửa vuông có diện tích 900 cm². Bạn chia thành lưới vuông gồm các ô bằng nhau để dán kính màu. Mỗi miếng kính cần có cạnh dài bao nhiêu?", "Số ô", [4,9,25], (x,i) => {
      return [`${f(x)} ô`, G(sqrt(x),sqrt(x),x),
        `Lưới có ${f(sqrt(x))} ô mỗi chiều, tất cả ${f(x)} ô.`,
        `Mỗi ô có diện tích 900/${f(x)} cm². Lấy căn bậc hai để tìm cạnh.`,
        `√(900/${f(x)}) = √900/√${f(x)} = 30/${f(sqrt(x))} = ${f(30/sqrt(x))} cm.`,
        `Cắt mỗi ô cạnh ${f(30/sqrt(x))} cm. Ghép ${f(sqrt(x))} ô được chiều dài 30 cm.`
      ]
    }),
    C("Nhân diện tích sân vuông", "Sân chơi mẫu là hình vuông rộng 49 m². Bạn vẽ một sân vuông mới có diện tích gấp số lần đã chọn. Mỗi cạnh của sân mới dài bao nhiêu mét?", "Diện tích gấp", [4,9,16], (x,i) => {
      return [`${f(x)} lần`, R(7*sqrt(x),7*sqrt(x)),
        `Diện tích quy hoạch là 49 × ${f(x)} = ${f(49*x)} m².`,
        `Cạnh vuông là căn bậc hai của diện tích. Hai thừa số không âm nên tách được căn của tích.`,
        `√(49 × ${f(x)}) = √49 × √${f(x)} = 7 × ${f(sqrt(x))} = ${f(7*sqrt(x))} m.`,
        `Đo cạnh ${f(7*sqrt(x))} m. Diện tích tăng ${f(x)} lần nhưng cạnh chỉ tăng ${f(sqrt(x))} lần.`
      ]
    }),
  ],
  "simplifying-root-expressions": () => [
    C("Đèn dọc đường chéo", "Sân khấu có nhiều tấm trang trí vuông cạnh 3 m. Bạn gắn một dây đèn theo đường chéo mỗi tấm. Không tính dây nối giữa các tấm, cần bao nhiêu mét dây đèn?", "Số tấm", [2,3,5], (x,i) => {
      return [`${f(x)} tấm`, B([x*3,3*x*sqrt(2)],'Tổng cạnh','Tổng chéo'),
        `So chiều dài của ${f(x)} cạnh với ${f(x)} đường chéo, tính bằng mét.`,
        `Mỗi đường chéo dài √(3² + 3²) = √18 = √(9 × 2) = 3√2 m.`,
        `Nhân với số tấm được ${f(x)} × 3√2 = ${f(3*x)}√2 m, xấp xỉ ${f(fmt(3*x*sqrt(2)))} m.`,
        `Nếu chỉ mua tròn mét, lấy ít nhất ${f(ceil(3*x*sqrt(2)))} m để đủ nối các đỉnh.`
      ]
    }),
    C("Ghép thanh tre", "Bạn ghép một thanh tre dài √75 dm với thanh thứ hai thành cán cờ. Hai đầu chỉ chạm nhau, không chồng lên nhau. Chọn thanh thứ hai rồi viết gọn chiều dài cả cán.", "Thanh thứ hai", [12,27,48], (x,i) => {
      const n=sqrt(x/3)
      return [`√${f(x)} dm`, B([sqrt(75),sqrt(x)],'Thanh A','Thanh B'),
        `Hai cột lần lượt là √75 và √${f(x)} dm.`,
        `Đưa thừa số chính phương ra khỏi căn để hai căn có cùng phần √3.`,
        `Ta có √75 = 5√3 và √${f(x)} = ${f(n)}√3. Tổng bằng (5 + ${f(n)})√3 = ${f(5+n)}√3 dm.`,
        `Ghi chiều dài khoảng ${f(fmt((5+n)*sqrt(3)))} dm. Cộng độ dài từng thanh, không cộng hai số dưới dấu căn.`
      ]
    }),
  ],
  "cube-roots": () => [
    C("Hộp đá viên", "Bạn làm khối đá lạnh hình lập phương cho mô hình. Biết thể tích khối đá cần có, bạn chọn khuôn với cạnh trong dài bao nhiêu xăng-ti-mét?", "Thể tích", [27,64,216], (x,i) => {
      const n=round(Math.cbrt(x))
      return [`${f(x)} cm³`, H(n,n,n),
        `Ba chiều khuôn bằng nhau. Lòng khuôn chứa ${f(x)} cm³.`,
        `Gọi cạnh là a. Vì thể tích bằng a³, muốn tìm cạnh phải lấy căn bậc ba.`,
        `Tính ∛${f(x)} = ${f(n)} vì ${f(n)} × ${f(n)} × ${f(n)} = ${f(x)}.`,
        `Chọn khuôn cạnh trong ${f(n)} cm. Đo cả chiều cao để tránh nhầm với khay chỉ có đáy vuông.`
      ]
    }),
    C("Ghép tháp lập phương", "Bạn xếp kín một khối lập phương lớn bằng những khối nhỏ cạnh 2 cm. Từ số khối nhỏ đã dùng, bạn tính xem cần chừa bao nhiêu chiều cao trên kệ.", "Số khối nhỏ", [8,27,125], (x,i) => {
      const n=round(Math.cbrt(x))
      return [`${f(x)} khối`, H(2*n,2*n,2*n),
        `Khối lớn có cùng số khối nhỏ theo cả ba chiều, tổng cộng ${f(x)} khối.`,
        `Tìm số lớp bằng căn bậc ba của tổng số khối, vì mỗi chiều có cùng số viên.`,
        `Có ∛${f(x)} = ${f(n)} lớp. Mỗi lớp cao 2 cm nên cao ${f(n)} × 2 = ${f(2*n)} cm.`,
        `Để trống ít nhất ${f(2*n)} cm chiều cao. Kiểm tra ${f(n)} lớp, mỗi lớp ${f(n*n)} khối.`
      ]
    }),
  ],
  "acute-angle-trig-ratios": () => [
    C("Độ dốc ván trượt", "Bạn thử các ván dốc trên mô hình, giữ khoảng cách ngang giữa hai đầu bằng 8 dm. Khi đổi độ cao đầu trên, tang của góc giữa ván và nền bằng bao nhiêu?", "Độ cao", [2,4,6], (x,i) => {
      return [`${f(x)} dm`, T(8,x),
        `Cạnh ngang dài 8 dm, đầu cao hơn nền ${f(x)} dm.`,
        `Chọn góc ở chân ván. Chiều cao là cạnh đối và chiều ngang là cạnh kề.`,
        `Tang bằng cạnh đối chia cạnh kề, tức tan α = ${f(x)}/8 = ${f(x/8)}.`,
        `Ghi tan α = ${f(x/8)}. Tăng độ cao mà giữ chiều ngang khiến ván dốc hơn.`
      ]
    }),
    C("Đường dây kéo buồm", "Bạn căng sợi dây dài 10 m giữa hai móc ở độ cao khác nhau. Từ độ chênh cao, bạn tính sin của góc giữa dây và phương ngang nhé.", "Chênh cao", [3,6,8], (x,i) => {
      return [`${f(x)} m`, T(sqrt(100-x*x),x),
        `Cạnh huyền là dây 10 m, cạnh đứng cao ${f(x)} m.`,
        `Góc cần xét ở chân dây. Cạnh đứng đối diện góc ấy.`,
        `Lấy cạnh đối chia cạnh huyền, ta có sin α = ${f(x)}/10 = ${f(x/10)}.`,
        `Dùng sin α = ${f(x/10)} để so các cách căng dây. Chênh cao lớn hơn thì góc nghiêng lớn hơn.`
      ]
    }),
  ],
  "right-triangle-side-angle-relations": () => [
    C("Tầm vươn cần máy", "Cần cẩu mô hình có tay cần dài 12 cm. Khi bạn nâng cần tạo một góc với phương ngang, đầu cần vươn ra được bao nhiêu xăng-ti-mét theo chiều ngang tính từ khớp quay?", "Góc nâng", [30,45,60], (x,i) => {
      const a=x*PI/180
      return [`${f(x)}°`, T(12*cos(a),12*sin(a)),
        `Đoạn xiên dài 12 cm, góc với đáy là ${f(x)}°.`,
        `Tầm vươn ngang là cạnh kề, cần máy là cạnh huyền. Dùng côsin góc nâng.`,
        `Từ cos ${f(x)}° = d/12, suy ra d = 12 × cos ${f(x)}° ≈ ${f(fmt(12*cos(a)))} cm.`,
        `Đánh dấu khoảng ${f(fmt(12*cos(a)))} cm theo chiều ngang. Nâng góc cao hơn làm tầm vươn ngắn lại.`
      ]
    }),
    C("Chiều cao chóp lều", "Nhìn từ đầu lều, bạn thấy mép lều cách chân đường cao 2 m trên nền phẳng. Biết góc mái lều với nền trong mặt cắt này, bạn tính được chiều cao đỉnh lều không?", "Góc nghiêng", [30,45,60], (x,i) => {
      const h=2*tan(x*PI/180)
      return [`${f(x)}°`, T(2,h),
        `Đáy tam giác vuông dài 2 m, góc ở mép lều là ${f(x)}°.`,
        `Chiều cao đối diện góc ở mép. Chiều ngang 2 m là cạnh kề.`,
        `Ta có tan ${f(x)}° = h/2, nên h = 2 × tan ${f(x)}° ≈ ${f(fmt(h))} m.`,
        `Đỉnh cao khoảng ${f(fmt(h))} m. Đo theo phương đứng, vì độ dài mặt nghiêng lớn hơn chiều cao.`
      ]
    }),
  ],
  "intro-to-circles": () => [
    C("Vành bánh xe", "Bạn làm bánh xe mô hình và muốn nối tâm với vành bằng nan thẳng. Biết đường kính bánh xe, bạn cắt mỗi nan dài bao nhiêu nếu bỏ qua phần gắn?", "Đường kính", [36,48,64], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Vành tròn có đường kính ${f(x)} cm, trục đặt ở tâm.`,
        `Bất kỳ điểm nào trên vành đều cách tâm một bán kính. Đường kính bằng hai bán kính.`,
        `Độ dài nan là ${f(x)} : 2 = ${f(x/2)} cm.`,
        `Dùng nan dài ${f(x/2)} cm. Đặt hai nan thẳng hàng ngược chiều nhau thì vừa đủ đường kính ${f(x)} cm.`
      ]
    }),
    C("Cầu nối hai bờ ao", "Bạn phác hai vị trí cầu qua ao tròn. Một cầu qua tâm, cầu kia song song nhưng lệch tâm. Cầu nào có đoạn nằm trên mặt ao dài hơn? Đoạn qua tâm dài bao nhiêu?", "Bán kính", [3,5,7], (x,i) => {
      return [`${f(x)} m`, O(x),
        `Hình tròn bán kính ${f(x)} m. Hãy tưởng tượng đường thẳng nối hai bờ qua tâm.`,
        `Cầu qua tâm là đường kính, dây dài nhất của đường tròn. Cầu lệch tâm ngắn hơn.`,
        `Cầu qua tâm dài 2 × ${f(x)} = ${f(2*x)} m.`,
        `Nếu cần qua đúng tâm, dự kiến ${f(2*x)} m cho phần trên mặt ao. Dời sang bên thì đoạn trên mặt ao ngắn hơn.`
      ]
    }),
  ],
  "arcs-and-chords": () => [
    C("Thanh gỗ trên mặt trống", "Bạn đặt thanh gỗ ngang mặt trống tròn bán kính 10 cm, hai đầu vừa chạm vành. Biết khoảng cách vuông góc từ tâm tới thanh, bạn cần cắt thanh dài bao nhiêu?", "Cách tâm", [6,8,9], (x,i) => {
      const n=sqrt(100-x*x)
      return [`${f(x)} cm`, T(sqrt(100-x*x),x),
        `Tam giác có cạnh huyền 10 cm. Cạnh đứng từ tâm tới giữa thanh dài ${f(x)} cm.`,
        `Đường từ tâm vuông góc với dây đi qua trung điểm dây. Tính nửa thanh bằng định lí Pythagore.`,
        `Nửa dây dài √(10² − ${f(x)}²) ≈ ${f(fmt(n))} cm. Cả dây dài 2√${f(100-x*x)} ≈ ${f(fmt(2*n))} cm.`,
        `Cắt thanh khoảng ${f(fmt(2*n))} cm. Dây càng xa tâm thì phần nằm trong đường tròn càng ngắn.`
      ]
    }),
    C("Hai điểm trên mâm xoay", "Bạn đánh hai dấu trên vành mâm tròn để tô màu cung dài hơn. Góc ở tâm bạn đo được chắn cung nhỏ. Vậy cung lớn có số đo bao nhiêu độ?", "Góc ở tâm", [50,90,140], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng quạt ứng với góc ở tâm ${f(x)}° và cung nhỏ giữa hai dấu.`,
        `Số đo cung nhỏ bằng góc ở tâm chắn nó. Hai cung ghép thành một vòng.`,
        `Cung lớn bằng 360° − ${f(x)}° = ${f(360-x)}°.`,
        `Muốn xoay theo quãng dài hơn giữa hai dấu, xoay ${f(360-x)}°. Cộng với ${f(x)}° được đủ vòng.`
      ]
    }),
  ],
  "arc-length-sector-area": () => [
    C("Đường chạy quanh sân tròn", "Trên đường chạy tròn bán kính 30 m, bạn chạy từ cờ xuất phát đến cờ kế tiếp theo cung đã chọn. Biết góc ở tâm, hãy tính quãng đường với π ≈ 3,14.", "Góc quét", [60,90,120], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Cung chạy là phần vành của quạt ${f(x)}° trên vòng tròn.`,
        `Chu vi cả vòng xấp xỉ 2 × 3,14 × 30 = 188,4 m. Cung chiếm ${f(x)}/360 vòng.`,
        `Độ dài cung xấp xỉ 188,4 × ${f(x)}/360 = ${f(188.4*x/360)} m.`,
        `Ghi chạy khoảng ${f(188.4*x/360)} m. Đo dọc mép cong vì nối thẳng hai đầu sẽ ngắn hơn.`
      ]
    }),
    C("Cắt miếng bánh quạt", "Bạn cắt bánh tròn bán kính 12 cm bằng hai đường từ tâm ra vành. Bạn chọn góc ở tâm của miếng bánh. Mặt trên cần phủ kem rộng bao nhiêu? Hãy giữ π khi tính rồi làm tròn kết quả đến hàng phần trăm.", "Góc miếng bánh", [45,90,135], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng màu nằm giữa hai bán kính, góc ở tâm ${f(x)}°.`,
        `Diện tích cả mặt là π × 12² = 144π cm². Miếng chiếm ${f(x)}/360 hình tròn.`,
        `Nhân 144π × ${f(x)}/360 = ${f(.4*x)}π cm².`,
        `Mặt miếng bánh rộng khoảng ${f(fmt(.4*x*PI))} cm². Góc gấp đôi thì diện tích cũng gấp đôi.`
      ]
    }),
  ],
  "line-circle-positions": () => [
    C("Ray thẳng gần vòng quay", "Trên sa bàn, bạn đặt ray thẳng gần một vòng tròn bán kính 6 cm. Đổi khoảng cách vuông góc từ tâm đến ray. Ray cắt vành hai lần, chạm một lần hay đi hẳn bên ngoài?", "Cách tâm", [4,6,9], (x,i) => {
      return [`${f(x)} cm`, B([x,6],'Khoảng cách','Bán kính'),
        `Cột đầu là khoảng cách vuông góc, cột kia là bán kính.`,
        `So khoảng cách d với bán kính r. Nếu d nhỏ hơn, đường thẳng đi qua phần trong của hình tròn.`,
        `Ở đây d − r = ${f(x)} − 6 = ${f(x-6)} cm.`,
        `${f(x===6?'Ray tiếp xúc tại một điểm.':x<6?'Ray cắt đường tròn tại hai điểm.':'Ray ở ngoài, không có điểm chung.')} Dựa vào đó để đánh dấu giao điểm trên sa bàn.`
      ]
    }),
    C("Dải ruy băng tiếp tuyến", "Bạn căng ruy băng từ điểm P ngoài khung tròn tới vành ở T sao cho dây chỉ tiếp xúc tại T. Khung tâm O, bán kính 5 cm. Biết OP, cần cắt PT dài bao nhiêu?", "Độ dài OP", [13,10,8], (x,i) => {
      return [`${f(x)} cm`, T(sqrt(x*x-25),5),
        `OT là cạnh vuông dài 5 cm. Cạnh huyền OP dài ${f(x)} cm.`,
        `Bán kính OT vuông góc với tiếp tuyến tại T. Vì thế PT² = OP² − OT².`,
        `Thay số được PT = √(${f(x)}² − 5²) = √${f(x*x-25)} ≈ ${f(fmt(sqrt(x*x-25)))} cm.`,
        `Cắt khoảng ${f(fmt(sqrt(x*x-25)))} cm cho đoạn tiếp tuyến. Đo thêm phần buộc riêng nếu cần.`
      ]
    }),
  ],
  "two-circle-positions": () => [
    C("Hai bánh răng mô hình", "Bạn xếp hai bánh xe phẳng bán kính 3 cm và 5 cm trên cùng mặt bàn. Hai trục cần cách nhau bao nhiêu để hai vành vừa chạm nhau phía ngoài mà không chồng lên nhau?", "Khoảng cách tâm", [7,8,10], (x,i) => {
      return [`${f(x)} cm`, B([x,8],'Hai tâm','Tổng bán kính'),
        `So khoảng cách tâm ${f(x)} cm với tổng bán kính.`,
        `Tiếp xúc ngoài cần khoảng cách tâm bằng tổng 3 + 5 = 8 cm.`,
        `Hiệu hai đại lượng là ${f(x)} − 8 = ${f(x-8)} cm.`,
        `${f(x===8?'Hai vành vừa chạm ngoài.':x<8?'Hai đĩa chồng nhau. Tăng khoảng cách tâm thêm 1 cm.':'Hai vành còn hở 2 cm. Đưa tâm lại gần thêm 2 cm.')}`
      ]
    }),
    C("Lỗ tròn trong huy hiệu", "Bạn định khoét lỗ tròn bán kính 2 cm trên huy hiệu tròn bán kính 9 cm. Dời tâm lỗ ra xa tâm huy hiệu. Khi nào giữa hai mép vẫn còn một dải vật liệu?", "Độ lệch tâm", [4,7,8], (x,i) => {
      return [`${f(x)} cm`, B([x+2,9],'Xa nhất','Vành ngoài'),
        `Điểm xa tâm huy hiệu nhất trên lỗ cách tâm ${f(x+2)} cm.`,
        `Muốn lỗ nằm gọn và không chạm mép, khoảng cách tâm cộng bán kính nhỏ phải dưới 9 cm.`,
        `Tính ${f(x)} + 2 = ${f(x+2)} cm. So với bán kính ngoài 9 cm.`,
        `${f(x===7?'Hai đường tròn tiếp xúc trong. Mép lỗ đã chạm vành.':x===4?'Lỗ nằm gọn bên trong, mép gần nhất còn cách 3 cm.':'Lỗ vượt ra 1 cm, cần đưa tâm lỗ vào gần giữa hơn.')}`
      ]
    }),
  ],
  "function-y-equals-ax2": () => [
    C("Chiều cao tia nước", "Bạn quan sát tia nước ở đài phun. Cách đỉnh x mét theo chiều ngang, tia thấp hơn đỉnh y = 0,2x² mét. Khi bạn nhìn xa đỉnh hơn, độ hạ ấy thay đổi ra sao?", "Khoảng ngang", [1,2,4], (x,i) => {
      return [`${f(x)} m`, P(...Array.from({length:2*x+1},(_,j)=>[j-x,.2*(j-x)**2])),
        `Trục đứng biểu diễn độ hạ thấp. Hai phía đỉnh cách ngang ${f(x)} m đều có cùng giá trị.`,
        `Thay khoảng cách ngang vào biến x, bình phương trước rồi nhân hệ số.`,
        `Độ hạ y = 0,2 × ${f(x)}² = ${f(.2*x*x)} m. Ở phía đối diện, (−${f(x)})² cũng bằng ${f(x*x)}.`,
        `Ghi độ hạ ${f(.2*x*x)} m ở cả hai điểm đối xứng. Đồ thị biểu diễn mức hạ nên giá trị lớn hơn nghĩa là tia ở thấp hơn.`
      ]
    }),
    C("Giá in nền vuông", "Xưởng in tính 5 nghìn đồng mỗi dm². Bạn muốn in hình vuông cạnh x dm. Thử vài cỡ để xem tiền in tăng thế nào khi cạnh dài hơn.", "Cạnh nền", [2,3,5], (x,i) => {
      return [`${f(x)} dm`, P(...Array.from({length:x+1},(_,j)=>[j,5*j*j])),
        `Trục ngang ghi cạnh, trục đứng ghi giá theo nghìn đồng. Đồ thị nối các điểm mẫu.`,
        `Diện tích là x² nên hàm giá là y = 5x², xét x dương.`,
        `Thay x = ${f(x)} được 5 × ${f(x)}² = ${f(5*x*x)} nghìn đồng.`,
        `Dự chi ${f(5*x*x)} nghìn đồng. Cạnh tăng gấp đôi làm tiền in tăng gấp bốn.`
      ]
    }),
  ],
  "quadratic-equations": () => [
    C("Sân chơi chữ nhật", "Bạn đo hàng rào cho sân chữ nhật rộng x m, dài hơn rộng 3 m. Sổ chỉ ghi diện tích. Từ số đó, bạn tìm lại chiều rộng của sân nhé.", "Diện tích", [28,54,88], (x,i) => {
      const y=(sqrt(9+4*x)-3)/2
      return [`${f(x)} m²`, R(y+3,y),
        `Hai cạnh hơn kém nhau 3 m và diện tích là ${f(x)} m².`,
        `Lập phương trình x(x + 3) = ${f(x)} với x dương, hay x² + 3x − ${f(x)} = 0.`,
        `Biệt thức Δ = 9 + 4 × ${f(x)} = ${f(9+4*x)}. Lấy nghiệm dương (−3 + √${f(9+4*x)})/2 = ${f(y)}.`,
        `Sân rộng ${f(y)} m, dài ${f(y+3)} m. Nghiệm âm không thể là độ dài. Kiểm tra tích bằng ${f(x)} m².`
      ]
    }),
    C("Bắn pháo giấy mô phỏng", "Trong trò chơi, quả bóng ở độ cao h = 8t − t² mét sau t giây. Bạn muốn chụp ảnh khi bóng ngang vạch đã chọn. Có những thời điểm nào bấm máy được?", "Độ cao mốc", [7,12,16], (x,i) => {
      const n=sqrt(16-x)
      return [`${f(x)} m`, S(...Array.from({length:8},(_,j)=>[j,8*j-j*j,j+1,8*(j+1)-(j+1)**2]),[0,x,8,x]),
        `Đường cong nối các độ cao theo giây. Mức kiểm tra là ${f(x)} m.`,
        `Giải 8t − t² = ${f(x)}. Chuyển vế và hoàn thành bình phương được (t − 4)² = 16 − ${f(x)}.`,
        `Suy ra t − 4 bằng ${f(n)} hoặc −${f(n)}. Các thời điểm là ${f(4-n)} và ${f(4+n)} giây.`,
        `${f(x===16?'Hai nghiệm trùng nhau. Vật chỉ chạm mốc một lần ở đỉnh.':'Ghi cả hai thời điểm. Lần đầu lúc đi lên, lần sau lúc đi xuống.')}`
      ]
    }),
  ],
  "vietes-theorem": () => [
    C("Cộng hai số đo", "Bạn cắt hai đoạn gỗ có độ dài tính theo cm là hai nghiệm dương của t² − bt + 12 = 0. Không tính hao hụt, thanh ban đầu cần dài bao nhiêu? Thử tìm tổng mà không giải từng nghiệm.", "Hệ số b", [7,8,13], (x,i) => {
      const a=(x-sqrt(x*x-48))/2,b=x-a
      return [`b = ${f(x)}`, B([a,b],'Thanh A','Thanh B'),
        `Hai cột biểu diễn các nghiệm ứng với b = ${f(x)}.`,
        `Theo Viète, tổng nghiệm bằng số đối của hệ số bậc nhất chia cho hệ số bậc hai.`,
        `Hệ số của t là −${f(x)}. Tổng nghiệm là −(−${f(x)})/1 = ${f(x)}.`,
        `Cần thanh gốc dài ${f(x)} cm nếu cắt không hao hụt. Hai đoạn ${f(a)} và ${f(b)} cm nhân lại bằng 12.`
      ]
    }),
    C("Mặt bàn biết hai nghiệm", "Hai kích thước mặt bàn chữ nhật theo dm là nghiệm của t² − 12t + c = 0. Đổi c, bạn cần đổi lượng gỗ làm mặt bàn hay chiều dài nẹp viền, hay cả hai?", "Hệ số c", [20,27,35], (x,i) => {
      const a=6+sqrt(36-x),b=12-a
      return [`c = ${f(x)}`, R(a,b),
        `Hai cạnh là nghiệm dương của phương trình với c = ${f(x)}.`,
        `Theo Viète, tổng hai cạnh bằng 12, tích hai cạnh bằng c.`,
        `Diện tích bằng tích nên là ${f(x)} dm². Chu vi bằng 2 × 12 = 24 dm.`,
        `Cắt mặt bàn ${f(x)} dm². Cả ba mẫu đều dùng 24 dm nẹp vì tổng hai cạnh không đổi.`
      ]
    }),
  ],
  "g9-equation-word-problems": () => [
    C("Đoàn tàu nhỏ", "Bạn thiết kế tàu mô hình sao cho mỗi toa có số ghế bằng số toa cộng 2. Biết tổng số ghế, bạn cần lắp bao nhiêu toa giống nhau?", "Tổng số ghế", [15,35,63], (x,i) => {
      const n=sqrt(1+x)-1
      return [`${f(x)} ghế`, G(n+2,n,x),
        `Mỗi hàng là một toa, tổng ${f(x)} ghế.`,
        `Gọi số toa là a nguyên dương. Mỗi toa có a + 2 ghế nên a(a + 2) = ${f(x)}.`,
        `Cộng 1 vào hai vế được (a + 1)² = ${f(x+1)}. Suy ra a + 1 = ${f(n+1)} vì a dương.`,
        `Lắp ${f(n)} toa, mỗi toa ${f(n+2)} ghế. Tích ${f(n)} × ${f(n+2)} = ${f(x)}.`
      ]
    }),
    C("Làm thêm đồ thủ công", "Ngày đầu, nhóm của bạn làm đều 6 món đồ mỗi giờ. Hôm sau nhóm làm 9 món mỗi giờ trong cùng khoảng thời gian. Từ số món làm thêm, bạn tìm số giờ làm mỗi ngày nhé.", "Số món tăng", [9,15,21], (x,i) => {
      return [`${f(x)} món`, B([2*x,3*x],'Ban đầu','Sau đó'),
        `Hai cột biểu diễn sản lượng trong hai ngày cùng thời lượng, chênh ${f(x)} món.`,
        `Gọi thời gian mỗi ngày là t giờ. Hai ngày làm lần lượt 6t và 9t món.`,
        `Lập phương trình 9t − 6t = ${f(x)}. Vậy 3t = ${f(x)}, suy ra t = ${f(x/3)} giờ.`,
        `Mỗi ngày làm ${f(x/3)} giờ. Kiểm tra ${f(3*x)} − ${f(2*x)} = ${f(x)} món.`
      ]
    }),
  ],
  "frequency-tables-charts": () => [
    C("Các cỡ áo đội bóng", "Đội bóng đặt áo, 8 bạn chọn cỡ nhỏ và 10 bạn chọn cỡ vừa. Thêm số bạn chọn cỡ lớn vào bảng. Cỡ nào được chọn nhiều nhất? Có thể có hai cỡ cùng đứng đầu không?", "Áo lớn", [6,10,14], (x,i) => {
      return [`${f(x)} áo`, B([8,10,x],'Nhỏ','Vừa','Lớn'),
        `Ba cột ghi số bạn theo từng cỡ. Cỡ lớn có ${f(x)} bạn.`,
        `Tần số của một cỡ là số lần cỡ ấy được chọn. So chiều cao ba cột.`,
        `Trong ba số 8, 10, ${f(x)}, tần số cao nhất là ${f(max(10,x))}. Tổng số phiếu là ${f(18+x)}.`,
        `${f(x===10?'Áo vừa và lớn đồng hạng, cần 10 chiếc mỗi cỡ.':x>10?'Cỡ lớn được chọn nhiều nhất, dự trù 14 chiếc.':'Cỡ vừa dẫn đầu, dự trù 10 chiếc.')}`
      ]
    }),
    C("Bảng trực thư viện", "Tháng này có 30 lượt trực, trong đó 12 lượt buổi sáng. Bạn nhập số lượt chiều rồi điền chỗ trống của ca tối. Cần xếp bao nhiêu lượt vào buổi tối?", "Lượt chiều", [7,11,16], (x,i) => {
      return [`${f(x)} lượt`, B([12,x,18-x],'Sáng','Chiều','Tối'),
        `Tần số là số lượt từng buổi. Cột chiều có ${f(x)} lượt.`,
        `Mỗi lượt thuộc đúng một buổi. Tổng tần số phải bằng 30.`,
        `Đã ghi sáng và chiều 12 + ${f(x)} = ${f(12+x)} lượt. Tối còn 30 − ${f(12+x)} = ${f(18-x)} lượt.`,
        `Điền ${f(18-x)} lượt tối, rồi cộng cả ba cột để kiểm tra đủ 30.`
      ]
    }),
  ],
  "relative-frequency-tables": () => [
    C("Bảng bình chọn sách", "Thư viện hỏi 50 bạn, mỗi bạn chọn một thể loại yêu thích. Từ số phiếu cho truyện khoa học, bạn tính xem lựa chọn này chiếm bao nhiêu phần trăm tổng số phiếu.", "Phiếu khoa học", [9,20,32], (x,i) => {
      return [`${f(x)} phiếu`, W(x,50),
        `Miếng màu chiếm ${f(x)} trong 50 phiếu.`,
        `Tần số tương đối bằng số phiếu của nhóm chia tổng số phiếu hợp lệ.`,
        `Ta có ${f(x)}/50 × 100% = ${f(2*x)}%.`,
        `Ghi ${f(2*x)}% cho truyện khoa học. Các thể loại còn lại chiếm ${f(100-2*x)}%.`
      ]
    }),
    C("So lượt mượn máy", "Phòng A có 12 lượt mượn máy trong 40 lượt đến. Phòng B đón 60 lượt, mỗi lượt mượn tối đa một máy. Biết số lượt mượn ở B, bạn so tỉ lệ hai phòng thế nào cho công bằng?", "Lượt mượn tại B", [15,18,24], (x,i) => {
      return [`${f(x)} lượt`, B([30,x/60*100],'A (%)','B (%)'),
        `Mỗi cột là tỉ lệ mượn trong số lượt đến của riêng phòng đó.`,
        `Vì hai tổng lượt đến khác nhau, hãy chia từng số mượn cho đúng tổng của phòng.`,
        `A có 12/40 = 30%. B có ${f(x)}/60 = ${f(x/60*100)}%.`,
        `${f(x===18?'Tỉ lệ bằng nhau dù B có nhiều lượt mượn hơn.':x<18?'A có tỉ lệ cao hơn dù số mượn của B lớn hơn.':'B cao hơn A 10 điểm phần trăm.')}`
      ]
    }),
  ],
  "grouped-frequency-tables": () => [
    C("Phân nhóm cự ly ném", "Bạn ghi thành tích ném bóng vào sổ hội thao. Ba nhóm là từ 0 đến dưới 5 m, từ 5 đến dưới 10 m và từ 10 đến dưới 15 m. Cú ném vừa rồi thuộc nhóm nào?", "Cự ly", [4.8,5,10], (x,i) => {
      return [`${f(x)} m`, L(0,x,0,15),
        `Trục cự ly kết thúc ở 15 m. Mũi tên tới mốc ${f(x)} m.`,
        `Mỗi khoảng nhận đầu trái và loại đầu phải. Vì vậy mốc ranh giới được tính sang nhóm sau.`,
        `Ta có ${f(i*5)} ≤ ${f(x)} < ${f(i*5+5)}.`,
        `Tăng tần số nhóm từ ${f(i*5)} đến dưới ${f(i*5+5)} m thêm một lượt. Không ghi trùng ở hai nhóm.`
      ]
    }),
    C("Thời gian hoàn thành trò chơi", "Bạn xem lại 40 lượt chơi. Có 8 lượt dưới 2 phút. Biết thêm số lượt từ 4 phút trở lên, bạn tính xem nhóm từ 2 đến dưới 4 phút chiếm bao nhiêu phần trăm nhé.", "Lượt nhóm cuối", [6,12,20], (x,i) => {
      return [`${f(x)} lượt`, B([8,32-x,x],'Dưới 2','2 đến <4','Từ 4'),
        `Ba cột lần lượt là nhóm nhanh, vừa, chậm. Nhóm cuối có ${f(x)} lượt.`,
        `Tổng ba tần số bằng 40 vì các khoảng phủ hết thời gian và không chồng lên nhau.`,
        `Nhóm giữa có 40 − 8 − ${f(x)} = ${f(32-x)} lượt. Tỉ lệ bằng ${f(32-x)}/40 × 100% = ${f((32-x)*2.5)}%.`,
        `Ghi ${f((32-x)*2.5)}% cho nhóm giữa. Lượt đúng 4 phút đã tính ở nhóm cuối.`
      ]
    }),
  ],
  "random-experiments-sample-space": () => [
    C("Chọn bộ đồ tập", "Tủ có 3 chiếc áo khác nhau và vài chiếc quần khác nhau. Bạn nhắm mắt chọn một áo và một quần. Không gian mẫu gồm bao nhiêu bộ trang phục có thể chọn?", "Số quần", [2,4,5], (x,i) => {
      return [`${f(x)} chiếc`, G(x,3,x*3),
        `Mỗi hàng ứng với một áo, mỗi cột ứng với một quần.`,
        `Một kết quả là một cặp áo và quần. Với mỗi áo, bạn có ${f(x)} cách chọn quần.`,
        `Có 3 hàng, mỗi hàng ${f(x)} ô nên số kết quả là 3 × ${f(x)} = ${f(3*x)}.`,
        `Liệt kê ${f(3*x)} bộ bằng cách đọc từng hàng. Đổi quần đã tạo ra một kết quả khác.`
      ]
    }),
    C("Gieo đồng xu nhiều lần", "Bạn tung một đồng xu nhiều lần và ghi sấp hay ngửa theo đúng thứ tự. Đổi số lần tung, bạn cần chừa bao nhiêu dòng để liệt kê đủ mọi dãy kết quả?", "Số lần gieo", [2,3,4], (x,i) => {
      return [`${f(x)} lần`, D(2**(x-1),2**(x-1)),
        `Mỗi chấm là một chuỗi. Hai màu tách chuỗi bắt đầu bằng sấp và ngửa.`,
        `Mỗi khi gieo thêm, từng chuỗi trước đó nối được với một trong hai mặt, nên số chuỗi gấp đôi.`,
        `Sau ${f(x)} lần có 2^${f(x)} = ${f(2**x)} chuỗi, mỗi nhóm màu có ${f(2**(x-1))} chuỗi.`,
        `Dành ${f(2**x)} dòng ghi kết quả. Chuỗi sấp rồi ngửa khác chuỗi ngửa rồi sấp.`
      ]
    }),
  ],
  "event-probability-experiments": () => [
    C("Ghép hai chữ số", "Máy trò chơi quay hai ô số độc lập. Mỗi ô có cơ hội như nhau để hiện bất kì chữ số nào từ 1 đến n. Bạn thắng khi hai ô giống nhau. Xác suất thắng bằng bao nhiêu?", "Mốc n", [2,3,5], (x,i) => {
      return [`n = ${f(x)}`, B([x,x*x],'Cặp trùng','Mọi cặp'),
        `Có ${f(x)} lựa chọn cho từng vị trí. Cột đầu đếm các cặp trùng.`,
        `Một cặp có thứ tự là một kết quả. Hai vị trí cho n × n khả năng như nhau.`,
        `Có ${f(x*x)} cặp và chỉ ${f(x)} cặp giống nhau, mỗi chữ số cho một cặp. Xác suất bằng ${f(x)}/${f(x*x)} = 1/${f(x)}.`,
        `Ghi 1/${f(x)}. Sau khi biết số đầu, chỉ một lựa chọn cho số sau giúp trùng.`
      ]
    }),
    C("Bốc thăm hai lượt", "Bạn chơi với túi có 3 viên bi xanh và vài viên bi đỏ. Rút ngẫu nhiên một viên, bỏ lại rồi trộn đều trước khi rút tiếp. Cơ hội cả hai lần đều được bi xanh là bao nhiêu?", "Số bi đỏ", [1,2,3], (x,i) => {
      return [`${f(x)} viên`, D(3,x,'ball'),
        `Có 3 bi xanh và ${f(x)} bi đỏ. Số bi không đổi giữa hai lượt.`,
        `Đánh số riêng từng viên. Mỗi lượt có ${f(x+3)} cách, nên có ${f(x+3)} × ${f(x+3)} cặp đồng khả năng.`,
        `Hai lượt xanh có 3 × 3 = 9 cặp. Xác suất bằng 9/${f((x+3)**2)}.`,
        `Cơ hội xấp xỉ ${f(fmt(900/(x+3)**2))}%. Nếu không bỏ lại viên đầu, cách đếm này sẽ phải đổi.`
      ]
    }),
  ],
  "inscribed-angles": () => [
    C("Góc nhìn màn chiếu", "Hai đầu màn chiếu A và B nằm trên vành sân tròn. Từ chỗ M trên cung lớn AB, bạn đo góc nhìn AMB. Từ góc ấy, bạn tìm được số đo cung nhỏ AB không?", "Góc nhìn AMB", [25,40,65], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Đỉnh M ở trên đường tròn. Góc nhìn đo ${f(x)}°.`,
        `Góc nội tiếp chắn cung AB không chứa M. Số đo góc bằng một nửa số đo cung ấy.`,
        `Suy ra cung nhỏ AB có số đo 2 × ${f(x)}° = ${f(2*x)}°.`,
        `Đánh dấu cung ${f(2*x)}°. Góc ở tâm chắn cùng cung phải đúng bằng ${f(2*x)}°.`
      ]
    }),
    C("Khung tròn có thanh ngang", "Thanh AB nối hai điểm đối diện qua tâm khung tròn. Bạn gắn chốt C ở một điểm khác trên vành. Nếu đổi sang khung có đường kính khác, góc ACB có thay đổi không?", "Đường kính", [20,28,36], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Khung tròn đường kính ${f(x)} cm. Chốt C nằm trên một nửa vành.`,
        `AB là đường kính nên cung AB không chứa C luôn là nửa đường tròn.`,
        `Góc nội tiếp ACB bằng 180° : 2 = 90°, dù bán kính là ${f(x/2)} cm.`,
        `Dùng góc tại C làm mẫu góc vuông trên khung ${f(x)} cm. Đổi cỡ khung vẫn giữ góc vuông.`
      ]
    }),
  ],
  "circumcircle-incircle": () => [
    C("Vòng tròn trên huy hiệu", "Bạn muốn vẽ một vòng tròn vừa chạm cả ba cạnh của huy hiệu tam giác đều có chiều cao h. Bạn mở compa với bán kính bao nhiêu?", "Chiều cao", [6,9,15], (x,i) => {
      return [`${f(x)} cm`, O(x/3),
        `Vòng tròn tiếp xúc ba cạnh. Chiều cao tam giác là ${f(x)} cm.`,
        `Trong tam giác đều, đường cao cũng là trung tuyến và phân giác. Tâm nội tiếp trùng trọng tâm.`,
        `Từ trọng tâm tới đáy dài một phần ba trung tuyến, nên bán kính là ${f(x)} : 3 = ${f(x/3)} cm.`,
        `Mở compa ${f(x/3)} cm. Kiểm tra đường tròn vừa chạm ba cạnh mà không vượt ngoài.`
      ]
    }),
    C("Vòng đèn qua ba đỉnh", "Ba bóng đèn tạo thành tam giác đều. Bạn muốn uốn một vòng đi qua cả ba bóng. Biết chiều cao tam giác, bạn chọn bán kính vòng bao nhiêu?", "Chiều cao", [3,4.5,6], (x,i) => {
      return [`${f(x)} m`, O(2*x/3),
        `Vòng đèn là đường tròn ngoại tiếp. Chiều cao tam giác ${f(x)} m.`,
        `Tam giác đều có đường trung trực trùng trung tuyến. Tâm ngoại tiếp cũng là trọng tâm.`,
        `Đoạn từ đỉnh tới trọng tâm dài 2/3 chiều cao, bằng ${f(x)} × 2/3 = ${f(2*x/3)} m.`,
        `Chọn vòng bán kính ${f(2*x/3)} m. Đo từ tâm đến cả ba đèn để kiểm tra.`
      ]
    }),
  ],
  "cyclic-quadrilaterals": () => [
    C("Bốn ghế quanh bàn", "Nối tâm bốn ghế theo thứ tự quanh bàn được một tứ giác lồi. Một góc là 86°. Góc đối diện phải bằng bao nhiêu để bốn tâm ghế nằm trên cùng một đường tròn?", "Góc đối", [90,94,98], (x,i) => {
      return [`${f(x)}°`, B([86,x],'Góc A','Góc C'),
        `Hai cột ghi số đo hai góc đối, 86° và ${f(x)}°.`,
        `Một tứ giác lồi nội tiếp đường tròn khi và chỉ khi hai góc đối có tổng 180°.`,
        `Cộng 86° + ${f(x)}° = ${f(86+x)}°.`,
        `${f(x===94?'Tổng đúng 180°, có thể vẽ vòng tròn qua bốn tâm ghế.':'Tổng khác 180°. Điều chỉnh góc đối về 94° nếu muốn bốn điểm cùng thuộc một đường tròn.')}`
      ]
    }),
    C("Góc ngoài khay tròn", "Bạn căng dây qua bốn đinh A, B, C, D theo thứ tự trên vành tròn. Kéo dài AB qua B. Tia kéo dài tạo với BC góc ngoài bằng bao nhiêu nếu bạn biết góc D?", "Góc D", [62,80,112], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc trong tại D bằng ${f(x)}°. Tìm góc kề bù với góc B.`,
        `Tứ giác nội tiếp có góc B và góc D bù nhau, vậy B = 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Góc ngoài tại B bằng 180° − ${f(180-x)}° = ${f(x)}°.`,
        `Chép trực tiếp số đo ${f(x)}° từ góc D sang góc ngoài tại B để kẻ đường viền.`
      ]
    }),
  ],
  "regular-polygons": () => [
    C("Đèn đều trên vòng hoa", "Bạn gắn bóng đèn cách đều nhau thành vòng tròn. Để đánh dấu vị trí bóng tiếp theo, bạn cần xoay bán kính quanh tâm bao nhiêu độ?", "Số bóng", [5,8,10], (x,i) => {
      return [`${f(x)} bóng`, W(1,x),
        `Phần màu ứng với một khoảng giữa hai bóng kề trong ${f(x)} khoảng đều.`,
        `Các bóng là đỉnh của đa giác đều. Nối từng bóng với tâm chia đủ một vòng.`,
        `Mỗi góc ở tâm bằng 360° : ${f(x)} = ${f(360/x)}°.`,
        `Đánh dấu cách nhau ${f(360/x)}°. Nhân lại với ${f(x)} phải khép đủ 360°.`
      ]
    }),
    C("Góc lát gạch đều", "Bạn thử lát sàn quanh một điểm bằng những viên đa giác đều giống hệt nhau. Các viên phải khớp trọn cạnh. Các viên bạn chọn có ghép kín quanh điểm ấy mà không chồng lên nhau không?", "Số cạnh", [5,6,8], (x,i) => {
      const a=180-360/x
      return [`${f(x)} cạnh`, A(a),
        `Một góc trong của viên gạch ${f(x)} cạnh được vẽ theo đúng số đo.`,
        `Góc ngoài bằng 360° chia số cạnh. Góc trong bù với góc ngoài.`,
        `Góc trong là 180° − 360°/${f(x)} = ${f(a)}°. Ghép ${f(floor(360/a))} viên được ${f(floor(360/a)*a)}°.`,
        `${f(x===6?'Ba viên vừa khép 360°, không có khe.':'Còn hở '+(360-floor(360/a)*a)+'°. Thêm một viên lại chồng mép nên cần loại khác.')}`
      ]
    }),
  ],
  "cylinders-and-cones": () => [
    C("Ống đựng tranh", "Bạn quấn giấy đúng một vòng quanh thân ống trụ bán kính 4 cm. Chọn chiều dài ống rồi tính diện tích giấy với π ≈ 3,14. Bỏ qua độ dày ống và mép dán.", "Chiều dài", [18,25,32], (x,i) => {
      return [`${f(x)} cm`, R(25.12,x),
        `Trải thân ống thành hình chữ nhật cao ${f(x)} cm và rộng bằng chu vi đáy.`,
        `Chu vi đáy xấp xỉ 2 × 3,14 × 4 = 25,12 cm.`,
        `Diện tích xung quanh bằng 25,12 × ${f(x)} = ${f(25.12*x)} cm² theo giá trị π đã chọn.`,
        `Cắt giấy khoảng ${f(25.12*x)} cm² thành hình chữ nhật như hình. Hai nắp tròn cần được tính riêng.`
      ]
    }),
    C("Nón giấy sinh nhật", "Bạn làm mũ giấy hình nón hở đáy, bán kính miệng 6 cm. Biết độ dài đường sinh từ chóp tới vành, cần bao nhiêu giấy nếu bỏ qua mép dán và lấy π ≈ 3,14?", "Đường sinh", [10,15,20], (x,i) => {
      return [`${f(x)} cm`, F('r = 6','l = '+x,18.84*x+' cm²'),
        `Từ bán kính 6 cm và đường sinh ${f(x)} cm, tìm diện tích xung quanh.`,
        `Khi trải nón, ta được quạt tròn. Diện tích mặt bên bằng π nhân bán kính đáy và đường sinh.`,
        `Thay vào ta có 3,14 × 6 × ${f(x)} = ${f(18.84*x)} cm².`,
        `Cắt phần quạt rộng khoảng ${f(18.84*x)} cm². Chừa riêng mép dán nếu muốn ghép thành nón.`
      ]
    }),
  ],
  "spheres": () => [
    C("Lớp sơn quả địa cầu", "Bạn sơn một lớp nền lên toàn bộ quả địa cầu trước khi vẽ bản đồ. Chọn bán kính quả cầu rồi tính diện tích cần sơn với π ≈ 3,14.", "Bán kính", [5,8,12], (x,i) => {
      return [`${f(x)} cm`, O(x),
        `Hình tròn qua tâm quả cầu có bán kính ${f(x)} cm.`,
        `Diện tích toàn mặt cầu gấp bốn diện tích hình tròn lớn qua tâm.`,
        `Lấy 4 × 3,14 × ${f(x)}² = ${f(12.56*x*x)} cm².`,
        `Dự trù sơn cho khoảng ${f(12.56*x*x)} cm². Nếu chỉ lấy πr², lượng sơn mới phủ một phần tư mặt cầu.`
      ]
    }),
    C("Viên sáp tròn", "Bạn đúc một quả cầu sáp đặc. Biết đường kính lòng khuôn, bạn cần bao nhiêu cm³ sáp để lấp đầy khuôn? Lấy π ≈ 3,14 và bỏ qua hao hụt.", "Đường kính", [6,12,18], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Đường kính ${f(x)} cm nên bán kính bằng ${f(x/2)} cm.`,
        `Dùng công thức thể tích cầu V = 4πr³/3. Lập phương bán kính vì thể tích đo theo ba chiều.`,
        `Thay số được 4 × 3,14 × ${f(x/2)}³ : 3 = ${f(4*3.14*(x/2)**3/3)} cm³.`,
        `Đong khoảng ${f(4*3.14*(x/2)**3/3)} cm³ sáp. Đường kính tăng gấp đôi thì lượng sáp gấp tám.`
      ]
    }),
  ],
  "entrance-exam-overview": () => [
    C("Chia buổi ôn thi", "Đề luyện có 4 nhóm bài. Bạn dành 10 phút đầu đọc đề và 10 phút cuối soát lỗi. Nếu chia đều phần thời gian còn lại, bạn có bao nhiêu phút cho mỗi nhóm?", "Thời lượng", [80,100,120], (x,i) => {
      return [`${f(x)} phút`, B([10,x-20,10],'Đọc','Giải','Chữa'),
        `Tổng buổi ôn là ${f(x)} phút, hai cột ngoài là phần đọc và chữa.`,
        `Trừ trước hai khoảng đã giữ để không lấn thời gian kiểm tra cuối buổi.`,
        `Còn ${f(x)} − 10 − 10 = ${f(x-20)} phút. Chia cho 4 nhóm được ${f((x-20)/4)} phút mỗi nhóm.`,
        `Hẹn giờ ${f((x-20)/4)} phút cho từng nhóm bài. Nếu vướng một câu, ghi dấu để quay lại khi chữa.`
      ]
    }),
    C("Ưu tiên phần còn yếu", "Đề có 20 câu, gồm 8 câu hình học. Bạn sai 2 trong 12 câu còn lại. Điền số lỗi hình học rồi so tỉ lệ sai để chọn phần cần ôn trước nhé.", "Lỗi hình học", [1,2,4], (x,i) => {
      return [`${f(x)} câu`, B([x/8*100,100/6],'Hình (%)','Khác (%)'),
        `Hai cột so phần trăm câu sai trong từng nhóm, không so riêng số lỗi.`,
        `Lấy số sai của từng phần chia cho số câu của chính phần đó.`,
        `Hình học sai ${f(x)}/8 = ${f(12.5*x)}%. Nhóm còn lại sai 2/12 ≈ 16,67%.`,
        `${f(x===1?'Ưu tiên nhóm còn lại vì tỉ lệ sai cao hơn.':'Ôn hình học trước vì tỉ lệ sai cao hơn.')} Khi luyện lại, so với đúng tỉ lệ này.`
      ]
    }),
  ],
  "review-radical-expressions": () => [
    C("Căn thức trên đường dốc", "Bạn vạch lộ trình gồm hai chặng dài √8 m và √(2x²) m, với x dương. Hãy viết gọn tổng chiều dài để ghi lên bản đồ.", "Giá trị x", [2,3,6], (x,i) => {
      return [`x = ${f(x)}`, B([sqrt(8),x*sqrt(2)],'Đầu','Sau'),
        `Chặng sau dài √${f(2*x*x)} m với x = ${f(x)}.`,
        `Tách thừa số chính phương ra khỏi căn. Vì x dương nên √(x²) = x.`,
        `√8 + √${f(2*x*x)} = 2√2 + ${f(x)}√2 = ${f(x+2)}√2 m.`,
        `Ghi quãng đường xấp xỉ ${f(fmt((x+2)*sqrt(2)))} m. Chỉ làm tròn sau khi đã cộng hai căn cùng loại.`
      ]
    }),
    C("Tính số vòng dây", "Bạn có x − 4 mét dây để làm vòng trang trí, mỗi vòng cần √x + 2 mét. Với từng x đã cho, bạn làm trọn được bao nhiêu vòng vừa hết cuộn nếu không hao dây?", "Giá trị x", [9,16,36], (x,i) => {
      return [`x = ${f(x)}`, F((x-4)+' m',(sqrt(x)+2)+' m/vòng',sqrt(x)-2+' vòng'),
        `Lấy ${f(x-4)} m dây chia cho chiều dài mỗi vòng.`,
        `Với x > 4, mẫu dương. Tách x − 4 = (√x − 2)(√x + 2).`,
        `Chia cho √x + 2 được √x − 2 = √${f(x)} − 2 = ${f(sqrt(x)-2)}.`,
        `Làm ${f(sqrt(x)-2)} vòng. Kiểm tra ${f(sqrt(x)-2)} × ${f(sqrt(x)+2)} = ${f(x-4)} m.`
      ]
    }),
  ],
  "review-quadratic-vieta": () => [
    C("Hai cạnh khung kính", "Một khung ảnh chữ nhật có tổng hai cạnh kề là 10 dm. Biết diện tích bên trong khung, bạn dùng hệ thức Viète tìm hai kích thước để cắt ảnh vừa khung nhé.", "Diện tích", [9,16,24], (x,i) => {
      const a=5+sqrt(25-x)
      return [`${f(x)} dm²`, R(a,10-a),
        `Khung có tổng hai chiều 10 dm và tích ${f(x)} dm².`,
        `Theo Viète đảo, hai độ dài là nghiệm của t² − 10t + ${f(x)} = 0.`,
        `Viết lại (t − 5)² = ${f(25-x)}. Suy ra t = 5 ± ${f(sqrt(25-x))}, tức ${f(a)} hoặc ${f(10-a)}.`,
        `Cắt khung ${f(a)} dm × ${f(10-a)} dm. Kiểm tra tổng bằng 10 và tích bằng ${f(x)}.`
      ]
    }),
    C("So độ dài hai rãnh", "Hai rãnh trên mô hình dài bằng hai nghiệm của t² − bt + 16 = 0, tính theo cm. Để bù cho rãnh ngắn, bạn cần thêm bao nhiêu xăng-ti-mét? Thử tìm hiệu mà không giải riêng từng nghiệm.", "Hệ số b", [8,10,17], (x,i) => {
      return [`b = ${f(x)}`, B([x*x,64],'Tổng²','4 × tích'),
        `So bình phương tổng với bốn lần tích hai nghiệm.`,
        `Gọi độ dài là u, v. Viète cho u + v = ${f(x)} và uv = 16. Ta có (u − v)² = (u + v)² − 4uv.`,
        `Bình phương chênh lệch là ${f(x)}² − 64 = ${f(x*x-64)}. Lấy căn không âm được ${f(sqrt(x*x-64))} cm.`,
        `${f(x===8?'Hai rãnh bằng nhau nên không cần bù chiều dài.':'Muốn rãnh ngắn dài bằng rãnh kia cần thêm '+sqrt(x*x-64)+' cm.')}`
      ]
    }),
  ],
  "review-word-problems-equations": () => [
    C("Vườn có hai loại cây", "Vườn có 30 cây cam và ổi cả thảy. Mỗi cây cam nhận 2 lít nước, mỗi cây ổi 3 lít. Từ tổng lượng nước đã tưới, bạn tìm được số cây mỗi loại không?", "Lượng nước", [66,75,84], (x,i) => {
      return [`${f(x)} lít`, D(90-x,x-60,'flower'),
        `Hai nhóm biểu tượng là cam và ổi, tổng 30 cây. Hôm nay dùng ${f(x)} lít.`,
        `Gọi số cam và ổi là a, b. Lập a + b = 30 và 2a + 3b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau, được b = ${f(x)} − 60 = ${f(x-60)}. Suy ra a = ${f(90-x)}.`,
        `Tưới ${f(90-x)} cây cam và ${f(x-60)} cây ổi. Tổng nước ${f(2*(90-x))} + ${f(3*(x-60))} = ${f(x)} lít.`
      ]
    }),
    C("Gặp nhau trên đường", "Hai bạn xuất phát cùng lúc từ hai đầu một con đường, đi đều về phía nhau với tốc độ 4 và 6 km/h. Biết chiều dài đường, bạn dự đoán sau bao lâu hai bạn gặp nhau nhé.", "Độ dài", [5,10,15], (x,i) => {
      return [`${f(x)} km`, L(0,.4*x,0,x),
        `Mũi tên chỉ phần đường bạn chậm hơn đi trước khi gặp, trên đoạn ${f(x)} km.`,
        `Gọi t là số giờ đã đi. Khi gặp nhau, hai quãng đường cộng lại đúng bằng chiều dài đoạn đường.`,
        `Ta có 4t + 6t = ${f(x)} nên t = ${f(x)}/10 = ${f(x/10)} giờ.`,
        `Hai bạn gặp sau ${f(6*x)} phút. Bạn đầu đi ${f(.4*x)} km, bạn kia đi ${f(.6*x)} km.`
      ]
    }),
  ],
  "review-parabola-line": () => [
    C("Thanh ngang qua máng cong", "Mặt cắt của máng theo dm có dạng y = x². Bạn đặt thanh ngang ở độ cao h để nối hai thành máng. Cần cắt thanh dài bao nhiêu để vừa khít?", "Độ cao h", [1,4,9], (x,i) => {
      const n=sqrt(x)
      return [`${f(x)} dm`, S(...Array.from({length:12},(_,j)=>[j/2-3,(j/2-3)**2,j/2-2.5,(j/2-2.5)**2]),[-n,x,n,x]),
        `Đường ngang y = ${f(x)} gặp hai nhánh parabol.`,
        `Điểm giao thỏa x² = ${f(x)}. Có hai nghiệm đối nhau do thanh nằm phía trên đáy.`,
        `Hai hoành độ là −${f(n)} và ${f(n)}. Thanh dài ${f(n)} − (−${f(n)}) = ${f(2*n)} dm.`,
        `Cắt thanh ${f(2*n)} dm. Trung điểm ở ngay trên trục đối xứng x = 0.`
      ]
    }),
    C("Đường thẳng sát vòm", "Bạn vẽ mép cong y = x² rồi đặt thước theo đường y = 2x + b. Khi đổi b để trượt thước song song, bạn phải đánh dấu bao nhiêu điểm chung với mép cong?", "Độ dịch b", [-2,-1,0], (x,i) => {
      return [`b = ${f(x)}`, S(...Array.from({length:8},(_,j)=>[j/2-1,(j/2-1)**2,j/2-.5,(j/2-.5)**2]),[-1,x-2,3,x+6]),
        `Đường thẳng nghiêng được dịch lên hoặc xuống theo b = ${f(x)}.`,
        `Đặt x² = 2x + b rồi chuyển vế, ta được (x − 1)² = 1 + b.`,
        `Vế phải là 1 + (${f(x)}) = ${f(1+x)}. Bình phương không thể âm.`,
        `${f(x===-2?'Không có giao điểm.':x===-1?'Chỉ có một giao điểm tại x = 1. Đường kẻ vừa tiếp xúc mép cong.':'Có hai giao điểm tại x = 0 và x = 2. Đánh dấu cả hai.')}`
      ]
    }),
  ],
  "review-circle-geometry": () => [
    C("Thanh chéo qua vòng tròn", "Thanh AB đi qua tâm bảng tròn, hai đầu ở vành. Chốt C cũng nằm trên vành, cách A đúng 6 cm. Chọn độ dài AB rồi tính khoảng cách từ C tới B để cắt dây nối nhé.", "Độ dài AB", [10,12,15], (x,i) => {
      const n=sqrt(x*x-36)
      return [`${f(x)} cm`, T(6,n),
        `Hình tam giác có cạnh huyền AB dài ${f(x)} cm và AC dài 6 cm.`,
        `AB là đường kính nên góc ACB chắn nửa đường tròn, bằng 90°.`,
        `Áp dụng Pythagore được BC = √(${f(x)}² − 6²) = √${f(x*x-36)} ≈ ${f(fmt(n))} cm.`,
        `Nối C với B bằng đoạn dài khoảng ${f(fmt(n))} cm. Đo lại AC để kiểm tra đúng 6 cm.`
      ]
    }),
    C("Giao hai đường kính", "Bạn vẽ hai đường kính AB và CD của vòng tròn tâm O. Biết góc AOC ở tâm, bạn dự đoán số đo góc ABC trên vành trước khi dùng thước kiểm tra nhé.", "Góc AOC", [40,100,150], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng quạt có góc ở tâm ${f(x)}°. B đối diện A qua tâm.`,
        `Góc ABC chắn cung nhỏ AC. Góc ở tâm chắn cung ấy bằng hai lần góc nội tiếp.`,
        `Góc ABC = ${f(x)}° : 2 = ${f(x/2)}°.`,
        `Kẻ góc ${f(x/2)}° tại B. Kiểm tra bằng cách nhân đôi số đo để trở lại góc ở tâm.`
      ]
    }),
  ],
  "review-right-triangle-real-life": () => [
    C("Cờ dây ngang phố", "Một đầu dây gắn trên tường thẳng đứng, đầu kia ở mốc trên sân phẳng cách chân tường 6 m. Dây căng tạo với sân góc bạn chọn. Điểm gắn trên tường cao bao nhiêu?", "Góc nâng", [30,45,60], (x,i) => {
      const n=6*tan(x*PI/180)
      return [`${f(x)}°`, T(6,n),
        `Góc chân tam giác là ${f(x)}°, cạnh kề dài 6 m.`,
        `Chiều cao h là cạnh đối. Vì biết cạnh kề và góc, dùng tang.`,
        `Ta có tan ${f(x)}° = h/6 nên h = 6 × tan ${f(x)}° ≈ ${f(fmt(n))} m.`,
        `Đánh dấu độ cao khoảng ${f(fmt(n))} m. Đặt máy tính ở chế độ đo góc bằng độ (DEG) trước khi tính tang.`
      ]
    }),
    C("Vị trí máy chiếu", "Tia sáng chiếu chếch xuống từ máy tới tâm màn thẳng đứng, dài 10 m. Tia nằm trong mặt phẳng đứng vuông góc với màn. Từ góc nghiêng so với phương ngang, bạn tìm khoảng cách ngang từ máy tới màn nhé.", "Góc chiếu", [15,30,45], (x,i) => {
      const a=x*PI/180
      return [`${f(x)}°`, T(10*cos(a),10*sin(a)),
        `Tia sáng là cạnh huyền 10 m, góc với phương ngang ${f(x)}°.`,
        `Khoảng ngang là cạnh kề. Côsin bằng cạnh kề chia cạnh huyền.`,
        `Khoảng ngang d = 10 × cos ${f(x)}° ≈ ${f(fmt(10*cos(a)))} m.`,
        `Trên sơ đồ, đặt máy cách màn khoảng ${f(fmt(10*cos(a)))} m theo phương ngang. Đo theo tia sẽ cho quãng đường dài hơn.`
      ]
    }),
  ],
  "review-statistics-probability-g9": () => [
    C("Dự báo lượt vào thư viện", "Thư viện hỏi ngẫu nhiên 100 bạn xem ai dự định ghé vào thứ Bảy. Nếu 300 bạn còn lại cũng có tỉ lệ như vậy, thư viện nên dự kiến thêm bao nhiêu bạn đến?", "Trả lời có", [24,38,52], (x,i) => {
      return [`${f(x)} bạn`, W(x,100),
        `Phần màu đại diện cho ${f(x)} câu trả lời có trong 100 bạn.`,
        `Lấy tần số tương đối từ nhóm đã hỏi làm ước lượng cho nhóm còn lại.`,
        `Tỉ lệ mẫu ${f(x)}/100 = ${f(x)}%. Nhân với 300 được 300 × ${f(x)}/100 = ${f(3*x)} bạn.`,
        `Dự kiến thêm khoảng ${f(3*x)} lượt. Vì chỉ hỏi một mẫu, con số thực tế có thể khác.`
      ]
    }),
    C("Thẻ số dự thi", "Bạn trộn đều 20 thẻ mang các số từ 1 đến 20, mỗi số một lần. Rút một thẻ, bạn thắng nếu số trên thẻ chia hết cho số chia đã chọn. Cơ hội thắng là bao nhiêu?", "Số chia", [3,4,5], (x,i) => {
      return [`${f(x)}`, D(floor(20/x),20-floor(20/x)),
        `Nhóm xanh đếm các bội dương của ${f(x)} không vượt 20.`,
        `Đếm các bội từ ${f(x)} đến bội lớn nhất không quá 20. Không tính 0 vì không có thẻ 0.`,
        `Ta có 20 chia ${f(x)} được ${f(floor(20/x))} dư ${f(20%x)}. Có ${f(floor(20/x))} kết quả thuận lợi trong 20 kết quả.`,
        `Xác suất là ${f(floor(20/x))}/20 = ${f(floor(20/x)*5)}%. Kiểm tra bội cuối cùng là ${f(floor(20/x)*x)}.`
      ]
    }),
  ],
  "practice-paper-grade10-1": () => [
    C("Đề thử về máy in", "Hai máy in cùng khởi động, một máy in 15 trang mỗi phút, máy kia 10 trang mỗi phút. Bạn chia việc theo đúng tốc độ để cả hai cùng xong. Bao lâu thì có đủ số trang cần in?", "Tổng số trang", [150,225,350], (x,i) => {
      return [`${f(x)} trang`, B([.6*x,.4*x],'Máy A','Máy B'),
        `Hai cột ghi số trang của từng máy trong cùng thời gian, tổng ${f(x)} trang.`,
        `Gọi t là số phút chạy chung. Hai máy in lần lượt 15t và 10t trang.`,
        `Từ 15t + 10t = ${f(x)}, suy ra 25t = ${f(x)} nên t = ${f(x/25)} phút.`,
        `Chạy đồng thời ${f(x/25)} phút. Giao máy nhanh ${f(.6*x)} trang và máy chậm ${f(.4*x)} trang để cùng hoàn thành.`
      ]
    }),
    C("Đề thử về cầu đi bộ", "Vòm cầu đi bộ có dạng y = 9 − x², đơn vị mét. Bạn treo đèn trên vòm ở khoảng cách ngang đã chọn tính từ trục giữa cầu. Đèn cao bao nhiêu so với mặt nước y = 0?", "Cách trục", [0.5,1,2], (x,i) => {
      return [`${f(x)} m`, S(...Array.from({length:12},(_,j)=>[j/2-3,9-(j/2-3)**2,j/2-2.5,9-(j/2-2.5)**2]),[0,0,x,0],[x,0,x,9-x*x]),
        `Từ mốc giữa cầu trên mặt nước đi ngang ${f(x)} m rồi đo đến đường cong.`,
        `Hai điểm ở hai phía cùng khoảng cách tới trục có độ cao bằng nhau vì x² = (−x)².`,
        `Thay x = ${f(x)} vào công thức được y = 9 − ${f(x)}² = ${f(9-x*x)} m.`,
        `${f(x===3?'Điểm này chạm nền nên không thể treo cờ cao ở đây.':'Ghi cao '+f(9-x*x)+' m. Điểm đối xứng phía kia cũng có độ cao ấy.')}`
      ]
    }),
  ],
  "practice-paper-grade10-2": () => [
    C("Đề thử về mặt hồ", "Bạn thiết kế lối đi rộng đều 1 m bên ngoài hồ tròn. Từ đường kính hồ, bạn tính diện tích cần lát để đặt gạch nhé. Lấy π ≈ 3,14.", "Đường kính", [8,12,20], (x,i) => {
      const n=x/2
      return [`${f(x)} m`, B([n*n*3.14,(n+1)**2*3.14],'Hồ','Cả khu'),
        `Hai cột cho diện tích hồ và diện tích cả hồ lẫn lối đi theo m².`,
        `Bán kính hồ là ${f(x)} : 2 = ${f(n)} m. Cộng chiều rộng lối đi được bán kính ngoài ${f(n+1)} m.`,
        `Diện tích vành khuyên xấp xỉ 3,14 × (${f(n+1)}² − ${f(n)}²) = ${f(3.14*(2*n+1))} m².`,
        `Lập dự toán lát khoảng ${f(3.14*(2*n+1))} m². Chỉ trừ diện tích hồ một lần.`
      ]
    }),
    C("Đề thử về giá bán", "Nhãn ba lô chỉ còn ghi giá sau khi giảm 20%. Bạn tìm lại giá gốc theo nghìn đồng rồi tính xem mình tiết kiệm được bao nhiêu nhé.", "Nhãn mới", [160,200,280], (x,i) => {
      return [`${f(x)} nghìn`, B([x/0.8,x],'Giá cũ','Giá mới'),
        `Cột mới là ${f(x)} nghìn đồng, bằng phần tiền còn trả sau giảm.`,
        `Gọi giá cũ là a nghìn đồng. Giảm 20% thì còn 80%, tức 0,8a.`,
        `Giải 0,8a = ${f(x)}, được a = ${f(x)} : 0,8 = ${f(x/.8)}.`,
        `Giá ban đầu ${f(x/.8)} nghìn đồng. Bớt 20% của giá đó là ${f(x/4)} nghìn, vừa đúng mức mới.`
      ]
    }),
  ],
  "practice-paper-grade10-3": () => [
    C("Đề thử về lô hàng", "Phiếu kho ghi 60 hộp, gồm hộp nhỏ 2 kg và hộp lớn 5 kg. Biết tổng khối lượng cả lô, bạn khôi phục số hộp từng loại trên phiếu nhé.", "Tổng khối lượng", [150,210,270], (x,i) => {
      const n=(x-120)/3
      return [`${f(x)} kg`, B([60-n,n],'Nhỏ','Lớn'),
        `Hai cột biểu diễn số hộp sao cho tổng khối lượng đạt ${f(x)} kg.`,
        `Gọi a và b là số hộp nhỏ và lớn. Ta có a + b = 60 và 2a + 5b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau được 3b = ${f(x-120)}. Suy ra b = ${f(n)}, a = ${f(60-n)}.`,
        `Đánh dấu ${f(60-n)} hộp nhỏ và ${f(n)} hộp lớn. Kiểm tra ${f(2*(60-n))} + ${f(5*n)} = ${f(x)} kg.`
      ]
    }),
    C("Đề thử về bể nuôi", "Bể hình trụ có bán kính đáy bên trong 1 m. Bạn đo chiều cao cột nước để xem còn bao nhiêu lít trong bể. Dùng π ≈ 3,14 và nhớ 1 m³ = 1 000 lít.", "Mực nước", [0.3,0.5,0.8], (x,i) => {
      return [`${f(x)} m`, F('3,14 m²',f(x)+' m',3140*x+' lít'),
        `Sơ đồ từ đáy tròn rộng khoảng 3,14 m² đến cột nước cao ${f(x)} m.`,
        `Diện tích đáy xấp xỉ 3,14 × 1² = 3,14 m². Thể tích bằng diện tích đáy nhân chiều cao nước.`,
        `Lượng nước xấp xỉ 3,14 × ${f(x)} = ${f(3.14*x)} m³. Nhân 1 000 được ${f(3140*x)} lít.`,
        `Ghi bể đang chứa khoảng ${f(3140*x)} lít. Nếu nước chưa tới miệng bể, không dùng chiều cao thành bể.`
      ]
    }),
  ],
}
