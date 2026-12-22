---
title: "Limits and continuity"
slug: limits-and-continuity-grade-11
grade: 11
chapter: limits
description: "Explore limits and continuity with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

Drop a ball from 5 m and suppose it bounces back to 80% of its previous height every time. In this model, can infinitely many bounces add up to a finite distance?

The answer is yes, and the idea of a limit explains why. This guide covers limits of sequences, limits of functions and continuity.

## Key ideas

:::theorem Basic limits and rules
1. $\lim c=c$ for a constant $c$; $\lim\dfrac{1}{n^k}=0$ for $k>0$; $\lim q^n=0$ for $|q|<1$.
2. If $\lim u_n=L$ and $\lim v_n=M$ then
$$\lim(u_n\pm v_n)=L\pm M,\qquad\lim(u_nv_n)=LM,\qquad\lim\dfrac{u_n}{v_n}=\dfrac LM\ (M\ne0).$$
If $u_n\ge0$ for all $n$, then $L\ge0$ and $\lim\sqrt{u_n}=\sqrt L$.
:::

:::theorem The sum of an infinite geometric series
A geometric progression $(u_n)$ with $|q|<1$ has the sum
$$S=u_1+u_2+u_3+\dots=\lim S_n=\dfrac{u_1}{1-q}.$$
:::

:::definition Finite limit of a function at a point
Let $f$ be defined on an interval containing $x_0$ (possibly except at $x_0$). We say that $f$ has the **limit** $L$ as $x$ tends to $x_0$, written $\lim\limits_{x\to x_0}f(x)=L$, if for every sequence $(x_n)$ in the domain with $x_n\ne x_0$ and $\lim x_n=x_0$, we have $\lim f(x_n)=L$.
:::

:::theorem Rules for limits
1. $\lim\limits_{x\to x_0}c=c$ and $\lim\limits_{x\to x_0}x=x_0$.
2. If $\lim\limits_{x\to x_0}f(x)=L$ and $\lim\limits_{x\to x_0}g(x)=M$ then
$$\lim(f\pm g)=L\pm M,\quad\lim(fg)=LM,\quad\lim\dfrac fg=\dfrac LM\ (M\ne0).$$
3. For a polynomial $P$, $\lim\limits_{x\to x_0}P(x)=P(x_0)$; for a fraction $\dfrac{P(x)}{Q(x)}$ with $Q(x_0)\ne0$, $\lim\limits_{x\to x_0}\dfrac{P(x)}{Q(x)}=\dfrac{P(x_0)}{Q(x_0)}$.
:::

:::theorem Limits and one-sided limits
$\lim\limits_{x\to x_0}f(x)=L$ if and only if $\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=L$.
:::

:::definition Continuity at a point
Let $y=f(x)$ be a function defined on an open interval $K$ and let $x_0\in K$. The function $f$ is **continuous at** $x_0$ if
$$\lim_{x\to x_0}f(x)=f(x_0).$$
If $f$ is not continuous at $x_0$, we say that $f$ is **discontinuous** at $x_0$.
:::

:::theorem The intermediate value theorem
If the function $y=f(x)$ is continuous on the closed interval $[a, b]$ and $f(a)\cdot f(b)<0$, then the equation $f(x)=0$ has at least one root in the interval $(a, b)$.
:::

## Worked examples

### Example 1. From a geometric series to a recurring decimal

Use this when an infinite geometric series has a finite sum, as a recurring decimal does.

:::example
Find a) $1+\dfrac13+\dfrac19+\dfrac1{27}+\dots$; b) write $0.\dot6=0.666\dots$ as a fraction.

**Key idea.** $S=\dfrac{u_1}{1-q}$ with $|q|<1$.

**How to start**
1. Identify $u_1$ and $q$.
2. For part b, write $0.6+0.06+\dots$.

**Solution**

The sum of an infinite geometric progression with common ratio $q$ satisfying $|q|<1$ is $S=\dfrac{u_1}{1-q}$.

a) The terms $1,\dfrac13,\dfrac19,\dfrac1{27},\dots$ form a geometric progression with $u_1=1$ and $q=\dfrac13$. Since $|q|<1$,
$$S=\frac{1}{1-\frac13}=\frac{1}{\frac23}=\frac32.$$

