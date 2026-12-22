---
title: "Vectors in space"
slug: vectors-in-space-grade-12
grade: 12
chapter: vectors-space
description: "Explore vectors in space with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 12."
---

## Getting started

A drone is 120 m east, 50 m south and 60 m above its control station. What is the straight-line distance from the station to the drone?

The straight-line distance comes straight from the coordinates, one of the tools in this chapter. This guide moves from vectors in space to the Oxyz coordinate system and vector operations in coordinates.

## Key ideas

:::definition Vectors in space
- A **vector** in space is a directed line segment. The vector $\overrightarrow{AB}$ has initial point $A$, terminal point $B$ and **length** $|\overrightarrow{AB}|=AB$.
- Two vectors are **collinear** (parallel) if their lines are parallel or the same; they then have the same direction or opposite directions.
- Two vectors are **equal** if they have the same direction and the same length. Two vectors are **opposite** if they have opposite directions and the same length.
- The **zero vector** $\vec{0}$ has its initial point equal to its terminal point, for example $\overrightarrow{AA}$.
:::

:::theorem Rules for adding vectors
- **Triangle rule:** for any points $A$, $B$, $C$: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ and $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.
- **Parallelogram rule:** if $ABCD$ is a parallelogram then $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.
- **Parallelepiped rule:** if $ABCD.A'B'C'D'$ is a parallelepiped then
$$\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}.$$
:::

:::definition The scalar product
The scalar product (also called the dot product) of two non-zero vectors $\vec{a}$, $\vec{b}$ is the **number**
$$\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cdot\cos(\vec{a}, \vec{b}).$$
If one of the vectors is $\vec{0}$ then $\vec{a}\cdot\vec{b}=0$.
:::

:::definition The coordinate system $Oxyz$
The (Cartesian) coordinate system $Oxyz$ consists of three pairwise perpendicular axes $Ox$, $Oy$, $Oz$ meeting at the origin $O$, with unit vectors $\vec{i}$, $\vec{j}$, $\vec{k}$:
- $Ox$ is the **x-axis**, $Oy$ the **y-axis**, $Oz$ the **z-axis**;
- the planes $(Oxy)$, $(Oyz)$, $(Ozx)$ are the **coordinate planes**;
- $|\vec{i}|=|\vec{j}|=|\vec{k}|=1$ and $\vec{i}\cdot\vec{j}=\vec{j}\cdot\vec{k}=\vec{k}\cdot\vec{i}=0$.
:::

:::definition Coordinates of a point, of a vector
- The point $M$ has coordinates $(x, y, z)$, written $M(x, y, z)$, if $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}$. The three numbers are the x-, y- and z-coordinates of $M$.
- The vector $\vec{a}$ has coordinates $(x, y, z)$, written $\vec{a}=(x, y, z)$, if $\vec{a}=x\vec{i}+y\vec{j}+z\vec{k}$.
:::

:::theorem Distance, midpoint, centroid
Let $A(x_A, y_A, z_A)$, $B(x_B, y_B, z_B)$, $C(x_C, y_C, z_C)$.
- Distance: $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.
- Midpoint $M$ of $AB$: $M\left(\dfrac{x_A+x_B}{2},\ \dfrac{y_A+y_B}{2},\ \dfrac{z_A+z_B}{2}\right)$.
- Centroid $G$ of triangle $ABC$: $G\left(\dfrac{x_A+x_B+x_C}{3},\ \dfrac{y_A+y_B+y_C}{3},\ \dfrac{z_A+z_B+z_C}{3}\right)$.
:::

:::theorem Operations in coordinates
Let $\vec{a}=(x_1, y_1, z_1)$, $\vec{b}=(x_2, y_2, z_2)$ and let $k$ be a number. Then
- $\vec{a}+\vec{b}=(x_1+x_2,\ y_1+y_2,\ z_1+z_2)$, $\vec{a}-\vec{b}=(x_1-x_2,\ y_1-y_2,\ z_1-z_2)$;
- $k\vec{a}=(kx_1,\ ky_1,\ kz_1)$;
- for $\vec{a}\neq\vec{0}$: $\vec{b}$ is collinear with $\vec{a}$ if and only if there is a number $k$ with $\vec{b}=k\vec{a}$, that is $x_2=kx_1$, $y_2=ky_1$, $z_2=kz_1$.
:::

