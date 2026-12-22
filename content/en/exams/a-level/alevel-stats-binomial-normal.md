---
title: "Statistics: binomial and normal distributions"
description: "A-level Statistics: binomial probabilities, mean and variance, the normal distribution, standardising and finding an unknown mean or standard deviation."
minutes: 45
---

:::goals
- Recognise when a binomial model is suitable and calculate binomial probabilities.
- Use the mean $np$ and the variance $np(1-p)$ of a binomial distribution.
- Standardise a normal variable and find probabilities with $Z=\dfrac{X-\mu}{\sigma}$.
- Work backwards from a probability to find a value, a mean or a standard deviation.
:::

A packet of seeds says that 85% of them will grow. You plant twelve. Will at least ten come up? A factory fills bags of flour to 500 g, but no machine is perfect. How many bags are lighter than they should be? The first question counts successes; the second measures something that varies smoothly. These are the two distributions that A-level Statistics leans on most: the binomial and the normal. Questions on them appear in almost every statistics paper, and they often join together, as when a normal probability becomes the $p$ of a binomial model.

## The binomial distribution

:::theorem Binomial model
If there are $n$ independent trials, each with the same probability $p$ of success, and $X$ is the number of successes, then $X\sim\mathrm{B}(n, p)$ and
$$\mathrm{P}(X=r)=\binom{n}{r}p^r(1-p)^{n-r},\quad r=0, 1, \ldots, n.$$
The mean is $\mathrm{E}(X)=np$ and the variance is $\mathrm{Var}(X)=np(1-p)$.
:::

Where does the formula come from? One particular order of $r$ successes and $n-r$ failures has probability $p^r(1-p)^{n-r}$, and there are $\binom{n}{r}$ orders. When a question says "state an assumption", the answer is about this model: the trials must be independent and $p$ must stay the same.

:::example Exactly and at most
The random variable $X$ has the distribution $\mathrm{B}(10, 0.3)$. Find, to 4 decimal places:
a) $\mathrm{P}(X=3)$; [2 marks]
b) $\mathrm{P}(X\le2)$. [3 marks]

**Solution.** a) $\mathrm{P}(X=3)=\binom{10}{3}(0.3)^3(0.7)^7=120\times0.027\times0.0823543\approx0.2668$.

b) $\mathrm{P}(X\le2)=\mathrm{P}(X=0)+\mathrm{P}(X=1)+\mathrm{P}(X=2)$.

We have $\mathrm{P}(X=0)=0.7^{10}\approx0.0282$, $\mathrm{P}(X=1)=10\times0.3\times0.7^9\approx0.1211$ and $\mathrm{P}(X=2)=45\times0.3^2\times0.7^8\approx0.2335$.

So $\mathrm{P}(X\le2)\approx0.3828$ (from the cumulative function on a calculator, $0.3828$).
:::

:::example From the mean and variance back to n and p
The random variable $X\sim\mathrm{B}(n, p)$ has mean $6$ and variance $4.2$. Find $n$ and $p$. [3 marks]

**Solution.** We have $np=6$ and $np(1-p)=4.2$.

Dividing the second equation by the first: $1-p=\dfrac{4.2}{6}=0.7$, so $p=0.3$.

Then $n=\dfrac{6}{0.3}=20$.

So $n=20$ and $p=0.3$.
:::

## The normal distribution

Heights, masses and reaction times do not come in whole numbers. They spread around a centre in a bell shape, and we model them with $X\sim\mathrm{N}\left(\mu, \sigma^2\right)$. Notice that the second number is the **variance**: $\mathrm{N}(20, 4)$ has standard deviation $2$, not $4$.

Every normal distribution is the standard normal $Z\sim\mathrm{N}(0, 1)$ stretched and shifted, so we can turn any question into one about $Z$:
$$Z=\frac{X-\mu}{\sigma},\qquad \mathrm{P}(X<a)=\Phi\left(\frac{a-\mu}{\sigma}\right).$$
The curve is symmetric about $\mu$, so $\Phi(-z)=1-\Phi(z)$.

