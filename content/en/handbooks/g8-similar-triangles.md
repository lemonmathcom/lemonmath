---
title: "Similar triangles and Pythagoras' theorem"
slug: similar-triangles-and-pythagoras-theorem-grade-8
grade: 8
chapter: g8-similar-triangles
description: "Review Grade 8 maths with 4 worked examples and 10 practice problems with hints and solutions. An altitude reveals similar triangles. Use them to uncover hidden lengths."
---

## Getting started

An altitude reveals similar triangles. Use them to uncover hidden lengths.

**Check your thinking.** Write down a first step for each example before reading the method. If you choose a different route, test your result against the original information. In the practice section, open a hint once you can say where you got stuck.

## Key ideas

:::definition Similar triangles
Triangle $A'B'C'$ is **similar** to triangle $ABC$ if
$$\angle A'=\angle A,\quad\angle B'=\angle B,\quad\angle C'=\angle C\quad\text{and}\quad\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}=k.$$
We write $\triangle A'B'C'\sim\triangle ABC$. The number $k$ is called the **scale factor** of $\triangle A'B'C'$ to $\triangle ABC$.
:::

:::theorem Similarity condition SSS
If the three sides of one triangle are proportional to the three sides of another, the two triangles are similar:
$$\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Similarity condition SAS
If two sides of one triangle are proportional to two sides of another and the angles **included** between these pairs of sides are equal, the two triangles are similar:
$$\frac{A'B'}{AB}=\frac{A'C'}{AC}\ \text{and}\ \angle A'=\angle A\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Similarity condition AA
If two angles of one triangle are equal to two angles of another, the two triangles are similar:
$$\angle A'=\angle A\ \text{and}\ \angle B'=\angle B\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Pythagoras' theorem
In a right-angled triangle, the square of the length of the hypotenuse equals the sum of the squares of the lengths of the two legs.

If $\triangle ABC$ is right-angled at $A$, then
$$BC^2=AB^2+AC^2.$$
:::

:::theorem Converse of Pythagoras' theorem
If in a triangle the square of one side equals the sum of the squares of the other two, then the triangle is right-angled, and the right angle is opposite the longest side.

Precisely, if $BC^2=AB^2+AC^2$ then $\triangle ABC$ is right-angled at $A$.
:::

:::theorem Similarity conditions for right-angled triangles
Let $ABC$ (right-angled at $A$) and $A'B'C'$ (right-angled at $A'$) be two right-angled triangles. They are similar if one of the following holds:
1. An acute angle of one triangle equals an acute angle of the other, for example $\angle B=\angle B'$.
2. The two legs (the sides next to the right angle) of one triangle are proportional to the two legs of the other: $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}$.
3. The hypotenuse and one leg of one triangle are proportional to the hypotenuse and one leg of the other: $\dfrac{B'C'}{BC}=\dfrac{A'B'}{AB}$.
:::

:::theorem Properties of perspective similarity
If a shape $\mathcal{H}'$ is in perspective similarity with a shape $\mathcal{H}$, centre $O$ and ratio $k$, then for any two points $A$, $B$ of $\mathcal{H}$ and the matching points $A'$, $B'$:
- $A'B'\parallel AB$ and $A'B'=k\cdot AB$.
- Corresponding angles are equal.
- The two shapes are similar with similarity ratio $k$.
:::

## Four worked problems

### Problem 1. Similar triangles

:::example
In $\triangle ABC$, $M\in AB$ and $N\in AC$ with $MN\parallel BC$. Given $AM=6$, $MB=4$, $AN=9$ and $BC=20$, find $NC$, $AC$ and $MN$.

**What you need:** $\triangle AMN\sim\triangle ABC$ with scale factor $\dfrac{AM}{AB}$.

**Steps:**
1. Work out $AB$ and the scale factor $k$.
2. Use $k$ to find $AC$, then $NC$ and $MN$.

**Solution**

