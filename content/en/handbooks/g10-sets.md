---
title: Statements and sets
slug: statements-and-sets-grade-10
grade: 10
chapter: statements-sets
description: The key facts on statements and sets, 8 problem types with fully worked examples and 12 practice questions with hints and full solutions.
minutes: 150
---

:::goals
- Recognise statements and statements with a variable; decide whether they are true and write their negations, including statements with $\forall$ and $\exists$.
- State an implication, its converse and an equivalence, and use "necessary condition", "sufficient condition" and "necessary and sufficient condition" correctly.
- Describe a set in two ways, recognise subsets and equal sets, and write subsets of $\mathbb{R}$ as intervals.
- Find the intersection, union, difference and complement of finite sets and of intervals.
- Solve problems that ask for the values of a parameter $m$ so that two intervals are related in a given way.
- Solve real-life counting problems by splitting a Venn diagram into separate regions and recording them in a table.
:::

When a teacher says "If everyone hands in their homework on time, we'll skip the revision lesson on Friday", the class starts arguing straight away: what if one person is late, has the teacher broken the promise? We say "if ... then ...", "everyone" and "at least one person" every day, but in maths these phrases have to be understood exactly, because every theorem is written with them. Sets are the language for gathering objects together and comparing them: the solution set of an inequality, the domain of a function and the sample space in probability are all sets. This chapter is short, but it is the alphabet for the rest of upper secondary maths.

Read the key facts first; each one comes with a short reason why it holds. Then work through the problem types one by one: read the method, try each example on scrap paper, and only then compare with the solution. Finally, tackle the practice questions. Try each one on your own, open the hint if you get stuck, and open the solution only when you have an answer of your own to compare.

## Key facts

### 1. Statements and statements with a variable

:::definition Statement
A **statement** is a sentence that is either true or false. A statement cannot be both true and false.

Questions, exclamations and commands are not statements.

A **statement with a variable** contains one or more variables. We cannot say whether it is true yet, but it becomes a statement once each variable is given a particular value. We write $P(x)$, $Q(n)$, ...
:::

For example, with $P(x)$: "$3x-1=8$", $P(3)$ is a true statement and $P(0)$ is a false one.

### 2. Negation

:::definition Negation
The negation of $P$, written $\overline{P}$, is the statement that is true when $P$ is false and false when $P$ is true.
:::

Usually we add or remove the word "not". For comparisons, remember the table below; the reason is that "not greater than" still includes "equal to".

| Statement | Negation |
|---|---|
| $a>b$ | $a\le b$ |
| $a\ge b$ | $a<b$ |
| $a<b$ | $a\ge b$ |
| $a=b$ | $a\neq b$ |
| "$P$ and $Q$" | "$\overline{P}$ or $\overline{Q}$" |
| "$P$ or $Q$" | "$\overline{P}$ and $\overline{Q}$" |

The last two rows explain why the negation of "$-1<x\le 4$" is "$x\le -1$ or $x>4$": an "and" sentence is false as soon as one of its parts is false.

### 3. Implication and converse

:::definition Implication, converse
The statement "If $P$ then $Q$" is called an implication and is written $P\Rightarrow Q$. The statement $P\Rightarrow Q$ is **false only when $P$ is true and $Q$ is false**.

The statement $Q\Rightarrow P$ is called the **converse** of $P\Rightarrow Q$.
:::

| $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|
| true | true | true |
| true | false | false |
| false | true | true |
| false | false | true |

Why is $P\Rightarrow Q$ always true when $P$ is false? Think of it as a promise: "If it's sunny, I'll go and play football" is broken only if it is sunny and I don't go. If it rains, the promise says nothing, so it cannot be broken.

Theorems in maths usually have the form $P\Rightarrow Q$, where $P$ is the **hypothesis** and $Q$ is the **conclusion**. A true statement can have a false converse, so each direction must be checked separately.

### 4. Necessary and sufficient conditions; equivalence

When $P\Rightarrow Q$ is a true statement, we say:

| Phrase | Meaning |
|---|---|
| $P$ is a **sufficient condition** for $Q$ | having $P$ guarantees $Q$ |
| $Q$ is a **necessary condition** for $P$ | without $Q$ you cannot have $P$ |

:::definition Equivalence
If both $P\Rightarrow Q$ and $Q\Rightarrow P$ are true, we say $P$ and $Q$ are equivalent and write $P\Leftrightarrow Q$, read "$P$ is equivalent to $Q$" or "$P$ if and only if $Q$". Then $P$ is a **necessary and sufficient condition** for $Q$.

The statement $P\Leftrightarrow Q$ is true when $P$ and $Q$ are both true or both false.
:::

### 5. The symbols $\forall$, $\exists$ and negation

- $\forall x\in X,\ P(x)$ reads "for all $x$ in $X$, $P(x)$ is true". It is true when $P(x)$ holds for **every** $x\in X$; a **single** $x$ that makes $P(x)$ false (a **counter-example**) makes it false.
- $\exists x\in X,\ P(x)$ reads "there exists $x$ in $X$ such that $P(x)$ is true". It is true when **at least one** $x\in X$ makes $P(x)$ true.

:::theorem Negating statements with $\forall$, $\exists$
$$\overline{\forall x\in X,\ P(x)}\ \text{ is }\ \exists x\in X,\ \overline{P(x)}.$$
$$\overline{\exists x\in X,\ P(x)}\ \text{ is }\ \forall x\in X,\ \overline{P(x)}.$$
:::

In short: swap $\forall$ and $\exists$, keep the set $X$, and negate the property. "Everyone has brought a raincoat" is false when **one person** has not brought one, not when "nobody has".

### 6. Sets, elements, the empty set

:::definition Set
A set is made up of distinct elements. We write $a\in A$ if $a$ is an element of $A$, and $a\notin A$ if it is not. There are two ways to describe a set:
- **list** its elements: $A=\{1, 3, 5\}$;
- give a **defining property** of its elements: $A=\{x\in\mathbb{N}\mid x \text{ odd},\ x<6\}$.

The number of elements of a finite set $A$ is written $n(A)$. The **empty set**, written $\varnothing$, has no elements.
:::

### 7. Subsets and equal sets

:::definition Subsets and equal sets
If every element of $A$ is an element of $B$, then $A$ is a **subset** of $B$, written $A\subset B$ (read "$A$ is contained in $B$").

Two sets are **equal**, $A=B$, when $A\subset B$ and $B\subset A$.
:::

- $\varnothing\subset A$ and $A\subset A$ for every set $A$.
- If $A\subset B$ and $B\subset C$, then $A\subset C$.
- A set with $k$ elements has $2^k$ subsets. Why? To build a subset, each element gives two choices, take it or leave it, so there are $2\cdot 2\cdots 2=2^k$ ways.

### 8. Number sets; intervals

$$\mathbb{N}^*\subset\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}.$$

Here $\mathbb{N}=\{0, 1, 2, \dots\}$, $\mathbb{N}^*=\{1, 2, 3, \dots\}$, $\mathbb{Z}$ is the set of integers, $\mathbb{Q}$ the set of rational numbers and $\mathbb{R}$ the set of real numbers. Irrational numbers such as $\sqrt{2}$ and $\pi$ belong to $\mathbb{R}$ but not to $\mathbb{Q}$.

For $a<b$, the usual subsets of $\mathbb{R}$ are:

