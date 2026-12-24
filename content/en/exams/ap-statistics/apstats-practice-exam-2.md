---
title: AP Statistics practice exam 2
description: "A second full AP Statistics practice exam in the 2027 format: 42 multiple-choice questions marked instantly and four 10-point free-response questions."
minutes: 180
type: test
---

This exam keeps the format of [practice exam 1](lesson:apstats-practice-exam-1), with new questions throughout. In the free-response part, state the conditions, include units and answer in context: that is where most points are lost. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.

## How to take this exam

| | Section I | Section II |
|---|---|---|
| Questions | 42 multiple choice | 4 free response, 10 points each |
| Time | 90 minutes | 90 minutes |
| Tools | graphing calculator, formula sheet and tables | graphing calculator, formula sheet and tables |

1. Time each section and keep the solutions closed while you work. Submit Section I when its time is up to see your score.
2. There is no penalty for a wrong answer, so answer every question.
3. Write the free-response answers on paper and show all your work: an answer without supporting work may not earn full credit.
4. If a question does not say how to round, give probabilities and proportions to 3 decimal places.

## Section I: multiple choice

:::quiz test
::mc TH
A school soccer team recorded the number of goals it scored in each of its 20 matches this season.

| Goals scored | 0 | 1 | 2 | 3 | 4 | 6 |
|---|---|---|---|---|---|---|
| Number of matches | 3 | 6 | 5 | 3 | 2 | 1 |

What is the median number of goals scored per match?
A. 1.5
B. 1.95
C. 2
D. 2.5
::key C
With 20 values the median is the mean of the 10th and 11th; cumulative counts are 3, 9, 14, so both are 2. (1.95 is the mean.)

::mc TH
The 40 items in a sports shop have a mean price of 24 dollars and a standard deviation of 5 dollars. The shop raises every price by 10% and then adds a 2-dollar handling fee to each item. What are the mean and standard deviation of the new prices?
A. Mean 28.4 dollars, standard deviation 5.5 dollars
B. Mean 28.4 dollars, standard deviation 7.5 dollars
C. Mean 26.4 dollars, standard deviation 5.5 dollars
D. Mean 28.4 dollars, standard deviation 5.0 dollars
::key A
New mean $= 1.10(24) + 2 = 28.4$; new SD $= 1.10(5) = 5.5$ (adding a constant does not change spread).

::mc TH
The five-number summaries of quiz scores for two classes are shown.

| Class | Minimum | $Q_1$ | Median | $Q_3$ | Maximum |
|---|---|---|---|---|---|
| P | 52 | 64 | 71 | 80 | 95 |
| Q | 48 | 68 | 74 | 78 | 88 |

Which statement is supported by these summaries?
A. About half of the students in Class Q scored above 78.
B. Class Q has the higher mean score.
C. The middle 50% of scores is more spread out in Class P than in Class Q.
D. More students in Class P than in Class Q scored above 80.
::key C
IQR for P is $80 - 64 = 16$ and for Q is $78 - 68 = 10$. Means and counts above 80 cannot be found from a five-number summary; above $Q_3$ is about a quarter, not half.

::mc TH
Sixteen students recorded the number of minutes they exercised yesterday. The stemplot shows the data.

```
1 | 5 8
2 | 0 2 4 5 5 7 9
3 | 1 3 6 8
4 | 0 2
5 |
6 |
7 | 2
Key: 2 | 4 means 24 minutes
```

Which statement is correct?
A. The distribution is skewed to the left.
B. The mean is greater than the median.
C. The median is 27 minutes.
D. The range is 42 minutes.
::key B
Median $= (27 + 29)/2 = 28$, mean $= 497/16 \approx 31.1$; the high value 72 makes the distribution right-skewed and pulls the mean above the median. Range is $72 - 15 = 57$.

::mc TH
In a 100-metre swimming race, a shorter time is better. Maya's time was at the 85th percentile of the times for all swimmers in her age group. Which is the correct interpretation?
A. Maya swam faster than about 85% of the swimmers in her age group.
B. Maya's time was 85% of the fastest time in her age group.
C. About 85% of the swimmers in her age group had times less than or equal to Maya's, so she was slower than most of them.
D. Maya's time was 0.85 standard deviations above the mean time.
::key C
The 85th percentile means about 85% of times are at or below Maya's; since lower times are better, about 85% of swimmers were at least as fast as she was.

::mc VD
A volleyball club has two teams. Team X has 12 players with a mean height of 178 cm. Team Y has 18 players with a mean height of 172 cm. What is the mean height of all 30 players?
A. 175.0 cm
B. 173.6 cm
C. 176.2 cm
D. 174.4 cm
::key D
$(12 \times 178 + 18 \times 172)/30 = 5232/30 = 174.4$ cm; the simple average 175.0 ignores the different team sizes.

::mc TH
A nurse recorded their daily step count on 30 working days. The standard deviation of the 30 step counts is 1,250 steps. Which is the best interpretation of this value?
A. About 68% of the nurse's daily step counts are within 1,250 steps of the mean.
B. The difference between the highest and lowest daily step counts is about 1,250 steps.
C. The nurse's daily step counts typically differ from the mean of the 30 days by about 1,250 steps.
D. On a typical day the nurse walks about 1,250 steps.
::key C
SD measures the typical distance of values from the mean; the 68% statement needs an approximately normal distribution, which is not given.

::mc TH
Data from 50 towns show a correlation of $r = 0.81$ between the number of bicycle shops in a town and the number of cycling injuries reported in a year. Which conclusion is appropriate?
A. There is a strong positive linear association, but a variable such as the number of people who cycle could explain both.
B. Opening more bicycle shops in a town will cause more cycling injuries.
C. About 81% of cycling injuries are caused by bicycles bought in local shops.
D. Because $r$ is less than 1, there is no meaningful association between the two variables.
::key A
Correlation does not show causation; the number of cyclists (or town size) is a likely lurking variable.

