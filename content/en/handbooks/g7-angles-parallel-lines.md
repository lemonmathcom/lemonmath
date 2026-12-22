---
title: "Angles and parallel lines"
slug: angles-and-parallel-lines-grade-7
grade: 7
chapter: g7-angles-parallel-lines
description: "Explore angles and parallel lines with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

A carpenter measures two interior angles on the same side of a line crossing opposite edges of a tabletop. They measure $110^\circ$ and $70^\circ$. Are the edges parallel?

The answer rests on a test for parallel lines that you will meet in this guide. From special pairs of angles to Euclid's axiom and how to prove a theorem, each section helps you reason more carefully.

## Key ideas

:::definition Adjacent, supplementary and adjacent supplementary angles
- Two angles are **adjacent** if they have the same vertex, share one arm, and their other two arms lie on opposite sides of the line through the shared arm.
- Two angles are **supplementary** if their sizes add up to $180^\circ$.
- Two angles are **adjacent supplementary angles** if they are both adjacent and supplementary. Then their two unshared arms are opposite rays.
:::

:::definition Vertically opposite angles
Two angles are **vertically opposite** if each arm of one angle is the opposite ray of an arm of the other.
:::

:::theorem Vertically opposite angles
Vertically opposite angles are equal.
:::

:::definition Bisector of an angle
The ray $Oz$ is the **bisector** of $\angle xOy$ if $Oz$ lies between the rays $Ox$ and $Oy$ and $\angle xOz=\angle zOy$. Then
$$\angle xOz=\angle zOy=\frac12\angle xOy.$$
:::

:::theorem Test for parallel lines
If a line $c$ crosses two lines $a$, $b$ and one pair of alternate angles is equal (or one pair of corresponding angles is equal) then $a\parallel b$.
:::

:::theorem Euclid's axiom
Through a point not on a line, there is exactly one line parallel to that line.
:::

:::theorem Properties of parallel lines
If a line crosses two parallel lines then:
- alternate angles are equal;
- corresponding angles are equal.
:::

:::definition Theorem, hypothesis, conclusion
A **theorem** is a true statement that is deduced from facts already known to be true. Many theorems have the form "**if** $A$ **then** $B$": the part $A$ is the **hypothesis** (written GT in Vietnam, "given" in English) and the part $B$ is the **conclusion** (written KL in Vietnam, "to prove" in English).
:::

## Worked examples

### Example 1. Finding two angles from their sum and difference

Use this when two angles are linked by both their sum and their difference.

:::example
Two adjacent supplementary angles differ by $40^\circ$. Find each angle.

**Key idea.** Adjacent supplementary angles add up to $180^\circ$; the larger angle is the smaller one plus $40^\circ$.

**How to start**
1. Let the smaller angle be $y$ (degrees) and the larger $y+40$.
2. Form the equation $y+(y+40)=180$.

**Solution**

Let the smaller angle be $y$ degrees, $0<y<90$. The larger angle is $y+40$. Since the angles are adjacent supplementary,
$$y+(y+40)=180\Leftrightarrow 2y=140\Leftrightarrow y=70.$$

So the larger angle is $70+40=110$ (degrees). These satisfy the condition and add up to $180$.

So the angles are $70^\circ$ and $110^\circ$.
:::

### Example 2. Three lines and a parallelism test

When you need to show two lines are parallel, look for a pair of equal alternate or corresponding angles.

:::example
$a\parallel c$ and $b\parallel c$, where $a$, $b$, $c$ are different lines. Explain why $a\parallel b$.

**Key idea.** Euclid's axiom; two different lines either cross or are parallel.

**How to start**
1. Suppose $a$ and $b$ meet at $M$.
2. Find what contradicts the axiom.

**Solution**

Suppose $a$ and $b$ meet at a point $M$. Since $M\in a$ and $a\parallel c$, $M$ is not on $c$. Then through $M$ there are two different lines $a$, $b$ both parallel to $c$, contradicting Euclid's axiom.

So $a$ and $b$ do not meet, that is $a\parallel b$.

**Answer.** $a\parallel b$.
:::

### Example 3. Proving that vertically opposite angles are equal

Proving a theorem means moving from what is given to what you want, with a reason for every step.

:::example
The lines $AB$ and $CD$ meet at $O$. Prove that $\angle AOD=\angle BOC$.

