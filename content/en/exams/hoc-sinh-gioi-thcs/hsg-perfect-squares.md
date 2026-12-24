---
title: "Gifted maths: perfect squares"
description: "Perfect squares for grades 7–9 competitions: remainders, squeezing between consecutive squares, factor pairs and digit problems, with solutions."
minutes: 120
type: pack
---

Perfect squares keep coming back in the number theory questions of grade 7–9 competitions. There are three main kinds: prove that a number is (or is not) a perfect square, find $n$ so that an expression is a perfect square, and problems about digits. You will need congruences ([Topic 1](lesson:hsg-divisibility)), prime factorisation ([Topic 2](lesson:hsg-primes-gcd-lcm)) and the standard algebraic identities.

## Key ideas

**1. Definition.** A perfect square is the square of an integer: $0, 1, 4, 9, 16, 25, \dots$

**2. Last digits.**

- A perfect square can end only in $0, 1, 4, 5, 6, 9$; it never ends in $2, 3, 7, 8$.
- A perfect square that ends in 5 ends in 25, because $(10k + 5)^2 = 100k(k + 1) + 25$.
- If the tens digit of a perfect square is odd, its units digit is 6. *Proof:* for $a = 10k + b$ ($0 \le b \le 9$), $a^2 = 100k^2 + 20kb + b^2$. The part $100k^2 + 20kb$ has an even tens digit and units digit 0, so the tens digit of $a^2$ is odd exactly when the tens digit of $b^2$ is odd. Among $0, 1, 4, 9, 16, 25, 36, 49, 64, 81$, only 16 and 36 have an odd tens digit, and both end in 6.

**3. Remainders modulo 3, 4, 5, 8, 9.** For every integer $a$:

- $a^2 \equiv 0$ or $1 \pmod 3$; $a^2 \equiv 0$ or $1 \pmod 4$;
- $a^2 \equiv 0, 1$ or $4 \pmod 5$; $a^2 \equiv 0, 1, 4$ or $7 \pmod 9$;
- $a^2 \equiv 0, 1$ or $4 \pmod 8$. More precisely, if $a$ is odd, then $a^2 \equiv 1 \pmod 8$ (because $a^2 - 1 = (a - 1)(a + 1)$ is a product of two consecutive even numbers); if $a = 2k$, then $a^2 = 4k^2 \equiv 0$ or $4 \pmod 8$.

So a number of the form $3k + 2$, $4k + 2$, $4k + 3$, $8k + 3$, $8k + 5$, $8k + 6$ or $8k + 7$ is never a perfect square.

**4. Prime divisors.** If a perfect square $a^2$ is divisible by a prime $p$, then $a^2$ is divisible by $p^2$. In general, an integer $n > 1$ is a perfect square if and only if every exponent in its prime factorisation is even. As a consequence, a positive integer is a perfect square if and only if it has an odd number of divisors.

**5. Squeezing between consecutive squares.** If $k^2 < A < (k + 1)^2$ for a non-negative integer $k$, then $A$ is not a perfect square. In "find $n$" problems we use it like this: if $A$ is a perfect square and $A > k^2$ (with $k \ge 0$), then $A \ge (k + 1)^2$.

**6. Difference of two squares.** The equation $k^2 - m^2 = c$ can be written as $(k - m)(k + m) = c$. The two factors $k - m$ and $k + m$ are both even or both odd, because their sum is $2k$.

**7. A product of two coprime numbers.** If $a, b$ are non-negative integers with $\gcd(a, b) = 1$ and $ab$ is a perfect square, then both $a$ and $b$ are perfect squares.

**8. Numbers with repeated digits.** Let $a = \underbrace{11\ldots1}_{n}$ (the digit 1 written $n$ times). Then $9a + 1 = 10^n$, and the number made of $2n$ digits 1 equals $a \cdot 10^n + a = 9a^2 + 2a$. This is the main tool for proving that numbers with a digit pattern are perfect squares.

