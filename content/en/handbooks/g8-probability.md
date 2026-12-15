---
title: "Probability of events (Grade 8)"
slug: probability-of-events-grade-8
grade: 8
chapter: g8-probability
description: "Review Grade 8 maths with 4 worked examples and 10 practice problems with hints and solutions. Fairness can be designed. You can adjust probabilities by changing a collection."
---

## Getting started

Fairness can be designed. You can adjust probabilities by changing a collection.

**Check your thinking.** Write down a first step for each example before reading the method. If you choose a different route, test your result against the original information. In the practice section, open a hint once you can say where you got stuck.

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

## Four worked problems

### Problem 1. Possible outcomes and favourable outcomes. Calculating probability as a ratio

:::example
A fair coin is tossed twice. Find the probability of the event "the two faces are different" and the event "both faces are heads".

**What you need:** list the $4$ outcomes $TT$, $TH$, $HT$, $HH$.

**Steps:**
1. Pick the favourable outcomes for each event.
2. Work out the ratio with $n=4$.

**Solution**

Let $H$ denote heads and $T$ denote tails. When a fair coin is tossed twice, the possible outcomes are $HH$, $HT$, $TH$, $TT$. There are $n=4$ possible outcomes, all equally likely.

The event "the two faces are different" has favourable outcomes $TH$ and $HT$, so $k=2$. The probability is $\dfrac24=\dfrac12$.

The event "both faces are heads" has one favourable outcome, $HH$, so $k=1$. The probability is $\dfrac14$.

So the probability that the two faces are different is $\dfrac12$ and the probability that both faces are heads is $\dfrac14$.

**Answer.** $\dfrac12$; $\dfrac14$.
:::

### Problem 2. Experimental and theoretical probability, with applications

:::example
Suppose that in $40$ summer days, $14$ were very hot days. Estimate the probability that a summer day is very hot and predict the number of very hot days in the next $60$ summer days.

**What you need:** experimental probability, then multiply by the number of days.

**Steps:**
1. Work out $\dfrac{14}{40}$.
2. Multiply by $60$.

**Solution**

The experimental probability is $\dfrac{14}{40}=35\%$. The predicted number of very hot days is $60\cdot0.35=21$.

So the probability is about $35\%$ and we predict about $21$ very hot days.

**Answer.** $35\%$; about $21$ days.
:::

### Problem 3. Listing possible outcomes

:::example
A coin is tossed twice in a row. List the possible outcomes.

**Solution**

Each toss has two possibilities, T or H. We write the outcomes in the order first toss, second toss:
$$TT,\quad TH,\quad HT,\quad HH.$$
There are $4$ possible outcomes, and since the coin is fair they are equally likely.

So the possible outcomes are $TT$, $TH$, $HT$, $HH$.
:::

### Problem 4. Calculating experimental probability

:::example
A fair die is rolled $60$ times and the face with $6$ dots appears $12$ times. Find the experimental probability of "a six" and compare it with the theoretical probability.

**Solution**

The experimental probability is $\dfrac{12}{60}=\dfrac15=0.2$. The theoretical probability of a six is $\dfrac16\approx0.167$.

The two values are close; a small difference is normal with $60$ trials.

So the experimental probability is $\dfrac15$, slightly larger than the theoretical $\dfrac16$.
:::

## Common mistakes

:::warning
**Treating outcomes that are not equally likely as equally likely.** **Incorrect** tossing two coins has $3$ outcomes, "two heads", "two tails", "one of each", so the probability of "one of each" is $\dfrac13$. **Why?** "one of each" consists of two outcomes, $TH$ and $HT$, so it is twice as likely as the others. **Correction** There are $4$ equally likely outcomes and the probability is $\dfrac24=\dfrac12$.
:::

:::warning
**Thinking the experimental probability must equal the theoretical probability.** **Incorrect** tossing a coin $10$ times must give exactly $5$ heads. **Why?** With few trials the results vary; only with many trials is the experimental probability close to the theoretical one. **Correction** $7$ heads in $10$ tosses is perfectly normal.
:::

