---
title: AP Calculus AB Unit 3 extra practice: composite, implicit and inverse functions
description: "More AP Calculus AB Unit 3 practice: 40 multiple-choice and 4 free-response questions that mirror the unit worksheet."
minutes: 140
type: pack
---

Every two multiple-choice questions here follow the type of one question on the [Unit 3 worksheet](lesson:apcalc-ab-unit-3-worksheet). If a type went wrong there, find its pair here and try again. All questions are written by Lemonmath in AP style; they are not real AP questions.

## Part A: no calculator

:::quiz test
::mc TH
$\dfrac{d}{dx}\left[(2x^3+1)^5\right]=$
A. $5(2x^3+1)^4$
B. $30x^2(2x^3+1)^4$
C. $6x^2(2x^3+1)^4$
D. $5(6x^2)^4$
::key B
$5(2x^3+1)^4\cdot 6x^2=30x^2(2x^3+1)^4$. Choice A forgets the inner derivative; choice C drops the outer factor 5.

::mc TH
$\dfrac{d}{dx}\left[\dfrac{1}{(4-x^2)^3}\right]=$
A. $-\dfrac{3}{(4-x^2)^4}$
B. $-\dfrac{6x}{(4-x^2)^4}$
C. $\dfrac{6x}{(4-x^2)^4}$
D. $-\dfrac{3}{(-2x)^4}$
::key C
$\dfrac{d}{dx}(4-x^2)^{-3}=-3(4-x^2)^{-4}\cdot(-2x)=\dfrac{6x}{(4-x^2)^4}$. Choice B loses the sign of the inner derivative $-2x$; choice A forgets it entirely.

::mc TH
If $y=e^{\cos(3x)}$, then $\dfrac{dy}{dx}=$
A. $-3\sin(3x)\,e^{\cos(3x)}$
B. $3\sin(3x)\,e^{\cos(3x)}$
C. $-\sin(3x)\,e^{\cos(3x)}$
D. $e^{-3\sin(3x)}$
::key A
$\dfrac{dy}{dx}=e^{\cos(3x)}\cdot(-\sin(3x))\cdot3$. Choice B forgets that the derivative of cosine is negative; choice C drops the factor 3.

::mc TH
If $y=\sin\!\left(e^{2x}\right)$, then $\dfrac{dy}{dx}=$
A. $\cos\!\left(e^{2x}\right)$
B. $e^{2x}\cos\!\left(e^{2x}\right)$
C. $-2e^{2x}\cos\!\left(e^{2x}\right)$
D. $2e^{2x}\cos\!\left(e^{2x}\right)$
::key D
$\dfrac{dy}{dx}=\cos\!\left(e^{2x}\right)\cdot e^{2x}\cdot 2$. Choice B drops the factor 2 from $\dfrac{d}{dx}e^{2x}$; choice A forgets the inner derivative.

::mc TH
If $f(x)=\ln(x^3+7)$, what is the value of $f'(1)$?
A. $\dfrac{1}{8}$
B. $3$
C. $\dfrac{3}{8}$
D. $\dfrac{3}{7}$
::key C
$f'(x)=\dfrac{3x^2}{x^3+7}$, so $f'(1)=\dfrac38$. Choice A forgets the inner derivative $3x^2$.

::mc TH
If $g(x)=\ln\!\left(1+e^{2x}\right)$, what is the value of $g'(0)$?
A. $1$
B. $\dfrac{1}{2}$
C. $2$
D. $\ln 2$
::key A
$g'(x)=\dfrac{2e^{2x}}{1+e^{2x}}$, so $g'(0)=\dfrac{2}{2}=1$. Choice B forgets the factor 2 in $\dfrac{d}{dx}e^{2x}$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 2 | 4 | 1 | 3 |
| $f'(x)$ | 3 | $-1$ | 4 | 6 |
| $g(x)$ | 3 | 1 | 4 | 2 |
| $g'(x)$ | $-2$ | 5 | 3 | $-4$ |

Let $h(x)=f(g(x))$, where $f$ and $g$ are the functions in the table above. What is the value of $h'(2)$?
A. $-5$
B. $3$
C. $4$
D. $15$
::key D
$h'(2)=f'(g(2))\cdot g'(2)=f'(1)\cdot5=3\cdot5=15$. Choice A is $f'(2)g'(2)$; choice B forgets the factor $g'(2)$; choice C is the derivative of $g(f(x))$ at $x=2$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 2 | 4 | 1 | 3 |
| $f'(x)$ | 3 | $-1$ | 4 | 6 |
| $g(x)$ | 3 | 1 | 4 | 2 |
| $g'(x)$ | $-2$ | 5 | 3 | $-4$ |

Let $k(x)=g(f(x))$, where $f$ and $g$ are the functions in the table above. What is the value of $k'(3)$?
A. $12$
B. $-8$
C. $18$
D. $-2$
::key B
$k'(3)=g'(f(3))\cdot f'(3)=g'(1)\cdot4=-2\cdot4=-8$. Choice A is $g'(3)f'(3)$; choice C reverses the composition, $f'(g(3))g'(3)=f'(4)\cdot3$.

