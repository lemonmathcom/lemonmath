---
title: Gifted maths (in Vietnamese): equations and systems
description: "A Vietnamese-language topic set for gifted students in grades 9, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 9 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Phương trình vô tỉ**

- Luôn đặt điều kiện xác định (ĐKXĐ): biểu thức dưới căn bậc hai không âm, mẫu khác $0$. Căn bậc ba xác định với mọi số thực.
- Các phép biến đổi tương đương cơ bản:
$$\sqrt{A}=B \iff \begin{cases} B\ge 0\\ A=B^2\end{cases};\qquad \sqrt{A}=\sqrt{B}\iff \begin{cases} B\ge 0\\ A=B\end{cases};\qquad \sqrt[3]{A}=B\iff A=B^3.$$
- Bình phương hai vế chỉ là phép biến đổi tương đương khi **hai vế cùng không âm**. Vì thế trước khi bình phương, hãy chuyển vế sao cho mỗi vế là tổng các căn (hoặc biểu thức đã biết không âm). Nếu bình phương khi chưa chắc về dấu thì đó là phép biến đổi hệ quả, bắt buộc phải thử lại.
- **Nhân liên hợp:** với $A\ge 0$, $c>0$ thì $\sqrt{A}-c=\dfrac{A-c^2}{\sqrt{A}+c}$; với $A,B\ge0$ không đồng thời bằng $0$ thì $\sqrt{A}-\sqrt{B}=\dfrac{A-B}{\sqrt{A}+\sqrt{B}}$. Kĩ thuật: nhẩm một nghiệm $x_0$, tách mỗi căn thành $\sqrt{A}-\sqrt{A(x_0)}$ để xuất hiện nhân tử chung $x-x_0$, sau đó **chứng minh biểu thức còn lại vô nghiệm** (thường bằng đánh giá).
- **Đặt ẩn phụ:** một ẩn phụ ($t=\sqrt{f(x)}$, nhớ điều kiện $t\ge 0$); hai ẩn phụ (đưa về phương trình đẳng cấp $\alpha a^2+\beta ab+\gamma b^2=0$ hoặc về hệ phương trình); ẩn phụ không hoàn toàn (coi phương trình là phương trình bậc hai theo ẩn phụ $t$, còn $x$ là tham số, rồi dùng $\Delta$).
- **Đánh giá:** nếu $f(x)\le M$ và $g(x)\ge M$ trên tập xác định thì $f(x)=g(x)\iff f(x)=g(x)=M$.

**2. Phương trình bậc cao**

- Phương trình trùng phương $ax^4+bx^2+c=0$: đặt $t=x^2\ge 0$.
- Phương trình đối xứng (hồi quy) bậc bốn $ax^4+bx^3+cx^2+bx+a=0$ ($a\ne0$): $x=0$ không là nghiệm; chia hai vế cho $x^2$ rồi đặt $t=x+\dfrac1x$, khi đó $x^2+\dfrac1{x^2}=t^2-2$. **Điều kiện của ẩn phụ:** $|t|\ge 2$, vì $t^2-4=\left(x-\dfrac1x\right)^2\ge0$.
- $(x+a)(x+b)(x+c)(x+d)=e$ với $a+b=c+d$: nhóm $(x+a)(x+b)$ và $(x+c)(x+d)$, đặt $y=x^2+(a+b)x$.
- $(x+a)(x+b)(x+c)(x+d)=ex^2$ với $ab=cd$: xét $x=0$ riêng, sau đó chia hai vế cho $x^2$, đặt $t=x+\dfrac{ab}{x}$.
- $(x+a)^4+(x+b)^4=c$: đặt $y=x+\dfrac{a+b}{2}$ để triệt tiêu các số hạng bậc lẻ.

**3. Hệ phương trình**

- **Hệ đối xứng loại 1** (đổi vai trò $x$ và $y$ thì mỗi phương trình không đổi): đặt $S=x+y$, $P=xy$. Khi tìm được $S,P$ thì $x,y$ là hai nghiệm của $t^2-St+P=0$; hệ có nghiệm khi và chỉ khi $S^2\ge 4P$ (vì $S^2-4P=(x-y)^2$).
- **Hệ đối xứng loại 2** (đổi vai trò $x,y$ thì phương trình này biến thành phương trình kia): trừ vế theo vế được $(x-y)\cdot g(x,y)=0$; xét hai trường hợp $x=y$ và $g(x,y)=0$ (khi đó thường cộng vế theo vế để có thêm một phương trình).
- **Hệ đẳng cấp** $\begin{cases} f(x,y)=a\\ g(x,y)=b\end{cases}$ với $f,g$ là các đa thức đẳng cấp cùng bậc, $a,b$ là hằng số khác $0$: hệ tương đương với $\begin{cases} b f(x,y)-a g(x,y)=0\\ g(x,y)=b\end{cases}$. Phương trình thứ nhất là phương trình đẳng cấp: phân tích thành nhân tử, hoặc xét $y=0$ rồi đặt $x=ty$.

