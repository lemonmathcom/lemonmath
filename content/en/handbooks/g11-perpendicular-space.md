---
title: "Perpendicularity, angles, distances and volumes"
slug: perpendicularity-angles-distances-and-volumes-grade-11
grade: 11
chapter: perpendicular-space
description: "Explore perpendicularity, angles, distances and volumes with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

One diagonal brace runs across the top of a bookcase and another across its base. How can you measure the angle between the braces when they don’t meet?

Measuring an angle between lines that never meet is one of the new ideas of solid geometry. This guide covers perpendicularity, orthogonal projection, angles and distances in space.

## Key ideas

:::definition Angle between two lines in space
Let $a$, $b$ be two lines in space. Take any point $O$ and draw $a'\parallel a$ and $b'\parallel b$ through $O$. The **angle between** $a$ and $b$, written $\angle(a, b)$, is the angle between $a'$ and $b'$ (a measure from $0^\circ$ to $90^\circ$). If $a\parallel b$ or $a\equiv b$ then $\angle(a, b)=0^\circ$.

Two lines $a$, $b$ are called **perpendicular** if $\angle(a, b)=90^\circ$; we write $a\perp b$.
:::

:::theorem Condition for a line to be perpendicular to a plane
If a line $d$ is perpendicular to two **intersecting** lines $a$, $b$ that both lie in $(P)$, then $d\perp(P)$.
:::

:::definition The angle between a line and a plane
Let $d$ be a line and $(P)$ a plane.
- If $d\perp(P)$, the angle between $d$ and $(P)$ is $90^\circ$.
- If $d$ is not perpendicular to $(P)$, the angle between $d$ and $(P)$ is the angle between $d$ and its projection $d'$ onto $(P)$. We write $\angle(d, (P))$.
- If $d\parallel(P)$ or $d\subset(P)$, the angle is defined to be $0^\circ$.
:::

:::definition Plane angle of a dihedral angle
Take a point $O\in d$. In $(\alpha)$ draw the ray $Ox\perp d$, and in $(\beta)$ draw the ray $Oy\perp d$. The angle $\angle xOy$ is the **plane angle** of the dihedral angle, and the **measure of the dihedral angle** is the measure of $\angle xOy$ (from $0^\circ$ to $180^\circ$).
:::

:::theorem Test for perpendicular planes
If a plane $(\alpha)$ contains a line $a$ that is perpendicular to a plane $(\beta)$, then $(\alpha)\perp(\beta)$.
:::

:::definition Distance from a point to a line and to a plane
- The **distance from a point $M$ to a line $\Delta$** is the length of segment $MH$, where $H$ is the orthogonal projection of $M$ onto $\Delta$. We write $d(M,\Delta)$.
- The **distance from a point $M$ to a plane $(P)$** is the length of segment $MH$, where $H$ is the orthogonal projection of $M$ onto $(P)$. We write $d(M,(P))$.
:::

:::definition Distance between two skew lines
Let $a$ and $b$ be skew lines. Let $(Q)$ be the plane containing $b$ and parallel to $a$. The **distance between $a$ and $b$** equals the distance between $a$ and $(Q)$, written $d(a,b)$.
:::

:::theorem Volume of a pyramid
A pyramid with base area $B$ and height $h$ has volume
$$V=\frac13Bh.$$
:::