::mc TH
A survey asked 300 students how they usually travel to school.

| | Walk | Bus | Car | Total |
|---|---|---|---|---|
| Middle school | 42 | 78 | 30 | 150 |
| High school | 36 | 64 | 50 | 150 |
| Total | 78 | 142 | 80 | 300 |

What proportion of the high-school students usually travel by car?
A. 0.333
B. 0.167
C. 0.625
D. 0.267
::key A
$50/150 \approx 0.333$. ($50/80 = 0.625$ is the proportion of car travellers who are in high school.)

::mc TH
A delivery company recorded the distance $x$ (km) and the delivery time $y$ (minutes) for 12 of its routes. The least-squares regression line is $\hat{y} = 8.4 + 2.35x$, with $r = 0.93$ and $s = 4.1$ minutes.

One route is 14 km long and took 37 minutes. What is the residual for this route?
A. $4.3$ minutes
B. $-4.3$ minutes
C. $41.3$ minutes
D. $2.35$ minutes
::key B
$\hat{y} = 8.4 + 2.35(14) = 41.3$; residual $= 37 - 41.3 = -4.3$ minutes.

::mc TH
A delivery company recorded the distance $x$ (km) and the delivery time $y$ (minutes) for 12 of its routes. The least-squares regression line is $\hat{y} = 8.4 + 2.35x$, with $r = 0.93$ and $s = 4.1$ minutes.

Which is the best interpretation of $s = 4.1$ minutes?
A. The delivery time increases by about 4.1 minutes for each additional kilometre.
B. About 4.1% of the variation in delivery time is not explained by distance.
C. The actual delivery times typically differ from the times predicted by the line by about 4.1 minutes.
D. The standard deviation of the 12 delivery times is 4.1 minutes.
::key C
$s$ is the typical size of a residual (prediction error) from the line.

::mc TH
A delivery company recorded the distance $x$ (km) and the delivery time $y$ (minutes) for 12 of its routes. The least-squares regression line is $\hat{y} = 8.4 + 2.35x$, with $r = 0.93$ and $s = 4.1$ minutes.

Which is the best interpretation of the $y$-intercept of the line?
A. Every route takes at least 8.4 minutes longer than predicted.
B. For each additional minute of delivery time, distance increases by 8.4 km.
C. The average delivery time of the 12 routes is 8.4 minutes.
D. The predicted delivery time for a route of 0 km is 8.4 minutes.
::key D
The intercept is the predicted $y$ when $x = 0$; here it could reflect loading time, though 0 km is outside the data.

