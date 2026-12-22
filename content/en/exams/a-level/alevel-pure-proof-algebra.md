---
title: "Pure Mathematics: proof, surds, indices and polynomials"
description: "A-level Pure Mathematics: proof by deduction, exhaustion, counter-example and contradiction; indices, surds, the factor theorem and partial fractions."
minutes: 45
---

:::goals
- Write a clear proof by deduction or by exhaustion, and disprove a statement with one counter-example.
- Prove by contradiction that $\sqrt2$ is irrational and that there are infinitely many primes.
- Use the laws of indices and simplify surds, including rationalising a denominator.
- Use the factor theorem, divide a polynomial by a linear factor and split a fraction into partial fractions.
:::

Try the numbers $n^2-n+11$ for $n=1, 2, 3, \ldots$ and you get $11, 13, 17, 23, 31, \ldots$, all prime. After ten primes in a row, it is tempting to say "it always works". It does not: at $n=11$ the value is $121=11^2$. This is why mathematicians ask for proof. A-level Mathematics asks you to write proofs in words and symbols, and it also asks you to handle the algebra that proofs are built from: indices, surds and polynomials. These skills turn up in short questions of their own and inside almost every longer question on a Pure paper.

:::note Which specification?
In England, Pure Mathematics is examined in Edexcel 9MA0 Papers 1 and 2 (2 hours, 100 marks each); AQA 7357 and OCR A H240 follow the same Department for Education subject content. All of them list proof by deduction, exhaustion, counter-example and contradiction, with the proofs that $\sqrt2$ is irrational and that there are infinitely many primes. Edexcel only asks you to divide by a linear expression $ax+b$.

Cambridge 9709 does not list proof as a separate topic, but it often asks you to "show that" a result holds. Its Paper 3 (Pure Mathematics 3, 1 hour 50 minutes, 75 marks) covers polynomial division by a linear or quadratic divisor, the factor theorem and the **remainder theorem**, and partial fractions. Surds are assumed knowledge.

Checked on 21 December 2026 against the [Pearson Edexcel A level Mathematics specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), the [Department for Education subject content](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) and the [Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Proof by deduction, exhaustion and counter-example

:::theorem Three ways to settle a statement
- **Deduction:** start from facts you know and reach the statement by logical steps that work for every case at once.
- **Exhaustion:** split all the possibilities into a finite number of cases and check every case.
- **Disproof by counter-example:** to show that "for all $n$, …" is false, one example where it fails is enough.
:::

The usual tool for integers is to write them in a general form: an even number is $2n$, an odd number is $2n+1$, three consecutive integers are $n-1$, $n$, $n+1$. Examples, however many, never prove a "for all" statement. A single counter-example always disproves one.

:::example Deduction and a counter-example
a) Prove that the difference between the squares of two consecutive odd numbers is always a multiple of $8$. [3 marks]
b) Show that the statement "$n^2-n+11$ is prime for every positive integer $n$" is false. [2 marks]

**Solution.** a) Let the two consecutive odd numbers be $2n+1$ and $2n+3$, where $n$ is an integer.

We have
$$\begin{aligned}(2n+3)^2-(2n+1)^2&=\left(4n^2+12n+9\right)-\left(4n^2+4n+1\right)\\&=8n+8=8(n+1).\end{aligned}$$

Since $n+1$ is an integer, $8(n+1)$ is a multiple of $8$.

So the difference between the squares of two consecutive odd numbers is always a multiple of $8$.

b) Take $n=11$. Then $n^2-n+11=121-11+11=121=11\times11$, which is not prime.

So $n=11$ is a counter-example and the statement is false.
:::

When the possibilities split naturally into a few types, proof by exhaustion is the cleanest route. Remainders are the classic example: every integer leaves remainder $0$, $1$ or $2$ when divided by $3$.

:::example Proof by exhaustion
Prove that the square of any integer is either a multiple of $3$ or one more than a multiple of $3$. [4 marks]

**Solution.** Every integer $n$ can be written as $3k$, $3k+1$ or $3k+2$ for some integer $k$. We check each case.

If $n=3k$, then $n^2=9k^2=3\left(3k^2\right)$, a multiple of $3$.

