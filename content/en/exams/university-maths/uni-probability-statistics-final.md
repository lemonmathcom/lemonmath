---
title: Probability and statistics end-of-term practice paper
description: A 120-minute written paper with 11 questions covering conditional probability, Bayes, random variables, distributions, limit theorems, estimation and testing.
minutes: 120
type: exam
---

This paper simulates an end-of-term Probability and Statistics exam at engineering and economics universities: all written answers, $11$ questions, $120$ minutes, with tables of the normal and Student distributions allowed but no other materials. The questions follow the order of the course, from basic probability to hypothesis testing. Time yourself, do the whole paper on paper as in a real exam, and only then open the hints and solutions to mark it.

In this subject marks are given step by step, so a complete solution (naming the events, stating the formula, substituting, concluding in words) matters more than a bare correct number. For any question you get wrong, follow the "Review" link at the end of the solution to go back to the right lesson.

## Part 1. Probability

:::exercise
Two marksmen each fire one shot at a target, independently. The first hits with probability $0.8$, the second with probability $0.7$. Find the probability that: a) exactly one shot hits; b) the target is hit.

::hint
**What you need:** independent events; "at least one" uses the complement.

**Steps:**
1. Let $A_1$, $A_2$ be the events that the first and second marksman hit.
2. "Exactly one" is $A_1\overline{A_2}+\overline{A_1}A_2$, two mutually exclusive events.

::solution
a) $P=0.8\cdot0.3+0.2\cdot0.7=0.24+0.14=0.38$.

b) The target is hit when at least one shot hits: $P=1-P\left(\overline{A_1}\,\overline{A_2}\right)=1-0.2\cdot0.3=0.94$.

**Answer.** a) $0.38$; b) $0.94$. Review: [Events and probability](lesson:uni-prob-events).
:::

:::exercise
A factory has three machines making $50\%$, $30\%$ and $20\%$ of all products, with defect rates $2\%$, $3\%$ and $5\%$ respectively. One product is chosen at random. a) Find the probability that it is defective. b) Given that it is defective, find the probability that it was made by the third machine.

::hint
**What you need:** the law of total probability and Bayes' formula.

**Steps:**
1. Complete system $H_1$, $H_2$, $H_3$: the product comes from machine $1$, $2$, $3$.
2. $P(H_3\mid A)=\frac{P(H_3)P(A\mid H_3)}{P(A)}$.

::solution
a) $P(A)=0.5\cdot0.02+0.3\cdot0.03+0.2\cdot0.05=0.01+0.009+0.01=0.029$.

b) $P(H_3\mid A)=\frac{0.01}{0.029}\approx0.345$.

The third machine makes only $20\%$ of the products but accounts for about $34.5\%$ of the defects, because its defect rate is the highest.

