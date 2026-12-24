---
title: Algebra 1, Unit 10: căn thức, phân thức và dữ liệu
description: "Algebra 1 kiểu Mỹ, Unit 10, căn thức, phân thức và dữ liệu: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Unit cuối gom ba mảng nhỏ: căn thức, phân thức và thống kê cơ bản.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Simplifying and operating with square roots, simplifying rational expressions and their excluded values, direct and inverse variation, and statistics (mean, median, IQR, spread, two-way tables, scatter plots and lines of best fit).

## Key ideas

- **Simplifying square roots.** Use $\sqrt{ab} = \sqrt{a}\cdot\sqrt{b}$ and pull out the largest perfect-square factor.
  Example: $\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$. A radical is in simplest form when the number under the root has no perfect-square factor other than 1 and there is no root in a denominator.
- **Adding and subtracting radicals.** Only *like radicals* (same number under the root) combine: $2\sqrt{7} + 6\sqrt{7} = 8\sqrt{7}$, but $\sqrt{2} + \sqrt{3}$ cannot be combined. Simplify first: $\sqrt{8} + \sqrt{2} = 2\sqrt{2} + \sqrt{2} = 3\sqrt{2}$.
- **Multiplying radicals.** Multiply the outside numbers and the inside numbers: $(3\sqrt{2})(4\sqrt{5}) = 12\sqrt{10}$. Also $(\sqrt{a})^2 = a$ for $a \ge 0$, and $(\sqrt{a} + b)(\sqrt{a} - b) = a - b^2$.
- **Rationalizing a denominator.** Multiply top and bottom by the root: $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.
- **Rational expressions.** A *rational expression* is a fraction of polynomials. **Excluded values** make the *original* denominator zero. To simplify, factor the top and bottom and cancel common **factors** (never common terms).
  Example: $\dfrac{x^2 - 4}{x^2 + 2x} = \dfrac{(x - 2)(x + 2)}{x(x + 2)} = \dfrac{x - 2}{x}$, with $x \ne 0$ and $x \ne -2$.
- **Multiplying and dividing rational expressions.** Factor everything, multiply across (for division, multiply by the reciprocal), then cancel.
- **Direct variation.** $y = kx$ ($k \ne 0$): the ratio $\frac{y}{x}$ is constant; the graph is a line through the origin.
- **Inverse variation.** $y = \dfrac{k}{x}$: the product $xy = k$ is constant; as $x$ doubles, $y$ is cut in half.
- **Center.** The **mean** is the sum divided by the count. The **median** is the middle value of the sorted list (the average of the two middle values if the count is even). The median is *resistant* to outliers; the mean is not.
- **Spread.** The **range** is max − min. **Quartiles**: $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half; the **interquartile range** is $\text{IQR} = Q_3 - Q_1$. The **standard deviation** measures the typical distance of values from the mean: data packed close to the mean have a small standard deviation. Adding the same number to every value does not change the spread; multiplying every value by 2 doubles it.
- **Two-way tables** show counts for two categorical variables. A *conditional* fraction uses only one row or column as the "whole," for example "of the students in grade 9, what fraction…".
- **Scatter plots and lines of best fit.** A scatter plot shows paired data as points. If the points rise from left to right, the association is *positive*. A line of best fit $y = mx + b$ is used to predict; the slope $m$ is the predicted change in $y$ for each increase of 1 in $x$, and $b$ is the predicted $y$ when $x = 0$.

## Worked examples

:::example
Simplify $3\sqrt{50} - \sqrt{18} + \sqrt{8}$.

**Solution.** Simplify each radical first.
$\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$, so $3\sqrt{50} = 15\sqrt{2}$.
$\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$.
$\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$.
Now all are like radicals: $15\sqrt{2} - 3\sqrt{2} + 2\sqrt{2} = 14\sqrt{2}$.
:::

:::example
Simplify $\dfrac{x^2 - 9}{x^2 + x - 6}$ and state the excluded values.

