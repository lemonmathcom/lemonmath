---
title: "Divisibility, primes, HCF and LCM"
slug: divisibility-primes-hcf-and-lcm-grade-6
grade: 6
chapter: g6-divisibility
description: "Review Grade 6 maths with 4 worked examples and 10 practice problems with hints and solutions. Small primes govern how large numbers fit together. Explore the secret of equal sharing."
---

## Getting started

Small primes govern how large numbers fit together. Explore the secret of equal sharing.

**Check your thinking.** Write down a first step for each example before reading the method. If you choose a different route, test your result against the original information. In the practice section, open a hint once you can say where you got stuck.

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

## Four worked problems

### Problem 1. Divisibility and its properties. Divisibility rules

:::example
Among $1827$; $5142$; $7305$; $2468$, which are divisible by $3$? which are divisible by $9$?

**What you need:** work out the sum of the digits.

**Steps:**
1. Find the digit sum of each number.
2. Check whether it is divisible by $3$ and by $9$.

**Solution**

$1827$: $1+8+2+7=18$, divisible by $3$ and $9$. $5142$: sum $12$, divisible by $3$, not by $9$. $7305$: sum $15$, divisible by $3$, not by $9$. $2468$: sum $20$, not divisible by $3$ or $9$.

**Answer.** Divisible by $3$: $1827$, $5142$, $7305$; divisible by $9$: $1827$.
:::

### Problem 2. Prime numbers

:::example
Given $100=2^2\cdot5^2$, list all the factors of $100$.

**What you need:** each factor is a power of $2$ times a power of $5$.

**Steps:**
1. The power of $2$ can be $1$, $2$ or $4$; the power of $5$ can be $1$, $5$ or $25$.
2. Make a $3\times3$ multiplication table.

**Solution**

Each factor of $100$ is (one of $1$, $2$, $4$) times (one of $1$, $5$, $25$).

Multiplying in turn, we get the factors $1$; $5$; $25$; $2$; $10$; $50$; $4$; $20$; $100$.

So $100$ has $9$ factors: $1$; $2$; $4$; $5$; $10$; $20$; $25$; $50$; $100$.

**Answer.** $1$; $2$; $4$; $5$; $10$; $20$; $25$; $50$; $100$.
:::

### Problem 3. Common factors. Highest common factor

:::example
Find $\text{HCF}(36,60,84)$, then the set of common factors of the three numbers.

**What you need:** the common factors are the factors of the HCF.

**Steps:**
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

### Problem 4. Common multiples. Lowest common multiple

:::example
Find $\text{LCM}(10,12,15)$, then write the common multiples of the three numbers that are less than $200$.

**What you need:** the common multiples are the multiples of the LCM.

**Steps:**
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

:::warning
**Thinking $0$ is not a multiple.** **Incorrect** $0$ is not a multiple of $7$. **Why?** $0=7\times0$. **Correction** $0$ is a multiple of every non-zero number.
:::

:::warning
**Thinking $1$ is prime.** **Incorrect** "The primes below $10$ are $1$, $2$, $3$, $5$, $7$." **Why?** $1$ has only one factor. **Correction** $2$, $3$, $5$, $7$.
:::

:::warning
**Including primes that are not shared.** **Incorrect** $\text{HCF}(48,72,120)=2^3\cdot3\cdot5=120$. **Why?** The prime $5$ is not in $48$ or $72$. **Correction** $2^3\cdot3=24$.
:::

:::warning
**Mixing up the LCM and the HCF.** **Incorrect** $\text{LCM}(12,18)=6$. **Why?** $6$ is smaller than $12$, so it cannot be a multiple of $12$. **Correction** $\text{LCM}(12,18)=36$.
:::

## Practice at four levels

### Recall

:::exercise Recall
Write the set $\text{D}(20)$ and the set of multiples of $5$ that are less than $30$.

::hint
**What you need:** a divisor of $20$ is a number that divides $20$ exactly; a multiple of $5$ is $5\times q$.

**Steps:**
1. Find the pairs of factors with product $20$.
2. List $0$, $5$, $10$, ... until you reach $30$.

::solution
$\text{D}(20)=\{1,2,4,5,10,20\}$. The multiples of $5$ less than $30$ are $\{0,5,10,15,20,25\}$.

**Answer.** $\text{D}(20)=\{1,2,4,5,10,20\}$; $\{0,5,10,15,20,25\}$.
:::

:::exercise Recall
Which of the numbers $2$; $15$; $23$; $27$; $31$; $49$ are prime?

::hint
**What you need:** a prime has only two factors, $1$ and itself.

**Steps:**
1. Use the tests for $3$ and $5$ to rule numbers out quickly.
2. For the rest, try dividing by $7$.

