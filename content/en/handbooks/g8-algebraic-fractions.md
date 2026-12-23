---
title: "Algebraic fractions"
slug: algebraic-fractions-grade-8
grade: 8
chapter: g8-algebraic-fractions
description: "Explore algebraic fractions with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

A taxi charges 12,000 đồng to start the journey and another 14,000 đồng per kilometre. Why does the average cost per kilometre fall as you travel further?

To explain why, we write the average cost as an algebraic fraction and watch how it changes with distance. This guide moves from the idea of an algebraic fraction to the four operations, keeping track of restrictions at every step.

## Key ideas

:::definition Algebraic fraction
An **algebraic fraction** is an expression of the form $\dfrac{A}{B}$, where $A$ and $B$ are polynomials and $B$ is not the zero polynomial. We call $A$ the **numerator** and $B$ the **denominator**.
:::

:::definition Equal algebraic fractions
Two algebraic fractions $\dfrac{A}{B}$ and $\dfrac{C}{D}$ are **equal** if $A\cdot D=B\cdot C$. We then write $\dfrac{A}{B}=\dfrac{C}{D}$.
:::

:::theorem The basic property of algebraic fractions
- If we multiply the numerator and the denominator of a fraction by the same non-zero polynomial, we get a fraction equal to the original: $\dfrac{A}{B}=\dfrac{A\cdot M}{B\cdot M}$ ($M$ a non-zero polynomial).
- If we divide the numerator and the denominator by a common factor, we get a fraction equal to the original: $\dfrac{A}{B}=\dfrac{A\div N}{B\div N}$ ($N$ a common factor).
:::

:::theorem Adding and subtracting with the same denominator
To add (or subtract) two algebraic fractions with the same denominator, we add (or subtract) the numerators and keep the denominator:
$$\frac{A}{C}+\frac{B}{C}=\frac{A+B}{C},\qquad \frac{A}{C}-\frac{B}{C}=\frac{A-B}{C}.$$
:::

:::theorem Multiplying two algebraic fractions
To multiply two algebraic fractions, we multiply the numerators together and multiply the denominators together:
$$\frac{A}{B}\cdot\frac{C}{D}=\frac{A\cdot C}{B\cdot D}.$$
:::

:::theorem Dividing two algebraic fractions
To divide the fraction $\dfrac AB$ by a non-zero fraction $\dfrac CD$, we multiply $\dfrac AB$ by the reciprocal of $\dfrac CD$:
$$\frac AB\div\frac CD=\frac AB\cdot\frac DC\qquad(C\neq0).$$
:::

## Worked examples

### Example 1. Finding a missing polynomial in an equivalent fraction

Use this when an equivalent fraction hides a missing polynomial, found by multiplying or dividing top and bottom by the same thing.

:::example
Fill in the missing polynomial:

a) $\dfrac{x-1}{x+2}=\dfrac{\ ?\ }{x^2+2x}$.

b) $\dfrac{4x^2y}{6xy^2}=\dfrac{2x}{\ ?\ }$.

**Key idea.** The basic property of algebraic fractions.

**How to start**
1. a) How many times as large is the new denominator?
2. b) Divide numerator and denominator by the common factor $2xy$.

**Solution**

a) Since $x^2+2x=x(x+2)$, multiply numerator and denominator by $x$: $\dfrac{x-1}{x+2}=\dfrac{x(x-1)}{x(x+2)}=\dfrac{x^2-x}{x^2+2x}$.

b) Divide numerator and denominator by $2xy$: $\dfrac{4x^2y}{6xy^2}=\dfrac{2x}{3y}$.

So a) $x^2-x$; b) $3y$.
:::

### Example 2. Subtracting fractions with opposite denominators

Opposite denominators look different but are only a minus sign apart, which makes subtraction much simpler.

:::example
Work out $\dfrac{3}{x-2}-\dfrac{5}{2-x}$.

**Key idea.** $\dfrac{5}{2-x}=\dfrac{-5}{x-2}$.

**How to start**
1. Change signs so that the two denominators match.
2. Combine the numerators, watching the signs.

**Solution**

$-\dfrac{5}{2-x}=\dfrac{5}{x-2}$. Hence
$$\frac{3}{x-2}-\frac{5}{2-x}=\frac{3}{x-2}+\frac{5}{x-2}=\frac{8}{x-2}.$$

So the result is $\dfrac{8}{x-2}$.
:::

### Example 3. Dividing algebraic fractions and checking restrictions

When dividing fractions, simplify early and write down every restriction that keeps a denominator away from zero.

:::example
Work out $\dfrac{x^2-1}{x-2}\div\dfrac{1-x}{x^2-4}$.

**Key idea.** $1-x=-(x-1)$.

**How to start**
1. Multiply by the reciprocal.
2. Change signs, then simplify.

