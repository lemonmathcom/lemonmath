---
title: Taylor's formula and Maclaurin expansions
description: Taylor polynomials, the Peano and Lagrange remainders, Maclaurin expansions of basic functions, and using them for hard limits and estimates with error bounds.
minutes: 55
---

:::goals
- Write the Taylor polynomial of a function at a point and see why it "imitates" the function.
- Tell the Peano form of the remainder (for limits) from the Lagrange form (for error bounds).
- Know the Maclaurin expansions of $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^\alpha$, and combine them for composite functions and products.
- Use expansions to find hard limits and to estimate a value to a given accuracy.
:::

A pocket calculator does not store a table of $\sin$ for every angle. When you press $\sin0.3$, it only adds, subtracts, multiplies and divides inside a polynomial, and that polynomial is clever enough to be right to the last digit on the screen. The question of this lesson is: how do we find the best polynomial "stand-in" for a function, and how wrong is it?

In the last lesson, the differential replaced a function by a straight line with the right value and the right gradient at one point. Taylor's formula goes further: a parabola to match the curvature as well, a cubic to match how the curvature changes, and so on. This topic appears in Calculus I exams almost every year, because it is both the strongest tool for limits and the foundation of numerical approximation.

:::note Where this sits in a syllabus
This matches the section on Taylor and Maclaurin formulas in chapter 1 of Calculus I; at MIT it belongs to 18.01.
:::

## Taylor polynomials

Suppose we want a polynomial $P$ of degree at most $n$ such that $P$ and $f$ have the same value and the same derivatives up to order $n$ at $x_0$. Write $P(x)=a_0+a_1(x-x_0)+\dots+a_n(x-x_0)^n$, differentiate $k$ times and substitute $x=x_0$: we get $P^{(k)}(x_0)=k!\,a_k$. For this to equal $f^{(k)}(x_0)$ we need $a_k=\dfrac{f^{(k)}(x_0)}{k!}$.

:::definition Taylor polynomial
If $f$ has derivatives up to order $n$ at $x_0$, the **Taylor polynomial of degree $n$** of $f$ at $x_0$ is
$$T_n(x)=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\dots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n.$$
When $x_0=0$ it is called the **Maclaurin** polynomial.
:::

For $n=1$, $T_1$ is just the tangent, the familiar linear approximation. Each extra degree helps the polynomial hug the function over a wider interval around $x_0$.

## The remainder: how wrong is the polynomial?

The difference $R_n(x)=f(x)-T_n(x)$ is called the **remainder**. There are two ways to describe it, each for a different job.

:::theorem Taylor's formula with two forms of remainder
- **Peano form.** If $f$ has derivatives up to order $n$ at $x_0$, then $R_n(x)=o\left((x-x_0)^n\right)$ as $x\to x_0$, meaning $\dfrac{R_n(x)}{(x-x_0)^n}\to0$.
- **Lagrange form.** If $f$ has derivatives up to order $n+1$ on an interval containing $x_0$ and $x$, then there is $c$ between $x_0$ and $x$ with
$$R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$
:::

The Peano form only says the remainder is "much smaller" than the last term, which is enough for limits. The Lagrange form gives an actual number to bound the error, which is what you need for estimates. For $n=0$, the Lagrange form is exactly Lagrange's theorem from the last lesson.

:::example Computing $e$ to a given accuracy
Use the degree $5$ Maclaurin polynomial of $e^x$ to estimate $e$, and show that the error is less than $0.005$.

**Solution.** Every derivative of $e^x$ is $e^x$, which equals $1$ at $0$, so
$$T_5(x)=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\frac{x^5}{5!}.$$
Substituting $x=1$: $e\approx1+1+\dfrac12+\dfrac16+\dfrac1{24}+\dfrac1{120}\approx2.71667$.

By the Lagrange form, the error is $R_5(1)=\dfrac{e^c}{6!}$ with $0<c<1$. Since $e^c<e<3$,
$$0<R_5(1)<\frac{3}{720}\approx0.0042<0.005.$$

