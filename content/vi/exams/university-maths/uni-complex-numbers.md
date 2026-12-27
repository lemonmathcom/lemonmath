---
title: Số phức
description: Số phức từ đầu: phép toán, mặt phẳng phức, dạng lượng giác, công thức De Moivre, căn bậc n và phương trình bậc hai, kèm một ứng dụng trong mạch điện.
minutes: 50
---

:::goals
- Cộng, trừ, nhân, chia số phức ở dạng đại số; dùng số phức liên hợp và môđun.
- Biểu diễn số phức trên mặt phẳng phức và mô tả các tập điểm đơn giản.
- Chuyển sang dạng lượng giác, nhân chia và luỹ thừa bằng công thức De Moivre.
- Tìm căn bậc $n$ của một số phức và giải phương trình bậc hai trên tập số phức.
:::

Phương trình $x^2+1=0$ không có nghiệm thực, vì bình phương của số thực không thể âm. Ở thế kỉ 16, các nhà toán học Ý gặp một điều còn lạ hơn: khi giải phương trình bậc ba $x^3=15x+4$ bằng công thức thời ấy, Rafael Bombelli phải đi qua biểu thức $\sqrt{-121}$, vậy mà cuối cùng lại thu được nghiệm thực $x=4$. Những "con số tưởng tượng" ấy hoá ra là một con đường đáng tin cậy.

Ngày nay số phức có mặt ở khắp nơi: kĩ sư điện dùng chúng để tính dòng điện xoay chiều, kĩ sư điều khiển dùng chúng để xét một hệ thống có ổn định không, và sang môn Đại số tuyến tính, bạn sẽ thấy nhiều ma trận chỉ có trị riêng phức. Nhiều bạn chưa học số phức ở phổ thông, vì các bài Toán 12 theo chương trình hiện hành không có phần này, nhưng giáo trình Đại số năm nhất thường mở đầu bằng chính nó. Bài học dưới đây đi từ con số $i$ đến căn bậc $n$, đủ để bạn bước vào chương đó vững vàng.

:::note Bài này trong đề cương
Ứng với phần số phức trong chương 1 (Tập hợp, ánh xạ, số phức) của học phần Đại số ở nhiều trường kĩ thuật.
:::

## Số phức và các phép toán

:::definition Số phức
Số phức là biểu thức $z=a+bi$ với $a, b\in\mathbb{R}$ và $i$ là **đơn vị ảo**, thoả mãn $i^2=-1$. Số $a=\operatorname{Re}z$ là phần thực, số $b=\operatorname{Im}z$ là phần ảo. Tập các số phức kí hiệu là $\mathbb{C}$.

Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau.
:::

Ta cộng, trừ, nhân số phức như với đa thức theo $i$, chỉ cần nhớ thay $i^2$ bằng $-1$. Phép chia thì cần thêm một công cụ: **số phức liên hợp** của $z=a+bi$ là $\overline{z}=a-bi$. Điều hay là
$$z\cdot\overline{z}=(a+bi)(a-bi)=a^2+b^2,$$
một số thực không âm. Vì vậy muốn chia cho $z$, ta nhân cả tử và mẫu với $\overline{z}$ để mẫu trở thành số thực.

:::example Nhân và chia số phức
Tính $z_1=(2+3i)(1-i)$ và $z_2=\dfrac{3+4i}{1-2i}$.

**Lời giải.** Nhân như nhân đa thức rồi thay $i^2=-1$, ta được
$$z_1=2-2i+3i-3i^2=2+i+3=5+i.$$

Với $z_2$, nhân cả tử và mẫu với số phức liên hợp của mẫu là $1+2i$:
$$z_2=\frac{(3+4i)(1+2i)}{(1-2i)(1+2i)}=\frac{3+6i+4i+8i^2}{1+4}=\frac{-5+10i}{5}=-1+2i.$$

Vậy $z_1=5+i$ và $z_2=-1+2i$.
:::

Luỹ thừa của $i$ lặp lại theo chu kì $4$: $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$, rồi lại $i^5=i$. Muốn tính $i^n$, bạn chỉ cần lấy số dư của $n$ khi chia cho $4$.

## Mặt phẳng phức, môđun và số phức liên hợp

