---
title: AP Calculus AB, Unit 1: phiếu luyện
description: "Phiếu luyện AP Calculus AB Unit 1, giới hạn và liên tục: 20 câu trắc nghiệm chấm ngay, 4 câu tự luận 9 điểm có lời giải."
minutes: 100
type: pack
textlang: en
---

Unit 1 là chỗ để tập nói chính xác: giới hạn bằng bao nhiêu, vì sao hàm liên tục hay gián đoạn. Bạn làm phần không máy tính trước, vì đó là phần dễ mất điểm do vội.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Limits from graphs, tables and algebra, one-sided limits, the squeeze theorem, types of discontinuity, infinite limits and vertical asymptotes, limits at infinity and horizontal asymptotes, the Intermediate Value Theorem, and continuity of piecewise functions.

## Part A: no calculator

:::quiz test
::mc TH
$$\lim_{x\to 3}\frac{x^2-x-6}{x^2-9}=$$
A. $0$
B. $1$
C. $\dfrac{5}{6}$
D. nonexistent
::key C
$\dfrac{(x-3)(x+2)}{(x-3)(x+3)}=\dfrac{x+2}{x+3}\to\dfrac{5}{6}$. The form $0/0$ means "simplify first", not "the limit does not exist" (D); $1$ (B) is the ratio of leading coefficients, which is the limit as $x\to\infty$.

::mc TH
The table gives selected values of a function $f$. Also, $f(2)=8$.

| $x$ | 1.9 | 1.99 | 1.999 | 2.001 | 2.01 | 2.1 |
|---|---|---|---|---|---|---|
| $f(x)$ | 4.510 | 4.950 | 4.995 | 5.005 | 5.050 | 5.510 |

Assuming the pattern in the table continues, which of the following is the best estimate of $\lim_{x\to 2} f(x)$?
A. $5$
B. $8$
C. $6.5$
D. The limit does not exist because $f(2)$ does not match the table.
::key A
The values approach 5 from both sides. The limit does not depend on the value $f(2)=8$, so B and D are wrong.

::mc TH
The function $f$ is defined by
$$f(x)=\begin{cases} x^2+1, & x<1\\ 4, & x=1\\ 5-2x, & x>1.\end{cases}$$
Which of the following statements is true?
A. $\lim_{x\to 1} f(x)=2$
B. $\lim_{x\to 1} f(x)=4$
C. $\lim_{x\to 1^+} f(x)=3$, and $f$ is continuous from the right at $x=1$.
D. $\lim_{x\to 1^-} f(x)=2$, and $\lim_{x\to 1} f(x)$ does not exist.
::key D
$\lim_{x\to1^-}f(x)=1^2+1=2$ and $\lim_{x\to1^+}f(x)=5-2=3$. The one-sided limits differ, so the limit does not exist. C fails because $f(1)=4\ne 3$.

::mc VD
$$\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}=$$
A. $0$
B. $\dfrac{1}{6}$
C. $\dfrac{1}{3}$
D. nonexistent
::key B
Multiply by the conjugate: $\dfrac{x}{x(\sqrt{x+9}+3)}=\dfrac{1}{\sqrt{x+9}+3}\to\dfrac{1}{6}$. Answer C comes from using $3$ instead of $3+3$ in the denominator.

::mc VD
A function $f$ satisfies $4x-9\le f(x)\le x^2-4x+7$ for all real numbers $x$. What is $\lim_{x\to 4} f(x)$?
A. $4$
B. $14$
C. $7$
D. It cannot be determined without a formula for $f$.
::key C
Both bounds equal 7 at $x=4$ (and $x^2-4x+7-(4x-9)=(x-4)^2\ge 0$, so the bounds are valid). By the squeeze theorem, the limit is 7.

::mc VD
$$\lim_{x\to 0}\frac{\sin(3x)}{x^2+4x}=$$
A. $\dfrac{3}{4}$
B. $3$
C. $\dfrac{1}{4}$
D. $0$
::key A
$\dfrac{\sin 3x}{x(x+4)}=\dfrac{\sin 3x}{x}\cdot\dfrac{1}{x+4}\to 3\cdot\dfrac{1}{4}$. C forgets that $\frac{\sin 3x}{x}\to 3$, not 1.