:::theorem Volume of a frustum of a regular pyramid
A frustum of a regular pyramid with base areas $B$ and $B'$ and height $h$ has volume
$$V=\frac13h\left(B+\sqrt{BB'}+B'\right).$$
:::

## Worked examples

### Example 1. The angle between two diagonal braces

Use this to find the angle between two lines, even when they do not meet.

:::example
Suppose the frame of a bookcase is a cuboid $ABCD.A'B'C'D'$ with $AB=40$ cm, $AD=90$ cm, $AA'=30$ cm (hypothetical figures). What angle do the diagonal bars $AC$ (on the base) and $B'D'$ (on the top face) make with each other (to one decimal place of a degree)?

**Key idea.** $B'D'\parallel BD$; the cosine rule for triangle $OAB$, where $O$ is the centre of the rectangle.

**How to start**
1. Find $AC$ and $OA$, $OB$.
2. Find $\cos\angle AOB$ and take the acute angle.

**Solution**

Since $B'D'\parallel BD$, we have $\angle(AC, B'D')=\angle(AC, BD)$. Let $O$ be the intersection of $AC$ and $BD$; the required angle is the acute angle between $AC$ and $BD$ at $O$.

The base $ABCD$ is a rectangle, so
$$AC=BD=\sqrt{AB^2+AD^2}=\sqrt{40^2+90^2}=\sqrt{9700}.$$
$O$ is the midpoint of $AC$ and $BD$, so $OA=OB=\dfrac{\sqrt{9700}}{2}$, hence $OA^2=OB^2=\dfrac{9700}{4}=2425$.

By the cosine rule in triangle $OAB$,
$$\cos\angle AOB=\frac{OA^2+OB^2-AB^2}{2\cdot OA\cdot OB}=\frac{2\cdot2425-40^2}{2\cdot2425}=\frac{3250}{4850}\approx0.6701.$$

Since $\cos\angle AOB>0$, the angle $\angle AOB$ is acute and $\angle AOB\approx47.9^\circ$. This is the angle between the lines $AC$ and $BD$.

So the two diagonal bars make an angle of about $47.9^\circ$.
:::

### Example 2. Which lines are perpendicular in a pyramid?

A line is perpendicular to a plane when it is perpendicular to two intersecting lines in that plane.

:::example
Decide whether each statement is true or false. The pyramid $S.ABCD$ has a square base $ABCD$ and $SA\perp(ABCD)$.

a) $AC\perp(SBD)$.

b) $BD\perp(SAC)$.

c) $AD\perp(SCD)$.

d) $BC\perp(SAB)$.

**Key idea.** The condition for perpendicularity to two intersecting lines; the diagonals of a square are perpendicular.

**How to start**
1. For each part, find two intersecting lines in the plane in question.
2. Check whether each is perpendicular to the given line.

**Solution**

Since $ABCD$ is a square, $AC\perp BD$ and $AB\perp BC$. Since $SA\perp(ABCD)$, $SA$ is perpendicular to every line lying in $(ABCD)$.

a) **False.** If $AC\perp(SBD)$, then $AC\perp SD$. Then $AC$ is perpendicular to the two lines $SA$ and $SD$, which intersect at $S$ in $(SAD)$, so $AC\perp(SAD)$ and $AC\perp AD$. This is a contradiction, because the angle $CAD$ is $45^\circ$. So $AC$ is not perpendicular to $(SBD)$.

b) **True.** We have $BD\perp AC$ and $BD\perp SA$ (since $SA\perp(ABCD)$ and $BD\subset(ABCD)$). The lines $AC$, $SA$ intersect at $A$ and both lie in $(SAC)$. Hence $BD\perp(SAC)$.

c) **False.** If $AD\perp(SCD)$, then $AD\perp SD$. But triangle $SAD$ is right-angled at $A$ (since $SA\perp AD$), so the angle $SDA$ is acute, that is, $AD$ is not perpendicular to $SD$. So $AD$ is not perpendicular to $(SCD)$.

d) **True.** We have $BC\perp AB$ and $BC\perp SA$ (since $SA\perp(ABCD)$ and $BC\subset(ABCD)$). The lines $AB$, $SA$ intersect at $A$ and both lie in $(SAB)$. Hence $BC\perp(SAB)$.

So statements b), d) are true; statements a), c) are false.

**Answer.** a) False; b) True; c) False; d) True.
:::

### Example 3. Checking claims about lines and planes

Checking claims carefully is the best way to sharpen your picture of lines and planes in space.

