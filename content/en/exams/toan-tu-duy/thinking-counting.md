---
title: Thinking maths: counting
description: "Thinking maths for grades 2–4: counting segments, triangles, rectangles, handshakes and digits. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

This topic is about counting things carefully: segments, triangles, rectangles, handshakes, the digits used to number pages, and numbers with a property. The secret is to count in an order, so nothing is missed and nothing is counted twice.

This topic is for grades 2–4 and takes about 45 minutes. You can split it over two days.

## Key ideas

- Segments: with n points on a line, start from the first point and pair it with every point after it, then the second point, and so on. Segments = (n − 1) + (n − 2) + ... + 2 + 1 = n × (n − 1) ÷ 2.
- Handshakes (each two people shake hands once) and matches (each two teams play once) follow the same rule: n × (n − 1) ÷ 2.
- Triangles in a fan: if lines from the top vertex meet the base at n points (the two corners included), each triangle uses one segment of the base. Triangles = number of segments on the base.
- Rectangles in one row of n equal squares: 1 + 2 + ... + n. For a grid, count by size (1×1, 1×2, 2×1, ...) and add.
- Digits to number pages from 1: pages 1–9 use 9 digits, pages 10–99 use 90 × 2 = 180 digits, and each page from 100 to 999 uses 3 digits.
- Counting numbers in a list with a step: how many = (last − first) ÷ step + 1.

## Worked examples

:::example Easy
Five points A, B, C, D, E lie on a straight line in that order. How many segments have both ends among these points?

![Five points A, B, C, D, E on a line](/assets/img/toan-tu-duy/nam-diem-en.svg)

**Solution.**

- Start at A: AB, AC, AD, AE (4 segments).
- Start at B (only points after B): BC, BD, BE (3).
- Start at C: CD, CE (2). Start at D: DE (1).
- Total: 4 + 3 + 2 + 1 = 10. Check: 5 × 4 ÷ 2 = 10.

**Answer:** 10 segments.
:::

:::example Medium
Draw a triangle ABC with A at the top and BC at the bottom. Pick three points D, E, G on BC so that the order along the base is B, D, E, G, C. Draw the segments AD, AE and AG. How many triangles are in the figure?

![Triangle ABC with segments from A to D, E, G on BC](/assets/img/toan-tu-duy/hinh-quat-en.svg)

**Solution.**

- Every triangle in this figure has A as its top vertex, and its bottom side is a segment on BC.
- So count the segments on BC with the 5 points B, D, E, G, C: 4 + 3 + 2 + 1 = 10.
- Each segment gives one triangle, for example BD gives triangle ABD, DG gives triangle ADG, BC gives triangle ABC.

**Answer:** 10 triangles.
:::

:::example Harder
Minh numbers the pages of his diary from 1 to 128. How many digits does he write in total?

**Solution.**

- Pages 1 to 9: 9 pages × 1 digit = 9 digits.
- Pages 10 to 99: 99 − 10 + 1 = 90 pages × 2 digits = 180 digits.
- Pages 100 to 128: 128 − 100 + 1 = 29 pages × 3 digits = 87 digits.
- Total: 9 + 180 + 87 = 276 digits.

**Answer:** 276 digits.
:::

## Common mistakes

:::warning
- Counting AB and BA as two segments, or two handshakes. They are the same, so only pair each point with the points after it.
- Counting pages from 10 to 99 as 99 − 10 = 89 pages. Remember the "+ 1": there are 90 pages.
- Forgetting the big shapes: in a fan, triangle ABC itself counts; in a strip, the whole strip is a rectangle too.
:::

## Practice

### Level 1: Warm-up

:::exercise
Four points M, N, P, Q lie on a straight line in that order. How many segments have both ends among these four points?

::solution
From M: MN, MP, MQ (3). From N: NP, NQ (2). From P: PQ (1). 3 + 2 + 1 = 6.

**Answer:** 6 segments.
:::

:::exercise
A strip of paper is made of 4 equal squares in one row. How many rectangles can you see in it? (A square is also a rectangle.)

![A strip of 4 squares in one row](/assets/img/toan-tu-duy/bang-giay-en.svg)

::solution
By size: 1 square long: 4; 2 squares long: 3; 3 squares long: 2; 4 squares long: 1. 4 + 3 + 2 + 1 = 10.

**Answer:** 10 rectangles.
:::

