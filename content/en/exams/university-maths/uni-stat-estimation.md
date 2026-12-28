---
title: Samples and parameter estimation
description: Random samples, the sample mean and variance, unbiased point estimates, confidence intervals for a mean and a proportion, and how to choose the sample size.
minutes: 60
---

:::goals
- Compute the sample mean, the unbiased sample variance and the sample standard deviation from raw data or a frequency table.
- Understand point estimation, unbiasedness, and why the sample variance divides by $n-1$.
- Build confidence intervals for a mean (with $\sigma$ known and unknown) and for a proportion.
- Choose the sample size needed for a desired accuracy.
:::

So far we have always known the distribution and computed the probabilities of outcomes. Statistics goes the other way: all we have is **data**, and we want to infer something about an unknown population. A factory weighs $50$ packets of noodles to learn the mean weight of millions; a survey of $400$ students estimates the share of the whole university with a part-time job.

The answer of statistics is never a certain number, but a number with a **confidence level**: "the mean weight lies in $(74.6, 75.4)$ grams with $95\%$ confidence". This lesson teaches you how to build such intervals and, just as important, how to interpret them correctly.

:::note This lesson in the syllabus
Matches chapter 4 (random samples and sample statistics) and chapter 5 (parameter estimation) of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Random samples and sample statistics

The **population** is the whole set of objects we care about; a numerical feature of them is described by a random variable $X$ with unknown mean $\mu$ and variance $\sigma^2$. A **random sample of size $n$** is $n$ independent observations $X_1,\dots,X_n$ with the same distribution as $X$.

From the sample we compute **sample statistics**:
$$\overline{x}=\frac1n\sum_{i=1}^nx_i,\qquad s^2=\frac1{n-1}\sum_{i=1}^n(x_i-\overline{x})^2,\qquad s=\sqrt{s^2}.$$
$s^2$ is the **unbiased sample variance**. When the data come as a frequency table (value $x_i$ appearing $n_i$ times), use
$$\overline{x}=\frac1n\sum n_ix_i,\qquad s^2=\frac{n}{n-1}\left(\overline{x^2}-\overline{x}^2\right),\quad\overline{x^2}=\frac1n\sum n_ix_i^2.$$
Most scientific calculators have a statistics mode that gives $\overline{x}$ and $s$ directly (often labelled $s_x$ or $\sigma_{n-1}$). Practise using it, since it saves a great deal of time in the exam.

:::example Sample statistics from a frequency table
A survey of the weekly self-study hours of $50$ students gives:

| Hours $x_i$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| Students $n_i$ | $5$ | $15$ | $20$ | $10$ |

Find $\overline{x}$ and $s$.

**Solution.**
$$\overline{x}=\frac{2\cdot5+4\cdot15+6\cdot20+8\cdot10}{50}=\frac{270}{50}=5.4.$$
$$\overline{x^2}=\frac{4\cdot5+16\cdot15+36\cdot20+64\cdot10}{50}=\frac{1620}{50}=32.4.$$
Hence $s^2=\frac{50}{49}\left(32.4-5.4^2\right)=\frac{50}{49}\cdot3.24\approx3.306$ and $s\approx1.82$.

So the sample mean is $5.4$ hours and the sample standard deviation about $1.82$ hours.
:::

## Point estimation

A **point estimate** uses one number computed from the sample to guess an unknown parameter. An estimator $\hat\theta$ is **unbiased** if $E\left(\hat\theta\right)=\theta$: averaged over all possible samples, it hits the parameter exactly.

- $\overline{X}$ is an unbiased estimator of $\mu$.
- The sample proportion $f=\frac mn$ is an unbiased estimator of the population proportion $p$.
- $S^2$ (dividing by $n-1$) is an unbiased estimator of $\sigma^2$.

Why divide by $n-1$ rather than $n$? Because the deviations are measured around $\overline{x}$, exactly the point that makes the sum of squared deviations smallest. So that sum is always a little smaller than the sum around the true $\mu$, and dividing by $n-1$ makes up for the shortfall exactly. The challenge exercise at the end proves it.

## Confidence intervals for a mean

A point estimate says nothing about its error. A **confidence interval** at level $\gamma$ (usually $95\%$) is an interval $(\overline{x}-\varepsilon,\overline{x}+\varepsilon)$ built by a rule such that, if sampling were repeated many times, $\gamma$ percent of the intervals would contain $\mu$. The quantity $\varepsilon$ is the **margin of error**.

