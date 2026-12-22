---
title: "Coordinate geometry in space"
slug: coordinate-geometry-in-space-grade-12
grade: 12
chapter: coordinates-space
description: "Explore coordinate geometry in space with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 12."
---

## Getting started

An aircraft climbs 10 m every second while travelling 80 m east and 60 m north. When it reaches 1,500 m above the runway, how far has it travelled horizontally in a straight line?

The aircraft problem shows how neatly coordinates describe motion in space. This guide covers equations of planes, lines and spheres, and how to find angles in Oxyz.

## Key ideas

:::definition Normal vector, pair of direction vectors
- A vector $\vec{n}\neq\vec{0}$ is a **normal vector** of the plane $(P)$ if its line is perpendicular to $(P)$.
- Two **non-parallel** vectors $\vec{u}$, $\vec{v}$ form a **pair of direction vectors** of $(P)$ if their lines are parallel to $(P)$ or lie in it.
- If $\vec{n}$ is a normal vector, then so is $k\vec{n}$ ($k\neq0$).
:::

:::theorem Equation of a plane
The plane through $M_0(x_0, y_0, z_0)$ with normal vector $\vec{n}=(A, B, C)$ has equation
$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0.$$
Conversely, every equation $Ax+By+Cz+D=0$ with $A^2+B^2+C^2>0$ is the equation of a plane with normal vector $\vec{n}=(A, B, C)$. This is called the **Cartesian (general) equation** of the plane.
:::

:::theorem Distance formula
The distance from $M_0(x_0, y_0, z_0)$ to $(P): Ax+By+Cz+D=0$ is
$$d(M_0, (P))=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}.$$
:::

:::definition Direction vector, parametric equations
- A vector $\vec{u}\neq\vec{0}$ is a **direction vector** of the line $\Delta$ if its line is parallel to $\Delta$ or coincides with it. Every vector $k\vec{u}$ ($k\neq0$) is also a direction vector.
- The line $\Delta$ through $M_0(x_0, y_0, z_0)$ with direction vector $\vec{u}=(a, b, c)$ has **parametric equations**
$$\begin{cases}x=x_0+at\\ y=y_0+bt\\ z=z_0+ct\end{cases}\quad(t\in\mathbb{R}).$$
- If $a$, $b$, $c$ are all non-zero, eliminating $t$ gives the **Cartesian (symmetric) equations**
$$\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}.$$
:::

:::theorem Deciding the position of two lines
Let $d_1$ pass through $M_1$ with direction vector $\vec{u}_1$, and $d_2$ through $M_2$ with direction vector $\vec{u}_2$.
- If $\vec{u}_1$, $\vec{u}_2$ are parallel: $d_1$ and $d_2$ coincide when $M_1\in d_2$; $d_1\parallel d_2$ when $M_1\notin d_2$.
- If $\vec{u}_1$, $\vec{u}_2$ are not parallel: solve the three coordinate equations in the two parameters $t$, $s$. If the system has a solution, $d_1$ and $d_2$ intersect; if it has none, they are skew.
:::

:::theorem The angle between a line and a plane
Let the line $\Delta$ have direction vector $\vec{u}$ and the plane $(P)$ have normal vector $\vec{n}$. The angle $\varphi$ between $\Delta$ and $(P)$ ($0^\circ\le\varphi\le90^\circ$) satisfies
$$\sin\varphi=\frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}.$$
:::

:::theorem Two angle formulas
- Two lines $\Delta_1$, $\Delta_2$ with direction vectors $\vec{u}_1$, $\vec{u}_2$ make an angle $\varphi$ ($0^\circ\le\varphi\le90^\circ$) with
$$\cos\varphi=\frac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1|\cdot|\vec{u}_2|}.$$
- Two planes $(P_1)$, $(P_2)$ with normal vectors $\vec{n}_1$, $\vec{n}_2$ make an angle $\varphi$ ($0^\circ\le\varphi\le90^\circ$) with
$$\cos\varphi=\frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|}.$$
:::

