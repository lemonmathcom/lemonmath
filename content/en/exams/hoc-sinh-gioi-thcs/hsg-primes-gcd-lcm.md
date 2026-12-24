---
title: "Gifted maths: primes, GCD and LCM"
description: "Primes, greatest common divisors, least common multiples and counting divisors for grades 6–7 competitions, with examples and three levels of practice."
minutes: 120
type: pack
---

Primes, greatest common divisors and least common multiples lie behind every number theory problem in grade 6–7 competitions. Later they return in questions such as "find the primes $p$ such that..." or "prove that this fraction is in lowest terms". You should be able to write a number as a product of primes quickly, and you should know the divisibility facts from [Topic 1](lesson:hsg-divisibility).

## Key ideas

**1. Primes and composite numbers.** A prime is a whole number greater than 1 whose only positive divisors are 1 and itself. A whole number greater than 1 that is not prime is called composite. The numbers 0 and 1 are neither prime nor composite.

- 2 is the only even prime; every prime greater than 2 is odd.
- Every prime greater than 3 has the form $6k + 1$ or $6k - 1$ (the forms $6k, 6k \pm 2, 6k + 3$ are divisible by 2 or 3).
- Every odd prime has the form $4k + 1$ or $4k + 3$.
- If a whole number $n > 1$ has no prime divisor less than or equal to $\sqrt{n}$, then $n$ is prime.
- If $p$ is prime and $p \mid ab$, then $p \mid a$ or $p \mid b$.
- **A key technique:** to prove that $A$ is composite, show that $A$ has a divisor $d$ with $1 < d < A$ (often $A$ is divisible by 2, 3 or 5 and is greater than that number), or factorise $A$ into two factors that are both greater than 1.

**2. There are infinitely many primes.** Suppose there were only finitely many primes $p_1, p_2, \dots, p_k$. Consider $N = p_1 p_2 \cdots p_k + 1 > 1$. The number $N$ has at least one prime divisor, but $N$ leaves remainder 1 when divided by each $p_i$, a contradiction.

**3. Prime factorisation.** Every whole number $n > 1$ can be written in exactly one way (apart from the order) as
$$n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k},$$
where $p_1, \dots, p_k$ are distinct primes and $a_i \ge 1$.

**Number of divisors:** the number of positive divisors of $n$ is $d(n) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$, because each divisor has the form $p_1^{b_1}\cdots p_k^{b_k}$ with $0 \le b_i \le a_i$, and there are $a_i + 1$ choices for each $b_i$.

**4. GCD and LCM.**

- If $d = \gcd(a, b)$, then $a = dm$, $b = dn$ with $\gcd(m, n) = 1$, and $\operatorname{lcm}(a, b) = dmn$.
- For two positive integers, $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = ab$. (This is **not** true for three numbers.)
- $\gcd(a, b) = \gcd(a - b, b) = \gcd(a - kb, b)$; Euclid's algorithm is based on this.
- Two consecutive integers are coprime; two consecutive odd numbers are coprime.
- **Eliminating $n$:** to find $\gcd(un + v, u'n + v')$, call it $d$. Then $d$ divides $u'(un + v) - u(u'n + v') = u'v - uv'$, which is a constant.

## Problem types and worked examples

### Type 1: Finding primes that satisfy a condition

Method: look at the remainder of $p$ modulo a small number (2, 3, 4, 5, 6). Apart from a few special values, one of the given numbers turns out to be divisible by that small number and greater than it, so it is composite. For an equation in primes, rewrite it as a product and use what you know about the divisors of a prime.

:::example
Find all primes $p$ such that $p + 8$ and $p + 16$ are both prime.

**Solution.** Look at the remainder of $p$ modulo 3.

- If $p = 3k + 1$ ($k \ge 0$), then $p + 8 = 3k + 9 = 3(k + 3)$ is divisible by 3 and greater than 3, so it is composite: rejected.
- If $p = 3k + 2$, then $p + 16 = 3k + 18 = 3(k + 6)$ is divisible by 3 and greater than 3, so it is composite: rejected.
- If $3 \mid p$, then $p = 3$ (because $p$ is prime). Then $p + 8 = 11$ and $p + 16 = 19$ are both prime.

