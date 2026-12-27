---
title: The definite integral and its applications
description: The integral as a limit of Riemann sums, differentiating integrals with variable limits, then area, arc length, volume and surface area of revolution.
minutes: 55
---

:::goals
- Understand the definite integral as a limit of Riemann sums, and recognise a limit of a sum that is really an integral.
- Differentiate an integral whose limits are functions, and use this in limit questions.
- Find areas of plane regions, including in polar coordinates, and lengths of curves.
- Find volumes and surface areas of solids of revolution, choosing between slicing and the shell method.
:::

At school, integrals are introduced through antiderivatives: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. That is a way of computing, but not yet a definition. The original idea of the integral is to cut into pieces and add them up: to find the area under a curve, slice it into many narrow strips, treat each strip as almost a rectangle, and add up the areas of the rectangles.

The idea "cut up, approximate, add up, take the limit" is more powerful than you might think. Replace "rectangular strip" by "short line segment" and you get the length of a curve; replace it by "thin disc" and you get the volume of a vase. This lesson goes from the definition to those applications, and you will see that every formula comes from one single way of thinking.

:::note Where this sits in a syllabus
This matches the section on definite integrals and their geometric applications in the integration chapter of Calculus I; at MIT it belongs to 18.01.
:::

## Riemann sums and the definition of the integral

:::definition Definite integral
Divide $[a, b]$ by points $a=x_0<x_1<\dots<x_n=b$, let $\Delta x_i=x_i-x_{i-1}$ and choose points $\xi_i\in[x_{i-1}, x_i]$. The sum
$$S_n=\sum_{i=1}^nf(\xi_i)\,\Delta x_i$$
is called a **Riemann sum**. If $S_n$ has a finite limit $I$ as the length of the longest subinterval tends to $0$, whatever the division and the choice of the $\xi_i$, then $f$ is **integrable** on $[a, b]$ and $\displaystyle\int_a^bf(x)\,dx=I$.
:::

Every function continuous on $[a, b]$ is integrable, and so is any bounded function with finitely many discontinuities. Dividing $[0, 1]$ into $n$ equal parts and choosing $\xi_i=\dfrac in$ gives a very useful formula:
$$\lim_{n\to\infty}\frac1n\sum_{i=1}^nf\left(\frac in\right)=\int_0^1f(x)\,dx.$$
It turns a hard limit of a sum into an easy integral.

## The fundamental theorem and variable limits

:::theorem The fundamental theorem of calculus
Let $f$ be continuous on $[a, b]$.
- The function $\Phi(x)=\displaystyle\int_a^xf(t)\,dt$ is differentiable and $\Phi'(x)=f(x)$.
- If $F$ is an antiderivative of $f$, then $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ (the Newton–Leibniz formula).
:::

The first part says that differentiation and integration undo each other. Combined with the chain rule, when the limits are functions we get
$$\frac{d}{dx}\int_{v(x)}^{u(x)}f(t)\,dt=f\left(u(x)\right)u'(x)-f\left(v(x)\right)v'(x).$$

:::example A limit containing an integral
Find $\displaystyle\lim_{x\to0}\frac{\int_0^x\sin(t^2)\,dt}{x^3}$.

**Solution.** As $x\to0$, the numerator $\displaystyle\int_0^x\sin(t^2)\,dt\to0$ and the denominator $x^3\to0$; this is a $\frac00$ form. By the fundamental theorem, the derivative of the numerator is $\sin(x^2)$. By L'Hôpital's rule,
$$\lim_{x\to0}\frac{\int_0^x\sin(t^2)\,dt}{x^3}=\lim_{x\to0}\frac{\sin(x^2)}{3x^2}=\frac13,$$
because $\sin(x^2)\sim x^2$ as $x\to0$.

Therefore the limit is $\dfrac13$. The function $\sin(t^2)$ has no elementary antiderivative, yet we found the limit without needing one.
:::

