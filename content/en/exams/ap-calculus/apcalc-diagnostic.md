---
title: AP Calculus diagnostic: should you take AB or BC?
description: 18 questions in 35 minutes, marked at once, with advice on AB or BC and the three topics to revise first, linked to the right lessons.
minutes: 35
type: test
---

AB or BC is the question students worry about most, and general advice rarely helps. These eighteen questions give you something more concrete: where you are solid, and which gap to fill first.

Take 35 minutes without a calculator. If you have not learned a topic, leave it blank rather than guess. A blank tells you more than a lucky guess. The first sixteen questions cover the part shared by AB and BC; the last two look toward BC.

## Eighteen questions

:::quiz test
::mc TH
What is the value of $\log_28+\ln e^3$?
A. $5$
B. $11$
C. $6$
D. $9$
::key C
$\log_28=3$ and $\ln e^3=3$, so the sum is $6$. Option B adds $8$ and $3$ without taking the logarithm of $8$.

::mc TH
How many solutions does $2\sin x=1$ have on $[0, 2\pi]$?
A. $1$
B. $2$
C. $3$
D. $4$
::key B
$\sin x=\dfrac12$ gives $x=\dfrac{\pi}{6}$ and $x=\dfrac{5\pi}{6}$. Option A keeps only the first solution and misses the second.

::mc TH
What is $\displaystyle\lim_{x\to2}\frac{x^2-5x+6}{x-2}$?
A. $0$
B. $1$
C. nonexistent
D. $-1$
::key D
For $x\ne2$ the quotient equals $x-3$, which approaches $-1$. Option C stops at $\dfrac00$ without simplifying.

::mc VD
The function $f$ is continuous on $[1, 4]$, with $f(1)=-2$ and $f(4)=3$. Which statement must be true?
A. There is at least one $c$ in $(1, 4)$ with $f(c)=0$.
B. $f$ is increasing on $(1, 4)$.
C. $f(2.5)=0.5$.
D. There is a $c$ in $(1, 4)$ with $f'(c)=0$.
::key A
$0$ is between $-2$ and $3$, so the intermediate value theorem gives A. Nothing says $f$ is differentiable or monotonic, so B, C and D need not hold.

::mc TH
If $y=\sin\left(x^2\right)$, then $\dfrac{dy}{dx}=$
A. $\cos\left(x^2\right)$
B. $2x\cos x$
C. $2x\cos\left(x^2\right)$
D. $-2x\cos\left(x^2\right)$
::key C
Chain rule: the derivative of $\sin u$ is $\cos u$, times $u'=2x$. Option A forgets the factor $u'$.

::mc VD
What is the slope of the line tangent to the circle $x^2+y^2=25$ at the point $(3, 4)$?
A. $-\dfrac34$
B. $\dfrac34$
C. $-\dfrac43$
D. $\dfrac43$
::key A
Differentiate both sides: $2x+2y\dfrac{dy}{dx}=0$, so $\dfrac{dy}{dx}=-\dfrac xy=-\dfrac34$. Option D is the slope of the radius.

::mc TH
A tank holds $V(t)$ liters of water at time $t$ minutes, and $V'(5)=-3$. Which statement interprets $V'(5)$ correctly?
A. At time $t=5$, there are $3$ liters of water in the tank.
B. During the first $5$ minutes, the tank loses $3$ liters.
C. After $3$ minutes, the tank has lost $5$ liters.
D. At time $t=5$, the amount of water is decreasing at $3$ liters per minute.
::key D
A derivative is a rate of change at an instant, in liters per minute. Option B reads it as a total change.

::mc VD
The edge of a cube grows at $2$ centimeters per second. When the edge is $3$ centimeters long, how fast is the volume growing, in cubic centimeters per second?
A. $27$
B. $54$
C. $18$
D. $8$
::key B
$V=s^3$, so $\dfrac{dV}{dt}=3s^2\dfrac{ds}{dt}=3\cdot9\cdot2=54$. Option A forgets the factor $\dfrac{ds}{dt}$.

::mc VD
Let $f'(x)=x(x-2)^2$. At which values of $x$ does $f$ have a relative minimum?
A. $x=2$ only
B. $x=0$ only
C. $x=0$ and $x=2$
D. none
::key B
$f'$ changes from negative to positive at $x=0$. At $x=2$ the squared factor keeps $f'$ from changing sign.

::mc VD
What is the absolute maximum value of $f(x)=x^3-12x$ on $[0, 5]$?
A. $0$
B. $16$
C. $65$
D. $-16$
::key C
Compare $f(0)=0$, $f(2)=-16$ and $f(5)=65$. Option B is the value at $x=-2$, which is outside the interval.