## Problem types and worked examples

### Type 1: Proving that a number is a perfect square

Method: rewrite the number as $(\ldots)^2$. For a product of four factors, pair them so that the two products share a common part, and let the new variable be the average of the two products. For numbers with repeated digits, put $a = \underbrace{11\ldots1}_{n}$ and use $10^n = 9a + 1$.

:::example
Prove that $A = (n + 1)(n + 3)(n + 5)(n + 7) + 16$ is a perfect square for every integer $n$.

**Solution.** Pair the first factor with the fourth, and the second with the third:
$$(n + 1)(n + 7) = n^2 + 8n + 7, \qquad (n + 3)(n + 5) = n^2 + 8n + 15.$$
Put $t = n^2 + 8n + 11$ (the average of the two products). Then
$$A = (t - 4)(t + 4) + 16 = t^2 - 16 + 16 = t^2 = (n^2 + 8n + 11)^2.$$
Since $n^2 + 8n + 11$ is an integer, $A$ is a perfect square.
:::

:::example
Let $n$ be a positive integer. Let $P$ be the number made of $2n$ digits 1, and let $Q$ be the number made of $n$ digits 1 followed by the units digit 4 (for example, $n = 3$ gives $P = 111111$, $Q = 1114$). Prove that $D = P + Q$ is a perfect square.

**Solution.** Put $a = \underbrace{11\ldots1}_{n}$, so $10^n = 9a + 1$. Then
$$P = a \cdot 10^n + a = a(9a + 1) + a = 9a^2 + 2a, \qquad Q = 10a + 4.$$
Therefore
$$D = 9a^2 + 2a + 10a + 4 = 9a^2 + 12a + 4 = (3a + 2)^2.$$
So $D$ is a perfect square. In fact, $3a + 2 = \underbrace{33\ldots3}_{n-1}5$ (that is, $n - 1$ digits 3 followed by 5). Check: $n = 1$: $11 + 14 = 25 = 5^2$; $n = 2$: $1111 + 114 = 1225 = 35^2$.
:::

### Type 2: Proving that a number is not a perfect square

Method:

- Look at the last digit (or the last two digits).
- Look at the remainder modulo 3, 4, 8 or 9 and show that it is one that a perfect square cannot have.
- Squeeze the number between two consecutive perfect squares.

:::example
Prove that these numbers are not perfect squares:

a) $A = 2026^{2027} + 3$; b) $B = 10^{2026} + 5$; c) $C = 1 + 3 + 3^2 + 3^3 + \dots + 3^{2026}$.

**Solution.** a) Since $2026$ is even, $2026^{2027}$ is divisible by $2^{2027}$, and in particular by 4. So $A \equiv 3 \pmod 4$. A perfect square leaves remainder 0 or 1 modulo 4, so $A$ is not a perfect square.

b) $B = 100\ldots005$ ends in $05$. A perfect square that ends in 5 must end in 25, so $B$ is not a perfect square.

c) Work modulo 8: $3^2 = 9 \equiv 1 \pmod 8$, so $3^{2j} \equiv 1$ and $3^{2j+1} \equiv 3 \pmod 8$. The sum $C$ has 2027 terms $3^0, 3^1, \dots, 3^{2026}$. Of these, 1014 have an even exponent ($0, 2, \dots, 2026$) and 1013 have an odd exponent. Therefore
$$C \equiv 1014 \cdot 1 + 1013 \cdot 3 = 4053 = 8 \cdot 506 + 5 \equiv 5 \pmod 8.$$
A perfect square leaves remainder 0, 1 or 4 modulo 8, so $C$ is not a perfect square.

*Remark.* In part c), modulo 4 is not enough, because $C \equiv 1 \pmod 4$. When one modulus does not settle the question, try a larger one.
:::

:::example
Prove that $A = n^4 + 2n^3 + 3n^2 + 2n$ is not a perfect square for any positive integer $n$.

