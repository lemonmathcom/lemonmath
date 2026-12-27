---
title: Khảo sát hàm số và tiệm cận
description: Cực trị bằng đạo hàm cấp cao, tính lồi lõm và điểm uốn, cách tìm tiệm cận xiên kể cả bằng khai triển, và trình tự khảo sát một hàm số ở bậc đại học.
minutes: 50
---

:::goals
- Xét cực trị bằng dấu đạo hàm cấp một, bằng đạo hàm cấp hai, và bằng đạo hàm cấp cao khi các cấp đầu bằng $0$.
- Tìm khoảng lồi, lõm và điểm uốn, dùng tính lồi để chứng minh bất đẳng thức.
- Tìm đủ các tiệm cận đứng, ngang, xiên, kể cả với hàm không phải phân thức.
- Khảo sát trọn vẹn một hàm số và đọc được ý nghĩa của từng chi tiết trên đồ thị.
:::

Lớp 12 đã dạy bạn khảo sát các hàm đa thức bậc ba, bậc bốn trùng phương và phân thức bậc nhất trên bậc nhất. Các hàm ấy đều "hiền": cực trị lộ ra ngay từ đạo hàm, tiệm cận đọc được bằng mắt. Ở năm nhất, đề thi đưa ra những hàm như $xe^{1/x}$ hay $\sqrt{x^2+x}$, nơi tiệm cận xiên phải tìm bằng giới hạn, và có những điểm mà đạo hàm cấp hai bằng $0$ nên chưa kết luận được gì.

Bài này gom những công cụ của các bài trước, gồm giới hạn, đạo hàm, Lagrange và Taylor, vào một việc cụ thể là hiểu hình dạng của một đồ thị. Khi đọc được đồ thị, bạn sẽ thấy đạo hàm cấp một kể chuyện đi lên hay đi xuống, đạo hàm cấp hai kể chuyện cong lên hay cong xuống, còn giới hạn ở vô cực kể chuyện đồ thị sẽ đi về đâu.

:::note Bài này trong đề cương
Ứng với mục khảo sát hàm số trong chương 1 của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Đơn điệu và cực trị

Từ bài trước, ta biết trên một khoảng: $f'>0$ thì $f$ đồng biến, $f'<0$ thì $f$ nghịch biến. Theo định lí Fermat, cực trị chỉ có thể nằm ở **điểm tới hạn**, tức là điểm $f'=0$ hoặc $f'$ không tồn tại. Để biết điểm tới hạn có phải cực trị không, có ba cách.

:::theorem Ba dấu hiệu cực trị
Cho $f$ liên tục tại $c$.
- **Dấu hiệu cấp một.** Nếu $f'$ đổi dấu từ dương sang âm khi đi qua $c$ thì $c$ là điểm cực đại; từ âm sang dương thì $c$ là điểm cực tiểu.
- **Dấu hiệu cấp hai.** Nếu $f'(c)=0$ và $f''(c)>0$ thì $c$ là điểm cực tiểu; nếu $f''(c)<0$ thì $c$ là điểm cực đại.
- **Dấu hiệu cấp cao.** Nếu $f'(c)=f''(c)=\dots=f^{(n-1)}(c)=0$ và $f^{(n)}(c)\neq0$ thì: với $n$ chẵn, $c$ là cực tiểu khi $f^{(n)}(c)>0$ và cực đại khi $f^{(n)}(c)<0$; với $n$ lẻ, $c$ không phải điểm cực trị.
:::

Dấu hiệu cấp cao đến thẳng từ công thức Taylor: gần $c$, ta có $f(x)-f(c)\approx\dfrac{f^{(n)}(c)}{n!}(x-c)^n$. Với $n$ chẵn, $(x-c)^n\geq0$ nên hiệu giữ một dấu; với $n$ lẻ, hiệu đổi dấu khi đi qua $c$. Hai hàm $x^4$ và $x^3$ tại $0$ là hình mẫu của hai trường hợp.

:::example Khi đạo hàm cấp hai bằng $0$
Xét xem $x=0$ có phải điểm cực trị của $f(x)=e^x+e^{-x}+2\cos x$ hay không.

