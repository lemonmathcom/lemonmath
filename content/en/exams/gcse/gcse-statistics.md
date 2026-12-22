---
title: "Statistics: averages, charts and histograms"
description: "GCSE Maths Higher: averages from tables, estimating the mean, cumulative frequency, box plots, histograms, scatter graphs, sampling and bias."
minutes: 40
---

:::goals
- Find the mean, median and mode from a frequency table, and estimate the mean of grouped data.
- Draw and read cumulative frequency graphs to estimate the median and the interquartile range, and compare data sets with box plots.
- Draw and read histograms with unequal class widths using frequency density.
- Describe correlation on a scatter graph and use a line of best fit sensibly.
- Explain how a sample can be biased and use a random sample to estimate for a population.
:::

A newspaper says that "the average commute in our town is 22 minutes". Does that mean most people travel for about 22 minutes? Not necessarily. Half of the town might travel for 10 minutes and the other half for 35. To understand data you need two numbers at least: one for a typical value and one for the spread, and you need to know how the data was collected.

That is what GCSE statistics questions test on the Higher paper. They give you a table or a chart, ask you to calculate, and then ask you to **compare** or **comment** in the context of the question. The calculations are short. The marks that students lose are usually in the comments, so in this lesson every example ends with a sentence you could write in the exam.

## Averages from frequency tables

In a frequency table, each value $x$ appears $f$ times, so
$$\text{mean}=\frac{\sum fx}{\sum f}.$$
The median is the value in position $\dfrac{n+1}{2}$; a running total of the frequencies finds it quickly. The mode is the value with the highest frequency.

:::example Goals per match
The table shows the number of goals a team scored in $25$ matches.

| Goals | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Frequency | $5$ | $8$ | $6$ | $4$ | $2$ |

Find the mean, the median and the mode.

**Solution.** We multiply each value by its frequency and add:
$$\sum fx=0\times5+1\times8+2\times6+3\times4+4\times2=0+8+12+12+8=40.$$

So the mean is $\dfrac{40}{25}=1.6$ goals.

There are $25$ values, so the median is the $13$th. The running totals are $5$, $13$, $19$, $23$, $25$. The $13$th value is the last of the $1$s, so the median is $1$ goal.

The highest frequency is $8$, so the mode is $1$ goal.

So the mean is $1.6$ goals, and the median and mode are both $1$ goal.
:::

When the data is **grouped**, we do not know the exact values. We use the **midpoint** of each class as a typical value, so the mean we get is only an **estimate**.

:::example Estimating a mean
The times, $t$ minutes, that $40$ students took to travel to school are shown.

| Time $t$ (min) | $0<t\le10$ | $10<t\le20$ | $20<t\le30$ | $30<t\le40$ | $40<t\le60$ |
|---|---|---|---|---|---|
| Frequency | $4$ | $11$ | $15$ | $7$ | $3$ |

Work out an estimate of the mean time. Explain why it is only an estimate.

**Solution.** The midpoints are $5$, $15$, $25$, $35$ and $50$. Multiplying by the frequencies and adding:
$$\sum fx=4\times5+11\times15+15\times25+7\times35+3\times50=20+165+375+245+150=955.$$

The estimate of the mean is $\dfrac{955}{40}=23.875\approx23.9$ minutes.

It is an estimate because we used the midpoints instead of the real times, which we do not know.

So the mean time is about $23.9$ minutes.
:::

## Cumulative frequency and box plots

A **cumulative frequency** graph plots the running total against the **upper end** of each class. Read across at $\dfrac n2$ for the median, at $\dfrac n4$ for the lower quartile (LQ) and at $\dfrac{3n}{4}$ for the upper quartile (UQ). The **interquartile range** IQR $=$ UQ $-$ LQ measures the spread of the middle half of the data, and unlike the range it is not affected by one extreme value.

:::graph Cumulative frequency of the journey times
alt: A cumulative frequency graph through the points (0, 0), (10, 4), (20, 15), (30, 30), (40, 37) and (60, 40), joined by straight lines; a dashed horizontal line at 20 meets the graph above about 23 on the time axis
x: 0..65
y: 0..45
shape: free
segment: (0, 0) (10, 4)
segment: (10, 4) (20, 15)
segment: (20, 15) (30, 30)
segment: (30, 30) (40, 37)
segment: (40, 37) (60, 40)
point: (0, 0)
point: (10, 4)
point: (20, 15)
point: (30, 30)
point: (40, 37)
point: (60, 40)
hline: 20 ; dashed
vline: 23.3 ; dashed
label: (50, 43) "n = 40"
:::

