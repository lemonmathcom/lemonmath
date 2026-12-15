---
title: Hệ thức lượng trong tam giác
slug: he-thuc-luong-tam-giac-lop-10
grade: 10
chapter: triangle-relations
description: Tóm tắt giá trị lượng giác từ 0° đến 180°, định lí côsin, định lí sin, công thức diện tích, 8 dạng toán có lời giải và bài luyện tập.
minutes: 150
---

:::goals
- Tính được giá trị lượng giác của góc từ $0^\circ$ đến $180^\circ$ nhờ bảng giá trị đặc biệt, quy tắc góc bù nhau và các hệ thức cơ bản, chọn đúng dấu.
- Dùng định lí côsin để tính cạnh khi biết hai cạnh và góc xen giữa, tính góc khi biết ba cạnh.
- Dùng định lí sin để tính cạnh, góc và bán kính đường tròn ngoại tiếp $R$.
- Tính diện tích tam giác bằng công thức phù hợp với dữ kiện, rồi suy ra đường cao, $R$ và $r$.
- Giải tam giác trong mọi trường hợp dữ kiện, nhận ra khi nào bài toán có hai nghiệm hoặc vô nghiệm.
- Đưa bài toán đo khoảng cách, đo chiều cao ngoài thực tế về việc giải một tam giác.
:::

Người ta đo chiều cao một ngọn tháp mà không cần trèo lên, đo bề rộng một con sông mà không cần bơi qua. Mấu chốt chỉ nằm ở một tam giác: đo được vài cạnh, vài góc ở chỗ đứng được, phần còn lại ta tính ra. Chương này cho bạn đúng những công cụ để tính phần còn lại ấy, và đó cũng là phần hình học được hỏi rất nhiều trong các bài kiểm tra lớp 10.

Bạn nên dùng cẩm nang theo thứ tự. Đọc phần kiến thức cần nhớ trước, chỗ nào chưa chắc thì mở lại bài học trên Lemonmath. Sau đó học từng dạng: đọc phương pháp, tự làm thử ví dụ trên giấy rồi mới so với lời giải. Đến phần luyện tập, bạn hãy làm hết sức mình trước khi mở gợi ý, và chỉ mở lời giải khi đã có đáp số của riêng mình. Sai một vài lần là chuyện bình thường; chính những lần sai ấy giúp bạn nhớ lâu.

## Kiến thức cần nhớ

Trong cả cẩm nang, ta dùng quy ước quen thuộc: tam giác $ABC$ có các cạnh $a=BC$, $b=CA$, $c=AB$ (cạnh chữ thường đối diện góc chữ hoa cùng tên); $R$, $r$ lần lượt là bán kính đường tròn ngoại tiếp và nội tiếp; $p=\dfrac{a+b+c}{2}$ là nửa chu vi; $S$ là diện tích; $h_a$ là đường cao kẻ từ $A$.

### Giá trị lượng giác của góc từ 0° đến 180°

:::definition Giá trị lượng giác của góc $\alpha$ ($0^\circ\le\alpha\le180^\circ$)
Trên nửa đường tròn đơn vị tâm $O$, lấy điểm $M(x_0; y_0)$ sao cho $\widehat{xOM}=\alpha$. Khi đó
$$\sin\alpha=y_0,\qquad \cos\alpha=x_0,\qquad \tan\alpha=\frac{y_0}{x_0}\ (\alpha\neq90^\circ),\qquad \cot\alpha=\frac{x_0}{y_0}\ (\alpha\neq0^\circ,\ \alpha\neq180^\circ).$$
:::

Vì $M$ luôn nằm ở nửa trên của mặt phẳng toạ độ nên $\sin\alpha\ge0$ với mọi $\alpha$. Dấu của côsin phụ thuộc vào việc $M$ ở bên phải hay bên trái trục tung:

| Góc $\alpha$ | $\sin\alpha$ | $\cos\alpha$ | $\tan\alpha$ | $\cot\alpha$ |
|---|---|---|---|---|
| nhọn ($0^\circ<\alpha<90^\circ$) | $+$ | $+$ | $+$ | $+$ |
| tù ($90^\circ<\alpha<180^\circ$) | $+$ | $-$ | $-$ | $-$ |

Bảng giá trị lượng giác của các góc đặc biệt:

| $\alpha$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|---|---|---|---|
| $\sin\alpha$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-\frac12$ | $-\frac{\sqrt2}{2}$ | $-\frac{\sqrt3}{2}$ | $-1$ |
| $\tan\alpha$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | không xác định | $-\sqrt3$ | $-1$ | $-\frac{\sqrt3}{3}$ | $0$ |
| $\cot\alpha$ | không xác định | $\sqrt3$ | $1$ | $\frac{\sqrt3}{3}$ | $0$ | $-\frac{\sqrt3}{3}$ | $-1$ | $-\sqrt3$ | không xác định |

Bạn chỉ cần nhớ nửa bên trái; nửa bên phải suy ra từ quy tắc góc bù dưới đây.

:::theorem Hai góc bù nhau, hai góc phụ nhau
Với $0^\circ\le\alpha\le180^\circ$ (khi các giá trị xác định):
$$\sin(180^\circ-\alpha)=\sin\alpha,\qquad \cos(180^\circ-\alpha)=-\cos\alpha,$$
$$\tan(180^\circ-\alpha)=-\tan\alpha,\qquad \cot(180^\circ-\alpha)=-\cot\alpha.$$
Với $0^\circ\le\alpha\le90^\circ$: $\sin(90^\circ-\alpha)=\cos\alpha$, $\cos(90^\circ-\alpha)=\sin\alpha$, $\tan(90^\circ-\alpha)=\cot\alpha$, $\cot(90^\circ-\alpha)=\tan\alpha$.
:::

Vì sao sin giữ nguyên còn côsin đổi dấu? Hai điểm ứng với $\alpha$ và $180^\circ-\alpha$ đối xứng nhau qua trục tung: cùng độ cao (cùng sin), hoành độ đối nhau (côsin đối nhau).

:::theorem Các hệ thức cơ bản
$$\sin^2\alpha+\cos^2\alpha=1,\qquad \tan\alpha=\frac{\sin\alpha}{\cos\alpha},\qquad \cot\alpha=\frac{\cos\alpha}{\sin\alpha},$$
$$1+\tan^2\alpha=\frac{1}{\cos^2\alpha}\ (\alpha\neq90^\circ),\qquad 1+\cot^2\alpha=\frac{1}{\sin^2\alpha}\ (\alpha\neq0^\circ,\ 180^\circ),\qquad \tan\alpha\cdot\cot\alpha=1\ (\alpha\notin\{0^\circ; 90^\circ; 180^\circ\}).$$
:::

Hệ thức đầu tiên chính là $x_0^2+y_0^2=OM^2=1$. Hai hệ thức có tang, côtang có được khi chia hai vế của nó cho $\cos^2\alpha$ hoặc $\sin^2\alpha$.

### Định lí côsin

:::theorem Định lí côsin
Trong mọi tam giác $ABC$:
$$a^2=b^2+c^2-2bc\cos A,\qquad b^2=c^2+a^2-2ca\cos B,\qquad c^2=a^2+b^2-2ab\cos C.$$
Hệ quả:
$$\cos A=\frac{b^2+c^2-a^2}{2bc},\qquad \cos B=\frac{c^2+a^2-b^2}{2ca},\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}.$$
:::

Khi $A=90^\circ$ thì $\cos A=0$ và ta trở về định lí Pythagore. Như vậy định lí côsin là định lí Pythagore được "sửa" thêm số hạng $-2bc\cos A$ cho những góc không vuông. Từ hệ quả, dấu của $b^2+c^2-a^2$ cho biết ngay góc $A$ thuộc loại nào:

