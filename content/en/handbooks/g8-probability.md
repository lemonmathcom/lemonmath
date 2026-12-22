---
title: "Probability of events (Grade 8)"
slug: probability-of-events-grade-8
grade: 8
chapter: g8-probability
description: "Explore probability of events (Grade 8) with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

Toss two fair coins. Are you just as likely to get one head and one tail as you are to get two heads? Try labelling the coins before you count.

Labelling the coins is exactly the habit this chapter builds. This guide helps you list outcomes, calculate probability as a ratio and see why experimental and theoretical results draw closer as the number of trials grows.

## Key ideas

:::definition Experiment and possible outcomes
A **random experiment** (an experiment for short) is an activity whose result we cannot predict, but for which we know all the results that can occur. Each such result is called a **possible outcome**. The set of all possible outcomes is called the **sample space** of the experiment.
:::

:::definition Favourable outcome
Each possible outcome that makes the event $E$ happen is called a **favourable outcome** for $E$.
:::

:::theorem Calculating probability as a ratio
Suppose an experiment has $n$ possible outcomes that are equally likely. If the event $E$ has $k$ favourable outcomes, then the **probability** of $E$, written $P(E)$, is
$$P(E)=\frac{k}{n}.$$
:::

:::definition Experimental probability
Suppose we carry out an experiment $n$ times and the event $E$ occurs $m$ times. The **experimental probability** of $E$ is
$$\frac{m}{n}=\frac{\text{number of times }E\text{ occurs}}{\text{total number of trials}}.$$
:::

## Worked examples

### Example 1. Getting two different results in two tosses

Use this when outcomes are equally likely and you need to count the favourable ones.

:::example
A fair coin is tossed twice. Find the probability of the event "the two faces are different" and the event "both faces are heads".

**Key idea.** List the $4$ outcomes $TT$, $TH$, $HT$, $HH$.

**How to start**
1. Pick the favourable outcomes for each event.
2. Work out the ratio with $n=4$.

**Solution**

Let $H$ denote heads and $T$ denote tails. When a fair coin is tossed twice, the possible outcomes are $HH$, $HT$, $TH$, $TT$. There are $n=4$ possible outcomes, all equally likely.

The event "the two faces are different" has favourable outcomes $TH$ and $HT$, so $k=2$. The probability is $\dfrac24=\dfrac12$.

The event "both faces are heads" has one favourable outcome, $HH$, so $k=1$. The probability is $\dfrac14$.

So the probability that the two faces are different is $\dfrac12$ and the probability that both faces are heads is $\dfrac14$.
:::

### Example 2. Estimating the chance of a very hot day

Records of past days give an experimental probability, which is the best estimate we have for the future.

:::example
Suppose that in $40$ summer days, $14$ were very hot days. Estimate the probability that a summer day is very hot and predict the number of very hot days in the next $60$ summer days.

**Key idea.** Experimental probability, then multiply by the number of days.

**How to start**
1. Work out $\dfrac{14}{40}$.
2. Multiply by $60$.

**Solution**

The experimental probability is $\dfrac{14}{40}=35\%$. The predicted number of very hot days is $60\cdot0.35=21$.

So the probability is about $35\%$ and we predict about $21$ very hot days.
:::

### Example 3. Listing the outcomes of two coin tosses

Listing every outcome is the foundation, and a table or tree diagram keeps you from missing one.

:::example
A coin is tossed twice in a row. List the possible outcomes.

**Solution**

Each toss has two possibilities, T or H. We write the outcomes in the order first toss, second toss:
$$TT,\quad TH,\quad HT,\quad HH.$$
There are $4$ possible outcomes, and since the coin is fair they are equally likely.

So the possible outcomes are $TT$, $TH$, $HT$, $HH$.
:::

### Example 4. Comparing observed and expected frequencies of sixes

Comparing observed and expected frequencies shows how close experiment and theory really are.

:::example
A fair die is rolled $60$ times and the face with $6$ dots appears $12$ times. Find the experimental probability of "a six" and compare it with the theoretical probability.

**Solution**

The experimental probability is $\dfrac{12}{60}=\dfrac15=0.2$. The theoretical probability of a six is $\dfrac16\approx0.167$.

The two values are close; a small difference is normal with $60$ trials.

So the experimental probability is $\dfrac15$, slightly larger than the theoretical $\dfrac16$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Treating outcomes that are not equally likely as equally likely.**

**Common slip.** Tossing two coins has $3$ outcomes, "two heads", "two tails", "one of each", so the probability of "one of each" is $\dfrac13$.

**Why?** "one of each" consists of two outcomes, $TH$ and $HT$, so it is twice as likely as the others.

**Try this instead.** There are $4$ equally likely outcomes and the probability is $\dfrac24=\dfrac12$.
:::

:::warning
**Thinking the experimental probability must equal the theoretical probability.**

**Common slip.** Tossing a coin $10$ times must give exactly $5$ heads.

**Why?** With few trials the results vary; only with many trials is the experimental probability close to the theoretical one.

