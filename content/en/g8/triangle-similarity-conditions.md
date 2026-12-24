---
title: The three similarity conditions for triangles
description: Learn the SSS, SAS and AA similarity conditions, the case of right-angled triangles, and use them to find lengths, prove results and measure distances.
minutes: 25
---

:::goals
- State the three similarity conditions for triangles: SSS, SAS, AA.
- Choose the right condition and write the corresponding vertices in the correct order.
- Use similar triangles to find lengths and prove relations.
- Apply them to real problems such as measuring distances that cannot be measured directly.
:::

Suppose two friends want to find the width $AB$ of a pond that they cannot swim across or walk through. They choose a point $O$ on the shore and measure $OA=60$ m and $OB=80$ m. On $OA$ they mark a point $A'$ with $OA'=15$ m, on $OB$ a point $B'$ with $OB'=20$ m, and measure $A'B'=12$ m (this segment is not blocked by the pond).

To find $AB$, compare triangles $OA'B'$ and $OAB$. They share angle $O$. For each side meeting at that angle in the smaller triangle, divide its length by the length of the matching side in the larger triangle. Do you get the same ratio both times?

## Let's explore

By definition, two triangles are similar when they have three pairs of equal angles and three pairs of proportional sides, six conditions in all. Let us try to cut this down. Triangle $ABC$ has sides $3$, $4$, $5$ and triangle $A'B'C'$ has sides $6$, $8$, $10$. The three ratios of sides are all $2$. If you draw them accurately and measure, you will see that the corresponding angles are equal.

This is not a coincidence: for triangles, equal ratios of the three sides are enough to force equal angles. Similarly, two pairs of equal angles are enough to make the third pair equal, because the angles of a triangle add up to $180^\circ$. We state these facts as three similarity conditions.

![Three triangle similarity criteria. Matching colours show corresponding sides or angles.](/assets/img/lemonmath80/en/LM-040-g8-triangle-similarity-conditions.svg)

## First condition: side–side–side (SSS)

:::theorem Similarity condition SSS
If the three sides of one triangle are proportional to the three sides of another, the two triangles are similar:
$$\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Why?** Suppose the common ratio $k<1$ (if $k>1$ we swap the roles of the triangles). On side $AB$ mark a point $M$ with $AM=A'B'$, then draw $MN\parallel BC$ ($N\in AC$). By the theorem on a parallel line, $\triangle AMN\sim\triangle ABC$ with ratio $\dfrac{AM}{AB}=k$, so $MN=k\cdot BC=B'C'$ and $AN=k\cdot AC=A'C'$. Triangles $AMN$ and $A'B'C'$ have three pairs of equal sides, so they are congruent (SSS). Hence $\triangle A'B'C'\sim\triangle ABC$.

**Note.** When comparing sides, match the shortest side with the shortest, and the longest with the longest.

:::example Using SSS
Consider triangle $ABC$ with $AB=4$, $BC=6$, $CA=8$ and triangle $DEF$ with $DE=6$, $EF=9$, $FD=12$.

a) Show that the two triangles are similar and state the pairs of equal angles.

b) Are the triangles $MNP$ with $MN=3$, $NP=4$, $PM=6$ and $QRS$ with $QR=6$, $RS=8$, $SQ=11$ similar?

**Solution.** a) We have $\dfrac{DE}{AB}=\dfrac64=\dfrac32$, $\dfrac{EF}{BC}=\dfrac96=\dfrac32$, $\dfrac{FD}{CA}=\dfrac{12}{8}=\dfrac32$. The three ratios are equal, so $\triangle DEF\sim\triangle ABC$ (SSS) with scale factor $\dfrac32$. Hence $\angle D=\angle A$, $\angle E=\angle B$, $\angle F=\angle C$.

b) We have $\dfrac{QR}{MN}=\dfrac63=2$, $\dfrac{RS}{NP}=\dfrac84=2$ but $\dfrac{SQ}{PM}=\dfrac{11}{6}\neq2$. The three ratios are not equal, so the triangles are not similar.

So a) the triangles are similar; b) they are not similar.
:::

## Second condition: side–angle–side (SAS)

