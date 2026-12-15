---
title: Summary statistics
slug: summary-statistics-grade-10
grade: 10
chapter: statistics
description: "Estimate rounding errors, interpret averages and compare the spread of two data sets. Includes 9 worked examples and 11 practice questions with hints and solutions."
minutes: 130
---

:::goals
- Compute absolute and relative errors, round numbers, and write the rounded form of an approximate value with a known error bound.
- Find the mean, median, quartiles and mode of a data set, including one given as a frequency table.
- Compute the range, interquartile range, variance and standard deviation, and detect outliers.
- Compare two data sets and choose the summary statistic that suits a real situation.
- Work backwards: find a missing value, and recompute the statistics when the data change.
:::

Two classes have the same mean test score. In one class almost everyone scored close to the mean. In the other, the marks are spread out. Which numbers would help you explain the difference?

**Try this.** Write down five scores in order. Increase just the highest score and recalculate the mean and median. Which one stays exactly the same?

## Key facts

### 1. Approximate values and errors

:::definition Absolute error, error bound, relative error
Let $a$ be the true value and $\bar{a}$ an approximate value of $a$.
- **Absolute error**: $\Delta_{\bar a}=|a-\bar{a}|$.
- If $\Delta_{\bar a}\le d$, then $d$ is called an **error bound** of $\bar a$ and we write $a=\bar{a}\pm d$, meaning $\bar a-d\le a\le\bar a+d$.
- **Relative error**: $\delta_{\bar a}=\dfrac{\Delta_{\bar a}}{|\bar a|}\le\dfrac{d}{|\bar a|}$, usually written as a percentage.
:::

Usually we do not know $a$, so we cannot compute $\Delta_{\bar a}$; we only know an error bound $d$. When we know that $a$ lies in the interval $[m, M]$, we take $\bar a=\dfrac{m+M}{2}$ and $d=\dfrac{M-m}{2}$. To compare the accuracy of two different measurements (different quantities, different sizes), compare their relative errors, not their values of $d$.

:::theorem Rounding
To round to a given place, look at the digit just to the right of that place: if it is less than $5$, keep the digit in the rounding place; if it is $5$ or more, add $1$ to it. The absolute error caused by rounding is at most **half a unit** of the rounding place.
:::

Two common questions go in opposite directions:

| Given | What to do |
|---|---|
| A known number and an error bound $d$ | Round the number to the place of the first non-zero digit (from the left) of $d$ |
| An approximate value $\bar a$ with error bound $d$ | Write the rounded form of $\bar a$: round to the lowest place whose unit is greater than $d$ |

### 2. Measures of central tendency

:::definition Mean
The data set $x_1, x_2, \dots, x_n$ has mean
$$\bar{x}=\frac{x_1+x_2+\cdots+x_n}{n}.$$
For a frequency table (value $x_i$ with frequency $n_i$, $n=n_1+\cdots+n_k$): $\bar{x}=\dfrac{n_1x_1+n_2x_2+\cdots+n_kx_k}{n}$.
:::

A consequence you will use again and again: **sum of the values $=n\cdot\bar x$**. It lets you find the overall mean of two groups, or a missing value.

:::definition Median, quartiles, mode
Sort the data in non-decreasing order.
- **Median** $M$: the middle value if $n$ is odd; the mean of the two middle values if $n$ is even.
- **Quartiles**: $Q_2=M$; $Q_1$ is the median of the lower half of the data (below $Q_2$); $Q_3$ is the median of the upper half (above $Q_2$). When $n$ is odd, the median is **not** included in either half.
- **Mode**: the value with the greatest frequency (a data set may have more than one mode).
:::

For a frequency table, add up the frequencies as you go (cumulative frequency) to see what the $k$-th value of the sorted list is.

| Statistic | Use it when |
|---|---|
| $\bar x$ | There are no unusual values and every value matters |
| $M$ | There are unusual values, or the data lean heavily to one side |
| Mode | You need the most common value, or the data are not numbers |

### 3. Measures of spread

:::definition Range, interquartile range, outliers
- **Range**: $R=x_{\max}-x_{\min}$.
- **Interquartile range**: $\Delta_Q=Q_3-Q_1$, the width of the middle half of the data.
- A value $x$ is an **outlier** if $x<Q_1-1.5\,\Delta_Q$ or $x>Q_3+1.5\,\Delta_Q$.
:::

$R$ uses only the two extreme values, so it reacts strongly to unusual values; $\Delta_Q$ ignores a quarter of the data at each end, so it is steadier.

