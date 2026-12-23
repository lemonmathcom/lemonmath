---
title: AP Calculus BC free-response practice exam: 6 questions, point by point
description: A full AP Calculus BC free-response section in the 2027 format: polar curves, Euler, Taylor, Lagrange error, convergence and a 54-point self-scoring key.
minutes: 90
type: exam
---

The BC exam is more than the AB exam plus a few formulas. It asks you to move quickly from a familiar integral to polar curves and then to series, and each place has its own way of arguing. This section has six questions in 90 minutes, 9 points each. Questions 1 and 4 use ideas shared with AB; the other four go into BC territory. Lemonmath wrote every question, none is taken from a released exam, and the scoring key is ours as well.

If your AB base still feels shaky, start with the [AB free-response exam](lesson:apcalc-frq-exam-ab).

## How to use this exam

| | Part A | Part B |
|---|---|---|
| Questions | 2 (Questions 1 and 2) | 4 (Questions 3 to 6) |
| Time | 30 minutes | 60 minutes |
| Calculator | graphing calculator required, radian mode | not allowed |

1. Write by hand on paper and time each part.
2. Finish the whole section before opening a solution.
3. For each question, open the scoring box and tick only the points that are really on your paper.
4. In Part A, give decimal answers correct to three places after the decimal point.

## Part A: graphing calculator required

<div data-frq-min="30"></div>

:::exercise A book fair: people in, people out [9 points]
A book fair opens at time $t=0$, when nobody is inside, and closes at time $t=9$ (hours). Visitors enter at a rate of $E(t)=250te^{-t^2/20}$ people per hour. Visitors leave at a rate of $L(t)=40\sqrt t$ people per hour.

a) How many visitors enter the fair from $t=0$ to $t=4$? Round your answer to the nearest whole number.
b) Find $E'(5)$. Using correct units, interpret the meaning of $E'(5)$ in the context of the problem.
c) Find the average value of $E(t)$ over $0\le t\le9$.
d) At what time $t$, for $0\le t\le9$, is the number of visitors inside the fair greatest? Justify your answer.

::hint
**What you need:** the number of visitors inside changes at the rate $E(t)-L(t)$. The average value on $[a, b]$ is the integral divided by $b-a$.

::solution
a) The number of visitors who enter is $\displaystyle\int_0^4E(t)\,dt\approx1376.678$.

So about $1377$ visitors enter the fair.

b) The calculator gives $E'(5)\approx-107.439$.

So at time $t=5$ hours, the rate at which visitors enter is decreasing at about $107.439$ people per hour per hour.

c) The average value is
$$\frac19\int_0^9E(t)\,dt\approx272.938.$$

So on average $272.938$ people enter per hour.

d) Let $N(t)$ be the number of visitors inside. Then $N(t)=\displaystyle\int_0^t\big(E(x)-L(x)\big)\,dx$ and $N'(t)=E(t)-L(t)$.

On $0<t<9$, the equation $E(t)=L(t)$ has one solution, $t\approx7.540$. Since $N$ is continuous on $[0, 9]$, we compare:

| $t$ | $0$ | $7.540$ | $9$ |
|---|---|---|---|
| $N(t)$ | $0$ | $1802.202$ | $1736.444$ |

So the number of visitors inside is greatest at time $t\approx7.540$ hours.

**Answer.** a) $1377$; b) $-107.439$; c) $272.938$; d) $t\approx7.540$.
:::

:::rubric
a | Writes the integral $\int_0^4E(t)\,dt$. | Computing $E(4)$, the rate at one instant.
a | Answer $1377$. | Not rounding the way the question asks.
b | $E'(5)\approx-107.439$. | Reporting $E(5)\approx358.131$.
b | Interpretation: at time $t=5$, the *rate of entry* is decreasing, in people per hour per hour. | Writing "the number of visitors is decreasing". At that time more people are still entering than leaving.
c | Writes $\dfrac19\int_0^9E(t)\,dt$. | Computing $\dfrac{E(9)-E(0)}{9}$, which is the average rate of change.
c | Answer $272.938$. | Forgetting to divide by $9$.
d | Sets $E(t)=L(t)$. | Finding when $E$ is greatest.
d | Argues over the whole interval: compares $N(0)$, $N(7.540)$ and $N(9)$. | Using only the sign change at $t=7.540$ and saying nothing about the endpoints.
d | Answers $t\approx7.540$. | Answering $1802$ visitors when the question asks for the time.
> [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc)
:::