::mc VD
A shop recorded the age (years) and resale price of 20 used bicycles and computed the least-squares regression line. A 21st bicycle is added whose age is much greater than all the others and whose price lies exactly on the existing least-squares line. What is the effect of adding this point?
A. The slope changes and the correlation becomes weaker.
B. The slope changes and the correlation stays the same.
C. The slope stays the same and the correlation becomes stronger.
D. The slope stays the same and the correlation becomes weaker.
::key C
A point with residual 0 leaves the least-squares equations satisfied, so the line is unchanged; the extra spread in $x$ with no added error increases $r^2$ (in the check script's simulated data $|r|$ rises from 0.876 to 0.973).

::mc TH
A gym manager wants feedback from members. The manager picks a random number between 1 and 20, asks the member with that position in Monday's entry list, and then asks every 20th member after that. What type of sample is this?
A. Simple random sample
B. Stratified random sample
C. Systematic random sample
D. Cluster sample
::key C
A random start followed by every 20th member is a systematic random sample.

::mc TH
A city council survey asks residents: "Don't you agree that the city should spend more to repair its unsafe and dangerous bus stops?" Which type of bias is most likely, and in what direction?
A. Nonresponse bias; the proportion who support spending will be underestimated.
B. Response bias from the wording; the proportion who support spending will be overestimated.
C. Undercoverage; the proportion who support spending will be underestimated.
D. Voluntary response bias; the proportion who support spending will be overestimated.
::key B
The leading question ("Don't you agree…unsafe and dangerous") pushes people to agree, so support is overestimated.

::mc TH
Researchers compare three brands of running shoe on two surfaces (a track and grass). Each runner is randomly assigned one brand and one surface, and their sprint time is recorded. How many treatments are there in this experiment?
A. 5
B. 12
C. 2
D. 6
::key D
$3 \text{ brands} \times 2 \text{ surfaces} = 6$ treatments.

::mc TH
In a study of a new herbal sleep drink, 60 volunteers are randomly assigned to drink either the herbal drink or a placebo drink that looks and tastes the same. The volunteers do not know which drink they received. The nurses who rate each volunteer's sleep quality do know which drink each volunteer received. Which statement best describes this design?
A. It is single-blind, because only the volunteers are unaware of the treatment.
B. It is double-blind.
C. It is not blinded at all, because the nurses know the treatments.
D. It is a matched-pairs design.
::key A
Only the subjects are blind; for double-blind the nurses rating sleep would also need to be unaware.

::mc TH
Fifty volunteers from a city's cycling club were randomly assigned to one of two training plans. After eight weeks, the cyclists on Plan B had significantly faster average times than those on Plan A. Which conclusion is most appropriate?
A. Plan B causes faster times for cyclists like these volunteers, but the result should not be generalised to all cyclists in the city.
B. Plan B causes faster times for all cyclists in the city.
C. There is an association between plan and time, but no cause-and-effect conclusion is possible.
D. Plan B causes faster times, and the result applies to all cyclists in the city because the sample was large.
::key A
Random assignment allows a cause-and-effect conclusion, but the volunteers were not randomly selected from all cyclists in the city.

::mc VD
A supermarket chain has stores in both city centres and rural towns, and customer satisfaction is believed to differ a lot between the two types of store. Why might a stratified random sample (by type of store) be preferred to a simple random sample of the same size?
A. It removes all sources of bias from the survey.
B. It is the only way to make sure every customer has the same chance of being chosen.
C. Because responses are more alike within each type of store, the estimate of overall satisfaction will tend to be less variable.
D. It allows the chain to conclude that store type causes differences in satisfaction.
::key C
Stratifying on a variable related to the response gives strata with similar responses, which reduces the variability of the overall estimate.

::mc VD
On her way to school, Lina passes two traffic lights. The probability that the first light is red is 0.4 and the probability that the second light is red is 0.3. The lights operate independently. What is the probability that exactly one of the two lights is red?
A. 0.12
B. 0.58
C. 0.70
D. 0.46
::key D
$P = 0.4(0.7) + 0.6(0.3) = 0.28 + 0.18 = 0.46$.

::mc VD
A health screening test is used in a population in which 2% of people have a certain condition. The test is positive for 95% of people who have the condition and for 8% of people who do not have it. If a randomly chosen person tests positive, what is the probability that the person has the condition?
A. 0.950
B. 0.097
C. 0.195
D. 0.019
::key C
$P(\text{pos}) = 0.02(0.95) + 0.98(0.08) = 0.0974$; $P(\text{cond}\mid\text{pos}) = 0.019/0.0974 \approx 0.195$.

::mc VD
The number of items $X$ bought by a randomly chosen shopper at an express checkout has the probability distribution below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $P(X = x)$ | 0.20 | 0.35 | 0.30 | 0.15 |

What is the standard deviation of $X$?
A. 0.94
B. 2.40
C. 2.59
D. 0.97
::key D
$\mu = 2.4$; $\sigma^2 = \sum (x - 2.4)^2 p = 0.94$; $\sigma = \sqrt{0.94} \approx 0.97$.

::mc VD
Ben's time to walk to the bus stop has mean 6 minutes and standard deviation 1.5 minutes. His bus ride has mean 22 minutes and standard deviation 4 minutes. The two times are independent. What is the standard deviation of his total travel time?
A. 5.50 minutes
B. 4.27 minutes
C. 18.25 minutes
D. 2.50 minutes
::key B
Variances add for independent variables: $\sqrt{1.5^2 + 4^2} = \sqrt{18.25} \approx 4.27$ minutes.

::mc VD
At a coffee kiosk, 30% of customers bring a reusable cup. Ten customers are selected at random. What is the probability that exactly 4 of them bring a reusable cup?
A. 0.008
B. 0.200
C. 0.350
D. 0.850
::key B
$\binom{10}{4}(0.3)^4(0.7)^6 \approx 0.200$ (binompdf). 0.850 is $P(X \le 4)$ and 0.350 is $P(X \ge 4)$.

::mc VD
A school sells 500 raffle tickets at 5 dollars each. One ticket wins a 200-dollar prize, two tickets win 50 dollars each, and five tickets win 20 dollars each. What is the expected net gain for a person who buys one ticket?
A. $0.80$ dollars
B. $-4.46$ dollars
C. $-5.00$ dollars
D. $-4.20$ dollars
::key D
Expected prize $= (200 + 2(50) + 5(20))/500 = 0.80$ dollars, so expected net gain $= 0.80 - 5 = -4.20$ dollars.

::mc VD
The distance a certain brand of running shoe lasts before wearing out is approximately normal with mean 640 km and standard deviation 85 km. Which distance marks the 90th percentile of this distribution?
A. 749 km
B. 725 km
C. 780 km
D. 531 km
::key A
$z = 1.2816$ for the 90th percentile; $640 + 1.2816(85) \approx 749$ km.

::mc VD
In a large city, 40% of residents use public transport to get to work. A simple random sample of 150 residents is selected. What is the approximate probability that more than 45% of the sample use public transport?
A. 0.040
B. 0.394
C. 0.894
D. 0.106
::key D
$\sigma_{\hat{p}} = \sqrt{0.4(0.6)/150} = 0.04$; $z = (0.45 - 0.40)/0.04 = 1.25$; $P(Z > 1.25) \approx 0.106$. (Large counts: 60 and 90.)

::mc TH
A school canteen manager will add a healthier lunch option only if there is convincing evidence that more than 60% of the school's students would buy it. In a random sample of 220 of the school's 2,600 students, 145 said they would buy it. The manager tests $H_0: p = 0.60$ against $H_a: p > 0.60$ at the $\alpha = 0.05$ level.

Which calculation correctly checks the Large Counts condition for this test?
A. $n = 220 \ge 30$
B. $220(0.60) = 132 \ge 10$ and $220(0.40) = 88 \ge 10$
C. $145 \ge 10$ and $220 - 145 = 75 \ge 10$
D. $220 \le 0.10(2{,}600) = 260$
::key B
For a significance test the Large Counts condition uses $p_0$: $np_0 = 132$ and $n(1 - p_0) = 88$. Option D is the 10% condition, and it is checked as $n \le 0.10N$.

::mc VD
A school canteen manager will add a healthier lunch option only if there is convincing evidence that more than 60% of the school's students would buy it. In a random sample of 220 of the school's 2,600 students, 145 said they would buy it. The manager tests $H_0: p = 0.60$ against $H_a: p > 0.60$ at the $\alpha = 0.05$ level.

Which gives the test statistic and P-value?
A. $z \approx 1.79$, P-value $\approx 0.074$
B. $z \approx 1.85$, P-value $\approx 0.032$
C. $z \approx 1.79$, P-value $\approx 0.963$
D. $z \approx 1.79$, P-value $\approx 0.037$
::key D
$\hat{p} = 145/220 \approx 0.659$; $z = (0.659 - 0.60)/\sqrt{0.6(0.4)/220} \approx 1.79$; one-sided P-value $\approx 0.037$.

::mc TH
A school canteen manager will add a healthier lunch option only if there is convincing evidence that more than 60% of the school's students would buy it. In a random sample of 220 of the school's 2,600 students, 145 said they would buy it. The manager tests $H_0: p = 0.60$ against $H_a: p > 0.60$ at the $\alpha = 0.05$ level.

Which conclusion is appropriate at the $\alpha = 0.05$ level?
A. Fail to reject $H_0$; there is convincing evidence that exactly 60% of students would buy the option.
B. Reject $H_0$; there is convincing evidence that more than 60% of the school's students would buy the option.
C. Reject $H_0$; this proves that more than 60% of students would buy the option.
D. Fail to reject $H_0$; there is not convincing evidence that more than 60% of students would buy the option.
::key B
P-value $0.037 < 0.05$, so reject $H_0$; the conclusion is about the population of students and does not claim proof.

::mc VD
In a random sample of 400 adults in a town, 88 said they had a flu vaccination this winter. Which is a 90% confidence interval for the proportion of all adults in the town who had a flu vaccination this winter?
A. $(0.186, 0.254)$
B. $(0.199, 0.241)$
C. $(0.179, 0.261)$
D. $(0.167, 0.273)$
::key A
$\hat{p} = 0.22$; $0.22 \pm 1.645\sqrt{0.22(0.78)/400} = 0.22 \pm 0.034$, giving $(0.186, 0.254)$. C is the 95% interval and D the 99% interval.

::mc VD
A researcher plans to repeat the survey in Question 31 with four times as many adults. Assuming the sample proportion is about the same, how will the margin of error of a 90% confidence interval change?
A. It will be about one-quarter as large.
B. It will stay about the same.
C. It will be about half as large.
D. It will be about twice as large.
::key C
Margin of error is proportional to $1/\sqrt{n}$; $1/\sqrt{4} = 1/2$.

::mc VD
A sports scientist randomly assigned 310 youth players to one of two warm-up routines. Of the 150 players on Routine A, 18 were injured during the season; of the 160 players on Routine B, 33 were injured. To test whether the injury rate is lower for Routine A, which gives the pooled proportion $\hat{p}_c$ and the test statistic $z$ for $\hat{p}_A - \hat{p}_B$?
A. $\hat{p}_c \approx 0.165$, $z \approx -4.10$
B. $\hat{p}_c \approx 0.165$, $z \approx -0.09$
C. $\hat{p}_c \approx 0.165$, $z \approx 2.05$
D. $\hat{p}_c \approx 0.165$, $z \approx -2.05$
::key D
$\hat{p}_A = 0.12$, $\hat{p}_B = 0.206$, $\hat{p}_c = 51/310 \approx 0.165$; $z = -0.086/\sqrt{0.165(0.835)(1/150 + 1/160)} \approx -2.05$. Option A uses $\sqrt{\hat{p}_c(1 - \hat{p}_c)/310}$, treating the 310 players as one sample; B omits the standard error; C reverses the sign.

::mc VD
A transport authority tests $H_0: p = 0.25$ against $H_a: p > 0.25$, where $p$ is the proportion of all its buses that arrive more than 5 minutes late. Which describes a Type I error in this context?
A. Concluding that more than 25% of buses are late when in fact 25% are late.
B. Concluding that 25% of buses are late when in fact more than 25% are late.
C. Failing to find convincing evidence that more than 25% of buses are late when in fact more than 25% are late.
D. Concluding that fewer than 25% of buses are late when in fact 25% are late.
::key A
A Type I error is rejecting a true $H_0$: concluding more than 25% are late when the true proportion is 0.25.

::mc VD
A researcher is planning a significance test about a population proportion. Which change would increase the power of the test, with everything else unchanged?
A. Decreasing the sample size
B. Changing the significance level from 0.05 to 0.01
C. Using a two-sided alternative instead of a one-sided alternative in the correct direction
D. Increasing the sample size
::key D
A larger sample gives a smaller standard error, so a real difference is more likely to be detected. A smaller $\alpha$ and a two-sided test both reduce power.

::mc TH
A nutritionist will compute a 95% confidence interval for a population mean using a random sample of 18 people. Which critical value $t^*$ should be used?
A. 1.960
B. 2.110
C. 2.101
D. 1.740
::key B
$df = 18 - 1 = 17$; $t^* = 2.110$ (2.101 uses $df = 18$; 1.740 is for 90%).

::mc VD
A random sample of 25 high-school students in a district reported their sleep on a school night. The sample mean was 6.8 hours and the sample standard deviation was 1.1 hours. The data show no strong skewness or outliers. Which is a 95% confidence interval for the mean sleep of all high-school students in the district?
A. $(6.58, 7.02)$ hours
B. $(6.35, 7.25)$ hours
C. $(6.37, 7.23)$ hours
D. $(4.53, 9.07)$ hours
::key B
$t^* = 2.064$ ($df = 24$); $6.8 \pm 2.064(1.1/\sqrt{25}) = 6.8 \pm 0.454$, giving $(6.35, 7.25)$.

::mc VD
Six randomly selected members of a school athletics team ran 400 m before and after a four-week training programme. Their times (seconds) are shown.

| Runner | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Before | 72.4 | 75.1 | 70.8 | 78.3 | 74.0 | 76.5 |
| After | 70.9 | 74.6 | 70.1 | 75.8 | 73.2 | 74.4 |

What is the test statistic for a test of whether the programme reduces mean time (using differences before $-$ after)?
A. $t \approx 4.04$
B. $t \approx 0.94$
C. $t \approx 1.65$
D. $t \approx 9.89$
::key A
Differences: 1.5, 0.5, 0.7, 2.5, 0.8, 2.1; $\bar{x}_d = 1.35$, $s_d \approx 0.819$; $t = 1.35/(0.819/\sqrt{6}) \approx 4.04$. 0.94 treats the data as two independent samples.

::mc VD
A company claims that its wireless headphones last 30 hours on a full charge. A consumer group tests $H_0: \mu = 30$ against $H_a: \mu < 30$ using a random sample of headphones and obtains a sample mean of 28.9 hours with a P-value of 0.03. Which is the correct interpretation of the P-value?
A. There is a 3% probability that the true mean battery life is 30 hours.
B. If the true mean battery life is 30 hours, there is a 3% probability of getting a sample mean of 28.9 hours or less by chance.
C. There is a 3% probability that the company's claim is false.
D. About 3% of these headphones last less than 28.9 hours.
::key B
A P-value is the probability, assuming $H_0$ is true, of a result at least as extreme as the one observed.

::mc VD
Two sports drinks were compared in a randomised experiment. A 95% confidence interval for $\mu_A - \mu_B$, the difference in mean heart-rate recovery time (seconds) for Drink A minus Drink B, is $(-3.2, 1.4)$. Which conclusion is appropriate?
A. Drink A gives a recovery time that is 0.9 seconds shorter on average.
B. Because most of the interval is negative, there is convincing evidence that Drink A gives a shorter mean recovery time.
C. Because the interval contains 0, there is not convincing evidence of a difference in mean recovery time between the two drinks.
D. 95% of athletes recover between 3.2 seconds faster and 1.4 seconds slower with Drink A.
::key C
0 is a plausible value of $\mu_A - \mu_B$, so the data do not give convincing evidence of a difference.

::mc VD
A random sample of 35 bus commuters in a city had a mean commute time of 34.2 minutes with standard deviation 7.5 minutes. An independent random sample of 40 tram commuters had a mean of 30.8 minutes with standard deviation 6.1 minutes. What is the two-sample $t$ statistic for testing whether the mean commute times differ?
A. $t \approx 2.13$
B. $t \approx 0.35$
C. $t \approx 1.34$
D. $t \approx 1.52$
::key A
$t = (34.2 - 30.8)/\sqrt{7.5^2/35 + 6.1^2/40} = 3.4/1.593 \approx 2.13$.

::mc VDC
Using a random sample, a quality engineer computed a 95% confidence interval for the mean weight (grams) of cereal bars produced by a machine: $(12.1, 14.5)$. The engineer also wants to test $H_0: \mu = 15$ against $H_a: \mu \ne 15$ at $\alpha = 0.05$ using the same data. What can be concluded?
A. Fail to reject $H_0$, because 15 is not in the 95% confidence interval.
B. Reject $H_0$, because 15 is not in the 95% confidence interval.
C. Reject $H_0$, because the interval has width less than 15.
D. No conclusion is possible without the P-value.
::key B
A two-sided test at $\alpha = 0.05$ rejects exactly the values of $\mu_0$ outside the 95% confidence interval; 15 is outside $(12.1, 14.5)$.
:::

## Section II: free response

Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 10 points, so the section is out of 40.

<div class="frq-total"></div>

:::exercise Collecting data (10 points)
A community garden has 24 tomato plots of equal size, all planted with the same tomato variety. Eight plots are along the south fence and get full sun, eight are in the middle and get partial sun, and eight are next to a row of trees and are mostly shaded. The garden committee wants to know whether a new organic fertiliser increases tomato yield compared with the standard fertiliser the garden already uses. At the end of the season, the total weight (kg) of ripe tomatoes picked from each plot will be recorded.

(a) Identify the experimental units, the treatments and the response variable in this experiment. [2 points]

(b) The committee decides to block by amount of sunlight. Explain why blocking by sunlight is a sensible choice, and describe how to randomly assign the treatments to the plots within the blocks. [3 points]

(c) One gardener suggests letting each plot holder choose which fertiliser to use. Explain how this could lead to confounding, and give a specific example of a variable that could be confounded with the fertiliser. [3 points]

(d) Explain why the committee should include plots that receive the standard fertiliser rather than only treating some plots with the new fertiliser. Then state one limitation on how widely the results can be applied. [2 points]

::hint
- Lesson 4: experimental units, treatments, response; randomised block design; confounding; control groups; scope of inference.
- Ask yourself: what is being treated (the plots), what varies by design (fertiliser), and what other variable strongly affects yield (sunlight)?
- For random assignment, give a method someone else could carry out: number the units, use a random process, and say what happens to which units.

::solution
**(a)** The experimental units are the 24 garden plots. The treatments are the new organic fertiliser and the standard fertiliser. The response variable is the total weight (kg) of ripe tomatoes picked from each plot during the season.

**(b)** Tomato yield depends strongly on how much sun a plot receives, so the full-sun, partial-sun and shaded plots are likely to give very different yields whatever fertiliser is used. Blocking puts similar plots together, so comparing fertilisers within each block removes the variation in yield caused by sunlight, making it easier to detect a real effect of the fertiliser.

Random assignment within blocks: In each block of 8 plots, number the plots 1 to 8. Put eight identical slips numbered 1 to 8 in a hat, mix them and draw four without replacement; the plots with those numbers get the new fertiliser and the remaining four get the standard fertiliser. Repeat separately for each of the three blocks. (A random number generator choosing 4 distinct integers from 1 to 8 for each block is equally good.) Within each block, compare the mean yield of the two treatment groups.

**(c)** If plot holders choose, the type of plot holder (or plot) may be related to the fertiliser choice, and that characteristic may also affect yield. Then we could not tell whether a difference in yield was caused by the fertiliser or by the other variable. Example: more experienced, keener gardeners might be more likely to try the new organic fertiliser, and they may also water and weed more often. Their plots could produce more tomatoes because of the extra care, so the effect of watering and weeding would be confounded with the effect of the fertiliser. (Another valid example: holders of the sunny plots might be more willing to buy the new product, so sunlight would be confounded with fertiliser.)

**(d)** The standard-fertiliser plots form a comparison (control) group. Yields change from season to season because of weather, pests and so on; without a comparison group grown at the same time under the same conditions, we could not tell whether high yields from the new fertiliser were due to the fertiliser or to a good season. Limitation: the plots were not randomly selected from a larger population; the results apply only to plots like these (this garden, this tomato variety, this season's weather) and should not be generalised to other gardens or crops without further study.

**Answer:** Plots are the units, the two fertilisers are the treatments and the weight of tomatoes per plot is the response; block by sunlight and randomly give 4 of 8 plots per block each fertiliser; self-selection could confound gardener care or sunlight with fertiliser; the standard-fertiliser plots provide the comparison needed, and results apply only to plots like these.
:::

:::rubric
a | At least two of these three correct in context: plots as units; the two fertilisers as treatments; weight of tomatoes per plot as response.
a | All three correct, with the response given with its units of measurement and "per plot".
b | Explains that sunlight is related to yield (so plots within a block are similar).
b | Explains that blocking reduces or accounts for variation from sunlight, so the fertiliser comparison is more precise.
b | A random assignment method carried out separately within each block that assigns 4 of 8 plots to each treatment and is described clearly enough to replicate. If the assignment ignores the blocks (for example a single random draw of 12 from 24), the third point is not earned.
c | Names a specific variable that could be related to the choice of fertiliser.
c | Explains how that variable is linked to the choice of fertiliser.
c | Explains how that variable also affects tomato yield, so its effect cannot be separated from the effect of the fertiliser. A generic statement ("other variables may affect the result") earns at most 1 point.
d | The control group gives a baseline under the same conditions so that the effect of the new fertiliser can be measured (rules out season, weather and similar explanations).
d | A valid limitation on scope (for example, no random selection, so results apply only to plots like these, this variety or this season).
:::

:::exercise Analysing data (10 points)
A utility company studied 10 households in towns at different latitudes. For each household it recorded the average number of hours of daylight per day in January ($x$) and the household's average electricity use per day in January ($y$, in kilowatt-hours, kWh).

| Household | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Daylight (hours) | 8.2 | 8.9 | 9.4 | 9.8 | 10.3 | 10.7 | 11.1 | 11.6 | 12.0 | 12.5 |
| Electricity (kWh/day) | 24.6 | 22.0 | 22.3 | 20.1 | 20.9 | 18.2 | 19.6 | 16.8 | 17.7 | 15.4 |

A scatterplot shows a linear pattern with no unusual points. Computer output for the least-squares regression of electricity use on daylight is shown.

| Predictor | Coef |
|---|---|
| Constant | 39.820 |
| Daylight | −1.9197 |

S = 0.9063  R-sq = 90.72%

(a) Interpret the slope of the least-squares regression line in context. [2 points]

(b) Calculate the predicted electricity use and the residual for Household 4. Interpret the residual in context. [3 points]

(c) Find the value of the correlation coefficient $r$ and interpret it in context. [3 points]

(d) The company wants to use this model to predict the electricity use of a household in a town that has 16 hours of daylight per day. Explain why this prediction may not be reliable. [2 points]

::hint
- Lesson 3: reading regression output, slope as predicted change, residual $= y - \hat{y}$, $r$ from $R^2$ (the sign comes from the slope), extrapolation.
- Write the equation first: $\widehat{\text{electricity}} = 39.820 - 1.9197(\text{daylight})$.
- Interpretations must be in context, mention the variables with units, and use "predicted" for the response.

::solution
**(a)** For each additional hour of daylight per day, the predicted average electricity use decreases by about 1.92 kWh per day.

**(b)** Household 4 has $x = 9.8$ hours and $y = 20.1$ kWh/day.

$\hat{y} = 39.820 - 1.9197(9.8) \approx 21.01$ kWh/day.

Residual $= y - \hat{y} = 20.1 - 21.01 \approx -0.91$ kWh/day.

Household 4 used about 0.91 kWh per day less electricity than the regression line predicts for a household with 9.8 hours of daylight.

**(c)** $r = -\sqrt{0.9072} \approx -0.952$. The sign is negative because the slope is negative. There is a strong, negative, linear association between hours of daylight and average daily electricity use for these households: households with more daylight tend to use less electricity.

**(d)** The daylight values in the data range only from 8.2 to 12.5 hours. Sixteen hours is far outside this range, so using the line would be extrapolation: there is no evidence that the linear pattern continues there (for example, electricity use cannot keep falling in a straight line, and towns with 16 hours of January daylight would have very different climates and heating or cooling needs). The predicted value, $39.820 - 1.9197(16) \approx 9.1$ kWh/day, may be far from the truth.

**Answer:** Predicted use falls about 1.92 kWh/day per extra hour of daylight; Household 4: $\hat{y} \approx 21.01$, residual $\approx -0.91$ kWh/day (below prediction); $r \approx -0.952$, a strong negative linear association; 16 hours is extrapolation beyond 8.2–12.5 hours.
:::

:::rubric
a | Correct value and direction: electricity use decreases by about 1.92 kWh per day for each additional hour of daylight.
a | Says "predicted" or "average", with units and context. Treating the slope as a certain change, or reversing the variables, earns 0 points for part (a).
b | Predicted value about 21.01 kWh/day with work shown.
b | Residual about $-0.91$ kWh/day computed as actual minus predicted.
b | Interpretation in context stating the household used about 0.91 kWh/day less than predicted. Using unrounded coefficients (residual $-0.908$) is also accepted.
c | $r \approx -0.952$ (negative sign required).
c | Describes direction and strength (strong, negative).
c | Says "linear" and states it in context (daylight and electricity use). Interpreting $R^2$ instead of $r$ earns at most 1 point.
d | Notes that 16 hours is outside the range of $x$-values in the data (8.2 to 12.5 hours).
d | Explains that the linear relationship may not continue beyond the observed data, so the prediction is extrapolation and may be unreliable.
:::

:::exercise Inference (10 points)
In 2019, a city's transport survey found that 12% of the city's commuters cycled to work. After building a network of protected bike lanes, the city selected a random sample of 650 commuters from its register of about 410,000 commuters in 2026. Of these, 98 said they cycle to work.

Do these data provide convincing evidence, at the $\alpha = 0.05$ significance level, that the proportion of all the city's commuters who cycle to work is greater than in 2019? Give a complete answer: state the hypotheses and parameter, name the procedure and check its conditions, carry out the calculations, and state a conclusion in context. [10 points: State 2, Plan 3, Do 3, Conclude 2]

::hint
- Lesson 7: one-sample $z$ test for a proportion. Lesson 9: the four-step structure and how each step is scored.
- The key words "greater than in 2019" give a one-sided alternative with $p_0 = 0.12$.
- For a test, check Large Counts with $p_0$, not with $\hat{p}$.

::solution
**State.** Let $p$ = the proportion of all the city's commuters in 2026 who cycle to work.

$H_0: p = 0.12$  $H_a: p > 0.12$, at $\alpha = 0.05$.

**Plan.** One-sample $z$ test for a proportion.
- Random: the 650 commuters were a random sample from the city's commuter register.
- 10%: $n = 650$ is less than 10% of all commuters, since $0.10(410{,}000) = 41{,}000$; so sampling without replacement is fine.
- Large Counts: $np_0 = 650(0.12) = 78 \ge 10$ and $n(1 - p_0) = 650(0.88) = 572 \ge 10$, so the sampling distribution of $\hat{p}$ is approximately normal.

**Do.** $\hat{p} = 98/650 \approx 0.1508$.

$\sigma_{\hat{p}} = \sqrt{\dfrac{0.12(0.88)}{650}} \approx 0.01275$

$z = \dfrac{0.1508 - 0.12}{0.01275} \approx 2.41$

P-value $= P(Z \ge 2.41) \approx 0.0079$ (values rounded to 4 decimal places in the working; normalcdf gives 0.0079).

**Conclude.** Because the P-value $\approx 0.008 < \alpha = 0.05$, we reject $H_0$. There is convincing evidence that the proportion of all the city's commuters who cycle to work in 2026 is greater than 0.12, the 2019 proportion. (Because this is an observational comparison with a past rate, we cannot conclude that the bike lanes caused the increase.)

**Answer:** $z \approx 2.41$, P-value $\approx 0.008 < 0.05$; reject $H_0$: convincing evidence that more than 12% of the city's commuters now cycle to work.
:::

:::rubric
- | **State:** correct hypotheses $H_0: p = 0.12$, $H_a: p > 0.12$.
- | **State:** parameter defined in context (proportion of **all** the city's commuters who cycle to work). Hypotheses written with $\hat{p}$ earn 0 for that point.
- | **Plan:** names the one-sample $z$ test for a proportion (by name or formula).
- | **Plan:** random condition and 10% condition both addressed in context.
- | **Plan:** Large Counts checked with $p_0$ ($78$ and $572$). Checking with observed counts (98 and 552) earns this point only if the student notes that $p_0$ should be used.
- | **Do:** correct $\hat{p} \approx 0.151$ and standard error using $p_0$.
- | **Do:** $z \approx 2.41$.
- | **Do:** P-value $\approx 0.008$, consistent with the $z$-value and one-sided alternative.
- | **Conclude:** correct decision linked to the P-value compared with $\alpha$.
- | **Conclude:** conclusion in context about the population proportion with non-definitive language ("convincing evidence", not "proves"). A conclusion that accepts $H_a$ as certain, or omits context, earns at most 1 point.
:::

:::exercise Integrated (10 points)
A drinks company fills bottles labelled 500 mL. When the filling machine is working correctly, the fill volumes are approximately normally distributed with mean 502 mL and standard deviation 3 mL.

(a) When the machine is working correctly, what is the probability that a randomly selected bottle contains less than 500 mL? [2 points]

(b) Every hour, a quality inspector selects a random sample of 9 bottles and computes the sample mean fill volume $\bar{x}$. Describe the sampling distribution of $\bar{x}$ (shape, centre and spread) when the machine is working correctly. [2 points]

(c) The company's rule is to stop the machine for adjustment whenever $\bar{x} < 500.5$ mL. If the machine is working correctly, find the probability that a single hourly check stops the machine. Then, assuming the hourly checks are independent, find the probability that at least one of the 8 checks in an 8-hour shift stops a correctly working machine. [3 points]

(d) In one hourly check, the 9 bottles have a mean fill volume of 499.8 mL. Calculate the probability of a sample mean this low or lower if the machine is working correctly, and use your answer to explain what the inspector should conclude about the machine. [3 points]

::hint
- Lesson 6: normal calculations and the sampling distribution of $\bar{x}$ ($\mu_{\bar{x}} = \mu$, $\sigma_{\bar{x}} = \sigma/\sqrt{n}$; normal when the population is normal).
- Lesson 5: independent repeated trials and the complement rule, $P(\text{at least one}) = 1 - P(\text{none})$.
- Lesson 7 or 8 ideas: a small probability under "working correctly" is evidence against that assumption.

::solution
**(a)** Let $X$ = fill volume. $z = \dfrac{500 - 502}{3} \approx -0.667$.

$P(X < 500) = P(Z < -0.667) \approx 0.2525$. About 25% of bottles are under 500 mL even when the machine works correctly.

**(b)** Because the population of fill volumes is approximately normal, the sampling distribution of $\bar{x}$ is approximately normal (for any $n$), with mean $\mu_{\bar{x}} = 502$ mL and standard deviation $\sigma_{\bar{x}} = 3/\sqrt{9} = 1$ mL. (The 10% condition holds because the machine fills far more than 90 bottles an hour.)

**(c)** $P(\bar{x} < 500.5) = P\left(Z < \dfrac{500.5 - 502}{1}\right) = P(Z < -1.5) \approx 0.0668$.

Over 8 independent checks, $P(\text{at least one stop}) = 1 - (1 - 0.0668)^8 \approx 1 - 0.5751 = 0.4249$, or about 0.425.

So even with a correctly working machine there is about a 42% chance of at least one unnecessary stop in a shift.

**(d)** $P(\bar{x} \le 499.8) = P\left(Z \le \dfrac{499.8 - 502}{1}\right) = P(Z \le -2.2) \approx 0.0139$.

If the machine were working correctly, a sample mean of 499.8 mL or less would happen in only about 1.4% of hourly checks. This is unusual, so it gives convincing evidence that the machine's mean fill volume has dropped below 502 mL. The inspector should stop the machine and adjust it (the result is also below the 500.5 mL threshold). It is still possible that the machine is fine and this was an unlucky sample, which would be a Type I error.

**Answer:** (a) $\approx 0.2525$; (b) approximately normal, mean 502 mL, SD 1 mL; (c) $\approx 0.0668$ per check and $\approx 0.425$ for at least one stop in 8 checks; (d) $P(\bar{x} \le 499.8) \approx 0.014$, so there is convincing evidence the mean fill has dropped and the machine should be adjusted.
:::

:::rubric
a | Correct set-up with the normal model identified (for example $N(502, 3)$ and boundary 500, or $z = -0.667$).
a | Probability about 0.25 (0.2525). Calculator syntax alone (normalcdf with labelled values) is acceptable for the set-up point only if the parameters and boundary are labelled.
b | Shape approximately normal, with the reason that the population is normal.
b | Mean 502 mL and standard deviation 1 mL. Giving the standard deviation as 3 mL earns 0 for this point.
c | $P(\bar{x} < 500.5)$ set up using $\sigma_{\bar{x}} = 1$.
c | Correct value about 0.0668.
c | $1 - (1 - 0.0668)^8 \approx 0.425$ (follow-through from an incorrect single-check probability is accepted).
d | Correct set-up using the sampling distribution from (b).
d | Probability about 0.014.
d | Conclusion that this result is unlikely if the machine works correctly, so there is evidence the mean has decreased and the machine should be stopped/adjusted, in context. Using $\sigma = 3$ (probability about 0.23) earns at most 1 point.
:::

## Which lesson each question comes from

| Question | Topic | Lesson |
|---|---|---|
| 1 | Median from a frequency table | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 2 | Effect of a linear transformation on mean and SD | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 3 | Comparing five-number summaries (IQR) | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 4 | Stemplot: shape, mean vs median | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 5 | Interpreting a percentile | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 6 | Combined (weighted) mean | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 7 | Interpreting standard deviation | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 8 | Correlation vs causation, lurking variable | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 9 | Conditional proportion from a two-way table | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 10 | Residual | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 11 | Interpreting $s$ in regression | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 12 | Interpreting the $y$-intercept | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 13 | Effect of a high-leverage point on the line | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 14 | Systematic random sample | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 15 | Question-wording (response) bias | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 16 | Factors and treatments | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 17 | Placebo and blinding | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 18 | Scope of inference | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 19 | Why stratify | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 20 | Independent events, exactly one | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 21 | Conditional probability (tree / Bayes) | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 22 | SD of a discrete random variable | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 23 | SD of a sum of independent random variables | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 24 | Binomial probability | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 25 | Expected value (net gain) | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 26 | Normal percentile (inverse normal) | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 27 | Sampling distribution of $\hat{p}$ | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 28 | Large Counts condition for a test | [Inference for proportions](lesson:apstats-inference-proportions) |
| 29 | One-proportion $z$ statistic and P-value | [Inference for proportions](lesson:apstats-inference-proportions) |
| 30 | Conclusion of a test | [Inference for proportions](lesson:apstats-inference-proportions) |
| 31 | One-proportion $z$ interval (90%) | [Inference for proportions](lesson:apstats-inference-proportions) |
| 32 | Margin of error and sample size | [Inference for proportions](lesson:apstats-inference-proportions) |
| 33 | Two-proportion $z$ test, pooled proportion | [Inference for proportions](lesson:apstats-inference-proportions) |
| 34 | Type I error in context | [Inference for proportions](lesson:apstats-inference-proportions) |
| 35 | Power | [Inference for proportions](lesson:apstats-inference-proportions) |
| 36 | Critical value $t^*$ | [Inference for means](lesson:apstats-inference-means) |
| 37 | One-sample $t$ interval | [Inference for means](lesson:apstats-inference-means) |
| 38 | Paired $t$ statistic | [Inference for means](lesson:apstats-inference-means) |
| 39 | Interpreting a P-value | [Inference for means](lesson:apstats-inference-means) |
| 40 | Two-sample $t$ interval interpretation | [Inference for means](lesson:apstats-inference-means) |
| 41 | Two-sample $t$ statistic | [Inference for means](lesson:apstats-inference-means) |
| 42 | Confidence interval and two-sided test | [Inference for means](lesson:apstats-inference-means) |
| FRQ 1 | Randomised block experiment, confounding, control | [Sampling, observational studies and experiments](lesson:apstats-collecting-data), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 2 | Regression: slope, residual, $r$, extrapolation | [Two-variable data and linear regression](lesson:apstats-two-variable-regression), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 3 | One-sample $z$ test for a proportion | [Inference for proportions](lesson:apstats-inference-proportions), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 4 | Normal model, sampling distribution of $\bar{x}$, decision | [Probability and random variables](lesson:apstats-probability-random-variables), [Normal models and sampling distributions](lesson:apstats-sampling-distributions), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