**4. Kết luận nghiệm.** Mọi nghiệm tìm được phải đối chiếu điều kiện và thử lại (đặc biệt sau các phép biến đổi hệ quả). Lời giải chỉ đạt điểm tối đa khi kết luận đúng và đủ tập nghiệm.

## Các dạng toán và ví dụ

### Dạng 1: Phương trình vô tỉ — nâng lũy thừa và nhân liên hợp

Phương pháp: đặt ĐKXĐ; chuyển vế để hai vế không âm rồi bình phương; nếu sau khi bình phương phương trình trở nên phức tạp (bậc cao) mà nhẩm được nghiệm đẹp thì dùng nhân liên hợp, sau đó chứng minh thừa số còn lại vô nghiệm.

:::example
Giải phương trình $\sqrt{5x-1}-\sqrt{x+2}=\sqrt{2x-3}$.

**Lời giải.** ĐKXĐ: $5x-1\ge0,\ x+2\ge0,\ 2x-3\ge0$, tức là $x\ge \dfrac32$.

Ta không bình phương ngay vì vế trái có thể âm. Chuyển vế:
$$\sqrt{5x-1}=\sqrt{x+2}+\sqrt{2x-3}.$$
Hai vế đều không âm nên bình phương hai vế ta được phương trình tương đương
$$5x-1=x+2+2x-3+2\sqrt{(x+2)(2x-3)}\iff 2x=2\sqrt{(x+2)(2x-3)}\iff x=\sqrt{2x^2+x-6}.$$
Với $x\ge\dfrac32$ thì $x>0$, hai vế không âm, bình phương tiếp:
$$x^2=2x^2+x-6\iff x^2+x-6=0\iff (x-2)(x+3)=0\iff x=2 \text{ hoặc } x=-3.$$
Đối chiếu điều kiện $x\ge \dfrac32$, loại $x=-3$, nhận $x=2$.

Thử lại: $\sqrt{9}-\sqrt{4}=3-2=1=\sqrt{1}$. Đúng.

Vậy phương trình có nghiệm duy nhất $x=2$.
:::

:::example
Giải phương trình $\sqrt{x+2}+\sqrt{3x-2}=x^2$.

**Lời giải.** ĐKXĐ: $x\ge\dfrac23$.

Nhẩm thấy $x=2$ thỏa mãn ($2+2=4$). Ta biến đổi phương trình thành
$$\left(\sqrt{x+2}-2\right)+\left(\sqrt{3x-2}-2\right)=x^2-4.$$
Vì $\sqrt{x+2}+2>0$ và $\sqrt{3x-2}+2>0$ nên nhân liên hợp được
$$\frac{x-2}{\sqrt{x+2}+2}+\frac{3(x-2)}{\sqrt{3x-2}+2}=(x-2)(x+2)$$
$$\iff (x-2)\left[\frac{1}{\sqrt{x+2}+2}+\frac{3}{\sqrt{3x-2}+2}-(x+2)\right]=0.$$
Ta chứng minh biểu thức trong ngoặc vuông luôn âm khi $x\ge\dfrac23$. Thật vậy, $\sqrt{x+2}+2>2$ nên $\dfrac{1}{\sqrt{x+2}+2}<\dfrac12$; $\sqrt{3x-2}+2\ge 2$ nên $\dfrac{3}{\sqrt{3x-2}+2}\le\dfrac32$. Do đó tổng hai phân thức nhỏ hơn $2$, trong khi $x+2\ge \dfrac83>2$. Vậy biểu thức trong ngoặc vuông âm, khác $0$.

Suy ra $x-2=0\iff x=2$ (thỏa mãn ĐKXĐ). Thử lại: $\sqrt4+\sqrt4=4=2^2$. Đúng.

Vậy phương trình có nghiệm duy nhất $x=2$.
:::

### Dạng 2: Phương trình vô tỉ — đặt ẩn phụ

Phương pháp: tìm mối liên hệ giữa các biểu thức trong phương trình. Với dạng $\alpha A+\beta B=\gamma\sqrt{AB}$ (trong đó $A,B$ là các nhân tử của biểu thức dưới căn) ta đặt $a=\sqrt{A},\ b=\sqrt{B}$ để được phương trình đẳng cấp bậc hai theo $a,b$.

:::example
Giải phương trình $x^2+8=3\sqrt{x^3+8}$.

