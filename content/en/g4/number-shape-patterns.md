---
title: Number and shape patterns (extension)
description: Make number and shape patterns from a rule, spot features the rule does not mention, and compare two patterns side by side.
minutes: 25
---

:::goals
- Write the terms of a number pattern or a shape pattern from a given rule.
- Notice features of a pattern that the rule does not state, and explain why they happen.
- Find a shape far along a repeating pattern without drawing every shape.
- Put two patterns side by side as pairs and describe how the paired terms are related.
:::

Hoa is threading a bracelet: one red bead, two blue beads, one red bead, two blue beads, and so on. She stops for a moment and wonders what colour the 20th bead will be. Does she have to thread all twenty beads to find out, or is there a quicker way?

Patterns like this are taught in many countries' curricula, for example in the United States, and they are a useful extra step after your work on odd and even numbers. A pattern follows a rule. Once you understand the rule well, you can predict what comes next, and sometimes much further ahead.

## Let's explore

Take the rule "start at $1$ and add $3$ each time". Following the rule, we get:
$$1,\ 4,\ 7,\ 10,\ 13,\ 16,\ \ldots$$

Now look closely at the numbers: odd, even, odd, even, odd, even. The rule only said "add $3$". It never said anything about odd and even numbers. So where does this alternating come from?

Think about what adding $3$ does. An odd number plus an odd number gives an even number, for example $1+3=4$. An even number plus an odd number gives an odd number, for example $4+3=7$. Because $3$ is odd, every step flips the term from odd to even or from even to odd. So the pattern must keep alternating for ever.

:::definition Pattern, rule and term
A **pattern** is a list of numbers or shapes made by following a **rule**. Each number or shape in the list is called a **term**. The rule says how to start and how to get each term from the one before it.
:::

A feature like "odd, even, odd, even" is hidden inside the rule. Finding such features, and explaining them, is what turns a list of numbers into real mathematics. Whenever you spot a feature, ask yourself: why does it happen, and will it always happen?

## Examples

We start by writing a pattern from its rule and looking for a hidden feature.

:::example Writing a number pattern
Write the first $6$ terms of the pattern "start at $5$ and add $4$ each time". What do you notice about the terms?

**Solution.** We start at $5$ and add $4$ each time:
$$5,\ 9,\ 13,\ 17,\ 21,\ 25.$$
Every term is odd. The reason is that $5$ is odd, and adding the even number $4$ never changes an odd number into an even one.

So the first $6$ terms are $5$, $9$, $13$, $17$, $21$, $25$, and they are all odd.
:::

A shape pattern can repeat, like Hoa's bracelet. Here the rule is a group of shapes that is used again and again.

:::diagram A repeating pattern: triangle, square, circle
alt: Six shapes in a row numbered 1 to 6: triangle, square, circle, triangle, square, circle
point T0a -0.8,0 ""
point T0b 0.8,0 ""
point T0c 0.0,1.4 ""
polygon T0a T0b T0c
label 0.0,-0.55 "1"
point S1a 1.7,0 ""
point S1b 3.1,0 ""
point S1c 3.1,1.4 ""
point S1d 1.7,1.4 ""
polygon S1a S1b S1c S1d
label 2.4,-0.55 "2"
point C2 4.8,0.7 ""
circle C2 0.7
label 4.8,-0.55 "3"
point T3a 6.4,0 ""
point T3b 8.0,0 ""
point T3c 7.2,1.4 ""
polygon T3a T3b T3c
label 7.2,-0.55 "4"
point S4a 8.9,0 ""
point S4b 10.3,0 ""
point S4c 10.3,1.4 ""
point S4d 8.9,1.4 ""
polygon S4a S4b S4c S4d
label 9.6,-0.55 "5"
point C5 12.0,0.7 ""
circle C5 0.7
label 12.0,-0.55 "6"
:::

:::example The 20th shape
The pattern above repeats the group triangle, square, circle. What is the 20th shape?

**Solution.** Each group has $3$ shapes. We divide $20$ by $3$ to see how many whole groups fit:
$$20=3\times6+2.$$
So the first $6$ groups use $18$ shapes, and the 20th shape is the 2nd shape of the next group. The 2nd shape of each group is the square.

So the 20th shape is a square.
:::

Some shape patterns grow instead of repeating. Then we count something in each figure, and the counts make a number pattern.