| Set | Name | Notation |
|---|---|---|
| $\{x\in\mathbb{R}\mid a<x<b\}$ | open interval | $(a, b)$ |
| $\{x\in\mathbb{R}\mid a\le x\le b\}$ | closed interval | $[a, b]$ |
| $\{x\in\mathbb{R}\mid a\le x<b\}$ | half-open interval | $[a, b)$ |
| $\{x\in\mathbb{R}\mid a<x\le b\}$ | half-open interval | $(a, b]$ |
| $\{x\in\mathbb{R}\mid x>a\}$ | open interval | $(a, +\infty)$ |
| $\{x\in\mathbb{R}\mid x\ge a\}$ | half-open interval | $[a, +\infty)$ |
| $\{x\in\mathbb{R}\mid x<b\}$ | open interval | $(-\infty, b)$ |
| $\{x\in\mathbb{R}\mid x\le b\}$ | half-open interval | $(-\infty, b]$ |
| $\mathbb{R}$ | | $(-\infty, +\infty)$ |

A square bracket includes the endpoint; a round bracket leaves it out. Next to $+\infty$ or $-\infty$ we always use a round bracket, because infinity is not a number.

### 9. Set operations

:::definition Intersection, union, difference, complement
- **Intersection**: $A\cap B=\{x\mid x\in A \text{ and } x\in B\}$.
- **Union**: $A\cup B=\{x\mid x\in A \text{ or } x\in B\}$.
- **Difference**: $A\setminus B=\{x\mid x\in A \text{ and } x\notin B\}$.
- **Complement**: if $A\subset E$, then $C_E A=E\setminus A$ is the complement of $A$ in $E$.
:::

A few things worth remembering:
- $A\cap B\subset A\subset A\cup B$.
- $A\setminus B$ is usually different from $B\setminus A$.
- $C_{\mathbb{R}}[a, b]=(-\infty, a)\cup(b, +\infty)$ and $C_{\mathbb{R}}(a, b)=(-\infty, a]\cup[b, +\infty)$: taking the complement "switches the brackets" at the endpoints.
- $A\cap B=\varnothing$ if and only if $A\subset C_E B$.

### 10. Counting elements

:::theorem Counting formulas
For two finite sets $A$ and $B$:
$$n(A\cup B)=n(A)+n(B)-n(A\cap B).$$
For three finite sets $A$, $B$, $C$:
$$n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C).$$
:::

Why subtract? In $n(A)+n(B)$, each element of $A\cap B$ is counted twice, so we take it away once. With three sets, the safest method is to split the Venn diagram into separate regions and fill in the numbers from the middle outwards; the formula above is simply what you get when you add those regions up.

## Common problem types

### Type 1. Recognising statements, deciding truth, writing negations

**Method.**
1. Rule out questions, exclamations and commands; a sentence that still contains a variable is a statement with a variable.
2. For a statement, calculate or reason to decide whether it is true or false.
3. Form $\overline{P}$ by adding or removing "not", or by changing the relation using the table in section 2. $\overline{P}$ always has the opposite truth value to $P$.

:::example Which sentences are statements?
Which of the following sentences are statements? For each statement, say whether it is true or false.

a) "$187$ is a prime number."

b) "$\sqrt{2}+\sqrt{18}$ is a rational number."

c) "Have you finished your homework?"

d) "$2x+3>11$."

e) "The three interior angles of a triangle add up to $180^\circ$."

**Solution.**

a) This sentence makes a claim, so it is a statement. Since $187=11\cdot17$, the number $187$ has the factor $11$, which is neither $1$ nor $187$. So statement a) is false.

b) This is a statement. We have $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt{2}$, so $\sqrt{2}+\sqrt{18}=4\sqrt{2}$. Since $\sqrt{2}$ is irrational, so is $4\sqrt{2}$. So statement b) is false.

c) This is a question, so it is not a statement.

d) The sentence contains the variable $x$: for $x=5$ we get $13>11$ (true), for $x=0$ we get $3>11$ (false). So it is a statement with a variable, not yet a statement.

e) This is a true statement (the angle sum theorem for triangles).

So a), b) and e) are statements, with a) and b) false and e) true; d) is a statement with a variable; c) is not a statement.
:::

:::example Writing negations
Write the negation of each statement below and say whether the negation is true or false.

a) $P$: "$\dfrac{5}{7}>0.7$".

b) $Q$: "The equation $x^2-4x+7=0$ has a solution".

c) $R$: "$\sqrt{50}<7$".

**Solution.**

a) The negation of "$>$" is "$\le$", so $\overline{P}$: "$\dfrac{5}{7}\le 0.7$". We have $0.7=\dfrac{7}{10}$ and $\dfrac{5}{7}=\dfrac{50}{70}>\dfrac{49}{70}=\dfrac{7}{10}$. So $P$ is true, hence $\overline{P}$ is false.

b) $\overline{Q}$: "The equation $x^2-4x+7=0$ has no solution". The equation has $\Delta'=(-2)^2-1\cdot7=-3<0$, so it has no solution. So $Q$ is false, hence $\overline{Q}$ is true.

c) The negation of "$<$" is "$\ge$", so $\overline{R}$: "$\sqrt{50}\ge 7$". Since $50>49$, we have $\sqrt{50}>\sqrt{49}=7$. So $R$ is false, hence $\overline{R}$ is true.

So $\overline{P}$ is false, $\overline{Q}$ is true and $\overline{R}$ is true.
:::

:::warning The negation of "<" is not ">"
The negation of "$\sqrt{50}<7$" is "$\sqrt{50}\ge 7$", not "$\sqrt{50}>7$". Writing "$>$" leaves out the case of equality. A quick check: a statement and its negation must cover every possibility between them, with nothing left over.
:::

### Type 2. Implications and converses; necessary and sufficient conditions

**Method.**
1. Identify $P$ (the hypothesis) and $Q$ (the conclusion) of "If $P$ then $Q$".
2. $P\Rightarrow Q$ is false only when $P$ is true and $Q$ is false. To prove $P\Rightarrow Q$, assume $P$ and deduce $Q$; to disprove it, find a case where $P$ is true and $Q$ is false.
3. Check the direction $Q\Rightarrow P$ (the converse) separately.
4. Conclude: if only $P\Rightarrow Q$ holds, $P$ is sufficient and $Q$ is necessary; if both directions hold, the condition is necessary and sufficient.

:::example Deciding whether an implication is true
Decide whether each statement below is true, and whether its converse is true.

a) "If $2^5>30$, then $30$ is a prime number."

b) "If $\sqrt{9}=-3$, then $9$ is a perfect square."

**Solution.**

a) Let $P$: "$2^5>30$" and $Q$: "$30$ is a prime number". Since $2^5=32>30$, $P$ is true; since $30=2\cdot15$, $Q$ is false. The statement $P\Rightarrow Q$ has $P$ true and $Q$ false, so it is false.

The converse $Q\Rightarrow P$: "If $30$ is a prime number, then $2^5>30$". Since $Q$ is false, the converse is true.

b) Let $P$: "$\sqrt{9}=-3$" and $Q$: "$9$ is a perfect square". Since $\sqrt{9}=3$, $P$ is false; since $9=3^2$, $Q$ is true. The statement $P\Rightarrow Q$ has $P$ false, so it is true.

The converse $Q\Rightarrow P$: "If $9$ is a perfect square, then $\sqrt{9}=-3$". Here $Q$ is true and $P$ is false, so the converse is false.

