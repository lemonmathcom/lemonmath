---
title: AP Calculus AB, Unit 5: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 5, khảo sát hàm số bằng đạo hàm: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 5](lesson:apcalc-ab-unit-5-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
Let $f(x) = x^3 + x$. What value of $c$ satisfies the conclusion of the Mean Value Theorem for $f$ on the interval $[0, 2]$?
A. $\sqrt{\dfrac{5}{3}}$
B. $1$
C. $\dfrac{2\sqrt{3}}{3}$
D. $\dfrac{4}{3}$
::key C
$\dfrac{f(2)-f(0)}{2-0} = \dfrac{10}{2} = 5$. Solve $f'(c) = 3c^2 + 1 = 5$: $c = \dfrac{2}{\sqrt{3}} = \dfrac{2\sqrt{3}}{3} \approx 1.15$, in $(0, 2)$. Choice A forgets the $+1$ in $f'$; B is the midpoint of the interval.

::mc TH
Let $f(x) = \dfrac{1}{x}$. What value of $c$ satisfies the conclusion of the Mean Value Theorem for $f$ on the interval $[1, 4]$?
A. $2$
B. $\dfrac{5}{2}$
C. $\dfrac{4\sqrt{3}}{3}$
D. $\dfrac{1}{2}$
::key A
$\dfrac{f(4)-f(1)}{4-1} = \dfrac{\frac14 - 1}{3} = -\dfrac{1}{4}$. Solve $-\dfrac{1}{c^2} = -\dfrac{1}{4}$: $c = 2$ (the root $c = -2$ is not in $(1, 4)$). Choice C divides by 4 instead of 3; B is the midpoint.

::mc TH
Let $f(x) = 3x^4 - 4x^3 - 12x^2 + 1$. On which of the following intervals is $f$ decreasing?
A. $(-1, 0)$ and $(2, \infty)$
B. $(-\infty, -1)$ and $(0, 2)$
C. $(-1, 2)$
D. $(-\infty, 0)$ only
::key B
$f'(x) = 12x^3 - 12x^2 - 24x = 12x(x-2)(x+1)$, which is negative on $(-\infty, -1)$ and $(0, 2)$. Choice A lists the intervals where $f$ is increasing.

::mc TH
Let $f(x) = x^3 e^{-x}$. On which of the following intervals is $f$ decreasing?
A. $(0, 3)$
B. $(-\infty, 3)$
C. $(-\infty, 0)$ and $(3, \infty)$
D. $(3, \infty)$ only
::key D
$f'(x) = 3x^2e^{-x} - x^3e^{-x} = x^2(3 - x)e^{-x}$. Since $x^2 e^{-x} \ge 0$, $f'(x) < 0$ only for $x > 3$. Choice C wrongly treats the factor $x^2$ as changing sign at $0$.

::mc VD
The derivative of a function $f$ is $f'(x) = x(x-3)^2(x+5)$. At which values of $x$ does $f$ have a relative maximum?
A. $x = -5$ only
B. $x = 0$ only
C. $x = -5$ and $x = 3$
D. $x = 0$ and $x = 3$
::key A
$f'$ changes from positive to negative only at $x = -5$. At $x = 0$, $f'$ changes from negative to positive (relative minimum); at $x = 3$ the factor $(x-3)^2$ does not change sign, so $f'$ stays positive.

::mc VD
The derivative of a function $f$ is $f'(x) = (x+4)^2(x-1)^3(x-6)$. At which values of $x$ does $f$ have a relative minimum?
A. $x = 1$ only
B. $x = -4$ and $x = 6$
C. $x = 6$ only
D. $x = -4$, $x = 1$ and $x = 6$
::key C
$f'$ is positive on $(-\infty, -4)$ and $(-4, 1)$, negative on $(1, 6)$ and positive on $(6, \infty)$. It changes from negative to positive only at $x = 6$. At $x = 1$ it changes from positive to negative (relative maximum); at $x = -4$ there is no sign change.

::mc VD
What is the absolute minimum value of $f(x) = x^3 - 3x^2 - 9x + 4$ on the closed interval $[-2, 4]$?
A. $2$
B. $-16$
C. $9$
D. $-23$
::key D
$f'(x) = 3(x-3)(x+1)$. Candidates: $f(-2) = 2$, $f(-1) = 9$, $f(3) = -23$, $f(4) = -16$. The minimum is $-23$. Choices A and B are the endpoint values; C is the absolute maximum value.

::mc VD
What is the absolute maximum value of $f(x) = 2x^3 + 3x^2 - 12x + 1$ on the closed interval $[-1, 3]$?
A. $21$
B. $46$
C. $14$
D. $-6$
::key B
$f'(x) = 6(x+2)(x-1)$; only $x = 1$ is in $[-1, 3]$. Candidates: $f(-1) = 14$, $f(1) = -6$, $f(3) = 46$. The maximum is $46$, at the right endpoint. Choice A is $f(-2)$, but $x = -2$ is not in the interval.

::mc TH
On which interval is the graph of $f(x) = xe^{-x}$ concave down?
A. $(2, \infty)$
B. $(-\infty, 2)$
C. $(-\infty, 1)$
D. $(1, \infty)$
::key B
$f'(x) = (1-x)e^{-x}$ and $f''(x) = (x-2)e^{-x}$, which is negative for $x < 2$. Choice C uses the sign of $f'$ (where $f$ is increasing).

::mc TH
On which interval is the graph of $f(x) = x^2 \ln x$, $x > 0$, concave down?
A. $\left(0, e^{-3/2}\right)$
B. $\left(e^{-3/2}, \infty\right)$
C. $\left(0, e^{-1/2}\right)$
D. $\left(e^{-1/2}, \infty\right)$
::key A
$f'(x) = 2x\ln x + x$ and $f''(x) = 2\ln x + 3$, which is negative when $\ln x < -\frac32$, that is $0 < x < e^{-3/2}$. Choice C solves $f'(x) < 0$ instead.

::mc VD
The second derivative of a function $f$ is $f''(x) = x^3(x+2)^2(x-1)(x-5)(x-7)^4$. How many points of inflection does the graph of $f$ have?
A. 2
B. 4
C. 5
D. 3
::key D
$f''$ changes sign only at the zeros of odd multiplicity: $x = 0$ (power 3), $x = 1$ and $x = 5$. At $x = -2$ and $x = 7$ the even powers do not change sign. Choice C counts every zero of $f''$.

::mc VD
The second derivative of a function $f$ is $f''(x) = (x-3)^5(x+1)^2(x^2+4)$. How many points of inflection does the graph of $f$ have?
A. 0
B. 2
C. 1
D. 4
::key C
$(x+1)^2 \ge 0$ and $x^2 + 4 > 0$, so $f''$ changes sign only at $x = 3$ (odd power 5). Choice B also counts $x = -1$, where $f''$ does not change sign.

::mc VD
The function $f$ is differentiable on $[-2, 5]$. The graph of its derivative $f'$ consists of line segments joining the points $(-2, -3)$, $(0, 3)$, $(2, -1)$, $(3, 1)$ and $(5, 1)$. At which values of $x$ in the open interval $(-2, 5)$ does $f$ have a relative minimum?
A. $x = -1$ and $x = 2.5$
B. $x = 1.5$ only
C. $x = 2$ only
D. $x = -1$ only
::key A
$f'(x) = 0$ at $x = -1$, $x = 1.5$ and $x = 2.5$. $f'$ changes from negative to positive at $x = -1$ and $x = 2.5$ (relative minima); at $x = 1.5$ it changes from positive to negative (relative maximum). Choice C is where $f'$ has a relative minimum (an inflection point of $f$), not where $f$ does.

::mc VD
The function $f$ is differentiable on $[-4, 5]$. The graph of its derivative $f'$ consists of line segments joining the points $(-4, -1)$, $(-2, 3)$, $(1, -3)$, $(3, 1)$ and $(5, -1)$. At which values of $x$ in the open interval $(-4, 5)$ does $f$ have a relative maximum?
A. $x = -3.5$ and $x = 2.5$
B. $x = -0.5$ and $x = 4$
C. $x = -2$ and $x = 3$
D. $x = -0.5$ only
::key B
$f'(x) = 0$ at $x = -3.5$, $-0.5$, $2.5$ and $4$. $f'$ changes from positive to negative at $x = -0.5$ and $x = 4$. Choice A gives the relative minima; choice C gives the relative maxima of $f'$.

::mc TH
Let $f(x) = x^3 - 12x + 5$. What is the relative minimum value of $f$?
A. $21$
B. $2$
C. $-11$
D. $5$
::key C
$f'(x) = 3(x-2)(x+2)$, $f''(x) = 6x$. $f'(2) = 0$ and $f''(2) = 12 > 0$, so the relative minimum value is $f(2) = 8 - 24 + 5 = -11$. Choice A is the relative maximum value $f(-2)$; B is the $x$-value, not the value of $f$.

::mc TH
Let $f(x) = x^4 - 4x^3 + 10$. What is the relative minimum value of $f$?
A. $10$
B. $-27$
C. $3$
D. $-17$
::key D
$f'(x) = 4x^3 - 12x^2 = 4x^2(x-3)$, $f''(x) = 12x^2 - 24x$. $f''(3) = 36 > 0$, so $f(3) = 81 - 108 + 10 = -17$ is a relative minimum. At $x = 0$, $f''(0) = 0$ (test fails) and $f'$ is negative on both sides, so there is no extremum there (choice A). Choice B drops the constant 10.

::mc VD
A function $f$ satisfies $f'(x) < 0$ and $f''(x) > 0$ for all $x$. Which of the following lists could be values of $f$?
A. $f(1)=10,\ f(2)=6,\ f(3)=3,\ f(4)=1$
B. $f(1)=10,\ f(2)=9,\ f(3)=7,\ f(4)=4$
C. $f(1)=1,\ f(2)=3,\ f(3)=6,\ f(4)=10$
D. $f(1)=1,\ f(2)=5,\ f(3)=8,\ f(4)=10$
::key A
$f' < 0$ means the values decrease; $f'' > 0$ means the decreases get smaller. In A the changes are $-4, -3, -2$. Choice B is decreasing but concave down; C is concave up but increasing.

::mc VD
A function $f$ satisfies $f'(x) < 0$ and $f''(x) < 0$ for all $x$. Which of the following lists could be values of $f$?
A. $f(0)=5,\ f(2)=2,\ f(4)=0,\ f(6)=-1$
B. $f(0)=-1,\ f(2)=2,\ f(4)=4,\ f(6)=5$
C. $f(0)=5,\ f(2)=4,\ f(4)=2,\ f(6)=-1$
D. $f(0)=-1,\ f(2)=0,\ f(4)=2,\ f(6)=5$
::key C
$f' < 0$ and $f'' < 0$: the values decrease by larger and larger amounts. In C the changes are $-1, -2, -3$. Choice A is decreasing but concave up (changes $-3, -2, -1$).

::mc VD
An animal shelter has 240 meters of fencing to build a rectangular dog run. Two more fences, each parallel to one pair of sides of the rectangle, divide the run into three pens. All 240 meters are used for the outer boundary and the two dividers. What is the largest total area, in square meters, that the dog run can have?
A. 1200
B. 1800
C. 2400
D. 3600
::key B
With $W$ the length of the sides parallel to the dividers and $L$ the other side, $2L + 4W = 240$, so $L = 120 - 2W$ and $A = W(120 - 2W)$. $A'(W) = 120 - 4W = 0$ gives $W = 30$, $L = 60$, and $A'' = -4 < 0$, so the maximum area is $1800$ m². Choice C uses only one divider ($2L + 3W = 240$); D ignores the dividers.

::mc VD
A plant nursery will fence a rectangular storage yard along a straight river; no fence is needed along the river. The side parallel to the river costs 8 dollars per meter of fence, and each of the two sides perpendicular to the river costs 4 dollars per meter. The nursery can spend 960 dollars on fencing. What is the largest area, in square meters, that the yard can have?
A. 1800
B. 7200
C. 4800
D. 3600
::key D
With $x$ the length of each perpendicular side and $y$ the parallel side, $8y + 4(2x) = 960$, so $y = 120 - x$ and $A = x(120 - x)$. $A' = 120 - 2x = 0$ gives $x = 60$, $y = 60$, and $A'' = -2 < 0$, so the maximum area is $3600$ m². Choice B counts the cost of only one perpendicular side.

::mc VD
At which points on the curve $4x^2 + 2xy + y^2 = 12$ is the tangent line horizontal?
A. $(2, -2)$ and $(-2, 2)$
B. $(\sqrt{3}, 0)$ and $(-\sqrt{3}, 0)$
C. $(0, 2\sqrt{3})$ and $(0, -2\sqrt{3})$
D. $(1, -4)$ and $(-1, 4)$
::key D
$\dfrac{dy}{dx} = -\dfrac{8x + 2y}{2x + 2y} = -\dfrac{4x + y}{x + y}$. A horizontal tangent needs $y = -4x$; then $4x^2 - 8x^2 + 16x^2 = 12x^2 = 12$, so $x = \pm 1$: $(1, -4)$ and $(-1, 4)$ (there $x + y = \mp 3 \ne 0$). Choice A sets the denominator equal to 0 (vertical tangents); B and C are intercepts.

::mc VD
At which points on the curve $x^2 - 6xy + 10y^2 = 4$ is the tangent line horizontal?
A. $(6, 2)$ and $(-6, -2)$
B. $(2, 6)$ and $(-2, -6)$
C. $(2, 0)$ and $(-2, 0)$
D. $\left(0, \dfrac{\sqrt{10}}{5}\right)$ and $\left(0, -\dfrac{\sqrt{10}}{5}\right)$
::key A
$\dfrac{dy}{dx} = -\dfrac{2x - 6y}{20y - 6x}$. A horizontal tangent needs $x = 3y$; then $9y^2 - 18y^2 + 10y^2 = y^2 = 4$, so $y = \pm 2$: $(6, 2)$ and $(-6, -2)$ (there $20y - 6x = \pm 4 \ne 0$). The points in B are not on the curve; C and D are intercepts.

::mc VD
The function $f$ is differentiable for all real numbers. Selected values of $f$ are shown below.

| $x$ | $-1$ | 2 | 3 | 7 |
|---|---|---|---|---|
| $f(x)$ | 4 | $-2$ | 6 | 6 |

Which of the following must be true?
A. $f'(c) = 0$ for some $c$ in $(-1, 2)$
B. $f(c) = 7$ for some $c$ in $(-1, 7)$
C. $f'(c) = 8$ for some $c$ in $(2, 3)$
D. $f'(c) = -1$ for some $c$ in $(2, 7)$
::key C
$f$ is differentiable (so continuous) on $[2, 3]$, so by the MVT $f'(c) = \dfrac{6 - (-2)}{3 - 2} = 8$ for some $c$ in $(2, 3)$. A would need equal values at $x = -1$ and $x = 2$; nothing forces $f$ to reach 7; and $f$ could have $f' \ge 0$ on all of $(2, 7)$, so D need not hold.

::mc VD
The function $g$ is differentiable for all real numbers. Selected values of $g$ are shown below.

| $x$ | 0 | 3 | 4 | 8 |
|---|---|---|---|---|
| $g(x)$ | 5 | 5 | 1 | 9 |

Which of the following must be true?
A. $g'(c) = 4$ for some $c$ in $(3, 4)$
B. $g'(c) = 2$ for some $c$ in $(4, 8)$
C. $g(c) = 0$ for some $c$ in $(0, 8)$
D. $g'(c) = 0$ for some $c$ in $(4, 8)$
::key B
$g$ is differentiable (so continuous) on $[4, 8]$, so by the MVT $g'(c) = \dfrac{9 - 1}{8 - 4} = 2$ for some $c$ in $(4, 8)$. On $(3, 4)$ the MVT gives $g'(c) = -4$, not $4$ (choice A, sign slip); nothing forces $g$ to reach 0; and $g$ could be increasing on all of $(4, 8)$.

::mc VD
The derivative of a function $f$ is $f'(x) = x^3 e^{-x}$. At which values of $x$ does the graph of $f$ have a point of inflection?
A. $x = 0$ only
B. $x = 3$ only
C. $x = 0$ and $x = 3$
D. The graph of $f$ has no point of inflection.
::key B
$f''(x) = 3x^2e^{-x} - x^3e^{-x} = x^2(3 - x)e^{-x}$. The factor $x^2$ does not change sign at $0$, so $f''$ changes sign only at $x = 3$. Choice C counts $x = 0$, where $f''$ is $0$ but does not change sign.

::mc VD
The derivative of a function $f$ is $f'(x) = xe^{-x^2}$. At which values of $x$ does the graph of $f$ have a point of inflection?
A. $x = 0$ only
B. $x = -\dfrac{1}{2}$ and $x = \dfrac{1}{2}$
C. $x = 0$, $x = -\dfrac{\sqrt{2}}{2}$ and $x = \dfrac{\sqrt{2}}{2}$
D. $x = -\dfrac{\sqrt{2}}{2}$ and $x = \dfrac{\sqrt{2}}{2}$
::key D
$f''(x) = e^{-x^2} - 2x^2e^{-x^2} = (1 - 2x^2)e^{-x^2}$, which changes sign at $x = \pm\dfrac{1}{\sqrt{2}} = \pm\dfrac{\sqrt{2}}{2}$. Choice A uses the zero of $f'$; choice B solves $1 - 4x^2 = 0$ (a slip in the derivative of $e^{-x^2}$).

::mc VDC
What is the minimum distance between the point $(4, 0)$ and the curve $y = \sqrt{2x}$?
A. $\sqrt{7}$
B. $7$
C. $\sqrt{6}$
D. $3$
::key A
Minimize $S(x) = (x-4)^2 + (\sqrt{2x})^2 = (x-4)^2 + 2x$ for $x \ge 0$. $S'(x) = 2(x - 4) + 2 = 0$ gives $x = 3$, $S(3) = 7$ (smaller than $S(0) = 16$), so the distance is $\sqrt{7}$. Choice B forgets the square root; C is the $y$-coordinate of the closest point.

::mc VDC
What is the minimum distance between the point $(0, 3)$ and the curve $y = \dfrac{x^2}{2}$?
A. $3$
B. $5$
C. $\sqrt{5}$
D. $2$
::key C
Minimize $S(x) = x^2 + \left(\frac{x^2}{2} - 3\right)^2$. $S'(x) = 2x + 2\left(\frac{x^2}{2} - 3\right)x = x(x^2 - 4) = 0$ gives $x = 0$ or $x = \pm 2$. $S(0) = 9$ and $S(\pm 2) = 4 + 1 = 5$, so the minimum distance is $\sqrt{5}$. Choice A is the distance to the vertex $(0, 0)$, which is the relative maximum of $S$ at $x = 0$; B forgets the square root.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
The derivative of a function $f$ is $f'(x) = e^{0.25x} - x$. On the open interval $0 < x < 10$, at what value of $x$ does $f$ have a relative minimum?
A. 1.430
B. 5.545
C. 8.613
D. 4.000
::key C
$f'(x) = 0$ at $x = 1.430$ and $x = 8.613$. $f'$ changes from negative to positive at $x = 8.613$ (relative minimum). Choice A is the relative maximum; B is where $f'$ is smallest ($f''(x) = 0.25e^{0.25x} - 1 = 0$).

::mc VD
The derivative of a function $f$ is $f'(x) = 3\ln(x+1) - x - 0.5$. On the open interval $0 < x < 8$, at what value of $x$ does $f$ have a relative maximum?
A. 4.745
B. 0.310
C. 2.000
D. 5.711
::key A
$f'(x) = 0$ at $x = 0.310$ and $x = 4.745$. $f'$ changes from positive to negative at $x = 4.745$ (relative maximum). Choice B is the relative minimum; C is where $f''(x) = \frac{3}{x+1} - 1 = 0$; D drops the $-0.5$.

::mc VD
Let $f(x) = x\ln x$. What value of $c$ in the open interval $(1, 4)$ satisfies the conclusion of the Mean Value Theorem for $f$ on $[1, 4]$?
A. 2.500
B. 1.848
C. 2.263
D. 2.336
::key D
The average rate of change is $\dfrac{4\ln 4 - 0}{3} \approx 1.848$. Solve $f'(c) = \ln c + 1 = 1.848$: $c = 2.336$. Choice B is the average rate itself; C solves $f(c) = 1.848$; A is the midpoint.

::mc VD
Let $f(x) = 2\sin x$. What value of $c$ in the open interval $(0, 2)$ satisfies the conclusion of the Mean Value Theorem for $f$ on $[0, 2]$?
A. 0.909
B. 1.099
C. 0.472
D. 1.000
::key B
The average rate of change is $\dfrac{2\sin 2 - 0}{2} = \sin 2 \approx 0.909$. Solve $f'(c) = 2\cos c = 0.909$: $c = 1.099$ (the only solution in $(0, 2)$, since $\cos$ is decreasing there). Choice C solves $f(c) = 0.909$; A is the average rate itself.

::mc VD
The derivative of a function $f$ is $f'(x) = e^{-0.5x} + \cos x$. On the open interval $0 < x < 5$, at what value of $x$ does the graph of $f$ have a point of inflection?
A. 3.241
B. 1.956
C. 3.142
D. 4.613
::key A
$f''(x) = -0.5e^{-0.5x} - \sin x$ is zero at $x = 3.241$ in $(0, 5)$ and changes from negative to positive there. Choices B and D are where $f'(x) = 0$ (relative extrema of $f$); C is only where $\sin x = 0$.

::mc VD
The derivative of a function $f$ is $f'(x) = x\sin x$. On the open interval $0 < x < 3.5$, at what value of $x$ does the graph of $f$ have a point of inflection?
A. 3.142
B. 1.571
C. 2.029
D. 0.860
::key C
$f''(x) = \sin x + x\cos x$ is zero at $x = 2.029$ in $(0, 3.5)$ and changes from positive to negative there. Choice A is where $f'(x) = 0$ (a relative extremum of $f$); D solves $\cos x - x\sin x = 0$ (wrong product rule).

::mc VDC
The number of visitors inside a science museum, in hundreds of people, is modeled by $V(t) = 4 + 3\sin(0.8t) + 0.2t$, where $t$ is measured in hours after the museum opens and $0 \le t \le 10$. What is the maximum number of visitors, in hundreds, during this time interval?
A. 8.968
B. 7.403
C. 2.168
D. 8.974
::key D
$V'(t) = 2.4\cos(0.8t) + 0.2 = 0$ at $t = 2.068$, $5.786$ and $9.922$. Candidates: $V(0) = 4$, $V(2.068) = 7.403$, $V(5.786) = 2.168$, $V(9.922) = 8.974$, $V(10) = 8.968$. The maximum is $8.974$ hundred visitors. Choice A is the endpoint value, which is close but smaller.

::mc VDC
The temperature of a server room, in degrees Celsius, is modeled by $T(t) = 22 + 1.2\cos(0.5t) + 0.1t$, where $t$ is measured in hours and $0 \le t \le 12$. What is the minimum temperature of the room, in degrees Celsius, during this time interval?
A. 20.800
B. 21.412
C. 23.200
D. 24.352
::key B
$T'(t) = -0.6\sin(0.5t) + 0.1 = 0$ at $t = 0.335$ and $t = 5.948$. Candidates: $T(0) = 23.2$, $T(0.335) = 23.217$, $T(5.948) = 21.412$, $T(12) = 24.352$. The minimum is $21.412$ °C. Choice A ignores the $0.1t$ term ($22 - 1.2$); D is the maximum.

::mc VDC
A rectangle in the first quadrant has one vertex at the origin, two sides on the coordinate axes, and the vertex opposite the origin on the graph of $y = 5 - e^{x}$. What is the maximum possible area of the rectangle?
A. 4.587
B. 2.294
C. 0.944
D. 2.429
::key B
The area is $A(x) = x(5 - e^x)$ for $0 < x < \ln 5$. $A'(x) = 5 - e^x - xe^x = 0$ at $x = 0.944$, and $A(0.944) = 2.294$. Choice A doubles the area (as if the rectangle were symmetric about the $y$-axis); C is the $x$-value; D is the height.

::mc VDC
A rectangle has its base on the $x$-axis and its two upper vertices on the graph of $y = 1 + \cos x$, where $-\pi \le x \le \pi$. What is the maximum possible area of the rectangle?
A. 1.648
B. 1.307
C. 6.283
D. 3.296
::key D
With upper vertices at $(\pm x, 1 + \cos x)$, $A(x) = 2x(1 + \cos x)$ for $0 < x < \pi$. $A'(x) = 2(1 + \cos x) - 2x\sin x = 0$ at $x = 1.307$, and $A(1.307) = 3.296$. Choice A forgets the factor 2; C is the area of the whole region under the arch ($2\pi$).

::mc VDC
The derivative of a function $f$ is $f'(x) = 2\cos x + 0.3x$. On which open interval in $0 < x < 8$ is $f$ both decreasing and concave up?
A. $(1.852, 2.991)$
B. $(4.058, 6.434)$
C. $(2.991, 4.058)$
D. $(0, 0.151)$
::key C
$f'(x) < 0$ on $(1.852, 4.058)$. $f''(x) = -2\sin x + 0.3 > 0$ where $\sin x < 0.15$: $(0, 0.151)$ and $(2.991, 6.434)$. Both hold on $(2.991, 4.058)$. Choice A is decreasing but concave down; B is concave up but increasing.

::mc VDC
The derivative of a function $f$ is $f'(x) = 4\ln(x+1) - x$. On which open interval in $0 < x < 10$ is $f$ both increasing and concave down?
A. $(3.000, 9.347)$
B. $(0, 3.000)$
C. $(9.347, 10)$
D. $(0, 9.347)$
::key A
$f'(x) > 0$ on $(0, 9.347)$ (zeros of $f'$ at $0$ and $9.347$). $f''(x) = \dfrac{4}{x+1} - 1 < 0$ for $x > 3$. Both hold on $(3, 9.347)$. Choice B is increasing but concave up; C is decreasing.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
The concentration of carbon dioxide in a classroom, in hundreds of parts per million (ppm), is modeled by