:::theorem Similarity condition SAS
If two sides of one triangle are proportional to two sides of another and the angles **included** between these pairs of sides are equal, the two triangles are similar:
$$\frac{A'B'}{AB}=\frac{A'C'}{AC}\ \text{and}\ \angle A'=\angle A\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Why?** Suppose $k=\dfrac{A'B'}{AB}<1$. On $AB$ mark $M$ with $AM=A'B'$ and draw $MN\parallel BC$ ($N\in AC$). Then $\triangle AMN\sim\triangle ABC$ with ratio $k$, so $AN=k\cdot AC=A'C'$. Triangles $AMN$ and $A'B'C'$ have $AM=A'B'$, $\angle A=\angle A'$, $AN=A'C'$, so they are congruent (SAS). Hence $\triangle A'B'C'\sim\triangle ABC$.

:::example Using SAS
In $\triangle ABC$, $AB=6$, $AC=9$; in $\triangle MNP$, $MN=4$, $MP=6$, $\angle M=\angle A$. Prove that the triangles are similar. If $BC=12$, find $NP$.

**Solution.** We have $\dfrac{MN}{AB}=\dfrac46=\dfrac23$ and $\dfrac{MP}{AC}=\dfrac69=\dfrac23$. The two ratios are equal, and $\angle M=\angle A$ is the angle included between these pairs of sides. By SAS, $\triangle MNP\sim\triangle ABC$ with scale factor $\dfrac23$.

Hence $\dfrac{NP}{BC}=\dfrac23$, so $NP=\dfrac23\cdot12=8$.

So the triangles are similar and $NP=8$.
:::

## Third condition: angle–angle (AA)

:::theorem Similarity condition AA
If two angles of one triangle are equal to two angles of another, the two triangles are similar:
$$\angle A'=\angle A\ \text{and}\ \angle B'=\angle B\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Why?** Since the angles of a triangle add up to $180^\circ$, $\angle C'=180^\circ-\angle A'-\angle B'=\angle C$. Suppose $A'B'<AB$. On $AB$ mark $M$ with $AM=A'B'$ and draw $MN\parallel BC$ ($N\in AC$). Then $\triangle AMN\sim\triangle ABC$, so $\angle AMN=\angle B=\angle B'$. Triangles $AMN$ and $A'B'C'$ have $\angle A=\angle A'$, $AM=A'B'$, $\angle AMN=\angle B'$, so they are congruent (ASA). Hence $\triangle A'B'C'\sim\triangle ABC$.

:::example Using AA
In $\triangle ABC$, $\angle A=40^\circ$ and $\angle B=60^\circ$; in $\triangle DEF$, $\angle E=60^\circ$ and $\angle F=80^\circ$. Are the triangles similar? Write the vertices in the correct order.

**Solution.** In $\triangle ABC$: $\angle C=180^\circ-40^\circ-60^\circ=80^\circ$. In $\triangle DEF$: $\angle D=180^\circ-60^\circ-80^\circ=40^\circ$. We have $\angle D=\angle A=40^\circ$, $\angle E=\angle B=60^\circ$, $\angle F=\angle C=80^\circ$.

By AA, $\triangle DEF\sim\triangle ABC$ (with $D\leftrightarrow A$, $E\leftrightarrow B$, $F\leftrightarrow C$).

So the triangles are similar.
:::

## Similar right-angled triangles

A right-angled triangle already has a $90^\circ$ angle, so the conditions simplify:
- Two right-angled triangles with one pair of equal acute angles are similar (AA).
- Two right-angled triangles whose two pairs of legs are proportional are similar (SAS, since the included angle is the right angle).

:::example Two right-angled triangles
Triangle $ABC$ is right-angled at $A$ with $AB=6$, $AC=8$, and triangle $A'B'C'$ is right-angled at $A'$ with $A'B'=9$, $A'C'=12$. Prove that the triangles are similar and check the ratio of the hypotenuses.

**Solution.** We have $\dfrac{A'B'}{AB}=\dfrac96=\dfrac32$ and $\dfrac{A'C'}{AC}=\dfrac{12}{8}=\dfrac32$, and $\angle A'=\angle A=90^\circ$ is the included angle. By SAS, $\triangle A'B'C'\sim\triangle ABC$ with scale factor $\dfrac32$.