| So sánh | $\cos A$ | Góc $A$ |
|---|---|---|
| $a^2<b^2+c^2$ | $\cos A>0$ | nhọn |
| $a^2=b^2+c^2$ | $\cos A=0$ | vuông |
| $a^2>b^2+c^2$ | $\cos A<0$ | tù |

Muốn biết một tam giác nhọn, vuông hay tù, bạn chỉ cần xét góc đối diện cạnh lớn nhất, vì đó là góc lớn nhất.

### Định lí sin

:::theorem Định lí sin
Trong mọi tam giác $ABC$ nội tiếp đường tròn bán kính $R$:
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R.$$
Suy ra $a=2R\sin A$, $b=2R\sin B$, $c=2R\sin C$ và $\sin A=\dfrac{a}{2R}$, $\sin B=\dfrac{b}{2R}$, $\sin C=\dfrac{c}{2R}$.
:::

Định lí sin dùng được khi ta biết một cặp "cạnh và góc đối diện" cùng một yếu tố nữa. Nó cũng là cầu nối giữa sin các góc và độ dài các cạnh, rất tiện khi chứng minh hệ thức.

### Diện tích tam giác

:::theorem Các công thức tính diện tích
$$S=\frac12ah_a=\frac12bh_b=\frac12ch_c,$$
$$S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C,$$
$$S=\frac{abc}{4R},\qquad S=pr,\qquad S=\sqrt{p(p-a)(p-b)(p-c)}\ \text{(công thức Heron)}.$$
:::

Công thức $S=\dfrac12bc\sin A$ đến từ một nhận xét đơn giản: đường cao kẻ từ $C$ xuống đường thẳng $AB$ dài đúng $b\sin A$. Thay $\sin A=\dfrac{a}{2R}$ vào, ta được $S=\dfrac{abc}{4R}$. Chọn công thức nào là tuỳ dữ kiện:

| Dữ kiện đã có | Công thức nên dùng |
|---|---|
| một cạnh và đường cao ứng với nó | $S=\frac12ah_a$ |
| hai cạnh và góc xen giữa | $S=\frac12bc\sin A$ |
| ba cạnh | công thức Heron |
| ba cạnh và $R$ (hoặc cần tìm $R$) | $S=\frac{abc}{4R}$ |
| nửa chu vi và $r$ (hoặc cần tìm $r$) | $S=pr$ |

### Giải tam giác

Giải tam giác là tìm tất cả các cạnh và các góc còn lại khi biết một số yếu tố (trong đó ít nhất một cạnh). Bảng sau giúp bạn chọn công cụ:

| Dữ kiện | Cách làm | Số tam giác |
|---|---|---|
| hai cạnh và góc xen giữa | định lí côsin tìm cạnh thứ ba, rồi tìm thêm một góc | $1$ |
| ba cạnh (thoả mãn bất đẳng thức tam giác) | hệ quả định lí côsin tìm hai góc | $1$ |
| một cạnh và hai góc | tổng ba góc bằng $180^\circ$, rồi định lí sin | $1$ |
| hai cạnh và một góc không xen giữa | định lí sin tìm $\sin$ của góc thứ hai | $0$, $1$ hoặc $2$ |

Trường hợp cuối cần cẩn thận, vì một giá trị $\sin B\in(0; 1)$ ứng với hai góc $B$ và $180^\circ-B$. Khi biết $A$, $a$, $b$ với $A$ nhọn:

- $a<b\sin A$: không có tam giác nào;
- $a=b\sin A$: đúng một tam giác (vuông tại $B$);
- $b\sin A<a<b$: hai tam giác;
- $a\ge b$: đúng một tam giác.

Nếu $A$ vuông hoặc tù thì có đúng một tam giác khi $a>b$, và không có tam giác nào khi $a\le b$.

Khi dùng máy tính, nhớ để ở chế độ độ và chỉ làm tròn ở bước cuối cùng.

## Các dạng toán thường gặp

### Dạng 1. Tính giá trị lượng giác và biểu thức nhờ bảng đặc biệt, góc bù nhau

**Phương pháp.**
1. Góc tù $\alpha$ thì viết $\alpha=180^\circ-\beta$ với $\beta$ nhọn, rồi dùng quy tắc góc bù: sin giữ nguyên, côsin, tang, côtang đổi dấu.
2. Tra giá trị của góc nhọn trong bảng đặc biệt.
3. Với các góc không đặc biệt, tìm những cặp góc bù nhau (tổng bằng $180^\circ$) hoặc phụ nhau (tổng bằng $90^\circ$) để triệt tiêu hoặc ghép thành $\sin^2\alpha+\cos^2\alpha$.

:::example Tính giá trị biểu thức
Tính giá trị của các biểu thức sau:

a) $P=\sin150^\circ+\cos120^\circ\cdot\tan135^\circ-\cot30^\circ\cdot\cos150^\circ$;

b) $Q=\cos10^\circ+\cos50^\circ+\cos130^\circ+\cos170^\circ$.

**Lời giải.**
a) Theo quy tắc góc bù nhau và bảng giá trị đặc biệt, ta có
$$\sin150^\circ=\sin30^\circ=\frac12,\qquad \cos120^\circ=-\cos60^\circ=-\frac12,$$
$$\tan135^\circ=-\tan45^\circ=-1,\qquad \cos150^\circ=-\cos30^\circ=-\frac{\sqrt3}{2},\qquad \cot30^\circ=\sqrt3.$$

Thay vào biểu thức $P$, ta được
$$P=\frac12+\left(-\frac12\right)\cdot(-1)-\sqrt3\cdot\left(-\frac{\sqrt3}{2}\right)=\frac12+\frac12+\frac32=\frac52.$$

b) Ta có $10^\circ+170^\circ=180^\circ$ và $50^\circ+130^\circ=180^\circ$. Theo quy tắc góc bù nhau,
$$\cos170^\circ=-\cos10^\circ,\qquad \cos130^\circ=-\cos50^\circ.$$

Do đó
$$Q=\cos10^\circ+\cos50^\circ-\cos50^\circ-\cos10^\circ=0.$$

Vậy $P=\dfrac52$ và $Q=0$.
:::

:::warning Quên đổi dấu ở góc tù
Nhiều bạn viết $\cos120^\circ=\dfrac12$ hay $\tan135^\circ=1$. Góc tù thì côsin, tang, côtang đều âm. Khi phân vân, bạn hình dung điểm $M$ trên nửa đường tròn: góc tù đặt $M$ bên trái trục tung, nên hoành độ âm.
:::

### Dạng 2. Biết một giá trị lượng giác, tính các giá trị còn lại

**Phương pháp.**
1. Dùng $\sin^2\alpha+\cos^2\alpha=1$ (hoặc $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$) để tìm bình phương của giá trị cần tính.
2. Chọn dấu: $\sin\alpha\ge0$ luôn đúng; côsin dương nếu $\alpha$ nhọn, âm nếu $\alpha$ tù. Nếu đề cho $\tan\alpha$ thì dấu của nó cho biết $\alpha$ nhọn hay tù.
3. Tính tang, côtang bằng thương của sin và côsin.
4. Với biểu thức chỉ chứa $\sin\alpha$, $\cos\alpha$ cùng bậc ở tử và mẫu, chia cả tử và mẫu cho $\cos\alpha$ để đưa về $\tan\alpha$.

:::example Biết côsin của một góc
Cho góc $\alpha$ với $0^\circ\le\alpha\le180^\circ$ và $\cos\alpha=-\dfrac{5}{13}$. Tính $\sin\alpha$, $\tan\alpha$, $\cot\alpha$.