**When $\sigma$ is known** (or $n\geq30$, replacing $\sigma$ by $s$):
$$\varepsilon=z_{\alpha/2}\frac{\sigma}{\sqrt n},$$
where $\alpha=1-\gamma$ and $\Phi\left(z_{\alpha/2}\right)=1-\frac\alpha2$. For $\gamma=95\%$, $z=1.96$; for $\gamma=99\%$, $z=2.576$; for $\gamma=90\%$, $z=1.645$.

**When $\sigma$ is unknown, $n<30$, and the population is normal**: use Student's distribution with $n-1$ degrees of freedom:
$$\varepsilon=t_{\alpha/2}(n-1)\frac{s}{\sqrt n}.$$
Student's distribution looks like the normal but has "heavier tails", reflecting the extra uncertainty of estimating $\sigma$. For large $n$ it is almost the same as the normal. Some values: $t_{0.025}(9)=2.262$; $t_{0.025}(15)=2.131$; $t_{0.025}(24)=2.064$.

:::graph Student's distribution (dashed, $3$ degrees of freedom) has heavier tails than the standard normal (solid), so its confidence intervals are wider
alt: Two bell-shaped curves centred at 0; the solid curve is the standard normal density peaking near 0.4, the dashed curve is the Student density with 3 degrees of freedom, lower in the middle and higher in both tails
x: -4..4
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -4..4
plot: 0.3676/((1+x^2/3)^2) ; -4..4 ; dashed
:::

:::example A confidence interval with known standard deviation
For $36$ surveyed students the mean weekly self-study time is $5.4$ hours. The population standard deviation is known to be $\sigma=2$ hours. Build a $95\%$ confidence interval for the mean self-study time of the whole university.

**Solution.** $\varepsilon=1.96\cdot\frac2{\sqrt{36}}\approx0.653$. The confidence interval is
$$(5.4-0.653,\,5.4+0.653)\approx(4.75,\,6.05).$$
So with $95\%$ confidence, the mean self-study time of the university's students is between $4.75$ and $6.05$ hours a week.
:::

:::example A confidence interval with Student's distribution
The times (minutes) of $16$ students to finish a lab task give $\overline{x}=20.5$ and $s=3.2$. Assume the times are normal. Build a $95\%$ confidence interval for the mean time.

**Solution.** $\sigma$ is unknown and $n=16<30$, so use Student's distribution with $15$ degrees of freedom: $t_{0.025}(15)=2.131$. Hence
$$\varepsilon=2.131\cdot\frac{3.2}{\sqrt{16}}=2.131\cdot0.8\approx1.70,$$
and the confidence interval is $(18.80,\,22.20)$ minutes.

Using $z=1.96$ by mistake would give $(18.93, 22.07)$, narrower and too optimistic. With small samples the difference matters.
:::

## Confidence intervals for a proportion, and sample size

For a large sample ($nf\geq5$ and $n(1-f)\geq5$), a confidence interval for the population proportion $p$ is
$$f\pm z_{\alpha/2}\sqrt{\frac{f(1-f)}n}.$$
To reach a margin of error $\varepsilon$, the sample size must satisfy
$$n\geq\left(\frac{z_{\alpha/2}\,\sigma}\varepsilon\right)^2\ \text{(mean)},\qquad n\geq\frac{z_{\alpha/2}^2f(1-f)}{\varepsilon^2}\ \text{(proportion)}.$$
With no information about $f$, take the worst case $f=\frac12$. An important rule: to halve the margin of error, the sample must be **four times** as large.

:::example The share of students with part-time jobs
A random survey of $400$ students finds $120$ with part-time jobs. Build a $95\%$ confidence interval for the share of students at the university with part-time jobs.

**Solution.** $f=\frac{120}{400}=0.3$. Hence
$$\varepsilon=1.96\sqrt{\frac{0.3\cdot0.7}{400}}\approx1.96\cdot0.0229\approx0.045,$$
and the confidence interval is $(0.255,\,0.345)$.

So with $95\%$ confidence, between about $25.5\%$ and $34.5\%$ of the university's students have part-time jobs. This is exactly the "margin of error of $\pm4.5$ percentage points" you see in news reports on opinion polls.
:::

