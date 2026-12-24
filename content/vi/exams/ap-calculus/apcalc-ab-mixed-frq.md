---
title: AP Calculus AB: đề tự luận tổng hợp
description: "Đề tự luận tổng hợp AP Calculus AB: 6 câu, 54 điểm, 90 phút như Section II, có lời giải và thang điểm từng ý."
minutes: 90
type: pack
textlang: en
---

Sáu câu tự luận trộn kiến thức của cả tám unit, đúng thứ tự thường gặp ở Section II. Bạn viết ra giấy như thi thật, rồi tự chấm từng điểm theo thang.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**How the points work.** Decimal answers must be correct to three places after the decimal point (truncated or rounded); within one question at most one point is lost for a rounding error. Answers need not be simplified. Units are required only where a part asks for them. Show the setup (integral, derivative, equation) that leads to each calculator answer; a bare calculator result does not earn the setup point.

<div class="frq-total"></div>

## Part A: graphing calculator allowed (30 minutes)

<div data-frq-min="30"></div>

:::exercise (9 points), calculator allowed
A recycling center collects used cardboard and feeds it into a baler. During a 10-hour shift, $0 \le t \le 10$, cardboard arrives at the center at the rate

$$R(t) = 0.5 + 1.8\,t\,e^{-0.25t}$$

tons per hour. During the same shift the baler processes cardboard at the rate

$$C(t) = 1.6 + 0.08t$$

tons per hour. At time $t = 0$ there are 6 tons of unprocessed cardboard at the center. Let $A(t)$ be the amount of unprocessed cardboard, in tons, at the center at time $t$.

(a) How many tons of cardboard arrive at the center during the shift, $0 \le t \le 10$? [2 points]

(b) Find $R'(6)$. Using correct units, explain the meaning of $R'(6)$ in the context of the problem. [2 points]

(c) Find $A'(4)$. Is the amount of unprocessed cardboard increasing or decreasing at time $t = 4$? Give a reason for your answer. [2 points]

(d) At what time $t$, for $0 \le t \le 10$, is the amount of unprocessed cardboard at the center greatest? Find this greatest amount. Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^{10} R(t)\,dt = 25.526$ tons (25.525 truncated is also correct).

(b) $R'(6) = -0.201$ (calculator derivative; $-0.200$ truncated is also correct).
At time $t = 6$ hours, the rate at which cardboard arrives at the center is decreasing by 0.201 tons per hour per hour.

(c) $A'(t) = R(t) - C(t)$, so $A'(4) = R(4) - C(4) = 1.229$ tons per hour.
Since $A'(4) > 0$, the amount of unprocessed cardboard is increasing at time $t = 4$.

(d) $A(t) = 6 + \displaystyle\int_0^t \big(R(x) - C(x)\big)\,dx$, and $A'(t) = R(t) - C(t) = 0$ when $t = a = 0.786$ and $t = b = 8.647$.

$A'(t) < 0$ on $(0, a)$, $A'(t) > 0$ on $(a, b)$ and $A'(t) < 0$ on $(b, 10)$. Candidates Test:

| $t$ | $A(t)$ |
|---|---|
| $0$ | $6$ |
| $a = 0.786$ | $6 + \int_0^{a} (R - C)\,dx = 5.599$ |
| $b = 8.647$ | $6 + \int_0^{b} (R - C)\,dx = 11.815$ |
| $10$ | $6 + \int_0^{10} (R - C)\,dx = 11.526$ |

The amount of unprocessed cardboard is greatest at $t = 8.647$ hours, when it is $11.815$ tons (11.814 truncated is also correct).

(A first-derivative argument is also acceptable: $A$ decreases on $[0, a]$, increases on $[a, b]$ and decreases on $[b, 10]$, so the absolute maximum is at $t = 0$ or $t = b$; $A(b) = 11.815 > 6 = A(0)$.)

**Answer:** (a) 25.526 tons; (b) $R'(6) = -0.201$, arrival rate falling 0.201 tons/hr per hour at $t=6$; (c) $A'(4) = 1.229 > 0$, increasing; (d) greatest amount 11.815 tons at $t = 8.647$.

**Scoring notes**

- In (b), a meaning that describes the *amount* of cardboard instead of the *rate of arrival* earns no meaning point.
- In (d), a Candidates Test that omits an endpoint loses the justification point. The answer point needs the integral expression for $A(t)$, not only the number.
:::

