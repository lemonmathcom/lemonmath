---
title: "Integration"
slug: integration-grade-12
grade: 12
chapter: integrals
description: "Explore integration with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 12."
---

## Getting started

A window has a parabolic arch, so multiplying the width by the height would overestimate the glass needed. How could you use the equation of the arch to work out the exact area?

Working out the exact area under the arch is a job for integration. This guide moves from antiderivatives to definite integrals and their geometric uses, such as area and volume.

## Key ideas

:::definition Antiderivative
Let $f(x)$ be defined on an interval $K$ (open, closed or half-open). A function $F(x)$ is an **antiderivative** of $f(x)$ on $K$ if
$$F'(x)=f(x)\quad\text{for every } x\in K.$$
:::

:::theorem The family of antiderivatives
If $F(x)$ is an antiderivative of $f(x)$ on $K$, then every antiderivative of $f(x)$ on $K$ has the form $F(x)+C$, where $C$ is a constant. We write
$$\int f(x)\,dx=F(x)+C.$$
:::

:::theorem Rules for antiderivatives
If $f$ and $g$ have antiderivatives on $K$ and $k$ is a non-zero constant, then
$$\int k f(x)\,dx=k\int f(x)\,dx,\qquad \int\big(f(x)\pm g(x)\big)\,dx=\int f(x)\,dx\pm\int g(x)\,dx.$$
:::

:::definition Definite integral
Let $f(x)$ be continuous on $[a, b]$ and let $F(x)$ be an antiderivative of $f(x)$ there. The difference $F(b)-F(a)$ is called the **definite integral** of $f(x)$ from $a$ to $b$, written
$$\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a).$$
The number $a$ is the **lower limit** and $b$ the **upper limit**. By convention $\displaystyle\int_a^a f(x)\,dx=0$ and $\displaystyle\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$.
:::

:::theorem Geometric meaning
If $f$ is continuous and non-negative on $[a, b]$, then $\displaystyle\int_a^b f(x)\,dx$ is the area of the region bounded by the graph $y=f(x)$, the $x$-axis and the lines $x=a$ and $x=b$.
:::

:::theorem Properties
Let $f$ and $g$ be continuous on an interval containing $a$, $b$, $c$, and let $k$ be a constant. Then
- $\displaystyle\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx$;
- $\displaystyle\int_a^b\big(f(x)\pm g(x)\big)\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx$;
- $\displaystyle\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$.
:::

:::theorem Area of a plane region
- The region bounded by the graph of a continuous function $y=f(x)$, the $x$-axis and the lines $x=a$, $x=b$ $(a<b)$ has area
$$S=\int_a^b\lvert f(x)\rvert\,dx.$$
- The region bounded by the graphs of continuous functions $y=f(x)$, $y=g(x)$ and the lines $x=a$, $x=b$ has area
$$S=\int_a^b\lvert f(x)-g(x)\rvert\,dx.$$
:::

:::theorem Volume of a solid
A solid lies between the planes perpendicular to the $x$-axis at $x=a$ and $x=b$. If the cross-section at $x$ $(a\le x\le b)$ has a continuous area $S(x)$, the volume of the solid is
$$V=\int_a^b S(x)\,dx.$$
:::

:::theorem Volume of a solid of revolution
$$V=\pi\int_a^b f^2(x)\,dx.$$
:::

## Worked examples

### Example 1. Testing a family of antiderivatives

Use this to check a family of antiderivatives, remembering the constant C.

:::example
Consider the function $f(x)=3x^2+2\cos x$. Decide whether each statement is true or false.

a) $F(x)=x^3+2\sin x$ is an antiderivative of $f(x)$.

b) $F(x)=x^3-2\sin x+5$ is an antiderivative of $f(x)$.

c) The antiderivative $G(x)$ of $f(x)$ with $G(0)=1$ is $G(x)=x^3+2\sin x+1$.

d) For $G(x)$ in c), $G\left(\dfrac{\pi}{2}\right)=\dfrac{\pi^3}{8}+2$.

**Key idea.** $F$ is an antiderivative of $f$ when $F'=f$; the condition $G(0)=1$ fixes the constant $C$.

**How to start**
1. Differentiate the functions in a) and b).
2. Find $C$ in c), then substitute $x=\dfrac{\pi}{2}$ for d).

**Solution**

The function $f(x)=3x^2+2\cos x$ is defined on $\mathbb{R}$. A function $F(x)$ is an antiderivative of $f(x)$ if and only if $F'(x)=f(x)$.

a) **True.** We have $(x^3+2\sin x)'=3x^2+2\cos x=f(x)$, so $F(x)=x^3+2\sin x$ is an antiderivative of $f(x)$.

