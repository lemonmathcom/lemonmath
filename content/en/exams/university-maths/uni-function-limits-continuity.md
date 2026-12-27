---
title: Limits of functions, infinitesimals and continuity
description: The ε–δ definition of a limit, quick limits with equivalent infinitesimals, the form 1^∞, types of discontinuity and theorems on continuous functions.
minutes: 50
---

:::goals
- Read and understand the definition of a limit of a function with $\varepsilon$ and $\delta$.
- Compute limits quickly with a table of equivalent infinitesimals, correctly and in the right places.
- Handle the indeterminate form $1^\infty$ with the formula $e^{\lim uv}$.
- Study continuity, classify discontinuities and use the intermediate value theorem.
:::

The function $f(x)=\dfrac{\sin x}{x}$ is not defined at $x=0$. Yet if you key in $x=0.1$, $0.01$, $0.001$ (in radians), you get $0.99833$, $0.99998$, $0.9999998$, numbers remarkably close to $1$. At school you learned that $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$. First year goes one step further: if near $0$ the value of $\sin x$ is "almost exactly" $x$, can we simply replace $\sin x$ with $x$ inside a limit calculation?

The answer is yes, if you do it in the right place, and that is the idea of **equivalent infinitesimals**, the most used limit technique in Calculus I exams. Before we get there, we meet the rigorous definition of the limit of a function, which is the definition for sequences from the previous lesson with "far enough" replaced by "close enough".

:::note Where this sits in a syllabus
This matches the section on limits of functions, infinitesimals, infinities and continuity in chapter 1 of Calculus I; at MIT it belongs to the start of 18.01.
:::

## The definition of a limit with $\varepsilon$ and $\delta$

:::definition Limit of a function
Let $f$ be defined on an interval containing $a$ (possibly except at $a$ itself). We say $\displaystyle\lim_{x\to a}f(x)=L$ if
$$\forall\varepsilon>0,\ \exists\delta>0,\ \forall x:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon.$$
:::

The challenge is the same as for sequences: someone demands that $f(x)$ lie in the band $(L-\varepsilon, L+\varepsilon)$, and you must produce an interval $(a-\delta, a+\delta)$ around $a$ such that every $x$ in it (except $a$) meets the demand. The condition $0<|x-a|$ says that the value at $x=a$ itself plays no part in the limit.

:::example Finding $\delta$ in terms of $\varepsilon$
Use the definition to prove that $\displaystyle\lim_{x\to2}(3x-1)=5$.

**Solution.** We have $|f(x)-5|=|3x-1-5|=3|x-2|$.

Let $\varepsilon>0$ be arbitrary and choose $\delta=\dfrac\varepsilon3$. Then for every $x$ with $0<|x-2|<\delta$,
$$|f(x)-5|=3|x-2|<3\cdot\frac\varepsilon3=\varepsilon.$$

Hence $\displaystyle\lim_{x\to2}(3x-1)=5$. The factor $3$ says the graph is three times as steep, so the interval for $x$ must be three times as narrow as the one for $y$.
:::

## Infinitesimals and equivalent infinitesimals

:::definition Equivalent infinitesimals
$\alpha(x)$ is an **infinitesimal** as $x\to a$ if $\displaystyle\lim_{x\to a}\alpha(x)=0$. Two infinitesimals $\alpha$ and $\beta$ are **equivalent**, written $\alpha\sim\beta$, if $\displaystyle\lim_{x\to a}\frac{\alpha(x)}{\beta(x)}=1$.
:::

As $x\to0$ we have the following table of basic equivalent infinitesimals. Each line is a standard limit written in another way; for example $\sin x\sim x$ is exactly $\lim\frac{\sin x}{x}=1$.

| As $u\to0$ | | As $u\to0$ | |
|---|---|---|---|
| $\sin u$ | $\sim u$ | $\ln(1+u)$ | $\sim u$ |
| $\tan u$ | $\sim u$ | $e^u-1$ | $\sim u$ |
| $\arcsin u$, $\arctan u$ | $\sim u$ | $a^u-1$ | $\sim u\ln a$ |
| $1-\cos u$ | $\sim\dfrac{u^2}{2}$ | $(1+u)^\alpha-1$ | $\sim\alpha u$ |

