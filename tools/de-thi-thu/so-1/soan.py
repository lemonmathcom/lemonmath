# Đề thi thử tốt nghiệp THPT số 1 · Toán 12: ghi ra de-so-1.json theo mẫu một mục của data/library-online.json
import json
H=lambda f,alt: f'![{alt}](/assets/img/de-thi-thu/{f})'
Q=[]
def mc(bai,dang,muc,de,pa,key,lg): Q.append(dict(type='mc',lesson=bai,skill=dang,levels=[muc],prompt=de,options=pa,answer=key,solution=lg))
def tf(bai,dang,muc,de,pa,key,lg): Q.append(dict(type='tf',lesson=bai,skill=dang,levels=muc.split(),prompt=de,options=pa,answer=key,solution=lg))
def sa(bai,dang,muc,de,key,lg): Q.append(dict(type='sa',lesson=bai,skill=dang,levels=[muc],prompt=de,options=[],answer=key,solution=lg))

mc('g12/antiderivatives','Tìm nguyên hàm của hàm số','NB',
 r'Họ nguyên hàm của hàm số $f(x)=3x^{2}-\cos x$ là',
 [r'$x^{3}+\sin x+C$',r'$x^{3}-\sin x+C$',r'$6x+\sin x+C$',r'$3x^{3}-\sin x+C$'],'B',
 r'Ta có $\displaystyle\int\left(3x^{2}-\cos x\right)dx=x^{3}-\sin x+C$.')
mc('g12/asymptotes','Tìm tiệm cận xiên của đồ thị','NB',
 r'Tiệm cận xiên của đồ thị hàm số $y=2x-1+\dfrac{3}{x+2}$ là đường thẳng có phương trình',
 [r'$y=2x-1$',r'$y=2x+1$',r'$x=-2$',r'$y=x+2$'],'A',
 r'Ta có $\lim\limits_{x\to+\infty}\left[y-(2x-1)\right]=\lim\limits_{x\to+\infty}\dfrac{3}{x+2}=0$. Vậy tiệm cận xiên của đồ thị hàm số là đường thẳng $y=2x-1$.')
mc('g12/sphere-equation','Xác định tâm và bán kính của mặt cầu','NB',
 r'Trong không gian $Oxyz$, cho mặt cầu $(S)\colon(x-1)^{2}+(y+2)^{2}+z^{2}=9$. Tâm $I$ và bán kính $R$ của mặt cầu $(S)$ là',
 [r'$I(-1;2;0)$, $R=3$',r'$I(1;-2;0)$, $R=9$',r'$I(-1;2;0)$, $R=9$',r'$I(1;-2;0)$, $R=3$'],'D',
 r'Mặt cầu $(x-a)^{2}+(y-b)^{2}+(z-c)^{2}=R^{2}$ có tâm $(a;b;c)$ và bán kính $R$. Do đó $I(1;-2;0)$ và $R=\sqrt{9}=3$.')
mc('g12/review-trig-exp-log-sequences','Tìm số hạng của cấp số nhân','NB',
 r'Cho cấp số nhân $(u_{n})$ có số hạng đầu $u_{1}=3$ và công bội $q=-2$. Số hạng $u_{4}$ bằng',
 [r'$24$',r'$-48$',r'$-24$',r'$-3$'],'C',
 r'Ta có $u_{4}=u_{1}\cdot q^{3}=3\cdot(-2)^{3}=-24$.')
