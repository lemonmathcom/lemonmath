---
title: Recurrence relations and strong induction
description: Recursive definitions, strong induction, setting up recurrences for counting problems, and solving linear recurrences with constant coefficients.
minutes: 60
---

:::goals
- Understand recursive definitions and proofs by strong induction.
- Set up a recurrence relation for a counting problem.
- Solve linear homogeneous recurrences with constant coefficients using the characteristic equation, including repeated roots.
- Find a particular solution of a non-homogeneous recurrence whose right side is a polynomial or an exponential.
:::

Many counting problems are hard to solve directly but easy once you ask: **how does the answer for $n$ relate to the answer for $n-1$?** The Tower of Hanoi is the classic example: to move $n$ discs, you must first move the top $n-1$ discs to the spare peg. From a small observation like that we get a **recurrence relation**, and from the recurrence we find an explicit formula.

You will find this lesson strangely similar to second-order linear differential equations: the same characteristic equation, the same cases of roots, the same "homogeneous plus particular" structure. Recurrences are the discrete version of differential equations, and in programming they are the language for analysing the running time of recursive algorithms.

:::note This lesson in the syllabus
Matches the recurrence relations chapter of Discrete Mathematics at Hanoi University of Science and Technology; in ACM CS2023 it belongs to discrete mathematics and algorithm analysis.
:::

## Recursive definitions and strong induction

A sequence is **defined recursively** when we give a few initial values and a rule for computing later terms from earlier ones. The Fibonacci sequence: $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$ for $n\geq3$.

:::theorem The principle of strong induction
Suppose $P(n_0)$ is true, and for every $k\geq n_0$, if $P(n_0),P(n_0+1),\dots,P(k)$ are all true then $P(k+1)$ is true. Then $P(n)$ is true for all $n\geq n_0$.
:::

Strong induction is handy when step $k+1$ depends on a step earlier than $k$, not only the one just before.

:::example Paying with $4$ and $5$ stamps
Prove that every amount of $12$ or more can be paid exactly with stamps worth $4$ and $5$.

**Solution.** Base cases: $12=4+4+4$, $13=4+4+5$, $14=4+5+5$, $15=5+5+5$. For $n\geq16$, suppose every amount from $12$ to $n-1$ can be paid. Since $n-4\geq12$, the amount $n-4$ can be paid; adding one $4$ stamp pays $n$.

Here step $n$ relies on step $n-4$, so we need four base cases and strong induction.
:::

## Setting up recurrences

:::example The Tower of Hanoi
There are $n$ discs of different sizes stacked on peg A, smaller on top. Each move takes one disc to another peg, and a larger disc may never sit on a smaller one. What is the least number of moves needed to take all $n$ discs to peg C?

**Solution.** Let $H_n$ be the least number of moves. To move the largest disc, the other $n-1$ discs must all be on peg B: $H_{n-1}$ moves. Move the largest disc to C: $1$ move. Bring the $n-1$ discs from B to C: $H_{n-1}$ moves. So
$$H_n=2H_{n-1}+1,\qquad H_1=1.$$
A few values, $1,3,7,15,\dots$, suggest $H_n=2^n-1$, and induction confirms it: $2\left(2^{n-1}-1\right)+1=2^n-1$.
:::

:::example Binary strings with no two adjacent ones
Let $b_n$ be the number of binary strings of length $n$ with no two $1$s next to each other. Set up a recurrence for $b_n$.

**Solution.** Look at the last digit. If it is $0$, what comes before is a valid string of length $n-1$: $b_{n-1}$ ways. If it is $1$, the digit before it must be $0$, and what comes before that is a valid string of length $n-2$: $b_{n-2}$ ways. So
$$b_n=b_{n-1}+b_{n-2},\qquad b_1=2,\ b_2=3.$$
This is the Fibonacci sequence shifted by two places: $b_n=F_{n+2}$, for example $b_5=F_7=13$.
:::

## Linear homogeneous recurrences with constant coefficients

Consider $a_n=c_1a_{n-1}+c_2a_{n-2}$. Try $a_n=r^n$: dividing by $r^{n-2}$ gives the **characteristic equation** $r^2-c_1r-c_2=0$.

:::theorem General solution of a second-order recurrence
| Roots of $r^2-c_1r-c_2=0$ | General solution |
|---|---|
| Two distinct roots $r_1\neq r_2$ | $a_n=Ar_1^n+Br_2^n$ |
| A repeated root $r$ | $a_n=(A+Bn)r^n$ |

The constants $A,B$ come from the two initial values.
:::

