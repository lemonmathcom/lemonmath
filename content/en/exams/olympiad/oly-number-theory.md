---
title: "Number theory: divisibility, remainders and last digits"
description: "Competition number theory: prime factorisation, counting divisors, HCF and LCM, remainders, divisibility tests and the cycles of last digits."
minutes: 45
---

:::goals
- Use prime factorisation to count divisors and to make a number into a perfect square.
- Find the HCF and LCM of two numbers and use them in word problems.
- Work with remainders: add and multiply them, and spot when a power leaves remainder $1$.
- Find the last digit of a large power from its cycle.
:::

What is the last digit of $7^{2026}$? No calculator can show you a number with more than 1700 digits, yet the answer takes about a minute by hand. Questions like this appear on almost every UKMT and AMC paper, because they reward noticing a pattern rather than grinding through arithmetic. Number theory is the study of whole numbers: how they divide, what they leave over, how they repeat. Its tools are few and simple, and once you have them, many "impossible" questions become friendly.

## Prime factorisation and divisors

Every whole number greater than $1$ can be written as a product of primes in exactly one way (apart from the order). This factorisation is like a fingerprint: it tells you almost everything about the number.

:::theorem Counting divisors
If $n=p^a q^b r^c\cdots$, where $p, q, r, \ldots$ are different primes, then $n$ has
$$(a+1)(b+1)(c+1)\cdots$$
positive divisors.
:::

Why? A divisor of $n$ uses the prime $p$ between $0$ and $a$ times: that is $a+1$ choices. It uses $q$ between $0$ and $b$ times: $b+1$ choices, and so on. Each combination of choices gives a different divisor.

:::example How many divisors?
How many positive divisors does $720$ have?

**Solution.** We have $720=16\times45=2^4\times3^2\times5$.

A divisor is $2^x3^y5^z$ with $0\le x\le4$, $0\le y\le2$, $0\le z\le1$.

So the number of divisors is $(4+1)(2+1)(1+1)=5\times3\times2=30$.
:::

A number is a **perfect square** exactly when every exponent in its prime factorisation is even, and a **perfect cube** when every exponent is a multiple of $3$.

:::example Making a perfect square
Find the smallest positive integer $n$ such that $360n$ is a perfect square.

**Solution.** We have $360=2^3\times3^2\times5$.

The exponents of $2$ and $5$ are odd, so $n$ must contain at least one more $2$ and one more $5$.

So the smallest $n$ is $2\times5=10$, and indeed $3600=60^2$.
:::

## HCF and LCM

The **highest common factor** (HCF) of two numbers uses the smaller power of each prime; the **lowest common multiple** (LCM) uses the larger power. For example $12=2^2\times3$ and $18=2\times3^2$, so $\text{HCF}=2\times3=6$ and $\text{LCM}=2^2\times3^2=36$. Notice that $6\times36=12\times18$: in general $\text{HCF}(a,b)\times\text{LCM}(a,b)=ab$.

:::example Two lighthouses
One lighthouse flashes every $12$ seconds and another every $18$ seconds. They flash together at midnight. After how many seconds do they next flash together?

**Solution.** They flash together at a time that is a multiple of both $12$ and $18$.

The first such time after midnight is $\text{LCM}(12,18)=36$.

So they next flash together after $36$ seconds.
:::

## Remainders and divisibility tests

Two numbers that leave the same remainder when divided by $m$ behave the same way in sums and products. We write $a\equiv b \pmod m$ ("$a$ is congruent to $b$ modulo $m$"). Think of a clock with $m$ hours: $7$, $14$ and $21$ all land on $0$ on a $7$-hour clock.

:::theorem Working with remainders
If $a\equiv b$ and $c\equiv d \pmod m$, then
$$a+c\equiv b+d,\qquad ac\equiv bd,\qquad a^k\equiv b^k \pmod m.$$
:::

