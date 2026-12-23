---
title: The equation of a sphere
description: Write the equation of a sphere, find its centre and radius from the expanded form, decide how points and planes meet a sphere, and find tangent planes.
minutes: 22
---

:::goals
- Write the equation $(x-a)^2+(y-b)^2+(z-c)^2=R^2$ of a sphere with a given centre and radius.
- Recognise when $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is a sphere and find its centre and radius.
- Write the equation of a sphere with a given diameter, through given points, or tangent to a plane.
- Decide where a point or a plane lies relative to a sphere; write the equation of a tangent plane.
:::

Imagine sitting in a hall with a Wi-Fi router at $I(2, 3, 1)$, with coordinates in metres. Suppose the signal is strong enough within $10$ m of the router. Is your phone at $M(8, 10, 3)$ within range? What about the speaker hanging from the ceiling at $N(2, 3, 12)$?

To picture the boundary of the coverage region, imagine all the points exactly $10$ m from $I$. Together they form a **sphere**. Once you have its equation, you can use the coordinates of each device to check its position. You will use the same idea to study radar coverage at the end of the lesson.

## The equation of a sphere

### Exploring: distances from the router

Which device do you think is closer to the router? Check your prediction by finding the distance from the router to each device.
$$IM=\sqrt{6^2+7^2+2^2}=\sqrt{89}\approx9.43<10,\qquad IN=\sqrt{0^2+0^2+11^2}=11>10.$$
The phone is closer than the limit of the signal, so it gets the signal. The speaker is further away, so it is outside the coverage area. Now ask: when does a point $P(x, y, z)$ lie **exactly** on the edge of the coverage area? That happens when $IP=10$, that is
$$(x-2)^2+(y-3)^2+(z-1)^2=100.$$

:::diagram The sphere with centre $I$ and radius $R$
alt: A circle with centre I, and the segment IM as the radius R joining the centre to a point M on the sphere
point I 0,0 below
point M 1.8,1.2 above-right
circle I 2.16
segment I M
label 0.7,0.9 "R"
:::

:::definition Sphere
The sphere with centre $I$ and radius $R>0$ is the set of points $M$ in space with $IM=R$. A point $M$ is **inside** the sphere if $IM<R$ and **outside** the sphere if $IM>R$.
:::

:::theorem Equation of a sphere
- The sphere with centre $I(a, b, c)$ and radius $R$ has equation
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$
- The equation $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is the equation of a sphere if and only if $a^2+b^2+c^2-d>0$. The sphere then has centre $I(a, b, c)$ and radius $R=\sqrt{a^2+b^2+c^2-d}$.
:::

**Why is it true?** A point $M(x, y, z)$ lies on the sphere exactly when $IM^2=R^2$, and $IM^2=(x-a)^2+(y-b)^2+(z-c)^2$. That gives the first form. For the second form, we complete the squares, and the equation becomes $(x-a)^2+(y-b)^2+(z-c)^2=a^2+b^2+c^2-d$. The right-hand side plays the part of $R^2$, so it must be positive for a sphere to exist.

:::example Given the centre and radius; given a diameter
a) Write the equation of the sphere with centre $I(1, -2, 3)$ and radius $4$, and check that $A(1, 2, 3)$ lies on it.

b) Write the equation of the sphere with diameter $AB$, where $A(1, 3, -1)$, $B(3, -1, 5)$.

**Solution.** a) Substitute the centre and the radius into the formula. Note that $y-(-2)=y+2$:

$$(x-1)^2+(y+2)^2+(z-3)^2=16.$$

Substituting $A$: $0^2+4^2+0^2=16$, so $A$ lies on the sphere.

b) The centre is the midpoint $I$ of $AB$ and the radius is half of $AB$:

$$I(2, 1, 2),\qquad AB=\sqrt{2^2+(-4)^2+6^2}=\sqrt{56},\qquad R=\frac{\sqrt{56}}{2}=\sqrt{14}.$$

So a) $(x-1)^2+(y+2)^2+(z-3)^2=16$; b) $(x-2)^2+(y-1)^2+(z-2)^2=14$.
:::

