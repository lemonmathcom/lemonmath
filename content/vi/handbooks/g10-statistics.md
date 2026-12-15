---
title: Số đặc trưng của mẫu số liệu
slug: so-dac-trung-mau-so-lieu-lop-10
grade: 10
chapter: statistics
description: Tóm tắt lí thuyết số gần đúng, sai số và các số đặc trưng của mẫu số liệu lớp 10, tám dạng toán có lời giải mẫu và bài luyện tập.
minutes: 130
---

:::goals
- Tính sai số tuyệt đối, sai số tương đối; quy tròn số và viết số quy tròn của một số gần đúng khi biết độ chính xác.
- Tìm số trung bình cộng, trung vị, các tứ phân vị và mốt của mẫu số liệu, kể cả mẫu cho bằng bảng tần số.
- Tính khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn và phát hiện giá trị ngoại lệ.
- So sánh hai mẫu số liệu và chọn số đặc trưng phù hợp với một tình huống thực tế.
- Giải bài toán ngược: tìm giá trị còn thiếu, tính lại các số đặc trưng khi số liệu thay đổi.
:::

Mỗi ngày bạn gặp rất nhiều con số: điểm trung bình của lớp, cân nặng ghi trên gói bánh, thời gian chạy $100$ m trong giờ thể dục. Gần như con số nào cũng là số gần đúng, và gần như bảng số liệu nào cũng quá dài để đọc hết. Chương này cho bạn hai thứ: biết một con số đáng tin đến đâu, và biết tóm cả một bảng số liệu dài bằng vài con số, một con số nói "trung tâm ở đâu", một con số nói "các giá trị trải rộng đến mức nào".

Bạn đọc phần Kiến thức cần nhớ trước, chậm thôi, vì nhiều lỗi trong chương này đến từ một quy ước nhỏ bị quên (chia cho $n$ hay $n-1$, có tính trung vị vào nửa dưới hay không). Sau đó bạn đi qua từng dạng toán: đọc phương pháp, theo dõi ví dụ mẫu và để ý cách trình bày. Cuối cùng, tự làm phần luyện tập ra giấy, chỉ mở gợi ý khi thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình.

## Kiến thức cần nhớ

### 1. Số gần đúng và sai số

:::definition Sai số tuyệt đối, độ chính xác, sai số tương đối
Gọi $a$ là giá trị đúng, $\bar{a}$ là một số gần đúng của $a$.
- **Sai số tuyệt đối**: $\Delta_{\bar a}=|a-\bar{a}|$.
- Nếu $\Delta_{\bar a}\le d$ thì $d$ gọi là **độ chính xác** của $\bar a$, ta viết $a=\bar{a}\pm d$, nghĩa là $\bar a-d\le a\le\bar a+d$.
- **Sai số tương đối**: $\delta_{\bar a}=\dfrac{\Delta_{\bar a}}{|\bar a|}\le\dfrac{d}{|\bar a|}$, thường viết dưới dạng phần trăm.
:::

Thường ta không biết $a$, nên không tính được $\Delta_{\bar a}$; ta chỉ biết một độ chính xác $d$. Khi biết $a$ nằm trong đoạn $[m; M]$, ta chọn $\bar a=\dfrac{m+M}{2}$ và $d=\dfrac{M-m}{2}$. Muốn so sánh độ chính xác của hai phép đo khác nhau (khác đại lượng, khác độ lớn), ta so sánh sai số tương đối, không so sánh $d$.

:::theorem Quy tròn số
Quy tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó; nhỏ hơn $5$ thì giữ nguyên, từ $5$ trở lên thì cộng $1$ vào chữ số của hàng quy tròn. Sai số tuyệt đối do quy tròn không vượt quá **nửa đơn vị** của hàng quy tròn.
:::

Hai câu hỏi hay gặp đi theo hai hướng ngược nhau:

| Cho gì | Làm gì |
|---|---|
| Một số đã biết và độ chính xác $d$ | Quy tròn số đó đến hàng của chữ số khác $0$ đầu tiên (tính từ trái) của $d$ |
| Số gần đúng $\bar a$ với độ chính xác $d$ | Viết số quy tròn của $\bar a$: quy tròn đến hàng thấp nhất mà $d$ nhỏ hơn một đơn vị của hàng đó |

### 2. Các số đặc trưng đo xu thế trung tâm

:::definition Số trung bình cộng
Mẫu số liệu $x_1, x_2, \dots, x_n$ có số trung bình cộng
$$\bar{x}=\frac{x_1+x_2+\cdots+x_n}{n}.$$
Với bảng tần số (giá trị $x_i$ có tần số $n_i$, $n=n_1+\cdots+n_k$): $\bar{x}=\dfrac{n_1x_1+n_2x_2+\cdots+n_kx_k}{n}$.
:::

Hệ quả rất hay dùng: **tổng các giá trị $=n\cdot\bar x$**. Từ đó tính được trung bình chung của hai nhóm, hay tìm một giá trị còn thiếu.

:::definition Trung vị, tứ phân vị, mốt
Sắp xếp mẫu số liệu theo thứ tự không giảm.
- **Trung vị** $M_e$: giá trị chính giữa nếu $n$ lẻ; trung bình cộng của hai giá trị chính giữa nếu $n$ chẵn.
- **Tứ phân vị**: $Q_2=M_e$; $Q_1$ là trung vị của nửa số liệu bên dưới $Q_2$; $Q_3$ là trung vị của nửa số liệu bên trên $Q_2$. Khi $n$ lẻ, **không** tính $M_e$ vào hai nửa.
- **Mốt** $M_o$: giá trị có tần số lớn nhất (một mẫu có thể có nhiều mốt).
:::

Với bảng tần số, ta cộng dồn tần số (tần số tích luỹ) để biết giá trị thứ $k$ trong dãy đã sắp xếp là bao nhiêu.