**Lời giải.** Ta tính các đạo hàm và giá trị tại $0$:
$$f'(x)=e^x-e^{-x}-2\sin x,\qquad f'(0)=0,$$
$$f''(x)=e^x+e^{-x}-2\cos x,\qquad f''(0)=0,$$
$$f'''(x)=e^x-e^{-x}+2\sin x,\qquad f'''(0)=0,$$
$$f^{(4)}(x)=e^x+e^{-x}+2\cos x,\qquad f^{(4)}(0)=4>0.$$

Đạo hàm khác $0$ đầu tiên có cấp $4$, là số chẵn, và mang dấu dương.

Vậy $x=0$ là điểm cực tiểu của $f$, với $f(0)=4$. Dấu hiệu cấp hai không trả lời được câu hỏi này, vì $f''(0)=0$.
:::

## Lồi, lõm và điểm uốn

:::definition Lồi, lõm và điểm uốn
Cho $f$ có đạo hàm cấp hai trên khoảng $I$.
- Nếu $f''>0$ trên $I$, ta nói $f$ **lồi** trên $I$: đồ thị cong lên như lòng một chiếc chén và nằm phía trên mọi tiếp tuyến.
- Nếu $f''<0$ trên $I$, ta nói $f$ **lõm** trên $I$: đồ thị cong xuống và nằm phía dưới mọi tiếp tuyến.
- Điểm trên đồ thị mà tại đó $f''$ đổi dấu gọi là **điểm uốn**.
:::

Một số sách, nhất là sách phổ thông trước đây, dùng hai chữ "lồi" và "lõm" theo nghĩa ngược lại. Cách chắc chắn nhất là nhận ra bằng hình dạng và nói rõ $f''$ dương hay âm. Trong tiếng Anh, $f''>0$ là *convex* hay *concave up*.

Tính lồi là một công cụ chứng minh bất đẳng thức gọn gàng: nếu $f$ lồi thì $f(x)\geq f(x_0)+f'(x_0)(x-x_0)$ với mọi $x$, nghĩa là đồ thị luôn ở trên tiếp tuyến.

:::example Điểm uốn của một đường cong quen thuộc
Tìm khoảng lồi, lõm và điểm uốn của $y=xe^{-x}$.

**Lời giải.** Ta có $y'=e^{-x}-xe^{-x}=(1-x)e^{-x}$ và
$$y''=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}.$$
Vì $e^{-x}>0$, dấu của $y''$ là dấu của $x-2$: $y''<0$ khi $x<2$ và $y''>0$ khi $x>2$.

Vậy hàm số lõm trên $(-\infty; 2)$, lồi trên $(2;+\infty)$, và có điểm uốn $\left(2;\dfrac{2}{e^2}\right)$. Dạng đồ thị này thường dùng để mô tả gần đúng nồng độ thuốc trong máu sau khi uống: tăng nhanh, đạt đỉnh tại $x=1$, rồi giảm dần; điểm uốn là lúc tốc độ giảm bắt đầu chậm lại.
:::

## Tiệm cận

:::definition Ba loại tiệm cận
- Đường $x=a$ là **tiệm cận đứng** nếu $f(x)\to\pm\infty$ khi $x\to a^+$ hoặc $x\to a^-$.
- Đường $y=b$ là **tiệm cận ngang** nếu $f(x)\to b$ khi $x\to+\infty$ hoặc $x\to-\infty$.
- Đường $y=ax+b$ với $a\neq0$ là **tiệm cận xiên** nếu $f(x)-(ax+b)\to0$ khi $x\to+\infty$ hoặc $x\to-\infty$. Khi đó
$$a=\lim\frac{f(x)}{x},\qquad b=\lim\left(f(x)-ax\right).$$
:::

Phải xét riêng hai phía $+\infty$ và $-\infty$, vì một hàm có thể có tiệm cận khác nhau ở hai phía. Với hàm có căn hay hàm mũ, khai triển Taylor thường cho $a$ và $b$ nhanh hơn tính hai giới hạn.

:::example Tiệm cận xiên khác nhau ở hai phía
Tìm các tiệm cận xiên của $y=\sqrt{x^2+x}$.

**Lời giải.** Hàm số xác định khi $x\leq-1$ hoặc $x\geq0$. Với $|x|$ lớn, viết
$$\sqrt{x^2+x}=|x|\sqrt{1+\frac1x}=|x|\left(1+\frac{1}{2x}+o\left(\frac1x\right)\right).$$