::mc VD
Let $f(x)=\dfrac{x^2-4}{x^2-x-2}$. Which of the following describes the discontinuities of $f$?
A. Vertical asymptotes at $x=2$ and $x=-1$
B. A removable discontinuity at $x=2$ and a vertical asymptote at $x=-1$
C. Removable discontinuities at $x=2$ and $x=-1$
D. A vertical asymptote at $x=2$ and a removable discontinuity at $x=-1$
::key B
$f(x)=\dfrac{(x-2)(x+2)}{(x-2)(x+1)}$. The factor $x-2$ cancels, so $\lim_{x\to2}f(x)=\frac43$ exists (removable); at $x=-1$ the denominator still goes to 0 while the numerator goes to 1, giving a vertical asymptote.

::mc TH
$$\lim_{x\to\infty}\frac{3x^2-5x}{7-6x^2}=$$
A. $\dfrac{1}{2}$
B. $\dfrac{3}{7}$
C. $0$
D. $-\dfrac{1}{2}$
::key D
Divide by $x^2$: $\dfrac{3-5/x}{7/x^2-6}\to\dfrac{3}{-6}=-\dfrac12$. A drops the sign; B uses the first-written coefficients instead of the leading ones.

::mc VD
Which of the following gives all horizontal asymptotes of the graph of $y=\dfrac{\sqrt{4x^2+1}}{x-3}$?
A. $y=2$ and $y=-2$
B. $y=2$ only
C. $y=4$ and $y=-4$
D. $y=2$ and $x=3$
::key A
For large $|x|$, $\sqrt{4x^2+1}\approx 2|x|$. As $x\to\infty$, $\frac{2x}{x}\to2$; as $x\to-\infty$, $\frac{2|x|}{x}=\frac{-2x}{x}\to-2$. $x=3$ is a vertical asymptote, not a horizontal one.

::mc VD
Let $f(x)=\begin{cases} kx+3, & x\le 2\\ x^2-k, & x>2,\end{cases}$ where $k$ is a constant. For what value of $k$ is $f$ continuous at $x=2$?
A. $1$
B. $\dfrac{1}{2}$
C. $\dfrac{1}{3}$
D. $\dfrac{7}{3}$
::key C
Need $2k+3=2^2-k$, so $3k=1$ and $k=\frac13$. A comes from writing $4+k$ on the right.

::mc TH
$$\lim_{x\to 2^-}\frac{x+1}{x^2-4}=$$
A. $\dfrac{3}{4}$
B. $-\infty$
C. $\infty$
D. $0$
::key B
As $x\to2^-$, the numerator $\to3>0$ and $x^2-4\to0$ through negative values, so the quotient $\to-\infty$.

::mc VD
The function $f$ is continuous on the closed interval $[1,5]$. Selected values of $f$ are given in the table.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $f(x)$ | 2 | $-1$ | 3 | 0.5 | 4 |

What is the least number of solutions that the equation $f(x)=1$ must have on the interval $[1,5]$?
A. $1$
B. $2$
C. $3$
D. $4$
::key D
Look at $f(x)-1$: $1,\,-2,\,2,\,-0.5,\,3$. It changes sign on $[1,2]$, $[2,3]$, $[3,4]$ and $[4,5]$, so by the IVT there are at least 4 solutions. B counts zeros of $f$ instead of solutions of $f(x)=1$.

::mc VD
Let $g(x)=\dfrac{x^2-3x}{|x-3|}$ for $x\ne 3$. Which of the following best describes the behavior of $g$ at $x=3$?
A. $g$ has a removable discontinuity at $x=3$.
B. $g$ has a jump discontinuity at $x=3$.
C. $g$ has an infinite discontinuity (vertical asymptote) at $x=3$.
D. $g$ is continuous at $x=3$.
::key B
$g(x)=\dfrac{x(x-3)}{|x-3|}$, which is $-x$ for $x<3$ and $x$ for $x>3$. The left limit is $-3$ and the right limit is $3$: both are finite and different, so it is a jump.

