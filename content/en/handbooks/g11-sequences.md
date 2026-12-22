---
title: "Sequences and progressions"
slug: sequences-and-progressions-grade-11
grade: 11
chapter: sequences
description: "Explore sequences and progressions with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

A cinema has 20 seats in the front row and two more seats in each successive row. Can you find the number of seats in the back row without counting every row in between?

Spotting the pattern means you never have to count every row. This guide covers sequences, arithmetic and geometric progressions and their everyday uses.

## Key ideas

:::definition Sequence
Every function $u$ defined on the set $\mathbb{N}^*$ of positive integers is called an **infinite sequence** (or just a **sequence**). We write $u_n=u(n)$ and denote the sequence by $(u_n)$. The number $u_1$ is the **first term**, and $u_n$ is the **$n$th term** or **general term**.

A function $u$ defined on the set $\{1, 2, \dots, m\}$ is called a **finite sequence**; $u_1$ is the first term and $u_m$ is the last term.
:::

:::theorem The general term of an arithmetic progression
An arithmetic progression $(u_n)$ with first term $u_1$ and common difference $d$ satisfies
$$u_n=u_1+(n-1)d\quad\text{for all }n\ge1.$$
:::

:::theorem The sum of the first $n$ terms of an arithmetic progression
Let $(u_n)$ be an arithmetic progression with first term $u_1$ and common difference $d$. The sum $S_n=u_1+u_2+\dots+u_n$ of the first $n$ terms is
$$S_n=\dfrac{n(u_1+u_n)}{2}=\dfrac{n\left[2u_1+(n-1)d\right]}{2}.$$
:::

:::theorem The general term of a geometric progression
A geometric progression $(u_n)$ with first term $u_1$ and common ratio $q$ satisfies
$$u_n=u_1\cdot q^{n-1}\quad\text{for all }n\ge1.$$
:::

:::theorem The sum of the first $n$ terms of a geometric progression
Let $(u_n)$ be a geometric progression with first term $u_1$ and common ratio $q$. The sum $S_n=u_1+u_2+\dots+u_n$ of the first $n$ terms is
$$S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}\quad(q\ne1),\qquad S_n=nu_1\quad(q=1).$$
:::

## Worked examples

### Example 1. Counting seats in a cinema

Use this to describe a sequence by a formula and count terms without listing them.

:::example
A cinema has $20$ seats in the first row, and each row after that has $2$ more seats than the row before. Let $a_n$ be the number of seats in row $n$. Find a formula for $a_n$. How many seats are in row $15$? Which row has $40$ seats?

**Key idea.** $a_1=20$ and $a_{n+1}=a_n+2$; from $a_1$ to $a_n$ we add $2$ exactly $n-1$ times.

**How to start**
1. Write $a_n$ in terms of $n$.
2. Find $a_{15}$ and solve $a_n=40$.

**Solution**

Row $1$ has $a_1=20$ seats and each subsequent row has $2$ more seats than the one in front of it, so $a_{n+1}=a_n+2$. So $(a_n)$ is an arithmetic progression with first term $20$ and common difference $2$.

The formula for $a_n$:
$$a_n=a_1+(n-1)\cdot2=20+2(n-1)=18+2n.$$

The number of seats in row $15$:
$$a_{15}=18+2\cdot15=18+30=48.$$

The row with $40$ seats: solve $a_n=40$ with $n\in\mathbb N^*$,
$$18+2n=40\iff2n=22\iff n=11.$$
The value $n=11$ is a positive integer (the condition holds).

So $a_n=18+2n$; row $15$ has $48$ seats; row $11$ has $40$ seats.
:::

### Example 2. Adding an arithmetic sequence

An arithmetic sequence adds the same amount at each step, and its sum pairs terms from both ends.

:::example
Find the sum $2+5+8+\dots+98$.

**Key idea.** This is an arithmetic progression with $u_1=2$, $d=3$; find the number of terms before finding the sum.

**How to start**
1. Solve $2+3(n-1)=98$ to find $n$.
2. Use $S_n=\dfrac{n(u_1+u_n)}{2}$.

**Solution**

The numbers $2, 5, 8, \dots, 98$ form an arithmetic progression with $u_1=2$ and common difference $d=5-2=3$.

