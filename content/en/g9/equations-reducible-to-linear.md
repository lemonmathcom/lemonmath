---
title: Equations reducible to linear equations in one unknown
description: Solve equations in factorised form (ax+b)(cx+d)=0 and equations with the unknown in the denominator by reducing them to linear equations.
minutes: 20
---

:::goals
- Solve equations in factorised form $(ax+b)(cx+d)=0$, and get an equation into this form by factorising.
- Find the values of the unknown for which an equation with the unknown in the denominator is defined.
- Solve equations with the unknown in the denominator and reject any value that makes a denominator zero.
:::

An takes a shortcut when solving $x^2=3x$. “Divide both sides by $x$ and we get $x=3$.” Bình thinks An has missed a solution. Try substituting $x=0$ into the original equation. We get $0^2=3\cdot0$, which is true, so $0$ is a solution too. At which step did An lose it?

The equation $x^2=3x$ is not linear. Can we **reduce** it to familiar linear equations without losing any solutions? We will try this with equations in factorised form and equations with the unknown in the denominator.

## Equations in factorised form

### Explore: when is a product equal to $0$?

Look at a few products: $5\cdot0=0$ and $0\cdot(-7)=0$, but $2\cdot3=6\neq0$. In the first two, one factor is zero; in the third, neither is. A product is $0$ only when at least one of its factors is $0$. This is the key to solving an equation whose left-hand side is a product of factors and whose right-hand side is $0$. Vietnamese textbooks call such an equation a *product equation*.

:::theorem Solving an equation in factorised form
$$(ax+b)(cx+d)=0\iff ax+b=0\ \text{ or }\ cx+d=0.$$
Solve the two linear equations and keep **all** the solutions found.
:::

:::example An equation in factorised form
Solve the equation $(2x-6)(x+4)=0$.

**Solution.** The product is $0$ when one of the two factors is $0$:

$$2x-6=0\iff x=3;\qquad x+4=0\iff x=-4.$$

So the equation has two solutions, $x=3$ and $x=-4$.
:::

Not every equation comes in factorised form. When it does not, we move every term to the left-hand side and factorise (as in Grade 8). The next example does this to answer An and Bình.

:::example Answering An and Bình
Solve the equation $x^2=3x$.

**Solution.** Move $3x$ to the left-hand side and take out the common factor $x$:

$$x^2-3x=0\iff x(x-3)=0\iff x=0\ \text{ or }\ x=3.$$

So the equation has two solutions, $x=0$ and $x=3$. An lost the solution $x=0$, because you must not divide both sides by $x$ when $x$ could be $0$.
:::

:::example A common factor on both sides
Solve the equation $(x-1)(2x+1)=(x-1)(x+4)$.

**Solution.** Move the right-hand side to the left and take out the common factor $x-1$:

$$\begin{aligned} (x-1)(2x+1)-(x-1)(x+4)&=0\\ (x-1)(2x+1-x-4)&=0\\ (x-1)(x-3)&=0. \end{aligned}$$

So the equation has two solutions, $x=1$ and $x=3$.
:::

## Equations with the unknown in the denominator

Hoà and Bình set off on their bikes at the same time. In the same length of time, Hoà rides $12$ km and Bình rides $18$ km. Bình is $4$ km/h faster than Hoà. Let Hoà's speed be $x$ (km/h). Time is distance divided by speed, and the two times are equal, so we get the equation
$$\frac{12}{x}=\frac{18}{x+4}.$$
This time the unknown is in the **denominator**. Here we must be careful: a fraction only makes sense when its denominator is not $0$. So before solving, we ask which values of the unknown are allowed.

:::definition Values for which the equation is defined
An equation with the unknown in the denominator is **defined** only for the values of the unknown that make **every** denominator non-zero. A value that makes a denominator zero is an **excluded value**: it can never be a solution.
:::

:::note Steps for solving an equation with the unknown in the denominator
1. Find the values for which the equation is defined (no denominator may be zero).
2. Write both sides over a common denominator, then clear the fractions.
3. Solve the equation you get.
4. Reject any excluded value, then state the solutions.
The first and the last steps are the ones most easily forgotten.
:::

