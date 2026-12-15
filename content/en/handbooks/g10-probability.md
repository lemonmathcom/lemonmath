---
title: Classical probability
slug: classical-probability-grade-10
grade: 10
chapter: probability
description: "Build a sample space, count equally likely outcomes and use complements to calculate probabilities. Includes 9 worked examples and 11 practice questions with hints and solutions."
minutes: 130
---

:::goals
- Describe an experiment by its sample space $\Omega$, and write events and complementary events as subsets of $\Omega$.
- Find probabilities with the classical definition $P(A)=\dfrac{n(A)}{n(\Omega)}$ by listing, by a table or by a tree diagram.
- Use permutations, arrangements and combinations to count $n(\Omega)$ and $n(A)$ when choosing objects or people, seating people or making numbers.
- Use the complementary event and $P(\overline{A})=1-P(A)$ for "at least one" questions.
- Solve real-life problems: is a game fair, drawing lots for groups, checking products.
:::

Roll two fair dice. Would you rather bet on a total of seven or a total of twelve? Both are possible, but there are more ways to make one of them. The key to comparing their chances is to count outcomes that are equally likely.

**Try this.** Draw a six-by-six grid. Use the row for the first die and the column for the second. Shade the cells that give seven, then circle those that give twelve.

## Key facts

### 1. Experiments, sample spaces, events

:::definition Random experiment and sample space
- A **random experiment** (or simply an experiment) is an activity whose result we cannot know in advance, although we know the set of all results that can happen.
- The set of all possible outcomes of the experiment is the **sample space**, written $\Omega$. The number of elements of $\Omega$ is written $n(\Omega)$.
:::

:::definition Event
- An **event** $A$ related to the experiment is a subset of the sample space $\Omega$. Each element of $A$ is called a **favourable outcome** for $A$; the number of favourable outcomes is written $n(A)$.
- $\Omega$ is the **certain event** (it always happens); $\varnothing$ is the **impossible event** (it never happens).
- The **complementary event** of $A$ is $\overline{A}=\Omega\setminus A$. The event $\overline{A}$ happens exactly when $A$ does not.
:::

An event is usually given by a sentence; we write it as the set of outcomes that make the sentence true. Taking the complement means negating the sentence: the complement of "at least one girl" is "no girls at all", **not** "at least one boy". When tossing a coin, write $H$ for heads and $T$ for tails. In an experiment with several steps (rolling twice, drawing one after another), each outcome is an **ordered sequence**; when several objects are taken at once, each outcome is an **unordered group**.

### 2. The classical definition of probability

:::definition Classical definition of probability
Consider an experiment whose sample space $\Omega$ has finitely many outcomes, all **equally likely**. The probability of an event $A$ is
$$P(A)=\frac{n(A)}{n(\Omega)}.$$
:::

The condition "equally likely" is the one people forget. A fair coin, a fair die, identical cards, choosing "at random": these are the signs of it. But if we record the result of rolling two dice as "the total", then the $11$ totals from $2$ to $12$ are **not** equally likely (a total of $2$ happens in one way, a total of $7$ in six ways).

:::theorem Properties of probability
For every event $A$ related to the experiment:
- $0\le P(A)\le 1$;
- $P(\Omega)=1$, $P(\varnothing)=0$;
- $P(\overline{A})=1-P(A)$.
:::

Why? Because $0\le n(A)\le n(\Omega)$, and each outcome belongs to exactly one of the sets $A$, $\overline{A}$, so $n(A)+n(\overline{A})=n(\Omega)$; dividing by $n(\Omega)$ finishes the job. If you ever get a probability greater than $1$ or negative, you have certainly miscounted.

### 3. Tools for counting $n(\Omega)$ and $n(A)$

| Situation | Tool | Example |
|---|---|---|
| Few outcomes, one step | Listing | Roll one die: $\Omega=\{1, 2, 3, 4, 5, 6\}$ |
| Two steps, a few possibilities each | Two-way table | Roll two dice: a $6\times6$ table, $n(\Omega)=36$ |
| Several steps, a later step depends on an earlier one | Tree diagram, multiplication rule | Draw two cards in turn without replacement |
| Arrange $n$ objects in order | Permutations | $n!$ |
| Choose $k$ of $n$ objects **in order** | Arrangements | $P(n, k)=\dfrac{n!}{(n-k)!}$ |
| Choose $k$ of $n$ objects, **order not important** | Combinations | $\binom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$ |
| Repeat an experiment with $m$ outcomes $k$ times | Multiplication rule | $n(\Omega)=m^k$ |

**Tree diagrams.** Each step of the experiment is one level of branches; each path from the root to a "leaf" is one outcome. When identical objects are numbered to tell them apart, the leaves are equally likely and we just count leaves.

Remember that $n(\Omega)$ and $n(A)$ must be counted **the same way**: both unordered (combinations) or both ordered.

