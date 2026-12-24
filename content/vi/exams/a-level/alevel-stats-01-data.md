---
title: A-level Thống kê 1: dữ liệu
description: "Gói luyện A-level, trung bình, độ lệch chuẩn, tứ phân vị, giá trị ngoại lai: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Phần dữ liệu nhìn thì dễ nhưng hay mất điểm vì chọn sai công thức hoặc làm tròn sớm. Bạn viết đủ các tổng trước khi bấm máy.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Measures of location and spread for raw and grouped data, linear interpolation, variance and standard deviation (including from $\sum x$, $\sum x^2$ and from coded data), outliers, box plots, histograms and skewness.

## Key ideas

**Measures of location**
- Mean of raw data: $\bar{x} = \dfrac{\sum x}{n}$. Mean of a frequency table: $\bar{x} = \dfrac{\sum fx}{\sum f}$. For grouped data use the class **midpoints** as $x$, so the answer is an *estimate*.
- Median $Q_2$, lower quartile $Q_1$, upper quartile $Q_3$.
- **Raw (listed) data, $n$ values in order.** For $Q_1$ find $\tfrac{n}{4}$: if it is not a whole number, round **up** and take that value; if it is a whole number, take the mean of that value and the next one. The median uses $\tfrac{n}{2}$ and $Q_3$ uses $\tfrac{3n}{4}$ in the same way. (This is the usual S1 convention; state your method.)
- **Grouped data: linear interpolation.** The median is the $\tfrac{n}{2}$th value, $Q_1$ the $\tfrac{n}{4}$th, $Q_3$ the $\tfrac{3n}{4}$th (do **not** add 1). If the required position $p$ lies in the class with lower boundary $L$, width $w$, frequency $f$, and $c$ values lie below $L$:
$$Q = L + \frac{p - c}{f}\times w .$$
- Mode (or modal class): most frequent value (class).

**Measures of spread**
- Range = largest − smallest. Interquartile range $\text{IQR} = Q_3 - Q_1$. Interpercentile ranges work the same way, e.g. $P_{90} - P_{10}$.
- Variance and standard deviation (divisor $n$, as used in S1):
$$\sigma^2 = \frac{\sum x^2}{n} - \bar{x}^2 = \frac{\sum (x-\bar{x})^2}{n}, \qquad \sigma = \sqrt{\sigma^2}.$$
For a frequency table: $\sigma^2 = \dfrac{\sum fx^2}{\sum f} - \bar{x}^2$.
- $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$, so $\sigma^2 = \dfrac{S_{xx}}{n}$.

**Coding** If $y = \dfrac{x-a}{b}$ then
$$\bar{x} = a + b\,\bar{y}, \qquad \sigma_x = |b|\,\sigma_y .$$
Adding or subtracting a constant moves the mean but does **not** change the spread; multiplying by $b$ multiplies the standard deviation by $|b|$ (and the variance by $b^2$).

**Combining or correcting data** Work with totals: $\sum x = n\bar{x}$ and $\sum x^2 = n(\sigma^2 + \bar{x}^2)$. Add the totals for two groups, or remove a wrong value and put in the correct one, then recalculate.

**Outliers** A common rule: a value is an outlier if it is below $Q_1 - 1.5\times\text{IQR}$ or above $Q_3 + 1.5\times\text{IQR}$. Other multiples (or $\bar{x}\pm 2\sigma$) may be specified in a question — always use the rule given.

**Box plots (described in words)** A box from $Q_1$ to $Q_3$ with a line at the median; whiskers go to the lowest and highest values that are **not** outliers; each outlier is marked separately with a cross.

**Histograms** For continuous data in classes of unequal width the **area** of each bar is proportional to the frequency:
$$\text{frequency density} = \frac{\text{frequency}}{\text{class width}} .$$
If a scale is given in cm, find the "cm per unit" for width and height from one known bar, then use them for the others. To estimate a frequency between two values, take the appropriate fraction of each bar's area.

**Skewness**
- Positive skew: $Q_3 - Q_2 > Q_2 - Q_1$, and usually mean $>$ median $>$ mode.
- Negative skew: $Q_3 - Q_2 < Q_2 - Q_1$, and usually mean $<$ median $<$ mode.
- Symmetric: $Q_3 - Q_2 \approx Q_2 - Q_1$, mean $\approx$ median.
- A measure: $\dfrac{3(\text{mean} - \text{median})}{\text{standard deviation}}$ (positive value ⇒ positive skew).
- If data are skewed or contain outliers, the median and IQR are better summaries than the mean and standard deviation.