So in a) the statement is false and its converse is true; in b) the statement is true and its converse is false.
:::

:::example Necessary and sufficient conditions with divisibility
Let $n$ be an integer. Consider the statements:

$P$: "$n$ is divisible by $12$"; $Q$: "$n$ is divisible by $2$ and by $6$"; $R$: "$n$ is divisible by $3$ and by $4$".

a) State $P\Rightarrow Q$ and its converse. Decide whether each is true.

b) Prove that $P\Leftrightarrow R$ is true. State the result using the phrase "necessary and sufficient condition".

**Solution.**

a) The statement $P\Rightarrow Q$: "If $n$ is divisible by $12$, then $n$ is divisible by $2$ and by $6$". If $n=12k$ ($k\in\mathbb{Z}$), then $n=2\cdot 6k$ and $n=6\cdot 2k$, so $n$ is divisible by $2$ and by $6$. Hence $P\Rightarrow Q$ is true.

The converse $Q\Rightarrow P$: "If $n$ is divisible by $2$ and by $6$, then $n$ is divisible by $12$". Take $n=6$: it is divisible by $2$ and by $6$ but not by $12$. Hence the converse is false.

b) Direction $P\Rightarrow R$: if $n=12k$, then $n=3\cdot4k=4\cdot3k$, so $n$ is divisible by $3$ and by $4$.

Direction $R\Rightarrow P$: if $n$ is divisible by $4$, then $n=4k$ with $k\in\mathbb{Z}$. Since $n=4k$ is divisible by $3$ and $4$ and $3$ have no common factor greater than $1$, $k$ is divisible by $3$, so $k=3t$ ($t\in\mathbb{Z}$). Hence $n=12t$ is divisible by $12$.

Both directions hold, so $P\Leftrightarrow R$ is true.

So "$n$ is divisible by $12$" is a sufficient (but not necessary) condition for "$n$ is divisible by $2$ and $6$"; and "$n$ is divisible by $3$ and by $4$" is a necessary and sufficient condition for "$n$ is divisible by $12$".
:::

:::warning One direction is not an equivalence
From "$n$ is divisible by $2$ and by $6$" we cannot deduce "$n$ is divisible by $12$", even though $2\cdot6=12$. The reason: $2$ and $6$ share the factor $2$. Whenever you are asked whether a condition is necessary or sufficient, write the two directions out separately on scrap paper and look for a counter-example to each.
:::

### Type 3. Statements with a variable; statements with $\forall$, $\exists$

**Method.**
1. For a statement with a variable $P(x)$, substitute a particular value of $x$ to get a statement and decide whether it is true.
2. "$\forall x\in X,\ P(x)$": to prove it you need an argument that works for every $x$; to disprove it, one counter-example is enough.
3. "$\exists x\in X,\ P(x)$": to prove it, show one $x$; to disprove it, show that no $x$ works.
4. Negation: swap $\forall$ and $\exists$, keep the set $X$, and negate $P(x)$.

:::example A statement with a variable and the two symbols
Let $P(x)$ be the statement with a variable "$x^2\ge 2x$", where $x\in\mathbb{R}$.

a) Are $P(1)$ and $P(3)$ true or false?

b) Decide whether $A$: "$\forall x\in\mathbb{R},\ x^2\ge 2x$" and $B$: "$\exists x\in\mathbb{R},\ x^2\ge 2x$" are true. Write the negations of $A$ and $B$.

**Solution.**

a) $P(1)$: "$1^2\ge 2\cdot1$", that is "$1\ge 2$", is false. $P(3)$: "$3^2\ge 2\cdot3$", that is "$9\ge 6$", is true.

b) By part a), $x=1$ makes $P(x)$ false; this is a counter-example, so $A$ is false. Also by part a), $x=3$ makes $P(x)$ true, so $B$ is true.

The negation of $A$ is $\overline{A}$: "$\exists x\in\mathbb{R},\ x^2<2x$". Since $A$ is false, $\overline{A}$ is true (for example $x=1$).

The negation of $B$ is $\overline{B}$: "$\forall x\in\mathbb{R},\ x^2<2x$". Since $B$ is true, $\overline{B}$ is false (counter-example $x=3$).

So $P(1)$ is false and $P(3)$ is true; $A$ is false and $B$ is true; $\overline{A}$ is true and $\overline{B}$ is false.
:::

:::example Truth and negation
Decide whether each statement is true and write its negation.

a) $A$: "$\forall n\in\mathbb{N},\ n^2+n$ is even".

b) $B$: "$\exists x\in\mathbb{Q},\ x^2=5$".

c) $C$: "$\exists x\in\mathbb{Z},\ 2x^2-3x-2=0$".

**Solution.**

a) We have $n^2+n=n(n+1)$, the product of two consecutive natural numbers. One of two consecutive natural numbers is always even, so $n(n+1)$ is even for every $n\in\mathbb{N}$. Hence $A$ is true.

Negation: $\overline{A}$: "$\exists n\in\mathbb{N},\ n^2+n$ is odd" (false).

b) We have $x^2=5\Leftrightarrow x=\sqrt{5}$ or $x=-\sqrt{5}$, and both numbers are irrational. So no rational number works, and $B$ is false.

Negation: $\overline{B}$: "$\forall x\in\mathbb{Q},\ x^2\neq 5$" (true).

c) Solve $2x^2-3x-2=0$: $\Delta=(-3)^2-4\cdot2\cdot(-2)=25$, so
$$x=\frac{3+5}{4}=2 \quad\text{or}\quad x=\frac{3-5}{4}=-\frac{1}{2}.$$
Since $2\in\mathbb{Z}$, $C$ is true.

Negation: $\overline{C}$: "$\forall x\in\mathbb{Z},\ 2x^2-3x-2\neq 0$" (false).

So $A$ is true, $B$ is false and $C$ is true.
:::

:::warning Swapping the symbol but not the property (or the other way round)
The negation of "$\forall n\in\mathbb{N},\ n^2+n$ is even" is **not** "$\forall n\in\mathbb{N},\ n^2+n$ is odd" (only the property changed), nor "$\exists n\in\mathbb{N},\ n^2+n$ is even" (only the symbol changed). You must change **both**: "$\exists n\in\mathbb{N},\ n^2+n$ is odd". The set $\mathbb{N}$ stays the same.
:::

### Type 4. Describing sets; subsets and equal sets

**Method.**
1. To list the set $\{x\in X\mid P(x)\}$: solve the condition $P(x)$ first, then keep only the values that belong to $X$.
2. To check $A\subset B$: go through the elements of $A$ one by one and ask whether each lies in $B$.
3. To find all sets $X$ with $A\subset X\subset B$: $X$ must contain every element of $A$, and may contain any of the elements of $B\setminus A$.

:::example Listing elements
List the elements of each set below.

a) $A=\{x\in\mathbb{Z}\mid -2\le x<3\}$.

b) $B=\{x\in\mathbb{R}\mid (x^2-9)(2x-1)=0\}$.

c) $C=\{x\in\mathbb{N}\mid x \text{ is a factor of } 18 \text{ and } x>2\}$.

d) $D=\{x\in\mathbb{Q}\mid x^2-2=0\}$.

**Solution.**

a) The integers $x$ with $-2\le x<3$ are $-2$, $-1$, $0$, $1$, $2$ ($3$ is not included). So $A=\{-2, -1, 0, 1, 2\}$.