:::example Median and IQR from the graph
Use the journey times of the previous example, drawn above as a cumulative frequency graph. Estimate the median and the interquartile range.

**Solution.** The cumulative frequencies at the upper class ends $10$, $20$, $30$, $40$, $60$ are $4$, $15$, $30$, $37$, $40$.

There are $40$ students. Reading across from $20$ (half of $40$), the graph is at about $t=23$, so the median is about $23$ minutes.

Reading across from $10$ gives LQ $\approx15$ minutes, and reading across from $30$ gives UQ $=30$ minutes.

Hence the IQR is about $30-15=15$ minutes.

So the median is about $23$ minutes and the IQR about $15$ minutes. Values read from a careful graph within a minute of these would be accepted.
:::

A **box plot** shows five numbers: the minimum, LQ, median, UQ and maximum. Box plots drawn on the same scale make comparisons quick.

:::graph Commuting times in two towns
alt: Two box plots on a time axis from 0 to 60 minutes. Town A at the top: whiskers from 8 to 52, box from 15 to 30, median at 22. Town B below: whiskers from 12 to 40, box from 20 to 27, median at 24.
x: 0..60
y: 0..4
shape: free
segment: (8, 3) (15, 3)
segment: (30, 3) (52, 3)
segment: (15, 2.6) (30, 2.6)
segment: (15, 3.4) (30, 3.4)
segment: (15, 2.6) (15, 3.4)
segment: (30, 2.6) (30, 3.4)
segment: (22, 2.6) (22, 3.4)
segment: (12, 1) (20, 1)
segment: (27, 1) (40, 1)
segment: (20, 0.6) (27, 0.6)
segment: (20, 1.4) (27, 1.4)
segment: (20, 0.6) (20, 1.4)
segment: (27, 0.6) (27, 1.4)
segment: (24, 0.6) (24, 1.4)
label: (3, 3) "A"
label: (3, 1) "B"
:::

:::example Comparing with box plots
The box plots show the commuting times, in minutes, of workers in two towns. Compare the two distributions.

**Solution.** We read the five numbers for each town: Town A has minimum $8$, LQ $15$, median $22$, UQ $30$, maximum $52$; Town B has $12$, $20$, $24$, $27$, $40$.

The medians are $22$ and $24$ minutes, so on average workers in Town B take a little longer.

The IQRs are $30-15=15$ minutes for Town A and $27-20=7$ minutes for Town B, so the times in Town A are much more spread out (less consistent).

So commutes in Town B are slightly longer on average but more consistent than in Town A. Each comparison names an average or a spread **and** says what it means for the workers.
:::

## Histograms and frequency density

When classes have different widths, the bars of a histogram are drawn so that their **area** shows the frequency. The height is the **frequency density**:
$$\text{frequency density}=\frac{\text{frequency}}{\text{class width}},\qquad\text{frequency}=\text{frequency density}\times\text{class width}.$$
Why not just use the frequency as the height? A class twice as wide naturally collects more values; dividing by the width makes the bars fair to compare.

:::graph Masses of 60 parcels
alt: A histogram. Bars from 0 to 2 kg of height 6, from 2 to 5 kg of height 7, from 5 to 10 kg of height 4, and from 10 to 20 kg of height 0.7; the vertical axis is frequency density
x: 0..22
y: 0..8
shape: free
fill: 6 ; 0 ; 0..2
fill: 7 ; 0 ; 2..5
fill: 4 ; 0 ; 5..10
fill: 0.7 ; 0 ; 10..20
segment: (0, 6) (2, 6)
segment: (2, 0) (2, 7)
segment: (2, 7) (5, 7)
segment: (5, 0) (5, 7)
segment: (5, 4) (10, 4)
segment: (10, 0) (10, 4)
segment: (10, 0.7) (20, 0.7)
segment: (20, 0) (20, 0.7)
:::

:::example Reading a histogram
The masses, $m$ kg, of $60$ parcels are grouped as $0<m\le2$ ($12$ parcels), $2<m\le5$ ($21$), $5<m\le10$ ($20$) and $10<m\le20$ ($7$).

a) Work out the frequency densities and check them against the histogram.