If $n=3k+1$, then $n^2=9k^2+6k+1=3\left(3k^2+2k\right)+1$, one more than a multiple of $3$.

If $n=3k+2$, then $n^2=9k^2+12k+4=3\left(3k^2+4k+1\right)+1$, one more than a multiple of $3$.

The three cases cover every integer. So $n^2$ is always a multiple of $3$ or one more than a multiple of $3$.

**Remark.** It follows that if $n^2$ is a multiple of $3$, then $n$ is a multiple of $3$: in the other two cases $n^2$ leaves remainder $1$.
:::

## Proof by contradiction

Sometimes the statement is hard to reach directly. Then we assume the opposite, follow the logic, and arrive at something impossible. The assumption must have been false, so the statement is true. The two proofs below are named in the English specifications and are worth learning as models, line by line.

:::example The square root of 2 is irrational
Prove by contradiction that $\sqrt2$ is irrational. [5 marks]

**Solution.** Assume, for contradiction, that $\sqrt2$ is rational. Then $\sqrt2=\dfrac{a}{b}$, where $a$ and $b$ are integers, $b\ne0$, and the fraction is in its simplest form, so $a$ and $b$ have no common factor.

Squaring, we get $2=\dfrac{a^2}{b^2}$, so $a^2=2b^2$. Hence $a^2$ is even.

If $a$ were odd, $a^2$ would be odd. So $a$ is even: $a=2c$ for some integer $c$.

Substituting $a=2c$ into $a^2=2b^2$, we get $4c^2=2b^2$, so $b^2=2c^2$. Hence $b^2$ is even, and in the same way $b$ is even.

Now $a$ and $b$ are both even, so they have the common factor $2$. This contradicts the fact that $\dfrac{a}{b}$ is in its simplest form.

So the assumption is false, and $\sqrt2$ is irrational.
:::

:::example There are infinitely many primes
Prove by contradiction that there are infinitely many prime numbers. [4 marks]

**Solution.** Assume, for contradiction, that there are only finitely many primes, and list all of them: $p_1, p_2, \ldots, p_n$.

Consider the number $N=p_1p_2\cdots p_n+1$.

Dividing $N$ by any prime $p_i$ in the list leaves remainder $1$, so no prime in the list divides $N$.

But $N>1$, so $N$ is either prime itself or has a prime factor. In both cases there is a prime that is not in the list.

This contradicts the assumption that the list contains every prime. So there are infinitely many primes.

**Remark.** $N$ itself need not be prime: $2\times3\times5\times7\times11\times13+1=30031=59\times509$. The argument only needs a prime outside the list.
:::

## Indices and surds

:::theorem Laws of indices and surds
For $a>0$ and rational $m$, $n$:
$$a^m\times a^n=a^{m+n},\quad a^m\div a^n=a^{m-n},\quad \left(a^m\right)^n=a^{mn},\quad a^0=1,\quad a^{-n}=\frac{1}{a^n},\quad a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m.$$
For $a, b\ge0$: $\sqrt{ab}=\sqrt a\sqrt b$. To rationalise $\dfrac{1}{\sqrt a-\sqrt b}$, multiply top and bottom by $\sqrt a+\sqrt b$, because $\left(\sqrt a-\sqrt b\right)\left(\sqrt a+\sqrt b\right)=a-b$.
:::

A fractional index is two operations in one: the denominator is a root and the numerator is a power. Take the root first, so the numbers stay small: $8^{\frac23}=\left(\sqrt[3]{8}\right)^2=4$.

:::example Indices and rationalising
a) Simplify $\dfrac{\left(8x^6\right)^{\frac23}}{2x^{-1}}$. [3 marks]
b) Express $\dfrac{3+\sqrt5}{3-\sqrt5}$ in the form $p+q\sqrt5$, where $p$ and $q$ are rational. [3 marks]

**Solution.** a) We have $\left(8x^6\right)^{\frac23}=8^{\frac23}\left(x^6\right)^{\frac23}=4x^4$.

Hence
$$\frac{4x^4}{2x^{-1}}=2x^{4-(-1)}=2x^5.$$