:::theorem Equation of a sphere
- The sphere with centre $I(a, b, c)$ and radius $R$ has equation
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$
- The equation $x^2+y^2+z^2-2ax-2by-2cz+d=0$ is the equation of a sphere if and only if $a^2+b^2+c^2-d>0$. The sphere then has centre $I(a, b, c)$ and radius $R=\sqrt{a^2+b^2+c^2-d}$.
:::

## Worked examples

### Example 1. Finding a plane from its intercepts

Use this to find a plane from where it crosses the three axes.

:::example
A plane meets the axes $Ox$, $Oy$, $Oz$ at $(2, 0, 0)$, $(0, -3, 0)$, $(0, 0, 6)$ respectively. Write its Cartesian equation.

**Key idea.** The intercept form $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$.

**How to start**
1. Substitute $a=2$, $b=-3$, $c=6$.
2. Multiply both sides by $6$ to clear the fractions.

**Solution**

A plane meeting the axes $Ox$, $Oy$, $Oz$ at $(a, 0, 0)$, $(0, b, 0)$, $(0, 0, c)$ with $abc\neq0$ has the intercept form
$$\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1.$$

Here $a=2$, $b=-3$, $c=6$, so the plane has equation
$$\frac{x}{2}+\frac{y}{-3}+\frac{z}{6}=1.$$

Multiplying both sides by $6$, we get
$$3x-2y+z=6\iff 3x-2y+z-6=0.$$

Check: substituting $(2, 0, 0)$, $(0, -3, 0)$, $(0, 0, 6)$ into the left-hand side gives $6-6=0$, $6-6=0$, $6-6=0$ (satisfied).

So the Cartesian equation of the plane is $3x-2y+z-6=0$.
:::

### Example 2. Tracking an aircraft’s position above the ground

A line in space needs a point and a direction vector, much like a set of directions.

:::example
An aeroplane takes off from the point $O(0, 0, 0)$ and flies in a straight line, moving by the vector $\vec{v}=(80, 60, 10)$ every second (unit: metre). When it reaches a height of $1500$ m, how many kilometres from $O$ is the point on the ground directly below it?

**Key idea.** The position after $t$ seconds is $(80t, 60t, 10t)$.

**How to start**
1. Solve $10t=1500$.
2. The point on the ground is $(80t, 60t, 0)$; find its distance from $O$.

**Solution**

Let $t$ (seconds) be the flying time, $t>0$. Each second the aeroplane moves by the vector $\vec{v}=(80, 60, 10)$, so after $t$ seconds its position is
$$(80t, 60t, 10t)\ (\text{metres}).$$

The aeroplane reaches a height of $1500$ m when $10t=1500$, so $t=150$ (seconds), which satisfies $t>0$.

Then the aeroplane is at $(80\cdot150, 60\cdot150, 1500)=(12000, 9000, 1500)$. The point on the ground directly below it (in the plane $z=0$) is $(12000, 9000, 0)$.

The distance from this point to $O$ is
$$\sqrt{12000^2+9000^2}=\sqrt{144000000+81000000}=\sqrt{225000000}=15000\ (\text{m}).$$

Converting units: $15000$ m $=15$ km.

So when the aeroplane reaches a height of $1500$ m, the point on the ground directly below it is $15$ kilometres from $O$.
:::

### Example 3. Finding the angle between two planes

Angles in space come from vectors, so choose the right normal or direction vectors first.

:::example
Find the angle between the planes $(P): 2x-y+z-1=0$ and $(Q): x+y+2z+3=0$.

**Key idea.** $\cos\varphi=\dfrac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$.

**How to start**
1. $\vec{n}_1=(2, -1, 1)$, $\vec{n}_2=(1, 1, 2)$.
2. Compute the cosine.

**Solution**

Let $\varphi$ be the angle between the planes $(P)$ and $(Q)$.

The plane $(P)$ has normal vector $\vec{n}_P=(2, -1, 1)$ and the plane $(Q)$ has normal vector $\vec{n}_Q=(1, 1, 2)$.

