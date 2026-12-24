---
title: AP Calculus AB Unit 5 worksheet: analytical applications of derivatives
description: "AP Calculus AB Unit 5, analytical applications of derivatives: 20 multiple-choice questions marked instantly and 4 nine-point free-response questions."
minutes: 100
type: pack
---

Work through this sheet when you have finished the lessons of Unit 5. Allow 28 minutes for Part A, 12 minutes for Part B and 15 minutes for each free-response question. Decimal answers should be correct to 3 places after the decimal point. All questions are written by Lemonmath in AP style; they are not real AP questions.

**What it covers.** The Mean Value Theorem, the Extreme Value Theorem, critical points, increasing and decreasing behavior, the first and second derivative tests, the Candidates Test, concavity and inflection points, connections between the graphs of $f$, $f'$ and $f''$, optimization, and the behavior of implicitly defined curves.

## Part A: no calculator

:::quiz test
::mc TH
Let $f(x) = x^3 - 2x$. What value of $c$ satisfies the conclusion of the Mean Value Theorem for $f$ on the interval $[1, 3]$?
A. $\sqrt{\dfrac{11}{3}}$
B. $\sqrt{\dfrac{13}{3}}$
C. $2$
D. $\dfrac{11}{3}$
::key B
$\dfrac{f(3)-f(1)}{3-1} = \dfrac{21-(-1)}{2} = 11$. Solve $f'(c) = 3c^2 - 2 = 11$: $c = \sqrt{13/3} \approx 2.08$, which is in $(1, 3)$. Choice A forgets the $-2$ in $f'$.

::mc TH
Let $f(x) = x^4 - 8x^2 + 3$. On which of the following intervals is $f$ decreasing?
A. $(-2, 0)$ and $(2, \infty)$
B. $(-\infty, 0)$ only
C. $(-2, 2)$
D. $(-\infty, -2)$ and $(0, 2)$
::key D
$f'(x) = 4x^3 - 16x = 4x(x-2)(x+2)$ is negative on $(-\infty, -2)$ and $(0, 2)$. Choice A lists the intervals where $f$ is increasing.

::mc VD
The derivative of a function $f$ is $f'(x) = (x-1)^2(x+3)(x-4)$. At which values of $x$ does $f$ have a relative minimum?
A. $x = 4$ only
B. $x = 1$ and $x = 4$
C. $x = -3$ only
D. $x = -3$ and $x = 1$
::key A
$f'$ changes from negative to positive only at $x = 4$. At $x = 1$ the factor $(x-1)^2$ does not change sign, so $f'$ stays negative; at $x = -3$, $f'$ changes from positive to negative (relative maximum).

::mc VD
What is the absolute minimum value of $f(x) = x^3 - 6x^2 + 9x + 2$ on the closed interval $[-1, 4]$?
A. $2$
B. $-2$
C. $-14$
D. $6$
::key C
$f'(x) = 3(x-1)(x-3)$. Candidates: $f(-1) = -14$, $f(1) = 6$, $f(3) = 2$, $f(4) = 6$. The minimum is $-14$, at the left endpoint. Choice A is only the relative minimum value; the endpoints must be checked.

::mc TH
On which interval is the graph of $f(x) = xe^{x}$ concave down?
A. $(-\infty, -1)$
B. $(-\infty, -2)$
C. $(-2, \infty)$
D. $(-1, \infty)$
::key B
$f'(x) = (x+1)e^x$ and $f''(x) = (x+2)e^x$, which is negative for $x < -2$. Choice A uses the sign of $f'$ instead of $f''$.

::mc VD
The second derivative of a function $f$ is $f''(x) = x^2(x-2)^3(x+4)$. How many points of inflection does the graph of $f$ have?
A. 1
B. 2
C. 3
D. 6
::key B
$f''$ changes sign at $x = -4$ and at $x = 2$ (odd powers). At $x = 0$ the factor $x^2$ does not change sign, so there is no inflection point there.