Mỗi số phức $z=a+bi$ ứng với một điểm $M(a; b)$ trên mặt phẳng toạ độ, gọi là **mặt phẳng phức**: trục hoành là trục thực, trục tung là trục ảo. Cộng hai số phức chính là cộng hai vectơ, và số phức liên hợp là điểm đối xứng qua trục thực.

:::definition Môđun
Môđun của $z=a+bi$ là độ dài của vectơ $\overrightarrow{OM}$:
$$|z|=\sqrt{a^2+b^2}.$$
Với mọi $z_1, z_2\in\mathbb{C}$: $|z_1z_2|=|z_1|\,|z_2|$, $z\overline{z}=|z|^2$, và $|z_1-z_2|$ là khoảng cách giữa hai điểm biểu diễn $z_1$, $z_2$.
:::

Nhờ ý nghĩa khoảng cách, nhiều điều kiện về số phức trở thành những hình quen thuộc của hình học.

:::example Tập hợp điểm biểu diễn
Tìm tập hợp các điểm biểu diễn số phức $z$ thoả mãn $|z-(1+i)|=2$.

**Lời giải.** Gọi $M$ là điểm biểu diễn $z$ và $I(1; 1)$ là điểm biểu diễn $1+i$. Số $|z-(1+i)|$ là khoảng cách $IM$, nên điều kiện trở thành $IM=2$.

Kiểm tra bằng toạ độ: với $z=x+yi$, ta có $z-(1+i)=(x-1)+(y-1)i$, nên điều kiện là
$$\sqrt{(x-1)^2+(y-1)^2}=2\iff(x-1)^2+(y-1)^2=4.$$

Vậy tập hợp cần tìm là đường tròn tâm $I(1; 1)$, bán kính $2$.
:::

:::graph Đường tròn $|z-(1+i)|=2$ trên mặt phẳng phức
alt: Mặt phẳng phức với đường tròn tâm I(1; 1) bán kính 2
x: -2..4
y: -2..4
plot: 1 + sqrt(4 - (x - 1)^2) ; -1..3
plot: 1 - sqrt(4 - (x - 1)^2) ; -1..3
point: (1, 1) "I" right
:::

## Dạng lượng giác và công thức De Moivre

Một điểm trên mặt phẳng còn được xác định bởi khoảng cách $r$ đến gốc và góc $\varphi$ hợp với chiều dương của trục thực. Từ đó ta có cách viết thứ hai của số phức.

:::definition Dạng lượng giác
Mọi số phức $z\neq0$ viết được dưới dạng
$$z=r(\cos\varphi+i\sin\varphi),$$
trong đó $r=|z|$ và $\varphi$ là một **acgumen** của $z$, xác định bởi $\cos\varphi=\dfrac ar$, $\sin\varphi=\dfrac br$. Các acgumen của $z$ hơn kém nhau bội của $2\pi$.
:::

Dạng này đặc biệt hợp với phép nhân. Dùng công thức cộng lượng giác, ta chứng minh được:

:::theorem Nhân, chia và công thức De Moivre
Nếu $z_1=r_1(\cos\varphi_1+i\sin\varphi_1)$ và $z_2=r_2(\cos\varphi_2+i\sin\varphi_2)$ thì
$$z_1z_2=r_1r_2\big[\cos(\varphi_1+\varphi_2)+i\sin(\varphi_1+\varphi_2)\big],\qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}\big[\cos(\varphi_1-\varphi_2)+i\sin(\varphi_1-\varphi_2)\big].$$
Với mọi số nguyên dương $n$:
$$\big[r(\cos\varphi+i\sin\varphi)\big]^n=r^n(\cos n\varphi+i\sin n\varphi).$$
:::

Nói bằng lời: khi nhân hai số phức, môđun nhân với nhau còn acgumen cộng lại. Nhân với $i$ chính là quay điểm một góc $\dfrac\pi2$ quanh gốc toạ độ. Giáo trình thường viết gọn $\cos\varphi+i\sin\varphi=e^{i\varphi}$ (công thức Euler), khi đó quy tắc trên chỉ còn là $e^{i\varphi_1}e^{i\varphi_2}=e^{i(\varphi_1+\varphi_2)}$.

:::example Luỹ thừa bằng De Moivre
Tính $(1+i)^{10}$.

**Lời giải.** Số $1+i$ có môđun $\sqrt{1^2+1^2}=\sqrt2$ và acgumen $\dfrac\pi4$, nên
$$1+i=\sqrt2\left(\cos\frac\pi4+i\sin\frac\pi4\right).$$

