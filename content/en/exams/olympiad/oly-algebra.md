---
title: "Algebra: identities, equations and sequences"
description: "Competition algebra: identities for quick calculation, tricks with sums and products, simultaneous equations, arithmetic sequences and telescoping sums."
minutes: 45
---

:::goals
- Use identities to work out calculations that look heavy, quickly.
- Find the value of an expression from the sum and product of two numbers without finding each number.
- Solve word problems with equations or simultaneous equations, and spot the trick of adding all the equations.
- Find terms and sums of arithmetic sequences, and simplify sums that cancel themselves out.
:::

Try working out $2027^2-2023^2$ without a calculator. If you square each number and subtract, it takes a few minutes and is easy to get wrong. With a familiar identity, it takes one line. Algebra questions on UKMT and AMC papers are nearly always like this: they do not ask for long manipulation, they reward the person who sees the structure. This lesson introduces the structures that come up most: identities, sums and products, symmetric equations, and sequences.

## Identities for quick calculation

:::theorem Three identities to know
For all numbers $a$, $b$:
$$(a+b)^2=a^2+2ab+b^2,\qquad (a-b)^2=a^2-2ab+b^2,\qquad a^2-b^2=(a-b)(a+b).$$
:::

The third identity is the strongest "weapon": a difference of two squares becomes a product, often of very round numbers.

:::example A difference of two squares
Work out $2027^2-2023^2$.

**Solution.** Use $a^2-b^2=(a-b)(a+b)$ with $a=2027$, $b=2023$.

We have $a-b=4$ and $a+b=4050$.

So $2027^2-2023^2=4\times4050=16200$.
:::

From $(a+b)^2=a^2+2ab+b^2$ we get $a^2+b^2=(a+b)^2-2ab$. So knowing only the **sum** and the **product** of two numbers is enough to find the sum of their squares, without knowing either number.

:::example Knowing the sum and the product
Two numbers $a$, $b$ have $a+b=7$ and $ab=10$. Find $a^2+b^2$.

**Solution.** We have $a^2+b^2=(a+b)^2-2ab$.

Substituting: $a^2+b^2=7^2-2\times10=49-20=29$.

Check: the numbers are $2$ and $5$, and $2^2+5^2=4+25=29$.
:::

This trick has a version that comes up very often: if you know $x+\dfrac1x$, then $x^2+\dfrac1{x^2}=\left(x+\dfrac1x\right)^2-2$, because $x$ times $\dfrac1x$ is $1$.

## Equations and simultaneous equations

In a word problem, call the unknown quantity a letter, write the conditions as equations, and solve. When the equations are "symmetric", one very effective trick is to **add them all up**.

:::example Sums in pairs
Three numbers add up in pairs to $12$, $15$ and $17$. Find the three numbers.

**Solution.** Call the numbers $x$, $y$, $z$ with $x+y=12$, $y+z=15$, $z+x=17$.

Add all three equations: $2(x+y+z)=44$, so $x+y+z=22$.

Then $z=22-12=10$, $x=22-15=7$, $y=22-17=5$. Check: $7+5=12$, $5+10=15$, $10+7=17$.
:::

One more trick: to find the smallest value of a quadratic expression, **complete the square**. For example $x^2-6x+13=(x-3)^2+4$. A square is never negative, so the expression is smallest when $x=3$, and its smallest value is $4$.

## Arithmetic sequences and their sums

An **arithmetic sequence** has a first term $a$, and each term is exactly $d$ more than the one before.

:::theorem Terms and sums of an arithmetic sequence
The $n$th term is $a+(n-1)d$. The sum of the first $n$ terms is
$$\frac{n\times(\text{first}+\text{last})}{2}.$$
:::

The sum formula has an easy story: write the sequence forwards, then backwards underneath. Every column has the same total "first $+$ last", there are $n$ columns, and you have counted every number twice.

:::example The sum of the odd numbers
Work out $1+3+5+\cdots+99$.

**Solution.** This is an arithmetic sequence with $a=1$, $d=2$. The last term is $99=1+(n-1)\times2$, so $n=50$.

The sum is $\dfrac{50\times(1+99)}2=2500$.

Notice: $2500=50^2$. The sum of the first $n$ odd numbers is always $n^2$.
:::

## Telescoping sums

Some sums look frightening but "cancel themselves out": each term is written as a difference of two parts, and the second part of one term wipes out the first part of the next.

