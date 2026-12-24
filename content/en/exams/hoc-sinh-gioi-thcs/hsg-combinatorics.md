---
title: "Gifted maths: counting, pigeonhole, invariants and games"
description: "Counting, the pigeonhole principle, invariants, colouring and two-player games for grades 6–9 competitions, with worked examples and full solutions."
minutes: 120
type: pack
numbers: loose
---

Combinatorics is usually the unfamiliar question of a competition paper. It may be a counting problem, a pigeonhole problem, a process that repeats the same step (invariants), a colouring of a square board or a game for two players. You do not need much background here: divisibility, remainders and area are enough. What you do need is careful reasoning, written out clearly step by step.

## Key ideas

**1. Counting rules.**
- *Sum rule:* if a task can be done in one of two ways that do not overlap, the first in $m$ ways and the second in $n$ ways, then there are $m + n$ ways.
- *Product rule:* if a task has two stages, the first can be done in $m$ ways, and for each of these the second can be done in $n$ ways, then there are $m\cdot n$ ways.
- The number of ways to arrange $n$ different objects in a row is $n! = 1\cdot 2\cdots n$.
- The number of ways to choose $k$ objects (the order does not matter) from $n$ different objects is
$$\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!}.$$
(Choosing in order gives $n(n-1)\cdots(n-k+1)$ ways, and each group of $k$ objects is counted $k!$ times.) In particular, $\binom{n}{2} = \dfrac{n(n-1)}{2}$ is the number of segments joining $n$ points, and the number of matches when $n$ teams each play every other team once.
- *Counting the complement:* it is often easier to count the cases that do not satisfy the condition and subtract from the total.
- *Inclusion–exclusion:*
$$\begin{aligned}|A\cup B\cup C| &= |A| + |B| + |C|\\&\quad - |A\cap B| - |B\cap C| - |C\cap A|\\&\quad + |A\cap B\cap C|.\end{aligned}$$

**2. The pigeonhole principle.** If $n + 1$ objects are placed in $n$ boxes, then some box contains at least $2$ objects. In general, if $kn + 1$ objects are placed in $n$ boxes, then some box contains at least $k + 1$ objects. (Proof by contradiction: if every box had at most $k$ objects, there would be at most $kn$ objects.)

Common "boxes" are the remainders modulo $m$, the pairs of remainders $\{r,\, m - r\}$, and the small cells of a figure that has been divided up. *Geometric form:* if several figures lie inside a figure $F$ and their total area is greater than the area of $F$, then two of them have a common point.

**3. Invariants and monovariants.** When a state is changed many times by the same rule, look for a quantity that *does not change* at any step (an invariant): the parity of a sum, the remainder of a sum, a product, an alternating sum... If the target state has a different value of the invariant from the starting state, the target cannot be reached. A *monovariant* is a quantity that always increases (or always decreases) at each step. If it can take only finitely many values (or if it is a decreasing non-negative integer), the process must stop.

**4. Colouring.** To prove that a board cannot be tiled with given pieces, colour the cells so that every piece always covers a fixed number of cells of each colour (for example, each $1\times 2$ domino covers one black and one white cell of a chessboard). Then count the cells of each colour on the board to reach a contradiction.

**5. Two-player games.** Consider a finite game for two players who take turns, with no draws, where both players know the whole state. A state is a *losing position* if the player about to move loses when the opponent plays correctly; otherwise it is a *winning position*. To prove that a set $L$ of states is exactly the set of losing positions, it is enough to check that:
- the final state (the player about to move cannot move and loses) belongs to $L$;
- from every state in $L$, every move leads to a state outside $L$;
- from every state outside $L$, there is at least one move to a state in $L$.

Then the first player wins if and only if the starting state is not in $L$, and the winning strategy is always to move to a state in $L$. Another common strategy is *symmetry*: after each move of the opponent, make the "mirror" move to restore a balanced position.

## Problem types and worked examples

### Type 1: Counting

Method: split into clear cases (no overlap, nothing missing) and use the product rule in each case. Fill the most restricted position first. To count figures (segments, triangles), count all the sets of points and subtract those that do not form the figure.

:::example
How many four-digit numbers have four different digits, are divisible by $5$ and have an odd thousands digit?

**Solution.** Let the number be $\overline{abcd}$, where $a, b, c, d$ are all different, $a$ is odd (so $a \ne 0$), and $d \in \{0, 5\}$ because the number is divisible by $5$.

