---
title: "Gifted maths: inequalities, maximum and minimum"
description: "AM–GM, Cauchy–Schwarz and the equality case for grade 9 competitions: proving inequalities and finding maximum and minimum values, with solutions."
minutes: 120
type: pack
---

Inequalities, and questions that ask for a maximum or a minimum value, often decide the top places in a grade 9 competition. Before you start, you should be confident with identities, algebraic fractions and radicals ([Topic 5](lesson:hsg-algebraic-identities)). In this topic the variables are real numbers unless something else is stated.

## Key ideas

**1. Basic properties.** For every $A$, $A^2 \ge 0$, with equality when $A = 0$. Adding two inequalities of the same direction gives an inequality of the same direction. Multiplying both sides by a negative number reverses the direction. You may multiply two inequalities of the same direction side by side only when all the sides are non-negative.

**2. Useful small inequalities.** (Each is proved by writing the difference as a sum of squares.)
- $a^2 + b^2 \ge 2ab$; $\ (a + b)^2 \ge 4ab$; $\ 2(a^2 + b^2) \ge (a + b)^2$. Equality holds when $a = b$.
- $a^2 + b^2 + c^2 \ge ab + bc + ca$, because the difference of the two sides is $\frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]$. As a consequence, $3(a^2 + b^2 + c^2) \ge (a + b + c)^2 \ge 3(ab + bc + ca)$.
- For $a, b > 0$: $\dfrac1a + \dfrac1b \ge \dfrac{4}{a + b}$.

**3. The AM–GM inequality.**
- Two numbers: for $a, b \ge 0$, $\dfrac{a + b}{2} \ge \sqrt{ab}$, with equality when $a = b$. (Because $a + b - 2\sqrt{ab} = (\sqrt a - \sqrt b)^2 \ge 0$.)
- Three numbers: for $a, b, c \ge 0$, $\dfrac{a + b + c}{3} \ge \sqrt[3]{abc}$, with equality when $a = b = c$. (Put $a = x^3$, $b = y^3$, $c = z^3$ with $x, y, z \ge 0$; then $x^3 + y^3 + z^3 - 3xyz = \frac12(x + y + z)\left[(x - y)^2 + (y - z)^2 + (z - x)^2\right] \ge 0$.)

**4. The Cauchy–Schwarz inequality.**
- $(ax + by)^2 \le (a^2 + b^2)(x^2 + y^2)$, because the difference of the two sides is $(ay - bx)^2$. Equality holds when $ay = bx$ (often written $\frac ax = \frac by$).
- $(ax + by + cz)^2 \le (a^2 + b^2 + c^2)(x^2 + y^2 + z^2)$, with equality when $(a, b, c)$ and $(x, y, z)$ are proportional.

**5. The fraction form (Cauchy–Schwarz in Engel form).** For $x, y, z > 0$:
$$\frac{a^2}{x} + \frac{b^2}{y} \ge \frac{(a + b)^2}{x + y}, \qquad \frac{a^2}{x} + \frac{b^2}{y} + \frac{c^2}{z} \ge \frac{(a + b + c)^2}{x + y + z}.$$
Proof of the two-term form: $\left(\dfrac{a^2}{x} + \dfrac{b^2}{y}\right)(x + y) - (a + b)^2 = \dfrac{(ay - bx)^2}{xy} \ge 0$. The three-term form follows by using the two-term form twice. Equality holds when $\dfrac ax = \dfrac by = \dfrac cz$.

**6. How to find a minimum (or a maximum).** To claim that $m$ is the minimum value of $P$, you must do two things: (i) prove that $P \ge m$ for all values allowed by the conditions; (ii) give at least one allowed choice of the variables with $P = m$.

**7. Working from the equality case.** First guess where equality holds, usually at a "symmetric" point or on the boundary of the domain. Then split and group the terms so that every use of AM–GM or Cauchy–Schwarz has its equality at that same point.

## Problem types and worked examples

### Type 1: Equivalent transformations

**Method.** Move terms and transform the inequality step by step into one that is clearly true: a sum of squares that is non-negative, a product of factors with the same sign, and so on.

