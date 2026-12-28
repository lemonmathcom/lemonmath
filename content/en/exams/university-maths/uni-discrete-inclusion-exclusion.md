---
title: Inclusion–exclusion, the binomial theorem and combinatorial identities
description: Inclusion–exclusion for two, three and n sets, derangements, counting surjections, bounded stars and bars, the binomial theorem and proofs by double counting.
minutes: 55
---

:::goals
- Apply inclusion–exclusion to two, three and many sets.
- Count permutations with no fixed point (derangements) and surjections.
- Count bounded integer solutions with stars and bars combined with inclusion–exclusion.
- Use the binomial theorem and prove combinatorial identities by counting one set in two ways.
:::

In the last lesson the sum rule only worked when the cases did not overlap. In practice, conditions often overlap: a number can be divisible by both $2$ and $3$, a student can like both Maths and Physics. If we simply add, the shared elements are counted twice. The **inclusion–exclusion principle** fixes this systematically: add, subtract, add again.

The second half of the lesson is about the binomial theorem and combinatorial identities. Here you will meet a proof style typical of Discrete Mathematics: instead of long algebra, count the same set in two different ways, and the two answers must agree.

:::note This lesson in the syllabus
Matches the inclusion–exclusion and binomial coefficients part of the counting chapter in Discrete Mathematics at Hanoi University of Science and Technology; in ACM CS2023 it belongs to discrete mathematics.
:::

## The inclusion–exclusion principle

:::theorem Inclusion–exclusion
For two and three finite sets:
$$\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert,$$
$$\lvert A\cup B\cup C\rvert=\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert.$$
In general, $\lvert A_1\cup\dots\cup A_n\rvert$ is the sum of the $\lvert A_i\rvert$, minus the sum of the pairwise intersections, plus the sum of the triple intersections, and so on with alternating signs.
:::

Why does it work? An element in exactly $m\geq1$ of the sets is counted $\binom m1-\binom m2+\binom m3-\dots=1$ time, thanks to the identity $\sum_k(-1)^k\binom mk=0$ that you will meet at the end of the lesson.

:::example Divisible by $2$, $3$ or $5$
Among $1,2,\dots,1000$, how many numbers are divisible by at least one of $2$, $3$, $5$?

**Solution.** Let $A,B,C$ be the sets of numbers divisible by $2$, $3$, $5$. The number of multiples of $d$ in $\{1,\dots,1000\}$ is $\left\lfloor\frac{1000}d\right\rfloor$:
$$\lvert A\cup B\cup C\rvert=500+333+200-166-100-66+33=734.$$
Here $\lvert A\cap B\rvert$ counts multiples of $6$, $\lvert A\cap C\rvert$ multiples of $10$, $\lvert B\cap C\rvert$ multiples of $15$, and $\lvert A\cap B\cap C\rvert$ multiples of $30$.
:::

## Derangements and surjections

:::theorem Number of derangements
The number of permutations of $n$ elements in which no element stays in its original position is
$$D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\dots+\frac{(-1)^n}{n!}\right).$$
Some values: $D_1=0$, $D_2=1$, $D_3=2$, $D_4=9$, $D_5=44$.
:::

The formula comes from inclusion–exclusion: let $A_i$ be the set of permutations fixing element $i$; an intersection of $k$ such sets has $(n-k)!$ elements. The ratio $\frac{D_n}{n!}$ approaches $\frac1e\approx0.368$ very quickly: whether there are $5$ letters or $500$, the chance of putting every one in the wrong envelope is almost the same.

:::example Counting surjections
How many ways can $5$ different jobs be assigned to $3$ employees so that everyone gets work?

**Solution.** Each assignment is a function from the set of $5$ jobs to the set of $3$ people; we need to count **surjections**. All functions: $3^5$. Let $A_i$ be the set of functions in which person $i$ gets no job: $\lvert A_i\rvert=2^5$, $\lvert A_i\cap A_j\rvert=1^5$, $\lvert A_1\cap A_2\cap A_3\rvert=0$. So the number of surjections is
$$3^5-3\cdot2^5+3\cdot1^5=243-96+3=150.$$
:::