b) Multiply the numerator and the denominator by $3+\sqrt5$:
$$\frac{3+\sqrt5}{3-\sqrt5}=\frac{\left(3+\sqrt5\right)^2}{9-5}=\frac{9+6\sqrt5+5}{4}=\frac{14+6\sqrt5}{4}=\frac72+\frac32\sqrt5.$$

So $p=\dfrac72$ and $q=\dfrac32$.
:::

## Polynomials: the factor theorem, division and partial fractions

:::theorem Factor theorem
For a polynomial $f(x)$: $f(a)=0$ if and only if $(x-a)$ is a factor of $f(x)$. More generally, $f\left(\dfrac{b}{a}\right)=0$ if and only if $(ax-b)$ is a factor.

(Cambridge 9709 also uses the **remainder theorem**: the remainder when $f(x)$ is divided by $(x-a)$ is $f(a)$.)
:::

Why is it true? If you divide $f(x)$ by $(x-a)$ you get $f(x)=(x-a)q(x)+r$, where $r$ is a number. Put $x=a$: $f(a)=r$. So $(x-a)$ divides exactly when $f(a)=0$.

:::example Factorising a cubic
Let $f(x)=2x^3-3x^2-11x+6$.
a) Use the factor theorem to show that $(x-3)$ is a factor of $f(x)$. [2 marks]
b) Hence factorise $f(x)$ completely. [4 marks]

**Solution.** a) We have $f(3)=2\cdot27-3\cdot9-11\cdot3+6=54-27-33+6=0$.

By the factor theorem, $(x-3)$ is a factor of $f(x)$.

b) Divide $f(x)$ by $(x-3)$. Comparing coefficients in $2x^3-3x^2-11x+6=(x-3)\left(2x^2+bx+c\right)$: the $x^2$ terms give $b-6=-3$, so $b=3$; the constant terms give $-3c=6$, so $c=-2$. Hence
$$f(x)=(x-3)\left(2x^2+3x-2\right).$$

Factorising the quadratic, $2x^2+3x-2=(2x-1)(x+2)$.

So $f(x)=(x-3)(2x-1)(x+2)$.
:::

Partial fractions run the other way from adding fractions. Instead of combining $\dfrac{3}{x-1}+\dfrac{2}{x+2}$ into one fraction, we start from the single fraction and split it. This makes later work (integration, series expansions) much easier.

:::example Partial fractions
Express $\dfrac{5x+4}{(x-1)(x+2)}$ in partial fractions. [3 marks]

**Solution.** Write
$$\frac{5x+4}{(x-1)(x+2)}\equiv\frac{A}{x-1}+\frac{B}{x+2}.$$

Multiplying through by $(x-1)(x+2)$, we get $5x+4\equiv A(x+2)+B(x-1)$.

Substituting $x=1$: $9=3A$, so $A=3$.

Substituting $x=-2$: $-6=-3B$, so $B=2$.

So $\dfrac{5x+4}{(x-1)(x+2)}\equiv\dfrac{3}{x-1}+\dfrac{2}{x+2}$.

**Check.** At $x=0$: the left side is $\dfrac{4}{-2}=-2$ and the right side is $-3+1=-2$.
:::

For a repeated factor such as $(x+1)^2$ in the denominator, use three terms: $\dfrac{A}{x-2}+\dfrac{B}{x+1}+\dfrac{C}{(x+1)^2}$.

:::warning Common traps
- **Proving by examples.** Checking $n=1, 2, 3, 4$ proves nothing about all $n$. Use a general form such as $2n+1$.
- **Mixing up which statement is assumed.** In a proof by contradiction, assume the *opposite* of what you want, and say clearly where the contradiction is.
- **Exhaustion with a missing case.** List the cases so that every possibility is covered: $3k$, $3k+1$, $3k+2$, not just "odd and even" when the question is about $3$.
- **Negative and fractional indices.** $16^{-\frac34}=\dfrac18$, not $-12$ and not $8$.
- **Sign in the factor theorem.** $f(3)=0$ gives the factor $(x-3)$, not $(x+3)$.
Proof feels strange at first because it asks you to explain, not just calculate. Go back to the $121$ at the start of this lesson: one honest counter-example beat ten examples.
:::