*Case $d = 0$.* $a$ is chosen from $\{1, 3, 5, 7, 9\}$: $5$ ways. $b$ is chosen from the $8$ remaining digits (different from $a$ and $0$): $8$ ways; $c$: $7$ ways. This gives $5\cdot 8\cdot 7 = 280$ numbers.

*Case $d = 5$.* $a$ is odd and different from $5$: $a \in \{1, 3, 7, 9\}$, $4$ ways. $b$ is chosen from the $8$ remaining digits (different from $a$ and $5$; it may be $0$): $8$ ways; $c$: $7$ ways. This gives $4\cdot 8\cdot 7 = 224$ numbers.

The two cases do not overlap, so there are $280 + 224 = 504$ numbers.
:::

:::example
There are $12$ points in the plane. Exactly $5$ of them lie on a line $d$, and any three points that do not all belong to this group of $5$ are not collinear.

a) How many lines pass through at least two of the $12$ points?

b) How many triangles have their three vertices among the $12$ points?

**Solution.**

a) The number of pairs of points is $\binom{12}{2} = \dfrac{12\cdot 11}{2} = 66$. Each pair determines a line. A pair with at least one point outside $d$ determines a line that contains exactly two of the given points (a third point would give three collinear points that do not all belong to the group of $5$, which is not allowed). So these pairs give different lines. The $\binom{5}{2} = 10$ pairs on $d$ all give the same line $d$. So the number of lines is $66 - 10 + 1 = 57$.

b) The number of sets of three points is $\binom{12}{3} = \dfrac{12\cdot 11\cdot 10}{6} = 220$. Three points do not form a triangle if and only if they are collinear, that is, all three belong to the group of $5$ on $d$: there are $\binom{5}{3} = 10$ such sets. So there are $220 - 10 = 210$ triangles.
:::

### Type 2: The pigeonhole principle

Method: decide what the "objects" and the "boxes" are, so that there are more objects than boxes and two objects in the same box give what you want to prove. In number theory the boxes are usually remainders; in geometry they are the small pieces of the given figure.

:::example
Prove that some positive integer written only with the digit $7$ is divisible by $2027$.

**Solution.** Consider the $2027$ numbers $a_k = \underbrace{77\ldots7}_{k \text{ digits}}$, $k = 1, 2, \ldots, 2027$.

If some $a_k$ is divisible by $2027$, we are done. If not, the remainders of the $a_k$ modulo $2027$ take only the $2026$ values $1, 2, \ldots, 2026$. There are $2027$ numbers but only $2026$ remainders, so by the pigeonhole principle there are $i < j$ with $a_j \equiv a_i \pmod{2027}$. Then
$$a_j - a_i = \underbrace{77\ldots7}_{j-i}\underbrace{00\ldots0}_{i} = a_{j-i}\cdot 10^{i}$$
is divisible by $2027$. Since $2027$ is odd and not divisible by $5$, $\gcd(10^i, 2027) = 1$, so $2027 \mid a_{j-i}$. So $a_{j-i}$ is a number of the required kind.
:::

:::example
There are $25$ points inside a $3\times 4$ rectangle. Prove that three of them lie in a circle of radius $0.75$.

**Solution.** Divide the rectangle into $3\cdot 4 = 12$ squares of side $1$ with lines parallel to its sides (a point on a dividing line is assigned to one of the squares that contain it). Since $25 = 2\cdot 12 + 1$, by the pigeonhole principle some small square contains at least $3$ points.

A square of side $1$ lies inside its circumscribed circle. The centre of this circle is the centre of the square, and its radius is half the diagonal, $\dfrac{\sqrt2}{2} \approx 0.707 < 0.75$. So the circle with the same centre and radius $0.75$ contains the square, and therefore the three points.
:::

### Type 3: Invariants and monovariants

Method: try a few steps to guess a quantity that does not change. Prove that it does not change at *any* step (take a general step with any numbers $a$, $b$), then compare the starting and the final values.

:::example
The ten numbers $1, 2, 3, \ldots, 10$ are written on a board. At each step we erase any two numbers $a$, $b$ and write the number $ab + a + b$. After $9$ steps one number is left. Which number is it?