## Stars and bars with upper bounds

:::example Integer solutions with an upper bound
How many integer solutions does $x_1+x_2+x_3=10$ have with $0\leq x_i\leq4$?

**Solution.** Without the upper bound: $\binom{12}2=66$ solutions. Let $A_i$ be the set of solutions with $x_i\geq5$; writing $x_i=5+y$ leaves a total of $5$, so $\lvert A_i\rvert=\binom72=21$. Solutions with $x_i\geq5$ and $x_j\geq5$ leave a total of $0$: $\lvert A_i\cap A_j\rvert=1$. All three cannot be at least $5$. Hence
$$66-3\cdot21+3\cdot1=6.$$
Check by listing: the solutions are the rearrangements of $(4, 4, 2)$ and $(4, 3, 3)$, $3$ of each.
:::

## The binomial theorem

:::theorem The binomial theorem
$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.$$
The coefficient $\binom nk$ is the number of ways to choose $k$ of the $n$ factors $(a+b)$ from which to take $b$.
:::

:::theorem Basic combinatorial identities
1. $\binom nk=\binom n{n-k}$ (symmetry).
2. $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ (Pascal).
3. $\sum_{k=0}^n\binom nk=2^n$ and $\sum_{k=0}^n(-1)^k\binom nk=0$ for $n\geq1$.
4. $\sum_{k=0}^r\binom mk\binom n{r-k}=\binom{m+n}r$ (Vandermonde).
:::

:::example A coefficient in an expansion
Find the coefficient of $x^5$ in the expansion of $(2x-1)^8$.

**Solution.** The general term is $\binom8k(2x)^{8-k}(-1)^k$. We need $8-k=5$, so $k=3$. The coefficient is
$$\binom83\cdot2^5\cdot(-1)^3=56\cdot32\cdot(-1)=-1792.$$
:::

**Proof by double counting.** To prove Pascal's identity, count the $k$-element subsets of $\{1,\dots,n\}$. First way: $\binom nk$. Second way: split by whether the subset contains $n$. If it does, choose $k-1$ more elements from the other $n-1$: $\binom{n-1}{k-1}$; if not, choose all $k$ from the $n-1$: $\binom{n-1}k$. Both ways count the same set, so the results are equal.

## Common exam question types

Inclusion–exclusion and the binomial theorem appear often in Discrete Mathematics papers, usually alongside a question asking you to prove a combinatorial identity. That proof earns full marks if you describe clearly the set you are counting.

| Type | How to recognise it | Method |
|---|---|---|
| Counting multiples | "divisible by at least one", "not divisible by" | inclusion–exclusion with $\lfloor N/d\rfloor$ |
| Derangements | "nobody in the right place", letters and envelopes | $D_n=n!\sum(-1)^k/k!$ |
| Surjections | "everyone gets one", "no empty box" | $\sum_k(-1)^k\binom mk(m-k)^n$ |
| Bounded solutions | $x_i\leq c$ | stars and bars, then subtract solutions that break the bound |
| Coefficient in an expansion | "the coefficient of $x^k$" | general term, solve for the exponent |
| Proving an identity | sums of $\binom nk$ | substitute into the binomial theorem, differentiate, or double count |

:::example Numbers not divisible by $2$, $3$, $5$ (exam)
Among $1,2,\dots,1000$, how many numbers are coprime to $30$?

**Solution.** A number is coprime to $30=2\cdot3\cdot5$ exactly when it is divisible by none of $2$, $3$, $5$. By the example above, $734$ numbers are divisible by at least one of them, so the answer is $1000-734=266$.
:::

:::example Letters and envelopes (exam)
Someone writes $5$ letters to $5$ people and puts them at random into $5$ addressed envelopes. Find the probability that no letter reaches the right person.

**Solution.** There are $5!=120$ ways to fill the envelopes and $D_5=44$ ways with every letter wrong. The probability is $\frac{44}{120}=\frac{11}{30}\approx0.367$, very close to $\frac1e$.
:::

## Key terms