b) $(x^2-9)(2x-1)=0$ when $x^2-9=0$ or $2x-1=0$, that is $x=3$, $x=-3$ or $x=\dfrac{1}{2}$. So $B=\left\{-3, \dfrac{1}{2}, 3\right\}$.

c) The natural-number factors of $18$ are $1$, $2$, $3$, $6$, $9$, $18$. Keeping those greater than $2$ gives $C=\{3, 6, 9, 18\}$.

d) $x^2-2=0$ when $x=\sqrt{2}$ or $x=-\sqrt{2}$. Both are irrational, so neither belongs to $\mathbb{Q}$. So $D=\varnothing$.

So $A=\{-2, -1, 0, 1, 2\}$, $B=\left\{-3, \dfrac{1}{2}, 3\right\}$, $C=\{3, 6, 9, 18\}$ and $D=\varnothing$.
:::

:::example Sets between two sets
Let $A$ be the set of natural-number factors of $6$ and $B$ the set of natural-number factors of $12$.

a) Show that $A\subset B$.

b) Find all sets $X$ such that $A\subset X\subset B$.

c) How many subsets does $A$ have?

**Solution.**

Listing the elements, we have $A=\{1, 2, 3, 6\}$ and $B=\{1, 2, 3, 4, 6, 12\}$.

a) The four elements $1$, $2$, $3$, $6$ of $A$ all belong to $B$, so $A\subset B$.

b) Since $A\subset X$, the set $X$ must contain $1$, $2$, $3$, $6$. Since $X\subset B$, any other elements of $X$ must come from $B\setminus A=\{4, 12\}$. The set $\{4, 12\}$ has $4$ subsets, $\varnothing$, $\{4\}$, $\{12\}$, $\{4, 12\}$, so there are $4$ sets $X$:
$$\{1, 2, 3, 6\},\quad \{1, 2, 3, 4, 6\},\quad \{1, 2, 3, 6, 12\},\quad \{1, 2, 3, 4, 6, 12\}.$$

c) $A$ has $4$ elements, and each element gives two choices (take it or leave it) when building a subset, so $A$ has $2^4=16$ subsets.

So $A\subset B$, there are $4$ such sets $X$, and $A$ has $16$ subsets.
:::

### Type 5. Intersection, union, difference and complement of finite sets

**Method.**
1. List the elements of each set.
2. Read each operation literally: intersection means "and", union means "or", the difference $A\setminus B$ means "in $A$ but not in $B$", and the complement $C_E A$ means "in $E$ but not in $A$".
3. Check with $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.

:::example Odd numbers and multiples of 3
Let $E=\{x\in\mathbb{N}^*\mid x\le 15\}$, $A=\{x\in E\mid x \text{ odd}\}$ and $B=\{x\in E\mid x \text{ divisible by } 3\}$. Find $A\cap B$, $A\cup B$, $A\setminus B$, $B\setminus A$, $C_E A$ and $C_E(A\cup B)$.

**Solution.**

Listing the elements, we have $E=\{1, 2, \dots, 15\}$,
$$A=\{1, 3, 5, 7, 9, 11, 13, 15\},\qquad B=\{3, 6, 9, 12, 15\}.$$

The elements in both $A$ and $B$ are the odd multiples of $3$: $A\cap B=\{3, 9, 15\}$.

Combining the elements of $A$ and $B$ (each written once): $A\cup B=\{1, 3, 5, 6, 7, 9, 11, 12, 13, 15\}$.

Removing from $A$ the elements of $B$: $A\setminus B=\{1, 5, 7, 11, 13\}$. Removing from $B$ the elements of $A$: $B\setminus A=\{6, 12\}$.

The complement of $A$ in $E$ is the set of even numbers in $E$: $C_E A=\{2, 4, 6, 8, 10, 12, 14\}$. Removing from $E$ the elements of $A\cup B$: $C_E(A\cup B)=\{2, 4, 8, 10, 14\}$.

Check: $n(A)+n(B)-n(A\cap B)=8+5-3=10=n(A\cup B)$.

So $A\cap B=\{3, 9, 15\}$, $A\cup B=\{1, 3, 5, 6, 7, 9, 11, 12, 13, 15\}$, $A\setminus B=\{1, 5, 7, 11, 13\}$, $B\setminus A=\{6, 12\}$, $C_E A=\{2, 4, 6, 8, 10, 12, 14\}$ and $C_E(A\cup B)=\{2, 4, 8, 10, 14\}$.
:::

:::example Recovering two sets
Two sets $A$ and $B$ satisfy $A\cup B=\{1, 2, 3, 4, 5, 6, 7, 8\}$, $A\cap B=\{2, 5\}$ and $A\setminus B=\{1, 7\}$. Find $A$, $B$ and $B\setminus A$.

**Solution.**

Every element of $A$ lies either in $A\cap B$ or in $A\setminus B$. Hence
$$A=(A\cap B)\cup(A\setminus B)=\{1, 2, 5, 7\}.$$

Every element of $A\cup B$ that is not in $A\setminus B$ belongs to $B$ (it lies in $A$ or $B$, and if it lies in $A$ it must also lie in $B$). On the other hand, elements of $A\setminus B$ are not in $B$. Hence
$$B=(A\cup B)\setminus(A\setminus B)=\{2, 3, 4, 5, 6, 8\}.$$

It follows that $B\setminus A=\{3, 4, 6, 8\}$.

Check: $A\cup B=\{1, 2, \dots, 8\}$, $A\cap B=\{2, 5\}$ and $A\setminus B=\{1, 7\}$, as given.

So $A=\{1, 2, 5, 7\}$, $B=\{2, 3, 4, 5, 6, 8\}$ and $B\setminus A=\{3, 4, 6, 8\}$.
:::

### Type 6. Intervals and operations on them

**Method.**
1. If a set is given by an inequality, solve the inequality first, then write the interval.
2. Draw the sets on one number line (on scrap paper) and mark the endpoints: a filled dot if included, an open dot if not.
3. Read off the result: the intersection is the common part, the union is the part covered by at least one set, the difference is the part of the first set not covered by the second.
4. Stop at **each endpoint** and ask: does this point belong to the result?

:::example Writing sets as intervals
Write each set as an interval or a union of intervals.

a) $A=\{x\in\mathbb{R}\mid 3-x\ge 1\}$.

b) $B=\{x\in\mathbb{R}\mid -3\le 2x+1<5\}$.

c) $C=\{x\in\mathbb{R}\mid x<-1 \text{ or } x\ge 4\}$.

**Solution.**

a) We have $3-x\ge 1\Leftrightarrow -x\ge -2\Leftrightarrow x\le 2$. So $A=(-\infty, 2]$.

b) Subtract $1$ from all three parts, then divide by $2>0$:
$$-3\le 2x+1<5\Leftrightarrow -4\le 2x<4\Leftrightarrow -2\le x<2.$$
So $B=[-2, 2)$.

c) The numbers $x<-1$ form $(-\infty, -1)$ and the numbers $x\ge 4$ form $[4, +\infty)$. So $C=(-\infty, -1)\cup[4, +\infty)$.

So $A=(-\infty, 2]$, $B=[-2, 2)$ and $C=(-\infty, -1)\cup[4, +\infty)$.
:::