:::definition Variance and standard deviation
For the data set $x_1, \dots, x_n$ with mean $\bar x$, the **variance** is
$$s^2=\frac{(x_1-\bar{x})^2+\cdots+(x_n-\bar{x})^2}{n}=\frac{x_1^2+\cdots+x_n^2}{n}-\bar{x}^2$$
and the **standard deviation** is $s=\sqrt{s^2}$. For a frequency table: $s^2=\dfrac{n_1x_1^2+\cdots+n_kx_k^2}{n}-\bar x^2$.
:::

Why square? Because the deviations $x_i-\bar x$ always add up to $0$, so their plain average is always $0$. Why do we also need $s$? Because $s^2$ is measured in squared units, while $s$ has the same unit as the data and is easier to interpret. The smaller $s$ (or $\Delta_Q$), the more even the data. In this course the variance is **divided by $n$**.

Note: adding the same number $c$ to every value increases $\bar x$ by $c$ but leaves $R$, $\Delta_Q$, $s^2$ and $s$ unchanged (every deviation stays the same).

## Worked examples by topic

### Type 1. Absolute error, error bound, relative error

**How to start**
1. If the true value $a$ is known: compute $\Delta_{\bar a}=|a-\bar a|$, then $\delta_{\bar a}=\dfrac{\Delta_{\bar a}}{|\bar a|}$.
2. If only an error bound $d$ is known: use $\delta_{\bar a}\le\dfrac{d}{|\bar a|}$.
3. To compare two measurements: the one with the smaller relative error is more accurate.

:::example Estimating errors in fractions and measurements
a) Find the absolute error and the relative error of the approximation $0.78$ to $\dfrac79$.

b) A water bottle is measured to hold $2.35 \pm 0.01$ litres; a storage tank is measured to hold $1\,250 \pm 5$ litres. Which measurement has the smaller relative error bound?

**Solution**

a) We have $\dfrac79=0.777\ldots$ The absolute error is
$$\Delta=\left|\frac79-0.78\right|=\left|\frac{700-702}{900}\right|=\frac{1}{450}\approx0.00222.$$

The relative error is
$$\delta=\frac{\Delta}{0.78}=\frac{1}{450\cdot0.78}\approx0.0028=0.28\%.$$

b) The relative errors for the two measurements satisfy
$$\delta_1\le\frac{0.01}{2.35}\approx0.43\%,\qquad \delta_2\le\frac{5}{1\,250}=0.4\%.$$

The tank has the smaller relative error bound. Its absolute error could be as large as $5$ litres, but that is a smaller fraction of the measured volume than $0.01$ litres is for the bottle.

So in a) $\Delta=\dfrac{1}{450}\approx0.00222$ and $\delta\approx0.28\%$; in b) the bounds are about $0.43\%$ for the bottle and $0.4\%$ for the tank. The bounds alone do not tell us which measurement has the smaller actual relative error.
:::

:::warning Comparing accuracy by $d$ alone
Many students see that $0.01<5$ and decide at once that the bottle is measured more accurately. When two quantities are of very different sizes, you must set $d$ against the size of the quantity, that is, compare relative errors.
:::

### Type 2. Rounding and approximations to a given error bound

**How to start**
1. To round to a place: look at the digit just to the right of that place.
2. To approximate a known number with error bound $d$: round to the place of the first non-zero digit of $d$.
3. To write the rounded form of $\bar a\pm d$: find the lowest place whose unit is greater than $d$, then round $\bar a$ to that place.

:::example Choosing how far to round
a) Round $63\,518\,274$ to the nearest thousand and to the nearest million.

b) Given $\sqrt7=2.6457513\ldots$, approximate $\sqrt7$ with error bound $d=0.01$ and find the absolute error.

c) The population of a province is estimated at $2\,847\,365 \pm 2\,000$ people. Write the rounded form of the approximate value $2\,847\,365$.

**Solution**

a) The hundreds digit is $2<5$, so rounding to the nearest thousand gives $63\,518\,000$. The hundred-thousands digit is $5\ge5$, so rounding to the nearest million gives $64\,000\,000$.

b) The first non-zero digit of $d=0.01$ is in the hundredths place, so we round $\sqrt7$ to two decimal places. The thousandths digit is $5$, so $\sqrt7\approx2.65$. The absolute error is
$$|2.65-\sqrt7|=0.00424\ldots\le0.01.$$

c) One unit of the thousands place is $1\,000<2\,000$, and one unit of the ten-thousands place is $10\,000>2\,000$. So we round to the nearest ten thousand. The thousands digit is $7\ge5$, which gives $2\,850\,000$.

