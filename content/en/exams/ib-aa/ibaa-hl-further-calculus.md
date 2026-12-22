---
title: Further calculus: Maclaurin series and differential equations
description: IB Maths AA HL: Maclaurin series, limits with series and L'Hôpital, separable, homogeneous and integrating-factor differential equations, Euler's method.
minutes: 50
---

:::goals
- Find Maclaurin series by differentiation and by combining known series.
- Use series and L'Hôpital's rule to evaluate limits.
- Solve separable and homogeneous differential equations, and linear ones with an integrating factor.
- Approximate solutions of differential equations with Euler's method.
:::

The last Section B question on Paper 1 or Paper 2 often comes from this HL calculus. You may be asked to build a Maclaurin series and use it to find a limit or an approximation. Or you may be given a differential equation to solve step by step, then asked what the solution means in context. So the question for this lesson is: how do you get from the problem to an answer where every line has a reason? As with all HL algebra, each line must follow from the one before, so write the method in full and do not skip steps.

## Maclaurin series

$$f(x)=f(0)+xf'(0)+\frac{x^2}{2!}f''(0)+\frac{x^3}{3!}f'''(0)+\dots$$
You do not need to memorise the common series: the formula booklet gives the series for $e^x$, $\ln(1+x)$, $\sin x$, $\cos x$, $\arctan x$ and $(1+x)^p$. Your job is to turn them into new ones. You can substitute, multiply two series, or differentiate or integrate term by term. The two examples below try multiplication and substitution.

:::example Multiplying two series
Find the Maclaurin series of $e^x\sin x$ up to the term in $x^3$. [4 marks]

**Solution.** $\left(1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}+\dots\right)\left(x-\dfrac{x^3}{6}+\dots\right)=x+x^2+\dfrac{x^3}{2}-\dfrac{x^3}{6}+\dots=x+x^2+\dfrac{x^3}{3}+\dots$
:::

:::example Substitution
Use the series for $\ln(1+x)$ to find the first three nonzero terms of the series for $\ln(1+2x)$, and state the values of $x$ for which it is valid. [4 marks]

