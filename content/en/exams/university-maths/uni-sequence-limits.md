---
title: Limits of sequences
description: The ε–N definition of the limit of a sequence, the squeeze theorem, monotone bounded sequences, the number e and continuous compounding, plus standard limits.
minutes: 50
---

:::goals
- Understand and use the definition of the limit of a sequence with $\varepsilon$ and $N$.
- Find limits using the algebra of limits, conjugates and the squeeze theorem.
- Prove that a sequence converges because it is monotonic and bounded, then find its limit.
- Understand $e$ as the limit of $\left(1+\frac1n\right)^n$ and recognise it in compound interest.
:::

Key the numbers $1.4$, $1.41$, $1.414$, $1.4142$, … into a calculator and their squares get closer and closer to $2$. We say the sequence "tends to" $\sqrt2$. At school, "tends to" was understood intuitively, and that was enough to compute many limits. But when you have to answer questions such as "does this sequence have a limit at all?" or "why does the sum of two sequences tending to $0$ also tend to $0$?", intuition is no longer solid enough.

University courses answer with a precise definition that Cauchy and Weierstrass completed in the nineteenth century. At first it looks unfriendly, but the idea inside it is an everyday one: "as close as you like, provided you go far enough". This lesson helps you read that definition, use it, and know when you can rely on theorems to calculate faster.

:::note Where this sits in a syllabus
This matches the section on sequences and their limits in chapter 1 (Differential calculus of one variable) of Calculus I; at MIT it is the start of 18.01.
:::

## The definition of a limit with $\varepsilon$ and $N$

:::definition Convergent sequence
A sequence $(u_n)$ has limit $L$ (or converges to $L$), written $\displaystyle\lim_{n\to\infty}u_n=L$, if
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n>N:\ |u_n-L|<\varepsilon.$$
A sequence that does not converge is called divergent.
:::

Read the definition as a challenge. A challenger names an accuracy $\varepsilon$, as small as they like. You must reply with an index $N$ such that, beyond that index, **every** term of the sequence lies in the band $(L-\varepsilon, L+\varepsilon)$. If you can always find such an $N$, whatever $\varepsilon$ is, the sequence converges to $L$. Usually the smaller $\varepsilon$ is, the larger $N$ must be, so $N$ depends on $\varepsilon$.

:::graph The terms of $u_n=\dfrac{2n+1}{n+3}$ creeping up towards the line $y=2$
alt: Ten points of the sequence lying below the horizontal line y equals 2 and getting closer to it as n increases
shape: free
x: 0..11
y: 0..2.4
hline: 2 ; dashed
point: (1, 0.75)
point: (2, 1)
point: (3, 1.1667)
point: (4, 1.2857)
point: (5, 1.375)
point: (6, 1.4444)
point: (7, 1.5)
point: (8, 1.5455)
point: (9, 1.5833)
point: (10, 1.6154)
label: (9.5, 2.2) "y = 2"
:::

:::example A proof from the definition
Use the definition to prove that $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$. For $\varepsilon=0.01$, give a suitable index $N$.

**Solution.** First we find the distance from $u_n$ to $2$:
$$\left|\frac{2n+1}{n+3}-2\right|=\left|\frac{2n+1-2n-6}{n+3}\right|=\frac{5}{n+3}.$$

Let $\varepsilon>0$ be arbitrary. We have $\dfrac{5}{n+3}<\varepsilon\iff n>\dfrac5\varepsilon-3$. Choose $N$ to be a natural number larger than $\dfrac5\varepsilon-3$. Then every $n>N$ satisfies $n>\dfrac5\varepsilon-3$, so $|u_n-2|<\varepsilon$.

For $\varepsilon=0.01$ the condition is $n>500-3=497$, so we can take $N=497$.

Hence $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$. Remark: we do not need the smallest possible $N$, only one that is guaranteed to work.
:::

## Computing limits with theorems

Nobody uses the definition for every problem. The definition is used once to prove the rules below, and after that we use the rules.

:::theorem The algebra of limits and the squeeze theorem
If $u_n\to a$ and $v_n\to b$, then $u_n\pm v_n\to a\pm b$, $u_nv_n\to ab$, and $\dfrac{u_n}{v_n}\to\dfrac ab$ when $b\neq0$.

**Squeeze theorem.** If $v_n\le u_n\le w_n$ for all sufficiently large $n$ and $\lim v_n=\lim w_n=L$, then $\lim u_n=L$.
:::

