---
title: "Gifted maths: integer equations"
description: "Integer (Diophantine) equations for grade 9 competitions: factor pairs, remainders, bounding, infinite descent and the discriminant, with solutions."
minutes: 120
type: pack
---

Equations with integer solutions (also called Diophantine equations) appear almost every year in grade 9 competitions, and they are usually among the last questions of the paper. Before you start, you need divisibility and congruences ([Topic 1](lesson:hsg-divisibility)), perfect squares ([Topic 3](lesson:hsg-perfect-squares)) and the discriminant $\Delta$ of a quadratic equation.

## Key ideas

**1. Divisors and products.** If $A, B$ are integers and $A\cdot B = n$ ($n \ne 0$), then both $A$ and $B$ are divisors of $n$, **including the negative ones**. The number of cases to check is the number of ways to write $n$ as a product of two integers.

**2. Parity.** For integers $u, v$, the numbers $u+v$ and $u-v$ are both even or both odd (their sum is $2u$). So if $(u-v)(u+v) = n$ with $n$ even, both factors are even, and $n$ must be divisible by $4$.

**3. Remainders of powers.**
- A perfect square leaves remainder $0$ or $1$ modulo $3$; $0$ or $1$ modulo $4$; $0, 1, 4$ modulo $5$; $0, 1, 2, 4$ modulo $7$; $0, 1, 4$ modulo $8$.
- The cube of an integer leaves remainder $0, 1$ or $8$ modulo $9$. Indeed, if $n = 3k$, then $n^3 = 27k^3 \equiv 0$; if $n = 3k \pm 1$, then $n^3 = 27k^3 \pm 27k^2 + 9k \pm 1 \equiv \pm 1 \pmod 9$.
- If $p$ is prime and $p \mid a^2$, then $p \mid a$.

**4. Squeezing between consecutive squares.** For an integer $n \ge 0$ there is no integer $k$ with $n^2 < k^2 < (n+1)^2$.

**5. Quadratic equations with integer roots.** If the equation $ax^2 + bx + c = 0$ ($a, b, c$ integers, $a \ne 0$) has an integer root $x_0$, then $\Delta = b^2 - 4ac = (2ax_0 + b)^2$ is a perfect square. So when we treat an equation in two unknowns as a quadratic in one of them, we have two necessary conditions: $\Delta \ge 0$ (which bounds the other unknown) and $\Delta$ is a perfect square.

**6. Linear equations in two unknowns.** The equation $ax + by = c$ ($a, b, c$ integers, $a, b$ not $0$) has integer solutions if and only if $\gcd(a, b) \mid c$.

**7. How to write it up.** Every step must be an equivalence (otherwise you must check the answers), and the conclusion must list all the solutions. For a symmetric equation you may assume $x \le y \le z$, but the conclusion must include the permutations.

## Problem types and worked examples

### Type 1: Writing the equation as a product

**Method.** Move terms and add a constant to reach the form $A(x,y)\cdot B(x,y) = n$ with $n$ an integer. List the factor pairs $(A, B)$ of $n$ (negative and positive) and solve each system. Parity, signs or an order such as $A < B$ can rule out some of the cases.

:::example
Find all pairs of integers $(x, y)$ such that $xy - 3x + 2y = 11$.

**Solution.** We have
$$xy - 3x + 2y = 11 \iff x(y-3) + 2(y-3) = 11 - 6 \iff (x+2)(y-3) = 5.$$
Since $x+2$ and $y-3$ are integers with product $5$, we get this table:

| $x+2$ | $1$ | $5$ | $-1$ | $-5$ |
|---|---|---|---|---|
| $y-3$ | $5$ | $1$ | $-5$ | $-1$ |
| $x$ | $-1$ | $3$ | $-3$ | $-7$ |
| $y$ | $8$ | $4$ | $-2$ | $2$ |

Check: for example, $(3, 4)$ gives $12 - 9 + 8 = 11$, and the other pairs work in the same way.

