---
title: "Grouped data: measures of centre"
slug: grouped-data-measures-of-centre-grade-11
grade: 11
chapter: grouped-central
description: "Explore grouped data: measures of centre with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

A shopkeeper has grouped a month’s daily takings into intervals. Can you still estimate a typical day’s takings without knowing the exact amount taken each day?

Even without the raw figures, a grouped table is enough to estimate the key measures. This guide helps you build grouped tables and estimate the mean, median, quartiles and mode from them.

## Key ideas

:::definition Grouped data
Split the data into classes $[a_i,a_{i+1})$ of width $a_{i+1}-a_i$. The frequency $m_i$ counts observations in class $i$. The frequencies sum to the sample size $n$.
:::

:::theorem Relative frequency and cumulative frequency
Take grouped data of sample size $n$, in which class $i$ has frequency $m_i$.
- The **relative frequency** of class $i$ is $f_i=\dfrac{m_i}{n}\cdot100\%$. The relative frequencies add up to $100\%$.
- The **cumulative frequency** of class $i$ is the sum of the frequency of that class and of all the classes before it: $m_1+m_2+\dots+m_i$. It tells us how many data values are **less than** the upper boundary of that class.
:::

:::definition Representative value
The **representative value** of the class $[a_i, a_{i+1})$ is the midpoint of the class: $c_i=\dfrac{a_i+a_{i+1}}{2}$.
:::

:::theorem The mean of grouped data
Take grouped data of sample size $n$ with $k$ classes, where class $i$ has representative value $c_i$ and frequency $m_i$. The (estimated) mean is
$$\bar{x}=\dfrac{m_1c_1+m_2c_2+\dots+m_kc_k}{n}.$$
:::

:::theorem The median and quartiles of grouped data
Take grouped data of sample size $n$, in which class $j$ has frequency $m_j$ and cumulative frequency $C_j$ (put $C_0=0$). For $r=1, 2, 3$, let $[a_p, a_{p+1})$ be the first class with $C_p\ge\dfrac{rn}{4}$. The $r$th quartile is
$$Q_r=a_p+\dfrac{\dfrac{rn}{4}-C_{p-1}}{m_p}\cdot(a_{p+1}-a_p).$$
The second quartile $Q_2$ is the **median** $M_e$; $Q_1$ is the **lower quartile** and $Q_3$ is the **upper quartile**.
:::

:::theorem The mode of grouped data
Let $[u_j, u_{j+1})$ be the class with the greatest frequency $m_j$, let $h=u_{j+1}-u_j$ be its width, and let $m_{j-1}$, $m_{j+1}$ be the frequencies of the two neighbouring classes (taken as $0$ if there is no such class). The mode is
$$M_o=u_j+\dfrac{m_j-m_{j-1}}{(m_j-m_{j-1})+(m_j-m_{j+1})}\cdot h.$$
:::

## Worked examples

### Example 1. Grouping pupils’ heights

Use this when you need to read a table where the data has already been grouped into intervals.

:::example
The heights of $40$ students are grouped: $[150, 155)$ has $4$, $[155, 160)$ has $10$, $[160, 165)$ has $14$, $[165, 170)$ has $9$, $[170, 175)$ has $3$ students.

a) Write the representative value of each class.

b) Assuming that the heights in each class are spread evenly, estimate the number of students shorter than $162.5$ cm.

**Key idea.** The representative value is the midpoint of the class; $162.5$ is the midpoint of the class $[160, 165)$.

**How to start**
1. Find the midpoint of each class.
2. Add the classes that lie entirely below $162.5$ and half of the class $[160, 165)$.

**Solution**

a) The representative value of a class $[a, b)$ is its midpoint $\dfrac{a+b}{2}$. We have
$$\frac{150+155}{2}=152.5,\quad\frac{155+160}{2}=157.5,\quad\frac{160+165}{2}=162.5,\quad\frac{165+170}{2}=167.5,\quad\frac{170+175}{2}=172.5.$$

b) The classes $[150, 155)$ and $[155, 160)$ lie entirely below $162.5$ cm and contain
$$4+10=14\ (\text{students}).$$

The point $162.5$ is the midpoint of the class $[160, 165)$. Since the heights in this class are spread evenly, the lower half of the class, that is the part $[160, 162.5)$, contains about
$$\frac{14}{2}=7\ (\text{students}).$$

Hence the number of students shorter than $162.5$ cm is about $14+7=21$.

So the representative values are $152.5; 157.5; 162.5; 167.5; 172.5$ and about $21$ students are shorter than $162.5$ cm.
:::