::mc VDC
$$\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)=$$
A. $3$
B. $0$
C. $6$
D. $\infty$
::key A
Multiply by the conjugate: $\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac{6}{\sqrt{1+6/x}+1}\to\dfrac{6}{2}=3$. "$\infty-\infty=0$" (B) is a common mistake.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
Let $f(x)=e^x+x^3$. Because $f$ is continuous and increasing, $f(0)=1$, and $f(1.5)\approx 7.857$, the Intermediate Value Theorem guarantees a value $c$ with $0<c<1.5$ such that $f(c)=4$. What is the value of $c$?
A. $0.750$
B. $1.386$
C. $1.048$
D. $1.587$
::key C
Solve $e^c+c^3=4$ on the calculator: $c\approx1.048$. B solves $e^c=4$ and ignores $c^3$; D solves $c^3=4$ (and lies outside the interval).

::mc VD
Let $f(x)=\begin{cases} e^{kx}, & x<2\\ k+3, & x\ge 2,\end{cases}$ where $k$ is a constant. What is the positive value of $k$ for which $f$ is continuous at $x=2$?
A. $-2.998$
B. $0.549$
C. $1.505$
D. $0.647$
::key D
Continuity needs $\lim_{x\to2^-}e^{kx}=f(2)$, so $e^{2k}=k+3$. The calculator gives $k\approx0.647$ (the other solution, $-2.998$, is negative). C solves $e^{k}=k+3$ (forgot $x=2$).

::mc VD
Using a table of values or a graph, what is $\lim_{x\to 0}\dfrac{3^x-2^x}{x}$, to three decimal places?
A. $0.405$
B. $0.693$
C. $1.099$
D. $1.500$
::key A
A table with $x=\pm0.001$ gives about $0.4058$ and $0.4051$, so the limit is about $0.405$ (exactly $\ln 1.5$). B and C are $\ln2$ and $\ln3$ separately.

::mc VDC
Let $g(x)=\dfrac{2x^2+3\cos x}{x^2+1}$. The graph of $g$ has a horizontal asymptote. What is the least positive value of $x$ at which the graph of $g$ intersects this horizontal asymptote?
A. $0.730$
B. $0.841$
C. $1.231$
D. $2.301$
::key B
$\lim_{x\to\pm\infty}g(x)=2$. Set $\frac{2x^2+3\cos x}{x^2+1}=2$: $3\cos x=2$, so $x=\cos^{-1}(2/3)\approx0.841$. D solves $\cos x=-\frac23$; A uses $\sin^{-1}$.

::mc VD
The graph of $f(x)=\dfrac{x+2}{x^3+x-3}$ has exactly one vertical asymptote. What is its equation?
A. $x=-2.000$
B. $x=1.000$
C. $x=1.213$
D. $x=1.442$
::key C
The denominator is $0$ where $x^3+x-3=0$; the calculator gives $x\approx1.213$ (only one real root since $3x^2+1>0$), and the numerator is not 0 there. A is the zero of the numerator.

::mc VD
Let $f(x)=\dfrac{(x^2-9)\cos x}{x-3}$ for $x\ne 3$. What value should be assigned to $f(3)$ so that $f$ is continuous at $x=3$?
A. $-0.990$
B. $0.000$
C. $5.992$
D. $-5.940$
::key D
For $x\ne3$, $f(x)=(x+3)\cos x\to6\cos 3\approx-5.940$. C is the result in degree mode; A forgets the factor $x+3$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A pot of soup is taken from a refrigerator and heated on a stove for 6 minutes. The stove is then turned off and the soup cools in a room. The temperature of the soup, in degrees Celsius, is modeled by
$$H(t)=\begin{cases} 5+40\ln\!\left(1+\dfrac{t}{2}\right), & 0\le t\le 6\\[2mm] 21+k\,e^{-0.15(t-6)}, & t>6,\end{cases}$$
where $t$ is measured in minutes and $k$ is a constant.

(a) Find the value of $k$ for which $H$ is continuous at $t=6$. [2 points]

(b) Find $\lim_{t\to\infty}H(t)$. Interpret the meaning of this limit in the context of the problem. [2 points]

(c) Use the value of $k$ from part (a). Explain why there must be a time $t$, for $6\le t\le 20$, at which the temperature of the soup is 40 degrees Celsius. [2 points]