b) Estimate the number of parcels with a mass between $4$ kg and $8$ kg.

**Solution.** a) Dividing each frequency by the class width:
$$\frac{12}{2}=6,\qquad\frac{21}{3}=7,\qquad\frac{20}{5}=4,\qquad\frac{7}{10}=0.7.$$
These are the heights of the bars.

b) From $4$ to $5$ kg the density is $7$, so we estimate $7\times1=7$ parcels. From $5$ to $8$ kg the density is $4$, so we estimate $4\times3=12$ parcels.

So about $7+12=19$ parcels have a mass between $4$ kg and $8$ kg. We assume the parcels are spread evenly within each class, which is why this is an estimate.
:::

## Scatter graphs, correlation and sampling

A scatter graph shows whether two variables are related. If both tend to increase together, the **correlation** is positive; if one tends to decrease as the other increases, it is negative. A **line of best fit** follows the trend. Using it inside the range of the data (**interpolation**) is reasonable; using it outside the range (**extrapolation**) can give nonsense. And correlation does not prove that one thing **causes** the other.

:::example A line of best fit
For $30$ students, the line of best fit for mock score $y$ (out of $100$) against hours of revision $x$ is $y=4x+30$. The data covered $2\le x\le12$ hours.

a) Describe the correlation.

b) Estimate the score of a student who revised for $7$ hours.

c) Explain why the line should not be used for a student who revised for $20$ hours.

**Solution.** a) The gradient $4$ is positive, so the correlation is positive: students who revised longer tended to score higher.

b) Substituting $x=7$, we get $y=4\times7+30=58$, so the estimate is $58$ marks.

c) $20$ hours is outside the range of the data. The line would give $y=4\times20+30=110$, which is more than the maximum of $100$ marks, so this extrapolation is not reliable.

So the correlation is positive, the estimate is $58$ marks, and the line must not be used far outside the data.
:::

A **population** is the whole group we want to know about; a **sample** is the part we actually ask. A sample is **biased** when some members of the population are more likely to be chosen than others. In a **random sample**, every member has the same chance of being chosen, and a larger random sample usually gives a more reliable estimate.

:::example Is the sample fair?
A council wants to know whether the $12000$ residents of a town support a new park. It surveys $50$ people at the tennis club on a Saturday morning.

a) Give two reasons why this sample may be biased.

b) In a random sample of $80$ residents, $52$ support the park. Estimate how many residents of the town support it.

**Solution.** a) People at a tennis club may be more interested in sport and outdoor space than other residents. People who work on Saturday mornings, or who cannot get to the club, have no chance of being asked.

b) The proportion of the sample in favour is $\dfrac{52}{80}=0.65$. Applying it to the town:
$$0.65\times12000=7800.$$

So about $7800$ residents support the park, assuming the random sample represents the town.
:::

:::warning Common traps
- **Grouped mean:** multiply by the **midpoints**, not by the class ends or the class widths, and divide by the total frequency, not by the number of classes.
- **Cumulative frequency:** plot at the **upper** end of each class.
- **Histograms:** the height is frequency density, not frequency; the area gives the frequency.
- **Comparing:** "A has a bigger IQR" earns less than "A has a bigger IQR, so its times are less consistent". Compare an average **and** a spread, in context.
- **Correlation:** a strong correlation is not proof of cause; there may be a third factor.
:::

:::tip Quick checks
An estimate of the mean must lie between the smallest and largest possible values, and usually near the class with the highest frequency. For a histogram, add up all the areas: you should get the total frequency. On a calculator, the statistics mode can find $\sum fx$ for you, but write the midpoints and the total in your working so the method marks are safe.
:::

:::terms
- frequency table | bảng tần số
- midpoint / estimate of the mean | giá trị đại diện / ước lượng số trung bình
- cumulative frequency | tần số tích luỹ
- lower / upper quartile | tứ phân vị thứ nhất / thứ ba
- interquartile range | khoảng tứ phân vị
- box plot | biểu đồ hộp
- histogram | biểu đồ tần số dạng cột liền (histogram)
- frequency density | mật độ tần số
- scatter graph / line of best fit | biểu đồ phân tán / đường thẳng phù hợp nhất
- positive / negative correlation | tương quan thuận / tương quan nghịch
- population / sample | tổng thể / mẫu
- biased / random sample | mẫu bị lệch / mẫu ngẫu nhiên
:::

