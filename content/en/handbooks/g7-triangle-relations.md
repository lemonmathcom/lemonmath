---
title: "Relations in a triangle and concurrent lines"
slug: relations-in-a-triangle-and-concurrent-lines-grade-7
grade: 7
chapter: g7-triangle-relations
description: "Review Grade 7 maths with 4 worked examples and 10 practice problems with hints and solutions. Three medians meet at a special point. Can you use it to find hidden lengths?"
---

## Getting started

Three medians meet at a special point. Can you use it to find hidden lengths?

**Check your thinking.** Write down a first step for each example before reading the method. If you choose a different route, test your result against the original information. In the practice section, open a hint once you can say where you got stuck.

## Key ideas

:::theorem Angles and opposite sides
In any triangle:
- the angle opposite the longer side is the larger angle: if $AC>AB$ then $\angle B>\angle C$;
- the side opposite the larger angle is the longer side: if $\angle B>\angle C$ then $AC>AB$.

In short: the larger angle faces the longer side, and the smaller angle faces the shorter side.
:::

:::theorem The perpendicular is the shortest line
Among the perpendicular and the oblique lines drawn from a point outside a line to that line, the perpendicular is the shortest.
:::

:::theorem The triangle inequality
In a triangle, each side is shorter than the sum of the other two sides:
$$BC<AB+AC,\qquad AB<AC+BC,\qquad AC<AB+BC.$$
Hence each side is longer than the difference of the other two sides:
$$|AB-AC|<BC<AB+AC.$$
:::

:::theorem Property of the three medians
Let triangle $ABC$ have centroid $G$ and median $AM$. Then
$$AG=\frac23AM,\qquad GM=\frac13AM,\qquad AG=2GM.$$
The same holds for the other two medians.
:::

:::theorem Property of the three angle bisectors
The three angle bisectors of a triangle pass through one point $I$. The point $I$ lies inside the triangle and is equidistant from the three sides of the triangle.
:::

:::theorem Property of the perpendicular bisector
- Every point on the perpendicular bisector of a segment is equidistant from the two endpoints of the segment.
- Conversely, a point equidistant from the two endpoints of a segment lies on the perpendicular bisector of the segment.
:::

:::theorem Concurrency of the perpendicular bisectors
The three perpendicular bisectors of the sides of a triangle pass through one point. This point is equidistant from the three vertices of the triangle.
:::

:::theorem Concurrency of the altitudes
The three altitudes of a triangle pass through one point. This point is called the **orthocentre** of the triangle.
:::

## Four worked problems

### Problem 1. Angles and opposite sides in a triangle. The perpendicular and oblique lines from a point

:::example
Suppose three friends Lan, Mai and Hà stand at three points $L$, $M$, $H$ on a playground, forming triangle $LMH$. A surveyor finds $\angle L=50^\circ$, $\angle M=75^\circ$, $\angle H=55^\circ$. Which two friends stand furthest apart? Which two stand closest together?

**What you need:** the distance between two friends is the length of the side joining their corners; the side opposite the largest angle is the longest.

**Steps:**
1. Find the largest and the smallest of the three angles.
2. The side opposite $\angle M$ is $LH$, and the side opposite $\angle L$ is $MH$.
3. Which friends does each side join?

**Solution**

In triangle $LMH$ we have $50^\circ+75^\circ+55^\circ=180^\circ$. We see that $\angle L=50^\circ<\angle H=55^\circ<\angle M=75^\circ$.

By the theorem on angles and opposite sides, the side opposite $\angle M$, which is $LH$, is the longest, and the side opposite $\angle L$, which is $MH$, is the shortest.

So Lan and Hà stand furthest apart, and Mai and Hà stand closest together.

**Answer.** Furthest apart: Lan and Hà; closest: Mai and Hà.
:::

### Problem 2. The triangle inequality

:::example
Minh has a piece of wire $24$ cm long and wants to bend it into a triangle whose three sides are whole numbers of centimetres. What is the greatest possible length of the longest side?

**What you need:** the longest side is shorter than the sum of the other two.

**Steps:**
1. Let the longest side be $c$; the other two sides add up to $24-c$.
2. Write the triangle inequality for $c$, find the largest $c$, then check it.

**Solution**

Let the longest side be $c$ (cm). The other two sides add up to $24-c$. By the triangle inequality, $c<24-c$, so $c<12$. Since $c$ is a whole number, $c\le 11$.

For $c=11$, take the sides $11$; $11$; $2$: the largest is $11$ and $11+2=13>11$, so this works.

So the longest side can be at most $11$ cm. (Remark: the longest side is always less than half the perimeter.)

**Answer.** $11$ cm.
:::

### Problem 3. Concurrency of the medians and of the angle bisectors