:::theorem Dot product, length, angle
Let $\vec{a}=(x_1, y_1, z_1)$ and $\vec{b}=(x_2, y_2, z_2)$. Then
$$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2+z_1z_2,\qquad |\vec{a}|=\sqrt{x_1^2+y_1^2+z_1^2}.$$
For non-zero $\vec{a}$, $\vec{b}$:
$$\cos(\vec{a}, \vec{b})=\frac{x_1x_2+y_1y_2+z_1z_2}{\sqrt{x_1^2+y_1^2+z_1^2}\cdot\sqrt{x_2^2+y_2^2+z_2^2}},\qquad \vec{a}\perp\vec{b}\iff x_1x_2+y_1y_2+z_1z_2=0.$$
:::

## Worked examples

### Example 1. Scalar products in a regular tetrahedron

Use this with scalar products in familiar solids, where equal edges and angles make the work neat.

:::example
Let $ABCD$ be a regular tetrahedron with edge $2$ (all edges equal $2$, all faces are equilateral triangles). Find $\overrightarrow{AB}\cdot\overrightarrow{AC}$ and prove that $AB\perp CD$.

**Key idea.** The angles of an equilateral triangle are $60^\circ$; $\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$.

**How to start**
1. Find $\overrightarrow{AB}\cdot\overrightarrow{AC}$ and $\overrightarrow{AB}\cdot\overrightarrow{AD}$.
2. Find $\overrightarrow{AB}\cdot\overrightarrow{CD}$ by replacing $\overrightarrow{CD}$.

**Solution**

We have $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\cdot2\cdot\cos60^\circ=2$, and likewise $\overrightarrow{AB}\cdot\overrightarrow{AD}=2$. Hence
$$\overrightarrow{AB}\cdot\overrightarrow{CD}=\overrightarrow{AB}\cdot\left(\overrightarrow{AD}-\overrightarrow{AC}\right)=2-2=0,$$
So $AB\perp CD$.

**Answer.** $\overrightarrow{AB}\cdot\overrightarrow{AC}=2$; $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$, so $AB\perp CD$.
:::

### Example 2. Recovering an endpoint from the midpoint

The midpoint formula works backwards too, so a midpoint and one endpoint give you the other end.

:::example
Let $A(1, -2, 3)$ and $M(2, 0, 1)$. Find the point $N$ such that $M$ is the midpoint of $AN$.

**Key idea.** $M$ is the midpoint of $AN$ $\iff$ $x_M=\dfrac{x_A+x_N}{2}$ (and likewise), that is $x_N=2x_M-x_A$.

**How to start**
1. Double the coordinates of $M$.
2. Subtract the coordinates of $A$.

**Solution**

Since $M$ is the midpoint of $AN$, $x_N=2x_M-x_A$, and likewise for $y_N$, $z_N$. Hence
$$N(2\cdot2-1,\ 2\cdot0+2,\ 2\cdot1-3)=N(3, 2, -1).$$
**Check.** The midpoint of $A(1, -2, 3)$ and $N(3, 2, -1)$ is $(2, 0, 1)=M$.

So $N(3, 2, -1)$.
:::

### Example 3. When are two vectors parallel?

Two vectors are parallel when one is a multiple of the other, which is easy to test in coordinates.

:::example
Find $x$, $y$ such that the vectors $\vec{a}=(1, x, 3)$ and $\vec{b}=(-2, 4, y)$ are collinear.

**Key idea.** $\vec{b}$ is collinear with $\vec{a}$ $\iff$ $\vec{b}=k\vec{a}$.

**How to start**
1. Find $k$ from the x-coordinates: $-2=k\cdot1$.
2. Use $k$ for the other two coordinates.

**Solution**

Since $\vec{a}=(1, x, 3)\ne\vec{0}$, the vectors $\vec{a}$ and $\vec{b}$ are collinear if and only if there is a real number $k$ such that $\vec{b}=k\vec{a}$, that is
$$(-2, 4, y)=(k, kx, 3k).$$

Equating the corresponding coordinates, we have $-2=k$, $4=kx$ and $y=3k$.

From $k=-2$, substituting into $4=kx$ gives $4=-2x$, so $x=-2$.

Substituting $k=-2$ into $y=3k$ gives $y=3\cdot(-2)=-6$.

Check: for $x=-2$, $y=-6$ we have $\vec{a}=(1, -2, 3)$ and $\vec{b}=(-2, 4, -6)=-2\vec{a}$.