Therefore $e\approx2.71667$ with an error under $0.005$. The true value is $2.71828\ldots$, so the actual error is only about $0.0016$.
:::

## Maclaurin expansions of the basic functions

Working out the derivatives at $0$ as above gives the following list, all as $x\to0$. This list is first year's times table: learn it by heart.

$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots+\frac{x^n}{n!}+o(x^n)$$
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+o\left(x^{2n+2}\right)$$
$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots+(-1)^n\frac{x^{2n}}{(2n)!}+o\left(x^{2n+1}\right)$$
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\dots+(-1)^{n-1}\frac{x^n}{n}+o(x^n)$$
$$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\dots+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n+o(x^n)$$

Two special cases come up often: $\dfrac{1}{1-x}=1+x+x^2+\dots+x^n+o(x^n)$ and $\arctan x=x-\dfrac{x^3}{3}+\dfrac{x^5}{5}-\dots$. Notice that $\sin x$ has only odd powers because it is an odd function, and $\cos x$ only even powers because it is even.

You do not need high derivatives of a composite function. Substitute the expansion of the inner function into the expansion of the outer one, and drop powers beyond the degree you need.

:::example Expanding a composite function
Find the Maclaurin expansion of $f(x)=e^{\sin x}$ up to $x^4$.

**Solution.** Let $u=\sin x=x-\dfrac{x^3}{6}+o(x^4)$; as $x\to0$, $u\to0$ and $u$ is of the same order as $x$. We have
$$e^u=1+u+\frac{u^2}{2}+\frac{u^3}{6}+\frac{u^4}{24}+o(u^4).$$
Work out the powers of $u$, keeping terms up to $x^4$: $u^2=x^2-\dfrac{x^4}{3}+o(x^4)$, $u^3=x^3+o(x^4)$, $u^4=x^4+o(x^4)$.

Substituting and collecting by degree,
$$e^{\sin x}=1+x+\frac{x^2}{2}+\left(-\frac16+\frac16\right)x^3+\left(-\frac16+\frac1{24}\right)x^4+o(x^4)=1+x+\frac{x^2}{2}-\frac{x^4}{8}+o(x^4).$$

Therefore $e^{\sin x}=1+x+\dfrac{x^2}{2}-\dfrac{x^4}{8}+o(x^4)$. The coefficient of $x^3$ is $0$, which is hard to guess just by looking at the expression.
:::

## Limits and estimates

When the table of equivalent infinitesimals fails because the leading terms cancel, a Taylor expansion keeps the next term. The rule: expand the numerator and denominator up to the lowest degree that does not cancel completely.

:::example A limit the table cannot handle
Find $\displaystyle\lim_{x\to0}\frac{\cos x-e^{-\frac{x^2}{2}}}{x^4}$.

**Solution.** The denominator is $x^4$, so expand the numerator up to $x^4$. We have
$$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4).$$
For $e^u$ with $u=-\dfrac{x^2}{2}$,
$$e^{-\frac{x^2}{2}}=1-\frac{x^2}{2}+\frac12\cdot\frac{x^4}{4}+o(x^4)=1-\frac{x^2}{2}+\frac{x^4}{8}+o(x^4).$$
Subtracting, the terms $1$ and $-\dfrac{x^2}{2}$ cancel:
$$\cos x-e^{-\frac{x^2}{2}}=\left(\frac1{24}-\frac18\right)x^4+o(x^4)=-\frac{x^4}{12}+o(x^4).$$

So the limit is $-\dfrac1{12}$. If you replaced $\cos x\sim1$ and $e^{-x^2/2}\sim1$, you would get $0$, which is wrong, because that replaces terms inside a difference.
:::

:::example The pendulum and $\sin\theta\approx\theta$
In physics, the period of a simple pendulum $T=2\pi\sqrt{\dfrac lg}$ comes from replacing $\sin\theta$ by $\theta$ (in radians) for small swings. For a swing of $10^\circ$, bound the absolute error of that replacement.

