---
title: Scatter plots, trend lines and two-way tables (extension)
description: Draw and read scatter plots, describe association, fit a trend line to make predictions, and look for association in two-way tables.
minutes: 35
---

:::goals
- Draw a scatter plot from paired data and describe what it shows: positive, negative or no association, linear or non-linear, clusters and outliers.
- Fit a straight trend line by eye and judge how well it fits by looking at the vertical distances of the points.
- Use the equation of a trend line to make predictions, and explain what its gradient and intercept mean in context.
- Build and read a two-way table with relative frequencies, and decide whether two categories seem to be associated.
- Explain why an association does not prove that one thing causes the other.
:::

A school drinks stall sells iced lemon tea at break time. On hot days the queue seems longer, but "seems" is not a measurement. Over ten school days, the student running the stall wrote down two numbers: the highest temperature of the day and the number of drinks sold. Is there a pattern hiding in those pairs, and could it help the stall decide how much tea to make tomorrow?

This lesson goes one step beyond the Vietnamese grade 8 programme. Scatter plots and two-way tables are part of grade 8 maths in the United States, and they appear in many other countries' courses too. That makes them a useful extra tool to carry with you.

## Let's explore

Here are the stall's records (an imagined but realistic data set). The temperature is in °C.

| Temperature ($x$) | $22$ | $24$ | $25$ | $27$ | $28$ | $30$ | $31$ | $33$ | $34$ | $36$ |
|---|---|---|---|---|---|---|---|---|---|---|
| Drinks sold ($y$) | $30$ | $34$ | $41$ | $47$ | $53$ | $58$ | $66$ | $70$ | $74$ | $85$ |

There was also an eleventh day: it was $32^\circ$C, but heavy rain at break time kept everyone indoors, and only $20$ drinks were sold.

Each day gives one pair of numbers, so we can mark it as one point $(x, y)$ on a coordinate grid. A picture made of such points is called a **scatter plot**.

:::graph Temperature and drinks sold on 11 days
alt: A scatter plot with temperature from 20 to 38 degrees on the horizontal axis and drinks sold on the vertical axis; ten points rise from the lower left to the upper right in a narrow band, and one point at 32 degrees and 20 drinks sits far below the others
x: 20..38
y: 10..90
shape: free
point: (22, 30)
point: (24, 34)
point: (25, 41)
point: (27, 47)
point: (28, 53)
point: (30, 58)
point: (31, 66)
point: (33, 70)
point: (34, 74)
point: (36, 85)
point: (32, 20) "rainy day" right
:::

Notice how ten of the points climb from the lower left to the upper right, almost along a straight path. Only the rainy day sits far away from the rest. Before reading on, ask yourself what that lonely point is telling us, and whether it should change our view of the other ten.

## Reading a scatter plot

A scatter plot shows **bivariate data**: two numerical measurements taken from the same object, person or day. When we read one, we describe its overall shape first and only then look at single points.

:::definition Association in a scatter plot
- **Positive association**: as $x$ increases, $y$ tends to increase (the points rise from left to right).
- **Negative association**: as $x$ increases, $y$ tends to decrease (the points fall from left to right).
- **No association**: the points show no rising or falling pattern.
- The association is **linear** when the points lie close to a straight line, and **non-linear** when they follow a curve.
- A **cluster** is a group of points lying close together; an **outlier** is a point that lies far away from the overall pattern.
:::

**Going deeper.** The word "tends" matters. A positive association does not promise that every hotter day sells more drinks than every cooler one: it describes the general direction of the cloud of points. Individual days can break the pattern a little, and that is normal for real data.

:::example Describing the drinks data
Describe the association shown by the scatter plot of the drinks stall, and comment on the rainy day.

**Solution.** We look at the overall direction first. As the temperature rises from $22^\circ$C to $36^\circ$C, the number of drinks rises from $30$ to $85$, so the association is positive.

Next we look at the shape. The ten ordinary days lie in a narrow band close to a straight line, so the association is linear and strong.

