---
title: "Real numbers, square roots and absolute value"
slug: real-numbers-square-roots-and-absolute-value-grade-7
grade: 7
chapter: g7-real-numbers
description: "Explore real numbers, square roots and absolute value with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

One of the fractions $\dfrac9{15}$ and $\dfrac5{12}$ gives a terminating decimal. Can you tell which one without doing any long division?

Knowing a little about denominators is enough to answer without dividing. This guide extends rational numbers to irrational and real numbers, so that every point on the number line has a name.

## Key ideas

The absolute value $|x|$ measures the distance from $x$ to zero on the number line. If $x\ge0$, then $|x|=x$. If $x<0$, then $|x|=-x$.

:::definition Terminating and recurring decimals
- A decimal with a finite number of digits after the decimal point is a **terminating decimal**, such as $0.75$.
- A decimal with infinitely many digits after the decimal point, in which a group of digits repeats for ever, is a **recurring decimal**. The group of digits that repeats is called the **repeating block** (or period).

We write a bar over the repeating block: $\dfrac13=0.\overline{3}$, $\dfrac56=0.8\overline{3}$, $\dfrac17=0.\overline{142857}$. (Vietnamese books put the block in brackets instead, as in $0,(3)$.)
:::

:::theorem How to recognise the type
Let $\dfrac ab$ be a fraction in its simplest form with $b>0$.
- If $b$ has no prime factor other than $2$ and $5$, then $\dfrac ab$ is a terminating decimal.
- If $b$ has a prime factor other than $2$ and $5$, then $\dfrac ab$ is a recurring decimal.
:::

:::definition Irrational numbers
An **irrational number** is a number that can be written as a non-terminating, non-recurring decimal. The set of irrational numbers is written $\mathbb{I}$.
:::

:::definition Principal square root
The **principal square root** of a number $a\geq0$ is the number $x\geq0$ such that $x^2=a$. It is written $\sqrt a$.
:::

:::definition Real numbers
Rational numbers and irrational numbers together are called **real numbers**. The set of real numbers is written $\mathbb{R}$; the set of irrational numbers is written $\mathbb{I}$. We have
$$\mathbb{R}=\mathbb{Q}\cup\mathbb{I},\qquad \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad \mathbb{I}\subset\mathbb{R}.$$
:::

## Worked examples

### Example 1. Recognising rational and irrational decimals

Use this to tell recurring decimals apart from irrational ones.

:::example
Is each number rational or irrational?

a) $\dfrac79$.

b) $-0.\overline{12}$.

c) $0.2020020002\ldots$ (after each digit $2$, the number of $0$s goes up by one).

d) $2.5$.

**Key idea.** a terminating or recurring decimal is rational; a non-terminating, non-recurring decimal is irrational.

**How to start**
1. Decide which type of decimal each number is.
2. c) Look for a block of digits that repeats for ever.

**Solution**

a) $\dfrac79$ has the form of a fraction, so it is rational.

b) $-0.\overline{12}$ is a recurring decimal, so it is rational.

c) The number $0.2020020002\ldots$ is infinite, and the number of $0$s between the $2$s keeps growing, so there is no repeating block: it is irrational.

d) $2.5=\dfrac52$ is rational.

So a), b), d) are rational; c) is irrational.

**Answer.** a) rational; b) rational; c) irrational; d) rational.
:::

### Example 2. Locating square roots between consecutive integers

Placing a square root between two whole numbers only needs the square numbers on either side.

:::example
Find two consecutive integers such that each number below lies between them:

a) $\sqrt{20}$.

b) $\sqrt{50}$.

c) $-\sqrt{30}$.

**Key idea.** If $m^2<a<n^2$ ($m$, $n$ positive) then $m<\sqrt a<n$.

**How to start**
1. a) Find the two consecutive square numbers around $20$ ($16$ and $25$).
2. c) Find two integers around $\sqrt{30}$, then change signs and reverse the inequalities.

**Solution**

a) Since $16<20<25$, we have $4<\sqrt{20}<5$.

b) Since $49<50<64$, we have $7<\sqrt{50}<8$.

c) Since $25<30<36$, we have $5<\sqrt{30}<6$. Changing the sign of every part, we get $-6<-\sqrt{30}<-5$.

So a) $4$ and $5$; b) $7$ and $8$; c) $-6$ and $-5$.
:::

### Example 3. Will the decimal terminate or recur?

The denominator of a simplified fraction tells you whether its decimal terminates or recurs.

:::example
Without dividing, say which fractions are terminating decimals and which are recurring decimals:

a) $\dfrac7{20}$.