:::terms
- inclusion–exclusion principle | nguyên lí bù trừ
- derangement | hoán vị xếp sai chỗ
- surjection, onto function | toàn ánh
- binomial theorem | nhị thức Newton
- binomial coefficient | hệ số nhị thức
- Pascal's triangle | tam giác Pascal
- Vandermonde's identity | đẳng thức Vandermonde
- double counting, combinatorial proof | chứng minh bằng đếm hai cách
:::

## Summary

- $\lvert A\cup B\cup C\rvert$: add the three sets, subtract the three pairwise intersections, add the triple intersection.
- Derangements: $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$, with $\frac{D_n}{n!}\to\frac1e$.
- Surjections from an $n$-set onto an $m$-set: $\sum_{k=0}^m(-1)^k\binom mk(m-k)^n$.
- $(a+b)^n=\sum\binom nka^{n-k}b^k$; $\sum\binom nk=2^n$.
- Double counting: describe one set, count it two ways, and set the results equal.

## Practice

For inclusion–exclusion, draw a Venn diagram and write the number of elements in each region, starting with the region where all the sets meet. This avoids most sign errors.

:::exercise
A class of $40$ has $25$ students who like Maths, $18$ who like Physics and $10$ who like both. How many like neither?

::hint
**What you need:** inclusion–exclusion for two sets.

**Steps:**
1. Students who like at least one: $25+18-10$.
2. Subtract from $40$.

::solution
$25+18-10=33$ like at least one subject, so $40-33=7$ like neither.

**Answer.** $7$.
:::

:::exercise
Among $1,2,\dots,100$, how many numbers are divisible by $3$ or $7$?

::hint
**What you need:** $\lfloor100/3\rfloor$, $\lfloor100/7\rfloor$, $\lfloor100/21\rfloor$.

**Steps:**
1. $33$ multiples of $3$, $14$ multiples of $7$.
2. $4$ multiples of $21$.

::solution
$33+14-4=43$.

**Answer.** $43$.
:::

:::exercise
Find the coefficient of $x^3$ in the expansion of $(1+2x)^6$.

::hint
**What you need:** the term $\binom6k(2x)^k$.

**Steps:**
1. $k=3$.
2. $\binom63\cdot2^3$.

::solution
$20\cdot8=160$.

**Answer.** $160$.
:::

:::exercise
Compute $\displaystyle\sum_{k=0}^{10}\binom{10}k2^k$.

::hint
**What you need:** the binomial theorem with $a=1$, $b=2$.

**Steps:**
1. The sum equals $(1+2)^{10}$.
2. Compute $3^{10}$.

::solution
$3^{10}=59\,049$.

**Answer.** $59\,049$.
:::

:::exercise
$4$ people leave their hats in a cloakroom and get them back at random. In how many ways does nobody get their own hat?

::hint
**What you need:** $D_4$.

**Steps:**
1. $D_4=4!\left(1-1+\frac12-\frac16+\frac1{24}\right)$.
2. Simplify.

::solution
$D_4=24\left(\frac12-\frac16+\frac1{24}\right)=12-4+1=9$.

**Answer.** $9$.
:::

:::exercise
How many surjections are there from a $4$-element set onto a $2$-element set?

::hint
**What you need:** subtract the functions that are not onto.

**Steps:**
1. All functions: $2^4$.
2. Constant functions (not onto): $2$.

::solution
$2^4-2=14$.

**Answer.** $14$.
:::

:::exercise
How many integer solutions does $x_1+x_2+x_3=10$ have with $0\leq x_i\leq4$? Solve it again by inclusion–exclusion without looking at the example.

::hint
**What you need:** stars and bars combined with inclusion–exclusion.

**Steps:**
1. Unbounded: $\binom{12}2$.
2. Subtract $3\binom72$, add back $3$.

::solution
$66-63+3=6$.

**Answer.** $6$.
:::

:::exercise
Prove that $\displaystyle\sum_{k=0}^nk\binom nk=n2^{n-1}$.

::hint
**What you need:** the identity $k\binom nk=n\binom{n-1}{k-1}$, or differentiating the binomial theorem.