So $x=-2$ and $y=-6$.
:::

### Example 4. Spotting equal and opposite vectors

Equal and opposite vectors are easiest to spot along parallel edges of a solid.

:::example
Let $ABCD.A'B'C'D'$ be a parallelepiped. Name the vectors other than $\overrightarrow{AA'}$ that are equal to $\overrightarrow{AA'}$ and whose endpoints are vertices of the parallelepiped. Do the same for the vectors opposite to $\overrightarrow{AB}$.

**Solution**

The four lateral edges $AA'$, $BB'$, $CC'$, $DD'$ are parallel and equal. Read each edge joining the two faces from the lower face to the upper face, in the direction of $\overrightarrow{AA'}$. This gives

$$\overrightarrow{AA'}=\overrightarrow{BB'}=\overrightarrow{CC'}=\overrightarrow{DD'}.$$

The edges parallel to $AB$ are $DC$, $A'B'$, $D'C'$. Since an opposite vector of $\overrightarrow{AB}$ has the opposite direction and the same length, the opposite vectors are

$$\overrightarrow{BA},\quad \overrightarrow{CD},\quad \overrightarrow{B'A'},\quad \overrightarrow{C'D'}.$$

So there are $3$ other vectors equal to $\overrightarrow{AA'}$ and $4$ vectors opposite to $\overrightarrow{AB}$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Wrong coordinates in a projection.**

**Common slip.** The projection of $M(2, -3, 5)$ onto $(Oxy)$ is $(0, 0, 5)$.

**Why?** That is the projection onto the axis $Oz$.

**Try this instead.** Onto $(Oxy)$, keep $x$, $y$ and set $z=0$: $(2, -3, 0)$.
:::

:::warning
**Treating the scalar product as a vector.**

**Common slip.** $(1, 2, 2)\cdot(2, -1, 2)=(2, -2, 4)$.

**Why?** The scalar product is a number.

**Try this instead.** $2-2+4=4$.
:::

:::warning
**Distance to an axis confused with distance to a plane.** Wrong: the distance from $M(2, -3, 5)$ to the axis $Oz$ is $5$. Right: $5$ is the distance to $(Oxy)$; the distance to the axis $Oz$ is $\sqrt{2^2+3^2}=\sqrt{13}$.
:::

:::warning
**Forgetting the square root for a length.** Wrong: $|(1, 2, 2)|=1+4+4=9$. Right: $|(1, 2, 2)|=\sqrt9=3$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Add the components of a displacement vector to the coordinates of its starting point. Do you end up at the intended destination?

### Recall

:::exercise Recall
a) Find the coordinates of the point $M$ given $\overrightarrow{OM}=2\vec{i}-3\vec{j}+\vec{k}$.

b) Find the coordinates of the vector $\vec{a}=-\vec{i}+4\vec{k}$.

::hint
**Key idea.** $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}\iff M(x, y, z)$; a missing component has coefficient $0$.

**How to start**
1. Read off the coefficients of $\vec{i}$, $\vec{j}$, $\vec{k}$ in turn.
2. b) The coefficient of $\vec{j}$ is $0$.

::solution
In the system $Oxyz$, if $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}$ then the point $M$ has coordinates $(x, y, z)$; if $\vec{a}=x\vec{i}+y\vec{j}+z\vec{k}$ then the vector $\vec{a}$ has coordinates $(x, y, z)$.

a) $\overrightarrow{OM}=2\vec{i}-3\vec{j}+\vec{k}=2\vec{i}+(-3)\vec{j}+1\cdot\vec{k}$.

Hence $M(2, -3, 1)$.

b) We have $\vec{a}=-\vec{i}+4\vec{k}=-1\cdot\vec{i}+0\cdot\vec{j}+4\vec{k}$ (the coefficient of $\vec{j}$ is $0$ because $\vec{j}$ does not appear).

Hence $\vec{a}=(-1, 0, 4)$.

So $M(2, -3, 1)$ and $\vec{a}=(-1, 0, 4)$.
:::

:::exercise Recall
Let $ABCD.A'B'C'D'$ be a parallelepiped. Simplify

a) $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD'}$; b) $\overrightarrow{AB}+\overrightarrow{A'D'}+\overrightarrow{CC'}$.

::hint
**Key idea.** The triangle rule; the parallelepiped rule; parallel edges in the same direction give equal vectors.

