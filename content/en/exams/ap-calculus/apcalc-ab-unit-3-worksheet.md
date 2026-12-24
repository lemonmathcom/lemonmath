---
title: AP Calculus AB Unit 3 worksheet: composite, implicit and inverse functions
description: "AP Calculus AB Unit 3, composite, implicit and inverse functions: 20 multiple-choice questions marked instantly and 4 nine-point free-response questions."
minutes: 100
type: pack
---

Work through this sheet when you have finished the lessons of Unit 3. Allow 28 minutes for Part A, 12 minutes for Part B and 15 minutes for each free-response question. Decimal answers should be correct to 3 places after the decimal point. All questions are written by Lemonmath in AP style; they are not real AP questions.

**What it covers.** The chain rule, implicit differentiation (first and second derivatives), derivatives of inverse functions, derivatives of inverse trigonometric functions, higher-order derivatives, and composite functions given by tables.

## Part A: no calculator

:::quiz test
::mc TH
$\dfrac{d}{dx}\left[(3x^2-5)^4\right]=$
A. $4(3x^2-5)^3$
B. $12x(3x^2-5)^3$
C. $24x(3x^2-5)^3$
D. $4(6x)^3$
::key C
Chain rule: $4(3x^2-5)^3\cdot 6x=24x(3x^2-5)^3$. Choice A forgets the inner derivative $6x$.

::mc TH
If $y=e^{\sin(2x)}$, then $\dfrac{dy}{dx}=$
A. $2\cos(2x)\,e^{\sin(2x)}$
B. $\cos(2x)\,e^{\sin(2x)}$
C. $e^{\sin(2x)}$
D. $-2\cos(2x)\,e^{\sin(2x)}$
::key A
$\frac{dy}{dx}=e^{\sin(2x)}\cdot\cos(2x)\cdot 2$. Choice B drops the factor 2 from the innermost function $2x$.

::mc TH
If $f(x)=\ln(x^2+4)$, what is the value of $f'(2)$?
A. $\dfrac{1}{8}$
B. $\dfrac{1}{4}$
C. $2$
D. $\dfrac{1}{2}$
::key D
$f'(x)=\dfrac{2x}{x^2+4}$, so $f'(2)=\dfrac{4}{8}=\dfrac12$. Choice A forgets the inner derivative $2x$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 3 | 4 | 1 | 2 |
| $f'(x)$ | $-2$ | 5 | 6 | $-1$ |
| $g(x)$ | 2 | 3 | 4 | 1 |
| $g'(x)$ | 4 | $-3$ | 2 | 7 |

Let $h(x)=f(g(x))$, where $f$ and $g$ are the functions in the table above. What is the value of $h'(1)$?
A. $-8$
B. $20$
C. $5$
D. $-4$
::key B
$h'(1)=f'(g(1))\cdot g'(1)=f'(2)\cdot 4=5\cdot4=20$. Choice A uses $f'(1)g'(1)$ instead of evaluating $f'$ at $g(1)$.

::mc VD
The point $(1,2)$ lies on the curve $x^2y+y^3=10$. What is the slope of the line tangent to the curve at $(1,2)$?
A. $-\dfrac{4}{13}$
B. $-\dfrac{1}{3}$
C. $\dfrac{4}{13}$
D. $-4$
::key A
$2xy+x^2y'+3y^2y'=0$, so $y'=\dfrac{-2xy}{x^2+3y^2}=\dfrac{-4}{1+12}=-\dfrac{4}{13}$. Choice B treats $x^2y$ as if its derivative were only $2xy$ (missing the $x^2y'$ term).

