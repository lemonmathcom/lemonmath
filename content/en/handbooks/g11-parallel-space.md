---
title: "Parallel lines and planes in space"
slug: parallel-lines-and-planes-in-space-grade-11
grade: 11
chapter: parallel-space
description: "Explore parallel lines and planes in space with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

Imagine slicing through a pyramid with a flat sheet of card. If you know one point on the cut and a direction the cut must follow, can you draw the line where the sheet meets a face?

Drawing that line is the first real step into solid geometry. This guide introduces points, lines and planes in space and the ways they can be parallel.

## Key ideas

:::theorem Three ways to determine a plane
A plane is determined uniquely by
- three non-collinear points $A$, $B$, $C$; written $(ABC)$;
- a line $d$ and a point $A$ not on $d$; written $(A, d)$;
- two intersecting lines $a$, $b$; written $(a, b)$.
:::

:::definition Positions of two lines
Two distinct lines $a$, $b$ in space are in exactly one of three positions:
- **intersecting**: exactly one common point (then they are coplanar);
- **parallel**: coplanar with no common point, written $a\parallel b$;
- **skew**: not in any one plane (then they have no common point).
:::

:::theorem The condition for a line to be parallel to a plane
If a line $d$ does not lie in a plane $(P)$ and is parallel to a line $a$ lying in $(P)$, then $d\parallel(P)$.
:::

:::theorem The condition for two planes to be parallel
If a plane $(P)$ contains two intersecting lines $a$, $b$ that are both parallel to a plane $(Q)$, then $(P)\parallel(Q)$.
:::

:::theorem The intercept theorem in space
Three pairwise parallel planes cut off proportional corresponding segments on any two transversals. That is, if two lines $d$, $d'$ meet three parallel planes $(P)$, $(Q)$, $(R)$ at $A$, $B$, $C$ and $A'$, $B'$, $C'$ respectively, then
$$\dfrac{AB}{BC}=\dfrac{A'B'}{B'C'}\quad\text{and}\quad\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}.$$
:::

:::definition Parallel projection
Take a plane $(P)$ and a line $l$ that meets $(P)$. For every point $M$ in space, the line through $M$ parallel or equal to $l$ meets $(P)$ at exactly one point $M'$. The point $M'$ is called the **parallel projection** of $M$ onto $(P)$ in the direction $l$. The plane $(P)$ is the **plane of projection** and the line $l$ is the **direction of projection**. The projection of a figure $\mathcal{H}$ is the set of the projections of all points of $\mathcal{H}$.
:::

## Worked examples

### Example 1. Where a line meets a plane

Use this to find where a line meets a plane, and a clear diagram helps enormously.

:::example
The base of pyramid $S.ABCD$ is a convex quadrilateral. The lines $AB$ and $CD$ meet at $E$. Let $M$ lie strictly between $S$ and $D$. Find the point where the line $SC$ meets the plane $(MAB)$.

**Key idea.** Choose an auxiliary plane containing $SC$, namely $(SCD)$; find the line of intersection of $(SCD)$ and $(MAB)$.

**How to start**
1. Point out the two common points $M$ and $E$.
2. Find where the line $ME$ meets $SC$ in $(SCD)$.

**Solution**

To find the point where $SC$ meets $(MAB)$, we choose the auxiliary plane containing $SC$, namely $(SCD)$, and find the line of intersection of $(SCD)$ and $(MAB)$.

The point $M\in SD$ and $SD\subset(SCD)$, so $M\in(SCD)$; also $M\in(MAB)$. The point $E\in CD$ and $CD\subset(SCD)$, so $E\in(SCD)$; also $E\in AB$ and $AB\subset(MAB)$, so $E\in(MAB)$. The points $M$, $E$ are two distinct common points, so the line of intersection of $(SCD)$ and $(MAB)$ is the line $ME$.