### 4. The complement and "at least one" questions

:::theorem Using the complement
$$P(A)=1-P(\overline{A}).$$
For $A$: "at least one ...", the complement $\overline{A}$ is "no ... at all".
:::

Counting "at least one" directly means splitting into many cases, while "none at all" usually has just one. In the same way, the complement of "both kinds" is "only one kind".

### 5. The principle of small probability

:::theorem Principle of small probability
If an event has a very small probability, then in practice, when the experiment is carried out once, we may treat that event as one that will not happen.
:::

How small is "very small" depends on the field: for guessing the answers in a test, $0.001$ is already very small, while aircraft safety demands far smaller numbers.

## Worked examples by topic

### Type 1. Describing the sample space, events and complements

**How to start**
1. Read the experiment carefully: how many steps, does order matter, is there replacement.
2. Choose how to record one outcome (a number, an ordered sequence, an unordered group), then list $\Omega$.
3. For each event given in words, pick the outcomes that make the sentence true; the complement is made of the remaining outcomes.

:::example Forming numbers from cards
A box holds three cards showing the numbers $2$, $4$, $5$. Two cards are drawn at random one after the other (without replacement) and put together to make a two-digit number, the first card drawn being the tens digit.

a) Write down the sample space.

b) Write down the events $A$: "The number is divisible by $4$" and $B$: "The number is greater than $40$".

c) Write down the event $\overline{B}$ and describe it in words.

**Solution**

a) The first card drawn becomes the tens digit, so the order matters. The first card can be chosen in $3$ ways and the second in $2$ ways. The sample space is
$$\Omega=\{24, 25, 42, 45, 52, 54\},$$
so $n(\Omega)=6$.

b) Among these six numbers, the ones divisible by $4$ are $24$ and $52$. The ones greater than $40$ are $42$, $45$, $52$, $54$. Hence
$$A=\{24, 52\},\qquad B=\{42, 45, 52, 54\}.$$

c) The complement of $B$ consists of the outcomes not in $B$:
$$\overline{B}=\Omega\setminus B=\{24, 25\}.$$

This is the event "The number is less than $40$" (which is also "The first card drawn is the $2$").

So $\Omega$ has $6$ outcomes, $A=\{24, 52\}$, $B=\{42, 45, 52, 54\}$ and $\overline{B}=\{24, 25\}$.
:::

:::warning Ordered or unordered?
In the example above, $24$ and $42$ are two different outcomes. But if we choose An and Binh to clean the classroom, "An and Binh" and "Binh and An" are one outcome. Before listing, ask yourself: if I swap two objects, does the outcome change?
:::

### Type 2. Finding probabilities by listing

**How to start**
1. Write down $\Omega$, count $n(\Omega)$ and check that the outcomes are equally likely.
2. List the outcomes favourable to $A$ and count $n(A)$.
3. Compute $P(A)=\dfrac{n(A)}{n(\Omega)}$ and simplify the fraction.

:::example Choosing one of thirty cards
A box holds $30$ identical cards numbered from $1$ to $30$. One card is drawn at random. Find the probability of each event:

a) $A$: "The number on the card is divisible by $3$ or by $5$";

b) $B$: "The number on the card is a prime number".

**Solution**

The sample space is $\Omega=\{1, 2, \ldots, 30\}$, so $n(\Omega)=30$. The cards are identical, so the outcomes are equally likely.

a) From $1$ to $30$ there are $10$ numbers divisible by $3$ and $6$ numbers divisible by $5$. The numbers $15$ and $30$ are divisible by both $3$ and $5$, so they have been counted twice. Hence $n(A)=10+6-2=14$ and
$$P(A)=\frac{14}{30}=\frac{7}{15}.$$

b) The prime numbers not exceeding $30$ are $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$. Hence $n(B)=10$ and
$$P(B)=\frac{10}{30}=\frac13.$$

So $P(A)=\dfrac{7}{15}$ and $P(B)=\dfrac13$.
:::

### Type 3. Rolling two dice: using a table

**How to start**
1. Each outcome is an ordered pair $(i, j)$, where $i$ and $j$ are the scores on the first and second dice; $n(\Omega)=6\cdot6=36$.
2. Draw a $6\times6$ table: rows for $i$, columns for $j$, and in each cell the quantity you need (total, product...).
3. Count the cells that satisfy the condition row by row, then divide by $36$.

:::example Comparing the product and difference of two scores
Two fair dice are rolled. Find the probability of each of the following events:

a) $A$: "The product of the two scores is divisible by $6$";

b) $B$: "The two scores differ by $2$".

**Solution**

Each outcome is a pair $(i, j)$ with $i, j\in\{1, 2, 3, 4, 5, 6\}$. By the multiplication rule, $n(\Omega)=36$, and since both dice are fair the outcomes are equally likely.

