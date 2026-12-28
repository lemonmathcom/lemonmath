---
title: The law of large numbers and the central limit theorem
description: Markov's and Chebyshev's inequalities, the law of large numbers, the central limit theorem, and approximating sums and averages of many variables by the normal.
minutes: 55
---

:::goals
- Use Markov's and Chebyshev's inequalities to bound probabilities when only the mean and variance are known.
- Understand the law of large numbers: why the average of many observations settles around the mean.
- State and apply the central limit theorem to sums and averages.
- Estimate how many trials are needed to reach a desired accuracy.
:::

Toss a coin once and you cannot predict the result. Toss it a million times and you are almost certain the proportion of heads is very close to $50\%$. That small miracle, chaos in each trial becoming order in the total, is described exactly by the two theorems of this lesson. They are why casinos always win, why insurance can exist, and why a poll of $1000$ people can say something about millions of voters.

The law of large numbers answers "where does the average converge", and the central limit theorem answers "what shape do the deviations around it take". The second answer is surprisingly beautiful: whatever the distribution of each variable, the sum of many independent ones is always approximately normal. This is the bridge from probability to the whole statistics part of the course.

:::note This lesson in the syllabus
Matches the part on the law of large numbers and limit theorems at the end of chapter 2 or chapter 3 of a Probability and Statistics course, depending on the university; at MIT it belongs to 18.05.
:::

## Markov's and Chebyshev's inequalities

Sometimes we do not know the distribution of $X$, only its mean and variance. These two inequalities give an upper bound on the probability of "going far".

**Markov's inequality.** If $X\geq0$ and $a>0$, then
$$P(X\geq a)\leq\frac{E(X)}a.$$
**Chebyshev's inequality.** For every $\varepsilon>0$,
$$P\big(|X-E(X)|\geq\varepsilon\big)\leq\frac{V(X)}{\varepsilon^2},\qquad\text{equivalently}\qquad P\big(|X-E(X)|<\varepsilon\big)\geq1-\frac{V(X)}{\varepsilon^2}.$$
The meaning of Chebyshev: with $\varepsilon=k\sigma$, the probability of being more than $k$ standard deviations from the mean is at most $\frac1{k^2}$. The bound holds for **every** distribution, so it is often rather "rough": for a normal distribution the true figure is much smaller.

:::example Bounding a probability from the mean and variance
The number of customers entering a shop each day has mean $50$ and standard deviation $5$, with unknown distribution. Estimate the probability that a day's customers number between $40$ and $60$.

**Solution.** By Chebyshev with $\varepsilon=10$:
$$P\big(|X-50|<10\big)\geq1-\frac{25}{100}=0.75.$$
So the probability is at least $75\%$. If we also knew that $X$ is roughly normal, the true value would be about $P(|Z|<2)\approx0.954$. The Chebyshev bound is safe but cautious: it pays for knowing nothing about the shape of the distribution.
:::

## The law of large numbers

Let $X_1,X_2,\dots,X_n$ be independent and identically distributed with mean $\mu$ and variance $\sigma^2$. The average
$$\overline{X}_n=\frac{X_1+\dots+X_n}n$$
has $E\left(\overline{X}_n\right)=\mu$ and $V\left(\overline{X}_n\right)=\frac{\sigma^2}n$. Applying Chebyshev:
$$P\left(\left|\overline{X}_n-\mu\right|\geq\varepsilon\right)\leq\frac{\sigma^2}{n\varepsilon^2}\xrightarrow[n\to\infty]{}0.$$
This is the **law of large numbers**: for large $n$, the sample mean is close to the true mean with probability close to $1$. An important special case is **Bernoulli's theorem**: the relative frequency $f_n$ of an event in $n$ independent trials converges to its probability $p$. This is the basis of the statistical definition of probability from the first lesson.

Beware a common misunderstanding, the "gambler's fallacy": after ten tails in a row, the next toss is **not** more likely to be heads. The law of large numbers does not "make up" for the past; it simply makes those ten tosses negligible once divided by a very large $n$.

## The central limit theorem