Theo công thức De Moivre,
$$(1+i)^{10}=\left(\sqrt2\right)^{10}\left(\cos\frac{10\pi}{4}+i\sin\frac{10\pi}{4}\right)=32\left(\cos\frac{5\pi}{2}+i\sin\frac{5\pi}{2}\right).$$

Vì $\dfrac{5\pi}{2}=2\pi+\dfrac\pi2$ nên $\cos\dfrac{5\pi}{2}=0$ và $\sin\dfrac{5\pi}{2}=1$.

Vậy $(1+i)^{10}=32i$. Nếu nhân trực tiếp mười lần, bạn sẽ mất nhiều dòng hơn hẳn.
:::

## Căn bậc $n$ và phương trình bậc hai

Đảo ngược công thức De Moivre, ta tìm được mọi nghiệm của phương trình $w^n=z$.

:::theorem Căn bậc $n$ của một số phức
Số phức $z=r(\cos\varphi+i\sin\varphi)\neq0$ có đúng $n$ căn bậc $n$, đó là
$$w_k=\sqrt[n]{r}\left(\cos\frac{\varphi+k2\pi}{n}+i\sin\frac{\varphi+k2\pi}{n}\right),\qquad k=0, 1, \dots, n-1.$$
Các điểm biểu diễn chúng là các đỉnh của một đa giác đều $n$ cạnh nội tiếp đường tròn tâm $O$, bán kính $\sqrt[n]{r}$.
:::

Với phương trình bậc hai $az^2+bz+c=0$ hệ số thực, $a\neq0$, công thức nghiệm vẫn dùng được khi $\Delta=b^2-4ac<0$: hai nghiệm là $z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$, và chúng là hai số phức liên hợp. Như vậy trên $\mathbb{C}$, mọi phương trình bậc hai đều có nghiệm.

:::example Căn bậc ba của $8$
Giải phương trình $z^3=8$ trên tập số phức.

**Lời giải.** Viết $8$ ở dạng lượng giác: $8=8(\cos0+i\sin0)$. Theo công thức căn bậc $n$ với $n=3$, các nghiệm là
$$z_k=2\left(\cos\frac{k2\pi}{3}+i\sin\frac{k2\pi}{3}\right),\quad k=0, 1, 2.$$

Với $k=0$: $z_0=2$. Với $k=1$: $z_1=2\left(-\dfrac12+i\dfrac{\sqrt3}{2}\right)=-1+i\sqrt3$. Với $k=2$: $z_2=-1-i\sqrt3$.

Vậy phương trình có ba nghiệm $z=2$, $z=-1+i\sqrt3$ và $z=-1-i\sqrt3$. Ba điểm này là ba đỉnh của một tam giác đều.
:::

:::example Dòng điện xoay chiều
Trong mạch điện xoay chiều gồm điện trở $R$, cuộn cảm và tụ điện mắc nối tiếp, các kĩ sư dùng **tổng trở phức** $Z=R+i(Z_L-Z_C)$, trong đó $Z_L$, $Z_C$ là cảm kháng và dung kháng (đơn vị ôm). Cường độ hiệu dụng của dòng điện là $I=\dfrac{U}{|Z|}$. Cho $R=30\ \Omega$, $Z_L=60\ \Omega$, $Z_C=20\ \Omega$ và điện áp hiệu dụng $U=220$ V. Tính $|Z|$ và $I$.

**Lời giải.** Ta có $Z=30+i(60-20)=30+40i$.

Môđun của tổng trở là
$$|Z|=\sqrt{30^2+40^2}=\sqrt{2500}=50\ (\Omega).$$

Cường độ hiệu dụng của dòng điện là
$$I=\frac{U}{|Z|}=\frac{220}{50}=4{,}4\ (\text{A}).$$

Vậy $|Z|=50\ \Omega$ và $I=4{,}4$ A. Phần thực của $Z$ cho biết điện trở, phần ảo cho biết cuộn cảm hay tụ điện chiếm ưu thế. (Trong sách kĩ thuật điện, đơn vị ảo thường viết là $j$ để khỏi nhầm với kí hiệu cường độ dòng điện.)
:::

