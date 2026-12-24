---
title: A-level Thống kê 5: phân bố chuẩn
description: "Gói luyện A-level, tính xác suất, bài toán ngược, tìm trung bình và độ lệch chuẩn: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 70
type: pack
textlang: en
---

Bạn luôn phác đường cong và tô phần cần tìm. Chỉ một hình nhỏ cũng đủ tránh nhầm hai phía.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The normal distribution: standardising, finding probabilities, the inverse normal, finding an unknown mean and/or standard deviation from given probabilities, applications in context, and the normal approximation to the binomial distribution with a continuity correction.

## Key ideas

**The normal distribution.** $X \sim N(\mu, \sigma^2)$ has mean $\mu$, variance $\sigma^2$ (so standard deviation $\sigma$). Its graph is a symmetric bell-shaped curve centred on $\mu$, with points of inflection at $\mu \pm \sigma$. About 68% of values lie within $\mu \pm \sigma$, 95% within $\mu \pm 2\sigma$ and 99.7% within $\mu \pm 3\sigma$. Because $X$ is continuous, $P(X = a) = 0$, so $P(X < a) = P(X \le a)$.

**Standardising.** If $X \sim N(\mu, \sigma^2)$ then
$$Z = \frac{X - \mu}{\sigma} \sim N(0, 1^2), \qquad P(X < a) = P\!\left(Z < \frac{a - \mu}{\sigma}\right) = \Phi\!\left(\frac{a-\mu}{\sigma}\right).$$
Useful facts: $\Phi(-z) = 1 - \Phi(z)$, $P(X > a) = 1 - P(X < a)$, $P(a < X < b) = P(X < b) - P(X < a)$.

**Inverse normal.** To find $a$ with $P(X < a) = q$, find $z$ with $\Phi(z) = q$ (calculator "inverse normal"), then $a = \mu + z\sigma$. Common values (to 4 d.p.):

| $\Phi(z)$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.975 | 0.99 | 0.995 |
|---|---|---|---|---|---|---|---|---|
| $z$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 |

**Finding unknown $\mu$ and/or $\sigma$.** Turn each given probability into a statement about $Z$, so $\dfrac{a - \mu}{\sigma} = z$. One unknown needs one equation; two unknowns need two simultaneous equations
$$a_1 = \mu + z_1\sigma, \qquad a_2 = \mu + z_2\sigma.$$
Take care with signs: a value **below** the mean has a **negative** $z$. A sketch helps.

**Normal approximation to the binomial.** If $X \sim B(n, p)$ with $n$ large and $p$ close to 0.5 (a common rule: $np > 5$ and $n(1-p) > 5$), then
$$X \approx Y \sim N\big(np,\ np(1-p)\big).$$
A **continuity correction** is needed because a discrete value $r$ is represented by the interval $r - 0.5 < Y < r + 0.5$:

| Binomial | Normal |
|---|---|
| $P(X = r)$ | $P(r - 0.5 < Y < r + 0.5)$ |
| $P(X \le r)$ | $P(Y < r + 0.5)$ |
| $P(X < r)$ | $P(Y < r - 0.5)$ |
| $P(X \ge r)$ | $P(Y > r - 0.5)$ |
| $P(X > r)$ | $P(Y > r + 0.5)$ |

The approximation is less good when $p$ is far from 0.5, because the binomial distribution is then skewed.

**Modelling.** A normal model may be reasonable for measurements such as lengths, masses and times when the data are roughly symmetric and unimodal. It gives a small (often negligible) probability to impossible values such as negative lengths, which is a criticism worth mentioning.

**How to write answers.** Define the variable and its distribution, write the probability statement, show the standardisation (the method mark is often for $\frac{a - \mu}{\sigma}$), then give the probability to 4 d.p. or a value to 3 s.f.

## Worked examples

:::example
The lengths, $L$ mm, of bolts made by a machine are modelled as $L \sim N(42.0, 0.8^2)$.

(a) Find $P(L < 43.0)$. **(2)**

(b) Find the proportion of bolts with lengths between 41.5 mm and 43.2 mm. **(3)**