In the table, $u$ may be an expression, for example $\sin3x\sim3x$ as $x\to0$, as long as that expression tends to $0$.

:::theorem Replacing factors in products and quotients
If $\alpha\sim\alpha_1$ and $\beta\sim\beta_1$ as $x\to a$, then
$$\lim_{x\to a}\frac{\alpha(x)}{\beta(x)}=\lim_{x\to a}\frac{\alpha_1(x)}{\beta_1(x)}.$$
You may replace a **factor** by an equivalent infinitesimal. You may not replace individual terms of a sum or difference.
:::

Why does it work for quotients? Write $\dfrac{\alpha}{\beta}=\dfrac{\alpha}{\alpha_1}\cdot\dfrac{\alpha_1}{\beta_1}\cdot\dfrac{\beta_1}{\beta}$. The outer two factors tend to $1$, so only the middle one remains.

:::example Replacing by equivalents
Find $\displaystyle\lim_{x\to0}\frac{1-\cos2x}{x\sin3x}$ and $\displaystyle\lim_{x\to0}\frac{\ln(1+3x)}{e^{2x}-1}$.

**Solution.** As $x\to0$, $1-\cos2x\sim\dfrac{(2x)^2}{2}=2x^2$ and $\sin3x\sim3x$. So
$$\lim_{x\to0}\frac{1-\cos2x}{x\sin3x}=\lim_{x\to0}\frac{2x^2}{x\cdot3x}=\frac23.$$

As $x\to0$, $\ln(1+3x)\sim3x$ and $e^{2x}-1\sim2x$. So
$$\lim_{x\to0}\frac{\ln(1+3x)}{e^{2x}-1}=\lim_{x\to0}\frac{3x}{2x}=\frac32.$$

So the two limits are $\dfrac23$ and $\dfrac32$.
:::

### The indeterminate form $1^\infty$

An expression $(1+u)^v$ with $u\to0$ and $v\to\infty$ looks like "$1$ to any power is $1$", but it is not: $\left(1+\frac1n\right)^n\to e$. The rule is: if $u\to0$, $v\to\infty$ and $uv\to k$, then
$$\lim(1+u)^v=e^{k}.$$
The reason is that $(1+u)^v=e^{v\ln(1+u)}$ and $v\ln(1+u)\sim vu$.

:::example A limit of the form $1^\infty$
Find $\displaystyle\lim_{x\to0}(\cos x)^{\frac{1}{x^2}}$.

**Solution.** Write $\cos x=1+u$ with $u=\cos x-1\to0$, and $v=\dfrac{1}{x^2}\to\infty$. This is the form $1^\infty$.

As $x\to0$, $u=-(1-\cos x)\sim-\dfrac{x^2}{2}$, so
$$uv\sim-\frac{x^2}{2}\cdot\frac{1}{x^2}=-\frac12.$$

Hence $\displaystyle\lim_{x\to0}(\cos x)^{\frac{1}{x^2}}=e^{-\frac12}=\frac{1}{\sqrt e}$.

So the limit is $\dfrac{1}{\sqrt e}$.
:::

## Continuity and discontinuities

:::definition Continuity and discontinuity
$f$ is continuous at $a$ if $\displaystyle\lim_{x\to a}f(x)=f(a)$. If $f$ is not continuous at $a$, then $a$ is a point of discontinuity, and discontinuities come in two kinds:
- **first kind**: both one-sided limits $f(a^-)$ and $f(a^+)$ are finite. If they are equal the discontinuity is **removable**; if they differ it is a **jump**.
- **second kind**: at least one one-sided limit does not exist or is infinite.
:::

Elementary functions are continuous on every interval in their domain. So discontinuities usually only need to be looked for where a denominator vanishes, where the formula changes, or at the ends of the domain.

:::example Making a function continuous
Find $a$ so that the function
$$f(x)=\begin{cases}\dfrac{e^{x}-1}{x}, & x\neq0\\[2mm] a, & x=0\end{cases}$$
is continuous at $x=0$. Then examine the point $x=0$ for the function $g(x)=\arctan\dfrac1x$.

