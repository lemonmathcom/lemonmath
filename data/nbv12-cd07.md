# Ngân hàng câu hỏi Toán 12 – Ứng dụng đạo hàm để giải bài toán thực tế

Ngân hàng câu hỏi Toán 12 (chương trình 2018) do LemonMath soạn mới. Mỗi câu là câu tương tự (dạng toán, mức độ) của một câu trong tài liệu nhóm tác giả NBV; đề, số liệu và lời giải là của LemonMath.

Tổng số câu: 98 (trắc nghiệm 43, đúng sai 15, trả lời ngắn 40).

## PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN

**Câu 1** (nbv12-cd07-C001, mức độ TH)  

Một đoàn tàu lượn siêu tốc chạy trên một đoạn đường ray thẳng. Vị trí của tàu so với điểm mốc sau $t$ giây được cho bởi $s(t)=t^{3}-6t^{2}-15t+4$ (mét). Tại thời điểm $t>0$ mà vận tốc của tàu bằng $0$, gia tốc của tàu bằng bao nhiêu?

A. $18\ m/s^{2}$.  
B. $-12\ m/s^{2}$.  
C. $24\ m/s^{2}$.  
D. $-18\ m/s^{2}$.  

**Đáp án:** A

**Lời giải.** Vận tốc: $v(t)=s'(t)=3t^{2}-12t-15$; gia tốc: $a(t)=v'(t)=6t-12$.

$v(t)=0\Leftrightarrow 3t^{2}-12t-15=0\Leftrightarrow t=-1$ (loại) hoặc $t=5$.

Khi đó $a(5)=6\cdot 5-12=18\ (m/s^{2})$.

Chọn A.

**Câu 2** (nbv12-cd07-C002, mức độ TH)  

Một thiết bị bay không người lái loại đua tốc độ cao cất cánh và bay lên theo phương thẳng đứng. Độ cao của thiết bị sau $t$ giây kể từ lúc cất cánh là $h(t)=\dfrac{1}{3}t^{3}-2t^{2}+7t$ (mét). Trong $8$ giây đầu tiên kể từ lúc cất cánh, vận tốc lớn nhất mà thiết bị đạt được là

A. $3\ (m/s)$.  
B. $7\ (m/s)$.  
C. $39\ (m/s)$.  
D. $\dfrac{296}{3}\ (m/s)$.  

**Đáp án:** C

**Lời giải.** Vận tốc của thiết bị: $v(t)=h'(t)=t^{2}-4t+7$, xét trên đoạn $[0;8]$.

$v'(t)=2t-4=0\Leftrightarrow t=2\in[0;8]$.

Ta có $v(0)=7$, $v(2)=3$, $v(8)=64-32+7=39$.

Vậy vận tốc lớn nhất là $\max\limits_{[0;8]}v(t)=v(8)=39\ (m/s)$.

Chọn C.

**Câu 3** (nbv12-cd07-C003, mức độ TH)  

Một vận động viên trượt băng chuyển động thẳng trên một đoạn đường băng, quãng đường đi được sau $t$ giây là $s(t)=3t^{2}-\dfrac{1}{3}t^{3}$ (mét), với $0\le t\le 6$. Vận tốc của vận động viên lớn nhất vào thời điểm nào?

A. $t=6$ giây.  
B. $t=1{,}5$ giây.  
C. $t=3$ giây.  
D. $t=9$ giây.  

**Đáp án:** C

**Lời giải.** Vận tốc: $v(t)=s'(t)=6t-t^{2}$, suy ra $v'(t)=6-2t$; $v'(t)=0\Leftrightarrow t=3$.

$v'(t)>0$ khi $t<3$ và $v'(t)<0$ khi $t>3$ nên $v(t)$ đạt giá trị lớn nhất tại $t=3$, khi đó $v(3)=9\ (m/s)$.

Chọn C.

**Câu 4** (nbv12-cd07-C004, mức độ TH)  

Một vật chuyển động thẳng với phương trình $s(t)=-t^{3}+15t^{2}+4t-2$, trong đó $t$ (giây) là thời gian tính từ lúc vật bắt đầu chuyển động, $s$ (mét) là toạ độ của vật trên đường thẳng đó. Trong $12$ giây đầu, vận tốc lớn nhất của vật bằng

A. $4\ (m/s)$.  
B. $68\ (m/s)$.  
C. $79\ (m/s)$.  
D. $268\ (m/s)$.  

**Đáp án:** C

**Lời giải.** Vận tốc: $v(t)=s'(t)=-3t^{2}+30t+4$ với $t\in[0;12]$.

$v'(t)=-6t+30=0\Leftrightarrow t=5\in[0;12]$.

Ta có $v(0)=4$, $v(5)=-75+150+4=79$, $v(12)=-432+360+4=-68$.

Vậy $\max\limits_{[0;12]}v(t)=v(5)=79\ (m/s)$.

Chọn C.

**Câu 5** (nbv12-cd07-C005, mức độ VD)  

Một hộ chăn nuôi cần làm một thùng tôn đựng thức ăn có dạng hình hộp chữ nhật, không có nắp, dung tích đúng $6\ m^{3}$, chiều dài đáy gấp ba lần chiều rộng đáy. Giá tôn dùng làm đáy là $80\,000$ đồng$/m^{2}$, giá tôn dùng làm các mặt bên là $50\,000$ đồng$/m^{2}$. Hỏi chi phí mua tôn ít nhất để làm thùng là bao nhiêu (làm tròn đến hàng nghìn đồng)?

A. $1\,011\,000$ đồng.  
B. $1\,012\,000$ đồng.  
C. $1\,013\,000$ đồng.  
D. $1\,021\,000$ đồng.  

**Đáp án:** B

**Lời giải.** Gọi chiều rộng đáy là $x$ (m), $x>0$; chiều dài đáy là $3x$, chiều cao là $h$.

Từ $3x\cdot x\cdot h=6$ suy ra $h=\dfrac{2}{x^{2}}$.

Diện tích đáy: $3x^{2}$, chi phí đáy: $80\cdot 3x^{2}=240x^{2}$ (nghìn đồng).

Diện tích các mặt bên: $2(x+3x)h=8xh=\dfrac{16}{x}$, chi phí: $50\cdot\dfrac{16}{x}=\dfrac{800}{x}$ (nghìn đồng).

Tổng chi phí: $T(x)=240x^{2}+\dfrac{800}{x}$, $x>0$.

$T'(x)=480x-\dfrac{800}{x^{2}}=0\Leftrightarrow x^{3}=\dfrac{5}{3}\Leftrightarrow x=\sqrt[3]{\dfrac{5}{3}}\approx 1{,}1856$.

$T'(x)<0$ khi $0<x<\sqrt[3]{\dfrac{5}{3}}$ và $T'(x)>0$ khi $x>\sqrt[3]{\dfrac{5}{3}}$ nên $T$ nhỏ nhất tại $x=\sqrt[3]{\dfrac{5}{3}}$, khi đó $T\approx 1012{,}12$ (nghìn đồng).

Vậy chi phí ít nhất khoảng $1\,012\,000$ đồng.

Chọn B.

**Câu 6** (nbv12-cd07-C006, mức độ VD)  

Từ một tấm bìa cứng hình chữ nhật kích thước $16\ dm\times 10\ dm$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau có cạnh $x$ (dm), rồi gập các phần còn lại lên để được một chiếc hộp hình hộp chữ nhật không nắp. Thể tích lớn nhất của chiếc hộp có thể làm được là

A. $112\ dm^{3}$.  
B. $120\ dm^{3}$.  
C. $144\ dm^{3}$.  
D. $160\ dm^{3}$.  

**Đáp án:** C

**Lời giải.** Điều kiện: $0<x<5$. Hộp có đáy là hình chữ nhật kích thước $(16-2x)$ và $(10-2x)$, chiều cao $x$.

Thể tích: $V(x)=x(16-2x)(10-2x)=4x^{3}-52x^{2}+160x$.

$V'(x)=12x^{2}-104x+160=4(3x^{2}-26x+40)=0\Leftrightarrow x=2$ hoặc $x=\dfrac{20}{3}$ (loại vì $x<5$).

$V'(x)>0$ trên $(0;2)$, $V'(x)<0$ trên $(2;5)$ nên $V$ lớn nhất tại $x=2$: $V(2)=2\cdot 12\cdot 6=144\ (dm^{3})$.

Chọn C.

**Câu 7** (nbv12-cd07-C007, mức độ VD)  

Một cơ sở sản xuất dùng vừa hết $6\ m^{2}$ kính để làm một bể nuôi cá cảnh dạng hình hộp chữ nhật, không có nắp, có chiều dài đáy bằng ba lần chiều rộng đáy (bỏ qua độ dày kính và các mối ghép). Dung tích lớn nhất của bể là bao nhiêu (làm tròn đến hàng phần trăm)?

A. $1{,}41\ m^{3}$.  
B. $0{,}87\ m^{3}$.  
C. $1{,}73\ m^{3}$.  
D. $1{,}22\ m^{3}$.  

**Đáp án:** D

**Lời giải.** Gọi chiều rộng, chiều dài, chiều cao của bể lần lượt là $x$, $3x$, $h$ (m), $x>0$, $h>0$.

Diện tích kính: $3x^{2}+2(xh+3xh)=3x^{2}+8xh=6\Rightarrow h=\dfrac{6-3x^{2}}{8x}$, điều kiện $0<x<\sqrt{2}$.

Thể tích: $V(x)=3x^{2}h=\dfrac{3x(6-3x^{2})}{8}=\dfrac{18x-9x^{3}}{8}$.

$V'(x)=\dfrac{18-27x^{2}}{8}=0\Leftrightarrow x=\sqrt{\dfrac{2}{3}}$.

$V'$ đổi dấu từ dương sang âm khi qua $x=\sqrt{\dfrac{2}{3}}$ nên $V$ lớn nhất tại đó:
$V_{\max}=\dfrac{3}{8}\sqrt{\dfrac{2}{3}}\left(6-2\right)=\dfrac{\sqrt{6}}{2}\approx 1{,}22\ (m^{3})$.

Chọn D.

**Câu 8** (nbv12-cd07-C008, mức độ TH)  

Một chiếc thuyền máy đua chạy thẳng trên mặt hồ với quãng đường đi được sau $t$ giây (tính từ lúc xuất phát) là $s(t)=-\dfrac{1}{3}t^{3}+6t^{2}$ (mét). Xét trong $10$ giây đầu tiên, vận tốc lớn nhất của thuyền là

A. $20\ (m/s)$.  
B. $144\ (m/s)$.  
C. $24\ (m/s)$.  
D. $36\ (m/s)$.  

**Đáp án:** D

**Lời giải.** Vận tốc: $v(t)=s'(t)=-t^{2}+12t$, $t\in[0;10]$.

$v'(t)=-2t+12=0\Leftrightarrow t=6$.

$v(0)=0$, $v(6)=36$, $v(10)=20$.

Vậy vận tốc lớn nhất là $36\ (m/s)$, đạt tại $t=6$.

Chọn D.

**Câu 9** (nbv12-cd07-C009, mức độ TH)  

Một chất điểm chuyển động trên một đường thẳng đứng, độ cao của nó so với điểm mốc sau $t$ giây được mô tả bởi $s(t)=t^{3}-9t^{2}+24t+1$ (mét), $t\ge 0$. Gia tốc của chất điểm tại thời điểm đầu tiên nó dừng lại (vận tốc bằng $0$) là

A. $6\ m/s^{2}$.  
B. $0\ m/s^{2}$.  
C. $-6\ m/s^{2}$.  
D. $-18\ m/s^{2}$.  

**Đáp án:** C

**Lời giải.** Vận tốc: $v(t)=s'(t)=3t^{2}-18t+24=3(t-2)(t-4)$.

Gia tốc: $a(t)=v'(t)=6t-18$.

$v(t)=0\Leftrightarrow t=2$ hoặc $t=4$; thời điểm đầu tiên chất điểm dừng lại là $t=2$.

Khi đó $a(2)=12-18=-6\ (m/s^{2})$.

Chọn C.

**Câu 10** (nbv12-cd07-C010, mức độ VD)  

Một chiếc hộp đựng bánh bằng thiếc có dạng hình hộp chữ nhật với ba kích thước là $x$, $3-x$ và $6-2x$ (đơn vị: dm), trong đó $x$ là chiều cao của hộp. Người ta xếp giấy lót và bánh xốp vào một phần ba thể tích phía trên của hộp, hai phần ba thể tích còn lại phía dưới xếp đầy bánh quy. Khi chọn $x$ để hộp có thể tích lớn nhất, thể tích phần chứa bánh quy bằng

A. $8\ dm^{3}$.  
B. $\dfrac{16}{3}\ dm^{3}$.  
C. $\dfrac{8}{3}\ dm^{3}$.  
D. $4\ dm^{3}$.  

**Đáp án:** B

**Lời giải.** Điều kiện: $0<x<3$.

Thể tích hộp: $V(x)=x(3-x)(6-2x)=2x(3-x)^{2}=2x^{3}-12x^{2}+18x$.

$V'(x)=6x^{2}-24x+18=6(x-1)(x-3)=0\Leftrightarrow x=1$ hoặc $x=3$ (loại).

$V'(x)>0$ trên $(0;1)$, $V'(x)<0$ trên $(1;3)$ nên $V$ lớn nhất tại $x=1$, $V(1)=2\cdot 1\cdot 4=8\ (dm^{3})$.

Thể tích phần chứa bánh quy: $V_{0}=\dfrac{2}{3}\cdot 8=\dfrac{16}{3}\ (dm^{3})$.

Chọn B.

**Câu 11** (nbv12-cd07-C011, mức độ VD)  

Một khu vườn hình vuông $ABCD$ cạnh $6\ m$ có tâm $O$. Trên mỗi cạnh của khu vườn, người ta làm một luống hoa hình tam giác vuông cân, có cạnh huyền nằm trên cạnh đó, trung điểm cạnh huyền trùng với trung điểm cạnh của khu vườn và đỉnh góc vuông nằm bên trong khu vườn. Bốn đỉnh góc vuông của bốn luống hoa là bốn đỉnh của một hình vuông tâm $O$ dùng để trồng cỏ. Gọi $d$ là khoảng cách từ $O$ đến mỗi đỉnh của bãi cỏ ($0<d<3$). Tổng diện tích của bốn luống hoa và bãi cỏ có giá trị nhỏ nhất bằng

A. $12\ m^{2}$.  
B. $\dfrac{27}{2}\ m^{2}$.  
C. $18\ m^{2}$.  
D. $24\ m^{2}$.  

**Đáp án:** A

**Lời giải.** Chọn hệ trục tọa độ có gốc $O$, các trục song song với các cạnh khu vườn; các cạnh vườn nằm trên các đường thẳng $x=\pm 3$, $y=\pm 3$.

Đỉnh góc vuông của luống hoa trên cạnh $x=3$ là điểm $(d;0)$, nên đường cao kẻ từ đỉnh góc vuông của luống này bằng $3-d$, cạnh huyền bằng $2(3-d)$.

Diện tích mỗi luống hoa: $\dfrac{1}{2}\cdot 2(3-d)\cdot(3-d)=(3-d)^{2}$.

Bãi cỏ là hình vuông có đường chéo $2d$ nên có diện tích $\dfrac{(2d)^{2}}{2}=2d^{2}$.

Tổng diện tích: $S(d)=2d^{2}+4(3-d)^{2}=6d^{2}-24d+36$, $0<d<3$.

$S'(d)=12d-24=0\Leftrightarrow d=2$; $S'$ đổi dấu từ âm sang dương khi qua $d=2$.

Vậy $S_{\min}=S(2)=24-48+36=12\ (m^{2})$.

Chọn A.

**Câu 12** (nbv12-cd07-C012, mức độ VD)  

Từ một tấm kính hình nửa hình tròn có đường kính $AB=4\ dm$, người thợ cắt ra một tấm kính hình thang $ABCD$ có đáy lớn là $AB$, hai đỉnh $C$, $D$ nằm trên nửa đường tròn ($CD\parallel AB$). Diện tích lớn nhất của tấm kính hình thang là

A. $2\sqrt{3}\ dm^{2}$.  
B. $3\sqrt{3}\ dm^{2}$.  
C. $4\ dm^{2}$.  
D. $\dfrac{3\sqrt{3}}{2}\ dm^{2}$.  

**Đáp án:** B

**Lời giải.** Gọi $O$ là tâm nửa đường tròn, bán kính $R=2$. Gọi $h$ là chiều cao của hình thang ($0<h<2$). Khoảng cách từ $O$ đến trung điểm của $CD$ bằng $h$ nên $CD=2\sqrt{4-h^{2}}$.

Diện tích: $S(h)=\dfrac{(4+2\sqrt{4-h^{2}})h}{2}=\left(2+\sqrt{4-h^{2}}\right)h$.

$S'(h)=2+\sqrt{4-h^{2}}-\dfrac{h^{2}}{\sqrt{4-h^{2}}}=\dfrac{2\sqrt{4-h^{2}}+4-2h^{2}}{\sqrt{4-h^{2}}}$.

Đặt $u=\sqrt{4-h^{2}}>0$, $S'(h)=0\Leftrightarrow 2u+2u^{2}-4=0\Leftrightarrow u=1$ (loại $u=-2$) $\Leftrightarrow h=\sqrt{3}$.

$S'(h)>0$ trên $(0;\sqrt{3})$, $S'(h)<0$ trên $(\sqrt{3};2)$ nên $S_{\max}=S(\sqrt{3})=(2+1)\sqrt{3}=3\sqrt{3}\ (dm^{2})$.

Chọn B.

**Câu 13** (nbv12-cd07-C013, mức độ VD)  

Một người nuôi vịt có ba tấm lưới, mỗi tấm dài $10\ m$, muốn quây một khu đất ven ao có dạng hình thang cân $ABCD$ với đáy lớn $CD$ nằm trên bờ ao (bờ ao là đường thẳng, không cần quây), mỗi tấm lưới làm đúng một trong ba cạnh $AB$, $BC$, $AD$. Diện tích lớn nhất của khu đất quây được là

A. $50\sqrt{3}\ m^{2}$.  
B. $75\sqrt{3}\ m^{2}$.  
C. $100\ m^{2}$.  
D. $\dfrac{75\sqrt{3}}{2}\ m^{2}$.  

**Đáp án:** B

**Lời giải.** Gọi $x$ là góc ở đáy lớn $CD$ của hình thang, $0<x<\dfrac{\pi}{2}$. Kẻ đường cao $BH$.

$BH=10\sin x$, $CD=AB+2\cdot 10\cos x=10+20\cos x$.

Diện tích: $S(x)=\dfrac{1}{2}BH\,(AB+CD)=\dfrac{1}{2}\cdot 10\sin x\,(20+20\cos x)=100\sin x+50\sin 2x$.

$S'(x)=100\cos x+100\cos 2x=100(2\cos^{2}x+\cos x-1)=0\Leftrightarrow \cos x=\dfrac{1}{2}$ (loại $\cos x=-1$) $\Leftrightarrow x=\dfrac{\pi}{3}$.

$S'(x)>0$ trên $\left(0;\dfrac{\pi}{3}\right)$, $S'(x)<0$ trên $\left(\dfrac{\pi}{3};\dfrac{\pi}{2}\right)$ nên
$S_{\max}=S\left(\dfrac{\pi}{3}\right)=100\cdot\dfrac{\sqrt{3}}{2}+50\cdot\dfrac{\sqrt{3}}{2}=75\sqrt{3}\ (m^{2})$.

Chọn B.

**Câu 14** (nbv12-cd07-C014, mức độ VD)  

Một tấm nhôm hình chữ nhật $ABCD$ có $AB=36\ cm$, $AD=25\ cm$. Trên cạnh $AB$ lấy hai điểm $E$, $G$ và trên cạnh $DC$ lấy hai điểm $F$, $H$ sao cho $AE=DF=BG=CH=x$ (cm). Người ta gập tấm nhôm theo hai đường $EF$ và $GH$ sao cho cạnh $AD$ trùng với cạnh $BC$, tạo thành mặt xung quanh của một khối lăng trụ đứng tam giác (không có hai đáy) có chiều cao $25\ cm$. Thể tích lớn nhất của khối lăng trụ đó là

A. $450\sqrt{3}\ cm^{3}$.  
B. $300\sqrt{3}\ cm^{3}$.  
C. $1800\sqrt{3}\ cm^{3}$.  
D. $900\sqrt{3}\ cm^{3}$.  

**Đáp án:** D

**Lời giải.** Đáy lăng trụ là tam giác cân có hai cạnh bên bằng $x$ và cạnh đáy $EG=36-2x$. Điều kiện tồn tại tam giác: $2x>36-2x$ và $36-2x>0$, tức $9<x<18$.

Đường cao ứng với cạnh đáy: $\sqrt{x^{2}-(18-x)^{2}}=\sqrt{36x-324}$.

Diện tích đáy: $S(x)=\dfrac{1}{2}(36-2x)\sqrt{36x-324}=(18-x)\sqrt{36x-324}$.