| Số đặc trưng | Dùng khi |
|---|---|
| $\bar x$ | Số liệu không có giá trị bất thường, mọi giá trị đều quan trọng |
| $M_e$ | Số liệu có giá trị bất thường hoặc lệch hẳn về một phía |
| $M_o$ | Cần giá trị gặp nhiều nhất, hoặc số liệu không phải là số |

### 3. Các số đặc trưng đo độ phân tán

:::definition Khoảng biến thiên, khoảng tứ phân vị, giá trị ngoại lệ
- **Khoảng biến thiên**: $R=x_{\max}-x_{\min}$.
- **Khoảng tứ phân vị**: $\Delta_Q=Q_3-Q_1$, độ rộng của nửa số liệu ở giữa.
- Giá trị $x$ là **giá trị ngoại lệ** nếu $x<Q_1-1{,}5\,\Delta_Q$ hoặc $x>Q_3+1{,}5\,\Delta_Q$.
:::

$R$ chỉ dùng hai giá trị ở hai đầu nên rất nhạy với giá trị bất thường; $\Delta_Q$ bỏ qua một phần tư số liệu ở mỗi đầu nên ổn định hơn.

:::definition Phương sai và độ lệch chuẩn
Mẫu số liệu $x_1, \dots, x_n$ có số trung bình $\bar x$ có **phương sai**
$$s^2=\frac{(x_1-\bar{x})^2+\cdots+(x_n-\bar{x})^2}{n}=\frac{x_1^2+\cdots+x_n^2}{n}-\bar{x}^2$$
và **độ lệch chuẩn** $s=\sqrt{s^2}$. Với bảng tần số: $s^2=\dfrac{n_1x_1^2+\cdots+n_kx_k^2}{n}-\bar x^2$.
:::

Vì sao bình phương? Vì các độ lệch $x_i-\bar x$ có tổng bằng $0$, lấy trung bình trực tiếp sẽ luôn ra $0$. Vì sao cần thêm $s$? Vì $s^2$ có đơn vị là bình phương đơn vị của số liệu, còn $s$ có cùng đơn vị nên dễ diễn giải. $s$ (hoặc $\Delta_Q$) càng nhỏ thì số liệu càng đồng đều. Trong chương trình này phương sai **chia cho $n$**.

Nhận xét: cộng cùng một số $c$ vào mọi giá trị thì $\bar x$ tăng thêm $c$, còn $R$, $\Delta_Q$, $s^2$, $s$ không đổi (vì mọi độ lệch giữ nguyên).

## Các dạng toán thường gặp

### Dạng 1. Sai số tuyệt đối, độ chính xác, sai số tương đối

**Phương pháp.**
1. Biết giá trị đúng $a$: tính $\Delta_{\bar a}=|a-\bar a|$ rồi $\delta_{\bar a}=\dfrac{\Delta_{\bar a}}{|\bar a|}$.
2. Chỉ biết độ chính xác $d$: dùng $\delta_{\bar a}\le\dfrac{d}{|\bar a|}$.
3. So sánh hai phép đo: phép đo có sai số tương đối nhỏ hơn thì chính xác hơn.

:::example Phân số và hai phép đo
a) Tính sai số tuyệt đối và sai số tương đối của số gần đúng $0{,}78$ của $\dfrac79$.

b) Một bình nước được đo có dung tích $2{,}35 \pm 0{,}01$ lít; một bể chứa được đo có dung tích $1\,250 \pm 5$ lít. Phép đo nào có cận trên của sai số tương đối nhỏ hơn?

**Lời giải.**
a) Ta có $\dfrac79=0{,}777\ldots$ Sai số tuyệt đối là
$$\Delta=\left|\frac79-0{,}78\right|=\left|\frac{700-702}{900}\right|=\frac{1}{450}\approx0{,}00222.$$

Sai số tương đối là
$$\delta=\frac{\Delta}{0{,}78}=\frac{1}{450\cdot0{,}78}\approx0{,}0028=0{,}28\%.$$

b) Sai số tương đối của hai phép đo thoả mãn
$$\delta_1\le\frac{0{,}01}{2{,}35}\approx0{,}43\%,\qquad \delta_2\le\frac{5}{1\,250}=0{,}4\%.$$

So với dung tích đo được, $5$ lít ở bể chứa chiếm tỉ lệ nhỏ hơn $0{,}01$ lít ở bình nước.

Vậy ở ý a) $\Delta=\dfrac{1}{450}\approx0{,}00222$ và $\delta\approx0{,}28\%$; ở ý b) cận trên của sai số tương đối khi đo bể chứa là $0{,}4\%$, nhỏ hơn mức khoảng $0{,}43\%$ khi đo bình nước. Chỉ từ hai cận trên này, ta chưa thể kết luận phép đo nào có sai số tương đối thực tế nhỏ hơn.
:::

:::warning So sánh độ chính xác bằng $d$
Nhiều bạn thấy $0{,}01<5$ rồi kết luận ngay bình nước đo chính xác hơn. Hai đại lượng có độ lớn quá khác nhau thì phải đặt $d$ cạnh độ lớn của đại lượng, tức là so sánh sai số tương đối.
:::

### Dạng 2. Quy tròn số, số gần đúng với độ chính xác cho trước

**Phương pháp.**
1. Quy tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó.
2. Viết số gần đúng của một số đã biết với độ chính xác $d$: quy tròn đến hàng của chữ số khác $0$ đầu tiên của $d$.
3. Viết số quy tròn của $\bar a\pm d$: tìm hàng thấp nhất mà $d$ nhỏ hơn một đơn vị của hàng đó, rồi quy tròn $\bar a$ đến hàng ấy.

:::example Ba câu hỏi về quy tròn
a) Quy tròn số $63\,518\,274$ đến hàng nghìn và đến hàng triệu.

b) Biết $\sqrt7=2{,}6457513\ldots$ Viết số gần đúng của $\sqrt7$ với độ chính xác $d=0{,}01$ và tính sai số tuyệt đối.

c) Dân số một tỉnh được ước lượng là $2\,847\,365 \pm 2\,000$ người. Viết số quy tròn của số gần đúng $2\,847\,365$.