So $p = 3$.
:::

:::example
Find all pairs of primes $(p, q)$ such that $p^2 = 8q + 1$.

**Solution.** Since $p^2 = 8q + 1$ is odd, $p$ is odd. Put $p = 2k + 1$ with $k \ge 1$. Then
$$8q = p^2 - 1 = (p - 1)(p + 1) = 2k(2k + 2) = 4k(k + 1),$$
so $k(k + 1) = 2q$.

- If $k = 1$, then $2q = 2$ and $q = 1$, which is not prime: rejected.
- If $k \ge 2$, then $k + 1 = \dfrac{2q}{k} \le q$. Both $k$ and $k + 1$ are divisors of $2q$ that are greater than 1 and less than $2q$. But the only divisors of $2q$ (with $q$ prime) are $1, 2, q, 2q$, so $\{k, k + 1\} \subset \{2, q\}$. As $k < k + 1$, we get $k = 2$ and $k + 1 = q$, that is, $q = 3$ and $p = 5$.

Check: $5^2 = 25 = 8 \cdot 3 + 1$. So $(p, q) = (5, 3)$.
:::

### Type 2: Proving that a number is composite, and properties of primes

Method: use the form $6k \pm 1$, or $3k + 1$ and $3k + 2$, for primes greater than 3. For a polynomial expression, add and subtract a term to get a difference of two squares, then factorise.

:::example
Let $p$ be a prime greater than 3 such that $8p + 1$ is also prime. Prove that $4p + 1$ is composite.

**Solution.** Since $p$ is a prime greater than 3, it is not divisible by 3, so $p = 3k + 1$ or $p = 3k + 2$ ($k \ge 0$).

- If $p = 3k + 1$, then $8p + 1 = 24k + 9 = 3(8k + 3)$ is divisible by 3 and greater than 3, so $8p + 1$ is composite. This contradicts the assumption.
- Therefore $p = 3k + 2$. Then $4p + 1 = 12k + 9 = 3(4k + 3)$ is divisible by 3 and $4p + 1 > 3$, so $4p + 1$ is composite.

(For example, $p = 5$: $8p + 1 = 41$ is prime and $4p + 1 = 21 = 3 \cdot 7$; $p = 11$: $89$ is prime and $45$ is composite.)
:::

:::example
Prove that $A = n^4 + 64$ is composite for every non-negative integer $n$.

**Solution.** Add and subtract $16n^2$:
$$A = n^4 + 16n^2 + 64 - 16n^2 = (n^2 + 8)^2 - (4n)^2 = (n^2 - 4n + 8)(n^2 + 4n + 8).$$

For $n = 0$: $A = 64 = 2^6$ is composite.

For $n \ge 1$: the first factor is $n^2 - 4n + 8 = (n - 2)^2 + 4 \ge 4 > 1$, and the second factor is $n^2 + 4n + 8 \ge 13 > 1$. So $A$ is a product of two whole numbers greater than 1, and $A$ is composite.

*Remark.* The trick of adding and subtracting to get a difference of two squares works for every expression of the form $n^4 + 4k^4$: $n^4 + 4k^4 = (n^2 - 2kn + 2k^2)(n^2 + 2kn + 2k^2)$. Here $64 = 4 \cdot 2^4$.
:::

### Type 3: GCD, coprime numbers and fractions in lowest terms

Method: let $d$ be the GCD of the two expressions and eliminate $n$, so that $d$ divides a constant $c$. Then find when $d$ equals each divisor of $c$. A fraction $\dfrac{a}{b}$ is in lowest terms if and only if $\gcd(a, b) = 1$.

:::example
a) Prove that the fraction $\dfrac{3n + 5}{5n + 8}$ is in lowest terms for every non-negative integer $n$.