Khi $x\to+\infty$, $|x|=x$, nên $y=x+\dfrac12+o(1)$; tiệm cận xiên là $y=x+\dfrac12$.

Khi $x\to-\infty$, $|x|=-x$, nên $y=-x-\dfrac12+o(1)$; tiệm cận xiên là $y=-x-\dfrac12$.

Vậy đồ thị có hai tiệm cận xiên: $y=x+\dfrac12$ về bên phải và $y=-x-\dfrac12$ về bên trái. Nếu quên dấu giá trị tuyệt đối, bạn sẽ chỉ tìm được một đường.
:::

## Trình tự khảo sát một hàm số

Một bài khảo sát đầy đủ đi qua các bước sau. Không phải hàm nào cũng cần hết, nhưng thứ tự này giúp bạn không bỏ sót.

1. Tập xác định, tính chẵn lẻ, tính tuần hoàn nếu có.
2. Giới hạn ở đầu mút tập xác định và các tiệm cận.
3. Đạo hàm cấp một: khoảng đơn điệu và cực trị.
4. Đạo hàm cấp hai: khoảng lồi, lõm và điểm uốn.
5. Bảng biến thiên, vài điểm đặc biệt, rồi vẽ đồ thị.

:::example Khảo sát hàm phân thức có tiệm cận xiên
Khảo sát và vẽ đồ thị hàm số $y=\dfrac{x^2}{x-1}$.

**Lời giải.** Tập xác định: $x\neq1$.

Tiệm cận: khi $x\to1^+$ thì $y\to+\infty$, khi $x\to1^-$ thì $y\to-\infty$, nên $x=1$ là tiệm cận đứng. Chia đa thức, ta có $y=x+1+\dfrac{1}{x-1}$, và $\dfrac{1}{x-1}\to0$ khi $x\to\pm\infty$, nên $y=x+1$ là tiệm cận xiên ở cả hai phía.

Đạo hàm cấp một: $y'=1-\dfrac{1}{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$. Hàm đồng biến trên $(-\infty; 0)$ và $(2;+\infty)$, nghịch biến trên $(0; 1)$ và $(1; 2)$. Cực đại tại $x=0$ với $y=0$; cực tiểu tại $x=2$ với $y=4$.

Đạo hàm cấp hai: $y''=\dfrac{2}{(x-1)^3}$, âm khi $x<1$ và dương khi $x>1$. Đồ thị lõm bên trái tiệm cận đứng, lồi bên phải, và không có điểm uốn vì $x=1$ không thuộc tập xác định.

Vậy đồ thị gồm hai nhánh, nằm hai bên tiệm cận đứng $x=1$ và cùng tiến sát tiệm cận xiên $y=x+1$, như hình dưới. Cực đại bằng $0$ mà nhỏ hơn cực tiểu bằng $4$, điều chỉ xảy ra được vì hai điểm nằm trên hai nhánh khác nhau.
:::

:::graph Đồ thị $y=\dfrac{x^2}{x-1}$ với tiệm cận đứng $x=1$ và tiệm cận xiên $y=x+1$
alt: Hai nhánh của đồ thị nằm hai bên đường thẳng đứng x bằng 1; nhánh trái có đỉnh tại gốc toạ độ, nhánh phải có đáy tại điểm (2; 4); cả hai nhánh tiến sát đường xiên y bằng x cộng 1
x: -4..6
y: -8..10
plot: x^2/(x-1) ; -4..0.88
plot: x^2/(x-1) ; 1.12..6
plot: x+1 ; dashed
vline: 1 ; dashed
point: (0, 0) "CĐ"
point: (2, 4) "CT"
:::

:::warning Những chỗ hay nhầm
- **Coi mọi điểm $f'=0$ là cực trị.** $x^3$ có $f'(0)=0$ nhưng không có cực trị; hãy kiểm tra đổi dấu hoặc dùng đạo hàm cấp cao.
- **Coi mọi điểm $f''=0$ là điểm uốn.** $x^4$ có $f''(0)=0$ nhưng $f''$ không đổi dấu, nên $0$ không phải điểm uốn.
- **Chỉ tìm tiệm cận xiên ở một phía.** Với hàm có căn, hai phía thường khác nhau.
- **Lẫn nghĩa "lồi" và "lõm" giữa các sách.** Luôn ghi kèm dấu của $f''$.
:::

