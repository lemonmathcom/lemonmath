---
title: AP Calculus AB Unit 6 worksheet: integration and accumulation
description: "AP Calculus AB Unit 6, integration and accumulation: 20 multiple-choice questions marked instantly and 4 nine-point free-response questions."
minutes: 100
type: pack
---

Work through this sheet when you have finished the lessons of Unit 6. Allow 28 minutes for Part A, 12 minutes for Part B and 15 minutes for each free-response question. Decimal answers should be correct to 3 places after the decimal point. All questions are written by Lemonmath in AP style; they are not real AP questions.

**What it covers.** Accumulation from a rate, Riemann and trapezoidal sums (including uneven tables), definite integrals as limits of Riemann sums, accumulation functions, both parts of the Fundamental Theorem of Calculus (with the chain rule), properties of integrals, basic antiderivatives, u-substitution, long division and completing the square.

## Part A: no calculator

:::quiz test
::mc TH
$\displaystyle\int \left(8x^3 + \frac{3}{x^4}\right)dx =$
A. $2x^4 + x^{-3} + C$
B. $24x^2 - 12x^{-5} + C$
C. $2x^4 - x^{-3} + C$
D. $2x^4 - \frac{3}{5}x^{-5} + C$
::key C
$\int 8x^3\,dx = 2x^4$ and $\int 3x^{-4}\,dx = \frac{3x^{-3}}{-3} = -x^{-3}$. Choice A drops the negative sign from dividing by $-3$; B differentiates instead of integrating.

::mc TH
$\displaystyle\int_1^4 \left(3\sqrt{x} + 2\right)dx =$
A. $20$
B. $14$
C. $24$
D. $3$
::key A
An antiderivative is $2x^{3/2} + 2x$, so the value is $(16 + 8) - (2 + 2) = 20$. Choice C forgets to subtract the value at the lower limit; D computes $f(4) - f(1)$ instead of using an antiderivative.

::mc TH
Sap is collected from a maple tree at a rate of $S(t)$ liters per day, where $t$ is measured in days. Which of the following is the best interpretation of $\displaystyle\int_3^{10} S(t)\,dt = 12$?
A. The average rate of sap collection from day 3 to day 10 is 12 liters per day.
B. On day 10, the total amount of sap collected is 12 liters.
C. The rate of sap collection increased by 12 liters per day from day 3 to day 10.
D. A total of 12 liters of sap was collected from day 3 to day 10.
::key D
The definite integral of a rate gives the net amount accumulated over the interval: 12 liters were collected between day 3 and day 10. The average rate would be $12/7$ liters per day, not 12.

::mc VD
The continuous function $f$ has the values shown in the table.

| $t$ | 0 | 2 | 5 | 6 | 10 |
|---|---|---|---|---|---|
| $f(t)$ | 4 | 7 | 3 | 8 | 5 |

What is the left Riemann sum approximation of $\displaystyle\int_0^{10} f(t)\,dt$ using the four subintervals indicated by the table?
A. $51$
B. $64$
C. $57.5$
D. $55$
::key B
Widths are 2, 3, 1, 4. Left sum $= 4(2) + 7(3) + 3(1) + 8(4) = 64$. Choice A is the right sum (51), C is the trapezoidal sum (57.5), and D wrongly uses equal widths of 2.5.

::mc VD
Which of the following is equal to $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\left(1+\frac{3k}{n}\right)^2\frac{3}{n}$?
A. $\displaystyle\int_1^4 3x^2\,dx$
B. $\displaystyle\int_1^4 x^2\,dx$
C. $\displaystyle\int_0^1 (1+3x)^2\,dx$
D. $\displaystyle\int_0^3 x^2\,dx$
::key B
With $\Delta x = \frac{3}{n}$ and $x_k = 1 + \frac{3k}{n}$, the sum runs over $[1, 4]$ with $f(x) = x^2$, so the limit is $\int_1^4 x^2\,dx\ (=21)$. Choice A puts the $\Delta x$ factor 3 into the integrand; C uses $\Delta x = \frac1n$.

::mc VD
Let $g(x) = \displaystyle\int_2^{x^2}\sqrt{t^2+9}\,dt$. What is $g'(2)$?
A. $5$
B. $4\sqrt{13}$
C. $\sqrt{13}$
D. $20$
::key D
By FTC with the chain rule, $g'(x) = \sqrt{(x^2)^2 + 9}\cdot 2x$, so $g'(2) = \sqrt{25}\cdot 4 = 20$. Choice A forgets the factor $2x$.

