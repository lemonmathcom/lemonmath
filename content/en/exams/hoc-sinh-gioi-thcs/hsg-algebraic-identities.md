---
title: "Gifted maths: algebraic identities and radicals"
description: "Factorising, the identity for a³ + b³ + c³ − 3abc, square roots, cube roots and conditional identities for grades 8–9 competitions, with solutions."
minutes: 120
type: pack
---

Algebraic manipulation is a basic skill in every competition for grades 8–9. It is behind simplifying expressions with radicals, factorising polynomials, evaluating an expression under a condition and proving identities. You should know the seven standard identities by heart, the rules for square roots and cube roots, and how to find where an expression is defined.

## Key ideas

**1. Extended identities.** For all real numbers $a, b, c$:
- $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$.
- $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$; $\quad a^3 - b^3 = (a-b)^3 + 3ab(a-b)$.
- $(a + b)(b + c)(c + a) = (a + b + c)(ab + bc + ca) - abc$.
- $(a + b + c)^3 - a^3 - b^3 - c^3 = 3(a + b)(b + c)(c + a)$ (proved in Exercise 6).
- $a^2b^2 + b^2c^2 + c^2a^2 = (ab + bc + ca)^2 - 2abc(a + b + c)$.

**2. The identity for $a^3 + b^3 + c^3 - 3abc$.**
$$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = \frac12 (a + b + c)\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right].$$
*Proof.* $a^3 + b^3 + c^3 - 3abc = (a+b)^3 + c^3 - 3ab(a + b) - 3abc = (a + b + c)\left[(a+b)^2 - (a+b)c + c^2\right] - 3ab(a+b+c)$, and simplifying the bracket gives $(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$.

*Consequences.*
- If $a + b + c = 0$, then $a^3 + b^3 + c^3 = 3abc$.
- $a^3 + b^3 + c^3 = 3abc \iff a + b + c = 0$ or $a = b = c$.

**3. Factorising polynomials.** Besides taking out a common factor, using identities and grouping, you can:
- *Split a term,* usually guided by a root. If $x = x_0$ is a root of $P(x)$, then $P(x)$ is divisible by $x - x_0$. For a polynomial with integer coefficients, every integer root is a divisor of the constant term.
- *Add and subtract the same term* to create a difference of two squares.
- *Substitute a new variable* when the same group of terms is repeated.

**4. Radicals.**
- $\sqrt{A^2} = |A|$; $\sqrt{A}$ is defined when $A \ge 0$.
- $\sqrt{m \pm 2\sqrt n} = \sqrt{a} \pm \sqrt{b}$ if $a + b = m$, $ab = n$, $a \ge b \ge 0$.
- Rationalising the denominator: $\dfrac{1}{\sqrt a + \sqrt b} = \dfrac{\sqrt a - \sqrt b}{a - b}$ ($a \ne b$).
- For cube roots, $\sqrt[3]{a}\cdot\sqrt[3]{b} = \sqrt[3]{ab}$, and if $x = \sqrt[3]{a} + \sqrt[3]{b}$, then $x^3 = a + b + 3\sqrt[3]{ab}\cdot x$.

**5. A rule to follow.** When you simplify an expression, state where it is defined. When you find a value of the variable, compare it with that condition. Divide by an expression only when you know that it is not $0$.

## Problem types and worked examples

### Type 1: Factorising polynomials

**Method.** Look at the degree and the structure. For a quartic of the form $A^2 + B^2$, try adding and subtracting $2AB$. For a product of four linear factors, pair them so that the parts with the variable are the same, then substitute.

:::example
Factorise $4x^4 + 81$.

**Solution.** Add and subtract $2 \cdot 2x^2 \cdot 9 = 36x^2$:
$$4x^4 + 81 = (4x^4 + 36x^2 + 81) - 36x^2 = (2x^2 + 9)^2 - (6x)^2 = (2x^2 - 6x + 9)(2x^2 + 6x + 9).$$
*Remark.* For both quadratics $2x^2 \pm 6x + 9$ a quarter of the discriminant is $\Delta' = 9 - 18 < 0$, so they cannot be factorised further into linear factors with real coefficients. This is the final result.
:::

:::example
Factorise $P = (x + 2)(x + 3)(x + 5)(x + 6) - 40$.

**Solution.** Pair $(x + 2)(x + 6) = x^2 + 8x + 12$ and $(x + 3)(x + 5) = x^2 + 8x + 15$. Put $t = x^2 + 8x + 12$. Then
$$P = t(t + 3) - 40 = t^2 + 3t - 40 = (t - 5)(t + 8).$$
Substitute back: $t - 5 = x^2 + 8x + 7 = (x + 1)(x + 7)$ and $t + 8 = x^2 + 8x + 20$. So
$$P = (x + 1)(x + 7)(x^2 + 8x + 20).$$
(The quadratic $x^2 + 8x + 20 = (x+4)^2 + 4 > 0$ cannot be factorised further.)
:::

### Type 2: Using the identity for $a^3 + b^3 + c^3 - 3abc$

**Method.** When you see a sum of three cubes whose bases add up to $0$, replace it by $3abc$ at once. When the condition is $a^3 + b^3 + c^3 = 3abc$, split into two cases: $a + b + c = 0$ or $a = b = c$.

:::example
Solve the equation $(2x - 3)^3 + (5 - 3x)^3 + (x - 2)^3 = 0$.

**Solution.** Put $a = 2x - 3$, $b = 5 - 3x$, $c = x - 2$. Then $a + b + c = (2x - 3) + (5 - 3x) + (x - 2) = 0$, so $a^3 + b^3 + c^3 = 3abc$. The equation becomes
$$3(2x - 3)(5 - 3x)(x - 2) = 0 \iff x = \frac32 \ \text{or}\ x = \frac53 \ \text{or}\ x = 2.$$
So the solution set is $S = \left\{\dfrac32, \dfrac53, 2\right\}$.

*Remark.* Expanding directly gives a rather heavy cubic equation. Noticing that the bases add up to $0$ solves the problem in one line.
:::

:::example
Non-zero real numbers $a, b, c$ satisfy $a^3 + b^3 + c^3 = 3abc$. Find all possible values of
$$Q = \frac{a^2 + b^2 + c^2}{ab + bc + ca}.$$

**Solution.** From $a^3 + b^3 + c^3 - 3abc = \frac12(a + b + c)\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] = 0$ we get $a + b + c = 0$ or $a = b = c$.