**Writing answers** Give answers to 3 significant figures unless the value is exact. Show the method (the $\sum fx$ total, the interpolation fraction), and when comparing distributions make one comment on **location** and one on **spread**, in context.

## Worked examples

:::example
The table shows the times, $t$ minutes, that 60 office workers take to travel to work.

| Time $t$ (min) | $0 \le t < 10$ | $10 \le t < 20$ | $20 \le t < 30$ | $30 \le t < 45$ | $45 \le t < 60$ |
|---|---|---|---|---|---|
| Frequency | 8 | 15 | 22 | 10 | 5 |

(a) Estimate the mean and the standard deviation of $t$. (4)

(b) Use linear interpolation to estimate the median. (2)

(c) Estimate the interquartile range. (3)

(d) A histogram is drawn. Find the frequency density for the class $30 \le t < 45$. (1)

**Solution**

(a) Midpoints: 5, 15, 25, 37.5, 52.5.
$\sum fx = 8(5) + 15(15) + 22(25) + 10(37.5) + 5(52.5) = 1452.5$
$\sum fx^2 = 8(25) + 15(225) + 22(625) + 10(1406.25) + 5(2756.25) = 45\,168.75$

$\bar{t} = \dfrac{1452.5}{60} = 24.208\ldots \approx 24.2$ minutes.

$\sigma^2 = \dfrac{45\,168.75}{60} - 24.208\ldots^2 = 166.77\ldots$, so $\sigma = 12.9$ minutes (3 s.f.).

(b) $\tfrac{n}{2} = 30$. Cumulative frequencies: 8, 23, 45, 55, 60. The 30th value is in $20 \le t < 30$:
$Q_2 = 20 + \dfrac{30 - 23}{22}\times 10 = 23.18\ldots \approx 23.2$ minutes.

(c) $Q_1$: $\tfrac{n}{4} = 15$, in $10 \le t < 20$: $Q_1 = 10 + \dfrac{15-8}{15}\times 10 = 14.67$.
$Q_3$: $\tfrac{3n}{4} = 45$, which is the last value of $20 \le t < 30$: $Q_3 = 20 + \dfrac{45-23}{22}\times 10 = 30$.
$\text{IQR} = 30 - 14.67 = 15.3$ minutes (3 s.f.).

(d) Frequency density $= \dfrac{10}{15} = 0.667$ (3 s.f.).

**Mark scheme**
- (a) M1 uses midpoints to find $\sum fx$ (or the mean); M1 attempts $\sum fx^2$ and uses $\frac{\sum fx^2}{60} - \bar{t}^2$; A1 mean 24.2; A1 s.d. 12.9 (accept awrt 12.9).
- (b) M1 correct interpolation fraction $\frac{30-23}{22}\times 10$ added to 20; A1 23.2.
- (c) M1 one correct quartile method; A1 both $Q_1 = 14.7$ and $Q_3 = 30$; A1 IQR 15.3.
- (d) B1 0.667 (or $\tfrac{2}{3}$).

**Answers: (a) mean 24.2 min, s.d. 12.9 min; (b) 23.2 min; (c) 15.3 min; (d) 0.667**
:::

:::example
The masses, $m$ grams, of 40 apples are coded using $y = \dfrac{m - 150}{5}$. It is found that $\sum y = 36$ and $\sum y^2 = 410$.

Find the mean and the standard deviation of the masses of the apples. (5)

**Solution**

$\bar{y} = \dfrac{36}{40} = 0.9$, $\quad \sigma_y^2 = \dfrac{410}{40} - 0.9^2 = 10.25 - 0.81 = 9.44$, $\quad \sigma_y = 3.0724\ldots$

Since $m = 150 + 5y$:
$\bar{m} = 150 + 5(0.9) = 154.5$ g, $\qquad \sigma_m = 5 \times 3.0724\ldots = 15.4$ g (3 s.f.).

**Mark scheme**
- M1 $\bar{y} = \frac{36}{40}$; M1 $\frac{410}{40} - \bar{y}^2$; A1 $\sigma_y = 3.07$ (or variance 9.44).
- M1 decodes using $\bar{m} = 150 + 5\bar{y}$ and $\sigma_m = 5\sigma_y$ (no addition of 150 to the s.d.).
- A1 both $\bar{m} = 154.5$ and $\sigma_m = 15.4$.