**Steps:**
1. Differentiate $(1+x)^n=\sum\binom nkx^k$.
2. Substitute $x=1$.

::solution
Differentiating both sides: $n(1+x)^{n-1}=\sum_kk\binom nkx^{k-1}$. Setting $x=1$ gives $n2^{n-1}=\sum_kk\binom nk$.

By double counting: count the pairs (team, captain) chosen from $n$ people. Choose a team of $k$ and then its captain: $\sum k\binom nk$. Choose the captain first ($n$ ways), then decide for each other person whether to join ($2^{n-1}$ ways): $n2^{n-1}$.

**Answer.** Proved.
:::

:::exercise Applied
How many binary strings of length $8$ start with $1$ or end with $00$?

::hint
**What you need:** inclusion–exclusion for two sets.

**Steps:**
1. Starting with $1$: $2^7$; ending with $00$: $2^6$.
2. Both: $2^5$.

::solution
$128+64-32=160$.

**Answer.** $160$.
:::

:::exercise Challenge
Prove Vandermonde's identity $\sum_{k=0}^r\binom mk\binom n{r-k}=\binom{m+n}r$ by double counting, and deduce that $\sum_{k=0}^n\binom nk^2=\binom{2n}n$.

::hint
**What you need:** choose a group from two classes.

**Steps:**
1. Class A has $m$ students, class B has $n$; choose $r$ students.
2. Set $m=n=r$ and use $\binom n{n-k}=\binom nk$.

::solution
Count the ways to choose $r$ students from $m+n$: $\binom{m+n}r$. Alternatively, split by the number $k$ taken from class A: $\binom mk$ ways, then $r-k$ from class B: $\binom n{r-k}$ ways. Summing over $k$ gives the left side.

With $m=n=r$: $\sum_k\binom nk\binom n{n-k}=\binom{2n}n$, and since $\binom n{n-k}=\binom nk$, $\sum_k\binom nk^2=\binom{2n}n$.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
For finite sets $A$, $B$, $\lvert A\cup B\rvert$ equals
A. $\lvert A\rvert+\lvert B\rvert$.
B. $\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.
C. $\lvert A\rvert\cdot\lvert B\rvert$.
D. $\lvert A\rvert+\lvert B\rvert+\lvert A\cap B\rvert$.
::key B
The overlap is counted twice, so subtract it once.

::mc TH
The coefficient of $x^2$ in the expansion of $(1+x)^5$ is
A. $10$.
B. $5$.
C. $20$.
D. $25$.
::key A
$\binom52=10$.

::mc TH
The number of permutations of $3$ elements with no element in its original position is
A. $0$.
B. $1$.
C. $3$.
D. $2$.
::key D
For $1,2,3$: only $231$ and $312$.

::mc VD
Among $1,2,\dots,60$, how many numbers are divisible by $2$ or $3$?
A. $50$.
B. $30$.
C. $40$.
D. $10$.
::key C
$30+20-10=40$.

::tf NB TH TH VD
For $n\geq1$, decide whether each statement is true or false:
a) $\sum_{k=0}^n\binom nk=2^n$.
b) $\binom n0-\binom n1+\binom n2-\dots+(-1)^n\binom nn=0$.
c) $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ for $1\leq k\leq n-1$.
d) The expansion of $(a+b)^n$ has exactly $n$ terms.
::key T T T F
a), b), c) True. d) False: it has $n+1$ terms, for $k=0,1,\dots,n$.

::sa TH
Given $\lvert A\rvert=10$, $\lvert B\rvert=8$, $\lvert C\rvert=6$, $\lvert A\cap B\rvert=3$, $\lvert A\cap C\rvert=2$, $\lvert B\cap C\rvert=1$, $\lvert A\cap B\cap C\rvert=1$, find $\lvert A\cup B\cup C\rvert$.
::key 19
$10+8+6-3-2-1+1=19$.

::sa VD
In how many ways can $5$ letters be put into $5$ addressed envelopes so that no letter is in the right envelope?
::key 44
$D_5=44$.
:::