Finally we look for unusual points. The day at $32^\circ$C with $20$ drinks lies far below the band: on the other days, about $70$ drinks were sold at that temperature. It is an outlier, and we know its reason (the rain).

So the data show a strong positive linear association between temperature and drinks sold, with one outlier caused by rain.
:::

Not every scatter plot rises. The next two pictures come from two other imagined surveys, and each teaches a different word.

:::graph Phone use before bed and hours of sleep (8 students)
alt: A scatter plot with minutes of phone use before bed from 0 to 130 on the horizontal axis and hours of sleep from 6 to 9.5 on the vertical axis; the eight points fall steadily from the upper left to the lower right, close to a straight line
x: 0..130
y: 6..9.5
shape: free
point: (10, 9)
point: (20, 8.8)
point: (30, 8.5)
point: (45, 8)
point: (60, 7.6)
point: (75, 7.4)
point: (90, 7)
point: (120, 6.4)
:::

:::graph Temperature of a cup of tea as it cools
alt: A scatter plot with time from 0 to 30 minutes on the horizontal axis and temperature from 40 to 90 degrees on the vertical axis; the seven points fall quickly at first and then more and more slowly, following a curve
x: 0..32
y: 35..95
shape: free
point: (0, 90)
point: (5, 75)
point: (10, 64)
point: (15, 55)
point: (20, 49)
point: (25, 45)
point: (30, 42)
:::

:::example Negative and non-linear association
Describe the association in each of the two scatter plots above.

**Solution.** In the first plot, as the minutes of phone use go up from $10$ to $120$, the hours of sleep go down from $9$ to $6.4$. The points lie close to a straight line. So the association is negative and linear.

In the second plot, the temperature of the tea also goes down, so the association is negative. To judge the shape, we look at the drops over each $5$ minutes:
$$90-75=15,\quad 75-64=11,\quad 64-55=9,\quad 55-49=6,\quad 49-45=4,\quad 45-42=3.$$
The drops keep shrinking, so the points bend into a curve instead of following a straight line.

So the phone data show a negative linear association, while the tea data show a negative non-linear association.
:::

## Trend lines

### Fitting a trend line by eye

When the points of a scatter plot lie close to a straight line, we can draw a **trend line** through the middle of the cloud. It is also called a line of best fit. We draw it by eye, keeping roughly as many points above the line as below it and ignoring outliers that have a known special cause.

A good trend line keeps the points close to it. To compare two lines, we measure the **vertical distance** from each point to each line. That is the difference between the real $y$ and the $y$ the line gives for the same $x$. The smaller the total of these distances, the better the fit.

:::example Which line fits better?
Two students drew trend lines for the ten ordinary days of the drinks stall: line $P$ is $y=4x-60$ and line $Q$ is $y=3x-28$. Which line fits the data better?

**Solution.** For each day we work out the value given by the line and subtract it from the real number of drinks. For example, on the day of $22^\circ$C, line $P$ gives $4\cdot22-60=28$, so the distance is $30-28=2$; line $Q$ gives $3\cdot22-28=38$, so the distance is $|30-38|=8$.

Doing the same for all ten days, the distances to line $P$ are
$$2,\ 2,\ 1,\ 1,\ 1,\ 2,\ 2,\ 2,\ 2,\ 1,$$
with total $16$. The distances to line $Q$ are
$$8,\ 10,\ 6,\ 6,\ 3,\ 4,\ 1,\ 1,\ 0,\ 5,$$
with total $44$.

The points stay within $2$ drinks of line $P$, while line $Q$ misses several of them by $6$ or more.

So line $P$ fits the data better.
:::

:::graph The trend line $y=4x-60$
alt: The ten ordinary days of the drinks stall plotted as points, with the straight line y equals 4x minus 60 passing through the middle of them; every point lies very close to the line
x: 20..38
y: 10..90
shape: free
plot: 4x - 60 ; 20..37
point: (22, 30)
point: (24, 34)
point: (25, 41)
point: (27, 47)
point: (28, 53)
point: (30, 58)
point: (31, 66)
point: (33, 70)
point: (34, 74)
point: (36, 85)
:::

