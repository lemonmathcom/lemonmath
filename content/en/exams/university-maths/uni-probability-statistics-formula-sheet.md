---
title: Probability and statistics, formula sheet
description: The formulas you need for Probability and Statistics on one page: probability, random variables, distributions, limit theorems, estimation and testing.
minutes: 15
type: pack
---

This page gathers the most important formulas of the Probability and Statistics course, in the same order as the lessons. Most end-of-term papers let you bring tables of the normal and Student distributions but not formulas, so what follows is what you need to know by heart.

When revising, pay attention to the "when to use" column in the distribution and testing tables: recognising the right type of question matters as much as remembering the formula. At the end of the page there is a table of common critical values for quick reference.

## Events and probability

- $P(A+B)=P(A)+P(B)-P(AB)$; $P\left(\overline A\right)=1-P(A)$.
- Classical: $P(A)=\dfrac{\text{favourable outcomes}}{\text{equally likely outcomes}}$; geometric: a ratio of measures (lengths, areas).
- "At least one": $P=1-P(\text{none})$.

## Conditional probability and Bayes

- $P(A\mid B)=\dfrac{P(AB)}{P(B)}$; $P(AB)=P(B)P(A\mid B)$.
- $A$ and $B$ are independent if and only if $P(AB)=P(A)P(B)$.
- Total probability: $P(A)=\sum P(H_i)P(A\mid H_i)$ for a complete system $\{H_i\}$.
- Bayes: $P(H_k\mid A)=\dfrac{P(H_k)P(A\mid H_k)}{P(A)}$.
- Bernoulli: $n$ independent trials, $P(\text{exactly }k\text{ successes})=C_n^kp^kq^{n-k}$.

## Random variables

| | Discrete | Continuous |
|---|---|---|
| Distribution | $p_i=P(X=x_i)$, $\sum p_i=1$ | $f(x)\geq0$, $\int_{-\infty}^{+\infty}f=1$ |
| Distribution function | $F(x)=\sum_{x_i<x}p_i$ | $F(x)=\int_{-\infty}^xf(t)\,dt$, $F'=f$ |
| Expected value | $E(X)=\sum x_ip_i$ | $E(X)=\int xf(x)\,dx$ |
| $E\left(X^2\right)$ | $\sum x_i^2p_i$ | $\int x^2f(x)\,dx$ |

- $V(X)=E\left(X^2\right)-[E(X)]^2$, $\sigma=\sqrt{V(X)}$.
- $E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$.
- $X$, $Y$ independent: $E(XY)=E(X)E(Y)$, $V(X\pm Y)=V(X)+V(Y)$.
- Continuous: $P(a<X<b)=\int_a^bf=F(b)-F(a)$; median $m$: $F(m)=\frac12$.

## Common distributions

| Distribution | $P(X=k)$ or $f(x)$ | $E(X)$ | $V(X)$ | When to use |
|---|---|---|---|---|
| Binomial $B(n, p)$ | $C_n^kp^kq^{n-k}$ | $np$ | $npq$ | $n$ independent trials, same $p$ |
| Poisson $P(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | number of events in an interval |
| Hypergeometric | $\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}$ | $n\frac MN$ | | sampling without replacement |
| Uniform $U(a, b)$ | $\frac1{b-a}$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ | "at random in an interval" |
| Exponential $E(\lambda)$ | $\lambda e^{-\lambda x}$, $x>0$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ | waiting times, lifetimes |
| Normal $N\left(\mu, \sigma^2\right)$ | $\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | errors, heights, marks |

- Standardising: $P(a<X<b)=\Phi\left(\frac{b-\mu}\sigma\right)-\Phi\left(\frac{a-\mu}\sigma\right)$; $\Phi(-z)=1-\Phi(z)$.
- The $3\sigma$ rule: $P(\lvert X-\mu\rvert<3\sigma)\approx0.997$.
- Approximations: $B(n, p)\approx N(np, npq)$ when $np\geq5$, $nq\geq5$, with the continuity correction $\pm0.5$; $B(n, p)\approx P(np)$ when $n$ is large and $p$ small.

## Two-dimensional random variables

- Marginals: $P(X=x_i)=\sum_jp_{ij}$. Independent when $p_{ij}=P(X=x_i)P(Y=y_j)$ for all $i$, $j$.
- $\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)$; $\rho=\dfrac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1, 1]$.
- $V(X+Y)=V(X)+V(Y)+2\operatorname{cov}(X,Y)$.