$S'(x)=-\sqrt{36x-324}+\dfrac{18(18-x)}{\sqrt{36x-324}}=\dfrac{-36x+324+324-18x}{\sqrt{36x-324}}=\dfrac{648-54x}{\sqrt{36x-324}}$.

$S'(x)=0\Leftrightarrow x=12$; $S'>0$ trên $(9;12)$, $S'<0$ trên $(12;18)$.

$S_{\max}=S(12)=6\sqrt{108}=36\sqrt{3}\ (cm^{2})$ (đáy là tam giác đều cạnh $12$).

Thể tích lớn nhất: $V=25\cdot 36\sqrt{3}=900\sqrt{3}\ (cm^{3})$.

Chọn D.

**Câu 15** (nbv12-cd07-C015, mức độ TH)  

Một chiếc xe điện chạy thử trên đường thẳng, quãng đường xe đi được sau $t$ giây là $s(t)=9t^{2}-t^{3}$ (mét), với $0\le t\le 6$. Vận tốc của xe đạt giá trị lớn nhất tại thời điểm

A. $t=3$ giây.  
B. $t=6$ giây.  
C. $t=9$ giây.  
D. $t=27$ giây.  

**Đáp án:** A

**Lời giải.** Vận tốc: $v(t)=s'(t)=18t-3t^{2}$, suy ra $v'(t)=18-6t$.

$v'(t)=0\Leftrightarrow t=3$; $v'(t)>0$ khi $t<3$, $v'(t)<0$ khi $t>3$.

Vậy vận tốc lớn nhất bằng $v(3)=27\ (m/s)$, đạt tại $t=3$ giây.

Chọn A.

**Câu 16** (nbv12-cd07-C016, mức độ TH)  

Khi bón $x$ (kg) phân đạm cho mỗi thửa ruộng ngô rộng $1\,000\ m^{2}$ ($0<x<45$), sản lượng ngô của mỗi thửa tăng thêm $N(x)=0{,}02x^{2}(45-x)$ (kg). Để sản lượng tăng thêm nhiều nhất thì lượng phân đạm cần bón cho mỗi thửa là

A. $15\ kg$.  
B. $22{,}5\ kg$.  
C. $45\ kg$.  
D. $30\ kg$.  

**Đáp án:** D

**Lời giải.** $N(x)=0{,}9x^{2}-0{,}02x^{3}$, $N'(x)=1{,}8x-0{,}06x^{2}=0{,}06x(30-x)$.

Trên $(0;45)$: $N'(x)=0\Leftrightarrow x=30$; $N'(x)>0$ trên $(0;30)$ và $N'(x)<0$ trên $(30;45)$.

Do đó $N(x)$ lớn nhất tại $x=30$, khi đó $N(30)=0{,}02\cdot 900\cdot 15=270$ (kg).

Chọn D.

**Câu 17** (nbv12-cd07-C017, mức độ VD)  

Một khối đá có dạng hình nón với bán kính đáy $3\ dm$ và chiều cao $9\ dm$. Người thợ đá muốn đẽo từ khối đá đó một trụ đá hình trụ có trục trùng với trục của hình nón, một đáy nằm trên đáy hình nón và đường tròn đáy còn lại nằm trên mặt xung quanh của hình nón. Thể tích lớn nhất của trụ đá là

A. $4\pi\ dm^{3}$.  
B. $12\pi\ dm^{3}$.  
C. $27\pi\ dm^{3}$.  
D. $36\pi\ dm^{3}$.  

**Đáp án:** B

**Lời giải.** Gọi bán kính đáy và chiều cao của khối trụ lần lượt là $r$ và $h$ ($0<r<3$, $0<h<9$).

Xét thiết diện qua trục, theo định lí Thalès: $\dfrac{r}{3}=\dfrac{9-h}{9}\Rightarrow h=9-3r$.

Thể tích khối trụ: $V(r)=\pi r^{2}(9-3r)=\pi(9r^{2}-3r^{3})$.

$V'(r)=\pi(18r-9r^{2})=9\pi r(2-r)=0\Leftrightarrow r=2$ (vì $r>0$).

$V'>0$ trên $(0;2)$, $V'<0$ trên $(2;3)$ nên $V_{\max}=V(2)=\pi\cdot 4\cdot 3=12\pi\ (dm^{3})$.

Chọn B.

**Câu 18** (nbv12-cd07-C018, mức độ VD)  

Một cửa hàng dùng vừa hết $9\ m^{2}$ kính để làm một tủ kính trưng bày hình hộp chữ nhật kín cả sáu mặt, có chiều dài đáy gấp đôi chiều rộng đáy (bỏ qua độ dày kính). Thể tích lớn nhất của tủ kính xấp xỉ bằng

A. $1{,}50\ m^{3}$.  
B. $1{,}73\ m^{3}$.  
C. $2{,}12\ m^{3}$.  
D. $1{,}22\ m^{3}$.  

**Đáp án:** B

**Lời giải.** Gọi chiều rộng, chiều dài, chiều cao của tủ lần lượt là $x$, $2x$, $h$ (m), $x>0$, $h>0$.

Diện tích toàn phần: $2(2x^{2}+xh+2xh)=4x^{2}+6xh=9\Rightarrow h=\dfrac{9-4x^{2}}{6x}$, điều kiện $0<x<\dfrac{3}{2}$.

Thể tích: $V(x)=2x^{2}h=\dfrac{x(9-4x^{2})}{3}=\dfrac{9x-4x^{3}}{3}$.

$V'(x)=\dfrac{9-12x^{2}}{3}=0\Leftrightarrow x=\dfrac{\sqrt{3}}{2}$; $V'$ đổi dấu từ dương sang âm khi qua điểm này.

$V_{\max}=V\left(\dfrac{\sqrt{3}}{2}\right)=\dfrac{1}{3}\cdot\dfrac{\sqrt{3}}{2}\cdot(9-3)=\sqrt{3}\approx 1{,}73\ (m^{3})$.

Chọn B.

**Câu 19** (nbv12-cd07-C019, mức độ VD)  

Một sợi dây đồng dài $100\ cm$ được cắt thành hai đoạn: một đoạn uốn thành khung hình vuông, đoạn còn lại uốn thành một vòng tròn. Để tổng diện tích của hình vuông và hình tròn nhỏ nhất thì đoạn dây uốn thành vòng tròn phải dài bao nhiêu (làm tròn đến hàng phần trăm)?

A. $56{,}01\ cm$.  
B. $50{,}00\ cm$.  
C. $43{,}99\ cm$.  
D. $38{,}20\ cm$.  

**Đáp án:** C

**Lời giải.** Gọi độ dài đoạn uốn thành vòng tròn là $x$ (cm), $0<x<100$; đoạn còn lại dài $100-x$.

Bán kính hình tròn $R=\dfrac{x}{2\pi}$, diện tích hình tròn $\pi R^{2}=\dfrac{x^{2}}{4\pi}$.

Cạnh hình vuông $\dfrac{100-x}{4}$, diện tích $\dfrac{(100-x)^{2}}{16}$.

Tổng diện tích: $f(x)=\dfrac{x^{2}}{4\pi}+\dfrac{(100-x)^{2}}{16}$.

$f'(x)=\dfrac{x}{2\pi}-\dfrac{100-x}{8}=0\Leftrightarrow 4x=\pi(100-x)\Leftrightarrow x=\dfrac{100\pi}{\pi+4}\approx 43{,}99$.

$f'(x)<0$ khi $x<\dfrac{100\pi}{\pi+4}$ và $f'(x)>0$ khi $x>\dfrac{100\pi}{\pi+4}$ nên tổng diện tích nhỏ nhất khi đoạn uốn vòng tròn dài khoảng $43{,}99\ cm$.

Chọn C.

**Câu 20** (nbv12-cd07-C020, mức độ TH)  

Một bệnh nhân uống thuốc đều đặn mỗi ngày. Sau khi uống liều mới nhất $t$ giờ ($t\ge 0$), nồng độ của hoạt chất trong máu của bệnh nhân được ước tính bởi $C(t)=\dfrac{t+4}{t^{2}+20}$ (mg/l). Nồng độ hoạt chất trong máu bắt đầu giảm kể từ thời điểm nào?

A. Ngay sau khi uống thuốc.  
B. Sau $1$ giờ.  
C. Sau $4$ giờ.  
D. Sau $2$ giờ.  

**Đáp án:** D

**Lời giải.** $C'(t)=\dfrac{(t^{2}+20)-(t+4)\cdot 2t}{(t^{2}+20)^{2}}=\dfrac{-t^{2}-8t+20}{(t^{2}+20)^{2}}=\dfrac{-(t-2)(t+10)}{(t^{2}+20)^{2}}$.

Với $t\ge 0$: $C'(t)>0$ trên $[0;2)$ và $C'(t)<0$ trên $(2;+\infty)$.

Vậy nồng độ tăng trong $2$ giờ đầu và bắt đầu giảm sau $2$ giờ.

Chọn D.

**Câu 21** (nbv12-cd07-C021, mức độ VD)  

Một nhân viên cứu hộ đứng tại điểm $A$ trên một bờ của con kênh thẳng rộng $60\ m$ (hai bờ song song), cần đến điểm $B$ nằm trên bờ đối diện, cách $A$ đúng $300\ m$ theo đường thẳng. Người đó bơi thẳng từ $A$ đến một điểm $M$ trên bờ đối diện rồi chạy dọc bờ từ $M$ đến $B$. Biết tốc độ bơi bằng một nửa tốc độ chạy. Để đến $B$ nhanh nhất, người đó phải bơi một đoạn $AM$ dài bao nhiêu mét?

A. $60$.  
B. $40\sqrt{3}$.  
C. $20\sqrt{3}$.  
D. $60\sqrt{2}$.  

**Đáp án:** B

**Lời giải.** Gọi $H$ là hình chiếu của $A$ lên bờ đối diện, $AH=60$, $HB=\sqrt{300^{2}-60^{2}}=120\sqrt{6}$.

Gọi tốc độ bơi là $v$, tốc độ chạy là $2v$. Đặt $AM=x$ ($60\le x\le 300$), $M$ nằm giữa $H$ và $B$, khi đó $HM=\sqrt{x^{2}-3600}$, $MB=120\sqrt{6}-\sqrt{x^{2}-3600}$.

Thời gian: $T(x)=\dfrac{x}{v}+\dfrac{120\sqrt{6}-\sqrt{x^{2}-3600}}{2v}$.

$T'(x)=\dfrac{1}{v}\left(1-\dfrac{x}{2\sqrt{x^{2}-3600}}\right)=0\Leftrightarrow 2\sqrt{x^{2}-3600}=x\Leftrightarrow 3x^{2}=14400\Leftrightarrow x=40\sqrt{3}$.

$T'(x)<0$ trên $(60;40\sqrt{3})$, $T'(x)>0$ trên $(40\sqrt{3};300)$ nên $T$ nhỏ nhất khi $x=40\sqrt{3}\approx 69{,}3$ (m).

Chọn B.

**Câu 22** (nbv12-cd07-C022, mức độ VD)  

Một công ty cần xây một bể chứa nước hình trụ có thể tích $16\ m^{3}$. Đáy bể làm bằng bê tông với giá $120$ nghìn đồng$/m^{2}$, thành bể làm bằng thép với giá $80$ nghìn đồng$/m^{2}$, nắp bể làm bằng nhựa composite với giá $40$ nghìn đồng$/m^{2}$. Để chi phí nguyên vật liệu thấp nhất thì bán kính đáy của bể bằng

A. $\dfrac{1}{\sqrt[3]{\pi}}\ (m)$.  
B. $\dfrac{2}{\sqrt[3]{\pi}}\ (m)$.  
C. $\sqrt[3]{\dfrac{16}{\pi}}\ (m)$.  
D. $\dfrac{\sqrt[3]{2}}{\sqrt[3]{\pi}}\ (m)$.  

**Đáp án:** B

**Lời giải.** Gọi bán kính đáy là $r$ (m), chiều cao $h$ (m). Từ $\pi r^{2}h=16$ suy ra $h=\dfrac{16}{\pi r^{2}}$.

Diện tích đáy và nắp đều bằng $\pi r^{2}$; diện tích thành bể $2\pi rh=\dfrac{32}{r}$.

Chi phí (nghìn đồng): $f(r)=(120+40)\pi r^{2}+80\cdot\dfrac{32}{r}=160\pi r^{2}+\dfrac{2560}{r}$, $r>0$.

$f'(r)=320\pi r-\dfrac{2560}{r^{2}}=0\Leftrightarrow r^{3}=\dfrac{8}{\pi}\Leftrightarrow r=\dfrac{2}{\sqrt[3]{\pi}}$.

$f'(r)<0$ khi $0<r<\dfrac{2}{\sqrt[3]{\pi}}$, $f'(r)>0$ khi $r>\dfrac{2}{\sqrt[3]{\pi}}$ nên chi phí thấp nhất khi $r=\dfrac{2}{\sqrt[3]{\pi}}$.

Chọn B.

**Câu 23** (nbv12-cd07-C023, mức độ VD)  

Một người thợ dùng một thanh sắt dài $6\ m$ uốn và hàn thành khung của một ô cửa sổ. Ô cửa gồm phần dưới là hình chữ nhật $ABCD$ ($AB$ là cạnh đáy) và phần trên là nửa hình tròn đường kính $CD$. Khung gồm các cạnh $AB$, $BC$, $AD$, thanh ngang $CD$ ngăn giữa hai phần và nửa đường tròn đường kính $CD$. Gọi $r$ (m) là bán kính của nửa đường tròn. Để diện tích của ô cửa (gồm cả hai phần) lớn nhất thì $r$ bằng

A. $\dfrac{6}{8+\pi}$.  
B. $\dfrac{6}{4+\pi}$.  
C. $\dfrac{3}{4+\pi}$.  
D. $\dfrac{12}{8+\pi}$.  

**Đáp án:** A

**Lời giải.** Gọi $h=BC$ (m). Tổng chiều dài khung: $AB+CD+BC+AD+\pi r=2r+2r+2h+\pi r=6\Rightarrow h=\dfrac{6-4r-\pi r}{2}$.

Điều kiện $h>0\Leftrightarrow 0<r<\dfrac{6}{4+\pi}$.

Diện tích ô cửa: $S(r)=2r\cdot h+\dfrac{\pi r^{2}}{2}=r(6-4r-\pi r)+\dfrac{\pi r^{2}}{2}=6r-\left(4+\dfrac{\pi}{2}\right)r^{2}$.

$S'(r)=6-(8+\pi)r=0\Leftrightarrow r=\dfrac{6}{8+\pi}\in\left(0;\dfrac{6}{4+\pi}\right)$.

$S'(r)>0$ khi $r<\dfrac{6}{8+\pi}$ và $S'(r)<0$ khi $r>\dfrac{6}{8+\pi}$ nên $S$ lớn nhất khi $r=\dfrac{6}{8+\pi}$.

Chọn A.

**Câu 24** (nbv12-cd07-C024, mức độ TH)  

Theo dõi một quần thể côn trùng trong phòng thí nghiệm, người ta thấy số cá thể sau $t$ ngày được tính theo công thức $N(t)=500+45t^{2}-t^{3}$ với $0\le t\le 40$. Số cá thể của quần thể đạt lớn nhất sau bao nhiêu ngày?

A. $15$.  
B. $40$.  
C. $45$.  
D. $30$.  

**Đáp án:** D

**Lời giải.** $N'(t)=90t-3t^{2}=3t(30-t)$.

Trên $[0;40]$: $N'(t)=0\Leftrightarrow t=0$ hoặc $t=30$.

$N(0)=500$, $N(30)=500+40500-27000=14000$, $N(40)=500+72000-64000=8500$.

Vậy số cá thể lớn nhất (bằng $14\,000$) sau $30$ ngày.

Chọn D.

**Câu 25** (nbv12-cd07-C025, mức độ TH)  

Một chất điểm chuyển động thẳng, quãng đường chất điểm đi được sau $t$ giây là $s=12t^{2}-t^{3}$ (mét), với $0\le t\le 8$. Vận tốc của chất điểm lớn nhất khi $t$ bằng

A. $4$ giây.  
B. $8$ giây.  
C. $12$ giây.  
D. $48$ giây.  

**Đáp án:** A

**Lời giải.** $v(t)=s'=24t-3t^{2}$, $v'(t)=24-6t=0\Leftrightarrow t=4$.

$v'(t)>0$ khi $t<4$ và $v'(t)<0$ khi $t>4$ nên $v$ đạt giá trị lớn nhất $v(4)=48\ (m/s)$ tại $t=4$ giây.

Chọn A.

**Câu 26** (nbv12-cd07-C026, mức độ VD)  

Một trại cá giống dùng hết $7{,}5\ m^{2}$ kính để làm một bể ươm cá dạng hình hộp chữ nhật, không có nắp, chiều dài đáy bằng hai lần chiều rộng đáy (các mối ghép không đáng kể). Thể tích lớn nhất của bể ươm là bao nhiêu (làm tròn đến hàng phần trăm)?

A. $1{,}40\ m^{3}$.  
B. $2{,}08\ m^{3}$.  
C. $1{,}62\ m^{3}$.  
D. $1{,}86\ m^{3}$.  

**Đáp án:** D

**Lời giải.** Gọi chiều rộng, chiều dài, chiều cao của bể là $x$, $2x$, $h$ (m), $x>0$, $h>0$.

Diện tích kính: $2x^{2}+2(xh+2xh)=2x^{2}+6xh=7{,}5\Rightarrow h=\dfrac{7{,}5-2x^{2}}{6x}$, điều kiện $0<x<\dfrac{\sqrt{15}}{2}$.

Thể tích: $V(x)=2x^{2}h=\dfrac{x(7{,}5-2x^{2})}{3}=2{,}5x-\dfrac{2}{3}x^{3}$.

$V'(x)=2{,}5-2x^{2}=0\Leftrightarrow x=\dfrac{\sqrt{5}}{2}$; $V'$ đổi dấu từ dương sang âm khi qua điểm này.

$V_{\max}=V\left(\dfrac{\sqrt{5}}{2}\right)=\dfrac{\sqrt{5}}{2}\cdot\dfrac{7{,}5-2{,}5}{3}=\dfrac{5\sqrt{5}}{6}\approx 1{,}86\ (m^{3})$.

Chọn D.

**Câu 27** (nbv12-cd07-C027, mức độ VD)  

Một người đang ở trên chiếc xuồng tại điểm $A$, cách bờ hồ (xem là đường thẳng) $3\ km$. Gọi $O$ là điểm trên bờ gần $A$ nhất. Người đó muốn đến điểm $B$ trên bờ, cách $O$ một khoảng $8\ km$, bằng cách chèo xuồng thẳng tới một điểm $M$ nằm giữa $O$ và $B$ rồi đi bộ dọc bờ từ $M$ đến $B$. Biết tốc độ chèo xuồng là $4\ km/h$ và tốc độ đi bộ là $5\ km/h$. Thời gian ngắn nhất để người đó đi từ $A$ đến $B$ là

A. $128$ phút.  
B. $141$ phút.  
C. $120$ phút.  
D. $123$ phút.  

**Đáp án:** D

**Lời giải.** Đặt $OM=x$ ($0\le x\le 8$), khi đó $AM=\sqrt{9+x^{2}}$, $MB=8-x$.

Thời gian (giờ): $T(x)=\dfrac{\sqrt{9+x^{2}}}{4}+\dfrac{8-x}{5}$.

$T'(x)=\dfrac{x}{4\sqrt{9+x^{2}}}-\dfrac{1}{5}=0\Leftrightarrow 5x=4\sqrt{9+x^{2}}\Leftrightarrow 9x^{2}=144\Leftrightarrow x=4$ (vì $x\ge 0$).

$T(0)=\dfrac{3}{4}+\dfrac{8}{5}=2{,}35$; $T(4)=\dfrac{5}{4}+\dfrac{4}{5}=2{,}05$; $T(8)=\dfrac{\sqrt{73}}{4}\approx 2{,}136$.

Vậy thời gian ngắn nhất là $2{,}05$ giờ $=123$ phút.

Chọn D.

**Câu 28** (nbv12-cd07-C028, mức độ VD)  

Một xưởng cơ khí làm một chiếc thùng tôn hình hộp chữ nhật có nắp. Yêu cầu đường chéo của thùng dài đúng $\sqrt{33}\ dm$ và dùng vừa đủ $48\ dm^{2}$ tôn (bỏ qua các mép nối). Thể tích lớn nhất của chiếc thùng có thể làm được là

A. $20\ dm^{3}$.  
B. $16\ dm^{3}$.  
C. $18\ dm^{3}$.  
D. $24\ dm^{3}$.  

**Đáp án:** A

**Lời giải.** Gọi ba kích thước của thùng là $a$, $b$, $c$ (dm), đều dương.

Theo đề: $a^{2}+b^{2}+c^{2}=33$ và $2(ab+bc+ca)=48$.

Suy ra $(a+b+c)^{2}=33+48=81\Rightarrow a+b+c=9$.

Khi đó $a+b=9-c$, $ab=24-c(a+b)=c^{2}-9c+24$.

