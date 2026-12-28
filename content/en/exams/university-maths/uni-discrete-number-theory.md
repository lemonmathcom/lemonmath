---
title: Modular arithmetic and its applications
description: The Euclidean algorithm and Bézout's identity, congruences and modular inverses, Fermat's little theorem, the Chinese remainder theorem and RSA.
minutes: 60
---

:::goals
- Find the greatest common divisor with the Euclidean algorithm and write it as a linear combination (Bézout's identity).
- Calculate with congruences, find modular inverses and solve linear congruences.
- Use Fermat's little theorem to compute large powers modulo a prime.
- Solve systems of congruences with the Chinese remainder theorem and understand how RSA encryption works.
:::

Every time you shop online or log in to a bank, your data is protected by a very old calculation: powers taken modulo a number. RSA encryption, the backbone of Internet security for decades, rests only on what you will learn in this lesson: the Euclidean algorithm from ancient Greece, Fermat's theorem from the seventeenth century, and the simple observation that multiplying two large primes is easy while splitting the product back apart is enormously hard.

Modular arithmetic also appears in the ISBN codes of books, the check digits on bank cards, hash functions in programming and even working out the day of the week. You already know divisibility and common divisors from school; this lesson turns them into a real calculating tool.

:::note This lesson in the syllabus
Matches the number theory part of Discrete Mathematics at many engineering universities; in ACM CS2023, modular arithmetic and basic cryptography belong to the required discrete mathematics.
:::

## Divisibility and the Euclidean algorithm

:::theorem Division with remainder
For any integer $a$ and positive integer $m$, there is a unique pair of integers $q,r$ with $a=qm+r$ and $0\leq r<m$. We write $r=a\bmod m$.
:::

The Euclidean algorithm rests on one observation: if $a=qb+r$ then $\gcd(a,b)=\gcd(b,r)$. Repeat the division until the remainder is $0$; the last non-zero remainder is the greatest common divisor.

:::theorem Bézout's identity
For any integers $a,b$ not both $0$, there are integers $x,y$ with
$$ax+by=\gcd(a,b).$$
:::

:::example Euclid and Bézout
Find $\gcd(252,198)$ and integers $x,y$ with $252x+198y=\gcd(252,198)$.

**Solution.** The Euclidean algorithm:
$$252=1\cdot198+54,\quad198=3\cdot54+36,\quad54=1\cdot36+18,\quad36=2\cdot18.$$
So $\gcd=18$. Working backwards:
$$18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198.$$
So $x=4$, $y=-5$. Check: $1008-990=18$.
:::

## Congruences

:::definition Congruence
We say $a$ is **congruent** to $b$ modulo $m$, written $a\equiv b\pmod m$, if $m\mid(a-b)$, that is, $a$ and $b$ leave the same remainder when divided by $m$.
:::

Congruences can be added, subtracted, multiplied and raised to powers just like equations: if $a\equiv b$ and $c\equiv d\pmod m$ then $a+c\equiv b+d$, $ac\equiv bd$, $a^k\equiv b^k\pmod m$. **Division** needs care: dividing by $a$ modulo $m$ really means multiplying by the **inverse** of $a$.

:::theorem Modular inverses
The number $a$ has an inverse modulo $m$ (some $\bar a$ with $a\bar a\equiv1\pmod m$) if and only if $\gcd(a,m)=1$. The inverse comes from Bézout's identity: if $ax+my=1$ then $\bar a\equiv x$.
:::

:::example An inverse and a linear congruence
Find the inverse of $7$ modulo $26$, then solve $7x\equiv3\pmod{26}$.

**Solution.** Euclid: $26=3\cdot7+5$, $7=1\cdot5+2$, $5=2\cdot2+1$. Working backwards:
$$1=5-2\cdot2=5-2(7-5)=3\cdot5-2\cdot7=3(26-3\cdot7)-2\cdot7=3\cdot26-11\cdot7.$$
So $7\cdot(-11)\equiv1$, and the inverse is $-11\equiv15\pmod{26}$. Check: $7\cdot15=105=4\cdot26+1$.

Multiply both sides of the congruence by $15$: $x\equiv45\equiv19\pmod{26}$. Check: $7\cdot19=133=5\cdot26+3$.
:::

## Fermat's little theorem

:::theorem Fermat's little theorem
If $p$ is prime and $p\nmid a$, then $a^{p-1}\equiv1\pmod p$.
:::

This theorem tames huge exponents: just reduce the exponent modulo $p-1$.

:::example A large power
Find the remainder when $3^{100}$ is divided by $7$.

**Solution.** By Fermat, $3^6\equiv1\pmod7$. Since $100=6\cdot16+4$:
$$3^{100}=\left(3^6\right)^{16}\cdot3^4\equiv3^4=81\equiv4\pmod7.$$
:::

## The Chinese remainder theorem

:::theorem The Chinese remainder theorem
If $m_1,\dots,m_k$ are pairwise coprime, the system $x\equiv a_i\pmod{m_i}$, $i=1,\dots,k$, has a unique solution modulo $M=m_1m_2\cdots m_k$.
:::

:::example Sunzi's problem
Find the smallest positive integer that leaves remainder $2$ on division by $3$, $3$ on division by $5$, and $2$ on division by $7$.

**Solution.** $M=105$. For each modulus, let $M_i=\frac M{m_i}$ and find $y_i$, the inverse of $M_i$ modulo $m_i$:
- $M_1=35\equiv2\pmod3$, inverse $y_1=2$.
- $M_2=21\equiv1\pmod5$, inverse $y_2=1$.
- $M_3=15\equiv1\pmod7$, inverse $y_3=1$.

The solution is $x\equiv2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=233\equiv23\pmod{105}$. The number is $23$.
:::

## RSA encryption

RSA uses two primes $p,q$, sets $n=pq$ and $\varphi=(p-1)(q-1)$. Choose $e$ coprime to $\varphi$ and compute $d$, the inverse of $e$ modulo $\varphi$. The **public key** is $(n,e)$ and the **private key** is $d$. Encrypt with $c\equiv m^e$, decrypt with $m\equiv c^d\pmod n$.

:::example RSA with small numbers
With $p=5$, $q=11$, $e=3$: find $d$, encrypt $m=8$ and decrypt it again.

**Solution.** $n=55$, $\varphi=40$. Since $3\cdot27=81\equiv1\pmod{40}$, we have $d=27$. Encrypt: $8^3=512=9\cdot55+17$, so $c=17$. Decrypt: computing $17^{27}\bmod55$ by repeated squaring gives $8$, the original message.

With small numbers anyone can factor $55=5\cdot11$. In practice $p,q$ have hundreds of digits, and nobody knows how to factor $n$ fast enough to find $d$.
:::

## Common exam question types

A number theory question in a Discrete Mathematics paper is usually a chain of checkable calculations: Euclid, Bézout, an inverse, then a congruence or a system. Check each result by multiplying back.

| Type | How to recognise it | Method |
|---|---|---|
| gcd and Bézout | "find the gcd and $x,y$" | Euclid forwards, then substitute backwards |
| Inverse, congruence $ax\equiv b$ | $\gcd(a,m)=1$ | multiply both sides by $\bar a$ |
| $ax\equiv b$ with $d=\gcd(a,m)>1$ | | solvable when $d\mid b$; divide all three numbers by $d$, giving $d$ solutions modulo $m$ |
| Large powers, last digits | $a^{N}\bmod p$ | Fermat or find the cycle |
| System of congruences | several "leaves remainder…" conditions | the Chinese remainder theorem |
| RSA | given $p,q,e$ | $\varphi$, $d=e^{-1}\bmod\varphi$, modular powers |

:::example A congruence with several solutions (exam)
Solve $4x\equiv6\pmod{10}$.

**Solution.** $\gcd(4,10)=2$ and $2\mid6$, so there are $2$ solutions modulo $10$. Divide by $2$: $2x\equiv3\pmod5$. The inverse of $2$ modulo $5$ is $3$, so $x\equiv9\equiv4\pmod5$. Hence $x\equiv4$ or $x\equiv9\pmod{10}$.
:::

:::example A last digit (exam)
Find the last digit of $7^{2026}$.

**Solution.** The powers of $7$ modulo $10$ are $7,9,3,1,7,\dots$, with cycle $4$. Since $2026=4\cdot506+2$, $7^{2026}\equiv7^2\equiv9\pmod{10}$. The last digit is $9$.
:::

## Key terms

:::terms
- greatest common divisor | ước chung lớn nhất
- Euclidean algorithm | thuật toán Euclid
- Bézout's identity | đẳng thức Bézout
- congruent modulo $m$ | đồng dư theo modulo $m$
- modular inverse | nghịch đảo modulo
- Fermat's little theorem | định lí Fermat nhỏ
- Chinese remainder theorem | định lí phần dư Trung Hoa
- public key, private key | khoá công khai, khoá bí mật
:::

## Summary

- Euclid: $\gcd(a,b)=\gcd(b,a\bmod b)$; substituting back gives $ax+by=\gcd(a,b)$.
- $a$ has an inverse modulo $m$ exactly when $\gcd(a,m)=1$.
- $ax\equiv b\pmod m$ is solvable when $\gcd(a,m)\mid b$.
- Fermat: $a^{p-1}\equiv1\pmod p$ for prime $p$ with $p\nmid a$.
- RSA: $n=pq$, $ed\equiv1\pmod{\varphi}$, $c=m^e$, $m=c^d$.

## Practice

Every answer in this lesson can be checked: multiply an inverse by the original number to see that you get $1$, substitute a solution into the system to see that every remainder matches. Do not skip this step.

:::exercise
Find $\gcd(1071,462)$ with the Euclidean algorithm.

::hint
**What you need:** the Euclidean algorithm.

**Steps:**
1. $1071=2\cdot462+147$.
2. Continue with $462$ and $147$.

::solution
$462=3\cdot147+21$, $147=7\cdot21$. So $\gcd=21$.

**Answer.** $21$.
:::

:::exercise
Find integers $x,y$ with $1071x+462y=21$.

::hint
**What you need:** substitute back from the previous exercise.

**Steps:**
1. $21=462-3\cdot147$.
2. Replace $147=1071-2\cdot462$.

::solution
$21=462-3(1071-2\cdot462)=7\cdot462-3\cdot1071$. So $x=-3$, $y=7$.

**Answer.** $x=-3$, $y=7$.
:::

:::exercise
Find the inverse of $5$ modulo $17$.

::hint
**What you need:** find $x$ with $5x\equiv1\pmod{17}$.

**Steps:**
1. $17=3\cdot5+2$, $5=2\cdot2+1$.
2. Substitute back.

::solution
$1=5-2\cdot2=5-2(17-3\cdot5)=7\cdot5-2\cdot17$. The inverse is $7$; check $35=2\cdot17+1$.

**Answer.** $7$.
:::

:::exercise
Solve $3x\equiv4\pmod7$.

::hint
**What you need:** the inverse of $3$ modulo $7$ is $5$.

**Steps:**
1. Multiply both sides by $5$.
2. Reduce modulo $7$.

::solution
$x\equiv20\equiv6\pmod7$. Check: $3\cdot6=18=2\cdot7+4$.

**Answer.** $x\equiv6\pmod7$.
:::

:::exercise
Find the remainder when $2^{50}$ is divided by $7$.

::hint
**What you need:** $2^3=8\equiv1\pmod7$.

**Steps:**
1. $50=3\cdot16+2$.
2. $2^{50}\equiv2^2$.

::solution
$2^{50}=\left(2^3\right)^{16}\cdot2^2\equiv4\pmod7$.

**Answer.** $4$.
:::

:::exercise
Find the smallest positive integer that leaves remainder $1$ on division by $4$ and $2$ on division by $5$.

::hint
**What you need:** the Chinese remainder theorem, or try numbers of the form $5k+2$.

**Steps:**
1. Numbers leaving remainder $2$ on division by $5$: $2,7,12,17,\dots$
2. Pick the one leaving remainder $1$ on division by $4$.

::solution
$17=4\cdot4+1$. The general solution is $x\equiv17\pmod{20}$.

**Answer.** $17$.
:::

:::exercise
Prove that $n^3-n$ is divisible by $6$ for every integer $n$.

::hint
**What you need:** $n^3-n=(n-1)n(n+1)$.

**Steps:**
1. Among three consecutive integers, one is divisible by $3$.
2. At least one is even.

::solution
$(n-1)n(n+1)$ is a product of three consecutive integers, so it is divisible by $2$ and by $3$; since $\gcd(2,3)=1$, it is divisible by $6$.

Another way with congruences: check $n\equiv0,1,2,3,4,5\pmod6$; each case gives $n^3-n\equiv0$.

**Answer.** Proved.
:::

:::exercise
Today is Monday. What day of the week will it be in $1000$ days?

::hint
**What you need:** the remainder of $1000$ on division by $7$.

**Steps:**
1. $1000=7\cdot142+6$.
2. Move on $6$ days from Monday.

::solution
$1000\equiv6\pmod7$, so the day is Monday plus $6$ days, which is Sunday.

**Answer.** Sunday.
:::

:::exercise Applied
In RSA with $p=3$, $q=11$, $e=3$: find the private key $d$, encrypt the message $m=4$ and decrypt to check.

::hint
**What you need:** $n=33$, $\varphi=20$.

**Steps:**
1. Find $d$ with $3d\equiv1\pmod{20}$.
2. $c=4^3\bmod33$, then $c^d\bmod33$.

::solution
$3\cdot7=21\equiv1\pmod{20}$, so $d=7$. Encrypt: $4^3=64=33+31$, so $c=31$. Decrypt: $31\equiv-2\pmod{33}$, so $31^7\equiv(-2)^7=-128\equiv-128+132=4\pmod{33}$, the original message.

The trick of replacing $31$ by $-2$ makes the calculation much shorter: in congruences you can always choose the most convenient representative.

**Answer.** $d=7$, $c=31$, decrypting gives $4$.
:::

:::exercise Challenge
Prove that there are infinitely many primes of the form $4k+3$.

::hint
**What you need:** a product of numbers of the form $4k+1$ is again of the form $4k+1$.

**Steps:**
1. Suppose there are only finitely many: $p_1,\dots,p_r$. Consider $N=4p_1p_2\cdots p_r-1$.
2. $N$ is odd and of the form $4k+3$; look at its prime factors.

::solution
Suppose the only primes of the form $4k+3$ are $p_1,\dots,p_r$. Let $N=4p_1\cdots p_r-1\equiv3\pmod4$. $N$ is odd, so every prime factor of $N$ has the form $4k+1$ or $4k+3$. If all of them had the form $4k+1$, then $N$, their product, would too, a contradiction. So $N$ has a prime factor $p$ of the form $4k+3$, which must be one of the $p_i$. But then $p\mid4p_1\cdots p_r$ and $p\mid N$, so $p\mid1$, which is impossible.

The argument is exactly Euclid's proof that there are infinitely many primes, with one extra step of looking modulo $4$.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
$\gcd(12,18)$ equals
A. $2$.
B. $3$.
C. $6$.
D. $36$.
::key C
$12=2^2\cdot3$, $18=2\cdot3^2$.

::mc TH
$17\bmod5$ equals
A. $2$.
B. $3$.
C. $5$.
D. $12$.
::key A
$17=3\cdot5+2$.

::mc TH
The inverse of $3$ modulo $7$ is
A. $2$.
B. $4$.
C. $3$.
D. $5$.
::key D
$3\cdot5=15\equiv1\pmod7$.

::mc VD
The remainder when $2^{10}$ is divided by $11$ is
A. $1$.
B. $2$.
C. $10$.
D. $0$.
::key A
Fermat with $p=11$: $2^{10}\equiv1$. Or $1024=93\cdot11+1$.

::tf NB TH TH VD
Decide whether each statement is true or false:
a) $23$ is prime.
b) $91$ is prime.
c) For positive integers $a,b$: $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$.
d) If $6\mid ab$ then $6\mid a$ or $6\mid b$.
::key T F T F
a) True. b) False: $91=7\cdot13$. c) True. d) False: $a=2$, $b=3$. This property only holds when $6$ is replaced by a prime.

::sa TH
Find $\gcd(84,36)$.
::key 12
$84=2\cdot36+12$, $36=3\cdot12$.

::sa VD
Find the remainder when $3^{100}$ is divided by $7$.
::key 4
$3^6\equiv1$, so $3^{100}\equiv3^4=81\equiv4$.
:::
