---
title: Review: calculations with natural numbers
description: Review adding, subtracting, multiplying and dividing natural numbers, the order of operations, quick-calculation laws and multi-step word problems.
minutes: 15
---

:::goals
- Add, subtract, multiply and divide natural numbers with many digits, and check the answer.
- Follow the correct order of operations, including brackets.
- Use the commutative, associative and distributive laws to calculate quickly.
- Solve multi-step word problems and write them as one expression.
:::

Class 5A collects $235$ books for the library in the first week and $179$ more in the second. The librarian packs them equally into $9$ boxes. How many books go in each box?

Before you can share the books equally, you need to know how many the class collected over both weeks. Should you add first or divide first? Let’s review the four operations and see how to write both steps in a single expression.

## Let's explore

Try writing out each step in your notebook, then compare your work with the steps below.

- Books in the two weeks: $235+179=414$.
- Books in each box: $414\div9=46$.

How can you show that the addition comes first when you write both steps together? Put the addition inside **brackets**.
$$(235+179)\div9=414\div9=46.$$

Try taking the brackets away. Then $235+179\div9$ would work out $179\div9$ first, and the answer would be wrong. Many people slip here: the same numbers in a different order give a different answer. So we need one rule for the order of the operations.

:::theorem The order of operations
1. Only addition and subtraction (or only multiplication and division): work from left to right.
2. All four operations and no brackets: **multiply and divide first; add and subtract after**.
3. Brackets: work out **the brackets first**.
:::

When can we regroup numbers to make a calculation easier? The picture below shows the distributive law for $6\times(40+3)$.

:::diagram The distributive law: 6 × (40 + 3)
alt: A rectangle of height 6 split into two parts: the part of width 40 has area 6 × 40 and the part of width 3 has area 6 × 3
point P 0,0 ""
point Q 4,0 ""
point R 5.6,0 ""
point S 0,2 ""
point T 4,2 ""
point U 5.6,2 ""
polygon P Q T S
polygon Q R U T
label 2,1 "6 × 40"
label 4.8,1 "6 × 3"
label 2,-0.5 "40"
label 4.8,-0.5 "3"
label -0.5,1 "6"
:::

You can find the area of the whole rectangle in one go, or in parts and then add. The whole rectangle has area $6\times(40+3)=6\times43=258$, which is also $6\times40+6\times3=240+18=258$. Both ways give the same answer, and that is why the distributive law works.

:::theorem Three laws of arithmetic
- Commutative: $a+b=b+a$ and $a\times b=b\times a$.
- Associative: $(a+b)+c=a+(b+c)$ and $(a\times b)\times c=a\times(b\times c)$.
- Distributive: $a\times(b+c)=a\times b+a\times c$.
:::

## Examples

We start with adding and subtracting, where carrying and exchanging are the places most slips happen.

:::example Adding and subtracting large numbers
Work out a) $4\,586+3\,729$; b) $7\,002-3\,458$.

**Solution.** Set out the sum in columns and work from the ones; carry when adding, exchange when subtracting:
$$\begin{array}{r}4\,586\\+\ 3\,729\\\hline 8\,315\end{array}\qquad\qquad\begin{array}{r}7\,002\\-\ 3\,458\\\hline 3\,544\end{array}$$
In part b, the tens and hundreds digits are both $0$, so you exchange from the thousands.

So $4\,586+3\,729=8\,315$ and $7\,002-3\,458=3\,544$.

**Check.** $3\,544+3\,458=7\,002$. Correct.
:::

Multiplying and dividing also go step by step: multiply place by place and add the partial products, and divide from the left.

:::example Multiplying and dividing
Work out a) $537\times48$; b) $2\,184\div7$.

**Solution.** Part a: multiply $537$ by $8$ and then by $40$, and add the two partial products:
$$537\times48=537\times8+537\times40=4\,296+21\,480=25\,776.$$
Part b: divide from the left: $21\div7=3$; bring down $8$, $8\div7=1$ remainder $1$; bring down $4$ to make $14$, $14\div7=2$. So $2\,184\div7=312$.

**Check.** $312\times7=2\,184$. Correct.
:::

When an expression has many operations, pause and ask yourself which one must come first.

:::example Working out an expression
Work out a) $84-12\times5+36\div4$; b) $120\div(18-6)\times4$.