## Common exam question types

An estimation question usually comes with a data table and awards marks both for the computation and for choosing the right formula. Before computing, answer three questions: estimating a mean or a proportion; is $\sigma$ known; is the sample large or small.

| Type | How to spot it | What to do |
|---|---|---|
| Sample statistics | a frequency table | calculator statistics mode; divide by $n-1$ for $s^2$ |
| A mean, $\sigma$ known or $n\geq30$ | "the standard deviation is known to be...", a large sample | $\overline{x}\pm z\frac{\sigma}{\sqrt n}$ (use $s$ if $\sigma$ is unknown) |
| A mean, $\sigma$ unknown, $n<30$ | a small sample, "assume normal" | $\overline{x}\pm t(n-1)\frac s{\sqrt n}$ |
| A proportion | "proportion", "percentage", counting objects with a property | $f\pm z\sqrt{\frac{f(1-f)}n}$ |
| Sample size | "how many more must be surveyed", "margin of error at most" | solve the inequality in $n$ and round **up** |
| Confidence level | "with margin $\varepsilon$, what is the confidence level" | solve $z=\frac{\varepsilon\sqrt n}\sigma$, then $\gamma=2\Phi(z)-1$ |

:::example A confidence interval from a data table (exam style)
For the self-study data of $50$ students in the frequency table example, build a $95\%$ confidence interval for the mean self-study time.

**Solution.** We have $\overline{x}=5.4$ and $s\approx1.82$. Since $n=50\geq30$, use the normal distribution with $s$ in place of $\sigma$:
$$\varepsilon=1.96\cdot\frac{1.82}{\sqrt{50}}\approx0.50.$$
The confidence interval is $(4.90,\,5.90)$ hours.
:::

:::example How many more students to survey (exam style)
With the data above, to make the margin of error at most $0.3$ hours at $95\%$ confidence, at least how many students must be surveyed? How many more is that?

**Solution.** Using $s\approx1.8$ as an estimate of $\sigma$:
$$n\geq\left(\frac{1.96\cdot1.8}{0.3}\right)^2\approx138.3.$$
At least $139$ students are needed, that is $139-50=89$ more.

Notice that reducing the margin from $0.5$ to $0.3$ (about $1.7$ times) requires nearly $2.8$ times the sample, just as the rule "error is proportional to $\frac1{\sqrt n}$" predicts.
:::

## Key terms

:::terms
- population | tổng thể
- random sample | mẫu ngẫu nhiên
- sample mean | trung bình mẫu
- sample variance (unbiased) | phương sai mẫu hiệu chỉnh
- point estimate | ước lượng điểm
- unbiased estimator | ước lượng không chệch
- confidence interval | khoảng tin cậy
- confidence level | độ tin cậy
- margin of error | độ chính xác
- Student's t-distribution | phân phối Student
- degrees of freedom | bậc tự do
:::

## Summary

- $\overline{x}=\frac1n\sum x_i$, $s^2=\frac1{n-1}\sum(x_i-\overline{x})^2$; $\overline{X}$, $f$, $S^2$ are unbiased.
- Mean: $\overline{x}\pm z\frac\sigma{\sqrt n}$ ($\sigma$ known or $n\geq30$); $\overline{x}\pm t(n-1)\frac s{\sqrt n}$ (small sample, $\sigma$ unknown).
- Proportion: $f\pm z\sqrt{\frac{f(1-f)}n}$.
- Sample size: $n\geq\left(\frac{z\sigma}\varepsilon\right)^2$; halving the error needs four times the sample.

## Practice

When you present a confidence interval, finish with a full sentence that repeats the confidence level and the units. Examiners often give a separate mark for that conclusion.

:::exercise
A sample has the values $8$, $10$, $7$, $9$, $11$, $9$. Find the sample mean, the unbiased sample variance and the sample standard deviation.

::hint
**What you need:** $s^2$ divides by $n-1$.

**Steps:**
1. Compute $\overline{x}$.
2. Compute the sum of squared deviations and divide by $5$.

::solution
$\overline{x}=\frac{54}6=9$. The deviations are $-1$, $1$, $-2$, $0$, $2$, $0$, with squares summing to $10$. Hence $s^2=\frac{10}5=2$ and $s=\sqrt2\approx1.41$.

**Answer.** $9$; $2$; about $1.41$.
:::

