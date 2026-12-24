---
title: Thinking maths: the pigeonhole principle
description: "Thinking maths for grades 4–5: the unluckiest case and sharing into boxes. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

If there are more pigeons than holes, two pigeons must share a hole. This simple idea answers "How many must we take to be sure…?" and helps us explain why something must happen.

This topic is for grades 4–5 and takes about 45 minutes. You can split it over two days.

## Key ideas

- **Pigeonhole principle:** if we put more objects than boxes, at least one box gets 2 or more objects.
- **Stronger form:** if n boxes hold more than n × k objects, some box holds at least k + 1 objects.
- **"To be sure" questions:** imagine the unluckiest person. Find the largest number you can take and still NOT get what you want. The answer is that number + 1.
- To be sure of k + 1 things of the same colour: the unlucky person takes k of every colour (or all of a colour that has fewer than k), then 1 more.
- To be sure of at least one of every colour: the unlucky person first takes all of the biggest groups. Answer = total − smallest group + 1.
- To explain "why": say what the boxes are, what the objects are, and compare the two numbers.

## Worked examples

:::example Easy
A bag has 5 red marbles and 7 blue marbles. Without looking, what is the smallest number of marbles you must take to be sure of getting 2 marbles of the same colour?

**Solution.**

1. The colours are the "boxes": there are 2 colours.
2. Unluckiest case: the first 2 marbles are 1 red and 1 blue. No pair yet.
3. The 3rd marble is red or blue, so it matches one of them.
4. Two marbles are not always enough (red + blue), so 3 is the smallest number.

**Answer:** 3 marbles.
:::

:::example Medium
Class 5B has 40 pupils. Explain why at least 4 pupils were born in the same month. Can we be sure that 5 pupils were born in the same month?

**Solution.**

1. Boxes: 12 months. Objects: 40 pupils.
2. Suppose every month had at most 3 pupils. Then the class would have at most 12 × 3 = 36 pupils. But it has 40 > 36. So some month has at least 4 pupils.
3. We cannot be sure of 5. For example: 4 months with 4 pupils each and 8 months with 3 pupils each: 16 + 24 = 40 pupils, and no month has 5.

**Answer:** At least 4 pupils share a birth month; we cannot be sure of 5.
:::

:::example Harder
A box has 4 red, 6 yellow and 9 green candies. You take candies without looking.
a) What is the smallest number you must take to be sure of 3 candies of the same colour?
b) What is the smallest number you must take to be sure of at least one candy of each colour?

**Solution.**

a) Unluckiest case: 2 red, 2 yellow, 2 green = 6 candies, and no colour has 3. The 7th candy makes 3 of one colour. Answer: 7.
b) Unluckiest case: take all 9 green and all 6 yellow first: 15 candies and still no red. Now only red candies are left, so the 16th candy is red. Answer: 16. (Total − smallest group + 1 = 19 − 4 + 1 = 16.)

**Answer:** a) 7 candies; b) 16 candies.
:::

## Common mistakes

:::warning
- Thinking of the luckiest draws ("I might get 2 reds at once, so 2") instead of the unluckiest. "To be sure" always means the worst case.
- Forgetting that a small colour can run out. If there are only 2 red balls, the unlucky person cannot take 3 red ones.
- For "one of each colour", taking the smallest groups first. The unlucky person takes the biggest groups first.
:::

## Practice

### Level 1: Warm-up

:::exercise
A drawer has 6 white socks and 6 black socks, all mixed. The room is dark. What is the smallest number of socks Huy must take to be sure of 2 socks of the same colour?

::solution
2 colours. The unlucky first two socks are one white and one black. The 3rd sock matches one of them.

**Answer:** 3 socks.
:::

:::exercise
A box has many pens: blue, red and black (at least 5 of each colour). Without looking, what is the smallest number of pens you must take to be sure of 2 pens of the same colour?
A. 2
B. 3
C. 4
D. 6

::solution
3 colours. The unlucky person takes 1 blue, 1 red, 1 black: 3 pens, no pair. The 4th pen makes a pair.

**Answer:** C (4 pens).
:::

:::exercise
A group has 8 children. Explain why at least 2 of them were born on the same day of the week (Monday, Tuesday, …, Sunday).

::solution
Boxes: 7 days of the week. Objects: 8 children. If each day had at most 1 child, there would be at most 7 children. There are 8, so some day has at least 2 children.

**Answer:** Because 8 > 7.
:::

