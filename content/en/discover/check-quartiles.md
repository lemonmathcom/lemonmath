---
title: What if the largest value grows tenfold?
slug: range-and-interquartile-range
description: Change the largest observation, then the next largest. See why the range and the interquartile range can react differently.
grade: 10
lesson: dispersion
order: 4
minutes: 12
check: quartiles
---

Eight students record how long they wait for a bus, in minutes. Their sorted times are $1, 2, 3, 4, 5, 6, 7, 8$. One student checks a notebook and corrects the last entry from $8$ to $80$. Does the middle of the data spread out too?

## Change one entry at a time

Predict what will happen after the first correction. Select each data set and watch the two pairs used to calculate the quartiles. For the second correction, keep $80$ and change $7$ to $70$.

[[check-lab]]

## Two measures of spread

The **range** $R$ is the largest value minus the smallest. Initially $R=8-1=7$ minutes. When $8$ becomes $80$, the range increases to $80-1=79$ minutes.

The **interquartile range** measures the spread of the middle part of the data. Split the eight ordered observations into two groups of four. The lower quartile $Q_1$ is the median of the lower half. The upper quartile $Q_3$ is the median of the upper half.

:::theorem Which positions count?
For $x_1\le x_2\le\ldots\le x_8$, we have
$$Q_1=\frac{x_2+x_3}{2},\qquad Q_3=\frac{x_6+x_7}{2}.$$
The interquartile range is $\mathrm{IQR}=Q_3-Q_1$.
:::

In all three data sets, $Q_1=(2+3)/2=2.5$ minutes. The first correction affects only the eighth position. The pair $6$ and $7$ still gives $Q_3=6.5$ minutes. So the interquartile range stays at $6.5-2.5=4$ minutes.

After the second correction, the upper half is $5, 6, 70, 80$. Now $Q_3=(6+70)/2=38$ minutes. The interquartile range increases to $38-2.5=35.5$ minutes while the range remains $79$ minutes.

## What if the order changes?

:::exercise
Return to the original list. Replace $8$ with $6$ and recalculate the range and the interquartile range.

::hint
Sort all eight numbers again before selecting the middle pair of each half.

::solution
The new list is $1, 2, 3, 4, 5, 6, 6, 7$. The largest value is $7$, so the range is $7-1=6$ minutes. We have $Q_1=2.5$ and $Q_3=(6+6)/2=6$. The interquartile range is $6-2.5=3.5$ minutes.
:::

:::exercise
The first seven times are $1, 2, 3, 4, 5, 6, 7$. The last time is $m$ minutes, where $m\ge7$. If the range is $24$ minutes, find $m$ and the interquartile range.

::hint
The value $m$ is in the eighth position. Which calculation uses it?

::solution
From $m-1=24$ we get $m=25$. The middle pairs remain $2, 3$ and $6, 7$. The interquartile range is therefore $6.5-2.5=4$ minutes.
:::

**When you read data**, ask which observation changed and where it falls after sorting. The size of the new number alone can be misleading.
