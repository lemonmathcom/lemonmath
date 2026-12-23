---
title: Multiplying a vector by a number
description: Stretch, shrink and reverse vectors with a number, test collinearity, and use midpoint and centroid formulas to solve geometry problems.
minutes: 25
---

:::goals
- Define $k\vec{a}$ and find its direction and length.
- Use the properties of multiplication by a number to simplify vector expressions.
- Use the criteria for collinear vectors and for three collinear points.
- Use $\overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})$ and $\overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})$, and write a vector in terms of two non-collinear vectors.
:::

:::guess
Take a vector $\vec a$ and multiply it by $-2$. Is the new vector longer or shorter than $\vec a$? Same direction or opposite?
::reveal
Twice as long and pointing the **opposite** way. The $2$ tells you how many times longer, and the minus sign turns it round. This multiplication lets the lesson write facts like "$M$ is the midpoint" or "three points lie on a line" as one short vector equation.
:::

Three friends cycle away from the school gate. The first rides $3$ km east. Call her displacement $\vec{a}$. The second rides $6$ km east and the third rides $3$ km west. Can you express each of the other two displacements using just $\vec{a}$ and a number?

Compare each ride with the first. When does the distance change? When does the direction change? These observations will help us see how to multiply a vector by a number. We can then use this operation to prove that three points lie on a line or to establish a geometric identity.

## The product of a number and a vector

Start with the vector addition you already know. Picture the second ride as two copies of the first ride placed head to tail.

$$\vec{a}+\vec{a}:\quad\text{direction east, length } 3+3=6 \text{ km}.$$

In the same way $\vec{a}+\vec{a}+\vec{a}$ points east and is $9$ km long. The third friend rides exactly the opposite vector $-\vec{a}$: $3$ km long, the other way. Looking back, a number in front of a vector does exactly two jobs: it tells us **how many times longer** the vector becomes, and whether it is **reversed**. We write $\vec{a}+\vec{a}=2\vec{a}$, and then boldly extend the idea to every real number, even numbers like $\frac12$ or $-\frac32$.

:::definition Product of a number and a vector
Let $k\neq0$ be a real number and $\vec{a}\neq\vec{0}$ a vector. The product $k\vec{a}$ is the vector that:
- has the **same direction** as $\vec{a}$ if $k > 0$, and the **opposite direction** if $k < 0$;
- has length $|k\vec{a}| = |k|\,|\vec{a}|$.

We also set $0\vec{a} = \vec{0}$ and $k\vec{0} = \vec{0}$.
:::

:::diagram The vectors $\vec{a}$, $2\vec{a}$ and $-\frac{1}{2}\vec{a}$
drag: scale
alt: Three parallel arrows. The arrow a points right. The arrow 2a points right and is twice as long. The arrow -a/2 points left and is half as long.
point P 0,0 ""
point Q 2,0 ""
point R 0,-1 ""
point S 4,-1 ""
point T 4,-2 ""
point U 3,-2 ""
arrow P Q "a"
arrow R S "2a"
arrow T U "-a/2"
:::

In particular $1\vec{a} = \vec{a}$ and $(-1)\vec{a} = -\vec{a}$, the opposite vector. So the opening question has its answer: the second friend's displacement is $2\vec{a}$ and the third friend's is $-\vec{a}$.

### Properties

For all vectors $\vec{a}$, $\vec{b}$ and numbers $k$, $l$:

| Property | Formula |
|---|---|
| Distributes over vector sums | $k(\vec{a} + \vec{b}) = k\vec{a} + k\vec{b}$ |
| Distributes over number sums | $(k + l)\vec{a} = k\vec{a} + l\vec{a}$ |
| Associative | $k(l\vec{a}) = (kl)\vec{a}$ |
| Multiplying by $1$ and $-1$ | $1\vec{a} = \vec{a}$, $(-1)\vec{a} = -\vec{a}$ |

You will notice that these are exactly the rules you have used with letters in algebra for years. So expand and collect terms as usual; just remember that $\vec{a}$ and $\vec{b}$ are two different "kinds" and cannot be merged. Also $k\vec{a} = \vec{0}$ only when $k = 0$ or $\vec{a} = \vec{0}$.

We warm up with the two most basic jobs: finding lengths and simplifying an expression.

:::example Lengths and simplification
a) Suppose $|\vec{a}| = 5$. Find $|3\vec{a}|$ and $|-2\vec{a}|$, and compare their directions with $\vec{a}$.
b) Simplify $2(\vec{a} - 3\vec{b}) + 3(\vec{a} + \vec{b})$.

**Solution.** a) The length is multiplied by $|k|$, and the direction depends on the sign of $k$:

$$|3\vec{a}| = 3\cdot5 = 15,\qquad |-2\vec{a}| = |-2|\cdot5 = 10.$$

So $3\vec{a}$ has length $15$ and the direction of $\vec{a}$; $-2\vec{a}$ has length $10$ and the opposite direction.

b) Expand each bracket, then collect the terms with the same vector:

$$2\vec{a} - 6\vec{b} + 3\vec{a} + 3\vec{b} = (2 + 3)\vec{a} + (-6 + 3)\vec{b} = 5\vec{a} - 3\vec{b}.$$

So the expression equals $5\vec{a} - 3\vec{b}$.
:::

## Collinear vectors

If $\vec{b} = k\vec{a}$, then $\vec{b}$ is just $\vec{a}$ stretched, shrunk or turned round, so the two lie along parallel (or identical) lines: they are collinear. The nice thing is that the converse is true as well.