## Các dạng bài thường gặp trong đề thi

Ngoài câu khảo sát trọn vẹn một hàm số, đề thi thường hỏi những câu ngắn hơn nhưng đòi hỏi bạn đọc được thông tin từ đạo hàm. Dưới đây là các dạng hay gặp nhất.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Giá trị lớn nhất, nhỏ nhất trên đoạn | "trên đoạn $[a;b]$" | so giá trị tại các điểm tới hạn trong đoạn và tại hai đầu mút |
| Số nghiệm theo tham số | "biện luận số nghiệm của $f(x)=m$" | lập bảng biến thiên của $f$, đếm giao điểm với đường $y=m$ |
| Cực trị khi $f''(x_0)=0$ | dấu hiệu cấp hai không kết luận được | xét dấu $f'$ hoặc dùng đạo hàm cấp cao hơn |
| Tiệm cận xiên của hàm có căn | $\sqrt{ax^2+bx+c}$ | xét riêng $x\to+\infty$ và $x\to-\infty$, nhớ $\sqrt{x^2}=|x|$ |
| Bất đẳng thức | "chứng minh $f(x)\ge g(x)$" | xét $h=f-g$, tìm giá trị nhỏ nhất, hoặc dùng tính lồi |
| Điểm uốn | "khoảng lồi, lõm, điểm uốn" | xét dấu $f''$, chú ý điểm $f''$ không xác định |

:::example Biện luận số nghiệm bằng đồ thị (đề thi)
Biện luận theo $m$ số nghiệm của phương trình $xe^{-x}=m$.

**Lời giải.** Xét $f(x)=xe^{-x}$ trên $\mathbb{R}$. Ta có $f'(x)=(1-x)e^{-x}$, đổi dấu từ dương sang âm tại $x=1$, nên $f$ tăng trên $(-\infty;1)$, giảm trên $(1;+\infty)$ và đạt cực đại $f(1)=\dfrac1e$.

Hai đầu: khi $x\to-\infty$, $f(x)\to-\infty$; khi $x\to+\infty$, $f(x)=\dfrac x{e^x}\to0^+$. Đếm số giao điểm của đồ thị với đường nằm ngang $y=m$:
- $m>\dfrac1e$: vô nghiệm;
- $m=\dfrac1e$: một nghiệm $x=1$;
- $0<m<\dfrac1e$: hai nghiệm, một trong $(0;1)$, một trong $(1;+\infty)$;
- $m\le0$: một nghiệm, nằm trong $(-\infty;0]$.

Vậy số nghiệm là $0$, $1$, $2$ hoặc $1$ tuỳ theo bốn khoảng giá trị của $m$ ở trên. Đường nét đứt trong hình là $y=\dfrac1e\approx0{,}37$.
:::

:::graph Đồ thị $y=xe^{-x}$ và đường $y=\dfrac1e$ chạm đỉnh tại $x=1$
alt: Đồ thị đi lên từ rất âm ở bên trái, qua gốc toạ độ, đạt đỉnh tại điểm (1; 0,37) rồi giảm dần về sát trục hoành ở bên phải; đường nằm ngang nét đứt y bằng 1 chia e chạm đúng đỉnh
x: -1.5..6
y: -2..1
plot: x*exp(-x)
hline: 0.3679 ; dashed
point: (1, 0.3679) "CĐ"
:::

:::example Giá trị lớn nhất, nhỏ nhất trên một đoạn (đề thi)
Tìm giá trị lớn nhất và nhỏ nhất của $f(x)=x-2\sin x$ trên đoạn $[0;\pi]$.

**Lời giải.** Ta có $f'(x)=1-2\cos x$; trên $[0;\pi]$, $f'(x)=0\iff\cos x=\dfrac12\iff x=\dfrac\pi3$.

So sánh các giá trị:
$$f(0)=0,\qquad f\left(\frac\pi3\right)=\frac\pi3-\sqrt3\approx-0{,}685,\qquad f(\pi)=\pi.$$

Vậy giá trị lớn nhất là $\pi$, đạt tại $x=\pi$, và giá trị nhỏ nhất là $\dfrac\pi3-\sqrt3$, đạt tại $x=\dfrac\pi3$. Lỗi hay gặp là quên tính giá trị tại hai đầu mút: ở đây giá trị lớn nhất nằm đúng ở đầu mút.
:::