b) **False.** We have $(x^3-2\sin x+5)'=3x^2-2\cos x\neq3x^2+2\cos x=f(x)$, so $F(x)=x^3-2\sin x+5$ is not an antiderivative of $f(x)$.

c) **True.** The family of antiderivatives of $f(x)$ is $G(x)=x^3+2\sin x+C$. From $G(0)=0+2\cdot0+C=C=1$ we get $G(x)=x^3+2\sin x+1$.

d) **False.** For $G(x)=x^3+2\sin x+1$, we have
$$G\left(\frac{\pi}{2}\right)=\frac{\pi^3}{8}+2\sin\frac{\pi}{2}+1=\frac{\pi^3}{8}+2\cdot1+1=\frac{\pi^3}{8}+3\neq\frac{\pi^3}{8}+2.$$

So claims a), c) are true; claims b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

### Example 2. Combining two definite integrals

Definite integrals over neighbouring intervals can be combined, which often saves a calculation.

:::example
Given $\displaystyle\int_1^3 f(x)\,dx=5$ and $\displaystyle\int_1^3 g(x)\,dx=-2$, find $\displaystyle\int_1^3\big(3f(x)-2g(x)+x\big)\,dx$.

**Key idea.** Split the sum and take constants outside the integral.

**How to start**
1. Write it as $3\cdot5-2\cdot(-2)+\displaystyle\int_1^3x\,dx$.
2. Evaluate $\displaystyle\int_1^3x\,dx$.

**Solution**

First, we compute the integral of $x$:
$$\int_1^3x\,dx=\left[\frac{x^2}{2}\right]_1^3=\frac92-\frac12=4.$$

By linearity of the integral,
$$\int_1^3\big(3f(x)-2g(x)+x\big)\,dx=3\int_1^3f(x)\,dx-2\int_1^3g(x)\,dx+\int_1^3x\,dx.$$

Substituting $\displaystyle\int_1^3f(x)\,dx=5$, $\displaystyle\int_1^3g(x)\,dx=-2$ and $\displaystyle\int_1^3x\,dx=4$, we get
$$3\cdot5-2\cdot(-2)+4=15+4+4=23.$$

So the required integral equals $23$.
:::

### Example 3. From a plane region to a solid of revolution

Integration gives areas of plane regions and volumes of solids of revolution, as long as the limits are right.

:::example
Let $H$ be the region bounded by the graph of $y=x^2-4$ and the $x$-axis. Decide whether each statement is true or false.

a) $H$ lies between the lines $x=-2$ and $x=2$.

b) The area of $H$ is $\displaystyle\int_{-2}^2(x^2-4)\,dx$.

c) The area of $H$ is $\dfrac{32}{3}$.

d) Rotating $H$ about the $x$-axis gives a solid of revolution of volume $\dfrac{512\pi}{15}$.

**Key idea.** $x^2-4\le0$ on $[-2, 2]$; $V=\pi\displaystyle\int f^2dx$.

**How to start**
1. Find where the graph meets the $x$-axis.
2. Find the area using $4-x^2$, then evaluate $\pi\displaystyle\int_{-2}^2(x^2-4)^2dx$.

**Solution**

The region $H$ is bounded by the graph of $y=x^2-4$ and the $x$-axis. The intersection points satisfy $x^2-4=0\iff x=\pm2$.

a) **True.** The graph meets the $x$-axis at $x=-2$ and $x=2$, so $H$ lies between the lines $x=-2$ and $x=2$.

b) **False.** We have $x^2-4\le0$ on $[-2, 2]$, so $\displaystyle\int_{-2}^2(x^2-4)\,dx$ is negative. Indeed,
$$\int_{-2}^2(x^2-4)\,dx=\left[\frac{x^3}{3}-4x\right]_{-2}^2=-\frac{32}{3}<0,$$
so it cannot be the area of $H$.

c) **True.** Since $x^2-4\le0$ on $[-2, 2]$, the area of $H$ is
$$S=\int_{-2}^2|x^2-4|\,dx=\int_{-2}^2(4-x^2)\,dx=\left[4x-\frac{x^3}{3}\right]_{-2}^2=\frac{16}{3}-\left(-\frac{16}{3}\right)=\frac{32}{3}.$$

d) **True.** The volume of the solid obtained by rotating $H$ about the $x$-axis is $V=\pi\displaystyle\int_{-2}^2(x^2-4)^2\,dx$. Expand $(x^2-4)^2=x^4-8x^2+16$. The antiderivative below is odd, so its value at $-2$ is the negative of its value at $2$. Subtracting the lower endpoint therefore doubles the value at $2$.
$$V=\pi\left[\frac{x^5}{5}-\frac{8x^3}{3}+16x\right]_{-2}^2=2\pi\left(\frac{32}{5}-\frac{64}{3}+32\right)=\frac{512\pi}{15}.$$