**Solution.** As $x\to0$, $e^x-1\sim x$, so $\displaystyle\lim_{x\to0}f(x)=\lim_{x\to0}\frac{x}{x}=1$. The function is continuous at $0$ exactly when $f(0)=1$, that is when $a=1$.

For $g$: as $x\to0^+$, $\dfrac1x\to+\infty$, so $g(x)\to\dfrac\pi2$; as $x\to0^-$, $\dfrac1x\to-\infty$, so $g(x)\to-\dfrac\pi2$. Both one-sided limits are finite but different.

So $a=1$, and $x=0$ is a jump discontinuity (first kind) of $g$, with jump $\dfrac\pi2-\left(-\dfrac\pi2\right)=\pi$.
:::

## Continuous functions on a closed interval

On a closed interval $[a, b]$, a continuous function has two very strong properties, used to prove that something exists.

:::theorem Two theorems on continuous functions on a closed interval
Let $f$ be continuous on $[a, b]$.
- **Extreme value theorem.** $f$ attains a maximum value and a minimum value on $[a, b]$.
- **Intermediate value theorem.** $f$ takes every value between $f(a)$ and $f(b)$. In particular, if $f(a)f(b)<0$, then the equation $f(x)=0$ has at least one solution in $(a, b)$.
:::

Both conditions, "continuous" and "closed interval", are needed. The function $\dfrac1x$ is continuous on $(0, 1]$ but has no maximum; on $[-1, 1]$ it has $f(-1)<0<f(1)$ but no zero, because it is discontinuous at $0$.

:::example The mountain walker
A walker leaves the foot of a mountain at $6$ a.m. and reaches the summit at $6$ p.m. The next morning they come down the same path, leaving at $6$ a.m. and reaching the foot at $6$ p.m. Their speed varies all the time, and they sometimes stop to rest. Prove that there is a spot on the path that they pass at the same time of day on both days.

**Solution.** Measure position by the distance along the path from the foot, and let $d$ be the length of the path. Let $f(t)$ and $g(t)$ be the walker's position at $t$ o'clock on the way up and on the way down, for $t\in[6, 18]$. Both functions are continuous, because you cannot "jump" along a path.

Consider $h(t)=f(t)-g(t)$, which is also continuous on $[6, 18]$. We have
$$h(6)=0-d=-d<0,\qquad h(18)=d-0=d>0.$$

By the intermediate value theorem, there is $t_0\in(6, 18)$ with $h(t_0)=0$, that is $f(t_0)=g(t_0)$.

So at $t_0$ o'clock the walker is at the same spot on both days. Picture two people walking on the same day, one up and one down: they are bound to meet.
:::

:::warning Common slips
- **Replacing equivalents inside a sum or difference.** Replacing both terms of $\tan x-\sin x$ by $x$ gives $0$, which is completely wrong. In fact $\tan x-\sin x=\tan x(1-\cos x)\sim x\cdot\dfrac{x^2}{2}=\dfrac{x^3}{2}$.
- **Treating $1^\infty$ as $1$.** It is an indeterminate form; work out $\lim uv$.
- **Using the intermediate value theorem without checking continuity** on the whole interval, especially when there is a denominator.
- **Using the table when the expression does not tend to $0$.** $\sin x\sim x$ holds only as $x\to0$, not as $x\to\pi$.
:::

## Common exam question types

Exam questions on limits of functions and continuity usually fall into one of the types below. Before transforming anything, substitute the value to find out which indeterminate form you are facing.

| Type | How to spot it | What to do |
|---|---|---|
| $\frac00$ as a product or quotient | numerator and denominator are products of familiar infinitesimals | replace each factor by an equivalent infinitesimal |
| $\frac00$ with a cancelling difference | the numerator is a difference of two infinitesimals of the same order, such as $\tan x-\sin x$ | turn it into a product, multiply by a conjugate, or use Taylor in a later lesson |
| The form $1^\infty$ | $u^v$ with $u\to1$, $v\to\infty$ | $\lim u^v=e^{\lim v(u-1)}$ |
| A piecewise function | different formulas on the two sides of a point | find the left and right limits and compare with the value at the point |
| Comparing infinitesimals | "find the order", "find the principal part" | reduce to the form $c\,x^k$ using equivalents |
| Proving a root exists | "the equation has at least one root" | choose an interval, check the signs at its ends, use the intermediate value theorem |

