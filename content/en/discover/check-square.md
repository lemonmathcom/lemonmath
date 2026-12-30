---
title: Is a square always positive?
slug: is-a-square-always-positive
description: Find a counterexample to x² > 0. Then use the equality case to find the minimum of a shifted square.
grade: 9
lesson: inequalities-and-properties
order: 2
minutes: 10
check: square
---

An squares a few negative numbers and a few positive numbers. Every result is positive. An writes that $x^2>0$ for every real $x$. Can you find a number that forces a change to the inequality sign?

## Find the missing case

Choose a value that tests An’s claim. Then move $x$ along the number line to make $(x-4)^2+7$ as small as possible. How are the two tasks connected?

[[check-lab]]

For $x>0$, the product $x\cdot x$ is positive. For $x<0$, two negative factors also give a positive product. But $0^2=0$. The single value $0$ disproves the word **every** in An’s claim. An example that disproves a general statement is a **counterexample**.

:::theorem When does equality hold?
For every real $u$, we have $u^2\ge0$. Equality holds if and only if $u=0$.
:::

## From a counterexample to a minimum

On the number line, $|x-4|$ measures the distance from $x$ to $4$. Both $3$ and $5$ are one unit away from $4$. At either point, the expression is $1^2+7=8$.

Let $u=x-4$. Since $u^2\ge0$, we have $(x-4)^2+7\ge7$. The expression reaches $7$ when $x-4=0$, or $x=4$. Its minimum is therefore $7$.

Both steps matter. First show that the expression cannot go below your proposed value. Then find an allowed input that actually reaches it.

## What if the nearest point is out of reach?

:::exercise
Find the minimum of $2(x+3)^2-5$ over all real $x$. Where does it occur?

::hint
The factor $2$ is positive. How small can twice a square be?

::solution
We have $2(x+3)^2\ge0$, so $2(x+3)^2-5\ge-5$. Equality holds when $x+3=0$, or $x=-3$. The minimum is $-5$.
:::

:::exercise
Return to $(x-4)^2+7$. If you can only choose $x\le2$, is the minimum still $7$?

::hint
Of all the points at or to the left of $2$, which is closest to $4$?

::solution
Since $x\le2$, we have $4-x\ge2$. Thus $(x-4)^2=(4-x)^2\ge4$. The expression is at least $4+7=11$. It reaches $11$ at $x=2$, so this is the minimum.
:::

**One last check.** Does the allowed set include the point that makes the square zero?
