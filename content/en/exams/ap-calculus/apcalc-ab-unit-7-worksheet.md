---
title: AP Calculus AB Unit 7 worksheet: differential equations
description: "AP Calculus AB Unit 7, differential equations: 20 multiple-choice questions marked instantly and 4 nine-point free-response questions."
minutes: 100
type: pack
---

Work through this sheet when you have finished the lessons of Unit 7. Allow 28 minutes for Part A, 12 minutes for Part B and 15 minutes for each free-response question. Decimal answers should be correct to 3 places after the decimal point. All questions are written by Lemonmath in AP style; they are not real AP questions.

**What it covers.** Modelling with differential equations, verifying solutions, slope fields (from tables and descriptions), reasoning with slope fields, separation of variables, general and particular solutions with their domains, and exponential growth and decay $\frac{dy}{dt}=ky$.

## Part A: no calculator

:::quiz test
::mc TH
The number of subscribers $N$ to a newsletter in a town of 5000 people grows at a rate that is jointly proportional to the number of subscribers and the number of people who have not yet subscribed. Which differential equation models this situation, where $k$ is a positive constant?
A. $\dfrac{dN}{dt}=k(5000-N)$
B. $\dfrac{dN}{dt}=kN(5000-N)$
C. $\dfrac{dN}{dt}=kN+(5000-N)$
D. $\dfrac{dN}{dt}=\dfrac{k}{N(5000-N)}$
::key B
"Jointly proportional to $N$ and $5000-N$" means the rate is $k$ times their product. A uses only the people not yet subscribed; C adds instead of multiplying.

::mc TH
Which of the following functions is a solution of the differential equation $\dfrac{dy}{dx}=\dfrac{2y}{x}$ for $x>0$?
A. $y=2x$
B. $y=e^{2x}$
C. $y=x^2+1$
D. $y=5x^2$
::key D
For $y=5x^2$, $\frac{dy}{dx}=10x$ and $\frac{2y}{x}=\frac{10x^2}{x}=10x$. For A, $\frac{dy}{dx}=2$ but $\frac{2y}{x}=4$; B and C fail in the same way.

::mc VD
The table gives the slope of a slope field at five points.

| Point $(x,y)$ | $(0,1)$ | $(1,0)$ | $(1,1)$ | $(2,1)$ | $(1,3)$ |
|---|---|---|---|---|---|
| Slope | $1$ | $-1$ | $0$ | $-1$ | $2$ |

Which differential equation could produce this slope field?
A. $\dfrac{dy}{dx}=y-x$
B. $\dfrac{dy}{dx}=x-y$
C. $\dfrac{dy}{dx}=xy$
D. $\dfrac{dy}{dx}=x+y$
::key A
$y-x$ gives $1-0=1$, $0-1=-1$, $1-1=0$, $1-2=-1$, $3-1=2$, matching every entry. B has the opposite signs; D gives $1$ at $(1,0)$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=(y-2)(y+1)$ with $f(0)=0$. What is $\displaystyle\lim_{x\to\infty}f(x)$?
A. $2$
B. $0$
C. $-1$
D. The solution decreases without bound.
::key C
At $y=0$, $\frac{dy}{dx}=(-2)(1)=-2<0$. For $-1<y<2$ the slope is negative, so the solution decreases toward the equilibrium $y=-1$ and cannot cross it (where the slope is $0$).

::mc VD
Which function is the particular solution of $\dfrac{dy}{dx}=\dfrac{x}{y}$ with $y(0)=-3$?
A. $y=\sqrt{x^2+9}$
B. $y=\dfrac{x^2}{2}-3$
C. $y=-\sqrt{x^2+9}$
D. $y=-\sqrt{\dfrac{x^2}{2}+9}$
::key C
$y\,dy=x\,dx\Rightarrow \frac{y^2}{2}=\frac{x^2}{2}+C$; $y(0)=-3$ gives $y^2=x^2+9$, and the negative branch is needed because $y(0)<0$. A has the wrong sign; D forgets to multiply $\frac{x^2}{2}$ by 2.