We have
$$\vec{n}_P\cdot\vec{n}_Q=2\cdot1+(-1)\cdot1+1\cdot2=3,\qquad|\vec{n}_P|=\sqrt{4+1+1}=\sqrt6,\qquad|\vec{n}_Q|=\sqrt{1+1+4}=\sqrt6.$$

Using the formula $\cos\varphi=\dfrac{|\vec{n}_P\cdot\vec{n}_Q|}{|\vec{n}_P|\cdot|\vec{n}_Q|}$, we get
$$\cos\varphi=\frac{|3|}{\sqrt6\cdot\sqrt6}=\frac36=\frac12.$$

Since $0^\circ\le\varphi\le90^\circ$, we have $\varphi=60^\circ$.

So the angle between the planes $(P)$ and $(Q)$ is $60^\circ$.
:::

### Example 4. Finding a sphere from the endpoints of a diameter

A sphere is fixed by its centre and radius, and the ends of a diameter give you both.

:::example
Write the equation of the sphere with diameter $AB$, where $A(2, -1, 3)$ and $B(0, 3, -1)$.

**Key idea.** The centre is the midpoint of $AB$ and $R=\dfrac{AB}{2}$.

**How to start**
1. Find the midpoint $I$.
2. Find $AB$, then $R$.

**Solution**

Since $AB$ is a diameter, the centre $I$ of the sphere is the midpoint of $AB$ and the radius is $R=\dfrac{AB}{2}$.

The coordinates of the midpoint of $AB$ are
$$I\left(\frac{2+0}{2}, \frac{-1+3}{2}, \frac{3+(-1)}{2}\right)=I(1, 1, 1).$$

We have $\overrightarrow{AB}=(-2, 4, -4)$, so
$$AB=\sqrt{(-2)^2+4^2+(-4)^2}=\sqrt{4+16+16}=6.$$
So $R=\dfrac62=3$.

So the sphere has equation $(x-1)^2+(y-1)^2+(z-1)^2=9$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**A wrong sign when substituting the point.**

**Common slip.** The plane through $M(1, -2, 3)$ with $\vec{n}=(2, -1, 4)$ written as $2(x-1)-(y-2)+4(z-3)=0$.

**Why?** $y-y_0=y-(-2)=y+2$.

**Try this instead.** $2(x-1)-(y+2)+4(z-3)=0$.
:::

:::warning
**The wrong sign for the centre.** This one is easy to slip on. Wrong: $(x+1)^2+(y-2)^2+z^2=9$ has centre $(1, -2, 0)$. Why it is wrong: $x+1=x-(-1)$. Right: the centre is $I(-1, 2, 0)$.
:::

:::warning
**Forgetting $D$ or the square root in the distance formula.**

**Common slip.** $d(M, (ABC))=\dfrac{|6+6+6|}{3}=6$ or $\dfrac{12}{9}$.

**Why?** The numerator is the whole left-hand side $Ax_0+By_0+Cz_0+D$, and the denominator is $\sqrt{A^2+B^2+C^2}$.

**Try this instead.** $\dfrac{12}{3}=4$.
:::

:::warning
**Confusing $R$ with $R^2$.**

**Common slip.** The sphere with centre $I(1, -2, 3)$ and radius $4$ is $(x-1)^2+(y+2)^2+(z-3)^2=4$.

**Why?** The right-hand side is the square of the radius, not the radius itself.

**Try this instead.** The right-hand side is $R^2=16$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Substitute a known point into your equation. Then check that the direction vector of the line or the normal to the plane points the right way.

### Recall

:::exercise Recall
Write the equation of the plane through $M(2, 1, -1)$ with normal vector $\vec{n}=(1, -3, 2)$.

::hint
**Key idea.** $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.

**How to start**
1. Substitute $x_0=2$, $y_0=1$, $z_0=-1$ and $A=1$, $B=-3$, $C=2$.
2. Expand and simplify.