**Lời giải.**
a) Chữ số hàng trăm là $2<5$ nên quy tròn đến hàng nghìn được $63\,518\,000$. Chữ số hàng trăm nghìn là $5\ge5$ nên quy tròn đến hàng triệu được $64\,000\,000$.

b) Chữ số khác $0$ đầu tiên của $d=0{,}01$ ở hàng phần trăm, nên ta quy tròn $\sqrt7$ đến hàng phần trăm. Chữ số hàng phần nghìn là $5$ nên $\sqrt7\approx2{,}65$. Sai số tuyệt đối là
$$|2{,}65-\sqrt7|=0{,}00424\ldots\le0{,}01.$$

c) Một đơn vị hàng nghìn là $1\,000<2\,000$, một đơn vị hàng chục nghìn là $10\,000>2\,000$. Do đó ta quy tròn đến hàng chục nghìn. Chữ số hàng nghìn là $7\ge5$ nên được $2\,850\,000$.

Vậy a) $63\,518\,000$ và $64\,000\,000$; b) $\sqrt7\approx2{,}65$ với sai số tuyệt đối khoảng $0{,}0042$; c) số quy tròn là $2\,850\,000$ người.
:::

:::warning Nhầm hai quy tắc
Ở ý b) ta quy tròn đến **đúng** hàng của $d$; ở ý c) ta quy tròn đến hàng **cao hơn** hàng của $d$. Lí do: ở ý c) sai số $2\,000$ đã có sẵn, nên các chữ số hàng nghìn trở xuống không còn đáng tin.
:::

### Dạng 3. Số trung bình, trung vị, tứ phân vị, mốt của mẫu số liệu

**Phương pháp.**
1. Sắp xếp số liệu theo thứ tự không giảm, đếm $n$.
2. Tính $\bar x$ bằng tổng chia cho $n$.
3. Tìm $M_e$; chia hai nửa (bỏ $M_e$ ra nếu $n$ lẻ) rồi tìm $Q_1$, $Q_3$.
4. Đếm tần số để tìm mốt.

:::example Thời gian tập thể dục
Số phút tập thể dục mỗi ngày của Minh trong $12$ ngày là
$$30,\ 45,\ 20,\ 35,\ 40,\ 30,\ 50,\ 29,\ 30,\ 40,\ 35,\ 60.$$
Tìm số trung bình cộng, trung vị, các tứ phân vị và mốt của mẫu số liệu.

**Lời giải.**
Sắp xếp theo thứ tự không giảm:
$$20,\ 29,\ 30,\ 30,\ 30,\ 35,\ 35,\ 40,\ 40,\ 45,\ 50,\ 60.$$

Tổng các giá trị bằng $444$, nên $\bar x=\dfrac{444}{12}=37$ (phút).

Vì $n=12$ chẵn nên trung vị là trung bình cộng của giá trị thứ $6$ và thứ $7$:
$$M_e=Q_2=\frac{35+35}{2}=35.$$

Nửa dưới là $20, 29, 30, 30, 30, 35$ nên $Q_1=\dfrac{30+30}{2}=30$. Nửa trên là $35, 40, 40, 45, 50, 60$ nên $Q_3=\dfrac{40+45}{2}=42{,}5$.

Giá trị $30$ xuất hiện ba lần, nhiều nhất, nên $M_o=30$.

Vậy $\bar x=37$ phút, $M_e=35$ phút, $Q_1=30$ phút, $Q_3=42{,}5$ phút và $M_o=30$ phút.
:::

:::warning Quên sắp xếp, hoặc tính trung vị vào hai nửa
Trung vị và tứ phân vị chỉ có nghĩa trên dãy đã sắp xếp. Khi $n$ lẻ, giá trị chính giữa là $M_e$ và không thuộc nửa nào.
:::

### Dạng 4. Các số đặc trưng của mẫu cho bằng bảng tần số

**Phương pháp.**
1. Tính $n=n_1+\cdots+n_k$ và $\bar x=\dfrac{\sum n_ix_i}{n}$.
2. Lập dãy tần số tích luỹ để biết giá trị thứ $k$.
3. Xác định vị trí của $M_e$, $Q_1$, $Q_3$ rồi đọc giá trị tương ứng; mốt là giá trị có tần số lớn nhất.

:::example Đến thư viện
Số lần đến thư viện trong một tháng của $40$ học sinh được cho trong bảng sau:

| Số lần | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Số học sinh | 4 | 7 | 12 | 9 | 5 | 3 |

Tìm số trung bình cộng, trung vị, các tứ phân vị và mốt.

**Lời giải.**
Ta có $n=4+7+12+9+5+3=40$ và
$$\bar x=\frac{0\cdot4+1\cdot7+2\cdot12+3\cdot9+4\cdot5+5\cdot3}{40}=\frac{93}{40}=2{,}325.$$

Tần số tích luỹ là $4, 11, 23, 32, 37, 40$. Do đó giá trị thứ $5$ đến thứ $11$ bằng $1$, thứ $12$ đến thứ $23$ bằng $2$, thứ $24$ đến thứ $32$ bằng $3$.

Vì $n=40$ chẵn nên $M_e=\dfrac{x_{20}+x_{21}}{2}=\dfrac{2+2}{2}=2$.

Nửa dưới gồm $20$ giá trị đầu, nên $Q_1=\dfrac{x_{10}+x_{11}}{2}=\dfrac{1+1}{2}=1$. Nửa trên gồm $20$ giá trị cuối, nên $Q_3=\dfrac{x_{30}+x_{31}}{2}=\dfrac{3+3}{2}=3$.

Tần số lớn nhất là $12$, ứng với giá trị $2$, nên $M_o=2$.

Vậy $\bar x=2{,}325$ lần, $M_e=2$, $Q_1=1$, $Q_3=3$ và $M_o=2$.
:::

### Dạng 5. Khoảng biến thiên, khoảng tứ phân vị, giá trị ngoại lệ

