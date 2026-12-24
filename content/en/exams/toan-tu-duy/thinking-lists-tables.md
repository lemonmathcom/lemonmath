---
title: Thinking maths: make a list or a table
description: "Thinking maths for grades 3–4: ordered lists, tables and tree diagrams. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

Many questions ask "how many ways?". If we write the ways down in a fixed order, or in a table, we can be sure that we have not missed a way and have not written the same way twice.

This topic is for grades 3–4 and takes about 45 minutes. You can split it over two days.

## Key ideas

- Choose an order and keep to it. For money: start with the biggest note, use as many as possible, then one fewer each time.
- Make a table with one column for each kind of thing (each note, each digit place). Each row is one way.
- For "one of these AND one of those" (a shirt and a pair of trousers): number of ways = (ways for the first) × (ways for the second). A tree diagram shows why.
- For numbers made from given digits: fill the hundreds place first. A number cannot start with 0. Read carefully whether a digit may be used again.
- Different ways can give the same result (two different pairs of darts can give the same total). Count what the question asks for.
- At the end, check: is every row different? Does every row really fit the rules?

## Worked examples

:::example Easy
Mai has 3 shirts (red, blue, white) and 2 pairs of trousers (black, jeans). An outfit is one shirt and one pair of trousers. How many different outfits can Mai make?

**Solution.**

Tree diagram: for each shirt there are 2 trousers.

![Tree diagram: 3 shirts, each with 2 pairs of trousers](/assets/img/toan-tu-duy/so-do-cay-en.svg)

1. Each of the 3 shirts goes with 2 pairs of trousers.
2. Number of outfits = 3 × 2 = 6.

**Answer:** 6 outfits.
:::

:::example Medium
Bình wants to pay exactly 20 thousand đồng using only 10 thousand, 5 thousand and 2 thousand notes. He has as many of each note as he needs. How many different ways can he pay?

**Solution.**

Start with the most 10 thousand notes, then fewer. For each number of 10s, try 5s from most to fewest; the rest must be made with 2s.

| Way | 10 thousand | 5 thousand | 2 thousand | Check |
|---|---|---|---|---|
| 1 | 2 | 0 | 0 | 20 |
| 2 | 1 | 2 | 0 | 10 + 10 = 20 |
| 3 | 1 | 0 | 5 | 10 + 10 = 20 |
| 4 | 0 | 4 | 0 | 20 |
| 5 | 0 | 2 | 5 | 10 + 10 = 20 |
| 6 | 0 | 0 | 10 | 20 |

1. Two 10s: that is already 20. One way.
2. One 10: we still need 10. With 5s: two 5s, or no 5s and five 2s. (One 5 leaves 5, which cannot be made with 2s.) Two ways.
3. No 10s: we need 20. Four 5s; two 5s and five 2s; no 5s and ten 2s. (An odd number of 5s leaves an odd amount, which 2s cannot make.) Three ways.
4. Total: 1 + 2 + 3 = 6.

**Answer:** 6 ways.
:::

:::example Harder
Using the digits 0, 3, 5, 8, how many different 3-digit numbers can you make if each digit is used at most once in a number?

**Solution.**

1. Hundreds digit: it cannot be 0, so it is 3, 5 or 8: 3 choices.
2. Tens digit: any of the 3 digits not used yet (0 is allowed now): 3 choices.
3. Units digit: the 2 digits that are left: 2 choices.
4. Number of numbers = 3 × 3 × 2 = 18. The list, row by row:

| Hundreds digit | Numbers |
|---|---|
| 3 | 305, 308, 350, 358, 380, 385 |
| 5 | 503, 508, 530, 538, 580, 583 |
| 8 | 803, 805, 830, 835, 850, 853 |

**Answer:** 18 numbers.
:::

## Common mistakes

:::warning
- Writing ways in a random order and then missing one, or writing one twice. Keep a fixed order (biggest note first, smallest digit first).
- Letting a 3-digit number start with 0 ("035" is not a 3-digit number).
- Counting pairs when the question asks for totals: 1 + 5 and 3 + 3 are two different pairs but the same total 6.
:::

## Practice

### Level 1: Warm-up

:::exercise
Lan has 2 hats and 4 scarves. She wears one hat and one scarf. How many different ways can she choose?

::solution
Each of the 2 hats goes with each of the 4 scarves: 2 × 4 = 8.

**Answer:** 8 ways.
:::

:::exercise
Write all 2-digit numbers that use two different digits from 4, 7, 9. How many are there?

::solution
Tens digit 4: 47, 49. Tens digit 7: 74, 79. Tens digit 9: 94, 97. That is 3 × 2 = 6.

**Answer:** 6 numbers.
:::

:::exercise
How many different ways can you make 6 thousand đồng using 5 thousand, 2 thousand and 1 thousand notes? (You may use as many of each note as you need, and you do not have to use every kind.)

