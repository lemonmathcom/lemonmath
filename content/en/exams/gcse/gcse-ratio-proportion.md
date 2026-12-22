---
title: "Ratio, proportion and rates of change"
description: "GCSE Maths Higher: sharing and combining ratios, direct and inverse proportion, reverse percentages, compound interest, compound measures and graphs."
minutes: 45
---

:::goals
- Share an amount in a given ratio, combine two ratios into one, and solve problems where you know the difference between shares.
- Set up and use formulae for direct and inverse proportion, including $y\propto x^2$ and $y\propto\dfrac1x$.
- Work with percentage change, reverse percentages, compound interest and depreciation using multipliers.
- Use speed, density and pressure, and read rates of change as gradients of distance–time and velocity–time graphs.
:::

On a winter afternoon, a coat in a shop window carries a small red label: "15% off, now £68". A friend standing next to you says quickly that the old price must have been $68$ plus $15\%$, which is £78.20. It sounds sensible, and yet it is wrong. The $15\%$ was taken from the old price, not from the new one, so the true answer is £80. Questions of this kind, where the right answer hides behind a very natural mistake, are exactly what this part of the GCSE likes to ask.

Ratio, proportion and rates of change carry $20\%$ of the marks on the Higher tier and $25\%$ on Foundation (Ofqual weightings; checked on 21 December 2026 against [Ofqual's GCSE Mathematics conditions](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Much of it will feel familiar if you studied in Vietnam, because you met [ratios and percentages](lesson:ratio-percentage-problems) in primary school and [direct and inverse proportion](lesson:direct-proportion) in grade 7. What the GCSE adds, quietly but firmly, is the language of multipliers, the proportion formulae with squares and reciprocals, and the idea that the gradient of a graph is a rate of change, which links this topic to the [gradient of a line](lesson:gradient-of-a-line) and, later on, to the [derivative](lesson:derivative-definition).

## Ratio: sharing and combining

A ratio such as $2:3:7$ compares the sizes of parts, not the parts themselves. The most reliable way to handle any ratio question is to think in **parts**: first find out how much one part is worth, and then everything else follows from it. When you know the total, divide it by the total number of parts. When, instead, you know the difference between two shares, divide that difference by the difference in parts.

:::example Knowing the difference, not the total
Anh, Bình and Chi share some money in the ratio $2:3:7$. Chi receives £150 more than Bình. Work out the total amount of money they share. [3 marks]

**Solution.** Chi has $7$ parts and Bình has $3$ parts, so the difference is $7-3=4$ parts. These $4$ parts are worth £150, so one part is worth
$$150\div4=37.50\ \text{pounds}.$$

The total is $2+3+7=12$ parts, so the total amount is
$$12\times37.50=450\ \text{pounds}.$$

**Check.** The shares are £75, £112.50 and £262.50; indeed $262.50-112.50=150$.

So they share £450 in total.
:::

Sometimes two ratios share one quantity, and the question asks you to join them. The shared quantity has to be written with the same number of parts in both ratios, so we scale each ratio until it matches, usually to the lowest common multiple.

:::example Combining two ratios
In a bag of counters, the ratio of red to blue is $3:4$ and the ratio of blue to green is $6:5$.
a) Find the ratio of red to blue to green in its simplest form. [2 marks]
b) There are $40$ green counters. How many red counters are there? [2 marks]

**Solution.** a) Blue appears in both ratios, as $4$ and as $6$. The lowest common multiple of $4$ and $6$ is $12$, so we multiply the first ratio by $3$ and the second by $2$:
$$\text{red}:\text{blue}=9:12,\qquad \text{blue}:\text{green}=12:10.$$

Hence red $:$ blue $:$ green $=9:12:10$. The numbers $9$, $12$ and $10$ have no common factor, so this is the simplest form.

b) Green has $10$ parts and there are $40$ green counters, so one part is $4$ counters. Red has $9$ parts, so there are $9\times4=36$ red counters.

So a) $9:12:10$; b) $36$ red counters.
:::

## Direct and inverse proportion

