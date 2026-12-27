---
title: Improper integrals
description: Integrals with infinite limits and integrals of unbounded functions, the standard examples, comparison tests, absolute convergence and the usual traps.
minutes: 50
---

:::goals
- Define and evaluate improper integrals of the first kind (infinite limits) and the second kind (unbounded functions).
- Know the two standard integrals $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ and $\displaystyle\int_0^1\frac{dx}{x^p}$ and when each converges.
- Decide convergence with the comparison test and limit comparison, without evaluating the integral.
- Tell absolute convergence from convergence, and spot a "dangerous" point in the middle of the interval.
:::

Can you paint a surface of infinite area with a finite amount of paint? It sounds absurd, but mathematics says yes. Rotate the curve $y=\dfrac1x$ for $x\geq1$ about the $x$-axis and you get an endlessly long horn. Its outer surface area is infinite, yet the volume inside is only $\pi$. Pour $\pi$ units of paint in and the inside surface is coated.

The paradox comes from **improper integrals**: integrals over an infinitely long interval, or of a function that "shoots off to infinity" somewhere. Ordinary definite integrals cannot handle these situations, but they turn up everywhere: the work needed to send a satellite infinitely far away, the average lifetime of a light bulb, and the probability distributions you will meet in Probability and Statistics. The key is a limit.

:::note Where this sits in a syllabus
This matches the section on improper integrals in the integration chapter of Calculus I; at MIT it belongs to 18.01.
:::

## Improper integrals of the first kind

:::definition Integral with an infinite limit
Let $f$ be integrable on $[a, b]$ for every $b>a$. We define
$$\int_a^{+\infty}f(x)\,dx=\lim_{b\to+\infty}\int_a^bf(x)\,dx.$$
If the limit exists and is finite, the integral **converges**; otherwise it **diverges**. With two infinite limits, split at any point $c$: $\displaystyle\int_{-\infty}^{+\infty}f=\int_{-\infty}^{c}f+\int_c^{+\infty}f$, and the integral converges when both parts converge.
:::

:::theorem Standard integral of the first kind
$$\int_1^{+\infty}\frac{dx}{x^p}\ \text{converges for } p>1\ \left(\text{and equals }\frac{1}{p-1}\right),\ \text{diverges for } p\leq1.$$
:::

For $p\neq1$, $\displaystyle\int_1^b\frac{dx}{x^p}=\frac{b^{1-p}-1}{1-p}$, which stays finite as $b\to+\infty$ only if $1-p<0$. For $p=1$ we get $\ln b\to+\infty$. The curve $\dfrac1x$ is low enough to tend to $0$, but not fast enough for the area under it to be finite.

:::example Integrals with infinite limits
Find $\displaystyle\int_0^{+\infty}e^{-x}\,dx$ and $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}$.

**Solution.** For the first integral,
$$\int_0^{+\infty}e^{-x}\,dx=\lim_{b\to+\infty}\left[-e^{-x}\right]_0^b=\lim_{b\to+\infty}\left(1-e^{-b}\right)=1.$$

For the second, split at $0$. We have $\displaystyle\int_0^b\frac{dx}{1+x^2}=\arctan b\to\frac\pi2$ as $b\to+\infty$; similarly the part from $-\infty$ to $0$ is also $\dfrac\pi2$. So
$$\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}=\frac\pi2+\frac\pi2=\pi.$$

Therefore the two integrals equal $1$ and $\pi$. Two endlessly long regions have finite area, because the graphs fall fast enough.
:::

:::example Escape velocity
The Earth's gravitational force on an object of mass $m$ at distance $r$ from the centre is $F=\dfrac{GMm}{r^2}$. Find the work needed to move the object from the surface (radius $R$) to infinity, and deduce the minimum speed for it to escape the Earth. Take $G=6.67\cdot10^{-11}$, $M=5.97\cdot10^{24}$ kg, $R=6.37\cdot10^6$ m.

**Solution.** Work is the integral of force over distance:
$$W=\int_R^{+\infty}\frac{GMm}{r^2}\,dr=GMm\lim_{b\to+\infty}\left[-\frac1r\right]_R^b=\frac{GMm}{R}.$$
The integral converges because it is a standard integral with $p=2>1$.

To escape, the initial kinetic energy must be at least this work: $\dfrac12mv^2\geq\dfrac{GMm}{R}$, that is $v\geq\sqrt{\dfrac{2GM}{R}}$. Substituting,
$$v=\sqrt{\frac{2\cdot6.67\cdot10^{-11}\cdot5.97\cdot10^{24}}{6.37\cdot10^6}}\approx1.12\cdot10^4\ \text{m/s}.$$

