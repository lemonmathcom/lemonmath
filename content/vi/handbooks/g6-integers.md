---
title: "Số nguyên và các phép tính"
slug: so-nguyen-va-cac-phep-tinh-lop-6
grade: 6
chapter: g6-integers
description: "Toán lớp 6 • Số nguyên và các phép tính. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Trên trục số, bạn đứng ở điểm $-2$. Nếu đi đúng $5$ đơn vị, bạn có thể dừng ở những vị trí nào?

Chỉ một câu hỏi trên trục số mà đã có hơn một đáp án, vì số âm mở ra cả một nửa trục số mới. Cẩm nang này giúp bạn quen với số nguyên, các phép tính, quy tắc dấu ngoặc và ước, bội của số nguyên, để những dấu trừ không còn làm bạn rối.

## Kiến thức cần nhớ

:::definition Số nguyên âm, tập hợp số nguyên
- Các số $-1$; $-2$; $-3$; … là các **số nguyên âm**.
- Các số $1$; $2$; $3$; … là các **số nguyên dương** (có khi viết $+1$; $+2$; $+3$; …).
- Tập hợp gồm các số nguyên âm, số $0$ và các số nguyên dương gọi là **tập hợp các số nguyên**, kí hiệu là $\mathbb{Z}$:
$$\mathbb{Z}=\{\dots;-3;-2;-1;0;1;2;3;\dots\}.$$
:::

:::theorem Quy tắc so sánh
- Mọi số nguyên dương đều lớn hơn $0$; mọi số nguyên âm đều nhỏ hơn $0$.
- Mọi số nguyên âm đều nhỏ hơn mọi số nguyên dương.
- Với hai số nguyên âm, số nào có phần số tự nhiên (bỏ dấu "$-$") lớn hơn thì số đó **nhỏ hơn**. Ví dụ $8>3$ nên $-8<-3$.
:::

:::theorem Cộng hai số nguyên âm
Muốn cộng hai số nguyên âm, ta cộng hai **phần số tự nhiên** của chúng (phần đứng sau dấu "$-$") rồi đặt dấu "$-$" trước kết quả:
$$(-a)+(-b)=-(a+b)\quad\text{với } a,\ b \text{ là số tự nhiên khác } 0.$$
:::

:::theorem Cộng hai số nguyên khác dấu
- Hai số đối nhau có tổng bằng $0$: $a+(-a)=0$.
- Muốn cộng hai số nguyên khác dấu không đối nhau, ta lấy phần số tự nhiên **lớn hơn trừ đi** phần số tự nhiên **nhỏ hơn**, rồi đặt trước hiệu tìm được **dấu của số có phần số tự nhiên lớn hơn**.
:::

:::theorem Quy tắc trừ
Muốn trừ số nguyên $a$ cho số nguyên $b$, ta cộng $a$ với **số đối** của $b$:
$$a-b=a+(-b).$$
:::

:::theorem Quy tắc dấu ngoặc
- Khi bỏ dấu ngoặc có dấu "$+$" đằng trước, ta **giữ nguyên dấu** của các số hạng trong ngoặc:
$$a+(b-c+d)=a+b-c+d.$$
- Khi bỏ dấu ngoặc có dấu "$-$" đằng trước, ta **đổi dấu tất cả** các số hạng trong ngoặc: dấu "$+$" thành dấu "$-$" và dấu "$-$" thành dấu "$+$":
$$a-(b-c+d)=a-b+c-d.$$
:::

:::theorem Nhân hai số nguyên khác dấu
Muốn nhân hai số nguyên khác dấu, ta nhân hai phần số tự nhiên của chúng rồi đặt dấu "$-$" trước kết quả:
$$m\cdot(-n)=(-n)\cdot m=-(m\cdot n)\quad\text{với } m,\ n \text{ là số tự nhiên khác } 0.$$
:::

:::theorem Nhân hai số nguyên âm
Muốn nhân hai số nguyên âm, ta nhân hai phần số tự nhiên của chúng:
$$(-m)\cdot(-n)=m\cdot n\quad\text{với } m,\ n \text{ là số tự nhiên khác } 0.$$
:::

:::definition Phép chia hết
Cho hai số nguyên $a$, $b$ với $b\ne0$. Nếu có số nguyên $q$ sao cho $a=b\cdot q$ thì ta nói $a$ **chia hết cho** $b$, kí hiệu $a\ \vdots\ b$. Ta viết $a:b=q$ và gọi $q$ là **thương** của phép chia $a$ cho $b$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Tập hợp các số nguyên

