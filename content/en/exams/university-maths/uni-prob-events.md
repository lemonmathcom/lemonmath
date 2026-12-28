---
title: Events and probability
description: Random experiments and events, operations on events, the classical, statistical and geometric definitions of probability, the addition rule and complements.
minutes: 50
---

:::goals
- Describe a random experiment and its sample space, and express events using sums, products and complements.
- Compute classical probabilities, using combinations, arrangements and permutations with confidence.
- Use geometric probability when the outcomes form a continuum of equally likely points.
- Apply the addition rule and the "go through the complement" trick to shorten solutions.
:::

At school you met probability through dice and drawing cards. The university Probability and Statistics course starts from there but aims higher: to build a precise language for uncertainty, strong enough for quality control, insurance, medicine and artificial intelligence. This first lesson lays the foundation for the whole course, so take your time over each idea.

The good news is that most of the computational skills here you already have. What is new is the point of view: an event is a set, and operations on events are operations on sets. Once that view feels natural, problems that look tangled become surprisingly tidy.

:::note This lesson in the syllabus
Matches chapter 1 (random events and the calculus of probability) of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Experiments, events and operations

A **random experiment** is an experiment or observation whose result we cannot know in advance, such as rolling a die or testing a product. The set of all possible outcomes is the **sample space**, written $\Omega$. Every subset of $\Omega$ is an **event**.

Two events are special: the **certain** event $\Omega$ (it always happens) and the **impossible** event $\varnothing$ (it never happens). From given events we build new ones with three operations:

- The **sum** $A+B$ (or $A\cup B$): happens when at least one of the two happens.
- The **product** $AB$ (or $A\cap B$): happens when both happen.
- The **complement** $\overline{A}$: happens exactly when $A$ does not.

Two events are **mutually exclusive** if they cannot happen together, that is $AB=\varnothing$. A family of events $A_1,\dots,A_n$ is a **partition** (a complete system) if they are pairwise exclusive and their sum is $\Omega$, so that each trial produces exactly one event of the family. This idea will be the key to Bayes' formula in the next lesson.

De Morgan's laws from the lesson on sets still hold here: $\overline{A+B}=\overline{A}\,\overline{B}$ and $\overline{AB}=\overline{A}+\overline{B}$. In words: "none of them happens" is the negation of "at least one happens".

:::example Expressing events through operations
A marksman fires three shots at a target. Let $A_i$ be the event "shot $i$ hits", $i=1, 2, 3$. Express the events $B$ "at least one shot hits", $C$ "no shot hits", and $D$ "exactly one shot hits".

**Solution.** "At least one hits" means shot one hits, or shot two hits, or shot three hits:
$$B=A_1+A_2+A_3.$$
"No shot hits" means all three miss, which is also the complement of $B$:
$$C=\overline{A_1}\,\overline{A_2}\,\overline{A_3}=\overline{B}.$$
"Exactly one hits" happens in three mutually exclusive ways, depending on which shot hits:
$$D=A_1\overline{A_2}\,\overline{A_3}+\overline{A_1}A_2\overline{A_3}+\overline{A_1}\,\overline{A_2}A_3.$$
So all three events are written in terms of $A_1$, $A_2$, $A_3$. Writing $D$ as a sum of exclusive events will pay off, because the probability of an exclusive sum is the sum of the probabilities.
:::

## Three ways to define probability

The probability of an event $A$, written $P(A)$, is a number in $[0, 1]$ measuring how likely $A$ is. Depending on the situation, we compute it in one of three ways.

**The classical definition.** If $\Omega$ has $n$ **equally likely** outcomes, of which $m$ make $A$ happen, then
$$P(A)=\frac{m}{n}=\frac{\text{number of outcomes favourable to }A}{\text{number of possible outcomes}}.$$
The condition "equally likely" matters. When two coins are tossed, the three results "two heads", "two tails", "one of each" are not equally likely, because the last happens in two ways.

