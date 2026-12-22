---
title: "Congruent triangles"
slug: congruent-triangles-grade-7
grade: 7
chapter: g7-congruent-triangles
description: "Explore congruent triangles with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

A kite has two pairs of equal adjacent sides. Why does the spar along its centre split the angle at the top into two equal angles?

The answer lies in two congruent triangles hidden inside the kite. This guide moves from the angle sum of a triangle to the conditions for congruence, so you can build a complete geometric argument with confidence.

## Key ideas

:::theorem Angle sum of a triangle
The three angles of a triangle add up to $180^\circ$.
:::

:::definition Congruent triangles
Two triangles are **congruent** if their corresponding sides are equal and their corresponding angles are equal.

If the vertices $A$, $B$, $C$ correspond to the vertices $M$, $N$, $P$ in that order, we write $\triangle ABC\equiv\triangle MNP$. Then
$$AB=MN,\quad BC=NP,\quad CA=PM,\qquad \angle A=\angle M,\quad \angle B=\angle N,\quad \angle C=\angle P.$$
:::

:::theorem The SSS condition (side – side – side)
If the three sides of one triangle are equal to the three sides of another triangle, then the two triangles are congruent.

If $AB=A'B'$, $BC=B'C'$ and $CA=C'A'$, then $\triangle ABC\equiv\triangle A'B'C'$ (SSS).
:::

:::theorem The SAS condition (side – angle – side)
If two sides and the included angle of one triangle are equal to two sides and the included angle of another triangle, then the triangles are congruent.

If $AB=A'B'$, $\angle B=\angle B'$ and $BC=B'C'$, then $\triangle ABC\equiv\triangle A'B'C'$ (SAS).
:::

:::theorem The ASA condition (angle – side – angle)
If one side and the two angles adjacent to it in one triangle are equal to one side and the two angles adjacent to it in another triangle, then the triangles are congruent.

If $\angle B=\angle B'$, $BC=B'C'$ and $\angle C=\angle C'$, then $\triangle ABC\equiv\triangle A'B'C'$ (ASA).
:::

:::theorem Congruence conditions for right-angled triangles
Two right-angled triangles are congruent if they have:

- two legs equal (LL, which is SAS);
- one leg and an acute angle adjacent to it equal (LA, which is ASA);
- the hypotenuse and an acute angle equal (HA);
- the hypotenuse and one leg equal (HL).
:::

:::theorem Property of an isosceles triangle (the theorem)
If triangle $ABC$ is isosceles with $AB=AC$, then the base angles are equal: $\angle B=\angle C$.
:::

:::theorem Property of the perpendicular bisector (the theorem)
A point on the perpendicular bisector of a segment is equidistant from the two ends of the segment.
:::

## Worked examples

### Example 1. Using the angle sum to find an unknown

Use this whenever you know two angles of a triangle and need the third.

:::example
Triangle $ABC$ has $\angle A=x^\circ$, $\angle B=(2x-10)^\circ$, $\angle C=(3x+10)^\circ$. Find $x$ and the three angles.

**Key idea.** The angles of a triangle add up to $180^\circ$.

**How to start**
1. Add the three expressions and set the sum equal to $180$.
2. Solve the equation and substitute back.

**Solution**

By the angle sum theorem for triangle $ABC$, we have
$$x+(2x-10)+(3x+10)=180.$$

Simplifying the left-hand side gives $6x=180$, so $x=30$.

Substituting $x=30$, we get $\angle A=30^\circ$, $\angle B=2\cdot30^\circ-10^\circ=50^\circ$, $\angle C=3\cdot30^\circ+10^\circ=100^\circ$.

Check: $30+50+100=180$ (correct) and all three angles are positive.

So $x=30$ and the three angles are $\angle A=30^\circ$, $\angle B=50^\circ$, $\angle C=100^\circ$.
:::

### Example 2. Why the spar of a kite bisects an angle

Here two triangles with three pairs of equal sides explain why the spar splits the angle evenly.