:::tip Check before you move on
After factorising a cubic, expand your answer mentally and compare the constant term: $(x-3)(2x-1)(x+2)$ has constant $(-3)(-1)(2)=6$. After partial fractions, substitute a simple value such as $x=0$ into both sides. On a calculator paper, a table of values of $f(x)$ finds integer roots quickly.
:::

:::terms
- proof by deduction | chứng minh trực tiếp (suy diễn)
- proof by exhaustion | chứng minh bằng cách xét hết các trường hợp
- counter-example | phản ví dụ
- proof by contradiction | chứng minh bằng phản chứng
- rational, irrational number | số hữu tỉ, số vô tỉ
- laws of indices | quy tắc tính luỹ thừa
- surd, rationalise the denominator | căn thức, trục căn thức ở mẫu
- factor theorem, remainder theorem | định lí về nhân tử, định lí về số dư
- algebraic division | phép chia đa thức
- partial fractions | phân thức đơn giản (tách phân thức)
:::

A good proof just needs a clear reason for every step. With polynomials, the factor theorem is often the key that opens the whole question.

## Similar exercises

:::exercise Deduction and a counter-example
a) Prove that the sum of the squares of any two consecutive integers is odd. [3 marks]
b) Show by a counter-example that the statement "if $p$ is prime, then $2p+1$ is prime" is false. [2 marks]

::hint
**What you need:** consecutive integers are $n$ and $n+1$; an odd number has the form $2m+1$.

**Steps:**
1. Expand $n^2+(n+1)^2$ and write it as $2(\ldots)+1$.
2. Try small primes $p=2, 3, 5, 7$ until $2p+1$ is not prime.

::solution
a) Let the integers be $n$ and $n+1$. We have
$$n^2+(n+1)^2=n^2+n^2+2n+1=2\left(n^2+n\right)+1.$$

Since $n^2+n$ is an integer, the sum has the form $2m+1$ with $m=n^2+n$, so it is odd.

So the sum of the squares of two consecutive integers is always odd.

b) For $p=2, 3, 5$ the values of $2p+1$ are $5, 7, 11$, all prime. For $p=7$, which is prime, $2p+1=15=3\times5$, which is not prime.

So $p=7$ is a counter-example, and the statement is false.

**Answer.** a) $2\left(n^2+n\right)+1$ is odd; b) $p=7$ gives $15$.
:::

:::exercise The square root of 3
Prove by contradiction that $\sqrt3$ is irrational. You may use the result of the proof by exhaustion above: if $n^2$ is a multiple of $3$, then $n$ is a multiple of $3$. [5 marks]

::hint
**What you need:** the proof for $\sqrt2$, with "even" replaced by "multiple of $3$".

**Steps:**
1. Assume $\sqrt3=\dfrac ab$ in its simplest form, so $a^2=3b^2$.
2. Show $a$ is a multiple of $3$, write $a=3c$, and deduce that $b$ is a multiple of $3$.

::solution
Assume, for contradiction, that $\sqrt3$ is rational: $\sqrt3=\dfrac ab$, where $a$, $b$ are integers, $b\ne0$, with no common factor.

Squaring, $3=\dfrac{a^2}{b^2}$, so $a^2=3b^2$. Hence $a^2$ is a multiple of $3$, and by the given result $a$ is a multiple of $3$: $a=3c$ for some integer $c$.

Substituting, $9c^2=3b^2$, so $b^2=3c^2$. Hence $b^2$ is a multiple of $3$, and so $b$ is a multiple of $3$.

Then $a$ and $b$ have the common factor $3$, which contradicts the assumption that $\dfrac ab$ is in its simplest form.

So $\sqrt3$ is irrational.

**Answer.** The assumption $\sqrt3=\dfrac ab$ in simplest form leads to the common factor $3$, a contradiction.
:::

:::exercise Indices and a surd
a) Simplify $\left(27x^3\right)^{\frac23}\times x^{-\frac12}$. [3 marks]
b) Express $\dfrac{6}{\sqrt7-2}$ in the form $a+b\sqrt7$, where $a$ and $b$ are integers. [3 marks]

::hint
**What you need:** $27^{\frac23}=\left(\sqrt[3]{27}\right)^2=9$; $\left(\sqrt7-2\right)\left(\sqrt7+2\right)=7-4=3$.

