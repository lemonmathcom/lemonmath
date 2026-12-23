---
title: AP Calculus AB free-response practice exam: 6 questions, point by point
description: A full AP Calculus AB free-response section in the 2027 format: 6 questions, 90 minutes, 54 points, worked solutions and a point-by-point self-scoring key.
minutes: 90
type: exam
---

Free response is half of your AP score, yet many students practice only multiple choice and meet this half for the first time in the exam room. Here is the full section: six questions, 90 minutes, 9 points each. Lemonmath wrote every question around the six types that keep coming back; none is taken from a released exam. The scoring key is ours too, modeled on how the published guidelines split their points.

The most useful part is the self-scoring box. Each point in it stands for one thing that must be on your paper, next to the slip that usually costs that very point.

## How to use this exam

| | Part A | Part B |
|---|---|---|
| Questions | 2 (Questions 1 and 2) | 4 (Questions 3 to 6) |
| Time | 30 minutes | 60 minutes |
| Calculator | graphing calculator required, radian mode | not allowed |

1. Write by hand on paper, as in the exam room: the questions are on the screen, your work is in a booklet.
2. Finish both parts before opening a solution. During Part B you may still go back to Questions 1 and 2, but without a calculator.
3. Score in a different color. Tick a point only when that line is really on your paper, not just in your head.
4. Give decimal answers correct to three places after the decimal point, rounded or truncated.

## Part A: graphing calculator required

<div data-frq-min="30"></div>

:::exercise A solar battery: rate in, rate out [9 points]
A house has solar panels connected to a storage battery. For $0\le t\le12$, the battery is charged at a rate of $C(t)=5.2e^{-(t-6)^2/9}$ and the house draws energy from it at a rate of $U(t)=1.2+0.15t$. Both rates are measured in kilowatt-hours per hour, and $t$ is the number of hours after 6 a.m. At time $t=0$ the battery holds $3$ kilowatt-hours.

a) How many kilowatt-hours are sent into the battery from $t=0$ to $t=12$?
b) Find $C'(8)$. Using correct units, interpret the meaning of $C'(8)$ in the context of the problem.
c) Is the amount of energy in the battery increasing or decreasing at time $t=9$? Give a reason for your answer.
d) At what time $t$, for $0\le t\le12$, is the amount of energy in the battery greatest? Justify your answer.

::hint
**What you need:** the integral of a rate is an amount of change. The energy changes at the rate $C(t)-U(t)$, and a greatest value on a closed interval must be compared with both endpoints.

::solution
a) The energy sent into the battery is
$$\int_0^{12}C(t)\,dt\approx27.521.$$

So about $27.521$ kilowatt-hours are sent into the battery.

b) The calculator gives $C'(8)\approx-1.482$.

So at time $t=8$ (2 p.m.), the rate at which the battery is being charged is decreasing at a rate of $1.482$ kilowatt-hours per hour per hour.

c) The energy in the battery changes at the rate $C(t)-U(t)$. We have $C(9)\approx1.913$ and $U(9)=2.55$.

Because $C(9)<U(9)$, we have $C(9)-U(9)<0$. So the energy in the battery is decreasing at time $t=9$.

d) Let $E(t)$ be the energy in the battery. Then
$$E(t)=3+\int_0^t\big(C(x)-U(x)\big)\,dx.$$

So $E'(t)=C(t)-U(t)$. Solving $C(t)=U(t)$ on $0\le t\le12$ with the calculator gives $t\approx2.754$ and $t\approx8.577$.

$E$ is continuous on a closed interval, so its greatest value can occur only at an endpoint or a critical point:

| $t$ | $0$ | $2.754$ | $8.577$ | $12$ |
|---|---|---|---|---|
| $E(t)$ | $3$ | $0.803$ | $11.673$ | $5.321$ |

So the energy in the battery is greatest at time $t\approx8.577$ hours.

**Answer.** a) $27.521$; b) $-1.482$; c) decreasing; d) $t\approx8.577$.
:::

