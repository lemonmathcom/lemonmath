---
title: Surface integrals, the divergence theorem and Stokes' theorem
description: Surface integrals of functions and surface area, flux integrals and the side of a surface, the divergence (Gauss–Ostrogradsky) theorem and Stokes' theorem.
minutes: 60
---

:::goals
- Compute surface integrals of functions and the area of a curved surface by projecting onto a coordinate plane.
- Understand the flux integral as the flux of a vector field through an oriented surface.
- Use the divergence (Gauss–Ostrogradsky) theorem to compute the flux through a closed surface as a triple integral.
- Use Stokes' theorem to turn a line integral in space into a surface integral.
:::

The last lesson travelled along curves; this one spreads out over a whole **curved surface**. A surface integral of a function adds up a quantity by area, for instance the mass of a thin shell. A flux integral measures **flux**: how much water flows through a net, how much light passes through a window, or how much electric field passes through a closed surface.

The reward of the chapter is the two most beautiful formulas of Calculus 2. The divergence theorem says that what flows out of a closed surface equals the total "source" inside. Stokes' theorem is the three-dimensional version of Green's theorem. Both are fundamental laws in Physics and Engineering, and both are familiar questions at the end of the exam paper.

:::note This lesson in the syllabus
Matches chapter 5 (surface integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Surface integrals of functions

Let $S$ be a surface $z=z(x,y)$ with projection $D$ onto the $xy$-plane. A small piece $dx\,dy$ of $D$ corresponds to a tilted piece of $S$ of area
$$dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy.$$

:::theorem Computing a surface integral of a function
$$\iint_Sf(x,y,z)\,dS=\iint_Df\big(x,y,z(x,y)\big)\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy.$$
When $f=1$, the integral is the area of $S$. Like line integrals with respect to arc length, it does not depend on the side of the surface.
:::

:::example A piece of a plane and a piece of a paraboloid
a) Compute $\displaystyle\iint_S(x+y+z)\,dS$, where $S$ is the part of the plane $x+y+z=1$ in the first octant. b) Find the area of the part of the paraboloid $z=x^2+y^2$ below the plane $z=1$.

**Solution.** a) $z=1-x-y$, $dS=\sqrt{1+1+1}\,dx\,dy=\sqrt3\,dx\,dy$, and on $S$ we have $x+y+z=1$. The projection is a triangle of area $\frac12$, so $I=\sqrt3\cdot\frac12=\frac{\sqrt3}2$.

b) $dS=\sqrt{1+4x^2+4y^2}\,dx\,dy$ and the projection is the disc $r\leq1$. In polar coordinates:
$$S=\int_0^{2\pi}d\varphi\int_0^1\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\frac{5\sqrt5-1}{12}=\frac{\pi\left(5\sqrt5-1\right)}6\approx5.33.$$
:::

:::example A hemisphere
Compute $\displaystyle\iint_Sz\,dS$ where $S$ is the hemisphere $x^2+y^2+z^2=R^2$, $z\geq0$.

**Solution.** $z=\sqrt{R^2-x^2-y^2}$ and $\sqrt{1+z'^2_x+z'^2_y}=\frac{R}{z}$. So
$$I=\iint_Dz\cdot\frac Rz\,dx\,dy=R\cdot\pi R^2=\pi R^3.$$
The factor $z$ cancels neatly: a common trick with spheres.
:::

## Flux integrals

A surface $S$ has **two sides**; choosing a side means choosing the unit normal $\vec n=(\cos\alpha,\cos\beta,\cos\gamma)$ pointing to that side. The flux of the field $\vec F=(P,Q,R)$ through $S$ in the chosen direction is
$$\iint_S\vec F\cdot\vec n\,dS=\iint_SP\,dy\,dz+Q\,dz\,dx+R\,dx\,dy.$$
Changing the side **changes the sign** of the integral.

:::theorem Computing each component
If $S$ is the surface $z=z(x,y)$ with projection $D$ onto the $xy$-plane, then
$$\iint_SR\,dx\,dy=\pm\iint_DR\big(x,y,z(x,y)\big)\,dx\,dy,$$
with the sign $+$ if the chosen side is the **upper** side (normal at an acute angle with the $z$-axis), and $-$ for the **lower** side. The other two components are computed in the same way by projecting onto the $yz$- and $zx$-planes.
:::