::mc TH
$\dfrac{d}{dx}\left[\arctan(3x)\right]=$
A. $\dfrac{1}{1+9x^2}$
B. $\dfrac{3}{1+3x^2}$
C. $\dfrac{3}{1+9x^2}$
D. $\dfrac{3}{\sqrt{1-9x^2}}$
::key C
$\dfrac{d}{dx}\arctan u=\dfrac{u'}{1+u^2}$ with $u=3x$: $\dfrac{3}{1+9x^2}$. Choice D is the arcsine pattern.

::mc VD
If $f(x)=\arcsin(2x)$, what is the value of $f'\!\left(\tfrac14\right)$?
A. $\dfrac{2}{\sqrt3}$
B. $\dfrac{4}{\sqrt3}$
C. $\dfrac{8}{\sqrt{15}}$
D. $-\dfrac{4}{\sqrt3}$
::key B
$f'(x)=\dfrac{2}{\sqrt{1-4x^2}}$; $f'\!\left(\tfrac14\right)=\dfrac{2}{\sqrt{3/4}}=\dfrac{4}{\sqrt3}$. Choice A forgets the chain-rule factor 2.

::mc VD
If $f(x)=e^{-2x}$, then the fifth derivative $f^{(5)}(x)=$
A. $32e^{-2x}$
B. $16e^{-2x}$
C. $-10e^{-2x}$
D. $-32e^{-2x}$
::key D
Each derivative multiplies by $-2$: $f^{(5)}(x)=(-2)^5e^{-2x}=-32e^{-2x}$. Choice A misses that an odd number of factors $-2$ gives a negative sign.

::mc VD
Let $f(x)=x^3+2x+1$, and let $f^{-1}$ be the inverse function of $f$. What is the value of $\left(f^{-1}\right)'(4)$?
A. $\dfrac{1}{5}$
B. $5$
C. $\dfrac{1}{50}$
D. $50$
::key A
$f(1)=4$, so $f^{-1}(4)=1$; $f'(x)=3x^2+2$, $f'(1)=5$; $(f^{-1})'(4)=\dfrac{1}{f'(1)}=\dfrac15$. Choice C evaluates $f'$ at 4 instead of at $f^{-1}(4)$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 3 | 4 | 1 | 2 |
| $f'(x)$ | $-2$ | 5 | 6 | $-1$ |
| $g(x)$ | 2 | 3 | 4 | 1 |
| $g'(x)$ | 4 | $-3$ | 2 | 7 |

The function $g$ in the table above is one-to-one and has an inverse function $g^{-1}$. What is the value of $\left(g^{-1}\right)'(3)$?
A. $-3$
B. $\dfrac{1}{2}$
C. $-\dfrac{1}{3}$
D. $\dfrac{1}{4}$
::key C
$g(2)=3$, so $(g^{-1})'(3)=\dfrac{1}{g'(2)}=-\dfrac13$. Choice B uses $\dfrac{1}{g'(3)}$.

::mc VD
If $y=\sqrt{1+\tan x}$, what is the value of $\dfrac{dy}{dx}$ at $x=\dfrac{\pi}{4}$?
A. $\dfrac{\sqrt2}{4}$
B. $\sqrt2$
C. $1$
D. $\dfrac{\sqrt2}{2}$
::key D
$\dfrac{dy}{dx}=\dfrac{\sec^2x}{2\sqrt{1+\tan x}}=\dfrac{2}{2\sqrt2}=\dfrac{\sqrt2}{2}$. Choice A forgets the factor $\sec^2 x$ (it treats the inner derivative as 1).

::mc VDC
The point $(2,3)$ lies on the curve $y^2=x^3+1$. What is the value of $\dfrac{d^2y}{dx^2}$ at $(2,3)$?
A. $\dfrac{2}{3}$
B. $2$
C. $\dfrac{10}{3}$
D. $-\dfrac{2}{3}$
::key A
$y'=\dfrac{3x^2}{2y}=2$ at $(2,3)$. Quotient rule: $y''=\dfrac{6x\cdot2y-3x^2\cdot2y'}{4y^2}=\dfrac{72-48}{36}=\dfrac23$. Choice B is the value of $\dfrac{dy}{dx}$ at the point (it also results from differentiating $\dfrac{3x^2}{2y}$ as if $y$ were constant).

::mc VD
Let $f$ be a twice-differentiable function with $f'(4)=3$ and $f''(4)=-1$. If $h(x)=f(x^2)$, what is the value of $h''(2)$?
A. $-16$
B. $-10$
C. $2$
D. $-4$
::key B
$h'(x)=2xf'(x^2)$, $h''(x)=2f'(x^2)+4x^2f''(x^2)$, so $h''(2)=2(3)+16(-1)=-10$. Choice A drops the product-rule term $2f'(x^2)$.

