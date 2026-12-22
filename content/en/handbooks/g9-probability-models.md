---
title: "Probability in simple probability models"
slug: probability-in-simple-probability-models-grade-9
grade: 9
chapter: g9-probability-models
description: "Explore probability in simple probability models with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

Roll two fair dice and multiply the scores. Can you get a perfect square even when the two dice show different numbers?

To answer with certainty, you need to list every possible outcome. This guide helps you describe sample spaces and calculate the probability of events in a systematic way.

## Key ideas

:::definition Random experiment and sample space
- A **random experiment** (or simply an experiment) is an activity whose outcome cannot be known in advance.
- The set of all possible outcomes of an experiment is called its **sample space**, written $\Omega$.
:::

:::definition Events and favourable outcomes
- An **event** connected with an experiment is something that happens or does not happen depending on the outcome of the experiment.
- An outcome of the experiment that makes the event $A$ happen is called an outcome **favourable** to $A$.
:::

:::theorem Formula for probability
Suppose the possible outcomes of an experiment are equally likely. Then the probability of an event $A$ is
$$P(A)=\frac{k}{n},$$
where $n$ is the number of elements of the sample space and $k$ is the number of outcomes favourable to $A$.
:::

## Worked examples

### Example 1. Listing possible lunches

Use this to describe an experiment and list its sample space.

:::example
Suppose the school canteen offers three main dishes: chicken rice (C), noodles (B) and sticky rice (X), and two drinks: milk (S) and orange juice (O). Minh chooses a main dish and a drink at random. Use a table to describe the sample space.

**Key idea.** a table with the main dishes as rows and the drinks as columns.

**How to start**
1. Draw a table with $3$ rows and $2$ columns.
2. Each cell is a pair (main dish, drink).

**Solution**

The table has $3$ rows C, B, X and $2$ columns S, O, and each cell is one outcome, so

$$\Omega=\{(C, S),\ (C, O),\ (B, S),\ (B, O),\ (X, S),\ (X, O)\}.$$

So the sample space has $3\cdot2=6$ elements.
:::

### Example 2. Rolling a total of at least ten

When outcomes are equally likely, probability is favourable outcomes divided by all outcomes.

:::example
Roll two fair dice. Find the probability of the event "The total score is at least $10$".

**Key idea.** $n=36$; the total can be $10$, $11$ or $12$.

**How to start**
1. List the pairs with totals $10$, $11$, $12$.
2. Work out $\dfrac{k}{36}$.

**Solution**

Each outcome is a pair $(i, j)$, where $i$ and $j$ are the scores on the first and the second die. The sample space has $6\cdot6=36$ equally likely outcomes.

Let $A$ be the event "The total score is not less than $10$", that is the total is $10$, $11$ or $12$.

- Total $10$: $(4, 6)$, $(5, 5)$, $(6, 4)$;
- Total $11$: $(5, 6)$, $(6, 5)$;
- Total $12$: $(6, 6)$.

There are $6$ outcomes favourable to $A$. Hence
$$P(A)=\frac{6}{36}=\frac16.$$

So the probability that the total score is not less than $10$ is $\dfrac16$.
:::

### Example 3. Describing and counting possible outcomes

A two-way table or tree diagram describes the sample space without missing anything.

:::example
Describe the sample space of each experiment and state how many elements it has.

a) Roll a die and record the score.

b) Take a ball at random from a bag containing three balls: blue (B), red (R) and yellow (Y).

c) Toss a coin and record which side lands face up (H for heads, T for tails).

**Solution**

a) We have $\Omega=\{1, 2, 3, 4, 5, 6\}$, with $6$ elements.

b) We have $\Omega=\{B, R, Y\}$, with $3$ elements.

c) We have $\Omega=\{H, T\}$, with $2$ elements.
:::

### Example 4. Comparing events in a two-coin experiment

Comparing events carefully starts with listing the favourable outcomes for each.

:::example
Toss two coins. Consider the events $A$: "The two coins land the same way up" and $B$: "At least one coin shows heads". List the outcomes favourable to $A$ and to $B$.

**Solution**

The sample space is $\Omega=\{(T, T),\ (T, H),\ (H, T),\ (H, H)\}$.

The outcomes favourable to $A$ are $(T, T)$ and $(H, H)$.

The outcomes favourable to $B$ are $(T, H)$, $(H, T)$ and $(H, H)$.

So $A$ has $2$ and $B$ has $3$ favourable outcomes.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Merging different outcomes.** Wrong: tossing two coins has three outcomes. Right: it has four, because $(T, H)$ and $(H, T)$ are two different outcomes.
:::

:::warning
**Using a sample space whose outcomes are not equally likely.**

**Common slip.** When tossing two coins, $P(\text{1 head})=\dfrac13$.

**Why?** The "number of heads" results are not equally likely.

**Try this instead.** $\dfrac24=\dfrac12$.
:::

:::warning
**Forgetting the repeated outcomes with replacement**, such as $(R, R)$. The opposite slip is **including repeated outcomes without replacement**.
:::

