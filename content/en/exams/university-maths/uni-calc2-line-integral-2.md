---
title: Line integrals of vector fields and Green's theorem
description: Line integrals with respect to coordinates and the work of a force, orientation, Green's theorem, path independence and potential functions.
minutes: 60
---

:::goals
- Understand the line integral of a vector field as the work of a force field along an oriented curve.
- Compute it by parametrisation, with the limits running from the starting point to the end point.
- Use Green's theorem to turn an integral over a closed curve into a double integral, and back.
- Recognise when an integral is independent of the path and find a potential function.
:::

Pull a suitcase across an airport apron with a crosswind: the work you do depends on whether you walk with the wind, against it or across it. Walk back along the same route and the work changes sign. The **line integral of a vector field** measures exactly that: the work done by a force field $\vec F=(P,Q)$ on an object moving along a curve $C$ in a given direction.

This lesson is the heart of the line-integral part of Calculus 2. Besides the technique, you will meet two beautiful ideas that are very popular in exams: Green's theorem, which links an integral over the boundary to a double integral inside, and conservative fields, where the work depends only on the start and end points, just as the work done by gravity depends only on the difference in height.

:::note This lesson in the syllabus
Matches the part on line integrals of the second kind in chapter 4 (line integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Definition and computation

Let $C$ be an arc oriented from $A$ to $B$ and let $P$, $Q$ be two functions. The line integral
$$\int_CP\,dx+Q\,dy$$
is the work done by the force $\vec F=(P,Q)$ along $C$ from $A$ to $B$.

:::theorem Computing it
If $C$ is given by $x=x(t)$, $y=y(t)$, with $t=t_A$ at the starting point $A$ and $t=t_B$ at the end point $B$, then
$$\int_CP\,dx+Q\,dy=\int_{t_A}^{t_B}\Big[P\big(x(t),y(t)\big)x'(t)+Q\big(x(t),y(t)\big)y'(t)\Big]dt.$$
The limits run **from the starting point to the end point**, so the lower limit may be larger than the upper. Reversing the direction **changes the sign** of the integral.
:::

This is the key difference from line integrals with respect to arc length: there $ds>0$ and the direction does not matter; here $dx$ and $dy$ carry a sign according to the direction of travel.

:::example Same two points, two different paths
Compute $\displaystyle\int_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$ from $O(0, 0)$ to $A(1, 1)$: a) along the segment $y=x$; b) along the parabola $y=x^2$.

**Solution.** a) $y=x$, $dy=dx$, and $x$ runs from $0$ to $1$:
$$\int_0^1\Big[\left(x^2-x\right)+\left(x+x^2\right)\Big]dx=\int_0^12x^2\,dx=\frac23.$$
b) $y=x^2$, $dy=2x\,dx$:
$$\int_0^1\Big[\left(x^2-x^2\right)+\left(x+x^4\right)2x\Big]dx=\int_0^1\left(2x^2+2x^5\right)dx=\frac23+\frac13=1.$$
The two paths give two different results: this force field is not conservative. Shortly we will see how to recognise this from the start.
:::

:::example Once round a circle
Compute $\displaystyle\oint_C-y\,dx+x\,dy$ where $C$ is the circle $x^2+y^2=1$ traversed anticlockwise.

**Solution.** $x=\cos t$, $y=\sin t$, with $t$ from $0$ to $2\pi$:
$$\int_0^{2\pi}\left(\sin^2t+\cos^2t\right)dt=2\pi.$$
The result is twice the area of the disc. That is no coincidence, as Green's theorem will show.
:::

## Green's theorem

A closed curve $C$ enclosing a region $D$ is **positively oriented** if, travelling along it, the region $D$ is always on your left. For a circle, that is anticlockwise.

:::theorem Green's theorem
Let $D$ be a bounded region whose boundary $C$ consists of finitely many smooth curves, positively oriented. If $P$, $Q$ and their first partial derivatives are continuous on $D$ and its boundary, then
$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy.$$
In particular, the area of $D$ is $S=\dfrac12\displaystyle\oint_Cx\,dy-y\,dx$.
:::

Two conditions are often forgotten: the curve must be **closed** (if it is not, add a segment to close it, then subtract), and $P$, $Q$ must be **continuous on the whole region** (if there is a singular point inside, such as the origin, the theorem cannot be applied directly).

