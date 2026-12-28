---
title: Geometric applications of differential calculus
description: Tangent lines and normal planes of curves, tangent planes and normal lines of surfaces, curves of intersection, curvature, radius of curvature and envelopes.
minutes: 55
---

:::goals
- Write the tangent line and normal plane of a curve given by parameters or as the intersection of two surfaces.
- Write the tangent plane and normal line of a surface given by $F(x,y,z)=0$ or $z=f(x,y)$.
- Compute the curvature and radius of curvature of plane and space curves.
- Find the envelope of a family of plane curves.
:::

In Calculus 1, the derivative gave you the slope of the tangent to a plane graph. In Calculus 2 the same idea moves into three dimensions: the derivative of a vector function gives the direction of a curve, and the gradient vector gives the direction perpendicular to a surface. These two vectors are the key to the whole lesson.

Questions that seem to live only in textbooks turn up very concretely in real life: what radius a bend in a road needs for cars to take it safely, which way light reflects off a curved mirror, or along which outline a bent steel sheet should be cut. This is also the familiar opening chapter of Calculus 2, and its questions are almost certain to appear in the exam.

:::note This lesson in the syllabus
Matches chapter 1 (applications of differential calculus to geometry) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Tangent lines and normal planes of curves

A curve in space is usually given by a **vector function** $\vec r(t)=\big(x(t),y(t),z(t)\big)$. As $t$ varies, the tip of $\vec r(t)$ traces the curve. The derivative $\vec r\,'(t)=\big(x'(t),y'(t),z'(t)\big)$ is the **tangent vector**: if $t$ is time, it is the velocity of the moving point.