**Solution.** We have
$$(n^2 + n)^2 = n^4 + 2n^3 + n^2, \qquad (n^2 + n + 1)^2 = n^4 + 2n^3 + 3n^2 + 2n + 1.$$
Therefore $A = (n^2 + n + 1)^2 - 1 < (n^2 + n + 1)^2$, and $A - (n^2 + n)^2 = 2n^2 + 2n > 0$ for $n \ge 1$. So
$$(n^2 + n)^2 < A < (n^2 + n + 1)^2.$$
The number $A$ lies strictly between two consecutive perfect squares, so it is not a perfect square.
:::

### Type 3: Finding $n$ by squeezing

Method: compare the expression $A(n)$ with the squares of polynomials close to it (with the same leading coefficient). When $n$ is large enough, $A$ is trapped between two consecutive perfect squares, so it cannot be a perfect square. Only a few small values of $n$ are left to test directly.

:::example
Find all non-negative integers $n$ such that $A = n^2 + 5n + 13$ is a perfect square.

**Solution.** We have $A - (n + 2)^2 = n^2 + 5n + 13 - (n^2 + 4n + 4) = n + 9 > 0$, so $A > (n + 2)^2$. If $A$ is a perfect square, then $A \ge (n + 3)^2$, that is,
$$n^2 + 5n + 13 \ge n^2 + 6n + 9 \iff n \le 4.$$
Test $n = 0, 1, 2, 3, 4$: $A$ equals $13, 19, 27, 37, 49$ in turn. Only $49 = 7^2$ is a perfect square.

So $n = 4$.
:::

### Type 4: Finding $n$ with factor pairs

Method: rewrite the condition $A(n) = k^2$ as $k^2 - (\ldots)^2 = c$ (a constant) and factorise it as $(k - \ldots)(k + \ldots) = c$. Then go through the factor pairs of $c$, keeping an eye on the signs, the order and the parity of the two factors. For expressions with powers $2^n$ or $3^n$, first use remainders to rule out odd $n$.

:::example
Find all non-negative integers $n$ such that $n^2 + 2n + 40$ is a perfect square.

**Solution.** Suppose $n^2 + 2n + 40 = k^2$ with $k$ a non-negative integer. Then $k^2 = (n + 1)^2 + 39 > (n + 1)^2$, so $k > n + 1$, and
$$k^2 - (n + 1)^2 = 39 \iff (k - n - 1)(k + n + 1) = 39.$$
Both factors are positive integers and $k - n - 1 < k + n + 1$. Since $39 = 1 \cdot 39 = 3 \cdot 13$:

- $k - n - 1 = 1$, $k + n + 1 = 39$: subtracting gives $2(n + 1) = 38$, so $n = 18$ (and $k = 20$).
- $k - n - 1 = 3$, $k + n + 1 = 13$: this gives $2(n + 1) = 10$, so $n = 4$ (and $k = 8$).

Check: $n = 4$: $16 + 8 + 40 = 64 = 8^2$; $n = 18$: $324 + 36 + 40 = 400 = 20^2$. So $n \in \{4, 18\}$.
:::

:::example
Find all non-negative integers $n$ such that $2^n + 33$ is a perfect square.

**Solution.** For $n = 0$: $2^0 + 33 = 34$ is not a perfect square.

For odd $n$: $2 \equiv -1 \pmod 3$, so $2^n \equiv (-1)^n = -1 \equiv 2 \pmod 3$. As $33 \equiv 0 \pmod 3$, we get $2^n + 33 \equiv 2 \pmod 3$. A perfect square leaves remainder 0 or 1 modulo 3, so odd $n$ are rejected.