::solution
The plane through the point $M\left(x_0, y_0, z_0\right)$ with normal vector $\vec{n}=(a, b, c)$ has equation
$$a\left(x-x_0\right)+b\left(y-y_0\right)+c\left(z-z_0\right)=0.$$

Substituting $M(2, 1, -1)$ and $\vec{n}=(1, -3, 2)$, we get
$$\begin{aligned}1\cdot(x-2)-3(y-1)+2(z+1)&=0\\ x-2-3y+3+2z+2&=0\\ x-3y+2z+3&=0.\end{aligned}$$

Check: substituting the coordinates of $M$ into the left-hand side gives $2-3\cdot1+2\cdot(-1)+3=2-3-2+3=0$ (satisfied).

So the required plane is $x-3y+2z+3=0$.
:::

:::exercise Recall
Write the equation of the sphere with centre $I(-1, 2, 0)$ and radius $3$. Is the point $A(1, 3, 2)$ inside, on or outside the sphere?

::hint
**Key idea.** $(x-a)^2+(y-b)^2+(z-c)^2=R^2$; compare $IA$ with $R$.

**How to start**
1. Substitute $a=-1$, $b=2$, $c=0$, $R=3$.
2. Compute $IA^2$.

::solution
The equation of the sphere with centre $I(a, b, c)$ and radius $R$ is
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$

With centre $I(-1, 2, 0)$ and $R=3$, we have
$$(x+1)^2+(y-2)^2+z^2=9.$$

To determine whether the point $A(1, 3, 2)$ lies inside, on or outside the sphere, we compare the distance $IA$ with the radius $R$. We have $\overrightarrow{IA}=(2, 1, 2)$, so
$$IA^2=2^2+1^2+2^2=9=R^2.$$

So $IA=R$ (since $IA>0$ and $R>0$). Hence $A$ lies on the sphere.

So the sphere has equation $(x+1)^2+(y-2)^2+z^2=9$ and the point $A$ lies on the sphere.
:::

### Understanding

:::exercise Understanding
Write parametric equations of the line through $A(2, -1, 3)$ with direction vector $\vec{u}=(1, 4, -2)$. Find the point for $t=-1$ and check whether $B(4, 7, -1)$ lies on the line.

::hint
**Key idea.** $x=x_0+at$, $y=y_0+bt$, $z=z_0+ct$.

**How to start**
1. Write the parametric equations.
2. Substitute $t=-1$.
3. Find $t$ from the x-coordinate of $B$, then check the other two coordinates.

::solution
The line through $A(2, -1, 3)$ with direction vector $\vec{u}=(1, 4, -2)$ has parametric equations
$$\begin{cases}x=2+t\\ y=-1+4t\\ z=3-2t\end{cases}\quad(t\in\mathbb{R}).$$

For $t=-1$ we get $x=2-1=1$, $y=-1-4=-5$, $z=3+2=5$. So the point for $t=-1$ is $(1, -5, 5)$.

To check $B(4, 7, -1)$, we find $t$ from the $x$-coordinate: $2+t=4$, so $t=2$. Substituting $t=2$ into the other two equations:
$$y=-1+4\cdot2=7,\qquad z=3-2\cdot2=-1.$$

These agree with the $y$- and $z$-coordinates of $B$.

So the point for $t=-1$ is $(1, -5, 5)$ and $B$ lies on the line (for $t=2$).
:::

:::exercise Understanding
Find the angle between $d_1: x=1+t$, $y=2t$, $z=-t$ and $d_2: \dfrac{x-1}{2}=\dfrac{y}{-1}=\dfrac{z+3}{1}$ (to one decimal place of a degree).

::hint
**Key idea.** $\cos\varphi=\dfrac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1||\vec{u}_2|}$.

**How to start**
1. Read off $\vec{u}_1=(1, 2, -1)$, $\vec{u}_2=(2, -1, 1)$.
2. Compute the scalar product and the two lengths.

::solution
Let $\varphi$ be the angle between the lines $d_1$ and $d_2$.