:::example Choosing parameters to make a function continuous (exam style)
Find $a$ and $b$ such that the following function is continuous at $x=0$:
$$f(x)=\begin{cases}\dfrac{1-\cos2x}{x^2}, & x<0,\\[2mm] a, & x=0,\\[1mm] \dfrac{\ln(1+bx)}{x}, & x>0.\end{cases}$$

**Solution.** Left limit: $1-\cos2x\sim\dfrac{(2x)^2}2=2x^2$, so $\displaystyle\lim_{x\to0^-}f(x)=2$.

Right limit: $\ln(1+bx)\sim bx$, so $\displaystyle\lim_{x\to0^+}f(x)=b$ (for $b\neq0$; if $b=0$ then $f(x)=0$ on the right).

The function is continuous at $0$ if and only if the two one-sided limits are equal and equal to $f(0)$, that is $2=b=a$.

Therefore $a=b=2$. The figure below shows the two branches of $f$ with $b=2$: they join at the point $(0, 2)$.
:::

:::graph The two branches of $f$ with $a=b=2$ meet at $(0, 2)$
alt: The left branch is the graph of (1 minus cos 2x) over x squared, oscillating less and less and rising to 2 as x approaches 0; the right branch is ln(1 plus 2x) over x, decreasing from 2; the two branches meet at the point (0, 2)
x: -6..4
y: -0.5..2.5
plot: (1-cos(2*x))/x^2 ; -6..-0.01
plot: ln(1+2*x)/x ; 0.01..4
point: (0, 2)
:::

:::example Finding the order and principal part of an infinitesimal (exam style)
As $x\to0$, find the number $k$ and the constant $c\neq0$ such that $\alpha(x)=\sqrt{1+2x}-1-x\sim c\,x^k$.

**Solution.** The two terms $\sqrt{1+2x}-1\sim x$ and $x$ have the same order, so we may not replace by equivalents inside the difference. Multiply by the conjugate:
$$\sqrt{1+2x}-(1+x)=\frac{(1+2x)-(1+x)^2}{\sqrt{1+2x}+1+x}=\frac{-x^2}{\sqrt{1+2x}+1+x}.$$
The denominator tends to $2$, so $\alpha(x)\sim-\dfrac{x^2}2$.

Therefore $k=2$ and $c=-\dfrac12$: $\alpha$ is an infinitesimal of order two with principal part $-\dfrac{x^2}2$. Replacing $\sqrt{1+2x}-1$ by $x$ too early would give $\alpha\sim0$, which is meaningless.
:::

## Key terms

:::terms
- infinitesimal | vô cùng bé
- equivalent infinitesimals | vô cùng bé tương đương
- one-sided limit | giới hạn một bên
- continuous | liên tục
- point of discontinuity | điểm gián đoạn
- removable / jump discontinuity | gián đoạn khử được / bước nhảy
- essential discontinuity | gián đoạn loại hai
- intermediate value theorem | định lí giá trị trung gian
- maximum / minimum value | giá trị lớn nhất / nhỏ nhất
:::

## Summary

- $\lim_{x\to a}f(x)=L$: for every $\varepsilon>0$ there is $\delta>0$ such that $0<|x-a|<\delta$ implies $|f(x)-L|<\varepsilon$.
- As $u\to0$: $\sin u$, $\tan u$, $\ln(1+u)$, $e^u-1\sim u$; $1-\cos u\sim\frac{u^2}{2}$; $(1+u)^\alpha-1\sim\alpha u$.
- Replace equivalents only for factors of products and quotients, never inside sums.
- The form $1^\infty$: $\lim(1+u)^v=e^{\lim uv}$.
- Continuous on a closed interval: attains a maximum and a minimum and takes every intermediate value.

## Practice

Try each problem yourself first; when you use the table of equivalents, write down exactly which infinitesimal you replace and by what.

:::exercise
Use the definition to prove that $\displaystyle\lim_{x\to1}(2x+3)=5$.

::hint
**What you need:** the definition of a limit with $\varepsilon$ and $\delta$.