$$K(t) = 4 + 3te^{-0.3t} + 0.7\cos(1.5t),$$

where $t$ is measured in hours after 8 a.m. and $0 \le t \le 8$.

(a) Find $K'(2)$. Using correct units, explain the meaning of $K'(2)$ in the context of the problem. [2 points]

(b) Find the average rate of change of $K$ over the interval $0 \le t \le 4$. Must there be a time $t$, $0 < t < 4$, at which $K'(t)$ equals this average rate of change? Justify your answer. [2 points]

(c) Find the absolute minimum concentration of carbon dioxide in the classroom for $0 \le t \le 8$, and the time at which it occurs. Justify your answer. [3 points]

(d) At what time $t$, $0 \le t \le 8$, is the concentration decreasing most rapidly? Justify your answer. [2 points]

::solution
(a) $K'(2) = 0.510$ (calculator). At 10 a.m. ($t = 2$), the concentration of carbon dioxide in the classroom is increasing at a rate of 0.510 hundred ppm per hour (51.0 ppm per hour).

(b) $\dfrac{K(4) - K(0)}{4 - 0} = \dfrac{8.286 - 4.7}{4} = 0.897$ hundred ppm per hour.
Yes. $K$ is differentiable on $[0, 4]$, so it is continuous on $[0, 4]$ and differentiable on $(0, 4)$. By the Mean Value Theorem there is a time $c$ in $(0, 4)$ with $K'(c) = 0.897$. (Such times are $t = 0.756$, $t = 2.427$ and $t = 3.456$; finding them is not required.)