:::example Operations on three sets
Let $A=(-\infty, 1]$, $B=[-2, 5)$ and $C=(3, +\infty)$. Find $A\cap B$, $A\cup B$, $B\setminus A$, $C_{\mathbb{R}}B$ and $(A\cup C)\cap B$.

**Solution.**

We have $A=\{x\mid x\le 1\}$, $B=\{x\mid -2\le x<5\}$ and $C=\{x\mid x>3\}$.

$A\cap B$: we need $x\le 1$ and $-2\le x<5$, that is $-2\le x\le 1$. So $A\cap B=[-2, 1]$.

$A\cup B$: $A$ covers every number up to $1$, and $B$ continues from $-2$ to just before $5$; the two overlap, so there is no gap. The point $5$ is in neither $A$ nor $B$. So $A\cup B=(-\infty, 5)$.

$B\setminus A$: remove from $B$ the numbers $x\le 1$, leaving $1<x<5$. The point $1$ is in $A$, so it is removed. So $B\setminus A=(1, 5)$.

$C_{\mathbb{R}}B$: the numbers $x<-2$ or $x\ge 5$. So $C_{\mathbb{R}}B=(-\infty, -2)\cup[5, +\infty)$.

$(A\cup C)\cap B$: we have $A\cup C=(-\infty, 1]\cup(3, +\infty)$. Intersecting with $B=[-2, 5)$, the first part gives $[-2, 1]$ and the second gives $(3, 5)$. So $(A\cup C)\cap B=[-2, 1]\cup(3, 5)$.

So $A\cap B=[-2, 1]$, $A\cup B=(-\infty, 5)$, $B\setminus A=(1, 5)$, $C_{\mathbb{R}}B=(-\infty, -2)\cup[5, +\infty)$ and $(A\cup C)\cap B=[-2, 1]\cup(3, 5)$.
:::

:::warning The complement switches the brackets
$B=[-2, 5)$ includes $-2$ but not $5$, so its complement does **not** include $-2$ but **does** include $5$: $C_{\mathbb{R}}B=(-\infty, -2)\cup[5, +\infty)$. Many students copy the brackets of $B$ straight into the complement and lose marks at exactly this point.
:::

### Type 7. Parameter problems with intervals

**Method.**
1. Write the sets in terms of $m$; if needed, add a condition so that each set makes sense.
2. Turn the requirement into inequalities in $m$ by comparing endpoints:
   - $[a, b]\subset(c, d)\Leftrightarrow c<a$ and $b<d$;
   - $[a, b]\cap(c, d)=\varnothing\Leftrightarrow b\le c$ or $a\ge d$.
3. Treat the case of equal endpoints separately: substitute the boundary value and check.
4. For a "non-empty" requirement, you can find the $m$ for which the intersection is empty and take the rest.

:::example A closed interval inside an open one
Let $A=[m, m+2]$ and $B=(1, 6)$. Find all values of the parameter $m$ such that:

a) $A\subset B$;

b) $A\cap B=\varnothing$.

**Solution.**

Since $m<m+2$ for every $m$, $A$ is always a closed interval.

a) $A\subset B$ when both endpoints of $A$ lie inside $(1, 6)$ (the endpoints of $B$ are not included):
$$\begin{cases} m>1\\ m+2<6 \end{cases}\Leftrightarrow\begin{cases} m>1\\ m<4 \end{cases}\Leftrightarrow 1<m<4.$$

b) $A\cap B=\varnothing$ when $A$ lies entirely to the left or entirely to the right of $B$.

$A$ to the left: $m+2\le 1$, that is $m\le -1$. When $m=-1$, $A=[-1, 1]$ and the point $1$ is not in $B$, so the intersection is still empty; hence equality is allowed.

$A$ to the right: $m\ge 6$. When $m=6$, $A=[6, 8]$ and the point $6$ is not in $B$, so the intersection is still empty.

So a) $1<m<4$; b) $m\le -1$ or $m\ge 6$.
:::

:::example When is the union all of $\mathbb{R}$?
Let $A=(-\infty, m)$ and $B=[2m-3, +\infty)$. Find all values of $m$ such that:

a) $A\cup B=\mathbb{R}$;

b) $A\cap B\neq\varnothing$.

**Solution.**

a) $A$ contains the numbers less than $m$, and $B$ the numbers from $2m-3$ upwards. Together they cover the whole number line when $B$ starts no later than $A$ ends, that is $2m-3\le m$, or $m\le 3$.

Check the boundary case $m=3$: $A=(-\infty, 3)$ and $B=[3, +\infty)$, so $A\cup B=\mathbb{R}$ (the point $3$ is in $B$). When $m>3$, we have $2m-3>m$, and the numbers $x$ with $m\le x<2m-3$ belong to neither set, so $A\cup B\neq\mathbb{R}$.

b) $A\cap B\neq\varnothing$ when some number $x$ satisfies $2m-3\le x<m$. This happens exactly when $2m-3<m$, that is $m<3$. When $m=3$, $A\cap B=(-\infty, 3)\cap[3, +\infty)=\varnothing$.

So a) $m\le 3$; b) $m<3$.
:::

:::warning The boundary value decides the answer
Parts a) and b) above differ in exactly one value, $m=3$. Whether an inequality has "$\le$" or "$<$" depends on whether an endpoint is included. Substituting the boundary value into the sets and checking is the most reliable way to decide.
:::

### Type 8. Real-life counting problems with Venn diagrams

**Method.**
1. Name the sets (for example $A$: the people who speak English) and write the given numbers using $n(\cdot)$.
2. Split everyone into separate groups, one for each region of the Venn diagram ("only in $A$", "in both $A$ and $B$", ..., "in none of the sets").
3. Fill in the groups starting from the middle (the group in the most sets) and working outwards; record them in a table.
4. Check: the groups must add up to the total.

:::example A tour group and languages
A tour group has $40$ people. Of these, $26$ speak English, $15$ speak Chinese and $6$ speak neither language. How many speak both languages? How many speak only English?

**Solution.**

Let $A$ be the set of people who speak English and $C$ the set of people who speak Chinese. We have $n(A)=26$ and $n(C)=15$.

The number of people who speak at least one of the two languages is
$$n(A\cup C)=40-6=34.$$

By the counting formula, $n(A\cup C)=n(A)+n(C)-n(A\cap C)$, so
$$n(A\cap C)=26+15-34=7.$$

We can now fill in the separate groups:

| Group | Number of people |
|---|---|
| Only English | $26-7=19$ |
| Both languages | $7$ |
| Only Chinese | $15-7=8$ |
| Neither language | $6$ |
| **Total** | $40$ |

Check: $19+7+8+6=40$, the size of the group.

So $7$ people speak both languages and $19$ speak only English.
:::

:::example Three sports
A class has $50$ students. A survey shows that $24$ play football, $19$ play badminton and $15$ swim; $8$ play both football and badminton, $7$ play football and also swim, $5$ play badminton and also swim; $3$ do all three sports.

a) How many students do none of the three sports?

b) How many students do exactly one sport?

**Solution.**

Let $F$, $B$, $S$ be the sets of students who play football, play badminton and swim respectively. We have $n(F)=24$, $n(B)=19$, $n(S)=15$, $n(F\cap B)=8$, $n(F\cap S)=7$, $n(B\cap S)=5$ and $n(F\cap B\cap S)=3$.

We fill in the separate groups from the middle outwards.

The group doing all three sports has $3$ students.

