---
title: Tích phân suy rộng
description: Tích phân với cận vô hạn và tích phân của hàm không bị chặn, các tích phân mẫu, tiêu chuẩn so sánh, hội tụ tuyệt đối và những bẫy hay gặp.
minutes: 50
---

:::goals
- Định nghĩa và tính tích phân suy rộng loại một (cận vô hạn) và loại hai (hàm không bị chặn).
- Thuộc hai tích phân mẫu $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ và $\displaystyle\int_0^1\frac{dx}{x^p}$ cùng điều kiện hội tụ của chúng.
- Xét sự hội tụ bằng tiêu chuẩn so sánh và so sánh qua tương đương, không cần tính tích phân.
- Phân biệt hội tụ tuyệt đối với hội tụ, và nhận ra điểm "nguy hiểm" nằm giữa khoảng lấy tích phân.
:::

Có thể sơn kín một mặt có diện tích vô hạn bằng một lượng sơn hữu hạn hay không? Nghe vô lí, nhưng toán học nói có. Quay đường $y=\dfrac1x$ với $x\geq1$ quanh trục $Ox$, ta được một chiếc kèn dài vô tận. Diện tích mặt ngoài của nó là vô hạn, còn thể tích bên trong chỉ bằng $\pi$. Đổ đầy $\pi$ đơn vị sơn vào kèn là mặt trong đã được phủ kín.

Nghịch lí ấy đến từ **tích phân suy rộng**, tức là tích phân trên một khoảng dài vô hạn hoặc của một hàm "vọt lên vô cực" ở đâu đó. Tích phân xác định thông thường không xử lí được những tình huống này, nhưng chúng xuất hiện khắp nơi: công đưa vệ tinh ra xa vô tận, tuổi thọ trung bình của một bóng đèn, hay các phân phối xác suất bạn sẽ học ở môn Xác suất thống kê. Chìa khoá là một giới hạn.

:::note Bài này trong đề cương
Ứng với mục tích phân suy rộng trong chương tích phân của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Tích phân suy rộng loại một

:::definition Tích phân với cận vô hạn
Cho $f$ khả tích trên $[a; b]$ với mọi $b>a$. Ta định nghĩa
$$\int_a^{+\infty}f(x)\,dx=\lim_{b\to+\infty}\int_a^bf(x)\,dx.$$
Nếu giới hạn tồn tại và hữu hạn, ta nói tích phân **hội tụ**; ngược lại, nó **phân kì**. Với hai cận vô hạn, tách tại một điểm $c$ bất kì: $\displaystyle\int_{-\infty}^{+\infty}f=\int_{-\infty}^{c}f+\int_c^{+\infty}f$, và tích phân hội tụ khi cả hai phần cùng hội tụ.
:::

:::theorem Tích phân mẫu loại một
$$\int_1^{+\infty}\frac{dx}{x^p}\ \text{hội tụ khi } p>1\ \left(\text{và bằng }\frac{1}{p-1}\right),\ \text{phân kì khi } p\leq1.$$
:::

Với $p\neq1$, ta có $\displaystyle\int_1^b\frac{dx}{x^p}=\frac{b^{1-p}-1}{1-p}$, hữu hạn khi $b\to+\infty$ chỉ nếu $1-p<0$. Với $p=1$, ta có $\ln b\to+\infty$. Đường $\dfrac1x$ đã đủ thấp để tiến về $0$, nhưng chưa đủ nhanh để diện tích dưới nó hữu hạn.

:::example Ba tích phân cận vô hạn
Tính $\displaystyle\int_0^{+\infty}e^{-x}\,dx$ và $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}$.

**Lời giải.** Với tích phân đầu:
$$\int_0^{+\infty}e^{-x}\,dx=\lim_{b\to+\infty}\left[-e^{-x}\right]_0^b=\lim_{b\to+\infty}\left(1-e^{-b}\right)=1.$$

