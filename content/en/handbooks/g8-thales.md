---
title: "Thales' theorem, midlines and angle bisectors"
slug: thales-theorem-midlines-and-angle-bisectors-grade-8
grade: 8
chapter: g8-thales
description: "Explore thales' theorem, midlines and angle bisectors with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

How do you measure the distance between two points on opposite sides of a marsh? With a third point on dry land, you may only need to measure half that distance.

The marsh problem is solved with the intercept theorem, a lovely tool for measuring indirectly. This guide covers the intercept theorem, the midline of a triangle and the angle bisector theorem.

## Key ideas

:::definition Ratio of two segments
The **ratio of two segments** $AB$ and $CD$ is the ratio of their lengths, when both lengths are measured in the same unit. We write it as $\dfrac{AB}{CD}$.
:::

:::theorem Intercept theorem in a triangle
If a line is parallel to one side of a triangle and meets the other two sides, then it cuts those two sides in proportional segments.

For triangle $ABC$ with $D\in AB$, $E\in AC$ and $DE\parallel BC$, we have
$$\frac{AD}{AB}=\frac{AE}{AC},\qquad \frac{AD}{DB}=\frac{AE}{EC},\qquad \frac{DB}{AB}=\frac{EC}{AC}.$$
:::

:::theorem Converse of the intercept theorem
If a line meets two sides of a triangle and cuts them in proportional corresponding segments, then it is parallel to the third side.

For triangle $ABC$ with $D\in AB$ and $E\in AC$: if $\dfrac{AD}{AB}=\dfrac{AE}{AC}$ (or $\dfrac{AD}{DB}=\dfrac{AE}{EC}$), then $DE\parallel BC$.
:::

:::definition Midsegment of a triangle
A **midsegment** (midline) of a triangle is the segment joining the midpoints of two of its sides.
:::

:::theorem Midsegment property
The midsegment of a triangle is parallel to the third side and is half as long as that side.

For triangle $ABC$ with $D$ the midpoint of $AB$ and $E$ the midpoint of $AC$, we have
$$DE\parallel BC\qquad\text{and}\qquad DE=\frac12BC.$$
:::

:::theorem A test using midpoints
A line through the midpoint of one side of a triangle and parallel to a second side passes through the midpoint of the third side.
:::

:::theorem The angle bisector theorem
In triangle $ABC$, the bisector of angle $A$ meets side $BC$ at $D$. Then $D$ divides $BC$ into two segments in the same ratio as the two adjacent sides:
$$\frac{DB}{DC}=\frac{AB}{AC}.$$
:::

## Worked examples

### Example 1. Proving two lines are parallel using ratios

Use this when equal ratios on two sides of a triangle show that a line is parallel to the third side.

:::example
Triangle $ABC$ has $AB=15$ cm and $AC=20$ cm. On $AB$ take $D$ with $AD=6$ cm, and on $AC$ take $E$ with $AE=8$ cm. Prove that $DE\parallel BC$.

**Key idea.** The converse of the intercept theorem: if $\dfrac{AD}{AB}=\dfrac{AE}{AC}$, then $DE\parallel BC$.

**How to start**
1. Find $\dfrac{AD}{AB}$ and $\dfrac{AE}{AC}$.
2. Compare the two ratios and conclude.

**Solution**

In triangle $ABC$, we have $D\in AB$ and $E\in AC$ (since $AD=6<AB=15$ and $AE=8<AC=20$).

We compute the ratios
$$\frac{AD}{AB}=\frac6{15}=\frac25,\qquad\frac{AE}{AC}=\frac8{20}=\frac25.$$

Hence $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.

By the converse of the intercept theorem, $DE\parallel BC$.

So $DE\parallel BC$.

**Answer.** $DE\parallel BC$.
:::

### Example 2. Drawing a parallel through a midpoint

A line through a midpoint parallel to one side meets the third side at its midpoint too.

:::example
Let $ABC$ be a triangle and $D$ the midpoint of $AB$. The line through $D$ parallel to $BC$ meets $AC$ at $E$. Prove that $E$ is the midpoint of $AC$.

**Key idea.** The intercept theorem in triangle $ABC$ with $DE\parallel BC$.

**How to start**
1. Write $\dfrac{AE}{AC}=\dfrac{AD}{AB}$.
2. Use $AD=\dfrac12AB$.

**Solution**