The groups doing exactly two sports: football and badminton (no swimming) has $8-3=5$ students; football and swimming (no badminton) has $7-3=4$; badminton and swimming (no football) has $5-3=2$.

The groups doing exactly one sport: only football has $24-5-4-3=12$ students; only badminton has $19-5-2-3=9$; only swimming has $15-4-2-3=6$.

| Group | Number of students |
|---|---|
| Only football | $12$ |
| Only badminton | $9$ |
| Only swimming | $6$ |
| Football and badminton (no swimming) | $5$ |
| Football and swimming (no badminton) | $4$ |
| Badminton and swimming (no football) | $2$ |
| All three | $3$ |
| **At least one sport** | $41$ |

a) The number of students doing at least one sport is $12+9+6+5+4+2+3=41$. So the number doing none of them is $50-41=9$.

Check with the counting formula for three sets:
$$n(F\cup B\cup S)=24+19+15-8-7-5+3=41.$$

b) The number of students doing exactly one sport is $12+9+6=27$.

So $9$ students do none of the three sports and $27$ do exactly one.
:::

:::warning "Football and badminton" is not "only those two"
The $8$ students who play both football and badminton already include the $3$ who do all three sports. If you put $8$ straight into the group "football and badminton, no swimming", you count those $3$ students more than once. Always fill in the middle first, then subtract as you work outwards.
:::

## Practice

### Basic

:::exercise
Decide whether each statement is true and write its negation.

a) $P$: "$143$ is a composite number".

b) $Q$: "$\sqrt{16}+\sqrt{9}=\sqrt{25}$".

c) $R$: "$\dfrac{3}{8}<0.4$".

::hint
**What you need:** $\overline{P}$ has the opposite truth value to $P$; the negation of "$=$" is "$\neq$" and the negation of "$<$" is "$\ge$".

**Steps:**
1. Try dividing $143$ by small primes.
2. Work out each square root separately in part b).
3. Write $\dfrac{3}{8}$ as a decimal to compare.

::solution
a) We have $143=11\cdot13$, so $143$ has the factor $11$, which is neither $1$ nor $143$. Hence $143$ is composite and $P$ is true.

Negation: $\overline{P}$: "$143$ is not a composite number" (false).

b) We have $\sqrt{16}+\sqrt{9}=4+3=7$, while $\sqrt{25}=5$. Since $7\neq5$, $Q$ is false.

Negation: $\overline{Q}$: "$\sqrt{16}+\sqrt{9}\neq\sqrt{25}$" (true).

c) We have $\dfrac{3}{8}=0.375$ and $0.375<0.4$, so $R$ is true.

Negation: $\overline{R}$: "$\dfrac{3}{8}\ge 0.4$" (false).

So $P$ is true, $Q$ is false and $R$ is true.

**Answer.** a) $P$ true, $\overline{P}$ false; b) $Q$ false, $\overline{Q}$ true; c) $R$ true, $\overline{R}$ false.
:::

:::exercise
a) List the elements of $A=\{x\in\mathbb{N}\mid x<20 \text{ and } x \text{ is divisible by } 4\}$.

b) List the elements of $B=\{x\in\mathbb{R}\mid x^3-4x=0\}$.

c) Describe the set $C=\{1, 3, 5, 7, 9\}$ by a defining property of its elements.

::hint
**What you need:** the two ways of describing a set: listing and giving a defining property.

**Steps:**
1. In part a), remember that $0\in\mathbb{N}$ and $0$ is divisible by $4$.
2. In part b), take out the common factor $x$, then use a standard identity.
3. In part c), find what $1$, $3$, $5$, $7$, $9$ have in common.

::solution
a) The natural numbers less than $20$ that are divisible by $4$ are $0$, $4$, $8$, $12$, $16$. So $A=\{0, 4, 8, 12, 16\}$.

b) We have
$$x^3-4x=x(x^2-4)=x(x-2)(x+2).$$
So $x^3-4x=0$ when $x=0$, $x=2$ or $x=-2$. Hence $B=\{-2, 0, 2\}$.

c) The elements of $C$ are the odd natural numbers less than $10$. So $C=\{x\in\mathbb{N}\mid x \text{ odd and } x<10\}$.

So $A=\{0, 4, 8, 12, 16\}$, $B=\{-2, 0, 2\}$ and $C=\{x\in\mathbb{N}\mid x \text{ odd and } x<10\}$.

**Answer.** a) $A=\{0, 4, 8, 12, 16\}$; b) $B=\{-2, 0, 2\}$; c) for example $C=\{x\in\mathbb{N}\mid x \text{ odd and } x<10\}$ (other equivalent descriptions are fine).
:::

:::exercise
Let $A=\{x\in\mathbb{N}\mid x\le 6\}$ and $B=\{x\in\mathbb{Z}\mid x^2\le 9\}$. Find $A\cap B$, $A\cup B$, $A\setminus B$ and $B\setminus A$.

::hint
**What you need:** the definitions of intersection, union and difference.

**Steps:**
1. List $A$ (remember $0$).
2. For $B$, find the integers whose square is at most $9$.
3. Read off each operation.

::solution
Listing the elements, $A=\{0, 1, 2, 3, 4, 5, 6\}$.

An integer $x$ satisfies $x^2\le 9$ exactly when $-3\le x\le 3$, so $B=\{-3, -2, -1, 0, 1, 2, 3\}$.

The common elements of $A$ and $B$: $A\cap B=\{0, 1, 2, 3\}$.

Combining the elements of both sets: $A\cup B=\{-3, -2, -1, 0, 1, 2, 3, 4, 5, 6\}$.

In $A$ but not in $B$: $A\setminus B=\{4, 5, 6\}$. In $B$ but not in $A$: $B\setminus A=\{-3, -2, -1\}$.

Check: $n(A)+n(B)-n(A\cap B)=7+7-4=10=n(A\cup B)$.

So $A\cap B=\{0, 1, 2, 3\}$, $A\cup B=\{-3, -2, \dots, 6\}$, $A\setminus B=\{4, 5, 6\}$ and $B\setminus A=\{-3, -2, -1\}$.

**Answer.** $A\cap B=\{0, 1, 2, 3\}$; $A\cup B=\{-3, -2, -1, 0, 1, 2, 3, 4, 5, 6\}$; $A\setminus B=\{4, 5, 6\}$; $B\setminus A=\{-3, -2, -1\}$.
:::

:::exercise
Let $A=[-4, 2)$ and $B=(-1, +\infty)$. Find $A\cap B$, $A\cup B$, $A\setminus B$, $B\setminus A$ and $C_{\mathbb{R}}A$.

::hint
**What you need:** how to read intersection, union, difference and complement on the number line; the complement switches the brackets.

**Steps:**
1. Write $A$ and $B$ as inequalities: $-4\le x<2$ and $x>-1$.
2. For each operation, write the condition on $x$, then turn it into interval notation.
3. Check the points $-4$, $-1$ and $2$ separately.

::solution
We have $A=\{x\mid -4\le x<2\}$ and $B=\{x\mid x>-1\}$.

$A\cap B$: we need $-4\le x<2$ and $x>-1$, that is $-1<x<2$. So $A\cap B=(-1, 2)$.

$A\cup B$: $A$ covers from $-4$ to just before $2$, and $B$ covers from just after $-1$ to $+\infty$; they overlap, so the union is one piece from $-4$ (included) to $+\infty$. So $A\cup B=[-4, +\infty)$.

