---
title: "Gifted maths: divisibility and congruences"
description: "Divisibility tests, congruences, Fermat's little theorem and last digits for grades 6–8 competitions: worked examples and three levels of practice."
minutes: 120
type: pack
---

A divisibility problem appears in almost every competition paper for grades 6–8. You may be asked to find missing digits, to prove that an expression is divisible for every $n$, to find the remainder of a huge power, or to find the $n$ that make a division exact. Before you start, make sure you are comfortable with division with remainder, the basic divisibility tests and the standard algebraic identities.

## Key ideas

**1. Definition and basic properties.** For integers $a, b$ ($b \ne 0$), we say that $a$ is divisible by $b$, or that $b$ divides $a$, and write $b \mid a$, if there is an integer $q$ with $a = bq$.

- If $b \mid a$ and $c \mid b$, then $c \mid a$.
- If $m \mid a$ and $m \mid b$, then $m \mid (xa + yb)$ for all integers $x, y$.
- If $m \mid a$, $n \mid a$ and $\gcd(m, n) = 1$, then $mn \mid a$.
- If $m \mid ab$ and $\gcd(b, m) = 1$, then $m \mid a$.

**2. Products of consecutive integers.** Among $k$ consecutive integers, exactly one is divisible by $k$. So the product of 2 consecutive integers is divisible by 2, and the product of 3 consecutive integers is divisible by 6. The product of 4 consecutive integers is divisible by 24: it contains two consecutive even numbers, one of which is a multiple of 4, so it is divisible by 8, and it also contains a multiple of 3. The product of 5 consecutive integers is divisible by 120.

**3. Divisibility tests.** For $N = \overline{a_k a_{k-1}\ldots a_1 a_0}$ (the bar means the number written with these digits):

- for 2 and 5, look at the last digit; for 4 and 25, at the number formed by the last two digits; for 8 and 125, at the number formed by the last three digits;
- for 3 and 9, look at the sum of the digits;
- for 11, count positions from the right: (the sum of the digits in odd positions) $-$ (the sum of the digits in even positions) must be divisible by 11, because $10 \equiv -1 \pmod{11}$;
- since $1001 = 7 \cdot 11 \cdot 13$ and $1000 \equiv -1 \pmod{1001}$, the number $N = 1000X + Y$ (where $Y$ is formed by the last three digits) is divisible by 7 (or 11, or 13) if and only if $X - Y$ is divisible by 7 (or 11, or 13).

**4. Identities used for divisibility.** For an integer $n \ge 1$:

- $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + b^{n-1})$, so $(a - b) \mid (a^n - b^n)$;
- if $n$ is odd, $(a + b) \mid (a^n + b^n)$.

A useful special case is $(a - 1) \mid (a^n - 1)$.

**5. Congruences.** Let $m$ be a positive integer. We write $a \equiv b \pmod{m}$ if $a - b$ is divisible by $m$, that is, if $a$ and $b$ leave the same remainder when divided by $m$. If $a \equiv b$ and $c \equiv d \pmod m$, then

$$a + c \equiv b + d,\quad a - c \equiv b - d,\quad ac \equiv bd,\quad a^n \equiv b^n \pmod m.$$

**Take care:** you cannot divide both sides of a congruence freely. You may cancel $k$ in $ka \equiv kb \pmod m$ to get $a \equiv b \pmod m$ only when $\gcd(k, m) = 1$.

**6. Fermat's little theorem.** If $p$ is a prime, then $a^p \equiv a \pmod p$ for every integer $a$. If also $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$.

*A short proof (for $a \ge 0$).* For $0 < k < p$, the number $\binom{p}{k} = \dfrac{p!}{k!(p-k)!}$ is divisible by $p$: the numerator has the factor $p$ and the denominator does not. By the binomial expansion, $(a+1)^p \equiv a^p + 1 \pmod p$, so $(a+1)^p - (a+1) \equiv a^p - a \pmod p$. Starting from $0^p - 0 = 0$, induction gives $p \mid a^p - a$ for all $a \ge 0$. For $a < 0$, replace $a$ by $a + tp \ge 0$. In grades 6–7, for small $p$ (3, 5, 7), you can simply check every remainder.

