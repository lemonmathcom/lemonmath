---
title: "Circumcircles, incircles and cyclic quadrilaterals"
slug: circumcircles-incircles-and-cyclic-quadrilaterals-grade-9
grade: 9
chapter: g9-inscribed-circumscribed
description: "Review Grade 9 maths with 4 worked examples and 10 practice problems with hints and solutions. When is a diagonal a diameter? Explore opposite angles in cyclic quadrilaterals."
---

## Getting started

When is a diagonal a diameter? Explore opposite angles in cyclic quadrilaterals.

**Check your thinking.** Write down a first step for each example before reading the method. If you choose a different route, test your result against the original information. In the practice section, open a hint once you can say where you got stuck.

## Key ideas

:::theorem The inscribed angle theorem
In a circle, an inscribed angle is half the measure of the arc it subtends.
:::

:::definition Circumcircle of a triangle
The circle through the three vertices of a triangle is the **circumcircle** of the triangle; the triangle is **inscribed in** the circle. Its centre (the circumcentre) is the point where the three perpendicular bisectors of the triangle meet.
:::

:::theorem Circumcircle of a right-angled triangle
The circumcentre of a right-angled triangle is the midpoint of the hypotenuse; the circumradius is half the hypotenuse.
:::

:::definition Incircle of a triangle
The circle that touches the three sides of a triangle is the **incircle** of the triangle; the triangle is **circumscribed about** the circle. Its centre (the incentre) is the point where the three internal angle bisectors meet, and it always lies inside the triangle.
:::

:::theorem Equilateral triangle with side $a$
The altitude (also a median) has length $h=\dfrac{a\sqrt3}{2}$, so
$$R=\frac23h=\frac{a\sqrt3}{3},\qquad r=\frac13h=\frac{a\sqrt3}{6},\qquad R=2r.$$
:::

:::definition Cyclic quadrilateral
A quadrilateral whose four vertices lie on a circle is called a **cyclic quadrilateral** (it is inscribed in the circle).
:::

:::theorem Theorem
In a cyclic quadrilateral, opposite angles add up to $180^\circ$.

**Conversely:** if a quadrilateral has a pair of opposite angles adding up to $180^\circ$, then it is cyclic.
:::

:::theorem Each angle of a regular polygon with $n$ sides
$$\alpha=\frac{(n-2)\cdot180^\circ}{n}.$$
:::

## Four worked problems

### Problem 1. Inscribed angles

:::example
The points $A$, $B$, $C$ lie on the circle $(O)$ with $\angle BAC=40^\circ$ and $\angle ABC=75^\circ$. Find the measures of the minor arcs $BC$, $AC$ and $AB$.

**What you need:** the arc subtended is twice the inscribed angle.

**Steps:**
1. Find $\angle ACB$.
2. Double each angle to get the opposite arc.

**Solution**

We have $\angle ACB=180^\circ-40^\circ-75^\circ=65^\circ$. Each angle of the triangle is an inscribed angle subtending the opposite arc, so

$$\overset{\frown}{BC}=2\cdot40^\circ=80^\circ,\quad \overset{\frown}{AC}=2\cdot75^\circ=150^\circ,\quad \overset{\frown}{AB}=2\cdot65^\circ=130^\circ.$$

So the arcs $BC$, $AC$, $AB$ measure $80^\circ$, $150^\circ$ and $130^\circ$ respectively (total $360^\circ$).

**Answer.** $80^\circ$, $150^\circ$, $130^\circ$.
:::

### Problem 2. The circumcircle and incircle of a triangle

:::example
An equilateral triangle is inscribed in a circle of radius $4$ cm. Find the side of the triangle.

**What you need:** $R=\dfrac{a\sqrt3}{3}$.

**Steps:**
1. Solve $\dfrac{a\sqrt3}{3}=4$ for $a$.

**Solution**

Let $a$ (cm) be the side of the equilateral triangle ($a>0$).

The circumradius of an equilateral triangle with side $a$ is $R=\dfrac{a\sqrt3}{3}$. From the question, $R=4$ cm, so
$$\frac{a\sqrt3}{3}=4.$$

It follows that
$$a=\frac{12}{\sqrt3}=\frac{12\sqrt3}{3}=4\sqrt3\approx6.93\ \text{(cm)}.$$

So the side of the equilateral triangle is $4\sqrt3$ cm.

**Answer.** $4\sqrt3$ cm.
:::

### Problem 3. Cyclic quadrilaterals

:::example
The triangle $ABC$ is right-angled at $A$. Take a point $M$ on the side $AC$ ($M$ different from $A$ and $C$) and draw $MD\perp BC$ at $D$. Prove that the quadrilateral $ABDM$ is cyclic and that $\angle MBD=\angle MAD$.