::mc VDC
At which of the following points on the curve $x^2+xy+y^2=12$ is the line tangent to the curve horizontal?
A. $(2,\,2)$
B. $(-4,\,2)$
C. $(2\sqrt3,\,0)$
D. $(2,\,-4)$
::key D
$\dfrac{dy}{dx}=-\dfrac{2x+y}{x+2y}=0$ when $y=-2x$; then $x^2-2x^2+4x^2=12$, so $x=\pm2$, giving $(2,-4)$ and $(-2,4)$. Choice B, $(-4,2)$, has denominator $x+2y=0$: a vertical tangent. At $(2,2)$ the slope is $-1$; at $(2\sqrt3,0)$ it is $-2$.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
Let $f(x)=x^3+e^{x/2}$, and let $g$ be the inverse function of $f$. What is the value of $g'(6)$?
A. $0.008$
B. $0.119$
C. $8.418$
D. $1.563$
::key B
Solve $x^3+e^{x/2}=6$: $x=1.56263$. $f'(x)=3x^2+\tfrac12e^{x/2}$, $f'(1.56263)=8.41762$, so $g'(6)=\dfrac{1}{8.41762}=0.119$. Choice A uses $\dfrac{1}{f'(6)}$; choice C is $f'(1.563)$ itself.

::mc VD
The point $(2,b)$ lies on the curve $xe^{y}+y^3=9$. What is the value of $\dfrac{dy}{dx}$ at $(2,b)$?
A. $0.299$
B. $-3.348$
C. $-0.299$
D. $1.256$
::key C
Solve $2e^{b}+b^3=9$: $b=1.25565$. Implicitly, $e^y+xe^yy'+3y^2y'=0$, so $y'=\dfrac{-e^y}{xe^y+3y^2}=-0.299$. Choice B is the reciprocal; choice D is $b$.

::mc VD
Let $f(x)=e^{\sin x}$. For $0<x<\pi$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y=x-4$?
A. $1.159$
B. $1.571$
C. $1.982$
D. $2.501$
::key A
Need $f'(x)=\cos x\,e^{\sin x}=1$. Graphing on $0<x<\pi$ gives one solution, $x=1.159$. Choice B is where $f'(x)=0$; choice C solves $f'(x)=-1$; choice D is $f(1.159)$.

::mc VD
The derivative of a function $f$ is given by $f'(x)=\sqrt{1+x^3}\,\arctan x$. What is the value of $f''(1.2)$?
A. $1.447$
B. $0.942$
C. $1.146$
D. $1.823$
::key D
$f''(1.2)=\left.\dfrac{d}{dx}\left[\sqrt{1+x^3}\arctan x\right]\right|_{x=1.2}=1.823$ (calculator numerical derivative). Choice A is $f'(1.2)$; choice B forgets the chain-rule factor $3x^2$ in the derivative of $\sqrt{1+x^3}$; choice C keeps only the $\dfrac{3x^2}{2\sqrt{1+x^3}}\arctan x$ term of the product rule.

::mc VD
The radius of a circular algae bloom on a lake is $r(t)=1+2\arctan(0.5t)$ meters, where $t$ is measured in days. The area of the bloom is $A=\pi r^2$. At what rate, in square meters per day, is the area of the bloom increasing at time $t=3$?
A. $18.633$
B. $27.629$
C. $5.733$
D. $1.933$
::key C
$\dfrac{dA}{dt}=2\pi r\cdot r'(t)$ with $r'(t)=\dfrac{1}{1+0.25t^2}$; at $t=3$: $r=2.96559$, $r'=0.30769$, so $\dfrac{dA}{dt}=5.733$. Choice A is $2\pi r$ only (forgets $r'(t)$); choice B is the area itself; choice D is $2\pi r'(3)$ (forgets the factor $r$).