For even $n$, put $n = 2m$ ($m \ge 1$) and suppose $2^{2m} + 33 = k^2$ ($k \ge 0$). Then $k > 2^m$ and
$$(k - 2^m)(k + 2^m) = 33.$$
Both factors are positive integers and the first is smaller, so $(k - 2^m, k + 2^m) \in \{(1, 33), (3, 11)\}$. Subtracting gives $2 \cdot 2^m = 32$ or $2 \cdot 2^m = 8$, so $m = 4$ or $m = 2$, that is, $n = 8$ or $n = 4$.

Check: $2^4 + 33 = 49 = 7^2$; $2^8 + 33 = 289 = 17^2$. So $n \in \{4, 8\}$.
:::

### Type 5: Digits of perfect squares

Method: write the number in terms of its digits or of blocks of digits (for example, $\overline{abcd} = 100 \cdot \overline{ab} + \overline{cd}$) and bound its square root. Then use divisibility, usually by a prime, until very few cases are left.

:::example
Find the four-digit perfect square $\overline{abcd}$ for which the number $\overline{ab}$ is exactly 4 more than the number $\overline{cd}$ (here $\overline{cd} = 10c + d$, and the digit $c$ may be 0).

**Solution.** Let the number be $N = k^2$. Since $1000 \le N \le 9999$, we have $32 \le k \le 99$. Put $x = \overline{ab}$. Then $\overline{cd} = x - 4$ and
$$N = 100x + (x - 4) = 101x - 4.$$
So $k^2 - 400 = 101x - 404 = 101(x - 4)$, that is,
$$(k - 20)(k + 20) = 101(x - 4).$$
Since 101 is prime, $101 \mid k - 20$ or $101 \mid k + 20$. For $32 \le k \le 99$ we have $12 \le k - 20 \le 79$, which is never divisible by 101. And $52 \le k + 20 \le 119$, so $k + 20 = 101$ and $k = 81$.

Then $N = 81^2 = 6561$, and indeed $65 - 61 = 4$. The number is $6561$.
:::

## Common mistakes

:::warning
- Believing that a number ending in $0, 1, 4, 5, 6, 9$ (or leaving remainder 0 or 1 modulo 4) must be a perfect square. This is only a necessary condition. It can be used only to prove that a number is **not** a perfect square.
- In an equation $(k - m)(k + m) = c$: missing some factor pairs, forgetting that the two factors must have the same parity, or, when $n$ may be a negative integer, forgetting to work with $|n|$ or with negative divisors.
- When squeezing, proving only $A < (k + 1)^2$ and forgetting $A > k^2$; or using an inequality that holds only for large $n$ and forgetting to test the small values (in Example 5, $n = 4$ is exactly such a value, and it is the answer).
- Using "if $ab$ is a perfect square then so are $a$ and $b$" when $a, b$ are not coprime (false: $2 \cdot 8 = 16$, but 2 and 8 are not perfect squares).
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Which of the three numbers $A = 10^{50} + 7$, $B = 2^{2026} + 2$, $C = 3^{2026} + 3^{2027}$ is a perfect square? Explain.

::solution
$A = 100\ldots007$ ends in 7, so it is not a perfect square.

$B$: since $4 \mid 2^{2026}$, $B \equiv 2 \pmod 4$, so it is not a perfect square.

$C = 3^{2026}(1 + 3) = 4 \cdot 3^{2026} = \left(2 \cdot 3^{1013}\right)^2$ is a perfect square.

Answer: only $C$ is a perfect square.
:::

:::exercise
Prove that $(n + 2)(n + 4)(n + 6)(n + 8) + 16$ is a perfect square for every integer $n$.

::solution
We have $(n + 2)(n + 8) = n^2 + 10n + 16$ and $(n + 4)(n + 6) = n^2 + 10n + 24$. Put $t = n^2 + 10n + 20$. The expression equals $(t - 4)(t + 4) + 16 = t^2 = (n^2 + 10n + 20)^2$, which is a perfect square.
:::

:::exercise
Find all non-negative integers $n$ such that $n^2 + 2n + 13$ is a perfect square.