Với tích phân thứ hai, tách tại $0$. Ta có $\displaystyle\int_0^b\frac{dx}{1+x^2}=\arctan b\to\frac\pi2$ khi $b\to+\infty$; tương tự phần từ $-\infty$ đến $0$ cũng bằng $\dfrac\pi2$. Do đó
$$\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}=\frac\pi2+\frac\pi2=\pi.$$

Vậy hai tích phân bằng $1$ và $\pi$. Hai miền dài vô tận mà diện tích hữu hạn, vì đồ thị hạ xuống đủ nhanh.
:::

:::example Vận tốc vũ trụ cấp hai
Lực hấp dẫn của Trái Đất lên vật khối lượng $m$ ở khoảng cách $r$ tính từ tâm là $F=\dfrac{GMm}{r^2}$. Tính công cần thiết để đưa vật từ mặt đất (bán kính $R$) ra xa vô tận, rồi suy ra vận tốc tối thiểu để vật thoát khỏi Trái Đất. Cho $G=6{,}67\cdot10^{-11}$, $M=5{,}97\cdot10^{24}$ kg, $R=6{,}37\cdot10^6$ m.

**Lời giải.** Công là tích phân của lực theo quãng đường:
$$W=\int_R^{+\infty}\frac{GMm}{r^2}\,dr=GMm\lim_{b\to+\infty}\left[-\frac1r\right]_R^b=\frac{GMm}{R}.$$
Tích phân hội tụ vì đây là tích phân mẫu với $p=2>1$.

Để thoát được, động năng ban đầu phải ít nhất bằng công ấy: $\dfrac12mv^2\geq\dfrac{GMm}{R}$, tức là $v\geq\sqrt{\dfrac{2GM}{R}}$. Thay số:
$$v=\sqrt{\frac{2\cdot6{,}67\cdot10^{-11}\cdot5{,}97\cdot10^{24}}{6{,}37\cdot10^6}}\approx1{,}12\cdot10^4\ \text{m/s}.$$

Vậy vận tốc thoát khoảng $11{,}2$ km/s, đúng con số sách Vật lí gọi là vận tốc vũ trụ cấp hai. Nếu lực hấp dẫn giảm chậm như $\dfrac1r$ thay vì $\dfrac{1}{r^2}$, tích phân sẽ phân kì và không vật nào thoát được.
:::

## Tích phân suy rộng loại hai

:::definition Tích phân của hàm không bị chặn
Nếu $f$ khả tích trên $[a+\varepsilon; b]$ với mọi $\varepsilon>0$ nhỏ nhưng không bị chặn gần $a$, ta định nghĩa
$$\int_a^bf(x)\,dx=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^bf(x)\,dx.$$
Định nghĩa tương tự khi điểm bất thường nằm ở cận trên. Nếu điểm bất thường $c$ nằm **giữa** khoảng, phải tách $\displaystyle\int_a^b=\int_a^c+\int_c^b$ và xét riêng từng phần.
:::

:::theorem Tích phân mẫu loại hai
$$\int_0^1\frac{dx}{x^p}\ \text{hội tụ khi } p<1\ \left(\text{và bằng }\frac{1}{1-p}\right),\ \text{phân kì khi } p\geq1.$$
:::

Hãy để ý sự đối xứng thú vị: ở vô cực cần $p>1$ (đồ thị phải xuống nhanh), còn gần $0$ cần $p<1$ (đồ thị không được vọt lên quá nhanh). Với $p=1$, cả hai đều phân kì.

:::example Một tích phân hội tụ và một cái bẫy
Tính $\displaystyle\int_0^1\ln x\,dx$, và giải thích vì sao viết $\displaystyle\int_{-1}^1\frac{dx}{x^2}=\left[-\frac1x\right]_{-1}^1=-2$ là sai.

**Lời giải.** Hàm $\ln x$ không bị chặn khi $x\to0^+$. Dùng nguyên hàm $x\ln x-x$:
$$\int_0^1\ln x\,dx=\lim_{\varepsilon\to0^+}\left[x\ln x-x\right]_\varepsilon^1=\lim_{\varepsilon\to0^+}\left(-1-\varepsilon\ln\varepsilon+\varepsilon\right)=-1,$$
vì $\varepsilon\ln\varepsilon\to0$ như đã tính ở bài quy tắc L'Hôpital.

