---
title: Thinking maths: pouring and weighing puzzles
description: "Thinking maths for grades 3–5: measuring with two jugs and finding a false coin. Worked examples and three levels of practice."
minutes: 45
type: pack
numbers: loose
---

These puzzles ask us to measure, weigh or move things using only a few simple actions. We write every step down, check the rules after each step, and think about why fewer steps cannot work.

This topic is for grades 3–5 and takes about 45 minutes. You can split it over two days.

## Key ideas

- **Jugs:** the jugs have no marks. One step is one of these: fill a jug full from the tap; empty a jug completely; pour from one jug into another until the first is empty or the second is full. The amount asked for must end up in one jug. Write the amounts after each step in a table.
- A useful trick: fill the big jug and pour into the small jug until it is full. The big jug now holds (big − small).
- To be sure of the **fewest** steps, list every amount you can reach after 1 step, 2 steps, 3 steps… The first row where the target appears gives the fewest steps.
- **Fake coin on a balance:** each weighing has 3 results (left side down, right side down, balance). If we know the fake is lighter (or know it is heavier), 1 weighing finds it among 3 coins, 2 weighings among 9 coins, 3 weighings among 27 coins. Split the coins into 3 groups as equal as possible.
- **Weights:** on one pan only, weights of 1, 2 and 4 kg can weigh every whole amount from 1 to 7 kg. If weights may go on both pans (a weight beside the goods counts as "minus"), weights of 1, 3 and 9 kg can weigh every whole amount from 1 to 13 kg.
- **Matchsticks and river crossings:** read the rules carefully. After every move or trip, check that nothing breaks a rule.

## Worked examples

:::example Easy
Mai has a 4-litre jug, a 7-litre jug and a water tap. The jugs have no marks. How can Mai get exactly 6 l of water? What is the fewest number of steps?

**Solution.**

Use the trick: fill the 7 l jug, pour into the 4 l jug, and 3 l stay in the big jug. Then use the 3 l to leave exactly 1 l of room in the small jug.

| Step | Action | 4 l jug | 7 l jug |
| --- | --- | --- | --- |
| 0 | Start | 0 | 0 |
| 1 | Fill the 7 l jug | 0 | 7 |
| 2 | Pour 7 l jug into 4 l jug | 4 | 3 |
| 3 | Empty the 4 l jug | 0 | 3 |
| 4 | Pour 7 l jug into 4 l jug | 3 | 0 |
| 5 | Fill the 7 l jug | 3 | 7 |
| 6 | Pour 7 l jug into 4 l jug until it is full | 4 | 6 |

The 4 l jug had room for only 1 l, so 6 l stay in the 7 l jug.
Why 5 steps are not enough: list every new pair (4 l jug, 7 l jug) we can reach, step by step. Pairs already found earlier are not written again.

| After | (4-litre jug, 7-litre jug) |
|---|---|
| 1 step | (4, 0), (0, 7) |
| 2 steps | (0, 4), (4, 7), (4, 3) |
| 3 steps | (4, 4), (0, 3) |
| 4 steps | (1, 7), (3, 0) |
| 5 steps | (1, 0), (3, 7) |
| 6 steps | (0, 1), **(4, 6)**, 6 litres appear |

No pair with 6 l appears before step 6, so 6 steps is the fewest.

**Answer:** 6 steps (table above).
:::

:::example Medium
There are 9 coins that look the same. One of them is fake and lighter than the others; the 8 real coins weigh the same. Using a balance with no weights, find the fake coin in 2 weighings. Why is 1 weighing not enough?

**Solution.**

1. Split the coins into 3 groups of 3: group A, group B, group C.
2. Weighing 1: A on the left pan, B on the right pan.
   - If the left pan goes up, A is lighter: the fake is in A.
   - If the right pan goes up, the fake is in B.
   - If they balance, the fake is in C.
3. Weighing 2: take the 3 coins of that group. Put one coin on each pan. The pan that goes up holds the fake. If they balance, the fake is the third coin.
4. Why not 1 weighing: one weighing has only 3 possible results, but the fake could be any of 9 coins. 3 results cannot point to 9 different coins.

**Answer:** 2 weighings: 3 against 3, then 1 against 1.
:::

:::example Harder
Bác Tư must take a dog, a chicken and a sack of rice across a river. The boat holds Bác Tư and only one more thing. Only Bác Tư can row. If the dog and the chicken are left on a bank without Bác Tư, the dog chases the chicken. If the chicken and the rice are left without Bác Tư, the chicken eats the rice. How can everything cross safely? What is the fewest number of crossings? (One crossing = one trip of the boat, in either direction.)

**Solution.**