The line $d_1$ has direction vector $\vec{u}_1=(1, 2, -1)$ and the line $d_2$ has direction vector $\vec{u}_2=(2, -1, 1)$.

We have
$$\vec{u}_1\cdot\vec{u}_2=1\cdot2+2\cdot(-1)+(-1)\cdot1=-1,\qquad|\vec{u}_1|=\sqrt{1+4+1}=\sqrt6,\qquad|\vec{u}_2|=\sqrt{4+1+1}=\sqrt6.$$

Using the formula $\cos\varphi=\dfrac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1|\cdot|\vec{u}_2|}$ (the angle between two lines does not exceed $90^\circ$, so we take the absolute value), we get
$$\cos\varphi=\frac{|-1|}{\sqrt6\cdot\sqrt6}=\frac16.$$

Hence $\varphi\approx80.4^\circ$.

So the angle between $d_1$ and $d_2$ is about $80.4^\circ$.
:::

:::exercise Understanding
Write the equation of the line $d$ through $M(1, -1, 2)$ perpendicular to $(P): 2x-y+3z+5=0$. Find the point where $d$ meets $(P)$.

::hint
**Key idea.** If $d\perp(P)$ then $\vec{u}_d=\vec{n}_P$; for the intersection, substitute the parametric equations into $(P)$.

**How to start**
1. Write $d$ with $\vec{u}=(2, -1, 3)$.
2. Substitute into $(P)$ and solve for $t$.

::solution
Since $d$ is perpendicular to $(P): 2x-y+3z+5=0$, the normal vector $\vec{n}_P=(2, -1, 3)$ of $(P)$ is a direction vector of $d$. The line $d$ passes through $M(1, -1, 2)$, so it has equations
$$d:\ \begin{cases}x=1+2t\\ y=-1-t\\ z=2+3t\end{cases}\quad(t\in\mathbb{R}).$$

The point where $d$ meets $(P)$ corresponds to the value of $t$ satisfying the equation of $(P)$. Substituting the coordinates in terms of $t$ into $(P)$, we get
$$2(1+2t)-(-1-t)+3(2+3t)+5=14+14t=0\iff t=-1.$$

Substituting $t=-1$ into the equations of $d$: $x=1-2=-1$, $y=-1+1=0$, $z=2-3=-1$.

So the point where $d$ meets $(P)$ is $(-1, 0, -1)$.
:::

### Application

:::exercise Application
Find the angle between the line $\Delta: \dfrac{x-1}{2}=\dfrac{y+1}{-2}=\dfrac{z}{1}$ and the plane $(Oxy)$ (to one decimal place of a degree).

::hint
**Key idea.** $(Oxy)$ has normal vector $\vec{k}=(0, 0, 1)$.

**How to start**
1. $\vec{u}=(2, -2, 1)$, $|\vec{u}|=3$.
2. Compute $\sin\varphi$.

::solution
Let $\varphi$ be the angle between the line $\Delta$ and the plane $(Oxy)$.

The line $\Delta$ has direction vector $\vec{u}=(2, -2, 1)$. The plane $(Oxy)$ has equation $z=0$, so it has normal vector $\vec{k}=(0, 0, 1)$.

We have
$$\vec{u}\cdot\vec{k}=1,\qquad|\vec{u}|=\sqrt{4+4+1}=3,\qquad|\vec{k}|=1.$$

Using the formula $\sin\varphi=\dfrac{|\vec{u}\cdot\vec{k}|}{|\vec{u}|\cdot|\vec{k}|}$, we get
$$\sin\varphi=\frac{|1|}{3\cdot1}=\frac13.$$

Hence $\varphi\approx19.5^\circ$.

So the angle between the line $\Delta$ and the plane $(Oxy)$ is about $19.5^\circ$.
:::

:::exercise Application
Let $ABCD.A'B'C'D'$ be a cube with edge $1$, with $A(0, 0, 0)$, $B(1, 0, 0)$, $D(0, 1, 0)$, $A'(0, 0, 1)$. Is each claim true or false?

