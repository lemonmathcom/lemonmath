---
title: Đề luyện A-level Statistics
description: "Đề luyện A-level Statistics: 8 câu, 75 điểm, 90 phút, được dùng máy tính, có lời giải và thang điểm từng bước."
minutes: 90
type: pack
textlang: en
---

Đề đi từ dễ đến khó và phủ cả sáu gói Thống kê. Bạn bấm giờ 90 phút, rồi tự chấm theo thang điểm: M cho phương pháp, A cho kết quả, B cho ý độc lập.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Instructions

- **Time allowed:** 1 hour 30 minutes.
- **Total marks:** 75. There are 8 questions. Answer **all** of them.
- The number of marks for each part is shown in brackets, e.g. (3).
- **You may use a calculator.** Statistical tables are not supplied: use your calculator for binomial and normal probabilities and for inverse normal values.
- No value of $g$ is needed in this paper.
- Show your working: marks are given for correct methods even if the final answer is wrong.
- Give probabilities to 4 decimal places and other non-exact answers to 3 significant figures, unless a question says otherwise.
- Standard deviations of data use the divisor $n$. For quartiles of listed data, use the $\frac{n}{4}$ rule: if $\frac{n}{4}$ is not a whole number, round up and take that value; if it is a whole number, take the mean of that value and the next one (similarly for $\frac{n}{2}$ and $\frac{3n}{4}$).
- In a two-tailed hypothesis test, the probability of rejection in each tail must not exceed half the significance level.

| Question | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Total |
|---|---|---|---|---|---|---|---|---|---|
| Marks | 8 | 8 | 9 | 9 | 10 | 10 | 11 | 10 | 75 |

## Questions

:::exercise (8 marks)
The masses, in grams, of 14 apples picked from one tree are

92, 105, 98, 110, 87, 101, 96, 140, 103, 99, 94, 108, 100, 97

(a) Find the median and the lower and upper quartiles of the masses. (3)

An outlier is a value that is more than $1.5\times$ the interquartile range below the lower quartile or above the upper quartile.

(b) Show that 140 is an outlier and that there are no other outliers. (2)

For these masses, $x$ grams, $\sum x = 1430$ and $\sum x^2 = 148\,098$.

(c) Find the mean and the standard deviation of the masses. (3)

::solution
(a) In order: 87, 92, 94, 96, 97, 98, 99, 100, 101, 103, 105, 108, 110, 140 ($n = 14$).
- $\frac{n}{2} = 7$ (whole number), so the median is the mean of the 7th and 8th values: $\frac{99 + 100}{2} = \boldsymbol{99.5}\ \textbf{g}$.
- $\frac{n}{4} = 3.5$, round up to the 4th value: $Q_1 = \boldsymbol{96}\ \textbf{g}$.
- $\frac{3n}{4} = 10.5$, round up to the 11th value: $Q_3 = \boldsymbol{105}\ \textbf{g}$.

**Mark scheme**

- B1: median 99.5.
- B1: $Q_1 = 96$.
- B1: $Q_3 = 105$.

(b) $\text{IQR} = 105 - 96 = 9$, so $1.5 \times 9 = 13.5$.
Upper limit $105 + 13.5 = 118.5$; lower limit $96 - 13.5 = 82.5$.
$140 > 118.5$, so 140 is an outlier. The next largest value is $110 < 118.5$, and the smallest value is $87 > 82.5$, so **there are no other outliers**.
- M1: finds at least one limit, $Q_3 + 1.5\times\text{IQR}$ or $Q_1 - 1.5\times\text{IQR}$, with their quartiles.
- A1: both limits 118.5 and 82.5, with a comparison showing 140 is an outlier and 87 (and 110) are not.

(c) $\bar{x} = \dfrac{1430}{14} = 102.142\ldots = \boldsymbol{102}\ \textbf{g}$ (3 s.f.).
$\sigma^2 = \dfrac{148\,098}{14} - \left(\dfrac{1430}{14}\right)^2 = 10\,578.43 - 10\,433.16 = 145.27$, so $\sigma = \boldsymbol{12.1}\ \textbf{g}$ (3 s.f.).
- M1: $\dfrac{1430}{14}$.
- M1: $\dfrac{148\,098}{14} - \bar{x}^2$ (square root not needed for this mark).
- A1: mean 102 (awrt 102.1) and s.d. 12.1 (awrt 12.05).
:::