## Area, arc length and polar coordinates

The area of the region bounded by $y=f(x)$, $y=g(x)$, $x=a$ and $x=b$ is $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$. For the other applications, consider a small piece corresponding to $dx$ and add them up.

| Quantity | Small piece | Formula |
|---|---|---|
| Arc length of $y=f(x)$ | $ds=\sqrt{dx^2+dy^2}$ | $L=\displaystyle\int_a^b\sqrt{1+f'(x)^2}\,dx$ |
| Area in polar coordinates $r=r(\varphi)$ | sector $\dfrac12r^2\,d\varphi$ | $S=\dfrac12\displaystyle\int_\alpha^\beta r(\varphi)^2\,d\varphi$ |
| Volume about $Ox$ | disc $\pi f(x)^2\,dx$ | $V=\pi\displaystyle\int_a^bf(x)^2\,dx$ |
| Volume about $Oy$ ($0\leq a<b$) | shell $2\pi xf(x)\,dx$ | $V=2\pi\displaystyle\int_a^bx\,f(x)\,dx$ |
| Surface area about $Ox$ | band $2\pi f(x)\,ds$ | $S=2\pi\displaystyle\int_a^bf(x)\sqrt{1+f'(x)^2}\,dx$ |

In polar coordinates, a point is given by its distance $r$ from the origin and its angle $\varphi$ from the positive $x$-axis, with $x=r\cos\varphi$ and $y=r\sin\varphi$. Many beautiful curves, such as the heart-shaped cardioid or many-petalled roses, have very short polar equations.

:::example Arc length and the cardioid
Find the length of the curve $y=x^{\frac32}$ for $0\leq x\leq4$, and the area enclosed by the cardioid $r=1+\cos\varphi$.

**Solution.** For $y=x^{\frac32}$, $y'=\dfrac32x^{\frac12}$, so $1+y'^2=1+\dfrac94x$. Let $u=1+\dfrac94x$, $du=\dfrac94dx$:
$$L=\int_0^4\sqrt{1+\frac94x}\,dx=\frac49\cdot\frac23\left[u^{\frac32}\right]_1^{10}=\frac{8}{27}\left(10\sqrt{10}-1\right)\approx9.07.$$

For the cardioid, $\varphi$ goes once round from $0$ to $2\pi$:
$$S=\frac12\int_0^{2\pi}(1+\cos\varphi)^2\,d\varphi=\frac12\int_0^{2\pi}\left(1+2\cos\varphi+\frac{1+\cos2\varphi}{2}\right)d\varphi=\frac12\cdot\frac32\cdot2\pi=\frac{3\pi}{2}.$$

Therefore the curve has length about $9.07$ and the cardioid has area $\dfrac{3\pi}{2}$. Notice that the integrals of $\cos\varphi$ and $\cos2\varphi$ over a full turn are both $0$.
:::

## Volume and surface area of revolution

:::example The volume and surface area of a sphere
Prove that a sphere of radius $R$ has volume $\dfrac43\pi R^3$ and surface area $4\pi R^2$.

**Solution.** The sphere is formed by rotating the semicircle $y=\sqrt{R^2-x^2}$, $-R\leq x\leq R$, about the $x$-axis. The volume is
$$V=\pi\int_{-R}^R\left(R^2-x^2\right)dx=\pi\left[R^2x-\frac{x^3}{3}\right]_{-R}^{R}=\pi\left(2R^3-\frac{2R^3}{3}\right)=\frac43\pi R^3.$$

For the surface area, $y'=\dfrac{-x}{\sqrt{R^2-x^2}}$, so $y\sqrt{1+y'^2}=\sqrt{R^2-x^2}\cdot\dfrac{R}{\sqrt{R^2-x^2}}=R$. So
$$S=2\pi\int_{-R}^RR\,dx=4\pi R^2.$$

Therefore we recover two formulas familiar from school. Interestingly, on a sphere every band of the same width along the $x$-axis has the same area, because the integrand is the constant $R$.
:::

:::example A spherical water tank
A water tank is a sphere with inner radius $1$ m. When the water is $0.5$ m deep, measured from the bottom of the tank, how many litres of water are in it? Give your answer to the nearest litre.

**Solution.** Put the $x$-axis vertical through the centre, with the bottom of the tank at $x=-R$. The water is a spherical cap of height $h$, formed by rotating $y=\sqrt{R^2-x^2}$ for $-R\leq x\leq-R+h$ about the $x$-axis:
$$V=\pi\int_{-R}^{-R+h}\left(R^2-x^2\right)dx=\pi h^2\left(R-\frac h3\right).$$
(You can check the last equality by expanding both sides.) With $R=1$ and $h=0.5$,
$$V=\pi\cdot0.25\cdot\left(1-\frac16\right)=\frac{5\pi}{24}\approx0.6545\ \text{m}^3.$$

Therefore the tank holds about $654$ litres. The water is a quarter of the diameter deep, yet it fills less than a sixth of the tank, whose full volume is $\dfrac43\pi\approx4.19$ m$^3$, about $4189$ litres.
:::

:::warning Common slips
- **Forgetting the absolute value for area.** If the two curves cross inside the interval, split the interval at the crossing point.
- **Using $\pi\int(f-g)^2$ for the region between two curves.** It should be $\pi\int\left(f^2-g^2\right)dx$ when $f\geq g\geq0$: the volume of a washer, not the square of the difference.
- **Forgetting the $\dfrac12$ in the polar area formula**, or choosing the wrong range of $\varphi$ so that the curve is counted twice.
- **Differentiating an integral with a variable limit and forgetting to multiply by $u'(x)$.**
:::

## Common exam question types

Definite integrals carry the most marks in a Calculus 1 exam, because they bring both computational and geometric questions. The table collects the common types and how to spot them.

| Type | How to spot it | What to do |
|---|---|---|
| The limit of a sum | $\frac1n\sum f\left(\frac kn\right)$ | recognise the Riemann sum of $\int_0^1f(x)\,dx$ |
| The derivative of an integral | a limit depends on $x$, or $x$ appears inside the integrand | Newton–Leibniz with a variable limit; move $x$ outside the integral first |
| Even and odd functions on a symmetric interval | $\int_{-a}^a$ | an odd function gives $0$, an even one gives $2\int_0^a$ |
| Area | "bounded by the curves" | find the intersections, decide which graph is on top, integrate the difference |
| Volume of revolution | rotation about $Ox$ or $Oy$ | about $Ox$: $\pi\int f^2$; about $Oy$: shells $2\pi\int x|f|$ |
| Bounding an integral | "prove $a\le\int\le b$" | bound the integrand on the interval, then integrate both sides |

:::example Volume about the $y$-axis by shells (exam style)
Find the volume of the solid formed by rotating the region bounded by $y=2x-x^2$ and $y=0$ about the $y$-axis.

**Solution.** The parabola meets the $x$-axis at $x=0$ and $x=2$. Working in $y$ would mean solving for $x$ in terms of $y$, giving two branches, which is awkward. The shell method avoids this: each thin strip at $x$, of width $dx$, sweeps out a cylindrical shell of radius $x$ and height $2x-x^2$, with volume about $2\pi x(2x-x^2)\,dx$. Hence
$$V=2\pi\int_0^2x(2x-x^2)\,dx=2\pi\left[\frac{2x^3}3-\frac{x^4}4\right]_0^2=2\pi\left(\frac{16}3-4\right)=\frac{8\pi}3.$$

Therefore the volume is $\dfrac{8\pi}3$. The figure shades the region being rotated; the axis of rotation is the $y$-axis.
:::

:::graph The region under the parabola $y=2x-x^2$, rotated about the $y$-axis
alt: The shaded region lies between the parabola y equals 2x minus x squared and the x-axis, from x equals 0 to x equals 2, with the vertex of the parabola at the point (1, 1)
x: -2.5..2.5
y: -0.5..1.5
plot: 2*x-x^2 ; 0..2
fill: 2*x-x^2 ; 0 ; 0..2
point: (1, 1)
:::

:::example An odd function and a semicircle (exam style)
Evaluate $\displaystyle\int_{-1}^1\left(x^3\cos x+\sqrt{1-x^2}\right)dx$.

**Solution.** Split into two integrals. The function $x^3\cos x$ is odd (replacing $x$ by $-x$ changes its sign), so its integral over the symmetric interval $[-1,1]$ is $0$. There is no need to find an antiderivative, which would take three integrations by parts.

The graph of $y=\sqrt{1-x^2}$ is the upper half of the unit circle, so $\displaystyle\int_{-1}^1\sqrt{1-x^2}\,dx$ is the area of a semicircle of radius $1$, that is $\dfrac\pi2$.

Therefore the integral equals $0+\dfrac\pi2=\dfrac\pi2$. These two "look at the properties before computing" tricks often save several minutes in an exam.
:::

## Key terms

:::terms
- Riemann sum | tổng Riemann
- integrable | khả tích
- fundamental theorem of calculus | định lí cơ bản của giải tích
- integral with a variable limit | tích phân cận biến thiên
- arc length | độ dài cung
- polar coordinates | toạ độ cực
- solid of revolution | vật thể tròn xoay
- shell method | phương pháp vỏ trụ
:::

## Summary

- $\int_a^bf=\lim\sum f(\xi_i)\Delta x_i$; with equal parts on $[0,1]$: $\lim\frac1n\sum f\left(\frac in\right)=\int_0^1f$.
- $\frac{d}{dx}\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$.
- Arc length $\int\sqrt{1+f'^2}$; polar area $\frac12\int r^2d\varphi$.
- About $Ox$: $V=\pi\int f^2$, $S=2\pi\int f\sqrt{1+f'^2}$; about $Oy$: $V=2\pi\int xf$.

## Practice

For geometry questions, sketch the region and one typical "small piece" before writing the integral. The sketch tells you the limits and the integrand.

:::exercise
Using the definition with equal parts and $\xi_i=\dfrac in$, find $\displaystyle\int_0^1x^2\,dx$. You may use $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}$.

::hint
**What you need:** a Riemann sum with $\Delta x=\dfrac1n$.

**Steps:**
1. Write $S_n=\dfrac1n\displaystyle\sum_{i=1}^n\dfrac{i^2}{n^2}$.
2. Use the sum of squares formula and let $n\to\infty$.

::solution
With equal parts, $\Delta x=\dfrac1n$ and $f(\xi_i)=\dfrac{i^2}{n^2}$. So
$$S_n=\sum_{i=1}^n\frac{i^2}{n^2}\cdot\frac1n=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}=\frac{(n+1)(2n+1)}{6n^2}.$$
As $n\to\infty$, $S_n\to\dfrac{2}{6}=\dfrac13$.

Therefore $\displaystyle\int_0^1x^2\,dx=\dfrac13$, which matches $\left[\dfrac{x^3}{3}\right]_0^1$.

**Answer.** $\dfrac13$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\dots+\frac{1}{2n}\right)$.

