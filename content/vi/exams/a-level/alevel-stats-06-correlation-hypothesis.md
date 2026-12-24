---
title: A-level Thống kê 6: tương quan và kiểm định
description: "Gói luyện A-level, hệ số tương quan, hồi quy, kiểm định giả thuyết: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Kiểm định giả thuyết chấm chặt ở cách viết: nêu hai giả thuyết, so sánh, rồi kết luận trong bối cảnh. Bạn tập viết trọn ba bước.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The product moment correlation coefficient from summary statistics, the least squares regression line, interpolation and extrapolation, the effect of coding, binomial hypothesis tests (one- and two-tailed, critical regions and actual significance levels) and the test for the mean of a normal distribution with known variance.

## Key ideas

### Correlation and regression

**Summary statistics.** For $n$ pairs $(x, y)$:
$$S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \qquad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}, \qquad S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n}.$$

**Product moment correlation coefficient (PMCC).**
$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}, \qquad -1 \le r \le 1.$$
$r$ close to $+1$: strong positive linear correlation; close to $-1$: strong negative linear correlation; close to 0: little or no **linear** correlation (there could still be a non-linear relationship). Correlation does not prove that one variable causes the other.

**Effect of coding.** If $u = \dfrac{x - a}{b}$ and $v = \dfrac{y - c}{d}$ with $b, d > 0$, then the PMCC of $u$ and $v$ equals the PMCC of $x$ and $y$. (If exactly one of $b$, $d$ is negative, the sign of $r$ changes.)

**Least squares regression line of $y$ on $x$.**
$$y = a + bx, \qquad b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\bar{x}.$$
The line passes through $(\bar x, \bar y)$ and minimises the sum of the squares of the vertical distances of the points from the line. Use it to predict $y$ from a given $x$ ($x$ is the explanatory, or independent, variable).

**Interpreting.** The gradient $b$ is the change in $y$ for each increase of 1 unit in $x$, in context. The intercept $a$ is the value of $y$ when $x = 0$, which may have no sensible meaning if 0 lies outside the data.

**Interpolation and extrapolation.** Estimating within the range of the $x$ data is **interpolation** and is usually reliable (especially when $|r|$ is close to 1). Estimating outside the range is **extrapolation** and is unreliable, because the linear relationship may not continue.

### Hypothesis testing

**Vocabulary.** The **null hypothesis** $H_0$ states the accepted value of the parameter (for example $p = 0.3$); the **alternative hypothesis** $H_1$ states how it is believed to have changed ($p > 0.3$, $p < 0.3$: one-tailed; $p \ne 0.3$: two-tailed). The **significance level** $\alpha$ is the probability threshold for rejecting $H_0$. The **critical region** is the set of values of the test statistic that lead to rejecting $H_0$; the **critical value** is the first value in it. The **actual significance level** is the probability of the test statistic falling in the critical region when $H_0$ is true (this is also the probability of incorrectly rejecting $H_0$).

**Binomial test for a proportion $p$.** Under $H_0$, $X \sim B(n, p_0)$.
- *Probability method:* for $H_1: p > p_0$ with observed value $x$, find $P(X \ge x)$; for $H_1: p < p_0$, find $P(X \le x)$. If this probability is less than $\alpha$, reject $H_0$.
- *Critical region method:* for a lower tail, the critical region is $X \le c$ where $c$ is the largest value with $P(X \le c) \le \alpha$; for an upper tail it is $X \ge c$ where $c$ is the smallest value with $P(X \ge c) \le \alpha$.
- *Two-tailed tests:* split $\alpha$ equally, so each tail has probability at most $\frac{\alpha}{2}$. The actual significance level is the sum of the two tail probabilities. (Some questions instead ask for each tail to be "as close as possible to" $\frac{\alpha}{2}$; this can give a different answer, so read the wording. In this pack each tail must **not exceed** $\frac{\alpha}{2}$.)

**Test for the mean of a normal distribution with known variance.** If $X \sim N(\mu, \sigma^2)$ and a random sample of size $n$ has mean $\bar X$, then under $H_0: \mu = \mu_0$,
$$\bar X \sim N\!\left(\mu_0, \frac{\sigma^2}{n}\right), \qquad Z = \frac{\bar x - \mu_0}{\sigma / \sqrt{n}} \sim N(0, 1).$$
Compare $z$ with the critical value (for example $\pm 1.6449$ for a 5% one-tailed test, $\pm 1.9600$ for a 5% two-tailed test, $\pm 2.5758$ for a 1% two-tailed test). For a continuous test statistic the actual significance level equals $\alpha$.