Therefore the escape velocity is about $11.2$ km/s, the figure physics books quote. If gravity weakened as slowly as $\dfrac1r$ instead of $\dfrac{1}{r^2}$, the integral would diverge and nothing could escape.
:::

## Improper integrals of the second kind

:::definition Integral of an unbounded function
If $f$ is integrable on $[a+\varepsilon, b]$ for every small $\varepsilon>0$ but unbounded near $a$, we define
$$\int_a^bf(x)\,dx=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^bf(x)\,dx.$$
The definition is similar when the bad point is at the upper limit. If the bad point $c$ lies **inside** the interval, split $\displaystyle\int_a^b=\int_a^c+\int_c^b$ and treat each part separately.
:::

:::theorem Standard integral of the second kind
$$\int_0^1\frac{dx}{x^p}\ \text{converges for } p<1\ \left(\text{and equals }\frac{1}{1-p}\right),\ \text{diverges for } p\geq1.$$
:::

Notice the neat symmetry: at infinity you need $p>1$ (the graph must fall fast), while near $0$ you need $p<1$ (the graph must not shoot up too fast). For $p=1$, both diverge.

:::example A convergent integral and a trap
Find $\displaystyle\int_0^1\ln x\,dx$, and explain why writing $\displaystyle\int_{-1}^1\frac{dx}{x^2}=\left[-\frac1x\right]_{-1}^1=-2$ is wrong.

**Solution.** The function $\ln x$ is unbounded as $x\to0^+$. Using the antiderivative $x\ln x-x$,
$$\int_0^1\ln x\,dx=\lim_{\varepsilon\to0^+}\left[x\ln x-x\right]_\varepsilon^1=\lim_{\varepsilon\to0^+}\left(-1-\varepsilon\ln\varepsilon+\varepsilon\right)=-1,$$
because $\varepsilon\ln\varepsilon\to0$, as found in the lesson on L'Hôpital's rule.

For the second integral, $\dfrac{1}{x^2}$ is unbounded at $x=0$, inside the interval $[-1, 1]$, so the Newton–Leibniz formula cannot be used directly. Splitting at $0$, the part $\displaystyle\int_0^1\frac{dx}{x^2}$ is a standard integral with $p=2\geq1$, which diverges. So the given integral diverges.

Therefore $\displaystyle\int_0^1\ln x\,dx=-1$, while $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ diverges. A function that is always positive cannot have a negative integral; the $-2$ is the warning sign.
:::

## Comparison tests and absolute convergence

Often we only need to know whether an integral converges, and the antiderivative is hard to find. Then compare with a standard integral.

:::theorem Comparison tests
Let $f$ and $g$ be non-negative on $[a,+\infty)$.
- **Direct comparison.** If $f(x)\leq g(x)$ for large enough $x$: if $\int_a^{+\infty}g$ converges then $\int_a^{+\infty}f$ converges; if $\int_a^{+\infty}f$ diverges then $\int_a^{+\infty}g$ diverges.
- **Limit comparison.** If $\displaystyle\lim_{x\to+\infty}\frac{f(x)}{g(x)}=k$ with $0<k<+\infty$, the two integrals both converge or both diverge. In particular this holds when $f\sim g$.

The same results hold for integrals of the second kind, as $x$ approaches the bad point.
:::

For functions that change sign, use absolute values: if $\int|f|$ converges then $\int f$ converges, and we say $\int f$ **converges absolutely**. The converse is false.

:::example Deciding convergence without evaluating
Decide whether $\displaystyle\int_1^{+\infty}\frac{dx}{x^2+\sqrt x}$, $\displaystyle\int_1^{+\infty}\frac{\sin x}{x^2}\,dx$ and $\displaystyle\int_0^1\frac{dx}{\sin x}$ converge.

**Solution.** For the first: $0<\dfrac{1}{x^2+\sqrt x}\leq\dfrac{1}{x^2}$, and $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ converges. By direct comparison, the integral converges.

For the second, the function changes sign. We have $\left|\dfrac{\sin x}{x^2}\right|\leq\dfrac{1}{x^2}$, so $\displaystyle\int_1^{+\infty}\left|\frac{\sin x}{x^2}\right|dx$ converges. So the integral converges absolutely, and therefore converges.