:::warning Những chỗ hay nhầm
- **Áp dụng $\sqrt a\sqrt b=\sqrt{ab}$ cho số âm.** Ta có $\sqrt{-4}\cdot\sqrt{-9}=2i\cdot3i=-6$, không phải $\sqrt{36}=6$.
- **Lấy acgumen theo $\arctan\dfrac ba$ mà quên góc phần tư.** Với $z=-1-i$, $\arctan\dfrac{-1}{-1}=\dfrac\pi4$ nhưng điểm nằm ở góc phần tư thứ ba, acgumen đúng là $-\dfrac{3\pi}{4}$.
- **Chia số phức bằng cách chia riêng phần thực và phần ảo.** Phải nhân tử và mẫu với số phức liên hợp của mẫu.
- **Chỉ tìm một căn bậc $n$.** Một số phức khác $0$ luôn có đủ $n$ căn bậc $n$.
:::

## Các dạng bài thường gặp trong đề thi

Số phức nằm trong chương 1 của Đại số tuyến tính ở nhiều trường, và các câu hỏi thường gọn, dễ lấy điểm nếu bạn chọn đúng dạng biểu diễn. Quy tắc chung: cộng, trừ thì dùng dạng đại số $a+bi$; nhân, chia, luỹ thừa và khai căn thì dùng dạng lượng giác.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tính toán | phép chia, biểu thức có $\bar z$ | nhân cả tử và mẫu với số phức liên hợp của mẫu |
| Tìm $z$ từ phương trình có $\bar z$ | $z$ và $\bar z$ cùng xuất hiện | đặt $z=a+bi$, so sánh phần thực và phần ảo |
| Tập hợp điểm | điều kiện về $|z-z_0|$ | đổi sang $x$, $y$; $|z-z_1|=|z-z_2|$ là đường trung trực, $|z-z_0|=R$ là đường tròn |
| Luỹ thừa lớn | $(1+i)^{n}$, $(1+i\sqrt3)^{n}$ | chuyển sang dạng lượng giác, dùng De Moivre, rút gọn góc theo chu kì $2\pi$ |
| Căn bậc $n$ | "giải $z^n=w$" | có đúng $n$ căn, cách đều nhau trên đường tròn bán kính $\sqrt[n]{|w|}$ |
| Phương trình bậc hai hệ số phức | $\Delta$ là số phức | tìm căn bậc hai của $\Delta$ bằng cách giải $(a+bi)^2=\Delta$ |

:::example Tập hợp điểm cách đều hai số phức (đề thi)
Tìm tập hợp các điểm biểu diễn số phức $z$ thoả mãn $|z-2|=|z+i|$.

**Lời giải.** Đặt $z=x+yi$. Điều kiện trở thành
$$(x-2)^2+y^2=x^2+(y+1)^2\iff-4x+4=2y+1\iff4x+2y-3=0.$$
Về hình học, $|z-2|$ là khoảng cách từ điểm $M(z)$ đến $A(2;0)$, còn $|z+i|=|z-(-i)|$ là khoảng cách đến $B(0;-1)$. Tập hợp cần tìm là đường trung trực của đoạn $AB$.

Vậy tập hợp điểm là đường thẳng $4x+2y-3=0$. Bạn có thể kiểm tra: trung điểm $\left(1;-\frac12\right)$ của $AB$ nằm trên đường thẳng này.
:::

:::graph Đường trung trực $4x+2y-3=0$ của đoạn nối hai điểm biểu diễn $2$ và $-i$
alt: Hai điểm A(2; 0) và B(0; −1) trên mặt phẳng phức, đoạn nối chúng, và đường thẳng 4x + 2y − 3 = 0 đi qua trung điểm (1; −0,5), vuông góc với đoạn AB
x: -1.5..3.5
y: -2.5..2.5
plot: (3-4*x)/2 ; -0.2..1.4
segment: (2, 0) (0, -1)
point: (2, 0) "A"
point: (0, -1) "B"
point: (1, -0.5) "trung điểm"
:::

:::example Phương trình bậc hai với hệ số phức (đề thi)
Giải phương trình $z^2-(3+i)z+4+3i=0$ trên tập số phức.

**Lời giải.** Biệt thức
$$\Delta=(3+i)^2-4(4+3i)=8+6i-16-12i=-8-6i.$$
Tìm căn bậc hai của $\Delta$: đặt $(a+bi)^2=-8-6i$, ta có $a^2-b^2=-8$ và $2ab=-6$. Thử $a=1$, $b=-3$: $1-9=-8$, đúng. Vậy một căn bậc hai là $1-3i$. Do đó
$$z=\frac{3+i\pm(1-3i)}2,$$
tức $z_1=2-i$ và $z_2=1+2i$.