:::example
Decide whether each statement is true or false. Let $d$ be a line and $(P)$ a plane.

a) If $d\perp(P)$, the angle between $d$ and $(P)$ is $90^\circ$.

b) If $d\parallel(P)$, the angle between $d$ and $(P)$ is $90^\circ$.

c) The angle between $d$ and $(P)$ can equal $120^\circ$.

d) If $d$ meets $(P)$ without being perpendicular to it, the angle between $d$ and $(P)$ is the angle between $d$ and its projection onto $(P)$.

**Key idea.** The definition of the angle between a line and a plane; the angle lies between $0^\circ$ and $90^\circ$.

**How to start**
1. Consider each case: perpendicular, parallel, intersecting.
2. Remember the range of the angle.

**Solution**

The angle between a line $d$ and a plane $(P)$ is defined as follows: if $d\perp(P)$ the angle is $90^\circ$; if $d\parallel(P)$ or $d\subset(P)$ the angle is $0^\circ$; if $d$ meets $(P)$ without being perpendicular to it, the angle is the angle between $d$ and the projection of $d$ onto $(P)$.

a) **True.** By definition, when $d\perp(P)$ the angle between $d$ and $(P)$ is $90^\circ$.

b) **False.** When $d\parallel(P)$ the angle between $d$ and $(P)$ is $0^\circ$, not $90^\circ$.

c) **False.** The angle between a line and a plane always lies in $[0^\circ, 90^\circ]$, so it cannot equal $120^\circ$.

d) **True.** By definition, if $d$ meets $(P)$ without being perpendicular to it, the angle between $d$ and $(P)$ is the angle between $d$ and its projection onto $(P)$.

So statements a), d) are true; statements b), c) are false.

**Answer.** a) True; b) False; c) False; d) True.
:::

### Example 4. Finding angles between the faces of a pyramid

The angle between two faces is measured along a line perpendicular to their common edge.

:::example
The pyramid $S.ABCD$ has a rectangular base with $AB=3$ and $AD=4$, $SA\perp(ABCD)$ and $SA=4$. Is each statement true or false?

a) $(SAB)\perp(ABCD)$.

b) $(SCD)\perp(SAD)$.

c) The angle between $(SBC)$ and $(ABCD)$ is $45^\circ$.

d) The angle between $(SCD)$ and $(ABCD)$ is $45^\circ$.

**Key idea.** The test for perpendicular planes; plane angles through the line of intersection.

**How to start**
1. a) $(SAB)$ contains $SA$.
2. b) Prove that $CD\perp(SAD)$.
3. c), d) Find the angles $\angle SBA$ and $\angle SDA$.

**Solution**

a) **True.** The plane $(SAB)$ contains the line $SA$ and $SA\perp(ABCD)$. Hence $(SAB)\perp(ABCD)$.

b) **True.** Since $ABCD$ is a rectangle, $CD\perp AD$. Since $SA\perp(ABCD)$, $SA\perp CD$. The lines $AD$ and $SA$ meet and lie in $(SAD)$, so $CD\perp(SAD)$. The plane $(SCD)$ contains $CD$, so $(SCD)\perp(SAD)$.

c) **False.** The intersection of $(SBC)$ and $(ABCD)$ is $BC$. As in part b), $BC\perp AB$ and $BC\perp SA$, so $BC\perp(SAB)$ and hence $BC\perp SB$. The plane angle of the dihedral angle is $\angle SBA$ with
$$\tan\angle SBA=\frac{SA}{AB}=\frac43\ne1.$$
So the angle between $(SBC)$ and $(ABCD)$ is not $45^\circ$.

d) **True.** The intersection of $(SCD)$ and $(ABCD)$ is $CD$. By part b), $CD\perp(SAD)$, so $CD\perp SD$; also $CD\perp AD$. So the plane angle of the dihedral angle is $\angle SDA$ with
$$\tan\angle SDA=\frac{SA}{AD}=\frac44=1,$$
hence $\angle SDA=45^\circ$. So the angle between $(SCD)$ and $(ABCD)$ is $45^\circ$.