**Key idea.** Two angles that are adjacent supplementary to the same third angle are equal; or copy the proof for vertically opposite angles.

**How to start**
1. Write the given facts and the aim.
2. Write two adjacent-supplementary equations sharing the term $\angle AOC$.

**Solution**

Given: the lines $AB$ and $CD$ meet at $O$.

To prove: $\angle AOD=\angle BOC$.

Proof. Since $OC$, $OD$ are opposite rays, $\angle AOD$ and $\angle AOC$ are adjacent supplementary, so
$$\angle AOD+\angle AOC=180^\circ\ \text{(adjacent supplementary)}.$$

Since $OA$, $OB$ are opposite rays, $\angle BOC$ and $\angle AOC$ are adjacent supplementary, so
$$\angle BOC+\angle AOC=180^\circ\ \text{(adjacent supplementary)}.$$

Hence $\angle AOD+\angle AOC=\angle BOC+\angle AOC$. Subtracting $\angle AOC$ from both sides, we get $\angle AOD=\angle BOC$.

So $\angle AOD=\angle BOC$ (as required).
:::

### Example 4. Finding the missing angle on a straight line

Angles on a straight line always add up to a straight angle, so knowing one gives you the other straight away.

:::example
$\angle xOy$ and $\angle yOz$ are adjacent supplementary angles and $\angle xOy=65^\circ$. Find $\angle yOz$.

**Solution**

Since $\angle xOy$ and $\angle yOz$ are adjacent supplementary, $\angle xOy+\angle yOz=180^\circ$. Hence
$$\angle yOz=180^\circ-65^\circ=115^\circ.$$

So $\angle yOz=115^\circ$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Mixing up vertically opposite and adjacent supplementary angles.**

**Common slip.** "$\angle AOC+\angle BOD=180^\circ$ because they are vertically opposite".

**Why?** Vertically opposite angles are equal; the sum $180^\circ$ belongs to adjacent supplementary angles.

**Try this instead.** $\angle AOC=\angle BOD$ and $\angle AOC+\angle AOD=180^\circ$.
:::

:::warning
**Measuring a few figures and calling it a proof.**

**Common slip.** "I measured five figures and $\angle xOy=\angle x'Oy'$ every time, so we are done".

**Why?** Measuring only checks particular figures and may fail for others.

**Try this instead.** Argue from reasons.
:::

:::warning
**Thinking supplementary angles are always adjacent.**

**Common slip.** "$100^\circ$ and $80^\circ$ are supplementary, so they are adjacent supplementary".

**Why?** Adjacent supplementary angles need a common vertex and a common arm.

**Try this instead.** "supplementary" is only about the sum.
:::

:::warning
**Using what you want to prove as a reason.**

**Common slip.** Proving that vertically opposite angles are equal and writing "because vertically opposite angles are equal".

**Why?** The argument goes in a circle.

**Try this instead.** Use the property of adjacent supplementary angles, which is already known.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Mark the two lines and the line that cuts across them. Before using an angle rule, check whether you know the lines are parallel or still need to prove it.

### Recall

:::exercise Recall
Write the given facts and the aim for the theorem: "If a line crosses two parallel lines then corresponding angles are equal." Use the symbols $a$, $b$, $c$ and the crossing points $A$, $B$.

::hint
**Key idea.** The hypothesis comes after "if" and the conclusion after "then".

**How to start**
1. Name the two parallel lines and the line crossing them.
2. Name two corresponding angles for the conclusion.

::solution
In a theorem of the form "if ... then ...", the part after "if" is the given fact (Given) and the part after "then" is the aim (To prove).

Given: $a\parallel b$; the line $c$ crosses $a$ at $A$ and $b$ at $B$.

To prove: corresponding angles are equal, for example $\angle A_1=\angle B_5$.

So Given: $a\parallel b$, $c$ crosses $a$, $b$ at $A$, $B$; To prove: $\angle A_1=\angle B_5$ (and the other corresponding pairs).
:::

:::exercise Recall
The lines $xx'$ and $yy'$ meet at $O$. Name:

a) The pairs of vertically opposite angles.

b) The angles that are adjacent supplementary to $\angle xOy$.

::hint
**Key idea.** Vertically opposite angles have arms that are opposite rays; adjacent supplementary angles share one arm and their other arms are opposite rays.

