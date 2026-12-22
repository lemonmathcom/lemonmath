---
title: "Số: phân số, luỹ thừa, căn thức và dạng chuẩn"
description: "GCSE Toán cấp Higher: phân số không dùng máy tính, số thập phân tuần hoàn, số mũ âm và số mũ phân số, căn thức, dạng chuẩn, cận và khoảng sai số."
minutes: 45
---

:::goals
- Tính với phân số, hỗn số và số thập phân không dùng máy tính, viết số thập phân vô hạn tuần hoàn thành phân số.
- Dùng các quy tắc luỹ thừa, kể cả số mũ âm và số mũ phân số, và tính toán với dạng chuẩn.
- Rút gọn căn thức và trục căn thức ở mẫu.
- Viết khoảng sai số và dùng cận trên, cận dưới trong phép tính.
:::

Có một câu hỏi nghe như đố mẹo mà mình rất thích: $0{,}2\dot7$ có phải là một phân số không? Nó kéo dài mãi, $0{,}27777\ldots$, nên thoạt nhìn thì có vẻ là không. Thế mà chỉ sau vài dòng đại số nhẹ nhàng, nó trở thành đúng $\dfrac{5}{18}$. Trong đề GCSE, những câu hỏi về số có rất nhiều khoảnh khắc như vậy, khi một cách làm bình tĩnh và có phương pháp thắng mọi phỏng đoán vội vàng. Và ở bài thi không máy tính, những cách làm ấy chính là tất cả những gì bạn mang theo.