::mc VD
The point $(1,3)$ lies on the curve $xy^2+x^3=10$. What is the slope of the line tangent to the curve at $(1,3)$?
A. $-\dfrac{1}{2}$
B. $2$
C. $-12$
D. $-2$
::key D
$y^2+2xyy'+3x^2=0$, so $y'=-\dfrac{y^2+3x^2}{2xy}=-\dfrac{9+3}{6}=-2$. Choice A forgets the $y^2$ term from the product rule on $xy^2$.

::mc VD
The point $(1,2)$ lies on the curve $x^2y+xy^2=6$. What is the slope of the line tangent to the curve at $(1,2)$?
A. $-2$
B. $-\dfrac{8}{5}$
C. $\dfrac{8}{5}$
D. $-\dfrac{5}{8}$
::key B
$2xy+x^2y'+y^2+2xyy'=0$, so $y'=-\dfrac{2xy+y^2}{x^2+2xy}=-\dfrac{8}{5}$. Choice A misses the $x^2y'$ term; choice D is the reciprocal.

::mc TH
$\dfrac{d}{dx}\left[\arctan\!\left(x^2\right)\right]=$
A. $\dfrac{2x}{1+x^4}$
B. $\dfrac{1}{1+x^4}$
C. $\dfrac{2x}{1+x^2}$
D. $\dfrac{2x}{\sqrt{1-x^4}}$
::key A
$\dfrac{d}{dx}\arctan u=\dfrac{u'}{1+u^2}$ with $u=x^2$: $\dfrac{2x}{1+x^4}$. Choice C uses $1+x^2$ instead of $1+(x^2)^2$; choice D is the arcsine pattern.

::mc TH
For $x>0$, $\dfrac{d}{dx}\left[\arctan\!\left(\sqrt{x}\right)\right]=$
A. $\dfrac{1}{1+x}$
B. $\dfrac{1}{2\sqrt{x}\,\left(1+\sqrt{x}\right)}$
C. $\dfrac{1}{2\sqrt{x}\,(1+x)}$
D. $\dfrac{1}{2\sqrt{x}\,\sqrt{1-x}}$
::key C
$\dfrac{1}{1+(\sqrt x)^2}\cdot\dfrac{1}{2\sqrt x}=\dfrac{1}{2\sqrt x\,(1+x)}$. Choice B forgets to square $\sqrt x$ in the denominator; choice A forgets the inner derivative.

::mc VD
If $f(x)=\arcsin(3x)$, what is the value of $f'\!\left(\tfrac16\right)$?
A. $2\sqrt3$
B. $\dfrac{2}{\sqrt3}$
C. $\dfrac{18}{\sqrt{35}}$
D. $-2\sqrt3$
::key A
$f'(x)=\dfrac{3}{\sqrt{1-9x^2}}$, so $f'\!\left(\tfrac16\right)=\dfrac{3}{\sqrt{3/4}}=\dfrac{6}{\sqrt3}=2\sqrt3$. Choice B forgets the chain-rule factor 3; choice C uses $\sqrt{1-x^2}$ instead of $\sqrt{1-(3x)^2}$.

::mc VD
If $f(x)=\arccos\!\left(\dfrac{x}{2}\right)$, what is the value of $f'(1)$?
A. $\dfrac{1}{\sqrt3}$
B. $-\dfrac{2}{\sqrt3}$
C. $-\dfrac{1}{2\sqrt3}$
D. $-\dfrac{1}{\sqrt3}$
::key D
$f'(x)=-\dfrac{1/2}{\sqrt{1-x^2/4}}$, so $f'(1)=-\dfrac{1/2}{\sqrt3/2}=-\dfrac{1}{\sqrt3}$. Choice A forgets the negative sign of the arccosine derivative; choice B forgets the factor $\tfrac12$.

::mc VD
If $f(x)=\cos(3x)$, then the third derivative $f'''(x)=$
A. $-27\sin(3x)$
B. $27\cos(3x)$
C. $27\sin(3x)$
D. $9\sin(3x)$
::key C
$f'=-3\sin(3x)$, $f''=-9\cos(3x)$, $f'''=27\sin(3x)$. Choice A has a sign slip at the last step; choice D is missing one factor of 3.

::mc VD
If $f(x)=\ln x$ for $x>0$, then the fourth derivative $f^{(4)}(x)=$
A. $\dfrac{6}{x^4}$
B. $-\dfrac{6}{x^4}$
C. $-\dfrac{24}{x^5}$
D. $\dfrac{2}{x^3}$
::key B
$f'=x^{-1}$, $f''=-x^{-2}$, $f'''=2x^{-3}$, $f^{(4)}=-6x^{-4}$. Choice D is $f'''$; choice C is $f^{(5)}$.

::mc VD
Let $f(x)=x^3+3x-2$, and let $f^{-1}$ be the inverse function of $f$. What is the value of $\left(f^{-1}\right)'(2)$?
A. $\dfrac{1}{15}$
B. $6$
C. $\dfrac{1}{6}$
D. $15$
::key C
$f(1)=2$, so $f^{-1}(2)=1$; $f'(x)=3x^2+3$, $f'(1)=6$; $\left(f^{-1}\right)'(2)=\dfrac16$. Choice A evaluates $f'$ at 2 instead of at $f^{-1}(2)$.

::mc VD
Let $f(x)=e^{x}+2x$, and let $f^{-1}$ be the inverse function of $f$. What is the value of $\left(f^{-1}\right)'(1)$?
A. $\dfrac{1}{3}$
B. $3$
C. $\dfrac{1}{e+2}$
D. $e+2$
::key A
$f(0)=1$, so $f^{-1}(1)=0$; $f'(x)=e^x+2$, $f'(0)=3$; $\left(f^{-1}\right)'(1)=\dfrac13$. Choice C is $\dfrac{1}{f'(1)}$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 2 | 4 | 1 | 3 |
| $f'(x)$ | 3 | $-1$ | 4 | 6 |
| $g(x)$ | 3 | 1 | 4 | 2 |
| $g'(x)$ | $-2$ | 5 | 3 | $-4$ |

The function $f$ in the table above is one-to-one and has an inverse function $f^{-1}$. What is the value of $\left(f^{-1}\right)'(1)$?
A. $\dfrac{1}{3}$
B. $\dfrac{1}{4}$
C. $4$
D. $\dfrac{1}{2}$
::key B
$f(3)=1$, so $\left(f^{-1}\right)'(1)=\dfrac{1}{f'(3)}=\dfrac14$. Choice A uses $\dfrac{1}{f'(1)}$; choice C is $f'(3)$ itself; choice D is $\dfrac{1}{f(1)}$.

::mc VD
The functions $f$ and $g$ are differentiable for all real numbers.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 2 | 4 | 1 | 3 |
| $f'(x)$ | 3 | $-1$ | 4 | 6 |
| $g(x)$ | 3 | 1 | 4 | 2 |
| $g'(x)$ | $-2$ | 5 | 3 | $-4$ |

The function $g$ in the table above is one-to-one and has an inverse function $g^{-1}$. What is the value of $\left(g^{-1}\right)'(2)$?
A. $\dfrac{1}{5}$
B. $-4$
C. $\dfrac{1}{4}$
D. $-\dfrac{1}{4}$
::key D
$g(4)=2$, so $\left(g^{-1}\right)'(2)=\dfrac{1}{g'(4)}=-\dfrac14$. Choice A uses $\dfrac{1}{g'(2)}$; choice B is $g'(4)$ itself.

::mc VD
If $y=\sqrt{4+3\sin x}$, what is the value of $\dfrac{dy}{dx}$ at $x=0$?
A. $\dfrac{1}{4}$
B. $\dfrac{3}{4}$
C. $\dfrac{3}{2}$
D. $-\dfrac{3}{4}$
::key B
$\dfrac{dy}{dx}=\dfrac{3\cos x}{2\sqrt{4+3\sin x}}=\dfrac{3}{2\cdot2}=\dfrac34$. Choice A forgets the inner derivative $3\cos x$; choice C forgets to divide by $\sqrt{4}$.

::mc VD
If $y=\sqrt{5-4\cos x}$, what is the value of $\dfrac{dy}{dx}$ at $x=\dfrac{\pi}{3}$?
A. $\dfrac{1}{2\sqrt3}$
B. $-1$
C. $2$
D. $1$
::key D
$\dfrac{dy}{dx}=\dfrac{4\sin x}{2\sqrt{5-4\cos x}}=\dfrac{4(\sqrt3/2)}{2\sqrt3}=1$. Choice A forgets the inner derivative; choice B takes the derivative of $-4\cos x$ as $-4\sin x$.

::mc VDC
The point $(2,3)$ lies on the curve $y^2=x^2+5$. What is the value of $\dfrac{d^2y}{dx^2}$ at $(2,3)$?
A. $\dfrac{5}{27}$
B. $\dfrac{1}{3}$
C. $\dfrac{2}{3}$
D. $-\dfrac{5}{27}$
::key A
$y'=\dfrac{x}{y}=\dfrac23$; $y''=\dfrac{y-xy'}{y^2}=\dfrac{3-\frac43}{9}=\dfrac{5}{27}$. Choice B treats $y$ as a constant ($\frac1y$); choice C is $\dfrac{dy}{dx}$.

::mc VDC
The point $(2,1)$ lies on the curve $x^3+y^3=9$. What is the value of $\dfrac{d^2y}{dx^2}$ at $(2,1)$?
A. $-4$
B. $28$
C. $-36$
D. $36$
::key C
$y'=-\dfrac{x^2}{y^2}=-4$; $y''=-\dfrac{2xy^2-2x^2yy'}{y^4}=-(4+32)=-36$. Choice A is $y'$ (and also what you get by treating $y$ as constant); choice B has a sign slip in the $y'$ term.

::mc VD
Let $f$ be a twice-differentiable function with $f'(1)=4$ and $f''(1)=-2$. If $h(x)=f(x^3)$, what is the value of $h''(1)$?
A. $-18$
B. $18$
C. $24$
D. $6$
::key D
$h'(x)=3x^2f'(x^3)$, $h''(x)=6xf'(x^3)+9x^4f''(x^3)$, so $h''(1)=24-18=6$. Choice A drops the product-rule term $6xf'(x^3)$; choice B forgets the chain-rule factor $3x^2$ in the second term.

::mc VD
Let $f$ be a twice-differentiable function with $f(2)=0$, $f'(2)=3$ and $f''(2)=-4$. If $h(x)=e^{f(x)}$, what is the value of $h''(2)$?
A. $9$
B. $-4$
C. $5$
D. $13$
::key C
$h'=e^{f}f'$, $h''=e^{f}\left[(f')^2+f''\right]$, so $h''(2)=e^0(9-4)=5$. Choice A drops $f''$; choice B drops $(f')^2$.

::mc VDC
At which of the following points on the curve $x^2-xy+y^2=3$ is the line tangent to the curve horizontal?
A. $(2,\,1)$
B. $(1,\,2)$
C. $(1,\,-1)$
D. $(\sqrt3,\,0)$
::key B
$\dfrac{dy}{dx}=\dfrac{y-2x}{2y-x}=0$ when $y=2x$; then $3x^2=3$, giving $(1,2)$ and $(-1,-2)$. Choice A, $(2,1)$, has denominator $2y-x=0$: a vertical tangent. At $(1,-1)$ the slope is $1$; at $(\sqrt3,0)$ it is $2$.

::mc VDC
At which of the following points on the curve $x^2+2xy+3y^2=6$ is the line tangent to the curve vertical?
A. $(3,\,-1)$
B. $(\sqrt3,\,-\sqrt3)$
C. $(0,\,\sqrt2)$
D. $(\sqrt6,\,0)$
::key A
$\dfrac{dy}{dx}=-\dfrac{x+y}{x+3y}$; vertical when $x=-3y$ (with $x+y\ne0$): $6y^2=6$, giving $(3,-1)$ and $(-3,1)$. Choice B has numerator $x+y=0$: a horizontal tangent. At $(0,\sqrt2)$ the slope is $-\tfrac13$; at $(\sqrt6,0)$ it is $-1$.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
Let $f(x)=2x^3+\ln(x+1)$ for $x>-1$, and let $g$ be the inverse function of $f$. What is the value of $g'(5)$?
A. $0.098$
B. $0.007$
C. $10.242$
D. $1.278$
::key A
Solve $2x^3+\ln(x+1)=5$: $x=1.27820$. $f'(x)=6x^2+\dfrac{1}{x+1}$, $f'(1.27820)=10.24169$, so $g'(5)=0.098$. Choice B is $\dfrac{1}{f'(5)}$; choice C is $f'(1.278)$; choice D is $g(5)$.

::mc VD
Let $f(x)=x^3+4x+\cos x$, and let $g$ be the inverse function of $f$. What is the value of $g'(7)$?
A. $1.215$
B. $0.134$
C. $7.489$
D. $0.007$
::key B
Solve $x^3+4x+\cos x=7$: $x=1.21474$. $f'(x)=3x^2+4-\sin x$, $f'(1.21474)=7.48950$, so $g'(7)=0.134$. Choice D is $\dfrac{1}{f'(7)}$; choice A is $g(7)$.

::mc VD
The point $(1,b)$ lies on the curve $e^{xy}+y=5$. What is the value of $\dfrac{dy}{dx}$ at $(1,b)$?
A. $-0.973$
B. $1.307$
C. $1.028$
D. $-1.028$
::key D
Solve $e^{b}+b=5$: $b=1.30656$. Implicitly, $e^{xy}(y+xy')+y'=0$, so $y'=\dfrac{-ye^{xy}}{xe^{xy}+1}=-1.028$. Choice A is the reciprocal; choice B is $b$.

::mc VD
The point $(1,b)$ lies on the curve $y^5+2y=x^2+\cos x$. What is the value of $\dfrac{dy}{dx}$ at $(1,b)$?
A. $2.712$
B. $0.904$
C. $0.369$
D. $0.691$
::key C
Solve $b^5+2b=1+\cos1$: $b=0.69124$. Implicitly, $(5y^4+2)y'=2x-\sin x$, so $y'=\dfrac{2-\sin1}{5b^4+2}=0.369$. Choice A is the reciprocal; choice B uses $2x+\sin x$; choice D is $b$.

::mc VD
Let $f(x)=\sin\!\left(x^2\right)$. For $0<x<1$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y=x+2$?
A. $1.032$
B. $1.253$
C. $0.519$
D. $0.266$
::key C
Need $f'(x)=2x\cos\!\left(x^2\right)=1$. On $0<x<1$ the only solution is $x=0.519$. Choice A is a second solution, outside the interval; choice B is where $f'(x)=0$; choice D is $f(0.519)$.

::mc VD
Let $f(x)=\sqrt{1+x^3}$. For $x>0$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y=x+7$?
A. $0.607$
B. $1.368$
C. $-0.724$
D. $0.955$
::key D
Need $f'(x)=\dfrac{3x^2}{2\sqrt{1+x^3}}=1$. For $x>0$ the only solution is $x=0.955$. Choice A solves $\dfrac{3x^2}{\sqrt{1+x^3}}=1$ (forgets the $\tfrac12$); choice B is $f(0.955)$; choice C is the solution with $x<0$.

::mc VD
The derivative of a function $f$ is given by $f'(x)=e^{-x^2}\ln(2+x)$. What is the value of $f''(0.7)$?
A. $-0.625$
B. $0.608$
C. $-0.382$
D. $0.625$
::key A
$f''(0.7)=\left.\dfrac{d}{dx}\left[e^{-x^2}\ln(2+x)\right]\right|_{x=0.7}=-0.625$ (calculator numerical derivative). Choice B is $f'(0.7)$; choice C forgets the chain-rule factor $-2x$ in the derivative of $e^{-x^2}$.

::mc VD
The derivative of a function $f$ is given by $f'(x)=\sin\!\left(x^2\right)\sqrt{x+1}$. What is the value of $f''(1.3)$?
A. $1.506$
B. $-0.142$
C. $0.147$
D. $-0.469$
::key B
$f''(1.3)=\left.\dfrac{d}{dx}\left[\sin(x^2)\sqrt{x+1}\right]\right|_{x=1.3}=-0.142$. Choice A is $f'(1.3)$; choice C forgets the chain-rule factor $2x$ in the derivative of $\sin(x^2)$; choice D keeps only the $2x\cos(x^2)\sqrt{x+1}$ term of the product rule.

::mc VD
A spherical water droplet forms on a cold window. Its radius is $r(t)=3-2e^{-0.4t}$ millimeters, where $t$ is measured in minutes. The volume of the droplet is $V=\tfrac43\pi r^3$. At what rate, in cubic millimeters per minute, is the volume of the droplet increasing at time $t=2$?
A. $55.489$
B. $38.867$
C. $4.517$
D. $19.946$
::key D
$\dfrac{dV}{dt}=4\pi r^2\cdot r'(t)$ with $r'(t)=0.8e^{-0.4t}$; at $t=2$: $r=2.10134$, $r'=0.35946$, so $\dfrac{dV}{dt}=19.946$. Choice A is $4\pi r^2$ only (forgets $r'(t)$); choice B is the volume itself; choice C is $4\pi r'(2)$.

::mc VD
In a laboratory incubator, the number of bacteria in a culture is modeled by $N(T)=200e^{0.05T}$, where $T$ is the temperature in degrees Celsius. The temperature of the incubator is $T(t)=20+8\sin\!\left(\dfrac{\pi t}{12}\right)$, where $t$ is measured in hours. At what rate, in bacteria per hour, is the number of bacteria changing at time $t=5$?
A. $21.684$
B. $40.003$
C. $800.061$
D. $0.542$
::key A
$\dfrac{dN}{dt}=N'(T(t))\cdot T'(t)=10e^{0.05T}\cdot\dfrac{2\pi}{3}\cos\!\left(\dfrac{\pi t}{12}\right)$; at $t=5$: $T=27.72741$, $N'(T)=40.00304$, $T'(5)=0.54207$, so $\dfrac{dN}{dt}=21.684$. Choice B forgets $T'(t)$; choice C is $N$ itself; choice D is $T'(5)$.

::mc VD
Let $f(x)=\ln\!\left(1+x^2\right)+1$ and let $g(x)=f(f(x))$. What is the value of $g'(2)$?
A. $0.640$
B. $3.055$
C. $0.535$
D. $0.668$
::key C
$g'(2)=f'(f(2))\cdot f'(2)$ with $f'(x)=\dfrac{2x}{1+x^2}$, $f(2)=1+\ln5=2.60944$, $f'(2)=0.8$, $f'(2.60944)=0.66830$, so $g'(2)=0.535$. Choice A is $[f'(2)]^2$; choice D forgets the factor $f'(2)$; choice B is $g(2)$.

::mc VD
Let $f(x)=e^{x/2}-x$ and let $g(x)=f(f(x))$. What is the value of $g'(3)$?
A. $1.540$
B. $0.061$
C. $0.049$
D. $0.616$
::key B
$g'(3)=f'(f(3))\cdot f'(3)$ with $f'(x)=\tfrac12e^{x/2}-1$, $f(3)=1.48169$, $f'(3)=1.24084$, $f'(1.48169)=0.04885$, so $g'(3)=0.04885\cdot1.24084=0.061$. Choice A is $[f'(3)]^2$; choice C forgets the factor $f'(3)$; choice D is $g(3)$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A kettle of water is heated starting at time $t=0$. For $0\le t\le10$, the temperature of the water is $T(t)=20+60\arctan(0.4t)$ degrees Celsius, where $t$ is measured in minutes. When the water temperature is $T$ degrees Celsius, the greatest amount of oxygen that can be dissolved in the water is modeled by $S(T)=14.6\,e^{-0.02T}$ milligrams per liter. The oxygen capacity of the water at time $t$ is $S(T(t))$.

(a) Find the rate at which the oxygen capacity of the water is changing at time $t=3$. Indicate units of measure. [2 points]

(b) Because $T'(t)=\dfrac{24}{1+0.16t^2}>0$ for $0\le t\le10$, the function $T$ has an inverse, and $T^{-1}(c)$ is the time at which the water reaches temperature $c$. Find $\left(T^{-1}\right)'(60)$. Using correct units, explain the meaning of this value in the context of the problem. [3 points]

(c) Find $T''(3)$. Is the rate at which the temperature of the water is rising increasing or decreasing at time $t=3$? Give a reason for your answer. [2 points]

(d) Is the rate of change of the oxygen capacity of the water increasing or decreasing at time $t=3$? Justify your answer. [2 points]

::solution
(a) By the chain rule, $\dfrac{d}{dt}S(T(t))=S'(T(t))\cdot T'(t)$, where $S'(T)=-0.292\,e^{-0.02T}$.
$T(3)=20+60\arctan(1.2)=72.56348$ and $T'(3)=\dfrac{24}{2.44}=9.83607$.
$\dfrac{d}{dt}S(T(t))\Big|_{t=3}=S'(72.56348)\cdot9.83607=-0.673$ milligrams per liter per minute.

(b) Solve $T(t)=60$: $\arctan(0.4t)=\tfrac23$, so $t=2.5\tan\!\left(\tfrac23\right)=1.96711$. Then $T'(1.96711)=14.82285$, so
$\left(T^{-1}\right)'(60)=\dfrac{1}{T'\!\left(T^{-1}(60)\right)}=\dfrac{1}{T'(1.96711)}=0.067$ minute per degree Celsius.
When the water temperature is 60 degrees Celsius, the time at which the water reaches a given temperature is increasing at a rate of 0.067 minute per degree Celsius; that is, near 60 degrees the water needs about 0.067 minute to warm by each additional degree.

(c) $T''(t)=-\dfrac{7.68t}{(1+0.16t^2)^2}$, so $T''(3)=-\dfrac{14400}{3721}=-3.870$.
Since $T''(3)<0$, the rate at which the temperature is rising, $T'(t)$, is decreasing at time $t=3$.

(d) Let $R(t)=\dfrac{d}{dt}S(T(t))$. Then $R'(t)=S''(T(t))\,[T'(t)]^2+S'(T(t))\,T''(t)$, and $R'(3)=0.397$ (also obtainable as the numerical derivative of $R$ at $t=3$).
Since $R'(3)>0$, the rate of change of the oxygen capacity is increasing at time $t=3$. (The capacity is still decreasing, but less rapidly.)

**Answer:** (a) $-0.673$ mg/L per minute; (b) $0.067$ minute per degree Celsius; (c) $T''(3)=-3.870$, rate of heating decreasing; (d) $R'(3)=0.397>0$, increasing.

**Scoring notes**

- In (a), an answer of $-0.673$ without the chain-rule setup earns only the answer point if the work shows a calculator derivative of $S(T(t))$ at $t=3$.
- In (b), $\dfrac{1}{T'(60)}$ (60 is not in the domain of $T$) earns no points after the first; the interpretation point requires both "minutes per degree" and reference to a temperature of 60 degrees.
- In (c) and (d), a conclusion with no reason does not earn the second point. In (d), stating "the oxygen capacity is decreasing" is not an answer to the question asked.
:::

:::rubric
a | Chain-rule expression $S'(T(3))\cdot T'(3)$ (or equivalent)
a | Answer $-0.673$ with units milligrams per liter per minute (units are required for this point)
b | $T^{-1}(60)=1.967$ (solves $T(t)=60$)
b | $\left(T^{-1}\right)'(60)=\dfrac{1}{T'(1.967)}=0.067$
b | Interpretation with units (minutes per degree Celsius), at temperature 60 degrees
c | $T''(3)=-3.870$
c | Decreasing, with reason $T''(3)<0$
d | Considers the derivative of $\frac{d}{dt}S(T(t))$ at $t=3$, value $0.397$
d | Increasing, with reason $R'(3)>0$
:::

:::exercise (9 points), no calculator
The functions $f$ and $g$ are differentiable for all real numbers, and $f$ is one-to-one. Selected values of $f$, $f'$, $g$ and $g'$ are given in the table.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 3 | 0 | 1 | 2 |
| $f'(x)$ | $-2$ | 3 | 4 | $-5$ |
| $g(x)$ | 2 | 3 | 1 | 2 |
| $g'(x)$ | 5 | $-1$ | 2 | $-3$ |

(a) Let $h(x)=g(f(x))$. Write an equation for the line tangent to the graph of $h$ at $x=2$. [2 points]

(b) Let $k(x)=f(x)\,[g(x)]^2$. Find $k'(3)$. [2 points]

(c) Find $\left(f^{-1}\right)'(1)$. [2 points]

(d) Let $p(x)=f^{-1}\!\left(g(x)\right)$. Find $p'(1)$. Show the work that leads to your answer. [3 points]

::solution
(a) $h(2)=g(f(2))=g(1)=3$.
$h'(2)=g'(f(2))\cdot f'(2)=g'(1)\cdot4=(-1)(4)=-4$.
Tangent line: $y=3-4(x-2)$.

(b) Product rule with chain rule: $k'(x)=f'(x)\,[g(x)]^2+f(x)\cdot2g(x)\,g'(x)$.
$k'(3)=(-5)(2)^2+(2)(2)(2)(-3)=-20-24=-44$.

(c) $f(2)=1$, so $f^{-1}(1)=2$ and $\left(f^{-1}\right)'(1)=\dfrac{1}{f'(2)}=\dfrac14$.

(d) By the chain rule, $p'(1)=\left(f^{-1}\right)'\!\left(g(1)\right)\cdot g'(1)=\left(f^{-1}\right)'(3)\cdot(-1)$.
$f(0)=3$, so $f^{-1}(3)=0$ and $\left(f^{-1}\right)'(3)=\dfrac{1}{f'(0)}=-\dfrac12$.
Therefore $p'(1)=\left(-\dfrac12\right)(-1)=\dfrac12$.

**Answer:** (a) $y=3-4(x-2)$; (b) $-44$; (c) $\frac14$; (d) $\frac12$.

**Scoring notes**

- Answers need not be simplified: $y-3=-4(x-2)$ and $\frac{1}{f'(2)}$ with $f'(2)=4$ are fine.
- In (a), using $g'(2)\,f'(2)$ does not earn the first point; the tangent-line point can still be earned with the student's (incorrect) slope, provided the line uses $h(2)=3$.
- In (c), $\dfrac{1}{f'(1)}=\dfrac13$ earns no points.
- In (d), $\left(f^{-1}\right)'(3)$ computed as $\dfrac{1}{f'(3)}$ earns only the first point.
:::

:::rubric
a | $h'(2)=g'(f(2))\,f'(2)=-4$
a | Tangent line $y=3-4(x-2)$ (needs $h(2)=3$)
b | Correct form of $k'(x)$ (product rule including the chain-rule term $2g(x)g'(x)$)
b | $k'(3)=-44$
c | Uses $f^{-1}(1)=2$
c | $\left(f^{-1}\right)'(1)=\dfrac14$
d | Chain rule $p'(1)=\left(f^{-1}\right)'(g(1))\cdot g'(1)$
d | $f^{-1}(3)=0$ and $\left(f^{-1}\right)'(3)=-\dfrac12$
d | $p'(1)=\dfrac12$
:::

:::exercise (9 points), no calculator
Consider the curve given by $y^2-3xy+3x^3=15$.

(a) Show that $\dfrac{dy}{dx}=\dfrac{3y-9x^2}{2y-3x}$. [2 points]

(b) The point $(-1,-6)$ is on the curve. Write an equation for the line tangent to the curve at $(-1,-6)$, and use it to approximate the $y$-coordinate of the point on the curve near $(-1,-6)$ whose $x$-coordinate is $-0.9$. [2 points]

(c) Find the coordinates of each point on the curve at which the line tangent to the curve is vertical. [2 points]

(d) The point $(-1,3)$ is on the curve, and the line tangent to the curve at $(-1,3)$ is horizontal. Find the value of $\dfrac{d^2y}{dx^2}$ at $(-1,3)$. Does the curve have a relative maximum, a relative minimum, or neither at $(-1,3)$? Justify your answer. [3 points]

::solution
(a) Differentiate implicitly: $2y\dfrac{dy}{dx}-3\left(y+x\dfrac{dy}{dx}\right)+9x^2=0$.
Then $(2y-3x)\dfrac{dy}{dx}=3y-9x^2$, so $\dfrac{dy}{dx}=\dfrac{3y-9x^2}{2y-3x}$.

(b) At $(-1,-6)$: $\dfrac{dy}{dx}=\dfrac{-18-9}{-12+3}=\dfrac{-27}{-9}=3$. Tangent line: $y=-6+3(x+1)$.
At $x=-0.9$: $y\approx-6+3(0.1)=-5.7$.

(c) A vertical tangent needs $2y-3x=0$ (and $3y-9x^2\ne0$). Substitute $y=\dfrac{3x}{2}$ into the curve:
$\dfrac{9x^2}{4}-\dfrac{9x^2}{2}+3x^3=15\ \Rightarrow\ 12x^3-9x^2-60=0\ \Rightarrow\ 3(x-2)(4x^2+5x+10)=0$.
The quadratic factor has discriminant $25-160<0$, so $x=2$ is the only solution, giving $y=3$. At $(2,3)$, $3y-9x^2=9-36=-27\ne0$, so the tangent line is vertical at $(2,3)$.

(d) Write $\dfrac{dy}{dx}=\dfrac{N}{D}$ with $N=3y-9x^2$ and $D=2y-3x$. Then
$\dfrac{d^2y}{dx^2}=\dfrac{\left(3\frac{dy}{dx}-18x\right)(2y-3x)-(3y-9x^2)\left(2\frac{dy}{dx}-3\right)}{(2y-3x)^2}$.
At $(-1,3)$: $\dfrac{dy}{dx}=0$ and $3y-9x^2=0$, so $\dfrac{d^2y}{dx^2}=\dfrac{(0+18)(9)-0}{81}=2$.
Since $\dfrac{dy}{dx}=0$ and $\dfrac{d^2y}{dx^2}>0$ at $(-1,3)$, the curve has a relative minimum at $(-1,3)$ (second derivative test).

**Answer:** (a) shown by implicit differentiation; (b) $y=-6+3(x+1)$, approximation $-5.7$; (c) $(2,3)$; (d) $\frac{d^2y}{dx^2}=2$, relative minimum.

**Scoring notes**

- In (a), the result is given, so the second point needs the step that collects the $\dfrac{dy}{dx}$ terms; simply restating the result earns no point.
- In (c), stating $(2,3)$ with no work earns no points; the second point requires $x=2$ to be found and the other roots ruled out.
- In (d), the justification point requires both conditions; "concave up" alone without $\dfrac{dy}{dx}=0$ does not earn it. The justification point can be earned with an incorrect positive value from the second point.
:::

:::rubric
a | Implicit differentiation with the product rule on $3xy$ (all terms correct)
a | Algebra that isolates $\dfrac{dy}{dx}$ and shows the given result
b | Tangent line $y=-6+3(x+1)$
b | Approximation $-5.7$
c | Sets $2y-3x=0$ and substitutes into the curve equation
c | $(2,3)$ only, with the check that no other real solution exists
d | Expression for $\dfrac{d^2y}{dx^2}$ (quotient rule applied to $\dfrac{dy}{dx}$)
d | Value $2$
d | Relative minimum, with justification $\dfrac{dy}{dx}=0$ and $\dfrac{d^2y}{dx^2}>0$ at $(-1,3)$
:::

:::exercise (9 points), no calculator
Let $f(x)=x^3+3x+5$, and let $g$ be the inverse function of $f$.

(a) Explain why $f$ has an inverse function, and find $g(9)$. [2 points]

(b) Write an equation for the line tangent to the graph of $g$ at $x=9$. [2 points]

(c) Let $k(x)=\arcsin\!\left(\dfrac{g(x)}{2}\right)$. Find $k'(9)$. [2 points]

(d) Find $g''(9)$. Is the graph of $g$ concave up or concave down at $x=9$? Give a reason for your answer. [3 points]

::solution
(a) $f'(x)=3x^2+3\ge3>0$ for all $x$, so $f$ is strictly increasing on $(-\infty,\infty)$ and therefore one-to-one; it has an inverse function.
$f(1)=1+3+5=9$, so $g(9)=1$.

(b) $g'(9)=\dfrac{1}{f'(g(9))}=\dfrac{1}{f'(1)}=\dfrac16$.
Tangent line: $y=1+\dfrac16(x-9)$.

(c) $k'(x)=\dfrac{1}{\sqrt{1-\left(\frac{g(x)}{2}\right)^2}}\cdot\dfrac{g'(x)}{2}$, so $k'(9)=\dfrac{1}{\sqrt{1-\frac14}}\cdot\dfrac{1}{12}=\dfrac{2}{\sqrt3}\cdot\dfrac{1}{12}=\dfrac{1}{6\sqrt3}$.

(d) Since $g'(x)=\left[f'(g(x))\right]^{-1}$, the chain rule gives
$g''(x)=-\left[f'(g(x))\right]^{-2}\cdot f''(g(x))\cdot g'(x)$.
$f''(x)=6x$, so $f''(1)=6$. Then $g''(9)=-\dfrac{1}{6^2}\cdot6\cdot\dfrac16=-\dfrac{1}{36}$.
Since $g''(9)<0$, the graph of $g$ is concave down at $x=9$.

**Answer:** (a) $f'>0$, $g(9)=1$; (b) $y=1+\frac16(x-9)$; (c) $\frac{1}{6\sqrt3}$; (d) $g''(9)=-\frac{1}{36}$, concave down.

**Scoring notes**

- In (a), "$f$ passes the horizontal line test" with no reason earns no point; the reason must be the sign of $f'$.
- In (b), $g'(9)=\dfrac{1}{f'(9)}$ earns no points; the tangent-line point can still be earned with the student's slope and $g(9)=1$.
- In (c), $\dfrac{1}{6\sqrt3}$ may be written as $\dfrac{\sqrt3}{18}$. An answer that omits the factor $\tfrac12$ (the derivative of the inner function is $\tfrac12g'(x)$, not $g'(x)$) earns neither point.
- In (d), an answer of $-\dfrac{6}{36}$ (missing the factor $g'(9)$) does not earn the first two points but can earn the concavity point with the student's negative value.
:::

:::rubric
a | $f'(x)>0$ for all $x$, so $f$ is increasing (one-to-one)
a | $g(9)=1$
b | $g'(9)=\dfrac{1}{f'(1)}=\dfrac16$
b | Tangent line $y=1+\dfrac16(x-9)$
c | $k'(x)=\dfrac{g'(x)/2}{\sqrt{1-(g(x)/2)^2}}$
c | $k'(9)=\dfrac{1}{6\sqrt3}$
d | Differentiates $g'(x)=\dfrac{1}{f'(g(x))}$ with the chain rule (factor $f''(g(x))\,g'(x)$)
d | $g''(9)=-\dfrac{1}{36}$
d | Concave down, with reason $g''(9)<0$
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1, 2 | Chain rule with a power | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 3, 4 | Chain rule with exponential and trig layers | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 5, 6 | Chain rule with $\ln u$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 7, 8 | Composite derivative from a table | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 9, 10 | Implicit differentiation, slope at a point | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 11, 12 | Derivative of arctangent with an inner function | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 13, 14 | Derivative of arcsine / arccosine at a point | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 15, 16 | Higher-order derivatives | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 17, 18 | Derivative of an inverse function (formula) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 19, 20 | Derivative of an inverse function (table) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 21, 22 | Chain rule with a root and a trig function | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 23, 24 | Second derivative by implicit differentiation | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 25, 26 | Second derivative of a composite | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 27, 28 | Horizontal and vertical tangents of an implicit curve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 29, 30 | Inverse derivative with a calculator solve | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 31, 32 | Implicit slope at a point found with a calculator | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 33, 34 | Chain rule, solving $f'(x)=k$ on an interval | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 35, 36 | Second derivative from $f'$ (numerical derivative) | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| 37, 38 | Chain rule in context | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [Related rates, motion and linear approximation](lesson:apcalc-contextual-applications) |
| 39, 40 | Derivative of $f(f(x))$ | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| FRQ 1 | Composite rate in context, inverse derivative with units, higher-order derivatives | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 2 | Composite, product and inverse derivatives from a table | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
| FRQ 3 | Implicit curve: tangent line, vertical tangents, second derivative test | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 4 | Inverse function: existence, tangent line, inverse trig, second derivative and concavity | [Chain rule, implicit and inverse functions](lesson:apcalc-implicit-inverse) |