**What you need:** the opposite-angle test; inscribed angles on the same arc.

**Steps:**
1. Compute $\angle BAM+\angle BDM$.
2. Show that $\angle MBD$ and $\angle MAD$ subtend the same arc $MD$.

**Solution**

We have $\angle BAM=90^\circ$ (given) and $\angle BDM=90^\circ$ (because $MD\perp BC$), so $\angle BAM+\angle BDM=180^\circ$. Hence $ABDM$ is cyclic.

In the circle through $A$, $B$, $D$, $M$, we have $\angle MBD=\angle MAD$ (inscribed angles subtending the same arc $MD$).

So $ABDM$ is cyclic and $\angle MBD=\angle MAD$.

**Answer.** See the proof.
:::

### Problem 4. Regular polygons

:::example
Each angle of a regular polygon is $140^\circ$. How many sides does it have?

**What you need:** $\dfrac{(n-2)\cdot180^\circ}{n}=140^\circ$.

**Steps:**
1. Multiply both sides by $n$ and solve the linear equation.

**Solution**

Let $n$ be the number of sides of the regular polygon ($n$ is a whole number, $n\ge3$).

Each angle of a regular $n$-sided polygon is $\dfrac{(n-2)\cdot180^\circ}{n}$. From the question, we have
$$\frac{(n-2)\cdot180}{n}=140.$$

It follows that $(n-2)\cdot180=140n$, that is $180n-360=140n$, so $40n=360$ and $n=9$.

The value $n=9$ satisfies the condition.

So the regular polygon has $9$ sides.

**Answer.** $9$ sides.
:::

## Common mistakes

:::warning
**Taking the inscribed angle equal to the angle at the centre.** **Incorrect** "$\angle AOB=110^\circ$, so $\angle ACB=110^\circ$". **Why?** An inscribed angle is only **half** the arc it subtends. **Correction** $\angle ACB=55^\circ$.
:::

:::warning
**Mixing up the two centres.** Many people do this. The circumcentre is where the **perpendicular bisectors** meet (equidistant from the vertices); the incentre is where the **angle bisectors** meet (equidistant from the sides).
:::

:::warning
**Adding two adjacent angles.** **Incorrect** "$\angle A+\angle B=180^\circ$, so $ABCD$ is cyclic". Many students slip here. **Why?** The theorem is about **opposite** angles. **Correction** Look at $\angle A+\angle C$ or $\angle B+\angle D$.
:::

:::warning
**Checking only one condition.** Wrong: "a rhombus has equal sides, so it is a regular polygon". Right: the angles must be equal too.
:::

## Practice at four levels

### Recall

:::exercise Recall
The triangle $ABC$ is right-angled at $A$, with $AB=5$ cm and $AC=12$ cm. Find the centre and the radius of its circumcircle.

::hint
**What you need:** the centre is the midpoint of the hypotenuse, and $R$ is half the hypotenuse.

**Steps:**
1. Find $BC$ by Pythagoras' theorem, then halve it.

::solution
Consider triangle $ABC$ with a right angle at $A$. By Pythagoras' theorem, we have
$$BC=\sqrt{AB^2+AC^2}=\sqrt{5^2+12^2}=\sqrt{169}=13\ \text{(cm)}.$$

The centre of the circumcircle of a right-angled triangle is the midpoint $O$ of the hypotenuse $BC$, and the radius is half the hypotenuse:
$$R=\frac{BC}{2}=\frac{13}{2}=6.5\ \text{(cm)}.$$

So the centre of the circumcircle is the midpoint of $BC$ and its radius is $6.5$ cm.

**Answer.** The midpoint of $BC$; $R=6.5$ cm.
:::

:::exercise Recall
Find each angle of a regular decagon ($10$ sides) and of a regular polygon with $12$ sides.

::hint
**What you need:** $\alpha=\dfrac{(n-2)\cdot180^\circ}{n}$.

**Steps:**
1. Substitute $n=10$ and $n=12$.

::solution
The angles of an $n$-sided polygon add up to $(n-2)\cdot180^\circ$. A regular polygon has equal angles, so each angle is $\dfrac{(n-2)\cdot180^\circ}{n}$.

For the regular decagon ($n=10$), each angle is
$$\frac{(10-2)\cdot180^\circ}{10}=\frac{8\cdot180^\circ}{10}=144^\circ.$$

For the regular $12$-sided polygon ($n=12$), each angle is
$$\frac{(12-2)\cdot180^\circ}{12}=\frac{10\cdot180^\circ}{12}=150^\circ.$$

So each angle of the regular decagon is $144^\circ$ and each angle of the regular $12$-sided polygon is $150^\circ$.

**Answer.** $144^\circ$; $150^\circ$.
:::

### Understanding