Since $M\in AB$ and $N\in AC$ (with $M$, $N$ between the endpoints), $AB=AM+MB=6+4=10$.

Since $MN\parallel BC$, we have $\triangle AMN\sim\triangle ABC$ with ratio
$$k=\frac{AM}{AB}=\frac{6}{10}=\frac35.$$

Hence $\dfrac{AN}{AC}=\dfrac{MN}{BC}=\dfrac35$.

Finding $AC$ and $NC$. From $\dfrac{AN}{AC}=\dfrac35$ and $AN=9$ we get
$$AC=\frac{9}{3/5}=15.$$
So $NC=AC-AN=15-9=6$.

Finding $MN$. From $\dfrac{MN}{BC}=\dfrac35$ and $BC=20$ we get
$$MN=\frac35\cdot20=12.$$

Check: $\dfrac{AM}{AB}=\dfrac{6}{10}$, $\dfrac{AN}{AC}=\dfrac{9}{15}$, $\dfrac{MN}{BC}=\dfrac{12}{20}$ are all equal to $\dfrac35$.

So $NC=6$, $AC=15$ and $MN=12$.

**Answer.** $NC=6$; $AC=15$; $MN=12$.
:::

### Problem 2. The three similarity conditions for triangles

:::example
Triangle $ABC$ is right-angled at $A$ with $AB=3$, $AC=4$; triangle $DEF$ is right-angled at $D$ with $DE=6$, $DF=8$. Prove that the triangles are similar and find $EF$.

**What you need:** two pairs of legs proportional.

**Steps:**
1. Work out $\dfrac{DE}{AB}$ and $\dfrac{DF}{AC}$.
2. Find $BC$, then $EF$.

**Solution**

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

### Problem 3. Pythagoras' theorem and its applications

:::example
Suppose a ladder $6.5$ m long leans against a vertical wall, with its foot $2.5$ m from the wall. How high up the wall does the top of the ladder reach?

**What you need:** the ladder is the hypotenuse.

**Steps:**
1. Write $h^2=6.5^2-2.5^2$.
2. Work it out and take the square root.

**Solution**

The ladder, the wall and the ground form a right-angled triangle in which the ladder is the hypotenuse ($6.5$ m) and the distance from the foot of the ladder to the wall is one leg ($2.5$ m).

Let $h$ (m) be the height of the top of the ladder on the wall ($h>0$). By Pythagoras' theorem,
$$h^2+2.5^2=6.5^2,$$
so
$$h^2=6.5^2-2.5^2=42.25-6.25=36.$$
Since $h>0$, $h=6$.

Check: $2.5^2+6^2=6.25+36=42.25=6.5^2$.

So the top of the ladder is $6$ m high.

**Answer.** $6$ m.
:::

### Problem 4. Similarity conditions for right-angled triangles

:::example
Remember the lesson on similar triangles. Triangle $ABC$ is similar to triangle $A'B'C'$ with ratio $\dfrac25$, and the perimeter of triangle $ABC$ is $24$ cm. Find the perimeter of triangle $A'B'C'$.

**What you need:** the ratio of the perimeters of similar triangles equals the similarity ratio.