(c) Find the length $l$ such that 5% of bolts are longer than $l$ mm. **(3)**

*(Total 8 marks)*

**Solution**

(a) $P(L < 43.0) = P\!\left(Z < \dfrac{43.0 - 42.0}{0.8}\right) = P(Z < 1.25) = \boldsymbol{0.8944}$.
**M1** for standardising, **A1** for 0.8944.

(b) $P(41.5 < L < 43.2) = P(-0.625 < Z < 1.5) = 0.9332 - 0.2660 = \boldsymbol{0.6672}$.
**M1** standardising at least one end, **M1** for $P(L<43.2) - P(L<41.5)$, **A1** 0.6672.

(c) $P(L > l) = 0.05 \Rightarrow P(L < l) = 0.95 \Rightarrow \dfrac{l - 42.0}{0.8} = 1.6449$, so $l = 42.0 + 1.6449 \times 0.8 = 43.316$, **$l = 43.3$ mm** (3 s.f.).
**M1** for $\pm 1.6449$ (or awrt 1.645) used, **M1** for $\dfrac{l - 42.0}{0.8} = 1.6449$, **A1** 43.3.
:::

:::example
The time, $T$ minutes, taken for a courier to deliver a parcel is modelled by a normal distribution. 15% of deliveries take longer than 40 minutes and 20% take less than 25 minutes.

(a) Find the mean and the standard deviation of $T$. **(6)**

(b) Find $P(T < 30)$. **(2)**

*(Total 8 marks)*

**Solution**

(a) $P(T > 40) = 0.15 \Rightarrow P(T < 40) = 0.85 \Rightarrow \dfrac{40 - \mu}{\sigma} = 1.0364$.
$P(T < 25) = 0.20 \Rightarrow \dfrac{25 - \mu}{\sigma} = -0.8416$.
So $40 = \mu + 1.0364\sigma$ and $25 = \mu - 0.8416\sigma$. Subtracting: $15 = 1.8780\sigma$, so $\sigma = 7.987$, and $\mu = 40 - 1.0364 \times 7.987 = 31.72$.
**$\mu = 31.7$ minutes, $\sigma = 7.99$ minutes** (3 s.f.).
**M1** standardising with $\mu$ and $\sigma$, **B1** 1.0364 (awrt 1.04), **B1** $-0.8416$ (awrt $-0.842$, sign correct), **M1** solving simultaneously, **A1** $\sigma = 7.99$, **A1** $\mu = 31.7$.

(b) $P(T < 30) = P\!\left(Z < \dfrac{30 - 31.72}{7.987}\right) = P(Z < -0.2156) = \boldsymbol{0.4146}$ (accept 0.414–0.415).
**M1** standardising with their values, **A1**.
:::

:::example
A survey suggests that 45% of adults in a town use a particular library. A random sample of 80 adults is taken and $X$ is the number who use the library.

(a) Explain why a normal approximation to the distribution of $X$ is suitable. **(1)**

(b) Write down the mean and variance of the approximating normal distribution. **(2)**

(c) Use the normal approximation to estimate $P(X \ge 40)$. **(3)**

(d) The exact binomial value is $P(X \ge 40) = 0.2154$. Comment on the accuracy of your approximation. **(1)**

*(Total 7 marks)*

**Solution**

(a) $X \sim B(80, 0.45)$: $n = 80$ is large and $p = 0.45$ is close to 0.5 (also $np = 36 > 5$ and $n(1-p) = 44 > 5$). **B1**

(b) Mean $np = 36$, variance $np(1-p) = 80 \times 0.45 \times 0.55 = 19.8$, so $Y \sim N(36, 19.8)$. **B1 B1**

(c) $P(X \ge 40) \approx P(Y > 39.5) = P\!\left(Z > \dfrac{39.5 - 36}{\sqrt{19.8}}\right) = P(Z > 0.7866) = \boldsymbol{0.2158}$.
**M1** continuity correction 39.5, **M1** standardising with $\sqrt{19.8}$, **A1** 0.2158 (awrt 0.216).