**Answers: mean 154.5 g, standard deviation 15.4 g**
:::

:::example
The marks of 15 students in a quiz, in order, are

31, 38, 42, 45, 47, 48, 50, 52, 53, 55, 56, 58, 60, 62, 88

(a) Find the median and the quartiles. (3)

(b) Show that there is exactly one outlier, using the rule "below $Q_1 - 1.5\times\text{IQR}$ or above $Q_3 + 1.5\times\text{IQR}$". (3)

(c) Describe the box plot that would be drawn for these data. (2)

(d) Comment on the skewness of the data, ignoring the outlier. (1)

**Solution**

(a) $n = 15$. $\tfrac{n}{4} = 3.75 \to$ 4th value: $Q_1 = 45$. $\tfrac{n}{2} = 7.5 \to$ 8th value: $Q_2 = 52$. $\tfrac{3n}{4} = 11.25 \to$ 12th value: $Q_3 = 58$.

(b) $\text{IQR} = 13$, $1.5 \times 13 = 19.5$.
Lower fence $45 - 19.5 = 25.5$; upper fence $58 + 19.5 = 77.5$.
No value is below 25.5; only 88 is above 77.5. So 88 is the only outlier.

(c) Box from 45 to 58 with the median line at 52. Lower whisker from 45 down to 31; upper whisker from 58 up to 62 (the largest value that is not an outlier); a cross at 88.

(d) $Q_2 - Q_1 = 7$ and $Q_3 - Q_2 = 6$: these are almost equal, so the data are roughly symmetric (very slight negative skew).

**Mark scheme**
- (a) B1 $Q_2 = 52$; B1 $Q_1 = 45$; B1 $Q_3 = 58$.
- (b) M1 uses IQR $= 13$ and $1.5\times 13$; A1 both fences 25.5 and 77.5; A1 conclusion that 88 is the only outlier.
- (c) B1 box 45, 52, 58; B1 whiskers to 31 and 62 with 88 marked separately.
- (d) B1 compares $Q_2 - Q_1$ with $Q_3 - Q_2$ and concludes roughly symmetric (or slight negative skew).

**Answers: (a) $Q_1 = 45$, $Q_2 = 52$, $Q_3 = 58$; (b) 88 is the only outlier; (c) box 45–52–58, whiskers 31 and 62, cross at 88; (d) roughly symmetric**
:::

## Common mistakes

:::warning
- For grouped data: adding 1 to $n$ when finding the position of the median or quartiles (use $\tfrac{n}{2}$, $\tfrac{n}{4}$, $\tfrac{3n}{4}$), or using class widths or upper boundaries instead of midpoints when estimating the mean.
- Forgetting to subtract $\bar{x}^2$ (or subtracting $\bar{x}$ instead of $\bar{x}^2$) in $\frac{\sum x^2}{n} - \bar{x}^2$, and then forgetting to square-root to get the standard deviation.
- When decoding, adding the constant to the standard deviation. Only multiplication/division affects spread.
- Drawing histogram bar heights equal to frequency when the class widths are unequal: the height must be frequency density, and areas must be proportional to frequency.
- Extending a box-plot whisker to an outlier: the whisker stops at the most extreme value that is **not** an outlier.
:::

## Practice questions

:::exercise (4 marks)
The lengths, in minutes, of 11 phone calls are

3, 7, 2, 12, 5, 9, 4, 6, 15, 8, 5

(a) Find the median. (1)

(b) Find the lower quartile and the upper quartile. (2)

(c) Find the interquartile range. (1)

::solution
In order: 2, 3, 4, 5, 5, 6, 7, 8, 9, 12, 15 ($n = 11$).

(a) $\tfrac{n}{2} = 5.5 \to$ 6th value: median $= 6$.

(b) $\tfrac{n}{4} = 2.75 \to$ 3rd value: $Q_1 = 4$. $\tfrac{3n}{4} = 8.25 \to$ 9th value: $Q_3 = 9$.

(c) $\text{IQR} = 9 - 4 = 5$.

**Mark scheme**

- (a) B1 6.
- (b) B1 $Q_1 = 4$; B1 $Q_3 = 9$.
- (c) B1ft 5 (follow through their quartiles).

**Answers: median 6 min; $Q_1 = 4$, $Q_3 = 9$; IQR 5 min**
:::