The squeeze theorem is especially useful when a sequence has an "oscillating" part such as $\sin n$ or $(-1)^n$, about which we only know that it is bounded.

:::example The squeeze theorem
Find $\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}$.

**Solution.** For every $n\ge1$ we have $-1\le\sin n\le1$, so
$$-\frac1n\le\frac{\sin n}{n}\le\frac1n.$$

Since $\displaystyle\lim_{n\to\infty}\left(-\frac1n\right)=\lim_{n\to\infty}\frac1n=0$, the squeeze theorem gives $\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}=0$.

So the limit is $0$. We never needed to know the value of $\sin n$, only that it is bounded.
:::

:::example The indeterminate form $\infty-\infty$
Find $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)$.

**Solution.** Both terms tend to infinity, so we cannot conclude yet. Multiply and divide by the conjugate:
$$\sqrt{n^2+n}-n=\frac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\frac{n}{\sqrt{n^2+n}+n}=\frac{1}{\sqrt{1+\frac1n}+1}.$$

As $n\to\infty$, $\dfrac1n\to0$, so the expression tends to $\dfrac{1}{1+1}=\dfrac12$.

So $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)=\dfrac12$. Although both terms are huge, their difference settles at a half.
:::

## Monotone bounded sequences and the number $e$

For some sequences we cannot guess the limit in advance, yet we can still prove they converge with the next theorem. It rests on the completeness of the real numbers: the number line has no "gaps".

:::theorem The monotone convergence theorem
An increasing sequence that is bounded above converges. A decreasing sequence that is bounded below converges.
:::

:::example A sequence defined by recurrence
Let $u_1=\sqrt2$ and $u_{n+1}=\sqrt{2+u_n}$. Prove that the sequence converges and find its limit.

**Solution.** *Bounded above by $2$.* We have $u_1=\sqrt2<2$. If $u_k<2$, then $u_{k+1}=\sqrt{2+u_k}<\sqrt4=2$. By induction, $u_n<2$ for every $n$.

*Increasing.* For $0<u_n<2$ we have $u_{n+1}^2-u_n^2=2+u_n-u_n^2=(2-u_n)(1+u_n)>0$, so $u_{n+1}>u_n$.

The sequence is increasing and bounded above, so it converges to some number $L$ with $\sqrt2\le L\le2$. Letting $n\to\infty$ in the recurrence gives $L=\sqrt{2+L}$, that is $L^2-L-2=0$, or $(L-2)(L+1)=0$. Since $L>0$, $L=2$.

So the sequence converges and $\lim u_n=2$. Notice that we may solve $L=\sqrt{2+L}$ only **after** we know the sequence converges.
:::

The monotone convergence theorem also shows that the sequence $\left(1+\frac1n\right)^n$ is increasing and bounded above by $3$. Its limit is one of the most important constants in mathematics:
$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2.71828.$$
More generally, $\left(1+\frac an\right)^n\to e^a$ for every real number $a$.

:::example What happens when interest is compounded more often
You deposit $100$ million đồng at a nominal rate of $6\%$ a year. If the bank compounds the interest $n$ times a year (each time at the rate $\frac{6\%}{n}$), the amount after one year is $100\left(1+\frac{0.06}{n}\right)^n$ million đồng. Find the amount with monthly compounding, and its limit as $n\to\infty$ (to 2 decimal places).

**Solution.** Monthly compounding corresponds to $n=12$:
$$100\left(1+\frac{0.06}{12}\right)^{12}=100\cdot1.005^{12}\approx106.17\ (\text{million đồng}).$$

As $n\to\infty$, apply $\left(1+\frac an\right)^n\to e^a$ with $a=0.06$:
$$\lim_{n\to\infty}100\left(1+\frac{0.06}{n}\right)^n=100e^{0.06}\approx106.18\ (\text{million đồng}).$$

So monthly compounding gives about $106.17$ million đồng, and however often the interest is compounded, the amount never exceeds about $106.18$ million đồng. The limiting case is called **continuous compounding**.
:::

## Standard limits to remember

| Sequence | Limit | Condition |
|---|---|---|
| $q^n$ | $0$ | $\lvert q\rvert<1$ |
| $\sqrt[n]{a}$ | $1$ | $a>0$ |
| $\sqrt[n]{n}$ | $1$ | |
| $\dfrac{n^k}{a^n}$ | $0$ | $a>1$, $k$ fixed |
| $\dfrac{a^n}{n!}$ | $0$ | any $a$ |
| $\left(1+\dfrac an\right)^n$ | $e^a$ | any $a$ |

