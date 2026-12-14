---
title: Vectors
slug: vectors-grade-10
grade: 10
chapter: vectors
description: All the vector theory of grade 10 in one place, eight problem types with worked solutions, and practice from basic to challenge level.
minutes: 150
---

:::goals
- Recognise collinear, same-direction, equal and opposite vectors, and find the length of a vector in familiar shapes.
- Prove vector identities with the triangle rule, the parallelogram rule, the subtraction rule and the midpoint and centroid identities.
- Write a vector in terms of two non-collinear vectors and use this to prove that three points are collinear.
- Work with coordinates of vectors and points: midpoints, centroids, the fourth vertex of a parallelogram, points satisfying given conditions.
- Compute scalar products, angles between vectors and lengths, and test whether two vectors are perpendicular.
- Solve real problems about resultant forces, velocities and the work done by a force.
:::

If you say "walk $300$ m", the listener still does not know where you are going. You have to add "north" before the message is complete. A vector is the way mathematics records both things at once: how far, and in which direction. With it, questions such as two people pulling one object, a boat being rowed while the river pushes it sideways, or how much work a slanted pull does, all become calculations. Vectors are also a bridge between geometry and algebra: many geometry problems that are awkward to draw or to see become nothing more than adding, subtracting and multiplying once they are written with vectors or coordinates.

This handbook gathers the whole grade 10 chapter on vectors in one place. Read the key facts first, and do not skim them: every formula has a reason, and a formula you understand is one you keep. Then work through the problem types one at a time, reading the method and following each worked example slowly, paying attention to how the solution is set out. Finally, do the practice questions on paper yourself. Open the hint only when you are really stuck, and open the solution only once you have an answer of your own.

## Key facts

### 1. Basic ideas

:::definition Vector
A **vector** is a directed line segment. The vector with initial point $A$ and terminal point $B$ is written $\overrightarrow{AB}$; a vector can also be named with a lower-case letter such as $\vec{a}$ or $\vec{u}$.
- The **length** of $\overrightarrow{AB}$ is the length of the segment $AB$: $|\overrightarrow{AB}|=AB$.
- The **zero vector** $\vec{0}$ has its initial point equal to its terminal point, for example $\overrightarrow{AA}$; its length is $0$.
- The **line of action** of a vector $\overrightarrow{AB}$ (other than $\vec{0}$) is the line $AB$.
:::

:::definition Collinear, same direction, equal, opposite
- Two non-zero vectors are **collinear** if their lines of action are parallel or coincide. Collinear vectors point either in the **same direction** or in **opposite directions**.
- Two vectors are **equal** if they have the same direction and the same length.
- The **opposite vector** of $\vec{a}$, written $-\vec{a}$, has the same length as $\vec{a}$ and the opposite direction. In particular $\overrightarrow{BA}=-\overrightarrow{AB}$.
- Convention: $\vec{0}$ is collinear with, and has the same direction as, every vector; all zero vectors are equal.
:::

One thing to watch: "collinear" only says that two vectors lie along parallel lines; it does not say they point the same way. To be equal, two vectors need both conditions: same direction **and** same length.

:::theorem Parallelograms and equal vectors
For four points $A$, $B$, $C$, $D$ that do not all lie on one line: $ABCD$ is a parallelogram $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$.
:::

### 2. Sum and difference of two vectors

:::theorem Rules for adding and subtracting
- **Triangle rule:** for any three points $A$, $B$, $C$: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- **Parallelogram rule:** if $ABCD$ is a parallelogram then $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.
- **Difference:** $\vec{a}-\vec{b}=\vec{a}+(-\vec{b})$; **subtraction rule:** for any three points $O$, $A$, $B$: $\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$.
:::

The triangle rule is easy to remember if you think of two legs of a journey: go from $A$ to $B$, then from $B$ to $C$, and the result is going from $A$ to $C$. The condition is that the second vector starts where the first one ends. The subtraction rule is the other way round: the two vectors **start at the same point**, and the difference goes from the end of the vector being subtracted to the end of the other one.

| Property of addition | In symbols |
|---|---|
| Commutative | $\vec{a}+\vec{b}=\vec{b}+\vec{a}$ |
| Associative | $(\vec{a}+\vec{b})+\vec{c}=\vec{a}+(\vec{b}+\vec{c})$ |
| Adding the zero vector | $\vec{a}+\vec{0}=\vec{0}+\vec{a}=\vec{a}$ |
| Adding the opposite vector | $\vec{a}+(-\vec{a})=\vec{0}$ |

:::theorem Midpoint and centroid
- $I$ is the midpoint of segment $AB$ $\Leftrightarrow\overrightarrow{IA}+\overrightarrow{IB}=\vec{0}$.
- $G$ is the centroid of triangle $ABC$ $\Leftrightarrow\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.
:::

### 3. Multiplying a vector by a number

:::definition Product of a number and a vector
Let $k\neq0$ be a number and $\vec{a}\neq\vec{0}$. The product $k\vec{a}$ is the vector with the same direction as $\vec{a}$ if $k>0$, the opposite direction if $k<0$, and length $|k\vec{a}|=|k|\cdot|\vec{a}|$. By convention $0\vec{a}=\vec{0}$ and $k\vec{0}=\vec{0}$.
:::

For all vectors $\vec{a}$, $\vec{b}$ and numbers $h$, $k$, this product behaves like ordinary multiplication:
$$k(\vec{a}+\vec{b})=k\vec{a}+k\vec{b},\qquad (h+k)\vec{a}=h\vec{a}+k\vec{a},\qquad h(k\vec{a})=(hk)\vec{a},\qquad 1\vec{a}=\vec{a},\quad(-1)\vec{a}=-\vec{a}.$$

:::theorem Collinear vectors and collinear points
- Let $\vec{a}\neq\vec{0}$. A vector $\vec{b}$ is collinear with $\vec{a}$ $\Leftrightarrow$ there is a number $k$ with $\vec{b}=k\vec{a}$.
- Three distinct points $A$, $B$, $C$ are collinear $\Leftrightarrow$ there is a number $k$ with $\overrightarrow{AC}=k\overrightarrow{AB}$.
:::

:::theorem Midpoint and centroid with any point
For every point $M$:
- if $I$ is the midpoint of $AB$ then $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$;
- if $G$ is the centroid of triangle $ABC$ then $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$.
:::

Why? Insert the point $I$: $\overrightarrow{MA}+\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})+(\overrightarrow{MI}+\overrightarrow{IB})=2\overrightarrow{MI}+\vec{0}$. The centroid works in exactly the same way. These two identities are very useful for collapsing a sum of several vectors into a single vector.

:::theorem Writing a vector in terms of two non-collinear vectors
If $\vec{a}$ and $\vec{b}$ are not collinear, then every vector $\vec{x}$ can be written in **exactly one way** as $\vec{x}=h\vec{a}+k\vec{b}$.
:::

The words "exactly one way" are the key to many problems: if $h\vec{a}+k\vec{b}=h'\vec{a}+k'\vec{b}$ then $h=h'$ and $k=k'$, just like comparing coefficients.

### 4. Vectors in the coordinate plane

In the coordinate plane $Oxy$, let $\vec{i}$ and $\vec{j}$ be the unit vectors along the two axes. If $\vec{a}=x\vec{i}+y\vec{j}$ we write $\vec{a}=(x, y)$. The coordinates of a point $M$ are the coordinates of the vector $\overrightarrow{OM}$.

Let $\vec{a}=(x_1, y_1)$, $\vec{b}=(x_2, y_2)$, a number $k$ and points $A(x_A, y_A)$, $B(x_B, y_B)$, $C(x_C, y_C)$.

