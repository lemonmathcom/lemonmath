---
title: Dividing a four-digit number by a one-digit number
description: Learn to divide a four-digit number by a one-digit number from left to right, with and without a remainder, and check the answer by multiplying.
minutes: 20
---

:::goals
- Divide a four-digit number by a one-digit number, for example $1\,248\div4$.
- Divide correctly when a $0$ appears in the quotient, for example $6\,084\div6$.
- Do a division with a remainder and see that the remainder is always smaller than the divisor.
- Check a division by multiplying, and solve word problems with division.
:::

Imagine a primary school sharing $1\,248$ exercise books equally among $4$ classes. How would you find out how many books each class gets?

Look at the thousands digit in $1\,248$. There aren’t enough thousands to give each class a whole thousand. Exchange the thousand for hundreds and combine them with the hundreds you already have. Keep dividing down to the ones.

## Let's explore

Split $1\,248$ into $12$ hundreds, $4$ tens and $8$ ones. How much of each part goes to each of the $4$ classes?

- $12$ hundreds $\div4=3$ hundreds.
- $4$ tens $\div4=1$ ten.
- $8$ ones $\div4=2$ ones.

Putting it together: $3$ hundreds $+$ $1$ ten $+$ $2$ ones $=312$. So $1\,248\div4=312$.

![Sharing 1,248 into four equal parts gives 3 hundreds, 1 ten and 2 ones, or 312, in each part.](/assets/img/lesson-figures/share-1248-by-four.svg)

Why do we take $12$ hundreds? Because there is only $1$ thousand, and $1$ cannot be divided by $4$. We exchange $1$ thousand for $10$ hundreds and add the $2$ hundreds we already have, which gives $12$ hundreds. In short:

- $12\div4=3$, write $3$. We have $3\times4=12$ and $12-12=0$.
- Bring down $4$: $4\div4=1$, write $1$. We have $1\times4=4$ and $4-4=0$.
- Bring down $8$: $8\div4=2$, write $2$.

Each class gets $312$ books. Check by multiplying: $312\times4=1\,248$. Correct.

## Dividing a four-digit number by a one-digit number

:::theorem How to divide a four-digit number by a one-digit number
To divide a four-digit number by a one-digit number, we work from left to right, one place at a time:
1. Divide the first digit by the divisor. If that digit is smaller than the divisor, take the first two digits.
2. Write the quotient digit, multiply it by the divisor, and subtract to find the remainder.
3. Bring down the next digit next to the remainder, and divide again.
4. Repeat until the ones place. The final remainder is always smaller than the divisor.
:::

If the final remainder is $0$, the division is exact. If it is not $0$, the division has a remainder, and we write "remainder" after the quotient. To check, multiply the quotient by the divisor and add the remainder: the result must equal the dividend.

We start with a division where every digit divides exactly.

:::example Work out $4\,862\div2$
**Solution.** Every digit of the dividend is divisible by $2$:

$4\div2=2$; $8\div2=4$; $6\div2=3$; $2\div2=1$.

So $4\,862\div2=2\,431$.
:::

Now the first digit is smaller than the divisor, so we take the first two digits.

:::example Work out $3\,645\div5$
**Solution.** Since $3<5$, we take $36$ to divide by $5$:

$36\div5=7$ (remainder $1$), because $7\times5=35$. Bring down $4$ to make $14$; $14\div5=2$ (remainder $4$), because $2\times5=10$. Bring down $5$ to make $45$; $45\div5=9$ (remainder $0$).

So $3\,645\div5=729$.
:::

Next, a $0$ appears in the dividend.

:::example Work out $5\,408\div4$
**Solution.** We divide step by step:

$5\div4=1$ (remainder $1$). Bring down $4$ to make $14$; $14\div4=3$ (remainder $2$). Bring down $0$ to make $20$; $20\div4=5$ (remainder $0$). Bring down $8$ to make $8$; $8\div4=2$.