**Steps:**
1. Write $\dfrac{\text{perimeter of }ABC}{\text{perimeter of }A'B'C'}=\dfrac25$.
2. Work out the perimeter of $A'B'C'$.

**Solution**

Let $p$ cm be the perimeter of triangle $A'B'C'$, $p>0$.

For similar triangles, the ratio of the perimeters equals the similarity ratio. Triangle $ABC$ is similar to triangle $A'B'C'$ with ratio $\dfrac25$ and the perimeter of triangle $ABC$ is $24$ cm, so
$$\frac{24}{p}=\frac25.$$

Hence
$$p=\frac{24\cdot5}{2}=60.$$

The value $p=60>0$ satisfies the condition. Check: $\dfrac{24}{60}=\dfrac25$.

So the perimeter of triangle $A'B'C'$ is $60$ cm.

**Answer.** $60$ cm.
:::

## Common mistakes

:::warning
**Writing the vertices in the wrong order.** **Incorrect** from $\triangle ABC\sim\triangle MNP$ deduce $\dfrac{AB}{NM}=\dfrac{BC}{MP}$. **Why?** The order of vertices says $A\leftrightarrow M$, $B\leftrightarrow N$, $C\leftrightarrow P$, so $AB$ corresponds to $MN$ and $BC$ to $NP$. **Correction** $\dfrac{AB}{MN}=\dfrac{BC}{NP}=\dfrac{CA}{PM}$.
:::

:::warning
**Using SAS with an angle that is not included.** **Incorrect** two proportional sides and one equal angle (not between those sides) make the triangles similar. **Why?** An angle that is not between the sides does not fix the shape of the triangle; two different triangles can occur. **Correction** The angle must lie between the two pairs of proportional sides.
:::

:::warning
**Adding instead of subtracting when finding a leg.** **Incorrect** with hypotenuse $13$ and one leg $5$, the other leg is $\sqrt{13^2+5^2}$. **Why?** The hypotenuse is the longest side, so $13^2=5^2+x^2$. **Correction** $x=\sqrt{13^2-5^2}=12$.
:::

:::warning
**Pairing the wrong sides.** **Incorrect** for two right-angled triangles with legs $3$, $4$ and $8$, $6$, writing $\dfrac38$ and $\dfrac46$ and concluding they are not similar. **Why?** a short leg was paired with a long leg. **Correction** Pair short with short, $\dfrac36=\dfrac48=\dfrac12$, so the triangles are similar.
:::

## Practice at four levels

### Recall

:::exercise Recall
Let $\triangle DEF\sim\triangle ABC$ with scale factor $k=3$ and $AB=2$, $BC=4$, $CA=5$. Find $DE$, $EF$, $FD$.

::hint
**What you need:** $\dfrac{DE}{AB}=\dfrac{EF}{BC}=\dfrac{FD}{CA}=k$.

**Steps:**
1. Identify the corresponding sides.
2. Multiply each side by $k$.

::solution
Since $\triangle DEF\sim\triangle ABC$ with scale factor $k=3$ and the vertices $D$, $E$, $F$ correspond to $A$, $B$, $C$, the corresponding sides are proportional:
$$\frac{DE}{AB}=\frac{EF}{BC}=\frac{FD}{CA}=k=3.$$

Substituting the values, we get
$$DE=3\cdot AB=3\cdot2=6,\qquad EF=3\cdot BC=3\cdot4=12,\qquad FD=3\cdot CA=3\cdot5=15.$$

So $DE=6$, $EF=12$, $FD=15$.

**Answer.** $6$; $12$; $15$.
:::

:::exercise Recall
Find the hypotenuse of a right-angled triangle whose legs are:

a) $9$ and $12$.

b) $7$ and $24$.

::hint
**What you need:** $c^2=a^2+b^2$.

**Steps:**
1. Square the two legs and add.
2. Take the square root.

::solution
In a right-angled triangle, by Pythagoras' theorem the square of the hypotenuse $c$ equals the sum of the squares of the legs: $c^2=a^2+b^2$.

a) With $a=9$, $b=12$, we have
$$c^2=9^2+12^2=81+144=225.$$
Since $c>0$, $c=\sqrt{225}=15$.

b) With $a=7$, $b=24$, we have
$$c^2=7^2+24^2=49+576=625.$$
Since $c>0$, $c=\sqrt{625}=25$.

So the hypotenuse is $15$ in part a) and $25$ in part b).

**Answer.** a) $15$. b) $25$.
:::

### Understanding

:::exercise Understanding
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

:::exercise Understanding
Triangle $ABC$ is right-angled at $A$ with $\angle B=50^\circ$ and triangle $DEF$ is right-angled at $D$ with $\angle F=40^\circ$. Prove that $\triangle ABC\backsim\triangle DEF$.

