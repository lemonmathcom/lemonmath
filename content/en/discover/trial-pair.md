---
title: How many ways can you split a unit fraction?
slug: splitting-a-unit-fraction
description: Choose a divisor to build two positive denominators. Use a product to find every way to write 1/n as a sum of two unit fractions.
grade: 8
lesson: add-subtract-algebraic-fractions
order: 9
minutes: 15
trial: pair
short: Unit fractions
---

Two equal slices of cake are each $\frac18$ of a cake. Together they make $\frac14$. Could the two slices have different sizes? Each must still be a **unit fraction**, a fraction with numerator $1$ and a positive integer denominator.

## Find two denominators

We want $\frac1x+\frac1y=\frac1n$. Take $x\le y$ so that each split counts once. Equal denominators are allowed.

Keep $n=4$. Move $d=x-4$ from $1$ to $4$ one step at a time. Why must you reject the pair at $d=3$? Predict the number of pairs before showing the list.

[[trial-lab]]

Setting $d=1$ gives $(5,20)$. Setting $d=2$ gives $(6,12)$. But $d=3$ gives $y=4+\frac{16}3=\frac{28}3$, which is not an integer. Finally $d=4$ gives $(8,8)$. There are three splits. For instance, $\frac16+\frac1{12}=\frac3{12}=\frac14$.

## How do we know the list is complete?

Multiply both sides by $nxy$ and rearrange to get $xy-nx-ny=0$. Add $n^2$ to both sides so the left side factors.

:::theorem Turn the sum into a product
For positive integers $n,x,y$ the original equation is equivalent to
$$
(x-n)(y-n)=n^2.
$$
:::

Since $\frac1x<\frac1n$ we have $x>n$. Similarly $y>n$. Both factors are positive. As $x\le y$, the factor $d=x-n$ is at most $y-n$, so $d^2\le n^2$. Thus $1\le d\le n$.

We only need the **divisors** $d$ of $n^2$ in this range. Each gives exactly one pair $x=n+d$ and $y=n+\frac{n^2}d$. Every step is reversible, so every pair we generate works.

## Change the counting rule

:::exercise
Find all ways to split $\frac13$ into two unit fractions with $x\le y$. How many remain if the slices must be different sizes?

::hint
Find the divisors of $9$ that are at most $3$.

::solution
The divisors are $1$ and $3$. We get $(x,y)=(4,12)$ or $(6,6)$. For different sizes only $\frac14+\frac1{12}=\frac13$ remains.
:::

:::exercise
Find all pairs for $n=6$. How many pairs are there if order matters?

::hint
Each pair of different denominators gives another pair when swapped. What happens to a pair of equal denominators?

::solution
The divisors of $36$ up to $6$ are $1,2,3,4,6$. They give $(7,42)$, $(8,24)$, $(9,18)$, $(10,15)$ and $(12,12)$. Four pairs give new pairs when swapped. Counting order gives $4\cdot2+1=9$ pairs.
:::

**With a partner.** One person chooses $n$. The other predicts the pair of equal denominators before using the sliders.
