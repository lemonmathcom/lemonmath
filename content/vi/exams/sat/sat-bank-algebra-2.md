---
title: SAT Math: luyện Algebra, phần 2
description: "35 câu SAT Math mảng Algebra tiếp theo: hàm bậc nhất, bất phương trình và hệ, chấm điểm ngay, có lời giải."
minutes: 55
type: pack
textlang: en
---

Phần 2 tiếp tục mảng Algebra với nhiều câu về hàm bậc nhất và bất phương trình hơn. Bạn đọc kĩ điều đề hỏi, vì nhiều phương án sai là một bước tính giữa chừng.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Questions

:::quiz test
::mc VD
A drama club's profit $P$, in dollars, from selling $n$ tickets to its show is given by $P(n) = 14n - 350$. Which of the following is the best interpretation of 350 in this context?
A. The price of one ticket, in dollars
B. The number of tickets the club must sell to break even
C. The club's profit, in dollars, from selling 14 tickets
D. The club's costs for the show, in dollars, that do not depend on the number of tickets sold
::key D
$P(0) = -350$: if no tickets are sold, the club loses 350 dollars, which is the amount of its costs that do not depend on ticket sales. 14 is the price of a ticket, and the break-even number is $350 \div 14 = 25$ tickets.

::mc VD
The table shows some values of the linear function $f$.

| $x$ | $-2$ | 1 | 5 | 10 |
|---|---|---|---|---|
| $f(x)$ | 17 | 8 | $-4$ | $-19$ |

What is the value of $f(8)$?
A. $-13$
B. $-7$
C. $5$
D. $13$
::key A
Slope $= \frac{8 - 17}{1 - (-2)} = -3$ (the other rows agree). From $x = 10$ to $x = 8$, $x$ decreases by 2, so $f$ increases by 6: $f(8) = -19 + 6 = -13$. Equivalently $f(x) = -3x + 11$.

::mc VDC
For the linear function $f$, $f(x + 2) - f(x) = 7$ for all values of $x$, and $f(4) = 9$. What is the value of $f(-6)$?
A. $-61$
B. $-35$
C. $-26$
D. $44$
::key C
An increase of 2 in $x$ raises $f$ by 7, so the slope is $\frac{7}{2}$. From $x = 4$ to $x = -6$ is a change of $-10$, so $f$ changes by $-10 \cdot \frac{7}{2} = -35$: $f(-6) = 9 - 35 = -26$. Trap: using 7 as the slope gives $-61$; $-35$ is only the change.

::mc VDC
The linear functions $f$ and $g$ are defined by $f(x) = 3x + a$ and $g(x) = bx - 4$, where $a$ and $b$ are constants. The graphs of $f$ and $g$ intersect at a point with $x$-coordinate 2, and $f(5) = g(5) + 6$. What is the value of $a + b$?
A. $-8$
B. $-7$
C. $1$
D. $7$
::key B
The difference $d(x) = f(x) - g(x) = (3 - b)x + (a + 4)$ is linear, with $d(2) = 0$ and $d(5) = 6$. Its slope is $\frac{6 - 0}{5 - 2} = 2$, so $3 - b = 2$ and $b = 1$. Then $d(2) = 2(2) + a + 4 = 0$, so $a = -8$, and $a + b = -7$. The values $-8$ and 1 are $a$ and $b$ alone.

::mc TH
In the $xy$-plane, the graph of a linear function has an $x$-intercept at $(6, 0)$ and a $y$-intercept at $(0, -4)$. Which equation defines the graph?
A. $y = -\frac{2}{3}x - 4$
B. $y = \frac{3}{2}x - 4$
C. $y = \frac{2}{3}x + 6$
D. $y = \frac{2}{3}x - 4$
::key D
Slope $= \frac{0 - (-4)}{6 - 0} = \frac{2}{3}$ and the $y$-intercept is $-4$, so $y = \frac{2}{3}x - 4$. The slope $\frac{3}{2}$ divides the changes the wrong way.