::hint
**What you need:** $\displaystyle\lim\frac1n\sum f\left(\frac in\right)=\int_0^1f$.

**Steps:**
1. Write $\dfrac{1}{n+i}=\dfrac1n\cdot\dfrac{1}{1+\frac in}$.
2. Recognise $f(x)=\dfrac{1}{1+x}$.

::solution
We have $\dfrac{1}{n+i}=\dfrac1n\cdot\dfrac{1}{1+\frac in}$, so the sum is $\dfrac1n\displaystyle\sum_{i=1}^n\dfrac{1}{1+\frac in}$, a Riemann sum for $f(x)=\dfrac{1}{1+x}$ on $[0, 1]$. So
$$\lim_{n\to\infty}\sum_{i=1}^n\frac{1}{n+i}=\int_0^1\frac{dx}{1+x}=\ln2.$$

**Answer.** $\ln2$.
:::

:::exercise
Differentiate $F(x)=\displaystyle\int_x^{x^2}e^{t^2}\,dt$.

::hint
**What you need:** differentiating an integral with two variable limits.

**Steps:**
1. Upper limit $u=x^2$, lower limit $v=x$.
2. $F'(x)=f(u)u'-f(v)v'$.

::solution
With $f(t)=e^{t^2}$, $u(x)=x^2$ and $v(x)=x$,
$$F'(x)=e^{(x^2)^2}\cdot2x-e^{x^2}\cdot1=2xe^{x^4}-e^{x^2}.$$