:::exercise (5 marks)
The times, $x$ minutes, taken by 25 runners to complete a hill race are summarised by
$$\sum x = 1150, \qquad \sum x^2 = 53\,425 .$$

(a) Find the mean and the standard deviation of the times. (3)

(b) A 26th runner finishes in exactly 46 minutes. Find the mean and the standard deviation of all 26 times. (2)

::solution
(a) $\bar{x} = \dfrac{1150}{25} = 46$. $\sigma^2 = \dfrac{53\,425}{25} - 46^2 = 2137 - 2116 = 21$, so $\sigma = \sqrt{21} = 4.58$ minutes (3 s.f.).

(b) New totals: $\sum x = 1150 + 46 = 1196$, $\sum x^2 = 53\,425 + 46^2 = 55\,541$, $n = 26$.
Mean $= \dfrac{1196}{26} = 46$ (unchanged, since the new value equals the old mean).
$\sigma^2 = \dfrac{55\,541}{26} - 46^2 = 2136.19\ldots - 2116 = 20.19\ldots$, so $\sigma = 4.49$ minutes (3 s.f.).

**Mark scheme**

- (a) B1 mean 46; M1 $\frac{53\,425}{25} - 46^2$; A1 4.58.
- (b) M1 updates both totals and divides by 26; A1 mean 46 and s.d. 4.49.

**Answers: (a) mean 46 min, s.d. 4.58 min; (b) mean 46 min, s.d. 4.49 min**
:::

:::exercise (6 marks)
The numbers of emails received by 16 office workers on one day, in order, are

12, 15, 18, 19, 20, 21, 21, 22, 23, 24, 25, 26, 28, 30, 31, 52

(a) Find the median and the quartiles. (3)

(b) An outlier is a value more than $1.5\times\text{IQR}$ below $Q_1$ or above $Q_3$. Show that 52 is an outlier and that there are no others. (2)

(c) State the values at the ends of the two whiskers on a box plot of these data. (1)

::solution
$n = 16$.

(a) $\tfrac{n}{4} = 4$ (whole): $Q_1 = \dfrac{19 + 20}{2} = 19.5$. $\tfrac{n}{2} = 8$: $Q_2 = \dfrac{22 + 23}{2} = 22.5$. $\tfrac{3n}{4} = 12$: $Q_3 = \dfrac{26 + 28}{2} = 27$.

(b) $\text{IQR} = 7.5$, $1.5 \times 7.5 = 11.25$. Fences: $19.5 - 11.25 = 8.25$ and $27 + 11.25 = 38.25$. The smallest value 12 is above 8.25; 52 $> 38.25$ and the next largest value, 31, is below 38.25. So 52 is the only outlier.

(c) Whiskers end at 12 and 31.

**Mark scheme**

- (a) B1 $Q_2 = 22.5$; B1 $Q_1 = 19.5$; B1 $Q_3 = 27$.
- (b) M1 finds both fences using $1.5\times$ their IQR; A1 8.25 and 38.25 with conclusion that 52 is the only outlier.
- (c) B1 12 and 31.

**Answers: (a) $Q_1 = 19.5$, $Q_2 = 22.5$, $Q_3 = 27$; (b) fences 8.25 and 38.25, only 52; (c) 12 and 31**
:::

:::exercise (6 marks)
The heights, $h$ cm, of 30 seedlings are coded using $y = \dfrac{h - 12}{0.5}$. It is found that
$$\sum y = 27, \qquad \sum y^2 = 159 .$$

(a) Find the mean height of the seedlings. (2)

(b) Find the standard deviation of the heights. (3)

(c) Find $\sum h$. (1)

::solution
(a) $\bar{y} = \dfrac{27}{30} = 0.9$. Since $h = 12 + 0.5y$, $\bar{h} = 12 + 0.5(0.9) = 12.45$ cm.

(b) $\sigma_y^2 = \dfrac{159}{30} - 0.9^2 = 5.3 - 0.81 = 4.49$, $\sigma_y = 2.1189\ldots$
$\sigma_h = 0.5 \times 2.1189\ldots = 1.06$ cm (3 s.f.).

(c) $\sum h = 30 \times 12.45 = 373.5$.

**Mark scheme**

- (a) M1 $\bar{h} = 12 + 0.5\bar{y}$; A1 12.45 (accept 12.5 to 3 s.f.).
- (b) M1 $\frac{159}{30} - 0.9^2$; M1 multiplies $\sigma_y$ by 0.5 (no constant added); A1 1.06.
- (c) B1 373.5.