::mc VD
The function $f$ is differentiable on $[-3, 4]$. The graph of its derivative $f'$ consists of line segments joining the points $(-3, 2)$, $(-1, -2)$, $(1, 2)$, $(2, 0)$ and $(4, -2)$. At which values of $x$ in the open interval $(-3, 4)$ does $f$ have a relative maximum?
A. $x = -1$ and $x = 1$
B. $x = 0$ only
C. $x = 1$ only
D. $x = -2$ and $x = 2$
::key D
$f'(x) = 0$ at $x = -2$, $x = 0$ and $x = 2$. $f'$ changes from positive to negative at $x = -2$ and $x = 2$, so $f$ has relative maxima there. Choice A gives the extrema of $f'$ (inflection points of $f$).

::mc TH
Let $f(x) = 2x^3 - 3x^2 - 12x + 4$. What is the relative maximum value of $f$?
A. $11$
B. $-16$
C. $-1$
D. $4$
::key A
$f'(x) = 6(x-2)(x+1)$, $f''(x) = 12x - 6$. $f'(-1) = 0$ and $f''(-1) = -18 < 0$, so the relative maximum value is $f(-1) = 11$. Choice B is the relative minimum value $f(2)$.

::mc VD
A function $f$ satisfies $f'(x) > 0$ and $f''(x) < 0$ for all $x$. Which of the following lists could be values of $f$?
A. $f(0)=2,\ f(1)=3,\ f(2)=5,\ f(3)=8$
B. $f(0)=8,\ f(1)=7,\ f(2)=5,\ f(3)=2$
C. $f(0)=2,\ f(1)=5,\ f(2)=7,\ f(3)=8$
D. $f(0)=8,\ f(1)=5,\ f(2)=3,\ f(3)=2$
::key C
$f' > 0$ means the values increase; $f'' < 0$ means the increases get smaller. In C the increases are $3, 2, 1$. Choice A is increasing but concave up.

::mc VD
A community garden has 120 meters of fencing. It will enclose a rectangular plot that lies along a straight stone wall (no fencing is needed along the wall) and use one more fence, perpendicular to the wall, to split the plot into two sections. What is the largest total area, in square meters, that the plot can have?
A. 900
B. 1200
C. 1800
D. 2400
::key B
With $x$ the length of each fence perpendicular to the wall and $y$ the length parallel to it, $3x + y = 120$ and $A = x(120 - 3x)$. $A'(x) = 120 - 6x = 0$ gives $x = 20$, $y = 60$, and $A'' = -6 < 0$, so the maximum area is $1200$ m². Choice C forgets the dividing fence ($2x + y = 120$).

::mc VD
At which points on the curve $2x^2 + 2xy + y^2 = 8$ is the tangent line horizontal?
A. $(2, -4)$ and $(-2, 4)$
B. $(2, 0)$ and $(-2, 0)$
C. $(2\sqrt{2}, -2\sqrt{2})$ and $(-2\sqrt{2}, 2\sqrt{2})$
D. $(0, 2\sqrt{2})$ and $(0, -2\sqrt{2})$
::key A
$\dfrac{dy}{dx} = -\dfrac{4x + 2y}{2x + 2y} = -\dfrac{2x+y}{x+y}$. A horizontal tangent needs $y = -2x$; then $2x^2 - 4x^2 + 4x^2 = 2x^2 = 8$, so $x = \pm 2$, giving $(2,-4)$ and $(-2,4)$ (the denominator $x + y = \mp 2 \ne 0$). Choice C sets the denominator equal to 0 (vertical tangents); B and D are only the intercepts of the curve.

::mc VD
The function $f$ is differentiable for all real numbers. Selected values of $f$ are shown below.

| $x$ | 0 | 2 | 5 | 7 |
|---|---|---|---|---|
| $f(x)$ | 3 | 7 | 7 | 1 |