:::example
Prove that $x^2 + 5y^2 + 1 \ge 4xy + 2y$ for all real numbers $x, y$. When does equality hold?

**Solution.** The inequality is equivalent to
$$x^2 - 4xy + 4y^2 + y^2 - 2y + 1 \ge 0 \iff (x - 2y)^2 + (y - 1)^2 \ge 0,$$
which is always true. Equality holds if and only if $x - 2y = 0$ and $y - 1 = 0$, that is, $x = 2$, $y = 1$.
:::

:::example
a) Prove that $a^3 + b^3 \ge ab(a + b)$ for $a, b > 0$.
b) Let $a, b, c > 0$. Prove that
$$\frac{a^3 + b^3}{ab} + \frac{b^3 + c^3}{bc} + \frac{c^3 + a^3}{ca} \ge 2(a + b + c).$$

**Solution.** a) We have
$$a^3 + b^3 - ab(a + b) = (a + b)(a^2 - ab + b^2) - ab(a + b) = (a + b)(a - b)^2 \ge 0$$
because $a + b > 0$. Equality holds when $a = b$.

b) Divide the inequality in part a) by $ab > 0$: $\dfrac{a^3 + b^3}{ab} \ge a + b$. In the same way, $\dfrac{b^3 + c^3}{bc} \ge b + c$ and $\dfrac{c^3 + a^3}{ca} \ge c + a$. Adding the three inequalities gives the result. Equality holds when $a = b = c$.
:::

### Type 2: AM–GM and the equality case

**Method.** To find the minimum of a sum, group the terms into pairs (or triples) with a constant product, then use AM–GM. Choose the coefficients so that the terms in each use of AM–GM are equal at the point where you expect equality.

:::example
Let $x \ge 3$. Find the minimum value of $A = 2x + \dfrac3x$.

**Solution.** *Thinking it through.* Using AM–GM at once gives $2x + \dfrac3x \ge 2\sqrt6$, with equality when $2x = \dfrac3x$, that is, $x = \sqrt{\frac32} < 3$. This $x$ is not allowed, so $2\sqrt6$ is not the minimum. For $x \ge 3$, as $x$ grows, $2x$ increases quickly while $\frac3x$ decreases only slowly, so we expect the minimum at the boundary $x = 3$. We look for $k > 0$ such that $kx$ and $\frac3x$ are equal when $x = 3$: $3k = 1$, so $k = \frac13$.

*Writing it up.* For $x \ge 3$:
$$A = \left(\frac x3 + \frac3x\right) + \frac{5x}{3} \ge 2\sqrt{\frac x3 \cdot \frac3x} + \frac{5\cdot 3}{3} = 2 + 5 = 7.$$
Equality holds when $\frac x3 = \frac3x$ and $x = 3$, that is, $x = 3$. Then $A = 6 + 1 = 7$.

So the minimum value of $A$ is $7$, attained when $x = 3$.
:::

:::example
Let $x > 0$. Find the minimum value of $A = x^2 + \dfrac{16}{x}$.

**Solution.** Split $\dfrac{16}{x} = \dfrac8x + \dfrac8x$ so that the product of the three terms does not depend on $x$. By AM–GM for three positive numbers,
$$A = x^2 + \frac8x + \frac8x \ge 3\sqrt[3]{x^2 \cdot \frac8x \cdot \frac8x} = 3\sqrt[3]{64} = 12.$$
Equality holds when $x^2 = \dfrac8x$, that is, $x^3 = 8$, $x = 2$. Then $A = 4 + 8 = 12$.

So the minimum value of $A$ is $12$, attained when $x = 2$.
:::

### Type 3: Cauchy–Schwarz and the fraction form

**Method.** When the condition is a linear sum (such as $x + y = 5$) and the expression is a sum of squares (or the other way round), use Cauchy–Schwarz with coefficients chosen so that the sum of products is exactly the condition. When the expression is a sum of fractions whose numerators are squares, use the Engel form.

:::example
Real numbers $x, y$ satisfy $x + y = 5$. Find the minimum value of $P = 2x^2 + 3y^2$.

