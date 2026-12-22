---
title: "Grouped data: measures of spread"
slug: grouped-data-measures-of-spread-grade-12
grade: 12
chapter: grouped-spread
description: "Explore grouped data: measures of spread with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 12."
---

## Getting started

Two delivery services both take 32.5 minutes on average. If you need to know when to be at home for a parcel, what else would you want to know?

Two services with the same average can still differ a lot in how reliable they are. This guide helps you measure spread in grouped data with the range, interquartile range, variance and standard deviation.

## Key ideas

:::definition Range
The range of grouped data is
$$R=u_{k+1}-u_1,$$
that is, the right end of the last class minus the left end of the first class.
:::

:::theorem Quartiles of grouped data
Let $[u_m, u_{m+1})$ be **the first class whose cumulative frequency is greater than or equal to $\frac n4$**, let $n_m$ be its frequency and $C=n_1+\cdots+n_{m-1}$ the cumulative frequency of the classes before it. Then
$$Q_1=u_m+\frac{\frac n4-C}{n_m}\cdot(u_{m+1}-u_m).$$
$Q_3$ is found in exactly the same way, with $\frac n4$ replaced by $\frac{3n}{4}$ (and the class chosen using $\frac{3n}{4}$).
:::

:::definition Interquartile range
The interquartile range of grouped data is $\Delta_Q=Q_3-Q_1$. The interval from $Q_1$ to $Q_3$ holds about the middle half of the data; the smaller $\Delta_Q$, the more concentrated the middle of the data.
:::

:::definition Variance and standard deviation
The variance of grouped data is
$$s^2=\frac{1}{n}\left[n_1(x_1-\bar{x})^2+n_2(x_2-\bar{x})^2+\cdots+n_k(x_k-\bar{x})^2\right].$$
The standard deviation is $s=\sqrt{s^2}$. The variance can also be found with the formula
$$s^2=\frac{1}{n}\left(n_1x_1^2+n_2x_2^2+\cdots+n_kx_k^2\right)-\bar{x}^2.$$
:::

## Worked examples

### Example 1. Comparing quartiles for weekly exercise time

Use this when you need one number for how widely data is spread, and the interquartile range resists outliers.

:::example
The weekly hours of exercise of $30$ students are given in the table.

| Hours | $[0, 2)$ | $[2, 4)$ | $[4, 6)$ | $[6, 8)$ | $[8, 10)$ |
|---|---|---|---|---|---|
| Students | $3$ | $7$ | $10$ | $6$ | $4$ |

Is each claim true or false?

a) The range of the data is $10$.

b) The first quartile lies in the class $[2, 4)$.

c) $Q_3\approx6.83$.

d) The interquartile range is greater than $4$.

**Key idea.** $R=u_{k+1}-u_1$; the class containing $Q_1$ is the first class with cumulative frequency $\ge\frac n4$.

**How to start**
1. Cumulative frequencies: $3$, $10$, $20$, $26$, $30$; $\frac n4=7.5$, $\frac{3n}{4}=22.5$.
2. Find $Q_1$, $Q_3$ and $\Delta_Q$.

**Solution**

The sample size is $n=3+7+10+6+4=30$. The cumulative frequencies are $3$, $10$, $20$, $26$, $30$.

a) **True.** The range is the right endpoint of the last class minus the left endpoint of the first class: $R=10-0=10$.

b) **True.** We have $\dfrac n4=7.5$ and $3<7.5\le10$, so $Q_1$ lies in the class $[2, 4)$. Precisely,
$$Q_1=2+\frac{7.5-3}{7}\cdot2=\frac{23}{7}\approx3.29.$$

c) **True.** We have $\dfrac{3n}{4}=22.5$ and $20<22.5\le26$, so $Q_3$ lies in the class $[6, 8)$. Hence
$$Q_3=6+\frac{22.5-20}{6}\cdot2=\frac{41}{6}\approx6.83.$$

