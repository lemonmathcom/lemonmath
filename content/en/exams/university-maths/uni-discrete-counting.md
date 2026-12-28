---
title: Counting principles and the pigeonhole principle
description: The sum and product rules, permutations, arrangements, combinations with and without repetition, circular permutations, bijections and the pigeonhole principle.
minutes: 55
---

:::goals
- Use the sum rule, the product rule and counting the complement with confidence.
- Tell apart and compute permutations, arrangements and combinations, including with repetition and around a circle.
- Count a hard set by building a bijection with an easy one.
- State and apply the pigeonhole principle, including its general form.
:::

Discrete mathematics is the mathematics of countable things: passwords, computer networks, exam timetables, routes between cities. The first question of the subject is very plain: **how many?** How many eight-character passwords, how many ways to schedule, how many shortest routes. Knowing how to count lets you estimate how long an algorithm will run, how hard a password is to guess, and whether a problem is worth checking case by case.

You met permutations and combinations at school. This lesson goes further in two directions: counting when elements may repeat, and ways of thinking such as counting the complement, building a bijection and the pigeonhole principle. These are tools you will use throughout Discrete Mathematics and in programming too.

:::note This lesson in the syllabus
Matches the counting chapter of Discrete Mathematics at Hanoi University of Science and Technology; in the ACM CS2023 curriculum it belongs to the required discrete mathematics for Computer Science.
:::

## The sum and product rules

:::theorem Two basic counting rules
- **Sum rule:** if a task can be done in a first way ($m$ possibilities) **or** a second way ($n$ possibilities), with no overlap, then there are $m+n$ possibilities.
- **Product rule:** if a task consists of two successive steps, with $m$ possibilities for the first and, for each of these, $n$ possibilities for the second, then there are $mn$ possibilities.
:::

When direct counting is messy, we often **count the complement**: count everything, then subtract the cases that fail the requirement. The words "at least one" in a question are the strongest signal to think of this.

:::example Passwords with at least one digit
A password has $8$ characters, each one of $26$ lowercase letters or $10$ digits. How many passwords contain at least one digit?

**Solution.** All passwords: $36^8$. Passwords with no digit: $26^8$. So the number required is
$$36^8-26^8=2\,612\,282\,842\,880.$$
Counting directly by "exactly $1$, exactly $2$, …, exactly $8$ digits" would need eight terms; the complement needs one subtraction.
:::

## Permutations, arrangements and combinations

:::definition Four ways to choose $k$ elements from $n$
| | Ordered | Unordered |
|---|---|---|
| **Without repetition** | arrangement $P(n,k)=\dfrac{n!}{(n-k)!}$ | combination $\dbinom nk=\dfrac{n!}{k!(n-k)!}$ |
| **With repetition** | sequence $n^k$ | multiset $\dbinom{n+k-1}{k}$ |
:::

Two questions decide which box you use: **does order matter** (does swapping two elements give a different outcome) and **is repetition allowed**.

:::theorem Permutations with repetition and circular permutations
- The number of ways to arrange $n$ objects, of which $n_1$ of type $1$ are identical, …, $n_k$ of type $k$ are identical ($n_1+\dots+n_k=n$), is $\dfrac{n!}{n_1!\,n_2!\cdots n_k!}$.
- The number of ways to seat $n$ people around a round table (two seatings count as the same if one is a rotation of the other) is $(n-1)!$.
:::

:::example Permutations and combinations with repetition
a) How many ways can the letters of MISSISSIPPI be arranged? b) How many ways can $10$ marbles be chosen from $4$ colours (plenty of each colour, marbles of one colour identical)?

**Solution.** a) The word has $11$ letters: M once, I four times, S four times, P twice. The number of arrangements is
$$\frac{11!}{1!\,4!\,4!\,2!}=34\,650.$$
b) This is a combination with repetition of $10$ from $4$: $\dbinom{4+10-1}{10}=\dbinom{13}3=286$.
:::

The formula for combinations with repetition has a lovely picture, called **stars and bars**: each choice corresponds to a row of $10$ stars (the marbles) and $3$ bars (separating the $4$ colours). For example $\star\star|\star\star\star\star||\star\star\star\star$ means $2$ red, $4$ blue, $0$ yellow, $4$ white. Counting such rows means choosing positions for the $3$ bars among $13$ places.

## Counting by bijection

:::theorem The bijection principle
If there is a bijection between finite sets $A$ and $B$, then $\lvert A\rvert=\lvert B\rvert$.
:::

When a set is hard to count, look for a way to "encode" each element as an object that is easier to count. Stars and bars above is exactly such a bijection.

:::example Paths on a grid
A robot moves on a grid from $(0, 0)$ to $(5, 3)$, each step one unit right or up. How many paths are there?

**Solution.** Every path has exactly $8$ steps, $5$ to the right (R) and $3$ up (U). Each path corresponds to exactly one word of $8$ letters with $5$ R's and $3$ U's, and vice versa. The number of words is $\dbinom83=56$.
:::