An expanded equation looks different, but we can still read off the centre. Divide the coefficients of $x$, $y$, $z$ by $-2$ to get $a$, $b$, $c$. Why $-2$? In the expanded form, each of those coefficients is $-2$ times $a$, $b$ or $c$.

:::example From the expanded form
Is each equation the equation of a sphere? If so, find its centre and radius.

a) $x^2+y^2+z^2-4x+2y-6z-2=0$. b) $x^2+y^2+z^2-2x+4y+6=0$.

**Solution.** a) Divide the coefficients $-4$, $2$, $-6$ by $-2$: $a=2$, $b=-1$, $c=3$; and $d=-2$. Check the condition:

$$a^2+b^2+c^2-d=4+1+9+2=16>0,\qquad R=4.$$

b) $a=1$, $b=-2$, $c=0$, $d=6$:

$$a^2+b^2+c^2-d=1+4+0-6=-1<0.$$

So a) is a sphere with centre $I(2, -1, 3)$ and radius $4$; b) is not the equation of a sphere (no point satisfies it).
:::

What if we are given four points on a sphere? We substitute each point into the expanded form. Each point gives one linear equation, so four points give four equations in the four unknowns $a$, $b$, $c$, $d$. That is a system we can solve.

:::example The sphere through four points
Write the equation of the sphere through $O(0, 0, 0)$, $A(2, 0, 0)$, $B(0, 4, 0)$, $C(0, 0, 6)$.

**Solution.** Let the sphere be $x^2+y^2+z^2-2ax-2by-2cz+d=0$. Substitute the four points in turn:

$$\begin{aligned} O&: d=0;\\ A&: 4-4a+d=0\Rightarrow a=1;\\ B&: 16-8b+d=0\Rightarrow b=2;\\ C&: 36-12c+d=0\Rightarrow c=3. \end{aligned}$$

Then $R^2=1+4+9-0=14$. So the sphere is $x^2+y^2+z^2-2x-4y-6z=0$, with centre $I(1, 2, 3)$ and radius $\sqrt{14}$.
:::

## Planes and spheres

A plane and a sphere can meet in a few different ways. To tell which, we compare the distance $h$ from the centre $I$ to the plane with the radius $R$. You have done something similar in plane geometry, comparing the distance from the centre to a line with the radius of a circle.

:::theorem A plane and a sphere
Let $(S)$ be a sphere with centre $I$ and radius $R$, let $(P)$ be a plane, and let $h=d(I, (P))$.
- $h>R$: $(P)$ and $(S)$ have no common point.
- $h=R$: $(P)$ **touches** $(S)$ at one point $H$ (the projection of $I$ on $(P)$); $(P)$ is a **tangent plane**.
- $h<R$: $(P)$ cuts $(S)$ in a circle with centre $H$ and radius $r=\sqrt{R^2-h^2}$.

The tangent plane to $(S)$ at a point $M\in(S)$ is the plane through $M$ perpendicular to $IM$, that is, with normal vector $\overrightarrow{IM}$.
:::

:::example Three planes and a sphere
Let $(S): (x-1)^2+(y+1)^2+(z-2)^2=9$. Decide how $(S)$ meets $(P): 2x-y+2z+2=0$, $(Q): x+2y+2z-6=0$, $(R): 2x+2y-z+15=0$. If a plane touches the sphere, find the point of contact; if it cuts the sphere, find the radius of the circle of intersection.

**Solution.** The centre is $I(1, -1, 2)$ and $R=3$. All three normal vectors have length $3$, so:

$$d(I, (P))=\frac{|2+1+4+2|}{3}=3,\qquad d(I, (Q))=\frac{|1-2+4-6|}{3}=1,\qquad d(I, (R))=\frac{|2-2-2+15|}{3}=\frac{13}{3}.$$

$(P)$ touches $(S)$. The point of contact $H$ is the projection of $I$: the line $x=1+2t$, $y=-1-t$, $z=2+2t$ meets $(P)$ when $9+9t=0$, that is $t=-1$, so $H(-1, 0, 0)$.

$(Q)$ cuts $(S)$ in a circle of radius $r=\sqrt{9-1}=2\sqrt2$. Since $\dfrac{13}{3}>3$, $(R)$ does not meet $(S)$.

