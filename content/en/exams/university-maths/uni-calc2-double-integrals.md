---
title: Double integrals
description: The meaning of the double integral, Fubini's theorem, rectangles and general regions, reversing the order of integration, area, volume and average value.
minutes: 55
---

:::goals
- Understand the double integral as "a sum of infinitely many small pieces" and its meaning as a volume.
- Turn a double integral into an iterated integral over a rectangle, a type I region and a type II region.
- Reverse the order of integration, especially when one order cannot be computed.
- Use double integrals to find area, volume, mass and average value.
:::

The definite integral $\int_a^bf(x)\,dx$ adds up the values of $f$ along a segment and gives the area under a curve. The double integral does the same over a **plane region**: it adds up the values of $f(x,y)$ over a whole region, and gives the volume of the solid under a surface.

The secret of the whole chapter fits in one sentence: a double integral is computed as **two single integrals**, one variable at a time. The hard part is not the calculation but reading the shape of the region correctly to set the limits. So the best habit you can start building in this lesson is to always sketch the region before writing the limits.

:::note This lesson in the syllabus
Matches the first part of chapter 2 (multiple integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Definition and meaning

Divide a closed, bounded region $D$ into small pieces $\Delta D_i$ of area $\Delta S_i$, choose a point $(x_i, y_i)$ in each piece and form the sum $\sum f(x_i,y_i)\Delta S_i$.

:::definition Double integral
If the sum above tends to a finite limit as the largest diameter of the pieces tends to $0$, independent of how we divide and how we choose the points, that limit is the **double integral** of $f$ over $D$:
$$\iint_Df(x,y)\,dx\,dy=\lim\sum f(x_i,y_i)\,\Delta S_i.$$
Every function that is continuous on a closed, bounded region is integrable.
:::

When $f\geq0$, the double integral is the **volume** of the solid with base $D$ and top the surface $z=f(x,y)$. When $f=1$, it is the **area** of $D$. Double integrals have the familiar properties: linearity, additivity over regions (split $D$ into two non-overlapping parts and the integral is the sum of the two integrals), and preservation of inequalities.

## Rectangles: Fubini's theorem

:::theorem Fubini's theorem
If $f$ is continuous on the rectangle $D=[a, b]\times[c, d]$, then
$$\iint_Df\,dx\,dy=\int_a^b\left(\int_c^df(x,y)\,dy\right)dx=\int_c^d\left(\int_a^bf(x,y)\,dx\right)dy.$$
In particular, if $f(x,y)=g(x)h(y)$, the integral splits into the product $\int_a^bg(x)\,dx\cdot\int_c^dh(y)\,dy$.
:::

When computing the inner integral in $y$, treat $x$ as a constant, exactly as when taking a partial derivative.

:::example An integral over a rectangle
Compute $\displaystyle\iint_D(x+2y)\,dx\,dy$ with $D=[0, 1]\times[0, 2]$.

**Solution.**
$$\int_0^1\left(\int_0^2(x+2y)\,dy\right)dx=\int_0^1\Big[xy+y^2\Big]_{y=0}^{y=2}dx=\int_0^1(2x+4)\,dx=1+4=5.$$
In the other order, $\int_0^2\left(\int_0^1(x+2y)\,dx\right)dy=\int_0^2\left(\frac12+2y\right)dy=1+4=5$, the same result, as Fubini's theorem guarantees.
:::

## Type I and type II regions

Most regions in exams are of one of two types:

- **Type I** (cut by vertical lines): $D=\{a\leq x\leq b,\ \varphi_1(x)\leq y\leq\varphi_2(x)\}$, and then $\displaystyle\iint_Df=\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,dy$.
- **Type II** (cut by horizontal lines): $D=\{c\leq y\leq d,\ \psi_1(y)\leq x\leq\psi_2(y)\}$, and then $\displaystyle\iint_Df=\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,dx$.

How to set type I limits: project $D$ onto the $x$-axis to get $[a, b]$; for each $x$, draw a vertical line going upwards; it **enters** the region at $y=\varphi_1(x)$ and **leaves** at $y=\varphi_2(x)$. The outer limits are always constants; the inner limits may depend on the outer variable.

:::example A region between two curves
Compute $\displaystyle\iint_Dxy\,dx\,dy$ where $D$ is bounded by $y=x$ and $y=x^2$.

**Solution.** The curves meet at $x=0$ and $x=1$; on $[0, 1]$ we have $x^2\leq x$. As a type I region:
$$\int_0^1dx\int_{x^2}^{x}xy\,dy=\int_0^1x\cdot\frac{x^2-x^4}2\,dx=\frac12\left(\frac14-\frac16\right)=\frac1{24}.$$
:::

:::graph The region $D$ between the line $y=x$ and the parabola $y=x^2$; each vertical line enters at $y=x^2$ and leaves at $y=x$
alt: The line y = x and the parabola y = x squared meet at the origin and at (1, 1); the part between them is shaded
x: -0.2..1.3
y: -0.2..1.3
plot: x ; -0.1..1.2
plot: x^2 ; -0.1..1.1
fill: x ; x^2 ; 0..1
vline: 0.6 ; dashed
point: (1, 1) "(1, 1)"
:::

:::example A region best cut horizontally
Compute $\displaystyle\iint_Dy\,dx\,dy$ where $D$ is bounded by the parabola $x=y^2$ and the line $y=x-2$.

**Solution.** The $y$-coordinates of the intersection points satisfy $y^2=y+2$, so $y=-1$ or $y=2$. Cutting vertically, the lower boundary changes formula at $x=1$ and we would need two integrals. Cutting horizontally is neater: for $-1\leq y\leq2$, $x$ runs from $y^2$ to $y+2$. So
$$\int_{-1}^2dy\int_{y^2}^{y+2}y\,dx=\int_{-1}^2\left(y^2+2y-y^3\right)dy=\left[\frac{y^3}3+y^2-\frac{y^4}4\right]_{-1}^{2}=\frac83-\frac5{12}=\frac94.$$
Choosing the right type of region saves half the work.
:::

## Reversing the order of integration

Some iterated integrals cannot be computed in the given order, because the inner antiderivative is not an elementary function. Then sketch the region from the limits and describe it the other way.

:::example Reversing the order to make it computable
Compute $\displaystyle\int_0^1dx\int_x^1e^{y^2}\,dy$.

**Solution.** The antiderivative of $e^{y^2}$ is not elementary, so we must reverse the order. From the limits, the region is $0\leq x\leq1$, $x\leq y\leq1$: the triangle with vertices $(0, 0)$, $(0, 1)$, $(1, 1)$. As a type II region: $0\leq y\leq1$, $0\leq x\leq y$. So
$$\int_0^1dy\int_0^ye^{y^2}\,dx=\int_0^1ye^{y^2}\,dy=\left[\frac{e^{y^2}}2\right]_0^1=\frac{e-1}2.$$
The factor $y$ appearing "just in time" is the reward for reversing the order.
:::

:::example The volume of a tetrahedron
Find the volume of the solid bounded by the coordinate planes and the plane $2x+3y+z=6$.

**Solution.** The top is $z=6-2x-3y$ and the base is the triangle $x\geq0$, $y\geq0$, $2x+3y\leq6$. So
$$V=\int_0^3dx\int_0^{(6-2x)/3}(6-2x-3y)\,dy=6.$$
Check with geometry: a right-corner tetrahedron with edges $3$, $2$, $6$ has $V=\frac16\cdot3\cdot2\cdot6=6$, correct.
:::

## Common exam question types

A double-integral question is almost always on a Calculus 2 paper. Markers usually give separate marks for sketching the region and setting the limits, so do not skip the sketch, even a rough one.

| Type | How to spot it | Method |
|---|---|---|
| Rectangle | constant limits | Fubini; split into a product if $f=g(x)h(y)$ |
| Region between two curves | "bounded by the curves..." | find the intersections, choose type I or II |
| Reversing the order | an iterated integral is given, or $e^{y^2}$, $\sin y^2$, $\frac{\sin y}y$ | sketch the region from the limits, describe it again |
| Absolute value, $\max$, $\min$ | $\lvert y-x^2\rvert$, $\max\{x,y\}$ | split the region along the curve where the sign changes |
| Area, volume | "find the area of the region", "volume of the solid" | $\iint_D1$, $\iint_D(f_{\text{top}}-f_{\text{bottom}})$ |
| Circular region | $x^2+y^2$ in the integrand or the boundary | switch to polar coordinates (next lesson) |

:::example An integrand with an absolute value (exam)
Compute $\displaystyle\iint_D\lvert y-x^2\rvert\,dx\,dy$ with $D=[-1, 1]\times[0, 2]$.

**Solution.** The parabola $y=x^2$ splits $D$ into a lower part ($y\leq x^2$, where the integrand is $x^2-y$) and an upper part ($y\geq x^2$, where it is $y-x^2$). For each $x\in[-1, 1]$:
$$\int_0^{x^2}\left(x^2-y\right)dy+\int_{x^2}^2\left(y-x^2\right)dy=\frac{x^4}2+\frac{\left(2-x^2\right)^2}2.$$
So
$$I=\int_{-1}^1\left(\frac{x^4}2+\frac{(2-x^2)^2}2\right)dx=\frac15+\frac{43}{15}=\frac{46}{15}.$$
:::

:::example Reverse the order, then compute (exam)
Compute $\displaystyle\int_0^1dx\int_x^1\sin\left(y^2\right)dy$.

**Solution.** The region is the triangle $0\leq x\leq y\leq1$. Reversing the order:
$$\int_0^1dy\int_0^y\sin\left(y^2\right)dx=\int_0^1y\sin\left(y^2\right)dy=\left[-\frac{\cos\left(y^2\right)}2\right]_0^1=\frac{1-\cos1}2\approx0.23.$$
:::

## Key terms

:::terms
- tích phân kép | double integral
- tích phân lặp | iterated integral
- miền lấy tích phân | region of integration
- định lí Fubini | Fubini's theorem
- đổi thứ tự lấy tích phân | reversing the order of integration
- miền dạng I, dạng II | type I, type II region
- khối trụ cong | solid under a surface
- giá trị trung bình | average value
- khối lượng, mật độ | mass, density
:::

## Summary

- $\iint_Df\,dx\,dy$ is the volume under $z=f$ when $f\geq0$, and the area of $D$ when $f=1$.
- Fubini: over a rectangle, the double integral equals the iterated integral in either order.
- Type I: $\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$; type II: $\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f\,dx$. The outer limits are always constants.
- Reversing the order: sketch the region from the old limits, then describe it the other way.
- The average value of $f$ over $D$ is $\frac1{S(D)}\iint_Df$.

## Practice

For each exercise whose region is not a rectangle, sketch it first, mark where the boundary curves meet, and only then write the limits.

:::exercise
Compute $\displaystyle\iint_Dxe^{xy}\,dx\,dy$ with $D=[0, 1]\times[0, 1]$.

::hint
**What you need:** choose the order that makes the inner antiderivative easy.

**Steps:**
1. Integrate in $y$ first: $\int_0^1xe^{xy}dy=e^x-1$.
2. Integrate in $x$.

::solution
$$\int_0^1\left(\int_0^1xe^{xy}dy\right)dx=\int_0^1\left(e^x-1\right)dx=e-2.$$
Integrating in $x$ first would need integration by parts, which takes much longer.

**Answer.** $e-2$.
:::

:::exercise
Compute $\displaystyle\iint_D(x+y)\,dx\,dy$ where $D$ is the triangle with vertices $O(0, 0)$, $A(1, 0)$, $B(1, 1)$.

::hint
**What you need:** a type I region: $0\leq x\leq1$, $0\leq y\leq x$.

**Steps:**
1. Write the iterated integral.
2. Compute from the inside out.

::solution
$$\int_0^1dx\int_0^x(x+y)\,dy=\int_0^1\left(x^2+\frac{x^2}2\right)dx=\frac32\cdot\frac13=\frac12.$$

**Answer.** $\frac12$.
:::

:::exercise
Compute $\displaystyle\iint_D\left(x^2+y\right)dx\,dy$ where $D$ is bounded by $y=x$ and $y=x^2$.

::hint
**What you need:** the same region as in the example in this lesson.

**Steps:**
1. $0\leq x\leq1$, $x^2\leq y\leq x$.
2. The inner integral is $x^2(x-x^2)+\frac{x^2-x^4}2$.

::solution
$$\int_0^1\left(x^3-x^4+\frac{x^2}2-\frac{x^4}2\right)dx=\frac14-\frac15+\frac16-\frac1{10}=\frac7{60}.$$

**Answer.** $\frac7{60}$.
:::

:::exercise
Reverse the order of integration: a) $\displaystyle\int_0^1dx\int_x^1f(x,y)\,dy$; b) $\displaystyle\int_0^4dx\int_{\sqrt x}^2f(x,y)\,dy$.

