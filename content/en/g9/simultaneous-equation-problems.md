---
title: Solving word problems with simultaneous equations
description: Choose unknowns, state conditions, form and solve simultaneous linear equations for real problems about numbers, speed, percentages and mixtures.
minutes: 20
---

:::goals
- Know the three steps for solving a word problem with simultaneous equations.
- Choose the unknowns, state their conditions and write the other quantities in terms of them.
- Solve problems about numbers, motion, percentages and mixing solutions.
:::

A farm keeps chickens and cows, $50$ animals in all. Nam counts $140$ legs altogether. From just those two numbers, can we tell how many chickens and how many cows there are on the farm?

The problem has two unknown numbers, the chickens and the cows, and two conditions, the total number of animals and the total number of legs. Two unknowns and two conditions: that is the sign that we should form a pair of simultaneous equations. With this method you can solve problems that are hard to guess.

## Three steps to solve a problem

### Explore: suppose that…

Let us first try supposing. Suppose all $50$ animals were chickens. Then there would be $50\cdot2=100$ legs, which is $140-100=40$ legs short. Each time we swap a chicken for a cow, the number of legs goes up by $2$, because a cow has two legs more than a chicken. So we need $40\div2=20$ swaps: there are $20$ cows and $30$ chickens.

The "suppose" trick is clever, but for harder problems it is hard to think of. So we want a general method that works for every problem: forming simultaneous equations. It takes three steps, shown in the box below.

:::definition Steps for solving a problem with simultaneous equations
1. **Form the equations:** choose two unknowns and state their conditions; write the other unknown quantities in terms of them; form two equations from the two conditions in the problem.
2. **Solve the simultaneous equations.**
3. **Answer:** check that the solution satisfies the conditions on the unknowns, then state the answer.
:::

:::example Chickens and cows
Solve the problem at the start by forming simultaneous equations.

**Solution.** Let $x$ be the number of chickens and $y$ the number of cows ($x$, $y$ whole numbers). A chicken has $2$ legs and a cow has $4$, so:

$$\begin{cases} x+y=50\\ 2x+4y=140 \end{cases}\iff\begin{cases} x+y=50\\ x+2y=70 \end{cases}\Rightarrow y=20,\ x=30.$$

Both numbers are whole numbers. So the farm has $30$ chickens and $20$ cows.
:::

:::graph The solution is where the two lines meet
alt: The line x plus y equals 50 and the line x plus 2y equals 70 crossing at the point (30, 20)
x: 0..75
y: 0..55
plot: 50 - x ; 0..50
plot: (70 - x)/2 ; 0..70
point: (30, 20) "(30, 20)" above-right
label: (8, 47) "x + y = 50"
label: (58, 9) "2x + 4y = 140"
:::

## Number problems and motion problems

In digit problems we need to write a number using its digits. A two-digit number with tens digit $a$ and units digit $b$ is written $\overline{ab}=10a+b$. The tens digit is worth ten times as much as the same digit in the units place, so it is multiplied by ten.

:::example Swapping the digits
A two-digit number has digits that add up to $11$. If the two digits are swapped, the new number is $27$ more than the original number. Find the number.

**Solution.** Let the tens digit be $a$ and the units digit be $b$ ($a$, $b$ digits, $a\neq0$, $b\neq0$). The original number is $10a+b$ and the new number is $10b+a$:

$$\begin{cases} a+b=11\\ (10b+a)-(10a+b)=27 \end{cases}\iff\begin{cases} a+b=11\\ b-a=3 \end{cases}\Rightarrow b=7,\ a=4.$$

So the number is $47$.

**Check.** $74-47=27$.
:::

A motion problem on a river has more data, so we slow down and work through four steps: understand, plan, solve and look back. The thing to keep in mind is that the current sometimes helps the boat along and sometimes holds it back.

:::example A boat downstream and upstream
A motor boat travels $48$ km downstream in $2$ hours and $48$ km upstream in $3$ hours. Find the speed of the boat in still water and the speed of the current.

**Solution.**

*Understand.* Going downstream the current pushes the boat along; going upstream it holds the boat back.

*Plan.* Let $x$ be the speed of the boat in still water and $y$ the speed of the current (km/h, $x>y>0$). The downstream speed is $x+y$ and the upstream speed is $x-y$.

*Solve.* The downstream speed is $48\div2=24$ km/h and the upstream speed is $48\div3=16$ km/h:

$$\begin{cases} x+y=24\\ x-y=16 \end{cases}\Rightarrow 2x=40,\ x=20,\ y=4.$$

*Look back.* $x=20>y=4>0$, so the conditions hold. The boat travels at $20$ km/h in still water and the current flows at $4$ km/h.