So statements a), c), d) are true; statement b) is false.

**Answer.** a) True; b) False; c) True; d) True.
:::

### Example 4. Integrating a polynomial term by term

With a polynomial, integrate one term at a time and then add the results.

:::example
Find $\displaystyle\int(3x^2-4x+5)\,dx$.

**Solution**

Applying the formula for the antiderivative of $x^{\alpha}$ to each term, we have

$$\int(3x^2-4x+5)\,dx=3\cdot\frac{x^3}{3}-4\cdot\frac{x^2}{2}+5x+C=x^3-2x^2+5x+C.$$

**Check.** $(x^3-2x^2+5x)'=3x^2-4x+5$, which is the original function.

So $\displaystyle\int(3x^2-4x+5)\,dx=x^3-2x^2+5x+C$.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Using the power rule for $\dfrac1x$.**

**Common slip.** $\displaystyle\int x^{-1}dx=\frac{x^0}{0}+C$.

**Why?** The formula $\dfrac{x^{\alpha+1}}{\alpha+1}$ only works when $\alpha\neq-1$.

**Try this instead.** $\displaystyle\int\frac1x\,dx=\ln\lvert x\rvert+C$.
:::

:::warning
**Subtracting the wrong way round.**

**Common slip.** $\displaystyle\int_1^2(3x^2-2x+1)\,dx=F(1)-F(2)=-5$.

**Why?** The definition is $F(\text{upper limit})-F(\text{lower limit})$.

**Try this instead.** $F(2)-F(1)=5$.
:::

:::warning
**Forgetting the absolute value.**

**Common slip.** The area bounded by $y=x^2-2x$, the $x$-axis, $x=0$ and $x=3$ is $\displaystyle\int_0^3(x^2-2x)\,dx=0$.

**Why?** The part below the axis gives a negative integral.

**Try this instead.** Split at $x=2$ to get $\dfrac83$.
:::

:::warning
**The wrong sign with $\sin x$.**

**Common slip.** $\displaystyle\int\sin x\,dx=\cos x+C$.

**Why?** $(\cos x)'=-\sin x$.

**Try this instead.** $\displaystyle\int\sin x\,dx=-\cos x+C$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Differentiate an antiderivative to check it. For an area, first mark any points where the curve crosses the horizontal axis.

### Recall

:::exercise Recall
Evaluate $\displaystyle\int_0^2(x^3-2x+3)\,dx$.

::hint
**Key idea.** $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.

**How to start**
1. Find an antiderivative $F(x)=\dfrac{x^4}{4}-x^2+3x$.
2. Compute $F(2)-F(0)$.

::solution
An antiderivative of $f(x)=x^3-2x+3$ is $F(x)=\dfrac{x^4}{4}-x^2+3x$. By the fundamental theorem of calculus, $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$, we have
$$\begin{aligned}\int_0^2(x^3-2x+3)\,dx&=\left[\frac{x^4}{4}-x^2+3x\right]_0^2\\&=\left(\frac{2^4}{4}-2^2+3\cdot2\right)-0\\&=(4-4+6)-0=6.\end{aligned}$$

So the integral equals $6$.
:::

:::exercise Recall
Find $\displaystyle\int(4x^3-6x+7)\,dx$.

::hint
**Key idea.** $\displaystyle\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C$ and the rule for sums.

**How to start**
1. Find the antiderivative of each term.
2. Add a constant $C$ and check by differentiating.

::solution
We use the formulas $\displaystyle\int x^{\alpha}\,dx=\dfrac{x^{\alpha+1}}{\alpha+1}+C$ $(\alpha\neq-1)$ and $\displaystyle\int k\,dx=kx+C$, together with the properties for the antiderivative of a sum and of a constant multiple of a function.

We have
$$\int(4x^3-6x+7)\,dx=4\cdot\frac{x^4}{4}-6\cdot\frac{x^2}{2}+7x+C=x^4-3x^2+7x+C.$$

So the required family is $x^4-3x^2+7x+C$.
:::

### Understanding

:::exercise Understanding
Find the area of the region bounded by the graph of $y=x^3$, the $x$-axis and the lines $x=-1$, $x=2$.

::hint
**Key idea.** $x^3<0$ when $x<0$, so we must split at $x=0$.

**How to start**
1. Evaluate $\displaystyle\int_{-1}^0x^3dx$ and $\displaystyle\int_0^2x^3dx$.
2. Take the absolute value of each part and add.