**Solution.** For the numbers on the board, consider the product $P = \prod (x + 1)$, where $x$ runs over all the numbers on the board. When $a$, $b$ are replaced by $c = ab + a + b$, the two factors $(a+1)(b+1)$ are replaced by
$$c + 1 = ab + a + b + 1 = (a + 1)(b + 1),$$
and the other factors stay the same. So $P$ does not change at any step.

At the start $P = 2\cdot 3\cdots 11 = 11! = 39\,916\,800$. When one number $x$ is left, $P = x + 1$. Therefore $x = 11! - 1 = 39\,916\,799$, whatever the order of the steps.
:::

### Type 4: Colouring

Method: choose a colouring for which each piece (or each move) has a fixed effect on the number of cells of each colour. Count the cells of each colour on the whole board to find a contradiction.

:::example
Can a $6\times 6$ board be covered by $9$ rectangular tiles of size $1\times 4$ (each tile covers exactly $4$ cells, with no overlaps and nothing sticking out)?

**Solution.** Number the rows $1, \ldots, 6$ from top to bottom and the columns $1, \ldots, 6$ from left to right. Give the cell in row $i$, column $j$ the colour $r$, where $r \in \{0, 1, 2, 3\}$ is the remainder of $i + j$ modulo $4$.

A horizontal $1\times 4$ tile covers four cells $(i, j), (i, j+1), (i, j+2), (i, j+3)$. Their values of row plus column are four consecutive integers, so they give all four remainders modulo $4$: the tile covers exactly one cell of each colour. The same is true for a vertical tile. If $9$ tiles covered the board, there would be exactly $9$ cells of each colour.

Count the cells of colour $3$: $i + j$ (with $2 \le i + j \le 12$) leaves remainder $3$ modulo $4$ when $i + j \in \{3, 7, 11\}$. There are $2$ cells with $i + j = 3$, $6$ with $i + j = 7$ and $2$ with $i + j = 11$, a total of $10 \ne 9$. This is a contradiction.

So the $6\times 6$ board cannot be covered by $1\times 4$ tiles.
:::

### Type 5: Two-player games

Method: work out a few small states to find the pattern of the losing positions, then prove the pattern with the three conditions in Key idea 5; or look for a symmetry strategy.

:::example
There are $2026$ pebbles on a table. An and Bình take turns to remove pebbles, and An goes first. Each turn a player removes $1$, $3$ or $4$ pebbles. The player who takes the last pebble wins. Who has a winning strategy?

**Solution.** Let the state be the number $n$ of pebbles left when a player is about to move. We prove that the set of losing positions is
$$L = \{\, n : n \text{ leaves remainder } 0 \text{ or } 2 \text{ modulo } 7 \,\}.$$

- $n = 0$: the player about to move has no pebbles to take, which means that the opponent has just taken the last one. So this player loses, and $0 \in L$.
- From $n \in L$: removing $1$, $3$, $4$ pebbles changes the remainder modulo $7$ from $0$ to $6, 4, 3$, and from $2$ to $1, 6, 5$. None of these is $0$ or $2$. So every move from $L$ leaves $L$.
- From $n \notin L$ (remainder $1, 3, 4, 5, 6$): remainder $1$: remove $1$ (remainder $0$); $3$: remove $3$ (remainder $0$); $4$: remove $4$ (remainder $0$); $5$: remove $3$ (remainder $2$); $6$: remove $4$ (remainder $2$). These moves are possible because $n$ is not less than the number of pebbles to remove (for example, if the remainder is $5$, then $n \ge 5 > 3$). So there is always a move into $L$.

We have $2026 = 7\cdot 289 + 3$, so $2026 \notin L$ and An wins. The strategy: on the first turn An removes $3$ pebbles (leaving $2023$, a multiple of $7$). After each turn of Bình, An removes pebbles as in the list above, so that the number left always has remainder $0$ or $2$ modulo $7$. Bình always has to move from a losing position. The number of pebbles keeps decreasing, so in the end Bình faces the state $0$, which means that An has taken the last pebble.
:::

:::example
There are two piles of sweets, one with $25$ and one with $31$. Two players take turns. On each turn a player chooses one pile and takes any number of sweets from it (at least $1$, possibly the whole pile). The player who takes the last sweet wins. Who has a winning strategy, the first or the second player?

**Solution.** The first player wins with this symmetry strategy.

On the first turn, the first player takes $6$ sweets from the pile of $31$, leaving $25$ and $25$. From then on, whenever the second player takes $k$ sweets from one pile, the first player takes exactly $k$ from the other.