The pairs are $(x, y) \in \{(-1, 8),\ (3, 4),\ (-3, -2),\ (-7, 2)\}$.
:::

:::example
Find all positive integers $x, y$ such that $x^2 + 6x = y^2 + 11$.

**Solution.** The equation is equivalent to
$$(x+3)^2 - y^2 = 20 \iff (x + 3 - y)(x + 3 + y) = 20.$$
Put $A = x + 3 - y$ and $B = x + 3 + y$. Then:
- $A + B = 2(x+3)$ is even, so $A, B$ have the same parity; as $AB = 20$ is even, both $A$ and $B$ are even.
- $y > 0$, so $B > A$; and $B = x + 3 + y > 0$ with $AB = 20 > 0$, so $A > 0$.

The only way to write $20$ as a product of two positive even numbers with $A < B$ is $20 = 2 \cdot 10$. So $A = 2$ and $B = 10$, which gives $x + 3 = 6$ and $y = 4$, that is, $x = 3$, $y = 4$.

Check: $3^2 + 6\cdot 3 = 27 = 4^2 + 11$. So $(x, y) = (3, 4)$.
:::

### Type 2: Divisibility and congruences

**Method.**
- *To prove that there is no solution,* look at both sides modulo a suitable number ($3, 4, 5, 7, 8, 9, \dots$) and show that they can never leave the same remainder.
- *To isolate one unknown:* if the equation is linear in $y$, write $y = \dfrac{P(x)}{Q(x)}$ and divide the polynomials to get $y =$ (a polynomial) $+ \dfrac{r}{Q(x)}$. Then $Q(x)$ is a divisor of the constant $r$. Remember to treat the case $Q(x) = 0$ separately.

:::example
Prove that the equation $x^3 + y^3 + z^3 = 2030$ has no integer solutions.

**Solution.** By Key idea 3, the cube of every integer leaves a remainder in $\{0, 1, 8\}$ modulo $9$, that is, $n^3 \equiv 0$ or $\pm 1 \pmod 9$.

So $x^3 + y^3 + z^3$ is congruent to a sum of three numbers from $\{-1, 0, 1\}$, that is, to one of $-3, -2, -1, 0, 1, 2, 3$ modulo $9$. In other words, the remainder of $x^3 + y^3 + z^3$ modulo $9$ lies in $\{0, 1, 2, 3, 6, 7, 8\}$.

On the other hand, $2030 = 9 \cdot 225 + 5$, so $2030$ leaves remainder $5$ modulo $9$. The two sides can never be equal, so the equation has no integer solutions.
:::

:::example
Find all integers $x, y$ such that $xy + y = x^2 + 3x + 7$.

**Solution.** Rewrite the equation as $y(x + 1) = x^2 + 3x + 7$.

- If $x = -1$, the left side is $0$ and the right side is $1 - 3 + 7 = 5$, which is impossible.
- If $x \ne -1$, then since $x^2 + 3x + 7 = (x+1)(x+2) + 5$,
$$y = x + 2 + \frac{5}{x+1}.$$
For $y$ to be an integer, $x + 1$ must divide $5$, so $x + 1 \in \{1, -1, 5, -5\}$.

| $x+1$ | $1$ | $-1$ | $5$ | $-5$ |
|---|---|---|---|---|
| $x$ | $0$ | $-2$ | $4$ | $-6$ |
| $y = x + 2 + \frac{5}{x+1}$ | $7$ | $-5$ | $7$ | $-5$ |

Check, for example, $(-2, -5)$: the left side is $(-2)(-5) + (-5) = 5$ and the right side is $4 - 6 + 7 = 5$. The other pairs work in the same way.

So $(x, y) \in \{(0, 7),\ (-2, -5),\ (4, 7),\ (-6, -5)\}$.
:::

### Type 3: Bounding the unknowns

