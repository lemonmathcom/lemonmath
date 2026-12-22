---
title: "Events and probability (Grade 7)"
slug: events-and-probability-grade-7
grade: 7
chapter: g7-events-probability
description: "Explore events and probability (Grade 7) with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

Box A has three red marbles and seven blue ones. Box B has two red marbles and three blue ones. If you want to draw a red marble, which box would you choose?

To choose a box, you need to compare chances rather than just count red marbles. This guide introduces events and probability through simple, familiar games.

## Key ideas

:::definition Random experiment
A random experiment is an activity whose result we cannot predict, but whose possible results we all know. Each separate possible result is called an **outcome**.

:::

:::definition Event
An event is something that may or may not happen as a result of the experiment. There are three types:
- A **certain event** always happens.
- An **impossible event** never happens.
- A **random event** may happen and may not happen.
:::

:::theorem Probability of an event
If an experiment has $n$ equally likely outcomes and an event $A$ has $k$ favourable outcomes, the probability of $A$ is
$$P(A)=\frac{k}{n}.$$
Always $0\le P(A)\le1$. A certain event has probability $1$ and an impossible event has probability $0$.
:::

## Worked examples

### Example 1. Which colours could you draw?

Use this to list everything that could happen in an experiment.

:::example
A bag has $4$ red balls, $3$ blue balls, $2$ yellow balls and $1$ white ball, all the same size. One ball is taken at random.

a) Find the probability of taking a red ball.

b) Find the probability of taking a ball that is not blue.

c) Which colour is the most likely to be taken?

**Key idea.** The number of possible outcomes is the total number of balls; "not blue" includes the red, yellow and white balls.

**How to start**
1. Work out the total number of balls.
2. In b), add the red, yellow and white balls, or subtract the blue balls from the total.
3. In c), compare the number of balls of each colour.

**Solution**

The total number of balls in the bag is $4+3+2+1=10$. The balls are all the same size, so taking one at random gives $10$ equally likely outcomes.

a) There are $4$ red balls, so there are $4$ favourable outcomes. Hence the probability of taking a red ball is
$$\frac{4}{10}=\frac25.$$

b) The number of balls that are not blue is $10-3=7$. Hence the probability of taking a ball that is not blue is $\dfrac{7}{10}$.

c) The numbers of balls of each colour are: red $4$, blue $3$, yellow $2$, white $1$. Red has the most balls, so the probability of taking a red ball is the greatest.

So the probability of a red ball is $\dfrac25$, the probability of a ball that is not blue is $\dfrac{7}{10}$, and red is the most likely colour to be taken.
:::

### Example 2. Which box gives better odds of drawing red?

Probability is about proportions, so compare ratios rather than raw counts.

:::example
Box $A$ has $3$ red and $7$ blue marbles. Box $B$ has $2$ red and $3$ blue marbles. One marble is taken at random from each box. From which box are you more likely to get a red marble? Why?

**Key idea.** Find the probability of a red marble from each box, then compare the two fractions.

**How to start**
1. Find the total number of marbles in each box.
2. Find the two probabilities, then give them a common denominator to compare.

**Solution**

When one marble is taken at random from a box, every marble in the box is equally likely to be taken. The probability of a red marble equals the number of red marbles divided by the total number of marbles in the box.

Box $A$ has $3+7=10$ marbles, of which $3$ are red. Let $P_A$ be the probability of taking a red marble from box $A$; then
$$P_A=\frac{3}{10}.$$

Box $B$ has $2+3=5$ marbles, of which $2$ are red. Let $P_B$ be the probability of taking a red marble from box $B$; then
$$P_B=\frac25=\frac{4}{10}.$$

The two fractions now have the same denominator $10$ and $3<4$, so $\dfrac{3}{10}<\dfrac{4}{10}$, that is $P_A<P_B$.

So you are more likely to get a red marble from box $B$, because $\dfrac25>\dfrac{3}{10}$.
:::

### Example 3. What can happen on a single roll?