**The statistical definition.** Repeat the experiment $n$ times; if $A$ happens $m$ times, the relative frequency $\frac mn$ settles around a number as $n$ grows, and that number is taken as $P(A)$. This is how insurers estimate accident rates and hospitals estimate complication rates.

**The geometric definition.** When the outcome is a point falling at random in a region $\Omega$ (a segment, a plane region, a solid) with every position equally likely, we measure by length, area or volume:
$$P(A)=\frac{\operatorname{measure}(A)}{\operatorname{measure}(\Omega)}.$$

However it is computed, probability satisfies Kolmogorov's three axioms: $P(A)\geq0$; $P(\Omega)=1$; and if $A$ and $B$ are exclusive then $P(A+B)=P(A)+P(B)$. Every formula in the course follows from these three.

:::example Classical probability with combinations
A box holds $10$ products, $3$ of them defective. Three products are drawn at random. Find the probability of exactly one defective among the three, and the probability of at least one defective.

**Solution.** Each choice of $3$ products (order ignored) is one outcome, and the outcomes are equally likely. There are $C_{10}^3=120$ possible outcomes.

Exactly one defective: choose $1$ of the $3$ defectives and $2$ of the $7$ good products, $C_3^1C_7^2=3\cdot21=63$ ways. Hence
$$P(\text{exactly one defective})=\frac{63}{120}=\frac{21}{40}=0.525.$$
At least one defective: go through the complement "no defective", which has $C_7^3=35$ ways:
$$P(\text{at least one defective})=1-\frac{35}{120}=\frac{17}{24}\approx0.708.$$
So the two probabilities are $0.525$ and about $0.708$. Notice that computing "at least one" directly means adding three cases (one, two, three defectives), while the complement needs a single subtraction.
:::

:::example Two friends meeting
Two friends agree to meet at the library between $12$ and $1$ pm. Each arrives at a random moment in that hour and waits $15$ minutes for the other before leaving. Find the probability that they meet.

**Solution.** Let $x$ and $y$ (minutes after noon) be the arrival times. The sample space is the square $[0, 60]\times[0, 60]$, of area $3600$. They meet when $|x-y|\leq15$, that is, when the point $(x,y)$ lies in the band between the lines $y=x-15$ and $y=x+15$.

The region where they miss each other is two isosceles right triangles in the corners, each with legs $45$, total area $2\cdot\frac12\cdot45^2=2025$. Hence
$$P=\frac{3600-2025}{3600}=1-\left(\frac{45}{60}\right)^2=\frac{7}{16}\approx0.44.$$
So they meet with probability $\frac7{16}$, less than a half. To meet with probability above $0.75$ they must be more patient: waiting $30$ minutes gives $1-\frac14=\frac34$.
:::

:::graph The sample space is a square; the shaded band is the pairs of arrival times at which the friends meet
alt: A square of side 60 with a shaded band between the lines y = x − 15 and y = x + 15; the two unshaded triangles in the top left and bottom right corners are the cases where they miss each other
x: -5..65
y: -5..65
plot: x+15 ; 0..45
plot: x-15 ; 15..60
fill: x+15 ; 0 ; 0..15
fill: x+15 ; x-15 ; 15..45
fill: 60 ; x-15 ; 45..60
segment: (0, 0) (60, 0)
segment: (60, 0) (60, 60)
segment: (60, 60) (0, 60)
segment: (0, 60) (0, 0)
:::

## The addition rule and complements

For any two events, the overlap $AB$ is counted twice when we add $P(A)$ and $P(B)$, so it must be subtracted once:
$$P(A+B)=P(A)+P(B)-P(AB).$$
For three events, the inclusion–exclusion formula is
$$P(A+B+C)=P(A)+P(B)+P(C)-P(AB)-P(BC)-P(CA)+P(ABC).$$
When the events are exclusive, every product is $\varnothing$ and only the sum remains.

