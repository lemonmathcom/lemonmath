---
title: Integrals depending on a parameter
description: Continuity, differentiation and integration of integrals depending on a parameter, the Leibniz rule with variable limits, and the gamma and beta functions.
minutes: 50
---

:::goals
- Know when you may move a limit, a derivative or an integral "through the integral sign".
- Use the Leibniz rule to differentiate an integral whose limits depend on the parameter.
- Evaluate hard integrals by introducing a parameter and differentiating with respect to it.
- Know the gamma and beta functions and use them to evaluate a familiar class of integrals quickly.
:::

Some integrals defeat every method from Calculus 1, for example $\int_0^1\frac{x^3-x}{\ln x}dx$. The trick of the physicist Richard Feynman, who loved using it as a student, is this: replace a number by a parameter $a$, regard the integral as a function $I(a)$, and differentiate with respect to $a$. The new integral is often much easier, and then you just integrate back.

This lesson gives you the rigorous basis for the trick: when you may swap a derivative with an integral, and what to watch out for when the limits change too. The last part introduces the gamma and beta functions, two "named integrals" you will meet again in Probability and Statistics, Physics and Engineering.

:::note This lesson in the syllabus
Matches chapter 3 (integrals depending on a parameter) of Calculus 2 at Hanoi University of Science and Technology; at MIT, the technique appears in 18.01 and 18.02 as the Leibniz rule.
:::

## Definite integrals depending on a parameter

Consider $I(y)=\displaystyle\int_a^bf(x,y)\,dx$, where $y$ is a parameter.

:::theorem Three basic properties
Suppose $f$ is continuous on the rectangle $[a, b]\times[c, d]$. Then:
1. $I(y)$ is continuous on $[c, d]$; in particular $\lim\limits_{y\to y_0}\int_a^bf(x,y)\,dx=\int_a^bf(x,y_0)\,dx$.
2. $\displaystyle\int_c^dI(y)\,dy=\int_a^b\left(\int_c^df(x,y)\,dy\right)dx$ (reversing the order of integration).
3. If moreover $f'_y$ is continuous, then $I'(y)=\displaystyle\int_a^bf'_y(x,y)\,dx$ (differentiation under the integral sign).
:::

:::example Moving a limit through the integral sign
Compute $\displaystyle\lim_{y\to0}\int_0^1\sqrt{x^2+y^2}\,dx$.

**Solution.** The function $\sqrt{x^2+y^2}$ is continuous on $[0, 1]\times[-1, 1]$, so we may move the limit inside:
$$\lim_{y\to0}\int_0^1\sqrt{x^2+y^2}\,dx=\int_0^1x\,dx=\frac12.$$
:::

:::example The parameter trick
Compute $I(a)=\displaystyle\int_0^1\frac{x^a-1}{\ln x}\,dx$ for $a>-1$.

**Solution.** Differentiate with respect to $a$: $\frac{\partial}{\partial a}\frac{x^a-1}{\ln x}=x^a$, so
$$I'(a)=\int_0^1x^a\,dx=\frac1{a+1}.$$
Hence $I(a)=\ln(a+1)+C$. Since $I(0)=0$, $C=0$, and $I(a)=\ln(a+1)$.

An integral with no elementary antiderivative has been solved with one derivative and one simple antiderivative.
:::

## Limits depending on the parameter: the Leibniz rule

:::theorem The Leibniz rule
If $f$ and $f'_y$ are continuous and $a(y)$, $b(y)$ are differentiable, then $F(y)=\displaystyle\int_{a(y)}^{b(y)}f(x,y)\,dx$ is differentiable and
$$F'(y)=\int_{a(y)}^{b(y)}f'_y(x,y)\,dx+f\big(b(y),y\big)\,b'(y)-f\big(a(y),y\big)\,a'(y).$$
:::

The formula has two parts: the change due to the integrand (the first term), and the change due to the moving limits (the last two terms, exactly as in the fundamental theorem of calculus).

:::example Differentiating an integral with variable limits
Find $F'(y)$ for $F(y)=\displaystyle\int_y^{y^2}\frac{\sin(xy)}x\,dx$, $y>0$.

