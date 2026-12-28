---
title: Line integrals with respect to arc length
description: Line integrals with respect to arc length for curves given by parameters, graphs and polar equations, and their use for the length, mass and centroid of a wire.
minutes: 45
---

:::goals
- Understand the line integral with respect to arc length as "adding up along the length" of a curve.
- Write the arc length element $ds$ correctly for a parametric curve, a graph $y=f(x)$, a polar curve and a space curve.
- Find the length of a curve and the mass and centre of mass of a wire.
- Know that a line integral with respect to arc length does not depend on the direction of travel.
:::

Imagine a metal wire bent along a curve, with a different density at each point. To find how heavy the wire is, you cut it into small pieces, multiply the density by the length of each piece, and add up. That is exactly the **line integral with respect to arc length**: the integral of a function along the length of a curve.

This lesson is shorter and lighter than the previous ones, because everything reduces to a familiar definite integral. The only key is to write $ds$, the length element, correctly for the way the curve is given. Once you master it, you have a solid foundation for line integrals of vector fields and surface integrals in the lessons that follow.

:::note This lesson in the syllabus
Matches the part on line integrals of the first kind in chapter 4 (line integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Definition and computation

Divide the arc $C$ into small arcs of length $\Delta s_i$, choose a point $M_i$ on each and form the sum $\sum f(M_i)\Delta s_i$. The limit of the sum as the small arcs shrink to $0$ is
$$\int_Cf(x,y)\,ds.$$
When $f=1$ the integral is the length of $C$; when $f$ is a density, the integral is the mass of the wire.

:::theorem Computing it for each way of giving the curve
| Curve | Length element $ds$ |
|---|---|
| $x=x(t)$, $y=y(t)$, $a\leq t\leq b$ | $\sqrt{x'^2+y'^2}\,dt$ |
| $y=y(x)$, $a\leq x\leq b$ | $\sqrt{1+y'^2}\,dx$ |
| $r=r(\varphi)$, $\alpha\leq\varphi\leq\beta$ | $\sqrt{r^2+r'^2}\,d\varphi$ |
| $x(t)$, $y(t)$, $z(t)$ in space | $\sqrt{x'^2+y'^2+z'^2}\,dt$ |

After substituting $x$, $y$ (and $z$) in terms of the parameter and replacing $ds$, we get a definite integral with the **lower limit smaller than the upper limit**.
:::

An important difference from line integrals of vector fields in the next lesson: $ds$ is always positive, so a line integral with respect to arc length **does not depend on the direction** of travel along the curve.

:::example Three ways of giving a curve
a) Compute $\displaystyle\int_C(x+y)\,ds$ where $C$ is the segment from $O(0, 0)$ to $A(1, 1)$. b) Compute $\displaystyle\int_Cx\,ds$ where $C$ is the parabolic arc $y=x^2$, $0\leq x\leq1$. c) Compute $\displaystyle\int_C\left(x^2+y^2\right)ds$ where $C$ is the circle $x^2+y^2=4$.

**Solution.** a) On $C$: $y=x$, $ds=\sqrt2\,dx$. So $\int_0^12x\sqrt2\,dx=\sqrt2$.

b) $ds=\sqrt{1+4x^2}\,dx$, so
$$\int_0^1x\sqrt{1+4x^2}\,dx=\left[\frac{\left(1+4x^2\right)^{3/2}}{12}\right]_0^1=\frac{5\sqrt5-1}{12}\approx0.85.$$
c) On $C$ we always have $x^2+y^2=4$, so the integral is $4$ times the length of the circle: $4\cdot4\pi=16\pi$. Substituting the equation of the curve into the integrand before computing saves a lot of work.
:::

:::example A helix in space
Compute $\displaystyle\int_C\left(x^2+y^2+z^2\right)ds$ where $C$ is one turn of the helix $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$.

**Solution.** $ds=\sqrt{\sin^2t+\cos^2t+1}\,dt=\sqrt2\,dt$ and $x^2+y^2+z^2=1+t^2$. So
$$I=\sqrt2\int_0^{2\pi}\left(1+t^2\right)dt=\sqrt2\left(2\pi+\frac{8\pi^3}3\right).$$
:::

## Curves made of several pieces

Line integrals are additive: if $C$ consists of arcs $C_1$, $C_2$, …, the integral over $C$ is the sum of the integrals over the arcs. Each arc is parametrised separately.

:::example The boundary of a triangle
Compute $\displaystyle\oint_C(x+y)\,ds$ where $C$ is the boundary of the triangle $O(0, 0)$, $A(1, 0)$, $B(0, 1)$.