:::example Distinct and repeated roots
a) Solve $a_n=5a_{n-1}-6a_{n-2}$, $a_0=1$, $a_1=0$. b) Solve $a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=4$.

**Solution.** a) $r^2-5r+6=0$, $r=2$ or $r=3$: $a_n=A2^n+B3^n$. From $A+B=1$, $2A+3B=0$ we get $A=3$, $B=-2$:
$$a_n=3\cdot2^n-2\cdot3^n.$$
b) $r^2-4r+4=0$, a repeated root $r=2$: $a_n=(A+Bn)2^n$. From $a_0=A=1$, $a_1=2(A+B)=4$ we get $B=1$:
$$a_n=(n+1)2^n.$$
:::

## Non-homogeneous recurrences

For $a_n=c_1a_{n-1}+c_2a_{n-2}+f(n)$, the general solution is the general homogeneous solution plus one **particular solution**. Guessing it works just like undetermined coefficients for differential equations:

- $f(n)$ a polynomial of degree $k$: try a polynomial of degree $k$; if $1$ is a characteristic root of multiplicity $s$, multiply by $n^s$.
- $f(n)=C\beta^n$: try $D\beta^n$; if $\beta$ is a characteristic root of multiplicity $s$, multiply by $n^s$.

:::example An exponential right side
Solve $a_n=3a_{n-1}+2^n$, $a_0=1$.

**Solution.** Homogeneous part: $a_n=A3^n$. Since $2$ is not a characteristic root, try $p_n=C2^n$: $C2^n=3C2^{n-1}+2^n$; dividing by $2^{n-1}$: $2C=3C+2$, so $C=-2$. Hence $a_n=A3^n-2^{n+1}$; from $a_0=A-2=1$ we get $A=3$:
$$a_n=3^{n+1}-2^{n+1}.$$
Check: $a_1=9-4=5=3\cdot1+2$.
:::

:::graph The least number of Tower of Hanoi moves $H_n=2^n-1$ grows exponentially: each extra disc doubles the work
alt: Points at n = 1 to 8 lying on the exponential curve 2 to the power x minus 1, rising from 1 to 255
x: -0.3..8.6
y: -10..270
plot: 2^x-1 ; 0.8..8.2 ; dashed
point: (1, 1)
point: (2, 3)
point: (3, 7)
point: (4, 15)
point: (5, 31)
point: (6, 63)
point: (7, 127)
point: (8, 255) "H₈ = 255"
:::

## Common exam question types

An exam question on recurrences usually has two parts: set up a recurrence for a counting problem, then solve a recurrence (that one or a given one). Setting up is where you most need clear reasoning.

| Type | How to recognise it | Method |
|---|---|---|
| Setting up | "let $a_n$ be the number of…", strings, tilings, routes | look at the last element (or first step), split into cases |
| Homogeneous, distinct roots | $a_n=c_1a_{n-1}+c_2a_{n-2}$ | $Ar_1^n+Br_2^n$; solve for $A,B$ from initial values |
| Repeated root | discriminant $0$ | $(A+Bn)r^n$ |
| Non-homogeneous | an extra $f(n)$ | homogeneous + particular; take care when it matches a characteristic root |
| Proof by strong induction | each step depends on several earlier ones | check enough base cases |

:::example A second-order recurrence (exam)
Solve $a_n=a_{n-1}+6a_{n-2}$, $a_0=3$, $a_1=6$.

**Solution.** $r^2-r-6=0$, $r=3$ or $r=-2$: $a_n=A3^n+B(-2)^n$. From $A+B=3$, $3A-2B=6$ we get $A=\frac{12}5$, $B=\frac35$:
$$a_n=\frac{12\cdot3^n+3\cdot(-2)^n}5.$$
Check: $a_2=a_1+6a_0=24$, and the formula gives $\frac{108+12}5=24$.
:::

:::example Climbing stairs (exam)
At each step you climb $1$ or $2$ stairs. Let $c_n$ be the number of ways to climb $n$ stairs. Set up a recurrence and find $c_{10}$.

**Solution.** The last step is $1$ stair (after climbing $n-1$) or $2$ stairs (after climbing $n-2$): $c_n=c_{n-1}+c_{n-2}$, $c_1=1$, $c_2=2$. Computing in turn: $1,2,3,5,8,13,21,34,55,89$. So $c_{10}=89$.
:::

## Key terms