**Solution.** $f'_y=\cos(xy)$, so the first term is $\int_y^{y^2}\cos(xy)\,dx=\frac{\sin\left(y^3\right)-\sin\left(y^2\right)}y$. The two limit terms:
$$\frac{\sin\left(y^3\right)}{y^2}\cdot2y-\frac{\sin\left(y^2\right)}{y}\cdot1=\frac{2\sin\left(y^3\right)-\sin\left(y^2\right)}y.$$
Adding:
$$F'(y)=\frac{3\sin\left(y^3\right)-2\sin\left(y^2\right)}y.$$
:::

## Improper integrals depending on a parameter

For an integral over an infinite interval, $I(y)=\int_a^{+\infty}f(x,y)\,dx$, the three properties above still hold if the integral **converges uniformly**. A commonly used sufficient condition is the Weierstrass test: if $\lvert f(x,y)\rvert\leq g(x)$ for all $y$ and $\int_a^{+\infty}g(x)\,dx$ converges, then $I(y)$ converges uniformly.

:::example The Fourier transform of a Gaussian
Compute $I(a)=\displaystyle\int_0^{+\infty}e^{-x^2}\cos(ax)\,dx$, given $\int_0^{+\infty}e^{-x^2}dx=\frac{\sqrt\pi}2$.

**Solution.** Since $\lvert xe^{-x^2}\sin(ax)\rvert\leq xe^{-x^2}$ and the integral of this function converges, we may differentiate under the integral sign:
$$I'(a)=-\int_0^{+\infty}xe^{-x^2}\sin(ax)\,dx.$$
Integrating by parts with $u=\sin(ax)$, $dv=xe^{-x^2}dx$ gives $I'(a)=-\frac a2I(a)$. Solving this differential equation: $I(a)=I(0)e^{-a^2/4}=\frac{\sqrt\pi}2e^{-a^2/4}$.

The result says that the Fourier transform of a Gaussian is again a Gaussian, a fundamental fact in signal processing.
:::

## The gamma and beta functions

:::definition The gamma and beta functions
For $p,q>0$:
$$\Gamma(p)=\int_0^{+\infty}x^{p-1}e^{-x}\,dx,\qquad B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}\,dx.$$
:::

Properties to remember:

- $\Gamma(p+1)=p\,\Gamma(p)$, $\Gamma(1)=1$, so $\Gamma(n+1)=n!$.
- $\Gamma\left(\frac12\right)=\sqrt\pi$, hence $\Gamma\left(\frac32\right)=\frac{\sqrt\pi}2$, $\Gamma\left(\frac52\right)=\frac{3\sqrt\pi}4$.
- $B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$.
- $\displaystyle\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.
- $\displaystyle\int_0^{+\infty}\frac{t^{p-1}}{1+t}\,dt=B(p,1-p)=\frac{\pi}{\sin p\pi}$ for $0<p<1$.

:::example Quick evaluation with gamma and beta
Compute a) $\displaystyle\int_0^{+\infty}x^4e^{-x}dx$; b) $\displaystyle\int_0^{+\infty}x^2e^{-x^2}dx$; c) $\displaystyle\int_0^1x^2(1-x)^3dx$; d) $\displaystyle\int_0^{\pi/2}\sin^4x\cos^2x\,dx$.

**Solution.** a) $\Gamma(5)=4!=24$.

b) Put $t=x^2$: $x=t^{1/2}$, $dx=\frac12t^{-1/2}dt$, and the integral becomes $\frac12\int_0^{+\infty}t^{1/2}e^{-t}dt=\frac12\Gamma\left(\frac32\right)=\frac{\sqrt\pi}4$.

c) $B(3, 4)=\frac{2!\cdot3!}{6!}=\frac{12}{720}=\frac1{60}$.

d) $2p-1=4$, $2q-1=2$ give $p=\frac52$, $q=\frac32$:
$$\frac12B\left(\frac52, \frac32\right)=\frac12\cdot\frac{\frac{3\sqrt\pi}4\cdot\frac{\sqrt\pi}2}{3!}=\frac\pi{32}.$$
:::

## Common exam question types

A question on integrals depending on a parameter is usually worth $1$ to $1.5$ marks. Examiners like to choose an integral that "cannot be computed directly", so the signs are $\ln x$ in the denominator, $\frac{\sin x}x$, or $e^{-x^2}$ together with another function.

