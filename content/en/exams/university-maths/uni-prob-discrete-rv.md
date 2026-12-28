---
title: Discrete random variables
description: Random variables, distribution tables, the distribution function, expected value, variance, standard deviation and mode, and what they mean for decisions.
minutes: 50
---

:::goals
- Understand a random variable as a way of attaching a number to each outcome of an experiment.
- Write the distribution table and the distribution function of a discrete random variable.
- Compute and interpret the expected value, variance, standard deviation and mode.
- Use expected value and variance to compare risky options.
:::

In the last two lessons we found probabilities of single events. In practice, what we care about is usually a **number**: the defectives in a batch, the customers entering a shop each hour, the profit on an investment. That number varies at random from one time to the next, and we call it a random variable.

This lesson introduces the two most important quantities in the whole course. The **expected value** gives the long-run average, and the **variance** measures the spread around it. These two numbers are the common language of insurance, finance and risk management: a good investment needs a high expected value, but also a small enough variance to let you sleep at night.

:::note This lesson in the syllabus
Matches the part on discrete random variables in chapter 2 of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Random variables and distribution tables

A **random variable** $X$ is a rule that assigns a real number to each outcome of an experiment. $X$ is **discrete** if its set of values is finite or countable, such as $\{0, 1, 2,\dots\}$.

A discrete random variable is described completely by its **probability distribution table**: the values $x_i$ with their probabilities $p_i=P(X=x_i)$. These probabilities always satisfy
$$p_i\geq0,\qquad\sum_ip_i=1.$$
The condition that they add up to $1$ is very handy for checking a solution, and for finding an unknown parameter in a table.

The **distribution function** of $X$ is $F(x)=P(X<x)$. For a discrete variable $F$ is a step function: constant between values, jumping by $p_i$ at each $x_i$. With $F$ we get the probability of an interval: $P(a\leq X<b)=F(b)-F(a)$.

:::note On the convention $F(x)=P(X<x)$
Many Vietnamese textbooks define $F(x)=P(X<x)$, while many English-language books use $F(x)=P(X\leq x)$. For continuous variables the two agree; for discrete ones they differ only at the jumps. Use your own course's convention.
:::

:::example The number of defectives drawn
A box has $10$ products, $3$ of them defective. Three are drawn at random. Let $X$ be the number of defectives drawn. Write the distribution table of $X$, then find $P(X\geq2)$.

**Solution.** $X$ takes the values $0$, $1$, $2$, $3$. There are $C_{10}^3=120$ draws, and
$$P(X=k)=\frac{C_3^kC_7^{3-k}}{120}.$$
This gives $P(X=0)=\frac{35}{120}$, $P(X=1)=\frac{63}{120}$, $P(X=2)=\frac{21}{120}$, $P(X=3)=\frac1{120}$:

| $X$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $P$ | $\frac{35}{120}$ | $\frac{63}{120}$ | $\frac{21}{120}$ | $\frac1{120}$ |

Check: $35+63+21+1=120$. Hence $P(X\geq2)=\frac{21+1}{120}=\frac{11}{60}\approx0.183$.
:::

:::graph The distribution function $F(x)=P(X<x)$ of the number of defectives is a step function jumping at $0$, $1$, $2$, $3$
alt: A step function equal to 0 for x up to 0, about 0.29 between 0 and 1, about 0.82 between 1 and 2, about 0.99 between 2 and 3, and 1 for x greater than 3
x: -1..4.5
y: -0.1..1.15
segment: (-1, 0) (0, 0)
segment: (0, 0.2917) (1, 0.2917)
segment: (1, 0.8167) (2, 0.8167)
segment: (2, 0.9917) (3, 0.9917)
segment: (3, 1) (4.5, 1)
point: (0, 0.2917) ""
point: (1, 0.8167) ""
point: (2, 0.9917) ""
point: (3, 1) ""
:::

## Expected value: the long-run average

The **expected value** of $X$ is
$$E(X)=\sum_ix_ip_i.$$
Its meaning: if the experiment is repeated many times, the average of the observed values will be close to $E(X)$. The expected value need not be a value $X$ can take: the average number of children in a family can be $1.8$.

Expected value has very convenient linear properties:
$$E(C)=C,\qquad E(aX+b)=aE(X)+b,\qquad E(X+Y)=E(X)+E(Y).$$
The last holds for **any** $X$ and $Y$, even dependent ones. Also, for a function $g$, $E\big(g(X)\big)=\sum_ig(x_i)p_i$.

