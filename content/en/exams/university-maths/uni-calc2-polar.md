---
title: Change of variables in double integrals and polar coordinates
description: The change-of-variables formula and the Jacobian, polar and generalised polar coordinates, and their use for area, volume, mass and the Gaussian integral.
minutes: 55
---

:::goals
- Write the change-of-variables formula for double integrals and compute the Jacobian.
- Convert double integrals over discs, annuli and sectors to polar coordinates and set the limits correctly.
- Use generalised polar coordinates for elliptical regions and linear substitutions for parallelograms.
- Apply them to area, volume, mass and the Gaussian integral.
:::

Try computing $\iint(x^2+y^2)\,dx\,dy$ over the disc $x^2+y^2\leq4$ in Cartesian coordinates: the inner limits are $\pm\sqrt{4-x^2}$, and the calculation quickly gets messy. But if we describe each point by its distance $r$ from the centre and its angle $\varphi$, the disc becomes a "rectangle" $0\leq r\leq2$, $0\leq\varphi\leq2\pi$, and the integral takes only a few lines.

That is the spirit of a change of variables: choose coordinates that fit the shape of the region. The price is a correction factor, called the Jacobian, which measures how much the substitution stretches areas. For polar coordinates that factor is $r$, and forgetting it is the most common mistake of the whole chapter.

:::note This lesson in the syllabus
Matches the section on change of variables in double integrals in chapter 2 (multiple integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## The change-of-variables formula

:::theorem Change of variables in a double integral
Suppose the substitution $x=x(u,v)$, $y=y(u,v)$ maps a region $D'$ of the $(u,v)$-plane one-to-one onto a region $D$, the functions have continuous partial derivatives, and
$$J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x'_u&x'_v\\y'_u&y'_v\end{vmatrix}\neq0.$$
Then
$$\iint_Df(x,y)\,dx\,dy=\iint_{D'}f\big(x(u,v),y(u,v)\big)\,\lvert J\rvert\,du\,dv.$$
:::

The meaning of $\lvert J\rvert$: a small rectangle $du\times dv$ is mapped to a small parallelogram of area approximately $\lvert J\rvert\,du\,dv$. When the substitution is given the other way round, $u=u(x,y)$, $v=v(x,y)$, use the property $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$ so that you do not have to solve back.

## Polar coordinates

Put $x=r\cos\varphi$, $y=r\sin\varphi$ with $r\geq0$. Then $J=\begin{vmatrix}\cos\varphi&-r\sin\varphi\\\sin\varphi&r\cos\varphi\end{vmatrix}=r$, so
$$\iint_Df(x,y)\,dx\,dy=\iint_{D'}f(r\cos\varphi,r\sin\varphi)\,r\,dr\,d\varphi.$$
How to set the limits: for each angle $\varphi$, draw a ray from the origin; it **enters** the region at $r=r_1(\varphi)$ and **leaves** at $r=r_2(\varphi)$. Common regions:

| Region | In polar coordinates |
|---|---|
| Disc $x^2+y^2\leq R^2$ | $0\leq r\leq R$, $0\leq\varphi\leq2\pi$ |
| Annulus $a^2\leq x^2+y^2\leq b^2$ | $a\leq r\leq b$, $0\leq\varphi\leq2\pi$ |
| Disc $x^2+y^2\leq2ax$ ($a>0$) | $0\leq r\leq2a\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$ |
| Disc $x^2+y^2\leq2ay$ ($a>0$) | $0\leq r\leq2a\sin\varphi$, $0\leq\varphi\leq\pi$ |

:::example Two integrals over circular regions
a) Compute $\displaystyle\iint_{x^2+y^2\leq4}\left(x^2+y^2\right)dx\,dy$. b) Compute $\displaystyle\iint_D\ln\left(x^2+y^2\right)dx\,dy$ with $D:1\leq x^2+y^2\leq4$.

**Solution.** a) $\displaystyle\int_0^{2\pi}d\varphi\int_0^2r^2\cdot r\,dr=2\pi\cdot\frac{2^4}4=8\pi$.

b) $\displaystyle\int_0^{2\pi}d\varphi\int_1^2\ln\left(r^2\right)r\,dr=2\pi\int_1^22r\ln r\,dr$. By parts: $\int2r\ln r\,dr=r^2\ln r-\frac{r^2}2$. So
$$I=2\pi\left(4\ln2-2+\frac12\right)=\pi\left(8\ln2-3\right)\approx8.0.$$
The result is positive because most of the annulus has $x^2+y^2>1$, where $\ln$ is positive.
:::

