---
title: AP Precalculus practice exam 3
description: "A third full AP Precalculus practice exam in the 2027 format: 42 new multiple-choice questions and 4 free-response questions with point-by-point scoring."
minutes: 175
type: test
---

Keep this exam for the weeks just before the real one. Sit it in one session, time each part and put your phone in another room: getting used to almost three hours of concentration matters as much as the mathematics. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.

## How to take this exam

| | Section I, Part A | Section I, Part B | Section II, Part A | Section II, Part B |
|---|---|---|---|---|
| Questions | 29 multiple choice | 13 multiple choice | Exercises 1 and 2 | Exercises 3 and 4 |
| Time | 65 minutes | 40 minutes | 35 minutes | 35 minutes |
| Calculator | not allowed | graphing calculator | graphing calculator | not allowed |

1. Time each part and keep the solutions closed while you work. Submit a multiple-choice part when its time is up to see your score.
2. Unless a question says otherwise, the domain of each function is every real number for which it is defined, and angles are in radians.
3. In the calculator parts, give decimals correct to 3 places after the decimal point.

## Section I, Part A: no calculator

:::quiz test
::mc TH
What is the average rate of change of $g(x) = 2x^2 - 5x + 1$ over the interval $-1 \le x \le 2$?
A. $3$
B. $-3$
C. $-9$
D. $-4.5$
::key B
$g(2) = -1$ and $g(-1) = 8$, so $\dfrac{-1 - 8}{2 - (-1)} = -3$.

::mc TH
Let $p(x) = (3 - x)(2x + 1)^2(x^2 + 4)$. Which statement describes the end behaviour of $p$?
A. $\lim_{x\to-\infty} p(x) = -\infty$ and $\lim_{x\to\infty} p(x) = -\infty$
B. $\lim_{x\to-\infty} p(x) = \infty$ and $\lim_{x\to\infty} p(x) = -\infty$
C. $\lim_{x\to-\infty} p(x) = \infty$ and $\lim_{x\to\infty} p(x) = \infty$
D. $\lim_{x\to-\infty} p(x) = -\infty$ and $\lim_{x\to\infty} p(x) = \infty$
::key B
the leading term is $(-x)(4x^2)(x^2) = -4x^5$: odd degree with a negative leading coefficient, so $p$ rises to the left and falls to the right.

::mc TH
Let $q(x) = (x+1)^3(x-2)^2(x-6)$. At which values of $x$ does the graph of $q$ cross the $x$-axis (change sign)?
A. $x = 2$ only
B. $x = -1$ and $x = 2$ only
C. $x = -1$, $x = 2$ and $x = 6$
D. $x = -1$ and $x = 6$ only
::key D
the graph crosses only at zeros of odd multiplicity: $x = -1$ (multiplicity 3) and $x = 6$ (multiplicity 1); at $x = 2$ (multiplicity 2) it only touches.

::mc TH
Let $r(x) = \dfrac{x^2 + x - 12}{2x^2 - 5x - 3}$. Which point is a hole (removable discontinuity) in the graph of $r$?
A. $(3, 0)$
B. $(3, 1)$
C. $(-4, 0)$
D. $\left(-\tfrac12, \tfrac12\right)$
::key B
$r(x) = \dfrac{(x+4)(x-3)}{(2x+1)(x-3)}$; the factor $x - 3$ cancels, so the hole is at $x = 3$ with $y = \dfrac{3+4}{2(3)+1} = 1$.

::mc TH
What is $\displaystyle\lim_{x\to-\infty} \frac{2x^2 + 5}{x^3 - 1}$?
A. $0$
B. $2$
C. $-\infty$
D. $\infty$
::key A
the degree of the denominator (3) is greater than the degree of the numerator (2), so the quotient approaches $0$.

::mc TH
The point $(-5, 2)$ is on the graph of $y = f(x)$. Let $h(x) = 3f(-x) - 2$. Which point must be on the graph of $h$?
A. $(-5, 4)$
B. $(5, 0)$
C. $(5, 4)$
D. $(5, 6)$
::key C
input: $-x = -5$ gives $x = 5$; output: $3(2) - 2 = 4$.

::mc VD
What is the solution set of $\dfrac{x^2(x - 3)}{x + 2} \le 0$?
A. $-2 < x \le 3$
B. $-2 \le x \le 3$
C. $0 \le x \le 3$
D. $x < -2$ or $0 \le x \le 3$
::key A
sign chart with zeros $0, 3$ and the excluded value $-2$: the quotient is positive for $x < -2$, negative (or $0$ at $x = 0$) for $-2 < x < 3$, $0$ at $x = 3$, positive for $x > 3$; $x = -2$ is excluded.

::mc VD
The table gives values of a function $f$ at equally spaced inputs.

| $x$ | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| $f(x)$ | 3 | 7 | 15 | 27 | 43 |

Which type of function fits all five values exactly?
A. Quadratic
B. Linear
C. Exponential
D. Logarithmic
::key A
first differences $4, 8, 12, 16$ are not constant, but second differences are all $4$, so a quadratic fits exactly.

::mc VD
What is the least possible degree of a polynomial with real coefficients that has $x = 3$ as a zero of multiplicity 2 and $x = -i$ as a zero?
A. $3$
B. $2$
C. $4$
D. $5$
::key C
real coefficients force the conjugate $i$ to be a zero too, so the zeros counted with multiplicity are $3, 3, -i, i$: degree 4.

::mc VD
Let $r(x) = \dfrac{x+4}{(x-1)(x+2)}$. What is $\displaystyle\lim_{x\to -2^+} r(x)$?
A. $\infty$
B. $-\infty$
C. $0$
D. $-\tfrac{2}{3}$
::key B
as $x \to -2^+$, the numerator $\to 2$, $(x-1) \to -3$ and $(x+2) \to 0^+$, so $r(x) \to \dfrac{2}{(-3)(0^+)} = -\infty$.

