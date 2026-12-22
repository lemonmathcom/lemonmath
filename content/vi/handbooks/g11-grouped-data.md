---
title: "Mẫu số liệu ghép nhóm: số đo xu thế trung tâm"
slug: mau-so-lieu-ghep-nhom-so-do-xu-the-trung-tam-lop-11
grade: 11
chapter: grouped-central
description: "Toán lớp 11 • Mẫu số liệu ghép nhóm: số đo xu thế trung tâm. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một cửa hàng ghi doanh thu trong $30$ ngày nhưng chỉ giữ lại số ngày trong từng khoảng tiền. Bạn còn có thể ước lượng trung vị và mốt bằng cách nào?

Dù không còn số liệu gốc, bảng ghép nhóm vẫn đủ để ước lượng những con số đặc trưng. Cẩm nang này giúp bạn lập bảng ghép nhóm và tính số trung bình, trung vị, tứ phân vị và mốt từ đó.

## Kiến thức cần nhớ

:::definition Mẫu số liệu ghép nhóm
Chia dữ liệu thành các nhóm $[a_i;a_{i+1})$ có độ rộng $a_{i+1}-a_i$. Tần số $m_i$ đếm số giá trị thuộc nhóm thứ $i$. Tổng các tần số là cỡ mẫu $n$.
:::

:::theorem Tần số tương đối và tần số tích luỹ
Cho mẫu số liệu ghép nhóm cỡ $n$, nhóm thứ $i$ có tần số $m_i$.
- **Tần số tương đối** của nhóm thứ $i$ là $f_i=\dfrac{m_i}{n}\cdot100\%$. Tổng các tần số tương đối bằng $100\%$.
- **Tần số tích luỹ** của nhóm thứ $i$ là tổng tần số của nhóm đó và tất cả các nhóm đứng trước nó: $m_1+m_2+\dots+m_i$. Nó cho biết có bao nhiêu số liệu **nhỏ hơn** đầu mút phải của nhóm đó.
:::

:::definition Giá trị đại diện
**Giá trị đại diện** của nhóm $[a_i; a_{i+1})$ là trung điểm của nhóm: $c_i=\dfrac{a_i+a_{i+1}}{2}$.
:::

:::theorem Số trung bình của mẫu số liệu ghép nhóm
Cho mẫu số liệu ghép nhóm cỡ $n$ có $k$ nhóm; nhóm thứ $i$ có giá trị đại diện $c_i$ và tần số $m_i$. Số trung bình (ước lượng) là
$$\bar{x}=\dfrac{m_1c_1+m_2c_2+\dots+m_kc_k}{n}.$$
:::

:::theorem Trung vị và tứ phân vị của mẫu số liệu ghép nhóm
Cho mẫu số liệu ghép nhóm cỡ $n$, nhóm thứ $j$ có tần số $m_j$ và tần số tích luỹ $C_j$ (đặt $C_0=0$). Với $r=1, 2, 3$, gọi $[a_p; a_{p+1})$ là nhóm đầu tiên có $C_p\ge\dfrac{rn}{4}$. Tứ phân vị thứ $r$ là
$$Q_r=a_p+\dfrac{\dfrac{rn}{4}-C_{p-1}}{m_p}\cdot(a_{p+1}-a_p).$$
Tứ phân vị thứ hai $Q_2$ là **trung vị** $M_e$; $Q_1$ là **tứ phân vị thứ nhất** và $Q_3$ là **tứ phân vị thứ ba**.
:::

:::theorem Mốt của mẫu số liệu ghép nhóm
Gọi $[u_j; u_{j+1})$ là nhóm có tần số lớn nhất $m_j$, $h=u_{j+1}-u_j$ là độ rộng, và $m_{j-1}$, $m_{j+1}$ là tần số của hai nhóm kề (bằng $0$ nếu không có nhóm đó). Mốt là
$$M_o=u_j+\dfrac{m_j-m_{j-1}}{(m_j-m_{j-1})+(m_j-m_{j+1})}\cdot h.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Mẫu số liệu ghép nhóm

Bạn dùng dạng này khi cần đọc và hiểu một bảng số liệu đã được chia thành các nhóm.

