---
title: Hypothesis testing
description: Null and alternative hypotheses, type I and II errors, significance level, p-values, tests for a mean and a proportion, comparing two means or proportions.
minutes: 60
---

:::goals
- Set up the null hypothesis $H_0$ and the alternative $H_1$ correctly from a real question.
- Understand type I and type II errors, the significance level and the p-value.
- Carry out tests for one mean ($z$ and $t$), one proportion, two means and two proportions.
- State the conclusion with care: "reject" or "not enough evidence to reject".
:::

A packet of noodles says "$75$ g". You weigh $36$ packets and the mean is only $74.2$ g. Is the maker cutting corners, or is that just random variation? A new study method lifts the mean mark from $6.5$ to $7.1$: is that a real effect or luck? Hypothesis testing is the tool that answers such questions objectively.

The logic of a test is like a trial in court: the defendant is presumed innocent (the null hypothesis) until the evidence is strong enough to convict. If the data would be very unlikely when the hypothesis is true, we reject it. This is the last lesson of the course, where everything you have learnt, from the normal distribution to the central limit theorem, is put to work to make decisions.

:::note This lesson in the syllabus
Matches chapter 6 (statistical hypothesis testing) of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Hypotheses, errors and significance level

The **null hypothesis** $H_0$ is the statement "nothing special is going on": the mean is as claimed, the new method is no better, the two groups are the same. The **alternative** $H_1$ is what we are looking for evidence of. For example $H_0:\mu=75$ and $H_1:\mu\neq75$ (two-sided), or $H_1:\mu<75$ (one-sided).

When we make a decision, we can make two kinds of mistake:

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **type I error** (probability $\alpha$) | correct |
| Do not reject $H_0$ | correct | **type II error** (probability $\beta$) |

The **significance level** $\alpha$ (usually $0.05$) is the largest probability of a type I error we are willing to accept. In court, a type I error is convicting an innocent person; we want it to be rare, so we make $\alpha$ small. The price is a larger $\beta$: letting a guilty person go free. The quantity $1-\beta$ is called the **power** of the test.

## The steps of a test

1. State $H_0$ and $H_1$ and choose the significance level $\alpha$.
2. Compute the **test statistic** from the sample, a quantity with a known distribution when $H_0$ is true.
3. Find the **rejection region** (two-sided: $|z|>z_{\alpha/2}$; one-sided: $z>z_\alpha$ or $z<-z_\alpha$).
4. Conclude: if the test statistic falls in the rejection region, reject $H_0$; if not, say there is "**not enough evidence** to reject $H_0$".

A second approach, more and more common, is to compute the **p-value**: the probability, when $H_0$ is true, of getting a result at least as "extreme" as the one observed. Reject $H_0$ when the p-value is less than $\alpha$. The p-value tells you how strong the evidence is, not just "yes" or "no".

Critical values worth knowing: two-sided, $\alpha=0.05$ gives $z=1.96$ and $\alpha=0.01$ gives $z=2.576$; one-sided, $\alpha=0.05$ gives $z=1.645$ and $\alpha=0.01$ gives $z=2.33$.

## Testing one mean

Test $H_0:\mu=\mu_0$.

- $\sigma$ known, or $n\geq30$ (replace $\sigma$ by $s$): $z=\dfrac{\overline{x}-\mu_0}{\sigma/\sqrt n}$, compared with the normal distribution.
- $\sigma$ unknown, $n<30$, normal population: $t=\dfrac{\overline{x}-\mu_0}{s/\sqrt n}$, compared with Student's distribution with $n-1$ degrees of freedom.

:::example Do the noodle packets weigh enough?
A packet of noodles is labelled $75$ g; the stated standard deviation is $2$ g. A random sample of $36$ packets has mean $74.2$ g. At the $5\%$ significance level, can we conclude that the mean weight differs from $75$ g? Find the p-value.

**Solution.** $H_0:\mu=75$, $H_1:\mu\neq75$. The test statistic is
$$z=\frac{74.2-75}{2/\sqrt{36}}=\frac{-0.8}{1/3}=-2.4.$$
Two-sided rejection region: $|z|>1.96$. Since $|-2.4|>1.96$, we reject $H_0$.

p-value $=2\big(1-\Phi(2.4)\big)\approx0.016<0.05$, the same conclusion.

So at the $5\%$ significance level, the mean weight of the packets differs from $75$ g. If the true weight were $75$ g, there would be only about a $1.6\%$ chance of a sample mean this far off.
:::

