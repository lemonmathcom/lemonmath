---
title: Xác suất có điều kiện và công thức Bayes
description: Xác suất có điều kiện, công thức nhân, tính độc lập, dãy phép thử Bernoulli, công thức xác suất đầy đủ và công thức Bayes.
minutes: 55
---

:::goals
- Hiểu xác suất có điều kiện là xác suất "cập nhật" khi biết thêm thông tin.
- Dùng công thức nhân và tính độc lập để tính xác suất của các biến cố đồng thời.
- Áp dụng công thức Bernoulli cho $n$ phép thử độc lập lặp lại.
- Dùng công thức xác suất đầy đủ để tính xác suất qua nhiều "con đường", và công thức Bayes để suy ngược nguyên nhân từ kết quả.
:::

Xác suất không cố định mãi: nó thay đổi khi ta biết thêm điều gì đó. Khả năng trời mưa chiều nay là một con số, nhưng nếu bạn nhìn ra cửa sổ thấy mây đen kéo đến, con số ấy tăng lên. Bài này dạy cách tính chính xác sự thay đổi ấy, một kĩ năng mà các bác sĩ đọc kết quả xét nghiệm, các bộ lọc thư rác hay các mô hình trí tuệ nhân tạo đều dùng mỗi ngày.

Trọng tâm của bài là hai công thức đi thành cặp: công thức xác suất đầy đủ và công thức Bayes. Chúng xuất hiện trong hầu hết các đề thi Xác suất thống kê, và cũng là nơi trực giác của chúng ta hay sai nhất. Bạn sẽ thấy một xét nghiệm "chính xác $99\%$" có thể cho kết quả dương tính mà khả năng mắc bệnh thật chỉ khoảng $17\%$.

:::note Bài này trong đề cương
Ứng với phần cuối chương 1 (xác suất có điều kiện, công thức nhân, đầy đủ, Bayes, Bernoulli) của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Xác suất có điều kiện

Xác suất của $A$ khi biết $B$ đã xảy ra, kí hiệu $P(A\mid B)$, được định nghĩa bởi
$$P(A\mid B)=\frac{P(AB)}{P(B)},\qquad P(B)>0.$$
Ý nghĩa rất tự nhiên: biết $B$ đã xảy ra, không gian mẫu "co lại" thành $B$, và ta chỉ còn quan tâm phần của $A$ nằm trong $B$. Với các kết quả đồng khả năng, điều này nghĩa là
$$P(A\mid B)=\frac{\text{số kết quả thuộc cả }A\text{ và }B}{\text{số kết quả thuộc }B}.$$

:::example Gia đình có hai con
Một gia đình có hai con. Giả sử mỗi con là trai hay gái với xác suất như nhau và độc lập. Biết gia đình có ít nhất một con trai, tính xác suất cả hai con đều là trai.

**Lời giải.** Không gian mẫu (theo thứ tự sinh) là $\{TT,TG,GT,GG\}$, đồng khả năng. Gọi $B$ là "có ít nhất một con trai", $B=\{TT,TG,GT\}$; $A$ là "hai con trai", $A=\{TT\}$. Do đó
$$P(A\mid B)=\frac{P(AB)}{P(B)}=\frac{1/4}{3/4}=\frac13.$$
Vậy xác suất là $\frac13$, không phải $\frac12$ như nhiều người đoán. Lí do: thông tin "ít nhất một trai" chỉ loại đi $GG$, còn lại ba khả năng, trong đó chỉ một là hai trai. Nếu thông tin là "con đầu là trai" thì đáp số mới là $\frac12$.
:::

## Công thức nhân và tính độc lập

Viết lại định nghĩa, ta được **công thức nhân**:
$$P(AB)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A).$$
Với nhiều biến cố, $P(A_1A_2\cdots A_n)=P(A_1)\,P(A_2\mid A_1)\,P(A_3\mid A_1A_2)\cdots$. Đây là cách tự nhiên để tính xác suất của một chuỗi sự kiện xảy ra lần lượt, như rút liên tiếp nhiều lá bài không hoàn lại.

