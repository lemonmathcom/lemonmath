---
title: "Congruences: remainders, Fermat's little theorem and integer equations"
description: "Advanced olympiad number theory: congruence notation, remainders of large powers, Fermat's little theorem, and using remainders to solve integer equations."
minutes: 50
---

:::goals
- Write and use congruences $a\equiv b\pmod n$, adding, multiplying and raising to powers.
- Find the last digit or the remainder of a very large power, using a cycle or Fermat's little theorem.
- Use the remainders of squares to show that an equation has no integer solutions.
- Find all positive integer solutions of an equation like $7x+5y=100$.
:::

"What is the remainder when $3^{2026}$ is divided by $11$?" No calculator can show $3^{2026}$ on its screen, yet the answer takes three lines. In UKMT Senior, AMC 12 and the Singapore olympiad, questions about remainders, last digits and "show that there are no integer solutions" come up every year. All of them use one idea: we only need to keep track of the **remainder**, never the whole number.

## Congruence notation

We write $a\equiv b\pmod n$, read "$a$ is congruent to $b$ modulo $n$", when $a$ and $b$ leave the same remainder on division by $n$. In other words, $n$ divides $a-b$. For example $17\equiv2\pmod5$ and $-1\equiv4\pmod5$.

:::theorem Working with congruences
If $a\equiv b\pmod n$ and $c\equiv d\pmod n$, then
$$a+c\equiv b+d,\quad a-c\equiv b-d,\quad ac\equiv bd,\quad a^k\equiv b^k\pmod n$$
for every positive integer $k$.
:::

So in a long calculation we may replace each number by its remainder at any moment.

:::example A big product
Find the remainder when $2026\times2027+2028$ is divided by $5$.

**Solution.** Modulo $5$: $2026\equiv1$, $2027\equiv2$ and $2028\equiv3$. So

$$2026\times2027+2028\equiv1\times2+3=5\equiv0\pmod5.$$

So the remainder is $0$. You can check that the number is $4108730$, which ends in $0$.
:::

## Remainders of large powers

The remainders of $a, a^2, a^3, \ldots$ always repeat in a **cycle**. Find the cycle, then use the remainder of the exponent on division by the length of the cycle.

:::example A last digit
What is the last digit of $7^{2026}$?

**Solution.** The last digit is the remainder modulo $10$. The last digits of $7^1, 7^2, 7^3, 7^4$ are $7, 9, 3, 1$, and then the cycle starts again, because $7^4\equiv1\pmod{10}$.

$2026=4\times506+2$, so $7^{2026}=(7^4)^{506}\times7^2\equiv1\times49\equiv9\pmod{10}$.

So the last digit is $9$.
:::

When the modulus is a prime, there is a famous shortcut.

:::theorem Fermat's little theorem
If $p$ is a prime and $a$ is not divisible by $p$, then $a^{p-1}\equiv1\pmod p$.
:::

:::example Fermat in action
Find the remainder when $3^{2026}$ is divided by $11$.

**Solution.** $11$ is prime and does not divide $3$, so $3^{10}\equiv1\pmod{11}$.

$2026=10\times202+6$, so $3^{2026}\equiv3^6=729\pmod{11}$.

$729=11\times66+3$, so the remainder is $3$.
:::

## Equations in integers

An equation whose unknowns must be integers is called a **Diophantine equation**. Two ideas solve most competition questions.

**Idea 1: look at both sides modulo a small number.** The remainders of squares are very limited:

- modulo $3$, a square is $\equiv0$ or $1$;
- modulo $4$, a square is $\equiv0$ or $1$;
- modulo $8$, a square is $\equiv0$, $1$ or $4$.

:::example No solutions
Show that $x^2+y^2=2027$ has no integer solutions.

**Solution.** Work modulo $4$. Each of $x^2$ and $y^2$ is $\equiv0$ or $1$, so $x^2+y^2\equiv0$, $1$ or $2\pmod4$.

But $2027=4\times506+3$, so $2027\equiv3\pmod4$.

The two sides can never be equal, so there are no integer solutions.
:::

**Idea 2: for a linear equation, use a congruence to pin down one unknown.**

:::example Positive integer solutions
Find all pairs of positive integers $(x, y)$ with $7x+5y=100$.

**Solution.** Work modulo $5$: $5y\equiv0$ and $100\equiv0$, so $7x\equiv0\pmod5$. Since $5$ does not divide $7$, it must divide $x$.