::solution
The region is bounded by the graph of $y=x^3$, the $x$-axis and the lines $x=-1$, $x=2$.

We have $x^3=0\iff x=0$, with $x^3<0$ for $x<0$ and $x^3>0$ for $x>0$. Since $x^3$ changes sign at $x=0\in[-1, 2]$, we split $[-1, 2]$ into $[-1, 0]$ and $[0, 2]$:
$$S=\int_{-1}^2|x^3|\,dx=\int_{-1}^0|x^3|\,dx+\int_0^2|x^3|\,dx.$$

We compute each integral:
$$\int_{-1}^0x^3\,dx=\left[\frac{x^4}{4}\right]_{-1}^0=0-\frac14=-\frac14,\qquad\int_0^2x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=4-0=4.$$

Hence
$$S=\left|-\frac14\right|+|4|=\frac14+4=\frac{17}{4}.$$

So the area of the region is $\dfrac{17}{4}$.
:::

:::exercise Understanding
Find $\displaystyle\int\left(5e^x-2\sin x+\frac{1}{\sin^2x}\right)dx$.

::hint
**Key idea.** The $e^x$, $\sin x$ and $\dfrac{1}{\sin^2x}$ rows of the table.

**How to start**
1. Write the antiderivative of each term, watching the two minus signs.
2. Put them together and add $C$.

::solution
The integrand is defined on any interval where $\sin x\neq0$, that is, where $x\neq k\pi$ $(k\in\mathbb{Z})$.

Using the formulas $\displaystyle\int e^x\,dx=e^x+C$, $\displaystyle\int\sin x\,dx=-\cos x+C$ and $\displaystyle\int\frac{1}{\sin^2x}\,dx=-\cot x+C$, we have
$$\int\left(5e^x-2\sin x+\frac{1}{\sin^2x}\right)dx=5e^x-2(-\cos x)+(-\cot x)+C=5e^x+2\cos x-\cot x+C.$$

So the required family is $5e^x+2\cos x-\cot x+C$.
:::

:::exercise Understanding
Find $\displaystyle\int(2x-1)^2\,dx$.

::hint
**Key idea.** Do not find the antiderivative of a square by "squaring the antiderivative"; expand first.

**How to start**
1. Expand $(2x-1)^2=4x^2-4x+1$.
2. Find the antiderivative of the polynomial.

::solution
Expanding the square, we have $(2x-1)^2=4x^2-4x+1$.

Hence
$$\int(2x-1)^2\,dx=\int(4x^2-4x+1)\,dx=4\cdot\frac{x^3}{3}-4\cdot\frac{x^2}{2}+x+C=\frac{4x^3}{3}-2x^2+x+C.$$

So the required family is $\dfrac43x^3-2x^2+x+C$.
:::

### Application

:::exercise Application
Consider the integral $I=\displaystyle\int_0^3\lvert x-2\rvert\,dx$. Decide whether each statement is true or false.

a) On $[0, 2]$, $\lvert x-2\rvert=2-x$.

b) $I=\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$.

c) $I=\dfrac52$.

d) $\displaystyle\int_3^0\lvert x-2\rvert\,dx=\dfrac52$.

::hint
**Key idea.** Split the interval where $x-2$ changes sign; swapping the limits changes the sign.

**How to start**
1. Find the sign of $x-2$ on $[0, 2]$ and on $[2, 3]$.
2. Evaluate the two smaller integrals and add.

::solution
$x-2=0\iff x=2$, so the sign of $x-2$ changes at $x=2$.

a) **True.** For $x\in[0, 2]$ we have $x\le2$, so $x-2\le0$. Hence $\lvert x-2\rvert=-(x-2)=2-x$.

b) **False.** We have $\displaystyle\int_0^3(x-2)\,dx=\left[\frac{x^2}{2}-2x\right]_0^3=\frac92-6=-\frac32$, so $\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$. However, by part c) we have $I=\dfrac52\neq\dfrac32$. So the absolute value cannot be moved outside the integral sign.

c) **True.** Split $[0, 3]$ at $x=2$: on $[0, 2]$ we have $\lvert x-2\rvert=2-x$, and on $[2, 3]$ we have $\lvert x-2\rvert=x-2$. Hence
$$I=\int_0^2(2-x)\,dx+\int_2^3(x-2)\,dx=\left[2x-\frac{x^2}{2}\right]_0^2+\left[\frac{x^2}{2}-2x\right]_2^3=2+\frac12=\frac52.$$

