---
title: Lines and planes in space
description: Meet planes in space, the accepted properties, ways to determine a plane, pyramids and tetrahedra, and how to find intersection lines and points.
minutes: 25
---

:::goals
- Describe a plane and use the notation for a point lying or not lying in a plane.
- State and use the accepted properties of lines and planes in space.
- Determine a plane by three non-collinear points, by a line and a point, or by two intersecting lines.
- Recognise a pyramid and a tetrahedron, and find the line of intersection of two planes and the intersection point of a line and a plane.
:::

Have you ever slipped a folded piece of paper under one leg to stop a table from rocking? A three-legged stool rarely needs that trick, even on a slightly uneven floor.

Imagine each foot of the stool as a point. How many planes pass through three points that are not on one line? If you add a fourth leg, must its foot lie in the same plane as the other three?

## Planes and the accepted properties

### Explore: three points and a plane

A plane has no thickness and extends without end, like an ideal floor, a flat sheet of paper or still water. We usually denote a plane by a capital letter in brackets, for example $(P)$, $(Q)$, or by a Greek letter $(\alpha)$, $(\beta)$, and draw it as a parallelogram. We write $A\in(P)$ when the point $A$ lies in the plane $(P)$, and $A\notin(P)$ when it does not.

:::diagram A plane $(P)$, a line $d$ lying in $(P)$ and a point $M$ not in $(P)$
alt: A parallelogram representing the plane P, a line d through two points A and B inside the parallelogram, and a point M above the plane joined to it by a dashed segment
point P1 0,0 ""
point P2 6,0 ""
point P3 8,2.2 ""
point P4 2,2.2 ""
point A 2.2,0.8 below
point B 5.2,1.4 below-right
point X 1,0.56 ""
point Y 7,1.76 ""
point M 4.2,3.4 above
point H 4.2,1.3 ""
polygon P1 P2 P3 P4
segment X Y
segment M H dashed
label 0.9,1.9 "(P)"
label 7.0,2.6 "d"
:::

The three legs of the stool touch the ground at three points $A$, $B$, $C$ that are not collinear. We accept that exactly one plane passes through such three points, so the ideal floor containing the three legs is exactly that plane $(ABC)$. The four ends $A$, $B$, $C$, $D$ of the legs of a table may not lie in one plane, and then they cannot all touch one flat floor.

The following properties are not proved; they are accepted from experience of geometry in space.

:::theorem The accepted properties
1. Exactly one line passes through two distinct points.
2. Exactly one plane passes through three non-collinear points.
3. If a line has two distinct points in a plane, then every point of the line lies in that plane.
4. There exist four points that do not lie in one plane (four **non-coplanar** points).
5. If two distinct planes have a common point, then they have exactly one common line through that point. This line is called the **line of intersection** of the two planes.
6. In each plane, the known results of plane geometry hold.
:::

Property 3 gives meaning to "the line $d$ lies in the plane $(P)$", written $d\subset(P)$: it is enough that two points of $d$ lie in $(P)$. Property 5 gives us a way to find a line of intersection: we only need to find two common points of the two planes.

## Ways to determine a plane

From property 2 we get three ways to determine a plane.

:::theorem Three ways to determine a plane
A plane is determined uniquely by
- three non-collinear points $A$, $B$, $C$; written $(ABC)$;
- a line $d$ and a point $A$ not on $d$; written $(A, d)$;
- two intersecting lines $a$, $b$; written $(a, b)$.
:::

Why is this true? For a line $d$ and a point $A\notin d$, take two distinct points $B$, $C$ on $d$: the points $A$, $B$, $C$ are not collinear and, by property 3, $(ABC)$ contains all of $d$. For two lines $a$, $b$ meeting at $O$, take $A\in a$ and $B\in b$ different from $O$: $(OAB)$ contains both $a$ and $b$. Uniqueness follows from property 2.

## Pyramids and tetrahedra