Suppose $98$ is the $n$th term $(n\in\mathbb{N}^*)$. Then
$$2+3(n-1)=98\iff3(n-1)=96\iff n=33.$$
So the sum has $33$ terms, with $u_{33}=98$.

Using the formula for the sum of the first $n$ terms, $S_n=\dfrac{n(u_1+u_n)}2$, we have
$$S_{33}=\frac{33\cdot(2+98)}2=\frac{33\cdot100}2=1650.$$

So $2+5+8+\dots+98=1650$.
:::

### Example 3. Summing a geometric progression

A geometric progression multiplies by the same amount each time, and its sum has a neat formula.

:::example
Find a) $5+10+20+\dots$ ($8$ terms); b) the sum of the first $5$ terms of the geometric progression with $u_1=9$ and $q=\dfrac13$.

**Key idea.** $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

**How to start**
1. Identify $u_1$, $q$ and $n$ in each part.
2. Substitute into the formula.

**Solution**

The sum of the first $n$ terms of a geometric progression with common ratio $q\ne1$ is $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

a) The sequence $5, 10, 20,\dots$ is a geometric progression with $u_1=5$ and $q=\dfrac{10}{5}=2$. With $n=8$:
$$S_8=\frac{5\left(1-2^8\right)}{1-2}=\frac{5\cdot(-255)}{-1}=5\cdot255=1275.$$
So the sum of the first $8$ terms is $1275$.

b) With $u_1=9$, $q=\dfrac13$ and $n=5$:
$$S_5=\frac{9\left(1-\left(\frac13\right)^5\right)}{1-\frac13}=\frac{9\cdot\frac{242}{243}}{\frac23}=\frac{27}{2}\cdot\frac{242}{243}=\frac{121}{9}.$$
So the sum of the first $5$ terms is $\dfrac{121}{9}$.

**Answer.** a) $1275$; b) $\dfrac{121}{9}$.
:::

### Example 4. Generating terms from a formula

Generating terms from a formula is the foundation, especially when the formula involves powers.

:::example
Let $(u_n)$ be the sequence with $u_n=\dfrac{2n-1}{n+1}$. Write down the first five terms.

**Solution**

Substitute $n=1, 2, 3, 4, 5$ into the formula:
$$u_1=\dfrac{1}{2},\quad u_2=\dfrac{3}{3}=1,\quad u_3=\dfrac{5}{4},\quad u_4=\dfrac{7}{5},\quad u_5=\dfrac{9}{6}=\dfrac32.$$
So the first five terms are $\dfrac12, 1, \dfrac54, \dfrac75, \dfrac32$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Using $n$ instead of $n-1$ in the formula for the general term.**

**Common slip.** $u_n=u_1+nd$.

**Why?** For $n=1$ the formula gives $u_1+d$, not $u_1$.

**Try this instead.** $u_n=u_1+(n-1)d$.
:::

:::warning
**Using the exponent $n$ instead of $n-1$.**

**Common slip.** $u_n=u_1q^n$.

**Why?** For $n=1$ the formula gives $u_1q$, not $u_1$.

**Try this instead.** $u_n=u_1q^{n-1}$.
:::

:::warning
**Checking only the first two terms and concluding that it is an arithmetic progression.**

**Common slip.** $1, 3, 5, 8$ is an arithmetic progression because $3-1=5-3=2$.

**Why?** The next difference is $8-5=3\ne2$.

**Try this instead.** Check that $u_{k+1}-u_k$ is the same for every $k$.
:::

:::warning
**Checking only the first two terms and concluding that it is a geometric progression.**

**Common slip.** $1, 2, 4, 9$ is a geometric progression because $\dfrac21=\dfrac42=2$.

**Why?** The next quotient is $\dfrac94\ne2$.

**Try this instead.** Check that $\dfrac{u_{k+1}}{u_k}$ is the same for every $k$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Write out the first three terms. To get from the first term to the tenth, how many times do you actually add the difference or multiply by the ratio?

### Recall

:::exercise Recall
Prove that the sequence $(u_n)$ with $u_n=3n-5$ is an arithmetic progression. Find $u_1$ and the common difference.

::hint
**Key idea.** a sequence is an arithmetic progression if $u_{n+1}-u_n$ is constant.

**How to start**
1. Find $u_{n+1}-u_n$.
2. Find $u_1$.