::mc TH
The mass $A$ of a substance satisfies $\dfrac{dA}{dt}=-kA$ for a positive constant $k$, where $t$ is measured in hours. The mass is 80 grams at $t=0$ and 20 grams at $t=6$. What is the mass at $t=9$?
A. 10 grams
B. 5 grams
C. 15 grams
D. 12 grams
::key A
The mass falls from 80 to 20 (a factor of $\frac14$) in 6 hours, so it halves every 3 hours: $80\to40\to20\to10$ at $t=9$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=x^2-y$ with $f(1)=3$. What is the approximation of $f(1.2)$ obtained from the line tangent to the graph of $f$ at $x=1$?
A. $3.4$
B. $2.8$
C. $2.4$
D. $2.6$
::key D
$f'(1)=1^2-3=-2$, so $f(1.2)\approx 3+(-2)(0.2)=2.6$. A uses slope $+2$.

::mc VD
A solution curve of $\dfrac{dy}{dx}=x+y^2$ passes through the point $(2,-1)$. What is the value of $\dfrac{d^2y}{dx^2}$ at that point?
A. $1$
B. $-5$
C. $7$
D. $-1$
::key B
$\frac{d^2y}{dx^2}=1+2y\frac{dy}{dx}$. At $(2,-1)$, $\frac{dy}{dx}=2+1=3$, so $\frac{d^2y}{dx^2}=1+2(-1)(3)=-5$. A forgets the chain-rule term; D forgets the factor $\frac{dy}{dx}$.

::mc VD
In a slope field, all segments along any horizontal line are parallel to one another. The segments are horizontal along the line $y=3$, and they have positive slope at every point below $y=3$. Which differential equation could have this slope field?
A. $\dfrac{dy}{dx}=3-y$
B. $\dfrac{dy}{dx}=y-3$
C. $\dfrac{dy}{dx}=x-3$
D. $\dfrac{dy}{dx}=3x-y$
::key A
Parallel segments along horizontal lines mean $\frac{dy}{dx}$ depends only on $y$ (rules out C and D). $3-y=0$ on $y=3$ and $3-y>0$ for $y<3$; B is negative below $y=3$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=2xe^{-y}$ with $f(0)=0$. What is $f(2)$?
A. $\ln 3$
B. $\ln 4$
C. $4$
D. $\ln 5$
::key D
$e^y\,dy=2x\,dx\Rightarrow e^y=x^2+C$; $f(0)=0$ gives $C=1$, so $f(x)=\ln(x^2+1)$ and $f(2)=\ln 5$. B drops the constant.

::mc TH
A quantity $y$ satisfies $\dfrac{dy}{dt}=0.4y$ and $y(0)=50$. What is $y(5)$?
A. $50e^{0.4}$
B. $50e^{2}$
C. $50+e^{2}$
D. $150$
::key B
$y=50e^{0.4t}$, so $y(5)=50e^{2}$. D treats the growth as linear.

::mc VDC
Let $y=f(x)$ be the particular solution of $\dfrac{dy}{dx}=2xy^2$ with $f(0)=\dfrac14$. What is the domain of this particular solution?
A. $x>-2$
B. All real numbers
C. $-2<x<2$
D. $x<2$
::key C
$-\frac1y=x^2+C$ and $f(0)=\frac14$ gives $C=-4$, so $y=\frac{1}{4-x^2}$. The solution must be on an interval containing $x=0$ on which it is defined, so $-2<x<2$.

::mc VD
A population $P$ satisfies $\dfrac{dP}{dt}=kP$, where $t$ is in years, and the population doubles every 10 years. What is the value of $k$?
A. $\dfrac{\ln 2}{10}$
B. $10\ln 2$
C. $\dfrac15$
D. $-\dfrac{\ln 2}{10}$
::key A
$P=P_0e^{kt}$ and $2P_0=P_0e^{10k}$ give $k=\frac{\ln 2}{10}$. D is the decay constant (wrong sign).