::mc VDC
For the linear function $f$, $f(4) = 2f(0)$ and $f(2) + f(6) = 24$. What is the value of $f(10)$?
A. $6$
B. $12$
C. $21$
D. $30$
::key C
Because $f$ is linear and 4 is halfway between 2 and 6, $f(2) + f(6) = 2f(4)$, so $f(4) = 12$ and $f(0) = 6$. The slope is $\frac{12 - 6}{4 - 0} = \frac{3}{2}$, so $f(10) = 6 + 10 \cdot \frac{3}{2} = 21$. (With $f(x) = mx + b$: $4m + b = 2b$ gives $b = 4m$, and $8m + 2b = 24$ gives $16m = 24$, so $m = \frac{3}{2}$ and $b = 6$.) Traps: 30 treats $f$ as proportional ($\frac{10}{4} \cdot 12$); 12 and 6 are $f(4)$ and $f(0)$.

::mc VDC
A city's bus fleet had 340 buses at the start of 2020, and the city has added the same number of buses each year since then. At the start of 2026, the fleet had 418 buses. If this linear trend continues, at the start of which year will the fleet first have more than 500 buses?
A. 2032
B. 2033
C. 2034
D. 2058
::key B
The fleet grows by $\frac{418 - 340}{6} = 13$ buses per year, so $B(t) = 340 + 13t$, where $t$ is years after 2020. Solve $340 + 13t > 500$: $t > \frac{160}{13} \approx 12.3$. The first whole year is $t = 13$, which is 2033 ($B = 509$; at $t = 12$, $B = 496$). Trap: rounding 12.3 down gives 2032.

::mc TH
$x + y = 15$

$x - y = 3$

If $(x, y)$ is the solution to the system of equations above, what is the value of $x$?
A. $3$
B. $6$
C. $9$
D. $12$
::key C
Add the equations: $2x = 18$, so $x = 9$ (and $y = 6$). The value 6 is $y$.

::sa TH
$y = 2x + 1$

$3x + y = 26$

If $(x, y)$ is the solution to the system of equations above, what is the value of $y$?
::key 11
Substitute $y = 2x + 1$: $3x + 2x + 1 = 26$, so $5x = 25$ and $x = 5$. Then $y = 2(5) + 1 = 11$.

::mc TH
A science museum charges 12 dollars for each adult ticket and 7 dollars for each student ticket. A group of 20 people paid a total of 195 dollars for tickets. How many adult tickets did the group buy?
A. $7$
B. $9$
C. $11$
D. $13$
::key C
Let $a + s = 20$ and $12a + 7s = 195$. Substitute $s = 20 - a$: $12a + 140 - 7a = 195$, so $5a = 55$ and $a = 11$. The value 9 is the number of student tickets.

::mc TH
Which of the following systems of equations has no solution?
A. $y = 3x + 2$ and $y = -3x + 2$
B. $2x + y = 4$ and $4x + 2y = 8$
C. $x - y = 1$ and $x + y = 1$
D. $y = 3x + 2$ and $y = 3x - 5$
::key D
In $y = 3x + 2$ and $y = 3x - 5$, the lines have the same slope and different $y$-intercepts, so they are parallel and never meet. The system with $2x + y = 4$ and $4x + 2y = 8$ describes one line (infinitely many solutions); the other two systems have exactly one solution.

::mc VD
$6x - 9y = 12$

$4x - 6y = 8$

How many solutions does the system of equations above have?
A. Zero
B. Exactly one
C. Exactly two
D. Infinitely many
::key D
Divide the first equation by 3 and the second by 2: both become $2x - 3y = 4$. The equations describe the same line, so there are infinitely many solutions. Two distinct lines can never meet at exactly two points.

::mc VD
$3x + ky = 10$

$6x - 4y = 7$

In the system of equations above, $k$ is a constant. For what value of $k$ does the system have no solution?
A. $-8$
B. $-2$
C. $2$
D. $8$
::key B
Multiply the first equation by 2: $6x + 2ky = 20$. The lines are parallel when $2k = -4$, so $k = -2$; then the constants 20 and 7 differ, so the lines are distinct and there is no solution. The value 2 drops the sign, and $-8$ comes from inverting the ratio.

::sa VD
$2x + 3y = 23$

$5x - 2y = 10$