:::example
Chiều cao của $40$ bạn được ghép nhóm: $[150; 155)$ có $4$, $[155; 160)$ có $10$, $[160; 165)$ có $14$, $[165; 170)$ có $9$, $[170; 175)$ có $3$ bạn.

a) Viết giá trị đại diện của từng nhóm.

b) Giả sử các bạn trong mỗi nhóm có chiều cao phân bố đều, hãy ước lượng số bạn cao dưới $162{,}5$ cm.

**Kiến thức:** giá trị đại diện là trung điểm của nhóm; $162{,}5$ là trung điểm của nhóm $[160; 165)$.

**Các bước gợi ý**
1. Tính trung điểm của từng nhóm.
2. Cộng các nhóm hoàn toàn nằm dưới $162{,}5$ với một nửa nhóm $[160; 165)$.

**Lời giải**

a) Giá trị đại diện của nhóm $[a; b)$ là trung điểm $\dfrac{a+b}{2}$ của nhóm đó. Ta có
$$\frac{150+155}{2}=152{,}5,\quad\frac{155+160}{2}=157{,}5,\quad\frac{160+165}{2}=162{,}5,\quad\frac{165+170}{2}=167{,}5,\quad\frac{170+175}{2}=172{,}5.$$

b) Các nhóm $[150; 155)$ và $[155; 160)$ nằm hoàn toàn dưới $162{,}5$ cm, có
$$4+10=14\ (\text{bạn}).$$

Điểm $162{,}5$ là trung điểm của nhóm $[160; 165)$. Vì các bạn trong nhóm này có chiều cao phân bố đều nên nửa dưới của nhóm, tức là phần $[160; 162{,}5)$, có khoảng
$$\frac{14}{2}=7\ (\text{bạn}).$$

Do đó số bạn cao dưới $162{,}5$ cm là khoảng $14+7=21$ bạn.

Vậy các giá trị đại diện là $152{,}5; 157{,}5; 162{,}5; 167{,}5; 172{,}5$ và có khoảng $21$ bạn cao dưới $162{,}5$ cm.
:::

### Dạng 2. Các số đặc trưng đo xu thế trung tâm

Với số liệu ghép nhóm, các số đặc trưng chỉ là giá trị ước lượng, nên bạn đừng quên điều ấy khi kết luận.

:::example
Doanh thu mỗi ngày (triệu đồng) của một cửa hàng trong $30$ ngày được ghép nhóm: $[10; 15)$ có $4$ ngày, $[15; 20)$ có $9$ ngày, $[20; 25)$ có $10$ ngày, $[25; 30)$ có $5$ ngày, $[30; 35)$ có $2$ ngày. Xét tính đúng sai của các mệnh đề sau:

a) $Q_1$ thuộc nhóm $[15; 20)$.

b) Trung vị $M_e=21$.

c) Số trung bình ước lượng là $\bar{x}\approx21{,}17$.

d) Mốt $M_o=22{,}5$.

**Kiến thức:** tần số tích luỹ là $4, 13, 23, 28, 30$; $\dfrac n4=7{,}5$, $\dfrac n2=15$.

**Các bước gợi ý**
1. a) Tìm nhóm đầu tiên có $C_p\ge7{,}5$.
2. b) Tính $M_e$ ở nhóm $[20; 25)$.
3. c), d) Tính $\bar{x}$ và $M_o$.

**Lời giải**

Trung vị phụ thuộc vào vị trí của các quan sát, còn mốt phụ thuộc vào mức tập trung. Ta cần nhìn cả tần số lẫn tần số tích lũy.

Cỡ mẫu là $n=4+9+10+5+2=30$. Tần số tích luỹ là $4$, $13$, $23$, $28$, $30$. Độ rộng nhóm là $h=5$.

a) **Đúng.** Ta có $\dfrac n4=7{,}5$ và $C_1=4<7{,}5\le C_2=13$, nên $Q_1$ thuộc nhóm $[15; 20)$.

b) **Đúng.** Ta có $\dfrac n2=15$ và $C_2=13<15\le C_3=23$, nên nhóm chứa trung vị là $[20; 25)$ với $m_3=10$. Do đó
$$M_e=20+\frac{15-13}{10}\cdot5=21.$$