So $(P)$ touches $(S)$ at $H(-1, 0, 0)$, $(Q)$ cuts $(S)$ in a circle of radius $2\sqrt2$, and $(R)$ has no common point with $(S)$.
:::

:::example The tangent plane at a point
Let $(S): (x-1)^2+(y-2)^2+(z+1)^2=9$ and $M(3, 3, 1)$. Prove that $M\in(S)$ and write the equation of the tangent plane to $(S)$ at $M$.

**Solution.** Substituting $M$: $2^2+1^2+2^2=9$, so $M\in(S)$. The tangent plane has normal vector $\overrightarrow{IM}=(2, 1, 2)$:

$$2(x-3)+(y-3)+2(z-1)=0\iff 2x+y+2z-11=0.$$

So the tangent plane is $2x+y+2z-11=0$.

**Check.** $d(I, (P))=\dfrac{|2+2-2-11|}{3}=3=R$.
:::

The last example is a real problem with several steps, so we go one stage at a time: understand, plan, solve, look back. The picture below is a vertical cross-section of the radar zone, which helps us see what is going on.

:::graph A vertical cross-section of the radar zone (unit: $10$ km)
alt: A circle of radius 5 centred at the origin, a horizontal line at height 3 cutting the circle, a segment from the centre up to height 3 and a horizontal segment of length 4
x: -6..6
y: -6..6
plot: sqrt(25 - x^2)
plot: -sqrt(25 - x^2)
hline: 3 ; dashed
segment: (0, 0) (0, 3)
segment: (0, 3) (4, 3)
point: (0, 0) "O" below
point: (4, 3) "M" above-right
label: (2, 3.5) "r"
:::

:::example The radar zone
A radar station at $O(0, 0, 0)$ detects aircraft within $50$ km. An aeroplane flies in a straight line at a height of $30$ km along the line $x=-60+t$, $y=20$, $z=30$ (unit: km). How many kilometres does the aeroplane fly inside the zone the radar can detect (to 1 decimal place)?

**Solution.**

*Understand.* The detection zone is the solid sphere $x^2+y^2+z^2\le2500$. We need the length of the part of the flight path inside it.

*Plan.* The flight path lies in the plane $z=30$. This plane is at distance $h=30<50$ from $O$, so it cuts the sphere in a circle of radius $r=\sqrt{50^2-30^2}=40$ with centre $(0, 0, 30)$.

*Solve.* At height $30$, the aeroplane is inside the radar zone when $x^2+y^2\le1600$. With $y=20$:

$$x^2\le1600-400=1200\iff -20\sqrt3\le x\le20\sqrt3.$$

This stretch has length $40\sqrt3\approx69.3$ km (each unit of $t$ is $1$ km along the $x$-axis).

So the aeroplane flies about $69.3$ km inside the radar zone.

*Look back.* We turned a problem in space into a circle in the plane $z=30$, thanks to the formula $r=\sqrt{R^2-h^2}$.
:::

:::warning Common mistakes
- **The wrong sign for the centre.** This one is easy to slip on. Wrong: $(x+1)^2+(y-2)^2+z^2=9$ has centre $(1, -2, 0)$. Why it is wrong: $x+1=x-(-1)$. Right: the centre is $I(-1, 2, 0)$.
- **Confusing $R$ with $R^2$.** **Incorrect** the sphere with centre $I(1, -2, 3)$ and radius $4$ is $(x-1)^2+(y+2)^2+(z-3)^2=4$. **Why?** The right-hand side is the square of the radius, not the radius itself. **Correction** The right-hand side is $R^2=16$.
- **Reading off the centre when the coefficient of $x^2$ is not $1$.** For $2x^2+2y^2+2z^2-4x+8y-2=0$, wrong: $a=2$, $b=-4$. Why it is wrong: the formula only works when the coefficients of $x^2$, $y^2$, $z^2$ are $1$. Right: divide by $2$ to get $x^2+y^2+z^2-2x+4y-1=0$, so $a=1$, $b=-2$, $c=0$ and $R=\sqrt{1+4+0+1}=\sqrt6$.
- **Forgetting to check $a^2+b^2+c^2-d>0$.** **Incorrect** $x^2+y^2+z^2-2x+4y+6=0$ has $R=\sqrt{-1}$, "undefined but still a sphere". **Why?** a radius must be a positive real number. **Correction** The condition fails, so the equation describes no sphere at all.
:::