:::example Heights of students
The heights of students in a school are modelled by $X\sim\mathrm{N}\left(165, 8^2\right)$, in centimetres. Find:
a) the probability that a student is taller than $175$ cm; [3 marks]
b) the probability that a student's height is between $155$ cm and $175$ cm. [2 marks]

**Solution.** a) Standardise: $z=\dfrac{175-165}{8}=1.25$. Then $\mathrm{P}(X>175)=1-\Phi(1.25)=1-0.8944=0.1056$.

b) For $155$ cm, $z=\dfrac{155-165}{8}=-1.25$. By symmetry,
$$\mathrm{P}(155<X<175)=\Phi(1.25)-\Phi(-1.25)=0.8944-0.1056=0.7887$$
(to 4 decimal places, using unrounded values).

So about $10.6\%$ of students are taller than $175$ cm and about $78.9\%$ are between $155$ cm and $175$ cm.
:::

:::graph The curve of $\mathrm{N}\left(165, 8^2\right)$: the shaded area is $\mathrm{P}(X>175)$
alt: A bell-shaped curve centred at 165, with the region to the right of 175 shaded
x: 135..195
y: 0..0.06
shape: free
plot: 0.0499*e^(-((x-165)^2)/128)
fill: 0.0499*e^(-((x-165)^2)/128) ; 0 ; 175..195
vline: 165 ; dashed
label: (180, 0.02) "P(X > 175)"
:::

## Working backwards

Sometimes the probability is given and something else is missing. Use the inverse normal: find $z$ with $\Phi(z)$ equal to the probability, then solve $\dfrac{a-\mu}{\sigma}=z$ for whatever is unknown. Two unknowns need two such equations.

:::example An unknown standard deviation
The random variable $X\sim\mathrm{N}\left(50, \sigma^2\right)$ and $\mathrm{P}(X<56)=0.9$. Find $\sigma$. [4 marks]

**Solution.** $\Phi(z)=0.9$ gives $z=1.2816$.

So $\dfrac{56-50}{\sigma}=1.2816$, which gives $\sigma=\dfrac{6}{1.2816}\approx4.68$.

So $\sigma\approx4.68$.
:::

:::warning Common traps
- **Variance or standard deviation?** $\mathrm{N}(20, 4)$ means $\sigma=2$.
- **"At least" in a binomial.** $\mathrm{P}(X\ge3)=1-\mathrm{P}(X\le2)$, not $1-\mathrm{P}(X\le3)$.
- **The wrong tail.** Draw the bell and shade the region before you subtract from $1$.
- **Sign of $z$.** A value below the mean gives a negative $z$; for $\mathrm{P}(X<a)=0.1$ the value of $z$ is $-1.2816$.
- **Rounding too early.** Keep $z$ to 4 decimal places and round only the final answer.
If one of these catches you, you are in good company. Go back to the seeds and the flour: one counts, the other measures, and that tells you which distribution to reach for.
:::

:::tip Let the calculator do the arithmetic, but write the set-up
Most A-level calculators have binomial and normal functions. Use them, but write the distribution and the probability you want, such as $X\sim\mathrm{B}(12, 0.85)$, $\mathrm{P}(X\ge10)$, before the number. Method marks go to the set-up, and a wrong button press then costs only the final mark.
:::

:::terms
- binomial distribution | phân bố nhị thức
- trial, success, independent | phép thử, thành công, độc lập
- mean, variance, standard deviation | kì vọng, phương sai, độ lệch chuẩn
- cumulative probability | xác suất tích luỹ
- normal distribution | phân bố chuẩn
- standardise, standard normal | chuẩn hoá, phân bố chuẩn tắc
- inverse normal | tra ngược bảng phân bố chuẩn
- model, assumption | mô hình, giả thiết
:::

Choosing the right distribution is the deciding step in every statistics question. Write the distribution and its parameters before using your calculator so the examiner can see your reasoning.

## Similar exercises

:::exercise A binomial probability
The random variable $X\sim\mathrm{B}(8, 0.25)$. Find, to 4 decimal places:
a) $\mathrm{P}(X=2)$; [2 marks]
b) $\mathrm{P}(X\ge1)$. [2 marks]

::hint
**What you need:** $\mathrm{P}(X\ge1)=1-\mathrm{P}(X=0)$.