### Example 2. What a month of shop takings tells us

With grouped data, every measure is an estimate, so keep that in mind when drawing conclusions.

:::example
The daily takings (in millions of đồng) of a shop over $30$ days are grouped: $[10, 15)$ has $4$ days, $[15, 20)$ has $9$ days, $[20, 25)$ has $10$ days, $[25, 30)$ has $5$ days, $[30, 35)$ has $2$ days. Decide whether each statement is true or false.

a) $Q_1$ lies in the class $[15, 20)$.

b) The median is $M_e=21$.

c) The estimated mean is $\bar{x}\approx21.17$.

d) The mode is $M_o=22.5$.

**Key idea.** The cumulative frequencies are $4, 13, 23, 28, 30$; $\dfrac n4=7.5$, $\dfrac n2=15$.

**How to start**
1. a) Find the first class with $C_p\ge7.5$.
2. b) Find $M_e$ in the class $[20, 25)$.
3. c), d) Find $\bar{x}$ and $M_o$.

**Solution**

The sample size is $n=4+9+10+5+2=30$. The cumulative frequencies are $4$, $13$, $23$, $28$, $30$. The class width is $h=5$.

a) **True.** We have $\dfrac n4=7.5$ and $C_1=4<7.5\le C_2=13$, so $Q_1$ lies in the class $[15, 20)$.

b) **True.** We have $\dfrac n2=15$ and $C_2=13<15\le C_3=23$, so the median class is $[20, 25)$ with $m_3=10$. Hence
$$M_e=20+\frac{15-13}{10}\cdot5=21.$$

c) **True.** The representative values are $12.5$; $17.5$; $22.5$; $27.5$; $32.5$. Hence
$$\bar{x}=\frac{12.5\cdot4+17.5\cdot9+22.5\cdot10+27.5\cdot5+32.5\cdot2}{30}=\frac{635}{30}\approx21.17.$$

d) **False.** The class with the greatest frequency is $[20, 25)$ with $m_j=10$; its neighbouring classes have frequencies $9$ and $5$. Hence
$$M_o=20+\frac{10-9}{(10-9)+(10-5)}\cdot5=20+\frac16\cdot5\approx20.83.$$
The value $22.5$ is only the representative value of the class $[20, 25)$, not the mode.

So statements a), b), c) are true; statement d) is false.

**Answer.** a) True; b) True; c) True; d) False.
:::

### Example 3. Building a frequency table from test scores

Building a grouped table means choosing sensible class widths and counting carefully.

:::example
Test marks of $20$ students (out of $10$; nobody scored $10$):
$$5.5;\ 6;\ 7.5;\ 8;\ 6.5;\ 7;\ 9;\ 5;\ 6;\ 7.5;\ 8.5;\ 6.5;\ 7;\ 8;\ 9.5;\ 7.5;\ 6;\ 8;\ 5.5;\ 7.$$
Build a grouped frequency table with the classes $[5, 6)$, $[6, 7)$, $[7, 8)$, $[8, 9)$, $[9, 10)$ and find the relative frequency of each class.

**Solution**

Count the marks in each class: $[5, 6)$ contains $5; 5.5; 5.5$, which is $3$ values; $[6, 7)$ contains $6; 6; 6; 6.5; 6.5$, which is $5$ values; $[7, 8)$ contains $7; 7; 7; 7.5; 7.5; 7.5$, which is $6$ values; $[8, 9)$ contains $8; 8; 8; 8.5$, which is $4$ values; $[9, 10)$ contains $9; 9.5$, which is $2$ values. The total is $3+5+6+4+2=20$.

| Class (marks) | $[5, 6)$ | $[6, 7)$ | $[7, 8)$ | $[8, 9)$ | $[9, 10)$ |
|---|---|---|---|---|---|
| Frequency | $3$ | $5$ | $6$ | $4$ | $2$ |
| Relative frequency | $15\%$ | $25\%$ | $30\%$ | $20\%$ | $10\%$ |

So the frequencies are $3, 5, 6, 4, 2$ and the relative frequencies are $15\%, 25\%, 30\%, 20\%, 10\%$.
:::

### Example 4. Comparing grouped estimates with actual journey times

Comparing estimates with the actual values shows how good grouped estimates really are.

:::example
| Time (minutes) | $[0,10)$ | $[10,20)$ | $[20,30)$ | $[30,40)$ | $[40,50)$ |
|---|---|---|---|---|---|
| Students | 6 | 14 | 12 | 6 | 2 |