We check that this is always possible. After each turn of the first player the two piles are equal. When the second player takes $k \ge 1$ sweets from one pile, the other pile still has at least $k$ (the piles were equal before), so the first player can always take $k$ sweets and make the piles equal again. In particular, there are always sweets left after a turn of the second player (the other pile is not empty), so the second player never takes the last sweet. The total number of sweets decreases on every turn, so the game ends, and the first player takes the last sweet.
:::

## Common mistakes

:::warning
- Counting something twice or missing something when splitting into cases: in Example 1, forgetting that $a$ cannot be $5$ when $d = 5$, or allowing $b$ to be $0$ when $d = 0$.
- Using the pigeonhole principle without saying what the "objects" and the "boxes" are, or when there are not more objects than boxes. In a geometry problem, forgetting to explain why points in the same small cell satisfy the requirement (the distance, or a circle that contains the cell).
- With invariants: checking only a few particular steps instead of proving the claim for a general step; or finding an invariant but not comparing it with the target state.
- With games: describing a strategy without proving that it can always be carried out (every move is legal) and always leads to a win; or announcing the winner without looking at the final position.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
How many three-digit numbers have digits that add up to $5$?

::solution
For $\overline{abc}$ we need $a \ge 1$ and $a + b + c = 5$. For each value of $a$, the number of pairs $(b, c)$ with $b + c = 5 - a$ is $6 - a$ (because $b$ takes the values $0, 1, \ldots, 5 - a$ and then $c$ is determined). For $a = 1, 2, 3, 4, 5$ there are $5, 4, 3, 2, 1$ numbers. The total is $15$ numbers.

Answer: $15$.
:::

:::exercise
A class has $40$ students. Prove that at least $4$ students in the class have their birthday in the same month.

::solution
Take the $12$ months as $12$ boxes and the $40$ students as $40$ objects. If every month had at most $3$ birthdays, the class would have at most $12\cdot 3 = 36 < 40$ students, which is impossible. So some month has at least $4$ birthdays.
:::

:::exercise
a) In a chess tournament with $9$ players, every two players play each other exactly once. How many games are there?

b) How many diagonals does a convex polygon with $12$ sides have? How many triangles have three vertices that are vertices of the polygon?

::solution
a) Each game corresponds to a pair of players: $\binom{9}{2} = \dfrac{9\cdot 8}{2} = 36$ games.

b) The number of segments joining two vertices is $\binom{12}{2} = 66$. Of these, $12$ are sides, so there are $66 - 12 = 54$ diagonals. In a convex polygon no three vertices are collinear, so the number of triangles is $\binom{12}{3} = \dfrac{12\cdot 11\cdot 10}{6} = 220$.

Answer: $36$ games; $54$ diagonals; $220$ triangles.
:::

:::exercise
There are $50$ matches on a table. Two players take turns, and each turn a player takes $1$, $2$, $3$ or $4$ matches. The player who has to take the last match loses. Who has a winning strategy, the first or the second player? Describe the strategy.

::solution
Let $n$ be the number of matches left when a player is about to move. The set of losing positions is $L = \{ n \ge 1 : n \text{ leaves remainder } 1 \text{ modulo } 5 \}$.

- $n = 1$: the player about to move has to take the last match and loses, so $1 \in L$.
- From $n \in L$, $n \ge 6$: after taking $k \in \{1, 2, 3, 4\}$ matches, $n - k$ leaves the remainder of $1 - k$ modulo $5$, that is, $0, 4, 3, 2$, which is not in $L$.
- From $n \notin L$ (and $n \ge 2$): take $k$ matches, where $k$ is the remainder of $n - 1$ modulo $5$ ($k \in \{1, 2, 3, 4\}$, $k \le n - 1$). Then $n - k \ge 1$ matches are left and $n - k$ leaves remainder $1$ modulo $5$.

$50$ leaves remainder $0$ modulo $5$, so $50 \notin L$: the first player wins. The strategy: take $4$ matches on the first turn (leaving $46$); after that, whenever the opponent takes $k$ matches, take $5 - k$. The numbers left after the first player's turns are $46, 41, \ldots, 6, 1$, and the opponent has to take the last match.

Answer: the first player wins.
:::

:::exercise
The numbers $1, 2, \ldots, 15$ are written on a board. At each step we erase any two numbers and write either their sum or the difference of the larger and the smaller. After $14$ steps one number is left. Can this number be $7$?