:::warning
**Using favourable to unfavourable instead of favourable to all.** **Incorrect** $P(\text{red})=\dfrac37$ when the box has $3$ red marbles and $7$ others. **Why?** The denominator must be the total number of possible outcomes, $3+7=10$. **Correction** $P(\text{red})=\dfrac{3}{10}$.
:::

:::warning
**Believing earlier results affect the next trial.** **Incorrect** after $5$ tails in a row, heads is more likely next. **Why?** The tosses are independent, the coin does not "remember" earlier results. **Correction** The probability of heads is still $\dfrac12$.
:::

## Practice at four levels

### Recall

:::exercise Recall
A fair die is rolled. State the possible outcomes and the favourable outcomes for the event "the face shows a number of dots divisible by $3$", and find the probability of the event.

::hint
**What you need:** $P(E)=\dfrac kn$.

**Steps:**
1. List the $6$ possible outcomes.
2. Pick the numbers divisible by $3$.

::solution
The possible outcomes are $1$, $2$, $3$, $4$, $5$, $6$, so $n=6$. The favourable outcomes are $3$ and $6$, so $k=2$. Hence the probability is $\dfrac26=\dfrac13$.

So the probability is $\dfrac13$.

**Answer.** $\dfrac13$.
:::

:::exercise Recall
A coin is tossed $50$ times and lands heads $27$ times. Find the experimental probability of heads and of tails, and compare them with $50\%$.

::hint
**What you need:** experimental probability is the number of occurrences divided by the number of trials.

**Steps:**
1. Work out the number of tails.
2. Find the two experimental probabilities.

::solution
The number of tails is $50-27=23$. The experimental probability of heads is $\dfrac{27}{50}=54\%$; of tails it is $\dfrac{23}{50}=46\%$. Both are close to $50\%$.

So the probabilities are $54\%$ and $46\%$, close to the theoretical $50\%$.

**Answer.** $54\%$; $46\%$.
:::

### Understanding

:::exercise Understanding
A factory checks $250$ light bulbs at random and finds $5$ faulty (an imagined case). Estimate the probability that a bulb is faulty and predict the number of faulty bulbs in a batch of $20\,000$.

::hint
**What you need:** predict using $n\cdot p$.

**Steps:**
1. Work out the experimental probability $\dfrac{5}{250}$.
2. Multiply by $20\,000$.

::solution
The experimental probability is $\dfrac{5}{250}=0.02=2\%$. The predicted number of faulty bulbs is $20\,000\cdot0.02=400$.

So the probability of a fault is about $2\%$ and the batch has about $400$ faulty bulbs.

**Answer.** $2\%$; about $400$ bulbs.
:::

:::exercise Understanding
A box holds $4$ white and $6$ black marbles of the same size. One marble is taken at random. Find the probability of taking a white marble, a black marble, and the sum of these two probabilities.

::hint
**What you need:** $n$ is the total number of marbles.

**Steps:**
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

**Answer.** $\dfrac25$; $\dfrac35$; the sum is $1$.
:::

:::exercise Understanding
A wheel is divided into $8$ equal parts numbered $1$ to $8$. Find the probability of each event:

a) $A$: "an even number greater than $4$".

b) $B$: "a number less than $9$".

c) $C$: "the number $10$".

::hint
**What you need:** a certain event has probability $1$ and an impossible event has probability $0$.

**Steps:**
1. List the favourable outcomes.
2. Watch for the special cases.

::solution
The wheel is divided into $8$ equal parts numbered $1$ to $8$, so there are $n=8$ possible outcomes, all equally likely.

a) The even numbers greater than $4$ are $6$ and $8$. There are $k=2$ favourable outcomes, so $P(A)=\dfrac28=\dfrac14$.

b) Every number from $1$ to $8$ is less than $9$. There are $k=8$ favourable outcomes, so $P(B)=\dfrac88=1$. This is a certain event.

