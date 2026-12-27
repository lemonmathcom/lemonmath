---
title: Techniques of indefinite integration
description: An extended table of integrals, substitution and integration by parts (including the looping kind), partial fractions, trigonometric integrals and square roots.
minutes: 55
---

:::goals
- Use an extended table of integrals, including those that give $\arctan$, $\arcsin$ and $\ln\left|x+\sqrt{x^2+k}\right|$.
- Choose between substitution and integration by parts, including "looping" integration by parts and reduction formulas.
- Split a rational function into partial fractions and integrate each piece.
- Handle integrals of trigonometric functions and of functions containing $\sqrt{a^2-x^2}$ or $\sqrt{x^2+bx+c}$.
:::

Differentiation is "mechanical": there is a rule for every operation, and applying them always gets you there. Finding antiderivatives is quite different. It is more like solving a puzzle: you look at the expression, guess what it is the derivative of, and often have to rearrange it cleverly before you see. Some very simple functions, such as $e^{-x^2}$, have antiderivatives that cannot be written with elementary functions at all.

The good news is that Calculus I exams revolve around a handful of types, each with a standard method. This lesson arranges them into a toolkit: the basic table, the two workhorses of substitution and integration by parts, then three classes of function with their own algorithms, namely rational functions, trigonometric functions and functions with square roots. When you meet an unfamiliar integral, the first question is always: which type is it?

:::note Where this sits in a syllabus
This matches the section on indefinite integrals in the integration chapter of Calculus I; at MIT it belongs to 18.01.
:::

## An extended table of integrals

As well as the antiderivatives from school, you need the rows below, with $a>0$. Each one can be checked by differentiating the right-hand side.

| Function | Antiderivative | Function | Antiderivative |
|---|---|---|---|
| $\dfrac{1}{x^2+a^2}$ | $\dfrac1a\arctan\dfrac xa$ | $\dfrac{1}{\sqrt{a^2-x^2}}$ | $\arcsin\dfrac xa$ |
| $\dfrac{1}{x^2-a^2}$ | $\dfrac{1}{2a}\ln\left|\dfrac{x-a}{x+a}\right|$ | $\dfrac{1}{\sqrt{x^2+k}}$ | $\ln\left|x+\sqrt{x^2+k}\right|$ |

All of them come with a constant $C$. The two rows on the right are especially common when the integral has a root in the denominator.

## Substitution and integration by parts

:::theorem The two workhorse formulas
- **Substitution.** If $\displaystyle\int f(u)\,du=F(u)+C$ and $u=u(x)$ is differentiable, then $\displaystyle\int f\left(u(x)\right)u'(x)\,dx=F\left(u(x)\right)+C$.
- **Integration by parts.** $\displaystyle\int u\,dv=uv-\int v\,du$.
:::

For integration by parts, choose $u$ to be the part that gets simpler when differentiated. An easy order of preference for $u$ is: logarithms, inverse trigonometric functions, polynomials, trigonometric functions, exponentials. Some integrals reappear after two rounds of integration by parts; then you solve an equation to find them.

:::example Integration by parts with $\arctan$, and the looping kind
Find $\displaystyle\int\arctan x\,dx$ and $\displaystyle I=\int e^x\sin x\,dx$.

**Solution.** For the first integral, let $u=\arctan x$, $dv=dx$, so $du=\dfrac{dx}{1+x^2}$, $v=x$. Then
$$\int\arctan x\,dx=x\arctan x-\int\frac{x}{1+x^2}\,dx=x\arctan x-\frac12\ln(1+x^2)+C.$$

For $I$, let $u=\sin x$, $dv=e^xdx$: $I=e^x\sin x-\displaystyle\int e^x\cos x\,dx$. Integrate by parts again with $u=\cos x$, $dv=e^xdx$:
$$\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+I.$$
Substituting back, $I=e^x\sin x-e^x\cos x-I$, so $2I=e^x(\sin x-\cos x)$.

Therefore $\displaystyle\int\arctan x\,dx=x\arctan x-\frac12\ln(1+x^2)+C$ and $I=\dfrac{e^x(\sin x-\cos x)}{2}+C$.
:::