**7. Last digits of powers.**

- If a number ends in 0, 1, 5 or 6, all its positive powers end in the same digit.
- If a number ends in 4 (or 9), its odd powers end in 4 (or 9) and its even powers end in 6 (or 1).
- If a number ends in 2, 3, 7 or 8, its powers with exponent $4k$ ($k \ge 1$) end in 6 (for 2, 8) or in 1 (for 3, 7). So divide the exponent by 4 and look at the remainder.
- For the last two digits, find the remainder on division by 100, usually by finding a power that is congruent to 1 (or to 76) modulo 100. Note that $76^k \equiv 76 \pmod{100}$ for every $k \ge 1$.

## Problem types and worked examples

### Type 1: Divisibility tests and missing digits

Method: write the divisor as a product of pairwise coprime factors (for example $72 = 8 \cdot 9$, $99 = 9 \cdot 11$) and use the test for each factor. Start with the condition that leaves the fewest possibilities. Remember the limits on digits: the first digit is not 0, and every digit is from 0 to 9.

:::example
Find the digits $x, y$ such that the number $\overline{2x19y}$ is divisible by 72.

**Solution.** Since $72 = 8 \cdot 9$ and $\gcd(8, 9) = 1$, the number $\overline{2x19y}$ is divisible by 72 if and only if it is divisible by both 8 and 9.

*Divisible by 8:* the number formed by the last three digits, $\overline{19y} = 190 + y$, must be divisible by 8. As $190 = 8 \cdot 23 + 6$, we need $8 \mid 6 + y$. Since $0 \le y \le 9$, we have $6 \le 6 + y \le 15$, so $6 + y = 8$ and $y = 2$.

*Divisible by 9:* the digit sum $2 + x + 1 + 9 + 2 = 14 + x$ must be divisible by 9. Since $0 \le x \le 9$, we have $14 \le 14 + x \le 23$, so $14 + x = 18$ and $x = 4$.

Check: $24192 = 72 \cdot 336$. So $x = 4,\ y = 2$.
:::

:::example
Let $N = \overline{abcdef}$ be a six-digit number. Put $X = \overline{abc}$ and $Y = \overline{def}$.

a) Prove that $N$ is divisible by 13 if and only if $X - Y$ is divisible by 13.

b) Without dividing, decide whether $512486$ is divisible by 13, and whether it is divisible by 7.

**Solution.** a) We have $N = 1000X + Y = 1001X - (X - Y)$. Since $1001 = 7 \cdot 11 \cdot 13$, we have $13 \mid 1001X$. Therefore $13 \mid N$ if and only if $13 \mid (X - Y)$.

b) For $N = 512486$ we get $X - Y = 512 - 486 = 26 = 2 \cdot 13$, which is divisible by 13, so $N$ is divisible by 13. The argument in part a) also works with 7 in place of 13, because $7 \mid 1001$: $7 \mid N$ if and only if $7 \mid X - Y$. But $26$ is not divisible by 7, so $N$ is not divisible by 7.
:::

### Type 2: Proving divisibility for every integer $n$

Method:

- Factorise the expression into a product that contains consecutive integers. If that does not work at once, add and subtract terms to write it as a product of consecutive integers plus a multiple of the divisor.
- Split the divisor into pairwise coprime factors and prove divisibility by each factor.
- When needed, check all possible remainders of $n$ modulo the divisor (or modulo each of its factors).

:::example
a) Prove that $n^5 - n$ is divisible by 30 for every integer $n$. Deduce that $n^5 + 29n$ is divisible by 30.

b) Prove that $n^5 - n$ is divisible by 240 for every odd integer $n$.

**Solution.** a) We have
$$n^5 - n = n(n^4 - 1) = (n-1)n(n+1)(n^2 + 1).$$

As $(n-1)n(n+1)$ is a product of three consecutive integers, it is divisible by 6, so $6 \mid n^5 - n$.