::solution
Look at the parity of the sum of the numbers on the board. When $a$, $b$ are replaced by $a + b$, the sum does not change. When they are replaced by $|a - b|$, the sum decreases by $a + b - |a - b| = 2\min(a, b)$, which is even. So the parity of the sum never changes. At the start the sum is $1 + 2 + \cdots + 15 = 120$, which is even. So the last number is even and cannot be $7$.

Answer: no.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
How many integers from $1$ to $1000$ are not divisible by any of the numbers $2$, $3$, $5$?

::solution
Let $A_k$ be the set of integers from $1$ to $1000$ divisible by $k$; $|A_k| = \left\lfloor \dfrac{1000}{k} \right\rfloor$. We have $|A_2| = 500$, $|A_3| = 333$, $|A_5| = 200$; $|A_2\cap A_3| = |A_6| = 166$, $|A_3\cap A_5| = |A_{15}| = 66$, $|A_2\cap A_5| = |A_{10}| = 100$; $|A_2\cap A_3\cap A_5| = |A_{30}| = 33$. By inclusion–exclusion,
$$|A_2\cup A_3\cup A_5| = 500 + 333 + 200 - 166 - 66 - 100 + 33 = 734.$$
The number of integers not divisible by any of $2, 3, 5$ is $1000 - 734 = 266$.

Answer: $266$.
:::

:::exercise
Prove that among any $8$ integers we can choose two whose sum or difference is divisible by $12$.

::solution
Split the remainders modulo $12$ into $7$ groups: $\{0\}$, $\{6\}$, $\{1, 11\}$, $\{2, 10\}$, $\{3, 9\}$, $\{4, 8\}$, $\{5, 7\}$. There are $8$ numbers but only $7$ groups, so by the pigeonhole principle there are two numbers $x$, $y$ whose remainders are in the same group.

- If $x$, $y$ have the same remainder, then $12 \mid x - y$.
- If not, their remainders are $r$ and $12 - r$ (with $1 \le r \le 5$), and $x + y$ is congruent to $r + 12 - r = 12$ modulo $12$, that is, $12 \mid x + y$.
:::

:::exercise
Let $a_1, a_2, \ldots, a_{10}$ be $10$ positive integers written in this order. Prove that we can choose one or more consecutive numbers in the row whose sum is divisible by $10$.

::solution
Put $S_k = a_1 + a_2 + \cdots + a_k$ for $k = 1, 2, \ldots, 10$. If some $S_k$ is divisible by $10$, choose the numbers $a_1, \ldots, a_k$. If not, the $10$ numbers $S_1, \ldots, S_{10}$ have remainders modulo $10$ in $\{1, 2, \ldots, 9\}$ ($9$ values), so there are $i < j$ such that $S_i$, $S_j$ have the same remainder. Then $S_j - S_i = a_{i+1} + a_{i+2} + \cdots + a_j$ is divisible by $10$, and this is a sum of consecutive numbers in the row.
:::

:::exercise
A rectangular chocolate bar has $6\times 8$ squares. Two players take turns. On each turn a player chooses a piece with at least two squares and breaks it into two pieces along a straight grid line. The player who cannot break any piece loses. Who wins, however the two players play?

::solution
At the start there is $1$ piece. Each break replaces one piece by two, so the number of pieces goes up by exactly $1$. As long as some piece has at least two squares, a break is possible. The game ends if and only if every piece is a single square, that is, when there are $48$ pieces. So the game always lasts exactly $48 - 1 = 47$ breaks, however it is played. The first player makes breaks number $1, 3, 5, \ldots, 47$. After break $47$ it is the second player's turn, and this player cannot move.

Answer: the first player always wins.
:::

:::exercise
There is one beetle on each cell of a $7\times 7$ board. At the same moment, every beetle crawls to a cell that shares a side with its own cell. Prove that afterwards at least one cell is empty.

::solution
Colour the board like a chessboard with black corners. The cell in row $i$, column $j$ is black when $i + j$ is even, and counting gives $25$ black and $24$ white cells. Two cells that share a side always have different colours, so the $25$ beetles that start on black cells all move to white cells. There are $25$ beetles on $24$ white cells, so by the pigeonhole principle some white cell holds at least $2$ beetles. Then the $49$ beetles occupy at most $48$ cells, so at least one cell is empty.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Consider the points with integer coordinates on a square grid. An ant walks from $A(0, 0)$ to $B(6, 4)$, and each step goes $1$ unit to the right or $1$ unit up. How many paths do not pass through the point $C(3, 2)$?

