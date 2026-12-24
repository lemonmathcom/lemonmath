---
title: AP Calculus AB: đề tự luận tổng hợp số 2
description: "Đề tự luận tổng hợp AP Calculus AB số 2: 6 câu mới cùng dạng, 54 điểm, 90 phút, có lời giải và thang điểm."
minutes: 90
type: pack
textlang: en
---

Đề này có sáu câu cùng dạng với [đề tự luận tổng hợp](lesson:apcalc-ab-mixed-frq), số liệu và tình huống mới. Bạn nên cách ít nhất một tuần rồi hãy làm.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**How the points work.** Decimal answers must be correct to three places after the decimal point (truncated or rounded); within one question at most one point is lost for a rounding error. Answers need not be simplified. Units are required only where a part asks for them. Show the setup (integral, derivative, equation) that leads to each calculator answer; a bare calculator result does not earn the setup point.

<div class="frq-total"></div>

## Part A: graphing calculator allowed (30 minutes)

<div data-frq-min="30"></div>

:::exercise (9 points), calculator allowed
A grain silo is filled from trucks and emptied by a conveyor that loads rail cars. During an 8-hour period, $0 \le t \le 8$, grain is unloaded from the trucks into the silo at the rate

$$G(t) = 10 + 7\sin(0.6t)$$

tons per hour. During the same period the conveyor removes grain from the silo at the rate

$$L(t) = 12 + 0.5t$$

tons per hour. At time $t = 0$ the silo holds 40 tons of grain. Let $A(t)$ be the amount of grain, in tons, in the silo at time $t$.

(a) How many tons of grain are unloaded from the trucks into the silo during the period $0 \le t \le 8$? [2 points]

(b) Find $G'(5)$. Using correct units, explain the meaning of $G'(5)$ in the context of the problem. [2 points]

(c) Find $A'(6)$. Is the amount of grain in the silo increasing or decreasing at time $t = 6$? Give a reason for your answer. [2 points]

(d) At what time $t$, for $0 \le t \le 8$, is the amount of grain in the silo **least**? Find this least amount. Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^{8} G(t)\,dt = 90.646$ tons (90.645 truncated is also correct).

(b) $G'(5) = -4.158$ (by calculator, or $G'(t) = 4.2\cos(0.6t)$ so $G'(5) = 4.2\cos 3$; $-4.157$ truncated is also correct).
At time $t = 5$ hours, the rate at which grain is unloaded into the silo is decreasing by 4.158 tons per hour per hour.

(c) $A'(t) = G(t) - L(t)$, so $A'(6) = G(6) - L(6) = 6.902 - 15 = -8.098$ tons per hour.
Since $A'(6) < 0$, the amount of grain in the silo is decreasing at time $t = 6$.

(d) $A(t) = 40 + \displaystyle\int_0^t \big(G(x) - L(x)\big)\,dx$, and $A'(t) = G(t) - L(t) = 0$ when $t = a = 0.552$ and $t = b = 4.194$.

$A'(t) < 0$ on $(0, a)$, $A'(t) > 0$ on $(a, b)$ and $A'(t) < 0$ on $(b, 8)$. Candidates Test:

| $t$ | $A(t)$ |
|---|---|
| $0$ | $40$ |
| $a = 0.552$ | $40 + \int_0^{a} (G - L)\,dx = 39.454$ |
| $b = 4.194$ | $40 + \int_0^{b} (G - L)\,dx = 48.341$ |
| $8$ | $40 + \int_0^{8} (G - L)\,dx = 40 + 90.646 - 112 = 18.646$ |

The amount of grain in the silo is least at $t = 8$ hours, when it is $18.646$ tons (18.645 truncated is also correct).

(A first-derivative argument is also acceptable: $A$ decreases on $[0, a]$, increases on $[a, b]$ and decreases on $[b, 8]$, so the absolute minimum is at $t = a$ or $t = 8$; $A(8) = 18.646 < 39.454 = A(a)$.)