Histograms use frequency density, not frequency, which catches many students out. Read the axis labels carefully before calculating so you are sure what you are reading.

## Similar exercises

:::exercise
The table shows the number of pets owned by $25$ students.

| Number of pets | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Frequency | $7$ | $9$ | $5$ | $3$ | $1$ |

Find the mean, the median and the range.

::hint
**What you need:** mean $=\dfrac{\sum fx}{\sum f}$; the median is the $13$th value; range $=$ largest $-$ smallest.

**Steps:**
1. Work out $\sum fx$.
2. Use running totals to find the $13$th value.

::solution
Multiplying each value by its frequency:
$$\sum fx=0\times7+1\times9+2\times5+3\times3+4\times1=0+9+10+9+4=32.$$

So the mean is $\dfrac{32}{25}=1.28$ pets.

The median is the $13$th of $25$ values. The running totals are $7$, $16$, ...; the $8$th to the $16$th values are $1$, so the median is $1$ pet.

The range is $4-0=4$ pets.

So the mean is $1.28$, the median is $1$ and the range is $4$.

**Answer.** Mean $1.28$; median $1$; range $4$.
:::

:::exercise
The lengths, $t$ minutes, of $50$ phone calls are shown.

| Length $t$ (min) | $0<t\le5$ | $5<t\le10$ | $10<t\le20$ | $20<t\le30$ |
|---|---|---|---|---|
| Frequency | $18$ | $14$ | $12$ | $6$ |

a) Work out an estimate of the mean length of a call.

b) Which class contains the median?

::hint
**What you need:** midpoints $2.5$, $7.5$, $15$, $25$; the median is between the $25$th and $26$th values.

**Steps:**
1. Multiply the midpoints by the frequencies and add.
2. Divide by $50$.
3. Use running totals for b).

::solution
a) Using the midpoints $2.5$, $7.5$, $15$ and $25$:
$$\sum fx=18\times2.5+14\times7.5+12\times15+6\times25=45+105+180+150=480.$$

The estimate of the mean is $\dfrac{480}{50}=9.6$ minutes.

b) The median lies between the $25$th and $26$th values. The running totals are $18$ and $32$, so both values are in the class $5<t\le10$.

So the mean is about $9.6$ minutes and the median is in the class $5<t\le10$.

**Answer.** a) $9.6$ minutes; b) $5<t\le10$.
:::

:::exercise
The marks of $80$ students in a test are grouped as $0<x\le20$ ($6$ students), $20<x\le40$ ($18$), $40<x\le60$ ($30$), $60<x\le80$ ($20$) and $80<x\le100$ ($6$).

a) Write down the cumulative frequencies.

b) Use the cumulative frequencies, joined by straight lines, to estimate the median and the interquartile range.

::hint
**What you need:** plot at the upper class ends; read at $40$, $20$ and $60$; between two plotted points, move in proportion.

**Steps:**
1. The running totals are $6$, $24$, ...
2. The $40$th value is in $40<x\le60$: it is $16$ of the $30$ values into the class.
3. Do the same for the $20$th and $60$th values.

::solution
a) The cumulative frequencies at $20$, $40$, $60$, $80$, $100$ are $6$, $24$, $54$, $74$, $80$.

b) The median is at a cumulative frequency of $40$. This is in the class $40<x\le60$, which starts at $24$, so we go $\dfrac{40-24}{30}$ of the way across the class:
$$\text{median}\approx40+\frac{16}{30}\times20\approx50.7.$$

The LQ is at $20$, in the class $20<x\le40$, which starts at $6$:
$$\text{LQ}\approx20+\frac{14}{18}\times20\approx35.6.$$

The UQ is at $60$, in the class $60<x\le80$, which starts at $54$:
$$\text{UQ}\approx60+\frac{6}{20}\times20=66.$$

So the median is about $51$ marks and the IQR is about $66-35.6\approx30$ marks.

**Answer.** a) $6$, $24$, $54$, $74$, $80$; b) median $\approx51$, IQR $\approx30$.
:::

:::exercise
A histogram shows waiting times, $t$ minutes, at a clinic. The bars have these frequency densities: $0<t\le10$: $1.2$; $10<t\le15$: $3.6$; $15<t\le25$: $2.4$; $25<t\le45$: $0.5$.

a) Find the frequency of each class and the total number of patients.

b) Estimate the number of patients who waited more than $20$ minutes.