:::terms
- recursive definition | định nghĩa đệ quy
- strong induction | quy nạp mạnh
- recurrence relation | hệ thức truy hồi
- initial conditions | giá trị ban đầu
- characteristic equation | phương trình đặc trưng
- linear homogeneous recurrence | hệ thức tuyến tính thuần nhất
- particular solution | nghiệm riêng
- Fibonacci sequence | dãy Fibonacci
- Tower of Hanoi | tháp Hà Nội
:::

## Summary

- Strong induction: you may assume every smaller case; remember to check enough base cases.
- Setting up: look at the last element or last step and split into cases.
- $a_n=c_1a_{n-1}+c_2a_{n-2}$: solve $r^2-c_1r-c_2=0$; distinct roots give $Ar_1^n+Br_2^n$, a repeated root gives $(A+Bn)r^n$.
- Non-homogeneous: homogeneous + particular, multiplied by $n^s$ when it matches a characteristic root.

## Practice

Once you have a formula, compute $a_2$ or $a_3$ from the recurrence and compare. A small test like this catches almost every slip in the constants.

:::exercise
Solve $a_n=2a_{n-1}+3$, $a_0=1$.

::hint
**What you need:** the particular solution is a constant.

**Steps:**
1. $p=2p+3$ gives $p=-3$.
2. $a_n=A2^n-3$; use $a_0$.

::solution
$A-3=1$, so $A=4$. Hence $a_n=4\cdot2^n-3=2^{n+2}-3$.

**Answer.** $a_n=2^{n+2}-3$.
:::

:::exercise
Solve $a_n=7a_{n-1}-10a_{n-2}$, $a_0=2$, $a_1=1$.

::hint
**What you need:** $r^2-7r+10=0$.

**Steps:**
1. $r=2$, $r=5$.
2. $A+B=2$, $2A+5B=1$.

::solution
$A=3$, $B=-1$. So $a_n=3\cdot2^n-5^n$.

**Answer.** $a_n=3\cdot2^n-5^n$.
:::

:::exercise
Solve $a_n=6a_{n-1}-9a_{n-2}$, $a_0=1$, $a_1=6$.

::hint
**What you need:** a repeated root $r=3$.

**Steps:**
1. $a_n=(A+Bn)3^n$.
2. $A=1$, $3(A+B)=6$.

::solution
$B=1$. So $a_n=(n+1)3^n$.

**Answer.** $a_n=(n+1)3^n$.
:::

:::exercise
What is the least number of moves for a Tower of Hanoi with $10$ discs?

::hint
**What you need:** $H_n=2^n-1$.

**Steps:**
1. $n=10$.
2. $2^{10}=1024$.

::solution
$H_{10}=1023$. With $64$ discs as in the legend, at one move per second it would take more than $500$ billion years.

**Answer.** $1023$.
:::

:::exercise
How many binary strings of length $6$ have no two adjacent $1$s?

::hint
**What you need:** $b_n=b_{n-1}+b_{n-2}$, $b_1=2$, $b_2=3$.

**Steps:**
1. Compute $b_3,b_4,b_5$.
2. Compute $b_6$.

::solution
$b_3=5$, $b_4=8$, $b_5=13$, $b_6=21$.

**Answer.** $21$.
:::

:::exercise
Let $R_n$ be the largest number of regions into which $n$ lines divide the plane. Prove that $R_n=R_{n-1}+n$ and find a formula for $R_n$.

::hint
**What you need:** the $n$-th line meets the other $n-1$ lines in $n-1$ points.

**Steps:**
1. The $n-1$ intersection points cut the new line into $n$ pieces, and each piece splits a region in two.
2. $R_0=1$; add up.

::solution
Each piece of the new line splits an old region into two, so the number of regions grows by $n$. Hence $R_n=1+(1+2+\dots+n)=1+\frac{n(n+1)}2$. For example $R_5=16$.

**Answer.** $R_n=1+\frac{n(n+1)}2$.
:::

:::exercise
Prove by strong induction that every integer $n\geq2$ is a product of primes.

::hint
**What you need:** strong induction.

**Steps:**
1. If $n$ is prime, you are done.
2. Otherwise $n=ab$ with $2\leq a,b<n$; apply the hypothesis to $a$ and $b$.

::solution
$n=2$ is prime. Suppose every number from $2$ to $n-1$ is a product of primes. If $n$ is prime, we are done. Otherwise $n=ab$ with $2\leq a,b\leq n-1$; by the induction hypothesis $a$ and $b$ are products of primes, so $n$ is too.

Ordinary induction is not enough here, because $a$ and $b$ are not $n-1$.

**Answer.** Proved.
:::

:::exercise
Solve $a_n=a_{n-1}+n$, $a_0=0$.