::solution
a) We have $\left(27x^3\right)^{\frac23}=27^{\frac23}\left(x^3\right)^{\frac23}=9x^2$.

Hence $9x^2\times x^{-\frac12}=9x^{2-\frac12}=9x^{\frac32}$.

b) Multiply the numerator and the denominator by $\sqrt7+2$:
$$\frac{6}{\sqrt7-2}=\frac{6\left(\sqrt7+2\right)}{7-4}=\frac{6\left(\sqrt7+2\right)}{3}=2\left(\sqrt7+2\right)=4+2\sqrt7.$$

So $a=4$ and $b=2$.

**Answer.** a) $9x^{\frac32}$; b) $4+2\sqrt7$.
:::

:::exercise Another cubic
Let $f(x)=x^3+2x^2-5x-6$.
a) Show that $(x-2)$ is a factor of $f(x)$. [2 marks]
b) Hence solve the equation $f(x)=0$. [4 marks]

::hint
**What you need:** the factor theorem; then $f(x)=(x-2)\left(x^2+bx+c\right)$.

**Steps:**
1. Work out $f(2)$.
2. Compare coefficients to find the quadratic factor, then factorise it.

::solution
a) We have $f(2)=8+8-10-6=0$, so by the factor theorem $(x-2)$ is a factor.

b) Write $x^3+2x^2-5x-6=(x-2)\left(x^2+bx+c\right)$. The $x^2$ terms give $b-2=2$, so $b=4$; the constant terms give $-2c=-6$, so $c=3$.

Hence $f(x)=(x-2)\left(x^2+4x+3\right)=(x-2)(x+1)(x+3)$.

The equation $f(x)=0$ gives $x-2=0$, $x+1=0$ or $x+3=0$.

So the solutions are $x=2$, $x=-1$ and $x=-3$.

**Answer.** $x=2$, $x=-1$, $x=-3$.
:::

:::exercise Partial fractions
Express $\dfrac{x+7}{(x+1)(x-2)}$ in partial fractions. [3 marks]

::hint
**What you need:** $x+7\equiv A(x-2)+B(x+1)$.

**Steps:**
1. Substitute $x=-1$ to find $A$.
2. Substitute $x=2$ to find $B$.

::solution
Write $\dfrac{x+7}{(x+1)(x-2)}\equiv\dfrac{A}{x+1}+\dfrac{B}{x-2}$, so $x+7\equiv A(x-2)+B(x+1)$.

Substituting $x=-1$: $6=-3A$, so $A=-2$.

Substituting $x=2$: $9=3B$, so $B=3$.

So $\dfrac{x+7}{(x+1)(x-2)}\equiv\dfrac{3}{x-2}-\dfrac{2}{x+1}$.

**Answer.** $\dfrac{3}{x-2}-\dfrac{2}{x+1}$.
:::

## Application exercises

:::exercise Why A4 paper folds so neatly
Paper in the A series (A3, A4, A5, …) is made so that folding a sheet in half across its longer side gives a sheet of the next size with exactly the same shape. A sheet has width $1$ unit and length $\sqrt2$ units.
a) Find the width and the length of the sheet after it is folded in half. [2 marks]
b) Prove that the ratio length : width is the same before and after folding. [3 marks]

::hint
**What you need:** folding halves the longer side, $\sqrt2$; then rationalise $\dfrac{1}{\sqrt2/2}$.

::solution
a) Folding halves the length $\sqrt2$, so the new sheet has sides $1$ and $\dfrac{\sqrt2}{2}$. Since $\dfrac{\sqrt2}{2}\approx0.71<1$, the new length is $1$ and the new width is $\dfrac{\sqrt2}{2}$.

b) Before folding, length : width $=\dfrac{\sqrt2}{1}=\sqrt2$.

After folding, length : width $=\dfrac{1}{\sqrt2/2}=\dfrac{2}{\sqrt2}=\dfrac{2\sqrt2}{2}=\sqrt2$.

So the ratio is $\sqrt2$ in both cases, and the folded sheet has the same shape as the original.

**Answer.** a) width $\dfrac{\sqrt2}{2}$, length $1$; b) both ratios equal $\sqrt2$.
:::