::solution
Consider the difference of two consecutive terms: for every $n\in\mathbb{N}^*$ we have
$$u_{n+1}-u_n=\left(3(n+1)-5\right)-(3n-5)=3n+3-5-3n+5=3.$$

This difference does not depend on $n$, so $(u_n)$ is an arithmetic progression with common difference $d=3$.

The first term is $u_1=3\cdot1-5=-2$.

So $(u_n)$ is an arithmetic progression with $u_1=-2$ and common difference $d=3$.
:::

:::exercise Recall
Prove that the sequence $(u_n)$ with $u_n=5\cdot(-2)^n$ is a geometric progression. Find $u_1$ and the common ratio.

::hint
**Key idea.** a sequence is a geometric progression if $\dfrac{u_{n+1}}{u_n}$ is constant.

**How to start**
1. Find $\dfrac{u_{n+1}}{u_n}$.
2. Find $u_1$.

::solution
To prove that $(u_n)$ is a geometric progression, we show that the ratio $\dfrac{u_{n+1}}{u_n}$ is a constant for every $n\in\mathbb{N}^*$ (all terms are nonzero because $5\cdot(-2)^n\ne0$).

We have
$$\frac{u_{n+1}}{u_n}=\frac{5\cdot(-2)^{n+1}}{5\cdot(-2)^n}=-2,$$
which does not depend on $n$. Hence $(u_n)$ is a geometric progression with common ratio $q=-2$.

The first term is $u_1=5\cdot(-2)^1=-10$.

So $(u_n)$ is a geometric progression with $u_1=-10$ and common ratio $q=-2$.
:::

### Understanding

:::exercise Understanding
Let $(u_n)$ be the sequence with $u_n=n^2-3n$. Write down the first five terms. Is $28$ a term of the sequence? If so, which term is it?

::hint
**Key idea.** Substitute $n$ into the formula; $28$ is a term when $u_n=28$ has a positive integer solution.

**How to start**
1. Find $u_1, \dots, u_5$.
2. Solve $n^2-3n=28$ and keep the positive integer solution.

::solution
The $n$th term of the sequence is $u_n=n^2-3n$, where $n$ is a positive integer. Substituting $n=1,2,3,4,5$ in turn:
$$u_1=1-3=-2,\quad u_2=4-6=-2,\quad u_3=9-9=0,\quad u_4=16-12=4,\quad u_5=25-15=10.$$

To decide whether $28$ is a term, we solve $u_n=28$ with $n\in\mathbb N^*$:
$$\begin{aligned}n^2-3n&=28\\n^2-3n-28&=0\\ (n-7)(n+4)&=0.\end{aligned}$$

So $n=7$ or $n=-4$. Only $n=7$ is a positive integer (the condition holds); $n=-4$ is rejected. Check: $u_7=49-21=28$.

So the first five terms are $-2, -2, 0, 4, 10$; the number $28$ is a term of the sequence and it is the $7$th term.
:::

:::exercise Understanding
A geometric progression has $u_2=-6$ and $u_5=48$. Find $u_1$, the common ratio $q$ and $u_8$.

::hint
**Key idea.** $u_5=u_2\cdot q^3$.

**How to start**
1. Find $q$ from $q^3=\dfrac{u_5}{u_2}$.
2. Find $u_1=\dfrac{u_2}{q}$, then $u_8$.

::solution
Let $q$ be the common ratio. By the formula $u_n=u_1q^{n-1}$ we have $u_2=u_1q$ and $u_5=u_1q^4$.

Dividing the two equalities (since $u_2=-6\ne0$, we have $u_1\ne0$ and $q\ne0$):
$$\frac{u_5}{u_2}=q^3=\frac{48}{-6}=-8.$$

Hence $q=-2$.

From $u_2=u_1q$ we get $u_1=\dfrac{u_2}{q}=\dfrac{-6}{-2}=3$.

Then
$$u_8=u_1q^7=3\cdot(-2)^7=3\cdot(-128)=-384.$$

So $u_1=3$, the common ratio is $q=-2$ and $u_8=-384$.
:::

:::exercise Understanding
Find $x$ so that the numbers $1$, $x+2$, $3x+4$, in that order, form a geometric progression.

::hint
**Key idea.** Three numbers $a, b, c$ form a geometric progression when $b^2=ac$.