::hint
**What you need:** add up the equations.

**Steps:**
1. $a_n=a_0+1+2+\dots+n$.
2. Use the sum formula.

::solution
$a_n=\frac{n(n+1)}2$. Since $1$ is a characteristic root of $a_n=a_{n-1}$, the particular solution must be a quadratic, as found.

**Answer.** $a_n=\frac{n(n+1)}2$.
:::

:::exercise Applied
Each month you pay $1$ million dong into an account earning $1\%$ interest per month (on the balance). Let $a_n$ be the balance (million dong) after $n$ months, with $a_0=0$. Set up a recurrence, find a formula and compute $a_{12}$.

::hint
**What you need:** $a_n=1.01a_{n-1}+1$.

**Steps:**
1. A constant particular solution: $p=1.01p+1$, $p=-100$.
2. $a_n=A\cdot1.01^n-100$, $a_0=0$.

::solution
$A=100$, so $a_n=100\left(1.01^n-1\right)$, and $a_{12}=100\left(1.01^{12}-1\right)\approx12.68$ million dong. After one year, the interest earned is about $680$ thousand dong.

**Answer.** $a_n=100\left(1.01^n-1\right)$, $a_{12}\approx12.68$ million dong.
:::

:::exercise Challenge
Prove Binet's formula $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$ with $\varphi=\frac{1+\sqrt5}2$, $\psi=\frac{1-\sqrt5}2$, and explain why $F_n$ is the integer nearest to $\frac{\varphi^n}{\sqrt5}$.

::hint
**What you need:** the characteristic equation $r^2-r-1=0$.

**Steps:**
1. $F_n=A\varphi^n+B\psi^n$; use $F_0=0$, $F_1=1$.
2. Bound $\left\lvert\frac{\psi^n}{\sqrt5}\right\rvert$.

::solution
The characteristic roots are $\varphi,\psi$. From $F_0=A+B=0$ and $F_1=A\varphi+B\psi=1$ we get $A(\varphi-\psi)=1$, and $\varphi-\psi=\sqrt5$, so $A=\frac1{\sqrt5}$, $B=-\frac1{\sqrt5}$.

Since $\lvert\psi\rvert\approx0.618<1$, we have $\left\lvert\frac{\psi^n}{\sqrt5}\right\rvert<\frac1{\sqrt5}<\frac12$ for all $n\geq0$. So $F_n$ is within $\frac12$ of $\frac{\varphi^n}{\sqrt5}$, which makes it the nearest integer. The wonder is that an expression full of $\sqrt5$ always gives a whole number.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
The characteristic equation of $a_n=3a_{n-1}+4a_{n-2}$ is
A. $r^2+3r+4=0$.
B. $r^2-4r-3=0$.
C. $r^2-3r-4=0$.
D. $r^2-3r+4=0$.
::key C
Substitute $a_n=r^n$ and divide by $r^{n-2}$.

::mc TH
The solution of $a_n=2a_{n-1}$, $a_0=5$ is
A. $a_n=5\cdot2^n$.
B. $a_n=2\cdot5^n$.
C. $a_n=5+2n$.
D. $a_n=10^n$.
::key A
A geometric sequence with ratio $2$.

::mc TH
If the characteristic equation has a repeated root $r=2$, the general solution is
A. $A2^n+B2^n$.
B. $A2^n+B(-2)^n$.
C. $(A+Bn)2^n$.
D. $An^2$.
::key C
A repeated root brings an extra factor $n$.

::mc VD
With $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$, the value of $F_8$ is
A. $13$.
B. $34$.
C. $55$.
D. $21$.
::key D
$1,1,2,3,5,8,13,21$.

::tf NB TH TH VD
Consider the recurrence $a_n=5a_{n-1}-6a_{n-2}$. Decide whether each statement is true or false:
a) The characteristic equation has roots $2$ and $3$.
b) $a_n=2^n$ satisfies the recurrence.
c) $a_n=2^n+3^n$ satisfies the recurrence.
d) If $a_0=1$, $a_1=0$, then $a_2=5$.
::key T T T F
a), b), c) True. d) False: $a_2=5\cdot0-6\cdot1=-6$.

::sa TH
What is the least number of moves for a Tower of Hanoi with $6$ discs?
::key 63
$2^6-1=63$.

::sa VD
At each step you climb $1$ or $2$ stairs. How many ways are there to climb $10$ stairs?
::key 89
$c_n=c_{n-1}+c_{n-2}$, $c_1=1$, $c_2=2$, so $c_{10}=89$.
:::