### Using the equation of a trend line

A trend line $y=ax+b$ is a linear function, so everything you learned in [the gradient of a straight line](lesson:gradient-of-a-line) applies. In a real situation, both numbers carry a meaning:
- the **gradient** $a$ is the change in $y$ for each increase of $1$ in $x$ (in the United States it is usually called the **slope**);
- the **intercept** $b$ is the value of $y$ when $x=0$.

:::example Predicting with the trend line
The trend line for the drinks stall is $y=4x-60$, where $x$ is the temperature (°C) and $y$ the number of drinks.

a) What does the gradient $4$ mean in this situation?

b) Predict the number of drinks sold on a day of $29^\circ$C.

c) Does the intercept $-60$ have a sensible meaning here?

**Solution.**

a) The gradient is the change in $y$ when $x$ grows by $1$. So for each extra degree of temperature, the stall sells about $4$ more drinks.

b) Substituting $x=29$ into the equation, we get
$$y=4\cdot29-60=116-60=56.$$
So the stall can expect to sell about $56$ drinks.

c) The intercept is the value of $y$ when $x=0$, which would mean $-60$ drinks on a day of $0^\circ$C. A negative number of drinks is impossible, and no day in the data is anywhere near $0^\circ$C. So here the intercept only fixes the position of the line and has no real meaning.
:::

**Remark.** A prediction inside the range of the data ($22^\circ$C to $36^\circ$C) is called **interpolation** and is usually reliable. A prediction far outside it, such as $45^\circ$C, is **extrapolation**: the pattern may simply stop holding there.

## Two-way tables

Some data are not numbers but categories: "yes or no", "walks or cycles". When we record **two** categories for each person, we can count them in a **two-way table**, with one category along the rows and the other along the columns.

:::example Sport and sleep
A school asked $120$ grade 8 students two questions: "Are you in a sports club?" and "Do you usually sleep at least $8$ hours?" (an imagined survey). The answers are below.

| | Sleeps $8$ h or more | Sleeps less | Total |
|---|---|---|---|
| In a sports club | $35$ | $15$ | $50$ |
| Not in a club | $28$ | $42$ | $70$ |
| Total | $63$ | $57$ | $120$ |

a) Find, for each row, the relative frequency of students who sleep at least $8$ hours.

b) Do the two questions seem to be associated?

**Solution.**

a) The two rows have different totals ($50$ and $70$), so we compare proportions instead of counts. We divide each count by the total of its own row:
$$\frac{35}{50}=0.7=70\%,\qquad \frac{28}{70}=0.4=40\%.$$

b) Among club members, $70\%$ sleep at least $8$ hours; among the other students only $40\%$ do. If the two questions were unrelated, these two percentages would be close to each other (and close to the overall $\dfrac{63}{120}=52.5\%$).

So there seems to be an association: in this survey, students in a sports club are more likely to sleep at least $8$ hours.
:::

### Association is not causation

The survey does not prove that joining a club makes students sleep more. Perhaps students who already sleep well have more energy for sport, or both habits come from a third factor, such as a lighter timetable of extra classes. When two quantities move together, always ask whether something else could be driving both of them.

:::example A hidden third factor
Across all the classes of a school from grade 1 to grade 9, students with larger shoes tend to read faster. Does having bigger feet make you a faster reader?

**Solution.**

*Understand.* The data show a positive association between shoe size and reading speed. The question is whether one causes the other.

*Plan.* Look for a third quantity that changes with both.

*Solve.* The data mix children of very different ages. Older students have bigger feet, and older students have also practised reading for more years. Age pushes both numbers up at the same time.

*Look back.* If we compared only students of the same age, the association would most likely disappear. That is a good way to test a suspected hidden factor.

So bigger feet do not cause faster reading; age is the hidden factor behind both.
:::

