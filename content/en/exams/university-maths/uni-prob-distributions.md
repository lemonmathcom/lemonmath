---
title: Common probability distributions
description: The binomial, Poisson, hypergeometric, uniform, exponential and normal distributions; standardising, the 3-sigma rule, and approximating the binomial.
minutes: 60
---

:::goals
- Recognise the binomial, Poisson, hypergeometric, uniform, exponential and normal distributions from the description of a situation.
- Remember and use the mean and variance of each distribution without recomputing them.
- Standardise a normal variable and use the standard normal distribution function $\Phi$ to find probabilities and quantiles.
- Know when to approximate the binomial by the Poisson and when by the normal distribution.
:::

The last two lessons taught you to handle any random variable. The good news is that in practice most random variables belong to a few familiar "families". The number of defectives in a batch is almost always binomial, the number of calls to a call centre in a minute is usually Poisson, and heights, weights, measurement errors or exam marks are approximately normal.

Recognising the right family is half the solution: once you know which distribution $X$ has, the mean, the variance and every probability come with ready-made formulas. This lesson is the "collection" you will use for the rest of the course, above all the normal distribution, the foundation of the whole statistics part.

:::note This lesson in the syllabus
Matches the part on standard probability distributions in chapter 2 of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Binomial, Poisson and hypergeometric distributions

**The binomial distribution** $B(n,p)$: $X$ counts the successes in $n$ independent Bernoulli trials, each succeeding with probability $p$.
$$P(X=k)=C_n^kp^kq^{n-k},\qquad E(X)=np,\qquad V(X)=npq,\qquad q=1-p.$$

**The Poisson distribution** $\mathcal P(\lambda)$: $X$ counts how often a rare event occurs in a fixed stretch of time or space, when it occurs $\lambda$ times on average. Examples: calls in a minute, misprints on a page, accidents at a junction in a month.
$$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\quad k=0, 1, 2,\dots,\qquad E(X)=V(X)=\lambda.$$
When $n$ is large and $p$ small (typically $n\geq50$, $np\leq5$), $B(n,p)$ is well approximated by $\mathcal P(np)$.

**The hypergeometric distribution**: draw $n$ items without replacement from $N$ items, $M$ of which are "special"; $X$ counts the special items drawn.
$$P(X=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n},\qquad E(X)=n\frac MN.$$
The defectives example in the lesson on discrete random variables is hypergeometric. When $N$ is much larger than $n$, drawing with or without replacement makes little difference, and the hypergeometric is close to the binomial $B\left(n,\frac MN\right)$.

:::example The binomial distribution in quality control
A machine makes items with a $5\%$ defect rate, independently. Twenty items are taken. Find the probability of at most one defective, and the mean and variance of the number of defectives.

**Solution.** The number of defectives is $X\sim B(20, 0.05)$. Hence
$$P(X\leq1)=0.95^{20}+20\cdot0.05\cdot0.95^{19}\approx0.358+0.377=0.736.$$
$E(X)=20\cdot0.05=1$ and $V(X)=20\cdot0.05\cdot0.95=0.95$.

So about $73.6\%$ of samples contain at most one defective, and a sample contains $1$ defective on average.
:::

:::example Calls to a call centre
A call centre receives $3$ calls a minute on average. Assume the number of calls is Poisson. Find the probability of no calls in a minute, and of at least $2$ calls.

**Solution.** $X\sim\mathcal P(3)$. Then $P(X=0)=e^{-3}\approx0.050$. The complement of "at least two" is "none or one":
$$P(X\geq2)=1-e^{-3}\left(1+3\right)=1-4e^{-3}\approx0.801.$$
So the centre is completely idle in only about $5\%$ of minutes, while about $80\%$ of minutes bring two or more calls. Numbers like these help managers decide how many staff to put on duty.
:::

## The uniform and exponential distributions

**The uniform distribution** $U(a,b)$: every point of $[a,b]$ is equally likely, $f(x)=\frac1{b-a}$ on $[a,b]$.
$$E(X)=\frac{a+b}2,\qquad V(X)=\frac{(b-a)^2}{12}.$$

**The exponential distribution** $\operatorname{Exp}(\lambda)$: the waiting time until an event, when events arrive "randomly but steadily" at rate $\lambda$ per unit time. The density is $f(x)=\lambda e^{-\lambda x}$ for $x\geq0$.
$$P(X>x)=e^{-\lambda x},\qquad E(X)=\frac1\lambda,\qquad V(X)=\frac1{\lambda^2}.$$
The exponential distribution is **memoryless**: $P(X>s+t\mid X>s)=P(X>t)$. A bulb with an exponential lifetime that has already burned for $1000$ hours is "as good as new". The exponential and Poisson distributions are two sides of the same phenomenon: if the number of calls per minute is $\mathcal P(\lambda)$, the time between calls is $\operatorname{Exp}(\lambda)$.