:::example
The frame of a kite is a convex quadrilateral $ABCD$ with $AB=AD=40$ cm and $CB=CD=65$ cm. Prove that $\angle ABC=\angle ADC$ and that the spar $AC$ bisects $\angle BAD$.

**Key idea.** SSS; a bisector splits an angle into two equal angles.

**How to start**
1. Choose the two triangles that share the side $AC$.
2. From the congruent triangles, read off the pair of angles at $B$ and $D$ and the pair of angles at $A$.

**Solution**

Consider triangles $ABC$ and $ADC$. We have:

- $AB=AD$ ($=40$ cm) (given);
- $CB=CD$ ($=65$ cm) (given);
- $AC$ is a common side.

Hence $\triangle ABC\equiv\triangle ADC$ (SSS). So $\angle ABC=\angle ADC$ and $\angle BAC=\angle DAC$ (corresponding angles).

Since the ray $AC$ lies inside the angle $BAD$ and $\angle BAC=\angle DAC$, $AC$ is the bisector of the angle $BAD$.

So $\angle ABC=\angle ADC$ and $AC$ bisects the angle $BAD$.
:::

### Example 3. Building congruent triangles around a midpoint

A midpoint gives you a pair of equal sides for free, which is often the start of a congruence proof.

:::example
In triangle $ABC$, $M$ is the midpoint of $BC$. On the extension of $MA$ beyond $M$, take a point $D$ with $MD=MA$.

a) Prove that $\triangle MAB\equiv\triangle MDC$.

b) Prove that $AB\parallel CD$.

**Key idea.** SAS; vertically opposite angles; equal alternate angles give parallel lines.

**How to start**
1. a) Find two pairs of equal sides and the angle between them.
2. b) From a), choose the pair of alternate angles for $AB$ and $CD$ cut by $AD$.

**Solution**

a) Consider triangles $MAB$ and $MDC$. We have:

- $MA=MD$ (construction);
- $\angle AMB=\angle DMC$ (vertically opposite angles);
- $MB=MC$ (because $M$ is the midpoint of $BC$).

Hence $\triangle MAB\equiv\triangle MDC$ (SAS).

b) From a), $\angle MAB=\angle MDC$ (corresponding angles). These are alternate angles for the lines $AB$ and $CD$ cut by $AD$. Hence $AB\parallel CD$.

So $\triangle MAB\equiv\triangle MDC$ and $AB\parallel CD$.

**Answer.** a) SAS. b) $AB\parallel CD$.
:::

### Example 4. Comparing perpendicular distances to the arms of an angle

Right-angled triangles have their own congruence conditions, which make many proofs shorter.

:::example
The point $M$ lies inside the angle $xOy$. Draw $MA\perp Ox$ at $A$ and $MB\perp Oy$ at $B$ so that $MA=MB$. Prove that $OA=OB$.

**Key idea.** HL.

**How to start**
1. Look at the right-angled triangles $OAM$ and $OBM$.
2. Which side is the common hypotenuse?

**Solution**

Consider triangle $OAM$, right-angled at $A$, and triangle $OBM$, right-angled at $B$. We have:

- $OM$ is a common hypotenuse;
- $MA=MB$ (given).

Hence $\triangle OAM\equiv\triangle OBM$ (HL). So $OA=OB$ (corresponding sides).

So $OA=OB$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Subtracting only one angle properly.**

**Common slip.** "$\angle C=180^\circ-65^\circ+48^\circ=163^\circ$".

**Why?** We must subtract the sum of both known angles.

**Try this instead.** $\angle C=180^\circ-(65^\circ+48^\circ)=67^\circ$.
:::

:::warning
**Writing the vertices in the wrong order.**

**Common slip.** We have $AB=MN$ and $BC=NP$, yet we write $\triangle ABC\equiv\triangle NMP$.

**Why?** That says $A$ corresponds to $N$, but $A$ corresponds to $M$.

**Try this instead.** $\triangle ABC\equiv\triangle MNP$.
:::

:::warning
**The angle is not the included angle.**

**Common slip.** "$AB=DE$, $AC=DF$ and $\angle B=\angle E$, so the triangles are congruent (SAS)".