Bạn dùng dạng này khi cần so sánh hay sắp xếp các số nguyên, và trục số luôn là người bạn đồng hành tốt nhất.

:::example
Điền dấu $>$ hoặc $<$ vào chỗ trống:

a) $-5\ \square\ 2$;

b) $-9\ \square\ -4$;

c) $0\ \square\ -11$;

d) $-100\ \square\ -101$.

**Kiến thức:** số âm nhỏ hơn $0$ và nhỏ hơn số dương; với hai số âm, số có phần số tự nhiên lớn hơn thì nhỏ hơn.

**Các bước gợi ý**
1. Xác định dấu của từng số.
2. Áp dụng quy tắc so sánh.

**Lời giải**

a) Số âm nhỏ hơn số dương, nên $-5<2$.

b) Vì $9>4$ nên $-9<-4$.

c) Số âm nhỏ hơn $0$, nên $0>-11$.

d) Vì $100<101$ nên $-100>-101$.

Vậy a) $<$; b) $<$; c) $>$; d) $>$.

**Đáp số.** a) $<$; b) $<$; c) $>$; d) $>$.
:::

### Dạng 2. Phép cộng và phép trừ số nguyên. Quy tắc dấu ngoặc

Quy tắc dấu ngoặc là chỗ dễ trượt nhất của chương, nên bạn cứ chậm lại một nhịp ở mỗi dấu trừ đứng trước ngoặc.

:::example
Bỏ dấu ngoặc rồi tính:

a) $148-(48-25)$;

b) $(-76)+(76-130)$;

c) $(53-170)-(53-70)$.

**Kiến thức:** quy tắc dấu ngoặc. Trước ngoặc là dấu "$-$" thì đổi dấu tất cả các số hạng trong ngoặc.

**Các bước gợi ý**
1. Xem dấu đứng trước mỗi ngoặc.
2. Bỏ ngoặc, rồi nhóm các số đối nhau hoặc các số tròn chục, tròn trăm.

**Lời giải**

a) Trước ngoặc có dấu "$-$" nên ta đổi dấu các số hạng trong ngoặc:
$$148-(48-25)=148-48+25=100+25=125.$$

b) Trước ngoặc có dấu "$+$" nên ta giữ nguyên dấu:
$$(-76)+(76-130)=-76+76-130=0-130=-130.$$

c) Ngoặc thứ nhất giữ nguyên dấu, ngoặc thứ hai đổi dấu:
$$\begin{aligned}
(53-170)-(53-70)&=53-170-53+70\\
&=(53-53)+(-170+70)\\
&=-100.
\end{aligned}$$

Vậy kết quả lần lượt là $125$; $-130$; $-100$.
:::

### Dạng 3. Phép nhân số nguyên. Phép chia hết. Ước và bội của một số nguyên

Dạng này mở rộng ước và bội sang cả số âm, nên mỗi số có thêm những ước, bội mang dấu trừ.

:::example
a) Tìm tất cả các ước của $-12$.

b) Tìm các bội của $6$ lớn hơn $-20$ và nhỏ hơn $15$.

**Kiến thức:** nếu $b$ là ước của $a$ thì $-b$ cũng là ước của $a$; bội của $6$ có dạng $6\cdot q$ với $q$ nguyên.

**Các bước gợi ý**
1. Tìm các ước dương của $12$, rồi thêm các số đối.
2. Liệt kê các bội của $6$ (cả âm, cả $0$) rồi chọn số nằm trong khoảng đã cho.

**Lời giải**

a) Các ước dương của $12$ là $1$; $2$; $3$; $4$; $6$; $12$.

Số đối của mỗi ước này cũng là ước của $-12$.

Vậy các ước của $-12$ là $\pm1$; $\pm2$; $\pm3$; $\pm4$; $\pm6$; $\pm12$.

b) Các bội của $6$ là $0$; $\pm6$; $\pm12$; $\pm18$; $\pm24$; …

Trong các số này, những số lớn hơn $-20$ và nhỏ hơn $15$ là $-18$; $-12$; $-6$; $0$; $6$; $12$.

Vậy các bội cần tìm là $-18$; $-12$; $-6$; $0$; $6$; $12$.

**Đáp số.** a) $\pm1$; $\pm2$; $\pm3$; $\pm4$; $\pm6$; $\pm12$. b) $-18$; $-12$; $-6$; $0$; $6$; $12$.
:::