**Answers: (a) 12.45 cm; (b) 1.06 cm; (c) 373.5**
:::

:::exercise (6 marks)
The masses, $m$ kg, of 115 parcels are recorded.

| Mass $m$ (kg) | $0 \le m < 2$ | $2 \le m < 4$ | $4 \le m < 5$ | $5 \le m < 8$ | $8 \le m < 12$ |
|---|---|---|---|---|---|
| Frequency | 18 | 30 | 24 | 27 | 16 |

A histogram is drawn. The bar for $2 \le m < 4$ is 3 cm wide and 4.5 cm tall.

(a) Find the width and the height of the bar for $5 \le m < 8$. (4)

(b) Estimate the number of parcels with a mass between 3 kg and 6 kg. (2)

::solution
Frequency densities: $\frac{18}{2} = 9$, $\frac{30}{2} = 15$, $\frac{24}{1} = 24$, $\frac{27}{3} = 9$, $\frac{16}{4} = 4$.

(a) Width: a class of width 2 kg is 3 cm, so 1.5 cm per kg. The class $5 \le m < 8$ has width 3 kg, so the bar is $3 \times 1.5 = 4.5$ cm wide.
Height: frequency density 15 is shown by 4.5 cm, so 0.3 cm per unit. The class $5 \le m < 8$ has frequency density 9, so its height is $9 \times 0.3 = 2.7$ cm.

(b) Between 3 and 6 kg: from $2 \le m < 4$, half the class: $15 \times 1 = 15$; all of $4 \le m < 5$: 24; from $5 \le m < 8$, 1 kg of 3: $9 \times 1 = 9$. Total $15 + 24 + 9 = 48$ parcels.

**Mark scheme**

- (a) M1 width scale 1.5 cm per kg; A1 width 4.5 cm; M1 uses frequency density and scale $4.5 \div 15$; A1 height 2.7 cm.
- (b) M1 adds correct fractions of the three classes; A1 48.

**Answers: (a) width 4.5 cm, height 2.7 cm; (b) 48 parcels**
:::

:::exercise (7 marks)
The heights, in cm, of 80 plants are shown.

| Height (cm) | $10 \le h < 20$ | $20 \le h < 25$ | $25 \le h < 30$ | $30 \le h < 35$ | $35 \le h < 50$ |
|---|---|---|---|---|---|
| Frequency | 6 | 14 | 25 | 20 | 15 |

(a) Use linear interpolation to estimate the median height. (3)

(b) Estimate the interquartile range. (3)

(c) Estimate the number of plants taller than 40 cm. (1)

::solution
Cumulative frequencies: 6, 20, 45, 65, 80.

(a) $\tfrac{n}{2} = 40$, in $25 \le h < 30$: median $= 25 + \dfrac{40 - 20}{25}\times 5 = 29$ cm.

(b) $\tfrac{n}{4} = 20$, in $20 \le h < 25$: $Q_1 = 20 + \dfrac{20 - 6}{14}\times 5 = 25$.
$\tfrac{3n}{4} = 60$, in $30 \le h < 35$: $Q_3 = 30 + \dfrac{60 - 45}{20}\times 5 = 33.75$.
$\text{IQR} = 33.75 - 25 = 8.75$ cm.

(c) The class $35 \le h < 50$ has 15 plants over 15 cm; above 40 cm is 10 cm of that width: $15 \times \frac{10}{15} = 10$ plants.

**Mark scheme**

- (a) M1 correct position 40 and class; M1 $25 + \frac{20}{25}\times 5$; A1 29.
- (b) M1 method for $Q_1$ or $Q_3$; A1 $Q_1 = 25$ and $Q_3 = 33.75$; A1 IQR 8.75.
- (c) B1 10.

**Answers: (a) 29 cm; (b) 8.75 cm; (c) 10 plants**
:::

:::exercise (7 marks)
Two groups of students sit the same test.
- Group A: 12 students, mean mark 64, standard deviation 8.
- Group B: 18 students, mean mark 70, standard deviation 5.

(a) Find the mean mark of all 30 students. (2)

(b) Find the standard deviation of the marks of all 30 students. (5)

::solution
(a) $\sum x = 12(64) + 18(70) = 768 + 1260 = 2028$. Mean $= \dfrac{2028}{30} = 67.6$.

