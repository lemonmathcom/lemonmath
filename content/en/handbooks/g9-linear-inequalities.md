---
title: "Equations reducible to linear and linear inequalities"
slug: equations-reducible-to-linear-and-linear-inequalities-grade-9
grade: 9
chapter: g9-linear-inequalities
description: "Explore equations reducible to linear and linear inequalities with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

Linh can buy the same number of exercise books for 120,000 đồng at one price or 90,000 đồng at another. The difference is 2,000 đồng per book. What does each type cost?

The exercise book problem leads to an equation with the unknown in a denominator, the first type in this guide. From there you move on to inequalities and linear inequalities in one unknown.

## Key ideas

:::theorem Solving an equation in factorised form
$$(ax+b)(cx+d)=0\iff ax+b=0\ \text{ or }\ cx+d=0.$$
Solve the two linear equations and keep **all** the solutions found.
:::

:::definition Values for which the equation is defined
An equation with the unknown in the denominator is **defined** only for the values of the unknown that make **every** denominator non-zero. A value that makes a denominator zero is an **excluded value**: it can never be a solution.
:::

:::theorem The transitive property
If $a<b$ and $b<c$, then $a<c$. (Likewise for $>$, $\le$, $\ge$.)
:::

:::theorem Order and addition
For all numbers $a$, $b$, $c$: if $a<b$, then $a+c<b+c$.
:::

:::theorem Order and multiplication
Suppose $a<b$.
- If $c>0$, then $ac<bc$ (the direction stays the same).
- If $c<0$, then $ac>bc$ (the inequality is **reversed**).
:::

:::definition Linear inequality in one unknown
A **linear inequality in one unknown** $x$ is an inequality of the form
$$ax+b<0,\quad ax+b>0,\quad ax+b\le0\quad\text{or}\quad ax+b\ge0,$$
where $a$, $b$ are known numbers and $a\neq0$.

A number $x_0$ is a **solution** if putting $x=x_0$ gives a true statement.
:::

:::theorem Two rules for transforming
- **Moving a term:** move a term from one side to the other and **change its sign**.
- **Multiplying:** multiply (or divide) both sides by the same non-zero number; keep the direction if the number is **positive**, **reverse** the sign if it is **negative**.
:::

## Worked examples

### Example 1. When clearing a denominator gives an invalid solution

Use this when an equation has the unknown in a denominator, and always check the restrictions at the end.

:::example
Solve the equation $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$.

**Key idea.** When clearing fractions, multiply **every** term by the common denominator.

**How to start**
1. The equation is defined for $x\neq3$.
2. Multiply both sides by $x-3$.
3. Check against the excluded value.

**Solution**

Condition: $x\neq3$.

Writing both sides over the common denominator $x-3$, we have
$$\frac{x+1}{x-3}=\frac{2(x-3)+4}{x-3}.$$

Removing the denominator, we get $x+1=2(x-3)+4$.

So $x+1=2x-2$, so $x=3$.

But $x=3$ makes the original denominator zero, so we must discard it.

So the equation has no solution.

**Answer.** The equation has no solution.
:::

### Example 2. Proving an inequality one step at a time

Properties of inequalities let you compare two expressions without working out their values.

:::example
Prove that if $a>2$, then $3a-1>5$.

**Key idea.** Multiply by a positive number, then add the same number to both sides.

**How to start**
1. Multiply both sides by $3$.
2. Add $-1$ to both sides.

**Solution**

$a>2$.

Multiply both sides by $3$. Since $3>0$, the inequality keeps its direction: $3a>6$.

Adding $-1$ to both sides, we get $3a-1>6-1$, that is $3a-1>5$.

So if $a>2$ then $3a-1>5$, as required.
:::

### Example 3. Removing fractions from an inequality

When you multiply or divide an inequality by a negative number, remember to reverse the sign.

:::example
Solve the inequality $\dfrac{2x-1}{3}\ge\dfrac{x+2}{4}$.

**Key idea.** Multiply both sides by the positive common denominator $12$; the direction stays the same.

**How to start**
1. Multiply both sides by $12$.
2. Expand, move terms, divide by the coefficient of $x$.

**Solution**

Multiplying both sides by $12$ (the common denominator of $3$ and $4$; since $12>0$ the direction stays the same), we get
$$4(2x-1)\ge3(x+2).$$

It follows that
$$\begin{aligned}
8x-4&\ge3x+6\\
8x-3x&\ge6+4\\
5x&\ge10\\
x&\ge2.
\end{aligned}$$

So the solution of the inequality is $x\ge2$.
:::

### Example 4. Solving an equation written as a product

A product equals zero when one of its factors does, so solve each factor in turn.

:::example
Solve the equation $(2x-6)(x+4)=0$.

**Solution**

The product is $0$ when one of the two factors is $0$:

$$2x-6=0\iff x=3;\qquad x+4=0\iff x=-4.$$