:::rubric
a | Writes the definite integral $\int_0^{12}C(t)\,dt$. | Missing limits, or only a calculator number with no setup.
a | Answer $27.521$. | Reporting $27.5$ or $27.52$: fewer than three decimal places.
b | $C'(8)\approx-1.482$. | Reporting $C(8)\approx3.334$, the value of the rate instead of its derivative.
b | The interpretation has all three parts: at time $t=8$, the *charging rate* is decreasing, in kilowatt-hours per hour per hour. | Writing "the energy is decreasing". The energy and the charging rate are different quantities.
c | Compares $C(9)$ with $U(9)$ and shows both values. | Looking only at the sign of $C'(9)$.
c | Concludes "decreasing" with the reason $C(9)<U(9)$. | A correct conclusion with no reason.
d | Sets $C(t)=U(t)$, or $E'(t)=0$. | Solving $C'(t)=0$, which finds when the *charging rate* is greatest.
d | Argues over the whole interval: evaluates $E$ at $0$, $2.754$, $8.577$ and $12$ and compares. | Saying only "$E'$ changes from positive to negative": that proves a relative maximum.
d | Answers $t\approx8.577$. | Answering $11.673$, the amount of energy, when the question asks for the time.
> [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc)
:::

:::exercise Area, cross sections and a solid of revolution [9 points]
Let $f(x)=1+2\ln(x+1)$ and $g(x)=1+\dfrac{x^2}{3}$. Let $R$ be the region in the first quadrant enclosed by the graphs of $f$ and $g$. The graphs intersect at $(0, 1)$ and at a point with $x$-coordinate $b>0$.

a) Find the area of $R$.
b) Region $R$ is the base of a solid. Each cross section perpendicular to the $x$-axis is a square. Find the volume of the solid.
c) Find the volume of the solid generated when $R$ is rotated about the line $y=-1$.
d) Find the value $x=k$, for $0<k<b$, at which the lines tangent to the two graphs are parallel.

::hint
**What you need:** the distance from a curve $y=h(x)$ to the axis $y=-1$ is $h(x)-(-1)$. Two tangent lines are parallel when the derivatives are equal.

::solution
Solving $f(x)=g(x)$ with the calculator gives $b\approx2.84176$. Store this value and use it in every part. On $(0, b)$ we have $f(x)>g(x)$.

a) The area of $R$ is
$$\int_0^b\big(f(x)-g(x)\big)\,dx\approx2.108.$$

b) The side of the square at $x$ is $f(x)-g(x)$, so the volume is
$$\int_0^b\big(f(x)-g(x)\big)^2\,dx\approx1.867.$$

c) The outer radius is $f(x)-(-1)=f(x)+1$ and the inner radius is $g(x)-(-1)=g(x)+1$. Therefore
$$V=\pi\int_0^b\Big[\big(f(x)+1\big)^2-\big(g(x)+1\big)^2\Big]\,dx\approx42.474.$$

d) The tangent lines are parallel when $f'(x)=g'(x)$, that is,
$$\frac{2}{x+1}=\frac{2x}{3}.$$

Solving on $(0, b)$ gives $x\approx1.303$. So $k\approx1.303$.

**Answer.** a) $2.108$; b) $1.867$; c) $42.474$; d) $1.303$.
:::

:::rubric
a | Integrand $f(x)-g(x)$ in a definite integral. | Writing $g(x)-f(x)$ and dropping the negative sign in the answer without comment.
a | Answer $2.108$. | Rounding $b$ to $2.8$ at the start, which shifts every later answer.
b | Integrand $\big(f(x)-g(x)\big)^2$. | Writing $f(x)^2-g(x)^2$: the square of a difference is not a difference of squares.
b | Answer $1.867$. | Adding $\pi$ out of habit, although the cross sections are squares.
c | Form $R^2-r^2$ with radii measured from $y=-1$. | Rotating about the $x$-axis, which gives $29.229$.
c | Both radii correct with clear parentheses: $f(x)+1$ and $g(x)+1$. | Missing parentheses, such as $f(x)+1^2$.
c | $\pi$, limits $0$ and $b$, and the answer $42.474$. | Using an antiderivative with no limits.
d | Writes the equation $f'(x)=g'(x)$. | Solving $f(x)=g(x)$, which finds the intersection again.
d | $k\approx1.303$. | Reporting $1.30$, one decimal place short.
> [Area, volume and average value](lesson:apcalc-area-volume)
:::

## Part B: no calculator