::solution
a) $\mathrm{P}(X=2)=\dbinom{8}{2}(0.25)^2(0.75)^6=28\times0.0625\times0.1779785\ldots\approx0.3115$.

b) $\mathrm{P}(X=0)=0.75^8\approx0.1001$, so
$$\mathrm{P}(X\ge1)=1-0.75^8\approx0.8999.$$

So $\mathrm{P}(X=2)\approx0.3115$ and $\mathrm{P}(X\ge1)\approx0.8999$.

**Answer.** a) $0.3115$; b) $0.8999$.
:::

:::exercise Finding n from the mean
The random variable $X\sim\mathrm{B}(n, 0.4)$ has mean $8$. Find $n$, the variance of $X$ and its standard deviation. [3 marks]

::hint
**What you need:** $np=8$, then $\mathrm{Var}(X)=np(1-p)$.

::solution
From $np=8$ with $p=0.4$: $n=\dfrac{8}{0.4}=20$.

The variance is $np(1-p)=20\times0.4\times0.6=4.8$.

The standard deviation is $\sqrt{4.8}\approx2.19$.

So $n=20$, $\mathrm{Var}(X)=4.8$ and the standard deviation is about $2.19$.

**Answer.** $n=20$; $4.8$; $2.19$.
:::

:::exercise Two normal probabilities
The random variable $X\sim\mathrm{N}\left(30, 4^2\right)$. Find:
a) $\mathrm{P}(X<35)$; [2 marks]
b) $\mathrm{P}(26<X<35)$. [3 marks]

::hint
**What you need:** $z$-values $\dfrac{35-30}{4}=1.25$ and $\dfrac{26-30}{4}=-1$.

::solution
a) $z=\dfrac{35-30}{4}=1.25$, so $\mathrm{P}(X<35)=\Phi(1.25)=0.8944$.

b) For $26$: $z=\dfrac{26-30}{4}=-1$, and $\Phi(-1)=1-\Phi(1)=1-0.8413=0.1587$. Hence
$$\mathrm{P}(26<X<35)=0.8944-0.1587=0.7357.$$

So $\mathrm{P}(X<35)=0.8944$ and $\mathrm{P}(26<X<35)=0.7357$.

**Answer.** a) $0.8944$; b) $0.7357$.
:::

:::exercise An unknown mean
The random variable $X\sim\mathrm{N}\left(\mu, 5^2\right)$ and $\mathrm{P}(X>80)=0.0228$. Find $\mu$. [4 marks]

::hint
**What you need:** $\Phi(z)=1-0.0228=0.9772$ gives $z\approx2.000$.

::solution
We have $\mathrm{P}(X<80)=1-0.0228=0.9772$, so $\Phi\left(\dfrac{80-\mu}{5}\right)=0.9772$.

From the inverse normal, $\dfrac{80-\mu}{5}=1.9991\approx2.00$.

Hence $80-\mu=5\times1.9991\approx10.0$, so $\mu\approx70.0$.

So the mean is $\mu\approx70$.

**Answer.** $\mu\approx70$.
:::

:::exercise The top 5%
Scores on a test are modelled by $X\sim\mathrm{N}\left(100, 15^2\right)$. Find the score $a$ such that only $5\%$ of candidates score more than $a$. [3 marks]

::hint
**What you need:** $\mathrm{P}(X<a)=0.95$ gives $z=1.6449$.

::solution
We need $\mathrm{P}(X>a)=0.05$, that is $\mathrm{P}(X<a)=0.95$.

From the inverse normal, $\dfrac{a-100}{15}=1.6449$.

Hence $a=100+15\times1.6449\approx124.7$.

So only $5\%$ of candidates score more than about $124.7$.

**Answer.** $a\approx124.7$.
:::

## Application exercises

:::exercise Seeds in a tray
A packet says that each seed has a probability of $0.85$ of growing, independently of the others. Twelve seeds are planted.
a) State a suitable distribution for the number of seeds that grow. [1 mark]
b) Find the probability that at least $10$ seeds grow. [4 marks]