:::theorem Criterion for collinear vectors
Let $\vec{a} \neq \vec{0}$. A vector $\vec{b}$ is collinear with $\vec{a}$ **if and only if** there is a number $k$ such that $\vec{b} = k\vec{a}$. Then $k > 0$ if they have the same direction, $k < 0$ if opposite, and $|k| = \dfrac{|\vec{b}|}{|\vec{a}|}$.
:::

**Why does the converse hold?** We only need to choose the right number. If $\vec{b}$ has the direction of $\vec{a}$, take $k=\dfrac{|\vec{b}|}{|\vec{a}|}$; then $k\vec{a}$ has the same direction and the same length as $\vec{b}$, so $k\vec{a}=\vec{b}$. If the directions are opposite, take $k=-\dfrac{|\vec{b}|}{|\vec{a}|}$.

Now apply this to the vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ with common tail $A$. If they are collinear, the lines $AB$ and $AC$ are parallel or the same; since both pass through $A$, they must be the same line. That gives us a way to test three points for collinearity by calculation.

:::theorem Three collinear points
Three distinct points $A$, $B$, $C$ are collinear **if and only if** there is a number $k$ such that $\overrightarrow{AC} = k\overrightarrow{AB}$.
:::

In the next example the vectors are given through two "base" vectors $\vec{u}$, $\vec{v}$. All we have to do is see whether one vector is a multiple of the other.

:::example Are the points collinear?
Let $\vec{u}$ and $\vec{v}$ be two non-collinear vectors. Points $A$, $B$, $C$ satisfy $\overrightarrow{AB} = \vec{u} + 2\vec{v}$ and $\overrightarrow{AC} = 3\vec{u} + 6\vec{v}$. Prove that $A$, $B$, $C$ are collinear, and say which point lies between the other two.

**Solution.** We look for a number $k$ with $\overrightarrow{AC} = k\overrightarrow{AB}$ by taking out a common factor:

$$\overrightarrow{AC} = 3\vec{u} + 6\vec{v} = 3(\vec{u} + 2\vec{v}) = 3\overrightarrow{AB}.$$

Since $k=3>0$, the points $B$ and $C$ are on the same side of $A$, and $AC=3AB$, so $B$ lies between $A$ and $C$. Hence $A$, $B$, $C$ are collinear, with $B$ between $A$ and $C$.
:::

## Midpoint and centroid formulas

The two formulas in this section are used all the time, and you do not have to learn them blindly: we can build them ourselves. In the previous lesson we had $\overrightarrow{MA} + \overrightarrow{MB} = \vec{0}$ for the midpoint $M$ of $AB$. Insert an arbitrary point $O$: $\overrightarrow{MA} = \overrightarrow{MO} + \overrightarrow{OA}$ and $\overrightarrow{MB} = \overrightarrow{MO} + \overrightarrow{OB}$. Adding:

$$\vec{0}=2\overrightarrow{MO}+\overrightarrow{OA} + \overrightarrow{OB},\quad\text{so}\quad \overrightarrow{OA} + \overrightarrow{OB} = 2\overrightarrow{OM}.$$

The very same trick with the centroid identity $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ gives $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$.

:::theorem Midpoint and centroid with any point
For **any** point $O$:
- if $M$ is the midpoint of $AB$, then $\overrightarrow{OA} + \overrightarrow{OB} = 2\overrightarrow{OM}$, that is $\overrightarrow{OM} = \dfrac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})$;
- if $G$ is the centroid of triangle $ABC$, then $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$.
:::

The midpoint formula has a handy use: it merges two vectors with a common tail into a single vector. When you see a sum like $\overrightarrow{IB}+\overrightarrow{IC}$ and $B$, $C$ have a midpoint, think of it straight away.

:::example An identity with midpoints
In triangle $ABC$, $M$ is the midpoint of $BC$ and $I$ is the midpoint of $AM$. Prove that $2\overrightarrow{IA} + \overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$.

**Solution.** We combine $\overrightarrow{IB} + \overrightarrow{IC}$ with the midpoint formula (taking $O=I$), then use that $I$ is the midpoint of $AM$.

$M$ is the midpoint of $BC$, so $\overrightarrow{IB} + \overrightarrow{IC} = 2\overrightarrow{IM}$. $I$ is the midpoint of $AM$, so $\overrightarrow{IM}=-\overrightarrow{IA}$. Hence:

$$2\overrightarrow{IA} + \overrightarrow{IB} + \overrightarrow{IC} = 2\overrightarrow{IA} + 2\overrightarrow{IM} = 2\overrightarrow{IA} - 2\overrightarrow{IA} = \vec{0}.$$

This proves the identity.
:::

## Writing a vector in terms of two non-collinear vectors

If $\vec{a}$ and $\vec{b}$ are **not** collinear, every vector $\vec{w}$ in the plane can be written in **exactly one** way as
$$\vec{w} = x\vec{a} + y\vec{b}.$$
Imagine you may only move in the two directions $\vec{a}$ and $\vec{b}$, like walking along the streets of a grid. To get anywhere, you go $x$ times the vector $\vec{a}$ and then $y$ times the vector $\vec{b}$; and there is only one way to choose $x$ and $y$. The figure shows the case $x=2$, $y=1$.

:::diagram $\vec{w} = 2\vec{a} + \vec{b}$
alt: Arrows a and b from the point O, a dashed copy of b starting at the end of 2a, and the arrow w from O to the far corner.
point O 0,0 below-left
point A 2,0 below
point B 1,2 above-left
point D 4,0 ""
point P 5,2 above-right
segment A D dashed
segment D P dashed
arrow O A "a"
arrow O B "b"
arrow O P "w"
:::