## Thuật ngữ

:::terms
- điểm tới hạn | critical point
- cực đại / cực tiểu | local maximum / local minimum
- lồi / lõm | convex / concave
- điểm uốn | point of inflection
- tiệm cận đứng | vertical asymptote
- tiệm cận ngang | horizontal asymptote
- tiệm cận xiên | oblique asymptote
- bảng biến thiên | table of variations
:::

## Tóm tắt

- Cực trị nằm ở điểm tới hạn; xét bằng đổi dấu $f'$, dấu $f''$, hoặc đạo hàm khác $0$ đầu tiên (cấp chẵn mới là cực trị).
- $f''>0$: lồi, đồ thị trên tiếp tuyến; $f''<0$: lõm; $f''$ đổi dấu: điểm uốn.
- Tiệm cận xiên: $a=\lim\frac{f(x)}{x}$, $b=\lim(f(x)-ax)$, xét riêng từng phía.
- Khảo sát: tập xác định, tiệm cận, $f'$, $f''$, bảng biến thiên, đồ thị.

## Luyện tập

Với mỗi bài, bạn hãy phác nhanh hình dạng đồ thị ra nháp sau khi giải. Hình vẽ là cách kiểm tra lời giải nhanh nhất.

:::exercise
Tìm các khoảng đơn điệu và cực trị của $f(x)=xe^{-\frac{x^2}{2}}$.

::hint
**Kiến thức:** dấu của $f'$.

**Gợi ý các bước:**
1. Tính $f'(x)=(1-x^2)e^{-\frac{x^2}{2}}$.
2. Xét dấu theo $1-x^2$.

::solution
Ta có $f'(x)=e^{-\frac{x^2}{2}}+x\cdot(-x)e^{-\frac{x^2}{2}}=(1-x^2)e^{-\frac{x^2}{2}}$. Vì $e^{-\frac{x^2}{2}}>0$, dấu của $f'$ là dấu của $1-x^2$.

Do đó $f'>0$ trên $(-1; 1)$ và $f'<0$ trên $(-\infty;-1)$ và $(1;+\infty)$. Hàm đạt cực tiểu tại $x=-1$ với $f(-1)=-\dfrac{1}{\sqrt e}$, và cực đại tại $x=1$ với $f(1)=\dfrac{1}{\sqrt e}$.

**Đáp số.** Đồng biến trên $(-1; 1)$, nghịch biến trên $(-\infty;-1)$ và $(1;+\infty)$; cực tiểu $-\dfrac{1}{\sqrt e}$ tại $x=-1$, cực đại $\dfrac{1}{\sqrt e}$ tại $x=1$.
:::

:::exercise
Xét xem $x=0$ có phải điểm cực trị của $f(x)=\cos x+\dfrac{x^2}{2}$ hay không.

::hint
**Kiến thức:** dấu hiệu cấp cao.

**Gợi ý các bước:**
1. Tính các đạo hàm tại $0$ đến khi gặp giá trị khác $0$.
2. Xét cấp chẵn hay lẻ và dấu.

::solution
Ta có $f'(x)=-\sin x+x$, $f''(x)=-\cos x+1$, $f'''(x)=\sin x$, $f^{(4)}(x)=\cos x$. Tại $0$: $f'(0)=f''(0)=f'''(0)=0$ và $f^{(4)}(0)=1>0$.

Đạo hàm khác $0$ đầu tiên có cấp $4$ chẵn và dương, nên $x=0$ là điểm cực tiểu, với $f(0)=1$.

**Đáp số.** $x=0$ là điểm cực tiểu.
:::

:::exercise
Tìm khoảng lồi, lõm và điểm uốn của $y=\ln(1+x^2)$.

::hint
**Kiến thức:** dấu của $y''$.

**Gợi ý các bước:**
1. $y'=\dfrac{2x}{1+x^2}$.
2. Tính $y''$ bằng quy tắc thương và xét dấu.

::solution
Ta có $y'=\dfrac{2x}{1+x^2}$ và
$$y''=\frac{2(1+x^2)-2x\cdot2x}{(1+x^2)^2}=\frac{2(1-x^2)}{(1+x^2)^2}.$$
Dấu của $y''$ là dấu của $1-x^2$.