:::example
Triangle $ABC$ has $\widehat B=64^\circ$ and $\widehat C=56^\circ$. The bisectors of angles $B$ and $C$ meet at $I$.

a) Find $\widehat A$.

b) Find $\widehat{IBC}$ and $\widehat{ICB}$.

c) Find $\widehat{BIC}$.

**What you need:** the three angles of a triangle add up to $180^\circ$; a bisector halves an angle.

**Steps:**
1. Find $\widehat A$ from the angle sum.
2. Halve $\widehat B$ and $\widehat C$.
3. Use the angle sum of triangle $IBC$.

**Solution**

a) In triangle $ABC$ the three angles add up to $180^\circ$, so
$$\widehat A=180^\circ-\widehat B-\widehat C=180^\circ-64^\circ-56^\circ=60^\circ.$$

b) Since $BI$ bisects angle $B$,
$$\widehat{IBC}=\frac{\widehat B}{2}=64^\circ\div2=32^\circ.$$

Since $CI$ bisects angle $C$,
$$\widehat{ICB}=\frac{\widehat C}{2}=56^\circ\div2=28^\circ.$$

c) In triangle $BIC$ the three angles add up to $180^\circ$, so
$$\widehat{BIC}=180^\circ-\widehat{IBC}-\widehat{ICB}=180^\circ-32^\circ-28^\circ=120^\circ.$$

So $\widehat A=60^\circ$; $\widehat{IBC}=32^\circ$, $\widehat{ICB}=28^\circ$; $\widehat{BIC}=120^\circ$.

**Answer.** a) $60^\circ$; b) $32^\circ$ and $28^\circ$; c) $120^\circ$.
:::

### Problem 4. Concurrency of the perpendicular bisectors and of the altitudes

:::example
Triangle $ABC$ is isosceles at $A$ and $M$ is the midpoint of $BC$. Prove that the orthocentre $H$ of triangle $ABC$ lies on the line $AM$.

**What you need:** in a triangle isosceles at $A$, $AM$ is the perpendicular bisector of $BC$ and the altitude from $A$.

**Steps:**
1. Prove that $AM$ is the altitude from $A$.
2. Use the fact that the three altitudes meet at $H$.

**Solution**

Since $AB=AC$ and $MB=MC$, the points $A$ and $M$ both lie on the perpendicular bisector of $BC$, so $AM\perp BC$. Hence $AM$ is the altitude from $A$.

The orthocentre $H$ is on all three altitudes, so $H$ lies on the altitude from $A$, that is, $H\in AM$.

So the orthocentre $H$ lies on $AM$.

**Answer.** $H\in AM$.
:::

## Common mistakes

:::warning
**Pairing a side with the wrong angle.** **Incorrect** $\angle A$ is the largest, so $AB$ is the longest side. **Why?** $AB$ is not opposite the vertex $A$; it just passes through $A$. **Correction** The side opposite $\angle A$ is $BC$, so $BC$ is the longest.
:::

:::warning
**Checking only the two short sides and skipping the longest.** **Incorrect** for $3$; $4$; $8$, working out $3+8>4$ and $4+8>3$ and concluding that a triangle exists. **Why?** Those two inequalities are always true when one number is large; you must compare the longest side. **Correction** $3+4=7<8$, so no triangle exists.
:::

:::warning
**Mixing up $\dfrac13$ and $\dfrac23$.** Many people slip here. Wrong: $G$ is the centroid and $AM=18$ cm, so $AG=\dfrac13\cdot18=6$ cm. Why it is wrong: $AG$ is the longer part, measured from the vertex to $G$. Right: $AG=\dfrac23\cdot18=12$ cm and $GM=6$ cm.
:::

:::warning
**Confusing a perpendicular bisector with an altitude.** **Incorrect** "the altitude from $A$ always passes through the midpoint of $BC$". **Why?** An altitude only has to be perpendicular to $BC$; it passes through the midpoint of $BC$ when the triangle is isosceles at $A$. **Correction** a perpendicular bisector passes through the midpoint and is perpendicular; an altitude passes through the vertex and is perpendicular.
:::

## Practice at four levels

### Recall

:::exercise Recall
Which of the following sets of lengths (in cm) are the sides of a triangle?

a) $6$; $8$; $10$.

b) $4$; $9$; $13$.

c) $5$; $6$; $12$.

::hint
**What you need:** three lengths $a\le b\le c$ are the sides of a triangle when $c<a+b$.

**Steps:**
1. Find the largest of the three numbers.
2. Compare it with the sum of the other two.

::solution
a) We have $6+8=14>10$, so a triangle exists.

b) Since $4+9=13$, the two shorter segments can span the longest one only if they lie on a straight line. Their lengths must add up to more than the longest side to form a triangle. These three segments therefore cannot form a triangle.