**How to write a conclusion.** Two parts are needed: a statement about $H_0$ ("reject $H_0$" / "do not reject $H_0$", or "the result is (not) significant") **and** a conclusion in context, written without certainty: "there is (in)sufficient evidence at the 5% level to suggest that the proportion of customers who … has increased". Never say "$H_0$ is proved true".

## Worked examples

:::example
A café owner records the maximum temperature, $x$ °C, and the number of iced drinks sold, $y$, on 8 days. The temperatures range from 14 °C to 29 °C. The summary statistics are:
$$n = 8,\ \sum x = 172,\ \sum y = 609,\ \sum x^2 = 3864,\ \sum y^2 = 48\,115,\ \sum xy = 13\,612.$$

(a) Find $S_{xx}$, $S_{yy}$ and $S_{xy}$. **(3)**

(b) Calculate the product moment correlation coefficient between $x$ and $y$. **(2)**

(c) Interpret your value in context. **(1)**

(d) Find the equation of the regression line of $y$ on $x$, in the form $y = a + bx$. **(3)**

(e) Estimate the number of iced drinks sold on a day with maximum temperature 20 °C, and comment on using the line for a day with maximum temperature 35 °C. **(2)**

*(Total 11 marks)*

**Solution**

(a) $S_{xx} = 3864 - \dfrac{172^2}{8} = 3864 - 3698 = \boldsymbol{166}$.
$S_{yy} = 48\,115 - \dfrac{609^2}{8} = 48\,115 - 46\,360.125 = \boldsymbol{1754.875}$ (1750 to 3 s.f.).
$S_{xy} = 13\,612 - \dfrac{172 \times 609}{8} = 13\,612 - 13\,093.5 = \boldsymbol{518.5}$.
**M1** for a correct method for any one, **A1** for two correct, **A1** for all three.

(b) $r = \dfrac{518.5}{\sqrt{166 \times 1754.875}} = \boldsymbol{0.961}$ (3 s.f.). **M1 A1**

(c) There is strong positive (linear) correlation: on hotter days more iced drinks tend to be sold. **B1**

(d) $b = \dfrac{518.5}{166} = 3.1235$; $\bar x = 21.5$, $\bar y = 76.125$; $a = 76.125 - 3.1235 \times 21.5 = 8.970$.
**$y = 8.97 + 3.12x$**. **M1** for $b = S_{xy}/S_{xx}$, **M1** for $a = \bar y - b\bar x$, **A1** for both coefficients awrt 8.97 and 3.12.

(e) $y = 8.970 + 3.1235 \times 20 = 71.4$, so about **71 drinks**. **B1**
35 °C lies outside the range of the data (14 °C to 29 °C), so this would be extrapolation and the estimate would be unreliable. **B1**
:::

:::example
A café states that 30% of customers who buy a coffee also buy a pastry. After a new display is installed, the manager believes this proportion has increased. In a random sample of 25 coffee customers, 12 also buy a pastry.

(a) Test, at the 5% significance level, whether there is evidence that the proportion has increased. State your hypotheses clearly. **(5)**

(b) Find the critical region for this test. **(2)**

A website claims that 25% of its visitors click on a particular link. A researcher plans to test whether this proportion is different, using a random sample of 40 visitors and a 5% significance level, with the probability of rejection in each tail not exceeding 0.025.

(c) Find the critical region for the researcher's test. **(4)**

(d) State the actual significance level of the researcher's test. **(1)**

*(Total 12 marks)*

**Solution**

(a) $H_0: p = 0.3$, $H_1: p > 0.3$, where $p$ is the proportion of coffee customers who buy a pastry. **B1**
Under $H_0$, $X \sim B(25, 0.3)$. **M1**
$P(X \ge 12) = 1 - P(X \le 11) = 1 - 0.9558 = 0.0442$. **M1 A1**
$0.0442 < 0.05$, so reject $H_0$. There is sufficient evidence at the 5% level to suggest that the proportion of coffee customers who buy a pastry has increased. **A1** (conclusion in context, dependent on correct probability)