:::example Who wins at the dice stall
At a fair, each game costs $10$ thousand dong. The player rolls two dice: a total of $7$ wins $40$ thousand, a double six wins $100$ thousand, anything else wins nothing. In the long run, how much does a player win or lose per game on average?

**Solution.** Let $X$ be the amount won (thousand dong). $P(\text{total }7)=\frac6{36}=\frac16$ and $P(\text{double six})=\frac1{36}$, and the two events are exclusive. Hence
$$E(X)=40\cdot\frac16+100\cdot\frac1{36}+0\approx6.67+2.78=9.44.$$
The profit per game is $X-10$, so $E(X-10)=E(X)-10\approx-0.56$ thousand dong.

So on average a player loses about $560$ dong per game. A small amount, but after $1000$ games the organiser collects about $560$ thousand dong. Every game of chance run by a house is designed so the player's expected value is negative.
:::

## Variance, standard deviation and mode

The expected value is not enough to describe a random variable: two investments with the same average return of $8\%$ can differ greatly in risk. The **variance** measures spread around the expected value:
$$V(X)=E\big[(X-E X)^2\big]=E\left(X^2\right)-\big(E(X)\big)^2.$$
The second formula is easier by hand. The **standard deviation** $\sigma(X)=\sqrt{V(X)}$ has the same units as $X$, so it is easier to interpret.

Properties to remember:
$$V(C)=0,\qquad V(aX+b)=a^2V(X),\qquad V(X+Y)=V(X)+V(Y)\ \text{if }X,Y\text{ are independent}.$$
Note that adding a constant does not change the variance (the whole distribution just shifts), and multiplying by $a$ multiplies the variance by $a^2$, even when $a$ is negative.

The **mode** of $X$ is the value with the largest probability, the "most typical" value. In the defectives example the mode is $1$.

:::example Expected value and variance of the defectives
For the variable $X$ in the example on defectives drawn, find $E(X)$, $V(X)$ and $\sigma(X)$.

**Solution.**
$$E(X)=0\cdot\frac{35}{120}+1\cdot\frac{63}{120}+2\cdot\frac{21}{120}+3\cdot\frac1{120}=\frac{108}{120}=0.9.$$
$$E\left(X^2\right)=1\cdot\frac{63}{120}+4\cdot\frac{21}{120}+9\cdot\frac1{120}=\frac{156}{120}=1.3.$$
Hence $V(X)=1.3-0.81=0.49$ and $\sigma(X)=0.7$.

So on average each draw gives $0.9$ defectives, with standard deviation $0.7$. The value $E(X)=0.9$ could also be predicted: each item drawn is defective with probability $\frac3{10}$, three items are drawn, so the average is $3\cdot\frac3{10}=0.9$, thanks to the additivity of expected value.
:::

## Common exam question types

Discrete random variable questions follow a familiar pattern: write the distribution table, then find the expected value, variance and distribution function. A correct table is the key, so always check that the probabilities add up to $1$.

| Type | How to spot it | What to do |
|---|---|---|
| Writing the distribution table | "let $X$ be the number of...", "write the distribution" | list every possible value and find each probability with the tools of chapter 1 |
| Finding a parameter | a table with an unknown $a$ | use $\sum p_i=1$ and $p_i\geq0$ |
| The distribution function | "find $F(x)$" | accumulate the probabilities interval by interval, minding the convention $P(X<x)$ |
| Mean and variance of a function | $E(aX+b)$, $V(2X-3)$ | use the properties; no new table is needed |
| Trying until success | "until", "until the bullets run out" | $X=k$ means $k-1$ failures then a success (except the last value) |
| Decisions | "which option", "how many to order" | compare expected profits; if equal, prefer the smaller variance |

:::example Finding a parameter in a table (exam style)
A random variable $X$ has distribution table

| $X$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|
| $P$ | $0.1$ | $a$ | $0.3$ | $2a$ |

Find $a$, then $E(X)$, $V(X)$ and $P(X\geq1)$.

**Solution.** The probabilities add up to $1$: $0.1+a+0.3+2a=1$, so $a=0.2$.

$E(X)=-0.1+0+0.3+2\cdot0.4=1$. $E\left(X^2\right)=0.1+0+0.3+4\cdot0.4=2$. Hence $V(X)=2-1^2=1$.