:::example Flux through a hemisphere
Compute $\displaystyle\iint_Sz\,dx\,dy$, where $S$ is the upper side of the hemisphere $z=\sqrt{R^2-x^2-y^2}$.

**Solution.** The upper side, so the sign is $+$. Project onto the disc $r\leq R$:
$$I=\iint_D\sqrt{R^2-x^2-y^2}\,dx\,dy=\int_0^{2\pi}d\varphi\int_0^R\sqrt{R^2-r^2}\,r\,dr=\frac{2\pi R^3}3.$$
The result is exactly the volume of the half-ball, because $\iint_Dz\,dx\,dy$ is the volume under the surface.
:::

## The divergence theorem

:::theorem The divergence (Gauss–Ostrogradsky) theorem
Let $V$ be a solid whose boundary is a closed surface $S$, taken with the **outer** side. If $P$, $Q$, $R$ and their first partial derivatives are continuous on $V$, then
$$\iint_SP\,dy\,dz+Q\,dz\,dx+R\,dx\,dy=\iiint_V\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)dx\,dy\,dz.$$
:::

The quantity $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$ is the **divergence**, measuring the strength of the "source" at each point. The theorem says that the total outflow through the boundary equals the total of the sources inside.

:::example Two fluxes through a sphere
Find the outward flux through the sphere $x^2+y^2+z^2=R^2$ of: a) $\vec F=(x,y,z)$; b) $\vec F=\left(x^3,y^3,z^3\right)$.

**Solution.** a) $\operatorname{div}\vec F=3$, so the flux is $3\cdot\frac43\pi R^3=4\pi R^3$.

b) $\operatorname{div}\vec F=3\left(x^2+y^2+z^2\right)$. In spherical coordinates:
$$\iiint_V3\rho^2\,dV=3\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^R\rho^4\,d\rho=3\cdot4\pi\cdot\frac{R^5}5=\frac{12\pi R^5}5.$$
:::

## Stokes' theorem

:::theorem Stokes' theorem
Let $S$ be a surface whose boundary is a closed curve $C$, with the direction of $C$ and the side of $S$ matched by the right-hand rule (walking along $C$ in that direction with your head along the normal, $S$ is on your left). Then
$$\oint_CP\,dx+Q\,dy+R\,dz=\iint_S\operatorname{curl}\vec F\cdot\vec n\,dS,$$
with $\operatorname{curl}\vec F=\left(R'_y-Q'_z,\ P'_z-R'_x,\ Q'_x-P'_y\right)$.
:::

When $S$ lies in the $xy$-plane, Stokes' theorem becomes Green's theorem. The most common benefit: we may **choose any surface** with boundary $C$, so choose the simplest one, usually a flat piece.

:::example A tilted great circle
Compute $\displaystyle\oint_Cy\,dx+z\,dy+x\,dz$, where $C$ is the intersection of the sphere $x^2+y^2+z^2=R^2$ with the plane $x+y+z=0$, traversed anticlockwise when seen from the positive $z$-axis.

**Solution.** $\operatorname{curl}\vec F=(0-1,\ 0-1,\ 0-1)=(-1, -1, -1)$. Take $S$ to be the great disc in the plane $x+y+z=0$, of radius $R$, with normal $\vec n=\frac1{\sqrt3}(1, 1, 1)$ matching the direction of $C$. Then $\operatorname{curl}\vec F\cdot\vec n=-\sqrt3$, and
$$I=-\sqrt3\cdot\pi R^2=-\sqrt3\pi R^2.$$
Parametrising this tilted circle directly would be a lot of work.
:::

## Common exam question types

The last question of a Calculus 2 paper is very often a divergence-theorem question, sometimes a Stokes question. Before using a theorem, check that the surface is closed and that the side is correct.

