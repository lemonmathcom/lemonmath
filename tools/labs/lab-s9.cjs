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
    C("Ghép toa tàu", "Tàu đồ chơi có 8 toa, gồm toa 4 ghế và toa 6 ghế. Đổi số toa nhỏ để tìm cách bố trí đúng 40 ghế.", "Toa nhỏ", [2,4,6], (x,i) => {
      return [`${f(x)} toa`, B([x,8-x],'Nhỏ','Lớn'),
        `Có ${f(x)} toa nhỏ và ${f(8-x)} toa lớn.`,
        `Gọi số toa nhỏ và lớn là a, b. Điều kiện là a + b = 8 và 4a + 6b = 40.`,
        `Thử cặp (${f(x)}, ${f(8-x)}). Tổng toa bằng 8, tổng ghế bằng 4 × ${f(x)} + 6 × ${f(8-x)} = ${f(48-2*x)}.`,
        `${f(x===4?'Cặp này thỏa cả hai phương trình, có thể ráp tàu.':'Đủ toa nhưng chưa đúng 40 ghế. Thử đổi số toa nhỏ.')}`
      ]
    }),
    C("Đóng gói bút màu", "Túi A chứa 3 bút, túi B chứa 5 bút. Cần tổng 30 bút. Khi số túi B thay đổi, có thể chọn bao nhiêu túi A nguyên?", "Túi B", [2,3,6], (x,i) => {
      return [`${f(x)} túi`, B([5*x,30-5*x],'Bút túi B','Bút còn lại'),
        `Đã có ${f(x)} túi B với ${f(5*x)} bút. Phần còn lại dành cho túi A.`,
        `Gọi a và b là số túi. Phương trình hai ẩn 3a + 5b = 30 chỉ nhận số túi nguyên không âm trong thực tế.`,
        `Thay b = ${f(x)} được 3a = 30 − ${f(5*x)} = ${f(30-5*x)}, nên a = ${f(30-5*x)}/3.`,
        `${f(x===2?'20 không chia hết cho 3, không thể đóng đúng số bút với lựa chọn này.':'Lấy '+(30-5*x)/3+' túi A. Hai loại vừa đủ 30 bút.')}`
      ]
    }),
  ],
  "solving-simultaneous-equations": () => [
    C("Số người trên hai xe", "Hai xe chở tổng cộng một số khách. Xe đầu đông hơn xe sau 6 người. Mỗi xe có bao nhiêu khách?", "Tổng khách", [28,32,40], (x,i) => {
      return [`${f(x)} khách`, B([x/2+3,x/2-3],'Xe đầu','Xe sau'),
        `Tổng hai cột là ${f(x)} người, chênh 6 người.`,
        `Gọi số người là a và b. Ta có a + b = ${f(x)} và a − b = 6.`,
        `Cộng hai phương trình để khử b, được 2a = ${f(x+6)}. Vậy a = ${f(x/2+3)} và b = ${f(x)} − ${f(x/2+3)} = ${f(x/2-3)}.`,
        `Xếp ${f(x/2+3)} người lên xe đầu và ${f(x/2-3)} lên xe sau. Hiệu đúng 6.`
      ]
    }),
    C("Giá bộ màu", "Một bộ màu và hai cây cọ giá 70 nghìn đồng. Hai bộ màu và một cọ có tổng giá được chọn. Mỗi món giá bao nhiêu?", "Đơn thứ hai", [80,95,110], (x,i) => {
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
    C("Gà và thỏ giấy", "Có 15 con vật giấy gồm gà hai chân và thỏ bốn chân. Đếm tổng chân để tìm số con từng loại.", "Tổng số chân", [36,44,54], (x,i) => {
      const y=(x-30)/2
      return [`${f(x)} chân`, B([15-y,y],'Gà','Thỏ'),
        `Hai cột là số con. Tổng chân cần đạt là ${f(x)}.`,
        `Đặt số gà và thỏ là a, b. Theo đầu và chân có a + b = 15 và 2a + 4b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau. Ta có 2b = ${f(x-30)}, nên b = ${f(y)} và a = ${f(15-y)}.`,
        `Làm ${f(15-y)} con gà và ${f(y)} con thỏ. Kiểm tra tổng chân ${f(2*(15-y))} + ${f(4*y)} = ${f(x)}.`
      ]
    }),
    C("Pha màu từ hai bình", "Bình A có 10% màu, bình B có 40% màu. Pha 1 000 ml hỗn hợp đạt nồng độ em chọn, coi thể tích cộng được. Lấy mỗi bình bao nhiêu?", "Tỉ lệ màu", [16,25,34], (x,i) => {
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
    C("Chia tiền sân cầu", "Tiền sân là 240 nghìn đồng. Có hai bạn đến thêm trước giờ chơi. Mỗi người trong nhóm mới phải trả mức em chọn. Ban đầu có bao nhiêu bạn?", "Mỗi người", [20,24,30], (x,i) => {
      return [`${f(x)} nghìn`, F('240 nghìn',x+' mỗi bạn',240/x+' bạn'),
        `Chia tổng tiền sân theo mức góp ${f(x)} nghìn cho mỗi người.`,
        `Nếu ban đầu có a bạn, nhóm mới có a + 2 bạn. Ta có 240/(a + 2) = ${f(x)} với a dương.`,
        `Nhân cả hai vế với a + 2 rồi chia cho ${f(x)}. Được a + 2 = ${f(240/x)}, suy ra a = ${f(240/x-2)}.`,
        `Lúc đầu có ${f(240/x-2)} bạn. Thêm hai bạn, thu ${f(240/x)} × ${f(x)} = 240 nghìn.`
      ]
    }),
    C("Tìm cỡ bìa gốc", "Một tấm bìa vuông cạnh a cm bị khoét mất ô vuông cạnh 2 cm. Diện tích còn lại chia cho a − 2 cho biết chiều dài dải ghép. Từ chiều dài này, tìm a.", "Chiều dài dải", [7,10,14], (x,i) => {
      return [`${f(x)} cm`, R(x,x-4),
        `Dải ghép có chiều dài ${f(x)} cm và bề rộng bằng cạnh bìa trừ 2 cm.`,
        `Cạnh a lớn hơn 2 nên mẫu khác 0. Lập phương trình (a² − 4)/(a − 2) = ${f(x)}.`,
        `Tách a² − 4 = (a − 2)(a + 2). Rút gọn được a + 2 = ${f(x)}, suy ra a = ${f(x-2)}.`,
        `Cắt bìa vuông cạnh ${f(x-2)} cm. Kiểm tra ${f(x-2)} > 2 nên ô khoét nằm vừa.`
      ]
    }),
  ],
  "inequalities-and-properties": () => [
    C("Thưởng đều cho hai đội", "Đội A có 24 điểm, B có 29 điểm. Mỗi đội được cộng cùng số điểm. Đội A có thể vượt B không?", "Điểm cộng", [3,8,15], (x,i) => {
      return [`${f(x)} điểm`, B([24+x,29+x],'Đội A','Đội B'),
        `Hai đội đều vừa nhận ${f(x)} điểm.`,
        `Cộng cùng một số vào hai vế của bất đẳng thức giữ nguyên chiều so sánh.`,
        `Từ 24 < 29 suy ra 24 + ${f(x)} < 29 + ${f(x)}, tức ${f(24+x)} < ${f(29+x)}.`,
        `A vẫn kém 5 điểm. Cộng đều không làm thay đổi đội dẫn đầu.`
      ]
    }),
    C("Bớt điểm vì lỗi", "Lan mắc 2 lỗi, Bình mắc 5 lỗi. Hai bạn cùng bắt đầu với 50 điểm. Mỗi lỗi bị trừ một mức như nhau. Ai còn nhiều điểm hơn?", "Mỗi lỗi trừ", [1,3,6], (x,i) => {
      return [`${f(x)} điểm`, B([50-2*x,50-5*x],'Lan','Bình'),
        `Mỗi lỗi làm mất ${f(x)} điểm. Cả hai cùng xuất phát từ 50.`,
        `Vì 2 < 5, nhân hai vế với −${f(x)} phải đổi chiều, nên −${f(2*x)} > −${f(5*x)}.`,
        `Cộng 50 vào cả hai vế, được 50 − ${f(2*x)} > 50 − ${f(5*x)}, tức ${f(50-2*x)} > ${f(50-5*x)}.`,
        `Lan hơn ${f(3*x)} điểm. Bình mắc thêm 3 lỗi nên mất thêm đúng 3 × ${f(x)} điểm.`
      ]
    }),
  ],
  "linear-inequalities-one-unknown": () => [
    C("Xếp thùng lên xe", "Xe chở tối đa 500 kg. Trên xe đã có một lượng hàng. Mỗi thùng tiếp theo nặng 35 kg. Thêm nhiều nhất mấy thùng?", "Hàng có sẵn", [80,130,210], (x,i) => {
      const y=floor((500-x)/35)
      return [`${f(x)} kg`, B([x,35*y,500],'Đã có','Thêm','Tối đa'),
        `Cột cuối là giới hạn 500 kg, hai cột trước là các phần tải trọng.`,
        `Với n thùng, cần ${f(x)} + 35n ≤ 500. Trừ tải có sẵn trước.`,
        `Chia cho 35 được n ≤ ${f(500-x)}/35. Số nguyên lớn nhất thỏa điều kiện là ${f(y)}.`,
        `Xếp ${f(y)} thùng, tổng ${f(x+35*y)} kg. Nếu thêm một thùng sẽ thành ${f(x+35*y+35)} kg, vượt giới hạn.`
      ]
    }),
    C("Đọc cho hết truyện", "Em đọc đều 18 trang mỗi tối. Còn một số trang chưa đọc. Cần ít nhất mấy buổi tối để đọc hết?", "Trang còn lại", [72,89,112], (x,i) => {
      return [`${f(x)} trang`, F(x+' trang','18 mỗi tối',ceil(x/18)+' tối'),
        `Số trang cần đọc là ${f(x)}. Mỗi tối đọc tối đa 18 trang.`,
        `Gọi n là số tối, ta cần 18n ≥ ${f(x)} để đủ thời gian.`,
        `Suy ra n ≥ ${f(x)}/18. Chọn số nguyên nhỏ nhất không thấp hơn thương, được ${f(ceil(x/18))}.`,
        `Dành ${f(ceil(x/18))} tối. Sau ${f(ceil(x/18)-1)} tối, còn ${f(x-18*(ceil(x/18)-1))} trang cho tối cuối.`
      ]
    }),
  ],
  "square-roots-radicals": () => [
    C("Đường chéo của bìa", "Tấm bìa chữ nhật rộng 6 cm. Đổi chiều dài, hãy tìm độ dài đường chéo dưới dạng căn rồi so với thước 15 cm.", "Chiều dài", [8,12,16], (x,i) => {
      const a=36+x*x
      return [`${f(x)} cm`, T(x,6),
        `Đường chéo là cạnh huyền của tam giác vuông có hai cạnh ${f(x)} và 6 cm.`,
        `Theo Pythagore, bình phương đường chéo bằng tổng bình phương hai cạnh.`,
        `Ta có d² = ${f(x)}² + 6² = ${f(a)}. Lấy căn không âm được d = √${f(a)} cm.`,
        `Vì ${f(a)} ${f(a<=225?'<':'>')} 15² nên thước ${f(a<=225?'đủ':'không đủ')} dài để đo một lần.`
      ]
    }),
    C("Mặt ghép vuông", "Muốn ghép hết số ô vuông đơn vị thành một hình vuông lớn, số ô trên mỗi cạnh có nguyên không?", "Số ô", [36,42,64], (x,i) => {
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
    C("Ô cửa ghép kính", "Cửa vuông rộng 900 cm² chia thành các ô vuông bằng nhau, xếp thành lưới vuông. Mỗi ô có cạnh bao nhiêu?", "Số ô", [4,9,25], (x,i) => {
      return [`${f(x)} ô`, G(sqrt(x),sqrt(x),x),
        `Lưới có ${f(sqrt(x))} ô mỗi chiều, tất cả ${f(x)} ô.`,
        `Mỗi ô có diện tích 900/${f(x)} cm². Lấy căn bậc hai để tìm cạnh.`,
        `√(900/${f(x)}) = √900/√${f(x)} = 30/${f(sqrt(x))} = ${f(30/sqrt(x))} cm.`,
        `Cắt mỗi ô cạnh ${f(30/sqrt(x))} cm. Ghép ${f(sqrt(x))} ô được chiều dài 30 cm.`
      ]
    }),
    C("Nhân diện tích sân vuông", "Sân mẫu hình vuông rộng 49 m². Sân mới cũng vuông và diện tích gấp một số lần. Cạnh sân mới dài bao nhiêu?", "Diện tích gấp", [4,9,16], (x,i) => {
      return [`${f(x)} lần`, R(7*sqrt(x),7*sqrt(x)),
        `Diện tích quy hoạch là 49 × ${f(x)} = ${f(49*x)} m².`,
        `Cạnh vuông là căn bậc hai của diện tích. Hai thừa số không âm nên tách được căn của tích.`,
        `√(49 × ${f(x)}) = √49 × √${f(x)} = 7 × ${f(sqrt(x))} = ${f(7*sqrt(x))} m.`,
        `Đo cạnh ${f(7*sqrt(x))} m. Diện tích tăng ${f(x)} lần nhưng cạnh chỉ tăng ${f(sqrt(x))} lần.`
      ]
    }),
  ],
  "simplifying-root-expressions": () => [
    C("Đèn dọc đường chéo", "Mỗi tấm trang trí vuông cạnh 3 m dùng một dây đèn nối hai đỉnh đối diện. Với số tấm khác nhau, tổng dây dài bao nhiêu?", "Số tấm", [2,3,5], (x,i) => {
      return [`${f(x)} tấm`, B([x*3,3*x*sqrt(2)],'Tổng cạnh','Tổng chéo'),
        `So chiều dài của ${f(x)} cạnh với ${f(x)} đường chéo, tính bằng mét.`,
        `Mỗi đường chéo dài √(3² + 3²) = √18 = √(9 × 2) = 3√2 m.`,
        `Nhân với số tấm được ${f(x)} × 3√2 = ${f(3*x)}√2 m, xấp xỉ ${f(fmt(3*x*sqrt(2)))} m.`,
        `Nếu chỉ mua tròn mét, lấy ít nhất ${f(ceil(3*x*sqrt(2)))} m để đủ nối các đỉnh.`
      ]
    }),
    C("Ghép thanh tre", "Một thanh tre dài √75 dm được nối thẳng với một thanh có độ dài thay đổi. Thu gọn tổng chiều dài nếu không chồng mép.", "Thanh thứ hai", [12,27,48], (x,i) => {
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
    C("Hộp đá viên", "Một khối đá lập phương có thể tích em chọn. Cần khuôn cạnh bao nhiêu xăng-ti-mét để đúc khối đúng cỡ?", "Thể tích", [27,64,216], (x,i) => {
      const n=round(Math.cbrt(x))
      return [`${f(x)} cm³`, H(n,n,n),
        `Ba chiều khuôn bằng nhau. Lòng khuôn chứa ${f(x)} cm³.`,
        `Gọi cạnh là a. Vì thể tích bằng a³, muốn tìm cạnh phải lấy căn bậc ba.`,
        `Tính ∛${f(x)} = ${f(n)} vì ${f(n)} × ${f(n)} × ${f(n)} = ${f(x)}.`,
        `Chọn khuôn cạnh trong ${f(n)} cm. Đo cả chiều cao để tránh nhầm với khay chỉ có đáy vuông.`
      ]
    }),
    C("Ghép tháp lập phương", "Khối lớn ghép kín từ các khối nhỏ cạnh 2 cm. Từ số khối nhỏ, tìm chiều cao khối lập phương lớn.", "Số khối nhỏ", [8,27,125], (x,i) => {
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
    C("Độ dốc ván trượt", "Ván trượt trên mô hình có chiều ngang 8 dm. Khi nâng đầu ván lên, tang của góc ván với nền là bao nhiêu?", "Độ cao", [2,4,6], (x,i) => {
      return [`${f(x)} dm`, T(8,x),
        `Cạnh ngang dài 8 dm, đầu cao hơn nền ${f(x)} dm.`,
        `Chọn góc ở chân ván. Chiều cao là cạnh đối và chiều ngang là cạnh kề.`,
        `Tang bằng cạnh đối chia cạnh kề, tức tan α = ${f(x)}/8 = ${f(x/8)}.`,
        `Ghi tan α = ${f(x/8)}. Tăng độ cao mà giữ chiều ngang khiến ván dốc hơn.`
      ]
    }),
    C("Đường dây kéo buồm", "Một dây thẳng dài 10 m có hai đầu chênh nhau một độ cao. Tính sin góc của dây với phương ngang.", "Chênh cao", [3,6,8], (x,i) => {
      return [`${f(x)} m`, T(sqrt(100-x*x),x),
        `Cạnh huyền là dây 10 m, cạnh đứng cao ${f(x)} m.`,
        `Góc cần xét ở chân dây. Cạnh đứng đối diện góc ấy.`,
        `Lấy cạnh đối chia cạnh huyền, ta có sin α = ${f(x)}/10 = ${f(x/10)}.`,
        `Dùng sin α = ${f(x/10)} để so các cách căng dây. Chênh cao lớn hơn thì góc nghiêng lớn hơn.`
      ]
    }),
  ],
  "right-triangle-side-angle-relations": () => [
    C("Tầm vươn cần máy", "Cần máy mô hình dài 12 cm, hợp phương ngang góc được chọn. Đầu cần vươn được bao xa theo chiều ngang?", "Góc nâng", [30,45,60], (x,i) => {
      const a=x*PI/180
      return [`${f(x)}°`, T(12*cos(a),12*sin(a)),
        `Đoạn xiên dài 12 cm, góc với đáy là ${f(x)}°.`,
        `Tầm vươn ngang là cạnh kề, cần máy là cạnh huyền. Dùng côsin góc nâng.`,
        `Từ cos ${f(x)}° = d/12, suy ra d = 12 × cos ${f(x)}° ≈ ${f(fmt(12*cos(a)))} cm.`,
        `Đánh dấu khoảng ${f(fmt(12*cos(a)))} cm theo chiều ngang. Nâng góc cao hơn làm tầm vươn ngắn lại.`
      ]
    }),
    C("Chiều cao chóp lều", "Mép lều tới chân đường cao cách nhau 2 m theo mặt đất. Mặt bên tạo góc đã chọn với sân trong mặt cắt đứng. Đỉnh lều cao bao nhiêu?", "Góc nghiêng", [30,45,60], (x,i) => {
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
    C("Vành bánh xe", "Bánh xe tròn có đường kính được chọn. Từ trục giữa tới một điểm ở vành cần nan dài bao nhiêu nếu bỏ qua phần gắn?", "Đường kính", [36,48,64], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Vành tròn có đường kính ${f(x)} cm, trục đặt ở tâm.`,
        `Bất kỳ điểm nào trên vành đều cách tâm một bán kính. Đường kính bằng hai bán kính.`,
        `Độ dài nan là ${f(x)} : 2 = ${f(x/2)} cm.`,
        `Dùng nan dài ${f(x/2)} cm. Đặt hai nan thẳng hàng ngược chiều nhau thì vừa đủ đường kính ${f(x)} cm.`
      ]
    }),
    C("Cầu nối hai bờ ao", "Ao tròn bán kính thay đổi. Một cây cầu thẳng đi giữa hai bờ, qua tâm ao. So với cầu song song lệch tâm, cầu nào dài hơn?", "Bán kính", [3,5,7], (x,i) => {
      return [`${f(x)} m`, O(x),
        `Hình tròn bán kính ${f(x)} m. Hãy tưởng tượng đường thẳng nối hai bờ qua tâm.`,
        `Cầu qua tâm là đường kính, dây dài nhất của đường tròn. Cầu lệch tâm ngắn hơn.`,
        `Cầu qua tâm dài 2 × ${f(x)} = ${f(2*x)} m.`,
        `Nếu cần qua đúng tâm, dự kiến ${f(2*x)} m cho phần trên mặt ao. Dời sang bên thì đoạn trên mặt ao ngắn hơn.`
      ]
    }),
  ],
  "arcs-and-chords": () => [
    C("Thanh gỗ trên mặt trống", "Mặt trống bán kính 10 cm. Thanh gỗ là dây cung cách tâm một khoảng được chọn. Tìm chiều dài thanh.", "Cách tâm", [6,8,9], (x,i) => {
      const n=sqrt(100-x*x)
      return [`${f(x)} cm`, T(sqrt(100-x*x),x),
        `Tam giác có cạnh huyền 10 cm. Cạnh đứng từ tâm tới giữa thanh dài ${f(x)} cm.`,
        `Đường từ tâm vuông góc với dây đi qua trung điểm dây. Tính nửa thanh bằng định lí Pythagore.`,
        `Nửa dây dài √(10² − ${f(x)}²) ≈ ${f(fmt(n))} cm. Cả dây dài 2√${f(100-x*x)} ≈ ${f(fmt(2*n))} cm.`,
        `Cắt thanh khoảng ${f(fmt(2*n))} cm. Dây càng xa tâm thì phần nằm trong đường tròn càng ngắn.`
      ]
    }),
    C("Hai điểm trên mâm xoay", "Hai dấu trên mâm tròn chia vành thành hai cung. Khi góc ở tâm chắn cung nhỏ thay đổi, cung lớn có số đo bao nhiêu?", "Góc ở tâm", [50,90,140], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng quạt ứng với góc ở tâm ${f(x)}° và cung nhỏ giữa hai dấu.`,
        `Số đo cung nhỏ bằng góc ở tâm chắn nó. Hai cung ghép thành một vòng.`,
        `Cung lớn bằng 360° − ${f(x)}° = ${f(360-x)}°.`,
        `Muốn xoay theo quãng dài hơn giữa hai dấu, xoay ${f(360-x)}°. Cộng với ${f(x)}° được đủ vòng.`
      ]
    }),
  ],
  "arc-length-sector-area": () => [
    C("Đường chạy quanh sân tròn", "Đường chạy bán kính 30 m. Em chạy theo cung có góc ở tâm bằng mức đã chọn. Đã chạy bao xa nếu lấy π xấp xỉ 3,14?", "Góc quét", [60,90,120], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Cung chạy là phần vành của quạt ${f(x)}° trên vòng tròn.`,
        `Chu vi cả vòng xấp xỉ 2 × 3,14 × 30 = 188,4 m. Cung chiếm ${f(x)}/360 vòng.`,
        `Độ dài cung xấp xỉ 188,4 × ${f(x)}/360 = ${f(188.4*x/360)} m.`,
        `Ghi chạy khoảng ${f(188.4*x/360)} m. Đo dọc mép cong vì nối thẳng hai đầu sẽ ngắn hơn.`
      ]
    }),
    C("Cắt miếng bánh quạt", "Bánh tròn bán kính 12 cm, chia bằng hai nhát đi từ tâm tới mép. Diện tích mặt trên miếng có góc chọn là bao nhiêu?", "Góc miếng bánh", [45,90,135], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng màu nằm giữa hai bán kính, góc ở tâm ${f(x)}°.`,
        `Diện tích cả mặt là π × 12² = 144π cm². Miếng chiếm ${f(x)}/360 hình tròn.`,
        `Nhân 144π × ${f(x)}/360 = ${f(.4*x)}π cm².`,
        `Mặt miếng bánh rộng khoảng ${f(fmt(.4*x*PI))} cm². Góc gấp đôi thì diện tích cũng gấp đôi.`
      ]
    }),
  ],
  "line-circle-positions": () => [
    C("Ray thẳng gần vòng quay", "Đường ray thẳng trên sa bàn cách tâm vòng tròn bán kính 6 cm một khoảng. Ray cắt, chạm hay nằm ngoài đường tròn?", "Cách tâm", [4,6,9], (x,i) => {
      return [`${f(x)} cm`, B([x,6],'Khoảng cách','Bán kính'),
        `Cột đầu là khoảng cách vuông góc, cột kia là bán kính.`,
        `So khoảng cách d với bán kính r. Nếu d nhỏ hơn, đường thẳng đi qua phần trong của hình tròn.`,
        `Ở đây d − r = ${f(x)} − 6 = ${f(x-6)} cm.`,
        `${f(x===6?'Ray tiếp xúc tại một điểm.':x<6?'Ray cắt đường tròn tại hai điểm.':'Ray ở ngoài, không có điểm chung.')} Dựa vào đó để đánh dấu giao điểm trên sa bàn.`
      ]
    }),
    C("Dải ruy băng tiếp tuyến", "Từ P ngoài một vòng tròn bán kính 5 cm, kéo thẳng ruy băng tới điểm tiếp xúc T. Đổi khoảng cách từ P đến tâm O để tính PT.", "Độ dài OP", [13,10,8], (x,i) => {
      return [`${f(x)} cm`, T(sqrt(x*x-25),5),
        `OT là cạnh vuông dài 5 cm. Cạnh huyền OP dài ${f(x)} cm.`,
        `Bán kính OT vuông góc với tiếp tuyến tại T. Vì thế PT² = OP² − OT².`,
        `Thay số được PT = √(${f(x)}² − 5²) = √${f(x*x-25)} ≈ ${f(fmt(sqrt(x*x-25)))} cm.`,
        `Cắt khoảng ${f(fmt(sqrt(x*x-25)))} cm cho đoạn tiếp tuyến. Đo thêm phần buộc riêng nếu cần.`
      ]
    }),
  ],
  "two-circle-positions": () => [
    C("Hai bánh răng mô hình", "Coi hai bánh là hai hình tròn bán kính 3 và 5 cm trên cùng mặt phẳng. Thử khoảng cách tâm để hai vành chỉ chạm ngoài.", "Khoảng cách tâm", [7,8,10], (x,i) => {
      return [`${f(x)} cm`, B([x,8],'Hai tâm','Tổng bán kính'),
        `So khoảng cách tâm ${f(x)} cm với tổng bán kính.`,
        `Tiếp xúc ngoài cần khoảng cách tâm bằng tổng 3 + 5 = 8 cm.`,
        `Hiệu hai đại lượng là ${f(x)} − 8 = ${f(x-8)} cm.`,
        `${f(x===8?'Hai vành vừa chạm ngoài.':x<8?'Hai đĩa chồng nhau. Tăng khoảng cách tâm thêm 1 cm.':'Hai vành còn hở 2 cm. Đưa tâm lại gần thêm 2 cm.')}`
      ]
    }),
    C("Lỗ tròn trong huy hiệu", "Huy hiệu tròn bán kính 9 cm. Em khoét lỗ tròn bán kính 2 cm. Thay độ lệch hai tâm để xem mép lỗ còn cách mép huy hiệu không.", "Độ lệch tâm", [4,7,8], (x,i) => {
      return [`${f(x)} cm`, B([x+2,9],'Xa nhất','Vành ngoài'),
        `Điểm xa tâm huy hiệu nhất trên lỗ cách tâm ${f(x+2)} cm.`,
        `Muốn lỗ nằm gọn và không chạm mép, khoảng cách tâm cộng bán kính nhỏ phải dưới 9 cm.`,
        `Tính ${f(x)} + 2 = ${f(x+2)} cm. So với bán kính ngoài 9 cm.`,
        `${f(x===7?'Hai đường tròn tiếp xúc trong. Mép lỗ đã chạm vành.':x===4?'Lỗ nằm gọn bên trong, mép gần nhất còn cách 3 cm.':'Lỗ vượt ra 1 cm, cần đưa tâm lỗ vào gần giữa hơn.')}`
      ]
    }),
  ],
  "function-y-equals-ax2": () => [
    C("Chiều cao tia nước", "Trong mô hình, tia nước hạ thấp so với đỉnh một đoạn y = 0,2x² m, với x là khoảng cách ngang tới đỉnh theo mét. Tia hạ bao nhiêu khi đi xa hơn?", "Khoảng ngang", [1,2,4], (x,i) => {
      return [`${f(x)} m`, P(...Array.from({length:2*x+1},(_,j)=>[j-x,.2*(j-x)**2])),
        `Trục đứng biểu diễn độ hạ thấp. Hai phía đỉnh cách ngang ${f(x)} m đều có cùng giá trị.`,
        `Thay khoảng cách ngang vào biến x, bình phương trước rồi nhân hệ số.`,
        `Độ hạ y = 0,2 × ${f(x)}² = ${f(.2*x*x)} m. Ở phía đối diện, (−${f(x)})² cũng bằng ${f(x*x)}.`,
        `Ghi độ hạ ${f(.2*x*x)} m ở cả hai điểm đối xứng. Đồ thị biểu diễn mức hạ nên giá trị lớn hơn nghĩa là tia ở thấp hơn.`
      ]
    }),
    C("Giá in nền vuông", "Xưởng in thu 5 nghìn đồng mỗi dm². Miếng nền vuông có cạnh x dm. Khi cạnh tăng, tiền in thay đổi ra sao?", "Cạnh nền", [2,3,5], (x,i) => {
      return [`${f(x)} dm`, P(...Array.from({length:x+1},(_,j)=>[j,5*j*j])),
        `Trục ngang ghi cạnh, trục đứng ghi giá theo nghìn đồng. Đồ thị nối các điểm mẫu.`,
        `Diện tích là x² nên hàm giá là y = 5x², xét x dương.`,
        `Thay x = ${f(x)} được 5 × ${f(x)}² = ${f(5*x*x)} nghìn đồng.`,
        `Dự chi ${f(5*x*x)} nghìn đồng. Cạnh tăng gấp đôi làm tiền in tăng gấp bốn.`
      ]
    }),
  ],
  "quadratic-equations": () => [
    C("Sân chơi chữ nhật", "Sân rộng x m, chiều dài hơn chiều rộng 3 m. Biết diện tích, tìm chiều rộng để đặt hàng rào.", "Diện tích", [28,54,88], (x,i) => {
      const y=(sqrt(9+4*x)-3)/2
      return [`${f(x)} m²`, R(y+3,y),
        `Hai cạnh hơn kém nhau 3 m và diện tích là ${f(x)} m².`,
        `Lập phương trình x(x + 3) = ${f(x)} với x dương, hay x² + 3x − ${f(x)} = 0.`,
        `Biệt thức Δ = 9 + 4 × ${f(x)} = ${f(9+4*x)}. Lấy nghiệm dương (−3 + √${f(9+4*x)})/2 = ${f(y)}.`,
        `Sân rộng ${f(y)} m, dài ${f(y+3)} m. Nghiệm âm không thể là độ dài. Kiểm tra tích bằng ${f(x)} m².`
      ]
    }),
    C("Bắn pháo giấy mô phỏng", "Độ cao trong trò chơi sau t giây là h = 8t − t² mét. Khi chọn một mốc cao, vật đi qua mốc đó vào lúc nào?", "Độ cao mốc", [7,12,16], (x,i) => {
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
    C("Cộng hai số đo", "Hai đoạn thanh gỗ dài bằng hai nghiệm dương của phương trình t² − bt + 12 = 0, tính theo cm. Đổi b để tìm tổng độ dài mà không giải từng nghiệm.", "Hệ số b", [7,8,13], (x,i) => {
      const a=(x-sqrt(x*x-48))/2,b=x-a
      return [`b = ${f(x)}`, B([a,b],'Thanh A','Thanh B'),
        `Hai cột biểu diễn các nghiệm ứng với b = ${f(x)}.`,
        `Theo Viète, tổng nghiệm bằng số đối của hệ số bậc nhất chia cho hệ số bậc hai.`,
        `Hệ số của t là −${f(x)}. Tổng nghiệm là −(−${f(x)})/1 = ${f(x)}.`,
        `Cần thanh gốc dài ${f(x)} cm nếu cắt không hao hụt. Hai đoạn ${f(a)} và ${f(b)} cm nhân lại bằng 12.`
      ]
    }),
    C("Mặt bàn biết hai nghiệm", "Kích thước bàn theo dm là hai nghiệm của t² − 12t + c = 0. Khi đổi c, diện tích và chu vi thay đổi thế nào?", "Hệ số c", [20,27,35], (x,i) => {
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
    C("Đoàn tàu nhỏ", "Tàu có số toa ít hơn số ghế mỗi toa 2 đơn vị. Đổi tổng số ghế để tìm số toa.", "Tổng số ghế", [15,35,63], (x,i) => {
      const n=sqrt(1+x)-1
      return [`${f(x)} ghế`, G(n+2,n,x),
        `Mỗi hàng là một toa, tổng ${f(x)} ghế.`,
        `Gọi số toa là a nguyên dương. Mỗi toa có a + 2 ghế nên a(a + 2) = ${f(x)}.`,
        `Cộng 1 vào hai vế được (a + 1)² = ${f(x+1)}. Suy ra a + 1 = ${f(n+1)} vì a dương.`,
        `Lắp ${f(n)} toa, mỗi toa ${f(n+2)} ghế. Tích ${f(n)} × ${f(n+2)} = ${f(x)}.`
      ]
    }),
    C("Làm thêm đồ thủ công", "Nhóm làm đều 6 món mỗi giờ. Một ngày khác cùng thời lượng, nhóm tăng lên 9 món mỗi giờ. Biết số món tăng thêm, tìm thời gian làm mỗi ngày.", "Số món tăng", [9,15,21], (x,i) => {
      return [`${f(x)} món`, B([2*x,3*x],'Ban đầu','Sau đó'),
        `Hai cột biểu diễn sản lượng trong hai ngày cùng thời lượng, chênh ${f(x)} món.`,
        `Gọi thời gian mỗi ngày là t giờ. Hai ngày làm lần lượt 6t và 9t món.`,
        `Lập phương trình 9t − 6t = ${f(x)}. Vậy 3t = ${f(x)}, suy ra t = ${f(x/3)} giờ.`,
        `Mỗi ngày làm ${f(x/3)} giờ. Kiểm tra ${f(3*x)} − ${f(2*x)} = ${f(x)} món.`
      ]
    }),
  ],
  "frequency-tables-charts": () => [
    C("Các cỡ áo đội bóng", "Đã ghi 8 bạn chọn áo nhỏ, 10 bạn chọn áo vừa và một số chọn áo lớn. Đổi số áo lớn để tìm cỡ có tần số cao nhất.", "Áo lớn", [6,10,14], (x,i) => {
      return [`${f(x)} áo`, B([8,10,x],'Nhỏ','Vừa','Lớn'),
        `Ba cột ghi số bạn theo từng cỡ. Cỡ lớn có ${f(x)} bạn.`,
        `Tần số của một cỡ là số lần cỡ ấy được chọn. So chiều cao ba cột.`,
        `Trong ba số 8, 10, ${f(x)}, tần số cao nhất là ${f(max(10,x))}. Tổng số phiếu là ${f(18+x)}.`,
        `${f(x===10?'Áo vừa và lớn đồng hạng, cần 10 chiếc mỗi cỡ.':x>10?'Cỡ lớn được chọn nhiều nhất, dự trù 14 chiếc.':'Cỡ vừa dẫn đầu, dự trù 10 chiếc.')}`
      ]
    }),
    C("Bảng trực thư viện", "Có 30 lượt trực trong tháng, 12 lượt sáng, một số lượt chiều, còn lại buổi tối. Tìm tần số còn thiếu trong bảng.", "Lượt chiều", [7,11,16], (x,i) => {
      return [`${f(x)} lượt`, B([12,x,18-x],'Sáng','Chiều','Tối'),
        `Tần số là số lượt từng buổi. Cột chiều có ${f(x)} lượt.`,
        `Mỗi lượt thuộc đúng một buổi. Tổng tần số phải bằng 30.`,
        `Đã ghi sáng và chiều 12 + ${f(x)} = ${f(12+x)} lượt. Tối còn 30 − ${f(12+x)} = ${f(18-x)} lượt.`,
        `Điền ${f(18-x)} lượt tối, rồi cộng cả ba cột để kiểm tra đủ 30.`
      ]
    }),
  ],
  "relative-frequency-tables": () => [
    C("Bảng bình chọn sách", "Có 50 bạn bình chọn một thể loại. Số chọn truyện khoa học thay đổi. Tần số tương đối của lựa chọn này là bao nhiêu?", "Phiếu khoa học", [9,20,32], (x,i) => {
      return [`${f(x)} phiếu`, W(x,50),
        `Miếng màu chiếm ${f(x)} trong 50 phiếu.`,
        `Tần số tương đối bằng số phiếu của nhóm chia tổng số phiếu hợp lệ.`,
        `Ta có ${f(x)}/50 × 100% = ${f(2*x)}%.`,
        `Ghi ${f(2*x)}% cho truyện khoa học. Các thể loại còn lại chiếm ${f(100-2*x)}%.`
      ]
    }),
    C("So lượt mượn máy", "Phòng A có 12 lượt mượn máy trong 40 lượt đến. Phòng B có số mượn được chọn trong 60 lượt đến. Phòng nào có tỉ lệ mượn cao hơn?", "Lượt mượn tại B", [15,18,24], (x,i) => {
      return [`${f(x)} lượt`, B([30,x/60*100],'A (%)','B (%)'),
        `Mỗi cột là tỉ lệ mượn trong số lượt đến của riêng phòng đó.`,
        `Vì hai tổng lượt đến khác nhau, hãy chia từng số mượn cho đúng tổng của phòng.`,
        `A có 12/40 = 30%. B có ${f(x)}/60 = ${f(x/60*100)}%.`,
        `${f(x===18?'Tỉ lệ bằng nhau dù B có nhiều lượt mượn hơn.':x<18?'A có tỉ lệ cao hơn dù số mượn của B lớn hơn.':'B cao hơn A 10 điểm phần trăm.')}`
      ]
    }),
  ],
  "grouped-frequency-tables": () => [
    C("Phân nhóm cự ly ném", "Một lượt ném bóng xa được đo theo mét. Hãy đưa kết quả vào đúng khoảng từ 0 đến dưới 5, từ 5 đến dưới 10 hoặc từ 10 đến dưới 15.", "Cự ly", [4.8,5,10], (x,i) => {
      return [`${f(x)} m`, L(0,x,0,15),
        `Trục cự ly kết thúc ở 15 m. Mũi tên tới mốc ${f(x)} m.`,
        `Mỗi khoảng nhận đầu trái và loại đầu phải. Vì vậy mốc ranh giới được tính sang nhóm sau.`,
        `Ta có ${f(i*5)} ≤ ${f(x)} < ${f(i*5+5)}.`,
        `Tăng tần số nhóm từ ${f(i*5)} đến dưới ${f(i*5+5)} m thêm một lượt. Không ghi trùng ở hai nhóm.`
      ]
    }),
    C("Thời gian hoàn thành trò chơi", "Có 40 lượt chơi xếp theo thời gian dưới 2 phút, từ 2 đến dưới 4 phút, từ 4 phút trở lên. Nhóm đầu có 8 lượt, nhóm cuối thay đổi. Nhóm giữa chiếm bao nhiêu phần trăm?", "Lượt nhóm cuối", [6,12,20], (x,i) => {
      return [`${f(x)} lượt`, B([8,32-x,x],'Dưới 2','2 đến <4','Từ 4'),
        `Ba cột lần lượt là nhóm nhanh, vừa, chậm. Nhóm cuối có ${f(x)} lượt.`,
        `Tổng ba tần số bằng 40 vì các khoảng phủ hết thời gian và không chồng lên nhau.`,
        `Nhóm giữa có 40 − 8 − ${f(x)} = ${f(32-x)} lượt. Tỉ lệ bằng ${f(32-x)}/40 × 100% = ${f((32-x)*2.5)}%.`,
        `Ghi ${f((32-x)*2.5)}% cho nhóm giữa. Lượt đúng 4 phút đã tính ở nhóm cuối.`
      ]
    }),
  ],
  "random-experiments-sample-space": () => [
    C("Chọn bộ đồ tập", "Tủ có 3 áo khác nhau và một số quần khác nhau. Chọn ngẫu nhiên một áo và một quần. Không gian mẫu có bao nhiêu bộ?", "Số quần", [2,4,5], (x,i) => {
      return [`${f(x)} chiếc`, G(x,3,x*3),
        `Mỗi hàng ứng với một áo, mỗi cột ứng với một quần.`,
        `Một kết quả là một cặp áo và quần. Với mỗi áo, em có ${f(x)} cách chọn quần.`,
        `Có 3 hàng, mỗi hàng ${f(x)} ô nên số kết quả là 3 × ${f(x)} = ${f(3*x)}.`,
        `Liệt kê ${f(3*x)} bộ bằng cách đọc từng hàng. Đổi quần đã tạo ra một kết quả khác.`
      ]
    }),
    C("Gieo đồng xu nhiều lần", "Gieo liên tiếp một đồng xu. Mỗi lượt là sấp hoặc ngửa, thứ tự có ý nghĩa. Đổi số lần gieo để tìm số kết quả có thể.", "Số lần gieo", [2,3,4], (x,i) => {
      return [`${f(x)} lần`, D(2**(x-1),2**(x-1)),
        `Mỗi chấm là một chuỗi. Hai màu tách chuỗi bắt đầu bằng sấp và ngửa.`,
        `Mỗi khi gieo thêm, từng chuỗi trước đó nối được với một trong hai mặt, nên số chuỗi gấp đôi.`,
        `Sau ${f(x)} lần có 2^${f(x)} = ${f(2**x)} chuỗi, mỗi nhóm màu có ${f(2**(x-1))} chuỗi.`,
        `Dành ${f(2**x)} dòng ghi kết quả. Chuỗi sấp rồi ngửa khác chuỗi ngửa rồi sấp.`
      ]
    }),
  ],
  "event-probability-experiments": () => [
    C("Ghép hai chữ số", "Máy chọn độc lập và đều hai chữ số từ 1 tới n, cho phép trùng. Xác suất tạo được một cặp giống nhau là bao nhiêu?", "Mốc n", [2,3,5], (x,i) => {
      return [`n = ${f(x)}`, B([x,x*x],'Cặp trùng','Mọi cặp'),
        `Có ${f(x)} lựa chọn cho từng vị trí. Cột đầu đếm các cặp trùng.`,
        `Một cặp có thứ tự là một kết quả. Hai vị trí cho n × n khả năng như nhau.`,
        `Có ${f(x*x)} cặp và chỉ ${f(x)} cặp giống nhau, mỗi chữ số cho một cặp. Xác suất bằng ${f(x)}/${f(x*x)} = 1/${f(x)}.`,
        `Ghi 1/${f(x)}. Sau khi biết số đầu, chỉ một lựa chọn cho số sau giúp trùng.`
      ]
    }),
    C("Bốc thăm hai lượt", "Túi có 3 bi xanh và vài bi đỏ. Lấy ngẫu nhiên một viên rồi bỏ lại, trộn đều, lấy tiếp một viên. Xác suất cả hai viên đều xanh là bao nhiêu?", "Số bi đỏ", [1,2,3], (x,i) => {
      return [`${f(x)} viên`, D(3,x,'ball'),
        `Có 3 bi xanh và ${f(x)} bi đỏ. Số bi không đổi giữa hai lượt.`,
        `Đánh số riêng từng viên. Mỗi lượt có ${f(x+3)} cách, nên có ${f(x+3)} × ${f(x+3)} cặp đồng khả năng.`,
        `Hai lượt xanh có 3 × 3 = 9 cặp. Xác suất bằng 9/${f((x+3)**2)}.`,
        `Cơ hội xấp xỉ ${f(fmt(900/(x+3)**2))}%. Nếu không bỏ lại viên đầu, cách đếm này sẽ phải đổi.`
      ]
    }),
  ],
  "inscribed-angles": () => [
    C("Góc nhìn màn chiếu", "Trên vòng tròn sân chiếu, A và B là hai đầu màn. Đứng ở M trên cung lớn AB, góc nhìn đo được thay đổi khi đổi màn. Cung nhỏ AB có số đo bao nhiêu?", "Góc nhìn AMB", [25,40,65], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Đỉnh M ở trên đường tròn. Góc nhìn đo ${f(x)}°.`,
        `Góc nội tiếp chắn cung AB không chứa M. Số đo góc bằng một nửa số đo cung ấy.`,
        `Suy ra cung nhỏ AB có số đo 2 × ${f(x)}° = ${f(2*x)}°.`,
        `Đánh dấu cung ${f(2*x)}°. Góc ở tâm chắn cùng cung phải đúng bằng ${f(2*x)}°.`
      ]
    }),
    C("Khung tròn có thanh ngang", "Thanh AB đi qua tâm khung tròn và chạm hai đầu vành. Đặt thêm chốt C khác A, B trên vành. Khi thay đường kính, góc ACB có đổi không?", "Đường kính", [20,28,36], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Khung tròn đường kính ${f(x)} cm. Chốt C nằm trên một nửa vành.`,
        `AB là đường kính nên cung AB không chứa C luôn là nửa đường tròn.`,
        `Góc nội tiếp ACB bằng 180° : 2 = 90°, dù bán kính là ${f(x/2)} cm.`,
        `Dùng góc tại C làm mẫu góc vuông trên khung ${f(x)} cm. Đổi cỡ khung vẫn giữ góc vuông.`
      ]
    }),
  ],
  "circumcircle-incircle": () => [
    C("Vòng tròn trên huy hiệu", "Huy hiệu tam giác đều có chiều cao h. Cần vẽ đường tròn nội tiếp. Bán kính bằng bao nhiêu?", "Chiều cao", [6,9,15], (x,i) => {
      return [`${f(x)} cm`, O(x/3),
        `Vòng tròn tiếp xúc ba cạnh. Chiều cao tam giác là ${f(x)} cm.`,
        `Trong tam giác đều, đường cao cũng là trung tuyến và phân giác. Tâm nội tiếp trùng trọng tâm.`,
        `Từ trọng tâm tới đáy dài một phần ba trung tuyến, nên bán kính là ${f(x)} : 3 = ${f(x/3)} cm.`,
        `Mở compa ${f(x/3)} cm. Kiểm tra đường tròn vừa chạm ba cạnh mà không vượt ngoài.`
      ]
    }),
    C("Vòng đèn qua ba đỉnh", "Ba điểm đèn tạo tam giác đều có chiều cao đã chọn. Vòng đèn đi qua cả ba điểm cần bán kính bao nhiêu?", "Chiều cao", [3,4.5,6], (x,i) => {
      return [`${f(x)} m`, O(2*x/3),
        `Vòng đèn là đường tròn ngoại tiếp. Chiều cao tam giác ${f(x)} m.`,
        `Tam giác đều có đường trung trực trùng trung tuyến. Tâm ngoại tiếp cũng là trọng tâm.`,
        `Đoạn từ đỉnh tới trọng tâm dài 2/3 chiều cao, bằng ${f(x)} × 2/3 = ${f(2*x/3)} m.`,
        `Chọn vòng bán kính ${f(2*x/3)} m. Đo từ tâm đến cả ba đèn để kiểm tra.`
      ]
    }),
  ],
  "cyclic-quadrilaterals": () => [
    C("Bốn ghế quanh bàn", "Nối lần lượt bốn ghế tạo một tứ giác lồi. Hai góc đối diện là 86° và góc em chọn. Tâm bốn ghế có thể cùng nằm trên một đường tròn không?", "Góc đối", [90,94,98], (x,i) => {
      return [`${f(x)}°`, B([86,x],'Góc A','Góc C'),
        `Hai cột ghi số đo hai góc đối, 86° và ${f(x)}°.`,
        `Một tứ giác lồi nội tiếp đường tròn khi và chỉ khi hai góc đối có tổng 180°.`,
        `Cộng 86° + ${f(x)}° = ${f(86+x)}°.`,
        `${f(x===94?'Tổng đúng 180°, có thể vẽ vòng tròn qua bốn tâm ghế.':'Tổng khác 180°. Điều chỉnh góc đối về 94° nếu muốn bốn điểm cùng thuộc một đường tròn.')}`
      ]
    }),
    C("Góc ngoài khay tròn", "Bốn đinh A, B, C, D theo thứ tự trên vành tròn. Kéo dài AB qua B. Góc ngoài tại B bằng bao nhiêu khi thay góc D?", "Góc D", [62,80,112], (x,i) => {
      return [`${f(x)}°`, A(x),
        `Góc trong tại D bằng ${f(x)}°. Tìm góc kề bù với góc B.`,
        `Tứ giác nội tiếp có góc B và góc D bù nhau, vậy B = 180° − ${f(x)}° = ${f(180-x)}°.`,
        `Góc ngoài tại B bằng 180° − ${f(180-x)}° = ${f(x)}°.`,
        `Chép trực tiếp số đo ${f(x)}° từ góc D sang góc ngoài tại B để kẻ đường viền.`
      ]
    }),
  ],
  "regular-polygons": () => [
    C("Đèn đều trên vòng hoa", "Chia đều các bóng đèn quanh một vành tròn. Góc ở tâm giữa hai bóng kề nhau là bao nhiêu?", "Số bóng", [5,8,10], (x,i) => {
      return [`${f(x)} bóng`, W(1,x),
        `Phần màu ứng với một khoảng giữa hai bóng kề trong ${f(x)} khoảng đều.`,
        `Các bóng là đỉnh của đa giác đều. Nối từng bóng với tâm chia đủ một vòng.`,
        `Mỗi góc ở tâm bằng 360° : ${f(x)} = ${f(360/x)}°.`,
        `Đánh dấu cách nhau ${f(360/x)}°. Nhân lại với ${f(x)} phải khép đủ 360°.`
      ]
    }),
    C("Góc lát gạch đều", "Em thử lát quanh một điểm bằng các viên đa giác đều cùng loại, ghép trùng cả cạnh. Loại đã chọn có ghép khít quanh điểm ấy không?", "Số cạnh", [5,6,8], (x,i) => {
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
    C("Ống đựng tranh", "Ống trụ bán kính trong 4 cm có chiều dài thay đổi. Diện tích giấy quấn một vòng thân ống là bao nhiêu nếu lấy π ≈ 3,14, bỏ qua độ dày và mép dán?", "Chiều dài", [18,25,32], (x,i) => {
      return [`${f(x)} cm`, R(25.12,x),
        `Trải thân ống thành hình chữ nhật cao ${f(x)} cm và rộng bằng chu vi đáy.`,
        `Chu vi đáy xấp xỉ 2 × 3,14 × 4 = 25,12 cm.`,
        `Diện tích xung quanh bằng 25,12 × ${f(x)} = ${f(25.12*x)} cm² theo giá trị π đã chọn.`,
        `Cắt giấy khoảng ${f(25.12*x)} cm² thành hình chữ nhật như hình. Hai nắp tròn cần được tính riêng.`
      ]
    }),
    C("Nón giấy sinh nhật", "Nón không đáy có bán kính miệng 6 cm, đường sinh từ chóp xuống mép dài theo nút chọn. Tính giấy cần dùng với π ≈ 3,14.", "Đường sinh", [10,15,20], (x,i) => {
      return [`${f(x)} cm`, F('r = 6','l = '+x,18.84*x+' cm²'),
        `Từ bán kính 6 cm và đường sinh ${f(x)} cm, tìm diện tích xung quanh.`,
        `Khi trải nón, ta được quạt tròn. Diện tích mặt bên bằng π nhân bán kính đáy và đường sinh.`,
        `Thay vào ta có 3,14 × 6 × ${f(x)} = ${f(18.84*x)} cm².`,
        `Cắt phần quạt rộng khoảng ${f(18.84*x)} cm². Chừa riêng mép dán nếu muốn ghép thành nón.`
      ]
    }),
  ],
  "spheres": () => [
    C("Lớp sơn quả địa cầu", "Quả địa cầu có bán kính thay đổi theo mẫu. Tính diện tích cần sơn một lớp bằng π ≈ 3,14.", "Bán kính", [5,8,12], (x,i) => {
      return [`${f(x)} cm`, O(x),
        `Hình tròn qua tâm quả cầu có bán kính ${f(x)} cm.`,
        `Diện tích toàn mặt cầu gấp bốn diện tích hình tròn lớn qua tâm.`,
        `Lấy 4 × 3,14 × ${f(x)}² = ${f(12.56*x*x)} cm².`,
        `Dự trù sơn cho khoảng ${f(12.56*x*x)} cm². Nếu chỉ lấy πr², lượng sơn mới phủ một phần tư mặt cầu.`
      ]
    }),
    C("Viên sáp tròn", "Viên sáp đặc hình cầu có đường kính được chọn. Cần bao nhiêu cm³ sáp nếu lấy π ≈ 3,14?", "Đường kính", [6,12,18], (x,i) => {
      return [`${f(x)} cm`, O(x/2),
        `Đường kính ${f(x)} cm nên bán kính bằng ${f(x/2)} cm.`,
        `Dùng công thức thể tích cầu V = 4πr³/3. Lập phương bán kính vì thể tích đo theo ba chiều.`,
        `Thay số được 4 × 3,14 × ${f(x/2)}³ : 3 = ${f(4*3.14*(x/2)**3/3)} cm³.`,
        `Đong khoảng ${f(4*3.14*(x/2)**3/3)} cm³ sáp. Đường kính tăng gấp đôi thì lượng sáp gấp tám.`
      ]
    }),
  ],
  "entrance-exam-overview": () => [
    C("Chia buổi ôn thi", "Một đề thử có 4 nhóm bài. Em dành 10 phút đầu đọc và 10 phút cuối chữa lỗi. Đổi tổng thời gian để chia đều phần làm bài.", "Thời lượng", [80,100,120], (x,i) => {
      return [`${f(x)} phút`, B([10,x-20,10],'Đọc','Giải','Chữa'),
        `Tổng buổi ôn là ${f(x)} phút, hai cột ngoài là phần đọc và chữa.`,
        `Trừ trước hai khoảng đã giữ để không lấn thời gian kiểm tra cuối buổi.`,
        `Còn ${f(x)} − 10 − 10 = ${f(x-20)} phút. Chia cho 4 nhóm được ${f((x-20)/4)} phút mỗi nhóm.`,
        `Hẹn giờ ${f((x-20)/4)} phút cho từng nhóm bài. Nếu vướng một câu, ghi dấu để quay lại khi chữa.`
      ]
    }),
    C("Ưu tiên phần còn yếu", "Bài thử có 20 câu, trong đó 8 câu hình học. Em sai 2 trong 12 câu còn lại. Đổi số lỗi hình học để xem nên ôn phần nào trước theo tỉ lệ sai.", "Lỗi hình học", [1,2,4], (x,i) => {
      return [`${f(x)} câu`, B([x/8*100,100/6],'Hình (%)','Khác (%)'),
        `Hai cột so phần trăm câu sai trong từng nhóm, không so riêng số lỗi.`,
        `Lấy số sai của từng phần chia cho số câu của chính phần đó.`,
        `Hình học sai ${f(x)}/8 = ${f(12.5*x)}%. Nhóm còn lại sai 2/12 ≈ 16,67%.`,
        `${f(x===1?'Ưu tiên nhóm còn lại vì tỉ lệ sai cao hơn.':'Ôn hình học trước vì tỉ lệ sai cao hơn.')} Khi luyện lại, so với đúng tỉ lệ này.`
      ]
    }),
  ],
  "review-radical-expressions": () => [
    C("Căn thức trên đường dốc", "Trên bản vẽ, hai chặng có độ dài √8 m và √(2x²) m với x dương. Rút gọn để tính tổng.", "Giá trị x", [2,3,6], (x,i) => {
      return [`x = ${f(x)}`, B([sqrt(8),x*sqrt(2)],'Đầu','Sau'),
        `Chặng sau dài √${f(2*x*x)} m với x = ${f(x)}.`,
        `Tách thừa số chính phương ra khỏi căn. Vì x dương nên √(x²) = x.`,
        `√8 + √${f(2*x*x)} = 2√2 + ${f(x)}√2 = ${f(x+2)}√2 m.`,
        `Ghi quãng đường xấp xỉ ${f(fmt((x+2)*sqrt(2)))} m. Chỉ làm tròn sau khi đã cộng hai căn cùng loại.`
      ]
    }),
    C("Tính số vòng dây", "Cuộn dây dài x − 4 mét. Mỗi vòng cần √x + 2 mét. Thay x để tính số vòng nguyên dùng hết cuộn, bỏ qua hao hụt.", "Giá trị x", [9,16,36], (x,i) => {
      return [`x = ${f(x)}`, F((x-4)+' m',(sqrt(x)+2)+' m/vòng',sqrt(x)-2+' vòng'),
        `Lấy ${f(x-4)} m dây chia cho chiều dài mỗi vòng.`,
        `Với x > 4, mẫu dương. Tách x − 4 = (√x − 2)(√x + 2).`,
        `Chia cho √x + 2 được √x − 2 = √${f(x)} − 2 = ${f(sqrt(x)-2)}.`,
        `Làm ${f(sqrt(x)-2)} vòng. Kiểm tra ${f(sqrt(x)-2)} × ${f(sqrt(x)+2)} = ${f(x-4)} m.`
      ]
    }),
  ],
  "review-quadratic-vieta": () => [
    C("Hai cạnh khung kính", "Tổng hai cạnh kề của khung chữ nhật là 10 dm. Biết diện tích, hãy dùng Viète để tìm hai cạnh.", "Diện tích", [9,16,24], (x,i) => {
      const a=5+sqrt(25-x)
      return [`${f(x)} dm²`, R(a,10-a),
        `Khung có tổng hai chiều 10 dm và tích ${f(x)} dm².`,
        `Theo Viète đảo, hai độ dài là nghiệm của t² − 10t + ${f(x)} = 0.`,
        `Viết lại (t − 5)² = ${f(25-x)}. Suy ra t = 5 ± ${f(sqrt(25-x))}, tức ${f(a)} hoặc ${f(10-a)}.`,
        `Cắt khung ${f(a)} dm × ${f(10-a)} dm. Kiểm tra tổng bằng 10 và tích bằng ${f(x)}.`
      ]
    }),
    C("So độ dài hai rãnh", "Độ dài hai rãnh theo cm là hai nghiệm của t² − bt + 16 = 0. Tính chênh lệch chiều dài khi b đổi mà không cần giải từng nghiệm.", "Hệ số b", [8,10,17], (x,i) => {
      return [`b = ${f(x)}`, B([x*x,64],'Tổng²','4 × tích'),
        `So bình phương tổng với bốn lần tích hai nghiệm.`,
        `Gọi độ dài là u, v. Viète cho u + v = ${f(x)} và uv = 16. Ta có (u − v)² = (u + v)² − 4uv.`,
        `Bình phương chênh lệch là ${f(x)}² − 64 = ${f(x*x-64)}. Lấy căn không âm được ${f(sqrt(x*x-64))} cm.`,
        `${f(x===8?'Hai rãnh bằng nhau nên không cần bù chiều dài.':'Muốn rãnh ngắn dài bằng rãnh kia cần thêm '+sqrt(x*x-64)+' cm.')}`
      ]
    }),
  ],
  "review-word-problems-equations": () => [
    C("Vườn có hai loại cây", "Có 30 cây gồm cây cam tưới 2 lít mỗi cây và cây ổi tưới 3 lít mỗi cây. Từ tổng số lít, tìm số cây mỗi loại.", "Lượng nước", [66,75,84], (x,i) => {
      return [`${f(x)} lít`, D(90-x,x-60,'flower'),
        `Hai nhóm biểu tượng là cam và ổi, tổng 30 cây. Hôm nay dùng ${f(x)} lít.`,
        `Gọi số cam và ổi là a, b. Lập a + b = 30 và 2a + 3b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau, được b = ${f(x)} − 60 = ${f(x-60)}. Suy ra a = ${f(90-x)}.`,
        `Tưới ${f(90-x)} cây cam và ${f(x-60)} cây ổi. Tổng nước ${f(2*(90-x))} + ${f(3*(x-60))} = ${f(x)} lít.`
      ]
    }),
    C("Gặp nhau trên đường", "Hai bạn đi từ hai đầu một đoạn đường, cùng lúc tiến về nhau với vận tốc 4 và 6 km/h. Từ độ dài đoạn đường, tìm lúc gặp.", "Độ dài", [5,10,15], (x,i) => {
      return [`${f(x)} km`, L(0,.4*x,0,x),
        `Mũi tên chỉ phần đường bạn chậm hơn đi trước khi gặp, trên đoạn ${f(x)} km.`,
        `Gọi t là số giờ đã đi. Khi gặp nhau, hai quãng đường cộng lại đúng bằng chiều dài đoạn đường.`,
        `Ta có 4t + 6t = ${f(x)} nên t = ${f(x)}/10 = ${f(x/10)} giờ.`,
        `Hai bạn gặp sau ${f(6*x)} phút. Bạn đầu đi ${f(.4*x)} km, bạn kia đi ${f(.6*x)} km.`
      ]
    }),
  ],
  "review-parabola-line": () => [
    C("Thanh ngang qua máng cong", "Máng có mặt cắt y = x² tính bằng dm. Thanh ngang đặt ở độ cao h cắt hai thành máng. Cần thanh dài bao nhiêu?", "Độ cao h", [1,4,9], (x,i) => {
      const n=sqrt(x)
      return [`${f(x)} dm`, S(...Array.from({length:12},(_,j)=>[j/2-3,(j/2-3)**2,j/2-2.5,(j/2-2.5)**2]),[-n,x,n,x]),
        `Đường ngang y = ${f(x)} gặp hai nhánh parabol.`,
        `Điểm giao thỏa x² = ${f(x)}. Có hai nghiệm đối nhau do thanh nằm phía trên đáy.`,
        `Hai hoành độ là −${f(n)} và ${f(n)}. Thanh dài ${f(n)} − (−${f(n)}) = ${f(2*n)} dm.`,
        `Cắt thanh ${f(2*n)} dm. Trung điểm ở ngay trên trục đối xứng x = 0.`
      ]
    }),
    C("Đường thẳng sát vòm", "Mép cong trên bản vẽ là y = x². Đường kẻ y = 2x + b dịch chuyển khi em đổi b. Có bao nhiêu điểm chung?", "Độ dịch b", [-2,-1,0], (x,i) => {
      return [`b = ${f(x)}`, S(...Array.from({length:8},(_,j)=>[j/2-1,(j/2-1)**2,j/2-.5,(j/2-.5)**2]),[-1,x-2,3,x+6]),
        `Đường thẳng nghiêng được dịch lên hoặc xuống theo b = ${f(x)}.`,
        `Đặt x² = 2x + b rồi chuyển vế, ta được (x − 1)² = 1 + b.`,
        `Vế phải là 1 + (${f(x)}) = ${f(1+x)}. Bình phương không thể âm.`,
        `${f(x===-2?'Không có giao điểm.':x===-1?'Chỉ có một giao điểm tại x = 1. Đường kẻ vừa tiếp xúc mép cong.':'Có hai giao điểm tại x = 0 và x = 2. Đánh dấu cả hai.')}`
      ]
    }),
  ],
  "review-circle-geometry": () => [
    C("Thanh chéo qua vòng tròn", "Một thanh đi qua tâm bảng tròn, hai đầu trên vành. Thanh có độ dài thay đổi. Một chốt C trên vành cách đầu A đúng 6 cm. Cách đầu B bao xa?", "Độ dài AB", [10,12,15], (x,i) => {
      const n=sqrt(x*x-36)
      return [`${f(x)} cm`, T(6,n),
        `Hình tam giác có cạnh huyền AB dài ${f(x)} cm và AC dài 6 cm.`,
        `AB là đường kính nên góc ACB chắn nửa đường tròn, bằng 90°.`,
        `Áp dụng Pythagore được BC = √(${f(x)}² − 6²) = √${f(x*x-36)} ≈ ${f(fmt(n))} cm.`,
        `Nối C với B bằng đoạn dài khoảng ${f(fmt(n))} cm. Đo lại AC để kiểm tra đúng 6 cm.`
      ]
    }),
    C("Giao hai đường kính", "Hai đường kính AB và CD của vòng tròn tâm O gặp nhau tạo góc AOC. Đổi góc tại tâm để tính góc ABC trên vành.", "Góc AOC", [40,100,150], (x,i) => {
      return [`${f(x)}°`, W(x,360),
        `Miếng quạt có góc ở tâm ${f(x)}°. B đối diện A qua tâm.`,
        `Góc ABC chắn cung nhỏ AC. Góc ở tâm chắn cung ấy bằng hai lần góc nội tiếp.`,
        `Góc ABC = ${f(x)}° : 2 = ${f(x/2)}°.`,
        `Kẻ góc ${f(x/2)}° tại B. Kiểm tra bằng cách nhân đôi số đo để trở lại góc ở tâm.`
      ]
    }),
  ],
  "review-right-triangle-real-life": () => [
    C("Cờ dây ngang phố", "Từ chân bức tường tới mốc trên sân phẳng dài 6 m. Từ mốc nhìn lên đầu dây gắn ở tường theo góc đã chọn với sân. Đầu dây cao bao nhiêu?", "Góc nâng", [30,45,60], (x,i) => {
      const n=6*tan(x*PI/180)
      return [`${f(x)}°`, T(6,n),
        `Góc chân tam giác là ${f(x)}°, cạnh kề dài 6 m.`,
        `Chiều cao h là cạnh đối. Vì biết cạnh kề và góc, dùng tang.`,
        `Ta có tan ${f(x)}° = h/6 nên h = 6 × tan ${f(x)}° ≈ ${f(fmt(n))} m.`,
        `Đánh dấu độ cao khoảng ${f(fmt(n))} m. Nếu đo bằng máy tính, chọn chế độ độ trước khi bấm tang.`
      ]
    }),
    C("Vị trí máy chiếu", "Tia sáng từ máy tới giữa màn dài 10 m, chếch xuống một góc so với phương ngang. Tìm khoảng cách ngang từ máy đến màn thẳng đứng khi tia nằm trong mặt phẳng vuông góc màn.", "Góc chiếu", [15,30,45], (x,i) => {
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
    C("Dự báo lượt vào thư viện", "Trong 100 bạn được hỏi ngẫu nhiên, số bạn dự định tới thư viện thứ Bảy thay đổi. Nếu 300 bạn còn lại có tỉ lệ tương tự, dự kiến thêm mấy lượt?", "Trả lời có", [24,38,52], (x,i) => {
      return [`${f(x)} bạn`, W(x,100),
        `Phần màu đại diện cho ${f(x)} câu trả lời có trong 100 bạn.`,
        `Lấy tần số tương đối từ nhóm đã hỏi làm ước lượng cho nhóm còn lại.`,
        `Tỉ lệ mẫu ${f(x)}/100 = ${f(x)}%. Nhân với 300 được 300 × ${f(x)}/100 = ${f(3*x)} bạn.`,
        `Dự kiến thêm khoảng ${f(3*x)} lượt. Vì chỉ hỏi một mẫu, con số thực tế có thể khác.`
      ]
    }),
    C("Thẻ số dự thi", "Có 20 thẻ đánh số từ 1 đến 20. Bốc đều một thẻ. Với số chia được chọn, xác suất bốc số chia hết cho nó là bao nhiêu?", "Số chia", [3,4,5], (x,i) => {
      return [`${f(x)}`, D(floor(20/x),20-floor(20/x)),
        `Nhóm xanh đếm các bội dương của ${f(x)} không vượt 20.`,
        `Đếm các bội từ ${f(x)} đến bội lớn nhất không quá 20. Không tính 0 vì không có thẻ 0.`,
        `Ta có 20 chia ${f(x)} được ${f(floor(20/x))} dư ${f(20%x)}. Có ${f(floor(20/x))} kết quả thuận lợi trong 20 kết quả.`,
        `Xác suất là ${f(floor(20/x))}/20 = ${f(floor(20/x)*5)}%. Kiểm tra bội cuối cùng là ${f(floor(20/x)*x)}.`
      ]
    }),
  ],
  "practice-paper-grade10-1": () => [
    C("Đề thử về máy in", "Một máy in 15 trang mỗi phút, máy kia in 10 trang mỗi phút. Cùng làm từ đầu, cả hai mất bao lâu để in số trang đã chọn, giả sử chia việc theo đúng tốc độ?", "Tổng số trang", [150,225,350], (x,i) => {
      return [`${f(x)} trang`, B([.6*x,.4*x],'Máy A','Máy B'),
        `Hai cột ghi số trang của từng máy trong cùng thời gian, tổng ${f(x)} trang.`,
        `Gọi t là số phút chạy chung. Hai máy in lần lượt 15t và 10t trang.`,
        `Từ 15t + 10t = ${f(x)}, suy ra 25t = ${f(x)} nên t = ${f(x/25)} phút.`,
        `Chạy đồng thời ${f(x/25)} phút. Giao máy nhanh ${f(.6*x)} trang và máy chậm ${f(.4*x)} trang để cùng hoàn thành.`
      ]
    }),
    C("Đề thử về cầu đi bộ", "Vòm cầu đi bộ được mô tả bằng y = 9 − x² với x và y tính bằng mét. Em muốn đánh dấu vị trí lắp đèn cách trục giữa một đoạn theo chiều ngang. Đèn cao bao nhiêu so với mặt nước y = 0?", "Cách trục", [0.5,1,2], (x,i) => {
      return [`${f(x)} m`, S(...Array.from({length:12},(_,j)=>[j/2-3,9-(j/2-3)**2,j/2-2.5,9-(j/2-2.5)**2]),[0,0,x,0],[x,0,x,9-x*x]),
        `Từ mốc giữa cầu trên mặt nước đi ngang ${f(x)} m rồi đo đến đường cong.`,
        `Hai điểm ở hai phía cùng khoảng cách tới trục có độ cao bằng nhau vì x² = (−x)².`,
        `Thay x = ${f(x)} vào công thức được y = 9 − ${f(x)}² = ${f(9-x*x)} m.`,
        `${f(x===3?'Điểm này chạm nền nên không thể treo cờ cao ở đây.':'Ghi cao '+f(9-x*x)+' m. Điểm đối xứng phía kia cũng có độ cao ấy.')}`
      ]
    }),
  ],
  "practice-paper-grade10-2": () => [
    C("Đề thử về mặt hồ", "Mặt hồ tròn có đường kính thay đổi. Cần lát một lối đi rộng 1 m bao quanh phía ngoài. Tìm diện tích lối đi, lấy π ≈ 3,14.", "Đường kính", [8,12,20], (x,i) => {
      const n=x/2
      return [`${f(x)} m`, B([n*n*3.14,(n+1)**2*3.14],'Hồ','Cả khu'),
        `Hai cột cho diện tích hồ và diện tích cả hồ lẫn lối đi theo m².`,
        `Bán kính hồ là ${f(x)} : 2 = ${f(n)} m. Cộng chiều rộng lối đi được bán kính ngoài ${f(n+1)} m.`,
        `Diện tích vành khuyên xấp xỉ 3,14 × (${f(n+1)}² − ${f(n)}²) = ${f(3.14*(2*n+1))} m².`,
        `Lập dự toán lát khoảng ${f(3.14*(2*n+1))} m². Chỉ trừ diện tích hồ một lần.`
      ]
    }),
    C("Đề thử về giá bán", "Sau khi giảm 20%, một chiếc ba lô có giá theo nhãn mới. Tìm giá ban đầu theo nghìn đồng.", "Nhãn mới", [160,200,280], (x,i) => {
      return [`${f(x)} nghìn`, B([x/0.8,x],'Giá cũ','Giá mới'),
        `Cột mới là ${f(x)} nghìn đồng, bằng phần tiền còn trả sau giảm.`,
        `Gọi giá cũ là a nghìn đồng. Giảm 20% thì còn 80%, tức 0,8a.`,
        `Giải 0,8a = ${f(x)}, được a = ${f(x)} : 0,8 = ${f(x/.8)}.`,
        `Giá ban đầu ${f(x/.8)} nghìn đồng. Bớt 20% của giá đó là ${f(x/4)} nghìn, vừa đúng mức mới.`
      ]
    }),
  ],
  "practice-paper-grade10-3": () => [
    C("Đề thử về lô hàng", "Một lô có 60 hộp loại nhỏ 2 kg và loại lớn 5 kg. Đổi tổng khối lượng để tìm số hộp từng loại.", "Tổng khối lượng", [150,210,270], (x,i) => {
      const n=(x-120)/3
      return [`${f(x)} kg`, B([60-n,n],'Nhỏ','Lớn'),
        `Hai cột biểu diễn số hộp sao cho tổng khối lượng đạt ${f(x)} kg.`,
        `Gọi a và b là số hộp nhỏ và lớn. Ta có a + b = 60 và 2a + 5b = ${f(x)}.`,
        `Trừ hai lần phương trình đầu khỏi phương trình sau được 3b = ${f(x-120)}. Suy ra b = ${f(n)}, a = ${f(60-n)}.`,
        `Đánh dấu ${f(60-n)} hộp nhỏ và ${f(n)} hộp lớn. Kiểm tra ${f(2*(60-n))} + ${f(5*n)} = ${f(x)} kg.`
      ]
    }),
    C("Đề thử về bể nuôi", "Bể hình trụ bán kính đáy 1 m. Đổi chiều cao nước để tìm thể tích theo lít, lấy π ≈ 3,14 và 1 m³ = 1 000 lít.", "Mực nước", [0.3,0.5,0.8], (x,i) => {
      return [`${f(x)} m`, F('3,14 m²',f(x)+' m',3140*x+' lít'),
        `Sơ đồ từ đáy tròn rộng khoảng 3,14 m² đến cột nước cao ${f(x)} m.`,
        `Diện tích đáy xấp xỉ 3,14 × 1² = 3,14 m². Thể tích bằng diện tích đáy nhân chiều cao nước.`,
        `Lượng nước xấp xỉ 3,14 × ${f(x)} = ${f(3.14*x)} m³. Nhân 1 000 được ${f(3140*x)} lít.`,
        `Ghi bể đang chứa khoảng ${f(3140*x)} lít. Nếu nước chưa tới miệng bể, không dùng chiều cao thành bể.`
      ]
    }),
  ],
}