:::example The cycling problem
Solve the equation $\dfrac{12}{x}=\dfrac{18}{x+4}$ and answer the problem.

**Solution.** The equation is defined for $x\neq0$ and $x\neq-4$. Multiply both sides by the common denominator $x(x+4)$:

$$12(x+4)=18x\iff 12x+48=18x\iff 6x=48\iff x=8.$$

The value $x=8$ is not excluded. So Hoà rides at $8$ km/h and Bình at $12$ km/h.
:::

Checking for excluded values is not just a formality. Sometimes the equation we get after clearing fractions gives a value that makes a denominator $0$, and that value must be rejected. The next example shows this.

:::example A value that must be rejected
Solve the equation $\dfrac{x}{x-2}-\dfrac{1}{x}=\dfrac{2}{x(x-2)}$.

**Solution.** The equation is defined for $x\neq0$ and $x\neq2$. Multiply both sides by the common denominator $x(x-2)$:

$$x^2-(x-2)=2\iff x^2-x=0\iff x(x-1)=0\iff x=0\ \text{ or }\ x=1.$$

The value $x=0$ is excluded (it makes a denominator zero), so it is rejected. So the equation has one solution, $x=1$.

**Check.** For $x=1$: the left-hand side is $\dfrac{1}{-1}-1=-2$ and the right-hand side is $\dfrac{2}{1\cdot(-1)}=-2$.
:::

:::graph Excluded values and the solution on a number line
alt: A number line with hollow points at the excluded values 0 and 2, and a filled point at the solution 1
x: -2..4
y: -1..1
segment: (-2, 0) (4, 0)
open: (0, 0) "0" below
open: (2, 0) "2" below
point: (1, 0) "1" above
:::

:::warning Common mistakes
- **Dividing both sides by an expression containing the unknown.** **Incorrect** dividing $(x-1)(2x+1)=(x-1)(x+4)$ by $x-1$ gives $x=3$. **Why?** We lose the solution $x=1$. **Correction** Move everything to one side and take out the common factor.
- **Forgetting to reject excluded values.** **Incorrect** saying the equation in the last example has the solution $x=0$. Many students slip here, because the working looks finished. **Why?** At $x=0$ a denominator is $0$. **Correction** Reject $x=0$.
- **Clearing fractions but not multiplying a term without a denominator.** **Incorrect** from $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$ writing $x+1=2+4$. **Why?** When we multiply both sides by the denominator, the $2$ must also be multiplied by $x-3$. **Correction** $x+1=2(x-3)+4$.
:::

## Key terms

:::terms
- equation in factorised form, A·B = 0 (product equation) | phương trình tích
- factor | thừa số
- factorise | phân tích thành nhân tử
- common factor | nhân tử chung
- equation with the unknown in the denominator | phương trình chứa ẩn ở mẫu
- values for which the equation is defined (excluded values) | điều kiện xác định
- common denominator | mẫu chung
- clear the fractions | khử mẫu
:::

## Summary

- $A\cdot B=0\iff A=0$ or $B=0$. To get a product: move everything to one side and factorise.
- Never divide both sides by an expression containing the unknown.
- Unknown in the denominator: find the excluded values, use a common denominator and clear the fractions, solve, then **reject any excluded value**.
- An equation may have no solution if every value found is rejected.
An divided both sides by the unknown without considering what happens when it is zero. Move all the terms to one side and factorise instead. Setting each factor equal to zero reveals both solutions.

Before dividing by an expression containing the unknown, ask whether it can equal zero. For equations with the unknown in a denominator, identify the excluded values first and check each candidate against them at the end.

## Practice

Try each exercise on your own first. If you get stuck, read the suggested steps, then compare your work with the solution. Where did your approach start to differ?

**A question to start with.** For a product to be zero, what value must at least one factor have?

:::exercise
Solve the equation $(x-5)(3x+6)=0$.

::hint
**What you need:** $A\cdot B=0\iff A=0$ or $B=0$.

**Steps:**
1. Set $x-5=0$.
2. Set $3x+6=0$.

::solution
We have $(x-5)(3x+6)=0$.

A product is $0$ exactly when at least one factor is $0$, so we solve the two equations:

- $x-5=0$, which gives $x=5$;
- $3x+6=0$, that is $3x=-6$, which gives $x=-2$.

So the equation has two solutions, $x=5$ and $x=-2$.

**Answer.** $x=5$ or $x=-2$.
:::

:::exercise
Solve the equation $2x^2+7x=0$.

::hint
**What you need:** take out a common factor to get an equation in factorised form.

**Steps:**
1. Write $2x^2+7x=x(2x+7)$.
2. Solve each linear equation.

::solution
Taking out the common factor $x$ on the left-hand side, we get
$$2x^2+7x=0\iff x(2x+7)=0.$$

We solve the two equations:

- $x=0$;
- $2x+7=0$, that is $2x=-7$, which gives $x=-\dfrac72$.

So the equation has two solutions, $x=0$ and $x=-\dfrac72$.

**Answer.** $x=0$ or $x=-\dfrac72$.
:::

:::exercise
Solve the equation $(2x-1)^2-(x+4)^2=0$.

::hint
**What you need:** the identity $A^2-B^2=(A-B)(A+B)$.

**Steps:**
1. Factorise the left-hand side as the product of $(2x-1)-(x+4)$ and $(2x-1)+(x+4)$.
2. Simplify each factor and solve.

::solution
The left-hand side is a difference of two squares $a^2-b^2=(a-b)(a+b)$ with $a=2x-1$ and $b=x+4$. We have
$$\begin{aligned}
(2x-1)^2-(x+4)^2&=\big[(2x-1)-(x+4)\big]\big[(2x-1)+(x+4)\big]\\
&=(x-5)(3x+3).
\end{aligned}$$

Hence the equation becomes $(x-5)(3x+3)=0$. We solve the two equations:

- $x-5=0$, which gives $x=5$;
- $3x+3=0$, that is $3x=-3$, which gives $x=-1$.

So the equation has two solutions, $x=5$ and $x=-1$.

**Answer.** $x=5$ or $x=-1$.
:::

:::exercise
Solve the equation $\dfrac{3}{x-2}=\dfrac{5}{x+2}$.

::hint
**What you need:** the steps for an equation with the unknown in the denominator.

**Steps:**
1. The equation is defined for $x\neq2$, $x\neq-2$.
2. Multiply both sides by $(x-2)(x+2)$.
3. Solve and check against the excluded values.

::solution
Condition: $x\neq2$ and $x\neq-2$.

Writing both sides over a common denominator and removing it, we get
$$3(x+2)=5(x-2).$$

It follows that $3x+6=5x-10$, that is $2x=16$, so $x=8$.

We see that $x=8$ satisfies the condition.

So the equation has the solution $x=8$.

**Answer.** $x=8$.
:::

:::exercise
Solve the equation $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$.

::hint
**What you need:** when clearing fractions, multiply **every** term by the common denominator.

**Steps:**
1. The equation is defined for $x\neq3$.
2. Multiply both sides by $x-3$.
3. Check against the excluded value.

::solution
Condition: $x\neq3$.

Writing both sides over the common denominator $x-3$, we have
$$\frac{x+1}{x-3}=\frac{2(x-3)+4}{x-3}.$$

Removing the denominator, we get $x+1=2(x-3)+4$.

It follows that $x+1=2x-2$, so $x=3$.

We see that $x=3$ does not satisfy the condition.

So the equation has no solution.

**Answer.** The equation has no solution.
:::

:::exercise
Solve the equation $\dfrac{2}{x+1}-\dfrac{1}{x-1}=\dfrac{3x-11}{x^2-1}$.

::hint
**What you need:** $x^2-1=(x-1)(x+1)$ is the common denominator.

**Steps:**
1. The equation is defined for $x\neq1$, $x\neq-1$.
2. Multiply both sides by $(x-1)(x+1)$.
3. Solve and check against the excluded values.

::solution
We have $x^2-1=(x+1)(x-1)$. Condition: $x\neq1$ and $x\neq-1$.

Writing both sides over the common denominator $(x+1)(x-1)$, we have
$$\frac{2(x-1)-(x+1)}{(x+1)(x-1)}=\frac{3x-11}{(x+1)(x-1)}.$$