:::example A sum of fractions that cancels
Work out $\dfrac1{1\times2}+\dfrac1{2\times3}+\dfrac1{3\times4}+\cdots+\dfrac1{99\times100}$.

**Solution.** Each term can be written as $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$.

The sum becomes $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\cdots+\left(\dfrac1{99}-\dfrac1{100}\right)$, and every term in the middle cancels.

So the sum is $1-\dfrac1{100}=\dfrac{99}{100}$.
:::

:::warning Common traps
- **Writing $(a+b)^2=a^2+b^2$.** The middle term $2ab$ is missing. Try $a=b=1$: the left side is $4$, the right side only $2$.
- **Miscounting the terms.** From $1$ to $99$ there are $50$ odd numbers, not $49$. Use $n=\dfrac{\text{last}-\text{first}}{d}+1$.
- **Dividing by something that could be $0$.** Before dividing both sides by $x-2$, check the case $x=2$ separately.
- **Finding each number when you do not need to.** Many questions only ask for $a^2+b^2$ or $a+b+c$; finding each number wastes time and invites mistakes.
These traps catch everyone. Think back to $2027^2-2023^2$: look at the structure first, then calculate.
:::

:::tip Try small numbers
When you meet a long sum, work out a few small cases: $1$, $1+3$, $1+3+5$ give $1, 4, 9$. The pattern appears at once, and you have a way to check your answer.
:::

:::terms
- identity | hằng đẳng thức
- difference of two squares | hiệu hai bình phương
- simultaneous equations | hệ phương trình
- arithmetic sequence | dãy số cách đều, cấp số cộng
- common difference | công sai
- term | số hạng
- telescoping sum | tổng rút gọn (tự triệt tiêu)
- completing the square | thêm bớt để được bình phương
:::

Competition algebra often rewards spotting an identity or a hidden pattern. When a calculation looks too heavy, pause and look for another way to see it.

## Similar exercises

:::exercise A difference of two squares
Work out $101^2-99^2$.

::hint
**What you need:** $a^2-b^2=(a-b)(a+b)$.

**Steps:**
1. Find $a-b$ and $a+b$.
2. Multiply them.

::solution
We have $101-99=2$ and $101+99=200$.

So $101^2-99^2=2\times200=400$.

**Answer.** $400$.
:::

:::exercise From x minus one over x
Given $x-\dfrac1x=3$, find $x^2+\dfrac1{x^2}$.

::hint
**What you need:** $\left(x-\dfrac1x\right)^2=x^2-2+\dfrac1{x^2}$.

**Steps:**
1. Square both sides.
2. Move the $-2$ to the right-hand side.

::solution
Squaring both sides: $x^2-2+\dfrac1{x^2}=9$.

So $x^2+\dfrac1{x^2}=9+2=11$.

**Answer.** $11$.
:::

:::exercise Knowing the sum and the difference
Two numbers $a$, $b$ have $a+b=5$ and $a-b=1$. Find $a^2-b^2$.

::hint
**What you need:** the difference of two squares.

**Steps:**
1. Write $a^2-b^2$ as a product.
2. Substitute.

::solution
We have $a^2-b^2=(a+b)(a-b)=5\times1=5$.

Check: $a=3$, $b=2$ and $9-4=5$.

**Answer.** $5$.
:::

:::exercise The sum of the even numbers
Work out $2+4+6+\cdots+100$.

::hint
**What you need:** the sum of an arithmetic sequence.

**Steps:**
1. Count the terms.
2. Use the first-plus-last formula.

::solution
There are $\dfrac{100-2}2+1=50$ terms.

The sum is $\dfrac{50\times(2+100)}2=2550$.

**Answer.** $2550$.
:::

:::exercise The 50th term
The sequence $7, 11, 15, 19, \ldots$ goes up steadily. Find its $50$th term.

::hint
**What you need:** the $n$th term is $a+(n-1)d$.

**Steps:**
1. Find $a$ and $d$.
2. Put $n=50$.

::solution
We have $a=7$ and $d=4$.

The $50$th term is $7+49\times4=7+196=203$.

**Answer.** $203$.
:::

## Application exercises

:::exercise A telescoping sum with odd numbers
Work out $\dfrac1{1\times3}+\dfrac1{3\times5}+\dfrac1{5\times7}+\cdots+\dfrac1{19\times21}$.

::hint
**What you need:** $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$.

**Steps:**
1. Write each term as a difference.
2. Let the middle terms cancel.

::solution
Each term is $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$.