(d) Using the value of $k$ from part (a), find all times $t$, for $0\le t\le 20$, at which $H(t)=40$. [3 points]

::solution
(a) $H(6)=5+40\ln 4\approx60.452$. For continuity at $t=6$ we need $\lim_{t\to6^+}H(t)=21+k$ to equal $H(6)$:
$21+k=5+40\ln 4$, so $k=40\ln4-16\approx39.452$.

(b) As $t\to\infty$, $e^{-0.15(t-6)}\to0$, so $\lim_{t\to\infty}H(t)=21$.
Over a long time, the temperature of the soup gets closer and closer to 21 degrees Celsius (the room temperature).

(c) With $k\approx39.452$, $H$ is continuous on $[6,20]$: the formula $21+ke^{-0.15(t-6)}$ is continuous for $t>6$, and $H$ is continuous at $t=6$ by part (a).
$H(6)\approx60.452$ and $H(20)=21+39.452e^{-2.1}\approx25.831$. Since $H(20)<40<H(6)$, the Intermediate Value Theorem guarantees a time $t$ in $[6,20]$ with $H(t)=40$.

(d) On $0\le t\le6$: $5+40\ln(1+t/2)=40$ gives $t=2\left(e^{0.875}-1\right)\approx2.798$.
On $6<t\le20$: $21+39.452e^{-0.15(t-6)}=40$ gives $t\approx10.871$.
Each piece is strictly monotonic (the first increasing, the second decreasing), so these are the only times: $t\approx2.798$ and $t\approx10.871$ minutes.

**Answer:** (a) $k=40\ln4-16\approx39.452$; (b) $21$, the soup approaches room temperature 21 °C; (c) $H$ continuous, $H(6)\approx60.452>40>25.831\approx H(20)$, so IVT applies; (d) $t\approx2.798$ and $t\approx10.871$ minutes.

**Scoring notes**

- In (c), no point is earned for the conclusion if continuity is not mentioned.
- In (c), "$H(6)>40>H(20)$" with correct values is enough for the comparison; the values may be given to fewer decimals if the comparison is clearly correct.
- In (d), an answer with only one time earns at most 2 points.
- A rounded $k$ (for example $k=39.45$) used in (c) and (d) is accepted if the answers are still correct to 3 decimal places; otherwise one rounding point is lost for the whole question.
:::

:::rubric
a | Sets up continuity, $21+k=5+40\ln4$ (or $21+k=H(6)$ with $H(6)\approx60.452$)
a | $k\approx39.452$
b | Limit $=21$
b | Interpretation: the soup's temperature approaches 21 degrees Celsius in the long run (units needed for this point)
c | States that $H$ is continuous on $[6,20]$ and gives $H(6)\approx60.452$ and $H(20)\approx25.831$
c | Conclusion using the Intermediate Value Theorem, with $40$ between $H(20)$ and $H(6)$
d | Sets $H(t)=40$ for each piece (both equations shown or clearly used)
d | $t\approx2.798$
d | $t\approx10.871$
:::

:::exercise (9 points), no calculator
The function $f$ is defined on the closed interval $[-4,4]$. Its graph consists of three line segments and one isolated point, described as follows.

- For $-4\le x<-1$: the segment from $(-4,0)$ to $(-1,3)$, with a solid dot at $(-4,0)$ and an open circle at $(-1,3)$.
- At $x=-1$: a solid dot at $(-1,1)$, so $f(-1)=1$.
- For $-1<x<2$: the segment from $(-1,3)$ to $(2,0)$, with open circles at both ends.
- For $2\le x\le4$: the segment from $(2,-2)$ to $(4,2)$, with solid dots at both ends.

(a) Find $\lim_{x\to2^-}f(x)$ and $\lim_{x\to2^+}f(x)$. Does $\lim_{x\to2}f(x)$ exist? Give a reason for your answer. [2 points]

(b) Find $\lim_{x\to0}f\!\left(2-x^2\right)$. Show the work that leads to your answer. [2 points]

(c) For each of $x=-1$ and $x=2$, state whether $f$ has a removable discontinuity or a jump discontinuity there. Justify each answer using limits. [2 points]

(d) Let $p(x)=(x-2)\,f(x)$. Is $p$ continuous at $x=2$? Justify your answer using the definition of continuity. [3 points]