b) We write $0.\dot6=0.6+0.06+0.006+\dots$. This is the sum of an infinite geometric progression with $u_1=0.6$ and $q=0.1$ ($|q|<1$). Hence
$$0.\dot6=\frac{0.6}{1-0.1}=\frac{0.6}{0.9}=\frac23.$$

So a) the sum is $\dfrac32$; b) $0.\dot6=\dfrac23$.
:::

### Example 2. Finding the speed of a falling object

Instantaneous speed is a limit of average speeds over shorter and shorter intervals.

:::example
For a freely falling object with $s(t)=4.9t^2$ (metres), find the instantaneous velocity at $t=2$ seconds as the limit of the average velocity over $[2, 2+h]$ as $h\to0$.

**Key idea.** $\dfrac{s(2+h)-s(2)}{h}$; cancel $h$ before letting $h\to0$.

**How to start**
1. Expand $(2+h)^2=4+4h+h^2$.
2. Cancel, then take the limit.

**Solution**

The average velocity of the object over $[2, 2+h]$ (with $h\ne0$) is
$$\bar v=\frac{s(2+h)-s(2)}{h}.$$

Substituting $s(t)=4.9t^2$, we get
$$\bar v=\frac{4.9(2+h)^2-4.9\cdot2^2}{h}=\frac{4.9\left(4+4h+h^2-4\right)}{h}=\frac{4.9\left(4h+h^2\right)}{h}=4.9(4+h)=19.6+4.9h.$$

The instantaneous velocity at $t=2$ is the limit of the average velocity as $h\to0$:
$$v(2)=\lim_{h\to0}(19.6+4.9h)=19.6.$$

So the instantaneous velocity of the object at $t=2$ seconds is $19.6$ m/s.
:::

### Example 3. Checking continuity where two rules meet

A function is continuous where its graph has no break, which you check by comparing the limit with the value.

:::example
Test the continuity of the function
$$f(x)=\begin{cases}x^2-1&\text{if }x<2,\\2x-1&\text{if }x\ge2\end{cases}$$
at $x=2$.

**Key idea.** Compare the left-hand limit, the right-hand limit and $f(2)$.

**How to start**
1. Work out $f(2)$ using the second formula.
2. Work out the two one-sided limits.

**Solution**

The function $f$ is given by two different formulas on the two sides of $x=2$, so we compute $f(2)$ and the two one-sided limits at $x=2$.

Since $2\ge2$, we have $f(2)=2\cdot2-1=3$.

Left-hand limit (for $x<2$, $f(x)=x^2-1$):
$$\lim_{x\to2^-}f(x)=\lim_{x\to2^-}\left(x^2-1\right)=2^2-1=3.$$

Right-hand limit (for $x>2$, $f(x)=2x-1$):
$$\lim_{x\to2^+}f(x)=\lim_{x\to2^+}(2x-1)=2\cdot2-1=3.$$

Since $\lim_{x\to2^-}f(x)=\lim_{x\to2^+}f(x)=3$, we get $\lim_{x\to2}f(x)=3$. This equals $f(2)=3$.

So $f$ is continuous at $x=2$.
:::

### Example 4. Comparing the leading powers in a limit

For limits of rational functions, compare the leading powers of the top and the bottom.

:::example
Find $\lim\dfrac{4n^2-3n+1}{2n^2+5}$.

**Solution**

Divide the numerator and the denominator by $n^2$:
$$\lim\dfrac{4n^2-3n+1}{2n^2+5}=\lim\dfrac{4-\dfrac3n+\dfrac1{n^2}}{2+\dfrac5{n^2}}=\dfrac{4-0+0}{2+0}=2.$$
So the limit is $2$.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Thinking that the limit is a term of the sequence.**

**Common slip.** $\lim\dfrac1n=0$, so some term has $\dfrac1n=0$.

**Why?** $\dfrac1n>0$ for every $n$.

**Try this instead.** The limit is the value the sequence approaches; the sequence need not reach it.
:::

:::warning
**Thinking that a function not defined at $x_0$ has no limit at $x_0$.**

