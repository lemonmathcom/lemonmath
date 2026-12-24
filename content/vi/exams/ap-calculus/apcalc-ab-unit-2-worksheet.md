---
title: AP Calculus AB, Unit 2: phiếu luyện
description: "Phiếu luyện AP Calculus AB Unit 2, định nghĩa đạo hàm, các quy tắc cơ bản: 20 câu trắc nghiệm chấm ngay, 4 câu tự luận 9 điểm có lời giải."
minutes: 100
type: pack
textlang: en
---

Các quy tắc đạo hàm chỉ thật sự chắc khi bạn dùng chúng mà không phải nhìn bảng. Phiếu này trộn bảng số, đồ thị và công thức để bạn quen chọn đúng cách.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Average and instantaneous rates of change, the limit definition of the derivative, estimating derivatives from tables, differentiability and continuity, the power, sum, product and quotient rules, derivatives of $\sin x$, $\cos x$, $\tan x$, $\sec x$, $\csc x$, $\cot x$, $e^x$ and $\ln x$, and tangent lines.

## Part A: no calculator

:::quiz test
::mc TH
What is the average rate of change of $f(x) = x^3 - 2x$ on the interval $[1, 3]$?
A. $11$
B. $10$
C. $22$
D. $25$
::key A
$\dfrac{f(3) - f(1)}{3 - 1} = \dfrac{21 - (-1)}{2} = 11$. Choice C forgets to divide by $3 - 1$; choice D is the instantaneous rate $f'(3)$.

::mc TH
$$\lim_{h \to 0} \frac{(2+h)^4 - 16}{h}$$
is equal to
A. $0$
B. $16$
C. $32$
D. The limit does not exist.
::key C
This is $f'(2)$ for $f(x) = x^4$: $f'(x) = 4x^3$, so $f'(2) = 32$. Choice B is $f(2)$; choice D comes from seeing $\frac{0}{0}$ and stopping.

::mc TH
If $f(x) = 5x^3 - \dfrac{4}{x} + 2\sqrt{x}$, what is $f'(1)$?
A. $12$
B. $20$
C. $21$
D. $16$
::key B
$f'(x) = 15x^2 + 4x^{-2} + x^{-1/2}$, so $f'(1) = 15 + 4 + 1 = 20$. Choice A loses the sign: the derivative of $-4x^{-1}$ is $+4x^{-2}$.

::mc TH
A hiker's elevation above a trailhead, $E(t)$ meters, is a differentiable function of time $t$ minutes. Selected values are shown in the table.

| $t$ (minutes) | 0 | 3 | 5 | 9 | 10 |
|---|---|---|---|---|---|
| $E(t)$ (meters) | 40 | 46 | 55 | 61 | 64 |

Using the data in the table, what is the best estimate of $E'(4)$?
A. $1.5$ meters per minute
B. $2.5$ meters per minute
C. $3$ meters per minute
D. $4.5$ meters per minute
::key D
$4$ lies between $3$ and $5$, so $E'(4) \approx \dfrac{55 - 46}{5 - 3} = 4.5$ meters per minute. The other choices use intervals that do not bracket $t = 4$ as closely.

::mc VD
Let $f(x) = \begin{cases} x^2 + 1, & x < 1 \\ 3x - 1, & x \ge 1 \end{cases}$. Which of the following statements is true?
A. $f$ is not continuous at $x = 1$.
B. $f$ is continuous but not differentiable at $x = 1$.
C. $f$ is differentiable at $x = 1$, and $f'(1) = 2$.
D. $f$ is differentiable at $x = 1$, and $f'(1) = 3$.
::key B
Both pieces equal $2$ at $x = 1$, so $f$ is continuous there. The slope from the left is $2x = 2$ and from the right is $3$; the one-sided derivatives differ, so $f$ is not differentiable at $x = 1$.