:::graph Two-sided test at the $5\%$ level: the rejection region is the two tails $|z|>1.96$; the test statistic $z=-2.4$ falls in it
alt: Standard normal curve with both tails shaded, left of −1.96 and right of 1.96; a point marked at z = −2.4 lies in the left tail
x: -4..4
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -4..4
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; -4..-1.96
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; 1.96..4
point: (-2.4, 0) "z = −2.4"
:::

:::example Does the new study method work?
The mean maths mark of students used to be $6.5$. A new study method is tried with $16$ students, giving a mean mark of $7.1$ and a sample standard deviation of $1.2$. Assume marks are normally distributed. At the $5\%$ level, does the new method raise marks? Use $t_{0.05}(15)=1.753$.

**Solution.** $H_0:\mu=6.5$, $H_1:\mu>6.5$ (one-sided, because we ask whether it "raises" marks). Small sample, $\sigma$ unknown:
$$t=\frac{7.1-6.5}{1.2/\sqrt{16}}=\frac{0.6}{0.3}=2.$$
Rejection region: $t>1.753$. Since $2>1.753$, we reject $H_0$.

So at the $5\%$ level there is evidence that the new method raises the mean mark. Note: if the question asked whether it **changes** marks (two-sided), the critical value would be $t_{0.025}(15)=2.131>2$, and we would not have enough evidence to reject. How the question is phrased really does affect the conclusion.
:::

## Testing a proportion and comparing two samples

**One proportion**, $H_0:p=p_0$, large sample:
$$z=\frac{f-p_0}{\sqrt{p_0(1-p_0)/n}}.$$
**Two means**, large samples, $H_0:\mu_1=\mu_2$:
$$z=\frac{\overline{x}_1-\overline{x}_2}{\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}}.$$
**Two proportions**, $H_0:p_1=p_2$, using the pooled proportion $\bar f=\frac{m_1+m_2}{n_1+n_2}$:
$$z=\frac{f_1-f_2}{\sqrt{\bar f(1-\bar f)\left(\dfrac1{n_1}+\dfrac1{n_2}\right)}}.$$

:::example Is the maker telling the truth about the defect rate?
A manufacturer promises that no more than $5\%$ of its products are defective. A random check of $400$ products finds $28$ defective. At the $5\%$ level, is the promise believable?

**Solution.** $H_0:p=0.05$, $H_1:p>0.05$. The sample proportion is $f=\frac{28}{400}=0.07$. So
$$z=\frac{0.07-0.05}{\sqrt{0.05\cdot0.95/400}}=\frac{0.02}{0.0109}\approx1.84.$$
One-sided rejection region: $z>1.645$. Since $1.84>1.645$, we reject $H_0$.

So at the $5\%$ level there is evidence that the true defect rate exceeds $5\%$: the manufacturer's promise is not believable.
:::

:::example Comparing the marks of two classes
Class $A$ has $50$ students with mean mark $6.8$ and standard deviation $1.5$. Class $B$ has $60$ students with mean $6.2$ and standard deviation $1.8$. At the $5\%$ level, do the two classes have different mean marks?

**Solution.** $H_0:\mu_A=\mu_B$, $H_1:\mu_A\neq\mu_B$. Large samples:
$$z=\frac{6.8-6.2}{\sqrt{\frac{2.25}{50}+\frac{3.24}{60}}}=\frac{0.6}{\sqrt{0.045+0.054}}\approx\frac{0.6}{0.315}\approx1.91.$$
Since $|z|=1.91<1.96$, there is not enough evidence to reject $H_0$ at the $5\%$ level.

This does not mean the two classes are "equal": the $0.6$-mark gap may well be real; the samples are just not large enough to be sure. At the $10\%$ level (critical value $1.645$) we would reject $H_0$. This is why many statisticians prefer to report the p-value (here about $0.057$) rather than just "reject" or "not".
:::

## Common exam question types

The testing question is usually the last question of a Probability and Statistics paper. Marks are given step by step, so always write everything out: the hypotheses, the test statistic, the rejection region, and a conclusion in words that mentions the significance level.

| Type | How to spot it | Method |
|---|---|---|
| One mean, large sample | "is the mean really...", $n\geq30$ | $z=\frac{\overline{x}-\mu_0}{s/\sqrt n}$ |
| One mean, small sample | $n<30$, "assume a normal distribution" | $t$ with $n-1$ degrees of freedom |
| One proportion | "is the proportion really...", "promises no more than..." | $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$; remember to use $p_0$ in the denominator |
| Two means | two groups, two methods, two machines | $z$ with $\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}$ |
| Two proportions | recovery rates, defect rates in two places | pooled proportion $\bar f$ |
| One-sided or two-sided | "differs", "changes" (two-sided); "increases", "higher", "no more than" (one-sided) | choose the right critical value |