**Why?** The angle $B$ is not between $AB$ and $AC$. For example, draw $\angle xBy=30^\circ$ and take $A$ on $Bx$ with $BA=5$ cm; the circle with centre $A$ and radius $3$ cm meets the ray $By$ at two different points $C$, giving two non-congruent triangles that all have $AB=5$ cm, $AC=3$ cm and $\angle B=30^\circ$.

**Try this instead.** The angle must be between the two sides.
:::

:::warning
**Forgetting to say the triangles are right-angled.**

**Common slip.** "In $\triangle OAM$ and $\triangle OBM$, $OM$ is common and $MA=MB$, so they are congruent."

**Why?** Two equal sides are not enough on their own; we need the right angle to use HL.

**Try this instead.** Write "triangle $OAM$ right-angled at $A$ and triangle $OBM$ right-angled at $B$", and only then list the equal sides.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Read the vertices of the two triangles in matching order. If you’re using SAS, check that the angle lies between the two sides you’ve matched.

### Recall

:::exercise Recall
Triangle $ABC$ is right-angled at $A$ and triangle $MNP$ is right-angled at $M$, with $AB=MN=6$ cm and $AC=MP=8$ cm.

a) Prove that $\triangle ABC\equiv\triangle MNP$.

b) Given that $BC=10$ cm, find $NP$.

::hint
**Key idea.** Two equal legs make two right-angled triangles congruent; corresponding hypotenuses are equal.

**How to start**
1. Identify the two legs of each triangle.
2. Which side of triangle $ABC$ corresponds to $NP$?

::solution
a) Consider triangles $ABC$ and $MNP$. We have:

- $AB=MN$ ($=6$ cm) (given);
- $\angle BAC=\angle NMP$ ($=90^\circ$) (given);
- $AC=MP$ ($=8$ cm) (given).

Hence $\triangle ABC\equiv\triangle MNP$ (LL).

b) So $NP=BC=10$ cm (corresponding hypotenuses).

So $\triangle ABC\equiv\triangle MNP$ and $NP=10$ cm.
:::

:::exercise Recall
a) Triangle $ABC$ is isosceles with apex $A$ and $\angle A=70^\circ$. Find $\angle B$.

b) Triangle $DEF$ is isosceles with apex $D$ and $\angle E=50^\circ$. Find $\angle D$.

::hint
**Key idea.** The base angles of an isosceles triangle are equal; the angles of a triangle add up to $180^\circ$.

**How to start**
1. a) The base angles are $\angle B$ and $\angle C$; find their sum.
2. b) Which angle is equal to the base angle $\angle E$?

::solution
a) Since triangle $ABC$ is isosceles with apex $A$, $\angle B=\angle C$. We have $\angle B+\angle C=180^\circ-70^\circ=110^\circ$, so $\angle B=110^\circ\div2=55^\circ$.

b) Since triangle $DEF$ is isosceles with apex $D$, $\angle F=\angle E=50^\circ$. So $\angle D=180^\circ-50^\circ-50^\circ=80^\circ$.

So $\angle B=55^\circ$ and $\angle D=80^\circ$.
:::

### Understanding

:::exercise Understanding
Given $\triangle ABC\equiv\triangle DEF$ with $AB=4$ cm, $\angle A=50^\circ$ and $\angle B=70^\circ$, find $DE$ and $\angle F$.

::hint
**Key idea.** The vertices $A$, $B$, $C$ correspond to $D$, $E$, $F$; the angles of a triangle add up to $180^\circ$.

**How to start**
1. The side $DE$ corresponds to the side $AB$.
2. The angle $F$ corresponds to the angle $C$; find $\angle C$ in triangle $ABC$.

::solution
Since $\triangle ABC\equiv\triangle DEF$, the vertices $A$, $B$, $C$ correspond to $D$, $E$, $F$ in that order.

We have $DE=AB=4$ cm (corresponding sides).

In triangle $ABC$ we have $\angle C=180^\circ-\angle A-\angle B=180^\circ-50^\circ-70^\circ=60^\circ$ (angle sum of a triangle).