In a triangle, the easiest pair of non-collinear vectors to choose is two sides from the same vertex. Let us write everything in terms of those two sides.

:::example Decomposing along two sides of a triangle
In triangle $ABC$ let $\vec{b} = \overrightarrow{AB}$ and $\vec{c} = \overrightarrow{AC}$. Let $M$ be the midpoint of $BC$ and $G$ the centroid. Express $\overrightarrow{AM}$, $\overrightarrow{AG}$ and $\overrightarrow{BG}$ in terms of $\vec{b}$ and $\vec{c}$.

**Solution.** We take $A$ as the point $O$ in the midpoint and centroid formulas, and then insert a point for $\overrightarrow{BG}$.

$$\overrightarrow{AM} = \frac{1}{2}(\overrightarrow{AB} + \overrightarrow{AC}) = \frac{1}{2}\vec{b} + \frac{1}{2}\vec{c}.$$

With $O=A$, the centroid formula gives $\overrightarrow{AA} + \overrightarrow{AB} + \overrightarrow{AC} = 3\overrightarrow{AG}$, and $\overrightarrow{AA}=\vec{0}$:

$$\overrightarrow{AG} = \frac{1}{3}\vec{b} + \frac{1}{3}\vec{c}.$$

Insert the point $A$:

$$\overrightarrow{BG} = \overrightarrow{BA} + \overrightarrow{AG} = -\vec{b} + \frac{1}{3}\vec{b} + \frac{1}{3}\vec{c} = -\frac{2}{3}\vec{b} + \frac{1}{3}\vec{c}.$$

**Check.** $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$, which is the familiar property: the centroid lies on the median, two thirds of the way from the vertex.
:::

## Solving geometry problems with vectors

You now have all the pieces. When you want to use vectors on a geometry problem, follow the same three steps:

1. Choose two non-collinear vectors as a "base", usually two sides from one vertex.
2. Write every vector in the problem as $x\vec{a} + y\vec{b}$, using the triangle rule, midpoints and the given ratios.
3. Compare coefficients, or look for a relation $\overrightarrow{AC} = k\overrightarrow{AB}$.

:::diagram Parallelogram $ABCD$ with $M$ on $BC$ and $N$ on $AC$
alt: A parallelogram ABCD with the diagonal AC, the midpoint M of BC, the point N on AC, and a dashed line from D through N to M.
point A 0,0 below-left
point B 4,0 below-right
point C 6,3 above-right
point D 2,3 above-left
point M 5,1.5 right
point N 4,2 below
polygon A B C D
segment A C
segment D M dashed
:::

The last example goes through all three steps. Done with pure geometry, this problem would need several extra lines in the figure; with vectors, it is just calculation.

:::example Three points on a line
$ABCD$ is a parallelogram, $M$ is the midpoint of $BC$, and $N$ is the point of the diagonal $AC$ with $\overrightarrow{AN} = \dfrac{2}{3}\overrightarrow{AC}$. Prove that $D$, $N$, $M$ are collinear.

**Solution.** Let $\vec{b} = \overrightarrow{AB}$, $\vec{d} = \overrightarrow{AD}$ (non-collinear), write $\overrightarrow{DM}$ and $\overrightarrow{DN}$ in terms of $\vec{b}$, $\vec{d}$, and compare.

In the parallelogram, $\overrightarrow{DC} = \vec{b}$, $\overrightarrow{BC}=\vec{d}$ and $\overrightarrow{AC} = \vec{b} + \vec{d}$. Since $M$ is the midpoint of $BC$, $\overrightarrow{CM} = -\dfrac{1}{2}\vec{d}$:

$$\overrightarrow{DM} = \overrightarrow{DC} + \overrightarrow{CM} = \vec{b} - \frac{1}{2}\vec{d}.$$

Use the subtraction rule with tail $A$:

$$\overrightarrow{DN} = \overrightarrow{AN} - \overrightarrow{AD} = \frac{2}{3}(\vec{b} + \vec{d}) - \vec{d} = \frac{2}{3}\vec{b} - \frac{1}{3}\vec{d} = \frac{2}{3}\left(\vec{b} - \frac{1}{2}\vec{d}\right).$$

So $\overrightarrow{DN} = \dfrac{2}{3}\overrightarrow{DM}$: the points $D$, $N$, $M$ are collinear, and $N$ lies on the segment $DM$, two thirds of the way from $D$.
:::

Multiplying a vector by a number even tells us where to put the pivot of a seesaw so that a small child can lift her mother.

:::example Mother and child on a seesaw
A seesaw is a plank $AB$ of length $4$ m. A child of $20$ kg sits at the end $A$ and her mother, $60$ kg, sits at the end $B$. By the law of the lever (ignoring the mass of the plank), the seesaw balances when the pivot $I$ satisfies $20\overrightarrow{IA}+60\overrightarrow{IB}=\vec{0}$. Find the position of $I$ on the plank.

**Solution.** From the given equality, $20\overrightarrow{IA}=-60\overrightarrow{IB}$. Hence
$$\overrightarrow{IA}=-3\overrightarrow{IB}.$$

The number $-3$ is negative, so $\overrightarrow{IA}$ and $\overrightarrow{IB}$ have opposite directions, which means that $I$ lies between $A$ and $B$. Moreover $IA=3IB$.

Since $I$ lies between $A$ and $B$, $IA+IB=AB=4$. So $3IB+IB=4$, which gives $IB=1$ (m) and $IA=3$ (m).

So the pivot must be $1$ m from the mother and $3$ m from the child.

**Remark.** The mother is $3$ times as heavy as the child, so she must sit $3$ times as close to the pivot.
:::