b) Find all non-negative integers $n$ for which the fraction $\dfrac{2n + 3}{7n + 1}$ can be simplified.

**Solution.** a) Let $d = \gcd(3n + 5, 5n + 8)$ ($d \ge 1$). Then $d \mid 5(3n + 5) = 15n + 25$ and $d \mid 3(5n + 8) = 15n + 24$, so $d \mid (15n + 25) - (15n + 24) = 1$. Hence $d = 1$ and the fraction is in lowest terms.

b) Let $d = \gcd(2n + 3, 7n + 1)$. Then $d \mid 7(2n + 3) - 2(7n + 1) = 19$. Since 19 is prime, $d \in \{1, 19\}$. The fraction can be simplified if and only if $d = 19$.

We show that $d = 19 \iff 19 \mid 2n + 3$. One direction is clear. Conversely, if $19 \mid 2n + 3$, then $2(7n + 1) = 7(2n + 3) - 19$ is divisible by 19. As $\gcd(2, 19) = 1$, we get $19 \mid 7n + 1$, so $d = 19$.

Now $19 \mid 2n + 3 \iff 19 \mid (2n + 3) - 19 = 2(n - 8) \iff 19 \mid n - 8$ (because $\gcd(2, 19) = 1$). So the fraction can be simplified if and only if $n = 19k + 8$ with $k = 0, 1, 2, \ldots$ (Check with $n = 8$: $\dfrac{19}{57} = \dfrac{1}{3}$.)
:::

### Type 4: Finding two numbers from their GCD, LCM and other conditions

Method: put $d = \gcd(a, b)$, $a = dm$, $b = dn$ with $\gcd(m, n) = 1$. Then $\operatorname{lcm}(a, b) = dmn$ and $ab = d^2 mn$. Substitute to find $d$, then list the pairs $(m, n)$ that are **coprime**.

:::example
Find two positive integers $a, b$ with $a \le b$, given that $ab = 4320$ and $\operatorname{lcm}(a, b) = 360$.

**Solution.** We have $\gcd(a, b) = \dfrac{ab}{\operatorname{lcm}(a, b)} = \dfrac{4320}{360} = 12$. Put $a = 12m$, $b = 12n$, where $m, n$ are positive integers, $\gcd(m, n) = 1$ and $m \le n$. Then $\operatorname{lcm}(a, b) = 12mn = 360$, so $mn = 30$.

The ways to write $30 = m \cdot n$ with $m \le n$ are $1 \cdot 30$, $2 \cdot 15$, $3 \cdot 10$, $5 \cdot 6$, and in all four the factors are coprime. Therefore
$$(a, b) \in \{(12, 360),\ (24, 180),\ (36, 120),\ (60, 72)\}.$$

Check, for example, $(60, 72)$: $60 \cdot 72 = 4320$ and $\operatorname{lcm}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360$. The other pairs are checked in the same way.
:::

### Type 5: The number of divisors

Method: factorise $n = p_1^{a_1}\cdots p_k^{a_k}$ and use the formula $d(n) = (a_1 + 1)\cdots(a_k + 1)$. For "the smallest number with exactly $N$ divisors", list every way to write $N$ as a product of factors greater than 1. In each case give the larger exponents to the smaller primes, then compare.

:::example
Find the smallest positive integer with exactly 18 divisors.

**Solution.** Suppose $n = p_1^{a_1}\cdots p_k^{a_k}$ has $(a_1 + 1)\cdots(a_k + 1) = 18$. The ways to write 18 as a product of factors greater than 1 (ignoring order) are $18$; $9 \cdot 2$; $6 \cdot 3$; $3 \cdot 3 \cdot 2$. They give:

- $n = p^{17} \ge 2^{17} = 131072$;
- $n = p^8 q \ge 2^8 \cdot 3 = 768$;
- $n = p^5 q^2 \ge 2^5 \cdot 3^2 = 288$;
- $n = p^2 q^2 r$ with $p, q, r$ distinct. The smallest value uses the primes 2, 3, 5 with exponent 1 on 5: $n = 2^2 \cdot 3^2 \cdot 5 = 180$ (the other arrangements give $2^2 \cdot 5^2 \cdot 3 = 300$ and $3^2 \cdot 5^2 \cdot 2 = 450$, and larger primes give even larger numbers).