So a) $63\,518\,000$ and $64\,000\,000$; b) $\sqrt7\approx2.65$ with absolute error about $0.0042$; c) the rounded form is $2\,850\,000$ people.
:::

:::warning Mixing up the two rules
In b) we round to **the same** place as $d$; in c) we round to a place **higher** than that of $d$. The reason: in c) the error of $2\,000$ is already there, so the digits from the thousands place down can no longer be trusted.
:::

### Type 3. Mean, median, quartiles and mode of a data set

**How to start**
1. Sort the data in non-decreasing order and count $n$.
2. Compute $\bar x$ as the sum divided by $n$.
3. Find $M$; split into two halves (leaving $M$ out if $n$ is odd), then find $Q_1$ and $Q_3$.
4. Count frequencies to find the mode.

:::example Summarising time spent exercising
The number of minutes Minh exercised each day over $12$ days was
$$30,\ 45,\ 20,\ 35,\ 40,\ 30,\ 50,\ 29,\ 30,\ 40,\ 35,\ 60.$$
Work out the mean, median, quartiles and mode of the data.

**Solution**

In non-decreasing order:
$$20,\ 29,\ 30,\ 30,\ 30,\ 35,\ 35,\ 40,\ 40,\ 45,\ 50,\ 60.$$

The values add up to $444$, so $\bar x=\dfrac{444}{12}=37$ (minutes).

Since $n=12$ is even, the median is the mean of the $6$th and $7$th values:
$$M=Q_2=\frac{35+35}{2}=35.$$

The lower half is $20, 29, 30, 30, 30, 35$, so $Q_1=\dfrac{30+30}{2}=30$. The upper half is $35, 40, 40, 45, 50, 60$, so $Q_3=\dfrac{40+45}{2}=42.5$.

The value $30$ occurs three times, more than any other, so the mode is $30$.

So $\bar x=37$ minutes, $M=35$ minutes, $Q_1=30$ minutes, $Q_3=42.5$ minutes and the mode is $30$ minutes.
:::

:::warning Not sorting, or putting the median into both halves
The median and quartiles only make sense on a sorted list. When $n$ is odd, the middle value is $M$ and belongs to neither half.
:::

### Type 4. Statistics of a data set given as a frequency table

**How to start**
1. Compute $n=n_1+\cdots+n_k$ and $\bar x=\dfrac{\sum n_ix_i}{n}$.
2. Write down the cumulative frequencies to see what the $k$-th value is.
3. Locate the positions of $M$, $Q_1$, $Q_3$ and read off the values; the mode is the value with the greatest frequency.

:::example Comparing visits to the library
The number of visits to the library in one month made by $40$ students is shown in the table.

| Visits | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Students | 4 | 7 | 12 | 9 | 5 | 3 |

Find the mean, the median, the quartiles and the mode.

**Solution**

We have $n=4+7+12+9+5+3=40$ and
$$\bar x=\frac{0\cdot4+1\cdot7+2\cdot12+3\cdot9+4\cdot5+5\cdot3}{40}=\frac{93}{40}=2.325.$$

The cumulative frequencies are $4, 11, 23, 32, 37, 40$. So the $5$th to $11$th values equal $1$, the $12$th to $23$rd equal $2$, and the $24$th to $32$nd equal $3$.

Since $n=40$ is even, $M=\dfrac{x_{20}+x_{21}}{2}=\dfrac{2+2}{2}=2$.

The lower half is the first $20$ values, so $Q_1=\dfrac{x_{10}+x_{11}}{2}=\dfrac{1+1}{2}=1$. The upper half is the last $20$ values, so $Q_3=\dfrac{x_{30}+x_{31}}{2}=\dfrac{3+3}{2}=3$.

The greatest frequency is $12$, for the value $2$, so the mode is $2$.

So $\bar x=2.325$ visits, $M=2$, $Q_1=1$, $Q_3=3$ and the mode is $2$.
:::

### Type 5. Range, interquartile range and outliers

**How to start**
1. Sort the data; $R=x_{\max}-x_{\min}$.
2. Find $Q_1$ and $Q_3$, then $\Delta_Q=Q_3-Q_1$.
3. Compute the two limits $Q_1-1.5\,\Delta_Q$ and $Q_3+1.5\,\Delta_Q$; any value outside them is an outlier.

:::example What is a typical price for bubble tea?
Here are the prices of a cup of bubble tea at $11$ shops, in thousands of Vietnamese đồng.
$$25,\ 28,\ 30,\ 30,\ 32,\ 35,\ 35,\ 38,\ 40,\ 42,\ 75.$$
a) Find the range and the interquartile range.

b) Does the data set have an outlier? Should we use the mean or the median to describe the "typical" price?

