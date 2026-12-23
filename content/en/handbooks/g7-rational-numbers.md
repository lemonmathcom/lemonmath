---
title: "Rational numbers"
slug: rational-numbers-grade-7
grade: 7
chapter: g7-rational-numbers
description: "Explore rational numbers with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

Adding nineteen fractions sounds like a lot of work. What changes when you write $\dfrac{1}{2\cdot3}$ as $\dfrac12-\dfrac13$ and do the same for the next few terms?

That neat trick turns a long sum into a short one, and it is just one of the ways rational numbers can surprise you. This guide helps you calculate with them confidently, from addition and subtraction to powers and rearranging equations.

## Key ideas

:::definition Rational number
A rational number is a number that can be written as a fraction $\dfrac ab$, where $a$ and $b$ are integers and $b\neq0$. The set of rational numbers is written $\mathbb{Q}$.
:::

:::definition Absolute value
The absolute value of a rational number $x$, written $|x|$, is the distance from the point $x$ to the point $O$ on the number line.
:::

:::definition Multiplying and dividing rational numbers
For $x=\dfrac ab$ and $y=\dfrac cd$ ($b\neq0$, $d\neq0$):
$$x\cdot y=\dfrac{a\cdot c}{b\cdot d}.$$
If $y\neq0$ (that is, $c\neq0$), then
$$x\div y=x\cdot\dfrac dc=\dfrac{a\cdot d}{b\cdot c}.$$
The number $\dfrac dc$ is called the **reciprocal** of $y=\dfrac cd$.

Sign rule: two numbers with the same sign give a positive product and quotient; two numbers with different signs give a negative product and quotient.
:::

:::definition Natural-number power
The $n$-th power of a rational number $x$, written $x^n$, is the product of $n$ factors equal to $x$ ($n$ is a natural number greater than $1$):

$$x^n=\underbrace{x\cdot x\cdots x}_{n\ \text{factors}}.$$

We call $x$ the **base** and $n$ the **exponent** (or index). By convention $x^1=x$ and $x^0=1$ (for $x\neq0$).

For $x=\dfrac ab$ ($b\neq0$) we have $\left(\dfrac ab\right)^n=\dfrac{a^n}{b^n}$.
:::

:::theorem Product and quotient of powers with the same base
For a rational number $x$ and natural numbers $m$, $n$:

- $x^m\cdot x^n=x^{m+n}$;
- $x^m\div x^n=x^{m-n}$ ($x\neq0$, $m\geq n$).
:::

:::theorem A power of a power, of a product, of a quotient
For rational numbers $x$, $y$ and natural numbers $m$, $n$:

- $\left(x^m\right)^n=x^{m\cdot n}$;
- $(x\cdot y)^n=x^n\cdot y^n$;
- $\left(\dfrac xy\right)^n=\dfrac{x^n}{y^n}$ ($y\neq0$).
:::

:::theorem Order of operations
- Without brackets: powers (indices) first, then multiplication and division (from left to right), then addition and subtraction (from left to right).
- With brackets: work inside the round brackets $(\ )$ first, then the square brackets $[\ ]$, then the braces $\{\ \}$.
:::

:::theorem Moving terms across the equals sign
When a term moves from one side of an equality to the other, it changes sign:
$$a+b=c\ \Rightarrow\ a=c-b,\qquad a-b=c\ \Rightarrow\ a=c+b.$$
:::

## Worked examples

### Example 1. Comparing negative rational numbers

Use this when comparing rational numbers, including negative ones.

:::example
Compare each pair of rational numbers:

a) $-\dfrac58$ and $-\dfrac35$.

b) $-0.4$ and $-\dfrac37$.

c) $-\dfrac7{10}$ and $\dfrac1{1000}$.

**Key idea.** Write over the same positive denominator and compare numerators; a negative number is less than a positive number.

**How to start**
1. Part a): the common denominator of $8$ and $5$ is $40$.
2. Part b): write $-0.4=-\dfrac25$, then use the common denominator $35$.
3. Part c): the numbers have different signs, so no common denominator is needed.

**Solution**

a) Use the common denominator $40$ (since $\text{LCM}(8, 5)=40$):
$$-\frac58=\frac{-25}{40},\qquad -\frac35=\frac{-24}{40}.$$
Since $-25<-24$, we get $-\dfrac58<-\dfrac35$.

b) $-0.4=-\dfrac25$. Use the common denominator $35$:
$$-0.4=-\frac25=\frac{-14}{35},\qquad -\frac37=\frac{-15}{35}.$$
Since $-15<-14$, we get $-\dfrac37<-0.4$.