## Key terms

:::terms
- sphere | mặt cầu
- centre | tâm
- radius | bán kính
- diameter | đường kính
- solid sphere (ball) | khối cầu
- tangent plane | mặt phẳng tiếp diện
- point of contact | tiếp điểm
- circle of intersection | đường tròn giao tuyến
:::

## Summary

- Centre $I(a, b, c)$, radius $R$: $(x-a)^2+(y-b)^2+(z-c)^2=R^2$.
- $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is a sphere $\iff a^2+b^2+c^2-d>0$; then $R=\sqrt{a^2+b^2+c^2-d}$.
- Diameter $AB$: the centre is the midpoint of $AB$ and $R=\dfrac{AB}{2}$.
- A point $M$: $IM<R$ is inside, $IM=R$ is on, $IM>R$ is outside the sphere.
- A plane: $h=d(I, (P))$; $h>R$ means no common point, $h=R$ means tangent, $h<R$ means a circle of radius $\sqrt{R^2-h^2}$.
- The tangent plane at $M$: through $M$ with normal vector $\overrightarrow{IM}$.

In our model, the phone is within range and the speaker is outside it. To locate a point relative to a sphere, compare its distance from the centre with the radius. If the two lengths are equal, the point lies on the sphere.

## Practice

**A question to start with.** Substitute the coordinates of the centre into each squared term on the left. What do those squares add up to?

:::exercise
Write the equation of the sphere with centre $I(-1, 2, 0)$ and radius $3$. Is the point $A(1, 3, 2)$ inside, on or outside the sphere?

::hint
**What you need:** $(x-a)^2+(y-b)^2+(z-c)^2=R^2$; compare $IA$ with $R$.

**Steps:**
1. Substitute $a=-1$, $b=2$, $c=0$, $R=3$.
2. Compute $IA^2$.

::solution
The equation of the sphere with centre $I(a, b, c)$ and radius $R$ is
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$

With centre $I(-1, 2, 0)$ and $R=3$, we have
$$(x+1)^2+(y-2)^2+z^2=9.$$

To decide where the point $A(1, 3, 2)$ lies relative to the sphere, we compare $IA$ with $R$. We have $\overrightarrow{IA}=(2, 1, 2)$, so
$$IA^2=2^2+1^2+2^2=9=R^2.$$

It follows that $IA=R$ (since $IA>0$ and $R>0$). Hence $A$ lies on the sphere.

So the sphere has equation $(x+1)^2+(y-2)^2+z^2=9$ and the point $A$ lies on the sphere.

**Answer.** $(x+1)^2+(y-2)^2+z^2=9$; $A$ lies on the sphere.
:::

:::exercise
Find the centre and radius of the sphere $x^2+y^2+z^2+4x-6y+2z-11=0$.

::hint
**What you need:** $a$, $b$, $c$ are the coefficients of $x$, $y$, $z$ divided by $-2$; $R=\sqrt{a^2+b^2+c^2-d}$.

**Steps:**
1. Read off $a$, $b$, $c$, $d$.
2. Compute $R$.

::solution
The equation $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is the equation of the sphere with centre $I(a, b, c)$ and radius $R=\sqrt{a^2+b^2+c^2-d}$, provided that $a^2+b^2+c^2-d>0$.

Comparing with the given equation, we have
$$-2a=4,\quad -2b=-6,\quad -2c=2,\quad d=-11,$$
so $a=-2$, $b=3$, $c=-1$, $d=-11$.

We have $a^2+b^2+c^2-d=4+9+1+11=25>0$, so this is the equation of a sphere and $R^2=25$, that is $R=5$.

So the sphere has centre $I(-2, 3, -1)$ and radius $R=5$.

**Answer.** $I(-2, 3, -1)$, $R=5$.
:::