::mc VD
Let $f(x) = \begin{cases} x^2 + k, & x \le 2 \\ mx - 1, & x > 2 \end{cases}$, where $k$ and $m$ are constants. For which values of $m$ and $k$ is $f$ differentiable at $x = 2$?
A. $m = 4$ and $k = 3$
B. $m = 4$ and $k = 5$
C. $m = 4$ and $k = 7$
D. No values of $m$ and $k$ make $f$ differentiable at $x = 2$.
::key A
Matching slopes: $2(2) = m$, so $m = 4$. Continuity: $4 + k = 2m - 1 = 7$, so $k = 3$. Choice C forgets the $2^2 = 4$ on the left side.

::mc TH
If $g(x) = x^3 \ln x$, then $g'(e) =$
A. $3e$
B. $3e^2$
C. $4e^2$
D. $e^2$
::key C
Product rule: $g'(x) = 3x^2 \ln x + x^3 \cdot \dfrac{1}{x} = 3x^2\ln x + x^2$, so $g'(e) = 3e^2 + e^2 = 4e^2$. Choice A multiplies the two derivatives.

::mc TH
If $y = \dfrac{2x + 1}{x^2 + 3}$, what is the value of $\dfrac{dy}{dx}$ at $x = 1$?
A. $-\dfrac{1}{8}$
B. $1$
C. $\dfrac{1}{2}$
D. $\dfrac{1}{8}$
::key D
$y' = \dfrac{2(x^2+3) - (2x+1)(2x)}{(x^2+3)^2}$; at $x = 1$: $\dfrac{8 - 6}{16} = \dfrac{1}{8}$. Choice A reverses the order of the numerator; choice C forgets to square the denominator.

::mc VD
Which of the following is an equation of the line tangent to the graph of $f(x) = 4\sin x + \cos x$ at $x = \dfrac{\pi}{2}$?
A. $y = 4 - \left(x - \dfrac{\pi}{2}\right)$
B. $y = 4 + \left(x - \dfrac{\pi}{2}\right)$
C. $y = -\left(x - \dfrac{\pi}{2}\right)$
D. $y = 4 - x$
::key A
$f\!\left(\frac{\pi}{2}\right) = 4$ and $f'(x) = 4\cos x - \sin x$, so $f'\!\left(\frac{\pi}{2}\right) = -1$. Choice B uses $\frac{d}{dx}\cos x = +\sin x$.

::mc VD
At what value of $x$ does the graph of $y = e^x - 4x$ have a horizontal tangent line?
A. $\dfrac{1}{4}$
B. $4$
C. $\ln 4$
D. $e^4$
::key C
$y' = e^x - 4 = 0$ gives $e^x = 4$, so $x = \ln 4$.

::mc VD
If $f(x) = \sec x \tan x$, then $f'\!\left(\dfrac{\pi}{4}\right) =$
A. $\sqrt{2}$
B. $3\sqrt{2}$
C. $2\sqrt{2}$
D. $2 + \sqrt{2}$
::key B
$f'(x) = \sec x\tan x \cdot \tan x + \sec x \cdot \sec^2 x = \sec x\tan^2 x + \sec^3 x$. At $\frac{\pi}{4}$: $\sqrt{2}(1) + (\sqrt{2})^3 = \sqrt{2} + 2\sqrt{2} = 3\sqrt{2}$. Choice C multiplies the two derivatives.

::mc VD
The graph of the function $f$ on $0 \le x \le 6$ consists of three line segments joining the points $(0, 1)$, $(2, 5)$, $(5, -1)$ and $(6, 2)$. Let $g(x) = x \cdot f(x)$. What is $g'(3)$?
A. $-6$
B. $-2$
C. $3$
D. $-3$
::key D
On $[2, 5]$ the slope is $\dfrac{-1 - 5}{3} = -2$ and $f(3) = 3$. $g'(3) = f(3) + 3f'(3) = 3 + 3(-2) = -3$. Choice A drops the $f(3)$ term.