The most important consequence is the complement rule:
$$P\left(\overline{A}\right)=1-P(A).$$
Whenever a question says "at least one", "two of them coincide" or "not all", think of the complement at once. The complement of "at least one" is "none", and the latter is usually far easier to count.

:::example The addition rule in a class
A class has $50$ students: $20$ are good at English, $15$ are good at French, and $8$ are good at both. A student is chosen at random. Find the probability that the student is good at at least one of the languages, and the probability that they are good at English only.

**Solution.** Let $A$ and $F$ be "good at English" and "good at French". Then $P(A)=\frac{20}{50}$, $P(F)=\frac{15}{50}$, $P(AF)=\frac8{50}$. By the addition rule,
$$P(A+F)=\frac{20+15-8}{50}=\frac{27}{50}=0.54.$$
"English only" is $A\overline{F}$, and $A=A\overline{F}+AF$ is an exclusive sum, so
$$P\left(A\overline{F}\right)=P(A)-P(AF)=\frac{20-8}{50}=0.24.$$
The two probabilities are $0.54$ and $0.24$. A Venn diagram of two overlapping circles gives a quick check: $12$ students are good at English only, $8$ at both, $7$ at French only, and $23$ at neither.
:::

:::example The birthday problem
In a group of $23$ people, what is the probability that at least two share a birthday? Assume a year of $365$ days and that each birthday is random and equally likely.

**Solution.** The complement is "the $23$ people have $23$ different birthdays". There are $365^{23}$ ways to assign birthdays and $365\cdot364\cdots343$ ways with all different. Hence
$$P(\text{two share a birthday})=1-\frac{365\cdot364\cdots343}{365^{23}}\approx1-0.493=0.507.$$
So just $23$ people already make a shared birthday more likely than not. Many people find this surprising, because they think of "sharing my birthday" (which is rare), while the question is about **any** of the $253$ possible pairs.
:::

## Common exam question types

A classical probability question is almost always the first question on a Probability and Statistics exam. Most of the marks are in counting correctly, so before computing ask yourself: are the outcomes equally likely, does order matter, is there replacement?

| Type | How to spot it | What to do |
|---|---|---|
| Expressing events | "express in terms of $A_1,\dots,A_n$" | "at least one" is a sum; "all" is a product; "exactly $k$" is a sum of exclusive products |
| Drawing without replacement, order ignored | "choose $k$ products at random" | count with combinations $C_n^k$ |
| Arrangements, order matters | "seat in a row", "assign", codes | count with permutations, arrangements or the multiplication rule |
| "At least one", "a coincidence" | a hidden negative | go through the complement |
| Geometric probability | random times or positions on a segment or region | draw $\Omega$ and the favourable region, take the ratio of lengths or areas |
| Overlapping events | "good at this or that" | addition rule, Venn diagram |

:::example Seating (exam style)
Five people $A$, $B$, $C$, $D$, $E$ are seated at random on a bench with $5$ places. Find the probability that $A$ and $B$ sit next to each other.

**Solution.** There are $5!=120$ equally likely seatings. To count those with $A$ and $B$ together, "glue" $A$ and $B$ into a block: the block with $C$, $D$, $E$ makes $4$ objects, arranged in $4!$ ways; inside the block, $A$ and $B$ can swap in $2$ ways. That gives $2\cdot4!=48$ favourable seatings, and
$$P=\frac{48}{120}=\frac25=0.4.$$
A shorter view: look only at the places of $A$ and $B$. There are $C_5^2=10$ pairs of places, of which $4$ are adjacent, so $P=\frac4{10}$. Two methods agreeing is a good sign.
:::

:::example Sampling to accept a batch (exam style)
A batch of $100$ products contains $5$ defectives. The buyer tests $10$ products at random and accepts the batch if none is defective. Find the probability that the batch is accepted.