**The central limit theorem.** If $X_1,\dots,X_n$ are independent and identically distributed with mean $\mu$ and finite variance $\sigma^2$, then for large enough $n$ (in practice usually $n\geq30$):
$$S_n=X_1+\dots+X_n\approx N\left(n\mu,\,n\sigma^2\right),\qquad\overline{X}_n\approx N\left(\mu,\,\frac{\sigma^2}n\right).$$
The astonishing part is that this holds **whatever** the distribution of each $X_i$: uniform, exponential, discrete or any odd shape. That is why the normal distribution is everywhere: heights, measurement errors and exam marks are all the accumulated result of many small factors.

The normal approximation to the binomial from the previous lesson (the De Moivre–Laplace theorem) is just a special case: the number of successes is a sum of $n$ variables taking only the values $0$ and $1$.

:::graph The central limit theorem: the density of the average of $n$ uniform variables on $[0, 1]$ narrows and becomes bell-shaped as $n$ grows
alt: Three bell-shaped curves centred at 0.5; the dashed wide low curve is for n equal to 3, the taller solid curve for n equal to 12, and the tallest narrowest for n equal to 48
x: 0..1
y: 0..10
plot: exp(-(x-0.5)^2/(2/36))/sqrt(2*3.14159/36) ; 0..1 ; dashed
plot: exp(-(x-0.5)^2/(2/144))/sqrt(2*3.14159/144) ; 0..1
plot: exp(-(x-0.5)^2/(2/576))/sqrt(2*3.14159/576) ; 0..1
:::

:::example Will the lift be overloaded
A lift can carry at most $1000$ kg. The mass of each passenger has mean $75$ kg and standard deviation $10$ kg, independently. Twelve people get in. Approximate the probability that the lift is overloaded.

**Solution.** The total mass $S$ has mean $12\cdot75=900$ kg and variance $12\cdot100=1200$, so standard deviation $\sqrt{1200}\approx34.6$ kg. By the central limit theorem,
$$P(S>1000)\approx1-\Phi\left(\frac{1000-900}{34.6}\right)=1-\Phi(2.89)\approx0.002.$$
So the probability of overload is only about $0.2\%$. With $12$ people the normal approximation is already good, because body mass is itself close to normal; for very skewed variables a larger $n$ is needed.
:::

:::example How many coin tosses are needed
We want the proportion of heads to be within $0.05$ of $0.5$ with probability at least $0.95$. How many tosses are needed? Solve with Chebyshev's inequality, then with the central limit theorem.

**Solution.** The proportion $f_n$ has mean $0.5$ and variance $\frac{0.25}n$.

*Chebyshev:* we need $\frac{0.25}{n\cdot0.05^2}\leq0.05$, that is $n\geq2000$.

*Central limit theorem:* $f_n\approx N\left(0.5,\frac{0.25}n\right)$, so we need $1.96\cdot\frac{0.5}{\sqrt n}\leq0.05$, that is $\sqrt n\geq19.6$, $n\geq385$.

So Chebyshev asks for $2000$ tosses, while the central limit theorem needs only $385$. The gap shows how valuable it is to know the shape of the distribution. The number $385$ also explains why opinion polls typically ask a few hundred to a thousand people.
:::

## Common exam question types

Limit theorem questions nearly always share one script: many similar independent quantities are added or averaged, and the question asks for the probability that the total crosses a threshold. Your job is to get the mean and variance of the total right, then standardise.

| Type | How to spot it | What to do |
|---|---|---|
| A Chebyshev bound | "estimate the probability", no distribution given | $P(|X-EX|<\varepsilon)\geq1-\frac{V}{\varepsilon^2}$ |
| A Markov bound | a non-negative variable, only the mean known | $P(X\geq a)\leq\frac{EX}a$ |
| A sum of many variables | "total mass", "total claims" | $S\approx N\left(n\mu,n\sigma^2\right)$ |
| A sample mean | "the average of $n$ items" | $\overline{X}\approx N\left(\mu,\frac{\sigma^2}n\right)$ |
| Finding the sample size | "at least how many trials", "how many items" | solve $z\frac\sigma{\sqrt n}\leq\varepsilon$ |
| Many successes | large $n$, binomial | De Moivre–Laplace, possibly with continuity correction |