::solution
A path from $(0, 0)$ to $(a, b)$ has $a + b$ steps, $b$ of which go up. The path is completely determined by the positions of the $b$ upward steps among the $a + b$ steps, so there are $\binom{a+b}{b}$ paths.

From $A$ to $B$: $\binom{10}{4} = \dfrac{10\cdot 9\cdot 8\cdot 7}{24} = 210$. Through $C$: there are $\binom{5}{2} = 10$ paths from $A$ to $C$ and $\binom{5}{2} = 10$ paths from $C$ to $B$ (right $3$, up $2$), so the product rule gives $100$ paths. Not through $C$: $210 - 100 = 110$.

(You can check this with a table of running totals: the number of paths to each point is the sum of the numbers for the point to its left and the point below it, with $0$ written at $C$. The cell for $B$ then shows $110$.)

Answer: $110$.
:::

:::exercise
Some points are given inside an equilateral triangle of side $4$.

a) Prove that if there are $17$ points, then two of them are at most $1$ apart.

b) Prove that if there are $33$ points, then three of them lie in a circle of radius $0.6$.

::solution
Draw lines parallel to the sides that divide each side into $4$ equal parts. The equilateral triangle of side $4$ is divided into $16$ equilateral triangles of side $1$ (row $k$ from the top has $2k - 1$ triangles, and $1 + 3 + 5 + 7 = 16$). A point on a dividing line is assigned to one of the triangles that contain it.

*Lemma.* For any two points $X$, $Y$ of a triangle (including its boundary), $XY$ is not greater than the longest side of the triangle. *Proof:* extend the segment $XY$ in both directions until it meets the boundary at $X'$, $Y'$; then $XY \le X'Y'$. Suppose $X'$ is on the side $UV$. In triangle $UVY'$, one of the angles $\angle Y'X'U$, $\angle Y'X'V$ is at least $90^\circ$ (they add up to $180^\circ$), so the side opposite that angle is greater than $Y'X'$. Hence $X'Y' \le \max(Y'U, Y'V)$. Repeat the argument for the point $Y'$ on a side and the vertex $U$ (or $V$): $Y'U$ and $Y'V$ are not greater than the longest side. (If $X'$ is a vertex, the first step is obvious.)

a) $17 > 16$, so two points lie in the same small triangle of side $1$. By the lemma, the distance between them is at most $1$.

b) $33 = 2\cdot 16 + 1$, so some small triangle contains at least $3$ points. An equilateral triangle of side $1$ lies inside its circumscribed circle, whose radius is $\dfrac{1}{\sqrt3}$ (this is $\dfrac23$ of the height $\dfrac{\sqrt3}{2}$). Since $\left(\dfrac{1}{\sqrt3}\right)^2 = \dfrac13 < 0.36 = 0.6^2$, the circle with the same centre and radius $0.6$ contains the small triangle and the three points.
:::

:::exercise
Six cells are arranged in a circle and contain the numbers $a_1, a_2, \ldots, a_6$ in clockwise order ($a_6$ is next to $a_1$). At each step we choose two neighbouring cells and add $1$ to both numbers.

a) At the start the numbers are $2, 0, 1, 0, 0, 0$. Can all six numbers become equal after some steps?

b) Answer the same question when the starting numbers are $1, 0, 0, 1, 0, 0$.

::solution
Consider $T = (a_1 + a_3 + a_5) - (a_2 + a_4 + a_6)$. Two neighbouring cells in the circle (including the pair $a_6$, $a_1$) always have one odd and one even index. So each step increases $a_1 + a_3 + a_5$ by $1$ and $a_2 + a_4 + a_6$ by $1$, and $T$ does not change. If the six numbers are equal, then $T = 0$.

a) At the start $T = (2 + 1 + 0) - (0 + 0 + 0) = 3 \ne 0$, so the six numbers can never become equal.

b) At the start $T = (1 + 0 + 0) - (0 + 1 + 0) = 0$, so the necessary condition holds, and in fact it can be done: add $1$ to the cells $(a_2, a_3)$ and to the cells $(a_5, a_6)$, which gives $1, 1, 1, 1, 1, 1$.

Answer: a) no; b) yes.
:::