Deciding whether an event is certain, impossible or random helps you picture the result before calculating.

:::example
A fair six-sided die is rolled. Is each event below certain, impossible or random?

a) The number of dots is less than $7$.

b) The number of dots is $7$.

c) The number of dots is even.

d) The number of dots is greater than $4$.

**Solution**

The possible outcomes are $1$, $2$, $3$, $4$, $5$, $6$. For each event we ask whether it happens for every outcome, for no outcome, or only for some.

a) All six outcomes are less than $7$, so the event always happens: it is certain.

b) No outcome equals $7$, so the event never happens: it is impossible.

c) The event happens for $2$, $4$, $6$ and does not happen for $1$, $3$, $5$: it is random.

d) The event happens for $5$ or $6$ and does not happen for $1$, $2$, $3$, $4$: it is random.

So a) certain; b) impossible; c) and d) random.
:::

### Example 4. Counting favourable outcomes in a box of marbles

Drawing marbles is a classic way to practise counting favourable outcomes carefully.

:::example
A box holds $12$ marbles of the same size: $5$ red, $4$ blue and $3$ yellow. One marble is taken at random. Find the probability of the event $A$: "A red marble is taken" and of the event $B$: "A blue marble is taken".

**Solution**

The marbles are the same size, so the $12$ possible outcomes are equally likely. Count the favourable outcomes of each event and form the ratio $\dfrac{k}{n}$ with $n=12$:

$$P(A)=\dfrac{5}{12},\qquad P(B)=\dfrac{4}{12}=\dfrac13.$$

For $B$ we simplify by dividing the numerator and the denominator by $4$. So the probability of a red marble is $\dfrac{5}{12}$ and the probability of a blue marble is $\dfrac13$.

**Check.** The three colours have $5+4+3=12$ marbles, which is exactly the total.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Seeing two possibilities and saying the probability is $\dfrac12$.**

**Common slip.** a spinner gives "prize" or "no prize", so the probability of a prize is $\dfrac12$.

**Why?** The two cases are not equally likely, as one takes $7$ sections and the other $5$.

**Try this instead.** Count the equally likely outcomes ($12$ sections) and use $\dfrac{7}{12}$.
:::

:::warning
**Writing the ratio upside down.** Many people slip here. Wrong: $P(\text{red})=\dfrac{12}{5}$. Why it is wrong: a probability cannot be greater than $1$. Right: $\dfrac{5}{12}$, the number of favourable outcomes divided by the number of possible outcomes.
:::

:::warning
**Thinking the experiment "remembers" the last result.**

**Common slip.** The coin has just shown heads $5$ times in a row, so tails is certain next.

**Why?** Each toss is independent and the coin has no memory.

**Try this instead.** Each time there are $2$ equally likely outcomes, so the probability of tails is still $\dfrac12$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** List the possible outcomes without counting any twice. If your list covers every possibility, the probabilities should add up to one.

### Recall

:::exercise Recall
Roll a fair die.

a) List the possible outcomes.

b) Let $A$ be the event "The score is odd". List the outcomes favourable to $A$ and find $P(A)$.

::hint
**Key idea.** $P(A)=\dfrac{k}{n}$, where $n$ is the number of possible outcomes and $k$ is the number of favourable outcomes.

**How to start**
1. Write the scores from $1$ to $6$.
2. Pick out the odd numbers and form the ratio.

::solution
Roll a fair die. Its faces show $1$ to $6$ dots and each face is equally likely.

a) The possible outcomes are $1$, $2$, $3$, $4$, $5$, $6$. There are $n=6$ outcomes in all.

b) The event $A$: "The score is odd". The outcomes favourable to $A$ are $1$, $3$, $5$, so $k=3$.

Using the formula $P(A)=\dfrac kn$, we have
$$P(A)=\frac36=\frac12.$$

So there are $6$ possible outcomes and $P(A)=\dfrac12$.
:::

:::exercise Recall
Is each of the following events certain, impossible or random?