![A boat travelling downstream and upstream. Both trips are 48 km: 2 hours downstream, 3 hours upstream.](/assets/img/lemonmath80/en/LM-046-g9-simultaneous-equation-problems.svg)

:::

## Percentage problems

Percentages are easy to misread here. When a quantity $x$ increases by $15\%$, the increase is a part of that quantity itself, namely $0.15x$. The new value is $1.15x$, not $x+15$.

:::example Two production teams
Last month two production teams made $800$ products. This month team I made $15\%$ more than last month and team II made $20\%$ more, so together they made $945$ products. How many products did each team make last month?

**Solution.** Let $x$ and $y$ be the numbers of products made last month by team I and team II ($x$, $y$ positive whole numbers). Together the extra products come to $945-800=145$:

$$\begin{cases} x+y=800\\ 0.15x+0.2y=145 \end{cases}\iff\begin{cases} x+y=800\\ 3x+4y=2900 \end{cases}\Rightarrow y=2900-3\cdot800=500,\ x=300.$$

So last month team I made $300$ products and team II made $500$.

**Check.** $1.15\cdot300+1.2\cdot500=345+600=945$.
:::

:::warning Common mistakes
- **No conditions on the unknowns.** Numbers of animals or people must be whole numbers, and speeds must be positive. If you get $y=-3$, or $x=12.5$ chickens, go back and check how you formed the equations.
- **Misreading percentages.** **Incorrect** "an increase of $15\%$" becomes $x+15$. **Why?** It is $15\%$ **of $x$**. **Correction** $x+0.15x=1.15x$.
- **Mixing units.** **Incorrect** at $12$ km/h for $30$ minutes you cover $12\cdot30=360$ km. **Why?** The speed is per hour. **Correction** $30$ minutes $=0.5$ hours, so you cover $6$ km.
:::

## Key terms

:::terms
- solving word problems with simultaneous equations | giải bài toán bằng cách lập hệ phương trình
- choose the unknowns | chọn ẩn
- condition on the unknowns | điều kiện của ẩn
- speed | vận tốc
- downstream / upstream | xuôi dòng / ngược dòng
- exceed (a previous level) | vượt mức
- percentage concentration | nồng độ phần trăm
- solution (mixture) | dung dịch
:::

## Summary

- Step 1: choose two unknowns, state their conditions, write the quantities in terms of them, form two equations.
- Step 2: solve the equations (substitution or elimination).
- Step 3: check against the conditions, then answer, with units.
- $\overline{ab}=10a+b$; downstream $x+y$, upstream $x-y$; an increase of $p\%$ means multiplying by $1+\dfrac{p}{100}$.
Back to the farm question: two unknowns, two conditions, so we form the equations and solve them to find the chickens and the cows. What to remember is to state the conditions on the unknowns and to check against them at the end. Have a go at the practice exercises.

Using simultaneous equations lets you describe a situation more naturally with two unknowns. Building two equations from two independent facts is the key to this type of problem.

## Practice

Each exercise gives you what you need and a few steps to start with. Try it yourself first, look at the steps if you get stuck, and open the solution only to check your work. A slip now and then is fine: it often shows us exactly what to remember.

**A question to start with.** How does the leg count change if a rabbit replaces a chicken?

:::exercise
There are $36$ chickens and rabbits, with $100$ legs altogether. How many chickens and how many rabbits are there?

::hint
**What you need:** a chicken has $2$ legs and a rabbit has $4$.

**Steps:**
1. Let $x$ be the number of chickens and $y$ the number of rabbits.
2. Form the equations from the number of animals and the number of legs, then solve.

::solution
Let $x$ be the number of chickens and $y$ the number of rabbits ($x$, $y$ are positive integers).

There are $36$ animals in all, so we have the equation $x+y=36$.

Each chicken has $2$ legs and each rabbit has $4$ legs, with $100$ legs in total, so we have the equation $2x+4y=100$, that is $x+2y=50$.

Hence we have the system
$$\begin{cases} x+y=36\\ x+2y=50. \end{cases}$$

Subtracting the first equation from the second side by side, we get $y=14$.

Substituting $y=14$ into the equation $x+y=36$, we get $x=22$.

The values $x=22$, $y=14$ satisfy the conditions on the unknowns.

So there are $22$ chickens and $14$ rabbits.

**Answer.** $22$ chickens, $14$ rabbits.
:::

:::exercise
Class 9B visits a museum: $42$ people, teachers and students together. A student ticket costs $20$ thousand đồng, a teacher ticket costs $40$ thousand đồng, and the tickets cost $920$ thousand đồng in total. How many students and how many teachers are there?