:::exercise
Which of these are equations of spheres? Find the centre and radius of each sphere.

a) $x^2+y^2+z^2-2x+4z+1=0$. b) $x^2+y^2+z^2+2y+5=0$. c) $2x^2+2y^2+2z^2-4x+8y-2=0$.

::hint
**What you need:** the condition $a^2+b^2+c^2-d>0$, with the coefficients of $x^2$, $y^2$, $z^2$ equal to $1$.

**Steps:**
1. In part c), divide both sides by $2$ first.
2. Check the condition for each equation.

::solution
The equation $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is the equation of a sphere if and only if $a^2+b^2+c^2-d>0$; in that case the centre is $I(a, b, c)$ and the radius is $R=\sqrt{a^2+b^2+c^2-d}$. We examine each equation in turn.

a) Comparing coefficients, we get $-2a=-2$, $-2b=0$, $-2c=4$, $d=1$, so $a=1$, $b=0$, $c=-2$, $d=1$. We have
$$a^2+b^2+c^2-d=1+0+4-1=4>0.$$
Hence this is the equation of a sphere with centre $I(1, 0, -2)$ and radius $R=\sqrt4=2$.

b) Comparing coefficients, we get $-2a=0$, $-2b=2$, $-2c=0$, $d=5$, so $a=0$, $b=-1$, $c=0$, $d=5$. We have
$$a^2+b^2+c^2-d=0+1+0-5=-4<0.$$
Hence this is not the equation of a sphere.

c) Dividing both sides of the equation by $2$, we get $x^2+y^2+z^2-2x+4y-1=0$. Then $-2a=-2$, $-2b=4$, $-2c=0$, $d=-1$, so $a=1$, $b=-2$, $c=0$, $d=-1$. We have
$$a^2+b^2+c^2-d=1+4+0+1=6>0.$$
Hence this is the equation of a sphere with centre $I(1, -2, 0)$ and radius $R=\sqrt6$.

So the equations in a) and c) are equations of spheres; the equation in b) is not.

**Answer.** a) and c) are spheres; b) is not.
:::

:::exercise
Write the equation of the sphere with diameter $AB$, where $A(2, -1, 3)$ and $B(0, 3, -1)$.

::hint
**What you need:** the centre is the midpoint of $AB$ and $R=\dfrac{AB}{2}$.

**Steps:**
1. Find the midpoint $I$.
2. Find $AB$, then $R$.

::solution
Since $AB$ is a diameter, the centre $I$ of the sphere is the midpoint of $AB$ and the radius is $R=\dfrac{AB}{2}$.

The coordinates of the midpoint of $AB$ are
$$I\left(\frac{2+0}{2}, \frac{-1+3}{2}, \frac{3+(-1)}{2}\right)=I(1, 1, 1).$$

We have $\overrightarrow{AB}=(-2, 4, -4)$, so
$$AB=\sqrt{(-2)^2+4^2+(-4)^2}=\sqrt{4+16+16}=6.$$
It follows that $R=\dfrac62=3$.

So the sphere has equation $(x-1)^2+(y-1)^2+(z-1)^2=9$.

**Answer.** $(x-1)^2+(y-1)^2+(z-1)^2=9$.
:::

:::exercise
(Revisiting [The equation of a plane](lesson:plane-equation).) Write the equation of the sphere with centre $I(1, 2, -1)$ that touches the plane $(P): 2x-2y+z+9=0$.

::hint
**What you need:** the sphere touches $(P)$ when $R=d(I, (P))$.

**Steps:**
1. Find $d(I, (P))$ with the distance formula.
2. Write the equation with this $R$.

::solution
The sphere with centre $I$ touches the plane $(P)$ if and only if its radius equals the distance from $I$ to $(P)$, that is $R=d(I, (P))$.

Applying the formula for the distance from the point $I(1, 2, -1)$ to the plane $(P): 2x-2y+z+9=0$, we have
$$R=d(I, (P))=\frac{|2\cdot1-2\cdot2+1\cdot(-1)+9|}{\sqrt{2^2+(-2)^2+1^2}}=\frac{|2-4-1+9|}{\sqrt{9}}=\frac63=2.$$