::solution
Suppose $n^2 + 2n + 13 = k^2$ ($k \ge 0$). Then $k^2 - (n + 1)^2 = 12$, $k > n + 1$, and $(k - n - 1)(k + n + 1) = 12$. The two factors are positive integers of the same parity (their sum is $2k$) and the first is smaller, so the only pair is $(2, 6)$ (the pairs $(1, 12), (3, 4)$ have different parity). So $k = 4$, $n + 1 = 2$, $n = 1$. Check: $1 + 2 + 13 = 16 = 4^2$. Answer: $n = 1$.
:::

:::exercise
Prove that the sum of the squares of four consecutive integers is never a perfect square.

::solution
Let the four integers be $n, n + 1, n + 2, n + 3$. The sum of their squares is
$$n^2 + (n + 1)^2 + (n + 2)^2 + (n + 3)^2 = 4n^2 + 12n + 14 = 4(n^2 + 3n + 3) + 2,$$
which leaves remainder 2 modulo 4. A perfect square leaves remainder 0 or 1 modulo 4, so the sum is not a perfect square.
:::

:::exercise
Find the digits $x, y$ such that the number $\overline{1x5y}$ is a perfect square.

::solution
The tens digit of $\overline{1x5y}$ is 5, which is odd, so by Key idea 2 the units digit is $y = 6$. The number is $k^2$ with $1000 \le k^2 \le 1999$, so $32 \le k \le 44$. As $k^2$ ends in 6, $k$ ends in 4 or 6, so $k \in \{34, 36, 44\}$. We have $34^2 = 1156$, $36^2 = 1296$, $44^2 = 1936$, and only $1156$ has tens digit 5. Answer: $x = 1$, $y = 6$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Let $n$ be a positive integer. Take the number written as $n$ digits 9, then $n$ digits 0, then the two digits 2 and 5 (for $n = 2$ this is $990025$). Prove that it is a perfect square.

::solution
The number equals
$$(10^n - 1) \cdot 10^{n+2} + 25 = 10^{2n+2} - 10 \cdot 10^{n+1} + 25 = \left(10^{n+1} - 5\right)^2.$$
Since $10^{n+1} - 5 = \underbrace{99\ldots9}_{n}5$ is a positive integer, the number is a perfect square. (For example, $95^2 = 9025$ and $995^2 = 990025$.)
:::

:::exercise
Find all integers $n$ such that $n^2 - 4n + 29$ is a perfect square.

::solution
Put $m = |n - 2| \ge 0$. Suppose $n^2 - 4n + 29 = (n - 2)^2 + 25 = k^2$ with $k \ge 0$. Then $k^2 - m^2 = 25$, so $k > m$ and $(k - m)(k + m) = 25$ with $0 < k - m \le k + m$. So $(k - m, k + m) \in \{(1, 25), (5, 5)\}$:
- $(1, 25)$: $k = 13$, $m = 12$, so $n - 2 = \pm 12$ and $n \in \{14, -10\}$;
- $(5, 5)$: $k = 5$, $m = 0$, so $n = 2$.

Check: $n = 2$: $25 = 5^2$; $n = 14$: $196 - 56 + 29 = 169 = 13^2$; $n = -10$: $100 + 40 + 29 = 169$. Answer: $n \in \{-10, 2, 14\}$.
:::

:::exercise
Let $n$ be a non-negative integer such that $n + 1$ and $3n + 1$ are both perfect squares. Prove that $n$ is divisible by 8. Give two positive values of $n$ with this property.

::solution
Put $n + 1 = a^2$ and $3n + 1 = b^2$.

*$n$ is even.* Suppose $n$ is odd. Then $a^2 = n + 1$ is even, so $a$ is even and $4 \mid a^2$, that is, $n \equiv 3 \pmod 4$. So $3n + 1 \equiv 10 \equiv 2 \pmod 4$, which is not a perfect square: a contradiction. Hence $n$ is even.