Mảng Số chiếm $15\%$ số điểm ở cấp Higher và $25\%$ ở cấp Foundation (tỉ trọng của Ofqual, đối chiếu ngày 21/12/2026 với [quy định của Ofqual cho GCSE Toán](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Nhưng các kĩ năng của nó còn lặng lẽ có mặt trong mọi chủ đề khác: căn thức trong bài Pythagore, luỹ thừa trong bài tăng trưởng, cận trong bài đo đạc. Phần lớn nội dung này bạn đã học từ lớp 6 đến lớp 9, trong các bài [phân số](lesson:g6-multiply-divide-fractions), [số thập phân vô hạn tuần hoàn](lesson:recurring-decimals) và [căn bậc hai](lesson:simplifying-root-expressions). Điều GCSE thêm vào là phong cách đề thi riêng của nó: đáp số chính xác, những câu "chứng tỏ rằng" và một cách trình bày gọn gàng, dễ theo dõi.

## Phân số, số thập phân và số thập phân tuần hoàn

Các quy tắc vẫn là những gì bạn đã quen từ những năm cấp hai: quy đồng mẫu để cộng trừ, tử nhân tử và mẫu nhân mẫu để nhân, nhân với số nghịch đảo để chia. Trong phòng thi, thói quen nhỏ cứu được nhiều điểm nhất là **đổi hỗn số ra phân số trước**. Vì sao vậy? Vì $2\dfrac23\cdot1\dfrac12$ không bằng $2\cdot1$ cộng $\dfrac23\cdot\dfrac12$; hỗn số thực chất là một tổng, và phép nhân không tách tổng theo kiểu đó.

:::example Hỗn số không dùng máy tính
Tính $2\dfrac23:1\dfrac19-\dfrac35$. Viết kết quả dưới dạng hỗn số tối giản. [3 điểm]

**Lời giải.** Đổi các hỗn số ra phân số, ta có $2\dfrac23=\dfrac83$ và $1\dfrac19=\dfrac{10}{9}$.

Chia cho $\dfrac{10}{9}$ là nhân với $\dfrac{9}{10}$:
$$\frac83:\frac{10}{9}=\frac83\cdot\frac{9}{10}=\frac{72}{30}=\frac{12}{5}.$$

Sau đó trừ đi:
$$\frac{12}{5}-\frac35=\frac95=1\frac45.$$

Vậy kết quả là $1\dfrac45$.
:::

**Số thập phân vô hạn tuần hoàn** có một nhóm chữ số lặp lại mãi. Để đổi nó ra phân số, ta viết hai đẳng thức có phần đuôi lặp giống hệt nhau rồi trừ cho nhau, để cái đuôi dài vô tận ấy biến mất. Nếu chu kì không bắt đầu ngay sau dấu phẩy, ta khéo léo nhân trước để đẩy nó về đúng chỗ.

:::example Số thập phân tuần hoàn có chu kì bắt đầu muộn
Chứng tỏ rằng $0{,}2\dot7=\dfrac{5}{18}$. [2 điểm]

**Lời giải.** Đặt $x=0{,}2777\ldots$ Chỉ chữ số $7$ lặp lại, và nó bắt đầu từ chữ số thập phân thứ hai.

Nhân với $10$ và với $100$, ta được hai số có cùng phần đuôi:
$$10x=2{,}777\ldots,\qquad 100x=27{,}777\ldots$$

Trừ vế theo vế, phần đuôi triệt tiêu:
$$100x-10x=27{,}777\ldots-2{,}777\ldots,\quad\text{nên}\quad 90x=25.$$

Suy ra $x=\dfrac{25}{90}=\dfrac{5}{18}$, đúng như yêu cầu.
:::

Nhận xét. Toàn bộ mẹo nhỏ này nằm ở chỗ nhân với $10$ và $100$ chứ không phải $1$ và $10$: nhờ vậy, hai phần đuôi khớp nhau hoàn toàn. Nếu được dùng máy tính, bạn có thể kiểm tra nhanh: bấm $5:18$ sẽ được $0{,}27777\ldots$

## Luỹ thừa và dạng chuẩn

:::theorem Các quy tắc luỹ thừa
Với $a\ne0$:
$$a^m\cdot a^n=a^{m+n},\quad a^m:a^n=a^{m-n},\quad \left(a^m\right)^n=a^{mn},\quad a^0=1,$$
$$a^{-n}=\frac{1}{a^n},\qquad a^{\frac1n}=\sqrt[n]{a},\qquad a^{\frac mn}=\left(\sqrt[n]{a}\right)^m.$$
:::

Có bao giờ bạn tự hỏi vì sao $a^{-1}$ phải bằng $\dfrac1a$ không? Hãy nhìn dãy $2^3=8$, $2^2=4$, $2^1=2$, $2^0=1$: mỗi lần số mũ giảm một, giá trị chia cho $2$. Đi thêm một bước nữa thì $2^{-1}=\dfrac12$. Tương tự, $a^{\frac12}\cdot a^{\frac12}=a^1$, nên $a^{\frac12}$ buộc phải là $\sqrt a$. Các quy tắc ấy không do ai bịa ra cho rắc rối; chúng là cái giá tự nhiên phải trả để giữ cho quy luật được trọn vẹn.

Khi gặp số mũ phân số, hãy khai căn trước rồi mới luỹ thừa, để các con số luôn nhỏ và dễ thở. Còn khi cơ số là phân số và số mũ âm, bạn cứ bình tĩnh lật phân số trước đã.

:::example Số mũ phân số âm
Giá trị của $\left(\dfrac{27}{8}\right)^{-\frac23}$ là
A. $\dfrac49$
B. $-\dfrac94$
C. $\dfrac94$
D. $-\dfrac49$

**Lời giải.** Dấu trừ ở số mũ nghĩa là lấy nghịch đảo, nên ta lật phân số:
$$\left(\frac{27}{8}\right)^{-\frac23}=\left(\frac{8}{27}\right)^{\frac23}.$$

Mẫu $3$ của số mũ là căn bậc ba, tử $2$ là bình phương:
$$\left(\frac{8}{27}\right)^{\frac23}=\left(\sqrt[3]{\frac{8}{27}}\right)^2=\left(\frac23\right)^2=\frac49.$$

Vậy giá trị là $\dfrac49$, chọn đáp án **A**. Phương án C do quên lấy nghịch đảo, còn các phương án âm do nghĩ rằng số mũ âm làm số trở thành số âm.
:::

**Dạng chuẩn** viết một số thành $A\cdot10^n$ với $1\le A<10$ và $n$ là số nguyên. Khi nhân hay chia, bạn xử lí riêng phần $A$ và phần luỹ thừa của $10$, rồi cuối cùng điều chỉnh lại để $A$ nằm giữa $1$ và $10$.

:::example Số tệp trên máy chủ
Một trung tâm dữ liệu lưu $3{,}6\cdot10^{15}$ byte video. Mỗi tệp video có dung lượng $4{,}5\cdot10^{6}$ byte. Không dùng máy tính, tính số tệp được lưu. Viết kết quả ở dạng chuẩn. [2 điểm]

**Lời giải.** Số tệp bằng tổng dung lượng chia cho dung lượng một tệp:
$$\frac{3{,}6\cdot10^{15}}{4{,}5\cdot10^{6}}=\frac{3{,}6}{4{,}5}\cdot10^{15-6}=0{,}8\cdot10^{9}.$$

Vì $0{,}8$ nhỏ hơn $1$ nên ta điều chỉnh: $0{,}8\cdot10^9=8\cdot10^{-1}\cdot10^9=8\cdot10^8$.

Vậy trung tâm lưu $8\cdot10^8$ tệp.
:::

## Căn thức

**Căn thức** (surd) là căn không phải số nguyên, như $\sqrt2$ hay $\sqrt{12}$. Khi đề hỏi đáp số chính xác, ta giữ nguyên căn thức thay vì làm tròn. May mắn là chỉ hai quy tắc đơn giản đã làm được gần hết mọi việc:
$$\sqrt{ab}=\sqrt a\sqrt b,\qquad (\sqrt a)^2=a.$$
Để **rút gọn**, đưa thừa số chính phương lớn nhất ra ngoài: $\sqrt{75}=\sqrt{25\cdot3}=5\sqrt3$. Để **trục căn thức ở mẫu**, làm cho mẫu thành số nguyên. Với $\dfrac{k}{\sqrt a}$, nhân cả tử và mẫu với $\sqrt a$. Với $\dfrac{k}{b-\sqrt a}$, nhân với $b+\sqrt a$: hiệu hai bình phương $(b-\sqrt a)(b+\sqrt a)=b^2-a$ không còn căn.

:::example Rút gọn và trục căn thức
a) Rút gọn $\sqrt{75}+\sqrt{12}$.
b) Trục căn thức ở mẫu của $\dfrac{10}{3-\sqrt5}$. Viết kết quả dưới dạng $\dfrac{a+b\sqrt5}{c}$ với $a$, $b$, $c$ là số nguyên. [3 điểm]