**Solution.** By Cauchy–Schwarz,
$$25 = (x + y)^2 = \left(\frac{1}{\sqrt2}\cdot\sqrt2 x + \frac{1}{\sqrt3}\cdot\sqrt3 y\right)^2 \le \left(\frac12 + \frac13\right)(2x^2 + 3y^2) = \frac56 P.$$
Therefore $P \ge 30$. Equality holds when $\dfrac{\sqrt2 x}{1/\sqrt2} = \dfrac{\sqrt3 y}{1/\sqrt3}$, that is, $2x = 3y$; together with $x + y = 5$ this gives $x = 3$, $y = 2$. Then $P = 18 + 12 = 30$.

So the minimum value of $P$ is $30$, attained when $x = 3$, $y = 2$.

*Remark.* You can also substitute $y = 5 - x$ to get $P = 5x^2 - 30x + 75 = 5(x - 3)^2 + 30 \ge 30$. With three or more variables, however, Cauchy–Schwarz is much shorter (see Exercise 8).
:::

:::example
Let $a, b, c > 0$. Prove that
$$\frac{a^2}{b + 2c} + \frac{b^2}{c + 2a} + \frac{c^2}{a + 2b} \ge \frac{a + b + c}{3}.$$

**Solution.** All the denominators are positive. By Cauchy–Schwarz in Engel form,
$$\frac{a^2}{b + 2c} + \frac{b^2}{c + 2a} + \frac{c^2}{a + 2b} \ge \frac{(a + b + c)^2}{(b + 2c) + (c + 2a) + (a + 2b)} = \frac{(a + b + c)^2}{3(a + b + c)} = \frac{a + b + c}{3}.$$
Equality holds when $\dfrac{a}{b + 2c} = \dfrac{b}{c + 2a} = \dfrac{c}{a + 2b}$. Equal ratios are also equal to the ratio of the sums, so the common value is $\dfrac{a + b + c}{3(a + b + c)} = \dfrac13$, which gives $3a = b + 2c$ and $3b = c + 2a$. The first equation gives $b = 3a - 2c$; substituting into the second gives $9a - 6c = c + 2a$, so $a = c$, and then $b = a$. So equality holds if and only if $a = b = c$.
:::

### Type 4: Maximum and minimum under a condition

**Method.** Express everything through one intermediate quantity (such as $s = a + b$ or $q = ab$) whose range is given by the condition, then work from the equality case. When you need both the maximum and the minimum, the two directions usually need different tools and different equality points (the maximum at the centre and the minimum on the boundary, or the other way round).

:::example
Let $a, b > 0$ with $a + b \le 2$. Find the minimum value of $P = a + b + \dfrac4a + \dfrac4b$.

**Solution.** By the inequality $\dfrac1a + \dfrac1b \ge \dfrac4{a + b}$, we have $\dfrac4a + \dfrac4b \ge \dfrac{16}{a + b}$. Put $s = a + b$. Then $0 < s \le 2$ and
$$P \ge s + \frac{16}{s} = \left(s + \frac4s\right) + \frac{12}{s} \ge 2\sqrt{s \cdot \frac4s} + \frac{12}{2} = 4 + 6 = 10.$$
(We split $\frac{16}{s} = \frac4s + \frac{12}{s}$ so that AM–GM for $s$ and $\frac4s$ has equality at $s = 2$; and $\frac{12}{s} \ge 6$ because $s \le 2$.)

Equality holds when $a = b$ and $s = 2$, that is, $a = b = 1$, and then $P = 2 + 4 + 4 = 10$.

So the minimum value of $P$ is $10$, attained when $a = b = 1$.
:::

:::example
Non-negative real numbers $x, y, z$ satisfy $x + y + z = 3$. Find the maximum and the minimum value of
$$P = \sqrt{x + 1} + \sqrt{y + 1} + \sqrt{z + 1}.$$

**Solution.** *Maximum.* Apply Cauchy–Schwarz to the triples $(1, 1, 1)$ and $(\sqrt{x+1}, \sqrt{y+1}, \sqrt{z+1})$:
$$P^2 \le (1 + 1 + 1)\left[(x + 1) + (y + 1) + (z + 1)\right] = 3 \cdot 6 = 18,$$
so $P \le 3\sqrt2$. Equality holds when $x + 1 = y + 1 = z + 1$, that is, $x = y = z = 1$. So the maximum value of $P$ is $3\sqrt2$.