| Idea | Formula |
|---|---|
| Equal vectors | $\vec{a}=\vec{b}\Leftrightarrow x_1=x_2$ and $y_1=y_2$ |
| Sum, difference | $\vec{a}\pm\vec{b}=(x_1\pm x_2,\ y_1\pm y_2)$ |
| Product with a number | $k\vec{a}=(kx_1,\ ky_1)$ |
| Coordinates of $\overrightarrow{AB}$ | $\overrightarrow{AB}=(x_B-x_A,\ y_B-y_A)$ (end minus start) |
| Length of a vector | $\lvert\vec{a}\rvert=\sqrt{x_1^2+y_1^2}$ |
| Distance between two points | $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ |
| Midpoint $I$ of $AB$ | $I\left(\dfrac{x_A+x_B}{2},\ \dfrac{y_A+y_B}{2}\right)$ |
| Centroid $G$ of triangle $ABC$ | $G\left(\dfrac{x_A+x_B+x_C}{3},\ \dfrac{y_A+y_B+y_C}{3}\right)$ |
| Collinear vectors | $\vec{a}$, $\vec{b}$ collinear $\Leftrightarrow x_1y_2-x_2y_1=0$ |

The product form $x_1y_2-x_2y_1=0$ of the collinearity test is safer than the ratio form $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}$, because the ratio breaks down when a coordinate is $0$.

### 5. The scalar product of two vectors

:::definition Angle between two vectors
Let $\vec{a}$, $\vec{b}$ be non-zero vectors. From any point $O$ draw $\overrightarrow{OA}=\vec{a}$ and $\overrightarrow{OB}=\vec{b}$. The angle $\angle AOB$ is the angle between the two vectors, written $(\vec{a}, \vec{b})$, with $0^\circ\le(\vec{a}, \vec{b})\le180^\circ$. If $(\vec{a}, \vec{b})=90^\circ$ the vectors are **perpendicular**, written $\vec{a}\perp\vec{b}$.
:::

The two vectors must **start at the same point** before you read off the angle. In triangle $ABC$, the angle between $\overrightarrow{AB}$ and $\overrightarrow{AC}$ is $\angle A$, but the angle between $\overrightarrow{AB}$ and $\overrightarrow{BC}$ is $180^\circ-\angle B$.

:::definition Scalar product
$$\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cdot\cos(\vec{a}, \vec{b}).$$
If $\vec{a}=\vec{0}$ or $\vec{b}=\vec{0}$ then $\vec{a}\cdot\vec{b}=0$. The scalar product is a **number**. In particular $\vec{a}\cdot\vec{a}=\vec{a}^{\,2}=|\vec{a}|^2$.
:::

For two non-zero vectors, the sign of the scalar product is the sign of the cosine:

| Angle $(\vec{a}, \vec{b})$ | $0^\circ\le\alpha<90^\circ$ | $\alpha=90^\circ$ | $90^\circ<\alpha\le180^\circ$ |
|---|---|---|---|
| $\cos\alpha$ | positive | $0$ | negative |
| $\vec{a}\cdot\vec{b}$ | $>0$ | $=0$ | $<0$ |

:::theorem Properties and identities
For all vectors $\vec{a}$, $\vec{b}$, $\vec{c}$ and every number $k$:
- $\vec{a}\cdot\vec{b}=\vec{b}\cdot\vec{a}$; $\quad\vec{a}\cdot(\vec{b}+\vec{c})=\vec{a}\cdot\vec{b}+\vec{a}\cdot\vec{c}$; $\quad(k\vec{a})\cdot\vec{b}=k(\vec{a}\cdot\vec{b})$.
- $(\vec{a}\pm\vec{b})^2=|\vec{a}|^2\pm2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2$; $\quad(\vec{a}+\vec{b})\cdot(\vec{a}-\vec{b})=|\vec{a}|^2-|\vec{b}|^2$.
- For non-zero $\vec{a}$, $\vec{b}$: $\vec{a}\perp\vec{b}\Leftrightarrow\vec{a}\cdot\vec{b}=0$.
:::

:::theorem The scalar product in coordinates
For $\vec{a}=(x_1, y_1)$ and $\vec{b}=(x_2, y_2)$:
$$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2,\qquad \vec{a}\perp\vec{b}\Leftrightarrow x_1x_2+y_1y_2=0,$$
$$\cos(\vec{a}, \vec{b})=\dfrac{x_1x_2+y_1y_2}{\sqrt{x_1^2+y_1^2}\cdot\sqrt{x_2^2+y_2^2}}\quad(\vec{a}, \vec{b}\neq\vec{0}).$$
:::

The coordinate formula comes from expanding $(x_1\vec{i}+y_1\vec{j})\cdot(x_2\vec{i}+y_2\vec{j})$, using $\vec{i}^{\,2}=\vec{j}^{\,2}=1$ and $\vec{i}\cdot\vec{j}=0$.

### 6. Vectors in physics

| Quantity | How to compute it with vectors |
|---|---|
| Resultant of $\vec{F_1}$, $\vec{F_2}$ | $\vec{F}=\vec{F_1}+\vec{F_2}$, $\lvert\vec{F}\rvert^2=\lvert\vec{F_1}\rvert^2+2\,\vec{F_1}\cdot\vec{F_2}+\lvert\vec{F_2}\rvert^2$ |
| Object at rest under three forces | $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$ |
| Actual velocity of a boat | $\vec{v}=\vec{v}_{\text{boat}}+\vec{v}_{\text{water}}$ |
| Work done by $\vec{F}$ over a displacement $\vec{d}$ | $W=\vec{F}\cdot\vec{d}=\lvert\vec{F}\rvert\cdot\lvert\vec{d}\rvert\cdot\cos(\vec{F}, \vec{d})$ |

## Common problem types

### Type 1. Identifying vectors; collinear, same-direction and equal vectors

**Method.**
1. Use the properties of the figure (parallel sides, midpoints, parallelograms) to find segments that are parallel or lie on the same line.
2. Equal vectors: check both conditions, same direction and same length; the fact "$ABCD$ is a parallelogram $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$" is often the quickest route.
3. Opposite vectors: same length, opposite directions.

:::example Vectors in a parallelogram
Let $ABCD$ be a parallelogram with centre $O$. Let $M$ and $N$ be the midpoints of $AB$ and $CD$ respectively. Consider the vectors whose initial and terminal points are two of the seven points $A$, $B$, $C$, $D$, $O$, $M$, $N$.

a) Find the vectors equal to $\overrightarrow{AM}$.

b) Find the vectors opposite to $\overrightarrow{MN}$.

**Solution.**
a) Since $M$ is the midpoint of $AB$, $\overrightarrow{MB}$ has the same direction as $\overrightarrow{AM}$ and $MB=AM$, so $\overrightarrow{MB}=\overrightarrow{AM}$.

Since $ABCD$ is a parallelogram, $DC\parallel AB$ and $DC=AB$, and the vectors $\overrightarrow{DC}$ and $\overrightarrow{AB}$ have the same direction. As $N$ is the midpoint of $DC$, the vectors $\overrightarrow{DN}$ and $\overrightarrow{NC}$ have the same direction as $\overrightarrow{AM}$, and $DN=NC=\dfrac12DC=\dfrac12AB=AM$. Hence $\overrightarrow{DN}=\overrightarrow{NC}=\overrightarrow{AM}$.

Apart from these three, no pair of the seven points gives a vector that has both the direction of $\overrightarrow{AM}$ and length $AM$.

b) From part a), $\overrightarrow{AM}=\overrightarrow{DN}$, so $AMND$ is a parallelogram. Hence $\overrightarrow{MN}=\overrightarrow{AD}$.