c) Since $-\dfrac7{10}<0$ and $0<\dfrac1{1000}$, we get $-\dfrac7{10}<\dfrac1{1000}$ (a negative number is less than a positive number).

So $-\dfrac58<-\dfrac35$; $-\dfrac37<-0.4$; $-\dfrac7{10}<\dfrac1{1000}$.
:::

### Example 2. Balancing three days of profit and loss

Profit and loss over several days is simply a sum of signed fractions.

:::example
A drinks stall keeps a record over three days in a row: on the first day it makes a profit of $\dfrac34$ million đồng, on the second day a loss of $\dfrac56$ million đồng, and on the third day a profit of $\dfrac13$ million đồng. After the three days, does the stall have a profit or a loss, and how many thousand đồng is it?

**Key idea.** a profit is a positive number and a loss is a negative number; the sum of the three numbers is the result after three days; $1$ million đồng $=1000$ thousand đồng.

**How to start**
1. Write the sum $\dfrac34+\left(-\dfrac56\right)+\dfrac13$.
2. Write over the common denominator $12$.
3. Convert the result from million đồng to thousand đồng.

**Solution**

Let $S$ (million đồng) be the total result of the three days, with profit positive and loss negative. We have
$$S=\dfrac34+\left(-\dfrac56\right)+\dfrac13=\dfrac9{12}-\dfrac{10}{12}+\dfrac4{12}=\dfrac3{12}=\dfrac14.$$

Since $S>0$, the stall has a profit. In thousand đồng: $\dfrac14\cdot1000=250$.

So after three days the stall has a profit of $250$ thousand đồng.
:::

### Example 3. Finding a missing base or exponent

Powers of rational numbers have their own rules, and the sign of the base decides the sign of the result.

:::example
Find the rational number $x$ (or the natural number $n$) such that:

a) $x^2=\dfrac{25}{36}$;

b) $x^3=-\dfrac{27}{64}$;

c) $\left(-\dfrac23\right)^n=\dfrac{16}{81}$.

**Key idea.** An even power of two opposite numbers gives the same result; an odd power of a negative number is negative.

**How to start**
1. Part a: $25=5^2$ and $36=6^2$; two numbers work.
2. Part b: $27=3^3$ and $64=4^3$; the answer is negative.
3. Part c: write out $\left(-\dfrac23\right)^1$, $\left(-\dfrac23\right)^2$, … until you reach $\dfrac{16}{81}$.

**Solution**

a) $\dfrac{25}{36}=\left(\dfrac56\right)^2=\left(-\dfrac56\right)^2$. So $x=\dfrac56$ or $x=-\dfrac56$.

b) $-\dfrac{27}{64}=\left(-\dfrac34\right)^3$. So $x=-\dfrac34$.

c) We have $\left(-\dfrac23\right)^1=-\dfrac23$, $\left(-\dfrac23\right)^2=\dfrac49$, $\left(-\dfrac23\right)^3=-\dfrac8{27}$ and $\left(-\dfrac23\right)^4=\dfrac{16}{81}$. The later powers have ever smaller absolute value, so $n=4$ is the only solution. So $n=4$.

**Answer.** a) $x=\pm\dfrac56$. b) $x=-\dfrac34$. c) $n=4$.
:::

### Example 4. Solving equations with fractions

Rearranging an equation makes finding the unknown quicker, as long as each term changes sign when it moves across.

:::example
Find $x$ such that:

a) $\dfrac35\cdot x=-\dfrac9{10}$.

b) $x\div\dfrac23-\dfrac12=\dfrac14$.

c) $\dfrac12-\left(x-\dfrac13\right)=\dfrac16$.

**Key idea.** An unknown factor is the product divided by the known factor; an unknown dividend is the quotient times the divisor.

**How to start**
1. b) Move $-\dfrac12$ to the right-hand side to get $x\div\dfrac23=\dfrac34$.
2. c) Remove the brackets, change signs, combine terms, then move terms.

**Solution**

a) $x=-\dfrac9{10}\div\dfrac35=-\dfrac9{10}\cdot\dfrac53=-\dfrac{45}{30}=-\dfrac32$.

b) Moving terms: $x\div\dfrac23=\dfrac14+\dfrac12=\dfrac34$. Hence $x=\dfrac34\cdot\dfrac23=\dfrac12$.

c) Remove the brackets: $\dfrac12-x+\dfrac13=\dfrac16$, that is, $\dfrac56-x=\dfrac16$. Moving terms: $-x=\dfrac16-\dfrac56=-\dfrac46$, so $x=\dfrac23$.