## Integrating rational functions

Every rational function $\dfrac{P(x)}{Q(x)}$ can be integrated in three steps.

1. If the degree of $P$ is at least the degree of $Q$, divide to separate the polynomial part.
2. Factorise $Q$ into linear factors $(x-a)^k$ and irreducible quadratics $(x^2+px+q)^m$.
3. Write the fraction as a sum of partial fractions $\dfrac{A}{(x-a)^j}$ and $\dfrac{Bx+C}{(x^2+px+q)^j}$, find the coefficients, then integrate each one.

For an irreducible quadratic denominator, complete the square to get $(x+\alpha)^2+\beta^2$ and use the antiderivative of $\dfrac{1}{u^2+\beta^2}$.

:::example The two basic kinds of fraction
Find $\displaystyle\int\frac{x+3}{x^2-3x+2}\,dx$ and $\displaystyle\int\frac{dx}{x^2+2x+5}$.

**Solution.** We have $x^2-3x+2=(x-1)(x-2)$. Write $\dfrac{x+3}{(x-1)(x-2)}=\dfrac{A}{x-1}+\dfrac{B}{x-2}$. Multiplying both sides by $(x-1)(x-2)$ gives $x+3=A(x-2)+B(x-1)$. Putting $x=1$: $4=-A$, so $A=-4$. Putting $x=2$: $5=B$. So
$$\int\frac{x+3}{x^2-3x+2}\,dx=\int\left(\frac{-4}{x-1}+\frac{5}{x-2}\right)dx=-4\ln|x-1|+5\ln|x-2|+C.$$

For the second integral, the denominator has no real roots because its discriminant is negative. We write $x^2+2x+5=(x+1)^2+2^2$ and let $u=x+1$:
$$\int\frac{dx}{(x+1)^2+4}=\frac12\arctan\frac{x+1}{2}+C.$$

Therefore the two antiderivatives are $-4\ln|x-1|+5\ln|x-2|+C$ and $\dfrac12\arctan\dfrac{x+1}{2}+C$.
:::

:::example How fast a rumour spreads
In a community, the proportion $P$ of people who have heard a piece of news follows the model $\dfrac{dP}{dt}=kP(1-P)$, with $t$ in days and $k=0.5$. How many days does it take for the proportion to rise from $10\%$ to $90\%$? Give your answer to one decimal place.

**Solution.** Separating the variables, $dt=\dfrac{1}{k}\cdot\dfrac{dP}{P(1-P)}$. The fraction splits as $\dfrac{1}{P(1-P)}=\dfrac1P+\dfrac{1}{1-P}$, so
$$\int\frac{dP}{P(1-P)}=\ln P-\ln(1-P)+C=\ln\frac{P}{1-P}+C\qquad(0<P<1).$$

The time we want is
$$t=\frac1k\left[\ln\frac{P}{1-P}\right]_{0.1}^{0.9}=\frac{1}{0.5}\left(\ln9-\ln\frac19\right)=2\ln81\approx8.8.$$

Therefore it takes about $8.8$ days. Interestingly, going from $10\%$ to $50\%$ takes exactly as long as going from $50\%$ to $90\%$, $2\ln9\approx4.4$ days each, because the curve is symmetric about the $50\%$ mark.
:::

## Trigonometric functions and square roots

For $\displaystyle\int\sin^mx\cos^nx\,dx$: if one exponent is odd, split off one factor and substitute (odd power of $\sin$: let $t=\cos x$; odd power of $\cos$: let $t=\sin x$); if both are even, reduce the powers with $\sin^2x=\frac{1-\cos2x}{2}$ and $\cos^2x=\frac{1+\cos2x}{2}$. For any rational function of $\sin x$ and $\cos x$, the substitution $t=\tan\dfrac x2$ always gives a rational function, because $\sin x=\dfrac{2t}{1+t^2}$, $\cos x=\dfrac{1-t^2}{1+t^2}$ and $dx=\dfrac{2\,dt}{1+t^2}$.