A vector opposite to $\overrightarrow{MN}$ must have length $AD$ and the direction opposite to $\overrightarrow{AD}$. Among the seven points, these vectors are $\overrightarrow{NM}$, $\overrightarrow{DA}$ and $\overrightarrow{CB}$ (because $\overrightarrow{CB}=-\overrightarrow{BC}=-\overrightarrow{AD}$). The vectors $\overrightarrow{NO}$ and $\overrightarrow{OM}$ also point opposite to $\overrightarrow{MN}$, but they are only half as long, since $O$ is the midpoint of $MN$.

So a) the vectors equal to $\overrightarrow{AM}$ are $\overrightarrow{MB}$, $\overrightarrow{DN}$, $\overrightarrow{NC}$; b) the vectors opposite to $\overrightarrow{MN}$ are $\overrightarrow{NM}$, $\overrightarrow{DA}$, $\overrightarrow{CB}$.
:::

:::warning Collinear is not the same as equal
In a parallelogram $ABCD$, the vectors $\overrightarrow{AB}$ and $\overrightarrow{CD}$ have the same length and are collinear, but they point in **opposite directions**, so $\overrightarrow{AB}=-\overrightarrow{CD}$, not $\overrightarrow{AB}=\overrightarrow{CD}$. Read the order of the letters: parallelogram $ABCD$ gives $\overrightarrow{AB}=\overrightarrow{DC}$.
:::

### Type 2. Proving vector identities and simplifying vector expressions

**Method.**
1. Transform one side into the other, or transform the identity into one that is clearly true.
2. Use the triangle rule to "insert a point": $\overrightarrow{AB}=\overrightarrow{AX}+\overrightarrow{XB}$; use the subtraction rule to combine two vectors with the same initial point.
3. With midpoints and centroids, use $\overrightarrow{IA}+\overrightarrow{IB}=\vec{0}$, $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$, or the identities with an arbitrary point $M$.

:::example Inserting a point
Let $A$, $B$, $C$, $D$ be any four points. Prove that $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$.

**Solution.** The right-hand side contains $\overrightarrow{AD}$, so we insert the point $D$ into $\overrightarrow{AB}$. By the triangle rule, $\overrightarrow{AB}=\overrightarrow{AD}+\overrightarrow{DB}$.

Therefore
$$\begin{aligned}
\overrightarrow{AB}+\overrightarrow{CD}&=\overrightarrow{AD}+\overrightarrow{DB}+\overrightarrow{CD}\\
&=\overrightarrow{AD}+\left(\overrightarrow{CD}+\overrightarrow{DB}\right)\\
&=\overrightarrow{AD}+\overrightarrow{CB}.
\end{aligned}$$
In the last step we used the triangle rule $\overrightarrow{CD}+\overrightarrow{DB}=\overrightarrow{CB}$.

So $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$ for any four points.
:::

:::warning The subtraction rule: order of the points
$\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$, not $\overrightarrow{AB}$. A quick check: $\overrightarrow{OB}+\overrightarrow{BA}=\overrightarrow{OA}$ by the triangle rule. Also, the subtraction rule only applies when the two vectors **start at the same point**; for $\overrightarrow{AB}-\overrightarrow{CB}$, rewrite it as $\overrightarrow{AB}+\overrightarrow{BC}$.
:::

### Type 3. Lengths of sums and differences

**Method.**
1. Use the addition and subtraction rules, the midpoint and centroid identities to turn the expression into **one** vector $\overrightarrow{XY}$.
2. Find the length $XY$ using triangle facts (Pythagoras' theorem, the height of an equilateral triangle, the cosine rule, and so on).
3. If you cannot collapse it into one vector, square it and use the scalar product (see Type 6).

:::example In an equilateral triangle
Triangle $ABC$ is equilateral with side $6$ and centroid $G$. Find the length of each of the following vectors:

a) $\overrightarrow{AB}+\overrightarrow{AC}$;

b) $\overrightarrow{AB}-\overrightarrow{AC}$;

c) $\overrightarrow{GA}+\overrightarrow{GB}-\overrightarrow{GC}$.

**Solution.** Let $M$ be the midpoint of $BC$. Since triangle $ABC$ is equilateral with side $6$, the median $AM$ is also an altitude, and
$$AM=\frac{6\sqrt3}{2}=3\sqrt3.$$

a) By the midpoint identity, $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$. Hence
$$\left|\overrightarrow{AB}+\overrightarrow{AC}\right|=2AM=6\sqrt3.$$

b) By the subtraction rule, $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$, so $\left|\overrightarrow{AB}-\overrightarrow{AC}\right|=CB=6$.

c) Since $G$ is the centroid, $\overrightarrow{GA}+\overrightarrow{GB}=-\overrightarrow{GC}$. Therefore
$$\overrightarrow{GA}+\overrightarrow{GB}-\overrightarrow{GC}=-2\overrightarrow{GC}.$$
The centroid lies on each median, two thirds of the way from the vertex; the median from $C$ also has length $3\sqrt3$, so $GC=\dfrac23\cdot3\sqrt3=2\sqrt3$. The required length is therefore $2GC=4\sqrt3$.

So the three lengths are $6\sqrt3$, $6$ and $4\sqrt3$.
:::

:::warning The length of a sum is not the sum of the lengths
$\left|\overrightarrow{AB}+\overrightarrow{AC}\right|$ is not $AB+AC=12$. In the example above it is $6\sqrt3\approx10.39$. In general $|\vec{a}+\vec{b}|\le|\vec{a}|+|\vec{b}|$, with equality only when the two vectors have the same direction.
:::

### Type 4. Writing a vector in terms of two others; proving that three points are collinear

**Method.**
1. Choose two non-collinear vectors as a "base", usually two sides from one vertex, such as $\overrightarrow{AB}$ and $\overrightarrow{AC}$.
2. Use the triangle rule, the given ratios of lengths and the midpoint and centroid identities to write each vector you need as $h\overrightarrow{AB}+k\overrightarrow{AC}$.
3. To prove that $X$, $Y$, $Z$ are collinear, find a number $t$ with $\overrightarrow{XZ}=t\overrightarrow{XY}$.

:::example In terms of two sides
In triangle $ABC$, the point $M$ lies on side $BC$ with $MB=2MC$. Write $\overrightarrow{AM}$ in terms of $\overrightarrow{AB}$ and $\overrightarrow{AC}$.

**Solution.** Since $M$ lies on side $BC$ and $MB=2MC$, we have $BM=\dfrac23BC$, and $\overrightarrow{BM}$ has the same direction as $\overrightarrow{BC}$. Hence $\overrightarrow{BM}=\dfrac23\overrightarrow{BC}$.

By the triangle rule and the subtraction rule,
$$\begin{aligned}
\overrightarrow{AM}&=\overrightarrow{AB}+\overrightarrow{BM}=\overrightarrow{AB}+\frac23\overrightarrow{BC}\\
&=\overrightarrow{AB}+\frac23\left(\overrightarrow{AC}-\overrightarrow{AB}\right)\\
&=\frac13\overrightarrow{AB}+\frac23\overrightarrow{AC}.
\end{aligned}$$

So $\overrightarrow{AM}=\dfrac13\overrightarrow{AB}+\dfrac23\overrightarrow{AC}$.
:::

There is a pattern worth remembering here: the closer $M$ is to $C$, the larger the coefficient of $\overrightarrow{AC}$, and the two coefficients always add up to $1$.

:::example Three collinear points
Triangle $ABC$ has centroid $G$. The point $M$ lies on side $AB$ with $AM=3MB$, and the point $N$ lies on side $AC$ with $2AN=3NC$. Prove that $M$, $G$, $N$ are collinear.

**Solution.** Let $\vec{b}=\overrightarrow{AB}$ and $\vec{c}=\overrightarrow{AC}$; these two vectors are not collinear.