(b) $P(X \ge 11) = 1 - P(X \le 10) = 1 - 0.9022 = 0.0978 > 0.05$ and $P(X \ge 12) = 0.0442 < 0.05$.
Critical region: **$X \ge 12$**. **M1** for considering $P(X \ge 11)$ and $P(X \ge 12)$, **A1** for $X \ge 12$.

(c) Under $H_0$, $Y \sim B(40, 0.25)$.
Lower tail: $P(Y \le 4) = 0.0160 \le 0.025$, $P(Y \le 5) = 0.0433 > 0.025$, so $Y \le 4$.
Upper tail: $P(Y \ge 16) = 1 - P(Y \le 15) = 1 - 0.9738 = 0.0262 > 0.025$; $P(Y \ge 17) = 1 - P(Y \le 16) = 1 - 0.9884 = 0.0116 \le 0.025$, so $Y \ge 17$.
Critical region: **$Y \le 4$ or $Y \ge 17$**.
**M1** for $B(40, 0.25)$ with a lower tail probability, **A1** $Y \le 4$, **M1** for $1 - P(Y \le 16)$ or $1 - P(Y \le 15)$, **A1** $Y \ge 17$.

(d) Actual significance level $= 0.0160 + 0.0116 = \boldsymbol{0.0276}$ (2.76%). **B1**
:::

:::example
The masses of cereal in boxes filled by a machine are normally distributed with standard deviation 6 g. The machine is supposed to deliver a mean mass of 500 g. A quality inspector suspects that the mean is less than 500 g. A random sample of 16 boxes has mean mass 497.1 g.

(a) State suitable hypotheses. **(1)**

(b) Test, at the 5% significance level, whether there is evidence to support the inspector's suspicion. **(5)**

(c) Find the critical region for $\bar X$ for this test. **(2)**

*(Total 8 marks)*

**Solution**

(a) $H_0: \mu = 500$, $H_1: \mu < 500$, where $\mu$ is the mean mass in grams. **B1**

(b) Under $H_0$, $\bar X \sim N\!\left(500, \dfrac{6^2}{16}\right) = N(500, 1.5^2)$. **M1**
$z = \dfrac{497.1 - 500}{1.5} = -1.933$. **M1 A1**
The critical value is $z = -1.6449$ (or $P(\bar X \le 497.1) = 0.0266 < 0.05$). **B1**
$-1.933 < -1.6449$, so reject $H_0$: there is sufficient evidence at the 5% level that the mean mass of cereal in a box is less than 500 g. **A1**

(c) $\dfrac{c - 500}{1.5} = -1.6449 \Rightarrow c = 500 - 2.467 = 497.53$. Critical region: **$\bar X < 497.5$ g** (to 4 s.f.; 3 s.f. would round to 498 and lose the needed precision). **M1 A1**
:::

## Common mistakes

:::warning
- Using $\sum x^2$ instead of $S_{xx}$ in the formula for $r$ or $b$, or forgetting to divide by $n$ in $\frac{(\sum x)^2}{n}$.
- Saying that correlation shows that one variable *causes* the other, or describing a value of $r$ without using the context.
- Testing $P(X = x)$ instead of the tail probability $P(X \ge x)$ or $P(X \le x)$.
- In two-tailed tests, comparing a single tail with $\alpha$ instead of $\frac{\alpha}{2}$ (or doubling the wrong thing).
- Using $\sigma$ instead of $\frac{\sigma}{\sqrt n}$ for the standard deviation of $\bar X$, or writing conclusions with certainty ("this proves the mean has fallen").
:::

## Practice questions

:::exercise (5 marks)
A teacher records the number of hours of revision, $x$, and the test score, $y$, of 6 students:
$$n = 6,\ \sum x = 36,\ \sum y = 353,\ \sum x^2 = 258,\ \sum y^2 = 21\,603,\ \sum xy = 2294.$$

(a) Find $S_{xx}$, $S_{yy}$ and $S_{xy}$. **(3)**

(b) Calculate the product moment correlation coefficient between $x$ and $y$. **(2)**

