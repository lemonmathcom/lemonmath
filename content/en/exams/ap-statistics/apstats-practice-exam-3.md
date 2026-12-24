---
title: AP Statistics practice exam 3
description: "A third full AP Statistics practice exam in the 2027 format: 42 new multiple-choice questions and four free-response questions with point-by-point scoring."
minutes: 180
type: test
---

This third exam suits the last two weeks before the real one. Before you start, read your notes from the first two exams, find the kind of mistake you make most often and watch for it this time. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.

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
An environmental agency recorded the daily water use, in litres, of 50 randomly selected households. The results are summarised in the table.

| Daily water use (litres) | Number of households |
|---|---|
| 100 to less than 150 | 16 |
| 150 to less than 200 | 13 |
| 200 to less than 250 | 10 |
| 250 to less than 300 | 7 |
| 300 to less than 350 | 4 |

Which interval contains the median daily water use?
A. 100 to less than 150 litres
B. 200 to less than 250 litres
C. 150 to less than 200 litres
D. 250 to less than 300 litres
::key C
$n = 50$, so the median is between the 25th and 26th values; cumulative counts are 16, 29, …, so both lie in 150 to less than 200 (A is the modal class, not the median class).

::mc TH
A music streaming service reports that the length of one song is at the 80th percentile of the lengths of all songs on a popular playlist. Which statement is the correct interpretation?
A. The song is 80% longer than the average song on the playlist.
B. The song is 80% as long as the longest song on the playlist.
C. About 80% of the songs on the playlist are longer than this song.
D. About 80% of the songs on the playlist are this length or shorter.
::key D
the $k$th percentile is the value with about $k\%$ of the data at or below it.

::mc TH
The temperatures of 40 compost piles on a farm have a mean of 54 °C and a standard deviation of 6 °C. The farmer converts every temperature to degrees Fahrenheit using $F = 1.8C + 32$. What are the mean and standard deviation of the temperatures in degrees Fahrenheit?
A. Mean 129.2 °F, standard deviation 42.8 °F
B. Mean 129.2 °F, standard deviation 10.8 °F
C. Mean 97.2 °F, standard deviation 10.8 °F
D. Mean 129.2 °F, standard deviation 6 °F
::key B
mean $= 1.8(54) + 32 = 129.2$ °F; SD $= 1.8(6) = 10.8$ °F (adding 32 does not change spread).

::mc VD
A company recorded the one-way commute times, in minutes, of employees at two of its offices. The five-number summaries are shown.

| Office | Minimum | $Q_1$ | Median | $Q_3$ | Maximum |
|---|---|---|---|---|---|
| P | 8 | 15 | 22 | 30 | 41 |
| Q | 5 | 18 | 24 | 27 | 52 |

Which statement must be true?
A. About half of the employees at Office P commute more than 30 minutes.
B. Office Q has a larger range but a smaller interquartile range than Office P.
C. The mean commute time at Office Q is greater than the mean commute time at Office P.
D. More employees at Office Q than at Office P commute more than 24 minutes.
::key B
range P $= 41 - 8 = 33$, Q $= 52 - 5 = 47$; IQR P $= 30 - 15 = 15$, Q $= 27 - 18 = 9$. Means and counts cannot be found from five-number summaries; above $Q_3$ is about 25%, not half.

::mc VDC
A food delivery service recorded 20 delivery times. The mean was 31 minutes and the standard deviation was 5 minutes. A 21st delivery took exactly 31 minutes and was added to the data. How do the mean and standard deviation of the 21 delivery times compare with those of the original 20?
A. The mean is the same and the standard deviation is the same.
B. The mean is the same and the standard deviation is larger.
C. The mean is smaller and the standard deviation is smaller.
D. The mean is the same and the standard deviation is smaller.
::key D
a value equal to the mean leaves the mean at 31 but adds a zero deviation, so SD $= \sqrt{19(25)/20} \approx 4.87 < 5$.

::mc TH
An energy company recorded the daily energy output of a sample of rooftop solar panel systems on sunny days. The standard deviation of the daily outputs is 1.8 kilowatt-hours (kWh). Which statement is the best interpretation of this value?
A. The difference between the largest and smallest daily outputs is about 1.8 kWh.
B. About half of the systems produce at least 1.8 kWh more than the median daily output.
C. The daily outputs of these systems typically vary by about 1.8 kWh from the mean daily output.
D. The sample mean daily output is within 1.8 kWh of the true mean daily output.
::key C
the SD measures the typical distance of the values from their mean.

::mc VD
The noise levels, in decibels (dB), at 15 workstations in a factory are shown in the stem-and-leaf plot.

```
 5 | 8 9
 6 | 2 4 4 7
 7 | 0 1 3 3 5 8
 8 | 2 6
 9 |
10 | 4
Key: 7 | 3 means 73 dB
```

Which statement is true?
A. The median is 71 dB and the mean is greater than the median.
B. The median is 71 dB and the mean is less than the median.
C. The median is 73 dB and the mean is greater than the median.
D. The median is 70 dB and the mean is less than the median.
::key A
the 8th of 15 ordered values is 71; mean $= 1086/15 = 72.4 > 71$ (the value 104 pulls the mean up).

::mc VD
An office manager recorded, for 30 working days, the number of employees in the office, $x$ (which ranged from 18 to 60), and the amount of coffee consumed, $y$, in litres. The least-squares regression line is $\hat{y} = 3.2 + 0.45x$. Which is the best interpretation of the value 3.2?
A. Each additional employee in the office is associated with an extra 3.2 litres of coffee.
B. On average, each employee drinks 3.2 litres of coffee per day.
C. The actual coffee consumption on a day with no employees in the office was 3.2 litres.
D. The predicted coffee consumption on a day with no employees in the office is 3.2 litres; this is far outside the observed values of $x$, so it has no practical meaning here.
::key D
the intercept is the predicted $y$ when $x = 0$; 0 employees is far outside 18–60, so it is an extrapolation with no practical meaning.

::mc TH
A study of 50 towns found a strong positive association between the number of music schools in a town and the number of car repair shops in the town. Which variable is the most likely lurking variable that helps explain this association?
A. The price of musical instruments in the town
B. The population of the town
C. The number of car repair shops in the town
D. The average age of the cars in the town
::key B
larger towns tend to have more of both kinds of business.

::mc VD
A plant scientist studied the relationship between the temperature of a greenhouse, $x$ (°C), and the weekly growth of seedlings, $y$ (mm). The slope of the least-squares regression line is 2.4 mm per °C. The standard deviation of the temperatures is 3 °C and the standard deviation of the growth values is 9 mm. What is the value of $r^2$?
A. 0.80
B. 0.36
C. 0.64
D. 0.27
::key C
$r = b \, s_x / s_y = 2.4(3)/9 = 0.8$, so $r^2 = 0.64$.

::mc TH
A technology reviewer tested 15 smartphones of the same model. Each phone was set to a different screen brightness, measured as a percentage of maximum brightness (from 20% to 100%), and the battery life in hours of continuous video playback was recorded. A regression analysis gave:

$$\widehat{\text{battery life}} = 14.6 - 0.072(\text{brightness}), \qquad r = -0.91, \qquad s = 0.80 \text{ hours}$$

According to the regression line, how does the predicted battery life change when the brightness is increased by 25 percentage points?
A. It decreases by 0.072 hours.
B. It decreases by 0.72 hours.
C. It decreases by 18.0 hours.
D. It decreases by 1.8 hours.
::key D
change $= -0.072 \times 25 = -1.8$ hours.

::mc TH
A technology reviewer tested 15 smartphones of the same model. Each phone was set to a different screen brightness, measured as a percentage of maximum brightness (from 20% to 100%), and the battery life in hours of continuous video playback was recorded. A regression analysis gave:

$$\widehat{\text{battery life}} = 14.6 - 0.072(\text{brightness}), \qquad r = -0.91, \qquad s = 0.80 \text{ hours}$$

*Refer to the battery-life information in Question 11.*

Which statement is the best interpretation of $s = 0.80$ hours?
A. The actual battery lives typically differ from the battery lives predicted by the regression line by about 0.80 hours.
B. About 80% of the variation in battery life is explained by brightness.
C. Predicted battery life decreases by 0.80 hours for each percentage point increase in brightness.
D. The standard deviation of the 15 battery lives is 0.80 hours.
::key A
$s$ is the typical size of a residual (prediction error) in the units of $y$.

::mc VD
A technology reviewer tested 15 smartphones of the same model. Each phone was set to a different screen brightness, measured as a percentage of maximum brightness (from 20% to 100%), and the battery life in hours of continuous video playback was recorded. A regression analysis gave:

$$\widehat{\text{battery life}} = 14.6 - 0.072(\text{brightness}), \qquad r = -0.91, \qquad s = 0.80 \text{ hours}$$

*Refer to the battery-life information in Question 11.*

Suppose the reviewer had recorded brightness as a proportion of maximum brightness (from 0.20 to 1.00) instead of as a percentage. What would be the slope of the new regression line and the correlation?
A. Slope $-7.2$ hours per unit; $r = -0.91$
B. Slope $-0.00072$ hours per unit; $r = -0.91$
C. Slope $-7.2$ hours per unit; $r = -0.0091$
D. Slope $-0.072$ hours per unit; $r = -0.91$
::key A
brightness in proportions $=$ percentage $/100$, so the slope becomes $-0.072 \times 100 = -7.2$ hours per unit; $r$ does not depend on units, so it stays $-0.91$.

::mc TH
A supermarket manager wants customers' opinions about the fresh produce. One afternoon, the manager picks a random number from 1 to 20, asks that customer leaving the store to fill in a short survey, and then asks every 20th customer after that. What type of sample is this?
A. A simple random sample
B. A systematic random sample
C. A stratified random sample
D. A cluster sample
::key B
a random start followed by every 20th individual is a systematic random sample.

::mc TH
An agricultural researcher will compare three irrigation schedules (daily, every 2 days, every 4 days) and two types of fertiliser (organic, synthetic) on wheat yield. There are 24 plots of land available, and every combination of irrigation schedule and fertiliser will be used. How many treatments are in this experiment?
A. 5
B. 6
C. 24
D. 3
::key B
$3 \times 2 = 6$ treatment combinations (24 is the number of experimental units).

::mc TH
A company surveyed 400 of its office workers. Workers who said they used a standing desk reported less back pain, on average, than workers who did not. Which conclusion is appropriate?
A. This is an observational study, so it shows an association but does not show that standing desks cause less back pain.
B. Using a standing desk reduces back pain for these workers.
C. This is an experiment, so the company can conclude that standing desks cause less back pain.
D. Because the sample is large, the company can conclude that standing desks cause less back pain.
::key A
no treatment was imposed, so lurking variables (e.g. type of job) could explain the difference.

::mc TH
A food company is running a taste test comparing a new reduced-sugar yoghurt with its regular yoghurt. Which statement describes a double-blind design for this test?
A. Neither the tasters nor the staff who serve the yoghurt and record the ratings know which yoghurt a taster is given.
B. Each taster tastes both yoghurts, in a random order.
C. Tasters are randomly assigned to taste one of the two yoghurts.
D. The tasters do not know which yoghurt they are given, but the staff who serve the yoghurt do know.
::key A
double-blind means neither the subjects nor the people who interact with them and measure the response know the treatment.

::mc TH
A researcher will randomly assign 80 call-centre workers either to work with background music or to work without music for one week, and then compare the mean number of calls handled. What is the main purpose of the random assignment?
A. To make it possible to generalise the results to all call-centre workers in the country
B. To make sure that each worker experiences both conditions
C. To create groups that are roughly equivalent, so that a difference in calls handled can be attributed to the music
D. To reduce the number of workers needed for the experiment
::key C
random assignment balances other variables between groups, which allows cause-and-effect conclusions.

::mc VD
Sixty volunteer gardeners were randomly assigned to water their tomato plants either with compost tea or with plain water. The mean yield for the compost-tea group was significantly higher than the mean yield for the plain-water group. Which conclusion is best?
A. Compost tea causes higher tomato yields for all gardeners in the country.
B. No cause-and-effect conclusion is possible because the gardeners were volunteers.
C. There is only an association, but the result can be generalised to all gardeners.
D. Compost tea causes higher yields for gardeners like those in the study, but the result may not generalise to all gardeners because the gardeners were not randomly selected.
::key D
random assignment supports causation; no random selection limits generalisation to gardeners like these volunteers.

::mc TH
A random sample of 250 adults was asked how they most often listen to music. The results, by age group, are shown.

| | Streaming | Radio | Vinyl or CD | Total |
|---|---|---|---|---|
| Under 30 | 84 | 10 | 6 | 100 |
| 30 and over | 66 | 54 | 30 | 150 |
| Total | 150 | 64 | 36 | 250 |

One of these adults is selected at random. What is the probability that the adult mostly uses streaming or is under 30?
A. 0.336
B. 0.84
C. 0.664
D. 0.60
::key C
$P(S \text{ or } U) = (150 + 100 - 84)/250 = 166/250 = 0.664$.

::mc VD
A gym asked a random sample of 200 of its members when they usually train and which type of workout they mainly do. The results are shown.

| | Cardio | Weights | Total |
|---|---|---|---|
| Morning | 45 | 35 | 80 |
| Evening | 45 | 75 | 120 |
| Total | 90 | 110 | 200 |

Are the events "usually trains in the morning" and "mainly does cardio" independent for a member selected at random from this sample?
A. Yes, because the same number of morning and evening members (45) mainly do cardio.
B. No, because $P(\text{cardio} \mid \text{morning}) = 45/80 \approx 0.56$ is not equal to $P(\text{cardio}) = 90/200 = 0.45$.
C. Yes, because $45 + 35 = 80$, which matches the morning total.
D. No, because the two events are mutually exclusive.
::key B
$P(\text{cardio} \mid \text{morning}) = 45/80 = 0.5625$ but $P(\text{cardio}) = 90/200 = 0.45$; they differ, so the events are not independent (equal counts of 45 do not mean equal proportions, and a member can be both, so the events are not mutually exclusive).