:::exercise
A basket has 3 red apples and 5 green apples. Without looking, Mai takes apples one by one. What is the smallest number of apples Mai must take to be sure of getting a green apple?

::solution
Unluckiest case: all 3 red apples come first. The 4th apple must be green.

**Answer:** 4 apples.
:::

### Level 2: Practice

:::exercise
A drawer has 5 pairs of red gloves and 5 pairs of blue gloves, all mixed up. So there are 20 gloves: for each colour, 5 left-hand gloves and 5 right-hand gloves. In the dark, what is the smallest number of gloves you must take to be sure of a pair you can wear: one left glove and one right glove of the same colour?

::solution
With no wearable pair, each colour can only have gloves of one hand, so at most 5 gloves of each colour: 10 gloves (for example, all 10 left gloves). With 11 gloves, one colour has at least 6, but that colour has only 5 of each hand, so it has both a left and a right glove.

**Answer:** 11 gloves.
:::

:::exercise
30 pupils took a test. Every mark is a whole number from 1 to 10. What is the largest number k such that we can be sure at least k pupils got the same mark? Explain.

::solution
10 possible marks (boxes), 30 pupils. If each mark had at most 2 pupils, there would be at most 20 pupils < 30. So some mark has at least 3 pupils. We cannot be sure of 4: each mark could have exactly 3 pupils (10 × 3 = 30).

**Answer:** k = 3.
:::

:::exercise
A box has 5 red balls, 8 blue balls and 10 yellow balls. Without looking, what is the smallest number of balls you must take to be sure of 4 balls of the same colour?

::solution
Every colour has at least 3 balls. Unluckiest case: 3 red, 3 blue, 3 yellow = 9 balls, no 4 of a colour. The 10th ball makes 4 of one colour.

**Answer:** 10 balls.
:::

:::exercise
Use the same box as in Problem 7 (5 red, 8 blue, 10 yellow). What is the smallest number of balls you must take to be sure of at least one ball of each colour?
A. 3
B. 11
C. 19
D. 23

::solution
Unluckiest case: all 10 yellow and all 8 blue come first: 18 balls, no red. The 19th must be red. 23 − 5 + 1 = 19.

**Answer:** C (19 balls).
:::

### Level 3: Challenge

:::exercise
Twelve cards show the numbers 1, 2, 3, …, 12, one number on each card. Bình picks cards without looking. What is the smallest number of cards Bình must pick to be sure that two of the picked cards add up to 13?

::solution
Make 6 "boxes" of pairs that add to 13: (1, 12), (2, 11), (3, 10), (4, 9), (5, 8), (6, 7). Six cards are not enough: 1, 2, 3, 4, 5, 6 have no two adding to 13. With 7 cards, two cards fall in the same pair, and they add to 13.

**Answer:** 7 cards.
:::

:::exercise
Explain why: from any 5 whole numbers, you can always choose two numbers whose difference is divisible by 4.

::solution
When a whole number is divided by 4, the remainder is 0, 1, 2 or 3: 4 boxes. With 5 numbers, two have the same remainder. Subtract them: the remainders cancel, so the difference is divisible by 4. (Example: 13 and 25 both leave remainder 1; 25 − 13 = 12 = 4 × 3.)

**Answer:** Two of the numbers have the same remainder when divided by 4.
:::

:::exercise
A bag has 2 red, 6 blue and 7 green marbles. Without looking:
a) what is the smallest number of marbles you must take to be sure of 3 of the same colour?
b) what is the smallest number you must take to be sure of 4 of the same colour?

::solution
a) Unluckiest: 2 red, 2 blue, 2 green = 6, then the 7th gives 3 of a colour.
b) There are only 2 red marbles. Unluckiest: 2 red, 3 blue, 3 green = 8 marbles, no 4 of a colour. The 9th is blue or green and makes 4. (A common wrong answer is 3 × 3 + 1 = 10.)

**Answer:** a) 7 marbles; b) 9 marbles.
:::

:::exercise
6 people meet at a party. Some pairs shake hands; two people shake hands at most once. Explain why there are always two people who shook the same number of hands.

::solution
Each person shakes 0, 1, 2, 3, 4 or 5 hands: 6 numbers. But 0 and 5 cannot both happen: a person with 5 handshakes shook hands with everyone, so nobody has 0. So the 6 people use at most 5 different numbers (boxes), and two people have the same number.

**Answer:** At one party, at most 5 different handshake numbers can occur, so two of the 6 people share one.
:::