::mc VDC
Let $y=h(x)$ be the particular solution of $\dfrac{dy}{dx}=2x-y$ with $h(1)=0$. Which of the following statements is true?
A. $h$ has a relative minimum at $x=1$.
B. The graph of $h$ is concave up at $x=1$.
C. The graph of $h$ is concave down at $x=1$.
D. $h(x)=2x-2$ for all $x$.
::key D
For $y=2x-2$, $\frac{dy}{dx}=2$ and $2x-y=2x-(2x-2)=2$, and $y(1)=0$, so it is the particular solution. Then $h'(1)=2\ne0$ (not A) and $h''=0$ everywhere (not B or C).
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
A bacteria population $P$ satisfies $\dfrac{dP}{dt}=kP$, where $t$ is in hours. The population is 1200 at $t=0$ and 2000 at $t=4$. At what time does the population reach 5000?
A. $2.794$
B. $11.175$
C. $19.000$
D. $7.175$
::key B
$5000=1200\left(\frac{2000}{1200}\right)^{t/4}$, so $t=\dfrac{4\ln(5000/1200)}{\ln(2000/1200)}\approx 11.175$. A forgets that the growth factor is per 4 hours.

::mc VD
A ceramic tile is placed in an oven held at 450°C. The temperature $H(t)$ of the tile, in degrees Celsius, satisfies $\dfrac{dH}{dt}=0.15(450-H)$, where $t$ is in minutes, and $H(0)=20$. At what rate, in degrees Celsius per minute, is the temperature of the tile increasing at $t=3$?
A. $64.500$
B. $101.156$
C. $41.127$
D. $274.180$
::key C
Separating gives $H=450-430e^{-0.15t}$, so $H(3)\approx175.820$ and $H'(3)=0.15(450-H(3))=64.5e^{-0.45}\approx 41.127$. A is the rate at $t=0$.

::mc VDC
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=y\cos\left(x^2\right)$ with $f(0)=3$. What is $f(1.5)$?
A. $7.373$
B. $3.899$
C. $8.134$
D. $5.458$
::key A
$\frac{dy}{y}=\cos(x^2)\,dx$, so $\ln\frac{y}{3}=\int_0^{x}\cos(t^2)\,dt$ and $f(1.5)=3e^{\int_0^{1.5}\cos(t^2)\,dt}\approx 3e^{0.899185}\approx 7.373$. C integrates $\cos x$ instead of $\cos(x^2)$.

::mc VD
A piece of candy dissolves in water. Its volume $V$, in cubic centimetres, satisfies $\dfrac{dV}{dt}=-0.4V^{2/3}$, where $t$ is in minutes, and $V(0)=30$. At what time has the candy completely dissolved?
A. $7.768$
B. $75.000$
C. $46.608$
D. $23.304$
::key D
$V^{-2/3}dV=-0.4\,dt\Rightarrow 3V^{1/3}=3(30)^{1/3}-0.4t$. $V=0$ when $t=\dfrac{3(30)^{1/3}}{0.4}\approx 23.304$. A drops the factor 3 from the antiderivative.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=\ln\left(x^2+y\right)$ with $f(1)=2$. The line tangent to the graph of $f$ at $x=1$ is used to approximate $f(1.4)$. Which of the following gives the approximation and describes it correctly?
A. $2.439$, an overestimate
B. $2.439$, an underestimate
C. $2.191$, an underestimate
D. $2.191$, an overestimate
::key B
$f'(1)=\ln 3$, so $f(1.4)\approx 2+0.4\ln 3\approx 2.439$. $\frac{d^2y}{dx^2}=\dfrac{2x+\frac{dy}{dx}}{x^2+y}=\dfrac{2+\ln3}{3}>0$ at $(1,2)$, so the graph is concave up there and the tangent line lies below it: an underestimate. C and D use $\log_{10}3$.

::mc VD
A quantity $y$ satisfies $\dfrac{dy}{dt}=ky$ for a constant $k$. It is known that $y(2)=40$ and $y(7)=65$. What is the value of $y'(7)$?
A. $5.000$
B. $3.884$
C. $6.312$
D. $31.558$
::key C
$\frac{65}{40}=e^{5k}$ gives $k=\frac{\ln(65/40)}{5}\approx0.097102$, and $y'(7)=ky(7)=65k\approx 6.312$. A is the average rate of change on $[2,7]$; B uses $y(2)$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
After a pottery kiln is switched off, the temperature inside the kiln is $K(t)$ degrees Celsius, where $t$ is the number of hours since it was switched off. The temperature satisfies the differential equation
$$\frac{dK}{dt}=-0.11\,(K-25),$$
and $K(0)=1150$. The room around the kiln stays at 25°C, and $K(t)>25$ for all $t\ge0$.