**Try this instead.** $7$ heads in $10$ tosses is perfectly normal.
:::

:::warning
**Using favourable to unfavourable instead of favourable to all.**

**Common slip.** $P(\text{red})=\dfrac37$ when the box has $3$ red marbles and $7$ others.

**Why?** The denominator must be the total number of possible outcomes, $3+7=10$.

**Try this instead.** $P(\text{red})=\dfrac{3}{10}$.
:::

:::warning
**Believing earlier results affect the next trial.**

**Common slip.** After $5$ tails in a row, heads is more likely next.

**Why?** The tosses are independent, the coin does not "remember" earlier results.

**Try this instead.** The probability of heads is still $\dfrac12$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Separate what the model predicts from what your experiment recorded. The relative frequency can change from one set of trials to the next.

### Recall

:::exercise Recall
A fair die is rolled. State the possible outcomes and the favourable outcomes for the event "the face shows a number of dots divisible by $3$", and find the probability of the event.

::hint
**Key idea.** $P(E)=\dfrac kn$.

**How to start**
1. List the $6$ possible outcomes.
2. Pick the numbers divisible by $3$.

::solution
The possible outcomes are $1$, $2$, $3$, $4$, $5$, $6$, so $n=6$. The favourable outcomes are $3$ and $6$, so $k=2$. Hence the probability is $\dfrac26=\dfrac13$.

So the probability is $\dfrac13$.
:::

:::exercise Recall
A coin is tossed $50$ times and lands heads $27$ times. Find the experimental probability of heads and of tails, and compare them with $50\%$.

::hint
**Key idea.** Experimental probability is the number of occurrences divided by the number of trials.

**How to start**
1. Work out the number of tails.
2. Find the two experimental probabilities.

::solution
The number of tails is $50-27=23$. The experimental probability of heads is $\dfrac{27}{50}=54\%$; of tails it is $\dfrac{23}{50}=46\%$. Both are close to $50\%$.

So the probabilities are $54\%$ and $46\%$, close to the theoretical $50\%$.
:::

### Understanding

:::exercise Understanding
A factory checks $250$ light bulbs at random and finds $5$ faulty (an imagined case). Estimate the probability that a bulb is faulty and predict the number of faulty bulbs in a batch of $20\,000$.

::hint
**Key idea.** Predict using $n\cdot p$.

**How to start**
1. Work out the experimental probability $\dfrac{5}{250}$.
2. Multiply by $20\,000$.

::solution
The experimental probability is $\dfrac{5}{250}=0.02=2\%$. The predicted number of faulty bulbs is $20\,000\cdot0.02=400$.

So the probability of a fault is about $2\%$ and the batch has about $400$ faulty bulbs.
:::

:::exercise Understanding
A box holds $4$ white and $6$ black marbles of the same size. One marble is taken at random. Find the probability of taking a white marble, a black marble, and the sum of these two probabilities.

::hint
**Key idea.** $n$ is the total number of marbles.

**How to start**
1. Work out $n=4+6$.
2. Find the two probabilities and add them.

::solution
The box holds $4+6=10$ marbles of the same size, so there are $n=10$ possible outcomes, all equally likely.

Let $W$ be the event "a white marble is taken" and $B$ the event "a black marble is taken". There are $4$ favourable outcomes for $W$ and $6$ for $B$. Hence
$$P(W)=\frac{4}{10}=\frac25,\qquad P(B)=\frac{6}{10}=\frac35.$$

The sum of the two probabilities is
$$P(W)+P(B)=\frac25+\frac35=1.$$

The sum is $1$ because $W$ and $B$ are complementary events: every draw gives exactly one of a white marble or a black marble.

So the probability of a white marble is $\dfrac25$, of a black marble is $\dfrac35$, and the sum of the two probabilities is $1$.
:::

:::exercise Understanding
A wheel is divided into $8$ equal parts numbered $1$ to $8$. Find the probability of each event:

a) $A$: "an even number greater than $4$".

b) $B$: "a number less than $9$".

c) $C$: "the number $10$".

::hint
**Key idea.** a certain event has probability $1$ and an impossible event has probability $0$.

**How to start**
1. List the favourable outcomes.
2. Watch for the special cases.

::solution
The wheel is divided into $8$ equal parts numbered $1$ to $8$, so there are $n=8$ possible outcomes, all equally likely.

a) The even numbers greater than $4$ are $6$ and $8$. There are $k=2$ favourable outcomes, so $P(A)=\dfrac28=\dfrac14$.

b) Every number from $1$ to $8$ is less than $9$. There are $k=8$ favourable outcomes, so $P(B)=\dfrac88=1$. This is a certain event.

c) There is no number $10$ on the wheel. There are $k=0$ favourable outcomes, so $P(C)=\dfrac08=0$. This is an impossible event.

So $P(A)=\dfrac14$, $P(B)=1$, $P(C)=0$.
:::

### Application

:::exercise Application
Class 8A has $40$ students, of whom $18$ are boys. One student is chosen at random for cleaning duty. Find the probability that the student chosen is a boy and the probability that it is a girl.

