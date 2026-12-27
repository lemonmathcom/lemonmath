---
title: Extrema of functions of several variables
description: Stationary points, the second derivative test, constrained extrema with Lagrange multipliers, greatest and least values on closed regions, and least squares.
minutes: 55
---

:::goals
- Find stationary points and classify them as maxima, minima or saddle points with second partial derivatives.
- Solve constrained extremum problems with the method of Lagrange multipliers.
- Find the greatest and least values of a function of two variables on a closed, bounded region.
- See the "best-fitting" line through data, the method of least squares, as an extremum problem.
:::

A company wants a container of given volume that uses as little material as possible. An engineer wants to place a transmitter so that the total distance to several neighbourhoods is as short as possible. A scientist has a set of measurements and wants the straight line closest to them. Three very different questions, but each is a problem of minimising a function of several variables.

With one variable, we already know how to find where the derivative is $0$ and then check signs. Two variables add something new: the **saddle point**, where the surface rises in one direction but falls in another, like a horse's saddle or a mountain pass between two peaks. This lesson gives you the tools to tell the cases apart, and a beautiful method of Lagrange for problems with constraints.

:::note Where this sits in a syllabus
This matches the section on extrema of functions of several variables in the chapter on functions of several variables in Calculus I; at MIT it belongs to 18.02.
:::

## Stationary points and the necessary condition

:::theorem Necessary condition
If $f(x,y)$ has a local extremum at $M_0(x_0,y_0)$ and has partial derivatives there, then
$$f_x(x_0,y_0)=0\quad\text{and}\quad f_y(x_0,y_0)=0.$$
A point satisfying both equations is called a **stationary point**.
:::

The reason: if $f$ has an extremum at $M_0$, then the one-variable function $x\mapsto f(x,y_0)$ also has an extremum at $x_0$, so its derivative, which is $f_x$, is $0$. The same goes for $y$. Geometrically, the tangent plane at an extremum is horizontal.

## The sufficient condition

:::theorem Classifying stationary points
Let $M_0$ be a stationary point of $f$, with continuous second partial derivatives around $M_0$. Let
$$A=f_{xx}(M_0),\quad B=f_{xy}(M_0),\quad C=f_{yy}(M_0),\quad\Delta=AC-B^2.$$
- $\Delta>0$ and $A>0$: $M_0$ is a local minimum.
- $\Delta>0$ and $A<0$: $M_0$ is a local maximum.
- $\Delta<0$: $M_0$ is a **saddle point**, not an extremum.
- $\Delta=0$: no conclusion; investigate directly.
:::

The rule comes from the second-order Taylor expansion: near $M_0$, $f(x_0+h,y_0+k)-f(M_0)\approx\dfrac12\left(Ah^2+2Bhk+Ck^2\right)$. This is a quadratic in $h$ and $k$; it is always positive when $A>0$ and the discriminant $B^2-AC<0$, always negative when $A<0$ and $B^2-AC<0$, and changes sign when $B^2-AC>0$. You will meet this idea again in the lesson on quadratic forms in Linear Algebra.

:::example A minimum and a saddle point
Find the extrema of $f(x,y)=x^3+y^3-3xy$.

**Solution.** Stationary points satisfy
$$f_x=3x^2-3y=0,\qquad f_y=3y^2-3x=0.$$
From the first equation $y=x^2$; substituting into the second gives $x^4=x$, that is $x(x^3-1)=0$. So $x=0$ or $x=1$, giving two stationary points $(0, 0)$ and $(1, 1)$.

The second derivatives are $f_{xx}=6x$, $f_{xy}=-3$, $f_{yy}=6y$.

At $(0, 0)$: $A=0$, $B=-3$, $C=0$, $\Delta=-9<0$, so it is a saddle point.

At $(1, 1)$: $A=6$, $B=-3$, $C=6$, $\Delta=36-9=27>0$ and $A>0$, so it is a local minimum, with $f(1, 1)=1+1-3=-1$.

Therefore the function has a local minimum $-1$ at $(1, 1)$ and no maximum. The value $-1$ is only a local minimum: along the $x$-axis, $f(x,0)=x^3\to-\infty$.
:::

## Constrained extrema and Lagrange multipliers