**Answer.** a) $0.029$; b) about $0.345$. Review: [Conditional probability and Bayes' formula](lesson:uni-prob-conditional-bayes).
:::

:::exercise
A fair die is rolled $5$ times. Find the probability that a six appears exactly $2$ times, and the probability that it appears at least once.

::hint
**What you need:** Bernoulli's formula $C_n^kp^kq^{n-k}$.

**Steps:**
1. $n=5$, $p=\frac16$.
2. "At least once" $=1-\left(\frac56\right)^5$.

::solution
$P(X=2)=C_5^2\left(\frac16\right)^2\left(\frac56\right)^3=10\cdot\frac{125}{7776}\approx0.161$.

$P(X\geq1)=1-\left(\frac56\right)^5\approx1-0.402=0.598$.

**Answer.** About $0.161$ and $0.598$. Review: [Common probability distributions](lesson:uni-prob-distributions).
:::

## Part 2. Random variables

:::exercise
The number of defective items $X$ in a batch has the distribution

| $X$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $P$ | $0.1$ | $0.3$ | $0.4$ | $0.2$ |

Find $E(X)$, $V(X)$, $\sigma(X)$ and $P(X\geq2)$.

::hint
**What you need:** $E(X)=\sum x_ip_i$, $V(X)=E\left(X^2\right)-E(X)^2$.

**Steps:**
1. $E(X)$ and $E\left(X^2\right)$.
2. Subtract to get the variance.

::solution
$E(X)=0+0.3+0.8+0.6=1.7$; $E\left(X^2\right)=0+0.3+1.6+1.8=3.7$. So $V(X)=3.7-2.89=0.81$, $\sigma(X)=0.9$, and $P(X\geq2)=0.4+0.2=0.6$.

**Answer.** $E(X)=1.7$; $V(X)=0.81$; $\sigma=0.9$; $P(X\geq2)=0.6$. Review: [Discrete random variables](lesson:uni-prob-discrete-rv).
:::

:::exercise
A continuous random variable $X$ has density $f(x)=kx^2$ for $0\leq x\leq3$ and $f(x)=0$ elsewhere. Find $k$, $P(1<X<2)$, $E(X)$ and the median of $X$.

::hint
**What you need:** $\int f=1$; the median $m$ satisfies $F(m)=\frac12$.

**Steps:**
1. $\int_0^3kx^2\,dx=9k=1$.
2. $F(x)=\frac{x^3}{27}$ on $[0, 3]$.

::solution
$k=\frac19$. $P(1<X<2)=\frac{8-1}{27}=\frac7{27}\approx0.259$. $E(X)=\int_0^3\frac{x^3}9\,dx=\frac{81}{36}=\frac94$. Median: $\frac{m^3}{27}=\frac12$, so $m=\frac3{\sqrt[3]2}\approx2.38$.

The median is larger than the mean $2.25$, because the distribution leans towards large values.

**Answer.** $k=\frac19$; $\frac7{27}$; $E(X)=\frac94$; $m\approx2.38$. Review: [Continuous random variables](lesson:uni-prob-continuous-rv).
:::

:::exercise
The height of male students is normally distributed $N\left(165, 6^2\right)$ (cm). Find the proportion of students taller than $174$ cm, and the proportion between $159$ cm and $177$ cm. Use $\Phi(1)=0.8413$, $\Phi(1.5)=0.9332$, $\Phi(2)=0.9772$.

::hint
**What you need:** standardise with $Z=\frac{X-\mu}\sigma$.

**Steps:**
1. $174$ corresponds to $z=1.5$.
2. $159$ and $177$ correspond to $z=-1$ and $z=2$.

::solution
$P(X>174)=1-\Phi(1.5)=0.0668$, about $6.7\%$.

$P(159<X<177)=\Phi(2)-\Phi(-1)=0.9772-0.1587=0.8185$, about $81.9\%$.

**Answer.** About $6.7\%$ and $81.9\%$. Review: [Common probability distributions](lesson:uni-prob-distributions).
:::

:::exercise
The number of calls to a switchboard in one minute has a Poisson distribution with mean $3$. Find the probability that in one minute there are: a) no calls; b) at least $2$ calls.

::hint
**What you need:** $P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$ with $\lambda=3$.

**Steps:**
1. $P(X=0)=e^{-3}$.
2. $P(X\geq2)=1-P(X=0)-P(X=1)$.

::solution
a) $P(X=0)=e^{-3}\approx0.050$. b) $P(X\geq2)=1-e^{-3}(1+3)=1-4e^{-3}\approx0.801$.

**Answer.** a) About $0.050$; b) about $0.801$. Review: [Common probability distributions](lesson:uni-prob-distributions).
:::

:::exercise
The joint distribution of $(X,Y)$ is:

| | $Y=0$ | $Y=1$ | $Y=2$ |
|---|---|---|---|
| $X=0$ | $0.1$ | $0.2$ | $0.1$ |
| $X=1$ | $0.2$ | $0.3$ | $0.1$ |

Find the marginal distributions, compute $\operatorname{cov}(X,Y)$, and decide whether $X$ and $Y$ are independent.

::hint
**What you need:** $\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)$.

**Steps:**
1. Add along rows and columns for the marginals.
2. $E(XY)$ only needs the cells with $x\neq0$, $y\neq0$.