::hint
**What you need:** frequency $=$ frequency density $\times$ class width.

**Steps:**
1. Multiply each density by its class width.
2. From $20$ to $25$ use density $2.4$; add the whole last class.

::solution
a) Multiplying each density by its class width:
$$1.2\times10=12,\qquad3.6\times5=18,\qquad2.4\times10=24,\qquad0.5\times20=10.$$

The total is $12+18+24+10=64$ patients.

b) From $20$ to $25$ minutes we estimate $2.4\times5=12$ patients, and all $10$ patients of the last class waited more than $25$ minutes.

So about $12+10=22$ patients waited more than $20$ minutes.

**Answer.** a) $12$, $18$, $24$, $10$; total $64$; b) about $22$.
:::

:::exercise
A shop records the daily temperature $x$ (°C) and the number of ice creams sold $y$. The line of best fit is $y=12x-40$, from data with $15\le x\le30$.

a) Describe the correlation.

b) Estimate the sales on a day when the temperature is $22$ °C.

c) Explain why the line gives a silly answer for a day at $2$ °C.

::hint
**What you need:** the sign of the gradient gives the type of correlation; interpolation versus extrapolation.

**Steps:**
1. Look at the gradient $12$.
2. Substitute $x=22$.
3. Substitute $x=2$ and look at the result.

::solution
a) The gradient $12$ is positive, so the correlation is positive: hotter days tend to have higher sales.

b) Substituting $x=22$:
$$y=12\times22-40=224.$$

c) $2$ °C is outside the data range $15\le x\le30$. The line gives $y=12\times2-40=-16$, a negative number of ice creams, which is impossible.

So the correlation is positive, the estimate is $224$ ice creams, and the line should not be used at $2$ °C.

**Answer.** a) positive; b) $224$; c) extrapolation gives $-16$, which is impossible.
:::

## Application exercises

:::exercise
Two delivery companies record how many days their parcels take to arrive. Company P: minimum $1$, LQ $2$, median $3$, UQ $5$, maximum $9$. Company Q: minimum $2$, LQ $3$, median $4$, UQ $4.5$, maximum $6$.

a) Find the interquartile range for each company.

b) Laura needs a parcel to arrive on a known day. Which company should she choose? Give a reason based on the data.

::hint
**What you need:** IQR $=$ UQ $-$ LQ; the median shows a typical time, the IQR shows how consistent the times are.

**Steps:**
1. Work out both IQRs.
2. Compare medians and IQRs, then decide in context.

::solution
a) For Company P the IQR is $5-2=3$ days; for Company Q it is $4.5-3=1.5$ days.

b) Company P is faster on average (median $3$ days against $4$ days), but its times are spread twice as widely (IQR $3$ days against $1.5$ days), and some parcels take up to $9$ days.

Laura cares more about a predictable day than a fast one, so the smaller spread matters more.

So Laura should choose Company Q, because its delivery times are more consistent.

**Answer.** a) P: $3$ days, Q: $1.5$ days; b) Company Q, as its times are more consistent.
:::

:::exercise
An energy company wants to estimate how many of the $4500$ households in a town have a home charger for an electric car.

a) It phones the first $60$ households in an old phone book. Give one reason why this sample may be biased.

b) A random sample of $60$ households is then taken, and $21$ have a charger. Estimate the number of households in the town with a charger.

::hint
**What you need:** in a fair sample every household has the same chance of being chosen; scale the sample proportion up to the population.

**Steps:**
1. Think about who is left out of an old phone book.
2. Work out $\dfrac{21}{60}\times4500$.

::solution
a) An old phone book leaves out newer households and people with no landline, who may be more likely to own an electric car. Also, the first $60$ entries all have surnames near the start of the alphabet and may live in the same area. So not every household has the same chance of being chosen.

b) The proportion with a charger in the random sample is $\dfrac{21}{60}=0.35$. Applying it to the town:
$$0.35\times4500=1575.$$

So about $1575$ households have a charger.

**Answer.** a) for example, newer households are left out; b) about $1575$.
:::

:::exercise
The ages, $a$ years, of $100$ people at a cinema are shown in a histogram. The frequency densities are: $10<a\le20$: $2$; $20<a\le30$: $3.5$; $30<a\le50$: $1.25$; $50<a\le70$: $1$.

a) Find the frequency of each class.

b) Work out an estimate of the mean age.