b) $\dfrac5{12}$.

c) $\dfrac9{15}$.

d) $\dfrac{11}8$.

**Solution**

We simplify each fraction, then factorise the denominator into primes.

a) The fraction $\dfrac7{20}$ is in its simplest form and $20=2^2\cdot5$ has only the prime factors $2$ and $5$, so it is a terminating decimal ($0.35$).

b) The fraction $\dfrac5{12}$ is in its simplest form and $12=2^2\cdot3$ has the prime factor $3$, so it is a recurring decimal ($0.41\overline{6}$).

c) We have $\dfrac9{15}=\dfrac35$, and the denominator $5$ has only the prime factor $5$, so it is a terminating decimal ($0.6$).

d) The fraction $\dfrac{11}8$ is in its simplest form and $8=2^3$, so it is a terminating decimal ($1.375$).

So the terminating ones are a), c), d); the recurring one is b).

**Answer.** a) terminating; b) recurring; c) terminating; d) terminating.
:::

### Example 4. Classifying a mixture of real numbers

When classifying numbers, work from the smallest set outwards so nothing ends up in the wrong place.

:::example
Which of these numbers are rational and which are irrational?

$-5$; $\dfrac23$; $0.25$; $\sqrt{16}$; $\sqrt7$; $0.\dot6$; $1.010010001\ldots$ (after each digit $1$, the number of $0$s grows by one).

**Solution**

For each number we ask whether it can be written as a fraction, or is an infinite non-recurring decimal.

The number $-5$ is an integer, $\dfrac23$ is a fraction, $0.25=\dfrac14$, and $\sqrt{16}=4$ (because $4^2=16$). These are rational.

The number $0.\dot6$ is an infinite recurring decimal (repeating block $6$), so it is rational.

The number $\sqrt7=2.6457\ldots$ is an infinite non-recurring decimal. The number $1.010010001\ldots$ is also infinite and non-recurring, because the run of $0$s between consecutive $1$s keeps growing. These two are irrational.

So the rational numbers are $-5$, $\dfrac23$, $0.25$, $\sqrt{16}$, $0.\dot6$; the irrational numbers are $\sqrt7$ and $1.010010001\ldots$; all of them are real numbers.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Looking at the denominator before simplifying.**

**Common slip.** $\dfrac9{15}$ has a denominator divisible by $3$, so it is a recurring decimal.

**Why?** We must simplify first.

**Try this instead.** $\dfrac9{15}=\dfrac35=0.6$ is a terminating decimal.
:::

:::warning
**Thinking every square root is irrational.**

**Common slip.** "$\sqrt{16}$ is irrational".

**Why?** $\sqrt{16}=4$ is an integer.

**Try this instead.** $\sqrt{16}$ is rational, while $\sqrt{17}$ is irrational.
:::

:::warning
**Giving a principal square root two values.**

**Common slip.** $\sqrt9=\pm3$.

**Why?** The principal square root is non-negative.

**Try this instead.** $\sqrt9=3$.
:::

:::warning
**Forgetting to reverse the inequality when taking opposites.**

**Common slip.** "$\sqrt7>2.6$, so $-\sqrt7>-2.6$".

**Why?** Taking opposites reverses the order.

**Try this instead.** $-\sqrt7<-2.6$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Cancel common factors first. A prime factor in the original denominator might disappear when you simplify the fraction.

### Recall

:::exercise Recall
Without dividing, say which fractions are terminating decimals: $\dfrac38$; $\dfrac7{15}$; $\dfrac9{12}$; $\dfrac{13}{40}$; $\dfrac5{18}$.

::hint
**Key idea.** Simplify the fraction, then look at the denominator: only the prime factors $2$ and $5$ means terminating.

**How to start**
1. Simplify $\dfrac9{12}$ before looking at the denominator.
2. Factorise the denominators $8,15,4,40,18$ into primes.

::solution
We have $\dfrac38$ with denominator $8=2^3$: terminating.

$\dfrac7{15}$ is in its simplest form, and $15=3\cdot5$ has the factor $3$: recurring.

$\dfrac9{12}=\dfrac34$, with denominator $4=2^2$: terminating.

$\dfrac{13}{40}$ is in its simplest form, and $40=2^3\cdot5$: terminating.

$\dfrac5{18}$ is in its simplest form, and $18=2\cdot3^2$ has the factor $3$: recurring.

So the terminating ones are $\dfrac38$, $\dfrac9{12}$, $\dfrac{13}{40}$.
:::

:::exercise Recall
Fill in the blank with $\in$, $\notin$ or $\subset$:

a) $-5\ ...\ \mathbb{Q}$.