**Phương pháp.**
1. Sắp xếp số liệu; $R=x_{\max}-x_{\min}$.
2. Tìm $Q_1$, $Q_3$ rồi $\Delta_Q=Q_3-Q_1$.
3. Tính hai ngưỡng $Q_1-1{,}5\,\Delta_Q$ và $Q_3+1{,}5\,\Delta_Q$; giá trị nào nằm ngoài là giá trị ngoại lệ.

:::example Giá một cốc trà sữa
Giá một cốc trà sữa (nghìn đồng) ở $11$ quán được ghi lại:
$$25,\ 28,\ 30,\ 30,\ 32,\ 35,\ 35,\ 38,\ 40,\ 42,\ 75.$$
a) Tìm khoảng biến thiên và khoảng tứ phân vị.

b) Mẫu số liệu có giá trị ngoại lệ không? Nên dùng số trung bình cộng hay trung vị để nói về giá "thường gặp"?

**Lời giải.**
a) Số liệu đã được sắp xếp, nên $R=75-25=50$ (nghìn đồng).

Vì $n=11$ lẻ nên $M_e$ là giá trị thứ $6$, $M_e=35$. Bỏ giá trị này ra, nửa dưới là $25, 28, 30, 30, 32$ nên $Q_1=30$; nửa trên là $35, 38, 40, 42, 75$ nên $Q_3=40$. Do đó $\Delta_Q=40-30=10$ (nghìn đồng).

b) Ta có $1{,}5\,\Delta_Q=15$, nên hai ngưỡng là
$$Q_1-15=15,\qquad Q_3+15=55.$$

Không có giá trị nào nhỏ hơn $15$; chỉ có $75>55$. Vậy $75$ là giá trị ngoại lệ duy nhất.

Số trung bình cộng là $\bar x=\dfrac{410}{11}\approx37{,}27$, lớn hơn giá ở $7$ trong $11$ quán vì bị giá trị $75$ kéo lên; trung vị $35$ thì không phụ thuộc vào độ lớn của giá trị $75$.

Vậy $R=50$ nghìn đồng, $\Delta_Q=10$ nghìn đồng, mẫu có một giá trị ngoại lệ là $75$, và nên dùng trung vị $35$ nghìn đồng để nói về giá thường gặp.
:::

:::warning Ngưỡng ngoại lệ
Ngưỡng là $Q_1-1{,}5\,\Delta_Q$ và $Q_3+1{,}5\,\Delta_Q$, không phải $\bar x\pm1{,}5\,\Delta_Q$ hay $Q_1-\Delta_Q$. Bạn cũng nhớ kiểm tra cả hai phía.
:::

### Dạng 6. Phương sai và độ lệch chuẩn

**Phương pháp.**
1. Tính $\bar x$.
2. Dùng định nghĩa $s^2=\dfrac1n\sum(x_i-\bar x)^2$ khi $\bar x$ gọn và các độ lệch dễ tính; dùng $s^2=\dfrac{\sum x_i^2}{n}-\bar x^2$ khi số liệu là số nguyên lớn hoặc cho bằng bảng tần số (nhân $x_i^2$ với tần số).
3. Lấy căn bậc hai để được $s$, ghi đơn vị.

:::example Khối lượng dưa hấu
Khối lượng (kg) của $6$ quả dưa hấu là $2{,}4;\ 3{,}1;\ 2{,}8;\ 3{,}5;\ 2{,}6;\ 3{,}0$. Tính phương sai và độ lệch chuẩn (làm tròn đến hàng phần trăm).

**Lời giải.**
Số trung bình cộng là
$$\bar x=\frac{2{,}4+3{,}1+2{,}8+3{,}5+2{,}6+3{,}0}{6}=\frac{17{,}4}{6}=2{,}9.$$

Các độ lệch $x_i-\bar x$ là $-0{,}5;\ 0{,}2;\ -0{,}1;\ 0{,}6;\ -0{,}3;\ 0{,}1$, bình phương lần lượt là $0{,}25;\ 0{,}04;\ 0{,}01;\ 0{,}36;\ 0{,}09;\ 0{,}01$, có tổng $0{,}76$. Do đó
$$s^2=\frac{0{,}76}{6}\approx0{,}13,\qquad s=\sqrt{\frac{0{,}76}{6}}\approx0{,}36.$$

Vậy phương sai khoảng $0{,}13$ và độ lệch chuẩn khoảng $0{,}36$ kg.
:::

:::example Đánh giá của khách hàng
Một quán ăn nhận được đánh giá (số sao, thang $5$ sao) của $20$ khách hàng như sau:

| Số sao | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Số khách | 2 | 4 | 8 | 4 | 2 |

Tính phương sai và độ lệch chuẩn của mẫu số liệu.

**Lời giải.**
Ta có $n=20$ và
$$\bar x=\frac{1\cdot2+2\cdot4+3\cdot8+4\cdot4+5\cdot2}{20}=\frac{60}{20}=3.$$

Trung bình cộng của các bình phương là
$$\frac{1\cdot2+4\cdot4+9\cdot8+16\cdot4+25\cdot2}{20}=\frac{204}{20}=10{,}2.$$

Do đó $s^2=10{,}2-3^2=1{,}2$ và $s=\sqrt{1{,}2}\approx1{,}10$.

Vậy phương sai bằng $1{,}2$ và độ lệch chuẩn khoảng $1{,}10$ sao.
:::

:::warning Ba lỗi hay gặp
Chia cho $n-1$ thay vì $n$; viết $\dfrac{\sum x_i^2}{n}-\bar x$ (quên bình phương $\bar x$); đề hỏi độ lệch chuẩn nhưng dừng ở $s^2$.
:::

### Dạng 7. So sánh hai mẫu số liệu, bài toán thực tế