c) **Đúng.** Các giá trị đại diện là $12{,}5$; $17{,}5$; $22{,}5$; $27{,}5$; $32{,}5$. Do đó
$$\bar{x}=\frac{12{,}5\cdot4+17{,}5\cdot9+22{,}5\cdot10+27{,}5\cdot5+32{,}5\cdot2}{30}=\frac{635}{30}\approx21{,}17.$$

d) **Sai.** Nhóm có tần số lớn nhất là $[20; 25)$ với $m_j=10$; hai nhóm kề có tần số $9$ và $5$. Do đó
$$M_o=20+\frac{10-9}{(10-9)+(10-5)}\cdot5=20+\frac16\cdot5\approx20{,}83.$$
Giá trị $22{,}5$ chỉ là giá trị đại diện của nhóm $[20; 25)$, không phải mốt.

Vậy các mệnh đề a), b), c) đúng; mệnh đề d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Đúng; d) Sai.
:::

### Dạng 3. Lập bảng tần số ghép nhóm từ số liệu gốc

Lập bảng ghép nhóm từ số liệu gốc đòi hỏi chọn độ dài nhóm hợp lí và đếm thật cẩn thận.

:::example
Điểm bài kiểm tra của $20$ học sinh (thang điểm $10$, chưa ai đạt điểm $10$):
$$5{,}5;\ 6;\ 7{,}5;\ 8;\ 6{,}5;\ 7;\ 9;\ 5;\ 6;\ 7{,}5;\ 8{,}5;\ 6{,}5;\ 7;\ 8;\ 9{,}5;\ 7{,}5;\ 6;\ 8;\ 5{,}5;\ 7.$$
Lập bảng tần số ghép nhóm với các nhóm $[5; 6)$, $[6; 7)$, $[7; 8)$, $[8; 9)$, $[9; 10)$ và tính tần số tương đối của từng nhóm.

**Lời giải**

Đếm các điểm trong từng nhóm: $[5; 6)$ gồm $5; 5{,}5; 5{,}5$, có $3$ số; $[6; 7)$ gồm $6; 6; 6; 6{,}5; 6{,}5$, có $5$ số; $[7; 8)$ gồm $7; 7; 7; 7{,}5; 7{,}5; 7{,}5$, có $6$ số; $[8; 9)$ gồm $8; 8; 8; 8{,}5$, có $4$ số; $[9; 10)$ gồm $9; 9{,}5$, có $2$ số. Tổng $3+5+6+4+2=20$.

| Nhóm (điểm) | $[5; 6)$ | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ | $[9; 10)$ |
|---|---|---|---|---|---|
| Tần số | $3$ | $5$ | $6$ | $4$ | $2$ |
| Tần số tương đối | $15\%$ | $25\%$ | $30\%$ | $20\%$ | $10\%$ |

Vậy các tần số là $3, 5, 6, 4, 2$ và các tần số tương đối là $15\%, 25\%, 30\%, 20\%, 10\%$.
:::

### Dạng 4. Trung vị và tứ phân vị của thời gian đi học

Trung vị và tứ phân vị cho biết dữ liệu chia đôi, chia tư ở đâu, kể cả khi có giá trị bất thường.

:::example
| Thời gian (phút) | $[0;10)$ | $[10;20)$ | $[20;30)$ | $[30;40)$ | $[40;50)$ |
|---|---|---|---|---|---|
| Số học sinh | 6 | 14 | 12 | 6 | 2 |

Số liệu gốc đã sắp xếp (phút)

5, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14, 14, 15, 15, 16, 17, 18, 18, 19, 20, 20, 21, 22, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 33, 35, 36, 38, 41, 44.

Ước lượng $M_e$, $Q_1$, $Q_3$ cho thời gian đi học, rồi so với giá trị tính từ số liệu gốc.

**Lời giải**

Tần số tích luỹ là $6$, $20$, $32$, $38$, $40$ và $n=40$.