Vậy hàm lồi trên $(-1; 1)$, lõm trên $(-\infty;-1)$ và $(1;+\infty)$, và có hai điểm uốn $(-1;\ln2)$, $(1;\ln2)$.

**Đáp số.** Lồi trên $(-1; 1)$; lõm trên $(-\infty;-1)$ và $(1;+\infty)$; điểm uốn $(\pm1;\ln2)$.
:::

:::exercise
Tìm các tiệm cận của $y=\dfrac{2x^2+3x}{x+1}$.

::hint
**Kiến thức:** chia đa thức để tách phần nguyên.

**Gợi ý các bước:**
1. Chia $2x^2+3x$ cho $x+1$.
2. Đọc tiệm cận đứng và tiệm cận xiên.

::solution
Chia đa thức: $2x^2+3x=(x+1)(2x+1)-1$, nên
$$y=2x+1-\frac{1}{x+1}.$$

Khi $x\to-1^\pm$, phân thức $\dfrac{1}{x+1}\to\pm\infty$, nên $x=-1$ là tiệm cận đứng. Khi $x\to\pm\infty$, $\dfrac{1}{x+1}\to0$, nên $y=2x+1$ là tiệm cận xiên ở cả hai phía.

**Đáp số.** Tiệm cận đứng $x=-1$; tiệm cận xiên $y=2x+1$.
:::

:::exercise
Tìm các tiệm cận của $y=xe^{\frac1x}$.

::hint
**Kiến thức:** khai triển $e^u=1+u+o(u)$ với $u=\dfrac1x\to0$; giới hạn một bên tại $0$.

**Gợi ý các bước:**
1. Khi $x\to\pm\infty$: $xe^{\frac1x}=x\left(1+\dfrac1x+o\left(\dfrac1x\right)\right)$.
2. Xét $x\to0^+$ và $x\to0^-$ riêng.

::solution
Khi $x\to\pm\infty$, $u=\dfrac1x\to0$, nên
$$xe^{\frac1x}=x\left(1+\frac1x+o\left(\frac1x\right)\right)=x+1+o(1).$$
Vậy $y=x+1$ là tiệm cận xiên ở cả hai phía.

Tại $0$: khi $x\to0^+$ thì $\dfrac1x\to+\infty$ và $e^{\frac1x}$ lớn nhanh hơn mọi luỹ thừa, nên $xe^{\frac1x}=\dfrac{e^{1/x}}{1/x}\to+\infty$. Khi $x\to0^-$ thì $e^{\frac1x}\to0$, nên $y\to0$.

Vậy $x=0$ là tiệm cận đứng (chỉ ở phía phải), và $y=x+1$ là tiệm cận xiên.

**Đáp số.** Tiệm cận đứng $x=0$ (phía phải); tiệm cận xiên $y=x+1$.
:::

:::exercise
Dùng tính lồi, chứng minh $e^x\geq1+x$ với mọi số thực $x$.

::hint
**Kiến thức:** hàm lồi nằm trên mọi tiếp tuyến của nó.

**Gợi ý các bước:**
1. Kiểm tra $f(x)=e^x$ lồi trên $\mathbb{R}$.
2. Viết tiếp tuyến tại $x_0=0$.

::solution
Với $f(x)=e^x$, ta có $f''(x)=e^x>0$ với mọi $x$, nên $f$ lồi trên $\mathbb{R}$ và đồ thị nằm trên mọi tiếp tuyến.

Tiếp tuyến tại $x_0=0$ là $y=f(0)+f'(0)x=1+x$. Do đó $e^x\geq1+x$ với mọi $x$, dấu bằng chỉ khi $x=0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tìm các tiệm cận xiên của đồ thị $y=\sqrt{x^2+2x}$.

::hint
**Kiến thức:** $\sqrt{x^2}=|x|$; xét riêng hai phía.

**Các bước:**
1. Với $x\to+\infty$: tính $a=\lim\frac yx$, $b=\lim(y-ax)$.
2. Làm tương tự với $x\to-\infty$.

::solution
Khi $x\to+\infty$: $\dfrac yx=\sqrt{1+\frac2x}\to1$, và
$$y-x=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x}=\frac{2x}{\sqrt{x^2+2x}+x}\to1.$$
Tiệm cận xiên bên phải: $y=x+1$.