**How to start**
1. Find the pairs of opposite rays: $Ox$ with $Ox'$, $Oy$ with $Oy'$.
2. For $\angle xOy$, find the angles sharing the arm $Ox$ or the arm $Oy$ with it.

::solution
Since $x$, $O$, $x'$ are collinear and $y$, $O$, $y'$ are collinear, $Ox$, $Ox'$ are opposite rays and $Oy$, $Oy'$ are opposite rays.

a) The two pairs of vertically opposite angles are $\angle xOy$ and $\angle x'Oy'$; $\angle yOx'$ and $\angle y'Ox$.

b) $\angle xOy$ and $\angle yOx'$ share the arm $Oy$ and their other arms $Ox$, $Ox'$ are opposite, so they are adjacent supplementary. $\angle xOy$ and $\angle xOy'$ share the arm $Ox$ and their other arms $Oy$, $Oy'$ are opposite, so they are adjacent supplementary.

So a) $\angle xOy$ and $\angle x'Oy'$; $\angle yOx'$ and $\angle y'Ox$; b) $\angle yOx'$ and $\angle xOy'$.

**Answer.** a) $\angle xOy$ and $\angle x'Oy'$; $\angle yOx'$ and $\angle y'Ox$. b) $\angle yOx'$; $\angle xOy'$.
:::

### Understanding

:::exercise Understanding
The line $c$ crosses $a$, $b$ at $A$, $B$ and $\angle A_2=\angle B_6=118^\circ$. Show that $a\parallel b$.

::hint
**Key idea.** The test for parallel lines using a pair of corresponding angles.

**How to start**
1. Decide what kind of pair $\angle A_2$ and $\angle B_6$ make.
2. State the test and conclude.

::solution
The angles $\angle A_2$ and $\angle B_6$ are corresponding angles formed when the line $c$ crosses the lines $a$ and $b$.

By the hypothesis, $\angle A_2=\angle B_6=118^\circ$, so the line $c$ crossing $a$ and $b$ makes one pair of equal corresponding angles.

By the test for parallel lines (if a line crossing two lines makes a pair of equal corresponding angles, the two lines are parallel), we get $a\parallel b$.

So $a\parallel b$.

**Answer.** $a\parallel b$.
:::

:::exercise Understanding
Give a counterexample to show that each statement is false:

a) If $ab>0$ then $a>0$ and $b>0$.

b) The sum of two irrational numbers is an irrational number.

::hint
**Key idea.** a counterexample is a case that satisfies the hypothesis but not the conclusion.

**How to start**
1. a) Try two negative numbers.
2. b) Try two opposite irrational numbers, such as $\sqrt2$ and $-\sqrt2$.

::solution
a) Take $a=-1$, $b=-2$: $ab=2>0$ but $a<0$ and $b<0$. This is a counterexample.

b) Take the irrational numbers $\sqrt2$ and $-\sqrt2$: their sum $\sqrt2+(-\sqrt2)=0$ is rational. This is a counterexample.

So both statements are false.

**Answer.** a) $a=-1$, $b=-2$; b) $\sqrt2$ and $-\sqrt2$.
:::

:::exercise Understanding
A point $M$ is not on the line $d$. Hà draws two different lines through $M$, both parallel to $d$. What can you say about Hà's drawing?

::hint
**Key idea.** Euclid's axiom says how many lines through a point outside a line are parallel to it.

**How to start**
1. Is $M$ outside $d$?
2. Compare with the axiom.

::solution
The point $M$ is not on $d$. By Euclid's axiom, through $M$ there is only one line parallel to $d$. So it is impossible to have two different lines through $M$ both parallel to $d$.

So Hà's drawing is wrong: the two lines she drew must be the same line.

**Answer.** Two different lines cannot be drawn.
:::

### Application

:::exercise Application
Suppose a ladder leans against a wall. Its foot rests on level ground, and the ladder makes an angle of $75^\circ$ with the ground on the side of the wall. Find the angle the ladder makes with the ground on the other side of its foot.

::hint
**Key idea.** The ground is a straight line, so the angles on the two sides of the ladder are adjacent supplementary.

**How to start**
1. Identify the two adjacent supplementary angles that share the ladder as an arm.
2. Subtract $75^\circ$ from $180^\circ$.

::solution
The ground is a straight line through the foot of the ladder, so the two angles the ladder makes with the ground on either side of its foot are adjacent supplementary. The required angle is $180^\circ-75^\circ=105^\circ$.