If $(x, y)$ is the solution to the system of equations above, what is the value of $x - y$?
::key -1
Multiply the first equation by 2 and the second by 3: $4x + 6y = 46$ and $15x - 6y = 30$. Add: $19x = 76$, so $x = 4$; then $8 + 3y = 23$ gives $y = 5$. So $x - y = -1$.

::mc VD
A coffee cart sells small drinks for 3.50 dollars each and large drinks for 5.25 dollars each. One morning the cart sold 84 drinks for a total of 378 dollars. How many large drinks did the cart sell that morning?
A. $30$
B. $36$
C. $48$
D. $54$
::key C
Let $s + l = 84$ and $3.5s + 5.25l = 378$. Substitute $s = 84 - l$: $294 - 3.5l + 5.25l = 378$, so $1.75l = 84$ and $l = 48$. The value 36 is the number of small drinks.

::mc VD
$y = 0.4x + 7.3$

$y = -1.6x + 15.7$

If $(x, y)$ is the solution to the system of equations above, what is the value of $y$?
A. $4.2$
B. $5.62$
C. $8.98$
D. $22.42$
::key C
Set the right sides equal: $0.4x + 7.3 = -1.6x + 15.7$, so $2x = 8.4$ and $x = 4.2$. Then $y = 0.4(4.2) + 7.3 = 8.98$. Desmos: graph both lines and click the intersection, $(4.2, 8.98)$. The value 4.2 is $x$, not $y$.

::sa VDC
$\frac{1}{2}x - \frac{3}{4}y = 5$

$ax + 9y = b$

In the system of equations above, $a$ and $b$ are constants. If the system has infinitely many solutions, what is the value of $a + b$?
::key -66
The equations must describe the same line, so the second is a multiple of the first. To turn $-\frac{3}{4}y$ into $9y$, multiply by $-12$: $-6x + 9y = -60$. So $a = -6$, $b = -60$ and $a + b = -66$. Trap: multiplying by 12 gives $6x - 9y = 60$, whose $y$-coefficient is $-9$, not 9, and leads to the wrong answer 66.

::mc VD
A shop mixes almonds that cost 11 dollars per kilogram with cashews that cost 16 dollars per kilogram to make 25 kilograms of a mix worth 13.40 dollars per kilogram. How many kilograms of cashews are in the mix?
A. $12$
B. $12.5$
C. $13$
D. $15$
::key A
Let $a + c = 25$ and $11a + 16c = 25(13.40) = 335$. Substitute $a = 25 - c$: $275 + 5c = 335$, so $c = 12$. The value 13 is the mass of almonds.

::sa VD
If $4x + 7y = 31$ and $3x + 5y = 22$, what is the value of $x + 2y$?
::key 9
Subtract the second equation from the first: $(4x - 3x) + (7y - 5y) = 31 - 22$, so $x + 2y = 9$ with no need to solve for $x$ and $y$ (they are $x = -1$, $y = 5$).

::mc VDC
In the $xy$-plane, line $p$ has equation $3x - 2y = 6$. Line $q$ has slope $\frac{3}{2}$ and passes through the point $(k, 2k)$, where $k$ is a constant. The system formed by the equations of lines $p$ and $q$ has no solution. Which of the following CANNOT be the value of $k$?
A. $-6$
B. $-3$
C. $0$
D. $6$
::key A
Line $p$ is $y = \frac{3}{2}x - 3$, so $p$ and $q$ are parallel. Parallel lines give no solution unless they are the same line, which happens exactly when $(k, 2k)$ lies on $p$: $3k - 2(2k) = 6$, so $-k = 6$ and $k = -6$. So $k$ cannot be $-6$; every other value works. Trap: a sign slip gives $k = 6$.

::sa VDC
$ax + by = 20$

$bx + ay = 16$

In the system of equations above, $a$ and $b$ are constants. If $(3, 2)$ is a solution to the system, what is the value of $a - b$?
::key 4
Substitute $(3, 2)$: $3a + 2b = 20$ and $3b + 2a = 16$. Subtract the second from the first: $a - b = 4$. (Solving fully gives $a = 5.6$ and $b = 1.6$, which is not needed.)

::mc VDC
$\frac{x}{3} + \frac{y}{2} = 4$

$\frac{x}{2} - \frac{y}{3} = \frac{5}{3}$