::mc TH
In a geometric sequence, $a_2 = 48$ and $a_5 = 6$. Which formula gives $a_n$?
A. $a_n = 48\left(\tfrac12\right)^{n-1}$
B. $a_n = 96\left(\tfrac12\right)^{n-1}$
C. $a_n = 96\left(\tfrac12\right)^{n}$
D. $a_n = 192\left(\tfrac12\right)^{n-1}$
::key B
$r^3 = \dfrac{6}{48} = \dfrac18$, so $r = \dfrac12$ and $a_1 = \dfrac{48}{1/2} = 96$.

::mc VD
The value, in dollars, of a used e-reader $t$ years after purchase is modelled by $V(t) = 200(0.81)^{t/2}$. By what percent does the value decrease each year?
A. $10\%$
B. $19\%$
C. $81\%$
D. $90\%$
::key A
the yearly factor is $0.81^{1/2} = 0.9$, so the value decreases by $10\%$ each year.

::mc TH
What value of $x$ satisfies $3^{2x-1} = 27^{\,x-2}$?
A. $-1$
B. $1$
C. $-5$
D. $5$
::key D
$27^{x-2} = 3^{3x-6}$, so $2x - 1 = 3x - 6$ and $x = 5$.

::mc TH
Let $f(x) = x^2 - 1$ and $g(x) = \log_3(x+2)$. What is $f(g(7))$?
A. $2$
B. $\log_3 50$
C. $80$
D. $3$
::key D
$g(7) = \log_3 9 = 2$, then $f(2) = 4 - 1 = 3$.

::mc TH
Let $f(x) = \dfrac{2x+1}{x-3}$ for $x \ne 3$. Which expression gives $f^{-1}(x)$?
A. $\dfrac{x-3}{2x+1}$
B. $\dfrac{3x+1}{x-2}$
C. $\dfrac{3x-1}{x+2}$
D. $\dfrac{x+3}{2x-1}$
::key B
solve $y = \dfrac{2x+1}{x-3}$ for $x$: $xy - 3y = 2x + 1$, so $x = \dfrac{3y+1}{y-2}$.

::mc TH
Let $f(x) = 1 + 3e^{2x}$. Which expression gives $f^{-1}(x)$ for $x > 1$?
A. $2\ln\left(\dfrac{x-1}{3}\right)$
B. $\dfrac12\ln\left(\dfrac{x}{3}\right) - 1$
C. $\dfrac12\ln\left(\dfrac{x-1}{3}\right)$
D. $\dfrac12\ln(x - 1) - \ln 3$
::key C
$y = 1 + 3e^{2x}$ gives $e^{2x} = \dfrac{y-1}{3}$, so $x = \dfrac12\ln\left(\dfrac{y-1}{3}\right)$.

::mc VD
A data set of points $(x, y)$ with $y > 0$ is replotted as $(x, \ln y)$. The replotted points lie on the line through $(0, 2)$ and $(5, -1)$. Which model for $y$ fits the original data?
A. $y = 2e^{-0.6x}$
B. $y = e^{2}\left(e^{-0.6}\right)^x$
C. $y = -0.6x + 2$
D. $y = e^{-0.6}\left(e^{2}\right)^x$
::key B
the line has slope $\dfrac{-1-2}{5} = -0.6$ and intercept $2$, so $\ln y = 2 - 0.6x$ and $y = e^{2}\left(e^{-0.6}\right)^x$; the intercept $2$ is $\ln a$, not $a$.

::mc TH
Let $g(x) = 2 - \log_3(x - 1)$. Which gives the vertical asymptote and the $x$-intercept of the graph of $g$?
A. Asymptote $x = -1$; $x$-intercept $(10, 0)$
B. Asymptote $x = 1$; $x$-intercept $(8, 0)$
C. Asymptote $x = 1$; $x$-intercept $(10, 0)$
D. Asymptote $x = 1$; $x$-intercept $(7, 0)$
::key C
asymptote where $x - 1 = 0$; $\log_3(x-1) = 2$ gives $x - 1 = 9$, so $x = 10$.

::mc TH
For $x > 0$, $y > 0$ and base $b > 0$, $b \ne 1$, which expression is equivalent to $2\log_b x - \tfrac{1}{2}\log_b y + \log_b 3$?
A. $\log_b\!\left(\dfrac{3x^2}{\sqrt{y}}\right)$
B. $\log_b\!\left(3x^2\sqrt{y}\right)$
C. $\log_b\!\left(\dfrac{6x}{\sqrt{y}}\right)$
D. $\log_b\!\left(x^2 - \sqrt{y} + 3\right)$
::key A
$2\log_b x = \log_b x^2$ and $\tfrac12\log_b y = \log_b\sqrt{y}$, so the sum is $\log_b\dfrac{3x^2}{\sqrt{y}}$.

::mc TH
What is the exact value of $\sin\left(\dfrac{5\pi}{4}\right)\cos\left(\dfrac{7\pi}{4}\right)$?
A. $\tfrac12$
B. $-\tfrac12$
C. $-1$
D. $-\tfrac{\sqrt2}{2}$
::key B
$\sin\tfrac{5\pi}{4} = -\tfrac{\sqrt2}{2}$ (Quadrant III) and $\cos\tfrac{7\pi}{4} = \tfrac{\sqrt2}{2}$ (Quadrant IV); the product is $-\tfrac{2}{4} = -\tfrac12$.

::mc TH
What is the range of $f(\theta) = 5 - 4\cos\left(\dfrac{\theta}{2} + \dfrac{\pi}{6}\right)$?
A. $[-4, 4]$
B. $[-9, -1]$
C. $[1, 9]$
D. $[1, 5]$
::key C
amplitude $|-4| = 4$ and midline $y = 5$, so the range is $[5 - 4, 5 + 4] = [1, 9]$.

::mc VD
A sinusoidal function $f$ has a minimum at $(2, -3)$, and the next maximum after it is at $(8, 5)$. Which could be $f(x)$?
A. $-4\cos\left(\tfrac{\pi}{6}(x-2)\right) + 1$
B. $-4\cos\left(\tfrac{\pi}{12}(x-2)\right) + 1$
C. $4\cos\left(\tfrac{\pi}{6}(x-2)\right) + 1$
D. $-4\cos\left(\tfrac{\pi}{6}(x+2)\right) + 1$
::key A
amplitude $\tfrac{5-(-3)}{2} = 4$, midline $1$, half-period $8 - 2 = 6$ so period $12$ and $b = \tfrac{2\pi}{12} = \tfrac{\pi}{6}$; $-\cos$ starts at a minimum, so shift right $2$.