Since $\angle F=\angle C$ (corresponding angles), $\angle F=60^\circ$.

So $DE=4$ cm and $\angle F=60^\circ$.
:::

:::exercise Understanding
Triangles $ABC$ and $MNP$ have $AB=MN$ and $BC=NP$. For each extra condition below, say whether we can conclude $\triangle ABC\equiv\triangle MNP$, and if so by which condition.

a) $\angle B=\angle N$.

b) $\angle A=\angle M$.

c) $AC=MP$.

::hint
**Key idea.** SSS, SAS; the angle between $AB$ and $BC$ is $\angle B$.

**How to start**
1. Find the angle that lies between $AB$ and $BC$.
2. For each condition, check whether the three parts of one of the conditions are all there.

::solution
a) The angle $B$ lies between $AB$ and $BC$, and the angle $N$ lies between $MN$ and $NP$. With $AB=MN$, $\angle B=\angle N$ and $BC=NP$ we get $\triangle ABC\equiv\triangle MNP$ (SAS).

b) The angle $A$ lies between $AB$ and $AC$, not between $AB$ and $BC$. So the data are not enough.

c) With $AB=MN$, $BC=NP$ and $AC=MP$ we get $\triangle ABC\equiv\triangle MNP$ (SSS).

So a) yes (SAS); b) not enough; c) yes (SSS).

**Answer.** a) SAS. b) Not enough. c) SSS.
:::

:::exercise Understanding
Find the third angle of triangle $ABC$:

a) $\angle A=50^\circ$, $\angle B=60^\circ$. Find $\angle C$.

b) $\angle A=100^\circ$, $\angle B=35^\circ$. Find $\angle C$.

c) $\angle A=\angle B=65^\circ$. Find $\angle C$.

::hint
**Key idea.** The angles of a triangle add up to $180^\circ$.

**How to start**
1. Add the two given angles.
2. Subtract that sum from $180^\circ$.

::solution
Consider triangle $ABC$. By the angle sum theorem of a triangle, $\angle A+\angle B+\angle C=180^\circ$. Hence
$$\angle C=180^\circ-(\angle A+\angle B).$$

a) Substituting $\angle A=50^\circ$, $\angle B=60^\circ$, we get $\angle C=180^\circ-(50^\circ+60^\circ)=180^\circ-110^\circ=70^\circ$.

b) Substituting $\angle A=100^\circ$, $\angle B=35^\circ$, we get $\angle C=180^\circ-(100^\circ+35^\circ)=180^\circ-135^\circ=45^\circ$.

c) Substituting $\angle A=\angle B=65^\circ$, we get $\angle C=180^\circ-(65^\circ+65^\circ)=180^\circ-130^\circ=50^\circ$.

So $\angle C=70^\circ$ in a), $\angle C=45^\circ$ in b), $\angle C=50^\circ$ in c).
:::

### Application

:::exercise Application
Triangles $ABC$ and $DEF$ have $\angle B=\angle E=60^\circ$, $BC=EF=5$ cm and $\angle C=\angle F=80^\circ$.

a) Prove that $\triangle ABC\equiv\triangle DEF$.

b) Find $\angle D$.

::hint
**Key idea.** ASA; the angles of a triangle add up to $180^\circ$.

**How to start**
1. Does the side $BC$ lie between the angles $B$ and $C$?
2. The angle $D$ corresponds to the angle $A$; find $\angle A$.

::solution
a) Consider triangles $ABC$ and $DEF$. We have:

- $\angle B=\angle E$ ($=60^\circ$) (given);
- $BC=EF$ ($=5$ cm) (given);
- $\angle C=\angle F$ ($=80^\circ$) (given).

Hence $\triangle ABC\equiv\triangle DEF$ (ASA).

b) In triangle $ABC$ we have $\angle A=180^\circ-60^\circ-80^\circ=40^\circ$ (angle sum). Since $\angle D=\angle A$ (corresponding angles), $\angle D=40^\circ$.

So $\angle D=40^\circ$.
:::

:::exercise Application
Hà copies an angle $xOy$ with compasses as follows:

- Draw an arc with centre $O$ and radius $r$, meeting $Ox$ at $A$ and $Oy$ at $B$.
- Draw a ray $O'x'$, then an arc with centre $O'$ and radius $r$, meeting $O'x'$ at $A'$.
- Draw an arc with centre $A'$ and radius $AB$, meeting the arc with centre $O'$ at $B'$; draw the ray $O'B'$ and call it $O'y'$.

Prove that $\angle A'O'B'=\angle AOB$.

::hint
**Key idea.** SSS; segments that are radii of the same arc are equal.

**How to start**
1. Consider triangles $OAB$ and $O'A'B'$.
2. Find three pairs of equal sides, each pair being the radius of an arc.

::solution
Consider triangles $OAB$ and $O'A'B'$. We have:

- $OA=O'A'$ ($=r$);
- $OB=O'B'$ ($=r$);
- $AB=A'B'$ (both are the radius of the arc with centre $A'$).

Hence $\triangle OAB\equiv\triangle O'A'B'$ (SSS). So $\angle AOB=\angle A'O'B'$ (corresponding angles).

So $\angle A'O'B'=\angle AOB$.
:::

:::exercise Application
A flagpole $OC$ stands vertically on level ground. Two ropes $CA$ and $CB$ run from the top $C$ to points $A$ and $B$ on the ground with $OA=OB=4$ m. Prove that the two ropes have the same length. Given that $CA=9.8$ m, find $CB$.

::hint
**Key idea.** SAS; the pole is vertical, so $OC$ is perpendicular to the ground.

**How to start**
1. Consider triangles $COA$ and $COB$.
2. Which angle lies between $OC$ and $OA$, and between $OC$ and $OB$?

::solution
Consider triangles $COA$ and $COB$. We have:

- $OA=OB$ ($=4$ m) (given);
- $\angle COA=\angle COB$ ($=90^\circ$) (because the pole is vertical);
- $OC$ is a common side.

Hence $\triangle COA\equiv\triangle COB$ (SAS). So $CA=CB$, and since $CA=9.8$ m, $CB=9.8$ m.

So the ropes have the same length and $CB=9.8$ m.
:::

### Challenge

:::exercise Challenge
Triangle $ABC$ has an exterior angle of $130^\circ$ at the vertex $B$ and $\angle A=45^\circ$. Find $\angle C$.

::hint
**Key idea.** The exterior angle at $B$ equals the sum of the two interior angles not next to it, which are $\angle A$ and $\angle C$.

**How to start**
1. Write the exterior angle as $\angle A+\angle C$.
2. Solve for $\angle C$.

::solution
By the exterior angle property of a triangle, the exterior angle at $B$ equals the sum of the two interior angles not adjacent to it, that is $\angle A+\angle C$.

Substituting the values, $45^\circ+\angle C=130^\circ$, so $\angle C=130^\circ-45^\circ=85^\circ$.

So $\angle C=85^\circ$.
:::

:::exercise Challenge
In triangle $ABC$, $AB=AC$ and $D$ is the midpoint of $BC$. Prove that $AD$ bisects angle $A$ and meets $BC$ at a right angle.

::hint
Compare triangles $ABD$ and $ACD$. Which side belongs to both?

::solution
We know $AB=AC$, $BD=CD$ and $AD$ is common to both triangles. By SSS the triangles are congruent, so $\angle BAD=\angle DAC$ and $\angle ADB=\angle ADC$. The first pair shows that $AD$ bisects angle $A$. The second pair are equal angles on a straight line, so each is $90^\circ$ and $AD\perp BC$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Angle sum of a triangle](lesson:triangle-angle-sum)
- [Congruent triangles. The first congruence condition (SSS)](lesson:congruent-triangles-sss)
- [The second and third congruence conditions (SAS and ASA)](lesson:congruence-sas-asa)
- [Congruence conditions for right-angled triangles](lesson:right-triangle-congruence)
- [Isosceles triangles. The perpendicular bisector of a line segment](lesson:isosceles-perpendicular-bisector)

Once the examples feel comfortable, try the [chapter review test](review:g7-congruent-triangles), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
