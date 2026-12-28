---
title: Continuous random variables
description: Density functions, distribution functions, probabilities on intervals as integrals, and the mean, variance, median and quantiles of continuous variables.
minutes: 55
---

:::goals
- Understand the probability density function and why a continuous variable has probability $0$ at each point.
- Move between the density and the distribution function by integrating and differentiating.
- Compute the mean, variance, median and quantiles with integrals.
- Recognise and avoid the usual traps: finding constants, divergent integrals, wrong limits.
:::

A student's height, the wait for a bus or the lifetime of a light bulb can take **any** value in an interval, not just a few separate values. For such quantities a distribution table no longer works: there are infinitely many values, and the probability of hitting one exact value, say a height of exactly $170.000\ldots$ cm, is $0$.

The distribution table is replaced by a **density function**, and the sum by an **integral**. This is where Calculus 1 pays off: every formula of the previous lesson keeps its shape, with $\sum$ simply turned into $\int$. If you are comfortable with integrals, this lesson will feel light.

:::note This lesson in the syllabus
Matches the part on continuous random variables in chapter 2 of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Densities and distribution functions

A random variable $X$ is **continuous** if there is a function $f(x)\geq0$, the **probability density function**, such that for all $a<b$:
$$P(a<X<b)=\int_a^bf(x)\,dx.$$
A density always satisfies
$$f(x)\geq0,\qquad\int_{-\infty}^{+\infty}f(x)\,dx=1.$$
Geometrically, a probability is an **area** under the graph of $f$. It follows that $P(X=a)=\int_a^af=0$ for every $a$, so for continuous variables the signs $<$ and $\leq$ in probabilities can be swapped freely.

Note that $f(x)$ is not a probability and can exceed $1$. It is a "density": $f(x)\,\Delta x$ approximates the probability that $X$ falls in a small interval of length $\Delta x$ around $x$.

The **distribution function** $F(x)=P(X<x)$ is linked to $f$ by
$$F(x)=\int_{-\infty}^xf(t)\,dt,\qquad f(x)=F'(x).$$
$F$ is continuous and non-decreasing, rising from $0$ (as $x\to-\infty$) to $1$ (as $x\to+\infty$).

:::example Finding a constant and an interval probability
A random variable $X$ has density $f(x)=kx^2$ for $0\leq x\leq3$, and $f(x)=0$ outside. Find $k$, then $P(1<X<2)$ and the distribution function $F(x)$.

**Solution.** The total area is $1$:
$$\int_0^3kx^2\,dx=k\cdot\frac{27}3=9k=1\implies k=\frac19.$$
The interval probability:
$$P(1<X<2)=\int_1^2\frac{x^2}9\,dx=\frac{8-1}{27}=\frac7{27}\approx0.259.$$
The distribution function: for $0\leq x\leq3$, $F(x)=\int_0^x\frac{t^2}9\,dt=\frac{x^3}{27}$. So
$$F(x)=\begin{cases}0,&x<0\\\dfrac{x^3}{27},&0\leq x\leq3\\1,&x>3\end{cases}$$
Check: $F(2)-F(1)=\frac{8-1}{27}$, matching the integral above.
:::

:::graph The density $f(x)=\dfrac{x^2}9$ on $[0, 3]$; the shaded area is $P(1<X<2)=\dfrac7{27}$
alt: A parabola rising from the origin to the point (3, 1), equal to 0 outside the interval from 0 to 3; the area under the curve between x = 1 and x = 2 is shaded
x: -0.5..3.8
y: -0.1..1.15
plot: x^2/9 ; 0..3
segment: (-0.5, 0) (0, 0)
segment: (3, 1) (3, 0)
segment: (3, 0) (3.8, 0)
fill: x^2/9 ; 0 ; 1..2
:::

## Mean, variance, median

Every definition for discrete variables carries over to continuous ones by turning sums into integrals:
$$E(X)=\int_{-\infty}^{+\infty}x f(x)\,dx,\qquad E\big(g(X)\big)=\int_{-\infty}^{+\infty}g(x)f(x)\,dx,$$
$$V(X)=E\left(X^2\right)-\big(E(X)\big)^2.$$
The properties $E(aX+b)=aE(X)+b$ and $V(aX+b)=a^2V(X)$ still hold. One thing is new: the integral may **diverge**, and then the mean or variance does not exist.