*Minimum.* Lemma: for $u, v \ge 0$, $\sqrt{1 + u} + \sqrt{1 + v} \ge 1 + \sqrt{1 + u + v}$, with equality when $uv = 0$.

Indeed, both sides are positive, so the inequality is equivalent to the one between their squares:
$$2 + u + v + 2\sqrt{(1 + u)(1 + v)} \ge 2 + u + v + 2\sqrt{1 + u + v} \iff (1 + u)(1 + v) \ge 1 + u + v \iff uv \ge 0,$$
which is true.

Use the lemma twice:
$$P \ge 1 + \sqrt{1 + x + y} + \sqrt{1 + z} \ge 1 + 1 + \sqrt{1 + x + y + z} = 2 + \sqrt4 = 4.$$
Equality holds, for example, when $(x, y, z) = (3, 0, 0)$: $P = 2 + 1 + 1 = 4$.

So the minimum value of $P$ is $4$ (when one variable is $3$ and the other two are $0$), and the maximum value is $3\sqrt2$ (when $x = y = z = 1$).
:::

## Common mistakes

:::warning
- Using AM–GM for numbers that may be negative (it holds only for non-negative numbers); or multiplying two inequalities side by side when some sides may be negative.
- Claiming a minimum when equality never happens in the given domain, for example writing "$2x + \frac3x \ge 2\sqrt6$, so the minimum is $2\sqrt6$" when $x \ge 3$ (Example 3).
- Adding or multiplying several inequalities whose equality cases are at different points, so that the final value is never reached.
- Proving only $P \ge m$ without giving values of the variables with $P = m$, or testing a few values and then announcing the minimum.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Prove that for all real numbers $x, y$:
a) $x^2 + y^2 + 5 \ge 2x + 4y$; $\quad$ b) $2(x^2 + y^2) \ge (x + y)^2$.
State when equality holds.

::solution
a) The inequality is equivalent to $(x^2 - 2x + 1) + (y^2 - 4y + 4) \ge 0 \iff (x - 1)^2 + (y - 2)^2 \ge 0$, which is always true. Equality holds when $x = 1$, $y = 2$.
b) It is equivalent to $2x^2 + 2y^2 - x^2 - 2xy - y^2 \ge 0 \iff (x - y)^2 \ge 0$, which is always true. Equality holds when $x = y$.
:::

:::exercise
Let $x > 2$. Find the minimum value of $A = x + \dfrac{9}{x - 2}$.

::solution
For $x > 2$ we have $x - 2 > 0$. By AM–GM,
$$A = (x - 2) + \frac{9}{x - 2} + 2 \ge 2\sqrt9 + 2 = 8.$$
Equality holds when $x - 2 = \dfrac{9}{x - 2}$, that is, $(x - 2)^2 = 9$, $x = 5$ (because $x > 2$). Then $A = 5 + 3 = 8$. So the minimum value of $A$ is $8$, attained when $x = 5$.
:::

:::exercise
a) Prove that $\dfrac1a + \dfrac1b \ge \dfrac{4}{a + b}$ for $a, b > 0$.
b) Let $a, b, c > 0$. Prove that $\dfrac{1}{a + b} + \dfrac{1}{b + c} + \dfrac{1}{c + a} \le \dfrac12\left(\dfrac1a + \dfrac1b + \dfrac1c\right)$.

::solution
a) For $a, b > 0$, multiply both sides by $ab(a + b) > 0$. The inequality is equivalent to $(a + b)^2 \ge 4ab \iff (a - b)^2 \ge 0$, which is always true. Equality holds when $a = b$.
b) By part a), $\dfrac{1}{a + b} \le \dfrac14\left(\dfrac1a + \dfrac1b\right)$, $\dfrac{1}{b + c} \le \dfrac14\left(\dfrac1b + \dfrac1c\right)$, $\dfrac{1}{c + a} \le \dfrac14\left(\dfrac1c + \dfrac1a\right)$. Add them:
$$\frac{1}{a + b} + \frac{1}{b + c} + \frac{1}{c + a} \le \frac14 \cdot 2\left(\frac1a + \frac1b + \frac1c\right) = \frac12\left(\frac1a + \frac1b + \frac1c\right).$$
Equality holds when $a = b = c$.
:::