The middle rows describe a "growth ladder": powers of $n$ lose to exponentials, and exponentials lose to factorials. This idea comes back again and again when you study series and L'Hôpital's rule.

:::warning Common slips
- **Choosing $N$ independently of $\varepsilon$.** A single fixed $N$ cannot work for every $\varepsilon$; in a proof, $N$ must be chosen **in terms of** $\varepsilon$.
- **Treating $\infty-\infty$ as $0$ or $\dfrac{\infty}{\infty}$ as $1$.** These are indeterminate forms; transform the expression before concluding.
- **Thinking bounded is enough for convergence.** The sequence $(-1)^n$ is bounded but divergent; you also need monotonicity.
- **Solving $L=f(L)$ before knowing the sequence converges.** With $u_{n+1}=2u_n$, $u_1=1$, the equation $L=2L$ gives $L=0$, while the sequence actually tends to infinity.
:::

## Common exam question types

A Calculus 1 exam usually has one question on limits of sequences, and it almost always falls into one of the six types below. Spotting the type from the first line lets you pick the right tool instead of trying each method in turn.

| Type | How to spot it | What to do |
|---|---|---|
| Rational expression in $n$ | numerator and denominator are polynomials or roots of polynomials | divide top and bottom by the highest power of $n$ |
| $\infty-\infty$ with roots | a difference of two expressions with roots | multiply and divide by the conjugate |
| An oscillating part | $\sin n$, $\cos n$ or $(-1)^n$ appears | bound the oscillating part, then use the squeeze theorem |
| The form $1^\infty$ | $(1+a_n)^{b_n}$ with $a_n\to0$, $b_n\to\infty$ | rewrite as $e^{\lim a_nb_n}$ |
| Recursive sequence | $u_{n+1}=f(u_n)$ | prove it is monotonic and bounded, then solve $L=f(L)$ |
| A sum of $n$ terms | $\displaystyle\sum_{k=1}^n$ depending on $n$ | simplify the sum (telescoping) or squeeze it between two easy sums |

The last type is the hardest, because you may not take the limit term by term: each term tends to $0$, but the number of terms grows. The next two examples show the two ways to handle it.

:::example A sum squeezed between two easy sums (exam style)
Find $\displaystyle\lim_{n\to\infty}\left(\frac1{\sqrt{n^2+1}}+\frac1{\sqrt{n^2+2}}+\dots+\frac1{\sqrt{n^2+n}}\right)$.

**Solution.** Let $S_n$ be the given sum; it has $n$ terms. The smallest term is $\dfrac1{\sqrt{n^2+n}}$ and the largest is $\dfrac1{\sqrt{n^2+1}}$, so
$$\frac{n}{\sqrt{n^2+n}}\le S_n\le\frac{n}{\sqrt{n^2+1}}.$$
Dividing top and bottom by $n$: $\dfrac{n}{\sqrt{n^2+n}}=\dfrac1{\sqrt{1+\frac1n}}\to1$ and $\dfrac{n}{\sqrt{n^2+1}}=\dfrac1{\sqrt{1+\frac1{n^2}}}\to1$.

By the squeeze theorem, $\lim S_n=1$. Note: "taking the limit of each term" would give $0+0+\dots=0$, which is wrong, because the number of terms is not fixed.
:::

:::example A telescoping sum (exam style)
Find $\displaystyle\lim_{n\to\infty}\left(\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{n(n+1)}\right)$.

**Solution.** Each term splits into a difference: $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. When we add them up, the middle terms cancel:
$$S_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}.$$
Hence $\lim S_n=1$.

Therefore the limit is $1$. This telescoping technique returns when you study series in Calculus 2: the infinite sum $\sum\frac1{k(k+1)}$ converges to exactly $1$.
:::

## Key terms

:::terms
- sequence | dãy số
- convergent / divergent | hội tụ / phân kì
- limit | giới hạn
- squeeze theorem | định lí kẹp
- monotonic sequence | dãy đơn điệu
- bounded above / below | bị chặn trên / dưới
- recurrence relation | công thức truy hồi
- indeterminate form | dạng vô định
- continuous compounding | lãi kép liên tục
:::

## Summary