Với tích phân thứ hai, hàm $\dfrac{1}{x^2}$ không bị chặn tại $x=0$, nằm giữa khoảng $[-1; 1]$, nên không được dùng công thức Newton–Leibniz trực tiếp. Tách tại $0$: phần $\displaystyle\int_0^1\frac{dx}{x^2}$ là tích phân mẫu với $p=2\geq1$, phân kì. Do đó tích phân đã cho phân kì.

Vậy $\displaystyle\int_0^1\ln x\,dx=-1$, còn $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ phân kì. Một hàm luôn dương không thể có tích phân âm; con số $-2$ chính là dấu hiệu báo sai.
:::

## Tiêu chuẩn so sánh và hội tụ tuyệt đối

Nhiều khi ta chỉ cần biết tích phân hội tụ hay không, và nguyên hàm thì khó tìm. Khi ấy, so sánh với một tích phân mẫu.

:::theorem Tiêu chuẩn so sánh
Cho $f$, $g$ không âm trên $[a;+\infty)$.
- **So sánh trực tiếp.** Nếu $f(x)\leq g(x)$ với $x$ đủ lớn thì: $\int_a^{+\infty}g$ hội tụ kéo theo $\int_a^{+\infty}f$ hội tụ; $\int_a^{+\infty}f$ phân kì kéo theo $\int_a^{+\infty}g$ phân kì.
- **So sánh qua giới hạn.** Nếu $\displaystyle\lim_{x\to+\infty}\frac{f(x)}{g(x)}=k$ với $0<k<+\infty$ thì hai tích phân cùng hội tụ hoặc cùng phân kì. Đặc biệt điều này đúng khi $f\sim g$.

Kết quả tương tự đúng cho tích phân loại hai, khi $x$ tiến tới điểm bất thường.
:::

Với hàm đổi dấu, ta dùng giá trị tuyệt đối: nếu $\int|f|$ hội tụ thì $\int f$ hội tụ, và ta nói $\int f$ **hội tụ tuyệt đối**. Chiều ngược lại không đúng.

:::example Xét hội tụ không cần tính
Xét sự hội tụ của $\displaystyle\int_1^{+\infty}\frac{dx}{x^2+\sqrt x}$, $\displaystyle\int_1^{+\infty}\frac{\sin x}{x^2}\,dx$ và $\displaystyle\int_0^1\frac{dx}{\sin x}$.

**Lời giải.** Với tích phân đầu: $0<\dfrac{1}{x^2+\sqrt x}\leq\dfrac{1}{x^2}$, và $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ hội tụ. Theo so sánh trực tiếp, tích phân hội tụ.

Với tích phân thứ hai, hàm đổi dấu. Ta có $\left|\dfrac{\sin x}{x^2}\right|\leq\dfrac{1}{x^2}$, nên $\displaystyle\int_1^{+\infty}\left|\frac{\sin x}{x^2}\right|dx$ hội tụ. Do đó tích phân hội tụ tuyệt đối, và vì thế hội tụ.

Với tích phân thứ ba, hàm không bị chặn khi $x\to0^+$. Khi đó $\sin x\sim x$, nên $\dfrac{1}{\sin x}\sim\dfrac1x$, và $\displaystyle\int_0^1\frac{dx}{x}$ phân kì. Theo so sánh qua giới hạn, tích phân phân kì.

Vậy hai tích phân đầu hội tụ, tích phân thứ ba phân kì. Ta kết luận được mà không cần tính giá trị nào.
:::