:::diagram A clock with 7 hours: every whole number lands on its remainder when divided by 7
alt: A circle with the numbers 0 to 6 placed around it like the hours of a clock
point O 0,0 ""
circle O 2
point K0 0,2 "0"
point K1 1.56,1.25 "1"
point K2 1.95,-0.45 "2"
point K3 0.87,-1.8 "3"
point K4 -0.87,-1.8 "4"
point K5 -1.95,-0.45 "5"
point K6 -1.56,1.25 "6"
label 0,2.6 "7, 14, 21, ..."
label 2.3,1.8 "8, 15, ..."
:::

:::example A huge power, a small remainder
Find the remainder when $2^{100}$ is divided by $7$.

**Solution.** Look for a power of $2$ that leaves remainder $1$: $2^3=8=7+1$, so $2^3\equiv1\pmod7$.

Since $100=3\times33+1$, we have $2^{100}=\left(2^3\right)^{33}\times2\equiv1^{33}\times2=2\pmod7$.

So the remainder is $2$.
:::

Divisibility tests are remainders in disguise. Since $10\equiv1\pmod9$, a number leaves the same remainder on division by $9$ as the **sum of its digits**. The same is true for $3$. For example, $2026$ has digit sum $10$, so $2026\equiv10\equiv1\pmod9$.

## Last digits and cycles

The last digit of a number is its remainder on division by $10$. The last digits of powers repeat in short cycles:

| powers of | last digits | cycle length |
|---|---|---|
| $2$ | $2, 4, 8, 6$ | $4$ |
| $3$ | $3, 9, 7, 1$ | $4$ |
| $7$ | $7, 9, 3, 1$ | $4$ |
| $9$ | $9, 1$ | $2$ |

:::example The last digit of 7 to the power 2026
Find the last digit of $7^{2026}$.

**Solution.** The last digits of $7^1, 7^2, 7^3, 7^4$ are $7, 9, 3, 1$, and then the cycle repeats.

Since $2026=4\times506+2$, the power $7^{2026}$ is in the same place of the cycle as $7^2$.

So the last digit is $9$.
:::

:::warning Common traps
- **Using the exponent instead of its remainder.** For a cycle of length $4$, what matters is $2026 \bmod 4$, not $2026$.
- **Remainder $0$ in the cycle.** If the exponent is a multiple of $4$, the power sits at the **end** of the cycle (for $7$, last digit $1$), not at the start.
- **Treating $1$ as a prime.** $1$ has only one divisor; the primes start at $2$.
- **Counting divisors from a factorisation that is not into primes.** $720=8\times90$ does not give $(1+1)(1+1)$ divisors; break every factor down to primes first.
Everyone falls into one of these at some point. Come back to the $7$-hour clock: a remainder is just the place where a number lands.
:::

:::tip Check with small numbers
When you find a rule, test it on a number small enough to check by hand. For example, $12=2^2\times3$ should have $(2+1)(1+1)=6$ divisors: $1, 2, 3, 4, 6, 12$. It does.
:::

:::terms
- prime factorisation | phân tích ra thừa số nguyên tố
- divisor, factor | ước
- multiple | bội
- highest common factor (HCF) | ước chung lớn nhất (ƯCLN)
- lowest common multiple (LCM) | bội chung nhỏ nhất (BCNN)
- remainder | số dư
- congruent modulo m | đồng dư theo môđun m
- perfect square, perfect cube | số chính phương, số lập phương
- last digit | chữ số tận cùng
:::

Competition number theory often starts with prime factorisation or the last digit. Try a few small cases to see the pattern before proving it in general.

## Similar exercises

:::exercise Divisors of 2025
How many positive divisors does $2025$ have?

::hint
**What you need:** the divisor-counting rule.

**Steps:**
1. Factorise $2025=81\times25$ into primes.
2. Multiply (each exponent $+1$).

::solution
We have $2025=81\times25=3^4\times5^2$.

So the number of positive divisors is $(4+1)(2+1)=5\times3=15$.

**Answer.** $15$.
:::

:::exercise A remainder on division by 8
Find the remainder when $3^{50}$ is divided by $8$.

::hint
**What you need:** a power of $3$ that leaves remainder $1$ on division by $8$.

**Steps:**
1. Check $3^2=9$.
2. Write $3^{50}=\left(3^2\right)^{25}$.