So $5\,408\div4=1\,352$.
:::

Sometimes a $0$ appears in the quotient. Take care not to miss it.

:::example Work out $6\,084\div6$
**Solution.** We divide step by step:

$6\div6=1$ (remainder $0$). Bring down $0$ to make $0$; $0\div6=0$, write $0$ in the quotient. Bring down $8$ to make $8$; $8\div6=1$ (remainder $2$). Bring down $4$ to make $24$; $24\div6=4$.

So $6\,084\div6=1\,014$.

**Check.** $1\,014\times6=6\,084$. Correct.
:::

Now a division with a remainder.

:::example Work out $7\,589\div8$
**Solution.** Since $7<8$, we take $75$ to divide by $8$:

$75\div8=9$ (remainder $3$), because $9\times8=72$. Bring down $8$ to make $38$; $38\div8=4$ (remainder $6$), because $4\times8=32$. Bring down $9$ to make $69$; $69\div8=8$ (remainder $5$), because $8\times8=64$.

So $7\,589\div8=948$ (remainder $5$).

**Check.** $948\times8=7\,584$ and $7\,584+5=7\,589$. Correct, and the remainder $5$ is smaller than the divisor $8$.
:::

Finally, a problem where the remainder matters. We work in four steps: understand, plan, solve, look back.

:::example Packing story books into boxes
A library (made-up numbers) has $4\,003$ story books. They are packed into boxes of $9$ books each. What is the smallest number of boxes needed to pack all the books?

**Understand.** We are told the total number of books and the number of books in each box. We are asked for the smallest number of boxes that holds all of them.

**Plan.** The books are shared into equal boxes, so we divide: $4\,003\div9$. The remainder tells us how many books are left without a box.

**Solve.**

Solution

We have $4\,003\div9=444$ (remainder $7$).

So $444$ boxes are full and $7$ books are left over, which need $1$ more box.

The smallest number of boxes needed is:
$$444+1=445\ \text{(boxes)}.$$
Answer: $445$ boxes.

**Look back.** If we used only the quotient, we would leave out $7$ books. Check: $444\times9=3\,996$ and $3\,996+7=4\,003$. Correct. Think about what happens if the remainder is $0$: then exactly $444$ boxes are enough.
:::

**Connection.** Division is the inverse operation of multiplication: if $a\div b=c$ then $c\times b=a$. You can use this to check a division and to find an unknown factor.

:::warning Mistakes to watch out for
- **Missing a $0$ in the quotient.** **Incorrect** $6\,084\div6=114$. **Why?** After bringing down $0$, $0$ divided by $6$ is $0$, but the $0$ was not written in the quotient. **Correction** $6\,084\div6=1\,014$.
- **A remainder that is not smaller than the divisor.** **Incorrect** $7\,589\div8=947$ (remainder $13$). **Why?** The remainder $13$ can still be divided by $8$, so the quotient must be increased. **Correction** $7\,589\div8=948$ (remainder $5$).
- **No unit in a word problem.** Wrong: "Answer: $445$". Right: "Answer: $445$ boxes".
:::

## Key terms

:::terms
- division | phép chia
- dividend | số bị chia
- divisor | số chia
- quotient | thương
- remainder | số dư
- exact division | phép chia hết
- division with a remainder | phép chia có dư
- bring down the next digit | hạ chữ số
- multiplication | phép nhân
- check | thử lại
:::

## Summary

- To divide a four-digit number by a one-digit number, work **from left to right**, one place at a time. If the first digit is smaller than the divisor, take the first two digits.
- Write one digit of the quotient, multiply it by the divisor and subtract to find the remainder. Then bring down the next digit.
- When you bring down a $0$, the next quotient digit might be $0$. Be sure to write it in its place.
- The remainder is always smaller than the divisor. Check: quotient $\times$ divisor $+$ remainder $=$ dividend.

Dividing a big number is just repeating small steps: divide, multiply, subtract, bring down. Work slowly and carefully and you will reach the right answer.