The sum is $\dfrac12\left(1-\dfrac13+\dfrac13-\dfrac15+\cdots+\dfrac1{19}-\dfrac1{21}\right)=\dfrac12\left(1-\dfrac1{21}\right)$.

So the sum is $\dfrac12\times\dfrac{20}{21}=\dfrac{10}{21}$.

**Answer.** $\dfrac{10}{21}$.
:::

:::exercise The smallest value
Find the smallest value of $x^2+4x+9$.

::hint
**What you need:** completing the square.

**Steps:**
1. Write $x^2+4x=(x+2)^2-4$.
2. Use $(x+2)^2\ge0$.

::solution
We have $x^2+4x+9=(x+2)^2-4+9=(x+2)^2+5$.

Since $(x+2)^2\ge0$, the expression is always at least $5$, and it equals $5$ when $x=-2$.

**Answer.** $5$.
:::

:::exercise Sharing money in a ratio
An and Binh share some money in the ratio $3:5$. Binh gets £$60$ more than An. How much money was there to begin with?

::hint
**What you need:** sharing in a ratio means splitting into equal parts.

**Steps:**
1. An gets $3$ parts and Binh gets $5$. How many parts is the difference?
2. Find the value of one part, then of all the parts.

::solution
Binh gets $5-3=2$ parts more than An, and $2$ parts are £$60$, so each part is £$30$.

There are $3+5=8$ parts altogether, so the money was $8\times30=240$ pounds.

**Answer.** £$240$.
:::

:::exercise Knowing the sum and the product, find the numbers
Find two numbers whose sum is $20$ and whose product is $96$.

::hint
**What you need:** two numbers with sum $S$ and product $P$ are the roots of $t^2-St+P=0$.

**Steps:**
1. Write the equation $t^2-20t+96=0$.
2. Factorise it, or try pairs of factors of $96$.

::solution
The two numbers are the roots of $t^2-20t+96=0$.

We have $t^2-20t+96=(t-8)(t-12)$, so the numbers are $8$ and $12$.

Check: $8+12=20$ and $8\times12=96$.

**Answer.** $8$ and $12$.
:::

:::exercise Challenge: ten consecutive integers
The sum of $10$ consecutive integers is $1005$. What is the largest of them?

::hint
**What you need:** call the smallest number $n$ and write the sum in terms of $n$.

**Steps:**
1. The sum is $n+(n+1)+\cdots+(n+9)$.
2. Solve the equation for $n$.

::solution
The sum is $10n+(0+1+\cdots+9)=10n+45$.

From $10n+45=1005$ we get $10n=960$, so $n=96$.

The largest is $96+9=105$. Check: the mean of the ten numbers is $\dfrac{96+105}2=100.5$, and $10\times100.5=1005$.

**Answer.** $105$.
:::

:::quiz
::mc NB
What is $(x+3)^2$ when expanded?
A. $x^2+9$
B. $x^2+3x+9$
C. $x^2+6x+9$
D. $x^2+6x+3$
::key C
$(x+3)^2=x^2+2\times3x+9=x^2+6x+9$.

::mc TH
What is the value of $53^2-47^2$?
A. $36$
B. $600$
C. $6$
D. $3600$
::key B
$(53-47)(53+47)=6\times100=600$.

::mc TH
Given $a+b=6$ and $ab=5$, what is $a^2+b^2$?
A. $26$
B. $36$
C. $31$
D. $46$
::key A
$a^2+b^2=(a+b)^2-2ab=36-10=26$.

::mc NB
What is $1+2+3+\cdots+50$?
A. $1250$
B. $2550$
C. $1300$
D. $1275$
::key D
$\dfrac{50\times51}2=1275$.

::tf NB TH TH VD
Consider the arithmetic sequence $3, 7, 11, 15, \ldots$
a) Consecutive terms differ by $4$.
b) The $20$th term is $79$.
c) The number $100$ is a term of the sequence.
d) The sum of the first $10$ terms is $210$.
::key T T F T
a) True: $d=4$. b) True: $3+19\times4=79$. c) False: $100-3=97$ is not divisible by $4$. d) True: the $10$th term is $39$, and $\dfrac{10\times(3+39)}2=210$.

::sa TH
Given $x+\dfrac1x=3$, find $x^2+\dfrac1{x^2}$.
::key 7
$\left(x+\dfrac1x\right)^2-2=9-2=7$.

::sa VD
Find the smallest value of $x^2-10x+30$.
::key 5
$x^2-10x+30=(x-5)^2+5\ge5$, with equality when $x=5$.
:::