(c) $K'(t) = 0$ at $t = 4.065$ and $t = 6.548$.

| $t$ | 0 | 4.065 | 6.548 | 8 |
|---|---|---|---|---|
| $K(t)$ | 4.7 | 8.290 | 6.109 | 6.768 |

$K$ is continuous on $[0, 8]$, so by the Extreme Value Theorem it has an absolute minimum there, at a critical point or an endpoint. By the Candidates Test, the absolute minimum concentration is 4.7 hundred ppm (470 ppm), at $t = 0$ (8 a.m.).

(d) The concentration decreases most rapidly where $K'(t)$ has its least value on $[0, 8]$. $K'$ can have its minimum only at an endpoint or where $K''(t) = 0$: $K''(t) = 0$ at $t = 1.457$, $t = 2.966$, $t = 5.269$ and $t = 7.339$.

| $t$ | 0 | 1.457 | 2.966 | 5.269 | 7.339 | 8 |
|---|---|---|---|---|---|---|
| $K'(t)$ | 3 | 0.233 | 1.150 | $-1.407$ | 0.651 | 0.182 |

The least value of $K'(t)$ is $-1.407$, so the concentration is decreasing most rapidly at $t = 5.269$ hours.

**Answer:** (a) $0.510$ hundred ppm/hr, increasing; (b) $0.897$, yes by MVT; (c) 4.7 hundred ppm at $t = 0$; (d) $t = 5.269$.