<div data-frq-min="60"></div>

:::exercise Water depth in a canal: working from a table [9 points]
The depth of water at a gauge in a canal is $H(t)$ meters, where $H$ is a twice-differentiable function and $t$ is measured in hours. Selected values of $H(t)$ are given in the table.

| $t$ (hours) | $0$ | $3$ | $5$ | $9$ | $12$ |
|---|---|---|---|---|---|
| $H(t)$ (meters) | $1.2$ | $1.8$ | $2.6$ | $2.2$ | $1.8$ |

a) Use the data in the table to approximate $H'(4)$. Show the computations that lead to your answer and indicate units of measure.
b) Must there be a time $c$, for $3<c<12$, at which $H'(c)=0$? Justify your answer.
c) Use a trapezoidal sum with the four subintervals in the table to approximate the average depth of the water over $0\le t\le12$.
d) For $12\le t\le18$, the depth changes at a rate of $r(t)=-\dfrac{1}{(t-10)^2}$ meters per hour. Find the depth of the water at time $t=18$.

::hint
**What you need:** the mean value theorem needs a function that is continuous on the closed interval and differentiable inside it. The average value of $H$ on $[0, 12]$ is $\dfrac{1}{12}\displaystyle\int_0^{12}H(t)\,dt$.

::solution
a) Time $t=4$ lies between $3$ and $5$, so
$$H'(4)\approx\frac{H(5)-H(3)}{5-3}=\frac{2.6-1.8}{2}=0.4.$$

So $H'(4)\approx0.4$ meter per hour.

b) $H$ is differentiable, so $H$ is continuous on $[3, 12]$. We have
$$\frac{H(12)-H(3)}{12-3}=\frac{1.8-1.8}{9}=0.$$

By the mean value theorem, there is a time $c$ with $3<c<12$ such that $H'(c)=0$. So the answer is yes.

c) The trapezoidal sum for $\displaystyle\int_0^{12}H(t)\,dt$ is
$$3\cdot\frac{1.2+1.8}{2}+2\cdot\frac{1.8+2.6}{2}+4\cdot\frac{2.6+2.2}{2}+3\cdot\frac{2.2+1.8}{2}=24.5.$$

So the average depth is approximately $\dfrac{24.5}{12}$ meters. You may stop here; simplifying is not required.

d) The depth at time $t=18$ is
$$H(12)+\int_{12}^{18}-\frac{1}{(t-10)^2}\,dt=1.8+\left[\frac{1}{t-10}\right]_{12}^{18}=1.8+\frac18-\frac12=1.425.$$

So the water is $1.425$ meters deep at time $t=18$.

**Answer.** a) $0.4$ meter per hour; b) yes; c) $\dfrac{24.5}{12}$ meters; d) $1.425$ meters.
:::

:::rubric
a | The quotient $\dfrac{2.6-1.8}{5-3}$, showing both a difference on top and a difference below. | Writing only $0.4$ with no work from the table.
a | Units: meters per hour. | Writing "meters".
b | Finds $\dfrac{H(12)-H(3)}{12-3}=0$. | Looking at the table and saying "the water goes up and then down".
b | States that $H$ is differentiable, *therefore* continuous on $[3, 12]$. | Writing "$H$ is continuous" without saying why. This point is skipped very often.
b | Concludes "yes", citing the mean value theorem (or Rolle's theorem). | Using the intermediate value theorem on $H$ by mistake.
c | A trapezoidal sum with the four correct widths $3$, $2$, $4$, $3$. | Using one common factor $\dfrac{h}{2}$ on unequal subintervals.
c | The result $\dfrac{24.5}{12}$, divided by $12$. | Stopping at $24.5$, which is the integral, not the average.
d | Writes $1.8+\displaystyle\int_{12}^{18}r(t)\,dt$. | Forgetting the starting depth $1.8$.
d | Correct antiderivative and the answer $1.425$. | A sign error in the antiderivative $\dfrac{1}{t-10}$.
> [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications)
:::

:::graph The graph of $f$ for Question 4
alt: Graph of f from -4 to 8 made of a semicircle above the x-axis from -4 to 0 and segments joining (0, 0), (2, -4), (4, 0), (6, 2), (8, 2)
x: -5..9
y: -5..3
plot: sqrt(4 - (x+2)^2) ; -4..0
segment: (0, 0) (2, -4)
segment: (2, -4) (4, 0)
segment: (4, 0) (6, 2)
segment: (6, 2) (8, 2)
point: (2, -4) "(2, -4)" right
point: (6, 2) "(6, 2)" above
point: (8, 2) "(8, 2)" above
:::

:::exercise An accumulation function read from a graph [9 points]
The graph of the continuous function $f$ on the interval $[-4, 8]$ consists of a semicircle and four line segments, as shown above. Let $g(x)=\displaystyle\int_0^xf(t)\,dt$.

a) Find $g(6)$ and $g(-4)$.
b) Find the $x$-coordinates of all points of inflection of the graph of $g$ on $-4<x<8$. Give a reason for your answer.
c) On what open interval is the graph of $g$ both decreasing and concave up? Give a reason for your answer.
d) Find the absolute minimum value of $g$ on $[-4, 8]$. Justify your answer.