### Dạng 4. Thuộc hay không thuộc $\mathbb{Z}$, $\mathbb{N}$

Khi đề hỏi một số thuộc tập hợp nào, bạn chỉ cần nhớ rõ mỗi tập hợp chứa những loại số nào.

:::example
Điền kí hiệu $\in$ hoặc $\notin$ vào chỗ trống: $-4\ \square\ \mathbb{N}$; $\ -4\ \square\ \mathbb{Z}$; $\ 0\ \square\ \mathbb{Z}$; $\ 9\ \square\ \mathbb{Z}$.

**Lời giải**

Số $-4$ là số nguyên âm, không phải số tự nhiên, nên $-4\notin\mathbb{N}$ và $-4\in\mathbb{Z}$.

Số $0$ và số $9$ đều là số nguyên, nên $0\in\mathbb{Z}$ và $9\in\mathbb{Z}$.

Vậy $-4\notin\mathbb{N}$; $-4\in\mathbb{Z}$; $0\in\mathbb{Z}$; $9\in\mathbb{Z}$.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**So sánh số âm như số tự nhiên.**

**Dễ nhầm.** $-8>-3$ vì $8>3$.

**Vì sao?** Điểm $-8$ nằm bên trái điểm $-3$.

**Sửa lại.** $-8<-3$.
:::

:::warning
**Cộng hai số âm lại ra số dương.**

**Dễ nhầm.** $(-7)+(-5)=12$.

**Vì sao?** Nhầm với quy tắc "âm nhân âm ra dương" của phép nhân; nợ thêm thì chỉ nợ nhiều hơn.

**Sửa lại.** $(-7)+(-5)=-12$.
:::

:::warning
**Âm nhân âm vẫn ra âm.**

**Dễ nhầm.** $(-7)\cdot(-8)=-56$.

**Vì sao?** Hai thừa số cùng dấu thì tích dương.

**Sửa lại.** $(-7)\cdot(-8)=56$.
:::

:::warning
**Cho rằng $0$ là số nguyên dương.**

**Dễ nhầm.** "$0$ là số nguyên dương nhỏ nhất."

**Vì sao?** $0$ không dương cũng không âm.

**Sửa lại.** Số nguyên dương nhỏ nhất là $1$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Nếu còn phân vân về dấu, hãy đánh dấu số ban đầu trên trục số rồi vẽ mũi tên cho từng phép cộng hoặc trừ.

### Nhận biết

:::exercise Nhận biết
Tính:

a) $(-8)\cdot7$;

b) $9\cdot(-11)$;

c) $(-13)\cdot(-4)$;

d) $(-20)\cdot(-5)\cdot(-3)$.

::hint
**Kiến thức:** hai số khác dấu thì tích âm, hai số cùng dấu thì tích dương.

**Các bước gợi ý**
1. Xác định dấu của tích.
2. Nhân các phần số tự nhiên rồi đặt dấu.

::solution
a) Hai thừa số khác dấu nên $(-8)\cdot7=-(8\cdot7)=-56$.

b) Hai thừa số khác dấu nên $9\cdot(-11)=-(9\cdot11)=-99$.

c) Hai thừa số cùng dấu nên $(-13)\cdot(-4)=13\cdot4=52$.

d) Ta nhân hai thừa số đầu trước:
$$(-20)\cdot(-5)\cdot(-3)=[(-20)\cdot(-5)]\cdot(-3)=100\cdot(-3)=-300.$$

Vậy kết quả lần lượt là $-56$; $-99$; $52$; $-300$.
:::

:::exercise Nhận biết
Tính:

a) $(-17)+(-28)$;

b) $(-36)+19$;

c) $45+(-18)$;

d) $(-63)+63$.

::hint
**Kiến thức:** hai quy tắc cộng hai số nguyên cùng dấu và khác dấu; hai số đối nhau có tổng bằng $0$.

**Các bước gợi ý**
1. Xem hai số cùng dấu hay khác dấu.
2. Cùng dấu âm: cộng hai phần số, đặt dấu "$-$". Khác dấu: lấy phần số lớn trừ phần số nhỏ, đặt dấu của số có phần số lớn hơn.

::solution
a) Hai số cùng là số âm nên $(-17)+(-28)=-(17+28)=-45$.

b) Hai số khác dấu, $36>19$ nên tổng mang dấu "$-$": $(-36)+19=-(36-19)=-17$.

c) Hai số khác dấu, $45>18$ nên tổng mang dấu "$+$": $45+(-18)=45-18=27$.