For square roots, a trigonometric substitution removes the root: for $\sqrt{a^2-x^2}$ let $x=a\sin t$; for $\sqrt{a^2+x^2}$ let $x=a\tan t$. For $\sqrt{x^2+bx+c}$, first complete the square to get a sum or difference of two squares.

:::example An odd power and a square root
Find $\displaystyle\int\sin^3x\,dx$ and $\displaystyle\int\sqrt{1-x^2}\,dx$.

**Solution.** For the first integral, split $\sin^3x=(1-\cos^2x)\sin x$ and let $t=\cos x$, $dt=-\sin x\,dx$:
$$\int\sin^3x\,dx=-\int(1-t^2)\,dt=-t+\frac{t^3}{3}+C=-\cos x+\frac{\cos^3x}{3}+C.$$

For the second, let $x=\sin t$ with $t\in\left[-\frac\pi2,\frac\pi2\right]$, so $\sqrt{1-x^2}=\cos t\geq0$ and $dx=\cos t\,dt$:
$$\int\sqrt{1-x^2}\,dx=\int\cos^2t\,dt=\int\frac{1+\cos2t}{2}\,dt=\frac t2+\frac{\sin2t}{4}+C.$$
Changing back: $t=\arcsin x$ and $\sin2t=2\sin t\cos t=2x\sqrt{1-x^2}$.

Therefore $\displaystyle\int\sin^3x\,dx=-\cos x+\frac{\cos^3x}{3}+C$ and $\displaystyle\int\sqrt{1-x^2}\,dx=\frac12\left(x\sqrt{1-x^2}+\arcsin x\right)+C$. The second integral is the "area under a semicircle", which comes back in the next lesson.
:::

:::warning Common slips
- **Forgetting the absolute value** in $\displaystyle\int\frac{dx}{x}=\ln|x|+C$.
- **Substituting without changing $dx$.** If $t=\cos x$, you must replace $dx$ by $-\dfrac{dt}{\sin x}$, not leave $dx$ as it is.
- **Splitting into partial fractions when the numerator's degree is not yet smaller than the denominator's.** Divide first.
- **Missing terms when the denominator has a repeated root.** For $(x-a)^2$ you need both $\dfrac{A}{x-a}$ and $\dfrac{B}{(x-a)^2}$.
:::

## Common exam question types

An indefinite integral on an exam almost always belongs to a type with its own "key". The hardest part is not the calculation but recognising the type at the start.

| Type | How to spot it | What to do |
|---|---|---|
| The inner derivative is already there | $f(u(x))\,u'(x)$ | substitute $t=u(x)$ |
| A polynomial times $e^x$, $\sin x$, $\ln x$, $\arctan x$ | two different kinds of function multiplied | by parts; choose as $u$ the function that gets simpler when differentiated |
| $e^{ax}\sin bx$, $e^{ax}\cos bx$ | by parts returns the original integral | integrate by parts twice and solve the equation for $I$ |
| A rational function | $\dfrac{P(x)}{Q(x)}$ | divide if necessary, then split into partial fractions |
| Trigonometric | $\sin^mx\cos^nx$ or rational in $\sin x$, $\cos x$ | odd power: split off one factor; even powers: reduce the degree; in general: $t=\tan\frac x2$ |
| The root of a quadratic | $\sqrt{a^2-x^2}$, $\sqrt{x^2+px+q}$ | complete the square, then use a trigonometric substitution or the table |

:::example The universal substitution $t=\tan\frac x2$ (exam style)
Find $\displaystyle\int\frac{dx}{1+\sin x+\cos x}$.

**Solution.** Let $t=\tan\dfrac x2$. Then
$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2},\qquad dx=\frac{2\,dt}{1+t^2}.$$
The denominator becomes $1+\dfrac{2t+1-t^2}{1+t^2}=\dfrac{2+2t}{1+t^2}$, so
$$\int\frac{dx}{1+\sin x+\cos x}=\int\frac{1+t^2}{2(1+t)}\cdot\frac{2\,dt}{1+t^2}=\int\frac{dt}{1+t}=\ln|1+t|+C.$$