:::exercise A polar curve and its farthest point [9 points]
The curve $C$ is given by the polar equation $r(\theta)=3+2\sin(2\theta)$ for $0\le\theta\le\dfrac{\pi}{2}$.

a) Find the area of the region bounded by curve $C$ and the coordinate axes.
b) Find the area of the region inside curve $C$ and outside the circle $r=4$.
c) Find the value of $\theta$ that corresponds to the point on curve $C$ with the greatest distance from the $y$-axis. Justify your answer.
d) A particle travels along curve $C$ so that $\dfrac{d\theta}{dt}=2$ for all times $t$. Find $\dfrac{dr}{dt}$ at the instant when $\theta=\dfrac{\pi}{3}$. Is the particle moving toward or away from the origin at that instant? Give a reason for your answer.

::hint
**What you need:** the distance from a point of $C$ to the $y$-axis is $x(\theta)=r(\theta)\cos\theta$, because $x\ge0$ in this quadrant. Polar area is $\dfrac12\displaystyle\int r^2\,d\theta$.

::solution
a) The area of the region is
$$\frac12\int_0^{\pi/2}\big(3+2\sin(2\theta)\big)^2\,d\theta\approx14.639.$$

b) Solving $3+2\sin(2\theta)=4$ gives $\sin(2\theta)=\dfrac12$, so $\theta=\dfrac{\pi}{12}$ and $\theta=\dfrac{5\pi}{12}$. Between these angles $r(\theta)>4$. So the area is
$$\frac12\int_{\pi/12}^{5\pi/12}\Big[\big(3+2\sin(2\theta)\big)^2-4^2\Big]\,d\theta\approx3.011.$$

c) The distance from the $y$-axis is $x(\theta)=\big(3+2\sin(2\theta)\big)\cos\theta$.

Solving $x'(\theta)=0$ on $0<\theta<\dfrac{\pi}{2}$ with the calculator gives one solution, $\theta\approx0.471$. We compare it with the endpoints:

| $\theta$ | $0$ | $0.471$ | $\dfrac{\pi}{2}$ |
|---|---|---|---|
| $x(\theta)$ | $3$ | $4.115$ | $0$ |

So the point farthest from the $y$-axis corresponds to $\theta\approx0.471$.

d) By the chain rule, $\dfrac{dr}{dt}=\dfrac{dr}{d\theta}\cdot\dfrac{d\theta}{dt}=4\cos(2\theta)\cdot2$. At $\theta=\dfrac{\pi}{3}$,
$$\frac{dr}{dt}=4\cos\frac{2\pi}{3}\cdot2=-2\cdot2=-4.$$

There $r>0$ and $\dfrac{dr}{dt}<0$, so $r$ is decreasing. So the particle is moving toward the origin.

**Answer.** a) $14.639$; b) $3.011$; c) $\theta\approx0.471$; d) $-4$, toward the origin.
:::

:::rubric
a | Integrand $\big(3+2\sin(2\theta)\big)^2$ with limits $0$ and $\dfrac{\pi}{2}$. | Forgetting to square $r$.
a | The factor $\dfrac12$ and the answer $14.639$. | Missing the factor $\dfrac12$, which gives $29.279$.
b | Limits $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$ and the difference $r^2-4^2$. | Writing $(r-4)^2$ instead of $r^2-4^2$.
b | Answer $3.011$. | Using the limits $0$ and $\dfrac{\pi}{2}$ for the whole region.
c | Writes $x(\theta)=r(\theta)\cos\theta$ and considers $x'(\theta)=0$. | Setting $r'(\theta)=0$, which finds the point farthest from the *origin*.
c | Argues over the whole interval: compares $x$ at $0$, $0.471$ and $\dfrac{\pi}{2}$. | Using only a local test. On the real 2025 exam, about $6\%$ of BC papers earned the matching point.
c | $\theta\approx0.471$. | Reporting the distance $4.115$ instead of the angle.
d | Uses the chain rule $\dfrac{dr}{dt}=\dfrac{dr}{d\theta}\cdot\dfrac{d\theta}{dt}$. | Giving $\dfrac{dr}{d\theta}=-2$ as the answer.
d | $-4$, "toward the origin", because $r>0$ and $r$ is decreasing. | Concluding from the negative sign without mentioning $r>0$.
> [Parametric, vector-valued and polar functions](lesson:apcalc-bc-parametric-polar)
:::