**Answer.** $F'(x)=2xe^{x^4}-e^{x^2}$.
:::

:::exercise
Find the area of the region enclosed by the parabolas $y=x^2$ and $y=2-x^2$.

::hint
**What you need:** $S=\int_a^b|f-g|\,dx$, with $a$ and $b$ the $x$-coordinates of the crossing points.

**Steps:**
1. Solve $x^2=2-x^2$.
2. Between them, $2-x^2\geq x^2$.

::solution
The curves cross when $x^2=2-x^2$, that is $x=\pm1$. On $[-1, 1]$, $2-x^2\geq x^2$. So
$$S=\int_{-1}^1\left(2-2x^2\right)dx=\left[2x-\frac{2x^3}{3}\right]_{-1}^1=2\left(2-\frac23\right)=\frac83.$$

**Answer.** $\dfrac83$.
:::

:::exercise
Let $D$ be the region bounded by $y=\sin x$ and $y=0$ for $0\leq x\leq\pi$. Find the volume of the solid formed by rotating $D$ about the $x$-axis, and about the $y$-axis.

::hint
**What you need:** discs for the $x$-axis, shells for the $y$-axis.

**Steps:**
1. $V_x=\pi\displaystyle\int_0^\pi\sin^2x\,dx$.
2. $V_y=2\pi\displaystyle\int_0^\pi x\sin x\,dx$, using integration by parts.