**Lời giải.**
Từ $\sin^2\alpha+\cos^2\alpha=1$, ta có
$$\sin^2\alpha=1-\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}.$$

Vì $0^\circ\le\alpha\le180^\circ$ nên $\sin\alpha\ge0$, suy ra $\sin\alpha=\dfrac{12}{13}$.

Do đó
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{12/13}{-5/13}=-\frac{12}{5},\qquad \cot\alpha=\frac{1}{\tan\alpha}=-\frac{5}{12}.$$

Vậy $\sin\alpha=\dfrac{12}{13}$, $\tan\alpha=-\dfrac{12}{5}$, $\cot\alpha=-\dfrac{5}{12}$.
:::

:::example Biểu thức theo tang
Cho góc $\alpha$ với $\tan\alpha=3$. Tính giá trị của các biểu thức:

a) $E=\dfrac{2\sin\alpha-\cos\alpha}{\sin\alpha+3\cos\alpha}$;

b) $F=\sin\alpha\cos\alpha$.

**Lời giải.**
Vì $\tan\alpha=3$ xác định nên $\cos\alpha\neq0$.

a) Chia cả tử và mẫu của $E$ cho $\cos\alpha$, ta được
$$E=\frac{2\tan\alpha-1}{\tan\alpha+3}=\frac{2\cdot3-1}{3+3}=\frac56.$$

b) Ta có $\sin\alpha=\tan\alpha\cdot\cos\alpha$ và $\cos^2\alpha=\dfrac{1}{1+\tan^2\alpha}=\dfrac{1}{10}$. Do đó
$$F=\tan\alpha\cdot\cos^2\alpha=3\cdot\frac{1}{10}=\frac{3}{10}.$$

Vậy $E=\dfrac56$ và $F=\dfrac{3}{10}$.
:::

:::warning Khai căn xong quên chọn dấu
Từ $\cos^2\alpha=\dfrac{16}{25}$ chưa thể viết ngay $\cos\alpha=\dfrac45$, vì còn khả năng $\cos\alpha=-\dfrac45$. Bạn phải dựa vào điều kiện của góc (nhọn hay tù) để chọn. Riêng sin thì không cần băn khoăn: với góc từ $0^\circ$ đến $180^\circ$, sin luôn không âm.
:::

### Dạng 3. Tính cạnh và góc bằng định lí côsin

**Phương pháp.**
1. Biết hai cạnh và góc xen giữa: thay vào $a^2=b^2+c^2-2bc\cos A$ (góc phải nằm giữa hai cạnh đã biết và đối diện cạnh cần tìm).
2. Biết ba cạnh: dùng hệ quả $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$, rồi dùng máy tính tìm góc.
3. Muốn biết tam giác nhọn hay tù: chỉ cần tính côsin của góc đối diện cạnh lớn nhất.

:::example Hai cạnh và góc tù xen giữa
Cho tam giác $ABC$ có $AB=7$, $AC=8$ và $A=120^\circ$. Tính độ dài cạnh $BC$, $\cos B$ và số đo các góc $B$, $C$ (làm tròn đến hàng phần trăm của độ).

**Lời giải.**
Góc $A$ xen giữa hai cạnh $AB$, $AC$ và đối diện cạnh $BC$. Áp dụng định lí côsin, ta có
$$\begin{aligned}BC^2&=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos120^\circ\\&=49+64-2\cdot7\cdot8\cdot\left(-\frac12\right)\\&=113+56=169.\end{aligned}$$

Suy ra $BC=13$.

Áp dụng hệ quả của định lí côsin cho góc $B$ (đối diện cạnh $AC$):
$$\cos B=\frac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}=\frac{49+169-64}{2\cdot7\cdot13}=\frac{154}{182}=\frac{11}{13}.$$

Dùng máy tính, $B\approx32{,}20^\circ$. Do đó $C=180^\circ-120^\circ-B\approx27{,}80^\circ$.

Vậy $BC=13$, $\cos B=\dfrac{11}{13}$, $B\approx32{,}20^\circ$ và $C\approx27{,}80^\circ$.
:::

:::example Biết ba cạnh
Cho tam giác $ABC$ có $a=4$, $b=5$, $c=6$. Tính các góc của tam giác (làm tròn đến hàng phần trăm của độ) và cho biết tam giác nhọn, vuông hay tù.

**Lời giải.**
Áp dụng hệ quả của định lí côsin, ta có
$$\cos A=\frac{b^2+c^2-a^2}{2bc}=\frac{25+36-16}{60}=\frac34,\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}=\frac{16+25-36}{40}=\frac18.$$

Dùng máy tính, $A\approx41{,}41^\circ$ và $C\approx82{,}82^\circ$. Suy ra
$$B=180^\circ-A-C\approx180^\circ-41{,}41^\circ-82{,}82^\circ=55{,}77^\circ.$$

Cạnh lớn nhất là $c=6$ nên góc lớn nhất là $C$. Vì $\cos C=\dfrac18>0$ nên $C$ là góc nhọn, do đó cả ba góc đều nhọn.

Vậy $A\approx41{,}41^\circ$, $B\approx55{,}77^\circ$, $C\approx82{,}82^\circ$ và tam giác $ABC$ là tam giác nhọn.
:::

:::warning Ghép nhầm cạnh với góc
Trong $a^2=b^2+c^2-2bc\cos A$, góc $A$ phải xen giữa hai cạnh $b$, $c$ và đối diện cạnh $a$. Trước khi thay số, bạn hãy gạch chân cạnh đối diện góc đã biết. Ngoài ra, khi góc tù thì $\cos A<0$, nên số hạng cuối trở thành dấu cộng: đừng để mất dấu trừ ấy.
:::

### Dạng 4. Dùng định lí sin để tính cạnh và bán kính đường tròn ngoại tiếp

**Phương pháp.**
1. Nếu biết hai góc, tính góc thứ ba từ tổng ba góc bằng $180^\circ$.
2. Tìm một cặp "cạnh và góc đối diện" đã biết, tính $2R=\dfrac{a}{\sin A}$.
3. Các cạnh còn lại: $b=2R\sin B$, $c=2R\sin C$.

:::example Một cạnh và hai góc
Cho tam giác $ABC$ có $B=60^\circ$, $C=75^\circ$ và $a=10$. Tính góc $A$, bán kính $R$ của đường tròn ngoại tiếp, và độ dài các cạnh $b$, $c$.

**Lời giải.**
Tổng ba góc của tam giác bằng $180^\circ$ nên
$$A=180^\circ-60^\circ-75^\circ=45^\circ.$$

Áp dụng định lí sin cho cặp cạnh $a$ và góc $A$:
$$2R=\frac{a}{\sin A}=\frac{10}{\frac{\sqrt2}{2}}=10\sqrt2,$$
suy ra $R=5\sqrt2\approx7{,}07$.

Do đó
$$b=2R\sin B=10\sqrt2\cdot\frac{\sqrt3}{2}=5\sqrt6\approx12{,}25,\qquad c=2R\sin C=10\sqrt2\sin75^\circ\approx13{,}66.$$

Vậy $A=45^\circ$, $R=5\sqrt2$, $b=5\sqrt6\approx12{,}25$ và $c\approx13{,}66$.

**Kiểm tra.** Góc lớn nhất $C=75^\circ$ đối diện cạnh lớn nhất $c\approx13{,}66$, góc nhỏ nhất $A=45^\circ$ đối diện cạnh nhỏ nhất $a=10$, đúng như phải có.
:::