So statements a), b), d) are true; statement c) is false.

**Answer.** a) True; b) True; c) False; d) True.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Assuming two lines perpendicular to a third must be parallel.**

**Common slip.** $AB\perp AA'$ and $AD\perp AA'$, so $AB\parallel AD$.

**Why?** This holds only within one plane; in space the two lines may meet or be skew.

**Try this instead.** $AB$ and $AD$ meet and are perpendicular to each other.
:::

:::warning
**Testing just one line in the plane.**

**Common slip.** $d\perp a$ and $a\subset(P)$, so $d\perp(P)$.

**Why?** a line perpendicular to $a$ can lean in infinitely many ways around it.

**Try this instead.** We need $d$ perpendicular to two intersecting lines of $(P)$.
:::

:::warning
**Measuring the angle against an arbitrary line in the plane.**

**Common slip.** Take any line in $(P)$ meeting $d$ and measure the angle.

**Why?** Each line of $(P)$ gives a different angle.

**Try this instead.** Use the projection $d'$, because that gives the smallest angle.
:::

:::warning
**Taking any two lines.**

**Common slip.** The angle between two planes equals the angle between any two lines, one in each plane.

**Why?** Those lines may not be perpendicular to the line of intersection.

**Try this instead.** Take two lines that are both perpendicular to the line of intersection at one point.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** For a distance to a plane, mark the foot of the perpendicular. Can you explain why your segment is perpendicular to the entire plane?

### Recall

:::exercise Recall
The pyramid $S.ABC$ has $SA\perp(ABC)$, with triangle $ABC$ right-angled at $A$, $AB=15$, $AC=20$ and $SA=16$ (in the same unit of length). Find $d(A,BC)$ and $d(A,(SBC))$.

::hint
**Key idea.** The altitude in a right-angled triangle; draw $AH\perp SK$ where $K$ is the foot of the altitude from $A$ in triangle $ABC$.

**How to start**
1. Find $BC$, then $AK$.
2. Show $BC\perp(SAK)$, draw $AH\perp SK$ and find $AH$.

::solution
$BC=\sqrt{225+400}=25$ and $AK=\dfrac{15\cdot20}{25}=12$. So $d(A,BC)=12$.

$BC\perp AK$ and $BC\perp SA$, so $BC\perp(SAK)$. Draw $AH\perp SK$; then $AH\perp BC$, so $AH\perp(SBC)$. Triangle $SAK$ is right-angled at $A$ with $SK=\sqrt{256+144}=20$, so $AH=\dfrac{16\cdot12}{20}=9.6$.

**Answer.** $d(A,BC)=12$; $d(A,(SBC))=9.6$.
:::

:::exercise Recall
The planes $(\alpha)$ and $(\beta)$ intersect along a line $d$. One of their dihedral angles has plane angle $135^\circ$. Find the angle between $(\alpha)$ and $(\beta)$.

::hint
**Key idea.** The angle between two planes is at most $90^\circ$; if the plane angle $\varphi>90^\circ$, the angle between the planes is $180^\circ-\varphi$.

**How to start**
1. Compare $135^\circ$ with $90^\circ$.
2. Take the supplement.

::solution
The angle between two intersecting planes is the smallest of the plane angles of their dihedral angles, so it does not exceed $90^\circ$. The two dihedral angles formed by $(\alpha)$ and $(\beta)$ are supplementary.

Since $135^\circ>90^\circ$, the other dihedral angle has plane angle $180^\circ-135^\circ=45^\circ$.

So the angle between $(\alpha)$ and $(\beta)$ is $45^\circ$.
:::

### Understanding

:::exercise Understanding
A cube has edge $4$. Find its volume. A cuboid has dimensions $3$, $4$, $12$: find the length of its space diagonal and its volume.