Since $DE\parallel BC$, the intercept theorem gives $\dfrac{AE}{AC}=\dfrac{AD}{AB}$. Since $D$ is the midpoint of $AB$, $\dfrac{AD}{AB}=\dfrac12$. Hence $\dfrac{AE}{AC}=\dfrac12$, that is $AE=\dfrac12AC$.

So $E$ is the midpoint of $AC$.

**Answer.** $E$ is the midpoint of $AC$.
:::

### Example 3. Dividing a piece of cloth along an angle bisector

The angle bisector splits the opposite side in the ratio of the two adjacent sides.

:::example
A triangular piece of cloth $ABC$ has $AB=90$ cm, $AC=120$ cm and $BC=105$ cm. A tailor folds the cloth so that side $AB$ lies along side $AC$; the crease $AD$ meets $BC$ at $D$. Find $DB$ and $DC$.

**Key idea.** When $AB$ is folded onto $AC$, the crease $AD$ is the bisector of angle $A$.

**How to start**
1. Recognise that $AD$ is an angle bisector.
2. Apply $DB=BC\cdot\dfrac{AB}{AB+AC}$.

**Solution**

The crease $AD$ is the bisector of angle $A$, so
$$DB=105\cdot\frac{90}{90+120}=45\ \text{(cm)},\qquad DC=105-45=60\ \text{(cm)}.$$

So $DB=45$ cm and $DC=60$ cm.
:::

### Example 4. Comparing lengths in different units

Before comparing lengths as a ratio, make sure they are in the same unit.

:::example
Let $AB=6$ cm and $CD=45$ mm. Find the ratio $\dfrac{AB}{CD}$.

**Solution**

The two segments are measured in different units, so we convert to millimetres: $AB=6$ cm $=60$ mm. Hence
$$\frac{AB}{CD}=\frac{60}{45}=\frac{4}{3}.$$

So $\dfrac{AB}{CD}=\dfrac43$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Mixing up the ratios.**

**Common slip.** $\dfrac{AD}{DB}=\dfrac{AE}{AC}$.

**Why?** The left side compares a part with a part, the right side compares a part with the whole side.

**Try this instead.** $\dfrac{AD}{DB}=\dfrac{AE}{EC}$ or $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.
:::

:::warning
**Joining any two points on two sides.**

**Common slip.** For any $D\in AB$ and $E\in AC$, $DE\parallel BC$ and $DE=\dfrac12BC$.

**Why?** The property holds only when $D$ and $E$ are midpoints.

**Try this instead.** First check that $D$ and $E$ are the midpoints of the two sides.
:::

:::warning
**Writing the ratio upside down.**

**Common slip.** $\dfrac{DB}{DC}=\dfrac{AC}{AB}$.

**Why?** With $AB=6$ and $AC=9$ it would give $DB>DC$, but $AB<AC$ must give $DB<DC$.

**Try this instead.** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.
:::

:::warning
**Using the theorem without parallel lines.**

**Common slip.** Take any $D\in AB$ and $E\in AC$ and write $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.

**Why?** This equality holds only when $DE\parallel BC$.

**Try this instead.** First make sure that $DE\parallel BC$, then write the ratios.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Trace the sides of the two triangles in the same order. Check that the numerator of each ratio belongs to the same triangle.

### Recall

:::exercise Recall
In triangle $ABC$, $AB=4$ and $AC=6$. The bisector $AD$ ($D$ on $BC$) has $DB=2$. Find $DC$.

::hint
**Key idea.** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.

**How to start**
1. Write the proportion with the given numbers.
2. Solve for $DC$.

::solution
Since $AD$ is the bisector of angle $A$ in triangle $ABC$, the angle bisector theorem gives
$$\frac{DB}{DC}=\frac{AB}{AC}.$$

Substituting $DB=2$, $AB=4$, $AC=6$, we get $\dfrac{2}{DC}=\dfrac46$. Hence
$$DC=\frac{2\cdot6}{4}=3.$$

So $DC=3$.
:::

:::exercise Recall
Let $AB=15$ cm and $CD=1.2$ dm. Find the ratio $\dfrac{AB}{CD}$.

::hint
**Key idea.** a ratio of two segments needs both lengths in the same unit.

**How to start**
1. Convert $CD$ to centimetres.
2. Form the ratio and simplify.

::solution
The ratio of two segments is the ratio of their lengths when measured in the same unit, so we first convert to the same unit.

We have $1$ dm $=10$ cm, so $CD=1.2$ dm $=12$ cm.