:::warning Quên chia đôi khi tính $R$
Tỉ số $\dfrac{a}{\sin A}$ bằng $2R$, tức là đường kính, chứ không phải bán kính. Viết rõ "$2R=\ldots$" rồi mới chia đôi sẽ giúp bạn tránh sai.
:::

### Dạng 5. Tính diện tích, đường cao, bán kính $R$ và $r$

**Phương pháp.**
1. Chọn công thức diện tích theo dữ kiện (xem bảng ở phần kiến thức).
2. Từ $S$ suy ra các yếu tố khác: $h_a=\dfrac{2S}{a}$, $R=\dfrac{abc}{4S}$, $r=\dfrac{S}{p}$.
3. Nếu biết diện tích và hai cạnh, dùng $\sin A=\dfrac{2S}{bc}$ để tìm góc; nhớ rằng có thể có hai góc bù nhau cùng sin.

:::example Biết ba cạnh
Cho tam giác $ABC$ có $BC=21$, $CA=17$, $AB=10$. Tính diện tích $S$, đường cao $h_a$ kẻ từ $A$, bán kính $R$ và $r$.

**Lời giải.**
Ta có $a=21$, $b=17$, $c=10$, nửa chu vi
$$p=\frac{21+17+10}{2}=24.$$

Áp dụng công thức Heron:
$$S=\sqrt{p(p-a)(p-b)(p-c)}=\sqrt{24\cdot3\cdot7\cdot14}=\sqrt{7056}=84.$$

Từ $S=\dfrac12ah_a$, suy ra
$$h_a=\frac{2S}{a}=\frac{168}{21}=8.$$

Từ $S=\dfrac{abc}{4R}$ và $S=pr$, suy ra
$$R=\frac{abc}{4S}=\frac{21\cdot17\cdot10}{4\cdot84}=\frac{3570}{336}=\frac{85}{8},\qquad r=\frac{S}{p}=\frac{84}{24}=\frac72.$$

Vậy $S=84$, $h_a=8$, $R=\dfrac{85}{8}=10{,}625$ và $r=\dfrac72=3{,}5$.
:::

:::example Biết diện tích, tìm góc
Cho tam giác $ABC$ có $AB=4$, $AC=6$ và diện tích bằng $6\sqrt3$. Tính góc $A$ và độ dài cạnh $BC$.

**Lời giải.**
Áp dụng công thức $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$, ta có
$$6\sqrt3=\frac12\cdot4\cdot6\cdot\sin A=12\sin A,$$
suy ra $\sin A=\dfrac{\sqrt3}{2}$.

Vì $0^\circ<A<180^\circ$ nên $A=60^\circ$ hoặc $A=120^\circ$. Ta xét hai trường hợp.

Trường hợp $A=60^\circ$. Theo định lí côsin,
$$BC^2=16+36-2\cdot4\cdot6\cdot\frac12=28,$$
suy ra $BC=2\sqrt7\approx5{,}29$.

Trường hợp $A=120^\circ$. Theo định lí côsin,
$$BC^2=16+36-2\cdot4\cdot6\cdot\left(-\frac12\right)=76,$$
suy ra $BC=2\sqrt{19}\approx8{,}72$.

Vậy có hai tam giác thoả mãn: $A=60^\circ$, $BC=2\sqrt7$ hoặc $A=120^\circ$, $BC=2\sqrt{19}$.
:::

### Dạng 6. Giải tam giác

**Phương pháp.**
1. Xác định loại dữ kiện: hai cạnh và góc xen giữa, ba cạnh, một cạnh và hai góc, hay hai cạnh và góc không xen giữa.
2. Chọn định lí theo bảng ở phần kiến thức.
3. Khi tìm một góc bằng định lí sin, chỉ làm với góc đối diện cạnh nhỏ hơn (góc ấy chắc chắn nhọn); nếu dữ kiện là hai cạnh và góc không xen giữa, luôn xét cả $B$ và $180^\circ-B$, loại nghiệm làm tổng hai góc vượt quá $180^\circ$.
4. Kiểm tra: cạnh lớn đối diện góc lớn, tổng ba góc bằng $180^\circ$.

:::example Hai cạnh và góc không xen giữa
Giải tam giác $ABC$ trong mỗi trường hợp sau (góc làm tròn đến hàng phần trăm của độ, cạnh làm tròn đến hàng phần trăm):

a) $A=40^\circ$, $a=7$, $b=10$;

b) $A=50^\circ$, $a=9$, $b=6$.

**Lời giải.**
Khi tính độ dài cạnh, hãy giữ nguyên giá trị góc trên máy tính. Các số đo góc ghi dưới đây đã được làm tròn đến hàng phần trăm của độ.

a) Theo định lí sin,
$$\sin B=\frac{b\sin A}{a}=\frac{10\sin40^\circ}{7}\approx0{,}9183.$$

Có hai góc thoả mãn: $B_1\approx66{,}67^\circ$ và $B_2\approx180^\circ-66{,}67^\circ=113{,}33^\circ$. Cả hai đều dùng được vì $40^\circ+113{,}33^\circ<180^\circ$.

Với $B_1\approx66{,}67^\circ$: $C_1\approx180^\circ-40^\circ-66{,}67^\circ=73{,}33^\circ$ và
$$c_1=\frac{a\sin C_1}{\sin A}\approx\frac{7\sin73{,}33^\circ}{\sin40^\circ}\approx10{,}43.$$

Với $B_2\approx113{,}33^\circ$: $C_2\approx180^\circ-40^\circ-113{,}33^\circ=26{,}67^\circ$ và
$$c_2=\frac{7\sin C_2}{\sin40^\circ}\approx\frac{7\sin26{,}67^\circ}{\sin40^\circ}\approx4{,}89.$$

b) Theo định lí sin,
$$\sin B=\frac{b\sin A}{a}=\frac{6\sin50^\circ}{9}\approx0{,}5107.$$

Vì $b<a$ nên $B<A$, do đó $B$ là góc nhọn: $B\approx30{,}71^\circ$. (Góc $180^\circ-30{,}71^\circ=149{,}29^\circ$ bị loại vì $50^\circ+149{,}29^\circ>180^\circ$.)

Suy ra $C\approx180^\circ-50^\circ-30{,}71^\circ=99{,}29^\circ$ và
$$c=\frac{a\sin C}{\sin A}\approx\frac{9\sin99{,}29^\circ}{\sin50^\circ}\approx11{,}59.$$

Vậy ở câu a) có hai tam giác: $B\approx66{,}67^\circ$, $C\approx73{,}33^\circ$, $c\approx10{,}43$ hoặc $B\approx113{,}33^\circ$, $C\approx26{,}67^\circ$, $c\approx4{,}89$; ở câu b) có một tam giác: $B\approx30{,}71^\circ$, $C\approx99{,}29^\circ$, $c\approx11{,}59$.
:::

:::example Hai cạnh và góc xen giữa
Giải tam giác $ABC$ biết $b=10$, $c=6$ và $A=40^\circ$ (cạnh làm tròn đến hàng phần trăm, góc làm tròn đến hàng phần trăm của độ).

**Lời giải.**
Góc $A$ xen giữa hai cạnh $b$, $c$. Áp dụng định lí côsin:
$$a^2=b^2+c^2-2bc\cos A=100+36-120\cos40^\circ\approx44{,}07,$$
suy ra $a\approx6{,}64$.

Cạnh nhỏ nhất là $c=6$ nên góc $C$ là góc nhỏ nhất, do đó $C$ nhọn. Theo định lí sin,
$$\sin C=\frac{c\sin A}{a}\approx\frac{6\sin40^\circ}{6{,}639}\approx0{,}5809,$$
suy ra $C\approx35{,}52^\circ$.

