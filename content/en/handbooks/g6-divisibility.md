---
title: "Divisibility, primes, HCF and LCM"
slug: divisibility-primes-hcf-and-lcm-grade-6
grade: 6
chapter: g6-divisibility
description: "Explore divisibility, primes, HCF and LCM with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 6."
---

## Getting started

How many ways can 36 pupils line up in equal rows? You need at least two rows, with at least two pupils in each. Try listing the possibilities in pairs.

Listing the possibilities in pairs is really a hunt for factors, and that is exactly what this chapter is about. This guide covers divisibility rules, primes, common factors and common multiples, the tools that let you reason quickly instead of testing every case.

## Key ideas

:::theorem Divisible, divisor and multiple
Let $a$ and $b$ be natural numbers with $b\ne0$. If there is a natural number $q$ with $a=b\times q$, we say $a$ is **divisible by** $b$, written $a\vdots b$. Then $b$ is a **divisor** of $a$ and $a$ is a **multiple** of $b$. If $a$ is not divisible by $b$ we write $a\not\vdots b$.

The set of divisors of $a$ is written $\text{D}(a)$. The set of multiples of $b$ is written $\text{M}(b)$.
:::

:::theorem Divisibility rules for $2$ and $5$
- A number is divisible by $2$ when its last digit is $0$, $2$, $4$, $6$ or $8$ (an even number).
- A number is divisible by $5$ when its last digit is $0$ or $5$.
:::

:::theorem Divisibility rules for $3$ and $9$
- A number is divisible by $3$ when the sum of its digits is divisible by $3$.
- A number is divisible by $9$ when the sum of its digits is divisible by $9$.
- A number divisible by $9$ is divisible by $3$.
:::

:::definition Prime number, composite number
- A **prime number** is a natural number greater than $1$ whose only factors are $1$ and itself.
- A **composite number** is a natural number greater than $1$ with more than two factors.
:::

:::definition Prime factorisation
To write a natural number greater than $1$ as a product of prime factors (its prime factorisation) means to write it as a product of primes. Equal factors are written as powers.
:::

:::theorem Rule for the HCF
To find the HCF of two or more numbers greater than $1$:
1. Write each number as a product of prime factors.
2. Pick out the **shared** prime factors.
3. Multiply the chosen primes, each with its **smallest power**. The product is the HCF.
:::

:::theorem Rule for the LCM
To find the LCM of two or more numbers greater than $1$:
1. Write each number as a product of prime factors.
2. Pick out **all** the primes, shared and unshared.
3. Multiply the chosen primes, each with its **largest power**. The product is the LCM.
:::

## Worked examples

### Example 1. Testing divisibility by 3 and 9

Divisibility tests let you answer quickly without dividing, which really helps with large numbers.

:::example
Among $1827$; $5142$; $7305$; $2468$, which are divisible by $3$? Which are divisible by $9$?

**Key idea.** Work out the sum of the digits.

**How to start**
1. Find the digit sum of each number.
2. Check whether it is divisible by $3$ and by $9$.

**Solution**

$1827$: $1+8+2+7=18$, divisible by $3$ and $9$. $5142$: sum $12$, divisible by $3$, not by $9$. $7305$: sum $15$, divisible by $3$, not by $9$. $2468$: sum $20$, not divisible by $3$ or $9$.

**Answer.** Divisible by $3$: $1827$, $5142$, $7305$; divisible by $9$: $1827$.
:::

### Example 2. Finding every factor of 100

Use this when you need to list every factor of a number without missing any.

:::example
Given $100=2^2\cdot5^2$, list all the factors of $100$.

**Key idea.** Each factor is a power of $2$ times a power of $5$.

**How to start**
1. The power of $2$ can be $1$, $2$ or $4$; the power of $5$ can be $1$, $5$ or $25$.
2. Make a $3\times3$ multiplication table.

**Solution**

Each factor of $100$ is (one of $1$, $2$, $4$) times (one of $1$, $5$, $25$).

Multiplying in turn, we get the factors $1$; $5$; $25$; $2$; $10$; $50$; $4$; $20$; $100$.

So $100$ has $9$ factors: $1$; $2$; $4$; $5$; $10$; $20$; $25$; $50$; $100$.
:::

### Example 3. Using the HCF to list common factors

When a question asks you to split several groups into equal parts, the HCF is often the key.

:::example
Find $\text{HCF}(36,60,84)$, then the set of common factors of the three numbers.

**Key idea.** The common factors are the factors of the HCF.

**How to start**
1. Write the three numbers as products of primes.
2. Find the HCF, then list its factors.

**Solution**

We have $36=2^2\cdot3^2$, $60=2^2\cdot3\cdot5$ and $84=2^2\cdot3\cdot7$.

The shared primes are $2$ (smallest power $2$) and $3$ (smallest power $1$).

So $\text{HCF}(36,60,84)=2^2\cdot3=12$.

The common factors are the factors of $12$: $1$; $2$; $3$; $4$; $6$; $12$.

So $\text{CF}(36,60,84)=\{1;2;3;4;6;12\}$.