mc('g12/grouped-range-iqr','Tính khoảng tứ phân vị của mẫu số liệu ghép nhóm','TH',
 'Thời gian chờ (phút) của $40$ khách tại một quầy dịch vụ được thống kê ở bảng sau.\n\n| Thời gian (phút) | $[0;4)$ | $[4;8)$ | $[8;12)$ | $[12;16)$ | $[16;20)$ |\n|:---:|:---:|:---:|:---:|:---:|:---:|\n| Số khách | $4$ | $12$ | $16$ | $6$ | $2$ |\n\nKhoảng tứ phân vị của mẫu số liệu ghép nhóm này bằng',
 [r'$6$',r'$11{,}5$',r'$5{,}5$',r'$20$'],'C',
 'Cỡ mẫu $n=40$, $\\dfrac{n}{4}=10$, $\\dfrac{3n}{4}=30$. Nhóm chứa $Q_{1}$ là $[4;8)$, nhóm chứa $Q_{3}$ là $[8;12)$.\n\n$Q_{1}=4+\\dfrac{10-4}{12}\\cdot4=6$; $Q_{3}=8+\\dfrac{30-16}{16}\\cdot4=11{,}5$.\n\nKhoảng tứ phân vị là $\\Delta_{Q}=Q_{3}-Q_{1}=11{,}5-6=5{,}5$ (phút).')
mc('g12/review-trig-exp-log-sequences','Giải bất phương trình lôgarit','TH',
 r'Tập nghiệm của bất phương trình $\log_{\frac{1}{3}}(x-1)\ge-2$ là',
 [r'$(1;10]$',r'$[10;+\infty)$',r'$(-\infty;10]$',r'$(1;7]$'],'A',
 'Điều kiện: $x>1$.\n\nVì $0<\\dfrac{1}{3}<1$ nên bất phương trình tương đương với $x-1\\le\\left(\\dfrac{1}{3}\\right)^{-2}=9$, tức là $x\\le10$.\n\nKết hợp với điều kiện, tập nghiệm của bất phương trình là $(1;10]$.')
mc('g12/monotonicity-extrema','Đọc khoảng nghịch biến từ đồ thị','NB',
 'Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình vẽ.\n\n'+H('de-1-cau-7.svg','Đồ thị hàm số bậc ba có điểm cực đại (−1; 3) và điểm cực tiểu (1; −1)')+'\n\nHàm số đã cho nghịch biến trên khoảng nào dưới đây?',
 [r'$(-1;3)$',r'$(-\infty;-1)$',r'$(1;+\infty)$',r'$(-1;1)$'],'D',
 r'Từ trái sang phải, đồ thị đi xuống khi $x$ tăng từ $-1$ đến $1$. Vậy hàm số nghịch biến trên khoảng $(-1;1)$.')
mc('g12/plane-equation','Viết phương trình mặt phẳng','NB',
 r'Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1;-2;3)$ và có một vectơ pháp tuyến $\overrightarrow{n}=(2;-1;4)$ có phương trình là',
 [r'$x-2y+3z-16=0$',r'$2x-y+4z-16=0$',r'$2x-y+4z+16=0$',r'$2x-y+4z-12=0$'],'B',
 'Phương trình mặt phẳng là $2(x-1)-(y+2)+4(z-3)=0$, tức là $2x-y+4z-16=0$.')
mc('g12/vectors-in-space','Áp dụng tính chất trọng tâm với vectơ','NB',
 r'Cho tứ diện $ABCD$ và $G$ là trọng tâm của tam giác $BCD$. Khẳng định nào dưới đây đúng?',
 [r'$\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=\overrightarrow{AG}$',r'$\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=2\overrightarrow{AG}$',r'$\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=3\overrightarrow{AG}$',r'$\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=4\overrightarrow{AG}$'],'C',
 'Vì $G$ là trọng tâm của tam giác $BCD$ nên $\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=\\overrightarrow{0}$.\n\nDo đó $\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}=3\\overrightarrow{AG}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=3\\overrightarrow{AG}$.')
mc('g12/review-space-geometry','Nhận biết đường thẳng vuông góc với mặt phẳng','NB',
 r'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA\perp(ABCD)$. Đường thẳng $BC$ vuông góc với mặt phẳng nào dưới đây?',
 [r'$(SAB)$',r'$(SAC)$',r'$(SBD)$',r'$(SCD)$'],'A',
 r'Ta có $BC\perp AB$ vì $ABCD$ là hình vuông và $BC\perp SA$ vì $SA\perp(ABCD)$. Hai đường thẳng $AB$, $SA$ cắt nhau và cùng nằm trong mặt phẳng $(SAB)$ nên $BC\perp(SAB)$.')
