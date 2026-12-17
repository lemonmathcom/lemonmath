---
title: 8 maths history challenges
seotitle: 8 maths history challenges with hints and solutions | Lemonmath
description: Cut string with Euclid, share bread using Egyptian fractions and divide prizes with Pascal. Eight problems for Grades 6, 9 and 10 with hints, solutions and historical sources.
date: 2026-12-17
---

Would you like to share bread, group stones or roll a wheel? Make a prediction, then try it on the picture. Start again whenever you like. “Ask your family” gives you a new puzzle to share. The full problem, a hint and the solution follow each activity.

## Cutting string with Euclid

In [Book VII of the *Elements*](https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII2.html), Euclid uses repeated subtraction to find the greatest common divisor. Imagine laying two strings side by side and cutting the length of the shorter one off the longer one.

:::exercise Grade 6 · Highest common factor
Two strings measure 252 cm and 105 cm. Cut both into equal pieces, each a whole number of centimetres long, with nothing left over. How long can each piece be at most? How many pieces will you get in total?
::hint
Cut two lengths of the shorter string off the longer one. If a certain length fits exactly into both original strings, does it also fit into what remains?
::solution
We need the highest common factor of 252 and 105. Combine the subtractions into one division to get $252=2\times105+42$.

Any common factor of 252 and 105 divides 42 because $42=252-2\times105$. Conversely, any common factor of 105 and 42 divides 252. So we can work with 105 and 42 instead.

Next, $105=2\times42+21$ and $42=2\times21$. Since 42 is divisible by 21, the greatest possible length is **21 cm**.

The strings give $252\div21=12$ and $105\div21=5$ pieces. That makes **17 pieces** in all.
:::