Hai biến cố $A$, $B$ gọi là **độc lập** nếu việc biết $B$ không làm thay đổi xác suất của $A$, tức $P(A\mid B)=P(A)$, hay tương đương
$$P(AB)=P(A)\,P(B).$$
Nếu $A$, $B$ độc lập thì các cặp $\left(A,\overline{B}\right)$, $\left(\overline{A},B\right)$, $\left(\overline{A},\overline{B}\right)$ cũng độc lập. Hãy phân biệt rõ hai khái niệm hay bị nhầm: **xung khắc** là $P(AB)=0$ (không thể cùng xảy ra), còn **độc lập** là $P(AB)=P(A)P(B)$ (không ảnh hưởng nhau). Hai biến cố xung khắc với xác suất dương thì không bao giờ độc lập, vì biết cái này xảy ra là biết chắc cái kia không xảy ra.

:::example Độ tin cậy của một mạch điện
Một mạch gồm hai linh kiện $1$, $2$ mắc song song, rồi cụm này mắc nối tiếp với linh kiện $3$. Các linh kiện hỏng độc lập với nhau, và xác suất hoạt động tốt lần lượt là $0{,}9$; $0{,}8$; $0{,}95$. Tính xác suất mạch hoạt động.

**Lời giải.** Cụm song song hoạt động khi ít nhất một linh kiện tốt; nó hỏng chỉ khi cả hai cùng hỏng, xác suất $0{,}1\cdot0{,}2=0{,}02$. Vậy cụm song song tốt với xác suất $0{,}98$.

Mạch nối tiếp hoạt động khi cả cụm song song và linh kiện $3$ đều tốt. Do độc lập,
$$P=0{,}98\cdot0{,}95=0{,}931.$$
Vậy mạch hoạt động với xác suất $0{,}931$. Quy tắc dễ nhớ: nối tiếp thì nhân các xác suất **tốt**, song song thì nhân các xác suất **hỏng**. Đây là lí do các hệ thống quan trọng như máy bay luôn có linh kiện dự phòng mắc song song.
:::

## Dãy phép thử Bernoulli

Giả sử ta lặp lại $n$ lần, độc lập, một phép thử chỉ có hai kết quả: "thành công" với xác suất $p$ và "thất bại" với xác suất $q=1-p$. Xác suất để có đúng $k$ lần thành công là
$$P_n(k)=C_n^k\,p^k\,q^{n-k},\qquad k=0,1,\dots,n.$$
Công thức có hai phần dễ hiểu: $p^kq^{n-k}$ là xác suất của một dãy cụ thể có $k$ thành công, còn $C_n^k$ là số cách chọn vị trí cho $k$ thành công ấy.

Số lần thành công có khả năng nhất $k_0$ thoả $(n+1)p-1\leq k_0\leq(n+1)p$. Khi $(n+1)p$ không nguyên, $k_0$ là phần nguyên của nó.

:::example Đoán bừa một bài trắc nghiệm
Một bài trắc nghiệm có $10$ câu, mỗi câu $4$ phương án với đúng một phương án đúng. Một bạn không học bài, đoán bừa cả $10$ câu. Tính xác suất bạn ấy đúng ít nhất $5$ câu, và số câu đúng có khả năng nhất.

**Lời giải.** Mỗi câu là một phép thử Bernoulli với $p=\frac14$, $q=\frac34$, $n=10$. Do đó
$$P(\geq5)=\sum_{k=5}^{10}C_{10}^k\left(\frac14\right)^k\left(\frac34\right)^{10-k}\approx0{,}078.$$
Số câu đúng có khả năng nhất: $(n+1)p=\frac{11}4=2{,}75$, nên $k_0=2$, với $P_{10}(2)=C_{10}^2\cdot\frac{1}{16}\cdot\left(\frac34\right)^8\approx0{,}28$.