:::example A disc not centred at the origin
Compute $\displaystyle\iint_D\sqrt{x^2+y^2}\,dx\,dy$ with $D:x^2+y^2\leq2x$.

**Solution.** $D$ is the disc with centre $(1, 0)$ and radius $1$, passing through the origin. In polar coordinates, $r^2\leq2r\cos\varphi$, that is, $0\leq r\leq2\cos\varphi$ with $-\frac\pi2\leq\varphi\leq\frac\pi2$. So
$$I=\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r\cdot r\,dr=\frac83\int_{-\pi/2}^{\pi/2}\cos^3\varphi\,d\varphi=\frac83\cdot\frac43=\frac{32}9.$$
Here we used $\int_{-\pi/2}^{\pi/2}\cos^3\varphi\,d\varphi=\frac43$, found with the substitution $t=\sin\varphi$.
:::

:::graph The disc $x^2+y^2\leq2x$: each ray from the origin at angle $\varphi$ leaves the region at $r=2\cos\varphi$
alt: Shaded disc with centre (1, 0) and radius 1 passing through the origin; a dashed ray from the origin meets the circle at the point for a 30 degree angle
x: -0.5..2.5
y: -1.3..1.3
fill: sqrt(1-(x-1)^2) ; -sqrt(1-(x-1)^2) ; 0..2
segment: (0, 0) (1.5, 0.866)
point: (1.5, 0.866) "r = 2cos φ"
point: (1, 0) "centre"
:::

## Generalised polar coordinates and linear substitutions

For an elliptical region $\frac{x^2}{a^2}+\frac{y^2}{b^2}\leq1$, put $x=ar\cos\varphi$, $y=br\sin\varphi$; then $J=abr$ and the region becomes $0\leq r\leq1$, $0\leq\varphi\leq2\pi$. For example, the area of the ellipse is $\int_0^{2\pi}d\varphi\int_0^1ab\,r\,dr=\pi ab$.

For a region bounded by two pairs of parallel lines, a linear substitution turns it into a rectangle.

:::example A linear substitution on a tilted square
Compute $\displaystyle\iint_D(x+y)^2e^{x-y}\,dx\,dy$ with $D:\lvert x\rvert+\lvert y\rvert\leq1$.

**Solution.** Put $u=x+y$, $v=x-y$. The region $D$ is the square with sides on $x+y=\pm1$, $x-y=\pm1$, so $D'$ is $-1\leq u\leq1$, $-1\leq v\leq1$. We have $\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$, so $\lvert J\rvert=\frac12$. Hence
$$I=\frac12\int_{-1}^1u^2\,du\int_{-1}^1e^v\,dv=\frac12\cdot\frac23\cdot\left(e-e^{-1}\right)=\frac{e-e^{-1}}3.$$
:::

## Volume and the Gaussian integral

:::example The volume under a paraboloid
Find the volume of the solid bounded by the surface $z=4-x^2-y^2$ and the plane $z=0$.

**Solution.** The projection of the solid onto the $xy$-plane is the disc $x^2+y^2\leq4$. So
$$V=\int_0^{2\pi}d\varphi\int_0^2\left(4-r^2\right)r\,dr=2\pi\left(8-4\right)=8\pi.$$
:::

Polar coordinates also give a famous integral that has no elementary antiderivative. Let $I=\int_{-\infty}^{+\infty}e^{-x^2}dx$. Then
$$I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dx\,dy=\int_0^{2\pi}d\varphi\int_0^{+\infty}e^{-r^2}r\,dr=2\pi\cdot\frac12=\pi,$$
so $I=\sqrt\pi$. This is exactly why the constant $\frac1{\sqrt{2\pi}}$ appears in the density of the normal distribution.

## Common exam question types

A polar-coordinates question appears on almost every Calculus 2 paper, usually as an off-centre disc or part of an annulus. Most lost marks come from setting the limits and from forgetting the factor $r$.