a) The table of products $i\cdot j$:

| $i$ \ $j$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 | 5 | **6** |
| 2 | 2 | 4 | **6** | 8 | 10 | **12** |
| 3 | 3 | **6** | 9 | **12** | 15 | **18** |
| 4 | 4 | 8 | **12** | 16 | 20 | **24** |
| 5 | 5 | 10 | 15 | 20 | 25 | **30** |
| 6 | **6** | **12** | **18** | **24** | **30** | **36** |

Counting the bold cells (divisible by $6$) row by row: $1+2+3+2+1+6=15$. Hence $n(A)=15$ and
$$P(A)=\frac{15}{36}=\frac{5}{12}.$$

b) The pairs whose scores differ by $2$ are
$$(1, 3), (3, 1), (2, 4), (4, 2), (3, 5), (5, 3), (4, 6), (6, 4).$$
Hence $n(B)=8$ and $P(B)=\dfrac{8}{36}=\dfrac29$.

So $P(A)=\dfrac{5}{12}$ and $P(B)=\dfrac29$.
:::

:::warning $(1, 3)$ and $(3, 1)$ are two outcomes
Even if the two dice look the same, they are two different objects; picture one red and one blue. If you count "one shows $1$, the other shows $3$" only once, the outcomes are no longer equally likely.
:::

### Type 4. Experiments in several steps: tree diagrams

**How to start**
1. Split the experiment into successive steps; note the number of outcomes of each step (does a later step depend on an earlier one?).
2. Number identical objects, then draw a tree diagram or use the multiplication rule to get $n(\Omega)$.
3. Mark the branches favourable to the event, count and divide.

:::example What changes when you replace the first draw?
A bag holds $2$ red marbles and $2$ blue marbles of the same size. Two marbles are drawn at random one after the other. Find the probability that the two marbles have the same colour in each case:

a) The first marble is not replaced before the second is drawn;

b) The first marble is put back before the second is drawn.

**Solution**

To make the outcomes equally likely, we number the marbles: $R_1$, $R_2$ (red) and $B_1$, $B_2$ (blue). Each outcome is an ordered pair (first marble, second marble).

a) Tree diagram: the first draw has $4$ branches; from each of them the second draw has $3$ branches left. Hence $n(\Omega)=4\cdot3=12$.

Let $A$ be the event "The two marbles have the same colour". The favourable outcomes are $(R_1, R_2)$, $(R_2, R_1)$, $(B_1, B_2)$, $(B_2, B_1)$, so $n(A)=4$ and
$$P(A)=\frac{4}{12}=\frac13.$$

b) There are $4$ marbles in the bag at each draw, so $n(\Omega)=4\cdot4=16$.

Let $B$ be the event "The two marbles have the same colour". Both red: the first marble in $2$ ways, the second in $2$ ways, giving $4$ outcomes; likewise both blue gives $4$ outcomes. Hence $n(B)=8$ and
$$P(B)=\frac{8}{16}=\frac12.$$

So the probability of the same colour is $\dfrac13$ without replacement and $\dfrac12$ with replacement.
:::

### Type 5. Choosing objects or people: combinations

**How to start**
1. Taking objects "at the same time" or "choosing a group" means no order: $n(\Omega)=\binom{n}{k}$.
2. Split the requirement into how many objects come from each kind; choose each kind with combinations and multiply.
3. If there are several separate possibilities (all blue or all red...), add them.

:::example Choosing three pens
A pen pot holds $6$ blue pens, $4$ red pens and $2$ black pens, all of the same design. Three pens are taken out at random at the same time. Find the probability of each event:

a) $A$: "The three pens have the same colour";

b) $B$: "The three pens have three different colours";

c) $C$: "Exactly two of the pens are blue".

**Solution**

Each outcome is a combination of $3$ of the $12$ pens, so $n(\Omega)=\binom{12}{3}=220$.

a) Three blue pens can be chosen in $\binom{6}{3}=20$ ways, three red pens in $\binom{4}{3}=4$ ways; there are only $2$ black pens, so three black pens is impossible. By the addition rule, $n(A)=20+4=24$. Hence
$$P(A)=\frac{24}{220}=\frac{6}{55}.$$

b) Choose $1$ blue, $1$ red and $1$ black pen. By the multiplication rule, $n(B)=6\cdot4\cdot2=48$. Hence
$$P(B)=\frac{48}{220}=\frac{12}{55}.$$

c) Choose $2$ of the $6$ blue pens in $\binom{6}{2}=15$ ways and $1$ of the other $6$ pens (red or black) in $6$ ways. Hence $n(C)=15\cdot6=90$ and
$$P(C)=\frac{90}{220}=\frac{9}{22}.$$

So $P(A)=\dfrac{6}{55}$, $P(B)=\dfrac{12}{55}$ and $P(C)=\dfrac{9}{22}$.
:::