d) **False.** The interquartile range is
$$\Delta_Q=Q_3-Q_1=\frac{41}{6}-\frac{23}{7}=\frac{287-138}{42}=\frac{149}{42}\approx3.55.$$
Since $3.55<4$, $\Delta_Q$ is not greater than $4$.

So statements a), b), c) are true; statement d) is false.

**Answer.** a) True; b) True; c) True; d) False.
:::

### Example 2. Which delivery service is more consistent?

Variance and standard deviation measure how far values stray from the mean, so a smaller value means more consistency.

:::example
Two delivery services P and Q recorded the delivery times (minutes) of $40$ orders each.

| Time (minutes) | $[20, 25)$ | $[25, 30)$ | $[30, 35)$ | $[35, 40)$ | $[40, 45)$ |
|---|---|---|---|---|---|
| Service P | $2$ | $10$ | $16$ | $10$ | $2$ |
| Service Q | $8$ | $8$ | $8$ | $8$ | $8$ |

Find the mean time and the standard deviation for each service. Which service delivers more reliably on time?

**Key idea.** With equal means, the smaller $s$ means more reliable.

**How to start**
1. Midpoints $22.5$, $27.5$, …, $42.5$. Both tables are symmetric about $32.5$.
2. The deviations are $-10$, $-5$, $0$, $5$, $10$.

**Solution**

The class midpoints are $22.5$, $27.5$, $32.5$, $37.5$, $42.5$ (minutes). Each service has $n=40$ orders.

Service P: the mean is
$$\bar{x}_P=\frac{2\cdot22.5+10\cdot27.5+16\cdot32.5+10\cdot37.5+2\cdot42.5}{40}=\frac{1300}{40}=32.5.$$

Service Q: the mean is
$$\bar{x}_Q=\frac{8\cdot(22.5+27.5+32.5+37.5+42.5)}{40}=\frac{8\cdot162.5}{40}=32.5.$$

So both services have the same mean delivery time, $\bar{x}=32.5$ minutes. The deviations $x_i-\bar{x}$ are $-10$, $-5$, $0$, $5$, $10$.

Variance and standard deviation of service P:
$$s_P^2=\frac{2\cdot100+10\cdot25+16\cdot0+10\cdot25+2\cdot100}{40}=\frac{900}{40}=22.5,\qquad s_P=\sqrt{22.5}\approx4.74.$$

Variance and standard deviation of service Q:
$$s_Q^2=\frac{8\cdot(100+25+0+25+100)}{40}=\frac{2000}{40}=50,\qquad s_Q=\sqrt{50}\approx7.07.$$

Since $s_P<s_Q$, the delivery times of service P are less spread out around the mean.

So each service has a mean delivery time of $32.5$ minutes; the standard deviation is about $4.74$ minutes for P and about $7.07$ minutes for Q. Service P delivers more reliably on time.

**Answer.** Mean $32.5$ minutes; $s\approx4.74$ (P) and $s\approx7.07$ (Q). Service P is more reliable.
:::

### Example 3. The spread of journey times

Journey times are a good place to practise computing spread from a grouped table.

:::example
| Time (minutes) | $[0,10)$ | $[10,20)$ | $[20,30)$ | $[30,40)$ | $[40,50)$ |
|---|---|---|---|---|---|
| Students | 4 | 12 | 12 | 8 | 4 |

Find $R$, $Q_1$, $Q_3$ and $\Delta_Q$ for the travel times of class 12A.

**Solution**

The sample size is $n=40$ and the cumulative frequencies are $4$, $16$, $28$, $36$, $40$. First, $R=50-0=50$.

$\frac n4=10$. Since $4<10\le16$, the class containing $Q_1$ is $[10, 20)$, with $C=4$, $n_m=12$:

$$Q_1=10+\frac{10-4}{12}\cdot10=10+5=15.$$