::mc TH
The functions $f$ and $g$ are continuous, with $\displaystyle\int_0^5 f(x)\,dx = 8$, $\displaystyle\int_3^5 f(x)\,dx = -2$, and $\displaystyle\int_0^3 g(x)\,dx = 4$. What is $\displaystyle\int_0^3 \big(2f(x) - 3g(x) + 1\big)\,dx$?
A. $11$
B. $3$
C. $9$
D. $8$
::key A
$\int_0^3 f = 8 - (-2) = 10$, so the value is $2(10) - 3(4) + \int_0^3 1\,dx = 20 - 12 + 3 = 11$. Choice B adds $-2$ instead of subtracting it; C integrates the 1 as 1 instead of 3.

::mc TH
$\displaystyle\int \frac{x}{(x^2+4)^3}\,dx =$
A. $-\dfrac{1}{2(x^2+4)^2} + C$
B. $\dfrac{1}{4(x^2+4)^2} + C$
C. $-\dfrac{1}{4(x^2+4)^2} + C$
D. $-\dfrac{1}{8(x^2+4)^4} + C$
::key C
With $u = x^2 + 4$, $du = 2x\,dx$: $\frac12\int u^{-3}\,du = \frac12\cdot\frac{u^{-2}}{-2} = -\frac{1}{4(x^2+4)^2} + C$. Choice A forgets the $\frac12$ from $du$.

::mc VD
Using the substitution $u = x^2 + 5$, the integral $\displaystyle\int_0^2 \frac{x}{\sqrt{x^2+5}}\,dx$ is equal to which of the following?
A. $\displaystyle\int_0^2 \frac{1}{2}u^{-1/2}\,du$
B. $\displaystyle\int_5^9 u^{-1/2}\,du$
C. $\displaystyle\int_5^9 2u^{-1/2}\,du$
D. $\displaystyle\int_5^9 \frac{1}{2}u^{-1/2}\,du$
::key D
$x\,dx = \frac12 du$, and the limits change to $u(0) = 5$, $u(2) = 9$. Choice A keeps the $x$-limits; B forgets the $\frac12$; C multiplies by 2 instead of dividing.

::mc VD
The graph of the continuous function $f$ on $0 \le x \le 8$ consists of line segments joining the points $(0,-2)$, $(1,0)$, $(3,4)$, $(5,0)$, $(6,-2)$, and $(8,-2)$. Let $g(x) = \displaystyle\int_0^x f(t)\,dt$.

What is $g(6)$?
A. $6$
B. $10$
C. $8$
D. $7$
::key A
Signed areas: $[0,1]$: $-1$; $[1,3]$: $+4$; $[3,5]$: $+4$; $[5,6]$: $-1$. So $g(6) = 6$. Choice B adds all areas as positive.

::mc VD
The graph of the continuous function $f$ on $0 \le x \le 8$ consists of line segments joining the points $(0,-2)$, $(1,0)$, $(3,4)$, $(5,0)$, $(6,-2)$, and $(8,-2)$. Let $g(x) = \displaystyle\int_0^x f(t)\,dt$.

On which of the following intervals is the graph of $g$ concave up?
A. $(1, 5)$ only
B. $(0, 1)$ and $(5, 8)$
C. $(0, 3)$ only
D. $(3, 6)$ only
::key C
$g'' = f'$, so $g$ is concave up where $f$ is increasing: $f$ increases on $(0,3)$. On $(6,8)$ $f$ is constant, so $g$ is linear there. Choice A is where $g$ is increasing ($f > 0$).

::mc VD
$\displaystyle\int \frac{x^2+3}{x+1}\,dx =$
A. $\dfrac{x^2}{2} + x + 4\ln|x+1| + C$
B. $\dfrac{x^2}{2} - x + 4\ln|x+1| + C$
C. $\dfrac{x^2}{2} - x + 2\ln|x+1| + C$
D. $(x^2+3)\ln|x+1| + C$
::key B
Long division gives $\frac{x^2+3}{x+1} = x - 1 + \frac{4}{x+1}$, so the antiderivative is $\frac{x^2}{2} - x + 4\ln|x+1| + C$. Choice A has a sign slip in the quotient.