The **median** $m$ splits the probability in half: $F(m)=\frac12$, that is $\int_{-\infty}^mf=\frac12$. More generally, the **quantile of level $\alpha$** is the number $x_\alpha$ with $F(x_\alpha)=\alpha$; the median is the quantile of level $0.5$. The **mode** is where $f$ has its maximum.

:::example Mean and variance by integration
$X$ has density $f(x)=2x$ on $[0, 1]$ (and $0$ outside). Find $E(X)$, $V(X)$ and the median.

**Solution.**
$$E(X)=\int_0^1x\cdot2x\,dx=\frac23,\qquad E\left(X^2\right)=\int_0^1x^2\cdot2x\,dx=\frac12.$$
Hence $V(X)=\frac12-\frac49=\frac1{18}$ and $\sigma(X)=\frac1{\sqrt{18}}\approx0.236$.

Median: $F(x)=x^2$ on $[0, 1]$, so $m^2=\frac12$, $m=\frac1{\sqrt2}\approx0.707$.

So $E(X)=\frac23$, $V(X)=\frac1{18}$ and the median is about $0.707$. Notice that the median is a little larger than the mean, because the density piles up on the right: most of the probability is near $1$.
:::

:::example The lifetime of a light bulb
The lifetime (hours) of a type of bulb has density $f(x)=0.001e^{-0.001x}$ for $x\geq0$. Find the probability that a bulb lasts more than $1000$ hours, and the median lifetime.

**Solution.** The distribution function is $F(x)=\int_0^x0.001e^{-0.001t}\,dt=1-e^{-0.001x}$. Hence
$$P(X>1000)=1-F(1000)=e^{-1}\approx0.368.$$
Median: $1-e^{-0.001m}=\frac12\iff m=1000\ln2\approx693$ hours.

So only about $37\%$ of bulbs last beyond $1000$ hours, and half fail before about $693$ hours. In the lesson on common distributions you will see that the mean of this distribution is $1000$ hours: the mean exceeds the median because a few very long-lived bulbs pull the average up.
:::

## Common exam question types

A continuous random variable question on an exam is almost an integration exercise. Most mistakes come from the limits: densities are often given piecewise, so the interval you need must be cut along those pieces.

| Type | How to spot it | What to do |
|---|---|---|
| A constant in $f$ | "$f(x)=k\cdot\ldots$", "find $k$" | solve $\int f=1$ and check $f\geq0$ |
| A constant in $F$ | a piecewise $F$ with an unknown | use continuity of $F$ at the joins and $F(+\infty)=1$ |
| An interval probability | $P(a<X<b)$ | $F(b)-F(a)$, or integrate $f$ over the part of $(a,b)$ where $f>0$ |
| From $f$ to $F$ and back | "find the distribution function", "find the density" | integrate from $-\infty$; or differentiate |
| Mean and variance | "find $E(X)$, $V(X)$" | integrate; remember to check convergence |
| Median, quantiles | "find $m$ with $P(X<m)=\frac12$" | solve $F(m)=\alpha$ |

:::example A constant in the distribution function (exam style)
A continuous random variable $X$ has distribution function
$$F(x)=\begin{cases}0,&x\leq0\\ax^2,&0<x\leq2\\1,&x>2\end{cases}$$
Find $a$, the density $f(x)$, $P(1<X<3)$ and $E(X)$.

**Solution.** $X$ is continuous, so $F$ is continuous at $x=2$: $a\cdot4=1$, that is $a=\frac14$.

The density is $f(x)=F'(x)=\frac x2$ on $(0, 2)$ and $0$ outside.

$P(1<X<3)=F(3)-F(1)=1-\frac14=\frac34$. The limit $3$ lies outside $[0, 2]$, but with $F$ you need not worry about cutting the limits.

$E(X)=\int_0^2x\cdot\frac x2\,dx=\frac{8}{6}=\frac43$.

So $a=\frac14$, $f(x)=\frac x2$ on $(0, 2)$, $P(1<X<3)=\frac34$ and $E(X)=\frac43$.
:::