$P(X\geq1)=0.3+0.4=0.7$.

So $a=0.2$, $E(X)=1$, $V(X)=1$ and $P(X\geq1)=0.7$.
:::

:::example Shooting until a hit (exam style)
A shooter has $4$ bullets and fires in turn until hitting the target or running out. Each shot hits with probability $0.8$, independently. Let $X$ be the number of bullets used. Write the distribution table and find $E(X)$.

**Solution.** For $k\leq3$, $X=k$ when the first $k-1$ shots miss and shot $k$ hits. But $X=4$ when the first three miss (the fourth is fired whether it hits or not):
$$P(X=1)=0.8,\quad P(X=2)=0.2\cdot0.8=0.16,\quad P(X=3)=0.2^2\cdot0.8=0.032,\quad P(X=4)=0.2^3=0.008.$$
Check: $0.8+0.16+0.032+0.008=1$. Hence
$$E(X)=0.8+0.32+0.096+0.032=1.248.$$
So the shooter uses about $1.25$ bullets on average. The most common slip here is writing $P(X=4)=0.2^3\cdot0.8$, forgetting that the last bullet is fired whether it hits or misses.
:::

## Key terms

:::terms
- random variable | biến ngẫu nhiên
- discrete | rời rạc
- probability distribution table | bảng phân phối xác suất
- cumulative distribution function | hàm phân phối
- expected value (mean) | kì vọng
- variance | phương sai
- standard deviation | độ lệch chuẩn
- mode | mốt
- long-run average | giá trị trung bình về lâu dài
:::

## Summary

- Distribution table: values $x_i$ with probabilities $p_i\geq0$, $\sum p_i=1$; the distribution function $F(x)=P(X<x)$ is a step function.
- $E(X)=\sum x_ip_i$; $E(aX+b)=aE(X)+b$; $E(X+Y)=E(X)+E(Y)$.
- $V(X)=E\left(X^2\right)-(EX)^2$; $V(aX+b)=a^2V(X)$; $\sigma=\sqrt V$.
- Decisions: a higher expected value is better; when equal, a smaller variance means less risk.

## Practice

After writing a distribution table, add up the probabilities to make sure you get $1$ before going on. It is the cheapest and most effective self-check there is.

:::exercise
A fair coin is tossed $3$ times. Let $X$ be the number of heads. Write the distribution table of $X$ and find $E(X)$ and $V(X)$.

::hint
**What you need:** Bernoulli's formula with $n=3$, $p=\frac12$.

**Steps:**
1. $P(X=k)=C_3^k\left(\frac12\right)^3$.
2. Find $E(X)$ and $E\left(X^2\right)$.

::solution
$P(X=0)=\frac18$, $P(X=1)=\frac38$, $P(X=2)=\frac38$, $P(X=3)=\frac18$.

$E(X)=\frac{0+3+6+3}8=1.5$; $E\left(X^2\right)=\frac{0+3+12+9}8=3$; $V(X)=3-2.25=0.75$.

**Answer.** $E(X)=1.5$; $V(X)=0.75$.
:::

:::exercise
A random variable $X$ takes the values $1$, $2$, $3$, $4$ with $P(X=k)=ak$. Find $a$ and $E(X)$.

::hint
**What you need:** the probabilities add up to $1$.

**Steps:**
1. $a(1+2+3+4)=1$.
2. $E(X)=\sum k\cdot ak$.

::solution
$10a=1$, so $a=0.1$. $E(X)=0.1(1+4+9+16)=3$.

**Answer.** $a=0.1$; $E(X)=3$.
:::

:::exercise
Given $E(X)=2$ and $V(X)=1.5$, find $E(2X-3)$, $V(2X-3)$ and $E\left(X^2\right)$.

::hint
**What you need:** linearity of expected value; $V(aX+b)=a^2V(X)$; $V=E\left(X^2\right)-(EX)^2$.

**Steps:**
1. Apply the properties directly.
2. Deduce $E\left(X^2\right)=V+(EX)^2$.

::solution
$E(2X-3)=2\cdot2-3=1$; $V(2X-3)=4\cdot1.5=6$; $E\left(X^2\right)=1.5+4=5.5$.

**Answer.** $1$; $6$; $5.5$.
:::