## Practice

**A question to start with.** Are there enough thousands to give each of four groups a whole thousand?

:::exercise
Work out: $3\,628\div4$.

::hint
**What you need:** divide from left to right, one place at a time.

**Steps:**
1. The first digit is smaller than the divisor. Start by dividing $36$ by $4$.
2. Bring down one digit at a time. What goes in the tens place of the quotient?

::solution
We divide $3\,628$ by $4$ step by step from left to right.

Since $3<4$, we take $36$ and divide by $4$: $36\div4=9$, write $9$; $9\times4=36$, $36-36=0$, remainder $0$.

Bring down $2$ to make $2$; $2\div4=0$, write $0$; remainder $2$.

Bring down $8$ to make $28$; $28\div4=7$, write $7$; $7\times4=28$, remainder $0$.

Check: $907\times4=3\,628$. Correct.

So $3\,628\div4=907$.

**Answer.** $907$.
:::

:::exercise
Work out: $8\,436\div6$.

::hint
**What you need:** if the first digit is smaller than the divisor, take the first two digits.

**Steps:**
1. The first digit is large enough to start. Divide $8$ by $6$.
2. Bring down each digit, and remember to write $0$ in the quotient when needed.

::solution
We divide $8\,436$ by $6$ step by step from left to right.

Take $8$ and divide by $6$: $8\div6=1$, write $1$; $1\times6=6$, $8-6=2$, remainder $2$.

Bring down $4$ to make $24$; $24\div6=4$, write $4$; $4\times6=24$, remainder $0$.

Bring down $3$ to make $3$; $3\div6=0$, write $0$; remainder $3$.

Bring down $6$ to make $36$; $36\div6=6$, write $6$; $6\times6=36$, remainder $0$.

Check: $1\,406\times6=8\,436$. Correct.

So $8\,436\div6=1\,406$.

**Answer.** $1\,406$.
:::

:::exercise
Work out: $9\,125\div5$.

::hint
**What you need:** check by multiplying.

**Steps:**
1. Start by dividing $9$ by $5$. How many thousands are left over?
2. Bring down each digit in turn and keep dividing. Check by multiplying at the end.

::solution
We divide $9\,125$ by $5$ step by step from left to right.

Take $9$ and divide by $5$: $9\div5=1$, write $1$; $1\times5=5$, $9-5=4$, remainder $4$.

Bring down $1$ to make $41$; $41\div5=8$, write $8$; $8\times5=40$, $41-40=1$, remainder $1$.

Bring down $2$ to make $12$; $12\div5=2$, write $2$; $2\times5=10$, $12-10=2$, remainder $2$.

Bring down $5$ to make $25$; $25\div5=5$, write $5$; $5\times5=25$, remainder $0$.

Check: $1\,825\times5=9\,125$. Correct.

So $9\,125\div5=1\,825$.

**Answer.** $1\,825$.
:::

:::exercise
Work out: $5\,237\div7$.

::hint
**What you need:** the remainder is always smaller than the divisor.

**Steps:**
1. Take the first two digits together and divide $52$ by $7$.
2. After the last step, is your remainder smaller than the divisor?

::solution
We divide $5\,237$ by $7$ step by step from left to right.

Since $5<7$, we take $52$ and divide by $7$: $52\div7=7$, write $7$; $7\times7=49$, $52-49=3$, remainder $3$.

Bring down $3$ to make $33$; $33\div7=4$, write $4$; $4\times7=28$, $33-28=5$, remainder $5$.

Bring down $7$ to make $57$; $57\div7=8$, write $8$; $8\times7=56$, $57-56=1$, remainder $1$.

Check: $748\times7=5\,236$ and $5\,236+1=5\,237$. Correct.

So $5\,237\div7=748$ (remainder $1$).

**Answer.** $748$ (remainder $1$).
:::

:::exercise
Find $x$: $x\times6=4\,614$.