| Type | How to spot it | Method |
|---|---|---|
| Limit | $\lim_{y\to y_0}\int_a^bf(x,y)\,dx$ | check $f$ is continuous, move the limit inside |
| Derivative, fixed limits | "prove it is differentiable", "find $I'(y)$" | $I'=\int f'_y$ |
| Derivative, variable limits | the limits contain $y$ | the Leibniz rule, all three terms |
| Evaluating an integral via a parameter | $\frac{x^a-x^b}{\ln x}$, $\frac{\arctan(ax)}{x(1+x^2)}$ | differentiate in the parameter, integrate back, find the constant |
| Gamma function | $\int_0^{+\infty}x^me^{-x^n}dx$ | put $t=x^n$ |
| Beta function | $\int_0^1x^m(1-x)^ndx$, $\int_0^{\pi/2}\sin^m\cos^n$, $\int_0^{+\infty}\frac{dx}{1+x^n}$ | reduce to $B(p,q)$, then to gamma |

:::example An integral with $\ln x$ in the denominator (exam)
Compute $\displaystyle\int_0^1\frac{x^3-x}{\ln x}\,dx$.

**Solution.** Write $\frac{x^3-x}{\ln x}=\frac{x^3-1}{\ln x}-\frac{x-1}{\ln x}$ and use the result $I(a)=\ln(a+1)$ above:
$$\int_0^1\frac{x^3-x}{\ln x}\,dx=I(3)-I(1)=\ln4-\ln2=\ln2.$$
In an exam, you should show the computation of $I'(a)$ and of the constant again, not just quote the result.
:::

:::example An integral reduced to the beta function (exam)
Compute $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^4}$.

**Solution.** Put $t=x^4$: $x=t^{1/4}$, $dx=\frac14t^{-3/4}dt$. Then
$$\int_0^{+\infty}\frac{dx}{1+x^4}=\frac14\int_0^{+\infty}\frac{t^{-3/4}}{1+t}\,dt=\frac14B\left(\frac14, \frac34\right)=\frac14\cdot\frac{\pi}{\sin\frac\pi4}=\frac{\pi}{2\sqrt2}.$$
:::

## Key terms

:::terms
- tích phân phụ thuộc tham số | integral depending on a parameter
- đạo hàm qua dấu tích phân | differentiation under the integral sign
- quy tắc Leibniz | Leibniz integral rule
- hội tụ đều | uniform convergence
- tiêu chuẩn Weierstrass | Weierstrass M-test
- hàm Gamma | gamma function
- hàm Beta | beta function
- biến đổi Fourier | Fourier transform
:::

## Summary

- $f$ continuous: limits and the order of integration may be swapped; with $f'_y$ continuous too: $I'(y)=\int_a^bf'_y\,dx$.
- Leibniz: $F'(y)=\int_{a(y)}^{b(y)}f'_y\,dx+f(b,y)b'-f(a,y)a'$.
- The parameter trick: differentiate in the parameter, compute the new integral, integrate back, find the constant from an easy value.
- $\Gamma(n+1)=n!$, $\Gamma\left(\frac12\right)=\sqrt\pi$, $B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$.
- $\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.

## Practice

When you differentiate under the integral sign, say why it is allowed (the function is continuous, or the integral converges uniformly). This step of reasoning is often marked separately.

:::exercise
Compute $\displaystyle\lim_{y\to0}\int_0^2x^2\cos(xy)\,dx$.

::hint
**What you need:** for a continuous function, the limit can be moved inside.

**Steps:**
1. Put $y=0$ under the integral sign.
2. Compute $\int_0^2x^2\,dx$.

::solution
$x^2\cos(xy)$ is continuous, so the limit equals $\int_0^2x^2\,dx=\frac83$.

**Answer.** $\frac83$.
:::

:::exercise
Let $F(y)=\displaystyle\int_0^1e^{xy}\,dx$. Find $F'(0)$ in two ways: by differentiating under the integral sign, and by computing $F(y)$ directly.

::hint
**What you need:** $F'(y)=\int_0^1xe^{xy}dx$.