::mc VD
Let $f(x)=x^2e^{-x}$ and let $g(x)=f(f(x))$. What is the value of $g'(1)$?
A. $0.135$
B. $0.153$
C. $0.416$
D. $0.094$
::key B
$g'(1)=f'(f(1))\cdot f'(1)$, with $f'(x)=(2x-x^2)e^{-x}$, $f(1)=e^{-1}$, $f'(1)=e^{-1}$, $f'(e^{-1})=0.41561$, so $g'(1)=0.153$. Choice A is $[f'(1)]^2$ (evaluates $f'$ at 1 instead of at $f(1)$); choice C forgets the factor $f'(1)$; choice D is $f(f(1))$, the value of $g(1)$ rather than its derivative.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A weather balloon is released at time $t=0$. For $0\le t\le5$, the altitude of the balloon is $H(t)=6\ln(1+0.4t^2)$ kilometers, where $t$ is measured in hours. At an altitude of $h$ kilometers, the air pressure is $P(h)=101.3\,e^{-0.125h}$ kilopascals. The air pressure experienced by the balloon at time $t$ is $P(H(t))$.

(a) Find the rate at which the air pressure experienced by the balloon is changing at time $t=2$. Indicate units of measure. [2 points]

(b) Because $H'(t)=\dfrac{4.8t}{1+0.4t^2}>0$ for $0<t\le5$, the function $H$ has an inverse, and $H^{-1}(h)$ is the time at which the balloon reaches altitude $h$. Find $\left(H^{-1}\right)'(10)$. Using correct units, explain the meaning of this value in the context of the problem. [3 points]

(c) Find $H''(2)$. Is the rate at which the balloon is rising increasing or decreasing at time $t=2$? Give a reason for your answer. [2 points]

(d) Is the rate of change of the air pressure experienced by the balloon increasing or decreasing at time $t=2$? Justify your answer. [2 points]

::solution
(a) By the chain rule, $\dfrac{d}{dt}P(H(t))=P'(H(t))\cdot H'(t)$, where $P'(h)=-12.6625\,e^{-0.125h}$.
$H(2)=6\ln(2.6)=5.73307$ and $H'(2)=\dfrac{9.6}{2.6}=3.69231$.
$\dfrac{d}{dt}P(H(t))\Big|_{t=2}=P'(5.73307)\cdot3.69231=-22.834$ kilopascals per hour.

(b) Solve $H(t)=10$: $t=3.27662$. Then $H'(3.27662)=2.97059$, so
$\left(H^{-1}\right)'(10)=\dfrac{1}{H'\!\left(H^{-1}(10)\right)}=\dfrac{1}{H'(3.27662)}=0.337$ hour per kilometer.
When the balloon is at an altitude of 10 kilometers, the time at which the balloon reaches a given altitude is increasing at a rate of 0.337 hour per kilometer of altitude; that is, near 10 kilometers the balloon needs about 0.337 hour to rise each additional kilometer.

(c) $H''(t)=\dfrac{4.8(1-0.4t^2)}{(1+0.4t^2)^2}$, so $H''(2)=-\dfrac{72}{169}=-0.426$.
Since $H''(2)<0$, the rate at which the balloon is rising, $H'(t)$, is decreasing at time $t=2$.

(d) Let $R(t)=\dfrac{d}{dt}P(H(t))$. Then $R'(t)=P''(H(t))\,[H'(t)]^2+P'(H(t))\,H''(t)$, and $R'(2)=13.174$ (also obtainable as the numerical derivative of $R$ at $t=2$).
Since $R'(2)>0$, the rate of change of the air pressure experienced by the balloon is increasing at time $t=2$. (The pressure is still decreasing, but less rapidly.)

**Answer:** (a) $-22.834$ kPa/hr; (b) $0.337$ hr/km; (c) $H''(2)=-0.426$, rising rate decreasing; (d) $R'(2)=13.174>0$, increasing.

**Scoring notes**

- In (a), an answer of $-22.834$ without the chain-rule setup earns only the answer point if the work shows a calculator derivative of $P(H(t))$ at $t=2$.
- In (b), the reciprocal $H'(10)$ or $\dfrac{1}{H'(10)}$ earns no points after the first; the interpretation point requires both "hours per kilometer" and reference to altitude 10.
- In (c) and (d), a conclusion with no reason does not earn the second point. In (d), stating "the pressure is decreasing" is not an answer to the question asked.
:::