Comparing these, the smallest number is $180 = 2^2 \cdot 3^2 \cdot 5$, with $(2 + 1)(2 + 1)(1 + 1) = 18$ divisors.
:::

:::example
A positive integer has the form $n = 2^x \cdot 5^y$, where $x, y$ are non-negative integers. The number $2n$ has exactly 4 more divisors than $n$, and $5n$ has exactly 5 more divisors than $n$. Find $n$.

**Solution.** We have $d(n) = (x + 1)(y + 1)$. Since $2n = 2^{x+1} 5^y$, $d(2n) = (x + 2)(y + 1)$. Since $5n = 2^x 5^{y+1}$, $d(5n) = (x + 1)(y + 2)$.

By the conditions, $d(2n) - d(n) = (y + 1) = 4$, so $y = 3$; and $d(5n) - d(n) = (x + 1) = 5$, so $x = 4$.

So $n = 2^4 \cdot 5^3 = 2000$. Check: $d(2000) = 5 \cdot 4 = 20$, $d(4000) = d(2^5 \cdot 5^3) = 24$, $d(10000) = d(2^4 \cdot 5^4) = 25$, and indeed $24 - 20 = 4$ and $25 - 20 = 5$.
:::

## Common mistakes

:::warning
- Treating 1 as a prime, or arguing "$p$ is prime, so $p$ is odd" without looking at $p = 2$ separately.
- Concluding that "$A$ is divisible by 3, so $A$ is composite" without checking that $A > 3$ (for $p = 3$, the number $p$ is divisible by 3 but it is still prime).
- Putting $a = dm$, $b = dn$ but forgetting the condition $\gcd(m, n) = 1$. Then pairs such as $m = 2, n = 4$ slip in, and the true GCD of $a, b$ is no longer $d$.
- Using $\gcd(a, b, c) \cdot \operatorname{lcm}(a, b, c) = abc$ for three numbers (false: $a = b = c = 2$ gives $2 \cdot 2 \ne 8$). Or counting divisors before the factorisation into primes is complete (writing $12 = 4 \cdot 3$ and then $d(12) = 2 \cdot 2$ is wrong; the correct work is $12 = 2^2 \cdot 3$, $d(12) = 6$).
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
a) Find the primes $p$ such that $5p + 3$ is prime.

b) Find the primes $p$ such that $p + 20$ and $p + 40$ are both prime.

::solution
a) If $p$ is odd, then $5p$ is odd, so $5p + 3$ is even and greater than 2, hence composite. Therefore $p = 2$, and then $5p + 3 = 13$ is prime. Answer: $p = 2$.

b) If $p = 3k + 1$, then $p + 20 = 3k + 21 = 3(k + 7)$ is composite. If $p = 3k + 2$, then $p + 40 = 3k + 42 = 3(k + 14)$ is composite. Therefore $3 \mid p$, so $p = 3$, and then $p + 20 = 23$ and $p + 40 = 43$ are both prime. Answer: $p = 3$.
:::

:::exercise
Write 756 and 1176 as products of primes. Find $\gcd(756, 1176)$, $\operatorname{lcm}(756, 1176)$ and the number of divisors of 756.

::solution
$756 = 2^2 \cdot 3^3 \cdot 7$; $1176 = 2^3 \cdot 3 \cdot 7^2$.

$\gcd(756, 1176) = 2^2 \cdot 3 \cdot 7 = 84$ (take the common primes with the smallest exponents);

$\operatorname{lcm}(756, 1176) = 2^3 \cdot 3^3 \cdot 7^2 = 10584$ (take all the primes with the largest exponents).

Check: $84 \cdot 10584 = 889056 = 756 \cdot 1176$. The number of divisors of 756 is $(2 + 1)(3 + 1)(1 + 1) = 24$.
:::