| Type | How to spot it | Method |
|---|---|---|
| Disc or annulus centred at $O$ | $x^2+y^2\leq R^2$, $a^2\leq x^2+y^2\leq b^2$ | constant limits, multiply by $r$ |
| Disc through the origin | $x^2+y^2\leq2ax$, $x^2+y^2\leq2ay$ | $r\leq2a\cos\varphi$ or $r\leq2a\sin\varphi$ |
| Part of the plane | extra conditions $y\geq0$, $y\leq x$, $x\geq0$ | restrict the range of $\varphi$ |
| Elliptical region | $\frac{x^2}{a^2}+\frac{y^2}{b^2}\leq1$ | generalised polar coordinates, $J=abr$ |
| Parallelogram, region between two families of curves | $x+y$, $x-y$, $xy$, $\frac yx$ between two constants | let $u,v$ be those expressions, get $J$ from $\frac{\partial(u,v)}{\partial(x,y)}$ |

:::example A disc touching the $x$-axis (exam)
Compute $\displaystyle\iint_Dy\,dx\,dy$ with $D:x^2+y^2\leq2y$.

**Solution.** $D$ is the disc with centre $(0, 1)$ and radius $1$. In polar coordinates: $0\leq r\leq2\sin\varphi$, $0\leq\varphi\leq\pi$. So
$$I=\int_0^\pi\sin\varphi\,d\varphi\int_0^{2\sin\varphi}r^2\,dr=\frac83\int_0^\pi\sin^4\varphi\,d\varphi=\frac83\cdot\frac{3\pi}8=\pi.$$
A quick check: $\iint_Dy$ equals the area $\pi$ times the $y$-coordinate of the centroid, $1$, which is exactly $\pi$.
:::

:::example A region between two families of curves (exam)
Find the area of the region $D$ in the first quadrant bounded by $xy=1$, $xy=4$, $y=x$ and $y=3x$.

**Solution.** Put $u=xy$, $v=\frac yx$; the region becomes $1\leq u\leq4$, $1\leq v\leq3$. We have
$$\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-\frac y{x^2}&\frac1x\end{vmatrix}=\frac{2y}x=2v,$$
so $\lvert J\rvert=\frac1{2v}$. Hence
$$S=\int_1^4du\int_1^3\frac{dv}{2v}=3\cdot\frac{\ln3}2=\frac32\ln3.$$
Working directly in Cartesian coordinates would mean splitting the region into three parts.
:::

## Key terms

:::terms
- đổi biến | change of variables
- định thức Jacobi | Jacobian determinant
- toạ độ cực | polar coordinates
- toạ độ cực mở rộng | generalised polar coordinates
- hình vành khăn | annulus
- hình quạt | sector
- tích phân Gauss | Gaussian integral
- trọng tâm | centre of mass
- thể tích | volume
:::

## Summary