:::rubric
a | Chain-rule expression $P'(H(2))\cdot H'(2)$ (or equivalent)
a | Answer $-22.834$ with units kilopascals per hour (units are required for this point)
b | $H^{-1}(10)=3.277$ (solves $H(t)=10$)
b | $\left(H^{-1}\right)'(10)=\dfrac{1}{H'(3.277)}=0.337$
b | Interpretation with units (hours per kilometer), at altitude 10 km
c | $H''(2)=-0.426$
c | Decreasing, with reason $H''(2)<0$
d | Considers the derivative of $\frac{d}{dt}P(H(t))$ at $t=2$, value $13.174$
d | Increasing, with reason $R'(2)>0$
:::

:::exercise (9 points), no calculator
The functions $f$ and $g$ are differentiable for all real numbers, and $f$ is one-to-one. Selected values of $f$, $f'$, $g$ and $g'$ are given in the table.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 2 | 3 | 0 | 1 |
| $f'(x)$ | 4 | $-1$ | 5 | 2 |
| $g(x)$ | 1 | 3 | 2 | 0 |
| $g'(x)$ | $-2$ | 6 | 3 | $-4$ |

(a) Let $h(x)=f(g(x))$. Write an equation for the line tangent to the graph of $h$ at $x=1$. [2 points]

(b) Let $k(x)=e^{f(x)}\,g(x)$. Find $k'(2)$. [2 points]

(c) Find $\left(f^{-1}\right)'(0)$. [2 points]

(d) Let $p(x)=g\!\left(f^{-1}(x)\right)$. Find $p'(3)$. Show the work that leads to your answer. [3 points]

::solution
(a) $h(1)=f(g(1))=f(3)=1$.
$h'(1)=f'(g(1))\cdot g'(1)=f'(3)\cdot6=2\cdot6=12$.
Tangent line: $y=1+12(x-1)$.

(b) Product rule with chain rule: $k'(x)=e^{f(x)}f'(x)\,g(x)+e^{f(x)}g'(x)$.
$k'(2)=e^{0}(5)(2)+e^{0}(3)=10+3=13$.

(c) $f(2)=0$, so $f^{-1}(0)=2$ and $\left(f^{-1}\right)'(0)=\dfrac{1}{f'(2)}=\dfrac15$.

(d) $f(1)=3$, so $f^{-1}(3)=1$ and $\left(f^{-1}\right)'(3)=\dfrac{1}{f'(1)}=\dfrac{1}{-1}=-1$.
By the chain rule, $p'(3)=g'\!\left(f^{-1}(3)\right)\cdot\left(f^{-1}\right)'(3)=g'(1)\cdot(-1)=6\cdot(-1)=-6$.

**Answer:** (a) $y=1+12(x-1)$; (b) $13$; (c) $\frac15$; (d) $-6$.

**Scoring notes**

