---
title: AP Calculus AB, Unit 8: phiếu luyện
description: "Phiếu luyện AP Calculus AB Unit 8, ứng dụng của tích phân: 20 câu trắc nghiệm chấm ngay, 4 câu tự luận 9 điểm có lời giải."
minutes: 100
type: pack
textlang: en
---

Unit 8 gom tích phân vào diện tích, thể tích và chuyển động. Bạn vẽ phác hình trước, xác định cận rồi mới lập biểu thức.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Average value, motion with integrals (displacement and total distance), accumulation in context, area between curves (with respect to $x$ and $y$), and volumes by cross sections, discs and washers.

## Part A: no calculator

:::quiz test
::mc TH
What is the average value of $f(x) = 3x^2 - 2x$ on the interval $[0, 2]$?
A. $2$
B. $4$
C. $6$
D. $8$
::key A
$\frac{1}{2}\int_0^2 (3x^2 - 2x)\,dx = \frac{1}{2}\left[x^3 - x^2\right]_0^2 = \frac{1}{2}(4) = 2$. Choice B forgets to divide by the interval length $2$; D is $f(2)$.

::mc TH
A particle moves along the $x$-axis with velocity $v(t) = 2t - 6$ for $0 \le t \le 5$. At time $t = 0$ the particle is at $x = 4$. What is the position of the particle at time $t = 5$?
A. $-5$
B. $-1$
C. $8$
D. $17$
::key B
$x(5) = 4 + \int_0^5 (2t - 6)\,dt = 4 + (25 - 30) = -1$. Choice A is the displacement alone; D adds the total distance $13$ instead of the displacement.

::mc VD
What is the area of the region bounded by the graphs of $y = 6x - x^2$ and $y = 2x$?
A. $\dfrac{32}{3}$
B. $16$
C. $\dfrac{80}{3}$
D. $36$
::key A
The curves meet where $6x - x^2 = 2x$, so $x = 0$ and $x = 4$. Area $= \int_0^4 (4x - x^2)\,dx = 32 - \frac{64}{3} = \frac{32}{3}$. Choice C forgets to subtract the line ($\int_0^4 (6x - x^2)\,dx$).

::mc TH
A water storage tank on a farm contains 40 liters of water at time $t = 0$. Water flows into the tank at a rate of $r(t) = 12 + 3\sqrt{t}$ liters per minute, and no water leaves the tank. How many liters of water are in the tank at time $t = 4$ minutes?
A. $58$
B. $64$
C. $104$
D. $112$
::key C
$40 + \int_0^4 (12 + 3\sqrt{t})\,dt = 40 + \left[12t + 2t^{3/2}\right]_0^4 = 40 + 48 + 16 = 104$. Choice B leaves out the initial 40 liters; D treats the rate as constant at $r(4) = 18$.

::mc VD
The region bounded by the graph of $y = 2\sqrt{x}$, the $x$-axis, and the line $x = 3$ is revolved about the $x$-axis. What is the volume of the resulting solid?
A. $4\sqrt{3}\,\pi$
B. $9\pi$
C. $8\sqrt{3}\,\pi$
D. $18\pi$
::key D
Disc method: $\pi\int_0^3 (2\sqrt{x})^2\,dx = \pi\int_0^3 4x\,dx = 18\pi$. Choice B squares $\sqrt{x}$ but not the coefficient $2$; A forgets to square the radius.

::mc VD
The base of a solid is the region bounded by the graph of $y = 4 - x^2$ and the $x$-axis. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?
A. $\dfrac{32}{3}$
B. $\dfrac{64\pi}{15}$
C. $\dfrac{256}{15}$
D. $\dfrac{512}{15}$
::key D
Side $= 4 - x^2$, so $V = \int_{-2}^{2} (4 - x^2)^2\,dx = 2\int_0^2 (16 - 8x^2 + x^4)\,dx = 2\left(32 - \frac{64}{3} + \frac{32}{5}\right) = \frac{512}{15}$. Choice C uses only $0 \le x \le 2$; B uses semicircles.