### Type 6. Seating and making numbers: permutations and arrangements

**How to start**
1. Seat $n$ people in $n$ places: $n(\Omega)=n!$. Make numbers with $k$ different digits taken from $n$ non-zero digits: $n(\Omega)=P(n, k)$.
2. Fill the objects or places with conditions first (the ends of a row, the last digit, the first digit...).
3. Objects that must be next to each other: "tie" them into one block, arrange the block with the other objects, then multiply by the number of orders inside the block.

:::example Picking a four-digit number with no repeated digits
Let $X$ be the set of natural numbers with four different digits made from the digits $1$, $2$, $3$, $4$, $5$, $6$. A number in $X$ is chosen at random. Find the probability of each event:

a) $A$: "The number chosen is divisible by $5$";

b) $B$: "The number chosen is even and greater than $4000$".

**Solution**

Each number in $X$ is an arrangement of $4$ of the $6$ digits, so $n(\Omega)=P(6, 4)=360$.

a) A number is divisible by $5$ when its last digit is $0$ or $5$; there is no $0$ here, so the last digit is $5$. The other three digits form an arrangement of $3$ of the remaining $5$ digits: $P(5, 3)=60$ ways. Hence $n(A)=60$ and
$$P(A)=\frac{60}{360}=\frac16.$$

b) Write the number as $\overline{abcd}$. It is greater than $4000$ when $a\in\{4, 5, 6\}$; it is even when $d\in\{2, 4, 6\}$. We split into two cases for $a$.

Case $a$ even ($a=4$ or $a=6$): $2$ choices for $a$; $d$ is an even digit different from $a$, so $2$ choices; $b$ and $c$ come from the remaining $4$ digits in $P(4, 2)=12$ ways. This gives $2\cdot2\cdot12=48$ numbers.

Case $a=5$: $3$ choices for $d$, and $P(4, 2)=12$ ways for $b$, $c$. This gives $3\cdot12=36$ numbers.

Hence $n(B)=48+36=84$ and
$$P(B)=\frac{84}{360}=\frac{7}{30}.$$

So $P(A)=\dfrac16$ and $P(B)=\dfrac{7}{30}$.
:::

:::warning Two conditions on the same digit
In part b), if you take $3$ choices for $a$ and $3$ choices for $d$ and multiply, you also count numbers such as $4\ldots4$, with the digit $4$ twice. When the first and the last digit can take the same value, split into cases.
:::

### Type 7. Using the complement for "at least one"

**How to start**
1. When you see "at least one" or "both kinds", write the complement $\overline{A}$ ("none at all", "only one kind").
2. Compute $P(\overline{A})$.
3. Conclude with $P(A)=1-P(\overline{A})$.

:::example Choosing a group for a presentation
A study group has $5$ boys and $4$ girls. The teacher chooses $3$ of them at random to give a presentation. Find the probability of each event:

a) $A$: "At least one girl is chosen";

b) $B$: "The three people chosen include both boys and girls".

**Solution**

Each outcome is a group of $3$ of the $9$ students, so $n(\Omega)=\binom{9}{3}=84$.

a) The complement $\overline{A}$ is "No girl is chosen", that is, all three are boys: $n(\overline{A})=\binom{5}{3}=10$. Hence
$$P(A)=1-\frac{10}{84}=\frac{74}{84}=\frac{37}{42}.$$

b) The complement $\overline{B}$ is "All three are of the same sex": three boys in $\binom{5}{3}=10$ ways, three girls in $\binom{4}{3}=4$ ways. Hence $n(\overline{B})=14$ and
$$P(B)=1-\frac{14}{84}=\frac{70}{84}=\frac56.$$

So $P(A)=\dfrac{37}{42}$ and $P(B)=\dfrac56$.
:::

:::warning "Choose one girl first, then any two"
Many students count part a) as $4\cdot\binom{8}{2}=112$. That is even bigger than $n(\Omega)=84$, because a group with two or more girls is counted several times (once for each girl playing the "first choice"). The complement avoids this double counting.
:::

### Type 8. Real-life problems

**How to start**
1. Turn the situation into an experiment: what does one outcome look like, are the outcomes equally likely.
2. Name the events you need and count them with the tools of the earlier types.
3. Answer the real question in words (is the game fair, who has the advantage...).

:::example Does each player have the same chance of winning?
An and Binh play a game with two fair dice. If the two scores are equal or differ by $1$, An wins; in all other cases Binh wins. Is this game fair?

**Solution**

The sample space consists of the pairs $(i, j)$ with $i, j\in\{1, 2, \ldots, 6\}$, so $n(\Omega)=36$ and the outcomes are equally likely.