**Common slip.** $f(x)=\dfrac{x^2-1}{x-1}$ is not defined at $1$, so it has no limit at $1$.

**Why?** a limit only looks at values of $x$ near $x_0$ and different from $x_0$.

**Try this instead.** $\lim\limits_{x\to1}f(x)=2$.
:::

:::warning
**"If the limit exists, the function is continuous."**

**Common slip.** $\lim_{x\to2}\dfrac{x^2-4}{x-2}=4$, so the function is continuous at $2$ (even though $f(2)=3$).

**Why?** We need $\lim_{x\to2}f(x)=f(2)$, that is $4=3$, which is false.

**Try this instead.** $f$ is discontinuous at $2$.
:::

:::warning
**Treating the difference of two sequences that both tend to infinity as $0$.**

**Common slip.** $\lim(n^2-n)=\lim n^2-\lim n=\infty-\infty=0$.

**Why?** $\infty-\infty$ cannot be determined.

**Try this instead.** $n^2-n=n^2\left(1-\dfrac1n\right)\to+\infty$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Trace the first few bounces. The initial drop counts once, but each rebound takes the ball both up and down.

### Recall

:::exercise Recall
Let $f(x)=x^2-3x+5$. Show that $f$ is continuous at $x=2$.

::hint
**Key idea.** $f$ is continuous at $x_0$ when $\lim_{x\to x_0}f(x)=f(x_0)$.

**How to start**
1. Work out $f(2)$.
2. Work out $\lim_{x\to2}f(x)$ and compare.

::solution
The function $f(x)=x^2-3x+5$ is a polynomial, so it is defined on $\mathbb{R}$, in particular at $x=2$. The function $f$ is continuous at $x=2$ if and only if $\lim_{x\to2}f(x)=f(2)$.

$f(2)=2^2-3\cdot2+5=4-6+5=3$.

On the other hand, since $f$ is a polynomial,
$$\lim_{x\to2}\left(x^2-3x+5\right)=2^2-3\cdot2+5=3.$$

Hence $\lim_{x\to2}f(x)=3=f(2)$.

So $f$ is continuous at $x=2$.
:::

:::exercise Recall
Find a) $\lim\limits_{x\to3}(x^2-2x+1)$; b) $\lim\limits_{x\to-1}\dfrac{2x+3}{x^2+2}$.

::hint
**Key idea.** For polynomials and fractions with a non-zero denominator, substitute $x=x_0$.

**How to start**
1. Substitute the value $x_0$.
2. For part b, check that the denominator is non-zero.

::solution
a) The function $x^2-2x+1$ is a polynomial, so it is continuous at $x=3$. Hence
$$\lim_{x\to3}(x^2-2x+1)=3^2-2\cdot3+1=9-6+1=4.$$

b) The function $\dfrac{2x+3}{x^2+2}$ is defined at $x=-1$ because the denominator there is $(-1)^2+2=3\ne0$. By the quotient rule for limits,
$$\lim_{x\to-1}\frac{2x+3}{x^2+2}=\frac{2\cdot(-1)+3}{(-1)^2+2}=\frac13.$$

So a) the limit is $4$; b) the limit is $\dfrac13$.
:::

### Understanding

:::exercise Understanding
Find a) $\lim\dfrac{2n+1}{n}$; b) $\lim\left(1-\dfrac3n\right)$; c) $\lim\dfrac{n+5}{2n-1}$.

::hint
**Key idea.** $\lim\dfrac1n=0$; divide the numerator and the denominator by $n$.

**How to start**
1. Divide each term by the highest power of $n$.
2. Replace $\dfrac1n\to0$.

::solution
We use $\lim\dfrac1n=0$ and the limit rules for sums, differences and quotients (when the denominator has a non-zero limit).

a) For $n\ge1$ we have $\dfrac{2n+1}{n}=2+\dfrac1n$. Since $\lim\dfrac1n=0$,
$$\lim\frac{2n+1}{n}=2+0=2.$$

b) Since $\lim\dfrac3n=3\lim\dfrac1n=0$,
$$\lim\left(1-\frac3n\right)=1-0=1.$$

