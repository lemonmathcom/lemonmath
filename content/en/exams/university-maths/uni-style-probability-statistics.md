---
title: "Multiple-choice practice: Probability and statistics"
description: A 15-question, 30-minute paper with multiple-choice and fill-in questions: conditional probability, Bayes, binomial, Poisson, normal, estimation, testing.
minutes: 30
type: test
---

Probability and statistics is taken by engineering and economics students alike, and more and more universities set part of the exam as multiple choice. In that format there is no room to show your reasoning: choose the wrong formula and the whole question is lost. This paper trains you to pick the right formula on the first reading.

There are 15 questions to answer in 30 minutes, in the same style as [Computer-based multiple-choice practice: Calculus 1](lesson:uni-style-tech-calculus-1). Lemonmath wrote the paper; it is not a real exam from any university. For the written part of this course, practise with the [Probability and statistics end-of-term practice paper](lesson:uni-probability-statistics-final).

## How to take this paper

| | Questions 1–15 |
|---|---|
| Time | 30 minutes |
| Question types | 12 single-answer multiple choice, 3 fill-in answers |
| Calculator | allowed |
| Tables | use $\Phi(1.96) = 0.975$ and $\Phi(2) = 0.9772$, where $\Phi$ is the standard normal distribution function |

1. Set a 30-minute timer, work straight through, then submit to see your score.
2. Before you calculate, name the event or random variable in one short sentence on scrap paper. Most mistakes in this course come from not being clear what you are finding the probability of.
3. For fill-in answers, write decimals with a point, for example $0.54$.

## The paper

:::quiz test
::mc NB
Given $P(A) = 0.5$, $P(B) = 0.4$ and $P(AB) = 0.2$, the probability $P(A + B)$ is
A. $0.9$
B. $0.7$
C. $0.2$
D. $0.5$
::key B
The addition rule: $P(A + B) = P(A) + P(B) - P(AB) = 0.5 + 0.4 - 0.2 = 0.7$.

::sa TH
Two shooters each fire one shot independently, hitting the target with probabilities $0.3$ and $0.6$. Find the probability that exactly one of them hits.
::key 0.54
Exactly one hit means "shooter 1 hits and shooter 2 misses" or "shooter 1 misses and shooter 2 hits", two mutually exclusive cases: $0.3 \cdot 0.4 + 0.7 \cdot 0.6 = 0.12 + 0.42 = 0.54$.

::mc VD
Machine I makes $60\%$ of a workshop's products with a $2\%$ defect rate, and machine II makes $40\%$ with a $5\%$ defect rate. A product chosen at random is defective. The probability that it came from machine II is
A. $0.4$
B. $0.05$
C. $0.032$
D. $0.625$
::key D
Total probability: $P(F) = 0.6 \cdot 0.02 + 0.4 \cdot 0.05 = 0.032$. By Bayes, $P(\text{II} \mid F) = \dfrac{0.4 \cdot 0.05}{0.032} = 0.625$. Machine II makes fewer products but most of the defects.

::mc TH
A box holds $5$ red and $3$ blue balls. Two balls are drawn at once. The probability that both are red is
A. $\dfrac{5}{14}$
B. $\dfrac{25}{64}$
C. $\dfrac{5}{8}$
D. $\dfrac{3}{14}$
::key A
$P = \dfrac{\binom{5}{2}}{\binom{8}{2}} = \dfrac{10}{28} = \dfrac{5}{14}$. The option $\dfrac{25}{64}$ is the answer for drawing with replacement.

::sa TH
A random variable $X$ has $P(X = 0) = 0.2$, $P(X = 1) = 0.5$, $P(X = 2) = 0.3$. Find the variance $V(X)$.
::key 0.49
$E(X) = 0.5 + 0.6 = 1.1$ and $E(X^2) = 0.5 + 1.2 = 1.7$. So $V(X) = E(X^2) - [E(X)]^2 = 1.7 - 1.21 = 0.49$.

::mc NB
Let $X \sim B(10,\ 0.2)$. The mean and variance of $X$ are
A. $2$ and $2$
B. $0.2$ and $0.16$
C. $2$ and $1.6$
D. $10$ and $1.6$
::key C
For a binomial distribution, $E(X) = np = 2$ and $V(X) = np(1 - p) = 10 \cdot 0.2 \cdot 0.8 = 1.6$.

::mc TH
The number of calls reaching a switchboard in one minute has a Poisson distribution with mean $2$. The probability of no calls in a minute is about
A. $0.2707$
B. $0.1353$
C. $0.5$
D. $0$
::key B
$P(X = 0) = e^{-\lambda}\dfrac{\lambda^0}{0!} = e^{-2} \approx 0.1353$. The option $0.2707 = 2e^{-2}$ is $P(X = 1)$.

::mc TH
A random variable $X$ has density $f(x) = kx^2$ for $x \in [0, 3]$ and $f(x) = 0$ elsewhere. The constant $k$ is
A. $\dfrac{1}{9}$
B. $\dfrac{1}{3}$
C. $9$
D. $\dfrac{1}{27}$
::key A
The condition $\displaystyle\int_0^3 kx^2\,dx = 9k = 1$ gives $k = \dfrac{1}{9}$.