(a) Find $\dfrac{dK}{dt}$ at $t=0$. Using correct units, interpret this value in the context of the problem. [1 point]

(b) Find $\dfrac{d^2K}{dt^2}$ in terms of $K$. As time passes, is the temperature of the kiln decreasing at an increasing rate or at a decreasing rate? Give a reason for your answer. [2 points]

(c) A second, smaller kiln cools so that its temperature $W(t)$, in degrees Celsius, decreases at a rate proportional to the square root of the difference between its temperature and the room temperature of 25°C. Write a differential equation for $W$. At the moment when $W=925$, the temperature of the second kiln is decreasing at a rate of 6 degrees Celsius per hour. Find the constant of proportionality. [2 points]

(d) The particular solution for the first kiln is $K(t)=25+1125e^{-0.11t}$ (you do not need to verify this). The kiln may be opened once its temperature has fallen to 60°C. Find the time $T$ at which $K(T)=60$. Find the average rate of change of $K$ over the interval $0\le t\le T$, and find the time $c$, with $0<c<T$, at which the instantaneous rate of change of $K$ equals this average rate. [4 points]

::solution
(a) $\dfrac{dK}{dt}\Big|_{t=0}=-0.11(1150-25)=-123.75$. At the moment the kiln is switched off, its temperature is decreasing at a rate of $123.75$ degrees Celsius per hour.

(b) $\dfrac{d^2K}{dt^2}=-0.11\,\dfrac{dK}{dt}=-0.11\big(-0.11(K-25)\big)=0.0121\,(K-25)$.

Since $K>25$, $\dfrac{dK}{dt}=-0.11(K-25)<0$ and $\dfrac{d^2K}{dt^2}=0.0121(K-25)>0$. The temperature is decreasing, and its rate of change $\frac{dK}{dt}$ is negative and increasing (moving toward 0), so the temperature is decreasing at a decreasing rate: the kiln cools more and more slowly.

(c) $\dfrac{dW}{dt}=-k\sqrt{W-25}$ with $k>0$ (equivalently $\frac{dW}{dt}=k\sqrt{W-25}$ with $k<0$).

When $W=925$: $-6=-k\sqrt{900}=-30k$, so $k=0.2$.

(d) $25+1125e^{-0.11T}=60\Rightarrow T=\dfrac{\ln(1125/35)}{0.11}\approx31.547$ hours.

Average rate of change: $\dfrac{K(T)-K(0)}{T-0}=\dfrac{60-1150}{31.547\ldots}\approx-34.551$ degrees Celsius per hour.

$K$ is differentiable on $[0,T]$, so by the Mean Value Theorem such a $c$ exists. Solving $K'(c)=-0.11\left(1125e^{-0.11c}\right)=-34.551\ldots$ (for example with a calculator) gives $c\approx11.598$ hours.

**Answer:** (a) $-123.75$ °C per hour (decreasing); (b) $\frac{d^2K}{dt^2}=0.0121(K-25)>0$, so the temperature decreases at a decreasing rate; (c) $\frac{dW}{dt}=-k\sqrt{W-25}$, $k=0.2$; (d) $T\approx31.547$ hours, average rate $\approx-34.551$ °C per hour, $c\approx11.598$ hours.

**Scoring notes**

- the answer "decreasing at a decreasing rate" with no reference to the signs of $\frac{dK}{dt}$ and $\frac{d^2K}{dt^2}$ does not earn the second point.
- a model using $\sqrt{W}$ instead of $\sqrt{W-25}$ earns neither point.
- Units are not required in part (d).
- Using the rounded value $T=31.547$ gives an average rate of $-34.552$; both $-34.551$ and $-34.552$ earn the point.
- A response that finds $c$ from $K'(c)=$ an imported incorrect average rate earns the fourth point if consistent.
:::