:::warning Common mistakes
Vectors behave like algebra, but not in every way. These are the places where habit makes many students write something wrong.
- **Multiplying or dividing vectors by each other.** Wrong: "$\overrightarrow{AC}=3\overrightarrow{AB}$, so $\dfrac{\overrightarrow{AC}}{\overrightarrow{AB}}=3$". Dividing vectors means nothing; write $\overrightarrow{AC}=3\overrightarrow{AB}$, or $AC=3AB$ for lengths.
- **Forgetting the absolute value.** Wrong: "$|-2\vec{a}|=-2|\vec{a}|$". A length is never negative; the right form is $|-2\vec{a}|=2|\vec{a}|$.
- **Comparing coefficients without the condition.** From $x\vec{a} + y\vec{b} = x'\vec{a} + y'\vec{b}$ you may conclude $x=x'$, $y=y'$ only when $\vec{a}$, $\vec{b}$ are **non-collinear**.
:::

## Key terms

:::terms
- product of a vector and a number | tích của một vectơ với một số
- scalar | số thực (vô hướng)
- collinear vectors | các vectơ cùng phương
- three collinear points | ba điểm thẳng hàng
- midpoint | trung điểm
- centroid | trọng tâm
- decomposition of a vector | phân tích một vectơ
- non-collinear vectors | các vectơ không cùng phương
:::

## Summary

- $k\vec{a}$: length $|k|\,|\vec{a}|$; direction of $\vec{a}$ if $k > 0$, opposite if $k < 0$.
- Compute as in algebra: $k(\vec{a} + \vec{b}) = k\vec{a} + k\vec{b}$, $(k + l)\vec{a} = k\vec{a} + l\vec{a}$, $k(l\vec{a}) = (kl)\vec{a}$.
- $\vec{a} \neq \vec{0}$: $\vec{b}$ collinear with $\vec{a}$ $\iff$ $\vec{b} = k\vec{a}$. Points $A$, $B$, $C$ collinear $\iff$ $\overrightarrow{AC} = k\overrightarrow{AB}$.
- For any $O$: $\overrightarrow{OA} + \overrightarrow{OB} = 2\overrightarrow{OM}$ ($M$ midpoint of $AB$); $\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = 3\overrightarrow{OG}$ ($G$ centroid).
- $\vec{a}$, $\vec{b}$ non-collinear: every $\vec{w}$ is uniquely $x\vec{a} + y\vec{b}$.

For the three cyclists, the multiplier tells us how the length and direction of a displacement change. We can also use scalar multiplication to describe midpoints and centroids and test for collinearity. To prove that three points lie on a line, try finding a number $k$ such that $\overrightarrow{AC}=k\overrightarrow{AB}$.

## Practice

Try each exercise on your own. If you get stuck, choose two base vectors and express the other vectors in terms of them. Then compare your working with the solution.

**A question to start with.** Does reversing an arrow change its length? What does the minus sign in the multiplier tell you?

:::exercise
Suppose $|\vec{a}| = 6$. Find $|2\vec{a}|$, $\left|-\dfrac{1}{2}\vec{a}\right|$ and $|0\vec{a}|$. Which of the two vectors $2\vec{a}$ and $-\dfrac{1}{2}\vec{a}$ has the same direction as $\vec{a}$?

::hint
**What you need:** $|k\vec{a}| = |k|\,|\vec{a}|$; $k\vec{a}$ has the direction of $\vec{a}$ when $k>0$.

**Steps:**
1. Multiply $6$ by the absolute value of each number.
2. Look at the sign of each number to decide the direction.

::solution
We use the properties of the product of a number and a vector: $|k\vec{a}|=|k|\cdot|\vec{a}|$; for $\vec{a}\neq\vec{0}$, the vector $k\vec{a}$ has the same direction as $\vec{a}$ if $k>0$ and the opposite direction if $k<0$.

With $|\vec{a}|=6$, we have
$$|2\vec{a}|=|2|\cdot6=12,\qquad \left|-\frac12\vec{a}\right|=\left|-\frac12\right|\cdot6=\frac12\cdot6=3.$$

Since $0\vec{a}=\vec{0}$, we get $|0\vec{a}|=|\vec{0}|=0$.

Since $|\vec{a}|=6\neq0$, we have $\vec{a}\neq\vec{0}$. As $2>0$, the vector $2\vec{a}$ has the direction of $\vec{a}$; as $-\dfrac12<0$, the vector $-\dfrac12\vec{a}$ points the opposite way.

So $|2\vec{a}|=12$, $\left|-\dfrac12\vec{a}\right|=3$, $|0\vec{a}|=0$, and of the two given vectors only $2\vec{a}$ has the direction of $\vec{a}$.

**Answer.** $12$; $3$; $0$; only $2\vec{a}$ has the direction of $\vec{a}$.
:::

:::exercise
Simplify $3(\vec{a} - 2\vec{b}) - 2(\vec{a} - \vec{b})$.

::hint
**What you need:** $k(\vec{a} + \vec{b}) = k\vec{a} + k\vec{b}$ and $(k + l)\vec{a} = k\vec{a} + l\vec{a}$.

**Steps:**
1. Expand both brackets, watching the minus sign before the second one.
2. Collect the terms in $\vec{a}$, then the terms in $\vec{b}$.

::solution
Using the distributive property $k(\vec{u}-\vec{v})=k\vec{u}-k\vec{v}$, we expand the brackets:
$$3(\vec{a}-2\vec{b})-2(\vec{a}-\vec{b})=3\vec{a}-6\vec{b}-2\vec{a}+2\vec{b}.$$