**Phương pháp.**
1. Tính cùng các số đặc trưng cho hai mẫu: $\bar x$ (hoặc $M_e$) để so trung tâm; $s$ (hoặc $\Delta_Q$, $R$) để so độ phân tán.
2. Trung tâm gần như nhau thì mẫu có $s$ nhỏ hơn đồng đều, ổn định hơn.
3. Trả lời câu hỏi thực tế bằng một câu có lí do.

:::example Chọn vận động viên
Hai vận động viên bắn cung cùng bắn $8$ lượt, điểm mỗi lượt như sau:

| | Điểm các lượt |
|---|---|
| An | $8, 9, 10, 7, 9, 8, 10, 9$ |
| Bình | $10, 6, 10, 9, 7, 10, 8, 10$ |

Huấn luyện viên cần chọn người thi đấu ổn định hơn. Nên chọn ai?

**Lời giải.**
Tổng điểm của mỗi người đều bằng $70$, nên $\bar x_A=\bar x_B=\dfrac{70}{8}=8{,}75$.

Tổng các bình phương của An là $620$, của Bình là $630$. Do đó
$$s_A^2=\frac{620}{8}-8{,}75^2=77{,}5-76{,}5625=0{,}9375,\qquad s_A\approx0{,}97;$$
$$s_B^2=\frac{630}{8}-8{,}75^2=78{,}75-76{,}5625=2{,}1875,\qquad s_B\approx1{,}48.$$

Hai người có điểm trung bình bằng nhau, nhưng $s_A<s_B$: điểm của An tập trung quanh $8{,}75$ hơn.

Vậy huấn luyện viên nên chọn An vì An bắn ổn định hơn.
:::

### Dạng 8. Tìm giá trị chưa biết, trung bình của nhiều nhóm

**Phương pháp.**
1. Dùng hệ thức: tổng các giá trị $=n\cdot\bar x$.
2. Nếu biết thêm phương sai: tổng các bình phương $=n\left(s^2+\bar x^2\right)$.
3. Trung bình chung của hai nhóm: lấy tổng của cả hai nhóm chia cho tổng số phần tử, **không** lấy trung bình của hai số trung bình.

:::example Giá trị còn thiếu và trung bình chung
a) Mẫu số liệu $4, 7, x, 10, 12$ có số trung bình cộng bằng $8$. Tìm $x$, rồi tính trung vị và độ lệch chuẩn của mẫu.

b) Lớp 10A có $40$ học sinh với điểm trung bình môn Toán là $6{,}8$; lớp 10B có $35$ học sinh với điểm trung bình $7{,}6$. Tính điểm trung bình môn Toán của cả hai lớp (làm tròn đến hàng phần trăm).

**Lời giải.**
a) Số trung bình cộng bằng $8$ nên tổng năm giá trị là $5\cdot8=40$. Suy ra $4+7+x+10+12=40$, tức là $x=7$.

Mẫu sắp xếp là $4, 7, 7, 10, 12$; $n=5$ lẻ nên $M_e=7$.

Các độ lệch so với $8$ là $-4, -1, -1, 2, 4$, bình phương có tổng $16+1+1+4+16=38$. Do đó $s^2=\dfrac{38}{5}=7{,}6$ và $s=\sqrt{7{,}6}\approx2{,}76$.

b) Tổng điểm của lớp 10A là $40\cdot6{,}8=272$, của lớp 10B là $35\cdot7{,}6=266$. Hai lớp có $75$ học sinh, nên
$$\bar x=\frac{272+266}{75}=\frac{538}{75}\approx7{,}17.$$

Vậy a) $x=7$, $M_e=7$, $s\approx2{,}76$; b) điểm trung bình của cả hai lớp khoảng $7{,}17$.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Sau nhiều lần đo, người ta xác định được chiều cao thật của một cây nằm trong đoạn $[3{,}42; 3{,}50]$ (m). Lấy trung điểm của đoạn này làm giá trị gần đúng, hãy viết chiều cao $h$ dưới dạng $h=\bar h\pm d$ và tìm một cận trên của sai số tương đối.

::hint
**Kiến thức:** chọn $\bar h$ là trung điểm đoạn, $d$ là nửa độ dài đoạn; $\delta\le\dfrac{d}{|\bar h|}$.

**Gợi ý các bước:**
1. Tính trung điểm và nửa độ dài đoạn.
2. Chia $d$ cho $\bar h$, đổi ra phần trăm.

::solution
Chiều cao $h$ thoả mãn $3{,}42\le h\le3{,}50$. Chọn
$$\bar h=\frac{3{,}42+3{,}50}{2}=3{,}46,\qquad d=\frac{3{,}50-3{,}42}{2}=0{,}04.$$

Khi đó $h=3{,}46\pm0{,}04$ (m) và sai số tương đối thoả mãn
$$\delta\le\frac{0{,}04}{3{,}46}\approx1{,}16\%.$$

Vậy $h=3{,}46\pm0{,}04$ m với sai số tương đối không vượt quá $1{,}16\%$.

**Đáp số.** $h=3{,}46\pm0{,}04$ m; $\delta\le1{,}16\%$.
:::

:::exercise
a) Quy tròn số $0{,}0748$ đến hàng phần trăm và tính sai số tuyệt đối.

b) Cho số gần đúng $\bar a=41\,562$ với độ chính xác $d=50$. Viết số quy tròn của $\bar a$.

c) Biết $\sqrt{11}=3{,}3166247\ldots$ Viết số gần đúng của $\sqrt{11}$ với độ chính xác $0{,}001$.

::hint
**Kiến thức:** quy tắc quy tròn; hai quy tắc ở bảng trong phần Kiến thức cần nhớ.

**Gợi ý các bước:**
1. a) Nhìn chữ số hàng phần nghìn.
2. b) Tìm hàng thấp nhất có đơn vị lớn hơn $50$.
3. c) Quy tròn đến hàng phần nghìn.

::solution
a) Chữ số hàng phần nghìn của $0{,}0748$ là $4<5$ nên số quy tròn là $0{,}07$. Sai số tuyệt đối là $0{,}0748-0{,}07=0{,}0048$.