Kiểm tra bằng định lí Viète: $z_1+z_2=3+i$ và $z_1z_2=(2-i)(1+2i)=4+3i$, khớp với hệ số. Khác với số thực, khi $\Delta$ là số phức ta không xét dấu, mà luôn tìm được hai căn bậc hai đối nhau.
:::

## Thuật ngữ

:::terms
- số phức | complex number
- đơn vị ảo | imaginary unit
- phần thực / phần ảo | real part / imaginary part
- số phức liên hợp | complex conjugate
- môđun | modulus
- acgumen | argument
- mặt phẳng phức | complex plane
- dạng lượng giác | polar (trigonometric) form
- công thức De Moivre | De Moivre's formula
- căn bậc $n$ | $n$-th root
- tổng trở | impedance
:::

## Tóm tắt

- $z=a+bi$, $i^2=-1$; chia số phức bằng cách nhân với số phức liên hợp của mẫu.
- $|z|=\sqrt{a^2+b^2}$ là khoảng cách đến gốc; $|z_1-z_2|$ là khoảng cách giữa hai điểm.
- $z=r(\cos\varphi+i\sin\varphi)$: nhân thì nhân môđun, cộng acgumen.
- De Moivre: $\big[r(\cos\varphi+i\sin\varphi)\big]^n=r^n(\cos n\varphi+i\sin n\varphi)$.
- Mỗi số phức khác $0$ có đúng $n$ căn bậc $n$, nằm trên các đỉnh một đa giác đều.

## Luyện tập

Bạn thử tự làm trên giấy trước, kể cả khi chưa chắc chắn; một lần tự nghĩ qua bài giúp lời giải dưới đây dễ nhớ hơn nhiều.

:::exercise
Tính:

a) $(1+2i)^2+(3-i)(2+i)$;

b) $\dfrac{5+i}{2-3i}$.

::hint
**Kiến thức:** $i^2=-1$; nhân tử và mẫu với số phức liên hợp của mẫu.

**Gợi ý các bước:**
1. Khai triển từng tích rồi cộng.
2. Số phức liên hợp của $2-3i$ là $2+3i$.

::solution
a) Ta có $(1+2i)^2=1+4i+4i^2=-3+4i$ và $(3-i)(2+i)=6+3i-2i-i^2=7+i$.

Do đó $(1+2i)^2+(3-i)(2+i)=(-3+4i)+(7+i)=4+5i$.

b) Nhân tử và mẫu với $2+3i$, ta được
$$\frac{5+i}{2-3i}=\frac{(5+i)(2+3i)}{2^2+3^2}=\frac{10+15i+2i+3i^2}{13}=\frac{7+17i}{13}.$$

Vậy a) bằng $4+5i$, b) bằng $\dfrac{7}{13}+\dfrac{17}{13}i$.

**Đáp số.** a) $4+5i$; b) $\dfrac{7}{13}+\dfrac{17}{13}i$.
:::

:::exercise
Tìm các số thực $x$, $y$ thoả mãn $(2x-y)+(x+y)i=1+5i$.

::hint
**Kiến thức:** hai số phức bằng nhau khi phần thực và phần ảo tương ứng bằng nhau.

**Gợi ý các bước:**
1. Lập hệ hai phương trình.
2. Cộng hai phương trình để khử $y$.

::solution
Vì $x$, $y$ là số thực, so sánh phần thực và phần ảo hai vế, ta được hệ
$$\begin{cases}2x-y=1\\ x+y=5.\end{cases}$$

Cộng hai phương trình, ta có $3x=6$, nên $x=2$. Thay vào phương trình thứ hai, $y=5-2=3$.

Vậy $x=2$, $y=3$.

**Đáp số.** $x=2$, $y=3$.
:::

:::exercise
Tính $i^{2026}$ và tổng $S=1+i+i^2+\dots+i^{2026}$.

::hint
**Kiến thức:** luỹ thừa của $i$ lặp lại theo chu kì $4$; bốn số hạng liên tiếp có tổng bằng $0$.

**Gợi ý các bước:**
1. Tìm số dư của $2026$ khi chia cho $4$.
2. Đếm số hạng của $S$ và nhóm theo bốn.