Because the quadrilateral base is convex, the intersection point $E$ lies outside the line segment $CD$. In triangle $DSC$, the line through $M$ parallel to $SC$ meets $DC$ strictly between $D$ and $C$. Hence $ME$ cannot be parallel to $SC$. Both lines lie in the plane $(SCD)$, so they meet at a point $N$. Since $N\in ME\subset(MAB)$ and $N\in SC$, $N$ is the point where $SC$ meets $(MAB)$.

So the point where $SC$ meets $(MAB)$ is $N=SC\cap ME$.

**Answer.** The point is $N=SC\cap ME$.
:::

### Example 2. Finding the line where two planes meet

The line where two planes meet is found from two points they share.

:::example
Take a pyramid $S.ABCD$ whose base is a parallelogram $ABCD$. Find the line of intersection of $(SAD)$ and $(SBC)$.

**Key idea.** If two planes contain two parallel lines respectively, their line of intersection is parallel to them.

**How to start**
1. Show that $AD\parallel BC$.
2. $S$ is a common point; the line of intersection passes through $S$.

**Solution**

Since $ABCD$ is a parallelogram, $AD\parallel BC$. Draw a line $d$ through $S$ parallel to $AD$. Both $S$ and $AD$ lie in $(SAD)$, so $d$ lies in this plane too.

Now look at the other plane. The same line $d$ is parallel to $BC$ and passes through $S$, so it also lies in $(SBC)$. The two planes are distinct, so $d$ is their line of intersection.
:::

### Example 3. Proving a line is parallel to a plane

To show a line is parallel to a plane, find a line inside the plane that is parallel to it.

:::example
Take a pyramid $S.ABCD$ whose base is a parallelogram $ABCD$. Let $M$ be the midpoint of $SC$ and $N$ the point where $SB$ meets $(ADM)$. Prove that $MN\parallel BC$ and that $N$ is the midpoint of $SB$.

**Key idea.** $BC\parallel AD$ so $BC\parallel(ADM)$; $(SBC)\cap(ADM)=MN$.

**How to start**
1. Prove $BC\parallel(ADM)$.
2. Find the line where $(SBC)$ meets $(ADM)$ and compare its direction with $BC$.

**Solution**

The base is a parallelogram, so $AD\parallel BC$. The line $AD$ lies in $(ADM)$, but $BC$ does not. It follows that $BC\parallel(ADM)$.

The planes $(SBC)$ and $(ADM)$ share two points, $M$ and $N$, so they meet along $MN$. If $MN$ met $BC$, that point would belong to $(ADM)$, which is impossible. Since $MN$ and $BC$ lie in the same plane, $MN\parallel BC$.

Now focus on triangle $SBC$. The line through the midpoint $M$ of $SC$ parallel to $BC$ bisects $SB$. That makes $N$ the midpoint of $SB$.
:::

### Example 4. Counting the vertices, edges and faces of a prism

Counting vertices, edges and faces of a prism is good practice in seeing a solid from all sides.

:::example
How many vertices, edges and faces does a prism whose base has $12$ sides have?

**Key idea.** a prism with an $n$-sided base has $2n$ vertices, $3n$ edges, $n+2$ faces.

**Try this.** Substitute $n=12$.

**Solution**

Consider a prism whose base is an $n$-sided polygon. Each base has $n$ vertices, so the prism has $2n$ vertices. Each base has $n$ edges and there are $n$ lateral edges, so the prism has $n+n+n=3n$ edges. The prism has $2$ bases and $n$ lateral faces, so it has $n+2$ faces.

For $n=12$, we get $2n=24$ vertices, $3n=36$ edges and $n+2=14$ faces.

So a prism whose base has $12$ sides has $24$ vertices, $36$ edges and $14$ faces.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Thinking that any three points determine a plane.**

**Common slip.** Three collinear points $A$, $B$, $C$ determine exactly one plane.

**Why?** Infinitely many planes pass through one line, like the pages of a book opened around its spine.

**Try this instead.** The three points must not be collinear.
:::

:::warning
**Thinking that two lines with no common point are parallel.**