b) Một đơn vị hàng chục là $10<50$, một đơn vị hàng trăm là $100>50$, nên ta quy tròn $\bar a$ đến hàng trăm. Chữ số hàng chục là $6\ge5$ nên được $41\,600$.

c) Chữ số khác $0$ đầu tiên của $0{,}001$ ở hàng phần nghìn, nên ta quy tròn $\sqrt{11}$ đến hàng phần nghìn. Chữ số hàng phần chục nghìn là $6\ge5$ nên $\sqrt{11}\approx3{,}317$; khi đó $|3{,}317-\sqrt{11}|\approx0{,}00038\le0{,}001$.

Vậy a) $0{,}07$ với sai số $0{,}0048$; b) $41\,600$; c) $3{,}317$.

**Đáp số.** a) $0{,}07$, sai số $0{,}0048$; b) $41\,600$; c) $3{,}317$.
:::

:::exercise
Số tin nhắn Hà gửi mỗi ngày trong $9$ ngày là $12, 7, 15, 9, 7, 17, 11, 7, 14$. Tìm số trung bình cộng, trung vị, các tứ phân vị và mốt.

::hint
**Kiến thức:** $n$ lẻ thì $M_e$ là giá trị chính giữa và không thuộc hai nửa.

**Gợi ý các bước:**
1. Sắp xếp chín số và tính tổng.
2. $M_e$ là giá trị thứ $5$; mỗi nửa có $4$ giá trị.

::solution
Sắp xếp theo thứ tự không giảm: $7, 7, 7, 9, 11, 12, 14, 15, 17$. Tổng bằng $99$ nên $\bar x=\dfrac{99}{9}=11$.

Vì $n=9$ lẻ nên $M_e$ là giá trị thứ $5$, tức $M_e=11$.

Nửa dưới là $7, 7, 7, 9$ nên $Q_1=\dfrac{7+7}{2}=7$. Nửa trên là $12, 14, 15, 17$ nên $Q_3=\dfrac{14+15}{2}=14{,}5$.

Giá trị $7$ xuất hiện ba lần, nhiều nhất, nên $M_o=7$.

Vậy $\bar x=11$, $M_e=11$, $Q_1=7$, $Q_3=14{,}5$ và $M_o=7$.

**Đáp số.** $\bar x=11$; $M_e=11$; $Q_1=7$; $Q_3=14{,}5$; $M_o=7$.
:::

:::exercise
Cho mẫu số liệu $3, 5, 6, 8, 8$. Tìm khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn.

::hint
**Kiến thức:** $R=x_{\max}-x_{\min}$, $\Delta_Q=Q_3-Q_1$, $s^2=\dfrac1n\sum(x_i-\bar x)^2$.

**Gợi ý các bước:**
1. $M_e=6$; nửa dưới $3, 5$, nửa trên $8, 8$.
2. $\bar x=6$; tính các bình phương độ lệch.

::solution
Số liệu đã được sắp xếp, nên $R=8-3=5$.

Vì $n=5$ lẻ nên $M_e=6$. Nửa dưới là $3, 5$ nên $Q_1=4$; nửa trên là $8, 8$ nên $Q_3=8$. Do đó $\Delta_Q=8-4=4$.

Ta có $\bar x=\dfrac{3+5+6+8+8}{5}=\dfrac{30}{5}=6$. Các độ lệch là $-3, -1, 0, 2, 2$, bình phương có tổng $9+1+0+4+4=18$. Suy ra
$$s^2=\frac{18}{5}=3{,}6,\qquad s=\sqrt{3{,}6}\approx1{,}90.$$

Vậy $R=5$, $\Delta_Q=4$, $s^2=3{,}6$ và $s\approx1{,}90$.

**Đáp số.** $R=5$; $\Delta_Q=4$; $s^2=3{,}6$; $s\approx1{,}90$.
:::

### Mức vận dụng

:::exercise
Một cửa hàng thống kê cỡ giày của $50$ đôi bán được trong tháng:

| Cỡ giày | 36 | 37 | 38 | 39 | 40 | 41 |
|---|---|---|---|---|---|---|
| Số đôi | 4 | 9 | 15 | 12 | 7 | 3 |

a) Tìm số trung bình cộng, trung vị, $Q_1$, $Q_3$ và mốt.

b) Tháng sau cửa hàng nên nhập nhiều nhất cỡ giày nào? Vì sao?

::hint
**Kiến thức:** $\bar x=\dfrac{\sum n_ix_i}{n}$; tần số tích luỹ; mốt là giá trị có tần số lớn nhất.

**Gợi ý các bước:**
1. Tần số tích luỹ: $4, 13, 28, 40, 47, 50$.
2. $M_e$ ứng với giá trị thứ $25$, $26$; $Q_1$ là giá trị thứ $13$; $Q_3$ là giá trị thứ $38$.

::solution
a) Ta có $n=50$ và
$$\bar x=\frac{36\cdot4+37\cdot9+38\cdot15+39\cdot12+40\cdot7+41\cdot3}{50}=\frac{1\,918}{50}=38{,}36.$$

Tần số tích luỹ là $4, 13, 28, 40, 47, 50$: giá trị thứ $5$ đến thứ $13$ bằng $37$, thứ $14$ đến thứ $28$ bằng $38$, thứ $29$ đến thứ $40$ bằng $39$.

Vì $n=50$ chẵn nên $M_e=\dfrac{x_{25}+x_{26}}{2}=\dfrac{38+38}{2}=38$.

Nửa dưới gồm $25$ giá trị đầu, trung vị của nó là giá trị thứ $13$, nên $Q_1=37$. Nửa trên gồm giá trị thứ $26$ đến thứ $50$, trung vị của nó là giá trị thứ $38$, nên $Q_3=39$.

Tần số lớn nhất là $15$, ứng với cỡ $38$, nên $M_o=38$.

b) Cửa hàng cần biết cỡ nào bán chạy nhất, tức là mốt. Vậy nên nhập nhiều nhất cỡ $38$.