:::diagram A growing pattern of matchstick squares
alt: Three figures made of matchsticks: figure 1 is one square, figure 2 is two squares in a row, figure 3 is three squares in a row
point P100 0,0 ""
point P101 0,1 ""
point P110 1,0 ""
point P111 1,1 ""
segment P100 P110
segment P101 P111
segment P100 P101
segment P110 P111
label 0.5,-0.5 "Figure 1"
point P200 2.5,0 ""
point P201 2.5,1 ""
point P210 3.5,0 ""
point P211 3.5,1 ""
point P220 4.5,0 ""
point P221 4.5,1 ""
segment P200 P210
segment P201 P211
segment P210 P220
segment P211 P221
segment P200 P201
segment P210 P211
segment P220 P221
label 3.5,-0.5 "Figure 2"
point P300 6.0,0 ""
point P301 6.0,1 ""
point P310 7.0,0 ""
point P311 7.0,1 ""
point P320 8.0,0 ""
point P321 8.0,1 ""
point P330 9.0,0 ""
point P331 9.0,1 ""
segment P300 P310
segment P301 P311
segment P310 P320
segment P311 P321
segment P320 P330
segment P321 P331
segment P300 P301
segment P310 P311
segment P320 P321
segment P330 P331
label 7.5,-0.5 "Figure 3"
:::

:::example Matchstick squares
Figure 1 uses $4$ matchsticks, figure 2 uses $7$ and figure 3 uses $10$. How many matchsticks does figure 6 use?

**Solution.** Each new square shares one side with the square before it, so it needs only $3$ more matchsticks. The rule is "start at $4$ and add $3$ each time":
$$4,\ 7,\ 10,\ 13,\ 16,\ 19.$$
So figure 6 uses $19$ matchsticks.

**Check.** Figure 6 has $6$ squares. Counting $6$ top sides, $6$ bottom sides and $7$ upright sides gives $6+6+7=19$ matchsticks.
:::

Two rules can also run side by side. Then we read the terms in pairs and look for a link between them.

:::example Two sticker collections
Each day, An gets $3$ stickers and Binh gets $6$ stickers. Both start with $0$ stickers. Compare their totals over the first $5$ days.

**Solution.**

*Understand.* An's totals follow the rule "start at $0$, add $3$". Binh's follow "start at $0$, add $6$". We compare the two totals day by day.

*Plan.* Write both patterns in a table, one pair of terms for each day.

*Solve.*

| Day | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| An | $0$ | $3$ | $6$ | $9$ | $12$ | $15$ |
| Binh | $0$ | $6$ | $12$ | $18$ | $24$ | $30$ |

The pairs are $(0, 0)$, $(3, 6)$, $(6, 12)$, $(9, 18)$, $(12, 24)$, $(15, 30)$. In every pair, Binh's number is $2$ times An's number.

*Look back.* Why is it always double? Both start at $0$, and every day Binh adds $6$, which is $2$ times the $3$ that An adds. So Binh's total stays twice An's total for as long as the rules continue.

So on every day, Binh has twice as many stickers as An.
:::

:::warning Mistakes to watch out for
- **Mixing up the term number and the term.** **Incorrect** "In $5, 9, 13, \ldots$ the 3rd term is $3$." **Why?** "3rd" only tells you the position in the list. **Correction** the 3rd term is $13$.
- **Adding the step once too often.** **Incorrect** "start at $1$, add $3$": the 5th term is $1+3\times5=16$. **Why?** From the 1st term to the 5th term there are only $4$ steps. **Correction** $1+3\times4=13$.
- **Remainder $0$ in a repeating pattern.** For triangle, square, circle, the 18th shape is $18=3\times6$, so it ends a whole group: it is a circle, not a triangle.
:::

## Key terms

:::terms
- pattern | dãy (số hoặc hình) có quy luật
- rule | quy luật
- term | số hạng
- repeating pattern | dãy lặp lại
- growing pattern | dãy tăng dần
- odd number | số lẻ
- even number | số chẵn
- pair | cặp
- feature | đặc điểm
- remainder | số dư
:::

## Summary

- A rule tells you where a pattern starts and how to get each term from the one before.
- A pattern can have features that the rule does not mention, such as "odd, even, odd, even"; always look for the reason.
- In a repeating pattern, divide the position by the size of the group; the remainder tells you which shape it is.
- A growing shape pattern gives a number pattern when you count something in each figure.
- Two patterns side by side make pairs; look for a link such as "the second is $2$ times the first".

Back to Hoa's bracelet: the group red, blue, blue has $3$ beads, and $20=3\times6+2$, so the 20th bead is the 2nd of a group, which is blue. A good rule lets you see far ahead without doing every step.

## Practice

Give each question an honest try before you open the solution; writing out the first few terms yourself is often where the idea clicks.

:::exercise
Write the first $6$ terms of the pattern "start at $2$ and add $5$ each time". Describe a feature of the terms that the rule does not mention.

::hint
**What you need:** an even number plus an odd number is odd; an odd number plus an odd number is even.

**Steps:**
1. Start at $2$ and keep adding $5$.
2. Look at whether each term is odd or even.