**Steps:**
1. Way 1: putting $y=0$ gives $\int_0^1x\,dx$.
2. Way 2: $F(y)=\frac{e^y-1}y$; find the limit of the derivative.

::solution
Way 1: $F'(0)=\int_0^1x\,dx=\frac12$. Way 2: $F(y)=\frac{e^y-1}y=1+\frac y2+\frac{y^2}6+\dots$, so $F'(0)=\frac12$. The two agree, and way 1 is much quicker.

**Answer.** $\frac12$.
:::

:::exercise
Find $F'(y)$ for $F(y)=\displaystyle\int_y^{2y}e^{-x^2}\,dx$.

::hint
**What you need:** the Leibniz rule; here $f$ does not contain $y$.

**Steps:**
1. The first term is $0$.
2. The upper limit $2y$ has derivative $2$, the lower limit $y$ has derivative $1$.

::solution
$F'(y)=e^{-4y^2}\cdot2-e^{-y^2}\cdot1=2e^{-4y^2}-e^{-y^2}$.

**Answer.** $2e^{-4y^2}-e^{-y^2}$.
:::

:::exercise
Compute $\displaystyle\int_0^1\frac{x^4-1}{\ln x}\,dx$.

::hint
**What you need:** $I(a)=\int_0^1\frac{x^a-1}{\ln x}dx=\ln(a+1)$.

**Steps:**
1. Show again that $I'(a)=\frac1{a+1}$ and $I(0)=0$.
2. Put $a=4$.

::solution
$I(4)=\ln5$.

**Answer.** $\ln5$.
:::

:::exercise
Compute a) $\displaystyle\int_0^{+\infty}x^5e^{-x}dx$; b) $\displaystyle\int_0^{+\infty}x^3e^{-2x}dx$.

::hint
**What you need:** $\Gamma(n+1)=n!$; for $e^{-2x}$, put $t=2x$.

**Steps:**
1. a) $\Gamma(6)$.
2. b) $\int_0^{+\infty}\left(\frac t2\right)^3e^{-t}\frac{dt}2=\frac{\Gamma(4)}{2^4}$.

::solution
a) $5!=120$. b) $\frac6{16}=\frac38$.

**Answer.** a) $120$; b) $\frac38$.
:::

:::exercise
Compute $\Gamma\left(\frac52\right)$ and give its value to two decimal places.

::hint
**What you need:** $\Gamma(p+1)=p\,\Gamma(p)$, $\Gamma\left(\frac12\right)=\sqrt\pi$.

**Steps:**
1. $\Gamma\left(\frac52\right)=\frac32\Gamma\left(\frac32\right)$.
2. $\Gamma\left(\frac32\right)=\frac12\sqrt\pi$.

::solution
$\Gamma\left(\frac52\right)=\frac32\cdot\frac12\sqrt\pi=\frac{3\sqrt\pi}4\approx1.33$.

**Answer.** $\frac{3\sqrt\pi}4\approx1.33$.
:::

:::exercise
Compute $\displaystyle\int_0^1x^3(1-x)^4\,dx$ using the beta function.

::hint
**What you need:** $B(p,q)=\frac{(p-1)!(q-1)!}{(p+q-1)!}$ for positive integers $p,q$.

**Steps:**
1. $p=4$, $q=5$.
2. $\frac{3!\cdot4!}{8!}$.

::solution
$\frac{6\cdot24}{40320}=\frac1{280}$.

Expanding $(1-x)^4$ and integrating term by term gives the same result, but takes much longer.

**Answer.** $\frac1{280}$.
:::

:::exercise
Compute $\displaystyle\int_0^{\pi/2}\sin^6x\,dx$ using the beta function.

::hint
**What you need:** $2p-1=6$, $2q-1=0$.

**Steps:**
1. $p=\frac72$, $q=\frac12$.
2. $\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}8$, $\Gamma(4)=6$.

::solution
$$\frac12B\left(\frac72, \frac12\right)=\frac12\cdot\frac{\frac{15\sqrt\pi}8\cdot\sqrt\pi}{6}=\frac{5\pi}{32}.$$

**Answer.** $\frac{5\pi}{32}$.
:::