::hint
**What you need:** sketch the region from the limits, then describe it with $y$ first.

**Steps:**
1. a) The triangle $0\leq x\leq y\leq1$.
2. b) The region between $y=\sqrt x$, $y=2$ and the $y$-axis, that is, $0\leq x\leq y^2$.

::solution
a) $\displaystyle\int_0^1dy\int_0^yf(x,y)\,dx$. b) $\displaystyle\int_0^2dy\int_0^{y^2}f(x,y)\,dx$.

**Answer.** As above.
:::

:::exercise
Find the area of the region bounded by the two parabolas $y=x^2$ and $y=2-x^2$.

::hint
**What you need:** $S=\iint_D1\,dx\,dy$.

**Steps:**
1. Intersections: $x^2=2-x^2$, so $x=\pm1$.
2. $S=\int_{-1}^1\left(2-x^2-x^2\right)dx$.

::solution
$$S=\int_{-1}^1\left(2-2x^2\right)dx=4-\frac43=\frac83.$$

**Answer.** $\frac83$.
:::

:::exercise
Find the average value of $f(x,y)=xy$ over the rectangle $D=[0, 2]\times[0, 1]$.

::hint
**What you need:** the average value is $\frac1{S(D)}\iint_Df$.

**Steps:**
1. Split into a product: $\int_0^2x\,dx\cdot\int_0^1y\,dy$.
2. Divide by the area $2$.