For divisibility by 5, write $n^2 + 1 = (n^2 - 4) + 5 = (n-2)(n+2) + 5$. Then
$$n^5 - n = (n-2)(n-1)n(n+1)(n+2) + 5(n-1)n(n+1).$$
The first term is a product of five consecutive integers, so it is divisible by 5, and so is the second term. Hence $5 \mid n^5 - n$.

Since $\gcd(5, 6) = 1$, we get $30 \mid n^5 - n$. Finally, $n^5 + 29n = (n^5 - n) + 30n$ is a sum of two multiples of 30, so it is divisible by 30.

b) We have $240 = 16 \cdot 3 \cdot 5$, where 16, 3, 5 are pairwise coprime. By part a), $n^5 - n$ is divisible by 3 and 5. We show that it is divisible by 16 when $n$ is odd. Put $n = 2k + 1$ ($k \in \mathbb{Z}$). Then $(n-1)(n+1) = 2k(2k+2) = 4k(k+1)$, and $k(k+1)$ is even, so $8 \mid (n-1)(n+1)$. Moreover, $n^2 + 1$ is even. Therefore $16 \mid (n-1)(n+1)(n^2+1)$, and so $16 \mid n(n-1)(n+1)(n^2+1) = n^5 - n$.

Hence $n^5 - n$ is divisible by $16 \cdot 3 \cdot 5 = 240$ for every odd integer $n$. (For example, $n = 3$ gives $3^5 - 3 = 240$.)
:::

:::example
Prove that $A = 2n^3 + 3n^2 + 7n$ is divisible by 6 for every integer $n$.

**Solution.** *Method 1 (add and subtract).* We have $A = (2n^3 + 3n^2 + n) + 6n$ and
$$2n^3 + 3n^2 + n = n(2n^2 + 3n + 1) = n(n+1)(2n+1).$$
Writing $2n + 1 = (n + 2) + (n - 1)$, we obtain
$$n(n+1)(2n+1) = n(n+1)(n+2) + (n-1)n(n+1).$$
Each term is a product of three consecutive integers, so it is divisible by 6. Hence $6 \mid 2n^3 + 3n^2 + n$, and $6 \mid (2n^3 + 3n^2 + n) + 6n = A$.

*Method 2 (remainders).* $A = n(2n^2 + 3n + 7)$. If $n$ is even, then $A$ is even. If $n$ is odd, then $2n^2 + 3n + 7$ is the sum of one even number and two odd numbers, so it is even. Hence $2 \mid A$. Now work modulo 3: $A \equiv 2n^3 + n = n(2n^2 + 1) \pmod 3$. If $n \equiv 0$, then $A \equiv 0$. If $n \equiv \pm 1$, then $n^2 \equiv 1$ and $2n^2 + 1 \equiv 3 \equiv 0$. Hence $3 \mid A$. Since $\gcd(2, 3) = 1$, we get $6 \mid A$.
:::

### Type 3: Remainders of large powers

Method: find a small power with $a^k \equiv 1$ or $a^k \equiv -1 \pmod m$, then divide the exponent by $k$. To prove that an expression of the form $\alpha \cdot a^{n} + \beta \cdot b^{n}$ is divisible by $m$, replace the bases by the same number modulo $m$ and take out the common factor.

:::example
a) Find the remainder when $2^{2026} + 3^{2026}$ is divided by 7.

b) Prove that $4^{2n+1} + 3^{n+2}$ is divisible by 13 for every non-negative integer $n$.

**Solution.** a) We have $2^3 = 8 \equiv 1 \pmod 7$. Since $2026 = 3 \cdot 675 + 1$,
$$2^{2026} = (2^3)^{675} \cdot 2 \equiv 1 \cdot 2 = 2 \pmod 7.$$
Also $3^3 = 27 \equiv -1 \pmod 7$, so $3^6 \equiv 1 \pmod 7$. Since $2026 = 6 \cdot 337 + 4$,
$$3^{2026} = (3^6)^{337} \cdot 3^4 \equiv 81 \equiv 4 \pmod 7.$$
Therefore $2^{2026} + 3^{2026} \equiv 2 + 4 = 6 \pmod 7$. The remainder is 6.