$\frac{3n}{4}=30$. Since $28<30\le36$, the class containing $Q_3$ is $[30, 40)$, with $C=28$, $n_m=8$:

$$Q_3=30+\frac{30-28}{8}\cdot10=30+2.5=32.5.$$

So $R=50$ minutes, $Q_1=15$, $Q_3=32.5$ and $\Delta_Q=32.5-15=17.5$ minutes. About half the students of class 12A take between $15$ and $32.5$ minutes to get to school.
:::

### Example 4. How much do sleep times vary?

Sleep times give a familiar setting for comparing the spread of two groups.

:::example
The nightly sleep (hours) of $40$ students is grouped as follows. Find $\bar{x}$, $s^2$ and $s$.

| Sleep (hours) | $[4, 5)$ | $[5, 6)$ | $[6, 7)$ | $[7, 8)$ | $[8, 9)$ |
|---|---|---|---|---|---|
| Students | $2$ | $6$ | $14$ | $12$ | $6$ |

**Solution**

The class midpoints are the middles of the classes. We draw up the table:

| Class | $x_i$ | $n_i$ | $n_ix_i$ | $n_ix_i^2$ |
|---|---|---|---|---|
| $[4, 5)$ | $4.5$ | $2$ | $9$ | $40.5$ |
| $[5, 6)$ | $5.5$ | $6$ | $33$ | $181.5$ |
| $[6, 7)$ | $6.5$ | $14$ | $91$ | $591.5$ |
| $[7, 8)$ | $7.5$ | $12$ | $90$ | $675$ |
| $[8, 9)$ | $8.5$ | $6$ | $51$ | $433.5$ |
| Total | | $40$ | $274$ | $1922$ |

Divide the last two totals by $n=40$:

$$\bar{x}=\frac{274}{40}=6.85,\qquad s^2=\frac{1922}{40}-6.85^2=48.05-46.9225=1.1275,\qquad s\approx1.06.$$

So on average a student sleeps $6.85$ hours, with a standard deviation of about $1.06$ hours.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Wrong end point for $R$.**

**Common slip.** For class 12A, $R=40-0=40$ (using the left end of the last class).

**Why?** The largest value may be close to $50$.

**Try this instead.** $R=u_{k+1}-u_1=50$.
:::

:::warning
**Forgetting the frequencies.**

**Common slip.** For machine A, $s^2=\dfrac{64+16+0+16+64}{5}=32$.

**Why?** Each midpoint stands for $n_i$ bags, not one bag.

**Try this instead.** $s^2=\dfrac{512}{50}=10.24$.
:::

:::warning
**Including the quartile's own class in $C$.** Wrong: $Q_1=10+\frac{10-16}{12}\cdot10=5$, which is even below the left end $10$ of the class. Right: $C$ counts only the classes **before** it, $C=4$, so $Q_1=15$.
:::

:::warning
**Using a class end instead of the midpoint.** Wrong: taking $x_1=4$ for the class $[4, 5)$. Right: $x_1=\dfrac{4+5}{2}=4.5$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Look at the distances from the mean. A few observations far from the centre can have a large effect on the standard deviation.

### Recall

:::exercise Recall
The daily phone use (hours) of $20$ students is given in the table. Find $s^2$ and $s$ with the definition.

| Time (hours) | $[0, 4)$ | $[4, 8)$ | $[8, 12)$ | $[12, 16)$ |
|---|---|---|---|---|
| Students | $3$ | $7$ | $7$ | $3$ |

::hint
**Key idea.** $s^2=\dfrac1n\sum n_i(x_i-\bar{x})^2$ with $x_i$ the midpoints.

**How to start**
1. Midpoints $2$, $6$, $10$, $14$; find $\bar{x}$.
2. Find the deviations, square them and multiply by the frequencies.

::solution
The class midpoints are $2$, $6$, $10$, $14$ (hours) with frequencies $3$, $7$, $7$, $3$. The sample size is $n=3+7+7+3=20$.