::mc VD
How many solutions does $2\sin^2 x - \sin x - 1 = 0$ have on the interval $0 \le x < 2\pi$?
A. $1$
B. $2$
C. $3$
D. $4$
::key C
$(2\sin x + 1)(\sin x - 1) = 0$; $\sin x = 1$ gives $\tfrac{\pi}{2}$ and $\sin x = -\tfrac12$ gives $\tfrac{7\pi}{6}, \tfrac{11\pi}{6}$: three solutions.

::mc TH
What is the exact value of $\cos\left(\arctan\left(-\tfrac{3}{4}\right)\right)$?
A. $-\tfrac{4}{5}$
B. $\tfrac{4}{5}$
C. $-\tfrac{3}{5}$
D. $\tfrac{3}{5}$
::key B
$\arctan\left(-\tfrac34\right)$ is in $\left(-\tfrac{\pi}{2}, 0\right)$ (fourth quadrant), with a 3-4-5 triangle, so cosine is $+\tfrac45$.

::mc VD
What are the period and one vertical asymptote of the graph of $y = 2\tan\left(\dfrac{\pi x}{3} + \dfrac{\pi}{6}\right)$?
A. Period $6$; asymptote $x = 1$
B. Period $3$; asymptote $x = -\tfrac12$
C. Period $6$; asymptote $x = 2$
D. Period $3$; asymptote $x = 1$
::key D
period $\dfrac{\pi}{\pi/3} = 3$; an asymptote where $\tfrac{\pi x}{3} + \tfrac{\pi}{6} = \tfrac{\pi}{2}$, so $x = 1$ ($x = -\tfrac12$ is a zero).

::mc VD
For all $\theta$ where both sides are defined, $\dfrac{\sin(2\theta)}{1 + \cos(2\theta)}$ is equivalent to which of the following?
A. $\cot\theta$
B. $2\sin\theta$
C. $\tan\theta$
D. $\sin\theta\cos\theta$
::key C
$\dfrac{2\sin\theta\cos\theta}{2\cos^2\theta} = \dfrac{\sin\theta}{\cos\theta} = \tan\theta$.

::mc TH
The point $(3, -3)$ is given in rectangular coordinates. Which gives the same point in polar coordinates $(r, \theta)$ with $r > 0$ and $0 \le \theta < 2\pi$?
A. $\left(3\sqrt2, \tfrac{3\pi}{4}\right)$
B. $\left(18, \tfrac{7\pi}{4}\right)$
C. $\left(6, \tfrac{7\pi}{4}\right)$
D. $\left(3\sqrt2, \tfrac{7\pi}{4}\right)$
::key D
$r = \sqrt{9 + 9} = 3\sqrt2$; the point is in Quadrant IV with reference angle $\tfrac{\pi}{4}$, so $\theta = \tfrac{7\pi}{4}$.

::mc VDC
Consider the polar function $r = 1 - 2\cos\theta$. Which statement is true on the interval $0 < \theta < \tfrac{\pi}{3}$?
A. $r$ is increasing, so points on the graph move away from the origin.
B. $r$ is positive and decreasing, so points on the graph get closer to the origin.
C. $r$ is negative and increasing, so points on the graph move away from the origin.
D. $r$ is negative and increasing, so points on the graph get closer to the origin.
::key D
on $\left(0, \tfrac{\pi}{3}\right)$, $\cos\theta$ decreases from $1$ to $\tfrac12$, so $r$ increases from $-1$ to $0$ while staying negative; the distance from the origin $|r|$ decreases.

::mc VD
What is the exact value of $\cos\left(\tfrac{\pi}{12}\right)$? (Hint: $\tfrac{\pi}{12} = \tfrac{\pi}{3} - \tfrac{\pi}{4}$.)
A. $\dfrac{\sqrt{6} - \sqrt{2}}{4}$
B. $\dfrac{\sqrt{2} - \sqrt{6}}{4}$
C. $\dfrac{\sqrt{6} + \sqrt{2}}{4}$
D. $\dfrac{1 - \sqrt{2}}{2}$
::key C
$\cos\tfrac{\pi}{3}\cos\tfrac{\pi}{4} + \sin\tfrac{\pi}{3}\sin\tfrac{\pi}{4} = \tfrac12\cdot\tfrac{\sqrt2}{2} + \tfrac{\sqrt3}{2}\cdot\tfrac{\sqrt2}{2} = \dfrac{\sqrt2 + \sqrt6}{4}$.
:::

## Section I, Part B: graphing calculator

:::quiz test
::from 30
::mc VDC
A small bakery's average cost per cake, in dollars, when it bakes $x$ cakes in a week is $A(x) = \dfrac{1200 + 4x + 0.02x^2}{x}$ for $x > 0$. What is the minimum average cost per cake?
A. $244.949$
B. $14.000$
C. $18.000$
D. $13.798$
::key D
graph $A$ and use the minimum feature: the minimum is at $x \approx 244.949$ cakes, and the minimum value is $A \approx 13.798$ dollars ($244.949$ is the number of cakes, not the cost).

::mc VD
The number of people, in thousands, watching a live-streamed concert $t$ hours after it starts is modelled by $V(t) = \dfrac{25t}{t^2 + 12}$ for $t \ge 0$. At what time does the number of viewers first reach $3$ thousand?
A. $1.851$ hours
B. $3.464$ hours
C. $6.482$ hours
D. $3.571$ hours
::key A
intersect $y = V(t)$ with $y = 3$: first intersection $t \approx 1.851$ (the second is $6.482$; $3.464$ is when $V$ is greatest).

::mc VD
A cubic function $p$ is fitted with cubic regression to the four points $(0, 3)$, $(1, 6)$, $(3, 2)$ and $(6, 9)$, and passes through all four. What is $p(4)$?
A. $4.500$
B. $6.143$
C. $0.067$
D. $4.333$
::key C
cubic regression gives $p(x) \approx 0.42222x^3 - 3.35556x^2 + 5.93333x + 3$, and $p(4) \approx 0.067$.

