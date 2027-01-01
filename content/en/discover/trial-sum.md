---
title: A long sum with just two terms left
slug: telescoping-fractions
description: Change the gap between factors, split each fraction and match opposite terms. Which two terms survive?
grade: 7
lesson: rational-number-operations
order: 8
minutes: 12
trial: sum
short: Telescoping sums
---

You can cross out two opposite numbers at a time. Can you add these four fractions without finding a common denominator for the whole sum?

$$
\frac{2}{1\cdot3}+\frac{2}{3\cdot5}+\frac{2}{5\cdot7}+\frac{2}{7\cdot9}
$$

## Find a match for each term

Each row is an equation. Add the rows together. Which term in the next row pairs with $-\frac13$ in the first row? Change the step size from $2$ to $3$ and increase the number of rows.

[[trial-lab]]

With step size $2$ we get $\frac11-\frac13=\frac{3-1}{1\cdot3}=\frac2{1\cdot3}$. The next row begins with $+\frac13$. When you add the rows, $-\frac13$ and $+\frac13$ add to zero.

Repeat with $\frac15$ and $\frac17$. The two terms at the ends give $1-\frac19=\frac89$. This is called a **telescoping sum**.

:::theorem Split one fraction into a difference
For positive integers $a$ and $d$,
$$
\frac1a-\frac1{a+d}=\frac{d}{a(a+d)}.
$$
:::

Putting the fractions over a common denominator gives the numerator $(a+d)-a=d$. For every middle term to cancel, the fraction subtracted in one row must be added at the start of the next. What would happen if a row went missing?

## Change one detail

:::exercise
Find $\frac3{2\cdot5}+\frac3{5\cdot8}+\frac3{8\cdot11}$.

::hint
The step size is $3$. The first row starts with $\frac12$.

::solution
The three differences are $\frac12-\frac15$, $\frac15-\frac18$ and $\frac18-\frac1{11}$. Adding gives $\frac12-\frac1{11}=\frac9{22}$.
:::

:::exercise
Return to the four fractions at the start. What is the new sum if all four numerators change from $2$ to $1$?

::hint
Compare each new term with the corresponding original term.

::solution
Each term is halved, so the new sum is $\frac12\cdot\frac89=\frac49$. Indeed, $\frac1{a(a+2)}=\frac12\left(\frac1a-\frac1{a+2}\right)$. The factor $\frac12$ multiplies the entire remaining difference.
:::

**With a partner.** Cover a middle row. Ask your partner to identify the two fractions that have lost their matches.