The mean is
$$\bar{x}=\frac{3\cdot2+7\cdot6+7\cdot10+3\cdot14}{20}=\frac{6+42+70+42}{20}=\frac{160}{20}=8.$$

Using the definition $s^2=\dfrac1n\sum n_i(x_i-\bar{x})^2$, the deviations $x_i-\bar{x}$ are $-6$, $-2$, $2$, $6$, so
$$s^2=\frac{3\cdot(-6)^2+7\cdot(-2)^2+7\cdot2^2+3\cdot6^2}{20}=\frac{3\cdot36+7\cdot4+7\cdot4+3\cdot36}{20}=\frac{272}{20}=13.6.$$

The standard deviation is $s=\sqrt{s^2}=\sqrt{13.6}\approx3.69$.

So the variance is $s^2=13.6$ and the standard deviation is $s\approx3.69$ hours.
:::

:::exercise Recall
The masses (g) of $40$ apples are given in the table. Find $R$, $Q_1$, $Q_3$ and $\Delta_Q$.

| Mass (g) | $[150, 160)$ | $[160, 170)$ | $[170, 180)$ | $[180, 190)$ | $[190, 200)$ |
|---|---|---|---|---|---|
| Apples | $4$ | $10$ | $14$ | $8$ | $4$ |

::hint
**Key idea.** $R=u_{k+1}-u_1$; the formulas for $Q_1$, $Q_3$ of grouped data.

**How to start**
1. Write the cumulative frequencies.
2. Find the classes containing position $10$ and position $30$.
3. Substitute into the formula.

::solution
The sample size is $n=4+10+14+8+4=40$. The cumulative frequencies of the classes are $4$, $14$, $28$, $36$, $40$.

The range is the right endpoint of the last class minus the left endpoint of the first class: $R=200-150=50$.

For $\dfrac n4=10$: the first class whose cumulative frequency is at least $10$ is $[160, 170)$ (since $4<10\le14$). By the formula for the first quartile,
$$Q_1=160+\frac{10-4}{10}\cdot10=166.$$

For $\dfrac{3n}{4}=30$: the first class whose cumulative frequency is at least $30$ is $[180, 190)$ (since $28<30\le36$). Hence
$$Q_3=180+\frac{30-28}{8}\cdot10=182.5.$$

The interquartile range is $\Delta_Q=Q_3-Q_1=182.5-166=16.5$.

So $R=50$ g, $Q_1=166$, $Q_3=182.5$ and $\Delta_Q=16.5$ g.
:::

### Understanding

:::exercise Understanding
The daily reading times (minutes) of $50$ students are given in the table. Find $Q_1$, $Q_3$ and $\Delta_Q$ (to two decimal places).

| Time (minutes) | $[0, 20)$ | $[20, 40)$ | $[40, 60)$ | $[60, 80)$ | $[80, 100)$ |
|---|---|---|---|---|---|
| Students | $5$ | $9$ | $16$ | $12$ | $8$ |

::hint
**Key idea.** The position of $Q_1$ is $\frac n4=12.5$ and that of $Q_3$ is $\frac{3n}{4}=37.5$; the class width is $20$.

**How to start**
1. Cumulative frequencies: $5$, $14$, $30$, $42$, $50$.
2. Choose the class for each position and substitute into the formula.

::solution
The sample size is $n=5+9+16+12+8=50$. The cumulative frequencies are $5$, $14$, $30$, $42$, $50$.

For $\dfrac n4=12.5$: the first class whose cumulative frequency is at least $12.5$ is $[20, 40)$ (since $5<12.5\le14$). Hence
$$Q_1=20+\frac{12.5-5}{9}\cdot20=20+\frac{50}{3}=\frac{110}{3}\approx36.67.$$

For $\dfrac{3n}{4}=37.5$: the first class whose cumulative frequency is at least $37.5$ is $[60, 80)$ (since $30<37.5\le42$). Hence
$$Q_3=60+\frac{37.5-30}{12}\cdot20=72.5.$$