:::exercise
$X$ has distribution $P(X=0)=0.3$, $P(X=1)=0.5$, $P(X=2)=0.2$. Write the distribution function $F(x)=P(X<x)$ and find $P(0.5<X\leq2)$.

::hint
**What you need:** $F$ accumulates the probabilities of the values less than $x$.

**Steps:**
1. Consider the intervals $x\leq0$, $0<x\leq1$, $1<x\leq2$, $x>2$.
2. $P(0.5<X\leq2)=P(X=1)+P(X=2)$.

::solution
$$F(x)=\begin{cases}0,&x\leq0\\0.3,&0<x\leq1\\0.8,&1<x\leq2\\1,&x>2\end{cases}$$
$P(0.5<X\leq2)=0.5+0.2=0.7$.

**Answer.** As above; $0.7$.
:::

:::exercise
A box has $5$ products, $2$ of them faulty. Products are drawn one at a time, without replacement, until a good one appears. Let $X$ be the number of draws. Write the distribution table and find $E(X)$.

::hint
**What you need:** the multiplication rule with conditional probability.

**Steps:**
1. $X$ takes only $1$, $2$, $3$, since there are just $2$ faulty products.
2. $X=2$: the first is faulty and the second good.

::solution
$P(X=1)=\frac35$; $P(X=2)=\frac25\cdot\frac34=\frac3{10}$; $P(X=3)=\frac25\cdot\frac14\cdot1=\frac1{10}$. The total is $1$.

$E(X)=0.6+0.6+0.3=1.5$.

**Answer.** $E(X)=1.5$.
:::

:::exercise
Two investment projects give these profits (million dong). Project $A$: a gain of $20$ with probability $0.6$, a loss of $10$ with probability $0.4$. Project $B$: a gain of $10$ with probability $0.9$, a loss of $5$ with probability $0.1$. Compare them by expected value and standard deviation.

::hint
**What you need:** the expected value measures average profit, the standard deviation measures risk.

**Steps:**
1. Find $E$ and $E\left(X^2\right)$ for each project.
2. Compare.

::solution
Project $A$: $E=12-4=8$; $E\left(X^2\right)=240+40=280$; $V=280-64=216$; $\sigma\approx14.7$.

Project $B$: $E=9-0.5=8.5$; $E\left(X^2\right)=90+2.5=92.5$; $V=92.5-72.25=20.25$; $\sigma=4.5$.

Project $B$ has both the higher average profit and much lower risk, so it is better on both counts.

**Answer.** Choose project $B$.
:::

:::exercise
Let $X$ be $1$ if an event $A$ happens and $0$ otherwise, with $P(A)=p$. Find $E(X)$ and $V(X)$. For which $p$ is $V(X)$ largest?

::hint
**What you need:** $X^2=X$ when $X$ takes only $0$ and $1$.

**Steps:**
1. $E(X)=p$, $E\left(X^2\right)=p$.
2. Find the maximum of $p(1-p)$.

::solution
$E(X)=p$ and $V(X)=p-p^2=p(1-p)$. The function $p(1-p)$ has its maximum $\frac14$ at $p=\frac12$. Put simply: a fifty–fifty event is the hardest to predict.

**Answer.** $E=p$, $V=p(1-p)$, largest when $p=\dfrac12$.
:::

:::exercise
An insurance company sells a one-year policy for $1$ million dong. If the buyer has an accident during the year (probability $0.002$), the company pays $300$ million dong. Find the company's expected profit per policy.

::hint
**What you need:** the profit is a random variable with two values.

**Steps:**
1. The profit is $1$ with no accident and $1-300$ with one.
2. Find the expected value.

::solution
$E=1\cdot0.998+(1-300)\cdot0.002=1-300\cdot0.002=0.4$ million dong. The company makes $400$ thousand dong per policy on average; across tens of thousands of policies that profit is very stable, even though each single policy is a gamble.

**Answer.** $0.4$ million dong.
:::

:::exercise Applied
A newspaper seller buys papers each morning at $5$ thousand dong each and sells them at $8$ thousand dong; unsold papers are thrown away. Daily demand (in hundreds of papers) is $1$, $2$ or $3$ with probabilities $0.3$, $0.5$, $0.2$. Should the seller order $1$, $2$ or $3$ hundred papers a day to maximise expected profit?