So the angle on the other side is $105^\circ$.
:::

:::exercise Application
Suppose a carpenter measures a tabletop: two opposite edges $a$, $b$ are crossed by the edge $c$, and the two co-interior angles measure $110^\circ$ and $70^\circ$. Are the edges $a$, $b$ parallel? Explain.

::hint
**Key idea.** Adjacent supplementary angles add up to $180^\circ$; the test uses a pair of alternate angles.

**How to start**
1. Add the two measured angles.
2. Find the angle adjacent supplementary to one of them and compare with the alternate angle.

::solution
Call the $110^\circ$ angle $\angle A_4$ and the $70^\circ$ angle $\angle B_5$ (two co-interior angles). Since $\angle A_4$ and $\angle A_3$ are adjacent supplementary, $\angle A_3=180^\circ-110^\circ=70^\circ$.

Then $\angle A_3=70^\circ=\angle B_5$, and these are alternate angles. By the test for parallel lines, $a\parallel b$.

So the two edges are parallel.

**Answer.** Yes, the edges are parallel.
:::

:::exercise Application
$a\parallel b$, $c$ crosses $a$, $b$ at $A$, $B$ and $\angle A_1=80^\circ$. Find $\angle B_6$ and the size of each half when $\angle B_6$ is divided by its angle bisector.

::hint
**Key idea.** Corresponding angles are equal when $a\parallel b$; adjacent supplementary angles add up to $180^\circ$; a bisector halves an angle.

**How to start**
1. Find $\angle A_2$, then use corresponding angles to get $\angle B_6$.
2. Halve it.

::solution
Since $\angle A_1$ and $\angle A_2$ are adjacent supplementary, $\angle A_2=180^\circ-80^\circ=100^\circ$.

Since $a\parallel b$, the corresponding angles $\angle B_6$ and $\angle A_2$ are equal, so $\angle B_6=100^\circ$.

The bisector splits $\angle B_6$ into two angles, each $\dfrac{100^\circ}2=50^\circ$.

So $\angle B_6=100^\circ$ and each half is $50^\circ$.
:::

### Challenge

:::exercise Challenge
The lines $AB$ and $CD$ meet at $O$. The ray $OM$ bisects $\angle AOC$ and the ray $OM'$ is the opposite ray of $OM$. Prove that $OM'$ bisects $\angle BOD$.

::hint
**Key idea.** Vertically opposite angles are equal; a bisector lies between the arms and splits the angle into two equal angles.

**How to start**
1. Find the angle vertically opposite $\angle AOM$ and the angle vertically opposite $\angle MOC$.
2. Use $\angle AOM=\angle MOC$ to show the two angles at $OM'$ are equal.

::solution
Since $OM$ bisects $\angle AOC$, $\angle AOM=\angle MOC$.

Since $OA$, $OB$ are opposite and $OM$, $OM'$ are opposite, $\angle AOM$ and $\angle BOM'$ are vertically opposite, so $\angle BOM'=\angle AOM$. Since $OC$, $OD$ are opposite and $OM$, $OM'$ are opposite, $\angle MOC$ and $\angle M'OD$ are vertically opposite, so $\angle M'OD=\angle MOC$.

Hence $\angle BOM'=\angle M'OD$. The ray $OM$ lies inside $\angle AOC$, so its opposite ray $OM'$ lies inside the vertically opposite angle $\angle BOD$.

So $OM'$ bisects $\angle BOD$.
:::

:::exercise Challenge
A transversal cuts two parallel lines. Two co-interior angles are in the ratio $2:7$. Find both angles. What acute angle does the transversal make with each parallel line?

::hint
Co-interior angles between parallel lines add up to $180^\circ$. How many equal parts does the ratio give you?

::solution
The two angles share $180^\circ$ in $2+7=9$ equal parts. Each part is $20^\circ$, so the angles are $40^\circ$ and $140^\circ$. The acute angle between the transversal and either parallel line is $40^\circ$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Angles in special positions. The bisector of an angle](lesson:angle-pairs-bisectors)
- [Parallel lines and how to identify them. Euclid's axiom. Properties of parallel lines](lesson:identifying-parallel-lines)
- [Theorems and proofs](lesson:theorems-and-proofs)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g7-angles-parallel-lines) a go. If anything still feels shaky, a practice level below will help it settle.