Vậy $\bar x=38{,}36$, $M_e=38$, $Q_1=37$, $Q_3=39$, $M_o=38$, và cửa hàng nên nhập nhiều nhất cỡ $38$.

**Đáp số.** a) $\bar x=38{,}36$; $M_e=38$; $Q_1=37$; $Q_3=39$; $M_o=38$. b) Cỡ $38$.
:::

:::exercise
Số giờ ngủ mỗi đêm của $30$ học sinh được cho trong bảng:

| Số giờ | 6 | 7 | 8 | 9 |
|---|---|---|---|---|
| Số học sinh | 6 | 9 | 12 | 3 |

Tính phương sai và độ lệch chuẩn (làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** $s^2=\dfrac{\sum n_ix_i^2}{n}-\bar x^2$.

**Gợi ý các bước:**
1. Tính $\bar x$.
2. Tính trung bình các bình phương (nhân với tần số), trừ đi $\bar x^2$.

::solution
Ta có $n=6+9+12+3=30$ và
$$\bar x=\frac{6\cdot6+7\cdot9+8\cdot12+9\cdot3}{30}=\frac{222}{30}=7{,}4.$$

Trung bình cộng của các bình phương là
$$\frac{36\cdot6+49\cdot9+64\cdot12+81\cdot3}{30}=\frac{1\,668}{30}=55{,}6.$$

Do đó $s^2=55{,}6-7{,}4^2=55{,}6-54{,}76=0{,}84$ và $s=\sqrt{0{,}84}\approx0{,}92$.

Vậy phương sai bằng $0{,}84$ và độ lệch chuẩn khoảng $0{,}92$ giờ.

**Đáp số.** $s^2=0{,}84$; $s\approx0{,}92$ giờ.
:::

:::exercise
Số bước chân (nghìn bước) Lan đi được mỗi ngày trong $12$ ngày là
$$2,\ 7,\ 8,\ 8,\ 9,\ 9,\ 10,\ 10,\ 11,\ 12,\ 12,\ 21.$$
a) Tìm các giá trị ngoại lệ của mẫu số liệu.

b) Tính số trung bình cộng khi có và khi bỏ các giá trị ngoại lệ (làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** ngoại lệ khi $x<Q_1-1{,}5\,\Delta_Q$ hoặc $x>Q_3+1{,}5\,\Delta_Q$.

**Gợi ý các bước:**
1. Mỗi nửa có $6$ giá trị; tìm $Q_1$, $Q_3$, $\Delta_Q$.
2. Tính hai ngưỡng, kiểm tra cả hai phía.
3. Tính lại tổng sau khi bỏ.

::solution
a) Số liệu đã được sắp xếp, $n=12$. Nửa dưới là $2, 7, 8, 8, 9, 9$ nên $Q_1=\dfrac{8+8}{2}=8$. Nửa trên là $10, 10, 11, 12, 12, 21$ nên $Q_3=\dfrac{11+12}{2}=11{,}5$.

Do đó $\Delta_Q=3{,}5$ và $1{,}5\,\Delta_Q=5{,}25$. Hai ngưỡng là
$$Q_1-5{,}25=2{,}75,\qquad Q_3+5{,}25=16{,}75.$$

Ta có $2<2{,}75$ và $21>16{,}75$, các giá trị còn lại đều nằm giữa hai ngưỡng. Vậy có hai giá trị ngoại lệ là $2$ và $21$.

b) Tổng $12$ giá trị là $119$, nên $\bar x=\dfrac{119}{12}\approx9{,}92$. Bỏ $2$ và $21$, tổng còn $119-23=96$ với $10$ giá trị, nên $\bar x=\dfrac{96}{10}=9{,}6$.

Vậy mẫu có hai giá trị ngoại lệ là $2$ và $21$; số trung bình cộng là khoảng $9{,}92$ nghìn bước khi có chúng và $9{,}6$ nghìn bước khi bỏ chúng.

**Đáp số.** a) $2$ và $21$. b) $\approx9{,}92$ và $9{,}6$ (nghìn bước).
:::

:::exercise
Hai máy đóng gói đường, mỗi gói theo quy định nặng $500$ g. Kiểm tra $6$ gói của mỗi máy được khối lượng (g):

| Máy | Khối lượng các gói |
|---|---|
| Máy I | $498, 502, 500, 499, 501, 500$ |
| Máy II | $495, 505, 500, 497, 503, 500$ |

So sánh số trung bình cộng và độ lệch chuẩn của hai mẫu. Máy nào hoạt động ổn định hơn?

::hint
**Kiến thức:** cùng trung bình thì mẫu có độ lệch chuẩn nhỏ hơn ổn định hơn.

**Gợi ý các bước:**
1. Viết các độ lệch so với $500$.
2. Tính $\bar x$ và $s^2$ theo định nghĩa.

::solution
Các độ lệch so với $500$ của Máy I là $-2, 2, 0, -1, 1, 0$, của Máy II là $-5, 5, 0, -3, 3, 0$. Mỗi dãy độ lệch có tổng bằng $0$, nên $\bar x_{\text{I}}=\bar x_{\text{II}}=500$ (g).

Vì $\bar x=500$, các độ lệch trên chính là $x_i-\bar x$. Do đó
$$s_{\text{I}}^2=\frac{4+4+0+1+1+0}{6}=\frac53,\qquad s_{\text{I}}\approx1{,}29;$$
$$s_{\text{II}}^2=\frac{25+25+0+9+9+0}{6}=\frac{34}{3},\qquad s_{\text{II}}\approx3{,}37.$$

Hai máy có cùng khối lượng trung bình $500$ g, nhưng $s_{\text{I}}<s_{\text{II}}$.

Vậy Máy I hoạt động ổn định hơn.

**Đáp số.** $\bar x_{\text{I}}=\bar x_{\text{II}}=500$ g; $s_{\text{I}}\approx1{,}29$ g, $s_{\text{II}}\approx3{,}37$ g; Máy I ổn định hơn.
:::