::solution
We have $15=3\cdot5$; $27=3\cdot9$; $49=7\cdot7$. So $15$, $27$ and $49$ are composite.

The numbers $2$, $23$ and $31$ have only two factors, $1$ and themselves.

So the primes are $2$; $23$; $31$.

**Answer.** $2$; $23$; $31$.
:::

### Understanding

:::exercise Understanding
Find $\text{CF}(12,18)$ by listing factors, then give $\text{HCF}(12,18)$.

::hint
**What you need:** a common factor appears in both sets of factors.

**Steps:**
1. Write $\text{F}(12)$ and $\text{F}(18)$.
2. Pick the shared numbers, then take the largest.

::solution
We have $\text{F}(12)=\{1;2;3;4;6;12\}$ and $\text{F}(18)=\{1;2;3;6;9;18\}$.

The numbers in both sets are $1$, $2$, $3$, $6$.

So $\text{CF}(12,18)=\{1;2;3;6\}$ and $\text{HCF}(12,18)=6$.

**Answer.** $\text{CF}(12,18)=\{1;2;3;6\}$; $\text{HCF}(12,18)=6$.
:::

:::exercise Understanding
Find the LCM of:

a) $15$ and $20$;

b) $28$ and $42$.

::hint
**What you need:** take all the primes, shared and unshared, each with its largest power.

**Steps:**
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
$36$ students line up in equal rows, with at least $2$ students in each row and at least $2$ rows. In how many ways can they line up?

::hint
**What you need:** the number of students per row is a divisor of $36$; with at least $2$ rows, each row has at most $18$ students.

**Steps:**
1. What is given? What is asked?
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
**What you need:** use the LCM of the denominators as the common denominator.

**Steps:**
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

**Answer.** a) $\dfrac{19}{24}$; b) $\dfrac{13}{30}$.
:::

:::exercise Application
A display team has $48$ boys and $60$ girls. The teacher wants to line them up in columns, each column with the same number of boys and the same number of girls. What is the greatest number of columns? How many boys and girls are then in each column?

::hint
**What you need:** the number of columns is a common factor of $48$ and $60$; "the greatest" leads to the HCF.

**Steps:**
1. Call the number of columns $h$ and say what it must satisfy.
2. Find $\text{HCF}(48,60)$, then the numbers of boys and girls per column.

::solution
Let the number of columns be $h$. Since the boys and the girls are shared equally among the columns, $h$ is a common factor of $48$ and $60$. We want the largest $h$, so $h=\text{HCF}(48,60)$.

We have $48=2^4\cdot3$ and $60=2^2\cdot3\cdot5$.

So $\text{HCF}(48,60)=2^2\cdot3=12$, that is $h=12$.

Each column has $48\div12=4$ (boys) and $60\div12=5$ (girls).

So there can be at most $12$ columns, each with $4$ boys and $5$ girls.

**Answer.** $12$ columns; each with $4$ boys and $5$ girls.
:::

:::exercise Application
Using the three digits $0$, $4$, $5$, each exactly once, form three-digit numbers. Which of them are divisible by $5$? Are those numbers divisible by $9$?

::hint
**What you need:** the hundreds digit is not $0$; a number divisible by $5$ ends in $0$ or $5$.

**Steps:**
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
**What you need:** the sum of two odd numbers is even; $2$ is the only even prime.

**Steps:**
1. Since $31$ is odd, one of the two numbers must be even.
2. Which prime is even? Find the other number and check it.

::solution
If both numbers were odd, their sum would be even, but $31$ is odd.

So one of the two numbers is even. The only even prime is $2$.

Then the other number is $31-2=29$, and $29$ is prime.

So the two numbers are $2$ and $29$.

**Answer.** $2$ and $29$.
:::

:::exercise Challenge
Find the smallest integer above 200 leaving remainder 5 when divided by 12, 18 and 30.
::hint
Subtract 5 and seek common multiples.
::solution
Factor $12=2^2\cdot3$, $18=2\cdot3^2$ and $30=2\cdot3\cdot5$. Take the highest power of each prime.

LCM is 180. Candidates are $180k+5$. Since 185 is too small, the answer is 365. Check: $365-5=360$ is divisible by all three.
:::

## Keep learning

Choose the lesson that covers the step you want to revisit. This guide adapts and extends examples and exercises from the following Lemonmath lessons.

- [Divisibility and its properties. Divisibility rules](lesson:divisibility-and-properties)
- [Prime numbers](lesson:prime-numbers)
- [Common factors. Highest common factor](lesson:highest-common-factor)
- [Common multiples. Lowest common multiple](lesson:lowest-common-multiple)

Take the [chapter review test](review:g6-divisibility), then choose a practice level below.