Trung vị: $\dfrac n2=20$, nhóm đầu tiên có $C_p\ge20$ là $[10; 20)$ ($p=2$, $C_1=6$, $m_2=14$). Do đó $M_e=10+\dfrac{20-6}{14}\cdot10=20$.

Tứ phân vị thứ nhất: $\dfrac n4=10$; nhóm đầu tiên có $C_p\ge10$ cũng là $[10; 20)$. Do đó $Q_1=10+\dfrac{10-6}{14}\cdot10\approx12{,}86$.

Tứ phân vị thứ ba: $\dfrac{3n}{4}=30$; nhóm đầu tiên có $C_p\ge30$ là $[20; 30)$ ($C_2=20$, $m_3=12$). Do đó $Q_3=20+\dfrac{30-20}{12}\cdot10\approx28{,}33$.

Vậy $M_e=20$, $Q_1\approx12{,}86$, $Q_3\approx28{,}33$ phút.

**So với số liệu gốc.** Từ $40$ số liệu gốc ta có $M_e=19{,}5$, $Q_1=12{,}5$ và $Q_3=27{,}5$. Các ước lượng lệch dưới một phút.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Chia nhóm chồng lấn hoặc bỏ trống.**

**Dễ nhầm.** Các nhóm $[10; 20]$ và $[20; 30]$.

**Vì sao?** Số liệu bằng $20$ thuộc cả hai nhóm nên bị đếm hai lần.

**Sửa lại.** Dùng các nửa khoảng $[10; 20)$, $[20; 30)$.
:::

:::warning
**Quên nhân với tần số khi tính số trung bình.** Xét năm nhóm có tần số lần lượt là $6,14,12,6,2$.

**Dễ nhầm.** $\bar{x}=\dfrac{5+15+25+35+45}{5}=25$.

**Vì sao?** Cách này coi mỗi nhóm có cùng số bạn.

**Sửa lại.** $\bar{x}=\dfrac{6\cdot5+14\cdot15+12\cdot25+6\cdot35+2\cdot45}{40}=21$.
:::

:::warning
**Nhầm tần số với tần số tương đối.**

**Dễ nhầm.** Nhóm có $14$ bạn trong $40$ bạn chiếm $14\%$.

**Vì sao?** $14$ là số bạn, không phải phần trăm.

**Sửa lại.** $\dfrac{14}{40}\cdot100\%=35\%$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Hãy xác định nhóm chứa trung vị bằng tần số tích lũy trước khi nội suy. Giá trị ước lượng phải nằm trong khoảng giới hạn bởi hai đầu mút của nhóm.

### Nhận biết

:::exercise Nhận biết
Chiều cao (cm) của $20$ bạn: $152, 158, 161, 165, 149, 170, 155, 162, 168, 157, 160, 173, 154, 163, 166, 159, 151, 164, 169, 156$. Lập bảng tần số ghép nhóm với các nhóm $[145; 150)$, $[150; 155)$, $[155; 160)$, $[160; 165)$, $[165; 170)$, $[170; 175)$.

::hint
**Kiến thức:** mỗi số liệu thuộc đúng một nhóm dạng $[a; b)$; kiểm tra tổng các tần số bằng $20$.

**Các bước gợi ý**
1. Với mỗi số, xác định nhóm chứa nó (chú ý $150$ thuộc $[150; 155)$).
2. Đếm tần số rồi cộng lại để kiểm tra.

::solution
Để lập bảng tần số ghép nhóm, ta xếp từng số liệu vào nhóm chứa nó. Mỗi nhóm có dạng $[a; b)$ nên nhận $a$ nhưng không nhận $b$ (chẳng hạn $165$ thuộc nhóm $[165; 170)$, không thuộc nhóm $[160; 165)$).

Sắp xếp $20$ số liệu theo thứ tự tăng dần:
$$149, 151, 152, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 168, 169, 170, 173.$$

Đếm số liệu trong từng nhóm:

- Nhóm $[145; 150)$: $149$, có $1$ số liệu.
- Nhóm $[150; 155)$: $151, 152, 154$, có $3$ số liệu.
- Nhóm $[155; 160)$: $155, 156, 157, 158, 159$, có $5$ số liệu.
- Nhóm $[160; 165)$: $160, 161, 162, 163, 164$, có $5$ số liệu.
- Nhóm $[165; 170)$: $165, 166, 168, 169$, có $4$ số liệu.
- Nhóm $[170; 175)$: $170, 173$, có $2$ số liệu.

Kiểm tra: $1+3+5+5+4+2=20$, đúng bằng số bạn đã cho.

Vậy bảng tần số ghép nhóm là

| Chiều cao (cm) | $[145; 150)$ | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ |
|---|---|---|---|---|---|---|
| Tần số | $1$ | $3$ | $5$ | $5$ | $4$ | $2$ |

**Đáp số.** Các tần số là $1, 3, 5, 5, 4, 2$.
:::

:::exercise Nhận biết
Cho mẫu số liệu ghép nhóm cỡ $50$ về chiều cao (cm): $[140; 150)$ có $5$, $[150; 160)$ có $12$, $[160; 170)$ có $18$, $[170; 180)$ có $10$, $[180; 190)$ có $5$ người. Tính tần số tương đối và tần số tích luỹ của từng nhóm.

::hint
**Kiến thức:** $f_i=\dfrac{m_i}{n}\cdot100\%$; tần số tích luỹ là tổng cộng dồn.

**Các bước gợi ý**
1. Chia từng tần số cho $50$ rồi nhân $100\%$.
2. Cộng dồn các tần số.

::solution
Cỡ mẫu là $n=50$. Tần số tương đối của một nhóm có tần số $m$ là $\dfrac{m}{n}\cdot100\%$; tần số tích luỹ của một nhóm là tổng tần số của nhóm đó và của mọi nhóm đứng trước nó.

Tần số tương đối của từng nhóm:
$$\frac{5}{50}=10\%,\quad\frac{12}{50}=24\%,\quad\frac{18}{50}=36\%,\quad\frac{10}{50}=20\%,\quad\frac{5}{50}=10\%.$$

Kiểm tra: $10\%+24\%+36\%+20\%+10\%=100\%$.

Tần số tích luỹ của từng nhóm:
$$5,\quad5+12=17,\quad17+18=35,\quad35+10=45,\quad45+5=50.$$

Kiểm tra: tần số tích luỹ của nhóm cuối bằng cỡ mẫu $50$.

Vậy ta có bảng

| Nhóm | $[140; 150)$ | $[150; 160)$ | $[160; 170)$ | $[170; 180)$ | $[180; 190)$ |
|---|---|---|---|---|---|
| Tần số tương đối | $10\%$ | $24\%$ | $36\%$ | $20\%$ | $10\%$ |
| Tần số tích luỹ | $5$ | $17$ | $35$ | $45$ | $50$ |

**Đáp số.** Tần số tương đối: $10\%, 24\%, 36\%, 20\%, 10\%$; tần số tích luỹ: $5, 17, 35, 45, 50$.
:::

### Thông hiểu

:::exercise Thông hiểu
Hai bảng ghép nhóm cân nặng (kg) sau có lỗi. Hãy chỉ ra lỗi và sửa lại.

a) $[40; 45)$, $[45; 50]$, $[50; 55)$, $[55; 60)$.

b) $[40; 45)$, $[45; 50)$, $[55; 60)$, $[60; 65)$.

::hint
**Kiến thức:** các nhóm phải liên tiếp, không chồng lấn và không bỏ trống.

**Các bước gợi ý**
1. Xét đầu mút phải của mỗi nhóm có trùng đầu mút trái của nhóm kế không.
2. Xem có khoảng nào chưa được phủ không.

::solution
Một bảng ghép nhóm đúng phải có các nhóm liên tiếp: nhóm nào cũng có dạng $[a; b)$, đầu mút phải của nhóm trước là đầu mút trái của nhóm sau, nên mỗi số liệu thuộc đúng một nhóm.

a) Nhóm $[45; 50]$ chứa cả số $50$. Số $50$ cũng thuộc nhóm $[50; 55)$ nên bị đếm hai lần, tức là hai nhóm chồng lấn tại $50$. Ta sửa nhóm này thành $[45; 50)$, khi đó $50$ chỉ thuộc nhóm $[50; 55)$.