::hint
**Key idea.** $V=a^3$; $V=abc$; the diagonal is $\sqrt{a^2+b^2+c^2}$.

**How to start**
1. Find the volume of the cube.
2. Find the diagonal, then the volume of the cuboid.

::solution
A cube of edge $a$ has volume $V=a^3$. With $a=4$, we have $V=4^3=64$.

A cuboid with dimensions $a$, $b$, $c$ has space diagonal $d=\sqrt{a^2+b^2+c^2}$ and volume $V=abc$. With $a=3$, $b=4$, $c=12$, we have
$$d=\sqrt{3^2+4^2+12^2}=\sqrt{9+16+144}=\sqrt{169}=13,\qquad V=3\cdot4\cdot12=144.$$

So the cube has volume $64$; the cuboid has diagonal $13$ and volume $144$.
:::

:::exercise Understanding
The pyramid $S.ABCD$ has a rectangular base $ABCD$ with $AB=3$, $AD=4$, $SA\perp(ABCD)$ and $SA=5$. Find the angle between $SC$ and $(ABCD)$, to the nearest tenth of a degree.

::hint
**Key idea.** The projection of $SC$ onto the base is $AC$; triangle $SAC$ is right-angled at $A$.

**How to start**
1. Find $AC$ by Pythagoras' theorem.
2. Find $\tan\angle SCA=\dfrac{SA}{AC}$.

::solution
The base $ABCD$ is a rectangle, so triangle $ABC$ is right-angled at $B$. By Pythagoras' theorem,
$$AC=\sqrt{AB^2+BC^2}=\sqrt{3^2+4^2}=\sqrt{25}=5.$$

Since $SA\perp(ABCD)$, the point $A$ is the projection of $S$ onto $(ABCD)$, and $C$ lies in $(ABCD)$. Hence $AC$ is the projection of $SC$ onto $(ABCD)$, and
$$\angle(SC,(ABCD))=\angle SCA.$$

Triangle $SAC$ is right-angled at $A$ (since $SA\perp AC$), so
$$\tan\angle SCA=\frac{SA}{AC}=\frac55=1.$$
Hence $\angle SCA=45^\circ$.

So the angle between $SC$ and $(ABCD)$ is $45^\circ$ (that is, $45.0^\circ$ to the nearest tenth of a degree).
:::

:::exercise Understanding
Let $ABCD.A'B'C'D'$ be a cube. Find the angle between:

a) $AB$ and $A'D'$.

b) $AC$ and $B'D'$.

c) $AB'$ and $A'D$.

::hint
**Key idea.** Shift one line to meet the other; the diagonals of square faces are equal.

**How to start**
1. Find a line parallel to the given line through a point of the other line.
2. Look at the triangle formed.

::solution
The angle between two lines $a$, $b$ in space is the angle between two lines $a'$, $b'$ through a common point that are parallel (or equal) to $a$, $b$ respectively.

a) Since $A'D'\parallel AD$,
$$\angle(AB, A'D')=\angle(AB, AD)=\angle BAD=90^\circ$$
(because $ABCD$ is a square).

b) Since $B'D'\parallel BD$, we have $\angle(AC, B'D')=\angle(AC, BD)$. The diagonals $AC$ and $BD$ of the square $ABCD$ are perpendicular, so $AC\perp B'D'$, that is the angle between them is $90^\circ$.

c) Since $A'D\parallel B'C$ ($A'B'CD$ is a parallelogram),
$$\angle(AB', A'D)=\angle(AB', B'C)=\angle AB'C.$$
Triangle $AB'C$ has three sides $AB'$, $B'C$, $AC$ that are diagonals of equal square faces, so $AB'=B'C=CA$ and the triangle is equilateral. Hence $\angle AB'C=60^\circ$.

So the angle between $AB$ and $A'D'$ is $90^\circ$, between $AC$ and $B'D'$ is $90^\circ$, and between $AB'$ and $A'D$ is $60^\circ$.
:::