:::example Green instead of four integrals
Compute $\displaystyle\oint_C\left(2xy-x^2\right)dx+\left(x+y^2\right)dy$, where $C$ is the positively oriented boundary of the region bounded by $y=x^2$ and $x=y^2$.

**Solution.** $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=1-2x$. The region $D$ is $0\leq x\leq1$, $x^2\leq y\leq\sqrt x$. So
$$I=\int_0^1(1-2x)\left(\sqrt x-x^2\right)dx=\left(\frac23-\frac13\right)-2\left(\frac25-\frac14\right)=\frac13-\frac3{10}=\frac1{30}.$$
Computing directly, you would have to parametrise two parabolic arcs and add two much longer integrals.
:::

:::graph The region between the parabolas $y=x^2$ and $x=y^2$; with positive orientation, the region is always on the walker's left
alt: The parabolas y = x squared and y = root x meet at the origin and at (1, 1); the part between them is shaded
x: -0.2..1.3
y: -0.2..1.3
plot: x^2 ; 0..1.1
plot: sqrt(x) ; 0..1.2
fill: sqrt(x) ; x^2 ; 0..1
point: (1, 1) "(1, 1)"
:::

## Path independence

:::theorem Four equivalent statements
Suppose $P$, $Q$ have continuous partial derivatives on a **simply connected** region $D$ (a region "without holes"). The following are equivalent:
1. $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$ on $D$.
2. $\oint_CP\,dx+Q\,dy=0$ for every closed curve $C$ in $D$.
3. $\int_A^BP\,dx+Q\,dy$ depends only on $A$ and $B$, not on the path.
4. There is a function $u$ (a potential) with $du=P\,dx+Q\,dy$; then $\int_{A}^{B}P\,dx+Q\,dy=u(B)-u(A)$.
:::

Condition 1 is the easiest to check. In the two-path example above, $P_y=-1\neq1=Q_x$, so we could have known in advance that the two results would differ.

To find the potential $u$, integrate $P$ with respect to $x$ (treating $y$ as a constant) to get $u=\int P\,dx+g(y)$, then determine $g(y)$ from the condition $u'_y=Q$.

:::example Find the potential, then compute
Compute $\displaystyle\int_{(0, 0)}^{(1, 2)}\left(3x^2y+2y\right)dx+\left(x^3+2x+1\right)dy$.

**Solution.** $P_y=3x^2+2=Q_x$ on the whole plane, so the integral is independent of the path. Find $u$: $u=\int\left(3x^2y+2y\right)dx=x^3y+2xy+g(y)$. From $u'_y=x^3+2x+g'(y)=x^3+2x+1$ we get $g'(y)=1$, $g(y)=y$. So $u=x^3y+2xy+y$ and
$$I=u(1, 2)-u(0, 0)=2+4+2=8.$$
:::

:::example A singular point breaks Green's theorem
Compute $\displaystyle\oint_C\frac{-y\,dx+x\,dy}{x^2+y^2}$ where $C$ is the positively oriented circle $x^2+y^2=R^2$.

**Solution.** Check: $Q_x=P_y=\frac{y^2-x^2}{(x^2+y^2)^2}$, so applying Green mechanically would give $0$. But $P$, $Q$ are undefined at the origin, which lies inside the disc, so Green's theorem does not apply. Computing directly with $x=R\cos t$, $y=R\sin t$:
$$\oint_C=\int_0^{2\pi}\frac{R^2\sin^2t+R^2\cos^2t}{R^2}\,dt=2\pi.$$
This integral counts how many times the curve winds around the origin, times $2\pi$. It is a classic exam trap.
:::

## Line integrals in space

In space, $\int_CP\,dx+Q\,dy+R\,dz$ is computed in exactly the same way with a parametrisation $x(t)$, $y(t)$, $z(t)$. For example, the work done by the force $\vec F=(-y,x,z)$ along one turn of the helix $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$ is
$$\int_0^{2\pi}\left(\sin^2t+\cos^2t+t\right)dt=2\pi+2\pi^2.$$

## Common exam question types

Almost every Calculus 2 paper has a Green's theorem question or a path-independence question. Before computing anything, always check $P_y$ and $Q_x$: that one line points the whole solution in the right direction.