Do đó $B\approx180^\circ-40^\circ-35{,}52^\circ=104{,}48^\circ$.

Vậy $a\approx6{,}64$, $C\approx35{,}52^\circ$ và $B\approx104{,}48^\circ$.
:::

:::warning Dùng định lí sin cho góc có thể tù
Ở ví dụ trên, nếu tính $\sin B=\dfrac{10\sin40^\circ}{6{,}639}\approx0{,}9682$ rồi bấm $\sin^{-1}$, máy cho $B\approx75{,}52^\circ$, sai, vì góc đúng là $104{,}48^\circ$. Máy tính chỉ trả về góc nhọn. Vì vậy, hoặc dùng định lí sin cho góc đối diện cạnh nhỏ hơn, hoặc dùng hệ quả định lí côsin (côsin cho biết luôn góc nhọn hay tù).
:::

### Dạng 7. Chứng minh hệ thức và nhận dạng tam giác

**Phương pháp.**
1. Đưa mọi giá trị lượng giác về độ dài cạnh: $\sin A=\dfrac{a}{2R}$ (định lí sin), $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ (định lí côsin).
2. Biến đổi đại số cho đến khi được một quan hệ giữa các cạnh.
3. Đọc kết quả: $b=c$ thì tam giác cân tại $A$; $a^2=b^2+c^2$ thì tam giác vuông tại $A$; $a^2>b^2+c^2$ thì góc $A$ tù.

:::example Nhận dạng tam giác cân
Chứng minh rằng nếu tam giác $ABC$ thoả mãn $\sin A=2\sin B\cos C$ thì tam giác $ABC$ cân.

**Lời giải.**
Gọi $R$ là bán kính đường tròn ngoại tiếp tam giác $ABC$. Theo định lí sin và hệ quả của định lí côsin,
$$\sin A=\frac{a}{2R},\qquad \sin B=\frac{b}{2R},\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}.$$

Thay vào đẳng thức đã cho, ta được
$$\frac{a}{2R}=2\cdot\frac{b}{2R}\cdot\frac{a^2+b^2-c^2}{2ab}=\frac{a^2+b^2-c^2}{2Ra}.$$

Nhân hai vế với $2Ra>0$, ta có
$$a^2=a^2+b^2-c^2,$$
suy ra $b^2=c^2$, tức là $b=c$ (vì $b$, $c$ là độ dài, đều dương).

Vậy tam giác $ABC$ cân tại $A$.
:::

### Dạng 8. Bài toán thực tế: đo khoảng cách và chiều cao

**Phương pháp.**
1. Đặt tên các điểm, xác định tam giác chứa đại lượng cần tìm và những gì đo được (cạnh, góc).
2. Góc nâng (góc hạ) là góc giữa tia nhìn và phương nằm ngang tại mắt người quan sát; tìm các góc còn lại trong tam giác bằng tổng ba góc hoặc góc ngoài.
3. Giải tam giác bằng định lí sin hoặc côsin, có khi phải giải liên tiếp hai tam giác.
4. Nhớ cộng thêm độ cao của mắt hoặc của dụng cụ đo nếu đề cho, và làm tròn theo yêu cầu.

:::example Đo chiều cao một ngọn tháp
Để đo chiều cao tháp $CD$ (chân tháp $D$ trên mặt đất phẳng, đỉnh tháp $C$), người ta đặt giác kế tại hai vị trí. Mắt giác kế ở hai vị trí là hai điểm $A$ và $B$, cùng cao $1{,}5$ m so với mặt đất và thẳng hàng với điểm $H$ của tháp sao cho $AH$ nằm ngang, $B$ nằm giữa $A$ và $H$, $AB=30$ m. Từ $A$ nhìn đỉnh $C$ với góc nâng $35^\circ$, từ $B$ nhìn đỉnh $C$ với góc nâng $50^\circ$. Tính chiều cao $CD$ của tháp (làm tròn đến hàng phần mười).

**Lời giải.**
Theo đề bài, $\widehat{CAB}=35^\circ$ và $\widehat{CBH}=50^\circ$. Trong tam giác $ABC$:
$$\widehat{ABC}=180^\circ-50^\circ=130^\circ,\qquad \widehat{ACB}=180^\circ-35^\circ-130^\circ=15^\circ.$$

Áp dụng định lí sin cho tam giác $ABC$:
$$BC=\frac{AB\cdot\sin\widehat{CAB}}{\sin\widehat{ACB}}=\frac{30\sin35^\circ}{\sin15^\circ}\approx66{,}48\ \text{(m)}.$$

Tam giác $BHC$ vuông tại $H$ nên
$$CH=BC\cdot\sin\widehat{CBH}\approx66{,}48\cdot\sin50^\circ\approx50{,}93\ \text{(m)}.$$

Điểm $H$ cao $1{,}5$ m so với mặt đất, do đó
$$CD=CH+HD\approx50{,}93+1{,}5=52{,}43\ \text{(m)}.$$

Vậy tháp cao khoảng $52{,}4$ m.
:::

:::example Khoảng cách từ ngọn hải đăng đến bờ
Hai điểm $A$, $B$ nằm trên một bờ biển thẳng, $AB=500$ m. Ngọn hải đăng $C$ đứng trên một hòn đảo ngoài khơi. Người ta đo được $\widehat{CAB}=72^\circ$ và $\widehat{CBA}=65^\circ$. Tính khoảng cách từ ngọn hải đăng đến bờ biển (tức là đến đường thẳng $AB$), làm tròn đến hàng đơn vị.

**Lời giải.**
Trong tam giác $ABC$:
$$\widehat{ACB}=180^\circ-72^\circ-65^\circ=43^\circ.$$

Áp dụng định lí sin:
$$AC=\frac{AB\cdot\sin\widehat{CBA}}{\sin\widehat{ACB}}=\frac{500\sin65^\circ}{\sin43^\circ}\approx664{,}45\ \text{(m)}.$$

Gọi $H$ là chân đường vuông góc kẻ từ $C$ xuống đường thẳng $AB$. Tam giác $AHC$ vuông tại $H$ nên
$$CH=AC\cdot\sin\widehat{CAB}\approx664{,}45\cdot\sin72^\circ\approx631{,}93\ \text{(m)}.$$

Vậy ngọn hải đăng cách bờ biển khoảng $632$ m.
:::

:::warning Quên độ cao của mắt người đo
Góc nâng được đo từ mắt (hoặc từ giác kế), không phải từ mặt đất. Phần tính bằng tam giác chỉ cho chiều cao tính từ mặt phẳng nằm ngang qua mắt; bạn phải cộng thêm độ cao của mắt so với mặt đất mới ra chiều cao thật.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Tính giá trị của các biểu thức sau:

a) $E=2\sin150^\circ+\cos^2135^\circ-3\tan^2120^\circ$;

b) $F=\cos0^\circ+\cos30^\circ+\cos45^\circ+\cos60^\circ+\cos90^\circ+\cos120^\circ+\cos135^\circ+\cos150^\circ+\cos180^\circ$.

::hint
**Kiến thức:** bảng giá trị đặc biệt; $\cos(180^\circ-\alpha)=-\cos\alpha$.

**Gợi ý các bước:**
1. a) Tra hoặc suy ra $\sin150^\circ$, $\cos135^\circ$, $\tan120^\circ$ rồi thay vào.
2. b) Ghép các cặp góc bù nhau: $0^\circ$ với $180^\circ$, $30^\circ$ với $150^\circ$, $45^\circ$ với $135^\circ$, $60^\circ$ với $120^\circ$.

