---
title: How can you split a triangular plot fairly?
slug: splitting-a-triangle
description: You can only measure the base. Find the spot where a single straight fence will give each gardener the same area.
grade: 7
lesson: medians-angle-bisectors
order: 2
minutes: 10
area: median
---

Two gardening groups share a triangular plot $ABC$. A straight fence runs from $A$ to a stake $M$ on the $10$ m side $BC$. You have a tape measure, but you can only walk along $BC$. Where should the stake go to give each group the same area?

## Move the stake

In the diagram, $A$ is $6$ m from the line through $B$ and $C$. Start with the stake $3$ m from $B$, then move it $1$ m towards $C$. How much area does the left plot gain with each step?

[[area-lab]]

## One height for both triangles

The bases of triangles $ABM$ and $AMC$ lie on the same line. There is only one perpendicular from $A$ to that line. Both triangles therefore have the same height $h$.

$$S_{ABM}=\frac{BM\cdot h}{2},\qquad S_{AMC}=\frac{MC\cdot h}{2}.$$

With $h=6$ m, each extra metre of base adds $3$ m². When $BM=MC=5$ m, each group gets $15$ m².

:::theorem Measuring the base is enough
A median joins a vertex to the midpoint of the opposite side. It splits the triangle into two triangles of equal area.
:::

Even if you have no way to measure $h$, you can still mark the midpoint of $BC$. The plots can have different shapes and cover equal areas.

## Unequal shares

:::exercise
On the original plot, the group on the $B$ side needs twice the area of the group on the $C$ side. How far from $B$ should the stake go?

::hint
If $BM$ is twice $MC$, what is the ratio of the two areas?

::solution
The heights are equal, so the ratio of the areas is $BM:MC$. Divide $10$ m into three equal lengths and take two of them from $B$. This gives $BM=\frac{20}{3}$ m. The group near $B$ gets $20$ m² and the other gets $10$ m².
:::

:::exercise
Another triangular plot has area $54$ m² and base $BC=12$ m. If $BM=4$ m, how much land does each group get?

::hint
Use the ratio $BM:BC$ without finding the height.

::solution
Triangles $ABM$ and $ABC$ have the same height for the chosen bases. Since $BM:BC=4:12=1:3$, we have $S_{ABM}=54\div3=18$ m². The rest covers $54-18=36$ m².
:::

**Try a different shape.** On paper, move $A$ to one side while keeping the base fixed. Explain why a stake at the midpoint still gives equal shares.