**Solution.** Factor the numerator and denominator:
$x^2 - 9 = (x - 3)(x + 3)$ and $x^2 + x - 6 = (x + 3)(x - 2)$.
Excluded values come from the **original** denominator: $(x + 3)(x - 2) = 0$ gives $x = -3$ and $x = 2$.
Cancel the common factor $(x + 3)$:
$\dfrac{x^2 - 9}{x^2 + x - 6} = \dfrac{x - 3}{x - 2}$, for $x \ne -3$ and $x \ne 2$.
Even though $x + 3$ was canceled, $x = -3$ is still excluded.
:::

:::example
The number of days $y$ needed to harvest a field varies inversely with the number of workers $x$. With 5 workers, the harvest takes 12 days. How long would it take 8 workers?

**Solution.** Inverse variation: $y = \dfrac{k}{x}$, so $k = xy = 5 \cdot 12 = 60$.
With 8 workers: $y = \dfrac{60}{8} = 7.5$ days.
Check that the answer makes sense: more workers, fewer days. (If we had wrongly used direct variation, we would get $12 \cdot \frac{8}{5} = 19.2$ days, which goes the wrong way.)
:::

:::example
The numbers of books eight students read over the summer were: 4, 7, 7, 9, 10, 12, 15, 18. Find the mean, the median, the quartiles and the IQR.

**Solution.**
Mean: $\dfrac{4 + 7 + 7 + 9 + 10 + 12 + 15 + 18}{8} = \dfrac{82}{8} = 10.25$.
Median: the list is sorted and has 8 values, so average the 4th and 5th: $\dfrac{9 + 10}{2} = 9.5$.
Lower half: 4, 7, 7, 9, so $Q_1 = \dfrac{7 + 7}{2} = 7$.
Upper half: 10, 12, 15, 18, so $Q_3 = \dfrac{12 + 15}{2} = 13.5$.
$\text{IQR} = 13.5 - 7 = 6.5$. The middle half of the students read between 7 and 13.5 books.
:::

## Common mistakes

:::warning
- Adding unlike radicals: $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$, **not** $\sqrt{25} = 5$.
- Canceling terms instead of factors: in $\dfrac{x + 6}{x + 2}$ you cannot cancel the $x$'s; nothing cancels here.
- Forgetting excluded values that disappear after simplifying (see Example 2).
- Finding the median without sorting the data first, or confusing direct variation ($y/x$ constant) with inverse variation ($xy$ constant).
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc TH
Which expression is $\sqrt{72}$ in simplest radical form?
A. $36\sqrt{2}$
B. $4\sqrt{2}$
C. $2\sqrt{6}$
D. $6\sqrt{2}$
::key D
$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$. Choice B is $\sqrt{32}$ and choice C is $\sqrt{24}$; choice A leaves 36 outside without taking its square root.

::mc TH
What is the value of $\sqrt{5} \cdot \sqrt{20}$?
A. 5
B. 10
C. 100
D. 25
::key B
$\sqrt{5 \cdot 20} = \sqrt{100} = 10$. Choice C forgets to take the square root.

::mc NB
Which expression is equal to $4\sqrt{3} + 5\sqrt{3}$?
A. $9\sqrt{3}$
B. $9\sqrt{6}$
C. $20\sqrt{3}$
D. $9$
::key A
Like radicals: $(4 + 5)\sqrt{3} = 9\sqrt{3}$. Choice B adds the numbers under the roots, which is not allowed.

::mc TH
What value of $x$ is excluded from the domain of $\dfrac{x + 2}{x - 7}$?
A. $-2$
B. $-7$
C. $7$
D. $-2$ and $7$
::key C
The denominator $x - 7 = 0$ when $x = 7$. The numerator being 0 (at $x = -2$) is allowed; the expression just equals 0 there.

::mc TH
The variable $y$ varies directly with $x$, and $y = 18$ when $x = 6$. What is $y$ when $x = 10$?
A. 22
B. 60
C. 10.8
D. 30
::key D
$k = \frac{18}{6} = 3$, so $y = 3 \cdot 10 = 30$. Choice C uses inverse variation ($\frac{108}{10}$); choice A adds 4 instead of using a constant ratio.