b) Sau nhóm $[45; 50)$ là nhóm $[55; 60)$, nên các số liệu từ $50$ đến dưới $55$ không thuộc nhóm nào. Ta sửa bằng cách thêm nhóm $[50; 55)$, được các nhóm $[40; 45)$, $[45; 50)$, $[50; 55)$, $[55; 60)$, $[60; 65)$.

Vậy ở bảng a) lỗi là chồng lấn tại $50$, sửa thành $[45; 50)$; ở bảng b) lỗi là thiếu nhóm $[50; 55)$, sửa bằng cách thêm nhóm này.
:::

:::exercise Thông hiểu
Giả sử lượng nước sinh hoạt tiêu thụ mỗi tháng ($\text{m}^3$) của $50$ hộ gia đình được ghép nhóm: $[0; 5)$ có $4$ hộ, $[5; 10)$ có $16$ hộ, $[10; 15)$ có $18$ hộ, $[15; 20)$ có $9$ hộ, $[20; 25)$ có $3$ hộ. Có bao nhiêu phần trăm số hộ dùng dưới $15\ \text{m}^3$ một tháng?

::hint
**Kiến thức:** tần số tích luỹ của nhóm $[10; 15)$ cho số hộ dùng dưới $15\ \text{m}^3$.

**Các bước gợi ý**
1. Cộng các tần số của ba nhóm đầu.
2. Chia cho $50$ rồi nhân $100\%$.

::solution
Các nhóm $[0; 5)$, $[5; 10)$, $[10; 15)$ gồm các hộ dùng dưới $15\ \text{m}^3$ một tháng; hai nhóm còn lại dùng từ $15\ \text{m}^3$ trở lên.

Số hộ dùng dưới $15\ \text{m}^3$ là
$$4+16+18=38\ (\text{hộ}).$$

Cỡ mẫu là $50$ hộ nên tỉ lệ phần trăm cần tìm là
$$\frac{38}{50}\cdot100\%=76\%.$$

Vậy có $76\%$ số hộ dùng dưới $15\ \text{m}^3$ một tháng.
:::

:::exercise Thông hiểu
Cho mẫu số liệu ghép nhóm: $[0; 10)$ có $5$, $[10; 20)$ có $x$, $[20; 30)$ có $15$, $[30; 40)$ có $5$. Biết số trung bình ước lượng bằng $20$. Tìm $x$.

::hint
**Kiến thức:** $n=25+x$; giá trị đại diện là $5, 15, 25, 35$.

**Các bước gợi ý**
1. Viết $\bar{x}$ theo $x$.
2. Giải phương trình $\bar{x}=20$.

::solution
Các giá trị đại diện của bốn nhóm là $5$, $15$, $25$, $35$. Cỡ mẫu là $n=5+x+15+5=25+x$ (với $x$ nguyên dương).

Số trung bình ước lượng là
$$\bar{x}=\frac{5\cdot5+15x+25\cdot15+35\cdot5}{25+x}=\frac{575+15x}{25+x}.$$

Theo đề, $\bar{x}=20$, nên
$$\frac{575+15x}{25+x}=20\iff575+15x=500+20x\iff5x=75\iff x=15.$$

Giá trị $x=15$ là số nguyên dương nên thoả mãn.

Vậy $x=15$.
:::

### Vận dụng

:::exercise Vận dụng
Cho bảng thời gian đi học sau ($[0; 10)$: $6$; $[10; 20)$: $14$; $[20; 30)$: $12$; $[30; 40)$: $6$; $[40; 50)$: $2$). Xét tính đúng sai của các mệnh đề sau:

a) Nhóm $[10; 20)$ có tần số lớn nhất.

b) Tần số tương đối của nhóm $[20; 30)$ là $12\%$.

c) Có đúng $20$ bạn đi chưa đến $20$ phút.

d) Tần số tích luỹ của nhóm $[30; 40)$ là $38$.

::hint
**Kiến thức:** tần số tương đối là $\dfrac{m_i}{n}\cdot100\%$ với $n=40$; tần số tích luỹ là tổng cộng dồn.