## The pigeonhole principle

:::theorem The pigeonhole principle
If $n$ objects are placed in $k$ boxes, then some box contains at least $\left\lceil\dfrac nk\right\rceil$ objects. In particular, when $n>k$, some box contains at least two objects.
:::

This principle is so obvious that it is easy to underrate, yet it proves surprising things. The hard part is always choosing what the **boxes** are.

:::example Two numbers adding to $11$
Show that any $6$ numbers chosen from $1,2,\dots,10$ include two whose sum is $11$.

**Solution.** Split the $10$ numbers into $5$ boxes: $\{1, 10\}$, $\{2, 9\}$, $\{3, 8\}$, $\{4, 7\}$, $\{5, 6\}$. With $6$ numbers in $5$ boxes, by the pigeonhole principle some box contains two chosen numbers, and these add to $11$.
:::

## Common exam question types

A counting question in a Discrete Mathematics paper usually has two or three parts, each needing one technique. Before calculating, write one sentence answering two questions: is it ordered, and is repetition allowed?

| Type | How to recognise it | Method |
|---|---|---|
| "At least one" conditions | "at least", "contains" | count the complement |
| Numbers with distinct digits, even, divisible | a condition on the first or last digit | handle the restricted digit first; split into cases |
| Arrangements with identical objects | repeated letters, objects of one kind | $\frac{n!}{n_1!\cdots n_k!}$ |
| Distributing identical objects, integer solutions | $x_1+\dots+x_n=k$ | stars and bars: $\binom{n+k-1}{n-1}$ |
| Proving existence | "always", "show there are two…" | pigeonhole: choose clever boxes |

:::example Even numbers with distinct digits (exam)
How many even $5$-digit numbers have all digits different?

**Solution.** Write the number as $\overline{abcde}$ with $a\neq0$ and $e$ even. Split by $e$:
- $e=0$: $a$ has $9$ choices, $b,c,d$ have $8\cdot7\cdot6$: $9\cdot336=3024$ numbers.
- $e\in\{2, 4, 6, 8\}$: $e$ has $4$ choices, $a$ has $8$ (not $0$, not $e$), $b,c,d$ have $8\cdot7\cdot6$: $4\cdot8\cdot336=10\,752$ numbers.

In total $3024+10\,752=13\,776$ numbers. The case $e=0$ must be separate because then $a$ has more choices.
:::

:::example Positive integer solutions (exam)
How many positive integer solutions does $x_1+x_2+x_3+x_4=12$ have?

**Solution.** Let $y_i=x_i-1\geq0$: $y_1+y_2+y_3+y_4=8$. The number of non-negative integer solutions is $\dbinom{8+3}{3}=\dbinom{11}3=165$.

Another view: line up $12$ stars and choose $3$ of the $11$ gaps between them for the bars, again $\binom{11}3$.
:::

## Key terms

:::terms
- sum rule, product rule | quy tắc cộng, quy tắc nhân
- permutation | hoán vị
- $k$-permutation, arrangement | chỉnh hợp
- combination | tổ hợp
- combination with repetition, multiset | tổ hợp lặp
- circular permutation | hoán vị vòng
- stars and bars | phương pháp chia kẹo
- bijection | song ánh
- pigeonhole principle | nguyên lí Dirichlet
:::

## Summary

- The sum rule is for "or" (no overlap), the product rule for "then".
- "At least one": count the complement.
- Ordered or not, repetition or not, decides between $P(n,k)$, $\binom nk$, $n^k$ and $\binom{n+k-1}k$.
- Permutations with repetition $\frac{n!}{n_1!\cdots n_k!}$; circular permutations $(n-1)!$.
- Pigeonhole: $n$ objects in $k$ boxes means some box has at least $\left\lceil\frac nk\right\rceil$.

## Practice

For each exercise, try checking your answer on a small case you can list by hand. If a formula is wrong for a small case, it is certainly wrong for a large one.

:::exercise
A number plate has $2$ letters (from $26$) followed by $4$ digits. How many plates are there?

::hint
**What you need:** the product rule, sequences with repetition.

**Steps:**
1. Two letters: $26^2$.
2. Four digits: $10^4$.

::solution
$26^2\cdot10^4=6\,760\,000$.

**Answer.** $6\,760\,000$.
:::

:::exercise
How many binary strings of length $10$ contain exactly $3$ ones?

::hint
**What you need:** choose the positions of the ones.

**Steps:**
1. Choose $3$ of the $10$ positions.
2. The remaining positions are $0$.

::solution
$\binom{10}3=120$.

**Answer.** $120$.
:::

:::exercise
How many ways can the letters of BANANA be arranged?

::hint
**What you need:** permutations with repetition.

**Steps:**
1. A three times, N twice, B once.
2. $\frac{6!}{3!\,2!\,1!}$.

::solution
$\frac{720}{6\cdot2}=60$.

**Answer.** $60$.
:::