Take a polygon $A_1A_2\dots A_n$ in a plane $(P)$ and a point $S$ not in $(P)$. Join $S$ to the vertices $A_1, \dots, A_n$. The figure made of the polygon $A_1A_2\dots A_n$ and the triangles $SA_1A_2$, $SA_2A_3$, ..., $SA_nA_1$ is called the **pyramid** $S.A_1A_2\dots A_n$. The point $S$ is the **apex**, the polygon $A_1A_2\dots A_n$ is the **base**, the triangles are the **lateral faces**, the segments $SA_i$ are the **lateral edges** and the sides of the base are the **base edges**. A pyramid whose base is a triangle, a quadrilateral, ... is called a triangular pyramid, a quadrilateral pyramid, ... A pyramid whose base has $n$ sides has $n+1$ faces ($n$ lateral faces and $1$ base), $2n$ edges and $n+1$ vertices.

:::diagram The pyramid $S.ABCD$ (dashed lines are hidden edges)
alt: A quadrilateral pyramid S.ABCD with apex S above the base ABCD, with the edges SD, AD and CD drawn dashed because they are hidden
point A 0,0 below-left
point B 3,0.5 below-right
point C 3.5,1.75 right
point D 1,2.5 left
point S 1.8,4.5 above
segment S A
segment S B
segment S C
segment A B
segment B C
segment S D dashed
segment A D dashed
segment C D dashed
:::

Take four non-coplanar points $A$, $B$, $C$, $D$. The figure made of the four triangles $ABC$, $ACD$, $ABD$, $BCD$ is called the **tetrahedron** $ABCD$. It has $4$ vertices, $6$ edges and $4$ faces. A tetrahedron whose four faces are all equilateral triangles is called a regular tetrahedron.

:::note Two basic techniques
**Finding the line of intersection of $(P)$ and $(Q)$:** find two distinct common points; the line through them is the line of intersection. One common point is often a given point (such as the apex $S$); the other is often the intersection of a line in $(P)$ with a line in $(Q)$.

**Finding the intersection of a line $d$ and a plane $(P)$:** choose an auxiliary plane $(Q)\supset d$ and find the line of intersection $\Delta=(P)\cap(Q)$; the point where $d$ meets $\Delta$ is the point we need.
:::

:::example Four non-coplanar points
Take four non-coplanar points $A$, $B$, $C$, $D$. Prove that no three of the four points are collinear. How many planes pass through three of the four points?

**Solution.** Suppose three of the points, say $A$, $B$, $C$, are collinear. Then the line containing them and the point $D$ lie in one plane (the second way to determine a plane), so the four points are coplanar, a contradiction. So no three of the points are collinear.

Each set of three points determines exactly one plane. There are $4$ such sets: $ABC$, $ABD$, $ACD$, $BCD$. These four planes are different, because if two of them coincided, all four points would be coplanar.

So there are exactly $4$ planes, and they are the four faces of the tetrahedron $ABCD$.
:::

:::diagram The pyramid $S.ABCD$ with $AB$ meeting $CD$ at $E$
alt: The pyramid S.ABCD with the lines AB and CD extended to meet at a point E on the right, and the segment SE drawn dashed
point A 0,0 below-left
point B 3,0.5 below-right
point C 3.5,1.75 right
point D 1,2.5 left
point S 1.8,4.5 above
segment S A
segment S B
segment S C
segment A B
segment B C
segment S D dashed
segment A D dashed
segment C D dashed
point E 6,1 right
segment B E dashed
segment C E dashed
segment S E dashed
:::

:::example Finding a line of intersection
Take a pyramid $S.ABCD$ whose base is a quadrilateral $ABCD$ such that $AB$ meets $CD$ at $E$. Find the line of intersection of the planes $(SAB)$ and $(SCD)$.

**Understand.** We need a line common to $(SAB)$ and $(SCD)$. By property 5, it is enough to find two distinct common points.

**Plan.** The point $S$ certainly lies in both planes. We look for a second common point in the plane of the base, using the intersection of the lines $AB$ and $CD$ given in the problem.

**Solve.** The point $S$ lies in both $(SAB)$ and $(SCD)$. Since $E\in AB$ and $AB\subset(SAB)$, we have $E\in(SAB)$. Since $E\in CD$ and $CD\subset(SCD)$, we have $E\in(SCD)$. So $E$ is also a common point, and $E\ne S$ because $E$ lies in the base plane and $S$ does not.

So the line of intersection of $(SAB)$ and $(SCD)$ is the line $SE$.

**Look back.** If $ABCD$ is a parallelogram, then $AB$ is parallel to $CD$ and there is no point $E$. This method then fails, and the line of intersection is the line through $S$ parallel to $AB$; we will prove this in the lesson on parallel lines.
:::