:::warning Những chỗ hay nhầm
- **Bỏ qua điểm bất thường nằm giữa khoảng**, như $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ hay $\displaystyle\int_0^2\frac{dx}{x-1}$.
- **Tính $\int_{-\infty}^{+\infty}$ bằng $\displaystyle\lim_{b\to+\infty}\int_{-b}^b$.** Với $f(x)=x$, giới hạn ấy bằng $0$ nhưng tích phân phân kì; hai cận phải tiến ra vô cực độc lập.
- **Nghĩ rằng $f(x)\to0$ khi $x\to+\infty$ là đủ để hội tụ.** $\dfrac1x\to0$ nhưng $\displaystyle\int_1^{+\infty}\frac{dx}{x}$ phân kì.
- **Dùng tiêu chuẩn so sánh cho hàm đổi dấu.** Tiêu chuẩn chỉ áp dụng cho hàm không âm; với hàm đổi dấu, xét $|f|$.
:::

## Các dạng bài thường gặp trong đề thi

Câu tích phân suy rộng trong đề thi thường không hỏi "tính", mà hỏi "xét sự hội tụ". Khi đó, việc đầu tiên là tìm **mọi** điểm có vấn đề: cận vô hạn và các điểm hàm số không bị chặn, kể cả điểm nằm giữa đoạn.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tính trực tiếp | nguyên hàm tìm được | tích phân trên đoạn hữu hạn rồi lấy giới hạn |
| Điểm kì dị ở giữa đoạn | mẫu bằng $0$ tại một điểm trong $(a;b)$ | tách thành hai tích phân, cả hai phải hội tụ |
| So sánh với $x^{-p}$ | hàm dương, không tính được nguyên hàm | tìm $p$ sao cho $f\sim\frac C{x^p}$, dùng tiêu chuẩn tương đương |
| Có tham số | "tìm $\alpha$ để tích phân hội tụ" | xét riêng từng điểm có vấn đề, lấy giao các điều kiện |
| Hàm đổi dấu | có $\sin x$, $\cos x$ | xét $\int|f|$ trước (hội tụ tuyệt đối), nếu không được thì dùng từng phần |
| Có $\ln x$ | $\ln x$ ở tử hoặc mẫu | $\ln x$ tăng chậm hơn mọi $x^\varepsilon$, nên so sánh với $x^{-p\pm\varepsilon}$ |

:::example Tìm tham số để tích phân hội tụ (đề thi)
Tìm $\alpha$ để $\displaystyle\int_0^{+\infty}\frac{dx}{x^\alpha(1+x)}$ hội tụ.

**Lời giải.** Hàm dưới dấu tích phân dương, có hai điểm cần xét: $x=0$ (nếu $\alpha>0$) và $+\infty$. Tách tại $x=1$:
$$\int_0^{+\infty}=\int_0^1+\int_1^{+\infty}.$$
Gần $0$: $\dfrac1{x^\alpha(1+x)}\sim\dfrac1{x^\alpha}$, nên $\int_0^1$ hội tụ khi và chỉ khi $\alpha<1$.

Ở vô cực: $\dfrac1{x^\alpha(1+x)}\sim\dfrac1{x^{\alpha+1}}$, nên $\int_1^{+\infty}$ hội tụ khi và chỉ khi $\alpha+1>1$, tức $\alpha>0$.

Tích phân ban đầu hội tụ khi cả hai phần hội tụ. Vậy $0<\alpha<1$. Riêng với $\alpha=\frac12$, đặt $x=t^2$ ta tính được giá trị bằng $\pi$.
:::

:::example Điểm kì dị nằm giữa đoạn (đề thi)
Tính $\displaystyle\int_0^2\frac{dx}{\sqrt[3]{(x-1)^2}}$.

**Lời giải.** Hàm không bị chặn tại $x=1$, nằm giữa đoạn, nên phải tách:
$$\int_0^2=\int_0^1+\int_1^2.$$
Một nguyên hàm là $3\sqrt[3]{x-1}$ (đạo hàm của nó bằng $(x-1)^{-2/3}$). Do đó
$$\int_0^1\frac{dx}{\sqrt[3]{(x-1)^2}}=\lim_{b\to1^-}\left[3\sqrt[3]{x-1}\right]_0^b=0-3\cdot(-1)=3,$$
và tương tự $\displaystyle\int_1^2=3\cdot1-0=3$.