::solution
$\iint_Dxy=2\cdot\frac12=1$ and the area of $D$ is $2$, so the average value is $\frac12$.

**Answer.** $\frac12$.
:::

:::exercise
Compute $\displaystyle\iint_Dy\,dx\,dy$ where $D$ is the upper half of the unit disc, using Cartesian coordinates.

::hint
**What you need:** a type II region: $0\leq y\leq1$, $-\sqrt{1-y^2}\leq x\leq\sqrt{1-y^2}$.

**Steps:**
1. Integrating in $x$ gives $2y\sqrt{1-y^2}$.
2. Substitute $t=1-y^2$.

::solution
$$\int_0^12y\sqrt{1-y^2}\,dy=\left[-\frac23\left(1-y^2\right)^{3/2}\right]_0^1=\frac23.$$
In the next lesson, polar coordinates will give this much faster.

**Answer.** $\frac23$.
:::

:::exercise
Without computing, compare $I_1=\displaystyle\iint_D(x+y)^2\,dx\,dy$ and $I_2=\displaystyle\iint_D(x+y)^3\,dx\,dy$, where $D$ is the triangle with vertices $(1, 0)$, $(2, 0)$, $(1, 1)$.

::hint
**What you need:** if $f\leq g$ on $D$, then $\iint_Df\leq\iint_Dg$.