When two quantities are **directly proportional**, they grow together at a fixed rate: double one and you double the other. When they are **inversely proportional**, one shrinks as the other grows, so that their product stays fixed. GCSE Higher extends both ideas to squares, cubes and roots, but the method never changes, and that is what makes it so comforting in an exam.

:::theorem The four common types
$$y\propto x:\ y=kx,\qquad y\propto x^2:\ y=kx^2,\qquad y\propto\frac1x:\ y=\frac kx,\qquad y\propto\frac1{x^2}:\ y=\frac k{x^2}.$$
Method: write the formula with an unknown constant $k$, use one given pair of values to find $k$, then use the formula to answer the question.
:::

Why does the constant matter so much? Because $k$ carries all the information from the question. Once you know it, every other value can be found with one substitution, without having to guess whether to multiply or divide.

:::example Braking distance and the square of the speed
Assume that the braking distance $d$ metres of a car is directly proportional to the square of its speed $v$ km/h. When $v=40$, $d=16$.
a) Find a formula for $d$ in terms of $v$. [3 marks]
b) Find the braking distance at $60$ km/h. [1 mark]
c) Find the speed when the braking distance is $64$ m. [2 marks]

**Solution.** a) Since $d\propto v^2$, we write $d=kv^2$. Substituting $v=40$ and $d=16$, we get
$$16=k\times40^2=1600k,\quad\text{so}\quad k=0.01.$$

Hence $d=0.01v^2$.

b) When $v=60$, $d=0.01\times60^2=0.01\times3600=36$ m.

c) When $d=64$, we have $0.01v^2=64$, so $v^2=6400$ and $v=80$ (speed is positive).

So a) $d=0.01v^2$; b) $36$ m; c) $80$ km/h.
:::

Remark. Going from $40$ km/h to $80$ km/h doubles the speed but multiplies the braking distance by $4$, from $16$ m to $64$ m. This is the quiet message behind every road-safety campaign, and the mathematics of $v^2$ explains it in one line.

:::example Inverse square proportion
$F$ is inversely proportional to the square of $d$. When $d=3$, $F=20$.
a) Find $F$ when $d=6$. [3 marks]
b) Find the positive value of $d$ when $F=45$. [2 marks]

**Solution.** Since $F\propto\dfrac1{d^2}$, we write $F=\dfrac{k}{d^2}$. Substituting $d=3$ and $F=20$, we get $20=\dfrac k9$, so $k=180$ and
$$F=\frac{180}{d^2}.$$

a) When $d=6$, $F=\dfrac{180}{36}=5$.

b) When $F=45$, we have $45=\dfrac{180}{d^2}$, so $d^2=4$ and $d=2$.

So a) $F=5$; b) $d=2$.
:::

**Look back.** Doubling $d$ from $3$ to $6$ divided $F$ by $2^2=4$, from $20$ to $5$. Seeing the effect of a change in this way is a quick check you can run on any proportion answer.

## Percentages, multipliers and growth

A **multiplier** turns every percentage question into a single multiplication. An increase of $r\%$ means multiplying by $1+\dfrac r{100}$, and a decrease of $r\%$ means multiplying by $1-\dfrac r{100}$. So a $15\%$ discount is $\times0.85$ and a $3.2\%$ rise is $\times1.032$.

Three kinds of question follow from this one idea:
- **percentage change** $=\dfrac{\text{change}}{\text{original}}\times100$, always measured against the original value;
- **reverse percentage**: when you know the value *after* the change, divide by the multiplier to go back;
- **repeated change**: compound interest and depreciation multiply by the same multiplier once for every year, so after $n$ years the value is $P\times(\text{multiplier})^n$.

:::example Back to the coat in the window
In a sale, a coat is reduced by $15\%$. It now costs £68. Work out the price of the coat before the sale. [3 marks]

**Solution.** A $15\%$ reduction leaves $85\%$ of the original price, so the multiplier is $0.85$. If $x$ pounds is the original price, then
$$0.85x=68,\quad\text{so}\quad x=\frac{68}{0.85}=80.$$