So a) $x=-\dfrac32$; b) $x=\dfrac12$; c) $x=\dfrac23$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Comparing negative numbers like positive ones.**

**Common slip.** $-0.75>-0.7$ because $0.75>0.7$.

**Why?** The further a negative number is to the left of $O$, the smaller it is.

**Try this instead.** $-0.75<-0.7$.
:::

:::warning
**Adding numerators and denominators separately.**

**Common slip.** $\dfrac12+\dfrac13=\dfrac25$.

**Why?** $\dfrac25$ is smaller than $\dfrac12$, yet we have just added a positive number.

**Try this instead.** $\dfrac36+\dfrac26=\dfrac56$.
:::

:::warning
**Sign errors.**

**Common slip.** $(-2)^2=-4$, or $-2^2=4$.

**Why?** $(-2)^2$ squares the whole number $-2$, while $-2^2$ squares only $2$ and then takes the opposite.

**Try this instead.** $(-2)^2=4$ and $-2^2=-4$.
:::

:::warning
**Adding first, multiplying second.**

**Common slip.** $\dfrac12+\dfrac13\cdot\dfrac32=\dfrac56\cdot\dfrac32$.

**Why?** Without brackets, multiplication comes before addition.

**Try this instead.** $\dfrac12+\dfrac12=1$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Look closely at the brackets before you raise a negative number to a power. Which part of the expression are you actually squaring?

### Recall

:::exercise Recall
Calculate:

a) $\left(\dfrac35\right)^2$;

b) $\left(-\dfrac12\right)^5$;

c) $(-0.4)^2$;

d) $(-1)^{2027}$.

::hint
**Key idea.** $\left(\dfrac ab\right)^n=\dfrac{a^n}{b^n}$; a negative base gives a positive result for an even exponent and a negative result for an odd exponent.

**How to start**
1. In parts a and b, raise both the numerator and the denominator to the power.
2. In part d, is the exponent $2027$ even or odd?

::solution
a) $\left(\dfrac35\right)^2=\dfrac{3^2}{5^2}=\dfrac9{25}$.

b) The exponent $5$ is odd, so the result is negative: $\left(-\dfrac12\right)^5=\dfrac{(-1)^5}{2^5}=-\dfrac1{32}$.

c) The exponent $2$ is even, so the result is positive: $(-0.4)^2=0.4\cdot0.4=0.16$.

d) The exponent $2027$ is odd, so $(-1)^{2027}=-1$.

So the results are $\dfrac9{25}$, $-\dfrac1{32}$, $0.16$ and $-1$.
:::

:::exercise Recall
Calculate:

a) $-\dfrac23+\dfrac14$.

b) $\dfrac58-\dfrac7{12}$.

c) $-\dfrac7{10}-\dfrac1{15}$.

::hint
**Key idea.** Write over a common denominator, add or subtract the numerators, then simplify.

**How to start**
1. Lowest common denominator: a) $12$; b) $24$; c) $30$.
2. Add or subtract the numerators, then check whether the result simplifies.

::solution
a) The common denominator is $12$. We have $-\dfrac23+\dfrac14=-\dfrac8{12}+\dfrac3{12}=\dfrac{-8+3}{12}=-\dfrac5{12}$.

b) The common denominator is $24$. We have $\dfrac58-\dfrac7{12}=\dfrac{15}{24}-\dfrac{14}{24}=\dfrac1{24}$.

c) The common denominator is $30$. We have $-\dfrac7{10}-\dfrac1{15}=-\dfrac{21}{30}-\dfrac2{30}=-\dfrac{23}{30}$ (it does not simplify because $23$ is prime).

So a) $-\dfrac5{12}$; b) $\dfrac1{24}$; c) $-\dfrac{23}{30}$.
:::

### Understanding

:::exercise Understanding
Fill in $\in$ or $\notin$:

a) $0\ldots\mathbb{N}$.

b) $-7\ldots\mathbb{N}$.

c) $-7\ldots\mathbb{Z}$.

d) $\dfrac34\ldots\mathbb{Z}$.

e) $\dfrac{-6}{-3}\ldots\mathbb{Z}$.

f) $-1.5\ldots\mathbb{Q}$.

::hint
**Key idea.** $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}$; a number belongs to $\mathbb{Z}$ when it equals an integer.

**How to start**
1. In part e), work out $\dfrac{-6}{-3}$ before deciding.
2. In part f), write $-1.5$ as the fraction $\dfrac{-3}{2}$.

::solution
a) $0$ is a natural number, so $0\in\mathbb{N}$.

b) $-7$ is negative, so $-7\notin\mathbb{N}$.