Since $M$ lies on side $AB$ and $AM=3MB$, we have $AM=\dfrac34AB$, so $\overrightarrow{AM}=\dfrac34\vec{b}$. Since $N$ lies on side $AC$ and $2AN=3NC$, we have $AN=\dfrac35AC$, so $\overrightarrow{AN}=\dfrac35\vec{c}$.

Since $G$ is the centroid of triangle $ABC$, the centroid identity with the point $A$ gives
$$\overrightarrow{AA}+\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG},\quad\text{so}\quad\overrightarrow{AG}=\frac13\vec{b}+\frac13\vec{c}.$$

We compute
$$\overrightarrow{GM}=\overrightarrow{AM}-\overrightarrow{AG}=\frac34\vec{b}-\frac13\vec{b}-\frac13\vec{c}=\frac{5}{12}\vec{b}-\frac13\vec{c},$$
$$\overrightarrow{GN}=\overrightarrow{AN}-\overrightarrow{AG}=\frac35\vec{c}-\frac13\vec{b}-\frac13\vec{c}=-\frac13\vec{b}+\frac{4}{15}\vec{c}.$$

Now
$$-\frac45\overrightarrow{GM}=-\frac45\cdot\frac{5}{12}\vec{b}+\frac45\cdot\frac13\vec{c}=-\frac13\vec{b}+\frac{4}{15}\vec{c}=\overrightarrow{GN}.$$
Hence $\overrightarrow{GN}=-\dfrac45\overrightarrow{GM}$, so $\overrightarrow{GM}$ and $\overrightarrow{GN}$ are collinear.

So $M$, $G$, $N$ are collinear (and $G$ lies between $M$ and $N$, because the coefficient is negative).
:::

:::warning Turning a ratio into a vector
"$AM=3MB$" is a statement about lengths. To write it with vectors you must decide the direction: $M$ lies between $A$ and $B$, so $\overrightarrow{AM}=3\overrightarrow{MB}$ and $\overrightarrow{AM}=\dfrac34\overrightarrow{AB}$. Many students write $\overrightarrow{AM}=\dfrac13\overrightarrow{AB}$ after a hurried look at the ratio $3:1$.
:::

### Type 5. Coordinates of vectors and points

**Method.**
1. Coordinates of a vector: $\overrightarrow{AB}=(x_B-x_A,\ y_B-y_A)$; add, subtract and multiply by a number coordinate by coordinate.
2. Midpoint, centroid: take the mean of the coordinates.
3. Fourth vertex $D$ of a parallelogram $ABCD$: solve $\overrightarrow{AB}=\overrightarrow{DC}$.
4. Collinear points, points dividing a segment: call the unknown point $(x, y)$, write the condition with vectors, then turn it into coordinates.

:::example A triangle and a parallelogram
In the coordinate plane $Oxy$, consider the points $A(-1, 2)$, $B(3, 4)$, $C(4, -3)$.

a) Prove that $A$, $B$, $C$ are the vertices of a triangle.

b) Find the centroid $G$ of triangle $ABC$ and the length of side $BC$.

c) Find the point $D$ such that $ABCD$ is a parallelogram.

**Solution.**
a) We have $\overrightarrow{AB}=(4, 2)$ and $\overrightarrow{AC}=(5, -5)$. Consider
$$4\cdot(-5)-5\cdot2=-30\neq0,$$
so $\overrightarrow{AB}$ and $\overrightarrow{AC}$ are not collinear. Hence $A$, $B$, $C$ are not on one line, so they are the vertices of a triangle.

b) The centroid has coordinates
$$x_G=\frac{-1+3+4}{3}=2,\qquad y_G=\frac{2+4+(-3)}{3}=1.$$
We have $\overrightarrow{BC}=(1, -7)$, so $BC=\sqrt{1^2+(-7)^2}=\sqrt{50}=5\sqrt2$.

c) Let $D(x, y)$. Then $\overrightarrow{DC}=(4-x, -3-y)$. Since $A$, $B$, $C$ are not collinear, $ABCD$ is a parallelogram if and only if $\overrightarrow{AB}=\overrightarrow{DC}$, that is
$$\begin{cases}4-x=4\\-3-y=2\end{cases}\Leftrightarrow\begin{cases}x=0\\y=-5.\end{cases}$$

So a) $A$, $B$, $C$ are the vertices of a triangle; b) $G(2, 1)$ and $BC=5\sqrt2$; c) $D(0, -5)$.
:::

:::example A collinear point and a dividing point
Consider the points $A(1, -2)$ and $B(4, 4)$.

a) Find the point $M$ on the $x$-axis such that $A$, $B$, $M$ are collinear.

b) Find the point $N$ such that $\overrightarrow{NA}=-2\overrightarrow{NB}$.

**Solution.**
a) Since $M$ lies on the $x$-axis, let $M(x, 0)$. We have $\overrightarrow{AB}=(3, 6)$ and $\overrightarrow{AM}=(x-1, 2)$. The points $A$, $B$, $M$ are collinear when $\overrightarrow{AB}$ and $\overrightarrow{AM}$ are collinear, that is
$$3\cdot2-6(x-1)=0\Leftrightarrow12-6x=0\Leftrightarrow x=2.$$

b) Let $N(x, y)$. We have $\overrightarrow{NA}=(1-x, -2-y)$ and $\overrightarrow{NB}=(4-x, 4-y)$. The condition $\overrightarrow{NA}=-2\overrightarrow{NB}$ gives
$$\begin{cases}1-x=-2(4-x)\\-2-y=-2(4-y)\end{cases}\Leftrightarrow\begin{cases}3x=9\\3y=6\end{cases}\Leftrightarrow\begin{cases}x=3\\y=2.\end{cases}$$

Check: $\overrightarrow{NA}=(-2, -4)$ and $\overrightarrow{NB}=(1, 2)$, so indeed $\overrightarrow{NA}=-2\overrightarrow{NB}$.

So a) $M(2, 0)$; b) $N(3, 2)$.
:::

:::warning Parallelogram $ABCD$, not $ABDC$
The order of the vertices decides the equation: $ABCD$ is a parallelogram when $\overrightarrow{AB}=\overrightarrow{DC}$. If you write $\overrightarrow{AB}=\overrightarrow{CD}$ by mistake, you find the vertex of the parallelogram $ABDC$, a completely different point.
:::

### Type 6. Scalar products, angles between vectors, lengths

**Method.**
1. Lengths and angle known: use the definition $\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cos(\vec{a}, \vec{b})$, remembering to place the two vectors at the same initial point.
2. Coordinates known: use $x_1x_2+y_1y_2$ and the cosine formula for the angle.
3. Length of a complicated vector: square it, expand as you would an algebraic identity, then take the square root.

:::example A side and a median
In triangle $ABC$, $AB=4$, $AC=6$ and $\angle BAC=120^\circ$. Let $M$ be the midpoint of $BC$.

a) Find $\overrightarrow{AB}\cdot\overrightarrow{AC}$.

b) Find the lengths $BC$ and $AM$.

**Solution.**
a) The vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ both start at $A$, so the angle between them is $\angle BAC=120^\circ$. Hence
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\cdot6\cdot\cos120^\circ=24\cdot\left(-\frac12\right)=-12.$$

b) By the subtraction rule, $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$. Squaring both sides gives
$$BC^2=AC^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AC}+AB^2=36-2\cdot(-12)+16=76.$$
Hence $BC=\sqrt{76}=2\sqrt{19}$.

Since $M$ is the midpoint of $BC$, $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$. Therefore
$$AM^2=\frac14\left(AB^2+2\,\overrightarrow{AB}\cdot\overrightarrow{AC}+AC^2\right)=\frac14(16-24+36)=7,$$
so $AM=\sqrt7$.

So $\overrightarrow{AB}\cdot\overrightarrow{AC}=-12$, $BC=2\sqrt{19}$ and $AM=\sqrt7$.
:::