**Lời giải.** a) Đưa thừa số chính phương ra ngoài, ta có $\sqrt{75}=\sqrt{25}\sqrt3=5\sqrt3$ và $\sqrt{12}=\sqrt4\sqrt3=2\sqrt3$.

Do đó $\sqrt{75}+\sqrt{12}=5\sqrt3+2\sqrt3=7\sqrt3$.

b) Nhân cả tử và mẫu với $3+\sqrt5$:
$$\frac{10}{3-\sqrt5}=\frac{10(3+\sqrt5)}{(3-\sqrt5)(3+\sqrt5)}=\frac{30+10\sqrt5}{9-5}=\frac{30+10\sqrt5}{4}.$$

Chia cả tử và mẫu cho $2$, ta được $\dfrac{15+5\sqrt5}{2}$.

Vậy a) $7\sqrt3$; b) $\dfrac{15+5\sqrt5}{2}$.
:::

## Cận và khoảng sai số

Một số đo được cho với độ chính xác nào đó, nếu nhìn kĩ, thực ra có thể nằm bất kì đâu trong phạm vi **nửa đơn vị** của độ chính xác ấy, về cả hai phía. Độ dài $w=7{,}5$ cm làm tròn đến $0{,}5$ cm gần nhất nằm trong **khoảng sai số**
$$7{,}25\le w<7{,}75.$$
Cận dưới được lấy, còn cận trên thì không, bởi chính $7{,}75$ sẽ được làm tròn lên $8$. Nếu một số bị **cắt bớt** (truncated) chứ không làm tròn, khoảng sai số kéo dài trọn một đơn vị về phía trên: $3{,}7$ cắt bớt đến $1$ chữ số thập phân nghĩa là $3{,}7\le y<3{,}8$.