::solution
a) Theo quy tắc góc bù nhau và bảng giá trị đặc biệt,
$$\sin150^\circ=\sin30^\circ=\frac12,\qquad \cos135^\circ=-\cos45^\circ=-\frac{\sqrt2}{2},\qquad \tan120^\circ=-\tan60^\circ=-\sqrt3.$$

Thay vào biểu thức $E$, ta được
$$E=2\cdot\frac12+\left(-\frac{\sqrt2}{2}\right)^2-3\cdot\left(-\sqrt3\right)^2=1+\frac12-9=-\frac{15}{2}.$$

b) Theo quy tắc góc bù nhau, $\cos180^\circ=-\cos0^\circ$, $\cos150^\circ=-\cos30^\circ$, $\cos135^\circ=-\cos45^\circ$, $\cos120^\circ=-\cos60^\circ$. Do đó các cặp góc bù nhau triệt tiêu nhau:
$$F=(\cos0^\circ+\cos180^\circ)+(\cos30^\circ+\cos150^\circ)+(\cos45^\circ+\cos135^\circ)+(\cos60^\circ+\cos120^\circ)+\cos90^\circ=0+0+0+0+0=0.$$

Vậy $E=-\dfrac{15}{2}$ và $F=0$.

**Đáp số.** $E=-\dfrac{15}{2}$; $F=0$.
:::

:::exercise
Cho góc $\alpha$ với $90^\circ<\alpha<180^\circ$ và $\sin\alpha=\dfrac23$. Tính $\cos\alpha$, $\tan\alpha$, $\cot\alpha$.

::hint
**Kiến thức:** $\sin^2\alpha+\cos^2\alpha=1$; góc tù có côsin âm.

**Gợi ý các bước:**
1. Tính $\cos^2\alpha$.
2. Chọn dấu âm cho $\cos\alpha$.
3. Tính $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ và $\cot\alpha=\dfrac{1}{\tan\alpha}$, trục căn thức ở mẫu.

::solution
Từ $\sin^2\alpha+\cos^2\alpha=1$, ta có
$$\cos^2\alpha=1-\sin^2\alpha=1-\frac49=\frac59.$$

Vì $90^\circ<\alpha<180^\circ$ nên $\cos\alpha<0$, suy ra $\cos\alpha=-\dfrac{\sqrt5}{3}$.

Do đó
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{2/3}{-\sqrt5/3}=-\frac{2}{\sqrt5}=-\frac{2\sqrt5}{5},\qquad \cot\alpha=\frac{\cos\alpha}{\sin\alpha}=\frac{-\sqrt5/3}{2/3}=-\frac{\sqrt5}{2}.$$

Vậy $\cos\alpha=-\dfrac{\sqrt5}{3}$, $\tan\alpha=-\dfrac{2\sqrt5}{5}$, $\cot\alpha=-\dfrac{\sqrt5}{2}$.

**Đáp số.** $\cos\alpha=-\dfrac{\sqrt5}{3}$; $\tan\alpha=-\dfrac{2\sqrt5}{5}$; $\cot\alpha=-\dfrac{\sqrt5}{2}$.
:::

:::exercise
Cho tam giác $ABC$ có $AB=8$, $BC=15$ và $B=60^\circ$. Tính độ dài cạnh $AC$ và diện tích tam giác $ABC$.

::hint
**Kiến thức:** định lí côsin $b^2=a^2+c^2-2ac\cos B$; $S=\dfrac12ac\sin B$.

**Gợi ý các bước:**
1. Góc $B$ xen giữa $BA$ và $BC$, đối diện cạnh $AC$: dùng định lí côsin.
2. Dùng hai cạnh $BA$, $BC$ và góc $B$ để tính diện tích.

::solution
Góc $B$ xen giữa hai cạnh $BA=8$, $BC=15$ và đối diện cạnh $AC$. Áp dụng định lí côsin, ta có
$$AC^2=BA^2+BC^2-2\cdot BA\cdot BC\cdot\cos60^\circ=64+225-2\cdot8\cdot15\cdot\frac12=289-120=169.$$

Suy ra $AC=13$.

Diện tích tam giác $ABC$ là
$$S=\frac12\cdot BA\cdot BC\cdot\sin60^\circ=\frac12\cdot8\cdot15\cdot\frac{\sqrt3}{2}=30\sqrt3.$$

Vậy $AC=13$ và diện tích tam giác $ABC$ bằng $30\sqrt3\approx51{,}96$.

**Đáp số.** $AC=13$; $S=30\sqrt3$.
:::

:::exercise
Cho tam giác $ABC$ có $B=45^\circ$, $C=105^\circ$ và $BC=6$. Tính góc $A$, bán kính $R$ của đường tròn ngoại tiếp và độ dài cạnh $AC$.

::hint
**Kiến thức:** tổng ba góc bằng $180^\circ$; định lí sin $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=2R$.

**Gợi ý các bước:**
1. Tính $A$.
2. Cạnh $BC=a$ đối diện góc $A$: tính $2R=\dfrac{a}{\sin A}$.
3. Cạnh $AC=b$ đối diện góc $B$: $b=2R\sin B$.

::solution
Tổng ba góc của tam giác bằng $180^\circ$ nên
$$A=180^\circ-45^\circ-105^\circ=30^\circ.$$

Cạnh $BC=a=6$ đối diện góc $A$. Áp dụng định lí sin:
$$2R=\frac{a}{\sin A}=\frac{6}{\sin30^\circ}=\frac{6}{1/2}=12,$$
suy ra $R=6$.

Cạnh $AC=b$ đối diện góc $B$ nên
$$AC=2R\sin B=12\sin45^\circ=12\cdot\frac{\sqrt2}{2}=6\sqrt2.$$

Vậy $A=30^\circ$, $R=6$ và $AC=6\sqrt2\approx8{,}49$.

**Đáp số.** $A=30^\circ$; $R=6$; $AC=6\sqrt2$.
:::

### Mức vận dụng

:::exercise
Cho tam giác $ABC$ có $BC=20$, $CA=13$, $AB=11$. Tính diện tích $S$, đường cao $h_a$ kẻ từ $A$, bán kính $r$ của đường tròn nội tiếp và bán kính $R$ của đường tròn ngoại tiếp.

::hint
**Kiến thức:** công thức Heron; $h_a=\dfrac{2S}{a}$, $r=\dfrac{S}{p}$, $R=\dfrac{abc}{4S}$.

**Gợi ý các bước:**
1. Tính nửa chu vi $p$.
2. Tính $S$ bằng công thức Heron.
3. Suy ra $h_a$, $r$, $R$ từ $S$.

::solution
Ta có $a=20$, $b=13$, $c=11$, nửa chu vi
$$p=\frac{20+13+11}{2}=22.$$

Áp dụng công thức Heron:
$$S=\sqrt{p(p-a)(p-b)(p-c)}=\sqrt{22\cdot2\cdot9\cdot11}=\sqrt{4356}=66.$$

Đường cao kẻ từ $A$:
$$h_a=\frac{2S}{a}=\frac{132}{20}=6{,}6.$$

Bán kính đường tròn nội tiếp và ngoại tiếp:
$$r=\frac{S}{p}=\frac{66}{22}=3,\qquad R=\frac{abc}{4S}=\frac{20\cdot13\cdot11}{4\cdot66}=\frac{2860}{264}=\frac{65}{6}.$$

Vậy $S=66$, $h_a=6{,}6$, $r=3$ và $R=\dfrac{65}{6}\approx10{,}83$.

**Đáp số.** $S=66$; $h_a=6{,}6$; $r=3$; $R=\dfrac{65}{6}$.
:::