a) A card is drawn from a box that holds only blue cards: the card is blue.

b) A coin is tossed: it shows heads.

c) A fair die is rolled: the number of dots is $0$.

d) A bag has $5$ red balls and $3$ blue balls, and one ball is taken: it is yellow.

e) From the same bag, one ball is taken: it is red or blue.

::hint
**Key idea.** Certain means it always happens; impossible means it never happens; anything else is random.

**How to start**
1. In a), are there cards of any other colour in the box?
2. In c), does a die have a face with $0$ dots?
3. In d) and e), which colours of ball are in the bag?

::solution
We check each event: it is certain if it happens for every outcome, impossible if it happens for no outcome, and random if it happens for some outcomes only.

a) The box has only blue cards, so every card drawn is blue. The event always happens: certain.

b) The coin may land on heads or tails, and we cannot predict the outcome in advance. The event may or may not happen: random.

c) A die has faces with $1$ to $6$ dots only, and no face with $0$ dots. The event never happens: impossible.

d) The bag has only red and blue balls and no yellow ball, so a yellow ball cannot be taken: impossible.

e) The bag has only red and blue balls, so the ball taken is always one of those two colours. The event always happens: certain.

So a) certain; b) random; c) impossible; d) impossible; e) certain.

**Answer.** a) certain; b) random; c) impossible; d) impossible; e) certain.
:::

### Understanding

:::exercise Understanding
A fair die is rolled. List the favourable outcomes and find the probability of each event:

a) $A$: "the number of dots is a prime number".

b) $B$: "the number of dots is greater than $2$ and less than $6$".

c) $C$: "the number of dots is a multiple of $7$".

::hint
**Key idea.** $P=\dfrac{k}{6}$, where $k$ is the number of favourable outcomes among the six outcomes $1$ to $6$.

**How to start**
1. In a), remember that $1$ is not a prime number.
2. In b), the numbers greater than $2$ and less than $6$ are $3$, $4$, $5$.
3. In c), is any number from $1$ to $6$ a multiple of $7$?

::solution
Rolling a fair die gives $6$ equally likely outcomes: $1$, $2$, $3$, $4$, $5$, $6$.

The probability of an event is the number of favourable outcomes divided by the total number of possible outcomes.

a) The prime numbers among these outcomes are $2$, $3$, $5$. There are $3$ favourable outcomes for $A$.

Hence $P(A)=\dfrac36=\dfrac12$.

b) The numbers greater than $2$ and less than $6$ are $3$, $4$, $5$. There are $3$ favourable outcomes for $B$.

Hence $P(B)=\dfrac36=\dfrac12$.

c) No number from $1$ to $6$ is a multiple of $7$, so there is no favourable outcome for $C$. The event $C$ is impossible.

Hence $P(C)=\dfrac06=0$.

So $P(A)=\dfrac12$; $P(B)=\dfrac12$; $P(C)=0$.
:::

:::exercise Understanding
A box has $12$ identical cards numbered $1$ to $12$. One card is drawn at random. Find the probabilities of the events: "the card is a multiple of $3$", "the card is a prime number", "the card is greater than $12$". Which is more likely: a multiple of $3$ or a prime?

::hint
**Key idea.** There are $12$ equally likely outcomes; compare two fractions with denominator $12$.

**How to start**
1. List the multiples of $3$: start at $3$ and add $3$ each time.
2. List the primes from $1$ to $12$ (not including $1$).
3. Compare the two numbers of favourable outcomes.

::solution
One card is drawn at random from $12$ identical cards, so there are $12$ equally likely outcomes: $1$, $2$, $\dots$, $12$.

The event "the card is a multiple of $3$": the favourable cards are $3$, $6$, $9$, $12$, that is $4$ outcomes. So the probability is
$$\frac{4}{12}=\frac13.$$

The event "the card is a prime number": the favourable cards are $2$, $3$, $5$, $7$, $11$, that is $5$ outcomes. So the probability is $\dfrac{5}{12}$.