So the equation has two solutions, $x=3$ and $x=-4$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Dividing both sides by an expression containing the unknown.**

**Common slip.** Dividing $(x-1)(2x+1)=(x-1)(x+4)$ by $x-1$ gives $x=3$.

**Why?** We lose the solution $x=1$.

**Try this instead.** Move everything to one side and take out the common factor.
:::

:::warning
**Forgetting to reverse when dividing by a negative number.** Wrong: $-4x\ge-12\iff x\ge3$. Why is it wrong? Dividing by $-4<0$ reverses the sign. Right: $x\le3$.
:::

:::warning
**Forgetting to reject excluded values.**

**Common slip.** Saying the equation $x^2/x=0$ has the solution $x=0$. Many students slip here, because the working looks finished.

**Why?** At $x=0$ a denominator is $0$.

**Try this instead.** Reject $x=0$.
:::

:::warning
**Sign errors when expanding brackets.** Wrong: $-2(x-2)=-2x-4$. Why is it wrong? Because $(-2)\cdot(-2)=4$. Right: $-2x+4$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Check a proposed solution in the original equation. If it makes a denominator zero, discard it even if it works in the equation you obtained later.

### Recall

:::exercise Recall
Solve the equation $(x-5)(3x+6)=0$.

::hint
**Key idea.** $A\cdot B=0\iff A=0$ or $B=0$.

**How to start**
1. Set $x-5=0$.
2. Set $3x+6=0$.

::solution
$(x-5)(3x+6)=0$.

A product is $0$ exactly when at least one factor is $0$, so we solve the two equations:

- $x-5=0$, which gives $x=5$;
- $3x+6=0$, that is $3x=-6$, which gives $x=-2$.

So the equation has two solutions, $x=5$ and $x=-2$.

**Answer.** $x=5$ or $x=-2$.
:::

:::exercise Recall
Which of the numbers $-1$, $0$, $3$ are solutions of the inequality $2x+1>0$?

::hint
**Key idea.** $x_0$ is a solution if substituting it gives a true statement.

**How to start**
1. Substitute each number into $2x+1$.
2. Compare with $0$.

::solution
We substitute each number in turn into the inequality $2x+1>0$:

- For $x=-1$, we have $2\cdot(-1)+1=-1$. Since $-1>0$ is false, $x=-1$ is not a solution.
- For $x=0$, we have $2\cdot0+1=1$. Since $1>0$ is true, $x=0$ is a solution.
- For $x=3$, we have $2\cdot3+1=7$. Since $7>0$ is true, $x=3$ is a solution.

So among the three numbers, $0$ and $3$ are solutions of the inequality.
:::

### Understanding

:::exercise Understanding
Write an inequality to describe each of the following situations:

a) The number of students $n$ in a class is at most $45$;
b) The ticket price $p$ (thousand đồng) is at least $50$;
c) The temperature $T$ ($^\circ$C) is below $0$.

::hint
**Key idea.** "at most" is $\le$, "at least" is $\ge$, "below" is $<$.

**How to start**
1. Decide the sign for each phrase.
2. Write the inequality.

::solution
a) "At most $45$" means less than or equal to $45$. We have the inequality $n\le45$.

b) "At least $50$" means greater than or equal to $50$. We have the inequality $p\ge50$.

c) "Below $0$" means less than $0$. We have the inequality $T<0$.

So the inequalities are $n\le45$; $p\ge50$; $T<0$.
:::

:::exercise Understanding
Solve the equation $(2x-1)^2-(x+4)^2=0$.

::hint
**Key idea.** The identity $A^2-B^2=(A-B)(A+B)$.

**How to start**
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

:::exercise Understanding
Given that $-2a+3<-2b+3$, compare $a$ and $b$.

::hint
**Key idea.** Add $-3$ to both sides, then divide by $-2$ (reverse the sign).

**How to start**
1. Remove the $3$ from both sides.
2. Divide by $-2$.

::solution
$-2a+3<-2b+3$.

Adding $-3$ to both sides, we get $-2a<-2b$.

Divide both sides by $-2$. Since $-2<0$, the inequality is reversed, and we get $a>b$.

So $a>b$.

**Answer.** $a>b$.
:::

### Application

:::exercise Application
Solve the equation $\dfrac{2}{x+1}-\dfrac{1}{x-1}=\dfrac{3x-11}{x^2-1}$.

::hint
**Key idea.** $x^2-1=(x-1)(x+1)$ is the common denominator.

**How to start**
1. The equation is defined for $x\neq1$, $x\neq-1$.
2. Multiply both sides by $(x-1)(x+1)$.
3. Solve and check against the excluded values.

::solution
$x^2-1=(x+1)(x-1)$. Condition: $x\neq1$ and $x\neq-1$.

Writing both sides over the common denominator $(x+1)(x-1)$, we have
$$\frac{2(x-1)-(x+1)}{(x+1)(x-1)}=\frac{3x-11}{(x+1)(x-1)}.$$