For the third, the function is unbounded as $x\to0^+$. There $\sin x\sim x$, so $\dfrac{1}{\sin x}\sim\dfrac1x$, and $\displaystyle\int_0^1\frac{dx}{x}$ diverges. By limit comparison, the integral diverges.

Therefore the first two converge and the third diverges. We reached these conclusions without computing any value.
:::

:::warning Common slips
- **Missing a bad point inside the interval**, as in $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ or $\displaystyle\int_0^2\frac{dx}{x-1}$.
- **Computing $\int_{-\infty}^{+\infty}$ as $\displaystyle\lim_{b\to+\infty}\int_{-b}^b$.** For $f(x)=x$ that limit is $0$, but the integral diverges; the two limits must go to infinity independently.
- **Thinking $f(x)\to0$ as $x\to+\infty$ is enough for convergence.** $\dfrac1x\to0$ but $\displaystyle\int_1^{+\infty}\frac{dx}{x}$ diverges.
- **Using comparison on a function that changes sign.** The tests apply only to non-negative functions; for one that changes sign, look at $|f|$.
:::

## Common exam question types

Exam questions on improper integrals usually ask "does it converge?" rather than "evaluate". Then the first job is to find **every** problem point: infinite limits and points where the function is unbounded, including points inside the interval.

| Type | How to spot it | What to do |
|---|---|---|
| Direct evaluation | an antiderivative can be found | integrate over a finite interval, then take the limit |
| A singular point inside the interval | the denominator vanishes at a point of $(a,b)$ | split into two integrals; both must converge |
| Comparison with $x^{-p}$ | a positive function with no usable antiderivative | find $p$ with $f\sim\frac C{x^p}$ and use the limit comparison test |
| A parameter | "find $\alpha$ for which the integral converges" | study each problem point separately and intersect the conditions |
| A function that changes sign | $\sin x$ or $\cos x$ appears | check $\int|f|$ first (absolute convergence); if that fails, integrate by parts |
| $\ln x$ appears | $\ln x$ in the numerator or denominator | $\ln x$ grows more slowly than every $x^\varepsilon$, so compare with $x^{-p\pm\varepsilon}$ |

:::example Finding a parameter for convergence (exam style)
Find $\alpha$ such that $\displaystyle\int_0^{+\infty}\frac{dx}{x^\alpha(1+x)}$ converges.

**Solution.** The integrand is positive, with two points to study: $x=0$ (if $\alpha>0$) and $+\infty$. Split at $x=1$:
$$\int_0^{+\infty}=\int_0^1+\int_1^{+\infty}.$$
Near $0$: $\dfrac1{x^\alpha(1+x)}\sim\dfrac1{x^\alpha}$, so $\int_0^1$ converges if and only if $\alpha<1$.

At infinity: $\dfrac1{x^\alpha(1+x)}\sim\dfrac1{x^{\alpha+1}}$, so $\int_1^{+\infty}$ converges if and only if $\alpha+1>1$, that is $\alpha>0$.

The original integral converges when both parts do. Therefore $0<\alpha<1$. For $\alpha=\frac12$, the substitution $x=t^2$ shows that its value is $\pi$.
:::

:::example A singular point inside the interval (exam style)
Evaluate $\displaystyle\int_0^2\frac{dx}{\sqrt[3]{(x-1)^2}}$.

**Solution.** The function is unbounded at $x=1$, inside the interval, so we must split:
$$\int_0^2=\int_0^1+\int_1^2.$$
An antiderivative is $3\sqrt[3]{x-1}$ (its derivative is $(x-1)^{-2/3}$). Hence
$$\int_0^1\frac{dx}{\sqrt[3]{(x-1)^2}}=\lim_{b\to1^-}\left[3\sqrt[3]{x-1}\right]_0^b=0-3\cdot(-1)=3,$$
and similarly $\displaystyle\int_1^2=3\cdot1-0=3$.

Both parts converge, so the integral equals $6$. Here both parts converge because the exponent $\frac23<1$; with $\frac1{(x-1)^2}$ both parts diverge, and without splitting you could compute a meaningless number by mistake.
:::

:::graph The graph of $y=\dfrac1{\sqrt[3]{(x-1)^2}}$ shoots up at $x=1$, yet the area under it is finite
alt: The graph is symmetric about the vertical line x equals 1 and rises very steeply as x approaches 1 from either side; the shaded region under the graph from x equals 0 to 2 has area 6
x: -0.5..2.5
y: 0..6
plot: 1/cbrt((x-1)^2) ; 0..0.99
plot: 1/cbrt((x-1)^2) ; 1.01..2
fill: 1/cbrt((x-1)^2) ; 0 ; 0..0.99
fill: 1/cbrt((x-1)^2) ; 0 ; 1.01..2
vline: 1 ; dashed
:::