| Trip | In the boat | Near bank | Far bank |
| --- | --- | --- | --- |
| 0 | – | Tư, dog/chó, chicken/gà, rice/gạo | – |
| 1 → | Tư + chicken/gà | dog/chó, rice/gạo | Tư, chicken/gà |
| 2 ← | Tư | Tư, dog/chó, rice/gạo | chicken/gà |
| 3 → | Tư + dog/chó | rice/gạo | Tư, dog/chó, chicken/gà |
| 4 ← | Tư + chicken/gà | Tư, chicken/gà, rice/gạo | dog/chó |
| 5 → | Tư + rice/gạo | chicken/gà | Tư, dog/chó, rice/gạo |
| 6 ← | Tư | Tư, chicken/gà | dog/chó, rice/gạo |
| 7 → | Tư + chicken/gà | – | Tư, dog/chó, chicken/gà, rice/gạo |

After every trip, the bank without Bác Tư never has dog + chicken or chicken + rice. So the plan is safe.
Why fewer than 7 trips fail:
1. The boat must end on the far bank, so the number of trips is odd: 1, 3, 5 or 7…
2. Each trip across carries at most one thing. With 1 or 3 trips there are at most 2 trips across, so at most 2 things cross. Not enough.
3. With 5 trips there are 3 trips across and 2 trips back. All 3 things must cross, so every trip across carries one thing and both trips back are empty.
4. Trip 1 must carry the chicken (taking the dog leaves chicken + rice; taking the rice leaves dog + chicken). Trip 2 is empty. Trip 3 carries the dog or the rice. Trip 4 is empty, so the chicken is left on the far bank with the dog or the rice. Not allowed.
So 7 trips is the fewest.

**Answer:** 7 crossings (table above).
:::

## Common mistakes

:::warning
- In jug puzzles, "pouring half a jug" or guessing by eye. Only the three allowed actions count.
- In coin puzzles, splitting the coins into 2 groups. Then the "balance" result is wasted. Use 3 groups.
- In river puzzles, checking only the bank where the boat arrives and forgetting the bank it just left.
:::

## Practice

Jug rules for Problems 1, 5 and 9 are the ones in the Key idea. Matchstick rules for Problems 4 and 12: in Roman numerals I = 1, V = 5, X = 10. Each I is one stick. V and X are two sticks each and must stay as they are. The + sign is one lying stick and one standing stick; the − sign is one lying stick; the = sign stays as it is. A move means: pick up one standing stick (an I, or the standing stick of a +) and put it down either as a new I somewhere in a number, or across a − to make it a +. Numbers must be written the usual Roman way (4 is IV, not IIII).

### Level 1: Warm-up

:::exercise
You have a 3 l jug, a 4 l jug and a tap. How can you get exactly 1 l of water in 2 steps?

::solution
Steps (3 l jug, 4 l jug): (0, 4) → (3, 1). The 3 l jug takes 3 l, so 4 − 3 = 1 l stays.

**Answer:** Fill the 4 l jug, then pour it into the 3 l jug; 1 l is left in the 4 l jug.
:::

:::exercise
There are 3 bags of sugar that look the same. Two bags weigh the same and one bag is lighter. Using a balance with no weights, how can you find the lighter bag in 1 weighing?

::solution
If one pan goes up, the bag on it is the lighter one. If the pans balance, the two bags on the balance are equal, so the bag left on the table is the lighter one.

**Answer:** Put one bag on each pan.
:::

:::exercise
Grandma has a balance and three weights: 1 kg, 2 kg and 4 kg (one of each). The weights may only go on the pan opposite the rice.
a) How can Grandma weigh exactly 6 kg of rice?
b) What is the heaviest amount of rice Grandma can weigh in one go?
A. 4 kg
B. 6 kg
C. 7 kg
D. 8 kg

::solution
a) Put 2 kg + 4 kg = 6 kg on one pan and add rice to the other pan until it balances. b) All three weights: 1 + 2 + 4 = 7 kg. (In fact every amount from 1 to 7 kg works: 1, 2, 1 + 2, 4, 1 + 4, 2 + 4, 1 + 2 + 4.)

**Answer:** a) Use the 2 kg and 4 kg weights; b) C (7 kg).
:::

:::exercise
This matchstick equation is wrong: IV + II = IV. Move one stick (follow the matchstick rules above) to make it correct. Write the new equation.

::solution
Take the I that stands to the left of the V in the answer IV and put it to the right of the V. The answer becomes VI. Now 4 + 2 = 6 is correct.

**Answer:** IV + II = VI (4 + 2 = 6).
:::

### Level 2: Practice

:::exercise
You have a 4 l jug, a 9 l jug and a tap. Show how to get exactly 3 l of water. (It can be done in 6 steps.) Write your steps in a table.

::solution
Fill the small jug again and again into the big one; the last pour has room for only 1 l.

| Step | Action | 4 l | 9 l |
| --- | --- | --- | --- |
| 1 | Fill 4 l | 4 | 0 |
| 2 | Pour 4 l → 9 l | 0 | 4 |
| 3 | Fill 4 l | 4 | 4 |
| 4 | Pour 4 l → 9 l | 0 | 8 |
| 5 | Fill 4 l | 4 | 8 |
| 6 | Pour 4 l → 9 l until full | 3 | 9 |

**Answer:** 6 steps, ending with 3 l in the 4 l jug.
:::

:::exercise
There are 8 coins that look the same. One is fake and lighter; the other 7 weigh the same. Using a balance with no weights, show how to find the fake coin in 2 weighings.