**Solution.** We have $10^\circ=\dfrac{\pi}{18}\approx0.1745$ rad. The Maclaurin polynomial of $\sin$ of degree $2$ is $T_2(\theta)=\theta$ (the coefficient of $\theta^2$ is $0$). By the Lagrange form, with $c$ between $0$ and $\theta$,
$$\sin\theta-\theta=R_2(\theta)=\frac{-\cos c}{3!}\theta^3,\qquad\text{so}\qquad|\sin\theta-\theta|\leq\frac{\theta^3}{6}.$$
Numerically, $\dfrac{0.1745^3}{6}\approx0.00089$.

Therefore the error is under $0.0009$, about $0.5\%$ of $\sin10^\circ\approx0.1736$. That is why physics books use this formula only for small swings, roughly under $10^\circ$.
:::

:::warning Common slips
- **Not expanding far enough.** If the denominator is $x^4$ but you expand the numerator only to $x^2$, everything cancels and you are left with $\dfrac{o(x^2)}{x^4}$, which tells you nothing.
- **Expanding too far and keeping terms that are not accurate.** When you work out $u^2$ for $u=x-\frac{x^3}{6}+o(x^4)$, every term from $x^5$ upwards belongs inside $o(x^4)$.
- **Forgetting the factorial in the denominator**, for instance giving the coefficient of $x^3$ in $\sin x$ as $-\frac13$ instead of $-\frac16$.
- **Using a Maclaurin expansion when the variable does not tend to $0$.** For $x\to1$, set $t=x-1$ and expand in $t$.
:::

## Common exam question types

Taylor's formula is the all-purpose tool of Calculus 1: it handles limits that the table of equivalents cannot, and gives high-order derivatives without differentiating. Exams usually ask it in the forms below.

| Type | How to spot it | What to do |
|---|---|---|
| Expanding a composite function | $f(u(x))$ with $u\to0$ | expand $f(u)$, substitute the expansion of $u(x)$, drop the extra orders |
| Expanding a product or quotient | $e^x\sin x$, $\dfrac{\sin x}{1+x}$ | multiply two expansions, or write $\frac1{1+x}=1-x+x^2-\dots$ |
| A "hard" $\frac00$ limit | the numerator cancels up to a high order | expand top and bottom to the lowest non-zero order |
| The form $\infty-\infty$ | a difference of fractions such as $\frac1{\sin^2x}-\frac1{x^2}$ | combine over a common denominator, then expand |
| A high-order derivative at $0$ | "find $f^{(n)}(0)$" for large $n$ | read off the coefficient $a_n$ of $x^n$, then $f^{(n)}(0)=n!\,a_n$ |
| Approximation with an error bound | "with error at most…" | use the Lagrange remainder to choose the degree |

:::example A tenth derivative without differentiating (exam style)
Let $f(x)=x^2e^x$. Find $f^{(10)}(0)$.

**Solution.** Expanding $e^x=\displaystyle\sum_{k\ge0}\frac{x^k}{k!}$ gives
$$f(x)=x^2e^x=\sum_{k\ge0}\frac{x^{k+2}}{k!}.$$
The coefficient of $x^{10}$ comes from $k=8$, so $a_{10}=\dfrac1{8!}$. Since Maclaurin coefficients are $a_n=\dfrac{f^{(n)}(0)}{n!}$,
$$f^{(10)}(0)=10!\cdot\frac1{8!}=10\cdot9=90.$$