Which of the following must be true?
A. $f'(c) = 0$ for some $c$ in $(0, 2)$
B. $f'(c) = -3$ for some $c$ in $(5, 7)$
C. $f'(c) = 2$ for some $c$ in $(2, 7)$
D. $f(c) = 8$ for some $c$ in $(0, 7)$
::key B
$f$ is differentiable (so continuous) on $[5, 7]$, so by the MVT $f'(c) = \dfrac{1-7}{7-5} = -3$ for some $c$ in $(5, 7)$. A would need $f(0) = f(2)$; the average rate on $[2, 7]$ is $-6/5$, not $2$; and nothing forces $f$ to reach 8.

::mc VD
The derivative of a function $f$ is $f'(x) = x^2 e^{-x}$. At which values of $x$ does the graph of $f$ have a point of inflection?
A. $x = 0$ only
B. $x = 2$ only
C. $x = 0$ and $x = 2$
D. The graph of $f$ has no point of inflection.
::key C
$f''(x) = 2xe^{-x} - x^2e^{-x} = x(2-x)e^{-x}$, which changes sign at both $x = 0$ and $x = 2$. Choice A uses the zero of $f'$ instead of $f''$.

::mc VDC
What is the minimum distance between the point $(5, 0)$ and the curve $y = \sqrt{x}$?
A. $\sqrt{5}$
B. $\dfrac{9}{2}$
C. $\dfrac{19}{4}$
D. $\dfrac{\sqrt{19}}{2}$
::key D
Minimize the squared distance $S(x) = (x-5)^2 + (\sqrt{x})^2 = (x-5)^2 + x$ for $x \ge 0$. $S'(x) = 2(x-5) + 1 = 0$ gives $x = 9/2$, $S = 19/4$ (smaller than $S(0) = 25$), so the distance is $\sqrt{19}/2$. Choice C forgets to take the square root.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
The derivative of a function $f$ is $f'(x) = e^{0.5x} - 3x$. On the open interval $0 < x < 7$, at what value of $x$ does $f$ have a relative minimum?
A. 0.409
B. 3.584
C. 5.666
D. 2.197
::key C
$f'(x) = 0$ at $x = 0.409$ and $x = 5.666$. $f'$ changes from negative to positive at $x = 5.666$ (relative minimum). Choice A is the relative maximum; choice B is where $f'$ is smallest.

::mc VD
Let $f(x) = xe^{-x/2}$. What value of $c$ in the open interval $(0, 4)$ satisfies the conclusion of the Mean Value Theorem for $f$ on $[0, 4]$?
A. 1.443
B. 2.000
C. 0.146
D. 0.135
::key A
The average rate of change is $\dfrac{4e^{-2} - 0}{4} = e^{-2} \approx 0.135$. Solve $f'(c) = (1 - c/2)e^{-c/2} = e^{-2}$: $c = 1.443$. Choice C solves $f(c) = 0.135$ instead of $f'(c) = 0.135$; choice D is the average rate itself.

::mc VD
The derivative of a function $f$ is $f'(x) = e^{-x} + \sin x$. On the open interval $0 < x < 4$, at what value of $x$ does the graph of $f$ have a point of inflection?
A. 3.183
B. 1.571
C. 1.746
D. 1.293
::key D
$f''(x) = -e^{-x} + \cos x$ is zero at $x = 1.293$ and changes from positive to negative there. Choice A is where $f'(x) = 0$ (a relative extremum of $f$).

::mc VDC
The depth of water at a harbor entrance, in feet, is modeled by $D(t) = 20 + 6\sin(0.5t) - 0.3t$, where $t$ is measured in hours and $0 \le t \le 10$. What is the minimum depth of the water, in feet, during this time interval?
A. 11.143
B. 11.246
C. 14.000
D. 25.088
::key A
$D'(t) = 3\cos(0.5t) - 0.3 = 0$ at $t = 2.941$ and $t = 9.625$. Candidates: $D(0) = 20$, $D(2.941) = 25.088$, $D(9.625) = 11.143$, $D(10) = 11.246$. The minimum is $11.143$ ft. Choice B is the endpoint value, which is close but larger.