Many problems ask for the extrema of $f(x,y)$ when $x$ and $y$ are tied by an equation $g(x,y)=0$. Picture the level curves of $f$ and the constraint curve: at an extremum, the level curve of $f$ must **touch** the constraint curve, otherwise we could move along the constraint to increase or decrease $f$. Two curves touching means their gradients are parallel.

:::theorem The method of Lagrange multipliers
If $f$ has an extremum at $M_0$ subject to $g(x,y)=0$, the functions are continuously differentiable and $\nabla g(M_0)\neq\vec0$, then there is a number $\lambda$ with
$$\nabla f(M_0)=\lambda\nabla g(M_0).$$
So constrained extrema are among the solutions of the system $f_x=\lambda g_x$, $f_y=\lambda g_y$, $g=0$. With three variables and a constraint $g(x,y,z)=0$, do the same with three gradient equations.
:::

:::example The container that uses least material
An open-topped rectangular tank has volume $32$ m$^3$. Find the dimensions that make the total area of its faces (base and four sides) as small as possible.

**Solution.** Let $x$ and $y$ be the sides of the base and $z$ the height (m). We minimise $S=xy+2xz+2yz$ subject to $xyz=32$, with $x,y,z>0$. By the Lagrange method,
$$y+2z=\lambda yz,\qquad x+2z=\lambda xz,\qquad 2x+2y=\lambda xy.$$
Multiplying the three equations by $x$, $y$ and $z$ respectively, each right-hand side becomes $\lambda xyz$, so
$$xy+2xz=xy+2yz=2xz+2yz.$$
The first equality gives $2xz=2yz$, so $x=y$. The second gives $xy=2xz$, so $y=2z$. Substituting into $xyz=32$: $2z\cdot2z\cdot z=32$, so $z=2$ and $x=y=4$.

Then $S=16+16+16=48$ m$^2$. Since $S$ grows without bound as any side tends to $0$ or to infinity, the only point found gives the minimum.

Therefore the tank should have a square base of side $4$ m and height $2$ m, using $48$ m$^2$ of material. The height is half the side of the base, because with no lid there is a "saving" at the top.
:::

## Greatest and least values on a closed region

A function continuous on a closed, bounded region always attains a greatest and a least value. These occur either at stationary points inside the region or on its boundary. The method has three steps: find the stationary points inside; find the greatest and least values on the boundary (usually by reducing to one variable or using Lagrange); compare all the values.

:::example On a disc
Find the greatest and least values of $f(x,y)=x^2+y^2-2x$ on the disc $D: x^2+y^2\leq4$.

**Solution.** Inside: $f_x=2x-2=0$ and $f_y=2y=0$ give the stationary point $(1, 0)$, which lies in $D$, with $f(1, 0)=-1$.

On the boundary $x^2+y^2=4$: $f=4-2x$ with $x\in[-2,2]$. This is greatest at $x=-2$, where it equals $8$, and least at $x=2$, where it equals $0$.

Comparing the values $-1$, $8$ and $0$: the least value is $-1$ at $(1, 0)$ and the greatest is $8$ at $(-2, 0)$.

Therefore on $D$, $\min f=-1$ and $\max f=8$. Writing $f=(x-1)^2+y^2-1$ shows that $f+1$ is the squared distance to $(1, 0)$, so the point of the disc furthest from $(1, 0)$ gives the greatest value, which is indeed $(-2, 0)$.
:::

:::warning Common slips
- **Treating every stationary point as an extremum.** A saddle point ($\Delta<0$) is also a stationary point.
- **Drawing a conclusion when $\Delta=0$.** This case must be investigated directly, as with $x^3+y^2$ or $x^4+y^2$ at the origin.
- **Forgetting the boundary** when finding greatest and least values on a closed region; the maximum is often on the boundary.
- **Confusing a local extremum with the greatest or least value.** A local minimum need not be the least value over the whole plane.
:::

## Common exam question types

Extrema of functions of several variables is often the last Calculus question on the exam, and the easiest place to lose marks by missing a case. Check which type the question is before you start computing.