::solution
(a) From the middle segment, $\lim_{x\to2^-}f(x)=0$. From the last segment, $\lim_{x\to2^+}f(x)=-2$.
Since $0\ne-2$, the one-sided limits are not equal, so $\lim_{x\to2}f(x)$ does not exist.

(b) Let $u=2-x^2$. As $x\to0$ (with $x\ne0$), $u\to2$ and $u<2$, so $u$ approaches 2 from the left.
Therefore $\lim_{x\to0}f(2-x^2)=\lim_{u\to2^-}f(u)=0$. (The value $f(2)=-2$ is not used.)

(c) At $x=-1$: $\lim_{x\to-1^-}f(x)=3$ and $\lim_{x\to-1^+}f(x)=3$, so $\lim_{x\to-1}f(x)=3$ exists, but $f(-1)=1\ne3$. This is a removable discontinuity.
At $x=2$: the one-sided limits are $0$ and $-2$, which are finite and not equal. This is a jump discontinuity.

(d) $\lim_{x\to2^-}p(x)=\lim_{x\to2^-}(x-2)\cdot\lim_{x\to2^-}f(x)=0\cdot0=0$ and $\lim_{x\to2^+}p(x)=0\cdot(-2)=0$, so $\lim_{x\to2}p(x)=0$.
$p(2)=(2-2)f(2)=0\cdot(-2)=0$.
Since $p(2)$ is defined and $\lim_{x\to2}p(x)=p(2)$, $p$ is continuous at $x=2$, even though $f$ is not.

**Answer:** (a) $0$ and $-2$; the limit does not exist; (b) $0$; (c) removable at $x=-1$, jump at $x=2$; (d) yes, $\lim_{x\to2}p(x)=0=p(2)$.

**Scoring notes**

- In (b), the answer $-2$ (using $f(2)$) earns no points; the answer $0$ with no reasoning earns only the answer point.
- In (d), the argument "$f$ is not continuous at 2, so $p$ is not continuous" earns no points.
- In (d), the last point needs both the limit and the function value to be found (correct or consistent with earlier work).
:::

:::rubric
a | Both one-sided limits, $0$ and $-2$
a | "does not exist" with the reason that the one-sided limits are not equal
b | Identifies that $2-x^2\to2$ from the left (values less than 2)
b | Answer $0$
c | $x=-1$ removable, with $\lim_{x\to-1}f(x)=3\ne f(-1)=1$
c | $x=2$ jump, with unequal finite one-sided limits
d | $\lim_{x\to2}p(x)=0$ (both one-sided limits, or a valid product-of-limits argument on each side)
d | $p(2)=0$
d | Concludes $p$ is continuous at $x=2$ because $\lim_{x\to2}p(x)=p(2)$
:::

:::exercise (9 points), no calculator
Let $f$ be the function defined by
$$f(x)=\begin{cases}\dfrac{x^2+ax-10}{x-2}, & x<2\\[2mm] bx+1, & x\ge2,\end{cases}$$
where $a$ and $b$ are constants.

(a) Find the value of $a$ for which $\lim_{x\to2^-}f(x)$ exists as a finite number. Give a reason for your answer, and find the value of this limit. [2 points]

(b) Using the value of $a$ from part (a), find the value of $b$ for which $f$ is continuous at $x=2$. [2 points]

(c) Using the values of $a$ and $b$ from parts (a) and (b), explain why there must be a value $c$, with $0<c<4$, such that $f(c)=10$. [2 points]

(d) Using the values of $a$ and $b$ from parts (a) and (b), find $\lim_{x\to\infty}\dfrac{f(x)}{\sqrt{x^2+5}}$ and $\lim_{x\to-\infty}\dfrac{f(x)}{\sqrt{x^2+5}}$. Write the equations of all horizontal asymptotes of the graph of $y=\dfrac{f(x)}{\sqrt{x^2+5}}$. [3 points]

::solution
(a) As $x\to2^-$, the denominator $x-2\to0$. For the quotient to have a finite limit, the numerator must also approach 0: $2^2+2a-10=0$, so $a=3$.
Then $\dfrac{x^2+3x-10}{x-2}=\dfrac{(x-2)(x+5)}{x-2}=x+5$ for $x<2$, so $\lim_{x\to2^-}f(x)=7$.