**Solution**

We have
$$\frac{(x-1)(x+1)}{x-2}\cdot\frac{(x-2)(x+2)}{-(x-1)}=-(x+1)(x+2).$$

So the result is $-(x+1)(x+2)$.
:::

### Example 4. Which expressions are algebraic fractions?

Before calculating, decide which expressions really are algebraic fractions and when they are defined.

:::example
Which of these expressions are algebraic fractions?

a) $\dfrac{2x}{x-3}$.

b) $\dfrac{x^2+1}{5}$.

c) $\dfrac{3}{x^2+1}$.

d) $\dfrac{4}{0}$.

**Solution**

We check that the numerator and denominator are polynomials and that the denominator is not $0$.

a) The numerator $2x$ and denominator $x-3$ are polynomials, and the denominator is not $0$: it is an algebraic fraction.

b) The numerator $x^2+1$ and the denominator $5$ are polynomials, and $5\neq0$: it is an algebraic fraction.

c) The numerator $3$ and the denominator $x^2+1$ are polynomials, and $x^2+1\neq0$: it is an algebraic fraction.

d) The denominator is $0$, so it is not an algebraic fraction.

So a), b), c) are algebraic fractions.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Adding numerators and denominators.**

**Common slip.** $\dfrac1x+\dfrac1y=\dfrac{2}{x+y}$.

**Why?** For $x=y=1$ the left side is $2$ and the right side is $1$.

**Try this instead.** $\dfrac1x+\dfrac1y=\dfrac{y+x}{xy}$.
:::

:::warning
**Dividing without turning the divisor upside down.**

**Common slip.** $\dfrac12\div\dfrac14=\dfrac12\cdot\dfrac14=\dfrac18$.

**Why?** $\dfrac12$ contains $\dfrac14$ twice, not $\dfrac18$.

**Try this instead.** $\dfrac12\cdot\dfrac41=2$.
:::

:::warning
**Forgetting to change signs when subtracting.**

**Common slip.** $\dfrac{x+3}{x}-\dfrac{x-1}{x}=\dfrac{x+3-x-1}{x}=\dfrac2x$.

**Why?** The minus sign must change the sign of the $-1$ as well.

**Try this instead.** $\dfrac{x+3-(x-1)}{x}=\dfrac4x$.
:::

:::warning
**Not multiplying the denominators.**

**Common slip.** $\dfrac2x\cdot\dfrac3x=\dfrac6x$.

**Why?** For $x=2$ the left side is $1\cdot1.5=1.5$ and the right side is $3$.

**Try this instead.** $\dfrac2x\cdot\dfrac3x=\dfrac{6}{x^2}$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** List the values that make an original denominator zero. Keep them out of the answer even if the troublesome factor cancels.

### Recall

:::exercise Recall
Which of these expressions are algebraic fractions?

a) $\dfrac{x+1}{x^2+1}$.

b) $\dfrac{3x}{0}$.

c) $\dfrac{2x-1}{7}$.

d) $4x-5$.

::hint
**Key idea.** An algebraic fraction is $\dfrac{A}{B}$ with $A$, $B$ polynomials and $B\neq0$.

**How to start**
1. Check that the numerator and denominator are polynomials.
2. Check that the denominator is not $0$.

::solution
An algebraic fraction is an expression of the form $\dfrac{A}{B}$, where $A$, $B$ are polynomials and $B$ is not the zero polynomial. Every polynomial is also an algebraic fraction (with denominator $1$).

a) In $\dfrac{x+1}{x^2+1}$ the numerator and denominator are polynomials and the denominator is not $0$. It is an algebraic fraction.

b) In $\dfrac{3x}{0}$ the denominator is $0$, so it is not an algebraic fraction.

c) In $\dfrac{2x-1}{7}$ the numerator is a polynomial and the denominator is the polynomial $7\neq0$. It is an algebraic fraction.

d) $4x-5$ is a polynomial and can be written $\dfrac{4x-5}{1}$, so it is an algebraic fraction.

So a), c), d) are algebraic fractions.

**Answer.** a), c), d).
:::

:::exercise Recall
Work out:

a) $\dfrac{2x+1}{x+3}+\dfrac{x+8}{x+3}$.

b) $\dfrac{4x-5}{x^2+1}-\dfrac{x-2}{x^2+1}$.

::hint
**Key idea.** With the same denominator, add (subtract) the numerators and keep the denominator.

**How to start**
1. a) Add the numerators, then simplify.
2. b) Put the second numerator in brackets when subtracting.

::solution
In each part the two fractions have the same denominator, so we add (or subtract) the numerators and keep the denominator.