**Solution.** Part a has no brackets, so multiply and divide first:
$$\begin{aligned}84-12\times5+36\div4&=84-60+9\\&=24+9\\&=33.\end{aligned}$$
Part b: brackets first, then divide and multiply from left to right:
$$\begin{aligned}120\div(18-6)\times4&=120\div12\times4\\&=10\times4\\&=40.\end{aligned}$$
So the two expressions have values $33$ and $40$.
:::

Sometimes the numbers are "friendly". Look for numbers that make a round number together, then use the laws to calculate quickly.

:::example Quick calculation
Work out a) $25\times37\times4$; b) $6\times43+6\times57$.

**Solution.** Part a: swap $37$ and $4$, then group $25\times4=100$:
$$25\times37\times4=(25\times4)\times37=100\times37=3\,700.$$
Part b: the two products share the factor $6$, so take $6$ out as a common factor:
$$6\times43+6\times57=6\times(43+57)=6\times100=600.$$
So the answers are $3\,700$ and $600$.
:::

:::example Getting ready for the class party
Class 5A has $36$ children. At the party, each child gets $2$ cakes and $1$ glass of orange juice. A box holds $8$ cakes and costs $45\,000$ dong. A bottle of juice fills $6$ glasses and costs $18\,000$ dong. How many boxes of cakes and bottles of juice should the class buy, and how much will it all cost?

**Solution.** The number of cakes needed is $2\times36=72$. The number of boxes is:
$$72\div8=9\ (\text{boxes}).$$

The number of bottles is:
$$36\div6=6\ (\text{bottles}).$$

The total cost is:
$$45\,000\times9+18\,000\times6=405\,000+108\,000=513\,000\ (\text{dong}).$$

So the class should buy $9$ boxes of cakes and $6$ bottles of juice, for $513\,000$ dong in total.
:::

:::warning Mistakes to watch out for
- **Going left to right when there is multiplication.** **Incorrect** $18+6\times4=24\times4=96$. **Why?** Multiplication must be done before addition. **Correction** $18+6\times4=18+24=42$.
- **Forgetting to exchange when there is a $0$ digit.** **Incorrect** $7\,002-3\,458=4\,456$. **Why?** In each column you took the smaller digit from the larger, instead of exchanging from the next column. **Correction** $7\,002-3\,458=3\,544$.
- **Forgetting a $0$ in the quotient.** **Incorrect** $1\,260\div6=21$. **Why?** $6\times21=126$, not $1\,260$. **Correction** $1\,260\div6=210$.
:::

## Key terms

:::terms
- factor | thừa số
- dividend | số bị chia
- divisor | số chia
- quotient | thương
- remainder | số dư
- expression | biểu thức
- order of operations | thứ tự thực hiện phép tính
- commutative law | tính chất giao hoán
- associative law | tính chất kết hợp
- distributive law | tính chất phân phối
:::

## Summary

- When adding or subtracting in columns, line up the digits by place and start with the ones. Check with the inverse operation.
- Work inside brackets first. Then multiply and divide from left to right, followed by addition and subtraction from left to right.
- The commutative, associative and distributive laws can help you calculate more quickly. For instance, $25\times37\times4=(25\times4)\times37$.
- Include the unit at each step. If you divide people into groups and some people still need a place, allow one more group.
The opening question asked how many books are in each box: add the books from the two weeks, then share them equally, or write it all at once with brackets. Remember that brackets come first, and keep practising until it feels natural.

Operations with whole numbers are the foundation for every later topic. Work steadily step by step and you will get faster and faster.

## Practice

**A question to start with.** Which place do you start with in the first calculation?

:::exercise
Set out in columns and work out: a) $5\,274+3\,968$; b) $6\,005-2\,847$.

::hint
**What you need:** line up the digits; carry when adding, exchange when subtracting.

**Steps:**
1. Have you lined up the digits by place? Start with the ones.
2. Check with the inverse operation.

::solution
Solution

a) Set out the sum in columns and add from right to left:
$$\begin{array}{r} 5\,274 \\ +\ 3\,968 \\ \hline 9\,242 \end{array}$$

Units: $4+8=12$, write $2$ and carry $1$. Tens: $7+6+1=14$, write $4$ and carry $1$. Hundreds: $2+9+1=12$, write $2$ and carry $1$. Thousands: $5+3+1=9$, write $9$.

So $5\,274+3\,968=9\,242$.

b) Set out the subtraction in columns and subtract from right to left:
$$\begin{array}{r} 6\,005 \\ -\ 2\,847 \\ \hline 3\,158 \end{array}$$

