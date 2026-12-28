---
title: Calculus 2 end-of-term practice paper
description: A 120-minute written paper with 12 questions on tangent planes, curvature, multiple integrals, gamma and beta, line integrals, Green, divergence and Stokes.
minutes: 120
type: exam
---

This paper simulates an end-of-term Calculus 2 exam at engineering universities: all written answers, $12$ questions, $120$ minutes, no materials allowed. The questions follow the order of the course, from geometric applications to the theorems of Green, Gauss–Ostrogradsky and Stokes. Time yourself, do the whole paper on paper as in a real exam, and only then open the hints and solutions to mark it.

In Calculus 2, most lost marks come not from not knowing a formula but from wrong limits, a forgotten Jacobian factor or a wrong orientation. So for each question, sketch the region or the solid before writing any integral. For any question you get wrong, follow the "Review" link at the end of the solution to go back to the right lesson.

## Part 1. Geometric applications

:::exercise
Write the tangent plane and the normal line of the surface $z=x^2+2y^2$ at the point $M(1, 1, 3)$.

::hint
**What you need:** the tangent plane of $z=f(x,y)$: $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$; the normal line has direction vector $\left(f'_x, f'_y, -1\right)$.

**Steps:**
1. $f'_x=2x=2$, $f'_y=4y=4$ at $(1, 1)$.
2. Write the tangent plane, then the normal line.

::solution
Tangent plane: $z-3=2(x-1)+4(y-1)$, that is, $2x+4y-z=3$. Normal line: $\dfrac{x-1}2=\dfrac{y-1}4=\dfrac{z-3}{-1}$.

**Answer.** $2x+4y-z=3$; $\frac{x-1}2=\frac{y-1}4=\frac{z-3}{-1}$. Review: [Geometric applications of differential calculus](lesson:uni-calc2-geometry).
:::

:::exercise
Find the curvature of the curve $\vec r(t)=\left(t,t^2,t^3\right)$ at the point where $t=0$.

::hint
**What you need:** $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$.

**Steps:**
1. $\vec r\,'(0)=(1, 0, 0)$, $\vec r\,''(0)=(0, 2, 0)$.
2. Compute the cross product.

::solution
$\vec r\,'(0)\times\vec r\,''(0)=(0, 0, 2)$, of length $2$; $\lvert\vec r\,'(0)\rvert=1$. So $k=2$.

At the origin the curve almost coincides with the parabola $y=x^2$ in the $xy$-plane, which has curvature $2$ at its vertex.

**Answer.** $k=2$. Review: [Geometric applications of differential calculus](lesson:uni-calc2-geometry).
:::

## Part 2. Multiple integrals and integrals with a parameter

:::exercise
Compute $\displaystyle\int_0^1dy\int_y^1e^{x^2}\,dx$.

::hint
**What you need:** $e^{x^2}$ has no elementary antiderivative, so reverse the order.

**Steps:**
1. The region is the triangle $0\leq y\leq x\leq1$.
2. Describe it again: $0\leq x\leq1$, $0\leq y\leq x$.

::solution
$$\int_0^1dx\int_0^xe^{x^2}dy=\int_0^1xe^{x^2}dx=\frac{e-1}2.$$

**Answer.** $\frac{e-1}2$. Review: [Double integrals](lesson:uni-calc2-double-integrals).
:::

:::exercise
Compute $\displaystyle\iint_D\left(x^2+y^2\right)dx\,dy$ with $D:x^2+y^2\leq2x$.

::hint
**What you need:** a disc through the origin: $0\leq r\leq2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$.

**Steps:**
1. The integrand times $r$ becomes $r^3$.
2. $\int_{-\pi/2}^{\pi/2}\cos^4\varphi\,d\varphi=\frac{3\pi}8$.

::solution
$$I=\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r^3\,dr=\int_{-\pi/2}^{\pi/2}4\cos^4\varphi\,d\varphi=4\cdot\frac{3\pi}8=\frac{3\pi}2.$$

**Answer.** $\frac{3\pi}2$. Review: [Change of variables in double integrals and polar coordinates](lesson:uni-calc2-polar).
:::

:::exercise
Compute $\displaystyle\iiint_Vz\,dx\,dy\,dz$, where $V$ is the part of the ball $x^2+y^2+z^2\leq4$ above the cone $z=\sqrt{x^2+y^2}$.