::mc VD
At a food warehouse, the time to pack a box, $X$, has mean 4.2 minutes and standard deviation 0.9 minutes. The time to label a packed box, $Y$, has mean 1.5 minutes and standard deviation 0.4 minutes. $X$ and $Y$ are independent. What are the mean and standard deviation of the total time $X + Y$ for a box?
A. Mean 5.7 minutes, standard deviation 1.30 minutes
B. Mean 5.7 minutes, standard deviation 0.97 minutes
C. Mean 5.7 minutes, standard deviation 0.81 minutes
D. Mean 5.7 minutes, standard deviation 0.98 minutes
::key D
mean $= 4.2 + 1.5 = 5.7$; SD $= \sqrt{0.9^2 + 0.4^2} = \sqrt{0.97} \approx 0.98$ (variances add, not SDs).

::mc VD
On a production line, 8% of LED bulbs are defective, independently of one another. An inspector tests bulbs one at a time. What is the probability that the first defective bulb is the 4th bulb tested?
A. 0.249
B. 0.716
C. 0.0005
D. 0.062
::key D
geometric: $(0.92)^3(0.08) \approx 0.062$.

::mc VD
A machine fills bags of rice. The weights of the filled bags are approximately normally distributed with mean 1,010 grams and standard deviation 6 grams. What weight is at the 90th percentile of this distribution?
A. 1,002.3 grams
B. 1,019.9 grams
C. 1,017.7 grams
D. 1,011.3 grams
::key C
$1010 + 1.2816(6) \approx 1017.7$ g.

::mc VD
The lifetimes of the LED grow lights used in a commercial greenhouse are approximately normally distributed with mean 500 days and standard deviation 40 days. About what proportion of these grow lights last between 450 and 560 days?
A. 0.828
B. 0.933
C. 0.172
D. 0.894
::key A
$z$ from $-1.25$ to $1.5$: $0.9332 - 0.1056 \approx 0.828$.

::mc VD
In a large farming region, 30% of farms use drip irrigation. A simple random sample of 200 farms will be selected. What is the approximate probability that more than 35% of the farms in the sample use drip irrigation?
A. 0.122
B. 0.457
C. 0.939
D. 0.061
::key D
$\sigma_{\hat{p}} = \sqrt{0.3(0.7)/200} \approx 0.0324$; $z = 0.05/0.0324 \approx 1.54$; $P(Z > 1.54) \approx 0.061$ (large counts: 60 and 140 are both at least 10).

::mc TH
The time spent per session on a music app is strongly skewed to the right, with mean $\mu$ and standard deviation $\sigma$. A random sample of 64 sessions will be selected and the sample mean time $\bar{x}$ calculated. Which best describes the sampling distribution of $\bar{x}$?
A. Skewed to the right, with mean $\mu$ and standard deviation $\sigma$
B. Approximately normal, with mean $\mu$ and standard deviation $\sigma/8$
C. Skewed to the right, with mean $\mu$ and standard deviation $\sigma/8$
D. Approximately normal, with mean $\mu$ and standard deviation $\sigma/64$
::key B
$n = 64 \ge 30$, so by the central limit theorem $\bar{x}$ is approximately normal with mean $\mu$ and SD $\sigma/\sqrt{64} = \sigma/8$.

::mc TH
A city has 2,000 restaurants. A food writer selects a random sample of 40 of them and finds that 4 offer a fully vegan menu. The writer wants to construct a 95% confidence interval for the proportion of all restaurants in the city that offer a fully vegan menu. Which condition for a one-sample $z$ interval is not met?
A. Large counts: the number of successes in the sample, 4, is less than 10.
B. Random: the restaurants were not randomly selected.
C. 10%: 40 is more than 10% of 2,000.
D. Normal population: the restaurant data are not normally distributed.
::key A
$n\hat{p} = 4 < 10$, so the large counts condition fails (2,000 × 10% = 200 ≥ 40, so the 10% condition is fine).

::mc VD
The human resources department of a large company randomly selected 500 employees. Of these, 185 said they would use a workplace gym if one were offered. Which is a 90% confidence interval for the proportion of all employees at the company who would use a workplace gym?
A. (0.328, 0.412)
B. (0.342, 0.398)
C. (0.334, 0.406)
D. (0.300, 0.440)
::key C
$\hat{p} = 0.37$, SE $= \sqrt{0.37(0.63)/500} \approx 0.0216$, $z^* = 1.645$: $0.37 \pm 0.036 = (0.334, 0.406)$. A is the 95% interval, B the 80% interval.

::mc VD
A solar energy company surveyed 300 randomly selected owners of home solar panels. The margin of error of its 95% confidence interval for the proportion of owners who are satisfied with their panels was 0.056. If the company had surveyed 1,200 owners instead and obtained the same sample proportion, the margin of error would have been about
A. 0.014
B. 0.028
C. 0.224
D. 0.056
::key B
the margin of error is proportional to $1/\sqrt{n}$; 4 times the sample size halves it: $0.056/2 = 0.028$.

::mc VD
A farmer tested two sprays for preventing blight on potato plants. Of 120 plants randomly assigned to Spray A, 18 became infected. Of 125 plants randomly assigned to Spray B, 33 became infected. The farmer tests $H_0: p_A = p_B$ against $H_a: p_A < p_B$, where $p_A$ and $p_B$ are the true proportions of plants like these that would become infected with each spray.

What is the value of the test statistic, computed as $\hat{p}_A - \hat{p}_B$ divided by its standard error?
A. $z = -2.20$
B. $z = 2.20$
C. $z = -0.114$
D. $z = -4.40$
::key A
$\hat{p}_A = 0.150$, $\hat{p}_B = 0.264$, pooled $\hat{p} = 51/245 \approx 0.208$; $z = -0.114/\sqrt{0.208(0.792)(1/120 + 1/125)} \approx -2.20$.

::mc VD
A city claims that 40% of its households regularly use reusable shopping bags. An environmental group believes the proportion is higher. In a random sample of 250 households, 46% regularly use reusable bags, and the P-value for the test of $H_0: p = 0.40$ against $H_a: p > 0.40$ is about 0.03. Which is the correct interpretation of the P-value?
A. There is about a 3% probability that the null hypothesis is true.
B. Assuming the true proportion is 0.40, there is about a 3% probability of getting a sample proportion of 0.46 or higher in a random sample of 250 households.
C. There is about a 3% probability that the true proportion is 0.46.
D. About 3% of the households in the city use reusable shopping bags.
::key B
the P-value is the probability, assuming $H_0$ is true, of a result at least as extreme as the one observed.

::mc VD
A city will expand its food-waste collection service only if there is convincing evidence that more than 30% of households already compost food waste. It tests $H_0: p = 0.30$ against $H_a: p > 0.30$. Which describes a Type I error in this context?
A. Concluding that the proportion is not more than 30% when in fact more than 30% of households compost
B. Concluding that exactly 30% of households compost when in fact exactly 30% do
C. Concluding that more than 30% of households compost when in fact only 30% do
D. Getting a sample proportion greater than 0.30 when the true proportion is 0.30
::key C
a Type I error rejects a true $H_0$: concluding more than 30% compost when the true proportion is 0.30.