The interquartile range is $\Delta_Q=72.5-\dfrac{110}{3}\approx35.83$.

So $Q_1\approx36.67$ minutes, $Q_3=72.5$ minutes and $\Delta_Q\approx35.83$ minutes.
:::

:::exercise Understanding
The test marks of $40$ students are grouped as follows. Draw up the table and find $\bar{x}$, $s^2$, $s$.

| Mark | $[4, 5)$ | $[5, 6)$ | $[6, 7)$ | $[7, 8)$ | $[8, 9)$ | $[9, 10)$ |
|---|---|---|---|---|---|---|
| Students | $2$ | $5$ | $9$ | $14$ | $7$ | $3$ |

::hint
**Key idea.** $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$.

**How to start**
1. Midpoints $4.5$, $5.5$, …, $9.5$.
2. Find $\sum n_ix_i$ and $\sum n_ix_i^2$.

::solution
We draw up the table, with $x_i$ the midpoint of each class:

| Class | $x_i$ | $n_i$ | $n_ix_i$ | $n_ix_i^2$ |
|---|---|---|---|---|
| $[4, 5)$ | $4.5$ | $2$ | $9$ | $40.5$ |
| $[5, 6)$ | $5.5$ | $5$ | $27.5$ | $151.25$ |
| $[6, 7)$ | $6.5$ | $9$ | $58.5$ | $380.25$ |
| $[7, 8)$ | $7.5$ | $14$ | $105$ | $787.5$ |
| $[8, 9)$ | $8.5$ | $7$ | $59.5$ | $505.75$ |
| $[9, 10)$ | $9.5$ | $3$ | $28.5$ | $270.75$ |
| Total | | $40$ | $288$ | $2136$ |

From the table, $n=40$, $\sum n_ix_i=288$ and $\sum n_ix_i^2=2136$.

The mean is
$$\bar{x}=\frac{288}{40}=7.2.$$

Using $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$, we get
$$s^2=\frac{2136}{40}-7.2^2=53.4-51.84=1.56.$$

The standard deviation is $s=\sqrt{1.56}\approx1.25$.

So $\bar{x}=7.2$; $s^2=1.56$; $s\approx1.25$.
:::

:::exercise Understanding
A shop tests the battery life (hours) of $50$ phones of each of two models X and Y.

| Battery life (hours) | $[8, 10)$ | $[10, 12)$ | $[12, 14)$ | $[14, 16)$ | $[16, 18)$ |
|---|---|---|---|---|---|
| Model X | $3$ | $10$ | $24$ | $10$ | $3$ |
| Model Y | $8$ | $12$ | $10$ | $12$ | $8$ |

Find the interquartile range of each model. If a customer wants a steady battery life, which model should they choose?

::hint
**Key idea.** a smaller $\Delta_Q$ means the middle of the data is more concentrated.

**How to start**
1. Positions $12.5$ and $37.5$; write the cumulative frequencies for each model.
2. Find $Q_1$, $Q_3$ and $\Delta_Q$ for each model and compare.

::solution
Each model has $n=50$ phones, so $\dfrac n4=12.5$ and $\dfrac{3n}{4}=37.5$.

Model X: the cumulative frequencies are $3$, $13$, $37$, $47$, $50$. Since $3<12.5\le13$, $Q_1$ lies in the class $[10, 12)$; since $37<37.5\le47$, $Q_3$ lies in the class $[14, 16)$. Hence
$$Q_1=10+\frac{12.5-3}{10}\cdot2=11.9,\qquad Q_3=14+\frac{37.5-37}{10}\cdot2=14.1,\qquad \Delta_Q=14.1-11.9=2.2.$$