Khi $x\to-\infty$: $\sqrt{x^2+2x}=|x|\sqrt{1+\frac2x}=-x\sqrt{1+\frac2x}$, nên $\dfrac yx\to-1$, và
$$y+x=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}-x}=\frac{2x}{\sqrt{x^2+2x}-x}\to\frac{2x}{-2x}=-1.$$
Tiệm cận xiên bên trái: $y=-x-1$.

**Đáp số.** $y=x+1$ khi $x\to+\infty$ và $y=-x-1$ khi $x\to-\infty$.
:::

:::exercise
Chứng minh $\ln x\le x-1$ với mọi $x>0$, và chỉ ra khi nào xảy ra dấu bằng.

::hint
**Kiến thức:** xét hàm hiệu và tìm giá trị lớn nhất của nó.

**Các bước:**
1. Đặt $h(x)=\ln x-x+1$ và tính $h'(x)$.
2. Lập bảng biến thiên trên $(0;+\infty)$.

::solution
Xét $h(x)=\ln x-x+1$ trên $(0;+\infty)$. Ta có $h'(x)=\dfrac1x-1$, dương trên $(0;1)$ và âm trên $(1;+\infty)$. Vậy $h$ đạt giá trị lớn nhất tại $x=1$, với $h(1)=0$.

Do đó $h(x)\le0$, tức $\ln x\le x-1$, với dấu bằng khi và chỉ khi $x=1$. Về hình học, đường thẳng $y=x-1$ là tiếp tuyến của $y=\ln x$ tại $(1;0)$ và nằm phía trên đồ thị, vì $\ln x$ là hàm lõm.

**Đáp số.** Đã chứng minh; dấu bằng khi $x=1$.
:::

:::exercise Vận dụng
Một nhà máy muốn làm lon hình trụ chứa $330$ ml nước ngọt sao cho tốn ít vật liệu nhất, tức là diện tích toàn phần nhỏ nhất. Tìm bán kính đáy, làm tròn đến hàng phần trăm của cm, và tỉ số giữa chiều cao với bán kính.

::hint
**Kiến thức:** cực trị của hàm một biến sau khi khử biến bằng điều kiện thể tích.

**Gợi ý các bước:**
1. $V=\pi r^2h=330$, nên $h=\dfrac{330}{\pi r^2}$.
2. Viết $S=2\pi r^2+2\pi rh$ theo $r$ rồi tìm cực tiểu.

::solution
Với $1$ ml $=1$ cm$^3$, ta có $\pi r^2h=330$, nên $h=\dfrac{330}{\pi r^2}$. Diện tích toàn phần là
$$S(r)=2\pi r^2+2\pi r\cdot\frac{330}{\pi r^2}=2\pi r^2+\frac{660}{r},\qquad r>0.$$

Ta có $S'(r)=4\pi r-\dfrac{660}{r^2}$, bằng $0$ khi $r^3=\dfrac{165}{\pi}$, tức là $r=\sqrt[3]{\dfrac{165}{\pi}}\approx3{,}74$ cm. $S'$ đổi dấu từ âm sang dương tại đó, nên đây là điểm cực tiểu, cũng là giá trị nhỏ nhất trên $(0;+\infty)$.

Khi đó $h=\dfrac{330}{\pi r^2}=\dfrac{2\cdot165}{\pi r^2}=\dfrac{2\pi r^3}{\pi r^2}=2r$.

Vậy bán kính khoảng $3{,}74$ cm và chiều cao bằng hai lần bán kính, tức là lon "vuông vắn", đường kính bằng chiều cao.

**Đáp số.** $r\approx3{,}74$ cm; $h=2r$.
:::

:::exercise Thử thách
Chứng minh đồ thị hàm số $y=\dfrac{x+1}{x^2+1}$ có ba điểm uốn và ba điểm ấy thẳng hàng.

::hint
**Kiến thức:** giải $y''=0$, kiểm tra đổi dấu, rồi chứng minh ba điểm cùng nằm trên một đường thẳng.

**Gợi ý các bước:**
1. Chứng tỏ $y''=\dfrac{2(x-1)(x^2+4x+1)}{(x^2+1)^3}$.
2. Tìm ba nghiệm, tính tung độ, và kiểm tra chúng thoả mãn $y=\dfrac{x+3}{4}$.