**Lời giải.** Ta có $x^3+8=(x+2)(x^2-2x+4)$ và $x^2-2x+4=(x-1)^2+3>0$, nên ĐKXĐ là $x+2\ge0\iff x\ge -2$.

Đặt $a=\sqrt{x+2}\ge0$, $b=\sqrt{x^2-2x+4}>0$. Khi đó $\sqrt{x^3+8}=ab$ và
$$b^2+2a^2=x^2-2x+4+2x+4=x^2+8.$$
Phương trình trở thành
$$b^2+2a^2=3ab\iff b^2-3ab+2a^2=0\iff (b-a)(b-2a)=0.$$

- Nếu $b=a$: vì $a,b\ge0$ nên $b=a\iff b^2=a^2\iff x^2-2x+4=x+2\iff x^2-3x+2=0\iff x=1$ hoặc $x=2$.
- Nếu $b=2a$: tương tự $\iff x^2-2x+4=4(x+2)\iff x^2-6x-4=0\iff x=3\pm\sqrt{13}$.

Các giá trị trên đều thỏa mãn $x\ge-2$ (vì $3-\sqrt{13}>3-4=-1$). Mọi phép biến đổi đều tương đương, ta vẫn thử lại: với $x=1$: $9=3\cdot3$; với $x=2$: $12=3\cdot4$; với $x=3\pm\sqrt{13}$ thì $x^2=6x+4$, vế trái bằng $6x+12=6(x+2)$, vế phải bằng $3ab=3a\cdot2a=6a^2=6(x+2)$. Đúng.

Vậy tập nghiệm là $\left\{1;\ 2;\ 3-\sqrt{13};\ 3+\sqrt{13}\right\}$.
:::

### Dạng 3: Phương trình bậc cao

Phương pháp: nhận dạng cấu trúc (đối xứng, tích bốn thừa số ghép cặp, tổng lũy thừa bậc bốn) để đặt ẩn phụ hạ bậc. Ghi rõ điều kiện của ẩn phụ.

:::example
Giải phương trình $2x^4-7x^3+9x^2-7x+2=0$.

**Lời giải.** Đây là phương trình đối xứng bậc bốn. Vì $x=0$ không là nghiệm (vế trái bằng $2$), chia hai vế cho $x^2$:
$$2\left(x^2+\frac1{x^2}\right)-7\left(x+\frac1x\right)+9=0.$$
Đặt $t=x+\dfrac1x$, điều kiện $|t|\ge2$ (vì $t^2-4=\left(x-\dfrac1x\right)^2\ge0$). Khi đó $x^2+\dfrac1{x^2}=t^2-2$ và phương trình trở thành
$$2(t^2-2)-7t+9=0\iff 2t^2-7t+5=0\iff (t-1)(2t-5)=0\iff t=1 \text{ hoặc } t=\frac52.$$
Giá trị $t=1$ không thỏa mãn $|t|\ge2$, loại. Với $t=\dfrac52$: $x+\dfrac1x=\dfrac52\iff 2x^2-5x+2=0\iff x=2$ hoặc $x=\dfrac12$.

Thử lại: $x=2$: $32-56+36-14+2=0$; $x=\dfrac12$: $\dfrac18-\dfrac78+\dfrac94-\dfrac72+2=0$. Đúng.

Vậy tập nghiệm là $\left\{\dfrac12;\ 2\right\}$.
:::

:::example
Giải phương trình $(x+1)(x+2)(x+3)(x+6)=3x^2$.

**Lời giải.** Nhóm thừa số sao cho tích các hằng số bằng nhau: $1\cdot6=2\cdot3=6$.
$$(x+1)(x+6)=x^2+7x+6,\qquad (x+2)(x+3)=x^2+5x+6.$$
Với $x=0$: vế trái bằng $36\ne0$, nên $x=0$ không là nghiệm. Chia hai vế cho $x^2$:
$$\left(x+\frac6x+7\right)\left(x+\frac6x+5\right)=3.$$
Đặt $t=x+\dfrac6x$, ta được $(t+7)(t+5)=3\iff t^2+12t+32=0\iff (t+4)(t+8)=0$.

- $t=-4$: $x^2+4x+6=0$ có $\Delta'=4-6<0$, vô nghiệm.
- $t=-8$: $x^2+8x+6=0\iff x=-4\pm\sqrt{10}$.

Thử lại: với $x^2+8x+6=0$ thì $x^2+7x+6=-x$ và $x^2+5x+6=-3x$, nên vế trái bằng $(-x)(-3x)=3x^2$. Đúng.

Vậy tập nghiệm là $\left\{-4-\sqrt{10};\ -4+\sqrt{10}\right\}$.
:::