::mc TH
A customer's waiting time (minutes) is exponentially distributed with mean $4$ minutes. The probability of waiting more than $4$ minutes is about
A. $0.5$
B. $0.6321$
C. $0.25$
D. $0.3679$
::key D
A mean of $4$ gives $\lambda = \dfrac{1}{4}$, and $P(X > 4) = e^{-4\lambda} = e^{-1} \approx 0.3679$. For an exponential distribution, the chance of exceeding the mean is always $e^{-1}$, not $0.5$.

::mc TH
Let $X \sim N(50,\ 4^2)$. The probability $P(X < 58)$ is about
A. $0.9545$
B. $0.5$
C. $0.9772$
D. $0.975$
::key C
Standardise: $P(X < 58) = \Phi\left(\dfrac{58 - 50}{4}\right) = \Phi(2) \approx 0.9772$.

::sa TH
Independent random variables $X, Y$ have $V(X) = 1$ and $V(Y) = 2$. Find $V(2X - 3Y + 1)$.
::key 22
For independent $X, Y$: $V(2X - 3Y + 1) = 4V(X) + 9V(Y) = 4 + 18 = 22$. The constant $1$ does not change the variance, and the minus sign does not make it smaller.

::mc VD
A random sample of size $n = 100$ is taken from a population with standard deviation $\sigma = 10$. By the central limit theorem, the probability that the sample mean $\overline{X}$ is within $2$ of the population mean is about
A. $0.9545$
B. $0.9772$
C. $0.6827$
D. $0.1587$
::key A
$\overline{X}$ is approximately normal with standard deviation $\dfrac{\sigma}{\sqrt{n}} = 1$. So $P(|\overline{X} - \mu| < 2) \approx 2\Phi(2) - 1 = 0.9545$.

::mc TH
A sample of size $n = 36$ has mean $\overline{x} = 20$ and sample standard deviation $s = 3$. The $95\%$ confidence interval for the population mean (using the normal distribution because the sample is large) is
A. $(19.5,\ 20.5)$
B. $(19.02,\ 20.98)$
C. $(14.12,\ 25.88)$
D. $(19.18,\ 20.82)$
::key B
The margin of error is $\varepsilon = 1.96 \cdot \dfrac{s}{\sqrt{n}} = 1.96 \cdot 0.5 = 0.98$, so the interval is $(19.02,\ 20.98)$. Option C forgets to divide by $\sqrt{n}$.

::mc VD
Test $H_0: \mu = 50$ against $H_1: \mu \ne 50$, with $\sigma = 5$ known, a sample of size $n = 25$ with $\overline{x} = 52$, at the $5\%$ significance level. Which conclusion is correct?
A. Accept $H_0$ because $52$ is close to $50$
B. Accept $H_0$ because the test statistic is $0.4$
C. Reject $H_0$ because the test statistic is $0.4$
D. Reject $H_0$ because the test statistic is $2 > 1.96$
::key D
The test statistic is $z = \dfrac{\overline{x} - \mu_0}{\sigma/\sqrt{n}} = \dfrac{2}{1} = 2$. Since $|z| > 1.96$, we reject $H_0$. Option B forgets the $\sqrt{n}$ in the denominator.

::mc TH
Random variables $X, Y$ have $E(X) = E(Y) = 2$, $V(X) = V(Y) = 2$ and $E(XY) = 5$. The correlation coefficient of $X$ and $Y$ is
A. $1$
B. $2.5$
C. $0.5$
D. $0$
::key C
$\operatorname{cov}(X, Y) = E(XY) - E(X)E(Y) = 5 - 4 = 1$, so $\rho = \dfrac{\operatorname{cov}(X, Y)}{\sqrt{V(X)V(Y)}} = \dfrac{1}{2} = 0.5$.
:::

## After marking

For each question you got wrong, review that lesson and redo the question a day later.

- Questions 1, 2, 4: Review: [Events and probability](lesson:uni-prob-events)
- Question 3: Review: [Conditional probability and Bayes' formula](lesson:uni-prob-conditional-bayes)
- Questions 5, 11: Review: [Discrete random variables](lesson:uni-prob-discrete-rv)
- Questions 6, 7, 10: Review: [Common probability distributions](lesson:uni-prob-distributions)
- Questions 8, 9: Review: [Continuous random variables](lesson:uni-prob-continuous-rv)
- Question 12: Review: [The law of large numbers and the central limit theorem](lesson:uni-prob-clt)
- Question 13: Review: [Samples and parameter estimation](lesson:uni-stat-estimation)
- Question 14: Review: [Hypothesis testing](lesson:uni-stat-testing)
- Question 15: Review: [Two-dimensional random variables](lesson:uni-prob-2d-rv)

The distractors that catch people most often in this paper are drawing with replacement instead of without (question 4), forgetting to divide by $\sqrt{n}$ (questions 13 and 14), and thinking the variance of a difference is smaller than each variance (question 11). If you fell for one of them, the [Probability and statistics formula sheet](lesson:uni-probability-statistics-formula-sheet) has every formula you need to check against.