The sphere with centre $I(1, 2, -1)$ and radius $R=2$ has equation
$$(x-1)^2+(y-2)^2+(z+1)^2=4.$$

So the required sphere has equation $(x-1)^2+(y-2)^2+(z+1)^2=4$.

**Answer.** $(x-1)^2+(y-2)^2+(z+1)^2=4$.
:::

:::exercise
Let $(S): (x-2)^2+(y+1)^2+z^2=9$. Is each claim true or false?

a) $(S)$ has centre $I(2, -1, 0)$.

b) $(S)$ has radius $9$.

c) The point $M(4, 1, 1)$ lies on $(S)$.

d) The plane $z=4$ cuts $(S)$ in a circle.

::hint
**What you need:** read off the centre and radius; compare the distance from the centre to the plane with $R$.

**Steps:**
1. Read off $I$ and $R$.
2. Substitute $M$ into the left-hand side.
3. Find the distance from $I$ to the plane $z=4$.

::solution
The equation $(S): (x-2)^2+(y+1)^2+z^2=9$ can be rewritten as $(x-2)^2+(y-(-1))^2+(z-0)^2=3^2$.

a) **True.** Comparing with $(x-a)^2+(y-b)^2+(z-c)^2=R^2$, we have $x-2$, $y+1=y-(-1)$, $z=z-0$, so $a=2$, $b=-1$, $c=0$. Hence $(S)$ has centre $I(2, -1, 0)$.

b) **False.** We have $R^2=9$, so $R=3$, not $9$.

c) **True.** Substituting the coordinates of $M(4, 1, 1)$ into the left-hand side of the equation of $(S)$, we get
$$(4-2)^2+(1+1)^2+1^2=4+4+1=9.$$
The left-hand side equals the right-hand side, so $M$ lies on $(S)$.

d) **False.** The distance from the centre $I(2, -1, 0)$ to the plane $z=4$ is $|0-4|=4$. Since $4>R=3$, the plane and $(S)$ have no common point; hence the plane $z=4$ does not cut $(S)$ in a circle.

So statements a), c) are true; statements b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

:::exercise
A Bluetooth speaker hangs at $I(2, 3, 4)$ in a room (unit: metre), and the floor is the plane $z=0$. The speaker can be heard clearly within $6$ m of it. Find the area of the part of the floor where the speaker is heard clearly (in m², to 1 decimal place).

::hint
**What you need:** a plane at distance $h<R$ from the centre cuts the sphere in a circle of radius $r=\sqrt{R^2-h^2}$.

**Steps:**
1. $h=4$, $R=6$; find $r$.
2. The area of a disc is $\pi r^2$.

::solution
The region of space where the speaker is heard clearly is the ball with centre $I(2, 3, 4)$ and radius $R=6$ m. The part of the floor where it is heard clearly is the intersection of this ball with the plane $z=0$.

The distance from $I$ to the floor plane $z=0$ is $d=|4-0|=4$ m. Since $d=4<R=6$, the floor plane cuts the sphere in a circle, and the part of the floor where the speaker is heard clearly is the disc bounded by that circle.

Let $r$ (m) be the radius of the disc ($r>0$). Applying the Pythagorean theorem to the right triangle with hypotenuse $R$ and legs $d$ and $r$, we have
$$r^2=R^2-d^2=36-16=20.$$

The area of the part of the floor where the speaker is heard clearly is
$$S=\pi r^2=20\pi\approx62.8\ (\text{m}^2).$$

So the area of the part of the floor where the speaker is heard clearly is approximately $62.8$ m².

**Answer.** $62.8$.
:::

:::exercise
Write the equation of the sphere whose centre lies on the axis $Ox$ and which passes through $A(1, 2, 3)$ and $B(3, 0, 1)$.

::hint
**What you need:** a centre on $Ox$ has the form $I(t, 0, 0)$; the condition $IA=IB$.

**Steps:**
1. Write $IA^2=IB^2$ in terms of $t$.
2. Solve for $t$, then find $R^2=IA^2$.

::solution
Since the centre $I$ lies on the axis $Ox$, we write $I(t, 0, 0)$.