*Case 1:* $a = b = c$ (not $0$). Then $ab + bc + ca = 3a^2 \ne 0$ and $Q = \dfrac{3a^2}{3a^2} = 1$.

*Case 2:* $a + b + c = 0$. Squaring gives $a^2 + b^2 + c^2 + 2(ab + bc + ca) = 0$, so $ab + bc + ca = -\dfrac{a^2 + b^2 + c^2}{2}$. As $a \ne 0$, $a^2 + b^2 + c^2 > 0$, so $ab + bc + ca \ne 0$ and
$$Q = \frac{a^2 + b^2 + c^2}{-\frac12(a^2 + b^2 + c^2)} = -2.$$
The two cases cannot happen together (if $a = b = c$ and $a + b + c = 0$, then $a = 0$). Both values are attained: $a = b = c = 1$ gives $Q = 1$; $a = b = 1$, $c = -2$ (which satisfies $1 + 1 - 8 = 3 \cdot (-2)$) gives $Q = \dfrac{6}{-3} = -2$.

So $Q \in \{1, -2\}$.
:::

### Type 3: Simplifying expressions with radicals

**Method.** Find where the expression is defined. Factorise the denominators (often $x - a^2 = (\sqrt x - a)(\sqrt x + a)$), use a common denominator, simplify the numerator and cancel the common factor. For a long sum with radicals in the denominators, rationalise so that each term becomes a difference of two consecutive terms, and the sum telescopes.

:::example
Let
$$P = \frac{\sqrt x + 1}{\sqrt x - 2} - \frac{2\sqrt x}{\sqrt x + 2} + \frac{5\sqrt x + 2}{4 - x}.$$
a) State where $P$ is defined and simplify it.
b) Find $x$ such that $P = -\dfrac13$.
c) Prove that $-1 < P \le 0$ for every $x$ for which $P$ is defined.