::mc VDC
A rectangle has its base on the $x$-axis and its two upper vertices on the graph of $y = \cos x$, where $-\frac{\pi}{2} \le x \le \frac{\pi}{2}$. What is the maximum possible area of the rectangle?
A. 0.561
B. 0.860
C. 1.122
D. 2.000
::key C
With upper vertices at $(\pm x, \cos x)$, the area is $A(x) = 2x\cos x$ for $0 < x < \frac{\pi}{2}$. $A'(x) = 2\cos x - 2x\sin x = 0$ at $x = 0.860$, and $A(0.860) = 1.122$. Choice A forgets the factor 2 (half the rectangle); choice D is the area of the whole region under the arch.

::mc VDC
The derivative of a function $f$ is $f'(x) = 2\sin x - 0.4x$. On which open interval in $0 < x < 8$ is $f$ both decreasing and concave up?
A. $(0, 1.369)$
B. $(1.369, 4.914)$
C. $(2.596, 4.914)$
D. $(4.914, 7.653)$
::key D
$f$ is decreasing where $f'(x) < 0$, which is $(2.596, 8)$. $f$ is concave up where $f''(x) = 2\cos x - 0.4 > 0$, that is $\cos x > 0.2$: $(0, 1.369)$ and $(4.914, 7.653)$. Both hold on $(4.914, 7.653)$. Choice C is decreasing but concave down.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A greenhouse is warmed in the morning and its vents open and close automatically. The temperature inside the greenhouse, in degrees Celsius, is modeled by

$$G(t) = 15 + 2te^{-0.2t} + 1.5\sin t,$$

where $t$ is measured in hours after 6 a.m. and $0 \le t \le 12$.

(a) Find $G'(3)$. Using correct units, explain the meaning of $G'(3)$ in the context of the problem. [2 points]

(b) Find the average rate of change of $G$ over the interval $0 \le t \le 6$. Must there be a time $t$, $0 < t < 6$, at which $G'(t)$ equals this average rate of change? Justify your answer. [2 points]

(c) Find the absolute maximum temperature in the greenhouse for $0 \le t \le 12$, and the time at which it occurs. Justify your answer. [3 points]

(d) At what time $t$, $0 \le t \le 12$, is the temperature in the greenhouse decreasing most rapidly? Justify your answer. [2 points]

::solution
(a) $G'(3) = -1.046$ (calculator). At 9 a.m. ($t = 3$), the temperature in the greenhouse is decreasing at a rate of 1.046 degrees Celsius per hour.

(b) $\dfrac{G(6) - G(0)}{6 - 0} = \dfrac{18.195 - 15}{6} = 0.533$ degrees Celsius per hour.
Yes. $G$ is differentiable on $[0, 6]$, so it is continuous on $[0, 6]$ and differentiable on $(0, 6)$. By the Mean Value Theorem there is a time $c$ in $(0, 6)$ with $G'(c) = 0.533$. (Such times are $t = 1.810$ and $t = 5.084$; finding them is not required.)

(c) $G'(t) = 0$ at $t = 2.103$, $t = 4.679$, $t = 7.699$ and $t = 11.173$.

| $t$ | 0 | 2.103 | 4.679 | 7.699 | 11.173 | 12 |
|---|---|---|---|---|---|---|
| $G(t)$ | 15 | 19.054 | 17.172 | 19.784 | 15.915 | 16.372 |

$G$ is continuous on $[0, 12]$, so by the Extreme Value Theorem it has an absolute maximum there, at a critical point or an endpoint. By the Candidates Test, the absolute maximum temperature is 19.784 degrees Celsius, at $t = 7.699$ hours (about 1:42 p.m.).

(d) The temperature decreases most rapidly where $G'(t)$ has its least value on $[0, 12]$. $G'$ can have its minimum only at an endpoint or where $G''(t) = 0$: $G''(t) = 0$ at $t = 3.326$, $t = 6.225$ and $t = 9.429$.

| $t$ | 0 | 3.326 | 6.225 | 9.429 | 12 |
|---|---|---|---|---|---|
| $G'(t)$ | 3.5 | $-1.130$ | 1.356 | $-1.769$ | 1.012 |