:::exercise An open box from a sheet of card
An open box is made from a rectangular sheet of card $30$ cm by $20$ cm by cutting a square of side $x$ cm from each corner and folding up the sides, where $0<x<10$.
a) Show that the volume of the box is $V=x(30-2x)(20-2x)$ cm³ and that $V=1000$ leads to $x^3-25x^2+150x-250=0$. [3 marks]
b) Show that $x=5$ is a root of this equation and find the other possible value of $x$ exactly. [5 marks]

::hint
**What you need:** the base is $(30-2x)$ by $(20-2x)$ and the height is $x$; after dividing by $(x-5)$, use the quadratic formula.

**Steps:**
1. Expand $x(30-2x)(20-2x)=1000$ and divide by $4$.
2. Check $x=5$, divide by $(x-5)$, solve the quadratic and keep the root with $0<x<10$.

::solution
a) After the squares are cut out, the base is $(30-2x)$ cm by $(20-2x)$ cm and the height is $x$ cm, so $V=x(30-2x)(20-2x)$.

Expanding, $V=4x^3-100x^2+600x$. Setting $V=1000$ and dividing by $4$, we get
$$x^3-25x^2+150x-250=0.$$

b) Let $g(x)=x^3-25x^2+150x-250$. We have $g(5)=125-625+750-250=0$, so $x=5$ is a root and $(x-5)$ is a factor.

Comparing coefficients in $g(x)=(x-5)\left(x^2+bx+c\right)$: $b-5=-25$, so $b=-20$; $-5c=-250$, so $c=50$. Hence $g(x)=(x-5)\left(x^2-20x+50\right)$.

Solving $x^2-20x+50=0$:
$$x=\frac{20\pm\sqrt{400-200}}{2}=\frac{20\pm10\sqrt2}{2}=10\pm5\sqrt2.$$

Now $10+5\sqrt2\approx17.07$ does not satisfy $0<x<10$, while $10-5\sqrt2\approx2.93$ does.

So the other possible value is $x=10-5\sqrt2$ (about $2.93$ cm).

**Answer.** $x=5$ or $x=10-5\sqrt2$.
:::

:::exercise Two factors, two unknowns
The polynomial $f(x)=2x^3+ax^2+bx-6$, where $a$ and $b$ are constants, has factors $(x+2)$ and $(2x-1)$.
a) Find the values of $a$ and $b$. [5 marks]
b) Hence factorise $f(x)$ completely. [2 marks]

::hint
**What you need:** $f(-2)=0$ and $f\left(\dfrac12\right)=0$ give two linear equations in $a$ and $b$.

::solution
a) Since $(x+2)$ is a factor, $f(-2)=0$:
$$-16+4a-2b-6=0\iff 2a-b=11.\quad(1)$$

Since $(2x-1)$ is a factor, $f\left(\dfrac12\right)=0$:
$$\frac14+\frac a4+\frac b2-6=0\iff a+2b=23.\quad(2)$$

From (1), $b=2a-11$. Substituting into (2): $a+4a-22=23$, so $5a=45$ and $a=9$. Then $b=18-11=7$.

b) Now $f(x)=2x^3+9x^2+7x-6$. We have $(x+2)(2x-1)=2x^2+3x-2$, and comparing coefficients, $f(x)=\left(2x^2+3x-2\right)(x+3)$.

So $f(x)=(x+2)(2x-1)(x+3)$.

**Answer.** a) $a=9$, $b=7$; b) $(x+2)(2x-1)(x+3)$.
:::

:::exercise A sum that collapses
a) Express $\dfrac{1}{r(r+1)}$ in partial fractions. [2 marks]
b) Hence find the exact value of $\dfrac{1}{1\times2}+\dfrac{1}{2\times3}+\dfrac{1}{3\times4}+\cdots+\dfrac{1}{99\times100}$. [3 marks]

::hint
**What you need:** $\dfrac{1}{r(r+1)}=\dfrac1r-\dfrac{1}{r+1}$; write out the first few terms and watch them cancel.

::solution
a) Write $\dfrac{1}{r(r+1)}\equiv\dfrac Ar+\dfrac{B}{r+1}$, so $1\equiv A(r+1)+Br$. Substituting $r=0$ gives $A=1$; substituting $r=-1$ gives $B=-1$.