:::example When the mean does not exist (exam style)
$X$ has density $f(x)=\dfrac{k}{1+x^2}$ for all $x\in\mathbb R$. Find $k$, compute $P(X>1)$, and show that $X$ has no mean.

**Solution.** $\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}=\pi$, so $k=\frac1\pi$.

$P(X>1)=\frac1\pi\int_1^{+\infty}\frac{dx}{1+x^2}=\frac1\pi\left(\frac\pi2-\frac\pi4\right)=\frac14$.

The mean: $\int_0^{+\infty}\frac{x}{\pi(1+x^2)}\,dx=\lim_{b\to+\infty}\frac{\ln(1+b^2)}{2\pi}=+\infty$, and the part over $(-\infty,0)$ is $-\infty$. The integral $\int x f(x)\,dx$ is not absolutely convergent, so the mean does not exist.

This is the Cauchy distribution. Its graph looks very much like the bell of the normal distribution, but its tails are so heavy that the average of observations never settles down. The lesson: before computing a mean, make sure the integral converges.
:::

## Key terms

:::terms
- continuous random variable | biến ngẫu nhiên liên tục
- probability density function | hàm mật độ xác suất
- cumulative distribution function | hàm phân phối
- median | trung vị
- quantile | phân vị
- the mean does not exist | kì vọng không tồn tại
- Cauchy distribution | phân phối Cauchy
:::

## Summary

- $P(a<X<b)=\int_a^bf$; $f\geq0$, $\int f=1$; $P(X=a)=0$.
- $F(x)=\int_{-\infty}^xf$, $f=F'$; $P(a<X<b)=F(b)-F(a)$.
- $E(X)=\int xf$; $V(X)=E\left(X^2\right)-(EX)^2$; the integrals must converge.
- Median: $F(m)=\frac12$; quantile of level $\alpha$: $F(x_\alpha)=\alpha$.

## Practice

Before each integral, sketch $f$ and mark where it is positive. That small sketch helps you pick the right limits and avoids most mistakes.

:::exercise
$X$ has density $f(x)=k\left(1-x^2\right)$ on $[-1, 1]$ and $0$ outside. Find $k$ and $P\left(X>\frac12\right)$.

::hint
**What you need:** $\int f=1$; a probability is an integral of $f$.

**Steps:**
1. $\int_{-1}^1\left(1-x^2\right)dx=\frac43$.
2. Compute $\int_{1/2}^1k\left(1-x^2\right)dx$.

::solution
$\frac43k=1$, so $k=\frac34$. Hence
$$P\left(X>\frac12\right)=\frac34\int_{1/2}^1\left(1-x^2\right)dx=\frac34\left[x-\frac{x^3}3\right]_{1/2}^1=\frac34\left(\frac23-\frac{11}{24}\right)=\frac34\cdot\frac5{24}=\frac5{32}.$$

**Answer.** $k=\dfrac34$; $\dfrac5{32}$.
:::

:::exercise
$X$ has density $f(x)=3x^2$ on $[0, 1]$. Find $E(X)$ and $V(X)$.

::hint
**What you need:** $E(X)=\int xf$, $E\left(X^2\right)=\int x^2f$.

**Steps:**
1. Compute the two integrals over $[0, 1]$.
2. $V=E\left(X^2\right)-(EX)^2$.

::solution
$E(X)=\int_0^13x^3\,dx=\frac34$; $E\left(X^2\right)=\int_0^13x^4\,dx=\frac35$; $V(X)=\frac35-\frac9{16}=\frac3{80}$.

**Answer.** $\dfrac34$; $\dfrac3{80}$.
:::

:::exercise
$X$ has density $f(x)=2e^{-2x}$ for $x>0$. Find the distribution function and $P(X>1)$.

::hint
**What you need:** $F(x)=\int_0^xf$ for $x>0$.

**Steps:**
1. Compute $\int_0^x2e^{-2t}\,dt$.
2. $P(X>1)=1-F(1)$.

::solution
$F(x)=1-e^{-2x}$ for $x>0$ and $F(x)=0$ for $x\leq0$. Hence $P(X>1)=e^{-2}\approx0.135$.

**Answer.** $F(x)=1-e^{-2x}$ ($x>0$); $e^{-2}$.
:::