:::example An angle and an area from coordinates
In the coordinate plane $Oxy$, triangle $ABC$ has vertices $A(1, 1)$, $B(4, 2)$, $C(-1, 2)$.

a) Find $\overrightarrow{AB}\cdot\overrightarrow{AC}$ and the size of $\angle BAC$.

b) Find the length $BC$ and the area of triangle $ABC$.

**Solution.**
a) We have $\overrightarrow{AB}=(3, 1)$ and $\overrightarrow{AC}=(-2, 1)$. Hence
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot(-2)+1\cdot1=-5,\qquad AB=\sqrt{10},\qquad AC=\sqrt5.$$
Therefore
$$\cos\angle BAC=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB\cdot AC}=\frac{-5}{\sqrt{10}\cdot\sqrt5}=\frac{-5}{5\sqrt2}=-\frac{\sqrt2}{2},$$
so $\angle BAC=135^\circ$.

b) We have $\overrightarrow{BC}=(-5, 0)$, so $BC=5$.

The area of the triangle is
$$S=\frac12\,AB\cdot AC\cdot\sin\angle BAC=\frac12\cdot\sqrt{10}\cdot\sqrt5\cdot\frac{\sqrt2}{2}=\frac12\cdot5\sqrt2\cdot\frac{\sqrt2}{2}=\frac52.$$

So $\overrightarrow{AB}\cdot\overrightarrow{AC}=-5$, $\angle BAC=135^\circ$, $BC=5$ and the area of triangle $ABC$ is $\dfrac52$.
:::

:::warning Vectors placed nose to tail
In triangle $ABC$, the angle between $\overrightarrow{AB}$ and $\overrightarrow{BC}$ is **not** $\angle ABC$ but $180^\circ-\angle ABC$. If you want to use the angle $B$ of the triangle, write $\overrightarrow{AB}\cdot\overrightarrow{BC}=-\overrightarrow{BA}\cdot\overrightarrow{BC}$.
:::

### Type 7. Finding points in the coordinate plane

**Method.**
1. Call the unknown point $(x, y)$; if it lies on an axis, one coordinate is already known, for example $M(x, 0)$ or $N(0, y)$.
2. Translate each geometric condition into vectors: perpendicular means the scalar product is $0$; collinear means two vectors are collinear; equal vectors means equal coordinates.
3. Solve the system and check it against the conditions of the problem (the point must lie on a side, be different from the vertices, and so on).

:::example Orthocentre and foot of an altitude
In the coordinate plane $Oxy$, triangle $ABC$ has vertices $A(-1, 4)$, $B(-3, -2)$, $C(3, 0)$.

a) Find the orthocentre $H$ of triangle $ABC$.

b) Find the foot $K$ of the altitude from $B$ in triangle $ABC$.

**Solution.**
a) Let $H(x, y)$. We have
$$\overrightarrow{AH}=(x+1, y-4),\quad\overrightarrow{BC}=(6, 2),\quad\overrightarrow{BH}=(x+3, y+2),\quad\overrightarrow{AC}=(4, -4).$$
$H$ is the orthocentre when $AH\perp BC$ and $BH\perp AC$, that is
$$\begin{cases}6(x+1)+2(y-4)=0\\4(x+3)-4(y+2)=0\end{cases}\Leftrightarrow\begin{cases}3x+y=1\\x-y=-1\end{cases}\Leftrightarrow\begin{cases}x=0\\y=1.\end{cases}$$

b) The point $K$ lies on the line $AC$, so $\overrightarrow{AK}$ is collinear with $\overrightarrow{AC}$; let $\overrightarrow{AK}=t\overrightarrow{AC}=(4t, -4t)$, so $K(-1+4t, 4-4t)$. Then
$$\overrightarrow{BK}=(2+4t, 6-4t).$$
$BK\perp AC$ when
$$4(2+4t)-4(6-4t)=0\Leftrightarrow32t-16=0\Leftrightarrow t=\frac12.$$
Hence $K(1, 2)$. This is the midpoint of $AC$, which makes sense because $BA=BC=\sqrt{40}$, so the triangle is isosceles at $B$.

So $H(0, 1)$ and $K(1, 2)$.
:::

### Type 8. Real-life applications: resultant forces and work

**Method.**
1. Represent each force, velocity or displacement by a vector; identify the magnitudes and the angles between them.
2. A resultant force or an actual velocity is a **sum** of vectors; find its magnitude by squaring.
3. The work done by a force is the **scalar product** of the force vector and the displacement vector.
4. Give the answer with units, rounded as asked.

:::example The resultant of two forces
Two people pull a boat to the bank with two ropes. Their pulls are $\vec{F_1}$ and $\vec{F_2}$ with $|\vec{F_1}|=30$ N, $|\vec{F_2}|=40$ N, and the angle between the ropes is $60^\circ$. Find the magnitude of the resultant force (to one decimal place, in newtons) and the angle between the resultant and $\vec{F_1}$ (to one decimal place, in degrees).

**Solution.** The resultant is $\vec{F}=\vec{F_1}+\vec{F_2}$. We have
$$\vec{F_1}\cdot\vec{F_2}=30\cdot40\cdot\cos60^\circ=600.$$

Squaring gives
$$|\vec{F}|^2=|\vec{F_1}|^2+2\,\vec{F_1}\cdot\vec{F_2}+|\vec{F_2}|^2=900+1200+1600=3700,$$
so $|\vec{F}|=\sqrt{3700}=10\sqrt{37}\approx60.8$ (N).

For the angle, we compute
$$\vec{F}\cdot\vec{F_1}=|\vec{F_1}|^2+\vec{F_2}\cdot\vec{F_1}=900+600=1500,$$
$$\cos(\vec{F}, \vec{F_1})=\frac{1500}{10\sqrt{37}\cdot30}=\frac{5}{\sqrt{37}}\approx0.822,$$
so $(\vec{F}, \vec{F_1})\approx34.7^\circ$.

So the resultant force has magnitude about $60.8$ N and makes an angle of about $34.7^\circ$ with $\vec{F_1}$.
:::

:::example Work done pulling a suitcase
A passenger pulls a suitcase along a station platform with a force of magnitude $40$ N; the handle makes an angle of $45^\circ$ with the horizontal. The suitcase moves $25$ m in a straight horizontal line. Find the work done by the pull (to the nearest joule).

**Solution.** Let $\vec{F}$ be the pulling force and $\vec{d}$ the displacement of the suitcase. We have $|\vec{F}|=40$ N, $|\vec{d}|=25$ m and $(\vec{F}, \vec{d})=45^\circ$.

The work done by the pull is
$$W=\vec{F}\cdot\vec{d}=40\cdot25\cdot\cos45^\circ=1000\cdot\frac{\sqrt2}{2}=500\sqrt2\approx707\ \text{(J)}.$$

So the work done by the pull is about $707$ J.
:::

:::warning Work is not force times distance
Only when the force points along the motion is the work equal to $|\vec{F}|\cdot|\vec{d}|$. If you pull at an angle $\alpha$ you must multiply by $\cos\alpha$; if $\alpha>90^\circ$ (a resisting force) the work is negative.
:::

## Practice

### Basic

:::exercise
Let $ABCD$ be a rhombus with centre $O$. Decide whether each statement is true or false.

a) $\overrightarrow{AB}=\overrightarrow{DC}$.

b) $\overrightarrow{OA}=\overrightarrow{OC}$.

c) $\left|\overrightarrow{AB}\right|=\left|\overrightarrow{BC}\right|$.

d) The vectors $\overrightarrow{AB}$ and $\overrightarrow{CD}$ have the same direction.

::hint
**What you need:** a rhombus is a parallelogram with four equal sides; $ABCD$ is a parallelogram $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$; the diagonals bisect each other.