| Type | How to spot it | What to do |
|---|---|---|
| Free extrema | "find the extrema of $f(x,y)$" | solve the stationary-point system (find **all** solutions), check $\Delta=AC-B^2$ at each point |
| The case $\Delta=0$ | the second-order test is inconclusive | study the sign of $f(M)-f(M_0)$ along a few paths through $M_0$ |
| Constrained extrema | "subject to $g(x,y)=0$" | solve the constraint for one variable and substitute, or use Lagrange multipliers |
| Largest and smallest value on a closed region | "on the region $D$" (triangle, disc, square) | compare the values at interior stationary points, on each edge of the boundary and at the corners |
| A real optimisation problem | "least material", "largest", with a constraint | name the unknowns, write the objective and the constraint, then use Lagrange |
| Least squares | "the line that best fits the data" | minimise the sum of squared errors in the two unknowns $a$, $b$ |

:::example Largest and smallest values on a triangle (exam style)
Find the largest and smallest values of $f(x,y)=x^2+y^2-x-y$ on the triangle $D$ with vertices $O(0, 0)$, $A(2, 0)$, $B(0, 2)$.

**Solution.** *Interior.* The system $f_x=2x-1=0$, $f_y=2y-1=0$ gives the stationary point $\left(\frac12,\frac12\right)$, inside $D$, with $f=-\frac12$.

*Edge $OA$* ($y=0$, $0\le x\le2$): $f=x^2-x$, smallest $-\frac14$ at $x=\frac12$, largest $2$ at $x=2$. *Edge $OB$* gives the symmetric result.

*Edge $AB$* ($y=2-x$): $f=x^2+(2-x)^2-2=2(x-1)^2$, smallest $0$ at $(1, 1)$, largest $2$ at the two vertices $A$ and $B$.

Compare all the candidate values: $-\frac12$, $-\frac14$, $0$, $2$ and $f(O)=0$.

Therefore the largest value is $2$, at $A$ and $B$; the smallest is $-\frac12$, at $\left(\frac12,\frac12\right)$. A common slip is to check only the stationary points and forget the boundary, yet here the largest value lies exactly on the boundary.
:::

:::graph The triangular region $D$ with the interior stationary point and the two vertices where the maximum occurs
alt: A triangle with vertices O(0, 0), A(2, 0) and B(0, 2); inside is the stationary point (0.5, 0.5) where f is smallest, and the vertices A and B are where f is largest
x: -0.5..2.5
y: -0.5..2.5
segment: (0, 0) (2, 0)
segment: (2, 0) (0, 2)
segment: (0, 2) (0, 0)
point: (0.5, 0.5) "min"
point: (2, 0) "A"
point: (0, 2) "B"
point: (0, 0) "O"
:::

:::example The nearest point on a plane (exam style)
A drone at the origin must fly straight to a roof lying in the plane $x+2y+2z=9$ (units in metres). Using Lagrange multipliers, find the point on the roof nearest to it and the shortest distance.

**Solution.** We minimise the squared distance $f=x^2+y^2+z^2$ subject to $g=x+2y+2z-9=0$. The Lagrange system $\nabla f=\lambda\nabla g$ is
$$2x=\lambda,\qquad2y=2\lambda,\qquad2z=2\lambda,$$
so $y=z=2x$. Substituting into the constraint: $x+4x+4x=9$, so $x=1$ and $y=z=2$.

The nearest point is $(1, 2, 2)$, at distance $\sqrt{1+4+4}=3$ m. This agrees with the school formula for the distance from a point to a plane: $\dfrac{|0+0+0-9|}{\sqrt{1+4+4}}=3$. The Lagrange method is more general: it still works when the roof is curved.
:::

## Key terms

:::terms
- stationary point | điểm dừng
- saddle point | điểm yên ngựa
- constrained extremum | cực trị có điều kiện
- Lagrange multiplier | nhân tử Lagrange
- closed and bounded region | miền đóng và bị chặn
- boundary | biên
- method of least squares | phương pháp bình phương tối thiểu
:::

## Summary

- Stationary point: $f_x=f_y=0$.
- $\Delta=AC-B^2$: $\Delta>0$, $A>0$ minimum; $\Delta>0$, $A<0$ maximum; $\Delta<0$ saddle; $\Delta=0$ investigate separately.
- Constraint $g=0$: solve $\nabla f=\lambda\nabla g$ together with $g=0$.
- Closed region: compare values at interior stationary points with the greatest and least values on the boundary.

## Practice

After finding the stationary points, substitute them back into the system to check. Many solutions go wrong only because a root was lost while solving the system.

:::exercise
Find the extrema of $f(x,y)=x^2+xy+y^2-3x-6y$.