::hint
**What you need:** for an order of $q$, the profit is $8\min(q,D)-5q$ (hundred thousand dong), where $D$ is the demand.

**Steps:**
1. Tabulate the profit against $D$ for each $q$.
2. Compute and compare the expected values.

::solution
Units: hundred thousand dong.

$q=1$: always sold out, profit $3$, expected value $3$.

$q=2$: if $D=1$ the profit is $8-10=-2$; if $D\geq2$ it is $16-10=6$. Expected value $0.3\cdot(-2)+0.7\cdot6=3.6$.

$q=3$: profits $-7$, $1$, $9$ for $D=1, 2, 3$. Expected value $-2.1+0.5+1.8=0.2$.

Ordering $2$ hundred papers gives the largest expected profit, $360$ thousand dong a day. This is a small version of the "newsvendor problem", a classic model in inventory management.

**Answer.** Order $2$ hundred papers.
:::

:::exercise Challenge
A fair coin is tossed until it shows heads. Let $X$ be the number of tosses. Find $E(X)$.

::hint
**What you need:** $P(X=k)=\left(\frac12\right)^k$; the sum $\sum_{k\geq1}kx^{k-1}=\frac1{(1-x)^2}$ for $|x|<1$.

**Steps:**
1. Write $E(X)=\sum_{k\geq1}k\left(\frac12\right)^k$.
2. Use the sum formula with $x=\frac12$.

::solution
$P(X=k)=\left(\frac12\right)^{k-1}\cdot\frac12=\left(\frac12\right)^k$. Hence
$$E(X)=\sum_{k=1}^\infty k\left(\frac12\right)^k=\frac12\sum_{k=1}^\infty k\left(\frac12\right)^{k-1}=\frac12\cdot\frac{1}{\left(1-\frac12\right)^2}=2.$$
On average it takes $2$ tosses. In general, if each try succeeds with probability $p$, it takes $\frac1p$ tries on average, an easy result to remember.

**Answer.** $E(X)=2$.
:::

## Mini test

:::quiz
::mc NB
For a discrete random variable, the probabilities in the distribution table add up to
A. $0$.
B. $1$.
C. $E(X)$.
D. it depends on the variable.
::key B
The values of $X$ form a partition, so the probabilities add up to $1$.

::mc TH
Given $V(X)=4$, the value of $V(-3X+5)$ is
A. $-7$.
B. $12$.
C. $36$.
D. $41$.
::key C
$V(aX+b)=a^2V(X)=9\cdot4=36$; the constant $5$ has no effect.

::mc TH
$X$ takes the values $0$, $1$, $2$ with probabilities $0.2$, $0.5$, $0.3$. Then $E(X)$ equals
A. $1.1$.
B. $1$.
C. $0.5$.
D. $1.3$.
::key A
$0+0.5+0.6=1.1$.

::mc VD
For $X$ in the previous question, $V(X)$ equals
A. $0.39$.
B. $0.49$.
C. $1.7$.
D. $0.59$.
::key B
$E\left(X^2\right)=0.5+1.2=1.7$; $V=1.7-1.21=0.49$.

::tf NB TH TH VD
A prize wheel pays $X$ (thousand dong): $0$ with probability $0.7$; $20$ with probability $0.25$; $100$ with probability $0.05$. Each spin costs $12$ thousand dong. Decide whether each statement is true or false:
a) The mode of $X$ is $0$.
b) $E(X)=10$.
c) In the long run, a player gains on average per spin.
d) $P(X>0)=0.3$.
::key T T F T
a) True: $0$ has the largest probability. b) True: $5+5=10$. c) False: $E(X)-12=-2<0$, so a player loses $2$ thousand dong per spin on average. d) True: $0.25+0.05$.

::sa TH
$X$ takes the values $1$, $2$, $3$ with probabilities $0.5$, $0.3$, $0.2$. Find $E\left(X^2\right)$.
::key 3.5
$0.5+1.2+1.8=3.5$.

::sa VD
A box has $4$ red and $2$ blue balls. Two balls are drawn at random. Let $X$ be the number of blue balls drawn. Find $E(X)$ (to two decimal places).
::key 0.67
Each ball drawn is blue with probability $\frac26$, so $E(X)=2\cdot\frac13\approx0.67$. From the table: $P(X=1)=\frac8{15}$, $P(X=2)=\frac1{15}$, $E=\frac{10}{15}$.
:::