::solution
Ta có $2026=4\cdot506+2$, nên $i^{2026}=\left(i^4\right)^{506}\cdot i^2=-1$.

Tổng $S$ có $2027$ số hạng. Bốn số hạng liên tiếp $i^{m}+i^{m+1}+i^{m+2}+i^{m+3}=i^m(1+i-1-i)=0$. Vì $2027=4\cdot506+3$, sau khi nhóm $506$ bộ bốn số hạng đầu (tổng bằng $0$), còn lại ba số hạng cuối:
$$S=i^{2024}+i^{2025}+i^{2026}=1+i-1=i.$$

Vậy $i^{2026}=-1$ và $S=i$.

**Đáp số.** $i^{2026}=-1$; $S=i$.
:::

:::exercise
Viết số phức $z=-1+i\sqrt3$ dưới dạng lượng giác, rồi tính $z^6$.

::hint
**Kiến thức:** $r=|z|$, $\cos\varphi=\dfrac ar$, $\sin\varphi=\dfrac br$; công thức De Moivre.

**Gợi ý các bước:**
1. Tính $r$ và tìm $\varphi$ trong góc phần tư thứ hai.
2. Áp dụng De Moivre với $n=6$.

::solution
Ta có $r=|z|=\sqrt{1+3}=2$. Góc $\varphi$ thoả mãn $\cos\varphi=-\dfrac12$, $\sin\varphi=\dfrac{\sqrt3}{2}$, nên $\varphi=\dfrac{2\pi}{3}$. Do đó
$$z=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right).$$

Theo công thức De Moivre,
$$z^6=2^6\left(\cos4\pi+i\sin4\pi\right)=64(1+0i)=64.$$

Vậy $z=2\left(\cos\dfrac{2\pi}{3}+i\sin\dfrac{2\pi}{3}\right)$ và $z^6=64$.

**Đáp số.** $z^6=64$.
:::

:::exercise
Giải các phương trình sau trên tập số phức:

a) $z^2+4z+13=0$;

b) $z^2=-5+12i$.

::hint
**Kiến thức:** công thức nghiệm với $\Delta'<0$; tìm căn bậc hai bằng cách đặt $z=a+bi$.

**Gợi ý các bước:**
1. Câu a): $\Delta'=2^2-13$.
2. Câu b): giải hệ $a^2-b^2=-5$, $2ab=12$.

::solution
a) Ta có $\Delta'=2^2-13=-9=(3i)^2$. Do đó phương trình có hai nghiệm
$$z=-2+3i,\qquad z=-2-3i.$$

b) Đặt $z=a+bi$ với $a, b\in\mathbb{R}$. Khi đó $z^2=a^2-b^2+2abi$, nên phương trình tương đương với hệ
$$\begin{cases}a^2-b^2=-5\\ 2ab=12.\end{cases}$$

Từ phương trình thứ hai, $b=\dfrac6a$ (với $a\neq0$). Thay vào phương trình thứ nhất: $a^2-\dfrac{36}{a^2}=-5$, hay $a^4+5a^2-36=0$. Suy ra $a^2=4$ (loại $a^2=-9$), nên $a=2$, $b=3$ hoặc $a=-2$, $b=-3$.

Kiểm tra: $(2+3i)^2=4+12i-9=-5+12i$.

Vậy a) $z=-2\pm3i$; b) $z=2+3i$ hoặc $z=-2-3i$.

**Đáp số.** a) $z=-2\pm3i$; b) $z=\pm(2+3i)$.
:::

:::exercise
Tìm các căn bậc bốn của $-16$.

::hint
**Kiến thức:** công thức căn bậc $n$ với $-16=16(\cos\pi+i\sin\pi)$.

**Gợi ý các bước:**
1. Môđun của các căn là $\sqrt[4]{16}=2$.
2. Các acgumen là $\dfrac{\pi+k2\pi}{4}$ với $k=0, 1, 2, 3$.

::solution
Ta có $-16=16(\cos\pi+i\sin\pi)$. Theo công thức căn bậc $n$, các căn bậc bốn là
$$w_k=2\left(\cos\frac{\pi+k2\pi}{4}+i\sin\frac{\pi+k2\pi}{4}\right),\quad k=0, 1, 2, 3.$$