**Solution.** $\ln(1+x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\dots$ for $-1<x\le1$. Replace $x$ by $2x$: $2x-2x^2+\dfrac{8x^3}{3}-\dots$, valid for $-1<2x\le1$, that is $-\dfrac12<x\le\dfrac12$.
:::

## Limits with series and L'Hôpital's rule

A limit of the form $\dfrac00$ or $\dfrac\infty\infty$ cannot be found by putting the value straight in, because the division makes no sense. There are two ways out. One is to replace the functions by their series and simplify. The other is to use **L'Hôpital's rule**: $\displaystyle\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$, repeated if necessary. The next example does both on the same limit, so you can see that they agree.

:::example A limit two ways
Find $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$. [4 marks]

**Solution.** With series: $\dfrac{\frac{x^2}{2}+\frac{x^3}{6}+\dots}{x^2}=\dfrac12+\dfrac x6+\dots\to\dfrac12$.

With L'Hôpital (twice, since both stages are $\dfrac00$): $\displaystyle\lim_{x\to0}\frac{e^x-1}{2x}=\lim_{x\to0}\frac{e^x}{2}=\frac12$.
:::

## Differential equations

:::note Three types and their methods
- **Separable:** $\dfrac{dy}{dx}=f(x)g(y)$. Put everything with one variable on one side and everything with the other variable on the other side, then integrate: $\displaystyle\int\frac{dy}{g(y)}=\int f(x)\,dx$.
- **Homogeneous:** $\dfrac{dy}{dx}=f\left(\dfrac yx\right)$. Substitute $y=vx$, so $\dfrac{dy}{dx}=v+x\dfrac{dv}{dx}$. The new equation can then be separated.
- **Linear:** $\dfrac{dy}{dx}+P(x)y=Q(x)$. Multiply by the **integrating factor** $e^{\int P(x)\,dx}$. This is the clever part: the left side becomes the derivative of (integrating factor $\times\ y$), so all that is left is to integrate both sides.

When you meet a new equation, first ask which type it is, and only then start solving.
:::

:::example Separable
Solve $\dfrac{dy}{dx}=xy^2$, given that $y=1$ when $x=0$. [5 marks]

**Solution.** $\displaystyle\int y^{-2}\,dy=\int x\,dx$ gives $-\dfrac1y=\dfrac{x^2}{2}+C$. At $(0,1)$: $C=-1$. So $\dfrac1y=1-\dfrac{x^2}{2}$ and $y=\dfrac{2}{2-x^2}$.
:::

:::example Integrating factor
Solve $\dfrac{dy}{dx}+\dfrac{2y}{x}=x^2$ for $x>0$, given that $y=1$ when $x=1$. [6 marks]

**Solution.** The integrating factor is $e^{\int2/x\,dx}=e^{2\ln x}=x^2$. Then $\dfrac{d}{dx}\left(x^2y\right)=x^4$, so $x^2y=\dfrac{x^5}{5}+C$. At $(1,1)$: $C=\dfrac45$. Hence $y=\dfrac{x^3}{5}+\dfrac{4}{5x^2}$.
:::

:::example Homogeneous
Find the general solution of $\dfrac{dy}{dx}=\dfrac{x+y}{x}$, $x>0$. [5 marks]

**Solution.** $\dfrac{dy}{dx}=1+\dfrac yx$. With $y=vx$: $v+x\dfrac{dv}{dx}=1+v$, so $\dfrac{dv}{dx}=\dfrac1x$ and $v=\ln x+C$. Hence $y=x\ln x+Cx$.
:::

## Euler's method

Not every differential equation has a solution you can write as a formula. When that happens we can still estimate the solution by taking small steps, each one in the direction of the slope where we stand. Starting from $(x_0,y_0)$ with step $h$: $x_{n+1}=x_n+h$ and $y_{n+1}=y_n+h\,f(x_n,y_n)$, where $\dfrac{dy}{dx}=f(x,y)$. In words, the new value is the old value plus the step times the slope. A GDC table or a spreadsheet makes the arithmetic quick on Paper 2.

:::example Two Euler steps
For $\dfrac{dy}{dx}=x+y$ with $y(0)=1$, use Euler's method with $h=0.1$ to estimate $y(0.2)$. [3 marks]

**Solution.** $y_1=1+0.1(0+1)=1.1$. $y_2=1.1+0.1(0.1+1.1)=1.22$. So $y(0.2)\approx1.22$.

![Two Euler steps of size 0.1 connect the points at x equals zero, 0.1 and 0.2. Their y values are one, 1.1 and an estimate of 1.22.](/assets/img/lesson-figures/ibaa-hl-further-calculus.svg)

:::

:::warning Common traps
- **The constant of integration** added too late, or forgotten on one side only. Add it at the moment you integrate.
- **Wrong integrating factor:** it is $e^{\int P\,dx}$ for the equation written as $y'+Py=Q$, so rearrange the equation before you calculate.
- **Interval of validity** of a series after substitution. Many students forget to work it out again.
- **L'Hôpital on a limit that is not $\dfrac00$ or $\dfrac\infty\infty$.** Check the form of the limit at each stage.
- **Euler's method:** using the new $x$ with the old $y$ in the slope. The slope must be found at one point, the one you are standing on.

Do not worry if you make a few of these at first. Note each mistake and its fix, and next time you will spot it from far off.
:::

:::terms
- Maclaurin series | chuỗi Maclaurin
- L'Hôpital's rule | quy tắc L'Hôpital
- differential equation | phương trình vi phân
- separable, homogeneous | tách biến, đẳng cấp
- linear, integrating factor | tuyến tính, thừa số tích phân
- general solution, particular solution | nghiệm tổng quát, nghiệm riêng
- Euler's method, step length | phương pháp Euler, bước nhảy
:::

Maclaurin series and differential equations open up new ways of looking at functions. Check your results by comparing the first few terms with what you already know.

## Similar exercises

**A question to start with.** Which powers occur in the cosine expansion about zero?

:::exercise A cosine series
Find the Maclaurin series of $\cos2x$ up to the term in $x^4$. [3 marks]

::hint
**What you need:** substitute $2x$ into $\cos x=1-\dfrac{x^2}{2}+\dfrac{x^4}{24}-\dots$

::solution
The Maclaurin series of $\cos x$ is
$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$$

Replacing $x$ by $2x$ in this expansion, we get
$$\cos2x=1-\frac{(2x)^2}{2}+\frac{(2x)^4}{24}-\cdots$$

We have $(2x)^2=4x^2$ and $(2x)^4=16x^4$. Hence
$$\cos2x=1-\frac{4x^2}{2}+\frac{16x^4}{24}-\cdots=1-2x^2+\frac{2x^4}{3}-\cdots$$

So the Maclaurin series of $\cos2x$ up to the term in $x^4$ is $1-2x^2+\dfrac{2x^4}{3}$.

**Answer.** $1-2x^2+\dfrac{2x^4}{3}$.
:::

:::exercise An exponential series
Find the first four terms of the Maclaurin series of $e^{x^2}$. [3 marks]

::hint
**What you need:** substitute $x^2$ into $e^x$.

::solution
The Maclaurin series of $e^u$ is
$$e^u=1+u+\frac{u^2}{2!}+\frac{u^3}{3!}+\cdots$$

Substituting $u=x^2$ into this expansion, we get
$$e^{x^2}=1+x^2+\frac{\left(x^2\right)^2}{2!}+\frac{\left(x^2\right)^3}{3!}+\cdots$$

We have $\left(x^2\right)^2=x^4$ and $\left(x^2\right)^3=x^6$, $2!=2$, $3!=6$. Hence
$$e^{x^2}=1+x^2+\frac{x^4}{2}+\frac{x^6}{6}+\cdots$$

So the first four terms of the Maclaurin series of $e^{x^2}$ are $1$, $x^2$, $\dfrac{x^4}{2}$, $\dfrac{x^6}{6}$.

**Answer.** $1+x^2+\dfrac{x^4}{2}+\dfrac{x^6}{6}$.
:::

:::exercise A limit
Find $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$. [4 marks]

::hint
**What you need:** $\sin x=x-\dfrac{x^3}{6}+\dots$

::solution
We use the Maclaurin series of $\sin x$:
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots=x-\frac{x^3}{6}+\frac{x^5}{120}-\cdots$$

It follows that
$$x-\sin x=\frac{x^3}{6}-\frac{x^5}{120}+\cdots$$

For $x\neq0$, dividing every term by $x^3$ gives
$$\frac{x-\sin x}{x^3}=\frac16-\frac{x^2}{120}+\cdots$$

As $x\to0$, every term containing a positive power of $x$ tends to $0$, so the expression tends to $\dfrac16$.

So $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}=\frac16$.