Units: $5$ is less than $7$, so take $15-7=8$, write $8$ and carry $1$. Tens: $4+1=5$; $0$ is less than $5$, so take $10-5=5$, write $5$ and carry $1$. Hundreds: $8+1=9$; $0$ is less than $9$, so take $10-9=1$, write $1$ and carry $1$. Thousands: $2+1=3$; $6-3=3$, write $3$.

Check: $3\,158+2\,847=6\,005$, which equals the starting number.

So $6\,005-2\,847=3\,158$.

**Answer.** a) $9\,242$; b) $3\,158$.
:::

:::exercise
Work out: a) $406\times25$; b) $3\,150\div15$.

::hint
**What you need:** $25=20+5$; if a digit cannot be divided, write $0$ in the quotient.

**Steps:**
1. Part a: work out $406\times20$ and $406\times5$, then add.
2. Part b: divide one digit at a time and watch the $0$.

::solution
Solution

a) Multiply $406$ by the units digit and by the tens digit of $25$ in turn.

We have $406\times5=2\,030$ and $406\times20=8\,120$. Add the two partial products:
$$406\times25=8\,120+2\,030=10\,150.$$

So $406\times25=10\,150$.

b) Divide step by step from left to right. $31\div15=2$ remainder $1$. Bring down $5$ to make $15$; $15\div15=1$ remainder $0$. Bring down $0$ to make $0$; $0\div15=0$. The quotient is $210$.

Check: $15\times210=3\,150$, which equals the number we divided.

So $3\,150\div15=210$.

**Answer.** a) $10\,150$; b) $210$.
:::

:::exercise
Work out the value of: a) $56+24\div6\times5$; b) $90-(18+12)\times2$.

::hint
**What you need:** multiply and divide before adding and subtracting; brackets come first.

**Steps:**
1. Part a: work out $24\div6\times5$ from left to right first.
2. Part b: work out the brackets first.

::solution
Solution

a) The expression has only addition, division and multiplication, so we do the division and multiplication from left to right first, and the addition last:
$$\begin{aligned} 56+24\div6\times5 &= 56+4\times5 \\ &= 56+20 \\ &= 76. \end{aligned}$$

Here $24\div6=4$, then $4\times5=20$.

b) The expression has brackets, so we work inside the brackets first, then multiply, and subtract last:
$$\begin{aligned} 90-(18+12)\times2 &= 90-30\times2 \\ &= 90-60 \\ &= 30. \end{aligned}$$

So the values of the two expressions are $76$ and $30$.

**Answer.** a) $76$; b) $30$.
:::

:::exercise
Calculate quickly: a) $4\times18\times25$; b) $75\times34+75\times66$.

::hint
**What you need:** group $4\times25=100$; take the common factor out.

**Steps:**
1. In part a, why might it help to put $4$ next to $25$?
2. Part b: write $75\times(34+66)$.

::solution
Solution

a) Using the commutative and associative properties of multiplication, we group $4$ with $25$ because $4\times25=100$:
$$\begin{aligned} 4\times18\times25 &= (4\times25)\times18 \\ &= 100\times18 \\ &= 1\,800. \end{aligned}$$

So $4\times18\times25=1\,800$.

b) The two products share the factor $75$. Using the property of multiplying a number by a sum, we have
$$\begin{aligned} 75\times34+75\times66 &= 75\times(34+66) \\ &= 75\times100 \\ &= 7\,500. \end{aligned}$$

So $75\times34+75\times66=7\,500$.

**Answer.** a) $1\,800$; b) $7\,500$.
:::

:::exercise
Mum buys $3$ cartons of milk at $38\,000$ dong each and $2$ bags of biscuits at $25\,000$ dong each. She gives the cashier $200\,000$ dong. How much change does she get?

::hint
**What you need:** change is the money given minus the total cost.

**Steps:**
1. How much does the milk cost? How much do the biscuits cost?
2. Subtract the total from $200\,000$.

::solution
Solution

The cost of the $3$ cartons of milk is:
$$3\times38\,000=114\,000\ \text{(dong)}$$

The cost of the $2$ bags of biscuits is:
$$2\times25\,000=50\,000\ \text{(dong)}$$

The total amount Mum has to pay is:
$$114\,000+50\,000=164\,000\ \text{(dong)}$$

The change the cashier gives back is:
$$200\,000-164\,000=36\,000\ \text{(dong)}$$

So Mum gets $36\,000$ dong in change.

**Answer.** $36\,000$ dong.
:::

:::exercise
$250$ students go on a trip. Each coach carries at most $45$ students. What is the smallest number of coaches needed?