:::definition Tangent line and normal plane
Let $\vec r(t)$ be a curve and $M_0=\vec r(t_0)$ a point with $\vec r\,'(t_0)\neq\vec0$. The **tangent line** at $M_0$ is
$$\frac{x-x_0}{x'(t_0)}=\frac{y-y_0}{y'(t_0)}=\frac{z-z_0}{z'(t_0)}.$$
The **normal plane** at $M_0$ is the plane through $M_0$ perpendicular to the tangent:
$$x'(t_0)(x-x_0)+y'(t_0)(y-y_0)+z'(t_0)(z-z_0)=0.$$
:::

When a component of the direction vector is $0$, we still write $0$ in the denominator by convention, meaning that the corresponding numerator is also $0$.

:::example Tangent to a helix
Write the tangent line and the normal plane of the helix $\vec r(t)=(\cos t,\sin t,t)$ at the point where $t=\frac\pi2$.

**Solution.** At $t=\frac\pi2$ the point is $M_0\left(0, 1, \frac\pi2\right)$. We have $\vec r\,'(t)=(-\sin t,\cos t,1)$, so $\vec r\,'\left(\frac\pi2\right)=(-1, 0, 1)$.

Tangent line: $\dfrac{x}{-1}=\dfrac{y-1}{0}=\dfrac{z-\frac\pi2}{1}$.

Normal plane: $-x+\left(z-\frac\pi2\right)=0$, that is, $x-z+\frac\pi2=0$.

So the tangent lies in the plane $y=1$ and rises with slope $1$, just like a spiral staircase.
:::

## Tangent planes and normal lines of surfaces

For a surface given implicitly by $F(x,y,z)=0$, the gradient vector $\nabla F=\left(F'_x,F'_y,F'_z\right)$ is always perpendicular to the surface. The reason: for every curve $\vec r(t)$ on the surface, $F\big(\vec r(t)\big)=0$; differentiating in $t$ gives $\nabla F\cdot\vec r\,'(t)=0$, so the gradient is perpendicular to every tangent.

:::definition Tangent plane and normal line
Let $F(x,y,z)=0$ be a surface and $M_0$ a point on it with $\nabla F(M_0)\neq\vec0$. The **tangent plane** at $M_0$ is
$$F'_x(M_0)(x-x_0)+F'_y(M_0)(y-y_0)+F'_z(M_0)(z-z_0)=0,$$
and the **normal line** at $M_0$ is
$$\frac{x-x_0}{F'_x(M_0)}=\frac{y-y_0}{F'_y(M_0)}=\frac{z-z_0}{F'_z(M_0)}.$$
If the surface is $z=f(x,y)$, the tangent plane at $M_0$ is $z-z_0=f'_x(x_0,y_0)(x-x_0)+f'_y(x_0,y_0)(y-y_0)$.
:::

The second formula is just the special case $F=f(x,y)-z$ of the first. It also explains why the total differential $dz=f'_xdx+f'_ydy$ gives a "linear approximation": near $M_0$, the surface almost coincides with its tangent plane.

:::example Tangent plane of an ellipsoid
Write the tangent plane and the normal line of the surface $x^2+2y^2+3z^2=6$ at $M_0(1, 1, 1)$.

**Solution.** Check: $1+2+3=6$, so $M_0$ is on the surface. With $F=x^2+2y^2+3z^2-6$ we have $\nabla F=(2x,4y,6z)$, so $\nabla F(M_0)=(2, 4, 6)$, parallel to $(1, 2, 3)$.

Tangent plane: $(x-1)+2(y-1)+3(z-1)=0$, that is, $x+2y+3z=6$.

Normal line: $\dfrac{x-1}{1}=\dfrac{y-1}{2}=\dfrac{z-1}{3}$.
:::

:::example Tangent plane of a paraboloid
Write the tangent plane of the surface $z=x^2+y^2$ at $M_0(1, 2, 5)$.

**Solution.** $f'_x=2x=2$ and $f'_y=2y=4$ at $(1, 2)$. Tangent plane:
$$z-5=2(x-1)+4(y-2)\iff2x+4y-z=5.$$
Check by substituting $M_0$: $2+8-5=5$, correct.
:::

## Curves of intersection

In exams a curve is often not given by parameters but as the intersection of two surfaces $F=0$ and $G=0$. Its tangent lies in both tangent planes, so it is perpendicular to both $\nabla F$ and $\nabla G$. Hence its direction vector is the **cross product**
$$\vec u=\nabla F(M_0)\times\nabla G(M_0).$$

:::example Tangent to a circle in space
Write the tangent line of the curve $\begin{cases}x^2+y^2+z^2=6\\x+y+z=0\end{cases}$ at $M_0(1, -2, 1)$.

**Solution.** Check: $1+4+1=6$ and $1-2+1=0$. We have $\nabla F(M_0)=(2, -4, 2)$, parallel to $(1, -2, 1)$, and $\nabla G=(1, 1, 1)$. So
$$\vec u=(1, -2, 1)\times(1, 1, 1)=(-3, 0, 3),$$
parallel to $(1, 0, -1)$. Tangent line: $\dfrac{x-1}{1}=\dfrac{y+2}{0}=\dfrac{z-1}{-1}$.

A sphere cut by a plane through its centre gives a great circle; its tangent is perpendicular to the radius $\overrightarrow{OM_0}=(1, -2, 1)$. Check: $(1, 0, -1)\cdot(1, -2, 1)=0$, correct.
:::

## Curvature and radius of curvature

The **curvature** $k$ measures how sharply a curve "turns": a straight line has $k=0$, a circle of radius $R$ has $k=\frac1R$. For any curve, the **radius of curvature** $R=\frac1k$ is the radius of the circle that hugs the curve most closely at that point.

| Curve | Curvature formula |
|---|---|
| $y=f(x)$ | $k=\dfrac{\lvert y''\rvert}{\left(1+y'^2\right)^{3/2}}$ |
| $x=x(t)$, $y=y(t)$ | $k=\dfrac{\lvert x'y''-x''y'\rvert}{\left(x'^2+y'^2\right)^{3/2}}$ |
| $\vec r(t)$ in space | $k=\dfrac{\left\lvert\vec r\,'\times\vec r\,''\right\rvert}{\left\lvert\vec r\,'\right\rvert^3}$ |

:::example Curvature of a parabola and an ellipse
a) Find the curvature of the parabola $y=x^2$ at $x=0$ and at $x=1$. b) Find the curvature of the ellipse $x=2\cos t$, $y=\sin t$ at the vertices $(2, 0)$ and $(0, 1)$.

**Solution.** a) $y'=2x$, $y''=2$. At $x=0$: $k=\frac{2}{1}=2$, radius of curvature $R=\frac12$. At $x=1$: $k=\frac{2}{5^{3/2}}=\frac{2}{5\sqrt5}\approx0.18$. The further from the vertex, the "straighter" the parabola becomes.

b) $x'=-2\sin t$, $y'=\cos t$, $x''=-2\cos t$, $y''=-\sin t$. At $t=0$ (the point $(2, 0)$): $k=\frac{\lvert0\cdot0-(-2)\cdot1\rvert}{1^{3}}=2$. At $t=\frac\pi2$ (the point $(0, 1)$): $k=\frac{\lvert(-2)(-1)-0\rvert}{2^3}=\frac14$.

The vertex on the major axis is $8$ times as curved as the vertex on the minor axis, just as the "flattened" shape of the ellipse suggests.
:::

:::graph The osculating circle of $y=x^2$ at its vertex has radius $\frac12$ and centre $\left(0, \frac12\right)$
alt: The parabola y = x squared and a dashed circle with centre (0, 0.5) and radius 0.5 hugging the parabola at the origin
x: -1.5..1.5
y: -0.3..1.6
plot: x^2 ; -1.2..1.2
plot: 0.5+sqrt(0.25-x^2) ; -0.5..0.5 ; dashed
plot: 0.5-sqrt(0.25-x^2) ; -0.5..0.5 ; dashed
point: (0, 0.5) "centre"
:::

## Envelopes of families of curves

Let $F(x,y,c)=0$ be a family of curves depending on a parameter $c$. The **envelope** of the family is a curve tangent to every member of the family. To find it, eliminate $c$ from the system
$$\begin{cases}F(x,y,c)=0\\F'_c(x,y,c)=0.\end{cases}$$
The curve obtained may also contain singular points of the family (where $F'_x=F'_y=0$), which should be removed if there are any.

:::example Envelope of a family of lines
Find the envelope of the family of lines $x\cos c+y\sin c-1=0$.

**Solution.** $F'_c=-x\sin c+y\cos c=0$. Solving the two equations for $x,y$: $x=\cos c$, $y=\sin c$. Eliminating $c$ gives $x^2+y^2=1$.

Each line in the family is exactly $1$ unit from the origin, so the family is the set of tangents to the unit circle, and the envelope is that circle.
:::

## Common exam question types

This chapter usually gives a question worth about $1$ mark at the start of a Calculus 2 paper. The solutions are short, but marks are easily lost through sign slips or forgetting to check that the point is on the surface.

| Type | How to spot it | Method |
|---|---|---|
| Tangent line, normal plane | curve given by parameters | direction vector $\vec r\,'(t_0)$ |
| Tangent plane, normal line | surface $F(x,y,z)=0$ or $z=f(x,y)$ | normal vector $\nabla F(M_0)$ |
| Curve of intersection | curve given by two equations | $\vec u=\nabla F\times\nabla G$ |
| Tangent plane parallel to a given plane | "parallel to", "perpendicular to" | make $\nabla F$ parallel to the known normal vector |
| Curvature | "curvature", "radius of curvature" | choose the formula that matches how the curve is given |
| Envelope | "family of curves depending on a parameter" | eliminate $c$ from $F=0$, $F'_c=0$ |

:::example Tangent plane of an arctan surface (exam)
Write the tangent plane of the surface $z=\arctan\dfrac yx$ at $M_0\left(1, 1, \frac\pi4\right)$.

**Solution.** $f'_x=\dfrac{-y}{x^2+y^2}$, $f'_y=\dfrac{x}{x^2+y^2}$. At $(1, 1)$: $f'_x=-\frac12$, $f'_y=\frac12$. Tangent plane:
$$z-\frac\pi4=-\frac12(x-1)+\frac12(y-1)\iff x-y+2z-\frac\pi2=0.$$
A common slip is to drop the minus sign in $f'_x$, which makes the plane completely wrong.
:::

:::example Tangent planes parallel to a plane (exam)
Find the tangent planes of the surface $x^2+2y^2+z^2=1$ that are parallel to the plane $x-y+2z=0$.

**Solution.** $\nabla F=(2x,4y,2z)$ must be parallel to $(1, -1, 2)$: $2x=\lambda$, $4y=-\lambda$, $2z=2\lambda$, so $x=\frac\lambda2$, $y=-\frac\lambda4$, $z=\lambda$. Substituting into the surface:
$$\frac{\lambda^2}4+\frac{\lambda^2}8+\lambda^2=1\iff\lambda^2=\frac8{11}.$$
The tangent plane has the form $x-y+2z=d$ with $d=\frac\lambda2+\frac\lambda4+2\lambda=\frac{11\lambda}4=\pm\frac{\sqrt{22}}2$.

So there are two tangent planes: $x-y+2z=\dfrac{\sqrt{22}}2$ and $x-y+2z=-\dfrac{\sqrt{22}}2$, symmetric about the origin, as the symmetry of the ellipsoid suggests.
:::

## Key terms

:::terms
- hàm vectơ | vector-valued function
- vectơ tiếp tuyến | tangent vector
- tiếp tuyến | tangent line
- pháp diện | normal plane
- tiếp diện | tangent plane
- pháp tuyến | normal line
- vectơ gradient | gradient vector
- giao tuyến | curve of intersection
- độ cong | curvature
- bán kính cong | radius of curvature
- đường tròn mật tiếp | osculating circle
- hình bao | envelope
:::

## Summary

- Parametric curve: the tangent direction is $\vec r\,'(t_0)$, which is also the normal vector of the normal plane.
- Surface $F=0$: the normal vector is $\nabla F(M_0)$; for $z=f(x,y)$ the tangent plane is $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.
- Curve of intersection of two surfaces: the tangent direction is $\nabla F\times\nabla G$.
- Curvature of $y=f(x)$: $k=\frac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$; in space: $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$; radius of curvature $R=\frac1k$.
- Envelope: eliminate $c$ from $F(x,y,c)=0$ and $F'_c=0$.

## Practice

Before each exercise, check that the given point really lies on the curve or surface. It takes a few seconds and catches copying mistakes early.

:::exercise
Write the tangent line and the normal plane of the curve $\vec r(t)=\left(t,t^2,t^3\right)$ at the point where $t=1$.

::hint
**What you need:** the direction vector $\vec r\,'(t_0)$.

**Steps:**
1. Find the point $M_0=\vec r(1)$ and $\vec r\,'(1)$.
2. Write the tangent line, then the normal plane.

::solution
$M_0(1, 1, 1)$, $\vec r\,'(t)=\left(1, 2t,3t^2\right)$, $\vec r\,'(1)=(1, 2, 3)$.

Tangent line: $\frac{x-1}1=\frac{y-1}2=\frac{z-1}3$. Normal plane: $(x-1)+2(y-1)+3(z-1)=0$, that is, $x+2y+3z=6$.

**Answer.** Tangent line $\frac{x-1}1=\frac{y-1}2=\frac{z-1}3$; normal plane $x+2y+3z=6$.
:::

:::exercise
Write the tangent plane and the normal line of the hyperboloid $x^2+y^2-z^2=1$ at $M_0(1, 1, 1)$.

::hint
**What you need:** the normal vector is $\nabla F(M_0)$.

**Steps:**
1. $\nabla F=(2x,2y,-2z)$.
2. Simplify the normal vector, then write the equations.

::solution
$\nabla F(M_0)=(2, 2, -2)$, parallel to $(1, 1, -1)$. Tangent plane: $(x-1)+(y-1)-(z-1)=0$, that is, $x+y-z=1$. Normal line: $\frac{x-1}1=\frac{y-1}1=\frac{z-1}{-1}$.

**Answer.** $x+y-z=1$; $\frac{x-1}1=\frac{y-1}1=\frac{z-1}{-1}$.
:::

:::exercise
Write the tangent plane of the surface $z=xy$ at $M_0(2, 3, 6)$.

::hint
**What you need:** $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.

**Steps:**
1. $f'_x=y$, $f'_y=x$.
2. Substitute the coordinates and simplify.

::solution
$f'_x(2, 3)=3$, $f'_y(2, 3)=2$. Tangent plane: $z-6=3(x-2)+2(y-3)$, that is, $3x+2y-z=6$.

**Answer.** $3x+2y-z=6$.
:::

:::exercise
Find the curvature and radius of curvature of $y=\ln x$ at $x=1$.

::hint
**What you need:** $k=\frac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$.

**Steps:**
1. $y'=\frac1x$, $y''=-\frac1{x^2}$.
2. Substitute $x=1$.

::solution
At $x=1$: $y'=1$, $y''=-1$. So $k=\frac{1}{2^{3/2}}=\frac{\sqrt2}4$ and $R=\frac1k=2\sqrt2$.

**Answer.** $k=\frac{\sqrt2}4$, $R=2\sqrt2$.
:::

:::exercise
Find the curvature of the helix $\vec r(t)=(\cos t,\sin t,t)$ at an arbitrary point.

::hint
**What you need:** $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$.

**Steps:**
1. $\vec r\,'=(-\sin t,\cos t,1)$, $\vec r\,''=(-\cos t,-\sin t,0)$.
2. Compute the cross product and the lengths.

::solution
$\vec r\,'\times\vec r\,''=(\sin t,-\cos t,1)$, of length $\sqrt2$. Also $\lvert\vec r\,'\rvert=\sqrt2$. Hence $k=\frac{\sqrt2}{\left(\sqrt2\right)^3}=\frac12$.

The curvature is constant, just like walking up an even spiral staircase: you keep turning at the same rate the whole way.

**Answer.** $k=\frac12$ at every point.
:::

:::exercise
Write the tangent line of the curve of intersection of $x^2+y^2=2$ and $z=x+y$ at $M_0(1, 1, 2)$.

::hint
**What you need:** $\vec u=\nabla F\times\nabla G$.

**Steps:**
1. $\nabla F=(2x,2y,0)$, $\nabla G=(1, 1, -1)$ with $G=x+y-z$.
2. Compute the cross product at $M_0$.

::solution
$\nabla F(M_0)=(2, 2, 0)$, parallel to $(1, 1, 0)$. The cross product $(1, 1, 0)\times(1, 1, -1)=(-1, 1, 0)$. Tangent line: $\frac{x-1}{-1}=\frac{y-1}{1}=\frac{z-2}{0}$.

At $M_0$ the curve is level: the height $z=x+y$ reaches its maximum on the circle $x^2+y^2=2$ exactly at this point.

**Answer.** $\frac{x-1}{-1}=\frac{y-1}{1}=\frac{z-2}{0}$.
:::

:::exercise
Find the envelope of the family of circles $(x-c)^2+y^2=\dfrac{c^2}2$.

::hint
**What you need:** eliminate $c$ from $F=0$ and $F'_c=0$.

**Steps:**
1. $F'_c=-2(x-c)-c=0$ gives $c=2x$.
2. Substitute back into the family.

::solution
From $F'_c=0$ we get $c=2x$. Substituting: $x^2+y^2=2x^2$, so $y^2=x^2$, that is, $y=\pm x$.

Each circle has centre $(c, 0)$ and radius $\frac{\lvert c\rvert}{\sqrt2}$, exactly the distance from the centre to the lines $y=\pm x$, so it touches both lines.

**Answer.** The two lines $y=x$ and $y=-x$.
:::

:::exercise
Find the point on the surface $z=x^2+y^2$ where the tangent plane is parallel to the plane $x+y-z=0$, and write that tangent plane.

::hint
**What you need:** the normal vector of the tangent plane is $(2x,2y,-1)$.

**Steps:**
1. Make $(2x,2y,-1)$ parallel to $(1, 1, -1)$.
2. Find the point, then write the tangent plane.

::solution
$(2x,2y,-1)=\lambda(1, 1, -1)$ gives $\lambda=1$, $x=y=\frac12$, $z=\frac12$. Tangent plane: $z-\frac12=\left(x-\frac12\right)+\left(y-\frac12\right)$, that is, $x+y-z=\frac12$.

**Answer.** The point $\left(\frac12, \frac12, \frac12\right)$; tangent plane $x+y-z=\frac12$.
:::

:::exercise Applied
A bend in a road has the shape of the parabola $y=\dfrac{x^2}{400}$ (in metres), with its vertex as the sharpest point. Find the radius of curvature at the vertex. The maximum speed at which a car does not skid is $v=\sqrt{\mu gR}$ with friction coefficient $\mu=0.2$ and $g=9.8$ m/s². Roughly what is the maximum speed at the vertex in km/h?

::hint
**What you need:** at the vertex $y'=0$, so $k=\lvert y''\rvert$.

**Steps:**
1. $y''=\frac1{200}$.
2. Find $R$, then $v$, and convert to km/h.

::solution
At the vertex $k=\frac1{200}$, so $R=200$ m. Then $v=\sqrt{0.2\cdot9.8\cdot200}=\sqrt{392}\approx19.8$ m/s, about $71$ km/h.

This is why sharp bends carry speed limits: the smaller the radius of curvature, the lower the safe speed.

**Answer.** $R=200$ m; about $71$ km/h.
:::

:::exercise Challenge
Prove that every tangent plane of the surface $xyz=a^3$ ($a>0$) cuts the three coordinate axes to form a tetrahedron of constant volume, and find that volume.

::hint
**What you need:** write the tangent plane at $M_0(x_0, y_0, z_0)$ and put it in intercept form.

**Steps:**
1. $\nabla F(M_0)=\left(y_0z_0,x_0z_0,x_0y_0\right)$.
2. Divide the equation of the tangent plane by $x_0y_0z_0=a^3$.

::solution
Tangent plane: $y_0z_0(x-x_0)+x_0z_0(y-y_0)+x_0y_0(z-z_0)=0$. Dividing by $x_0y_0z_0$:
$$\frac{x}{x_0}+\frac{y}{y_0}+\frac{z}{z_0}=3\iff\frac{x}{3x_0}+\frac{y}{3y_0}+\frac{z}{3z_0}=1.$$
The intercepts are $3x_0$, $3y_0$, $3z_0$, so the volume of the tetrahedron is $\frac16\cdot27\lvert x_0y_0z_0\rvert=\frac{27a^3}6=\frac{9a^3}2$, independent of the point of tangency.

**Answer.** $V=\frac{9a^3}2$.
:::

## Mini quiz

:::quiz
::mc NB
The normal vector of the surface $F(x,y,z)=0$ at a point $M_0$ is
A. $\nabla F(M_0)$.
B. $\vec r\,'(t_0)$.
C. $\left(F'_x,F'_y,0\right)$.
D. $\nabla F(M_0)\times\nabla F(M_0)$.
::key A
The gradient is perpendicular to every curve lying on the surface.

::mc TH
The direction vector of the tangent to $\vec r(t)=\left(e^t,e^{-t},t\right)$ at $t=0$ is
A. $(1, 1, 1)$.
B. $(1, 1, 0)$.
C. $(0, -1, 1)$.
D. $(1, -1, 1)$.
::key D
$\vec r\,'(t)=\left(e^t,-e^{-t},1\right)$, which is $(1, -1, 1)$ at $t=0$.

::mc TH
The tangent plane of $z=x^2+y^2$ at the origin is
A. $x+y=0$.
B. $x+y-z=0$.
C. $z=0$.
D. $z=1$.
::key C
$f'_x=f'_y=0$ at $(0, 0)$, so the tangent plane is horizontal.

::mc VD
The curvature of a circle of radius $4$ is
A. $4$.
B. $\frac14$.
C. $16$.
D. $\frac1{16}$.
::key B
A circle of radius $R$ has curvature $\frac1R$ at every point.

::tf NB TH TH VD
Let $S:x^2+y^2+z^2=9$ be a sphere and $M(1, 2, 2)$ a point. Decide whether each statement is true or false:
a) The point $M$ lies on $S$.
b) The vector $(1, 2, 2)$ is a normal vector of $S$ at $M$.
c) The tangent plane of $S$ at $M$ is $x+2y+2z=0$.
d) The distance from the origin to the tangent plane at $M$ is $3$.
::key T T F T
a) True: $1+4+4=9$. b) True: $\nabla F=(2, 4, 4)$. c) False: the tangent plane is $x+2y+2z=9$. d) True: $\frac{9}{\sqrt{1+4+4}}=3$, equal to the radius.

::sa TH
Find the curvature of the parabola $y=x^2$ at $x=0$.
::key 2
$k=\frac{2}{(1+0)^{3/2}}=2$.

::sa VD
Find the radius of curvature of $y=e^x$ at $x=0$ (to two decimal places).
::key 2.83
$y'=y''=1$, $k=\frac1{2^{3/2}}$, so $R=2\sqrt2\approx2.83$.
:::