## The law of large numbers and the central limit theorem

- Chebyshev: $P(\lvert X-\mu\rvert\geq\varepsilon)\leq\dfrac{\sigma^2}{\varepsilon^2}$.
- Sample mean: $E\left(\overline X\right)=\mu$, $V\left(\overline X\right)=\dfrac{\sigma^2}n$.
- Central limit theorem: for large $n$, $\overline X\approx N\left(\mu, \frac{\sigma^2}n\right)$ and the sum $S_n\approx N\left(n\mu, n\sigma^2\right)$.

## Estimation

- $\overline x=\frac1n\sum n_ix_i$, $s^2=\frac{n}{n-1}\left(\overline{x^2}-\overline x^2\right)$.
- Confidence interval for a mean, confidence level $1-\alpha$:
  $\sigma$ known or $n\geq30$: $\overline x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$; $\sigma$ unknown, $n<30$, normal population: $\overline x\pm t_{\alpha/2}(n-1)\dfrac{s}{\sqrt n}$.
- Confidence interval for a proportion: $f\pm z_{\alpha/2}\sqrt{\dfrac{f(1-f)}n}$.
- Sample size for an error of at most $\varepsilon$: $n\geq\left(\dfrac{z_{\alpha/2}\sigma}{\varepsilon}\right)^2$.

## Hypothesis testing

| Test | Test statistic | When to use |
|---|---|---|
| Mean, large sample | $z=\frac{\overline x-\mu_0}{s/\sqrt n}$ | $n\geq30$ or $\sigma$ known |
| Mean, small sample | $t=\frac{\overline x-\mu_0}{s/\sqrt n}$, $n-1$ degrees of freedom | $n<30$, normal population |
| Proportion | $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$ | large sample |
| Two means | $z=\frac{\overline x_1-\overline x_2}{\sqrt{s_1^2/n_1+s_2^2/n_2}}$ | two large samples |
| Two proportions | $z=\frac{f_1-f_2}{\sqrt{\bar f(1-\bar f)(1/n_1+1/n_2)}}$ | $\bar f=\frac{m_1+m_2}{n_1+n_2}$ |

- Two-sided: reject $H_0$ when $\lvert z\rvert>z_{\alpha/2}$. One-sided: $z>z_\alpha$ or $z<-z_\alpha$.
- Reject when the p-value $<\alpha$. Not rejecting means "not enough evidence", not "accept".

## Common critical values

| Level | $z_{\alpha/2}$ (two-sided) | $z_\alpha$ (one-sided) |
|---|---|---|
| $\alpha=0.10$ | $1.645$ | $1.28$ |
| $\alpha=0.05$ | $1.96$ | $1.645$ |
| $\alpha=0.01$ | $2.576$ | $2.33$ |

Common values of $\Phi$: $\Phi(1)=0.8413$, $\Phi(1.5)=0.9332$, $\Phi(2)=0.9772$, $\Phi(2.5)=0.9938$, $\Phi(3)=0.9987$.

## Quick self-check

:::quiz
::mc NB
For $X\sim B(10, 0.3)$, the variance $V(X)$ is
A. $3$.
B. $0.3$.
C. $2.1$.
D. $9$.
::key C
$npq=10\cdot0.3\cdot0.7=2.1$.

::mc TH
Three machines make $50\%$, $30\%$ and $20\%$ of the products, with defect rates $2\%$, $3\%$ and $5\%$. The probability that a randomly chosen product is defective is
A. $0.100$.
B. $0.029$.
C. $0.033$.
D. $0.050$.
::key B
$0.01+0.009+0.01=0.029$.

::mc TH
The $95\%$ confidence interval for a mean with $n=36$, $\overline x=50$, $s=6$ is
A. $(48.04, 51.96)$.
B. $(49, 51)$.
C. $(44, 56)$.
D. $(48.36, 51.64)$.
::key A
The margin is $1.96\cdot\frac6{\sqrt{36}}=1.96$.

::sa TH
A random variable $X$ has $E(X)=2$, $E\left(X^2\right)=5$. Find $V(2X+1)$.
::key 4
$V(X)=5-4=1$, $V(2X+1)=4V(X)=4$.

::sa VD
A two-sided test gives $z=2$. Find the p-value (to two decimal places), given $\Phi(2)=0.9772$.
::key 0.05
$2(1-0.9772)=0.0456\approx0.05$.
:::