:::exercise Applied
The time (in minutes) to serve one customer at a counter is a random variable with density $f(x)=xe^{-x}$ for $x>0$. Use the gamma function to find the mean and standard deviation of the service time.

::hint
**What you need:** $E(X)=\int_0^{+\infty}xf(x)\,dx$, $E\left(X^2\right)=\int_0^{+\infty}x^2f(x)\,dx$.

**Steps:**
1. $E(X)=\Gamma(3)$, $E\left(X^2\right)=\Gamma(4)$.
2. $V(X)=E\left(X^2\right)-E(X)^2$.

::solution
$E(X)=\Gamma(3)=2$ minutes, $E\left(X^2\right)=\Gamma(4)=6$, so $V(X)=6-4=2$ and the standard deviation is $\sqrt2\approx1.41$ minutes.

This is called a gamma distribution; it describes the total time of two service steps in a row, each with an exponential distribution.

**Answer.** Mean $2$ minutes; standard deviation $\sqrt2$ minutes.
:::

:::exercise Challenge
For $a\geq0$, compute $I(a)=\displaystyle\int_0^{+\infty}e^{-x}\frac{\sin(ax)}x\,dx$.

::hint
**What you need:** differentiation under the integral sign, allowed because $\lvert e^{-x}\cos(ax)\rvert\leq e^{-x}$.

**Steps:**
1. $I'(a)=\int_0^{+\infty}e^{-x}\cos(ax)\,dx=\frac1{1+a^2}$.
2. $I(0)=0$.

::solution
$I'(a)=\frac1{1+a^2}$, so $I(a)=\arctan a+C$; from $I(0)=0$ we get $C=0$. So $I(a)=\arctan a$.

For $a=1$ this gives $\int_0^{+\infty}e^{-x}\frac{\sin x}x\,dx=\frac\pi4$, a result that would be hard to guess any other way.

**Answer.** $I(a)=\arctan a$.
:::

## Mini quiz

:::quiz
::mc NB
For a positive integer $n$, $\Gamma(n+1)$ equals
A. $(n+1)!$.
B. $n$.
C. $n!$.
D. $(n-1)!$.
::key C
From $\Gamma(p+1)=p\Gamma(p)$ and $\Gamma(1)=1$.

::mc TH
$\Gamma\left(\frac12\right)$ equals
A. $\sqrt\pi$.
B. $\frac{\sqrt\pi}2$.
C. $\pi$.
D. $1$.
::key A
The substitution $x=t^2$ reduces it to the Gaussian integral.

::mc TH
For $F(y)=\displaystyle\int_0^ye^{x^2}dx$, the derivative $F'(y)$ equals
A. $2ye^{y^2}$.
B. $e^{y^2}-1$.
C. $\int_0^y2xe^{x^2}dx$.
D. $e^{y^2}$.
::key D
The integrand does not contain $y$, so only the upper-limit term remains.

::mc VD
$\displaystyle\int_0^1x(1-x)^2\,dx$ equals
A. $\frac1{6}$.
B. $\frac1{12}$.
C. $\frac1{24}$.
D. $\frac1{4}$.
::key B
$B(2, 3)=\frac{1!\cdot2!}{4!}=\frac1{12}$.

::tf NB TH TH VD
Let $I(a)=\displaystyle\int_0^1x^a\,dx$ for $a>-1$. Decide whether each statement is true or false:
a) $I(a)=\frac1{a+1}$.
b) $I'(a)=\displaystyle\int_0^1x^a\ln x\,dx$.
c) $\displaystyle\int_0^1x\ln x\,dx=\frac14$.
d) $\displaystyle\int_0^1x^2\ln x\,dx=-\frac19$.
::key T T F T
a) True. b) True: $\frac{\partial}{\partial a}x^a=x^a\ln x$. c) False: $I'(1)=-\frac1{(1+1)^2}=-\frac14$. d) True: $I'(2)=-\frac19$.

::sa TH
Compute $\Gamma(4)$.
::key 6
$\Gamma(4)=3!=6$.

::sa VD
Compute $\displaystyle\int_0^{+\infty}x^3e^{-x/2}dx$.
::key 96
Put $t=\frac x2$: $2^4\Gamma(4)=16\cdot6=96$.
:::