::mc TH
If $f(x) = \csc x - \cot x$, then $f'\!\left(\dfrac{\pi}{4}\right) =$
A. $2 - \sqrt{2}$
B. $2 + \sqrt{2}$
C. $\sqrt{2} - 2$
D. $-2 - \sqrt{2}$
::key A
$f'(x) = -\csc x\cot x + \csc^2 x$, so $f'\!\left(\frac{\pi}{4}\right) = -\sqrt{2}(1) + 2 = 2 - \sqrt{2}$. Choices B, C and D come from sign errors in the derivatives of $\csc x$ and $\cot x$.

::mc VD
$$\lim_{x \to \pi} \frac{\sin x}{x - \pi}$$
is equal to
A. $1$
B. $-1$
C. $0$
D. The limit does not exist.
::key B
Since $\sin \pi = 0$, the limit is $\lim_{x\to\pi}\dfrac{\sin x - \sin\pi}{x - \pi}$, which is the derivative of $\sin x$ at $\pi$: $\cos\pi = -1$. Choice D comes from seeing $\frac{0}{0}$ and stopping.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
Let $f(x) = \dfrac{x^3 + 1}{e^x + \ln x}$. What is the value of $f'(1.5)$?
A. $-0.438$
B. $0.895$
C. $0.438$
D. $1.311$
::key C
Calculator derivative at $x = 1.5$ gives $f'(1.5) \approx 0.438$. Choice A reverses the quotient-rule numerator; choice B is $f(1.5)$; choice D divides the derivative of the numerator by the derivative of the denominator.

::mc VD
Let $f(x) = x^2 \sin x$. For what value of $x$ in the open interval $(0, 2)$ is the instantaneous rate of change of $f$ equal to the average rate of change of $f$ over $[0, 2]$?
A. $1.000$
B. $1.363$
C. $1.819$
D. $0.870$
::key D
The average rate on $[0,2]$ is $\dfrac{4\sin 2 - 0}{2} \approx 1.819$. Solving $f'(x) = 2x\sin x + x^2\cos x = 2\sin 2$ on $(0,2)$ gives $x \approx 0.870$, the only solution there. Choice C is the average rate itself; choice B solves $f(x) = 2\sin 2$; choice A assumes the midpoint.

::mc VD
The line tangent to the graph of $y = e^x \cos x$ at $x = 1$ crosses the $x$-axis at what value of $x$?
A. $2.794$
B. $-0.794$
C. $2.287$
D. $1.469$
::key A
$y(1) = e\cos 1 \approx 1.4687$ and $y' = e^x(\cos x - \sin x)$, so $y'(1) \approx -0.8187$. Setting $0 = y(1) + y'(1)(x - 1)$ gives $x = 1 - \dfrac{y(1)}{y'(1)} \approx 2.794$. Choice C is the $y$-intercept of the tangent line.

::mc VD
Let $f(x) = x^2 - 3\sin x$. On the interval $0 < x < 3$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y = x + 4$?
A. $0.915$
B. $1.134$
C. $2.795$
D. $1.999$
::key B
The line has slope $1$, so solve $f'(x) = 2x - 3\cos x = 1$ on $(0,3)$: $x \approx 1.134$. Choice A solves $f'(x) = 0$; choice C is where the graphs of $f$ and $y = x + 4$ intersect; choice D uses degree mode.

::mc VD
The height of a kite above the ground is $h(t) = 12\sqrt{t} + 5\sin t$ meters, where $t$ is measured in seconds. What is the rate of change of the kite's height at $t = 4$ seconds?
A. $2.732$ meters per second
B. $7.988$ meters per second
C. $20.216$ meters per second
D. $-0.268$ meters per second
::key D
$h'(t) = \dfrac{6}{\sqrt{t}} + 5\cos t$, so $h'(4) = 3 + 5\cos 4 \approx -0.268$ meters per second (the height is decreasing). Choice A uses $\frac{d}{dt}\sqrt{t} = \frac{1}{\sqrt{t}}$ (forgetting the factor $\frac{1}{2}$); choice B uses degree mode; choice C is $h(4)$.