:::exercise
The number $2026$ is written on a board. Two players take turns. On each turn a player replaces the number $n$ on the board by $n - d$, where $d$ is a positive divisor of $n$ and $d < n$. The player who cannot move loses. Who has a winning strategy, the first or the second player?

::solution
The first player wins with this strategy: always subtract $d = 1$ (every number $n \ge 2$ has the divisor $1 < n$).

- The number $1$ has no positive divisor less than $1$, so a player who faces $1$ cannot move and loses. From every $n \ge 2$ a move is possible.
- If it is the first player's turn and the number on the board is an even number $n \ge 2$, the first player subtracts $1$ and leaves the odd number $n - 1 \ge 1$.
- If it is the second player's turn, the number on the board is an odd number $m$. If $m = 1$, the second player loses. If $m \ge 3$, every divisor $d$ of $m$ is odd, so $m - d$ is even, and $m - d > 0$ because $d < m$. So the second player always gives back an even number $\ge 2$.

At the start $2026$ is even and it is the first player's turn. So the first player can always move, and the second player always receives an odd number. The number on the board decreases on every turn, so the game ends, and the player who cannot move can only be the second player (facing the number $1$).

Answer: the first player wins.
:::

:::exercise
One cell is removed from a $7\times 7$ board. For which cells can the rest be covered by $16$ rectangular tiles of size $1\times 3$ (no overlaps, nothing sticking out)?

::solution
Number the rows $i$ and the columns $j$ from $1$ to $7$, and call the cell $(i, j)$.

*Necessary condition.* Colour the cell $(i, j)$ by the remainder of $i + j$ modulo $3$. Each $1\times 3$ tile (horizontal or vertical) covers three cells whose values $i + j$ are three consecutive integers, so it covers exactly one cell of each colour, and $16$ tiles cover exactly $16$ cells of each colour. Among the numbers $1, \ldots, 7$, there are $3$ with remainder $1$ ($1, 4, 7$), $2$ with remainder $2$ ($2, 5$) and $2$ with remainder $0$ ($3, 6$). The number of cells for which $i + j$ leaves remainder $2$ is $3\cdot 3 + 2\cdot 2 + 2\cdot 2 = 17$ (from the pairs of remainders $(1, 1)$, $(0, 2)$, $(2, 0)$), and each of the other colours has $16$ cells. So the removed cell must have $i + j$ with remainder $2$ modulo $3$.

In the same way, colour the cells by the remainder of $i - j$ modulo $3$ (each tile again covers one cell of each colour, because the values $i - j$ of its cells are three consecutive integers). The colour with $i - j$ divisible by $3$ has $3\cdot 3 + 2\cdot 2 + 2\cdot 2 = 17$ cells, and the other two colours have $16$. So the removed cell has $i \equiv j \pmod 3$.

Together, $i \equiv j$ and $i + j \equiv 2 \pmod 3$ give $2i \equiv 2$, that is, $i \equiv 1 \pmod 3$ and $j \equiv 1 \pmod 3$. So $i, j \in \{1, 4, 7\}$: there are $9$ possible cells.

*Sufficient condition.* By the symmetry of the board it is enough to look at three cases.
- Remove $(1, 1)$: in row $1$ the cells in columns $2$–$7$ are left, covered by $2$ horizontal tiles (columns $2$–$4$ and $5$–$7$). Rows $2$–$7$ form a $6\times 7$ board, where each column is covered by $2$ vertical tiles (rows $2$–$4$ and $5$–$7$): $14$ tiles. In total $16$ tiles. The cells $(1, 7)$, $(7, 1)$, $(7, 7)$ are similar by symmetry.
- Remove $(1, 4)$: row $1$ is covered by $2$ horizontal tiles (columns $1$–$3$ and $5$–$7$), and rows $2$–$7$ by $14$ vertical tiles as above. The cells $(4, 1)$, $(4, 7)$, $(7, 4)$ are similar.
- Remove $(4, 4)$: rows $1$–$3$ are covered by $7$ vertical tiles and rows $5$–$7$ by $7$ vertical tiles. In row $4$ the columns $1$–$3$ and $5$–$7$ are left, covered by $2$ horizontal tiles. In total $16$ tiles.

Answer: any one of the $9$ cells $(i, j)$ with $i, j \in \{1, 4, 7\}$ (the four corners, the middle cells of the four sides and the centre).
:::