## Key terms

:::terms
- improper integral | tích phân suy rộng
- convergent / divergent | hội tụ / phân kì
- standard comparison integral | tích phân mẫu
- comparison test | tiêu chuẩn so sánh
- limit comparison test | so sánh qua giới hạn
- absolutely convergent | hội tụ tuyệt đối
- singular point | điểm bất thường
- escape velocity | vận tốc thoát
:::

## Summary

- First kind: $\int_a^{+\infty}f=\lim_{b\to+\infty}\int_a^bf$; second kind: take the limit at the point where $f$ is unbounded.
- $\int_1^{+\infty}\frac{dx}{x^p}$ converges exactly when $p>1$; $\int_0^1\frac{dx}{x^p}$ converges exactly when $p<1$.
- Non-negative functions: direct comparison, or limit comparison (equivalent functions behave alike).
- If $\int|f|$ converges, so does $\int f$.
- A bad point inside the interval: always split there.

## Practice

Before computing, decide which kind of integral it is and where the bad point is. That step decides the whole solution.

:::exercise
Find $\displaystyle\int_0^{+\infty}xe^{-x}\,dx$.

::hint
**What you need:** integration by parts; $be^{-b}\to0$ as $b\to+\infty$.

**Steps:**
1. An antiderivative of $xe^{-x}$ is $-(x+1)e^{-x}$.
2. Take the limit as the upper limit goes to infinity.

::solution
By parts with $u=x$, $dv=e^{-x}dx$, an antiderivative is $-(x+1)e^{-x}$. So
$$\int_0^{+\infty}xe^{-x}\,dx=\lim_{b\to+\infty}\left[-(x+1)e^{-x}\right]_0^b=\lim_{b\to+\infty}\left(1-(b+1)e^{-b}\right)=1.$$

Therefore the integral is $1$. More generally, one can prove $\displaystyle\int_0^{+\infty}x^ne^{-x}\,dx=n!$.

**Answer.** $1$.
:::

:::exercise
Find $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^2x}$.

::hint
**What you need:** the substitution $u=\ln x$.

**Steps:**
1. $du=\dfrac{dx}{x}$, and $u$ runs from $\ln2$ to $+\infty$.
2. Find $\displaystyle\int_{\ln2}^{+\infty}\frac{du}{u^2}$.

::solution
Let $u=\ln x$, $du=\dfrac{dx}{x}$. When $x=2$, $u=\ln2$; as $x\to+\infty$, $u\to+\infty$. So
$$\int_2^{+\infty}\frac{dx}{x\ln^2x}=\int_{\ln2}^{+\infty}\frac{du}{u^2}=\lim_{b\to+\infty}\left[-\frac1u\right]_{\ln2}^b=\frac{1}{\ln2}.$$

**Answer.** $\dfrac{1}{\ln2}$.
:::

:::exercise
Find $\displaystyle\int_0^2\frac{dx}{\sqrt{2-x}}$.

::hint
**What you need:** an integral of the second kind with the bad point at the upper limit.

**Steps:**
1. An antiderivative is $-2\sqrt{2-x}$.
2. Take the limit as the upper limit tends to $2^-$.

::solution
The function is unbounded as $x\to2^-$. We have
$$\int_0^2\frac{dx}{\sqrt{2-x}}=\lim_{\varepsilon\to0^+}\left[-2\sqrt{2-x}\right]_0^{2-\varepsilon}=\lim_{\varepsilon\to0^+}\left(-2\sqrt\varepsilon+2\sqrt2\right)=2\sqrt2.$$

**Answer.** $2\sqrt2$.
:::

:::exercise
Decide whether $\displaystyle\int_1^{+\infty}\frac{x+1}{x^3+2}\,dx$ converges.

::hint
**What you need:** limit comparison with $\dfrac{1}{x^2}$.

**Steps:**
1. As $x\to+\infty$, $\dfrac{x+1}{x^3+2}\sim\dfrac{x}{x^3}=\dfrac{1}{x^2}$.
2. Use the standard integral with $p=2$.

::solution
The function is positive on $[1,+\infty)$ and $\displaystyle\lim_{x\to+\infty}\frac{\frac{x+1}{x^3+2}}{\frac{1}{x^2}}=\lim_{x\to+\infty}\frac{x^3+x^2}{x^3+2}=1$. Since $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ converges, by limit comparison the given integral converges.