::hint
**What you need:** spherical coordinates; the cone is $\theta=\frac\pi4$.

**Steps:**
1. $V$: $0\leq\rho\leq2$, $0\leq\theta\leq\frac\pi4$, $0\leq\varphi\leq2\pi$.
2. $z\cdot J=\rho^3\cos\theta\sin\theta$.

::solution
$$I=\int_0^{2\pi}d\varphi\int_0^{\pi/4}\cos\theta\sin\theta\,d\theta\int_0^2\rho^3\,d\rho=2\pi\cdot\frac14\cdot4=2\pi.$$

**Answer.** $2\pi$. Review: [Triple integrals](lesson:uni-calc2-triple-integrals).
:::

:::exercise Applied
A water tank is a half-ball of radius $2$ m with its opening horizontal at the top. Water is poured in to a depth of $1$ m measured from the bottom. Find the volume of water in the tank.

::hint
**What you need:** put the centre of the sphere at the origin, so the bottom is at $z=-2$; the water fills the part $-2\leq z\leq-1$ of the ball. The cross-section at height $z$ is a disc of radius $\sqrt{4-z^2}$.

**Steps:**
1. $V=\int_{-2}^{-1}\pi\left(4-z^2\right)dz$.
2. Compute and convert to litres.

::solution
$$V=\pi\left[4z-\frac{z^3}3\right]_{-2}^{-1}=\pi\left(-\frac{11}3+\frac{16}3\right)=\frac{5\pi}3\approx5.24\text{ m}^3,$$
about $5236$ litres. The full tank holds $\frac{16\pi}3\approx16.76$ m³, so the water is half as deep as the tank but fills less than a third of it, because the tank is narrow at the bottom.

**Answer.** $\frac{5\pi}3$ m³, about $5236$ litres. Review: [Triple integrals](lesson:uni-calc2-triple-integrals).
:::

:::exercise
Use the gamma and beta functions to compute a) $\displaystyle\int_0^{\pi/2}\sin^5x\cos^3x\,dx$; b) $\displaystyle\int_0^{+\infty}x^6e^{-x^2}dx$.

::hint
**What you need:** $\int_0^{\pi/2}\sin^{2p-1}\cos^{2q-1}=\frac12B(p,q)$; for $e^{-x^2}$, put $t=x^2$.

**Steps:**
1. a) $p=3$, $q=2$.
2. b) The integral becomes $\frac12\Gamma\left(\frac72\right)$, with $\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}8$.

::solution
a) $\frac12B(3, 2)=\frac12\cdot\frac{2!\cdot1!}{4!}=\frac1{24}$.

b) With $t=x^2$: $\int_0^{+\infty}x^6e^{-x^2}dx=\frac12\int_0^{+\infty}t^{5/2}e^{-t}dt=\frac12\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}{16}$.

**Answer.** a) $\frac1{24}$; b) $\frac{15\sqrt\pi}{16}$. Review: [Integrals depending on a parameter](lesson:uni-calc2-parameter-integrals).
:::

## Part 3. Line integrals, surface integrals and field theory

:::exercise
Compute $\displaystyle\int_C(x+y)\,ds$, where $C$ is the part of the circle $x^2+y^2=4$ in the first quadrant.

::hint
**What you need:** $x=2\cos t$, $y=2\sin t$, $ds=2\,dt$.

**Steps:**
1. $0\leq t\leq\frac\pi2$.
2. $\int_0^{\pi/2}(2\cos t+2\sin t)\cdot2\,dt$.

::solution
$I=4(1+1)=8$.

**Answer.** $8$. Review: [Line integrals with respect to arc length](lesson:uni-calc2-line-integral-1).
:::

:::exercise
Compute $\displaystyle\oint_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$, where $C$ is the positively oriented ellipse $\dfrac{x^2}4+\dfrac{y^2}9=1$.

::hint
**What you need:** Green's theorem; the area of an ellipse is $\pi ab$.

**Steps:**
1. $Q'_x-P'_y=1-(-1)=2$.
2. The area of the ellipse is $6\pi$.

::solution
$I=\iint_D2\,dx\,dy=2\cdot6\pi=12\pi$.