::solution
Ta có $y'=\dfrac{(x^2+1)-(x+1)2x}{(x^2+1)^2}=\dfrac{-x^2-2x+1}{(x^2+1)^2}$. Đạo hàm tiếp và rút gọn, ta được
$$y''=\frac{2(x-1)(x^2+4x+1)}{(x^2+1)^3}.$$
$y''=0$ khi $x=1$ hoặc $x=-2\pm\sqrt3$. Ba nghiệm này đơn và phân biệt, nên $y''$ đổi dấu qua mỗi nghiệm; đồ thị có ba điểm uốn.

Ta chứng minh cả ba điểm uốn nằm trên đường $y=\dfrac{x+3}{4}$. Điểm uốn có hoành độ $x$ thoả mãn $x=1$ hoặc $x^2=-4x-1$.

Với $x=1$: $y=\dfrac{2}{2}=1=\dfrac{1+3}{4}$.

Với $x^2=-4x-1$: $x^2+1=-4x$, nên $y=\dfrac{x+1}{-4x}$. Ta cần $\dfrac{x+1}{-4x}=\dfrac{x+3}{4}$, tức là $-(x+1)=x(x+3)$, hay $x^2+4x+1=0$, đúng.

Vậy ba điểm uốn cùng nằm trên đường thẳng $y=\dfrac{x+3}{4}$.

**Đáp số.** Ba điểm uốn nằm trên đường $y=\dfrac{x+3}{4}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Nếu $f'(x_0)=0$ và $f''(x_0)>0$ thì
A. $x_0$ là điểm cực đại.
B. $x_0$ là điểm cực tiểu.
C. $x_0$ là điểm uốn.
D. chưa kết luận được.
::key B
Dấu hiệu cấp hai: $f''>0$ nghĩa là đồ thị cong lên quanh $x_0$, nên đó là đáy.

::mc TH
Tiệm cận xiên của đồ thị $y=\dfrac{x^2+1}{x}$ là
A. $y=x+1$.
B. $y=1$.
C. $y=2x$.
D. $y=x$.
::key D
$y=x+\frac1x$, và $\frac1x\to0$ khi $x\to\pm\infty$.

::mc TH
Hoành độ điểm uốn của đồ thị $y=x^3-3x^2+1$ là
A. $1$.
B. $0$.
C. $2$.
D. $-1$.
::key A
$y''=6x-6$ đổi dấu tại $x=1$.

::mc VD
Giá trị lớn nhất của $f(x)=xe^{-x}$ trên $[0;+\infty)$ là
A. $1$.
B. $e$.
C. $\dfrac1e$.
D. $0$.
::key C
$f'(x)=(1-x)e^{-x}$ đổi dấu từ dương sang âm tại $x=1$, nên giá trị lớn nhất là $f(1)=\frac1e$.

::tf NB TH TH VD
Cho $f(x)=x^4$. Xét tính đúng sai của các mệnh đề sau:
a) $f'(0)=0$.
b) $f''(0)=0$.
c) Dấu hiệu cấp hai không kết luận được về điểm $x=0$.
d) Điểm $(0; 0)$ là điểm uốn của đồ thị.
::key Đ Đ Đ S
a), b) Đúng. c) Đúng: $f''(0)=0$. d) Sai: $f''(x)=12x^2\geq0$ không đổi dấu; thật ra $x=0$ là cực tiểu vì $f^{(4)}(0)=24>0$.

::sa TH
Tìm hệ số góc của tiệm cận xiên của đồ thị $y=\sqrt{4x^2+x}$ khi $x\to+\infty$.
::key 2
$a=\lim_{x\to+\infty}\frac{\sqrt{4x^2+x}}{x}=\sqrt4=2$.

::sa VD
Một bác nông dân có $100$ m lưới để rào một mảnh vườn hình chữ nhật dựa vào bức tường dài, nên chỉ cần rào ba cạnh. Diện tích lớn nhất của mảnh vườn là bao nhiêu m$^2$?
::key 1250
Gọi hai cạnh vuông góc với tường là $x$, cạnh song song là $100-2x$. $S=x(100-2x)$ lớn nhất khi $x=25$, $S=25\cdot50=1250$ m$^2$.
:::