::hint
**What you need:** if the division leaves a remainder, one more coach is needed.

**Steps:**
1. In $250\div45$, what do the quotient and remainder tell you about full vehicles and pupils still needing seats?
2. A remainder that is not $0$ means some students have no seat yet.

::solution
Solution

To find the number of coaches, we divide the number of students by the number each coach carries:
$$250\div45=5\ \text{remainder }25$$

Since $45\times5=225$, $5$ coaches carry $225$ students, and $250-225=25$ students are left without a coach.

These $25$ students still have to travel, so $1$ more coach is needed:
$$5+1=6\ \text{(coaches)}$$

So at least $6$ coaches are needed.

**Answer.** $6$ coaches.
:::

:::exercise
Remember the previous lesson. Use the four digits $3,\ 0,\ 8,\ 5$, each exactly once, to make the largest and the smallest four-digit number. Work out the difference between them.

::hint
**What you need:** largest number: put the digits in order from biggest to smallest. Smallest number: the first digit cannot be $0$.

**Steps:**
1. Which digit must you avoid putting first when you make the smallest number?
2. Subtract the smaller from the larger.

::solution
Solution

To make the largest number, we arrange the digits from greatest to least: $8,\ 5,\ 3,\ 0$. The largest number is $8\,530$.

To make the smallest number, the thousands digit must not be $0$ and must be as small as possible, so it is $3$. The remaining digits $0,\ 5,\ 8$ are arranged from least to greatest. The smallest number is $3\,058$ (we do not write $0\,358$, because a four-digit number does not begin with the digit $0$).

The difference between the two numbers is:
$$8\,530-3\,058=5\,472$$

So the difference between the largest and the smallest number is $5\,472$.

**Answer.** $5\,472$.
:::

:::exercise Challenge
Find the natural number $x$ such that $5\times(x+12)-30=120$.

::hint
**What you need:** find an unknown by using the inverse operation.

**Steps:**
1. How can you undo the subtraction to find $5\times(x+12)$?
2. Find $x+12$, then find $x$.

::solution
Solution

We have $5\times(x+12)-30=120$.

The minuend equals the difference plus the subtrahend, so
$$5\times(x+12)=120+30=150.$$

A factor equals the product divided by the other factor, so
$$x+12=150\div5=30.$$

An unknown addend equals the sum minus the known addend, so
$$x=30-12=18.$$

Check: $5\times(18+12)-30=5\times30-30=150-30=120$, which is correct.

So $x=18$.

**Answer.** $18$.
:::

## Mini test

:::quiz
::mc TH
The value of $18+6\times4$ is
A. $96$.
B. $24$.
C. $28$.
D. $42$.
::key D
Multiply first: $18+24=42$. Option A is the mistake of adding first: $(18+6)\times4=96$.

::mc TH
$7\,000-2\,345$ equals
A. $4\,655$.
B. $5\,765$.
C. $5\,345$.
D. $9\,345$.
::key A
$4\,655+2\,345=7\,000$. Option C subtracts the smaller digit from the larger in each column; option D adds instead of subtracting.

::mc TH
The value of $12\times35+12\times65$ is
A. $485$.
B. $1\,200$.
C. $100$.
D. $112$.
::key B
$12\times(35+65)=12\times100=1\,200$. Option A multiplies only $35$ by $12$; option C forgets to multiply by $12$.

::mc VD
A box holds $12$ pens. A teacher buys $9$ boxes and gives away $25$ pens. How many pens does she have left?
A. $123$.
B. $133$.
C. $83$.
D. $183$.
::key C
$9\times12=108$, then $108-25=83$. Option B is $108+25$, adding by mistake.

::tf NB TH TH TH
Look at the expression $A=60-12\times3+24\div4$.
a) The multiplication $12\times3$ and the division $24\div4$ are done before the subtraction and the addition.
b) $A=48\times3+6$.
c) $A=30$.
d) $A$ is greater than $35$.
::key T F T F
a) True: with no brackets, multiply and divide first. b) False: $48\times3+6=150$, because $60-12$ was done first. c) True: $60-36+6=30$. d) False: $30<35$.

::sa VD
Work out the value of $(36+14)\times8-250$.
::key 150
$50\times8=400$, then $400-250=150$.

::sa VD
A store has $12$ sacks of rice, each of mass $45$ kg. $8$ sacks are sold. How many kilograms of rice are left in the store?
::key 180
$12-8=4$ sacks are left, so $4\times45=180$ kg.
:::