Hence
$$\frac{AB}{CD}=\frac{15}{12}=\frac54.$$

So $\dfrac{AB}{CD}=\dfrac54$.
:::

### Understanding

:::exercise Understanding
Triangle $ABC$ has $BC=18$ cm. Let $D$ and $E$ be the midpoints of $AB$ and $AC$. Find $DE$.

::hint
**Key idea.** a midsegment is half the third side.

**How to start**
1. Recognise that $DE$ is a midsegment.
2. Take half of $BC$.

::solution
Since $D$ and $E$ are the midpoints of $AB$ and $AC$, $DE$ is a midsegment of triangle $ABC$.

The line segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length, so
$$DE=\frac12BC=\frac12\cdot18=9\ \text{(cm)}.$$

So $DE=9$ cm.
:::

:::exercise Understanding
In triangle $ABC$, $AB=7.5$. The bisector $AD$ ($D$ on $BC$) has $DB=4.5$ and $DC=6$. Find $AC$.

::hint
**Key idea.** $\dfrac{AB}{AC}=\dfrac{DB}{DC}$.

**How to start**
1. Write the proportion $\dfrac{7.5}{AC}=\dfrac{4.5}{6}$.
2. Use the properties of proportions to find $AC$.

::solution
Since $AD$ is the bisector of angle $A$ in triangle $ABC$, the angle bisector theorem gives
$$\frac{AB}{AC}=\frac{DB}{DC}.$$

Substituting $AB=7.5$, $DB=4.5$, $DC=6$, we get $\dfrac{7.5}{AC}=\dfrac{4.5}{6}$. Hence
$$AC=\frac{7.5\cdot6}{4.5}=\frac{45}{4.5}=10.$$

So $AC=10$.
:::

:::exercise Understanding
Triangle $ABC$ has $\angle B=60^\circ$ and $\angle C=75^\circ$. Let $D$ and $E$ be the midpoints of $AB$ and $AC$. Find $\angle ADE$ and $\angle AED$.

::hint
**Key idea.** $DE\parallel BC$, so corresponding angles are equal.

**How to start**
1. Show that $DE\parallel BC$.
2. Use the pairs of corresponding angles.

::solution
Since $D$ and $E$ are the midpoints of $AB$ and $AC$, $DE$ is a midsegment of triangle $ABC$, so $DE\parallel BC$.

Since $DE\parallel BC$, the pairs of corresponding angles are equal:
$$\angle ADE=\angle B=60^\circ,\qquad\angle AED=\angle C=75^\circ.$$

Check: in triangle $ABC$ we have $\angle A=180^\circ-60^\circ-75^\circ=45^\circ$, and in triangle $ADE$ we have $45^\circ+60^\circ+75^\circ=180^\circ$.

So $\angle ADE=60^\circ$ and $\angle AED=75^\circ$.
:::

### Application

:::exercise Application
Suppose two points $A$ and $B$ lie on opposite banks of a marsh. Choose a point $C$ on dry land, let $M$ and $N$ be the midpoints of $CA$ and $CB$, and measure $MN=23$ m. Find the distance $AB$.

::hint
**Key idea.** $MN$ is a midsegment of triangle $CAB$.

**How to start**
1. Recognise that $MN$ is the midsegment corresponding to $AB$.
2. Double $MN$.

::solution
Consider triangle $CAB$. Since $M$ and $N$ are the midpoints of $CA$ and $CB$, $MN$ is a midsegment of triangle $CAB$.

Hence $MN=\dfrac12AB$, so
$$AB=2MN=2\cdot23=46\ \text{(m)}.$$

So the distance $AB$ is $46$ m.
:::

:::exercise Application
Suppose a triangular roof frame $ABC$ has base $BC=7.2$ m and a side $AB=5$ m. A crossbar $DE$ joins the midpoint $D$ of $AB$ to the midpoint $E$ of $AC$. Find the length of the crossbar $DE$ and of the segment $AD$. Is $DE$ horizontal (parallel to the base)?

::hint
**Key idea.** $DE$ is a midsegment of triangle $ABC$.

**How to start**
1. Find $DE=\dfrac12BC$.
2. Find $AD=\dfrac12AB$ and state the position of $DE$.

::solution
$DE$ is a midsegment, so $DE=\dfrac12BC=\dfrac12\cdot7.2=3.6$ (m) and $DE\parallel BC$; that is, $DE$ is horizontal when the base $BC$ is horizontal. Since $D$ is the midpoint of $AB$, $AD=\dfrac12\cdot5=2.5$ (m).