| Type | How to spot it | Method |
|---|---|---|
| Area, surface integral of a function | $\iint f\,dS$, "area of the surface" | $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$, project onto $xy$ |
| Flux through an open surface | $\iint R\,dx\,dy$, "upper side", "lower side" | project, choose the sign by the side |
| Closed surface, outer side | sphere, boundary of a cylinder or a box | the divergence theorem, compute $\operatorname{div}$ |
| "Almost closed" surface | paraboloid, hemisphere, cone | add a lid to close it, use Gauss, subtract the lid |
| Curve in space | intersection of two surfaces, $\oint P\,dx+Q\,dy+R\,dz$ | Stokes with the flat surface containing the curve |

:::example The boundary of a cylinder (exam)
Compute $\displaystyle\iint_Sx\,dy\,dz+y\,dz\,dx+z\,dx\,dy$, where $S$ is the outer side of the boundary of the solid $x^2+y^2\leq1$, $0\leq z\leq2$.

**Solution.** $S$ is a closed surface made of the side and the two ends. $\operatorname{div}\vec F=3$, so by the divergence theorem $I=3\cdot V=3\cdot2\pi=6\pi$.

Computing directly would mean handling three separate surfaces, each with three components.
:::

:::example Adding a lid to use Gauss (exam)
Find the flux of $\vec F=(x,y,z)$ through the paraboloid $S:z=x^2+y^2$, $0\leq z\leq1$, with the outer side (normal pointing downwards).

**Solution.** $S$ is not closed. Add the lid $S_1$: the disc $z=1$, $r\leq1$, upper side. The surface $S\cup S_1$ is closed, outer side, enclosing a solid $V$ of volume $\int_0^{2\pi}d\varphi\int_0^1\left(1-r^2\right)r\,dr=\frac\pi2$. By Gauss:
$$\Phi_S+\Phi_{S_1}=3\cdot\frac\pi2=\frac{3\pi}2.$$
On the lid $S_1$: $\iint_{S_1}z\,dx\,dy=1\cdot\pi=\pi$, and the other two components are $0$ because the lid is horizontal. So $\Phi_S=\frac{3\pi}2-\pi=\frac\pi2$.
:::

## Key terms

:::terms
- tích phân mặt loại một | surface integral of a scalar function
- tích phân mặt loại hai | surface integral of a vector field, flux integral
- phần tử diện tích | surface area element
- phía của mặt | side of a surface, orientation
- thông lượng | flux
- độ phân kì | divergence
- vectơ xoáy | curl
- công thức Gauss–Ostrogradsky | divergence theorem
- công thức Stokes | Stokes' theorem
:::

## Summary

- Of a function: $\iint_Sf\,dS=\iint_Df\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$; independent of the side.
- Flux: $\iint_SR\,dx\,dy=\pm\iint_DR\,dx\,dy$, $+$ for the upper side; changing the side changes the sign.
- Divergence theorem: the outward flux through a closed surface equals $\iiint_V\operatorname{div}\vec F\,dV$.
- Stokes: $\oint_C\vec F\cdot d\vec r=\iint_S\operatorname{curl}\vec F\cdot\vec n\,dS$, oriented by the right-hand rule.
- Surface not closed: add a lid, use Gauss, then subtract the flux through the lid.

## Practice

For each flux integral, write the side of the surface (upper, lower, inner, outer) on the very first line. Most mistakes in this chapter are sign errors from choosing the wrong side.

:::exercise
Find the area of the part of the plane $z=2x+2y$ inside the cylinder $x^2+y^2\leq1$.

::hint
**What you need:** $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$.

**Steps:**
1. $\sqrt{1+4+4}=3$.
2. Multiply by the area of the projection.

::solution
$S=3\cdot\pi=3\pi$.

**Answer.** $3\pi$.
:::

:::exercise
Compute $\displaystyle\iint_S\left(x^2+y^2\right)dS$ where $S$ is the sphere $x^2+y^2+z^2=R^2$.

::hint
**What you need:** symmetry: $\iint x^2=\iint y^2=\iint z^2$.

**Steps:**
1. $\iint_S\left(x^2+y^2+z^2\right)dS=R^2\cdot4\pi R^2$.
2. Take $\frac23$ of the result.

::solution
$I=\frac23\cdot4\pi R^4=\frac{8\pi R^4}3$.

**Answer.** $\frac{8\pi R^4}3$.
:::