Vậy khả năng đạt từ $5$ câu trở lên chỉ khoảng $7{,}8\%$, và nhiều khả năng nhất là đúng $2$ câu. Con số này là lời nhắc nhẹ nhàng rằng không có chiến thuật đoán nào thay được việc học.
:::

## Công thức xác suất đầy đủ và công thức Bayes

Giả sử $H_1,\dots,H_n$ là một hệ đầy đủ (mỗi lần thử có đúng một $H_i$ xảy ra), thường được gọi là các **giả thuyết**. Biến cố $A$ có thể xảy ra "qua" bất kì giả thuyết nào. **Công thức xác suất đầy đủ** cộng xác suất qua mọi con đường:
$$P(A)=\sum_{i=1}^nP(H_i)\,P(A\mid H_i).$$
Biết $A$ đã xảy ra, ta muốn biết nó "đến từ" giả thuyết nào. **Công thức Bayes** trả lời:
$$P(H_k\mid A)=\frac{P(H_k)\,P(A\mid H_k)}{P(A)}.$$
Các xác suất $P(H_i)$ gọi là xác suất **tiên nghiệm** (trước khi có thông tin), còn $P(H_k\mid A)$ là xác suất **hậu nghiệm** (sau khi biết $A$). Bayes chính là quy tắc cập nhật niềm tin khi có bằng chứng mới.

Một cách trình bày giúp bạn không nhầm: vẽ **cây xác suất**. Các nhánh đầu là các giả thuyết với $P(H_i)$, các nhánh sau là $A$ với $P(A\mid H_i)$. Xác suất đầy đủ là tổng các tích dọc những nhánh dẫn đến $A$; Bayes là tỉ lệ của một nhánh trong tổng ấy.

:::example Sản phẩm lỗi đến từ phân xưởng nào
Một nhà máy có ba phân xưởng làm ra lần lượt $50\%$, $30\%$, $20\%$ tổng số sản phẩm, với tỉ lệ phế phẩm tương ứng $2\%$, $3\%$, $4\%$. Lấy ngẫu nhiên một sản phẩm của nhà máy. Tính xác suất đó là phế phẩm. Nếu sản phẩm lấy ra là phế phẩm, tính xác suất nó do phân xưởng thứ ba làm ra.

**Lời giải.** Gọi $H_i$ là "sản phẩm do phân xưởng $i$ làm ra", $A$ là "phế phẩm". Theo công thức đầy đủ,
$$P(A)=0{,}5\cdot0{,}02+0{,}3\cdot0{,}03+0{,}2\cdot0{,}04=0{,}010+0{,}009+0{,}008=0{,}027.$$
Theo công thức Bayes,
$$P(H_3\mid A)=\frac{0{,}2\cdot0{,}04}{0{,}027}=\frac{0{,}008}{0{,}027}\approx0{,}296.$$
Vậy tỉ lệ phế phẩm chung là $2{,}7\%$, và một phế phẩm có khoảng $29{,}6\%$ khả năng đến từ phân xưởng ba. Để ý: phân xưởng ba chỉ làm $20\%$ sản phẩm, nhưng chiếm gần $30\%$ phế phẩm, vì tỉ lệ lỗi của nó cao nhất.
:::

:::example Đọc kết quả xét nghiệm
Một bệnh có tỉ lệ mắc $1\%$ trong cộng đồng. Một xét nghiệm cho kết quả dương tính ở $99\%$ người mắc bệnh, và dương tính nhầm ở $5\%$ người không mắc. Một người làm xét nghiệm và nhận kết quả dương tính. Tính xác suất người đó thật sự mắc bệnh.

**Lời giải.** Gọi $B$ là "mắc bệnh", $D$ là "dương tính". Ta có $P(B)=0{,}01$, $P(D\mid B)=0{,}99$, $P\left(D\mid\overline{B}\right)=0{,}05$. Theo công thức đầy đủ,
$$P(D)=0{,}01\cdot0{,}99+0{,}99\cdot0{,}05=0{,}0099+0{,}0495=0{,}0594.$$
Theo Bayes,
$$P(B\mid D)=\frac{0{,}0099}{0{,}0594}\approx0{,}167.$$
Vậy dù xét nghiệm "nhạy" đến $99\%$, người có kết quả dương tính chỉ có khoảng $17\%$ khả năng mắc bệnh. Lí do: bệnh hiếm, nên trong $10\,000$ người có khoảng $99$ người bệnh dương tính đúng, nhưng có tới khoảng $495$ người khoẻ dương tính nhầm. Đây là lí do bác sĩ luôn cho làm thêm xét nghiệm khẳng định.
:::