**Solution**

a) The data are already sorted, so $R=75-25=50$ (thousand đồng).

Since $n=11$ is odd, $M$ is the $6$th value, $M=35$. Leaving it out, the lower half is $25, 28, 30, 30, 32$, so $Q_1=30$; the upper half is $35, 38, 40, 42, 75$, so $Q_3=40$. Hence $\Delta_Q=40-30=10$ (thousand đồng).

b) We have $1.5\,\Delta_Q=15$, so the two limits are
$$Q_1-15=15,\qquad Q_3+15=55.$$

No value is below $15$; only $75>55$. So $75$ is the only outlier.

The mean is $\bar x=\dfrac{410}{11}\approx37.27$, higher than the price at $7$ of the $11$ shops because the value $75$ pulls it up; the median $35$ does not depend on how large the value $75$ is.

So $R=50$ thousand đồng, $\Delta_Q=10$ thousand đồng, the data set has one outlier, $75$, and the median of $35$ thousand đồng is the better description of the typical price.
:::

:::warning The outlier limits
The limits are $Q_1-1.5\,\Delta_Q$ and $Q_3+1.5\,\Delta_Q$, not $\bar x\pm1.5\,\Delta_Q$ and not $Q_1-\Delta_Q$. Remember to check both ends.
:::

### Type 6. Variance and standard deviation

**How to start**
1. Compute $\bar x$.
2. Use the definition $s^2=\dfrac1n\sum(x_i-\bar x)^2$ when $\bar x$ is neat and the deviations are easy; use $s^2=\dfrac{\sum x_i^2}{n}-\bar x^2$ for large whole numbers or a frequency table (multiply each $x_i^2$ by its frequency).
3. Take the square root to get $s$, and give the unit.

:::example How much do the masses of the watermelons vary?
The masses (kg) of $6$ watermelons are $2.4,\ 3.1,\ 2.8,\ 3.5,\ 2.6,\ 3.0$. Calculate the variance and standard deviation, giving your answers to two decimal places.

**Solution**

The mean is
$$\bar x=\frac{2.4+3.1+2.8+3.5+2.6+3.0}{6}=\frac{17.4}{6}=2.9.$$

The deviations $x_i-\bar x$ are $-0.5,\ 0.2,\ -0.1,\ 0.6,\ -0.3,\ 0.1$; their squares are $0.25,\ 0.04,\ 0.01,\ 0.36,\ 0.09,\ 0.01$, with sum $0.76$. Hence
$$s^2=\frac{0.76}{6}\approx0.13,\qquad s=\sqrt{\frac{0.76}{6}}\approx0.36.$$

So the variance is about $0.13$ and the standard deviation is about $0.36$ kg.
:::

:::example Interpreting customer ratings
A restaurant received the following ratings (number of stars, out of $5$) from $20$ customers.

| Stars | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Customers | 2 | 4 | 8 | 4 | 2 |

Find the variance and the standard deviation of the data.

**Solution**

We have $n=20$ and
$$\bar x=\frac{1\cdot2+2\cdot4+3\cdot8+4\cdot4+5\cdot2}{20}=\frac{60}{20}=3.$$

The mean of the squares is
$$\frac{1\cdot2+4\cdot4+9\cdot8+16\cdot4+25\cdot2}{20}=\frac{204}{20}=10.2.$$

Hence $s^2=10.2-3^2=1.2$ and $s=\sqrt{1.2}\approx1.10$.

So the variance is $1.2$ and the standard deviation is about $1.10$ stars.
:::

:::warning Three common slips
Dividing by $n-1$ instead of $n$; writing $\dfrac{\sum x_i^2}{n}-\bar x$ (forgetting to square $\bar x$); stopping at $s^2$ when the question asks for the standard deviation.
:::

### Type 7. Comparing two data sets, real-life problems

**How to start**
1. Compute the same statistics for both sets: $\bar x$ (or $M$) to compare the centres; $s$ (or $\Delta_Q$, $R$) to compare the spreads.
2. If the centres are about the same, the set with the smaller $s$ is more even, more consistent.
3. Answer the real question in a sentence that gives the reason.

:::example Which archer is more consistent?
Two archers each shoot $8$ arrows. Their scores are:

| | Scores |
|---|---|
| An | $8, 9, 10, 7, 9, 8, 10, 9$ |
| Binh | $10, 6, 10, 9, 7, 10, 8, 10$ |

The coach wants the more consistent archer. Whom should the coach choose?

**Solution**

Each archer's scores add up to $70$, so $\bar x_A=\bar x_B=\dfrac{70}{8}=8.75$.