::solution
(5 thousand, 2 thousand, 1 thousand): (1, 0, 1); (0, 3, 0); (0, 2, 2); (0, 1, 4); (0, 0, 6).

**Answer:** 5 ways.
:::

:::exercise
A dartboard has three rings worth 1, 3 and 5 points. Mai throws 2 darts and both hit the board. How many different total scores can she get?
A. 4
B. 5
C. 6
D. 9

::solution
Pairs: 1+1 = 2, 1+3 = 4, 1+5 = 6, 3+3 = 6, 3+5 = 8, 5+5 = 10. There are 6 pairs but only 5 different totals: 2, 4, 6, 8, 10.

**Answer:** B (5).
:::

### Level 2: Practice

:::exercise
How many 3-digit numbers can be written using only the digits 2 and 5? (A digit may be used more than once, e.g. 222.) List them.

::solution
Each of the 3 places can be 2 or 5: 2 × 2 × 2 = 8. List: 222, 225, 252, 255, 522, 525, 552, 555.

**Answer:** 8 numbers.
:::

:::exercise
How many different ways can you make 10 thousand đồng using 5 thousand, 2 thousand and 1 thousand notes? (Use as many of each note as you need; you do not have to use every kind.)

::solution
Two 5s: 1 way. One 5 (need 5 more): 2s can be 2, 1 or 0, the rest in 1s: 3 ways. No 5s (need 10): 2s can be 5, 4, 3, 2, 1 or 0: 6 ways. Total 1 + 3 + 6 = 10.

**Answer:** 10 ways.
:::

:::exercise
Huy has 3 shirts (red, blue, white), 2 pairs of trousers (black, jeans) and 2 pairs of shoes (trainers, sandals). An outfit is one shirt, one pair of trousers and one pair of shoes. Huy never wears the red shirt with the jeans. How many different outfits can Huy wear?

::solution
Without the rule: 3 × 2 × 2 = 12. Outfits with the red shirt and the jeans: 1 × 1 × 2 = 2 (one for each pair of shoes). So 12 − 2 = 10.

**Answer:** 10 outfits.
:::

:::exercise
In a school football league, a win gives 3 points, a draw gives 1 point and a loss gives 0 points. Team 4A played 5 matches and got 7 points. List every possible number of wins, draws and losses. How many possibilities are there?

::solution
Try the number of wins. 3 wins = 9 points, too many. 2 wins = 6 points, need 1 draw, then 5 − 2 − 1 = 2 losses. 1 win = 3 points, need 4 draws, then 0 losses. 0 wins needs 7 draws, but only 5 matches. So: (2 wins, 1 draw, 2 losses) and (1 win, 4 draws, 0 losses).

**Answer:** 2 possibilities.
:::

### Level 3: Challenge

:::exercise
Using the digits 0, 1, 2, 3, how many EVEN 3-digit numbers can you make if each digit is used at most once in a number?

::solution
Units digit must be 0 or 2. Units 0: hundreds 1, 2 or 3 (3 ways), tens one of the 2 left: 3 × 2 = 6. Units 2: hundreds 1 or 3 (not 0): 2 ways, tens one of the 2 left: 2 × 2 = 4. Total 10: 102, 120, 130, 132, 210, 230, 302, 310, 312, 320.

**Answer:** 10 numbers.
:::

:::exercise
Four friends, An, Bình, Chi and Dũng, sit on a bench with 4 seats in a row. An and Bình want to sit next to each other. How many different ways can the four friends sit?

::solution
An and Bình can take seats 1–2, 2–3 or 3–4: 3 places. In each place they can swap (An left or Bình left): × 2. Chi and Dũng fill the other 2 seats in 2 ways: × 2. Total 3 × 2 × 2 = 12.

**Answer:** 12 ways.
:::

:::exercise
Minh pays exactly 20 thousand đồng using 10 thousand, 5 thousand, 2 thousand and 1 thousand notes. He uses at most 5 notes in total. How many different ways can he pay? (Only how many notes of each kind matters, not their order.)

::solution
List by the number of 10s. Two 10s (2 notes). One 10 and two 5s (3 notes). One 10, one 5, two 2s and one 1 (5 notes). No 10s: four 5s (4 notes). Every other way uses more than 5 notes (for example one 10 and five 2s uses 6 notes; without 10s and with fewer than four 5s you need at least 6 notes).

**Answer:** 4 ways.
:::

:::exercise
How many 2-digit numbers have digits that add up to 9?
A. 8
B. 9
C. 10
D. 18

::solution
Tens digit 1 to 9, units digit = 9 − tens: 18, 27, 36, 45, 54, 63, 72, 81, 90. Do not forget 90. (09 is not a 2-digit number.)

**Answer:** B (9).
:::