:::exercise
$X$ has distribution function $F(x)=1-\dfrac1{x^2}$ for $x\geq1$ and $F(x)=0$ for $x<1$. Find the density, compute $E(X)$, and say whether $V(X)$ exists.

::hint
**What you need:** $f=F'$; check the convergence of the improper integrals.

**Steps:**
1. $f(x)=\frac2{x^3}$ for $x\geq1$.
2. Compute $\int_1^{+\infty}x\cdot\frac2{x^3}dx$ and $\int_1^{+\infty}x^2\cdot\frac2{x^3}dx$.

::solution
$f(x)=\frac2{x^3}$ for $x\geq1$. $E(X)=\int_1^{+\infty}\frac2{x^2}\,dx=2$. But $E\left(X^2\right)=\int_1^{+\infty}\frac2x\,dx=+\infty$, so the variance does not exist (it is infinite).

**Answer.** $E(X)=2$; $V(X)$ does not exist.
:::

:::exercise
$X$ has density $f(x)=ax+b$ on $[0, 1]$ and $E(X)=0.6$. Find $a$ and $b$.

::hint
**What you need:** the two conditions $\int f=1$ and $\int xf=0.6$ give a system of two equations.

**Steps:**
1. $\frac a2+b=1$.
2. $\frac a3+\frac b2=0.6$.

::solution
From the first equation, $b=1-\frac a2$. Substituting: $\frac a3+\frac12-\frac a4=0.6$, so $\frac a{12}=0.1$, giving $a=1.2$ and $b=0.4$. Check that $f(x)=1.2x+0.4\geq0$ on $[0, 1]$: it is.

**Answer.** $a=1.2$; $b=0.4$.
:::

:::exercise
$X$ has density $f(x)=2x$ on $[0, 1]$. Find the quantile of level $0.9$, the number $x_{0.9}$ with $P\left(X<x_{0.9}\right)=0.9$.

::hint
**What you need:** $F(x)=x^2$ on $[0, 1]$.

**Steps:**
1. Solve $x^2=0.9$.
2. Take the root in $[0, 1]$.

::solution
$x_{0.9}=\sqrt{0.9}\approx0.949$.

**Answer.** About $0.949$.
:::

:::exercise
The service time (minutes) of a customer at a counter has density $f(x)=0.5e^{-0.5x}$ for $x>0$. Given that a customer has been served for $1$ minute without finishing, find the probability that they need more than $2$ further minutes.

::hint
**What you need:** conditional probability; $P(X>x)=e^{-0.5x}$.

**Steps:**
1. Find $P(X>3\mid X>1)=\frac{P(X>3)}{P(X>1)}$.
2. Compare with $P(X>2)$.

::solution
$$P(X>3\mid X>1)=\frac{e^{-1.5}}{e^{-0.5}}=e^{-1}\approx0.368=P(X>2).$$
This distribution "has no memory": time already spent does not affect the time still to come. We will meet this property again with the exponential distribution.

**Answer.** $e^{-1}\approx0.368$.
:::

:::exercise
A random variable $X$ has the uniform density $f(x)=1$ on $[0, 1]$. Find its standard deviation $\sigma$, then $P\big(|X-E(X)|<\sigma\big)$.

::hint
**What you need:** $E(X)=\frac12$, $E\left(X^2\right)=\frac13$.

**Steps:**
1. $V=\frac13-\frac14=\frac1{12}$.
2. The interval $\left(\frac12-\sigma,\frac12+\sigma\right)$ lies inside $[0, 1]$ and has length $2\sigma$.

::solution
$\sigma=\frac1{\sqrt{12}}\approx0.289$. Hence $P\big(|X-0.5|<\sigma\big)=2\sigma\approx0.577$.

**Answer.** $\sigma\approx0.289$; probability about $0.577$.
:::

:::exercise Applied
The time (minutes) a caller waits for a call-centre agent has density $f(x)=\frac14e^{-x/4}$ for $x>0$. The company promises waits of at most $10$ minutes. Find the share of callers who wait longer than promised. The company wants to change its promise to "$95\%$ of callers are answered within $t$ minutes". Find $t$.

::hint
**What you need:** $P(X>x)=e^{-x/4}$; the quantile of level $0.95$.