**Solution.**
a) We need $x \ge 0$, $\sqrt x \ne 2$, $4 - x \ne 0$, that is, $x \ge 0$ and $x \ne 4$. The common denominator is $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$, and $\dfrac{5\sqrt x + 2}{4 - x} = -\dfrac{5\sqrt x + 2}{x - 4}$. So
$$P = \frac{(\sqrt x + 1)(\sqrt x + 2) - 2\sqrt x(\sqrt x - 2) - (5\sqrt x + 2)}{x - 4}.$$
The numerator equals $(x + 3\sqrt x + 2) - (2x - 4\sqrt x) - 5\sqrt x - 2 = -x + 2\sqrt x = -\sqrt x(\sqrt x - 2)$. Therefore
$$P = \frac{-\sqrt x(\sqrt x - 2)}{(\sqrt x - 2)(\sqrt x + 2)} = -\frac{\sqrt x}{\sqrt x + 2}.$$
b) $P = -\dfrac13 \iff \dfrac{\sqrt x}{\sqrt x + 2} = \dfrac13 \iff 3\sqrt x = \sqrt x + 2 \iff \sqrt x = 1 \iff x = 1$ (which is allowed).

c) Since $\sqrt x \ge 0$ and $\sqrt x + 2 > 0$, $P \le 0$ (with equality when $x = 0$). On the other hand,
$$P + 1 = \frac{-\sqrt x + \sqrt x + 2}{\sqrt x + 2} = \frac{2}{\sqrt x + 2} > 0,$$
so $P > -1$. Hence $-1 < P \le 0$.
:::

:::example
Evaluate the sum
$$S = \frac{1}{1 + \sqrt3} + \frac{1}{\sqrt3 + \sqrt5} + \frac{1}{\sqrt5 + \sqrt7} + \dots + \frac{1}{\sqrt{119} + \sqrt{121}}.$$

**Solution.** The general term is $\dfrac{1}{\sqrt{2k - 1} + \sqrt{2k + 1}}$ with $k = 1, 2, \dots, 60$ (the last term has $2k + 1 = 121$, so $k = 60$). Rationalise the denominator:
$$\frac{1}{\sqrt{2k - 1} + \sqrt{2k + 1}} = \frac{\sqrt{2k+1} - \sqrt{2k-1}}{(2k + 1) - (2k - 1)} = \frac{\sqrt{2k+1} - \sqrt{2k-1}}{2}.$$
Add these for $k$ from $1$ to $60$; the middle terms cancel:
$$S = \frac12\left[(\sqrt3 - \sqrt1) + (\sqrt5 - \sqrt3) + \dots + (\sqrt{121} - \sqrt{119})\right] = \frac{\sqrt{121} - 1}{2} = \frac{11 - 1}{2} = 5.$$
:::

### Type 4: Evaluating expressions with cube roots

**Method.** For $x = \sqrt[3]{a} + \sqrt[3]{b}$, cube both sides: $x^3 = a + b + 3\sqrt[3]{ab}\, x$. If $ab$ is a perfect cube, this is a cubic equation in $x$ with integer coefficients. Spot a root, then prove that there are no other real roots.

:::example
Evaluate $x = \sqrt[3]{9 + 4\sqrt5} + \sqrt[3]{9 - 4\sqrt5}$.

**Solution.** *Method 1.* Put $u = \sqrt[3]{9 + 4\sqrt5}$, $v = \sqrt[3]{9 - 4\sqrt5}$. Then $u^3 + v^3 = 18$ and $uv = \sqrt[3]{(9 + 4\sqrt5)(9 - 4\sqrt5)} = \sqrt[3]{81 - 80} = 1$. Therefore
$$x^3 = (u + v)^3 = u^3 + v^3 + 3uv(u + v) = 18 + 3x,$$
that is, $x^3 - 3x - 18 = 0 \iff (x - 3)(x^2 + 3x + 6) = 0$. Since $x^2 + 3x + 6 = \left(x + \frac32\right)^2 + \frac{15}{4} > 0$, we get $x = 3$.

*Method 2.* Notice that $\left(\dfrac{3 + \sqrt5}{2}\right)^3 = \dfrac{27 + 27\sqrt5 + 45 + 5\sqrt5}{8} = \dfrac{72 + 32\sqrt5}{8} = 9 + 4\sqrt5$, and in the same way $\left(\dfrac{3 - \sqrt5}{2}\right)^3 = 9 - 4\sqrt5$. So $x = \dfrac{3 + \sqrt5}{2} + \dfrac{3 - \sqrt5}{2} = 3$.
:::

### Type 5: Proving conditional identities

**Method.** Substitute new variables to make the condition short. Write the expression in terms of the symmetric sums $u + v + w$, $uv + vw + wu$, $uvw$, then use the condition.