:::rubric
a | Value $-123.75$ with interpretation (decreasing at 123.75 °C per hour at $t=0$). Units are required for this point.
b | $\dfrac{d^2K}{dt^2}=0.0121(K-25)$ (or $-0.11\frac{dK}{dt}$ with $\frac{dK}{dt}$ replaced)
b | Decreasing at a decreasing rate, with reason ($\frac{dK}{dt}<0$ and $\frac{d^2K}{dt^2}>0$ because $K>25$)
c | Differential equation $\frac{dW}{dt}=-k\sqrt{W-25}$ (sign convention stated or consistent with the constant found)
c | $k=0.2$ (or $k=-0.2$ for the form $\frac{dW}{dt}=k\sqrt{W-25}$)
d | Sets up $K(T)=60$ (or an equivalent equation)
d | $T\approx31.547$
d | Average rate of change $\approx-34.551$ (imported $T$ accepted)
d | $c\approx11.598$ from $K'(c)$ equal to the average rate
:::

:::exercise (9 points), calculator allowed
A biologist tracks the area $A(t)$, in square metres, of a pond surface covered by duckweed, where $t$ is measured in days. Selected values are shown in the table.

| $t$ (days) | 0 | 3 | 7 | 12 | 15 |
|---|---|---|---|---|---|
| $A(t)$ (m²) | 2.0 | 3.0 | 5.1 | 9.8 | 14.2 |

$A$ is a differentiable function of $t$.

(a) Use the data in the table to estimate $A'(7)$. Show the computations that lead to your answer. Indicate units of measure. [2 points]

(b) The biologist models the growth with the differential equation $\dfrac{dA}{dt}=kA$, where $k$ is a constant, and the condition $A(0)=2$. Use separation of variables to show that the solution is $A(t)=2e^{kt}$, and find the value of $k$ for which the model agrees with the table at $t=12$. [3 points]

(c) Using the model from part (b), find $A'(7)$. Is the model's value greater than or less than your estimate from part (a)? [2 points]

(d) According to the model from part (b), at what time $t$ is the covered area growing at a rate of 3 square metres per day? [2 points]

::solution
(a) $A'(7)\approx\dfrac{A(12)-A(3)}{12-3}=\dfrac{9.8-3.0}{9}\approx 0.756$ square metres per day.

(b) $\dfrac{dA}{A}=k\,dt\Rightarrow \ln|A|=kt+C$. With $A(0)=2$, $C=\ln 2$, so $A=2e^{kt}$ (taking $A>0$).

$2e^{12k}=9.8\Rightarrow k=\dfrac{\ln 4.9}{12}\approx 0.132$ (more precisely $0.132436$).

(c) $A'(7)=kA(7)=k\cdot2e^{7k}\approx 0.669$ square metres per day. This is less than the estimate $0.756$ from part (a).

(d) $\dfrac{dA}{dt}=kA=3$ when $A=\dfrac3k\approx22.652$. Then $2e^{kt}=\dfrac3k$ gives $t=\dfrac{1}{k}\ln\left(\dfrac{3}{2k}\right)\approx 18.327$ days.

**Answer:** (a) about $0.756$ m² per day; (b) $k=\frac{\ln4.9}{12}\approx0.132$; (c) $0.669$ m² per day, less than the estimate; (d) $t\approx18.327$ days.

**Scoring notes**

- $\frac{A(12)-A(7)}{5}=0.940$ or $\frac{A(7)-A(3)}{4}=0.525$ also earns both points if units are given. A difference quotient that does not use $A(7)$ and does not use values on both sides of $t=7$ earns no points.
- because the solution is given, the first two points require the separation work to be shown; simply checking that $2e^{kt}$ satisfies the equation earns neither of the first two points, but it can still earn the point for $k$.
- using the rounded value $k=0.132$ gives $t\approx18.412$; this is a rounding error and loses at most one point in the whole question.
:::

:::rubric
a | Difference quotient using table values at or around $t=7$ (for example $\frac{A(12)-A(3)}{12-3}$)
a | Estimate with units (square metres per day)
b | Separation of variables
b | Antiderivatives and use of $A(0)=2$ to reach $A=2e^{kt}$
b | $k=\frac{\ln4.9}{12}\approx0.132$
c | $A'(7)\approx0.669$ (imported $k$ accepted if consistent)
c | Comparison "less than" consistent with the values in (a) and (c)
d | Sets $kA=3$, or $2k e^{kt}=3$
d | $t\approx18.327$
:::

:::exercise (9 points), no calculator
Consider the differential equation
$$\frac{dy}{dx}=\frac{y-2}{x^2},\qquad x\ne0.$$