**Common slip.** $AB$ and $CC'$ of the cuboid have no common point, so they are parallel.

**Why?** They are not coplanar, so they are skew.

**Try this instead.** Being parallel also requires being coplanar.
:::

:::warning
**Forgetting the condition $d\not\subset(P)$.**

**Common slip.** $d\parallel a$ and $a\subset(P)$, so $d\parallel(P)$.

**Why?** $d$ may lie in $(P)$.

**Try this instead.** We also need $d\not\subset(P)$.
:::

:::warning
**Thinking that two lines parallel to $(Q)$ are enough.**

**Common slip.** $(P)$ contains two lines $a\parallel b$ both parallel to $(Q)$, so $(P)\parallel(Q)$.

**Why?** Two planes that meet along a line $c$ can contain two parallel lines $a$, $b$ both parallel to $c$.

**Try this instead.** The two lines must intersect.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Two lines can appear to cross in a sketch even when they never meet in space. Can you find a plane that contains them both?

### Recall

:::exercise Recall
How many faces, edges and vertices does a pyramid whose base has $7$ sides have?

::hint
**Key idea.** a pyramid whose base has $n$ sides has $n+1$ faces, $2n$ edges and $n+1$ vertices.

**Try this.** Substitute $n=7$.

::solution
A pyramid whose base is an $n$-sided polygon has $n$ lateral faces (each a triangle) and $1$ base; it has $n$ base edges and $n$ lateral edges; and it has $n$ base vertices and $1$ apex.

For $n=7$:
$$\text{faces}=n+1=8,\quad\text{edges}=n+n=2n=14,\quad\text{vertices}=n+1=8.$$

So a pyramid whose base has $7$ sides has $8$ faces, $14$ edges and $8$ vertices.
:::

:::exercise Recall
At the same moment, a vertical tree casts a shadow $12$ m long and a vertical stake $2$ m tall casts a shadow $1.6$ m long. Find the height of the tree.

::hint
**Key idea.** $\dfrac{\text{height}}{\text{shadow}}$ is the same for every vertical object.

**Try this.** Write the proportion $\dfrac{h}{12}=\dfrac{2}{1.6}$.

::solution
At the same moment the sun's rays are parallel, so the shadows of vertical objects on level ground are their parallel projections. Parallel projection preserves ratios of lengths, so the height and the shadow length of the two objects are proportional.

Let $h$ (m) be the height of the tree ($h>0$). We have
$$\frac{h}{12}=\frac{2}{1.6}.$$

Hence
$$h=\frac{12\cdot2}{1.6}=15.$$

So the tree is $15$ m tall.
:::

### Understanding

:::exercise Understanding
Take a parallelepiped $ABCD.A'B'C'D'$. Prove that $(ABB'A')\parallel(CDD'C')$.

::hint
**Key idea.** The condition for two planes to be parallel; the faces of a parallelepiped are parallelograms.

**How to start**
1. Prove $AB\parallel(CDD'C')$ and $AA'\parallel(CDD'C')$.
2. $AB$ and $AA'$ meet at $A$.

::solution
To prove that two planes are parallel, we show that one plane contains two intersecting lines that are both parallel to the other plane.

We have $AB\parallel CD$ (opposite sides of the parallelogram $ABCD$), $CD\subset(CDD'C')$ and $AB\not\subset(CDD'C')$. Hence $AB\parallel(CDD'C')$.

We have $AA'\parallel DD'$ (lateral edges of the parallelepiped), $DD'\subset(CDD'C')$ and $AA'\not\subset(CDD'C')$. Hence $AA'\parallel(CDD'C')$.

The plane $(ABB'A')$ contains the two lines $AB$ and $AA'$, which meet at $A$ and are both parallel to $(CDD'C')$.

So $(ABB'A')\parallel(CDD'C')$.

**Answer.** $(ABB'A')\parallel(CDD'C')$.
:::

