---
title: Algebra 1, Unit 6: hệ phương trình và hệ bất phương trình
description: "Algebra 1 kiểu Mỹ, Unit 6, hệ phương trình và hệ bất phương trình: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Phương pháp thế và cộng đại số thì quen rồi, còn phần đọc nghiệm trên đồ thị và bài toán bằng lời là chỗ cần luyện thêm.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Solving systems of linear equations by graphing, substitution and elimination, deciding how many solutions a system has, word problems (tickets, coins, mixtures, rates), and systems of linear inequalities.

## Key ideas

- A **system of linear equations** is two (or more) equations in the same variables. A **solution** is an ordered pair $(x, y)$ that makes *every* equation true. Example: $(2, 1)$ solves $x + y = 3$ and $x - y = 1$.
- **Graphing:** each equation is a line; the solution is the point where the lines intersect. Example: $y = x$ and $y = -x + 4$ meet at $(2, 2)$.
- **Substitution:** solve one equation for one variable, substitute that expression into the other equation, solve, then back-substitute. Best when a variable already has coefficient $1$ or $-1$.
- **Elimination:** multiply one or both equations so one variable has opposite coefficients, then add the equations to eliminate it. Example: adding $x + y = 7$ and $x - y = 3$ gives $2x = 10$.
- **Number of solutions:**
  - **One solution:** the slopes are different (lines cross).
  - **No solution:** same slope, different $y$-intercepts (parallel lines). Algebra ends in a false statement such as $0 = 5$.
  - **Infinitely many solutions:** the equations describe the same line. Algebra ends in a true statement such as $0 = 0$.
- **Word problems:** name the two unknowns, write one equation for the "count" (how many items) and one for the "value" (cost, money, amount of substance), then solve.
- **Systems of linear inequalities:** the solution set is the region where the shadings overlap. To test a point, substitute it into *every* inequality. A solid boundary ($\le, \ge$) includes the line; a dashed boundary ($<, >$) does not.

## Worked examples

:::example
Solve: $y = 2x - 3$ and $3x + 2y = 15$.

**Step 1:** Substitute $2x - 3$ for $y$ in the second equation: $3x + 2(2x - 3) = 15$.

**Step 2:** Simplify: $3x + 4x - 6 = 15 \Rightarrow 7x = 21 \Rightarrow x = 3$.

**Step 3:** Back-substitute: $y = 2(3) - 3 = 3$.

**Step 4 (check):** $3(3) + 2(3) = 15$ ✓.

**Answer:** $(3, 3)$.
:::

:::example
Solve: $4x + 3y = 10$ and $6x - 5y = -4$.

**Step 1:** Make the $x$-coefficients equal: multiply the first equation by $3$ and the second by $2$:
$12x + 9y = 30$ and $12x - 10y = -8$.

**Step 2:** Subtract the second new equation from the first: $19y = 38$, so $y = 2$.

**Step 3:** Back-substitute into $4x + 3y = 10$: $4x + 6 = 10$, so $x = 1$.

**Step 4 (check):** $6(1) - 5(2) = -4$ ✓.

**Answer:** $(1, 2)$.
:::

:::example
How many solutions does each system have?
(a) $2x - 6y = 4$ and $x - 3y = 2$
(b) $2x - 6y = 4$ and $x - 3y = 5$

**(a)** Multiply the second equation by 2: $2x - 6y = 4$. It is the same equation as the first, so both describe the same line: **infinitely many solutions**.

**(b)** Multiply the second equation by 2: $2x - 6y = 10$. Subtracting from $2x - 6y = 4$ gives $0 = -6$, which is false. The lines are parallel (both have slope $\frac{1}{3}$, different intercepts): **no solution**.
:::

:::example
A science museum sold 60 tickets in one hour. Adult tickets cost \$14 and student tickets cost \$9. The museum collected \$715. How many of each ticket were sold?

**Step 1 (variables):** $a$ = adult tickets, $s$ = student tickets.

**Step 2 (equations):** count: $a + s = 60$; money: $14a + 9s = 715$.

**Step 3 (substitute $s = 60 - a$):** $14a + 9(60 - a) = 715 \Rightarrow 14a + 540 - 9a = 715 \Rightarrow 5a = 175 \Rightarrow a = 35$.

**Step 4:** $s = 60 - 35 = 25$.

**Check:** $14(35) + 9(25) = 490 + 225 = 715$ ✓.

**Answer:** 35 adult tickets and 25 student tickets.
:::

## Common mistakes