**Các bước gợi ý**
1. a) So sánh các tần số.
2. b) Tính $\dfrac{12}{40}$.
3. c), d) Cộng dồn các tần số.

::solution
Cỡ mẫu là $6+14+12+6+2=40$.

a) **Đúng.** Các tần số lần lượt là $6, 14, 12, 6, 2$; tần số lớn nhất là $14$, ứng với nhóm $[10; 20)$.

b) **Sai.** Tần số tương đối của nhóm $[20; 30)$ là $\dfrac{12}{40}\cdot100\%=30\%$. Số $12$ là tần số, không phải tần số tương đối.

c) **Đúng.** Các bạn đi chưa đến $20$ phút thuộc hai nhóm $[0; 10)$ và $[10; 20)$, có $6+14=20$ bạn.

d) **Đúng.** Tần số tích luỹ của nhóm $[30; 40)$ là $6+14+12+6=38$.

Vậy các mệnh đề a), c), d) đúng; mệnh đề b) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Đúng.
:::

:::exercise Vận dụng
Chứng minh rằng nếu các nhóm của một mẫu số liệu ghép nhóm có cùng độ rộng $h$ thì các giá trị đại diện của chúng lập thành một cấp số cộng có công sai $h$.

::hint
**Kiến thức:** nhóm thứ $i$ là $[a_i; a_i+h)$ và nhóm kế tiếp bắt đầu từ $a_{i+1}=a_i+h$; ở bài cấp số cộng, dãy có hiệu liên tiếp không đổi là cấp số cộng.

**Các bước gợi ý**
1. Viết giá trị đại diện $c_i$ và $c_{i+1}$.
2. Tính $c_{i+1}-c_i$.

::solution
Giả sử các nhóm đều có độ rộng $h$ và nhóm thứ $i$ là $[a_i; a_i+h)$. Giá trị đại diện của nhóm này là trung điểm của nó:
$$c_i=\frac{a_i+(a_i+h)}{2}=a_i+\frac h2.$$

Các nhóm liên tiếp nên nhóm kế tiếp bắt đầu từ $a_i+h$, tức là $a_{i+1}=a_i+h$. Do đó
$$c_{i+1}=a_{i+1}+\frac h2=a_i+h+\frac h2.$$

Suy ra
$$c_{i+1}-c_i=\left(a_i+h+\frac h2\right)-\left(a_i+\frac h2\right)=h.$$

Hiệu $c_{i+1}-c_i=h$ không đổi với mọi $i$.

Vậy dãy các giá trị đại diện $(c_i)$ là một cấp số cộng có công sai $h$.

**Đáp số.** Các giá trị đại diện lập thành cấp số cộng công sai $h$.
:::

:::exercise Vận dụng
Một mẫu số liệu ghép nhóm có $k$ nhóm cùng độ rộng $h$, tất cả có cùng tần số. Chứng minh số trung bình ước lượng bằng trung điểm của đoạn $[a_1; a_{k+1}]$, với $a_1$ là đầu mút trái của nhóm đầu và $a_{k+1}$ là đầu mút phải của nhóm cuối.

::hint
**Kiến thức:** các giá trị đại diện lập thành cấp số cộng công sai $h$; tổng $k$ số hạng đầu của cấp số cộng là $S_k=\dfrac{k(c_1+c_k)}{2}$.

**Các bước gợi ý**
1. Với cùng tần số $m$, $n=km$ và $\bar{x}=\dfrac{c_1+\dots+c_k}{k}$.
2. Dùng $c_1=a_1+\dfrac h2$ và $c_k=a_{k+1}-\dfrac h2$.

::solution
Các nhóm là $[a_1; a_2)$, $[a_2; a_3)$, $\dots$, $[a_k; a_{k+1})$ với $a_{i+1}-a_i=h$. Giá trị đại diện của nhóm thứ $i$ là $c_i=\dfrac{a_i+a_{i+1}}{2}$.

Gọi $m$ là tần số chung của mỗi nhóm. Khi đó cỡ mẫu là $n=km$ và
$$\bar{x}=\frac{m\left(c_1+c_2+\dots+c_k\right)}{km}=\frac{c_1+c_2+\dots+c_k}{k}.$$