:::warning Mistakes to watch out for
- **Reading association as cause.** **Incorrect** "drink sales rise with fan sales, so buying fans makes people thirsty." **Why?** Hot weather raises both. **Correction** Say "the two are associated" and look for a third factor.
- **Comparing counts in a two-way table.** **Incorrect** "$35$ club members sleep well and $28$ non-members do, so the groups are similar." **Why?** The rows have different totals ($50$ and $70$). **Correction** Compare $70\%$ with $40\%$.
- **Trusting extrapolation.** **Incorrect** "at $45^\circ$C the stall will sell $4\cdot45-60=120$ drinks." **Why?** $45^\circ$C is far outside the data, and the pattern may stop there. **Correction** Predict only inside, or close to, the range of the data.
- **Forcing every trend line through the first and last points.** **Why?** Those two points may sit above or below the pattern. **Correction** Draw the line through the middle of the cloud and check the vertical distances.
:::

**Connections.** A trend line is the linear function $y=ax+b$ from [linear functions and their graphs](lesson:linear-functions-graphs), now used as a model for real data. Two-way tables reuse the relative frequencies of [collecting and classifying data](lesson:g8-collecting-classifying-data), and reading them with care continues the habits of [analysing statistical data from charts](lesson:analysing-charts).

## Key terms

:::terms
- scatter plot | biểu đồ phân tán
- bivariate data | dữ liệu hai biến
- positive association | liên hệ thuận
- negative association | liên hệ nghịch
- linear association | liên hệ tuyến tính
- outlier | giá trị ngoại lai
- cluster | cụm điểm
- trend line | đường xu hướng
- two-way table | bảng hai chiều
- relative frequency | tần số tương đối
- causation | quan hệ nhân quả
:::

## Summary

- A scatter plot puts one point $(x, y)$ for each pair of measurements.
- Describe it by direction (positive, negative, none), shape (linear or non-linear), then clusters and outliers.
- A trend line goes through the middle of the points; the smaller the vertical distances, the better the fit.
- In $y=ax+b$, the gradient $a$ is the change in $y$ per unit of $x$, and $b$ is the value at $x=0$ (sometimes with no real meaning).
- In a two-way table, compare relative frequencies within each row, not raw counts.
- An association never proves that one quantity causes the other.

Think back to the drinks stall. Ten numbers on a page told us little, but as points on a grid they lined up and gave us a rule for tomorrow's order. Keep that habit of drawing the data first, and keep asking what else could explain a pattern.

## Practice

Give each problem an honest try on paper before opening the solution; even a rough sketch of the points makes the worked answer much easier to follow.

:::exercise
Eight students recorded how many hours they practised basketball in a week ($x$) and how many free throws out of $20$ they then scored ($y$):
$(1, 6)$, $(2, 8)$, $(3, 9)$, $(4, 11)$, $(5, 12)$, $(6, 14)$, $(7, 15)$, $(8, 17)$.
Describe the association between $x$ and $y$.

::hint
**What you need:** positive association means $y$ tends to grow with $x$; linear means the points lie close to a straight line.

**Steps:**
1. Check whether $y$ grows as $x$ grows.
2. Look at the increases of $y$ from one point to the next.

::solution
As $x$ increases from $1$ to $8$, $y$ increases from $6$ to $17$, so the association is positive.

The increases of $y$ from one point to the next are
$$2,\ 1,\ 2,\ 1,\ 2,\ 1,\ 2,$$
which stay roughly the same, so the points lie close to a straight line.

So there is a strong positive linear association between practice time and free throws scored.

**Answer.** Positive, linear (and strong).
:::

:::exercise
For nine students, the distance from home to school (km) and the travel time (minutes) are:
$(0.8, 12)$, $(1, 15)$, $(1.2, 17)$, $(1.5, 20)$, $(6, 20)$, $(6.5, 22)$, $(7, 24)$, $(8, 25)$, $(2, 45)$.
The four students who live closest walk, the next four come by bus. Describe the clusters and find the outlier.

::hint
**What you need:** a cluster is a group of points close together; an outlier lies far from the pattern.