::solution
About the $x$-axis:
$$V_x=\pi\int_0^\pi\sin^2x\,dx=\pi\int_0^\pi\frac{1-\cos2x}{2}\,dx=\pi\cdot\frac\pi2=\frac{\pi^2}{2}.$$

About the $y$-axis, use shells. By parts with $u=x$, $dv=\sin x\,dx$,
$$\int_0^\pi x\sin x\,dx=\left[-x\cos x\right]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi.$$
So $V_y=2\pi\cdot\pi=2\pi^2$.

**Answer.** $V_x=\dfrac{\pi^2}{2}$; $V_y=2\pi^2$.
:::

:::exercise
Find the length of the curve $y=\ln(\cos x)$ for $0\leq x\leq\dfrac\pi4$.

::hint
**What you need:** $1+\tan^2x=\dfrac{1}{\cos^2x}$; $\displaystyle\int\frac{dx}{\cos x}=\ln\left|\frac{1}{\cos x}+\tan x\right|+C$.

**Steps:**
1. $y'=-\tan x$.
2. $\sqrt{1+y'^2}=\dfrac{1}{\cos x}$ on this interval.

::solution
We have $y'=\dfrac{-\sin x}{\cos x}=-\tan x$, so $\sqrt{1+y'^2}=\sqrt{1+\tan^2x}=\dfrac{1}{\cos x}$ (since $\cos x>0$ here). So
$$L=\int_0^{\frac\pi4}\frac{dx}{\cos x}=\left[\ln\left(\frac{1}{\cos x}+\tan x\right)\right]_0^{\frac\pi4}=\ln\left(\sqrt2+1\right)\approx0.881.$$