mc('g12/integral-applications','Tính thể tích khối tròn xoay','TH',
 r'Cho hình phẳng giới hạn bởi đồ thị hàm số $y=\sqrt{x+1}$, trục $Ox$ và hai đường thẳng $x=0$, $x=3$. Quay hình phẳng này quanh trục $Ox$, ta được khối tròn xoay có thể tích bằng',
 [r'$\dfrac{15}{2}$',r'$\dfrac{14\pi}{3}$',r'$15\pi$',r'$\dfrac{15\pi}{2}$'],'D',
 r'Thể tích của khối tròn xoay là $V=\pi\displaystyle\int_{0}^{3}\left(\sqrt{x+1}\right)^{2}dx=\pi\int_{0}^{3}(x+1)dx=\pi\left.\left(\dfrac{x^{2}}{2}+x\right)\right|_{0}^{3}=\dfrac{15\pi}{2}$.')
mc('g12/review-trig-exp-log-sequences','Đếm nghiệm của phương trình lượng giác trên một đoạn','TH',
 r'Phương trình $2\cos x+1=0$ có bao nhiêu nghiệm thuộc đoạn $[0;2\pi]$?',
 [r'$1$',r'$2$',r'$3$',r'$4$'],'B',
 'Ta có $2\\cos x+1=0\\Leftrightarrow\\cos x=-\\dfrac{1}{2}\\Leftrightarrow x=\\dfrac{2\\pi}{3}+k2\\pi$ hoặc $x=-\\dfrac{2\\pi}{3}+k2\\pi$ $(k\\in\\mathbb{Z})$.\n\nCác nghiệm thuộc đoạn $[0;2\\pi]$ là $x=\\dfrac{2\\pi}{3}$ và $x=\\dfrac{4\\pi}{3}$. Vậy có $2$ nghiệm.')

tf('g12/max-min-values','Khảo sát hàm số chứa lôgarit tự nhiên','NB TH TH VD',
 r'Cho hàm số $f(x)=x^{2}-8\ln x$.',
 [r'$f^{\prime}(x)=2x-\dfrac{8}{x}$ với mọi $x>0$.',r'Hàm số $f(x)$ đồng biến trên khoảng $(0;2)$.',r'Giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[1;e]$ bằng $4-8\ln2$.',r'Đồ thị hàm số $y=f(x)$ cắt trục hoành tại đúng hai điểm.'],'TFTT',
 'a) Đúng. Hàm số có tập xác định là $(0;+\\infty)$ và $f^{\\prime}(x)=2x-\\dfrac{8}{x}$.\n\nb) Sai. $f^{\\prime}(x)=\\dfrac{2\\left(x^{2}-4\\right)}{x}<0$ khi $0<x<2$ nên hàm số nghịch biến trên khoảng $(0;2)$.\n\nc) Đúng. $f^{\\prime}(x)<0$ khi $1<x<2$ và $f^{\\prime}(x)>0$ khi $2<x<e$ nên $\\min\\limits_{[1;e]}f(x)=f(2)=4-8\\ln2$.\n\nd) Đúng. Hàm số nghịch biến trên khoảng $(0;2)$ và đồng biến trên khoảng $(2;+\\infty)$. Ta có $\\lim\\limits_{x\\to0^{+}}f(x)=+\\infty$, $\\lim\\limits_{x\\to+\\infty}f(x)=+\\infty$ và $f(2)=4-8\\ln2<0$. Do đó phương trình $f(x)=0$ có đúng một nghiệm trên mỗi khoảng $(0;2)$ và $(2;+\\infty)$.')