**Steps:**
1. Group the points by distance.
2. Find the point whose time does not fit its distance.

::solution
The first four points have distances from $0.8$ to $1.5$ km and times from $12$ to $20$ minutes: they form one cluster, the walkers.

The next four points have distances from $6$ to $8$ km and times from $20$ to $25$ minutes: they form a second cluster, the bus riders.

The point $(2, 45)$ has a short distance but by far the longest time. It lies far from both clusters, so it is an outlier (perhaps that student stopped on the way).

So there are two clusters (walkers and bus riders) and one outlier, $(2, 45)$.

**Answer.** Two clusters; outlier $(2, 45)$.
:::

:::exercise
For each pair of quantities, decide whether you would expect positive, negative or no association, and whether it is linear or non-linear.

a) The number of pages in a book of one series and its weight.

b) The height of students in a class and the month they were born in.

c) The speed of a cyclist and the time needed to ride $6$ km.

d) The height above sea level on a mountain path and the air temperature at that height (on the same day).

::hint
**What you need:** ask "when the first quantity grows, what happens to the second?" and "does it change by equal steps?"

**Steps:**
1. Imagine the first quantity doubling.
2. Decide the direction, then the shape.

::solution
a) More pages mean more paper, and each page adds about the same weight. So the association is positive and linear.

b) The month of birth has no link with height in a class of the same age. So there is no association.

c) The time is $t=\dfrac{6}{v}$ hours, so doubling the speed halves the time. The time falls, but by smaller and smaller amounts, so the association is negative and non-linear.

d) Higher up a mountain the air is usually colder, dropping by similar amounts for each extra stretch of height. So the association is negative and roughly linear.

So: a) positive linear; b) none; c) negative non-linear; d) negative linear.

**Answer.** a) positive, linear; b) none; c) negative, non-linear; d) negative, linear.
:::

:::exercise
On a scatter plot of weekly revision time $x$ (hours) and quiz score $y$ (out of $60$), a student draws a trend line through the points $(2, 15)$ and $(10, 55)$. Find the equation of the line and predict the score of a student who revises for $7$ hours.

::hint
**What you need:** the gradient of the line through two points is $a=\dfrac{y_2-y_1}{x_2-x_1}$; then find $b$ from $y=ax+b$.

**Steps:**
1. Work out $a$.
2. Substitute one point to find $b$.
3. Substitute $x=7$.

::solution
The gradient of the line is
$$a=\frac{55-15}{10-2}=\frac{40}{8}=5.$$

Substituting the point $(2, 15)$ into $y=5x+b$, we get $15=10+b$, so $b=5$. The trend line is $y=5x+5$.

Substituting $x=7$, we get $y=5\cdot7+5=40$.

So the trend line is $y=5x+5$, and the predicted score for $7$ hours of revision is $40$.

**Answer.** $y=5x+5$; about $40$ points.
:::

:::exercise
Tests on a phone show that while it plays video, its battery level is modelled by $B=100-8h$, where $h$ is the number of hours since full charge and $B$ is in percent.

a) Explain the meaning of the gradient and of the intercept.

b) Predict the battery level after $3.5$ hours.

c) After how many hours does the battery reach $20\%$?

::hint
**What you need:** the gradient is the change of $B$ per hour; the intercept is $B$ when $h=0$.

**Steps:**
1. Read $a=-8$ and $b=100$.
2. Substitute $h=3.5$.
3. Solve $100-8h=20$.

::solution
a) The gradient is $-8$: each hour of video lowers the battery by about $8$ percentage points. The intercept is $100$: at $h=0$ the battery is full.

b) Substituting $h=3.5$, we get $B=100-8\cdot3.5=100-28=72$. So after $3.5$ hours the battery is at about $72\%$.

c) We solve $100-8h=20$. Then $8h=80$, so $h=10$.

So the battery loses about $8\%$ per hour, starts at $100\%$, is at about $72\%$ after $3.5$ hours, and reaches $20\%$ after about $10$ hours.