::solution
Marginal of $X$: $P(X=0)=0.4$, $P(X=1)=0.6$. Marginal of $Y$: $0.3$, $0.5$, $0.2$. We have $E(X)=0.6$, $E(Y)=0.5+0.4=0.9$, $E(XY)=1\cdot1\cdot0.3+1\cdot2\cdot0.1=0.5$. So $\operatorname{cov}(X,Y)=0.5-0.54=-0.04$.

$X$ and $Y$ are not independent, since for example $P(X=0,Y=0)=0.1\neq0.4\cdot0.3=0.12$ (a non-zero covariance is also enough to conclude this).

**Answer.** $\operatorname{cov}(X,Y)=-0.04$; not independent. Review: [Two-dimensional random variables](lesson:uni-prob-2d-rv).
:::

## Part 3. Statistics

:::exercise Applied
A batch contains $100$ light bulbs, each failing independently with probability $0.1$ in the first year. Using the normal approximation with the continuity correction, find the probability that no more than $15$ bulbs fail in the first year. Use $\Phi(1.83)\approx0.9664$.

::hint
**What you need:** $B(n, p)\approx N(np, npq)$; $P(X\leq15)\approx\Phi\left(\frac{15.5-np}{\sqrt{npq}}\right)$.

**Steps:**
1. $np=10$, $npq=9$, $\sigma=3$.
2. $z=\frac{15.5-10}3\approx1.83$.

::solution
$P(X\leq15)\approx\Phi(1.83)\approx0.966$.

So if a supplier promises "no more than $15$ failures per hundred bulbs", the promise holds for about $96.6\%$ of batches.

**Answer.** About $0.966$. Review: [The law of large numbers and the central limit theorem](lesson:uni-prob-clt).
:::

:::exercise
a) Weighing $36$ packets gives a mean weight of $50$ g and a sample standard deviation of $6$ g. Find a $95\%$ confidence interval for the mean weight. b) In a survey of $400$ people, $80$ use a product. Find a $95\%$ confidence interval for the proportion of users.

::hint
**What you need:** $\overline x\pm1.96\frac s{\sqrt n}$; $f\pm1.96\sqrt{\frac{f(1-f)}n}$.

**Steps:**
1. a) $\frac s{\sqrt n}=1$.
2. b) $f=0.2$, $\sqrt{\frac{0.16}{400}}=0.02$.

::solution
a) $50\pm1.96$, that is, $(48.04, 51.96)$ grams.

b) $0.2\pm1.96\cdot0.02=0.2\pm0.0392$, that is, $(0.1608, 0.2392)$, roughly $16\%$ to $24\%$.

**Answer.** a) $(48.04, 51.96)$; b) $(0.1608, 0.2392)$. Review: [Samples and parameter estimation](lesson:uni-stat-estimation).
:::

:::exercise
A task used to take $20$ minutes on average. After a process improvement, $25$ measurements give a mean of $21.2$ minutes and a sample standard deviation of $3$ minutes. Assume times are normally distributed. At the $5\%$ level, has the mean time changed? Use $t_{0.025}(24)=2.064$.

::hint
**What you need:** small sample, $\sigma$ unknown: $t=\frac{\overline x-\mu_0}{s/\sqrt n}$; "changed" means a two-sided test.

**Steps:**
1. $H_0:\mu=20$, $H_1:\mu\neq20$.
2. $\frac s{\sqrt n}=0.6$.

::solution
$t=\frac{1.2}{0.6}=2$. Since $\lvert t\rvert=2<2.064$, there is not enough evidence to reject $H_0$ at the $5\%$ level: the data do not show that the mean time has changed.

The result is close to the threshold; with a slightly larger sample and the same difference, the conclusion might be different.

**Answer.** Not enough evidence that the time has changed. Review: [Hypothesis testing](lesson:uni-stat-testing).
:::

## After marking

In Probability and Statistics, one mistake in defining the events at the start can spoil a whole solution. When marking, check each step: did you name the events, did you say why you used that distribution, did you write the conclusion in words? For mistakes with formulas, re-read the [Probability and statistics formula sheet](lesson:uni-probability-statistics-formula-sheet). After a few days, redo the questions you got wrong without looking at the solutions.