::mc VDC
What is the least positive value of $a$ for which the lines tangent to the graphs of $y = e^x$ and $y = x^3$ at $x = a$ are parallel?
A. $0.619$
B. $1.857$
C. $0.910$
D. $3.733$
::key C
Parallel tangent lines need $e^a = 3a^2$. The solutions are $a \approx -0.459$, $0.910$ and $3.733$; the least positive one is $0.910$. Choice D is the largest solution, not the least; choice A solves $e^a = 3a$; choice B solves $e^a = a^3$ (where the graphs meet).
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A baker tracks the height of a sourdough starter rising in a jar. The height is modeled by a differentiable function $H$, where $H(t)$ is measured in centimeters and $t$ is measured in hours. Selected values of $H(t)$ are given in the table.

| $t$ (hours) | 0 | 2 | 3 | 5 | 8 |
|---|---|---|---|---|---|
| $H(t)$ (centimeters) | 6.0 | 7.5 | 8.8 | 11.0 | 12.6 |

(a) Use the data in the table to estimate $H'(4)$. Show the computations that lead to your answer. Using correct units, interpret the meaning of your estimate in the context of the problem. [2 points]

(b) The baker also uses the model $M(t) = 6 + \dfrac{8t^2}{t^2 + 16}$ for the height of the starter, in centimeters, for $0 \le t \le 8$. Find $M'(4)$. According to the model, is the starter rising faster or slower at $t = 4$ than your estimate from part (a) suggests? [2 points]

(c) Write an equation for the line tangent to the graph of $M$ at $t = 4$. Use this line to approximate the height of the starter at $t = 4.5$ hours. [2 points]

(d) Find all times $t$ in the open interval $0 < t < 8$ at which the instantaneous rate of change of $M$ equals the average rate of change of $M$ over the interval $0 \le t \le 8$. [3 points]

::solution
(a) $H'(4) \approx \dfrac{H(5) - H(3)}{5 - 3} = \dfrac{11.0 - 8.8}{2} = 1.1$ centimeters per hour.

At time $t = 4$ hours, the height of the starter is increasing at a rate of approximately $1.1$ centimeters per hour.

(b) By the quotient rule, $M'(t) = \dfrac{16t(t^2+16) - 8t^2(2t)}{(t^2+16)^2} = \dfrac{256t}{(t^2+16)^2}$, so $M'(4) = \dfrac{1024}{1024} = 1$ (a calculator derivative also gives $1$).

Since $M'(4) = 1 < 1.1$, the model says the starter is rising slower at $t = 4$ than the estimate from the data.

(c) $M(4) = 6 + \dfrac{128}{32} = 10$ and $M'(4) = 1$, so the tangent line is $y = 10 + 1\cdot(t - 4)$.

$M(4.5) \approx 10 + 1(0.5) = 10.5$ centimeters.

(d) $M(0) = 6$ and $M(8) = 6 + \dfrac{512}{80} = 12.4$, so the average rate of change is $\dfrac{12.4 - 6}{8 - 0} = 0.8$ centimeters per hour.

Solve $M'(t) = 0.8$, that is, $\dfrac{256t}{(t^2+16)^2} = 0.8$, with a calculator on $0 < t < 8$: $t \approx 0.879$ hours and $t \approx 4.827$ hours.

**Answer:** (a) $H'(4) \approx 1.1$ cm/h; (b) $M'(4) = 1$, slower; (c) $y = 10 + (t - 4)$, $M(4.5) \approx 10.5$ cm; (d) $t \approx 0.879$ h and $t \approx 4.827$ h.

**Scoring notes**

- In (a), the interpretation point is earned only with units; units are not required for the numerical estimate.
- In (b), the comparison point is earned for a "faster/slower" conclusion consistent with the student's own nonzero values from (a) and (b).
- In (c), the approximation point requires a tangent line through $(4, M(4))$; an answer from evaluating $M(4.5) \approx 10.469$ directly does not earn it.
- In (d), an answer that gives only one of the two times earns at most the first two points.
- In (d), using the table's average rate $\frac{12.6 - 6.0}{8} = 0.825$ instead of the model's does not earn the first point; setting $M'(t)$ equal to it can still earn the second point.
:::