:::example Comparing the defect rates of two factories (exam)
Factory $A$: $15$ defects in $300$ products checked. Factory $B$: $32$ defects in $400$ products checked. At the $5\%$ level, do the defect rates of the two factories differ?

**Solution.** $H_0:p_A=p_B$, $H_1:p_A\neq p_B$. $f_A=0.05$, $f_B=0.08$, pooled proportion $\bar f=\frac{47}{700}\approx0.0671$. So
$$z=\frac{0.05-0.08}{\sqrt{0.0671\cdot0.9329\left(\frac1{300}+\frac1{400}\right)}}\approx\frac{-0.03}{0.0191}\approx-1.57.$$
Since $|z|<1.96$, there is not enough evidence to reject $H_0$.

So at the $5\%$ level the data do not show that the two factories' defect rates differ. A gap of $3$ percentage points looks large, but with only a few dozen defects it is still within the range of random variation.
:::

:::example The power of a test (exam)
In the noodle example (two-sided test at the $5\%$ level, $\sigma=2$, $n=36$), suppose the true mean weight is $74$ g. Find the probability that the test detects this, that is, the power of the test.

**Solution.** The test rejects $H_0$ when $|z|>1.96$, that is, when $\overline{x}<75-1.96\cdot\frac13$ or $\overline{x}>75+1.96\cdot\frac13$. When $\mu=74$, the statistic $z$ computed with $\mu_0=75$ has distribution $N(-3, 1)$, because $\frac{74-75}{1/3}=-3$. Hence
$$1-\beta=P(Z'<-1.96)+P(Z'>1.96)\approx\Phi(-1.96+3)=\Phi(1.04)\approx0.85,$$
with $Z'\sim N(-3, 1)$ (the right tail is almost $0$).

So if the packets really are $1$ g short, a test on $36$ packets detects it with probability about $85\%$ and misses it with probability about $15\%$. To miss it less often, weigh more packets.
:::

## Key terms

:::terms
- giả thuyết không | null hypothesis
- đối thiết | alternative hypothesis
- sai lầm loại một | type I error
- sai lầm loại hai | type II error
- mức ý nghĩa | significance level
- lực của kiểm định | power of a test
- giá trị kiểm định | test statistic
- miền bác bỏ | rejection region
- p-giá trị | p-value
- kiểm định một phía, hai phía | one-sided, two-sided test
:::

## Summary

- Four steps: state $H_0$, $H_1$ and $\alpha$; compute the test statistic; find the rejection region; conclude in words.
- Reject $H_0$ when the test statistic falls in the rejection region, or when the p-value $<\alpha$; otherwise there is "not enough evidence to reject", which is not the same as "accept".
- Mean: $z=\frac{\overline{x}-\mu_0}{\sigma/\sqrt n}$ or $t$ with $n-1$ degrees of freedom; proportion: $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$.
- Two samples: $\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}$ for means; the pooled proportion for proportions.

## Practice

For each exercise, write out all four steps, including the conclusion in words. A correct $z$ without a conclusion usually earns only half the marks.

:::exercise
State $H_0$ and $H_1$ for each question: a) Is the mean battery charging time really $90$ minutes, as advertised? b) Does a new fertiliser raise the yield (previously $5$ tonnes per hectare on average)? c) Is the proportion of satisfied customers below $80\%$?

::hint
**What you need:** $H_0$ always contains the equals sign; $H_1$ is what you are looking for evidence of.

**Steps:**
1. Identify the parameter and the reference value.
2. Decide from the wording whether the test is two-sided or one-sided.

::solution
a) $H_0:\mu=90$, $H_1:\mu\neq90$. b) $H_0:\mu=5$, $H_1:\mu>5$. c) $H_0:p=0.8$, $H_1:p<0.8$.

**Answer.** As above.
:::

:::exercise
A bottling machine is set to fill $500$ ml, with standard deviation $10$ ml. A check of $25$ bottles gives a mean of $496$ ml. Test whether the machine fills correctly, at the $5\%$ level and at the $1\%$ level.

::hint
**What you need:** $\sigma$ is known, so use $z$; two-sided critical values $1.96$ and $2.576$.

**Steps:**
1. $z=\frac{496-500}{10/5}$.
2. Compare with both critical values.