## The normal distribution

**The normal distribution** $N\left(\mu,\sigma^2\right)$ has the bell-shaped density
$$f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}},\qquad E(X)=\mu,\qquad V(X)=\sigma^2.$$
The graph is symmetric about $x=\mu$, and the larger $\sigma$, the lower and wider the bell. The normal distribution is everywhere for a deep reason you will meet in the lesson on the central limit theorem: a sum of many small independent random effects is always approximately normal.

The integral of $f$ has no elementary formula, so we **standardise** and use a table. If $X\sim N\left(\mu,\sigma^2\right)$ then $Z=\frac{X-\mu}\sigma\sim N(0, 1)$, and
$$P(a<X<b)=\Phi\left(\frac{b-\mu}\sigma\right)-\Phi\left(\frac{a-\mu}\sigma\right),$$
where $\Phi(z)=P(Z<z)$ is the standard normal distribution function. By symmetry, $\Phi(-z)=1-\Phi(z)$. Some values in frequent use:

| $z$ | $0.5$ | $1$ | $1.28$ | $1.5$ | $1.645$ | $1.96$ | $2$ | $2.58$ | $3$ |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi(z)$ | $0.6915$ | $0.8413$ | $0.90$ | $0.9332$ | $0.95$ | $0.975$ | $0.9772$ | $0.995$ | $0.9987$ |

:::note The Laplace function in Vietnamese textbooks
Many Vietnamese textbooks use the Laplace function $\Phi_0(z)=\int_0^z\frac1{\sqrt{2\pi}}e^{-t^2/2}dt=\Phi(z)-0.5$, an odd function. Then $P(a<X<b)=\Phi_0\left(\frac{b-\mu}\sigma\right)-\Phi_0\left(\frac{a-\mu}\sigma\right)$, the same result. Use whichever table your course provides in the exam.
:::

**The three-sigma rule**: $P(|X-\mu|<\sigma)\approx0.683$, $P(|X-\mu|<2\sigma)\approx0.954$, $P(|X-\mu|<3\sigma)\approx0.997$. Almost every value of a normal variable lies within $\mu\pm3\sigma$.

:::graph The standard normal density: the interval $(-1, 1)$ holds about $68\%$ of the probability, $(-2, 2)$ about $95\%$
alt: A bell-shaped curve symmetric about the vertical axis, peaking at about 0.4 at 0; the area under the curve from −1 to 1 is shaded
x: -3.5..3.5
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -3.5..3.5
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; -1..1
vline: -2 ; dashed
vline: 2 ; dashed
:::

:::example Normally distributed exam marks
The final exam marks of a course are approximately $N\left(6.5, 1.5^2\right)$. Find the share of students scoring above $8$, the share scoring between $5$ and $8$, and the minimum mark to be in the top $10\%$.

**Solution.** Standardise: $8$ corresponds to $z=\frac{8-6.5}{1.5}=1$, and $5$ to $z=-1$.

$P(X>8)=1-\Phi(1)=1-0.8413=0.1587$.

$P(5<X<8)=\Phi(1)-\Phi(-1)=2\Phi(1)-1\approx0.683$.

Top $10\%$: we need $x$ with $P(X<x)=0.9$, that is $\frac{x-6.5}{1.5}=1.28$, so $x\approx6.5+1.92=8.42$.

So about $15.9\%$ score above $8$, about $68\%$ score between $5$ and $8$, and about $8.4$ is needed for the top $10\%$.
:::

## Approximating the binomial by the normal

When $n$ is large and $p$ not too close to $0$ or $1$ (typically $np\geq5$ and $nq\geq5$), $B(n,p)$ is close to $N(np,npq)$. Since a binomial variable takes only whole values, the approximation is more accurate with a **continuity correction**: widen each end of the interval by $0.5$.
$$P(k_1\leq X\leq k_2)\approx\Phi\left(\frac{k_2+0.5-np}{\sqrt{npq}}\right)-\Phi\left(\frac{k_1-0.5-np}{\sqrt{npq}}\right).$$

:::example Sowing $400$ seeds
A type of seed germinates with probability $80\%$. Four hundred seeds are sown. Approximate the probability that between $310$ and $330$ germinate.