**Solution.** On $OA$: $y=0$, $ds=dx$, and the integral is $\int_0^1x\,dx=\frac12$. On $OB$: likewise, $\frac12$. On $AB$: $x+y=1$ and the length of $AB$ is $\sqrt2$, so the integral is $1\cdot\sqrt2$. The total is $1+\sqrt2$.
:::

## Mass and centre of mass of a wire

For a wire with density $\rho(x,y)$ along a curve $C$:
$$m=\int_C\rho\,ds,\qquad\bar x=\frac1m\int_Cx\rho\,ds,\qquad\bar y=\frac1m\int_Cy\rho\,ds.$$

:::example A semicircular wire
A wire has the shape of the semicircle $x^2+y^2=1$, $y\geq0$. a) If its density is $\rho=y$, find its mass. b) If it is uniform, find its centre of mass.

**Solution.** Parametrise $x=\cos t$, $y=\sin t$, $0\leq t\leq\pi$, $ds=dt$.

a) $m=\int_0^\pi\sin t\,dt=2$.

b) By symmetry $\bar x=0$. The length of the wire is $\pi$, so $\bar y=\frac1\pi\int_0^\pi\sin t\,dt=\frac2\pi\approx0.64$.

The centre of mass is not on the wire but inside it, at about $64\%$ of the radius.
:::

:::graph The centre of mass of a uniform semicircular wire of radius $1$ is at $\left(0, \frac2\pi\right)$, not on the wire
alt: The upper half of the unit circle and a point marking the centre of mass at (0, 0.64)
x: -1.4..1.4
y: -0.3..1.3
plot: sqrt(1-x^2) ; -1..1
point: (0, 0.637) "centre of mass"
:::

## Common exam question types

A question on line integrals with respect to arc length is usually short, worth about $1$ mark. The step most often got wrong is choosing the parametrisation and writing $ds$, especially for off-centre circles and curves in polar coordinates.

