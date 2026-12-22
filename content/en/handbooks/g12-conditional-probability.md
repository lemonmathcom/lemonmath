---
title: "Conditional probability"
slug: conditional-probability-grade-12
grade: 12
chapter: conditional-probability
description: "Explore conditional probability with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 12."
---

## Getting started

In a hypothetical population, 2% of people have a condition. A test is positive for 90% of those with the condition and 4% of those without it. Among people who test positive, what proportion have the condition?

The answer is usually much lower than people expect, and Bayes' theorem shows why. This guide moves from conditional probability to the law of total probability and Bayes' theorem.

## Key ideas

:::definition Conditional probability
Let $A$ and $B$ be events with $P(B)>0$. The probability of $A$ **given** that $B$ has happened, written $P(A\mid B)$, is
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
When the outcomes are equally likely, we can count: $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$.
:::

:::theorem The multiplication rule
For events $A$ and $B$ with positive probabilities:
$$P(A\cap B)=P(B)\cdot P(A\mid B)=P(A)\cdot P(B\mid A).$$
:::

:::theorem The law of total probability
Let $A$ and $B$ be events with $0<P(B)<1$. Then
$$P(A)=P(B)\cdot P(A\mid B)+P(\overline{B})\cdot P(A\mid\overline{B}).$$
More generally, if $B_1, B_2, \dots, B_n$ are mutually exclusive, have positive probabilities and together make up the whole sample space (we say they form a **partition of the sample space**), then
$$P(A)=P(B_1)P(A\mid B_1)+P(B_2)P(A\mid B_2)+\dots+P(B_n)P(A\mid B_n).$$
:::

:::theorem Bayes' theorem
Let $A$ and $B$ be events with $P(A)>0$ and $0<P(B)<1$. Then
$$P(B\mid A)=\frac{P(B)\cdot P(A\mid B)}{P(A)}=\frac{P(B)\cdot P(A\mid B)}{P(B)\cdot P(A\mid B)+P(\overline B)\cdot P(A\mid\overline B)}.$$
For a partition $B_1, \dots, B_n$: $P(B_i\mid A)=\dfrac{P(B_i)\cdot P(A\mid B_i)}{P(A)}$.
:::

## Worked examples

### Example 1. How the first draw affects the second

Use this when one draw changes what is left for the next, so the second probability depends on the first.

:::example
A box holds $4$ white balls and $6$ black balls. Two balls are drawn one after the other without replacement. Find the probability that both are black, and the probability that the second is white given that the first is black.

**Key idea.** The multiplication rule $P(A\cap B)=P(A)\cdot P(B\mid A)$; after the first draw, $9$ balls remain.

**How to start**
1. $P(\text{black first})=\dfrac{6}{10}$ and $P(\text{black second}\mid\text{black first})=\dfrac59$.
2. If the first is black, $4$ white remain out of $9$.

**Solution**

Let $A_1$ be the event "the first ball is black", $A_2$ be the event "the second ball is black" and $W_2$ be the event "the second ball is white".

Probability that both are black. The box initially holds $10$ balls, of which $6$ are black, so $P(A_1)=\dfrac{6}{10}$. After a black ball is drawn (without replacement), $9$ balls remain, of which $5$ are black, so $P(A_2\mid A_1)=\dfrac59$. By the multiplication rule,
$$P(A_1\cap A_2)=P(A_1)\cdot P(A_2\mid A_1)=\frac{6}{10}\cdot\frac59=\frac{30}{90}=\frac13.$$

Probability that the second is white given that the first is black. After a black ball is drawn, $9$ balls remain, of which $4$ are white, so
$$P(W_2\mid A_1)=\frac49.$$

So the probability that both balls are black is $\dfrac13$, and the probability that the second is white given that the first is black is $\dfrac49$.
:::

### Example 2. Which box did the ball come from?

When a result could come from several sources, Bayes' theorem traces it back to the most likely one.

:::example
Box I holds $4$ red and $6$ blue balls; box II holds $7$ red and $3$ blue balls. A die is rolled: a $1$ or a $2$ chooses box I, anything else chooses box II; then one ball is drawn at random from the chosen box. Find the probability of a red ball and the probability that a red ball came from box I.

**Key idea.** $P(\text{box I})=\dfrac26=\dfrac13$.

**How to start**
1. $P(\text{red})=\dfrac13\cdot\dfrac4{10}+\dfrac23\cdot\dfrac7{10}$.
2. Use Bayes' theorem.

**Solution**

Let $B$ be the event "Box I is chosen" and $A$ the event "A red ball is drawn".