(a) Find the slope given by the differential equation at each of the points $(-1,0)$, $(-1,3)$, $(1,0)$, $(1,3)$, $(2,4)$ and $(2,1)$. Describe the segments of the slope field along the line $y=2$, and explain what they say about the function $y=2$. [2 points]

(b) Let $y=f(x)$ be the particular solution with $f(1)=3$. Write an equation for the line tangent to the graph of $f$ at $x=1$, and use it to approximate $f(1.2)$. [2 points]

(c) Find $y=f(x)$, the particular solution with $f(1)=3$, and state its domain. [5 points]

::solution
(a) Slopes: $(-1,0)$: $-2$; $(-1,3)$: $1$; $(1,0)$: $-2$; $(1,3)$: $1$; $(2,4)$: $\frac12$; $(2,1)$: $-\frac14$.

Along $y=2$, $\frac{dy}{dx}=\frac{0}{x^2}=0$, so every segment is horizontal. The constant function $y=2$ therefore satisfies the differential equation (on $x>0$ and on $x<0$): it is an equilibrium solution.

(b) $f'(1)=\dfrac{3-2}{1^2}=1$. Tangent line: $y=3+1\,(x-1)$. Then $f(1.2)\approx 3+0.2=3.2$.

(c) $\dfrac{dy}{y-2}=\dfrac{dx}{x^2}$

$\ln|y-2|=-\dfrac1x+C$

At $(1,3)$: $\ln 1=-1+C\Rightarrow C=1$.

$\ln|y-2|=1-\dfrac1x$, and since $y-2>0$ at $x=1$, $y-2=e^{\,1-1/x}$, so
$$f(x)=2+e^{\,1-\frac1x}.$$
The differential equation is not defined at $x=0$, and the solution must be on an interval containing $x=1$, so the domain is $x>0$.

**Answer:** (a) $-2,\ 1,\ -2,\ 1,\ \tfrac12,\ -\tfrac14$; horizontal segments along $y=2$, so $y=2$ is a solution; (b) $y=3+(x-1)$, $f(1.2)\approx3.2$; (c) $f(x)=2+e^{1-1/x}$, domain $x>0$.

**Scoring notes**

- A response with no separation of variables earns 0 out of 5 points in (c).
- A response with no constant of integration can earn at most the first 2 points of (c).
- An answer $f(x)=2+e^{-1/x}$ (constant dropped) earns the first 2 points only.
- Absolute value bars are not required in the final answer, since $y>2$ for this solution.
:::

:::rubric
a | All six slopes correct
a | Segments along $y=2$ are horizontal (slope 0) and $y=2$ is a solution (equilibrium)
b | Tangent line $y=3+(x-1)$
b | Approximation $f(1.2)\approx3.2$
c | Separation of variables
c | Antiderivatives
c | Constant of integration and uses the initial condition $f(1)=3$
c | Solves for $y$: $f(x)=2+e^{1-1/x}$
c | Domain $x>0$ with reason (the equation is undefined at $x=0$ and the interval must contain $x=1$)
:::

:::exercise (9 points), no calculator
Consider the differential equation
$$\frac{dy}{dx}=(y+1)(2-x).$$

(a) Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$. [2 points]

(b) Let $y=f(x)$ be the particular solution with $f(2)=1$. Does $f$ have a relative minimum, a relative maximum, or neither at $x=2$? Justify your answer. [2 points]

(c) Show that $f(x)=-1+2e^{-(x-2)^2/2}$ satisfies the differential equation and the condition $f(2)=1$. [2 points]

(d) Let $y=g(x)$ be the particular solution with $g(0)=0$. Write an equation for the line tangent to the graph of $g$ at $x=0$ and use it to approximate $g(0.1)$. Is this approximation an overestimate or an underestimate of $g(0.1)$? Give a reason for your answer. [3 points]

::solution
(a) By the product rule,
$$\frac{d^2y}{dx^2}=\frac{dy}{dx}(2-x)+(y+1)(-1)=(y+1)(2-x)^2-(y+1)=(y+1)\left[(2-x)^2-1\right].$$

(b) $f'(2)=(1+1)(2-2)=0$. At $(2,1)$: $\dfrac{d^2y}{dx^2}=(2)(0)^2-2=-2<0$. Since $f'(2)=0$ and $f''(2)<0$, by the Second Derivative Test $f$ has a relative maximum at $x=2$.