The least value of $G'(t)$ is $-1.769$, so the temperature is decreasing most rapidly at $t = 9.429$ hours.

**Answer:** (a) $-1.046$ °C/hr, decreasing; (b) $0.533$, yes by MVT; (c) 19.784 °C at $t = 7.699$; (d) $t = 9.429$.

**Scoring notes**

- In (a), saying only "the rate of change of temperature is $-1.046$" does not earn the meaning point; it must say the temperature is decreasing (or changing at $-1.046$) degrees Celsius per hour at $t = 3$.
- In (b), naming the MVT without any hypothesis does not earn the second point. "Because $G$ is continuous and differentiable" is enough.
- In (c), an answer with no justification, or a justification that uses only a first-derivative test at $t = 7.699$ without comparing to the other candidates, earns at most the first two points.
- In (d), choosing $t = 9.429$ only because it is a zero of $G''$ (without comparing $G'$ values, or without the endpoints) does not earn the second point.
:::

:::rubric
a | $G'(3) = -1.046$
a | The meaning: temperature decreasing at 1.046 degrees Celsius per hour at time $t = 3$ (units and time both needed).
b | The average rate of change $0.533$
b | "yes" with the Mean Value Theorem and its hypothesis ($G$ is differentiable, hence continuous, on the interval).
c | Considering $G'(t) = 0$
c | Identifying the candidates (the interior critical points and both endpoints)
c | The answer 19.784 at $t = 7.699$ with a Candidates Test justification.
d | Considering $G''(t) = 0$ (or the minimum of $G'$) together with the endpoints
d | $t = 9.429$ with justification comparing the values of $G'$.
:::

:::exercise (9 points), calculator allowed
A company makes open-top storage bins with a square base. Each bin must hold 3 cubic meters. The material for the base costs 14 dollars per square meter, and the material for the four sides costs 9 dollars per square meter. Let $x$ be the side length of the base and $h$ the height of the bin, both in meters.

(a) Show that the cost of the materials for one bin, in dollars, is $C(x) = 14x^2 + \dfrac{108}{x}$. [2 points]

(b) Find the value of $x$ that minimizes $C(x)$ for $x > 0$. Justify that your answer gives an absolute minimum. [3 points]

(c) Find the minimum cost of the materials and the height of the bin that has this cost. Indicate units of measure. [2 points]

(d) A new shelf design requires the side of the base to be at most 1.2 meters, so $0 < x \le 1.2$. Find the minimum cost of the materials under this requirement. Justify your answer. [2 points]

::solution
(a) The volume is $x^2 h = 3$, so $h = \dfrac{3}{x^2}$. The base costs $14x^2$ and the four sides, each of area $xh$, cost $9 \cdot 4xh = 36x \cdot \dfrac{3}{x^2} = \dfrac{108}{x}$. So $C(x) = 14x^2 + \dfrac{108}{x}$.

(b) $C'(x) = 28x - \dfrac{108}{x^2}$. $C'(x) = 0$ when $x^3 = \dfrac{108}{28} = \dfrac{27}{7}$, so $x = 1.568$ m.
$C''(x) = 28 + \dfrac{216}{x^3} > 0$ for all $x > 0$, so $C$ is concave up on $(0, \infty)$ and $x = 1.568$ is its only critical point. Therefore $C$ has an absolute minimum at $x = 1.568$. (Equivalently: $C'(x) < 0$ for $0 < x < 1.568$ and $C'(x) > 0$ for $x > 1.568$, so $C$ decreases and then increases.)

(c) $C(1.568) = 103.298$ dollars. The height is $h = \dfrac{3}{(1.568)^2} = 1.220$ meters.

(d) From (b), $C'(x) < 0$ for $0 < x < 1.568$, so $C$ is decreasing on $(0, 1.2]$. The minimum on $0 < x \le 1.2$ therefore occurs at $x = 1.2$: $C(1.2) = 14(1.44) + \dfrac{108}{1.2} = 20.16 + 90 = 110.16$ dollars.

**Answer:** (b) $x = 1.568$ m; (c) 103.298 dollars, height 1.220 m; (d) 110.16 dollars at $x = 1.2$.

**Scoring notes**

- In (a), a "show that" part must show where $108/x$ comes from; writing only the final formula earns no points.
- In (b), "$C''(1.568) > 0$, so relative minimum" alone earns the justification point only if the response also says that $x = 1.568$ is the only critical point on $x > 0$.
- In (d), the answer 103.298 dollars earns no points: $x = 1.568$ is not allowed.
:::

:::rubric
a | $h = 3/x^2$ from the volume
a | The cost of the sides $9 \cdot 4xh$ leading to $108/x$ (the base term $14x^2$ must appear).
b | $C'(x)$
b | $x = 1.568$
b | A justification of the absolute minimum (only critical point with $C'' > 0$, or the sign change of $C'$ from negative to positive with $x = 1.568$ the only critical point on $x > 0$).
c | The minimum cost 103.298 dollars
c | The height 1.220 meters. This part asks for units: if units are missing or wrong on either answer, one point is lost in total for (c) (not one point per answer).
d | Stating that $C$ is decreasing on $(0, 1.2]$ (because $C'(x) < 0$ there)
d | The minimum cost 110.16 dollars at $x = 1.2$.
:::

:::exercise (9 points), no calculator
The function $f$ is differentiable on the closed interval $[-4, 5]$. The graph of its derivative $f'$ consists of four line segments joining the points $(-4, -2)$, $(-1, 4)$, $(1, 0)$, $(3, -2)$ and $(5, 2)$. The graph of $f'$ meets the $x$-axis at $x = -3$, $x = 1$ and $x = 4$.

| $x$ | $-4$ | $-3$ | $-1$ | $1$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $-2$ | $0$ | $4$ | $0$ | $-2$ | $0$ | $2$ |

(a) Find the $x$-coordinates of all points in the open interval $(-4, 5)$ at which $f$ has a relative minimum and at which $f$ has a relative maximum. Justify your answers. [3 points]

(b) Find all open intervals on which the graph of $f$ is concave down. Justify your answer. [2 points]

(c) Let $g(x) = f(x) - x$. Find the $x$-coordinates of all points in the open interval $(-4, 5)$ at which $g$ has a relative minimum. Justify your answer. [2 points]

(d) Is there a value $c$, $1 < c < 5$, for which $f''(c) = \dfrac{1}{2}$? Justify your answer. [2 points]

::solution
(a) $f$ has relative minima at $x = -3$ and $x = 4$, because $f'$ changes from negative to positive at each of these values.
$f$ has a relative maximum at $x = 1$, because $f'$ changes from positive to negative there.

(b) The graph of $f$ is concave down on $(-1, 3)$, because $f'$ is decreasing on this interval (the segments of the graph of $f'$ from $x = -1$ to $x = 3$ have negative slopes, $-2$ and $-1$).

(c) $g'(x) = f'(x) - 1$, so $g'(x) = 0$ where $f'(x) = 1$.
On $[-4, -1]$: $f'(x) = -2 + 2(x + 4) = 1$ gives $x = -2.5$.
On $[-1, 1]$: $f'(x) = 4 - 2(x + 1) = 1$ gives $x = 0.5$.
On $[1, 3]$: $f'(x) \le 0$, so $f'(x) \ne 1$.
On $[3, 5]$: $f'(x) = -2 + 2(x - 3) = 1$ gives $x = 4.5$.
$g'(x) = f'(x) - 1$ changes from negative to positive at $x = -2.5$ and at $x = 4.5$, so $g$ has relative minima at $x = -2.5$ and $x = 4.5$. (At $x = 0.5$, $g'$ changes from positive to negative, a relative maximum.)

(d) No. On $(1, 3)$, $f''(x) = -1$ (slope of the segment from $(1, 0)$ to $(3, -2)$); on $(3, 5)$, $f''(x) = 2$; and $f''(3)$ does not exist because the graph of $f'$ has a corner at $x = 3$. So $f''(c)$ is never $\frac{1}{2}$ on $(1, 5)$.
Note: $\dfrac{f'(5) - f'(1)}{5 - 1} = \dfrac{2 - 0}{4} = \dfrac{1}{2}$, but the Mean Value Theorem cannot be applied to $f'$ on $[1, 5]$, because $f'$ is not differentiable at $x = 3$.

**Answer:** (a) relative minima at $x = -3, 4$; relative maximum at $x = 1$; (b) $(-1, 3)$; (c) $x = -2.5$ and $x = 4.5$; (d) no.

**Scoring notes**

- In (a), "$f'(x) = 0$" alone is not a justification; the sign change must be stated. A justification that refers to "the graph" without saying which function changes sign earns no justification point.
- In (b), saying "$f'' < 0$" is accepted as justification; saying "$f' < 0$" is not.
- In (b), the interval may be written with closed endpoints $[-1, 3]$.
- In (c), including $x = 0.5$ as a relative minimum loses the second point.
- In (d), "yes, by the Mean Value Theorem" earns no points.
:::

:::rubric
a | The relative minima at $x = -3$ and $x = 4$
a | The relative maximum at $x = 1$
a | The justification using the sign change of $f'$.
b | The interval $(-1, 3)$
b | The justification ($f'$ decreasing).
c | $g'(x) = f'(x) - 1$ (or for considering $f'(x) = 1$)
c | $x = -2.5$ and $x = 4.5$ with the justification that $g'$ changes from negative to positive.
d | Identifying $f''(x) = -1$ on $(1, 3)$ and $f''(x) = 2$ on $(3, 5)$, or for computing $\frac{f'(5) - f'(1)}{4} = \frac{1}{2}$ and noting $f'$ is not differentiable at $x = 3$
d | The answer "no" with a correct explanation.
:::

:::exercise (9 points), no calculator
Consider the curve given by $3y^2 - 2xy + x^2 = 8$.

(a) Show that $\dfrac{dy}{dx} = \dfrac{y - x}{3y - x}$. [2 points]

(b) Find all points on the curve at which the tangent line is horizontal. [2 points]

(c) Find all points on the curve at which the tangent line is vertical. [2 points]

(d) Let $y = f(x)$ be the function, defined near $x = 2$, whose graph is the part of the curve that contains the point $(2, 2)$. Determine whether $f$ has a relative minimum, a relative maximum, or neither at $x = 2$. Justify your answer. [3 points]

::solution
(a) Differentiate implicitly with respect to $x$:
$6y\dfrac{dy}{dx} - 2y - 2x\dfrac{dy}{dx} + 2x = 0$, so $(6y - 2x)\dfrac{dy}{dx} = 2y - 2x$ and $\dfrac{dy}{dx} = \dfrac{2y - 2x}{6y - 2x} = \dfrac{y - x}{3y - x}$.

(b) A horizontal tangent needs $y - x = 0$ (with $3y - x \ne 0$). Substitute $y = x$: $3x^2 - 2x^2 + x^2 = 2x^2 = 8$, so $x = \pm 2$. The points are $(2, 2)$ and $(-2, -2)$; at these points $3y - x = \pm 4 \ne 0$.

(c) A vertical tangent needs $3y - x = 0$ (with $y - x \ne 0$). Substitute $x = 3y$: $3y^2 - 6y^2 + 9y^2 = 6y^2 = 8$, so $y = \pm \dfrac{2}{\sqrt{3}}$ and $x = 3y = \pm 2\sqrt{3}$. The points are $\left(2\sqrt{3}, \dfrac{2}{\sqrt{3}}\right)$ and $\left(-2\sqrt{3}, -\dfrac{2}{\sqrt{3}}\right)$; at these points $y - x = \mp \dfrac{4}{\sqrt{3}} \ne 0$.

(d) At $(2, 2)$, $\dfrac{dy}{dx} = \dfrac{2 - 2}{6 - 2} = 0$, so $f'(2) = 0$.
$\dfrac{d^2y}{dx^2} = \dfrac{\left(\frac{dy}{dx} - 1\right)(3y - x) - (y - x)\left(3\frac{dy}{dx} - 1\right)}{(3y - x)^2}$.
At $(2, 2)$ with $\frac{dy}{dx} = 0$: $\dfrac{d^2y}{dx^2} = \dfrac{(0 - 1)(4) - (0)(-1)}{4^2} = -\dfrac{1}{4}$.
Since $f'(2) = 0$ and $f''(2) = -\frac{1}{4} < 0$, $f$ has a relative maximum at $x = 2$ by the Second Derivative Test.

**Answer:** (b) $(2, 2)$ and $(-2, -2)$; (c) $\left(2\sqrt{3}, \frac{2}{\sqrt{3}}\right)$ and $\left(-2\sqrt{3}, -\frac{2}{\sqrt{3}}\right)$; (d) relative maximum, since $f'(2) = 0$ and $f''(2) = -\frac{1}{4} < 0$.

**Scoring notes**

- In (a), a response that starts from the given answer and works backward earns no points.
- In (b) and (c), giving only $x$-values earns the first point but not the second. Checking that the other part of the fraction is nonzero is good practice but is not required for the point.
- In (c), $\left(\pm 2\sqrt{3}, \pm\frac{2\sqrt{3}}{3}\right)$ is an equivalent form.
- In (d), the third point requires both the value $-\frac{1}{4}$ (or a correct sign with a correct expression) and the conclusion. A first derivative test argument is accepted for the conclusion only if it correctly shows the sign change of $\frac{dy}{dx}$ near $x = 2$ on this branch.
:::

:::rubric
a | The implicit derivative of $3y^2 - 2xy + x^2$ (product rule on $-2xy$ and chain rule on $3y^2$)
a | Solving for $\frac{dy}{dx}$ to reach the given form.
b | Setting $y - x = 0$ and substituting into the curve
b | Both points $(2, 2)$ and $(-2, -2)$.
c | Setting $3y - x = 0$ and substituting into the curve
c | Both points.
d | $f'(2) = 0$
d | An implicit expression for $\frac{d^2y}{dx^2}$
d | $f''(2) = -\frac{1}{4}$ and the conclusion "relative maximum" using the Second Derivative Test.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Mean Value Theorem: find $c$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 2 | Increasing/decreasing intervals from $f'$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 3 | First derivative test (repeated factor) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 4 | Candidates Test on a closed interval | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 5 | Concavity from $f''$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 6 | Inflection points from a factored $f''$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 7 | Relative extrema from the graph of $f'$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 8 | Second derivative test | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 9 | Connecting signs of $f'$, $f''$ to values of $f$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 10 | Optimization (fencing) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 11 | Horizontal tangents of an implicit curve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 12 | MVT from a table (which statement must be true) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| 13 | Inflection points from a formula for $f'$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 14 | Optimization (minimum distance) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 15 | Relative minimum from $f'$ (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 16 | Mean Value Theorem (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 17 | Inflection point from $f'$ (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 18 | Candidates Test in context (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 19 | Optimization: inscribed rectangle (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 20 | Decreasing and concave up from $f'$ (calculator) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| FRQ 1(a) | Meaning of a derivative in context with units | [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| FRQ 1(b) | MVT with hypotheses | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 1(c) | Absolute maximum by the Candidates Test | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 1(d) | Most rapid decrease: minimize $G'$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| FRQ 2(a)–(c) | Optimization: model, critical point, absolute minimum justification | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 2(d) | Optimization with a restricted domain | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| FRQ 3(a)–(b) | Extrema and concavity from the graph of $f'$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 3(c) | Relative extrema of $g(x) = f(x) - x$ | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| FRQ 3(d) | When the MVT does not apply (to $f'$) | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 4(a)–(c) | Implicit differentiation, horizontal and vertical tangents | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| FRQ 4(d) | Second derivative test on an implicit curve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