:::exercise Understanding
The quadrilateral $ABCD$ is cyclic with $\angle A=80^\circ$ and $\angle B=95^\circ$. Find $\angle C$ and $\angle D$.

::hint
**What you need:** opposite angles of a cyclic quadrilateral add up to $180^\circ$.

**Steps:**
1. Subtract the opposite angle from $180^\circ$.

::solution
In a cyclic quadrilateral, opposite angles add up to $180^\circ$.

The angles $A$ and $C$ are opposite, so $\angle A+\angle C=180^\circ$. Hence
$$\angle C=180^\circ-80^\circ=100^\circ.$$

The angles $B$ and $D$ are opposite, so $\angle B+\angle D=180^\circ$. Hence
$$\angle D=180^\circ-95^\circ=85^\circ.$$

So $\angle C=100^\circ$ and $\angle D=85^\circ$.

**Answer.** $\angle C=100^\circ$; $\angle D=85^\circ$.
:::

:::exercise Understanding
The points $A$, $B$, $C$, $D$ lie on the circle $(O)$ with $\angle AOB=130^\circ$; $C$ is on the major arc $AB$ and $D$ is on the minor arc $AB$.

a) Find the measure of the major arc $AB$.

b) Find $\angle ACB$.

c) Find $\angle ADB$.

::hint
**What you need:** an inscribed angle is half the arc it subtends (the arc inside the angle).

**Steps:**
1. The minor arc $AB$ equals the angle at the centre; the major arc is $360^\circ$ minus the minor arc.
2. Decide which arc each angle subtends, then halve it.

::solution
a) The angle at the centre $\angle AOB=130^\circ$ subtends the minor arc $AB$, so the minor arc $AB$ measures $130^\circ$. Hence the major arc $AB$ measures
$$360^\circ-130^\circ=230^\circ.$$

So the major arc $AB$ measures $230^\circ$.

b) The point $C$ is on the major arc $AB$, so the inscribed angle $\angle ACB$ subtends the minor arc $AB$. An inscribed angle is half the measure of the arc it subtends, so
$$\angle ACB=\frac{130^\circ}{2}=65^\circ.$$

So $\angle ACB=65^\circ$.

c) The point $D$ is on the minor arc $AB$, so the inscribed angle $\angle ADB$ subtends the major arc $AB$. Hence
$$\angle ADB=\frac{230^\circ}{2}=115^\circ.$$

So $\angle ADB=115^\circ$.

**Answer.** a) $230^\circ$; b) $65^\circ$; c) $115^\circ$.
:::

:::exercise Understanding
The circle $(O, 6.5\text{ cm})$ has diameter $AB$, and the point $C$ on the circle has $BC=5$ cm. Find $\angle ACB$ and $AC$.

::hint
**What you need:** the angle in a semicircle is a right angle; Pythagoras' theorem.

**Steps:**
1. Show that the triangle $ABC$ is right-angled at $C$.
2. Compute $AC=\sqrt{AB^2-BC^2}$ with $AB=13$ cm.

::solution
We have $\angle ACB=90^\circ$ (angle in a semicircle). In the triangle $ABC$, right-angled at $C$, we have $AC=\sqrt{13^2-5^2}=\sqrt{144}=12$ (cm).

So $\angle ACB=90^\circ$ and $AC=12$ cm.

**Answer.** $\angle ACB=90^\circ$; $AC=12$ cm.
:::

### Application

:::exercise Application
The equilateral triangle $ABC$ has centre $O$ (its vertices go anticlockwise). List the anticlockwise rotations about $O$ that map the triangle onto itself. Does the rotation about $O$ through $90^\circ$ map the triangle onto itself?

::hint
**What you need:** the angles $k\cdot\dfrac{360^\circ}{n}$.

**Steps:**
1. With $n=3$, find the angles of rotation.
2. Check whether $90^\circ$ is a multiple of $120^\circ$.

::solution
We have $\dfrac{360^\circ}{3}=120^\circ$, so the rotations are through $120^\circ$ (mapping $A$ to $B$) and $240^\circ$ (mapping $A$ to $C$). The rotation through $90^\circ$ maps $A$ to a point $A'$ with $\angle AOA'=90^\circ$, but $\angle AOB=\angle AOC=120^\circ$, so $A'$ is not a vertex of the triangle.

So there are two rotations, through $120^\circ$ and $240^\circ$; the rotation through $90^\circ$ does not keep the triangle.

**Answer.** $120^\circ$ and $240^\circ$; no.
:::

:::exercise Application
A piece of card is a right-angled triangle with shorter sides $9$ cm and $12$ cm. Lan wants to cut the largest possible disc from it. Find the radius of the disc and the percentage of the card that is used (give your answer to the nearest whole number).