**Solution.** $X\sim B(400, 0.8)$ has $np=320$, $npq=64$, $\sigma=8$. With the continuity correction,
$$P(310\leq X\leq330)\approx\Phi\left(\frac{330.5-320}8\right)-\Phi\left(\frac{309.5-320}8\right)=2\Phi(1.31)-1\approx0.81.$$
So the probability is about $0.81$. The exact value by computer is $0.8109$, very close. Without the correction we would get $2\Phi(1.25)-1\approx0.79$, a little less accurate. Many textbooks skip the correction; follow your lecturer's approach.
:::

## Common exam question types

Almost every Probability and Statistics exam has one question on the normal distribution and one on the binomial or Poisson. The decisive step is to recognise the distribution from the wording, since after that it is just substituting into formulas.

| Type | How to spot it | What to do |
|---|---|---|
| Binomial | $n$ independent trials, the same $p$, counting successes | $C_n^kp^kq^{n-k}$; $E=np$, $V=npq$ |
| Poisson | "on average $\lambda$ per minute, per page", rare events | $e^{-\lambda}\frac{\lambda^k}{k!}$; $E=V=\lambda$ |
| Hypergeometric | drawing without replacement from a small set | combinations; $E=n\frac MN$ |
| Exponential, uniform | waiting times, lifetimes, "at random in an interval" | $P(X>x)=e^{-\lambda x}$; ratios of lengths |
| Normal: probabilities | "normally distributed with mean..., standard deviation..." | standardise, look up $\Phi$ |
| Normal: parameters or thresholds | "find $\mu$, $\sigma$", "the mark to be in the top" | set $\frac{x-\mu}\sigma=z$ from the table backwards and solve |

:::example Waiting for the bus (exam style)
A bus arrives every $15$ minutes. Someone reaches the stop at a random moment. Find the probability of waiting more than $10$ minutes, and the mean and variance of the wait.

**Solution.** The wait is $X\sim U(0, 15)$. So $P(X>10)=\frac{15-10}{15}=\frac13$.

$E(X)=\frac{0+15}2=7.5$ minutes and $V(X)=\frac{15^2}{12}=18.75$, so $\sigma\approx4.33$ minutes.

The probability of waiting more than $10$ minutes is $\frac13$, and the average wait is $7.5$ minutes.
:::

:::example Finding the parameters of a normal distribution (exam style)
The length of a machine part is normally distributed. It is known that $15.87\%$ of parts are longer than $52$ mm and $2.28\%$ are shorter than $46$ mm. Find the mean length $\mu$ and the standard deviation $\sigma$.

**Solution.** $P(X>52)=0.1587$ means $\Phi\left(\frac{52-\mu}\sigma\right)=0.8413$, so from the table $\frac{52-\mu}\sigma=1$.

$P(X<46)=0.0228$ means $\Phi\left(\frac{46-\mu}\sigma\right)=0.0228=1-0.9772$, so $\frac{46-\mu}\sigma=-2$.

This gives $\mu+\sigma=52$ and $\mu-2\sigma=46$. Subtracting: $3\sigma=6$, so $\sigma=2$ and $\mu=50$.

The mean length is $50$ mm and the standard deviation $2$ mm. Tip: "nice" percentages such as $15.87\%$ or $2.28\%$ signal that the question uses exactly the $\pm1\sigma$ and $\pm2\sigma$ marks.
:::

## Key terms

:::terms
- binomial distribution | phân phối nhị thức
- Poisson distribution | phân phối Poisson
- hypergeometric distribution | phân phối siêu bội
- uniform distribution | phân phối đều
- exponential distribution | phân phối mũ
- memoryless property | tính không nhớ
- normal distribution | phân phối chuẩn
- standardisation | chuẩn hoá
- three-sigma rule | quy tắc ba sigma
- continuity correction | hiệu chỉnh liên tục
:::

## Summary

- $B(n,p)$: $E=np$, $V=npq$. $\mathcal P(\lambda)$: $E=V=\lambda$; it approximates the binomial when $n$ is large and $p$ small.
- $U(a,b)$: $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$. $\operatorname{Exp}(\lambda)$: $E=\frac1\lambda$, $P(X>x)=e^{-\lambda x}$, memoryless.
- $N\left(\mu,\sigma^2\right)$: standardise $Z=\frac{X-\mu}\sigma$ and look up $\Phi$; $\mu\pm3\sigma$ holds about $99.7\%$.
- $B(n,p)\approx N(np,npq)$ when $np,nq\geq5$, preferably with the continuity correction.

## Practice

Before each problem, write one line: "$X$ has the ... distribution with parameters ...". It forces you to identify the model correctly, and it is exactly what examiners want to see.