c) $-7$ is an integer, so $-7\in\mathbb{Z}$.

d) $\dfrac34$ lies between $0$ and $1$, so it is not an integer: $\dfrac34\notin\mathbb{Z}$.

e) We have $\dfrac{-6}{-3}=2$, so $\dfrac{-6}{-3}\in\mathbb{Z}$.

f) We have $-1.5=\dfrac{-3}{2}$, so $-1.5\in\mathbb{Q}$.

So the symbols to fill in are $\in$; $\notin$; $\in$; $\notin$; $\in$; $\in$.

**Answer.** a) $\in$. b) $\notin$. c) $\in$. d) $\notin$. e) $\in$. f) $\in$.
:::

:::exercise Understanding
Calculate:

a) $\dfrac34-\dfrac12\cdot\dfrac23$.

b) $\dfrac12\div\left(-\dfrac14\right)+3$.

c) $\left(-\dfrac12\right)^3+\dfrac34\cdot\dfrac13$.

d) $\dfrac56-\left(\dfrac12\right)^2\div\dfrac32$.

::hint
**Key idea.** Powers first, then multiplication and division, then addition and subtraction.

**How to start**
1. Underline the operation to do first in each part.
2. d) Work out $\left(\dfrac12\right)^2=\dfrac14$ and divide by $\dfrac32$ before subtracting.

::solution
a) Multiply first: $\dfrac12\cdot\dfrac23=\dfrac13$. Subtract: $\dfrac34-\dfrac13=\dfrac9{12}-\dfrac4{12}=\dfrac5{12}$.

b) Divide first: $\dfrac12\div\left(-\dfrac14\right)=\dfrac12\cdot(-4)=-2$. Add: $-2+3=1$.

c) Power: $\left(-\dfrac12\right)^3=-\dfrac18$. Multiply: $\dfrac34\cdot\dfrac13=\dfrac14$. Add: $-\dfrac18+\dfrac28=\dfrac18$.

d) Power: $\left(\dfrac12\right)^2=\dfrac14$. Divide: $\dfrac14\div\dfrac32=\dfrac14\cdot\dfrac23=\dfrac16$. Subtract: $\dfrac56-\dfrac16=\dfrac46=\dfrac23$.

So the results are $\dfrac5{12}$; $1$; $\dfrac18$; $\dfrac23$.
:::

:::exercise Understanding
Each unit of a number line is divided into $6$ equal parts. The point $M$ lies to the right of the origin $O$, five parts from $O$; the point $N$ lies to the left of $O$, eight parts from $O$.

a) Which rational number does each of $M$ and $N$ show?

b) Between which two consecutive integers does $N$ lie?

::hint
**Key idea.** Each part has length $\dfrac16$ of a unit; points to the right of $O$ are positive, points to the left are negative.

**How to start**
1. $M$ is five parts from $O$, so it shows $\dfrac56$.
2. $N$ is eight parts to the left of $O$, so it shows $-\dfrac86$; simplify, then compare with $-1$ and $-2$ using the denominator $6$.

::solution
a) Each part has length $\dfrac16$. From $O$, count five equal steps to the right. Each step is one sixth of a unit, so $M$ represents $\dfrac56$.

The point $N$ is eight parts to the left of $O$, so $N$ shows $-\dfrac86=-\dfrac43$.

b) We have $-1=\dfrac{-6}{6}$, $-\dfrac43=\dfrac{-8}{6}$ and $-2=\dfrac{-12}{6}$. Since $-12<-8<-6$, we get $-2<-\dfrac43<-1$.

So $N$ shows $-\dfrac43$ and lies between the integers $-2$ and $-1$.

**Answer.** a) $M$: $\dfrac56$; $N$: $-\dfrac43$. b) Between $-2$ and $-1$.
:::

### Application

:::exercise Application
Suppose Hà reads a book over three days. On the first day she reads $\dfrac13$ of the pages, on the second day $\dfrac14$ of the pages, and on the third day the last $15$ pages. How many pages does the book have?

::hint
**Key idea.** The three parts she has read add up to the whole book.

**How to start**
1. Let $x$ be the number of pages and form $x-\dfrac13x-\dfrac14x=15$.
2. Work out $1-\dfrac13-\dfrac14$, then find $x$.

::solution
Let $x$ be the number of pages in the book. We have $x-\dfrac13x-\dfrac14x=15$, that is, $\left(1-\dfrac13-\dfrac14\right)x=15$.

Since $1-\dfrac13-\dfrac14=\dfrac{12-4-3}{12}=\dfrac5{12}$, we get $\dfrac5{12}x=15$, so $x=15\div\dfrac5{12}=15\cdot\dfrac{12}5=36$.