**How to start**
1. a) The vectors already join tip to tail.
2. b) Replace $\overrightarrow{A'D'}=\overrightarrow{AD}$ and $\overrightarrow{CC'}=\overrightarrow{AA'}$.

::solution
a) By the triangle rule, $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD'}=\overrightarrow{AC}+\overrightarrow{CD'}=\overrightarrow{AD'}$.

b) Since $\overrightarrow{A'D'}=\overrightarrow{AD}$ and $\overrightarrow{CC'}=\overrightarrow{AA'}$, the sum is $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}$ (the parallelepiped rule).

So a) equals $\overrightarrow{AD'}$ and b) equals $\overrightarrow{AC'}$.

**Answer.** a) $\overrightarrow{AD'}$; b) $\overrightarrow{AC'}$.
:::

### Understanding

:::exercise Understanding
Let $\vec{u}=(2, -1, 3)$ and $\vec{v}=(-1, 4, 0)$. Find $\vec{u}+\vec{v}$, $3\vec{u}-2\vec{v}$ and $\vec{u}\cdot\vec{v}$.

::hint
**Key idea.** Add, subtract and multiply by a number coordinate by coordinate; $\vec{u}\cdot\vec{v}=x_1x_2+y_1y_2+z_1z_2$.

**How to start**
1. Compute $3\vec{u}$ and $2\vec{v}$ first.
2. Multiply coordinates in the same position and add.

::solution
For $\vec{a}=(a_1, a_2, a_3)$ and $\vec{b}=(b_1, b_2, b_3)$, we have $\vec{a}+\vec{b}=(a_1+b_1, a_2+b_2, a_3+b_3)$, $k\vec{a}=(ka_1, ka_2, ka_3)$ and $\vec{a}\cdot\vec{b}=a_1b_1+a_2b_2+a_3b_3$.

Sum of two vectors: for $\vec{u}=(2, -1, 3)$ and $\vec{v}=(-1, 4, 0)$, we have
$$\vec{u}+\vec{v}=(2+(-1), -1+4, 3+0)=(1, 3, 3).$$

The vector $3\vec{u}-2\vec{v}$: we have $3\vec{u}=(6, -3, 9)$ and $2\vec{v}=(-2, 8, 0)$, so
$$3\vec{u}-2\vec{v}=(6-(-2), -3-8, 9-0)=(8, -11, 9).$$

Dot product:
$$\vec{u}\cdot\vec{v}=2\cdot(-1)+(-1)\cdot4+3\cdot0=-2-4+0=-6.$$

So $\vec{u}+\vec{v}=(1, 3, 3)$, $3\vec{u}-2\vec{v}=(8, -11, 9)$ and $\vec{u}\cdot\vec{v}=-6$.
:::

:::exercise Understanding
Find the angle between the vectors $\vec{a}=(1, 1, 0)$ and $\vec{b}=(0, 1, 1)$.

::hint
**Key idea.** $\cos(\vec{a}, \vec{b})=\dfrac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}$.

**How to start**
1. Compute $\vec{a}\cdot\vec{b}$, $|\vec{a}|$, $|\vec{b}|$.
2. Find the angle with that cosine.

::solution
The angle between two nonzero vectors is given by the formula
$$\cos(\vec{a}, \vec{b})=\frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}.$$

For $\vec{a}=(1, 1, 0)$ and $\vec{b}=(0, 1, 1)$, we have
$$\vec{a}\cdot\vec{b}=1\cdot0+1\cdot1+0\cdot1=1,\qquad |\vec{a}|=\sqrt{1+1+0}=\sqrt2,\qquad |\vec{b}|=\sqrt{0+1+1}=\sqrt2.$$

Substituting into the formula, we get
$$\cos(\vec{a}, \vec{b})=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12.$$

Since the angle between two vectors lies in $[0^\circ, 180^\circ]$ and $\cos60^\circ=\dfrac12$, we have $(\vec{a}, \vec{b})=60^\circ$.

So the angle between the vectors $\vec{a}$ and $\vec{b}$ is $60^\circ$.
:::

:::exercise Understanding
Among the three vectors $\vec{u}=(1, 2, -1)$, $\vec{v}=(3, -1, 1)$, $\vec{w}=(1, 1, 3)$, which pairs are perpendicular?

::hint
**Key idea.** $\vec{a}\perp\vec{b}\iff\vec{a}\cdot\vec{b}=0$.