$A\setminus B$: remove from $A$ the numbers $x>-1$, leaving $-4\le x\le -1$. The point $-1$ is not in $B$, so it stays. So $A\setminus B=[-4, -1]$.

$B\setminus A$: remove from $B$ the numbers $x<2$, leaving $x\ge 2$. The point $2$ is not in $A$, so it stays. So $B\setminus A=[2, +\infty)$.

$C_{\mathbb{R}}A$: the numbers $x<-4$ or $x\ge 2$. So $C_{\mathbb{R}}A=(-\infty, -4)\cup[2, +\infty)$.

So $A\cap B=(-1, 2)$, $A\cup B=[-4, +\infty)$, $A\setminus B=[-4, -1]$, $B\setminus A=[2, +\infty)$ and $C_{\mathbb{R}}A=(-\infty, -4)\cup[2, +\infty)$.

**Answer.** $(-1, 2)$; $[-4, +\infty)$; $[-4, -1]$; $[2, +\infty)$; $(-\infty, -4)\cup[2, +\infty)$.
:::

### Applying

:::exercise
Fill each gap with "necessary", "sufficient" or "necessary and sufficient". Explain your answer.

a) For $n\in\mathbb{N}$: "The sum of the digits of $n$ is divisible by $9$" is a ... condition for "$n$ is divisible by $9$".

b) For $x\in\mathbb{R}$: "$x^2=x$" is a ... condition for "$x=1$".

c) For $a, b\in\mathbb{R}$: "$ab>0$" is a ... condition for "$a>0$ and $b>0$".

::hint
**What you need:** if $P\Rightarrow Q$ is true, then $P$ is a sufficient condition for $Q$ and $Q$ is a necessary condition for $P$.

**Steps:**
1. For each part, write the two implications, one in each direction.
2. Give a reason for each direction that holds and a counter-example for each one that fails.
3. Compare with the definitions to fill the gap.

::solution
a) By the divisibility test for $9$, a natural number is divisible by $9$ if and only if the sum of its digits is divisible by $9$. Both directions hold, so the condition is **necessary and sufficient**.

b) Let $P$: "$x^2=x$" and $Q$: "$x=1$". The direction $Q\Rightarrow P$ holds because $1^2=1$. The direction $P\Rightarrow Q$ fails: $x^2=x\Leftrightarrow x(x-1)=0\Leftrightarrow x=0$ or $x=1$, and $x=0$ is a counter-example. Since $Q\Rightarrow P$ holds, "$x^2=x$" is a **necessary** condition for "$x=1$".

c) Let $P$: "$ab>0$" and $Q$: "$a>0$ and $b>0$". The direction $Q\Rightarrow P$ holds because the product of two positive numbers is positive. The direction $P\Rightarrow Q$ fails: for $a=b=-1$ we have $ab=1>0$ but $a<0$. So "$ab>0$" is a **necessary** condition for "$a>0$ and $b>0$".

So a) necessary and sufficient; b) necessary; c) necessary.

**Answer.** a) necessary and sufficient; b) necessary; c) necessary.
:::

:::exercise
Decide whether each statement is true and write its negation.

a) $A$: "$\exists x\in\mathbb{R},\ x^2+4=4x$".

b) $B$: "$\forall n\in\mathbb{N},\ n^2+3n+2$ is divisible by $2$".

c) $C$: "$\forall x\in\mathbb{R},\ x^2>x$".

::hint
**What you need:** the negation of "$\forall x\in X,\ P(x)$" is "$\exists x\in X,\ \overline{P(x)}$" and vice versa; one counter-example is enough to disprove a "for all" statement.

**Steps:**
1. Part a): move everything to one side and spot an identity.
2. Part b): factorise $n^2+3n+2$ as a product of two consecutive numbers.
3. Part c): try $x=0$.

::solution
a) We have $x^2+4=4x\Leftrightarrow x^2-4x+4=0\Leftrightarrow (x-2)^2=0\Leftrightarrow x=2$. Since $x=2\in\mathbb{R}$ works, $A$ is true.

Negation: $\overline{A}$: "$\forall x\in\mathbb{R},\ x^2+4\neq 4x$" (false).

b) We have $n^2+3n+2=(n+1)(n+2)$, the product of two consecutive natural numbers, so one factor is always even. Hence $n^2+3n+2$ is divisible by $2$ for every $n\in\mathbb{N}$, and $B$ is true.

Negation: $\overline{B}$: "$\exists n\in\mathbb{N},\ n^2+3n+2$ is not divisible by $2$" (false).

c) For $x=0$ we have $x^2=0$ and $x=0$, and $0>0$ is false. So $x=0$ is a counter-example, and $C$ is false.

Negation: $\overline{C}$: "$\exists x\in\mathbb{R},\ x^2\le x$" (true).

So $A$ is true, $B$ is true and $C$ is false.

**Answer.** a) $A$ true, $\overline{A}$ false; b) $B$ true, $\overline{B}$ false; c) $C$ false, $\overline{C}$ true.
:::

:::exercise
Let $A=(-2, 3]$ and $B=\{x\in\mathbb{Z}\mid -2\le x<2\}$. Decide whether each claim is true or false.

a) $B\subset A$.

b) $A\cap B=\{-1, 0, 1\}$.

c) The set $A\cap\mathbb{Z}$ has exactly $5$ elements.

d) $B\setminus A=\varnothing$.

::hint
**What you need:** $A\subset B$ when every element of $A$ is in $B$; the interval $(-2, 3]$ does not contain $-2$ but does contain $3$.

**Steps:**
1. List $B$.
2. Check whether each element of $B$ belongs to $A$.
3. List the integers in $A$.

::solution
Listing the elements, $B=\{-2, -1, 0, 1\}$. The set $A$ consists of the real numbers $x$ with $-2<x\le 3$.

a) We have $-2\in B$ but $-2\notin A$ (the endpoint $-2$ is not included in $A$). So $B\not\subset A$, and claim a) is **false**.

b) Of the elements of $B$, only $-1$, $0$, $1$ belong to $A$. So $A\cap B=\{-1, 0, 1\}$, and claim b) is **true**.

c) The integers $x$ with $-2<x\le 3$ are $-1$, $0$, $1$, $2$, $3$. So $A\cap\mathbb{Z}$ has $5$ elements, and claim c) is **true**.

d) By part a), $-2\in B$ and $-2\notin A$, so $B\setminus A=\{-2\}\neq\varnothing$. Claim d) is **false**.

So a) is false, b) is true, c) is true and d) is false.

**Answer.** a) False; b) True; c) True; d) False.
:::

:::exercise
Let $A=[m, m+5]$ and $B=[-1, 3]$. Find all values of the parameter $m$ such that $B\subset A$.

::hint
**What you need:** $[c, d]\subset[a, b]\Leftrightarrow a\le c$ and $d\le b$ (both intervals include their endpoints).

**Steps:**
1. Write the condition that the left endpoint of $A$ is at most $-1$.
2. Write the condition that the right endpoint of $A$ is at least $3$.
3. Solve the pair of inequalities in $m$.

::solution
Since $m<m+5$ for every $m$, $A$ is always a closed interval.

$B\subset A$ when the interval $[-1, 3]$ lies inside $[m, m+5]$. Both intervals include their endpoints, so equality is allowed, and the condition is
$$\begin{cases} m\le -1\\ m+5\ge 3 \end{cases}\Leftrightarrow\begin{cases} m\le -1\\ m\ge -2 \end{cases}\Leftrightarrow -2\le m\le -1.$$