### Dạng 4: Hệ đối xứng loại 1 và loại 2

Phương pháp: loại 1 — đặt $S=x+y$, $P=xy$, giải hệ theo $S,P$, kiểm tra $S^2\ge4P$. Loại 2 — trừ vế theo vế để có nhân tử $x-y$, xét từng trường hợp; khi cần, cộng vế theo vế để có thêm phương trình.

:::example
Giải hệ phương trình $\begin{cases} x^2+xy+y^2=13\\ x+y+xy=7.\end{cases}$

**Lời giải.** Đặt $S=x+y$, $P=xy$. Vì $x^2+xy+y^2=S^2-P$, hệ trở thành
$$\begin{cases} S^2-P=13\\ S+P=7\end{cases}\Rightarrow S^2+S-20=0\iff (S-4)(S+5)=0.$$

- $S=4$, $P=3$: $S^2-4P=4\ge0$, nên $x,y$ là hai nghiệm của $t^2-4t+3=0$, tức là $t=1$ hoặc $t=3$. Ta được $(x;y)=(1;3)$ hoặc $(3;1)$.
- $S=-5$, $P=12$: $S^2-4P=25-48<0$, không tồn tại $x,y$ thực.

Thử lại $(1;3)$: $1+3+9=13$, $1+3+3=7$. Đúng (tương tự cho $(3;1)$).

Vậy hệ có hai nghiệm $(x;y)\in\{(1;3),\ (3;1)\}$.
:::

:::example
Giải hệ phương trình $\begin{cases} x^3=2x+y\\ y^3=2y+x.\end{cases}$

**Lời giải.** Hệ đã cho tương đương với hệ gồm hiệu và tổng của hai phương trình (vì từ tổng và hiệu ta khôi phục lại được từng phương trình):
$$\begin{cases} x^3-y^3=x-y\\ x^3+y^3=3(x+y)\end{cases}\iff\begin{cases} (x-y)(x^2+xy+y^2-1)=0\\ (x+y)(x^2-xy+y^2-3)=0.\end{cases}$$

*Trường hợp 1:* $x=y$. Phương trình thứ nhất của hệ ban đầu thành $x^3=3x\iff x(x^2-3)=0\iff x\in\{0;\sqrt3;-\sqrt3\}$. Ta được ba nghiệm $(0;0)$, $(\sqrt3;\sqrt3)$, $(-\sqrt3;-\sqrt3)$.

*Trường hợp 2:* $x\ne y$, khi đó $x^2+xy+y^2=1$.

- Nếu $x+y=0$ thì $y=-x$, thay vào: $x^2-x^2+x^2=1\iff x=\pm1$. Ta được $(1;-1)$ và $(-1;1)$ (thỏa mãn $x\ne y$).
- Nếu $x+y\ne0$ thì $x^2-xy+y^2=3$. Kết hợp với $x^2+xy+y^2=1$ suy ra $xy=-1$ và $x^2+y^2=2$, do đó $(x+y)^2=x^2+y^2+2xy=0$, tức $x+y=0$, mâu thuẫn.

Thử lại $(1;-1)$: $1=2-1$ và $-1=-2+1$. Đúng. Thử lại $(\sqrt3;\sqrt3)$: $3\sqrt3=2\sqrt3+\sqrt3$. Đúng. Các nghiệm còn lại kiểm tra tương tự.

Vậy hệ có năm nghiệm: $(0;0)$, $(\sqrt3;\sqrt3)$, $(-\sqrt3;-\sqrt3)$, $(1;-1)$, $(-1;1)$.
:::

### Dạng 5: Hệ đẳng cấp

Phương pháp: khử hằng số để được một phương trình đẳng cấp, phân tích thành nhân tử (hoặc đặt $x=ty$ sau khi xét $y=0$), rút $x$ theo $y$ thay vào phương trình còn lại.

:::example
Giải hệ phương trình $\begin{cases} x^2+2xy-y^2=7\\ x^2-xy+2y^2=4.\end{cases}$

**Lời giải.** Nhân phương trình thứ nhất với $4$, phương trình thứ hai với $7$ rồi trừ vế theo vế. Hệ đã cho tương đương với
$$\begin{cases} 4(x^2+2xy-y^2)-7(x^2-xy+2y^2)=0\\ x^2-xy+2y^2=4\end{cases}$$
(từ hệ mới suy ra $x^2+2xy-y^2=\frac74\cdot4=7$, nên hai hệ tương đương). Phương trình thứ nhất:
$$-3x^2+15xy-18y^2=0\iff x^2-5xy+6y^2=0\iff (x-2y)(x-3y)=0.$$