**Answer.** $\dfrac16$.
:::

:::exercise Separable with arctan
Solve $\dfrac{dy}{dx}=2x\left(1+y^2\right)$, given that $y=0$ when $x=0$. [5 marks]

::hint
**What you need:** $\displaystyle\int\frac{dy}{1+y^2}=\arctan y$.

::solution
This is a separable differential equation. Since $1+y^2>0$, we divide both sides by $1+y^2$:
$$\frac{1}{1+y^2}\cdot\frac{dy}{dx}=2x.$$

Integrating both sides with respect to $x$:
$$\int\frac{1}{1+y^2}\,dy=\int2x\,dx.$$

It follows that
$$\arctan y=x^2+C.$$

Substituting the condition $y=0$ when $x=0$: $\arctan0=0^2+C$, so $C=0$.

Hence $\arctan y=x^2$, that is $y=\tan\left(x^2\right)$.

So the solution is $y=\tan\left(x^2\right)$.

**Answer.** $y=\tan\left(x^2\right)$.
:::

:::exercise Integrating factor
Solve $\dfrac{dy}{dx}-y=e^{2x}$, given that $y=0$ when $x=0$. [5 marks]

::hint
**What you need:** the integrating factor is $e^{-x}$.

::solution
This is a first-order linear differential equation. We use the integrating factor $e^{-x}$: multiplying both sides of $\dfrac{dy}{dx}-y=e^{2x}$ by $e^{-x}$ gives
$$e^{-x}\frac{dy}{dx}-e^{-x}y=e^{-x}\cdot e^{2x}=e^x.$$

The left-hand side is the derivative of the product $ye^{-x}$, so
$$\frac{d}{dx}\left(ye^{-x}\right)=e^x.$$

Integrating both sides with respect to $x$:
$$ye^{-x}=e^x+C.$$

Substituting the condition $y=0$ when $x=0$: $0\cdot e^0=e^0+C$, that is $0=1+C$, so $C=-1$.