:::exercise
Prove that the fraction $\dfrac{5n + 3}{7n + 4}$ is in lowest terms for every non-negative integer $n$.

::solution
Let $d = \gcd(5n + 3, 7n + 4)$. Then $d \mid 7(5n + 3) - 5(7n + 4) = 21 - 20 = 1$, so $d = 1$. Hence the fraction is in lowest terms.
:::

:::exercise
A class has 168 notebooks, 126 pens and 84 rulers. They want to make identical gift packs: every pack contains all three kinds of item, and the number of each item is the same in all packs. What is the largest number of packs they can make? How many notebooks, pens and rulers are in each pack then?

::solution
The number of packs is a common divisor of 168, 126 and 84, so the largest number is $\gcd(168, 126, 84)$. We have $168 = 2^3 \cdot 3 \cdot 7$, $126 = 2 \cdot 3^2 \cdot 7$, $84 = 2^2 \cdot 3 \cdot 7$, so the GCD is $2 \cdot 3 \cdot 7 = 42$. They can make at most 42 packs, each with $168 \div 42 = 4$ notebooks, $126 \div 42 = 3$ pens and $84 \div 42 = 2$ rulers.
:::

:::exercise
A school has between 300 and 800 students in grade 6. When they line up in rows of 8, of 10 or of 12, they are always 2 students short of full rows. When they line up in rows of 13, the rows are full. How many grade 6 students are there?

::solution
Let $x$ be the number of students ($300 \le x \le 800$). With 2 more students the rows of 8, 10 and 12 would be full, so $x + 2$ is a common multiple of 8, 10 and 12. We have $\operatorname{lcm}(8, 10, 12) = 2^3 \cdot 3 \cdot 5 = 120$, so $x + 2 \in \{120, 240, 360, \dots\}$. With $302 \le x + 2 \le 802$: $x + 2 \in \{360, 480, 600, 720\}$, so $x \in \{358, 478, 598, 718\}$. Among these only $598 = 13 \cdot 46$ is divisible by 13 (the others are $358 = 13 \cdot 27 + 7$, $478 = 13 \cdot 36 + 10$, $718 = 13 \cdot 55 + 3$). Answer: 598 students.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Find two positive integers $a, b$ with $a < b$, given that $a + b = 224$ and $\gcd(a, b) = 28$.

::solution
Put $a = 28m$, $b = 28n$ with $\gcd(m, n) = 1$ and $m < n$. From $a + b = 224$ we get $m + n = 8$. The pairs $(m, n)$ with $m < n$ and $m + n = 8$ are $(1, 7), (2, 6), (3, 5)$; reject $(2, 6)$ because $\gcd(2, 6) = 2$. Therefore $(a, b) \in \{(28, 196),\ (84, 140)\}$. Check: $\gcd(28, 196) = 28$, $\gcd(84, 140) = 28$.
:::

:::exercise
a) Find the smallest positive integer with exactly 10 divisors.

b) Find the smallest positive integer that has exactly 10 divisors and is divisible by 9.

::solution
The number 10 can be written as a product of factors greater than 1 in only two ways: $10$ and $5 \cdot 2$. So a number with exactly 10 divisors has the form $p^9$ or $p^4 q$ ($p \ne q$ primes).

a) The smallest number of the form $p^9$ is $2^9 = 512$, and the smallest of the form $p^4 q$ is $2^4 \cdot 3 = 48$. Answer: 48.

b) If a number is divisible by 9, the exponent of 3 is at least 2. Form $p^9$: the smallest is $3^9 = 19683$. Form $p^4 q$: exponent 1 is not enough, so $p = 3$, and the smallest is $3^4 \cdot 2 = 162$. Answer: 162 (it has $(4 + 1)(1 + 1) = 10$ divisors).
:::

:::exercise
Let $p$ and $q$ be primes greater than 3. Prove that $p^2 - q^2$ is divisible by 24.

