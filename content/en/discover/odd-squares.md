---
title: The secret of the odd numbers
slug: the-secret-of-the-odd-numbers
description: Add up odd numbers starting from 1 and you always land on a square number. Find the pattern with a few dots, then see why it always works.
grade: 6
lesson: powers-natural-exponents
order: 1
minutes: 15
---

Some sums look long and dull, yet hide a surprisingly tidy pattern. This discovery starts with the odd numbers you already know: $1, 3, 5, 7, \ldots$ All you need is a pencil, some squared paper and a little curiosity.

## The big question

:::guess
Add the first $50$ odd numbers: $1+3+5+\ldots+99$. Without working it out, what do you think the answer is, roughly?
::reveal
It is $2500$, a strikingly round number. The steps below let you find it yourself without adding all $50$ numbers one by one.
:::

## Try some small sums first

Before going all the way to $99$, start with a few very short sums. Work out each line before you reveal the answer.

:::warmup
? $1+3=\ ?$
= $4$, which is $2\times2$.
? $1+3+5=\ ?$
= $9$, which is $3\times3$.
? $1+3+5+7=\ ?$
= $16$, which is $4\times4$.
:::

The answers $1, 4, 9, 16$ are all square numbers. Better still, the number being squared is exactly **how many terms** are in the sum.

![Four growing squares of dots: 1 dot, 2 by 2, 3 by 3 and 4 by 4. Each time the square grows, the new dots form an L shape of 3, then 5, then 7 dots.](/assets/img/discover/odd-squares.svg)

Look at the picture. Each time the square gains a row and a column, the new dots make an L shape. Count the dots in each L: $3$, then $5$, then $7$.

## What you have found

:::theorem Sum of consecutive odd numbers
The sum of the first $n$ odd numbers is $n^2$:
$$1+3+5+\ldots+(2n-1)=n^2.$$
:::

In the big question, $99=2\times50-1$, so the sum has $50$ terms. That gives $1+3+5+\ldots+99=50^2=2500$.

## Why does it always work?

**Way 1: with a picture.** To grow a $k$ by $k$ square into a $(k+1)$ by $(k+1)$ square, you add a row of $k$ dots, a column of $k$ dots and one corner dot. That is $k+k+1=2k+1$ dots, which is exactly the next odd number. So every time you add the next odd number, you still have a square.

**Way 2: pair them up.** Pair the first number with the last: $1+99=100$, $3+97=100$, $5+95=100$, and so on. The $50$ terms make $25$ pairs, each worth $100$, so the total is $25\times100=2500$.

Two very different routes arrive at the same answer. When that happens, you can trust your result a lot more.

## Extra challenges

:::exercise
Without adding the numbers one at a time, find the sum of the odd numbers from $21$ to $99$.

::hint
**Hint:** take the sum from $1$ to $99$ and remove the part from $1$ to $19$.

::solution
The odd numbers from $1$ to $99$ add up to $50^2=2500$.

There are $10$ odd numbers from $1$ to $19$, and they add up to $10^2=100$.

So the odd numbers from $21$ to $99$ add up to $2500-100=2400$.
:::

:::exercise
Use what you have just found to work out $2+4+6+\ldots+100$.

::hint
**Hint:** each even number is exactly $1$ more than the odd number just before it.

::solution
We have $2=1+1$, $4=3+1$, …, $100=99+1$. There are $50$ even numbers, so the total is the sum of the first $50$ odd numbers plus $50$:
$$2+4+\ldots+100=2500+50=2550.$$
:::

## Looking back

Before you close the page, write one sentence in your notebook: "Today I found out that…". If you can add one reason why it is true, the discovery is truly yours.

**In class:** show the big question, give everyone 30 seconds to guess, then let groups build squares with beads or squared paper.

**Ten minutes at home:** build squares with coins together and ask your child how many coins each new layer needs.

Related lesson: [Powers with natural-number exponents](lesson:powers-natural-exponents).