::mc NB
What is the mean of the data set 8, 15, 9, 21, 17?
A. 15
B. 14
C. 13
D. 70
::key B
$\frac{8 + 15 + 9 + 21 + 17}{5} = \frac{70}{5} = 14$. Choice A is the median; choice D is the sum.

::mc TH
What is the median of the data set 3, 11, 14, 6, 8, 5?
A. 10
B. 6
C. 7
D. $\tfrac{47}{6}$
::key C
Sorted: 3, 5, 6, 8, 11, 14. The middle two are 6 and 8, so the median is $\frac{6 + 8}{2} = 7$. Choice A averages the middle two values of the unsorted list (14 and 6); choice D is the mean.

::mc TH
For $x \ne 0$, which expression is equal to $\dfrac{6x^2}{9x}$?
A. $\dfrac{2x}{3}$
B. $\dfrac{3x}{2}$
C. $\dfrac{2}{3x}$
D. $\dfrac{2x^2}{3}$
::key A
$\frac{6}{9} = \frac{2}{3}$ and $\frac{x^2}{x} = x$, giving $\frac{2x}{3}$. Choice B flips the number fraction.

::mc TH
Which expression is equal to $(2\sqrt{3})(5\sqrt{6})$ in simplest form?
A. $7\sqrt{18}$
B. $30\sqrt{2}$
C. $10\sqrt{2}$
D. $60$
::key B
$(2 \cdot 5)\sqrt{3 \cdot 6} = 10\sqrt{18} = 10 \cdot 3\sqrt{2} = 30\sqrt{2}$. Choice C does not multiply the 3 that comes out of $\sqrt{18}$; choice A adds the outside numbers.

::mc TH
Which expression is equal to $\sqrt{48} - \sqrt{12}$?
A. $2\sqrt{3}$
B. $6$
C. $6\sqrt{3}$
D. $2$
::key A
$\sqrt{48} = 4\sqrt{3}$ and $\sqrt{12} = 2\sqrt{3}$, so the difference is $2\sqrt{3}$. Choice B wrongly subtracts under the root: $\sqrt{48 - 12} = \sqrt{36} = 6$.

::mc VD
For $x \ne -5$, which expression is equal to $\dfrac{x^2 - 25}{x + 5}$?
A. $x + 5$
B. $x^2 - 5$
C. $x - 5$
D. $\dfrac{1}{x - 5}$
::key C
$\frac{(x - 5)(x + 5)}{x + 5} = x - 5$ for $x \ne -5$. Choice B "cancels" terms instead of factors.

::mc TH
Which values of $x$ are excluded from the domain of $\dfrac{x + 1}{x^2 - 5x + 6}$?
A. $-1$ only
B. $-2$ and $-3$
C. $-1$, $2$ and $3$
D. $2$ and $3$
::key D
$x^2 - 5x + 6 = (x - 2)(x - 3) = 0$ when $x = 2$ or $x = 3$. Choice B has the wrong signs; the numerator's zero ($-1$) is not excluded.

::mc TH
The variable $y$ varies inversely with $x$, and $y = 9$ when $x = 4$. What is $y$ when $x = 6$?
A. 13.5
B. 6
C. 11
D. 216
::key B
$k = xy = 4 \cdot 9 = 36$, so $y = \frac{36}{6} = 6$. Choice A uses direct variation ($\frac{9}{4} \cdot 6$).

::mc TH
In each table below, $x$ takes the values 1, 2, 4, 8. Which table shows $y$ varying inversely with $x$?
A. $y$: 16, 8, 4, 2
B. $y$: 3, 6, 12, 24
C. $y$: 20, 18, 14, 6
D. $y$: 16, 9, 4, 1
::key A
The products $xy$ are $16, 16, 16, 16$, a constant, so $y = \frac{16}{x}$. Table B is direct variation ($y = 3x$); table C is linear ($y = 22 - 2x$); in table D the products are $16, 18, 16, 8$, not constant.

::mc TH
A school surveyed 120 students in grades 9 and 10 about whether they play a musical instrument.

| | Plays an instrument | Does not play | Total |
|---|---|---|---|
| Grade 9 | 24 | 36 | 60 |
| Grade 10 | 18 | 42 | 60 |
| Total | 42 | 78 | 120 |