c) We have $5+6=11<12$, so no triangle exists.

So only the set in a) gives the sides of a triangle.

**Answer.** a) Yes; b) No; c) No.
:::

:::exercise Recall
Let $AB$ be a segment.

a) The point $M$ lies on the perpendicular bisector of $AB$ and $MA=7$ cm. Find $MB$.

b) The point $N$ has $NA=NB=9$ cm. On which line does $N$ lie?

::hint
**What you need:** a point on the perpendicular bisector of a segment is equidistant from the endpoints, and conversely.

**Steps:**
1. a) Use the direct property.
2. b) Use the converse.

::solution
a) Since $M$ lies on the perpendicular bisector of $AB$, $MB=MA=7$ cm.

b) Since $NA=NB$, $N$ lies on the perpendicular bisector of $AB$.

So a) $MB=7$ cm; b) $N$ lies on the perpendicular bisector of $AB$.

**Answer.** a) $7$ cm; b) the perpendicular bisector of $AB$.
:::

### Understanding

:::exercise Understanding
Triangle $ABC$ has centroid $G$ and median $AM=15$ cm.

a) Write the ratio $\dfrac{AG}{AM}$.

b) Find $AG$ and $GM$.

::hint
**What you need:** $AG=\dfrac23AM$ and $GM=\dfrac13AM$.

**Steps:**
1. Write the ratio using the property of the three medians.
2. Multiply $15$ by $\dfrac23$, then by $\dfrac13$.

::solution
The centroid $G$ of triangle $ABC$ is the point where the three medians meet, and $G$ lies on the median $AM$ so that $AG=\dfrac23AM$.

a) By the property of the centroid,
$$\frac{AG}{AM}=\frac23.$$

b) Substituting $AM=15$ cm into $AG=\dfrac23AM$, we get
$$AG=\frac23\cdot15=10\ (\text{cm}).$$

Since $G$ lies between $A$ and $M$,
$$GM=AM-AG=15-10=5\ (\text{cm}),$$
which also equals $\dfrac13\cdot15=5$ (cm).

So $\dfrac{AG}{AM}=\dfrac23$, $AG=10$ cm and $GM=5$ cm.

**Answer.** a) $\dfrac23$; b) $AG=10$ cm, $GM=5$ cm.
:::

:::exercise Understanding
Triangle $ABC$ is right-angled at $C$. Which point is its orthocentre? Explain.

::hint
**What you need:** an altitude from a vertex is perpendicular to the opposite side.

**Steps:**
1. Find the altitudes from $A$ and from $B$.
2. Find where they meet.

::solution
Since $CA\perp CB$, $CA$ is the altitude from $A$ (perpendicular to $BC$) and $CB$ is the altitude from $B$ (perpendicular to $AC$). These two lines meet at $C$.

So the orthocentre of the triangle is the point $C$.

**Answer.** The point $C$.
:::

:::exercise Understanding
Triangle $ABC$ has $\angle B>90^\circ$. Prove that $AC$ is the longest side of the triangle.

::hint
**What you need:** the three angles add up to $180^\circ$; the side opposite the larger angle is longer.

**Steps:**
1. From $\angle B>90^\circ$, deduce that $\angle A+\angle C<90^\circ$.
2. Then compare $\angle A$ and $\angle C$ with $\angle B$.
3. The side opposite $\angle B$ is $AC$.

::solution
In triangle $ABC$ we have $\angle A+\angle B+\angle C=180^\circ$ and $\angle B>90^\circ$, so $\angle A+\angle C<90^\circ$. Hence $\angle A<90^\circ<\angle B$ and $\angle C<90^\circ<\angle B$.

So $\angle B$ is the largest angle. By the theorem on angles and opposite sides, the side opposite $\angle B$, which is $AC$, is longer than the side opposite $\angle A$, which is $BC$, and longer than the side opposite $\angle C$, which is $AB$.

Hence $AC$ is the longest side.

**Answer.** $AC>BC$ and $AC>AB$.
:::

### Application

:::exercise Application
For each task below, do you need the medians or the angle bisectors? Why?

a) Placing a well on a triangular plot of land so that the well is equidistant from the three sides of the plot.

b) Finding the point where one fingertip can hold a triangle of card level.

::hint
**What you need:** the three bisectors meet at the point equidistant from the three sides; the three medians meet at the centroid.

**Steps:**
1. Which task needs "equidistant from the three sides"?
2. Which task needs the centroid?

::solution
Recall that the three angle bisectors of a triangle meet at a point equidistant from the three sides, and the three medians meet at the centroid, the balancing point of the triangle.

a) The well must be equidistant from the three sides of the triangular plot. The meeting point $I$ of the three angle bisectors has this property.

