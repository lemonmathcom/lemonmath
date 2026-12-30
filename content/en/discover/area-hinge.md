---
title: Why does a triangle regain its area at 150°?
slug: supplementary-angles-equal-areas
description: Keep two sides fixed and vary the angle between them. Find a pair of equal areas and the largest possible area.
grade: 10
lesson: triangle-relations
order: 2
minutes: 12
area: hinge
---

Two rods measuring $8$ cm and $6$ cm meet at a hinge $A$. Keep the $8$ cm rod $AB$ horizontal. As you open the hinge, the tip $C$ of the second rod traces a circular arc. Imagine stretching thread from $B$ to $C$. When does the triangle enclose the most fabric?

## What happens past a right angle?

Try $30^\circ$, $90^\circ$ and $150^\circ$ in turn. Watch how high $C$ sits above the line through $A$ and $B$ each time.

[[area-lab]]

## A height can fall outside the base

Drop a perpendicular from $C$ to the line through $A$ and $B$. Call its foot $H$. For acute $A$, the right triangle $AHC$ gives $CH=6\sin A$.

For obtuse $A$, the point $H$ lies beyond $A$ on the extended base. The angle $CAH$ is $180^\circ-A$. Supplementary angles have the same sine, so the height is still $6\sin A$. At $90^\circ$, $H$ coincides with $A$ and $CH=6$ cm.

:::theorem Two sides and the angle between them
With sides $b,c$ and included angle $A$, the area is $S=\frac12bc\sin A$.
:::

For this hinge, $S=\frac12\cdot8\cdot6\sin A=24\sin A$ cm². At both $30^\circ$ and $150^\circ$, the height is $3$ cm. Each triangle covers $12$ cm².

The height can be at most the length of $AC$. It reaches that length only when the rods are perpendicular. The maximum area is $24$ cm².

## Find the angle

:::exercise
Using the same rods, find every opening angle between $0^\circ$ and $180^\circ$ that gives an area of $12\sqrt3$ cm².

::hint
Divide the area by $24$. Look for an acute angle and an obtuse angle with the same sine.

::solution
From $24\sin A=12\sqrt3$ we get $\sin A=\frac{\sqrt3}{2}$. The horizontal line at that height meets the upper half of the unit circle at two points. The corresponding angles are $60^\circ$ and $120^\circ$.
:::

:::exercise
A friend wants to make a triangle of area $23$ cm² using rods of length $5$ cm and $9$ cm. Do you have to try different angles?

::hint
Can the height above the $9$ cm base ever exceed the length of the $5$ cm rod?

::solution
Since $\sin A\le 1$, we have $S\le\frac12\cdot5\cdot9=22.5$ cm². Even a right angle leaves us $0.5$ cm² short. No angle works.
:::

**Try it on a desk.** Place two pens with their tips touching. Keep one fixed. Find two positions of the other pen where its free end lies on the same line parallel to the fixed pen.