Hai phần đều hội tụ, nên tích phân bằng $6$. Ở đây cả hai phần hội tụ vì số mũ $\frac23<1$; với $\frac1{(x-1)^2}$ thì cả hai phần phân kì, và nếu không tách ra, bạn có thể tính nhầm được một con số vô nghĩa.
:::

:::graph Đồ thị $y=\dfrac1{\sqrt[3]{(x-1)^2}}$ vọt lên tại $x=1$ nhưng diện tích bên dưới vẫn hữu hạn
alt: Đồ thị đối xứng qua đường thẳng đứng x bằng 1, tăng rất nhanh khi x tiến tới 1 từ hai phía; miền tô dưới đồ thị từ x bằng 0 đến 2 có diện tích bằng 6
x: -0.5..2.5
y: 0..6
plot: 1/cbrt((x-1)^2) ; 0..0.99
plot: 1/cbrt((x-1)^2) ; 1.01..2
fill: 1/cbrt((x-1)^2) ; 0 ; 0..0.99
fill: 1/cbrt((x-1)^2) ; 0 ; 1.01..2
vline: 1 ; dashed
:::

## Thuật ngữ

:::terms
- tích phân suy rộng | improper integral
- hội tụ / phân kì | convergent / divergent
- tích phân mẫu | standard comparison integral
- tiêu chuẩn so sánh | comparison test
- so sánh qua giới hạn | limit comparison test
- hội tụ tuyệt đối | absolutely convergent
- điểm bất thường | singular point
- vận tốc thoát | escape velocity
:::

## Tóm tắt

- Loại một: $\int_a^{+\infty}f=\lim_{b\to+\infty}\int_a^bf$; loại hai: lấy giới hạn tại điểm hàm không bị chặn.
- $\int_1^{+\infty}\frac{dx}{x^p}$ hội tụ khi và chỉ khi $p>1$; $\int_0^1\frac{dx}{x^p}$ hội tụ khi và chỉ khi $p<1$.
- Hàm không âm: so sánh trực tiếp, hoặc so sánh qua giới hạn (tương đương thì cùng tính chất).
- $\int|f|$ hội tụ kéo theo $\int f$ hội tụ.
- Điểm bất thường giữa khoảng: luôn tách ra.

## Luyện tập

Trước khi tính, bạn hãy xác định tích phân thuộc loại nào và điểm bất thường nằm ở đâu. Bước này quyết định cả lời giải.

:::exercise
Tính $\displaystyle\int_0^{+\infty}xe^{-x}\,dx$.

::hint
**Kiến thức:** từng phần; $be^{-b}\to0$ khi $b\to+\infty$.

**Gợi ý các bước:**
1. Nguyên hàm của $xe^{-x}$ là $-(x+1)e^{-x}$.
2. Lấy giới hạn khi cận trên tiến ra vô cực.

::solution
Từng phần với $u=x$, $dv=e^{-x}dx$ cho nguyên hàm $-(x+1)e^{-x}$. Do đó
$$\int_0^{+\infty}xe^{-x}\,dx=\lim_{b\to+\infty}\left[-(x+1)e^{-x}\right]_0^b=\lim_{b\to+\infty}\left(1-(b+1)e^{-b}\right)=1.$$

Vậy tích phân bằng $1$. Tổng quát, người ta chứng minh được $\displaystyle\int_0^{+\infty}x^ne^{-x}\,dx=n!$.

**Đáp số.** $1$.
:::

:::exercise
Tính $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^2x}$.

::hint
**Kiến thức:** đổi biến $u=\ln x$.

**Gợi ý các bước:**
1. $du=\dfrac{dx}{x}$, cận $u$ chạy từ $\ln2$ ra $+\infty$.
2. Tính $\displaystyle\int_{\ln2}^{+\infty}\frac{du}{u^2}$.

::solution
Đặt $u=\ln x$, $du=\dfrac{dx}{x}$. Khi $x=2$ thì $u=\ln2$; khi $x\to+\infty$ thì $u\to+\infty$. Do đó
$$\int_2^{+\infty}\frac{dx}{x\ln^2x}=\int_{\ln2}^{+\infty}\frac{du}{u^2}=\lim_{b\to+\infty}\left[-\frac1u\right]_{\ln2}^b=\frac{1}{\ln2}.$$