Collecting the terms in $\vec{a}$ and the terms in $\vec{b}$:
$$\begin{aligned}3\vec{a}-6\vec{b}-2\vec{a}+2\vec{b}&=(3-2)\vec{a}+(-6+2)\vec{b}\\&=\vec{a}-4\vec{b}.\end{aligned}$$

So $3(\vec{a}-2\vec{b})-2(\vec{a}-\vec{b})=\vec{a}-4\vec{b}$.

**Answer.** $\vec{a}-4\vec{b}$.
:::

:::exercise
In triangle $ABC$ let $M$, $N$ be the midpoints of $AB$, $AC$. Prove that $\overrightarrow{MN} = \dfrac{1}{2}\overrightarrow{BC}$.

::hint
**What you need:** $\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}$; if $M$ is the midpoint of $AB$, then $\overrightarrow{AM}=\dfrac12\overrightarrow{AB}$.

**Steps:**
1. Write $\overrightarrow{MN} = \overrightarrow{AN} - \overrightarrow{AM}$.
2. Substitute $\overrightarrow{AM}$, $\overrightarrow{AN}$ and take out the factor $\dfrac12$.

::solution
Since $M$ is the midpoint of $AB$, we have $\overrightarrow{AM}=\dfrac12\overrightarrow{AB}$. Since $N$ is the midpoint of $AC$, we have $\overrightarrow{AN}=\dfrac12\overrightarrow{AC}$.

By the difference rule (for the three points $A$, $M$, $N$) we have $\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}$. Substituting the equalities above, we get
$$\begin{aligned}\overrightarrow{MN}&=\frac12\overrightarrow{AC}-\frac12\overrightarrow{AB}\\&=\frac12\left(\overrightarrow{AC}-\overrightarrow{AB}\right).\end{aligned}$$

By the difference rule, $\overrightarrow{AC}-\overrightarrow{AB}=\overrightarrow{BC}$. Therefore
$$\overrightarrow{MN}=\frac12\overrightarrow{BC}.$$

So $\overrightarrow{MN}=\dfrac12\overrightarrow{BC}$; it follows that $MN\parallel BC$ and $MN=\dfrac12BC$, that is, the midsegment is parallel to the third side and half as long.

**Answer.** $\overrightarrow{MN}=\dfrac12\overrightarrow{BC}$ (proved): the midsegment is parallel to the third side and half as long.
:::

:::exercise
Let $\vec{u}$, $\vec{v}$ be non-collinear, $\overrightarrow{AB} = 2\vec{u} - \vec{v}$ and $\overrightarrow{AC} = -6\vec{u} + 3\vec{v}$. Show that $A$, $B$, $C$ are collinear, and find $k$ with $\overrightarrow{AC} = k\overrightarrow{AB}$.

::hint
**What you need:** $A$, $B$, $C$ are collinear $\iff$ $\overrightarrow{AC} = k\overrightarrow{AB}$.

**Steps:**
1. Take out a common factor in $\overrightarrow{AC}$ to reveal $2\vec{u} - \vec{v}$.
2. Read off $k$ and its sign.

::solution
$$\overrightarrow{AC} = -6\vec{u} + 3\vec{v} = -3(2\vec{u} - \vec{v}) = -3\overrightarrow{AB}.$$
So the points are collinear with $k=-3$; since $k<0$, the points $B$ and $C$ are on opposite sides of $A$.

**Answer.** $k=-3$.
:::

:::exercise
On a straight east–west road, a car drives at $40$ km/h towards the east; call its velocity $\vec{v}$. A lorry drives at $60$ km/h towards the west and a bicycle at $15$ km/h towards the east. Express the velocities of the lorry and the bicycle in terms of $\vec{v}$.

::hint
**What you need:** if $\vec{b}$ is collinear with $\vec{a}\neq\vec0$, then $\vec{b}=k\vec{a}$ with $|k|=\dfrac{|\vec{b}|}{|\vec{a}|}$, and the sign of $k$ follows the direction.

**Steps:**
1. Divide each speed by $40$.
2. Add a minus sign if the vehicle goes the opposite way to the car.

::solution
Let $\vec{v}_1$ be the velocity of the lorry and $\vec{v}_2$ the velocity of the bicycle. The velocity of the car is $\vec{v}$, with $|\vec{v}|=40$ km/h, directed towards the east.

Lorry: its speed is $60$ km/h and it travels towards the west, opposite to $\vec{v}$. The ratio of the magnitudes is $\dfrac{60}{40}=\dfrac32$. Since the two vectors have opposite directions,
$$\vec{v}_1=-\frac32\vec{v}.$$

Bicycle: its speed is $15$ km/h and it travels towards the east, in the same direction as $\vec{v}$. The ratio of the magnitudes is $\dfrac{15}{40}=\dfrac38$. Since the two vectors have the same direction,
$$\vec{v}_2=\frac38\vec{v}.$$

So the velocity of the lorry is $-\dfrac32\vec{v}$ and the velocity of the bicycle is $\dfrac38\vec{v}$.

**Answer.** Lorry $-\dfrac{3}{2}\vec{v}$; bicycle $\dfrac{3}{8}\vec{v}$.
:::

:::exercise
Triangle $ABC$ has centroid $G$, and $M$ is the midpoint of $BC$. Is each claim true or false?

a) $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AM}$.
b) $\overrightarrow{GA} = 2\overrightarrow{GM}$.
c) $\overrightarrow{GB} + \overrightarrow{GC} = 2\overrightarrow{GM}$.
d) $\overrightarrow{AB} + \overrightarrow{AC} = 3\overrightarrow{AG}$.