::solution
(a) $S_{xx} = 258 - \dfrac{36^2}{6} = 258 - 216 = \boldsymbol{42}$.
$S_{yy} = 21\,603 - \dfrac{353^2}{6} = 21\,603 - 20\,768.17 = \boldsymbol{834.83}$ (835 to 3 s.f.).
$S_{xy} = 2294 - \dfrac{36 \times 353}{6} = 2294 - 2118 = \boldsymbol{176}$.
- M1: correct method for at least one.
- A1: two correct.
- A1: all three correct.

(b) $r = \dfrac{176}{\sqrt{42 \times 834.83}} = \boldsymbol{0.940}$ (3 s.f.).
- M1: correct formula with their values.
- A1: 0.940 (awrt 0.94).
:::

:::exercise (5 marks)
For 12 weeks a household records the mean outside temperature, $x$ °C, and the gas used for heating, $y$ kWh. The temperatures range from 2 °C to 16 °C. The product moment correlation coefficient between $x$ and $y$ is $-0.83$ and the regression line of $y$ on $x$ is $y = 412 - 18.5x$.

(a) Describe the correlation between $x$ and $y$ in context. **(1)**

(b) The data are coded using $t = \dfrac{x - 10}{2}$ and $g = \dfrac{y}{1000}$. Write down the product moment correlation coefficient between $t$ and $g$. **(1)**

(c) Interpret the gradient of the regression line in context. **(1)**

(d) Estimate the gas used in a week when the mean outside temperature is 8 °C. **(1)**

(e) Comment on the reliability of using the line to estimate the gas used in a week with a mean outside temperature of 25 °C. **(1)**

::solution
(a) Strong negative correlation: in weeks with higher mean temperatures, less gas tends to be used for heating.
- B1: "negative" and context.

(b) **$-0.83$** (coding with positive scale factors does not change the PMCC).
- B1: $-0.83$.

(c) For each 1 °C increase in mean outside temperature, the gas used falls by about 18.5 kWh per week.
- B1: in context, including the size and direction.

(d) $y = 412 - 18.5 \times 8 = \boldsymbol{264}\ \textbf{kWh}$.
- B1: 264.

(e) 25 °C is outside the range of the data (2 °C to 16 °C), so this is extrapolation and unreliable (the line would also predict a negative value, which is impossible: $412 - 18.5 \times 25 = -50.5$).
- B1: extrapolation / outside the range of data.
:::

:::exercise (7 marks)
A dealer records the age, $x$ years, and the value, $y$ thousand pounds, of 8 cars of the same model. The ages range from 1 to 8 years.
$$n = 8,\ \sum x = 36,\ \sum y = 95.9,\ \sum x^2 = 204,\ \sum xy = 363.6.$$

(a) Find $S_{xx}$ and $S_{xy}$. **(2)**

(b) Find the equation of the regression line of $y$ on $x$. **(3)**

(c) Estimate the value of a car of this model that is 3.5 years old. **(1)**

(d) Explain why the regression line should not be used to estimate the value of a car that is 15 years old. **(1)**

::solution
(a) $S_{xx} = 204 - \dfrac{36^2}{8} = 204 - 162 = \boldsymbol{42}$; $S_{xy} = 363.6 - \dfrac{36 \times 95.9}{8} = 363.6 - 431.55 = \boldsymbol{-67.95}$.
- B1: $S_{xx} = 42$.
- B1: $S_{xy} = -67.95$.

(b) $b = \dfrac{-67.95}{42} = -1.6179$; $\bar x = 4.5$, $\bar y = 11.9875$; $a = 11.9875 - (-1.6179)(4.5) = 19.268$.
**$y = 19.3 - 1.62x$** (3 s.f.).
- M1: $b = S_{xy}/S_{xx}$.
- M1: $a = \bar y - b\bar x$.
- A1: awrt 19.3 and $-1.62$.

(c) $y = 19.268 - 1.6179 \times 3.5 = 13.6$, so about **£13 600**.
- B1: 13.6 (accept £13 600; awrt 13.6).

(d) 15 years is well outside the range of ages in the data (1 to 8 years), so this would be extrapolation; indeed the line gives $19.268 - 1.6179 \times 15 = -5.0$, a negative value, which is impossible.
- B1: extrapolation/outside range (or negative value) explained.
:::

