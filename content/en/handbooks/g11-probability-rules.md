---
title: "Probability rules"
slug: probability-rules-grade-11
grade: 11
chapter: probability-rules
description: "Explore probability rules with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

One delivery has a 92% chance of arriving on time and another has an 85% chance. If the deliveries are independent, how likely is it that exactly one arrives late?

To get this right, you need to know when to add probabilities and when to multiply them. This guide covers unions, intersections and independent events, along with the addition and multiplication rules.

## Key ideas

:::definition Union, intersection and complement of events
Let $A$ and $B$ be two events of the same experiment.
- The **union** $A\cup B$ occurs when **at least one** of $A$, $B$ occurs.
- The **intersection** $A\cap B$ (also written $AB$) occurs when **both** $A$ and $B$ occur.
- The **complement** of $A$, written $\overline A$, occurs when $A$ does not occur.
:::

:::definition Mutually exclusive events
Two events $A$ and $B$ are **mutually exclusive** if they cannot occur together, that is $A\cap B=\varnothing$. Then $P(AB)=0$.
:::

:::definition Independent events
Two events $A$ and $B$ are **independent** if the occurrence or non-occurrence of one does not change the probability of the other. Then
$$P(AB)=P(A)\,P(B).$$
Conversely, if $P(AB)=P(A)\,P(B)$ then $A$ and $B$ are independent.
:::

:::theorem The addition rule for probability
For any two events $A$ and $B$ of the same experiment,
$$P(A\cup B)=P(A)+P(B)-P(AB).$$
:::

:::theorem Mutually exclusive events and the complement
- If $A$ and $B$ are mutually exclusive then $P(A\cup B)=P(A)+P(B)$.
- For every event $A$, $P(\overline A)=1-P(A)$.
- If $A$ and $B$ are independent then $P(A\cup B)=P(A)+P(B)-P(A)\,P(B)$.
:::

:::theorem Multiplication rule for independent events
Two events $A$ and $B$ are independent if and only if

$$P(A\cap B)=P(A)P(B).$$

Therefore, if $A$ and $B$ are known to be independent, the probability that **both** occur is the product of their probabilities. Conversely, when the three probabilities are known, this equation tests independence.
:::

## Worked examples

### Example 1. Telling unions and intersections apart

Use this to tell unions from intersections before you calculate anything.

:::example
Decide whether each statement is true or false.

a) The event $A\cup B$ occurs when at least one of $A$, $B$ occurs.

b) If $A\cap B=\varnothing$ then $A$ and $B$ are always independent.

c) If $P(AB)=P(A)\,P(B)$ then $A$ and $B$ are independent.

d) The event $A\cup B$ occurs only when both $A$ and $B$ occur.

**Key idea.** The definitions.

**How to start**
1. Compare each statement with the definition.
2. Distinguish mutually exclusive from independent.

**Solution**

a) **True.** By definition, the union $A\cup B$ occurs exactly when at least one of $A$, $B$ occurs.

b) **False.** If $A\cap B=\varnothing$ (the events are mutually exclusive) then $P(AB)=0$. Two events are independent when $P(AB)=P(A)P(B)$; if $P(A)>0$ and $P(B)>0$ then $P(A)P(B)>0$, which differs from $P(AB)=0$. For example, roll a fair die with $A=\{1\}$ and $B=\{2\}$: $A\cap B=\varnothing$ but $P(AB)=0\ne\dfrac1{36}=P(A)P(B)$.

c) **True.** By definition, the events $A$ and $B$ are independent when $P(AB)=P(A)\,P(B)$.

d) **False.** The event $A\cup B$ occurs when at least one of the two events occurs, not necessarily both. The event "both $A$ and $B$ occur" is the intersection $A\cap B$.

So statements a), c) are true; statements b), d) are false.

**Answer.** a) True; b) False; c) True; d) False.
:::

### Example 2. At least one head in three tosses

An event like at least one head is often easiest through its complement.

:::example
A fair coin is tossed three times. Find the probability of at least one head.

**Key idea.** Use the complement "all three tosses are tails".

**How to start**
1. Find the probability that all three are tails.
2. Subtract from $1$.

**Solution**

Let $A$ be the event "at least one head". The complement $\overline A$ is the event "all three tosses are tails".

The coin is fair, so on each toss the probability of tails is $\dfrac12$, and the tosses are independent. Hence
$$P(\overline A)=\frac12\cdot\frac12\cdot\frac12=\left(\frac12\right)^3=\frac18.$$

So $P(A)=1-P(\overline A)=1-\dfrac18=\dfrac78$.

So the probability of at least one head is $\dfrac78$.
:::

### Example 3. Scoring from two independent shots

