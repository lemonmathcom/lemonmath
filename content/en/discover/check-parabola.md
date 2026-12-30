---
title: When does a parabola just touch the axis?
slug: parabola-and-real-roots
description: Move a parabola up and down. Connect the height of its vertex to the discriminant and the number of real roots.
grade: 10
lesson: sign-of-quadratic
order: 3
minutes: 12
check: parabola
---

Draw $y=(x-2)^2$ on a transparent sheet. Keep the axes fixed on your desk and slide the sheet vertically. Sometimes the curve crosses the horizontal axis twice. When do the two crossings merge?

## Move the vertex

The curve on screen has equation $y=(x-2)^2+k$. Increasing $k$ by one raises every point by one unit. Make a prediction, then try $k=-1$, $k=0$ and $k=1$ in turn.

[[check-lab]]

At $k=-1$, the vertex is below the axis. The two crossings have coordinates $x=1$ and $x=3$. At $k=0$, the vertex touches the axis at $(2, 0)$. At $k=1$, even the lowest point lies above the axis.

## Two ways to count the roots

**Use the square.** At an intersection with the horizontal axis, $y=0$. Hence

$$(x-2)^2=-k.$$

For $k<0$, the number $-k$ is positive. The roots $x=2-\sqrt{-k}$ and $x=2+\sqrt{-k}$ are equally far from $2$. At $k=0$, they coincide at $x=2$. For $k>0$, a square would have to equal a negative number.

**Use the discriminant.** Expanding the equation gives $x^2-4x+4+k=0$. The discriminant is

$$\Delta=(-4)^2-4(4+k)=-4k.$$

:::theorem One point of contact means a double root
In this family, $k<0$ gives $\Delta>0$ and two distinct real roots. At $k=0$, we have $\Delta=0$ and one double root. For $k>0$, we have $\Delta<0$ and no real roots.
:::

Our argument about the vertex used the fact that the parabola opens upwards. A downward-opening parabola has its highest point at the vertex. Picture what changes before tackling the second problem.

## Change the position and direction

:::exercise
For $y=(x-2)^2+k$, the two crossings of the horizontal axis are $4$ units apart. Find $k$ and both $x$-coordinates.

::hint
The axis of symmetry is $x=2$. How far is each crossing from that line?

::solution
The crossings are $4$ units apart, so each is $2$ units from the axis of symmetry. Their coordinates are $x=2-2=0$ and $x=2+2=4$. Substituting $x=0$ and $y=0$ gives $4+k=0$, so $k=-4$.
:::

:::exercise
Where is the vertex of $y=-(x+1)^2+3$? How many times does this parabola cross the horizontal axis?

::hint
Check the sign in front of the square, then solve $y=0$.

::solution
The vertex $(-1, 3)$ lies above the horizontal axis. The parabola opens downwards. Setting $y=0$ gives $(x+1)^2=3$. The two crossings are at $x=-1-\sqrt3$ and $x=-1+\sqrt3$.
:::

**One more prediction.** Would moving the curve two units to the left change the number of crossings? Think about the height of each point.