b) We have $4^{2n+1} = 4 \cdot 16^n$ and $16 \equiv 3 \pmod{13}$, so $4^{2n+1} \equiv 4 \cdot 3^n \pmod{13}$. On the other hand, $3^{n+2} = 9 \cdot 3^n$. Therefore
$$4^{2n+1} + 3^{n+2} \equiv 4 \cdot 3^n + 9 \cdot 3^n = 13 \cdot 3^n \equiv 0 \pmod{13}.$$
So $4^{2n+1} + 3^{n+2}$ is divisible by 13 for every non-negative integer $n$.
:::

:::example
a) Find the last digit of $A = 2^{2026} + 3^{2027} + 7^{2028}$.

b) Find the last two digits of $7^{2026}$.

**Solution.** a) Take the terms one at a time.

- $2026 = 4 \cdot 506 + 2$, so $2^{2026} = (2^4)^{506} \cdot 2^2 = 16^{506} \cdot 4$. The number $16^{506}$ ends in 6, and multiplying by 4 gives a number that ends in 4.
- $2027 = 4 \cdot 506 + 3$, so $3^{2027} = 81^{506} \cdot 27$. Here $81^{506}$ ends in 1, and multiplying by 27 gives a number that ends in 7.
- $2028 = 4 \cdot 507$, so $7^{2028} = 2401^{507}$ ends in 1.

The last digits add up to $4 + 7 + 1 = 12$, so the last digit of $A$ is 2.

b) We have $7^4 = 2401 \equiv 1 \pmod{100}$. Since $2026 = 4 \cdot 506 + 2$,
$$7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 1 \cdot 49 = 49 \pmod{100}.$$
So the last two digits of $7^{2026}$ are 49.
:::

### Type 4: Finding the integers $n$ that make a division exact

Method: for a condition $g(n) \mid f(n)$ where $f, g$ are polynomials, divide $f(n)$ by $g(n)$ to get $f(n) = g(n) \cdot q(n) + r$, where $r$ is a constant (or a polynomial of lower degree). When $q(n)$ is an integer, the condition becomes $g(n) \mid r$, so $g(n)$ is a divisor of $r$. At the end, compare with the conditions on $n$ and check your answers.

:::example
Find all non-negative integers $n$ such that $n^2 + 5$ is divisible by $n + 3$.

**Solution.** We have $n^2 + 5 = (n^2 - 9) + 14 = (n + 3)(n - 3) + 14$. Since $(n+3)(n-3)$ is divisible by $n + 3$,
$$(n+3) \mid (n^2 + 5) \iff (n+3) \mid 14.$$
As $n$ is a non-negative integer, $n + 3 \ge 3$, and the positive divisors of 14 are $1, 2, 7, 14$. So $n + 3 \in \{7, 14\}$, which means $n \in \{4, 11\}$.

Check: for $n = 4$, $n^2 + 5 = 21 = 3 \cdot 7$; for $n = 11$, $n^2 + 5 = 126 = 9 \cdot 14$. Both values work.

So $n \in \{4, 11\}$.
:::

### Type 5: Proving that a number is not divisible

Method: assume the opposite and look for a contradiction. Common tools are: completing a square (multiply by 4, then add and subtract), the fact that if a prime $p$ divides $a^2$ then $p^2$ divides $a^2$, or checking every remainder.

:::example
Prove that $A = n^2 + 7n + 22$ is not divisible by 169 for any integer $n$.

**Solution.** We have
$$4A = 4n^2 + 28n + 88 = (2n + 7)^2 + 39.$$
Suppose there is an integer $n$ with $169 \mid A$. Then $13 \mid 4A$. Since $39 = 3 \cdot 13$ is divisible by 13, we get $13 \mid 4A - 39 = (2n+7)^2$. As 13 is prime, $13 \mid 2n + 7$, and so $169 \mid (2n + 7)^2$.