By Pythagoras' theorem, $BC=10$ and $B'C'=15$, and $\dfrac{B'C'}{BC}=\dfrac{15}{10}=\dfrac32$, in agreement with the scale factor.

So the triangles are similar with scale factor $\dfrac32$.
:::

:::example Proving a relation
In $\triangle ABC$, the point $D$ lies on side $AC$ with $\angle ABD=\angle ACB$. Prove that $AB^2=AD\cdot AC$ and find $AC$ when $AB=6$, $AD=4$.

**Solution.** Triangles $ABD$ and $ACB$ share the angle $A$ and have $\angle ABD=\angle ACB$. By AA, $\triangle ABD\sim\triangle ACB$, with $A\leftrightarrow A$, $B\leftrightarrow C$, $D\leftrightarrow B$. Hence
$$\frac{AB}{AC}=\frac{AD}{AB}\ \Rightarrow\ AB^2=AD\cdot AC.$$
When $AB=6$, $AD=4$: $36=4\cdot AC$, so $AC=9$.

So $AB^2=AD\cdot AC$ and $AC=9$.
:::

We return to the pond at the start, using the four steps of solving a problem.

:::example Measuring the width of a pond
The point $O$ is on the shore, $OA=60$ m, $OB=80$ m. Take $A'\in OA$ with $OA'=15$ m, $B'\in OB$ with $OB'=20$ m, and measure $A'B'=12$ m (an imagined case). Find the width $AB$ of the pond.

**Solution.**

*Understand.* We need $AB$ when we can measure only $A'B'$, $OA$, $OB$, $OA'$, $OB'$.

*Plan.* Triangles $OA'B'$ and $OAB$ share the angle $O$; check whether the two pairs of sides next to that angle are proportional, so that we can use SAS.

*Solve.* We have $\dfrac{OA'}{OA}=\dfrac{15}{60}=\dfrac14$ and $\dfrac{OB'}{OB}=\dfrac{20}{80}=\dfrac14$, and $\angle O$ is common. By SAS, $\triangle OA'B'\sim\triangle OAB$ with scale factor $\dfrac14$. Hence $\dfrac{A'B'}{AB}=\dfrac14$, so $AB=4\cdot12=48$ (m).

*Look back.* Check: $A'B'=\dfrac14\cdot48=12$ m. The result is reasonable because $AB$ must be greater than $A'B'$ when $A'$, $B'$ are closer to $O$ than $A$, $B$.

So the pond is $48$ m wide.
:::

:::warning Mistakes to watch out for
- **Using SAS with an angle that is not included.** **Incorrect** two proportional sides and one equal angle (not between those sides) make the triangles similar. **Why?** An angle that is not between the sides does not fix the shape of the triangle; two different triangles can occur. **Correction** The angle must lie between the two pairs of proportional sides.
- **Matching the wrong pairs of sides in SSS.** **Incorrect** for sides $4$, $6$, $8$ and $6$, $9$, $12$, comparing $\dfrac{12}{4}$ and $\dfrac{9}{6}$. **Why?** Match the shortest with the shortest and the longest with the longest. **Correction** $\dfrac64=\dfrac96=\dfrac{12}{8}=\dfrac32$.
- **Concluding similarity from only one pair of equal angles.** **Incorrect** two triangles each with a $40^\circ$ angle are similar. **Why?** AA needs two pairs of angles. **Correction** Check one more pair (or find it from the angle sum $180^\circ$).
:::