**Answer:** (a) 90.646 tons; (b) $G'(5) = -4.158$, unloading rate falling 4.158 tons/hr per hour at $t = 5$; (c) $A'(6) = -8.098 < 0$, decreasing; (d) least amount 18.646 tons at $t = 8$.

**Scoring notes**

- In (b), a meaning that describes the *amount* of grain instead of the *rate of unloading* earns no meaning point.
- In (d), a response that checks only the critical points and misses the endpoint $t = 8$ earns at most the first point. The answer point needs the integral expression for $A(t)$, not only the number.
- In (d), $\int_0^8 L(t)\,dt = 112$ may be found by hand or by calculator.
:::

:::rubric
a | The definite integral $\int_0^{8} G(t)\,dt$
a | The answer 90.646.
b | $G'(5) = -4.158$
b | The meaning, which must name time $t = 5$, say the unloading rate is *decreasing* (or "changing at $-4.158$"), and give the units tons per hour per hour.
c | $A'(6) = G(6) - L(6) = -8.098$
c | "decreasing" with the reason $A'(6) < 0$ (or $G(6) < L(6)$).
d | Setting $G(t) = L(t)$ (or $A'(t) = 0$) and finding $t = 0.552$ and $t = 4.194$
d | A justification (Candidates Test with all four values, or a sign analysis of $A'$ that compares $A(a)$ with $A(8)$)
d | The answer 18.646 tons at $t = 8$.
:::

:::exercise (9 points), calculator allowed
Let $f(x) = 3\sin x$ and $g(x) = \dfrac{x^2}{4}$. The graphs of $f$ and $g$ intersect at the origin and at the point where $x = b$, $b > 0$. Let $R$ be the region in the first quadrant bounded by the graphs of $f$ and $g$ for $0 \le x \le b$. On this interval the graph of $f$ lies above the graph of $g$.

(a) Find the area of $R$. [2 points]

(b) The vertical line $x = k$ divides $R$ into two regions of equal area. Find $k$. [2 points]

(c) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is a semicircle whose diameter lies in $R$. Find the volume of the solid. [2 points]

(d) Find the volume of the solid generated when $R$ is revolved about the horizontal line $y = -1$. [3 points]

::solution
Intersection: $f(x) = g(x)$ when $x = 0$ and $x = b = 2.563$ (more precisely $b = 2.56255\ldots$; store it in the calculator).

(a) Area $= \displaystyle\int_0^{b} \big(f(x) - g(x)\big)\,dx = 4.109$.

(b) $k$ satisfies $\displaystyle\int_0^{k} \big(f(x) - g(x)\big)\,dx = \frac{1}{2}\int_0^{b} \big(f(x) - g(x)\big)\,dx = 2.054\ldots$
Solving with the calculator gives $k = 1.316$.

(c) The diameter of the semicircle at $x$ is $f(x) - g(x)$, so its area is $\dfrac12\pi\left(\dfrac{f(x) - g(x)}{2}\right)^2 = \dfrac{\pi}{8}\big(f(x) - g(x)\big)^2$.
Volume $= \dfrac{\pi}{8}\displaystyle\int_0^{b} \big(f(x) - g(x)\big)^2\,dx = 3.155$.

(d) On $[0, b]$ both graphs satisfy $y \ge 0 > -1$, so the line $y = -1$ lies below $R$. For a washer at $x$, the outer radius is $f(x) - (-1) = f(x) + 1$ and the inner radius is $g(x) + 1$.

$$V = \pi\int_0^{b}\Big[\big(f(x) + 1\big)^2 - \big(g(x) + 1\big)^2\Big]\,dx = 64.179.$$

**Answer:** (a) 4.109; (b) $k = 1.316$; (c) 3.155; (d) 64.179.

**Scoring notes**

- The intersection value $b$ is not a separate point, but it must appear (as a limit) in a correct answer. An answer computed with $b$ rounded to 2.56 too early may lose the one rounding point.
- In (c), using the full circle area $\pi\left(\frac{f-g}{2}\right)^2$ or the radius $f - g$ earns no integrand point.
- In (d), the integrand $(f(x) - g(x))^2$, the radii $f(x) - 1$ and $g(x) - 1$, or the reversed integrand $(g(x) + 1)^2 - (f(x) + 1)^2$ earns no integrand point; such a response can still earn the limits-and-constant point.
:::

:::rubric
a | The integral $\int_0^b (f - g)\,dx$ with correct limits
a | The answer 4.109.
b | An equation in $k$ (for example $\int_0^k (f-g)\,dx = \int_k^b (f-g)\,dx$ or $= 2.054$)
b | $k = 1.316$.
c | The integrand $\frac{\pi}{8}(f(x) - g(x))^2$ (or $\frac{\pi}{2}\left(\frac{f(x) - g(x)}{2}\right)^2$)
c | The answer 3.155 (with correct limits).
d | The constant $\pi$ and limits $0$ and $b$
d | The integrand $(f(x) + 1)^2 - (g(x) + 1)^2$
d | The answer 64.179.
:::

## Part B: no calculator (60 minutes)

<div data-frq-min="60"></div>

:::exercise (9 points), no calculator
The function $f$ is defined on the closed interval $[-3, 6]$. Its graph consists of three line segments joining the points $(-3, -2)$, $(-1, 2)$, $(2, -1)$ and $(6, 3)$, in that order. Let

$$g(x) = \int_{1}^{x} f(t)\,dt \quad \text{for } -3 \le x \le 6.$$

(a) Find $g(-3)$ and $g(6)$. [2 points]

(b) On the open interval $-3 < x < 6$, find all values of $x$ at which $g$ has a relative maximum and all values at which $g$ has a relative minimum. Justify your answers. [2 points]

(c) Find the $x$-coordinate of each point of inflection of the graph of $g$ on $-3 < x < 6$. Justify your answer. [2 points]

(d) Find $\displaystyle\lim_{x \to 3} \frac{g(x) + 1}{(x - 3)^2}$. Show the work that leads to your answer. [3 points]

::solution
From the graph: the slopes of the three segments are $2$, $-1$ and $1$, and $f$ has zeros at $x = -2$, $x = 1$ and $x = 3$. The signed areas between the graph of $f$ and the $x$-axis are
$-1$ on $[-3, -2]$, $+1$ on $[-2, -1]$, $+2$ on $[-1, 1]$, $-\tfrac12$ on $[1, 2]$, $-\tfrac12$ on $[2, 3]$ and $+\tfrac92$ on $[3, 6]$.

(a) $g(-3) = \displaystyle\int_{1}^{-3} f(t)\,dt = -\int_{-3}^{1} f(t)\,dt = -(-1 + 1 + 2) = -2.$

$g(6) = \displaystyle\int_{1}^{6} f(t)\,dt = -\tfrac12 - \tfrac12 + \tfrac92 = \tfrac{7}{2}.$

(b) $g'(x) = f(x)$.
- $g'(x) = f(x)$ changes from negative to positive at $x = -2$ and at $x = 3$, so $g$ has a relative minimum at $x = -2$ and at $x = 3$.
- $g'(x) = f(x)$ changes from positive to negative at $x = 1$, so $g$ has a relative maximum at $x = 1$.

(c) $g''(x) = f'(x)$, the slope of the graph of $f$. The slope is $2$ on $(-3, -1)$, $-1$ on $(-1, 2)$ and $1$ on $(2, 6)$. So $g''$ changes sign (from positive to negative) at $x = -1$ and (from negative to positive) at $x = 2$. Equivalently, $g' = f$ changes from increasing to decreasing at $x = -1$ and from decreasing to increasing at $x = 2$. The graph of $g$ has points of inflection at $x = -1$ and $x = 2$.

(d) $g(3) = \displaystyle\int_{1}^{3} f(t)\,dt = -\tfrac12 - \tfrac12 = -1$, so $\lim_{x \to 3} (g(x) + 1) = 0$ ($g$ is continuous), and $\lim_{x \to 3} (x - 3)^2 = 0$. By L'Hôpital's Rule,

$$\lim_{x \to 3} \frac{g(x) + 1}{(x - 3)^2} = \lim_{x \to 3} \frac{f(x)}{2(x - 3)}.$$

Since $f(3) = 0$, this is again of the form $\tfrac{0}{0}$. On $2 < x < 6$, $f$ is differentiable with $f'(x) = 1$, so by L'Hôpital's Rule again,

$$\lim_{x \to 3} \frac{f(x)}{2(x - 3)} = \lim_{x \to 3} \frac{f'(x)}{2} = \frac{1}{2}.$$

(Alternative: on $[2, 6]$, $f(x) = x - 3$, so the second limit is $\lim_{x\to3} \frac{x - 3}{2(x - 3)} = \frac12$ directly.)

**Answer:** (a) $g(-3) = -2$, $g(6) = \tfrac{7}{2}$; (b) relative minima at $x = -2$ and $x = 3$, relative maximum at $x = 1$; (c) inflection points at $x = -1$ and $x = 2$; (d) limit $= \tfrac12$.

**Scoring notes**

- In (a), $g(-3) = +2$ (the reversed limits ignored) earns no point for $g(-3)$.
- In (b), "$f(x) = 0$ at $x = 1$" alone is not a justification. Answers stated as "the graph goes down then up" without naming $g'$ or $f$ do not earn the point.
- In (c), naming points where $f(x) = 0$ (that is, $x = -2, 1, 3$) earns no points.
- In (d), an answer of $\frac{f(3)}{0}$ or "does not exist" earns at most the first point.
:::

:::rubric
a | $g(-3) = -2$
a | $g(6) = \tfrac{7}{2}$.
b | Relative minima at $x = -2$ and $x = 3$ with justification
b | The relative maximum at $x = 1$ with justification. The justification must refer to the sign change of $g' = f$.
c | $x = -1$ and $x = 2$ (both, and no others)
c | A justification based on the sign change of $g'' = f'$ or the change in monotonicity of $g' = f$.
d | Showing the first limit has the form $\tfrac{0}{0}$, including $g(3) = -1$
d | A correct first application of L'Hôpital's Rule, $\frac{f(x)}{2(x-3)}$
d | The answer $\frac12$, with the second $\tfrac00$ form handled (second application using $f' = 1$, or rewriting $f(x) = x - 3$).
:::

:::exercise (9 points), no calculator
During a storm, rainwater runs from a roof gutter into a storage tank. The rate at which water flows into the tank is $r(t)$ liters per minute, where $r$ is a twice-differentiable function of time $t$, in minutes. Selected values of $r(t)$ for $0 \le t \le 12$ are given in the table.

| $t$ (minutes) | 0 | 3 | 5 | 9 | 12 |
|---|---|---|---|---|---|
| $r(t)$ (liters per minute) | 4 | 10 | 13 | 7 | 6 |

(a) Use the data in the table to estimate $r'(7)$. Show the computations that lead to your answer, and indicate units of measure. [1 point]

(b) Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_0^{12} r(t)\,dt$. Using correct units, explain the meaning of $\displaystyle\int_0^{12} r(t)\,dt$ in the context of the problem. [3 points]

(c) Must there be at least two different times $t$, for $0 < t < 12$, at which $r(t) = 11$? Justify your answer. [2 points]

(d) Must there be a time $t$, for $3 < t < 9$, at which $r'(t) = 0$? Justify your answer. [3 points]

::solution
(a) $r'(7) \approx \dfrac{r(9) - r(5)}{9 - 5} = \dfrac{7 - 13}{4} = -\dfrac32$ liters per minute per minute.

(b) $\displaystyle\int_0^{12} r(t)\,dt \approx 3\cdot\frac{4 + 10}{2} + 2\cdot\frac{10 + 13}{2} + 4\cdot\frac{13 + 7}{2} + 3\cdot\frac{7 + 6}{2} = 21 + 23 + 40 + 19.5 = 103.5.$

$\int_0^{12} r(t)\,dt$ is the total amount of water, in liters, that flows into the tank from $t = 0$ to $t = 12$ minutes. By the trapezoidal sum it is about 103.5 liters.

(c) Yes. Because $r$ is differentiable, $r$ is continuous on $[3, 5]$ and on $[5, 9]$.
- Since $r(3) = 10 < 11 < 13 = r(5)$, the Intermediate Value Theorem gives a time $t_1$ in $(3, 5)$ with $r(t_1) = 11$.
- Since $r(5) = 13 > 11 > 7 = r(9)$, the Intermediate Value Theorem gives a time $t_2$ in $(5, 9)$ with $r(t_2) = 11$.

Since $t_1 < 5 < t_2$, these are two different times in $(0, 12)$.

(d) Yes. Because $r$ is differentiable, it is continuous on $[3, 5]$ and on $[5, 9]$ and differentiable on $(3, 5)$ and $(5, 9)$.

- By the Mean Value Theorem on $[3, 5]$, there is a time $c_1$ in $(3, 5)$ with $r'(c_1) = \dfrac{13 - 10}{5 - 3} = \dfrac32$.
- By the Mean Value Theorem on $[5, 9]$, there is a time $c_2$ in $(5, 9)$ with $r'(c_2) = \dfrac{7 - 13}{9 - 5} = -\dfrac32$.

Since $r$ is twice differentiable, $r'$ is differentiable and hence continuous on $[c_1, c_2]$. Since $r'(c_1) = \tfrac32 > 0 > -\tfrac32 = r'(c_2)$, the Intermediate Value Theorem gives a time $t$ in $(c_1, c_2) \subset (3, 9)$ at which $r'(t) = 0$.

(Alternative: $r$ is continuous on $[3, 9]$, so by the Extreme Value Theorem it has a maximum there. Since $r(5) = 13$ is greater than both $r(3) = 10$ and $r(9) = 7$, the maximum is at an interior point $t_0$, where $r'(t_0) = 0$ because $r$ is differentiable.)

**Answer:** (a) $-\tfrac32$ liters per minute per minute; (b) 103.5 liters, the water that flows into the tank on $[0, 12]$; (c) yes, by IVT on $[3, 5]$ and on $[5, 9]$; (d) yes, by MVT on two intervals and IVT on $r'$ (or by EVT).

**Scoring notes**

- In (b), a left or right Riemann sum earns no points for the sum but can earn the meaning point. "The amount of water in the tank at $t = 12$" earns no meaning point, since the tank may have held water at $t = 0$.
- In (c) and (d), an answer of "yes" without a theorem earns no points. The hypotheses (continuity, differentiability) must be stated for the theorem point.
- In (c), a response that finds only one time earns at most the first point.
- In (d), "the rate goes up and then down" with no theorem earns at most 1 point.
:::

:::rubric
a | The difference quotient $\frac{7 - 13}{9 - 5}$ and the answer $-\frac32$ with units liters per minute per minute (L/min²). The point is not earned without units.
b | The trapezoidal sum expression
b | The value 103.5
b | The meaning, which must say the total amount (volume) of water that flows into the tank from $t = 0$ to $t = 12$ and give the units liters.
c | Both inequalities $r(3) < 11 < r(5)$ and $r(5) > 11 > r(9)$
c | "yes" with a reference to continuity of $r$ and the Intermediate Value Theorem, and a reason the two times differ.
d | Using the Mean Value Theorem (with its hypotheses) to get a positive value of $r'$ on $(3, 5)$
d | Using it to get a negative value of $r'$ on $(5, 9)$
d | Concluding "yes" by the Intermediate Value Theorem applied to the continuous function $r'$. With the Extreme Value Theorem approach: 1 point for continuity and the EVT, 1 point for showing the maximum is not at an endpoint ($r(5) > r(3)$, $r(5) > r(9)$), 1 point for $r'(t_0) = 0$ at the interior maximum.
:::

:::exercise (9 points), no calculator
Consider the differential equation

$$\frac{dy}{dx} = (x + 1)(y - 2)^2.$$

(a) The slope field for this differential equation would be drawn at the twelve points of the grid $x \in \{-2, -1, 0\}$, $y \in \{0, 1, 2, 3\}$. Copy and complete the table of slopes below. Then describe where in the $xy$-plane the slope field has horizontal segments. [1 point]

| | $x = -2$ | $x = -1$ | $x = 0$ |
|---|---|---|---|
| $y = 3$ | | | |
| $y = 2$ | | | |
| $y = 1$ | | | |
| $y = 0$ | | | |

(b) Let $y = f(x)$ be the particular solution to the differential equation with initial condition $f(1) = 3$. Write an equation for the line tangent to the graph of $f$ at $x = 1$, and use it to approximate $f(0.8)$. [2 points]

(c) The solution $f$ from part (b) has a critical point at $x = -1$, and $f(-1) > 2$. Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$, and use it to determine whether $f$ has a relative minimum, a relative maximum, or neither at $x = -1$. Justify your answer. [1 point]

(d) Find $y = f(x)$, the particular solution with $f(1) = 3$. State the domain of this solution. [5 points]

::solution
(a)

| | $x = -2$ | $x = -1$ | $x = 0$ |
|---|---|---|---|
| $y = 3$ | $-1$ | $0$ | $1$ |
| $y = 2$ | $0$ | $0$ | $0$ |
| $y = 1$ | $-1$ | $0$ | $1$ |
| $y = 0$ | $-4$ | $0$ | $4$ |

The slopes are $0$ (horizontal segments) at every point on the horizontal line $y = 2$ and at every point on the vertical line $x = -1$.

(b) $f'(1) = (1 + 1)(3 - 2)^2 = 2$. The tangent line is $y = 3 + 2(x - 1)$.

$f(0.8) \approx 3 + 2(-0.2) = 2.6.$

(c) By the product rule and the chain rule,

$$\frac{d^2y}{dx^2} = (y - 2)^2 + (x + 1)\cdot 2(y - 2)\frac{dy}{dx} = (y - 2)^2 + 2(x + 1)^2(y - 2)^3.$$

At $x = -1$: $\dfrac{dy}{dx} = 0$ and $\dfrac{d^2y}{dx^2} = (y - 2)^2 + 0 = \big(f(-1) - 2\big)^2 > 0$ because $f(-1) \ne 2$. By the Second Derivative Test, $f$ has a relative minimum at $x = -1$.

(d) Separate variables: $\dfrac{dy}{(y - 2)^2} = (x + 1)\,dx$.

Antidifferentiate: $-\dfrac{1}{y - 2} = \dfrac{x^2}{2} + x + C$.

Initial condition $f(1) = 3$: $-\dfrac{1}{1} = \dfrac12 + 1 + C$, so $C = -\dfrac52$.

Solve for $y$: $-\dfrac{1}{y - 2} = \dfrac{x^2 + 2x - 5}{2}$, so $y - 2 = \dfrac{-2}{x^2 + 2x - 5}$ and

$$y = f(x) = 2 + \frac{2}{5 - 2x - x^2}.$$

The denominator is $0$ when $x^2 + 2x - 5 = 0$, that is $x = -1 \pm \sqrt6$. The solution must be a differentiable function on an interval containing the initial value $x = 1$ (and $1 < -1 + \sqrt6 \approx 1.449$), so the domain is $-1 - \sqrt6 < x < -1 + \sqrt6$.

**Answer:** (a) slopes as in the table, zero along $y = 2$ and $x = -1$; (b) $y = 3 + 2(x - 1)$, $f(0.8) \approx 2.6$; (c) $\frac{d^2y}{dx^2} = (y-2)^2 + 2(x+1)^2(y-2)^3$, relative minimum at $x = -1$; (d) $f(x) = 2 + \dfrac{2}{5 - 2x - x^2}$, domain $-1 - \sqrt6 < x < -1 + \sqrt6$.

**Scoring notes**

- In (d), separation of variables is needed for any later point. A solution with no constant of integration earns at most the first 2 points.
- In (d), the domain point needs a correct particular solution; "all $x$ except $-1 \pm \sqrt6$" does not earn it, because a solution's domain must be an interval containing $x = 1$.
- In (c), "relative minimum because $f$ is concave up" without $\frac{dy}{dx} = 0$ at $x = -1$ (given as a critical point is fine) and the sign of $\frac{d^2y}{dx^2}$ does not earn the point.
:::

:::rubric
a | All twelve slopes correct **and** a correct description of where the slopes are zero (the line $y = 2$ and the line $x = -1$). Slopes alone with no description, or one wrong slope, earn no point.
b | The tangent line $y = 3 + 2(x - 1)$
b | The approximation $2.6$.
c | A correct $\frac{d^2y}{dx^2}$ (in any equivalent form) with the conclusion "relative minimum" because $\frac{dy}{dx} = 0$ and $\frac{d^2y}{dx^2} = (y - 2)^2 > 0$ at $x = -1$.
d | Separating variables
d | Both antiderivatives ($-\frac{1}{y - 2}$ and $\frac{x^2}{2} + x$)
d | A constant of integration and using the initial condition ($C = -\frac52$)
d | Solving for $y$
d | The domain $-1 - \sqrt6 < x < -1 + \sqrt6$.
:::

:::exercise (9 points), no calculator
Consider the curve defined by

$$y^3 - 3x^2y + 8x = 32.$$

(a) Show that $\dfrac{dy}{dx} = \dfrac{6xy - 8}{3y^2 - 3x^2}$. [2 points]

(b) The point $(2, 4)$ is on the curve. Write an equation for the line tangent to the curve at $(2, 4)$, and use it to approximate the $y$-coordinate of the point on the curve near $(2, 4)$ with $x = 1.9$. [2 points]

(c) Find every point on the curve with $x = 2$ at which the line tangent to the curve is vertical. Justify your answer. [2 points]

(d) Find the value of $\dfrac{d^2y}{dx^2}$ at the point $(2, 4)$. Is the approximation found in part (b) an overestimate or an underestimate? Explain your reasoning. [3 points]

::solution
(a) Differentiate both sides with respect to $x$ (product rule on $3x^2y$):

$$3y^2\frac{dy}{dx} - 6xy - 3x^2\frac{dy}{dx} + 8 = 0$$
$$\frac{dy}{dx}\left(3y^2 - 3x^2\right) = 6xy - 8 \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{6xy - 8}{3y^2 - 3x^2}.$$

(b) At $(2, 4)$: $\dfrac{dy}{dx} = \dfrac{48 - 8}{48 - 12} = \dfrac{40}{36} = \dfrac{10}{9}$. The tangent line is $y = 4 + \dfrac{10}{9}(x - 2)$.

At $x = 1.9$: $y \approx 4 + \dfrac{10}{9}(-0.1) = 4 - \dfrac19 = \dfrac{35}{9}$.

(c) With $x = 2$ the equation of the curve becomes $y^3 - 12y + 16 = 32$, that is $y^3 - 12y - 16 = 0$. Since $y = 4$ is a root, $y^3 - 12y - 16 = (y - 4)(y^2 + 4y + 4) = (y - 4)(y + 2)^2$, so the points with $x = 2$ are $(2, 4)$ and $(2, -2)$.

A vertical tangent needs the denominator $3y^2 - 3x^2 = 0$ with numerator $6xy - 8 \ne 0$.
- At $(2, 4)$: $3y^2 - 3x^2 = 36 \ne 0$, so the tangent is not vertical (slope $\tfrac{10}{9}$).
- At $(2, -2)$: $3y^2 - 3x^2 = 12 - 12 = 0$ and $6xy - 8 = -32 \ne 0$.

So the tangent line is vertical at $(2, -2)$ only.

(d) Write $N = 6xy - 8$ and $D = 3y^2 - 3x^2$. Then $\dfrac{dN}{dx} = 6y + 6x\dfrac{dy}{dx}$ and $\dfrac{dD}{dx} = 6y\dfrac{dy}{dx} - 6x$, and by the quotient rule

$$\frac{d^2y}{dx^2} = \frac{\left(6y + 6x\frac{dy}{dx}\right)\left(3y^2 - 3x^2\right) - \left(6xy - 8\right)\left(6y\frac{dy}{dx} - 6x\right)}{\left(3y^2 - 3x^2\right)^2}.$$

At $(2, 4)$ with $\frac{dy}{dx} = \frac{10}{9}$: $6\cdot4 + 6\cdot2\cdot\frac{10}{9} = \frac{112}{3}$, $3y^2 - 3x^2 = 36$, $6xy - 8 = 40$ and $6\cdot4\cdot\frac{10}{9} - 12 = \frac{44}{3}$. So

$$\left.\frac{d^2y}{dx^2}\right|_{(2,4)} = \frac{\frac{112}{3}(36) - 40\left(\frac{44}{3}\right)}{1296} = \frac{1344 - \frac{1760}{3}}{1296} = \frac{2272}{3888} = \frac{142}{243}.$$

Since $\frac{d^2y}{dx^2} > 0$ at $(2, 4)$, the curve is concave up near $(2, 4)$, so it lies above its tangent line there. The approximation $\frac{35}{9}$ from part (b) is an underestimate.

**Answer:** (a) shown by implicit differentiation; (b) $y = 4 + \tfrac{10}{9}(x - 2)$, $y(1.9) \approx \tfrac{35}{9} \approx 3.889$; (c) vertical tangent at $(2, -2)$ only; (d) $\frac{d^2y}{dx^2} = \frac{142}{243}$, concave up, so the approximation is an underestimate.

**Scoring notes**

- In (a), a response that starts from the given answer and works backward does not earn the second point.
- In (c), solving $3y^2 - 3x^2 = 0$ (that is, $y = \pm 2$) without using the equation of the curve earns no points; $(2, 2)$ is not on the curve.
- In (d), the conclusion point can be earned from an incorrect positive (or negative) value of $\frac{d^2y}{dx^2}$ if the conclusion matches that sign.
:::

:::rubric
a | Correct implicit differentiation, including the product rule on $3x^2y$
a | Collecting the $\frac{dy}{dx}$ terms and showing the given result. The second point needs the first.
b | The tangent line $y = 4 + \frac{10}{9}(x - 2)$
b | The approximation $4 + \frac{10}{9}(-0.1)$.
c | Finding the point $(2, -2)$ (with the factoring or a check that it lies on the curve) and setting $3y^2 - 3x^2 = 0$
c | The answer $(2, -2)$ only, with the check that the numerator is not zero there and that $(2, 4)$ fails.
d | A correct expression for $\frac{d^2y}{dx^2}$ (quotient rule with the chain rule on $y$)
d | The value $\frac{142}{243}$
d | "underestimate" with the reason that $\frac{d^2y}{dx^2} > 0$ (concave up) at $(2, 4)$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1(a) | Total amount from a rate (definite integral) | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 1(b) | Meaning of a derivative in context, with units | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 1(c) | Rate in minus rate out; increasing or decreasing | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 1(d) | Absolute minimum of an accumulation function (Candidates Test, endpoint answer) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| 2(a) | Area between curves (calculator intersection) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(b) | Equation for a line that splits an area | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(c) | Volume with semicircular cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(d) | Washer method about a line below the region | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 3(a) | Accumulation function values from a graph (reversed limits) | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 3(b) | Relative extrema of $g$ from the sign of $g' = f$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 3(c) | Inflection points from the slope of $f$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 3(d) | L'Hôpital's Rule (applied twice) with an accumulation function | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 4(a) | Estimating a derivative from a table, with units | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 4(b) | Trapezoidal sum on uneven subintervals; meaning of an integral | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 4(c) | Intermediate Value Theorem on two intervals | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 4(d) | Mean Value Theorem twice, then IVT on $r'$ (or EVT) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 5(a) | Slope field from a table of slopes | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 5(b) | Tangent-line approximation from a differential equation | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 5(c) | Second derivative from a differential equation; Second Derivative Test | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 5(d) | Separation of variables, particular solution and its domain | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 6(a) | Implicit differentiation | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(b) | Tangent line to an implicit curve; local linear approximation | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(c) | Vertical tangent lines | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(d) | Second derivative implicitly; over- or underestimate | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse), [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |

</div>