But $169 \mid 4A$ as well (because $169 \mid A$). Therefore $39 = 4A - (2n+7)^2$ is divisible by 169, which is impossible since $0 < 39 < 169$.

Hence $A$ is not divisible by 169 for any integer $n$.

*Remark.* $A$ can still be divisible by 13; for example, $n = 3$ gives $A = 52 = 4 \cdot 13$. So it would be wrong to argue that "$A$ is never divisible by 13".
:::

## Common mistakes

:::warning
- Concluding that "$4 \mid a$ and $6 \mid a$, so $24 \mid a$". This is false because 4 and 6 are not coprime (take $a = 12$). You may multiply the divisors only when they are coprime. The correct conclusion is that $a$ is divisible by $\operatorname{lcm}(4, 6) = 12$.
- Dividing both sides of a congruence by a number that is not coprime to the modulus, for example going from $2a \equiv 2b \pmod 6$ to $a \equiv b \pmod 6$ (false for $a = 0, b = 3$).
- When finding $n$ with $(n + 3) \mid 14$: forgetting the negative divisors when $n$ is any integer, forgetting to reject the divisors that make $n < 0$ when $n$ must be non-negative, or skipping the check.
- Finding the last digit of $a^m$ when $m$ is divisible by 4 and writing that it "ends like $a^0 = 1$". It ends like $a^4$ (for example, $2^{2028}$ ends in 6, not 1).
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Find the digits $a, b$ such that the number $\overline{a183b}$ is divisible by 2, 5 and 9.

::solution
A number divisible by both 2 and 5 ends in 0, so $b = 0$. The number $\overline{a1830}$ is divisible by 9, so $a + 1 + 8 + 3 + 0 = a + 12$ is divisible by 9. Since $1 \le a \le 9$ (the first digit is not 0), $13 \le a + 12 \le 21$, so $a + 12 = 18$ and $a = 6$. Check: $61830 = 90 \cdot 687$ is divisible by 2, 5 and 9. Answer: $a = 6,\ b = 0$.
:::

:::exercise
Prove that $n^3 + 17n$ is divisible by 6 for every integer $n$.

::solution
We have $n^3 + 17n = (n^3 - n) + 18n = (n-1)n(n+1) + 18n$. The product of three consecutive integers $(n-1)n(n+1)$ is divisible by 6, and $6 \mid 18n$. So $6 \mid n^3 + 17n$ for every integer $n$.
:::

:::exercise
Find the last digit of $A = 3^{2026} + 9^{2027} + 4^{2026}$.

::solution
- $2026 = 4 \cdot 506 + 2$, so $3^{2026} = 81^{506} \cdot 9$ ends in 9.
- $9^{2027}$ is an odd power of 9, so it ends in 9.
- $4^{2026}$ is an even power of 4, so it ends in 6.

The last digits add up to $9 + 9 + 6 = 24$, so $A$ ends in 4.
:::

:::exercise
Find all non-negative integers $n$ such that $2n + 13$ is divisible by $n + 2$.

::solution
We have $2n + 13 = 2(n + 2) + 9$, so $(n+2) \mid (2n + 13) \iff (n + 2) \mid 9$. Since $n + 2 \ge 2$, we get $n + 2 \in \{3, 9\}$, so $n \in \{1, 7\}$. Check: for $n = 1$, $3 \mid 15$; for $n = 7$, $9 \mid 27$. Answer: $n \in \{1, 7\}$.
:::

:::exercise
Find the remainder when $5^{2026}$ is divided by 7, and the remainder when $5^{2026}$ is divided by 13.

::solution
*Division by 7:* $5^3 = 125 = 7 \cdot 17 + 6 \equiv -1 \pmod 7$, so $5^6 \equiv 1 \pmod 7$. Since $2026 = 6 \cdot 337 + 4$, $5^{2026} \equiv 5^4 = 5^3 \cdot 5 \equiv -5 \equiv 2 \pmod 7$. The remainder is 2.