- Change of variables: $\iint_Df\,dx\,dy=\iint_{D'}f\,\lvert J\rvert\,du\,dv$ with $J=\frac{\partial(x,y)}{\partial(u,v)}$; for a substitution given the other way, $J=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$.
- Polar coordinates: $x=r\cos\varphi$, $y=r\sin\varphi$, $dx\,dy=r\,dr\,d\varphi$. Never forget the factor $r$.
- Disc $x^2+y^2\leq2ax$: $r\leq2a\cos\varphi$, $\varphi\in\left[-\frac\pi2, \frac\pi2\right]$; disc $x^2+y^2\leq2ay$: $r\leq2a\sin\varphi$, $\varphi\in[0, \pi]$.
- Ellipse: $x=ar\cos\varphi$, $y=br\sin\varphi$, $J=abr$.
- $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$.

## Practice

For each exercise, sketch the region, describe it in the new coordinates, and only then compute. Do not forget to multiply by $\lvert J\rvert$ before integrating.

:::exercise
Compute $\displaystyle\iint_{x^2+y^2\leq1}e^{x^2+y^2}dx\,dy$.

::hint
**What you need:** polar coordinates, $x^2+y^2=r^2$.

**Steps:**
1. $\int_0^{2\pi}d\varphi\int_0^1e^{r^2}r\,dr$.
2. Substitute $t=r^2$.

::solution
$$2\pi\left[\frac{e^{r^2}}2\right]_0^1=\pi(e-1).$$

**Answer.** $\pi(e-1)$.
:::

:::exercise
Compute $\displaystyle\iint_Dy\,dx\,dy$ where $D$ is the upper half of the disc $x^2+y^2\leq4$.

::hint
**What you need:** $0\leq r\leq2$, $0\leq\varphi\leq\pi$.

**Steps:**
1. $y=r\sin\varphi$, and multiply by $r$.
2. Split into a product of two integrals.

::solution
$$\int_0^\pi\sin\varphi\,d\varphi\int_0^2r^2\,dr=2\cdot\frac83=\frac{16}3.$$

**Answer.** $\frac{16}3$.
:::

:::exercise
Compute $\displaystyle\iint_D\frac{dx\,dy}{x^2+y^2}$ with $D:1\leq x^2+y^2\leq4$.

::hint
**What you need:** an annulus: $1\leq r\leq2$.

**Steps:**
1. The integrand times $r$ becomes $\frac1r$.
2. Compute.

::solution
$$\int_0^{2\pi}d\varphi\int_1^2\frac{dr}r=2\pi\ln2.$$

**Answer.** $2\pi\ln2$.
:::

:::exercise
Find the area of the region bounded by the cardioid $r=1+\cos\varphi$.

::hint
**What you need:** $S=\int d\varphi\int_0^{r(\varphi)}r\,dr=\frac12\int r(\varphi)^2d\varphi$.

**Steps:**
1. $\frac12\int_0^{2\pi}(1+\cos\varphi)^2d\varphi$.
2. $\int_0^{2\pi}\cos^2\varphi\,d\varphi=\pi$.

::solution
$$S=\frac12\left(2\pi+0+\pi\right)=\frac{3\pi}2.$$

**Answer.** $\frac{3\pi}2$.
:::

:::exercise
Find the volume of the part common to the ball $x^2+y^2+z^2\leq4$ and the cylinder $x^2+y^2\leq1$.

::hint
**What you need:** the volume is the integral of "top minus bottom" over the projection.

**Steps:**
1. The top is $z=\sqrt{4-r^2}$, the bottom $z=-\sqrt{4-r^2}$.
2. $V=2\int_0^{2\pi}d\varphi\int_0^1\sqrt{4-r^2}\,r\,dr$.

::solution
$$V=4\pi\left[-\frac13\left(4-r^2\right)^{3/2}\right]_0^1=\frac{4\pi}3\left(8-3\sqrt3\right)\approx11.74.$$

**Answer.** $\frac{4\pi}3\left(8-3\sqrt3\right)$.
:::

:::exercise
Compute $\displaystyle\iint_D(x+y)\,dx\,dy$ where $D$ is the parallelogram bounded by $x+y=0$, $x+y=2$, $x-2y=0$ and $x-2y=3$.

::hint
**What you need:** put $u=x+y$, $v=x-2y$.

**Steps:**
1. $\frac{\partial(u,v)}{\partial(x,y)}=-3$, so $\lvert J\rvert=\frac13$.
2. $D'$: $0\leq u\leq2$, $0\leq v\leq3$.

::solution
$$I=\frac13\int_0^2u\,du\int_0^3dv=\frac13\cdot2\cdot3=2.$$

**Answer.** $2$.
:::

:::exercise
Find the area of the ellipse $\dfrac{x^2}9+\dfrac{y^2}4\leq1$ using generalised polar coordinates.

::hint
**What you need:** $x=3r\cos\varphi$, $y=2r\sin\varphi$, $J=6r$.

**Steps:**
1. The new region: $0\leq r\leq1$, $0\leq\varphi\leq2\pi$.
2. $S=\int_0^{2\pi}d\varphi\int_0^16r\,dr$.

::solution
$S=2\pi\cdot3=6\pi$, matching the formula $\pi ab$.

**Answer.** $6\pi$.
:::

:::exercise
A disc of radius $R$ has density proportional to the distance from its centre, $\rho=\sqrt{x^2+y^2}$. Find the mass of the disc.

::hint
**What you need:** $m=\iint_D\rho\,dx\,dy$.

**Steps:**
1. $\rho=r$, then multiply by $r$.
2. $\int_0^{2\pi}d\varphi\int_0^Rr^2\,dr$.

::solution
$m=2\pi\cdot\frac{R^3}3=\frac{2\pi R^3}3$.

**Answer.** $\frac{2\pi R^3}3$.
:::

:::exercise Applied
The temperature on a circular plate of radius $1$ m is $T(x,y)=100-50\left(x^2+y^2\right)$ (°C): hottest at the centre and cooling towards the edge. Find the average temperature of the plate.

::hint
**What you need:** the average value is $\frac1{S}\iint_DT$, with $S=\pi$.

**Steps:**
1. $\iint_DT=\int_0^{2\pi}d\varphi\int_0^1\left(100-50r^2\right)r\,dr$.
2. Divide by $\pi$.

::solution
$\iint_DT=2\pi(50-12.5)=75\pi$, so the average temperature is $75$ °C.

The result is exactly the average of the temperature at the centre ($100$ °C) and at the edge ($50$ °C). That is no coincidence: over a disc, the quantity $x^2+y^2$ is spread evenly over $[0, 1]$ by area, and $T$ is a linear function of it.

**Answer.** $75$ °C.
:::

:::exercise Challenge
Use $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$ to prove that $\displaystyle\int_{-\infty}^{+\infty}\frac1{\sqrt{2\pi}}e^{-x^2/2}dx=1$, that is, the density of the standard normal distribution really has total probability $1$.

::hint
**What you need:** the substitution $x=\sqrt2\,t$.

**Steps:**
1. $dx=\sqrt2\,dt$, $e^{-x^2/2}=e^{-t^2}$.
2. Simplify the constants.

::solution
$$\int_{-\infty}^{+\infty}e^{-x^2/2}dx=\sqrt2\int_{-\infty}^{+\infty}e^{-t^2}dt=\sqrt2\cdot\sqrt\pi=\sqrt{2\pi}.$$
Dividing by $\sqrt{2\pi}$ gives $1$. So the constant in the normal distribution you meet in Probability and Statistics comes from a double integral in polar coordinates.

**Answer.** The integral equals $1$.
:::

## Mini quiz

:::quiz
::mc NB
In polar coordinates, $dx\,dy$ is replaced by
A. $dr\,d\varphi$.
B. $r^2\,dr\,d\varphi$.
C. $r\,dr\,d\varphi$.
D. $\frac1r\,dr\,d\varphi$.
::key C
The Jacobian of polar coordinates is $r$.

::mc TH
The disc $x^2+y^2\leq2x$ in polar coordinates is
A. $0\leq r\leq2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$.
B. $0\leq r\leq2$, $0\leq\varphi\leq2\pi$.
C. $0\leq r\leq2\sin\varphi$, $0\leq\varphi\leq\pi$.
D. $0\leq r\leq\cos\varphi$, $0\leq\varphi\leq\pi$.
::key A
$r^2\leq2r\cos\varphi$ gives $r\leq2\cos\varphi$, which needs $\cos\varphi\geq0$.

::mc TH
For the substitution $x=u+v$, $y=u-v$, the value of $\lvert J\rvert$ is
A. $1$.
B. $2$.
C. $\frac12$.
D. $0$.
::key B
$\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$.

::mc VD
$\displaystyle\iint_{x^2+y^2\leq9}dx\,dy$ equals
A. $3\pi$.
B. $6\pi$.
C. $18\pi$.
D. $9\pi$.
::key D
The area of a disc of radius $3$.

::tf NB TH TH VD
Let $D$ be the half-annulus $1\leq x^2+y^2\leq4$, $y\geq0$. Decide whether each statement is true or false:
a) The area of $D$ is $\frac{3\pi}2$.
b) In polar coordinates, $D$ is $1\leq r\leq4$, $0\leq\varphi\leq\pi$.
c) $\displaystyle\iint_Dx\,dx\,dy=0$.
d) $\displaystyle\iint_Dy\,dx\,dy=7$.
::key T F T F
a) True: $\frac12\pi(4-1)$. b) False: $1\leq r\leq2$. c) True: the region is symmetric about the $y$-axis and the integrand is odd in $x$. d) False: $\int_0^\pi\sin\varphi\,d\varphi\int_1^2r^2dr=2\cdot\frac73=\frac{14}3$.

::sa TH
Compute $\displaystyle\iint_{x^2+y^2\leq1}3\,dx\,dy$ (to two decimal places).
::key 9.42
$3\pi\approx9.42$.

::sa VD
Compute $\displaystyle\frac1\pi\iint_{x^2+y^2\leq4}\left(x^2+y^2\right)dx\,dy$.
::key 8
The integral equals $8\pi$.
:::