Để tồn tại $a$, $b$ thì $(a+b)^{2}\ge 4ab\Leftrightarrow (9-c)^{2}\ge 4(c^{2}-9c+24)\Leftrightarrow c^{2}-6c+5\le 0\Leftrightarrow 1\le c\le 5$.

Thể tích: $V(c)=abc=c^{3}-9c^{2}+24c$, $c\in[1;5]$.

$V'(c)=3c^{2}-18c+24=3(c-2)(c-4)=0\Leftrightarrow c=2$ hoặc $c=4$.

$V(1)=16$, $V(2)=20$, $V(4)=16$, $V(5)=20$.

Vậy thể tích lớn nhất bằng $20\ dm^{3}$ (chẳng hạn thùng có kích thước $2\times 2\times 5$).

Chọn A.

**Câu 29** (nbv12-cd07-C029, mức độ VD)  

Một sợi dây thép dài $12\ m$ được chia thành hai phần. Phần thứ nhất uốn thành một tam giác đều, phần thứ hai uốn thành một đường tròn. Để tổng diện tích của tam giác đều và hình tròn là nhỏ nhất thì độ dài phần thứ nhất bằng

A. $\dfrac{36}{9+\pi\sqrt{3}}\ m$.  
B. $\dfrac{12\pi\sqrt{3}}{9+\pi\sqrt{3}}\ m$.  
C. $\dfrac{108}{9+\pi\sqrt{3}}\ m$.  
D. $\dfrac{54}{9+\pi\sqrt{3}}\ m$.  

**Đáp án:** C

**Lời giải.** Gọi độ dài phần thứ nhất là $x$ (m), $0<x<12$.

Tam giác đều có cạnh $\dfrac{x}{3}$, diện tích $\dfrac{\sqrt{3}}{4}\cdot\dfrac{x^{2}}{9}=\dfrac{\sqrt{3}x^{2}}{36}$.

Đường tròn có chu vi $12-x$, bán kính $\dfrac{12-x}{2\pi}$, diện tích $\dfrac{(12-x)^{2}}{4\pi}$.

Tổng diện tích: $f(x)=\dfrac{\sqrt{3}x^{2}}{36}+\dfrac{(12-x)^{2}}{4\pi}$.

$f'(x)=\dfrac{\sqrt{3}x}{18}-\dfrac{12-x}{2\pi}=0\Leftrightarrow \pi\sqrt{3}x=9(12-x)\Leftrightarrow x=\dfrac{108}{9+\pi\sqrt{3}}$.

$f'(x)<0$ khi $x$ nhỏ hơn giá trị này và $f'(x)>0$ khi $x$ lớn hơn giá trị này, nên tổng diện tích nhỏ nhất khi $x=\dfrac{108}{9+\pi\sqrt{3}}$.

Chọn C.

**Câu 30** (nbv12-cd07-C030, mức độ VD)  

Một rạp chiếu phim nhận thấy: với giá vé $60$ nghìn đồng thì mỗi suất chiếu trung bình có $600$ khán giả; cứ tăng giá vé thêm $5$ nghìn đồng thì mỗi suất mất đi $30$ khán giả, và cứ giảm $5$ nghìn đồng thì có thêm $30$ khán giả (sự thay đổi xem là tỉ lệ thuận với mức thay đổi giá). Ngoài tiền vé, trung bình mỗi khán giả còn chi $10$ nghìn đồng cho đồ ăn, nước uống tại rạp. Để tổng số tiền rạp thu được mỗi suất chiếu là lớn nhất thì giá vé nên là

A. $60$ nghìn đồng.  
B. $70$ nghìn đồng.  
C. $75$ nghìn đồng.  
D. $85$ nghìn đồng.  

**Đáp án:** C

**Lời giải.** Gọi giá vé mới là $60+5x$ (nghìn đồng), với $x>-12$ và $x<20$ (để giá vé và số khán giả đều dương).

Số khán giả: $600-30x$.

Tổng tiền thu (nghìn đồng): $f(x)=(60+5x+10)(600-30x)=(70+5x)(600-30x)=-150x^{2}+900x+42000$.

$f'(x)=-300x+900=0\Leftrightarrow x=3$; $f'(x)>0$ khi $x<3$, $f'(x)<0$ khi $x>3$.

Vậy $f$ lớn nhất khi $x=3$, tức giá vé $60+15=75$ nghìn đồng.

Chọn C.

**Câu 31** (nbv12-cd07-C031, mức độ VDC)  

Một hồ nước nhân tạo nằm trong góc vuông tạo bởi hai đường thẳng $d_{1}$, $d_{2}$ vuông góc với nhau tại $O$. Phần sát góc $O$ là đất liền, giới hạn bởi hai đoạn thẳng $OA$, $OB$ và bờ cong $AB$, với $A\in d_{1}$, $B\in d_{2}$, $OA=OB=30\ m$. Giữa hồ có một hòn đảo nhỏ hình tròn tâm $I$, bán kính $10\ m$. Người ta muốn làm một cây cầu thẳng nối bờ cong $AB$ với hòn đảo. Biết:

- bờ $AB$ là một cung parabol có đỉnh $A$, trục đối xứng là đường thẳng $d_{1}$;
- tâm $I$ cách $d_{1}$ một khoảng $50\ m$ và cách $d_{2}$ một khoảng $40\ m$; $I$ nằm cùng phía với cung $AB$ so với mỗi đường thẳng $d_{1}$, $d_{2}$ và nằm ngoài phần đất giới hạn bởi cung $AB$ và hai đoạn thẳng $OA$, $OB$.

Độ dài ngắn nhất $l$ của cây cầu xấp xỉ bằng

A. $l\approx 28{,}0\ m$.  
B. $l\approx 38{,}0\ m$.  
C. $l\approx 18{,}0\ m$.  
D. $l\approx 34{,}7\ m$.  

**Đáp án:** A

**Lời giải.** Chọn hệ trục $Oxy$ với tia $Ox$ chứa $B$ (nằm trên $d_{2}$), tia $Oy$ chứa $A$ (nằm trên $d_{1}$), đơn vị trên trục là $10\ m$. Khi đó $A(0;3)$, $B(3;0)$, $I(5;4)$, bán kính đảo bằng $1$.

Parabol có đỉnh $A$, trục $Oy$: $y=3+kx^{2}$; đi qua $B(3;0)$ nên $k=-\dfrac{1}{3}$. Bờ $AB$: $y=3-\dfrac{x^{2}}{3}$, $x\in[0;3]$.

Cây cầu nối điểm $M$ trên bờ $AB$ với điểm $N$ trên đường tròn đảo. Với mỗi $M$, ta có $MN\ge MI-1$, dấu bằng khi $N$ là giao điểm của đoạn $MI$ với đường tròn. Do đó cần tìm $M$ để $MI$ nhỏ nhất.

Với $M\left(x;3-\dfrac{x^{2}}{3}\right)$: $MI^{2}=g(x)=(x-5)^{2}+\left(\dfrac{x^{2}}{3}+1\right)^{2}$.

$g'(x)=2(x-5)+\dfrac{4x}{3}\left(\dfrac{x^{2}}{3}+1\right)=\dfrac{2(2x^{3}+15x-45)}{9}$.

Hàm $2x^{3}+15x-45$ đồng biến nên $g'(x)=0$ có nghiệm duy nhất $x_{0}\approx 1{,}974\in(0;3)$; $g'$ đổi dấu từ âm sang dương khi qua $x_{0}$.

$MI_{\min}=\sqrt{g(x_{0})}\approx 3{,}800$ (đơn vị), suy ra $l_{\min}\approx 3{,}800-1=2{,}800$ (đơn vị) $\approx 28{,}0\ m$.

Chọn A.

**Câu 32** (nbv12-cd07-C032, mức độ VD)  

Một sợi dây ruy băng dài $30\ m$ được cắt thành hai đoạn để trang trí: đoạn thứ nhất xếp thành viền một tam giác đều, đoạn thứ hai xếp thành viền một hình vuông. Khi tổng diện tích hai hình nhỏ nhất thì cạnh của hình vuông bằng

A. $\dfrac{120\sqrt{3}}{9+4\sqrt{3}}\ m$.  
B. $\dfrac{90}{9+4\sqrt{3}}\ m$.  
C. $\dfrac{30\sqrt{3}}{9+4\sqrt{3}}\ m$.  
D. $\dfrac{270}{9+4\sqrt{3}}\ m$.  

**Đáp án:** C

**Lời giải.** Gọi độ dài đoạn xếp tam giác đều là $x$ (m), $0<x<30$; đoạn xếp hình vuông dài $30-x$.

Tổng diện tích: $f(x)=\dfrac{\sqrt{3}}{4}\left(\dfrac{x}{3}\right)^{2}+\left(\dfrac{30-x}{4}\right)^{2}=\dfrac{\sqrt{3}x^{2}}{36}+\dfrac{(30-x)^{2}}{16}$.

$f'(x)=\dfrac{\sqrt{3}x}{18}-\dfrac{30-x}{8}=0\Leftrightarrow 4\sqrt{3}x=9(30-x)\Leftrightarrow x=\dfrac{270}{9+4\sqrt{3}}$; $f'$ đổi dấu từ âm sang dương khi qua điểm này nên $f$ nhỏ nhất tại đây.

Khi đó đoạn xếp hình vuông dài $30-\dfrac{270}{9+4\sqrt{3}}=\dfrac{120\sqrt{3}}{9+4\sqrt{3}}$, nên cạnh hình vuông bằng $\dfrac{30\sqrt{3}}{9+4\sqrt{3}}\ (m)$.

Chọn C.

**Câu 33** (nbv12-cd07-C033, mức độ VD)  

Một nhà máy điện $A$ nằm trên bờ biển (xem bờ biển là đường thẳng). Cần kéo cáp điện từ $A$ ra một hòn đảo $C$ cách bờ $6\ km$; điểm $B$ trên bờ gần $C$ nhất cách $A$ một khoảng $20\ km$. Cáp được kéo dọc bờ biển từ $A$ đến một điểm $D$ nằm giữa $A$ và $B$ (có thể $D$ trùng $A$ hoặc $B$), rồi kéo ngầm dưới biển thẳng từ $D$ đến $C$. Chi phí lắp đặt cáp trên bờ là $40$ triệu đồng$/km$, dưới biển là $50$ triệu đồng$/km$. Để tổng chi phí nhỏ nhất thì đoạn cáp trên bờ $AD$ phải dài

A. $12\ km$.  
B. $8\ km$.  
C. $20\ km$.  
D. $14\ km$.  

**Đáp án:** A

**Lời giải.** Đặt $AD=x$ (km), $x\in[0;20]$. Khi đó $DB=20-x$, $DC=\sqrt{(20-x)^{2}+36}$.

Chi phí (triệu đồng): $f(x)=40x+50\sqrt{(20-x)^{2}+36}$.

$f'(x)=40-\dfrac{50(20-x)}{\sqrt{(20-x)^{2}+36}}$.

$f'(x)=0\Leftrightarrow 4\sqrt{(20-x)^{2}+36}=5(20-x)$. Đặt $u=20-x\ge 0$: $16(u^{2}+36)=25u^{2}\Leftrightarrow u^{2}=64\Leftrightarrow u=8\Leftrightarrow x=12$.

$f(0)=50\sqrt{436}\approx 1044$, $f(12)=480+50\cdot 10=980$, $f(20)=800+300=1100$.

Vậy chi phí nhỏ nhất là $980$ triệu đồng khi $AD=12\ km$.

Chọn A.

**Câu 34** (nbv12-cd07-C034, mức độ VD)  

Một ao nuôi cá có dạng hình chữ nhật, hai bờ $Ox$ và $Oy$ vuông góc với nhau tại góc ao $O$. Người ta đóng một cọc tre tại điểm $K$ trong ao, cách bờ $Ox$ một khoảng $1\ m$ và cách bờ $Oy$ một khoảng $3\sqrt{3}\ m$. Sau đó đặt một cây sào thẳng tì vào cọc $K$, hai đầu sào chạm vào hai bờ $Ox$ và $Oy$ để quây một góc ao thả rau muống. Chiều dài ngắn nhất của cây sào là (bỏ qua đường kính của sào và cọc)

A. $2\sqrt{7}\ m$.  
B. $4\sqrt{3}\ m$.  
C. $8\ m$.  
D. $6\sqrt{2}\ m$.  

**Đáp án:** C

**Lời giải.** Chọn hệ trục với gốc $O$, hai trục là hai bờ ao. Khi đó $K(3\sqrt{3};1)$.

Gọi hai đầu sào là $P(a;0)\in Ox$, $Q(0;b)\in Oy$ với $a,b>0$. Đường thẳng $PQ$: $\dfrac{x}{a}+\dfrac{y}{b}=1$ đi qua $K$ nên $\dfrac{3\sqrt{3}}{a}+\dfrac{1}{b}=1$, suy ra $a>3\sqrt{3}$ và $b=\dfrac{a}{a-3\sqrt{3}}$.

$PQ^{2}=f(a)=a^{2}+\dfrac{a^{2}}{(a-3\sqrt{3})^{2}}$, $a>3\sqrt{3}$.

$f'(a)=2a-\dfrac{6\sqrt{3}\,a}{(a-3\sqrt{3})^{3}}=2a\left(1-\dfrac{3\sqrt{3}}{(a-3\sqrt{3})^{3}}\right)$.

$f'(a)=0\Leftrightarrow (a-3\sqrt{3})^{3}=3\sqrt{3}\Leftrightarrow a-3\sqrt{3}=\sqrt{3}\Leftrightarrow a=4\sqrt{3}$; $f'$ đổi dấu từ âm sang dương khi qua $a=4\sqrt{3}$.

Khi đó $b=\dfrac{4\sqrt{3}}{\sqrt{3}}=4$ và $PQ_{\min}=\sqrt{48+16}=8\ (m)$.

Chọn C.

**Câu 35** (nbv12-cd07-C035, mức độ VDC)  

Một tiểu thương bán xoài nhận thấy: nếu bán với giá $30$ nghìn đồng$/kg$ thì mỗi tuần có $60$ khách mua, mỗi khách mua trung bình $20\ kg$. Cứ tăng giá thêm $1$ nghìn đồng$/kg$ thì số khách mỗi tuần giảm $2$ người và mỗi khách mua ít đi $1\ kg$; ngược lại, cứ giảm giá $1$ nghìn đồng$/kg$ thì số khách tăng thêm $2$ người và mỗi khách mua nhiều thêm $1\ kg$ (sự thay đổi xem là tỉ lệ thuận với mức thay đổi giá). Biết giá nhập xoài là $15$ nghìn đồng$/kg$. Để lợi nhuận mỗi tuần lớn nhất, người đó nên bán với giá mỗi kilôgam là bao nhiêu (làm tròn đến hàng nghìn đồng)?

A. $28$ nghìn đồng.  
B. $30$ nghìn đồng.  
C. $25$ nghìn đồng.  
D. $32$ nghìn đồng.  

**Đáp án:** A

**Lời giải.** Gọi mức thay đổi giá là $x$ nghìn đồng$/kg$ (tăng nếu $x>0$, giảm nếu $x<0$), giá bán mới là $30+x$, với điều kiện $-15<x<20$ (để có lãi và lượng mua dương).

Số khách: $60-2x$; lượng mua mỗi khách: $20-x$ (kg).

Lợi nhuận mỗi tuần (nghìn đồng): $P(x)=(30+x-15)(60-2x)(20-x)=2(15+x)(30-x)(20-x)=2\left(x^{3}-35x^{2}-150x+9000\right)$.

$P'(x)=2\left(3x^{2}-70x-150\right)=0\Leftrightarrow x=\dfrac{35\pm 5\sqrt{67}}{3}$.

Trên $(-15;20)$ chỉ nhận $x_{0}=\dfrac{35-5\sqrt{67}}{3}\approx -1{,}976$; $P'(x)>0$ trên $(-15;x_{0})$ và $P'(x)<0$ trên $(x_{0};20)$ nên $P$ lớn nhất tại $x_{0}$.

Giá bán khi đó là $30+x_{0}\approx 28{,}02$ nghìn đồng, làm tròn là $28$ nghìn đồng$/kg$.

Chọn A.

**Câu 36** (nbv12-cd07-C036, mức độ VD)  

Một xưởng cơ khí dùng vừa đủ $6\,m^{2}$ tôn để gò một thùng chứa thóc dạng hình hộp chữ nhật không có nắp. Đáy thùng là hình chữ nhật có chiều dài gấp đôi chiều rộng; bỏ qua phần tôn ở các mép nối. Thể tích lớn nhất mà thùng có thể đạt được là bao nhiêu mét khối (làm tròn đến hàng phần trăm)?

A. $1{,}73\,m^{3}$.  
B. $0{,}82\,m^{3}$.  
C. $1{,}33\,m^{3}$.  
D. $2{,}67\,m^{3}$.  

**Đáp án:** C

**Lời giải.** Gọi chiều rộng đáy là $x$ (m), chiều dài đáy là $2x$ (m), chiều cao thùng là $h$ (m), với $x>0,\ h>0$.
Thùng không nắp nên diện tích tôn gồm đáy và bốn mặt bên: $2x^{2}+2\cdot 2x\cdot h+2\cdot x\cdot h=2x^{2}+6xh=6$, suy ra $h=\dfrac{6-2x^{2}}{6x}=\dfrac{3-x^{2}}{3x}$.
Điều kiện $h>0\Leftrightarrow 0<x<\sqrt{3}$.
Thể tích: $V(x)=2x^{2}h=\dfrac{2x\left( 3-x^{2} \right)}{3}=\dfrac{6x-2x^{3}}{3}$ với $0<x<\sqrt{3}$.
$V'(x)=2-2x^{2}$; $V'(x)=0\Leftrightarrow x=1$ (loại nghiệm âm).
$V'(x)>0$ trên $\left( 0;1 \right)$ và $V'(x)<0$ trên $\left( 1;\sqrt{3} \right)$ nên $V$ đạt giá trị lớn nhất tại $x=1$:
$V_{\max }=V(1)=\dfrac{4}{3}\approx 1{,}33\,(m^{3})$.
Chọn C.

**Câu 37** (nbv12-cd07-C037, mức độ VD)  

Cần làm một hộp mica trong suốt dạng hình hộp chữ nhật, không có nắp, để trưng bày mô hình. Đáy hộp là hình chữ nhật có chiều dài bằng $1{,}5$ lần chiều rộng, và tổng diện tích mica dùng cho đáy cùng bốn mặt bên đúng bằng $5\,m^{2}$ (bỏ qua mép dán). Hộp có thể tích lớn nhất xấp xỉ bằng bao nhiêu (làm tròn đến hàng phần trăm)?

A. $1{,}49\,m^{3}$.  
B. $1{,}05\,m^{3}$.  
C. $0{,}70\,m^{3}$.  
D. $2{,}11\,m^{3}$.  

**Đáp án:** B

**Lời giải.** Gọi chiều rộng đáy là $x$ (m), chiều dài là $1{,}5x$ (m), chiều cao là $h$ (m), $x>0,\ h>0$.
Diện tích mica: $1{,}5x^{2}+2\cdot 1{,}5x\cdot h+2\cdot x\cdot h=1{,}5x^{2}+5xh=5\Rightarrow h=\dfrac{5-1{,}5x^{2}}{5x}$, điều kiện $0<x<\sqrt{\dfrac{10}{3}}$.
Thể tích: $V(x)=1{,}5x^{2}h=\dfrac{1{,}5x\left( 5-1{,}5x^{2} \right)}{5}=1{,}5x-0{,}45x^{3}$.
$V'(x)=1{,}5-1{,}35x^{2}$; $V'(x)=0\Leftrightarrow x^{2}=\dfrac{10}{9}\Leftrightarrow x=\dfrac{\sqrt{10}}{3}$ (vì $x>0$).
$V'$ đổi dấu từ dương sang âm khi $x$ đi qua $\dfrac{\sqrt{10}}{3}$ nên đây là điểm $V$ đạt giá trị lớn nhất trên khoảng đang xét.
$V_{\max }=\dfrac{\sqrt{10}}{3}\left( 1{,}5-0{,}45\cdot \dfrac{10}{9} \right)=\dfrac{\sqrt{10}}{3}\cdot 1=\dfrac{\sqrt{10}}{3}\approx 1{,}05\,(m^{3})$.
Chọn B.

**Câu 38** (nbv12-cd07-C038, mức độ VD)  

Người ta uốn một sợi dây đồng dài $180\,\text{cm}$ thành đường viền của một hình phẳng gồm ba phần ghép liền nhau theo thứ tự từ trên xuống: một tam giác cân có hai cạnh bên đều bằng $5x$ và cạnh đáy bằng $8x$; ngay dưới cạnh đáy đó là một hình chữ nhật có cạnh ngang bằng $8x$; dưới cùng là một nửa hình tròn có đường kính là cạnh ngang phía dưới của hình chữ nhật. Dây chỉ uốn theo đường bao ngoài (gồm hai cạnh bên của tam giác, hai cạnh đứng của hình chữ nhật và cung nửa đường tròn), không uốn theo các đoạn ngăn cách bên trong. Với giá trị nào của $x$ thì diện tích hình phẳng đó lớn nhất?