:::rubric
a | Estimate $\dfrac{11.0 - 8.8}{5 - 3} = 1.1$ (a difference quotient using $t = 3$ and $t = 5$).
a | Interpretation that includes $t = 4$, "rate of change of the height" (increasing at about $1.1$), and units of centimeters per hour.
b | $M'(4) = 1$.
b | "slower", with a comparison of $M'(4)$ to the estimate from (a).
c | Tangent line $y = 10 + (t - 4)$ (any correct form).
c | Approximation $10.5$.
d | Average rate of change $\dfrac{M(8) - M(0)}{8} = 0.8$.
d | The equation $M'(t) = 0.8$ (or $M'(t)$ equal to their average rate).
d | Both answers $t = 0.879$ and $t = 4.827$.
:::

:::exercise (9 points), no calculator
The graph of the function $f$ on $-2 \le x \le 6$ consists of four line segments joining the points $(-2, 3)$, $(0, -1)$, $(2, 1)$, $(5, 1)$ and $(6, 4)$. The function $g$ is differentiable for all real numbers, and selected values of $g$ and $g'$ are given in the table.

| $x$ | $-1$ | $0$ | $1$ | $3$ |
|---|---|---|---|---|
| $g(x)$ | $2$ | $0$ | $-2$ | $4$ |
| $g'(x)$ | $5$ | $3$ | $-1$ | $2$ |

(a) Let $h(x) = f(x)\,g(x)$. Find $h'(1)$. [2 points]

(b) Let $k(x) = \dfrac{g(x)}{f(x)}$. Find $k'(-1)$. [2 points]

(c) Is $f$ continuous at $x = 0$? Is $f$ differentiable at $x = 0$? Justify your answers. [2 points]

(d) The product rule cannot be used to find $h'(0)$, because $f'(0)$ does not exist. Use the definition of the derivative to show that $h$ is differentiable at $x = 0$, and find $h'(0)$. [3 points]

::solution
From the graph: on $[-2, 0]$ the slope of $f$ is $\dfrac{-1-3}{2} = -2$, so $f(-1) = 1$ and $f'(-1) = -2$; on $[0, 2]$ the slope is $\dfrac{1-(-1)}{2} = 1$, so $f(1) = 0$ and $f'(1) = 1$. Also $f(0) = -1$.

(a) $h'(1) = f'(1)g(1) + f(1)g'(1) = (1)(-2) + (0)(-1) = -2$.

(b) $k'(-1) = \dfrac{g'(-1)f(-1) - g(-1)f'(-1)}{\left(f(-1)\right)^2} = \dfrac{(5)(1) - (2)(-2)}{1^2} = 9$.

(c) $f$ is continuous at $x = 0$: the two segments meet at $(0, -1)$, so $\lim_{x\to0^-} f(x) = \lim_{x\to0^+} f(x) = f(0) = -1$.

$f$ is not differentiable at $x = 0$: $\lim_{x\to0^-}\dfrac{f(x)-f(0)}{x - 0} = -2$ (slope of the left segment) and $\lim_{x\to0^+}\dfrac{f(x)-f(0)}{x - 0} = 1$ (slope of the right segment). The one-sided limits are not equal, so $f'(0)$ does not exist.

(d) Since $g(0) = 0$, $h(0) = f(0)g(0) = 0$, and
$$h'(0) = \lim_{x\to0}\frac{h(x) - h(0)}{x - 0} = \lim_{x\to0}\frac{f(x)g(x) - 0}{x} = \lim_{x\to0}\left[f(x)\cdot\frac{g(x) - g(0)}{x - 0}\right].$$
Because $f$ is continuous at $0$, $\lim_{x\to0} f(x) = f(0) = -1$. Because $g$ is differentiable at $0$, $\lim_{x\to0}\dfrac{g(x)-g(0)}{x-0} = g'(0) = 3$. Both limits exist, so the limit of the product exists and
$$h'(0) = (-1)(3) = -3.$$
Therefore $h$ is differentiable at $x = 0$ with $h'(0) = -3$.