Khi đứng trước một phép tính với các số đã làm tròn, bạn hãy tự hỏi: cận nào của mỗi số làm kết quả lớn nhất, hoặc nhỏ nhất?

| Phép tính | Cận trên | Cận dưới |
|---|---|---|
| $a+b$ hoặc $a\cdot b$ | trên với trên | dưới với dưới |
| $a-b$ | trên $-$ dưới | dưới $-$ trên |
| $a:b$ | trên $:$ dưới | dưới $:$ trên |

:::example Viên gạch và các cận
Một viên gạch hình chữ nhật dài $12$ cm (làm tròn đến xăng-ti-mét) và rộng $7{,}5$ cm (làm tròn đến $0{,}5$ cm gần nhất).
a) Viết khoảng sai số của chiều rộng $w$. [1 điểm]
b) Tính cận dưới của diện tích viên gạch. [2 điểm]

**Lời giải.** *Hiểu đề.* Ta có hai số đo, mỗi số được làm tròn theo một cách riêng; điều cần tìm là diện tích nhỏ nhất mà viên gạch thực sự có thể có.

*Tìm cách giải.* Tìm cận dưới của mỗi kích thước rồi nhân, vì tích nhỏ nhất khi cả hai thừa số nhỏ nhất.

*Giải.* a) Một nửa của $0{,}5$ cm là $0{,}25$ cm, nên $7{,}25\le w<7{,}75$.

b) Chiều dài nằm trong khoảng $11{,}5\le l<12{,}5$, nên cận dưới của nó là $11{,}5$ cm. Cận dưới của diện tích là
$$11{,}5\cdot7{,}25=83{,}375\ \text{cm}^2.$$

*Nhìn lại.* Diện tích tính từ các giá trị đã làm tròn là $12\cdot7{,}5=90$ cm$^2$, và cận vừa tìm nhỏ hơn một chút, đúng như ta chờ đợi. Nếu cần cận trên thì sao? Ta dùng $12{,}5$ và $7{,}75$, được $96{,}875$ cm$^2$.

Vậy khoảng sai số là $7{,}25\le w<7{,}75$ và cận dưới của diện tích là $83{,}375$ cm$^2$.
:::

:::warning Những cái bẫy thường gặp
- **Số mũ âm.** $4^{-\frac12}=\dfrac12$, không phải $-2$: số mũ âm là lấy nghịch đảo, không bao giờ làm số thành số âm.
- **Cộng căn thức.** $\sqrt9+\sqrt{16}=3+4=7$, nhưng $\sqrt{25}=5$. Căn không cộng như vậy: $\sqrt a+\sqrt b\ne\sqrt{a+b}$.
- **Dạng chuẩn.** $12\cdot10^3$ chưa phải dạng chuẩn; phải viết $1{,}2\cdot10^4$.
- **Cận của một hiệu.** Cận trên của $a-b$ là cận trên của $a$ trừ cận **dưới** của $b$.
- **Khoảng sai số.** Dùng $\le$ ở đầu dưới và $<$ ở đầu trên.
- **Số thập phân tuần hoàn.** Nếu chu kì bắt đầu muộn, hãy nhân với hai luỹ thừa khác nhau của $10$, không phải $1$ và $10$.

Hầu như ai cũng từng vấp ít nhất một lần ở những chỗ này, nên nếu bạn cũng vậy thì đừng lo. Hiểu thật kĩ vì sao mỗi quy tắc đúng chính là cách phòng tránh bền vững nhất.
:::