A. $x=\dfrac{45}{7+2\pi }\,\text{cm}$.  
B. $x=\dfrac{90}{5+2\pi }\,\text{cm}$.  
C. $x=\dfrac{180}{7+2\pi }\,\text{cm}$.  
D. $x=\dfrac{90}{7+2\pi }\,\text{cm}$.  

**Đáp án:** D

**Lời giải.** Gọi $y$ (cm) là độ dài cạnh đứng của hình chữ nhật ($x>0,\ y>0$). Nửa đường tròn có bán kính $4x$, độ dài cung là $4\pi x$.
Độ dài dây: $5x+5x+2y+4\pi x=180\Rightarrow 2y=180-10x-4\pi x$, điều kiện $0<x<\dfrac{180}{10+4\pi }=\dfrac{90}{5+2\pi }$.
Tam giác cân có đường cao ứng với đáy là $\sqrt{(5x)^{2}-(4x)^{2}}=3x$ nên diện tích tam giác bằng $\dfrac{1}{2}\cdot 8x\cdot 3x=12x^{2}$.
Diện tích hình chữ nhật: $8x\cdot y=4x\left( 180-10x-4\pi x \right)$. Diện tích nửa hình tròn: $\dfrac{\pi (4x)^{2}}{2}=8\pi x^{2}$.
Tổng diện tích: $S(x)=12x^{2}+720x-40x^{2}-16\pi x^{2}+8\pi x^{2}=720x-\left( 28+8\pi  \right)x^{2}$.
$S'(x)=720-2\left( 28+8\pi  \right)x$; $S'(x)=0\Leftrightarrow x=\dfrac{720}{56+16\pi }=\dfrac{90}{7+2\pi }$, giá trị này thuộc khoảng $\left( 0;\dfrac{90}{5+2\pi } \right)$.
$S$ là hàm bậc hai có hệ số $x^{2}$ âm nên đạt giá trị lớn nhất tại $x=\dfrac{90}{7+2\pi }\approx 6{,}78$ cm.
Chọn D.

**Câu 39** (nbv12-cd07-C039, mức độ VD)  

Một khung cửa thông gió có dạng gồm một hình chữ nhật ở dưới và một tam giác đều ở trên, cạnh dưới của tam giác đều trùng với cạnh trên của hình chữ nhật. Chu vi đường bao ngoài của khung (gồm cạnh đáy và hai cạnh đứng của hình chữ nhật cùng hai cạnh còn lại của tam giác đều) bằng $a$ mét không đổi. Gọi $x$ là chiều rộng của khung (độ dài cạnh đáy hình chữ nhật). Để khung cửa có diện tích lớn nhất thì $x$ bằng

A. $x=\dfrac{2a}{6-\sqrt{3}}$.  
B. $x=\dfrac{a}{6-\sqrt{3}}$.  
C. $x=\dfrac{a}{6+\sqrt{3}}$.  
D. $x=\dfrac{a}{3+\sqrt{3}}$.  

**Đáp án:** B

**Lời giải.** Gọi $h$ (m) là chiều cao phần hình chữ nhật. Tam giác đều có cạnh bằng $x$.
Chu vi đường bao: $x+2h+2x=a\Rightarrow h=\dfrac{a-3x}{2}$, điều kiện $0<x<\dfrac{a}{3}$.
Diện tích khung: $S(x)=x\cdot \dfrac{a-3x}{2}+\dfrac{\sqrt{3}}{4}x^{2}=\dfrac{a}{2}x-\left( \dfrac{3}{2}-\dfrac{\sqrt{3}}{4} \right)x^{2}$.
$S'(x)=\dfrac{a}{2}-\left( 3-\dfrac{\sqrt{3}}{2} \right)x$; $S'(x)=0\Leftrightarrow x=\dfrac{\dfrac{a}{2}}{3-\dfrac{\sqrt{3}}{2}}=\dfrac{a}{6-\sqrt{3}}$.
Vì $6-\sqrt{3}>3$ nên $x=\dfrac{a}{6-\sqrt{3}}\in \left( 0;\dfrac{a}{3} \right)$; $S'$ đổi dấu từ dương sang âm qua điểm này nên $S$ lớn nhất khi $x=\dfrac{a}{6-\sqrt{3}}$.
Chọn B.

**Câu 40** (nbv12-cd07-C040, mức độ VD)  

Chị Hoa có một hồ nuôi cá rô phi rộng $60\,m^{2}$. Vụ trước chị thả với mật độ $20$ con/$m^{2}$ và thu hoạch được $1{,}44$ tấn cá. Theo kinh nghiệm, nếu thả thưa hơn thì mỗi con cá lớn hơn: cứ giảm mật độ thả $1$ con/$m^{2}$ thì mỗi con cá khi thu hoạch nặng thêm $0{,}1$ kg (mức tăng tỉ lệ thuận với mức giảm mật độ). Bỏ qua hao hụt. Để tổng khối lượng cá thu hoạch ở vụ sau là lớn nhất, chị Hoa cần thả bao nhiêu con cá giống?

A. $1200$ con.  
B. $1080$ con.  
C. $960$ con.  
D. $840$ con.  

**Đáp án:** C

**Lời giải.** Vụ trước số cá thả là $20\cdot 60=1200$ con, nên mỗi con nặng trung bình $\dfrac{1440}{1200}=1{,}2$ kg.
Gọi $d$ (con/$m^{2}$) là mật độ thả vụ sau, $0<d\le 20$. Mật độ giảm $20-d$ nên mỗi con nặng $1{,}2+0{,}1\left( 20-d \right)=3{,}2-0{,}1d$ (kg).
Tổng khối lượng thu được: $T(d)=60d\left( 3{,}2-0{,}1d \right)=192d-6d^{2}$ (kg).
$T'(d)=192-12d$; $T'(d)=0\Leftrightarrow d=16$. $T'$ đổi dấu từ dương sang âm qua $d=16$ nên $T$ lớn nhất tại $d=16$, khi đó $T(16)=1536$ kg (lớn hơn $1440$ kg của vụ trước).
Số cá giống cần thả: $16\cdot 60=960$ con.
Chọn C.

**Câu 41** (nbv12-cd07-C041, mức độ TH)  

Một hợp tác xã xây một bể bê tông chứa nước mưa dạng hình hộp chữ nhật, không có nắp, dung tích $18\,m^{3}$. Đáy bể là hình chữ nhật có chiều dài gấp ba lần chiều rộng. Chi phí xây là $600\,000$ đồng cho mỗi mét vuông (áp dụng cho đáy và các mặt bên). Nếu chọn kích thước bể hợp lí thì chi phí xây bể thấp nhất là

A. $28{,}8$ triệu đồng.  
B. $14{,}4$ triệu đồng.  
C. $32{,}4$ triệu đồng.  
D. $21{,}6$ triệu đồng.  

**Đáp án:** D

**Lời giải.** Gọi chiều rộng đáy là $x$ (m), $x>0$; chiều dài là $3x$; chiều cao là $h$.
$V=3x^{2}h=18\Rightarrow h=\dfrac{6}{x^{2}}$.
Diện tích cần xây (đáy và bốn mặt bên): $S(x)=3x^{2}+2\cdot 3x\cdot h+2\cdot x\cdot h=3x^{2}+8x\cdot \dfrac{6}{x^{2}}=3x^{2}+\dfrac{48}{x}$.
$S'(x)=6x-\dfrac{48}{x^{2}}=\dfrac{6\left( x^{3}-8 \right)}{x^{2}}$; $S'(x)=0\Leftrightarrow x=2$.
$S'(x)<0$ trên $(0;2)$, $S'(x)>0$ trên $(2;+\infty )$ nên $\min _{(0;+\infty )}S(x)=S(2)=12+24=36\,(m^{2})$ (khi đó bể rộng $2$ m, dài $6$ m, cao $1{,}5$ m).
Chi phí thấp nhất: $36\cdot 600\,000=21\,600\,000$ đồng $=21{,}6$ triệu đồng.
Chọn D.

**Câu 42** (nbv12-cd07-C042, mức độ VD)  

Một gia đình xây bể chứa nước có nắp, dạng hình hộp chữ nhật với dung tích $1500$ lít. Đáy bể là hình chữ nhật có chiều dài gấp đôi chiều rộng. Đáy được đổ bê tông với giá $300\,000$ đồng/$m^{2}$, bốn mặt bên xây gạch với giá $180\,000$ đồng/$m^{2}$, nắp làm bằng tấm nhựa composite với giá $120\,000$ đồng/$m^{2}$. Chi phí thấp nhất để xây bể là bao nhiêu (làm tròn đến hàng đơn vị)?

A. $1\,549\,470$ đồng.  
B. $1\,549\,475$ đồng.  
C. $1\,549\,474$ đồng.  
D. $1\,549\,000$ đồng.  

**Đáp án:** C

**Lời giải.** Đổi $1500$ lít $=1{,}5\,m^{3}$. Gọi chiều rộng đáy là $x$ (m), $x>0$, chiều dài là $2x$, chiều cao là $h$.
$V=2x^{2}h=1{,}5\Rightarrow h=\dfrac{0{,}75}{x^{2}}$.
Diện tích đáy và nắp đều bằng $2x^{2}$; diện tích bốn mặt bên là $2\cdot 2x\cdot h+2\cdot x\cdot h=6xh=\dfrac{4{,}5}{x}$.
Chi phí (nghìn đồng): $f(x)=300\cdot 2x^{2}+120\cdot 2x^{2}+180\cdot \dfrac{4{,}5}{x}=840x^{2}+\dfrac{810}{x}$, $x>0$.
$f'(x)=1680x-\dfrac{810}{x^{2}}$; $f'(x)=0\Leftrightarrow x^{3}=\dfrac{810}{1680}=\dfrac{27}{56}\Leftrightarrow x_{0}=\dfrac{3}{\sqrt[3]{56}}\approx 0{,}784$.
$f'(x)<0$ trên $(0;x_{0})$, $f'(x)>0$ trên $(x_{0};+\infty )$ nên $f$ đạt giá trị nhỏ nhất tại $x_{0}$.
$f(x_{0})=\dfrac{840x_{0}^{3}+810}{x_{0}}=\dfrac{840\cdot \dfrac{27}{56}+810}{x_{0}}=\dfrac{1215}{x_{0}}=405\sqrt[3]{56}\approx 1549{,}474258$ (nghìn đồng).
Vậy chi phí thấp nhất khoảng $1\,549\,474$ đồng.
Chọn C.

**Câu 43** (nbv12-cd07-C043, mức độ VD)  

Một cơ sở sản xuất cần làm một bồn chứa nước mắm bằng thép không gỉ có dạng hình trụ, có nắp, thể tích $3\,m^{3}$. Giá vật liệu cho mỗi mét vuông đáy là $450$ nghìn đồng, cho mỗi mét vuông nắp là $150$ nghìn đồng và cho mỗi mét vuông mặt xung quanh là $300$ nghìn đồng. Để chi phí vật liệu ít nhất thì bán kính đáy của bồn (đơn vị: mét) bằng

A. $\sqrt[3]{\dfrac{3}{\pi }}$.  
B. $\sqrt[3]{\dfrac{3}{2\pi }}$.  
C. $\sqrt[3]{\dfrac{1}{2\pi }}$.  
D. $\sqrt[3]{\dfrac{3}{4\pi }}$.  

**Đáp án:** B

**Lời giải.** Gọi $R$ và $h$ (m) lần lượt là bán kính đáy và chiều cao của bồn. Ta có $\pi R^{2}h=3\Rightarrow h=\dfrac{3}{\pi R^{2}}$.
Diện tích đáy và diện tích nắp đều bằng $\pi R^{2}$; diện tích xung quanh là $2\pi Rh=\dfrac{6}{R}$.
Chi phí (nghìn đồng): $f(R)=450\pi R^{2}+150\pi R^{2}+300\cdot \dfrac{6}{R}=600\pi R^{2}+\dfrac{1800}{R}$, $R>0$.
$f'(R)=1200\pi R-\dfrac{1800}{R^{2}}=\dfrac{1200\pi R^{3}-1800}{R^{2}}$; $f'(R)=0\Leftrightarrow R^{3}=\dfrac{3}{2\pi }\Leftrightarrow R=\sqrt[3]{\dfrac{3}{2\pi }}$.
$f'$ đổi dấu từ âm sang dương khi $R$ đi qua giá trị này nên chi phí nhỏ nhất khi $R=\sqrt[3]{\dfrac{3}{2\pi }}\approx 0{,}78$ m.
Chọn B.

## PHẦN II. TRẮC NGHIỆM ĐÚNG SAI

**Câu 1** (nbv12-cd07-D001, mức độ TH)  

Theo một mô hình dự báo, dân số của một khu đô thị mới sau $t$ năm tính từ đầu năm 2000 là $P(t)=\dfrac{30t+12}{t+6}$ (nghìn người), $t\ge 0$. Đạo hàm $P'(t)$ được hiểu là tốc độ tăng dân số của khu đô thị (nghìn người/năm). Xét tính đúng sai của các khẳng định sau.

a) Theo mô hình, vào đầu năm 2010 dân số của khu đô thị là $19{,}5$ nghìn người.  
b) Theo mô hình, vào đầu năm 2024 dân số của khu đô thị là $25$ nghìn người.  
c) Theo mô hình, có thời điểm dân số của khu đô thị vượt quá $30$ nghìn người.  
d) Tốc độ tăng dân số của khu đô thị bằng $0{,}42$ nghìn người/năm vào thời điểm đầu năm 2014.  

**Đáp án:** a) Đ, b) S, c) S, d) Đ

**Lời giải.** a) Đầu năm 2010 ứng với $t=10$: $P(10)=\dfrac{312}{16}=19{,}5$ (nghìn người). Khẳng định đúng.
b) Đầu năm 2024 ứng với $t=24$: $P(24)=\dfrac{732}{30}=24{,}4$ (nghìn người), khác $25$. Khẳng định sai.
c) $P'(t)=\dfrac{30\cdot 6-12\cdot 1}{(t+6)^{2}}=\dfrac{168}{(t+6)^{2}}>0$ nên $P$ đồng biến trên $[0;+\infty )$; mặt khác $30-P(t)=\dfrac{168}{t+6}>0$ với mọi $t\ge 0$ (và $\lim\limits_{t\to +\infty }P(t)=30$). Vậy dân số luôn nhỏ hơn $30$ nghìn người. Khẳng định sai.
d) $P'(t)=0{,}42\Leftrightarrow (t+6)^{2}=\dfrac{168}{0{,}42}=400\Leftrightarrow t+6=20\Leftrightarrow t=14$ (vì $t\ge 0$), tức là đầu năm 2014. Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Sai, d) Đúng.

**Câu 2** (nbv12-cd07-D002, mức độ TH)  

Diện tích rừng trồng của một tỉnh sau $t$ năm kể từ năm 2020 được ước tính bởi $S(t)=50e^{0{,}03t}$ (nghìn héc-ta), với $0\le t\le 30$. Đạo hàm $S'(t)$ biểu thị tốc độ tăng diện tích rừng trồng (nghìn héc-ta/năm). Xét tính đúng sai của các khẳng định sau (các kết quả làm tròn đến hàng phần trăm).

a) Diện tích rừng trồng của tỉnh vào năm 2025 khoảng $58{,}09$ nghìn héc-ta.  
b) Diện tích rừng trồng của tỉnh vào năm 2030 khoảng $69{,}49$ nghìn héc-ta.  
c) Hàm số $S(t)$ đồng biến trên đoạn $[0;30]$.  
d) Vào thời điểm $t=10$, tốc độ tăng diện tích rừng trồng lớn hơn $2$ nghìn héc-ta/năm.  

**Đáp án:** a) Đ, b) S, c) Đ, d) Đ

**Lời giải.** a) Năm 2025 ứng với $t=5$: $S(5)=50e^{0{,}15}\approx 58{,}09$ (nghìn héc-ta). Khẳng định đúng.
b) Năm 2030 ứng với $t=10$: $S(10)=50e^{0{,}3}\approx 67{,}49$ (nghìn héc-ta), không phải $69{,}49$. Khẳng định sai.
c) $S'(t)=50\cdot 0{,}03e^{0{,}03t}=1{,}5e^{0{,}03t}>0$ với mọi $t\in [0;30]$ nên $S(t)$ đồng biến trên đoạn $[0;30]$. Khẳng định đúng.
d) $S'(10)=1{,}5e^{0{,}3}\approx 2{,}02>2$. Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng.

**Câu 3** (nbv12-cd07-D003, mức độ TH)  

Sau khi lượng thức ăn thừa bị phân huỷ trong một ao nuôi tôm, nồng độ oxygen hoà tan trong nước ao sau $t$ giờ được mô tả xấp xỉ bởi hàm số $C(t)=6-\dfrac{8t}{t^{2}+4}$ (mg/l), với $t\ge 0$. Xét tính đúng sai của các khẳng định sau.

a) Tại thời điểm $t=1$ giờ, nồng độ oxygen trong ao là $4{,}4$ mg/l.  
b) Nồng độ oxygen trong ao không bao giờ vượt quá $6$ mg/l.  
c) Nồng độ oxygen trong ao giảm liên tục trong khoảng thời gian từ $t=0$ đến $t=4$ giờ.  
d) Nồng độ oxygen thấp nhất trong ao là $4$ mg/l.  

**Đáp án:** a) Đ, b) Đ, c) S, d) Đ

**Lời giải.** Xét $C(t)=6-\dfrac{8t}{t^{2}+4}$ trên $[0;+\infty )$.
$C'(t)=-\dfrac{8\left( t^{2}+4 \right)-8t\cdot 2t}{\left( t^{2}+4 \right)^{2}}=\dfrac{8\left( t^{2}-4 \right)}{\left( t^{2}+4 \right)^{2}}$; $C'(t)=0\Leftrightarrow t=2$ (loại $t=-2$).
Bảng biến thiên:

| $t$ | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $C'(t)$ | | $-$ | $0$ | $+$ | |
| $C(t)$ | $6$ | $\searrow$ | $4$ | $\nearrow$ | $6$ |

(Ở cột $+\infty$, $6$ là giới hạn của $C(t)$ khi $t\to +\infty$.)
a) $C(1)=6-\dfrac{8}{5}=4{,}4$ mg/l. Khẳng định đúng.
b) Với $t\ge 0$ thì $\dfrac{8t}{t^{2}+4}\ge 0$ nên $C(t)\le 6$, dấu bằng khi $t=0$. Khẳng định đúng.
c) Nồng độ chỉ giảm trên $(0;2)$, còn trên $(2;4)$ thì $C'(t)>0$ nên nồng độ tăng. Khẳng định sai.
d) Từ bảng biến thiên, $\min _{[0;+\infty )}C(t)=C(2)=6-\dfrac{16}{8}=4$ mg/l. Khẳng định đúng.
Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng.

**Câu 4** (nbv12-cd07-D004, mức độ TH)  

Một vật chuyển động trên trục $Ox$ với toạ độ tại thời điểm $t$ (giây) là $x(t)=t^{3}-9t^{2}+15t$ (mét), $t\ge 0$. Vận tốc của vật là $v(t)=x'(t)$ và gia tốc của vật là $a(t)=v'(t)$. Xét tính đúng sai của các khẳng định sau.

a) $v(t)=3t^{2}-18t+15$.  
b) $a(t)=6t-9$.  
c) Trong khoảng thời gian từ $t=0$ đến $t=3$, vận tốc của vật giảm.  
d) Vận tốc của vật đạt giá trị nhỏ nhất bằng $-12$ m/s tại thời điểm $t=3$.  

**Đáp án:** a) Đ, b) S, c) Đ, d) Đ

**Lời giải.** a) $v(t)=x'(t)=3t^{2}-18t+15$. Khẳng định đúng.
b) $a(t)=v'(t)=6t-18$, không phải $6t-9$. Khẳng định sai.
c) $v'(t)=a(t)=6t-18<0\Leftrightarrow 0\le t<3$ nên vận tốc giảm trên $(0;3)$ và tăng trên $(3;+\infty )$. Khẳng định đúng.
d) Từ câu c), trên $[0;+\infty )$ hàm $v(t)$ đạt giá trị nhỏ nhất tại $t=3$: $v(3)=27-54+15=-12$ (m/s). Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng.

**Câu 5** (nbv12-cd07-D005, mức độ VD)  

Một chiếc máy bay mô hình chuyển động trên một đường thẳng đứng, chọn chiều dương hướng lên. Độ cao của máy bay so với mốc (đơn vị: mét) tại thời điểm $t$ (giây) là $s(t)=t^{3}-27t+10$, $t\ge 0$. Xét tính đúng sai của các khẳng định sau.

a) Vận tốc của máy bay là $v(t)=3t^{2}-27$ (m/s), $t\ge 0$.  
b) Máy bay chuyển động lên trên trong khoảng thời gian $0<t<3$.  
c) Quãng đường máy bay đi được trong khoảng thời gian $0\le t\le 4$ là $44$ m.  
d) Gia tốc của máy bay tại thời điểm $t=2$ là $12$ m/s$^{2}$.  

**Đáp án:** a) Đ, b) S, c) S, d) Đ