### Application

:::exercise Application
In the cube $ABCD.A'B'C'D'$, prove that:

a) $AA'\perp(ABCD)$.

b) $BD\perp(ACC'A')$.

c) $A'C'\perp(BDD'B')$.

::hint
**Key idea.** The condition for perpendicularity to two intersecting lines; if $a\parallel b$ and $a\perp(P)$ then $b\perp(P)$.

**How to start**
1. Find two intersecting lines in the plane that are perpendicular to the given line.
2. For part c, shift $A'C'$ to $AC$.

::solution
We use the criterion: if a line is perpendicular to two intersecting lines lying in a plane, then it is perpendicular to that plane.

a) The side faces of the cube are squares, so $AA'\perp AB$ and $AA'\perp AD$. The lines $AB$, $AD$ intersect at $A$ and both lie in $(ABCD)$. Hence $AA'\perp(ABCD)$.

b) Since $ABCD$ is a square, $BD\perp AC$ (diagonals of a square). Since $AA'\perp(ABCD)$ and $BD\subset(ABCD)$, we get $BD\perp AA'$. The lines $AC$, $AA'$ intersect at $A$ and both lie in $(ACC'A')$. Hence $BD\perp(ACC'A')$.

c) Similarly, $AC\perp BD$ (diagonals of the square $ABCD$). Since $BB'\parallel AA'$ and $AA'\perp(ABCD)$, we have $BB'\perp(ABCD)$, so $AC\perp BB'$. The lines $BD$, $BB'$ intersect at $B$ and both lie in $(BDD'B')$. Hence $AC\perp(BDD'B')$. Since $A'C'\parallel AC$, $A'C'\perp(BDD'B')$.

So all three statements a), b), c) are true.

**Answer.** All three statements are true.
:::

:::exercise Application
Suppose a roof is shaped like a regular pyramid $S.ABCD$ whose base is a square of side $6$ m and whose lateral edges are $5$ m (assumed figures). Find the volume of the space inside the roof, to the nearest tenth of a cubic metre.

::hint
**Key idea.** The foot of the height is the centre $O$ of the base; $SO=\sqrt{SA^2-OA^2}$.

**How to start**
1. Find $OA$, then $SO$.
2. Use $V=\dfrac13Bh$.

::solution
Let $O$ be the centre of the square $ABCD$. Since $S.ABCD$ is a regular pyramid, $SO\perp(ABCD)$, so $SO$ is the height of the pyramid.

The base is a square of side $6$ m, so the diagonal is $AC=6\sqrt2$ and $OA=\dfrac{AC}{2}=3\sqrt2$ (m). The base area is $B=6^2=36$ m$^2$.

Triangle $SOA$ is right-angled at $O$ with $SA=5$, so by Pythagoras' theorem,
$$SO=\sqrt{SA^2-OA^2}=\sqrt{25-18}=\sqrt7\ \text{(m)}.$$

Using $V=\dfrac13Bh$, we have
$$V=\frac13\cdot36\cdot\sqrt7=12\sqrt7\approx31.7\ \text{m}^3.$$

So the volume of the space inside the roof is about $31.7$ m$^3$.
:::

:::exercise Application
Suppose a roof is shaped like a pyramid $S.ABCD$ whose base $ABCD$ is a square of side $6$ m and whose lateral edges are $SA=SB=SC=SD=5$ m (assumed figures). Let $O$ be the centre of the square. Prove that $SO\perp(ABCD)$ and find the height $SO$ (to the nearest tenth of a metre).

::hint
**Key idea.** In an isosceles triangle the median is also the altitude.

**How to start**
1. Show that $SO\perp AC$ and $SO\perp BD$.
2. Find $OA$, then $SO$ in triangle $SOA$ right-angled at $O$.

::solution
Prove $SO\perp(ABCD)$. Since $ABCD$ is a square with centre $O$, $O$ is the midpoint of $AC$ and of $BD$.