::hint
**What you need:** the number of people and the cost give two equations.

**Steps:**
1. Let $x$ be the number of students and $y$ the number of teachers.
2. Form the equations, divide the cost equation by $20$, then solve.

::solution
Let $x$ be the number of students and $y$ the number of teachers ($x$, $y$ are positive integers).

The group has $42$ people, so we have the equation $x+y=42$.

The student tickets cost $20x$ (thousand đồng) and the teacher tickets cost $40y$ (thousand đồng). The tickets cost $920$ thousand đồng in total, so we have the equation $20x+40y=920$, that is $x+2y=46$.

Hence we have the system
$$\begin{cases} x+y=42\\ x+2y=46. \end{cases}$$

Subtracting the first equation from the second side by side, we get $y=4$.

Substituting $y=4$ into the equation $x+y=42$, we get $x=38$.

The values $x=38$, $y=4$ satisfy the conditions on the unknowns.

So there are $38$ students and $4$ teachers.

**Answer.** $38$ students and $4$ teachers.
:::

:::exercise
In a two-digit number, the tens digit is twice the units digit. If the two digits are swapped, the new number is $36$ less than the original number. Find the number.

::hint
**What you need:** $\overline{ab}=10a+b$; $(10a+b)-(10b+a)=9(a-b)$.

**Steps:**
1. Form $a=2b$ and $9(a-b)=36$.
2. Substitute $a=2b$ into the second equation.

::solution
Let $a$ be the tens digit and $b$ the units digit of the number ($a$, $b$ are digits, $a\neq0$).

The number is $10a+b$; the new number after swapping the two digits is $10b+a$.

The tens digit is twice the units digit, so we have the equation $a=2b$.

The new number is $36$ less than the old one, so $(10a+b)-(10b+a)=36$, that is $9a-9b=36$, so $a-b=4$.

Hence we have the system
$$\begin{cases} a=2b\\ a-b=4. \end{cases}$$

Substituting $a=2b$ into the second equation, we get $2b-b=4$, which gives $b=4$. Then $a=2\cdot4=8$.

The values $a=8$, $b=4$ satisfy the conditions on the unknowns. Check: $84-48=36$.

So the number is $84$.

**Answer.** $84$.
:::

:::exercise
A rectangular garden has perimeter $56$ m. If its length is increased by $2$ m and its width is decreased by $1$ m, its area stays the same. Find the length and the width of the garden.

::hint
**What you need:** perimeter $2(x+y)$; area $xy$. When you expand $(x+2)(y-1)=xy$, the $xy$ terms cancel.

**Steps:**
1. Let the length be $x$ and the width $y$ (m, $x\ge y>1$).
2. Form $x+y=28$ and $(x+2)(y-1)=xy$, and simplify the second equation.
3. Solve the equations.

::solution
Let $x$ (m) be the length and $y$ (m) the width of the garden ($x>y>1$).

The perimeter of the garden is $56$ m, so $2(x+y)=56$, that is $x+y=28$.

The original area is $xy$ (m$^2$). After the length is increased by $2$ m and the width is decreased by $1$ m, the area is $(x+2)(y-1)$ (m$^2$). The area does not change, so
$$(x+2)(y-1)=xy.$$

It follows that $xy-x+2y-2=xy$, that is $-x+2y=2$.

Hence we have the system
$$\begin{cases} x+y=28\\ -x+2y=2. \end{cases}$$

Adding the two equations side by side, we get $3y=30$, which gives $y=10$.

Substituting $y=10$ into the equation $x+y=28$, we get $x=18$.

The values $x=18$, $y=10$ satisfy the conditions on the unknowns. Check: $20\cdot9=180=18\cdot10$.

So the garden is $18$ m long and $10$ m wide.

**Answer.** Length $18$ m, width $10$ m.
:::

:::exercise
How many grams of a $10\%$ salt solution and how many grams of a $30\%$ salt solution must be mixed to make $200$ g of a $16\%$ salt solution?

::hint
**What you need:** mass of salt $=$ mass of solution $\times$ concentration; the total mass of solution and the total mass of salt do not change when you mix.

**Steps:**
1. Let $x$ and $y$ be the grams of the $10\%$ and the $30\%$ solutions.
2. Form the equations from the total mass and the total salt ($16\%$ of $200$ g is $32$ g).

::solution
Let $x$ (g) be the mass of the $10\%$ salt solution and $y$ (g) the mass of the $30\%$ salt solution to be mixed ($x>0$, $y>0$).

The mass of the mixture is $200$ g, so we have the equation $x+y=200$.