tf('g12/integral-applications','Tính điện năng từ công suất bằng tích phân','NB TH TH VD',
 'Trong một ngày nắng, công suất phát điện của một hệ thống điện mặt trời được mô hình hoá bởi hàm số $P(t)=3t-0{,}25t^{2}$ (kW), trong đó $t$ là số giờ tính từ $6$ giờ sáng, $0\\le t\\le12$. Điện năng (kWh) hệ thống sản xuất được từ thời điểm $t=a$ đến thời điểm $t=b$ $(0\\le a<b\\le12)$ bằng $\\displaystyle\\int_{a}^{b}P(t)dt$.',
 [r'Lúc $10$ giờ sáng, công suất của hệ thống là $8$ kW.',r'Công suất của hệ thống lớn nhất lúc $12$ giờ trưa.',r'Từ $6$ giờ sáng đến $12$ giờ trưa, hệ thống sản xuất được $54$ kWh.',r'Từ $6$ giờ sáng đến $15$ giờ, hệ thống sản xuất được hơn $80\%$ điện năng của cả ngày (từ $6$ giờ đến $18$ giờ).'],'TTFT',
 'a) Đúng. Lúc $10$ giờ thì $t=4$ và $P(4)=3\\cdot4-0{,}25\\cdot4^{2}=8$ (kW).\n\nb) Đúng. $P^{\\prime}(t)=3-0{,}5t=0\\Leftrightarrow t=6$; $P^{\\prime}(t)>0$ khi $t<6$ và $P^{\\prime}(t)<0$ khi $t>6$. Vậy $P(t)$ lớn nhất khi $t=6$, tức là lúc $12$ giờ trưa.\n\nc) Sai. Điện năng sản xuất được là $\\displaystyle\\int_{0}^{6}\\left(3t-0{,}25t^{2}\\right)dt=\\left.\\left(\\dfrac{3t^{2}}{2}-\\dfrac{t^{3}}{12}\\right)\\right|_{0}^{6}=54-18=36$ (kWh).\n\nd) Đúng. Từ $6$ giờ đến $15$ giờ, điện năng là $\\displaystyle\\int_{0}^{9}P(t)dt=121{,}5-60{,}75=60{,}75$ (kWh). Cả ngày, điện năng là $\\displaystyle\\int_{0}^{12}P(t)dt=216-144=72$ (kWh). Tỉ số là $\\dfrac{60{,}75}{72}\\approx84{,}4\\%$, lớn hơn $80\\%$.')
tf('g12/plane-equation','Xác định vị trí và độ dốc của mái hiên','NB TH TH VD',
 'Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét), mặt đất là mặt phẳng $(Oxy)$. Một mái hiên phẳng có dạng hình chữ nhật $ABCD$ với $A(0;0;3)$, $B(6;0;3)$, $D(0;4;6)$.\n\n'+H('de-1-mai-hien.svg','Mái hiên hình chữ nhật ABCD trong hệ trục Oxyz, bóng đèn E ở phía dưới mái'),
 [r'Điểm $C$ có toạ độ là $(6;4;6)$.',r'Mặt phẳng $(ABCD)$ có phương trình là $3y+4z-12=0$.',r'Góc giữa mái hiên và mặt đất lớn hơn $35^\circ$.',r'Khoảng cách từ bóng đèn ở vị trí $E(3;2;3{,}5)$ đến mái hiên bằng $1$ m.'],'TFTF',
 'a) Đúng. $ABCD$ là hình chữ nhật nên $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}=(6;0;0)+(0;4;3)=(6;4;3)$, suy ra $C(6;4;6)$.\n\nb) Sai. $\\left[\\overrightarrow{AB},\\overrightarrow{AD}\\right]=(0;-18;24)$ nên mặt phẳng $(ABCD)$ có một vectơ pháp tuyến là $\\overrightarrow{n}=(0;3;-4)$. Phương trình của $(ABCD)$ là $3y-4(z-3)=0$, tức là $3y-4z+12=0$.\n\nc) Đúng. Mặt đất có vectơ pháp tuyến $\\overrightarrow{k}=(0;0;1)$. Gọi $\\varphi$ là góc giữa mái hiên và mặt đất thì $\\cos\\varphi=\\dfrac{|-4|}{\\sqrt{3^{2}+(-4)^{2}}\\cdot1}=\\dfrac{4}{5}$, suy ra $\\varphi\\approx36{,}9^\\circ$.\n\nd) Sai. $d(E,(ABCD))=\\dfrac{|3\\cdot2-4\\cdot3{,}5+12|}{\\sqrt{3^{2}+(-4)^{2}}}=\\dfrac{4}{5}=0{,}8$ (m).')