**Answer.** $12\pi$. Review: [Line integrals of vector fields and Green's theorem](lesson:uni-calc2-line-integral-2).
:::

:::exercise
Show that $\left(e^x\sin y+2x\right)dx+\left(e^x\cos y-1\right)dy$ is an exact differential, find $u$, and compute its integral from $O(0, 0)$ to $A(1, \pi)$.

::hint
**What you need:** $P'_y=Q'_x$; $u=\int P\,dx+g(y)$.

**Steps:**
1. $P'_y=e^x\cos y=Q'_x$.
2. $u=e^x\sin y+x^2+g(y)$, then find $g$.

::solution
$P'_y=Q'_x=e^x\cos y$ on the whole plane. From $u'_y=e^x\cos y+g'(y)=e^x\cos y-1$ we get $g=-y$, so $u=e^x\sin y+x^2-y$. The integral equals $u(1, \pi)-u(0, 0)=1-\pi$.

**Answer.** $u=e^x\sin y+x^2-y+C$; the integral equals $1-\pi$. Review: [Line integrals of vector fields and Green's theorem](lesson:uni-calc2-line-integral-2).
:::

:::exercise
Compute $\displaystyle\iint_Sx^3\,dy\,dz+y^3\,dz\,dx+z^3\,dx\,dy$, where $S$ is the outer side of the sphere $x^2+y^2+z^2=1$.

::hint
**What you need:** the divergence theorem; spherical coordinates.

**Steps:**
1. $\operatorname{div}\vec F=3\left(x^2+y^2+z^2\right)=3\rho^2$.
2. $\iiint3\rho^2\cdot\rho^2\sin\theta$.

::solution
$$I=3\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^1\rho^4\,d\rho=3\cdot4\pi\cdot\frac15=\frac{12\pi}5.$$

**Answer.** $\frac{12\pi}5$. Review: [Surface integrals, the divergence theorem and Stokes' theorem](lesson:uni-calc2-surface-integrals).
:::

:::exercise
Compute $\displaystyle\oint_C(y-z)\,dx+(z-x)\,dy+(x-y)\,dz$, where $C$ is the intersection of the cylinder $x^2+y^2=1$ and the plane $x+z=1$, traversed anticlockwise when seen from the positive $z$-axis.

::hint
**What you need:** Stokes' theorem; take $S$ to be the part of the plane $x+z=1$ inside the cylinder.

**Steps:**
1. $\operatorname{curl}\vec F=(-2, -2, -2)$; upward normal $\vec n=\frac1{\sqrt2}(1, 0, 1)$.
2. The area of $S$ is the area of its projection, $\pi$, times $\sqrt2$.

::solution
$\operatorname{curl}\vec F\cdot\vec n=\frac{-2-2}{\sqrt2}=-2\sqrt2$, and the area of $S$ is $\pi\sqrt2$. By Stokes,
$$I=-2\sqrt2\cdot\pi\sqrt2=-4\pi.$$
Parametrising with $x=\cos t$, $y=\sin t$, $z=1-\cos t$ also gives $-4\pi$.

**Answer.** $-4\pi$. Review: [Surface integrals, the divergence theorem and Stokes' theorem](lesson:uni-calc2-surface-integrals).
:::

:::exercise
Let $u=x^3+y^3+z^3-3xyz$. Find the derivative of $u$ at $M(1, 2, -1)$ in the direction of $\vec l=(1, 2, 2)$, and the greatest directional derivative at $M$.

::hint
**What you need:** $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; the greatest value is $\lvert\operatorname{grad}u\rvert$.

**Steps:**
1. $\operatorname{grad}u(M)=(9, 15, -3)$.
2. $\vec l_0=\frac13(1, 2, 2)$.

::solution
$\frac{\partial u}{\partial\vec l}(M)=\frac{9+30-6}3=11$. The greatest value is $\sqrt{81+225+9}=3\sqrt{35}\approx17.7$.

**Answer.** $11$; $3\sqrt{35}$. Review: [Vector field theory](lesson:uni-calc2-field-theory).
:::

## After marking

When marking a Calculus 2 paper, look at the three places where mistakes happen most: the limits of integration (did you sketch the region?), the Jacobian factor ($r$, $\rho^2\sin\theta$, $\lvert J\rvert$), and the orientation (positive direction of the curve, outer side of the surface). For mistakes with formulas, re-read the [Calculus 2 formula sheet](lesson:uni-calculus-2-formula-sheet). After a few days, redo the questions you got wrong without looking at the solutions.