:::example The average volume of water bottles (exam style)
Each bottle from a filling line has mean volume $500$ ml and standard deviation $4$ ml. A random sample of $100$ bottles is checked. Approximate the probability that the sample's average volume is below $499$ ml.

**Solution.** $\overline{X}\approx N\left(500,\frac{16}{100}\right)$, with standard deviation $0.4$ ml. Hence
$$P\left(\overline{X}<499\right)\approx\Phi\left(\frac{499-500}{0.4}\right)=\Phi(-2.5)\approx0.006.$$
So the probability is only about $0.6\%$. If a check really found an average below $499$ ml, the line would almost certainly be faulty: that is the idea of hypothesis testing in the final lesson.
:::

:::example Can the insurance fund pay out (exam style)
An insurer has $10\,000$ policies, each paying a premium of $1$ million dong a year. The claim on each policy in a year is a random variable with mean $0.6$ million dong and standard deviation $20$ million dong, independently. Approximate the probability that total claims exceed total premiums.

**Solution.** Total claims $S$ have mean $10\,000\cdot0.6=6000$ million dong and standard deviation $\sqrt{10\,000}\cdot20=2000$ million dong. Total premiums are $10\,000$ million dong. Hence
$$P(S>10\,000)\approx1-\Phi\left(\frac{10\,000-6000}{2000}\right)=1-\Phi(2)\approx0.023.$$
So the company makes a loss in about $2.3\%$ of years. Although each policy is very uncertain (its standard deviation is over $30$ times its mean), pooling $10\,000$ policies makes the company's risk small and calculable.
:::

## Key terms

:::terms
- Markov's inequality | bất đẳng thức Markov
- Chebyshev's inequality | bất đẳng thức Chebyshev
- law of large numbers | luật số lớn
- Bernoulli's theorem | định lí Bernoulli
- central limit theorem | định lí giới hạn trung tâm
- sample mean | trung bình mẫu
- sample size | cỡ mẫu
- gambler's fallacy | ngụy biện con bạc
:::

## Summary

- Markov: $P(X\geq a)\leq\frac{EX}a$ ($X\geq0$). Chebyshev: $P(|X-EX|\geq\varepsilon)\leq\frac{V}{\varepsilon^2}$.
- $E\left(\overline{X}\right)=\mu$, $V\left(\overline{X}\right)=\frac{\sigma^2}n$; law of large numbers: $\overline{X}_n\to\mu$.
- Central limit theorem: $S_n\approx N\left(n\mu,n\sigma^2\right)$, $\overline{X}_n\approx N\left(\mu,\frac{\sigma^2}n\right)$, whatever the original distribution.
- Sample size: $n\geq\left(\frac{z\sigma}\varepsilon\right)^2$.

## Practice

In each problem, write a separate line with the mean and variance of the **total** (or average) before standardising. Most mistakes come from multiplying the standard deviation by $n$ instead of by $\sqrt n$.

:::exercise
A random variable $X$ has $E(X)=10$ and $V(X)=4$. Use Chebyshev's inequality to bound $P\big(|X-10|\geq5\big)$.

::hint
**What you need:** $P(|X-EX|\geq\varepsilon)\leq\frac V{\varepsilon^2}$.

**Steps:**
1. $\varepsilon=5$.
2. Substitute.

::solution
$P\big(|X-10|\geq5\big)\leq\frac4{25}=0.16$.

**Answer.** At most $0.16$.
:::

:::exercise
The time to complete a procedure (minutes) is a non-negative variable with mean $6$. Use Markov's inequality to bound the probability that it takes at least $30$ minutes.

::hint
**What you need:** Markov needs only $X\geq0$ and the mean.

**Steps:**
1. $a=30$.
2. $P(X\geq30)\leq\frac6{30}$.

::solution
$P(X\geq30)\leq0.2$.

**Answer.** At most $0.2$.
:::

:::exercise
In $1000$ independent trials an event $A$ occurs each time with unknown probability $p$. Using Chebyshev, show that the relative frequency $f$ differs from $p$ by more than $0.05$ with probability at most $0.1$.