Triangle $SAC$ has $SA=SC$, so it is isosceles with apex $S$, and $SO$ is a median, hence also an altitude: $SO\perp AC$. Similarly, triangle $SBD$ has $SB=SD$, so it is isosceles with apex $S$, and $SO$ is a median, so $SO\perp BD$. The lines $AC$, $BD$ intersect at $O$ and both lie in $(ABCD)$. Hence $SO\perp(ABCD)$.

Find $SO$. A square of side $6$ m has diagonal $AC=6\sqrt2$ m, so $OA=\dfrac{AC}{2}=3\sqrt2$ and $OA^2=18$. Since $SO\perp(ABCD)$ and $OA\subset(ABCD)$, triangle $SOA$ is right-angled at $O$. By Pythagoras' theorem,
$$SO^2=SA^2-OA^2=25-18=7\Rightarrow SO=\sqrt7\approx2.6.$$

So $SO\perp(ABCD)$ and the height $SO$ is about $2.6$ m.

**Answer.** $SO\perp(ABCD)$; $SO\approx2.6$ m.
:::

### Challenge

:::exercise Challenge
Suppose a roof frame is a regular triangular prism $ABC.A'B'C'$ with all edges $3$ m (hypothetical figures). Find the angle between the bar $AB'$ and the bar $A'C'$ (to one decimal place of a degree).

::hint
**Key idea.** $A'C'\parallel AC$; the side faces are squares, so $AB'=B'C=3\sqrt2$.

**How to start**
1. Shift $A'C'$ to $AC$ and look at triangle $AB'C$.
2. Use the cosine rule.

::solution
Since $A'C'\parallel AC$ (opposite sides of the rectangle $AA'C'C$),
$$\angle(AB', A'C')=\angle(AB', AC)=\angle B'AC.$$

The regular triangular prism has all edges equal to $3$, so its lateral faces are squares of side $3$. The face $ABB'A'$ is a square of side $3$, so $AB'=3\sqrt2$. The face $BCC'B'$ is a square of side $3$, so $B'C=3\sqrt2$. Also $AC=3$.

By the cosine rule in triangle $B'AC$,
$$\cos\angle B'AC=\frac{AB'^2+AC^2-B'C^2}{2\cdot AB'\cdot AC}=\frac{18+9-18}{2\cdot3\sqrt2\cdot3}=\frac{\sqrt2}{4}\approx0.3536.$$

Hence $\angle B'AC\approx69.3^\circ$. This angle is acute, so it is the angle between $AB'$ and $A'C'$.

So the angle between the bars $AB'$ and $A'C'$ is about $69.3^\circ$.
:::

:::exercise Challenge
A cube $ABCD.A'B'C'D'$ has edges of length 6. Find the angle between $AC'$ and the base, the distance from $A$ to the plane $(BCC'B')$ and the volume of the tetrahedron $A.BCC'$.

::hint
Project the space diagonal onto the base. For the volume, use triangle $BCC'$ as the base and find the perpendicular from $A$ to its plane.

::solution
The projection of $AC'$ is $AC=6\sqrt2$, so $\tan\alpha=6/(6\sqrt2)=1/\sqrt2$ and $\alpha\approx35.3^\circ$. The edge $AB$ is perpendicular to the plane $(BCC'B')$, giving a distance of 6 units. Triangle $BCC'$ has area $6\cdot6/2=18$ square units, so the volume is $18\cdot6/3=36$ cubic units.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Perpendicular lines in space](lesson:perpendicular-lines-space)
- [A line perpendicular to a plane](lesson:line-perpendicular-plane)
- [Orthogonal projection and the angle between a line and a plane](lesson:orthogonal-projection-angle)
- [Perpendicular planes](lesson:perpendicular-planes)
- [Distances in space](lesson:distances-space)
- [Volumes of solids](lesson:volumes)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:perpendicular-space) a go. If anything still feels shaky, a practice level below will help it settle.