tf('g12/conditional-probability-intro','Tính xác suất có điều kiện khi rút lần lượt','NB TH VD VD',
 r'Trong hộp có $12$ tấm thẻ cùng loại, trong đó có đúng $3$ thẻ trúng thưởng. Bạn An rút ngẫu nhiên một thẻ và không trả lại, sau đó bạn Bình rút ngẫu nhiên một thẻ trong các thẻ còn lại.',
 [r'Xác suất để An rút được thẻ trúng thưởng bằng $\dfrac{1}{3}$.',r'Biết An rút được thẻ trúng thưởng, xác suất để Bình rút được thẻ trúng thưởng bằng $\dfrac{2}{11}$.',r'Xác suất để Bình rút được thẻ trúng thưởng nhỏ hơn xác suất để An rút được thẻ trúng thưởng.',r'Biết có ít nhất một trong hai bạn rút được thẻ trúng thưởng, xác suất để cả hai bạn cùng rút được thẻ trúng thưởng bằng $\dfrac{1}{10}$.'],'FTFT',
 'Gọi $A$, $B$ lần lượt là các biến cố "An rút được thẻ trúng thưởng", "Bình rút được thẻ trúng thưởng".\n\na) Sai. $P(A)=\\dfrac{3}{12}=\\dfrac{1}{4}$.\n\nb) Đúng. Khi $A$ đã xảy ra, trong hộp còn $11$ thẻ, trong đó có $2$ thẻ trúng thưởng. Vậy $P(B\\mid A)=\\dfrac{2}{11}$.\n\nc) Sai. Theo công thức xác suất toàn phần, $P(B)=P(A)\\cdot P(B\\mid A)+P(\\overline{A})\\cdot P(B\\mid\\overline{A})=\\dfrac{1}{4}\\cdot\\dfrac{2}{11}+\\dfrac{3}{4}\\cdot\\dfrac{3}{11}=\\dfrac{1}{4}=P(A)$.\n\nd) Đúng. $P(AB)=\\dfrac{1}{4}\\cdot\\dfrac{2}{11}=\\dfrac{1}{22}$; $P(A\\cup B)=P(A)+P(B)-P(AB)=\\dfrac{1}{4}+\\dfrac{1}{4}-\\dfrac{1}{22}=\\dfrac{5}{11}$. Vì $AB\\subset A\\cup B$ nên $P(AB\\mid A\\cup B)=\\dfrac{P(AB)}{P(A\\cup B)}=\\dfrac{1}{22}:\\dfrac{5}{11}=\\dfrac{1}{10}$.')