**How to start**
1. Write $(x+2)^2=1\cdot(3x+4)$.
2. Solve the quadratic equation, then check.

::solution
Three numbers $a$, $b$, $c$, in that order, form a geometric progression when $b^2=ac$. For the numbers $1$, $x+2$, $3x+4$, the condition is
$$(x+2)^2=1\cdot(3x+4).$$

Expanding and simplifying:
$$x^2+4x+4=3x+4\iff x^2+x=0\iff x(x+1)=0.$$

Hence $x=0$ or $x=-1$.

Check: for $x=0$ the numbers are $1, 2, 4$, a geometric progression with common ratio $2$; for $x=-1$ the numbers are $1, 1, 1$, a geometric progression with common ratio $1$. Both values work.

So $x=0$ or $x=-1$.

**Answer.** $x=0$ or $x=-1$.
:::

### Application

:::exercise Application
Consider the sequence $81, -27, 9, -3, \dots$ (a geometric progression). Decide whether each statement is true or false.

a) The common ratio of the progression is $q=-\dfrac13$.

b) The general term is $u_n=81\cdot\left(-\dfrac13\right)^{n-1}$.

c) The sequence is decreasing.

d) $u_7=-\dfrac19$.

::hint
**Key idea.** $q=\dfrac{u_2}{u_1}$; $u_n=u_1q^{n-1}$; a sequence is decreasing when $u_{n+1}<u_n$ for all $n$.

**How to start**
1. Find $q$ and $u_n$.
2. c) Compare $u_1$ and $u_2$, then $u_2$ and $u_3$.
3. d) Find $u_7$.

::solution
The sequence $81, -27, 9, -3,\dots$ is a geometric progression with $u_1=81$.

a) **True.** The common ratio is $q=\dfrac{u_2}{u_1}=\dfrac{-27}{81}=-\dfrac13$.

b) **True.** The general term is $u_n=u_1q^{n-1}$ with $u_1=81$ and $q=-\dfrac13$, that is $u_n=81\cdot\left(-\dfrac13\right)^{n-1}$.

c) **False.** We have $u_1=81>u_2=-27$ but $u_2=-27<u_3=9$. The sequence goes down and up, so it is not decreasing.

d) **False.** We have
$$u_7=81\cdot\left(-\frac13\right)^6=\frac{81}{729}=\frac19,$$
not $-\dfrac19$.

So statements a), b) are true; statements c), d) are false.

**Answer.** a) True; b) True; c) False; d) False.
:::

:::exercise Application
Let $(u_n)$ be the sequence with $u_n=\dfrac{2n-1}{n}$. Decide whether each statement is true or false.

a) $u_4=\dfrac74$.

b) The sequence $(u_n)$ is increasing.

c) $u_n\ge2$ for all $n$.

d) $1\le u_n<2$ for all $n$.

::hint
**Key idea.** $u_n=2-\dfrac1n$; the sign of $u_{n+1}-u_n$.

**How to start**
1. a) Substitute $n=4$.
2. b) Find $u_{n+1}-u_n=\dfrac1n-\dfrac{1}{n+1}$.
3. c), d) Use $0<\dfrac1n\le1$.

::solution
We have $u_n=\dfrac{2n-1}{n}=2-\dfrac1n$ for $n\in\mathbb N^*$.

a) **True.** Substituting $n=4$, we get
$$u_4=\frac{2\cdot4-1}{4}=\frac74.$$

b) **True.** We have
$$u_{n+1}-u_n=\left(2-\frac1{n+1}\right)-\left(2-\frac1n\right)=\frac1n-\frac1{n+1}=\frac{1}{n(n+1)}.$$
Since $n\ge1$, $\dfrac1{n(n+1)}>0$, so $u_{n+1}>u_n$. Hence $(u_n)$ is an increasing sequence.

c) **False.** Since $\dfrac1n>0$, we have $u_n=2-\dfrac1n<2$ for every $n$. For example $u_1=1<2$, so $u_n\ge2$ does not hold for all $n$.

d) **True.** For $n\ge1$ we have $0<\dfrac1n\le1$, so $-1\le-\dfrac1n<0$. Adding $2$ to each side gives $1\le2-\dfrac1n<2$, that is $1\le u_n<2$.

