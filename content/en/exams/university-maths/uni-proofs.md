---
title: Reading and writing proofs
description: The four proof methods used throughout first year (direct, contrapositive, contradiction, induction), how to find counterexamples and the usual logical slips.
minutes: 45
---

:::goals
- Separate the hypothesis from the conclusion of a theorem and give a reason for every step.
- Write direct proofs, proofs by contrapositive and proofs by contradiction.
- Prove a statement for every natural number by induction.
- Refute a statement with a counterexample and spot common errors in reasoning.
:::

Look at the expression $n^2+n+41$. For $n=0, 1, 2, \dots, 10$ it gives $41, 43, 47, 53, 61, \dots$, all prime. Keep going to $n=30$ and the answers are still prime. Can we conclude that the expression always gives a prime? The answer is no, and a single number is enough to see why, as we will find near the end of this lesson.

That story shows why university maths cares so much about proof. Dozens of correct examples are not enough to claim something for *every* case. A proof is, because it travels from what we already know to the conclusion through steps that cannot be disputed. The good news is that most first-year proofs use just four patterns, and this lesson introduces all four.

:::note Where this sits in a syllabus
It is not a chapter of its own, but every course uses it: theorems about limits in calculus and statements about vector spaces in linear algebra all rely on these techniques.
:::

## What a proof is made of

Every theorem has the form "If $P$, then $Q$". $P$ is the **hypothesis**, what you are allowed to use; $Q$ is the **conclusion**, where you must arrive. A proof is a chain of statements, each of which is a hypothesis, a definition, a known theorem, or follows from the lines above it.

When you read a proof in a textbook, ask at every line: "What is this line based on?" When you write one, answer that question as you go, with phrases such as "by definition", "since $n$ is odd" or "by the inductive hypothesis". This turns a proof into a piece of writing that someone else can follow, rather than a string of disconnected formulas.

:::definition Direct proof
To prove $P\Rightarrow Q$, assume $P$ is true and reason step by step until you reach $Q$.
:::

:::example A direct proof
Prove that if $n$ is an odd integer, then $n^2-1$ is divisible by $8$.

**Solution.** Since $n$ is odd, $n=2k+1$ for some integer $k$. Then
$$n^2-1=(2k+1)^2-1=4k^2+4k=4k(k+1).$$

The numbers $k$ and $k+1$ are consecutive integers, so one of them is even. Hence $k(k+1)=2m$ for some integer $m$, and
$$n^2-1=4\cdot2m=8m.$$

So $n^2-1$ is divisible by $8$ for every odd integer $n$.
:::

## Proof by contrapositive and proof by contradiction

Sometimes the straight road from $P$ to $Q$ is awkward. The next two methods take a detour, but they are often shorter.

:::definition Contrapositive and contradiction
- **Contrapositive:** instead of $P\Rightarrow Q$, prove the equivalent statement $\overline{Q}\Rightarrow\overline{P}$.
- **Contradiction:** assume $P$ is true and $Q$ is false, then deduce something impossible (contradicting the hypothesis or a known fact). Since the assumption was wrong, $Q$ must be true.
:::

:::example Proof by contrapositive
Let $n$ be an integer. Prove that if $n^2$ is even, then $n$ is even.

**Solution.** Starting from "$n^2$ is even" makes it hard to say anything about $n$, so we prove the contrapositive: "If $n$ is odd, then $n^2$ is odd."

Suppose $n$ is odd, so $n=2k+1$ for some integer $k$. Then
$$n^2=4k^2+4k+1=2(2k^2+2k)+1,$$
so $n^2$ is odd.

The contrapositive is true, so the original statement is true too. Hence if $n^2$ is even, then $n$ is even.
:::

:::example Proof by contradiction
Prove that $\sqrt2$ is irrational.

**Solution.** Suppose, on the contrary, that $\sqrt2$ is rational. Then $\sqrt2=\dfrac{p}{q}$ where $p$ and $q$ are positive integers and the fraction $\dfrac pq$ is in lowest terms.

Squaring both sides gives $p^2=2q^2$. So $p^2$ is even, and by the previous example, $p$ is even. Writing $p=2r$, we get $4r^2=2q^2$, that is $q^2=2r^2$. So $q^2$ is even, and therefore $q$ is even too.

So both $p$ and $q$ are divisible by $2$, which contradicts the assumption that $\dfrac pq$ is in lowest terms.

Hence the assumption is false, and $\sqrt2$ is irrational.
:::