Sorted raw times in minutes

5, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14, 14, 15, 15, 16, 17, 18, 18, 19, 20, 20, 21, 22, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 33, 35, 36, 38, 41, 44.

Estimate $M_e$, $Q_1$, $Q_3$ for the journey times, and compare them with the values from the raw data.

**Solution**

The cumulative frequencies are $6$, $20$, $32$, $38$, $40$ and $n=40$.

Median: $\dfrac n2=20$, and the first class with $C_p\ge20$ is $[10, 20)$ ($p=2$, $C_1=6$, $m_2=14$). So $M_e=10+\dfrac{20-6}{14}\cdot10=20$.

Lower quartile: $\dfrac n4=10$; the first class with $C_p\ge10$ is also $[10, 20)$. So $Q_1=10+\dfrac{10-6}{14}\cdot10\approx12.86$.

Upper quartile: $\dfrac{3n}{4}=30$; the first class with $C_p\ge30$ is $[20, 30)$ ($C_2=20$, $m_3=12$). So $Q_3=20+\dfrac{30-20}{12}\cdot10\approx28.33$.

So $M_e=20$, $Q_1\approx12.86$, $Q_3\approx28.33$ minutes.

**Compared with the raw data.** From the $40$ raw values we have $M_e=19.5$, $Q_1=12.5$ and $Q_3=27.5$. The estimates differ by less than one minute.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Overlapping classes or classes with gaps.**

**Common slip.** The classes $[10, 20]$ and $[20, 30]$.

**Why?** a value equal to $20$ lies in both classes and is counted twice.

**Try this instead.** Use half-open intervals $[10, 20)$, $[20, 30)$.
:::

:::warning
**Forgetting to multiply by the frequencies when finding the mean.** Consider five classes with frequencies $6,14,12,6,2$.

**Common slip.** $\bar{x}=\dfrac{5+15+25+35+45}{5}=25$.

**Why?** This treats every class as having the same number of students.

**Try this instead.** $\bar{x}=\dfrac{6\cdot5+14\cdot15+12\cdot25+6\cdot35+2\cdot45}{40}=21$.
:::

:::warning
**Confusing frequency with relative frequency.**

**Common slip.** a class with $14$ of $40$ students is $14\%$.

**Why?** $14$ is a number of students, not a percentage.

**Try this instead.** $\dfrac{14}{40}\cdot100\%=35\%$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Start with the cumulative frequencies. Your estimate of the median should fall within the boundaries of the class you identified.

### Recall

:::exercise Recall
The heights (in cm) of $20$ students are $152, 158, 161, 165, 149, 170, 155, 162, 168, 157, 160, 173, 154, 163, 166, 159, 151, 164, 169, 156$. Build a grouped frequency table with the classes $[145, 150)$, $[150, 155)$, $[155, 160)$, $[160, 165)$, $[165, 170)$, $[170, 175)$.

::hint
**Key idea.** Every value belongs to exactly one class of the form $[a, b)$; check that the frequencies add up to $20$.

**How to start**
1. For each number, decide which class contains it (note that $150$ belongs to $[150, 155)$).
2. Count the frequencies and add them up as a check.

::solution
To build a grouped frequency table, we place each value into the class that contains it. Each class has the form $[a, b)$, so it includes $a$ but not $b$ (for example $165$ belongs to the class $[165, 170)$, not to $[160, 165)$).

Arrange the $20$ values in increasing order:
$$149, 151, 152, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 168, 169, 170, 173.$$

Count the values in each class:

- Class $[145, 150)$: $149$, which is $1$ value.
- Class $[150, 155)$: $151, 152, 154$, which is $3$ values.
- Class $[155, 160)$: $155, 156, 157, 158, 159$, which is $5$ values.
- Class $[160, 165)$: $160, 161, 162, 163, 164$, which is $5$ values.
- Class $[165, 170)$: $165, 166, 168, 169$, which is $4$ values.
- Class $[170, 175)$: $170, 173$, which is $2$ values.

Check: $1+3+5+5+4+2=20$, which equals the number of students.

So the grouped frequency table is

| Height (cm) | $[145, 150)$ | $[150, 155)$ | $[155, 160)$ | $[160, 165)$ | $[165, 170)$ | $[170, 175)$ |
|---|---|---|---|---|---|---|
| Frequency | $1$ | $3$ | $5$ | $5$ | $4$ | $2$ |

**Answer.** The frequencies are $1, 3, 5, 5, 4, 2$.
:::