Let $A$ be the event "An wins". There are $6$ pairs with equal scores. The pairs differing by $1$ are $(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)$ and these five pairs in reverse order, that is $10$ pairs. Hence $n(A)=6+10=16$ and
$$P(A)=\frac{16}{36}=\frac49.$$

The event "Binh wins" is $\overline{A}$, so $P(\overline{A})=1-\dfrac49=\dfrac59>\dfrac49$.

So the game is not fair: Binh has the advantage, with a probability of winning of $\dfrac59$ against An's $\dfrac49$.
:::

:::example Drawing lots to form groups
The school football tournament has $8$ teams, including the two strongest, $10A$ and $10B$. The organisers draw $4$ teams at random for group $1$; the other $4$ teams form group $2$. Find the probability that $10A$ and $10B$ are in the same group.

**Solution**

Each way of forming the groups is completely determined by the $4$ teams in group $1$. Hence $n(\Omega)=\binom{8}{4}=70$, and since the draw is random the outcomes are equally likely.

Let $A$ be the event "$10A$ and $10B$ are in the same group".

Case both teams in group $1$: choose $2$ more of the other $6$ teams for group $1$, in $\binom{6}{2}=15$ ways.

Case both teams in group $2$: group $1$ is made of $4$ of the other $6$ teams, in $\binom{6}{4}=15$ ways.

Hence $n(A)=15+15=30$ and
$$P(A)=\frac{30}{70}=\frac37.$$

So the probability that the two strongest teams are in the same group is $\dfrac37\approx0.43$.
:::

A quick check: $10A$ is already in some group; of the $7$ remaining places, $3$ are in the same group as $10A$, so $10B$ lands there with probability $\dfrac37$.

## Practice

### Getting started

:::exercise
A box holds $20$ identical cards numbered from $1$ to $20$. One card is drawn at random. Find the probability of each event:

a) $A$: "The number on the card is divisible by $4$";

b) $B$: "The digits of the number on the card add up to $5$".

::hint
Count the favourable outcomes $n(A)$ and total equally likely outcomes $n(\Omega)$, then divide using $P(A)=\dfrac{n(A)}{n(\Omega)}$.

**Work it through**
1. Write down $n(\Omega)$.
2. List the numbers divisible by $4$ and the numbers whose digits add up to $5$ (remember the two-digit numbers too).

::solution
The sample space is $\Omega=\{1, 2, \ldots, 20\}$, so $n(\Omega)=20$. The cards are identical, so the outcomes are equally likely.

a) The numbers divisible by $4$ are $4$, $8$, $12$, $16$, $20$, so $n(A)=5$ and $P(A)=\dfrac{5}{20}=\dfrac14$.

b) The only one-digit number whose digit sum is $5$ is $5$. The only number from $10$ to $20$ whose digits add up to $5$ is $14$. Hence $B=\{5, 14\}$, $n(B)=2$ and $P(B)=\dfrac{2}{20}=\dfrac{1}{10}$.

So $P(A)=\dfrac14$ and $P(B)=\dfrac{1}{10}$.

**Answer.** $P(A)=\dfrac14$; $P(B)=\dfrac{1}{10}$.
:::

:::exercise
A fair coin is tossed and a fair die is rolled.

a) Write down the sample space.

b) Find the probability of the event $A$: "The coin shows tails and the score on the die is a prime number".

c) Find the probability of the event $B$: "The coin shows heads or the die shows a $6$".

::hint
Record each outcome as an ordered pair, with the coin toss first and the die roll second.

**Work it through**
1. List the $12$ outcomes.
2. For $A$, the coin shows $T$ and the score is in $\{2, 3, 5\}$.
3. For $B$, take every outcome with $H$, and add the outcome $T6$.

::solution
a) Write an outcome as the face of the coin followed by the score, for example $H3$ means "heads, and the die shows $3$". Then
$$\Omega=\{H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6\},$$
so $n(\Omega)=2\cdot6=12$. The coin and the die are fair, so the outcomes are equally likely.

b) We have $A=\{T2, T3, T5\}$, so $n(A)=3$ and $P(A)=\dfrac{3}{12}=\dfrac14$.

c) The outcomes with heads are $H1$, ..., $H6$ ($6$ outcomes); we add the outcome $T6$. Hence $n(B)=7$ and $P(B)=\dfrac{7}{12}$.

So the sample space has $12$ outcomes, $P(A)=\dfrac14$ and $P(B)=\dfrac{7}{12}$.

**Answer.** a) $n(\Omega)=12$; b) $\dfrac14$; c) $\dfrac{7}{12}$.
:::

:::exercise
Two fair dice are rolled. Calculate the probability of each event:

a) $A$: "The total score is $9$";

b) $B$: "The two dice show the same score";

c) $\overline{B}$.

::hint
With $n(\Omega)=36$ equally likely pairs, try finding $P(\overline{B})=1-P(B)$ rather than counting every favourable case.