Model Y: the cumulative frequencies are $8$, $20$, $30$, $42$, $50$. Since $8<12.5\le20$, $Q_1$ lies in the class $[10, 12)$; since $30<37.5\le42$, $Q_3$ lies in the class $[14, 16)$. Hence
$$Q_1=10+\frac{12.5-8}{12}\cdot2=10.75,\qquad Q_3=14+\frac{37.5-30}{12}\cdot2=15.25,\qquad \Delta_Q=15.25-10.75=4.5.$$

Both models have the same range of $18-8=10$ hours. The range alone can’t tell us which model is more consistent. The smaller the interquartile range, the more concentrated the middle half of the data, that is, the steadier the battery life. Since $2.2<4.5$, the $\Delta_Q$ of X is much smaller.

So $\Delta_Q=2.2$ hours (model X) and $\Delta_Q=4.5$ hours (model Y); a customer who wants a steady battery life should choose model X.
:::

### Application

:::exercise Application
The masses (kg) of $40$ students are given in the table. Find the interquartile range (in kg, to two decimal places).

| Mass (kg) | $[40, 45)$ | $[45, 50)$ | $[50, 55)$ | $[55, 60)$ | $[60, 65)$ |
|---|---|---|---|---|---|
| Students | $4$ | $9$ | $15$ | $8$ | $4$ |

::hint
**Key idea.** The formulas for $Q_1$, $Q_3$; the class width is $5$.

**How to start**
1. Cumulative frequencies: $4$, $13$, $28$, $36$, $40$.
2. Position $10$ lies in $[45, 50)$, position $30$ in $[55, 60)$.

::solution
The sample size is $n=4+9+15+8+4=40$. The cumulative frequencies are $4$, $13$, $28$, $36$, $40$.

For $\dfrac n4=10$: since $4<10\le13$, $Q_1$ lies in the class $[45, 50)$. Hence
$$Q_1=45+\frac{10-4}{9}\cdot5=\frac{145}{3}\approx48.33.$$

For $\dfrac{3n}{4}=30$: since $28<30\le36$, $Q_3$ lies in the class $[55, 60)$. Hence
$$Q_3=55+\frac{30-28}{8}\cdot5=56.25.$$

The interquartile range is
$$\Delta_Q=Q_3-Q_1=56.25-\frac{145}{3}\approx7.9167.$$

To 2 decimal places, $\Delta_Q\approx7.92$.

So the interquartile range of the data is about $7.92$ kg.
:::

:::exercise Application
The heights (cm) of $50$ students are given in the table. Find the standard deviation (in cm, to two decimal places).

| Height (cm) | $[150, 155)$ | $[155, 160)$ | $[160, 165)$ | $[165, 170)$ | $[170, 175)$ |
|---|---|---|---|---|---|
| Students | $5$ | $12$ | $18$ | $10$ | $5$ |

::hint
**Key idea.** $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$; do not round $\bar{x}$ along the way.

**How to start**
1. Midpoints $152.5$, $157.5$, …, $172.5$.
2. Find $\bar{x}$, then $s^2$; take the square root and round only at the end.

::solution
The class midpoints are $152.5$, $157.5$, $162.5$, $167.5$, $172.5$ (cm) with frequencies $5$, $12$, $18$, $10$, $5$. The sample size is $n=5+12+18+10+5=50$.

We compute the sum
$$\sum n_ix_i=5\cdot152.5+12\cdot157.5+18\cdot162.5+10\cdot167.5+5\cdot172.5=8115,$$
so the mean is $\bar{x}=\dfrac{8115}{50}=162.3$.

Next,
$$\sum n_ix_i^2=116281.25+297675+475312.5+280562.5+148781.25=1318612.5.$$

Using $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$, we get
$$s^2=\frac{1318612.5}{50}-162.3^2=26372.25-26341.29=30.96.$$

Hence $s=\sqrt{30.96}\approx5.564$, which is $5.56$ to two decimal places.

So the standard deviation of the heights is about $5.56$ cm.
:::