:::rubric
a | The definite integral $\int_0^{10} R(t)\,dt$
a | The answer 25.526.
b | $R'(6) = -0.201$
b | The meaning, which must name time $t = 6$, say the arrival rate is *decreasing* (or "changing at $-0.201$"), and give the units tons per hour per hour.
c | $A'(4) = R(4) - C(4) = 1.229$
c | "increasing" with the reason $A'(4) > 0$ (or $R(4) > C(4)$).
d | Setting $R(t) = C(t)$ (or $A'(t) = 0$) and finding $t = 8.647$
d | A justification (Candidates Test with all four values, or a sign analysis of $A'$ that rules out $t = 0$)
d | The answer 11.815 tons at $t = 8.647$.
:::

:::exercise (9 points), calculator allowed
Let $f(x) = \dfrac{6x}{1 + x^2}$ and $g(x) = \dfrac{x^2}{3}$. The graphs of $f$ and $g$ intersect at the origin and at the point where $x = b$, $b > 0$. Let $R$ be the region in the first quadrant bounded by the graphs of $f$ and $g$ for $0 \le x \le b$. On this interval the graph of $f$ lies above the graph of $g$.

(a) Find the area of $R$. [2 points]

(b) The vertical line $x = k$ divides $R$ into two regions of equal area. Find $k$. [2 points]

(c) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is a square. Find the volume of the solid. [2 points]

(d) Find the volume of the solid generated when $R$ is revolved about the horizontal line $y = 4$. [3 points]

::solution
Intersection: $f(x) = g(x)$ when $x = 0$ and $x = b = 2.494$ (more precisely $b = 2.49365\ldots$; store it in the calculator).

(a) Area $= \displaystyle\int_0^{b} \big(f(x) - g(x)\big)\,dx = 4.207$.

(b) $k$ satisfies $\displaystyle\int_0^{k} \big(f(x) - g(x)\big)\,dx = \frac{1}{2}\int_0^{b} \big(f(x) - g(x)\big)\,dx = 2.103\ldots$
Solving with the calculator gives $k = 1.051$.

(c) Side of the square at $x$ is $f(x) - g(x)$.
Volume $= \displaystyle\int_0^{b} \big(f(x) - g(x)\big)^2\,dx = 8.850$.

(d) The largest value of $f$ on $[0, b]$ is $f(1) = 3 < 4$, so the line $y = 4$ lies above $R$. For a washer at $x$, the outer radius is $4 - g(x)$ and the inner radius is $4 - f(x)$.

$$V = \pi\int_0^{b}\Big[\big(4 - g(x)\big)^2 - \big(4 - f(x)\big)^2\Big]\,dx = 64.739.$$

**Answer:** (a) 4.207; (b) $k = 1.051$; (c) 8.850; (d) 64.739.

**Scoring notes**

- The intersection value $b$ is not a separate point, but it must appear (as a limit) in a correct answer. An answer computed with $b$ rounded to 2.49 too early may lose the one rounding point.
- In (d), the integrand $(f(x) - g(x))^2$, or the reversed integrand $(4 - f(x))^2 - (4 - g(x))^2$, earns no integrand point; such a response can still earn the limits-and-constant point.
:::

:::rubric
a | The integral $\int_0^b (f - g)\,dx$ with correct limits
a | The answer 4.207.
b | An equation in $k$ (for example $\int_0^k (f-g)\,dx = \int_k^b (f-g)\,dx$ or $= 2.103$)
b | $k = 1.051$.
c | The integrand $(f(x) - g(x))^2$
c | The answer 8.850 (with correct limits).
d | The constant $\pi$ and limits $0$ and $b$
d | The integrand $(4 - g(x))^2 - (4 - f(x))^2$
d | The answer 64.739.
:::

## Part B: no calculator (60 minutes)

<div data-frq-min="60"></div>

:::exercise (9 points), no calculator
The function $f$ is defined on the closed interval $[-4, 5]$. Its graph consists of three line segments joining the points $(-4, 2)$, $(0, -2)$, $(2, 2)$ and $(5, -1)$, in that order. Let

$$g(x) = \int_{-2}^{x} f(t)\,dt \quad \text{for } -4 \le x \le 5.$$

(a) Find $g(-4)$ and $g(5)$. [2 points]

(b) On the open interval $-4 < x < 5$, find all values of $x$ at which $g$ has a relative maximum and all values at which $g$ has a relative minimum. Justify your answers. [2 points]

(c) Find the $x$-coordinate of each point of inflection of the graph of $g$ on $-4 < x < 5$. Justify your answer. [2 points]

(d) Find $\displaystyle\lim_{x \to 1} \frac{g(x) + 3}{(x - 1)^2}$. Show the work that leads to your answer. [3 points]

::solution
From the graph: $f$ has zeros at $x = -2$, $x = 1$ and $x = 4$. The signed areas between the graph of $f$ and the $x$-axis are
$+2$ on $[-4, -2]$, $-2$ on $[-2, 0]$, $-1$ on $[0, 1]$, $+1$ on $[1, 2]$, $+2$ on $[2, 4]$ and $-\tfrac12$ on $[4, 5]$.

(a) $g(-4) = \displaystyle\int_{-2}^{-4} f(t)\,dt = -\int_{-4}^{-2} f(t)\,dt = -2.$

$g(5) = \displaystyle\int_{-2}^{5} f(t)\,dt = -2 - 1 + 1 + 2 - \tfrac12 = -\tfrac12.$

(b) $g'(x) = f(x)$.
- $g'(x) = f(x)$ changes from positive to negative at $x = -2$ and at $x = 4$, so $g$ has a relative maximum at $x = -2$ and at $x = 4$.
- $g'(x) = f(x)$ changes from negative to positive at $x = 1$, so $g$ has a relative minimum at $x = 1$.

(c) $g''(x) = f'(x)$, the slope of the graph of $f$. The slope is $-1$ on $(-4, 0)$, $2$ on $(0, 2)$ and $-1$ on $(2, 5)$. So $g''$ changes sign (from negative to positive) at $x = 0$ and (from positive to negative) at $x = 2$. Equivalently, $g' = f$ changes from decreasing to increasing at $x = 0$ and from increasing to decreasing at $x = 2$. The graph of $g$ has points of inflection at $x = 0$ and $x = 2$.

(d) $g(1) = \displaystyle\int_{-2}^{1} f(t)\,dt = -2 - 1 = -3$, so $\lim_{x \to 1} (g(x) + 3) = 0$ ($g$ is continuous), and $\lim_{x \to 1} (x - 1)^2 = 0$. By L'Hôpital's Rule,

$$\lim_{x \to 1} \frac{g(x) + 3}{(x - 1)^2} = \lim_{x \to 1} \frac{f(x)}{2(x - 1)}.$$

Since $f(1) = 0$, this is again of the form $\tfrac{0}{0}$. On $0 < x < 2$, $f$ is differentiable with $f'(x) = 2$, so by L'Hôpital's Rule again,

$$\lim_{x \to 1} \frac{f(x)}{2(x - 1)} = \lim_{x \to 1} \frac{f'(x)}{2} = \frac{2}{2} = 1.$$

(Alternative: on $[0, 2]$, $f(x) = 2(x - 1)$, so the second limit is $\lim_{x\to1} \frac{2(x-1)}{2(x-1)} = 1$ directly.)

**Answer:** (a) $g(-4) = -2$, $g(5) = -\tfrac12$; (b) relative maxima at $x = -2$ and $x = 4$, relative minimum at $x = 1$; (c) inflection points at $x = 0$ and $x = 2$; (d) limit $= 1$.

**Scoring notes**

- In (b), "$f(x) = 0$ at $x = -2$" alone is not a justification. Answers stated in terms of "the graph goes up then down" without naming $g'$ or $f$ do not earn the point.
- In (c), naming points where $f(x) = 0$ (that is, $x = -2, 1, 4$) earns no points.
- In (d), an answer of $\frac{f(1)}{0}$ or "does not exist" earns at most the first point.
:::

:::rubric
a | $g(-4) = -2$
a | $g(5) = -\tfrac12$.
b | Relative maxima at $x = -2$ and $x = 4$ with justification
b | The relative minimum at $x = 1$ with justification. The justification must refer to the sign change of $g' = f$.
c | $x = 0$ and $x = 2$ (both, and no others)
c | A justification based on the sign change of $g'' = f'$ or the change in monotonicity of $g' = f$.
d | Showing the first limit has the form $\tfrac{0}{0}$, including $g(1) = -3$
d | A correct first application of L'Hôpital's Rule, $\frac{f(x)}{2(x-1)}$
d | The answer 1, with the second $\tfrac00$ form handled (second application using $f' = 2$, or rewriting $f(x) = 2(x-1)$).
:::

:::exercise (9 points), no calculator
A cyclist rides along a straight track. The cyclist's velocity $v(t)$, in meters per second, is a twice-differentiable function of time $t$, in seconds. Selected values of $v(t)$ for $0 \le t \le 20$ are given in the table.

| $t$ (seconds) | 0 | 4 | 10 | 16 | 20 |
|---|---|---|---|---|---|
| $v(t)$ (meters per second) | 2 | 8 | 6 | 9 | 5 |

(a) Use the data in the table to estimate the cyclist's acceleration at time $t = 13$ seconds. Show the computations that lead to your answer, and indicate units of measure. [1 point]

(b) Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_0^{20} v(t)\,dt$. Using correct units, explain the meaning of $\displaystyle\int_0^{20} v(t)\,dt$ in the context of the problem. [3 points]

(c) Must there be a time $t$, for $10 < t < 16$, at which $v(t) = 7$? Justify your answer. [2 points]

(d) Must there be a time $t$, for $4 < t < 16$, at which the cyclist's acceleration is $0$? Justify your answer. [3 points]

::solution
(a) $a(13) = v'(13) \approx \dfrac{v(16) - v(10)}{16 - 10} = \dfrac{9 - 6}{6} = \dfrac12$ meter per second per second.

(b) $\displaystyle\int_0^{20} v(t)\,dt \approx 4\cdot\frac{2 + 8}{2} + 6\cdot\frac{8 + 6}{2} + 6\cdot\frac{6 + 9}{2} + 4\cdot\frac{9 + 5}{2} = 20 + 42 + 45 + 28 = 135.$

$\int_0^{20} v(t)\,dt$ is the displacement of the cyclist (the change in the cyclist's position), in meters, from $t = 0$ to $t = 20$ seconds. By the trapezoidal sum it is about 135 meters. (Only if the velocity stayed positive on the whole interval, which the table alone does not show, would this also be the distance ridden.)

(c) Yes. Because $v$ is differentiable, $v$ is continuous on $[10, 16]$. Since $v(10) = 6 < 7 < 9 = v(16)$, the Intermediate Value Theorem guarantees a time $t$ with $10 < t < 16$ at which $v(t) = 7$.

(d) Yes. Because $v$ is differentiable, it is continuous on $[4, 10]$ and on $[10, 16]$ and differentiable on $(4, 10)$ and $(10, 16)$.

- By the Mean Value Theorem on $[4, 10]$, there is a time $c_1$ in $(4, 10)$ with $v'(c_1) = \dfrac{6 - 8}{10 - 4} = -\dfrac13$.
- By the Mean Value Theorem on $[10, 16]$, there is a time $c_2$ in $(10, 16)$ with $v'(c_2) = \dfrac{9 - 6}{16 - 10} = \dfrac12$.

Since $v$ is twice differentiable, $a(t) = v'(t)$ is differentiable and hence continuous on $[c_1, c_2]$. Since $a(c_1) = -\tfrac13 < 0 < \tfrac12 = a(c_2)$, the Intermediate Value Theorem gives a time $t$ in $(c_1, c_2) \subset (4, 16)$ at which $a(t) = 0$.

(Alternative: $v$ is continuous on $[4, 16]$, so by the Extreme Value Theorem it has a minimum there. Since $v(10) = 6$ is less than both $v(4) = 8$ and $v(16) = 9$, the minimum is at an interior point $t_0$, where $v'(t_0) = 0$ because $v$ is differentiable.)

**Answer:** (a) $\tfrac12$ m/s²; (b) 135 meters, the cyclist's displacement on $[0, 20]$; (c) yes, by IVT; (d) yes, by MVT on two intervals and IVT on $v'$.

**Scoring notes**

- In (b), a left or right Riemann sum earns no points for the sum but can earn the meaning point.
- In (c) and (d), an answer of "yes" without a theorem earns no points. The hypotheses (continuity, differentiability) must be stated for the theorem point.
- In (d), "acceleration changes from negative to positive" with no theorem earns at most 1 point.
:::

:::rubric
a | The difference quotient $\frac{9 - 6}{16 - 10}$ and the answer $\frac12$ with units m/s² (meters per second per second). The point is not earned without units.
b | The trapezoidal sum expression
b | The value 135
b | The meaning, which must say displacement (or change in position) from $t = 0$ to $t = 20$ and give the units meters. "Distance traveled" alone does not earn the point, because the table does not show that $v(t) > 0$ for all $t$ in $[0, 20]$.
c | $v(10) < 7 < v(16)$
c | "yes" with a reference to continuity of $v$ and the Intermediate Value Theorem.
d | Using the Mean Value Theorem (with its hypotheses) to get a negative value of $v'$ on $(4, 10)$
d | Using it to get a positive value of $v'$ on $(10, 16)$
d | Concluding "yes" by the Intermediate Value Theorem applied to the continuous function $v'$. With the Extreme Value Theorem approach: 1 point for continuity and the EVT, 1 point for showing the minimum is not at an endpoint ($v(10) < v(4)$, $v(10) < v(16)$), 1 point for $v'(t_0) = 0$ at the interior minimum.
:::

:::exercise (9 points), no calculator
Consider the differential equation

$$\frac{dy}{dx} = y^2(2x - 1).$$

(a) The slope field for this differential equation would be drawn at the twelve points of the grid $x \in \{-1, 0, 1\}$, $y \in \{-1, 0, 1, 2\}$. Copy and complete the table of slopes below. Then describe where in the $xy$-plane the slope field has horizontal segments. [1 point]

| | $x = -1$ | $x = 0$ | $x = 1$ |
|---|---|---|---|
| $y = 2$ | | | |
| $y = 1$ | | | |
| $y = 0$ | | | |
| $y = -1$ | | | |

(b) Let $y = f(x)$ be the particular solution to the differential equation with initial condition $f(0) = \tfrac12$. Write an equation for the line tangent to the graph of $f$ at $x = 0$, and use it to approximate $f(0.2)$. [2 points]

(c) The solution $f$ from part (b) has a critical point at $x = \tfrac12$, and $f\!\left(\tfrac12\right)$ is positive. Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$, and use it to determine whether $f$ has a relative minimum, a relative maximum, or neither at $x = \tfrac12$. Justify your answer. [1 point]

(d) Find $y = f(x)$, the particular solution with $f(0) = \tfrac12$. State the domain of this solution. [5 points]

::solution
(a)

| | $x = -1$ | $x = 0$ | $x = 1$ |
|---|---|---|---|
| $y = 2$ | $-12$ | $-4$ | $4$ |
| $y = 1$ | $-3$ | $-1$ | $1$ |
| $y = 0$ | $0$ | $0$ | $0$ |
| $y = -1$ | $-3$ | $-1$ | $1$ |

The slopes are $0$ (horizontal segments) at every point on the line $y = 0$ (the $x$-axis) and at every point on the vertical line $x = \tfrac12$.

(b) $f'(0) = \left(\tfrac12\right)^2(2\cdot 0 - 1) = -\tfrac14$. The tangent line is $y = \tfrac12 - \tfrac14 x$.

$f(0.2) \approx \tfrac12 - \tfrac14(0.2) = 0.45.$

(c) $\dfrac{d^2y}{dx^2} = 2y\dfrac{dy}{dx}(2x - 1) + 2y^2 = 2y^3(2x - 1)^2 + 2y^2.$

At $x = \tfrac12$: $\dfrac{dy}{dx} = 0$ and $\dfrac{d^2y}{dx^2} = 0 + 2y^2 = 2\left(f\!\left(\tfrac12\right)\right)^2 > 0$ because $f\!\left(\tfrac12\right) \ne 0$. By the Second Derivative Test, $f$ has a relative minimum at $x = \tfrac12$.

(d) Separate variables: $\dfrac{dy}{y^2} = (2x - 1)\,dx$.

Antidifferentiate: $-\dfrac{1}{y} = x^2 - x + C$.

Initial condition $f(0) = \tfrac12$: $-2 = 0 - 0 + C$, so $C = -2$.

Solve for $y$: $-\dfrac1y = x^2 - x - 2$, so

$$y = f(x) = \frac{1}{2 + x - x^2} = \frac{1}{(2 - x)(1 + x)}.$$

The denominator is $0$ at $x = -1$ and $x = 2$. The solution must be a differentiable function on an interval containing the initial value $x = 0$, so the domain is $-1 < x < 2$.

**Answer:** (a) slopes as in the table, zero along $y = 0$ and $x = \tfrac12$; (b) $y = \tfrac12 - \tfrac14x$, $f(0.2) \approx 0.45$; (c) $\frac{d^2y}{dx^2} = 2y^3(2x-1)^2 + 2y^2$, relative minimum at $x = \tfrac12$; (d) $f(x) = \dfrac{1}{2 + x - x^2}$, domain $-1 < x < 2$.

**Scoring notes**

- In (d), separation of variables is needed for any later point. A solution with no constant of integration earns at most the first 2 points.
- In (d), the domain point needs a correct particular solution; "all $x$ except $-1$ and $2$" does not earn it, because a solution's domain must be an interval containing $x = 0$.
- In (c), "relative minimum because $f$ is concave up" without $\frac{dy}{dx} = 0$ at $x = \frac12$ (given as a critical point is fine) and the sign of $\frac{d^2y}{dx^2}$ does not earn the point.
:::

:::rubric
a | All twelve slopes correct **and** a correct description of where the slopes are zero (the line $y = 0$ and the line $x = \tfrac12$). Slopes alone with no description, or one wrong slope, earn no point.
b | The tangent line $y = \frac12 - \frac14 x$
b | The approximation $0.45$.
c | A correct $\frac{d^2y}{dx^2}$ (in any equivalent form) with the conclusion "relative minimum" because $\frac{dy}{dx} = 0$ and $\frac{d^2y}{dx^2} = 2y^2 > 0$ at $x = \frac12$.
d | Separating variables
d | Both antiderivatives ($-\frac1y$ and $x^2 - x$)
d | A constant of integration and using the initial condition ($C = -2$)
d | Solving for $y$
d | The domain $-1 < x < 2$.
:::

:::exercise (9 points), no calculator
Consider the curve defined by

$$y^3 - 3xy + x^2 = 3.$$

(a) Show that $\dfrac{dy}{dx} = \dfrac{3y - 2x}{3y^2 - 3x}$. [2 points]

(b) The point $(1, 2)$ is on the curve. Write an equation for the line tangent to the curve at $(1, 2)$, and use it to approximate the $y$-coordinate of the point on the curve near $(1, 2)$ with $x = 1.1$. [2 points]

(c) Find every point on the curve with $x = 1$ at which the line tangent to the curve is vertical. Justify your answer. [2 points]

(d) Find the value of $\dfrac{d^2y}{dx^2}$ at the point $(1, 2)$. Is the approximation found in part (b) an overestimate or an underestimate? Explain your reasoning. [3 points]

::solution
(a) Differentiate both sides with respect to $x$:

$$3y^2\frac{dy}{dx} - 3y - 3x\frac{dy}{dx} + 2x = 0$$
$$\frac{dy}{dx}\left(3y^2 - 3x\right) = 3y - 2x \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{3y - 2x}{3y^2 - 3x}.$$

(b) At $(1, 2)$: $\dfrac{dy}{dx} = \dfrac{6 - 2}{12 - 3} = \dfrac49$. The tangent line is $y = 2 + \dfrac49(x - 1)$.

At $x = 1.1$: $y \approx 2 + \dfrac49(0.1) = 2 + \dfrac{2}{45} = \dfrac{92}{45}$.

(c) With $x = 1$ the equation of the curve becomes $y^3 - 3y + 1 = 3$, that is $y^3 - 3y - 2 = 0$. Since $y = 2$ is a root, $y^3 - 3y - 2 = (y - 2)(y^2 + 2y + 1) = (y - 2)(y + 1)^2$, so the points with $x = 1$ are $(1, 2)$ and $(1, -1)$.

A vertical tangent needs the denominator $3y^2 - 3x = 0$ with numerator $3y - 2x \ne 0$.
- At $(1, 2)$: $3y^2 - 3x = 9 \ne 0$, so the tangent is not vertical (slope $\tfrac49$).
- At $(1, -1)$: $3y^2 - 3x = 3 - 3 = 0$ and $3y - 2x = -5 \ne 0$.

So the tangent line is vertical at $(1, -1)$ only.

(d) Differentiate $\dfrac{dy}{dx} = \dfrac{3y - 2x}{3y^2 - 3x}$ with the quotient rule:

$$\frac{d^2y}{dx^2} = \frac{\left(3\frac{dy}{dx} - 2\right)\left(3y^2 - 3x\right) - \left(3y - 2x\right)\left(6y\frac{dy}{dx} - 3\right)}{\left(3y^2 - 3x\right)^2}.$$

At $(1, 2)$ with $\frac{dy}{dx} = \frac49$: $3\cdot\frac49 - 2 = -\frac23$, $3y^2 - 3x = 9$, $3y - 2x = 4$ and $6\cdot 2\cdot\frac49 - 3 = \frac73$. So

$$\left.\frac{d^2y}{dx^2}\right|_{(1,2)} = \frac{\left(-\frac23\right)(9) - 4\left(\frac73\right)}{81} = \frac{-6 - \frac{28}{3}}{81} = -\frac{46}{243}.$$

Since $\frac{d^2y}{dx^2} < 0$ at $(1, 2)$, the curve is concave down near $(1, 2)$, so it lies below its tangent line there. The approximation $\frac{92}{45}$ from part (b) is an overestimate.

**Answer:** (a) shown by implicit differentiation; (b) $y = 2 + \tfrac49(x - 1)$, $y(1.1) \approx \tfrac{92}{45} \approx 2.044$; (c) vertical tangent at $(1, -1)$ only; (d) $\frac{d^2y}{dx^2} = -\frac{46}{243}$, concave down, so the approximation is an overestimate.

**Scoring notes**

- In (a), a response that starts from the given answer and works backward does not earn the second point.
- In (c), solving $3y^2 - 3x = 0$ without using the equation of the curve earns no points.
- In (d), the conclusion point can be earned from an incorrect negative (or positive) value of $\frac{d^2y}{dx^2}$ if the conclusion matches that sign.
:::

:::rubric
a | Correct implicit differentiation, including the product rule on $3xy$
a | Collecting the $\frac{dy}{dx}$ terms and showing the given result. The second point needs the first.
b | The tangent line $y = 2 + \frac49(x - 1)$
b | The approximation $2 + \frac49(0.1)$.
c | Finding the point $(1, -1)$ (with the factoring or a check that it lies on the curve) and setting $3y^2 - 3x = 0$
c | The answer $(1, -1)$ only, with the check that the numerator is not zero there and that $(1,2)$ fails.
d | A correct expression for $\frac{d^2y}{dx^2}$ (quotient rule with the chain rule on $y$)
d | The value $-\frac{46}{243}$
d | "overestimate" with the reason that $\frac{d^2y}{dx^2} < 0$ (concave down) at $(1, 2)$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1(a) | Total amount from a rate (definite integral) | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 1(b) | Meaning of a derivative in context, with units | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 1(c) | Rate in minus rate out; increasing or decreasing | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 1(d) | Absolute maximum of an accumulation function (Candidates Test) | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| 2(a) | Area between curves (calculator intersection) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(b) | Equation for a line that splits an area | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(c) | Volume with square cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2(d) | Washer method about a line other than an axis | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 3(a) | Accumulation function values from a graph | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 3(b) | Relative extrema of $g$ from the sign of $g' = f$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 3(c) | Inflection points from the slope of $f$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 3(d) | L'Hôpital's Rule (applied twice) with an accumulation function | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 4(a) | Estimating a derivative from a table, with units | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 4(b) | Trapezoidal sum on uneven subintervals; meaning of an integral | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 4(c) | Intermediate Value Theorem with hypotheses | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 4(d) | Mean Value Theorem twice, then IVT on $v'$ | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| 5(a) | Slope field from a table of slopes | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 5(b) | Tangent-line approximation from a differential equation | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 5(c) | Second derivative from a differential equation; Second Derivative Test | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications), [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 5(d) | Separation of variables, particular solution and its domain | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 6(a) | Implicit differentiation | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(b) | Tangent line to an implicit curve; local linear approximation | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(c) | Vertical tangent lines | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 6(d) | Second derivative implicitly; over- or underestimate | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse), [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |

</div>