**Check.** $15\%$ of £80 is £12, and $80-12=68$.

So the price before the sale was £80. The tempting answer $68\times1.15=78.20$ is wrong, because the $15\%$ belongs to the old price, not the new one.
:::

:::example Compound interest and depreciation
a) Mai invests £2500 in an account paying $3.2\%$ compound interest per year. Work out the value of the investment after $4$ years. Give your answer to the nearest penny. [3 marks]
b) A car is bought for £18 000. Its value falls by $15\%$ each year. After how many whole years is the car first worth less than £9000? [3 marks]

**Solution.** a) The multiplier for a $3.2\%$ increase is $1.032$, applied once for each of the $4$ years:
$$2500\times1.032^4=2835.690\ldots$$

So the investment is worth £2835.69.

b) The multiplier for a $15\%$ decrease is $0.85$. We work out the value year by year:
$$\begin{aligned}18000\times0.85^4&=9396.11\ldots\\18000\times0.85^5&=7986.69\ldots\end{aligned}$$

After $4$ years the car is still worth more than £9000, but after $5$ years it is worth less.

So a) £2835.69; b) after $5$ years.
:::

Remark. Notice that $15\%$ a year does not halve the value in a little over $3$ years, as $3\times15=45$ might suggest. Each year takes $15\%$ of a smaller amount, which is why depreciation, like compound interest, has to be calculated with powers rather than with repeated addition.

## Compound measures and rates of change

A **compound measure** combines two quantities into one. The three that GCSE uses most often are
$$\text{speed}=\frac{\text{distance}}{\text{time}},\qquad \text{density}=\frac{\text{mass}}{\text{volume}},\qquad \text{pressure}=\frac{\text{force}}{\text{area}}.$$
Units travel with the formula: a distance in km and a time in hours give a speed in km/h, a force in newtons and an area in m$^2$ give a pressure in N/m$^2$. To change km/h into m/s, multiply by $1000$ and divide by $3600$, so for example $72$ km/h $=20$ m/s.

:::example The density of an alloy
An alloy is made by melting together $120$ cm$^3$ of copper and $80$ cm$^3$ of zinc. Copper has density $8.9$ g/cm$^3$ and zinc has density $7.1$ g/cm$^3$. Work out the density of the alloy. Assume the volume does not change when the metals are mixed. [4 marks]

**Solution.** Since mass $=$ density $\times$ volume, the masses of the two metals are
$$120\times8.9=1068\ \text{g},\qquad 80\times7.1=568\ \text{g}.$$

The total mass is $1068+568=1636$ g and the total volume is $120+80=200$ cm$^3$. Hence
$$\text{density}=\frac{1636}{200}=8.18\ \text{g/cm}^3.$$

So the density of the alloy is $8.18$ g/cm$^3$.
:::

Remark. The answer is not the average $\dfrac{8.9+7.1}2=8$, because there is more copper than zinc in the alloy. Whenever compound measures are combined, add up the totals first and divide only at the end.

On a **distance–time graph**, the gradient is the speed. On a **velocity–time graph**, the gradient is the acceleration, and the area under the graph is the distance travelled. In both cases a gradient answers the question "how fast is this quantity changing?", and that is what the GCSE means by a **rate of change**. When the graph is a curve, the rate of change at one instant is the gradient of the tangent at that point, an idea we develop in [Higher tier: functions, iteration and algebraic proof](lesson:gcse-higher-algebra).

:::graph Velocity–time graph of a train between two stations
alt: A velocity-time graph rising in a straight line from (0, 0) to (10, 20), staying flat at 20 until t = 40, then falling in a straight line to (50, 0)
x: -2..54
y: -3..26
shape: free
segment: (0, 0) (10, 20)
segment: (10, 20) (40, 20)
segment: (40, 20) (50, 0)
point: (10, 20) "(10, 20)" above
point: (40, 20) "(40, 20)" above
point: (50, 0) "50" below
label: (25, 23) "v (m/s)"
label: (48, 4) "t (s)"
:::