(d) The approximation (0.2158) differs from the exact value by only 0.0004, so it is very accurate. **B1**
:::

## Common mistakes

:::warning
- Using the variance instead of the standard deviation when standardising: for $N(36, 19.8)$ divide by $\sqrt{19.8}$, not 19.8.
- Losing the minus sign for a value below the mean, for example writing $\frac{25 - \mu}{\sigma} = 0.8416$ instead of $-0.8416$.
- Using the wrong $z$ for an upper-tail probability: $P(X > a) = 0.15$ needs $\Phi(z) = 0.85$, so $z = 1.0364$, not $\Phi^{-1}(0.15)$ with the wrong sign.
- Forgetting the continuity correction, or applying it the wrong way (for example $P(X > 50) \approx P(Y > 49.5)$, which should be $P(Y > 50.5)$).
- Rounding $z$-values or intermediate $\mu$, $\sigma$ to 2 s.f., which makes final answers inaccurate.
:::

## Practice questions

:::exercise (4 marks)
The random variable $X \sim N(30, 5^2)$. Find

(a) $P(X < 36)$ **(1)**

(b) $P(X > 27)$ **(1)**

(c) $P(24 < X < 33)$ **(2)**

::solution
$X \sim N(30, 5^2)$.

(a) $P(X < 36) = P(Z < 1.2) = \boldsymbol{0.8849}$.
- B1: 0.8849.

(b) $P(X > 27) = P(Z > -0.6) = P(Z < 0.6) = \boldsymbol{0.7257}$.
- B1: 0.7257.

(c) $P(24 < X < 33) = P(-1.2 < Z < 0.6) = 0.7257 - 0.1151 = \boldsymbol{0.6107}$.
- M1: standardising both ends, or $P(X<33) - P(X<24)$.
- A1: 0.6107 (accept 0.6106–0.6107).
:::

:::exercise (5 marks)
The masses, $M$ grams, of apples from an orchard are modelled as $M \sim N(150, 12^2)$.

(a) Find the probability that a randomly chosen apple has a mass greater than 170 g. **(2)**

(b) Find the proportion of apples with masses between 140 g and 165 g. **(3)**

::solution
(a) $P(M > 170) = P\!\left(Z > \dfrac{170 - 150}{12}\right) = P(Z > 1.6667) = \boldsymbol{0.0478}$.
- M1: standardising $\frac{170 - 150}{12}$.
- A1: 0.0478.

(b) $P(140 < M < 165) = P(-0.8333 < Z < 1.25) = 0.8944 - 0.2023 = \boldsymbol{0.6920}$.
- M1: standardising at least one end correctly.
- M1: $P(M < 165) - P(M < 140)$.
- A1: 0.6920 (accept 0.692).
:::

:::exercise (6 marks)
The random variable $Y \sim N(64, 9^2)$.

(a) Find $a$ such that $P(Y < a) = 0.9$. **(2)**

(b) Find $b$ such that $P(Y > b) = 0.3$. **(2)**

(c) Find $c$ such that $P(64 - c < Y < 64 + c) = 0.8$. **(2)**

::solution
$Y \sim N(64, 9^2)$.

(a) $\dfrac{a - 64}{9} = 1.2816 \Rightarrow a = 64 + 11.53 = \boldsymbol{75.5}$ (3 s.f.).
- M1: $\frac{a - 64}{9} = \pm 1.2816$ (awrt 1.28).
- A1: 75.5.

(b) $P(Y < b) = 0.7 \Rightarrow \dfrac{b - 64}{9} = 0.5244 \Rightarrow b = 64 + 4.720 = \boldsymbol{68.7}$ (3 s.f.).
- M1: $\frac{b - 64}{9} = 0.5244$ (awrt 0.524).
- A1: 68.7.

(c) By symmetry, $P(Y < 64 + c) = 0.9$, so $\dfrac{c}{9} = 1.2816$ and $c = \boldsymbol{11.5}$ (3 s.f.).
- M1: using symmetry to get $P(Y < 64 + c) = 0.9$ (or $0.1$ in the lower tail).
- A1: 11.5.
:::