(b) For each group, $\sum x^2 = n(\sigma^2 + \bar{x}^2)$.
Group A: $12(8^2 + 64^2) = 12(4160) = 49\,920$. Group B: $18(5^2 + 70^2) = 18(4925) = 88\,650$.
Combined $\sum x^2 = 138\,570$.
$\sigma^2 = \dfrac{138\,570}{30} - 67.6^2 = 4619 - 4569.76 = 49.24$, so $\sigma = 7.02$ (3 s.f.).

**Mark scheme**

- (a) M1 $\frac{12(64) + 18(70)}{30}$; A1 67.6.
- (b) M1 uses $\sum x^2 = n(\sigma^2 + \bar{x}^2)$ for one group; A1 49 920 or 88 650; A1 138 570; M1 $\frac{\sum x^2}{30} - 67.6^2$; A1 7.02.

**Answers: (a) 67.6; (b) 7.02**
:::

:::exercise (7 marks)
The delivery times, in minutes, for orders from two takeaway shops were recorded over a month. Summary statistics are shown.

| Shop | $Q_1$ | Median | $Q_3$ | Mean | Standard deviation |
|---|---|---|---|---|---|
| P | 22 | 27 | 38 | 30.1 | 9.4 |
| Q | 25 | 31 | 34 | 29.4 | 6.2 |

(a) Use the quartiles to describe the skewness of each distribution. (2)

(b) Evaluate $\dfrac{3(\text{mean} - \text{median})}{\text{standard deviation}}$ for each shop. (3)

(c) Compare the delivery times of the two shops, commenting on location and spread in context. (2)

::solution
(a) Shop P: $Q_2 - Q_1 = 5$, $Q_3 - Q_2 = 11$, so $Q_3 - Q_2 > Q_2 - Q_1$: **positive skew**.
Shop Q: $Q_2 - Q_1 = 6$, $Q_3 - Q_2 = 3$, so $Q_3 - Q_2 < Q_2 - Q_1$: **negative skew**.

(b) P: $\dfrac{3(30.1 - 27)}{9.4} = 0.989$ (3 s.f.). Q: $\dfrac{3(29.4 - 31)}{6.2} = -0.774$ (3 s.f.).

(c) Location: the median delivery time is lower for Shop P (27 min) than for Shop Q (31 min), so a typical P delivery is quicker. Spread: Shop P's IQR (16 min) and standard deviation are larger than Shop Q's (IQR 9 min), so Shop Q's delivery times are more consistent.

**Mark scheme**

- (a) B1 P positive skew with reason; B1 Q negative skew with reason.
- (b) M1 correct substitution for either shop; A1 0.989; A1 −0.774.
- (c) B1 comparison of location in context (median or mean); B1 comparison of spread in context (IQR or s.d.).

**Answers: (a) P positive skew, Q negative skew; (b) P 0.989, Q −0.774; (c) P typically quicker, Q more consistent**
:::

:::exercise (8 marks)
The times, $t$ seconds, taken by a group of people to complete a puzzle are grouped as follows.

| Time $t$ (s) | $20 \le t < 30$ | $30 \le t < 40$ | $40 \le t < 50$ | $50 \le t < 70$ | $70 \le t < 100$ |
|---|---|---|---|---|---|
| Frequency | 8 | $a$ | 18 | $b$ | 9 |

On a histogram of these data, the bar for $40 \le t < 50$ is 3.6 cm tall, the bar for $30 \le t < 40$ is 5.0 cm tall and the bar for $50 \le t < 70$ is 2.1 cm tall.

(a) Find the values of $a$ and $b$. (3)

(b) Find the height of the bar for $70 \le t < 100$. (2)

(c) Estimate the number of people who took between 35 and 60 seconds. (3)

::solution
(a) Bar height is proportional to frequency density. For $40 \le t < 50$: density $\frac{18}{10} = 1.8$ shown by 3.6 cm, so 2 cm per unit.
$30 \le t < 40$: density $= 5.0 \div 2 = 2.5$, so $a = 2.5 \times 10 = 25$.
$50 \le t < 70$: density $= 2.1 \div 2 = 1.05$, so $b = 1.05 \times 20 = 21$.

(b) $70 \le t < 100$: density $= \frac{9}{30} = 0.3$, height $= 0.3 \times 2 = 0.6$ cm.