:::diagram The point $M$ on $SC$ and the point $N$ where $SD$ meets the plane $(MAB)$
alt: The pyramid S.ABCD with the point E, the point M on the edge SC, and the line EM extended to meet the edge SD at the point N; the segment BM is solid and the segment NA is dashed
point A 0,0 below-left
point B 3,0.5 below-right
point C 3.5,1.75 right
point D 1,2.5 left
point S 1.8,4.5 above
segment S A
segment S B
segment S C
segment A B
segment B C
segment S D dashed
segment A D dashed
segment C D dashed
point E 6,1 right
point M 2.65,3.125 right
point N 1.53,3.83 left
segment B E dashed
segment C E dashed
segment E N dashed
segment B M
segment N A dashed
:::

:::example Finding the intersection of a line and a plane
In the pyramid above, $M$ is the midpoint of $SC$. Find the point $N$ where the line $SD$ meets the plane $(MAB)$.

**Solution.** The line $SD$ lies in the plane $(SCD)$. We find the line of intersection of $(SCD)$ and $(MAB)$. The point $M\in SC\subset(SCD)$ and $M\in(MAB)$, so $M$ is a common point. The point $E=AB\cap CD$ lies in $AB\subset(MAB)$ and in $CD\subset(SCD)$, so $E$ is also a common point. So the line of intersection is the line $ME$.

In the plane $(SCD)$, the line $ME$ meets $SD$ at a point $N$. Since $N\in ME\subset(MAB)$, the point $N$ lies in $(MAB)$, and $N\in SD$.

So the point where $SD$ meets $(MAB)$ is $N=SD\cap ME$.
:::

Finally we return to the question at the start of the lesson.

:::example A three-legged stool and a four-legged table
Explain why a three-legged stool always stands firmly on a flat floor while a four-legged table can rock.

**Understand.** Treat the floor as a plane and each leg as a segment whose lower end is a point. A leg "touches the floor" when its lower end lies in the plane of the floor.

**Plan.** Use property 2 (three non-collinear points determine a plane) and property 4 (there exist four non-coplanar points).

**Solve.** The stool has three leg ends $A$, $B$, $C$ that are not collinear, so they determine exactly one plane $(ABC)$. We only need to place the stool so that the floor coincides with $(ABC)$; then all three legs touch the floor, and this can always be done. The table has four leg ends $A$, $B$, $C$, $D$ which, by property 4, may be non-coplanar, for example when one leg is slightly shorter. A plane floor contains all four points only if they are coplanar, so when they are not, one leg is off the floor and the table rocks.

**Look back.** This is why camera stands and many surveying instruments have three legs. A piece of paper under the loose leg makes the four leg ends coplanar again, so the table stops rocking.
:::

**Connections.** The three ways to determine a plane and the techniques for finding lines of intersection and intersection points will be used in the following lessons. The next lesson looks at two lines in space, which may meet, be parallel or be skew. In each plane, all the results of plane geometry can still be used (property 6).

:::warning Common mistakes
- **Thinking that any three points determine a plane.** **Incorrect** three collinear points $A$, $B$, $C$ determine exactly one plane. **Why?** Infinitely many planes pass through one line, like the pages of a book opened around its spine. **Correction** The three points must not be collinear.
- **Thinking that any four points lie in one plane.** **Incorrect** the four ends of a table's legs always lie in the floor. **Why?** The four vertices of a tetrahedron are not coplanar. **Correction** Only three non-collinear points are certain to determine a plane.
- **Finding a line of intersection from only one common point.** **Incorrect** the line of intersection of $(SAB)$ and $(SCD)$ is some line through $S$. **Why?** Many lines pass through $S$; two distinct common points are needed. **Correction** Find a second point $E=AB\cap CD$, and the line of intersection is $SE$.
- **Thinking that two distinct planes can have exactly one common point.** **Incorrect** $(P)$ and $(Q)$ have only the point $I$ in common. **Why?** By property 5, one common point means a whole common line. **Correction** Two distinct planes either have no common point or meet along a line.
:::

## Key terms