(b) $\lim_{x\to2^+}f(x)=f(2)=2b+1$. Continuity requires $2b+1=7$, so $b=3$.

(c) With $a=3$, $b=3$: $f(x)=x+5$ for $x<2$ and $f(x)=3x+1$ for $x\ge2$. Each piece is continuous, and $f$ is continuous at $x=2$ by part (b), so $f$ is continuous on $[0,4]$.
$f(0)=5$ and $f(4)=13$. Since $5<10<13$, the Intermediate Value Theorem guarantees a value $c$ in $(0,4)$ with $f(c)=10$.

(d) For large positive $x$, $f(x)=3x+1$ and
$$\frac{3x+1}{\sqrt{x^2+5}}=\frac{3+1/x}{\sqrt{1+5/x^2}}\to3.$$
For large negative $x$, $f(x)=x+5$ and $\sqrt{x^2+5}=|x|\sqrt{1+5/x^2}=-x\sqrt{1+5/x^2}$, so
$$\frac{x+5}{\sqrt{x^2+5}}=\frac{1+5/x}{-\sqrt{1+5/x^2}}\to-1.$$
The horizontal asymptotes are $y=3$ and $y=-1$.

**Answer:** (a) $a=3$, limit $7$; (b) $b=3$; (c) $f$ continuous on $[0,4]$, $f(0)=5<10<13=f(4)$, so IVT applies; (d) $3$ and $-1$; asymptotes $y=3$ and $y=-1$.

**Scoring notes**

- In (a), $a=3$ found only by trying values, with no reason, earns only the limit point if the limit is correct.
- In (b), an answer consistent with an incorrect limit from (a) earns both points if the work is correct.
- In (d), the answer $+1$ for $x\to-\infty$ (treating $\sqrt{x^2}$ as $x$) earns no point for that limit.
- In (d), the asymptote point is earned for two equations consistent with the two limits found.
:::

:::rubric
a | $a=3$ with the reason that the numerator must approach 0 because the denominator approaches 0
a | Limit $=7$
b | Continuity condition $2b+1=7$ (or $2b+1=$ the limit from (a))
b | $b=3$
c | States $f$ is continuous on $[0,4]$ and gives $f(0)=5$, $f(4)=13$
c | Conclusion using the Intermediate Value Theorem
d | $\lim_{x\to\infty}=3$
d | $\lim_{x\to-\infty}=-1$
d | $y=3$ and $y=-1$
:::

:::exercise (9 points), no calculator
Let $R(x)=\dfrac{2x^2-2x-12}{x^2-9}$.

(a) Find $\lim_{x\to3}R(x)$. Explain why $R$ has a removable discontinuity at $x=3$, and give the value that $R(3)$ should be assigned to remove it. [2 points]

(b) Find $\lim_{x\to-3^-}R(x)$ and $\lim_{x\to-3^+}R(x)$. What do these limits show about the graph of $R$? [2 points]

(c) Find $\lim_{x\to\infty}R(x)$. Does the graph of $R$ ever intersect its horizontal asymptote? Justify your answer. [2 points]

(d) Let $h$ be the function defined by $h(x)=R(x)+x\cos\!\left(\dfrac{\pi}{x}\right)$ for $x\ne0$ (and $x\ne\pm3$), and $h(0)=c$, where $c$ is a constant. Use the squeeze theorem to find $\lim_{x\to0}x\cos\!\left(\dfrac{\pi}{x}\right)$, and then find the value of $c$ for which $h$ is continuous at $x=0$. [3 points]

::solution
(a) $R(x)=\dfrac{2(x-3)(x+2)}{(x-3)(x+3)}=\dfrac{2(x+2)}{x+3}$ for $x\ne\pm3$.
$\lim_{x\to3}R(x)=\dfrac{2\cdot5}{6}=\dfrac53$. The limit exists but $R(3)$ is undefined, so the discontinuity is removable; assigning $R(3)=\dfrac53$ removes it.