**Scoring notes**

- In (a), "the rate of change is 0.510" without saying the concentration is increasing (or changing) at 0.510 hundred ppm per hour at $t = 2$ does not earn the meaning point. An answer of 51.0 ppm per hour is also correct.
- In (b), naming the MVT without any hypothesis does not earn the second point.
- In (c), the interior value $6.109$ at $t = 6.548$ is only a relative minimum; giving it as the answer earns at most the first two points. The answer 4.7 needs the comparison with all candidates.
- In (d), choosing $t = 5.269$ only because $K''(5.269) = 0$, without comparing the values of $K'$ (including the endpoints), does not earn the second point.
:::

:::rubric
a | $K'(2) = 0.510$
a | The meaning: concentration increasing at 0.510 hundred ppm per hour at time $t = 2$ (units and time both needed).
b | The average rate of change $0.897$
b | "yes" with the Mean Value Theorem and its hypothesis ($K$ is differentiable, hence continuous, on the interval).
c | Considering $K'(t) = 0$
c | Identifying the candidates (the interior critical points and both endpoints)
c | The answer 4.7 at $t = 0$ with a Candidates Test justification.
d | Considering $K''(t) = 0$ (or the minimum of $K'$) together with the endpoints
d | $t = 5.269$ with justification comparing the values of $K'$.
:::

:::exercise (9 points), calculator allowed
A shipping company builds closed wooden crates with a square base and a lid. Each crate must hold 4 cubic meters. Material for the base costs 10 dollars per square meter, material for the lid costs 6 dollars per square meter, and material for the four sides costs 4 dollars per square meter. Let $x$ be the side length of the base and $h$ the height of the crate, both in meters.

(a) Show that the cost of the materials for one crate, in dollars, is $C(x) = 16x^2 + \dfrac{64}{x}$. [2 points]

(b) Find the value of $x$ that minimizes $C(x)$ for $x > 0$. Justify that your answer gives an absolute minimum. [3 points]

(c) Find the minimum cost of the materials and the height of the crate that has this cost. Indicate units of measure. [2 points]

(d) To fit the company's forklifts, the side of the base must be at least 1.5 meters, so $x \ge 1.5$. Find the minimum cost of the materials under this requirement. Justify your answer. [2 points]

::solution
(a) The volume is $x^2 h = 4$, so $h = \dfrac{4}{x^2}$. The base and the lid each have area $x^2$ and cost $10x^2 + 6x^2 = 16x^2$. The four sides, each of area $xh$, cost $4 \cdot 4xh = 16x \cdot \dfrac{4}{x^2} = \dfrac{64}{x}$. So $C(x) = 16x^2 + \dfrac{64}{x}$.

(b) $C'(x) = 32x - \dfrac{64}{x^2}$. $C'(x) = 0$ when $x^3 = 2$, so $x = 1.260$ m.
$C''(x) = 32 + \dfrac{128}{x^3} > 0$ for all $x > 0$, so $C$ is concave up on $(0, \infty)$ and $x = 1.260$ is its only critical point. Therefore $C$ has an absolute minimum at $x = 1.260$. (Equivalently: $C'(x) < 0$ for $0 < x < 1.260$ and $C'(x) > 0$ for $x > 1.260$.)

(c) $C(1.260) = 76.195$ dollars. The height is $h = \dfrac{4}{(1.260)^2} = 2.520$ meters.

(d) From (b), $C'(x) > 0$ for $x > 1.260$, so $C$ is increasing on $[1.5, \infty)$. The minimum for $x \ge 1.5$ therefore occurs at $x = 1.5$: $C(1.5) = 16(2.25) + \dfrac{64}{1.5} = 36 + 42.667 = 78.667$ dollars.

**Answer:** (b) $x = 1.260$ m; (c) 76.195 dollars, height 2.520 m; (d) 78.667 dollars at $x = 1.5$.

**Scoring notes**

- In (a), a "show that" part must show where both $16x^2$ and $64/x$ come from; writing only the final formula earns no points. Forgetting the lid gives $10x^2$ and earns only the first point.
- In (b), "$C''(1.260) > 0$, so relative minimum" alone earns the justification point only if the response also says that $x = 1.260$ is the only critical point on $x > 0$.
- In (c), $C(1.25992\ldots) = 76.195$; using the rounded value $x = 1.26$ gives $76.195$ as well.
- In (d), the answer 76.195 dollars earns no points: $x = 1.260$ is not allowed.
:::

:::rubric
a | $h = 4/x^2$ from the volume
a | The cost of the sides $4 \cdot 4xh$ leading to $64/x$ (the base and lid term $16x^2$ must appear).
b | $C'(x)$
b | $x = 1.260$
b | A justification of the absolute minimum (only critical point with $C'' > 0$, or the sign change of $C'$ from negative to positive with $x = 1.260$ the only critical point on $x > 0$).
c | The minimum cost 76.195 dollars
c | The height 2.520 meters. This part asks for units: if units are missing or wrong on either answer, one point is lost in total for (c) (not one point per answer).
d | Stating that $C$ is increasing on $[1.5, \infty)$ (because $C'(x) > 0$ there)
d | The minimum cost 78.667 dollars at $x = 1.5$.
:::

:::exercise (9 points), no calculator
The function $f$ is differentiable on the closed interval $[-3, 6]$. The graph of its derivative $f'$ consists of four line segments joining the points $(-3, 3)$, $(0, -3)$, $(2, 1)$, $(4, 1)$ and $(6, -3)$. The graph of $f'$ meets the $x$-axis at $x = -1.5$, $x = 1.5$ and $x = 4.5$.

| $x$ | $-3$ | $-1.5$ | $0$ | $1.5$ | $2$ | $4$ | $4.5$ | $6$ |
|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | $3$ | $0$ | $-3$ | $0$ | $1$ | $1$ | $0$ | $-3$ |

(a) Find the $x$-coordinates of all points in the open interval $(-3, 6)$ at which $f$ has a relative minimum and at which $f$ has a relative maximum. Justify your answers. [3 points]

(b) Find all open intervals on which the graph of $f$ is concave up. Justify your answer. [2 points]

(c) Let $g(x) = f(x) + x$. Find the $x$-coordinates of all points in the open interval $(-3, 6)$ at which $g$ has a relative maximum. Justify your answer. [2 points]

(d) Is there a value $c$, $-3 < c < 2$, for which $f''(c) = -\dfrac{2}{5}$? Justify your answer. [2 points]

::solution
(a) $f$ has relative maxima at $x = -1.5$ and $x = 4.5$, because $f'$ changes from positive to negative at each of these values.
$f$ has a relative minimum at $x = 1.5$, because $f'$ changes from negative to positive there.

(b) The graph of $f$ is concave up on $(0, 2)$, because $f'$ is increasing on this interval (the segment of the graph of $f'$ from $x = 0$ to $x = 2$ has slope $2$). On $(2, 4)$, $f'$ is constant ($f'' = 0$), so the graph of $f$ is a line segment there and is not concave up; on $(-3, 0)$ and $(4, 6)$, $f'$ is decreasing.

(c) $g'(x) = f'(x) + 1$, so $g'(x) = 0$ where $f'(x) = -1$.
On $[-3, 0]$: $f'(x) = 3 - 2(x + 3) = -1$ gives $x = -1$.
On $[0, 2]$: $f'(x) = -3 + 2x = -1$ gives $x = 1$.
On $[2, 4]$: $f'(x) = 1 \ne -1$.
On $[4, 6]$: $f'(x) = 1 - 2(x - 4) = -1$ gives $x = 5$.
$g'(x) = f'(x) + 1$ changes from positive to negative at $x = -1$ and at $x = 5$, so $g$ has relative maxima at $x = -1$ and $x = 5$. (At $x = 1$, $g'$ changes from negative to positive, a relative minimum.)

(d) No. On $(-3, 0)$, $f''(x) = -2$ (slope of the segment from $(-3, 3)$ to $(0, -3)$); on $(0, 2)$, $f''(x) = 2$; and $f''(0)$ does not exist because the graph of $f'$ has a corner at $x = 0$. So $f''(c)$ is never $-\frac{2}{5}$ on $(-3, 2)$.
Note: $\dfrac{f'(2) - f'(-3)}{2 - (-3)} = \dfrac{1 - 3}{5} = -\dfrac{2}{5}$, but the Mean Value Theorem cannot be applied to $f'$ on $[-3, 2]$, because $f'$ is not differentiable at $x = 0$.

**Answer:** (a) relative maxima at $x = -1.5, 4.5$; relative minimum at $x = 1.5$; (b) $(0, 2)$; (c) $x = -1$ and $x = 5$; (d) no.

**Scoring notes**

- In (a), "$f'(x) = 0$" alone is not a justification; the sign change of $f'$ must be stated.
- In (b), "$f'' > 0$" is accepted as justification; "$f' > 0$" is not. Including $(2, 4)$ loses the interval point. The interval may be written $[0, 2]$.
- In (c), including $x = 1$ as a relative maximum loses the second point.
- In (d), "yes, by the Mean Value Theorem" earns no points.
:::

:::rubric
a | The relative maxima at $x = -1.5$ and $x = 4.5$
a | The relative minimum at $x = 1.5$
a | The justification using the sign change of $f'$.
b | The interval $(0, 2)$
b | The justification ($f'$ increasing).
c | $g'(x) = f'(x) + 1$ (or for considering $f'(x) = -1$)
c | $x = -1$ and $x = 5$ with the justification that $g'$ changes from positive to negative.
d | Identifying $f''(x) = -2$ on $(-3, 0)$ and $f''(x) = 2$ on $(0, 2)$, or for computing $\frac{f'(2) - f'(-3)}{5} = -\frac{2}{5}$ and noting $f'$ is not differentiable at $x = 0$
d | The answer "no" with a correct explanation.
:::

:::exercise (9 points), no calculator
Consider the curve given by $x^2 - 4xy + 5y^2 = 4$.

(a) Show that $\dfrac{dy}{dx} = \dfrac{2y - x}{5y - 2x}$. [2 points]

(b) Find all points on the curve at which the tangent line is horizontal. [2 points]

(c) Find all points on the curve at which the tangent line is vertical. [2 points]

(d) Let $y = f(x)$ be the function, defined near $x = -4$, whose graph is the part of the curve that contains the point $(-4, -2)$. Determine whether $f$ has a relative minimum, a relative maximum, or neither at $x = -4$. Justify your answer. [3 points]

::solution
(a) Differentiate implicitly with respect to $x$:
$2x - 4y - 4x\dfrac{dy}{dx} + 10y\dfrac{dy}{dx} = 0$, so $(10y - 4x)\dfrac{dy}{dx} = 4y - 2x$ and $\dfrac{dy}{dx} = \dfrac{4y - 2x}{10y - 4x} = \dfrac{2y - x}{5y - 2x}$.

(b) A horizontal tangent needs $2y - x = 0$ (with $5y - 2x \ne 0$). Substitute $x = 2y$: $4y^2 - 8y^2 + 5y^2 = y^2 = 4$, so $y = \pm 2$. The points are $(4, 2)$ and $(-4, -2)$; at these points $5y - 2x = \pm 2 \ne 0$.

(c) A vertical tangent needs $5y - 2x = 0$ (with $2y - x \ne 0$). Substitute $x = \dfrac{5y}{2}$: $\dfrac{25y^2}{4} - 10y^2 + 5y^2 = \dfrac{5y^2}{4} = 4$, so $y = \pm\dfrac{4}{\sqrt{5}}$ and $x = \dfrac{5y}{2} = \pm 2\sqrt{5}$. The points are $\left(2\sqrt{5}, \dfrac{4}{\sqrt{5}}\right)$ and $\left(-2\sqrt{5}, -\dfrac{4}{\sqrt{5}}\right)$; at these points $2y - x = \mp\dfrac{2}{\sqrt{5}} \ne 0$.

(d) At $(-4, -2)$, $\dfrac{dy}{dx} = \dfrac{-4 + 4}{-10 + 8} = 0$, so $f'(-4) = 0$.
$\dfrac{d^2y}{dx^2} = \dfrac{\left(2\frac{dy}{dx} - 1\right)(5y - 2x) - (2y - x)\left(5\frac{dy}{dx} - 2\right)}{(5y - 2x)^2}$.
At $(-4, -2)$ with $\frac{dy}{dx} = 0$: $\dfrac{d^2y}{dx^2} = \dfrac{(0 - 1)(-2) - (0)(-2)}{(-2)^2} = \dfrac{1}{2}$.
Since $f'(-4) = 0$ and $f''(-4) = \frac{1}{2} > 0$, $f$ has a relative minimum at $x = -4$ by the Second Derivative Test.

**Answer:** (b) $(4, 2)$ and $(-4, -2)$; (c) $\left(2\sqrt{5}, \frac{4}{\sqrt{5}}\right)$ and $\left(-2\sqrt{5}, -\frac{4}{\sqrt{5}}\right)$; (d) relative minimum, since $f'(-4) = 0$ and $f''(-4) = \frac{1}{2} > 0$.

**Scoring notes**

- In (a), a response that starts from the given answer and works backward earns no points.
- In (b) and (c), giving only $y$-values (or only $x$-values) earns the first point but not the second. Checking that the other part of the fraction is nonzero is good practice but is not required for the point.
- In (c), $\left(\pm 2\sqrt{5}, \pm\frac{4\sqrt{5}}{5}\right)$ is an equivalent form.
- In (d), the third point requires both the value $\frac{1}{2}$ (or a correct sign with a correct expression) and the conclusion. Using the point $(4, 2)$ instead of $(-4, -2)$ (which gives $-\frac{1}{2}$ and a relative maximum) earns at most the second point.
:::

:::rubric
a | The implicit derivative of $x^2 - 4xy + 5y^2$ (product rule on $-4xy$ and chain rule on $5y^2$)
a | Solving for $\frac{dy}{dx}$ to reach the given form.
b | Setting $2y - x = 0$ and substituting into the curve
b | Both points $(4, 2)$ and $(-4, -2)$.
c | Setting $5y - 2x = 0$ and substituting into the curve
c | Both points.
d | $f'(-4) = 0$
d | An implicit expression for $\frac{d^2y}{dx^2}$
d | $f''(-4) = \frac{1}{2}$ and the conclusion "relative minimum" using the Second Derivative Test.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1–2 | Mean Value Theorem: find $c$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 3–4 | Increasing/decreasing intervals from $f'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 5–6 | First derivative test (repeated factor) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 7–8 | Candidates Test on a closed interval | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 9–10 | Concavity from $f''$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 11–12 | Inflection points from a factored $f''$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 13–14 | Relative extrema from the graph of $f'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 15–16 | Second derivative test | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 17–18 | Connecting signs of $f'$, $f''$ to values of $f$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 19–20 | Optimization (fencing, fencing with a budget) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 21–22 | Horizontal tangents of an implicit curve | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse), [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 23–24 | MVT from a table (which statement must be true) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 25–26 | Inflection points from a formula for $f'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 27–28 | Optimization (minimum distance) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 29–30 | Relative extremum from $f'$ (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 31–32 | Mean Value Theorem (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 33–34 | Inflection point from $f'$ (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 35–36 | Candidates Test in context (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 37–38 | Optimization: inscribed rectangle (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 39–40 | Monotonicity and concavity together from $f'$ (calculator) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| FRQ 1(a) | Meaning of a derivative in context with units | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| FRQ 1(b) | MVT with hypotheses | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 1(c) | Absolute minimum by the Candidates Test (endpoint answer) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 1(d) | Most rapid decrease: minimize $K'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| FRQ 2(a)–(c) | Optimization: model, critical point, absolute minimum justification | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2(d) | Optimization with a restricted domain | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| FRQ 3(a)–(b) | Extrema and concavity from the graph of $f'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 3(c) | Relative extrema of $g(x) = f(x) + x$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| FRQ 3(d) | When the MVT does not apply (to $f'$) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4(a)–(c) | Implicit differentiation, horizontal and vertical tangents | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| FRQ 4(d) | Second derivative test on an implicit curve | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse), [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |

</div>