Box I is chosen when the die shows $1$ or $2$, so $P(B)=\dfrac26=\dfrac13$ and $P\left(\overline B\right)=\dfrac23$.

Box I has $4$ red balls out of $10$, so $P(A\mid B)=\dfrac{4}{10}$; box II has $7$ red balls out of $10$, so $P\left(A\mid\overline B\right)=\dfrac{7}{10}$.

By the law of total probability,
$$P(A)=\frac13\cdot\frac{4}{10}+\frac23\cdot\frac{7}{10}=\frac{4}{30}+\frac{14}{30}=\frac{18}{30}=\frac35.$$

By Bayes' theorem,
$$P(B\mid A)=\frac{P(B)P(A\mid B)}{P(A)}=\frac{\frac{4}{30}}{\frac{18}{30}}=\frac{4}{18}=\frac29.$$

So the probability of a red ball is $\dfrac35$, and the probability that this red ball came from box I is $\dfrac29$.
:::

### Example 3. Drawing twice without replacement

Drawing without replacement is the classic example, because each draw changes the box.

:::example
A box holds $5$ red balls and $3$ blue balls. Two balls are drawn one after the other, without replacement. Find the probability that both are red, and the probability that the second is red given that the first is blue.

**Solution**

Let $D_1$, $D_2$ be "the first, second ball is red". At the first draw there are $5$ red out of $8$. If a red ball has already been drawn, $4$ red remain out of $7$:

$$P(D_1\cap D_2)=P(D_1)\cdot P(D_2\mid D_1)=\frac58\cdot\frac47=\frac{20}{56}=\frac{5}{14}.$$

If the first ball is blue, the box has $5$ red and $2$ blue left, so $P(D_2\mid \overline{D_1})=\dfrac57$.
:::

### Example 4. Tracing faulty products back to two machines

Tracing faulty items back to two machines is Bayes' theorem in an everyday setting.

:::example
A workshop has two machines making the same item. Machine I makes $60\%$ of the items, with a defect rate of $2\%$; machine II makes $40\%$, with a defect rate of $5\%$. One item from the workshop is picked at random. Find the probability that it is defective.

**Solution**

Let $B$ be "made by machine I" and $A$ be "defective". We are given $P(B)=0.6$, $P(A\mid B)=0.02$, $P(\overline B)=0.4$ and $P(A\mid\overline B)=0.05$. We add the two paths that lead to "defective":

$$P(A)=0.6\cdot0.02+0.4\cdot0.05=0.012+0.02=0.032.$$

So the probability that the item is defective is $0.032$, that is $3.2\%$.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Mixing up $P(A\mid B)$ and $P(B\mid A)$.** In a hypothetical example, $45$ of $50$ people with the condition test positive, and $140$ people in total test positive.

**Common slip.** "the test is right for $90\%$ of sick people, so a person who tests positive is $90\%$ likely to be sick".

**Why?** That is $P(\text{positive}\mid\text{disease})$, not $P(\text{disease}\mid\text{positive})$.

**Try this instead.** $P(\text{disease}\mid\text{positive})=\dfrac{45}{140}\approx0.32$.
:::

:::warning
**Dividing by the whole sample space.**

**Common slip.** When rolling two fair dice, let $B$ mean a sum of $6$ and $A$ mean an even first die. Using all $36$ outcomes gives the incorrect result $P(A\mid B)=\dfrac{2}{36}$.

**Why?** Once $B$ is known, only $5$ outcomes remain.

**Try this instead.** $\dfrac25$.
:::

:::warning
**Missing a branch.** It is easy to look at machine I only. Wrong: in the two-machine example, $P(\text{defective})=0.6\cdot0.02=0.012$. Why it is wrong: a defective item can also come from machine II. Right: add both branches to get $0.032$.
:::

:::warning
**The wrong denominator.** Wrong: $P(A\mid B)=\dfrac{P(A\cap B)}{P(A)}$. Why it is wrong: the condition is $B$, so we divide by $P(B)$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Read the event after the vertical bar first. Once you know that event has happened, which outcomes still belong in your denominator?

### Recall

:::exercise Recall
A fair die is rolled. Given that the result is odd, find the probability that it is at most $3$.

::hint
**Key idea.** $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$ when outcomes are equally likely.

**How to start**
1. List $B=\{1, 3, 5\}$.
2. Count the elements of $B$ that are at most $3$.

::solution
Let $A$ be the event "the result is at most $3$" and $B$ be the event "the result is odd". We need $P(A\mid B)$.

The sample space is $\Omega=\{1, 2, 3, 4, 5, 6\}$, which has $6$ equally likely outcomes. We have $B=\{1, 3, 5\}$, so $n(B)=3$.