*Division by 13:* $5^2 = 25 \equiv -1 \pmod{13}$, so $5^{2026} = (5^2)^{1013} \equiv (-1)^{1013} = -1 \equiv 12 \pmod{13}$. The remainder is 12.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Prove that $n^4 + 2n^3 - n^2 - 2n$ is divisible by 24 for every integer $n$.

::solution
Factorise:
$$n^4 + 2n^3 - n^2 - 2n = n^3(n + 2) - n(n + 2) = n(n+2)(n^2 - 1) = (n-1)n(n+1)(n+2).$$
This is a product of four consecutive integers. Two of them are consecutive even numbers, one of which is divisible by 4, so the product is divisible by $2 \cdot 4 = 8$. Among any three consecutive integers there is a multiple of 3, so the product is divisible by 3. Since $\gcd(8, 3) = 1$, the product is divisible by 24.
:::

:::exercise
Prove that $5^{2n+1} + 3 \cdot 2^{3n+2}$ is divisible by 17 for every non-negative integer $n$.

::solution
We have $5^{2n+1} = 5 \cdot 25^n$, $3 \cdot 2^{3n+2} = 12 \cdot 8^n$, and $25 \equiv 8 \pmod{17}$. Therefore
$$5^{2n+1} + 3 \cdot 2^{3n+2} \equiv 5 \cdot 8^n + 12 \cdot 8^n = 17 \cdot 8^n \equiv 0 \pmod{17}.$$
So the expression is divisible by 17 for every non-negative integer $n$. (Check: $n = 0$ gives $5 + 12 = 17$; $n = 1$ gives $125 + 96 = 221 = 13 \cdot 17$.)
:::

:::exercise
Find the last two digits of $3^{2026}$ and of $2^{2026}$.

::solution
*For $3^{2026}$:* $3^5 = 243 \equiv 43$, $3^{10} \equiv 43^2 = 1849 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Since $2026 = 20 \cdot 101 + 6$, $3^{2026} \equiv 3^6 = 729 \equiv 29 \pmod{100}$. The last two digits are 29.

*For $2^{2026}$:* $2^{10} = 1024 \equiv 24$, $2^{20} \equiv 24^2 = 576 \equiv 76 \pmod{100}$. As $76^2 = 5776 \equiv 76 \pmod{100}$, we have $76^k \equiv 76 \pmod{100}$ for every $k \ge 1$. Therefore $2^{2026} = (2^{20})^{101} \cdot 2^6 \equiv 76 \cdot 64 = 4864 \equiv 64 \pmod{100}$. The last two digits are 64.
:::

:::exercise
Find all integers $n$ such that $n^2 - n + 13$ is divisible by $n - 2$.

::solution
We need $n \ne 2$. We have $n^2 - n + 13 = (n - 2)(n + 1) + 15$ (because $(n-2)(n+1) = n^2 - n - 2$). Therefore $(n - 2) \mid (n^2 - n + 13) \iff (n - 2) \mid 15$, that is,
$$n - 2 \in \{\pm 1, \pm 3, \pm 5, \pm 15\} \iff n \in \{3, 1, 5, -1, 7, -3, 17, -13\}.$$
Every step is an equivalence, so all these values work (for example, $n = 17$ gives $n^2 - n + 13 = 285 = 15 \cdot 19$, and $n = -13$ gives $195 = (-15) \cdot (-13)$). Answer: $n \in \{-13, -3, -1, 1, 3, 5, 7, 17\}$.
:::

:::exercise
Let $a, b$ be integers. Prove that $5a + 3b$ is divisible by 13 if and only if $a + 11b$ is divisible by 13.

::solution
We have
$$8(5a + 3b) = 40a + 24b = 13(3a + b) + (a + 11b).$$
- If $13 \mid 5a + 3b$, then $13 \mid 8(5a+3b)$. As $13 \mid 13(3a + b)$, we get $13 \mid a + 11b$.
- Conversely, if $13 \mid a + 11b$, then $13 \mid 13(3a+b) + (a + 11b) = 8(5a + 3b)$. Since $\gcd(8, 13) = 1$, we get $13 \mid 5a + 3b$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
a) Prove that $n^7 - n$ is divisible by 42 for every integer $n$.