::mc VD
Let $g(x)=\displaystyle\int_0^x\sqrt{1+t^3}\,dt$. What is $g'(2)$?
A. $3$
B. $2$
C. $9$
D. $1$
::key A
By the fundamental theorem, $g'(x)=\sqrt{1+x^3}$, so $g'(2)=\sqrt9=3$. There is no need to evaluate the integral.

::mc VD
What is $\displaystyle\int_0^12x\left(x^2+1\right)^3\,dx$?
A. $\dfrac14$
B. $4$
C. $15$
D. $\dfrac{15}{4}$
::key D
Let $u=x^2+1$, with limits from $1$ to $2$: $\left[\dfrac{u^4}{4}\right]_1^2=\dfrac{16-1}{4}=\dfrac{15}{4}$. Option A keeps the old limits $0$ and $1$.

::mc VD
The solution of $\dfrac{dy}{dx}=2y$ with $y(0)=5$ is
A. $y=5e^{2x}$
B. $y=e^{2x}+4$
C. $y=2e^{5x}$
D. $y=5+2x$
::key A
The equation $\dfrac{dy}{dx}=ky$ has solution $y=y(0)e^{kx}$. Option B satisfies $y(0)=5$ but not the equation.

::mc TH
In the slope field of $\dfrac{dy}{dx}=x-y$, what is the slope of the segment at the point $(1, 2)$?
A. $1$
B. $3$
C. $-1$
D. $-2$
::key C
Substitute $x=1$ and $y=2$ into the right side: $1-2=-1$.

::mc VD
What is the area of the region enclosed by $y=x$ and $y=x^2$?
A. $\dfrac13$
B. $\dfrac16$
C. $\dfrac12$
D. $\dfrac56$
::key B
The graphs meet at $x=0$ and $x=1$: $\displaystyle\int_0^1\left(x-x^2\right)dx=\frac12-\frac13=\frac16$. Option D adds the two areas instead of subtracting.

::mc VD
What is the average value of $f(x)=3x^2$ on $[0, 2]$?
A. $8$
B. $6$
C. $12$
D. $4$
::key D
$\dfrac{1}{2-0}\displaystyle\int_0^23x^2\,dx=\frac82=4$. Option A forgets to divide by the length; option B averages the two endpoint values.

::mc TH
What is the infinite sum $1+\dfrac13+\dfrac19+\dfrac1{27}+\dots$?
A. $\dfrac43$
B. $\dfrac32$
C. $2$
D. infinite
::key B
This is an infinite geometric series: $\dfrac{1}{1-\frac13}=\dfrac32$. Option A adds only the first two terms.

::mc VDC
What is $\displaystyle\int xe^x\,dx$?
A. $\dfrac{x^2}{2}e^x+C$
B. $xe^x+C$
C. $xe^x-e^x+C$
D. $xe^x+e^x+C$
::key C
Integrate by parts with $u=x$, $dv=e^x\,dx$: $xe^x-\displaystyle\int e^x\,dx$. You can check by differentiating option C.
:::

## Read your result

When you submit, the advice appears right below. If you worked on paper, use the table yourself: a topic with both questions wrong comes first.

<div class="unit-map">

| Questions | Topic | Where to revise |
|---|---|---|
| 1, 2 | Functions, logarithms, trigonometry | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 3, 4 | Unit 1: limits, continuity | [Limits and continuity](lesson:apcalc-limits-continuity) |
| 5, 6 | Units 2, 3: differentiation rules | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 7, 8 | Unit 4: derivatives in context | [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| 9, 10 | Unit 5: extrema, reasoning | [Mean value theorem, extrema and curve analysis](lesson:apcalc-analytical-applications) |
| 11, 12 | Unit 6: integration, accumulation | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 13, 14 | Unit 7: differential equations | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 15, 16 | Unit 8: applications of integration | [Area, volume and average value](lesson:apcalc-area-volume) |
| 17, 18 | BC only: series, parts | [Infinite series, Taylor and power series](lesson:apcalc-bc-series) |

</div>

## So, AB or BC?

These cutoffs are Lemonmath's study advice, not a College Board rule:

- **13 or more of the first 16 correct, plus at least one of the last two:** BC is a realistic target.
- **9 to 12 correct:** AB is the sensible choice. If you have plenty of time, retake this in six weeks before deciding.
- **8 or fewer correct:** give a few weeks to the base topics before choosing.

Three more things to weigh. Both exams are given in the same session, so you can take only one each year. With BC you also receive an AB subscore for the shared material. And every university gives credit in its own way, so check the policy of the ones you care about.

Today's result is only a snapshot. It shows where you are standing, not how far you can go.