- $\lim u_n=L$: for every $\varepsilon>0$ there is an $N$ such that every $n>N$ has $|u_n-L|<\varepsilon$.
- Find limits with the algebra of limits, conjugates, dividing by the highest power, and the squeeze theorem.
- A monotonic, bounded sequence converges; for a recurrence, prove convergence first and solve $L=f(L)$ afterwards.
- $e=\lim\left(1+\frac1n\right)^n$ and $\left(1+\frac an\right)^n\to e^a$.

## Practice

For each problem, write out every step as you would in a test, then open the solution to compare.

:::exercise
Use the definition to prove that $\displaystyle\lim_{n\to\infty}\frac{3n-1}{n+2}=3$. For $\varepsilon=0.001$, give a suitable index $N$.

::hint
**What you need:** the definition of a limit with $\varepsilon$ and $N$.

**Steps:**
1. Work out $\left|\dfrac{3n-1}{n+2}-3\right|$.
2. Solve the resulting inequality for $n$.

::solution
We have
$$\left|\frac{3n-1}{n+2}-3\right|=\left|\frac{3n-1-3n-6}{n+2}\right|=\frac{7}{n+2}.$$

Let $\varepsilon>0$. Then $\dfrac{7}{n+2}<\varepsilon\iff n>\dfrac7\varepsilon-2$. Choose $N$ to be a natural number larger than $\dfrac7\varepsilon-2$; then every $n>N$ satisfies $\left|\dfrac{3n-1}{n+2}-3\right|<\varepsilon$.

For $\varepsilon=0.001$ the condition is $n>7000-2=6998$, so we can take $N=6998$.

Hence $\displaystyle\lim_{n\to\infty}\frac{3n-1}{n+2}=3$.

**Answer.** Proved; for $\varepsilon=0.001$ take $N=6998$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\frac{2n^3-n+4}{5n^3+2n^2}$.

::hint
**What you need:** divide the numerator and denominator by the highest power of $n$.

**Steps:**
1. Divide the numerator and denominator by $n^3$.
2. Use $\dfrac{1}{n^k}\to0$.

::solution
Dividing the numerator and denominator by $n^3$ gives
$$\frac{2n^3-n+4}{5n^3+2n^2}=\frac{2-\frac{1}{n^2}+\frac{4}{n^3}}{5+\frac2n}.$$

As $n\to\infty$, the terms $\dfrac1{n^2}$, $\dfrac4{n^3}$ and $\dfrac2n$ all tend to $0$, so the limit is $\dfrac{2}{5}$.

So $\displaystyle\lim_{n\to\infty}\frac{2n^3-n+4}{5n^3+2n^2}=\frac25$.

**Answer.** $\dfrac25$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+4n}-n\right)$.

::hint
**What you need:** multiply and divide by the conjugate to remove the form $\infty-\infty$.

**Steps:**
1. Multiply by $\dfrac{\sqrt{n^2+4n}+n}{\sqrt{n^2+4n}+n}$.
2. Divide the numerator and denominator by $n$.

::solution
Multiplying and dividing by the conjugate,
$$\sqrt{n^2+4n}-n=\frac{(n^2+4n)-n^2}{\sqrt{n^2+4n}+n}=\frac{4n}{\sqrt{n^2+4n}+n}=\frac{4}{\sqrt{1+\frac4n}+1}.$$

As $n\to\infty$, $\dfrac4n\to0$, so the expression tends to $\dfrac{4}{1+1}=2$.

So $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+4n}-n\right)=2$.

**Answer.** $2$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\frac{3n+(-1)^n}{n+1}$.

::hint
**What you need:** $(-1)^n$ is bounded; the squeeze theorem, or dividing by $n$.

**Steps:**
1. Divide the numerator and denominator by $n$.
2. Show $\dfrac{(-1)^n}{n}\to0$ with the squeeze theorem.

::solution
Dividing the numerator and denominator by $n$ gives
$$\frac{3n+(-1)^n}{n+1}=\frac{3+\frac{(-1)^n}{n}}{1+\frac1n}.$$

Since $-\dfrac1n\le\dfrac{(-1)^n}{n}\le\dfrac1n$ and both outer sequences tend to $0$, the squeeze theorem gives $\dfrac{(-1)^n}{n}\to0$.

So the limit is $\dfrac{3+0}{1+0}=3$.

Hence $\displaystyle\lim_{n\to\infty}\frac{3n+(-1)^n}{n+1}=3$.

**Answer.** $3$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\left(1+\frac2n\right)^{3n}$.