**Answer.** $\text{HCF}=12$; $\text{CF}=\{1;2;3;4;6;12\}$.
:::

### Example 4. Generating common multiples from the LCM

The LCM comes up when two things repeat on different cycles and you want to know when they line up.

:::example
Find $\text{LCM}(10,12,15)$, then write the common multiples of the three numbers that are less than $200$.

**Key idea.** The common multiples are the multiples of the LCM.

**How to start**
1. Write the three numbers as products of primes and find the LCM.
2. Multiply the LCM by $0$, $1$, $2$, … until you pass $200$.

**Solution**

We have $10=2\cdot5$, $12=2^2\cdot3$ and $15=3\cdot5$.

All the primes are $2$, $3$, $5$, with largest powers $2$, $1$, $1$.

So $\text{LCM}(10,12,15)=2^2\cdot3\cdot5=60$.

The multiples of $60$ less than $200$ are $0$; $60$; $120$; $180$.

So $\text{LCM}(10,12,15)=60$, and the common multiples less than $200$ are $0$; $60$; $120$; $180$.

**Answer.** $\text{LCM}=60$; $0$; $60$; $120$; $180$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Thinking $0$ is not a multiple.**

**Common slip.** $0$ is not a multiple of $7$.

**Why?** $0=7\times0$.

**Try this instead.** $0$ is a multiple of every non-zero number.
:::

:::warning
**Thinking $1$ is prime.**

**Common slip.** "The primes below $10$ are $1$, $2$, $3$, $5$, $7$."

**Why?** $1$ has only one factor.

**Try this instead.** $2$, $3$, $5$, $7$.
:::

:::warning
**Including primes that are not shared.**

**Common slip.** $\text{HCF}(48,72,120)=2^3\cdot3\cdot5=120$.

**Why?** The prime $5$ is not in $48$ or $72$.

**Try this instead.** $2^3\cdot3=24$.
:::

:::warning
**Mixing up the LCM and the HCF.**

**Common slip.** $\text{LCM}(12,18)=6$.

**Why?** $6$ is smaller than $12$, so it cannot be a multiple of $12$.

**Try this instead.** $\text{LCM}(12,18)=36$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Multiply the factors back together to check that you recover the original number. If you’re looking for a prime factorisation, is every factor on your list prime?

### Recall

:::exercise Recall
Write the set $\text{D}(20)$ and the set of multiples of $5$ that are less than $30$.

::hint
**Key idea.** a divisor of $20$ is a number that divides $20$ exactly; a multiple of $5$ is $5\times q$.

**How to start**
1. Find the pairs of factors with product $20$.
2. List $0$, $5$, $10$, ... until you reach $30$.

::solution
$\text{D}(20)=\{1,2,4,5,10,20\}$. The multiples of $5$ less than $30$ are $\{0,5,10,15,20,25\}$.

**Answer.** $\text{D}(20)=\{1,2,4,5,10,20\}$; $\{0,5,10,15,20,25\}$.
:::

:::exercise Recall
Which of the numbers $2$; $15$; $23$; $27$; $31$; $49$ are prime?

::hint
**Key idea.** a prime has only two factors, $1$ and itself.

**How to start**
1. Use the tests for $3$ and $5$ to rule numbers out quickly.
2. For the rest, try dividing by $7$.

::solution
We have $15=3\cdot5$; $27=3\cdot9$; $49=7\cdot7$. So $15$, $27$ and $49$ are composite.

The numbers $2$, $23$ and $31$ have only two factors, $1$ and themselves.

So the primes are $2$; $23$; $31$.
:::

### Understanding

:::exercise Understanding
Find $\text{CF}(12,18)$ by listing factors, then give $\text{HCF}(12,18)$.

::hint
**Key idea.** a common factor appears in both sets of factors.

**How to start**
1. Write $\text{D}(12)$ and $\text{D}(18)$.
2. Pick the shared numbers, then take the largest.

::solution
We have $\text{D}(12)=\{1;2;3;4;6;12\}$ and $\text{D}(18)=\{1;2;3;6;9;18\}$.

The numbers in both sets are $1$, $2$, $3$, $6$.

So $\text{CF}(12,18)=\{1;2;3;6\}$ and $\text{HCF}(12,18)=6$.
:::

:::exercise Understanding
Find the LCM of:

a) $15$ and $20$;

b) $28$ and $42$.

::hint
**Key idea.** Take all the primes, shared and unshared, each with its largest power.

**How to start**
1. Write each number as a product of primes.
2. Multiply the chosen primes.

::solution
a) We have $15=3\cdot5$ and $20=2^2\cdot5$.

All the primes are $2$, $3$, $5$, with largest powers $2$, $1$, $1$.

So $\text{LCM}(15,20)=2^2\cdot3\cdot5=60$.

b) We have $28=2^2\cdot7$ and $42=2\cdot3\cdot7$.

All the primes are $2$, $3$, $7$, with largest powers $2$, $1$, $1$.

So $\text{LCM}(28,42)=2^2\cdot3\cdot7=84$.

Therefore $\text{LCM}(15,20)=60$ and $\text{LCM}(28,42)=84$.