::hint
**What you need:** two right-angled triangles with an equal acute angle are similar.

**Steps:**
1. Find $\angle C$ in triangle $ABC$.
2. Compare $\angle C$ with $\angle F$.

::solution
Consider triangle $ABC$, right-angled at $A$. The two acute angles add up to $90^\circ$, so $\angle B+\angle C=90^\circ$, which gives
$$\angle C=90^\circ-\angle B=90^\circ-50^\circ=40^\circ.$$

Triangle $DEF$ is right-angled at $D$ with $\angle F=40^\circ$. Hence $\angle C=\angle F=40^\circ$.

The two right-angled triangles $ABC$ and $DEF$ have an equal acute angle ($\angle C=\angle F$), so $\triangle ABC\backsim\triangle DEF$ (the similarity condition for right-angled triangles). The corresponding vertices are $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow F$; moreover $\angle E=90^\circ-40^\circ=50^\circ=\angle B$.

So $\triangle ABC\backsim\triangle DEF$.

**Answer.** $\triangle ABC\backsim\triangle DEF$ with $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow F$.
:::

:::exercise Understanding
The rectangle $ABCD$ with $AB=6$, $BC=4$ is similar to the rectangle $A'B'C'D'$ with $A'B'=15$. Find $B'C'$ and the perimeter of $A'B'C'D'$.

::hint
**What you need:** corresponding sides are proportional; the ratio of the perimeters equals the similarity ratio.

**Steps:**
1. Find the similarity ratio $k=\dfrac{A'B'}{AB}$.
2. Multiply $BC$ by $k$; then find the perimeter.

::solution
Since the rectangle $ABCD$ is similar to the rectangle $A'B'C'D'$, their corresponding sides are proportional. The similarity ratio is
$$k=\frac{A'B'}{AB}=\frac{15}{6}=2.5.$$

The side $B'C'$ corresponds to $BC$, so
$$B'C'=k\cdot BC=2.5\cdot4=10.$$

The perimeter of the rectangle $A'B'C'D'$ is
$$2\cdot(A'B'+B'C')=2\cdot(15+10)=50.$$

Check: the perimeter of $ABCD$ is $2\cdot(6+4)=20$ and $2.5\cdot20=50$.

So $B'C'=10$ and the perimeter of the rectangle $A'B'C'D'$ is $50$.

**Answer.** $B'C'=10$; the perimeter is $50$.
:::

### Application

:::exercise Application
Triangle $A'B'C'$ is in perspective similarity with triangle $ABC$, centre $O$, ratio $k=3$. Given $OA=2$ cm, $AB=3$ cm, $BC=4$ cm, $CA=5$ cm, find $OA'$, $A'B'$ and the perimeter of triangle $A'B'C'$.

::hint
**What you need:** $OA'=k\cdot OA$, $A'B'=k\cdot AB$; the ratio of the perimeters is $k$.

**Steps:**
1. Multiply each length by $3$.
2. Find the perimeter of $ABC$, then multiply by $3$.

::solution
Triangle $A'B'C'$ is in perspective similarity with triangle $ABC$, centre $O$ and ratio $k=3$, so $OA'=k\cdot OA$ and $A'B'=k\cdot AB$.

We have
$$OA'=3\cdot OA=3\cdot2=6\ \text{(cm)},\qquad A'B'=3\cdot AB=3\cdot3=9\ \text{(cm)}.$$

The perimeter of triangle $ABC$ is $AB+BC+CA=3+4+5=12$ cm. The triangles are similar with ratio $3$, so the perimeter of triangle $A'B'C'$ is $3$ times that of triangle $ABC$:
$$3\cdot12=36\ \text{(cm)}.$$

Check: $A'B'=9$, $B'C'=3\cdot4=12$, $C'A'=3\cdot5=15$ and $9+12+15=36$.