::hint
**What you need:** $g'(x)=f(x)$. So $g$ rises or falls with the *sign* of $f$, and the concavity of $g$ follows whether $f$ is *increasing or decreasing*.

::solution
By the fundamental theorem, $g'(x)=f(x)$.

a) From $0$ to $4$, the graph of $f$ and the $x$-axis form a triangle below the axis with base $4$ and height $4$. From $4$ to $6$ there is a triangle above the axis with base $2$ and height $2$. Therefore
$$g(6)=-\frac{4\cdot4}{2}+\frac{2\cdot2}{2}=-8+2=-6.$$

The semicircle has radius $2$, so its area is $2\pi$. Therefore
$$g(-4)=\int_0^{-4}f(t)\,dt=-\int_{-4}^0f(t)\,dt=-2\pi.$$

b) The graph of $g$ has points of inflection at $x=-2$ and $x=2$.

Reason: $f=g'$ changes from increasing to decreasing at $x=-2$ and from decreasing to increasing at $x=2$.

c) The graph of $g$ is decreasing where $f(x)<0$ and concave up where $f$ is increasing. Both happen on the interval $(2, 4)$.

So the interval is $(2, 4)$.

d) On $(-4, 8)$, $g'(x)=f(x)=0$ at $x=0$ and $x=4$. Since $g$ is continuous on $[-4, 8]$, we compare:

| $x$ | $-4$ | $0$ | $4$ | $8$ |
|---|---|---|---|---|
| $g(x)$ | $-2\pi$ | $0$ | $-8$ | $-2$ |

Because $-2\pi>-8$, the absolute minimum value of $g$ on $[-4, 8]$ is $-8$, which occurs at $x=4$.

**Answer.** a) $g(6)=-6$, $g(-4)=-2\pi$; b) $x=-2$ and $x=2$; c) $(2, 4)$; d) $-8$.
:::

:::rubric
a | $g(6)=-6$. | Adding areas but forgetting the negative sign for the part below the axis.
a | $g(-4)=-2\pi$. | Writing $2\pi$: the sign flips when the integral runs backward from $0$ to $-4$.
b | Both values, and only them: $x=-2$ and $x=2$. | Adding $x=6$: there $f$ goes from increasing to constant, not to decreasing.
b | The reason is about $f$ (or $g'$): it changes from increasing to decreasing, or the reverse. | Writing "the graph changes direction" without saying whose graph.
c | The interval $(2, 4)$. | Answering $(0, 4)$, which uses only the decreasing condition.
c | A reason with both halves: $f<0$ and $f$ is increasing. | Giving only one of the two conditions.
d | Considers $g'(x)=f(x)=0$ and finds $x=0$ and $x=4$. | Looking for where $f$ is smallest ($x=2$) instead of where $g$ is smallest.
d | Compares all four candidates $-4$, $0$, $4$, $8$. | Saying only "$f$ changes from negative to positive at $x=4$": that proves a relative minimum.
d | The minimum value is $-8$. | Answering $x=4$ when the question asks for the *value* of $g$.
> [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc)
:::

:::exercise Two particles on a line [9 points]
Two particles, $P$ and $Q$, move along the $x$-axis for $0\le t\le5$. The velocity of particle $P$ is $v_P(t)=t^2-5t+4$. The velocity of particle $Q$ is $v_Q(t)=\dfrac{2t-6}{\left(t^2-6t+10\right)^2}$. At time $t=0$, particle $Q$ is at position $x=2$.

a) Find all time intervals during which particle $P$ is moving to the left. Give a reason for your answer.
b) At time $t=2$, is the speed of particle $P$ increasing or decreasing? Give a reason for your answer.
c) Find all time intervals in $0<t<5$ during which the particles are moving in opposite directions. Show the analysis that leads to your answer.
d) Find the position of particle $Q$ at time $t=3$.