:::warning
- Stopping after finding one variable: a solution of a two-variable system is an ordered pair, so always back-substitute for the other variable.
- Multiplying only one side (or only one term) of an equation when preparing for elimination, e.g. turning $2x + y = 5$ into $6x + 3y = 5$.
- Sign errors when subtracting equations: subtracting $(3x - 2y)$ means adding $2y$.
- In inequality systems, testing a point in only one inequality, or forgetting that "at most"/"no more than" includes the boundary ($\le$).
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc NB
Which ordered pair is the solution of the system $x + y = 9$ and $x - y = 3$?
A. $(3, 6)$
B. $(5, 4)$
C. $(9, 0)$
D. $(6, 3)$
::key D
Add the equations: $2x = 12$, $x = 6$; then $y = 9 - 6 = 3$. Choice A swaps $x$ and $y$: $3 - 6 \ne 3$.

::mc NB
Which system has $(2, -1)$ as a solution?
A. $3x + y = 5$ and $x + 2y = 4$
B. $3x + y = 5$ and $x - 2y = 4$
C. $3x - y = 5$ and $x - 2y = 4$
D. $x + y = 3$ and $x - 2y = 4$
::key B
$3(2) + (-1) = 5$ ✓ and $2 - 2(-1) = 4$ ✓. In A, $2 + 2(-1) = 0 \ne 4$; in C, $3(2) - (-1) = 7 \ne 5$; in D, $2 + (-1) = 1 \ne 3$.

::mc TH
Solve the system $y = x + 4$ and $2x + y = 13$. What is the value of $x$?
A. $\frac{17}{3}$
B. $7$
C. $3$
D. $\frac{13}{3}$
::key C
$2x + (x + 4) = 13 \Rightarrow 3x = 9 \Rightarrow x = 3$ (and $y = 7$). Choice B is the value of $y$; A comes from writing $3x - 4 = 13$.

::mc TH
The lines $y = 2x + 1$ and $y = -x + 7$ are graphed in the same coordinate plane. At which point do they intersect?
A. $(2, 5)$
B. $(5, 2)$
C. $(2, 3)$
D. $(6, 13)$
::key A
$2x + 1 = -x + 7 \Rightarrow 3x = 6 \Rightarrow x = 2$, $y = 5$. Choice B reverses the coordinates; D lies on the first line only.

::mc TH
How many solutions does the system $y = 3x + 2$ and $y = 3x - 5$ have?
A. Exactly two
B. Exactly one
C. No solution
D. Infinitely many
::key C
Both lines have slope $3$ but different $y$-intercepts, so they are parallel and never meet.

::mc TH
Solve the system $2x + 5y = 11$ and $-2x + 3y = 13$. What is the value of $y$?
A. $3$
B. $-2$
C. $24$
D. $\frac{1}{3}$
::key A
Adding the equations eliminates $x$: $8y = 24$, $y = 3$ (and $x = -2$). Choice B is the value of $x$; C forgets to divide by 8.

::mc TH
Which point is a solution of the system $y > 2x - 1$ and $y \le 4$?
A. $(0, 5)$
B. $(3, 4)$
C. $(2, 2)$
D. $(1, 3)$
::key D
$(1, 3)$: $3 > 2(1) - 1 = 1$ ✓ and $3 \le 4$ ✓. A fails $y \le 4$; B gives $4 > 5$, false; C gives $2 > 3$, false.

::mc TH
A theater sold 120 tickets for one show. Adult tickets cost \$12 and child tickets cost \$7, and the total sales were \$1,140. If $a$ is the number of adult tickets and $c$ is the number of child tickets, which system models this situation?
A. $a + c = 1140$ and $12a + 7c = 120$
B. $a + c = 120$ and $12a + 7c = 1140$
C. $12a + 7c = 120$ and $7a + 12c = 1140$
D. $a + c = 120$ and $7a + 12c = 1140$
::key B
The number of tickets adds to 120; the money (\$12 per adult, \$7 per child) adds to \$1,140. Choice D attaches the prices to the wrong variables.

::mc TH
If $3x - 2y = 4$ and $x + 2y = 12$, what is the value of $x + y$?
A. $8$
B. $4$
C. $0$
D. $16$
::key A
Adding gives $4x = 16$, so $x = 4$; then $4 + 2y = 12$, $y = 4$. So $x + y = 8$.

::mc TH
What is the solution of the system $y = 4x - 7$ and $2x - 3y = 1$?
A. $(2, -1)$
B. $(1, -3)$
C. $(-2, -15)$
D. $(2, 1)$
::key D
$2x - 3(4x - 7) = 1 \Rightarrow -10x + 21 = 1 \Rightarrow x = 2$, $y = 4(2) - 7 = 1$. B satisfies only the first equation; A has the wrong sign on $y$.