:::graph Với bệnh hiếm, phần lớn kết quả dương tính là dương tính nhầm: xác suất mắc bệnh khi dương tính theo tỉ lệ mắc trong cộng đồng
alt: Đồ thị tăng từ 0 khi tỉ lệ mắc bằng 0, đạt khoảng 0,17 tại tỉ lệ mắc 1% và khoảng 0,68 tại tỉ lệ 10%, rồi tiến dần đến 1
x: 0..0.3
y: 0..1
plot: 0.99*x/(0.99*x+0.05*(1-x)) ; 0..0.3
point: (0.01, 0.1667) "1%"
point: (0.1, 0.6875) "10%"
:::

## Các dạng bài thường gặp trong đề thi

Câu xác suất có điều kiện thường là câu thứ hai của đề, và chiếm nhiều điểm. Việc quan trọng nhất là nhận ra câu hỏi thuộc loại "xuôi" (tính xác suất của kết quả) hay "ngược" (biết kết quả, hỏi nguyên nhân).

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Xác suất có điều kiện trực tiếp | "biết rằng", "nếu đã" | thu hẹp không gian mẫu, hoặc dùng $\frac{P(AB)}{P(B)}$ |
| Chuỗi sự kiện liên tiếp | "lần lượt", "không hoàn lại" | công thức nhân |
| Hệ thống, các xạ thủ độc lập | "độc lập", nối tiếp, song song | nhân các xác suất; "ít nhất một" qua biến cố đối |
| Lặp lại phép thử giống nhau | $n$ lần, cùng xác suất $p$ | công thức Bernoulli |
| Kết quả qua nhiều nguồn | nhiều máy, nhiều hộp, chuyển bi giữa các hộp | chọn hệ đầy đủ, công thức xác suất đầy đủ |
| Biết kết quả, hỏi nguồn | "biết sản phẩm là phế phẩm, tính xác suất nó do..." | công thức Bayes, dùng lại $P(A)$ vừa tính |

:::example Chuyển bi giữa hai hộp (đề thi)
Hộp I có $3$ bi trắng và $2$ bi đen; hộp II có $4$ bi trắng và $1$ bi đen. Lấy ngẫu nhiên một bi từ hộp I bỏ sang hộp II, rồi từ hộp II lấy ngẫu nhiên một bi.
a) Tính xác suất bi lấy ra ở lần sau là bi trắng.
b) Biết bi lấy ra ở lần sau là bi trắng, tính xác suất bi đã chuyển sang là bi đen.

**Lời giải.** Hệ đầy đủ là màu bi được chuyển: $H_1$ "chuyển bi trắng", $P(H_1)=\frac35$; $H_2$ "chuyển bi đen", $P(H_2)=\frac25$. Sau khi chuyển, hộp II có $6$ bi.

a) Nếu chuyển bi trắng, hộp II có $5$ trắng; nếu chuyển bi đen, hộp II có $4$ trắng. Gọi $A$ là "lấy được bi trắng":
$$P(A)=\frac35\cdot\frac56+\frac25\cdot\frac46=\frac{15}{30}+\frac8{30}=\frac{23}{30}.$$
b) Theo Bayes,
$$P(H_2\mid A)=\frac{\frac25\cdot\frac46}{\frac{23}{30}}=\frac{8/30}{23/30}=\frac8{23}\approx0{,}348.$$
Vậy hai đáp số là $\frac{23}{30}$ và $\frac8{23}$. Trước khi biết kết quả, khả năng đã chuyển bi đen là $\frac25=0{,}4$; biết lấy ra bi trắng, khả năng ấy giảm còn khoảng $0{,}35$, đúng như trực giác.
:::