:::exercise
$X\sim B(5, 0.3)$. Find $P(X=2)$, $E(X)$ and $V(X)$.

::hint
**What you need:** the binomial formula; $E=np$, $V=npq$.

**Steps:**
1. $P(X=2)=C_5^2(0.3)^2(0.7)^3$.
2. Substitute into the formulas.

::solution
$P(X=2)=10\cdot0.09\cdot0.343=0.3087$. $E(X)=1.5$, $V(X)=5\cdot0.3\cdot0.7=1.05$.

**Answer.** $0.3087$; $1.5$; $1.05$.
:::

:::exercise
A book has $2$ misprints per page on average, and the number of misprints is Poisson. Find the probability that a page has no misprint, and that it has at most $2$.

::hint
**What you need:** $\mathcal P(2)$: $P(X=k)=e^{-2}\frac{2^k}{k!}$.

**Steps:**
1. $P(X=0)=e^{-2}$.
2. Add $k=0, 1, 2$.

::solution
$P(X=0)=e^{-2}\approx0.135$. $P(X\leq2)=e^{-2}(1+2+2)=5e^{-2}\approx0.677$.

**Answer.** About $0.135$ and $0.677$.
:::

:::exercise
A medicine causes a side effect in $0.2\%$ of users. It is taken by $1000$ people. Using the Poisson approximation, find the probability that at least $3$ have the side effect.

::hint
**What you need:** $B(1000, 0.002)\approx\mathcal P(2)$.

**Steps:**
1. $\lambda=np=2$.
2. $P(X\geq3)=1-P(X\leq2)$.

::solution
$P(X\geq3)\approx1-5e^{-2}\approx0.323$.

**Answer.** About $0.323$.
:::

:::exercise
The lifetime (years) of a component is exponential with mean $5$ years. Find the probability that a component lasts more than $5$ years, and that it fails within the first year.

::hint
**What you need:** $E=\frac1\lambda$, so $\lambda=0.2$; $P(X>x)=e^{-0.2x}$.

**Steps:**
1. $P(X>5)=e^{-1}$.
2. $P(X<1)=1-e^{-0.2}$.

::solution
$P(X>5)=e^{-1}\approx0.368$. $P(X<1)=1-e^{-0.2}\approx0.181$. Note that fewer than $37\%$ of components outlive the mean lifetime.

**Answer.** About $0.368$ and $0.181$.
:::

:::exercise
IQ scores are distributed $N\left(100, 15^2\right)$. Find the share of people with IQ above $130$, and the share between $85$ and $115$.

::hint
**What you need:** standardise $z=\frac{x-100}{15}$.

**Steps:**
1. $130$ corresponds to $z=2$.
2. $85$ and $115$ correspond to $z=\pm1$.

::solution
$P(X>130)=1-\Phi(2)\approx0.023$. $P(85<X<115)=2\Phi(1)-1\approx0.683$.

**Answer.** About $2.3\%$ and $68.3\%$.
:::

:::exercise
$X\sim N\left(50, 4^2\right)$. Find $a$ such that $P(X<a)=0.95$.

::hint
**What you need:** $\Phi(1.645)=0.95$.

**Steps:**
1. Set $\frac{a-50}4=1.645$.
2. Solve for $a$.

::solution
$a=50+1.645\cdot4=56.58$.

**Answer.** $a\approx56.58$.
:::

:::exercise
A machine fills rice bags labelled $5$ kg. The actual mass is normal with mean $5$ kg and standard deviation $0.02$ kg. By the three-sigma rule, in what range are the masses almost certain to lie? Find the share of bags under $4.96$ kg.

::hint
**What you need:** $\mu\pm3\sigma$ holds about $99.7\%$ of values; standardise.

**Steps:**
1. Compute $5\pm3\cdot0.02$.
2. $4.96$ corresponds to $z=-2$.

::solution
Almost every bag weighs between $4.94$ and $5.06$ kg. The share under $4.96$ kg is $\Phi(-2)=1-0.9772\approx0.023$.

**Answer.** $[4.94, 5.06]$ kg; about $2.3\%$.
:::

:::exercise
A box has $20$ items, $4$ of them defective. Three items are drawn at random. Let $X$ be the number of defectives drawn. Find $E(X)$ and $P(X=0)$.

::hint
**What you need:** $X$ is hypergeometric with $N=20$, $M=4$, $n=3$.

**Steps:**
1. $E(X)=n\frac MN$.
2. $P(X=0)=\frac{C_{16}^3}{C_{20}^3}$.

::solution
$E(X)=3\cdot\frac4{20}=0.6$. $P(X=0)=\frac{560}{1140}\approx0.491$.

