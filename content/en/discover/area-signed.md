---
title: How can a zero integral hide a positive area?
slug: zero-integral-positive-area
description: Slide a line across the horizontal axis to see why the integral can vanish even when two triangles are in plain sight.
grade: 12
lesson: integral-applications
order: 2
minutes: 15
area: signed
---

A friend calculates $\int_0^6(x-3)\,dx=0$. Yet the graph clearly shows two triangles. If you shaded both in ink, how many square units would you cover?

## Slide the intercept

Consider $y=x-t$ on $[0,6]$ with $0\le t\le6$. Move the horizontal intercept from $t=2$ to $t=4$. Why does the integral change sign while the total area is the same at both positions?

[[area-lab]]

## Two calculations from one picture

On $[0,t]$, we have $x-t\le0$. The left triangle has two perpendicular sides of length $t$, so its area is $L=\frac{t^2}{2}$.

On $[t,6]$, we have $x-t\ge0$. The right triangle has area $R=\frac{(6-t)^2}{2}$. At either end of the slider, one region has zero area.

The integral counts the region below the axis negatively. This gives

$$I=R-L=18-6t.$$

Ink covers both regions. The total shaded area is

$$S=R+L=(t-3)^2+9.$$

At $t=3$, each triangle has area $\frac92$. The integral is zero and the shaded area is $9$. This is also the smallest possible area because $(t-3)^2\ge0$.

:::theorem When the graph changes sign
For a continuous function $f$ on $[a,b]$ with $a<b$, the area between the graph and the horizontal axis is $S=\int_a^b |f(x)|\,dx$. Split the interval where the function changes sign and work out each part.
:::

## Try a different line

:::exercise
For $f(x)=2x-4$ on $[0,5]$, find the integral and the area between the graph and the horizontal axis.

::hint
Where does the graph cross the horizontal axis? Find $f(0)$ and $f(5)$ to get the two heights.

::solution
We have $2x-4=0$ at $x=2$. Since $f(0)=-4$, the triangle below the axis has area $\frac12\cdot2\cdot4=4$. Since $f(5)=6$, the triangle above the axis has area $\frac12\cdot3\cdot6=9$.

The integral is $9-4=5$. The two regions together cover $9+4=13$ square units.
:::

:::exercise
Return to $y=x-t$ on $[0,6]$. Which values of $t$ give a total area of $13$? What are the corresponding integrals?

::hint
Use the completed square in the expression for $S$ to find both values.

::solution
From $(t-3)^2+9=13$ we get $(t-3)^2=4$. Thus $t=1$ or $t=5$. Both lie in $[0,6]$. Substitution into $I=18-6t$ gives $12$ and $-12$ respectively.
:::

**Check your reasoning.** What happens at $t=3$ if you put the absolute value outside the integral? Compare the result with the amount of ink you need.