*$n$ is divisible by 8.* As $n$ is even, $n + 1$ and $3n + 1$ are odd, so $a, b$ are odd. So $a^2 \equiv 1 \pmod 8$, and $n = a^2 - 1 \equiv 0 \pmod 8$.

Examples: $n = 8$ ($9 = 3^2$, $25 = 5^2$) and $n = 120$ ($121 = 11^2$, $361 = 19^2$).
:::

:::exercise
Find all non-negative integers $n$ such that $n^2 + 3n$ is a perfect square.

::solution
For $n \ge 2$: $(n + 1)^2 = n^2 + 2n + 1 < n^2 + 3n$ (because $n > 1$) and $n^2 + 3n < n^2 + 4n + 4 = (n + 2)^2$. So $n^2 + 3n$ lies strictly between two consecutive perfect squares and is not a perfect square. Test the rest: $n = 0$ gives $0 = 0^2$, which works; $n = 1$ gives $4 = 2^2$, which works. Answer: $n \in \{0, 1\}$.
:::

:::exercise
a) Prove that the sum of two odd perfect squares is never a perfect square.

b) Positive integers $x, y, z$ satisfy $x^2 + y^2 = z^2$. Prove that $xy$ is divisible by 6.

::solution
a) For two odd numbers $2a + 1$ and $2b + 1$,
$$(2a + 1)^2 + (2b + 1)^2 = 4(a^2 + a + b^2 + b) + 2,$$
which leaves remainder 2 modulo 4, so it is not a perfect square.

b) *Divisible by 2:* if $x, y$ were both odd, then by part a) $x^2 + y^2$ would not be a perfect square, contrary to $x^2 + y^2 = z^2$. So at least one of $x, y$ is even, and $2 \mid xy$.

*Divisible by 3:* if neither $x$ nor $y$ were divisible by 3, then $x^2 \equiv y^2 \equiv 1 \pmod 3$, so $z^2 = x^2 + y^2 \equiv 2 \pmod 3$, which is impossible. So at least one of them is divisible by 3, and $3 \mid xy$.

Since $\gcd(2, 3) = 1$, we get $6 \mid xy$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Find all integers $n$ such that $A = n^4 + 2n^3 + 2n^2 + n + 7$ is a perfect square.

::solution
Put $t = n^2 + n = n(n + 1)$. Since $n(n+1)$ is a product of two consecutive integers, $t \ge 0$. We have $A = t^2 + t + 7 > t^2$. If $A = s^2$ with $s \ge 0$, then $s > t \ge 0$, so $s \ge t + 1$ and $A \ge (t + 1)^2$, that is,
$$t^2 + t + 7 \ge t^2 + 2t + 1 \iff t \le 6 \iff n^2 + n - 6 \le 0 \iff (n + 3)(n - 2) \le 0 \iff -3 \le n \le 2.$$
Test the values: $n = -3$ and $n = 2$ give $t = 6$, $A = 49 = 7^2$; $n = -2$ and $n = 1$ give $t = 2$, $A = 13$; $n = -1$ and $n = 0$ give $t = 0$, $A = 7$. Answer: $n \in \{-3, 2\}$.
:::

:::exercise
Let $n$ be a non-negative integer such that $2n + 1$ and $5n + 1$ are both perfect squares. Prove that $n$ is divisible by 24. Give one positive value of $n$ with this property.

::solution
Put $2n + 1 = a^2$ and $5n + 1 = b^2$.

*Divisible by 8.* $a^2 = 2n + 1$ is odd, so $a$ is odd and $a^2 \equiv 1 \pmod 8$. So $8 \mid 2n$ and $4 \mid n$. Then $n$ is even, so $5n + 1$ is odd, $b$ is odd and $b^2 \equiv 1 \pmod 8$. So $8 \mid 5n$, and since $\gcd(5, 8) = 1$, $8 \mid n$.