Removing the denominator, we get $2(x-1)-(x+1)=3x-11$.

So $x-3=3x-11$, that is $2x=8$, so $x=4$.

We see that $x=4$ satisfies the condition.

So the equation has the solution $x=4$.
:::

:::exercise Application
With $120$ thousand đồng, Linh can buy as many type I exercise books as she can buy type II books with $90$ thousand đồng. A type I book costs $2$ thousand đồng more than a type II book. Find the price of a type II book.

::hint
**Key idea.** Number of books $=$ money $\div$ price of one book.

**How to start**
1. Let the price of a type II book be $x$ thousand đồng ($x>0$), so type I costs $x+2$.
2. Form the equation $\dfrac{120}{x+2}=\dfrac{90}{x}$ and solve it.

::solution
Let $x$ (thousand đồng) be the price of one type II notebook ($x>0$).

Then the price of one type I notebook is $x+2$ (thousand đồng).

The number of type I notebooks bought with $120$ thousand đồng is $\dfrac{120}{x+2}$. The number of type II notebooks bought with $90$ thousand đồng is $\dfrac{90}{x}$.

These two numbers are equal, giving the equation
$$\frac{120}{x+2}=\frac{90}{x}.$$

Writing both sides over a common denominator and removing it, we get $120x=90(x+2)$.

So $120x=90x+180$, that is $30x=180$, so $x=6$.

We see that $x=6$ satisfies the condition $x>0$. Check: $120\div8=15$ notebooks and $90\div6=15$ notebooks.

So one type II notebook costs $6$ thousand đồng.
:::

:::exercise Application
Consider the expression $A=\dfrac{x}{x+3}+\dfrac{2}{x-3}-\dfrac{12}{x^2-9}$.

a) Find the values of $x$ for which $A$ is defined.

b) Simplify $A$.

c) Find $x$ such that $A=\dfrac12$.

::hint
**Key idea.** $x^2-9=(x-3)(x+3)$; factorise $x^2-x-6$ by splitting $-x=-3x+2x$.

**How to start**
1. a) Every denominator is non-zero.
2. b) Use the common denominator $(x-3)(x+3)$ and simplify.
3. c) Solve $\dfrac{x+2}{x+3}=\dfrac12$ and check against the excluded values.

::solution
a) $x^2-9=(x-3)(x+3)$. The expression $A$ is defined when the denominators are not $0$, that is $x+3\neq0$ and $x-3\neq0$.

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

So $2(x+2)=x+3$, that is $2x+4=x+3$, so $x=-1$.

We see that $x=-1$ satisfies the condition.

So $A=\dfrac12$ when $x=-1$.

**Answer.** a) $x\neq\pm3$; b) $A=\dfrac{x+2}{x+3}$; c) $x=-1$.
:::

### Challenge

:::exercise Challenge
Prove that $a^2+b^2+2\ge2(a+b)$ for all numbers $a$, $b$. When does equality hold?

::hint
**Key idea.** The square of any number is non-negative.

**How to start**
1. Move everything to the left-hand side.
2. Write the left-hand side as $(a-1)^2+(b-1)^2$.

::solution
Consider the difference of the left-hand side and the right-hand side:
$$\begin{aligned}
a^2+b^2+2-2(a+b)&=a^2+b^2+2-2a-2b\\
&=(a^2-2a+1)+(b^2-2b+1)\\
&=(a-1)^2+(b-1)^2.
\end{aligned}$$

Since $(a-1)^2\ge0$ and $(b-1)^2\ge0$ for all $a$, $b$, we have $(a-1)^2+(b-1)^2\ge0$.

Hence $a^2+b^2+2-2(a+b)\ge0$, that is $a^2+b^2+2\ge2(a+b)$.

Equality holds exactly when $(a-1)^2=0$ and $(b-1)^2=0$, that is $a=1$ and $b=1$.

So $a^2+b^2+2\ge2(a+b)$ for all numbers $a$, $b$; equality holds when $a=b=1$.
:::

:::exercise Challenge
Find all integers $x$ that satisfy both $(x+2)(x-1)-x(x-2)\ge7$ and $(2x+1)/3<(x+3)/2$.

::hint
Simplify each inequality separately. Which integers lie in both solution sets?

::solution
Expanding the first inequality gives $3x-2\ge7$, so $x\ge3$. Multiplying the second by 6 gives $4x+2<3x+9$, so $x<7$. The integers in the overlap are $3,4,5,6$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Equations reducible to linear equations in one unknown](lesson:equations-reducible-to-linear)
- [Inequalities and their properties](lesson:inequalities-and-properties)
- [Linear inequalities in one unknown](lesson:linear-inequalities-one-unknown)

Once the examples feel comfortable, try the [chapter review test](review:g9-linear-inequalities), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