::hint
**What you need:** stationary points and the sign of $\Delta$.

**Steps:**
1. Solve $2x+y=3$, $x+2y=6$.
2. Find $A$, $B$, $C$.

::solution
Stationary points satisfy $f_x=2x+y-3=0$ and $f_y=x+2y-6=0$. Solving gives $x=0$, $y=3$.

We have $A=2$, $B=1$, $C=2$, so $\Delta=4-1=3>0$ and $A>0$. So $(0, 3)$ is a local minimum, with $f(0, 3)=9-18=-9$.

**Answer.** A minimum of $-9$ at $(0, 3)$.
:::

:::exercise
Find the extrema of $f(x,y)=x^4+y^4-4xy$.

::hint
**What you need:** solve the system $x^3=y$, $y^3=x$.

**Steps:**
1. Substitute $y=x^3$ into the second equation: $x^9=x$.
2. Find $\Delta$ at each stationary point.

::solution
Stationary points satisfy $4x^3-4y=0$ and $4y^3-4x=0$, that is $y=x^3$ and $x=y^3$. So $x^9=x$, giving $x\in\{0, 1, -1\}$ and three stationary points $(0, 0)$, $(1, 1)$, $(-1, -1)$.

We have $f_{xx}=12x^2$, $f_{xy}=-4$, $f_{yy}=12y^2$.

At $(0, 0)$: $\Delta=0-16<0$, a saddle point.

At $(1, 1)$ and $(-1, -1)$: $A=12$, $C=12$, $\Delta=144-16=128>0$, $A>0$, so these are local minima, with $f=1+1-4=-2$.

**Answer.** A minimum of $-2$ at $(1, 1)$ and $(-1, -1)$; $(0, 0)$ is a saddle point.
:::

:::exercise
Let $f(x,y)=x^3+y^2$. Show that $(0, 0)$ is a stationary point with $\Delta=0$, then decide whether it is an extremum.

::hint
**What you need:** when $\Delta=0$, look at the sign of $f(x,y)-f(0, 0)$ directly.

**Steps:**
1. Find the derivatives at the origin.
2. Look at $f$ along the $x$-axis.

::solution
We have $f_x=3x^2$ and $f_y=2y$, both $0$ at $(0, 0)$. The second derivatives at the origin are $A=6x=0$, $B=0$, $C=2$, so $\Delta=0$ and there is no conclusion yet.

Directly: $f(0, 0)=0$, while along the $x$-axis $f(x,0)=x^3$, which is positive for $x>0$ and negative for $x<0$. So in every neighbourhood of the origin, $f$ takes values both above and below $f(0, 0)$.

Therefore $(0, 0)$ is not an extremum.

**Answer.** It is not an extremum.
:::

:::exercise
Use the Lagrange method to find the least value of $x^2+y^2$ subject to $x+2y=5$.

::hint
**What you need:** $\nabla f=\lambda\nabla g$ with $g=x+2y-5$.

**Steps:**
1. $2x=\lambda$, $2y=2\lambda$, so $y=2x$.
2. Substitute into the constraint.

::solution
The Lagrange system is $2x=\lambda$, $2y=2\lambda$, $x+2y=5$. The first two equations give $y=2x$; substituting into the constraint, $5x=5$, so $x=1$, $y=2$, and $x^2+y^2=5$.

Since $x^2+y^2$ grows without bound far along the line, this value is the least. Geometrically, it is the squared distance from the origin to the line, which is $\left(\dfrac{5}{\sqrt5}\right)^2=5$.

**Answer.** The least value is $5$, at $(1, 2)$.
:::

:::exercise
Find the greatest value of $xyz$ subject to $x+y+z=12$ with $x,y,z>0$.

::hint
**What you need:** Lagrange multipliers with three variables.

**Steps:**
1. $yz=xz=xy=\lambda$.
2. Deduce that $x=y=z$.

::solution
The Lagrange system is $yz=\lambda$, $xz=\lambda$, $xy=\lambda$, $x+y+z=12$. From $yz=xz$ and $z>0$ we get $x=y$; similarly $y=z$. So $x=y=z=4$ and $xyz=64$.

On the set $x+y+z=12$ with positive variables, $xyz$ tends to $0$ as any variable tends to $0$, so the point found gives the greatest value. This is also the AM–GM inequality for three numbers: $xyz\leq\left(\dfrac{x+y+z}{3}\right)^3$.