If $(x, y)$ is the solution to the system of equations above, what is the value of $xy$?
A. $4$
B. $6$
C. $10$
D. $24$
::key D
Multiply each equation by 6: $2x + 3y = 24$ and $3x - 2y = 10$. Multiply by 2 and 3 and add: $13x = 78$, so $x = 6$, and then $y = 4$. So $xy = 24$. Desmos: graph both equations as written and click the intersection, $(6, 4)$. The values 4, 6 and 10 are $y$, $x$ and $x + y$.

::mc TH
Which ordered pair $(x, y)$ satisfies both $y = x - 4$ and $2x + y = 11$?
A. $(1, 5)$
B. $(5, 1)$
C. $(3, 5)$
D. $(4, 0)$
::key B
Substitute $y = x - 4$: $2x + x - 4 = 11$, so $3x = 15$, $x = 5$ and $y = 1$. The pair $(3, 5)$ satisfies only the second equation, and $(4, 0)$ only the first.

::mc TH
Which of the following values of $x$ satisfies the inequality $5x - 3 > 22$?
A. $3$
B. $4$
C. $5$
D. $6$
::key D
Add 3: $5x > 25$, so $x > 5$. Only 6 works; $x = 5$ makes the two sides equal, which does not satisfy a strict inequality.

::mc TH
Which inequality is equivalent to $-2x + 7 \le 15$?
A. $x \le -4$
B. $x \ge -4$
C. $x \le 4$
D. $x \ge 4$
::key B
Subtract 7: $-2x \le 8$. Dividing by $-2$ reverses the inequality: $x \ge -4$. Trap: forgetting to reverse gives $x \le -4$.

::mc TH
A delivery van can carry at most 1,500 kilograms, including its driver. The driver weighs 80 kilograms, and each box weighs 35 kilograms. Which inequality represents the possible numbers of boxes $b$ that the van can carry with the driver?
A. $80 + 35b \ge 1{,}500$
B. $80b + 35 \le 1{,}500$
C. $80 + 35b \le 1{,}500$
D. $35b \le 1{,}500 + 80$
::key C
The total mass is the driver plus the boxes, $80 + 35b$, and at most means $\le$: $80 + 35b \le 1{,}500$. The inequality $35b \le 1{,}500 + 80$ adds the driver's mass to the limit instead of subtracting it.

::sa TH
Dana has 70 dollars to spend at a bookstore. Dana buys one pen for 6 dollars and wants to spend the rest on notebooks that cost 3.75 dollars each. What is the greatest number of notebooks Dana can buy?
::key 17
Solve $6 + 3.75n \le 70$: $3.75n \le 64$, so $n \le 17.0\overline{6}$. The greatest whole number is 17.

::mc VD
Which point $(x, y)$ is a solution to the inequality $y < -2x + 5$?
A. $(1, 3)$
B. $(2, 0)$
C. $(-1, 8)$
D. $(3, -1)$
::key B
Test each point. $(2, 0)$: $0 < -4 + 5 = 1$, true. $(1, 3)$: $3 < 3$ is false (the point is on the boundary line, which is not included). $(-1, 8)$: $8 < 7$ is false. $(3, -1)$: $-1 < -1$ is false.

::mc VD
A school's art department can spend at most 600 dollars on easels and drawing boards. Each easel costs 45 dollars and each drawing board costs 30 dollars. The department needs at least 15 items in total. Which system of inequalities represents the possible numbers of easels $e$ and drawing boards $d$ the department can buy?
A. $45e + 30d \ge 600$ and $e + d \le 15$
B. $45e + 30d \le 600$ and $e + d \ge 15$
C. $45e + 30d \le 600$ and $e + d \le 15$
D. $e + d \le 600$ and $45e + 30d \ge 15$
::key B
Cost: $45e + 30d \le 600$ (at most 600 dollars). Count: $e + d \ge 15$ (at least 15 items). The other systems reverse an inequality or mix up which expression is compared with 600 and which with 15.

::sa VD
If $3(x - 4) + 2 \ge 7x - 22$, what is the greatest possible value of $x$?
::key 3
Expand: $3x - 10 \ge 7x - 22$. Then $12 \ge 4x$, so $x \le 3$. The greatest possible value is 3.