:::exercise
The mass of a product has standard deviation $\sigma=5$ g. Weighing $25$ products gives a mean of $48$ g. Build a $95\%$ confidence interval for the mean mass.

::hint
**What you need:** with $\sigma$ known, $\varepsilon=1.96\frac\sigma{\sqrt n}$.

**Steps:**
1. $\frac5{\sqrt{25}}=1$.
2. $\varepsilon=1.96$.

::solution
The confidence interval is $(48-1.96,\,48+1.96)=(46.04,\,49.96)$ g.

**Answer.** $(46.04,\,49.96)$ g.
:::

:::exercise
With the data of the previous exercise, build a $99\%$ confidence interval. Compare its width with the $95\%$ interval.

::hint
**What you need:** at $99\%$ confidence, $z=2.576$.

**Steps:**
1. $\varepsilon=2.576\cdot1$.
2. Compare the two widths.

::solution
The $99\%$ interval is $(45.42,\,50.58)$ g, of width $5.15$ g against $3.92$ g for the $95\%$ interval. To be more confident, we must accept a wider, that is less precise, interval.

**Answer.** $(45.42,\,50.58)$ g; it is wider.
:::

:::exercise
The concentration of a substance in $10$ water samples gives $\overline{x}=4.2$ mg/l and $s=0.6$ mg/l. Assume the concentration is normal. Build a $95\%$ confidence interval for the mean concentration, given $t_{0.025}(9)=2.262$.

::hint
**What you need:** a small sample with $\sigma$ unknown: use Student's distribution.

**Steps:**
1. $\frac{0.6}{\sqrt{10}}\approx0.190$.
2. $\varepsilon=2.262\cdot0.190$.

::solution
$\varepsilon\approx0.429$, so the confidence interval is $(3.77,\,4.63)$ mg/l.

**Answer.** $(3.77,\,4.63)$ mg/l.
:::

:::exercise
A random check of $500$ products finds $40$ faulty. Build a $95\%$ confidence interval for the proportion of faulty products.

::hint
**What you need:** $f\pm1.96\sqrt{\frac{f(1-f)}n}$.

**Steps:**
1. $f=0.08$.
2. $\sqrt{\frac{0.08\cdot0.92}{500}}\approx0.0121$.

::solution
$\varepsilon\approx1.96\cdot0.0121\approx0.024$, so the confidence interval is $(0.056,\,0.104)$, that is from $5.6\%$ to $10.4\%$.

**Answer.** $(0.056,\,0.104)$.
:::

:::exercise
A poll wants to estimate the share of support for a policy within $2$ percentage points at $95\%$ confidence, with no prior information about that share. At least how many people must be asked?

::hint
**What you need:** the worst case $f=0.5$.

**Steps:**
1. $n\geq\frac{1.96^2\cdot0.25}{0.02^2}$.
2. Round up.

::solution
$n\geq\frac{3.8416\cdot0.25}{0.0004}=2401$. At least $2401$ people must be asked.

**Answer.** $2401$.
:::

:::exercise
A $95\%$ confidence interval for a mean mass is $(46.04,\,49.96)$ g. An says: "There is a $95\%$ chance that the true mean lies in this interval." Binh says: "If sampling were repeated many times, about $95\%$ of the intervals built would contain the true mean." Which statement is more accurate?

::hint
**What you need:** $\mu$ is an unknown constant, while the confidence interval is random.

**Steps:**
1. Once the data are in, the interval $(46.04, 49.96)$ is fixed.
2. What is random: $\mu$ or the interval?

::solution
Binh's statement is more accurate. $\mu$ is a fixed number: it is either in this particular interval or not, with no probability involved. The $95\%$ describes the reliability of the **method** of building intervals. In practice many people speak as An does for brevity, but in an exam use Binh's wording.

**Answer.** Binh's statement.
:::

:::exercise
For a sample with $n=100$, $\overline{x}=50$, $s=10$, someone gives the interval $(48, 52)$ for the population mean. What is its confidence level?

::hint
**What you need:** $\varepsilon=z\frac s{\sqrt n}$, then $\gamma=2\Phi(z)-1$.

**Steps:**
1. $\varepsilon=2$, $\frac s{\sqrt n}=1$.
2. $z=2$.

::solution
$z=\frac{2}{1}=2$, so $\gamma=2\Phi(2)-1\approx2\cdot0.9772-1=0.954$.