## Part B: no calculator

<div data-frq-min="60"></div>

:::exercise A table, integration by parts and an improper integral [9 points]
The function $f$ is twice differentiable on $[0, 6]$. Selected values of $f$ and $f'$ are given in the table.

| $x$ | $0$ | $1$ | $3$ | $4$ | $6$ |
|---|---|---|---|---|---|
| $f(x)$ | $5$ | $3$ | $2$ | $4$ | $9$ |
| $f'(x)$ | $-3$ | $-1$ | $1$ | $2$ | $3$ |

a) Use a trapezoidal sum with the four subintervals in the table to approximate $\displaystyle\int_0^6f'(x)\,dx$. Find the exact value of this integral.
b) Must there be a value $c$, for $1<c<4$, such that $f''(c)=1$? Justify your answer.
c) Evaluate $\displaystyle\int_0^6xf''(x)\,dx$.
d) For $x\ge6$, it is known that $f'(x)=\dfrac{108}{x^2}$. Find $\displaystyle\lim_{x\to\infty}f(x)$.

::hint
**What you need:** apply the mean value theorem to the function $f'$. In part c), choose $u=x$ and $dv=f''(x)\,dx$.

::solution
a) The trapezoidal sum is
$$1\cdot\frac{-3+(-1)}{2}+2\cdot\frac{-1+1}{2}+1\cdot\frac{1+2}{2}+2\cdot\frac{2+3}{2}=-2+0+1.5+5=4.5.$$

By the fundamental theorem, the exact value is
$$\int_0^6f'(x)\,dx=f(6)-f(0)=9-5=4.$$

b) Because $f$ is twice differentiable, $f'$ is differentiable and therefore continuous on $[1, 4]$. We have
$$\frac{f'(4)-f'(1)}{4-1}=\frac{2-(-1)}{3}=1.$$

By the mean value theorem applied to $f'$, there is a value $c$ with $1<c<4$ such that $f''(c)=1$. So the answer is yes.

c) Let $u=x$ and $dv=f''(x)\,dx$, so $du=dx$ and $v=f'(x)$. Then
$$\int_0^6xf''(x)\,dx=\Big[xf'(x)\Big]_0^6-\int_0^6f'(x)\,dx.$$

We have $\Big[xf'(x)\Big]_0^6=6\cdot3-0=18$ and $\displaystyle\int_0^6f'(x)\,dx=4$ from part a).

So $\displaystyle\int_0^6xf''(x)\,dx=18-4=14$.

d) We have
$$\lim_{x\to\infty}f(x)=f(6)+\lim_{b\to\infty}\int_6^b\frac{108}{x^2}\,dx=9+\lim_{b\to\infty}\left[-\frac{108}{x}\right]_6^b=9+\lim_{b\to\infty}\left(18-\frac{108}{b}\right)=27.$$

So $\displaystyle\lim_{x\to\infty}f(x)=27$.

**Answer.** a) $4.5$ and $4$; b) yes; c) $14$; d) $27$.
:::

:::rubric
a | A trapezoidal sum using the $f'(x)$ row, equal to $4.5$. | Using the $f(x)$ row by mistake.
a | The exact value $f(6)-f(0)=4$. | Taking $4.5$ to be the exact value too.
b | The quotient $\dfrac{f'(4)-f'(1)}{4-1}=1$. | Using $\dfrac{f(4)-f(1)}{4-1}$.
b | States that $f'$ is differentiable, hence continuous on $[1, 4]$, and concludes "yes" by the mean value theorem. | A correct conclusion with no hypotheses, or hypotheses about $f$ instead of $f'$.
c | The correct by-parts form $\Big[xf'(x)\Big]_0^6-\int_0^6f'(x)\,dx$. | Choosing $u=f''(x)$, which makes the problem harder.
c | Uses $\int_0^6f'(x)\,dx=f(6)-f(0)$. | Substituting the approximation $4.5$ from part a).
c | Answer $14$. | Forgetting to substitute the limits into $xf'(x)$.
d | Writes $f(6)$ plus a *limit* of the integral as $b\to\infty$. | Treating $\infty$ as a number, for example $\dfrac{108}{\infty}$.
d | Answer $27$. | Answering $18$ and forgetting $f(6)=9$.
> [Integration techniques](lesson:apcalc-integration-techniques)
:::

:::graph The graph of $f'$ for Question 4
alt: Graph of the derivative f' from -3 to 6 made of segments joining (-3, -2), (-1, 2), (1, 2), (4, -1), (6, 3)
x: -4..7
y: -3..4
segment: (-3, -2) (-1, 2)
segment: (-1, 2) (1, 2)
segment: (1, 2) (4, -1)
segment: (4, -1) (6, 3)
point: (-3, -2) "(-3, -2)" below
point: (-1, 2) "(-1, 2)" above
point: (1, 2) "(1, 2)" above
point: (4, -1) "(4, -1)" below
point: (6, 3) "(6, 3)" above
:::

:::exercise Reading the graph of a derivative [9 points]
The function $f$ is differentiable on $[-3, 6]$ and $f(1)=4$. The graph of $f'$ consists of four line segments, as shown above.

a) Find $f(3)$ and $f(-2)$.
b) On what open interval is $f$ increasing with a graph that is concave down? Give a reason for your answer.
c) Find the absolute maximum value of $f$ on $[-3, 6]$. Justify your answer.
d) Find $\displaystyle\lim_{x\to1}\frac{f(x)-4}{x^2-1}$.

