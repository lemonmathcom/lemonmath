---
title: Thinking maths: patterns
description: "Thinking maths for grades 2–4: number patterns, picture patterns and missing numbers. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

This topic is about finding the rule behind a list of numbers, letters or shapes, then using the rule to find what comes next or far ahead. It helps you predict, check your work and spot shortcuts.

This topic is for grades 2–4 and takes about 45 minutes. You can split it over two days.

## Key ideas

- Look at the differences between neighbours. Same difference each time → add (or subtract) the same number.
- If differences do not work, look at "how many times": each number × 2, × 3, ...
- If differences change, look at the differences themselves (1, 2, 3, 4, ... is a pattern too). Also check for square numbers (1, 4, 9, 16, ...) or "each number = sum of the two before it" (1, 1, 2, 3, 5, 8, ...).
- Two lists can be mixed together: look at the 1st, 3rd, 5th, ... numbers and the 2nd, 4th, 6th, ... numbers separately.
- Repeating pattern with a block of k items: to find item number n, divide n by k. The remainder tells the place in the block (remainder 0 means the last item of the block).
- Adding the same step d each time: item number n = first item + (n − 1) × d.

## Worked examples

:::example Easy
Find the next two numbers: 3, 7, 11, 15, ..., ...

**Solution.**

- Differences: 7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Each number is 4 more than the one before.
- Next: 15 + 4 = 19, then 19 + 4 = 23.

**Answer:** 19, 23.
:::

:::example Medium
Mai threads beads on a string in this repeating order: red, red, blue, yellow, red, red, blue, yellow, ... What colour is the 50th bead? How many blue beads are among the first 50 beads?

**Solution.**

- The block "red, red, blue, yellow" has 4 beads.
- 50 = 12 × 4 + 2. So 12 full blocks (48 beads), then 2 more beads: red, red. The 50th bead is red.
- Each full block has 1 blue bead, so 12 blocks have 12 blue beads. The 2 extra beads are red, red (no blue). Total 12 blue beads.

**Answer:** red; 12 blue beads.
:::

:::example Harder
Huy makes a row of squares with matchsticks. Neighbouring squares share one side.

![Matchsticks making 1, 2 and 3 squares: 4, 7 and 10 sticks](/assets/img/toan-tu-duy/que-diem-en.svg)

(a) How many sticks does a row of 20 squares need? (b) Huy has exactly 100 sticks. How many squares can he make in one row, using all the sticks?

**Solution.**

- The first square needs 4 sticks. Each new square adds 3 sticks (one side is shared). So n squares need 4 + (n − 1) × 3 = 3 × n + 1 sticks.
- (a) 20 squares: 3 × 20 + 1 = 61 sticks.
- (b) 3 × n + 1 = 100, so 3 × n = 99, n = 33 squares.

**Answer:** (a) 61 sticks; (b) 33 squares.
:::

## Common mistakes

:::warning
- Checking only the first two numbers. Check the rule on every pair you are given.
- Using n × step instead of (n − 1) × step for the n-th number. The first number has had no steps added yet.
- In a repeating pattern, reading remainder 0 as the first item. Remainder 0 means the last item of the block.
:::

## Practice

### Level 1: Warm-up

:::exercise
Find the next number: 2, 5, 8, 11, ...

::solution
Each number is 3 more than the one before: 11 + 3 = 14.

**Answer:** 14.
:::

:::exercise
Find the next number: 1, 2, 4, 8, 16, ...

::solution
Each number is double the one before: 16 × 2 = 32.

**Answer:** 32.
:::

:::exercise
Find the next number: 40, 36, 32, 28, ...

::solution
Each number is 4 less than the one before: 28 − 4 = 24.

**Answer:** 24.
:::

:::exercise
Which letter comes next? A, C, E, G, ...
A. H
B. I
C. J
D. K

::solution
The list skips one letter each time: A (B) C (D) E (F) G (H) I.

**Answer:** B (I).
:::

### Level 2: Practice

:::exercise
Find the next two numbers: 1, 10, 2, 20, 3, 30, ..., ...

::solution
Places 1, 3, 5, ...: 1, 2, 3, so next is 4. Places 2, 4, 6, ...: 10, 20, 30, so next is 40.

**Answer:** 4, 40.
:::

:::exercise
Which number comes next? 1, 4, 9, 16, 25, ...
A. 30
B. 34
C. 36
D. 49

::solution
1 = 1 × 1, 4 = 2 × 2, 9 = 3 × 3, 16 = 4 × 4, 25 = 5 × 5. Next: 6 × 6 = 36. (Or: differences 3, 5, 7, 9, then 11; 25 + 11 = 36.)

**Answer:** C (36).
:::

:::exercise
In this list, each number (from the third one) is the sum of the two numbers just before it: 2, 3, 5, 8, 13, ... What is the next number?

::solution
8 + 13 = 21.

**Answer:** 21.
:::

:::exercise
In one month, the Mondays fall on the 3rd, 10th, 17th and 24th. On which dates do the Fridays of that month fall?

::solution
Friday is 4 days after Monday: 3 + 4 = 7. Then add 7 each time: 14, 21, 28. The next one would be 35, but no month has 35 days. (There is no Friday before the 7th, because 7 − 7 = 0 is not a date.)

**Answer:** 7, 14, 21, 28.
:::

### Level 3: Challenge

:::exercise
The list 4, 7, 10, 13, ... goes on in the same way. What is the 25th number?

::solution
The step is 3. 25th number = 4 + (25 − 1) × 3 = 4 + 72 = 76.

**Answer:** 76.
:::

:::exercise
Which number comes next? 1, 2, 4, 7, 11, 16, ...
A. 20
B. 21
C. 22
D. 23

::solution
Differences: 1, 2, 3, 4, 5. The next difference is 6: 16 + 6 = 22.

**Answer:** C (22).
:::

:::exercise
Lan writes the digits of 2026 again and again with no spaces: 2 0 2 6 2 0 2 6 2 0 2 6 ... (a) What is the 75th digit? (b) What is the sum of the first 75 digits?

::solution
The block "2 0 2 6" has 4 digits with sum 10. 75 = 18 × 4 + 3. (a) The 3rd digit of a block is 2. (b) 18 blocks give 18 × 10 = 180; the 3 extra digits 2 + 0 + 2 = 4. Sum = 184.

**Answer:** (a) 2; (b) 184.
:::

:::exercise
Bình draws dots in staircase figures. Figure 1 has 1 row of 1 dot. Figure 2 has 2 rows: 1 dot, then 2 dots. Figure 3 has 3 rows: 1, 2, 3 dots. Each new figure adds one longer row at the bottom.

![Three staircase figures made of 1, 3 and 6 dots](/assets/img/toan-tu-duy/bac-thang-en.svg)

How many dots are in Figure 10?

::solution
Figure 10 has rows of 1, 2, 3, ..., 10 dots. Pair them: (1 + 10) + (2 + 9) + (3 + 8) + (4 + 7) + (5 + 6) = 5 × 11 = 55.

**Answer:** 55 dots.
:::