d) Hai số $-63$ và $63$ đối nhau nên $(-63)+63=0$.

Vậy kết quả lần lượt là $-45$; $-17$; $27$; $0$.
:::

### Thông hiểu

:::exercise Thông hiểu
Trong các số $-6$; $0$; $15$; $-1$; $8$; $-20$, số nào là số nguyên âm, số nào là số nguyên dương?

::hint
**Kiến thức:** số nguyên âm có dấu "$-$" đứng trước một số tự nhiên khác $0$; số $0$ không âm không dương.

**Các bước gợi ý**
1. Chọn ra các số có dấu "$-$".
2. Đừng xếp số $0$ vào nhóm nào.

::solution
Các số có dấu "$-$" đứng trước là $-6$; $-1$; $-20$, nên đó là các số nguyên âm.

Các số $15$ và $8$ là số nguyên dương.

Số $0$ không là số nguyên âm, cũng không là số nguyên dương.

Vậy số nguyên âm: $-6$; $-1$; $-20$; số nguyên dương: $15$; $8$.
:::

:::exercise Thông hiểu
Tính một cách hợp lí:

a) $(-8)\cdot19\cdot(-125)$;

b) $43\cdot(-28)+43\cdot(-72)$.

::hint
**Kiến thức:** $8\cdot125=1000$; tính chất phân phối $a\cdot b+a\cdot c=a\cdot(b+c)$.

**Các bước gợi ý**
1. Câu a): nhóm hai thừa số có tích tròn nghìn.
2. Câu b): đặt thừa số chung ra ngoài.

::solution
a) Dùng tính chất giao hoán và kết hợp, ta nhóm $(-8)$ với $(-125)$:
$$(-8)\cdot19\cdot(-125)=[(-8)\cdot(-125)]\cdot19=1000\cdot19=19\,000.$$

b) Hai tích có thừa số chung là $43$. Dùng tính chất phân phối, ta có
$$\begin{aligned}
43\cdot(-28)+43\cdot(-72)&=43\cdot[(-28)+(-72)]\\
&=43\cdot(-100)\\
&=-4300.
\end{aligned}$$

Vậy kết quả lần lượt là $19\,000$ và $-4300$.
:::

:::exercise Thông hiểu
Tìm số nguyên $x$, biết:

a) $(-6)\cdot x=42$;

b) $x:(-4)=-9$.

::hint
**Kiến thức:** thừa số chưa biết bằng tích chia cho thừa số đã biết; số bị chia bằng thương nhân với số chia.

**Các bước gợi ý**
1. Xác định vai trò của $x$ trong phép tính.
2. Viết phép tính tìm $x$, chú ý dấu.

::solution
a) Ta có $(-6)\cdot x=42$.

Thừa số chưa biết bằng tích chia cho thừa số đã biết, nên
$$x=42:(-6)=-7.$$

b) Ta có $x:(-4)=-9$.

Số bị chia bằng thương nhân với số chia, nên
$$x=(-9)\cdot(-4)=36.$$

Thử lại: $(-6)\cdot(-7)=42$ và $36:(-4)=-9$, đều đúng.

Vậy a) $x=-7$; b) $x=36$.
:::

### Vận dụng

:::exercise Vận dụng
Không thực hiện phép tính, hãy so sánh mỗi tích sau với $0$:

a) $(-3)\cdot(-5)\cdot(-7)\cdot(-9)$;

b) $(-1)\cdot(-2)\cdot(-3)\cdot(-4)\cdot(-5)$.

::hint
**Kiến thức:** trong một tích các số khác $0$, số thừa số âm chẵn thì tích dương, lẻ thì tích âm.

**Các bước gợi ý**
1. Đếm số thừa số âm.
2. Kết luận về dấu của tích.

::solution
a) Tích có $4$ thừa số âm. Cứ hai thừa số âm cho một tích dương, nên tích của $4$ thừa số âm là số dương.

Do đó $(-3)\cdot(-5)\cdot(-7)\cdot(-9)>0$.

b) Tích có $5$ thừa số âm. Bốn thừa số đầu cho tích dương, nhân tiếp với thừa số âm thứ năm thì được số âm.

Do đó $(-1)\cdot(-2)\cdot(-3)\cdot(-4)\cdot(-5)<0$.

Vậy tích ở câu a) lớn hơn $0$, tích ở câu b) nhỏ hơn $0$.
:::