::hint
**What you need:** $V(f)=\frac{pq}n\leq\frac{1}{4n}$ because $pq\leq\frac14$.

**Steps:**
1. $P(|f-p|\geq0.05)\leq\frac{pq}{1000\cdot0.0025}$.
2. Use $pq\leq\frac14$.

::solution
$$P(|f-p|\geq0.05)\leq\frac{pq}{2.5}\leq\frac{0.25}{2.5}=0.1.$$
The bound holds for every $p$, so it can be used even when $p$ is unknown.

**Answer.** Proved.
:::

:::exercise
Fifty fair dice are rolled. Approximate the probability that the total exceeds $190$.

::hint
**What you need:** one die has mean $3.5$ and variance $\frac{35}{12}$.

**Steps:**
1. The total has mean $175$, variance $50\cdot\frac{35}{12}$, standard deviation about $12.08$.
2. Standardise.

::solution
$$P(S>190)\approx1-\Phi\left(\frac{190-175}{12.08}\right)=1-\Phi(1.24)\approx0.11.$$
With a continuity correction (using $190.5$), we get about $0.10$.

**Answer.** About $0.11$.
:::

:::exercise
A population has standard deviation $12$. A sample of $36$ is taken. Approximate the probability that the sample mean is within $3$ of the population mean.

::hint
**What you need:** $\overline{X}\approx N\left(\mu,\frac{144}{36}\right)$, standard deviation $2$.

**Steps:**
1. Standardise $\varepsilon=3$ to $z=1.5$.
2. $P=2\Phi(1.5)-1$.

::solution
$P\left(\left|\overline{X}-\mu\right|<3\right)\approx2\Phi(1.5)-1=2\cdot0.9332-1\approx0.866$.

**Answer.** About $0.866$.
:::

:::exercise
A quantity has standard deviation $5$. At least how large a sample is needed for the sample mean to be within $1$ of the true mean with probability $0.95$?

::hint
**What you need:** require $1.96\cdot\frac5{\sqrt n}\leq1$.

**Steps:**
1. $\sqrt n\geq9.8$.
2. Round up.

::solution
$n\geq9.8^2=96.04$, so at least $97$ items are needed.

**Answer.** $97$.
:::

:::exercise
A fair coin is tossed $1000$ times. Approximate the probability that the number of heads is between $480$ and $520$.

::hint
**What you need:** De Moivre–Laplace: $X\approx N(500, 250)$; continuity correction.

**Steps:**
1. $\sigma=\sqrt{250}\approx15.81$.
2. $P\approx2\Phi\left(\frac{20.5}{15.81}\right)-1$.

::solution
$$P(480\leq X\leq520)\approx2\Phi(1.30)-1\approx0.81.$$
Even a band of $20$ either side of $500$ leaves about a $19\%$ chance of falling outside.

**Answer.** About $0.81$.
:::

:::exercise
A hundred real numbers are added, each rounded to the nearest whole number. Each rounding error is uniform on $[-0.5, 0.5]$, independently. Approximate the probability that the error in the total exceeds $5$ in absolute value.

::hint
**What you need:** a uniform distribution on an interval of length $1$ has variance $\frac1{12}$.

**Steps:**
1. The total error has mean $0$, variance $\frac{100}{12}$, standard deviation about $2.89$.
2. $P(|S|>5)\approx2\big(1-\Phi(1.73)\big)$.

::solution
$$P(|S|>5)\approx2\big(1-\Phi(1.73)\big)\approx0.083.$$
In the worst case the total error could reach $50$, but in practice the errors cancel, leaving only about an $8\%$ chance of exceeding $5$.

**Answer.** About $0.083$.
:::

:::exercise Applied
To test whether a die is fair, a student rolls it $600$ times and gets $120$ sixes. If the die is fair, approximate the probability of $120$ or more sixes. Should the student suspect the die?

::hint
**What you need:** for a fair die, the number of sixes $X\sim B\left(600,\frac16\right)\approx N(100, 83.3)$.