sa('g12/review-space-geometry','Tính khoảng cách giữa hai đường thẳng chéo nhau','VD',
 r"Cho hình lăng trụ đứng $ABC.A'B'C'$ có $AB=AC=5$, $BC=6$ và $AA'=8$. Gọi $M$ là trung điểm của $BC$. Tính khoảng cách giữa hai đường thẳng $AM$ và $B'C$.",'2,4',
 H('de-1-lang-tru.svg',"Lăng trụ đứng ABC.A'B'C', M là trung điểm của BC, MH vuông góc với B'C tại H")+"\n\nTam giác $ABC$ cân tại $A$ nên $AM\\perp BC$. Mặt khác $BB'\\perp(ABC)$ nên $AM\\perp BB'$. Do đó $AM\\perp(BCC'B')$.\n\nTrong mặt phẳng $(BCC'B')$, kẻ $MH\\perp B'C$ $(H\\in B'C)$. Vì $AM\\perp(BCC'B')$ nên $AM\\perp MH$. Vậy $MH$ là đoạn vuông góc chung của $AM$ và $B'C$.\n\nTa có $B'C=\\sqrt{BC^{2}+BB'^{2}}=\\sqrt{6^{2}+8^{2}}=10$, $MC=3$ và $\\sin\\widehat{B'CB}=\\dfrac{BB'}{B'C}=\\dfrac{8}{10}$.\n\nTam giác $MHC$ vuông tại $H$ nên $MH=MC\\cdot\\sin\\widehat{B'CB}=3\\cdot\\dfrac{8}{10}=2{,}4$.")
sa('g12/derivative-real-problems','Tìm vị trí để góc nhìn lớn nhất','VDC',
 'Một màn hình cao $1{,}6$ m được gắn thẳng đứng trên tường, mép dưới $B$ của màn hình cao hơn tầm mắt người xem $0{,}9$ m. Gọi $M$ là vị trí mắt của người xem, $\\theta=\\widehat{AMB}$ là góc nhìn màn hình (hình vẽ).\n\n'+H('de-1-goc-nhin.svg','Mắt người xem ở vị trí M, màn hình AB gắn trên tường, H là hình chiếu của M trên tường')+'\n\nNgười xem đứng cách tường bao nhiêu mét thì góc nhìn $\\theta$ lớn nhất?','1,5',
 'Gọi $x$ (m) là khoảng cách từ mắt người xem đến tường, $x>0$. Ta có $HB=0{,}9$, $HA=0{,}9+1{,}6=2{,}5$ nên $\\tan\\widehat{HMA}=\\dfrac{2{,}5}{x}$, $\\tan\\widehat{HMB}=\\dfrac{0{,}9}{x}$.\n\nVì $\\theta=\\widehat{HMA}-\\widehat{HMB}$ nên\n\n$$\\tan\\theta=\\dfrac{\\dfrac{2{,}5}{x}-\\dfrac{0{,}9}{x}}{1+\\dfrac{2{,}5}{x}\\cdot\\dfrac{0{,}9}{x}}=\\dfrac{1{,}6x}{x^{2}+2{,}25}.$$\n\nVì $0^\\circ<\\theta<90^\\circ$ nên $\\theta$ lớn nhất khi $\\tan\\theta$ lớn nhất.\n\nXét hàm số $f(x)=\\dfrac{1{,}6x}{x^{2}+2{,}25}$ trên khoảng $(0;+\\infty)$. Ta có $f^{\\prime}(x)=\\dfrac{1{,}6\\left(2{,}25-x^{2}\\right)}{\\left(x^{2}+2{,}25\\right)^{2}}$, $f^{\\prime}(x)=0\\Leftrightarrow x=1{,}5$; $f^{\\prime}(x)>0$ khi $0<x<1{,}5$ và $f^{\\prime}(x)<0$ khi $x>1{,}5$.\n\nVậy góc nhìn lớn nhất khi người xem đứng cách tường $1{,}5$ m.')