So $DE=3.6$ m, $AD=2.5$ m and $DE$ is parallel to the base.

**Answer.** $DE=3.6$ m; $AD=2.5$ m; $DE\parallel BC$.
:::

:::exercise Application
Triangle $ABC$ has $AB=6$ cm, $AC=10$ cm and area $48$ cm². The bisector $AD$ meets $BC$ at $D$. Find the areas of triangles $ABD$ and $ACD$.

::hint
**Key idea.** $\dfrac{S_{ABD}}{S_{ACD}}=\dfrac{DB}{DC}=\dfrac{AB}{AC}$.

**How to start**
1. Find the ratio $\dfrac{S_{ABD}}{S_{ACD}}$.
2. Share $48$ cm² in that ratio.

::solution
Triangles $ABD$ and $ACD$ share the same height from $A$ to $BC$, so the ratio of their areas equals the ratio of their bases: $\dfrac{S_{ABD}}{S_{ACD}}=\dfrac{DB}{DC}$.

Since $AD$ is the bisector, $\dfrac{DB}{DC}=\dfrac{AB}{AC}$. Therefore
$$\frac{S_{ABD}}{S_{ACD}}=\frac{AB}{AC}=\frac{6}{10}=\frac35.$$

Also $D$ lies between $B$ and $C$, so $S_{ABD}+S_{ACD}=S_{ABC}=48$ (cm²). By the property of equal ratios, $\dfrac{S_{ABD}}{3}=\dfrac{S_{ACD}}{5}=\dfrac{48}{8}=6$. Hence
$$S_{ABD}=\frac38\cdot48=18\ (\text{cm}^2),\qquad S_{ACD}=48-18=30\ (\text{cm}^2).$$

Check: $\dfrac{18}{30}=\dfrac35$ (correct).

So $S_{ABD}=18$ cm² and $S_{ACD}=30$ cm².
:::

### Challenge

:::exercise Challenge
In triangle $ABC$, $D\in AB$ and $E\in AC$ with $DE\parallel BC$. Through $D$ draw the line parallel to $AC$, meeting $BC$ at $F$. Prove that
$$\frac{AE}{AC}+\frac{BF}{BC}=1.$$

::hint
**Key idea.** The intercept theorem for $DE\parallel BC$ in triangle $ABC$ and for $DF\parallel AC$ in triangle $BAC$.

**How to start**
1. Write $\dfrac{AE}{AC}$ in terms of $AD$ and $AB$.
2. Write $\dfrac{BF}{BC}$ in terms of $BD$ and $BA$.
3. Add the two ratios, remembering that $AD+DB=AB$.

::solution
Since $DE\parallel BC$, the intercept theorem in triangle $ABC$ gives $\dfrac{AE}{AC}=\dfrac{AD}{AB}$.

In triangle $BAC$, $D\in BA$, $F\in BC$ and $DF\parallel AC$, so the intercept theorem gives $\dfrac{BF}{BC}=\dfrac{BD}{BA}$.

Adding the two equalities, we get
$$\frac{AE}{AC}+\frac{BF}{BC}=\frac{AD}{AB}+\frac{BD}{AB}=\frac{AD+BD}{AB}=\frac{AB}{AB}=1.$$

So $\dfrac{AE}{AC}+\dfrac{BF}{BC}=1$.

**Answer.** The equality is proved.
:::

:::exercise Challenge
Triangle $ABC$ has $AB=6$, $AC=9$ and $BC=10$. The bisector of angle $A$ meets $BC$ at $D$. Through the midpoint $E$ of $AB$, draw a line parallel to $BC$. It meets $AD$ at $G$ and $AC$ at $F$. Find $EG$ and $GF$.

::hint
Find the lengths on either side of $D$ first. Then look for a pair of segments joining midpoints.

::solution
The angle bisector theorem gives $BD/DC=6/9=2/3$. Since $BD+DC=10$, we get $BD=4$ and $DC=6$. The parallel through $E$ bisects both $AD$ and $AC$, so $EG=BD/2=2$ and $GF=DC/2=3$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Thales' theorem in a triangle](lesson:thales-theorem-triangle)
- [The midline of a triangle](lesson:triangle-midline)
- [The angle bisector theorem](lesson:angle-bisector-theorem)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g8-thales) a go. If anything still feels shaky, a practice level below will help it settle.