b) $\sqrt2\ ...\ \mathbb{Q}$.

c) $\sqrt{25}\ ...\ \mathbb{Q}$.

d) $\pi\ ...\ \mathbb{I}$.

e) $\mathbb{Q}\ ...\ \mathbb{R}$.

::hint
**Key idea.** a rational number can be written as a fraction; $\in$ and $\notin$ link a number to a set, $\subset$ links two sets.

**How to start**
1. Work out $\sqrt{25}$ before deciding part c).
2. Part e) is about two sets.

::solution
a) $-5$ is an integer, and $-5=\dfrac{-5}{1}$, so $-5\in\mathbb{Q}$.

b) $\sqrt2=1.41421356\ldots$ is an infinite non-recurring decimal, so $\sqrt2\notin\mathbb{Q}$.

c) Since $5^2=25$, we have $\sqrt{25}=5$, so $\sqrt{25}\in\mathbb{Q}$.

d) $\pi=3.14159\ldots$ is irrational, so $\pi\in\mathbb{I}$.

e) Every rational number is a real number, so $\mathbb{Q}\subset\mathbb{R}$.

So a) $\in$; b) $\notin$; c) $\in$; d) $\in$; e) $\subset$.

**Answer.** a) $\in$; b) $\notin$; c) $\in$; d) $\in$; e) $\subset$.
:::

### Understanding

:::exercise Understanding
Write each fraction as a decimal (use the bar notation if needed):

a) $\dfrac38$.

b) $\dfrac49$.

c) $\dfrac5{11}$.

d) $\dfrac7{12}$.

::hint
**Key idea.** Divide the numerator by the denominator until the division terminates or a remainder repeats.

**How to start**
1. Use the denominator test to know in advance whether it terminates or recurs.
2. d) Notice that the digits $5$ and $8$ do not repeat; only the digit $3$ does.

::solution
To write a fraction as a decimal, we divide the numerator by the denominator.

a) $3\div8=0.375$. The division ends with remainder $0$, so this is a terminating decimal. (The denominator $8=2^3$ has only the prime factor $2$.)

b) We have $4\div9=0.444\ldots$ At every step the remainder is $4$, so the digit $4$ repeats forever. Hence
$$\frac49=0.\overline{4}.$$

c) We have $5\div11=0.4545\ldots$ After two steps the remainder returns to $5$, so the block $45$ repeats forever. Hence
$$\frac5{11}=0.\overline{45}.$$

d) We have $7\div12=0.58333\ldots$ After the digits $58$ the remainder repeats, so the digit $3$ repeats forever. Hence
$$\frac7{12}=0.58\overline{3}.$$

So $\dfrac38=0.375$; $\dfrac49=0.\overline{4}$; $\dfrac5{11}=0.\overline{45}$; $\dfrac7{12}=0.58\overline{3}$.
:::

:::exercise Understanding
Suppose $11$ m of cloth is cut into $7$ equal pieces. How long is each piece in metres? Round to the nearest centimetre.

::hint
**Key idea.** Each piece is $11\div7$ m long; $1$ m $=100$ cm, so rounding to the nearest cm means $2$ decimal places in metres.

**How to start**
1. Work out $11\div7$ to a few decimal places.
2. Look at the third decimal digit to round.

::solution
Each piece is $\dfrac{11}7$ m long. We have $11\div7=1.571428\ldots=1.\overline{571428}$.

The third decimal digit is $1$, less than $5$, so we round down: $1.57$ m.

So each piece is about $1.57$ m long, that is, $157$ cm.

**Answer.** $\approx1.57$ m.
:::

:::exercise Understanding
Arrange $-1.5$, $\sqrt2$, $-\sqrt3$, $1.4$, $0$ in increasing order.

::hint
**Key idea.** Negative numbers are less than $0$, and $0$ is less than positive numbers; compare $1.5^2$ with $3$ and $1.4^2$ with $2$.

**How to start**
1. Split into negatives ($-1.5$, $-\sqrt3$) and positives ($\sqrt2$, $1.4$).
2. Compare $\sqrt3$ with $1.5$, then reverse the inequality.

::solution
$1.5^2=2.25<3$, so $1.5<\sqrt3$, hence $-\sqrt3<-1.5$.

$1.4^2=1.96<2$, so $1.4<\sqrt2$.

So among the negatives $-\sqrt3<-1.5$, and among the positives $1.4<\sqrt2$.

So $-\sqrt3<-1.5<0<1.4<\sqrt2$.

**Answer.** $-\sqrt3,\ -1.5,\ 0,\ 1.4,\ \sqrt2$.
:::