:::exercise Recall
Grouped heights (in cm) of a sample of size $50$: $[140, 150)$ has $5$, $[150, 160)$ has $12$, $[160, 170)$ has $18$, $[170, 180)$ has $10$, $[180, 190)$ has $5$ people. Find the relative frequency and cumulative frequency of each class.

::hint
**Key idea.** $f_i=\dfrac{m_i}{n}\cdot100\%$; the cumulative frequency is a running total.

**How to start**
1. Divide each frequency by $50$ and multiply by $100\%$.
2. Add up the frequencies as a running total.

::solution
The sample size is $n=50$. The relative frequency of a class with frequency $m$ is $\dfrac{m}{n}\cdot100\%$; the cumulative frequency of a class is the sum of the frequency of that class and of all classes before it.

Relative frequency of each class:
$$\frac{5}{50}=10\%,\quad\frac{12}{50}=24\%,\quad\frac{18}{50}=36\%,\quad\frac{10}{50}=20\%,\quad\frac{5}{50}=10\%.$$

Check: $10\%+24\%+36\%+20\%+10\%=100\%$.

Cumulative frequency of each class:
$$5,\quad5+12=17,\quad17+18=35,\quad35+10=45,\quad45+5=50.$$

Check: the cumulative frequency of the last class equals the sample size $50$.

So we get the table

| Class | $[140, 150)$ | $[150, 160)$ | $[160, 170)$ | $[170, 180)$ | $[180, 190)$ |
|---|---|---|---|---|---|
| Relative frequency | $10\%$ | $24\%$ | $36\%$ | $20\%$ | $10\%$ |
| Cumulative frequency | $5$ | $17$ | $35$ | $45$ | $50$ |

**Answer.** Relative frequencies: $10\%, 24\%, 36\%, 20\%, 10\%$; cumulative frequencies: $5, 17, 35, 45, 50$.
:::

### Understanding

:::exercise Understanding
Each of the following grouped tables of weights (in kg) has an error. Point out the error and correct it.

a) $[40, 45)$, $[45, 50]$, $[50, 55)$, $[55, 60)$.

b) $[40, 45)$, $[45, 50)$, $[55, 60)$, $[60, 65)$.

::hint
**Key idea.** The classes must be consecutive, non-overlapping and without gaps.

**How to start**
1. Check whether the upper boundary of each class equals the lower boundary of the next.
2. Look for any interval that is not covered.

::solution
A correct grouped table has consecutive classes: every class has the form $[a, b)$ and the right endpoint of one class is the left endpoint of the next, so each value belongs to exactly one class.

a) The class $[45, 50]$ contains the value $50$. The value $50$ also belongs to $[50, 55)$, so it is counted twice, that is, the two classes overlap at $50$. We correct this class to $[45, 50)$, so that $50$ belongs only to $[50, 55)$.

b) The table goes straight from $[45, 50)$ to $[55, 60)$. Where would a value of $52$ go? The entire interval $[50,55)$ is missing. We correct this by adding the class $[50, 55)$, which gives the classes $[40, 45)$, $[45, 50)$, $[50, 55)$, $[55, 60)$, $[60, 65)$.

So in table a) the error is an overlap at $50$, corrected to $[45, 50)$; in table b) the error is the missing class $[50, 55)$, corrected by adding this class.
:::

:::exercise Understanding
Suppose the monthly household water use (in $\text{m}^3$) of $50$ households is grouped as: $[0, 5)$ has $4$ households, $[5, 10)$ has $16$, $[10, 15)$ has $18$, $[15, 20)$ has $9$, $[20, 25)$ has $3$. What percentage of the households use less than $15\ \text{m}^3$ a month?

::hint
**Key idea.** The cumulative frequency of the class $[10, 15)$ gives the number of households using less than $15\ \text{m}^3$.

**How to start**
1. Add the frequencies of the first three classes.
2. Divide by $50$ and multiply by $100\%$.

::solution
The classes $[0, 5)$, $[5, 10)$, $[10, 15)$ consist of the households using less than $15\ \text{m}^3$ a month; the other two classes use $15\ \text{m}^3$ or more.

The number of households using less than $15\ \text{m}^3$ is
$$4+16+18=38\ (\text{households}).$$

The sample size is $50$ households, so the required percentage is
$$\frac{38}{50}\cdot100\%=76\%.$$

So $76\%$ of the households use less than $15\ \text{m}^3$ a month.
:::