:::tip Những phép kiểm tra chỉ tốn mười giây
- Ở bài có máy tính, ngay sau câu phân số hay số thập phân tuần hoàn, hãy bấm phân số vừa tìm và so phần thập phân.
- Ở câu "chứng tỏ rằng" với căn thức, bình phương đáp số hoặc nhân ngược lại để kiểm tra.
- Với các cận, hãy ước lượng trước bằng giá trị đã làm tròn: cận trên phải lớn hơn, còn cận dưới phải nhỏ hơn giá trị đó.
- Với dạng chuẩn, đếm chữ số: $8\cdot10^8$ là $800$ triệu, một con số hợp lí cho một trung tâm dữ liệu khổng lồ.
:::

:::terms
- hỗn số / phân số có tử lớn hơn mẫu | mixed number / improper fraction
- số nghịch đảo | reciprocal
- số thập phân vô hạn tuần hoàn | recurring decimal
- số mũ, các quy tắc về luỹ thừa | index, laws of indices
- dạng chuẩn (dạng a × 10ⁿ) | standard form
- căn thức | surd
- trục căn thức ở mẫu | rationalise the denominator
- khoảng sai số | error interval
- cận trên / cận dưới | upper bound / lower bound
- cắt bớt chữ số (không làm tròn) | truncate
:::

Phân số, luỹ thừa và dạng chuẩn xuất hiện trong cả đề có máy tính lẫn không máy tính. Bạn luyện tính tay thật chắc để không phụ thuộc vào máy.

## Bài tập tương tự

:::exercise
Tính $3\dfrac12\cdot1\dfrac37-2\dfrac14$. Viết kết quả dưới dạng hỗn số.

::hint
**Kiến thức:** đổi hỗn số ra phân số trước khi nhân.

**Gợi ý các bước:**
1. Viết $3\dfrac12=\dfrac72$, $1\dfrac37=\dfrac{10}{7}$ và $2\dfrac14=\dfrac94$.
2. Nhân, rút gọn, rồi quy đồng mẫu để trừ.

::solution
Đổi các hỗn số ra phân số, ta có $3\dfrac12=\dfrac72$, $1\dfrac37=\dfrac{10}{7}$ và $2\dfrac14=\dfrac94$.

Thực hiện phép nhân trước, ta có
$$\frac72\cdot\frac{10}{7}=\frac{70}{14}=5.$$

Sau đó trừ:
$$5-\frac94=\frac{20}{4}-\frac94=\frac{11}{4}=2\frac34.$$

Vậy $3\dfrac12\cdot1\dfrac37-2\dfrac14=2\dfrac34$.

**Đáp số.** $2\dfrac34$.
:::

:::exercise
Chứng tỏ rằng $0{,}3\dot8=\dfrac{7}{18}$.

::hint
**Kiến thức:** chỉ chữ số $8$ lặp lại, và nó bắt đầu từ chữ số thập phân thứ hai.

**Gợi ý các bước:**
1. Đặt $x=0{,}3888\ldots$ rồi viết $10x$ và $100x$.
2. Trừ để khử phần đuôi, rồi rút gọn.

::solution
Đặt $x=0{,}3888\ldots$ Nhân với $10$ và với $100$, ta được
$$10x=3{,}888\ldots,\qquad 100x=38{,}888\ldots$$

Trừ vế theo vế, phần đuôi lặp triệt tiêu:
$$100x-10x=35,\quad\text{nên}\quad 90x=35.$$

Suy ra $x=\dfrac{35}{90}=\dfrac{7}{18}$, đúng như yêu cầu.

**Đáp số.** $0{,}3\dot8=\dfrac{7}{18}$.
:::

:::exercise
Tính giá trị chính xác của $\left(\dfrac{16}{81}\right)^{-\frac34}$.

::hint
**Kiến thức:** $a^{-n}=\dfrac{1}{a^n}$ và $a^{\frac34}=\left(\sqrt[4]{a}\right)^3$.

**Gợi ý các bước:**
1. Lật phân số để bỏ dấu trừ.
2. Khai căn bậc bốn, rồi lập phương.