The multiplication rule only works when the events really are independent, so check that first.

:::example
A footballer takes two independent shots. The probabilities of scoring with the first and second shots are $0.75$ and $0.6$, respectively. Find the probability that the player scores exactly one goal.

**Key idea.** “exactly one” consists of two mutually exclusive cases: score then miss, or miss then score.

**How to start**
1. Find the probability of each case using multiplication.
2. Add the two results.

**Solution**

Let $A$ be the event "the first shot scores" and $B$ the event "the second shot scores". The shots are independent, with $P(A)=0.75$ and $P(B)=0.6$. Hence $P(\overline A)=0.25$ and $P(\overline B)=0.4$.

The player scores exactly one goal in two mutually exclusive cases:

- scores with the first shot and misses with the second: $P\left(A\cap\overline B\right)=0.75\cdot0.4=0.3$;
- misses with the first shot and scores with the second: $P\left(\overline A\cap B\right)=0.25\cdot0.6=0.15$.

By the addition rule for mutually exclusive events,
$$P(\text{exactly one goal})=0.3+0.15=0.45.$$

So the probability that the player scores exactly one goal is $0.45$.
:::

### Example 4. Overlapping events in a pack of cards

A pack of cards is a familiar place to practise spotting events that overlap.

:::example
A card is drawn at random from a standard deck of $52$ cards. Let $A$ be "a heart is drawn" and $B$ be "a king is drawn". Find $P(A\cup B)$ and $P(A\cap B)$.

**Solution**

There are $13$ hearts and $4$ kings. The intersection $A\cap B$ contains only the king of hearts, that is $1$ outcome. The union $A\cup B$ contains the $13$ hearts and the other $3$ kings (not hearts), a total of $16$ outcomes. So
$$P(A\cap B)=\frac1{52},\qquad P(A\cup B)=\frac{16}{52}=\frac4{13}.$$

So $P(A\cap B)=\dfrac1{52}$ and $P(A\cup B)=\dfrac4{13}$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Multiplying whenever the word “and” appears.** Wrong: always write $P(A\cap B)=P(A)P(B)$. This rule requires $A$ and $B$ to be independent. First check the design of the experiment or verify $P(A\cap B)=P(A)P(B)$.
:::

:::warning
**Multiplying to find “at least one”.** The product $P(A)P(B)$ gives the probability that both events occur, not that at least one occurs. Usually use $1-P(\overline A\cap\overline B)$.
:::

:::warning
**Treating mutually exclusive events as independent.** If $P(A)>0$, $P(B)>0$ and $A$, $B$ are mutually exclusive, then $P(A\cap B)=0$ but $P(A)P(B)>0$; they are not independent.
:::

:::warning
**Assuming that two draws are independent.** Without replacement, the first draw changes the contents of the box. Use the multiplication rule for independent events only when the question or the model guarantees independence.

The first two are where most people slip. Before you multiply, ask yourself: are these two events really independent?
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Write down which events can happen together. If you add their probabilities, have you counted an overlap twice?

### Recall

:::exercise Recall
Roll a fair die. Find the probability that the number is even or divisible by $3$.

::hint
**Key idea.** $P(A\cup B)=P(A)+P(B)-P(AB)$.

**How to start**
1. List $A=\{2,4,6\}$ and $B=\{3,6\}$.
2. Find the intersection, then apply the rule.

::solution
Let $A$ be the event "the number is even" and $B$ the event "the number is divisible by $3$". The die is fair, so the $6$ outcomes $1, 2, 3, 4, 5, 6$ are equally likely.

$A=\{2, 4, 6\}$, so $P(A)=\dfrac36$; and $B=\{3, 6\}$, so $P(B)=\dfrac26$. The intersection is $A\cap B=\{6\}$, so $P(A\cap B)=\dfrac16$.

Applying the addition rule $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, we get
$$P(A\cup B)=\frac36+\frac26-\frac16=\frac46=\frac23.$$

So the probability that the number is even or divisible by $3$ is $\dfrac23$.
:::

:::exercise Recall
Roll a fair die. Let $A$ be "the number is divisible by $3$" and $B$ be "the number is odd". Describe $A\cup B$ and $A\cap B$ and find their probabilities.

::hint
**Key idea.** List the favourable outcomes; union and intersection.

**How to start**
1. List $A$ and $B$.
2. Find the union and the intersection, then divide by $6$.

::solution
The sample space is $\Omega=\{1,2,3,4,5,6\}$, which has $6$ equally likely outcomes.

The event $A$, "the number is divisible by $3$", gives $A=\{3,6\}$. The event $B$, "the number is odd", gives $B=\{1,3,5\}$.