Hence $ye^{-x}=e^x-1$. Multiplying both sides by $e^x$, we get
$$y=e^{2x}-e^x.$$

Check: $\dfrac{dy}{dx}-y=\left(2e^{2x}-e^x\right)-\left(e^{2x}-e^x\right)=e^{2x}$ and $y(0)=1-1=0$.

So the solution is $y=e^{2x}-e^x$.

**Answer.** $y=e^{2x}-e^x$.
:::

## Application exercises

:::exercise A mixing tank
A tank contains $Q$ kg of salt at time $t$ minutes. Brine flows in and the mixture flows out so that $\dfrac{dQ}{dt}=2-\dfrac{Q}{50}$, and $Q=0$ when $t=0$.
(a) Solve the differential equation. [5 marks]
(b) Describe the amount of salt in the long run. [1 mark]

::hint
**What you need:** write $\dfrac{dQ}{dt}+\dfrac{Q}{50}=2$; the integrating factor is $e^{t/50}$.

::solution
a) Write the equation as $\dfrac{dQ}{dt}+\dfrac{Q}{50}=2$. This is a first-order linear equation with integrating factor $e^{t/50}$. Multiplying both sides by $e^{t/50}$:
$$e^{t/50}\frac{dQ}{dt}+\frac{1}{50}e^{t/50}Q=2e^{t/50}.$$

The left-hand side is the derivative of $Qe^{t/50}$, so
$$\frac{d}{dt}\left(Qe^{t/50}\right)=2e^{t/50}.$$

Integrating both sides with respect to $t$, with $\displaystyle\int2e^{t/50}dt=100e^{t/50}$, we get
$$Qe^{t/50}=100e^{t/50}+C.$$

Substituting the condition $Q=0$ when $t=0$: $0=100+C$, so $C=-100$.

Hence $Qe^{t/50}=100e^{t/50}-100$. Multiplying both sides by $e^{-t/50}$, we get
$$Q=100-100e^{-t/50}=100\left(1-e^{-t/50}\right).$$

So $Q=100\left(1-e^{-t/50}\right)$ (kg).

b) As $t\to+\infty$, $e^{-t/50}\to0$, so $Q\to100(1-0)=100$. Moreover $\dfrac{dQ}{dt}=2e^{-t/50}>0$, so $Q$ increases with time.

So in the long run, the amount of salt in the tank increases and approaches $100$ kg.

**Answer.** a) $Q=100\left(1-e^{-t/50}\right)$; b) $Q\to100$ kg.
:::

:::exercise An integral from a series
Use the first two nonzero terms of the Maclaurin series of $\sin\left(x^2\right)$ to estimate $\displaystyle\int_0^1\sin\left(x^2\right)dx$. [4 marks]

::hint
**What you need:** $\sin\left(x^2\right)=x^2-\dfrac{x^6}{6}+\dots$; integrate term by term.

::solution
The Maclaurin series of $\sin u$ is
$$\sin u=u-\frac{u^3}{3!}+\cdots$$

Substituting $u=x^2$, the first two nonzero terms of $\sin\left(x^2\right)$ are
$$\sin\left(x^2\right)\approx x^2-\frac{\left(x^2\right)^3}{6}=x^2-\frac{x^6}{6}.$$

Therefore
$$\int_0^1\sin\left(x^2\right)dx\approx\int_0^1\left(x^2-\frac{x^6}{6}\right)dx=\left[\frac{x^3}{3}-\frac{x^7}{42}\right]_0^1=\frac13-\frac1{42}.$$

Over a common denominator: $\dfrac13-\dfrac1{42}=\dfrac{14}{42}-\dfrac{1}{42}=\dfrac{13}{42}\approx0.310$.

So $\displaystyle\int_0^1\sin\left(x^2\right)dx\approx\dfrac{13}{42}\approx0.310$.

*Exam tip.* A GDC gives $0.310$ as well when it evaluates $\displaystyle\int_0^1\sin\left(x^2\right)dx$ directly, which is a useful check.

**Answer.** $\dfrac{13}{42}\approx0.310$.
:::

:::exercise Euler with a GDC table
For $\dfrac{dy}{dx}=\sin x+y$ with $y(0)=1$, use Euler's method with $h=0.2$ to estimate $y(0.4)$. [4 marks]

::hint
**What you need:** two steps; radian mode.