::solution
Số mũ âm nghĩa là lấy nghịch đảo, nên
$$\left(\frac{16}{81}\right)^{-\frac34}=\left(\frac{81}{16}\right)^{\frac34}.$$

Vì $3^4=81$ và $2^4=16$ nên căn bậc bốn của $\dfrac{81}{16}$ là $\dfrac32$. Lập phương lên, ta được
$$\left(\frac32\right)^3=\frac{27}{8}.$$

Vậy $\left(\dfrac{16}{81}\right)^{-\frac34}=\dfrac{27}{8}$.

**Đáp số.** $\dfrac{27}{8}$.
:::

:::exercise
Trục căn thức ở mẫu của $\dfrac{6}{\sqrt7+2}$. Viết kết quả dưới dạng $a\sqrt7+b$ với $a$, $b$ là số nguyên.

::hint
**Kiến thức:** $(\sqrt7+2)(\sqrt7-2)=7-4=3$.

**Gợi ý các bước:**
1. Nhân cả tử và mẫu với $\sqrt7-2$.
2. Rút gọn phân số.

::solution
Nhân cả tử và mẫu với $\sqrt7-2$, ta có
$$\frac{6}{\sqrt7+2}=\frac{6(\sqrt7-2)}{(\sqrt7+2)(\sqrt7-2)}=\frac{6(\sqrt7-2)}{7-4}=\frac{6(\sqrt7-2)}{3}.$$

Chia cho $3$, ta được $2(\sqrt7-2)=2\sqrt7-4$.

Vậy $\dfrac{6}{\sqrt7+2}=2\sqrt7-4$.

**Đáp số.** $2\sqrt7-4$.
:::

:::exercise
Một tấm thảm hình chữ nhật dài $15$ cm (làm tròn đến xăng-ti-mét) và rộng $4{,}5$ cm (làm tròn đến $0{,}5$ cm gần nhất). Tính cận trên của diện tích tấm thảm.

::hint
**Kiến thức:** số đo nằm trong phạm vi nửa đơn vị quanh giá trị làm tròn; tích lớn nhất khi cả hai thừa số lớn nhất.

**Gợi ý các bước:**
1. Viết cận trên của chiều dài và chiều rộng.
2. Nhân hai cận đó.

::solution
Chiều dài nằm trong khoảng $14{,}5\le l<15{,}5$, nên cận trên của nó là $15{,}5$ cm.

Chiều rộng nằm trong khoảng $4{,}25\le w<4{,}75$, nên cận trên của nó là $4{,}75$ cm.

Diện tích lớn nhất khi cả hai kích thước lớn nhất:
$$15{,}5\cdot4{,}75=73{,}625\ \text{cm}^2.$$

Vậy cận trên của diện tích là $73{,}625$ cm$^2$.

**Đáp số.** $73{,}625$ cm$^2$.
:::

## Bài tập vận dụng

:::exercise
Ánh sáng đi với tốc độ khoảng $3\cdot10^8$ mét mỗi giây. Khoảng cách từ Mặt Trời đến Trái Đất khoảng $1{,}5\cdot10^{11}$ mét. Không dùng máy tính, tính thời gian ánh sáng Mặt Trời đến Trái Đất. Viết kết quả theo phút và giây.

::hint
**Kiến thức:** thời gian $=\dfrac{\text{quãng đường}}{\text{tốc độ}}$; chia phần số và trừ số mũ của $10$.

**Gợi ý các bước:**
1. Tính $\dfrac{1{,}5\cdot10^{11}}{3\cdot10^8}$.
2. Đổi số giây ra phút và giây.

::solution
Thời gian bằng quãng đường chia tốc độ:
$$\frac{1{,}5\cdot10^{11}}{3\cdot10^8}=0{,}5\cdot10^{3}=500\ \text{s}.$$

Vì $500=8\cdot60+20$ nên thời gian là $8$ phút $20$ giây.

Vậy ánh sáng Mặt Trời đến Trái Đất mất khoảng $8$ phút $20$ giây.