::mc TH
A savings account starts with \$2,500 and earns $4.2\%$ annual interest compounded continuously, so the balance after $t$ years is $2500e^{0.042t}$. After how many years will the balance first reach \$4,000?
A. $11.424$
B. $14.286$
C. $4.860$
D. $11.191$
::key D
$e^{0.042t} = 1.6$, so $t = \dfrac{\ln 1.6}{0.042} \approx 11.191$ years ($11.424$ is annual compounding).

::mc VD
What is the solution of $\ln(x+1) = 4 - 0.5x$?
A. $1.717$
B. $4.844$
C. $8.000$
D. $4.566$
::key D
intersect $y = \ln(x+1)$ and $y = 4 - 0.5x$: $x \approx 4.566$ ($1.717$ is the $y$-value there).

::mc VD
A lab has $160$ mg of a radioactive tracer with a half-life of $6.2$ hours. If the amount decreases exponentially, how many milligrams remain after $9$ hours?
A. $58.498$
B. $37.471$
C. $99.253$
D. $80.000$
::key A
$160(0.5)^{9/6.2} \approx 58.498$ mg.

::mc VDC
What value of $x$ satisfies $2^x + 2^{x+1} = 50$?
A. $4.644$
B. $1.881$
C. $4.059$
D. $5.059$
::key C
$2^x + 2\cdot 2^x = 3\cdot 2^x = 50$, so $x = \log_2\left(\tfrac{50}{3}\right) = \dfrac{\ln(50/3)}{\ln 2} \approx 4.059$.

::mc VD
Let $f(x) = 3(1.2)^x + x$. The function $f$ is increasing for all $x$. What is $f^{-1}(20)$?
A. $10.405$
B. $14.167$
C. $7.727$
D. $0.007$
::key C
$f^{-1}(20)$ is the $x$ with $f(x) = 20$; intersecting $y = 3(1.2)^x + x$ with $y = 20$ gives $x \approx 7.727$.

::mc VDC
The temperature, in degrees Celsius, inside a greenhouse $t$ hours after midnight is modelled by $T(t) = 21 - 6\cos\left(\tfrac{\pi t}{12}\right)$ for $0 \le t \le 24$. At what time is the temperature first $25.5$ °C?
A. $9.239$ hours
B. $2.761$ hours
C. $14.761$ hours
D. $2.419$ hours
::key A
$\cos\left(\tfrac{\pi t}{12}\right) = -0.75$, so $t = \tfrac{12}{\pi}\arccos(-0.75) \approx 9.239$ hours (radian mode); $14.761$ is the second time.

::mc VD
What is the largest solution of $4\sin x = x + 1$ on the interval $0 \le x \le 2\pi$?
A. $2.210$
B. $0.342$
C. $2.475$
D. $1.318$
::key A
the graphs of $y = 4\sin x$ and $y = x + 1$ meet at $x \approx 0.342$ and $x \approx 2.210$ on $[0, 2\pi]$; the largest is $2.210$.

::mc VD
The polar curve $r = 2 + 3\cos\theta$ passes through the origin for exactly one value of $\theta$ in the interval $0 < \theta < \pi$. What is that value?
A. $0.841$
B. $2.301$
C. $1.571$
D. $131.810$
::key B
the curve is at the origin when $r = 0$: $\cos\theta = -\tfrac23$, so $\theta = \arccos\left(-\tfrac23\right) \approx 2.301$ ($131.810$ is the same angle in degrees).

::mc TH
The polar curve $r = 4\sin(2\theta)$ is graphed. What is the $x$-coordinate, in rectangular coordinates, of the point on the curve where $\theta = 1$?
A. $3.061$
B. $3.637$
C. $0.140$
D. $1.965$
::key D
$r = 4\sin 2 \approx 3.637$ and $x = r\cos 1 \approx 1.965$ ($3.061$ is $y$).

::mc VD
The horizontal displacement, in centimetres, of a swinging lamp from its resting position $t$ seconds after it is released is $d(t) = 12\sin(2.5t)$. What is the average rate of change of $d$ over the interval $0.4 \le t \le 1.0$, in centimetres per second?
A. $-2.916$
B. $-4.860$
C. $4.860$
D. $9.041$
::key B
$\dfrac{12\sin(2.5) - 12\sin(1)}{1.0 - 0.4} \approx \dfrac{-2.916}{0.6} \approx -4.860$ cm per second.
:::

## Section II: free response

Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 6 points, so the section is out of 24.

<div class="frq-total"></div>

### Part A: graphing calculator (35 minutes)

:::exercise Function concepts (6 points)
The function $f$ is a cubic polynomial defined for $-3 \le x \le 5$. Its graph has these key features:

- $x$-intercepts at $x = -2$, $x = 1$ and $x = 4$, and $y$-intercept $(0, 4)$;
- endpoints $(-3, -14)$ and $(5, 14)$;
- a relative maximum at about $(-0.732, 5.196)$ and a relative minimum at about $(2.732, -5.196)$;
- a point of inflection at $(1, 0)$.

(Because $f$ is cubic with these zeros and $f(0) = 4$, $f(x) = \tfrac12(x+2)(x-1)(x-4)$.)

The function $h$ is decreasing and defined for all real numbers. Selected values of $h$ are given in the table.

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|
| $h(x)$ | $10$ | $6$ | $4$ | $3$ | $2.5$ | $2.25$ |

(A) (i) Find the value of $(f \circ h)(2)$.

(ii) Find the value of $h^{-1}\big(f(0)\big)$.

(B) The function $g$ is defined by $g(x) = -2f\!\left(\tfrac12(x - 3)\right) + 1$ for $-3 \le x \le 13$.

(i) Find the coordinates of the point where $g$ has a relative maximum on the interval $-3 < x < 13$. Give decimal answers to three decimal places.

(ii) Find the average rate of change of $g$ over $3 \le x \le 5$. How is this value related to the average rate of change of $f$ over $0 \le x \le 1$? Explain the relationship using the transformations in $g$.