:::exercise
Compute $\displaystyle\iint_Sz\,dS$ where $S$ is the part of the cone $z=\sqrt{x^2+y^2}$ with $0\leq z\leq1$.

::hint
**What you need:** for this cone, $dS=\sqrt2\,dx\,dy$.

**Steps:**
1. $z=r$, projection $r\leq1$.
2. $\sqrt2\int_0^{2\pi}d\varphi\int_0^1r\cdot r\,dr$.

::solution
$I=\sqrt2\cdot2\pi\cdot\frac13=\frac{2\sqrt2\pi}3$.

**Answer.** $\frac{2\sqrt2\pi}3$.
:::

:::exercise
Compute $\displaystyle\iint_Sz\,dx\,dy$, where $S$ is the upper side of the part of the plane $x+y+z=1$ in the first octant.

::hint
**What you need:** upper side gives the sign $+$; $z=1-x-y$.

**Steps:**
1. Projection: the triangle $x,y\geq0$, $x+y\leq1$.
2. $\iint_D(1-x-y)\,dx\,dy$.

::solution
$I=\frac16$, exactly the volume of the tetrahedron under the plane.

**Answer.** $\frac16$.
:::

:::exercise
Use the divergence theorem to find the outward flux of $\vec F=\left(x^2,y^2,z^2\right)$ through the boundary of the cube $[0, 1]^3$.

::hint
**What you need:** $\operatorname{div}\vec F=2x+2y+2z$.

**Steps:**
1. $\iiint2x=1$ over the unit cube.
2. Add the three terms.

::solution
$\Phi=1+1+1=3$.

**Answer.** $3$.
:::

:::exercise
Compute $\displaystyle\iint_Sx\,dy\,dz+y\,dz\,dx+z\,dx\,dy$, where $S$ is the outer side of the sphere $x^2+y^2+z^2=4$.

::hint
**What you need:** $\operatorname{div}\vec F=3$.

**Steps:**
1. The volume of the ball of radius $2$ is $\frac{32\pi}3$.
2. Multiply by $3$.

::solution
$I=3\cdot\frac{32\pi}3=32\pi$.

**Answer.** $32\pi$.
:::

:::exercise
Use Stokes' theorem to compute $\displaystyle\oint_C-y\,dx+x\,dy+z\,dz$, where $C$ is the circle $x^2+y^2=1$, $z=2$, traversed anticlockwise seen from above.

::hint
**What you need:** $\operatorname{curl}\vec F=(0, 0, 2)$.

**Steps:**
1. Take $S$ to be the disc $z=2$, $r\leq1$, with normal $(0, 0, 1)$.
2. $\iint_S2\,dS$.

::solution
$I=2\cdot\pi=2\pi$. Direct check: $z\,dz=0$ on $C$, and the rest is the circle example from the previous lesson, which also gives $2\pi$.

**Answer.** $2\pi$.
:::

:::exercise
Compute $\displaystyle\oint_C(y-z)\,dx+(z-x)\,dy+(x-y)\,dz$, where $C$ is the circle $x^2+y^2=1$, $z=0$, traversed anticlockwise seen from above, using Stokes' theorem, then check by parametrising.

::hint
**What you need:** $\operatorname{curl}\vec F=(-2, -2, -2)$.

**Steps:**
1. Surface $S$: the unit disc in the $xy$-plane, $\vec n=(0, 0, 1)$.
2. Parametrisation: $x=\cos t$, $y=\sin t$, $z=0$.

::solution
Stokes: $\iint_S(-2)\,dS=-2\pi$. Parametrising: the integrand is $\sin t(-\sin t)+(-\cos t)\cos t=-1$, and integrating over $[0, 2\pi]$ gives $-2\pi$.

**Answer.** $-2\pi$.
:::

:::exercise Applied
Water flows along the $z$-axis in a circular pipe of radius $1$ dm, with speed $v=2\left(1-r^2\right)$ (dm/s) at distance $r$ from the axis: fastest at the centre, at rest next to the wall. Find the flow rate through a cross-section of the pipe, in litres per second.

::hint
**What you need:** the flow rate is the flux of the velocity field through the cross-section: $\iint v\,dS$.