::hint
**What you need:** the largest disc is bounded by the incircle; $r=\dfrac{b+c-a}{2}$.

**Steps:**
1. Find the hypotenuse and $r$.
2. Divide the area of the disc by the area of the triangle.

::solution
The hypotenuse is $\sqrt{9^2+12^2}=15$ (cm), so $r=\dfrac{9+12-15}{2}=3$ (cm). The area of the triangle is $\dfrac12\cdot9\cdot12=54$ (cm²) and the area of the disc is $9\pi$ cm². Hence the fraction used is

$$\frac{9\pi}{54}=\frac{\pi}{6}\approx52\%.$$

So the disc has radius $3$ cm and uses about $52\%$ of the card.

**Answer.** $r=3$ cm; about $52\%$.
:::

:::exercise Application
Let $I$ and $r$ be the centre and radius of the incircle of the triangle $ABC$. Prove that the area of $ABC$ is $\dfrac12r\,(AB+BC+CA)$. Application: the triangle $ABC$ has $AB=13$ cm, $BC=14$ cm, $CA=15$ cm and altitude $AH=12$ cm; find $r$.

::hint
**What you need:** the distance from $I$ to each side is $r$.

**Steps:**
1. Split the triangle $ABC$ into the three triangles $IAB$, $IBC$, $ICA$.
2. Compute the area $\dfrac12\cdot BC\cdot AH$, then deduce $r$.

::solution
The three triangles $IAB$, $IBC$, $ICA$ all have height $r$ from $I$, hence

$$\text{area of } ABC=\frac12r\cdot AB+\frac12r\cdot BC+\frac12r\cdot CA=\frac12r\,(AB+BC+CA).$$

Application: the area is $\dfrac12\cdot14\cdot12=84$ (cm²), so $r=\dfrac{2\cdot84}{13+14+15}=\dfrac{168}{42}=4$ (cm).

So $r=4$ cm.

**Answer.** $r=4$ cm.
:::

### Challenge

:::exercise Challenge
The circle $(O, 5\text{ cm})$ has diameter $AB$, and $C$ is a point on the circle with $AC=6$ cm. Let $H$ be the foot of the perpendicular from $C$ to $AB$.

a) Prove that the triangle $ABC$ is right-angled at $C$.

b) Prove that $\angle ACH=\angle ABC$.

c) Find $CH$ and $BH$.

::hint
**What you need:** the angle in a semicircle; angles complementary to the same angle are equal.

**Steps:**
1. b) Show that $\angle ACH$ and $\angle ABC$ are both complementary to $\angle CAB$.
2. c) Find $BC$, then $CH=\dfrac{AC\cdot BC}{AB}$ and $BH=\sqrt{BC^2-CH^2}$.

::solution
a) We have $\angle ACB=90^\circ$ (angle in a semicircle), so the triangle $ABC$ is right-angled at $C$.

b) We have $\angle ACH+\angle CAB=90^\circ$ (the triangle $ACH$ is right-angled at $H$) and $\angle ABC+\angle CAB=90^\circ$ (the triangle $ABC$ is right-angled at $C$). Hence $\angle ACH=\angle ABC$ (both complementary to $\angle CAB$).

c) We have $AB=10$ cm and $BC=\sqrt{10^2-6^2}=8$ (cm). From $\dfrac12\cdot AC\cdot BC=\dfrac12\cdot AB\cdot CH$ (area of $ABC$) we get $CH=\dfrac{6\cdot8}{10}=4.8$ (cm). In the triangle $BCH$, right-angled at $H$, we have $BH=\sqrt{8^2-4.8^2}=6.4$ (cm).

So $CH=4.8$ cm and $BH=6.4$ cm.

**Answer.** a), b) See the proof; c) $CH=4.8$ cm, $BH=6.4$ cm.
:::

:::exercise Challenge
Cyclic quadrilateral $ABCD$ has $AB=AD=5,BC=CD=12$. Find its circumradius and area.
::hint
Compare the triangles by SSS.
::solution
Triangles $ABC,ADC$ are congruent, so $\angle B=\angle D$. These angles are supplementary, hence right angles. $AC=13$ is a diameter; $R=6.5$, $S=5\cdot12=60$. Check $5^2+12^2=13^2$.
:::

## Keep learning

Choose the lesson that covers the step you want to revisit. This guide adapts and extends examples and exercises from the following Lemonmath lessons.

- [Inscribed angles](lesson:inscribed-angles)
- [The circumcircle and incircle of a triangle](lesson:circumcircle-incircle)
- [Cyclic quadrilaterals](lesson:cyclic-quadrilaterals)
- [Regular polygons](lesson:regular-polygons)

Take the [chapter review test](review:g9-inscribed-circumscribed), then choose a practice level below.