::hint
**What you need:** $G$ lies on the median $AM$ with $AG=\dfrac23AM$; the midpoint formula $\overrightarrow{OB} + \overrightarrow{OC} = 2\overrightarrow{OM}$.

**Steps:**
1. For a) and b), compare directions and lengths of the vectors on the median.
2. For c) and d), use the midpoint formula with a suitable point $O$.

::solution
Since $G$ is the centroid of triangle $ABC$ and $M$ is the midpoint of $BC$, the points $A$, $G$, $M$ are collinear, $G$ lies between $A$ and $M$, and $AG=\dfrac23AM$, $GM=\dfrac13AM$; hence $GA=2GM$.

a) **True.** Since $G$ lies between $A$ and $M$, the vectors $\overrightarrow{AG}$ and $\overrightarrow{AM}$ have the same direction. Together with $AG=\dfrac23AM$, this gives $\overrightarrow{AG}=\dfrac23\overrightarrow{AM}$.

b) **False.** In length we do have $GA=2GM$, but since $G$ lies between $A$ and $M$, the vectors $\overrightarrow{GA}$ and $\overrightarrow{GM}$ point opposite ways. Therefore $\overrightarrow{GA}=-2\overrightarrow{GM}$, not $2\overrightarrow{GM}$.

c) **True.** Since $M$ is the midpoint of $BC$, for every point $O$ we have $\overrightarrow{OB}+\overrightarrow{OC}=2\overrightarrow{OM}$. Taking $O=G$ gives $\overrightarrow{GB}+\overrightarrow{GC}=2\overrightarrow{GM}$.

d) **True.** Applying the midpoint formula with $O=A$: $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$. From a) we get $\overrightarrow{AM}=\dfrac32\overrightarrow{AG}$, so
$$\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}=2\cdot\frac32\overrightarrow{AG}=3\overrightarrow{AG}.$$

So statements a), c), d) are true; statement b) is false.

**Answer.** a) True; b) False; c) True; d) True.
:::

:::exercise
In triangle $ABC$ the point $D$ lies on side $BC$ with $BD = \dfrac{1}{4}BC$. Express $\overrightarrow{AD}$ in terms of $\overrightarrow{AB}$ and $\overrightarrow{AC}$.

::hint
**What you need:** the triangle rule and $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$.

**Steps:**
1. Write $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BD}$ with $\overrightarrow{BD} = \dfrac14\overrightarrow{BC}$.
2. Substitute $\overrightarrow{BC}$ and collect coefficients.

::solution
Since $D$ lies on side $BC$ and $BD=\dfrac14BC$, the vector $\overrightarrow{BD}$ has the same direction as $\overrightarrow{BC}$ and
$$\overrightarrow{BD}=\frac14\overrightarrow{BC}.$$

By the three-point rule, $\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BD}$. Substituting $\overrightarrow{BD}=\dfrac14\overrightarrow{BC}$ and $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$, we get
$$\begin{aligned}\overrightarrow{AD}&=\overrightarrow{AB}+\frac14\left(\overrightarrow{AC}-\overrightarrow{AB}\right)\\&=\frac34\overrightarrow{AB}+\frac14\overrightarrow{AC}.\end{aligned}$$

So $\overrightarrow{AD}=\dfrac34\overrightarrow{AB}+\dfrac14\overrightarrow{AC}$.

**Answer.** $\overrightarrow{AD}=\dfrac34\overrightarrow{AB}+\dfrac14\overrightarrow{AC}$.
:::

:::exercise
(Revisiting the cosine rule.) Triangle $ABC$ has $AB=3$, $AC=5$, $\angle BAC=60^\circ$, and $M$ is the midpoint of $BC$. Find the length of the median $AM$.

::hint
**What you need:** $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$; the cosine rule; in a parallelogram, the two angles next to one side add up to $180^\circ$.

**Steps:**
1. Complete the parallelogram $ABDC$: $\overrightarrow{AB}+\overrightarrow{AC}=\overrightarrow{AD}$, so $AM=\dfrac{AD}{2}$.
2. In triangle $ABD$: $AB=3$, $BD=AC=5$, $\angle ABD=120^\circ$. Find $AD$.

::solution
Complete the parallelogram $ABDC$ with $AB$ and $AC$ as adjacent sides and $D$ the vertex opposite $A$. By the parallelogram rule, $\overrightarrow{AB}+\overrightarrow{AC}=\overrightarrow{AD}$.

The diagonals $AD$ and $BC$ of a parallelogram bisect each other. Since $M$ is the midpoint of $BC$, it is also the midpoint of $AD$. Therefore $\overrightarrow{AD}=2\overrightarrow{AM}$ and $AD=2AM$.

In the parallelogram $ABDC$ we have $BD=AC=5$ (opposite sides) and $AC\parallel BD$. The angles $\angle BAC$ and $\angle ABD$ are co-interior angles, so
$$\angle ABD=180^\circ-\angle BAC=180^\circ-60^\circ=120^\circ.$$

Applying the cosine rule in triangle $ABD$ with $AB=3$, $BD=5$, $\angle ABD=120^\circ$:
$$\begin{aligned}AD^2&=AB^2+BD^2-2\cdot AB\cdot BD\cdot\cos120^\circ\\&=3^2+5^2-2\cdot3\cdot5\cdot\left(-\frac12\right)\\&=9+25+15=49.\end{aligned}$$

Hence $AD=7$ (since $AD>0$), and $AM=\dfrac{AD}{2}=\dfrac72=3.5$.

So the median $AM$ has length $3.5$.

**Answer.** $3.5$.
:::