:::exercise (6 marks)
The heights, $H$ cm, of seedlings after three weeks are modelled as $H \sim N(25, \sigma^2)$. 12% of seedlings are taller than 30 cm.

(a) Find $\sigma$. **(3)**

(b) Write down $P(H < 20)$, giving a reason. **(1)**

(c) Find $P(22 < H < 28)$. **(2)**

::solution
(a) $P(H > 30) = 0.12 \Rightarrow P(H < 30) = 0.88 \Rightarrow \dfrac{30 - 25}{\sigma} = 1.1750$, so $\sigma = \dfrac{5}{1.1750} = 4.255$, **$\sigma = 4.26$ cm** (3 s.f.).
- M1: standardising $\frac{30 - 25}{\sigma}$.
- B1: 1.1750 (awrt 1.17 or 1.18).
- A1: 4.26 (awrt).

(b) 20 is the same distance below the mean as 30 is above it, so by symmetry $P(H < 20) = \boldsymbol{0.12}$.
- B1: 0.12 with reason (symmetry).

(c) $P(22 < H < 28) = P(-0.7050 < Z < 0.7050) = 2\Phi(0.7050) - 1 = \boldsymbol{0.519}$ (3 s.f.; calculator 0.5192).
- M1: standardising with their $\sigma$.
- A1: 0.519 (accept 0.519–0.520).
:::

:::exercise (7 marks)
The time, $T$ minutes, taken by students to finish an online quiz is normally distributed with standard deviation 4.5 minutes. 30% of students take longer than 20 minutes.

(a) Find the mean of $T$. **(3)**

(b) Find the proportion of students who finish in less than 15 minutes. **(2)**

(c) Find the time $t$ such that 5% of students take longer than $t$ minutes. **(2)**

::solution
(a) $P(T > 20) = 0.3 \Rightarrow P(T < 20) = 0.7 \Rightarrow \dfrac{20 - \mu}{4.5} = 0.5244$, so $\mu = 20 - 4.5 \times 0.5244 = 17.64$, **$\mu = 17.6$ minutes** (3 s.f.).
- M1: standardising $\frac{20 - \mu}{4.5}$.
- B1: 0.5244 (awrt 0.524).
- A1: 17.6.

(b) $P(T < 15) = P\!\left(Z < \dfrac{15 - 17.64}{4.5}\right) = P(Z < -0.5867) = \boldsymbol{0.279}$ (calculator 0.2787).
- M1: standardising with their $\mu$.
- A1: 0.279 (accept 0.278–0.279).

(c) $\dfrac{t - 17.64}{4.5} = 1.6449 \Rightarrow t = 17.64 + 7.402 = \boldsymbol{25.0}\ \textbf{minutes}$ (3 s.f.).
- M1: $\frac{t - \mu}{4.5} = 1.6449$.
- A1: 25.0.
:::

:::exercise (7 marks)
The times, $T$ minutes, taken by members of a running club to complete a 5 km course are modelled by a normal distribution. 10% of members take less than 22 minutes and 25% take more than 30 minutes.

(a) Find the mean and the standard deviation of $T$. **(5)**

(b) Find the probability that a randomly chosen member takes more than 32 minutes. **(2)**

::solution
(a) $P(T < 22) = 0.1 \Rightarrow \dfrac{22 - \mu}{\sigma} = -1.2816$; $P(T > 30) = 0.25 \Rightarrow \dfrac{30 - \mu}{\sigma} = 0.6745$.
So $22 = \mu - 1.2816\sigma$ and $30 = \mu + 0.6745\sigma$. Subtracting: $8 = 1.9561\sigma$, so $\sigma = 4.090$ and $\mu = 22 + 1.2816 \times 4.090 = 27.24$.
**$\mu = 27.2$ minutes, $\sigma = 4.09$ minutes** (3 s.f.).
- M1: standardising with $\mu$ and $\sigma$ in at least one equation.
- B1: $-1.2816$ and $0.6745$ (awrt, signs correct).
- M1: solving the simultaneous equations.
- A1: $\sigma = 4.09$.
- A1: $\mu = 27.2$.