a) The angle between the lines $AC$ and $B'D'$ is $90^\circ$.

b) The angle between the line $A'C$ and the plane $(ABCD)$ is $45^\circ$.

c) The angle $\varphi$ between the planes $(A'BD)$ and $(ABCD)$ satisfies $\cos\varphi=\dfrac{1}{\sqrt3}$.

d) The angle between the lines $AC'$ and $BD$ is $60^\circ$.

::hint
**Key idea.** The three angle formulas; $(A'BD): x+y+z-1=0$ (intercept form).

**How to start**
1. Write the vectors $\overrightarrow{AC}$, $\overrightarrow{B'D'}$, $\overrightarrow{A'C}$, $\overrightarrow{AC'}$, $\overrightarrow{BD}$ in coordinates.
2. Use the right formula for each kind of angle.

::solution
From $A(0, 0, 0)$, $B(1, 0, 0)$, $D(0, 1, 0)$, $A'(0, 0, 1)$ and the edge length $1$, we find $C(1, 1, 0)$, $B'(1, 0, 1)$, $D'(0, 1, 1)$, $C'(1, 1, 1)$.

a) **True.** We have $\overrightarrow{AC}=(1, 1, 0)$ and $\overrightarrow{B'D'}=(-1, 1, 0)$. Then $\overrightarrow{AC}\cdot\overrightarrow{B'D'}=-1+1+0=0$, so $AC\perp B'D'$, that is, the angle between the two lines is $90^\circ$.

b) **False.** We have $\overrightarrow{A'C}=(1, 1, -1)$ and $|\overrightarrow{A'C}|=\sqrt3$. The plane $(ABCD)$ has normal vector $\vec{k}=(0, 0, 1)$. Let $\varphi$ be the angle between $A'C$ and $(ABCD)$; then
$$\sin\varphi=\frac{|-1|}{\sqrt3\cdot1}=\frac1{\sqrt3},$$
so $\varphi\approx35.3^\circ\neq45^\circ$.

c) **True.** The plane $(A'BD)$ passes through $A'(0, 0, 1)$, $B(1, 0, 0)$, $D(0, 1, 0)$, so it has equation $x+y+z-1=0$ and normal vector $\vec{n}=(1, 1, 1)$. The plane $(ABCD)$ has normal vector $\vec{k}=(0, 0, 1)$. Therefore
$$\cos\varphi=\frac{|\vec{n}\cdot\vec{k}|}{|\vec{n}|\cdot|\vec{k}|}=\frac{1}{\sqrt3\cdot1}=\frac1{\sqrt3}.$$

d) **False.** We have $\overrightarrow{AC'}=(1, 1, 1)$ and $\overrightarrow{BD}=(-1, 1, 0)$. Then $\overrightarrow{AC'}\cdot\overrightarrow{BD}=-1+1+0=0$, so $AC'\perp BD$, that is, the angle between the two lines is $90^\circ$, not $60^\circ$.

So claims a), c) are true; claims b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

:::exercise Application
Decide the position of the lines $d_1: x=1+t$, $y=1-t$, $z=2t$ and $d_2: x=1+2s$, $y=-2+s$, $z=5-s$. If they intersect, find the point of intersection.

::hint
**Key idea.** If the direction vectors are not parallel, solve the system in $t$, $s$.

**How to start**
1. Compare $(1, -1, 2)$ and $(2, 1, -1)$.
2. Solve the first two equations, then test the third.

::solution
The line $d_1$ has direction vector $\vec{u}_1=(1, -1, 2)$ and the line $d_2$ has direction vector $\vec{u}_2=(2, 1, -1)$. Since $\dfrac12\ne\dfrac{-1}{1}$, the two vectors are not parallel, so $d_1$ and $d_2$ are neither parallel nor coincident.

To find the point of intersection (if any), we equate the coordinates and solve the system in $t$ and $s$:
$$\begin{cases}1+t=1+2s\\ 1-t=-2+s\\ 2t=5-s.\end{cases}$$