:::warning
**Double counting** when rolling two fair dice. Wrong: $P(\text{at least one six})=\dfrac{12}{36}$. Right: $(6, 6)$ is counted once, giving $\dfrac{11}{36}$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Imagine one die is red and the other blue. Would swapping the scores change the result you record? Use your answer to decide how to count.

### Recall

:::exercise Recall
Roll a fair die. Find the probabilities of the following events:

a) $A$: "The score is divisible by $3$".

b) $B$: "The score is a prime number".

::hint
**Key idea.** $P(A)=\dfrac kn$ with $n=6$.

**How to start**
1. List the favourable outcomes.
2. Divide by $6$.

::solution
The sample space is $\Omega=\{1, 2, 3, 4, 5, 6\}$, with $6$ equally likely outcomes (the die is fair).

a) The outcomes favourable to the event $A$ are the numbers divisible by $3$: $3$ and $6$. There are $2$ favourable outcomes, so
$$P(A)=\frac26=\frac13.$$

b) The outcomes favourable to the event $B$ are the prime numbers: $2$, $3$ and $5$. There are $3$ favourable outcomes, so
$$P(B)=\frac36=\frac12.$$

So $P(A)=\dfrac13$ and $P(B)=\dfrac12$.
:::

:::exercise Recall
Describe the sample space of each experiment:

a) Take a pen at random from a box containing four pens: red, blue, black and purple.

b) A family has two children; record the sex of the first child and then of the second (B for boy, G for girl).

::hint
**Key idea.** The sample space is the set of all possible outcomes; with two steps, each outcome is an ordered pair.

**How to start**
1. List the pen colours.
2. Draw a tree diagram for the two children.

::solution
The sample space $\Omega$ is the set of all possible outcomes of the experiment.

a) The pen taken can be red, blue, black or purple. Hence
$$\Omega=\{\text{red}, \text{blue}, \text{black}, \text{purple}\}.$$

The sample space has $4$ elements.

b) Each outcome is a pair $(x, y)$, where $x$ is the sex of the first child and $y$ the sex of the second; each position can be $B$ or $G$. Hence
$$\Omega=\{(B, B),\ (B, G),\ (G, B),\ (G, G)\}.$$

The sample space has $2\cdot2=4$ elements.

So the two sample spaces are $\{\text{red}, \text{blue}, \text{black}, \text{purple}\}$ and $\{(B, B), (B, G), (G, B), (G, G)\}$.

**Answer.** a) $\{\text{red}, \text{blue}, \text{black}, \text{purple}\}$; b) $\{(B, B), (B, G), (G, B), (G, G)\}$.
:::

### Understanding

:::exercise Understanding
Toss two fair coins. Find the probability of the event "At least one coin shows heads".

::hint
**Key idea.** $\Omega$ has $4$ equally likely outcomes.

**How to start**
1. List the outcomes with a head.
2. Work out $\dfrac k4$.

::solution
Write $H$ for heads and $T$ for tails. The sample space is
$$\Omega=\{(T, T),\ (T, H),\ (H, T),\ (H, H)\},$$
with $4$ equally likely outcomes (the coins are fair).

Let $A$ be the event "At least one coin shows heads". The outcomes favourable to $A$ are $(T, H)$, $(H, T)$, $(H, H)$: there are $3$ of them.

Hence $P(A)=\dfrac34$.

So the probability that at least one coin shows heads is $\dfrac34$.
:::

:::exercise Understanding
Toss a coin and then roll a die. Describe the sample space and state its number of elements.

::hint
**Key idea.** Use a table or a tree diagram; the number of elements is $2\cdot6$.

**How to start**
1. Each outcome has the form (side of the coin, score).
2. List the outcomes with $T$, then with $H$.

::solution
Write $H$ for heads and $T$ for tails. Each outcome is a pair $(x, y)$, where $x$ is the side of the coin ($H$ or $T$) and $y$ is the score on the die ($1$, $2$, …, $6$).

Hence
$$\Omega=\{(H, 1), (H, 2), \ldots, (H, 6), (T, 1), (T, 2), \ldots, (T, 6)\}.$$

The coin has $2$ outcomes, and for each of them the die has $6$ outcomes. By the multiplication rule, the number of elements of $\Omega$ is $2\cdot6=12$.

So the sample space has $12$ elements.
:::

:::exercise Understanding
From three cards showing the digits $1$, $2$, $3$, two cards are drawn at random one after the other (without replacement) and placed in the order drawn to make a two-digit number. List the sample space.

::hint
**Key idea.** Without replacement, the two digits are different; the order drawn decides the number.

**How to start**
1. The first card has $3$ possibilities, the second $2$.
2. Write down the numbers formed.

::solution
The two cards are drawn one after the other without replacement, so the tens digit and the units digit are different.

- The first card can be $1$, $2$ or $3$: $3$ ways.
- For each of these, the second card is one of the two remaining cards: $2$ ways.

Listing by the first card, we get the numbers $12$, $13$; $21$, $23$; $31$, $32$.