**Answer.** b) $72\%$; c) $10$ hours.
:::

:::exercise
A survey of $80$ students recorded whether each plays a musical instrument and whether each is in the maths club. Of the $30$ instrument players, $12$ are in the maths club. The maths club has $20$ members in total.

a) Complete the two-way table.

b) Find the percentage of maths club members among the instrument players and among the other students. Do the two categories seem associated?

::hint
**What you need:** each row and each column must add up to its total.

**Steps:**
1. Work out the missing cells from the totals.
2. Divide each count by the total of its row.

::solution
a) Instrument players not in the club: $30-12=18$. Club members who do not play: $20-12=8$. Students who do not play: $80-30=50$, of whom $50-8=42$ are not in the club.

| | Maths club | Not in club | Total |
|---|---|---|---|
| Plays an instrument | $12$ | $18$ | $30$ |
| Does not play | $8$ | $42$ | $50$ |
| Total | $20$ | $60$ | $80$ |

b) Among instrument players, $\dfrac{12}{30}=40\%$ are in the maths club. Among the others, $\dfrac{8}{50}=16\%$ are.

So the two categories seem associated: instrument players are much more likely to be in the maths club ($40\%$ against $16\%$).

**Answer.** $40\%$ and $16\%$; yes, they seem associated.
:::

:::exercise
The five points $(1, 3)$, $(2, 6)$, $(3, 7)$, $(4, 9)$, $(5, 11)$ are fitted by two lines: $y=2x+1$ and $y=x+4$. Using the total vertical distance, decide which line fits better.

::hint
**What you need:** the vertical distance of a point from a line is the size of the difference between its $y$ and the $y$ the line gives.

**Steps:**
1. For each $x$, compute the value of each line.
2. Add up the distances for each line.

::solution
For $y=2x+1$, the values at $x=1, 2, 3, 4, 5$ are $3, 5, 7, 9, 11$. The distances are
$$0,\ 1,\ 0,\ 0,\ 0,$$
with total $1$.

For $y=x+4$, the values are $5, 6, 7, 8, 9$. The distances are
$$2,\ 0,\ 0,\ 1,\ 2,$$
with total $5$.

Since $1<5$, the points lie closer to the first line.

So $y=2x+1$ fits the data better.

**Answer.** $y=2x+1$ (total distance $1$ against $5$).
:::

:::exercise
In eight towns, the number of pharmacies and the number of bakeries show a strong positive association. A newspaper writes: "To get more pharmacies in a town, open more bakeries." Explain what is wrong with this conclusion.

::hint
**What you need:** an association does not show cause; look for a third factor that grows with both.

**Steps:**
1. Ask what makes a town have many shops of any kind.
2. Explain how that factor affects both counts.

::solution
The data only show that the two numbers rise together. They do not show that bakeries cause pharmacies.

A larger town has more people, and more people need more bread and more medicine. So the population of the town raises both numbers at the same time.

So the conclusion is wrong: the association comes from a hidden third factor (the population), not from bakeries causing pharmacies.

**Answer.** Association is not causation; town population drives both.
:::

:::exercise Challenge
Use the trend line $y=4x-60$ of the drinks stall (data from $22^\circ$C to $36^\circ$C).

a) Predict the sales at $29^\circ$C, at $45^\circ$C and at $10^\circ$C.

b) Which of these predictions can the stall trust? Explain.

::hint
**What you need:** interpolation (inside the data range) is usually reliable; extrapolation far outside it may not be.

**Steps:**
1. Substitute each temperature.
2. Compare each temperature with the range $22$ to $36$.

::solution
a) Substituting into $y=4x-60$, we get
$$4\cdot29-60=56,\qquad 4\cdot45-60=120,\qquad 4\cdot10-60=-20.$$

b) The temperature $29^\circ$C lies inside the range of the data, so $56$ drinks is a reasonable prediction.

The temperature $45^\circ$C lies far above the data. Nobody knows whether sales keep growing at that heat (perhaps students stay inside), so $120$ is not reliable.