:::exercise (5 marks)
A council states that 40% of households recycle their food waste. A campaigner believes the true proportion is lower. In a random sample of 20 households, 4 recycle their food waste.

Test, at the 5% significance level, whether the campaigner's belief is supported. State your hypotheses clearly. **(5)**

::solution
$H_0: p = 0.4$, $H_1: p < 0.4$, where $p$ is the proportion of households that recycle food waste.
Under $H_0$, $X \sim B(20, 0.4)$.
$P(X \le 4) = 0.0510$.
$0.0510 > 0.05$, so do not reject $H_0$. There is insufficient evidence at the 5% level to support the campaigner's belief that fewer than 40% of households recycle their food waste.
(Alternatively: critical region $X \le 3$ since $P(X \le 3) = 0.0160$ and $P(X \le 4) = 0.0510$; 4 is not in the critical region.)
- B1: both hypotheses correct, in terms of $p$.
- M1: $B(20, 0.4)$ used.
- M1: $P(X \le 4)$ attempted (or critical region attempted).
- A1: 0.0510 (or critical region $X \le 3$).
- A1: correct conclusion in context (not reject; insufficient evidence).
:::

:::exercise (5 marks)
A spinner should land on blue with probability 0.2. Sam suspects that it lands on blue more often than this, and plans to spin it 15 times and test at the 5% significance level.

(a) State suitable hypotheses. **(1)**

(b) Find the critical region for the test. **(3)**

(c) State the actual significance level of the test. **(1)**

::solution
(a) $H_0: p = 0.2$, $H_1: p > 0.2$, where $p$ is the probability that the spinner lands on blue.
- B1: both hypotheses.

(b) Under $H_0$, $X \sim B(15, 0.2)$.
$P(X \ge 6) = 1 - P(X \le 5) = 1 - 0.9389 = 0.0611 > 0.05$.
$P(X \ge 7) = 1 - P(X \le 6) = 1 - 0.9819 = 0.0181 < 0.05$.
Critical region: **$X \ge 7$**.
- M1: $B(15, 0.2)$ and upper tail probabilities.
- A1: both 0.0611 and 0.0181 (or 0.9389 and 0.9819) seen.
- A1: $X \ge 7$.

(c) Actual significance level $= \boldsymbol{0.0181}$ (1.81%).
- B1: 0.0181.
:::

:::exercise (6 marks)
A coin is to be tested for bias. It is spun 30 times and $X$, the number of heads, is recorded. A two-tailed test at the 5% significance level is used, with the probability of rejection in each tail not exceeding 0.025.

(a) Find the critical region for the test. **(4)**

(b) Find the actual significance level of the test. **(1)**

(c) The coin shows 20 heads. State, with a reason, the conclusion of the test. **(1)**

::solution
(a) Under $H_0: p = 0.5$ (with $H_1: p \ne 0.5$), $X \sim B(30, 0.5)$.
Lower tail: $P(X \le 9) = 0.0214 \le 0.025$, $P(X \le 10) = 0.0494 > 0.025$, so $X \le 9$.
Upper tail (by symmetry): $P(X \ge 21) = 1 - P(X \le 20) = 0.0214 \le 0.025$, $P(X \ge 20) = 0.0494 > 0.025$, so $X \ge 21$.
Critical region: **$X \le 9$ or $X \ge 21$**.
- M1: $B(30, 0.5)$ and a lower-tail probability compared with 0.025.
- A1: $X \le 9$.
- M1: upper-tail probability $1 - P(X \le 20)$ (or symmetry argument).
- A1: $X \ge 21$.

(b) Actual significance level $= 0.0214 + 0.0214 = \boldsymbol{0.0428}$.
- B1: 0.0428.

(c) 20 is not in the critical region, so do not reject $H_0$: there is insufficient evidence at the 5% level that the coin is biased.
- B1: correct conclusion with reason.
:::

:::exercise (6 marks)
Lengths of cable cut by a machine are normally distributed with standard deviation 2.4 cm. The machine is set to give a mean length of 18.0 cm. After a service, a random sample of 25 lengths has mean 18.9 cm.

Test, at the 5% significance level, whether the mean length has changed. State your hypotheses clearly. **(6)**