| Type | How to spot it | Method |
|---|---|---|
| Direct computation | open curve, $P_y\neq Q_x$ | parametrise, limits from start to end |
| Green | closed curve, $P$, $Q$ smooth inside | $\iint_D(Q_x-P_y)$; check the positive orientation |
| Closing the curve | open curve but $Q_x-P_y$ simple | add a segment, use Green, subtract the added part |
| Path independence | $P_y=Q_x$, start and end points given | find the potential $u$, take $u(B)-u(A)$ |
| Parameters for an exact differential | "find $a$, $b$ so that the expression is exact" | solve $P_y=Q_x$ |
| Singular point | $\frac{1}{x^2+y^2}$ and a curve around the origin | do not use Green directly; compute on a small circle |
| Area | "use a line integral to find the area" | $S=\frac12\oint x\,dy-y\,dx$ |

:::example Green on a disc (exam)
Compute $\displaystyle\oint_C(x+y)\,dx-(x-y)\,dy$, where $C$ is the circle $x^2+y^2=a^2$ traversed anticlockwise.

**Solution.** $Q_x-P_y=-1-1=-2$. By Green's theorem,
$$I=\iint_D(-2)\,dx\,dy=-2\pi a^2.$$
You can check it by parametrising: the integrand simplifies to $-a^2$, and integrating over $[0, 2\pi]$ gives exactly $-2\pi a^2$.
:::

:::example Finding parameters for an exact differential (exam)
Find $a$, $b$ so that $\left(ax^2y+y\right)dx+\left(x^3+bx\right)dy$ is the exact differential of a function $u$. Find $u$ and compute the integral of the expression from $(0, 0)$ to $(1, 2)$.

**Solution.** $P_y=ax^2+1$, $Q_x=3x^2+b$. We need $ax^2+1=3x^2+b$ for all $x$, so $a=3$, $b=1$. Then $u=\int\left(3x^2y+y\right)dx=x^3y+xy+g(y)$, and $u'_y=x^3+x+g'(y)=x^3+x$ makes $g$ a constant. So $u=x^3y+xy+C$ and the integral equals $u(1, 2)-u(0, 0)=4$.
:::

## Key terms

:::terms
- tích phân đường loại hai | line integral of a vector field
- đường cong có hướng | oriented curve
- hướng dương | positive orientation
- công của lực | work done by a force
- công thức Green | Green's theorem
- miền đơn liên | simply connected region
- vi phân toàn phần | exact differential
- hàm thế, trường thế | potential function, conservative field
- điểm kì dị | singular point
:::

## Summary

- $\int_CP\,dx+Q\,dy=\int_{t_A}^{t_B}\left(Px'+Qy'\right)dt$, limits from start to end; reversing the direction changes the sign.
- Green: $\oint_{C^+}P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dx\,dy$; area $S=\frac12\oint x\,dy-y\,dx$.
- On a simply connected region: $P_y=Q_x$ if and only if the integral is path-independent, if and only if there is a potential $u$.
- $\int_A^BP\,dx+Q\,dy=u(B)-u(A)$.
- With a singular point inside the curve, do not use Green directly.

## Practice

For each exercise, the first line you write should be $P_y$ and $Q_x$. If they are equal, think of a potential straight away; if the curve is closed, think of Green straight away.

:::exercise
Compute $\displaystyle\int_Cy\,dx+x\,dy$ where $C$ is the arc $y=x^2$ from $(0, 0)$ to $(1, 1)$, by parametrising.

::hint
**What you need:** $y=x^2$, $dy=2x\,dx$, $x$ from $0$ to $1$.

**Steps:**
1. Substitute: $x^2+x\cdot2x=3x^2$.
2. Compute $\int_0^13x^2\,dx$.

::solution
$I=1$. Notice that $y\,dx+x\,dy=d(xy)$, so the integral equals $xy$ at the end point minus the starting point: $1-0=1$, matching the result.

**Answer.** $1$.
:::

:::exercise
Show that $\displaystyle\int_Cy^2\,dx+2xy\,dy$ is independent of the path, and compute it from $(0, 0)$ to $(2, 1)$.