**Đáp số.** Khoảng $500$ s, tức $8$ phút $20$ giây.
:::

:::exercise
Một thang máy chở hàng có giới hạn an toàn $615$ kg. Người ta xếp chín thùng hàng vào thang. Mỗi thùng nặng $68$ kg, làm tròn đến ki-lô-gam. Người quản lí kho có thể chắc chắn rằng tải trọng nằm trong giới hạn an toàn không? Giải thích.

::hint
**Kiến thức:** muốn chắc chắn thì ngay cả tổng lớn nhất có thể cũng phải nằm trong giới hạn.

**Gợi ý các bước:**
1. Tìm cận trên khối lượng một thùng.
2. Nhân với $9$ rồi so sánh với $615$ kg.

::solution
Khối lượng mỗi thùng nằm trong khoảng $67{,}5\le m<68{,}5$ kg, nên cận trên của một thùng là $68{,}5$ kg.

Cận trên của tổng tải trọng là
$$9\cdot68{,}5=616{,}5\ \text{kg}.$$

Vì $616{,}5>615$ nên tổng thực tế có thể vượt giới hạn. (Cận dưới $9\cdot67{,}5=607{,}5$ kg nhỏ hơn giới hạn, nên có thể vẫn an toàn, nhưng không chắc chắn được.)

Vậy người quản lí không thể chắc chắn: tải trọng có thể lên tới $616{,}5$ kg, lớn hơn $615$ kg.

**Đáp số.** Không; cận trên của tải trọng là $616{,}5$ kg $>615$ kg.
:::

:::exercise
Một tam giác vuông có hai cạnh góc vuông dài $(2+\sqrt3)$ cm và $(2-\sqrt3)$ cm.
a) Chứng tỏ rằng diện tích tam giác là $\dfrac12$ cm$^2$.
b) Tính độ dài chính xác của cạnh huyền.

::hint
**Kiến thức:** $(a+b)(a-b)=a^2-b^2$; $(a\pm b)^2=a^2\pm2ab+b^2$; định lí Pythagore.

**Gợi ý các bước:**
1. Diện tích $=\dfrac12\cdot$ tích hai cạnh góc vuông.
2. Bình phương từng cạnh, cộng lại, rồi lấy căn bậc hai.

::solution
a) Diện tích tam giác vuông bằng nửa tích hai cạnh góc vuông:
$$\frac12(2+\sqrt3)(2-\sqrt3)=\frac12(4-3)=\frac12\ \text{cm}^2.$$

b) Theo định lí Pythagore, cạnh huyền $h$ thoả mãn $h^2=(2+\sqrt3)^2+(2-\sqrt3)^2$. Khai triển, ta được
$$h^2=(7+4\sqrt3)+(7-4\sqrt3)=14.$$

Vậy diện tích là $\dfrac12$ cm$^2$ và cạnh huyền dài $\sqrt{14}$ cm.

**Đáp số.** a) $\dfrac12$ cm$^2$; b) $\sqrt{14}$ cm.
:::

:::exercise
a) Giải phương trình $9^{x+1}=27^{x}$.
b) Biết $\dfrac{1}{\sqrt8}=2^n$, tìm giá trị của $n$.

::hint
**Kiến thức:** viết mọi số thành luỹ thừa của cùng một số nguyên tố; hai luỹ thừa cùng cơ số bằng nhau thì số mũ bằng nhau.

**Gợi ý các bước:**
1. a) Viết $9=3^2$ và $27=3^3$.
2. b) Viết $\sqrt8=2^{\frac32}$, rồi lấy nghịch đảo.

::solution
a) Vì $9=3^2$ và $27=3^3$ nên phương trình trở thành
$$3^{2(x+1)}=3^{3x},\quad\text{suy ra}\quad 2x+2=3x.$$

Do đó $x=2$. Thử lại: $9^3=729=27^2$.

b) Ta có $\sqrt8=\left(2^3\right)^{\frac12}=2^{\frac32}$, nên
$$\frac{1}{\sqrt8}=2^{-\frac32}.$$