**Answer:** (a) $h'(1) = -2$; (b) $k'(-1) = 9$; (c) continuous, not differentiable (one-sided slopes $-2$ and $1$); (d) $h'(0) = f(0)g'(0) = -3$.

**Scoring notes**

- In (c), a "not differentiable because there is a corner" statement with no slopes earns the point only if it refers to the different slopes on the two sides of $x = 0$.
- In (d), applying the product rule with a made-up value of $f'(0)$ earns no points. The answer $-3$ with no limit work earns only the third point.
- An increment form such as $\displaystyle\lim_{\Delta x\to0}\frac{h(0+\Delta x)-h(0)}{\Delta x}$ is equally acceptable. (Use a letter other than $h$ for the increment, because $h$ already names the function.)
:::

:::rubric
a | Product rule with values: $f'(1)g(1) + f(1)g'(1)$.
a | Answer $-2$.
b | Quotient rule with values (numerator in the correct order).
b | Answer $9$.
c | Continuous, with reason (the left limit, right limit and $f(0)$ are all $-1$; "the segments meet at $(0,-1)$" is enough).
c | Not differentiable, with reason (the one-sided slopes $-2$ and $1$ are different).
d | A difference quotient for $h$ at $0$ that uses $h(0) = 0$, for example $\lim_{x\to0}\dfrac{f(x)g(x)}{x}$.
d | Rewriting it as $f(x)\cdot\dfrac{g(x)-g(0)}{x}$ and stating that $f(x) \to f(0)$ (continuity of $f$) and the quotient $\to g'(0)$ (differentiability of $g$).
d | $h'(0) = -3$.
:::

:::exercise (9 points), no calculator
Let $f$ be the function defined by $f(x) = e^x(x - 1)$.

(a) Find $f'(x)$. Write an equation for the line tangent to the graph of $f$ at $x = 1$. [2 points]

(b) Find the coordinates of each point on the graph of $f$ at which the tangent line is horizontal. [2 points]

(c) Find the value of $\displaystyle\lim_{h\to0}\frac{f(2+h) - f(2)}{h}$ and the value of $\displaystyle\lim_{x\to1}\frac{f(x)}{x - 1}$. [2 points]

(d) The point $(2, 0)$ is not on the graph of $f$. Find the $x$-coordinates of all points on the graph of $f$ at which the tangent line passes through the point $(2, 0)$. [3 points]

::solution
(a) Product rule: $f'(x) = e^x(x - 1) + e^x(1) = xe^x$.

$f(1) = 0$ and $f'(1) = e$, so the tangent line is $y = e(x - 1)$.

(b) $f'(x) = xe^x = 0$. Since $e^x > 0$ for all $x$, this happens only at $x = 0$. $f(0) = e^0(0 - 1) = -1$, so the point is $(0, -1)$.

(c) The first limit is the definition of $f'(2)$: $f'(2) = 2e^2$.

Since $f(1) = 0$, $\dfrac{f(x)}{x-1} = \dfrac{f(x) - f(1)}{x - 1}$, so the second limit is $f'(1) = e$.

(d) The tangent line at $x = a$ is $y = e^a(a - 1) + ae^a(x - a)$. It passes through $(2, 0)$ when
$$0 = e^a(a - 1) + ae^a(2 - a) = e^a\left(-a^2 + 3a - 1\right).$$
Since $e^a \ne 0$, $a^2 - 3a + 1 = 0$, so $a = \dfrac{3 - \sqrt{5}}{2}$ or $a = \dfrac{3 + \sqrt{5}}{2}$.

**Answer:** (a) $f'(x) = xe^x$, $y = e(x - 1)$; (b) $(0, -1)$; (c) $2e^2$ and $e$; (d) $x = \dfrac{3 - \sqrt{5}}{2}$ and $x = \dfrac{3 + \sqrt{5}}{2}$.

**Scoring notes**