::hint
**What you need:** check $P_y=Q_x$, find a potential.

**Steps:**
1. $P_y=2y=Q_x$.
2. $u=xy^2$.

::solution
$P_y=Q_x=2y$ on the whole plane. A potential is $u=xy^2$, so the integral equals $u(2, 1)-u(0, 0)=2$.

**Answer.** $2$.
:::

:::exercise
Compute $\displaystyle\int_Cx\,dy-y\,dx$ where $C$ is the upper half of the unit circle from $(1, 0)$ to $(-1, 0)$. What is the result in the opposite direction?

::hint
**What you need:** $x=\cos t$, $y=\sin t$, $t$ from $0$ to $\pi$.

**Steps:**
1. $x\,dy-y\,dx=\left(\cos^2t+\sin^2t\right)dt$.
2. Reversing the direction changes the sign.

::solution
$I=\int_0^\pi dt=\pi$. In the opposite direction, from $(-1, 0)$ to $(1, 0)$ along the same half-circle, the result is $-\pi$.

**Answer.** $\pi$; in the opposite direction, $-\pi$.
:::

:::exercise
Use Green's theorem to compute $\displaystyle\oint_C-y^2\,dx+x^2\,dy$, where $C$ is the positively oriented boundary of the triangle $O(0, 0)$, $A(1, 0)$, $B(0, 1)$.

::hint
**What you need:** $Q_x-P_y=2x+2y$.

**Steps:**
1. $\iint_D(2x+2y)$ with $D$: $0\leq x\leq1$, $0\leq y\leq1-x$.
2. By symmetry, $\iint_Dx=\iint_Dy=\frac16$.

::solution
$I=2\cdot\frac16+2\cdot\frac16=\frac23$.

**Answer.** $\frac23$.
:::

:::exercise
Use Green's theorem to find the area of the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\leq1$.

::hint
**What you need:** $S=\frac12\oint x\,dy-y\,dx$; $x=a\cos t$, $y=b\sin t$.

**Steps:**
1. $x\,dy-y\,dx=ab\left(\cos^2t+\sin^2t\right)dt$.
2. Integrate over $[0, 2\pi]$ and multiply by $\frac12$.

::solution
$S=\frac12\int_0^{2\pi}ab\,dt=\pi ab$.

**Answer.** $\pi ab$.
:::

:::exercise
Find a function $u$ with $du=\left(ye^{xy}+2x\right)dx+\left(xe^{xy}-2y\right)dy$, then compute the integral of this expression from $(0, 0)$ to $(1, 1)$.

::hint
**What you need:** $u=\int P\,dx+g(y)$.

**Steps:**
1. $\int\left(ye^{xy}+2x\right)dx=e^{xy}+x^2$.
2. Compare $u'_y$ with $Q$ to find $g(y)$.

::solution
$u=e^{xy}+x^2+g(y)$, $u'_y=xe^{xy}+g'(y)=xe^{xy}-2y$, so $g(y)=-y^2$. So $u=e^{xy}+x^2-y^2$ and the integral equals $u(1, 1)-u(0, 0)=e-1$.

**Answer.** $u=e^{xy}+x^2-y^2+C$; the integral equals $e-1$.
:::

:::exercise
Compute $\displaystyle\int_Cy\,dx+z\,dy+x\,dz$ where $C$ is the segment from $O(0, 0, 0)$ to $A(1, 1, 1)$.

::hint
**What you need:** $x=y=z=t$, $t$ from $0$ to $1$.

**Steps:**
1. $dx=dy=dz=dt$.
2. $\int_0^13t\,dt$.

::solution
$I=\frac32$.

**Answer.** $\frac32$.
:::

:::exercise
Compute $\displaystyle\int_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$ from $O(0, 0)$ to $A(1, 1)$ along the broken line $O\to(1, 0)\to A$.

::hint
**What you need:** split into two segments.

**Steps:**
1. On the horizontal segment: $y=0$, $dy=0$, integral $\int_0^1x^2\,dx$.
2. On the vertical segment: $x=1$, $dx=0$, integral $\int_0^1\left(1+y^2\right)dy$.

::solution
$I=\frac13+\frac43=\frac53$. Compared with the example in the lesson ($\frac23$ along the line, $1$ along the parabola), each path gives a different result, as expected since $P_y\neq Q_x$.