::solution
We prove that $24 \mid p^2 - 1$ for every prime $p > 3$. Since $p$ is odd, $p - 1$ and $p + 1$ are consecutive even numbers, and one of them is divisible by 4, so $8 \mid (p - 1)(p + 1)$. Among the three consecutive numbers $p - 1, p, p + 1$ one is divisible by 3, and it is not $p$, so $3 \mid (p - 1)(p + 1)$. As $\gcd(3, 8) = 1$, we get $24 \mid p^2 - 1$. In the same way $24 \mid q^2 - 1$. So $24 \mid (p^2 - 1) - (q^2 - 1) = p^2 - q^2$.
:::

:::exercise
For each non-negative integer $n$, find $\gcd(n + 4, 3n + 17)$.

::solution
Let $d = \gcd(n + 4, 3n + 17)$. Then $d \mid (3n + 17) - 3(n + 4) = 5$, so $d \in \{1, 5\}$.

- If $5 \mid n + 4$, that is, $n = 5k + 1$, then $5 \mid 3(n + 4) + 5 = 3n + 17$, so $d = 5$.
- If $n$ is not of the form $5k + 1$, then $n + 4$ is not divisible by 5, so $d = 1$.

Answer: the GCD is 5 when $n = 5k + 1$ ($k = 0, 1, 2, \ldots$), and it is 1 in all other cases.
:::

:::exercise
Find all pairs of primes $(p, q)$ such that $p^2 = 12q + 1$.

::solution
$p^2 = 12q + 1$ is odd, so $p$ is odd. If $p = 3$, then $12q = 8$, which is impossible. Therefore $p > 3$, and by Exercise 8, $24 \mid p^2 - 1$, that is, $24 \mid 12q$. So $q$ is even and $q = 2$. Then $p^2 = 25$ and $p = 5$. Check: $25 = 12 \cdot 2 + 1$. Answer: $(p, q) = (5, 2)$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Find all primes $p$ such that $p^2 + 4$ and $p^2 + 6$ are both prime.

::solution
For $p = 2$: $p^2 + 4 = 8$ is composite, rejected. For $p = 5$: $p^2 + 4 = 29$ and $p^2 + 6 = 31$ are both prime, so $p = 5$ works.

For $p \ne 5$: $p$ is not divisible by 5, so $p = 5k \pm 1$ or $p = 5k \pm 2$.
- If $p = 5k \pm 1$, then $p^2 = 25k^2 \pm 10k + 1$ leaves remainder 1 modulo 5, so $5 \mid p^2 + 4$. As $p^2 + 4 > 5$, the number $p^2 + 4$ is composite.
- If $p = 5k \pm 2$, then $p^2 = 25k^2 \pm 20k + 4$ leaves remainder 4 modulo 5, so $5 \mid p^2 + 6$. As $p^2 + 6 > 5$, the number $p^2 + 6$ is composite.

Answer: $p = 5$.
:::

:::exercise
a) Prove that a whole number $n > 1$ has exactly three divisors if and only if $n = p^2$ with $p$ prime.

b) How many positive integers less than 1000 have exactly three divisors?

::solution
a) If $n = p^2$, the divisors of $n$ are $1, p, p^2$: exactly three. Conversely, suppose $n = p_1^{a_1}\cdots p_k^{a_k}$ has $(a_1 + 1)\cdots(a_k + 1) = 3$. Since 3 is prime and each factor $a_i + 1 \ge 2$, there is only one factor: $k = 1$ and $a_1 + 1 = 3$, so $n = p_1^2$.

b) We count the primes $p$ with $p^2 < 1000$, that is, $p \le 31$ (because $31^2 = 961 < 1000$, while the next prime is 37 and $37^2 = 1369$). These primes are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31$. Answer: 11 numbers.
:::

:::exercise
Find all pairs of integers $(a, b)$ with $1 \le a \le b$ such that $\operatorname{lcm}(a, b) - \gcd(a, b) = 35$.