**Steps:**
1. Write $|2x+3-5|$ in terms of $|x-1|$.
2. Choose $\delta$ in terms of $\varepsilon$.

::solution
We have $|(2x+3)-5|=|2x-2|=2|x-1|$.

Let $\varepsilon>0$ be arbitrary and choose $\delta=\dfrac\varepsilon2$. For every $x$ with $0<|x-1|<\delta$,
$$|(2x+3)-5|=2|x-1|<2\cdot\frac\varepsilon2=\varepsilon.$$

Hence $\displaystyle\lim_{x\to1}(2x+3)=5$.

**Answer.** Proved, with $\delta=\dfrac\varepsilon2$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{\sin5x\cdot\tan2x}{1-\cos4x}$.

::hint
**What you need:** $\sin u\sim u$, $\tan u\sim u$, $1-\cos u\sim\dfrac{u^2}{2}$ as $u\to0$.

**Steps:**
1. Replace each factor by an equivalent infinitesimal.
2. Cancel $x^2$.

::solution
As $x\to0$, $\sin5x\sim5x$, $\tan2x\sim2x$ and $1-\cos4x\sim\dfrac{(4x)^2}{2}=8x^2$. Since this is a quotient of products, we may replace by equivalents:
$$\lim_{x\to0}\frac{\sin5x\cdot\tan2x}{1-\cos4x}=\lim_{x\to0}\frac{5x\cdot2x}{8x^2}=\frac{10}{8}=\frac54.$$

So the limit is $\dfrac54$.

**Answer.** $\dfrac54$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{\sqrt{1+4x}-1}{\sin2x}$.

::hint
**What you need:** $(1+u)^\alpha-1\sim\alpha u$ with $\alpha=\dfrac12$.

**Steps:**
1. $\sqrt{1+4x}-1=(1+4x)^{\frac12}-1\sim\dfrac12\cdot4x$.
2. $\sin2x\sim2x$.

::solution
As $x\to0$, $\sqrt{1+4x}-1=(1+4x)^{\frac12}-1\sim\dfrac12\cdot4x=2x$ and $\sin2x\sim2x$. So
$$\lim_{x\to0}\frac{\sqrt{1+4x}-1}{\sin2x}=\lim_{x\to0}\frac{2x}{2x}=1.$$

So the limit is $1$.

**Answer.** $1$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{e^{3x}-e^{x}}{x}$.

::hint
**What you need:** take out a common factor to get the form $e^u-1$.

**Steps:**
1. Write $e^{3x}-e^x=e^x\left(e^{2x}-1\right)$.
2. Use $e^{2x}-1\sim2x$ and $e^x\to1$.

::solution
We have $e^{3x}-e^x=e^x\left(e^{2x}-1\right)$. As $x\to0$, $e^x\to1$ and $e^{2x}-1\sim2x$, so
$$\lim_{x\to0}\frac{e^{3x}-e^{x}}{x}=\lim_{x\to0}e^x\cdot\frac{e^{2x}-1}{x}=1\cdot\lim_{x\to0}\frac{2x}{x}=2.$$

So the limit is $2$. Note that $e^{3x}$ and $e^x$ cannot be replaced separately: they are not infinitesimals, and their difference is a difference, not a product.

**Answer.** $2$.
:::

:::exercise
Find $\displaystyle\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^x$.

::hint
**What you need:** the form $1^\infty$: $\lim(1+u)^v=e^{\lim uv}$.

**Steps:**
1. Write $\dfrac{x+2}{x-1}=1+\dfrac{3}{x-1}$.
2. Find $\lim\dfrac{3x}{x-1}$.

::solution
We have $\dfrac{x+2}{x-1}=1+\dfrac{3}{x-1}$. Let $u=\dfrac{3}{x-1}\to0$ and $v=x\to+\infty$; this is the form $1^\infty$.

We have $uv=\dfrac{3x}{x-1}\to3$ as $x\to+\infty$. So
$$\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^x=e^3.$$

So the limit is $e^3$.

**Answer.** $e^3$.
:::

:::exercise
Study the continuity of $g(x)=\dfrac{x^2-1}{x^2-x}$ and classify its points of discontinuity.