**Answer.** a) $60$; b) $84$.
:::

:::exercise Understanding
$36$ students line up in equal rows, with at least $2$ students in each row and at least $2$ rows. How many different row lengths are possible?

::hint
**Key idea.** The number of students per row is a divisor of $36$; with at least $2$ rows, each row has at most $18$ students.

**How to start**
1. List the facts you know and underline what you need to find.
2. Find $\text{D}(36)$.
3. Keep the divisors from $2$ to $18$.

::solution
$\text{D}(36)=\{1,2,3,4,6,9,12,18,36\}$. The number per row is in $\{2,3,4,6,9,12,18\}$, so there are $7$ ways.

**Answer.** $7$ ways.
:::

### Application

:::exercise Application
Using the LCM of the denominators as the common denominator, work out:

a) $\dfrac{3}{8}+\dfrac{5}{12}$;

b) $\dfrac{7}{10}-\dfrac{4}{15}$.

::hint
**Key idea.** Use the LCM of the denominators as the common denominator.

**How to start**
1. Find the LCM of the two denominators.
2. Find the multiplier for each denominator, rewrite the fractions, then add or subtract the numerators.

::solution
a) We have $8=2^3$ and $12=2^2\cdot3$, so $\text{LCM}(8,12)=2^3\cdot3=24$.

Since $24\div8=3$ and $24\div12=2$, we get
$$\dfrac{3}{8}+\dfrac{5}{12}=\dfrac{9}{24}+\dfrac{10}{24}=\dfrac{19}{24}.$$

b) We have $10=2\cdot5$ and $15=3\cdot5$, so $\text{LCM}(10,15)=2\cdot3\cdot5=30$.

Since $30\div10=3$ and $30\div15=2$, we get
$$\dfrac{7}{10}-\dfrac{4}{15}=\dfrac{21}{30}-\dfrac{8}{30}=\dfrac{13}{30}.$$

So the results are $\dfrac{19}{24}$ and $\dfrac{13}{30}$.
:::

:::exercise Application
A display team has $48$ boys and $60$ girls. The teacher wants to line them up in columns, each column with the same number of boys and the same number of girls. What is the greatest number of columns? How many boys and girls are then in each column?

::hint
**Key idea.** The number of columns is a common factor of $48$ and $60$; "the greatest" leads to the HCF.

**How to start**
1. Call the number of columns $h$ and say what it must satisfy.
2. Find $\text{HCF}(48,60)$, then the numbers of boys and girls per column.

::solution
Let the number of columns be $h$. Since the boys and the girls are shared equally among the columns, $h$ is a common factor of $48$ and $60$. We want the largest $h$, so $h=\text{HCF}(48,60)$.

We have $48=2^4\cdot3$ and $60=2^2\cdot3\cdot5$.

So $\text{HCF}(48,60)=2^2\cdot3=12$, that is $h=12$.

Each column has $48\div12=4$ boys and $60\div12=5$ girls.

So there can be at most $12$ columns, each with $4$ boys and $5$ girls.
:::

:::exercise Application
Using the three digits $0$, $4$, $5$, each exactly once, form three-digit numbers. Which of them are divisible by $5$? Are those numbers divisible by $9$?

::hint
**Key idea.** The hundreds digit is not $0$; a number divisible by $5$ ends in $0$ or $5$.

**How to start**
1. List the three-digit numbers.
2. Choose those ending in $0$ or $5$.
3. Look at the digit sum.

::solution
The numbers formed are $405$, $450$, $504$, $540$. Divisible by $5$: $405$, $450$, $540$ ($504$ ends in $4$, so it is not). Every number has digit sum $4+0+5=9$, so all of them are divisible by $9$.

**Answer.** $405$, $450$, $540$; yes, all are divisible by $9$.
:::

### Challenge

:::exercise Challenge
The sum of two prime numbers is $31$. Find the two numbers.

::hint
**Key idea.** The sum of two odd numbers is even; $2$ is the only even prime.

**How to start**
1. Since $31$ is odd, one of the two numbers must be even.
2. Which prime is even? Find the other number and check it.

::solution
If both numbers were odd, their sum would be even, but $31$ is odd.

So one of the two numbers is even. The only even prime is $2$.

Then the other number is $31-2=29$, and $29$ is prime.

So the two numbers are $2$ and $29$.
:::

:::exercise Challenge
A number leaves a remainder of 5 when divided by each of 12, 18 and 30. What is the smallest such integer greater than 200?

::hint
Subtract 5 first. Which three numbers must divide the result exactly?

::solution
The least common multiple of 12, 18 and 30 is 180. Add 5 to each positive multiple of 180 in turn. The first result, 185, is too small. The next is **365**, and subtracting 5 gives 360, a multiple of all three divisors.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Divisibility and its properties. Divisibility rules](lesson:divisibility-and-properties)
- [Prime numbers](lesson:prime-numbers)
- [Common factors. Highest common factor](lesson:highest-common-factor)
- [Common multiples. Lowest common multiple](lesson:lowest-common-multiple)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g6-divisibility) a go. If anything still feels shaky, a practice level below will help it settle.