**Work it through**
1. List the pairs $(i, j)$ with $i+j=9$.
2. Count the pairs $(i, i)$.
3. Use the complement rule for part c).

::solution
Each outcome is an ordered pair $(i, j)$, so $n(\Omega)=36$ and the outcomes are equally likely.

a) The pairs with total $9$ are $(3, 6)$, $(4, 5)$, $(5, 4)$, $(6, 3)$. Hence $n(A)=4$ and $P(A)=\dfrac{4}{36}=\dfrac19$.

b) The pairs with equal scores are $(1, 1)$, $(2, 2)$, ..., $(6, 6)$. Hence $n(B)=6$ and $P(B)=\dfrac{6}{36}=\dfrac16$.

c) The event $\overline{B}$ is "The two dice show different scores". We have $P(\overline{B})=1-P(B)=1-\dfrac16=\dfrac56$.

So $P(A)=\dfrac19$, $P(B)=\dfrac16$ and $P(\overline{B})=\dfrac56$.

**Answer.** a) $\dfrac19$; b) $\dfrac16$; c) $\dfrac56$.
:::

:::exercise
A bag holds $6$ white marbles and $4$ black marbles of the same size. Three marbles are taken out at random at the same time. Find the probability of each event:

a) $A$: "All three marbles are white";

b) $B$: "Exactly two marbles are white";

c) $C$: "At least one marble is black".

::hint
Take $n(\Omega)=\binom{10}{3}$ for the total selections, then use the multiplication rule or the complement for each event.

**Work it through**
1. Compute $n(\Omega)$.
2. Part b): choose $2$ white marbles, then $1$ black marble.
3. Part c): the complement of $C$ is exactly $A$.

::solution
Each outcome is a combination of $3$ of the $10$ marbles, so $n(\Omega)=\binom{10}{3}=120$.

a) Choose $3$ of the $6$ white marbles: $n(A)=\binom{6}{3}=20$. Hence $P(A)=\dfrac{20}{120}=\dfrac16$.

b) Choose $2$ of the $6$ white marbles in $\binom{6}{2}=15$ ways and $1$ of the $4$ black marbles in $4$ ways. Hence $n(B)=15\cdot4=60$ and $P(B)=\dfrac{60}{120}=\dfrac12$.

c) The complement of $C$ is "No black marble", that is, all three are white, which is exactly the event $A$. Hence $P(C)=1-P(A)=1-\dfrac16=\dfrac56$.

So $P(A)=\dfrac16$, $P(B)=\dfrac12$ and $P(C)=\dfrac56$.

**Answer.** a) $\dfrac16$; b) $\dfrac12$; c) $\dfrac56$.
:::

### Putting the ideas to work

:::exercise
Six different books, $2$ on Maths, $2$ on Physics and $2$ on Chemistry, are put in a row on a shelf in random order. Find the probability of each event:

a) $A$: "The two Maths books are next to each other";

b) $B$: "The two books on each subject are next to each other".

::hint
Treat books that must stay together as one block. Remember to count the different orders within each block.

**Work it through**
1. $n(\Omega)=6!$.
2. Part a): one Maths block and the $4$ other books, times the number of orders inside the block.
3. Part b): three blocks, each with $2$ orders inside.

::solution
Each arrangement is a permutation of the $6$ books, so $n(\Omega)=6!=720$.

a) Treat the two Maths books as one block. Arranging this block with the $4$ other books (that is, $5$ objects) can be done in $5!=120$ ways; inside the block the two Maths books can be swapped in $2$ ways. Hence $n(A)=120\cdot2=240$ and
$$P(A)=\frac{240}{720}=\frac13.$$

b) Treat each pair of books on the same subject as a block. The $3$ blocks can be arranged in $3!=6$ ways. Each block can be swapped inside in $2$ ways, giving $2^3=8$ ways. Hence $n(B)=6\cdot8=48$ and
$$P(B)=\frac{48}{720}=\frac{1}{15}.$$

So $P(A)=\dfrac13$ and $P(B)=\dfrac{1}{15}$.

**Answer.** a) $\dfrac13$; b) $\dfrac{1}{15}$.
:::

:::exercise
The class music group has $6$ boys and $8$ girls. Four of them are chosen at random to sing together. Find the probability that more girls than boys are chosen.

::hint
Split the selection into separate non-overlapping cases, count each one with combinations, and add the results.

**Work it through**
1. $n(\Omega)=\binom{14}{4}$.
2. "More girls than boys" with $4$ people: $3$ girls and $1$ boy, or $4$ girls.
3. Count each case and add.

::solution
Each outcome is a group of $4$ of the $14$ students, so $n(\Omega)=\binom{14}{4}=1001$.

Let $A$ be the event "More girls than boys are chosen". With $4$ people this happens when there are $3$ girls and $1$ boy, or $4$ girls.