- $x=2y$: $4y^2-2y^2+2y^2=4\iff y^2=1\iff y=\pm1$. Ta được $(2;1)$, $(-2;-1)$.
- $x=3y$: $9y^2-3y^2+2y^2=4\iff y^2=\dfrac12\iff y=\pm\dfrac{\sqrt2}{2}$. Ta được $\left(\dfrac{3\sqrt2}{2};\dfrac{\sqrt2}{2}\right)$, $\left(-\dfrac{3\sqrt2}{2};-\dfrac{\sqrt2}{2}\right)$.

Thử lại phương trình thứ nhất: với $x=2y$ thì $4y^2+4y^2-y^2=7y^2=7$; với $x=3y$ thì $9y^2+6y^2-y^2=14y^2=7$. Đúng.

Vậy hệ có bốn nghiệm: $(2;1)$, $(-2;-1)$, $\left(\dfrac{3\sqrt2}{2};\dfrac{\sqrt2}{2}\right)$, $\left(-\dfrac{3\sqrt2}{2};-\dfrac{\sqrt2}{2}\right)$.
:::

## Sai lầm thường gặp

:::warning
- Bình phương hai vế khi một vế có thể âm (ví dụ bình phương ngay $\sqrt{5x-1}-\sqrt{x+2}=\sqrt{2x-3}$), rồi không thử lại nên nhận cả nghiệm ngoại lai. Quy tắc: hoặc chỉ bình phương khi hai vế không âm, hoặc thử lại mọi nghiệm.
- Quên điều kiện của ẩn phụ: $t=\sqrt{f(x)}$ thì $t\ge0$; $t=x+\frac1x$ thì $|t|\ge2$; hệ đối xứng loại 1 thì $S^2\ge4P$. Thiếu điều kiện dẫn đến kết luận sai số nghiệm hoặc viết ra những "nghiệm" không tồn tại.
- Chia hai vế cho $x$, $x^2$ hoặc $y$ mà không xét trường hợp biểu thức đó bằng $0$, có thể làm mất nghiệm.
- Khi nhân liên hợp, chỉ viết "biểu thức trong ngoặc vô nghiệm" mà không chứng minh; hoặc nhân liên hợp với một mẫu có thể bằng $0$.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Giải phương trình $\sqrt{3x+7}-\sqrt{x+1}=2$.

::solution
ĐKXĐ: $x\ge-1$. Phương trình tương đương $\sqrt{3x+7}=2+\sqrt{x+1}$, hai vế không âm, bình phương:
$$3x+7=4+x+1+4\sqrt{x+1}\iff 2(x+1)=4\sqrt{x+1}\iff x+1=2\sqrt{x+1}.$$
Đặt $u=\sqrt{x+1}\ge0$: $u^2=2u\iff u=0$ hoặc $u=2$, tức $x=-1$ hoặc $x=3$.
Thử lại: $x=-1$: $\sqrt4-0=2$; $x=3$: $\sqrt{16}-\sqrt4=2$. Đúng.
Tập nghiệm: $\{-1;\ 3\}$.
:::

:::exercise
Giải phương trình $4x^4-37x^2+9=0$.

::solution
Đặt $t=x^2\ge0$: $4t^2-37t+9=0$ có $\Delta=37^2-4\cdot4\cdot9=1225=35^2$, nên $t=\dfrac{37+35}{8}=9$ hoặc $t=\dfrac{37-35}{8}=\dfrac14$, cả hai đều không âm.
$x^2=9\iff x=\pm3$; $x^2=\dfrac14\iff x=\pm\dfrac12$.
Tập nghiệm: $\left\{-3;\ -\dfrac12;\ \dfrac12;\ 3\right\}$.
:::

:::exercise
Giải phương trình $(x^2-3x)^2-2(x^2-3x)-8=0$.

::solution
Đặt $t=x^2-3x$: $t^2-2t-8=0\iff (t-4)(t+2)=0$.
- $t=4$: $x^2-3x-4=0\iff x=-1$ hoặc $x=4$.
- $t=-2$: $x^2-3x+2=0\iff x=1$ hoặc $x=2$.

Tập nghiệm: $\{-1;\ 1;\ 2;\ 4\}$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x+y=7\\ x^3+y^3=133.\end{cases}$

::solution
Đặt $S=x+y=7$, $P=xy$. Ta có $x^3+y^3=S^3-3SP=343-21P=133\iff P=10$. Khi đó $S^2-4P=9\ge0$, $x,y$ là nghiệm của $t^2-7t+10=0\iff t\in\{2;5\}$.
Thử lại: $2+5=7$, $8+125=133$.
Hệ có nghiệm $(2;5)$ và $(5;2)$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x^2+2=3y\\ y^2+2=3x.\end{cases}$