From the first equation, $t=2s$. Substituting into the second: $1-2s=-2+s\iff3s=3\iff s=1$, so $t=2$.

Substituting $t=2$, $s=1$ into the third equation: $2\cdot2=4$ and $5-1=4$, which holds. The system has the unique solution $(t, s)=(2, 1)$, so the lines intersect.

Substituting $t=2$ into $d_1$: $x=1+2=3$, $y=1-2=-1$, $z=2\cdot2=4$. (Substituting $s=1$ into $d_2$ also gives $(3, -1, 4)$.)

So $d_1$ and $d_2$ intersect at the point $(3, -1, 4)$.
:::

### Challenge

:::exercise Challenge
The pyramid $S.ABCD$ has a rectangular base with $AB=3$, $AD=4$, $SA$ perpendicular to the base and $SA=5$. Find the angle between $SC$ and the base, and the angle between $SC$ and the plane $(SAB)$ (to one decimal place of a degree).

::hint
**Key idea.** Put $A$ at the origin; $(ABCD)$ is $(Oxy)$ and $(SAB)$ is $(Ozx): y=0$.

**How to start**
1. $B(3, 0, 0)$, $D(0, 4, 0)$, $S(0, 0, 5)$, $C(3, 4, 0)$.
2. $\overrightarrow{SC}=(3, 4, -5)$; use $\sin\varphi$ with $(0, 0, 1)$ and $(0, 1, 0)$.

::solution
Since $SA$ is perpendicular to the base and the base is a rectangle, we choose coordinates $A(0, 0, 0)$, $B(3, 0, 0)$, $D(0, 4, 0)$, $S(0, 0, 5)$. Then $C(3, 4, 0)$ and $\overrightarrow{SC}=(3, 4, -5)$.

$|\overrightarrow{SC}|=\sqrt{9+16+25}=\sqrt{50}=5\sqrt2$.

Angle between $SC$ and the base. The base $(ABCD)$ has equation $z=0$, so it has normal vector $\vec{k}=(0, 0, 1)$. Let $\varphi_1$ be the required angle; then
$$\sin\varphi_1=\frac{|\overrightarrow{SC}\cdot\vec{k}|}{|\overrightarrow{SC}|\cdot|\vec{k}|}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2},$$
so $\varphi_1=45^\circ$.

Angle between $SC$ and the plane $(SAB)$. The plane $(SAB)$ contains $A$, $B$, $S$, all with $y$-coordinate $0$, so it has equation $y=0$ and normal vector $\vec{j}=(0, 1, 0)$. Let $\varphi_2$ be the required angle; then
$$\sin\varphi_2=\frac{|\overrightarrow{SC}\cdot\vec{j}|}{|\overrightarrow{SC}|\cdot|\vec{j}|}=\frac{4}{5\sqrt2}\approx0.566,$$
so $\varphi_2\approx34.4^\circ$.

So the angle between $SC$ and the base is $45^\circ$, and the angle between $SC$ and the plane $(SAB)$ is about $34.4^\circ$.
:::

:::exercise Challenge
Find an equation of the plane through $A(1,0,0)$, $B(0,2,0)$ and $C(0,0,3)$. How far is the plane from the origin $O$?

::hint
Form two vectors in the plane. Their cross product gives a normal vector, which you can use in the distance formula.

::solution
The vectors $\vec{AB}=(-1,2,0)$ and $\vec{AC}=(-1,0,3)$ have cross product $(6,3,2)$. Using $A$ gives the plane $6x+3y+2z-6=0$. The distance from the origin is $6/\sqrt{6^2+3^2+2^2}=6/7$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [The equation of a plane](lesson:plane-equation)
- [The equation of a line in space](lesson:line-equation-space)
- [Angle formulas in space](lesson:angle-formulas-space)
- [The equation of a sphere](lesson:sphere-equation)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:coordinates-space) a go. If anything still feels shaky, a practice level below will help it settle.