- In (a), the tangent-line point can be earned with the student's own (incorrect) value of $f'(1)$, as long as the line passes through $(1, 0)$.
- In (c), writing only "$f'(2)$" and "$f'(1)$" without the values $2e^2$ and $e$ earns neither point.
- In (d), using the slope between $(2,0)$ and a point on the curve, set equal to $f'(a)$, is an equally valid setup and earns the first point.
:::

:::rubric
a | $f'(x) = e^x(x-1) + e^x$ (or $xe^x$).
a | Tangent line $y = e(x - 1)$.
b | $f'(x) = 0$ only at $x = 0$ (with $e^x \ne 0$ stated or used).
b | The point $(0, -1)$.
c | $2e^2$.
c | $e$.
d | Tangent line at a general point $x = a$, $y = f(a) + f'(a)(x - a)$ with $f(a)$ and $f'(a)$ substituted.
d | Substituting $(2, 0)$ and reaching $a^2 - 3a + 1 = 0$ (or an equivalent equation).
d | Both values $a = \dfrac{3 \pm \sqrt{5}}{2}$.
:::

:::exercise (9 points), no calculator
The side profile of a curved metal bracket is the graph of
$$h(x) = \begin{cases} a x^2, & 0 \le x \le 2 \\ 6\ln x + c, & 2 < x \le 6 \end{cases}$$
where $a$ and $c$ are constants and $x$ and $h(x)$ are both measured in centimeters. For the bracket to be smooth, $h$ must be differentiable at $x = 2$.

(a) Find the values of $a$ and $c$ for which $h$ is differentiable at $x = 2$. [2 points]

(b) For the values found in part (a), find the average rate of change of $h$ over the interval $2 \le x \le 6$. Is this average rate of change greater than or less than $h'(4)$? Justify your answer. [2 points]

(c) In an earlier design, the designer used $a = 1$ and chose $c$ so that the two pieces meet at $x = 2$. Find this value of $c$. For this earlier design, use one-sided limits of difference quotients to explain why $h$ is not differentiable at $x = 2$. [2 points]

(d) For the design in part (a), a straight brace starts at the origin and touches the graph of $y = 6\ln x + c$, $2 < x \le 6$, at a point $(p, h(p))$ where the brace is tangent to the graph. Find $p$. [3 points]

::solution
(a) Differentiability at $x = 2$ needs matching slopes and continuity.

Slopes: $\dfrac{d}{dx}(ax^2) = 2ax$ gives $4a$ at $x = 2$; $\dfrac{d}{dx}(6\ln x + c) = \dfrac{6}{x}$ gives $3$ at $x = 2$. So $4a = 3$ and $a = \dfrac{3}{4}$.

Continuity: $a(2)^2 = 6\ln 2 + c$, so $3 = 6\ln 2 + c$ and $c = 3 - 6\ln 2$.

(b) $h(2) = 3$ and $h(6) = 6\ln 6 + 3 - 6\ln 2 = 3 + 6\ln 3$, so the average rate of change is
$$\frac{h(6) - h(2)}{6 - 2} = \frac{6\ln 3}{4} = \frac{3}{2}\ln 3.$$
$h'(4) = \dfrac{6}{4} = \dfrac{3}{2}$. Since $3 > e$, $\ln 3 > 1$, so $\dfrac{3}{2}\ln 3 > \dfrac{3}{2}$. The average rate of change is greater than $h'(4)$.

(c) Continuity at $x = 2$ with $a = 1$: $4 = 6\ln 2 + c$, so $c = 4 - 6\ln 2$. Then $h(2) = 4$.

From the left: $\displaystyle\lim_{x\to2^-}\frac{h(x) - h(2)}{x - 2} = \lim_{x\to2^-}\frac{x^2 - 4}{x - 2} = \lim_{x\to2^-}(x + 2) = 4$.

From the right: $\displaystyle\lim_{x\to2^+}\frac{h(x) - h(2)}{x - 2} = \lim_{x\to2^+}\frac{6\ln x - 6\ln 2}{x - 2} = \frac{d}{dx}(6\ln x)\Big|_{x=2} = 3$.