**Steps:**
1. For a) and d), compare the directions of opposite sides.
2. For b), think about where $O$ lies on $AC$.
3. For c), use the four equal sides.

::solution
The rhombus $ABCD$ is a parallelogram with four equal sides, and its diagonals meet at $O$, the midpoint of each.

a) Since $ABCD$ is a parallelogram, $\overrightarrow{AB}=\overrightarrow{DC}$. The statement is **true**.

b) Since $O$ is the midpoint of $AC$, the vectors $\overrightarrow{OA}$ and $\overrightarrow{OC}$ have the same length but opposite directions, so $\overrightarrow{OA}=-\overrightarrow{OC}$. The statement is **false**.

c) A rhombus has $AB=BC$, so $\left|\overrightarrow{AB}\right|=\left|\overrightarrow{BC}\right|$. The statement is **true**.

d) We have $\overrightarrow{CD}=-\overrightarrow{DC}=-\overrightarrow{AB}$, so $\overrightarrow{AB}$ and $\overrightarrow{CD}$ point in opposite directions. The statement is **false**.

So a) is true, b) is false, c) is true, d) is false.

**Answer.** a) True; b) False; c) True; d) False.
:::

:::exercise
Let $A$, $B$, $C$, $D$, $E$ be any five points. Simplify the following vectors:

a) $\vec{u}=\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DE}$;

b) $\vec{v}=\overrightarrow{AC}-\overrightarrow{DC}-\overrightarrow{AB}$.

::hint
**What you need:** the triangle rule $\overrightarrow{XY}+\overrightarrow{YZ}=\overrightarrow{XZ}$; $-\overrightarrow{DC}=\overrightarrow{CD}$; the subtraction rule $\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$.

**Steps:**
1. Part a): apply the triangle rule repeatedly from left to right.
2. Part b): replace $-\overrightarrow{DC}$ by $\overrightarrow{CD}$, add it to $\overrightarrow{AC}$, then use the subtraction rule.

::solution
a) Applying the triangle rule repeatedly,
$$\vec{u}=\left(\overrightarrow{AB}+\overrightarrow{BC}\right)+\overrightarrow{CD}+\overrightarrow{DE}=\overrightarrow{AC}+\overrightarrow{CD}+\overrightarrow{DE}=\overrightarrow{AD}+\overrightarrow{DE}=\overrightarrow{AE}.$$

b) Since $-\overrightarrow{DC}=\overrightarrow{CD}$,
$$\vec{v}=\overrightarrow{AC}+\overrightarrow{CD}-\overrightarrow{AB}=\overrightarrow{AD}-\overrightarrow{AB}.$$
By the subtraction rule, $\overrightarrow{AD}-\overrightarrow{AB}=\overrightarrow{BD}$.

So $\vec{u}=\overrightarrow{AE}$ and $\vec{v}=\overrightarrow{BD}$.

**Answer.** a) $\vec{u}=\overrightarrow{AE}$; b) $\vec{v}=\overrightarrow{BD}$.
:::

:::exercise
In the coordinate plane, let $\vec{a}=(2, -1)$, $\vec{b}=(-3, 4)$ and $\vec{c}=(4, -2)$.

a) Find the coordinates of $3\vec{a}-2\vec{b}$.

b) Find $|\vec{b}|$ and $\vec{a}\cdot\vec{b}$.

c) Are $\vec{a}$ and $\vec{c}$ collinear? If so, do they have the same direction or opposite directions?

::hint
**What you need:** $k\vec{a}=(kx, ky)$; $|\vec{b}|=\sqrt{x^2+y^2}$; $\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2$; if $\vec{c}=k\vec{a}$ with $k>0$, they have the same direction.

**Steps:**
1. Find $3\vec{a}$ and $2\vec{b}$, then subtract coordinate by coordinate.
2. Substitute into the formulas for length and scalar product.
3. Look for a number $k$ with $\vec{c}=k\vec{a}$.

::solution
a) We have $3\vec{a}=(6, -3)$ and $2\vec{b}=(-6, 8)$. Hence
$$3\vec{a}-2\vec{b}=(6-(-6),\ -3-8)=(12, -11).$$

b) We have $|\vec{b}|=\sqrt{(-3)^2+4^2}=\sqrt{25}=5$ and
$$\vec{a}\cdot\vec{b}=2\cdot(-3)+(-1)\cdot4=-6-4=-10.$$

c) Notice that $\vec{c}=(4, -2)=2\cdot(2, -1)=2\vec{a}$. Since $\vec{c}=2\vec{a}$ with $2>0$, the vector $\vec{c}$ is collinear with $\vec{a}$ and has the same direction.

So $3\vec{a}-2\vec{b}=(12, -11)$, $|\vec{b}|=5$, $\vec{a}\cdot\vec{b}=-10$, and $\vec{a}$, $\vec{c}$ have the same direction.

**Answer.** a) $(12, -11)$; b) $|\vec{b}|=5$, $\vec{a}\cdot\vec{b}=-10$; c) collinear, same direction ($\vec{c}=2\vec{a}$).
:::

:::exercise
Let $ABCD$ be a square with side $3$. Find the following scalar products:

a) $\overrightarrow{AB}\cdot\overrightarrow{AC}$;

b) $\overrightarrow{AB}\cdot\overrightarrow{BD}$;

c) $\overrightarrow{AC}\cdot\overrightarrow{BD}$.

::hint
**What you need:** $\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cos(\vec{a}, \vec{b})$; the diagonal of a square with side $3$ has length $3\sqrt2$ and makes $45^\circ$ with a side; the diagonals are perpendicular.

**Steps:**
1. Find the angle between the two vectors, placing them at the same initial point.
2. For b), the angle between $\overrightarrow{AB}$ and $\overrightarrow{BD}$ is $180^\circ-\angle ABD$.

::solution
A square with side $3$ has diagonals $AC=BD=3\sqrt2$; each diagonal makes an angle of $45^\circ$ with a side, and the diagonals are perpendicular.

a) The vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ both start at $A$, and the angle between them is $\angle BAC=45^\circ$. Hence
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot3\sqrt2\cdot\cos45^\circ=9\sqrt2\cdot\frac{\sqrt2}{2}=9.$$

b) We have $\overrightarrow{AB}\cdot\overrightarrow{BD}=-\overrightarrow{BA}\cdot\overrightarrow{BD}$. The vectors $\overrightarrow{BA}$ and $\overrightarrow{BD}$ both start at $B$, and the angle between them is $\angle ABD=45^\circ$. Hence
$$\overrightarrow{AB}\cdot\overrightarrow{BD}=-3\cdot3\sqrt2\cdot\cos45^\circ=-9.$$

c) Since $AC\perp BD$, $\overrightarrow{AC}\cdot\overrightarrow{BD}=0$.

So the scalar products are $9$, $-9$ and $0$.

**Answer.** a) $9$; b) $-9$; c) $0$.
:::

### Applying

:::exercise
Let $ABCD$ be a quadrilateral, and let $M$ and $N$ be the midpoints of $AB$ and $CD$ respectively. Prove that
$$\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}.$$

::hint
**What you need:** the triangle rule; $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$ and $\overrightarrow{NC}+\overrightarrow{ND}=\vec{0}$ because $M$, $N$ are midpoints.

**Steps:**
1. Insert the points $M$ and $N$: $\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MN}+\overrightarrow{NC}$.
2. Do the same for $\overrightarrow{BD}$.
3. Add, and use the midpoint identity.

::solution
By the triangle rule, inserting the points $M$ and $N$,
$$\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MN}+\overrightarrow{NC},\qquad\overrightarrow{BD}=\overrightarrow{BM}+\overrightarrow{MN}+\overrightarrow{ND}.$$