::hint
**What you need:** $\mathrm{P}(X\ge10)=\mathrm{P}(X=10)+\mathrm{P}(X=11)+\mathrm{P}(X=12)$.

::solution
a) Let $X$ be the number of seeds that grow. The seeds grow independently, each with probability $0.85$, so $X\sim\mathrm{B}(12, 0.85)$.

b) We have
- $\mathrm{P}(X=10)=\dbinom{12}{10}(0.85)^{10}(0.15)^2\approx0.2924$;
- $\mathrm{P}(X=11)=\dbinom{12}{11}(0.85)^{11}(0.15)\approx0.3012$;
- $\mathrm{P}(X=12)=(0.85)^{12}\approx0.1422$.

Adding, $\mathrm{P}(X\ge10)\approx0.7358$ (the calculator's cumulative value also gives $0.7358$).

So the probability that at least $10$ seeds grow is about $0.736$.

**Answer.** a) $\mathrm{B}(12, 0.85)$; b) $0.7358$.
:::

:::exercise Guessing on a test
A test has $20$ multiple-choice questions, each with $4$ options and one correct answer. A student guesses every answer at random.
a) Find the expected number of correct answers. [1 mark]
b) Find the probability that the student gets at least $8$ correct. [3 marks]

::hint
**What you need:** $X\sim\mathrm{B}(20, 0.25)$ and $\mathrm{P}(X\ge8)=1-\mathrm{P}(X\le7)$.

::solution
Let $X$ be the number of correct answers. Each guess is right with probability $\dfrac14$, independently, so $X\sim\mathrm{B}(20, 0.25)$.

a) $\mathrm{E}(X)=np=20\times0.25=5$.

b) From the cumulative function, $\mathrm{P}(X\le7)\approx0.8982$. Hence
$$\mathrm{P}(X\ge8)=1-\mathrm{P}(X\le7)\approx1-0.8982=0.1018.$$

So a student who guesses can expect $5$ correct answers, and the probability of $8$ or more is about $0.102$.

**Answer.** a) $5$; b) $0.1018$.
:::

:::exercise Bags of flour
The mass of flour in a bag is modelled by $\mathrm{N}\left(500, \sigma^2\right)$, in grams. It is found that $2.5\%$ of bags contain less than $490$ g.
a) Find $\sigma$. [3 marks]
b) Find the proportion of bags that contain more than $505$ g. [3 marks]

::hint
**What you need:** $\Phi(z)=0.025$ gives $z=-1.96$.

::solution
Let $X$ (g) be the mass of flour in a bag, $X\sim\mathrm{N}\left(500, \sigma^2\right)$.

a) $\mathrm{P}(X<490)=0.025$, so $\dfrac{490-500}{\sigma}=-1.96$. Hence $\sigma=\dfrac{10}{1.96}\approx5.10$ g.

b) $z=\dfrac{505-500}{5.102}\approx0.98$, so
$$\mathrm{P}(X>505)=1-\Phi(0.98)\approx1-0.8365=0.1635.$$

So $\sigma\approx5.10$ g, and about $16.4\%$ of bags contain more than $505$ g.

**Answer.** a) $\sigma\approx5.10$ g; b) $0.1635$.
:::

:::exercise Rods that pass the check
The length of a metal rod is modelled by $\mathrm{N}\left(12, 0.3^2\right)$, in centimetres. A rod is accepted if its length is between $11.5$ cm and $12.5$ cm.
a) Find the probability that a rod is accepted. [3 marks]
b) A box holds $10$ rods, independently. Find the probability that every rod in the box is accepted. [2 marks]

::hint
**What you need:** $z=\pm\dfrac{0.5}{0.3}=\pm1.6667$; then use $\mathrm{B}(10, p)$ with $\mathrm{P}(X=10)=p^{10}$.

::solution
Let $L$ (cm) be the length of a rod, $L\sim\mathrm{N}\left(12, 0.3^2\right)$.

a) The limits give $z=\dfrac{12.5-12}{0.3}=1.6667$ and $z=-1.6667$. Hence
$$p=\mathrm{P}(11.5<L<12.5)=2\Phi(1.6667)-1\approx0.9044.$$