::mc VD
A researcher compared random samples of office-based workers and remote workers at a large firm. A 95% confidence interval for $p_{\text{office}} - p_{\text{remote}}$, the difference in the proportions of workers who are satisfied with their jobs, is $(-0.02, 0.09)$. Which conclusion is appropriate?
A. There is convincing evidence that office-based workers are more satisfied than remote workers.
B. There is a 95% probability that the true difference in proportions is 0.
C. Because 0 is in the interval, a two-sided test of $H_0: p_{\text{office}} = p_{\text{remote}}$ at $\alpha = 0.05$ would not give convincing evidence of a difference.
D. The interval proves that the two proportions are equal.
::key C
0 is a plausible value for the difference, so there is not convincing evidence of a difference.

::mc VD
A seed company will test whether more than 85% of its new tomato seeds germinate, using a one-sided test at $\alpha = 0.05$. Which change would increase the power of the test, if all else stays the same?
A. Decreasing the significance level from 0.05 to 0.01
B. Using a two-sided alternative instead of the one-sided alternative that matches the question
C. A true germination proportion closer to 0.85
D. Increasing the sample size from 200 seeds to 400 seeds
::key D
a larger sample size reduces the standard error and increases power; A, B and C all decrease power.

::mc TH
An environmental scientist measures the nitrate level in water from 18 randomly selected wells in a region. What critical value $t^*$ should be used to construct a 98% confidence interval for the mean nitrate level of all wells in the region?
A. 2.552
B. 2.567
C. 2.326
D. 2.110
::key B
$df = 17$; for 98% confidence use the upper 1% point: $t^* \approx 2.567$.

::mc VD
A café says that its large coffee cups contain 350 mL on average. A food inspector randomly selects 25 large coffees. The sample mean is 346.2 mL and the sample standard deviation is 8.5 mL, and a dotplot of the data shows no strong skewness or outliers. The inspector tests $H_0: \mu = 350$ against $H_a: \mu < 350$. What is the P-value of the test?
A. 0.035
B. 0.013
C. 0.017
D. 0.982
::key C
$t = (346.2 - 350)/(8.5/\sqrt{25}) \approx -2.24$, $df = 24$, one-sided P-value $\approx 0.0175$ (0.01748 from technology), so about 0.017.

::mc TH
A firm randomly selected 20 of its data-entry workers. Each worker's typing speed was measured before and after an ergonomic keyboard training session. A 95% confidence interval for the mean difference in typing speed (after − before) is 1.2 to 4.6 words per minute. Which is the correct interpretation?
A. 95% of the workers increased their typing speed by between 1.2 and 4.6 words per minute.
B. There is a 95% probability that the sample mean difference is between 1.2 and 4.6 words per minute.
C. The mean typing speed of the workers after the training is between 1.2 and 4.6 words per minute.
D. We are 95% confident that the interval from 1.2 to 4.6 words per minute captures the true mean difference (after − before) in typing speed for all data-entry workers at the firm.
::key D
the interval estimates the population mean of the differences, not individual differences.

::mc VD
Chicks on a poultry farm were randomly assigned to diet A or diet B. A 95% confidence interval for $\mu_A - \mu_B$, the difference in mean weight gain (grams per day), is $(-4.3, -1.1)$. Which conclusion is supported?
A. There is convincing evidence that the true mean weight gain is greater for diet B than for diet A.
B. There is convincing evidence that the true mean weight gain is greater for diet A than for diet B.
C. There is no convincing evidence of a difference in the true mean weight gains.
D. 95% of chicks on diet B gained between 1.1 and 4.3 grams per day more than chicks on diet A.
::key A
the whole interval is below 0, so $\mu_A - \mu_B < 0$ is supported: diet B has the greater mean gain.

::mc TH
An agricultural researcher wants to know whether LED lighting produces taller lettuce seedlings than fluorescent lighting. Thirty seedlings were randomly assigned, 14 to LED lighting and 16 to fluorescent lighting. After four weeks, the heights (cm) were recorded. Dotplots of both groups show no strong skewness or outliers.

| Lighting | $n$ | Mean height (cm) | Standard deviation (cm) |
|---|---|---|---|
| LED | 14 | 22.8 | 2.6 |
| Fluorescent | 16 | 20.9 | 3.1 |

Which are the correct hypotheses for the researcher's question?
A. $H_0: \mu_{\text{LED}} - \mu_{\text{F}} = 0$, $H_a: \mu_{\text{LED}} - \mu_{\text{F}} > 0$
B. $H_0: \bar{x}_{\text{LED}} = \bar{x}_{\text{F}}$, $H_a: \bar{x}_{\text{LED}} > \bar{x}_{\text{F}}$
C. $H_0: \mu_{\text{LED}} - \mu_{\text{F}} = 0$, $H_a: \mu_{\text{LED}} - \mu_{\text{F}} \neq 0$
D. $H_0: \mu_{\text{LED}} - \mu_{\text{F}} > 0$, $H_a: \mu_{\text{LED}} - \mu_{\text{F}} = 0$
::key A
hypotheses are about population (treatment) means, and the question asks whether LED gives greater heights.

::mc VD
An agricultural researcher wants to know whether LED lighting produces taller lettuce seedlings than fluorescent lighting. Thirty seedlings were randomly assigned, 14 to LED lighting and 16 to fluorescent lighting. After four weeks, the heights (cm) were recorded. Dotplots of both groups show no strong skewness or outliers.

| Lighting | $n$ | Mean height (cm) | Standard deviation (cm) |
|---|---|---|---|
| LED | 14 | 22.8 | 2.6 |
| Fluorescent | 16 | 20.9 | 3.1 |

*Refer to the lettuce-seedling information in Question 40.*

What is the value of the two-sample $t$ test statistic?
A. 1.90
B. 0.47
C. 1.83
D. 1.29
::key C
$t = (22.8 - 20.9)/\sqrt{2.6^2/14 + 3.1^2/16} \approx 1.9/1.041 \approx 1.83$.

::mc VD
An agricultural researcher wants to know whether LED lighting produces taller lettuce seedlings than fluorescent lighting. Thirty seedlings were randomly assigned, 14 to LED lighting and 16 to fluorescent lighting. After four weeks, the heights (cm) were recorded. Dotplots of both groups show no strong skewness or outliers.

| Lighting | $n$ | Mean height (cm) | Standard deviation (cm) |
|---|---|---|---|
| LED | 14 | 22.8 | 2.6 |
| Fluorescent | 16 | 20.9 | 3.1 |

*Refer to the lettuce-seedling information in Question 40.*