So statements a), b), d) are true; statement c) is false.

**Answer.** a) True; b) True; c) False; d) True.
:::

:::exercise Application
Consider the sequence $7, 3, -1, -5, \dots$ (an arithmetic progression). Decide whether each statement is true or false.

a) The common difference of the progression is $d=-4$.

b) The general term is $u_n=11-4n$.

c) The number $-45$ is a term of the progression.

d) The sum of the first $10$ terms is $-130$.

::hint
**Key idea.** $u_n=u_1+(n-1)d$; $S_n=\dfrac{n\left[2u_1+(n-1)d\right]}{2}$.

**How to start**
1. Find $d$ and $u_n$.
2. c) Solve $u_n=-45$.
3. d) Find $S_{10}$.

::solution
The sequence $7, 3, -1, -5, \dots$ is an arithmetic progression with $u_1=7$ and common difference $d=3-7=-4$ (check: $-1-3=-4$ and $-5-(-1)=-4$).

a) **True.** The common difference is $d=3-7=-4$.

b) **True.** The general term is $u_n=u_1+(n-1)d=7+(n-1)\cdot(-4)=11-4n$.

c) **True.** Suppose $-45$ is the $n$th term $(n\in\mathbb{N}^*)$. Then $11-4n=-45$, so $4n=56$ and $n=14$. This is a positive integer, so $-45$ is the $14$th term of the progression.

d) **False.** Using the formula $S_n=\dfrac{n\left[2u_1+(n-1)d\right]}2$, we have
$$S_{10}=\frac{10\left[14+9\cdot(-4)\right]}2=5\cdot(-22)=-110\ne-130.$$

So statements a), b), c) are true; statement d) is false.

**Answer.** a) True; b) True; c) True; d) False.
:::

### Challenge

:::exercise Challenge
Let $(u_n)$ be the sequence with $u_n=\sin\dfrac{n\pi}{2}$. Write down the first six terms. Is the sequence bounded? Find $u_{2027}$.

::hint
**Key idea.** The function $\sin$ is periodic with period $2\pi$; the angle $\dfrac{n\pi}{2}$ increases by $2\pi$ when $n$ increases by $4$.

**How to start**
1. Find $\sin\dfrac{\pi}{2}$, $\sin\pi$, $\sin\dfrac{3\pi}{2}$, ...
2. Find the remainder when $2027$ is divided by $4$.

::solution
The first six terms. Substituting $n=1,\dots,6$ into $u_n=\sin\dfrac{n\pi}{2}$:
$$\begin{aligned}u_1&=\sin\frac\pi2=1,&u_2&=\sin\pi=0,&u_3&=\sin\frac{3\pi}2=-1,\\u_4&=\sin2\pi=0,&u_5&=\sin\frac{5\pi}2=1,&u_6&=\sin3\pi=0.\end{aligned}$$

Boundedness. Since $-1\le\sin x\le1$ for all $x$, we have $-1\le u_n\le1$ for all $n$. Hence the sequence is bounded.

Finding $u_{2027}$. We have
$$u_{n+4}=\sin\left(\frac{n\pi}{2}+2\pi\right)=\sin\frac{n\pi}{2}=u_n,$$
so the sequence is periodic with period $4$: $u_n=u_{n+4}=u_{n+8}=\cdots$. Since $2027=4\cdot506+3$, we get $u_{2027}=u_3=-1$.

So the first six terms are $1, 0, -1, 0, 1, 0$; the sequence is bounded; $u_{2027}=-1$.
:::

:::exercise Challenge
You run 2 km in your first week and increase your weekly distance by 0.5 km each week. When do you first run 5 km in a week? How far do you run altogether in the first eight weeks?

::hint
How many increases have there been by week $n$? Use the first and last weekly distances to find the total.

::solution
The weekly distance is $a_n=2+0.5(n-1)$ km. Solving $a_n\ge5$ gives $n\ge7$, so you first reach 5 km in week 7. In week 8 you run 5.5 km. The total is $\frac82(2+5.5)=30$ km.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Sequences](lesson:sequences-intro)
- [Arithmetic progressions](lesson:arithmetic-progressions)
- [Geometric progressions](lesson:geometric-progressions)

Once the examples feel comfortable, try the [chapter review test](review:sequences), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