Therefore $f^{(10)}(0)=90$. Compared with differentiating ten times (or using Leibniz's formula), reading off the coefficient is much faster and less error-prone.
:::

:::example The form $\infty-\infty$ solved with Taylor (exam style)
Find $\displaystyle\lim_{x\to0}\left(\frac1{\sin^2x}-\frac1{x^2}\right)$.

**Solution.** Combine over a common denominator:
$$\frac1{\sin^2x}-\frac1{x^2}=\frac{x^2-\sin^2x}{x^2\sin^2x}.$$
From $\sin x=x-\dfrac{x^3}6+o(x^3)$ we get $\sin^2x=x^2-\dfrac{x^4}3+o(x^4)$, so the numerator is $\dfrac{x^4}3+o(x^4)$. The denominator $x^2\sin^2x\sim x^4$. Hence
$$\lim_{x\to0}\frac{\frac{x^4}3+o(x^4)}{x^4}=\frac13.$$

Therefore the limit is $\dfrac13$. Replacing $\sin x\sim x$ at the start would give $0$, which is wrong; L'Hôpital would need four differentiations.
:::

:::graph Maclaurin polynomials of degree $1$, $3$, $5$ hug $y=\sin x$ over wider and wider ranges
alt: The graph of y equals sin x with the three polynomials x, x minus x cubed over 6, and x minus x cubed over 6 plus x to the fifth over 120; near the origin all three match sin x, and the higher the degree, the wider the range over which the polynomial follows sin x closely
x: -5..5
y: -2..2
plot: sin(x)
plot: x ; dashed
plot: x-x^3/6 ; dashed
plot: x-x^3/6+x^5/120 ; dashed
:::

## Key terms

:::terms
- Taylor polynomial | đa thức Taylor
- Maclaurin expansion | khai triển Maclaurin
- remainder | phần dư
- Peano form of the remainder | phần dư dạng Peano
- Lagrange form of the remainder | phần dư dạng Lagrange
- higher-order infinitesimal | vô cùng bé bậc cao hơn
- absolute error | sai số tuyệt đối
:::

## Summary

- $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$; Maclaurin is the case $x_0=0$.
- The Peano remainder $o\left((x-x_0)^n\right)$ is for limits.
- The Lagrange remainder $\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ is for bounding errors.
- Know the expansions of $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^\alpha$; for composites, substitute one into another.
- For limits, expand to the lowest degree that does not cancel completely.

## Practice

Write the $o(\cdot)$ term in every expansion; that habit stops you keeping too many terms or too few.

:::exercise
By finding derivatives, write the Maclaurin expansion of $f(x)=\ln(1+x)$ up to $x^4$.

::hint
**What you need:** the coefficients $\dfrac{f^{(k)}(0)}{k!}$.

**Steps:**
1. Find $f'$, $f''$, $f'''$, $f^{(4)}$.
2. Substitute $x=0$ and divide by the factorials.

::solution
We have $f'(x)=\dfrac{1}{1+x}$, $f''(x)=-\dfrac{1}{(1+x)^2}$, $f'''(x)=\dfrac{2}{(1+x)^3}$, $f^{(4)}(x)=-\dfrac{6}{(1+x)^4}$.

At $0$: $f(0)=0$, $f'(0)=1$, $f''(0)=-1$, $f'''(0)=2$, $f^{(4)}(0)=-6$. So
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{2}{6}x^3-\frac{6}{24}x^4+o(x^4)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+o(x^4).$$

**Answer.** $x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\dfrac{x^4}{4}+o(x^4)$.
:::

:::exercise
Write the Taylor expansion of $f(x)=\dfrac1x$ at $x_0=1$ up to $(x-1)^3$.

::hint
**What you need:** set $t=x-1$ and use the expansion of $\dfrac{1}{1+t}$.

**Steps:**
1. $\dfrac1x=\dfrac{1}{1+t}$ with $t=x-1\to0$.
2. Use $\dfrac{1}{1+t}=1-t+t^2-t^3+o(t^3)$.

::solution
Let $t=x-1$; as $x\to1$, $t\to0$. We have $\dfrac1x=\dfrac{1}{1+t}=(1+t)^{-1}$. By the expansion of $(1+t)^\alpha$ with $\alpha=-1$,
$$\frac{1}{1+t}=1-t+t^2-t^3+o(t^3).$$

Therefore $\dfrac1x=1-(x-1)+(x-1)^2-(x-1)^3+o\left((x-1)^3\right)$.

**Answer.** $1-(x-1)+(x-1)^2-(x-1)^3+o\left((x-1)^3\right)$.
:::

:::exercise
Find the Maclaurin expansion of $f(x)=\sin^2x$ up to $x^4$.

::hint
**What you need:** the double-angle identity $\sin^2x=\dfrac{1-\cos2x}{2}$; the expansion of $\cos u$.

**Steps:**
1. Expand $\cos2x$ up to $x^4$.
2. Substitute into the identity.

::solution
We have $\cos2x=1-\dfrac{(2x)^2}{2}+\dfrac{(2x)^4}{24}+o(x^4)=1-2x^2+\dfrac{2x^4}{3}+o(x^4)$. So
$$\sin^2x=\frac{1-\cos2x}{2}=x^2-\frac{x^4}{3}+o(x^4).$$

**Answer.** $x^2-\dfrac{x^4}{3}+o(x^4)$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{\sin x-x+\frac{x^3}{6}}{x^5}$.

::hint
**What you need:** the expansion of $\sin x$ up to $x^5$.

**Steps:**
1. $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$.
2. Substitute into the numerator and simplify.

::solution
We have $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$, so the numerator is $\dfrac{x^5}{120}+o(x^5)$. Therefore
$$\lim_{x\to0}\frac{\sin x-x+\frac{x^3}{6}}{x^5}=\frac{1}{120}.$$

**Answer.** $\dfrac{1}{120}$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{e^x\sin x-x(1+x)}{x^3}$.

::hint
**What you need:** multiply two expansions, keeping terms up to $x^3$.

**Steps:**
1. $e^x=1+x+\dfrac{x^2}{2}+o(x^2)$, $\sin x=x-\dfrac{x^3}{6}+o(x^3)$.
2. Multiply and find the coefficient of $x^3$.

::solution
Multiplying the two expansions and keeping terms up to $x^3$,
$$e^x\sin x=\left(1+x+\frac{x^2}{2}+o(x^2)\right)\left(x-\frac{x^3}{6}+o(x^3)\right)=x+x^2+\left(\frac12-\frac16\right)x^3+o(x^3).$$
So $e^x\sin x-x-x^2=\dfrac{x^3}{3}+o(x^3)$, and the limit is $\dfrac13$.

**Answer.** $\dfrac13$.
:::

:::exercise
Use the degree $3$ Maclaurin polynomial of $\ln(1+x)$ to estimate $\ln1.1$, and bound the error.

::hint
**What you need:** the Lagrange remainder with $f^{(4)}(x)=-\dfrac{6}{(1+x)^4}$.

**Steps:**
1. Find $T_3(0.1)$.
2. $|R_3(0.1)|=\dfrac{6}{(1+c)^4\cdot4!}\cdot0.1^4\leq\dfrac{0.1^4}{4}$.

::solution
We have $T_3(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$, so
$$\ln1.1\approx0.1-0.005+0.000333\approx0.095333.$$

By the Lagrange form, with $c\in(0, 0.1)$,
$$|R_3(0.1)|=\frac{6}{(1+c)^4}\cdot\frac{0.1^4}{24}\leq\frac{0.1^4}{4}=0.000025.$$

Therefore $\ln1.1\approx0.09533$ with an error of at most $0.000025$. The true value is $0.095310\ldots$

**Answer.** $\ln1.1\approx0.09533$, error at most $0.000025$.
:::

:::exercise
Let $f(x)=\arctan(x^2)$. Find $f^{(6)}(0)$.

::hint
**What you need:** $\arctan u=u-\dfrac{u^3}3+o(u^3)$; $f^{(n)}(0)=n!\,a_n$.

**Steps:**
1. Substitute $u=x^2$ to get the expansion up to $x^6$.
2. Read off the coefficient of $x^6$.

::solution
Substituting $u=x^2$: $\arctan(x^2)=x^2-\dfrac{x^6}3+o(x^6)$. The coefficient of $x^6$ is $a_6=-\dfrac13$, so
$$f^{(6)}(0)=6!\cdot\left(-\frac13\right)=-\frac{720}3=-240.$$

**Answer.** $-240$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}$.

::hint
**What you need:** expand $\cos x$ and $e^u$ with $u=-\dfrac{x^2}2$ up to $x^4$.

**Steps:**
1. Write both expansions up to $x^4$.
2. Subtract and divide by $x^4$.

::solution
We have $\cos x=1-\dfrac{x^2}2+\dfrac{x^4}{24}+o(x^4)$ and
$$e^{-x^2/2}=1-\frac{x^2}2+\frac12\left(\frac{x^2}2\right)^2+o(x^4)=1-\frac{x^2}2+\frac{x^4}8+o(x^4).$$
Subtracting: $\cos x-e^{-x^2/2}=\left(\dfrac1{24}-\dfrac18\right)x^4+o(x^4)=-\dfrac{x^4}{12}+o(x^4)$. Hence the limit is $-\dfrac1{12}$.

The two functions agree up to order two, so expanding only to $x^2$ would not show the difference.

**Answer.** $-\dfrac1{12}$.
:::

:::exercise Applied
In relativity, the kinetic energy of an object of mass $m$ moving at speed $v$ is $E=mc^2\left(\left(1-\dfrac{v^2}{c^2}\right)^{-\frac12}-1\right)$, where $c$ is the speed of light. Use the expansion of $(1+x)^\alpha$ to show that $E\approx\dfrac12mv^2$ when $v$ is small compared with $c$, and find what percentage of $\dfrac12mv^2$ the next correction term is when $v=0.1c$.

::hint
**What you need:** $(1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}{2}x^2+o(x^2)$ with $\alpha=-\dfrac12$, $x=-\dfrac{v^2}{c^2}$.

**Steps:**
1. Expand $(1-u)^{-\frac12}$ with $u=\dfrac{v^2}{c^2}$.
2. Multiply by $mc^2$ and compare the first two terms.

::solution
Let $u=\dfrac{v^2}{c^2}$. By the expansion of $(1+x)^\alpha$ with $\alpha=-\dfrac12$ and $x=-u$,
$$(1-u)^{-\frac12}=1+\frac12u+\frac{\left(-\frac12\right)\left(-\frac32\right)}{2}u^2+o(u^2)=1+\frac12u+\frac38u^2+o(u^2).$$

So
$$E=mc^2\left(\frac12\cdot\frac{v^2}{c^2}+\frac38\cdot\frac{v^4}{c^4}+\dots\right)=\frac12mv^2+\frac38\cdot\frac{mv^4}{c^2}+\dots$$
When $v$ is small compared with $c$, the second term is tiny, so $E\approx\dfrac12mv^2$, exactly the school physics formula.

The ratio of the correction term to $\dfrac12mv^2$ is $\dfrac34\cdot\dfrac{v^2}{c^2}$. For $v=0.1c$ this is $\dfrac34\cdot0.01=0.0075$, that is $0.75\%$.

**Answer.** $E\approx\dfrac12mv^2$; the correction is about $0.75\%$.
:::

:::exercise Challenge
Find constants $a$ and $b$ so that $x-(a+b\cos x)\sin x$ is an infinitesimal of the highest possible order as $x\to0$, and state that order.

::hint
**What you need:** the expansion of $\sin x$, and $\cos x\sin x=\dfrac12\sin2x$.

**Steps:**
1. Expand $(a+b\cos x)\sin x$ up to $x^5$.
2. Make the coefficient of $x$ equal to $1$ and the coefficient of $x^3$ equal to $0$.

::solution
We have $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$ and $\cos x\sin x=\dfrac12\sin2x=x-\dfrac{2x^3}{3}+\dfrac{2x^5}{15}+o(x^5)$. So
$$(a+b\cos x)\sin x=(a+b)x-\left(\frac a6+\frac{2b}{3}\right)x^3+\left(\frac{a}{120}+\frac{2b}{15}\right)x^5+o(x^5).$$

For the difference with $x$ to have the highest order, the coefficients of $x$ and $x^3$ must cancel:
$$a+b=1,\qquad\frac a6+\frac{2b}{3}=0.$$
The second equation gives $a=-4b$; substituting into the first gives $-3b=1$, so $b=-\dfrac13$ and $a=\dfrac43$.

Then the coefficient of $x^5$ in $(a+b\cos x)\sin x$ is $\dfrac{4/3}{120}-\dfrac{2}{45}=\dfrac{1}{90}-\dfrac{4}{90}=-\dfrac{1}{30}$, so
$$x-\left(\frac43-\frac13\cos x\right)\sin x=\frac{x^5}{30}+o(x^5).$$

Therefore $a=\dfrac43$, $b=-\dfrac13$, and the expression is an infinitesimal of order $5$.

**Answer.** $a=\dfrac43$, $b=-\dfrac13$; order $5$.
:::

## Mini test

:::quiz
::mc NB
The Maclaurin expansion of $e^x$ up to $x^3$ is
A. $1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}+o(x^3)$.
B. $1+x+x^2+x^3+o(x^3)$.
C. $x+\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$.
D. $1+x+\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$.
::key A
The coefficient of $x^k$ is $\frac{1}{k!}$. Option B is the expansion of $\frac{1}{1-x}$; option D mistakes $3!$ for $3$.