(c) From $30 \le t < 40$: $\frac{5}{10}\times 25 = 12.5$; all of $40 \le t < 50$: 18; from $50 \le t < 70$: $\frac{10}{20}\times 21 = 10.5$. Total $= 41$ people.

**Mark scheme**

- (a) M1 finds the scale (2 cm per unit of frequency density); A1 $a = 25$; A1 $b = 21$.
- (b) M1 density $\frac{9}{30}$; A1 0.6 cm.
- (c) M1 one correct partial class; M1 adds three parts; A1 41.

**Answers: (a) $a = 25$, $b = 21$; (b) 0.6 cm; (c) 41 people**
:::

:::exercise (10 marks)
The lengths of time, $w$ minutes, that 50 patients waited at a clinic are shown.

| Wait $w$ (min) | $0 \le w < 10$ | $10 \le w < 15$ | $15 \le w < 20$ | $20 \le w < 30$ | $30 \le w < 60$ |
|---|---|---|---|---|---|
| Frequency | 7 | 11 | 14 | 12 | 6 |

(a) Estimate the mean and the standard deviation of $w$. (4)

(b) Use linear interpolation to estimate the median. (2)

(c) Estimate the lower and upper quartiles. (2)

(d) Calculate $\dfrac{3(\text{mean} - \text{median})}{\text{standard deviation}}$ and use it to describe the skewness of the waiting times. (2)

::solution
(a) Midpoints 5, 12.5, 17.5, 25, 45.
$\sum fw = 35 + 137.5 + 245 + 300 + 270 = 987.5$.
$\sum fw^2 = 175 + 1718.75 + 4287.5 + 7500 + 12\,150 = 25\,831.25$.
Mean $= \dfrac{987.5}{50} = 19.75$ min. $\sigma^2 = \dfrac{25\,831.25}{50} - 19.75^2 = 516.625 - 390.0625 = 126.5625$, so $\sigma = 11.25$ min.

(b) Cumulative frequencies: 7, 18, 32, 44, 50. $\tfrac{n}{2} = 25$, in $15 \le w < 20$: median $= 15 + \dfrac{25 - 18}{14}\times 5 = 17.5$ min.

(c) $\tfrac{n}{4} = 12.5$, in $10 \le w < 15$: $Q_1 = 10 + \dfrac{12.5 - 7}{11}\times 5 = 12.5$ min.
$\tfrac{3n}{4} = 37.5$, in $20 \le w < 30$: $Q_3 = 20 + \dfrac{37.5 - 32}{12}\times 10 = 24.6$ min (3 s.f.).

(d) $\dfrac{3(19.75 - 17.5)}{11.25} = 0.6$. This is positive, so the waiting times are **positively skewed**.

**Mark scheme**

- (a) M1 $\sum fw$ with midpoints; M1 $\sum fw^2$ and $\frac{\sum fw^2}{50} - \bar{w}^2$; A1 mean 19.75 (accept 19.8); A1 s.d. 11.25 (accept 11.3).
- (b) M1 $15 + \frac{7}{14}\times 5$; A1 17.5.
- (c) B1 $Q_1 = 12.5$; B1 $Q_3 = 24.6$.
- (d) B1 0.6; B1 positive skew (dependent on a positive value).

**Answers: (a) mean 19.75 min, s.d. 11.25 min; (b) 17.5 min; (c) $Q_1 = 12.5$ min, $Q_3 = 24.6$ min; (d) 0.6, positive skew**
:::

:::exercise (11 marks)
A scientist records the masses, $x$ grams, of 20 samples. The data are coded using $y = x - 200$, giving
$$\sum y = 84, \qquad \sum y^2 = 1250 .$$

(a) Find the mean and the standard deviation of $x$. (4)

(b) It is then discovered that one sample was recorded as 212 g when its true mass was 221 g. Find the corrected mean and the corrected standard deviation of $x$. (5)

(c) Find the value of $\sum x^2$ for the corrected data. (2)

::solution
(a) $\bar{y} = \dfrac{84}{20} = 4.2$, so $\bar{x} = 204.2$ g.
$\sigma_y^2 = \dfrac{1250}{20} - 4.2^2 = 62.5 - 17.64 = 44.86$, $\sigma_x = \sigma_y = 6.70$ g (3 s.f.).