::solution
We start at $2$ and add $5$ each time:
$$2,\ 7,\ 12,\ 17,\ 22,\ 27.$$

The terms go even, odd, even, odd, and so on. This happens because $5$ is odd, so each step changes an even number into an odd one and an odd number into an even one.

So the first $6$ terms are $2$, $7$, $12$, $17$, $22$, $27$, and they alternate between even and odd.

**Answer.** $2, 7, 12, 17, 22, 27$; even and odd alternate.
:::

:::exercise
Write the first $6$ terms of the pattern "start at $10$ and add $10$ each time". What do all the terms have in common?

::hint
**What you need:** adding $10$ changes the tens digit and leaves the ones digit the same.

**Steps:**
1. Write the terms.
2. Look at the ones digit of each term.

::solution
We start at $10$ and add $10$ each time:
$$10,\ 20,\ 30,\ 40,\ 50,\ 60.$$

Every term has $0$ as its ones digit. This is because $10$ ends in $0$, and adding $10$ never changes the ones digit. So all the terms are even.

So the first $6$ terms are $10$, $20$, $30$, $40$, $50$, $60$, and they all end in $0$.

**Answer.** $10, 20, 30, 40, 50, 60$; all end in $0$ (all are even).
:::

:::exercise
Find the rule of the pattern $3, 7, 11, 15, \ldots$ and write the next two terms.

::hint
**What you need:** the rule says where the pattern starts and what is added each time.

**Steps:**
1. Subtract each term from the next one.
2. Keep adding that number.

::solution
We look at the differences between neighbouring terms:
$$7-3=4,\quad 11-7=4,\quad 15-11=4.$$

So the rule is "start at $3$ and add $4$ each time". The next two terms are:
$$15+4=19,\qquad 19+4=23.$$

So the rule is "start at $3$, add $4$", and the next two terms are $19$ and $23$.

**Answer.** start at $3$, add $4$; next terms $19$ and $23$.
:::

:::exercise
A repeating pattern goes star, dot, dot, star, dot, dot, and so on.
a) What is the 14th shape?
b) How many stars are there among the first $12$ shapes?

::hint
**What you need:** the group star, dot, dot has $3$ shapes; the remainder after dividing by $3$ gives the place in the group.

**Steps:**
1. Write $14$ as $3\times\ldots+\ldots$.
2. Count how many whole groups make $12$ shapes.

::solution
Each group is star, dot, dot, so it has $3$ shapes.

a) We have $14=3\times4+2$. The first $4$ groups use $12$ shapes, so the 14th shape is the 2nd shape of the next group, which is a dot.

b) We have $12=3\times4$, so the first $12$ shapes make exactly $4$ groups. Each group has $1$ star, so there are $4$ stars.

So the 14th shape is a dot, and there are $4$ stars among the first $12$ shapes.

**Answer.** a) a dot; b) $4$ stars.
:::

:::exercise
Triangles are made from matchsticks in a row. One triangle uses $3$ matchsticks, two triangles use $5$, and three triangles use $7$. How many matchsticks do $8$ triangles use?

::hint
**What you need:** each new triangle shares one side with the one before.

**Steps:**
1. Find what is added each time.
2. Keep adding until you reach $8$ triangles.

::solution
Solution

Each new triangle shares one side with the triangle before it, so it needs $2$ more matchsticks. The rule is "start at $3$ and add $2$ each time":
$$3,\ 5,\ 7,\ 9,\ 11,\ 13,\ 15,\ 17.$$

The 8th term is $17$, so $8$ triangles use $17$ matchsticks.

**Check.** From $1$ triangle to $8$ triangles there are $7$ steps: $3+2\times7=17$.

So $8$ triangles use $17$ matchsticks.

**Answer.** $17$ matchsticks.
:::

:::exercise
Each day, Ha reads $2$ pages of an English book and Minh reads $8$ pages. Both start at $0$ pages.
a) Write their totals for days $0$ to $4$ as pairs (Ha, Minh).
b) How is Minh's total related to Ha's total?

::hint
**What you need:** write both patterns, then compare the numbers in each pair.

**Steps:**
1. Ha: start at $0$, add $2$. Minh: start at $0$, add $8$.
2. Divide Minh's number by Ha's number in a few pairs.

::solution
a) Ha's totals follow "start at $0$, add $2$": $0, 2, 4, 6, 8$. Minh's totals follow "start at $0$, add $8$": $0, 8, 16, 24, 32$. The pairs are:
$$(0, 0),\ (2, 8),\ (4, 16),\ (6, 24),\ (8, 32).$$

b) We have $8=4\times2$, $16=4\times4$, $24=4\times6$ and $32=4\times8$. This happens because both start at $0$ and Minh adds $8$ pages a day, which is $4$ times the $2$ pages Ha adds.

