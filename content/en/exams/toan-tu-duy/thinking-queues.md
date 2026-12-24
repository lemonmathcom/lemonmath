---
title: Thinking maths: queues and positions
description: "Thinking maths for grades 2–3: places from the front and the back, and how many are in between. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

In queue problems we know where someone stands (counted from the front, the back, the left or the right) and we must find the number of people or someone's other position. A quick sketch of the line stops us from counting a person twice or forgetting someone.

This topic is for grades 2–3 and takes about 45 minutes. You can split it over two days.

## Key ideas

- If a person is k-th from the front and m-th from the back, the line has k + m − 1 people. (The person is counted in both, so subtract 1.)
- In a line of n people, the k-th from the front is (n − k + 1)-th from the back.
- If two people stand at positions a and b (counted the same way, a smaller than b), there are b − a − 1 people between them.
- "There are 5 people behind An" is not the same as "An is 5th from the back": in the first case An is 6th from the back.
- A square formation with n rows and n people in each row has n × n people. The outside ring has 4 × n − 4 people (the 4 corners are not counted twice).
- In a race, if you overtake the runner in 3rd place, you take 3rd place (not 2nd).

## Worked examples

:::example Easy
Lan stands in a line. She is 6th from the front and 9th from the back. How many people are in the line?

**Solution.**

1. From the front up to Lan: 6 people, including Lan. So 5 people are in front of her.
2. From the back up to Lan: 9 people, including Lan. So 8 people are behind her.
3. Total = 5 + 1 + 8 = 14. Or with the rule: 6 + 9 − 1 = 14.

![A line of 14 people with Lan 6th from the front and 9th from the back](/assets/img/toan-tu-duy/xep-hang-en.svg)

**Answer:** 14 people.
:::

:::example Medium
20 people wait in a queue at the bus stop. Minh is 5th from the front. Hoa is 7th from the back. How many people stand between Minh and Hoa?

**Solution.**

1. Count both from the front. Hoa is 7th from the back, so from the front she is 20 − 7 + 1 = 14th.
2. Minh is 5th, Hoa is 14th. The people between them are at places 6, 7, ..., 13.
3. Number between = 14 − 5 − 1 = 8.

**Answer:** 8 people.
:::

:::example Harder
Pupils stand in a square formation for the school festival: the number of rows equals the number of pupils in each row. In his row, Huy is 4th from the left and 6th from the right. How many pupils are there in the whole formation?

**Solution.**

1. Huy's row has 4 + 6 − 1 = 9 pupils.
2. It is a square, so there are 9 rows, each with 9 pupils.
3. Total = 9 × 9 = 81.

**Answer:** 81 pupils.
:::

## Common mistakes

:::warning
- Adding the two positions without subtracting 1, so the middle person is counted twice (6 + 9 = 15 instead of 14).
- Mixing "from the front" and "from the back". Change both positions to the same side before subtracting.
- Counting the outside of a square as 4 × n. The corner people belong to two sides, so it is 4 × n − 4.
:::

## Practice

### Level 1: Warm-up

:::exercise
An is 8th from the front of a line. There are 5 people behind An. How many people are in the line?

::solution
Up to An there are 8 people (An included), and 5 more are behind him: 8 + 5 = 13.

**Answer:** 13 people.
:::

:::exercise
Bình is 4th from the front and also 4th from the back of a line. How many people are in the line?

::solution
4 + 4 − 1 = 7. Bình is in the middle: 3 people in front, 3 people behind.

**Answer:** 7 people.
:::

:::exercise
In a running race, Mai overtakes the runner who is in 3rd place. Which place is Mai in now?
A. 1st
B. 2nd
C. 3rd
D. 4th

::solution
Mai takes the place of the runner she passed. That runner drops to 4th.

**Answer:** C (3rd).
:::

:::exercise
15 children sit in a row. Lan is 6th from the left. Which place is she from the right?

::solution
15 − 6 + 1 = 10. (Check: 6 + 10 − 1 = 15.)

**Answer:** 10th.
:::

### Level 2: Practice

:::exercise
In a row of chairs, Huy sits 7th from the left and Nam sits 12th from the left. How many people sit between them?

::solution
The people between are at places 8, 9, 10, 11: 12 − 7 − 1 = 4.

**Answer:** 4 people.
:::

:::exercise
25 pupils line up to enter the classroom. Minh is 9th from the front. Hà is 10th from the back. How many pupils stand between Minh and Hà?

::solution
From the front, Hà is 25 − 10 + 1 = 16th. Between 9th and 16th: 16 − 9 − 1 = 6.

**Answer:** 6 pupils.
:::

:::exercise
For a dance, children stand in a square formation of 6 rows with 6 children in each row. How many children stand on the outside ring of the square?

::solution
4 × 6 − 4 = 20. Or: all 6 × 6 = 36 children, minus the inside square 4 × 4 = 16, gives 20.

**Answer:** 20 children.
:::

:::exercise
In a line, Tú is 10th from the front. Vy stands behind Tú, with exactly 3 people between them. Vy is 8th from the back. How many people are in the line?

::solution
Tú is 10th, then 3 people, so Vy is 10 + 3 + 1 = 14th from the front. Total = 14 + 8 − 1 = 21.

**Answer:** 21 people.
:::

### Level 3: Challenge

:::exercise
8 runners are in a race. Phong is in 6th place. First he overtakes 3 runners. Then 1 runner overtakes him. Then he overtakes 2 more runners. Which place is Phong in now?

::solution
6th → overtakes 3 → 3rd → one runner passes him → 4th → overtakes 2 → 2nd.

**Answer:** 2nd.
:::

:::exercise
Pupils stand in a square formation (the same number of rows as pupils in each row). The outside ring has 36 pupils. How many pupils are in the whole square?

::solution
Outside ring = 4 × n − 4 = 36, so 4 × n = 40 and n = 10. The square is 10 × 10 = 100. (Check: 4 × 10 − 4 = 36.)

**Answer:** 100 pupils.
:::

:::exercise
Cars are parked in one row. Mai's family car is 5th from the left and 12th from the right. Bình's family car is 3 places to the right of Mai's car (there are 2 cars between them). Which place is Bình's car from the right?

::solution
Moving 3 places to the right brings a car 3 places closer to the right end: 12 − 3 = 9. (Check: there are 5 + 12 − 1 = 16 cars; Bình's car is 8th from the left, so 16 − 8 + 1 = 9th from the right.)

**Answer:** 9th.
:::

:::exercise
Boys and girls stand in one line: boy, girl, boy, girl, ... The line starts with a boy and ends with a boy. Lan, a girl, is 6th from the front and 8th from the back. How many boys are in the line?
A. 6
B. 7
C. 8
D. 13

::solution
The line has 6 + 8 − 1 = 13 children. Boys stand at places 1, 3, 5, ..., 13 (Lan at place 6 is a girl, which fits). That is (13 − 1) ÷ 2 + 1 = 7 boys and 6 girls.

**Answer:** B (7 boys).
:::