(b) Wrong value $y = 12$, correct value $y = 21$.
New $\sum y = 84 - 12 + 21 = 93$; new $\sum y^2 = 1250 - 144 + 441 = 1547$.
$\bar{y} = 4.65$, so corrected $\bar{x} = 204.65$ g ($= 205$ g to 3 s.f.).
$\sigma_y^2 = \dfrac{1547}{20} - 4.65^2 = 77.35 - 21.6225 = 55.7275$, so $\sigma_x = 7.47$ g (3 s.f.).

(c) $\sum x^2 = \sum (y + 200)^2 = \sum y^2 + 400\sum y + 20 \times 200^2 = 1547 + 400(93) + 800\,000 = 838\,747$.

**Mark scheme**

- (a) M1 $\bar{x} = 200 + \bar{y}$; A1 204.2; M1 $\frac{1250}{20} - 4.2^2$; A1 6.70 (no change from coding by subtraction).
- (b) M1 adjusts $\sum y$ (subtract 12, add 21); M1 adjusts $\sum y^2$ (subtract 144, add 441); A1 corrected mean 204.65; M1 $\frac{1547}{20} - 4.65^2$; A1 7.47.
- (c) M1 expands $(y+200)^2$ and sums, or uses $\sum x^2 = n(\sigma^2 + \bar{x}^2)$; A1 838 747.

**Answers: (a) mean 204.2 g, s.d. 6.70 g; (b) mean 204.65 g, s.d. 7.47 g; (c) 838 747**
:::

:::exercise (12 marks)
The reaction times, in milliseconds, of 12 people in Group A are, in order,

212, 228, 235, 241, 244, 250, 253, 259, 262, 270, 281, 348

For these data $\sum x = 3083$ and $\sum x^2 = 804\,969$.

(a) Find the median and the quartiles of the reaction times. (3)

(b) An outlier is a value more than $1.5\times\text{IQR}$ beyond the nearer quartile. Determine which values, if any, are outliers. (3)

(c) Find the mean and the standard deviation of the 12 reaction times. (3)

(d) The researcher decides to remove the outlier(s). Find the mean and standard deviation of the remaining reaction times, and state which of the two summary measures changed more, in relative terms. (3)

::solution
(a) $n = 12$. $\tfrac{n}{4} = 3$: $Q_1 = \dfrac{235 + 241}{2} = 238$. $\tfrac{n}{2} = 6$: $Q_2 = \dfrac{250 + 253}{2} = 251.5$. $\tfrac{3n}{4} = 9$: $Q_3 = \dfrac{262 + 270}{2} = 266$.

(b) $\text{IQR} = 28$, $1.5 \times 28 = 42$. Fences: $238 - 42 = 196$ and $266 + 42 = 308$. The smallest value (212) is above 196; 348 $> 308$, and the next value 281 $< 308$. So **348 is the only outlier**.

(c) Mean $= \dfrac{3083}{12} = 256.9\ldots \approx 257$ ms.
$\sigma^2 = \dfrac{804\,969}{12} - 256.9166\ldots^2 = 1074.6\ldots$, so $\sigma = 32.8$ ms (3 s.f.).

(d) Remove 348: $\sum x = 3083 - 348 = 2735$, $\sum x^2 = 804\,969 - 348^2 = 683\,865$, $n = 11$.
Mean $= \dfrac{2735}{11} = 248.6\ldots \approx 249$ ms.
$\sigma^2 = \dfrac{683\,865}{11} - 248.636\ldots^2 = 349.5\ldots$, so $\sigma = 18.7$ ms (3 s.f.).
The mean falls by about 3%, but the standard deviation falls by about 43%, so the **standard deviation** is affected much more by the outlier.

**Mark scheme**

- (a) B1 $Q_2 = 251.5$; B1 $Q_1 = 238$; B1 $Q_3 = 266$.
- (b) M1 $1.5 \times$ their IQR; A1 both fences 196 and 308; A1 348 only.
- (c) B1 mean 257 (awrt 256.9); M1 $\frac{804\,969}{12} - \bar{x}^2$; A1 32.8.
- (d) M1 subtracts 348 and $348^2$ and uses $n = 11$; A1 mean 249 and s.d. 18.7; B1 standard deviation changes more (with figures or reason).

**Answers: (a) $Q_1 = 238$, $Q_2 = 251.5$, $Q_3 = 266$ ms; (b) 348 only; (c) mean 257 ms, s.d. 32.8 ms; (d) mean 249 ms, s.d. 18.7 ms; the standard deviation changes more**
:::

</div>