(C) (i) On the interval $-3 \le x \le 5$, find all values of $x$ for which $f$ is both increasing and concave down. Give a reason for your answer.

(ii) Use average rates of change of $h$ over consecutive intervals in the table to decide whether the graph of $h$ is concave up or concave down on $-1 \le x \le 4$. Give a reason.

::hint
- A composition $(f\circ h)(2)$ is worked from the inside out: read $h(2)$ from the table first, then put it into $f$.
- $h^{-1}(a)$ is the input of $h$ whose output is $a$. Read the table backwards.
- For $g(x) = a\,f(b(x - h)) + k$: an input $x$ of $g$ matches the input $b(x - h)$ of $f$; outputs are multiplied by $a$ and shifted by $k$. A negative $a$ turns maxima into minima.
- Average rate of change is $\dfrac{\text{change in output}}{\text{change in input}}$.
- Concave down means the rate of change is decreasing; on the graph, between the relative maximum and the inflection point, or to the left of the inflection point for this cubic.

::solution
**(A)(i)** $h(2) = 3$, so $(f\circ h)(2) = f(3) = \tfrac12(5)(2)(-1) = -5$.

**(A)(ii)** $f(0) = 4$ (the $y$-intercept). From the table, $h(1) = 4$, so $h^{-1}(4) = 1$. Therefore $h^{-1}\big(f(0)\big) = 1$.

**(B)(i)** Because the vertical factor is $-2$ (a reflection over the $x$-axis), a relative **minimum** of $f$ becomes a relative **maximum** of $g$. The relative minimum of $f$ is at $x \approx 2.732$ (exactly $1 + \sqrt3$) with $f \approx -5.196$ (exactly $-3\sqrt3$).

Input: $\tfrac12(x - 3) = 2.732$ gives $x = 3 + 2(2.732) \approx 8.464$.
Output: $g = -2(-5.196) + 1 \approx 11.392$.

The relative maximum of $g$ is at about $(8.464, 11.392)$ (exactly $\left(5 + 2\sqrt3,\ 1 + 6\sqrt3\right)$). A graphing calculator's maximum feature on $y = -2f(0.5(x-3)) + 1$ gives the same point.

**(B)(ii)** $g(3) = -2f(0) + 1 = -2(4) + 1 = -7$ and $g(5) = -2f(1) + 1 = -2(0) + 1 = 1$.
Average rate of change of $g$ over $[3, 5]$: $\dfrac{1 - (-7)}{5 - 3} = 4$.
Average rate of change of $f$ over $[0, 1]$: $\dfrac{0 - 4}{1 - 0} = -4$.

The inputs $x = 3$ and $x = 5$ of $g$ match the inputs $0$ and $1$ of $f$. The vertical factor $-2$ multiplies the change in output by $-2$, and the horizontal stretch by a factor of $2$ doubles the change in input. So the rate is multiplied by $\dfrac{-2}{2} = -1$: the average rate of change of $g$ is the opposite of that of $f$, $4 = -(-4)$.

**(C)(i)** $f$ is increasing on $-3 \le x \le -0.732$ (up to the relative maximum) and on $2.732 \le x \le 5$. A cubic with positive leading coefficient is concave down to the left of its inflection point, so $f$ is concave down on $-3 < x < 1$. Both are true on
$$-3 < x < -0.732 \quad \left(\text{exactly } -3 < x < 1 - \sqrt3\right).$$
On this interval the graph rises towards the relative maximum while its slope gets smaller, which is increasing and concave down. (Including the endpoints is also accepted.)

**(C)(ii)** Average rates of change over consecutive unit intervals:

| Interval | $[-1,0]$ | $[0,1]$ | $[1,2]$ | $[2,3]$ | $[3,4]$ |
|---|---|---|---|---|---|
| ARC of $h$ | $-4$ | $-2$ | $-1$ | $-0.5$ | $-0.25$ |

The average rates of change are increasing ($-4 < -2 < -1 < -0.5 < -0.25$), so the graph of $h$ is **concave up** on $-1 \le x \le 4$: $h$ is decreasing, but its rate of change is increasing (each drop is smaller than the one before).

**Answer:** (A) $-5$; $1$. (B) $(8.464, 11.392)$; ARC $= 4$, the opposite of $f$'s $-4$. (C) $-3 < x < -0.732$; concave up.
:::