### Application

:::exercise Application
Find the real number $x$ such that:

a) $x^2=2.25$.

b) $3x^2-12=0$.

c) $x^2=-9$.

::hint
**Key idea.** The square of a real number is always greater than or equal to $0$; $x^2=k$ ($k>0$) gives two numbers $x=\pm\sqrt k$.

**How to start**
1. b) Move terms and divide by $3$ to get $x^2=4$.
2. c) Ask: is there any real number whose square is negative?

::solution
a) We have $x^2=2.25\Leftrightarrow x=\sqrt{2.25}$ or $x=-\sqrt{2.25}$, that is $x=1.5$ or $x=-1.5$.

b) We have $3x^2-12=0\Leftrightarrow3x^2=12\Leftrightarrow x^2=4\Leftrightarrow x=2$ or $x=-2$.

c) The square of every real number is non-negative, and $-9<0$, so no real number $x$ satisfies $x^2=-9$.

So a) $x=\pm1.5$; b) $x=\pm2$; c) no real number $x$.

**Answer.** a) $x=1.5$, $x=-1.5$; b) $x=2$, $x=-2$; c) none.
:::

:::exercise Application
Find $x\geq0$ such that:

a) $\sqrt x=12$.

b) $\sqrt x+3=7$.

c) $\sqrt x-\dfrac12=\dfrac32$.

::hint
**Key idea.** If $\sqrt x=k$ ($k\geq0$) then $x=k^2$; use moving terms across the equals sign to find $\sqrt x$ first.

**How to start**
1. b), c) Move the known term to the right-hand side to get $\sqrt x=\ldots$.
2. Square the result to find $x$.

::solution
a) $\sqrt x=12$, so $x=12^2=144$.

b) Moving terms: $\sqrt x=7-3=4$, so $x=4^2=16$.

c) Moving terms: $\sqrt x=\dfrac32+\dfrac12=2$, so $x=2^2=4$.

So a) $x=144$; b) $x=16$; c) $x=4$.
:::

:::exercise Application
Suppose a bicycle wheel has diameter $0.65$ m. Its circumference is $0.65\pi$ (m). Taking $\pi\approx3.14$, find the distance the bicycle travels when the wheel turns $100$ times (give your answer to the nearest metre).

::hint
**Key idea.** In one turn the wheel covers its circumference; $\pi$ is irrational, so we use an approximation.

**How to start**
1. Work out the circumference using $\pi\approx3.14$.
2. Multiply by $100$ and round.

::solution
The circumference is $0.65\cdot\pi\approx0.65\cdot3.14=2.041$ (m).

The distance after $100$ turns is $2.041\cdot100=204.1$ (m), which is $204$ m to the nearest metre.

So the bicycle travels about $204$ m.
:::

### Challenge

:::exercise Challenge
a) Show that $1.41<\sqrt2<1.42$.

b) Give a rational number and an irrational number, other than $\sqrt2$, that both lie between $1.41$ and $1.42$.

::hint
**Key idea.** Compare $1.41^2$ and $1.42^2$ with $2$; an irrational number can be built from an infinite decimal with a pattern that never repeats.

**How to start**
1. a) Work out $1.41^2$ and $1.42^2$.
2. b) Rational: choose a terminating decimal such as $1.415$. Irrational: start with $1.41$ and add digits in a pattern that never repeats.

::solution
a) $1.41^2=1.9881<2$, so $1.41<\sqrt2$. We have $1.42^2=2.0164>2$, so $\sqrt2<1.42$.

So $1.41<\sqrt2<1.42$.

b) The number $1.415$ is rational and $1.41<1.415<1.42$.

The number $1.41010010001\ldots$ (the run of $0$s between consecutive $1$s keeps growing) is an infinite non-recurring decimal, so it is irrational, and $1.41<1.41010010001\ldots<1.42$.

So we can choose $1.415$ and $1.41010010001\ldots$.
:::

:::exercise Challenge
Which real numbers $x$ satisfy both $\lvert x-\sqrt{49}\rvert=\sqrt{25}$ and $\lvert x\rvert>5$?

::hint
Mark 7 on a number line. Which two points are five units away, and which satisfy the second condition?

::solution
The equation simplifies to $\lvert x-7\rvert=5$, giving $x=2$ or $x=12$. The distance from 2 to zero is only 2, so it fails the inequality. The only solution is $x=12$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Introducing recurring decimals. Irrational numbers. Principal square roots](lesson:recurring-decimals)
- [The set of real numbers](lesson:set-of-real-numbers)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g7-real-numbers) a go. If anything still feels shaky, a practice level below will help it settle.