| Type | How to spot it | Method |
|---|---|---|
| Segment | "the segment joining $A$ and $B$" | $x=x_A+t(x_B-x_A)$, $ds=\lvert AB\rvert\,dt$ |
| Circle | $x^2+y^2=R^2$ | $x=R\cos t$, $y=R\sin t$, $ds=R\,dt$; substitute $x^2+y^2=R^2$ into the integrand |
| Graph | $y=f(x)$ | $ds=\sqrt{1+y'^2}\,dx$ |
| Polar curve, off-centre circle | $r=r(\varphi)$, $x^2+y^2=2ax$ | $ds=\sqrt{r^2+r'^2}\,d\varphi$ |
| Boundary of a polygon | "boundary of the triangle", "of the square" | one side at a time |
| Mass, centre of mass, length | "a wire", "density" | $m=\int\rho\,ds$, $\bar y=\frac1m\int y\rho\,ds$ |

:::example The right half of a circle (exam)
Compute $\displaystyle\int_C(x+y)\,ds$ where $C$ is the half-circle $x^2+y^2=a^2$, $x\geq0$.

**Solution.** $x=a\cos t$, $y=a\sin t$, $-\frac\pi2\leq t\leq\frac\pi2$, $ds=a\,dt$. So
$$I=\int_{-\pi/2}^{\pi/2}a(\cos t+\sin t)\,a\,dt=a^2(2+0)=2a^2.$$
The part $\int y\,ds$ is $0$ because the half-circle is symmetric about the $x$-axis.
:::

:::example A circle through the origin (exam)
Compute $\displaystyle\oint_C\sqrt{x^2+y^2}\,ds$ where $C$ is the circle $x^2+y^2=2x$.

**Solution.** In polar coordinates, $C$ is $r=2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$. We have $r'=-2\sin\varphi$, so $ds=\sqrt{4\cos^2\varphi+4\sin^2\varphi}\,d\varphi=2\,d\varphi$, and $\sqrt{x^2+y^2}=r=2\cos\varphi$. So
$$I=\int_{-\pi/2}^{\pi/2}2\cos\varphi\cdot2\,d\varphi=8.$$
If you parametrise about the centre, $x=1+\cos t$, $y=\sin t$, you have to compute $\int_0^{2\pi}\sqrt{2+2\cos t}\,dt$, which also gives $8$ but takes longer.
:::

## Key terms

:::terms
- tích phân đường loại một | line integral with respect to arc length
- vi phân cung, phần tử độ dài | arc length element
- tham số hoá | parametrisation
- độ dài cung | arc length
- đường cong kín | closed curve
- mật độ dài | linear density
- trọng tâm | centre of mass, centroid
:::

## Summary

- $\int_Cf\,ds$: substitute $x$, $y$ in terms of the parameter, replace $ds$, and compute a definite integral with the lower limit smaller than the upper.
- $ds=\sqrt{x'^2+y'^2}\,dt$; $\sqrt{1+y'^2}\,dx$; $\sqrt{r^2+r'^2}\,d\varphi$; add $z'^2$ in space.
- It does not depend on the direction of travel; it is additive over arcs.
- Length $\int_Cds$; mass $\int_C\rho\,ds$; centre of mass $\bar y=\frac1m\int_Cy\rho\,ds$.
- On the curve, substitute its equation into the integrand to simplify before computing.

## Practice

Before each exercise, write the parametrisation, the range of the parameter and $ds$ on a line of their own. Get these three right and the rest is just a definite integral.

:::exercise
Compute $\displaystyle\int_C(x-y)\,ds$ where $C$ is the segment from $O(0, 0)$ to $A(4, 3)$.

::hint
**What you need:** $x=4t$, $y=3t$, $0\leq t\leq1$, $ds=5\,dt$.

**Steps:**
1. $x-y=t$.
2. $\int_0^1t\cdot5\,dt$.

::solution
$I=5\cdot\frac12=\frac52$.

**Answer.** $\frac52$.
:::

:::exercise
Compute $\displaystyle\int_Cxy\,ds$ where $C$ is the part of the circle $x^2+y^2=4$ in the first quadrant.

::hint
**What you need:** $x=2\cos t$, $y=2\sin t$, $0\leq t\leq\frac\pi2$, $ds=2\,dt$.

**Steps:**
1. $xy=4\sin t\cos t$.
2. $\int_0^{\pi/2}8\sin t\cos t\,dt$.

::solution
$I=8\cdot\frac12=4$.

**Answer.** $4$.
:::

:::exercise
Compute $\displaystyle\int_Cy\,ds$ where $C$ is the arc $y=2\sqrt x$, $0\leq x\leq3$.

::hint
**What you need:** $ds=\sqrt{1+y'^2}\,dx$ with $y'=\frac1{\sqrt x}$.

**Steps:**
1. $y\,ds=2\sqrt x\sqrt{\frac{x+1}x}\,dx=2\sqrt{x+1}\,dx$.
2. Compute $\int_0^32\sqrt{x+1}\,dx$.

::solution
$$\int_0^32\sqrt{x+1}\,dx=\frac43\left[(x+1)^{3/2}\right]_0^3=\frac43(8-1)=\frac{28}3.$$

**Answer.** $\frac{28}3$.
:::

:::exercise
Find the length of the arc $y=\frac23x^{3/2}$, $0\leq x\leq3$.

::hint
**What you need:** length $=\int ds=\int\sqrt{1+y'^2}\,dx$.

**Steps:**
1. $y'=\sqrt x$, $\sqrt{1+y'^2}=\sqrt{1+x}$.
2. Compute the integral.

::solution
$$L=\int_0^3\sqrt{1+x}\,dx=\frac23(8-1)=\frac{14}3.$$

**Answer.** $\frac{14}3$.
:::

:::exercise
Compute $\displaystyle\int_Cz\,ds$ where $C$ is the helix $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$.

::hint
**What you need:** $ds=\sqrt2\,dt$.

**Steps:**
1. $\int_0^{2\pi}t\sqrt2\,dt$.
2. Compute.

::solution
$I=\sqrt2\cdot\frac{4\pi^2}2=2\sqrt2\pi^2$.

**Answer.** $2\sqrt2\pi^2$.
:::

:::exercise
Find the length of the astroid $x=\cos^3t$, $y=\sin^3t$, $0\leq t\leq2\pi$.

::hint
**What you need:** by symmetry, the length is $4$ times the part in the first quadrant.

**Steps:**
1. $x'=-3\cos^2t\sin t$, $y'=3\sin^2t\cos t$, so $ds=3\sin t\cos t\,dt$ for $0\leq t\leq\frac\pi2$.
2. $L=4\int_0^{\pi/2}3\sin t\cos t\,dt$.

::solution
$L=4\cdot3\cdot\frac12=6$.

**Answer.** $6$.
:::

:::exercise
A wire has the shape of the circle $x^2+y^2=R^2$ and density $\rho=\lvert x\rvert$. Find the mass of the wire.

::hint
**What you need:** $m=\int_C\rho\,ds$; use symmetry.

**Steps:**
1. $m=4\int_0^{\pi/2}R\cos t\cdot R\,dt$.
2. Compute.

::solution
$m=4R^2\int_0^{\pi/2}\cos t\,dt=4R^2$.

**Answer.** $4R^2$.
:::

:::exercise
Find the centre of mass of a uniform wire in the shape of the semicircle $x^2+y^2=R^2$, $y\geq0$.

::hint
**What you need:** $\bar y=\frac1L\int_Cy\,ds$ with $L=\pi R$.

**Steps:**
1. $\int_Cy\,ds=\int_0^\pi R\sin t\cdot R\,dt=2R^2$.
2. Divide by $\pi R$.

::solution
$\bar x=0$, $\bar y=\frac{2R^2}{\pi R}=\frac{2R}\pi$.

**Answer.** $\left(0, \frac{2R}\pi\right)$.
:::

:::exercise Applied
A fence is built along the circular arc $x^2+y^2=100$, $x\geq0$, $y\geq0$ (in metres), with height $h=1+\frac x{10}$ (m) at the point $(x, y)$. Find the area of one side of the fence, to know how much paint to buy.

::hint
**What you need:** the area of a "curtain" standing on a curve $C$ with height $h$ is $\int_Ch\,ds$.

**Steps:**
1. $x=10\cos t$, $y=10\sin t$, $0\leq t\leq\frac\pi2$, $ds=10\,dt$.
2. $\int_0^{\pi/2}(1+\cos t)\cdot10\,dt$.

::solution
$S=10\left(\frac\pi2+1\right)=5\pi+10\approx25.71$ m².

If one litre of paint covers $8$ m², you need about $3.2$ litres for one side.

**Answer.** $5\pi+10\approx25.71$ m².
:::

:::exercise Challenge
Find the height of the centre of mass of one arch of a uniform cycloid $x=t-\sin t$, $y=1-\cos t$, $0\leq t\leq2\pi$.

::hint
**What you need:** $ds=\sqrt{(1-\cos t)^2+\sin^2t}\,dt=2\sin\frac t2\,dt$.

**Steps:**
1. The length is $L=\int_0^{2\pi}2\sin\frac t2\,dt=8$.
2. $\int y\,ds=\int_0^{2\pi}2\sin^2\frac t2\cdot2\sin\frac t2\,dt=4\int_0^{2\pi}\sin^3\frac t2\,dt$.

::solution
With $u=\frac t2$: $4\int_0^{2\pi}\sin^3\frac t2\,dt=8\int_0^\pi\sin^3u\,du=8\cdot\frac43=\frac{32}3$. So $\bar y=\frac{32/3}{8}=\frac43$.

The cycloid is the path of a point on the rim of a rolling wheel; its centre of mass is at $\frac23$ of the maximum height $2$.

**Answer.** $\bar y=\frac43$.
:::

## Mini quiz

:::quiz
::mc NB
For a curve $x=x(t)$, $y=y(t)$, the length element $ds$ equals
A. $\left(x'+y'\right)dt$.
B. $\sqrt{x'^2+y'^2}\,dt$.
C. $\sqrt{1+y'^2}\,dt$.
D. $x'y'\,dt$.
::key B
Pythagoras' theorem for a very small piece of arc.

::mc TH
When the direction of travel along $C$ is reversed, the integral $\int_Cf\,ds$
A. does not change.
B. changes sign.
C. becomes $0$.
D. doubles.
::key A
$ds$ is always positive, so the direction does not matter.

::mc TH
$\displaystyle\int_C\left(x^2+y^2\right)ds$ where $C$ is the circle $x^2+y^2=1$ equals
A. $\pi$.
B. $1$.
C. $2\pi$.
D. $4\pi$.
::key C
The integrand equals $1$ on $C$, so the integral is the length $2\pi$.

::mc VD
$\displaystyle\int_Cds$ where $C$ is a circle of radius $3$ equals
A. $3\pi$.
B. $9\pi$.
C. $3$.
D. $6\pi$.
::key D
It is the circumference of the circle.

::tf NB TH TH VD
Let $C$ be the segment from $O(0, 0)$ to $A(3, 4)$. Decide whether each statement is true or false:
a) The length of $C$ is $5$.
b) With $x=3t$, $y=4t$, $0\leq t\leq1$, we have $ds=5\,dt$.
c) $\displaystyle\int_Cx\,ds=\frac32$.
d) $\displaystyle\int_Cy\,ds=10$.
::key T T F T
a) True. b) True: $\sqrt{9+16}=5$. c) False: $\int_0^13t\cdot5\,dt=\frac{15}2$. d) True: $\int_0^14t\cdot5\,dt=10$.

::sa TH
Find the length of the segment joining $(1, 2)$ and $(4, 6)$.
::key 5
$\sqrt{3^2+4^2}=5$.

::sa VD
Compute $\displaystyle\int_Cxy\,ds$ where $C$ is the part of the circle $x^2+y^2=4$ in the first quadrant.
::key 4
$\int_0^{\pi/2}4\sin t\cos t\cdot2\,dt=4$.
:::