c) For $n\ge1$ we have $2n-1\neq0$. Dividing the numerator and denominator by $n$, we get
$$\frac{n+5}{2n-1}=\frac{1+\frac5n}{2-\frac1n}.$$
The numerator has limit $1+0=1$ and the denominator has limit $2-0=2\neq0$, so
$$\lim\frac{n+5}{2n-1}=\frac12.$$

So a) $2$; b) $1$; c) $\dfrac12$.
:::

:::exercise Understanding
Find $\lim\dfrac{2^n+5^n}{5^n+1}$.

::hint
**Key idea.** Divide the numerator and the denominator by $5^n$; $\lim q^n=0$ when $|q|<1$.

**Try this.** Divide by $5^n$ and use $\left(\dfrac25\right)^n\to0$ and $\dfrac1{5^n}\to0$.

::solution
The dominant term in the numerator and denominator is $5^n$, so we divide both by $5^n>0$:
$$\frac{2^n+5^n}{5^n+1}=\frac{\left(\frac25\right)^n+1}{1+\frac1{5^n}}=\frac{\left(\frac25\right)^n+1}{1+\left(\frac15\right)^n}.$$

Since $\left|\dfrac25\right|<1$ and $\left|\dfrac15\right|<1$, we have $\lim\left(\dfrac25\right)^n=0$ and $\lim\left(\dfrac15\right)^n=0$. So the numerator has limit $0+1=1$ and the denominator has limit $1+0=1\neq0$, hence
$$\lim\frac{2^n+5^n}{5^n+1}=\frac{0+1}{1+0}=1.$$

So $\lim\dfrac{2^n+5^n}{5^n+1}=1$.
:::

:::exercise Understanding
Take $u_n=\dfrac{2n-1}{n}$. Show that $\lim u_n=2$ and find the least $n$ such that $|u_n-2|<0.001$ for every term from that one on.

::hint
**Key idea.** $|u_n-2|=\dfrac1n$.

**How to start**
1. Write $u_n-2$.
2. Solve $\dfrac1n<0.001$.

::solution
Part 1: show that $\lim u_n=2$. For $n\ge1$ we have
$$u_n-2=\frac{2n-1}{n}-2=\frac{2n-1-2n}{n}=-\frac1n.$$
So $|u_n-2|=\dfrac1n$. Since $\lim\dfrac1n=0$, we get $\lim|u_n-2|=0$, hence $\lim u_n=2$.

Part 2: find the least $n$. We need $|u_n-2|<0.001$, that is
$$\frac1n<0.001\iff n>1000.$$

The least positive integer satisfying this is $n=1001$. (Check: for $n=1000$ we have $\dfrac1{1000}=0.001$, which is not less than $0.001$.) Because $\dfrac{1}{n}$ decreases as $n$ grows larger, $|u_n-2|<0.001$ holds for every term from $n=1001$ onwards.

So $\lim u_n=2$, and the inequality $|u_n-2|<0.001$ holds for every term from the $1001$st term on.
:::

### Application

:::exercise Application
A ball is dropped from $5$ m; each time it hits the ground it rises to $80\%$ of the height it fell from. Find the total distance the ball travels until it comes to rest.

::hint
**Key idea.** The bounce heights form an infinite geometric series; each height is travelled twice.

**How to start**
1. The first bounce height is $4$ m, with common ratio $0.8$.
2. The total distance is $5+2\cdot S$.

::solution
The distance consists of the first fall of $5$ m, and then, for each bounce, the ball goes up some distance and falls back down the same distance.

The bounce heights are $5\cdot0.8=4$ (m), $4\cdot0.8=3.2$ (m), ... They form an infinite geometric progression with $u_1=4$ and $q=0.8$ ($|q|<1$). The sum of the bounce heights is
$$S=\frac{4}{1-0.8}=\frac{4}{0.2}=20\ \text{(m)}.$$

Each bounce height is travelled twice (up and down), so the total distance is
$$5+2\cdot20=45\ \text{(m)}.$$

So the total distance the ball travels until it comes to rest is $45$ m.
:::

:::exercise Application
Find $\lim\dfrac{6n^2+n}{2n^2-3}$.

::hint
**Key idea.** Divide the numerator and the denominator by $n^2$.