:::exercise Challenge
In triangle $ABC$, $D$ is the point of $BC$ with $\overrightarrow{BD} = 2\overrightarrow{DC}$, $E$ is the midpoint of $AD$, and $F$ is the point of $AC$ with $\overrightarrow{AF} = \dfrac{2}{5}\overrightarrow{AC}$. Prove that $B$, $E$, $F$ are collinear.

::hint
**What you need:** the vector method: choose $\vec{b} = \overrightarrow{AB}$, $\vec{c} = \overrightarrow{AC}$; three points are collinear when two vectors with a common tail are proportional.

**Steps:**
1. From $\overrightarrow{BD} = 2\overrightarrow{DC}$ get $\overrightarrow{BD}=\dfrac23\overrightarrow{BC}$; write $\overrightarrow{AD}$, then $\overrightarrow{AE}$.
2. Write $\overrightarrow{BE}$ and $\overrightarrow{BF}$ in terms of $\vec{b}$, $\vec{c}$ and find $k$.

::solution
Put $\vec{b}=\overrightarrow{AB}$ and $\vec{c}=\overrightarrow{AC}$. Since $A$, $B$, $C$ are the vertices of a triangle, $\vec{b}$ and $\vec{c}$ are non-collinear.

From $\overrightarrow{BD}=2\overrightarrow{DC}$ we get $\overrightarrow{BC}=\overrightarrow{BD}+\overrightarrow{DC}=\overrightarrow{BD}+\dfrac12\overrightarrow{BD}=\dfrac32\overrightarrow{BD}$, that is $\overrightarrow{BD}=\dfrac23\overrightarrow{BC}$. Therefore
$$\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BD}=\vec{b}+\frac23(\vec{c}-\vec{b})=\frac13\vec{b}+\frac23\vec{c}.$$

Since $E$ is the midpoint of $AD$,
$$\overrightarrow{AE}=\frac12\overrightarrow{AD}=\frac16\vec{b}+\frac13\vec{c}.$$

We express $\overrightarrow{BE}$ and $\overrightarrow{BF}$ in terms of $\vec{b}$ and $\vec{c}$:
$$\overrightarrow{BE}=\overrightarrow{AE}-\vec{b}=-\frac56\vec{b}+\frac13\vec{c},\qquad \overrightarrow{BF}=\overrightarrow{AF}-\vec{b}=\frac25\vec{c}-\vec{b}=-\vec{b}+\frac25\vec{c}.$$

On the other hand,
$$\frac65\overrightarrow{BE}=\frac65\cdot\left(-\frac56\right)\vec{b}+\frac65\cdot\frac13\vec{c}=-\vec{b}+\frac25\vec{c}=\overrightarrow{BF}.$$

So $\overrightarrow{BF}=\dfrac65\overrightarrow{BE}$. Since $\overrightarrow{BE}\neq\vec{0}$ (as $\vec{b}$, $\vec{c}$ are non-collinear, the coefficients $-\dfrac56$ and $\dfrac13$ cannot both vanish), the vectors $\overrightarrow{BE}$ and $\overrightarrow{BF}$ are collinear, hence the points $B$, $E$, $F$ are collinear.

**Answer.** $\overrightarrow{BF}=\dfrac{6}{5}\overrightarrow{BE}$, so $B$, $E$, $F$ are collinear.
:::

:::exercise Challenge
Let $\vec{a}$, $\vec{b}$ be non-collinear, $\vec{u} = \vec{a} + 2\vec{b}$, $\vec{v} = \vec{a} - \vec{b}$ and $\vec{w} = 5\vec{a} + \vec{b}$. Find numbers $x$, $y$ with $\vec{w} = x\vec{u} + y\vec{v}$.

::hint
**What you need:** when $\vec{a}$, $\vec{b}$ are non-collinear, two equal expressions $x\vec{a} + y\vec{b}$ have equal coefficients.

**Steps:**
1. Expand $x\vec{u} + y\vec{v}$ in terms of $\vec{a}$, $\vec{b}$.
2. Compare coefficients with $5\vec{a} + \vec{b}$ and solve the system.

::solution
Since $\vec{a}$, $\vec{b}$ are non-collinear, if $m\vec{a}+n\vec{b}=m'\vec{a}+n'\vec{b}$ then $m=m'$ and $n=n'$.

We have
$$x\vec{u}+y\vec{v}=x(\vec{a}+2\vec{b})+y(\vec{a}-\vec{b})=(x+y)\vec{a}+(2x-y)\vec{b}.$$

The condition $\vec{w}=x\vec{u}+y\vec{v}$ becomes $5\vec{a}+\vec{b}=(x+y)\vec{a}+(2x-y)\vec{b}$. Comparing the coefficients of $\vec{a}$ and $\vec{b}$, we obtain the system
$$\begin{cases} x + y = 5\\ 2x - y = 1.\end{cases}$$

Adding the two equations, we get $3x=6$, so $x=2$. Substituting into $x+y=5$ gives $y=3$.

Check: $2(\vec{a}+2\vec{b})+3(\vec{a}-\vec{b})=2\vec{a}+4\vec{b}+3\vec{a}-3\vec{b}=5\vec{a}+\vec{b}=\vec{w}$.

So $x=2$ and $y=3$.

**Answer.** $x=2$, $y=3$.
:::

## Mini test

:::warmup
? How many times as long as $\vec a$ is $-3\vec a$, and which way does it point?
= $3$ times as long, opposite to $\vec a$.
? $M$ is the midpoint of $AB$ exactly when $\overrightarrow{MA}+\overrightarrow{MB}=\;?$
= $\vec 0$.
? If $G$ is the centroid of triangle $ABC$, then $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\;?$
= $\vec 0$.
:::