**Answer.** $\ln\left(\sqrt2+1\right)\approx0.881$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\frac1n\left(\sin\frac\pi n+\sin\frac{2\pi}n+\dots+\sin\frac{n\pi}n\right)$.

::hint
**What you need:** $\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^nf\left(\frac kn\right)=\int_0^1f(x)\,dx$.

**Steps:**
1. Recognise $f(x)=\sin\pi x$.
2. Integrate over $[0,1]$.

::solution
The given sum is the Riemann sum of $f(x)=\sin\pi x$ on $[0,1]$ with $n$ equal parts and right endpoints. Hence the limit is
$$\int_0^1\sin\pi x\,dx=\left[-\frac{\cos\pi x}{\pi}\right]_0^1=\frac{1-(-1)}{\pi}=\frac2\pi.$$
This is also the average value of $\sin$ over half a period.

**Answer.** $\dfrac2\pi$.
:::

:::exercise
Let $F(x)=\displaystyle\int_0^x(x-t)e^t\,dt$. Find $F'(x)$.

::hint
**What you need:** $x$ appears inside the integrand, so it must be moved outside before using the variable-limit rule.

**Steps:**
1. Write $F(x)=x\displaystyle\int_0^xe^t\,dt-\int_0^xte^t\,dt$.
2. Differentiate each part, using the product rule.

::solution
We have $F(x)=x\displaystyle\int_0^xe^t\,dt-\int_0^xte^t\,dt$. Differentiating,
$$F'(x)=\int_0^xe^t\,dt+x\cdot e^x-xe^x=e^x-1.$$
A common slip is to substitute $t=x$ directly into $(x-t)e^t$ and get $F'(x)=0$; that is wrong, because $\left(\int_0^xf(t)\,dt\right)'=f(x)$ only holds when $f$ does not contain $x$.

**Answer.** $F'(x)=e^x-1$.
:::

:::exercise Applied
On a summer day, the outdoor temperature from 6:00 to 18:00 is modelled by $T(t)=20+6\sin\dfrac{\pi(t-6)}{12}$ ($^\circ$C), where $t$ is the hour of the day. Find the average temperature over that period, to one decimal place.

::hint
**What you need:** the average value $\dfrac{1}{b-a}\displaystyle\int_a^bT(t)\,dt$.

**Steps:**
1. Let $s=t-6$, $s\in[0, 12]$.
2. Find $\displaystyle\int_0^{12}\sin\frac{\pi s}{12}\,ds=\frac{24}{\pi}$.

::solution
The average temperature is $\overline{T}=\dfrac{1}{12}\displaystyle\int_6^{18}T(t)\,dt$. Let $s=t-6$:
$$\overline{T}=\frac{1}{12}\int_0^{12}\left(20+6\sin\frac{\pi s}{12}\right)ds=20+\frac{6}{12}\left[-\frac{12}{\pi}\cos\frac{\pi s}{12}\right]_0^{12}=20+\frac12\cdot\frac{24}{\pi}=20+\frac{12}{\pi}.$$
So $\overline{T}\approx23.8^\circ$C.

Therefore the average temperature is about $23.8^\circ$C, higher than the midpoint of the lowest $20^\circ$C and highest $26^\circ$C, because the curve spends a long time near its peak.

**Answer.** About $23.8^\circ$C.
:::

:::exercise Challenge
Prove that $\dfrac\pi6\leq\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2-x^3}}\leq\dfrac{\pi}{4\sqrt2}$.

::hint
**What you need:** if $f\leq g$ on $[a, b]$ then $\int_a^bf\leq\int_a^bg$.

**Steps:**
1. On $[0, 1]$, $0\leq x^3\leq x^2$, so $4-2x^2\leq4-x^2-x^3\leq4-x^2$.
2. Find $\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2}}$ and $\displaystyle\int_0^1\frac{dx}{\sqrt{4-2x^2}}$.