::mc VD
$\displaystyle\int_{-3}^{-1} \frac{1}{x^2+6x+13}\,dx =$
A. $\dfrac{\pi}{8}$
B. $\dfrac{\pi}{4}$
C. $\ln 2$
D. $\arctan 2$
::key A
$x^2 + 6x + 13 = (x+3)^2 + 4$, so the antiderivative is $\frac12\arctan\frac{x+3}{2}$; the value is $\frac12\left(\arctan 1 - \arctan 0\right) = \frac{\pi}{8}$. Choice B forgets the factor $\frac12$; D treats the denominator as $(x+3)^2 + 1$, giving $\arctan(x+3)$.

::mc VD
The function $f$ is continuous, and for some constant $a$, $\displaystyle\int_a^x f(t)\,dt = x^2 - 2x - 8$ for all real numbers $x$. Which of the following could be the value of $a$?
A. $1$
B. $-4$
C. $8$
D. $4$
::key D
Setting $x = a$ gives $0 = a^2 - 2a - 8 = (a-4)(a+2)$, so $a = 4$ or $a = -2$; only 4 is listed. Choice B comes from a factoring sign slip.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
Water is pumped into a reservoir at a rate of $R(t) = 50e^{-0.2t} + 10\sin t$ thousand gallons per hour, for $0 \le t \le 6$, where $t$ is in hours. At time $t = 0$ the reservoir holds 200 thousand gallons, and no water leaves the reservoir. To the nearest thousandth, how many thousand gallons does the reservoir hold at time $t = 6$?
A. $175.100$
B. $375.100$
C. $212.266$
D. $377.840$
::key B
Amount $= 200 + \int_0^6 R(t)\,dt = 200 + 175.100 = 375.100$ thousand gallons. Choice A leaves out the initial 200; D comes from a calculator in degree mode.

::mc VDC
Let $g(x) = \displaystyle\int_0^x \left(e^{\sin t} - 1.5\right)dt$ for $0 \le x \le 6$. At what value of $x$ in the open interval $0 < x < 6$ does $g$ have a relative maximum?
A. $0.417$
B. $1.571$
C. $2.724$
D. $4.712$
::key C
$g'(x) = e^{\sin x} - 1.5 = 0$ when $\sin x = \ln 1.5$, at $x \approx 0.417$ and $x \approx 2.724$. $g'$ changes from positive to negative at $x = 2.724$, so $g$ has a relative maximum there. At $x = 0.417$, $g'$ changes from negative to positive (relative minimum, choice A).

::mc VD
The function $F$ is differentiable with $F'(x) = \sqrt{1+x^3}$ and $F(2) = 5$. What is $F(0)$?
A. $1.759$
B. $8.241$
C. $3.241$
D. $2.000$
::key A
$F(0) = F(2) - \int_0^2\sqrt{1+x^3}\,dx = 5 - 3.241 = 1.759$. Choice B adds the integral instead of subtracting it.

::mc VD
Starting at time $t = 0$, a machine pumps coolant into an empty tank at a rate of $r(t) = 3 + 2\cos(0.8t)$ liters per minute. At what time $t = T$ does the tank first contain 20 liters of coolant?
A. $6.667$
B. $7.003$
C. $5.834$
D. $7.125$
::key D
Solve $\int_0^T \big(3 + 2\cos(0.8t)\big)dt = 20$ with the calculator: $T = 7.125$. Choice A ignores the cosine term; B and C come from an antiderivative with the wrong factor or sign.

::mc VD
What is the value of $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\sin\!\left(\left(1+\frac{2k}{n}\right)^2\right)\frac{2}{n}$?
A. $0.805$
B. $0.463$
C. $0.927$
D. $0.232$
::key B
The limit is $\int_1^3 \sin(x^2)\,dx = 0.463$. Choice A uses $[0,2]$ without shifting the input; D uses $\Delta x = \frac1n$, which gives $\int_0^1 \sin\big((1+2x)^2\big)dx$.