:::exercise
Find the maximum and the minimum value of $B = \dfrac{6x - 8}{x^2 + 1}$.

::solution
The expression is defined for every $x$ because $x^2 + 1 > 0$.
- $1 - B = \dfrac{x^2 + 1 - 6x + 8}{x^2 + 1} = \dfrac{(x - 3)^2}{x^2 + 1} \ge 0$, so $B \le 1$, with equality when $x = 3$ (then $B = \frac{10}{10} = 1$).
- $B + 9 = \dfrac{6x - 8 + 9x^2 + 9}{x^2 + 1} = \dfrac{(3x + 1)^2}{x^2 + 1} \ge 0$, so $B \ge -9$, with equality when $x = -\frac13$ (then $B = \dfrac{-10}{10/9} = -9$).

So the maximum value of $B$ is $1$ (when $x = 3$) and the minimum value is $-9$ (when $x = -\frac13$).
:::

:::exercise
Let $x, y > 0$ with $x + y = 4$. Find the minimum value of $P = \dfrac1x + \dfrac4y$.

::solution
By Cauchy–Schwarz in Engel form,
$$P = \frac{1^2}{x} + \frac{2^2}{y} \ge \frac{(1 + 2)^2}{x + y} = \frac94.$$
Equality holds when $\dfrac1x = \dfrac2y$, that is, $y = 2x$; together with $x + y = 4$ this gives $x = \frac43$, $y = \frac83$. Then $P = \frac34 + \frac32 = \frac94$. So the minimum value of $P$ is $\frac94$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Let $a, b, c > 0$ with $abc = 1$. Prove that $a^2 + b^2 + c^2 \ge a + b + c$.

::solution
By AM–GM for three numbers, $a + b + c \ge 3\sqrt[3]{abc} = 3$. By Key idea 2,
$$a^2 + b^2 + c^2 \ge \frac{(a + b + c)^2}{3} = (a + b + c)\cdot\frac{a + b + c}{3} \ge (a + b + c)\cdot 1 = a + b + c.$$
Equality holds when $a = b = c = 1$.
:::

:::exercise
Let $x \ge 2$. Find the minimum value of $A = x^2 + \dfrac1x$.

::solution
*Equality case.* We expect the minimum at the boundary $x = 2$. By Example 4, $x^2 + \dfrac{16}{x} \ge 12$ with equality at $x = 2$. For $x \ge 2$ we have $\dfrac{15}{x} \le \dfrac{15}{2}$. Therefore
$$A = \left(x^2 + \frac{16}{x}\right) - \frac{15}{x} \ge 12 - \frac{15}{2} = \frac92.$$
Equality holds when $x = 2$, and then $A = 4 + \frac12 = \frac92$.

(Another way: $A - \dfrac92 = \dfrac{2x^3 - 9x + 2}{2x} = \dfrac{(x - 2)(2x^2 + 4x - 1)}{2x} \ge 0$, because $x - 2 \ge 0$ and $2x^2 + 4x - 1 \ge 8 + 8 - 1 > 0$ when $x \ge 2$.)

So the minimum value of $A$ is $\frac92$, attained when $x = 2$.
:::

:::exercise
Real numbers $a, b, c$ satisfy $a + 2b + 3c = 14$. Find the minimum value of $a^2 + b^2 + c^2$.

::solution
By Cauchy–Schwarz,
$$196 = (1\cdot a + 2\cdot b + 3\cdot c)^2 \le (1^2 + 2^2 + 3^2)(a^2 + b^2 + c^2) = 14(a^2 + b^2 + c^2),$$
so $a^2 + b^2 + c^2 \ge 14$. Equality holds when $\dfrac a1 = \dfrac b2 = \dfrac c3 = t$. Substituting into the condition, $t + 4t + 9t = 14$, $t = 1$, that is, $(a, b, c) = (1, 2, 3)$. Then $a^2 + b^2 + c^2 = 14$. So the minimum value is $14$.
:::