Adding the two equations gives
$$\overrightarrow{AC}+\overrightarrow{BD}=\left(\overrightarrow{AM}+\overrightarrow{BM}\right)+2\overrightarrow{MN}+\left(\overrightarrow{NC}+\overrightarrow{ND}\right).$$

Since $M$ is the midpoint of $AB$, $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$, so $\overrightarrow{AM}+\overrightarrow{BM}=-\left(\overrightarrow{MA}+\overrightarrow{MB}\right)=\vec{0}$. Since $N$ is the midpoint of $CD$, $\overrightarrow{NC}+\overrightarrow{ND}=\vec{0}$.

Therefore $\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}$.

Hence the identity is proved.

**Answer.** Proved: $\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}$.
:::

:::exercise
In triangle $ABC$, let $M$ be the midpoint of $BC$, let $I$ be the midpoint of $AM$, and let $K$ be the point on side $AC$ with $AK=\dfrac13AC$.

a) Write $\overrightarrow{BI}$ and $\overrightarrow{BK}$ in terms of $\overrightarrow{BA}$ and $\overrightarrow{BC}$.

b) Prove that $B$, $I$, $K$ are collinear.

::hint
**What you need:** $\overrightarrow{BI}=\dfrac12\left(\overrightarrow{BA}+\overrightarrow{BM}\right)$ because $I$ is the midpoint of $AM$; three points are collinear when $\overrightarrow{BK}=t\overrightarrow{BI}$.

**Steps:**
1. Write $\overrightarrow{BM}=\dfrac12\overrightarrow{BC}$ and find $\overrightarrow{BI}$.
2. Write $\overrightarrow{BK}=\overrightarrow{BA}+\overrightarrow{AK}$ with $\overrightarrow{AK}=\dfrac13\overrightarrow{AC}=\dfrac13\left(\overrightarrow{BC}-\overrightarrow{BA}\right)$.
3. Compare coefficients to find $t$.

::solution
a) Since $M$ is the midpoint of $BC$, $\overrightarrow{BM}=\dfrac12\overrightarrow{BC}$. Since $I$ is the midpoint of $AM$, the midpoint identity with the point $B$ gives
$$\overrightarrow{BI}=\frac12\left(\overrightarrow{BA}+\overrightarrow{BM}\right)=\frac12\overrightarrow{BA}+\frac14\overrightarrow{BC}.$$

Since $K$ lies on side $AC$ with $AK=\dfrac13AC$, we have $\overrightarrow{AK}=\dfrac13\overrightarrow{AC}=\dfrac13\left(\overrightarrow{BC}-\overrightarrow{BA}\right)$. Therefore
$$\overrightarrow{BK}=\overrightarrow{BA}+\overrightarrow{AK}=\overrightarrow{BA}+\frac13\overrightarrow{BC}-\frac13\overrightarrow{BA}=\frac23\overrightarrow{BA}+\frac13\overrightarrow{BC}.$$

b) We have
$$\frac43\overrightarrow{BI}=\frac43\cdot\frac12\overrightarrow{BA}+\frac43\cdot\frac14\overrightarrow{BC}=\frac23\overrightarrow{BA}+\frac13\overrightarrow{BC}=\overrightarrow{BK}.$$
Hence $\overrightarrow{BK}=\dfrac43\overrightarrow{BI}$, so the vectors $\overrightarrow{BI}$ and $\overrightarrow{BK}$ are collinear.

So $\overrightarrow{BI}=\dfrac12\overrightarrow{BA}+\dfrac14\overrightarrow{BC}$, $\overrightarrow{BK}=\dfrac23\overrightarrow{BA}+\dfrac13\overrightarrow{BC}$, and $B$, $I$, $K$ are collinear.

**Answer.** a) $\overrightarrow{BI}=\dfrac12\overrightarrow{BA}+\dfrac14\overrightarrow{BC}$, $\overrightarrow{BK}=\dfrac23\overrightarrow{BA}+\dfrac13\overrightarrow{BC}$; b) $\overrightarrow{BK}=\dfrac43\overrightarrow{BI}$, so $B$, $I$, $K$ are collinear.
:::

:::exercise
In the coordinate plane $Oxy$, consider the points $A(1, 1)$, $B(4, -1)$, $C(6, 2)$.

a) Find the point $D$ such that $ABCD$ is a parallelogram.

b) Prove that $ABCD$ is a square and find its area.

::hint
**What you need:** $ABCD$ is a parallelogram $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$; a parallelogram with a right angle and two equal adjacent sides is a square.

**Steps:**
1. Check that $A$, $B$, $C$ are not collinear, then solve $\overrightarrow{AB}=\overrightarrow{DC}$.
2. Find $\overrightarrow{AB}\cdot\overrightarrow{AD}$, $AB$ and $AD$.

::solution
a) We have $\overrightarrow{AB}=(3, -2)$ and $\overrightarrow{AC}=(5, 1)$. Since $3\cdot1-5\cdot(-2)=13\neq0$, the points $A$, $B$, $C$ are not collinear.

Let $D(x, y)$; then $\overrightarrow{DC}=(6-x, 2-y)$. $ABCD$ is a parallelogram when $\overrightarrow{AB}=\overrightarrow{DC}$, that is
$$\begin{cases}6-x=3\\2-y=-2\end{cases}\Leftrightarrow\begin{cases}x=3\\y=4.\end{cases}$$
Hence $D(3, 4)$.

b) We have $\overrightarrow{AD}=(2, 3)$. Then
$$\overrightarrow{AB}\cdot\overrightarrow{AD}=3\cdot2+(-2)\cdot3=0,$$
so $AB\perp AD$. Also $AB=\sqrt{3^2+(-2)^2}=\sqrt{13}$ and $AD=\sqrt{2^2+3^2}=\sqrt{13}$, so $AB=AD$.

The parallelogram $ABCD$ has a right angle and two equal adjacent sides, so it is a square. Its area is $AB^2=13$.

So $D(3, 4)$, $ABCD$ is a square, and its area is $13$.

**Answer.** a) $D(3, 4)$; b) a square with area $13$.
:::

:::exercise
Two vectors $\vec{a}$ and $\vec{b}$ satisfy $|\vec{a}|=3$, $|\vec{b}|=2$ and $|\vec{a}+\vec{b}|=\sqrt7$.

a) Find $\vec{a}\cdot\vec{b}$ and the angle between $\vec{a}$ and $\vec{b}$.

b) Find $|2\vec{a}-3\vec{b}|$.

::hint
**What you need:** $|\vec{a}+\vec{b}|^2=|\vec{a}|^2+2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2$; $\cos(\vec{a}, \vec{b})=\dfrac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}$.

**Steps:**
1. Square $|\vec{a}+\vec{b}|$ and substitute to find $\vec{a}\cdot\vec{b}$.
2. Find the cosine, then the angle.
3. Expand $(2\vec{a}-3\vec{b})^2$.

::solution
a) We have
$$|\vec{a}+\vec{b}|^2=|\vec{a}|^2+2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2\Leftrightarrow7=9+2\,\vec{a}\cdot\vec{b}+4\Leftrightarrow\vec{a}\cdot\vec{b}=-3.$$
Hence
$$\cos(\vec{a}, \vec{b})=\frac{-3}{3\cdot2}=-\frac12,$$
so $(\vec{a}, \vec{b})=120^\circ$.

b) We have
$$\begin{aligned}
|2\vec{a}-3\vec{b}|^2&=4|\vec{a}|^2-12\,\vec{a}\cdot\vec{b}+9|\vec{b}|^2\\
&=4\cdot9-12\cdot(-3)+9\cdot4=108.
\end{aligned}$$
Hence $|2\vec{a}-3\vec{b}|=\sqrt{108}=6\sqrt3$.