The sphere passes through $A$ and $B$, so $IA=IB$ (both equal the radius), that is $IA^2=IB^2$. We have
$$IA^2=(1-t)^2+2^2+3^2=(1-t)^2+4+9,\qquad IB^2=(3-t)^2+0^2+1^2=(3-t)^2+0+1.$$

From $IA^2=IB^2$, we get
$$\begin{aligned}(1-t)^2+4+9&=(3-t)^2+0+1\\ 14-2t+t^2-t^2&=10-6t\\ 14-2t&=10-6t\\ 4t&=-4\\ t&=-1.\end{aligned}$$

It follows that the centre is $I(-1, 0, 0)$ and $R^2=IA^2=(1+1)^2+4+9=4+4+9=17$.

Check: $IB^2=(3+1)^2+0+1=17=R^2$.

So the required sphere has equation $(x+1)^2+y^2+z^2=17$.

**Answer.** $(x+1)^2+y^2+z^2=17$.
:::

:::exercise
(Revisiting [The equation of a line in space](lesson:line-equation-space).) Find where the line $d: x=1+t$, $y=2$, $z=2-3t$ meets the sphere $(S): x^2+y^2+z^2=9$, and find the length of the chord.

::hint
**What you need:** substituting the parametric equations into the equation of the sphere gives a quadratic equation in $t$.

**Steps:**
1. Substitute $x$, $y$, $z$ into $(S)$ and simplify.
2. Solve for $t$, find the two points, then the distance between them.

::solution
The intersection points of $d$ and $(S)$ correspond to the values of $t$ for which the point $(1+t, 2, 2-3t)$ lies on $(S)$. Substituting $x=1+t$, $y=2$, $z=2-3t$ into $x^2+y^2+z^2=9$, we get
$$\begin{aligned}(1+t)^2+4+(2-3t)^2&=9\\ 1+2t+t^2+4+4-12t+9t^2&=9\\ 10t^2-10t+9&=9\\ 10t(t-1)&=0.\end{aligned}$$
Hence $t=0$ or $t=1$.

For $t=0$ we get the point $M(1, 2, 2)$. For $t=1$ we get the point $N(2, 2, -1)$.

Check: $1^2+2^2+2^2=9$ and $2^2+2^2+(-1)^2=9$, so both points lie on $(S)$.

The line $d$ meets the sphere at the two points $M$ and $N$, so $MN$ is the chord. We have $\overrightarrow{MN}=(1, 0, -3)$, so
$$MN=\sqrt{1^2+0^2+(-3)^2}=\sqrt{10}\approx3.16.$$

So $d$ meets $(S)$ at the two points $(1, 2, 2)$ and $(2, 2, -1)$; the chord has length $\sqrt{10}\approx3.16$.

**Answer.** $(1, 2, 2)$, $(2, 2, -1)$; the chord is $\sqrt{10}\approx3.16$ long.
:::

:::exercise Challenge
Model the Earth as a sphere with centre $O$ and radius $6400$ km. With one thousand km as the unit: $(S): x^2+y^2+z^2=40.96$. A satellite is at $V(0, 0, 8)$. The points $M$ on the ground that see the satellite on the horizon are those for which $VM$ is tangent to the sphere, that is $\overrightarrow{OM}\perp\overrightarrow{MV}$. Prove that these points lie in one plane and find the radius of the circle bounding the coverage area (in km).

::hint
**What you need:** $\overrightarrow{OM}\cdot\overrightarrow{MV}=0$; $OM^2=40.96$; $r=\sqrt{R^2-h^2}$.

**Steps:**
1. Write $\overrightarrow{MV}=\overrightarrow{OV}-\overrightarrow{OM}$ and expand $\overrightarrow{OM}\cdot\overrightarrow{MV}=0$.
2. Deduce $8z=40.96$, then find $r$.

::solution
$\overrightarrow{OM}\cdot(\overrightarrow{OV}-\overrightarrow{OM})=0\iff\overrightarrow{OM}\cdot\overrightarrow{OV}=OM^2\iff 8z=40.96\iff z=5.12.$
So these points lie in the plane $z=5.12$, at distance $h=5.12$ from $O$:
$$r=\sqrt{40.96-5.12^2}=\sqrt{14.7456}=3.84.$$