:::exercise Understanding
Take grouped data: $[0, 10)$ has $5$, $[10, 20)$ has $x$, $[20, 30)$ has $15$, $[30, 40)$ has $5$. The estimated mean is $20$. Find $x$.

::hint
**Key idea.** $n=25+x$; the representative values are $5, 15, 25, 35$.

**How to start**
1. Write $\bar{x}$ in terms of $x$.
2. Solve the equation $\bar{x}=20$.

::solution
The representative values of the four classes are $5$, $15$, $25$, $35$. The sample size is $n=5+x+15+5=25+x$ (with $x$ a positive integer).

The estimated mean is
$$\bar{x}=\frac{5\cdot5+15x+25\cdot15+35\cdot5}{25+x}=\frac{575+15x}{25+x}.$$

By hypothesis $\bar{x}=20$, so
$$\frac{575+15x}{25+x}=20\iff575+15x=500+20x\iff5x=75\iff x=15.$$

The value $x=15$ is a positive integer, so it is valid.

So $x=15$.
:::

### Application

:::exercise Application
Take the journey-time table ($[0, 10)$: $6$; $[10, 20)$: $14$; $[20, 30)$: $12$; $[30, 40)$: $6$; $[40, 50)$: $2$). Decide whether each statement is true or false.

a) The class $[10, 20)$ has the greatest frequency.

b) The relative frequency of the class $[20, 30)$ is $12\%$.

c) Exactly $20$ students take less than $20$ minutes.

d) The cumulative frequency of the class $[30, 40)$ is $38$.

::hint
**Key idea.** Relative frequency is $\dfrac{m_i}{n}\cdot100\%$ with $n=40$; cumulative frequency is a running total.

**How to start**
1. a) Compare the frequencies.
2. b) Find $\dfrac{12}{40}$.
3. c), d) Add up the frequencies as a running total.

::solution
The sample size is $6+14+12+6+2=40$.

a) **True.** The frequencies are $6, 14, 12, 6, 2$; the greatest is $14$, which belongs to the class $[10, 20)$.

b) **False.** The relative frequency of the class $[20, 30)$ is $\dfrac{12}{40}\cdot100\%=30\%$. The number $12$ is the frequency, not the relative frequency.

c) **True.** The students who take less than $20$ minutes belong to the two classes $[0, 10)$ and $[10, 20)$, which contain $6+14=20$ students.

d) **True.** The cumulative frequency of the class $[30, 40)$ is $6+14+12+6=38$.

So statements a), c), d) are true; statement b) is false.

**Answer.** a) True; b) False; c) True; d) True.
:::

:::exercise Application
Prove that if the classes of a grouped data set all have the same width $h$, then their representative values form an arithmetic progression with common difference $h$.

::hint
**Key idea.** Class $i$ is $[a_i, a_i+h)$ and the next class starts at $a_{i+1}=a_i+h$; from the lesson on arithmetic progressions, a sequence with constant consecutive differences is an arithmetic progression.

**How to start**
1. Write the representative values $c_i$ and $c_{i+1}$.
2. Find $c_{i+1}-c_i$.

::solution
Suppose all classes have width $h$ and the $i$-th class is $[a_i, a_i+h)$. The representative value of this class is its midpoint:
$$c_i=\frac{a_i+(a_i+h)}{2}=a_i+\frac h2.$$

The classes are consecutive, so the next class starts at $a_i+h$, that is $a_{i+1}=a_i+h$. Therefore
$$c_{i+1}=a_{i+1}+\frac h2=a_i+h+\frac h2.$$

It follows that
$$c_{i+1}-c_i=\left(a_i+h+\frac h2\right)-\left(a_i+\frac h2\right)=h.$$

The difference $c_{i+1}-c_i=h$ is the same for every $i$.

So the sequence of representative values $(c_i)$ is an arithmetic progression with common difference $h$.

**Answer.** The representative values form an arithmetic progression with common difference $h$.
:::

:::exercise Application
Grouped data have $k$ classes of the same width $h$, all with the same frequency. Prove that the estimated mean is the midpoint of the interval $[a_1, a_{k+1}]$, where $a_1$ is the lower boundary of the first class and $a_{k+1}$ the upper boundary of the last class.

::hint
**Key idea.** The representative values form an arithmetic progression with common difference $h$; the sum of the first $k$ terms of an arithmetic progression is $S_k=\dfrac{k(c_1+c_k)}{2}$.

**How to start**
1. With equal frequencies $m$, $n=km$ and $\bar{x}=\dfrac{c_1+\dots+c_k}{k}$.
2. Use $c_1=a_1+\dfrac h2$ and $c_k=a_{k+1}-\dfrac h2$.