Hence
$$\Omega=\{12, 13, 21, 23, 31, 32\},$$
with $3\cdot2=6$ elements.

So the sample space is $\{12, 13, 21, 23, 31, 32\}$.
:::

### Application

:::exercise Application
The teacher chooses two of the four students An (A), Binh (B), Chi (C) and Dung (D) at the same time, at random, to tidy the classroom. Describe the sample space.

::hint
**Key idea.** Choosing at the same time means there is no order: $\{A, B\}$ and $\{B, A\}$ are the same.

**How to start**
1. Pair A with each student after A, then B with each student after B, …
2. Count the pairs.

::solution
The two students are chosen together, so order does not matter: each outcome is a group of two students. We write, for example, $AB$ for the outcome "An and Binh are chosen".

Listing by the first name in the group:

- groups with An: $AB$, $AC$, $AD$;
- groups with Binh (without An): $BC$, $BD$;
- the remaining group: $CD$.

Hence
$$\Omega=\{AB, AC, AD, BC, BD, CD\}.$$

So the sample space has $6$ elements.
:::

:::exercise Application
A box contains four cards showing the numbers $1$, $2$, $3$, $4$. Two cards are drawn at random, one after the other.

a) The cards are drawn without replacement. Describe the sample space and state its number of elements.

b) List the outcomes in which the two numbers add up to $5$.

c) If the cards are drawn with replacement, how many elements does the sample space have?

::hint
**Key idea.** a tree diagram or a table; without replacement, the two cards are different.

**How to start**
1. Each first card is followed by $3$ possible second cards.
2. Find the pairs with total $5$, remembering the order.
3. With replacement, each step has $4$ possibilities.

::solution
Each outcome is a pair $(i, j)$, where $i$ is the number on the first card and $j$ the number on the second card.

a) The cards are drawn without replacement, so $i\neq j$. Hence
$$\Omega=\{(i, j)\mid i, j\in\{1, 2, 3, 4\},\ i\neq j\}.$$

There are $4$ ways for the first draw and $3$ ways for the second. By the multiplication rule, $\Omega$ has $4\cdot3=12$ elements.

b) The pairs of different numbers in $\{1, 2, 3, 4\}$ with sum $5$ are $1+4$ and $2+3$. Taking the order of drawing into account, we get the outcomes
$$(1, 4),\ (4, 1),\ (2, 3),\ (3, 2).$$

c) With replacement, the second card can be the same as the first: there are $4$ ways each time. By the multiplication rule, the sample space has $4\cdot4=16$ elements.

So a) the sample space has $12$ elements; b) there are $4$ outcomes with sum $5$; c) the sample space has $16$ elements.

**Answer.** a) $12$; b) $(1, 4), (4, 1), (2, 3), (3, 2)$; c) $16$.
:::

:::exercise Application
Roll two dice. How many outcomes in the sample space have scores that differ by at least $3$?

::hint
**Key idea.** Use the $6\times6$ table; count by each difference.

**How to start**
1. Count the pairs $(i, j)$ with $i-j$ equal to $3$, $4$, $5$.
2. Double, since $j$ can be greater than $i$.

::solution
The pairs with $i-j=3$ are $(4, 1)$, $(5, 2)$, $(6, 3)$; with $i-j=4$: $(5, 1)$, $(6, 2)$; with $i-j=5$: $(6, 1)$. That gives $3+2+1=6$ pairs with $i>j$, and $6$ symmetric pairs with $j>i$.

So there are $12$ outcomes.
:::

### Challenge

:::exercise Challenge
Roll two fair dice. Find the probability that the product of the two scores is a perfect square.

::hint
**Key idea.** The possible perfect squares are $1, 4, 9, 16, 25, 36$.

**How to start**
1. If the two numbers are equal, the product is always a square.
2. Look for pairs of different numbers whose product is $4$, $9$, $16$, ….

::solution
The pairs $(i, i)$ give the product $i^2$: $6$ outcomes. The pairs of different numbers with a square product are $(1, 4)$ and $(4, 1)$ (product $4$); there are no others, because $9=1\cdot9$, $16=2\cdot8$ and $36=4\cdot9$ all need a number greater than $6$. Hence $k=8$ and the probability is $\dfrac{8}{36}=\dfrac29$.

So the required probability is $\dfrac29$.

**Answer.** $\dfrac{2}{9}$.
:::

:::exercise Challenge
Draw two cards at random without replacement from a pack numbered 1 to 6. What is the probability that their sum is divisible by 3 and their product is even?

::hint
List the pairs whose sum is divisible by 3. Which ones have at least one even number?

::solution
There are $6\cdot5/2=15$ equally likely pairs. The pairs with the required sum are $(3,6),(1,2),(1,5),(2,4),(4,5)$. Only $(1,5)$ has an odd product, so the probability is $4/15$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Random experiments and sample spaces](lesson:random-experiments-sample-space)
- [Probability of events in an experiment](lesson:event-probability-experiments)

When you can work through the examples on your own, the [chapter review test](review:g9-probability-models) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