(b) $P(T > 32) = P\!\left(Z > \dfrac{32 - 27.24}{4.090}\right) = P(Z > 1.1635) = \boldsymbol{0.122}$ (calculator 0.1223).
- M1: standardising with their values.
- A1: 0.122 (accept 0.122–0.123).
:::

:::exercise (7 marks)
The diameters, $D$ mm, of pistons made by a machine are modelled as $D \sim N(80.00, 0.15^2)$. A piston is accepted only if $79.75 < D < 80.30$; otherwise it is rejected.

(a) Find the proportion of pistons that are rejected. **(3)**

(b) Five pistons are chosen at random. Find the probability that exactly one of them is rejected. **(2)**

The machine is adjusted. The mean stays at 80.00 mm but the standard deviation changes to $\sigma$ mm, so that only 1% of pistons are rejected for being too large ($D \ge 80.30$).

(c) Find $\sigma$. **(2)**

::solution
(a) $P(D < 79.75) = P(Z < -1.6667) = 0.0478$; $P(D > 80.30) = P(Z > 2) = 0.0228$.
Proportion rejected $= 0.0478 + 0.0228 = \boldsymbol{0.0705}$ (4 d.p.; using unrounded values 0.04779 + 0.02275 = 0.07054).
- M1: standardising either limit.
- M1: adding the two tails (or $1 - P(79.75 < D < 80.30)$).
- A1: 0.0705.

(b) Let $R \sim B(5, 0.0705)$. $P(R = 1) = 5(0.0705)(0.9295)^4 = \boldsymbol{0.263}$ (3 s.f.).
- M1: $5p(1-p)^4$ with their $p$.
- A1: 0.263.

(c) $P(D \ge 80.30) = 0.01 \Rightarrow \dfrac{0.30}{\sigma} = 2.3263$, so $\sigma = \dfrac{0.30}{2.3263} = \boldsymbol{0.129}\ \textbf{mm}$ (3 s.f.).
- M1: $\frac{80.30 - 80.00}{\sigma} = 2.3263$ (awrt 2.33).
- A1: 0.129.
:::

:::exercise (8 marks)
The random variable $X \sim B(120, 0.4)$.

(a) Explain why $X$ can be approximated by a normal distribution. **(1)**

(b) State the mean and variance of this normal distribution. **(2)**

(c) Use the normal approximation to estimate $P(X \le 45)$. **(3)**

(d) Use the normal approximation to estimate $P(40 < X < 55)$. **(2)**

::solution
(a) $n = 120$ is large and $p = 0.4$ is close to 0.5 ($np = 48 > 5$, $n(1-p) = 72 > 5$).
- B1: valid reason.

(b) Mean $= 120 \times 0.4 = \boldsymbol{48}$; variance $= 120 \times 0.4 \times 0.6 = \boldsymbol{28.8}$.
- B1: 48.
- B1: 28.8.

(c) $Y \sim N(48, 28.8)$. $P(X \le 45) \approx P(Y < 45.5) = P\!\left(Z < \dfrac{45.5 - 48}{\sqrt{28.8}}\right) = P(Z < -0.4658) = \boldsymbol{0.321}$ (calculator 0.3207).
- M1: continuity correction 45.5.
- M1: standardising with $\sqrt{28.8}$.
- A1: 0.321 (awrt). (The exact binomial value is 0.3225.)

(d) $P(40 < X < 55) = P(41 \le X \le 54) \approx P(40.5 < Y < 54.5) = P(-1.3975 < Z < 1.2112) = \boldsymbol{0.806}$ (calculator 0.8060).
- M1: both continuity corrections 40.5 and 54.5.
- A1: 0.806 (awrt).
:::

:::exercise (8 marks)
In a city, 35% of commuters cycle to work. A random sample of 200 commuters is taken.

(a) Use a suitable approximation to estimate the probability that at least 80 of them cycle to work. **(4)**

(b) Use the same approximation to estimate the probability that exactly 70 of them cycle to work. **(3)**

(c) Explain why a continuity correction is used in this approximation. **(1)**