**Answer.** $\frac53$.
:::

:::exercise Applied
A whirlpool exerts the force $\vec F=(-y, x)$ (newtons, with $x$, $y$ in metres) on an object. Find the work done when the object goes once anticlockwise round the circle of radius $2$ m centred on the whirlpool. If the object travels along any closed curve around the centre enclosing area $S$, what is the work?

::hint
**What you need:** the work is $W=\oint-y\,dx+x\,dy$; by Green it equals $2S$.

**Steps:**
1. $Q_x-P_y=2$.
2. The area of a disc of radius $2$ is $4\pi$.

::solution
$W=2\cdot4\pi=8\pi\approx25.13$ J. For any positively oriented closed curve enclosing area $S$, the work is $2S$.

This force field is not conservative: going once round a closed loop still does work, which is exactly why a whirlpool can turn a water wheel.

**Answer.** $8\pi$ J; in general $2S$.
:::

:::exercise Challenge
Compute $\displaystyle\oint_C\frac{-y\,dx+x\,dy}{x^2+y^2}$ where $C$ is the positively oriented ellipse $\dfrac{x^2}4+y^2=1$.

::hint
**What you need:** the origin is a singular point inside the ellipse. Apply Green to the region between the ellipse and a small circle $x^2+y^2=\varepsilon^2$.

**Steps:**
1. On the region between the two curves, $Q_x-P_y=0$.
2. The boundary of that region is the ellipse (positive direction) and the small circle (clockwise).

::solution
By Green, the integral over the ellipse minus the integral over the small circle (both anticlockwise) equals $\iint0=0$. So the integral over the ellipse equals the integral over the small circle, which is $2\pi$ as in the example in the lesson.

The result does not depend on the shape of the curve, as long as it winds once round the origin in the positive direction.

**Answer.** $2\pi$.
:::

## Mini quiz

:::quiz
::mc NB
When the direction of travel is reversed, the integral $\int_CP\,dx+Q\,dy$
A. does not change.
B. becomes $0$.
C. changes sign.
D. doubles.
::key C
$dx$ and $dy$ change sign with the direction of travel.

::mc TH
Green's theorem says
A. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(Q_x-P_y\right)dx\,dy$.
B. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_x+Q_y\right)dx\,dy$.
C. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_y-Q_x\right)dx\,dy$.
D. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_x-Q_y\right)dx\,dy$.
::key A
With $C$ positively oriented.

::mc TH
The condition for $\int P\,dx+Q\,dy$ to be path-independent on a simply connected region is
A. $P_x=Q_y$.
B. $P=Q$.
C. $P_x+Q_y=0$.
D. $P_y=Q_x$.
::key D
This is the easiest of the four equivalent conditions to check.

::mc VD
$\displaystyle\oint_Cx\,dy$ where $C$ is the positively oriented circle of radius $2$ equals
A. $2\pi$.
B. $4\pi$.
C. $8\pi$.
D. $0$.
::key B
By Green, $Q_x-P_y=1$, so the integral is the area $4\pi$.

::tf NB TH TH VD
Let $P=2xy$, $Q=x^2$. Decide whether each statement is true or false:
a) $P_y=Q_x$.
b) The function $u=x^2y^2$ satisfies $du=P\,dx+Q\,dy$.
c) $\displaystyle\int_{(0, 0)}^{(2, 3)}P\,dx+Q\,dy=12$.
d) $\displaystyle\oint_CP\,dx+Q\,dy=0$ for every closed curve $C$.
::key T F T T
a) True: both equal $2x$. b) False: a potential is $u=x^2y$. c) True: $u(2, 3)=12$. d) True: the field is conservative on the whole plane.

::sa TH
Compute $\displaystyle\oint_Cx\,dy-y\,dx$ where $C$ is the positively oriented circle $x^2+y^2=1$ (to two decimal places).
::key 6.28
Twice the area, $2\pi\approx6.28$.

::sa VD
Compute $\displaystyle\int_{(0, 0)}^{(1, 2)}\left(3x^2y+2y\right)dx+\left(x^3+2x+1\right)dy$.
::key 8
A potential is $u=x^3y+2xy+y$, and $u(1, 2)=8$.
:::