::solution
Put $d = \gcd(a, b)$, $a = dm$, $b = dn$, $\gcd(m, n) = 1$, $1 \le m \le n$. Then $\operatorname{lcm}(a, b) = dmn$ and the condition becomes $d(mn - 1) = 35$. So $d$ is a divisor of 35:

- $d = 1$: $mn = 36$; the coprime pairs with $m \le n$ are $(1, 36), (4, 9)$ (reject $(2, 18), (3, 12), (6, 6)$). This gives $(a, b) = (1, 36), (4, 9)$.
- $d = 5$: $mn = 8$; only $(1, 8)$ (reject $(2, 4)$). This gives $(5, 40)$.
- $d = 7$: $mn = 6$; we have $(1, 6), (2, 3)$. This gives $(7, 42), (14, 21)$.
- $d = 35$: $mn = 2$; we have $(1, 2)$. This gives $(35, 70)$.

Check, for example, $(14, 21)$: the LCM is 42 and the GCD is 7, and the difference is 35. Answer: $(a, b) \in \{(1, 36), (4, 9), (5, 40), (7, 42), (14, 21), (35, 70)\}$.
:::

:::exercise
Let $n > 1$ be an integer. Prove that if $3^n - 2^n$ is prime, then $n$ is prime. Is the converse true?

::solution
Suppose $n$ is composite, $n = ab$ with $1 < a < n$ and $1 < b < n$. Use $(x - y) \mid x^b - y^b$ with $x = 3^a$, $y = 2^a$:
$$(3^a - 2^a) \mid (3^a)^b - (2^a)^b = 3^n - 2^n.$$
As $a \ge 2$, $3^a - 2^a \ge 9 - 4 = 5 > 1$. On the other hand, $3^a - 2^a < 3^n - 2^n$, because
$$(3^n - 2^n) - (3^a - 2^a) = 3^a(3^{n-a} - 1) - 2^a(2^{n-a} - 1) > 0$$
(here $3^a > 2^a$ and $3^{n-a} - 1 > 2^{n-a} - 1 > 0$). So $3^n - 2^n$ has a divisor strictly between 1 and itself, and it is composite, a contradiction. Hence $n$ is prime.

The converse is false: $n = 7$ is prime, but $3^7 - 2^7 = 2187 - 128 = 2059 = 29 \cdot 71$ is composite.
:::

:::exercise
Find two positive integers $a, b$, given that $a + 2b = 48$ and $\gcd(a, b) + 3 \cdot \operatorname{lcm}(a, b) = 114$.

::solution
Put $d = \gcd(a, b)$, $a = dm$, $b = dn$, $\gcd(m, n) = 1$. Then $\operatorname{lcm}(a, b) = dmn$ and
$$d(m + 2n) = 48, \qquad d(1 + 3mn) = 114.$$
So $d$ is a common divisor of 48 and 114, that is, $d \mid \gcd(48, 114) = 6$.

- $d = 1$: $3mn = 113$, which is not divisible by 3: rejected.
- $d = 2$: $1 + 3mn = 57$, $3mn = 56$: rejected.
- $d = 3$: $1 + 3mn = 38$, $3mn = 37$: rejected.
- $d = 6$: $m + 2n = 8$ and $1 + 3mn = 19$, so $mn = 6$. From $m + 2n = 8$ and $m \ge 1$ we get $n \in \{1, 2, 3\}$: $n = 1, m = 6$ ($mn = 6$, works); $n = 2, m = 4$ ($mn = 8$, rejected); $n = 3, m = 2$ ($mn = 6$, works). Both pairs $(6, 1)$ and $(2, 3)$ are coprime.

Therefore $(a, b) = (36, 6)$ or $(a, b) = (12, 18)$. Check: for $(36, 6)$, $36 + 12 = 48$, the GCD is 6, the LCM is 36, and $6 + 108 = 114$; for $(12, 18)$, $12 + 36 = 48$, the GCD is 6, the LCM is 36, and $6 + 108 = 114$. Answer: $(a, b) \in \{(36, 6),\ (12, 18)\}$.
:::