:::exercise
Let $a, b, c > 0$ with $a + b + c = 1$. Find the minimum value of $P = \dfrac1a + \dfrac4b + \dfrac9c$.

::solution
By Cauchy–Schwarz in Engel form,
$$P = \frac{1^2}{a} + \frac{2^2}{b} + \frac{3^2}{c} \ge \frac{(1 + 2 + 3)^2}{a + b + c} = 36.$$
Equality holds when $\dfrac1a = \dfrac2b = \dfrac3c$, that is, $a : b : c = 1 : 2 : 3$; together with $a + b + c = 1$ this gives $a = \frac16$, $b = \frac13$, $c = \frac12$. Then $P = 6 + 12 + 18 = 36$. So the minimum value of $P$ is $36$.
:::

:::exercise
Let $a, b > 0$ with $a + b = 1$. Find the minimum value of $P = \left(2 + \dfrac1a\right)\left(2 + \dfrac1b\right)$.

::solution
Expand and use $a + b = 1$:
$$P = 4 + \frac2a + \frac2b + \frac1{ab} = 4 + \frac{2(a + b)}{ab} + \frac{1}{ab} = 4 + \frac{3}{ab}.$$
Since $ab \le \dfrac{(a + b)^2}{4} = \dfrac14$, we have $\dfrac{3}{ab} \ge 12$, so $P \ge 16$. Equality holds when $a = b = \frac12$, and then $P = 4 \cdot 4 = 16$. So the minimum value of $P$ is $16$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Let $a, b, c > 0$ with $a + b + c = 6$. Prove that
$$\frac{1}{a^2 + 4} + \frac{1}{b^2 + 4} + \frac{1}{c^2 + 4} \ge \frac38.$$

::solution
(This is the "reverse AM–GM" trick.) For $a > 0$, write
$$\frac{1}{a^2 + 4} = \frac14\cdot\frac{4}{a^2 + 4} = \frac14\left(1 - \frac{a^2}{a^2 + 4}\right).$$
By AM–GM, $a^2 + 4 \ge 4a > 0$, so $\dfrac{a^2}{a^2 + 4} \le \dfrac{a^2}{4a} = \dfrac a4$. Therefore
$$\frac{1}{a^2 + 4} \ge \frac14\left(1 - \frac a4\right).$$
Do the same for $b$ and $c$, then add:
$$\frac{1}{a^2 + 4} + \frac{1}{b^2 + 4} + \frac{1}{c^2 + 4} \ge \frac14\left(3 - \frac{a + b + c}{4}\right) = \frac14\left(3 - \frac64\right) = \frac38.$$
Equality holds when $a = b = c = 2$.

*Note.* Estimating the denominator directly with $a^2 + 4 \ge 4a$ gives $\frac{1}{a^2+4} \le \frac{1}{4a}$, which is the wrong direction. That is why we first rewrite the fraction in the form $1 - (\dots)$.
:::

:::exercise
Real numbers $x, y$ satisfy $x^2 + y^2 - xy = 3$. Find the maximum and the minimum value of $P = x^2 + y^2$.

::solution
By the condition, $P = 3 + xy$.
- Since $xy \le \dfrac{x^2 + y^2}{2} = \dfrac P2$, we get $P \le 3 + \dfrac P2$, that is, $P \le 6$. Equality holds when $x = y$, and the condition then gives $x^2 = 3$. So $P = 6$ when $x = y = \sqrt3$ or $x = y = -\sqrt3$.
- Since $xy \ge -\dfrac{x^2 + y^2}{2} = -\dfrac P2$ (because $(x + y)^2 \ge 0$), we get $P \ge 3 - \dfrac P2$, that is, $P \ge 2$. Equality holds when $x = -y$, and the condition then gives $3x^2 = 3$. So $P = 2$ when $(x, y) = (1, -1)$ or $(-1, 1)$.