- Answers need not be simplified: $y-1=12(x-1)$ and $\frac{1}{5}$ written as $\frac{1}{f'(2)}$ with $f'(2)=5$ are fine.
- In (a), using $f'(1)\,g'(1)$ does not earn the first point; the tangent-line point can still be earned with the student's (incorrect) slope, provided the line uses $h(1)=1$.
- In (c), $\dfrac{1}{f'(0)}=\dfrac14$ earns no points.
:::

:::rubric
a | $h'(1)=f'(g(1))\,g'(1)=12$
a | Tangent line $y=1+12(x-1)$ (needs $h(1)=1$)
b | Correct form of $k'(x)$ (product rule including the chain-rule factor $f'(x)$)
b | $k'(2)=13$
c | Uses $f^{-1}(0)=2$
c | $\left(f^{-1}\right)'(0)=\dfrac15$
d | $f^{-1}(3)=1$
d | Chain rule $p'(3)=g'(f^{-1}(3))\cdot(f^{-1})'(3)$
d | $p'(3)=-6$
:::

:::exercise (9 points), no calculator
Consider the curve given by $y^2-xy+x^3=7$.

(a) Show that $\dfrac{dy}{dx}=\dfrac{y-3x^2}{2y-x}$. [2 points]

(b) The point $(1,-2)$ is on the curve. Write an equation for the line tangent to the curve at $(1,-2)$, and use it to approximate the $y$-coordinate of the point on the curve near $(1,-2)$ whose $x$-coordinate is $1.1$. [2 points]

(c) Find the coordinates of each point on the curve at which the line tangent to the curve is vertical. [2 points]

(d) The point $(1,3)$ is on the curve, and the line tangent to the curve at $(1,3)$ is horizontal. Find the value of $\dfrac{d^2y}{dx^2}$ at $(1,3)$. Does the curve have a relative maximum, a relative minimum, or neither at $(1,3)$? Justify your answer. [3 points]

::solution
(a) Differentiate implicitly: $2y\dfrac{dy}{dx}-\left(y+x\dfrac{dy}{dx}\right)+3x^2=0$.
Then $(2y-x)\dfrac{dy}{dx}=y-3x^2$, so $\dfrac{dy}{dx}=\dfrac{y-3x^2}{2y-x}$.

(b) At $(1,-2)$: $\dfrac{dy}{dx}=\dfrac{-2-3}{-4-1}=1$. Tangent line: $y=-2+1(x-1)$.
At $x=1.1$: $y\approx-2+0.1=-1.9$.

(c) A vertical tangent needs $2y-x=0$ (and $y-3x^2\ne0$). Substitute $y=\dfrac{x}{2}$ into the curve:
$\dfrac{x^2}{4}-\dfrac{x^2}{2}+x^3=7\ \Rightarrow\ 4x^3-x^2-28=0\ \Rightarrow\ (x-2)(4x^2+7x+14)=0$.
The quadratic factor has discriminant $49-224<0$, so $x=2$ is the only solution, giving $y=1$. At $(2,1)$, $y-3x^2=1-12=-11\ne0$, so the tangent line is vertical at $(2,1)$.

(d) Write $\dfrac{dy}{dx}=\dfrac{N}{D}$ with $N=y-3x^2$ and $D=2y-x$. Then
$\dfrac{d^2y}{dx^2}=\dfrac{\left(\frac{dy}{dx}-6x\right)(2y-x)-(y-3x^2)\left(2\frac{dy}{dx}-1\right)}{(2y-x)^2}$.
At $(1,3)$: $\dfrac{dy}{dx}=0$ and $y-3x^2=0$, so $\dfrac{d^2y}{dx^2}=\dfrac{(0-6)(5)-0}{25}=-\dfrac65$.
Since $\dfrac{dy}{dx}=0$ and $\dfrac{d^2y}{dx^2}<0$ at $(1,3)$, the curve has a relative maximum at $(1,3)$ (second derivative test).

**Answer:** (a) shown by implicit differentiation; (b) $y=-2+(x-1)$, approximation $-1.9$; (c) $(2,1)$; (d) $\frac{d^2y}{dx^2}=-\frac65$, relative maximum.

**Scoring notes**

- In (a), the result is given, so the second point needs the step that collects the $\dfrac{dy}{dx}$ terms; simply restating the result earns no point.
- In (c), stating $(2,1)$ with no work earns no points; the second point requires $x=2$ to be found and the other roots ruled out.
- In (d), the justification point requires both conditions; "concave down" alone without $\dfrac{dy}{dx}=0$ does not earn it. The justification point can be earned with an incorrect negative value from the second point.
:::

:::rubric
a | Implicit differentiation with the product rule on $xy$ (all terms correct)
a | Algebra that isolates $\dfrac{dy}{dx}$ and shows the given result
b | Tangent line $y=-2+(x-1)$
b | Approximation $-1.9$
c | Sets $2y-x=0$ and substitutes into the curve equation
c | $(2,1)$ only, with the check that no other real solution exists
d | Expression for $\dfrac{d^2y}{dx^2}$ (quotient rule applied to $\dfrac{dy}{dx}$)
d | Value $-\dfrac65$
d | Relative maximum, with justification $\dfrac{dy}{dx}=0$ and $\dfrac{d^2y}{dx^2}<0$ at $(1,3)$
:::

:::exercise (9 points), no calculator
Let $f(x)=x^5+2x^3+x-1$, and let $g$ be the inverse function of $f$.

(a) Explain why $f$ has an inverse function, and find $g(3)$. [2 points]

(b) Write an equation for the line tangent to the graph of $g$ at $x=3$. [2 points]

(c) Let $k(x)=\arctan\!\left(g(x)\right)$. Find $k'(3)$. [2 points]

(d) Find $g''(3)$. [3 points]

::solution
(a) $f'(x)=5x^4+6x^2+1\ge1>0$ for all $x$, so $f$ is strictly increasing on $(-\infty,\infty)$ and therefore one-to-one; it has an inverse function.
$f(1)=1+2+1-1=3$, so $g(3)=1$.

(b) $g'(3)=\dfrac{1}{f'(g(3))}=\dfrac{1}{f'(1)}=\dfrac{1}{12}$.
Tangent line: $y=1+\dfrac{1}{12}(x-3)$.

(c) $k'(x)=\dfrac{g'(x)}{1+[g(x)]^2}$, so $k'(3)=\dfrac{1/12}{1+1^2}=\dfrac{1}{24}$.