::solution
Weighing 1: coins 1, 2, 3 against coins 4, 5, 6. If one side goes up, the fake is among those 3 coins: weigh two of them, 1 against 1; the one that goes up is fake, and if they balance it is the third. If weighing 1 balances, the fake is coin 7 or 8: weigh 7 against 8, and the one that goes up is fake.

**Answer:** Weigh 3 against 3, then 1 against 1.
:::

:::exercise
A shop has a balance and three weights: 1 kg, 3 kg and 9 kg. Now the weights may go on either pan.
a) How can the shopkeeper weigh exactly 5 kg of rice?
b) How can the shopkeeper weigh exactly 11 kg of rice?
c) What is the heaviest amount of rice that can be weighed in one go?

::solution
a) Rice + 1 + 3 = 9, so rice = 5 kg. b) Rice + 1 = 9 + 3 = 12, so rice = 11 kg. c) All weights on the pan opposite the rice: 1 + 3 + 9 = 13 kg.

**Answer:** a) 9 kg on one pan, 1 kg + 3 kg with the rice; b) 9 kg + 3 kg on one pan, 1 kg with the rice; c) 13 kg.
:::

:::exercise
Dad and two children, Na and Bin, must cross a river in a small boat. The boat can carry Dad alone, or one child, or two children – but never Dad with a child. Everyone can row. What is the fewest number of crossings to get all three across? Show the crossings and explain why fewer is impossible.

::solution
(1) Na and Bin cross. (2) Na comes back. (3) Dad crosses. (4) Bin comes back. (5) Na and Bin cross. Fewer is impossible: the number of crossings is odd. One crossing carries at most 2 people, so 1 crossing is not enough. With 3 crossings (2 over, 1 back), at most 2 + 2 − 1 = 3 people end up across, so both trips over must carry 2 people. But Dad never travels with anyone, so Dad would never cross.

**Answer:** 5 crossings.
:::

### Level 3: Challenge

:::exercise
A 10 l bucket is full of water. There are also an empty 7 l jug and an empty 3 l jug. There is no tap, and no water may be thrown away. Using only pouring (pour from one container into another until the first is empty or the second is full), split the water into two equal parts of 5 l. (It can be done in 9 pours.)

::solution
| Pour | Action | 10 l | 7 l | 3 l |
| --- | --- | --- | --- | --- |
| 0 | Start | 10 | 0 | 0 |
| 1 | 10 → 7 | 3 | 7 | 0 |
| 2 | 7 → 3 | 3 | 4 | 3 |
| 3 | 3 → 10 | 6 | 4 | 0 |
| 4 | 7 → 3 | 6 | 1 | 3 |
| 5 | 3 → 10 | 9 | 1 | 0 |
| 6 | 7 → 3 | 9 | 0 | 1 |
| 7 | 10 → 7 | 2 | 7 | 1 |
| 8 | 7 → 3 | 2 | 5 | 3 |
| 9 | 3 → 10 | 5 | 5 | 0 |

The total is always 10 l, so we only need to check that no jug ever holds more than it can.

**Answer:** 9 pours, ending with 5 l in the bucket and 5 l in the 7 l jug.
:::

:::exercise
There are 5 bags of coins, numbered 1 to 5, with many coins in each bag. Real coins weigh 10 g each. One whole bag is fake: every coin in it weighs 9 g. You have a digital scale that shows the exact weight, and you may use it only once. Lan takes 1 coin from bag 1, 2 coins from bag 2, 3 coins from bag 3, 4 coins from bag 4 and 5 coins from bag 5, and weighs all these coins together. The scale shows 147 g. Which bag is fake? Explain.

::solution
Lan weighed 1 + 2 + 3 + 4 + 5 = 15 coins. If all were real, they would weigh 150 g. Each fake coin is 1 g lighter. The scale shows 147 g, which is 3 g less, so there are 3 fake coins. Only bag 3 gave 3 coins, so bag 3 is fake.

**Answer:** Bag 3.
:::

:::exercise
There are 10 coins that look the same. One is fake and heavier; the other 9 weigh the same. Using a balance with no weights, what is the fewest number of weighings that is always enough to find the fake coin?
A. 2
B. 3
C. 4
D. 5

::solution
2 weighings are not enough: they give at most 3 × 3 = 9 different results, but the fake could be any of 10 coins. 3 weighings work: weigh 3 against 3. If one side goes down, the fake is among those 3 – weigh 1 against 1 (2 weighings in all). If they balance, the fake is among the other 4: weigh 1 against 1; if one goes down, done; if they balance, weigh the last 2 coins, 1 against 1 (3 weighings in all).

**Answer:** B (3 weighings).
:::

:::exercise
This matchstick equation is wrong: VI + III = IV. Move one stick (follow the matchstick rules above) to make it correct. Write the new equation.

::solution
Take the standing stick out of the + sign, so it becomes −. Put that stick after VI to make VII. Now 7 − 3 = 4 is correct.

**Answer:** VII − III = IV (7 − 3 = 4).
:::