Notice that the proof by contradiction reused the result of the proof by contrapositive. This is exactly how mathematics grows: every result you prove becomes a brick for the next proof.

## Mathematical induction

Many statements have the form "for every natural number $n\ge n_0$". We cannot check infinitely many cases, but we can set up a row of dominoes: show that the first one falls, and that whenever one falls it knocks over the next.

:::theorem The principle of induction
Let $P(n)$ be a statement depending on a natural number $n$. If
1. **Base case:** $P(n_0)$ is true, and
2. **Inductive step:** for every $k\ge n_0$, $P(k)$ true implies $P(k+1)$ true,

then $P(n)$ is true for every $n\ge n_0$.
:::

In the inductive step, the assumption "$P(k)$ is true" is called the **inductive hypothesis**. You may use it, and your job is to get from it to $P(k+1)$. A small tip: before you start manipulating, write $P(k+1)$ out in full so you know where you are heading.

:::example The sum of the first odd numbers
Prove that for every positive integer $n$,
$$1+3+5+\dots+(2n-1)=n^2.$$

**Solution.** Let $P(n)$ be the identity to be proved.

*Base case.* For $n=1$ the left side is $1$ and the right side is $1^2=1$. So $P(1)$ is true.

*Inductive step.* Suppose $P(k)$ is true for some positive integer $k$, that is $1+3+\dots+(2k-1)=k^2$. We must show $1+3+\dots+(2k-1)+(2k+1)=(k+1)^2$. Using the inductive hypothesis,
$$1+3+\dots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2.$$

So $P(k+1)$ is true. By the principle of induction, the identity holds for every positive integer $n$.
:::

:::example A message spreads
On day one, Minh sends a message to $2$ friends. From day two onwards, everyone who received it the day before sends it to $2$ new people who have not had it yet. Prove that after $n$ days the total number of people who have received the message is $2^{n+1}-2$, and work out that number after $10$ days.

**Solution.** The numbers of new recipients on days $1, 2, 3, \dots$ are $2, 4, 8, \dots$, so day $i$ has $2^i$ new recipients. We prove by induction the statement $P(n)$: "$2+2^2+\dots+2^n=2^{n+1}-2$".

*Base case.* For $n=1$: the left side is $2$ and the right side is $2^2-2=2$. So $P(1)$ is true.

*Inductive step.* Suppose $P(k)$ is true. Then
$$2+2^2+\dots+2^k+2^{k+1}=\left(2^{k+1}-2\right)+2^{k+1}=2\cdot2^{k+1}-2=2^{k+2}-2,$$
so $P(k+1)$ is true. By the principle of induction, $P(n)$ holds for every $n\ge1$.

After $10$ days, the number of people who have received the message is $2^{11}-2=2046$.

So after $n$ days $2^{n+1}-2$ people have the message, and after $10$ days it is $2046$ people. The number doubles every day, which is why rumours spread so fast.
:::

## Counterexamples: one case is enough to refute

To prove a "for all" statement you need a general argument. To refute it, **one** failing case is enough; it is called a counterexample. This is the quantifier rule from the previous lesson: the negation of "$\forall n,\ P(n)$" is "$\exists n,\ \overline{P(n)}$".

:::example The expression that "always gives primes"
Is the statement "For every natural number $n$, $n^2+n+41$ is prime" true or false?

**Solution.** Try $n=40$:
$$40^2+40+41=40\cdot(40+1)+41=40\cdot41+41=41\cdot41=41^2=1681.$$

The number $1681$ is divisible by $41$, so it is not prime.

So the statement is false, with counterexample $n=40$. The expression does give primes for $n=0, 1, \dots, 39$, but forty correct cases still cannot replace a proof.
:::

:::warning Common errors in reasoning
- **Proving by a few examples.** Checking $n=1, 2, 3$ is exploration, not a proof for every $n$.
- **Circular reasoning.** Using the very statement you want to prove as a step along the way, which often happens when you start from the conclusion and work backwards.
- **Forgetting the base case of an induction.** The inductive step can be correct while the statement is false for every $n$ (see question 2 of the mini test).
- **Setting up a contradiction wrongly.** A proof of $P\Rightarrow Q$ by contradiction assumes "$P$ true and $Q$ false", not "$P$ false".
:::

## Common exam question types

At university, a great many questions begin "Prove that". The first thing to do with such a question is to choose a method, because the same statement can be very hard one way and three lines another. The table suggests how to choose.