::hint
**What you need:** frequency $=$ density $\times$ width; midpoints $15$, $25$, $40$, $60$.

**Steps:**
1. Find the four frequencies and check they add up to $100$.
2. Use the midpoints to estimate the mean.

::solution
a) Multiplying each density by its class width:
$$2\times10=20,\qquad3.5\times10=35,\qquad1.25\times20=25,\qquad1\times20=20.$$

These add up to $100$, as they should.

b) Using the midpoints $15$, $25$, $40$, $60$:
$$\sum fx=20\times15+35\times25+25\times40+20\times60=300+875+1000+1200=3375.$$

The estimate of the mean is $\dfrac{3375}{100}=33.75$ years.

So the mean age is about $33.75$ years.

**Answer.** a) $20$, $35$, $25$, $20$; b) about $33.75$ years.
:::

:::exercise
Class A has $24$ students with a mean test score of $62$. Class B has $16$ students with a mean score of $70$. Find the mean score of all $40$ students. Explain why it is not $66$.

::hint
**What you need:** total $=$ mean $\times$ number of students.

**Steps:**
1. Find the total score of each class.
2. Add the totals and divide by $40$.

::solution
The total score of class A is $24\times62=1488$, and of class B is $16\times70=1120$.

The mean of all $40$ students is
$$\frac{1488+1120}{40}=\frac{2608}{40}=65.2.$$

It is not $66$, the average of $62$ and $70$, because class A has more students, so its mean counts for more.

So the mean score of all the students is $65.2$.

**Answer.** $65.2$.
:::

:::exercise Challenge
In a quiz, students scored $1$, $2$, $3$ or $4$ points. The frequencies were $4$, $k$, $6$ and $5$. The mean score was $2.6$. Find $k$.

::hint
**What you need:** mean $=\dfrac{\sum fx}{\sum f}$ with both sums in terms of $k$.

**Steps:**
1. $\sum fx=4+2k+18+20$ and $\sum f=15+k$.
2. Set the mean equal to $2.6$ and solve.

::solution
In terms of $k$, $\sum fx=1\times4+2k+3\times6+4\times5=42+2k$ and $\sum f=4+k+6+5=15+k$.

The mean is $2.6$, so
$$\frac{42+2k}{15+k}=2.6.$$

Multiplying both sides by $15+k$: $42+2k=39+2.6k$, so $3=0.6k$ and $k=5$.

**Check.** $\dfrac{4+10+18+20}{20}=\dfrac{52}{20}=2.6$.

So $k=5$.

**Answer.** $k=5$.
:::

## Mini test

:::quiz
::mc NB
As the outside temperature rises, the amount of gas used to heat a house falls. This shows
A. positive correlation
B. negative correlation
C. no correlation
D. that temperature has no link with gas use
::key B
One variable decreases as the other increases.

::mc TH
The class $20<x\le35$ has frequency $45$. Its frequency density is
A. $45$
B. $15$
C. $1.29$
D. $3$
::key D
$45\div15=3$. Option B is the class width; C divides by $35$ instead of the width.

::mc TH
To estimate the mean from grouped data, the value used for the class $10<t\le30$ is
A. $20$
B. $10$
C. $30$
D. $15$
::key A
The midpoint is $\dfrac{10+30}{2}=20$.

::mc VD
A box plot has minimum $5$, LQ $14$, median $22$, UQ $31$ and maximum $40$. The interquartile range is
A. $35$
B. $9$
C. $17$
D. $22$
::key C
$31-14=17$. Option A is the range.

::tf TH NB TH TH
A school of $900$ students takes a random sample of $50$ students; $18$ of them walk to school. Decide whether each statement is true or false.
a) A larger random sample would usually give a more reliable estimate.
b) Asking only the members of the school football team would be a random sample.
c) An estimate of the number of students in the school who walk is $324$.
d) Exactly $324$ students in the school walk.
::key T F T F
b) Not every student has the same chance of being chosen. c) $\dfrac{18}{50}\times900=324$. d) It is only an estimate.

::sa TH
The values $1$, $2$, $3$ have frequencies $2$, $5$, $3$. Find the mean.
::key 2.1
$\dfrac{2+10+9}{10}=2.1$.

::sa TH
A histogram bar for the class $30<x\le45$ has frequency density $1.6$. How many values are in this class?
::key 24
$1.6\times15=24$.
:::