::mc TH
Which system has infinitely many solutions?
A. $2x + 3y = 6$ and $4x + 6y = 6$
B. $2x + 3y = 6$ and $4x + 6y = 12$
C. $2x + 3y = 6$ and $3x + 2y = 6$
D. $2x + 3y = 6$ and $2x - 3y = 6$
::key B
$4x + 6y = 12$ is exactly $2(2x + 3y = 6)$, the same line. A is parallel (no solution); C and D have different slopes (one solution).

::mc VD
Lena has 25 coins, all dimes and quarters. Their total value is \$4.15. How many quarters does Lena have?
A. $12$
B. $14$
C. $11$
D. $13$
::key C
$d + q = 25$ and $10d + 25q = 415$ (in cents). Substituting $d = 25 - q$: $250 + 15q = 415$, $q = 11$. Choice B (14) is the number of dimes.

::mc VD
For what value of $c$ does the system $y = -2x + 5$ and $6x + 3y = c$ have infinitely many solutions?
A. $5$
B. $3$
C. $-15$
D. $15$
::key D
$6x + 3(-2x + 5) = 15$ for every $x$, so $c = 15$ makes the equations the same line. Any other $c$ gives parallel lines (no solution).

::mc VD
A lab assistant mixes a 10% salt solution with a 40% salt solution to make 30 liters of a 20% salt solution. How many liters of the 10% solution are used?
A. $20$
B. $10$
C. $15$
D. $18$
::key A
$x + y = 30$ and $0.10x + 0.40y = 0.20(30) = 6$. Substituting $y = 30 - x$: $0.10x + 12 - 0.40x = 6$, so $0.30x = 6$ and $x = 20$. Choice B (10) is the amount of 40% solution.

::mc VD
Which system of inequalities is satisfied by the point $(-1, 3)$ but is **not** satisfied by the point $(2, 0)$?
A. $y < x + 2$ and $y > 0$
B. $y \ge 0$ and $x \le 3$
C. $y > x$ and $x + y < 5$
D. $x + y \ge 2$ and $y \le 4$
::key C
$(-1, 3)$: $3 > -1$ ✓, $2 < 5$ ✓. $(2, 0)$: $0 > 2$ ✗, so C works. B and D are satisfied by both points; A is not satisfied by $(-1, 3)$ because $3 < 1$ is false.

::mc VD
Solve the system $5x + 2y = 3$ and $3x - 4y = 33$. What is the value of $y$?
A. $6$
B. $-6$
C. $3$
D. $-\frac{9}{2}$
::key B
Multiply the first equation by 2: $10x + 4y = 6$. Add to $3x - 4y = 33$: $13x = 39$, $x = 3$. Then $15 + 2y = 3$, $y = -6$. Choice A has a sign error.

::mc VD
The system $ax + 3y = 7$ and $4x - 6y = 5$ has no solution. What is the value of $a$?
A. $-2$
B. $2$
C. $-8$
D. $8$
::key A
No solution means equal slopes and different intercepts. Slope of $4x - 6y = 5$ is $\frac{2}{3}$; slope of $ax + 3y = 7$ is $-\frac{a}{3}$. So $-\frac{a}{3} = \frac{2}{3}$, $a = -2$. Check: $-2x + 3y = 7$ times $-2$ is $4x - 6y = -14 \ne 5$, so the lines are parallel, not the same.

::mc VD
A boat travels 36 km downstream in 2 hours. The return trip upstream over the same 36 km takes 3 hours. The boat's speed in still water and the speed of the current are constant. What is the speed of the current, in km per hour?
A. $5$
B. $15$
C. $6$
D. $3$
::key D
Downstream speed $36 \div 2 = 18$: $b + c = 18$. Upstream speed $36 \div 3 = 12$: $b - c = 12$. Subtracting: $2c = 6$, $c = 3$. Choice B (15) is the boat's speed; C forgets to divide by 2.

::mc VD
The lines $2x - y = 3$, $x + y = 9$, and $kx - y = 1$ all pass through the same point. What is the value of $k$?
A. $1$
B. $\frac{3}{2}$
C. $\frac{2}{3}$
D. $3$
::key B
Adding the first two equations: $3x = 12$, $x = 4$, $y = 5$. Then $4k - 5 = 1$, $k = \frac{6}{4} = \frac{3}{2}$.