Of the students who play an instrument, what fraction are in grade 9?
A. $\tfrac{2}{5}$
B. $\tfrac{1}{5}$
C. $\tfrac{7}{20}$
D. $\tfrac{4}{7}$
::key D
The "whole" is the 42 students who play an instrument; 24 of them are in grade 9: $\frac{24}{42} = \frac{4}{7}$. Choice A is $\frac{24}{60}$ (the fraction of grade 9 students who play); choice B is $\frac{24}{120}$.

::mc TH
A scatter plot shows the number of hours $x$ that each student in a class studied for a test and the student's score $y$. The points rise from left to right, and the line of best fit is $y = 2.5x + 40$. Which statement is the best interpretation of the slope?
A. A student who studies 0 hours is predicted to score 2.5 points.
B. A student needs about 2.5 extra hours of study for each extra point.
C. The predicted score increases by about 2.5 points for each additional hour of study.
D. Every student in the class scored at least 40 points.
::key C
The slope 2.5 is the predicted change in score per additional hour. Choice A misreads the slope as the intercept; the intercept 40 is the predicted score for 0 hours, which does not mean every student scored at least 40 (choice D).

::mc VD
For all values of $x$ where the expressions are defined, which expression is equal to $\dfrac{x^2 + 3x - 10}{2x - 4} \cdot \dfrac{6}{x^2 + 5x}$?
A. $\dfrac{3}{x}$
B. $3x$
C. $\dfrac{6}{x}$
D. $\dfrac{3(x - 2)}{x}$
::key A
Factor: $\frac{(x + 5)(x - 2)}{2(x - 2)} \cdot \frac{6}{x(x + 5)}$. Cancel $(x + 5)$ and $(x - 2)$: $\frac{6}{2x} = \frac{3}{x}$. Choice C forgets the factor 2 in $2x - 4$.

::mc VD
Which expression is equal to $\dfrac{10}{\sqrt{5}} + \sqrt{45}$?
A. $13\sqrt{5}$
B. $5\sqrt{5}$
C. $2 + 3\sqrt{5}$
D. $10 + 3\sqrt{5}$
::key B
$\frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5}$ and $\sqrt{45} = 3\sqrt{5}$, so the sum is $5\sqrt{5}$. Choice C writes $\frac{10}{\sqrt{5}}$ as 2, dropping the radical.

::mc TH
The data set 10, 20, 30, 40, 50 is changed in one of the ways below. Which change would **decrease** the standard deviation?
A. Add 10 to every value.
B. Replace 10 with 0.
C. Multiply every value by 2.
D. Replace 50 with 30.
::key D
Replacing 50 with 30 moves the farthest value toward the center, so the data are less spread out (the standard deviation drops from about 14.1 to about 10.2). Choice A shifts all values and keeps the spread the same; choices B and C increase the spread.

::mc VD
The data set 12, 14, 15, 15, 16, 18, 60 has an outlier of 60. If the value 60 is removed, what happens to the mean and the median?
A. Both decrease by the same amount.
B. The median decreases and the mean stays the same.
C. The mean decreases and the median stays the same.
D. The mean increases and the median decreases.
::key C
With 60, the mean is $\frac{150}{7} \approx 21.4$ and the median is 15. Without 60, the mean is $\frac{90}{6} = 15$ and the median of 12, 14, 15, 15, 16, 18 is $\frac{15 + 15}{2} = 15$. So the mean decreases and the median stays the same.

::sa TH
When $\sqrt{180}$ is written in the form $a\sqrt{5}$, where $a$ is an integer, what is the value of $a$?
::key 6
$\sqrt{180} = \sqrt{36 \cdot 5} = 6\sqrt{5}$, so $a = 6$.

::sa TH
The variable $y$ varies directly with $x$, and $y = 14$ when $x = 4$. What is the value of $y$ when $x = 10$?
::key 35
$k = \frac{14}{4} = 3.5$, so $y = 3.5 \cdot 10 = 35$.