::solution
(a) $X \sim B(200, 0.35)$; $np = 70$, $np(1-p) = 45.5$, so use $Y \sim N(70, 45.5)$.
$P(X \ge 80) \approx P(Y > 79.5) = P\!\left(Z > \dfrac{79.5 - 70}{\sqrt{45.5}}\right) = P(Z > 1.4084) = \boldsymbol{0.0795}$ (4 d.p.).
- B1: $N(70, 45.5)$.
- M1: continuity correction 79.5.
- M1: standardising with $\sqrt{45.5}$.
- A1: 0.0795 (awrt 0.0795; exact binomial 0.0805).

(b) $P(X = 70) \approx P(69.5 < Y < 70.5) = P(-0.0741 < Z < 0.0741) = \boldsymbol{0.0591}$ (4 d.p.).
- M1: interval 69.5 to 70.5.
- M1: standardising and subtracting.
- A1: 0.0591.

(c) The binomial distribution is discrete but the normal distribution is continuous, so each whole number $r$ is represented by the interval from $r - 0.5$ to $r + 0.5$.
- B1: discrete versus continuous explanation.
:::

:::exercise (10 marks)
The lifetimes, $L$ hours, of a type of battery are modelled by a normal distribution. 2.5% of batteries last longer than 520 hours and 10% last less than 430 hours.

(a) Find the mean and the standard deviation of $L$. **(5)**

(b) Find the probability that a randomly chosen battery lasts longer than 500 hours. **(2)**

The batteries are sold in packs of 6. The lifetimes of batteries in a pack are independent.

(c) Find the probability that at most one battery in a pack lasts less than 430 hours. **(3)**

::solution
(a) $P(L > 520) = 0.025 \Rightarrow \dfrac{520 - \mu}{\sigma} = 1.9600$; $P(L < 430) = 0.1 \Rightarrow \dfrac{430 - \mu}{\sigma} = -1.2816$.
Subtracting: $90 = 3.2416\sigma$, so $\sigma = 27.76$, and $\mu = 520 - 1.96 \times 27.76 = 465.6$.
**$\mu = 466$ hours (465.6), $\sigma = 27.8$ hours** (3 s.f.).
- M1: standardising with $\mu$ and $\sigma$.
- B1: 1.96 and $-1.2816$ (awrt, signs correct).
- M1: solving simultaneously.
- A1: $\sigma = 27.8$.
- A1: $\mu = 466$.

(b) $P(L > 500) = P\!\left(Z > \dfrac{500 - 465.6}{27.76}\right) = P(Z > 1.2396) = \boldsymbol{0.108}$ (calculator 0.1076).
- M1: standardising with their values.
- A1: 0.108 (accept 0.107–0.108).

(c) $P(L < 430) = 0.1$ exactly, so the number in a pack lasting less than 430 hours is $W \sim B(6, 0.1)$.
$P(W \le 1) = 0.9^6 + 6(0.1)(0.9)^5 = 0.531441 + 0.354294 = \boldsymbol{0.886}$ (3 s.f.; 0.8857).
- B1: $p = 0.1$ used in $B(6, 0.1)$.
- M1: $P(W = 0) + P(W = 1)$.
- A1: 0.886.
:::

:::exercise (11 marks)
The marks, $X$, in a large national examination are modelled as $X \sim N(58, 12^2)$.

(a) Find the proportion of candidates who score more than 75. **(2)**

(b) The top 8% of candidates are awarded a distinction. Find the minimum mark needed for a distinction. **(3)**

(c) A candidate is chosen at random from those who scored more than 50. Find the probability that this candidate scored more than 75. **(3)**

(d) A class of 30 candidates may be regarded as a random sample. Find the probability that more than 3 of them score more than 75. **(3)**

::solution
$X \sim N(58, 12^2)$.

(a) $P(X > 75) = P(Z > 1.4167) = \boldsymbol{0.0783}$ (4 d.p.).
- M1: standardising $\frac{75 - 58}{12}$.
- A1: 0.0783.