:::quiz
::mc NB
Suppose $|\vec{a}|=4$. The length of the vector $-3\vec{a}$ is
A. $12$.
B. $-12$.
C. $7$.
D. $1$.
::key A
$|-3\vec{a}|=|-3|\cdot|\vec{a}|=3\cdot4=12$. A length is never negative, so option B (forgetting the absolute value) is wrong.

::mc TH
Simplifying $2(\vec{a}+\vec{b})-3(\vec{a}-\vec{b})$ gives
A. $-\vec{a}-\vec{b}$.
B. $-\vec{a}+5\vec{b}$.
C. $5\vec{a}-\vec{b}$.
D. $-\vec{a}+\vec{b}$.
::key B
$2\vec{a}+2\vec{b}-3\vec{a}+3\vec{b}=-\vec{a}+5\vec{b}$. Option A forgets to change the sign: $-3\cdot(-\vec{b})=+3\vec{b}$.

::mc TH
Let $\vec{a}$, $\vec{b}$ be non-collinear. Which vector is collinear with $\vec{u}=2\vec{a}-3\vec{b}$?
A. $4\vec{a}+6\vec{b}$.
B. $2\vec{a}+3\vec{b}$.
C. $-4\vec{a}+6\vec{b}$.
D. $-2\vec{a}-6\vec{b}$.
::key C
$-4\vec{a}+6\vec{b}=-2(2\vec{a}-3\vec{b})=-2\vec{u}$. The other options cannot be written as $k\vec{u}$: their coefficients are not in the same ratio (A and B get one sign wrong, D multiplies the two coefficients by different numbers).

::mc NB
In triangle $ABC$, $M$ is the midpoint of $BC$. Which claim is true?
A. $\overrightarrow{AM}=\overrightarrow{AB}+\overrightarrow{AC}$.
B. $\overrightarrow{AM}=\dfrac12(\overrightarrow{AB}-\overrightarrow{AC})$.
C. $\overrightarrow{AM}=\dfrac12(\overrightarrow{AC}-\overrightarrow{AB})$.
D. $\overrightarrow{AM}=\dfrac12(\overrightarrow{AB}+\overrightarrow{AC})$.
::key D
The midpoint formula with $O=A$: $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$. Option A forgets to divide by $2$; option C actually equals $\dfrac12\overrightarrow{BC}$.

::tf TH VD NB NB
In triangle $ABC$, the point $D$ lies on side $BC$ with $\overrightarrow{BD}=3\overrightarrow{DC}$.
a) $\overrightarrow{BD}=\dfrac34\overrightarrow{BC}$.
b) $\overrightarrow{AD}=\dfrac34\overrightarrow{AB}+\dfrac14\overrightarrow{AC}$.
c) $\overrightarrow{DB}=-3\overrightarrow{DC}$.
d) $BD=3DC$.
::key T F T T
a) True: $BC=BD+DC=4DC$, so $BD=\dfrac34BC$, in the same direction. b) False: $\overrightarrow{AD}=\overrightarrow{AB}+\dfrac34(\overrightarrow{AC}-\overrightarrow{AB})=\dfrac14\overrightarrow{AB}+\dfrac34\overrightarrow{AC}$ (the two coefficients are swapped). c) True: $\overrightarrow{DB}=-\overrightarrow{BD}=-3\overrightarrow{DC}$. d) True: take the lengths of both sides.

::sa VD
Let $\vec{a}$, $\vec{b}$ be non-collinear, $\vec{u}=3\vec{a}-2\vec{b}$ and $\vec{v}=k\vec{a}+4\vec{b}$. Find the number $k$ for which $\vec{u}$ and $\vec{v}$ are collinear.
::key -6
We need $\vec{v}=t\vec{u}$: comparing the coefficients of $\vec{b}$ gives $-2t=4$, so $t=-2$. Then $k=3t=-6$.

::sa VD
Triangle $ABC$ has $AB=4$, $AC=6$, $\angle BAC=60^\circ$ and centroid $G$. Find $AG$ (rounded to one decimal place).
::key 2.9
With $M$ the midpoint of $BC$: $\overrightarrow{AG}=\dfrac23\overrightarrow{AM}=\dfrac13(\overrightarrow{AB}+\overrightarrow{AC})$. Completing the parallelogram $ABDC$ gives $AD^2=4^2+6^2-2\cdot4\cdot6\cos120^\circ=76$, so $AG=\dfrac{AD}{3}=\dfrac{\sqrt{76}}{3}\approx2.91$, which rounds to $2.9$.

::sa TH
An walks his dog with velocity $\vec{v}$, where $|\vec{v}|=1.2$ m/s. The dog sees a cat behind them, slips the lead and runs back with velocity $-2.5\vec{v}$. What is the dog's speed, in metres per second?
::key 3
The dog's speed is $|-2.5\vec{v}|=2.5\cdot|\vec{v}|=2.5\cdot1.2=3$ (m/s). The minus sign only tells us that the dog runs in the opposite direction to An.
:::

:::quiz Spot the mistake
::mc TH
Consider $u=(2,-3),k=-2$.
Step 1. $k\cdot2=-4$.
Step 2. $k(-3)=6$.
Step 3. $ku=(-4,-6)$.
Step 4. $k<0$.
Which step is incorrect?
A. Step 1.
B. Step 2.
C. Step 3.
D. Step 4.
::key C
Check using $(-2)(-3)=6$.

Step 3 is incorrect. The correct step is $ku=(-4,6)$.
:::