::sa TH
What value of $x$ is excluded from the domain of $\dfrac{x}{2x - 9}$?
::key 9/2 | 4.5
$2x - 9 = 0$ when $x = \frac{9}{2}$.

::sa TH
What is the interquartile range of the data set 2, 5, 6, 8, 9, 11, 13, 15?
::key 6.5 | 13/2
The 8 values are already sorted. Lower half 2, 5, 6, 8: $Q_1 = \frac{5 + 6}{2} = 5.5$. Upper half 9, 11, 13, 15: $Q_3 = \frac{11 + 13}{2} = 12$. $\text{IQR} = 12 - 5.5 = 6.5$.

::sa VD
The mean of six numbers is 15. Five of the numbers are 12, 18, 10, 20 and 14. What is the sixth number?
::key 16
The total of all six numbers is $6 \cdot 15 = 90$. The five known numbers add to $74$, so the sixth is $90 - 74 = 16$.

::sa VD
What is the value of $(\sqrt{7} + 3)(\sqrt{7} - 3)$?
::key -2
This is $(a + b)(a - b) = a^2 - b^2$ with $a = \sqrt{7}$, $b = 3$: $7 - 9 = -2$.

::sa VD
The time needed to paint a fence varies inversely with the number of painters. Four painters can paint the fence in 9 hours. How many hours would it take 6 painters, working at the same rate?
::key 6
$k = 4 \cdot 9 = 36$ painter-hours. With 6 painters: $\frac{36}{6} = 6$ hours.

::sa VD
For all $x$ where both sides are defined, $\dfrac{x^2 - 16}{x^2 + 2x - 8} = \dfrac{x + a}{x + b}$, where $a$ and $b$ are constants. What is the value of $a + b$?
::key -6
$\frac{(x - 4)(x + 4)}{(x + 4)(x - 2)} = \frac{x - 4}{x - 2}$, so $a = -4$, $b = -2$, and $a + b = -6$.

::sa VD
A café surveyed 200 customers about whether they prefer tea or coffee.

| | Tea | Coffee | Total |
|---|---|---|---|
| Under 30 | 28 | 72 | 100 |
| 30 or older | 42 | 58 | 100 |
| Total | 70 | 130 | 200 |

What percent of the customers who prefer tea are 30 or older? (Enter the number without the % sign.)
::key 60
The "whole" is the 70 customers who prefer tea; 42 of them are 30 or older: $\frac{42}{70} = 0.6 = 60\%$.

::sa VD
A class of 20 students had a mean test score of 72. Five new students joined the class, and their mean score on the same test was 82. What is the mean score of all 25 students?
::key 74
Total of the original scores: $20 \cdot 72 = 1440$. Total of the new scores: $5 \cdot 82 = 410$. Mean of all: $\frac{1440 + 410}{25} = \frac{1850}{25} = 74$. (Averaging 72 and 82 to get 77 is wrong because the groups have different sizes.)
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Simplifying square roots |
| 2 | Multiplying radicals |
| 3 | Adding like radicals |
| 4 | Excluded values |
| 5 | Direct variation |
| 6 | Mean |
| 7 | Median (even count) |
| 8 | Simplifying a rational expression (monomials) |
| 9 | Multiplying and simplifying radicals |
| 10 | Subtracting radicals after simplifying |
| 11 | Simplifying a rational expression by factoring |
| 12 | Excluded values from a quadratic denominator |
| 13 | Inverse variation |
| 14 | Identifying inverse variation from a table |
| 15 | Two-way table (conditional fraction) |
| 16 | Interpreting the slope of a line of best fit |
| 17 | Multiplying rational expressions |
| 18 | Rationalizing and combining radicals |
| 19 | Standard deviation (spread) |
| 20 | Effect of an outlier on mean and median |
| 21 | Simplifying square roots |
| 22 | Direct variation |
| 23 | Excluded values |
| 24 | Interquartile range |
| 25 | Mean (missing value) |
| 26 | Product of conjugates |
| 27 | Inverse variation word problem |
| 28 | Simplifying a rational expression |
| 29 | Two-way table (percent) |
| 30 | Combined mean word problem |

</div>