::solution
We have $3^2=9=8+1$, so $3^2\equiv1\pmod8$.

Hence $3^{50}=\left(3^2\right)^{25}\equiv1^{25}=1\pmod8$.

So the remainder is $1$.

**Answer.** $1$.
:::

:::exercise The last digit of a power of 3
Find the last digit of $3^{2027}$.

::hint
**What you need:** the cycle $3, 9, 7, 1$ of last digits.

**Steps:**
1. Find the remainder of $2027$ on division by $4$.
2. Read the matching place in the cycle.

::solution
The last digits of the powers of $3$ repeat in the cycle $3, 9, 7, 1$ of length $4$.

Since $2027=4\times506+3$, the power $3^{2027}$ is in the same place as $3^3=27$.

So the last digit is $7$.

**Answer.** $7$.
:::

:::exercise Remainder 1 every time
Find the smallest positive integer greater than $1$ that leaves remainder $1$ when divided by each of $2, 3, 4, 5, 6$, and is divisible by $7$.

::hint
**What you need:** a number that leaves remainder $1$ on division by each of $2, \ldots, 6$ is one more than a common multiple of them.

**Steps:**
1. Find $\text{LCM}(2,3,4,5,6)$.
2. Test $60k+1$ for $k=1, 2, 3, \ldots$ until it is divisible by $7$.

::solution
The number is $60k+1$ for some positive integer $k$, because $\text{LCM}(2,3,4,5,6)=60$.

Since $60=56+4$, we have $60k+1\equiv4k+1\pmod7$.

We need $4k+1\equiv0\pmod7$. Testing $k=1,2,3,4,5$ gives $5, 9, 13, 17, 21$, and $21$ is the first multiple of $7$, at $k=5$.

So the number is $60\times5+1=301=7\times43$.

**Answer.** $301$.
:::

:::exercise A missing digit
The four-digit number $\overline{52A6}$ is divisible by $9$. Find the digit $A$.

::hint
**What you need:** a number is divisible by $9$ exactly when its digit sum is.

**Steps:**
1. Write the digit sum in terms of $A$.
2. Find the digit $A$ from $0$ to $9$ that makes it a multiple of $9$.

::solution
The digit sum is $5+2+A+6=13+A$.

Since $0\le A\le9$, we have $13\le13+A\le22$, and the only multiple of $9$ in this range is $18$.

So $13+A=18$, which gives $A=5$. Check: $5256=9\times584$.

**Answer.** $A=5$.
:::

## Application exercises

:::exercise Zeros at the end of 25!
How many zeros are at the end of $25!=1\times2\times3\times\cdots\times25$?

::hint
**What you need:** each final zero comes from a factor $10=2\times5$, and there are more $2$s than $5$s.

**Steps:**
1. Count the multiples of $5$ up to $25$.
2. Remember that $25=5^2$ gives an extra $5$.

::solution
Each zero at the end comes from a factor $2\times5$. There are plenty of factors $2$, so we count the factors $5$.

The multiples of $5$ up to $25$ are $5, 10, 15, 20, 25$: that is $5$ numbers, each with at least one factor $5$.

The number $25=5^2$ gives one extra factor $5$.

So $25!$ has $5+1=6$ factors $5$, and it ends in $6$ zeros.

**Answer.** $6$.
:::

:::exercise Two bus routes
At a bus stop, bus route A leaves every $12$ minutes and route B every $20$ minutes. Both leave together at 7:00. When do they next leave together?

::hint
**What you need:** the lowest common multiple.

**Steps:**
1. Factorise $12$ and $20$.
2. Take the larger power of each prime.

::solution
We have $12=2^2\times3$ and $20=2^2\times5$.

So $\text{LCM}(12,20)=2^2\times3\times5=60$.

The buses next leave together $60$ minutes after 7:00.

**Answer.** At 8:00.
:::

:::exercise Multiples of 3 or 5, but not of 15
How many positive integers less than $1000$ are divisible by $3$ or by $5$, but not by $15$?

::hint
**What you need:** count the multiples of each number, and do not count the multiples of $15$ twice.