Case $3$ girls, $1$ boy: $\binom{8}{3}\cdot\binom{6}{1}=56\cdot6=336$ ways.

Case $4$ girls: $\binom{8}{4}=70$ ways.

Hence $n(A)=336+70=406$ and
$$P(A)=\frac{406}{1001}=\frac{58}{143}.$$

So the probability that more girls than boys are chosen is $\dfrac{58}{143}$.

**Answer.** $\dfrac{58}{143}$.
:::

:::exercise
A multiple-choice test has $5$ questions; each question has $4$ options, of which exactly $1$ is correct. A student who has not revised chooses one option at random for each question.

a) Find the probability that the student answers at least one question correctly.

b) Find the probability that the student answers all $5$ questions correctly. What does the principle of small probability say about this?

::hint
There are $4^5$ equally likely answer patterns. Would counting the opposite event save you some work?

**Work it through**
1. Each outcome is a sequence of $5$ choices, each with $4$ possibilities.
2. The complement of "at least one correct" is "all $5$ wrong".
3. All $5$ correct is a single outcome.

::solution
Each outcome is a sequence of the $5$ options chosen for the $5$ questions. Each question has $4$ choices, so $n(\Omega)=4^5=1024$. The student chooses at random, so the outcomes are equally likely.

a) Let $A$ be the event "At least one answer is correct". The complement $\overline{A}$ is "All $5$ answers are wrong". Each question has $3$ wrong options, so $n(\overline{A})=3^5=243$. Hence
$$P(A)=1-\frac{243}{1024}=\frac{781}{1024}\approx0.763.$$

b) Let $B$ be the event "All $5$ answers are correct". There is only one favourable outcome (the correct option for every question), so
$$P(B)=\frac{1}{1024}\approx0.001.$$

This probability is very small. By the principle of small probability, in practice we may treat getting all $5$ questions right by guessing as something that will not happen.

So the probability of at least one correct answer is $\dfrac{781}{1024}$, and the probability of all five correct is $\dfrac{1}{1024}$.

**Answer.** a) $\dfrac{781}{1024}\approx0.763$; b) $\dfrac{1}{1024}\approx0.001$.
:::

:::exercise
Lan, Mai and Ngoc hang their three hats on a rack. When they leave the lights are off, so each of them takes a hat at random. Find the probability of each event:

a) $A$: "Nobody takes her own hat";

b) $B$: "Exactly one of them takes her own hat".

::hint
Sketch a quick tree diagram or use $3!$ permutations to make sure you capture every possible ordering.

**Work it through**
1. Draw a tree: Lan chooses first ($3$ branches), then Mai ($2$ branches), and Ngoc gets the last hat.
2. Write each outcome as a triple (Lan's hat, Mai's hat, Ngoc's hat).
3. Mark the branches that satisfy each event.

::solution
Call the hats of Lan, Mai and Ngoc $L$, $M$, $N$. Each outcome is a triple (hat taken by Lan, by Mai, by Ngoc), which is a permutation of $L$, $M$, $N$. On the tree diagram Lan has $3$ choices, Mai $2$ and Ngoc $1$, so $n(\Omega)=3!=6$:
$$\Omega=\{LMN, LNM, MLN, MNL, NLM, NML\}.$$

a) Nobody has her own hat when the first letter is not $L$, the second is not $M$ and the third is not $N$. These are $MNL$ and $NLM$. Hence $n(A)=2$ and $P(A)=\dfrac26=\dfrac13$.

b) Exactly one has her own hat: $LNM$ (only Lan), $NML$ (only Mai), $MLN$ (only Ngoc). Hence $n(B)=3$ and $P(B)=\dfrac36=\dfrac12$.

So $P(A)=\dfrac13$ and $P(B)=\dfrac12$.

**Answer.** a) $\dfrac13$; b) $\dfrac12$.
:::

:::exercise
A batch of $15$ products contains $2$ faulty ones. An inspector takes $3$ products at random at the same time. If all $3$ are good, the batch is accepted; otherwise it is sent back. Find the probability that the batch is accepted and the probability that it is sent back.

::hint
Use combinations to count the selections, and switch to the complement whenever counting unwanted cases is faster.

**Work it through**
1. $n(\Omega)=\binom{15}{3}$.
2. "Accepted": the $3$ products come from the $13$ good ones.
3. "Sent back" is the complement.

::solution
Each outcome is a group of $3$ of the $15$ products, so $n(\Omega)=\binom{15}{3}=455$.

Let $A$ be the event "The batch is accepted", that is, all $3$ products taken are good. There are $15-2=13$ good products, so $n(A)=\binom{13}{3}=286$ and
$$P(A)=\frac{286}{455}=\frac{22}{35}\approx0.63.$$

The event "The batch is sent back" is $\overline{A}$, so
$$P(\overline{A})=1-\frac{22}{35}=\frac{13}{35}\approx0.37.$$