:::exercise
Five friends meet at the school gate. Each two of them shake hands once. How many handshakes are there?
A. 5
B. 10
C. 20
D. 25

::solution
The 1st friend shakes 4 hands, the 2nd 3 new ones, then 2, then 1: 4 + 3 + 2 + 1 = 10. (Or 5 × 4 ÷ 2 = 10.)

**Answer:** B (10).
:::

:::exercise
How many even numbers are there from 10 to 50 (10 and 50 included)?

::solution
10, 12, ..., 50 go up by 2. How many = (50 − 10) ÷ 2 + 1 = 20 + 1 = 21.

**Answer:** 21 numbers.
:::

### Level 2: Practice

:::exercise
Draw a triangle MNP with M at the top and NP at the bottom. Pick two points H and K on NP so that the order along the base is N, H, K, P. Draw the segments MH and MK. How many triangles are in the figure?

::solution
NP has 4 points N, H, K, P, so 3 + 2 + 1 = 6 segments, and each gives one triangle with top vertex M: MNH, MHK, MKP, MNK, MHP, MNP.

**Answer:** 6 triangles.
:::

:::exercise
A storybook has 75 pages, numbered from 1 to 75. How many digits are used to number all the pages?

::solution
Pages 1–9: 9 digits. Pages 10–75: 75 − 10 + 1 = 66 pages × 2 = 132 digits. 9 + 132 = 141.

**Answer:** 141 digits.
:::

:::exercise
Lan writes all the numbers from 1 to 60. How many of these numbers contain at least one digit 5?

::solution
Ones digit 5: 5, 15, 25, 35, 45, 55 (6 numbers). Tens digit 5: 50 to 59 (10 numbers). 55 is in both lists, so count it once: 6 + 10 − 1 = 15.

**Answer:** 15 numbers.
:::

:::exercise
Six teams play a football tournament at school. Each two teams play each other exactly once. How many matches are played?
A. 12
B. 15
C. 30
D. 36

::solution
Same as handshakes: 6 × 5 ÷ 2 = 15 (or 5 + 4 + 3 + 2 + 1 = 15).

**Answer:** B (15).
:::

### Level 3: Challenge

:::exercise
Bình numbers the pages of a notebook, starting from page 1, and writes 252 digits in total. How many pages does the notebook have?

::solution
Pages 1–99 use 9 + 180 = 189 digits. Digits left: 252 − 189 = 63. Each 3-digit page uses 3 digits: 63 ÷ 3 = 21 pages, which are pages 100 to 120.

**Answer:** 120 pages.
:::

:::exercise
A rectangle is divided into 2 rows and 3 columns of equal small squares (6 small squares in all). How many rectangles are in the figure? (Squares count as rectangles.)

![A rectangle divided into 2 rows and 3 columns of squares](/assets/img/toan-tu-duy/luoi-2x3-en.svg)

::solution
By size (rows × columns): 1×1: 6; 1×2: 4; 1×3: 2; 2×1: 3; 2×2: 2; 2×3: 1. Total 6 + 4 + 2 + 3 + 2 + 1 = 18.

**Answer:** 18 rectangles.
:::

:::exercise
Draw a triangle ABC with A at the top. Pick D and E on BC so that the order along the base is B, D, E, C, and draw AD and AE. Then draw a segment MN with M on AB and N on AC, parallel to BC (lying flat, halfway up). MN crosses AD at P and AE at Q, so the order along MN is M, P, Q, N. How many triangles are in the figure?

![Triangle ABC with D, E on BC and MN parallel to BC crossing AD at P and AE at Q](/assets/img/toan-tu-duy/tam-giac-mn-en.svg)

::solution
Every triangle has top vertex A. Its bottom side lies on MN or on BC. MN has 4 points M, P, Q, N: 6 segments, so 6 small triangles. BC has 4 points B, D, E, C: 6 segments, so 6 big triangles. 6 + 6 = 12.

**Answer:** 12 triangles.
:::

:::exercise
At Huy's birthday party, each two guests shook hands exactly once. There were 28 handshakes in total. How many guests were there?
A. 7
B. 8
C. 14
D. 28

::solution
n guests make n × (n − 1) ÷ 2 handshakes, so n × (n − 1) = 56 = 8 × 7. There were 8 guests. Check: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.

**Answer:** B (8).
:::