::solution
The classes are $[a_1, a_2)$, $[a_2, a_3)$, $\dots$, $[a_k, a_{k+1})$ with $a_{i+1}-a_i=h$. The representative value of the $i$th class is $c_i=\dfrac{a_i+a_{i+1}}{2}$.

Let $m$ be the common frequency of each class. Then the sample size is $n=km$ and
$$\bar{x}=\frac{m\left(c_1+c_2+\dots+c_k\right)}{km}=\frac{c_1+c_2+\dots+c_k}{k}.$$

The values $c_1, c_2,\dots,c_k$ are equally spaced with difference $h$, so they form an arithmetic progression. Hence
$$c_1+c_2+\dots+c_k=\frac{k\left(c_1+c_k\right)}{2},$$
and so $\bar{x}=\dfrac{c_1+c_k}{2}$.

We have $c_1=a_1+\dfrac h2$ and $c_k=a_{k+1}-\dfrac h2$ (since the last class is $[a_k, a_{k+1})$ with $a_k=a_{k+1}-h$). Therefore
$$\bar{x}=\frac{\left(a_1+\frac h2\right)+\left(a_{k+1}-\frac h2\right)}{2}=\frac{a_1+a_{k+1}}{2}.$$

So the estimated mean equals the midpoint of the interval $[a_1, a_{k+1}]$.

**Answer.** $\bar{x}=\dfrac{a_1+a_{k+1}}{2}$, the midpoint of $[a_1, a_{k+1}]$.
:::

### Challenge

:::exercise Challenge
A grouped frequency table has five classes $[0, 10)$, $[10, 20)$, $[20, 30)$, $[30, 40)$, $[40, 50)$ and some cells are smudged. We know that the class $[0, 10)$ has frequency $4$, the class $[20, 30)$ has frequency $18$ and relative frequency $36\%$, the class $[40, 50)$ has frequency $3$, and the cumulative frequency of the class $[10, 20)$ is $14$. Find the sample size and the frequencies of the classes $[10, 20)$ and $[30, 40)$.

::hint
**Key idea.** $f_i=\dfrac{m_i}{n}\cdot100\%$ lets us find $n$; the cumulative frequency, and the fact that the frequencies add up to $n$.

**How to start**
1. From $\dfrac{18}{n}=36\%$ find $n$.
2. Find the frequency of $[10, 20)$ from the cumulative frequency $14$.
3. Find the frequency of $[30, 40)$ from the total $n$.

::solution
Let $n$ be the sample size and $m_1, m_2, m_3, m_4, m_5$ the frequencies of the five classes in order. By the data, $m_1=4$, $m_3=18$, $m_5=3$.

The class $[20, 30)$ has frequency $18$ and relative frequency $36\%$, so
$$\frac{18}{n}=0.36\iff n=\frac{18}{0.36}=50.$$

The cumulative frequency of the class $[10, 20)$ is the sum of the frequencies of the first two classes, so
$$m_1+m_2=14\iff4+m_2=14\iff m_2=10.$$

The frequencies add up to the sample size, so $m_1+m_2+m_3+m_4+m_5=50$. Therefore
$$m_4=50-(4+10+18+3)=50-35=15.$$

So the sample size is $50$, the class $[10, 20)$ has frequency $10$ and the class $[30, 40)$ has frequency $15$.

**Answer.** $n=50$; the class $[10, 20)$ has $10$; the class $[30, 40)$ has $15$.
:::

:::exercise Challenge
The five class intervals $[0,10)$, $[10,20)$, $[20,30)$, $[30,40)$ and $[40,50)$ have frequencies 2, 5, 9, 6 and 4 respectively. Estimate the mean, median and mode to two decimal places.

::hint
Use the class midpoints for the mean and cumulative frequencies for the median. Which class has the highest frequency?

::solution
The frequencies total 26. Weighting the midpoints by these frequencies gives a mean of $700/26\approx26.92$. The cumulative count rises from 7 to 16 in $[20,30)$, so the median is about $20+(13-7)\cdot10/9\approx26.67$. This is also the modal class. The neighbouring frequencies are 5 and 6, giving a mode of about $20+4\cdot10/(4+3)\approx25.71$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Grouped data](lesson:grouped-data)
- [Mean, median, quartiles and mode of grouped data](lesson:grouped-central-tendency)

When you can work through the examples on your own, the [chapter review test](review:grouped-central) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