**Đáp số.** $\dfrac{1}{\ln2}$.
:::

:::exercise
Tính $\displaystyle\int_0^2\frac{dx}{\sqrt{2-x}}$.

::hint
**Kiến thức:** tích phân loại hai với điểm bất thường ở cận trên.

**Gợi ý các bước:**
1. Nguyên hàm là $-2\sqrt{2-x}$.
2. Lấy giới hạn khi cận trên tiến tới $2^-$.

::solution
Hàm không bị chặn khi $x\to2^-$. Ta có
$$\int_0^2\frac{dx}{\sqrt{2-x}}=\lim_{\varepsilon\to0^+}\left[-2\sqrt{2-x}\right]_0^{2-\varepsilon}=\lim_{\varepsilon\to0^+}\left(-2\sqrt\varepsilon+2\sqrt2\right)=2\sqrt2.$$

**Đáp số.** $2\sqrt2$.
:::

:::exercise
Xét sự hội tụ của $\displaystyle\int_1^{+\infty}\frac{x+1}{x^3+2}\,dx$.

::hint
**Kiến thức:** so sánh qua giới hạn với $\dfrac{1}{x^2}$.

**Gợi ý các bước:**
1. Khi $x\to+\infty$, $\dfrac{x+1}{x^3+2}\sim\dfrac{x}{x^3}=\dfrac{1}{x^2}$.
2. Dùng tích phân mẫu với $p=2$.

::solution
Hàm dương trên $[1;+\infty)$ và $\displaystyle\lim_{x\to+\infty}\frac{\frac{x+1}{x^3+2}}{\frac{1}{x^2}}=\lim_{x\to+\infty}\frac{x^3+x^2}{x^3+2}=1$. Vì $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ hội tụ, theo so sánh qua giới hạn, tích phân đã cho hội tụ.

**Đáp số.** Hội tụ.
:::

:::exercise
Xét sự hội tụ của $\displaystyle\int_0^1\frac{dx}{e^x-\cos x}$.

::hint
**Kiến thức:** vô cùng bé tương đương gần điểm bất thường.

**Gợi ý các bước:**
1. Khi $x\to0^+$, $e^x-\cos x=(e^x-1)+(1-\cos x)\sim x$.
2. So sánh với $\displaystyle\int_0^1\frac{dx}{x}$.

::solution
Trên $(0; 1]$, ta có $e^x>1\geq\cos x$ nên hàm dương. Khi $x\to0^+$, $e^x-1\sim x$ còn $1-\cos x\sim\dfrac{x^2}{2}$ là vô cùng bé bậc cao hơn, nên $e^x-\cos x\sim x$. Do đó $\dfrac{1}{e^x-\cos x}\sim\dfrac1x$.

Vì $\displaystyle\int_0^1\frac{dx}{x}$ phân kì, theo so sánh qua giới hạn, tích phân đã cho phân kì.

**Đáp số.** Phân kì.
:::

:::exercise
Tính $\displaystyle\int_1^{+\infty}\frac{\ln x}{x^2}\,dx$.

::hint
**Kiến thức:** từng phần; $\dfrac{\ln b}{b}\to0$ khi $b\to+\infty$.

**Gợi ý các bước:**
1. $u=\ln x$, $dv=\dfrac{dx}{x^2}$.
2. Tính giới hạn từng phần.

::solution
Với $u=\ln x$, $dv=\dfrac{dx}{x^2}$, ta có $du=\dfrac{dx}{x}$, $v=-\dfrac1x$:
$$\int_1^b\frac{\ln x}{x^2}\,dx=\left[-\frac{\ln x}{x}\right]_1^b+\int_1^b\frac{dx}{x^2}=-\frac{\ln b}{b}+1-\frac1b.$$
Khi $b\to+\infty$, $\dfrac{\ln b}{b}\to0$ và $\dfrac1b\to0$, nên tích phân bằng $1$.