::mc TH
The coefficient of $x^3$ in the Maclaurin expansion of $\sin x$ is
A. $\dfrac16$.
B. $-\dfrac13$.
C. $-\dfrac16$.
D. $0$.
::key C
$\sin x=x-\frac{x^3}{3!}+\dots$, and $3!=6$.

::mc TH
$\displaystyle\lim_{x\to0}\frac{1-\cos x-\frac{x^2}{2}}{x^4}$ equals
A. $\dfrac1{24}$.
B. $0$.
C. $-\dfrac12$.
D. $-\dfrac1{24}$.
::key D
$1-\cos x=\frac{x^2}{2}-\frac{x^4}{24}+o(x^4)$, so the numerator is $-\frac{x^4}{24}+o(x^4)$.

::mc VD
A function $f$ has the expansion $f(x)=2-3x+5x^2+o(x^2)$ as $x\to0$. The value of $f''(0)$ is
A. $5$.
B. $10$.
C. $\dfrac52$.
D. $-3$.
::key B
The coefficient of $x^2$ is $\frac{f''(0)}{2!}=5$, so $f''(0)=10$.

::tf NB TH TH VD
Let $f(x)=e^{2x}$. Decide whether each statement is true or false:
a) The degree $1$ Maclaurin polynomial of $f$ is $1+2x$.
b) The coefficient of $x^2$ in the Maclaurin expansion of $f$ is $2$.
c) $f'''(0)=6$.
d) Using the degree $2$ Maclaurin polynomial, $e^{0.2}\approx1.22$.
::key T T F T
a) True: $f(0)=1$, $f'(0)=2$. b) True: $\frac{(2x)^2}{2}=2x^2$. c) False: $f'''(0)=8$. d) True: substituting $x=0.1$ gives $1+0.2+0.02=1.22$.

::sa TH
Find $\displaystyle\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$.
::key -0.5
$\ln(1+x)-x=-\frac{x^2}{2}+o(x^2)$, so the limit is $-\frac12=-0.5$.

::sa VD
Standing on a hill of height $h=0.1$ km looking out to sea, the distance to the horizon is $d=\sqrt{2Rh+h^2}$, where the Earth's radius is $R=6371$ km. Since $h$ is tiny compared with $R$, drop the $h^2$ term to get $d\approx\sqrt{2Rh}$. Find $d$ from this approximation, to the nearest km.
::key 36
$d\approx\sqrt{2\cdot6371\cdot0.1}=\sqrt{1274.2}\approx35.7$ km, which rounds to $36$ km.
:::