:::rubric
- | **(A)(i)** $f(3) = -5$ with $h(2) = 3$ shown.
- | **(A)(ii)** $h^{-1}(f(0)) = 1$, with $f(0) = 4$ shown.
- | **(B)(i)** $(8.464, 11.392)$ or the exact values. Both coordinates needed; a point found from the relative maximum of $f$ (giving the minimum of $g$, about $(1.536, -9.392)$) earns 0.
- | **(B)(ii)** value $4$ **and** a correct relationship (it is the opposite of $f$'s $-4$) with a reason that refers to the factor $-2$ and the horizontal stretch by $2$. The value alone earns 0.
- | **(C)(i)** $-3 < x < -0.732$ (or with $\le$) with a reason that refers to both increasing and concave down.
- | **(C)(ii)** "concave up" with the increasing average rates of change shown (at least three of them). A conclusion without rates earns 0.
:::

:::exercise Modelling a non-periodic context (6 points)
A small online shop that sells handmade candles opened a social media page. The table gives the number of followers $F$ of the page $t$ months after it opened.

| $t$ (months) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| $F$ (followers) | 150 | 200 | 270 | 370 | 495 | 675 |

(A) (i) Use the data to find a quadratic regression model $Q(t) = at^2 + bt + c$ for the number of followers. Give the coefficients to four decimal places.

(ii) Use the data to find an exponential regression model $E(t) = a\cdot b^t$. Give $a$ to three decimal places and $b$ to four decimal places.

**In parts (B) and (C), use the models $Q$ and $E$ with their coefficients rounded as stated in part (A).**

(B) The residuals (actual value minus predicted value) of the two models, computed with the rounded coefficients, are given in the table, except at $t = 8$.

| $t$ | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Residual of $Q$ | $-3.93$ | $5.07$ | $3.00$ | $-0.14$ | ? | $5.36$ |
| Residual of $E$ | $1.17$ | $-1.20$ | $-2.00$ | $2.29$ | ? | $2.99$ |

(i) Find the residual of $Q$ and the residual of $E$ at $t = 8$.

(ii) Which model, $Q$ or $E$, is more appropriate for these data? Give a reason based on the residuals.

(C) (i) Use the model you chose in (B)(ii) to predict the number of followers $13$ months after the page opened.

(ii) The shop owner says, "Our followers double every 4 months." Use model $E$ to find how long it takes the number of followers to double. Is the owner's statement accurate? Explain.

::hint
- Enter $t$ in one list and $F$ in another. Use QuadReg for $Q$ and ExpReg for $E$ (the calculator's exponential regression fits a line to $(t, \ln F)$). Round the coefficients as part (A) says, and type these rounded models into $Y_1$ and $Y_2$ for parts (B) and (C). In particular, keep four decimal places in $b$: rounding $b$ to $1.163$ changes $E(8)$ by about 1 follower.
- A residual is actual minus predicted: $F - \text{model}(t)$.
- The better model has residuals that are small and show no pattern.
- For an exponential model $a\cdot b^t$, the doubling time $T$ solves $b^T = 2$, so $T = \dfrac{\ln 2}{\ln b}$.

::solution
**(A)(i)** Quadratic regression: $Q(t) \approx 3.8839t^2 + 12.7321t + 153.9286$.

**(A)(ii)** Exponential regression: $E(t) \approx 148.832\,(1.1627)^t$.

**(B)(i)** With the rounded models from part (A): $Q(8) = 3.8839(64) + 12.7321(8) + 153.9286 = 504.355$, so the residual of $Q$ is $495 - 504.355 = -9.355 \approx -9.36$. $E(8) = 148.832(1.1627)^8 \approx 497.093$, so the residual of $E$ is $495 - 497.093 \approx -2.09$. (If the unrounded coefficients stored by the calculator are used instead, the residuals are about $-9.36$ and $-2.21$. Rounding $b$ to only three decimal places, $1.163$, gives about $-3.12$ for $E$, which does not follow the instructions.)

**(B)(ii)** Model $E$ is more appropriate. Its residuals ($1.17, -1.20, -2.00, 2.29, -2.09, 2.99$) are all small (3 followers or less in size) and show no clear pattern. The residuals of $Q$ are larger (up to about $9$ followers in size, at $t = 8$), so $Q$ fits the data less closely. (The sum of squared residuals is about $25$ for $E$ and about $166$ for $Q$.)

**(C)(i)** $E(13) = 148.832(1.1627)^{13} \approx 1056.3$, so about $1056$ followers. (The unrounded stored model gives $1056.7$, about $1057$.) (If $Q$ was chosen in (B)(ii) with a valid reason: $Q(13) \approx 975.8$, about $976$ followers.)

**(C)(ii)** Solve $b^T = 2$: $T = \dfrac{\ln 2}{\ln 1.1627} \approx 4.598$ months ($4.597$ with the unrounded $b$). Equivalently, over 4 months the model multiplies the number of followers by $1.1627^4 \approx 1.828$, an increase of about $83\%$, not $100\%$. The statement is not quite accurate: according to $E$, followers double about every $4.6$ months, a little slower than the owner says. (It is a reasonable rough description, but it overstates the growth.)

**Answer:** (A) $Q(t) \approx 3.8839t^2 + 12.7321t + 153.9286$; $E(t) \approx 148.832(1.1627)^t$. (B) $-9.36$ and $-2.09$; $E$ (small, patternless residuals). (C) about $1056$ followers; doubling time $\approx 4.6$ months, so "every 4 months" overstates the growth.
:::

:::rubric
- | **(A)(i)** correct quadratic model (coefficients within rounding).
- | **(A)(ii)** correct exponential model, $a \approx 148.832$, $b \approx 1.1627$.
- | **(B)(i)** both residuals, $-9.36$ (or $-9.355$) for $Q$ and $-2.09$ for $E$, with "actual minus predicted" used. Accept $-2.21$ for $E$ if the unrounded stored coefficients were used. A value near $-3.1$ (from $b$ rounded to $1.163$) does not earn the point.
- | **(B)(ii)** chooses a model with a reason based on the size **and/or** pattern of the residuals. Choosing $E$ because "the data look exponential" with no reference to residuals earns 0.
- | **(C)(i)** prediction consistent with the model chosen in (B)(ii): about $1056$ for $E$ (accept $1056$ or $1057$), about $976$ for $Q$.
- | **(C)(ii)** doubling time about $4.6$ months (or the 4-month factor $1.83$) **and** a conclusion that the statement overstates the growth.
:::

### Part B: no calculator (35 minutes)

:::exercise Modelling a periodic context (6 points)
The number of hours of daylight in a city in the Northern Hemisphere changes periodically over a year. Let $t$ be the time in months after 1 January, $0 \le t \le 12$, so that $t = 5.5$ is mid-June and $t = 11.5$ is mid-December. The longest day has $15$ hours of daylight, at $t = 5.5$. The shortest day has $9$ hours of daylight, at $t = 11.5$. The number of hours of daylight is modelled by
$$D(t) = a\cos\big(b(t - c)\big) + d,$$
where $a$, $b$, $c$ and $d$ are constants with $a > 0$ and $b > 0$, and the period is 12 months.

(A) (i) Find the values of $a$ and $d$. Explain what $d$ means in context.

(ii) Find the value of $b$ and a value of $c$.

(B) (i) Use the model to find $D(9.5)$, the number of hours of daylight in mid-October. Show the work that leads to your answer.

(ii) Find all values of $t$, $0 \le t \le 12$, for which $D(t) = 13.5$.

(C) (i) Find the average rate of change of $D$ over $1.5 \le t \le 3.5$. Include units.

(ii) The March equinox occurs at $t = 2.5$ in this model. On the interval $2.5 < t < 5.5$, is $D$ increasing at an increasing rate or increasing at a decreasing rate? Explain why the number of hours of daylight changes fastest near $t = 2.5$.

::hint
- For a sinusoid, $a = \dfrac{\max - \min}{2}$ and the midline is $d = \dfrac{\max + \min}{2}$.
- $b = \dfrac{2\pi}{\text{period}}$. A cosine with $a > 0$ starts at its maximum, so $c$ is the time of a maximum.
- Use the unit circle: $\cos\frac{\pi}{3} = \frac12$, $\cos\frac{2\pi}{3} = -\frac12$.
- A sinusoid changes fastest where it crosses its midline (its inflection points) and slowest at its maximum and minimum.

::solution
**(A)(i)** $a = \dfrac{15 - 9}{2} = 3$ and $d = \dfrac{15 + 9}{2} = 12$. The midline value $d = 12$ means that the average number of hours of daylight over the year is $12$ hours (the value halfway between the longest and the shortest day).

**(A)(ii)** $b = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$. With $a > 0$, the cosine has its maximum when $t - c = 0$, so $c = 5.5$ (any $5.5 + 12k$ also works). So
$$D(t) = 3\cos\left(\frac{\pi}{6}(t - 5.5)\right) + 12.$$

**(B)(i)** $D(9.5) = 3\cos\left(\dfrac{\pi}{6}\cdot 4\right) + 12 = 3\cos\left(\dfrac{2\pi}{3}\right) + 12 = 3\left(-\dfrac12\right) + 12 = 10.5$.
In mid-October the city has about $10.5$ hours of daylight.

**(B)(ii)** $3\cos\left(\dfrac{\pi}{6}(t - 5.5)\right) + 12 = 13.5$ gives $\cos\left(\dfrac{\pi}{6}(t - 5.5)\right) = \dfrac12$.
For $0 \le t \le 12$, the angle $\dfrac{\pi}{6}(t - 5.5)$ is between $-\dfrac{11\pi}{12}$ and $\dfrac{13\pi}{12}$, so $\dfrac{\pi}{6}(t - 5.5) = -\dfrac{\pi}{3}$ or $\dfrac{\pi}{3}$.
Then $t - 5.5 = \pm 2$, so $t = 3.5$ or $t = 7.5$ (mid-April and mid-August).

**(C)(i)** $D(1.5) = 3\cos\left(-\dfrac{2\pi}{3}\right) + 12 = 10.5$ and $D(3.5) = 13.5$ (from (B)(ii)).
Average rate of change $= \dfrac{13.5 - 10.5}{3.5 - 1.5} = \dfrac{3}{2} = 1.5$ hours of daylight per month.

**(C)(ii)** On $2.5 < t < 5.5$, $D$ rises from the midline ($D(2.5) = 12$) to the maximum ($D(5.5) = 15$). On this part of a cosine graph the curve is concave down, so $D$ is **increasing at a decreasing rate**: each month the gain in daylight is smaller, and it reaches $0$ at the longest day.

At $t = 2.5$ the graph crosses its midline. That is a point of inflection, where the rate of change switches from increasing to decreasing, so the rate of change has its greatest value there. That is why the number of hours of daylight changes fastest around the March equinox and slowest around the longest and shortest days.

**Answer:** (A) $a = 3$, $d = 12$ (average daylight 12 hours); $b = \tfrac{\pi}{6}$, $c = 5.5$. (B) $10.5$ hours; $t = 3.5$ and $7.5$. (C) $1.5$ hours per month; increasing at a decreasing rate, fastest change at the midline crossing $t = 2.5$.
:::

:::rubric
- | **(A)(i)** $a = 3$ and $d = 12$, with the meaning of $d$ in context (average or midline hours of daylight). Both values plus the interpretation are needed.
- | **(A)(ii)** $b = \tfrac{\pi}{6}$ and $c = 5.5$ (or $5.5 + 12k$).
- | **(B)(i)** $10.5$ hours with $\cos\tfrac{2\pi}{3} = -\tfrac12$ (or equivalent) shown.
- | **(B)(ii)** both $t = 3.5$ and $t = 7.5$, and no extra values.
- | **(C)(i)** $1.5$ with units (hours per month). The value without units earns 0.
- | **(C)(ii)** "increasing at a decreasing rate" **and** a correct reason why the rate is greatest near $t = 2.5$ (midline crossing or point of inflection).
:::

:::exercise Symbolic manipulation (6 points)
(A) (i) Solve $2\log_2 x - \log_2(x+6) = 3$ for all values of $x$ in the domain of the equation.

(ii) The function $h$ is given by $h(x) = 6\cdot 27^{x/3}\cdot e^{x}$. Rewrite $h(x)$ in the form $h(x) = A e^{kx}$, where $A$ and $k$ are constants. Give exact values of $A$ and $k$.

(B) (i) Solve $\cos(2\theta) = \sin\theta$ for all values of $\theta$ in the interval $0 \le \theta < 2\pi$.

(ii) Find the exact value of $\tan\left(\arccos\left(-\dfrac{12}{13}\right)\right)$.

(C) (i) The point $P$ lies on the polar curve $r = 4 + 4\cos\theta$ at $\theta = \dfrac{2\pi}{3}$. Find the rectangular coordinates $(x, y)$ of $P$.

(ii) Rewrite $\dfrac{\sec\theta - \cos\theta}{\tan\theta}$ as a single trigonometric function of $\theta$, for all $\theta$ where the expression is defined. Show your work.

::hint
- $n\log_b M = \log_b M^n$, $\log_b M - \log_b N = \log_b\dfrac{M}{N}$, and $\log_b M = c$ means $M = b^c$. After solving, check each solution in the **original** equation: the argument of every logarithm must be positive.
- $a^x = e^{x\ln a}$, and $e^m e^n = e^{m+n}$.
- Use $\cos(2\theta) = 1 - 2\sin^2\theta$ to get a quadratic in $\sin\theta$.
- $\arccos$ gives an angle in $[0, \pi]$. Draw the triangle in the correct quadrant.
- Polar to rectangular: $x = r\cos\theta$, $y = r\sin\theta$.
- Write everything in terms of $\sin\theta$ and $\cos\theta$, then use $\sin^2\theta + \cos^2\theta = 1$.

::solution
**(A)(i)** $\log_2\dfrac{x^2}{x+6} = 3$, so $\dfrac{x^2}{x+6} = 2^3 = 8$.
$x^2 = 8x + 48$, so $x^2 - 8x - 48 = 0$ and $(x - 12)(x + 4) = 0$, giving $x = 12$ or $x = -4$.
Check: $x = -4$ gives $2\log_2(-4)$, which is undefined (the domain of the original equation is $x > 0$), so $x = -4$ is extraneous. $x = 12$ gives $2\log_2 12 - \log_2 18 = \log_2\dfrac{144}{18} = \log_2 8 = 3$. The only solution is $x = 12$.

**(A)(ii)** $27^{x/3} = \left(27^{1/3}\right)^x = 3^x = e^{x\ln 3}$. So
$$h(x) = 6\,e^{x\ln 3}\,e^{x} = 6\,e^{(1 + \ln 3)x}.$$
$A = 6$ and $k = 1 + \ln 3$.

**(B)(i)** $1 - 2\sin^2\theta = \sin\theta$, so $2\sin^2\theta + \sin\theta - 1 = 0$ and $(2\sin\theta - 1)(\sin\theta + 1) = 0$.
$\sin\theta = \tfrac12$ gives $\theta = \tfrac{\pi}{6}$ or $\tfrac{5\pi}{6}$; $\sin\theta = -1$ gives $\theta = \tfrac{3\pi}{2}$.
Solutions: $\theta = \dfrac{\pi}{6},\ \dfrac{5\pi}{6},\ \dfrac{3\pi}{2}$.

**(B)(ii)** Let $\alpha = \arccos\left(-\tfrac{12}{13}\right)$. Then $\cos\alpha = -\tfrac{12}{13}$ and $\alpha$ is in $\left(\tfrac{\pi}{2}, \pi\right)$ (Quadrant II), where sine is positive. $\sin\alpha = \sqrt{1 - \tfrac{144}{169}} = \tfrac{5}{13}$. So
$$\tan\alpha = \frac{5/13}{-12/13} = -\frac{5}{12}.$$

**(C)(i)** $r = 4 + 4\cos\tfrac{2\pi}{3} = 4 + 4\left(-\tfrac12\right) = 2$.
$x = 2\cos\tfrac{2\pi}{3} = -1$ and $y = 2\sin\tfrac{2\pi}{3} = \sqrt3$. So $P = \left(-1, \sqrt3\right)$.

**(C)(ii)**
$$\frac{\sec\theta - \cos\theta}{\tan\theta} = \frac{\dfrac{1}{\cos\theta} - \cos\theta}{\dfrac{\sin\theta}{\cos\theta}} = \frac{\dfrac{1 - \cos^2\theta}{\cos\theta}}{\dfrac{\sin\theta}{\cos\theta}} = \frac{\sin^2\theta}{\sin\theta} = \sin\theta.$$

**Answer:** (A) $x = 12$; $h(x) = 6e^{(1 + \ln 3)x}$. (B) $\theta = \tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{3\pi}{2}$; $-\tfrac{5}{12}$. (C) $\left(-1, \sqrt3\right)$; $\sin\theta$.
:::

:::rubric
- | **(A)(i)** $x = 12$ only, with $x = -4$ rejected and a reason (log of a negative number; domain $x > 0$). Giving both values earns 0.
- | **(A)(ii)** $A = 6$ and $k = 1 + \ln 3$ (or an equivalent exact form such as $\ln(3e)$).
- | **(B)(i)** all three solutions and no extra ones.
- | **(B)(ii)** $-\tfrac{5}{12}$ with the quadrant (sign) justified. $+\tfrac{5}{12}$ earns 0.
- | **(C)(i)** $\left(-1, \sqrt3\right)$, with $r = 2$ shown.
- | **(C)(ii)** $\sin\theta$ with correct algebraic steps (using $1 - \cos^2\theta = \sin^2\theta$).
:::

## Which lesson each question comes from

| Question | Topic | Lesson |
|---|---|---|
| 1 | Average rate of change of a quadratic | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 2 | End behaviour of a polynomial | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 3 | Multiplicity of zeros and crossing | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 4 | Hole in a rational function | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 5 | Limit at infinity of a rational function | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 6 | Point under a transformation | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 7 | Rational inequality with a sign chart | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 8 | Second differences and quadratic models | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 9 | Complex conjugate zeros and degree | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 10 | One-sided limit at a vertical asymptote | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 11 | Geometric sequence formula | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 12 | Exponential decay rate per unit time | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 13 | Exponential equation with a common base | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 14 | Composition with a logarithm | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 15 | Inverse of a rational function | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 16 | Inverse of an exponential function | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 17 | Semi-log plot to exponential model | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 18 | Logarithmic graph: asymptote and intercept | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 19 | Properties of logarithms | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 20 | Exact trigonometric values | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 21 | Range of a sinusoid | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 22 | Sinusoid from a maximum and a minimum | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 23 | Quadratic trigonometric equation | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 24 | Inverse trigonometric value | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 25 | Period and asymptote of a tangent function | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 26 | Double-angle identity | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 27 | Rectangular to polar coordinates | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 28 | Polar function: rate of change and distance from origin | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 29 | Angle-difference identity | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 30 | Rational average-cost model: minimum | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 31 | Rational model: solving with a graph | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 32 | Cubic regression | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 33 | Continuous compounding | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 34 | Logarithmic equation by intersection | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 35 | Half-life model | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 36 | Exponential equation: factoring a common power | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 37 | Inverse function value by graph | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 38 | Sinusoidal model: solving for time | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 39 | Trigonometric equation by intersection | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 40 | Polar curve through the origin | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 41 | Polar point to rectangular coordinates | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 42 | Average rate of change of a sinusoid | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| Exercise 1 | Function concepts: composition, inverse, transformations, concavity | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials), [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations), [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| Exercise 2 | Quadratic vs exponential regression, residuals, doubling time | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations), [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials), [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| Exercise 3 | Daylight-hours cosine model | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| Exercise 4 | Log, exponential, trigonometric and polar manipulation | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