The masses of salt in the two original solutions are $0.1x$ (g) and $0.3y$ (g). The mass of salt in the mixture is $16\%\cdot200=32$ (g). Hence we have the equation $0.1x+0.3y=32$, that is $x+3y=320$.

We have the system
$$\begin{cases} x+y=200\\ x+3y=320. \end{cases}$$

Subtracting the first equation from the second side by side, we get $2y=120$, which gives $y=60$.

Substituting $y=60$ into the equation $x+y=200$, we get $x=140$.

The values $x=140$, $y=60$ satisfy the conditions on the unknowns.

So we need to mix $140$ g of the $10\%$ salt solution with $60$ g of the $30\%$ salt solution.

**Answer.** $140$ g of the $10\%$ solution and $60$ g of the $30\%$ solution.
:::

:::exercise Review
Solve the chickens-and-rabbits problem of exercise 1 again by forming **one equation in one unknown** (as in Grade 8), then compare with the method of simultaneous equations.

::hint
**What you need:** if there are $x$ chickens, there are $36-x$ rabbits.

**Steps:**
1. Write the number of legs in terms of $x$.
2. Solve the linear equation in one unknown.

::solution
Let $x$ be the number of chickens ($x$ is a positive integer, $x<36$). Then the number of rabbits is $36-x$.

The chickens have $2x$ legs and the rabbits have $4(36-x)$ legs. There are $100$ legs in all, so we have the equation
$$2x+4(36-x)=100.$$

It follows that $2x+144-4x=100$, that is $-2x=-44$, so $x=22$.

The value $x=22$ satisfies the condition on the unknown. The number of rabbits is $36-22=14$.

So there are $22$ chickens and $14$ rabbits, the same result as in exercise 1.

*Comparison.* Setting up one equation in one unknown is exactly the substitution method: as soon as we choose the unknown, we have already taken $y=36-x$ from the equation $x+y=36$ and substituted it into the other equation.

**Answer.** $22$ chickens, $14$ rabbits.
:::

:::exercise
Last month two teams sewed $1000$ shirts. This month team A sewed $10\%$ more and team B sewed $5\%$ fewer than last month, so together they sewed $1040$ shirts.

a) Let $x$ and $y$ be the numbers of shirts sewn last month by team A and team B. Form the simultaneous equations.

b) Solve them to find $x$ and $y$.

c) Which team sewed more this month, and by how many shirts?

::hint
**What you need:** $10\%$ more means multiplying by $1.1$; $5\%$ fewer means multiplying by $0.95$.

**Steps:**
1. Form $x+y=1000$ and $1.1x+0.95y=1040$.
2. Multiply the second equation by $20$, then substitute $x=1000-y$.
3. Work out each team's shirts this month.

::solution
a) Last month the two teams made $1000$ shirts, so $x+y=1000$ ($x$, $y$ are positive integers).

This month team A made $10\%$ more, so it made $x+10\%x=1.1x$ shirts; team B made $5\%$ fewer, so it made $y-5\%y=0.95y$ shirts. The two teams made $1040$ shirts, so $1.1x+0.95y=1040$.

So we have the system
$$\begin{cases} x+y=1000\\ 1.1x+0.95y=1040. \end{cases}$$

b) Multiplying both sides of the second equation by $20$, we get $22x+19y=20800$.

From the first equation, we have $x=1000-y$. Substituting into the equation above, we get
$$22(1000-y)+19y=20800.$$

It follows that $22000-3y=20800$, that is $3y=1200$, so $y=400$. Then $x=1000-400=600$.

The values $x=600$, $y=400$ satisfy the conditions on the unknowns.

So last month team A made $600$ shirts and team B made $400$ shirts.

c) This month team A made $1.1\cdot600=660$ shirts and team B made $0.95\cdot400=380$ shirts.

We have $660-380=280$.

So this month team A made $280$ more shirts than team B.

**Answer.** b) $x=600$, $y=400$; c) team A made $280$ more.
:::

:::exercise Challenge
Hà cycles from home to school. At $15$ km/h she arrives $6$ minutes before the start of lessons; at $12$ km/h she arrives $3$ minutes late. Find the distance from home to school and the time Hà needs to arrive exactly on time.

::hint
**What you need:** distance $=$ speed $\times$ time; in hours, $6$ minutes $=0.1$ h and $3$ minutes $=0.05$ h.

**Steps:**
1. Let $s$ be the distance (km) and $t$ the time to arrive exactly on time (hours), $t>0.1$.
2. Form $s=15(t-0.1)$ and $s=12(t+0.05)$.
3. Solve by substitution.

::solution
Let $s$ (km) be the distance from home to school and $t$ (hours) the time Hà needs to arrive exactly on time ($s>0$, $t>0.1$).

