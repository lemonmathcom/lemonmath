---
title: Finding √2 without a calculator
slug: finding-root-2
description: A sheet of A4 paper hides √2 in its size. Find √2 by narrowing it down, then with the averaging method often called the Babylonian method.
grade: 9
lesson: square-roots-radicals
order: 1
minutes: 15
---

A sheet of A4 paper is $297$ mm long and $210$ mm wide. Divide the length by the width and you get about $1.414$. That number is $\sqrt2$, and today you will find it yourself with just paper and pencil.

## The big question

:::guess
Without a calculator, between which two numbers with one decimal place do you think $\sqrt2$ lies?
::reveal
Between $1.4$ and $1.5$, because $1.4^2=1.96$ is less than $2$ while $1.5^2=2.25$ is more than $2$.
:::

## Way 1: narrow it down

At each step, square a few numbers to see where $\sqrt2$ must be.

:::warmup
? What are $1.41^2$ and $1.42^2$?
= $1.41^2=1.9881$ and $1.42^2=2.0164$. So $1.41<\sqrt2<1.42$.
? What are $1.414^2$ and $1.415^2$?
= $1.414^2=1.999396$ and $1.415^2=2.002225$. So $1.414<\sqrt2<1.415$.
:::

Each squeeze gives you one more correct digit. This way is reliable but quite slow.

## Way 2: take the average

If $x$ is a little more than $\sqrt2$, then $\dfrac{2}{x}$ is a little less than $\sqrt2$, because the two always multiply to $2$. Their average is closer to $\sqrt2$ than either of them.

Start with $x=1.5$:
$$\frac{1}{2}\left(1.5+\frac{2}{1.5}\right)=\frac{17}{12}\approx1.41667.$$

Repeat with $x=\dfrac{17}{12}$:
$$\frac{1}{2}\left(\frac{17}{12}+\frac{24}{17}\right)=\frac{577}{408}\approx1.414216.$$

After just two steps you have $\sqrt2\approx1.41421$, correct to five decimal places.

## What you have found

:::theorem Averaging to find a square root
To approximate $\sqrt a$ for $a>0$, pick a number $x>0$ and replace $x$ with
$$\frac{1}{2}\left(x+\frac{a}{x}\right).$$
Repeat a few times and the result closes in on $\sqrt a$ very quickly.
:::

## Why does it work?

The numbers $x$ and $\dfrac{a}{x}$ multiply to $a$. If one is bigger than $\sqrt a$, the other is smaller, so $\sqrt a$ is always trapped between them. Taking the average jumps into the middle of that gap, which makes the gap shrink very fast.

And the A4 sheet? Fold it in half across its length and you get an A5 sheet with exactly the same shape. For that to happen, the ratio of length to width must be $\sqrt2$.

## Extra challenges

:::exercise
Use the averaging method, starting from $x=2$, to approximate $\sqrt3$ in two steps.

::hint
**Hint:** the first step is $\dfrac{1}{2}\left(2+\dfrac{3}{2}\right)$.

::solution
Step 1: $\dfrac{1}{2}\left(2+\dfrac{3}{2}\right)=\dfrac{7}{4}=1.75$.

Step 2: $\dfrac{1}{2}\left(\dfrac{7}{4}+\dfrac{12}{7}\right)=\dfrac{97}{56}\approx1.7321$.

Indeed $\sqrt3\approx1.7320508$, so after two steps you already have three correct decimal places.
:::

:::exercise
A sheet has length $a$ and width $b$. Folded in half across its length, the new sheet has length $b$ and width $\dfrac{a}{2}$. Find the ratio $\dfrac{a}{b}$ that keeps the shape the same.

::hint
**Hint:** the same shape means $\dfrac{a}{b}=\dfrac{b}{a/2}$.

::solution
From $\dfrac{a}{b}=\dfrac{2b}{a}$ we get $a^2=2b^2$, so $\dfrac{a^2}{b^2}=2$.

Since $a, b>0$, $\dfrac{a}{b}=\sqrt2$. For A4: $\dfrac{297}{210}\approx1.4143$.
:::

## Looking back

Write down the two ways to find $\sqrt2$ you met today, and note which one is faster. Next time you need to estimate a square root, you already have the tools.

**In class:** split the class into two teams, one narrowing down and one averaging, and see which team gets $\sqrt2$ to four decimal places first.

**Ten minutes at home:** measure an A4 and an A5 sheet together, divide length by width for each, and compare the two results.

Related lesson: [Square roots and square-root expressions](lesson:square-roots-radicals).