d) **False.** Swapping the limits changes the sign, so
$$\int_3^0\lvert x-2\rvert\,dx=-\int_0^3\lvert x-2\rvert\,dx=-\frac52.$$
This is not $\dfrac52$.

So statements a), c) are true; statements b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

:::exercise Application
A tank already holds $200$ litres of water. A pump is switched on, and $t$ minutes later the volume of water is changing at the rate $V'(t)=6t+20$ (litres per minute). How many litres are in the tank after $10$ minutes?

::hint
**Key idea.** The volume $V(t)$ is an antiderivative of $V'(t)$; at the start, $V(0)=200$.

**How to start**
1. Find $V(t)=3t^2+20t+C$.
2. Use $V(0)=200$ to find $C$, then compute $V(10)$.

::solution
Let $V(t)$ (litres) be the volume of water in the tank after $t$ minutes. We have $V(t)=\displaystyle\int(6t+20)\,dt=3t^2+20t+C$. Since $V(0)=C=200$, $V(t)=3t^2+20t+200$.

So after $10$ minutes the tank holds $V(10)=300+200+200=700$ litres.
:::

:::exercise Application
A window has the shape of the region bounded by the parabola $y=1.5-1.5x^2$ and the $x$-axis (units in metres): it is $2$ m wide and $1.5$ m high. The glass costs $800$ thousand đồng per square metre. Find the cost of the glass for this window.

::hint
**Key idea.** The area of the window is the integral of a non-negative function between its two crossings of the $x$-axis.

**How to start**
1. The crossings with the $x$-axis are $x=\pm1$.
2. Evaluate $S=\displaystyle\int_{-1}^1(1.5-1.5x^2)\,dx$, then multiply by the price.

::solution
Let $S$ (m²) be the area of the window and $T$ (thousand đồng) the cost of the glass.

The parabola $y=1.5-1.5x^2$ meets the $x$-axis when $1.5-1.5x^2=0\iff x^2=1\iff x=\pm1$. So the window is $2$ m wide, as stated, and $y\ge0$ on $[-1, 1]$.

The area of the window is
$$S=\int_{-1}^1(1.5-1.5x^2)\,dx=\left[1.5x-0.5x^3\right]_{-1}^1=(1.5-0.5)-(-1.5+0.5)=1-(-1)=2\ (\text{m}^2).$$

The glass costs $800$ thousand đồng per square metre, so
$$T=2\cdot800=1600\ (\text{thousand đồng}).$$

So the glass for the window costs $1600$ thousand đồng ($1.6$ million đồng).

**Answer.** $1\,600$ thousand đồng ($1.6$ million đồng).
:::

### Challenge

:::exercise Challenge
Find $\displaystyle\int\sin^2\frac{x}{2}\,dx$.

::hint
**Key idea.** The double-angle formula (grade 11): $\cos x=1-2\sin^2\dfrac x2$, so $\sin^2\dfrac x2=\dfrac{1-\cos x}{2}$.

**How to start**
1. Replace $\sin^2\dfrac x2$ by $\dfrac12-\dfrac12\cos x$.
2. Find the antiderivative term by term.

::solution
Using the half-angle formula $\sin^2\alpha=\dfrac{1-\cos2\alpha}{2}$ with $\alpha=\dfrac x2$, we have
$$\sin^2\frac x2=\frac{1-\cos x}{2}=\frac12-\frac12\cos x.$$

Hence
$$\int\sin^2\frac x2\,dx=\int\left(\frac12-\frac12\cos x\right)dx=\frac x2-\frac12\sin x+C.$$

Check: $\left(\dfrac x2-\dfrac12\sin x\right)'=\dfrac12-\dfrac12\cos x=\dfrac{1-\cos x}{2}=\sin^2\dfrac x2$ (correct).

So $\displaystyle\int\sin^2\frac x2\,dx=\dfrac x2-\dfrac{\sin x}{2}+C$.
:::

:::exercise Challenge
Water flows from a tap at $q(t)=3t^2-12t+15$ litres per minute, where $t$ is measured in minutes and $0\le t\le4$. How much water flows out in those four minutes? What is the average flow rate?

::hint
The rate stays positive because $q(t)=3(t-2)^2+3$. What does the area under the rate graph represent?

::solution
The volume is $V=\int_0^4q(t)\,dt=[t^3-6t^2+15t]_0^4=28$ litres. Dividing the total volume by the four minutes gives an average flow rate of $28/4=7$ litres per minute.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Antiderivatives](lesson:antiderivatives)
- [Definite integrals](lesson:definite-integrals)
- [Applications of integrals: area and volume](lesson:integral-applications)

When you can work through the examples on your own, the [chapter review test](review:integrals) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