So $\vec{a}\cdot\vec{b}=-3$, the angle between the vectors is $120^\circ$, and $|2\vec{a}-3\vec{b}|=6\sqrt3$.

**Answer.** a) $\vec{a}\cdot\vec{b}=-3$, $(\vec{a}, \vec{b})=120^\circ$; b) $6\sqrt3$.
:::

:::exercise
In the coordinate plane $Oxy$ (one unit on each axis is one metre), an object moves in a straight line from $A(1, 2)$ to $B(7, 5)$ under a constant force $\vec{F}=(3, 4)$ (in newtons).

a) Find the work done by $\vec{F}$ over this displacement.

b) Find the angle between the force $\vec{F}$ and the direction of motion (to one decimal place, in degrees).

::hint
**What you need:** work $W=\vec{F}\cdot\overrightarrow{AB}$; $\cos(\vec{F}, \overrightarrow{AB})=\dfrac{\vec{F}\cdot\overrightarrow{AB}}{|\vec{F}|\cdot AB}$.

**Steps:**
1. Find the coordinates of the displacement $\overrightarrow{AB}$.
2. Compute the scalar product to get the work.
3. Find $|\vec{F}|$ and $AB$, then the cosine of the angle.

::solution
The displacement of the object is $\overrightarrow{AB}=(6, 3)$.

a) Let $W$ be the work done by $\vec{F}$. We have
$$W=\vec{F}\cdot\overrightarrow{AB}=3\cdot6+4\cdot3=30\ \text{(J)}.$$

b) We have $|\vec{F}|=\sqrt{3^2+4^2}=5$ and $AB=\sqrt{6^2+3^2}=\sqrt{45}=3\sqrt5$. Hence
$$\cos(\vec{F}, \overrightarrow{AB})=\frac{30}{5\cdot3\sqrt5}=\frac{2}{\sqrt5}\approx0.894,$$
so $(\vec{F}, \overrightarrow{AB})\approx26.6^\circ$.

So the work done is $30$ J and the force makes an angle of about $26.6^\circ$ with the direction of motion.

**Answer.** a) $30$ J; b) about $26.6^\circ$.
:::

### Challenge

:::exercise
In the coordinate plane $Oxy$, consider the points $A(1, 4)$, $B(-2, 2)$, $C(4, 3)$. Find the point $M$ on the $x$-axis for which the length of the vector $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}$ is as small as possible, and find this smallest length.

::hint
**What you need:** if $G$ is the centroid of triangle $ABC$, then $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$ for every point $M$.

**Steps:**
1. Check that $A$, $B$, $C$ are not collinear and find the centroid $G$.
2. Reduce the problem to finding $M$ on the $x$-axis with $MG$ as small as possible.
3. Let $M(x, 0)$, write $MG^2$ in terms of $x$ and find its minimum.

::solution
We have $\overrightarrow{AB}=(-3, -2)$, $\overrightarrow{AC}=(3, -1)$ and $(-3)\cdot(-1)-3\cdot(-2)=9\neq0$, so $A$, $B$, $C$ are the vertices of a triangle. Its centroid $G$ has coordinates
$$x_G=\frac{1+(-2)+4}{3}=1,\qquad y_G=\frac{4+2+3}{3}=3.$$

For every point $M$, $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$, so
$$\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|=3MG.$$

Let $M(x, 0)$ be on the $x$-axis. Then $\overrightarrow{MG}=(1-x, 3)$ and
$$MG^2=(1-x)^2+9\ge9,$$
with equality if and only if $x=1$. Hence $MG\ge3$, and the smallest value $MG=3$ occurs at $M(1, 0)$. The smallest length is then $3\cdot3=9$.

So the required point is $M(1, 0)$ and the smallest length is $9$.

**Answer.** $M(1, 0)$; smallest length $9$.
:::

:::exercise
An object is at rest under three forces $\vec{F_1}$, $\vec{F_2}$, $\vec{F_3}$, that is $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$. We know that $|\vec{F_1}|=30$ N, $|\vec{F_2}|=40$ N and $|\vec{F_3}|=50$ N.

a) Find the angle between $\vec{F_1}$ and $\vec{F_2}$.

b) Find the angle between $\vec{F_1}$ and $\vec{F_3}$, and the angle between $\vec{F_2}$ and $\vec{F_3}$ (to one decimal place, in degrees).

::hint
**What you need:** $\vec{F_3}=-(\vec{F_1}+\vec{F_2})$, so $|\vec{F_3}|^2=|\vec{F_1}+\vec{F_2}|^2$; the scalar product and the cosine of an angle.

**Steps:**
1. Square $|\vec{F_1}+\vec{F_2}|=50$ to find $\vec{F_1}\cdot\vec{F_2}$.
2. Compute $\vec{F_1}\cdot\vec{F_3}=-\vec{F_1}\cdot(\vec{F_1}+\vec{F_2})$, and similarly $\vec{F_2}\cdot\vec{F_3}$.
3. Divide by the product of the magnitudes to get the cosines.

::solution
From $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$ we get $\vec{F_3}=-(\vec{F_1}+\vec{F_2})$.

a) Hence $|\vec{F_1}+\vec{F_2}|=|\vec{F_3}|=50$. Squaring gives
$$|\vec{F_1}|^2+2\,\vec{F_1}\cdot\vec{F_2}+|\vec{F_2}|^2=2500\Leftrightarrow900+2\,\vec{F_1}\cdot\vec{F_2}+1600=2500\Leftrightarrow\vec{F_1}\cdot\vec{F_2}=0.$$
Both forces are non-zero, so $\vec{F_1}\perp\vec{F_2}$ and the angle between them is $90^\circ$.

b) We have
$$\vec{F_1}\cdot\vec{F_3}=-\vec{F_1}\cdot(\vec{F_1}+\vec{F_2})=-|\vec{F_1}|^2-\vec{F_1}\cdot\vec{F_2}=-900,$$
$$\cos(\vec{F_1}, \vec{F_3})=\frac{-900}{30\cdot50}=-0.6,$$
so $(\vec{F_1}, \vec{F_3})\approx126.9^\circ$.

Similarly,
$$\vec{F_2}\cdot\vec{F_3}=-\vec{F_1}\cdot\vec{F_2}-|\vec{F_2}|^2=-1600,\qquad\cos(\vec{F_2}, \vec{F_3})=\frac{-1600}{40\cdot50}=-0.8,$$
so $(\vec{F_2}, \vec{F_3})\approx143.1^\circ$.

Check: $90^\circ+126.9^\circ+143.1^\circ=360^\circ$. This makes sense: placed nose to tail, the three force vectors form a triangle (with sides $30$, $40$, $50$), and the three angles between them are the exterior angles of that triangle.

So the angle between $\vec{F_1}$ and $\vec{F_2}$ is $90^\circ$; the angle between $\vec{F_1}$ and $\vec{F_3}$ is about $126.9^\circ$; the angle between $\vec{F_2}$ and $\vec{F_3}$ is about $143.1^\circ$.

**Answer.** a) $90^\circ$; b) about $126.9^\circ$ and $143.1^\circ$.
:::

## A last word

If you take only one thing away from this chapter, let it be this: a vector is an arrow, so every calculation with vectors has to respect direction. The triangle rule needs the arrows nose to tail, the subtraction rule needs a common starting point, and the angle between two vectors needs them to start at the same point; most mistakes in this chapter come from forgetting one of these three. If something still feels shaky, go back to the lessons [Sum and difference of two vectors](lesson:vector-sum-difference), [Multiplying a vector by a number](lesson:scalar-multiplication) or [The scalar product of two vectors](lesson:dot-product). Then come back and redo the practice questions for which you needed the hint the first time. Redoing exactly the problems that tripped you up is the surest way to make the method your own.