**Steps:**
1. $P(X>10)=e^{-2.5}$.
2. Solve $e^{-t/4}=0.05$.

::solution
$P(X>10)=e^{-2.5}\approx0.082$, so about $8.2\%$ of callers wait more than $10$ minutes.

$e^{-t/4}=0.05\iff t=4\ln20\approx11.98$. A sensible promise is "$95\%$ of callers are answered within $12$ minutes".

**Answer.** About $8.2\%$; $t\approx12$ minutes.
:::

:::exercise Challenge
Let $X\geq0$ be a continuous random variable with density $f$ and a finite mean. Prove that $E(X)=\int_0^{+\infty}P(X>x)\,dx$. Use it to find $E(X)$ when $P(X>x)=e^{-\lambda x}$, $\lambda>0$.

::hint
**What you need:** swap the order of integration over the region $0<x<t$.

**Steps:**
1. Write $P(X>x)=\int_x^{+\infty}f(t)\,dt$.
2. Swap: $\int_0^{+\infty}\int_x^{+\infty}f(t)\,dt\,dx=\int_0^{+\infty}f(t)\int_0^tdx\,dt$.

::solution
$$\int_0^{+\infty}P(X>x)\,dx=\int_0^{+\infty}\int_x^{+\infty}f(t)\,dt\,dx=\int_0^{+\infty}f(t)\left(\int_0^tdx\right)dt=\int_0^{+\infty}tf(t)\,dt=E(X).$$
Applying it: $E(X)=\int_0^{+\infty}e^{-\lambda x}\,dx=\frac1\lambda$. For the bulbs in the lifetime example, $\lambda=0.001$, so the mean lifetime is $1000$ hours.

**Answer.** Proved; $E(X)=\dfrac1\lambda$.
:::

## Mini test

:::quiz
::mc NB
For a continuous random variable $X$, $P(X=2)$ equals
A. $f(2)$.
B. $F(2)$.
C. $0$.
D. $\frac12$.
::key C
The probability at a point is an integral over an interval of length $0$, so it is $0$.

::mc TH
$f(x)=kx$ on $[0, 2]$ is a density when $k$ equals
A. $\dfrac12$.
B. $2$.
C. $\dfrac14$.
D. $1$.
::key A
$\int_0^2kx\,dx=2k=1$.

::mc TH
$X$ has distribution function $F(x)=x^3$ on $[0, 1]$. Its density on $(0, 1)$ is
A. $x^3$.
B. $3x^2$.
C. $\dfrac{x^4}4$.
D. $x^2$.
::key B
$f=F'=3x^2$.

::mc VD
$X$ has density $f(x)=\frac12$ on $[0, 2]$. $V(X)$ equals
A. $\dfrac13$.
B. $\dfrac12$.
C. $1$.
D. $\dfrac43$.
::key A
$E(X)=1$, $E\left(X^2\right)=\int_0^2\frac{x^2}2dx=\frac43$, $V=\frac43-1=\frac13$.

::tf NB TH TH VD
$X$ has density $f(x)=\frac{3}{8}x^2$ on $[0, 2]$ and $0$ outside. Decide whether each statement is true or false:
a) $\int_0^2f(x)\,dx=1$.
b) $P(X<1)=\frac18$.
c) $E(X)=1$.
d) The median of $X$ exceeds $1.5$.
::key T T F T
a) True: $\frac38\cdot\frac83=1$. b) True: $\frac38\cdot\frac13=\frac18$. c) False: $E(X)=\frac38\int_0^2x^3dx=\frac38\cdot4=1.5$. d) True: $F(x)=\frac{x^3}8=\frac12$ gives $m=\sqrt[3]4\approx1.587$.

::sa TH
$X$ has density $f(x)=e^{-x}$ for $x>0$. Find $P(X<2)$ (to two decimal places).
::key 0.86
$1-e^{-2}\approx0.86$.

::sa VD
$X$ has density $f(x)=\frac{3}{2}\sqrt x$ on $[0, 1]$. Find $E(X)$.
::key 0.6
$E(X)=\frac32\int_0^1x^{3/2}dx=\frac32\cdot\frac25=0.6$.
:::