The P-value of the test is about 0.039 (with $df \approx 28$ from technology). Which conclusion is appropriate at the $\alpha = 0.05$ significance level?
A. Because 0.039 < 0.05, reject $H_0$; there is convincing evidence that the true mean height of lettuce seedlings like these is greater under LED lighting than under fluorescent lighting.
B. Because 0.039 < 0.05, fail to reject $H_0$; there is no evidence that LED lighting produces taller seedlings.
C. Because 0.039 < 0.05, reject $H_0$; this proves that LED lighting makes all lettuce grow taller.
D. Because 0.039 < 0.05, reject $H_0$; there is convincing evidence that the true mean heights differ, but we cannot say which is larger.
::key A
P-value $< \alpha$, so reject $H_0$; random assignment allows a cause-and-effect conclusion for seedlings like these, stated without "proves".
:::

## Section II: free response

Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 10 points, so the section is out of 40.

<div class="frq-total"></div>

:::exercise Collecting data (10 points)
The transit authority of a city is considering a new bus route along the river. The city has 24 neighbourhoods and about 180,000 adult residents. The proposed route would pass through 6 of the neighbourhoods, all of which lie along the river. Before deciding, the authority wants to estimate the proportion of the city's adult residents who would use the new route at least once a week. It has a list of all adult residents from the city's residence register, which also records each resident's neighbourhood.

(a) Describe how the authority could select a simple random sample of 600 adult residents from the register. [2 points]

(b) A staff member suggests a different plan (Plan B): randomly select 4 of the 24 neighbourhoods and survey every adult who lives in those 4 neighbourhoods.
  (i) Give one practical advantage of Plan B compared with a simple random sample of 600 residents. [1 point]
  (ii) Explain why Plan B could produce an estimate that is far from the true proportion of all adult residents who would use the route. [2 points]

(c) To save money, the authority decides to email an online survey only to residents who have an account on the city's online services website. Only 38% of those who receive the email complete the survey.
  (i) Explain how undercoverage could bias the estimate, and state the likely direction of the bias. [2 points]
  (ii) Explain how nonresponse could bias the estimate, and state the likely direction of the bias. [1 point]

(d) A draft of the survey question reads: "Wouldn't a fast, eco-friendly bus route along the river help reduce our city's terrible traffic jams, and would you use it at least once a week?"
  (i) Explain how the wording of this question could bias the estimate. [1 point]
  (ii) Rewrite the question so that it is neutral. [1 point]

::hint
- For an SRS, describe the full process: label every individual, use a random number generator (or table) to choose labels, ignore repeats, and say how many to select.
- A cluster sample is cheaper, but it only works well when each cluster looks like a small version of the population. Ask yourself: would residents of the 6 riverside neighbourhoods answer differently from the others?
- For each bias, name the group that is missed or does not reply, say how their answers would differ, and give a direction (overestimate or underestimate).
- Leading questions push respondents towards one answer; a neutral question gives no reasons and allows every response.

::solution
(a) Number the adult residents on the register from 1 to 180,000 (use the actual number of adults on the list). Use a random number generator to produce integers from 1 to 180,000, ignoring any repeated numbers, until 600 different numbers have been chosen. Survey the 600 residents whose numbers were chosen.

(b)(i) Plan B is cheaper and quicker: interviewers only need to travel to 4 neighbourhoods (for example, going door to door), rather than to residents scattered across all 24 neighbourhoods.

(b)(ii) Opinions are likely to be similar within a neighbourhood but different between neighbourhoods, because residents of the 6 riverside neighbourhoods would live near the new route and are more likely to use it. With only 4 neighbourhoods chosen, the sample could by chance include several riverside neighbourhoods (giving an estimate that is much too high) or none of them (giving an estimate that is much too low). So the estimate from Plan B can vary a lot from sample to sample and may be far from the true proportion for the whole city.

(c)(i) Residents without an account on the city's online services website cannot be selected, for example older residents or residents without internet access at home. These residents may be more likely to rely on buses (for example, because fewer of them drive), so they would be more likely to say they would use the route. Leaving them out would probably make the estimate **too low** (underestimate the true proportion).

(c)(ii) Residents who choose to respond are likely to be those with strong interest in the route, such as people who already ride buses and would use it. People who would not use it may not bother to reply. The respondents would then include a higher proportion of likely users than the population, so the estimate would probably be **too high** (overestimate).

(Other well-explained directions can earn credit if the reasoning is clear and linked to the group that is missed or does not respond.)

(d)(i) The question gives only positive reasons for the route ("fast", "eco-friendly", "reduce terrible traffic jams") and starts with "Wouldn't…", which encourages respondents to agree. More people would say they would use the route than really would, so the estimate would probably be too high.

(d)(ii) "If a new bus route along the river is introduced, how often would you expect to use it? (At least once a week / Less than once a week / Never)"

**Answer:** SRS by numbering and random selection of 600 different residents; Plan B is cheaper but neighbourhood-level differences (riverside vs others) make it highly variable; online-only undercoverage probably underestimates, voluntary nonresponse probably overestimates; the leading wording overestimates and should be replaced by a neutral question.

**Scoring notes**

- In (b)(i): "It is easier" with no reason earns 0.
:::

:::rubric
a | Labelling all adult residents on the register with distinct numbers and using a random process (random number generator, random digits table) to select numbers.
a | Selecting 600 *different* residents (ignoring repeats) and surveying them. A description that could produce a sample size other than 600, or that does not deal with repeats, earns 1 point at most.
b | **(i)** a valid practical advantage in context (less travel, lower cost, easier to organise in a few neighbourhoods)
b | **(ii)** explaining that neighbourhoods differ from one another in their likely use of the route (riverside neighbourhoods vs others).
b | **(ii)** linking this to the 4 selected neighbourhoods possibly not representing the city (too many or too few riverside neighbourhoods, so the estimate could be too high or too low / highly variable). A general "cluster samples are less accurate" with no context earns 0.
c | **(i)** naming a group that is left out by using only online accounts and describing how its members' answers would differ.
c | **(i)** a direction of bias that is consistent with that description.
c | **(ii)** explaining who is likely not to respond, how their answers differ, and a consistent direction of bias
d | **(i)** identifying the leading wording and explaining that it would make "yes" more likely (overestimate)
d | **(ii)** a question that names the route without positive or negative reasons and lets respondents give any answer
:::

:::exercise Analysing data (10 points)
A researcher randomly selected 15 teenagers (aged 13 to 17) and 15 adults (aged 35 to 50) in a town. With their permission, a phone app recorded each person's average daily screen time, in hours, over one week. The data, in order, are shown below and in the back-to-back stem-and-leaf plot.

Teenagers: 2.5, 3.8, 4.2, 4.6, 5.0, 5.3, 5.5, 5.8, 6.1, 6.4, 6.6, 7.0, 7.3, 7.9, 8.4

Adults: 1.2, 1.5, 1.8, 2.0, 2.1, 2.4, 2.6, 2.9, 3.1, 3.5, 3.8, 4.4, 5.0, 5.9, 9.6

```
 Teenagers (13-17)       Adults (35-50)
                 | 1 | 2 5 8
               5 | 2 | 0 1 4 6 9
               8 | 3 | 1 5 8
             6 2 | 4 | 4
         8 5 3 0 | 5 | 0 9
           6 4 1 | 6 |
           9 3 0 | 7 |
               4 | 8 |
                 | 9 | 6
Key: 3 | 5 | 0 means 5.3 hours for a teenager and 5.0 hours for an adult
```