::hint
**What you need:** $\left(1+\frac an\right)^n\to e^a$; continuity of $t\mapsto t^3$.

**Steps:**
1. Write $\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac2n\right)^n\right]^3$.
2. Apply the standard limit with $a=2$.

::solution
We have
$$\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac2n\right)^{n}\right]^3.$$

By the standard limit with $a=2$, $\left(1+\frac2n\right)^n\to e^2$. Since $t\mapsto t^3$ is continuous,
$$\lim_{n\to\infty}\left(1+\frac2n\right)^{3n}=\left(e^2\right)^3=e^6.$$

So the limit is $e^6$.

**Answer.** $e^6$.
:::

:::exercise
Let $u_1=1$ and $u_{n+1}=\sqrt{u_n+6}$. Prove that the sequence converges and find its limit.

::hint
**What you need:** the monotone convergence theorem; proof by induction.

**Steps:**
1. Show that $0<u_n<3$ for every $n$.
2. Show that the sequence is increasing, then solve $L=\sqrt{L+6}$.

::solution
*Bounded.* We have $0<u_1=1<3$. If $0<u_k<3$, then $0<u_{k+1}=\sqrt{u_k+6}<\sqrt9=3$. By induction, $0<u_n<3$ for every $n$.

*Increasing.* For $0<u_n<3$,
$$u_{n+1}^2-u_n^2=u_n+6-u_n^2=(3-u_n)(u_n+2)>0,$$
so $u_{n+1}>u_n$.

The sequence is increasing and bounded above, so it converges to some $L$ with $1\le L\le3$. Letting $n\to\infty$: $L=\sqrt{L+6}$, so $L^2-L-6=0$, or $(L-3)(L+2)=0$. Since $L>0$, $L=3$.

So the sequence converges and $\lim u_n=3$.

**Answer.** $\lim u_n=3$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\left(\frac1{n^2+1}+\frac2{n^2+2}+\dots+\frac{n}{n^2+n}\right)$.

::hint
**What you need:** the squeeze theorem; $1+2+\dots+n=\dfrac{n(n+1)}2$.

**Steps:**
1. Replace every denominator by $n^2+n$ (the largest) for a lower bound, and by $n^2+1$ for an upper bound.
2. Find the limits of the two bounds.

::solution
For $1\le k\le n$ we have $n^2+1\le n^2+k\le n^2+n$, so
$$\frac{1+2+\dots+n}{n^2+n}\le S_n\le\frac{1+2+\dots+n}{n^2+1},$$
that is
$$\frac{n(n+1)}{2(n^2+n)}=\frac12\le S_n\le\frac{n(n+1)}{2(n^2+1)}.$$
The upper bound tends to $\dfrac12$ as $n\to\infty$. By the squeeze theorem, $\lim S_n=\dfrac12$.

**Answer.** $\dfrac12$.
:::

:::exercise
Find $\displaystyle\lim_{n\to\infty}\left(\frac{n+1}{n-1}\right)^n$.

::hint
**What you need:** the form $1^\infty$; $\left(1+\dfrac a{m}\right)^m\to e^a$.

**Steps:**
1. Write $\dfrac{n+1}{n-1}=1+\dfrac2{n-1}$.
2. Rewrite in the form $e^{\lim a_nb_n}$.

::solution
We have $\dfrac{n+1}{n-1}=1+\dfrac2{n-1}$, with $a_n=\dfrac2{n-1}\to0$ and $b_n=n\to\infty$. Hence
$$\lim_{n\to\infty}\left(1+\frac2{n-1}\right)^n=e^{\lim\frac{2n}{n-1}}=e^2.$$

**Answer.** $e^2$.
:::

:::exercise Applied
Suppose a patient takes $100$ mg of a medicine every morning, and in one day the body removes $40\%$ of the amount present. Let $u_n$ be the amount (in mg) in the body just after the $n$-th dose, so $u_1=100$ and $u_{n+1}=0.6u_n+100$.

a) Prove that $u_n=250-150\cdot0.6^{\,n-1}$.

b) In the long run, what does the amount just after each dose tend to?

::hint
**What you need:** induction; $0.6^n\to0$.

**Steps:**
1. Check the formula for $n=1$, then prove the inductive step.
2. Let $n\to\infty$.

::solution
a) For $n=1$: $250-150\cdot0.6^0=100=u_1$, which is correct.