Therefore $\displaystyle\int\frac{dx}{1+\sin x+\cos x}=\ln\left|1+\tan\frac x2\right|+C$. This substitution always turns a rational function of $\sin x$ and $\cos x$ into a rational function of $t$, so it is the "last resort" that is sure to work.
:::

:::example The root $\sqrt{a^2-x^2}$ and the area of a circle (exam style)
Find $\displaystyle\int\sqrt{4-x^2}\,dx$, then deduce the area of a circle of radius $2$.

**Solution.** Put $x=2\sin t$ with $t\in\left[-\frac\pi2,\frac\pi2\right]$; then $\sqrt{4-x^2}=2\cos t$ and $dx=2\cos t\,dt$:
$$\int\sqrt{4-x^2}\,dx=\int4\cos^2t\,dt=\int2(1+\cos2t)\,dt=2t+\sin2t+C.$$
Changing back: $t=\arcsin\dfrac x2$ and $\sin2t=2\sin t\cos t=2\cdot\dfrac x2\cdot\dfrac{\sqrt{4-x^2}}2=\dfrac{x\sqrt{4-x^2}}2$. Hence
$$\int\sqrt{4-x^2}\,dx=\frac x2\sqrt{4-x^2}+2\arcsin\frac x2+C.$$

The upper half of the circle $x^2+y^2=4$ is the graph $y=\sqrt{4-x^2}$, so the area of the disc is
$$2\int_{-2}^2\sqrt{4-x^2}\,dx=2\left[2\cdot\frac\pi2-2\cdot\left(-\frac\pi2\right)\right]=4\pi,$$
which agrees with the familiar formula $\pi r^2$.
:::

## Key terms

:::terms
- antiderivative | nguyên hàm
- indefinite integral | tích phân bất định
- substitution | đổi biến
- integration by parts | tích phân từng phần
- rational function | phân thức hữu tỉ
- partial fraction | phân thức đơn giản
- reduction formula | công thức truy hồi
- trigonometric substitution | đổi biến lượng giác
:::

## Summary

- Extended table: $\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa$, $\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa$, $\int\frac{dx}{\sqrt{x^2+k}}=\ln\left|x+\sqrt{x^2+k}\right|$.
- By parts $\int u\,dv=uv-\int v\,du$; choose $u$ to be the part that simplifies when differentiated.
- Rational functions: divide, factorise the denominator, split into partial fractions.
- $\sin^mx\cos^nx$: odd power, split and substitute; both even, reduce powers; $t=\tan\frac x2$ works for any rational function of $\sin$ and $\cos$.
- Root $\sqrt{a^2-x^2}$: let $x=a\sin t$.

## Practice

After each question, differentiate your answer to check it. Few people bother, but it catches almost every sign error.

:::exercise
Find $\displaystyle\int\frac{dx}{x^2+4x+13}$.

::hint
**What you need:** complete the square to get $(x+\alpha)^2+\beta^2$.

**Steps:**
1. $x^2+4x+13=(x+2)^2+9$.
2. Use $\displaystyle\int\frac{du}{u^2+a^2}=\frac1a\arctan\frac ua$.

::solution
We have $x^2+4x+13=(x+2)^2+3^2$. Let $u=x+2$, $du=dx$:
$$\int\frac{dx}{(x+2)^2+9}=\frac13\arctan\frac{x+2}{3}+C.$$

**Answer.** $\dfrac13\arctan\dfrac{x+2}{3}+C$.
:::

:::exercise
Find $\displaystyle\int x\ln x\,dx$.

::hint
**What you need:** integration by parts with $u=\ln x$.

**Steps:**
1. $u=\ln x$, $dv=x\,dx$.
2. $du=\dfrac{dx}{x}$, $v=\dfrac{x^2}{2}$.

::solution
Let $u=\ln x$, $dv=x\,dx$, so $du=\dfrac{dx}{x}$ and $v=\dfrac{x^2}{2}$. Then
$$\int x\ln x\,dx=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C.$$

**Answer.** $\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}+C$.
:::

