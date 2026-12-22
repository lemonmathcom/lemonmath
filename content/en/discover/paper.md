---
title: Folding paper 42 times, and infinite sums
slug: folding-paper-42-times
description: Fold a sheet of paper in half 42 times and it would be thicker than the distance to the Moon. Go the other way, and adding infinitely many shrinking pieces can give a finite total.
grade: 11
lesson: geometric-progressions
order: 1
minutes: 15
---

A sheet of paper is only about $0.1$ mm thick. Fold it once and it is $0.2$ mm, hardly anything. Yet after a few dozen folds the number becomes almost unbelievable. The story of this sheet of paper takes you through geometric progressions and on to infinite sums.

## The big question

:::guess
Suppose that, in theory, you could fold a $0.1$ mm sheet of paper in half $42$ times. Which would its thickness be closest to: a tall building, the highest mountain in Vietnam, or the distance to the Moon?
::reveal
The distance to the Moon. The thickness is $0.1\times2^{42}$ mm, about $439\,805$ km, which is more than the average distance from the Earth to the Moon (about $384\,400$ km).
:::

## Try it

After $n$ folds, the thickness is $u_n=0.1\times2^n$ mm. This is a geometric progression with common ratio $r=2$.

:::warmup
? How thick is the paper after $10$ folds?
= $0.1\times2^{10}=102.4$ mm, about the width of a hand.
? And after $41$ folds?
= $0.1\times2^{41}$ mm, about $219\,902$ km, still short of the Moon.
? So what is the smallest number of folds that gets past the Moon?
= $42$, because the $42$nd fold doubles $219\,902$ km to about $439\,805$ km.
:::

In real life, the record for folding a sheet of paper in half is just $12$ times, set by Britney Gallivan in 2001 with a very long, thin roll of paper ([Guinness World Records](https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth)). With every fold, the paper bent around the edge grows very fast, so each fold is much harder than the last.

## Going the other way

Instead of folding, cut the paper in half, keep one half, and cut the rest in half again. The pieces you keep are $\dfrac12, \dfrac14, \dfrac18, \ldots$ of the sheet. However long you go on, you never get more than one whole sheet:
$$\frac12+\frac14+\frac18+\ldots=1.$$

## What you have found

:::theorem Sum of an infinite geometric series
If $|r|<1$, then
$$u_1+u_1r+u_1r^2+\ldots=\frac{u_1}{1-r}.$$
With $u_1=\dfrac12$ and $r=\dfrac12$, the sum is $1$.
:::

## Why is it true, and a surprise

The sum of the first $n$ terms is $S_n=\dfrac{u_1(1-r^n)}{1-r}$. When $|r|<1$, $r^n$ tends to $0$, so $S_n$ tends to $\dfrac{u_1}{1-r}$.

But do not jump to the conclusion that adding infinitely many shrinking positive numbers always gives a finite total. The sum $1+\dfrac12+\dfrac13+\dfrac14+\ldots$ grows forever. You can see this by grouping:
$$\frac13+\frac14>\frac12,\qquad \frac15+\frac16+\frac17+\frac18>\frac12,\ \ldots$$
Each group is more than $\dfrac12$, and there are infinitely many groups. Getting smaller is not enough. The terms must shrink fast enough.

## Extra challenges

:::exercise
Write $0.999\ldots$ (with the $9$ repeating forever) as an infinite geometric series and find its sum.

::hint
**Hint:** $0.999\ldots=\dfrac{9}{10}+\dfrac{9}{100}+\dfrac{9}{1000}+\ldots$

::solution
This is an infinite geometric series with $u_1=\dfrac{9}{10}$ and $r=\dfrac{1}{10}$.

The sum is $\dfrac{9/10}{1-1/10}=\dfrac{9/10}{9/10}=1$. So $0.999\ldots=1$.
:::

:::exercise
A ball is dropped from a height of $10$ m. Each time it hits the ground, it bounces back up to half the height it fell. Find the total distance it travels before it stops.

::hint
**Hint:** apart from the first drop of $10$ m, each bounce goes up and then comes down the same height.

::solution
The bounce heights are $5, \dfrac52, \dfrac54, \ldots$ m, which add up to $\dfrac{5}{1-1/2}=10$ m.

Each height is travelled twice (up and down), so the total is $10+2\times10=30$ m.
:::

## Looking back

Write one sentence about what surprised you most today: how fast a geometric progression with $r=2$ grows, or that an infinite sum can equal $1$.

**In class:** give each group a sheet of paper, fold it in half as many times as possible, record the number of folds and the measured thickness, and compare with the formula.

**Ten minutes at home:** cut a sheet of paper in half again and again with your child, lay the pieces side by side, and ask whether they could ever add up to more than the original sheet.

Related lesson: [Geometric progressions](lesson:geometric-progressions).