The union $A\cup B$ is the event "the number is divisible by $3$ or is odd", consisting of the outcomes in at least one of the two sets: $A\cup B=\{1,3,5,6\}$.

The intersection $A\cap B$ is the event "the number is both divisible by $3$ and odd", consisting of the outcomes in both sets: $A\cap B=\{3\}$.

Hence $n(A\cup B)=4$ and $n(A\cap B)=1$, so
$$P(A\cup B)=\frac46=\frac23,\qquad P(A\cap B)=\frac16.$$

So $P(A\cup B)=\dfrac23$ and $P(A\cap B)=\dfrac16$.
:::

### Understanding

:::exercise Understanding
A fair die is rolled and a fair coin is tossed. Find the probability that the die score is a multiple of $3$ and the coin shows tails.

::hint
**Key idea.** The die and coin results are independent, so the probability of the intersection is the product of the two probabilities.

**How to start**
1. Find the probability that the score is $3$ or $6$.
2. Multiply by the probability of tails.

::solution
Let $A$ be the event "the die score is a multiple of $3$" and $B$ the event "the coin shows tails". Rolling the die and tossing the coin do not affect each other, so $A$ and $B$ are independent and $P(A\cap B)=P(A)P(B)$.

The die has $6$ equally likely faces; the multiples of $3$ are $3$ and $6$, so there are $2$ favourable outcomes. Hence $P(A)=\dfrac26=\dfrac13$.

The coin is fair, so $P(B)=\dfrac12$.

By the multiplication rule,
$$P(A\cap B)=P(A)\cdot P(B)=\frac13\cdot\frac12=\frac16.$$

So the probability that the die score is a multiple of $3$ and the coin shows tails is $\dfrac16$.
:::

:::exercise Understanding
A fair coin is tossed three times. Let $A$ be "at least two heads" and $B$ be "the first toss is a tail". Find $P(A\cup B)$ and $P(A\cap B)$.

::hint
**Key idea.** There are $8$ equally likely outcomes.

**How to start**
1. List the outcomes favourable to $A$ and to $B$ (H: head, T: tail).
2. Find the union and the intersection.

::solution
Let $H$ denote heads and $T$ denote tails. Tossing a fair coin three times gives $2^3=8$ equally likely outcomes.

The event $A$, "at least two heads", gives $A=\{HHH,HHT,HTH,THH\}$, which has $4$ outcomes.

The event $B$, "the first toss is a tail", gives $B=\{THH,THT,TTH,TTT\}$, which has $4$ outcomes.

The only outcome in both $A$ and $B$ is $THH$, so $A\cap B=\{THH\}$ and $n(A\cap B)=1$.

The union has $n(A\cup B)=4+4-1=7$ outcomes.

Hence
$$P(A\cup B)=\frac78,\qquad P(A\cap B)=\frac18.$$

So $P(A\cup B)=\dfrac78$ and $P(A\cap B)=\dfrac18$.
:::

:::exercise Understanding
Given $P(A)=0.5$, $P(B)=0.4$ and $P(AB)=0.2$, find $P(A\cup B)$ and the probability that neither event occurs.

::hint
**Key idea.** The addition rule; the complement of a union.

**How to start**
1. Find $P(A\cup B)$.
2. Subtract the result from $1$.

::solution
Applying the addition rule $P(A\cup B)=P(A)+P(B)-P(AB)$, we have
$$P(A\cup B)=0.5+0.4-0.2=0.7.$$

The event "neither $A$ nor $B$ occurs" is the complement of $A\cup B$, that is $\overline{A\cup B}$. Hence
$$P\left(\overline{A\cup B}\right)=1-P(A\cup B)=1-0.7=0.3.$$

So $P(A\cup B)=0.7$ and the probability that neither event occurs is $0.3$.
:::

### Application

:::exercise Application
Let $A$ and $B$ be independent events with $P(A)=0.3$ and $P(B)=0.8$. Is each statement true or false?

a) $P(A\cap B)=0.24$.

b) $P(\overline A\cap B)=0.56$.

c) $P(A\cup B)=0.86$.

d) $A$ and $B$ are mutually exclusive.

::hint
**Key idea.** Use multiplication for the intersection and the addition rule $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**How to start**
1. Find $P(A\cap B)$ and $P(\overline A\cap B)$.
2. Use the addition rule for the union.
3. Compare $P(A\cap B)$ with $0$ to test mutual exclusivity.

::solution
Since $A$ and $B$ are independent, $P(A\cap B)=P(A)P(B)$; also $\overline A$ and $B$ are independent.

a) **True.** We have $P(A\cap B)=0.3\cdot0.8=0.24$.