:::example Reading a velocity–time graph
The graph above shows a short train journey between two stations.
a) Work out the acceleration during the first $10$ seconds. [2 marks]
b) Work out the total distance travelled. [3 marks]

**Solution.** a) The acceleration is the gradient of the first line segment:
$$\frac{20-0}{10-0}=2\ \text{m/s}^2.$$

b) The distance is the area under the graph. We split it into a triangle, a rectangle and a triangle:
$$\frac12\times10\times20+30\times20+\frac12\times10\times20=100+600+100=800\ \text{m}.$$

So a) $2$ m/s$^2$; b) $800$ m.
:::

**Look back.** Could we find the area in one go? The shape is a trapezium with parallel sides $50$ and $30$ and height $20$, so its area is $\dfrac12(50+30)\times20=800$ m, the same answer by a shorter road.

:::warning Common traps
- **Reverse percentages.** After a $15\%$ cut to £68, the old price is $68\div0.85$, never $68\times1.15$.
- **Percentage change from the wrong base.** A fall from £80 to £68 is a $15\%$ decrease, because the change is compared with the original £80, not with £68.
- **Shares and parts.** "Chi gets £150 more" refers to the difference of $4$ parts, not to Chi's share.
- **Finding $k$ with the wrong power.** If $d\propto v^2$, substitute $v^2=1600$, not $v=40$.
- **Simple instead of compound.** £2500 at $3.2\%$ for $4$ years is $2500\times1.032^4$, not $2500+4\times80$.
- **Mixed units.** A speed in km/h with a time in seconds, or an area in cm$^2$ in a pressure question asking for N/m$^2$, will give an answer that is wrong by a factor of $1000$ or more.

Almost everyone trips over at least one of these at some point, so do not worry if you recognise yourself in the list above.
:::

:::tip Habits that save marks
- Write the multiplier before you calculate; it makes reverse and repeated percentages almost automatic.
- After sharing in a ratio, add your shares back up and compare with the total or the difference you were given.
- In proportion questions, check the effect of doubling: $y\propto x^2$ should multiply $y$ by $4$, and $y\propto\dfrac1x$ should halve it.
- Say the units aloud with the formula ("kilograms per cubic metre"), and many unit mistakes will stop you before they reach the page.
:::

:::terms
- ratio, share in a ratio | tỉ số, chia theo tỉ số
- directly proportional | tỉ lệ thuận
- inversely proportional | tỉ lệ nghịch
- constant of proportionality | hệ số tỉ lệ
- multiplier | hệ số nhân (số nhân phần trăm)
- percentage change | phần trăm thay đổi
- reverse percentage | bài toán phần trăm ngược (tìm giá trị ban đầu)
- compound interest, depreciation | lãi kép, khấu hao (giảm giá trị)
- compound measure | đại lượng ghép
- speed, density, pressure | tốc độ, khối lượng riêng, áp suất
- distance–time graph, velocity–time graph | đồ thị quãng đường – thời gian, đồ thị vận tốc – thời gian
- rate of change | tốc độ thay đổi
:::

Ratio and proportion appear in many real-life GCSE questions. For repeated percentage change, use multipliers to avoid adding or subtracting percentages incorrectly.

## Similar exercises

:::exercise
Three friends share some money in the ratio $3:4:8$. The third friend receives £60 more than the second friend. Work out the total amount of money they share.

::hint
**What you need:** a difference between shares corresponds to a difference in parts.

**Steps:**
1. Find the difference in parts between the third and second friends ($8-4=4$).
2. Find one part, then multiply by the total number of parts.

::solution
The third friend has $8$ parts and the second has $4$ parts, so the difference is $8-4=4$ parts.

These $4$ parts are worth £60, so one part is worth $60\div4=15$ pounds.

The total is $3+4+8=15$ parts, so the total amount is $15\times15=225$ pounds.

Check: the shares are £45, £60 and £120, and $120-60=60$.

So they share £225.

**Answer.** £225.
:::

:::exercise
The ratio $x:y=2:5$ and the ratio $y:z=3:4$.
a) Find $x:y:z$ in its simplest form.
b) Given that $z-x=42$, find $x$, $y$ and $z$.