::hint
**What you need:** a rational function is continuous on its domain; examine the limits where the denominator vanishes.

**Steps:**
1. Domain: $x\neq0$, $x\neq1$.
2. Simplify and find the limit at each of these points.

::solution
The function is defined when $x^2-x=x(x-1)\neq0$, that is when $x\neq0$ and $x\neq1$. On its domain, $g$ is a rational function and hence continuous.

For $x\neq0$ and $x\neq1$,
$$g(x)=\frac{(x-1)(x+1)}{x(x-1)}=\frac{x+1}{x}.$$

At $x=1$: $\displaystyle\lim_{x\to1}g(x)=\frac{1+1}{1}=2$, which is finite. So $x=1$ is a removable discontinuity (setting $g(1)=2$ makes $g$ continuous there).

At $x=0$: as $x\to0^+$, $g(x)\to+\infty$, so $x=0$ is a discontinuity of the second kind.

So $g$ is continuous on $\mathbb{R}\setminus\{0, 1\}$; $x=1$ is a removable discontinuity and $x=0$ is a discontinuity of the second kind.

**Answer.** Removable at $x=1$; second kind at $x=0$.
:::

:::exercise
Find $m$ such that the function $f(x)=\dfrac{\sqrt{x+4}-2}{x}$ for $x\neq0$, $f(0)=m$, is continuous at $x=0$.

::hint
**What you need:** $f$ is continuous at $0$ when $\lim_{x\to0}f(x)=f(0)$.

**Steps:**
1. Multiply by the conjugate to remove the form $\frac00$.
2. Set the limit equal to $m$.

::solution
We have
$$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x\left(\sqrt{x+4}+2\right)}=\frac1{\sqrt{x+4}+2}\xrightarrow[x\to0]{}\frac14.$$
The function is continuous at $0$ if and only if $m=\dfrac14$.

**Answer.** $m=\dfrac14$.
:::

:::exercise
As $x\to0$, find $k$ and $c$ such that $\tan x-\sin x\sim c\,x^k$.

::hint
**What you need:** replace by equivalents only in products; $1-\cos x\sim\dfrac{x^2}2$.

**Steps:**
1. Write $\tan x-\sin x=\tan x\,(1-\cos x)$.
2. Replace each factor by an equivalent infinitesimal.

::solution
We have $\tan x-\sin x=\sin x\left(\dfrac1{\cos x}-1\right)=\tan x\,(1-\cos x)$. As $x\to0$, $\tan x\sim x$ and $1-\cos x\sim\dfrac{x^2}2$, so
$$\tan x-\sin x\sim x\cdot\frac{x^2}2=\frac{x^3}2.$$
Note: replacing $\tan x\sim x$ and $\sin x\sim x$ directly inside the difference would give $0$, which is wrong.

**Answer.** $k=3$, $c=\dfrac12$.
:::

:::exercise Applied
Computers solve equations by "interval halving", based on the intermediate value theorem. Prove that the equation $x\cdot2^x=1$ has a solution in $(0, 1)$, then halve twice to trap the solution in an interval of length $0.25$.

::hint
**What you need:** the intermediate value theorem for $f(x)=x\cdot2^x-1$.

**Steps:**
1. Work out $f(0)$ and $f(1)$.
2. Work out $f(0.5)$, keep the half whose endpoints have opposite signs, then repeat.

::solution
Let $f(x)=x\cdot2^x-1$, which is continuous on $\mathbb{R}$. We have $f(0)=-1<0$ and $f(1)=2-1=1>0$, so by the intermediate value theorem the equation has a solution in $(0, 1)$.

First halving: $f(0.5)=0.5\cdot\sqrt2-1\approx-0.293<0$. Since $f(0.5)<0<f(1)$, the solution lies in $(0.5, 1)$.

Second halving: $f(0.75)=0.75\cdot2^{0.75}-1\approx0.75\cdot1.682-1\approx0.261>0$. Since $f(0.5)<0<f(0.75)$, the solution lies in $(0.5, 0.75)$.

So the equation has a solution in $(0.5, 0.75)$. Each halving cuts the length in half; after $20$ halvings the error is below one millionth.