::hint
**Key idea.** The number of girls is the total minus the number of boys.

**How to start**
1. Work out the number of girls.
2. Find the two probabilities.

::solution
The number of girls is $40-18=22$.

Choosing one student from $40$ gives $n=40$ possible outcomes, all equally likely.

There are $18$ favourable outcomes for the event "the student chosen is a boy", so the probability is $\dfrac{18}{40}=\dfrac{9}{20}$.

There are $22$ favourable outcomes for the event "the student chosen is a girl", so the probability is $\dfrac{22}{40}=\dfrac{11}{20}$.

Check: $\dfrac{9}{20}+\dfrac{11}{20}=1$, as expected because the two events are complementary.

The probability of choosing a boy is $\dfrac9{20}$ and the probability of choosing a girl is $\dfrac{11}{20}$.

**Answer.** $\dfrac{9}{20}$; $\dfrac{11}{20}$.
:::

:::exercise Application
A box holds $5$ red and $15$ blue marbles. A marble is taken at random, its colour noted and put back; this is repeated $200$ times. Find the theoretical probability of a red marble and predict the number of times a red marble is taken.

::hint
**Key idea.** Theoretical probability $\dfrac kn$; prediction $n\cdot p$.

**How to start**
1. Find the theoretical probability of a red marble.
2. Multiply by $200$.

::solution
The theoretical probability of a red marble is $\dfrac{5}{20}=\dfrac14$. The predicted number of times is $200\cdot\dfrac14=50$.

So we predict about $50$ red marbles.

**Answer.** $\dfrac14$; about $50$ times.
:::

:::exercise Application
Make all the two-digit numbers with different digits from the digits $1$, $2$, $3$. One of these numbers is chosen at random. Find the probability that it is even. (Revise writing a probability as a fraction in its simplest form.)

::hint
**Key idea.** An even number ends in an even digit.

**How to start**
1. List the two-digit numbers with different digits.
2. Count the even ones.

::solution
The two-digit numbers with different digits made from the digits $1$, $2$, $3$ are $12$, $13$, $21$, $23$, $31$, $32$. There are $n=6$ possible outcomes, all equally likely.

Let $A$ be the event "the number chosen is even". An even number has an even last digit, so the even numbers among these are $12$ and $32$. There are $k=2$ favourable outcomes.

The probability of $A$ is $\dfrac26$. Dividing numerator and denominator by their greatest common divisor, $2$, gives the fraction in its simplest form:
$$P(A)=\frac26=\frac13.$$

So the probability that the number chosen is even is $\dfrac13$.
:::

### Challenge

:::exercise Challenge
Two dice are rolled together $72$ times, and a total of $7$ occurs $15$ times. Find the experimental probability of that event and compare it with the theoretical probability $\dfrac16$. If we use the experimental probability to predict for $600$ rolls, how many times do we get, and what is the theoretical figure? Comment.

::hint
**Key idea.** Predict with $n\cdot p$ using the experimental or the theoretical $p$.

**How to start**
1. Work out $\dfrac{15}{72}$ and $72\cdot\dfrac16$.
2. Work out $600\cdot\dfrac{15}{72}$ and $600\cdot\dfrac16$.

::solution
Let $A$ be the event "the total of the two dice is $7$".

The experimental probability of $A$ is
$$P(A)=\frac{15}{72}=\frac{5}{24}\approx20.8\%.$$

The theoretical probability is $\dfrac16\approx16.7\%$. Since $20.8\%>16.7\%$, the experimental probability is larger than the theoretical one. In detail, theory expects $72\cdot\dfrac16=12$ times, and we got $15$ times.

The prediction for $600$ rolls from the experimental probability is
$$600\cdot\frac{5}{24}=125\ (\text{times}).$$

From the theoretical probability it is
$$600\cdot\frac16=100\ (\text{times}).$$

*Comment.* $72$ trials are still few, so the experimental probability is not yet reliable; since the outcomes of a pair of dice are equally likely, we should use the theoretical probability $\dfrac16$.

So the experimental probability is $\dfrac{5}{24}$, larger than the theoretical $\dfrac16$; the prediction from the experiment is $125$ times, and from theory $100$ times.
:::

:::exercise Challenge
A box contains 3 red balls and 5 blue balls. How many yellow balls should you add so that the probability of drawing a ball that isn’t blue is $\frac23$? Each ball is equally likely to be drawn.

::hint
Adding a yellow ball changes both the number of favourable outcomes and the total number of outcomes.

::solution
After adding $n$ yellow balls, $3+n$ of the $8+n$ balls are red or yellow. Solving $\frac{3+n}{8+n}=\frac23$ gives $9+3n=16+2n$, so $n=7$. That leaves 10 favourable outcomes out of 15.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Possible outcomes and favourable outcomes. Calculating probability as a ratio](lesson:possible-favourable-outcomes)
- [Experimental and theoretical probability, with applications](lesson:experimental-theoretical-probability)

Once the examples feel comfortable, try the [chapter review test](review:g8-probability), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