:::example
Non-zero real numbers $a, b, c, x, y, z$ satisfy
$$\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 3 \quad \text{and} \quad \frac{a}{x} + \frac{b}{y} + \frac{c}{z} = 0.$$
Prove that $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 9$.

**Solution.** Put $u = \dfrac xa$, $v = \dfrac yb$, $w = \dfrac zc$ (all non-zero). The conditions become
$$u + v + w = 3, \qquad \frac1u + \frac1v + \frac1w = 0.$$
The second equality is equivalent to $\dfrac{uv + vw + wu}{uvw} = 0$, and $uvw \ne 0$, so $uv + vw + wu = 0$. Therefore
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = u^2 + v^2 + w^2 = (u + v + w)^2 - 2(uv + vw + wu) = 9 - 0 = 9.$$
(The conditions can really happen, for example with $u = -1$, $v = w = 2$.)
:::

## Common mistakes

:::warning
- Writing $\sqrt{A^2} = A$ and forgetting the absolute value. For example, $\sqrt{11 - 6\sqrt2} = \sqrt{(3 - \sqrt2)^2} = |3 - \sqrt2| = 3 - \sqrt2$ is correct only because $3 > \sqrt2$, while $\sqrt{(1 - \sqrt3)^2} = \sqrt3 - 1$, not $1 - \sqrt3$.
- Simplifying an expression without stating where it is defined, or finding $x$ without comparing it with that condition (in Example 5, if a question led to $x = 4$, this value would have to be rejected).
- From $a^3 + b^3 + c^3 = 3abc$, concluding only $a + b + c = 0$ and missing the case $a = b = c$ (or the other way round).
- Stopping the factorisation too early (for example, at $(x^2 + 8x + 7)(x^2 + 8x + 20)$ in Example 2), or dividing both sides by an expression with a variable without checking that it is not $0$.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Factorise:
a) $x^3 - 7x + 6$; $\quad$ b) $x^4 + x^2 + 1$.

::solution
a) The polynomial has the root $x = 1$ (because $1 - 7 + 6 = 0$). Split $-7x = -x - 6x$:
$$x^3 - x - 6x + 6 = x(x-1)(x+1) - 6(x - 1) = (x - 1)(x^2 + x - 6) = (x - 1)(x - 2)(x + 3).$$
b) $x^4 + x^2 + 1 = (x^4 + 2x^2 + 1) - x^2 = (x^2 + 1)^2 - x^2 = (x^2 - x + 1)(x^2 + x + 1)$.
:::

:::exercise
Evaluate:
$$A = \sqrt{5 + \sqrt{21}} + \sqrt{5 - \sqrt{21}}, \qquad B = \sqrt{11 + 6\sqrt2} - \sqrt{11 - 6\sqrt2}.$$

::solution
Multiply $A$ by $\sqrt2$:
$$\sqrt2 A = \sqrt{10 + 2\sqrt{21}} + \sqrt{10 - 2\sqrt{21}} = \sqrt{(\sqrt7 + \sqrt3)^2} + \sqrt{(\sqrt7 - \sqrt3)^2} = (\sqrt7 + \sqrt3) + (\sqrt7 - \sqrt3) = 2\sqrt7$$
(here $\sqrt7 > \sqrt3$), so $A = \dfrac{2\sqrt7}{\sqrt2} = \sqrt{14}$.

(Another way: $A > 0$ and $A^2 = 10 + 2\sqrt{25 - 21} = 14$, so $A = \sqrt{14}$.)

For $B$: $11 \pm 6\sqrt2 = 9 \pm 2\cdot 3\sqrt2 + 2 = (3 \pm \sqrt2)^2$, and $3 - \sqrt2 > 0$, so $B = (3 + \sqrt2) - (3 - \sqrt2) = 2\sqrt2$.
:::

:::exercise
A real number $x \ne 0$ satisfies $x + \dfrac1x = 3$. Find $x^2 + \dfrac{1}{x^2}$, $x^3 + \dfrac{1}{x^3}$ and $x^5 + \dfrac{1}{x^5}$.