:::exercise Application
For class 12A we have $Q_1=15$ and $Q_3=32.5$ minutes. A new student who joins the class takes $62$ minutes to get to school. By the $1.5\,\Delta_Q$ rule, is this time an outlier?

::hint
**Key idea.** a value is an outlier if it is greater than $Q_3+1.5\,\Delta_Q$ or less than $Q_1-1.5\,\Delta_Q$.

**How to start**
1. Compute $\Delta_Q$ and $1.5\,\Delta_Q$.
2. Compute the upper limit and compare it with $62$.

::solution
By the $1.5\,\Delta_Q$ rule, a value is an outlier if it is greater than $Q_3+1.5\,\Delta_Q$ or less than $Q_1-1.5\,\Delta_Q$.

With $Q_1=15$ and $Q_3=32.5$, we have $\Delta_Q=32.5-15=17.5$ and $1.5\,\Delta_Q=1.5\cdot17.5=26.25$.

The upper limit is
$$Q_3+1.5\,\Delta_Q=32.5+26.25=58.75.$$

Since $62>58.75$, the time of $62$ minutes exceeds the upper limit.

So $62$ minutes is an outlier for this class.
:::

### Challenge

:::exercise Challenge
Grouped data have the following frequency table, where $x$ is an unknown positive integer.

| Class | $[0, 10)$ | $[10, 20)$ | $[20, 30)$ | $[30, 40)$ |
|---|---|---|---|---|
| Frequency | $4$ | $x$ | $10$ | $6$ |

We know that $Q_1=13.75$ and that $Q_1$ lies in the class $[10, 20)$. Find $x$.

::hint
**Key idea.** $n=20+x$; $Q_1=u_m+\dfrac{\frac n4-C}{n_m}\cdot h$.

**How to start**
1. Write $Q_1$ in terms of $x$ with $u_m=10$, $C=4$, $n_m=x$, $h=10$.
2. Solve the equation, then check the condition for choosing the class.

::solution
The sample size is $n=4+x+10+6=20+x$, so $\dfrac n4=\dfrac{20+x}{4}$. Since $Q_1$ lies in the class $[10, 20)$, which has frequency $x$ and whose preceding cumulative frequency is $4$, we have
$$Q_1=10+\frac{\frac{20+x}{4}-4}{x}\cdot10.$$

We are given $Q_1=13.75$. Since $\dfrac{20+x}{4}-4=\dfrac{x+4}{4}$, the equation becomes
$$10+\frac{x+4}{4x}\cdot10=13.75\iff\frac{x+4}{4x}\cdot10=3.75\iff 10x+40=15x\iff x=8.$$

Check: $x=8$ is a positive integer. Then $n=28$, $\dfrac n4=7$ and $4<7\le12$, so $Q_1$ does lie in the class $[10, 20)$; indeed, $Q_1=10+\dfrac{7-4}{8}\cdot10=13.75$.

So $x=8$.
:::

:::exercise Challenge
Two groups use the same class intervals $[0,10)$, $[10,20)$, $[20,30)$ and $[30,40)$. The frequencies are 1, 9, 9, 1 for group A and 5, 5, 5, 5 for group B. Use the class midpoints and divide by $n$ when calculating the variance. Find each standard deviation and compare the spread of the two groups.

::hint
Use the same four midpoints for both groups. Which group places more of its observations near the middle?

::solution
The midpoints are 5, 15, 25 and 35. Both groups have mean 20 and size 20. For A the variance is $(2\cdot225+18\cdot25)/20=45$. For B it is $(10\cdot225+10\cdot25)/20=125$. Taking square roots gives $3\sqrt5$ for A and $5\sqrt5$ for B. Group A has the smaller spread.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Range and interquartile range of grouped data](lesson:grouped-range-iqr)
- [Variance and standard deviation of grouped data](lesson:grouped-variance-sd)

Once the examples feel comfortable, try the [chapter review test](review:grouped-spread), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