[Greek maths](../#greece-from-working-it-out-to-proving-it) · [Highest common factor](lesson:highest-common-factor)

## Why cross out 49?

The sieve named after [Eratosthenes](https://mathshistory.st-andrews.ac.uk/Biographies/Eratosthenes/) finds primes by eliminating composite numbers. Try it with just a pencil and paper.

:::exercise Grade 6 · Prime numbers
Write the numbers from 2 to 50. Keep 2, 3 and 5, but cross out all larger multiples of each. Why is 49 still there, and why must it go in the next round? How many primes are in the original list?
::hint
Find the smallest number greater than 5 that is still on the list. What is its square?
::solution
49 is not divisible by 2, 3 or 5, but $49=7\times7$, so 49 is composite. When we sieve with 7, the multiples 14, 21, 28, 35 and 42 are already gone. Only 49 needs crossing out.

A composite number with all its prime factors at least 11 would be at least $11\times11=121$, greater than 50. So we can stop.

The **15 primes** left are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 and 47.
:::

[Greek maths](../#greece-from-working-it-out-to-proving-it) · [Prime numbers](lesson:prime-numbers)

## Five loaves for six people

In the [Rhind papyrus](https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/), Egyptian scribes often expressed a fraction as a sum of fractions with numerator 1 and different denominators. That suggests a way of sharing bread.

:::exercise Grade 6 · Fractions
Share 5 identical loaves equally among 6 people. Each piece must be $\frac1n$ of a loaf for a positive integer $n$, and at least $\frac13$ of a loaf. Each person must receive pieces of different sizes. How would you cut the bread?
::hint
Everyone gets less than a whole loaf. What piece sizes are still possible?
::solution
Each share is $\frac56$ of a loaf, so nobody gets a whole loaf. Only two sizes are possible, $\frac12$ and $\frac13$ of a loaf.

We have $\frac12+\frac13=\frac36+\frac26=\frac56$.

Cut 3 loaves in half to get 6 halves. Cut each of the other 2 loaves into 3 equal pieces to get 6 thirds. Give everyone **one half and one third**. Nothing is left over.
:::

[Egyptian maths](../#egypt-maths-for-measuring-fields) · [Adding and subtracting fractions](lesson:g6-add-subtract-fractions)

## Sun Zi’s handful of pebbles

A counting problem in the [*Sunzi Suanjing*](https://mathshistory.st-andrews.ac.uk/Biographies/Sun_Zi/) gives three remainders. We keep those remainders and add a condition. Find the smallest possible collection.

:::exercise Grade 6 · Common multiples
Grouping pebbles in groups of 3 leaves 2 over. Grouping them in groups of 5 leaves 3 over. Grouping them in groups of 7 leaves 2 over again. What is the smallest possible number of pebbles?
::hint
Which two groupings leave the same remainder? Set those extra pebbles aside.
::solution
Removing 2 pebbles leaves a multiple of both 3 and 7. The lowest common multiple of 3 and 7 is 21, so the possible counts start at 2, 23, 44, …

Dividing 2 by 5 leaves 2, so that fails. For 23, the equation $23=4\times5+3$ gives the required remainder. The smallest possible count is **23 pebbles**.

Check the other groupings, $23=7\times3+2$ and $23=3\times7+2$.
:::

[Maths in China](../#china-counting-rods-negative-numbers-and) · [Lowest common multiple](lesson:lowest-common-multiple)

## What happens when a debt disappears?

In 628, [Brahmagupta](https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/) described positive numbers as fortunes and negative numbers as debts. Try keeping An’s accounts that way.

:::exercise Grade 6 · Integers
An has 45 coins and owes three people 18 coins each. After allowing for all the debts, how much does An have left, or how much is An short? What changes if one person cancels the debt?
::hint
Enter each debt as $-18$. When you cross out one debt, what number are you subtracting?
::solution
The debts total $3\times18=54$ coins. The initial balance is $45-54=-9$ coins, so An is **9 coins short**.

Cancelling one debt gives a balance of $-9-(-18)=9$ coins. Check by counting only the two remaining debts. We get $45-36=9$, so An now has **9 coins left**.
:::

[Maths in India](../#india-zero-and-the-way-the-whole-world-writes-numbers) · [Adding and subtracting integers](lesson:add-subtract-integers)

## One turn of a wheel

[Archimedes](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/) used polygons inside and outside a circle to find bounds for $\pi$. How precisely can we measure a wheel without knowing the exact value of $\pi$?

:::exercise Grade 9 · Circumference
A wheel measures 70 cm across its diameter. Use $\frac{223}{71}<\pi<\frac{22}{7}$ to find lower and upper bounds for its circumference. How far apart are the bounds in centimetres?
::hint
Multiply the diameter by $\pi$ to get the circumference. Keep the fractions exact until you have found the difference.
::solution
Let $C$ be the circumference in centimetres. Since $70>0$, multiplying all three terms by 70 keeps both inequalities pointing the same way.

The lower bound is $70\times\frac{223}{71}=\frac{15610}{71}$. The upper bound is $70\times\frac{22}{7}=220$.

So $\frac{15610}{71}<C<220$. The bounds are $220-\frac{15610}{71}=\frac{10}{71}$ cm apart, less than 1.5 mm. Using 220 cm for the circumference would give a slight overestimate.
:::

[Greek maths](../#greece-from-working-it-out-to-proving-it) · [Arc length](lesson:arc-length-sector-area)

## How many paths reach the third spot?

In a book written in 1261, Yang Hui described a number triangle he knew from [Jia Xian’s work](https://mathshistory.st-andrews.ac.uk/Biographies/Jia_Xian/). We can read each number as a count of paths.

:::exercise Grade 10 · Combinations
Start at the 1 at the top. At each step, move down one row to the neighbouring spot on the left or right.

<pre class="number-triangle" dir="ltr">     1
    1 1
   1 2 1
  1 3 3 1
 1 4 6 4 1
? ? ? ? ? ?</pre>

Fill in the next row. How many paths lead from the top to the third spot from the left in this new row?
::hint
There is only one path to each outer edge. Which two spots could you be standing on just before your last step to the third spot?
::solution
Every path to an interior spot comes through one of the two spots immediately above it. These two groups of paths do not overlap, so we add the two counts.

The new row is **1, 5, 10, 10, 5, 1**. For the third spot, 4 paths come through the second spot above and 6 through the third. That gives $4+6=10$ paths.

Check the whole row. With 2 choices at each of 5 steps, there are $2^5=32$ paths in all. The numbers in the new row add up to exactly that.
:::

[Maths in China](../#china-counting-rods-negative-numbers-and) · [The binomial theorem](lesson:binomial-theorem)

## Sharing prizes when play stops

In 1654, [Pascal and Fermat](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/) exchanged letters about sharing the stakes of an interrupted game. Would an even split feel fair to both players?

:::exercise Grade 10 · Probability
An needs just 1 more win to claim all 24 identical prizes. Bình needs 2 more wins. Each round is equally likely to go to either player, with no draws. The rounds are independent.

If play stops now, divide the prizes according to each player’s chance of winning the game.
::hint
Imagine the results of two rounds, even if only one is needed. Which results would make Bình the winner?
::solution
Write A for a round won by An and B for one won by Bình. There are four equally likely pairs of results, **AA, AB, BA, BB**.

In AA and AB, An wins immediately. The imaginary second result makes no difference. In BA, An wins in the second round. Only BB gives Bình both wins.

An gets $\frac34\times24=18$ prizes. Bình gets $\frac14\times24=6$ prizes.
:::

[Maths in Europe](../#europe-new-numerals-logarithms-coordinates-and-calculus) · [Classical probability](lesson:events-classical-probability)