::hint
**What you need:** make the shared quantity $y$ the same number of parts in both ratios.

**Steps:**
1. The lowest common multiple of $5$ and $3$ is $15$.
2. In b), $z-x$ is a difference of $20-6=14$ parts.

::solution
a) The quantity $y$ appears as $5$ and as $3$. The lowest common multiple of $5$ and $3$ is $15$, so we multiply the first ratio by $3$ and the second by $5$:
$$x:y=6:15,\qquad y:z=15:20.$$

Hence $x:y:z=6:15:20$, which has no common factor.

b) The difference $z-x$ is $20-6=14$ parts, and it equals $42$, so one part is $3$.

Hence $x=6\times3=18$, $y=15\times3=45$ and $z=20\times3=60$.

**Answer.** a) $6:15:20$; b) $x=18$, $y=45$, $z=60$.
:::

:::exercise
$F$ is inversely proportional to the square of $d$. When $d=5$, $F=12$.
a) Find a formula for $F$ in terms of $d$.
b) Find $F$ when $d=10$.
c) Find the positive value of $d$ when $F=75$.

::hint
**What you need:** $F=\dfrac{k}{d^2}$.

**Steps:**
1. Substitute $d=5$, $F=12$ to find $k$.
2. Use the formula for b) and c).

::solution
a) Since $F\propto\dfrac1{d^2}$, we write $F=\dfrac{k}{d^2}$. Substituting $d=5$ and $F=12$, we get $12=\dfrac{k}{25}$, so $k=300$. Hence
$$F=\frac{300}{d^2}.$$

b) When $d=10$, $F=\dfrac{300}{100}=3$.

c) When $F=75$, we have $75=\dfrac{300}{d^2}$, so $d^2=4$ and $d=2$.

**Answer.** a) $F=\dfrac{300}{d^2}$; b) $3$; c) $2$.
:::

:::exercise
a) After a pay rise of $12\%$, Nam earns £1904 a month. Work out Nam's monthly pay before the rise.
b) £4000 is invested at $2.5\%$ compound interest per year. Work out the value after $3$ years, to the nearest penny.

::hint
**What you need:** reverse percentage: divide by the multiplier; compound interest: multiply by the multiplier to the power $n$.

**Steps:**
1. a) The multiplier for a $12\%$ rise is $1.12$.
2. b) Work out $4000\times1.025^3$.

::solution
a) A $12\%$ rise has multiplier $1.12$. If $x$ pounds is the pay before the rise, then $1.12x=1904$, so
$$x=\frac{1904}{1.12}=1700.$$

So Nam earned £1700 a month before the rise.

b) The multiplier for a $2.5\%$ increase is $1.025$, applied for $3$ years:
$$4000\times1.025^3=4307.5625.$$

So the investment is worth £4307.56 after $3$ years.

**Answer.** a) £1700; b) £4307.56.
:::

:::exercise
A cyclist starts from rest and accelerates steadily to $15$ m/s in $6$ seconds. The cyclist then rides at $15$ m/s for $20$ seconds and finally slows down steadily, stopping after another $4$ seconds.
a) Work out the acceleration in the first $6$ seconds.
b) Work out the total distance travelled.
c) Work out the average speed for the whole journey.

::hint
**What you need:** on a velocity–time graph, the gradient is the acceleration and the area is the distance.

**Steps:**
1. Sketch the graph: a triangle, a rectangle and a triangle.
2. Average speed $=$ total distance $\div$ total time ($30$ s).

::solution
a) The acceleration is the gradient of the first part of the graph: $\dfrac{15}{6}=2.5$ m/s$^2$.

b) The distance is the area under the graph:
$$\frac12\times6\times15+20\times15+\frac12\times4\times15=45+300+30=375\ \text{m}.$$

c) The total time is $6+20+4=30$ s, so the average speed is $\dfrac{375}{30}=12.5$ m/s.

So a) $2.5$ m/s$^2$; b) $375$ m; c) $12.5$ m/s.