:::terms
- plane | mặt phẳng
- line | đường thẳng
- postulate (axiom) | tính chất thừa nhận
- line of intersection | giao tuyến
- coplanar | đồng phẳng
- collinear | thẳng hàng
- pyramid | hình chóp
- base | mặt đáy
- lateral face | mặt bên
- lateral edge | cạnh bên
- tetrahedron | hình tứ diện
:::

## Summary

- Exactly one line passes through two distinct points; exactly one plane passes through three non-collinear points.
- A line with two points in a plane lies entirely in that plane.
- Two distinct planes with a common point meet along a line called the line of intersection; to find it, find two common points.
- A plane is determined by: three non-collinear points; a line and a point not on it; two intersecting lines.
- A pyramid whose base has $n$ sides has $n+1$ faces, $2n$ edges and $n+1$ vertices; a tetrahedron has $4$ faces, $6$ edges and $4$ vertices.
- To find where a line $d$ meets a plane $(P)$: choose an auxiliary plane containing $d$, find its line of intersection with $(P)$, then find where $d$ meets that line.

When you look at a solid, first identify points that lie in the same plane. To find the line where two distinct planes meet, look for two distinct points they share and draw the line through them.

## Practice

**A question to start with.** Pick one edge of the base of the pyramid. How many lateral faces contain that edge?

:::exercise
How many faces, edges and vertices does a pyramid whose base has $7$ sides have?

::hint
**What you need:** a pyramid whose base has $n$ sides has $n+1$ faces, $2n$ edges and $n+1$ vertices.

**Steps:**
1. Substitute $n=7$.

::solution
A pyramid whose base is an $n$-sided polygon has $n$ lateral faces (each a triangle) and $1$ base; it has $n$ base edges and $n$ lateral edges; and it has $n$ base vertices and $1$ apex.

For $n=7$:
$$\text{faces}=n+1=8,\quad\text{edges}=n+n=2n=14,\quad\text{vertices}=n+1=8.$$

So a pyramid whose base has $7$ sides has $8$ faces, $14$ edges and $8$ vertices.

**Answer.** $8$ faces, $14$ edges, $8$ vertices.
:::

:::exercise
Take five points in space, with no three collinear and no four coplanar. How many planes pass through three of the five points?

::hint
**What you need:** each set of three non-collinear points determines exactly one plane; the planes are different because no four points are coplanar.

**Steps:**
1. Count the ways to choose three points from five.
2. Explain why the planes are all different.

::solution
Three non-collinear points determine exactly one plane. Since no three of the five given points are collinear, each set of three points determines exactly one plane.

The number of ways to choose three points from five is
$$\dbinom{5}{3}=\frac{5\cdot4\cdot3}{3\cdot2\cdot1}=10.$$

Two different sets of three give different planes. Indeed, if two different sets of three gave the same plane, their union would contain at least four points lying in that plane, contradicting the assumption that no four points are coplanar.

So $10$ planes pass through three of the five given points.

**Answer.** $10$ planes.
:::

:::exercise
Take a tetrahedron $ABCD$. Take $M$ on the edge $AB$ and $N$ on the edge $AC$ such that the line $MN$ meets the line $BC$ at $E$. Find the line of intersection of the planes $(DMN)$ and $(BCD)$.

::hint
**What you need:** two distinct common points determine the line of intersection.

**Steps:**
1. $D$ lies in both planes.
2. Show that $E$ lies in both planes.

::solution
The planes $(DMN)$ and $(BCD)$ share the point $D$.

Since $E\in MN$ and $MN\subset(DMN)$, $E\in(DMN)$. Since $E\in BC$ and $BC\subset(BCD)$, $E\in(BCD)$. So $E$ is also a common point of the two planes.

The points $D$ and $E$ are distinct, because $E$ lies on $BC\subset(ABC)$ while $D$ does not lie in $(ABC)$ ($ABCD$ is a tetrahedron). Two planes with two distinct common points $D$, $E$ meet along the line $DE$.

So the line of intersection of $(DMN)$ and $(BCD)$ is the line $DE$.

**Answer.** The line of intersection is the line $DE$.
:::

:::exercise
Take a pyramid $S.ABCD$ whose base is a quadrilateral $ABCD$ such that $AB$ meets $CD$ at $E$. Take a point $M$ on the edge $SD$. Find the point where the line $SC$ meets the plane $(MAB)$.

::hint
**What you need:** choose an auxiliary plane containing $SC$, namely $(SCD)$; find the line of intersection of $(SCD)$ and $(MAB)$.