So the maximum value of $P$ is $6$ and the minimum value is $2$.
:::

:::exercise
Let $x, y > 0$ with $x + y \le 1$. Find the minimum value of $P = \dfrac{2}{x^2 + y^2} + \dfrac{3}{xy}$.

::solution
We expect the *equality case* $x = y = \frac12$. There $x^2 + y^2 = 2xy = \frac12$, so we group $\dfrac{2}{x^2 + y^2}$ with $\dfrac{2}{2xy} = \dfrac{1}{xy}$:
$$P = 2\left(\frac{1}{x^2 + y^2} + \frac{1}{2xy}\right) + \frac{2}{xy}.$$
By the inequality $\frac1u + \frac1v \ge \frac{4}{u + v}$,
$$\frac{1}{x^2 + y^2} + \frac{1}{2xy} \ge \frac{4}{x^2 + 2xy + y^2} = \frac{4}{(x + y)^2} \ge 4.$$
Moreover, $xy \le \dfrac{(x + y)^2}{4} \le \dfrac14$, so $\dfrac{2}{xy} \ge 8$. Therefore $P \ge 2\cdot 4 + 8 = 16$.

Equality holds when $x^2 + y^2 = 2xy$ (that is, $x = y$) and $x + y = 1$, so $x = y = \frac12$, and then $P = \dfrac{2}{1/2} + \dfrac{3}{1/4} = 4 + 12 = 16$. So the minimum value of $P$ is $16$.
:::

:::exercise
Real numbers $a, b, c$ lie in the interval $[1, 3]$ and satisfy $a + b + c = 6$. Find the maximum and the minimum value of $a^2 + b^2 + c^2$.

::solution
*Maximum.* Since $a, b, c \in [1, 3]$, we have $(a - 1)(b - 1)(c - 1) \ge 0$ and $(3 - a)(3 - b)(3 - c) \ge 0$. Put $q = ab + bc + ca$; expand and use $a + b + c = 6$:
$$(a - 1)(b - 1)(c - 1) = abc - q + 6 - 1, \qquad (3 - a)(3 - b)(3 - c) = 27 - 54 + 3q - abc.$$
Adding the two inequalities gives $2q - 22 \ge 0$, that is, $q \ge 11$. So
$$a^2 + b^2 + c^2 = (a + b + c)^2 - 2q = 36 - 2q \le 14.$$
Equality holds when both products are $0$: one number is $1$, one number is $3$, and the last one is $6 - 1 - 3 = 2$. For example, $(a, b, c) = (1, 2, 3)$ gives $1 + 4 + 9 = 14$.

*Minimum.* $a^2 + b^2 + c^2 \ge \dfrac{(a + b + c)^2}{3} = 12$, with equality when $a = b = c = 2$ (which lies in $[1, 3]$).

So the maximum value is $14$ (when $(a, b, c)$ is a permutation of $(1, 2, 3)$) and the minimum value is $12$ (when $a = b = c = 2$).
:::

:::exercise
Let $a, b, c > 0$ with $a + b + c = 3$. Prove that
$$\frac{a^3}{b + 2c} + \frac{b^3}{c + 2a} + \frac{c^3}{a + 2b} \ge 1.$$

::solution
Write $\dfrac{a^3}{b + 2c} = \dfrac{a^4}{ab + 2ac}$ (the denominators are positive) and use Cauchy–Schwarz in Engel form:
$$\frac{a^4}{ab + 2ac} + \frac{b^4}{bc + 2ba} + \frac{c^4}{ca + 2cb} \ge \frac{(a^2 + b^2 + c^2)^2}{3(ab + bc + ca)}.$$
Since $ab + bc + ca \le a^2 + b^2 + c^2$, the right side is at least $\dfrac{(a^2 + b^2 + c^2)^2}{3(a^2 + b^2 + c^2)} = \dfrac{a^2 + b^2 + c^2}{3}$. Finally,
$$\frac{a^2 + b^2 + c^2}{3} \ge \frac{(a + b + c)^2}{9} = \frac{9}{9} = 1.$$
So the left side is at least $1$. Equality holds when $a = b = c = 1$.
:::