**Answer.** a) $2.5$ m/s$^2$; b) $375$ m; c) $12.5$ m/s.
:::

## Application exercises

:::exercise
A builder makes concrete by mixing cement, sand and gravel in the ratio $1:2:4$ by mass. The builder has $50$ kg of cement, $120$ kg of sand and $180$ kg of gravel. Work out the greatest mass of concrete mix the builder can make.

::hint
**What you need:** each material allows a certain number of "batches" of one part; the smallest of these decides.

**Steps:**
1. Find how many kilograms per part each material allows: $50\div1$, $120\div2$, $180\div4$.
2. The smallest value is the size of one part; the mix has $7$ parts.

::solution
One part of the mix is the mass of cement used. Each material limits the size of one part:
$$\text{cement: } 50\div1=50,\qquad \text{sand: } 120\div2=60,\qquad \text{gravel: } 180\div4=45.$$

The gravel runs out first, so one part can be at most $45$ kg. The mix then uses $45$ kg of cement, $90$ kg of sand and $180$ kg of gravel.

The total mass is $7\times45=315$ kg.

So the greatest mass of concrete mix is $315$ kg.

**Answer.** $315$ kg.
:::

:::exercise
Lan wants to save £5000 for $5$ years. Bank A pays $4\%$ simple interest per year. Bank B pays $3.6\%$ compound interest per year. Which bank gives more money after $5$ years, and by how much? Give your answer to the nearest penny.

::hint
**What you need:** simple interest adds the same amount every year; compound interest multiplies by $1.036$ every year.

**Steps:**
1. Bank A: $5000+5\times(4\%\text{ of }5000)$.
2. Bank B: $5000\times1.036^5$, then compare.

::solution
Bank A pays $4\%$ of £5000, that is £200, every year. After $5$ years Lan has
$$5000+5\times200=6000\ \text{pounds}.$$

Bank B multiplies the amount by $1.036$ each year, so after $5$ years Lan has
$$5000\times1.036^5=5967.175\ldots\approx5967.18\ \text{pounds}.$$

The difference is $6000-5967.18=32.82$ pounds.

So Bank A gives more, by £32.82. Over a longer time, compound interest would eventually overtake simple interest, but not within these $5$ years.

**Answer.** Bank A, by £32.82.
:::

:::exercise
A coach travels $210$ km at an average speed of $70$ km/h, and then $90$ km at an average speed of $45$ km/h.
a) Show that the average speed for the whole journey is $60$ km/h.
b) Explain why the answer is not $\dfrac{70+45}{2}=57.5$ km/h.

::hint
**What you need:** average speed $=$ total distance $\div$ total time.

**Steps:**
1. Find the time for each part: $210\div70$ and $90\div45$.
2. Divide the total distance by the total time.

::solution
a) The first part takes $210\div70=3$ hours and the second part takes $90\div45=2$ hours.

The total distance is $210+90=300$ km and the total time is $3+2=5$ hours, so the average speed is
$$\frac{300}{5}=60\ \text{km/h}.$$

b) The coach spends $3$ hours at $70$ km/h but only $2$ hours at $45$ km/h. The faster speed lasts longer, so it counts for more, and the simple mean of the two speeds gives them equal weight.

So the average speed is $60$ km/h.

**Answer.** a) $60$ km/h; b) the coach spends more time at the higher speed.
:::

:::exercise
A box weighing $840$ N rests on a floor. The face in contact with the floor is a rectangle $0.6$ m by $0.4$ m.
a) Work out the pressure on the floor.
b) The box is turned so that it rests on a face $0.4$ m by $0.35$ m. Work out the percentage increase in the pressure, correct to $1$ decimal place.

::hint
**What you need:** pressure $=\dfrac{\text{force}}{\text{area}}$; percentage change $=\dfrac{\text{change}}{\text{original}}\times100$.

**Steps:**
1. Work out both areas in m$^2$ and both pressures.
2. Compare the change with the original pressure.