::mc VD
Which of the following gives the area of the region bounded by the curves $x = y^2 - 4$ and $x = 2 - y$?
A. $\displaystyle\int_{-3}^{2} \left(6 - y - y^2\right)\,dy$
B. $\displaystyle\int_{-3}^{2} \left(y^2 + y - 6\right)\,dy$
C. $\displaystyle\int_{-2}^{3} \left(6 - y - y^2\right)\,dy$
D. $\displaystyle\int_{-3}^{2} \left(-2 - y - y^2\right)\,dy$
::key A
$y^2 - 4 = 2 - y$ gives $y = -3$ and $y = 2$. For $-3 \le y \le 2$ the line $x = 2 - y$ is to the right, so the integrand is $(2 - y) - (y^2 - 4) = 6 - y - y^2$. Choice B subtracts in the wrong order (it gives a negative number); C uses the wrong $y$-limits.

::mc VD
Let $R$ be the region bounded by the graphs of $y = 2x$ and $y = x^2$. Which of the following gives the volume of the solid generated when $R$ is revolved about the line $y = -1$?
A. $\displaystyle\pi\int_{0}^{2} \left[(2x + 1)^2 - (x^2 + 1)^2\right]dx$
B. $\displaystyle\pi\int_{0}^{2} \left[(2x - 1)^2 - (x^2 - 1)^2\right]dx$
C. $\displaystyle\pi\int_{0}^{2} \left[(2x)^2 - (x^2)^2\right]dx$
D. $\displaystyle\pi\int_{0}^{2} \left(2x - x^2 + 1\right)^2 dx$
::key A
The axis $y = -1$ is one unit below the $x$-axis, so each radius is the curve's height plus 1: outer radius $2x + 1$ (the line is on top for $0 \le x \le 2$), inner radius $x^2 + 1$. Choice B subtracts 1 instead of adding; C revolves about the $x$-axis.

::mc VDC
A particle moves along a line with acceleration $a(t) = 6t$. At time $t = 0$ the velocity of the particle is $-3$ and its position is $1$. What is the total distance the particle travels during the time interval $0 \le t \le 2$?
A. $2$
B. $3$
C. $4$
D. $6$
::key D
$v(t) = 3t^2 - 3$, which is $0$ at $t = 1$. Distance $= \left|\int_0^1 (3t^2 - 3)\,dt\right| + \int_1^2 (3t^2 - 3)\,dt = 2 + 4 = 6$. Choice A is the displacement; B is the position at $t = 2$.

::mc VD
What is the average value of $f(x) = \dfrac{1}{x}$ on the interval $[1, e^2]$?
A. $\dfrac{2}{e^2}$
B. $\dfrac{2}{e^2 - 1}$
C. $2$
D. $\dfrac{e^2 - 1}{2}$
::key B
$\frac{1}{e^2 - 1}\int_1^{e^2} \frac{1}{x}\,dx = \frac{\ln e^2 - \ln 1}{e^2 - 1} = \frac{2}{e^2 - 1}$. Choice A divides by $e^2$ instead of the interval length $e^2 - 1$; C forgets to divide.

::mc VD
A tank holds 50 gallons of water at time $t = 0$ hours. For $0 \le t \le 6$, the net rate at which the amount of water in the tank changes, in gallons per hour, is given by a function $N$ whose graph consists of line segments joining the points $(0, 4)$, $(2, 4)$, $(4, 0)$, and $(6, -2)$. How many gallons of water are in the tank at time $t = 6$?
A. $10$
B. $40$
C. $60$
D. $64$
::key C
Net change $= \int_0^6 N(t)\,dt = 8 + 4 - 2 = 10$ (rectangle, triangle above the axis, triangle below), so $50 + 10 = 60$ gallons. Choice D counts the last triangle as positive; A is only the net change.

::mc VD
The base of a solid is the region in the first quadrant bounded by the line $y = 2x$, the $x$-axis, and the line $x = 3$. Cross sections of the solid perpendicular to the $x$-axis are semicircles whose diameters lie in the base. What is the volume of the solid?
A. $\dfrac{9\pi}{8}$
B. $\dfrac{9\pi}{2}$
C. $9\pi$
D. $18\pi$
::key B
Diameter $= 2x$, so the semicircle area is $\frac{\pi}{8}(2x)^2 = \frac{\pi x^2}{2}$ and $V = \int_0^3 \frac{\pi x^2}{2}\,dx = \frac{9\pi}{2}$. Choice D uses $2x$ as the radius; C uses a full circle of radius $x$.