:::exercise
Find $\displaystyle\int e^{2x}\cos x\,dx$.

::hint
**What you need:** integration by parts twice; the original integral comes back.

**Steps:**
1. Let $J=\displaystyle\int e^{2x}\cos x\,dx$, with $u=\cos x$, $dv=e^{2x}dx$.
2. Integrate by parts again and solve the equation for $J$.

::solution
Let $J=\displaystyle\int e^{2x}\cos x\,dx$. With $u=\cos x$, $dv=e^{2x}dx$, we have $v=\dfrac{e^{2x}}{2}$:
$$J=\frac{e^{2x}\cos x}{2}+\frac12\int e^{2x}\sin x\,dx.$$
For the new integral, take $u=\sin x$, $dv=e^{2x}dx$:
$$\int e^{2x}\sin x\,dx=\frac{e^{2x}\sin x}{2}-\frac12J.$$
Substituting, $J=\dfrac{e^{2x}\cos x}{2}+\dfrac{e^{2x}\sin x}{4}-\dfrac14J$, so $\dfrac54J=\dfrac{e^{2x}(2\cos x+\sin x)}{4}$.

Therefore $J=\dfrac{e^{2x}(2\cos x+\sin x)}{5}+C$.

**Answer.** $\dfrac{e^{2x}(2\cos x+\sin x)}{5}+C$.
:::

:::exercise
Find $\displaystyle\int\frac{2x+1}{x^2(x+1)}\,dx$.

::hint
**What you need:** partial fractions with a repeated root.

**Steps:**
1. Write $\dfrac{2x+1}{x^2(x+1)}=\dfrac Ax+\dfrac{B}{x^2}+\dfrac{C}{x+1}$.
2. Put $x=0$ and $x=-1$, then compare the coefficients of $x^2$.

::solution
Write $\dfrac{2x+1}{x^2(x+1)}=\dfrac Ax+\dfrac{B}{x^2}+\dfrac{C}{x+1}$, that is $2x+1=Ax(x+1)+B(x+1)+Cx^2$.

Putting $x=0$: $B=1$. Putting $x=-1$: $-1=C$. Comparing coefficients of $x^2$: $0=A+C$, so $A=1$. So
$$\int\frac{2x+1}{x^2(x+1)}\,dx=\int\left(\frac1x+\frac{1}{x^2}-\frac{1}{x+1}\right)dx=\ln|x|-\frac1x-\ln|x+1|+C.$$

**Answer.** $\ln\left|\dfrac{x}{x+1}\right|-\dfrac1x+C$.
:::

:::exercise
Find $\displaystyle\int\sin^2x\cos^3x\,dx$.

::hint
**What you need:** an odd power of $\cos$ means letting $t=\sin x$.

**Steps:**
1. Split $\cos^3x=(1-\sin^2x)\cos x$.
2. Let $t=\sin x$, $dt=\cos x\,dx$.

::solution
Split $\cos^3x=(1-\sin^2x)\cos x$ and let $t=\sin x$, $dt=\cos x\,dx$:
$$\int\sin^2x\cos^3x\,dx=\int t^2(1-t^2)\,dt=\frac{t^3}{3}-\frac{t^5}{5}+C=\frac{\sin^3x}{3}-\frac{\sin^5x}{5}+C.$$

**Answer.** $\dfrac{\sin^3x}{3}-\dfrac{\sin^5x}{5}+C$.
:::

:::exercise
Find $\displaystyle\int\frac{dx}{\sqrt{x^2+2x+5}}$.

::hint
**What you need:** $\displaystyle\int\frac{du}{\sqrt{u^2+k}}=\ln\left|u+\sqrt{u^2+k}\right|+C$.

**Steps:**
1. $x^2+2x+5=(x+1)^2+4$.
2. Let $u=x+1$.

::solution
We have $x^2+2x+5=(x+1)^2+4$. Let $u=x+1$, $du=dx$:
$$\int\frac{du}{\sqrt{u^2+4}}=\ln\left(u+\sqrt{u^2+4}\right)+C=\ln\left(x+1+\sqrt{x^2+2x+5}\right)+C.$$
The expression inside the $\ln$ is always positive, so the absolute value can be dropped.