:::exercise (8 marks)
At an indoor climbing centre, $B$ is the event that a randomly chosen member books bouldering sessions and $R$ is the event that the member books rope-climbing sessions. It is known that
$$P(B) = 0.55, \qquad P(R) = 0.4, \qquad P(B \cap R') = 0.35 .$$

(a) Find the probabilities of the four regions $B \cap R$, $B \cap R'$, $B' \cap R$ and $B' \cap R'$, and show them in a table. (2)

(b) Find $P(B \mid R)$. (2)

(c) Determine, giving a reason, whether the events $B$ and $R$ are independent. (2)

Members under 14 years old are not allowed to book bouldering sessions. The event that a randomly chosen member is under 14 is $Y$, and $P(Y) = 0.15$.

(d) Find the probability that a member who does **not** book bouldering sessions is under 14. (2)

::solution
(a) $P(B \cap R) = P(B) - P(B \cap R') = 0.55 - 0.35 = 0.2$.
$P(B' \cap R) = P(R) - P(B \cap R) = 0.4 - 0.2 = 0.2$.
$P(B' \cap R') = 1 - 0.35 - 0.2 - 0.2 = 0.25$.

| | $R$ | $R'$ | Total |
|---|---|---|---|
| $B$ | **0.2** | 0.35 | 0.55 |
| $B'$ | **0.2** | **0.25** | 0.45 |
| Total | 0.4 | 0.6 | 1 |

- B1: $P(B \cap R) = 0.2$.
- B1: $P(B' \cap R) = 0.2$ and $P(B' \cap R') = 0.25$.

(b) $P(B \mid R) = \dfrac{P(B \cap R)}{P(R)} = \dfrac{0.2}{0.4} = \boldsymbol{0.5}$.
- M1: $\dfrac{P(B \cap R)}{P(R)}$ with their $P(B \cap R)$.
- A1: 0.5.

(c) $P(B) \times P(R) = 0.55 \times 0.4 = 0.22$, but $P(B \cap R) = 0.2 \ne 0.22$, so $B$ and $R$ are **not independent**. (Equivalently, $P(B \mid R) = 0.5 \ne 0.55 = P(B)$.)
- M1: a correct test, e.g. compares $P(B)P(R)$ with $P(B \cap R)$, or $P(B \mid R)$ with $P(B)$.
- A1: correct values and conclusion "not independent".

(d) No under-14 member books bouldering, so $Y \cap B = \varnothing$ and $Y \subseteq B'$. Hence $P(Y \cap B') = P(Y) = 0.15$ and
$$P(Y \mid B') = \frac{P(Y \cap B')}{P(B')} = \frac{0.15}{0.45} = \frac{1}{3} = \textbf{0.3333} \ (4 \text{ d.p.}).$$
- M1: $\dfrac{0.15}{P(B')}$ with $P(B') = 0.45$ (or $1 - 0.55$).
- A1: $\frac{1}{3}$ or 0.333.
:::

:::exercise (9 marks)
The number of parcels, $X$, delivered to a small office on a randomly chosen morning has the probability distribution

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $P(X = x)$ | 0.1 | $a$ | 0.3 | $b$ | 0.15 |

where $a$ and $b$ are constants. Given that $E(X) = 3.15$,

(a) find the value of $a$ and the value of $b$. (4)

(b) Find $\operatorname{Var}(X)$. (3)

The time, $T$ minutes, that the office manager spends dealing with the morning's parcels is modelled by $T = 4X + 5$.

(c) Find $E(T)$ and $\operatorname{Var}(T)$. (2)

::solution
(a) Sum of probabilities: $0.1 + a + 0.3 + b + 0.15 = 1 \Rightarrow a + b = 0.45$.
Mean: $1(0.1) + 2a + 3(0.3) + 4b + 5(0.15) = 3.15 \Rightarrow 1.75 + 2a + 4b = 3.15 \Rightarrow 2a + 4b = 1.4$, i.e. $a + 2b = 0.7$.
Subtracting: $b = 0.25$, then $a = 0.2$.
So **$a = 0.2$, $b = 0.25$**.
- M1: uses $\sum P(X = x) = 1$ to form an equation in $a$ and $b$.
- M1: uses $\sum x P(X = x) = 3.15$ to form a second equation.
- A1: $a = 0.2$.
- A1: $b = 0.25$.

(b) $E(X^2) = 1(0.1) + 4(0.2) + 9(0.3) + 16(0.25) + 25(0.15) = 0.1 + 0.8 + 2.7 + 4 + 3.75 = 11.35$.
$\operatorname{Var}(X) = 11.35 - 3.15^2 = 11.35 - 9.9225 = \boldsymbol{1.4275}$ (1.43 to 3 s.f.).
- M1: attempt at $\sum x^2 P(X = x)$ with their $a$, $b$.
- M1: $E(X^2) - 3.15^2$.
- A1: 1.4275 (awrt 1.43).

(c) $E(T) = 4 \times 3.15 + 5 = \boldsymbol{17.6}$ minutes; $\operatorname{Var}(T) = 4^2 \times 1.4275 = \boldsymbol{22.84}$ (22.8 to 3 s.f.).
- B1: $E(T) = 17.6$.
- B1ft: $\operatorname{Var}(T) = 16 \times$ their $\operatorname{Var}(X)$ (22.84).
:::

:::exercise (9 marks)
A seed company states that 85% of its sunflower seeds germinate. The seeds are sold in packets of 20. The random variable $X$ is the number of seeds in a packet that germinate, and $X$ is modelled as $B(20, 0.85)$.

(a) State one assumption about the seeds that is needed for this binomial model to be valid. (1)

(b) Find the probability that exactly 17 seeds in a packet germinate. (2)

(c) Find the probability that at least 18 seeds in a packet germinate. (2)

A packet is described as *poor* if fewer than 16 of its seeds germinate. A gardener buys 10 packets.

(d) Find the probability that at least 3 of the gardener's packets are poor. (4)

::solution
(a) For example: whether one seed germinates is **independent** of whether any other seed germinates; or each seed has the **same probability** (0.85) of germinating.
- B1: one correct assumption in context (independence or constant probability of germinating).

(b) $P(X = 17) = \dbinom{20}{17}(0.85)^{17}(0.15)^3 = \boldsymbol{0.2428}$ (4 d.p.).
- M1: $\binom{20}{17}p^{17}(1-p)^3$ with $p = 0.85$ (or calculator binomial pdf).
- A1: 0.2428.

(c) $P(X \ge 18) = 1 - P(X \le 17) = 1 - 0.5951 = \boldsymbol{0.4049}$ (4 d.p.).
- M1: $1 - P(X \le 17)$ (or $P(X = 18) + P(X = 19) + P(X = 20)$).
- A1: 0.4049.

(d) $P(\text{packet is poor}) = P(X \le 15) = 0.1702$ (4 d.p.).
Let $Y$ be the number of poor packets, $Y \sim B(10, 0.1702)$.
$P(Y \ge 3) = 1 - P(Y \le 2) = 1 - 0.7654 = \boldsymbol{0.2346}$ (4 d.p.). (Using the rounded value 0.1702 gives 0.2347.)
- M1: identifies $P(X \le 15)$ (not $P(X \le 16)$ or $P(X < 15)$).
- A1: 0.1702.
- M1: $B(10, \text{their } p)$ with $1 - P(Y \le 2)$.
- A1: awrt 0.235.
:::

:::exercise (10 marks)
A geography student records the altitude and the mean July temperature at 8 weather stations in a mountain region. The altitude, $x$, is measured in hundreds of metres and the mean July temperature, $y$, in °C. The altitudes range from 200 m to 2000 m. The results are summarised by
$$n = 8, \quad \sum x = 86, \quad \sum y = 139.7, \quad \sum x^2 = 1188, \quad \sum y^2 = 2491.39, \quad \sum xy = 1385.8 .$$

(a) Find $S_{xx}$, $S_{yy}$ and $S_{xy}$. (3)

(b) Calculate the product moment correlation coefficient between $x$ and $y$. (2)

(c) Find the equation of the regression line of $y$ on $x$, in the form $y = a + bx$. (3)

(d) Interpret the value of $b$ in the context of the question. (1)

(e) The student uses the regression line to estimate the mean July temperature at a summit with an altitude of 4500 m. Give a reason why this estimate is unreliable. (1)

::solution
(a) $S_{xx} = 1188 - \dfrac{86^2}{8} = 1188 - 924.5 = \boldsymbol{263.5}$.
$S_{yy} = 2491.39 - \dfrac{139.7^2}{8} = 2491.39 - 2439.51125 = 51.87875 = \boldsymbol{51.9}$ (3 s.f.).
$S_{xy} = 1385.8 - \dfrac{86 \times 139.7}{8} = 1385.8 - 1501.775 = -115.975 = \boldsymbol{-116}$ (3 s.f.).
- M1: correct method for at least one, e.g. $\sum x^2 - \dfrac{(\sum x)^2}{n}$.
- A1: two correct.
- A1: all three correct.

(b) $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}} = \dfrac{-115.975}{\sqrt{263.5 \times 51.87875}} = \boldsymbol{-0.992}$ (3 s.f.).
- M1: correct formula with their values.
- A1: −0.992 (awrt −0.99).

(c) $b = \dfrac{S_{xy}}{S_{xx}} = \dfrac{-115.975}{263.5} = -0.44013\ldots = -0.440$ (3 s.f.).
$\bar{x} = \dfrac{86}{8} = 10.75$, $\bar{y} = \dfrac{139.7}{8} = 17.4625$, so $a = \bar{y} - b\bar{x} = 17.4625 + 0.44013 \times 10.75 = 22.19\ldots = 22.2$ (3 s.f.).
**$y = 22.2 - 0.440x$**
- M1: $b = \dfrac{S_{xy}}{S_{xx}}$ with their values.
- M1: $a = \bar{y} - b\bar{x}$ with their $b$.
- A1: $y = 22.2 - 0.440x$ (accept $a$ awrt 22.2, $b$ awrt −0.44).

(d) For every 100 m increase in altitude, the mean July temperature falls by about **0.44 °C**.
- B1: interpretation in context with "100 m" (not just "1 unit") and a decrease of 0.44 °C.

(e) 4500 m corresponds to $x = 45$, which is far outside the range of the data (200 m to 2000 m), so this is **extrapolation**: the linear relationship may not continue at that altitude.
- B1: outside the range of the data / extrapolation.
:::

:::exercise (10 marks)
The time, $T$ minutes, taken by a ferry to cross a river estuary is modelled by $T \sim N(52, 3.5^2)$.

(a) Find $P(T > 58)$. (2)

(b) Find $P(48 < T < 55)$. (2)

(c) Find the value of $t$ such that 90% of crossings take less than $t$ minutes. (2)

On a second, shorter route, the crossing time, $W$ minutes, is modelled by $W \sim N(\mu, \sigma^2)$. Records show that 15% of crossings on this route take longer than 40 minutes and 20% take less than 31 minutes.

(d) Find the value of $\mu$ and the value of $\sigma$. (4)

::solution
(a) $P(T > 58) = P\!\left(Z > \dfrac{58 - 52}{3.5}\right) = P(Z > 1.7143) = 1 - 0.9568 = \boldsymbol{0.0432}$ (4 d.p.).
- M1: standardises, $\pm\dfrac{58 - 52}{3.5}$.
- A1: 0.0432.

(b) $P(48 < T < 55) = P(-1.1429 < Z < 0.8571) = 0.8043 - 0.1265 = \boldsymbol{0.6778}$ (4 d.p.).
- M1: standardises both 48 and 55 and subtracts the two cumulative probabilities.
- A1: 0.6778 (awrt 0.678).

(c) $P(T < t) = 0.9 \Rightarrow \dfrac{t - 52}{3.5} = 1.2816$, so $t = 52 + 1.2816 \times 3.5 = 56.49 = \boldsymbol{56.5}\ \textbf{minutes}$ (3 s.f.).
- M1: $\dfrac{t - 52}{3.5} = z$ with $|z| = 1.2816$ (awrt 1.28).
- A1: 56.5.

(d) $P(W > 40) = 0.15 \Rightarrow P(W < 40) = 0.85 \Rightarrow \dfrac{40 - \mu}{\sigma} = 1.0364$.
$P(W < 31) = 0.20 \Rightarrow \dfrac{31 - \mu}{\sigma} = -0.8416$.
So $40 = \mu + 1.0364\sigma$ and $31 = \mu - 0.8416\sigma$.
Subtracting: $9 = 1.8781\sigma \Rightarrow \sigma = 4.792\ldots = \boldsymbol{4.79}$ (3 s.f.).
Then $\mu = 31 + 0.8416 \times 4.792 = 35.03\ldots = \boldsymbol{35.0}$ (3 s.f.).
- B1: both $z$ values, 1.0364 and −0.8416 (awrt 1.04 and −0.842), with correct signs.
- M1: forms an equation of the form $\dfrac{40 - \mu}{\sigma} = z$ (or for 31).
- M1: solves the two simultaneous equations for $\mu$ or $\sigma$.
- A1: $\mu = 35.0$ and $\sigma = 4.79$ (awrt).
:::

:::exercise (11 marks)
Over a long period, 30% of the customers at a bakery have bought a hot drink with their order. The bakery changes its prices, and the manager wants to test whether the proportion of customers who buy a hot drink has changed. A random sample of 25 customers is taken, and $X$ is the number in the sample who buy a hot drink.

(a) Write down suitable hypotheses for this test. (1)

(b) Using a 5% significance level, find the critical region for $X$. (4)

(c) State the actual significance level of the test. (1)

In the sample, 12 customers buy a hot drink.

(d) State, with a reason, the conclusion of the test in context. (2)

The following month, the manager believes that the proportion of customers who buy a hot drink has **decreased**. In a new random sample of 40 customers, 5 buy a hot drink.

(e) Test, at the 1% significance level, whether there is evidence to support the manager's belief. State your hypotheses clearly. (3)

::solution
(a) $H_0: p = 0.3$, $H_1: p \ne 0.3$, where $p$ is the proportion of customers who buy a hot drink.
- B1: both hypotheses in terms of $p$ (or $\pi$), two-tailed.

(b) Under $H_0$, $X \sim B(25, 0.3)$. Each tail has probability at most 0.025.
Lower tail: $P(X \le 2) = 0.0090 \le 0.025$, but $P(X \le 3) = 0.0332 > 0.025$, so the lower tail is $X \le 2$.
Upper tail: $P(X \ge 12) = 1 - P(X \le 11) = 1 - 0.9558 = 0.0442 > 0.025$, but $P(X \ge 13) = 1 - P(X \le 12) = 1 - 0.9825 = 0.0175 \le 0.025$, so the upper tail is $X \ge 13$.
Critical region: **$X \le 2$ or $X \ge 13$**.
- M1: uses $B(25, 0.3)$ with a lower-tail probability (e.g. 0.0090 or 0.0332 seen).
- A1: $X \le 2$.
- M1: uses $1 - P(X \le 12)$ or $1 - P(X \le 11)$.
- A1: $X \ge 13$.

(c) Actual significance level $= P(X \le 2) + P(X \ge 13) = 0.008961 + 0.017470 = \boldsymbol{0.0264}$ (2.64%). (Adding the 4 d.p. values gives 0.0265, also accepted.)
- B1: awrt 0.0264 or 0.0265.

(d) 12 is **not** in the critical region (equivalently $P(X \ge 12) = 0.0442 > 0.025$), so do not reject $H_0$. There is insufficient evidence, at the 5% level, that the proportion of customers who buy a hot drink has changed.
- M1: correct comparison, e.g. 12 not in their critical region, or $0.0442 > 0.025$.
- A1: correct conclusion in context (not reject $H_0$; no evidence the proportion has changed).

(e) $H_0: p = 0.3$, $H_1: p < 0.3$. Under $H_0$, $Y \sim B(40, 0.3)$, where $Y$ is the number in the new sample who buy a hot drink.
$P(Y \le 5) = 0.0086$ (4 d.p.). Since $0.0086 < 0.01$, the result is significant: reject $H_0$. There is evidence at the 1% level that the proportion of customers who buy a hot drink has **decreased**, supporting the manager's belief.
(Alternatively: $P(Y \le 5) = 0.0086 \le 0.01$ and $P(Y \le 6) = 0.0238 > 0.01$, so the critical region is $Y \le 5$, and 5 lies in it.)
- B1: both hypotheses, one-tailed ($p < 0.3$).
- M1: uses $B(40, 0.3)$ to find $P(Y \le 5)$ (or the critical region).
- A1: 0.0086 (or CR $Y \le 5$) with correct conclusion in context.
:::

:::exercise (10 marks)
A machine fills bags with flour. The mass, $M$ grams, of flour in a bag is modelled by $M \sim N(1005, 4^2)$.

(a) Find the probability that a randomly chosen bag contains less than 1000 g. (2)

A box contains 60 bags, filled independently.

(b) Use a suitable normal approximation to find the probability that at least 10 bags in the box contain less than 1000 g. (4)

After the machine is serviced, the manager suspects that the mean mass of flour in a bag has decreased. The standard deviation is assumed to be still 4 g. A random sample of 16 bags has a mean mass of 1003.4 g.

(c) Test, at the 5% significance level, whether there is evidence that the mean mass has decreased. State your hypotheses clearly. (4)

::solution
(a) $P(M < 1000) = P\!\left(Z < \dfrac{1000 - 1005}{4}\right) = P(Z < -1.25) = \boldsymbol{0.1056}$ (4 d.p.).
- M1: standardises, $\pm\dfrac{1000 - 1005}{4}$.
- A1: 0.1056.

(b) Let $X$ be the number of bags in the box with less than 1000 g, so $X \sim B(60, 0.1056)$.
$np = 60 \times 0.10565 = 6.339$ and $np(1 - p) = 6.339 \times 0.89435 = 5.669$ (both $np$ and $n(1-p)$ exceed 5), so use $W \sim N(6.339, 5.669)$.
$$P(X \ge 10) \approx P(W > 9.5) = P\!\left(Z > \frac{9.5 - 6.339}{\sqrt{5.669}}\right) = P(Z > 1.3276) = \textbf{0.0922} \ (4 \text{ d.p.}).$$
(Using $p = 0.1056$ throughout gives 0.0919; accept answers that round to 0.092.)
- B1: mean 6.34 and variance 5.67 (awrt), using their $p$ from (a).
- M1: continuity correction, 9.5.
- M1: standardises with their mean and $\sqrt{\text{their variance}}$.
- A1: awrt 0.092.

(c) $H_0: \mu = 1005$, $H_1: \mu < 1005$, where $\mu$ is the mean mass (g) after servicing.
Under $H_0$, $\bar{M} \sim N\!\left(1005, \dfrac{4^2}{16}\right) = N(1005, 1^2)$.
$$z = \frac{1003.4 - 1005}{4/\sqrt{16}} = \frac{-1.6}{1} = -1.6 .$$
The critical value for a 5% lower-tail test is $-1.6449$. Since $-1.6 > -1.6449$ (equivalently $P(Z < -1.6) = 0.0548 > 0.05$), the result is not significant: do not reject $H_0$. There is **insufficient evidence**, at the 5% level, that the mean mass of flour in a bag has decreased.
- B1: both hypotheses in terms of $\mu$, one-tailed.
- M1: standardises using $\dfrac{4}{\sqrt{16}}$.
- A1: $z = -1.6$ (or $p = 0.0548$) compared with $-1.6449$ (or with 0.05).
- A1: correct conclusion in context (not reject $H_0$; no evidence the mean mass has decreased).

*(Total 10)*

**Paper total: 8 + 8 + 9 + 9 + 10 + 10 + 11 + 10 = 75 marks**
:::

## Which pack each question comes from

| Question | Topic | Pack |
|---|---|---|
| 1 | Median and quartiles of listed data, outliers ($1.5\times\text{IQR}$), mean and s.d. from $\sum x$, $\sum x^2$ | [A-level Thống kê 1: dữ liệu](lesson:alevel-stats-01-data) |
| 2 | Venn diagram regions, conditional probability, independence, mutually exclusive events | [A-level Thống kê 2: xác suất](lesson:alevel-stats-02-probability) |
| 3 | Probability distribution with unknowns, $E(X)$, $\operatorname{Var}(X)$, $E(aX+b)$, $\operatorname{Var}(aX+b)$ | [A-level Thống kê 3: biến ngẫu nhiên rời rạc](lesson:alevel-stats-03-discrete-rv) |
| 4 | Binomial assumptions, $P(X = r)$, cumulative probabilities, binomial of a binomial event | [A-level Thống kê 4: phân bố nhị thức](lesson:alevel-stats-04-binomial) |
| 5 | $S_{xx}, S_{yy}, S_{xy}$, product moment correlation coefficient, regression line, interpretation, extrapolation | [A-level Thống kê 6: tương quan và kiểm định](lesson:alevel-stats-06-correlation-hypothesis) |
| 6 | Normal probabilities, inverse normal, finding $\mu$ and $\sigma$ from two probabilities | [A-level Thống kê 5: phân bố chuẩn](lesson:alevel-stats-05-normal) |
| 7 | Binomial hypothesis tests: two-tailed critical region, actual significance level, one-tailed test | [A-level Thống kê 6: tương quan và kiểm định](lesson:alevel-stats-06-correlation-hypothesis) |
| 8 | Normal probability, normal approximation to the binomial with continuity correction, test for a normal mean with known variance | [A-level Thống kê 5: phân bố chuẩn](lesson:alevel-stats-05-normal); [A-level Thống kê 6: tương quan và kiểm định](lesson:alevel-stats-06-correlation-hypothesis) |

</div>