::hint
**What you need:** an unknown factor equals the product divided by the known factor.

**Steps:**
1. To find the missing factor, write $x=4\,614\div6$.
2. Divide, then check.

::solution
In a multiplication, an unknown factor equals the product divided by the known factor. From $x\times6=4\,614$ we have
$$x=4\,614\div6.$$

We divide $4\,614$ by $6$: take $46$ and divide by $6$ to get $7$, remainder $4$ (since $7\times6=42$); bring down $1$ to make $41$, $41\div6=6$, remainder $5$ (since $6\times6=36$); bring down $4$ to make $54$, $54\div6=9$, remainder $0$.

Hence $x=769$.

Check: $769\times6=4\,614$. Correct.

So $x=769$.

**Answer.** $x=769$.
:::

:::exercise
A water plant (made-up numbers) shares $3\,648$ litres of water equally among $4$ tanks. How many litres of water does each tank get?

::hint
**What you need:** "shares equally" means use division.

**Steps:**
1. Each tank gets the same amount. Do you know the total number of litres and the number of tanks?
2. How do we solve it? Divide $3\,648$ by $4$.
3. Check: multiply your answer by $4$.

::solution
Solution

The $3\,648$ litres are shared equally among $4$ tanks, so the number of litres in each tank is:
$$3\,648\div4=912\ \text{(litres)}.$$

Check: $912\times4=3\,648$.

So each tank gets $912$ litres of water.

**Answer.** $912$ litres of water.
:::

:::exercise
A bakery (made-up numbers) has $2\,500$ cakes. They are packed into boxes of $6$ cakes each. What is the smallest number of boxes needed to pack all the cakes?

::hint
**What you need:** the remainder tells you how many cakes are left without a box.

**Steps:**
1. Work out $2\,500\div6$. The quotient counts full boxes. What does the remainder count?
2. Will the leftover cakes need another box?

::solution
Solution

To find the number of full boxes, we divide the number of cakes by the number of cakes in each box. We have $2\,500\div6=416$ (remainder $4$), because $416\times6=2\,496$ and $2\,500-2\,496=4$.

So $416$ boxes are full and $4$ cakes are left over. These $4$ cakes still have to be packed, so we need $1$ more box. The smallest number of boxes is:
$$416+1=417\ \text{(boxes)}.$$

So at least $417$ boxes are needed to pack all the cakes.

**Answer.** $417$ boxes.
:::

:::exercise
Remember the lesson on multiplying a four-digit number by a one-digit number. We know $1\,507\times3=4\,521$. Without setting out, find $4\,521\div3$ and $4\,521\div1\,507$.

::hint
**What you need:** if $a\times b=c$ then $c\div b=a$ and $c\div a=b$.

**Steps:**
1. Point to the product and the two factors in the multiplication.
2. Divide the product by each factor in turn. Which two divisions do you get?

::solution
We know that $1\,507\times3=4\,521$. In a multiplication, dividing the product by one factor gives the other factor.

Dividing the product by the factor $3$ gives the factor $1\,507$, so $4\,521\div3=1\,507$.

Dividing the product by the factor $1\,507$ gives the factor $3$, so $4\,521\div1\,507=3$.

So $4\,521\div3=1\,507$ and $4\,521\div1\,507=3$.

**Answer.** $4\,521\div3=1\,507$ and $4\,521\div1\,507=3$.
:::

:::exercise
Lan works out $4\,208\div4=152$. Use multiplication to check Lan's answer. If it is wrong, correct it.

::hint
**What you need:** quotient $\times$ divisor must equal the dividend.

**Steps:**
1. Check Lan’s quotient by working out $152\times4$.
2. If the product differs from $4\,208$, divide again. Watch the hundreds place carefully.

::solution
We have $152\times4=608$, which is not $4\,208$, so Lan's answer is wrong. Dividing again: $4\div4=1$; bring down $2$, $2\div4=0$, write $0$; bring down $0$ to make $20$, $20\div4=5$; bring down $8$ to make $8$, $8\div4=2$. So $4\,208\div4=1\,052$.