**Answer.** It converges.
:::

:::exercise
Decide whether $\displaystyle\int_0^1\frac{dx}{e^x-\cos x}$ converges.

::hint
**What you need:** equivalent infinitesimals near the bad point.

**Steps:**
1. As $x\to0^+$, $e^x-\cos x=(e^x-1)+(1-\cos x)\sim x$.
2. Compare with $\displaystyle\int_0^1\frac{dx}{x}$.

::solution
On $(0, 1]$, $e^x>1\geq\cos x$, so the function is positive. As $x\to0^+$, $e^x-1\sim x$ while $1-\cos x\sim\dfrac{x^2}{2}$ is of higher order, so $e^x-\cos x\sim x$. Therefore $\dfrac{1}{e^x-\cos x}\sim\dfrac1x$.

Since $\displaystyle\int_0^1\frac{dx}{x}$ diverges, by limit comparison the given integral diverges.

**Answer.** It diverges.
:::

:::exercise
Find $\displaystyle\int_1^{+\infty}\frac{\ln x}{x^2}\,dx$.

::hint
**What you need:** integration by parts; $\dfrac{\ln b}{b}\to0$ as $b\to+\infty$.

**Steps:**
1. $u=\ln x$, $dv=\dfrac{dx}{x^2}$.
2. Take the limit of each part.

::solution
With $u=\ln x$, $dv=\dfrac{dx}{x^2}$, we have $du=\dfrac{dx}{x}$, $v=-\dfrac1x$:
$$\int_1^b\frac{\ln x}{x^2}\,dx=\left[-\frac{\ln x}{x}\right]_1^b+\int_1^b\frac{dx}{x^2}=-\frac{\ln b}{b}+1-\frac1b.$$
As $b\to+\infty$, $\dfrac{\ln b}{b}\to0$ and $\dfrac1b\to0$, so the integral equals $1$.

**Answer.** $1$.
:::

:::exercise
Evaluate $\displaystyle\int_0^{+\infty}e^{-x}\sin x\,dx$.

::hint
**What you need:** integrate by parts twice for integrals of the form $e^{ax}\sin bx$; then take the limit.

**Steps:**
1. Find an antiderivative of $e^{-x}\sin x$.
2. Integrate over $[0,b]$, then let $b\to+\infty$.

::solution
Integrating by parts twice (or checking by differentiation) gives
$$\int e^{-x}\sin x\,dx=-\frac{e^{-x}(\sin x+\cos x)}2+C.$$
Over $[0,b]$: $\displaystyle\int_0^be^{-x}\sin x\,dx=\frac12-\frac{e^{-b}(\sin b+\cos b)}2$. Since $|\sin b+\cos b|\le2$ and $e^{-b}\to0$, the second term tends to $0$.

**Answer.** $\dfrac12$.
:::

:::exercise
Decide whether $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln x}$ converges.

::hint
**What you need:** substitute $t=\ln x$.

**Steps:**
1. Find an antiderivative of $\dfrac1{x\ln x}$.
2. Take the limit as the upper limit tends to infinity.

::solution
With $t=\ln x$, $dt=\dfrac{dx}x$, so $\displaystyle\int\frac{dx}{x\ln x}=\int\frac{dt}t=\ln|\ln x|+C$. Hence
$$\int_2^b\frac{dx}{x\ln x}=\ln(\ln b)-\ln(\ln2)\xrightarrow[b\to+\infty]{}+\infty.$$
The integral diverges. Interestingly, $x\ln x$ is larger than $x$ but still "not large enough" for convergence, whereas $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln^2x}$ converges.

**Answer.** Diverges.
:::

:::exercise Applied
The lifetime $T$ (hours) of a type of light bulb is modelled by the probability density $f(t)=\dfrac{1}{1000}e^{-\frac{t}{1000}}$ for $t\geq0$, meaning the probability that a bulb lasts more than $a$ hours is $\displaystyle\int_a^{+\infty}f(t)\,dt$. Show that the total probability $\displaystyle\int_0^{+\infty}f(t)\,dt=1$, then find the probability that a bulb lasts more than $2000$ hours, to three decimal places.

::hint
**What you need:** integrating an exponential over an infinite interval.

**Steps:**
1. An antiderivative of $f$ is $-e^{-\frac{t}{1000}}$.
2. Substitute the lower limits $0$ and $2000$, and let the upper limit go to infinity.