Try $x=5$: $5y=65$, so $y=13$. Try $x=10$: $5y=30$, so $y=6$. Try $x=15$: $5y=-5$, which is not positive.

So there are exactly $2$ solutions: $(5, 13)$ and $(10, 6)$.
:::

:::warning Common traps
- **Reducing the exponent modulo $p$.** In Fermat's little theorem the exponent is reduced modulo $p-1$, not modulo $p$.
- **Using Fermat when $n$ is not prime.** For example $4^8$ is not $\equiv1\pmod9$, because $9$ is not prime.
- **Dividing a congruence carelessly.** From $2a\equiv2b\pmod4$ you cannot conclude $a\equiv b\pmod4$: try $a=1$, $b=3$.
- **Forgetting the conditions.** "Positive integers" rules out $0$ and negative values; check the last value you tried.
These traps catch everyone. Before you write the answer, check one value by direct calculation.
:::

:::tip Which modulus to try?
For squares, try $3$, $4$ or $8$. For cubes, try $7$ or $9$. For last digits, use $10$. For a linear equation $ax+by=c$, use $a$ or $b$.
:::

:::terms
- remainder | số dư
- congruent modulo | đồng dư theo môđun
- modulus | môđun
- cycle | chu kì
- Fermat's little theorem | định lí Fermat nhỏ
- Diophantine equation | phương trình nghiệm nguyên
- perfect square | số chính phương
- last digit | chữ số tận cùng
:::

Congruences let you work with remainders without calculating huge numbers. Try a few small cases first to see how the remainders repeat.

## Similar exercises

:::exercise Casting out nines
Find the remainder when $1234\times5678$ is divided by $9$.

::hint
**What you need:** a number is congruent to the sum of its digits modulo $9$.

**Steps:**
1. Find the digit sums of $1234$ and $5678$.
2. Multiply the remainders.

::solution
$1234\equiv1+2+3+4=10\equiv1\pmod9$ and $5678\equiv5+6+7+8=26\equiv8\pmod9$.

So $1234\times5678\equiv1\times8=8\pmod9$.

**Answer.** $8$.
:::

:::exercise A last digit of 3
What is the last digit of $3^{2027}$?

::hint
**What you need:** the cycle of last digits of powers of $3$.

**Steps:**
1. Write the last digits of $3^1, 3^2, 3^3, 3^4$.
2. Find the remainder of $2027$ on division by $4$.

::solution
The last digits repeat as $3, 9, 7, 1$, a cycle of length $4$.

$2027=4\times506+3$, so the last digit is the third one in the cycle.

**Answer.** $7$.
:::

:::exercise Minus one
Find the remainder when $5^{100}$ is divided by $6$.

::hint
**What you need:** $5\equiv-1\pmod6$.

**Steps:**
1. Replace $5$ by $-1$.
2. $(-1)$ to an even power is $1$.

::solution
$5\equiv-1\pmod6$, so $5^{100}\equiv(-1)^{100}=1\pmod6$.

**Answer.** $1$.
:::

:::exercise Fermat modulo 13
Find the remainder when $2^{2026}$ is divided by $13$.

::hint
**What you need:** Fermat's little theorem with $p=13$.

**Steps:**
1. $2^{12}\equiv1\pmod{13}$.
2. Find $2026$ modulo $12$, then work out the smaller power.

::solution
By Fermat, $2^{12}\equiv1\pmod{13}$. Also $2026=12\times168+10$, so $2^{2026}\equiv2^{10}=1024\pmod{13}$.

$1024=13\times78+10$.

**Answer.** $10$.
:::

:::exercise Never a multiple of 3
Show that $n^2+1$ is never divisible by $3$.

::hint
**What you need:** the remainders of squares modulo $3$.

**Steps:**
1. A square is $\equiv0$ or $1\pmod3$.
2. Add $1$.

::solution
$n^2\equiv0$ or $1\pmod3$, so $n^2+1\equiv1$ or $2\pmod3$, and never $0$.

**Answer.** $n^2+1$ always leaves remainder $1$ or $2$, so it is never divisible by $3$.
:::

## Application exercises

:::exercise Stamps worth 3 and 5
Find all pairs of positive integers $(x, y)$ with $3x+5y=47$.

::hint
**What you need:** work modulo $3$ to pin down $y$.