**Đáp số.** $1$.
:::

:::exercise
Tính $\displaystyle\int_0^{+\infty}e^{-x}\sin x\,dx$.

::hint
**Kiến thức:** từng phần hai lần cho tích phân dạng $e^{ax}\sin bx$; rồi lấy giới hạn.

**Các bước:**
1. Tìm nguyên hàm của $e^{-x}\sin x$.
2. Tính trên $[0;b]$ rồi cho $b\to+\infty$.

::solution
Từng phần hai lần (hoặc kiểm tra bằng đạo hàm) cho
$$\int e^{-x}\sin x\,dx=-\frac{e^{-x}(\sin x+\cos x)}2+C.$$
Trên $[0;b]$: $\displaystyle\int_0^be^{-x}\sin x\,dx=\frac12-\frac{e^{-b}(\sin b+\cos b)}2$. Vì $|\sin b+\cos b|\le2$ và $e^{-b}\to0$, số hạng sau dần về $0$.

**Đáp số.** $\dfrac12$.
:::

:::exercise
Xét sự hội tụ của $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln x}$.

::hint
**Kiến thức:** đổi biến $t=\ln x$.

**Các bước:**
1. Tìm nguyên hàm của $\dfrac1{x\ln x}$.
2. Lấy giới hạn khi cận trên dần tới vô cực.

::solution
Với $t=\ln x$, $dt=\dfrac{dx}x$, nên $\displaystyle\int\frac{dx}{x\ln x}=\int\frac{dt}t=\ln|\ln x|+C$. Do đó
$$\int_2^b\frac{dx}{x\ln x}=\ln(\ln b)-\ln(\ln2)\xrightarrow[b\to+\infty]{}+\infty.$$
Tích phân phân kì. Điều thú vị là $x\ln x$ lớn hơn $x$, nhưng vẫn "chưa đủ lớn" để tích phân hội tụ; trong khi $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^2x}$ thì hội tụ.

**Đáp số.** Phân kì.
:::

:::exercise Vận dụng
Tuổi thọ $T$ (giờ) của một loại bóng đèn được mô hình hoá bởi mật độ xác suất $f(t)=\dfrac{1}{1000}e^{-\frac{t}{1000}}$ với $t\geq0$, nghĩa là xác suất bóng sáng quá $a$ giờ là $\displaystyle\int_a^{+\infty}f(t)\,dt$. Chứng minh tổng xác suất $\displaystyle\int_0^{+\infty}f(t)\,dt=1$, rồi tính xác suất bóng sáng quá $2000$ giờ, làm tròn đến hàng phần nghìn.

::hint
**Kiến thức:** tích phân của hàm mũ trên cận vô hạn.

**Gợi ý các bước:**
1. Nguyên hàm của $f$ là $-e^{-\frac{t}{1000}}$.
2. Thay cận $0$ và $2000$, cho cận trên ra vô cực.

::solution
Nguyên hàm của $f$ là $-e^{-\frac{t}{1000}}$. Do đó
$$\int_0^{+\infty}f(t)\,dt=\lim_{b\to+\infty}\left(1-e^{-\frac{b}{1000}}\right)=1,$$
và
$$\int_{2000}^{+\infty}f(t)\,dt=\lim_{b\to+\infty}\left(e^{-2}-e^{-\frac{b}{1000}}\right)=e^{-2}\approx0{,}135.$$

Vậy xác suất bóng sáng quá $2000$ giờ khoảng $0{,}135$, tức chừng $13{,}5\%$. Mô hình này có tuổi thọ trung bình $1000$ giờ, nhưng chỉ khoảng $37\%$ số bóng (bằng $e^{-1}$) sống quá mức trung bình ấy.

**Đáp số.** $e^{-2}\approx0{,}135$.
:::

:::exercise Thử thách
Chứng minh $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,dx$ hội tụ.

::hint
**Kiến thức:** từng phần để chuyển về một tích phân hội tụ tuyệt đối.