b) The number of accepted rods in the box is $X\sim\mathrm{B}(10, 0.9044)$, so
$$\mathrm{P}(X=10)=0.9044^{10}\approx0.366.$$

So a rod is accepted with probability about $0.904$, and all ten rods in a box are accepted with probability about $0.366$.

**Answer.** a) $0.9044$; b) $0.366$.
:::

:::exercise Challenge: two unknowns
The random variable $X\sim\mathrm{N}\left(\mu, \sigma^2\right)$ satisfies $\mathrm{P}(X<20)=0.1$ and $\mathrm{P}(X>40)=0.2$. Find $\mu$ and $\sigma$. [6 marks]

::hint
**What you need:** $\Phi^{-1}(0.1)=-1.2816$ and $\Phi^{-1}(0.8)=0.8416$.

**Steps:**
1. Write $\dfrac{20-\mu}{\sigma}=-1.2816$ and $\dfrac{40-\mu}{\sigma}=0.8416$.
2. Subtract to find $\sigma$, then find $\mu$.

::solution
From $\mathrm{P}(X<20)=0.1$: $\dfrac{20-\mu}{\sigma}=-1.2816$, that is $20-\mu=-1.2816\sigma$.

From $\mathrm{P}(X>40)=0.2$, $\mathrm{P}(X<40)=0.8$: $\dfrac{40-\mu}{\sigma}=0.8416$, that is $40-\mu=0.8416\sigma$.

Subtracting the first equation from the second: $20=2.1232\sigma$, so $\sigma\approx9.42$.

Then $\mu=20+1.2816\sigma\approx20+1.2816\times9.420\approx32.1$.

So $\mu\approx32.1$ and $\sigma\approx9.42$.

**Answer.** $\mu\approx32.1$; $\sigma\approx9.42$.
:::

:::quiz
::mc TH
The random variable $X\sim\mathrm{B}(5, 0.5)$. Find $\mathrm{P}(X=5)$.
A. $0.5$
B. $0.15625$
C. $0.03125$
D. $0.3125$
::key C
$\mathrm{P}(X=5)=0.5^5=\dfrac{1}{32}=0.03125$.

::mc NB
The random variable $X\sim\mathrm{B}(30, 0.2)$. What is $\mathrm{Var}(X)$?
A. $6$
B. $2.19$
C. $0.16$
D. $4.8$
::key D
$np(1-p)=30\times0.2\times0.8=4.8$.

::mc VD
The random variable $X\sim\mathrm{N}(20, 4)$. Find $\mathrm{P}(X>24)$.
A. $0.0228$
B. $0.1587$
C. $0.9772$
D. $0.3085$
::key A
The variance is $4$, so $\sigma=2$ and $z=\dfrac{24-20}{2}=2$; $1-\Phi(2)=0.0228$.

::mc NB
Which condition is needed for a binomial model $\mathrm{B}(n, p)$?
A. The trials depend on each other.
B. Each trial has the same probability of success.
C. The number of trials is not fixed.
D. Each trial has more than two outcomes.
::key B
A binomial model needs a fixed number of independent trials, each with the same probability of success.

::tf NB TH TH VD
The random variable $X\sim\mathrm{N}\left(50, 10^2\right)$. Decide whether each statement is true or false.
a) $\mathrm{P}(X<50)=0.5$.
b) $\mathrm{P}(40<X<60)\approx0.683$.
c) $\mathrm{P}(X>70)=\mathrm{P}(Z>2)$.
d) $\mathrm{P}(X>60)=0.3413$.
::key T T T F
a) True by symmetry. b) True: $\Phi(1)-\Phi(-1)\approx0.683$. c) True: $\dfrac{70-50}{10}=2$. d) False: $\mathrm{P}(X>60)=1-\Phi(1)\approx0.1587$.

::sa NB
The random variable $X\sim\mathrm{B}(12, 0.5)$. Find $\mathrm{E}(X)$.
::key 6
$np=12\times0.5=6$.

::sa TH
For $X\sim\mathrm{N}\left(40, 5^2\right)$, find the $z$-value of $x=52$.
::key 2.4
$z=\dfrac{52-40}{5}=2.4$.
:::