**Answer.** The plane $z=5.12$; the boundary circle has radius $3840$ km.
:::

## Mini test

:::quiz
::mc NB
In the system $Oxyz$, the sphere $(x+1)^2+(y-2)^2+z^2=4$ has centre and radius
A. $I(1, -2, 0)$, $R=2$.
B. $I(-1, 2, 0)$, $R=2$.
C. $I(-1, 2, 0)$, $R=4$.
D. $I(1, -2, 0)$, $R=4$.
::key B
$x+1=x-(-1)$, so $a=-1$; $R^2=4$, so $R=2$. Option A has the wrong signs for the centre, and C and D take $R$ to be $R^2$.

::mc TH
The radius of the sphere $x^2+y^2+z^2-2x+4y-6z+5=0$ is
A. $9$.
B. $\sqrt{19}$.
C. $3$.
D. $\sqrt{14}$.
::key C
$a=1$, $b=-2$, $c=3$, $d=5$: $R^2=1+4+9-5=9$, $R=3$. Option A forgets the square root, B adds $d$ instead of subtracting it, and D forgets $d$.

::mc TH
Which of these is the equation of a sphere?
A. $x^2+y^2+z^2-2x+4y+6=0$.
B. $x^2+y^2+z^2-4x+2z+1=0$.
C. $x^2+2y^2+z^2-2=0$.
D. $x^2+y^2-z^2+2x=0$.
::key B
B has $a^2+b^2+c^2-d=4+0+1-1=4>0$. A has $1+4-6<0$; in C and D the coefficients of $x^2$, $y^2$, $z^2$ are not equal.

::mc VD
The sphere with centre $I(1, 0, -2)$ that touches the plane $(P): 2x-y+2z+8=0$ has equation
A. $(x-1)^2+y^2+(z+2)^2=4$.
B. $(x-1)^2+y^2+(z+2)^2=2$.
C. $(x+1)^2+y^2+(z-2)^2=4$.
D. $(x-1)^2+y^2+(z+2)^2=36$.
::key A
$R=d(I, (P))=\dfrac{|2-0-4+8|}{3}=2$, so $R^2=4$. Option B forgets to square, C has the wrong signs for the centre, and D forgets to divide by $3$.

::tf TH TH TH VD
Let $(S): x^2+y^2+z^2-2x-4y+4z=0$.
a) $(S)$ has centre $I(1, 2, -2)$.
b) $(S)$ has radius $9$.
c) The origin $O$ lies on $(S)$.
d) The plane $(P): x+2y-2z-18=0$ touches $(S)$.
::key T F T T
a) True: $a=1$, $b=2$, $c=-2$. b) False: $R^2=1+4+4-0=9$, $R=3$. c) True: $d=0$, so $O$ satisfies the equation. d) True: $d(I, (P))=\dfrac{|1+4+4-18|}{3}=3=R$.

::sa TH
What is the radius of the sphere with diameter $AB$, where $A(1, 2, 3)$ and $B(3, -2, -1)$?
::key 3
$AB=\sqrt{4+16+16}=6$, so $R=3$. A common slip is to take $R=AB=6$.

::sa VD
The plane $z=1$ cuts the sphere $(x-1)^2+(y+2)^2+(z-4)^2=25$ in a circle. Find the area of the disc bounded by that circle (to 1 decimal place).
::key 50.3
$h=|1-4|=3$, $r=\sqrt{25-9}=4$, and the area is $16\pi\approx50.27$, which rounds to $50.3$.

::sa TH
A football of radius $11$ cm rolls into the corner of a room and stops when it touches the floor and both walls. Take the corner as the origin $O$ and these three surfaces as the coordinate planes. How far is the centre of the ball from the corner, in centimetres (give your answer to 1 decimal place)?
::key 19.1
The ball touches all three coordinate planes, so its centre is $I(11, 11, 11)$. The distance from $I$ to the corner is $OI=\sqrt{11^2+11^2+11^2}=11\sqrt3\approx19.1$ (cm).
:::