**Solution.** There are $C_{100}^{10}$ ways to choose $10$ products. The batch is accepted when all $10$ are good, in $C_{95}^{10}$ ways. Hence
$$P=\frac{C_{95}^{10}}{C_{100}^{10}}=\frac{95\cdot94\cdots86}{100\cdot99\cdots91}\approx0.584.$$
So even though the batch is $5\%$ defective, it is accepted with probability close to $58\%$. This shows that testing $10$ products is too few to catch a poor batch; real quality-control plans are designed with exactly this kind of calculation.
:::

## Key terms

:::terms
- random experiment | phép thử
- sample space | không gian mẫu
- event | biến cố
- complementary event | biến cố đối
- mutually exclusive | xung khắc
- partition (complete system of events) | hệ đầy đủ
- equally likely | đồng khả năng
- geometric probability | xác suất hình học
- addition rule | công thức cộng
- inclusion–exclusion | bao hàm và loại trừ
:::

## Summary

- An event is a subset of the sample space; sum, product and complement correspond to union, intersection and complement of sets.
- Classical: $P(A)=\frac mn$ for equally likely outcomes; geometric: a ratio of lengths, areas or volumes.
- Addition rule: $P(A+B)=P(A)+P(B)-P(AB)$; for exclusive events only the sum remains.
- Complements: $P\left(\overline{A}\right)=1-P(A)$, the first thing to try for "at least one".

## Practice

For each problem, write down the sample space and check whether the outcomes are equally likely before you count. That habit alone avoids most mistakes.

:::exercise
Three students sit the same exam. Let $A_i$ be the event "student $i$ passes". Express the events: "only student one passes", "exactly two students pass", "at most one student passes".

::hint
**What you need:** "and" is a product, "or" (exclusive) is a sum, "not" is a complement.

**Steps:**
1. "Only student one passes" means one passes, two fails, three fails.
2. "Exactly two" has three possibilities depending on who fails; "at most one" is "nobody passes" or "exactly one".

::solution
Only student one passes: $A_1\overline{A_2}\,\overline{A_3}$.

Exactly two pass: $A_1A_2\overline{A_3}+A_1\overline{A_2}A_3+\overline{A_1}A_2A_3$.

At most one passes: $\overline{A_1}\,\overline{A_2}\,\overline{A_3}+A_1\overline{A_2}\,\overline{A_3}+\overline{A_1}A_2\overline{A_3}+\overline{A_1}\,\overline{A_2}A_3$. More compactly, it is the complement of "at least two pass", that is $\overline{A_1A_2+A_2A_3+A_3A_1}$.

**Answer.** As above.
:::

:::exercise
Two fair dice are rolled. Find the probability that the total is $8$, and the probability that the two faces differ.

::hint
**What you need:** the sample space has $36$ equally likely ordered pairs.

**Steps:**
1. List the pairs with total $8$.
2. For "differ", use the complement "the faces are equal".

::solution
The pairs with total $8$ are $(2, 6)$, $(3, 5)$, $(4, 4)$, $(5, 3)$, $(6, 2)$, five pairs, so $P=\frac5{36}$.

Equal faces occur in $6$ pairs, so $P(\text{differ})=1-\frac6{36}=\frac56$.

**Answer.** $\dfrac5{36}$ and $\dfrac56$.
:::

:::exercise
A box has $6$ red and $4$ blue balls. Three balls are drawn at random. Find the probability of $2$ red and $1$ blue.

::hint
**What you need:** without replacement and order ignored: use combinations.

**Steps:**
1. Possible outcomes: $C_{10}^3$.
2. Favourable outcomes: $C_6^2\cdot C_4^1$.

::solution
$$P=\frac{C_6^2C_4^1}{C_{10}^3}=\frac{15\cdot4}{120}=\frac12.$$

**Answer.** $\dfrac12$.
:::

:::exercise
A PIN consists of $4$ digits (each from $0$ to $9$, repetition allowed). A PIN is chosen at random. Find the probability that its four digits are all different.

::hint
**What you need:** the multiplication rule; order matters.

**Steps:**
1. Possible PINs: $10^4$.
2. PINs with four different digits: the arrangements $A_{10}^4$.