The sum of the squares is $620$ for An and $630$ for Binh. Hence
$$s_A^2=\frac{620}{8}-8.75^2=77.5-76.5625=0.9375,\qquad s_A\approx0.97;$$
$$s_B^2=\frac{630}{8}-8.75^2=78.75-76.5625=2.1875,\qquad s_B\approx1.48.$$

The two archers have the same mean, but $s_A<s_B$: An's scores stay closer to $8.75$.

So the coach should choose An, the more consistent archer.
:::

### Type 8. Finding unknown values, the mean of several groups

**How to start**
1. Use: sum of the values $=n\cdot\bar x$.
2. If the variance is also known: sum of the squares $=n\left(s^2+\bar x^2\right)$.
3. Overall mean of two groups: divide the total of both groups by the total number of members, **not** the average of the two means.

:::example Finding a missing observation and the overall mean
a) The data set $4, 7, x, 10, 12$ has mean $8$. Find $x$, then find the median and the standard deviation of the data.

b) Class 10A has $40$ students with a mean maths score of $6.8$; class 10B has $35$ students with a mean of $7.6$. Find the mean maths score of the two classes together (to two decimal places).

**Solution**

a) The mean is $8$, so the five values add up to $5\cdot8=40$. Hence $4+7+x+10+12=40$, that is, $x=7$.

The sorted data are $4, 7, 7, 10, 12$; $n=5$ is odd, so $M=7$.

The deviations from $8$ are $-4, -1, -1, 2, 4$, and their squares add up to $16+1+1+4+16=38$. Hence $s^2=\dfrac{38}{5}=7.6$ and $s=\sqrt{7.6}\approx2.76$.

b) The total score of class 10A is $40\cdot6.8=272$, and of class 10B is $35\cdot7.6=266$. The two classes have $75$ students, so
$$\bar x=\frac{272+266}{75}=\frac{538}{75}\approx7.17.$$

So a) $x=7$, $M=7$, $s\approx2.76$; b) the mean score of the two classes is about $7.17$.
:::

## Practice

### Getting started

:::exercise
After measuring a tree several times, a surveyor establishes that its true height lies between $3.42$ m and $3.50$ m, inclusive. Use the midpoint to write the height $h$ in the form $h=\bar h\pm d$. Find an upper bound for the relative error.

::hint
Take $\bar h$ as the interval midpoint and $d$ as half its width, then bound relative error with $\delta\le\dfrac{d}{|\bar h|}$.

**Work it through**
1. Find the midpoint and half the length of the interval.
2. Divide $d$ by $\bar h$ and write it as a percentage.

::solution
The height satisfies $3.42\le h\le3.50$. Take
$$\bar h=\frac{3.42+3.50}{2}=3.46,\qquad d=\frac{3.50-3.42}{2}=0.04.$$

Then $h=3.46\pm0.04$ (m), and the relative error satisfies
$$\delta\le\frac{0.04}{3.46}\approx1.16\%.$$

So $h=3.46\pm0.04$ m, and the relative error cannot exceed $1.16\%$.

**Answer.** $h=3.46\pm0.04$ m; $\delta\le1.16\%$.
:::

:::exercise
a) Round $0.0748$ to two decimal places and find the absolute error.

b) An approximate value is $\bar a=41\,562$ with error bound $d=50$. Write the rounded form of $\bar a$.

c) Given $\sqrt{11}=3.3166247\ldots$, approximate $\sqrt{11}$ with error bound $0.001$.

::hint
Identify the last digit you want to keep, then look one place further to the right. Check the error bound too.

**Work it through**
1. a) Look at the thousandths digit.
2. b) Find the lowest place whose unit is greater than $50$.
3. c) Round to three decimal places.

::solution
a) The thousandths digit of $0.0748$ is $4<5$, so the rounded value is $0.07$. The absolute error is $0.0748-0.07=0.0048$.

b) One unit of the tens place is $10<50$, and one unit of the hundreds place is $100>50$, so we round $\bar a$ to the nearest hundred. The tens digit is $6\ge5$, which gives $41\,600$.

c) The first non-zero digit of $0.001$ is in the thousandths place, so we round $\sqrt{11}$ to three decimal places. The ten-thousandths digit is $6\ge5$, so $\sqrt{11}\approx3.317$; then $|3.317-\sqrt{11}|\approx0.00038\le0.001$.

So a) $0.07$ with error $0.0048$; b) $41\,600$; c) $3.317$.

**Answer.** a) $0.07$, error $0.0048$; b) $41\,600$; c) $3.317$.
:::