(a) Find the median and the interquartile range of the daily screen times for each group. Show the quartiles you use. [3 points]

(b) Use the $1.5 \times \text{IQR}$ rule to determine whether either group has any outliers. Show your work. [2 points]

(c) Compare the distributions of daily screen time for the two groups. [4 points]

(d) The researcher wants to report a single "typical" daily screen time for the adults. The mean for the adults is 3.45 hours and the median is the value you found in part (a). Which measure should the researcher report? Explain. [1 point]

::hint
- With $n = 15$, the median is the 8th value. $Q_1$ is the median of the 7 values below the median and $Q_3$ is the median of the 7 values above it (this matches the calculator's 1-Var Stats).
- Fences: $Q_1 - 1.5 \times \text{IQR}$ and $Q_3 + 1.5 \times \text{IQR}$.
- "Compare" means SOCS with comparison words: shape, outliers (unusual values), centre and spread, all in context and with numbers.

::solution
(a) **Teenagers:** median $=$ 8th value $= 5.8$ hours. Lower half: 2.5, 3.8, 4.2, **4.6**, 5.0, 5.3, 5.5, so $Q_1 = 4.6$. Upper half: 6.1, 6.4, 6.6, **7.0**, 7.3, 7.9, 8.4, so $Q_3 = 7.0$. IQR $= 7.0 - 4.6 = 2.4$ hours.

**Adults:** median $=$ 8th value $= 2.9$ hours. Lower half: 1.2, 1.5, 1.8, **2.0**, 2.1, 2.4, 2.6, so $Q_1 = 2.0$. Upper half: 3.1, 3.5, 3.8, **4.4**, 5.0, 5.9, 9.6, so $Q_3 = 4.4$. IQR $= 4.4 - 2.0 = 2.4$ hours.

(b) **Teenagers:** $1.5 \times 2.4 = 3.6$. Fences: $4.6 - 3.6 = 1.0$ and $7.0 + 3.6 = 10.6$. All values are between 2.5 and 8.4, so there are no outliers.

**Adults:** fences: $2.0 - 3.6 = -1.6$ and $4.4 + 3.6 = 8.0$. The value 9.6 hours is greater than 8.0, so it is an outlier. (The next largest value, 5.9, is below 8.0.) There are no low outliers.

(c)
- **Shape:** the teenagers' screen times are roughly symmetric (unimodal, mostly between 4 and 8 hours). The adults' screen times are skewed to the right: most are between 1 and 4 hours, with a long tail towards higher values.
- **Unusual values:** the adults have a high outlier at 9.6 hours; the teenagers have no outliers.
- **Centre:** the median daily screen time for the teenagers (5.8 hours) is much greater than the median for the adults (2.9 hours), about twice as large. (The means are 5.76 and 3.45 hours.)
- **Spread:** the IQRs are the same (2.4 hours for each group), so the middle halves of the two distributions are similarly spread. However, the adults' range (9.6 − 1.2 = 8.4 hours) is greater than the teenagers' range (8.4 − 2.5 = 5.9 hours), mainly because of the outlier.

(d) The median (2.9 hours). The adults' distribution is skewed to the right with a high outlier (9.6 hours), which pulls the mean up (3.45 hours) above where most adults are. The median is resistant to the outlier, so it better describes a typical adult's screen time.

**Answer:** Teenagers: median 5.8 h, IQR 2.4 h, no outliers, roughly symmetric. Adults: median 2.9 h, IQR 2.4 h, skewed right with outlier 9.6 h. Teenagers have a much higher centre; spreads are similar by IQR but the adults' range is larger; report the median for adults.
:::

:::rubric
a | Both medians (5.8 and 2.9 hours).
a | The teenagers' quartiles and IQR (4.6, 7.0, 2.4).
a | The adults' quartiles and IQR (2.0, 4.4, 2.4). Quartiles found by another accepted method (for example, including the median in each half) earn credit if the method is shown and used consistently.
b | Correct fences for both groups with work shown.
b | The correct conclusion: no outliers for teenagers; 9.6 is the only outlier for adults.
c | Comparing shape (roughly symmetric vs skewed right).
c | Comparing centre with values (teenagers' median greater).
c | Comparing spread with values (equal IQRs; adults have the larger range or standard deviation; either correct comparison is accepted).
c | Using comparative language ("greater than", "about twice") and context (screen time, hours) throughout, including mention of the adult outlier. Listing values without comparing earns at most 2 points.
d | Choosing the median and linking the choice to the right skew/outlier pulling the mean up
:::

:::exercise Inference (10 points)
A sleep researcher randomly selected 12 people from the 150 university staff members who had signed up for a sleep study. Each person did a computer reaction-time test (in milliseconds, ms) on two mornings one week apart: once after a normal night of 8 hours' sleep and once after a night limited to 4 hours' sleep. For each person, the order of the two conditions was decided at random. The results are shown.

| Volunteer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Normal sleep (ms) | 248 | 262 | 231 | 275 | 240 | 256 | 269 | 238 | 251 | 244 | 280 | 259 |
| Reduced sleep (ms) | 266 | 271 | 246 | 286 | 262 | 259 | 293 | 245 | 270 | 257 | 288 | 275 |

Construct and interpret a 95% confidence interval for the true mean difference in reaction time (reduced sleep − normal sleep) for staff members like these. Based on your interval, is there convincing evidence that reduced sleep increases mean reaction time? Use the four steps: State, Plan, Do, Conclude. [10 points: State 2, Plan 3, Do 3, Conclude 2]

::hint
- The same person was measured under both conditions, so the data are **paired**. Work with the 12 differences (reduced − normal), not with two separate samples.
- Plan: name the procedure (one-sample $t$ interval for a mean difference / paired $t$ interval) and check Random, 10% and Normal/large sample. With $n = 12 < 30$, look at a graph of the *differences* for strong skewness or outliers.
- Do: $\bar{x}_{\text{diff}} \pm t^* \dfrac{s_{\text{diff}}}{\sqrt{n}}$ with $df = n - 1 = 11$.

::solution
**State.** We want to estimate $\mu_{\text{diff}}$, the true mean difference in reaction time (reduced sleep − normal sleep), in ms, for all 150 staff members who signed up for the study, with 95% confidence.

**Plan.** Procedure: one-sample $t$ interval for a mean difference (paired $t$ interval).
- Random: the 12 volunteers were randomly selected from the 150 staff members who signed up (and the order of the two conditions was randomised for each person).
- 10%: $12 \le 10\%$ of $150 = 15$, so the 10% condition is met.
- Normal/large sample: $n = 12 < 30$, so we check the differences. The differences (reduced − normal) are

  18, 9, 15, 11, 22, 3, 24, 7, 19, 13, 8, 16.

  A dotplot of the differences (from 3 to 24 ms) is roughly symmetric with no strong skewness and no outliers ($Q_1 = 8.5$, $Q_3 = 18.5$, IQR $= 10$, fences $-6.5$ and $33.5$), so it is reasonable to use a $t$ procedure.

**Do.** $\bar{x}_{\text{diff}} = 165/12 = 13.75$ ms, $s_{\text{diff}} \approx 6.398$ ms, $n = 12$, $df = 11$, $t^* = 2.201$.

$$\text{SE} = \frac{6.398}{\sqrt{12}} \approx 1.847, \qquad 13.75 \pm 2.201(1.847) = 13.75 \pm 4.07$$

The 95% confidence interval is about **(9.69, 17.81) ms** (rounded to 2 decimal places).

**Conclude.** We are 95% confident that the interval from 9.69 ms to 17.81 ms captures the true mean difference in reaction time (reduced sleep − normal sleep) for staff members like those who signed up for the study. Because every value in the interval is greater than 0, the interval gives convincing evidence that reduced sleep increases mean reaction time (by roughly 10 to 18 ms) for staff members like these. Because the order of the conditions was randomised for each person, it is reasonable to attribute the increase to the reduced sleep, but the results apply only to staff members like those who volunteered, not to all adults.

**Answer:** Paired $t$ interval: $\bar{x}_{\text{diff}} = 13.75$ ms, $s_{\text{diff}} \approx 6.40$ ms, $t^* = 2.201$ ($df = 11$), 95% CI ≈ (9.69, 17.81) ms; 0 is not in the interval, so there is convincing evidence that reduced sleep increases mean reaction time for staff members like these.
:::

:::rubric
- | **State:** identifying the parameter as the true mean of the differences (reduced − normal) in reaction time, in context.
- | **State:** the confidence level (95%) and the population (staff volunteers / staff like these). Defining two separate means without a mean difference earns at most 1 point.
- | **Plan:** naming the correct procedure (paired $t$ interval / one-sample $t$ interval for the mean difference).
- | **Plan:** the Random and 10% conditions with reference to the context.
- | **Plan:** checking Normal/large sample using the *differences* (graph or description showing no strong skewness or outliers). Using a two-sample $t$ interval earns 0 points for the procedure.
- | **Do:** correct $\bar{x}_{\text{diff}} = 13.75$ and $s_{\text{diff}} \approx 6.40$.
- | **Do:** the correct $df = 11$ and $t^* = 2.201$ (or the interval from technology with $df$ stated).
- | **Do:** the correct interval, about (9.69, 17.81) ms.
- | **Conclude:** an interpretation in context with the correct parameter (mean difference, reduced − normal) and "95% confident … captures".
- | **Conclude:** using the interval (all values above 0) to say there is convincing evidence that reduced sleep increases mean reaction time. Definitive wording ("proves") loses this point.
:::

:::exercise Integrated (10 points)
An electronics store sells a laptop for \$600. It also offers a 2-year extended warranty for \$90 that pays the full cost of any repair. Store records show that, during the first 2 years, 77% of these laptops need no repair, 15% need a minor repair costing \$120 and 8% need a major repair costing \$400. Assume a laptop needs at most one repair in this period.

Let $X$ be the repair cost over 2 years for a randomly selected laptop if the owner does **not** buy the warranty.

(a) Calculate $E(X)$ and interpret this value in context. [2 points]

(b) The standard deviation of $X$ is about \$111.62.
  (i) Calculate the store's expected profit (warranty price minus expected repair cost) per warranty sold. [1 point]
  (ii) Use the standard deviation, or the probability distribution of $X$, to explain why a customer might reasonably buy the warranty even though its price is greater than $E(X)$. [1 point]

(c) The store manager wants to know whether a new sales script increases the proportion of laptop buyers who buy the warranty. Over one month, 200 laptop buyers were randomly assigned: 100 heard the standard sales pitch and 100 heard the new script. Of those who heard the standard pitch, 24 bought the warranty; of those who heard the new script, 33 bought it.
  (i) State appropriate hypotheses for the manager's question. Define any symbols you use. [1 point]
  (ii) To carry out a simulation, the manager wrote "buy" on 57 cards and "no buy" on 143 cards, shuffled them, dealt 100 cards to a "new script" group and 100 cards to a "standard" group, and recorded (proportion of "buy" in the new script group) − (proportion of "buy" in the standard group). Explain what one simulated value represents and why the simulation uses 57 "buy" cards. [1 point]

The manager repeated the simulation 1,000 times. The results are shown.

| Simulated difference | Frequency | Simulated difference | Frequency |
|---|---|---|---|
| −0.23 | 1 | 0.01 | 109 |
| −0.19 | 2 | 0.03 | 108 |
| −0.17 | 5 | 0.05 | 111 |
| −0.15 | 8 | 0.07 | 74 |
| −0.13 | 15 | 0.09 | 55 |
| −0.11 | 31 | 0.11 | 34 |
| −0.09 | 46 | 0.13 | 15 |
| −0.07 | 50 | 0.15 | 7 |
| −0.05 | 98 | 0.17 | 5 |
| −0.03 | 105 | 0.19 | 1 |
| −0.01 | 118 | 0.21 | 2 |

(d) Use the simulation results to estimate the P-value for the manager's test. Using $\alpha = 0.05$, what should the manager conclude? [3 points]

(e) Suppose a later, larger study gives a statistically significant difference in favour of the new script. Explain why the manager could then conclude that the new script *causes* more customers to buy the warranty. [1 point]

::hint
- $E(X) = \sum x \, P(x)$. Interpret it as a long-run average over many laptops.
- The warranty removes the risk of a large cost: look at how likely a \$400 bill is and how big the SD is compared with the mean.
- In the simulation, the 57 buyers are kept fixed and only the group labels are shuffled. This shows what differences happen by chance alone when the script makes no difference.
- P-value from a simulation: (number of simulated values at least as extreme as the observed value) / (number of simulations). The observed difference is $0.33 - 0.24 = 0.09$ and the alternative is "greater than", so count the simulated values of 0.09 or more.

::solution
(a) $E(X) = 0(0.77) + 120(0.15) + 400(0.08) = 0 + 18 + 32 = \$50$.

Interpretation: if many owners of this laptop did not buy the warranty, their repair costs over the first 2 years would average about \$50 per laptop in the long run.

(b)(i) Expected profit per warranty $= 90 - 50 = \$40$.

(b)(ii) The repair cost is very variable: the SD (\$111.62) is more than twice the mean (\$50), and there is an 8% chance of a \$400 bill. A customer who could not easily afford a sudden \$400 repair might prefer to pay a fixed \$90 now to remove the risk, even though the warranty costs \$40 more than the expected repair cost.

(c)(i) Let $p_N$ and $p_S$ be the true proportions of laptop buyers like these who would buy the warranty after hearing the new script and the standard pitch, respectively.

$H_0: p_N - p_S = 0$ (the new script does not change the proportion who buy)

$H_a: p_N - p_S > 0$ (the new script increases the proportion who buy)

(c)(ii) One simulated value is the difference in the proportions of warranty buyers (new script − standard) for one random re-assignment of the 200 customers to two groups of 100, assuming the script makes no difference. The simulation uses 57 "buy" cards because $24 + 33 = 57$ customers actually bought the warranty; under $H_0$ these same 57 customers would have bought it whichever pitch they heard.

(d) Observed difference: $\hat{p}_N - \hat{p}_S = 0.33 - 0.24 = 0.09$. Simulated differences of 0.09 or greater: $55 + 34 + 15 + 7 + 5 + 1 + 2 = 119$ out of 1,000.

Estimated P-value $\approx 119/1000 = 0.119$.

Because $0.119 > 0.05$, the manager should fail to reject $H_0$. There is not convincing evidence that the new script increases the true proportion of laptop buyers like these who buy the warranty. (A difference of 0.09 or more happens about 12% of the time by chance alone when the script has no effect.)

Note: the question asks for the simulation P-value. A large-sample two-proportion $z$ test on the same data gives $z \approx 1.41$ and P-value $\approx 0.079$, which is also greater than 0.05, so both methods lead to the same decision.

(e) The customers were randomly assigned to hear the standard pitch or the new script. Random assignment tends to balance other variables (such as budget, how much they use their laptop, or which salesperson served them) between the two groups, so a statistically significant difference could be attributed to the script itself.

**Answer:** $E(X) = \$50$ (long-run average repair cost); store's expected profit \$40 per warranty; buying can still make sense because the cost is very variable (SD ≈ \$111.62, 8% chance of \$400). Simulation P-value ≈ 119/1000 = 0.119 > 0.05, so there is not convincing evidence that the new script increases the proportion who buy; random assignment would allow a causal conclusion if a difference were found.

**Scoring notes**

- In (c)(i): Hypotheses about $\hat{p}$ earn 0.
:::

:::rubric
a | $E(X) = \$50$ with work shown.
a | A long-run average interpretation in context (repair cost per laptop over many laptops). "The customer will pay \$50" earns 0 for the interpretation.
b | **(i)** \$40 per warranty
b | **(ii)** referring to the large variability (SD much larger than the mean) or the chance of a \$400 cost, and linking it to a customer's reason to avoid risk
c | **(i)** correct hypotheses about population (treatment) proportions with symbols defined in context and a one-sided alternative
c | **(ii)** explaining that one value is a difference in proportions from one random re-assignment under the assumption of no effect, and that 57 is the total number of buyers, which stays fixed under $H_0$
d | The observed difference 0.09 and an estimated P-value of about 0.119 from the count 119/1000. A P-value from a two-proportion $z$ test (about 0.079) instead of the simulation does not earn this point but can earn the other two.
d | Comparing the P-value with $\alpha = 0.05$ and correctly failing to reject $H_0$.
d | A conclusion in context about the true proportions, with non-definitive language ("not convincing evidence"). Saying "the script has no effect" or "accept $H_0$" loses the third point. A P-value counted in the wrong direction (for example, values below 0.09) earns at most 1 point.
e | Linking the cause-and-effect conclusion to random assignment of customers to the two pitches
:::

## Which lesson each question comes from

| Question | Topic | Lesson |
|---|---|---|
| 1 | Median class from a frequency table | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 2 | Interpreting a percentile | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 3 | Linear transformation of data (°C to °F) | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 4 | Comparing five-number summaries (range, IQR) | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 5 | Effect of adding a value equal to the mean on SD | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 6 | Interpreting standard deviation (solar panel output) | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 7 | Stem-and-leaf: median and mean vs median | [Describing one-variable data](lesson:apstats-one-variable-data) |
| 8 | Interpreting the y-intercept; extrapolation | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 9 | Lurking variable | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 10 | $r$ and $r^2$ from slope and SDs | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 11 | Predicted change from the slope | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 12 | Interpreting $s$ (standard deviation of residuals) | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 13 | Changing units: slope vs correlation | [Two-variable data and linear regression](lesson:apstats-two-variable-regression) |
| 14 | Systematic random sample | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 15 | Number of treatments (two factors) | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 16 | Observational study vs experiment | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 17 | Double-blind design | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 18 | Purpose of random assignment | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 19 | Scope of inference | [Sampling, observational studies and experiments](lesson:apstats-collecting-data) |
| 20 | P(A or B) from a two-way table | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 21 | Checking independence from a table | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 22 | Mean and SD of a sum of independent random variables | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 23 | Geometric probability | [Probability and random variables](lesson:apstats-probability-random-variables) |
| 24 | Normal percentile (inverse normal) | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 25 | Normal probability between two values | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 26 | Sampling distribution of $\hat{p}$ | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 27 | Central limit theorem: shape and SD of $\bar{x}$ | [Normal models and sampling distributions](lesson:apstats-sampling-distributions) |
| 28 | Conditions for a proportion interval | [Inference for proportions](lesson:apstats-inference-proportions) |
| 29 | 90% confidence interval for a proportion | [Inference for proportions](lesson:apstats-inference-proportions) |
| 30 | Margin of error and sample size | [Inference for proportions](lesson:apstats-inference-proportions) |
| 31 | Two-proportion $z$ statistic (pooled) | [Inference for proportions](lesson:apstats-inference-proportions) |
| 32 | Interpreting a P-value | [Inference for proportions](lesson:apstats-inference-proportions) |
| 33 | Type I error in context | [Inference for proportions](lesson:apstats-inference-proportions) |
| 34 | Confidence interval and two-sided test | [Inference for proportions](lesson:apstats-inference-proportions) |
| 35 | Power | [Inference for proportions](lesson:apstats-inference-proportions) |
| 36 | $t^*$ critical value | [Inference for means](lesson:apstats-inference-means) |
| 37 | P-value of a one-sample $t$ test | [Inference for means](lesson:apstats-inference-means) |
| 38 | Interpreting a paired $t$ interval | [Inference for means](lesson:apstats-inference-means) |
| 39 | Two-sample interval for a difference in means | [Inference for means](lesson:apstats-inference-means) |
| 40 | Hypotheses for a two-sample $t$ test | [Inference for means](lesson:apstats-inference-means) |
| 41 | Two-sample $t$ statistic | [Inference for means](lesson:apstats-inference-means) |
| 42 | Conclusion of a two-sample $t$ test | [Inference for means](lesson:apstats-inference-means) |
| FRQ 1 | Collecting data: SRS vs cluster sample, undercoverage, nonresponse, question wording | [Sampling, observational studies and experiments](lesson:apstats-collecting-data), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 2 | Analysing data: comparing two distributions (median, IQR, outliers, SOCS) | [Describing one-variable data](lesson:apstats-one-variable-data), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 3 | Inference: paired $t$ interval for a mean difference (4 steps) | [Inference for means](lesson:apstats-inference-means), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
| FRQ 4 | Integrated: expected value, then a simulation-based test for a difference in proportions | [Probability and random variables](lesson:apstats-probability-random-variables), [Inference for proportions](lesson:apstats-inference-proportions), [Sampling, observational studies and experiments](lesson:apstats-collecting-data), [The four new free-response types and how to answer](lesson:apstats-frq-strategies) |