**Answer.** $64$.
:::

:::exercise
Find the greatest and least values of $f(x,y)=x^2-xy+y^2$ on the square $D: |x|\leq1,\ |y|\leq1$.

::hint
**What you need:** interior stationary points and values on the four sides.

**Steps:**
1. The interior stationary point is $(0, 0)$.
2. On the side $x=1$: $g(y)=1-y+y^2$ for $y\in[-1,1]$; use symmetry for the other sides.

::solution
Inside: $f_x=2x-y=0$ and $f_y=2y-x=0$ give the stationary point $(0, 0)$, with $f(0, 0)=0$.

On the side $x=1$: $g(y)=y^2-y+1$, least value $\dfrac34$ at $y=\dfrac12$ and greatest value $3$ at $y=-1$. Since $f(x,y)=f(-x,-y)=f(y,x)$, the other three sides give the same values.

Comparing $0$, $\dfrac34$ and $3$: the least value is $0$ at $(0, 0)$, and the greatest is $3$ at $(1, -1)$ and $(-1, 1)$.

**Answer.** $\min f=0$; $\max f=3$.
:::

:::exercise
Find the extrema of $f(x,y)=x^2y+y^2-4y$.

::hint
**What you need:** stationary points satisfy $f_x=f_y=0$; check $\Delta=AC-B^2$.

**Steps:**
1. From $f_x=2xy=0$, consider the two cases $x=0$ and $y=0$.
2. Compute $A$, $B$, $C$ at each stationary point.

::solution
We have $f_x=2xy$ and $f_y=x^2+2y-4$. If $x=0$ then $y=2$; if $y=0$ then $x=\pm2$. Three stationary points: $(0, 2)$, $(2, 0)$, $(-2, 0)$.

Second derivatives: $A=2y$, $B=2x$, $C=2$.

At $(0, 2)$: $A=4$, $B=0$, $\Delta=8>0$ and $A>0$, so it is a minimum, $f(0, 2)=4-8=-4$.

At $(\pm2,0)$: $A=0$, $B=\pm4$, $\Delta=-16<0$, so they are saddle points.

**Answer.** Minimum $f=-4$ at $(0, 2)$; $(\pm2,0)$ are saddle points.
:::

:::exercise
Use Lagrange multipliers to find the largest and smallest values of $f=xy$ on the circle $x^2+y^2=8$.

::hint
**What you need:** solve $\nabla f=\lambda\nabla g$ together with $g=0$; on the circle (closed and bounded) $f$ is sure to attain its largest and smallest values.

**Steps:**
1. Set up the system $y=2\lambda x$, $x=2\lambda y$, $x^2+y^2=8$.
2. Deduce $y=\pm x$ and compare the values.

::solution
From $y=2\lambda x$ and $x=2\lambda y$ we get $x^2=y^2$ (cross-multiplying, noting that $x$ and $y$ cannot both be $0$), so $y=\pm x$. Substituting into $x^2+y^2=8$: $x=\pm2$.

Four points: $(2, 2)$ and $(-2, -2)$ give $f=4$; $(2, -2)$ and $(-2, 2)$ give $f=-4$.

**Answer.** Largest $4$ at $(2, 2)$ and $(-2, -2)$; smallest $-4$ at $(2, -2)$ and $(-2, 2)$.
:::

:::exercise Applied
A student measures three data pairs $(x,y)$: $(1, 2)$, $(2, 3)$, $(3, 5)$. Find the line $y=ax+b$ that minimises the sum of squared deviations $S(a,b)=\displaystyle\sum_{i=1}^3\left(y_i-ax_i-b\right)^2$.

::hint
**What you need:** the stationary point of $S(a,b)$ gives the normal equations.

**Steps:**
1. $S_a=0$ and $S_b=0$ give $a\sum x_i^2+b\sum x_i=\sum x_iy_i$ and $a\sum x_i+3b=\sum y_i$.
2. Work out the sums and solve.

::solution
We have $S_a=-2\sum x_i\left(y_i-ax_i-b\right)$ and $S_b=-2\sum\left(y_i-ax_i-b\right)$. Setting both to $0$,
$$a\sum x_i^2+b\sum x_i=\sum x_iy_i,\qquad a\sum x_i+3b=\sum y_i.$$