Convert: $6$ minutes $=0.1$ hour; $3$ minutes $=0.05$ hour.

At $15$ km/h Hà arrives $6$ minutes early, so the travel time is $t-0.1$ (hours). Hence $s=15(t-0.1)$.

At $12$ km/h Hà arrives $3$ minutes late, so the travel time is $t+0.05$ (hours). Hence $s=12(t+0.05)$.

We have the system
$$\begin{cases} s=15(t-0.1)\\ s=12(t+0.05). \end{cases}$$

From the two equations of the system, we have $15(t-0.1)=12(t+0.05)$.

It follows that $15t-1.5=12t+0.6$, that is $3t=2.1$, so $t=0.7$.

Substituting $t=0.7$ into the first equation, we get $s=15\cdot(0.7-0.1)=15\cdot0.6=9$.

The values $s=9$, $t=0.7$ satisfy the conditions on the unknowns. Check: $12\cdot(0.7+0.05)=12\cdot0.75=9$.

So the distance from home to school is $9$ km and Hà needs $0.7$ hour, that is $42$ minutes, to arrive exactly on time.

**Answer.** Distance $9$ km; time $0.7$ hour $=42$ minutes.
:::

## Mini test

:::warmup
? Fill the gap. $x+y=12,\ x=7\Rightarrow y=?$
= $5$
? Fill the gap. $3x+2y=31,\ y=5\Rightarrow x=?$
= $7$
? Fill the gap. $s=vt,\ v=4,\ t=3\Rightarrow s=?$
= $12$
:::

:::quiz
::mc TH
Two numbers have sum $50$ and difference $14$. The smaller number is
A. $36$.
B. $32$.
C. $18$.
D. $25$.
::key C
$x+y=50$, $x-y=14$ give $x=32$, $y=18$. B is the larger number; A is $50-14$ without halving.

::mc TH
A rectangular garden has perimeter $40$ m, and its length is $4$ m more than its width. Let the length be $x$ and the width $y$ (m). The correct equations are
A. $\begin{cases} x+y=40\\ x-y=4 \end{cases}$
B. $\begin{cases} x+y=20\\ x-y=4 \end{cases}$
C. $\begin{cases} 2x+y=40\\ x-y=4 \end{cases}$
D. $\begin{cases} x+y=20\\ y-x=4 \end{cases}$
::key B
The perimeter is $2(x+y)=40$, so $x+y=20$. A forgets to divide by $2$; D has the difference the wrong way round.

::mc VD
A motor boat goes at $30$ km/h downstream and $22$ km/h upstream. The speed of the current is
A. $26$ km/h.
B. $8$ km/h.
C. $2$ km/h.
D. $4$ km/h.
::key D
$x+y=30$, $x-y=22$, so $2y=8$, $y=4$. B forgets to divide by $2$; A is the speed of the boat in still water.

::mc TH
Two items have list prices of $x$ and $y$ thousand đồng. The first is reduced by $10\%$ and the second by $20\%$, and the total to pay is $170$ thousand đồng. The correct equation is
A. $0.9x+0.8y=170$.
B. $0.1x+0.2y=170$.
C. $(x-10)+(y-20)=170$.
D. $0.9x+0.2y=170$.
::key A
After a $10\%$ reduction you pay $90\%$ of the price, after a $20\%$ reduction $80\%$. B is the amount saved; C treats the percentages as thousands of đồng.

::tf TH TH VD VD
There are $30$ chickens and rabbits with $84$ legs altogether. Let $x$ be the number of chickens and $y$ the number of rabbits.
a) $x+y=30$.
b) $4x+2y=84$.
c) There are $12$ rabbits.
d) There are $6$ more chickens than rabbits.
::key T F T T
a) True. b) False: chickens have $2$ legs and rabbits $4$, so $2x+4y=84$. c) True: subtracting $x+y=30$ from $x+2y=42$ gives $y=12$. d) True: $x=18$, $18-12=6$.

::sa VD
A two-digit number has digits that add up to $9$. Swapping the digits gives a number $45$ more than the original. Find the number.
::key 27
$a+b=9$, $9(b-a)=45$, so $b-a=5$, $b=7$, $a=2$. Check: $72-27=45$.

::sa VD
A $10\%$ salt solution is mixed with a $25\%$ salt solution to make $300$ g of a $20\%$ solution. How many grams of the $10\%$ solution are needed?
::key 100
$x+y=300$, $0.1x+0.25y=60$, that is $2x+5y=1200$. Substituting $x=300-y$: $600+3y=1200$, $y=200$, $x=100$.
:::