**Steps:**
1. On $D$ we have $x+y\geq1$.
2. For $t\geq1$, $t^2\leq t^3$.

::solution
Every point of $D$ lies on or above the line $x+y=1$, so $x+y\geq1$ and hence $(x+y)^2\leq(x+y)^3$. So $I_1\leq I_2$, and in fact $I_1<I_2$ because the inequality is strict inside the region.

**Answer.** $I_1<I_2$.
:::

:::exercise Applied
A rectangular metal plate occupies the region $[0, 2]\times[0, 1]$ (in metres) and has density $\rho(x,y)=1+xy$ (kg/m²). Find the mass of the plate and the $x$-coordinate of its centre of mass $\bar x=\frac1m\iint_Dx\rho\,dx\,dy$.

::hint
**What you need:** the mass is $m=\iint_D\rho\,dx\,dy$.

**Steps:**
1. $m=\iint_D1+\iint_Dxy$.
2. $\iint_Dx(1+xy)=\iint_Dx+\iint_Dx^2y$.

::solution
$m=2+1=3$ kg. Next, $\iint_Dx\rho=2+\frac83\cdot\frac12=\frac{10}3$, so $\bar x=\frac{10}9\approx1.11$ m.

The centre of mass is to the right of the geometric centre ($x=1$), because the right-hand part is heavier.