With the data: $\sum x_i=6$, $\sum y_i=10$, $\sum x_i^2=14$, $\sum x_iy_i=2+6+15=23$. The system becomes
$$14a+6b=23,\qquad6a+3b=10.$$
Doubling the second equation and subtracting gives $2a=3$, so $a=1.5$ and $b=\dfrac{10-9}{3}=\dfrac13$.

$S$ is a sum of squares with $A=S_{aa}=2\sum x_i^2=28>0$ and $\Delta=28\cdot6-12^2=24>0$; the stationary point is a minimum.

Therefore the best-fitting line is $y=1.5x+\dfrac13$. This is exactly how calculators and spreadsheets draw a "trend line".

**Answer.** $y=1.5x+\dfrac13$.
:::

:::exercise Challenge
Prove that among all triangles with the same perimeter $2p$, the equilateral triangle has the greatest area.

::hint
**What you need:** Heron's formula $S=\sqrt{p(p-a)(p-b)(p-c)}$; the result of the question on maximising $xyz$.

**Steps:**
1. Let $x=p-a$, $y=p-b$, $z=p-c$; show that $x,y,z>0$ and $x+y+z=p$.
2. Find the greatest value of $xyz$.

::solution
Let $x=p-a$, $y=p-b$, $z=p-c$. By the triangle inequality, $a<b+c$, so $2a<a+b+c=2p$, that is $x>0$; similarly $y,z>0$. Also $x+y+z=3p-2p=p$.

By Heron's formula, $S^2=p\cdot xyz$, so $S$ is greatest when $xyz$ is greatest subject to $x+y+z=p$. As in the previous question, the Lagrange method gives $x=y=z=\dfrac p3$.

Then $a=b=c=\dfrac{2p}{3}$, an equilateral triangle, with greatest area $S=\sqrt{p\cdot\dfrac{p^3}{27}}=\dfrac{p^2}{3\sqrt3}$.

**Answer.** Proved; the greatest area is $\dfrac{p^2}{3\sqrt3}$.
:::

## Mini test

:::quiz
::mc NB
A point $M_0$ is a stationary point of $f(x,y)$ when
A. $f(M_0)=0$.
B. $f_{xx}(M_0)=0$.
C. $f_x(M_0)=f_y(M_0)=0$.
D. $f_x(M_0)=f_y(M_0)$.
::key C
A stationary point is where both first partial derivatives are $0$.

::mc TH
For $f(x,y)=x^2-y^2$, the point $(0, 0)$ is
A. a saddle point.
B. a local minimum.
C. a local maximum.
D. not a stationary point.
::key A
$A=2$, $B=0$, $C=-2$, so $\Delta=-4<0$. The surface $z=x^2-y^2$ is the classic saddle.

::mc TH
The stationary point of $f(x,y)=x^2+y^2-4x+2y$ is
A. $(4, -2)$.
B. $(-2, 1)$.
C. $(2, 1)$.
D. $(2, -1)$.
::key D
$2x-4=0$ and $2y+2=0$ give $(2, -1)$.

::mc VD
The greatest value of $xy$ subject to $x+y=8$ with $x,y>0$ is
A. $8$.
B. $16$.
C. $32$.
D. $64$.
::key B
$x=y=4$ gives $xy=16$.

::tf NB TH TH VD
Let $f(x,y)=x^2+3y^2$. Decide whether each statement is true or false:
a) $(0, 0)$ is a stationary point of $f$.
b) At $(0, 0)$, $\Delta=AC-B^2=6$.
c) $(0, 0)$ is a local minimum of $f$.
d) $f$ has a greatest value on $\mathbb{R}^2$.
::key T F T F
a) True. b) False: $A=2$, $C=6$, $B=0$, so $\Delta=12$. c) True: $\Delta>0$, $A>0$. d) False: $f$ grows without bound away from the origin.

::sa TH
Find the least value of $f(x,y)=x^2+y^2-2x-4y+10$.
::key 5
$f=(x-1)^2+(y-2)^2+5$, least value $5$ at $(1, 2)$.

::sa VD
A gift box is a cuboid tied with ribbon, and the length, width and height of the box add up to $30$ cm. What is the greatest possible volume of the box, in cm$^3$?
::key 1000
The greatest value of $xyz$ subject to $x+y+z=30$ is at $x=y=z=10$, giving $1000$ cm$^3$.
:::