:::exercise
The number of text messages Ha sent each day over $9$ days was $12, 7, 15, 9, 7, 17, 11, 7, 14$. Find the mean, the median, the quartiles and the mode.

::hint
Put the values in order. With an odd number of observations, leave out the median before finding the quartiles.

**Work it through**
1. Sort the nine numbers and add them up.
2. $M$ is the $5$th value; each half has $4$ values.

::solution
In non-decreasing order: $7, 7, 7, 9, 11, 12, 14, 15, 17$. The sum is $99$, so $\bar x=\dfrac{99}{9}=11$.

Since $n=9$ is odd, $M$ is the $5$th value, so $M=11$.

The lower half is $7, 7, 7, 9$, so $Q_1=\dfrac{7+7}{2}=7$. The upper half is $12, 14, 15, 17$, so $Q_3=\dfrac{14+15}{2}=14.5$.

The value $7$ occurs three times, more than any other, so the mode is $7$.

So $\bar x=11$, $M=11$, $Q_1=7$, $Q_3=14.5$ and the mode is $7$.

**Answer.** $\bar x=11$; $M=11$; $Q_1=7$; $Q_3=14.5$; mode $7$.
:::

:::exercise
For the data set $3, 5, 6, 8, 8$, find the range, the interquartile range, the variance and the standard deviation.

::hint
Find the range $R=x_{\max}-x_{\min}$, interquartile range $\Delta_Q=Q_3-Q_1$, and variance $s^2=\dfrac1n\sum(x_i-\bar x)^2$.

**Work it through**
1. $M=6$; the lower half is $3, 5$ and the upper half is $8, 8$.
2. $\bar x=6$; square the deviations.

::solution
The data are already sorted, so $R=8-3=5$.

Since $n=5$ is odd, $M=6$. The lower half is $3, 5$, so $Q_1=4$; the upper half is $8, 8$, so $Q_3=8$. Hence $\Delta_Q=8-4=4$.

We have $\bar x=\dfrac{3+5+6+8+8}{5}=\dfrac{30}{5}=6$. The deviations are $-3, -1, 0, 2, 2$, and their squares add up to $9+1+0+4+4=18$. Hence
$$s^2=\frac{18}{5}=3.6,\qquad s=\sqrt{3.6}\approx1.90.$$

So $R=5$, $\Delta_Q=4$, $s^2=3.6$ and $s\approx1.90$.

**Answer.** $R=5$; $\Delta_Q=4$; $s^2=3.6$; $s\approx1.90$.
:::

### Putting the ideas to work

:::exercise
A shop recorded the sizes of the $50$ pairs of shoes it sold in a month:

| Shoe size | 36 | 37 | 38 | 39 | 40 | 41 |
|---|---|---|---|---|---|---|
| Pairs | 4 | 9 | 15 | 12 | 7 | 3 |

a) Find the mean, the median, $Q_1$, $Q_3$ and the mode.

b) Which size should the shop order most of for next month? Give a reason for your answer.

::hint
Use $\bar x=\dfrac{\sum n_ix_i}{n}$ for the mean, cumulative frequencies for the median, and the highest frequency for the mode.

**Work it through**
1. Cumulative frequencies: $4, 13, 28, 40, 47, 50$.
2. $M$ uses the $25$th and $26$th values; $Q_1$ is the $13$th value; $Q_3$ is the $38$th value.

::solution
a) We have $n=50$ and
$$\bar x=\frac{36\cdot4+37\cdot9+38\cdot15+39\cdot12+40\cdot7+41\cdot3}{50}=\frac{1\,918}{50}=38.36.$$

The cumulative frequencies are $4, 13, 28, 40, 47, 50$: the $5$th to $13$th values equal $37$, the $14$th to $28$th equal $38$, and the $29$th to $40$th equal $39$.

Since $n=50$ is even, $M=\dfrac{x_{25}+x_{26}}{2}=\dfrac{38+38}{2}=38$.

The lower half is the first $25$ values; its median is the $13$th value, so $Q_1=37$. The upper half is the $26$th to $50$th values; its median is the $38$th value, so $Q_3=39$.

The greatest frequency is $15$, for size $38$, so the mode is $38$.

b) The shop needs the best-selling size, that is, the mode. So it should stock most of size $38$.

So $\bar x=38.36$, $M=38$, $Q_1=37$, $Q_3=39$, the mode is $38$, and the shop should stock most of size $38$.

**Answer.** a) $\bar x=38.36$; $M=38$; $Q_1=37$; $Q_3=39$; mode $38$. b) Size $38$.
:::

:::exercise
The number of hours of sleep per night of $30$ students is given in the table.