::solution
Put $s = x + \dfrac1x = 3$.
- $x^2 + \dfrac{1}{x^2} = s^2 - 2 = 7$.
- $x^3 + \dfrac{1}{x^3} = s^3 - 3s = 27 - 9 = 18$.
- $\left(x^2 + \dfrac1{x^2}\right)\left(x^3 + \dfrac1{x^3}\right) = x^5 + \dfrac1{x^5} + x + \dfrac1x$, so $x^5 + \dfrac{1}{x^5} = 7 \cdot 18 - 3 = 123$.
:::

:::exercise
Let $P = \dfrac{\sqrt x}{\sqrt x - 1} - \dfrac{2\sqrt x - 1}{x - \sqrt x}$ with $x > 0$, $x \ne 1$.
a) Simplify $P$. $\quad$ b) Find $x$ such that $P < \dfrac12$.

::solution
a) For $x > 0$, $x \ne 1$: $x - \sqrt x = \sqrt x(\sqrt x - 1)$. With a common denominator,
$$P = \frac{x - (2\sqrt x - 1)}{\sqrt x(\sqrt x - 1)} = \frac{(\sqrt x - 1)^2}{\sqrt x(\sqrt x - 1)} = \frac{\sqrt x - 1}{\sqrt x}.$$
b) Since $\sqrt x > 0$: $P < \dfrac12 \iff 2(\sqrt x - 1) < \sqrt x \iff \sqrt x < 2 \iff x < 4$. Together with the conditions: $0 < x < 4$ and $x \ne 1$.
:::

:::exercise
Real numbers $a, b$ satisfy $a + b = 5$ and $ab = 3$. Find $a^2 + b^2$, $a^3 + b^3$, $a^4 + b^4$ and $|a - b|$.

::solution
$a^2 + b^2 = (a + b)^2 - 2ab = 25 - 6 = 19$.
$a^3 + b^3 = (a + b)^3 - 3ab(a + b) = 125 - 45 = 80$.
$a^4 + b^4 = (a^2 + b^2)^2 - 2a^2b^2 = 361 - 18 = 343$.
$(a - b)^2 = (a + b)^2 - 4ab = 25 - 12 = 13$, so $|a - b| = \sqrt{13}$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
a) Factorise $(x^2 + 3x + 1)(x^2 + 3x + 3) - 3$.
b) Prove that $(x + y + z)^3 - x^3 - y^3 - z^3 = 3(x + y)(y + z)(z + x)$ for all $x, y, z$.

::solution
a) Put $t = x^2 + 3x + 2$. The expression equals $(t - 1)(t + 1) - 3 = t^2 - 4 = (t - 2)(t + 2) = (x^2 + 3x)(x^2 + 3x + 4) = x(x + 3)(x^2 + 3x + 4)$. The quadratic $x^2 + 3x + 4$ has $\Delta = 9 - 16 < 0$, so it cannot be factorised further.

b) We have $(x + y + z)^3 - x^3 = (y + z)\left[(x + y + z)^2 + (x + y + z)x + x^2\right]$ and $y^3 + z^3 = (y + z)(y^2 - yz + z^2)$. Their difference is $(y + z)\cdot K$ with
$$K = (x+y+z)^2 + x(x + y + z) + x^2 - y^2 + yz - z^2.$$
Expand: $K = x^2 + y^2 + z^2 + 2xy + 2yz + 2zx + x^2 + xy + xz + x^2 - y^2 + yz - z^2 = 3x^2 + 3xy + 3yz + 3zx = 3(x + y)(x + z)$.

So $(x + y + z)^3 - x^3 - y^3 - z^3 = 3(x + y)(y + z)(z + x)$.
:::

:::exercise
Evaluate the sum
$$S = \frac{1}{2\sqrt1 + 1\sqrt2} + \frac{1}{3\sqrt2 + 2\sqrt3} + \frac{1}{4\sqrt3 + 3\sqrt4} + \dots + \frac{1}{25\sqrt{24} + 24\sqrt{25}}.$$

::solution
The general term (with $k = 1, 2, \dots, 24$) is
$$\frac{1}{(k+1)\sqrt k + k\sqrt{k+1}} = \frac{1}{\sqrt k\sqrt{k+1}\left(\sqrt{k+1} + \sqrt k\right)} = \frac{\sqrt{k+1} - \sqrt k}{\sqrt k \sqrt{k+1}} = \frac{1}{\sqrt k} - \frac{1}{\sqrt{k+1}}.$$
Adding the terms gives $S = \dfrac{1}{\sqrt1} - \dfrac{1}{\sqrt{25}} = 1 - \dfrac15 = \dfrac45$.
:::