::solution
a) The area is $0.6\times0.4=0.24$ m$^2$, so the pressure is
$$\frac{840}{0.24}=3500\ \text{N/m}^2.$$

b) The new area is $0.4\times0.35=0.14$ m$^2$, so the new pressure is $\dfrac{840}{0.14}=6000$ N/m$^2$.

The increase is $6000-3500=2500$ N/m$^2$, so the percentage increase is
$$\frac{2500}{3500}\times100=71.428\ldots\approx71.4\%.$$

So the pressure is $3500$ N/m$^2$ at first, and it rises by about $71.4\%$.

**Answer.** a) $3500$ N/m$^2$; b) $71.4\%$.
:::

:::exercise Challenge
$y$ is inversely proportional to the square of $x$. The value of $x$ is increased by $20\%$. Work out the percentage decrease in $y$, correct to $1$ decimal place.

::hint
**What you need:** $y=\dfrac{k}{x^2}$; an increase of $20\%$ multiplies $x$ by $1.2$.

**Steps:**
1. Replace $x$ by $1.2x$ in the formula.
2. Compare the new $y$ with the old $y$.

::solution
We write $y=\dfrac{k}{x^2}$. When $x$ is replaced by $1.2x$, the new value of $y$ is
$$\frac{k}{(1.2x)^2}=\frac{k}{1.44x^2}=\frac{1}{1.44}\times\frac{k}{x^2}.$$

So $y$ is multiplied by $\dfrac{1}{1.44}=0.6944\ldots$

The decrease is $1-0.6944\ldots=0.3055\ldots$, that is about $30.6\%$.

So $y$ decreases by about $30.6\%$. The constant $k$ was never needed: the answer depends only on the type of proportion.

**Answer.** About $30.6\%$.
:::

## Mini test

:::quiz
::mc NB
£84 is shared in the ratio $3:4$. The smaller share is
A. £12
B. £28
C. £36
D. £48
::key C
One part is $84\div7=12$, so the smaller share is $3\times12=36$. Option A is one part only; D is the larger share.

::mc TH
$y$ is inversely proportional to $x$. When $x=4$, $y=6$. When $x=8$, $y$ equals
A. $3$
B. $12$
C. $1.5$
D. $24$
::key A
$k=4\times6=24$ and $y=\dfrac{24}{8}=3$. Option B treats the proportion as direct; C uses $\dfrac{1}{x^2}$.

::mc TH
After an increase of $25\%$, the price of a game is £75. The price before the increase was
A. £93.75
B. £56.25
C. £50
D. £60
::key D
$75\div1.25=60$. Option B is $75\times0.75$, which takes $25\%$ of the new price instead of the old one.

::mc VD
A car worth £20 000 loses $10\%$ of its value each year. Its value after $3$ years is
A. £14 000
B. £14 580
C. £26 620
D. £16 200
::key B
$20000\times0.9^3=14580$. Option A subtracts £2000 each year; C uses $1.1$ instead of $0.9$; D is the value after $2$ years.

::tf TH TH NB VD
A car accelerates steadily from rest to $24$ m/s in $12$ seconds. Decide whether each statement is true or false.
a) The acceleration is $0.5$ m/s$^2$.
b) The car travels $144$ m in these $12$ seconds.
c) $24$ m/s is the same as $86.4$ km/h.
d) The speed after $5$ seconds is $12$ m/s.
::key F T T F
a) False: $\dfrac{24}{12}=2$ m/s$^2$; $0.5$ is the fraction upside down. b) True: the area is $\dfrac12\times12\times24=144$. c) True: $24\times3.6=86.4$. d) False: $2\times5=10$ m/s.

::sa TH
$y$ is directly proportional to $x^2$. When $x=3$, $y=18$. Find $y$ when $x=5$.
::key 50
$k=\dfrac{18}{9}=2$, so $y=2\times25=50$.

::sa VD
A price is increased by $20\%$ and then the new price is decreased by $20\%$. By what percentage is the final price lower than the original price?
::key 4
The overall multiplier is $1.2\times0.8=0.96$, so the final price is $4\%$ lower than the original.
:::