**Steps:**
1. $5y\equiv47\pmod3$, that is $2y\equiv2\pmod3$.
2. So $y\equiv1\pmod3$: try $y=1, 4, 7, \ldots$

::solution
Modulo $3$: $2y\equiv2$, so $y\equiv1\pmod3$.

$y=1$ gives $x=14$; $y=4$ gives $x=9$; $y=7$ gives $x=4$; $y=10$ gives $3x=-3$, which is not allowed.

**Answer.** $3$ pairs: $(14, 1)$, $(9, 4)$, $(4, 7)$.
:::

:::exercise Ten to a large power
Find the remainder when $10^{2026}$ is divided by $7$.

::hint
**What you need:** $10\equiv3\pmod7$ and Fermat's little theorem.

**Steps:**
1. $3^6\equiv1\pmod7$.
2. Find $2026$ modulo $6$.

::solution
$10^{2026}\equiv3^{2026}\pmod7$. By Fermat $3^6\equiv1$, and $2026=6\times337+4$.

So $10^{2026}\equiv3^4=81=7\times11+4\equiv4\pmod7$.

**Answer.** $4$.
:::

:::exercise Three squares
Show that $x^2+y^2+z^2=2023$ has no integer solutions.

::hint
**What you need:** squares modulo $8$.

**Steps:**
1. Each square is $\equiv0$, $1$ or $4\pmod8$.
2. Which remainders can a sum of three such numbers have?

::solution
A sum of three numbers from $\{0, 1, 4\}$ can be $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$. Modulo $8$ these give only the remainders $0$ to $6$, never $7$.

But $2023=8\times252+7\equiv7\pmod8$.

**Answer.** There are no integer solutions.
:::

:::exercise Challenge: a fifth power
Show that $n^5-n$ is divisible by $5$ for every integer $n$.

::hint
**What you need:** Fermat's little theorem with $p=5$.

**Steps:**
1. If $5$ divides $n$, the result is clear.
2. Otherwise $n^4\equiv1\pmod5$; multiply by $n$.

::solution
If $5$ divides $n$, then $5$ divides $n^5-n=n(n^4-1)$.

Otherwise, Fermat gives $n^4\equiv1\pmod5$, so $n^5\equiv n$ and $n^5-n\equiv0\pmod5$.

**Answer.** In every case $5$ divides $n^5-n$.
:::

:::quiz
::mc NB
What is the remainder when $17$ is divided by $5$, that is, $17\equiv\ ?\pmod5$?
A. $3$
B. $2$
C. $4$
D. $1$
::key B
$17=5\times3+2$.

::mc TH
What is the last digit of $2^{2026}$?
A. $2$
B. $8$
C. $6$
D. $4$
::key D
The last digits cycle $2, 4, 8, 6$. $2026=4\times506+2$, so the last digit is the second one, $4$.

::mc TH
What is the remainder when $3^{100}$ is divided by $7$?
A. $4$
B. $1$
C. $3$
D. $2$
::key A
By Fermat $3^6\equiv1\pmod7$, and $100=6\times16+4$, so $3^{100}\equiv3^4=81\equiv4\pmod7$.

::mc VD
How many pairs of positive integers $(x, y)$ satisfy $2x+3y=20$?
A. $2$
B. $4$
C. $3$
D. $6$
::key C
$y$ must be even: $y=2, 4, 6$ give $x=7, 4, 1$. $y=8$ gives $x=-2$.

::tf NB TH TH VD
Decide whether each statement is true or false.
a) Every perfect square leaves remainder $0$ or $1$ when divided by $4$.
b) $2027$ can be written as a sum of two perfect squares.
c) $3^{10}\equiv1\pmod{11}$.
d) $4^8\equiv1\pmod9$.
::key T F T F
Squares are $\equiv0$ or $1\pmod4$, and $2027\equiv3\pmod4$. Fermat gives c). For d), $9$ is not prime: in fact $4^8\equiv7\pmod9$.

::sa TH
What is the last digit of $9^{2027}$?
::key 9
The last digits of powers of $9$ cycle $9, 1$. $2027$ is odd, so the last digit is $9$.

::sa VD
Find the remainder when $2^{2026}$ is divided by $7$.
::key 2
$2^3=8\equiv1\pmod7$, and $2026=3\times675+1$, so $2^{2026}\equiv2\pmod7$.
:::