| Hours | 6 | 7 | 8 | 9 |
|---|---|---|---|---|
| Students | 6 | 9 | 12 | 3 |

Find the variance and the standard deviation (to two decimal places).

::hint
Multiply each squared value by its frequency so you can calculate variance directly with $s^2=\dfrac{\sum n_ix_i^2}{n}-\bar x^2$.

**Work it through**
1. Compute $\bar x$.
2. Compute the mean of the squares (multiplied by the frequencies), then subtract $\bar x^2$.

::solution
We have $n=6+9+12+3=30$ and
$$\bar x=\frac{6\cdot6+7\cdot9+8\cdot12+9\cdot3}{30}=\frac{222}{30}=7.4.$$

The mean of the squares is
$$\frac{36\cdot6+49\cdot9+64\cdot12+81\cdot3}{30}=\frac{1\,668}{30}=55.6.$$

Hence $s^2=55.6-7.4^2=55.6-54.76=0.84$ and $s=\sqrt{0.84}\approx0.92$.

So the variance is $0.84$ and the standard deviation is about $0.92$ hours.

**Answer.** $s^2=0.84$; $s\approx0.92$ hours.
:::

:::exercise
The number of steps (thousands) Lan walked each day over $12$ days was
$$2,\ 7,\ 8,\ 8,\ 9,\ 9,\ 10,\ 10,\ 11,\ 12,\ 12,\ 21.$$
a) Find the outliers of the data set.

b) Find the mean with and without the outliers (to two decimal places).

::hint
Calculate the lower and upper fences to flag any value with $x<Q_1-1.5\,\Delta_Q$ or $x>Q_3+1.5\,\Delta_Q$.

**Work it through**
1. Each half has $6$ values; find $Q_1$, $Q_3$, $\Delta_Q$.
2. Compute both limits and check both ends.
3. Recompute the sum after removing the outliers.

::solution
a) The data are already sorted and $n=12$. The lower half is $2, 7, 8, 8, 9, 9$, so $Q_1=\dfrac{8+8}{2}=8$. The upper half is $10, 10, 11, 12, 12, 21$, so $Q_3=\dfrac{11+12}{2}=11.5$.

Hence $\Delta_Q=3.5$ and $1.5\,\Delta_Q=5.25$. The two limits are
$$Q_1-5.25=2.75,\qquad Q_3+5.25=16.75.$$

We have $2<2.75$ and $21>16.75$, and every other value lies between the limits. So there are two outliers, $2$ and $21$.

b) The $12$ values add up to $119$, so $\bar x=\dfrac{119}{12}\approx9.92$. Without $2$ and $21$, the sum is $119-23=96$ over $10$ values, so $\bar x=\dfrac{96}{10}=9.6$.

So the data set has two outliers, $2$ and $21$; the mean is about $9.92$ thousand steps with them and $9.6$ thousand steps without them.

**Answer.** a) $2$ and $21$. b) $\approx9.92$ and $9.6$ (thousand steps).
:::

:::exercise
Two machines fill bags of sugar, each meant to weigh $500$ g. Six bags from each machine were weighed (g):

| Machine | Masses of the bags |
|---|---|
| Machine I | $498, 502, 500, 499, 501, 500$ |
| Machine II | $495, 505, 500, 497, 503, 500$ |

Compare the means and the standard deviations of the two data sets. Which machine works more consistently?

::hint
Compare the means first. If they match, which machine has the smaller standard deviation?

**Work it through**
1. Write the deviations from $500$.
2. Compute $\bar x$ and $s^2$ from the definition.

::solution
The deviations from $500$ are $-2, 2, 0, -1, 1, 0$ for Machine I and $-5, 5, 0, -3, 3, 0$ for Machine II. Each list of deviations adds up to $0$, so $\bar x_{\text{I}}=\bar x_{\text{II}}=500$ (g).

Since $\bar x=500$, these deviations are exactly $x_i-\bar x$. Hence
$$s_{\text{I}}^2=\frac{4+4+0+1+1+0}{6}=\frac53,\qquad s_{\text{I}}\approx1.29;$$
$$s_{\text{II}}^2=\frac{25+25+0+9+9+0}{6}=\frac{34}{3},\qquad s_{\text{II}}\approx3.37.$$

Both machines have the same mean mass of $500$ g, but $s_{\text{I}}<s_{\text{II}}$.

So Machine I works more consistently.

**Answer.** $\bar x_{\text{I}}=\bar x_{\text{II}}=500$ g; $s_{\text{I}}\approx1.29$ g, $s_{\text{II}}\approx3.37$ g; Machine I is more consistent.
:::