(b) $P(X > m) = 0.08 \Rightarrow \dfrac{m - 58}{12} = 1.4051 \Rightarrow m = 58 + 16.86 = 74.86$.
The minimum mark is **74.9** (3 s.f.), i.e. a mark of 75 if marks are whole numbers.
- M1: $\frac{m - 58}{12} = \pm z$.
- B1: 1.4051 (awrt 1.41).
- A1: 74.9 (or 75 with reason).

(c) $P(X > 75 \mid X > 50) = \dfrac{P(X > 75)}{P(X > 50)}$, since scoring over 75 implies scoring over 50.
$P(X > 50) = P(Z > -0.6667) = 0.7475$. So the probability is $\dfrac{0.0783}{0.7475} = \boldsymbol{0.105}$ (3 s.f.; 0.1047).
- M1: conditional probability with $P(X > 75)$ in the numerator and $P(X > 50)$ in the denominator.
- B1: 0.7475.
- A1: 0.105.

(d) Let $N \sim B(30, 0.0783)$. $P(N > 3) = 1 - P(N \le 3) = 1 - 0.7950 = \boldsymbol{0.205}$ (3 s.f.).
- M1: $B(30, \text{their (a)})$.
- M1: $1 - P(N \le 3)$.
- A1: 0.205 (accept 0.204–0.205).
:::

:::exercise (12 marks)
An airline finds that 8% of passengers who book a seat on a certain flight do not turn up. The plane has 180 seats and the airline sells 190 tickets for each flight. Let $Y$ be the number of ticket holders who do not turn up, and model $Y \sim B(190, 0.08)$.

(a) Give one reason why the binomial model might not be valid in this context. **(2)**

(b) Find the mean and the variance of $Y$. **(2)**

(c) The flight is *overbooked* if more than 180 ticket holders turn up. Explain why this happens exactly when $Y \le 9$, and use a normal approximation to estimate the probability that the flight is overbooked. **(4)**

(d) The exact binomial probability is $P(Y \le 9) = 0.0562$. Comment on the accuracy of your approximation and give a reason for any difference. **(2)**

(e) Using your answer to (c), find the probability that at least one of 30 such flights, which may be treated as independent, is overbooked. **(2)**

::solution
(a) For example: passengers often travel in groups (families, colleagues), so if one does not turn up the others in the group are also likely not to turn up, so the events are not independent; or the probability of not turning up may vary between passengers (for example business travellers with flexible tickets).
- B1: identifies independence or constant probability.
- B1: reason in context.

(b) $E(Y) = 190 \times 0.08 = \boldsymbol{15.2}$; $\operatorname{Var}(Y) = 190 \times 0.08 \times 0.92 = \boldsymbol{13.984}$ (13.98 to 4 s.f.).
- B1: 15.2.
- B1: 13.984.

(c) The number who turn up is $190 - Y$. $190 - Y > 180 \iff Y < 10 \iff Y \le 9$.
Approximate by $W \sim N(15.2, 13.984)$:
$P(Y \le 9) \approx P(W < 9.5) = P\!\left(Z < \dfrac{9.5 - 15.2}{\sqrt{13.984}}\right) = P(Z < -1.5243) = \boldsymbol{0.0637}$ (4 d.p.).
- B1: correct explanation $190 - Y > 180 \Rightarrow Y \le 9$.
- M1: continuity correction 9.5.
- M1: standardising with $\sqrt{13.984}$.
- A1: 0.0637 (awrt 0.064).

(d) The approximation (0.0637) is about 0.0075 larger than the exact value, an error of about 13%, so it is only moderately accurate. This is because $p = 0.08$ is far from 0.5, so the binomial distribution is noticeably skewed and a symmetric normal curve does not fit it well.
- B1: comment comparing the values.
- B1: reason ($p$ not close to 0.5 / distribution skewed).

(e) $P(\text{at least one overbooked}) = 1 - (1 - 0.0637)^{30} = 1 - 0.9363^{30} = \boldsymbol{0.861}$ (3 s.f.).
- M1: $1 - (1 - \text{their (c)})^{30}$.
- A1: 0.861.
:::

</div>