:::exercise
Mẫu số liệu $3, 5, 8, x, 13, 15$ đã được sắp xếp theo thứ tự không giảm và có trung vị bằng $9$.

a) Tìm $x$.

b) Tính số trung bình cộng, khoảng tứ phân vị và độ lệch chuẩn của mẫu.

::hint
**Kiến thức:** $n=6$ chẵn nên $M_e$ là trung bình cộng của giá trị thứ $3$ và thứ $4$.

**Gợi ý các bước:**
1. Giải $\dfrac{8+x}{2}=9$, kiểm tra thứ tự.
2. Tính $\bar x$, $Q_1$, $Q_3$, $s^2$.

::solution
a) Vì $n=6$ chẵn nên $M_e=\dfrac{8+x}{2}$. Từ $\dfrac{8+x}{2}=9$ suy ra $x=10$. Ta thấy $8\le10\le13$ nên thứ tự được giữ (thoả mãn).

b) Mẫu là $3, 5, 8, 10, 13, 15$, tổng bằng $54$, nên $\bar x=\dfrac{54}{6}=9$.

Nửa dưới $3, 5, 8$ có $Q_1=5$; nửa trên $10, 13, 15$ có $Q_3=13$. Do đó $\Delta_Q=13-5=8$.

Các độ lệch so với $9$ là $-6, -4, -1, 1, 4, 6$, bình phương có tổng $36+16+1+1+16+36=106$. Suy ra
$$s^2=\frac{106}{6}=\frac{53}{3}\approx17{,}67,\qquad s\approx4{,}20.$$

Vậy $x=10$, $\bar x=9$, $\Delta_Q=8$ và $s\approx4{,}20$.

**Đáp số.** a) $x=10$. b) $\bar x=9$; $\Delta_Q=8$; $s\approx4{,}20$.
:::

### Mức vận dụng cao

:::exercise
Một mẫu gồm $20$ số liệu có số trung bình cộng bằng $6$ và phương sai bằng $4$. Sau đó phát hiện một giá trị bị ghi nhầm: ghi là $10$ nhưng đúng ra là $14$. Tính số trung bình cộng, phương sai và độ lệch chuẩn đúng của mẫu.

::hint
**Kiến thức:** tổng $=n\bar x$; tổng các bình phương $=n\left(s^2+\bar x^2\right)$.

**Gợi ý các bước:**
1. Tính tổng và tổng các bình phương của mẫu đã ghi.
2. Bớt phần của $10$, thêm phần của $14$.
3. Tính lại $\bar x$ và $s^2$.

::solution
Gọi $S$ là tổng các giá trị và $T$ là tổng các bình phương của mẫu đã ghi. Ta có
$$S=20\cdot6=120.$$

Từ $s^2=\dfrac{T}{20}-\bar x^2$ suy ra $T=20\left(s^2+\bar x^2\right)=20(4+36)=800$.

Thay $10$ bằng $14$, tổng mới và tổng bình phương mới là
$$S'=120-10+14=124,\qquad T'=800-10^2+14^2=896.$$

Do đó
$$\bar x'=\frac{124}{20}=6{,}2,\qquad s'^2=\frac{896}{20}-6{,}2^2=44{,}8-38{,}44=6{,}36,\qquad s'=\sqrt{6{,}36}\approx2{,}52.$$

Vậy số trung bình cộng đúng là $6{,}2$, phương sai đúng là $6{,}36$ và độ lệch chuẩn đúng khoảng $2{,}52$.

**Đáp số.** $\bar x=6{,}2$; $s^2=6{,}36$; $s\approx2{,}52$.
:::

:::exercise
Mẫu số liệu $4, 6, 8, x, y$ (với $x<y$) có số trung bình cộng bằng $7$ và phương sai bằng $4$. Tìm $x$ và $y$.

::hint
**Kiến thức:** tổng $=n\bar x$; tổng các bình phương $=n\left(s^2+\bar x^2\right)$.

**Gợi ý các bước:**
1. Tìm $x+y$ và $x^2+y^2$.
2. Suy ra $xy$, rồi giải phương trình bậc hai.

::solution
Mẫu có $n=5$, $\bar x=7$, nên tổng các giá trị là $5\cdot7=35$. Suy ra
$$x+y=35-(4+6+8)=17.$$

Tổng các bình phương là $5\left(s^2+\bar x^2\right)=5(4+49)=265$. Suy ra
$$x^2+y^2=265-(16+36+64)=149.$$

Ta có $2xy=(x+y)^2-\left(x^2+y^2\right)=289-149=140$, nên $xy=70$.

Do đó $x$, $y$ là hai nghiệm của phương trình $t^2-17t+70=0$, tức là $t=7$ hoặc $t=10$. Vì $x<y$ nên $x=7$, $y=10$.

Kiểm tra: mẫu $4, 6, 8, 7, 10$ có tổng $35$, trung bình $7$; các độ lệch $-3, -1, 1, 0, 3$ có tổng bình phương $20$, nên $s^2=\dfrac{20}{5}=4$ (đúng).

Vậy $x=7$ và $y=10$.

**Đáp số.** $x=7$, $y=10$.
:::

## Lời nhắn cuối

Nếu chỉ được nhớ một điều từ chương này, bạn hãy nhớ: một con số đứng một mình chưa nói hết câu chuyện. Số gần đúng cần đi kèm độ chính xác; số trung bình cần đi kèm một số đo độ phân tán, và cần hỏi xem có giá trị bất thường nào kéo lệch nó không. Khi còn lúng túng, bạn mở lại các bài [Số gần đúng và sai số](lesson:approximations-errors), [Các số đặc trưng đo xu thế trung tâm](lesson:central-tendency) và [Các số đặc trưng đo độ phân tán](lesson:dispersion). Rồi lấy một bảng số liệu thật quanh mình, điểm của tổ hay số phút đi học mỗi ngày, và tự tính thử: làm vài lần, các quy ước sẽ thành thói quen.