(b) Near $x=-3$, $R(x)=\dfrac{2(x+2)}{x+3}$ with numerator $\to-2$.
As $x\to-3^-$, $x+3\to0$ through negative values, so $R(x)\to+\infty$. As $x\to-3^+$, $x+3\to0$ through positive values, so $R(x)\to-\infty$.
The graph of $R$ has a vertical asymptote at $x=-3$.

(c) $\lim_{x\to\infty}R(x)=\lim_{x\to\infty}\dfrac{2-2/x-12/x^2}{1-9/x^2}=2$, so $y=2$ is the horizontal asymptote.
$R(x)=2$ would need $2(x+2)=2(x+3)$, that is $4=6$, which is impossible. (Working with the original form gives $2x^2-2x-12=2x^2-18$, so $x=3$, but $x=3$ is not in the domain of $R$.) So the graph never intersects $y=2$.

(d) Since $-1\le\cos(\pi/x)\le1$, for $x\ne0$: $-|x|\le x\cos(\pi/x)\le|x|$. Because $\lim_{x\to0}(-|x|)=0=\lim_{x\to0}|x|$, the squeeze theorem gives $\lim_{x\to0}x\cos(\pi/x)=0$.
$R$ is continuous at $x=0$ (its denominator is $-9\ne0$), so $\lim_{x\to0}h(x)=R(0)+0=\dfrac{-12}{-9}=\dfrac43$.
For continuity at $0$ we need $h(0)=\lim_{x\to0}h(x)$, so $c=\dfrac43$.

**Answer:** (a) $\frac53$; removable; $R(3)=\frac53$; (b) $+\infty$ (left) and $-\infty$ (right), vertical asymptote $x=-3$; (c) $2$; no, $R(x)=2$ has no solution; (d) limit $0$, $c=\frac43$.

**Scoring notes**

- In (b), giving both one-sided limits with the signs reversed earns only the asymptote point.
- In (c), a response that solves $2x^2-2x-12=2x^2-18$ and gets $x=3$ earns the second point only if it states that $x=3$ is not in the domain of $R$; "yes, at $x=3$" earns no point.
- In (d), the bounds $-x\le x\cos(\pi/x)\le x$ are accepted only if the response restricts to $x>0$ and treats $x<0$ separately (or uses $|x|$).
- In (d), "$\cos(\pi/x)$ is bounded, so the product goes to 0" without stated bounds earns the second point but not the first.
:::

:::rubric
a | $\lim_{x\to3}R(x)=\frac53$
a | Removable because the limit exists (finite) while $R(3)$ is undefined; assign $R(3)=\frac53$
b | $\lim_{x\to-3^-}R(x)=\infty$ and $\lim_{x\to-3^+}R(x)=-\infty$
b | Vertical asymptote $x=-3$
c | $\lim_{x\to\infty}R(x)=2$
c | "no" with the reason that $R(x)=2$ has no solution
d | Valid bounds, $-|x|\le x\cos(\pi/x)\le|x|$
d | Squeeze theorem conclusion, limit $=0$ (both bounding limits stated)
d | $c=\frac43$
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Limit by factoring (0/0 form) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 2 | Estimating a limit from a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 3 | One-sided limits of a piecewise function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 4 | Limit by rationalizing | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 5 | Squeeze theorem | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 6 | Special trig limit $\frac{\sin kx}{x}$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 7 | Removable discontinuity vs vertical asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 8 | Limit at infinity of a rational function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 9 | Horizontal asymptotes with a radical ($x\to\pm\infty$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 10 | Continuity of a piecewise function (find $k$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 11 | Infinite one-sided limit | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 12 | Intermediate Value Theorem with a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 13 | Jump discontinuity (absolute value) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 14 | Limit at infinity, $\infty-\infty$ form | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 15 | IVT: solving $f(c)=N$ with a calculator | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 16 | Continuity with a transcendental equation for $k$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 17 | Estimating a limit numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 18 | Where a graph crosses its horizontal asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 19 | Vertical asymptote at a root found numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 20 | Removing a discontinuity (radian mode) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| FRQ 1 | Continuity of a piecewise model, limit at infinity in context, IVT | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2 | Limits and discontinuities from a piecewise-linear graph, limit of a composite | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 3 | Constants for continuity, IVT, horizontal asymptotes with a radical | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Removable discontinuity, vertical and horizontal asymptotes, squeeze theorem | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