:::exercise
Cho tam giác $ABC$ có $A=60^\circ$, $a=5$, $b=4$. Tính góc $B$, góc $C$ (làm tròn đến hàng phần trăm của độ) và độ dài cạnh $c$.

::hint
**Kiến thức:** định lí sin cho $\sin B=\dfrac{b\sin A}{a}$; định lí côsin $a^2=b^2+c^2-2bc\cos A$.

**Gợi ý các bước:**
1. Tính $\sin B$, tìm hai góc có sin đó và loại góc không thoả mãn.
2. Tính $C$.
3. Để có $c$ chính xác, viết định lí côsin cho góc $A$ thành một phương trình bậc hai ẩn $c$.

::solution
Theo định lí sin,
$$\sin B=\frac{b\sin A}{a}=\frac{4\cdot\frac{\sqrt3}{2}}{5}=\frac{2\sqrt3}{5}\approx0{,}6928.$$

Hai góc có sin bằng giá trị này là $B\approx43{,}85^\circ$ và $B\approx136{,}15^\circ$. Góc thứ hai bị loại vì $60^\circ+136{,}15^\circ>180^\circ$ (cũng có thể thấy: $b<a$ nên $B<A=60^\circ$). Vậy $B\approx43{,}85^\circ$.

Suy ra
$$C\approx180^\circ-60^\circ-43{,}85^\circ=76{,}15^\circ.$$

Áp dụng định lí côsin cho góc $A$:
$$a^2=b^2+c^2-2bc\cos A\ \Leftrightarrow\ 25=16+c^2-2\cdot4\cdot c\cdot\frac12\ \Leftrightarrow\ c^2-4c-9=0.$$

Phương trình có hai nghiệm $c=2+\sqrt{13}$ và $c=2-\sqrt{13}<0$ (loại vì $c>0$). Do đó $c=2+\sqrt{13}\approx5{,}61$.

Vậy $B\approx43{,}85^\circ$, $C\approx76{,}15^\circ$ và $c=2+\sqrt{13}\approx5{,}61$.

**Đáp số.** $B\approx43{,}85^\circ$; $C\approx76{,}15^\circ$; $c=2+\sqrt{13}\approx5{,}61$.
:::

:::exercise
Giải tam giác $ABC$ biết $a=9$, $b=6$ và $C=50^\circ$ (cạnh làm tròn đến hàng phần trăm, góc làm tròn đến hàng phần trăm của độ).

::hint
**Kiến thức:** định lí côsin; định lí sin dùng cho góc đối diện cạnh nhỏ hơn.

**Gợi ý các bước:**
1. Tính $c$ bằng định lí côsin.
2. Góc $B$ đối diện cạnh $b=6<a$ nên $B$ nhọn: tính $B$ bằng định lí sin.
3. Tính $A$ từ tổng ba góc.

::solution
Góc $C$ xen giữa hai cạnh $a$, $b$. Áp dụng định lí côsin:
$$c^2=a^2+b^2-2ab\cos C=81+36-108\cos50^\circ\approx47{,}58,$$
suy ra $c\approx6{,}90$.

Vì $b<a$ nên $B<A$, do đó $B$ là góc nhọn. Áp dụng định lí sin:
$$\sin B=\frac{b\sin C}{c}\approx\frac{6\sin50^\circ}{6{,}898}\approx0{,}6663,$$
suy ra $B\approx41{,}79^\circ$.

Do đó
$$A\approx180^\circ-50^\circ-41{,}79^\circ=88{,}21^\circ.$$

Vậy $c\approx6{,}90$, $B\approx41{,}79^\circ$ và $A\approx88{,}21^\circ$.

**Đáp số.** $c\approx6{,}90$; $B\approx41{,}79^\circ$; $A\approx88{,}21^\circ$.
:::

:::exercise
Một người đi bộ từ điểm $A$ theo một con đường thẳng đến điểm $B$, $AB=8$ km, rồi rẽ sang một con đường thẳng khác đi tiếp $5$ km đến điểm $C$. Biết $\widehat{ABC}=140^\circ$. Hỏi lúc đó người ấy cách điểm xuất phát $A$ bao nhiêu kilômét (làm tròn đến hàng phần trăm)?

::hint
**Kiến thức:** định lí côsin.

**Gợi ý các bước:**
1. Trong tam giác $ABC$, góc $B$ xen giữa hai cạnh $BA$, $BC$ đã biết.
2. Tính $AC^2$, chú ý $\cos140^\circ<0$.

::solution
Xét tam giác $ABC$ có $BA=8$ km, $BC=5$ km và $\widehat{ABC}=140^\circ$ xen giữa hai cạnh đó. Áp dụng định lí côsin:
$$AC^2=BA^2+BC^2-2\cdot BA\cdot BC\cdot\cos140^\circ=64+25-80\cos140^\circ.$$

Vì $\cos140^\circ=-\cos40^\circ\approx-0{,}7660$ nên
$$AC^2\approx89+80\cdot0{,}7660=150{,}28,$$
suy ra $AC\approx12{,}26$ (km).

Vậy người ấy cách điểm xuất phát khoảng $12{,}26$ km.

**Đáp số.** $AC\approx12{,}26$ km.
:::

:::exercise
Từ nóc một toà nhà cao $8$ m, tại điểm $A$, một người nhìn đỉnh $C$ của một cột ăng-ten với góc nâng $40^\circ$ và nhìn chân $D$ của cột với góc hạ $15^\circ$. Toà nhà và cột ăng-ten cùng đứng thẳng trên một mặt đất phẳng, coi mắt người ở đúng điểm $A$. Tính chiều cao $CD$ của cột (làm tròn đến hàng phần mười).

::hint
**Kiến thức:** góc nâng, góc hạ đo so với phương nằm ngang; định lí sin.

**Gợi ý các bước:**
1. Gọi $H$ là điểm trên cột sao cho $AH$ nằm ngang; tam giác $AHD$ vuông tại $H$ với $HD=8$ m, tính $AD$.
2. Trong tam giác $ACD$, tính các góc $\widehat{CAD}$, $\widehat{ADC}$, $\widehat{ACD}$.
3. Dùng định lí sin để tính $CD$.

::solution
Gọi $H$ là điểm trên cột sao cho $AH$ nằm ngang. Khi đó $HD$ bằng chiều cao toà nhà, $HD=8$ m, và $\widehat{HAD}=15^\circ$, $\widehat{HAC}=40^\circ$.

Tam giác $AHD$ vuông tại $H$ nên
$$AD=\frac{HD}{\sin\widehat{HAD}}=\frac{8}{\sin15^\circ}\approx30{,}91\ \text{(m)}.$$

Xét tam giác $ACD$. Ta có $\widehat{CAD}=40^\circ+15^\circ=55^\circ$. Trong tam giác vuông $AHD$, $\widehat{ADH}=90^\circ-15^\circ=75^\circ$, tức là $\widehat{ADC}=75^\circ$. Suy ra
$$\widehat{ACD}=180^\circ-55^\circ-75^\circ=50^\circ.$$

Áp dụng định lí sin cho tam giác $ACD$:
$$CD=\frac{AD\cdot\sin\widehat{CAD}}{\sin\widehat{ACD}}\approx\frac{30{,}91\cdot\sin55^\circ}{\sin50^\circ}\approx33{,}05\ \text{(m)}.$$

Vậy cột ăng-ten cao khoảng $33{,}1$ m.

**Đáp số.** $CD\approx33{,}1$ m.
:::

:::exercise
Chứng minh rằng trong mọi tam giác $ABC$:
$$b^2-c^2=a\left(b\cos C-c\cos B\right).$$