::solution
$H_0: \mu = 18.0$, $H_1: \mu \ne 18.0$, where $\mu$ is the mean length in cm.
Under $H_0$, $\bar X \sim N\!\left(18.0, \dfrac{2.4^2}{25}\right) = N(18.0, 0.48^2)$.
$z = \dfrac{18.9 - 18.0}{0.48} = 1.875$.
Two-tailed 5%: critical values $\pm 1.9600$. Since $1.875 < 1.96$, the result is not significant (equivalently $P(\bar X \ge 18.9) = 0.0304 > 0.025$).
Do not reject $H_0$: there is insufficient evidence at the 5% level that the mean length has changed.
- B1: both hypotheses, two-tailed.
- M1: $\bar X \sim N(18.0, 0.48^2)$ or standard deviation $\frac{2.4}{\sqrt{25}}$ used.
- M1: standardising $\frac{18.9 - 18.0}{0.48}$.
- A1: $z = 1.875$ (or probability 0.0304).
- B1: critical value 1.96 (or comparison of 0.0304 with 0.025).
- A1: correct conclusion in context.
:::

:::exercise (8 marks)
For 8 cars, the engine size, $x$ cc, and the carbon dioxide emissions, $y$ g/km, were recorded. The engine sizes range from 1000 cc to 2400 cc. The data were coded using
$$t = \frac{x - 1000}{200}, \qquad u = y - 100,$$
giving $n = 8$, $\sum t = 28$, $\sum u = 254$, $\sum t^2 = 140$, $\sum u^2 = 10\,706$, $\sum tu = 1221$.

(a) Calculate the product moment correlation coefficient between $t$ and $u$. **(3)**

(b) Write down the product moment correlation coefficient between $x$ and $y$, giving a reason. **(1)**

(c) Find the equation of the regression line of $u$ on $t$. **(2)**

(d) Hence find the equation of the regression line of $y$ on $x$, in the form $y = a + bx$. **(2)**

::solution
(a) $S_{tt} = 140 - \dfrac{28^2}{8} = 42$; $S_{uu} = 10\,706 - \dfrac{254^2}{8} = 2641.5$; $S_{tu} = 1221 - \dfrac{28 \times 254}{8} = 332$.
$r = \dfrac{332}{\sqrt{42 \times 2641.5}} = \boldsymbol{0.997}$ (3 s.f.).
- M1: correct method for $S_{tt}$, $S_{uu}$ or $S_{tu}$.
- A1: all three correct.
- A1: 0.997.

(b) **0.997**, because linear coding (with positive scale factors) does not affect the PMCC.
- B1: same value with reason.

(c) $b = \dfrac{332}{42} = 7.9048$; $\bar t = 3.5$, $\bar u = 31.75$; $a = 31.75 - 7.9048 \times 3.5 = 4.083$.
**$u = 4.08 + 7.90t$**.
- M1: $b = S_{tu}/S_{tt}$ and $a = \bar u - b\bar t$.
- A1: awrt 4.08 and 7.90.

(d) $y - 100 = 4.083 + 7.9048 \times \dfrac{x - 1000}{200} = 4.083 + 0.039524x - 39.524$.
So $y = 64.56 + 0.039524x$, i.e. **$y = 64.6 + 0.0395x$** (3 s.f.).
- M1: substituting both codings correctly.
- A1: awrt 64.6 and 0.0395.
:::

:::exercise (8 marks)
A seed company claims that 80% of its sunflower seeds germinate. A gardener believes the proportion is lower, plants 25 seeds and finds that 16 germinate.

(a) State suitable hypotheses for a test of the gardener's belief. **(1)**

(b) Carry out the test at the 5% significance level. **(4)**

(c) Find the critical region for this test. **(2)**

(d) State the actual significance level of the test. **(1)**

::solution
(a) $H_0: p = 0.8$, $H_1: p < 0.8$, where $p$ is the proportion of seeds that germinate.
- B1: both hypotheses.

(b) Under $H_0$, $X \sim B(25, 0.8)$. $P(X \le 16) = 0.0468$.
$0.0468 < 0.05$, so reject $H_0$. There is sufficient evidence at the 5% level to support the gardener's belief that fewer than 80% of the seeds germinate.
- M1: $B(25, 0.8)$.
- M1: $P(X \le 16)$ attempted.
- A1: 0.0468.
- A1: correct conclusion in context.