Các giá trị $c_1, c_2,\dots,c_k$ cách đều nhau với hiệu $h$, nên lập thành một cấp số cộng. Do đó
$$c_1+c_2+\dots+c_k=\frac{k\left(c_1+c_k\right)}{2},$$
suy ra $\bar{x}=\dfrac{c_1+c_k}{2}$.

Ta có $c_1=a_1+\dfrac h2$ và $c_k=a_{k+1}-\dfrac h2$ (vì nhóm cuối là $[a_k; a_{k+1})$ với $a_k=a_{k+1}-h$). Do đó
$$\bar{x}=\frac{\left(a_1+\frac h2\right)+\left(a_{k+1}-\frac h2\right)}{2}=\frac{a_1+a_{k+1}}{2}.$$

Vậy số trung bình ước lượng bằng trung điểm của đoạn $[a_1; a_{k+1}]$.

**Đáp số.** $\bar{x}=\dfrac{a_1+a_{k+1}}{2}$, trung điểm của $[a_1; a_{k+1}]$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Một bảng tần số ghép nhóm có năm nhóm $[0; 10)$, $[10; 20)$, $[20; 30)$, $[30; 40)$, $[40; 50)$ bị mờ một số ô. Biết nhóm $[0; 10)$ có tần số $4$, nhóm $[20; 30)$ có tần số $18$ và tần số tương đối $36\%$, nhóm $[40; 50)$ có tần số $3$, và tần số tích luỹ của nhóm $[10; 20)$ là $14$. Tìm cỡ mẫu và tần số của nhóm $[10; 20)$ và nhóm $[30; 40)$.

::hint
**Kiến thức:** $f_i=\dfrac{m_i}{n}\cdot100\%$ cho phép tìm $n$; tần số tích luỹ và tổng các tần số bằng $n$.

**Các bước gợi ý**
1. Từ $\dfrac{18}{n}=36\%$ tìm $n$.
2. Tìm tần số nhóm $[10; 20)$ từ tần số tích luỹ $14$.
3. Tìm tần số nhóm $[30; 40)$ từ tổng bằng $n$.

::solution
Gọi $n$ là cỡ mẫu và $m_1, m_2, m_3, m_4, m_5$ là tần số của năm nhóm theo thứ tự. Theo đề, $m_1=4$, $m_3=18$, $m_5=3$.

Nhóm $[20; 30)$ có tần số $18$ và tần số tương đối $36\%$ nên
$$\frac{18}{n}=0{,}36\iff n=\frac{18}{0{,}36}=50.$$

Tần số tích luỹ của nhóm $[10; 20)$ là tổng tần số của hai nhóm đầu, nên
$$m_1+m_2=14\iff4+m_2=14\iff m_2=10.$$

Tổng các tần số bằng cỡ mẫu nên $m_1+m_2+m_3+m_4+m_5=50$. Do đó
$$m_4=50-(4+10+18+3)=50-35=15.$$

Vậy cỡ mẫu là $50$, nhóm $[10; 20)$ có tần số $10$ và nhóm $[30; 40)$ có tần số $15$.

**Đáp số.** $n=50$; nhóm $[10; 20)$ có $10$; nhóm $[30; 40)$ có $15$.
:::

:::exercise Vận dụng cao
Các lớp $[0,10),...,[40,50)$ có tần số $2,5,9,6,4$. Ước lượng trung bình, trung vị và mốt, làm tròn đến hàng phần trăm.
::hint
Dùng trung điểm; lớp trung vị, mốt là $[20,30)$.
::solution
$n=26$, tổng các tích của tần số với giá trị đại diện $700$: $\bar x\approx26,92$. $Me=20+\frac{13-7}{9}\cdot10\approx26,67$. $Mo=20+\frac4{4+3}\cdot10\approx25,71$. Kiểm tra tần số tích lũy: 7 rồi 16.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Mẫu số liệu ghép nhóm](lesson:grouped-data)
- [Các số đặc trưng đo xu thế trung tâm](lesson:grouped-central-tendency)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:grouped-central) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