::sa VDC
In the inequality $a(x - 2) > 3x + 4$, $a$ is a constant. If the solution set of the inequality is all values of $x$ less than $-5$, what is the value of $a$?
::key 11/7 | 1.571
Rewrite as $(a - 3)x > 2a + 4$. A solution set of the form $x < \ldots$ means dividing by $a - 3$ reverses the inequality, so $a - 3 < 0$ and $x < \frac{2a + 4}{a - 3}$. Set $\frac{2a + 4}{a - 3} = -5$: $2a + 4 = -5a + 15$, so $a = \frac{11}{7}$, which is indeed less than 3. Shortcut: the boundary $x = -5$ makes the two sides equal, $a(-7) = -11$.

::mc VD
Electricity plan A costs 25 dollars per month plus 0.10 dollars per kilowatt-hour used. Plan B costs 40 dollars per month plus 0.04 dollars per kilowatt-hour used. For which numbers of kilowatt-hours $e$ used in a month does plan B cost less than plan A?
A. $e < 250$
B. $e > 150$
C. $e > 375$
D. $e > 250$
::key D
Solve $40 + 0.04e < 25 + 0.10e$: $15 < 0.06e$, so $e > 250$. The value 375 comes from $15 \div 0.04$ and 150 from $15 \div 0.10$; both use only one plan's rate.

::mc VDC
The length of a rectangular garden is 3 meters more than twice its width $w$, in meters. The perimeter of the garden must be at most 72 meters, and its length must be at least 20 meters. Which of the following describes all possible values of $w$?
A. $8.5 \le w \le 11$
B. $8.5 \le w \le 23$
C. $10 \le w \le 11$
D. $0 < w \le 11$
::key A
The length is $2w + 3$. Perimeter: $2(w + 2w + 3) = 6w + 6 \le 72$, so $w \le 11$. Length: $2w + 3 \ge 20$, so $w \ge 8.5$. Together, $8.5 \le w \le 11$. Traps: using $w + (2w + 3)$ as the perimeter gives an upper bound of 23; ignoring the 3 meters gives a lower bound of 10.

::mc VD
A dietitian plans a meal with $x$ servings of food P and $y$ servings of food Q. Each serving of food P has 4 grams of protein and 120 calories, and each serving of food Q has 9 grams of protein and 150 calories. The meal must have at least 60 grams of protein and at most 1,200 calories. Which of the following ordered pairs $(x, y)$ meets both requirements?
A. $(3, 5)$
B. $(6, 4)$
C. $(2, 6)$
D. $(9, 1)$
::key C
The requirements are $4x + 9y \ge 60$ and $120x + 150y \le 1{,}200$. $(2, 6)$: 62 grams and 1,140 calories, both met. $(3, 5)$ has only 57 grams; $(6, 4)$ has 1,320 calories; $(9, 1)$ fails both.

::sa VDC
In the $xy$-plane, the solutions to the system of inequalities $y \le -3x + 18$ and $y \ge 2x - 2$ form a region. What is the greatest possible $x$-coordinate of a point in this region?
::key 4
A point exists for a given $x$ only when $2x - 2 \le -3x + 18$, that is, $5x \le 20$ and $x \le 4$. At $x = 4$, $y = 6$ satisfies both. Desmos: graph both inequalities; the overlap is a wedge opening to the left whose rightmost point is the intersection of the boundary lines, $(4, 6)$.
:::

## Which lesson each question comes from

| Questions | Skill | Lesson |
|---|---|---|
| 1, 2, 3, 4, 5, 6, 7 | Linear functions | [Hàm số bậc nhất và bất phương trình](lesson:sat-linear-functions-inequalities) |
| 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 23 | Systems of two linear equations | [Phương trình và hệ phương trình bậc nhất](lesson:sat-linear-equations-systems) |
| 16, 22 | Systems of two linear equations | [Dùng Desmos và các mẹo làm bài SAT](lesson:sat-desmos-strategies) |
| 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34 | Linear inequalities in one or two variables | [Hàm số bậc nhất và bất phương trình](lesson:sat-linear-functions-inequalities) |
| 35 | Linear inequalities in one or two variables | [Dùng Desmos và các mẹo làm bài SAT](lesson:sat-desmos-strategies) |

</div>