**Steps:**
1. Count the multiples of $3$, of $5$ and of $15$ below $1000$.
2. Use "3 or 5" $=$ "3" $+$ "5" $-$ "15", then remove the multiples of $15$.

::solution
Below $1000$ there are $333$ multiples of $3$, $199$ multiples of $5$ and $66$ multiples of $15$.

The numbers divisible by $3$ or $5$ number $333+199-66=466$, because the multiples of $15$ were counted twice.

Removing the $66$ multiples of $15$ leaves $466-66=400$.

**Answer.** $400$.
:::

:::exercise A sum of powers of 2
Find the remainder when $1+2+2^2+2^3+\cdots+2^{10}$ is divided by $7$.

::hint
**What you need:** $2^3\equiv1\pmod7$, so the remainders of the powers of $2$ repeat as $1, 2, 4$.

**Steps:**
1. Group the terms in blocks of three.
2. Add the remainders of the terms that are left over.

::solution
The remainders of $2^0, 2^1, 2^2$ on division by $7$ are $1, 2, 4$, and they repeat because $2^3\equiv1\pmod7$.

Each block of three terms has remainder $1+2+4=7\equiv0\pmod7$.

The $11$ terms make $3$ full blocks ($2^0$ to $2^8$) and two more terms, $2^9\equiv1$ and $2^{10}\equiv2$.

So the remainder is $1+2=3$. Check: the sum is $2^{11}-1=2047=7\times292+3$.

**Answer.** $3$.
:::

:::exercise Challenge: when is n squared plus 1 divisible by 5?
How many integers $n$ with $1\le n\le100$ make $n^2+1$ divisible by $5$?

::hint
**What you need:** $n^2+1$ depends only on the remainder of $n$ on division by $5$.

**Steps:**
1. Try $n\equiv0,1,2,3,4\pmod5$.
2. Count how many $n$ from $1$ to $100$ have a remainder that works.

::solution
For $n\equiv0,1,2,3,4\pmod5$, the value $n^2+1$ is congruent to $1, 2, 5, 10, 17$, that is to $1, 2, 0, 0, 2\pmod5$.

So $5$ divides $n^2+1$ exactly when $n\equiv2$ or $n\equiv3\pmod5$.

From $1$ to $100$ there are $20$ numbers with each remainder, so there are $20+20=40$ such $n$.

**Answer.** $40$.
:::

:::quiz
::mc NB
How many positive divisors does $36$ have?
A. $6$
B. $8$
C. $9$
D. $12$
::key C
$36=2^2\times3^2$, so it has $(2+1)(2+1)=9$ divisors.

::mc TH
What is the remainder when $2^{20}$ is divided by $5$?
A. $1$
B. $2$
C. $3$
D. $4$
::key A
$2^4=16\equiv1\pmod5$, so $2^{20}=\left(2^4\right)^5\equiv1$.

::mc TH
What is the last digit of $9^{2025}$?
A. $1$
B. $3$
C. $7$
D. $9$
::key D
The last digits of the powers of $9$ alternate $9, 1$. An odd power ends in $9$.

::mc NB
What is the lowest common multiple of $12$ and $18$?
A. $6$
B. $36$
C. $72$
D. $216$
::key B
$12=2^2\times3$, $18=2\times3^2$, so the LCM is $2^2\times3^2=36$.

::tf TH VD TH VD
Let $N=2^3\times3^2\times5$.
a) $N$ has $24$ positive divisors.
b) $N$ is divisible by $16$.
c) $N$ is a perfect square.
d) The smallest positive integer $k$ for which $kN$ is a perfect square is $10$.
::key T F F T
a) True: $(3+1)(2+1)(1+1)=24$. b) False: $N$ has only three factors $2$. c) False: the exponents $3$ and $1$ are odd. d) True: we need one more $2$ and one more $5$.

::sa TH
What is the remainder when $10^{10}$ is divided by $9$?
::key 1
$10\equiv1\pmod9$, so $10^{10}\equiv1$.

::sa VD
How many zeros are at the end of $30!$?
::key 7
The multiples of $5$ up to $30$ are $6$ numbers, and $25$ gives one extra factor $5$: $6+1=7$.
:::