So the probability that the batch is accepted is $\dfrac{22}{35}$ and the probability that it is sent back is $\dfrac{13}{35}$.

**Answer.** Accepted: $\dfrac{22}{35}$; sent back: $\dfrac{13}{35}$.
:::

### Challenge questions

:::exercise
Three fair dice are rolled together. Which is more likely, "The total score is $9$" or "The total score is $10$"? Find the probability of each event.

::hint
Group the rolls by their three scores, then count the distinct orders. What changes when two scores coincide?

**Work it through**
1. List the ways of writing $9$ and $10$ as a sum of three numbers from $1$ to $6$, ignoring order.
2. Three different numbers give $6$ ordered outcomes, exactly two equal numbers give $3$, three equal numbers give $1$.
3. Add up, divide by $216$ and compare.

::solution
Each outcome is an ordered triple of the scores on the three dice, so $n(\Omega)=6^3=216$, and the outcomes are equally likely.

Let $A$ be the event "The total score is $9$" and $B$ the event "The total score is $10$".

The ways of writing $9$ as a sum of three numbers from $1$ to $6$ (ignoring order), with the number of ordered outcomes for each:
$$1+2+6\ (6),\quad 1+3+5\ (6),\quad 1+4+4\ (3),\quad 2+2+5\ (3),\quad 2+3+4\ (6),\quad 3+3+3\ (1).$$
Hence $n(A)=6+6+3+3+6+1=25$.

In the same way for a total of $10$:
$$1+3+6\ (6),\quad 1+4+5\ (6),\quad 2+2+6\ (3),\quad 2+3+5\ (6),\quad 2+4+4\ (3),\quad 3+3+4\ (3).$$
Hence $n(B)=6+6+3+6+3+3=27$.

Therefore
$$P(A)=\frac{25}{216},\qquad P(B)=\frac{27}{216}=\frac18.$$

So the event "The total score is $10$" is more likely: $P(B)=\dfrac18$, while $P(A)=\dfrac{25}{216}$.

**Answer.** Total $9$: $\dfrac{25}{216}$; total $10$: $\dfrac18$; a total of $10$ is more likely.
:::

:::exercise
A regular octagon $A_1A_2\ldots A_8$ is inscribed in a circle with centre $O$. Three vertices of the octagon are chosen at random. Find the probability of each event:

a) $M$: "The three vertices chosen form a right-angled triangle";

b) $K$: "The three vertices chosen form a triangle none of whose sides is a side of the octagon".

::hint
For part a), look for diameters. For part b), count the triangles that share one or two sides with the octagon.

**Work it through**
1. $n(\Omega)=\binom{8}{3}$.
2. Part a): $4$ diagonals pass through $O$; choose one diameter, then the third vertex.
3. Part b): count the triangles with exactly $2$ and exactly $1$ side on the octagon, then take the complement.

::solution
No three vertices of the octagon are collinear, so every choice of $3$ vertices gives a triangle. Hence $n(\Omega)=\binom{8}{3}=56$.

a) The three vertices lie on the circle with centre $O$, so the triangle is right-angled exactly when one of its sides is a diameter. Opposite vertices give $4$ diameters: $A_1A_5$, $A_2A_6$, $A_3A_7$, $A_4A_8$. There are $4$ ways to choose a diameter and $6$ ways to choose the third vertex from the other $6$. A triangle cannot have two diameters as sides (that would need $4$ vertices), so no triangle is counted twice. Hence $n(M)=4\cdot6=24$ and
$$P(M)=\frac{24}{56}=\frac37.$$

b) Since the octagon has $8>3$ vertices, no triangle has all three sides on the octagon.

A triangle with exactly $2$ sides on the octagon has three consecutive vertices; each such triangle is determined by its middle vertex, so there are $8$ of them.

A triangle with exactly $1$ side on the octagon: choose that side in $8$ ways; the third vertex is neither end of the side nor next to either end, so there are $8-4=4$ choices. This gives $8\cdot4=32$ triangles.

Hence $n(K)=56-8-32=16$ and
$$P(K)=\frac{16}{56}=\frac27.$$

So $P(M)=\dfrac37$ and $P(K)=\dfrac27$.

**Answer.** a) $\dfrac37$; b) $\dfrac27$.
:::

## Check your understanding

Count the outcomes in the sample space and check that they’re equally likely before dividing. For an ‘at least one’ question, consider counting the cases where the event never happens.

If you roll a three and a four, does swapping the dice change the total? Does it change the ordered pair? Your sample space needs to reflect that distinction.

**Related lessons**

- [Events and the classical definition of probability](lesson:events-classical-probability)
- [Practising classical probability](lesson:probability-practice)
- [Permutations, arrangements and combinations](lesson:permutations-combinations)