::mc VD
Let $F(x) = \displaystyle\int_1^x \ln\!\left(1+t^3\right)dt$. What is the average rate of change of $F$ over the interval $[1, 3]$?
A. $4.260$
B. $1.320$
C. $2.130$
D. $2.197$
::key C
$\frac{F(3) - F(1)}{3 - 1} = \frac12\int_1^3 \ln(1+t^3)\,dt = 2.130$. Choice A forgets to divide by 2; B is the average rate of change of $F'$; D is $F'(2)$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A home battery is charged by rooftop solar panels. For $0 \le t \le 10$, where $t$ is measured in hours, energy flows into the battery at a rate of $C(t) = 2.5 + 2\sin(0.6t)$ kilowatts, and the house draws energy out of the battery at a rate of $U(t) = 1 + 0.25t$ kilowatts. (A kilowatt is a rate of energy flow; one kilowatt for one hour is one kilowatt-hour, kWh.) At time $t = 0$ the battery holds 6 kWh of energy.

(a) How many kilowatt-hours of energy flow into the battery during the time interval $0 \le t \le 10$? [2 points]

(b) Is the amount of energy stored in the battery increasing or decreasing at time $t = 6$? Give a reason for your answer. [2 points]

(c) How many kilowatt-hours of energy are stored in the battery at time $t = 10$? [2 points]

(d) At what time $t$, for $0 \le t \le 10$, is the amount of energy stored in the battery greatest? Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^{10} C(t)\,dt = 25.133$ kWh.

(b) $C(6) - U(6) = 1.615 - 2.5 = -0.885 < 0$. Since energy flows out faster than it flows in at $t = 6$, the amount of stored energy is decreasing at $t = 6$.

(c) Let $B(t)$ be the energy stored at time $t$. $B(10) = 6 + \displaystyle\int_0^{10}\big(C(t) - U(t)\big)\,dt = 6 + 2.633 = 8.633$ kWh.

(d) $B'(t) = C(t) - U(t)$. On $0 < t < 10$, $B'(t) = 0$ only at $t = 5.368$ (found with the calculator).

| $t$ | $B(t)$ |
|---|---|
| 0 | 6 |
| 5.368 | $6 + \int_0^{5.368}\big(C(t) - U(t)\big)dt = 17.106$ |
| 10 | 8.633 |

By the Candidates Test, the stored energy is greatest at $t = 5.368$ hours, when the battery holds about 17.106 kWh.
(Equivalent justification: $B'(t) > 0$ on $(0, 5.368)$ and $B'(t) < 0$ on $(5.368, 10)$, so $B$ has its absolute maximum on $[0,10]$ at $t = 5.368$.)

**Answer:** (a) 25.133 kWh; (b) decreasing, since $C(6) < U(6)$; (c) 8.633 kWh; (d) $t = 5.368$ hours.

**Scoring notes**

- Units are not required in this question.
- Missing $dt$ is fine. An integral with wrong limits in (a) or (c) earns the first point only if the integrand is correct and the limits are then corrected in the work.
- In (d), a Candidates Test that omits $t = 0$ or $t = 10$ does not earn the third point.
- In (b), a value of $B'(6)$ alone with no conclusion earns only the first point.
:::