Các acgumen lần lượt là $\dfrac\pi4$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$, $\dfrac{7\pi}{4}$, cho
$$w_0=\sqrt2+\sqrt2i,\quad w_1=-\sqrt2+\sqrt2i,\quad w_2=-\sqrt2-\sqrt2i,\quad w_3=\sqrt2-\sqrt2i.$$

Kiểm tra: $w_0^2=2\left(1+i\right)^2=4i$, nên $w_0^4=(4i)^2=-16$.

Vậy $-16$ có bốn căn bậc bốn là $\pm\sqrt2\pm\sqrt2i$ (lấy đủ bốn tổ hợp dấu).

**Đáp số.** $\sqrt2+\sqrt2i$, $-\sqrt2+\sqrt2i$, $-\sqrt2-\sqrt2i$, $\sqrt2-\sqrt2i$.
:::

:::exercise
Tính $\left(1+i\sqrt3\right)^{2026}$.

::hint
**Kiến thức:** dạng lượng giác và công thức De Moivre; góc chỉ cần lấy theo chu kì $2\pi$.

**Các bước:**
1. Viết $1+i\sqrt3=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)$.
2. Nâng lên luỹ thừa, rút gọn $\frac{2026\pi}3$ theo bội của $2\pi$.

::solution
Theo De Moivre: $\left(1+i\sqrt3\right)^{2026}=2^{2026}\left(\cos\frac{2026\pi}3+i\sin\frac{2026\pi}3\right)$. Vì $2026=6\cdot337+4$, ta có $\frac{2026\pi}3=337\cdot2\pi+\frac{4\pi}3$. Do đó
$$\left(1+i\sqrt3\right)^{2026}=2^{2026}\left(-\frac12-\frac{\sqrt3}2i\right)=-2^{2025}\left(1+i\sqrt3\right).$$

**Đáp số.** $-2^{2025}\left(1+i\sqrt3\right)$.
:::

:::exercise
Tìm số phức $z$ thoả mãn $z+2\bar z=3-i$.

::hint
**Kiến thức:** hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau.

**Các bước:**
1. Đặt $z=a+bi$, khi đó $\bar z=a-bi$.
2. So sánh phần thực, phần ảo hai vế.

::solution
$z+2\bar z=a+bi+2a-2bi=3a-bi$. So với $3-i$: $3a=3$ và $-b=-1$, nên $a=1$, $b=1$.

**Đáp số.** $z=1+i$.
:::

:::exercise Vận dụng
Một mạch điện xoay chiều nối tiếp có $R=40\ \Omega$, cảm kháng $Z_L=50\ \Omega$, dung kháng $Z_C=20\ \Omega$ và điện áp hiệu dụng $U=100$ V. Tính tổng trở $|Z|$, cường độ hiệu dụng $I=\dfrac{U}{|Z|}$ và góc lệch pha $\varphi$ (là acgumen của $Z$, làm tròn đến độ).

::hint
**Kiến thức:** $Z=R+i(Z_L-Z_C)$; $\tan\varphi=\dfrac{Z_L-Z_C}{R}$ với $R>0$.

**Gợi ý các bước:**
1. Viết $Z$ ở dạng đại số.
2. Tính môđun, rồi tính $I$ và $\varphi$.

::solution
Ta có $Z=40+i(50-20)=40+30i$.

Môđun của tổng trở là
$$|Z|=\sqrt{40^2+30^2}=\sqrt{2500}=50\ (\Omega).$$

Cường độ hiệu dụng là $I=\dfrac{100}{50}=2$ (A).

Vì phần thực dương nên acgumen của $Z$ nằm trong khoảng $\left(-\dfrac\pi2; \dfrac\pi2\right)$ và $\tan\varphi=\dfrac{30}{40}=0{,}75$. Do đó $\varphi\approx36{,}87^\circ\approx37^\circ$.

Vậy $|Z|=50\ \Omega$, $I=2$ A và góc lệch pha khoảng $37^\circ$. Góc dương cho biết cuộn cảm chiếm ưu thế: dòng điện trễ pha so với điện áp.

**Đáp số.** $|Z|=50\ \Omega$; $I=2$ A; $\varphi\approx37^\circ$.
:::

:::exercise Thử thách
Dùng công thức De Moivre, chứng minh rằng với mọi số thực $\varphi$,
$$\cos3\varphi=4\cos^3\varphi-3\cos\varphi,\qquad \sin3\varphi=3\sin\varphi-4\sin^3\varphi.$$