Removing the denominator, we get $2(x-1)-(x+1)=3x-11$.

It follows that $x-3=3x-11$, that is $2x=8$, so $x=4$.

We see that $x=4$ satisfies the condition.

So the equation has the solution $x=4$.

**Answer.** $x=4$.
:::

:::exercise
With $120$ thousand đồng, Linh can buy as many type I exercise books as she can buy type II books with $90$ thousand đồng. A type I book costs $2$ thousand đồng more than a type II book. Find the price of a type II book.

::hint
**What you need:** number of books $=$ money $\div$ price of one book.

**Steps:**
1. Let the price of a type II book be $x$ thousand đồng ($x>0$), so type I costs $x+2$.
2. Form the equation $\dfrac{120}{x+2}=\dfrac{90}{x}$ and solve it.

::solution
Let $x$ (thousand đồng) be the price of one type II notebook ($x>0$).

Then the price of one type I notebook is $x+2$ (thousand đồng).

The number of type I notebooks bought with $120$ thousand đồng is $\dfrac{120}{x+2}$. The number of type II notebooks bought with $90$ thousand đồng is $\dfrac{90}{x}$.

These two numbers are equal, so we have the equation
$$\frac{120}{x+2}=\frac{90}{x}.$$

Writing both sides over a common denominator and removing it, we get $120x=90(x+2)$.

It follows that $120x=90x+180$, that is $30x=180$, so $x=6$.

We see that $x=6$ satisfies the condition $x>0$. Check: $120\div8=15$ notebooks and $90\div6=15$ notebooks.

So one type II notebook costs $6$ thousand đồng.

**Answer.** $6$ thousand đồng.
:::

:::exercise
Consider the expression $A=\dfrac{x}{x+3}+\dfrac{2}{x-3}-\dfrac{12}{x^2-9}$.

a) Find the values of $x$ for which $A$ is defined.

b) Simplify $A$.

c) Find $x$ such that $A=\dfrac12$.

::hint
**What you need:** $x^2-9=(x-3)(x+3)$; factorise $x^2-x-6$ by splitting $-x=-3x+2x$.

**Steps:**
1. a) Every denominator is non-zero.
2. b) Use the common denominator $(x-3)(x+3)$ and simplify.
3. c) Solve $\dfrac{x+2}{x+3}=\dfrac12$ and check against the excluded values.

::solution
a) We have $x^2-9=(x-3)(x+3)$. The expression $A$ is defined when the denominators are not $0$, that is $x+3\neq0$ and $x-3\neq0$.

So $A$ is defined for $x\neq3$ and $x\neq-3$.

b) For $x\neq3$ and $x\neq-3$, writing the fractions over the common denominator $(x-3)(x+3)$, we have
$$\begin{aligned}
A&=\frac{x(x-3)+2(x+3)-12}{(x-3)(x+3)}\\
&=\frac{x^2-3x+2x+6-12}{(x-3)(x+3)}\\
&=\frac{x^2-x-6}{(x-3)(x+3)}.
\end{aligned}$$

Factorising the numerator: $x^2-x-6=x^2-3x+2x-6=x(x-3)+2(x-3)=(x-3)(x+2)$. Hence
$$A=\frac{(x-3)(x+2)}{(x-3)(x+3)}=\frac{x+2}{x+3}.$$

So $A=\dfrac{x+2}{x+3}$ for $x\neq3$ and $x\neq-3$.

c) For $x\neq3$ and $x\neq-3$, we have $A=\dfrac12$ when
$$\frac{x+2}{x+3}=\frac12.$$

It follows that $2(x+2)=x+3$, that is $2x+4=x+3$, so $x=-1$.

We see that $x=-1$ satisfies the condition.

So $A=\dfrac12$ when $x=-1$.

**Answer.** a) $x\neq\pm3$; b) $A=\dfrac{x+2}{x+3}$; c) $x=-1$.
:::

:::exercise Challenge
Solve the equation $x^3+2x^2-x-2=0$.

::hint
**What you need:** group terms to find a common factor; an equation in factorised form can have three factors.