:::example Ba xạ thủ độc lập (đề thi)
Ba xạ thủ độc lập cùng bắn vào một mục tiêu, mỗi người một viên, với xác suất trúng lần lượt $0{,}7$; $0{,}8$; $0{,}9$. Tính xác suất có đúng hai viên trúng, và xác suất mục tiêu bị trúng ít nhất một viên.

**Lời giải.** "Đúng hai viên trúng" gồm ba trường hợp xung khắc, tuỳ người bắn trượt:
$$P=0{,}7\cdot0{,}8\cdot0{,}1+0{,}7\cdot0{,}2\cdot0{,}9+0{,}3\cdot0{,}8\cdot0{,}9=0{,}056+0{,}126+0{,}216=0{,}398.$$
"Ít nhất một viên trúng": biến cố đối là cả ba trượt, xác suất $0{,}3\cdot0{,}2\cdot0{,}1=0{,}006$, nên
$$P=1-0{,}006=0{,}994.$$
Vậy hai xác suất là $0{,}398$ và $0{,}994$. Chú ý: ở đây ba xác suất trúng khác nhau, nên không dùng được công thức Bernoulli; phải liệt kê từng trường hợp.
:::

## Thuật ngữ

:::terms
- xác suất có điều kiện | conditional probability
- công thức nhân | multiplication rule
- độc lập | independent
- dãy phép thử Bernoulli | Bernoulli trials
- công thức xác suất đầy đủ | law of total probability
- công thức Bayes | Bayes' formula
- xác suất tiên nghiệm | prior probability
- xác suất hậu nghiệm | posterior probability
- dương tính giả | false positive
- cây xác suất | probability tree
:::

## Tóm tắt

- $P(A\mid B)=\frac{P(AB)}{P(B)}$; công thức nhân $P(AB)=P(B)P(A\mid B)$.
- Độc lập: $P(AB)=P(A)P(B)$; khác hẳn xung khắc.
- Bernoulli: $P_n(k)=C_n^kp^kq^{n-k}$ cho $n$ phép thử độc lập cùng xác suất $p$.
- Đầy đủ: $P(A)=\sum P(H_i)P(A\mid H_i)$; Bayes: $P(H_k\mid A)=\frac{P(H_k)P(A\mid H_k)}{P(A)}$.

## Luyện tập

Với các bài có nhiều "nguồn", bạn hãy vẽ cây xác suất trước khi viết công thức. Cây giúp bạn thấy ngay hệ đầy đủ và các xác suất điều kiện cần dùng.

:::exercise
Cho $P(A)=0{,}6$, $P(B)=0{,}5$, $P(AB)=0{,}3$. Tính $P(A\mid B)$ và $P(B\mid A)$. Hai biến cố $A$, $B$ có độc lập không?

::hint
**Kiến thức:** định nghĩa xác suất có điều kiện; tiêu chuẩn độc lập $P(AB)=P(A)P(B)$.

**Gợi ý các bước:**
1. Chia $P(AB)$ cho $P(B)$, rồi cho $P(A)$.
2. So sánh $P(AB)$ với $P(A)P(B)$.

::solution
$P(A\mid B)=\frac{0{,}3}{0{,}5}=0{,}6$ và $P(B\mid A)=\frac{0{,}3}{0{,}6}=0{,}5$. Vì $P(A)P(B)=0{,}3=P(AB)$, hai biến cố độc lập; điều này khớp với $P(A\mid B)=P(A)$.

**Đáp số.** $0{,}6$; $0{,}5$; độc lập.
:::

:::exercise
Rút lần lượt hai lá bài, không hoàn lại, từ một bộ bài $52$ lá. Tính xác suất cả hai lá đều là át.

::hint
**Kiến thức:** công thức nhân với xác suất có điều kiện.