*Divisible by 3.* Suppose $n$ is not divisible by 3.
- If $n \equiv 2 \pmod 3$, then $2n + 1 \equiv 5 \equiv 2 \pmod 3$, which is not a perfect square: rejected.
- If $n \equiv 1 \pmod 3$, then $a^2 = 2n + 1 \equiv 0$ and $b^2 = 5n + 1 \equiv 0 \pmod 3$. So $3 \mid a$ and $3 \mid b$, and both $a^2$ and $b^2$ are divisible by 9. Then $9 \mid b^2 - a^2 = 3n$, that is, $3 \mid n$: a contradiction.

So $3 \mid n$. Since $\gcd(3, 8) = 1$, we get $24 \mid n$.

Example: $n = 24$ gives $2n + 1 = 49 = 7^2$ and $5n + 1 = 121 = 11^2$.
:::

:::exercise
Find all four-digit perfect squares $\overline{abcd}$ for which the number $\overline{ab}$ is exactly 16 more than the number $\overline{cd}$ (here $\overline{cd} = 10c + d$, and the digit $c$ may be 0).

::solution
Let $N = k^2$ with $32 \le k \le 99$ and $x = \overline{ab}$. Then $\overline{cd} = x - 16$ and $N = 100x + x - 16 = 101x - 16$. So
$$k^2 - 1600 = 101(x - 16), \quad \text{that is,} \quad (k - 40)(k + 40) = 101(x - 16).$$
Since 101 is prime, $101 \mid k - 40$ or $101 \mid k + 40$.
- $-8 \le k - 40 \le 59$, so $101 \mid k - 40$ only when $k - 40 = 0$, that is, $k = 40$ and $N = 1600$.
- $72 \le k + 40 \le 139$, so $101 \mid k + 40$ only when $k + 40 = 101$, that is, $k = 61$ and $N = 3721$.

Check: $1600$: $16 - 00 = 16$; $3721$: $37 - 21 = 16$. Answer: $1600$ and $3721$.
:::

:::exercise
Find all non-negative integers $n$ such that $3^n + 19$ is a perfect square.

::solution
For $n = 0$: $3^0 + 19 = 20$ is not a perfect square. For odd $n$: $3 \equiv -1 \pmod 4$, so $3^n \equiv -1 \equiv 3 \pmod 4$ and $3^n + 19 \equiv 22 \equiv 2 \pmod 4$, which is not a perfect square. For $n = 2m$ ($m \ge 1$): suppose $3^{2m} + 19 = k^2$. Then $(k - 3^m)(k + 3^m) = 19$. As 19 is prime and $0 < k - 3^m < k + 3^m$, we get $k - 3^m = 1$ and $k + 3^m = 19$, so $3^m = 9$, $m = 2$, $n = 4$. Check: $3^4 + 19 = 100 = 10^2$. Answer: $n = 4$.
:::

:::exercise
Integers $a, b, c$ satisfy $ab + bc + ca = 9$. Prove that $(a^2 + 9)(b^2 + 9)(c^2 + 9)$ is a perfect square.

::solution
Replace $9$ by $ab + bc + ca$:
$$a^2 + 9 = a^2 + ab + bc + ca = a(a + b) + c(a + b) = (a + b)(a + c).$$
In the same way, $b^2 + 9 = (b + a)(b + c)$ and $c^2 + 9 = (c + a)(c + b)$. Multiply the three equalities:
$$(a^2 + 9)(b^2 + 9)(c^2 + 9) = \left[(a + b)(b + c)(c + a)\right]^2.$$
Since $(a + b)(b + c)(c + a)$ is an integer, the product is a perfect square. (For example, $a = b = 1$, $c = 4$: $ab + bc + ca = 9$ and $10 \cdot 10 \cdot 25 = 2500 = 50^2$, which is $(2 \cdot 5 \cdot 5)^2$.)
:::