Check: $\dfrac13\cdot36=12$ pages, $\dfrac14\cdot36=9$ pages, and $12+9+15=36$.

So the book has $36$ pages.
:::

:::exercise Application
Suppose the morning temperature is $-\dfrac32\,^\circ\mathrm{C}$ and it rises by $\dfrac34\,^\circ\mathrm{C}$ every hour after that. After how many hours does it reach $3\,^\circ\mathrm{C}$?

::hint
**Key idea.** The temperature after $t$ hours is the starting temperature plus $t$ times the hourly rise.

**How to start**
1. Form the equality $-\dfrac32+\dfrac34\cdot t=3$.
2. Move $-\dfrac32$ to the right-hand side, then divide by $\dfrac34$.

::solution
After $t$ hours the temperature is $-\dfrac32+\dfrac34\cdot t$. We need $-\dfrac32+\dfrac34\cdot t=3$.

Moving terms: $\dfrac34\cdot t=3+\dfrac32=\dfrac92$. Hence $t=\dfrac92\div\dfrac34=\dfrac92\cdot\dfrac43=6$.

Check: $-\dfrac32+\dfrac34\cdot6=-\dfrac32+\dfrac92=3$.

So the temperature reaches $3\,^\circ\mathrm{C}$ after $6$ hours.
:::

:::exercise Application
Find the value of $A=\left(-\dfrac12\right)^3+\left(\dfrac23\right)^2$.

::hint
**Key idea.** Find each power first, then add the two rational numbers by writing them over a common denominator.

**How to start**
1. $\left(-\dfrac12\right)^3=-\dfrac18$ and $\left(\dfrac23\right)^2=\dfrac49$.
2. The common denominator of $8$ and $9$ is $72$.

::solution
We have $\left(-\dfrac12\right)^3=\dfrac{(-1)^3}{2^3}=-\dfrac18$ and $\left(\dfrac23\right)^2=\dfrac{2^2}{3^2}=\dfrac49$.

Writing both fractions over the common denominator $72$:

$$A=-\dfrac18+\dfrac49=-\dfrac{9}{72}+\dfrac{32}{72}=\dfrac{23}{72}.$$

So $A=\dfrac{23}{72}$.
:::

### Challenge

:::exercise Challenge
a) Prove that for every positive integer $n$ we have $\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$.

b) Calculate $S=\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\dfrac1{3\cdot4}+\dfrac1{4\cdot5}+\dfrac1{5\cdot6}$.

::hint
**Key idea.** Write the difference of two fractions over a common denominator; $x+(-x)=0$.

**How to start**
1. a) Write the right-hand side over the common denominator $n(n+1)$.
2. b) Write each term of $S$ as a difference of two fractions using part a), then cross out the pairs of opposites.

::solution
a) Write the right-hand side over the common denominator $n(n+1)$:
$$\dfrac1n-\dfrac1{n+1}=\dfrac{n+1}{n(n+1)}-\dfrac n{n(n+1)}=\dfrac{(n+1)-n}{n(n+1)}=\dfrac1{n(n+1)}.$$
This is exactly the left-hand side, so the identity is proved.

b) Applying part a) with $n=1$, $2$, $3$, $4$, $5$, we get
$$S=\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\left(\dfrac13-\dfrac14\right)+\left(\dfrac14-\dfrac15\right)+\left(\dfrac15-\dfrac16\right).$$

By the associative law and $x+(-x)=0$, the pairs $\dfrac12$, $\dfrac13$, $\dfrac14$, $\dfrac15$ cancel, so $S=1-\dfrac16=\dfrac56$.

So $S=\dfrac56$.
:::

:::exercise Challenge
Can you spot a way to add these fractions without finding a common denominator for all of them? Evaluate $S=\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{19\cdot20}$.

::hint
Try putting $\frac1k-\frac1{k+1}$ over a common denominator. What happens when you write out three consecutive terms?

::solution
Since $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$, the sum begins $(1-\frac12)+(\frac12-\frac13)+\dots$. Every intermediate fraction cancels with the next positive term. Only $S=1-\frac1{20}=\frac{19}{20}$ remains.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [The set of rational numbers](lesson:set-of-rational-numbers)
- [Adding, subtracting, multiplying and dividing rational numbers](lesson:rational-number-operations)
- [Natural-number powers of a rational number](lesson:powers-of-rational-numbers)
- [Order of operations. Moving terms across the equals sign](lesson:operations-and-transposition)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g7-rational-numbers) a go. If anything still feels shaky, a practice level below will help it settle.