::solution
An antiderivative of $f$ is $-e^{-\frac{t}{1000}}$. So
$$\int_0^{+\infty}f(t)\,dt=\lim_{b\to+\infty}\left(1-e^{-\frac{b}{1000}}\right)=1,$$
and
$$\int_{2000}^{+\infty}f(t)\,dt=\lim_{b\to+\infty}\left(e^{-2}-e^{-\frac{b}{1000}}\right)=e^{-2}\approx0.135.$$

Therefore the probability that a bulb lasts more than $2000$ hours is about $0.135$, roughly $13.5\%$. In this model the average lifetime is $1000$ hours, yet only about $37\%$ of bulbs (that is $e^{-1}$) outlive the average.

**Answer.** $e^{-2}\approx0.135$.
:::

:::exercise Challenge
Prove that $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,dx$ converges.

::hint
**What you need:** integration by parts to reach an absolutely convergent integral.

**Steps:**
1. $u=\dfrac1x$, $dv=\sin x\,dx$.
2. Show that $\displaystyle\int_1^{+\infty}\frac{\cos x}{x^2}\,dx$ converges absolutely.

::solution
For $b>1$, integrate by parts with $u=\dfrac1x$, $dv=\sin x\,dx$, so $du=-\dfrac{dx}{x^2}$ and $v=-\cos x$:
$$\int_1^b\frac{\sin x}{x}\,dx=\left[-\frac{\cos x}{x}\right]_1^b-\int_1^b\frac{\cos x}{x^2}\,dx=\cos1-\frac{\cos b}{b}-\int_1^b\frac{\cos x}{x^2}\,dx.$$

As $b\to+\infty$: $\left|\dfrac{\cos b}{b}\right|\leq\dfrac1b\to0$. Also $\left|\dfrac{\cos x}{x^2}\right|\leq\dfrac{1}{x^2}$, so $\displaystyle\int_1^{+\infty}\frac{\cos x}{x^2}\,dx$ converges absolutely, and hence converges.

The right-hand side has a finite limit, so $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,dx$ converges. It can also be shown that this integral does not converge absolutely, a classic example showing that the converse of the theorem is false.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The integral $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ converges exactly when
A. $p>1$.
B. $p\geq1$.
C. $p<1$.
D. $p>0$.
::key A
For $p=1$ the integral is $\lim\ln b=+\infty$, so $p$ must be strictly greater than $1$.

::mc TH
$\displaystyle\int_0^{+\infty}e^{-2x}\,dx$ equals
A. $2$.
B. $1$.
C. $+\infty$.
D. $\dfrac12$.
::key D
$\left[-\frac12e^{-2x}\right]_0^{+\infty}=0-\left(-\frac12\right)=\frac12$.

::mc TH
$\displaystyle\int_0^1\frac{dx}{\sqrt x}$ equals
A. $1$.
B. $2$.
C. $\dfrac12$.
D. it diverges.
::key B
A standard integral of the second kind with $p=\frac12<1$, equal to $\frac{1}{1-\frac12}=2$.

::mc VD
Which of these integrals diverges?
A. $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$.
B. $\displaystyle\int_0^1\frac{dx}{\sqrt x}$.
C. $\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt x}$.
D. $\displaystyle\int_0^{+\infty}e^{-x}\,dx$.
::key C
At infinity we need $p>1$, but $\frac{1}{\sqrt x}$ has $p=\frac12$.

::tf NB TH TH VD
Consider $\displaystyle\int_{-1}^1\frac{dx}{x^2}$. Decide whether each statement is true or false:
a) The integrand is unbounded near $x=0$.
b) The integral equals $-2$.
c) $\displaystyle\int_0^1\frac{dx}{x^2}$ diverges.
d) The given integral diverges.
::key T F T T
a) True. b) False: Newton–Leibniz cannot be used across a bad point; a positive function cannot have a negative integral. c) True: $p=2\geq1$. d) True: it follows from c).

::sa TH
Find $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^2}$ (to two decimal places).
::key 1.57
$\lim_{b\to+\infty}\arctan b=\frac\pi2\approx1.57$.

::sa VD
Rotating $y=\dfrac1x$ for $x\geq1$ about the $x$-axis gives an endless "horn". Find the volume of the horn (to two decimal places).
::key 3.14
$V=\pi\int_1^{+\infty}\frac{dx}{x^2}=\pi\approx3.14$. The horn holds a finite amount of paint, even though its outer surface area is infinite.
:::