::hint
**What you need:** the particles move in opposite directions when $v_P$ and $v_Q$ have opposite signs. The denominator of $v_Q$ is $\left((t-3)^2+1\right)^2$, which is always positive.

::solution
a) We have $v_P(t)=(t-1)(t-4)$. On $0\le t\le5$, $v_P(t)<0$ when $1<t<4$.

So particle $P$ moves to the left for $1<t<4$, because $v_P(t)<0$ there.

b) The acceleration of $P$ is $a_P(t)=2t-5$. So $v_P(2)=-2<0$ and $a_P(2)=-1<0$.

Because the velocity and the acceleration have the same sign, the speed of particle $P$ is increasing at time $t=2$.

c) The denominator of $v_Q(t)$ is always positive, so $v_Q(t)$ has the same sign as $2t-6$. Here is the sign analysis over the whole interval $0<t<5$:

| Interval | $(0, 1)$ | $(1, 3)$ | $(3, 4)$ | $(4, 5)$ |
|---|---|---|---|---|
| $v_P(t)$ | positive | negative | negative | positive |
| $v_Q(t)$ | negative | negative | positive | positive |

The particles move in opposite directions when the velocities have opposite signs. So the intervals are $0<t<1$ and $3<t<4$.

d) Let $u=t^2-6t+10$, so $du=(2t-6)\,dt$. When $t=0$, $u=10$; when $t=3$, $u=1$. Therefore
$$x_Q(3)=2+\int_0^3\frac{2t-6}{\left(t^2-6t+10\right)^2}\,dt=2+\int_{10}^1\frac{du}{u^2}=2+\left[-\frac1u\right]_{10}^1=2-1+\frac1{10}=\frac{11}{10}.$$

So particle $Q$ is at position $x=\dfrac{11}{10}$ at time $t=3$.

**Answer.** a) $1<t<4$; b) increasing; c) $0<t<1$ and $3<t<4$; d) $\dfrac{11}{10}$.
:::

:::rubric
a | The interval $1<t<4$. | Giving only the zeros $t=1$ and $t=4$, not an interval.
a | The reason: $v_P(t)<0$ on that interval. | Writing "because velocity is negative" without naming the particle.
b | Finds $a_P(2)=-1$. | Stopping at $a_P(t)=2t-5$ without substituting $t=2$.
b | "Increasing", because $v_P(2)$ and $a_P(2)$ have the same sign. | Saying "decreasing because acceleration is negative". Speed is the size of velocity.
c | Analyzes the sign of *both* velocities on the *whole* interval $0<t<5$. | Testing a few whole numbers such as $t=0$, $2$, $5$ and concluding. This is one of the hardest points to earn.
c | Both intervals, $0<t<1$ and $3<t<4$. | Missing the interval $(0, 1)$.
d | Correct antiderivative: $-\dfrac{1}{t^2-6t+10}$. | Substituting $u$ but keeping the limits for $t$.
d | Adds the starting position $2$. | Answering $-\dfrac{9}{10}$, which is only the displacement.
d | The answer $\dfrac{11}{10}$. | A sign error when substituting the limit $u=10$.
> [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications)
:::

:::exercise A differential equation: tangent line, concavity, separation [9 points]
Consider the differential equation $\dfrac{dy}{dx}=\dfrac12x(4-y)$. Let $y=f(x)$ be the particular solution with $f(2)=3$. It is known that $f(x)<4$ for all $x$.

a) Write an equation for the line tangent to the graph of $f$ at $x=2$. Use it to approximate $f(2.1)$.
b) Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$. Is the approximation in part a) an overestimate or an underestimate for $f(2.1)$? Give a reason for your answer.
c) Find the particular solution $y=f(x)$ to the given differential equation with $f(2)=3$.