b) Find the largest positive integer $d$ such that $n^7 - n$ is divisible by $d$ for every odd integer $n$.

::solution
a) We have $n^7 - n = n(n^6 - 1) = n(n^3 - 1)(n^3 + 1)$, and also $n^7 - n = (n-1)n(n+1)(n^4 + n^2 + 1)$ (because $n^6 - 1 = (n^2 - 1)(n^4 + n^2 + 1)$). The second form contains a product of three consecutive integers, so $n^7 - n$ is divisible by 6.

Divisibility by 7: look at the remainder of $n$ modulo 7. If $n \equiv 0$, then $7 \mid n$. If $n \equiv \pm 1, \pm 2, \pm 3 \pmod 7$, then $n^3 \equiv \pm 1, \pm 8, \pm 27$, so $n^3 \equiv \pm 1 \pmod 7$ (because $8 \equiv 1$ and $27 \equiv -1$). Then one of the factors $n^3 - 1$, $n^3 + 1$ is divisible by 7. So $7 \mid n^7 - n$ in every case (this is exactly Fermat's little theorem with $p = 7$).

Since $\gcd(6, 7) = 1$, we get $42 \mid n^7 - n$.

b) When $n$ is odd, $(n-1)(n+1)$ is a product of two consecutive even numbers, so it is divisible by 8. Together with part a), $n^7 - n$ is divisible by 8, 3 and 7, which are pairwise coprime, so it is divisible by $168$. Thus $d = 168$ works.

Conversely, if $d$ works, then $d$ divides $3^7 - 3 = 2184 = 168 \cdot 13$ and $5^7 - 5 = 78120 = 168 \cdot 465$. Since $465 = 13 \cdot 35 + 10$ and $\gcd(13, 10) = 1$, we have $\gcd(13, 465) = 1$, so $\gcd(2184, 78120) = 168$. Therefore $d \mid 168$, and $d \le 168$.

Answer: $d = 168$.
:::

:::exercise
Find all non-negative integers $n$ such that $2^n + 3^n$ is divisible by 13.

::solution
Since $16 \equiv 3 \pmod{13}$, we have $3^n \equiv 16^n = 2^{4n} \pmod{13}$. Therefore
$$2^n + 3^n \equiv 2^n + 2^{4n} = 2^n(1 + 8^n) \pmod{13}.$$
As $\gcd(2^n, 13) = 1$, we get $13 \mid 2^n + 3^n \iff 8^n \equiv -1 \pmod{13}$.

Now $8^2 = 64 = 65 - 1 \equiv -1 \pmod{13}$, so $8^4 \equiv 1$. Sort $n$ by its remainder modulo 4:
- $n = 4k$: $8^n \equiv 1$;
- $n = 4k + 1$: $8^n \equiv 8$;
- $n = 4k + 2$: $8^n \equiv -1$;
- $n = 4k + 3$: $8^n \equiv -8 \equiv 5$.

Only the case $n = 4k + 2$ gives $8^n \equiv -1 \pmod{13}$. Answer: $n = 4k + 2$ with $k = 0, 1, 2, \ldots$ (for example, $n = 2$: $2^2 + 3^2 = 13$).
:::

:::exercise
Let $S = 1^5 + 2^5 + 3^5 + \dots + 2026^5$. Prove that $S$ is divisible by 2027 and by 1013. Deduce that $S$ is divisible by $1013 \cdot 2027$.

::solution
We use this fact: for integers $a, b$, the sum $a^5 + b^5$ is divisible by $a + b$ (the exponent is odd).

*Divisible by 2027.* Group the terms into 1013 pairs $k^5 + (2027 - k)^5$ with $k = 1, 2, \dots, 1013$. The pairs $(1, 2026), (2, 2025), \dots, (1013, 1014)$ use each of the 2026 terms exactly once. Each pair is divisible by $k + (2027 - k) = 2027$. So $2027 \mid S$.