::hint
**Kiến thức:** hệ quả của định lí côsin $\cos B=\dfrac{c^2+a^2-b^2}{2ca}$, $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$.

**Gợi ý các bước:**
1. Tính riêng $b\cos C$ và $c\cos B$ theo $a$, $b$, $c$.
2. Lấy hiệu rồi nhân với $a$.

::solution
Theo hệ quả của định lí côsin,
$$b\cos C=b\cdot\frac{a^2+b^2-c^2}{2ab}=\frac{a^2+b^2-c^2}{2a},\qquad c\cos B=c\cdot\frac{c^2+a^2-b^2}{2ca}=\frac{a^2+c^2-b^2}{2a}.$$

Lấy hiệu hai đẳng thức, ta được
$$b\cos C-c\cos B=\frac{(a^2+b^2-c^2)-(a^2+c^2-b^2)}{2a}=\frac{2b^2-2c^2}{2a}=\frac{b^2-c^2}{a}.$$

Nhân hai vế với $a$, ta có $a\left(b\cos C-c\cos B\right)=b^2-c^2$.

Vậy đẳng thức $b^2-c^2=a\left(b\cos C-c\cos B\right)$ đúng với mọi tam giác $ABC$.

**Đáp số.** Đẳng thức đã được chứng minh.
:::

### Mức vận dụng cao

:::exercise
Cho tam giác $ABC$ có $AB=4$, $AC=6$, $BC=8$. Gọi $M$ là trung điểm của cạnh $BC$.

a) Tính $\cos B$.

b) Tính độ dài đường trung tuyến $AM$.

c) Tính $\cos\widehat{AMB}$.

::hint
**Kiến thức:** hệ quả của định lí côsin; định lí côsin trong tam giác $ABM$.

**Gợi ý các bước:**
1. a) Dùng ba cạnh của tam giác $ABC$ để tính $\cos B$.
2. b) Trong tam giác $ABM$, biết $BA$, $BM$ và góc $B$ xen giữa: dùng định lí côsin.
3. c) Tam giác $ABM$ đã biết đủ ba cạnh: dùng hệ quả của định lí côsin cho góc $M$.

::solution
a) Áp dụng hệ quả của định lí côsin trong tam giác $ABC$ (góc $B$ đối diện cạnh $AC$):
$$\cos B=\frac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}=\frac{16+64-36}{2\cdot4\cdot8}=\frac{44}{64}=\frac{11}{16}.$$

b) Vì $M$ là trung điểm của $BC$ nên $BM=\dfrac{BC}{2}=4$. Trong tam giác $ABM$, góc $B$ xen giữa hai cạnh $BA=4$, $BM=4$. Áp dụng định lí côsin:
$$AM^2=BA^2+BM^2-2\cdot BA\cdot BM\cdot\cos B=16+16-2\cdot4\cdot4\cdot\frac{11}{16}=32-22=10.$$

Suy ra $AM=\sqrt{10}$.

c) Tam giác $ABM$ có $MA=\sqrt{10}$, $MB=4$, $AB=4$. Áp dụng hệ quả của định lí côsin cho góc $M$ (đối diện cạnh $AB$):
$$\cos\widehat{AMB}=\frac{MA^2+MB^2-AB^2}{2\cdot MA\cdot MB}=\frac{10+16-16}{2\cdot\sqrt{10}\cdot4}=\frac{10}{8\sqrt{10}}=\frac{\sqrt{10}}{8}.$$

Vậy $\cos B=\dfrac{11}{16}$, $AM=\sqrt{10}\approx3{,}16$ và $\cos\widehat{AMB}=\dfrac{\sqrt{10}}{8}$.

**Đáp số.** a) $\cos B=\dfrac{11}{16}$; b) $AM=\sqrt{10}$; c) $\cos\widehat{AMB}=\dfrac{\sqrt{10}}{8}$.
:::

:::exercise
Hai cây $C$ và $D$ mọc ở bờ bên kia của một con sông, không thể đến gần. Ở bờ bên này, người ta chọn hai điểm $A$, $B$ với $AB=100$ m; hai điểm $C$, $D$ nằm cùng một phía đối với đường thẳng $AB$. Đo được các góc
$$\widehat{CAB}=80^\circ,\quad \widehat{CBA}=50^\circ,\quad \widehat{DAB}=45^\circ,\quad \widehat{DBA}=95^\circ.$$
Tính khoảng cách $CD$ giữa hai cây (làm tròn đến hàng phần mười).

::hint
**Kiến thức:** định lí sin trong hai tam giác $ABC$, $ABD$; định lí côsin trong tam giác $ACD$.

**Gợi ý các bước:**
1. Trong tam giác $ABC$, tính $\widehat{ACB}$ rồi $AC$.
2. Trong tam giác $ABD$, tính $\widehat{ADB}$ rồi $AD$.
3. Vì $C$, $D$ cùng phía đối với $AB$ nên $\widehat{CAD}=\widehat{CAB}-\widehat{DAB}$; dùng định lí côsin trong tam giác $ACD$.

::solution
Xét tam giác $ABC$: $\widehat{ACB}=180^\circ-80^\circ-50^\circ=50^\circ$. Áp dụng định lí sin:
$$AC=\frac{AB\cdot\sin\widehat{CBA}}{\sin\widehat{ACB}}=\frac{100\sin50^\circ}{\sin50^\circ}=100\ \text{(m)}.$$

Xét tam giác $ABD$: $\widehat{ADB}=180^\circ-45^\circ-95^\circ=40^\circ$. Áp dụng định lí sin:
$$AD=\frac{AB\cdot\sin\widehat{DBA}}{\sin\widehat{ADB}}=\frac{100\sin95^\circ}{\sin40^\circ}\approx154{,}98\ \text{(m)}.$$

Vì $C$, $D$ nằm cùng phía đối với đường thẳng $AB$ và $\widehat{DAB}<\widehat{CAB}$ nên tia $AD$ nằm giữa hai tia $AB$, $AC$. Do đó
$$\widehat{CAD}=\widehat{CAB}-\widehat{DAB}=80^\circ-45^\circ=35^\circ.$$

Áp dụng định lí côsin trong tam giác $ACD$:
$$CD^2=AC^2+AD^2-2\cdot AC\cdot AD\cdot\cos35^\circ\approx100^2+154{,}98^2-2\cdot100\cdot154{,}98\cdot\cos35^\circ\approx8628{,}4,$$
suy ra $CD\approx92{,}9$ (m).

Vậy khoảng cách giữa hai cây là khoảng $92{,}9$ m.

**Đáp số.** $CD\approx92{,}9$ m.
:::

## Lời nhắn cuối

Cả chương thật ra xoay quanh một câu hỏi: biết vài cạnh, vài góc thì tìm được những gì còn lại? Bạn hãy nhớ một thói quen nhỏ: trước khi tính, nhìn dữ kiện và tự hỏi góc đã biết nằm xen giữa hai cạnh hay đối diện một cạnh. Xen giữa thì nghĩ đến định lí côsin, đối diện thì nghĩ đến định lí sin, còn diện tích thì chọn công thức hợp với thứ mình đang có. Nếu chỗ nào còn lấn cấn, bạn mở lại bài [Giá trị lượng giác của một góc từ 0° đến 180°](lesson:trig-ratios-0-180) để ôn dấu và góc bù, và bài [Hệ thức lượng trong tam giác](lesson:triangle-relations) để xem lại cách các định lí ra đời. Mỗi ngày làm vài bài, tự kiểm tra bằng quy tắc "cạnh lớn đối diện góc lớn", và bạn sẽ thấy giải tam giác dần trở thành việc quen tay.