::solution
Từ $3y=x^2+2>0$ suy ra $y>0$; tương tự $x>0$. Trừ vế theo vế:
$$x^2-y^2=3y-3x\iff (x-y)(x+y+3)=0.$$
Vì $x,y>0$ nên $x+y+3>0$, do đó $x=y$. Thay vào: $x^2-3x+2=0\iff x=1$ hoặc $x=2$.
Thử lại: $(1;1)$: $3=3$; $(2;2)$: $6=6$.
Hệ có nghiệm $(1;1)$ và $(2;2)$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Giải phương trình $\sqrt{x+1}+\sqrt{2x+3}=x^2-4$.

::solution
ĐKXĐ: $x\ge-1$. Khi đó $\sqrt{2x+3}\ge1$ nên vế trái dương, suy ra $x^2-4>0$; kết hợp $x\ge-1$ được $x>2$.
Nhẩm nghiệm $x=3$. Viết lại:
$$\left(\sqrt{x+1}-2\right)+\left(\sqrt{2x+3}-3\right)=x^2-9$$
$$\iff (x-3)\left[\frac{1}{\sqrt{x+1}+2}+\frac{2}{\sqrt{2x+3}+3}-(x+3)\right]=0.$$
Với $x>2$: $\dfrac{1}{\sqrt{x+1}+2}<\dfrac12$, $\dfrac{2}{\sqrt{2x+3}+3}<\dfrac23$, còn $x+3>5$, nên biểu thức trong ngoặc vuông âm. Do đó $x=3$.
Thử lại: $\sqrt4+\sqrt9=5=9-4$. Đúng.
Phương trình có nghiệm duy nhất $x=3$.
:::

:::exercise
Giải phương trình $\sqrt[3]{x+6}+\sqrt{3-x}=3$.

::solution
ĐKXĐ: $x\le3$. Đặt $a=\sqrt[3]{x+6}$, $b=\sqrt{3-x}\ge0$. Ta có hệ
$$\begin{cases} a+b=3\\ a^3+b^2=9.\end{cases}$$
Thay $a=3-b$: $(3-b)^3+b^2=9\iff b^3-10b^2+27b-18=0\iff (b-1)(b-3)(b-6)=0$.
- $b=1$: $3-x=1\iff x=2$.
- $b=3$: $3-x=9\iff x=-6$.
- $b=6$: $3-x=36\iff x=-33$.

Thử lại: $x=2$: $\sqrt[3]8+\sqrt1=3$; $x=-6$: $0+\sqrt9=3$; $x=-33$: $\sqrt[3]{-27}+\sqrt{36}=-3+6=3$. Đúng.
Tập nghiệm: $\{-33;\ -6;\ 2\}$.
:::

:::exercise
Giải phương trình $(x+3)^4+(x+5)^4=82$.

::solution
Đặt $y=x+4$, phương trình thành $(y-1)^4+(y+1)^4=82$. Khai triển: $(y-1)^4+(y+1)^4=2y^4+12y^2+2$. Do đó
$$2y^4+12y^2+2=82\iff y^4+6y^2-40=0\iff (y^2-4)(y^2+10)=0\iff y=\pm2.$$
Suy ra $x=-2$ hoặc $x=-6$. Thử lại: $x=-2$: $1^4+3^4=82$; $x=-6$: $(-3)^4+(-1)^4=82$. Đúng.
Tập nghiệm: $\{-6;\ -2\}$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x^2+3xy=10\\ xy+y^2=3.\end{cases}$

::solution
Lấy $3$ lần phương trình thứ nhất trừ $10$ lần phương trình thứ hai, hệ tương đương với
$$\begin{cases} 3x^2-xy-10y^2=0\\ xy+y^2=3\end{cases}\iff\begin{cases} (x-2y)(3x+5y)=0\\ xy+y^2=3.\end{cases}$$
- $x=2y$: $3y^2=3\iff y=\pm1$, được $(2;1)$, $(-2;-1)$.
- $x=-\dfrac{5y}{3}$: $-\dfrac{5y^2}{3}+y^2=-\dfrac{2y^2}{3}=3$, vô nghiệm.

Thử lại $(2;1)$: $4+6=10$, $2+1=3$. Đúng; $(-2;-1)$ tương tự.
Hệ có nghiệm $(2;1)$ và $(-2;-1)$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x+y+\dfrac1x+\dfrac1y=1\\[2mm] x^2+y^2+\dfrac1{x^2}+\dfrac1{y^2}=9.\end{cases}$