Check the two boundary values: for $m=-2$, $A=[-2, 3]$ contains $[-1, 3]$; for $m=-1$, $A=[-1, 4]$ contains $[-1, 3]$. Both work.

So $-2\le m\le -1$.

**Answer.** $-2\le m\le -1$.
:::

:::exercise
A breakfast shop recorded the orders of $120$ customers one morning: $70$ customers bought a bánh mì, $55$ bought a yoghurt, and $30$ of them bought both.

a) How many customers bought at least one of the two items?

b) How many customers bought neither item?

c) How many customers bought only a bánh mì?

::hint
**What you need:** $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.

**Steps:**
1. Name the two sets of customers and write down the given numbers.
2. Use the counting formula for part a).
3. Subtract the answer to part a) from the total; make a table of the separate groups.

::solution
Let $M$ be the set of customers who bought a bánh mì and $Y$ the set who bought a yoghurt. We have $n(M)=70$, $n(Y)=55$ and $n(M\cap Y)=30$.

a) The number of customers who bought at least one of the two items is
$$n(M\cup Y)=n(M)+n(Y)-n(M\cap Y)=70+55-30=95.$$

b) The number who bought neither item is $120-95=25$.

c) The number who bought only a bánh mì is $n(M)-n(M\cap Y)=70-30=40$.

Table of the separate groups:

| Group | Number of customers |
|---|---|
| Only bánh mì | $40$ |
| Both items | $30$ |
| Only yoghurt | $55-30=25$ |
| Neither item | $25$ |
| **Total** | $120$ |

So $95$ customers bought at least one item, $25$ bought neither, and $40$ bought only a bánh mì.

**Answer.** a) $95$; b) $25$; c) $40$.
:::

:::exercise
Let $A=[m, m+3]$ and $B=(-1, 4)$. Find all values of the parameter $m$ such that $A\cap B\neq\varnothing$.

::hint
**What you need:** $A\cap B\neq\varnothing$ is the negation of $A\cap B=\varnothing$.

**Steps:**
1. Find the $m$ for which $A\cap B=\varnothing$: $A$ lies entirely to the left or entirely to the right of $B$.
2. Note that $B$ does not include its endpoints $-1$ and $4$.
3. Take the remaining part of the number line.

::solution
Since $m<m+3$ for every $m$, $A$ is always a closed interval.

First find the $m$ for which $A\cap B=\varnothing$. This happens when $A$ lies entirely to the left of $B$, that is $m+3\le -1$, or $m\le -4$; or when $A$ lies entirely to the right of $B$, that is $m\ge 4$. Equality is allowed because $B$ contains neither $-1$ nor $4$: for example, when $m=-4$, $A=[-4, -1]$ has no point in common with $(-1, 4)$.

Hence $A\cap B=\varnothing\Leftrightarrow m\le -4$ or $m\ge 4$.

The negation of "$m\le -4$ or $m\ge 4$" is "$m>-4$ and $m<4$". It follows that
$$A\cap B\neq\varnothing\Leftrightarrow -4<m<4.$$

So $-4<m<4$.

**Answer.** $-4<m<4$.
:::

### Challenge

:::exercise
Let $A=[m-1, m+1]$ and $B=(-\infty, -2)\cup[3, +\infty)$. Find all values of the parameter $m$ such that $A\cap B=\varnothing$.

::hint
**What you need:** $A\cap B=\varnothing\Leftrightarrow A\subset C_{\mathbb{R}}B$; the complement switches the brackets.

**Steps:**
1. Find $C_{\mathbb{R}}B$.
2. Write the condition for the closed interval $A$ to lie inside $C_{\mathbb{R}}B$, paying attention to which endpoints are included.
3. Solve the inequalities in $m$ and check the boundary values.

::solution
Since $m-1<m+1$, $A$ is always a closed interval.

The set $B$ consists of the numbers $x<-2$ or $x\ge 3$, so its complement is
$$C_{\mathbb{R}}B=[-2, 3).$$

The interval $A$ has no point in common with $B$ exactly when every point of $A$ lies outside $B$, that is $A\subset C_{\mathbb{R}}B=[-2, 3)$. The condition is
$$\begin{cases} m-1\ge -2\\ m+1<3 \end{cases}\Leftrightarrow\begin{cases} m\ge -1\\ m<2 \end{cases}\Leftrightarrow -1\le m<2.$$

Check the boundary values: for $m=-1$, $A=[-2, 0]$ and the point $-2$ is not in $B$, so $A\cap B=\varnothing$ (this works). For $m=2$, $A=[1, 3]$ contains the point $3\in B$, so $A\cap B=\{3\}\neq\varnothing$ (this does not work).

So $-1\le m<2$.

**Answer.** $-1\le m<2$.
:::

:::exercise
At a club meeting there are $40$ students. Each student is asked whether they like Maths, Literature and English. The results: $20$ like Maths, $15$ like Literature, $13$ like English; $7$ like both Maths and Literature, $6$ like both Maths and English, $5$ like both Literature and English; $7$ like none of the three subjects.

a) How many students like all three subjects?

b) How many like exactly two subjects? How many like exactly one subject?

::hint
**What you need:** $n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C)$.

**Steps:**
1. Find the number who like at least one subject from the number who like none.
2. Substitute into the counting formula for three sets to find the number who like all three.
3. Fill in the separate groups from the middle outwards and make a table.

::solution
Let $M$, $L$, $E$ be the sets of students who like Maths, Literature and English respectively. We have $n(M)=20$, $n(L)=15$, $n(E)=13$, $n(M\cap L)=7$, $n(M\cap E)=6$ and $n(L\cap E)=5$.

a) The number who like at least one subject is
$$n(M\cup L\cup E)=40-7=33.$$

Let $x=n(M\cap L\cap E)$. By the counting formula for three sets:
$$33=20+15+13-7-6-5+x=30+x.$$
Hence $x=3$.

b) Fill in the separate groups from the middle outwards:

| Group | Number of students |
|---|---|
| All three subjects | $3$ |
| Maths and Literature (not English) | $7-3=4$ |
| Maths and English (not Literature) | $6-3=3$ |
| Literature and English (not Maths) | $5-3=2$ |
| Only Maths | $20-4-3-3=10$ |
| Only Literature | $15-4-2-3=6$ |
| Only English | $13-3-2-3=5$ |
| None of the three | $7$ |
| **Total** | $40$ |

Check: $3+4+3+2+10+6+5+7=40$, the number of students.

The number who like exactly two subjects is $4+3+2=9$. The number who like exactly one subject is $10+6+5=21$.

So $3$ students like all three subjects, $9$ like exactly two and $21$ like exactly one.

**Answer.** a) $3$; b) $9$ like exactly two subjects, $21$ like exactly one.
:::

## A last word

If you take only two things away from this chapter, let them be these: a "for all" statement falls to a single counter-example, and when you work with intervals, every endpoint deserves a moment's pause to ask "included or not?". Most mistakes in this chapter come from those two places, not from the arithmetic. If something still feels shaky, go back to the lessons [Statements](lesson:statements) and [Sets and set operations](lesson:sets-and-set-operations) and reread the explanations. Then come back and redo a few of the practice questions above without looking at the solutions. Working slowly and carefully now will make later chapters, such as inequalities and probability, much lighter.