The event "the card is greater than $12$": every card shows a number not exceeding $12$, so there is no favourable outcome. The event is impossible and its probability is $0$.

Comparing the first two events: $\dfrac{4}{12}<\dfrac{5}{12}$, that is $\dfrac13<\dfrac{5}{12}$.

So the three probabilities are $\dfrac13$, $\dfrac{5}{12}$ and $0$, and the event "a prime number" is more likely than "a multiple of $3$".
:::

:::exercise Understanding
A bag holds $20$ cards numbered from $1$ to $20$. One card is drawn at random. Find the probability that the card shows:

a) a number less than $6$;

b) an even number;

c) a one-digit number.

::hint
**Key idea.** $n=20$; count the numbers that meet each condition to find $k$.

**How to start**
1. List the numbers that meet each condition.
2. Form the ratio $\dfrac{k}{20}$ and simplify.

::solution
The bag holds $20$ cards numbered $1$ to $20$, and one card is drawn at random, so there are $n=20$ equally likely outcomes.

a) The numbers less than $6$ are $1$, $2$, $3$, $4$, $5$, so $k=5$.

Hence
$$P=\frac{5}{20}=\frac14.$$

b) The even numbers from $1$ to $20$ are $2$, $4$, $\dots$, $20$. There are $20\div2=10$ of them, so $k=10$.

Hence
$$P=\frac{10}{20}=\frac12.$$

c) The one-digit numbers are $1$, $2$, $\dots$, $9$, so $k=9$.

Hence
$$P=\frac{9}{20}.$$

So the probabilities that the card shows a number less than $6$, an even number, a one-digit number are $\dfrac14$, $\dfrac12$, $\dfrac{9}{20}$ respectively.
:::

### Application

:::exercise Application
Find the mistake in each student's work and correct it.

a) Mai: "A box has $5$ red marbles and $1$ blue marble. There are only two colours, so the probability of taking a blue marble is $\dfrac12$."

b) Binh: "Roll a die; let $M$ be the event that the score is divisible by $2$. The favourable outcomes are $2, 4, 6$, so $P(M)=\dfrac33=1$."

::hint
**Key idea.** $P=\dfrac{k}{n}$; $n$ is the total number of possible outcomes, and the outcomes must be equally likely.

**How to start**
1. In each part, check whether $n$ has been counted correctly.
2. Work it out again.

::solution
The probability of an event is $\dfrac kn$, where $n$ is the number of (equally likely) possible outcomes and $k$ is the number of favourable outcomes.

a) Mai's mistake: she treats the two colours as equally likely, but there are more red marbles than blue ones, so the colours are not equally likely. Each marble is one equally likely outcome.

Correction: the box has $5+1=6$ marbles, so $n=6$; there is $1$ blue marble, so $k=1$. Hence
$$P=\frac16.$$

b) Binh's mistake: he took $n=3$ (counting only the favourable outcomes), but a die has $6$ possible outcomes.

Correction: $n=6$ and $k=3$ (the outcomes $2$, $4$, $6$). Hence
$$P(M)=\frac36=\frac12.$$

So the probability of taking a blue marble is $\dfrac16$ and $P(M)=\dfrac12$.
:::

:::exercise Application
A box holds $30$ marbles, as recorded in the table below:

| Colour | Red | Blue | Yellow | White |
|---|---|---|---|---|
| Number of marbles | $6$ | $9$ | $5$ | $10$ |

One marble is taken at random. Find the probability of each colour, then add the four probabilities.

::hint
**Key idea.** $n$ is the total number of marbles in the table; $k$ is the number of marbles of the colour in question.

**How to start**
1. Add the numbers in the table to check that $n=30$.
2. Work out the four ratios $\dfrac{k}{30}$ and simplify.
3. Add the four probabilities.

::solution
The total number of marbles in the box is
$$6+9+5+10=30,$$
so taking one marble at random gives $n=30$ equally likely outcomes.