Hence $\dfrac{1}{r(r+1)}\equiv\dfrac1r-\dfrac{1}{r+1}$.

b) Using part a) for $r=1, 2, \ldots, 99$:
$$\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1{99}-\frac1{100}\right).$$

Every term except the first and the last cancels, so the sum is $1-\dfrac1{100}=\dfrac{99}{100}$.

So the value of the sum is $\dfrac{99}{100}$.

**Answer.** a) $\dfrac1r-\dfrac1{r+1}$; b) $\dfrac{99}{100}$.
:::

:::exercise Challenge: an irrational logarithm
Prove by contradiction that $\log_2 3$ is irrational. [5 marks]

::hint
**What you need:** $\log_2 3=y$ means $2^y=3$. A positive power of $2$ is even, and a positive power of $3$ is odd.

**Steps:**
1. Assume $\log_2 3=\dfrac pq$ with $p$, $q$ positive integers.
2. Rewrite as $2^p=3^q$ and compare parity.

::solution
Assume, for contradiction, that $\log_2 3$ is rational. Since $2^1<3<2^2$, we have $1<\log_2 3<2$, so $\log_2 3$ is positive and we can write $\log_2 3=\dfrac pq$ with $p$, $q$ positive integers.

By the definition of a logarithm, $2^{\frac pq}=3$. Raising both sides to the power $q$, we get $2^p=3^q$.

Since $p\ge1$, $2^p$ is even. Since $3^q$ is a product of odd numbers, $3^q$ is odd.

An even number cannot equal an odd number, which is a contradiction.

So $\log_2 3$ is irrational.

**Answer.** $2^p=3^q$ would make an even number equal to an odd number.
:::

:::quiz
::mc NB
Which value of $n$ is a counter-example to the statement "$n^2+1$ is prime for every positive integer $n$"?
A. $n=1$
B. $n=2$
C. $n=3$
D. $n=4$
::key C
$3^2+1=10=2\times5$ is not prime. The other values give $2$, $5$ and $17$, which are prime.

::mc TH
The value of $16^{-\frac34}$ is
A. $-12$
B. $\dfrac18$
C. $8$
D. $\dfrac1{12}$
::key B
$16^{\frac34}=\left(\sqrt[4]{16}\right)^3=8$, and the negative index gives $\dfrac18$. Multiplying $16$ by $-\dfrac34$ gives the wrong answer $-12$.

::mc TH
Which of these is a factor of $x^3-4x^2+x+6$?
A. $(x-1)$
B. $(x+2)$
C. $(x+3)$
D. $(x-3)$
::key D
$27-36+3+6=0$, so $(x-3)$ is a factor. The option $(x+3)$ comes from a sign slip.

::mc TH
$\dfrac{1}{\sqrt5-\sqrt3}$ is equal to
A. $\dfrac{\sqrt5+\sqrt3}{2}$
B. $\dfrac{\sqrt5-\sqrt3}{2}$
C. $\sqrt5+\sqrt3$
D. $\dfrac{\sqrt5+\sqrt3}{8}$
::key A
Multiply top and bottom by $\sqrt5+\sqrt3$; the denominator becomes $5-3=2$.

::tf TH NB TH VD
Let $f(x)=x^3-7x-6$.
a) $(x-1)$ is a factor of $f(x)$.
b) $(x+1)$ is a factor of $f(x)$.
c) $f(x)=(x+1)(x+2)(x-3)$.
d) The equation $f(x)=0$ has exactly two real roots.
::key F T T F
a) False: $f(1)=-12\ne0$. b) True: $f(-1)=-1+7-6=0$. c) True: expanding gives $x^3-7x-6$. d) False: there are three roots, $-1$, $-2$ and $3$.

::sa VD
Given that $(x+2)$ is a factor of $x^3+kx^2-x-2$, find the value of $k$.
::key 2
$f(-2)=-8+4k+2-2=4k-8=0$, so $k=2$.

::sa TH
Given that $\dfrac{5x+1}{(x+1)(x-1)}\equiv\dfrac{A}{x+1}+\dfrac{B}{x-1}$, find the value of $B$.
::key 3
$5x+1\equiv A(x-1)+B(x+1)$; at $x=1$, $6=2B$, so $B=3$.
:::