So in every pair, Minh's total is $4$ times Ha's total.

**Answer.** a) $(0, 0), (2, 8), (4, 16), (6, 24), (8, 32)$; b) Minh's total is $4$ times Ha's.
:::

:::exercise
Think back to [odd and even numbers](lesson:odd-and-even-numbers). The pattern "start at $1$ and add $2$ each time" goes $1, 3, 5, \ldots$
a) Find the 10th term.
b) Is $50$ a term of this pattern? Explain.

::hint
**What you need:** an odd number plus $2$ is still odd.

**Steps:**
1. From the 1st term to the 10th term there are $9$ steps of $2$.
2. Decide whether the terms are odd or even.

::solution
a) From the 1st term to the 10th term there are $9$ steps, and each step adds $2$. The 10th term is:
$$1+2\times9=19.$$

b) The first term $1$ is odd, and adding $2$ to an odd number gives another odd number. So every term of the pattern is odd. The number $50$ is even, so it cannot be a term.

So the 10th term is $19$, and $50$ is not a term because all the terms are odd.

**Answer.** a) $19$; b) no, every term is odd.
:::

:::exercise Challenge
Pattern A: start at $1$ and add $3$ each time. Pattern B: start at $2$ and add $6$ each time.
a) Write the first $4$ pairs (A, B).
b) Find the 8th pair and describe the link between the two terms of each pair.

::hint
**What you need:** compare both the starting numbers and the numbers added.

**Steps:**
1. Write $4$ terms of each pattern and pair them up.
2. Notice that $2=2\times1$ and $6=2\times3$.

::solution
Solution

a) Pattern A gives $1, 4, 7, 10$ and pattern B gives $2, 8, 14, 20$. The first $4$ pairs are:
$$(1, 2),\ (4, 8),\ (7, 14),\ (10, 20).$$

b) From the 1st term to the 8th term there are $7$ steps. The 8th term of A is $1+3\times7=22$, and the 8th term of B is $2+6\times7=44$. So the 8th pair is $(22, 44)$.

In every pair, the B term is $2$ times the A term. The reason is that B starts at $2=2\times1$, and each step adds $6=2\times3$. So B is always double A.

So the 8th pair is $(22, 44)$, and in each pair the second term is $2$ times the first.

**Answer.** a) $(1, 2), (4, 8), (7, 14), (10, 20)$; b) $(22, 44)$; B is always $2$ times A.
:::

## Mini test

:::quiz
::mc TH
In the pattern "start at $4$ and add $5$ each time", what is the 4th term?
A. $24$.
B. $19$.
C. $20$.
D. $14$.
::key B
The terms are $4, 9, 14, 19$. Option A adds $5$ four times instead of three, and C multiplies $4\times5$.

::mc TH
The pattern "start at $1$ and add $3$ each time" has terms that are
A. all odd.
B. all even.
C. odd and even in turn.
D. all multiples of $3$.
::key C
Adding the odd number $3$ flips odd to even and even to odd: $1, 4, 7, 10, \ldots$

::mc VD
A pattern repeats triangle, square, circle. What is the 10th shape?
A. a square.
B. a circle.
C. a rectangle.
D. a triangle.
::key D
$10=3\times3+1$, so the 10th shape is the 1st of a group: a triangle.

::mc VD
Pattern A: start at $0$, add $5$. Pattern B: start at $0$, add $10$. Which statement is true for every pair (A, B)?
A. B is $2$ times A.
B. B is A plus $5$.
C. B is A plus $10$.
D. A is $2$ times B.
::key A
The pairs are $(0, 0), (5, 10), (10, 20), \ldots$, and $10=2\times5$ each step, so B is always double A.

::tf NB TH VD VD
Look at the pattern "start at $6$ and add $4$ each time".
a) The 3rd term is $18$.
b) All the terms are even.
c) $30$ is a term of the pattern.
d) The 5th term is $22$.
::key F T T T
a) False: the terms are $6, 10, 14, 18, \ldots$, so the 3rd term is $14$. b) True: $6$ is even and adding $4$ keeps it even. c) True: $6, 10, 14, 18, 22, 26, 30$. d) True: $6+4\times4=22$.

::sa TH
In the pattern "start at $7$ and add $6$ each time", what is the 5th term?
::key 31
There are $4$ steps from the 1st to the 5th term: $7+6\times4=31$.

::sa VD
A frog sits on stone number $2$ in a pond. Each jump takes it forward $3$ stones. Which stone number is it on after $6$ jumps?
::key 20
The stones follow $2, 5, 8, 11, 14, 17, 20$, or $2+3\times6=20$.
:::