The outcomes favourable to both $A$ and $B$ are $A\cap B=\{1, 3\}$, so $n(A\cap B)=2$.

Using the formula $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$, we get
$$P(A\mid B)=\frac23.$$

So the probability that the result is at most $3$, given that it is odd, is $\dfrac23$.
:::

:::exercise Recall
Given $P(A)=0.5$, $P(B)=0.4$ and $P(A\cap B)=0.2$, find $P(A\mid B)$ and $P(B\mid A)$, and decide whether $A$ and $B$ are independent.

::hint
**Key idea.** The definition of conditional probability; independence means $P(A\mid B)=P(A)$.

**How to start**
1. Divide $P(A\cap B)$ by $P(B)$, then by $P(A)$.
2. Compare $P(A\mid B)$ with $P(A)$.

::solution
Using the conditional probability formulas $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ and $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, we have
$$P(A\mid B)=\frac{0.2}{0.4}=0.5,\qquad P(B\mid A)=\frac{0.2}{0.5}=0.4.$$

Testing independence. We have $P(A\mid B)=0.5=P(A)$. Also $P(A)\cdot P(B)=0.5\cdot0.4=0.2=P(A\cap B)$.

So $P(A\mid B)=0.5$, $P(B\mid A)=0.4$ and the events $A$ and $B$ are independent.
:::

### Understanding

:::exercise Understanding
A class has $40$ students: $20$ boys, $14$ of whom like maths, and $20$ girls, $10$ of whom like maths. One student is chosen at random. Find the probability that the student likes maths given that she is a girl, and the probability that the student is a boy given that the student likes maths.

::hint
**Key idea.** Make a two-way table; read only the row (or column) of the condition.

**How to start**
1. The number who like maths is $14+10=24$.
2. Compute $\dfrac{10}{20}$ and $\dfrac{14}{24}$.

::solution
Let $A$ be the event "the chosen student likes maths", $G$ be the event "the chosen student is a girl" and $B$ be the event "the chosen student is a boy".

The number of students who like maths is $14+10=24$. We have
$$P(G)=\frac{20}{40},\qquad P(A)=\frac{24}{40},\qquad P(A\cap G)=\frac{10}{40},\qquad P(A\cap B)=\frac{14}{40}.$$

The probability that the student likes maths given that she is a girl:
$$P(A\mid G)=\frac{P(A\cap G)}{P(G)}=\frac{10/40}{20/40}=\frac{10}{20}=\frac12.$$

The probability that the student is a boy given that the student likes maths:
$$P(B\mid A)=\frac{P(A\cap B)}{P(A)}=\frac{14/40}{24/40}=\frac{14}{24}=\frac7{12}.$$

So the probability that the student likes maths given that she is a girl is $\dfrac12$, and the probability that the student is a boy given that the student likes maths is $\dfrac7{12}$.
:::

:::exercise Understanding
A school has two campuses: $70\%$ of its students are at campus 1 and $30\%$ at campus 2. The proportions who cycle to school at the two campuses are $20\%$ and $50\%$. A student of the school is chosen at random. Find the probability that the student cycles. If the student cycles, what is the probability that the student is at campus 2?

::hint
**Key idea.** The two campuses are two complementary cases.

**How to start**
1. Add the two paths that lead to "cycles".
2. Divide the path through campus 2 by the total.

::solution
Let $B$ be the event "The student chosen is at campus 2" and $A$ the event "The student chosen cycles". From the question,
$$P(B)=0.3;\quad P\left(\overline B\right)=0.7;\quad P(A\mid B)=0.5;\quad P\left(A\mid\overline B\right)=0.2.$$

By the law of total probability,
$$P(A)=P\left(\overline B\right)P\left(A\mid\overline B\right)+P(B)P(A\mid B)=0.7\cdot0.2+0.3\cdot0.5=0.14+0.15=0.29.$$

By Bayes' theorem,
$$P(B\mid A)=\frac{P(B)P(A\mid B)}{P(A)}=\frac{0.15}{0.29}=\frac{15}{29}\approx0.517.$$

So the probability that the student cycles is $0.29$; if the student cycles, the probability of being at campus 2 is $\dfrac{15}{29}\approx0.517$.
:::

:::exercise Understanding
Given $P(B)=0.3$, $P(A\mid B)=0.6$ and $P(A\mid\overline B)=0.2$, find $P(A)$ and $P(B\mid A)$.

::hint
**Key idea.** The law of total probability and Bayes' theorem.

**How to start**
1. $P(\overline B)=0.7$.
2. Find $P(A)$, then divide $0.3\cdot0.6$ by $P(A)$.