**Try this.** Write $\dfrac{6+\frac1n}{2-\frac3{n^2}}$.

::solution
The numerator and denominator both have highest power $n^2$, so we divide both by $n^2$ (for $n\ge2$ we have $2n^2-3\neq0$):
$$\frac{6n^2+n}{2n^2-3}=\frac{6+\frac1n}{2-\frac3{n^2}}.$$

Since $\lim\dfrac1n=0$ and $\lim\dfrac3{n^2}=0$, the numerator has limit $6$ and the denominator has limit $2\neq0$. Hence
$$\lim\frac{6n^2+n}{2n^2-3}=\frac62=3.$$

So $\lim\dfrac{6n^2+n}{2n^2-3}=3$.
:::

:::exercise Application
A geometric progression $(u_n)$ has $u_1=4$ and $q=\dfrac12$. Using the sum formula from the lesson on geometric progressions, find $S_5$. Find the sum $S=\lim S_n$ and the least $n$ such that $|S-S_n|<0.01$.

::hint
**Key idea.** $S_n=\dfrac{u_1(1-q^n)}{1-q}$; $S=\dfrac{u_1}{1-q}$.

**How to start**
1. Find $S_5$ and $S$.
2. $S-S_n=\dfrac{u_1q^n}{1-q}$.

::solution
The sum of the first $n$ terms of a geometric progression is $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

Finding $S_5$. With $u_1=4$, $q=\dfrac12$, we have
$$S_5=\frac{4\left(1-\frac1{32}\right)}{\frac12}=8\cdot\frac{31}{32}=\frac{31}{4}=7.75.$$

Finding $S$. Since $|q|=\dfrac12<1$, we have $\lim q^n=0$ and
$$S=\lim S_n=\frac{u_1}{1-q}=\frac{4}{\frac12}=8.$$

Finding the least $n$. We have $S_n=8\left(1-\dfrac1{2^n}\right)$, so
$$S-S_n=8-8\left(1-\frac1{2^n}\right)=\frac{8}{2^n}.$$

This is positive, so $|S-S_n|<0.01\iff\dfrac8{2^n}<0.01\iff2^n>800$. Since $2^9=512<800<1024=2^{10}$, the least positive integer satisfying this is $n=10$. (Check: $n=9$ gives $\dfrac8{512}=0.015625>0.01$; $n=10$ gives $\dfrac8{1024}=0.0078125<0.01$.)

So $S_5=7.75$; $S=8$; and $n=10$ is the least value such that $|S-S_n|<0.01$.
:::

### Challenge

:::exercise Challenge
Find $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-\sqrt{1-x}}{x}$.

::hint
**Key idea.** Multiply the numerator and the denominator by $\sqrt{1+x}+\sqrt{1-x}$.

**How to start**
1. The numerator becomes $(1+x)-(1-x)=2x$.
2. Cancel $x$.

::solution
As $x\to0$, both the numerator and the denominator tend to $0$. For $x\ne0$ close to $0$ (say $|x|<1$), we multiply the numerator and the denominator by the conjugate $\sqrt{1+x}+\sqrt{1-x}$ (which is positive, hence not $0$):
$$\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\frac{(1+x)-(1-x)}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2x}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}.$$

Therefore
$$\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\lim_{x\to0}\frac{2}{\sqrt{1+x}+\sqrt{1-x}}=\frac{2}{1+1}=1.$$

So the required limit is $1$.
:::

:::exercise Challenge
For $x\ne2$, let $f(x)=\frac{x^2+ax-6}{x-2}$. At $x=2$, set $f(2)=5$. Which value of $a$ makes $f$ continuous at 2?

::hint
For the limit to be finite as $x$ approaches 2, what must happen to the numerator?

::solution
The denominator tends to zero, so the numerator must also tend to zero. Setting $4+2a-6=0$ gives $a=1$. Then $x^2+x-6=(x-2)(x+3)$, so $f(x)=x+3$ for $x\ne2$. The limit from both sides is $5=f(2)$, confirming continuity.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Limits of sequences](lesson:sequence-limits)
- [Limits of functions](lesson:function-limits)
- [Continuous functions](lesson:continuity)

When you can work through the examples on your own, the [chapter review test](review:limits) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