**Connections.** This lesson relies on the definition of similar triangles and the theorem on a parallel line from [similar triangles](lesson:similar-triangles), together with the congruence conditions for triangles. The next lesson, [Pythagoras' theorem and its applications](lesson:pythagoras-theorem), can be proved very neatly using similar triangles, as you will see in the challenge exercise.

## Key terms

:::terms
- similarity condition | trường hợp đồng dạng
- side–side–side (SSS) | cạnh – cạnh – cạnh (c.c.c)
- side–angle–side (SAS) | cạnh – góc – cạnh (c.g.c)
- angle–angle (AA) | góc – góc (g.g)
- included angle | góc xen giữa
- leg, hypotenuse | cạnh góc vuông, cạnh huyền
- scale factor | tỉ số đồng dạng
- right-angled triangle | tam giác vuông
:::

## Summary

- SSS: three pairs of corresponding sides proportional $\Rightarrow$ similar.
- SAS: two pairs of corresponding sides proportional and the included angles equal $\Rightarrow$ similar.
- AA: two pairs of equal angles $\Rightarrow$ similar.
- Right-angled triangles: one pair of equal acute angles, or two pairs of proportional legs $\Rightarrow$ similar.
- Always write the corresponding vertices in the right order; from similarity we get equal angles and ratios of sides.

Mark the matching sides and angles first. Three pairs of proportional sides give you SSS, and two pairs of equal angles give you AA. For SAS, check that each equal angle lies between the two sides you used in the ratios.

## Practice

**A question to start with.** List the sides of each triangle from shortest to longest. Pair them in that order. Are all three ratios equal?

:::exercise
Triangle $ABC$ has sides $5$, $12$, $13$ and triangle $DEF$ has sides $10$, $24$, $26$. Are the triangles similar? State the scale factor.

::hint
**What you need:** the SSS condition.

**Steps:**
1. Match the shortest side with the shortest, and so on.
2. Work out the three ratios.

::solution
We compare the ratios of corresponding sides, listing the sides in increasing order: $5\leftrightarrow10$, $12\leftrightarrow24$, $13\leftrightarrow26$.

We have
$$\frac{10}{5}=2,\qquad\frac{24}{12}=2,\qquad\frac{26}{13}=2.$$

The three ratios are equal, so by the side - side - side condition (SSS), $\triangle ABC\sim\triangle DEF$ with scale factor $2$ (from $\triangle ABC$ to $\triangle DEF$).

So the two triangles are similar with scale factor $2$.

**Answer.** Similar, scale factor $2$.
:::

:::exercise
Are two triangles with sides $3$, $5$, $7$ and $6$, $10$, $15$ similar?

::hint
**What you need:** SSS needs all three ratios to be equal.

**Steps:**
1. Match the sides in increasing order.
2. Work out the three ratios.

::solution
We compare the ratios of corresponding sides, listing the sides in increasing order: $3\leftrightarrow6$, $5\leftrightarrow10$, $7\leftrightarrow15$.

We have
$$\frac63=2,\qquad\frac{10}{5}=2,\qquad\frac{15}{7}\neq2\ \ (\text{since }2\cdot7=14\neq15).$$

The three ratios are not equal, so the corresponding sides of the two triangles are not proportional.

So the two triangles are not similar.

**Answer.** Not similar.
:::

:::exercise
Triangle $ABC$ has $AB=4$, $AC=6$ and triangle $A'B'C'$ has $A'B'=6$, $A'C'=9$, $\angle A'=\angle A$. Prove that the triangles are similar. If $BC=5$, find $B'C'$.

::hint
**What you need:** the SAS condition.

**Steps:**
1. Work out $\dfrac{A'B'}{AB}$ and $\dfrac{A'C'}{AC}$.
2. Use the scale factor for the remaining side.

::solution
First we prove that the triangles are similar. In $\triangle A'B'C'$ and $\triangle ABC$, we have
$$\frac{A'B'}{AB}=\frac64=\frac32,\qquad\frac{A'C'}{AC}=\frac96=\frac32.$$

Hence $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}=\dfrac32$. Moreover, the angles included between these pairs of sides are equal: $\angle A'=\angle A$.

By the side - angle - side condition (SAS), $\triangle A'B'C'\sim\triangle ABC$ with scale factor $\dfrac32$.

Now we find $B'C'$. Since the triangles are similar, $\dfrac{B'C'}{BC}=\dfrac32$. With $BC=5$, we get
$$B'C'=\frac32\cdot5=7.5.$$

So the triangles are similar and $B'C'=7.5$.

**Answer.** Similar; $B'C'=7.5$.
:::

:::exercise
Triangle $ABC$ has $\angle A=50^\circ$, $\angle B=70^\circ$ and triangle $MNP$ has $\angle M=50^\circ$, $\angle P=60^\circ$. Prove that the triangles are similar and write the vertices in the correct order.

::hint
**What you need:** the AA condition; the angles of a triangle add up to $180^\circ$.

**Steps:**
1. Work out the remaining angle of each triangle.
2. Match the equal angles.