c) There is no number $10$ on the wheel. There are $k=0$ favourable outcomes, so $P(C)=\dfrac08=0$. This is an impossible event.

So $P(A)=\dfrac14$, $P(B)=1$, $P(C)=0$.

**Answer.** a) $\dfrac14$. b) $1$. c) $0$.
:::

### Application

:::exercise Application
Class 8A has $40$ students, of whom $18$ are boys. One student is chosen at random for cleaning duty. Find the probability that the student chosen is a boy and the probability that it is a girl.

::hint
**What you need:** the number of girls is the total minus the number of boys.

**Steps:**
1. Work out the number of girls.
2. Find the two probabilities.

::solution
The number of girls is $40-18=22$.

Choosing one student from $40$ gives $n=40$ possible outcomes, all equally likely.

There are $18$ favourable outcomes for the event "the student chosen is a boy", so the probability is $\dfrac{18}{40}=\dfrac{9}{20}$.

There are $22$ favourable outcomes for the event "the student chosen is a girl", so the probability is $\dfrac{22}{40}=\dfrac{11}{20}$.

Check: $\dfrac{9}{20}+\dfrac{11}{20}=1$, as expected because the two events are complementary.

So the probability that the student is a boy is $\dfrac9{20}$ and that it is a girl is $\dfrac{11}{20}$.

**Answer.** $\dfrac{9}{20}$; $\dfrac{11}{20}$.
:::

:::exercise Application
A box holds $5$ red and $15$ blue marbles. A marble is taken at random, its colour noted and put back; this is repeated $200$ times. Find the theoretical probability of a red marble and predict the number of times a red marble is taken.

::hint
**What you need:** theoretical probability $\dfrac kn$; prediction $n\cdot p$.

**Steps:**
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
**What you need:** an even number ends in an even digit.

**Steps:**
1. List the two-digit numbers with different digits.
2. Count the even ones.

::solution
The two-digit numbers with different digits made from the digits $1$, $2$, $3$ are $12$, $13$, $21$, $23$, $31$, $32$. There are $n=6$ possible outcomes, all equally likely.

Let $A$ be the event "the number chosen is even". An even number has an even last digit, so the even numbers among these are $12$ and $32$. There are $k=2$ favourable outcomes.

The probability of $A$ is $\dfrac26$. Dividing numerator and denominator by their greatest common divisor, $2$, gives the fraction in its simplest form:
$$P(A)=\frac26=\frac13.$$

So the probability that the number chosen is even is $\dfrac13$.

**Answer.** $\dfrac13$.
:::

### Challenge

:::exercise Challenge
Two dice are rolled together $72$ times, and a total of $7$ occurs $15$ times. Find the experimental probability of that event and compare it with the theoretical probability $\dfrac16$. If we use the experimental probability to predict for $600$ rolls, how many times do we get, and what is the theoretical figure? Comment.

::hint
**What you need:** predict with $n\cdot p$ using the experimental or the theoretical $p$.

**Steps:**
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

**Answer.** $\dfrac{5}{24}$; $125$ times against $100$ times.
:::

:::exercise Challenge
A box holds 3 red and 5 blue balls. How many yellow balls must be added so a uniformly random draw is non-blue with probability $\frac23$?
::hint
Count non-blue balls and all balls.
::solution
Adding $n$ yellow balls gives $3+n$ non-blue balls out of $8+n$ in total.

Solve $\frac{3+n}{8+n}=\frac23$ to get 7. Check: $10/15=2/3$.
:::

## Keep learning

Choose the lesson that covers the step you want to revisit. This guide adapts and extends examples and exercises from the following Lemonmath lessons.

- [Possible outcomes and favourable outcomes. Calculating probability as a ratio](lesson:possible-favourable-outcomes)
- [Experimental and theoretical probability, with applications](lesson:experimental-theoretical-probability)

Take the [chapter review test](review:g8-probability), then choose a practice level below.