**Answer.** $m=3$ kg; $\bar x=\frac{10}9$ m.
:::

:::exercise Challenge
Prove that $\displaystyle\int_0^1\int_0^1\frac{dx\,dy}{1-xy}=\sum_{n=1}^{\infty}\frac1{n^2}$, then use the famous result $\sum\frac1{n^2}=\frac{\pi^2}6$ to state the value of the integral.

::hint
**What you need:** the expansion $\frac1{1-t}=\sum_{n\geq0}t^n$ for $0\leq t<1$.

**Steps:**
1. $\frac1{1-xy}=\sum_{n\geq0}x^ny^n$.
2. Integrate term by term: $\iint x^ny^n=\frac1{(n+1)^2}$.

::solution
$$\int_0^1\int_0^1\sum_{n\geq0}x^ny^n\,dx\,dy=\sum_{n\geq0}\frac1{n+1}\cdot\frac1{n+1}=\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6.$$
Swapping the sum and the integral is valid because every term is non-negative. This is one of the most beautiful routes to Euler's Basel problem.

**Answer.** $\frac{\pi^2}6$.
:::

## Mini quiz

:::quiz
::mc NB
For a plane region $D$, $\displaystyle\iint_D1\,dx\,dy$ equals
A. the perimeter of $D$.
B. the area of $D$.
C. $1$.
D. the volume of a solid with base $D$.
::key B
The small areas add up to the area of the whole region.

::mc TH
$\displaystyle\int_0^1\int_0^2xy\,dy\,dx$ equals
A. $1$.
B. $2$.
C. $\frac12$.
D. $4$.
::key A
$\int_0^1x\,dx\cdot\int_0^2y\,dy=\frac12\cdot2=1$.

::mc TH
Reversing the order of $\displaystyle\int_0^1dx\int_{x^2}^{x}f\,dy$ gives
A. $\displaystyle\int_0^1dy\int_{y^2}^{y}f\,dx$.
B. $\displaystyle\int_0^1dy\int_{\sqrt y}^{y}f\,dx$.
C. $\displaystyle\int_0^1dy\int_0^{y}f\,dx$.
D. $\displaystyle\int_0^1dy\int_y^{\sqrt y}f\,dx$.
::key D
The region lies between $y=x^2$ and $y=x$; for each $y$, $x$ runs from the line $x=y$ to the curve $x=\sqrt y$.

::mc VD
With $D=[-1, 1]\times[-1, 1]$, $\displaystyle\iint_D\left(x^3+2\right)dx\,dy$ equals
A. $0$.
B. $4$.
C. $10$.
D. $8$.
::key D
$x^3$ is odd on a symmetric region, so its integral is $0$; what remains is $2\cdot4=8$.

::tf NB TH TH VD
Let $D$ be the region bounded by $y=x$, $y=0$ and $x=2$. Decide whether each statement is true or false:
a) $D$ is a triangle of area $2$.
b) $\displaystyle\iint_Df=\int_0^2dx\int_0^xf\,dy$.
c) $\displaystyle\iint_Df=\int_0^2dy\int_0^yf\,dx$.
d) $\displaystyle\iint_Dy\,dx\,dy=2$.
::key T T F F
a) True: a right triangle with legs $2$ and $2$. b) True. c) False: for each $y$, $x$ runs from $y$ to $2$. d) False: $\int_0^2\frac{x^2}2dx=\frac43$.

::sa TH
Compute $\displaystyle\iint_D2x\,dx\,dy$ with $D=[0, 1]\times[0, 3]$.
::key 3
$\int_0^12x\,dx\cdot3=1\cdot3=3$.

::sa VD
Compute $\displaystyle\int_0^1dx\int_x^1e^{y^2}dy$ (to two decimal places).
::key 0.86
Reversing the order gives $\frac{e-1}2\approx0.859$.
:::