**Answer.** $\ln\left(x+1+\sqrt{x^2+2x+5}\right)+C$.
:::

:::exercise
Find $\displaystyle\int x^2e^x\,dx$.

::hint
**What you need:** by parts with $u$ the polynomial; each time, the degree of the polynomial drops by $1$.

**Steps:**
1. By parts with $u=x^2$, $dv=e^x\,dx$.
2. By parts again for $\int xe^x\,dx$.

::solution
First integration by parts: $\displaystyle\int x^2e^x\,dx=x^2e^x-2\int xe^x\,dx$.

Second: $\displaystyle\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x+C$.

Together: $\displaystyle\int x^2e^x\,dx=x^2e^x-2xe^x+2e^x+C=e^x\left(x^2-2x+2\right)+C$. Check by differentiating: $e^x(x^2-2x+2)+e^x(2x-2)=x^2e^x$.

**Answer.** $e^x\left(x^2-2x+2\right)+C$.
:::

:::exercise
Find $\displaystyle\int\frac{dx}{x(x^2+1)}$.

::hint
**What you need:** split $\dfrac1{x(x^2+1)}=\dfrac Ax+\dfrac{Bx+C}{x^2+1}$.

**Steps:**
1. Find $A$, $B$ and $C$.
2. Integrate each fraction.

::solution
From $1=A(x^2+1)+(Bx+C)x$: putting $x=0$ gives $A=1$; comparing coefficients of $x^2$: $A+B=0$, so $B=-1$; comparing coefficients of $x$: $C=0$. Hence
$$\int\frac{dx}{x(x^2+1)}=\int\frac{dx}x-\int\frac{x\,dx}{x^2+1}=\ln|x|-\frac12\ln(x^2+1)+C.$$

**Answer.** $\ln|x|-\dfrac12\ln(x^2+1)+C$.
:::

:::exercise Applied
A new product sells at a rate of $s'(t)=50t\,e^{-0.1t}$ units per week, where $t$ is the number of weeks since launch, and $s(0)=0$. Find the total number sold, $s(t)$, and say what it approaches as time goes on.

::hint
**What you need:** integration by parts with $u=t$, $dv=e^{-0.1t}dt$; the limit $te^{-0.1t}\to0$.

**Steps:**
1. Find $\displaystyle\int te^{-0.1t}dt$.
2. Use $s(0)=0$ to find the constant, then let $t\to+\infty$.

::solution
With $u=t$, $dv=e^{-0.1t}dt$, we have $v=-10e^{-0.1t}$:
$$\int te^{-0.1t}\,dt=-10te^{-0.1t}+10\int e^{-0.1t}\,dt=-10te^{-0.1t}-100e^{-0.1t}+C.$$
So $s(t)=50\left(-10t-100\right)e^{-0.1t}+C=-500(t+10)e^{-0.1t}+C$.

From $s(0)=-5000+C=0$ we get $C=5000$, so
$$s(t)=5000-500(t+10)e^{-0.1t}.$$

As $t\to+\infty$, the exponential beats the polynomial, so $(t+10)e^{-0.1t}\to0$ and $s(t)\to5000$.

Therefore total sales approach $5000$ units. After $20$ weeks the total is about $2970$ units, under $60\%$ of that ceiling.

**Answer.** $s(t)=5000-500(t+10)e^{-0.1t}$; it approaches $5000$ units.
:::

:::exercise Challenge
Let $I_n=\displaystyle\int\sin^nx\,dx$ for $n\geq2$. Prove the reduction formula
$$I_n=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}I_{n-2},$$
then use it to find $I_3$ again.

::hint
**What you need:** integration by parts with $u=\sin^{n-1}x$, $dv=\sin x\,dx$; $\cos^2x=1-\sin^2x$.

**Steps:**
1. Integrate by parts once, then replace $\cos^2x$ by $1-\sin^2x$.
2. Collect $I_n$ on one side.