::solution
$$P=\frac{A_{10}^4}{10^4}=\frac{10\cdot9\cdot8\cdot7}{10000}=0.504.$$
So nearly half of all PINs repeat a digit.

**Answer.** $0.504$.
:::

:::exercise
Given $P(A)=0.5$, $P(B)=0.4$ and $P(AB)=0.2$, find $P(A+B)$, $P\left(A\overline{B}\right)$ and $P\left(\overline{A}\,\overline{B}\right)$.

::hint
**What you need:** the addition rule; $A=A\overline{B}+AB$; De Morgan's law.

**Steps:**
1. Use the addition rule for $P(A+B)$.
2. $\overline{A}\,\overline{B}=\overline{A+B}$.

::solution
$P(A+B)=0.5+0.4-0.2=0.7$.

$P\left(A\overline{B}\right)=P(A)-P(AB)=0.3$.

$P\left(\overline{A}\,\overline{B}\right)=P\left(\overline{A+B}\right)=1-0.7=0.3$.

**Answer.** $0.7$; $0.3$; $0.3$.
:::

:::exercise
A point is chosen at random in a square of side $2$. Find the probability that it lies less than $1$ from the centre of the square.

::hint
**What you need:** geometric probability is a ratio of areas.

**Steps:**
1. The favourable region is the disc of radius $1$ inscribed in the square.
2. Divide the area of the disc by the area of the square.

::solution
The disc centred at the centre of the square with radius $1$ lies entirely inside the square. Hence
$$P=\frac{\pi\cdot1^2}{2^2}=\frac\pi4\approx0.785.$$
This is the idea behind the Monte Carlo estimate of $\pi$: scatter many random points and count the fraction landing in the disc.

**Answer.** $\dfrac\pi4$.
:::

:::exercise
Four friends each bring a present, put them in one bag, and each draws one at random. Find the probability that nobody draws their own present.

::hint
**What you need:** there are $4!$ equally likely draws; count the permutations with no fixed point.

**Steps:**
1. Split by person one: they draw someone else's present (three possibilities).
2. For each possibility, count the ways for the other three.

::solution
Suppose person $1$ draws person $2$'s present (the other two cases are similar). If person $2$ draws person $1$'s present, persons $3$ and $4$ must swap: $1$ way. If person $2$ draws the present of person $3$ or $4$, each case leaves exactly $1$ valid way: $2$ ways. So there are $3$ ways for each choice of person $1$, a total of $3\cdot3=9$. Hence
$$P=\frac9{24}=\frac38=0.375.$$
As the number of people grows, this probability tends to $\frac1e\approx0.368$, a beautiful and surprising result.

**Answer.** $\dfrac38$.
:::

:::exercise
Two different numbers are chosen at random from $1$ to $20$. Find the probability that their product is even.

::hint
**What you need:** the product is even when at least one factor is even; use the complement.

**Steps:**
1. The complement: both numbers are odd.
2. There are $10$ odd numbers from $1$ to $20$.

::solution
$$P=1-\frac{C_{10}^2}{C_{20}^2}=1-\frac{45}{190}=\frac{145}{190}=\frac{29}{38}\approx0.763.$$

**Answer.** $\dfrac{29}{38}$.
:::

:::exercise Applied
Vietnam's Mega 6/45 lottery asks players to choose $6$ different numbers from $1$ to $45$; the jackpot goes to a ticket matching all $6$ numbers drawn. Find the probability of winning the jackpot with one ticket. If you buy one ticket for each of the $3$ draws a week, how many years would it take on average to win once?

::hint
**What you need:** there are $C_{45}^6$ sets of $6$ numbers; exactly one wins.

**Steps:**
1. Compute $C_{45}^6$.
2. About $3\cdot52=156$ tickets a year; divide to get the number of years.

::solution
$C_{45}^6=8\,145\,060$, so the probability of winning with one ticket is $\dfrac{1}{8\,145\,060}\approx1.2\cdot10^{-7}$.