**Method.** Use inequalities to trap one unknown in a finite set, then test each value. Two common techniques:
- *Order the unknowns* in a symmetric equation: assume $x \le y \le z$. Then $x + y + z \le 3z$, $xy \le yz$, $\dfrac1x \ge \dfrac1y \ge \dfrac1z$, and so on.
- *Sums of squares:* rewrite the equation as $A^2 + B^2 = n$. Then $A^2 \le n$ and $B^2 \le n$.

:::example
Find all positive integers $x, y, z$ such that $x + y + z + 4 = xyz$.

**Solution.** The equation is symmetric in $x, y, z$, so we first find the solutions with $1 \le x \le y \le z$.

Then $xyz = x + y + z + 4 \le 3z + 4$. Dividing both sides by $z > 0$ gives
$$xy \le 3 + \frac{4}{z} \le 7.$$
With $x \le y$ and $xy \le 7$, the possibilities are $(x, y) \in \{(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (2, 2), (2, 3)\}$. Substitute them into the equation, which now reads $xyz - z = x + y + 4$, that is, $z(xy - 1) = x + y + 4$:
- $(1, 1)$: $0 \cdot z = 6$, impossible.
- $(1, 2)$: $z = 7$, and $z \ge y$ holds.
- $(1, 3)$: $2z = 8$, $z = 4$, which works.
- $(1, 4)$: $3z = 9$, $z = 3 < y$, rejected (a permutation of the previous solution).
- $(1, 5)$: $4z = 10$, rejected because $z$ is not an integer.
- $(1, 6)$: $5z = 11$, rejected.
- $(1, 7)$: $6z = 12$, $z = 2 < y$, rejected.
- $(2, 2)$: $3z = 8$, rejected.
- $(2, 3)$: $5z = 9$, rejected.

Check: $1 + 2 + 7 + 4 = 14 = 1\cdot 2\cdot 7$; $1 + 3 + 4 + 4 = 12 = 1 \cdot 3 \cdot 4$.

So the solutions are the permutations of $(1, 2, 7)$ and of $(1, 3, 4)$ ($12$ triples in total).
:::

### Type 4: Infinite descent

**Method.** Suppose the equation (usually homogeneous) has a solution other than the trivial one. Use congruences to show that every unknown is divisible by a prime $p$, then divide the unknowns by $p$ to get a new, "smaller" solution. To make the argument complete, choose at the start a solution whose sum of absolute values is as small as possible, and reach a contradiction.

:::example
Find all integers $x, y, z$ such that $x^2 + y^2 = 7z^2$.

**Solution.** Clearly $(0, 0, 0)$ is a solution. Suppose there is an integer solution $(x, y, z) \ne (0, 0, 0)$. Among all such solutions, choose $(x_0, y_0, z_0)$ with $|x_0| + |y_0| + |z_0|$ as small as possible (this value is a positive integer, so a smallest one exists).

A perfect square leaves a remainder in $\{0, 1, 2, 4\}$ modulo $7$. We need $x_0^2 + y_0^2 \equiv 0 \pmod 7$. Which two remainders from $\{0, 1, 2, 4\}$ have a sum divisible by $7$? With $1$ the other would have to be $6$, with $2$ it would have to be $5$, with $4$ it would have to be $3$, and none of $6, 5, 3$ is in the set. So $x_0^2 \equiv y_0^2 \equiv 0 \pmod 7$, which gives $7 \mid x_0$ and $7 \mid y_0$ (because $7$ is prime).

Put $x_0 = 7x_1$, $y_0 = 7y_1$. Then $49(x_1^2 + y_1^2) = 7z_0^2$, that is, $z_0^2 = 7(x_1^2 + y_1^2)$. So $7 \mid z_0^2$ and $7 \mid z_0$. Putting $z_0 = 7z_1$ gives $49z_1^2 = 7(x_1^2 + y_1^2)$, or
$$x_1^2 + y_1^2 = 7z_1^2.$$
So $(x_1, y_1, z_1)$ is also an integer solution different from $(0, 0, 0)$, but
$$|x_1| + |y_1| + |z_1| = \frac{|x_0| + |y_0| + |z_0|}{7} < |x_0| + |y_0| + |z_0|,$$
which contradicts the choice of $(x_0, y_0, z_0)$.

So the only integer solution is $(x, y, z) = (0, 0, 0)$.
:::

### Type 5: Treating the equation as a quadratic in one unknown

**Method.** For an equation that is quadratic in $x$ (with coefficients containing $y$):
- The condition $\Delta \ge 0$ is an inequality in $y$ that often traps $y$ in a finite set.
- The condition that $\Delta$ is a perfect square: put $\Delta = k^2$ ($k \ge 0$ an integer) and rewrite it as a product.

:::example
Find all integers $x, y$ such that $x^2 + xy + y^2 = 2x + y$.

**Solution.** Write it as a quadratic equation in $x$:
$$x^2 + (y - 2)x + (y^2 - y) = 0.$$
The equation has a (real) root, so
$$\Delta = (y-2)^2 - 4(y^2 - y) = 4 - 3y^2 \ge 0 \iff y^2 \le \frac43.$$
As $y$ is an integer, $y \in \{-1, 0, 1\}$.
- $y = 0$: $x^2 - 2x = 0 \iff x \in \{0, 2\}$.
- $y = 1$: $x^2 - x = 0 \iff x \in \{0, 1\}$.
- $y = -1$: $x^2 - 3x + 2 = 0 \iff x \in \{1, 2\}$.

These solutions come from equivalent equations, so they all satisfy the original one. So
$$(x, y) \in \{(0, 0),\ (2, 0),\ (0, 1),\ (1, 1),\ (1, -1),\ (2, -1)\}.$$
:::

:::example
Find all integers $x, y$ such that $x^2 + xy - y - 4 = 0$.

**Solution.** Treat the equation as a quadratic in $x$: $x^2 + yx - (y + 4) = 0$, with
$$\Delta = y^2 + 4(y + 4) = (y + 2)^2 + 12.$$
If $x$ is an integer root, then $\Delta = (2x + y)^2$ is a perfect square. Put $\Delta = k^2$ with $k$ an integer, $k \ge 0$. Then
$$k^2 - (y+2)^2 = 12 \iff (k - y - 2)(k + y + 2) = 12.$$
The sum of the two factors is $2k$, which is even, so they have the same parity; their product is $12$, so both are even. Their sum $2k \ge 0$ and their product is positive, so both are positive. Hence $\{k - y - 2,\ k + y + 2\} = \{2, 6\}$, which gives $k = 4$ and $y + 2 = \pm 2$, that is, $y \in \{0, -4\}$.
- $y = 0$: $x^2 - 4 = 0 \iff x = \pm 2$.
- $y = -4$: $x^2 - 4x = 0 \iff x \in \{0, 4\}$.

So $(x, y) \in \{(2, 0),\ (-2, 0),\ (0, -4),\ (4, -4)\}$.

*Remark.* This equation is linear in $y$, so it can also be solved as in Type 2: $y(x - 1) = 4 - x^2$; $x = 1$ does not work; for $x \ne 1$, $y = -(x+1) + \dfrac{3}{x-1}$, so $(x - 1) \mid 3$. Both ways give the same result. When one unknown appears only to the first power, isolating it is usually faster.
:::

## Common mistakes

:::warning
- After writing the equation as $A \cdot B = n$, using only the positive divisors of $n$ and forgetting the negative ones (unless you have proved that $A, B > 0$).
- After isolating $y = \dfrac{P(x)}{Q(x)}$, forgetting the case $Q(x) = 0$; or writing "$Q(x)$ is a divisor of $P(x)$" and then listing the divisors of $P(x)$ as if it were a fixed number.
- Assuming $x \le y \le z$ in an equation that is not symmetric; or assuming it correctly in a symmetric equation but forgetting the permutations in the conclusion.
- Treating $\Delta \ge 0$ as enough for integer solutions. After bounding one unknown you still have to solve each case and check that the roots are integers. In infinite descent: dividing the unknowns by $p$ without showing that the new triple is still an integer solution, or without explaining why the process must stop.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Find all positive integers $x, y$ such that $7x + 11y = 100$.

::solution
Since $x \ge 1$, $11y = 100 - 7x \le 93$, so $1 \le y \le 8$. We need $7 \mid 100 - 11y$. Modulo $7$: $100 \equiv 2$ and $11y \equiv 4y$, so $4y \equiv 2 \pmod 7$. Multiply both sides by $2$: $8y \equiv 4$, that is, $y \equiv 4 \pmod 7$. With $1 \le y \le 8$ the only value is $y = 4$, and then $7x = 100 - 44 = 56$, $x = 8$.

Check: $7\cdot 8 + 11 \cdot 4 = 56 + 44 = 100$. So $(x, y) = (8, 4)$.
:::

:::exercise
Find all integers $x, y$ such that $xy + 2x - 3y = 13$.

::solution
$xy + 2x - 3y = 13 \iff x(y + 2) - 3(y+2) = 13 - 6 \iff (x - 3)(y + 2) = 7$.

| $x - 3$ | $1$ | $7$ | $-1$ | $-7$ |
|---|---|---|---|---|
| $y + 2$ | $7$ | $1$ | $-7$ | $-1$ |
| $(x, y)$ | $(4, 5)$ | $(10, -1)$ | $(2, -9)$ | $(-4, -3)$ |

All of them check (for example, $(4, 5)$: $20 + 8 - 15 = 13$). So there are $4$ solutions: $(4, 5), (10, -1), (2, -9), (-4, -3)$.
:::

:::exercise
Prove that the equation $x^2 - 3y^2 = 17$ has no integer solutions.

::solution
The equation is equivalent to $x^2 = 3y^2 + 17$. The right side leaves remainder $2$ modulo $3$ (because $17 = 3\cdot 5 + 2$). But a perfect square leaves only $0$ or $1$ modulo $3$. So the equation has no integer solutions.
:::

:::exercise
Find all integers $x, y$ such that $xy + 2y = 2x + 9$.

::solution
Write the equation as $y(x + 2) = 2x + 9$. If $x = -2$, then $0 = 5$, impossible. For $x \ne -2$: $y = \dfrac{2(x+2) + 5}{x + 2} = 2 + \dfrac{5}{x+2}$, so $(x + 2) \mid 5$.

| $x + 2$ | $1$ | $-1$ | $5$ | $-5$ |
|---|---|---|---|---|
| $x$ | $-1$ | $-3$ | $3$ | $-7$ |
| $y$ | $7$ | $-3$ | $3$ | $1$ |

All of them check. So $(x, y) \in \{(-1, 7), (-3, -3), (3, 3), (-7, 1)\}$.
:::

:::exercise
Find all integers $x, y$ such that $x^2 + y^2 - 2x + 4y = 0$.

::solution
The equation is equivalent to $(x - 1)^2 + (y + 2)^2 = 5$. The perfect squares not greater than $5$ are $0, 1, 4$, and only $1 + 4 = 5$. So $(x-1)^2$ and $(y+2)^2$ are $1$ and $4$ in some order.
- $(x-1)^2 = 1$, $(y+2)^2 = 4$: $x \in \{0, 2\}$, $y \in \{0, -4\}$.
- $(x-1)^2 = 4$, $(y+2)^2 = 1$: $x \in \{3, -1\}$, $y \in \{-1, -3\}$.

So there are $8$ solutions: $(0, 0), (0, -4), (2, 0), (2, -4), (3, -1), (3, -3), (-1, -1), (-1, -3)$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Find all positive integers $x, y$ such that $x^2 = y^2 + 2y + 13$.

::solution
The equation is equivalent to $x^2 - (y+1)^2 = 12 \iff (x - y - 1)(x + y + 1) = 12$. As $x, y$ are positive, $x + y + 1 > 0$, so $x - y - 1 > 0$, and $x - y - 1 < x + y + 1$. The sum of the two factors is $2x$, which is even, so they have the same parity; their product $12$ is even, so both are even. The only pair of positive even numbers with product $12$ and the first one smaller is $(2, 6)$. So $2x = 8$, $x = 4$, and $x + y + 1 = 6$, $y = 1$.

Check: $16 = 1 + 2 + 13$. So $(x, y) = (4, 1)$.
:::

:::exercise
Find all positive integers $x, y$ such that $\dfrac{2}{x} + \dfrac{3}{y} = 1$.

::solution
For positive integers $x, y$, multiply both sides by $xy$: $2y + 3x = xy \iff xy - 3x - 2y + 6 = 6 \iff (x - 2)(y - 3) = 6$.

Since $x \ge 1$ and $y \ge 1$, $x - 2 \ge -1$ and $y - 3 \ge -2$. If both factors were negative, then $x - 2 = -1$ and $y - 3 = -6$, so $y = -3$, rejected. So both factors are positive, and they form a pair of positive divisors of $6$:

| $x - 2$ | $1$ | $2$ | $3$ | $6$ |
|---|---|---|---|---|
| $y - 3$ | $6$ | $3$ | $2$ | $1$ |
| $(x, y)$ | $(3, 9)$ | $(4, 6)$ | $(5, 5)$ | $(8, 4)$ |

Check: $\frac23 + \frac39 = 1$, $\frac24 + \frac36 = 1$, $\frac25 + \frac35 = 1$, $\frac28 + \frac34 = 1$. So there are $4$ solutions, as in the table.
:::

:::exercise
Prove that there are no integers $x, y, z$ such that $x^2 + y^2 + z^2 = 2031$.

::solution
A perfect square leaves remainder $0, 1$ or $4$ modulo $8$. If $n = 2k$, then $n^2 = 4k^2$ leaves $0$ or $4$ modulo $8$ (depending on whether $k$ is even or odd). If $n = 2k+1$, then $n^2 = 4k(k+1) + 1$, and $k(k+1)$ is even, so $n^2 \equiv 1 \pmod 8$.

A sum of three numbers from $\{0, 1, 4\}$ can be $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$. Modulo $8$ these leave remainders in $\{0, 1, 2, 3, 4, 5, 6\}$, never $7$. But $2031 = 8\cdot 253 + 7$. So there are no such integers $x, y, z$.
:::

:::exercise
Find all integers $x, y$ such that $x^2 + 2xy + 2y^2 - 2x - 4y = 0$.

::solution
Treat it as a quadratic in $x$: $x^2 + 2(y - 1)x + (2y^2 - 4y) = 0$. A quarter of the discriminant is
$$\Delta' = (y-1)^2 - (2y^2 - 4y) = -y^2 + 2y + 1 = 2 - (y - 1)^2.$$
For the equation to have a root we need $(y - 1)^2 \le 2$, so $y - 1 \in \{-1, 0, 1\}$, that is, $y \in \{0, 1, 2\}$. Moreover, the root $x = -(y - 1) \pm \sqrt{\Delta'}$ is an integer, so $\Delta'$ must be a perfect square.
- $y = 1$: $\Delta' = 2$ is not a perfect square, rejected.
- $y = 0$: $\Delta' = 1$, $x = 1 \pm 1$, so $x \in \{0, 2\}$.
- $y = 2$: $\Delta' = 1$, $x = -1 \pm 1$, so $x \in \{0, -2\}$.

Check, for example, $(-2, 2)$: $4 - 8 + 8 + 4 - 8 = 0$. So $(x, y) \in \{(0, 0), (2, 0), (0, 2), (-2, 2)\}$.
:::

:::exercise
Find all positive integers $x, y, z$ such that $xy + yz + zx = xyz + 2$.

::solution
The equation is symmetric, so first find the solutions with $1 \le x \le y \le z$. Then $xy \le yz$ and $zx \le yz$, so
$$xyz + 2 = xy + yz + zx \le 3yz \implies xyz < 3yz \implies x < 3.$$
- $x = 1$: $y + yz + z = yz + 2 \iff y + z = 2$, so $y = z = 1$.
- $x = 2$: $2y + yz + 2z = 2yz + 2 \iff yz - 2y - 2z + 2 = 0 \iff (y - 2)(z - 2) = 2$. Since $z \ge y \ge 2$, $0 \le y - 2 \le z - 2$, so $y - 2 = 1$ and $z - 2 = 2$, that is, $y = 3$, $z = 4$.

Check: $(1, 1, 1)$: $3 = 1 + 2$; $(2, 3, 4)$: $6 + 12 + 8 = 26 = 24 + 2$.

So the solutions are $(1, 1, 1)$ and the $6$ permutations of $(2, 3, 4)$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Find all integers $x, y, z$ such that $x^2 + 2y^2 = 5z^2$.

::solution
Clearly $(0, 0, 0)$ is a solution. Suppose there is a solution other than $(0, 0, 0)$, and choose such a solution $(x_0, y_0, z_0)$ with $|x_0| + |y_0| + |z_0|$ as small as possible.

A perfect square leaves $0, 1, 4$ modulo $5$, so $2y_0^2$ leaves $0, 2, 3$ modulo $5$. We need $x_0^2 + 2y_0^2 \equiv 0 \pmod 5$. If $x_0^2 \equiv 1$, we would need $2y_0^2 \equiv 4$; if $x_0^2 \equiv 4$, we would need $2y_0^2 \equiv 1$; neither can happen. So $x_0^2 \equiv 0$ and $2y_0^2 \equiv 0 \pmod 5$, which gives $5 \mid x_0$ and $5 \mid y_0$.

Put $x_0 = 5x_1$, $y_0 = 5y_1$: $25(x_1^2 + 2y_1^2) = 5z_0^2$, so $z_0^2 = 5(x_1^2 + 2y_1^2)$ and $5 \mid z_0$. Put $z_0 = 5z_1$: $x_1^2 + 2y_1^2 = 5z_1^2$. The triple $(x_1, y_1, z_1)$ is a solution other than $(0, 0, 0)$, and its sum of absolute values is $\frac15$ of the original one. This contradicts the choice of the smallest solution.

So the only solution is $(x, y, z) = (0, 0, 0)$.
:::

:::exercise
Find all primes $p, q$ such that $p^2 = 8q + 9$.

::solution
The right side $8q + 9$ is odd, so $p$ is odd. If $p = 3$, then $q = 0$, rejected; so $p \ge 5$. Rewrite the equation as
$$(p - 3)(p + 3) = 8q.$$
Both $p - 3$ and $p + 3$ are even. Put $p - 3 = 2a$ with an integer $a \ge 1$. Then $p + 3 = 2a + 6$, and the equation becomes $4a(a + 3) = 8q$, that is,
$$a(a + 3) = 2q.$$
- $a = 1$: $2q = 4$, $q = 2$ (prime), $p = 5$ (prime).
- $a = 2$: $2q = 10$, $q = 5$ (prime), $p = 7$ (prime).
- $a \ge 3$: if $a$ is even, then $q = \frac a2 \cdot (a + 3)$ with $\frac a2 \ge 2$ and $a + 3 \ge 7$; if $a$ is odd, then $q = a \cdot \frac{a + 3}{2}$ with $a \ge 3$ and $\frac{a + 3}{2} \ge 3$. In both cases $q$ is a product of two integers greater than $1$, so it is composite, rejected.

Check: $5^2 = 25 = 8 \cdot 2 + 9$ and $7^2 = 49 = 8 \cdot 5 + 9$. So $(p, q) \in \{(5, 2),\ (7, 5)\}$.
:::

:::exercise
Find all integers $x, y$ such that $x^2 + 3xy + 2y^2 - x - y + 3 = 0$.

::solution
We have $x^2 + 3xy + 2y^2 = (x + y)(x + 2y)$, so the equation is equivalent to
$$(x+y)(x+2y) - (x + y) = -3 \iff (x + y)(x + 2y - 1) = -3.$$
Put $a = x + y$ and $b = x + 2y - 1$. Then $ab = -3$, $y = b - a + 1$ and $x = a - y = 2a - b - 1$.

| $(a, b)$ | $(1, -3)$ | $(-1, 3)$ | $(3, -1)$ | $(-3, 1)$ |
|---|---|---|---|---|
| $y = b - a + 1$ | $-3$ | $5$ | $-3$ | $5$ |
| $x = 2a - b - 1$ | $4$ | $-6$ | $6$ | $-8$ |

Check, for example, $(4, -3)$: $16 - 36 + 18 - 4 + 3 + 3 = 0$. So $(x, y) \in \{(4, -3), (-6, 5), (6, -3), (-8, 5)\}$.
:::

:::exercise
Find all integers $x, y$ such that $y^2 = x^4 + 2x^3 + 2x^2 + x + 3$.

::solution
Multiply both sides by $4$: $(2y)^2 = 4x^4 + 8x^3 + 8x^2 + 4x + 12$. Put $m = 2x^2 + 2x + 1 = x^2 + (x+1)^2 > 0$. Then
$$m^2 = 4x^4 + 8x^3 + 8x^2 + 4x + 1, \quad (m+1)^2 = 4x^4 + 8x^3 + 12x^2 + 8x + 4.$$
So $(2y)^2 = m^2 + 11 > m^2$ and
$$(m + 1)^2 - (2y)^2 = 4x^2 + 4x - 8 = 4(x - 1)(x + 2).$$
If $x > 1$ or $x < -2$, then $(x-1)(x+2) > 0$, so $m^2 < (2|y|)^2 < (m+1)^2$. The perfect square $(2|y|)^2$ would lie strictly between two consecutive perfect squares, which is impossible. So $-2 \le x \le 1$.
- $x = -2$: $y^2 = 16 - 16 + 8 - 2 + 3 = 9$, $y = \pm 3$.
- $x = -1$: $y^2 = 1 - 2 + 2 - 1 + 3 = 3$, rejected.
- $x = 0$: $y^2 = 3$, rejected.
- $x = 1$: $y^2 = 1 + 2 + 2 + 1 + 3 = 9$, $y = \pm 3$.

So $(x, y) \in \{(1, 3), (1, -3), (-2, 3), (-2, -3)\}$.
:::

:::exercise
Find all non-negative integers $x, y$ such that $3^x + 7 = y^2$.

::solution
Work modulo $4$: $3 \equiv -1 \pmod 4$, so $3^x \equiv (-1)^x \pmod 4$.
- If $x$ is odd, $y^2 = 3^x + 7 \equiv -1 + 7 = 6 \equiv 2 \pmod 4$, which is impossible because a perfect square leaves $0$ or $1$ modulo $4$.
- If $x$ is even, $x = 2k$ ($k \ge 0$): $y^2 - (3^k)^2 = 7 \iff (y - 3^k)(y + 3^k) = 7$. As $y + 3^k > 0$, we have $y - 3^k > 0$, and $y - 3^k < y + 3^k$. So $y - 3^k = 1$ and $y + 3^k = 7$, which gives $3^k = 3$, $k = 1$, $x = 2$, $y = 4$.

Check: $3^2 + 7 = 16 = 4^2$. So $(x, y) = (2, 4)$.
:::