a) Condition: $x+3\neq0$, that is $x\neq-3$. We have
$$\frac{2x+1}{x+3}+\frac{x+8}{x+3}=\frac{(2x+1)+(x+8)}{x+3}=\frac{3x+9}{x+3}=\frac{3(x+3)}{x+3}.$$
Since $x+3\neq0$, we can cancel the factor $x+3$ and obtain $3$.

b) Condition: $x^2+1\neq0$, which always holds because $x^2+1\ge1>0$ for every $x$. We have
$$\frac{4x-5}{x^2+1}-\frac{x-2}{x^2+1}=\frac{4x-5-(x-2)}{x^2+1}=\frac{4x-5-x+2}{x^2+1}=\frac{3x-3}{x^2+1}.$$

So the results are $3$ (for $x\neq-3$) and $\dfrac{3x-3}{x^2+1}$.
:::

### Understanding

:::exercise Understanding
Work out:

a) $\dfrac{3x^2}{5y}\cdot\dfrac{10y^2}{9x}$.

b) $\dfrac{x^2-1}{x}\cdot\dfrac{x^2}{x+1}$.

::hint
**Key idea.** Numerator times numerator, denominator times denominator, then simplify.

**How to start**
1. a) Multiply, then cancel the powers.
2. b) Factorise $x^2-1=(x-1)(x+1)$.

::solution
We apply the rule for multiplying two fractions, $\dfrac AB\cdot\dfrac CD=\dfrac{AC}{BD}$, and then cancel the common factors of the numerator and the denominator.

a) Conditions: $x\neq0$, $y\neq0$. We have
$$\frac{3x^2}{5y}\cdot\frac{10y^2}{9x}=\frac{3x^2\cdot10y^2}{5y\cdot9x}=\frac{30x^2y^2}{45xy}.$$
Dividing the numerator and the denominator by the common factor $15xy$, we get $\dfrac{2xy}{3}$.

b) Conditions: $x\neq0$, $x\neq-1$. Factorising $x^2-1=(x-1)(x+1)$, we have
$$\frac{x^2-1}{x}\cdot\frac{x^2}{x+1}=\frac{(x-1)(x+1)\cdot x^2}{x(x+1)}.$$
Dividing the numerator and the denominator by the common factor $x(x+1)$, we get $x(x-1)$.

So a) the result is $\dfrac{2xy}{3}$; b) the result is $x(x-1)$.
:::

:::exercise Understanding
Work out $\dfrac{x}{x^2-4}+\dfrac{1}{x+2}$.

::hint
**Key idea.** $x^2-4=(x-2)(x+2)$.

**How to start**
1. The common denominator is $x^2-4$.
2. The multiplying factor of $\dfrac{1}{x+2}$ is $x-2$.

::solution
We have
$$\frac{x}{x^2-4}+\frac{1}{x+2}=\frac{x+(x-2)}{(x-2)(x+2)}=\frac{2x-2}{x^2-4}.$$

So the result is $\dfrac{2x-2}{x^2-4}$.
:::

:::exercise Understanding
Find the reciprocal of each fraction and state the conditions:

a) $\dfrac{5}{x-1}$.

b) $x^2+1$.

c) $\dfrac{x-2}{x+3}$.

::hint
**Key idea.** The reciprocal of $\dfrac AB$ ($A\neq0$) is $\dfrac BA$.

**How to start**
1. Swap numerator and denominator.
2. State when the original fraction is non-zero.

::solution
Two fractions are reciprocals of each other if their product is $1$. The reciprocal of $\dfrac AB$ (with $A\neq0$, $B\neq0$) is $\dfrac BA$.

a) The fraction $\dfrac{5}{x-1}$ is defined when $x\neq1$, and its numerator $5\neq0$. Its reciprocal is $\dfrac{x-1}{5}$, with the condition $x\neq1$.

b) The polynomial $x^2+1$ can be written as the fraction $\dfrac{x^2+1}{1}$. Its reciprocal is $\dfrac{1}{x^2+1}$. Since $x^2\ge0$, we have $x^2+1\ge1>0$ for every $x$, so $x^2+1\neq0$ and no extra condition is needed.

c) The fraction $\dfrac{x-2}{x+3}$ is defined when $x\neq-3$. To have a reciprocal, it must be non-zero, that is $x-2\neq0$, so $x\neq2$. Its reciprocal is $\dfrac{x+3}{x-2}$, with the conditions $x\neq2$ and $x\neq-3$.

So the reciprocals are: a) $\dfrac{x-1}{5}$; b) $\dfrac{1}{x^2+1}$; c) $\dfrac{x+3}{x-2}$.
:::

### Application

:::exercise Application
Suppose a rectangular piece of cloth has length $\dfrac{x^2-4}{x}$ metres and width $\dfrac{x}{x+2}$ metres ($x>2$). Write an expression for its area and simplify it. Find the area when $x=5$.