**Answer.** About $95.4\%$.
:::

:::exercise Applied
A farm has $10\,000$ fruit trees. Weighing the yield of $100$ randomly chosen trees gives a mean of $24$ kg per tree and a sample standard deviation of $5$ kg. Estimate the farm's total yield at $95\%$ confidence.

::hint
**What you need:** a confidence interval for the mean, then multiply by the number of trees.

**Steps:**
1. $\varepsilon=1.96\cdot\frac5{10}=0.98$ kg.
2. Multiply both ends by $10\,000$.

::solution
The confidence interval for the mean yield per tree is $(23.02,\,24.98)$ kg. Multiplying by $10\,000$ trees, the total yield is between $230.2$ and $249.8$ tonnes at $95\%$ confidence. By weighing just $1\%$ of the trees, the farm estimates its total with an error of about $\pm4\%$.

**Answer.** About $230$ to $250$ tonnes.
:::

:::exercise Challenge
Prove that $S^2=\frac1{n-1}\sum_{i=1}^n\left(X_i-\overline{X}\right)^2$ is an unbiased estimator of $\sigma^2$.

::hint
**What you need:** $\sum\left(X_i-\overline{X}\right)^2=\sum X_i^2-n\overline{X}^2$; $E\left(X_i^2\right)=\sigma^2+\mu^2$; $E\left(\overline{X}^2\right)=\frac{\sigma^2}n+\mu^2$.

**Steps:**
1. Take the expectation of $\sum X_i^2-n\overline{X}^2$.
2. Divide by $n-1$.

::solution
$$E\left[\sum\left(X_i-\overline{X}\right)^2\right]=n\left(\sigma^2+\mu^2\right)-n\left(\frac{\sigma^2}n+\mu^2\right)=(n-1)\sigma^2.$$
Dividing by $n-1$ gives $E\left(S^2\right)=\sigma^2$. Dividing by $n$ would give only $\frac{n-1}n\sigma^2$, always slightly less than $\sigma^2$.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The unbiased estimator of the population variance is
A. $\frac1{n-1}\sum(x_i-\overline{x})^2$.
B. $\frac1n\sum(x_i-\overline{x})^2$.
C. $\frac1{n+1}\sum(x_i-\overline{x})^2$.
D. $\sum(x_i-\overline{x})^2$.
::key A
Dividing by $n-1$ makes up for measuring deviations around $\overline{x}$.

::mc TH
At $95\%$ confidence with $\sigma=6$ and $n=36$, the margin of error for a mean is
A. $0.33$.
B. $1.96$.
C. $1$.
D. $3.92$.
::key B
$1.96\cdot\frac6{6}=1.96$.

::mc TH
To halve the margin of error (all else equal), the sample size must be
A. doubled.
B. multiplied by eight.
C. halved.
D. quadrupled.
::key D
$\varepsilon$ is proportional to $\frac1{\sqrt n}$, so halving it means doubling $\sqrt n$.

::mc VD
A small sample $n=10$ from a normal population with $\sigma$ unknown. The confidence interval for the mean uses
A. the normal distribution with $\sigma$.
B. the Poisson distribution.
C. Student's distribution with $9$ degrees of freedom.
D. Student's distribution with $10$ degrees of freedom.
::key C
The degrees of freedom are $n-1=9$.

::tf NB TH TH VD
In a survey of $100$ customers, $60$ are satisfied. Decide whether each statement is true or false ($95\%$ confidence):
a) The sample proportion is $0.6$.
b) The margin of error for the proportion is about $0.096$.
c) The confidence interval is about $(0.504,\,0.696)$.
d) At $99\%$ confidence, the interval would be narrower.
::key T T T F
a) True. b) True: $1.96\sqrt{\frac{0.24}{100}}\approx0.096$. c) True. d) False: higher confidence gives a wider interval.

::sa TH
A sample has the values $2$, $4$, $6$. Find the unbiased sample variance $s^2$.
::key 4
$\overline{x}=4$, the squared deviations sum to $8$, $s^2=\frac82=4$.

::sa VD
With $\sigma=10$, what is the smallest sample size giving a margin of error of $2$ at $95\%$ confidence?
::key 97
$n\geq\left(\frac{1.96\cdot10}2\right)^2=96.04$, so $97$ are needed.
:::