**Answer.** The solution lies in $(0.5, 0.75)$.
:::

:::exercise Challenge
Prove that every polynomial of odd degree with real coefficients has at least one real root.

::hint
**What you need:** the limit of a polynomial as $x\to\pm\infty$ is decided by its leading term; the intermediate value theorem.

**Steps:**
1. You may assume the leading coefficient is $1$.
2. Show $P(x)\to+\infty$ as $x\to+\infty$ and $P(x)\to-\infty$ as $x\to-\infty$.

::solution
Let $P(x)=a_nx^n+\dots+a_1x+a_0$ with $n$ odd and $a_n\neq0$. Dividing by $a_n$ does not change the roots, so we may assume $a_n=1$.

For $x\neq0$, write
$$P(x)=x^n\left(1+\frac{a_{n-1}}{x}+\dots+\frac{a_0}{x^n}\right).$$
The bracket tends to $1$ as $x\to\pm\infty$. Since $n$ is odd, $x^n\to+\infty$ as $x\to+\infty$ and $x^n\to-\infty$ as $x\to-\infty$. So there is a large enough $b>0$ with $P(b)>0$ and $P(-b)<0$.

The polynomial $P$ is continuous on $[-b, b]$ and $P(-b)P(b)<0$. By the intermediate value theorem there is $c\in(-b, b)$ with $P(c)=0$.

So every polynomial of odd degree has at least one real root. (Polynomials of even degree such as $x^2+1$ may have none.)

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
As $x\to0$, which of the following infinitesimals is equivalent to $x$?
A. $\ln(1+x)$.
B. $1-\cos x$.
C. $x^2$.
D. $e^x$.
::key A
$\lim\frac{\ln(1+x)}{x}=1$. Option B is equivalent to $\frac{x^2}{2}$; option D tends to $1$, so it is not an infinitesimal.

::mc TH
$\displaystyle\lim_{x\to0}\frac{1-\cos6x}{x^2}$ equals
A. $6$.
B. $36$.
C. $18$.
D. $3$.
::key C
$1-\cos6x\sim\frac{(6x)^2}{2}=18x^2$. Option B forgets to divide by $2$.

::mc TH
$\displaystyle\lim_{x\to0}(1+3x)^{\frac2x}$ equals
A. $e^{\frac32}$.
B. $e^6$.
C. $1$.
D. $e^{\frac23}$.
::key B
The form $1^\infty$ with $uv=3x\cdot\frac2x=6$, so the limit is $e^6$. Option C comes from the false idea that "$1^\infty=1$".

::mc VD
The function $f(x)=\dfrac{\sin(ax)}{x}$ for $x\neq0$, with $f(0)=4$, is continuous at $x=0$ when $a$ equals
A. $\dfrac14$.
B. $2$.
C. $0$.
D. $4$.
::key D
$\lim_{x\to0}\frac{\sin(ax)}{x}=a$, so we need $a=4$.

::tf NB TH TH VD
Let $f(x)=\dfrac{x^2-4}{x-2}$ for $x\neq2$. Decide whether each statement is true or false.
a) $\displaystyle\lim_{x\to2}f(x)=4$.
b) $f$ is continuous at $x=2$.
c) $x=2$ is a removable discontinuity of $f$.
d) If we set $f(2)=4$, then $f$ is continuous on $\mathbb{R}$.
::key T F T T
a) True: $f(x)=x+2\to4$. b) False: $f$ is not defined at $2$. c) True: the limit is finite. d) True: then $f(x)=x+2$ for every $x$.

::sa TH
Find $\displaystyle\lim_{x\to0}\frac{e^{5x}-1}{2x}$.
::key 2.5
$e^{5x}-1\sim5x$, so the limit is $\frac{5x}{2x}=2.5$.

::sa VD
At $7$ a.m. the thermometer in the yard reads $20^\circ$C; at $1$ p.m. it reads $34^\circ$C. Assume the temperature changes continuously. At least how many whole-number values (in $^\circ$C) must the temperature have taken exactly during that time?
::key 15
By the intermediate value theorem the temperature takes every value from $20$ to $34$, and there are $34-20+1=15$ whole numbers among them.
:::