(c) $P(X \le 16) = 0.0468 < 0.05$ and $P(X \le 17) = 0.1091 > 0.05$. Critical region: **$X \le 16$**.
- M1: considering $P(X \le 16)$ and $P(X \le 17)$.
- A1: $X \le 16$.

(d) Actual significance level $= \boldsymbol{0.0468}$.
- B1: 0.0468.
:::

:::exercise (10 marks)
An agronomist records the rainfall, $x$ mm, during the growing season and the yield, $y$ tonnes per hectare, for 10 fields. The rainfall values range from 42 mm to 110 mm.
$$n = 10,\ \sum x = 770,\ \sum y = 44.0,\ \sum x^2 = 63\,356,\ \sum y^2 = 201.24,\ \sum xy = 3553.2.$$

(a) Find $S_{xx}$, $S_{yy}$ and $S_{xy}$. **(3)**

(b) Calculate the product moment correlation coefficient and interpret it in context. **(2)**

(c) Find the equation of the regression line of $y$ on $x$. **(3)**

(d) Use your line to estimate the yield of a field that receives 90 mm of rainfall. **(1)**

(e) Explain why an estimate for a field that receives 150 mm of rainfall would be unreliable. **(1)**

::solution
(a) $S_{xx} = 63\,356 - \dfrac{770^2}{10} = 63\,356 - 59\,290 = \boldsymbol{4066}$.
$S_{yy} = 201.24 - \dfrac{44.0^2}{10} = 201.24 - 193.6 = \boldsymbol{7.64}$.
$S_{xy} = 3553.2 - \dfrac{770 \times 44.0}{10} = 3553.2 - 3388 = \boldsymbol{165.2}$.
- M1: correct method for at least one.
- A1: two correct.
- A1: all three correct.

(b) $r = \dfrac{165.2}{\sqrt{4066 \times 7.64}} = \boldsymbol{0.937}$ (3 s.f.). Strong positive correlation: fields with more rainfall tend to have higher yields.
- M1: correct formula with their values.
- A1: 0.937 together with an interpretation in context.

(c) $b = \dfrac{165.2}{4066} = 0.040630$; $\bar x = 77$, $\bar y = 4.4$; $a = 4.4 - 0.040630 \times 77 = 1.2715$.
**$y = 1.27 + 0.0406x$** (3 s.f.).
- M1: $b = S_{xy}/S_{xx}$.
- M1: $a = \bar y - b\bar x$.
- A1: awrt 1.27 and 0.0406.

(d) $y = 1.2715 + 0.040630 \times 90 = \boldsymbol{4.93}\ \textbf{tonnes per hectare}$ (accept 4.92–4.93 from rounded coefficients).
- B1: awrt 4.93.

(e) 150 mm is outside the range of rainfall in the data (42 mm to 110 mm), so this is extrapolation; the linear relationship may not continue (for example, very heavy rain could waterlog crops).
- B1: extrapolation / outside range.
:::

:::exercise (11 marks)
In the past, 15% of customers at a shop paid in cash. The owner wants to know whether this proportion has changed. A random sample of 40 customers is taken, and $X$ is the number who pay in cash.

(a) State suitable hypotheses for a two-tailed test. **(1)**

(b) Using a 5% significance level, with the probability of rejection in each tail not exceeding 0.025, find the critical region for $X$. **(4)**

(c) Find the actual significance level of this test. **(1)**

(d) In the sample, 11 customers pay in cash. State, in context, the conclusion of the test. **(2)**

(e) The owner's friend says that a one-tailed test of $H_1: p > 0.15$ at the 5% level should have been used. Find the critical region for that test and state whether the conclusion would change for the observed value of 11. **(3)**

::solution
(a) $H_0: p = 0.15$, $H_1: p \ne 0.15$, where $p$ is the proportion of customers who pay in cash.
- B1: both hypotheses.

(b) Under $H_0$, $X \sim B(40, 0.15)$.
Lower tail: $P(X \le 1) = 0.0121 \le 0.025$, $P(X \le 2) = 0.0486 > 0.025$, so $X \le 1$.
Upper tail: $P(X \ge 11) = 1 - P(X \le 10) = 1 - 0.9701 = 0.0299 > 0.025$; $P(X \ge 12) = 1 - P(X \le 11) = 1 - 0.9880 = 0.0120 \le 0.025$, so $X \ge 12$.
Critical region: **$X \le 1$ or $X \ge 12$**.
- M1: lower-tail probabilities from $B(40, 0.15)$ compared with 0.025.
- A1: $X \le 1$.
- M1: upper-tail probabilities using $1 - P(X \le k)$.
- A1: $X \ge 12$.