::solution
In $\triangle ABC$, the angles sum to $180^\circ$, so
$$\angle C=180^\circ-\angle A-\angle B=180^\circ-50^\circ-70^\circ=60^\circ.$$

Similarly, in $\triangle MNP$,
$$\angle N=180^\circ-\angle M-\angle P=180^\circ-50^\circ-60^\circ=70^\circ.$$

We have $\angle A=\angle M=50^\circ$, $\angle B=\angle N=70^\circ$ and $\angle C=\angle P=60^\circ$.

By the angle - angle condition (AA), $\triangle ABC\sim\triangle MNP$, with corresponding vertices $A\leftrightarrow M$, $B\leftrightarrow N$, $C\leftrightarrow P$.

So $\triangle ABC\sim\triangle MNP$ (vertices written in corresponding order).

**Answer.** $\triangle ABC\sim\triangle MNP$ (AA).
:::

:::exercise
Triangle $ABC$ is right-angled at $A$ with $AB=3$, $AC=4$; triangle $DEF$ is right-angled at $D$ with $DE=6$, $DF=8$. Prove that the triangles are similar and find $EF$.

::hint
**What you need:** two pairs of legs proportional.

**Steps:**
1. Work out $\dfrac{DE}{AB}$ and $\dfrac{DF}{AC}$.
2. Find $BC$, then $EF$.

::solution
First we prove that the triangles are similar. In $\triangle DEF$ and $\triangle ABC$, we have
$$\frac{DE}{AB}=\frac63=2,\qquad\frac{DF}{AC}=\frac84=2.$$

Hence $\dfrac{DE}{AB}=\dfrac{DF}{AC}=2$. The two included angles are right angles, so $\angle D=\angle A=90^\circ$.

By the SAS condition, $\triangle DEF\sim\triangle ABC$ with scale factor $2$.

Now we find $EF$. Apply Pythagoras' theorem in $\triangle ABC$, right-angled at $A$:
$$BC^2=AB^2+AC^2=3^2+4^2=25,\ \text{so}\ BC=5.$$

Since the triangles are similar, $\dfrac{EF}{BC}=2$, hence
$$EF=2\cdot5=10.$$

So the triangles are similar and $EF=10$.

**Answer.** Similar, $EF=10$.
:::

:::exercise
In $\triangle ABC$, the point $D$ lies on side $AC$ with $\angle ABD=\angle ACB$. Given $AB=10$ and $AD=5$, find $AC$ and $DC$.

::hint
**What you need:** $\triangle ABD\sim\triangle ACB$, so $AB^2=AD\cdot AC$.

**Steps:**
1. Show that the two triangles are similar by AA.
2. Use the relation to find $AC$, then $DC=AC-AD$.

::solution
Consider $\triangle ABD$ and $\triangle ACB$. Since $D$ lies on side $AC$, the two triangles share the angle $A$. By hypothesis, $\angle ABD=\angle ACB$.

By the AA condition, $\triangle ABD\sim\triangle ACB$ (corresponding vertices $A\leftrightarrow A$, $B\leftrightarrow C$, $D\leftrightarrow B$).

Hence
$$\frac{AB}{AC}=\frac{AD}{AB},\ \text{that is}\ AB^2=AD\cdot AC.$$

Substituting $AB=10$ and $AD=5$, we get $100=5\cdot AC$, so $AC=20$.

Since $D$ lies on side $AC$, we have $DC=AC-AD=20-5=15$.

So $AC=20$ and $DC=15$.

**Answer.** $AC=20$; $DC=15$.
:::

:::exercise
Suppose that to measure the distance $AB$ between two points on opposite sides of a lake, people choose a point $O$ and measure $OA=90$ m, $OB=120$ m. They mark $A'\in OA$ with $OA'=30$ m, $B'\in OB$ with $OB'=40$ m and measure $A'B'=25$ m. Find $AB$.

::hint
**What you need:** triangles $OA'B'$ and $OAB$ share the angle $O$.

**Steps:**
1. Check $\dfrac{OA'}{OA}$ and $\dfrac{OB'}{OB}$.
2. Use SAS to get the ratio of $A'B'$ to $AB$.

::solution
Consider $\triangle OA'B'$ and $\triangle OAB$. Since $A'\in OA$ and $B'\in OB$, the two triangles share the angle $O$.