**How to start**
1. Compute the three scalar products $\vec{u}\cdot\vec{v}$, $\vec{u}\cdot\vec{w}$, $\vec{v}\cdot\vec{w}$.
2. Pick those equal to $0$.

::solution
Two nonzero vectors are perpendicular if and only if their dot product is $0$. We compute the dot product of each pair among the three vectors $\vec{u}=(1, 2, -1)$, $\vec{v}=(3, -1, 1)$, $\vec{w}=(1, 1, 3)$.

Pair $\vec{u}$, $\vec{v}$: $\vec{u}\cdot\vec{v}=1\cdot3+2\cdot(-1)+(-1)\cdot1=3-2-1=0$.

Pair $\vec{u}$, $\vec{w}$: $\vec{u}\cdot\vec{w}=1\cdot1+2\cdot1+(-1)\cdot3=1+2-3=0$.

Pair $\vec{v}$, $\vec{w}$: $\vec{v}\cdot\vec{w}=3\cdot1+(-1)\cdot1+1\cdot3=3-1+3=5\ne0$.

So $\vec{u}\perp\vec{v}$ and $\vec{u}\perp\vec{w}$; the vectors $\vec{v}$ and $\vec{w}$ are not perpendicular.

**Answer.** $\vec{u}\perp\vec{v}$ and $\vec{u}\perp\vec{w}$; $\vec{v}$ and $\vec{w}$ are not perpendicular.
:::

### Application

:::exercise Application
A control station is at the origin $O$ of a system $Oxyz$ (unit: metre; $Ox$ points east, $Oy$ north, $Oz$ up). A drone is flying at the point $P(120, -50, 60)$. How many metres is the drone from the station (give your answer to the nearest whole number)?

::hint
**Key idea.** $OP=\sqrt{x^2+y^2+z^2}$.

**How to start**
1. Square the three coordinates and add them.
2. Take the square root and round.

::solution
$$OP=\sqrt{120^2+(-50)^2+60^2}=\sqrt{14400+2500+3600}=\sqrt{20500}\approx143.18.$$
So the drone is about $143$ m from the station.
:::

:::exercise Application
In the system $Oxyz$, let $M(3, -4, 12)$. Decide whether each statement is true or false.

a) The projection of $M$ onto the plane $(Oxy)$ is $(3, -4, 0)$.

b) The distance from $M$ to the plane $(Oyz)$ is $4$.

c) $OM=13$.

d) The distance from $M$ to the axis $Ox$ is $4$.

::hint
**Key idea.** The distance to $(Oyz)$ is $|x|$; the distance to the axis $Ox$ is $\sqrt{y^2+z^2}$.

**How to start**
1. Write the projection onto $(Oxy)$.
2. Find $OM$ from the three coordinates.
3. Decide which coordinates each distance uses.

::solution
The point $M(3, -4, 12)$ has $x$-coordinate $3$, $y$-coordinate $-4$ and $z$-coordinate $12$.

a) **True.** The projection of $M$ onto the plane $(Oxy)$ keeps the $x$- and $y$-coordinates and has $z=0$. So the projection is $(3, -4, 0)$.

b) **False.** The distance from a point to the plane $(Oyz)$ equals the absolute value of its $x$-coordinate, that is $|x|=|3|=3$. This is not $4$.

c) **True.** We have
$$OM=\sqrt{3^2+(-4)^2+12^2}=\sqrt{9+16+144}=\sqrt{169}=13.$$

d) **False.** The projection of $M$ onto the axis $Ox$ is $H(3, 0, 0)$, so the distance from $M$ to $Ox$ is
$$MH=\sqrt{(3-3)^2+(-4-0)^2+(12-0)^2}=\sqrt{16+144}=\sqrt{160}=4\sqrt{10}.$$
This is not $4$.

So statements a), c) are true; statements b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

:::exercise Application
A person pulls a sledge with the force $\vec{F}=(10, 5, -2)$ (unit: N). The sledge moves along the displacement $\vec{d}=(3, 4, 0)$ (unit: m). Find the angle between the pulling force and the direction of motion (in degrees, rounded to the nearest whole number).

::hint
**Key idea.** $\cos(\vec{F}, \vec{d})=\dfrac{\vec{F}\cdot\vec{d}}{|\vec{F}||\vec{d}|}$; in physics, $\vec{F}\cdot\vec{d}$ is the work done by the force (unit: J).