:::exercise Understanding
Take a parallelepiped $ABCD.A'B'C'D'$. Prove that $AB\parallel(CDD'C')$ and $AC\parallel(A'B'C'D')$.

::hint
**Key idea.** The faces of a parallelepiped are parallelograms; $d\parallel a\subset(P)$ and $d\not\subset(P)$ give $d\parallel(P)$.

**How to start**
1. $AB\parallel CD$ and $CD\subset(CDD'C')$.
2. $AC\parallel A'C'$ and $A'C'\subset(A'B'C'D')$.

::solution
We use the criterion: if a line $d$ does not lie in a plane $(P)$ and is parallel to a line lying in $(P)$, then $d\parallel(P)$.

Prove $AB\parallel(CDD'C')$. Since $ABCD$ is a parallelogram, $AB\parallel CD$. The line $CD$ lies in $(CDD'C')$, while $AB$ does not lie in $(CDD'C')$. Hence $AB\parallel(CDD'C')$.

Prove $AC\parallel(A'B'C'D')$. Since $AA'\parallel CC'$ and $AA'=CC'$, $AA'C'C$ is a parallelogram, so $AC\parallel A'C'$. The line $A'C'$ lies in $(A'B'C'D')$, while $AC$ does not lie in $(A'B'C'D')$. Hence $AC\parallel(A'B'C'D')$.

So $AB\parallel(CDD'C')$ and $AC\parallel(A'B'C'D')$.

**Answer.** $AB\parallel(CDD'C')$; $AC\parallel(A'B'C'D')$.
:::

:::exercise Understanding
Take a tetrahedron $ABCD$. Prove that the lines $AC$ and $BD$ are skew.

::hint
**Key idea.** If two lines are coplanar, all their points are coplanar.

**Try this.** Suppose $AC$ and $BD$ are coplanar and find a contradiction.

::solution
Suppose $AC$ and $BD$ lie in one plane. Then the four points $A$, $B$, $C$, $D$ are coplanar, which contradicts $ABCD$ being a tetrahedron. So $AC$ and $BD$ are skew.

**Answer.** $AC$ and $BD$ are skew.
:::

### Application

:::exercise Application
Three parallel planes meet two transversals $d$, $d'$ at $A$, $B$, $C$ and $A'$, $B'$, $C'$. Given $AB=3$, $BC=5$ and $A'C'=24$, find $A'B'$ and $B'C'$.

::hint
**Key idea.** $\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}$ with $AC=AB+BC$.

**How to start**
1. Find $AC$.
2. Find $A'B'$, then $B'C'=A'C'-A'B'$.

::solution
Three parallel planes cut two transversals $d$, $d'$ into proportional segments (the intercept theorem in space), so
$$\frac{AB}{AC}=\frac{A'B'}{A'C'}.$$

Since $B$ lies between $A$ and $C$, we have $AC=AB+BC=3+5=8$.

Substituting, we get
$$\frac{A'B'}{24}=\frac38\ \Rightarrow\ A'B'=\frac38\cdot24=9.$$

Since $B'$ lies between $A'$ and $C'$, we have $B'C'=A'C'-A'B'=24-9=15$.

So $A'B'=9$ and $B'C'=15$.
:::

:::exercise Application
Suppose three parallel boards of a bookshelf divide a stick $1.2$ m long into two parts in the ratio $3:5$. Another stick $2.4$ m long is also cut by the same three boards. Find the parts of both sticks.

::hint
**Key idea.** By the intercept theorem in space, both sticks are divided in the same ratio.

**How to start**
1. Divide $1.2$ m in the ratio $3:5$.
2. Divide $2.4$ m in the same ratio.

::solution
Three parallel boards cut two sticks into proportional parts. Hence the $2.4$ m stick is also divided into two parts (upper and lower) in the ratio $3:5$.

The total number of parts is $3+5=8$.

The $1.2$ m stick: each part is $1.2\div8=0.15$ m. So the upper part is
$$\frac38\cdot1.2=0.45\ \text{(m)},$$
and the lower part is $1.2-0.45=0.75$ m.