Vậy a) $x=2$; b) $n=-\dfrac32$.

**Đáp số.** a) $x=2$; b) $n=-\dfrac32$.
:::

:::exercise Thử thách
Chứng tỏ rằng $\dfrac{\sqrt{18}+\sqrt8}{\sqrt2-1}$ viết được dưới dạng $a+b\sqrt2$ với $a$, $b$ là số nguyên, và tìm $a$, $b$.

::hint
**Kiến thức:** rút gọn căn thức trước; trục căn thức nhờ $(\sqrt2-1)(\sqrt2+1)=1$.

**Gợi ý các bước:**
1. Rút gọn tử số thành một bội của $\sqrt2$.
2. Nhân cả tử và mẫu với $\sqrt2+1$ rồi khai triển.

::solution
Trước hết rút gọn tử số: $\sqrt{18}=3\sqrt2$ và $\sqrt8=2\sqrt2$, nên $\sqrt{18}+\sqrt8=5\sqrt2$.

Tiếp theo, nhân cả tử và mẫu với $\sqrt2+1$:
$$\frac{5\sqrt2}{\sqrt2-1}=\frac{5\sqrt2(\sqrt2+1)}{(\sqrt2-1)(\sqrt2+1)}=\frac{5\cdot2+5\sqrt2}{2-1}=10+5\sqrt2.$$

Vậy biểu thức bằng $10+5\sqrt2$, với $a=10$ và $b=5$.

**Đáp số.** $a=10$, $b=5$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Giá trị của $4^{-\frac12}$ là
A. $-2$
B. $\dfrac12$
C. $-\dfrac12$
D. $2$
::key B
$4^{\frac12}=2$, và dấu trừ cho số nghịch đảo $\dfrac12$.

::mc TH
Số $0{,}000507$ viết ở dạng chuẩn là
A. $5{,}07\cdot10^{4}$
B. $50{,}7\cdot10^{-5}$
C. $5{,}07\cdot10^{-3}$
D. $5{,}07\cdot10^{-4}$
::key D
Dấu phẩy dời sang phải $4$ chữ số. Phương án B chưa phải dạng chuẩn vì $50{,}7>10$.

::mc TH
Số $n$ bằng $240$ khi làm tròn đến hàng chục. Khoảng sai số của $n$ là
A. $230\le n<250$
B. $239{,}5\le n<240{,}5$
C. $235\le n<245$
D. $235<n\le245$
::key C
Một nửa của $10$ là $5$; lấy cận dưới, không lấy cận trên.

::mc TH
$\dfrac{12}{\sqrt3}$ rút gọn được thành
A. $4\sqrt3$
B. $4$
C. $6$
D. $36\sqrt3$
::key A
$\dfrac{12\sqrt3}{3}=4\sqrt3$.

::tf TH NB TH TH
Xét tính đúng sai của các mệnh đề sau:
a) $\sqrt8\cdot\sqrt2=4$.
b) $\sqrt9+\sqrt{16}=\sqrt{25}$.
c) $8^{\frac23}=4$.
d) $(\sqrt5-1)(\sqrt5+1)=4$.
::key Đ S Đ Đ
a) Đúng: $\sqrt{16}=4$. b) Sai: vế trái bằng $7$, vế phải bằng $5$. c) Đúng: $\sqrt[3]8=2$ và $2^2=4$. d) Đúng: $5-1=4$.

::sa TH
Số $0{,}\dot3\dot6$ viết được dưới dạng $\dfrac{a}{11}$. Tìm $a$.
::key 4
$100x-x=36$, nên $x=\dfrac{36}{99}=\dfrac{4}{11}$.

::sa VD
Biết $x=8{,}2$ (làm tròn đến $1$ chữ số thập phân) và $y=3$ (làm tròn đến hàng đơn vị). Tính cận trên của $x-y$.
::key 5,75
Cận trên của $x$ trừ cận dưới của $y$: $8{,}25-2{,}5=5{,}75$.
:::