::solution
$P\left(\overline B\right)=1-P(B)=1-0.3=0.7$.

By the law of total probability,
$$P(A)=P(B)\cdot P(A\mid B)+P\left(\overline B\right)\cdot P\left(A\mid\overline B\right)=0.3\cdot0.6+0.7\cdot0.2=0.18+0.14=0.32.$$

By Bayes' theorem,
$$P(B\mid A)=\frac{P(B)\cdot P(A\mid B)}{P(A)}=\frac{0.18}{0.32}=\frac{9}{16}=0.5625.$$

So $P(A)=0.32$ and $P(B\mid A)=0.5625$.
:::

### Application

:::exercise Application
A box holds $10$ cards numbered $1$ to $10$. One card is drawn at random. Let $A$ be "the number is even" and $B$ be "the number is at least $7$". Is each claim true or false?

a) $P(B)=0.4$.

b) $P(A\mid B)=\dfrac12$.

c) $P(B\mid A)=\dfrac25$.

d) $A$ and $B$ are not independent.

::hint
**Key idea.** $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$; independence means $P(A\mid B)=P(A)$.

**How to start**
1. List $B=\{7, 8, 9, 10\}$ and $A\cap B=\{8, 10\}$.
2. Compare $P(A\mid B)$ with $P(A)=\dfrac12$.

::solution
The sample space $\Omega=\{1, 2, \dots, 10\}$ has $10$ equally likely outcomes. We have $A=\{2, 4, 6, 8, 10\}$, so $n(A)=5$ and $P(A)=\dfrac5{10}=\dfrac12$. We have $B=\{7, 8, 9, 10\}$, so $n(B)=4$. The intersection is $A\cap B=\{8, 10\}$, so $n(A\cap B)=2$.

a) **True.** We have $P(B)=\dfrac{n(B)}{n(\Omega)}=\dfrac4{10}=0.4$.

b) **True.** We have $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}=\dfrac24=\dfrac12$.

c) **True.** Of the $5$ elements of $A$, the $2$ elements $8$ and $10$ belong to $B$, so $P(B\mid A)=\dfrac{n(A\cap B)}{n(A)}=\dfrac25$.

d) **False.** We have $P(A\mid B)=\dfrac12=P(A)$. Also $P(A)\cdot P(B)=\dfrac12\cdot0.4=0.2=\dfrac2{10}=P(A\cap B)$. Hence $A$ and $B$ are independent, so the claim that $A$ and $B$ are not independent is false.

So claims a), b), c) are true; claim d) is false.

**Answer.** a) True; b) True; c) True; d) False.
:::

:::exercise Application
The probability of rain on a given morning is $0.25$. If it rains, the bus is late with probability $0.6$; if it does not rain, the bus is late with probability $0.2$. Is each claim true or false?

a) The probability that the bus is late is $0.3$.

b) The probability that the bus is late when it does not rain is $0.8$.

c) Given that the bus is late, the probability of rain is $0.5$.

d) Given that the bus is not late, the probability of rain is less than $0.25$.

::hint
**Key idea.** The law of total probability and Bayes' theorem; $P(\text{not late}\mid\text{rain})=1-0.6$.

**How to start**
1. Find $P(\text{late})$.
2. Apply Bayes' theorem to "late" and to "not late".

::solution
Let $R$ be the event that it rains and $L$ be the event that the bus is late. From the question,
$$P(R)=0.25;\quad P\left(\overline R\right)=0.75;\quad P(L\mid R)=0.6;\quad P\left(L\mid\overline R\right)=0.2.$$

a) **True.** By the law of total probability,
$$P(L)=0.25\cdot0.6+0.75\cdot0.2=0.15+0.15=0.3.$$

b) **False.** The question gives $P\left(L\mid\overline R\right)=0.2$. The number $0.8=1-0.2$ is the probability that the bus is **not** late when it does not rain.

c) **True.** By Bayes' theorem,
$$P(R\mid L)=\frac{P(R)P(L\mid R)}{P(L)}=\frac{0.15}{0.3}=0.5.$$

d) **True.** We have $P\left(\overline L\right)=1-0.3=0.7$ and $P\left(\overline L\mid R\right)=1-0.6=0.4$. By Bayes' theorem,
$$P\left(R\mid\overline L\right)=\frac{P(R)P\left(\overline L\mid R\right)}{P\left(\overline L\right)}=\frac{0.25\cdot0.4}{0.7}=\frac17\approx0.143<0.25.$$

So claims a), c), d) are true; claim b) is false.

**Answer.** a) True; b) False; c) True; d) True.
:::