**Steps:**
1. Group as $(x^3+2x^2)-(x+2)$.
2. Take out the common factor $x+2$, then use $x^2-1=(x-1)(x+1)$.

::solution
Grouping the terms on the left-hand side and taking out the common factor, we have
$$\begin{aligned}
x^3+2x^2-x-2&=x^2(x+2)-(x+2)\\
&=(x+2)(x^2-1)\\
&=(x+2)(x-1)(x+1).
\end{aligned}$$

Hence the equation becomes $(x+2)(x-1)(x+1)=0$. We solve the three equations:

- $x+2=0$, which gives $x=-2$;
- $x-1=0$, which gives $x=1$;
- $x+1=0$, which gives $x=-1$.

So the equation has three solutions, $x=-2$, $x=1$ and $x=-1$.

**Answer.** $x=-2$, $x=1$ or $x=-1$.
:::

## Mini test

:::warmup
? Fill the gap. $2x-4=0\Rightarrow x=?$
= $2$
? Fill the gap. $(x-1)(x+3)=0\Rightarrow x\in ?$
= $\{1,-3\}$
? Complete the domain restriction. $\frac1{x+5}\Rightarrow x\ne ?$
= $-5$
:::

:::quiz
::mc TH
The solution set of the equation $(x-2)(3x+9)=0$ is
A. $S=\{2, -3\}$.
B. $S=\{-2, 3\}$.
C. $S=\{2, 3\}$.
D. $S=\{2, -9\}$.
::key A
$x-2=0\iff x=2$; $3x+9=0\iff x=-3$. B has both signs wrong; D forgets to divide by $3$.

::mc TH
The equation $\dfrac{x}{x+1}+\dfrac{3}{x-4}=2$ is defined when
A. $x\neq-1$ and $x\neq4$.
B. $x\neq1$ and $x\neq-4$.
C. $x\neq-1$.
D. $x\neq4$.
::key A
Both denominators $x+1$ and $x-4$ must be non-zero. B has the wrong signs; C and D look at only one denominator.

::mc TH
The solution set of the equation $x^2=5x$ is
A. $S=\{5\}$.
B. $S=\{0, 5\}$.
C. $S=\{0\}$.
D. $S=\{0, -5\}$.
::key B
$x(x-5)=0$. Option A is what you get by dividing both sides by $x$ and losing the solution $0$.

::mc VD
The equation $\dfrac{x+1}{x-2}=\dfrac{3}{x-2}$
A. has the solution $x=2$.
B. has the solution $x=-2$.
C. has no solution.
D. has the solution $x=4$.
::key C
Clearing fractions gives $x+1=3$, $x=2$, but $x=2$ makes the denominator $0$, so it is rejected. Option A forgets to reject the excluded value; D moves the $1$ across without changing its sign ($x=3+1$).

::tf TH TH VD TH
Consider the equation $\dfrac{4}{x+1}=\dfrac{3}{x-2}$.
a) The equation is defined for $x\neq-1$ and $x\neq2$.
b) Clearing fractions gives $4(x-2)=3(x+1)$.
c) The equation has the solution $x=-11$.
d) The equation has two solutions.
::key T T F F
a) True. b) True. c) False: $4x-8=3x+3\iff x=11$. d) False: there is only one solution, $x=11$.

::sa TH
Find the sum of the solutions of the equation $(2x-8)(x+7)=0$.
::key -3
The two solutions are $4$ and $-7$, and their sum is $-3$.

::sa VD
Solve the equation $\dfrac{5}{x+2}=\dfrac{3}{x-2}$.
::key 8
Defined for $x\neq\pm2$. $5(x-2)=3(x+2)\iff 2x=16\iff x=8$ (not an excluded value).

::sa VD
Hà cycles $9$ km to her grandparents' village. In the same time her father covers $24$ km by motorbike. The motorbike is $20$ km/h faster than the bicycle. What is Hà's speed, in kilometres per hour?
::key 12
Let Hà's speed be $x$ (km/h, $x>0$). The times are equal, so $\dfrac{9}{x}=\dfrac{24}{x+20}$. Hence $9x+180=24x$ and $x=12$, which satisfies the condition.
:::