:::rubric
a | Integral $\int_0^{10} C(t)\,dt$
a | Answer 25.133
b | Considers $C(6)$ and $U(6)$ (or $C(6) - U(6)$)
b | "decreasing" with reason $C(6) < U(6)$
c | Integral $\int_0^{10}\big(C(t)-U(t)\big)dt$ (with or without the 6)
c | Answer 8.633
d | Sets $C(t) - U(t) = 0$ (or $B'(t) = 0$)
d | Identifies $t = 5.368$ as the candidate and evaluates $B$ there or argues the sign of $B'$
d | Answer $t = 5.368$ with justification (Candidates Test including both endpoints, or sign change of $B'$ from positive to negative as the only critical point on the interval)
:::

:::exercise (9 points), calculator allowed
An industrial 3D printer extrudes plastic filament during a 16-minute print job. The rate at which filament is extruded is given by a twice-differentiable function $F$, where $F(t)$ is measured in grams per minute and $t$ is measured in minutes. Selected values of $F(t)$ are shown in the table.

| $t$ (minutes) | 0 | 3 | 8 | 10 | 16 |
|---|---|---|---|---|---|
| $F(t)$ (grams per minute) | 1.8 | 2.6 | 3.0 | 3.0 | 2.7 |

(a) Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_0^{16} F(t)\,dt$. Using correct units, explain the meaning of $\displaystyle\int_0^{16} F(t)\,dt$ in the context of the problem. [2 points]

(b) Find the value of $\displaystyle\int_0^{16} F'(t)\,dt$. Using correct units, explain its meaning in the context of the problem. [2 points]

(c) The rate of extrusion is modeled by $M(t) = 1.8 + 0.41\,t\,e^{-t/8}$ grams per minute for $0 \le t \le 16$. Using the model, find the total amount of filament extruded during the print job. [2 points]

(d) Let $A(x) = \displaystyle\int_0^x M(t)\,dt$. Find the value of $x$, for $0 < x < 16$, at which $A(x) = 30$. Is the graph of $A$ concave up or concave down at this value of $x$? Give a reason for your answer. [3 points]

::solution
(a)
$$\int_0^{16} F(t)\,dt \approx 3\cdot\frac{1.8+2.6}{2} + 5\cdot\frac{2.6+3.0}{2} + 2\cdot\frac{3.0+3.0}{2} + 6\cdot\frac{3.0+2.7}{2} = 6.6 + 14 + 6 + 17.1 = 43.7.$$
$\int_0^{16} F(t)\,dt$ is the total number of grams of filament extruded during the 16-minute print job, from $t = 0$ to $t = 16$ minutes.

(b) By the Fundamental Theorem of Calculus, $\displaystyle\int_0^{16} F'(t)\,dt = F(16) - F(0) = 2.7 - 1.8 = 0.9$. The rate of extrusion was 0.9 grams per minute greater at $t = 16$ than at $t = 0$.

(c) $\displaystyle\int_0^{16} M(t)\,dt = 44.386$ grams.

(d) Solve $\displaystyle\int_0^x M(t)\,dt = 30$ with the calculator: $x = 10.904$.
$A''(x) = M'(x)$, and $M'(10.904) = -0.038 < 0$. Because $A'' < 0$ there (equivalently, $A' = M$ is decreasing at $x = 10.904$), the graph of $A$ is concave down at $x = 10.904$.

**Answer:** (a) 43.7 grams (total filament extruded in 16 minutes); (b) 0.9 g/min increase in extrusion rate; (c) 44.386 grams; (d) $x = 10.904$, concave down since $M'(10.904) < 0$.

**Scoring notes**

- Units are required only in the explanations in (a) and (b); a missing unit loses the meaning point in that part.
- In (a), a trapezoidal sum that uses equal widths does not earn the first point; the meaning point is scored separately.
- In (b), the first point requires $F(16) - F(0) = 0.9$; a meaning that describes an amount of filament (grams) instead of a change in the rate (grams per minute) does not earn the second point.
- In (d), the concavity point requires a value of $x$ in $(8, 16)$; a conclusion with no reason earns no point.
:::

:::rubric
a | Trapezoidal sum with the correct uneven widths and answer 43.7
a | Meaning: total grams of filament extruded from $t = 0$ to $t = 16$ minutes (units required)
b | Uses FTC: $F(16) - F(0) = 0.9$
b | Meaning: change in extrusion rate over $0 \le t \le 16$, with units of grams per minute (units required)
c | Integral $\int_0^{16} M(t)\,dt$
c | Answer 44.386
d | Equation $\int_0^x M(t)\,dt = 30$
d | $x = 10.904$
d | "concave down" with reason $M'(10.904) < 0$ (or $M$ decreasing at that $x$)
:::

:::exercise (9 points), no calculator
The continuous function $f$ is defined on the closed interval $-4 \le x \le 6$. Its graph consists of three pieces:
- the line segment from $(-4, -2)$ to $(-2, 0)$;
- the upper half of the circle $x^2 + y^2 = 4$, for $-2 \le x \le 2$;
- line segments joining the points $(2, 0)$, $(4, -2)$, and $(6, 2)$.

Let $g(x) = \displaystyle\int_0^x f(t)\,dt$.

(a) Find $g(6)$ and $g(-4)$. [2 points]

(b) Find the $x$-coordinate of each point of inflection of the graph of $g$ on the open interval $-4 < x < 6$. Justify your answer. [2 points]

(c) Find the absolute maximum value of $g$ on the closed interval $-4 \le x \le 6$. Justify your answer. [2 points]

(d) Let $p(x) = \displaystyle\int_{-4}^{2x} f(t)\,dt$ for $-2 \le x \le 3$. Write an equation for the line tangent to the graph of $p$ at $x = 1.5$. [3 points]

::solution
(a) $g(6) = \displaystyle\int_0^2 f + \int_2^4 f + \int_4^6 f = \pi + (-2) + (-1 + 1) = \pi - 2$.
(The quarter circle on $[0,2]$ has area $\pi$; the triangle on $[2,4]$ lies below the axis with area 2; on $[4,6]$ the triangles on $[4,5]$ and $[5,6]$ have areas 1 below and 1 above.)
$g(-4) = \displaystyle\int_0^{-4} f(t)\,dt = -\int_{-4}^{0} f(t)\,dt = -\big((-2) + \pi\big) = 2 - \pi$.

(b) $g'(x) = f(x)$, so $g''(x) = f'(x)$. The graph of $f$ changes from increasing to decreasing at $x = 0$ and from decreasing to increasing at $x = 4$, so $g'' = f'$ changes sign at $x = 0$ and $x = 4$. The graph of $g$ has points of inflection at $x = 0$ and $x = 4$. (At $x = -2$ and $x = 2$, $f$ does not change from increasing to decreasing or the reverse, so there is no inflection point there.)

(c) $g'(x) = f(x) = 0$ at $x = -2$, $x = 2$, and $x = 5$. Candidates:

| $x$ | $g(x)$ |
|---|---|
| $-4$ | $2 - \pi$ |
| $-2$ | $-\pi$ |
| $2$ | $\pi$ |
| $5$ | $\pi - 3$ |
| $6$ | $\pi - 2$ |

The absolute maximum value of $g$ on $[-4, 6]$ is $\pi$, at $x = 2$.

(d) $p(1.5) = \displaystyle\int_{-4}^{3} f(t)\,dt = -2 + \pi + \pi - \frac12 = 2\pi - \frac52$ (the triangle on $[2,3]$ has area $\frac12$ below the axis).
By FTC and the chain rule, $p'(x) = f(2x)\cdot 2$, so $p'(1.5) = 2f(3) = 2(-1) = -2$.
Tangent line: $y = \left(2\pi - \dfrac52\right) - 2(x - 1.5)$.

**Answer:** (a) $g(6) = \pi - 2$, $g(-4) = 2 - \pi$; (b) $x = 0$ and $x = 4$; (c) $\pi$, at $x = 2$; (d) $y = 2\pi - \frac52 - 2(x - 1.5)$.

**Scoring notes**

- Answers need not be simplified: $-\frac12 - 2 + 2\pi$ is fine.
- In (b), naming the critical points of $f$ or saying "$f' = 0$" without a sign change does not earn the justification point. An answer that includes $x = -2$ or $x = 2$ does not earn the first point.
- In (c), the answer "$x = 2$" without the value $\pi$ earns only the first point.
- In (d), $p'(1.5) = f(3) = -1$ (no chain rule) does not earn the second point, but a tangent line consistent with that slope and a correct $p(1.5)$ earns the third.
:::

:::rubric
a | $g(6) = \pi - 2$
a | $g(-4) = 2 - \pi$
b | $x = 0$ and $x = 4$ only
b | Justification: $g'' = f'$ changes sign (or $g' = f$ changes from increasing to decreasing, or decreasing to increasing) at these values
c | Considers $x = 2$ and both endpoints (a Candidates Test with $x = -4$, $2$, $6$ at minimum; the critical points $-2$ and $5$ may be included)
c | Answer $\pi$ with justification
d | $p(1.5) = 2\pi - \frac52$
d | $p'(x) = 2f(2x)$ (chain rule)
d | Tangent line equation $y = 2\pi - \frac52 - 2(x - 1.5)$
:::

:::exercise (9 points), no calculator
The function $f$ is twice differentiable for all real numbers. Selected values of $f$ and $f'$ are given in the table.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 3 | 5 | 4 | 2 | 4 |
| $f'(x)$ | 4 | 2 | $-2$ | $-1$ | 3 |

(a) Evaluate $\displaystyle\int_1^3 \big(2f'(x) - 4\big)\,dx$. Show the work that leads to your answer. [2 points]

(b) Evaluate $\displaystyle\int_0^2 x\,f'(x^2)\,dx$. Show the work that leads to your answer. [2 points]

(c) Use a midpoint Riemann sum with two subintervals of equal length and values from the table to approximate $\displaystyle\int_0^4 f(x)\,dx$. [2 points]

(d) Let $w(x) = \displaystyle\int_0^{x^2} f(t)\,dt$. Find $w''(1)$. Show the work that leads to your answer. [3 points]

::solution
(a) $\displaystyle\int_1^3 \big(2f'(x) - 4\big)dx = 2\big(f(3) - f(1)\big) - 4(3 - 1) = 2(2 - 5) - 8 = -14$.

(b) Let $u = x^2$, so $du = 2x\,dx$; when $x = 0$, $u = 0$, and when $x = 2$, $u = 4$.
$$\int_0^2 x f'(x^2)\,dx = \frac12\int_0^4 f'(u)\,du = \frac12\big(f(4) - f(0)\big) = \frac12(4 - 3) = \frac12.$$

(c) The subintervals are $[0, 2]$ and $[2, 4]$ with midpoints 1 and 3:
$$\int_0^4 f(x)\,dx \approx 2f(1) + 2f(3) = 2(5) + 2(2) = 14.$$

(d) By FTC and the chain rule, $w'(x) = f(x^2)\cdot 2x$.
By the product and chain rules, $w''(x) = 2f(x^2) + 2x\cdot f'(x^2)\cdot 2x = 2f(x^2) + 4x^2 f'(x^2)$.
$w''(1) = 2f(1) + 4f'(1) = 2(5) + 4(2) = 18$.

**Answer:** (a) $-14$; (b) $\frac12$; (c) 14; (d) $w''(1) = 18$.

**Scoring notes**

- In (a), $2\big(f(3) - f(1)\big) - 4$ (treating $\int_1^3 4\,dx$ as 4) earns only the first point if the FTC part is correct; the answer $-10$ earns no answer point.
- In (b), the answer $1$ (missing the $\frac12$) earns no points; $\frac12\big(f(2) - f(0)\big)$ (limits not changed) earns no points.
- In (c), a trapezoidal or left sum earns no points.
- In (d), $w'(x) = f(x^2)$ (no chain rule) earns no points in (d). A correct $w'(x)$ with $w''(x) = 2f'(x^2)\cdot 2x$ (product rule missing) earns only the first point.
:::

:::rubric
a | Uses FTC: $\int_1^3 2f'(x)\,dx = 2\big(f(3) - f(1)\big)$
a | Answer $-14$ (requires $\int_1^3 4\,dx = 8$)
b | Substitution with $\frac12$ factor and limits 0 to 4 (or antiderivative $\frac12 f(x^2)$)
b | Answer $\frac12$
c | Midpoint sum $2f(1) + 2f(3)$
c | Answer 14
d | $w'(x) = 2x f(x^2)$
d | Product rule and chain rule for $w''(x)$
d | Answer 18
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Antiderivatives of power functions | [Integration techniques](lesson:apcalc-integration-techniques) |
| 2 | Evaluating a definite integral with FTC | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 3 | Meaning of a definite integral of a rate in context | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 4 | Left Riemann sum from an uneven table | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 5 | Definite integral as the limit of a Riemann sum | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 6 | FTC part 1 with the chain rule | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 7 | Properties of definite integrals | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 8 | Indefinite integral by u-substitution | [Integration techniques](lesson:apcalc-integration-techniques) |
| 9 | Definite u-substitution with change of limits | [Integration techniques](lesson:apcalc-integration-techniques) |
| 10 | Accumulation function from a piecewise-linear graph | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 11 | Concavity of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 12 | Long division before integrating | [Integration techniques](lesson:apcalc-integration-techniques) |
| 13 | Completing the square (arctangent form) | [Integration techniques](lesson:apcalc-integration-techniques) |
| 14 | FTC: lower limit from an accumulation identity | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 15 | Amount at time t from initial amount plus integral of rate | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 16 | Relative extremum of an accumulation function (calculator) | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 17 | FTC part 2 to find a function value | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 18 | Solving for a time when accumulated amount reaches a target | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 19 | Evaluating a limit of a Riemann sum numerically | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 20 | Average rate of change of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| FRQ 1 | Rate in / rate out, amount at time t, Candidates Test | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 2 | Trapezoidal sum (uneven table), meaning of integrals, model integral, concavity of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 3 | Accumulation function from a graph: values, inflection, absolute maximum, FTC with chain rule | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 4 | FTC with a table, u-substitution with limits, midpoint sum, second derivative of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [Integration techniques](lesson:apcalc-integration-techniques) |