*Divisible by 1013.* Write $S = \left[\sum_{k=1}^{1012}\left(k^5 + (2026 - k)^5\right)\right] + 1013^5 + 2026^5$. Each pair $k^5 + (2026-k)^5$ is divisible by $2026 = 2 \cdot 1013$, so it is divisible by 1013. The terms $1013^5$ and $2026^5$ are divisible by 1013 too. So $1013 \mid S$.

Since $2027 = 2 \cdot 1013 + 1$, we have $\gcd(1013, 2027) = \gcd(1013, 1) = 1$. Therefore $(1013 \cdot 2027) \mid S$.
:::

:::exercise
a) Find the digits $a, b$ such that the number $\overline{a2026b}$ is divisible by 99.

b) Find all integers $n$ such that $n^3 - 3n^2 + 4n + 9$ is divisible by $n^2 + 1$.

::solution
a) $99 = 9 \cdot 11$ and $\gcd(9, 11) = 1$.

*Divisible by 9:* we need $9 \mid a + 2 + 0 + 2 + 6 + b = a + b + 10$. Since $1 \le a + b \le 18$, we get $a + b \in \{8, 17\}$.

*Divisible by 11:* counting from the right, the digits in odd positions are $b, 2, 2$ and those in even positions are $6, 0, a$. We need $11 \mid (b + 4) - (a + 6) = b - a - 2$. Since $1 \le a \le 9$ and $0 \le b \le 9$, we have $-11 \le b - a - 2 \le 6$, so $b - a - 2 \in \{-11, 0\}$. This means $b = a + 2$, or ($a = 9$, $b = 0$).

- If $a = 9, b = 0$, then $a + b = 9 \notin \{8, 17\}$: rejected.
- If $b = a + 2$, then $a + b = 2a + 2$ is even, so $2a + 2 = 8$, $a = 3$, $b = 5$.

Check: $320265 = 99 \cdot 3235$. Answer: $a = 3,\ b = 5$.

b) Divide the polynomials: $n^3 - 3n^2 + 4n + 9 = (n^2 + 1)(n - 3) + 3n + 12$. Since $(n^2+1)(n-3)$ is divisible by $n^2 + 1$, the condition is equivalent to $(n^2 + 1) \mid (3n + 12)$.

Then $(3n + 12)(3n - 12) = 9n^2 - 144 = 9(n^2 + 1) - 153$ is also divisible by $n^2 + 1$, so $(n^2 + 1) \mid 153$. The positive divisors of $153 = 3^2 \cdot 17$ are $1, 3, 9, 17, 51, 153$, so $n^2 \in \{0, 2, 8, 16, 50, 152\}$. As $n^2$ is a perfect square, $n^2 \in \{0, 16\}$, that is, $n \in \{0, 4, -4\}$.

Check the condition $(n^2+1) \mid (3n+12)$:
- $n = 0$: $1 \mid 12$, true;
- $n = 4$: $24$ is not divisible by $17$, rejected;
- $n = -4$: $17 \mid 0$, true (here $n^3 - 3n^2 + 4n + 9 = -119 = (-7) \cdot 17$).

Answer: $n \in \{-4, 0\}$.
:::

:::exercise
Prove that $5^{2n} - 24n - 1$ is divisible by 576 for every non-negative integer $n$.

::solution
For $n = 0$: $5^0 - 0 - 1 = 0$ is divisible by 576. Let $n \ge 1$. We have $5^{2n} = 25^n$ and
$$25^n - 1 = (25 - 1)(25^{n-1} + 25^{n-2} + \dots + 25 + 1) = 24 \sum_{k=0}^{n-1} 25^k.$$
Therefore
$$25^n - 24n - 1 = 24\left(\sum_{k=0}^{n-1} 25^k - n\right) = 24 \sum_{k=0}^{n-1}\left(25^k - 1\right).$$
For each $k \ge 1$, $25^k - 1$ is divisible by $25 - 1 = 24$, and for $k = 0$ we have $25^0 - 1 = 0$. So the sum is divisible by 24, and $25^n - 24n - 1$ is divisible by $24 \cdot 24 = 576$.
:::