**Check.** $1\,052\times4=4\,208$. Correct.

**Answer.** Lan is wrong; the correct answer is $1\,052$.
:::

:::exercise Challenge
A number divided by $6$ gives a quotient of $724$ and a remainder of $5$. Find the number.

::hint
**What you need:** dividend equals quotient times divisor, plus the remainder.

**Steps:**
1. To find the dividend, start by multiplying the quotient by the divisor. Work out $724\times6$.
2. Add the remainder of $5$ to the product you just found.

::solution
In a division with a remainder, the dividend equals the quotient times the divisor plus the remainder. The remainder $5$ is less than the divisor $6$, so this division makes sense.

We have $724\times6=4\,344$. The number is:
$$4\,344+5=4\,349.$$

Check: $4\,349\div6=724$ (remainder $5$), because $6\times724=4\,344$ and $4\,349-4\,344=5$. Correct.

So the number is $4\,349$.

**Answer.** $4\,349$.
:::

## Mini test

:::quiz
::mc TH
$7\,248\div6$ equals
A. $128$.
B. $1\,280$.
C. $43\,488$.
D. $1\,208$.
::key D
$7\div6=1$ (remainder $1$); $12\div6=2$; $4\div6=0$ (remainder $4$), write $0$; $48\div6=8$. Option A leaves out the $0$, option B puts the $0$ in the wrong place, and option C is the multiplication.

::mc TH
$5\,000\div8$ equals
A. $625$.
B. $600$ (remainder $200$).
C. $6\,250$.
D. $62$.
::key A
$50\div8=6$ (remainder $2$); $20\div8=2$ (remainder $4$); $40\div8=5$. Option B has a remainder larger than the divisor, option C has an extra $0$, and option D is missing a digit.

::mc TH
$3\,150$ eggs are shared equally into $9$ trays. Each tray gets
A. $35$ eggs.
B. $350$ eggs.
C. $28\,350$ eggs.
D. $305$ eggs.
::key B
$31\div9=3$ (remainder $4$); $45\div9=5$; $0\div9=0$. So each tray gets $350$ eggs. Option A leaves out the last $0$, option D puts the $0$ in the wrong place, and option C is the multiplication.

::mc VD
$9\,407\div5$ equals
A. $1\,880$ (remainder $7$).
B. $1\,881$.
C. $1\,881$ (remainder $2$).
D. $1\,882$.
::key C
$9\,407\div5=1\,881$ (remainder $2$), because $1\,881\times5=9\,405$ and $9\,405+2=9\,407$. Option A has a remainder larger than the divisor, option B leaves out the remainder, and option D rounds up.

::tf TH TH TH TH
Look at the division $7\,305\div5$.
a) The quotient has four digits.
b) $7\,305\div5=1\,416$.
c) This division has a remainder.
d) $1\,461\times5=7\,305$.
::key T F F T
a) True: $7\,305\div5=1\,461$, which has four digits. b) False: $1\,416\times5=7\,080$, which is not $7\,305$. c) False: the final remainder is $0$, so the division is exact. d) True: $1\,461\times5=7\,305$.

::sa TH
Work out $8\,096\div8$.
::key 1012
$8\div8=1$; $0\div8=0$, write $0$; $9\div8=1$ (remainder $1$); $16\div8=2$. So $8\,096\div8=1\,012$.

::sa VD
Find the remainder of the division $6\,500\div7$.
::key 4
$6\,500\div7=928$ (remainder $4$), because $928\times7=6\,496$ and $6\,500-6\,496=4$.

::sa TH
Lan shares $2\,408$ sunflower seeds equally into $4$ packets for planting. How many sunflower seeds are in each packet?
::key 602
Divide from left to right: $2\,408\div4=602$ seeds. Each packet has $602$ sunflower seeds.
:::