So we use the three angle bisectors; the well is placed at their meeting point $I$.

b) For the triangle of card to balance on one finger, it must be held exactly at the centroid. The centroid is the meeting point of the three medians.

So we use the three medians; the fingertip is placed at their meeting point.

**Answer.** a) the angle bisectors; b) the medians.
:::

:::exercise Application
A piece of an ancient broken plate has three points $A$, $B$, $C$ on its rim, lying on the circle of the original plate. Describe how to find the centre of the plate and explain why the method works.

::hint
**What you need:** the centre of a circle is equidistant from all points of the circle; the three perpendicular bisectors of triangle $ABC$ are concurrent.

**Steps:**
1. Draw the perpendicular bisectors of $AB$ and of $BC$.
2. Explain why their intersection is equidistant from $A$, $B$, $C$.

::solution
Draw the perpendicular bisector of $AB$ and the perpendicular bisector of $BC$. They meet at $O$.

Since $O$ is on the perpendicular bisector of $AB$, $OA=OB$, and since $O$ is on the perpendicular bisector of $BC$, $OB=OC$. Hence $OA=OB=OC$, so $O$ is the centre of the circle through $A$, $B$, $C$, that is, the centre of the plate.

So the centre of the plate is the intersection of the perpendicular bisectors of $AB$ and $BC$.

**Answer.** The intersection of the two perpendicular bisectors.
:::

:::exercise Application
A point $M$ lies inside triangle $ABC$. Prove that $MB+MC<AB+AC$.

::hint
**What you need:** the triangle inequality, used twice.

**Steps:**
1. Extend $BM$ to meet $AC$ at $D$.
2. Use triangle $MDC$ and then triangle $ABD$.

::solution
Given: a point $M$ lies inside triangle $ABC$.

To prove: $MB+MC<AB+AC$.

Proof. Extend $BM$ to meet $AC$ at $D$. Since $M$ lies inside the triangle, $D$ lies between $A$ and $C$, and $M$ lies between $B$ and $D$, so $BD=BM+MD$.

In triangle $MDC$, the triangle inequality gives $MC<MD+DC$. Adding $MB$ to both sides:
$$MB+MC<MB+MD+DC=BD+DC.\qquad(1)$$

In triangle $ABD$, the triangle inequality gives $BD<BA+AD$. Adding $DC$ to both sides:
$$BD+DC<BA+AD+DC=BA+AC.\qquad(2)$$

From $(1)$ and $(2)$ we get $MB+MC<AB+AC$.

So $MB+MC<AB+AC$ (as required).

**Answer.** Proved.
:::

### Challenge

:::exercise Challenge
A house at $A$ stands near a straight canal $d$: $AH\perp d$ at $H$ and $AH=15$ m.

a) A water pipe is to join $A$ to the canal using the shortest possible pipe. How long is it, and where does it meet the canal?

b) Someone says a straight pipe $14$ m long could join $A$ to some point $B$ on the canal. Is that possible? Why?

::hint
**What you need:** the perpendicular is the shortest of all the segments joining $A$ to points of $d$.

**Steps:**
1. In a), the shortest pipe is the perpendicular itself.
2. In b), if $B\ne H$ then $AB$ is an oblique line; compare $AB$ with $AH$.

::solution
a) Of all the segments joining $A$ to points of the canal, the perpendicular is the shortest. So the shortest pipe is $AH$, which is $15$ m long, meeting the canal at $H$.

b) If $B\ne H$ then $AB$ is an oblique line, so $AB>AH=15$ m. If $B=H$ then the pipe is $15$ m long. In both cases the pipe is at least $15$ m, so no pipe is $14$ m long.

So that is impossible.

**Answer.** a) $15$ m, meeting the canal at $H$. b) Not possible.
:::

:::exercise Challenge
Triangle ABC has centroid G and medians AM, BN. Given $GM=3$ cm, $GN=4$ cm and $AM\perp BN$, find the perimeter of ABG.
::hint
Use the centroid ratio and angle AGB.
::solution
$AG=6$, $BG=8$. By Pythagoras, $AB=10$. Perimeter: 24 cm. Check: $36+64=100$.
:::

## Keep learning

Choose the lesson that covers the step you want to revisit. This guide adapts and extends examples and exercises from the following Lemonmath lessons.

- [Angles and opposite sides in a triangle. The perpendicular and oblique lines from a point](lesson:angles-and-opposite-sides)
- [The triangle inequality](lesson:triangle-inequality)
- [Concurrency of the medians and of the angle bisectors](lesson:medians-angle-bisectors)
- [Concurrency of the perpendicular bisectors and of the altitudes](lesson:perpendicular-bisectors-altitudes)

Take the [chapter review test](review:g7-triangle-relations), then choose a practice level below.