sa('g12/integral-applications','Tính thể tích vật thể theo diện tích mặt cắt','VD',
 'Một khối thạch cao trang trí có mặt đáy là hình phẳng giới hạn bởi parabol $y=4-x^{2}$ và trục $Ox$ (đơn vị trên mỗi trục là đềximét). Cắt khối bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$ $(-2<x<2)$, ta được mặt cắt là một nửa hình tròn có đường kính nằm trên mặt đáy (hình vẽ).\n\n'+H('de-1-khoi-thach-cao.svg','Khối có đáy giới hạn bởi parabol y = 4 − x² và trục Ox, thiết diện vuông góc với Ox là nửa hình tròn')+'\n\nThể tích của khối thạch cao là bao nhiêu đềximét khối (làm tròn kết quả đến hàng phần mười)?','13,4',
 'Mặt cắt tại điểm có hoành độ $x$ là nửa hình tròn có đường kính $4-x^{2}$ nên có diện tích\n\n$$S(x)=\\dfrac{1}{2}\\pi\\left(\\dfrac{4-x^{2}}{2}\\right)^{2}=\\dfrac{\\pi}{8}\\left(16-8x^{2}+x^{4}\\right).$$\n\nThể tích của khối thạch cao là\n\n$$V=\\int_{-2}^{2}S(x)dx=\\dfrac{\\pi}{8}\\left.\\left(16x-\\dfrac{8x^{3}}{3}+\\dfrac{x^{5}}{5}\\right)\\right|_{-2}^{2}=\\dfrac{\\pi}{8}\\cdot\\dfrac{512}{15}=\\dfrac{64\\pi}{15}\\approx13{,}4\\ (\\text{dm}^{3}).$$')
sa('g12/line-equation-space','Tính diện tích bóng của tấm biển trên mặt đất','VDC',
 'Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét), mặt đất là mặt phẳng $(Oxy)$. Một bóng đèn (coi là một điểm) đặt tại $S(0;0;9)$. Một tấm biển hình chữ nhật cao $3$ m được dựng vuông góc với mặt đất, cạnh dưới nằm trên mặt đất và nối hai điểm $P(5;-1;0)$, $Q(5;3;0)$ (hình vẽ).\n\n'+H('de-1-bong-bien.svg','Đèn S trên trục Oz chiếu vào tấm biển hình chữ nhật dựng trên mặt đất, bóng của tấm biển là hình thang')+'\n\nKhi đèn sáng, bóng của tấm biển trên mặt đất có diện tích bằng bao nhiêu mét vuông?','12,5',
 "Hai đỉnh phía trên của tấm biển là $P'(5;-1;3)$ và $Q'(5;3;3)$. Gọi $P_{1}$, $Q_{1}$ lần lượt là bóng của $P'$, $Q'$ trên mặt đất, tức là giao điểm của các đường thẳng $SP'$, $SQ'$ với mặt phẳng $(Oxy)$.\n\n$\\overrightarrow{SP'}=(5;-1;-6)$ nên đường thẳng $SP'$ có phương trình tham số $\\begin{cases}x=5t\\\\ y=-t\\\\ z=9-6t.\\end{cases}$ Với $z=0$ thì $t=1{,}5$, suy ra $P_{1}(7{,}5;-1{,}5;0)$.\n\nTương tự, $\\overrightarrow{SQ'}=(5;3;-6)$ nên $Q_{1}(7{,}5;4{,}5;0)$.\n\nBóng của tấm biển là hình thang $PQQ_{1}P_{1}$ có hai đáy $PQ=4$, $P_{1}Q_{1}=6$ cùng song song với trục $Oy$ và chiều cao $7{,}5-5=2{,}5$.\n\nDiện tích bóng của tấm biển là $\\dfrac{(4+6)\\cdot2{,}5}{2}=12{,}5$ (m²).")
sa('g12/review-statistics-probability','Tính xác suất thắng chung cuộc','VD',
 r'Đội Xanh và đội Đỏ thi đấu với nhau nhiều ván, đội nào thắng đủ $3$ ván trước thì thắng chung cuộc và cuộc đấu dừng lại. Ván nào cũng có đội thắng, đội thua; kết quả các ván độc lập với nhau và xác suất để đội Xanh thắng mỗi ván là $0{,}6$. Tính xác suất để đội Xanh thắng chung cuộc (làm tròn kết quả đến hàng phần trăm).','0,68',
 'Đội Xanh thắng chung cuộc sau $3$, $4$ hoặc $5$ ván. Trong mỗi trường hợp, đội Xanh thắng ván cuối cùng.\n\nSau $3$ ván: đội Xanh thắng cả ba ván, xác suất là $0{,}6^{3}=0{,}216$.\n\nSau $4$ ván: trong $3$ ván đầu, đội Xanh thua đúng $1$ ván, xác suất là $C_{3}^{1}\\cdot0{,}4\\cdot0{,}6^{3}=0{,}2592$.\n\nSau $5$ ván: trong $4$ ván đầu, đội Xanh thua đúng $2$ ván, xác suất là $C_{4}^{2}\\cdot0{,}4^{2}\\cdot0{,}6^{3}=0{,}20736$.\n\nCác trường hợp trên đôi một xung khắc nên xác suất cần tìm là $0{,}216+0{,}2592+0{,}20736=0{,}68256\\approx0{,}68$.')