| Kind of statement | How to spot it | Method to try |
|---|---|---|
| "If $P$ then $Q$", $P$ is informative | a concrete hypothesis that is easy to manipulate | direct proof |
| "If $P$ then $Q$", $Q$ is hard to use | a conclusion like "$n$ is even", "$3$ divides $n$" | contrapositive: prove "not $Q$ implies not $P$" |
| "There is no", "irrational", "infinitely many" | the conclusion is a negative statement | contradiction: assume the opposite and find a contradiction |
| "For every integer $n\geq n_0$" | a formula, inequality or divisibility in $n$ | induction; note that the base case is $n_0$, not necessarily $1$ |
| Depends on remainders | divisibility by $2$, $3$, $6$, squares | split into cases by remainder |
| "True or false?" | the statement seems true for the first few numbers | test more; one counterexample shows it is false |

:::example Induction with a base case other than $1$ (exam style)
Prove that $2^n>n^2$ for every integer $n\geq5$.

**Solution.** *Base case.* For $n=5$: $2^5=32>25=5^2$, true. (The statement fails for $n=2,3,4$, for example $2^4=16=4^2$, so we cannot start at $1$.)

*Inductive step.* Suppose $2^k>k^2$ for some $k\geq5$. Then
$$2^{k+1}=2\cdot2^k>2k^2.$$
We need $2k^2\geq(k+1)^2$, that is $k^2\geq2k+1$, that is $(k-1)^2\geq2$, which holds since $k\geq5$. Hence $2^{k+1}>(k+1)^2$.

By induction, $2^n>n^2$ for all $n\geq5$. The key point is noticing that the inductive step needs the extra inequality $2k^2\geq(k+1)^2$, and checking that it holds for $k\geq5$.
:::

:::example Contradiction: there are infinitely many primes (exam style)
Prove that there are infinitely many primes.

**Solution.** Suppose, on the contrary, that there are only finitely many primes $p_1,p_2,\dots,p_k$. Consider
$$N=p_1p_2\cdots p_k+1.$$
Since $N>1$, it has at least one prime divisor $p$, and $p$ must be one of the $p_i$. But dividing $N$ by any $p_i$ leaves remainder $1$, so $p$ cannot divide $N$. Contradiction.

Hence there are infinitely many primes. This argument of Euclid's is more than two thousand years old. Watch out for a common misreading: $N$ need not itself be prime (for instance $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$); it only has a prime divisor outside the list.
:::

## Key terms

:::terms
- hypothesis / conclusion | giả thiết / kết luận
- direct proof | chứng minh trực tiếp
- proof by contrapositive | chứng minh bằng phản đảo
- proof by contradiction | chứng minh bằng phản chứng
- contradiction | mâu thuẫn
- mathematical induction | quy nạp toán học
- base case / inductive step | bước cơ sở / bước quy nạp
- inductive hypothesis | giả thiết quy nạp
- counterexample | phản ví dụ
- irrational number | số vô tỉ
:::

## Summary

- Direct: go from $P$ to $Q$ step by step, with a reason for each step.
- Contrapositive: prove $\overline{Q}\Rightarrow\overline{P}$ instead of $P\Rightarrow Q$.
- Contradiction: assume $P$ true and $Q$ false, and reach something impossible.
- Induction: a base case and an inductive step, and both are compulsory.
- One counterexample is enough to refute a "for all" statement.

## Practice

Write each solution in full as if you were handing it in: name your objects and justify every step, then open the solution to compare.

:::exercise
Prove that for every integer $n$, the number $n^3-n$ is divisible by $6$.

::hint
**What you need:** among two consecutive integers one is even; among three consecutive integers one is divisible by $3$.

**Steps:**
1. Factorise $n^3-n=(n-1)n(n+1)$.
2. Show that the product is divisible by $2$ and by $3$.

::solution
We have
$$n^3-n=n(n^2-1)=(n-1)n(n+1),$$
a product of three consecutive integers.

Of the two consecutive numbers $n-1$ and $n$, one is even, so the product is divisible by $2$.

The three consecutive integers $n-1$, $n$, $n+1$ leave the three different remainders $0$, $1$, $2$ on division by $3$, in some order, so one of them is divisible by $3$. Hence the product is divisible by $3$.

Since $2$ and $3$ are coprime, the product is divisible by $2\cdot3=6$.

So $n^3-n$ is divisible by $6$ for every integer $n$.