Buying about $156$ tickets a year, you would need on average $\frac{8\,145\,060}{156}\approx52\,200$ years to win once. The lottery is entertainment, not a way to get rich.

**Answer.** $\dfrac{1}{8\,145\,060}$; about $52$ thousand years.
:::

:::exercise Challenge
A stick of length $1$ is broken at two points chosen at random (independently and uniformly along the stick). Find the probability that the three pieces can form a triangle.

::hint
**What you need:** geometric probability on the square $[0, 1]^2$; three pieces form a triangle when each is shorter than $\frac12$.

**Steps:**
1. Call the break points $x$ and $y$; for $x<y$ the pieces are $x$, $y-x$, $1-y$.
2. Draw the region $x<\frac12$, $y-x<\frac12$, $y>\frac12$ inside the triangle $x<y$.

::solution
The sample space is the unit square. Take the half $x<y$ (area $\frac12$). The triangle conditions are $x<\frac12$, $y>\frac12$, $y-x<\frac12$. This region is the triangle with vertices $\left(0,\frac12\right)$, $\left(\frac12,\frac12\right)$, $\left(\frac12, 1\right)$, of area $\frac18$. The half $x>y$ is symmetric. Hence
$$P=\frac{2\cdot\frac18}{1}=\frac14.$$

**Answer.** $\dfrac14$.
:::

## Mini test

:::quiz
::mc NB
Two events $A$ and $B$ are mutually exclusive when
A. $A+B=\Omega$.
B. $AB=\varnothing$.
C. $P(A)=P(B)$.
D. $P(AB)=P(A)P(B)$.
::key B
Exclusive means they cannot happen together, so their product is the impossible event.

::mc TH
A fair coin is tossed three times. The probability of at least one head is
A. $\dfrac12$.
B. $\dfrac38$.
C. $\dfrac78$.
D. $\dfrac34$.
::key C
The complement is "three tails", with probability $\frac18$, so the answer is $1-\frac18=\frac78$.

::mc TH
Given $P(A)=0.6$, $P(B)=0.5$, $P(A+B)=0.8$, the value of $P(AB)$ is
A. $0.3$.
B. $0.1$.
C. $0.2$.
D. $0.4$.
::key A
$P(AB)=P(A)+P(B)-P(A+B)=0.6+0.5-0.8=0.3$.

::mc VD
A group has $4$ men and $3$ women. Two people are chosen at random. The probability of $1$ man and $1$ woman is
A. $\dfrac{12}{49}$.
B. $\dfrac27$.
C. $\dfrac37$.
D. $\dfrac47$.
::key D
$\frac{C_4^1C_3^1}{C_7^2}=\frac{12}{21}=\frac47$.

::tf NB TH TH VD
A box has $5$ cards numbered $1$ to $5$. Two cards are drawn at random. Decide whether each statement is true or false:
a) The sample space has $10$ equally likely outcomes.
b) The probability that the sum of the two numbers is even is $\dfrac25$.
c) The probability of drawing card $5$ is $\dfrac15$.
d) The probability that the two numbers are consecutive is $\dfrac25$.
::key T T F T
a) True: $C_5^2=10$. b) True: the sum is even when both have the same parity, $C_3^2+C_2^2=4$ ways, $P=\frac4{10}$. c) False: $4$ pairs contain card $5$, so $P=\frac4{10}=\frac25$. d) True: there are $4$ consecutive pairs.

::sa TH
A class has $40$ students, $25$ of whom hold a motorbike licence. Two students are chosen at random. Find the probability that both hold a licence (to two decimal places).
::key 0.38
$\frac{C_{25}^2}{C_{40}^2}=\frac{300}{780}\approx0.38$.

::sa VD
A real number $x$ is chosen at random in $[0, 3]$. Find the probability that $x^2-3x+2<0$ (to two decimal places).
::key 0.33
$x^2-3x+2<0\iff1<x<2$, of length $1$, so $P=\frac13\approx0.33$.
:::