::hint
**Key idea.** Area equals length times width.

**How to start**
1. Write the product $\dfrac{x^2-4}{x}\cdot\dfrac{x}{x+2}$.
2. Simplify, then substitute $x=5$.

::solution
The area is
$$\frac{x^2-4}{x}\cdot\frac{x}{x+2}=\frac{(x-2)(x+2)x}{x(x+2)}=x-2\ \text{(m}^2\text{)}.$$
For $x=5$: the area is $5-2=3$ (m²).

Check: the length is $\dfrac{21}{5}=4.2$ m, the width is $\dfrac57$ m and $4.2\cdot\dfrac57=3$.

So the area is $(x-2)$ m², which is $3$ m² when $x=5$.
:::

:::exercise Application
A car travels $120$ km at a speed of $x$ km/h. Write a fraction for the time taken. Find the time when $x=40$ and when $x=60$. If the car's speed is $40$ km/h and is then increased by $20$ km/h, by how many hours is the time reduced?

::hint
**Key idea.** Time equals distance divided by speed.

**How to start**
1. Write time $=\dfrac{120}{x}$ with $x>0$.
2. Substitute $x=40$ and $x=60$, then subtract.

::solution
The time is $\dfrac{120}{x}$ (hours), $x>0$. For $x=40$: $\dfrac{120}{40}=3$ (hours). For $x=60$: $\dfrac{120}{60}=2$ (hours). The time is reduced by $3-2=1$ (hour).

So the times are $3$ hours and $2$ hours; increasing the speed by $20$ km/h reduces the time by $1$ hour.

**Answer.** $\dfrac{120}{x}$ hours; $3$ hours, $2$ hours; reduced by $1$ hour.
:::

:::exercise Application
Suppose a taxi company charges a starting fee of $12\,000$ đồng plus $14\,000$ đồng per kilometre. For a journey of $x$ km ($x>0$), what is the average price per kilometre? Simplify the expression and evaluate it for $x=10$.

::hint
**Key idea.** The average price per kilometre is the total fare divided by the number of kilometres.

**How to start**
1. Write the total fare as $12\,000+14\,000x$.
2. Take out the common factor $2\,000$ in the numerator, then substitute $x=10$.

::solution
The average cost per kilometre, in đồng, is $\dfrac{12\,000+14\,000x}{x}=\dfrac{2\,000(6+7x)}{x}$. For $x=10$: $\dfrac{2\,000\cdot76}{10}=15\,200$ (đồng).

Check: the total fare is $12\,000+140\,000=152\,000$ and $152\,000\div10=15\,200$.

So the average price is $\dfrac{2\,000(6+7x)}{x}$ đồng per km, and $15\,200$ đồng for a $10$ km journey.
:::

### Challenge

:::exercise Challenge
Prove that
$$\frac{1}{x(x+1)}+\frac{1}{(x+1)(x+2)}+\frac{1}{(x+2)(x+3)}=\frac{3}{x(x+3)}.$$

::hint
**Key idea.** $\dfrac{1}{n(n+1)}=\dfrac1n-\dfrac{1}{n+1}$.

**How to start**
1. Write each fraction as a difference of two fractions.
2. Add them and notice which terms cancel.

::solution
Since $\dfrac1n-\dfrac1{n+1}=\dfrac{1}{n(n+1)}$, the left-hand side equals
$$\left(\frac1x-\frac1{x+1}\right)+\left(\frac1{x+1}-\frac1{x+2}\right)+\left(\frac1{x+2}-\frac1{x+3}\right)=\frac1x-\frac1{x+3}.$$
Over a common denominator: $\dfrac1x-\dfrac1{x+3}=\dfrac{(x+3)-x}{x(x+3)}=\dfrac{3}{x(x+3)}$.

So the identity is proved.
:::

:::exercise Challenge
For which integers $x$ are both $P=\frac{x^2+3x+2}{x+2}$ and $\frac6P$ defined and equal to integers?

::hint
Keep the original restrictions when you factorise. Which positive and negative integers divide 6 exactly?

::solution
The original denominator rules out $x=-2$. For all other values, $P=x+1$, so $x=-1$ is also excluded because it would make $P=0$. The possible values of $P$ are $\pm1,\pm2,\pm3,\pm6$. Subtract 1 from each and discard $-2$ to get $x=-7,-4,-3,0,1,2,5$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Algebraic fractions. The basic property of algebraic fractions](lesson:intro-algebraic-fractions)
- [Adding and subtracting algebraic fractions](lesson:add-subtract-algebraic-fractions)
- [Multiplying and dividing algebraic fractions](lesson:multiply-divide-algebraic-fractions)

When you can work through the examples on your own, the [chapter review test](review:g8-algebraic-fractions) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
