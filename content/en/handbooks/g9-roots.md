---
title: "Square Roots, Cube Roots and Simplifying Radical Expressions"
slug: "square-roots-cube-roots-and-simplifying-radical-expressions"
grade: 9
chapter: "g9-roots"
description: "Work backwards from squares and cubes, simplify surds and check which values make an expression defined. Includes 4 worked examples and 10 practice questions with hints and solutions."
---

## 1. Getting started

A square tile covers 81 square centimetres. How long is one side? A cube holds 125 cubic centimetres. How long is one edge? Square roots and cube roots let you work backwards from an area or a volume to a length.

**Try this.** Evaluate $\sqrt{x^2}$ first for $x=-4$ and then for $x=4$. Why do you get the same result? This is where the absolute value in $\sqrt{x^2}=|x|$ matters.

## 2. Key ideas

### 2.1. Square roots

A square root of a non-negative number $a$ is a number $x$ satisfying $x^2=a$.

When $a>0$, there are two square roots: $\sqrt{a}$ and $-\sqrt{a}$. The non-negative root $\sqrt{a}$ is called the principal square root of $a$.

The number $0$ has only one square root, which is $0$. Negative numbers have no square roots within the real number system.

You should distinguish between the following statements:

- The square roots of $25$ are $5$ and $-5$.
- The principal square root of $25$ is $\sqrt{25}=5$.

By definition, $\sqrt{a}\geq0$ for every $a\geq0$.

### 2.2. Square root expressions and their domains

The expression $\sqrt{A}$ is defined if and only if $A\geq0$.

If a square root appears in the denominator of a fraction, you must also ensure that the denominator is not zero.

For example:

- $\sqrt{x-7}$ is defined when $x\geq7$.
- $\dfrac{1}{\sqrt{x-7}}$ is defined when $x>7$.

When an expression contains several radicals or denominators, its domain is the intersection of all the relevant conditions.

### 2.3. Transforming square root expressions

Commonly used identities include:

- $\sqrt{A^2}=|A|$ for every real number $A$.
- $\sqrt{ab}=\sqrt{a}\sqrt{b}$ when $a,b\geq0$.
- $\sqrt{\dfrac{a}{b}}=\dfrac{\sqrt{a}}{\sqrt{b}}$ when $a\geq0,\ b>0$.
- $\sqrt{A^2B}=|A|\sqrt{B}$ when $B\geq0$.

The absolute value is important because a principal square root cannot be negative.

For example, $\sqrt{(-8)^2}=8$, not $-8$.

To add or subtract like radicals, add or subtract their coefficients:

$a\sqrt{m}+b\sqrt{m}=(a+b)\sqrt{m}$.

### 2.4. Cube roots

The cube root of a real number $a$ is the unique real number $x$ satisfying $x^3=a$. It is written as $\sqrt[3]{a}$.

Unlike square roots, cube roots are defined for every real number.

Their basic properties are:

- $\sqrt[3]{a^3}=a$.
- $\sqrt[3]{ab}=\sqrt[3]{a}\sqrt[3]{b}$.
- $\sqrt[3]{\dfrac{a}{b}}=\dfrac{\sqrt[3]{a}}{\sqrt[3]{b}}$ when $b\ne0$.

For example, $\sqrt[3]{-27}=-3$ because $(-3)^3=-27$.

You do not need to impose a non-negative condition on the expression inside a cube root.

### 2.5. Rationalising denominators

Rationalising a denominator means rewriting a fraction as an equivalent fraction whose denominator no longer contains a radical.

For $a>0$:

$\dfrac{1}{\sqrt{a}}=\dfrac{\sqrt{a}}{a}$.

When a denominator has the form $\sqrt{a}+\sqrt{b}$, you can use its conjugate, $\sqrt{a}-\sqrt{b}$, together with the identity:

$(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$.

Make sure that every denominator, as well as any factor used to multiply both the numerator and denominator, is non-zero.

## 3. Four key problem types

### Type 1. Evaluating square roots and cube roots

Use this whenever you need to work out or estimate square and cube roots before longer manipulations.

**What to look for.** The problem contains perfect squares, perfect cubes or powers inside radical signs.

**Work it through**

1. Identify the type of root.
2. Express the number inside the radical as a suitable square or cube.
3. Pay attention to the sign of the result.
4. Complete the remaining calculations.

:::example Evaluating a mixture of square and cube roots

Evaluate $A=\sqrt{81}-2\sqrt{\dfrac14}+\sqrt[3]{-125}+\sqrt{(-6)^2}$.

$\sqrt{81}=9$.

$\sqrt{\dfrac14}=\dfrac12$.

$\sqrt[3]{-125}=-5$.

$\sqrt{(-6)^2}=|-6|=6$.

Substituting these values into the expression, we obtain:

$A=9-2\cdot\dfrac12-5+6=9$.

Therefore, $A=9$.

Check: $9^2=81$, $(\dfrac12)^2=\dfrac14$ and $(-5)^3=-125$. The root values used in the calculation are correct.

:::

### Type 2. Simplifying sums and differences of radicals

Only like radicals can be added or subtracted, so take factors outside the root first.

**What to look for.** The numbers inside the radicals are different but may contain the same non-square factor.

**Work it through**

1. Factor each number inside a radical.
2. Extract the largest perfect-square factor whenever possible.
3. Group radicals with the same expression inside the radical sign.
4. Add or subtract their coefficients.

:::example Taking square factors out of a root

Simplify $B=2\sqrt{45}-\sqrt{80}+\sqrt{20}$.

Factor the numbers:

$45=9\cdot5$.

$80=16\cdot5$.

$20=4\cdot5$.

$B=2\cdot3\sqrt5-4\sqrt5+2\sqrt5$.

$B=(6-4+2)\sqrt5=4\sqrt5$.

Hence, $B=4\sqrt5$.

Once all the surds have the same square root, you can collect like terms.

:::

### Type 3. Rationalising denominators

Rationalising a denominator tidies an expression, and the difference of two squares is often the key.

**What to look for.** The denominator of a fraction contains a radical or a sum or difference involving radicals.

**Work it through**

1. Check that the denominator is non-zero.
2. Choose an appropriate radical or conjugate.
3. Multiply both the numerator and denominator by the same non-zero expression.
4. Apply an algebraic identity and simplify.

:::example Using a conjugate to rationalise a denominator

Evaluate $C=\dfrac{3}{\sqrt7-2}-\dfrac{3}{\sqrt7+2}$.

Both denominators are non-zero because $\sqrt7>2$.

$(\sqrt7-2)(\sqrt7+2)=7-4=3$.

$\dfrac{3}{\sqrt7-2}=\sqrt7+2$.

Similarly:

$\dfrac{3}{\sqrt7+2}=\sqrt7-2$.

It follows that:

$C=(\sqrt7+2)-(\sqrt7-2)=4$.

As a check, combining the original fractions over a common denominator gives a numerator of $12$ and a denominator of $3$, so the result is again $4$.

:::

### Type 4. Simplifying radical expressions containing variables

When an expression contains a variable, state the conditions first and then simplify.

**What to look for.** A variable appears inside a radical, often together with fractions or algebraic identities.

**Work it through**

1. Determine the domain of the original expression.
2. Identify useful algebraic identities.
3. Factor the numerators and denominators.
4. Simplify while retaining the original domain.
5. Substitute a suitable value to check your result.

:::example Keeping track of restrictions as you simplify

Given $P=\dfrac{x-9}{\sqrt{x}-3}-\sqrt{x}$, determine its domain and simplify it.

The domain restrictions are $x\geq0$ and $x\ne9$.

Under these conditions:

$x-9=(\sqrt{x}-3)(\sqrt{x}+3)$.

$P=\sqrt{x}+3-\sqrt{x}=3$.

Hence, $P=3$ when $x\geq0,\ x\ne9$.

Check at $x=16$:

$P=\dfrac{16-9}{4-3}-4=7-4=3$.

Although the simplified expression is a constant, you must not substitute $x=9$ into the original expression.

:::

## 4. Three common mistakes and how to avoid them

:::warning Mistake 1. Forgetting the absolute value

Writing $\sqrt{x^2}=x$ for every real number $x$ is incorrect.

For instance, when $x=-4$, the left-hand side equals $4$, while the right-hand side equals $-4$.

The correct identity is $\sqrt{x^2}=|x|$.

Check the sign of the expression inside the absolute value before removing the absolute value signs.

:::

:::warning Mistake 2. Splitting the square root of a sum

There is no general identity stating that $\sqrt{a+b}=\sqrt a+\sqrt b$.

For example, $\sqrt{9+16}=5$, whereas $\sqrt9+\sqrt{16}=7$.

Only split radicals using valid identities, and always check the conditions under which those identities apply.

:::

:::warning Mistake 3. Losing the original domain restrictions

When simplifying $\dfrac{x-1}{\sqrt{x}-1}$ to $\sqrt{x}+1$, you might forget to exclude $x=1$.

The original expression is undefined at this value.

To avoid this mistake, write down the domain before performing any transformations and retain it in your final conclusion.

:::

## 5. Practice problems

Try solving each problem independently before reading the hint. Once you have an answer, check it using a definition, substitution or an alternative calculation.

### Level 1. Spot the pattern

:::exercise
Evaluate $\sqrt{49}$, $\sqrt{(-11)^2}$, $\sqrt[3]{-216}$ and $\sqrt[3]{\dfrac{64}{125}}$.
::hint
Look for familiar square and cube numbers inside each root so you can simplify them without a calculator.

::solution
Since $7^2=49$ and $7>0$, we have $\sqrt{49}=7$.

Also, $\sqrt{(-11)^2}=|-11|=11$.

Since $(-6)^3=-216$, we have $\sqrt[3]{-216}=-6$.

Because $(\dfrac45)^3=\dfrac{64}{125}$, we obtain $\sqrt[3]{\dfrac{64}{125}}=\dfrac45$.

The four answers are $7$, $11$, $-6$ and $\dfrac45$, respectively.
:::

:::exercise
Determine the domains of $\sqrt{2x-6}$, $\dfrac1{\sqrt{x+4}}$ and $\sqrt[3]{x-2}$.
::hint
What has to be non-negative? What must also be non-zero? Think about whether either condition applies to the cube root.

::solution
The first expression is defined when $2x-6\geq0$, which gives $x\geq3$.

The second expression is defined when $x+4>0$, which gives $x>-4$.

The third expression is defined for every $x\in\mathbb R$.

Check the boundary values: $x=3$ makes the first square root equal to $0$, so it is included; $x=-4$ makes the second denominator equal to $0$, so it is excluded.
:::

### Level 2. Explain your reasoning

:::exercise
Simplify $M=\sqrt{75}+2\sqrt{12}-\sqrt{108}$.
::hint
Pull out square factors so every surd becomes a multiple of $\sqrt3$, then collect the like terms.

::solution
We have $\sqrt{75}=5\sqrt3$, $\sqrt{12}=2\sqrt3$ and $\sqrt{108}=6\sqrt3$.

$M=(5+4-6)\sqrt3=3\sqrt3$.

Answer: $3\sqrt3$.
:::

:::exercise
Rationalise the denominators of $\dfrac5{\sqrt6+1}$ and $\dfrac{\sqrt3}{\sqrt{15}}$.
::hint
Multiply the numerator and denominator of the first fraction by the conjugate of its denominator.

::solution
For the first fraction:

$\dfrac5{\sqrt6+1}=\dfrac{5(\sqrt6-1)}{6-1}=\sqrt6-1$.

For the second fraction:

$\dfrac{\sqrt3}{\sqrt{15}}=\dfrac1{\sqrt5}=\dfrac{\sqrt5}{5}$.

Check by multiplying each result by its original denominator: $(\sqrt6-1)(\sqrt6+1)=5$ and $\dfrac{\sqrt5}{5}\sqrt{15}=\sqrt3$.

Both results are correct.
:::

:::exercise
Simplify $N=\sqrt{(x-2)^2}+\sqrt{(x+1)^2}$ when $-1\leq x\leq2$.
::hint
Use $\sqrt{u^2}=|u|$. Check the sign of the expression inside each absolute value over the given interval.

::solution
We have $N=|x-2|+|x+1|$.

Under the given conditions, $x-2\leq0$ and $x+1\geq0$.

$N=2-x+x+1=3$.

Hence, $N=3$ throughout the given interval.
:::

### Level 3. Apply the method

:::exercise
Given $Q=\dfrac1{\sqrt{x}+1}+\dfrac{\sqrt{x}}{x-1}$, determine its domain and find the value of $x$ for which $Q=0$.
::hint
Factorise the numerator or denominator using the difference of two squares $x-1=(\sqrt{x}-1)(\sqrt{x}+1)$ before cancelling.

::solution
The domain restrictions are $x\geq0,\ x\ne1$.

Combining the two fractions over a common denominator gives:

$Q=\dfrac{\sqrt{x}-1+\sqrt{x}}{x-1}=\dfrac{2\sqrt{x}-1}{x-1}$.

Since the denominator is non-zero, $Q=0$ is equivalent to $2\sqrt{x}-1=0$.

Thus, $\sqrt{x}=\dfrac12$, giving $x=\dfrac14$.

This value satisfies the domain restrictions.

Checking:

$Q=\dfrac23-\dfrac23=0$.

Therefore, $x=\dfrac14$.
:::

:::exercise
Solve the equation $\sqrt{x+6}=x$.
::hint
Notice that the left-hand side is never negative, so require the right-hand side to be non-negative before squaring.

::solution
For the equation to have a solution, we need $x\geq0$. This also ensures that $x+6\geq0$.

Squaring both non-negative sides gives:

$x+6=x^2$.

Rearranging and factoring:

$(x-3)(x+2)=0$.

Therefore, $x=3$ or $x=-2$.

Reject $x=-2$ because it does not satisfy $x\geq0$.

Check $x=3$: $\sqrt{3+6}=3$.

Hence, the equation has the unique solution $x=3$.
:::

:::exercise
A square plot of land has an area of $98\,\mathrm{m}^2$. Find its side length, perimeter and diagonal length in exact form.
::hint
Find the side length from the square's area first, then apply Pythagoras' theorem to get the diagonal.

::solution
Let the side length be $a$ metres, where $a>0$.

We have $a^2=98$.

Therefore, $a=\sqrt{98}=7\sqrt2$.

The perimeter is $4a=28\sqrt2$ metres.

Let the diagonal length be $d$ metres.

By the Pythagorean theorem:

$d^2=2a^2=196$.

Since $d>0$, we have $d=14$.

Check: $(7\sqrt2)^2=98$ and $14^2=2\cdot98$.

Therefore, the side length is $7\sqrt2$ metres, the perimeter is $28\sqrt2$ metres, and the diagonal length is $14$ metres.
:::

### Level 4. Take on a challenge

:::exercise
Given $T=\dfrac{x-4}{\sqrt{x}+2}+\dfrac3{\sqrt{x}-2}$, find all values of $x$ for which $T=4$.
::hint
Factorise the numerator of the first fraction. Once you’ve simplified it, try the substitution $u=\sqrt{x}-2$.

::solution
The domain restrictions are $x\geq0,\ x\ne4$.

Since $x-4=(\sqrt{x}-2)(\sqrt{x}+2)$, we have:

$T=\sqrt{x}-2+\dfrac3{\sqrt{x}-2}$.

Let $u=\sqrt{x}-2$. Then $u\geq-2$ and $u\ne0$.

The condition $T=4$ becomes:

$u+\dfrac3u=4$.

Multiplying both sides by $u\ne0$ gives:

$u^2-4u+3=0$.

$(u-1)(u-3)=0$.

Therefore, $u=1$ or $u=3$.

Correspondingly, $\sqrt{x}=3$ or $\sqrt{x}=5$, giving $x=9$ or $x=25$.

Both satisfy the domain restrictions.

Substitute them into the original expression:

When $x=9$, we have $T=\dfrac55+\dfrac31=4$.

When $x=25$, we have $T=\dfrac{21}{7}+\dfrac33=4$.

Therefore, $x\in\{9,25\}$.
:::

:::exercise
Find the minimum value of $H=\sqrt{x}+\dfrac4{\sqrt{x}}$ when $x>0$.
::hint
Let $t=\sqrt{x}>0$. Expand $(t-2)^2$ and divide by $t$. How does the result compare with $H$?

::solution
Let $t=\sqrt{x}$, where $t>0$.

$H-4=t+\dfrac4t-4=\dfrac{t^2-4t+4}{t}$.

$H-4=\dfrac{(t-2)^2}{t}\geq0$.

Hence, $H\geq4$ for every $x>0$.

Equality holds when $t=2$, which means $\sqrt{x}=2$ or $x=4$.

Check: when $x=4$, we obtain $H=2+\dfrac42=4$.

Thus, the minimum value of $H$ is $4$, attained at $x=4$.
:::

## 6. Keep learning

Before simplifying a square root, check that the expression under it is non-negative. If a root appears in a denominator, what extra restriction do you need?

Try these topics next.

- Simple radical equations.
- Functions and graphs.
- Quadratic equations in one variable.
- Geometry problems involving the Pythagorean theorem.

Revisit [Simplifying radical expressions](lesson:simplifying-root-expressions), then try the [chapter review test](review:g9-roots). Go back to any questions you missed and try them again without the hints.