::hint
**Kiến thức:** $(\cos\varphi+i\sin\varphi)^3=\cos3\varphi+i\sin3\varphi$; khai triển hằng đẳng thức lập phương.

**Gợi ý các bước:**
1. Khai triển vế trái theo $(a+b)^3$.
2. So sánh phần thực và phần ảo, rồi dùng $\sin^2\varphi=1-\cos^2\varphi$.

::solution
Đặt $c=\cos\varphi$, $s=\sin\varphi$. Theo công thức De Moivre,
$$\cos3\varphi+i\sin3\varphi=(c+is)^3.$$

Khai triển vế phải, chú ý $i^2=-1$ và $i^3=-i$:
$$(c+is)^3=c^3+3c^2(is)+3c(is)^2+(is)^3=\left(c^3-3cs^2\right)+i\left(3c^2s-s^3\right).$$

So sánh phần thực hai vế và dùng $s^2=1-c^2$:
$$\cos3\varphi=c^3-3c\left(1-c^2\right)=4c^3-3c.$$

So sánh phần ảo hai vế và dùng $c^2=1-s^2$:
$$\sin3\varphi=3\left(1-s^2\right)s-s^3=3s-4s^3.$$

Vậy $\cos3\varphi=4\cos^3\varphi-3\cos\varphi$ và $\sin3\varphi=3\sin\varphi-4\sin^3\varphi$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Phần ảo của số phức $z=(2-i)(1+3i)$ là
A. $6$.
B. $-1$.
C. $5$.
D. $7$.
::key C
$(2-i)(1+3i)=2+6i-i-3i^2=5+5i$, nên phần ảo bằng $5$. Phương án D xuất hiện khi quên dấu trừ trước $i$.

::mc TH
Môđun của số phức $z=(3-4i)(1+i)$ là
A. $5\sqrt2$.
B. $7$.
C. $10$.
D. $5$.
::key A
$|z|=|3-4i|\cdot|1+i|=5\cdot\sqrt2=5\sqrt2$.

::mc TH
Tập hợp các điểm biểu diễn số phức $z$ thoả mãn $|z-2i|=3$ là
A. đường tròn tâm $(2; 0)$, bán kính $3$.
B. đường tròn tâm $(0; -2)$, bán kính $3$.
C. đường tròn tâm $(0; 2)$, bán kính $9$.
D. đường tròn tâm $(0; 2)$, bán kính $3$.
::key D
$|z-2i|$ là khoảng cách từ điểm biểu diễn $z$ đến điểm $(0; 2)$ biểu diễn $2i$; khoảng cách này bằng $3$.

::mc VD
Số phức $(1-i)^8$ bằng
A. $-16$.
B. $16$.
C. $16i$.
D. $8$.
::key B
$1-i=\sqrt2\left(\cos\left(-\dfrac\pi4\right)+i\sin\left(-\dfrac\pi4\right)\right)$, nên $(1-i)^8=16(\cos(-2\pi)+i\sin(-2\pi))=16$.

::tf NB TH TH VD
Cho phương trình $z^2-6z+10=0$ trên tập số phức. Xét tính đúng sai của các mệnh đề sau:
a) Phương trình vô nghiệm.
b) Hai nghiệm của phương trình là $z=3\pm i$.
c) Tổng hai nghiệm bằng $6$.
d) Hai nghiệm đều có môđun bằng $\sqrt{10}$.
::key S Đ Đ Đ
a) Sai: trên $\mathbb{C}$ mọi phương trình bậc hai đều có nghiệm. b) Đúng: $\Delta'=9-10=-1$. c) Đúng: $(3+i)+(3-i)=6$. d) Đúng: $|3\pm i|=\sqrt{9+1}=\sqrt{10}$.

::sa TH
Tính môđun của số phức $(1+i)^6$.
::key 8
$|(1+i)^6|=|1+i|^6=\left(\sqrt2\right)^6=8$.

::sa VD
Một mạch điện xoay chiều nối tiếp có $R=6\ \Omega$, $Z_L=10\ \Omega$, $Z_C=2\ \Omega$ và điện áp hiệu dụng $50$ V. Tính cường độ hiệu dụng của dòng điện (đơn vị ampe).
::key 5
$Z=6+8i$, $|Z|=10\ \Omega$, nên $I=\dfrac{50}{10}=5$ A.
:::