The probability of each colour equals the number of marbles of that colour divided by $30$:
$$P(\text{red})=\frac{6}{30}=\frac15,\qquad P(\text{blue})=\frac{9}{30}=\frac{3}{10},$$
$$P(\text{yellow})=\frac{5}{30}=\frac16,\qquad P(\text{white})=\frac{10}{30}=\frac13.$$

The sum of the four probabilities is
$$\frac{6+9+5+10}{30}=\frac{30}{30}=1.$$

So the probabilities of red, blue, yellow and white are $\dfrac15$, $\dfrac{3}{10}$, $\dfrac16$ and $\dfrac13$, and the four probabilities add up to $1$.
:::

:::exercise Application
A spinner is divided into $10$ equal sections of four kinds: First prize, Second prize, Third prize and "No prize". It must be designed so that the probability of First prize is $\dfrac{1}{10}$, of Second prize is $\dfrac15$ and of Third prize is $\dfrac{3}{10}$.

a) How many sections of each kind are needed?

b) What is the probability of winning no prize?

::hint
**Key idea.** Probability $=\dfrac{\text{number of sections}}{10}$, so number of sections $=$ probability $\cdot10$.

**How to start**
1. Write $\dfrac15$ over $10$.
2. Work out the number of sections for First, Second and Third prize.
3. The number of "No prize" sections is what is left of the $10$.

::solution
The spinner has $10$ equal sections, so the probability of a kind of prize equals the number of sections of that kind divided by $10$.

a) The probability of First prize is $\dfrac{1}{10}$, so $1$ First prize section is needed.

The probability of Second prize is $\dfrac15=\dfrac{2}{10}$, so $2$ Second prize sections are needed.

The probability of Third prize is $\dfrac{3}{10}$, so $3$ Third prize sections are needed.

The number of "No prize" sections is
$$10-1-2-3=4.$$

b) There are $4$ "No prize" sections out of $10$, so the probability of winning no prize is
$$\frac{4}{10}=\frac25.$$

Check: $\dfrac{1}{10}+\dfrac{2}{10}+\dfrac{3}{10}+\dfrac{4}{10}=1$.

So $1$ First prize section, $2$ Second prize sections, $3$ Third prize sections and $4$ "No prize" sections are needed; the probability of winning no prize is $\dfrac25$.
:::

### Challenge

:::exercise Challenge
A box has $3$ red cards and some blue cards, all identical. One card is drawn at random and the probability of drawing a blue card is $\dfrac25$. How many blue cards are in the box?

::hint
**Key idea.** Drawing a blue card or a red card is a certain event, so the two probabilities add up to $1$.

**How to start**
1. Find the probability of drawing a red card: $1-\dfrac25$.
2. The $3$ red cards make up that fraction of all the cards; use it to find the total number of cards.
3. Subtract the number of red cards from the total.

::solution
Every card drawn is certainly red or blue, so the probability of drawing a red card is $1-\dfrac25=\dfrac35$.

So the $3$ red cards make up $\dfrac35$ of all the cards. Each $\dfrac15$ of the cards is $3\div3=1$ card, so the total number of cards is $5\cdot1=5$.

The number of blue cards is $5-3=2$. Check: $\dfrac25$ is exactly the probability of drawing a blue card.

So the box has $2$ blue cards.
:::

:::exercise Challenge
A pack contains one card for each number from 1 to 24. A card is drawn at random. A wins if the number is a multiple of 4 or 6. B wins otherwise. How many extra cards marked 24 would make the game fair?

::hint
Which cards are multiples of both 4 and 6? Count each of those cards only once.

::solution
There are six multiples of 4 and four multiples of 6. The cards marked 12 and 24 appear in both lists, so A has $6+4-2=8$ winning cards. B has the other 16. Each extra 24 favours A, so adding eight such cards gives both players 16 winning cards.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Introducing events](lesson:intro-to-events)
- [Introducing the probability of an event](lesson:intro-to-probability)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g7-events-probability) a go. If anything still feels shaky, a practice level below will help it settle.