**Lời giải.** a) $v(t)=s'(t)=3t^{2}-27$. Khẳng định đúng.
b) $v(t)<0\Leftrightarrow t^{2}<9\Leftrightarrow 0\le t<3$ nên trong khoảng $0<t<3$ máy bay chuyển động xuống dưới (theo chiều âm); máy bay chỉ đi lên khi $t>3$. Khẳng định sai.
c) Máy bay đổi chiều tại $t=3$. Ta có $s(0)=10$, $s(3)=27-81+10=-44$, $s(4)=64-108+10=-34$.
Quãng đường đi được: $\left| s(3)-s(0) \right|+\left| s(4)-s(3) \right|=54+10=64$ (m). Số $44$ m chỉ là độ dời $\left| s(4)-s(0) \right|$. Khẳng định sai.
d) $a(t)=v'(t)=6t$ nên $a(2)=12$ m/s$^{2}$. Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Sai, d) Đúng.

**Câu 6** (nbv12-cd07-D006, mức độ VD)  

Một cửa hàng xe đạp điện mỗi tháng bán trung bình $400$ chiếc với giá $5$ triệu đồng một chiếc. Khảo sát cho thấy: cứ hạ giá bán mỗi chiếc $200$ nghìn đồng thì mỗi tháng bán thêm được khoảng $40$ chiếc. Gọi $x$ là số xe bán được mỗi tháng và $p$ (triệu đồng) là giá bán mỗi chiếc; giả sử $p$ là hàm số bậc nhất của $x$. Xét tính đúng sai của các khẳng định sau.

a) Hàm cầu là $p(x)=-\dfrac{1}{200}x+7$.  
b) Để doanh thu mỗi tháng lớn nhất, cửa hàng cần hạ giá mỗi chiếc $1{,}5$ triệu đồng.  
c) Nếu chi phí mỗi tháng là $C(x)=600+x$ (triệu đồng) thì cửa hàng cần bán $650$ chiếc mỗi tháng để lợi nhuận cao nhất.  
d) Với hàm chi phí $C(x)=600+x$ (triệu đồng) như ở câu c), lợi nhuận lớn nhất mỗi tháng của cửa hàng là $1500$ triệu đồng.  

**Đáp án:** a) Đ, b) Đ, c) S, d) S

**Lời giải.** a) Đường thẳng $p=ax+b$ đi qua hai điểm $(400;5)$ và $(440;4{,}8)$: $\left\{ \begin{matrix}400a+b=5 \\ 440a+b=4{,}8\end{matrix} \right.\Leftrightarrow a=-\dfrac{1}{200},\ b=7$. Vậy $p(x)=-\dfrac{1}{200}x+7$. Khẳng định đúng.
b) Doanh thu $R(x)=x\cdot p(x)=7x-\dfrac{x^{2}}{200}$; $R'(x)=7-\dfrac{x}{100}=0\Leftrightarrow x=700$; $R'$ đổi dấu từ dương sang âm nên $R$ lớn nhất tại $x=700$. Khi đó $p=7-3{,}5=3{,}5$ triệu đồng, tức là hạ giá $5-3{,}5=1{,}5$ triệu đồng. Khẳng định đúng.
c) Lợi nhuận $L(x)=R(x)-C(x)=7x-\dfrac{x^{2}}{200}-600-x=-\dfrac{x^{2}}{200}+6x-600$.
$L'(x)=-\dfrac{x}{100}+6=0\Leftrightarrow x=600$, $L'$ đổi dấu từ dương sang âm nên $L$ lớn nhất khi bán $600$ chiếc, không phải $650$. Khẳng định sai.
d) $L_{\max }=L(600)=-1800+3600-600=1200$ (triệu đồng), không phải $1500$. Khẳng định sai.
Đáp án: a) Đúng, b) Đúng, c) Sai, d) Sai.

**Câu 7** (nbv12-cd07-D007, mức độ TH)  

Một cơ sở chế biến trà mỗi ngày sản xuất được $x$ kg trà khô, với $1\le x\le 20$. Tổng chi phí sản xuất $x$ kg trà (đơn vị: nghìn đồng) là $C(x)=x^{3}-3x^{2}+40x+600$. Cơ sở bán hết sản phẩm mỗi ngày với giá $400$ nghìn đồng/kg. Gọi $T(x)$ là số tiền bán được và $L(x)$ là lợi nhuận thu được khi bán $x$ kg trà. Xét tính đúng sai của các khẳng định sau.

a) $T(x)=400x$ (nghìn đồng).  
b) $L(x)=-x^{3}+3x^{2}+440x-600$ (nghìn đồng).  
c) Mỗi ngày cơ sở cần sản xuất và bán $12$ kg trà để thu được lợi nhuận lớn nhất.  
d) Lợi nhuận lớn nhất mỗi ngày của cơ sở lớn hơn $2{,}4$ triệu đồng.  

**Đáp án:** a) Đ, b) S, c) Đ, d) Đ

**Lời giải.** a) Số tiền bán được: $T(x)=400x$ (nghìn đồng). Khẳng định đúng.
b) $L(x)=T(x)-C(x)=400x-x^{3}+3x^{2}-40x-600=-x^{3}+3x^{2}+360x-600$ (nghìn đồng). Khẳng định sai.
c) Xét $L(x)$ trên $[1;20]$: $L'(x)=-3x^{2}+6x+360=-3(x-12)(x+10)$; $L'(x)=0\Leftrightarrow x=12$ (loại $x=-10$).
$L'(x)>0$ trên $(1;12)$, $L'(x)<0$ trên $(12;20)$ nên $L$ đạt giá trị lớn nhất trên $[1;20]$ tại $x=12$. Khẳng định đúng.
d) $L(12)=-1728+432+4320-600=2424$ (nghìn đồng) $=2{,}424$ triệu đồng $>2{,}4$ triệu đồng (so sánh thêm $L(1)=-238$, $L(20)=-200$). Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng.

**Câu 8** (nbv12-cd07-D008, mức độ VD)  

Một doanh nghiệp độc quyền sản xuất một loại đèn học để bàn có hàm cầu $p=306-1{,}5Q$, trong đó $Q$ là số sản phẩm bán ra và $p$ là giá bán mỗi sản phẩm. Chi phí trung bình cho mỗi sản phẩm là $\overline{C}(Q)=0{,}5Q+6+\dfrac{500}{Q}$. Các đại lượng $p$ và $\overline{C}$ tính bằng nghìn đồng trên mỗi sản phẩm. Xét tính đúng sai của các khẳng định sau.

a) Doanh nghiệp đạt lợi nhuận lớn nhất khi bán ra $75$ sản phẩm.  
b) Giá bán mỗi sản phẩm để lợi nhuận lớn nhất là $193{,}5$ nghìn đồng.  
c) Lợi nhuận lớn nhất của doanh nghiệp là $11\,250$ nghìn đồng.  
d) Nếu Nhà nước thu thuế $20$ nghìn đồng trên mỗi sản phẩm bán ra thì giá bán mỗi sản phẩm để doanh nghiệp đạt lợi nhuận lớn nhất là $201$ nghìn đồng.  

**Đáp án:** a) Đ, b) Đ, c) S, d) Đ

**Lời giải.** Doanh thu: $R=pQ=306Q-1{,}5Q^{2}$. Tổng chi phí: $C=Q\cdot \overline{C}=0{,}5Q^{2}+6Q+500$.
Lợi nhuận: $\Pi (Q)=R-C=300Q-2Q^{2}-500$.
a) $\Pi '(Q)=300-4Q=0\Leftrightarrow Q=75$; $\Pi ''(Q)=-4<0$ nên $\Pi$ đạt cực đại, cũng là giá trị lớn nhất, tại $Q=75$. Khẳng định đúng.
b) Giá bán: $p=306-1{,}5\cdot 75=193{,}5$ (nghìn đồng). Khẳng định đúng.
c) $\Pi (75)=22\,500-11\,250-500=10\,750$ (nghìn đồng), không phải $11\,250$. Khẳng định sai.
d) Khi có thuế $20$ nghìn đồng/sản phẩm, lợi nhuận mới là $\Pi _{1}(Q)=300Q-2Q^{2}-500-20Q=280Q-2Q^{2}-500$.
$\Pi _{1}'(Q)=280-4Q=0\Leftrightarrow Q=70$, $\Pi _{1}''(Q)=-4<0$. Giá bán: $p=306-1{,}5\cdot 70=201$ (nghìn đồng). Khẳng định đúng.
Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng.

**Câu 9** (nbv12-cd07-D009, mức độ VD)  

Một sợi dây đồng dài $60$ cm được cắt thành hai đoạn. Đoạn thứ nhất dài $x$ (cm) được uốn thành một đường tròn, đoạn còn lại được uốn thành một tam giác đều, với $0<x<60$. Xét tính đúng sai của các khẳng định sau.

a) Bán kính của đường tròn là $r=\dfrac{x}{\pi }$.  
b) Diện tích của tam giác đều là $\dfrac{\sqrt{3}}{36}\left( 60-x \right)^{2}$.  
c) Tổng diện tích của hình tròn và tam giác đều là $S(x)=\dfrac{x^{2}}{4\pi }+\dfrac{\sqrt{3}\left( 60-x \right)^{2}}{36}$.  
d) Tổng diện tích hai hình nhỏ nhất khi $x\approx 22{,}6$ cm (làm tròn đến hàng phần mười).  

**Đáp án:** a) S, b) Đ, c) Đ, d) Đ

**Lời giải.** a) Chu vi đường tròn bằng $x$ nên $2\pi r=x\Rightarrow r=\dfrac{x}{2\pi }$. Khẳng định sai.
b) Tam giác đều có cạnh $\dfrac{60-x}{3}$ nên diện tích là $\dfrac{\sqrt{3}}{4}\cdot \dfrac{(60-x)^{2}}{9}=\dfrac{\sqrt{3}}{36}(60-x)^{2}$. Khẳng định đúng.
c) Diện tích hình tròn: $\pi r^{2}=\dfrac{x^{2}}{4\pi }$. Do đó $S(x)=\dfrac{x^{2}}{4\pi }+\dfrac{\sqrt{3}(60-x)^{2}}{36}$. Khẳng định đúng.
d) $S'(x)=\dfrac{x}{2\pi }-\dfrac{\sqrt{3}(60-x)}{18}$; $S'(x)=0\Leftrightarrow 18x=2\sqrt{3}\pi (60-x)\Leftrightarrow x=\dfrac{60\sqrt{3}\pi }{9+\sqrt{3}\pi }\approx 22{,}61$.
$S$ là hàm bậc hai với hệ số của $x^{2}$ dương nên $S'$ đổi dấu từ âm sang dương tại điểm này; vậy $S$ nhỏ nhất khi $x\approx 22{,}6$ cm. Khẳng định đúng.
Đáp án: a) Sai, b) Đúng, c) Đúng, d) Đúng.

**Câu 10** (nbv12-cd07-D010, mức độ VD)  

Một người đang ở điểm $A$ trên bờ một khúc sông thẳng rộng $2$ km và muốn đến điểm $B$ ở bờ đối diện nhanh nhất có thể. Gọi $C$ là điểm ở bờ đối diện sao cho $AC$ vuông góc với hai bờ sông, $C$ cách $B$ một khoảng $CB=6$ km (dọc theo bờ). Người đó chèo xuồng thẳng từ $A$ đến một điểm $D$ nằm trên đoạn $CB$, rồi đạp xe dọc bờ từ $D$ đến $B$. Biết tốc độ chèo xuồng là $4$ km/h, tốc độ đạp xe là $10$ km/h và bỏ qua ảnh hưởng của dòng nước. Đặt $CD=x$ (km), $0\le x\le 6$. Xét tính đúng sai của các khẳng định sau.

a) Quãng đường đạp xe là $DB=6-x$ (km).  
b) Thời gian chèo xuồng từ $A$ đến $D$ là $\dfrac{\sqrt{x^{2}+4}}{2}$ (giờ).  
c) Tổng thời gian đi từ $A$ đến $B$ là $T(x)=\dfrac{\sqrt{x^{2}+4}}{4}+\dfrac{6-x}{10}$ (giờ).  
d) Thời gian ngắn nhất để người đó đi từ $A$ đến $B$ ít hơn $1$ giờ $4$ phút.  

**Đáp án:** a) Đ, b) S, c) Đ, d) Đ

**Lời giải.** a) $D$ nằm trên đoạn $CB$ nên $DB=CB-CD=6-x$ (km). Khẳng định đúng.
b) Tam giác $ACD$ vuông tại $C$ nên $AD=\sqrt{AC^{2}+CD^{2}}=\sqrt{x^{2}+4}$; thời gian chèo là $\dfrac{\sqrt{x^{2}+4}}{4}$ (giờ). Khẳng định sai.
c) Thời gian đạp xe là $\dfrac{6-x}{10}$ nên $T(x)=\dfrac{\sqrt{x^{2}+4}}{4}+\dfrac{6-x}{10}$. Khẳng định đúng.
d) $T'(x)=\dfrac{x}{4\sqrt{x^{2}+4}}-\dfrac{1}{10}$; $T'(x)=0\Leftrightarrow 10x=4\sqrt{x^{2}+4}\Leftrightarrow 84x^{2}=64\Leftrightarrow x=\dfrac{4}{\sqrt{21}}$ (vì $x\ge 0$).
$T'(x)<0$ trên $\left( 0;\dfrac{4}{\sqrt{21}} \right)$ và $T'(x)>0$ trên $\left( \dfrac{4}{\sqrt{21}};6 \right)$, nên $\min _{[0;6]}T=T\left( \dfrac{4}{\sqrt{21}} \right)=\dfrac{3}{5}+\dfrac{\sqrt{21}}{10}\approx 1{,}0583$ giờ $\approx 63{,}5$ phút (so sánh: $T(0)=1{,}1$ giờ, $T(6)\approx 1{,}58$ giờ).
Vì $63{,}5$ phút $<64$ phút $=1$ giờ $4$ phút nên khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng.

**Câu 11** (nbv12-cd07-D011, mức độ VD)  

Một tấm giấy cứng hình vuông $ABCD$ cạnh $40$ cm có tâm $O$. Trên tấm giấy, vẽ một hình vuông $MNPQ$ cạnh $x$ (cm) cũng có tâm $O$, các đỉnh $M,N,P,Q$ lần lượt nằm trên các đoạn thẳng nối $O$ với trung điểm của $AB,BC,CD,DA$ (như vậy mỗi cạnh của $MNPQ$ vuông góc với một đường chéo của $ABCD$). Cắt bỏ bốn tam giác cân $AMB$, $BNC$, $CPD$, $DQA$; phần còn lại gồm hình vuông $MNPQ$ và bốn tam giác cân $AQM$, $BMN$, $CNP$, $DPQ$. Gấp bốn tam giác này lên sao cho các đỉnh $A,B,C,D$ chụm lại thành một điểm, ta được một hình chóp tứ giác đều có đáy là $MNPQ$. Xét tính đúng sai của các khẳng định sau.

a) Chiều cao của hình chóp là $h=\sqrt{800-20\sqrt{2}x}$ (cm).  
b) Điều kiện của $x$ là $0<x<20\sqrt{2}$.  
c) Thể tích khối chóp lớn nhất khi $x=16\sqrt{2}$ cm.  
d) Thể tích lớn nhất của khối chóp lớn hơn $2{,}2$ lít.  

**Đáp án:** a) Đ, b) Đ, c) Đ, d) S

**Lời giải.** Gọi $I$ là trung điểm của $QM$; $I$ nằm trên đường chéo $AO$ và $OI=\dfrac{x}{2}$, $AO=\dfrac{40\sqrt{2}}{2}=20\sqrt{2}$.
Khi gấp lên, $AI$ trở thành trung đoạn của hình chóp: $AI=AO-OI=20\sqrt{2}-\dfrac{x}{2}$; khoảng cách từ tâm đáy đến cạnh đáy là $\dfrac{x}{2}$.
a) $h=\sqrt{AI^{2}-\left( \dfrac{x}{2} \right)^{2}}=\sqrt{\left( 20\sqrt{2}-\dfrac{x}{2} \right)^{2}-\dfrac{x^{2}}{4}}=\sqrt{800-20\sqrt{2}x}$. Khẳng định đúng.
b) Cần $x>0$ và $800-20\sqrt{2}x>0\Leftrightarrow x<20\sqrt{2}$. Khẳng định đúng.
c) $V=\dfrac{1}{3}x^{2}\sqrt{800-20\sqrt{2}x}=\dfrac{1}{3}\sqrt{800x^{4}-20\sqrt{2}x^{5}}$. Xét $g(x)=800x^{4}-20\sqrt{2}x^{5}$ trên $\left( 0;20\sqrt{2} \right)$:
$g'(x)=3200x^{3}-100\sqrt{2}x^{4}=100x^{3}\left( 32-\sqrt{2}x \right)$; $g'(x)=0\Leftrightarrow x=\dfrac{32}{\sqrt{2}}=16\sqrt{2}$.
$g'$ đổi dấu từ dương sang âm qua $x=16\sqrt{2}$ nên $V$ lớn nhất khi $x=16\sqrt{2}$ cm. Khẳng định đúng.
d) $V_{\max }=\dfrac{1}{3}\cdot 512\cdot \sqrt{800-640}=\dfrac{512\sqrt{160}}{3}=\dfrac{2048\sqrt{10}}{3}\approx 2158{,}8\,cm^{3}\approx 2{,}16$ lít $<2{,}2$ lít. Khẳng định sai.
Đáp án: a) Đúng, b) Đúng, c) Đúng, d) Sai.

**Câu 12** (nbv12-cd07-D012, mức độ VD)  

Một trạm quan trắc đặt trên một hòn đảo nhỏ tại điểm $A$, cách bờ biển (coi là đường thẳng) một khoảng $AB=3$ km, với $B$ là hình chiếu vuông góc của $A$ lên bờ. Chợ $C$ nằm trên bờ, cách $B$ một khoảng $BC=10$ km. Nhân viên trạm chèo thuyền từ $A$ đến điểm $M$ trên đoạn $BC$ với vận tốc $3$ km/h, rồi đi bộ dọc bờ từ $M$ đến $C$ với vận tốc $5$ km/h. Đặt $BM=x$ (km), $0\le x\le 10$. Xét tính đúng sai của các khẳng định sau.

a) Thời gian chèo thuyền từ $A$ đến $M$ là $\dfrac{\sqrt{9+x^{2}}}{3}$ (giờ).  
b) Tổng thời gian đi từ $A$ đến $C$ là $\dfrac{\sqrt{9+x^{2}}}{5}+\dfrac{10-x}{3}$ (giờ).  
c) Thời gian ngắn nhất để đi từ $A$ đến $C$ là $2$ giờ $48$ phút.  
d) Để có mặt ở chợ $C$ lúc $8$ giờ sáng, người đó phải xuất phát từ $A$ muộn nhất lúc $5$ giờ $22$ phút.  

**Đáp án:** a) Đ, b) S, c) Đ, d) S

**Lời giải.** a) $AM=\sqrt{AB^{2}+BM^{2}}=\sqrt{9+x^{2}}$, chèo với vận tốc $3$ km/h nên thời gian là $\dfrac{\sqrt{9+x^{2}}}{3}$ giờ. Khẳng định đúng.
b) $MC=10-x$, đi bộ với vận tốc $5$ km/h nên tổng thời gian là $f(x)=\dfrac{\sqrt{9+x^{2}}}{3}+\dfrac{10-x}{5}$ (biểu thức đã cho bị đổi chỗ hai vận tốc). Khẳng định sai.
c) $f'(x)=\dfrac{x}{3\sqrt{9+x^{2}}}-\dfrac{1}{5}$; $f'(x)=0\Leftrightarrow 5x=3\sqrt{9+x^{2}}\Leftrightarrow 16x^{2}=81\Leftrightarrow x=\dfrac{9}{4}$ (vì $x\ge 0$).
$f'(x)<0$ trên $\left( 0;\dfrac{9}{4} \right)$, $f'(x)>0$ trên $\left( \dfrac{9}{4};10 \right)$ nên $\min _{[0;10]}f=f\left( \dfrac{9}{4} \right)=\dfrac{1}{3}\cdot \dfrac{15}{4}+\dfrac{7{,}75}{5}=1{,}25+1{,}55=2{,}8$ giờ $=2$ giờ $48$ phút (so sánh $f(0)=3$, $f(10)\approx 3{,}48$). Khẳng định đúng.
d) Xuất phát muộn nhất lúc $8$ giờ $-$ $2$ giờ $48$ phút $=5$ giờ $12$ phút, không phải $5$ giờ $22$ phút. Khẳng định sai.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Sai.

**Câu 13** (nbv12-cd07-D013, mức độ TH)  

Một trại giống cần xây một bể ươm cá dạng hình hộp chữ nhật không có nắp với thể tích $25{,}6\,m^{3}$. Đáy bể là hình chữ nhật có chiều dài gấp bốn lần chiều rộng, chiều rộng không vượt quá $3$ m. Chi phí xây mỗi mét vuông (đáy hoặc mặt bên) là như nhau. Gọi $x$ (m) là chiều rộng của bể, $0<x\le 3$. Xét tính đúng sai của các khẳng định sau.