::solution
Euler's method with step $h=0.2$ uses the formulas
$$x_{n+1}=x_n+h,\qquad y_{n+1}=y_n+h\,f(x_n,y_n),$$
where $f(x,y)=\sin x+y$ ($\sin$ is evaluated in radians). The initial condition is $x_0=0$, $y_0=1$.

Step 1: $x_1=0.2$ and
$$y_1=y_0+0.2\left(\sin0+y_0\right)=1+0.2(0+1)=1.2.$$

Step 2: $x_2=0.4$ and
$$y_2=y_1+0.2\left(\sin0.2+y_1\right)=1.2+0.2\left(\sin0.2+1.2\right).$$

With $\sin0.2\approx0.19867$, we have $y_2\approx1.2+0.2\cdot1.39867\approx1.48$.

So $y(0.4)\approx1.48$.

**Answer.** $y(0.4)\approx1.48$.
:::

:::exercise Challenge: a series by differentiation
Find the Maclaurin series of $\tan x$ up to the term in $x^3$ by differentiating. [5 marks]

::hint
**What you need:** $f'=\sec^2x$ and $f''=2\sec^2x\tan x$, $f'''=2\sec^4x+4\sec^2x\tan^2x$.

::solution
Let $f(x)=\tan x$. The Maclaurin series has the form
$$f(x)=f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\frac{f'''(0)}{3!}x^3+\cdots$$

We differentiate step by step:
$$\begin{aligned}f'(x)&=\sec^2x,\\f''(x)&=2\sec x\cdot\sec x\tan x=2\sec^2x\tan x,\\f'''(x)&=4\sec^2x\tan^2x+2\sec^4x.\end{aligned}$$

At $x=0$ we have $\tan0=0$ and $\sec0=1$, so
$$f(0)=0,\quad f'(0)=1,\quad f''(0)=0,\quad f'''(0)=2.$$

Substituting into the Maclaurin formula:
$$\tan x=0+1\cdot x+\frac{0}{2!}x^2+\frac{2}{3!}x^3+\cdots=x+\frac{x^3}{3}+\cdots$$

So the Maclaurin series of $\tan x$ up to the term in $x^3$ is $x+\dfrac{x^3}{3}$.

**Answer.** $\tan x=x+\dfrac{x^3}{3}+\cdots$
:::

:::quiz
::mc TH
What is the coefficient of $x^2$ in the Maclaurin series of $e^{3x}$?
A. $3$
B. $\dfrac92$
C. $9$
D. $\dfrac32$
::key B
$\dfrac{(3x)^2}{2!}=\dfrac92x^2$.

::mc TH
What is the integrating factor for $\dfrac{dy}{dx}+3y=x$?
A. $e^{3x}$
B. $e^{x}$
C. $3x$
D. $e^{-3x}$
::key A
$e^{\int3\,dx}=e^{3x}$.

::mc TH
What is $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}$?
A. $1$
B. $0$
C. $e^2$
D. $2$
::key D
L'Hôpital: $\displaystyle\lim_{x\to0}2e^{2x}=2$.

::mc TH
For $\dfrac{dy}{dx}=2x$ with $y(0)=1$, one Euler step with $h=0.5$ gives which estimate of $y(0.5)$?
A. $1.25$
B. $2$
C. $1$
D. $1.5$
::key C
The slope at $x=0$ is $0$, so $y(0.5)\approx1+0.5\cdot0=1$. (The exact value is $1.25$.)

::tf TH VD VD VD
Consider $\dfrac{dy}{dx}=\dfrac yx$, $x>0$.
a) The equation is separable.
b) The general solution is $y=Cx$.
c) The solution with $y(1)=2$ is $y=2x$.
d) The solution with $y(1)=3$ passes through $(2,5)$.
::key T T T F
a) True. b) True: $\ln|y|=\ln x+c$. c) True. d) False: $y=3x$ gives $6$ at $x=2$.

::sa VD
Find the coefficient of $x^2$ in the Maclaurin series of $\ln(1+x)$.
::key -0.5
$\ln(1+x)=x-\dfrac{x^2}{2}+\dots$

::sa VD
For $\dfrac{dy}{dx}=x+y$ with $y(0)=1$, Euler's method with $h=0.1$ gives $y(0.2)\approx$ ?
::key 1.22
$1\to1.1\to1.22$, as in the example above.
:::