(d) Since $g'(x)=\dfrac{1}{f'(g(x))}=\left[f'(g(x))\right]^{-1}$, the chain rule gives
$g''(x)=-\left[f'(g(x))\right]^{-2}\cdot f''(g(x))\cdot g'(x)$.
$f''(x)=20x^3+12x$, so $f''(1)=32$. Then
$g''(3)=-\dfrac{1}{12^2}\cdot32\cdot\dfrac{1}{12}=-\dfrac{32}{1728}=-\dfrac{1}{54}$.

**Answer:** (a) $f'>0$, $g(3)=1$; (b) $y=1+\frac{1}{12}(x-3)$; (c) $\frac{1}{24}$; (d) $-\frac{1}{54}$.

**Scoring notes**

- In (a), "$f$ passes the horizontal line test" with no reason earns no point; the reason must be the sign of $f'$.
- In (b), $g'(3)=\dfrac{1}{f'(3)}$ earns no points; the tangent line point can still be earned with the student's slope and $g(3)=1$.
- In (d), an answer of $-\dfrac{32}{144}$ (missing the factor $g'(3)$) earns only the second point.
:::

:::rubric
a | $f'(x)>0$ for all $x$, so $f$ is increasing (one-to-one)
a | $g(3)=1$
b | $g'(3)=\dfrac{1}{f'(1)}=\dfrac{1}{12}$
b | Tangent line $y=1+\dfrac{1}{12}(x-3)$
c | $k'(x)=\dfrac{g'(x)}{1+[g(x)]^2}$
c | $k'(3)=\dfrac{1}{24}$
d | Differentiates $g'(x)=\dfrac{1}{f'(g(x))}$ with the chain rule (factor $f''(g(x))\,g'(x)$)
d | $f''(1)=32$ and correct substitution
d | $g''(3)=-\dfrac{1}{54}$
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Chain rule with a power | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 2 | Chain rule with $e^u$ and a trig inner function | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 3 | Chain rule with $\ln u$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 4 | Composite derivative from a table | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 5 | Implicit differentiation, slope at a point | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 6 | Derivative of arctangent | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 7 | Derivative of arcsine at a point | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 8 | Higher-order derivatives | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 9 | Derivative of an inverse function (formula) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 10 | Derivative of an inverse function (table) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 11 | Chain rule with a root and $\tan x$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 12 | Second derivative by implicit differentiation | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 13 | Second derivative of a composite $f(x^2)$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 14 | Horizontal and vertical tangents of an implicit curve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 15 | Inverse derivative with a calculator solve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 16 | Implicit slope at a point found with a calculator | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 17 | Chain rule, solving $f'(x)=k$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 18 | Second derivative from $f'$ (numerical derivative) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 19 | Chain rule in context ($A=\pi r^2$) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 20 | Derivative of $f(f(x))$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| FRQ 1 | Composite rate in context, inverse derivative with units, higher-order derivatives | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 2 | Composite, product and inverse derivatives from a table | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| FRQ 3 | Implicit curve: tangent line, vertical tangents, second derivative test | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 4 | Inverse function: existence, tangent line, inverse trig, second derivative | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