::solution
Let $u=\sin^{n-1}x$, $dv=\sin x\,dx$, so $du=(n-1)\sin^{n-2}x\cos x\,dx$ and $v=-\cos x$. Then
$$I_n=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\cos^2x\,dx.$$
Replacing $\cos^2x$ by $1-\sin^2x$, the last integral is $I_{n-2}-I_n$. So
$$I_n=-\sin^{n-1}x\cos x+(n-1)I_{n-2}-(n-1)I_n,$$
and rearranging gives $nI_n=-\sin^{n-1}x\cos x+(n-1)I_{n-2}$, which is the formula.

For $n=3$, using $I_1=-\cos x+C$,
$$I_3=-\frac{\sin^2x\cos x}{3}-\frac23\cos x+C.$$
Replacing $\sin^2x$ by $1-\cos^2x$ gives $I_3=-\cos x+\dfrac{\cos^3x}{3}+C$, matching the result in the lesson.

**Answer.** Proved; $I_3=-\cos x+\dfrac{\cos^3x}{3}+C$.
:::

## Mini test

:::quiz
::mc NB
$\displaystyle\int\frac{dx}{1+x^2}$ equals
A. $\ln(1+x^2)+C$.
B. $\arcsin x+C$.
C. $\arctan x+C$.
D. $\dfrac{1}{2x}\ln(1+x^2)+C$.
::key C
$(\arctan x)'=\frac{1}{1+x^2}$. Option A has derivative $\frac{2x}{1+x^2}$.

::mc TH
$\displaystyle\int xe^x\,dx$ equals
A. $(x-1)e^x+C$.
B. $xe^x+C$.
C. $\dfrac{x^2}{2}e^x+C$.
D. $(x+1)e^x+C$.
::key A
By parts: $xe^x-\int e^xdx=(x-1)e^x+C$. Option D has derivative $(x+2)e^x$.

::mc TH
$\displaystyle\int\frac{dx}{x^2-1}$ equals
A. $\arctan x+C$.
B. $\ln|x^2-1|+C$.
C. $\dfrac12\ln\left|\dfrac{x+1}{x-1}\right|+C$.
D. $\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C$.
::key D
$\frac{1}{x^2-1}=\frac12\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$. Option C has the wrong sign.

::mc VD
$\displaystyle\int\ln x\,dx$ equals
A. $\dfrac1x+C$.
B. $x\ln x-x+C$.
C. $x\ln x+C$.
D. $\dfrac{\ln^2x}{2}+C$.
::key B
By parts with $u=\ln x$, $dv=dx$: $x\ln x-\int x\cdot\frac1x\,dx=x\ln x-x+C$.

::tf NB TH TH VD
Consider $\displaystyle\int\frac{dx}{x(x+1)}$ for $x>0$. Decide whether each statement is true or false:
a) The integral equals $\ln|x(x+1)|+C$.
b) $\dfrac{1}{x(x+1)}=\dfrac1x-\dfrac{1}{x+1}$.
c) $F(x)=\ln\dfrac{x}{x+1}$ is an antiderivative.
d) $F(x)=\ln\dfrac{x}{x+1}$ is decreasing on $(0,+\infty)$.
::key F T T F
a) False: that is an antiderivative of $\frac{2x+1}{x(x+1)}$. b) True. c) True: it follows from b). d) False: $F'(x)=\frac{1}{x(x+1)}>0$, so $F$ is increasing.

::sa TH
Let $F$ be the antiderivative of $f(x)=2xe^{x^2}$ with $F(0)=1$. Find $F(1)$ (to two decimal places).
::key 2.72
Let $u=x^2$: $F(x)=e^{x^2}+C$, and $F(0)=1$ gives $C=0$, so $F(1)=e\approx2.72$.

::sa VD
A ball is thrown straight up from a height of $1.5$ m with velocity $v(t)=20-10t$ (m/s). The height $h(t)$ is an antiderivative of $v(t)$. What is the greatest height the ball reaches, in metres?
::key 21.5
$h(t)=1.5+20t-5t^2$. $h'(t)=0$ when $t=2$, and $h(2)=1.5+40-20=21.5$ m.
:::