::solution
$z=\frac{-4}2=-2$. At $5\%$: $|z|=2>1.96$, reject $H_0$, the machine does not fill correctly. At $1\%$: $|z|<2.576$, not enough evidence to reject. The same data can lead to two conclusions, depending on how cautious we choose to be.

**Answer.** Reject at $5\%$; do not reject at $1\%$.
:::

:::exercise
Nine measurements give $\overline{x}=12.5$ and $s=1.5$. Assume a normal distribution. Test $H_0:\mu=11.5$ against $H_1:\mu\neq11.5$ at the $5\%$ level, given $t_{0.025}(8)=2.306$.

::hint
**What you need:** small sample: $t=\frac{\overline{x}-\mu_0}{s/\sqrt n}$.

**Steps:**
1. $\frac{s}{\sqrt n}=0.5$.
2. Compare $t$ with $2.306$.

::solution
$t=\frac{1}{0.5}=2<2.306$, so there is not enough evidence to reject $H_0$.

**Answer.** Not enough evidence to reject.
:::

:::exercise
A university states that $70\%$ of its students graduate on time. A survey of $200$ students finds $128$ who graduated on time. At the $5\%$ level, test: a) whether the true proportion differs from $70\%$; b) whether the true proportion is below $70\%$.

::hint
**What you need:** $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$; critical values $1.96$ (two-sided) and $1.645$ (one-sided).

**Steps:**
1. $f=0.64$, $\sqrt{0.21/200}\approx0.0324$.
2. Compare with each critical value.

::solution
$z=\frac{0.64-0.7}{0.0324}\approx-1.85$.

a) Two-sided: $|z|<1.96$, not enough evidence to reject. b) One-sided: $z<-1.645$, reject $H_0$; the true proportion is below $70\%$.

A one-sided test is more "sensitive" in the chosen direction, but the direction must be decided **before** looking at the data.

**Answer.** a) Do not reject; b) reject.
:::

:::exercise
A two-sided test gives $z=2.4$. Find the p-value. What is the conclusion at the $5\%$ level and at the $1\%$ level?

::hint
**What you need:** two-sided: p-value $=2\big(1-\Phi(|z|)\big)$.

**Steps:**
1. $\Phi(2.4)\approx0.9918$.
2. Compare the p-value with $\alpha$.

::solution
p-value $\approx2(1-0.9918)=0.0164$. It is less than $0.05$, so reject at the $5\%$ level; it is greater than $0.01$, so do not reject at the $1\%$ level.

**Answer.** About $0.016$; reject at $5\%$, do not reject at $1\%$.
:::

:::exercise
Group $A$ of $40$ people has a mean reaction time of $52$ ms with standard deviation $6$ ms; group $B$ of $50$ people has mean $49$ ms with standard deviation $8$ ms. At the $5\%$ level, do the two groups' reaction times differ?

::hint
**What you need:** comparing two means, large samples.

**Steps:**
1. Denominator: $\sqrt{\frac{36}{40}+\frac{64}{50}}=\sqrt{2.18}$.
2. Compare $|z|$ with $1.96$.

::solution
$z=\frac{3}{\sqrt{2.18}}\approx\frac3{1.476}\approx2.03>1.96$, so reject $H_0$: the two groups have different mean reaction times.

**Answer.** Yes, they differ.
:::

:::exercise
Using the courtroom comparison, explain type I and type II errors. If $\alpha$ is lowered from $0.05$ to $0.01$ (with the same sample size), how does $\beta$ change?

::hint
**What you need:** $H_0$ is "the defendant is innocent".

**Steps:**
1. Rejecting $H_0$ means convicting.
2. A stricter threshold makes rejecting harder.

::solution
A type I error is convicting an innocent person; a type II error is acquitting a guilty one. Lowering $\alpha$ shrinks the rejection region: conviction becomes harder, so the chance of letting a guilty person go, $\beta$, goes up. The only way to lower both at once is to increase the sample size, just like gathering more evidence.

**Answer.** $\beta$ increases.
:::

:::exercise
A clinical trial: of $100$ patients on drug $A$, $80$ recover; of $100$ patients on drug $B$, $65$ recover. At the $5\%$ level, do the two drugs differ in effectiveness?

::hint
**What you need:** comparing two proportions with the pooled proportion.

**Steps:**
1. $\bar f=\frac{145}{200}=0.725$.
2. Denominator: $\sqrt{0.725\cdot0.275\cdot\left(\frac1{100}+\frac1{100}\right)}\approx0.0631$.