sa('g12/review-trig-exp-log-sequences','Tìm số tháng trả hết khoản vay','VD',
 r'Chị Hoa vay ngân hàng $500$ triệu đồng với lãi suất $0{,}8\%$ mỗi tháng, tính trên số tiền còn nợ. Cuối mỗi tháng kể từ khi vay, chị trả $12$ triệu đồng (gồm cả gốc và lãi); riêng tháng cuối cùng, chị trả hết số tiền còn lại, không quá $12$ triệu đồng. Hỏi chị Hoa trả hết nợ sau bao nhiêu tháng?','51',
 'Gọi $T_{n}$ (triệu đồng) là số tiền còn nợ sau $n$ tháng nếu tháng nào chị Hoa cũng trả $12$ triệu đồng. Ta có $T_{0}=500$ và $T_{n}=1{,}008\\cdot T_{n-1}-12$.\n\nSuy ra $T_{n}=500\\cdot1{,}008^{n}-12\\left(1+1{,}008+\\cdots+1{,}008^{n-1}\\right)=500\\cdot1{,}008^{n}-12\\cdot\\dfrac{1{,}008^{n}-1}{0{,}008}=1500-1000\\cdot1{,}008^{n}$.\n\nChị Hoa trả hết nợ khi $T_{n}\\le0\\Leftrightarrow1{,}008^{n}\\ge1{,}5\\Leftrightarrow n\\ge\\log_{1{,}008}1{,}5\\approx50{,}9$.\n\nSố nguyên dương $n$ nhỏ nhất thoả mãn là $51$. Vậy chị Hoa trả hết nợ sau $51$ tháng.')

dem={'mc':0,'tf':0,'sa':0}
ra=[]
for q in Q: dem[q['type']]+=1; ra.append({'sourceNumber':{'mc':'I.','tf':'II.','sa':'III.'}[q['type']]+str(dem[q['type']]),**q})
assert dem=={'mc':12,'tf':4,'sa':6}
de={'ma':'rhfugs','ngay_dang':'2026-12-23','lop':12,'loai':'de-luyen','slug':'de-thi-thu-tot-nghiep-thpt-so-1-toan-12','tieu_de':'Đề thi thử tốt nghiệp THPT số 1 · Toán 12','phut':90,
 'nguon':'Đề thi thử tốt nghiệp THPT môn Toán, Lemonmath soạn mới theo cấu trúc đề thi hiện hành: Phần I gồm 12 câu trắc nghiệm nhiều phương án lựa chọn, Phần II gồm 4 câu trắc nghiệm đúng sai, Phần III gồm 6 câu trắc nghiệm trả lời ngắn. Thời gian làm bài 90 phút. Thang điểm: Phần I 3 điểm (0,25 điểm/câu), Phần II 4 điểm (mỗi câu đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm), Phần III 3 điểm (0,5 điểm/câu).',
 'nguon_chan_trang':'Lemonmath','questions':ra}
json.dump(de,open('de-so-1.json','w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1)
from collections import Counter
print(dem,Counter(l for q in Q for l in q['levels']),''.join(q['answer'] for q in Q if q['type']=='mc'),[q['answer'] for q in Q if q['type']!='mc'])