::solution
For $0\leq x\leq1$, $0\leq x^3\leq x^2$, so $4-2x^2\leq4-x^2-x^3\leq4-x^2$, and all three are positive. Taking reciprocals of square roots reverses the inequalities:
$$\frac{1}{\sqrt{4-x^2}}\leq\frac{1}{\sqrt{4-x^2-x^3}}\leq\frac{1}{\sqrt{4-2x^2}}.$$

The outer integrals are $\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2}}=\left[\arcsin\frac x2\right]_0^1=\frac\pi6$ and
$$\int_0^1\frac{dx}{\sqrt{4-2x^2}}=\frac{1}{\sqrt2}\int_0^1\frac{dx}{\sqrt{2-x^2}}=\frac{1}{\sqrt2}\arcsin\frac{1}{\sqrt2}=\frac{\pi}{4\sqrt2}.$$

Therefore $\dfrac\pi6\leq\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2-x^3}}\leq\dfrac{\pi}{4\sqrt2}$, so the integral lies between $0.524$ and $0.556$ even though we cannot evaluate it with an antiderivative.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
If $F$ is an antiderivative of a continuous function $f$ on $[a, b]$, then $\displaystyle\int_a^bf(x)\,dx$ equals
A. $F(a)-F(b)$.
B. $F'(b)-F'(a)$.
C. $F(b)+F(a)$.
D. $F(b)-F(a)$.
::key D
The Newton–Leibniz formula.

::mc TH
The derivative of $\Phi(x)=\displaystyle\int_0^x\cos(t^2)\,dt$ is
A. $\cos(x^2)$.
B. $2x\cos(x^2)$.
C. $-\sin(x^2)$.
D. $\sin(x^2)$.
::key A
The fundamental theorem: $\Phi'(x)=f(x)=\cos(x^2)$. Option B multiplies by $2x$ even though the upper limit is just $x$.

::mc TH
The area of the region enclosed by $y=x^2$ and $y=x$ is
A. $\dfrac12$.
B. $\dfrac13$.
C. $\dfrac16$.
D. $1$.
::key C
$\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.

::mc VD
The volume of the solid formed by rotating the region under $y=\sqrt x$, $0\leq x\leq4$, about the $x$-axis is
A. $16\pi$.
B. $8\pi$.
C. $4\pi$.
D. $\dfrac{16\pi}{3}$.
::key B
$\pi\int_0^4x\,dx=\pi\cdot8=8\pi$.

::tf NB TH TH VD
Consider the line segment $y=x$ for $0\leq x\leq2$. Decide whether each statement is true or false:
a) $\displaystyle\int_0^2x\,dx=4$.
b) The average value of $y=x$ on $[0, 2]$ is $1$.
c) The length of the segment is $\displaystyle\int_0^2\sqrt2\,dx=2\sqrt2$.
d) Rotating the region under the segment about $Ox$ gives a cone of volume $\dfrac{8\pi}{3}$.
::key F T T T
a) False: it equals $2$. b) True: $\frac12\cdot2=1$. c) True. d) True: $\pi\int_0^2x^2dx=\frac{8\pi}{3}$, matching $\frac13\pi r^2h$.

::sa TH
Find $\displaystyle\int_0^{\frac\pi2}\sin x\cos x\,dx$.
::key 0.5
Let $u=\sin x$: $\int_0^1u\,du=\frac12$.

::sa VD
A hemispherical bowl has inner radius $10$ cm and holds water $4$ cm deep. Using the spherical cap formula $V=\pi h^2\left(R-\dfrac h3\right)$, find the volume of water in cm$^3$, to the nearest whole number.
::key 436
$V=\pi\cdot16\cdot\left(10-\frac43\right)=\frac{416\pi}{3}\approx435.6$, which rounds to $436$ cm$^3$.
:::