::solution
$z=\frac{0.80-0.65}{0.0631}\approx2.38>1.96$, so reject $H_0$: the two drugs differ in effectiveness, and drug $A$ is better.

**Answer.** Yes, they differ.
:::

:::exercise Applied
A learning website tests two versions of its sign-up page. Old version: $2000$ visits, $100$ sign-ups. New version: $2000$ visits, $130$ sign-ups. At the $5\%$ level, is the new version really more effective?

::hint
**What you need:** comparing two proportions, one-sided ($H_1:p_{\text{new}}>p_{\text{old}}$).

**Steps:**
1. $\bar f=\frac{230}{4000}=0.0575$.
2. Denominator $\sqrt{0.0575\cdot0.9425\cdot\frac{2}{2000}}\approx0.00736$.

::solution
$z=\frac{0.065-0.05}{0.00736}\approx2.04>1.645$, so reject $H_0$: the new version really is more effective. The one-sided p-value is about $0.02$. This is called an A/B test, and technology companies use it every day to decide on changes to their pages.

**Answer.** Yes, the new version is more effective.
:::

:::exercise Challenge
For the bottling-machine test (two-sided, $5\%$ level, $\sigma=10$, $n=25$), suppose the true mean fill is $495$ ml. Find the probability of a type II error.

::hint
**What you need:** when $\mu=495$, the statistic $z$ computed with $\mu_0=500$ has distribution $N(-2.5, 1)$.

**Steps:**
1. We fail to reject when $-1.96<z<1.96$.
2. $\beta=P(-1.96<Z'<1.96)$ with $Z'\sim N(-2.5, 1)$.

::solution
$$\beta=\Phi(1.96+2.5)-\Phi(-1.96+2.5)=\Phi(4.46)-\Phi(0.54)\approx1-0.705=0.295.$$
Even though the machine underfills by $5$ ml, a test on $25$ bottles still misses it about $29.5\%$ of the time. This is why "not enough evidence to reject" never means "$H_0$ is true".

**Answer.** About $0.295$.
:::

## Mini quiz

:::quiz
::mc NB
A type I error is
A. not rejecting $H_0$ when $H_0$ is false.
B. rejecting $H_0$ when $H_0$ is true.
C. rejecting $H_0$ when $H_0$ is false.
D. choosing the wrong significance level.
::key B
A type I error is rejecting a true hypothesis; its probability is bounded by $\alpha$.

::mc TH
A two-sided test at the $5\%$ level gives $z=-1.8$. The conclusion is
A. reject $H_0$.
B. not enough evidence to reject $H_0$.
C. accept $H_1$.
D. switch to the $1\%$ level.
::key B
$|z|=1.8<1.96$.

::mc TH
The question "does the new method **reduce** the time" leads to the alternative
A. $\mu\neq\mu_0$.
B. $\mu>\mu_0$.
C. $\mu<\mu_0$.
D. $\mu=\mu_0$.
::key C
"Reduce" means a one-sided test on the left.

::mc VD
A test gives a p-value of $0.03$. Which statement is correct?
A. Reject $H_0$ at the $5\%$ level but not at the $1\%$ level.
B. The probability that $H_0$ is true is $0.03$.
C. Reject $H_0$ at both the $5\%$ and $1\%$ levels.
D. Do not reject at any level.
::key A
$0.01<0.03<0.05$. Option B is a common misreading of the p-value.

::tf NB TH TH VD
A check of $100$ products finds $12$ defective; the manufacturer promises a defect rate of $8\%$. Test $H_0:p=0.08$, $H_1:p>0.08$ at the $5\%$ level. Decide whether each statement is true or false:
a) The sample proportion is $0.12$.
b) The denominator of the test statistic is $\sqrt{0.08\cdot0.92/100}\approx0.027$.
c) The test statistic is about $1.47$.
d) Reject $H_0$.
::key T T T F
a) True. b) True: use $p_0$ in the denominator. c) True: $\frac{0.04}{0.0271}\approx1.47$. d) False: $1.47<1.645$, not enough evidence to reject.

::sa TH
A test of a mean with $\mu_0=20$, $\sigma=4$, $n=64$, $\overline{x}=21$. Find the test statistic $z$.
::key 2
$z=\frac{1}{4/8}=2$.

::sa VD
A two-sided test gives $z=1.5$. Find the p-value (to two decimal places), given $\Phi(1.5)=0.9332$.
::key 0.13
$2(1-0.9332)=0.1336\approx0.13$.
:::