:::exercise Application
A fair coin is tossed three times. Let $A$ be "the first toss is heads" and $B$ be "at least two tosses are heads". Find $P(A\mid B)$ and $P(B\mid A)$, and decide whether $A$ and $B$ are independent.

::hint
**Key idea.** List the $8$ equally likely outcomes; independence means $P(A\mid B)=P(A)$.

**How to start**
1. Write $B$ (H for heads, T for tails): HHT, HTH, THH, HHH.
2. Count $A\cap B$, then divide by $n(B)$ and by $n(A)=4$.

::solution
Write H for heads and T for tails. The sample space has $2^3=8$ equally likely outcomes.

The event $A$ "the first toss is heads" is $A=\{\text{HHH}, \text{HHT}, \text{HTH}, \text{HTT}\}$, so $P(A)=\dfrac48=\dfrac12$.

The event $B$ "at least two tosses are heads" is $B=\{\text{HHH}, \text{HHT}, \text{HTH}, \text{THH}\}$, so $P(B)=\dfrac48=\dfrac12$.

The intersection is $A\cap B=\{\text{HHT}, \text{HTH}, \text{HHH}\}$, which has $3$ elements, so $P(A\cap B)=\dfrac38$.

Using the conditional probability formula,
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{3/8}{4/8}=\frac34,\qquad P(B\mid A)=\frac{P(A\cap B)}{P(A)}=\frac{3/8}{4/8}=\frac34.$$

Testing independence. We have $P(A)=\dfrac12\neq\dfrac34=P(A\mid B)$ (equivalently, $P(A)\cdot P(B)=\dfrac14\neq\dfrac38=P(A\cap B)$), so $A$ and $B$ are not independent: knowing the first toss is heads makes at least two heads more likely.

So $P(A\mid B)=\dfrac34$, $P(B\mid A)=\dfrac34$ and the events $A$ and $B$ are not independent.
:::

### Challenge

:::exercise Challenge
In a hypothetical model, a disease affects $2\%$ of the population. A test is positive for $90\%$ of people with the disease and gives a false positive for $4\%$ of people without it.

a) A person tests positive. Find the probability that the person has the disease.
b) The person retakes the test and is positive again (the two tests are independent for each person). Find the probability that the person has the disease now.

::hint
**Key idea.** Bayes' theorem; with two independent tests, the probability of two positives is $0.9^2$ with the disease and $0.04^2$ without it.

**How to start**
1. a) Numerator $0.02\cdot0.9$; the denominator adds $0.98\cdot0.04$.
2. b) Replace $0.9$ by $0.81$ and $0.04$ by $0.0016$.

::solution
Let $B$ be the event "The person has the disease". We have $P(B)=0.02$ and $P\left(\overline B\right)=0.98$.

a) Let $D$ be the event "The test is positive". We have $P(D\mid B)=0.9$ and $P\left(D\mid\overline B\right)=0.04$.

By the law of total probability,
$$P(D)=0.02\cdot0.9+0.98\cdot0.04=0.018+0.0392=0.0572.$$

By Bayes' theorem,
$$P(B\mid D)=\frac{0.018}{0.0572}\approx0.315.$$

So the probability that the person has the disease is about $0.315$.

b) Let $D_2$ be the event "Both tests are positive". The two tests are independent for each person, so
$$P(D_2\mid B)=0.9^2=0.81;\qquad P\left(D_2\mid\overline B\right)=0.04^2=0.0016.$$

By Bayes' theorem,
$$P(B\mid D_2)=\frac{0.02\cdot0.81}{0.02\cdot0.81+0.98\cdot0.0016}=\frac{0.0162}{0.017768}\approx0.912.$$

So after two positive tests, the probability that the person has the disease is about $0.912$.

**Answer.** a) $\approx0.315$; b) $\approx0.912$.
:::

:::exercise Challenge
Of 40 pupils, 24 play football, 18 play basketball and 10 play both. Choose a pupil at random. Let $S$ be the event that the pupil plays football and $B$ the event that they play basketball. Find $P(B\mid S)$ and $P(S\mid B)$.

::hint
Start with the sport after the vertical bar. How many pupils are in that group, and how many also play the other sport?

::solution
Both questions count the same 10 pupils, but the group we start with changes. Of the 24 football players, 10 play basketball, so $P(B\mid S)=10/24=5/12$. Of the 18 basketball players, 10 play football, so $P(S\mid B)=10/18=5/9$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Conditional probability](lesson:conditional-probability-intro)
- [The law of total probability and Bayes' theorem](lesson:total-probability-bayes)

When you can work through the examples on your own, the [chapter review test](review:conditional-probability) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