::solution
ĐKXĐ: $x\ne0$, $y\ne0$. Đặt $u=x+\dfrac1x$, $v=y+\dfrac1y$ với $|u|\ge2$, $|v|\ge2$. Vì $x^2+\dfrac1{x^2}=u^2-2$, hệ trở thành
$$\begin{cases} u+v=1\\ u^2+v^2=13\end{cases}\Rightarrow uv=\frac{(u+v)^2-(u^2+v^2)}{2}=-6.$$
Vậy $u,v$ là nghiệm của $t^2-t-6=0$, tức $\{u;v\}=\{3;-2\}$; cả hai giá trị đều thỏa $|t|\ge2$.
- $u=3,\ v=-2$: $x^2-3x+1=0\iff x=\dfrac{3\pm\sqrt5}{2}$; $y^2+2y+1=0\iff y=-1$.
- $u=-2,\ v=3$: đổi vai trò, $x=-1$, $y=\dfrac{3\pm\sqrt5}{2}$.

Thử lại: khi $x+\frac1x=3$, $y+\frac1y=-2$ thì tổng bằng $1$; $x^2+\frac1{x^2}=7$, $y^2+\frac1{y^2}=2$, tổng bằng $9$. Đúng.
Hệ có bốn nghiệm: $\left(\dfrac{3+\sqrt5}{2};-1\right)$, $\left(\dfrac{3-\sqrt5}{2};-1\right)$, $\left(-1;\dfrac{3+\sqrt5}{2}\right)$, $\left(-1;\dfrac{3-\sqrt5}{2}\right)$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Giải phương trình $x^2+2x+4=(x+3)\sqrt{x^2+2}$.

::solution
Phương trình xác định với mọi $x$. Đặt $t=\sqrt{x^2+2}>0$, thì $x^2=t^2-2$ và phương trình thành
$$t^2+2x+2=(x+3)t\iff t^2-(x+3)t+2x+2=0.$$
Coi đây là phương trình bậc hai ẩn $t$: $\Delta=(x+3)^2-4(2x+2)=(x-1)^2$, nên $t=\dfrac{(x+3)\pm(x-1)}{2}$, tức $t=2$ hoặc $t=x+1$. (Có thể kiểm tra trực tiếp: $(t-2)(t-x-1)=t^2-(x+3)t+2x+2$.)
- $t=2$: $x^2+2=4\iff x=\pm\sqrt2$.
- $t=x+1$: cần $x+1\ge0$ và $x^2+2=x^2+2x+1\iff x=\dfrac12$ (thỏa $x\ge-1$).

Thử lại: $x=\frac12$: vế trái $\frac14+1+4=\frac{21}{4}$, vế phải $\frac72\cdot\frac32=\frac{21}{4}$. $x=\pm\sqrt2$: vế trái $6\pm2\sqrt2$, vế phải $(3\pm\sqrt2)\cdot2=6\pm2\sqrt2$. Đúng.
Tập nghiệm: $\left\{-\sqrt2;\ \dfrac12;\ \sqrt2\right\}$.
:::

:::exercise
Giải phương trình $\sqrt{2x-1}+\sqrt{9-2x}=4x^2-20x+29$.

::solution
ĐKXĐ: $\dfrac12\le x\le\dfrac92$. Theo bất đẳng thức Bu-nhi-a-cốp-xki:
$$\left(\sqrt{2x-1}+\sqrt{9-2x}\right)^2\le(1^2+1^2)\big[(2x-1)+(9-2x)\big]=16,$$
nên vế trái $\le4$, dấu bằng khi $2x-1=9-2x\iff x=\dfrac52$. Mặt khác vế phải $=(2x-5)^2+4\ge4$, dấu bằng khi $x=\dfrac52$.
Do đó phương trình tương đương với việc hai vế cùng bằng $4$, tức $x=\dfrac52$ (thỏa ĐKXĐ). Thử lại: $\sqrt4+\sqrt4=4$ và $25-50+29=4$.
Phương trình có nghiệm duy nhất $x=\dfrac52$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x^3-y^3=7(x-y)\\ x^2+y^2=x+y+2.\end{cases}$