a) Chiều dài của bể là $4x$ (m).  
b) Chiều cao của bể là $\dfrac{6{,}4}{x^{2}}$ (m).  
c) Tổng diện tích các mặt cần xây là $S(x)=4x^{2}+\dfrac{32}{x}$ ($m^{2}$).  
d) Chi phí xây bể nhỏ nhất khi chiều cao của bể bằng $1{,}6$ m.  

**Đáp án:** a) Đ, b) Đ, c) S, d) Đ

**Lời giải.** a) Chiều dài bằng bốn lần chiều rộng nên bằng $4x$ (m). Khẳng định đúng.
b) Gọi $h$ là chiều cao: $V=x\cdot 4x\cdot h=25{,}6\Rightarrow h=\dfrac{25{,}6}{4x^{2}}=\dfrac{6{,}4}{x^{2}}$ (m). Khẳng định đúng.
c) Tổng diện tích đáy và bốn mặt bên: $S=4x^{2}+2\cdot 4x\cdot h+2\cdot x\cdot h=4x^{2}+10x\cdot \dfrac{6{,}4}{x^{2}}=4x^{2}+\dfrac{64}{x}$. Khẳng định sai.
d) $S'(x)=8x-\dfrac{64}{x^{2}}=\dfrac{8\left( x^{3}-8 \right)}{x^{2}}$; $S'(x)=0\Leftrightarrow x=2\in (0;3]$.
$S'(x)<0$ trên $(0;2)$ và $S'(x)>0$ trên $(2;3]$ nên $S$ nhỏ nhất tại $x=2$; khi đó chi phí nhỏ nhất và $h=\dfrac{6{,}4}{4}=1{,}6$ m. Khẳng định đúng.
Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng.

**Câu 14** (nbv12-cd07-D014, mức độ VD)  

Một tấm tôn hình chữ nhật có chiều rộng $36$ cm và chiều dài $80$ cm. Người ta gấp tấm tôn theo hai đường thẳng song song với cạnh dài, mỗi đường cách cạnh dài gần nó một khoảng $x$ (cm), rồi uốn cho hai cạnh dài của tấm tôn chạm khít vào nhau. Khi đó ta được một hình lăng trụ đứng tam giác không có hai đáy, dài $80$ cm, có mặt cắt ngang là tam giác cân với hai cạnh bên bằng $x$ và cạnh đáy bằng $36-2x$ ($9<x<18$). Gọi $S$ là diện tích mặt cắt ngang đó. Xét tính đúng sai của các khẳng định sau.

a) Thể tích khối lăng trụ được tính bởi $V=80S$.  
b) $S=6\left( 18-x \right)\sqrt{x-9}$ ($cm^{2}$).  
c) Thể tích khối lăng trụ lớn nhất khi $x=10$ cm.  
d) Thể tích lớn nhất của khối lăng trụ xấp xỉ $4988\,cm^{3}$ (làm tròn đến hàng đơn vị).  

**Đáp án:** a) Đ, b) Đ, c) S, d) Đ

**Lời giải.** a) Lăng trụ có chiều cao (chiều dài) $80$ cm và đáy là tam giác diện tích $S$ nên $V=80S$. Khẳng định đúng.
b) Gọi $H$ là trung điểm cạnh đáy của tam giác cân. Nửa cạnh đáy bằng $18-x$; đường cao bằng $\sqrt{x^{2}-(18-x)^{2}}=\sqrt{36x-324}=6\sqrt{x-9}$.
$S=\dfrac{1}{2}(36-2x)\cdot 6\sqrt{x-9}=6(18-x)\sqrt{x-9}$. Khẳng định đúng.
c) $S$ lớn nhất khi $g(x)=(18-x)^{2}(x-9)$ lớn nhất trên $(9;18)$.
$g'(x)=-2(18-x)(x-9)+(18-x)^{2}=(18-x)(36-3x)$; $g'(x)=0\Leftrightarrow x=12$ (loại $x=18$).
$g'>0$ trên $(9;12)$, $g'<0$ trên $(12;18)$ nên thể tích lớn nhất khi $x=12$ cm (mặt cắt là tam giác đều cạnh $12$ cm), không phải $x=10$. Khẳng định sai.
d) $S_{\max }=6\cdot 6\cdot \sqrt{3}=36\sqrt{3}$, nên $V_{\max }=80\cdot 36\sqrt{3}=2880\sqrt{3}\approx 4988{,}3\,cm^{3}$, làm tròn là $4988\,cm^{3}$. Khẳng định đúng.
Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng.

**Câu 15** (nbv12-cd07-D015, mức độ VD)  

Một người thợ dùng một thanh nhôm dài $300$ cm để làm khung cửa sổ gồm một hình chữ nhật ở dưới và một nửa hình tròn ở trên, đường kính của nửa hình tròn trùng với cạnh trên của hình chữ nhật. Thanh nhôm được dùng cho cả đường bao ngoài (cung nửa đường tròn, hai cạnh đứng và cạnh đáy của hình chữ nhật) và một thanh ngang ngăn giữa nửa hình tròn và hình chữ nhật (chính là đường kính). Gọi $r$ (cm) là bán kính nửa hình tròn, $S_{1}$ và $S_{2}$ lần lượt là diện tích nửa hình tròn và hình chữ nhật. Xét tính đúng sai của các khẳng định sau.

a) $S_{1}=\dfrac{1}{2}\pi r^{2}$.  
b) $S_{2}=300r-\pi r^{2}-2r^{2}$.  
c) Khi $r=20$ thì diện tích của cửa sổ nằm trong khoảng $\left( 3700;3800 \right)$ ($cm^{2}$).  
d) Diện tích cửa sổ lớn nhất khi $r=r_{0}$, với $r_{0}\in \left( 26;27 \right)$.  

**Đáp án:** a) Đ, b) S, c) Đ, d) Đ

**Lời giải.** a) Nửa hình tròn bán kính $r$ có diện tích $S_{1}=\dfrac{1}{2}\pi r^{2}$. Khẳng định đúng.
b) Gọi $h$ là chiều cao hình chữ nhật, chiều ngang của nó là $2r$. Tổng độ dài thanh nhôm: $\pi r+2r+2h+2r=300\Rightarrow 2h=300-\pi r-4r$, điều kiện $0<r<\dfrac{300}{\pi +4}$.
$S_{2}=2r\cdot h=r\left( 300-\pi r-4r \right)=300r-\pi r^{2}-4r^{2}$. Khẳng định sai.
c) Diện tích cửa sổ: $S(r)=S_{1}+S_{2}=300r-\dfrac{\pi }{2}r^{2}-4r^{2}$. Khi $r=20$: $S=6000-200\pi -1600=4400-200\pi \approx 3771{,}7\in (3700;3800)$. Khẳng định đúng.
d) $S'(r)=300-(\pi +8)r$; $S'(r)=0\Leftrightarrow r=\dfrac{300}{\pi +8}\approx 26{,}93$, thuộc khoảng $\left( 0;\dfrac{300}{\pi +4} \right)$. $S'$ đổi dấu từ dương sang âm nên $S$ lớn nhất tại $r_{0}=\dfrac{300}{\pi +8}\in (26;27)$. Khẳng định đúng.
Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng.

## PHẦN III. TRẢ LỜI NGẮN

**Câu 1** (nbv12-cd07-E001, mức độ TH)  

Một đoàn tàu lượn siêu tốc chạy trên một đoạn đường ray thẳng. Quãng đường tàu đi được sau $t$ giây kể từ lúc vào đoạn ray này là $s(t)=-t^{3}+9t^{2}+2t$ (mét), với $0\le t\le 6$. Trong khoảng thời gian đó, vận tốc tức thời lớn nhất của tàu là bao nhiêu mét/giây?

**Đáp án:** 29

**Lời giải.** Vận tốc tức thời của tàu là $v(t)=s'(t)=-3t^{2}+18t+2$ với $0\le t\le 6$.
Ta có $v'(t)=-6t+18$; $v'(t)=0\Leftrightarrow t=3\in[0;6]$.
$v(0)=2$; $v(3)=-27+54+2=29$; $v(6)=-108+108+2=2$.
Vậy vận tốc tức thời lớn nhất của tàu là $29$ m/s (tại thời điểm $t=3$ giây).
Đáp án: $29$.

**Câu 2** (nbv12-cd07-E002, mức độ TH)  

Độ cao (tính bằng mét) của một tên lửa mô hình so với mặt đất sau $t$ giây kể từ lúc rời bệ phóng được mô tả bởi hàm số $h(t)=e^{2t-2}+3t\ln t+t^{2}$ với $1\le t\le 3$. Biết vận tốc bay lên của tên lửa là đạo hàm của hàm độ cao theo thời gian. Tính vận tốc bay lên (m/s) của tên lửa tại thời điểm $t=1$ giây.

**Đáp án:** 7

**Lời giải.** Vận tốc bay lên là $v(t)=h'(t)=2e^{2t-2}+3\left(\ln t+t\cdot\dfrac{1}{t}\right)+2t=2e^{2t-2}+3\ln t+3+2t$.
Tại $t=1$: $v(1)=2e^{0}+3\ln 1+3+2=2+0+3+2=7$ (m/s).
Đáp án: $7$.

**Câu 3** (nbv12-cd07-E003, mức độ TH)  

Một quả bóng được đá thẳng đứng lên trên. Bỏ qua sức cản không khí, độ cao (mét) của quả bóng so với mặt sân sau $t$ giây là $h(t)=1{,}2+29{,}4t-4{,}9t^{2}$. Quả bóng lên được độ cao lớn nhất là bao nhiêu mét?

**Đáp án:** 45,3

**Lời giải.** Xét $h(t)=1{,}2+29{,}4t-4{,}9t^{2}$ với $t\ge 0$.
$h'(t)=29{,}4-9{,}8t$; $h'(t)=0\Leftrightarrow t=3$.
Với $0\le t<3$ thì $h'(t)>0$, với $t>3$ thì $h'(t)<0$ nên $h$ đồng biến trên $[0;3]$ và nghịch biến trên $[3;+\infty)$; do đó $h$ đạt giá trị lớn nhất tại $t=3$.
$h(3)=1{,}2+88{,}2-44{,}1=45{,}3$ (m).
Đáp án: $45{,}3$.

**Câu 4** (nbv12-cd07-E004, mức độ VD)  

Số người đã cài đặt một ứng dụng học tập (tính bằng người) sau $t$ tháng kể từ khi ra mắt được mô hình hoá bởi hàm số $N(t)=\dfrac{8000}{1+3e^{-0{,}5t}}$, $t\ge 0$. Đạo hàm $N'(t)$ biểu thị tốc độ tăng số lượt cài đặt. Sau bao nhiêu tháng kể từ khi ra mắt thì tốc độ tăng số lượt cài đặt là lớn nhất? (Kết quả làm tròn đến hàng phần mười.)

**Đáp án:** 2,2

**Lời giải.** Đặt $u=e^{-0{,}5t}$ ($0<u\le 1$). Ta có $N'(t)=\dfrac{8000\cdot 1{,}5e^{-0{,}5t}}{\left(1+3e^{-0{,}5t}\right)^{2}}=\dfrac{12000u}{(1+3u)^{2}}$.
Gọi $g(t)=N'(t)$. Tính đạo hàm:
$g'(t)=\dfrac{-6000e^{-0{,}5t}\left(1+3e^{-0{,}5t}\right)^{2}+12000e^{-0{,}5t}\cdot 2\left(1+3e^{-0{,}5t}\right)\cdot 1{,}5e^{-0{,}5t}}{\left(1+3e^{-0{,}5t}\right)^{4}}=\dfrac{-6000e^{-0{,}5t}\left(1-3e^{-0{,}5t}\right)}{\left(1+3e^{-0{,}5t}\right)^{3}}$.
$g'(t)=0\Leftrightarrow e^{-0{,}5t}=\dfrac{1}{3}\Leftrightarrow t=2\ln 3$.
Với $0\le t<2\ln 3$ thì $3e^{-0{,}5t}>1$ nên $g'(t)>0$; với $t>2\ln 3$ thì $g'(t)<0$. Vậy $g$ đạt giá trị lớn nhất tại $t=2\ln 3\approx 2{,}197$.
Vậy sau khoảng $2{,}2$ tháng thì tốc độ tăng số lượt cài đặt là lớn nhất.
Đáp án: $2{,}2$.

**Câu 5** (nbv12-cd07-E005, mức độ TH)  

Một xưởng cơ khí dùng một tấm tôn hình vuông cạnh $48$ cm, cắt bỏ ở mỗi góc một hình vuông nhỏ có cạnh bằng nhau rồi gập các mép lên để được một cái khay dạng hình hộp chữ nhật không nắp. Cạnh của mỗi hình vuông nhỏ bị cắt bằng bao nhiêu xentimét thì khay có thể tích lớn nhất?

**Đáp án:** 8

**Lời giải.** Gọi $x$ (cm) là cạnh hình vuông bị cắt, $0<x<24$. Khay có đáy là hình vuông cạnh $48-2x$ và chiều cao $x$, nên thể tích
$V(x)=x(48-2x)^{2}$.
$V'(x)=(48-2x)^{2}-4x(48-2x)=(48-2x)(48-6x)$.
Trên $(0;24)$: $V'(x)=0\Leftrightarrow x=8$.
$V'(x)>0$ trên $(0;8)$ và $V'(x)<0$ trên $(8;24)$ nên $V$ đạt giá trị lớn nhất tại $x=8$, khi đó $V(8)=8\cdot 32^{2}=8192$ cm$^{3}$.
Đáp án: $8$.

**Câu 6** (nbv12-cd07-E006, mức độ VD)  

Người ta làm một chiếc hộp nhỏ đựng ghim giấy dạng hình hộp chữ nhật không có nắp, đáy là hình vuông cạnh $x$ (cm), chiều cao $h$ (cm). Tổng diện tích bìa dùng để làm đáy và bốn mặt bên là $75$ cm$^{2}$ (bỏ qua mép dán). Khi thể tích hộp đạt giá trị lớn nhất thì $x+h$ bằng bao nhiêu? (Viết dưới dạng số thập phân.)

**Đáp án:** 7,5

**Lời giải.** Diện tích bìa: $x^{2}+4xh=75\Rightarrow h=\dfrac{75-x^{2}}{4x}$, điều kiện $0<x<\sqrt{75}$.
Thể tích: $V=x^{2}h=\dfrac{75x-x^{3}}{4}$.
$V'=\dfrac{75-3x^{2}}{4}$; $V'=0\Leftrightarrow x=5$ (vì $x>0$).
$V'>0$ trên $(0;5)$, $V'<0$ trên $(5;\sqrt{75})$ nên $V$ lớn nhất khi $x=5$, khi đó $h=\dfrac{75-25}{20}=2{,}5$.
Vậy $x+h=5+2{,}5=7{,}5$.
Đáp án: $7{,}5$.

**Câu 7** (nbv12-cd07-E007, mức độ VD)  

Một tấm bìa hình chữ nhật có kích thước $40$ cm $\times$ $60$ cm. Người ta cắt ở bốn góc bốn hình vuông bằng nhau có cạnh $x$ (cm), với $4\le x\le 10$, rồi gập lại thành một chiếc hộp hình hộp chữ nhật không nắp. Tìm $x$ để hộp có thể tích lớn nhất (kết quả làm tròn đến hàng phần trăm).

**Đáp án:** 7,85

**Lời giải.** Hộp có đáy kích thước $(40-2x)$ và $(60-2x)$, chiều cao $x$:
$V(x)=x(40-2x)(60-2x)=4x^{3}-200x^{2}+2400x$, $4\le x\le 10$.
$V'(x)=12x^{2}-400x+2400$; $V'(x)=0\Leftrightarrow 3x^{2}-100x+600=0\Leftrightarrow x=\dfrac{50\pm 10\sqrt{7}}{3}$.
Chỉ có $x_{0}=\dfrac{50-10\sqrt{7}}{3}\approx 7{,}847$ thuộc $[4;10]$.
$V(4)=4\cdot 32\cdot 52=6656$; $V(x_{0})\approx 8450{,}4$; $V(10)=10\cdot 20\cdot 40=8000$.
Vậy thể tích lớn nhất khi $x\approx 7{,}85$ cm.
Đáp án: $7{,}85$.

**Câu 8** (nbv12-cd07-E008, mức độ TH)  

Chú Bình có một tấm nhôm hình vuông cạnh $9$ dm. Chú cắt ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (dm) rồi gập lên để được một thùng hình hộp chữ nhật không có nắp. Tìm $x$ (dm) để thùng có thể tích lớn nhất (viết dưới dạng số thập phân).

**Đáp án:** 1,5

**Lời giải.** Điều kiện $0<x<4{,}5$. Thể tích thùng: $V(x)=x(9-2x)^{2}$.
$V'(x)=(9-2x)^{2}-4x(9-2x)=(9-2x)(9-6x)$.
Trên $(0;4{,}5)$: $V'(x)=0\Leftrightarrow x=1{,}5$.
$V'>0$ trên $(0;1{,}5)$, $V'<0$ trên $(1{,}5;4{,}5)$ nên $V$ lớn nhất tại $x=1{,}5$, khi đó $V=1{,}5\cdot 36=54$ dm$^{3}$.
Đáp án: $1{,}5$.

**Câu 9** (nbv12-cd07-E009, mức độ TH)  

Một phòng thí nghiệm nuôi $500$ tế bào nấm men trong một ống nghiệm. Số tế bào sau $t$ phút được xác định bởi công thức $N(t)=500+\dfrac{200t}{t^{2}+25}$ (tế bào), $t\ge 0$. Số tế bào nhiều nhất trong ống nghiệm là bao nhiêu?

**Đáp án:** 520

**Lời giải.** $N'(t)=\dfrac{200(t^{2}+25)-200t\cdot 2t}{(t^{2}+25)^{2}}=\dfrac{200(25-t^{2})}{(t^{2}+25)^{2}}$.
Với $t\ge 0$: $N'(t)=0\Leftrightarrow t=5$; $N'(t)>0$ trên $[0;5)$ và $N'(t)<0$ trên $(5;+\infty)$.
Do đó $N$ đạt giá trị lớn nhất tại $t=5$: $N(5)=500+\dfrac{1000}{50}=520$.
Đáp án: $520$.

**Câu 10** (nbv12-cd07-E010, mức độ VD)  

Một mô hình sinh lí học cho rằng khi ho, khí quản co lại và lưu lượng không khí bị đẩy ra được biểu diễn bởi $Q=k\,r^{3}(R-r)$, $0<r<R$, trong đó $k$ là hằng số dương, $R$ là bán kính khí quản lúc bình thường và $r$ là bán kính khí quản khi ho. Lưu lượng $Q$ lớn nhất khi tỉ số $\dfrac{r}{R}$ bằng bao nhiêu (viết dưới dạng số thập phân)?

**Đáp án:** 0,75

**Lời giải.** Xét $Q(r)=k(Rr^{3}-r^{4})$ trên $(0;R)$.
$Q'(r)=k(3Rr^{2}-4r^{3})=kr^{2}(3R-4r)$; $Q'(r)=0\Leftrightarrow r=\dfrac{3R}{4}$ (vì $r>0$).
$Q'>0$ trên $\left(0;\dfrac{3R}{4}\right)$, $Q'<0$ trên $\left(\dfrac{3R}{4};R\right)$ nên $Q$ lớn nhất khi $r=\dfrac{3R}{4}$.
Vậy $\dfrac{r}{R}=0{,}75$.
Đáp án: $0{,}75$.

**Câu 11** (nbv12-cd07-E011, mức độ TH)  

Một khách sạn nhỏ có $50$ phòng. Nếu giá mỗi phòng là $600$ nghìn đồng/đêm thì tất cả các phòng đều có khách. Theo khảo sát, cứ tăng giá mỗi phòng thêm $20$ nghìn đồng/đêm thì sẽ có thêm một phòng trống. Để doanh thu mỗi đêm là lớn nhất, khách sạn nên đặt giá mỗi phòng là bao nhiêu nghìn đồng/đêm?

**Đáp án:** 800

**Lời giải.** Gọi $x$ là số lần tăng giá $20$ nghìn đồng ($0\le x\le 50$). Khi đó giá phòng là $600+20x$ (nghìn đồng), số phòng có khách là $50-x$.
Doanh thu: $T(x)=(50-x)(600+20x)=20(50-x)(30+x)=20\left(-x^{2}+20x+1500\right)$.
$T'(x)=20(-2x+20)$; $T'(x)=0\Leftrightarrow x=10$.
$T'>0$ trên $[0;10)$, $T'<0$ trên $(10;50]$ nên $T$ lớn nhất tại $x=10$, khi đó doanh thu là $32000$ nghìn đồng.
Giá phòng: $600+20\cdot 10=800$ (nghìn đồng/đêm).
Đáp án: $800$.

**Câu 12** (nbv12-cd07-E012, mức độ TH)  