We have
$$\frac{OA'}{OA}=\frac{30}{90}=\frac13,\qquad\frac{OB'}{OB}=\frac{40}{120}=\frac13.$$

Hence $\dfrac{OA'}{OA}=\dfrac{OB'}{OB}=\dfrac13$. By the SAS condition, $\triangle OA'B'\sim\triangle OAB$ with scale factor $\dfrac13$.

Therefore $\dfrac{A'B'}{AB}=\dfrac13$, so
$$AB=3\cdot A'B'=3\cdot25=75\ \text{(m)}.$$

So the distance $AB$ is $75$ m.

**Answer.** $75$ m.
:::

:::exercise
Suppose that to measure the height of a building, a small mirror is placed on the ground $30$ m from the foot of the building. A person $1.6$ m tall, standing $2$ m from the mirror, sees the top of the building in the mirror. Find the height of the building. (The incoming ray and the reflected ray make equal angles with the ground.)

::hint
**What you need:** two right-angled triangles with one pair of equal acute angles are similar.

**Steps:**
1. Recognise the two similar right-angled triangles (person with mirror, building with mirror).
2. Write $\dfrac{\text{height of person}}{\text{distance to mirror}}=\dfrac{\text{height of building}}{30}$.

::solution
Let $AB$ be the building ($B$ the foot, $A$ the top), $M$ the position of the mirror, and $CD$ the person ($D$ the foot, $C$ the top of the head, taken as the eye level). Let $h=AB$ (m), $h>0$. By hypothesis, $BM=30$ m, $DM=2$ m and $CD=1.6$ m.

Consider $\triangle ABM$, right-angled at $B$, and $\triangle CDM$, right-angled at $D$. The incoming ray and the reflected ray make equal angles with the ground, so $\angle AMB=\angle CMD$.

The two right-angled triangles have one pair of equal acute angles, so by the AA condition, $\triangle ABM\sim\triangle CDM$.

Hence
$$\frac{AB}{BM}=\frac{CD}{DM},\ \text{that is}\ \frac h{30}=\frac{1.6}{2}.$$

Therefore $h=\dfrac{30\cdot1.6}{2}=24$ (m).

So the height of the building is $24$ m.

**Answer.** $24$ m.
:::

:::exercise
In trapezium $ABCD$, $AB\parallel CD$; the diagonals $AC$ and $BD$ meet at $O$. Prove that $\triangle OAB\sim\triangle OCD$ and find $CD$ when $OA=4$, $OC=6$, $AB=8$. (Revise [similar triangles](lesson:similar-triangles).)

::hint
**What you need:** alternate angles are equal when two lines are parallel.

**Steps:**
1. Find two pairs of equal angles to use AA.
2. Write $\dfrac{CD}{AB}=\dfrac{OC}{OA}$.

::solution
First we prove $\triangle OAB\sim\triangle OCD$. Since $AB\parallel CD$ and $A$, $O$, $C$ are collinear, $\angle OAB=\angle OCD$ (alternate angles).

Since $AB\parallel CD$ and $B$, $O$, $D$ are collinear, $\angle OBA=\angle ODC$ (alternate angles).

By the AA condition, $\triangle OAB\sim\triangle OCD$ (corresponding vertices $O\leftrightarrow O$, $A\leftrightarrow C$, $B\leftrightarrow D$).

Now we find $CD$. From the similar triangles, we have
$$\frac{CD}{AB}=\frac{OC}{OA}=\frac64=\frac32.$$

Substituting $AB=8$, we get $CD=8\cdot\dfrac32=12$.

So $\triangle OAB\sim\triangle OCD$ and $CD=12$.

**Answer.** Proved; $CD=12$.
:::

:::exercise Challenge
Triangle $ABC$ is right-angled at $A$, with altitude $AH$ ($H\in BC$).

a) Prove that $\triangle HBA\sim\triangle ABC$ and $AB^2=BH\cdot BC$. Similarly $AC^2=CH\cdot BC$.

b) Deduce that $AB^2+AC^2=BC^2$. Find $BH$ when $AB=6$, $BC=10$.

::hint
**What you need:** AA for right-angled triangles; $BH+CH=BC$.

**Steps:**
1. Triangles $HBA$ and $ABC$ share the angle $B$ and both have a right angle.
2. Add the two relations and use $BH+CH=BC$.