**Steps:**
1. $\sigma\approx9.13$.
2. $P(X\geq120)\approx1-\Phi\left(\frac{119.5-100}{9.13}\right)$.

::solution
$$P(X\geq120)\approx1-\Phi(2.14)\approx0.016.$$
For a fair die there is only about a $1.6\%$ chance of $120$ or more sixes. Such a rare result is a reasonable ground to suspect that the die favours six. This is exactly the reasoning of hypothesis testing, which you will meet in the final lesson.

**Answer.** About $0.016$; the die is suspect.
:::

:::exercise Challenge
Prove Markov's inequality for a continuous variable $X\geq0$ with density $f$, then deduce Chebyshev's inequality.

::hint
**What you need:** drop the part of the integral over $[0,a)$; apply Markov to $(X-EX)^2$.

**Steps:**
1. $E(X)=\int_0^\infty xf\geq\int_a^\infty xf\geq a\int_a^\infty f$.
2. Set $Y=(X-EX)^2\geq0$ and $a=\varepsilon^2$.

::solution
$$E(X)=\int_0^{+\infty}xf(x)\,dx\geq\int_a^{+\infty}xf(x)\,dx\geq a\int_a^{+\infty}f(x)\,dx=aP(X\geq a).$$
Dividing by $a$ gives Markov. Applying it to $Y=(X-EX)^2$ with $a=\varepsilon^2$:
$$P\big(|X-EX|\geq\varepsilon\big)=P\left(Y\geq\varepsilon^2\right)\leq\frac{E(Y)}{\varepsilon^2}=\frac{V(X)}{\varepsilon^2}.$$

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
$X_1,\dots,X_n$ are independent with common variance $\sigma^2$. The variance of their average $\overline{X}$ is
A. $\dfrac{\sigma^2}n$.
B. $n\sigma^2$.
C. $\sigma^2$.
D. $\dfrac\sigma{\sqrt n}$.
::key A
$V\left(\overline{X}\right)=\frac1{n^2}\cdot n\sigma^2=\frac{\sigma^2}n$.

::mc TH
By Chebyshev's inequality, the probability that a variable is $3$ or more standard deviations from its mean is at most
A. $\dfrac13$.
B. $\dfrac19$.
C. $0.003$.
D. $\dfrac16$.
::key B
$\varepsilon=3\sigma$ gives the bound $\frac{\sigma^2}{9\sigma^2}=\frac19$.

::mc TH
The sum of $25$ independent variables, each with mean $4$ and standard deviation $2$, has standard deviation
A. $50$.
B. $100$.
C. $10$.
D. $2$.
::key C
The variance of the sum is $25\cdot4=100$, so the standard deviation is $10$.

::mc VD
After $10$ tails in a row with a fair coin, the probability that toss $11$ is heads is
A. more than $0.5$, by the law of large numbers.
B. less than $0.5$, because tails is on a streak.
C. impossible to determine.
D. exactly $0.5$.
::key D
The tosses are independent; the law of large numbers does not "make up" for earlier tosses.

::tf NB TH TH VD
Each bag of sweets has mean mass $100$ g and standard deviation $3$ g, independently. A carton holds $36$ bags. Decide whether each statement is true or false:
a) The mass of sweets in the carton has mean $3600$ g.
b) The mass of sweets in the carton has standard deviation $108$ g.
c) The average mass per bag in the carton has standard deviation $0.5$ g.
d) The probability that the average mass per bag in the carton is under $99$ g is about $2.3\%$.
::key T F T T
a) True. b) False: $\sqrt{36}\cdot3=18$ g. c) True: $\frac3{\sqrt{36}}$. d) True: $\Phi(-2)\approx0.023$.

::sa TH
$X\geq0$ has mean $5$. By Markov's inequality, $P(X\geq20)$ is at most what?
::key 0.25
$\frac5{20}=0.25$.

::sa VD
At least how many people must be surveyed for an estimated proportion to be within $0.03$ of the true proportion with probability $0.95$, in the worst case $p=0.5$?
::key 1068
$1.96\cdot\frac{0.5}{\sqrt n}\leq0.03$ gives $n\geq1067.1$, so $1068$ people are needed.
:::