:::exercise
The data set $3, 5, 8, x, 13, 15$ is sorted in non-decreasing order and has median $9$.

a) Find $x$.

b) Find the mean, the interquartile range and the standard deviation of the data.

::hint
The six values are already in order. Which two must you average to get the median?

**Work it through**
1. Solve $\dfrac{8+x}{2}=9$ and check the order.
2. Compute $\bar x$, $Q_1$, $Q_3$, $s^2$.

::solution
a) Since $n=6$ is even, $M=\dfrac{8+x}{2}$. From $\dfrac{8+x}{2}=9$ we get $x=10$. We check that $8\le10\le13$, so the order is kept (valid).

b) The data set is $3, 5, 8, 10, 13, 15$, with sum $54$, so $\bar x=\dfrac{54}{6}=9$.

The lower half $3, 5, 8$ gives $Q_1=5$; the upper half $10, 13, 15$ gives $Q_3=13$. Hence $\Delta_Q=13-5=8$.

The deviations from $9$ are $-6, -4, -1, 1, 4, 6$, and their squares add up to $36+16+1+1+16+36=106$. Hence
$$s^2=\frac{106}{6}=\frac{53}{3}\approx17.67,\qquad s\approx4.20.$$

So $x=10$, $\bar x=9$, $\Delta_Q=8$ and $s\approx4.20$.

**Answer.** a) $x=10$. b) $\bar x=9$; $\Delta_Q=8$; $s\approx4.20$.
:::

### Challenge questions

:::exercise
A data set of $20$ values has mean $6$ and variance $4$. It is then found that one value was recorded wrongly: it was written as $10$ but should be $14$. Find the correct mean, variance and standard deviation.

::hint
Recover the total sum using $n\bar x$ and the sum of squares using $n\left(s^2+\bar x^2\right)$ before combining sets.

**Work it through**
1. Find the sum and the sum of the squares of the recorded data.
2. Take away the contribution of $10$ and add that of $14$.
3. Recompute $\bar x$ and $s^2$.

::solution
Let $S$ be the sum of the values and $T$ the sum of their squares, for the data as recorded. We have
$$S=20\cdot6=120.$$

From $s^2=\dfrac{T}{20}-\bar x^2$ we get $T=20\left(s^2+\bar x^2\right)=20(4+36)=800$.

Replacing $10$ by $14$, the new sum and the new sum of squares are
$$S'=120-10+14=124,\qquad T'=800-10^2+14^2=896.$$

Hence
$$\bar x'=\frac{124}{20}=6.2,\qquad s'^2=\frac{896}{20}-6.2^2=44.8-38.44=6.36,\qquad s'=\sqrt{6.36}\approx2.52.$$

So the correct mean is $6.2$, the correct variance is $6.36$ and the correct standard deviation is about $2.52$.

**Answer.** $\bar x=6.2$; $s^2=6.36$; $s\approx2.52$.
:::

:::exercise
The data set $4, 6, 8, x, y$ (with $x<y$) has mean $7$ and population variance $4$. Find $x$ and $y$.

::hint
Use the mean to find $x+y$. How can the mean and population variance together give you the sum of the squares?

**Work it through**
1. Find $x+y$ and $x^2+y^2$.
2. Deduce $xy$, then solve a quadratic equation.

::solution
We have $n=5$ and $\bar x=7$, so the values add up to $5\cdot7=35$. Hence
$$x+y=35-(4+6+8)=17.$$

The sum of the squares is $5\left(s^2+\bar x^2\right)=5(4+49)=265$. Hence
$$x^2+y^2=265-(16+36+64)=149.$$

Then $2xy=(x+y)^2-\left(x^2+y^2\right)=289-149=140$, so $xy=70$.

So $x$ and $y$ are the roots of $t^2-17t+70=0$, that is, $t=7$ or $t=10$. Since $x<y$, we get $x=7$ and $y=10$.

Check: the data set $4, 6, 8, 7, 10$ has sum $35$ and mean $7$; the deviations $-3, -1, 1, 0, 3$ have squares adding up to $20$, so $s^2=\dfrac{20}{5}=4$ (correct).

So $x=7$ and $y=10$.

**Answer.** $x=7$, $y=10$.
:::

## Check your understanding

Give an error bound when you report an approximation. If an outlier pulls the mean away from most of the data, try reporting the median and interquartile range.

When you report an average, give a measure of spread alongside it. If one score looks unusual, check how much it affects each measure before drawing a conclusion.

**Related lessons**

- [Approximate values and errors](lesson:approximations-errors)
- [Measures of central tendency](lesson:central-tendency)
- [Measures of spread](lesson:dispersion)