b) **True.** We have $P(\overline A)=1-0.3=0.7$. Since $\overline A$ and $B$ are independent, $P(\overline A\cap B)=0.7\cdot0.8=0.56$.

c) **True.** By the addition rule, $P(A\cup B)=P(A)+P(B)-P(A\cap B)=0.3+0.8-0.24=0.86$.

d) **False.** Two events are mutually exclusive when $P(A\cap B)=0$. Here $P(A\cap B)=0.24>0$, so $A$ and $B$ are not mutually exclusive.

So statements a), b), c) are true; statement d) is false.

**Answer.** a) True; b) True; c) True; d) False.
:::

:::exercise Application
Two independent deliveries have probabilities $0.92$ and $0.85$ of arriving on time. What is the probability, as a percentage, that exactly one delivery is late? Round to one decimal place.

::hint
**Key idea.** “exactly one delivery is late” consists of: the first is on time and the second is late; or the first is late and the second is on time.

**How to start**
1. Find the probability that each delivery is late.
2. Find and add the probabilities of the two mutually exclusive cases.
3. Convert to a percentage and round.

::solution
Let $A$ be the event that the first delivery is late and $B$ be the event that the second delivery is late. The deliveries are independent, with probabilities $0.92$ and $0.85$ of arriving on time. Hence $P(A)=1-0.92=0.08$ and $P(B)=1-0.85=0.15$.

Exactly one delivery is late in two mutually exclusive cases:

- the first is on time and the second is late: $0.92\cdot0.15=0.138$;
- the first is late and the second is on time: $0.08\cdot0.85=0.068$.

Therefore
$$P=0.138+0.068=0.206.$$

As a percentage, $0.206=20.6\%$ (already to one decimal place).

So the probability that exactly one delivery is late is $20.6\%$.
:::

:::exercise Application
Revisit fractions. Two cards are drawn one after the other from a standard deck of $52$ cards, each card being returned to the deck after it is drawn. Find the probability that both cards are hearts.

::hint
**Key idea.** With replacement, the two draws are independent.

**How to start**
1. Find the probability of a heart on one draw.
2. Multiply the two probabilities.

::solution
Let $A_1$ be the event "the first card is a heart" and $A_2$ the event "the second card is a heart".

The deck has $52$ cards, of which $13$ are hearts. Each card is returned to the deck after it is drawn, so the deck always has all $52$ cards and the second draw does not depend on the first. Hence $A_1$ and $A_2$ are independent and
$$P(A_1)=P(A_2)=\frac{13}{52}=\frac14.$$

Both cards being hearts is the event $A_1A_2$, so
$$P(A_1A_2)=P(A_1)\,P(A_2)=\frac14\cdot\frac14=\frac1{16}.$$

So the probability that both cards are hearts is $\dfrac1{16}$.
:::

### Challenge

:::exercise Challenge
Prove that if $A$ and $B$ are independent, then $A$ and $\overline B$ are also independent.

::hint
**Key idea.** $A=AB\cup A\overline B$ and these two events are mutually exclusive, so $P(A)=P(AB)+P(A\overline B)$.

**How to start**
1. Express $P(A\overline B)$ using $P(A)$ and $P(AB)$.
2. Substitute $P(AB)=P(A)P(B)$.

::solution
Suppose $A$ and $B$ are independent, that is $P(AB)=P(A)\,P(B)$. We need to prove that $P(A\overline B)=P(A)\,P(\overline B)$.

The event $A$ is the union of the two mutually exclusive events $AB$ and $A\overline B$ (according to whether $B$ occurs or not), so
$$P(A)=P(AB)+P(A\overline B),\ \text{hence}\ P(A\overline B)=P(A)-P(AB).$$

Substituting $P(AB)=P(A)\,P(B)$, we obtain
$$\begin{aligned}P(A\overline B)&=P(A)-P(A)\,P(B)\\&=P(A)\,\bigl(1-P(B)\bigr)\\&=P(A)\,P(\overline B).\end{aligned}$$

So if $A$ and $B$ are independent, then $A$ and $\overline B$ are also independent.
:::

:::exercise Challenge
A bag contains 4 red balls and 5 blue balls. You draw two at random without replacement. What is the probability that exactly one is red?

::hint
The red ball could come first or second. How many balls remain in the bag after the first draw?

::solution
The probability of red then blue is $\frac49\cdot\frac58$. For blue then red it is $\frac59\cdot\frac48$. These outcomes cannot occur together, so we add their probabilities to get $\frac59$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Union, intersection and independent events](lesson:union-intersection-events)
- [The addition rule](lesson:addition-rule)
- [The multiplication rule for independent events](lesson:multiplication-rule)

Once the examples feel comfortable, try the [chapter review test](review:probability-rules), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