**Steps:**
1. Point out the two common points $M$ and $E$.
2. Find where the line $ME$ meets $SC$ in $(SCD)$.

::solution
To find the point where $SC$ meets $(MAB)$, we choose the auxiliary plane containing $SC$, namely $(SCD)$, and find the line of intersection of $(SCD)$ and $(MAB)$.

The point $M\in SD$ and $SD\subset(SCD)$, so $M\in(SCD)$; also $M\in(MAB)$. The point $E\in CD$ and $CD\subset(SCD)$, so $E\in(SCD)$; also $E\in AB$ and $AB\subset(MAB)$, so $E\in(MAB)$. The points $M$, $E$ are two distinct common points, so the line of intersection of $(SCD)$ and $(MAB)$ is the line $ME$.

In the plane $(SCD)$, the lines $ME$ and $SC$ meet at a point $N$. Since $N\in ME\subset(MAB)$ and $N\in SC$, $N$ is the point where $SC$ meets $(MAB)$.

So the point where $SC$ meets $(MAB)$ is $N=SC\cap ME$.

**Answer.** The point is $N=SC\cap ME$.
:::

:::exercise
A door is attached to its frame by two hinges (treated as two fixed points) and can still swing about the axis through the two hinges. If a third fixed point, a bolt not on that axis, is added, the door can no longer swing. Explain this using the properties of planes.

::hint
**What you need:** one line passes through two points; exactly one plane passes through three non-collinear points.

**Steps:**
1. The door is part of a plane.
2. Is the plane containing two fixed points determined uniquely?

::solution
The two hinges are two distinct fixed points, so they fix exactly one line (the axis). Infinitely many planes contain this line, so the door can swing about the axis and take different positions, each position corresponding to a plane containing the axis.

When the bolt, a third fixed point not on the axis, is added, the three fixed points are not collinear. By the properties of planes, three non-collinear points determine exactly one plane. The door is part of a plane containing all three fixed points, so it can only lie in that one plane, and therefore it cannot swing.

So two points fix only a line, and the door can still swing; three non-collinear points fix a plane, and the door cannot swing.

**Answer.** Two points fix only a line; three non-collinear points fix a plane.
:::

:::exercise
Take four non-coplanar points $A$, $B$, $C$, $D$. Decide whether each statement is true or false.

a) The points $A$, $B$, $C$ are not collinear.

b) The lines $AB$ and $CD$ may meet.

c) The planes $(ABC)$ and $(ABD)$ have the line $AB$ as their line of intersection.

d) Exactly $3$ planes pass through three of the four given points.

::hint
**What you need:** if two lines meet, they lie in one plane.

**Steps:**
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

:::exercise Revision
The numbers of edges of pyramids whose bases are a triangle, a quadrilateral, a pentagon, ... (base with $n$ sides, $n=3, 4, 5, \dots$) form a sequence $(u_k)$. Prove that this sequence is an arithmetic progression, find its common difference and general term, and find the number of edges of a pyramid whose base has $20$ sides.

::hint
**What you need:** a pyramid whose base has $n$ sides has $2n$ edges; from the lesson on arithmetic progressions, $u_k=u_1+(k-1)d$.

**Steps:**
1. Write the first few terms: $6, 8, 10, \dots$.
2. Find $u_{k+1}-u_k$ and then $u_k$.

::solution
A pyramid whose base is an $n$-sided polygon has $n$ base edges and $n$ lateral edges, that is, $2n$ edges.

A triangular base ($n=3$) corresponds to $k=1$, a quadrilateral base ($n=4$) corresponds to $k=2$, and in general a base with $n=k+2$ sides corresponds to the $k$-th term. Therefore
$$u_k=2(k+2)=2k+4.$$
For $k=1$: $u_1=6$, which agrees with the triangular pyramid having $6$ edges.

Prove it is an arithmetic progression. For every $k\ge1$,
$$u_{k+1}-u_k=\left[2(k+1)+4\right]-(2k+4)=2.$$
This difference is constant, so $(u_k)$ is an arithmetic progression with first term $u_1=6$ and common difference $d=2$.

A base with $20$ sides corresponds to $k+2=20$, that is $k=18$. Its number of edges is
$$u_{18}=2\cdot18+4=40.$$