:::exercise
Real numbers $a, b, c$ satisfy $a + b + c = 0$. Prove that
$$a^4 + b^4 + c^4 = 2(ab + bc + ca)^2.$$

::solution
Put $q = ab + bc + ca$. From $a + b + c = 0$:
- $a^2 + b^2 + c^2 = (a + b + c)^2 - 2q = -2q$;
- $a^2b^2 + b^2c^2 + c^2a^2 = q^2 - 2abc(a + b + c) = q^2$.

Therefore $a^4 + b^4 + c^4 = (a^2 + b^2 + c^2)^2 - 2(a^2b^2 + b^2c^2 + c^2a^2) = 4q^2 - 2q^2 = 2q^2$, as required.

(As a consequence, when $a + b + c = 0$ we also have $2(a^4 + b^4 + c^4) = (a^2 + b^2 + c^2)^2$.)
:::

:::exercise
Real numbers $a, b, c$ satisfy $a + b + c = 6$, $a^2 + b^2 + c^2 = 14$ and $abc = 6$. Find $ab + bc + ca$, $a^3 + b^3 + c^3$ and $(a + b)(b + c)(c + a)$.

::solution
$ab + bc + ca = \dfrac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2} = \dfrac{36 - 14}{2} = 11$.

$a^3 + b^3 + c^3 = 3abc + (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = 18 + 6\cdot(14 - 11) = 36$.

$(a + b)(b + c)(c + a) = (a + b + c)(ab + bc + ca) - abc = 66 - 6 = 60$.

(Check: $a, b, c$ are the roots of $t^3 - 6t^2 + 11t - 6 = (t-1)(t-2)(t-3)$, that is, $1, 2, 3$, and indeed $1 + 8 + 27 = 36$ and $3\cdot 5 \cdot 4 = 60$.)
:::

:::exercise
Solve the equation $(x - 1)^3 + (2x + 3)^3 = (3x + 2)^3$.

::solution
The equation is equivalent to $(x - 1)^3 + (2x + 3)^3 + (-3x - 2)^3 = 0$. The three bases add up to $(x - 1) + (2x + 3) + (-3x - 2) = 0$, so the equation is equivalent to
$$3(x - 1)(2x + 3)(-3x - 2) = 0 \iff x = 1 \ \text{or}\ x = -\frac32 \ \text{or}\ x = -\frac23.$$
So $S = \left\{1, -\dfrac32, -\dfrac23\right\}$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Prove that $x = \sqrt[3]{45 + 29\sqrt2} + \sqrt[3]{45 - 29\sqrt2}$ is an integer, and find that integer.

::solution
Put $u = \sqrt[3]{45 + 29\sqrt2}$, $v = \sqrt[3]{45 - 29\sqrt2}$. Then $u^3 + v^3 = 90$ and
$$uv = \sqrt[3]{45^2 - 2\cdot 29^2} = \sqrt[3]{2025 - 1682} = \sqrt[3]{343} = 7.$$
So $x^3 = u^3 + v^3 + 3uv(u + v) = 90 + 21x$, that is, $x^3 - 21x - 90 = 0 \iff (x - 6)(x^2 + 6x + 15) = 0$. Since $x^2 + 6x + 15 = (x + 3)^2 + 6 > 0$, we get $x = 6$.

(You can check that $(3 + \sqrt2)^3 = 27 + 27\sqrt2 + 18 + 2\sqrt2 = 45 + 29\sqrt2$.)
:::

:::exercise
Positive real numbers $x, y, z$ satisfy $xy + yz + zx = 5$. Prove that
$$\frac{x}{x^2 + 5} + \frac{y}{y^2 + 5} + \frac{z}{z^2 + 5} = \frac{10}{\sqrt{(x^2 + 5)(y^2 + 5)(z^2 + 5)}}.$$

::solution
By the condition, $x^2 + 5 = x^2 + xy + yz + zx = (x + y)(x + z)$. In the same way, $y^2 + 5 = (y + x)(y + z)$ and $z^2 + 5 = (z + x)(z + y)$. Therefore
$$(x^2 + 5)(y^2 + 5)(z^2 + 5) = \left[(x + y)(y + z)(z + x)\right]^2,$$
and since $x, y, z > 0$, $\sqrt{(x^2 + 5)(y^2 + 5)(z^2 + 5)} = (x + y)(y + z)(z + x)$. The left side equals
$$\frac{x}{(x+y)(x+z)} + \frac{y}{(y+x)(y+z)} + \frac{z}{(z+x)(z+y)} = \frac{x(y + z) + y(z + x) + z(x + y)}{(x+y)(y+z)(z+x)} = \frac{2(xy + yz + zx)}{(x+y)(y+z)(z+x)} = \frac{10}{(x+y)(y+z)(z+x)}.$$
The two sides are equal, as required.
:::

:::exercise
Factorise $a(b - c)^3 + b(c - a)^3 + c(a - b)^3$.

::solution
Call the expression $E$. By the Key ideas, $(b - c)^3 + (c - a)^3 + (a - b)^3 = 3(a - b)(b - c)(c - a)$ (the three bases add up to $0$). We have
$$E - c\left[(b - c)^3 + (c - a)^3 + (a - b)^3\right] = (a - c)(b - c)^3 + (b - c)(c - a)^3 = (a - c)(b - c)\left[(b - c)^2 - (a - c)^2\right].$$
Now $(b - c)^2 - (a - c)^2 = (b - a)(a + b - 2c)$ and $(a - c)(b - a) = (c - a)(a - b)$, so the right side equals $(a - b)(b - c)(c - a)(a + b - 2c)$. Therefore
$$E = 3c(a - b)(b - c)(c - a) + (a - b)(b - c)(c - a)(a + b - 2c) = (a - b)(b - c)(c - a)(a + b + c).$$
(Check with $a = 0, b = 1, c = 2$: $E = 0 + 1\cdot 8 + 2\cdot(-1) = 6$ and $(-1)(-1)(2)(3) = 6$.)
:::

:::exercise
a) Prove that for every positive integer $n$:
$$\sqrt{1 + \frac{1}{n^2} + \frac{1}{(n+1)^2}} = 1 + \frac1n - \frac{1}{n+1}.$$
b) Evaluate $S = \sqrt{1 + \dfrac{1}{1^2} + \dfrac{1}{2^2}} + \sqrt{1 + \dfrac{1}{2^2} + \dfrac{1}{3^2}} + \dots + \sqrt{1 + \dfrac{1}{49^2} + \dfrac{1}{50^2}}$.