The one-sided limits of the difference quotient are $4$ and $3$, which are not equal, so $h'(2)$ does not exist for the earlier design.

(d) The tangent line at $x = p$ is $y = (6\ln p + c) + \dfrac{6}{p}(x - p)$. It passes through $(0, 0)$ when
$$0 = 6\ln p + c - 6, \quad\text{so}\quad 6\ln p = 6 - c = 3 + 6\ln 2.$$
Then $\ln p = \dfrac{1}{2} + \ln 2$, so $p = 2e^{1/2} = 2\sqrt{e}$. Since $1 < \sqrt{e} < 3$, $2 < p < 6$, so this point is on the curved piece. (The point of tangency is $(2\sqrt{e}, 6)$.)

**Answer:** (a) $a = \frac{3}{4}$, $c = 3 - 6\ln 2$; (b) $\frac{3}{2}\ln 3$, greater than $h'(4) = \frac{3}{2}$; (c) $c = 4 - 6\ln 2$, one-sided slopes $4$ and $3$; (d) $p = 2\sqrt{e}$.

**Scoring notes**

- In (a), the first point needs the slope condition $4a = 3$. The second point needs the continuity equation $4a = 6\ln 2 + c$; it can be earned with the student's own value of $a$ substituted correctly.
- In (b), the comparison point needs a reason that does not rely on a decimal approximation from a calculator; "$\ln 3 > 1$ because $3 > e$" is enough.
- In (c), saying only "there is a corner" earns no point; the two one-sided limits must be shown.
- In (d), an answer from using the lower piece $ax^2$ earns no points; the answer may be left as $2e^{1/2}$.
:::

:::rubric
a | $a = \dfrac{3}{4}$ from matching the derivatives at $x = 2$.
a | $c = 3 - 6\ln 2$ from continuity at $x = 2$.
b | Average rate of change $\dfrac{3}{2}\ln 3$ (or $\dfrac{h(6)-h(2)}{4}$ correctly evaluated).
b | "greater", with $h'(4) = \dfrac{3}{2}$ and the reason $\ln 3 > 1$.
c | $c = 4 - 6\ln 2$.
c | Both one-sided limits ($4$ and $3$) and the conclusion that they are unequal, so $h$ is not differentiable at $x = 2$.
d | Tangent line at $x = p$ with slope $\dfrac{6}{p}$.
d | Using $(0, 0)$ to get $6\ln p + c = 6$ (or an equivalent equation in $p$).
d | $p = 2\sqrt{e}$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Average rate of change on an interval | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 2 | Recognizing $\lim_{h\to0}$ form as $f'(a)$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 3 | Power, constant and sum rules (negative and fractional exponents) | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 4 | Estimating a derivative from a table | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 5 | Continuity versus differentiability of a piecewise function | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 6 | Constants that make a piecewise function differentiable | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 7 | Product rule with $\ln x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 8 | Quotient rule | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 9 | Tangent line with $\sin x$ and $\cos x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 10 | Horizontal tangent with $e^x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 11 | Derivatives of $\sec x$ and $\tan x$ with the product rule | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 12 | Product rule with a piecewise-linear graph | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 13 | Derivatives of $\csc x$ and $\cot x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 14 | Recognizing $\lim_{x\to a}$ form as $f'(a)$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 15 | Numerical derivative of a quotient | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 16 | Instantaneous rate equal to average rate (solve with calculator) | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 17 | Tangent line and its $x$-intercept | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 18 | Tangent line parallel to a given line | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 19 | Rate of change in context (radian mode) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 20 | Parallel tangent lines to two curves | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| FRQ 1 | Table estimate, interpretation with units, model derivative, tangent line, average vs instantaneous rate | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 2 | Product and quotient rules from a graph and a table; differentiability from the definition | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 3 | Product rule with $e^x$, horizontal tangents, limit-definition recognition, tangent lines through an outside point | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| FRQ 4 | Differentiability of a piecewise function, one-sided difference quotients, tangent line through the origin | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |

</div>