:::exercise
How many ways can $8$ people sit around a round table so that An and Binh sit next to each other?

::hint
**What you need:** treat An and Binh as one block.

**Steps:**
1. $7$ "people" around a round table: $6!$ ways.
2. Inside the block, An and Binh can swap: multiply by $2$.

::solution
$6!\cdot2=1440$.

**Answer.** $1440$.
:::

:::exercise
From $6$ men and $4$ women, how many groups of $5$ include at least $2$ women?

::hint
**What you need:** count the complement.

**Steps:**
1. All groups: $\binom{10}5$.
2. Subtract groups with no women and with exactly $1$ woman.

::solution
$\binom{10}5-\binom65-4\binom64=252-6-60=186$.

**Answer.** $186$.
:::

:::exercise
A bakery sells $5$ kinds of doughnut. How many ways can you buy $12$ doughnuts (doughnuts of one kind are identical)?

::hint
**What you need:** combinations with repetition of $12$ from $5$.

**Steps:**
1. $12$ stars, $4$ bars.
2. $\binom{16}4$.

::solution
$\binom{16}4=1820$.

**Answer.** $1820$.
:::

:::exercise
Show that any $51$ numbers chosen from $1,2,\dots,100$ include two consecutive numbers.

::hint
**What you need:** the pigeonhole principle.

**Steps:**
1. Boxes: $\{1, 2\},\{3, 4\},\dots,\{99, 100\}$.
2. There are $50$ boxes.

::solution
$51$ numbers in $50$ boxes means some box contains two chosen numbers; two numbers in the same box are consecutive.

**Answer.** Proved.
:::

:::exercise
A robot moves on a grid from $(0, 0)$ to $(5, 3)$, each step right or up. How many paths pass through $(2, 1)$?

::hint
**What you need:** the product rule for two legs.

**Steps:**
1. From $(0, 0)$ to $(2, 1)$: $\binom31$.
2. From $(2, 1)$ to $(5, 3)$: $\binom52$.

::solution
$\binom31\cdot\binom52=3\cdot10=30$, more than half of the $56$ paths.

**Answer.** $30$.
:::

:::exercise Applied
a) How many ways can $10$ identical sweets be shared among $4$ children so that each child gets at least one? b) If instead $10$ different presents are each given to any one of the children, how many ways are there?

::hint
**What you need:** identical items use stars and bars; different items use the product rule.

**Steps:**
1. a) Give each child $1$ sweet first; $6$ sweets remain to share freely.
2. b) Each present has $4$ choices.

::solution
a) $\binom{6+3}3=\binom93=84$. b) $4^{10}=1\,048\,576$.

The two questions differ only in "identical" and "different", yet the answers differ by a factor of more than ten thousand.

**Answer.** a) $84$; b) $1\,048\,576$.
:::

:::exercise Challenge
Show that among any $6$ people there are always $3$ who all know each other or $3$ who are all strangers to each other.

::hint
**What you need:** pigeonhole applied to one fixed person.

**Steps:**
1. Fix a person A; the other $5$ fall into two boxes, "knows A" and "does not know A".
2. One box has at least $3$ people; look at the relationships among those $3$.

::solution
By pigeonhole, one of the two boxes has at least $\lceil5/2\rceil=3$ people. Suppose B, C, D all know A (the other case is the same with "know" and "do not know" swapped). If any two of B, C, D know each other, say B and C, then A, B, C all know each other. If not, B, C, D are all strangers to each other.

This result says the Ramsey number $R(3,3)\leq6$; with $5$ people the claim can fail, so $R(3,3)=6$.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
The number of ways to arrange $5$ different books in a row is
A. $25$.
B. $120$.
C. $60$.
D. $5$.
::key B
$5!=120$.

::mc TH
The number of subsets of a set with $6$ elements is
A. $64$.
B. $36$.
C. $720$.
D. $12$.
::key A
Each element has two choices: in or out of the subset.

::mc TH
How many non-negative integer solutions does $x+y+z=5$ have?
A. $15$.
B. $10$.
C. $35$.
D. $21$.
::key D
$\binom{5+2}2=21$.

::mc VD
What is the smallest number of students that guarantees $3$ born in the same month?
A. $24$.
B. $36$.
C. $25$.
D. $13$.
::key C
$2\cdot12+1=25$.

::tf NB TH TH VD
Decide whether each statement is true or false:
a) $\binom73=35$.
b) $\binom73=\binom74$.
c) The number of $3$-element subsets of a $7$-element set is $P(7,3)=210$.
d) The number of ways to choose a class president and a secretary (different people) from $7$ students is $42$.
::key T T F T
a) True. b) True. c) False: subsets are unordered, so the answer is $\binom73=35$. d) True: $7\cdot6=42$.

::sa TH
How many binary strings of length $8$ are there?
::key 256
$2^8=256$.

::sa VD
A robot moves on a grid from $(0, 0)$ to $(4, 4)$, each step one unit right or up. How many paths are there?
::key 70
$\binom84=70$.
:::