(c) $f'(x)=2e^{-(x-2)^2/2}\cdot\big(-(x-2)\big)=(2-x)\cdot2e^{-(x-2)^2/2}$.

Also $f(x)+1=2e^{-(x-2)^2/2}$, so $(f(x)+1)(2-x)=(2-x)\cdot2e^{-(x-2)^2/2}=f'(x)$. The differential equation is satisfied.

$f(2)=-1+2e^{0}=1$, so the condition is satisfied too.

(d) $g'(0)=(0+1)(2-0)=2$. Tangent line: $y=2x$, so $g(0.1)\approx0.2$.

At $(0,0)$: $\dfrac{d^2y}{dx^2}=(0+1)(2-0)^2-(0+1)=3>0$, so the graph of $g$ is concave up near $x=0$. The tangent line lies below the graph there, so $0.2$ is an underestimate of $g(0.1)$.

**Answer:** (a) $(y+1)\left[(2-x)^2-1\right]$; (b) relative maximum at $x=2$ ($f'(2)=0$, $f''(2)=-2<0$); (c) verified; (d) $y=2x$, $g(0.1)\approx0.2$, an underestimate.

**Scoring notes**

- an answer left as $\frac{dy}{dx}(2-x)-(y+1)$ earns only the first point.
- the conclusion without naming both facts ($f'(2)=0$ and $f''(2)<0$) does not earn the second point.
- plugging in a single value of $x$ does not show that the equation is satisfied for all $x$.
:::

:::rubric
a | Product rule with a $\frac{dy}{dx}$ term (for example $\frac{dy}{dx}(2-x)-(y+1)$)
a | Correct expression in terms of $x$ and $y$ only, $(y+1)(2-x)^2-(y+1)$
b | $f'(2)=0$ and value of $\frac{d^2y}{dx^2}$ at $(2,1)$ (imported from (a) if consistent)
b | Relative maximum, justified by $f'(2)=0$ and $f''(2)<0$
c | Correct $f'(x)$ (chain rule)
c | Shows $f'(x)=(f(x)+1)(2-x)$ and $f(2)=1$
d | Tangent line $y=2x$
d | Approximation $g(0.1)\approx0.2$
d | Underestimate, with reason ($\frac{d^2y}{dx^2}=3>0$ at $(0,0)$, so the graph is concave up)
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Writing a differential equation from a verbal model | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 2 | Verifying a solution of a differential equation | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 3 | Matching a differential equation to a table of slopes | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 4 | Reasoning with slope fields: equilibrium and long-run behaviour | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 5 | Separation of variables, choosing the correct branch | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 6 | Exponential decay $dA/dt=-kA$ | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 7 | Tangent-line approximation from a differential equation | [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| 8 | Second derivative from a differential equation (implicit) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 9 | Matching a differential equation to a described slope field | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 10 | Particular solution by separation of variables | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 11 | Exponential growth $dy/dt=ky$ | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 12 | Domain of a particular solution | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 13 | Growth constant from doubling time | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 14 | Verifying a linear solution; concavity from the equation | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 15 | Exponential growth model from two data points | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 16 | Solving $dH/dt=k(M-H)$ and evaluating a rate | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 17 | Separation with a non-elementary integral (numerical) | [Integration techniques](lesson:apcalc-integration-techniques) |
| 18 | Separation of variables with a power of $V$ | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| 19 | Tangent-line approximation, over/under estimate | [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| 20 | Rate of change in an exponential model | [Differential equations and slope fields](lesson:apcalc-differential-equations) |
| FRQ 1 | Interpreting a rate with units, concavity from a differential equation, writing a model from words, MVT with a given solution | [Differential equations and slope fields](lesson:apcalc-differential-equations), [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 2 | Estimating a derivative from a table; exponential model fitted to data | [Differential equations and slope fields](lesson:apcalc-differential-equations), [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| FRQ 3 | Slope values, equilibrium solution, tangent line, particular solution with domain | [Differential equations and slope fields](lesson:apcalc-differential-equations), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 4 | Second derivative from a DE, Second Derivative Test, verifying a solution, over/under estimate | [Differential equations and slope fields](lesson:apcalc-differential-equations), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