**Gợi ý các bước:**
1. Lá đầu là át: $\frac4{52}$.
2. Biết lá đầu là át, lá sau là át: $\frac3{51}$.

::solution
$$P=\frac4{52}\cdot\frac3{51}=\frac{12}{2652}=\frac1{221}\approx0{,}0045.$$

**Đáp số.** $\dfrac1{221}$.
:::

:::exercise
Tung một đồng xu cân đối $6$ lần. Tính xác suất được đúng $3$ lần ngửa.

::hint
**Kiến thức:** công thức Bernoulli với $n=6$, $p=\frac12$.

**Gợi ý các bước:**
1. Viết $P_6(3)=C_6^3\left(\frac12\right)^6$.
2. Tính $C_6^3=20$.

::solution
$$P_6(3)=C_6^3\left(\frac12\right)^3\left(\frac12\right)^3=\frac{20}{64}=\frac5{16}.$$

**Đáp số.** $\dfrac5{16}$.
:::

:::exercise
Ba linh kiện hoạt động độc lập, mỗi linh kiện tốt với xác suất $0{,}9$. Tính xác suất hệ hoạt động nếu ba linh kiện mắc nối tiếp, và nếu chúng mắc song song.

::hint
**Kiến thức:** nối tiếp tốt khi mọi linh kiện tốt; song song tốt khi ít nhất một linh kiện tốt.

**Gợi ý các bước:**
1. Nối tiếp: nhân các xác suất tốt.
2. Song song: $1$ trừ tích các xác suất hỏng.

::solution
Nối tiếp: $0{,}9^3=0{,}729$. Song song: $1-0{,}1^3=0{,}999$.

**Đáp số.** $0{,}729$ và $0{,}999$.
:::

:::exercise
Một xạ thủ có $3$ viên đạn, bắn lần lượt vào mục tiêu cho đến khi trúng hoặc hết đạn. Xác suất trúng mỗi lần là $0{,}6$, độc lập. Tính xác suất xạ thủ phải dùng hết $3$ viên.

::hint
**Kiến thức:** phải dùng viên thứ ba khi hai viên đầu đều trượt.

**Gợi ý các bước:**
1. Viên thứ ba được bắn khi và chỉ khi hai viên đầu trượt.
2. Nhân hai xác suất trượt.

::solution
Xạ thủ dùng hết đạn khi hai viên đầu đều trượt (viên thứ ba trúng hay trượt thì cũng đã bắn). Do đó $P=0{,}4\cdot0{,}4=0{,}16$.

**Đáp số.** $0{,}16$.
:::

:::exercise
Máy $A$ làm ra $60\%$ sản phẩm với tỉ lệ lỗi $1\%$; máy $B$ làm ra $40\%$ với tỉ lệ lỗi $2{,}5\%$. Lấy ngẫu nhiên một sản phẩm thì thấy bị lỗi. Tính xác suất nó do máy $A$ làm ra.

::hint
**Kiến thức:** xác suất đầy đủ rồi Bayes.

**Gợi ý các bước:**
1. $P(\text{lỗi})=0{,}6\cdot0{,}01+0{,}4\cdot0{,}025$.
2. Chia phần của máy $A$ cho tổng.

::solution
$P(\text{lỗi})=0{,}006+0{,}010=0{,}016$. Theo Bayes, $P(A\mid\text{lỗi})=\frac{0{,}006}{0{,}016}=0{,}375$. Dù máy $A$ làm nhiều sản phẩm hơn, phần lớn sản phẩm lỗi lại đến từ máy $B$.

**Đáp số.** $0{,}375$.
:::

:::exercise
Ở một hộp thư, $40\%$ thư là thư rác. Cụm từ "khuyến mãi khủng" xuất hiện trong $30\%$ thư rác và trong $2\%$ thư thường. Một thư mới có chứa cụm từ này. Tính xác suất nó là thư rác.

::hint
**Kiến thức:** công thức Bayes với hai giả thuyết "rác" và "thường".

**Gợi ý các bước:**
1. Tính xác suất một thư có cụm từ đó.
2. Lấy phần của thư rác chia cho tổng.