:::exercise Vận dụng
Một tủ cấp đông đang ở $6^\circ\text{C}$. Khi bật máy, cứ mỗi phút nhiệt độ trong tủ giảm $4^\circ\text{C}$. Hỏi sau $5$ phút, nhiệt độ trong tủ là bao nhiêu độ C?

::hint
**Kiến thức:** mỗi phút nhiệt độ thay đổi $-4^\circ\text{C}$; sau $5$ phút thay đổi $5\cdot(-4)$.

**Các bước gợi ý**
1. Tính tổng mức thay đổi nhiệt độ sau $5$ phút.
2. Cộng với nhiệt độ ban đầu.

::solution
Mỗi phút nhiệt độ giảm $4^\circ\text{C}$, tức là thay đổi $-4^\circ\text{C}$.

Sau $5$ phút, nhiệt độ thay đổi
$$5\cdot(-4)=-20\ (^\circ\text{C}).$$

Nhiệt độ trong tủ lúc đó là
$$6+(-20)=-14\ (^\circ\text{C}).$$

Vậy sau $5$ phút, nhiệt độ trong tủ là $-14^\circ\text{C}$.
:::

:::exercise Vận dụng
Trong một cuộc thi có $20$ câu hỏi, mỗi câu trả lời đúng được $5$ điểm, mỗi câu trả lời sai bị trừ $2$ điểm, câu bỏ trống được $0$ điểm. Bạn An trả lời đúng $14$ câu, sai $5$ câu và bỏ trống $1$ câu. Hỏi bạn An được bao nhiêu điểm?

::hint
**Kiến thức:** bị trừ $2$ điểm nghĩa là được $-2$ điểm.

**Các bước gợi ý**
1. Tính điểm của các câu đúng và điểm của các câu sai.
2. Cộng các kết quả lại.

::solution
Số điểm của $14$ câu đúng là $14\cdot5=70$ (điểm).

Mỗi câu sai được $-2$ điểm, nên số điểm của $5$ câu sai là $5\cdot(-2)=-10$ (điểm).

Câu bỏ trống được $0$ điểm.

Tổng số điểm của bạn An là
$$70+(-10)+0=60\ (\text{điểm}).$$

Vậy bạn An được $60$ điểm.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Trên trục số, điểm $A$ biểu diễn số $-2$. Điểm $B$ cách điểm $A$ đúng $5$ đơn vị. Điểm $B$ biểu diễn số nào?

::hint
**Kiến thức:** đi sang phải thì số tăng, đi sang trái thì số giảm.

**Các bước gợi ý**
1. Xét trường hợp $B$ nằm bên phải $A$.
2. Xét trường hợp $B$ nằm bên trái $A$.

::solution

Khoảng cách cho biết bạn đi bao xa, còn hướng đi thì đề để ngỏ. Hãy đánh dấu điểm xuất phát trước khi tính.

Nếu $B$ nằm bên phải $A$: từ $-2$ đi sang phải $5$ đơn vị, ta lần lượt qua $-1$; $0$; $1$; $2$; $3$. Do đó $B$ biểu diễn số $3$.

Nếu $B$ nằm bên trái $A$: từ $-2$ đi sang trái $5$ đơn vị, ta lần lượt qua $-3$; $-4$; $-5$; $-6$; $-7$. Do đó $B$ biểu diễn số $-7$.

Vậy điểm $B$ biểu diễn số $3$ hoặc số $-7$.

**Đáp số.** $3$ hoặc $-7$.
:::

:::exercise Vận dụng cao
Tàu ngầm ở độ cao $-24$ m so với mặt biển. Sau 7 lần di chuyển, mỗi lần nổi 8 m hoặc lặn 4 m, tàu ở độ cao $-4$ m. Hỏi tàu đã nổi bao nhiêu lần?
::hint
Giả sử cả 7 lần đều lặn rồi xét sự chênh lệch.
::solution
Mỗi lần thay một lượt lặn bằng một lượt nổi, ta bỏ đi mức giảm $4$ m và thêm mức tăng $8$ m.

Nếu chỉ lặn, tàu ở $-52$ m. Mỗi lần đổi sang nổi tăng 12 m. Số lần nổi là $48:12=4$. Kiểm tra: $-24+32-12=-4$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Tập hợp các số nguyên](lesson:set-of-integers)
- [Phép cộng và phép trừ số nguyên. Quy tắc dấu ngoặc](lesson:add-subtract-integers)
- [Phép nhân số nguyên. Phép chia hết. Ước và bội của một số nguyên](lesson:multiplying-integers)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g6-integers) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