(c) Actual significance level $= 0.0121 + 0.0120 = \boldsymbol{0.0241}$.
- B1: 0.0241.

(d) 11 is not in the critical region, so do not reject $H_0$. There is insufficient evidence at the 5% level that the proportion of customers who pay in cash has changed.
- M1: comparing 11 with their critical region.
- A1: correct conclusion in context.

(e) One-tailed, $H_1: p > 0.15$: $P(X \ge 10) = 1 - P(X \le 9) = 1 - 0.9328 = 0.0672 > 0.05$ and $P(X \ge 11) = 0.0299 < 0.05$, so the critical region is **$X \ge 11$**.
11 is in this critical region, so $H_0$ would be rejected: the conclusion **would change** (there would be evidence that the proportion paying in cash has increased).
- M1: comparing $P(X \ge 10)$ and $P(X \ge 11)$ with 0.05.
- A1: $X \ge 11$.
- A1: conclusion changes, with reason.
:::

:::exercise (12 marks)
A machine fills bottles with water. The volume in a bottle is normally distributed with standard deviation 4.2 ml, and the target mean is 750 ml. Each day a random sample of 36 bottles is taken and the mean volume $\bar X$ is used to test, at the 1% significance level, whether the mean has moved away from 750 ml.

(a) State suitable hypotheses. **(1)**

(b) Find the critical region for $\bar X$. **(4)**

(c) One day the sample mean is 751.6 ml. State, with a reason, the conclusion of the test. **(2)**

(d) Write down the probability that the test leads to the machine being wrongly judged to have moved away from 750 ml. **(1)**

(e) The manager would like a sample mean of 751.6 ml to lead to rejection of $H_0$ in the same two-tailed 1% test. Find the smallest sample size for which this would happen. **(4)**

::solution
(a) $H_0: \mu = 750$, $H_1: \mu \ne 750$, where $\mu$ is the mean volume in ml.
- B1: both hypotheses.

(b) Under $H_0$, $\bar X \sim N\!\left(750, \dfrac{4.2^2}{36}\right) = N(750, 0.7^2)$.
Two-tailed 1%: $z = \pm 2.5758$.
$750 \pm 2.5758 \times 0.7 = 750 \pm 1.803$, giving 748.197 and 751.803.
Critical region: **$\bar X < 748.2$ or $\bar X > 751.8$** (values given to 4 s.f. to keep the needed precision).
- M1: standard deviation of $\bar X$ is $\frac{4.2}{\sqrt{36}} = 0.7$.
- B1: 2.5758 (awrt 2.576).
- M1: $750 \pm 2.5758 \times 0.7$.
- A1: both 748.2 and 751.8, with correct inequalities.

(c) $751.6$ is not in the critical region ($748.2 < 751.6 < 751.8$; equivalently $z = \frac{1.6}{0.7} = 2.286 < 2.5758$), so do not reject $H_0$: there is insufficient evidence at the 1% level that the mean volume has moved away from 750 ml.
- M1: comparison with critical region or $z$ with 2.5758.
- A1: correct conclusion in context.

(d) **0.01** (since $\bar X$ is continuous, the actual significance level equals the stated 1%).
- B1: 0.01.

(e) We need $\dfrac{751.6 - 750}{4.2/\sqrt n} > 2.5758$, i.e. $\sqrt n > \dfrac{2.5758 \times 4.2}{1.6} = 6.7615$, so $n > 45.72$.
Check: $n = 45$ gives $z = 2.556 < 2.5758$; $n = 46$ gives $z = 2.584 > 2.5758$. Smallest sample size: **$n = 46$**.
- M1: $\frac{1.6}{4.2/\sqrt n}$ set against 2.5758.
- M1: rearranging to $\sqrt n > \ldots$ (or $n > \ldots$).
- A1: $n > 45.7$.
- A1: $n = 46$.
:::

</div>