::solution
$P(\text{có cụm từ})=0{,}4\cdot0{,}3+0{,}6\cdot0{,}02=0{,}12+0{,}012=0{,}132$. Do đó
$$P(\text{rác}\mid\text{có cụm từ})=\frac{0{,}12}{0{,}132}\approx0{,}909.$$
Đây chính là nguyên lí của bộ lọc thư rác Bayes: mỗi từ là một bằng chứng cập nhật xác suất.

**Đáp số.** Khoảng $0{,}91$.
:::

:::exercise
Tỉ lệ nảy mầm của một loại hạt giống là $80\%$. Gieo $5$ hạt. Tính xác suất có ít nhất $4$ hạt nảy mầm.

::hint
**Kiến thức:** công thức Bernoulli, cộng hai trường hợp $k=4$ và $k=5$.

**Gợi ý các bước:**
1. $P_5(4)=C_5^4(0{,}8)^4(0{,}2)$.
2. $P_5(5)=(0{,}8)^5$.

::solution
$$P=5\cdot0{,}8^4\cdot0{,}2+0{,}8^5=0{,}4096+0{,}32768=0{,}73728.$$

**Đáp số.** Khoảng $0{,}737$.
:::

:::exercise Vận dụng
Với xét nghiệm ở ví dụ đọc kết quả xét nghiệm (tỉ lệ mắc $1\%$, dương tính đúng $99\%$, dương tính nhầm $5\%$), một người làm xét nghiệm hai lần, hai lần cho kết quả độc lập với nhau khi biết tình trạng bệnh, và cả hai lần đều dương tính. Tính xác suất người đó mắc bệnh.

::hint
**Kiến thức:** Bayes với bằng chứng là "hai lần dương tính"; khi biết tình trạng bệnh, hai lần độc lập nên nhân xác suất.

**Gợi ý các bước:**
1. $P(\text{hai lần dương}\mid\text{bệnh})=0{,}99^2$; $P(\text{hai lần dương}\mid\text{khoẻ})=0{,}05^2$.
2. Áp dụng Bayes.

::solution
$$P(\text{bệnh}\mid\text{hai lần dương})=\frac{0{,}01\cdot0{,}99^2}{0{,}01\cdot0{,}99^2+0{,}99\cdot0{,}05^2}=\frac{0{,}009801}{0{,}009801+0{,}002475}\approx0{,}798.$$
Chỉ thêm một lần xét nghiệm, xác suất đã tăng từ khoảng $17\%$ lên khoảng $80\%$. Đó là lí do các quy trình chẩn đoán luôn có bước xét nghiệm lại.

**Đáp số.** Khoảng $0{,}80$.
:::

:::exercise Thử thách
Trong một trò chơi truyền hình có ba cánh cửa: sau một cửa là ô tô, sau hai cửa còn lại là dê. Bạn chọn cửa số $1$. Người dẫn chương trình, biết ô tô ở đâu, mở một trong hai cửa còn lại có dê (nếu cả hai đều có dê thì chọn ngẫu nhiên), giả sử mở cửa số $3$. Bạn được phép đổi sang cửa số $2$. Có nên đổi không?

::hint
**Kiến thức:** Bayes với ba giả thuyết "ô tô ở cửa $i$" và bằng chứng "người dẫn mở cửa $3$".

**Gợi ý các bước:**
1. Tính $P(\text{mở cửa }3\mid\text{ô tô ở cửa }i)$ với $i=1,2,3$: lần lượt $\frac12$, $1$, $0$.
2. Áp dụng Bayes để tìm $P(\text{ô tô ở cửa }2\mid\text{mở cửa }3)$.