So $(u_k)$ is an arithmetic progression with common difference $2$ and general term $u_k=2k+4$; a pyramid whose base has $20$ sides has $40$ edges.

**Answer.** The arithmetic progression $u_k=2k+4$ (common difference $2$); a pyramid with a $20$-sided base has $40$ edges.
:::

:::exercise Challenge
Take three distinct planes $(P)$, $(Q)$, $(R)$ that meet in pairs along the three lines $a=(P)\cap(Q)$, $b=(Q)\cap(R)$, $c=(R)\cap(P)$. Prove that if $a$ and $b$ meet at $I$, then $I$ also lies on $c$, that is, the three lines are concurrent.

::hint
**What you need:** if a point lies in both $(R)$ and $(P)$, then it lies on their line of intersection $c$.

**Steps:**
1. Find which planes contain $I$.
2. Conclude that $I\in c$.

::solution
Since $I$ lies on the line $a=(P)\cap(Q)$, $I\in(P)$ and $I\in(Q)$.

Since $I$ lies on the line $b=(Q)\cap(R)$, $I\in(Q)$ and $I\in(R)$.

Hence $I$ lies in both $(P)$ and $(R)$. These two planes have line of intersection $c=(R)\cap(P)$, and every common point of them lies on $c$. So $I\in c$.

So $I$ lies on all three lines $a$, $b$, $c$, that is, the three lines of intersection $a$, $b$, $c$ are concurrent at $I$.

**Answer.** $I\in c$; the three lines $a$, $b$, $c$ are concurrent at $I$.
:::

## Mini test

:::quiz
::mc NB
How many planes pass through three given non-collinear points?
A. Infinitely many.
B. Two.
C. One and only one.
D. None.
::key C
This is the second accepted property. Option A is true for three collinear points.

::mc TH
How many faces does a pyramid whose base is a hexagon have?
A. $6$.
B. $12$.
C. $8$.
D. $7$.
::key D
A pyramid with a hexagonal base has $6$ lateral faces and $1$ base, so $7$ faces. Option A omits the base, and option B is the number of edges.

::mc NB
Two distinct planes have a common point. Which statement is true?
A. The two planes have exactly one common line through that point.
B. The two planes have no other common point.
C. The two planes coincide.
D. The two planes have exactly three common points.
::key A
By the fifth accepted property, two distinct planes with a common point meet along a line (the line of intersection).

::mc TH
Which of the following does not always determine exactly one plane?
A. Three non-collinear points.
B. Any three points.
C. A line and a point not on it.
D. Two intersecting lines.
::key B
Three collinear points lie in infinitely many planes, so any three points need not determine a unique plane. Options A, C and D are the three ways to determine a plane.

::tf TH NB VD TH
Take a pyramid $S.ABCD$ whose base is a convex quadrilateral $ABCD$ with diagonals $AC$ and $BD$ meeting at $O$. Decide whether each statement is true or false.
a) The point $O$ lies in the plane $(SAB)$.
b) The point $O$ lies in the plane $(SBD)$.
c) The line of intersection of $(SAC)$ and $(SBD)$ is the line $AC$.
d) The line $BD$ meets the plane $(SAC)$ at $O$.
::key F T F T
a) False: $O$ lies inside the quadrilateral, not on the line $AB$, so it is not in $(SAB)$. b) True: $O\in BD\subset(SBD)$. c) False: the line of intersection is $SO$. d) True: $O\in AC\subset(SAC)$ and $O\in BD$.

::sa TH
A regular tetrahedron has edges of length $6$ cm. What is the total length of all its edges, in centimetres?
::key 36
A tetrahedron has $6$ edges, each $6$ cm long, so the total is $6\cdot6=36$ cm.

::sa VD
Take seven points in space, with no three collinear and no four coplanar. How many planes pass through three of the seven points?
::key 35
The number of ways to choose three points from seven is $\dbinom{7}{3}=35$, and these planes are all different.

::sa TH
Some campers put up four poles whose tops $A$, $B$, $C$, $D$ do not all lie in one plane. Each triangular sheet is stretched flat over the tops of three poles. In how many ways can they choose the three poles for a sheet?
::key 4
Three points that are not in a straight line determine a plane. There are $4$ choices: $ABC$, $ABD$, $ACD$, $BCD$.
:::