::solution
Phương trình thứ nhất $\iff (x-y)(x^2+xy+y^2-7)=0$.
*Trường hợp $x=y$:* phương trình thứ hai thành $2x^2=2x+2\iff x^2-x-1=0\iff x=\dfrac{1\pm\sqrt5}{2}$. Được hai nghiệm $\left(\dfrac{1+\sqrt5}{2};\dfrac{1+\sqrt5}{2}\right)$, $\left(\dfrac{1-\sqrt5}{2};\dfrac{1-\sqrt5}{2}\right)$.
*Trường hợp $x^2+xy+y^2=7$:* đặt $S=x+y$, $P=xy$, ta có hệ
$$\begin{cases} S^2-P=7\\ S^2-2P=S+2\end{cases}\Rightarrow P=S^2-7,\ \ S^2-2(S^2-7)=S+2\iff S^2+S-12=0.$$
Suy ra $S=3,\ P=2$ (thỏa $S^2\ge4P$), cho $\{x;y\}=\{1;2\}$; hoặc $S=-4,\ P=9$ (loại vì $S^2-4P=-20<0$).
Thử lại $(1;2)$: $1-8=-7=7\cdot(1-2)$, $1+4=5=1+2+2$. Đúng; $(2;1)$ tương tự. Với $x=y$ phương trình thứ nhất luôn đúng, phương trình thứ hai đúng theo cách tìm.
Hệ có bốn nghiệm: $\left(\dfrac{1+\sqrt5}{2};\dfrac{1+\sqrt5}{2}\right)$, $\left(\dfrac{1-\sqrt5}{2};\dfrac{1-\sqrt5}{2}\right)$, $(1;2)$, $(2;1)$.
:::

:::exercise
Giải hệ phương trình $\begin{cases} x^3+2y^3=x+2y\\ x^2+2y^2=3.\end{cases}$

::solution
Từ phương trình thứ hai, $x^2+2y^2=3$. Thay số $3$ bởi $x^2+2y^2$ để "đồng bậc" phương trình thứ nhất: hệ tương đương với
$$\begin{cases} 3(x^3+2y^3)=(x+2y)(x^2+2y^2)\\ x^2+2y^2=3.\end{cases}$$
Khai triển phương trình thứ nhất: $3x^3+6y^3=x^3+2x^2y+2xy^2+4y^3\iff 2(x^3-x^2y-xy^2+y^3)=0$. Mà
$$x^3-x^2y-xy^2+y^3=x^2(x-y)-y^2(x-y)=(x-y)^2(x+y).$$
- $x=y$: $3x^2=3\iff x=\pm1$, được $(1;1)$, $(-1;-1)$.
- $x=-y$: $3x^2=3\iff x=\pm1$, được $(1;-1)$, $(-1;1)$.

Thử lại $(1;-1)$: $1-2=-1=1-2$ và $1+2=3$. Đúng; các nghiệm khác tương tự.
Hệ có bốn nghiệm: $(1;1)$, $(-1;-1)$, $(1;-1)$, $(-1;1)$.
:::

:::exercise
Giải phương trình $x^2+2x-3=\sqrt{x+5}$.

::solution
ĐKXĐ: $x\ge-5$. Đặt $u=x+1$, phương trình thành $u^2-4=\sqrt{u+4}$. Đặt tiếp $v=\sqrt{u+4}\ge0$, ta được hệ đối xứng loại 2:
$$\begin{cases} u^2=v+4\\ v^2=u+4\\ v\ge0.\end{cases}$$
(Ngược lại, mỗi nghiệm của hệ này cho $v=\sqrt{u+4}$ và $u^2-4=v$, tức là một nghiệm của phương trình.) Trừ vế theo vế: $u^2-v^2=v-u\iff (u-v)(u+v+1)=0$.
- $v=u$ (cần $u\ge0$): $u^2-u-4=0\iff u=\dfrac{1\pm\sqrt{17}}{2}$; chọn $u=\dfrac{1+\sqrt{17}}{2}\ge0$, suy ra $x=u-1=\dfrac{\sqrt{17}-1}{2}$.
- $v=-u-1$ (cần $-u-1\ge0\iff u\le-1$): $u^2=-u-1+4\iff u^2+u-3=0\iff u=\dfrac{-1\pm\sqrt{13}}{2}$; chỉ $u=\dfrac{-1-\sqrt{13}}{2}\le-1$ thỏa mãn, suy ra $x=\dfrac{-3-\sqrt{13}}{2}$. Khi đó $v=-u-1=\dfrac{\sqrt{13}-1}{2}\ge0$ và $v^2=u^2+2u+1=(3-u)+2u+1=u+4$, đúng.

Cả hai giá trị đều thỏa $x\ge-5$ (vì $\frac{-3-\sqrt{13}}{2}>\frac{-3-4}{2}>-5$).
Kiểm tra cách khác: bình phương phương trình $u^2-4=\sqrt{u+4}$ (với $u^2\ge4$) được $u^4-8u^2-u+12=0\iff (u^2-u-4)(u^2+u-3)=0$, bốn nghiệm của nó chỉ có hai nghiệm trên thỏa $u^2-4\ge0$ và đúng vào phương trình.
Tập nghiệm: $\left\{\dfrac{-3-\sqrt{13}}{2};\ \dfrac{\sqrt{17}-1}{2}\right\}$.
:::

</div>