Suppose $u_k=250-150\cdot0.6^{\,k-1}$. Then
$$u_{k+1}=0.6\left(250-150\cdot0.6^{\,k-1}\right)+100=150-150\cdot0.6^{\,k}+100=250-150\cdot0.6^{\,k}.$$
This is exactly the formula for $n=k+1$. By induction, the formula holds for every $n\ge1$.

b) Since $|0.6|<1$, $0.6^{\,n-1}\to0$, so
$$\lim_{n\to\infty}u_n=250-150\cdot0=250.$$

So in the long run, the amount just after each dose tends to $250$ mg. Pharmacists call this the steady state: the amount removed each day ($40\%$ of $250$, that is $100$ mg) exactly matches one dose.

**Answer.** a) Proved; b) $250$ mg.
:::

:::exercise Challenge
Use the definition to prove that the sequence $u_n=(-1)^n$ does not converge.

::hint
**What you need:** the negation of the definition of convergence; the triangle inequality $|a-b|\le|a-L|+|L-b|$.

**Steps:**
1. Suppose the sequence converges to $L$ and choose $\varepsilon=1$.
2. Look at one even index and one odd index larger than $N$.

::solution
Suppose, on the contrary, that the sequence converges to some number $L$. Choose $\varepsilon=1$; then there is an $N$ such that $|u_n-L|<1$ for every $n>N$.

Take an even number $m>N$ and an odd number $k>N$. Then $u_m=1$ and $u_k=-1$, so $|1-L|<1$ and $|-1-L|<1$.

By the triangle inequality,
$$2=|1-(-1)|\le|1-L|+|L-(-1)|<1+1=2,$$
that is $2<2$, which is impossible.

So the sequence $(-1)^n$ does not converge, even though it is bounded.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
$\displaystyle\lim_{n\to\infty}\frac{4n^2-1}{2n^2+n}$ equals
A. $4$.
B. $2$.
C. $-1$.
D. $0$.
::key B
Divide the numerator and denominator by $n^2$: the limit is the ratio of the leading coefficients, $\frac42=2$. Option C is the ratio of the constant terms.

::mc TH
Which of the following sequences converges?
A. $u_n=\dfrac{(-1)^n}{n}$.
B. $u_n=(-1)^n$.
C. $u_n=2^n$.
D. $u_n=\dfrac{2^n}{n}$.
::key A
By the squeeze theorem, $\frac{(-1)^n}{n}\to0$. Sequence B oscillates between $1$ and $-1$; sequences C and D tend to infinity.

::mc TH
$\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)$ equals
A. $0$.
B. $2$.
C. $+\infty$.
D. $1$.
::key D
Using the conjugate: $\frac{2n}{\sqrt{n^2+2n}+n}\to\frac{2}{2}=1$. Option A comes from the false idea that "$\infty-\infty=0$".

::mc VD
$\displaystyle\lim_{n\to\infty}\left(1-\frac1n\right)^n$ equals
A. $1$.
B. $e$.
C. $\dfrac1e$.
D. $0$.
::key C
Apply $\left(1+\frac an\right)^n\to e^a$ with $a=-1$ to get $e^{-1}=\frac1e$. Option A is wrong because this is the indeterminate form $1^\infty$.

::tf TH TH TH VD
Let $u_n=\dfrac{n+1}{n}$. Decide whether each statement is true or false.
a) The sequence $(u_n)$ is decreasing.
b) The sequence $(u_n)$ is bounded.
c) $\lim u_n=1$.
d) For $\varepsilon=0.01$, every $n>50$ satisfies $|u_n-1|<\varepsilon$.
::key T T T F
a) True: $u_n=1+\frac1n$ decreases. b) True: $1<u_n\le2$. c) True. d) False: $|u_n-1|=\frac1n<0.01$ needs $n>100$; for instance $n=60$ gives $\frac1{60}\approx0.017$.

::sa TH
Find $\displaystyle\lim_{n\to\infty}\frac{5n-2}{2n+3}$.
::key 2.5
Divide the numerator and denominator by $n$: the limit is $\frac52=2.5$.

::sa VD
Every day a person takes $40$ mg of a vitamin, and by the next dose the body has removed $80\%$ of the amount present. In the long run, how many milligrams does the amount just after each dose tend to?
::key 50
We have $u_{n+1}=0.2u_n+40$. The limit $L$ satisfies $L=0.2L+40$, so $L=50$ mg.
:::