::mc VD
A farm stand sells bags of apples for \$4 each and bags of pears for \$6 each. On Saturday it sold at least 30 bags in total and took in no more than \$210. If $a$ is the number of apple bags and $p$ is the number of pear bags, which pair $(a, p)$ is possible?
A. $(12, 15)$
B. $(20, 25)$
C. $(15, 25)$
D. $(8, 32)$
::key C
Check $a + p \ge 30$ and $4a + 6p \le 210$. C: $40 \ge 30$ ✓, $60 + 150 = 210 \le 210$ ✓ ("no more than" includes 210). A has only 27 bags; B costs \$230; D costs \$224.

::sa TH
If $x + y = 14$ and $x - y = 4$, what is the value of $x$?
::key 9
Adding: $2x = 18$, $x = 9$.

::sa TH
If $y = 3x$ and $2x + y = 25$, what is the value of $y$?
::key 15
$2x + 3x = 25$, $x = 5$, $y = 15$.

::sa TH
If $3x + 2y = 16$ and $5x - 2y = 16$, what is the value of $xy$?
::key 8
Adding: $8x = 32$, $x = 4$; $12 + 2y = 16$, $y = 2$; $xy = 8$.

::sa TH
If $2x + 3y = 7$ and $3x + 4y = 10$, what is the value of $x + y$?
::key 3
Multiply: $8x + 12y = 28$ and $9x + 12y = 30$. Subtract: $x = 2$; then $4 + 3y = 7$, $y = 1$. $x + y = 3$.

::sa TH
The lines $y = \frac{1}{2}x + 4$ and $y = -x + 1$ intersect at $(x, y)$. What is the value of $x$?
::key -2
$\frac{1}{2}x + 4 = -x + 1 \Rightarrow \frac{3}{2}x = -3 \Rightarrow x = -2$.

::sa VD
If $2x + 3y = 4$ and $4x - 3y = 5$, what is the value of $y$?
::key 1/3 | 0.3333 | 0.333
Adding: $6x = 9$, $x = \frac{3}{2}$. Then $3 + 3y = 4$, $y = \frac{1}{3}$.

::sa VD
If $3x + 7y = 41$ and $7x + 3y = 59$, what is the value of $x + y$?
::key 10
Add the equations: $10x + 10y = 100$, so $x + y = 10$. (No need to find $x$ and $y$ separately.)

::sa VD
A school spent \$410 on 40 items: calculators at \$18 each and rulers at \$2.50 each. How many calculators did the school buy?
::key 20
$c + r = 40$ and $18c + 2.5r = 410$. Substituting $r = 40 - c$: $18c + 100 - 2.5c = 410$, so $15.5c = 310$ and $c = 20$.

::sa VD
For what value of $k$ does the system $6x + ky = 5$ and $9x + 12y = 4$ have no solution?
::key 8
No solution needs equal slopes: $-\frac{6}{k} = -\frac{9}{12} = -\frac{3}{4}$, so $k = 8$. Check: $6x + 8y = 5$ times $\frac{3}{2}$ is $9x + 12y = 7.5 \ne 4$, so the lines are parallel.

::sa VD
Gym A charges a \$40 joining fee plus \$25 per month. Gym B charges a \$10 joining fee plus \$31 per month. After some whole number of months, the total amount paid is the same at both gyms. What is that total amount, in dollars?
::key 165
$40 + 25m = 10 + 31m \Rightarrow 30 = 6m \Rightarrow m = 5$ months. Total $= 40 + 25(5) = 165$ (check: $10 + 31(5) = 165$).
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Solving a simple system |
| 2 | Checking a solution |
| 3 | Substitution |
| 4 | Intersection of two lines |
| 5 | Parallel lines, no solution |
| 6 | Elimination by adding |
| 7 | Testing a point in a system of inequalities |
| 8 | Writing a system from a word problem |
| 9 | Elimination |
| 10 | Substitution |
| 11 | Number of solutions |
| 12 | Coin problem |
| 13 | Infinitely many solutions with a parameter |
| 14 | Mixture problem |
| 15 | Systems of inequalities |
| 16 | Elimination with multiplying |
| 17 | No solution with a parameter |
| 18 | Rate (current) problem |
| 19 | Three lines through one point |
| 20 | Inequality word problem |
| 21 | Elimination |
| 22 | Substitution |
| 23 | Elimination |
| 24 | Elimination with multiplying |
| 25 | Intersection of two lines |
| 26 | Elimination with fractions |
| 27 | Adding equations (structure) |
| 28 | Cost word problem |
| 29 | No solution with a parameter |
| 30 | Comparing two linear plans |

</div>