::hint
**What you need:** when you differentiate $\dfrac12x(4-y)$ with respect to $x$, remember that $y$ is also a function of $x$. A tangent line lies above the graph where the graph is concave down.

::solution
a) At $(2, 3)$ the slope is $\dfrac12\cdot2\cdot(4-3)=1$. The tangent line is
$$y=3+1\cdot(x-2).$$

So $f(2.1)\approx3+0.1=3.1$.

b) Using the product rule and treating $y$ as a function of $x$,
$$\frac{d^2y}{dx^2}=\frac12(4-y)+\frac12x\left(-\frac{dy}{dx}\right)=\frac12(4-y)-\frac14x^2(4-y)=\frac12(4-y)\left(1-\frac{x^2}{2}\right).$$

For $2\le x\le2.1$, we have $4-y>0$ and $1-\dfrac{x^2}{2}<0$. So $\dfrac{d^2y}{dx^2}<0$ and the graph of $f$ is concave down on this interval.

So the tangent line lies above the graph, and $3.1$ is an overestimate for $f(2.1)$.

c) Separate the variables:
$$\frac{dy}{4-y}=\frac12x\,dx.$$

Integrating both sides gives
$$-\ln|4-y|=\frac{x^2}{4}+C.$$

Substitute $x=2$ and $y=3$: $-\ln1=1+C$, so $C=-1$.

Because $y<4$, $|4-y|=4-y$. Therefore $\ln(4-y)=1-\dfrac{x^2}{4}$, that is, $4-y=e^{1-x^2/4}$.

So the particular solution is $y=4-e^{1-x^2/4}$.

**Answer.** a) $y=3+(x-2)$, $f(2.1)\approx3.1$; b) $\dfrac12(4-y)\left(1-\dfrac{x^2}{2}\right)$, overestimate; c) $y=4-e^{1-x^2/4}$.
:::

:::rubric
a | A tangent line with slope $1$ through $(2, 3)$. | Using $x=2.1$ to compute the slope.
a | $f(2.1)\approx3.1$. | Writing $f(2.1)=3.1$ with an equals sign.
b | Uses the product rule, with a term containing $\dfrac{dy}{dx}$. | Treating $y$ as a constant and getting only $\dfrac12(4-y)$.
b | A correct expression in $x$ and $y$, with $\dfrac{dy}{dx}$ replaced. | Leaving $\dfrac{dy}{dx}$ in the answer, or dropping the negative sign.
b | "Overestimate", because the graph of $f$ is concave down on $[2, 2.1]$. | Checking the sign only at $x=2$ and writing "because concave down" without saying which graph and where.
c | Separates correctly: $\dfrac{dy}{4-y}=\dfrac12x\,dx$. | Without separation, the remaining points of part c) cannot be earned.
c | Both antiderivatives, with the negative sign on $\ln|4-y|$. | Writing $\ln|4-y|$ and losing the factor $-1$.
c | Includes $+C$ and uses $f(2)=3$ to get $C=-1$. | Adding $C$ after solving for $y$.
c | $y=4-e^{1-x^2/4}$. | Dropping the absolute value the wrong way and getting $y=4+e^{\dots}$, which contradicts $y<4$.
> [Differential equations and slope fields](lesson:apcalc-differential-equations)
:::

## Add up your points and read them

<div class="frq-total"></div>

The maximum is 54 points. The College Board does not publish conversion cutoffs, so do not worry too much about which AP score your total matches. It is more useful to see where the points went.

- **Lost at the setup** (integral, equation, quotient): go back to that topic's lesson.
- **Lost at the explanation:** you know the math and only the wording is missing. The [justification lab](lesson:apcalc-justification-lab) is built for exactly this.
- **Lost at the decimals:** see how to keep every digit in [Desmos in Bluebook](lesson:apcalc-desmos-bluebook).

Three days from now, redo your two weakest questions without opening the solutions. That second attempt usually teaches more than the first. For a full 3-hour-10-minute rehearsal, take the [AB multiple-choice section](lesson:apcalc-practice-exam-ab) first and then this one.