::mc VD
What is the total area of the regions enclosed by the graphs of $y = x^3 - 3x$ and $y = x$?
A. $0$
B. $4$
C. $\dfrac{15}{2}$
D. $8$
::key D
$x^3 - 3x = x$ gives $x = -2, 0, 2$. On $[-2, 0]$ the cubic is on top and on $[0, 2]$ the line is on top; by symmetry the area is $2\int_0^2 (4x - x^3)\,dx = 2(8 - 4) = 8$. Choice A integrates without splitting at $x = 0$, so the regions cancel; B is only one region; C uses the $x$-intercepts of the cubic, $x = \pm\sqrt{3}$, as limits instead of the intersection points ($2\int_0^{\sqrt{3}} (4x - x^3)\,dx = \frac{15}{2}$).

::mc VDC
Let $R$ be the region in the first quadrant bounded by the graph of $y = x^2$, the line $y = 4$, and the $y$-axis. What is the volume of the solid generated when $R$ is revolved about the line $x = 3$?
A. $8\pi$
B. $12\pi$
C. $24\pi$
D. $40\pi$
::key C
Use washers in $y$: outer radius $3 - 0 = 3$, inner radius $3 - \sqrt{y}$. $V = \pi\int_0^4 \left[9 - (3 - \sqrt{y})^2\right]dy = \pi\int_0^4 (6\sqrt{y} - y)\,dy = \pi(32 - 8) = 24\pi$. Choice A revolves about the $y$-axis; B uses discs of radius $3 - \sqrt{y}$ (the wrong region).
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
What is the area of the region bounded by the graphs of $y = 4 - x^2$ and $y = e^x$?
A. $1.957$
B. $3.413$
C. $4.471$
D. $6.428$
::key D
The curves intersect at $x = a \approx -1.96464$ and $x = b \approx 1.05801$ (store them). $4 - x^2 \ge e^x$ between them, so area $= \int_a^b (4 - x^2 - e^x)\,dx = 6.428$. Choice B uses the $x$-intercepts $x = \pm 2$ of the parabola as limits instead of the intersection points; A and C use $0$ as one limit (each is only one piece of the region).

::mc VD
A particle moves along the $x$-axis with velocity $v(t) = 3\cos(0.8t) - \dfrac{t}{2}$ for $0 \le t \le 6$. What is the total distance traveled by the particle over this time interval?
A. $8.979$
B. $12.736$
C. $18.642$
D. $20.264$
::key C
Distance $= \int_0^6 |v(t)|\,dt = 18.642$ (radian mode). Choice B is $\left|\int_0^6 v(t)\,dt\right|$, the size of the displacement; A comes from degree mode.

::mc VD
Volunteers start filling sandbags at time $t = 0$. They fill bags at a rate of $B(t) = 90 + 40\ln(1 + t)$ bags per hour, where $t$ is measured in hours. At what time $t$ will a total of 1000 bags have been filled?
A. $5.965$
B. $6.911$
C. $8.586$
D. $11.111$
::key B
Solve $\int_0^T (90 + 40\ln(1 + t))\,dt = 1000$ with the calculator: $T = 6.911$ hours. Choice A solves $B(T)\cdot T = 1000$ (rate times time, as if the rate were constant at its final value); D ignores the log term ($1000/90$); C uses $\log_{10}$ instead of $\ln$.

::mc VD
Let $R$ be the region bounded by the graphs of $y = \dfrac{4}{1 + x^2}$ and $y = x^2$. What is the volume of the solid generated when $R$ is revolved about the line $y = -1$?
A. $28.866$
B. $55.604$
C. $65.725$
D. $102.585$
::key D
The curves meet at $x = \pm c$ with $c \approx 1.24962$. Washers about $y = -1$: $\pi\int_{-c}^{c} \left[\left(\frac{4}{1 + x^2} + 1\right)^2 - (x^2 + 1)^2\right]dx = 102.585$. Choice C revolves about the $x$-axis; B squares the difference of the radii instead of subtracting the squares; A uses radii $f(x) - 1$ and $g(x) - 1$ (axis $y = 1$).