At $10^\circ$C the line gives $-20$ drinks, which is impossible. This shows that the line stops being a good model far outside the data.

So only the prediction at $29^\circ$C can be trusted.

**Answer.** $56$, $120$, $-20$; only $56$ (at $29^\circ$C) is reliable.
:::

:::exercise
(Revisiting [the gradient of a straight line](lesson:gradient-of-a-line).) A trend line passes through the points $(24, 36)$ and $(34, 76)$. Find its gradient $a$ and its intercept $b$, and compare with the line $P$ of the lesson.

::hint
**What you need:** $a=\dfrac{y_2-y_1}{x_2-x_1}$, then $b=y_1-ax_1$.

**Steps:**
1. Compute the gradient.
2. Substitute one point to find $b$.

::solution
The gradient is
$$a=\frac{76-36}{34-24}=\frac{40}{10}=4.$$

Substituting $(24, 36)$ into $y=4x+b$, we get $36=96+b$, so $b=-60$.

The line is $y=4x-60$, which is exactly line $P$.

So $a=4$ and $b=-60$; it is the same trend line as in the lesson.

**Answer.** $a=4$, $b=-60$.
:::

## Mini test

:::quiz
::mc NB
Ten points on a scatter plot rise from the lower left to the upper right, close to a straight line. The association is
A. negative and linear.
B. positive and linear.
C. positive and non-linear.
D. there is no association.
::key B
Rising points mean positive association, and points close to a straight line mean linear. A reverses the direction, C and D ignore the straight-line shape.

::mc TH
A trend line for revision time $x$ (hours) and test score $y$ is $y=3x+20$. What does the gradient $3$ mean?
A. A student who revises for $0$ hours scores $3$.
B. Every student scores $3$ more than the student before.
C. The test score is $3$ times the revision time.
D. Each extra hour of revision goes with about $3$ more points.
::key D
The gradient is the change in $y$ for each increase of $1$ in $x$. A confuses gradient with intercept, C forgets the $+20$.

::mc TH
In a two-way table, $40$ of $50$ boys and $30$ of $60$ girls cycle to school. The relative frequency of cyclists among the girls is
A. $50\%$.
B. $43\%$.
C. $30\%$.
D. $60\%$.
::key A
$\dfrac{30}{60}=50\%$. B divides by the number of cyclists ($\dfrac{30}{70}$), C treats the count as a percentage, D uses the number of girls as the percentage.

::mc VD
Records from one city show that, month by month, the number of air conditioners sold and the number of ice creams sold rise and fall together. Which statement is correct?
A. Air conditioners make people want ice cream.
B. Ice cream makes rooms hotter.
C. The two are associated, probably because hot weather increases both.
D. Since they are associated, one must cause the other.
::key C
A third factor, the heat, drives both quantities. A, B and D all read an association as a cause.

::tf NB TH TH VD
The drinks stall uses the trend line $y=4x-60$ ($x$ in °C, data from $22^\circ$C to $36^\circ$C). Decide whether each statement is true or false.
a) The association between temperature and drinks sold is negative.
b) The gradient means about $4$ more drinks for each extra degree.
c) The line predicts $56$ drinks at $29^\circ$C.
d) The prediction of $120$ drinks at $45^\circ$C is reliable.
::key F T T F
a) False: the gradient $4$ is positive. b) True: it is the change in $y$ per degree. c) True: $4\cdot29-60=56$. d) False: $45^\circ$C is far outside the data, so this is extrapolation.

::sa VD
In a survey, $35$ of the $50$ sports club members sleep at least $8$ hours. What percentage of the club members is that?
::key 70
$\dfrac{35}{50}=0.7=70\%$.

::sa VD
A sunflower's height in a school garden follows the trend line $h=7n+10$ ($h$ in cm, $n$ in weeks after planting). What height does the line predict after $10$ weeks (in cm)?
::key 80
$h=7\cdot10+10=80$ cm: a sunflower taller than many desks.
:::