::solution
a) Triangles $HBA$ (right-angled at $H$) and $ABC$ (right-angled at $A$) share the angle $B$, so $\triangle HBA\sim\triangle ABC$ (AA). Hence $\dfrac{BH}{AB}=\dfrac{AB}{BC}$, that is $AB^2=BH\cdot BC$. In exactly the same way $\triangle HCA\sim\triangle ACB$ gives $AC^2=CH\cdot BC$.

b) Adding the two relations: $AB^2+AC^2=BC\cdot(BH+CH)=BC\cdot BC=BC^2$. With $AB=6$, $BC=10$: $BH=\dfrac{AB^2}{BC}=\dfrac{36}{10}=3.6$.

So we have proved Pythagoras' theorem, and $BH=3.6$.

**Answer.** $BH=3.6$.
:::

## Mini test

:::quiz
::mc TH
Triangle $ABC$ has sides $4$, $6$, $8$ and triangle $DEF$ has sides $6$, $9$, $12$. The scale factor of $\triangle DEF$ to $\triangle ABC$ is
A. $\dfrac23$.
B. $\dfrac32$.
C. $2$.
D. $3$.
::key B
$\dfrac64=\dfrac96=\dfrac{12}{8}=\dfrac32$. A inverts the ratio; C and D are not ratios of corresponding sides.

::mc NB
Two triangles with two pairs of equal angles
A. are not similar.
B. are congruent.
C. are similar.
D. are both isosceles.
::key C
This is the AA condition. They need not be congruent (they may differ in size) and need not be isosceles.

::mc NB
In the SAS condition for similar triangles, the equal angle must be the angle
A. opposite the longest side.
B. of any kind.
C. acute.
D. included between the two pairs of proportional sides.
::key D
The angle must lie between the two pairs of proportional sides. The other options do not guarantee similar triangles.

::mc VD
In $\triangle ABC$, $D\in AC$ with $\angle ABD=\angle ACB$, $AB=10$ and $AD=5$. The length $AC$ is
A. $20$.
B. $2.5$.
C. $15$.
D. $5$.
::key A
$AB^2=AD\cdot AC$, so $AC=\dfrac{100}{5}=20$. C is $DC$; B and D do not satisfy the relation.

::tf TH TH TH VD
In $\triangle ABC$, $AB=6$, $AC=9$; in $\triangle MNP$, $MN=4$, $MP=6$, $\angle M=\angle A$. Decide whether each statement is true or false.
a) $\triangle MNP\sim\triangle ABC$ by the SAS condition.
b) The scale factor of $\triangle MNP$ to $\triangle ABC$ is $\dfrac32$.
c) $\angle N=\angle C$.
d) If $BC=12$ then $NP=8$.
::key T F F T
a) True: $\dfrac46=\dfrac69=\dfrac23$ and the included angles are equal. b) False: the scale factor is $\dfrac23$. c) False: $\angle N=\angle B$ and $\angle B\ne\angle C$ because $AC\ne AB$. d) True: $NP=\dfrac23\cdot12=8$.

::sa VD
In $\triangle ABC$, $AB=6$, $AC=9$, $BC=12$; in $\triangle MNP$, $MN=4$, $MP=6$, $\angle M=\angle A$. Find $NP$.
::key 8
$\triangle MNP\sim\triangle ABC$ (SAS) with scale factor $\dfrac23$, so $NP=\dfrac23\cdot12=8$.

::sa VD
In $\triangle ABC$, $D\in AC$ with $\angle ABD=\angle ACB$, $AB=10$, $AD=5$. Find $AC$.
::key 20
$AB^2=AD\cdot AC$, so $AC=\dfrac{100}{5}=20$.

::sa VD
Nam wants to know the height of the flame tree in the school yard without climbing it. Nam is $1.6$ m tall and his shadow is $1.2$ m long. At the same moment the shadow of the tree is $6$ m long. How tall is the tree, in metres?
::key 8
The sun's rays make equal angles with the ground, so the two right-angled triangles (Nam and his shadow, the tree and its shadow) are similar (AA). Let the height of the tree be $h$. Then $\dfrac{h}{1.6}=\dfrac{6}{1.2}=5$, so $h=8$ (m).
:::