**Answer.** Proved.
:::

:::exercise
Let $n$ be an integer. Prove that if $n^2$ is divisible by $3$, then $n$ is divisible by $3$.

::hint
**What you need:** proof by contrapositive; an integer not divisible by $3$ has the form $3k+1$ or $3k+2$.

**Steps:**
1. State the contrapositive.
2. Consider the two possible remainders.

::solution
We prove the contrapositive: "If $n$ is not divisible by $3$, then $n^2$ is not divisible by $3$."

If $n=3k+1$, then $n^2=9k^2+6k+1=3(3k^2+2k)+1$, which leaves remainder $1$ on division by $3$.

If $n=3k+2$, then $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$, which also leaves remainder $1$.

In both cases $n^2$ is not divisible by $3$. The contrapositive is true, so the original statement is true.

So if $n^2$ is divisible by $3$, then $n$ is divisible by $3$.

**Answer.** Proved.
:::

:::exercise
Prove that $\sqrt3$ is irrational.

::hint
**What you need:** proof by contradiction, together with the result of the previous exercise.

**Steps:**
1. Assume $\sqrt3=\dfrac pq$ in lowest terms.
2. Deduce that $p$ and $q$ are both divisible by $3$.

::solution
Suppose, on the contrary, that $\sqrt3=\dfrac pq$ with $p$, $q$ positive integers and $\dfrac pq$ in lowest terms.

Squaring both sides gives $p^2=3q^2$, so $p^2$ is divisible by $3$. By the previous exercise, $p$ is divisible by $3$.

Writing $p=3r$, we get $9r^2=3q^2$, that is $q^2=3r^2$. So $q^2$ is divisible by $3$, and hence $q$ is divisible by $3$.

So $p$ and $q$ are both divisible by $3$, which contradicts the assumption that $\dfrac pq$ is in lowest terms.

Hence $\sqrt3$ is irrational.

**Answer.** Proved.
:::

:::exercise
Prove that for every positive integer $n$,
$$1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}{6}.$$

::hint
**What you need:** the principle of induction.

**Steps:**
1. Check the case $n=1$.
2. Add $(k+1)^2$ to both sides of the inductive hypothesis and take out the common factor $(k+1)$.

::solution
Let $P(n)$ be the identity to be proved.

*Base case.* For $n=1$: the left side is $1$ and the right side is $\dfrac{1\cdot2\cdot3}{6}=1$. So $P(1)$ is true.

*Inductive step.* Suppose $P(k)$ is true. Adding $(k+1)^2$ to both sides gives
$$\begin{aligned}
1^2+\dots+k^2+(k+1)^2&=\frac{k(k+1)(2k+1)}{6}+(k+1)^2\\
&=\frac{(k+1)\big[k(2k+1)+6(k+1)\big]}{6}\\
&=\frac{(k+1)(2k^2+7k+6)}{6}=\frac{(k+1)(k+2)(2k+3)}{6}.
\end{aligned}$$

This is exactly the right-hand side of $P(k+1)$, since $(k+1)+1=k+2$ and $2(k+1)+1=2k+3$. So $P(k+1)$ is true.

By the principle of induction, the identity holds for every positive integer $n$.

**Answer.** Proved.
:::

:::exercise
Prove that for every positive integer $n$, the number $4^n+15n-1$ is divisible by $9$.

::hint
**What you need:** induction; write the expression for $k+1$ in terms of the expression for $k$.

**Steps:**
1. Let $A_k=4^k+15k-1$.
2. Show that $A_{k+1}=4A_k-9(5k-2)$.

::solution
Let $A_n=4^n+15n-1$.

*Base case.* For $n=1$: $A_1=4+15-1=18=9\cdot2$, which is divisible by $9$.

*Inductive step.* Suppose $A_k$ is divisible by $9$. Then
$$\begin{aligned}
A_{k+1}&=4\cdot4^k+15k+14\\
&=4\left(4^k+15k-1\right)-60k+4+15k+14\\
&=4A_k-45k+18=4A_k-9(5k-2).
\end{aligned}$$

Since $A_k$ is divisible by $9$ and so is $9(5k-2)$, the number $A_{k+1}$ is divisible by $9$.

By the principle of induction, $4^n+15n-1$ is divisible by $9$ for every positive integer $n$.

**Answer.** Proved.
:::

:::exercise
Find a counterexample to each statement:

a) For all real numbers $a$, $b$, if $a^2=b^2$ then $a=b$.

b) For every positive integer $n$, $2^n>n^2$.

::hint
**What you need:** one failing case is enough to refute a "for all" statement.

**Steps:**
1. Try two opposite numbers for part a).
2. Work out $2^n$ and $n^2$ for a few small values of $n$ for part b).

::solution
a) Take $a=1$, $b=-1$. Then $a^2=b^2=1$ but $a\neq b$. So the statement is false.

b) Take $n=2$. Then $2^2=4$ and $2^2=4$, so $2^n>n^2$ fails. So the statement is false. (The values $n=3$ and $n=4$ are counterexamples too.)

So both statements are false, with counterexamples $a=1$, $b=-1$ and $n=2$.

**Answer.** a) $a=1$, $b=-1$; b) $n=2$.
:::

:::exercise
Prove that for every integer $n$, $n^2$ leaves remainder $0$ or $1$ when divided by $3$. Deduce that $n^2+1$ is never divisible by $3$.

::hint
**What you need:** split into cases by the remainder of $n$ on division by $3$.

**Steps:**
1. Consider $n=3k$, $n=3k+1$, $n=3k+2$.
2. Compute $n^2$ in each case, then add $1$.

::solution
If $n=3k$ then $n^2=9k^2$ is divisible by $3$. If $n=3k+1$ then $n^2=3(3k^2+2k)+1$, remainder $1$. If $n=3k+2$ then $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$, remainder $1$.

Hence $n^2+1$ leaves remainder $1$ or $2$, never $0$. Note that $n^2+2$, on the other hand, can be divisible by $3$, for example $1^2+2=3$, so read the question carefully before concluding.

**Answer.** $n^2$ leaves remainder $0$ or $1$; so $n^2+1$ is not divisible by $3$.
:::

:::exercise
Prove that every amount of at least $8$ thousand dong (a whole number of thousands) can be paid using only $3$-thousand and $5$-thousand notes.

::hint
**What you need:** induction with several base cases: if $k$ thousand can be paid, one more $3$-thousand note pays $k+3$ thousand.

**Steps:**
1. Check $8$, $9$, $10$ directly.
2. For $n\geq11$, use $n-3$ (already payable) and add one $3$-thousand note.

::solution
Base cases: $8=3+5$, $9=3+3+3$, $10=5+5$. Inductive step: suppose every amount from $8$ to $n-1$ ($n\geq11$) can be paid. Since $8\leq n-3\leq n-1$, the amount $n-3$ can be paid; adding one $3$-thousand note pays $n$. Three base cases are needed because each inductive step "jumps" by $3$. Note that $7$ thousand cannot be paid, so the threshold $8$ is the best possible.

**Answer.** Proved.
:::

:::exercise Applied
Prove Bernoulli's inequality: for every real number $r>-1$ and every positive integer $n$,
$$(1+r)^n\ge1+nr.$$
Application: money is deposited at an interest rate $r$ per period, with compound interest. Explain why, after $n$ periods, the amount is never less than with simple interest.

::hint
**What you need:** induction on $n$; since $r>-1$, we have $1+r>0$.

**Steps:**
1. Multiply both sides of the inductive hypothesis by $1+r>0$.
2. Drop the term $kr^2\ge0$.

::solution
*Base case.* For $n=1$: $(1+r)^1=1+r$, so the inequality holds (with equality).

*Inductive step.* Suppose $(1+r)^k\ge1+kr$. Since $1+r>0$, multiplying both sides by $1+r$ keeps the direction, so
$$(1+r)^{k+1}\ge(1+kr)(1+r)=1+(k+1)r+kr^2\ge1+(k+1)r,$$
because $kr^2\ge0$. So the inequality holds for $k+1$.

By the principle of induction, $(1+r)^n\ge1+nr$ for every positive integer $n$.

Application: with an initial amount $A$, compound interest gives $A(1+r)^n$ after $n$ periods, while simple interest gives $A(1+nr)$. By Bernoulli's inequality, $A(1+r)^n\ge A(1+nr)$.

So compound interest never gives less than simple interest, because the interest from earlier periods earns interest too.

**Answer.** Proved; $A(1+r)^n\ge A(1+nr)$.
:::

:::exercise Challenge
A $2^n\times2^n$ chessboard ($n\ge1$) has one square removed, anywhere. Prove that the rest of the board can always be tiled with L-shaped pieces, each made of $3$ squares.