**How to start**
1. Compute $\vec{F}\cdot\vec{d}$.
2. Compute $|\vec{F}|$, $|\vec{d}|$ and the cosine of the angle.

::solution
The angle $\varphi$ between the pulling force $\vec{F}$ and the direction of motion $\vec{d}$ is the angle between the vectors $\vec{F}$ and $\vec{d}$, given by $\cos\varphi=\dfrac{\vec{F}\cdot\vec{d}}{|\vec{F}|\cdot|\vec{d}|}$.

For $\vec{F}=(10, 5, -2)$ and $\vec{d}=(3, 4, 0)$, we have
$$\vec{F}\cdot\vec{d}=10\cdot3+5\cdot4+(-2)\cdot0=30+20+0=50,$$
$$|\vec{F}|=\sqrt{10^2+5^2+(-2)^2}=\sqrt{100+25+4}=\sqrt{129},\qquad |\vec{d}|=\sqrt{3^2+4^2+0^2}=5.$$

Substituting into the formula, we get
$$\cos\varphi=\frac{50}{5\sqrt{129}}=\frac{10}{\sqrt{129}}\approx0.880.$$

Hence $\varphi\approx28.3^\circ$, which is $28^\circ$ to the nearest whole number. (The work done by the force is $\vec{F}\cdot\vec{d}=50$ J.)

So the angle between the pulling force and the direction of motion is approximately $28^\circ$.
:::

### Challenge

:::exercise Challenge
a) Prove that for any four points $A$, $B$, $C$, $D$:
$$\overrightarrow{AB}\cdot\overrightarrow{CD}+\overrightarrow{AC}\cdot\overrightarrow{DB}+\overrightarrow{AD}\cdot\overrightarrow{BC}=0.$$
b) The tetrahedron $ABCD$ has $AB\perp CD$ and $AC\perp BD$. Prove that $AD\perp BC$.

::hint
**Key idea.** Insert the point $A$: $\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$; the scalar product distributes over addition.

**How to start**
1. Put $\vec{b}=\overrightarrow{AB}$, $\vec{c}=\overrightarrow{AC}$, $\vec{d}=\overrightarrow{AD}$ and write every vector in terms of them.
2. Expand; the terms cancel in pairs.
3. b) The first two products are $0$.

::solution
a) Let $\vec{b}=\overrightarrow{AB}$, $\vec{c}=\overrightarrow{AC}$, $\vec{d}=\overrightarrow{AD}$. We have $\overrightarrow{CD}=\vec{d}-\vec{c}$, $\overrightarrow{DB}=\vec{b}-\vec{d}$, $\overrightarrow{BC}=\vec{c}-\vec{b}$:
$$\vec{b}\cdot(\vec{d}-\vec{c})+\vec{c}\cdot(\vec{b}-\vec{d})+\vec{d}\cdot(\vec{c}-\vec{b})=\vec{b}\cdot\vec{d}-\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{b}-\vec{c}\cdot\vec{d}+\vec{d}\cdot\vec{c}-\vec{d}\cdot\vec{b}=0.$$
b) By hypothesis, the first two scalar products are $0$. From a) it follows that $\overrightarrow{AD}\cdot\overrightarrow{BC}=0$.

So $AD\perp BC$.

**Answer.** a) The identity holds for any four points; b) $AD\perp BC$.
:::

:::exercise Challenge
The points are $A(1,-1,2)$, $B(3,0,1)$, $C(0,2,3)$ and $D(-1,1,0)$. Given $\vec{OP}=\vec{AB}+2\vec{AC}-\vec{AD}$, find the coordinates of $P$ and its distance from the origin.

::hint
Subtract the coordinates of $A$ from those of each endpoint. Remember that the last minus sign applies to all three components.

::solution
The three displacement vectors are $(2,1,-1)$, $(-1,3,1)$ and $(-2,2,-2)$ respectively. Combining them gives $\vec{OP}=(2,5,3)$, so $P=(2,5,3)$ and $OP=\sqrt{2^2+5^2+3^2}=\sqrt{38}$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Vectors and their operations in space](lesson:vectors-in-space)
- [Coordinate system in space](lesson:coordinate-system-space)
- [Operations on vectors in coordinates](lesson:vector-coordinate-operations)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:vectors-space) a go. If anything still feels shaky, a practice level below will help it settle.