So $OA'=6$ cm, $A'B'=9$ cm and the perimeter of triangle $A'B'C'$ is $36$ cm.

**Answer.** $OA'=6$ cm; $A'B'=9$ cm; perimeter $36$ cm.
:::

:::exercise Application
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

:::exercise Application
On a map with scale $1:200\,000$, two towns are $6.5$ cm apart. What is the real distance between the towns in kilometres? How many centimetres long is a real route of $52$ km on the map?

::hint
**What you need:** the scale $1:200\,000$ means $1$ cm on the map stands for $200\,000$ cm on the ground; $100\,000$ cm $=1$ km.

**Steps:**
1. Multiply $6.5$ by $200\,000$ and change to kilometres.
2. Change $52$ km to centimetres and divide by $200\,000$.

::solution
A map scale of $1:200\,000$ means that $1$ cm on the map represents $200\,000$ cm in reality.

Real distance. The towns are $6.5$ cm apart on the map, so the real distance is
$$6.5\cdot200\,000=1\,300\,000\ \text{(cm)}.$$
Since $1$ km $=100\,000$ cm, we have $1\,300\,000$ cm $=1\,300\,000\div100\,000=13$ km.

Length on the map. The real route $52$ km $=52\cdot100\,000=5\,200\,000$ cm. Its length on the map is
$$\frac{5\,200\,000}{200\,000}=26\ \text{(cm)}.$$

So the real distance between the towns is $13$ km and a route of $52$ km is $26$ cm long on the map.

**Answer.** $13$ km; $26$ cm.
:::

### Challenge

:::exercise Challenge
A rhombus $ABCD$ has diagonals $AC=16$ and $BD=12$ meeting at $O$. Find the side of the rhombus. (Recall: the diagonals of a rhombus are perpendicular and bisect each other.)

::hint
**What you need:** triangle $AOB$ is right-angled at $O$.

**Steps:**
1. Find $OA$ and $OB$.
2. Use Pythagoras' theorem in triangle $AOB$.

::solution
The rhombus $ABCD$ has diagonals meeting at $O$. The diagonals of a rhombus are perpendicular and bisect each other.

Since $O$ is the midpoint of $AC$ and of $BD$,
$$OA=\frac{AC}{2}=\frac{16}{2}=8,\qquad OB=\frac{BD}{2}=\frac{12}{2}=6.$$

Since $AC\perp BD$, triangle $AOB$ is right-angled at $O$. By Pythagoras' theorem,
$$AB^2=OA^2+OB^2=8^2+6^2=64+36=100.$$
Since $AB>0$, $AB=10$.

A rhombus has four equal sides, so its side is $10$.

So the side of the rhombus is $10$.

**Answer.** $10$.
:::

:::exercise Challenge
Triangle $ABC$ is right-angled at $A$, with $AB=6$ cm, $AC=8$ cm. Altitude $AH$ meets $BC$. Find $AH$ and $BH$.
::hint
Use Pythagoras and triangle similarity.
::solution
Triangles $ABH$ and $CBA$ are similar by their right angles and common angle at $B$. Hence $BH/AB=AB/BC$ and $AH/AC=AB/BC$.

$BC=10$. Similarity gives $BH=36/10=3.6$ and $AH=48/10=4.8$ cm. Check: $3.6^2+4.8^2=36$.
:::

## Keep learning

Choose the lesson that covers the step you want to revisit. This guide adapts and extends examples and exercises from the following Lemonmath lessons.

- [Similar triangles](lesson:similar-triangles)
- [The three similarity conditions for triangles](lesson:triangle-similarity-conditions)
- [Pythagoras' theorem and its applications](lesson:pythagoras-theorem)
- [Similarity conditions for right-angled triangles](lesson:right-triangle-similarity)
- [Similar shapes](lesson:similar-shapes)

Take the [chapter review test](review:g8-similar-triangles), then choose a practice level below.