::solution
a) The right side is positive. Square it:
$$\left(1 + \frac1n - \frac1{n+1}\right)^2 = 1 + \frac1{n^2} + \frac1{(n+1)^2} + \frac2n - \frac2{n+1} - \frac{2}{n(n+1)}.$$
Since $\dfrac2n - \dfrac2{n+1} = \dfrac{2}{n(n+1)}$, the last three terms cancel, and what remains is exactly the expression under the root on the left side. Both sides are non-negative, so the identity is proved.

b) Use part a) with $n = 1, 2, \dots, 49$:
$$S = 49 + \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac1{49} - \frac1{50}\right) = 49 + 1 - \frac1{50} = \frac{2499}{50}.$$
:::

:::exercise
Real numbers $x, y$ satisfy $\left(x + \sqrt{x^2 + 3}\right)\left(y + \sqrt{y^2 + 3}\right) = 3$. Find the value of $M = x^3 + y^3 - 3(x + y) + 5$.

::solution
Since $\sqrt{x^2 + 3} > \sqrt{x^2} = |x| \ge \pm x$, we have $x + \sqrt{x^2 + 3} > 0$ and $\sqrt{x^2 + 3} - x > 0$. Moreover, $\left(\sqrt{x^2+3} + x\right)\left(\sqrt{x^2+3} - x\right) = 3$. From the condition,
$$y + \sqrt{y^2 + 3} = \frac{3}{x + \sqrt{x^2 + 3}} = \sqrt{x^2 + 3} - x. \tag{1}$$
In the same way (the roles of $x$ and $y$ are the same),
$$x + \sqrt{x^2 + 3} = \sqrt{y^2 + 3} - y. \tag{2}$$
Add (1) and (2): $x + y + \sqrt{x^2+3} + \sqrt{y^2+3} = \sqrt{x^2+3} + \sqrt{y^2+3} - (x + y)$, so $x + y = 0$.

Then $x^3 + y^3 = (x + y)(x^2 - xy + y^2) = 0$, so $M = 0 - 0 + 5 = 5$.
:::