**Steps:**
1. The cross-section is the disc $r\leq1$ with normal $(0, 0, 1)$.
2. $\int_0^{2\pi}d\varphi\int_0^12\left(1-r^2\right)r\,dr$.

::solution
$\Phi=2\pi\cdot2\cdot\frac14=\pi\approx3.14$ dm³/s, that is, about $3.14$ litres per second.

The average speed is $\frac{\pi}{\pi}=1$ dm/s, exactly half the maximum speed at the centre. This is a familiar result for laminar flow in a pipe.

**Answer.** $\pi$ litres per second.
:::

:::exercise Challenge
Let $\vec E=\dfrac{\vec r}{\lvert\vec r\rvert^3}$ with $\vec r=(x,y,z)$, like the electric field of a point charge at the origin. Find the outward flux of $\vec E$ through the sphere $x^2+y^2+z^2=R^2$. Explain why the flux through **every** closed surface around the origin has that same value.

::hint
**What you need:** on the sphere, $\vec E\cdot\vec n=\frac1{R^2}$; away from the origin, $\operatorname{div}\vec E=0$.

**Steps:**
1. The flux through the sphere is $\frac1{R^2}\cdot4\pi R^2$.
2. Apply Gauss to the region between an arbitrary closed surface and a small sphere.

::solution
On the sphere, $\vec n=\frac{\vec r}R$, so $\vec E\cdot\vec n=\frac{R^2}{R^3\cdot R}=\frac1{R^2}$ and the flux is $4\pi$, independent of $R$.

For any closed surface $S$ around the origin, consider the region between $S$ and a small sphere. On that region $\operatorname{div}\vec E=0$, so by Gauss the flux through $S$ equals the flux through the small sphere, namely $4\pi$. This is the mathematical content of Gauss's law in electrostatics.

**Answer.** $4\pi$.
:::

## Mini quiz

:::quiz
::mc NB
For a surface $z=f(x,y)$, the area element $dS$ equals
A. $dx\,dy$.
B. $\left(1+f'_x+f'_y\right)dx\,dy$.
C. $\sqrt{f'^2_x+f'^2_y}\,dx\,dy$.
D. $\sqrt{1+f'^2_x+f'^2_y}\,dx\,dy$.
::key D
A tilted piece is larger than its projection by this factor.

::mc TH
The divergence theorem turns the flux through a closed surface (outer side) into
A. a line integral of $\vec F$ over the boundary.
B. a triple integral of $\operatorname{div}\vec F$.
C. a surface integral of $\operatorname{curl}\vec F$.
D. a double integral of $Q'_x-P'_y$.
::key B
Total outflow equals the total of the sources inside.

::mc TH
The area of a sphere of radius $2$ is
A. $16\pi$.
B. $8\pi$.
C. $4\pi$.
D. $\frac{32\pi}3$.
::key A
$4\pi R^2=16\pi$.

::mc VD
The outward flux of $\vec F=(x,y,z)$ through the unit sphere is
A. $\frac43\pi$.
B. $3\pi$.
C. $4\pi$.
D. $0$.
::key C
$\operatorname{div}\vec F=3$, times the volume $\frac43\pi$.

::tf NB TH TH VD
Let $\vec F=(x,y,z)$ and let $V$ be the cube $[0, 1]^3$. Decide whether each statement is true or false:
a) $\operatorname{div}\vec F=3$.
b) The outward flux of $\vec F$ through the boundary of $V$ is $1$.
c) The flux of $\vec F$ through the face $z=1$ of the cube, upper side, is $1$.
d) The flux of $\vec F$ through the face $z=0$, outer side, is $0$.
::key T F T T
a) True. b) False: it is $3\cdot1=3$. c) True: $\iint z\,dx\,dy=1$ on the face $z=1$. d) True: $z=0$ on this face.

::sa TH
Find the area of the part of the plane $x+y+z=1$ in the first octant (to two decimal places).
::key 0.87
$\sqrt3\cdot\frac12\approx0.87$.

::sa VD
Let $\Phi$ be the outward flux of $\vec F=(x,y,z)$ through the boundary of the solid $x^2+y^2\leq1$, $0\leq z\leq2$. Compute $\frac\Phi\pi$.
::key 6
$\Phi=3\cdot2\pi=6\pi$.
:::