::mc VD
The temperature in a greenhouse, in degrees Celsius, is modeled by $T(t) = 18 + 7\sin\!\left(\dfrac{\pi(t - 9)}{12}\right)$, where $t$ is the number of hours after midnight. What is the average temperature in the greenhouse from $t = 6$ to $t = 14$?
A. $18.906$
B. $19.498$
C. $19.812$
D. $155.986$
::key B
$\frac{1}{14 - 6}\int_6^{14} T(t)\,dt = \frac{155.98633}{8} = 19.498$ °C. Choice D forgets to divide by 8; A averages only $T(6)$ and $T(14)$.

::mc VDC
The base of a solid is the region bounded by the graphs of $y = 2\cos x$ and $y = x^2$. Cross sections of the solid perpendicular to the $x$-axis are equilateral triangles. What is the volume of the solid?
A. $0.932$
B. $1.864$
C. $3.729$
D. $4.306$
::key B
The curves meet at $x = \pm d$ with $d \approx 1.02169$. Side $s = 2\cos x - x^2$, so $V = \int_{-d}^{d} \frac{\sqrt{3}}{4}(2\cos x - x^2)^2\,dx = 1.864$. Choice A uses only $0 \le x \le d$; D uses squares.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A distribution warehouse holds 300 pallets of goods at time $t = 0$, the start of a 10-hour shift. During the shift, trucks deliver pallets to the warehouse at a rate modeled by
$$D(t) = 50 + 30\sin(0.6t)$$
pallets per hour, and pallets are shipped out at a rate modeled by
$$S(t) = 20 + 8t$$
pallets per hour, for $0 \le t \le 10$.

(a) How many pallets are delivered to the warehouse during the shift, $0 \le t \le 10$? [2 points]

(b) Is the number of pallets in the warehouse increasing or decreasing at time $t = 4$? Give a reason for your answer. [2 points]

(c) Find the average rate at which pallets are delivered over the time interval $3 \le t \le 7$. Indicate units of measure. [2 points]

(d) At what time $t$, for $0 \le t \le 10$, is the number of pallets in the warehouse greatest? Find that number of pallets. Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^{10} D(t)\,dt = 501.991$ pallets.

(b) Let $P(t)$ be the number of pallets at time $t$. Then $P'(t) = D(t) - S(t)$, and $P'(4) = D(4) - S(4) = 18.264 > 0$. The number of pallets is increasing at $t = 4$ because the delivery rate is greater than the shipping rate.

(c) $\displaystyle\frac{1}{7 - 3}\int_3^7 D(t)\,dt = 53.288$ pallets per hour.

(d) $P(t) = 300 + \displaystyle\int_0^t \left(D(x) - S(x)\right)dx$ and $P'(t) = D(t) - S(t)$. On $0 \le t \le 10$, $P'(t) = 0$ only at $t = c = 4.775$ (calculator).

| $t$ | $P(t)$ |
|---|---|
| $0$ | $300$ |
| $4.775$ | $300 + \int_0^{4.775}(D - S)\,dt = 450.147$ |
| $10$ | $300 + \int_0^{10}(D - S)\,dt = 201.991$ |

By the Candidates Test, the number of pallets is greatest at $t = 4.775$ hours, when there are about $450.147$ pallets. (Also: $P' > 0$ on $[0, 4.775)$ and $P' < 0$ on $(4.775, 10]$, so the only interior critical point is the absolute maximum.)

**Answer:** (a) 501.991 pallets; (b) increasing, since $D(4) - S(4) = 18.264 > 0$; (c) 53.288 pallets per hour; (d) greatest at $t = 4.775$, about 450.147 pallets.

**Scoring notes**

- Missing $dt$ is fine. Units are required only in (c); a correct number without units earns the first point of (c) only.
- In (d), an answer with no justification earns at most the first two points. A candidates table that leaves out an endpoint does not earn the justification point.
- An answer of $t \approx 4.775$ with no number of pallets loses the second point of (d).
:::