::solution
Tiên nghiệm mỗi cửa là $\frac13$. Gọi $M$ là "người dẫn mở cửa $3$". Ta có $P(M)=\frac13\cdot\frac12+\frac13\cdot1+\frac13\cdot0=\frac12$. Do đó
$$P(\text{ô tô ở cửa }2\mid M)=\frac{\frac13\cdot1}{\frac12}=\frac23,\qquad P(\text{ô tô ở cửa }1\mid M)=\frac{\frac13\cdot\frac12}{\frac12}=\frac13.$$
Đổi cửa thắng với xác suất $\frac23$, gấp đôi giữ nguyên. Trực giác "còn hai cửa nên mỗi cửa một nửa" sai, vì người dẫn không mở cửa ngẫu nhiên: hành động của họ mang thông tin.

**Đáp số.** Nên đổi; xác suất thắng là $\dfrac23$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với $P(B)>0$, xác suất có điều kiện $P(A\mid B)$ bằng
A. $\dfrac{P(AB)}{P(A)}$.
B. $P(A)P(B)$.
C. $\dfrac{P(AB)}{P(B)}$.
D. $P(A)+P(B)-P(AB)$.
::key C
Đây là định nghĩa: chia xác suất phần chung cho xác suất của biến cố đã biết.

::mc TH
$A$, $B$ độc lập với $P(A)=0{,}4$, $P(B)=0{,}5$. Khi đó $P(A+B)$ bằng
A. $0{,}9$.
B. $0{,}7$.
C. $0{,}2$.
D. $0{,}6$.
::key B
$P(AB)=0{,}2$ nên $P(A+B)=0{,}4+0{,}5-0{,}2=0{,}7$.

::mc TH
Tung một đồng xu cân đối $4$ lần. Xác suất được đúng $2$ lần ngửa là
A. $\dfrac12$.
B. $\dfrac14$.
C. $\dfrac38$.
D. $\dfrac{5}{16}$.
::key C
$C_4^2\left(\frac12\right)^4=\frac6{16}=\frac38$.

::mc VD
Hai hộp giống nhau: hộp I có $2$ bi đỏ, $3$ bi xanh; hộp II có $4$ bi đỏ, $1$ bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi. Xác suất được bi đỏ là
A. $\dfrac35$.
B. $\dfrac12$.
C. $\dfrac25$.
D. $\dfrac45$.
::key A
$\frac12\cdot\frac25+\frac12\cdot\frac45=\frac15+\frac25=\frac35$.

::tf NB TH TH VD
Một kho có $70\%$ sản phẩm của nhà cung cấp $X$ (tỉ lệ lỗi $2\%$) và $30\%$ của nhà cung cấp $Y$ (tỉ lệ lỗi $5\%$). Lấy ngẫu nhiên một sản phẩm. Xét tính đúng sai của các mệnh đề sau:
a) Hai biến cố "sản phẩm của $X$" và "sản phẩm của $Y$" tạo thành một hệ đầy đủ.
b) Xác suất sản phẩm bị lỗi là $0{,}035$.
c) Xác suất sản phẩm bị lỗi là $0{,}029$.
d) Biết sản phẩm bị lỗi, xác suất nó của $Y$ lớn hơn $0{,}5$.
::key Đ S Đ Đ
a) Đúng: mỗi sản phẩm thuộc đúng một nhà cung cấp. b) Sai. c) Đúng: $0{,}7\cdot0{,}02+0{,}3\cdot0{,}05=0{,}014+0{,}015=0{,}029$. d) Đúng: $\frac{0{,}015}{0{,}029}\approx0{,}517$.

::sa TH
Rút lần lượt không hoàn lại $2$ sản phẩm từ hộp có $8$ chính phẩm và $2$ phế phẩm. Tính xác suất cả hai đều là chính phẩm (làm tròn đến hàng phần trăm).
::key 0,62
$\frac8{10}\cdot\frac79=\frac{56}{90}\approx0{,}62$.

::sa VD
Một bạn trả lời ngẫu nhiên $5$ câu hỏi đúng–sai. Tính xác suất bạn ấy trả lời đúng ít nhất $4$ câu (làm tròn đến hàng phần trăm).
::key 0,19
$\left(C_5^4+C_5^5\right)\left(\frac12\right)^5=\frac6{32}=0{,}1875\approx0{,}19$.
:::