::hint
**What you need:** $f(b)=f(1)+\displaystyle\int_1^bf'(x)\,dx$. The graph of $f'$ crosses the $x$-axis at $x=-2$, $x=3$ and $x=4.5$.

::solution
a) From $1$ to $3$, the graph of $f'$ and the $x$-axis form a triangle with base $2$ and height $2$. Therefore
$$f(3)=4+\int_1^3f'(x)\,dx=4+2=6.$$

From $-2$ to $1$, the region is a triangle of area $1$ and a rectangle of area $4$. Therefore
$$f(-2)=4-\int_{-2}^1f'(x)\,dx=4-(1+4)=-1.$$

b) $f$ is increasing where $f'(x)>0$, and its graph is concave down where $f'$ is decreasing. On $(1, 3)$, $f'$ is positive and decreasing.

So the interval is $(1, 3)$.

c) On $(-3, 6)$, $f'(x)=0$ at $x=-2$, $x=3$ and $x=4.5$. Using areas, we find the value of $f$ at each candidate:

| $x$ | $-3$ | $-2$ | $3$ | $4.5$ | $6$ |
|---|---|---|---|---|---|
| $f(x)$ | $0$ | $-1$ | $6$ | $5.25$ | $7.5$ |

$f$ is continuous on $[-3, 6]$. So the absolute maximum value of $f$ is $7.5$, which occurs at the endpoint $x=6$.

d) $f$ is differentiable, hence continuous, so $\displaystyle\lim_{x\to1}\big(f(x)-4\big)=f(1)-4=0$. Also $\displaystyle\lim_{x\to1}\left(x^2-1\right)=0$.

So L'Hôpital's rule applies:
$$\lim_{x\to1}\frac{f(x)-4}{x^2-1}=\lim_{x\to1}\frac{f'(x)}{2x}=\frac{f'(1)}{2}=\frac22=1.$$

**Answer.** a) $f(3)=6$, $f(-2)=-1$; b) $(1, 3)$; c) $7.5$; d) $1$.
:::

:::rubric
a | $f(3)=6$. | Giving the area $2$ and forgetting to add $f(1)=4$.
a | $f(-2)=-1$. | Adding instead of subtracting when moving back from $1$ to $-2$.
b | The interval $(1, 3)$. | Answering $(1, 4)$: from $3$ to $4$, $f'$ is negative, so $f$ is decreasing.
b | A reason with both halves: $f'>0$ and $f'$ is decreasing. | Writing "the graph goes down" without saying whether it is $f$ or $f'$.
c | Considers $f'(x)=0$ and finds $-2$, $3$, $4.5$. | Looking for where $f'$ is greatest.
c | Compares all candidates, including both endpoints. | Stopping at $x=3$ because $f'$ changes from positive to negative there.
c | The maximum value is $7.5$. | Answering $x=6$ when the question asks for the value.
d | States that the limits of the numerator and the denominator are both $0$. | Writing $\dfrac00$ as if it were a computation. Write the two limits separately.
d | Answer $1$. | Forgetting that the derivative of the denominator is $2x$.
> [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications)
:::

:::exercise Euler, Taylor and the Lagrange error bound [9 points]
Let $y=f(x)$ be the particular solution to the differential equation $\dfrac{dy}{dx}=4x-2y$ with $f(0)=1$.

a) Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$.
b) Write the second-degree Taylor polynomial for $f$ about $x=0$.
c) It is known that $\left|f'''(x)\right|\le16$ for $0\le x\le\dfrac14$. Let $T_2$ be the polynomial from part b). Show that $\left|f\left(\dfrac14\right)-T_2\left(\dfrac14\right)\right|\le\dfrac1{24}$.
d) Use Euler's method, starting at $x=0$ with two steps of equal size, to approximate $f\left(\dfrac12\right)$.
e) The first Euler step in part d) gives an approximation for $f\left(\dfrac14\right)$. It is known that $f''(x)>0$ for $0\le x\le\dfrac14$. Is that approximation greater than or less than $f\left(\dfrac14\right)$? Give a reason for your answer.

::hint
**What you need:** the Lagrange error bound for $T_n$ about $a$ is $\dfrac{M}{(n+1)!}|x-a|^{n+1}$, where $M$ bounds $\left|f^{(n+1)}\right|$ between $a$ and $x$.

::solution
a) Differentiating both sides with respect to $x$ gives
$$\frac{d^2y}{dx^2}=4-2\frac{dy}{dx}=4-2(4x-2y)=4-8x+4y.$$

b) We have $f(0)=1$, $f'(0)=4\cdot0-2\cdot1=-2$ and $f''(0)=4-0+4\cdot1=8$. Therefore
$$T_2(x)=1-2x+\frac{8}{2!}x^2=1-2x+4x^2.$$

c) By the Lagrange error bound with $n=2$ and $a=0$,
$$\left|f\left(\frac14\right)-T_2\left(\frac14\right)\right|\le\frac{16}{3!}\left(\frac14\right)^3=\frac{16}{6}\cdot\frac1{64}=\frac1{24}.$$

This is what we needed to show.

d) Each step has length $\dfrac14$. A table lets the reader follow every step:

| $x$ | $y$ | $\dfrac{dy}{dx}=4x-2y$ | $\Delta y=\dfrac14\cdot\dfrac{dy}{dx}$ |
|---|---|---|---|
| $0$ | $1$ | $-2$ | $-\dfrac12$ |
| $\dfrac14$ | $\dfrac12$ | $0$ | $0$ |
| $\dfrac12$ | $\dfrac12$ | | |

So $f\left(\dfrac12\right)\approx\dfrac12$.

e) The first step follows the line tangent to the graph of $f$ at $x=0$ and gives $f\left(\dfrac14\right)\approx\dfrac12$.

Because $f''(x)>0$ on $\left[0, \dfrac14\right]$, the graph of $f$ is concave up there and the tangent line lies below it. So the approximation $\dfrac12$ is less than $f\left(\dfrac14\right)$.

**Answer.** a) $4-8x+4y$; b) $1-2x+4x^2$; d) $\dfrac12$; e) less than.
:::

:::rubric
a | $4-2\dfrac{dy}{dx}$. | Forgetting that $y$ is a function of $x$ and writing only $4$.
a | Substitutes $\dfrac{dy}{dx}$ to get $4-8x+4y$. | A sign error when multiplying $-2$ by $-2y$.
b | The first two terms $1-2x$. | Centering the polynomial somewhere other than $0$.
b | The third term $\dfrac{8}{2!}x^2$, stopping at degree two. | Forgetting to divide by $2!$, or adding "$+\dots$" after a finite polynomial.
c | The correct form of the bound: $\dfrac{16}{3!}\left(\dfrac14\right)^3$. | Using $2!$ or a second power instead of $3!$ and a third power.
c | A conclusion with $\le$ and the absolute value of the error. | Writing that the error *equals* $\dfrac1{24}$. A bound only says the error is no larger than this.
d | A correct first step: $f\left(\dfrac14\right)\approx\dfrac12$. | Using a step size of $\dfrac12$.
d | $f\left(\dfrac12\right)\approx\dfrac12$, with each step shown. | Only an answer, with no table or computation.
e | "Less than", because the graph of $f$ is concave up and the tangent line lies below it. | Saying "because Euler is always too small". That is not true in general.
> [Infinite series, Taylor and power series](lesson:apcalc-bc-series), [Differential equations and slope fields](lesson:apcalc-differential-equations)
:::

:::exercise A power series and its interval of convergence [9 points]
The function $f$ is defined by the power series
$$f(x)=\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(x-2)^n}{n\cdot3^n}$$
for all $x$ for which the series converges.

a) Use the ratio test to find the interval of convergence of the series. Include the analysis at the endpoints.
b) Write the first three terms and the general term of the series for $f'(x)$. This is a geometric series; use that fact to express $f'(x)$ as a rational function for $|x-2|<3$.
c) Use the first two terms of the series to approximate $f(3)$. Show that this approximation differs from $f(3)$ by no more than $\dfrac1{80}$.

::hint
**What you need:** for an alternating series whose terms decrease to $0$, the error is at most the absolute value of the first omitted term.

::solution
a) Consider the ratio of consecutive terms:
$$\lim_{n\to\infty}\left|\frac{(x-2)^{n+1}}{(n+1)3^{n+1}}\cdot\frac{n\cdot3^n}{(x-2)^n}\right|=\lim_{n\to\infty}\frac{n}{n+1}\cdot\frac{|x-2|}{3}=\frac{|x-2|}{3}.$$

The series converges when $\dfrac{|x-2|}{3}<1$, that is, $-1<x<5$.

At $x=5$ the series is $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}$. This is an alternating series and $\dfrac1n$ decreases to $0$, so it converges.

At $x=-1$ the series is $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(-1)^n}{n}=-\sum_{n=1}^{\infty}\frac1n$. The harmonic series diverges, so this series diverges.

So the interval of convergence is $-1<x\le5$.

b) Differentiating term by term gives
$$f'(x)=\frac13-\frac{x-2}{9}+\frac{(x-2)^2}{27}-\dots+\frac{(-1)^{n+1}(x-2)^{n-1}}{3^n}+\dots$$

This is a geometric series with first term $\dfrac13$ and common ratio $-\dfrac{x-2}{3}$. For $|x-2|<3$,
$$f'(x)=\frac{\dfrac13}{1+\dfrac{x-2}{3}}=\frac{1}{3+(x-2)}=\frac{1}{x+1}.$$

c) At $x=3$ the series is $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n\cdot3^n}$. The first two terms give
$$f(3)\approx\frac13-\frac1{18}=\frac5{18}.$$

This series alternates and its terms $\dfrac{1}{n\cdot3^n}$ decrease to $0$. So the error is at most the third term:
$$\left|f(3)-\frac5{18}\right|\le\frac{1}{3\cdot3^3}=\frac1{81}<\frac1{80}.$$

This is what we needed to show.

**Answer.** a) $-1<x\le5$; b) $f'(x)=\dfrac{1}{x+1}$; c) $\dfrac5{18}$.
:::

:::rubric
a | Sets up the correct ratio of consecutive terms. | Leaving out the absolute value.
a | Finds the limit $\dfrac{|x-2|}{3}$. | Dropping the $\lim$ symbol halfway through.
a | The interior of the interval: $-1<x<5$. | Centering the interval at $0$ instead of $2$.
a | Considers *both* endpoints, $x=-1$ and $x=5$. | Stopping at the open interval.
a | Correct analysis at both endpoints and the conclusion $-1<x\le5$. | Writing "converges by the alternating series test" without saying that the terms decrease to $0$. In 2025 about $14\%$ of papers earned the matching point.
b | The first three terms and the general term of $f'(x)$. | Forgetting to lower the exponent by $1$.
b | $f'(x)=\dfrac{1}{x+1}$, naming the first term and the common ratio. | Using $1$ as the first term instead of $\dfrac13$.
c | The approximation $\dfrac5{18}$, stating that the series alternates with terms decreasing to $0$. | Skipping the conditions for the error bound.
c | Compares the error with the third term: $\dfrac1{81}<\dfrac1{80}$. | Using the second term, which is already in the sum.
> [Infinite series, Taylor and power series](lesson:apcalc-bc-series)
:::

## Add up your points and read them

<div class="frq-total"></div>

The maximum is 54 points. On the BC exam, points often slip away in the short concluding lines: why this is the greatest value on the whole interval, why the series converges at an endpoint, why the error cannot be larger than that number. If many of your losses look like this, visit the [justification lab](lesson:apcalc-justification-lab) first.

To watch a Taylor polynomial hug a graph, or Euler steps drift away from a solution, open the [Calculus Lab](tool:calculus-lab#taylor). When you are ready for a full 3-hour-10-minute rehearsal, take the [BC multiple-choice section](lesson:apcalc-practice-exam-bc) first and then this one.