::hint
**What you need:** induction on $n$; split the board into four equal parts.

**Steps:**
1. For $n=1$, what is left is a single L-shaped piece.
2. Split a $2^{k+1}\times2^{k+1}$ board into four $2^k\times2^k$ boards; place one L-piece at the centre so that the three boards without the removed square also miss exactly one square.

::solution
Let $P(n)$ be: "Every $2^n\times2^n$ board with one square removed can be tiled with L-pieces."

*Base case.* For $n=1$, a $2\times2$ board with one square removed leaves exactly $3$ squares forming an L. So $P(1)$ is true.

*Inductive step.* Suppose $P(k)$ is true. Take a $2^{k+1}\times2^{k+1}$ board with one square removed. Split it into four $2^k\times2^k$ sub-boards along the two middle lines. The removed square lies in exactly one sub-board.

Place one L-piece at the centre of the board so that it covers exactly one corner square (next to the centre) of each of the other three sub-boards. Now all four sub-boards are $2^k\times2^k$ boards missing exactly one square, so by the inductive hypothesis each of them can be tiled with L-pieces. Together with the centre piece, this tiles the large board. So $P(k+1)$ is true.

By the principle of induction, $P(n)$ holds for every $n\ge1$.

Checking the count: $4^n-1$ is always divisible by $3$ (since $4\equiv1\pmod3$), which fits each piece having $3$ squares.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
To prove $P\Rightarrow Q$ by contradiction, we start by assuming
A. $P$ is false.
B. $Q$ is true.
C. $P$ is true and $Q$ is false.
D. $P$ is false and $Q$ is true.
::key C
A proof by contradiction assumes the opposite of "$P\Rightarrow Q$", namely $P$ true and $Q$ false, and then reaches a contradiction.

::mc TH
Consider the statement $P(n)$: "$n^2+n$ is odd". A student proves that if $P(k)$ is true then $P(k+1)$ is true, and concludes that $P(n)$ holds for every $n\ge1$. The argument is wrong because
A. the base case is missing, and in fact $P(1)$ is false.
B. the inductive step is wrong.
C. induction cannot be used for odd numbers.
D. it should start from $n=0$.
::key A
The inductive step is fine: $(k+1)^2+(k+1)=(k^2+k)+2(k+1)$ has the same parity as $k^2+k$. But $1^2+1=2$ is even, so $P(1)$ is false; in fact $n^2+n=n(n+1)$ is always even.

::mc TH
Which number is a counterexample to the statement "$\forall x\in\mathbb{R},\ x^2\ge x$"?
A. $x=2$.
B. $x=0$.
C. $x=1$.
D. $x=\dfrac12$.
::key D
For $x=\dfrac12$, $x^2=\dfrac14<\dfrac12$. The other three values all satisfy $x^2\ge x$.

::mc VD
The smallest natural number $n_0$ such that $2^n>n^2$ for every $n\ge n_0$ is
A. $4$.
B. $5$.
C. $3$.
D. $6$.
::key B
$2^4=16=4^2$, so $n=4$ fails; $2^5=32>25$, and induction shows the inequality holds for every $n\ge5$.

::tf TH TH TH VD
Consider the statement "For an integer $n$, if $n^2$ is even then $n$ is even." Decide whether each statement is true or false.
a) Its contrapositive is "If $n$ is odd then $n^2$ is odd".
b) The converse "If $n$ is even then $n^2$ is even" is also true.
c) Checking $n=2, 4, 6$ completes the proof.
d) The statement stays true if "even" is replaced by "divisible by $4$".
::key T T F F
a) True: the negation of "$n$ is even" is "$n$ is odd". b) True: $(2k)^2=4k^2$ is even. c) False: a few examples are not a proof. d) False: $n=2$ gives $n^2=4$, divisible by $4$, but $n$ is not.

::sa TH
Using the formula $1+2+\dots+n=\dfrac{n(n+1)}{2}$ (which can be proved by induction), work out $1+2+\dots+50$.
::key 1275
$\dfrac{50\cdot51}{2}=1275$.

::sa VD
At the start-of-year meeting, a study group has $7$ students. Each student shakes hands with every other student exactly once. How many handshakes are there in total?
::key 21
With $n$ people there are $\dfrac{n(n-1)}{2}$ handshakes (by induction: the $(n+1)$-th person arrives and shakes $n$ more hands). For $n=7$: $\dfrac{7\cdot6}{2}=21$.
:::