Cô Hoa muốn quây một vườn rau hình chữ nhật có diện tích $288$ m$^{2}$ sát một bức tường gạch dài. Một cạnh của vườn nằm dọc theo bức tường nên không cần rào; ba cạnh còn lại được rào bằng lưới. Biết chiều rộng của vườn (cạnh vuông góc với tường) không vượt quá $20$ m. Chiều rộng của vườn bằng bao nhiêu mét thì tổng chiều dài lưới cần dùng là ít nhất?

**Đáp án:** 12

**Lời giải.** Gọi $x$ (m) là chiều rộng của vườn, $0<x\le 20$. Chiều dài của vườn là $\dfrac{288}{x}$ (m).
Tổng chiều dài lưới: $L(x)=2x+\dfrac{288}{x}$.
$L'(x)=2-\dfrac{288}{x^{2}}$; $L'(x)=0\Leftrightarrow x^{2}=144\Leftrightarrow x=12\in(0;20]$.
$L'<0$ trên $(0;12)$, $L'>0$ trên $(12;20]$ nên $L$ nhỏ nhất tại $x=12$, khi đó $L(12)=24+24=48$ m.
Đáp án: $12$.

**Câu 13** (nbv12-cd07-E013, mức độ TH)  

Chi phí nhiên liệu $C$ (nghìn đồng) cho một chuyến hàng của một xe tải nhỏ phụ thuộc vào tốc độ trung bình $v$ (km/h) theo công thức $C(v)=\dfrac{9000}{v}+\dfrac{5}{2}v$, với $0<v\le 100$. Xe nên chạy với tốc độ trung bình bao nhiêu km/h để chi phí nhiên liệu là thấp nhất?

**Đáp án:** 60

**Lời giải.** Tập xác định $(0;100]$.
$C'(v)=-\dfrac{9000}{v^{2}}+\dfrac{5}{2}=\dfrac{5(v^{2}-3600)}{2v^{2}}$; $C'(v)=0\Leftrightarrow v=60$ (vì $v>0$).
$C'<0$ trên $(0;60)$, $C'>0$ trên $(60;100]$ nên $C$ đạt giá trị nhỏ nhất tại $v=60$, khi đó $C(60)=150+150=300$ nghìn đồng.
Đáp án: $60$.

**Câu 14** (nbv12-cd07-E014, mức độ VD)  

Một hộ nuôi tôm có $12$ triệu đồng để làm hàng rào quây hai ao hình chữ nhật bằng nhau, nằm cạnh nhau dọc bờ một con kênh thẳng. Hàng rào gồm một đoạn song song với bờ kênh (bao cả hai ao) và ba đoạn bằng nhau vuông góc với bờ kênh (hai đoạn ở hai đầu và một đoạn ngăn giữa hai ao); phía giáp bờ kênh không rào. Giá vật liệu cho đoạn song song với bờ kênh là $80\,000$ đồng/mét, cho mỗi đoạn vuông góc với bờ kênh là $40\,000$ đồng/mét. Tổng diện tích lớn nhất của hai ao là bao nhiêu mét vuông?

**Đáp án:** 3750

**Lời giải.** Gọi $x$ (m) là độ dài đoạn rào song song với bờ kênh, $y$ (m) là độ dài mỗi đoạn vuông góc ($x,y>0$).
Chi phí: $80\,000x+3\cdot 40\,000y=12\,000\,000\Leftrightarrow 2x+3y=300\Rightarrow y=\dfrac{300-2x}{3}$, $0<x<150$.
Tổng diện tích: $S(x)=xy=\dfrac{300x-2x^{2}}{3}$.
$S'(x)=\dfrac{300-4x}{3}$; $S'(x)=0\Leftrightarrow x=75$.
$S'>0$ trên $(0;75)$, $S'<0$ trên $(75;150)$ nên $S$ lớn nhất tại $x=75$, $y=50$.
$S_{\max}=75\cdot 50=3750$ (m$^{2}$).
Đáp án: $3750$.

**Câu 15** (nbv12-cd07-E015, mức độ TH)  

Ban quản lí một khu chợ có $30$ ki-ốt cho thuê. Nếu giá thuê là $3$ triệu đồng/ki-ốt/tháng thì tất cả ki-ốt đều được thuê; cứ tăng giá thuê mỗi ki-ốt thêm $250$ nghìn đồng/tháng thì có thêm một ki-ốt bị bỏ trống. Để tổng tiền thu được mỗi tháng là lớn nhất thì giá thuê mỗi ki-ốt là bao nhiêu triệu đồng/tháng?

**Đáp án:** 5,25

**Lời giải.** Gọi $x$ là số lần tăng giá $0{,}25$ triệu đồng ($0\le x\le 30$). Giá thuê là $3+0{,}25x$ (triệu đồng), số ki-ốt được thuê là $30-x$.
Tổng tiền thu: $T(x)=(30-x)(3+0{,}25x)=0{,}25(30-x)(12+x)=0{,}25\left(-x^{2}+18x+360\right)$.
$T'(x)=0{,}25(-2x+18)$; $T'(x)=0\Leftrightarrow x=9$.
$T'>0$ trên $[0;9)$, $T'<0$ trên $(9;30]$ nên $T$ lớn nhất tại $x=9$ (khi đó $T=110{,}25$ triệu đồng).
Giá thuê: $3+0{,}25\cdot 9=5{,}25$ (triệu đồng/tháng).
Đáp án: $5{,}25$.

**Câu 16** (nbv12-cd07-E016, mức độ NB)  

Một cửa hàng bán bánh thủ công ước lượng rằng nếu bán được $Q$ chiếc bánh trong một tuần thì giá bán mỗi chiếc là $P=\dfrac{120-Q}{5}$ (nghìn đồng), với $0\le Q\le 120$. Doanh thu tối đa trong một tuần của cửa hàng là bao nhiêu nghìn đồng?

**Đáp án:** 720

**Lời giải.** Doanh thu: $R(Q)=P\cdot Q=\dfrac{120Q-Q^{2}}{5}$, $0\le Q\le 120$.
$R'(Q)=\dfrac{120-2Q}{5}$; $R'(Q)=0\Leftrightarrow Q=60$.
$R(0)=0$; $R(60)=\dfrac{7200-3600}{5}=720$; $R(120)=0$.
Vậy doanh thu tối đa là $720$ nghìn đồng (khi bán $60$ chiếc bánh).
Đáp án: $720$.

**Câu 17** (nbv12-cd07-E017, mức độ VDC)  

Trên một bãi đất phẳng có một cột thép thẳng đứng cao $8$ m, chân cột cách tường thẳng đứng của một toà nhà $1$ m. Người ta căng một sợi cáp thẳng, một đầu cố định trên mặt đất ở phía ngoài cột, đầu kia gắn vào tường toà nhà, sao cho sợi cáp tì đúng vào đỉnh cột (cột nằm giữa điểm neo trên mặt đất và tường). Tính độ dài ngắn nhất có thể của sợi cáp (đơn vị mét, làm tròn đến hàng phần mười).

**Đáp án:** 11,2

**Lời giải.** Gọi $A$ là điểm neo trên mặt đất, $H$ là chân cột, $M$ là đỉnh cột, $B$ là chân tường, $C$ là điểm cáp chạm tường. Đặt $AH=x>0$, khi đó $AB=x+1$.
Vì $MH\parallel CB$ nên theo định lí Thales: $\dfrac{CB}{MH}=\dfrac{AB}{AH}\Rightarrow CB=\dfrac{8(x+1)}{x}$.
Độ dài cáp: $AC^{2}=(x+1)^{2}+\dfrac{64(x+1)^{2}}{x^{2}}=(x+1)^{2}\left(1+\dfrac{64}{x^{2}}\right)$.
Đặt $f(x)=(x+1)^{2}\left(1+\dfrac{64}{x^{2}}\right)$, $x>0$.
$f'(x)=2(x+1)\left(1+\dfrac{64}{x^{2}}\right)-(x+1)^{2}\cdot\dfrac{128}{x^{3}}=\dfrac{2(x+1)(x^{3}-64)}{x^{3}}$.
$f'(x)=0\Leftrightarrow x=4$; $f'<0$ trên $(0;4)$, $f'>0$ trên $(4;+\infty)$ nên $f$ nhỏ nhất tại $x=4$: $f(4)=25\cdot 5=125$.
Vậy độ dài ngắn nhất của cáp là $\sqrt{125}=5\sqrt{5}\approx 11{,}18$ m, làm tròn là $11{,}2$ m.
Đáp án: $11{,}2$.

**Câu 18** (nbv12-cd07-E018, mức độ TH)  

Một người trồng hoa dùng $300$ m lưới để quây hai luống hoa hình chữ nhật nằm sát nhau dọc bờ một cái hồ thẳng (luống trồng hoa hồng và luống trồng hoa cúc). Phần giáp bờ hồ không cần quây. Lưới được dùng cho một cạnh dài song song với bờ hồ (chung cho cả hai luống) và ba đoạn vuông góc với bờ hồ có độ dài bằng nhau (hai đoạn ở hai đầu và một đoạn ngăn ở giữa). Tổng diện tích lớn nhất của hai luống hoa là bao nhiêu mét vuông?

**Đáp án:** 7500

**Lời giải.** Gọi $x$ (m) là độ dài mỗi đoạn vuông góc với bờ hồ. Cạnh song song với bờ hồ dài $300-3x$ (m), điều kiện $0<x<100$.
Tổng diện tích: $S(x)=x(300-3x)=300x-3x^{2}$.
$S'(x)=300-6x$; $S'(x)=0\Leftrightarrow x=50$.
$S'>0$ trên $(0;50)$, $S'<0$ trên $(50;100)$ nên $S$ lớn nhất tại $x=50$: $S(50)=50\cdot 150=7500$ (m$^{2}$).
Đáp án: $7500$.

**Câu 19** (nbv12-cd07-E019, mức độ VD)  

Một xưởng cần làm một thùng đựng dầu hình trụ có đủ hai đáy, dung tích $50$ lít. Để tốn ít vật liệu nhất (diện tích toàn phần nhỏ nhất) thì chiều cao của thùng bằng bao nhiêu đềximét? (Bỏ qua bề dày vật liệu, kết quả làm tròn đến hàng phần trăm.)

**Đáp án:** 3,99

**Lời giải.** Đổi $50$ lít $=50$ dm$^{3}$. Gọi $r,h$ (dm) là bán kính đáy và chiều cao ($r,h>0$). Ta có $\pi r^{2}h=50\Rightarrow h=\dfrac{50}{\pi r^{2}}$.
Diện tích toàn phần: $S(r)=2\pi r^{2}+2\pi rh=2\pi r^{2}+\dfrac{100}{r}$.
$S'(r)=4\pi r-\dfrac{100}{r^{2}}$; $S'(r)=0\Leftrightarrow r^{3}=\dfrac{25}{\pi}\Leftrightarrow r=\sqrt[3]{\dfrac{25}{\pi}}$.
$S'<0$ khi $r$ nhỏ hơn giá trị này và $S'>0$ khi $r$ lớn hơn nên $S$ nhỏ nhất tại $r_{0}=\sqrt[3]{\dfrac{25}{\pi}}\approx 1{,}996$.
Khi đó $h=\dfrac{50}{\pi r_{0}^{2}}=\dfrac{2\cdot 25}{\pi r_{0}^{2}}=\dfrac{2r_{0}^{3}}{r_{0}^{2}}=2r_{0}\approx 3{,}99$ (dm).
Đáp án: $3{,}99$.

**Câu 20** (nbv12-cd07-E020, mức độ VD)  

Một nhà kính có mái vòm dạng nửa mặt cầu bán kính $R=6\sqrt{3}$ m, mặt sàn là hình tròn lớn của mặt cầu đó. Người ta muốn đặt bên trong một kho chứa dạng hình trụ có đáy dưới nằm trên mặt sàn, cùng tâm với sàn, và đường tròn đáy trên nằm trên mái vòm. Thể tích lớn nhất của kho chứa là bao nhiêu mét khối? (Kết quả làm tròn đến hàng đơn vị.)

**Đáp án:** 1357

**Lời giải.** Gọi $h$ (m) là chiều cao và $r$ (m) là bán kính đáy của khối trụ, $0<h<R$. Vì đường tròn đáy trên nằm trên mặt cầu nên $r^{2}+h^{2}=R^{2}=108$.
Thể tích: $V(h)=\pi r^{2}h=\pi h(108-h^{2})=\pi(108h-h^{3})$.
$V'(h)=\pi(108-3h^{2})$; $V'(h)=0\Leftrightarrow h=6$ (vì $h>0$).
$V'>0$ trên $(0;6)$, $V'<0$ trên $(6;6\sqrt{3})$ nên $V$ lớn nhất tại $h=6$, khi đó $r^{2}=72$.
$V_{\max}=\pi\cdot 72\cdot 6=432\pi\approx 1357{,}17$ (m$^{3}$), làm tròn là $1357$.
Đáp án: $1357$.

**Câu 21** (nbv12-cd07-E021, mức độ VD)  

Một con cá hồi bơi ngược dòng một con sông trên quãng đường $200$ km để về nơi đẻ trứng. Vận tốc dòng nước là $4$ km/h. Nếu vận tốc bơi của cá khi nước yên lặng là $v$ (km/h), với $v>4$, thì năng lượng cá tiêu hao trong $t$ giờ là $E=k\,v^{3}t$ (jun), với $k$ là hằng số dương. Vận tốc $v$ bằng bao nhiêu km/h thì năng lượng tiêu hao trên cả quãng đường là ít nhất?

**Đáp án:** 6

**Lời giải.** Vận tốc thực khi bơi ngược dòng là $v-4$ (km/h), thời gian bơi hết $200$ km là $t=\dfrac{200}{v-4}$ (giờ).
Năng lượng tiêu hao: $E(v)=200k\cdot\dfrac{v^{3}}{v-4}$, $v>4$.
Vì $k>0$ nên chỉ cần tìm giá trị nhỏ nhất của $f(v)=\dfrac{v^{3}}{v-4}$ trên $(4;+\infty)$.
$f'(v)=\dfrac{3v^{2}(v-4)-v^{3}}{(v-4)^{2}}=\dfrac{2v^{2}(v-6)}{(v-4)^{2}}$; $f'(v)=0\Leftrightarrow v=6$ (vì $v>4$).
$f'<0$ trên $(4;6)$, $f'>0$ trên $(6;+\infty)$ nên $f$ nhỏ nhất tại $v=6$.
Đáp án: $6$.

**Câu 22** (nbv12-cd07-E022, mức độ VD)  

Giả sử thể tích $V$ (cm$^{3}$) của $1$ kg một loại dung dịch ở nhiệt độ $t$ ($^{\circ}$C), với $0\le t\le 30$, được cho bởi công thức $V(t)=1000-0{,}06t+0{,}0075t^{2}-0{,}0001t^{3}$. Ở nhiệt độ bao nhiêu độ C thì khối lượng riêng của dung dịch là lớn nhất? (Kết quả làm tròn đến hàng phần mười.)

**Đáp án:** 4,4

**Lời giải.** Khối lượng cố định là $1$ kg nên khối lượng riêng lớn nhất khi thể tích $V$ nhỏ nhất.
$V'(t)=-0{,}06+0{,}015t-0{,}0003t^{2}=-0{,}0003\left(t^{2}-50t+200\right)$.
$V'(t)=0\Leftrightarrow t=25\pm 5\sqrt{17}$; trong $[0;30]$ chỉ có $t_{0}=25-5\sqrt{17}\approx 4{,}38$ (nghiệm còn lại $\approx 45{,}6$ bị loại).
Trên $[0;t_{0})$ thì $V'(t)<0$, trên $(t_{0};30]$ thì $V'(t)>0$ nên $V$ nhỏ nhất tại $t_{0}$.
Vậy khối lượng riêng lớn nhất ở khoảng $4{,}4^{\circ}$C.
Đáp án: $4{,}4$.

**Câu 23** (nbv12-cd07-E023, mức độ VD)  

Hai con đường thẳng vuông góc với nhau tại ngã tư $O$. Lúc $7$ giờ, xe tải $A$ ở ngay tại $O$ và chạy về hướng Bắc với vận tốc $40$ km/h; cùng lúc đó xe khách $B$ ở cách $O$ $50$ km về phía Tây và chạy về phía $O$ với vận tốc $30$ km/h. Sau bao nhiêu phút kể từ lúc $7$ giờ thì khoảng cách giữa hai xe là ngắn nhất?

**Đáp án:** 36

**Lời giải.** Sau $t$ giờ ($0\le t\le \dfrac{5}{3}$), xe $A$ cách $O$ là $40t$ (km), xe $B$ cách $O$ là $50-30t$ (km). Hai vị trí nằm trên hai đường vuông góc nên khoảng cách $d$ thoả mãn
$d^{2}=(50-30t)^{2}+(40t)^{2}=2500t^{2}-3000t+2500$.
Đặt $f(t)=2500t^{2}-3000t+2500$; $f'(t)=5000t-3000=0\Leftrightarrow t=0{,}6$.
$f'<0$ trên $[0;0{,}6)$, $f'>0$ trên $\left(0{,}6;\dfrac{5}{3}\right]$ nên $d$ nhỏ nhất khi $t=0{,}6$ giờ $=36$ phút (lúc đó $d=40$ km).
Đáp án: $36$.

**Câu 24** (nbv12-cd07-E024, mức độ NB)  

Một phòng tập ước tính nếu chi $x$ (triệu đồng) cho quảng cáo thì sẽ có $M(x)=-x^{2}+40x+10$ hội viên đăng kí mới, với $0\le x\le 40$. Số hội viên đăng kí mới nhiều nhất mà phòng tập có thể đạt được là bao nhiêu?

**Đáp án:** 410

**Lời giải.** $M'(x)=-2x+40$; $M'(x)=0\Leftrightarrow x=20\in[0;40]$.
$M(0)=10$; $M(20)=-400+800+10=410$; $M(40)=10$.
Vậy số hội viên đăng kí mới nhiều nhất là $410$ (khi chi $20$ triệu đồng).
Đáp án: $410$.

**Câu 25** (nbv12-cd07-E025, mức độ TH)  

Một câu lạc bộ thể hình hiện có $400$ hội viên, mỗi hội viên đóng $500$ nghìn đồng/tháng. Khảo sát cho thấy cứ giảm phí mỗi tháng đi $25$ nghìn đồng thì câu lạc bộ có thêm $40$ hội viên. Để doanh thu hằng tháng là lớn nhất, câu lạc bộ nên đặt mức phí bao nhiêu nghìn đồng/tháng?

**Đáp án:** 375

**Lời giải.** Gọi $x$ là số lần giảm $25$ nghìn đồng ($0\le x\le 20$). Mức phí là $500-25x$ (nghìn đồng), số hội viên là $400+40x$.
Doanh thu: $R(x)=(400+40x)(500-25x)=1000(10+x)(20-x)=1000\left(-x^{2}+10x+200\right)$.
$R'(x)=1000(-2x+10)$; $R'(x)=0\Leftrightarrow x=5$.
$R(0)=200\,000$; $R(5)=225\,000$; $R(20)=0$ (nghìn đồng). Vậy $R$ lớn nhất khi $x=5$.
Mức phí: $500-25\cdot 5=375$ (nghìn đồng/tháng).
Đáp án: $375$.

**Câu 26** (nbv12-cd07-E026, mức độ VD)  

Một thành phố triển khai dịch vụ xe đạp công cộng. Sau $t$ tháng kể từ khi triển khai, số người sử dụng dịch vụ (tính bằng nghìn người) được ước tính bởi $n(t)=\dfrac{t^{3}}{6}-\dfrac{7}{2}t^{2}+20t$, với $0\le t\le 15$. Trong $15$ tháng đầu, số người sử dụng dịch vụ đạt tối đa là bao nhiêu nghìn người?

**Đáp án:** 75

**Lời giải.** $n'(t)=\dfrac{t^{2}}{2}-7t+20=\dfrac{1}{2}(t-4)(t-10)$; $n'(t)=0\Leftrightarrow t=4$ hoặc $t=10$.
Vì $t\in[0;15]$, so sánh các giá trị:
$n(0)=0$; $n(4)=\dfrac{64}{6}-56+80=\dfrac{104}{3}\approx 34{,}67$; $n(10)=\dfrac{1000}{6}-350+200=\dfrac{50}{3}\approx 16{,}67$; $n(15)=562{,}5-787{,}5+300=75$.
Vậy số người sử dụng tối đa là $75$ nghìn người (đạt tại $t=15$, không phải tại điểm cực đại $t=4$).
Đáp án: $75$.

**Câu 27** (nbv12-cd07-E027, mức độ VD)  

Một công ty điện lực cần kéo cáp từ trạm $A$ trên bờ biển (bờ biển xem như đường thẳng) ra một trạm $B$ trên đảo. Gọi $C$ là hình chiếu vuông góc của $B$ trên bờ biển; biết $BC=4$ km và $AC=10$ km. Cáp được kéo dọc bờ từ $A$ đến một điểm $M$ thuộc đoạn $AC$, rồi đi thẳng dưới nước từ $M$ đến $B$. Chi phí kéo cáp trên bờ là $30\,000$ USD/km, dưới nước là $50\,000$ USD/km. Chi phí thấp nhất để hoàn thành tuyến cáp là bao nhiêu nghìn USD?