The $2.4$ m stick: the upper part is
$$\frac38\cdot2.4=0.9\ \text{(m)},$$
and the lower part is $2.4-0.9=1.5$ m.

So the $1.2$ m stick is divided into parts of $0.45$ m and $0.75$ m, and the $2.4$ m stick into parts of $0.9$ m and $1.5$ m.
:::

:::exercise Application
Take four non-coplanar points $A$, $B$, $C$, $D$. Decide whether each statement is true or false.

a) The points $A$, $B$, $C$ are not collinear.

b) The lines $AB$ and $CD$ may meet.

c) The planes $(ABC)$ and $(ABD)$ have the line $AB$ as their line of intersection.

d) Exactly $3$ planes pass through three of the four given points.

::hint
**Key idea.** If two lines meet, they lie in one plane.

**How to start**
1. b) If $AB$ meets $CD$, are the four points coplanar?
2. c) $A$, $B$ are two common points.
3. d) Count the sets of three.

::solution
a) **True.** If $A$, $B$, $C$ were collinear, they would be coplanar with $D$ (a line and a point always lie in a plane), contradicting the assumption that the four points are non-coplanar.

b) **False.** If $AB$ and $CD$ met, they would lie in one plane, and then the four points $A$, $B$, $C$, $D$ would be coplanar, contradicting the assumption. So $AB$ and $CD$ cannot meet.

c) **True.** The points $A$ and $B$ lie in both $(ABC)$ and $(ABD)$. These planes are distinct (because $D\notin(ABC)$), so their line of intersection is $AB$.

d) **False.** The four points are non-coplanar and no three of them are collinear, so each set of three points determines a plane. There are $\dbinom{4}{3}=4$ such sets, so there are $4$ planes $(ABC)$, $(ABD)$, $(ACD)$, $(BCD)$, not $3$.

So statements a), c) are true; statements b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

### Challenge

:::exercise Challenge
At one moment, a person $1.7$ m tall standing upright casts a shadow $1.2$ m long on level ground, and the shadow of a building on the same ground is $24$ m long. Find the height of the building (treat it as vertical).

::hint
**Key idea.** The ratio of height to shadow is the same for all vertical objects at the same moment.

**How to start**
1. Find the ratio $\dfrac{1.7}{1.2}$.
2. Multiply by $24$.

::solution
At the same moment the sun's rays are parallel, so the height of a vertical object is proportional to the length of its shadow on level ground.

Let $h$ (m) be the height of the building ($h>0$). We have
$$\frac{h}{24}=\frac{1.7}{1.2}.$$

Hence
$$h=\frac{24\cdot1.7}{1.2}=34.$$

So the building is $34$ m tall.
:::

:::exercise Challenge
In the pyramid $S.ABC$, the points $M$, $N$ and $P$ lie on $SA$, $SB$ and $SC$ respectively, with $SM/SA=SN/SB=SP/SC=2/3$. Prove that $(MNP)\parallel(ABC)$. Find the ratio of the area of triangle $MNP$ to the area of triangle $ABC$.

::hint
Look at two triangular faces that share an edge. Which pairs of lines must be parallel because the ratios are equal?

::solution
In triangles $SAB$ and $SAC$, the equal ratios give $MN\parallel AB$ and $MP\parallel AC$. These are two pairs of corresponding intersecting lines, so the planes are parallel. Triangle $MNP$ is a scaled copy of triangle $ABC$ with scale factor $2/3$. Its area is therefore $(2/3)^2=4/9$ of the original area.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Lines and planes in space](lesson:lines-planes-space)
- [Parallel lines in space](lesson:parallel-lines-space)
- [A line parallel to a plane](lesson:line-plane-parallel)
- [Parallel planes](lesson:parallel-planes)
- [Parallel projection](lesson:parallel-projection)

When you can work through the examples on your own, the [chapter review test](review:parallel-space) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