**Gợi ý các bước:**
1. $u=\dfrac1x$, $dv=\sin x\,dx$.
2. Chứng tỏ $\displaystyle\int_1^{+\infty}\frac{\cos x}{x^2}\,dx$ hội tụ tuyệt đối.

::solution
Với $b>1$, từng phần với $u=\dfrac1x$, $dv=\sin x\,dx$, ta có $du=-\dfrac{dx}{x^2}$, $v=-\cos x$:
$$\int_1^b\frac{\sin x}{x}\,dx=\left[-\frac{\cos x}{x}\right]_1^b-\int_1^b\frac{\cos x}{x^2}\,dx=\cos1-\frac{\cos b}{b}-\int_1^b\frac{\cos x}{x^2}\,dx.$$

Khi $b\to+\infty$: $\left|\dfrac{\cos b}{b}\right|\leq\dfrac1b\to0$. Ngoài ra $\left|\dfrac{\cos x}{x^2}\right|\leq\dfrac{1}{x^2}$, nên $\displaystyle\int_1^{+\infty}\frac{\cos x}{x^2}\,dx$ hội tụ tuyệt đối, do đó hội tụ.

Vế phải có giới hạn hữu hạn, nên $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,dx$ hội tụ. Người ta còn chứng minh được tích phân này không hội tụ tuyệt đối, một ví dụ kinh điển cho thấy chiều ngược của định lí là sai.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Tích phân $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ hội tụ khi và chỉ khi
A. $p>1$.
B. $p\geq1$.
C. $p<1$.
D. $p>0$.
::key A
Với $p=1$, tích phân bằng $\lim\ln b=+\infty$, nên phải có $p>1$ thật sự.

::mc TH
$\displaystyle\int_0^{+\infty}e^{-2x}\,dx$ bằng
A. $2$.
B. $1$.
C. $+\infty$.
D. $\dfrac12$.
::key D
$\left[-\frac12e^{-2x}\right]_0^{+\infty}=0-\left(-\frac12\right)=\frac12$.

::mc TH
$\displaystyle\int_0^1\frac{dx}{\sqrt x}$ bằng
A. $1$.
B. $2$.
C. $\dfrac12$.
D. phân kì.
::key B
Tích phân mẫu loại hai với $p=\frac12<1$, bằng $\frac{1}{1-\frac12}=2$.

::mc VD
Tích phân nào sau đây phân kì?
A. $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$.
B. $\displaystyle\int_0^1\frac{dx}{\sqrt x}$.
C. $\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt x}$.
D. $\displaystyle\int_0^{+\infty}e^{-x}\,dx$.
::key C
Ở vô cực cần $p>1$, nhưng $\frac{1}{\sqrt x}$ có $p=\frac12$.

::tf NB TH TH VD
Xét $\displaystyle\int_{-1}^1\frac{dx}{x^2}$. Xét tính đúng sai của các mệnh đề sau:
a) Hàm dưới dấu tích phân không bị chặn gần $x=0$.
b) Tích phân bằng $-2$.
c) $\displaystyle\int_0^1\frac{dx}{x^2}$ phân kì.
d) Tích phân đã cho phân kì.
::key Đ S Đ Đ
a) Đúng. b) Sai: không dùng được Newton–Leibniz qua điểm bất thường; hàm dương không thể có tích phân âm. c) Đúng: $p=2\geq1$. d) Đúng: suy ra từ c).

::sa TH
Tính $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^2}$ (làm tròn kết quả đến hàng phần trăm).
::key 1,57
$\lim_{b\to+\infty}\arctan b=\frac\pi2\approx1{,}57$.

::sa VD
Quay đường $y=\dfrac1x$ với $x\geq1$ quanh trục $Ox$ được một chiếc "kèn" dài vô tận. Tính thể tích của kèn (làm tròn đến hàng phần trăm).
::key 3,14
$V=\pi\int_1^{+\infty}\frac{dx}{x^2}=\pi\approx3{,}14$. Kèn chứa được hữu hạn sơn, dù diện tích mặt ngoài của nó là vô hạn.
:::