**Đáp án:** 460

**Lời giải.** Đặt $CM=x$ (km), $0\le x\le 10$. Khi đó $AM=10-x$, $MB=\sqrt{x^{2}+16}$.
Chi phí (USD): $T(x)=30\,000(10-x)+50\,000\sqrt{x^{2}+16}$.
$T'(x)=-30\,000+\dfrac{50\,000x}{\sqrt{x^{2}+16}}$; $T'(x)=0\Leftrightarrow 5x=3\sqrt{x^{2}+16}\Leftrightarrow 25x^{2}=9x^{2}+144\Leftrightarrow x=3$ (vì $x\ge 0$).
$T(0)=300\,000+200\,000=500\,000$; $T(3)=210\,000+250\,000=460\,000$; $T(10)=50\,000\sqrt{116}\approx 538\,516$.
Vậy chi phí thấp nhất là $460\,000$ USD $=460$ nghìn USD.
Đáp án: $460$.

**Câu 28** (nbv12-cd07-E028, mức độ VDC)  

Một bờ rào cao $3$ m chạy song song với bức tường của một nhà kho và cách bức tường $1$ m. Người ta đặt một chiếc thang thẳng có chân trên mặt đất ở phía ngoài bờ rào, thân thang tì lên mép trên của bờ rào và đầu thang chạm vào bức tường nhà kho. Chiều dài nhỏ nhất của chiếc thang là bao nhiêu mét? (Kết quả làm tròn đến hàng phần trăm.)

**Đáp án:** 5,41

**Lời giải.** Gọi $A$ là chân thang, $H$ là chân bờ rào, $E$ là mép trên bờ rào ($EH=3$), $B$ là chân tường, $D$ là điểm thang chạm tường. Đặt $AH=x>0$, khi đó $AB=x+1$.
Theo định lí Thales: $\dfrac{AD}{AE}=\dfrac{AB}{AH}=\dfrac{x+1}{x}$, mà $AE=\sqrt{x^{2}+9}$, nên chiều dài thang là
$L(x)=\dfrac{(x+1)\sqrt{x^{2}+9}}{x}$, $x>0$.
Đặt $f(x)=L^{2}(x)=\dfrac{(x+1)^{2}(x^{2}+9)}{x^{2}}=(x+1)^{2}\left(1+\dfrac{9}{x^{2}}\right)$.
$f'(x)=2(x+1)\left(1+\dfrac{9}{x^{2}}\right)-\dfrac{18(x+1)^{2}}{x^{3}}=\dfrac{2(x+1)(x^{3}-9)}{x^{3}}$.
$f'(x)=0\Leftrightarrow x=\sqrt[3]{9}$; $f'<0$ trên $(0;\sqrt[3]{9})$, $f'>0$ trên $(\sqrt[3]{9};+\infty)$ nên $L$ nhỏ nhất tại $x=\sqrt[3]{9}\approx 2{,}080$.
$L_{\min}=\dfrac{(2{,}080+1)\sqrt{2{,}080^{2}+9}}{2{,}080}\approx 5{,}41$ m (đúng bằng $\left(\sqrt[3]{9}+1\right)^{\frac{3}{2}}$).
Đáp án: $5{,}41$.

**Câu 29** (nbv12-cd07-E029, mức độ TH)  

Một chiếc xe điện chạy thử trên một đoạn đường thẳng. Quãng đường xe đi được sau $t$ giây là $s(t)=-t^{3}+9t^{2}+15t$ (mét), với $0\le t\le 6$. Trong $6$ giây đầu tiên, vận tốc của xe đạt giá trị lớn nhất bằng bao nhiêu mét/giây?

**Đáp án:** 42

**Lời giải.** Vận tốc: $v(t)=s'(t)=-3t^{2}+18t+15$, $0\le t\le 6$.
$v'(t)=-6t+18$; $v'(t)=0\Leftrightarrow t=3$.
$v(0)=15$; $v(3)=-27+54+15=42$; $v(6)=-108+108+15=15$.
Vậy vận tốc lớn nhất trong $6$ giây đầu là $42$ m/s.
Đáp án: $42$.

**Câu 30** (nbv12-cd07-E030, mức độ VD)  

Một trạm nghiên cứu $B$ nằm trên một hòn đảo giữa hồ, cách bờ hồ (xem như đường thẳng) $3$ km. Gọi $C$ là hình chiếu vuông góc của $B$ trên bờ hồ. Trên bờ có trạm phát $A$ cách $C$ $8$ km. Người ta kéo cáp quang từ $A$ dọc bờ đến điểm $D$ thuộc đoạn $AC$, rồi từ $D$ đi thẳng dưới nước tới $B$. Chi phí lắp cáp trên bờ là $120$ triệu đồng/km, dưới nước là $200$ triệu đồng/km. Khoảng cách $AD$ bằng bao nhiêu kilômét thì tổng chi phí thấp nhất? (Viết dưới dạng số thập phân.)

**Đáp án:** 5,75

**Lời giải.** Đặt $AD=x$ (km), $0\le x\le 8$. Khi đó $CD=8-x$, $DB=\sqrt{9+(8-x)^{2}}$.
Chi phí (triệu đồng): $f(x)=120x+200\sqrt{9+(8-x)^{2}}$.
$f'(x)=120-\dfrac{200(8-x)}{\sqrt{9+(8-x)^{2}}}$. Đặt $u=8-x\ge 0$: $f'=0\Leftrightarrow 3\sqrt{9+u^{2}}=5u\Leftrightarrow 81+9u^{2}=25u^{2}\Leftrightarrow u=\dfrac{9}{4}$, tức $x=\dfrac{23}{4}=5{,}75$.
$f(0)=200\sqrt{73}\approx 1708{,}8$; $f(5{,}75)=690+200\cdot 3{,}75=1440$; $f(8)=960+600=1560$.
Vậy chi phí thấp nhất ($1440$ triệu đồng) khi $AD=5{,}75$ km.
Đáp án: $5{,}75$.

**Câu 31** (nbv12-cd07-E031, mức độ VD)  

Một hộ gia đình muốn xây một bể chứa nước dạng hình hộp chữ nhật không nắp, có thể tích $36$ m$^{3}$, đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Tiền công xây là $200$ nghìn đồng cho mỗi mét vuông (tính trên diện tích đáy và bốn mặt bên). Chi phí tiền công thấp nhất là bao nhiêu triệu đồng?

**Đáp án:** 10,8

**Lời giải.** Gọi $x$ (m) là chiều rộng đáy, $h$ (m) là chiều cao ($x,h>0$). Thể tích: $2x^{2}h=36\Rightarrow h=\dfrac{18}{x^{2}}$.
Diện tích cần xây: $S=2x^{2}+2(xh+2xh)=2x^{2}+6xh=2x^{2}+\dfrac{108}{x}$.
$S'(x)=4x-\dfrac{108}{x^{2}}$; $S'(x)=0\Leftrightarrow x^{3}=27\Leftrightarrow x=3$.
$S'<0$ trên $(0;3)$, $S'>0$ trên $(3;+\infty)$ nên $S_{\min}=S(3)=18+36=54$ (m$^{2}$), khi đó bể có kích thước $3$ m $\times$ $6$ m $\times$ $2$ m.
Chi phí thấp nhất: $54\cdot 200=10\,800$ nghìn đồng $=10{,}8$ triệu đồng.
Đáp án: $10{,}8$.

**Câu 32** (nbv12-cd07-E032, mức độ TH)  

Mức độ giảm đau của một bệnh nhân sau khi dùng $x$ miligam một loại thuốc được mô hình hoá bởi $D(x)=0{,}02x^{2}(24-x)$, với $0\le x\le 24$. Cần dùng liều bao nhiêu miligam để mức độ giảm đau là lớn nhất?

**Đáp án:** 16

**Lời giải.** $D(x)=0{,}02(24x^{2}-x^{3})$; $D'(x)=0{,}02(48x-3x^{2})=0{,}06x(16-x)$.
$D'(x)=0\Leftrightarrow x=0$ hoặc $x=16$.
$D(0)=0$; $D(16)=0{,}02\cdot 256\cdot 8=40{,}96$; $D(24)=0$.
Vậy mức độ giảm đau lớn nhất khi dùng liều $16$ mg.
Đáp án: $16$.

**Câu 33** (nbv12-cd07-E033, mức độ VD)  

Một nhà máy cần xây một bể lắng dạng hình hộp chữ nhật không nắp có thể tích $150$ m$^{3}$, đáy là hình chữ nhật có chiều dài gấp ba lần chiều rộng. Chi phí xây là $250$ nghìn đồng/m$^{2}$, tính trên tổng diện tích đáy và các mặt bên (bỏ qua bề dày thành và đáy). Chi phí thấp nhất để xây bể là bao nhiêu triệu đồng? (Kết quả làm tròn đến hàng đơn vị.)

**Đáp án:** 37

**Lời giải.** Gọi $x$ (m) là chiều rộng đáy, chiều dài là $3x$, chiều cao $h$ ($x,h>0$). Ta có $3x^{2}h=150\Rightarrow h=\dfrac{50}{x^{2}}$.
Diện tích cần xây: $S=3x^{2}+2h(x+3x)=3x^{2}+8xh=3x^{2}+\dfrac{400}{x}$.
$S'(x)=6x-\dfrac{400}{x^{2}}$; $S'(x)=0\Leftrightarrow x^{3}=\dfrac{200}{3}\Leftrightarrow x_{0}=\sqrt[3]{\dfrac{200}{3}}\approx 4{,}055$.
$S'<0$ trên $(0;x_{0})$, $S'>0$ trên $(x_{0};+\infty)$ nên $S_{\min}=S(x_{0})\approx 3\cdot 16{,}44+98{,}65\approx 147{,}97$ (m$^{2}$).
Chi phí thấp nhất: $147{,}97\cdot 0{,}25\approx 36{,}99$ triệu đồng, làm tròn là $37$ triệu đồng.
Đáp án: $37$.

**Câu 34** (nbv12-cd07-E034, mức độ TH)  

Từ một tấm gỗ hình nửa hình tròn bán kính $9$ dm, người thợ muốn cắt ra một tấm hình chữ nhật có một cạnh nằm trên đường kính của nửa hình tròn và hai đỉnh còn lại nằm trên cung tròn. Diện tích lớn nhất của tấm gỗ hình chữ nhật là bao nhiêu đềximét vuông?

**Đáp án:** 81

**Lời giải.** Gọi $O$ là tâm, đặt nửa cạnh nằm trên đường kính là $x$ (dm), $0<x<9$. Khi đó cạnh còn lại (chiều cao) là $\sqrt{81-x^{2}}$ và diện tích
$S(x)=2x\sqrt{81-x^{2}}$.
$S'(x)=2\sqrt{81-x^{2}}-\dfrac{2x^{2}}{\sqrt{81-x^{2}}}=\dfrac{2(81-2x^{2})}{\sqrt{81-x^{2}}}$; $S'(x)=0\Leftrightarrow x=\dfrac{9}{\sqrt{2}}$.
$S'>0$ trên $\left(0;\dfrac{9}{\sqrt{2}}\right)$, $S'<0$ trên $\left(\dfrac{9}{\sqrt{2}};9\right)$ nên $S_{\max}=2\cdot\dfrac{9}{\sqrt{2}}\cdot\dfrac{9}{\sqrt{2}}=81$ (dm$^{2}$).
Đáp án: $81$.

**Câu 35** (nbv12-cd07-E035, mức độ VD)  

Một sợi dây đồng dài $90$ cm được cắt thành hai đoạn. Đoạn thứ nhất uốn thành một tam giác đều cạnh $a$ (cm), đoạn thứ hai uốn thành một đường tròn bán kính $r$ (cm). Khi tổng diện tích của tam giác đều và hình tròn là nhỏ nhất thì tỉ số $\dfrac{a}{r}$ bằng bao nhiêu? (Kết quả làm tròn đến hàng phần trăm.)

**Đáp án:** 3,46

**Lời giải.** Ta có $3a+2\pi r=90\Rightarrow r=\dfrac{90-3a}{2\pi}$, với $0<a<30$.
Tổng diện tích: $S(a)=\dfrac{\sqrt{3}}{4}a^{2}+\pi r^{2}=\dfrac{\sqrt{3}}{4}a^{2}+\dfrac{(90-3a)^{2}}{4\pi}$.
$S'(a)=\dfrac{\sqrt{3}}{2}a-\dfrac{3(90-3a)}{2\pi}$; $S'(a)=0\Leftrightarrow \dfrac{\sqrt{3}}{2}a=\dfrac{3(90-3a)}{2\pi}$. Vì $90-3a=2\pi r$ nên điều này tương đương $\dfrac{\sqrt{3}}{2}a=3r\Leftrightarrow\sqrt{3}\,a=6r$.
$S'(a)$ là hàm bậc nhất đồng biến theo $a$, nên $S'<0$ trước nghiệm và $S'>0$ sau nghiệm; vậy $S$ nhỏ nhất tại nghiệm đó.
Khi đó $\dfrac{a}{r}=\dfrac{6}{\sqrt{3}}=2\sqrt{3}\approx 3{,}46$.
Đáp án: $3{,}46$.

**Câu 36** (nbv12-cd07-E036, mức độ VD)  

Một cửa hàng dùng vừa hết $9$ m$^{2}$ kính để làm một bể trưng bày dạng hình hộp chữ nhật không nắp, đáy có chiều dài gấp ba lần chiều rộng (bỏ qua các mối ghép). Thể tích lớn nhất của bể là bao nhiêu mét khối? (Viết kết quả dưới dạng số thập phân.)

**Đáp án:** 2,25

**Lời giải.** Gọi chiều rộng đáy là $x$ (m), chiều dài $3x$, chiều cao $h$ ($x,h>0$).
Diện tích kính: $3x^{2}+2h(x+3x)=3x^{2}+8xh=9\Rightarrow h=\dfrac{9-3x^{2}}{8x}$, điều kiện $0<x<\sqrt{3}$.
Thể tích: $V(x)=3x^{2}h=\dfrac{3x(9-3x^{2})}{8}=\dfrac{27x-9x^{3}}{8}$.
$V'(x)=\dfrac{27-27x^{2}}{8}$; $V'(x)=0\Leftrightarrow x=1$ (vì $x>0$).
$V'>0$ trên $(0;1)$, $V'<0$ trên $(1;\sqrt{3})$ nên $V_{\max}=V(1)=\dfrac{27-9}{8}=\dfrac{18}{8}=2{,}25$ (m$^{3}$).
Đáp án: $2{,}25$.

**Câu 37** (nbv12-cd07-E037, mức độ TH)  

Một hội chợ kéo dài $20$ ngày. Ban tổ chức ước tính số lượt khách (tính bằng trăm lượt) đến hội chợ vào ngày thứ $t$ là $K(t)=\dfrac{1}{15}t^{3}-\dfrac{13}{5}t^{2}+\dfrac{144}{5}t+100$, với $1\le t\le 20$. Ngày thứ mấy của hội chợ có số lượt khách nhiều nhất?

**Đáp án:** 8

**Lời giải.** $K'(t)=\dfrac{1}{5}t^{2}-\dfrac{26}{5}t+\dfrac{144}{5}=\dfrac{1}{5}(t-8)(t-18)$; $K'(t)=0\Leftrightarrow t=8$ hoặc $t=18$.
So sánh: $K(1)\approx 126{,}27$; $K(8)\approx 198{,}13$; $K(18)=164{,}8$; $K(20)\approx 169{,}33$.
Giá trị lớn nhất trên $[1;20]$ đạt tại $t=8$.
Vậy ngày thứ $8$ có số lượt khách nhiều nhất.
Đáp án: $8$.

**Câu 38** (nbv12-cd07-E038, mức độ VD)  

Trong mặt phẳng toạ độ $Oxy$ (trục $Ox$ nằm ngang trên mặt nước của một bể phun, đơn vị trên mỗi trục là mét), một vòi phun đặt tại gốc toạ độ $O$ tạo ra tia nước có quỹ đạo $y=mx-\dfrac{m^{2}+4}{20}x^{2}$, trong đó $m>0$ là tham số điều chỉnh được ở vòi. Khoảng cách lớn nhất từ $O$ đến điểm tia nước rơi xuống mặt nước (trên trục $Ox$, với $x>0$) là bao nhiêu mét?

**Đáp án:** 5

**Lời giải.** Tia nước rơi xuống mặt nước khi $y=0$: $x\left(m-\dfrac{m^{2}+4}{20}x\right)=0\Leftrightarrow x=0$ hoặc $x=\dfrac{20m}{m^{2}+4}$.
Đặt $f(m)=\dfrac{20m}{m^{2}+4}$, $m>0$. $f'(m)=\dfrac{20(m^{2}+4)-20m\cdot 2m}{(m^{2}+4)^{2}}=\dfrac{20(4-m^{2})}{(m^{2}+4)^{2}}$.
$f'(m)=0\Leftrightarrow m=2$; $f'>0$ trên $(0;2)$, $f'<0$ trên $(2;+\infty)$ nên $f$ lớn nhất tại $m=2$: $f(2)=\dfrac{40}{8}=5$.
Đáp án: $5$.

**Câu 39** (nbv12-cd07-E039, mức độ VDC)  

Hai hành lang có hai bức tường song song mỗi bên, gặp nhau vuông góc tạo thành một góc chữ L. Hành lang thứ nhất rộng $2{,}7$ m, hành lang thứ hai rộng $1$ m. Xét các đoạn thẳng nằm ngang trên sàn đi qua góc tường trong (đỉnh của góc vuông phía trong) và có hai đầu mút nằm trên hai bức tường ngoài của hai hành lang. Độ dài nhỏ nhất của các đoạn thẳng đó (cũng là chiều dài lớn nhất của một ống nước có thể khiêng nằm ngang qua góc rẽ) là bao nhiêu mét? (Kết quả làm tròn đến hàng phần trăm.)

**Đáp án:** 5,04

**Lời giải.** Chọn hệ trục: góc tường ngoài là gốc toạ độ, tường ngoài của hành lang rộng $2{,}7$ m là trục $Oy$, tường ngoài của hành lang rộng $1$ m là trục $Ox$; góc tường trong là $I(2{,}7;1)$.
Đoạn thẳng đi qua $I$ cắt $Ox$ tại $P(2{,}7+x;0)$ với $x>0$. Do hai tam giác vuông đồng dạng, đường thẳng $PI$ cắt $Oy$ tại $Q\left(0;1+\dfrac{2{,}7}{x}\right)$.
$PQ^{2}=f(x)=(x+2{,}7)^{2}+\left(1+\dfrac{2{,}7}{x}\right)^{2}=(x+2{,}7)^{2}\left(1+\dfrac{1}{x^{2}}\right)$.
$f'(x)=2(x+2{,}7)\left(1+\dfrac{1}{x^{2}}\right)-\dfrac{2(x+2{,}7)^{2}}{x^{3}}=\dfrac{2(x+2{,}7)(x^{3}-2{,}7)}{x^{3}}$.
$f'(x)=0\Leftrightarrow x=\sqrt[3]{2{,}7}\approx 1{,}392$; $f'<0$ trước và $f'>0$ sau giá trị này nên $f$ nhỏ nhất tại đó.
$PQ_{\min}=\sqrt{f(1{,}392)}\approx 5{,}04$ m (bằng $\left(2{,}7^{\frac{2}{3}}+1\right)^{\frac{3}{2}}$).
Đáp án: $5{,}04$.

**Câu 40** (nbv12-cd07-E040, mức độ VD)  

Một xưởng in nhận đơn hàng in $9000$ chiếc áo. Xưởng có nhiều máy in, mỗi máy in được $25$ chiếc áo mỗi giờ. Chi phí cài đặt là $150$ nghìn đồng cho mỗi máy được sử dụng. Sau khi cài đặt, các máy chạy tự động dưới sự giám sát của một kĩ thuật viên với tiền công $120$ nghìn đồng/giờ. Xưởng nên dùng bao nhiêu máy để tổng chi phí (cài đặt và giám sát) là thấp nhất?

**Đáp án:** 17

**Lời giải.** Gọi $x$ là số máy được dùng ($x\in\mathbb{N}^{*}$). Thời gian in xong là $\dfrac{9000}{25x}=\dfrac{360}{x}$ (giờ).
Tổng chi phí (nghìn đồng): $P(x)=150x+120\cdot\dfrac{360}{x}=150x+\dfrac{43200}{x}$.
Xét $P$ trên $(0;+\infty)$: $P'(x)=150-\dfrac{43200}{x^{2}}$; $P'(x)=0\Leftrightarrow x^{2}=288\Leftrightarrow x=12\sqrt{2}\approx 16{,}97$.
$P$ nghịch biến trên $(0;12\sqrt{2})$ và đồng biến trên $(12\sqrt{2};+\infty)$, nên với $x$ nguyên chỉ cần so sánh $x=16$ và $x=17$:
$P(16)=2400+2700=5100$; $P(17)=2550+\dfrac{43200}{17}\approx 5091{,}2$.
Vậy xưởng nên dùng $17$ máy.
Đáp án: $17$.