:::rubric
a | Definite integral $\int_0^{10} D(t)\,dt$
a | Answer $501.991$.
b | Considers $D(4) - S(4)$ (or compares $D(4) = 70.264$ with $S(4) = 52$)
b | "increasing" with a reason based on that comparison.
c | $\frac{1}{4}\int_3^7 D(t)\,dt$
c | Answer $53.288$ with units pallets per hour.
d | Sets $D(t) - S(t) = 0$ (considers $P'(t) = 0$)
d | Identifies $t = 4.775$ and finds $P(4.775) = 450.147$
d | Justification (Candidates Test using $P(0) = 300$ and $P(10) = 201.991$, or a sign analysis of $P'$ on the whole interval).
:::

:::exercise (9 points), calculator allowed
Let $f(x) = 3 + 2\sin x$ and $g(x) = (x - 1)^2$. Let $R$ be the region enclosed by the graphs of $f$ and $g$. The graphs intersect at $x = a$ and $x = b$, where $a < 0 < b$.

(a) Find the area of $R$. [2 points]

(b) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is a rectangle whose height is twice the length of its base in $R$. Find the volume of the solid. [2 points]

(c) Find the volume of the solid generated when $R$ is revolved about the line $y = -1$. [3 points]

(d) The vertical line $x = k$ divides $R$ into two regions of equal area. Write, but do not solve, an equation involving one or more integrals whose solution gives $k$. [2 points]

::solution
Intersections (calculator): $f(x) = g(x)$ at $a = -0.45586$ and $b = 2.87698$; store them. On $a < x < b$, $f(x) > g(x)$.

(a) Area $= \displaystyle\int_a^b \left(f(x) - g(x)\right)dx = 10.492$.

(b) The base of each rectangle is $f(x) - g(x)$ and its height is $2(f(x) - g(x))$, so
$$V = \int_a^b 2\left(f(x) - g(x)\right)^2 dx = 80.388.$$

(c) On $[a, b]$ both graphs lie above $y = -1$, and $f$ is on top. Outer radius $f(x) + 1$, inner radius $g(x) + 1$:
$$V = \pi\int_a^b \left[\left(f(x) + 1\right)^2 - \left(g(x) + 1\right)^2\right]dx = 231.689.$$

(d) $\displaystyle\int_a^k \left(f(x) - g(x)\right)dx = \frac{1}{2}\int_a^b \left(f(x) - g(x)\right)dx$, with $a = -0.45586$ and $b = 2.87698$. (Equivalent: $\int_a^k (f - g)\,dx = \int_k^b (f - g)\,dx$. Not required: $k = 1.249$.)

**Answer:** (a) 10.492; (b) 80.388; (c) 231.689; (d) $\int_a^k (f - g)\,dx = \frac{1}{2}\int_a^b (f - g)\,dx$.

**Scoring notes**

- The intersection values do not earn a point by themselves, but they must be correct (to 3 decimal places, or stored) for the answer points.
- In (c), an integrand of the form $\left[(f(x) + 1) - (g(x) + 1)\right]^2$ earns only the first point. Radii $f(x) - 1$ and $g(x) - 1$ (wrong direction to the axis) also earn only the first point.
- In (b), using $(f(x) - g(x))^2$ (squares) earns no points.
- In (d), the right side may be written as the number $5.246$ (half of the area from (a)); setting the integral equal to the full area $10.492$ earns only the first point.
:::

:::rubric
a | Integral $\int_a^b (f(x) - g(x))\,dx$ with correct limits (the limits may be shown as decimals)
a | Answer $10.492$.
b | Integrand $2(f(x) - g(x))^2$
b | Answer $80.388$.
c | Constant $\pi$ and limits $a$ and $b$
c | Integrand $(f(x) + 1)^2 - (g(x) + 1)^2$
c | Answer $231.689$.
d | One integral with limits $a$ and $k$ (or $k$ and $b$) of $f(x) - g(x)$
d | Correct equation.
:::

:::exercise (9 points), no calculator
A particle moves along the $x$-axis for $0 \le t \le 10$ seconds. Its velocity $v(t)$, in meters per second, is a continuous function whose graph consists of line segments joining the points $(0, 0)$, $(2, 4)$, $(4, 4)$, $(6, 0)$, $(8, -4)$, and $(10, -2)$. At time $t = 0$ the particle is at position $x = -3$.

(a) Find the position of the particle at time $t = 8$. [2 points]

(b) Find the total distance traveled by the particle over the time interval $0 \le t \le 10$. [2 points]

(c) Is the speed of the particle increasing or decreasing at time $t = 9$? Give a reason for your answer. [2 points]

(d) At what time $t$, for $0 \le t \le 10$, is the particle farthest to the right? Find its position at that time. Justify your answer. [3 points]

::solution
Areas between the graph of $v$ and the $t$-axis: $[0, 2]$: $4$; $[2, 4]$: $8$; $[4, 6]$: $4$; $[6, 8]$: $-4$; $[8, 10]$: $-6$ (trapezoid with heights $4$ and $2$, below the axis).

(a) $x(8) = -3 + \displaystyle\int_0^8 v(t)\,dt = -3 + (4 + 8 + 4 - 4) = 9$.

(b) Total distance $= \displaystyle\int_0^{10} |v(t)|\,dt = 4 + 8 + 4 + 4 + 6 = 26$ meters.

(c) $v(9) = -3 < 0$, and $a(9) = v'(9) = \dfrac{-2 - (-4)}{10 - 8} = 1 > 0$. Since velocity and acceleration have opposite signs at $t = 9$, the speed is decreasing.

(d) $x'(t) = v(t)$. The only time in $(0, 10)$ where $v$ changes sign is $t = 6$: $v(t) > 0$ on $(0, 6)$ and $v(t) < 0$ on $(6, 10)$. So the particle moves right until $t = 6$ and left afterward.

Candidates: $x(0) = -3$, $x(6) = -3 + 16 = 13$, $x(10) = -3 + 6 = 3$. The particle is farthest to the right at $t = 6$, at position $x = 13$.

**Answer:** (a) $x(8) = 9$; (b) 26 meters; (c) decreasing, since $v(9) = -3 < 0$ and $a(9) = 1 > 0$; (d) $t = 6$, at $x = 13$.

**Scoring notes**

- In (a), an answer of $12$ (no initial position) earns 1 point.
- In (b), the displacement $6$ earns no points.
- In (c), stating only "$a(9) > 0$, so speed increases/decreases" with no reference to the sign of $v(9)$ earns no points.
- In (d), "$t = 6$ because $v(6) = 0$" alone does not earn the justification point; the sign change (or candidates) is needed.
:::

:::rubric
a | Uses $x(0) + \int_0^8 v(t)\,dt$ (initial position and an integral or area sum)
a | Answer $9$.
b | $\int_0^{10} |v(t)|\,dt$ or a sum of absolute areas
b | Answer $26$.
c | $v(9) < 0$ and $a(9) > 0$ (values or signs)
c | "decreasing" with the reason that $v$ and $a$ have opposite signs.
d | Considers where $v(t) = 0$ / changes sign ($t = 6$)
d | Answer $t = 6$, $x = 13$
d | Justification (sign change of $v$ from positive to negative at $t = 6$ with no other sign change, or Candidates Test with $x(0) = -3$ and $x(10) = 3$).
:::

:::exercise (9 points), no calculator
Let $R$ be the region in the first quadrant enclosed by the graphs of $y = 2\sqrt{x}$ and $y = x$.

(a) Find the area of $R$. [2 points]

(b) For $0 \le x \le 4$, let $h(x) = 2\sqrt{x} - x$ be the vertical distance between the two graphs. Find the average value of $h$ on the interval $[0, 4]$. [2 points]

(c) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $y$-axis is a square. Find the volume of the solid. [2 points]

(d) Find the volume of the solid generated when $R$ is revolved about the vertical line $x = 5$. [3 points]

::solution
The graphs meet where $2\sqrt{x} = x$, so $x = 0$ and $x = 4$ (points $(0, 0)$ and $(4, 4)$). For $0 < x < 4$, $2\sqrt{x} > x$.

(a) Area $= \displaystyle\int_0^4 \left(2\sqrt{x} - x\right)dx = \left[\frac{4}{3}x^{3/2} - \frac{x^2}{2}\right]_0^4 = \frac{32}{3} - 8 = \frac{8}{3}$.

(b) Average value $= \dfrac{1}{4 - 0}\displaystyle\int_0^4 h(x)\,dx = \frac{1}{4}\cdot\frac{8}{3} = \frac{2}{3}$.

(c) In terms of $y$: $y = 2\sqrt{x}$ gives $x = \dfrac{y^2}{4}$ (left boundary) and $y = x$ gives $x = y$ (right boundary), for $0 \le y \le 4$. The side of the square at height $y$ is $y - \dfrac{y^2}{4}$:
$$V = \int_0^4 \left(y - \frac{y^2}{4}\right)^2 dy = \int_0^4 \left(y^2 - \frac{y^3}{2} + \frac{y^4}{16}\right)dy = \frac{64}{3} - 32 + \frac{64}{5} = \frac{32}{15}.$$

(d) Washers perpendicular to the $y$-axis. The left boundary $x = \frac{y^2}{4}$ is farther from $x = 5$, so the outer radius is $5 - \frac{y^2}{4}$ and the inner radius is $5 - y$:
$$V = \pi\int_0^4 \left[\left(5 - \frac{y^2}{4}\right)^2 - (5 - y)^2\right]dy = \pi\int_0^4 \left(10y - \frac{7y^2}{2} + \frac{y^4}{16}\right)dy$$
$$= \pi\left[5y^2 - \frac{7y^3}{6} + \frac{y^5}{80}\right]_0^4 = \pi\left(80 - \frac{224}{3} + \frac{64}{5}\right) = \frac{272\pi}{15}.$$

**Answer:** (a) $\frac{8}{3}$; (b) $\frac{2}{3}$; (c) $\frac{32}{15}$; (d) $\frac{272\pi}{15}$.

**Scoring notes**

- Answers need not be simplified; for example, $\pi\left(80 - \frac{224}{3} + \frac{64}{5}\right)$ earns the answer point in (d).
- In (b), an answer of $\frac{8}{3}$ (no division by the interval length) earns only the first point if the $\frac{1}{4}$ factor is shown, and no points otherwise.
- In (c) and (d), an integral in $x$ with the $y$-limits $0$ to $4$ for the wrong variable earns no points. In (d), radii written in terms of $x$ earn no points.
- In (d), an integrand $\left[\left(5 - \frac{y^2}{4}\right) - (5 - y)\right]^2$ earns only the first point.
:::

:::rubric
a | Integral $\int_0^4 (2\sqrt{x} - x)\,dx$
a | Answer $\frac{8}{3}$.
b | $\frac{1}{4}\int_0^4 h(x)\,dx$
b | Answer $\frac{2}{3}$ (consistent with the area found in (a)).
c | Integral $\int_0^4 \left(y - \frac{y^2}{4}\right)^2 dy$
c | Answer $\frac{32}{15}$.
d | Constant $\pi$ and limits $0$ and $4$ in $y$
d | Integrand $\left(5 - \frac{y^2}{4}\right)^2 - (5 - y)^2$
d | Answer $\frac{272\pi}{15}$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Average value of a polynomial | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2 | Position from velocity and initial position | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 3 | Area between two curves (in $x$) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 4 | Amount at time $t$ = initial amount + accumulated rate | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 5 | Disc method about the $x$-axis | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 6 | Volume with square cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 7 | Area with respect to $y$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 8 | Washer method about $y = -1$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 9 | Total distance from acceleration | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 10 | Average value with $\ln$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 11 | Net change from a piecewise-linear rate graph | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 12 | Volume with semicircle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 13 | Area of regions with more than one intersection | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 14 | Washer method about a vertical line $x = 3$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 15 | Area between curves with calculator intersections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 16 | Total distance vs displacement (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 17 | Solving an accumulation equation for time | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 18 | Washer method about $y = -1$ (calculator) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 19 | Average value in context | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 20 | Volume with equilateral-triangle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| FRQ 1 | Rate in / rate out, average rate, absolute maximum by Candidates Test | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2 | Area, rectangle cross sections, washer about $y = -1$, equal-area line | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 3 | Particle motion from a velocity graph: position, distance, speed, farthest right | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Area, average value, square cross sections in $y$, washer about $x = 5$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