**Answer.** $0.6$; about $0.491$.
:::

:::exercise Applied
An airline sells $220$ tickets for a flight with $200$ seats, knowing that each booked passenger turns up with probability $0.9$, independently. Using the normal approximation with continuity correction, find the probability that some passenger turns up and finds no seat.

::hint
**What you need:** the number turning up is $X\sim B(220, 0.9)$; the flight is overbooked when $X\geq201$.

**Steps:**
1. $np=198$, $npq=19.8$, $\sigma\approx4.45$.
2. $P(X\geq201)\approx1-\Phi\left(\frac{200.5-198}{4.45}\right)$.

::solution
$$P(X\geq201)\approx1-\Phi\left(\frac{2.5}{4.45}\right)=1-\Phi(0.56)\approx1-0.712=0.288.$$
The exact value by computer is about $0.294$. Nearly $30\%$ of flights would leave a passenger without a seat: selling $220$ tickets is too risky. Airlines really do use this calculation to choose how far to overbook so that the risk is acceptable.

**Answer.** About $0.29$.
:::

:::exercise Challenge
Prove that if $X\sim\mathcal P(\lambda)$, then $E(X)=\lambda$ and $V(X)=\lambda$.

::hint
**What you need:** the series $e^\lambda=\sum_{k\geq0}\frac{\lambda^k}{k!}$; computing $E\big(X(X-1)\big)$ keeps things tidy.

**Steps:**
1. $E(X)=\sum_{k\geq1}k\,e^{-\lambda}\frac{\lambda^k}{k!}=\lambda e^{-\lambda}\sum_{k\geq1}\frac{\lambda^{k-1}}{(k-1)!}$.
2. Similarly $E\big(X(X-1)\big)=\lambda^2$, then $V=E\big(X(X-1)\big)+E(X)-(EX)^2$.

::solution
$$E(X)=\lambda e^{-\lambda}\sum_{k\geq1}\frac{\lambda^{k-1}}{(k-1)!}=\lambda e^{-\lambda}e^\lambda=\lambda.$$
$$E\big(X(X-1)\big)=\lambda^2e^{-\lambda}\sum_{k\geq2}\frac{\lambda^{k-2}}{(k-2)!}=\lambda^2.$$
Hence $V(X)=E\left(X^2\right)-(EX)^2=\lambda^2+\lambda-\lambda^2=\lambda$.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
If $X\sim B(10, 0.4)$, then $E(X)$ equals
A. $2.4$.
B. $4$.
C. $0.4$.
D. $6$.
::key B
$E=np=10\cdot0.4=4$.

::mc TH
If $X\sim\mathcal P(4)$, then $V(X)$ equals
A. $2$.
B. $16$.
C. $4$.
D. $\dfrac14$.
::key C
For the Poisson distribution, the variance equals the mean, both $\lambda=4$.

::mc TH
$X\sim N\left(20, 5^2\right)$. The probability $P(X>30)$ equals
A. $1-\Phi(2)$.
B. $\Phi(2)$.
C. $1-\Phi(10)$.
D. $\Phi(6)$.
::key A
$z=\frac{30-20}5=2$, so $P(X>30)=1-\Phi(2)$.

::mc VD
A waiting time $X$ (minutes) is exponential with mean $2$ minutes. $P(X>4)$ equals
A. $e^{-8}$.
B. $e^{-2}$.
C. $e^{-0.5}$.
D. $1-e^{-2}$.
::key B
$\lambda=\frac12$, so $P(X>4)=e^{-4/2}=e^{-2}$.

::tf NB TH TH VD
The height of male students is distributed $N\left(168, 6^2\right)$ (cm). Decide whether each statement is true or false:
a) The mean height is $168$ cm.
b) About $68\%$ of male students are between $162$ and $174$ cm tall.
c) $P(X>180)=\Phi(2)$.
d) Fewer than $3\%$ of male students are taller than $180$ cm.
::key T T F T
a) True. b) True: that is $\mu\pm\sigma$. c) False: $P(X>180)=1-\Phi(2)$. d) True: $1-\Phi(2)\approx0.023$.

::sa TH
$X\sim B(10, 0.3)$. Find the variance $V(X)$.
::key 2.1
$V(X)=npq=10\cdot0.3\cdot0.7=2.1$.

::sa VD
$X\sim N\left(10, 2^2\right)$. Find $P(8<X<14)$ (to two decimal places), given $\Phi(1)=0.8413$ and $\Phi(2)=0.9772$.
::key 0.82
$\Phi(2)-\Phi(-1)=0.9772-0.1587=0.8185\approx0.82$.
:::
