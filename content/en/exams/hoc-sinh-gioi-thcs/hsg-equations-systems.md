---
title: "Gifted maths: radical equations and systems"
description: "Radical equations, equations of higher degree, symmetric and homogeneous systems for grade 9 competitions, with worked examples and full solutions."
minutes: 120
type: pack
---

Radical equations, equations of higher degree and systems of equations are almost certain to appear in a grade 9 competition. Before you start, you should be fluent with identities, factorising, quadratic equations and Vieta's formulas. Three habits matter all the way through: state the domain, use equivalent steps (or check your answers when a step is not an equivalence), and list all the solutions at the end.

## Key ideas

**1. Radical equations**

- Always state the domain: the expression under a square root is non-negative and every denominator is not $0$. A cube root is defined for every real number.
- The basic equivalences are:
$$\sqrt{A}=B \iff \begin{cases} B\ge 0\\ A=B^2\end{cases};\qquad \sqrt{A}=\sqrt{B}\iff \begin{cases} B\ge 0\\ A=B\end{cases};\qquad \sqrt[3]{A}=B\iff A=B^3.$$
- Squaring both sides is an equivalence only when **both sides are non-negative**. So before squaring, move terms so that each side is a sum of roots (or an expression known to be non-negative). If you square without knowing the signs, you may gain false solutions, and you must check every answer.
- **Using the conjugate:** for $A\ge 0$, $c>0$, $\sqrt{A}-c=\dfrac{A-c^2}{\sqrt{A}+c}$; for $A,B\ge0$, not both $0$, $\sqrt{A}-\sqrt{B}=\dfrac{A-B}{\sqrt{A}+\sqrt{B}}$. The technique: guess a solution $x_0$, write each root as $\sqrt{A}-\sqrt{A(x_0)}$ so that the common factor $x-x_0$ appears, then **prove that the remaining factor has no zero** (usually by estimating it).
- **Substitution:** one new variable ($t=\sqrt{f(x)}$, with $t\ge 0$); two new variables (leading to a homogeneous equation $\alpha a^2+\beta ab+\gamma b^2=0$ or to a system); or a partial substitution (treat the equation as a quadratic in the new variable $t$ with $x$ as a parameter, then use $\Delta$).
- **Estimating:** if $f(x)\le M$ and $g(x)\ge M$ on the domain, then $f(x)=g(x)\iff f(x)=g(x)=M$.

**2. Equations of higher degree**

- Biquadratic equations $ax^4+bx^2+c=0$: put $t=x^2\ge 0$.
- Palindromic quartics $ax^4+bx^3+cx^2+bx+a=0$ ($a\ne0$): $x=0$ is not a solution. Divide both sides by $x^2$ and put $t=x+\dfrac1x$; then $x^2+\dfrac1{x^2}=t^2-2$. **Condition on the new variable:** $|t|\ge 2$, because $t^2-4=\left(x-\dfrac1x\right)^2\ge0$.
- $(x+a)(x+b)(x+c)(x+d)=e$ with $a+b=c+d$: group $(x+a)(x+b)$ and $(x+c)(x+d)$, and put $y=x^2+(a+b)x$.
- $(x+a)(x+b)(x+c)(x+d)=ex^2$ with $ab=cd$: treat $x=0$ separately, then divide both sides by $x^2$ and put $t=x+\dfrac{ab}{x}$.
- $(x+a)^4+(x+b)^4=c$: put $y=x+\dfrac{a+b}{2}$ so that the terms of odd degree cancel.

**3. Systems of equations**

- **Symmetric systems, first kind** (each equation stays the same when $x$ and $y$ are swapped): put $S=x+y$, $P=xy$. Once $S,P$ are known, $x,y$ are the two roots of $t^2-St+P=0$. Real solutions exist if and only if $S^2\ge 4P$ (because $S^2-4P=(x-y)^2$).
- **Symmetric systems, second kind** (swapping $x,y$ turns one equation into the other): subtract the equations to get $(x-y)\cdot g(x,y)=0$, then treat the two cases $x=y$ and $g(x,y)=0$ (in the second case it often helps to add the equations as well).
- **Homogeneous systems** $\begin{cases} f(x,y)=a\\ g(x,y)=b\end{cases}$, where $f,g$ are homogeneous polynomials of the same degree and $a,b$ are non-zero constants: the system is equivalent to $\begin{cases} b f(x,y)-a g(x,y)=0\\ g(x,y)=b\end{cases}$. The first equation is homogeneous: factorise it, or treat $y=0$ and then put $x=ty$.

**4. The conclusion.** Compare every solution with the conditions and check it, especially after steps that are not equivalences. A solution gets full marks only when the solution set is correct and complete.

## Problem types and worked examples

### Type 1: Radical equations — squaring and conjugates

Method: state the domain, and move terms so that both sides are non-negative before you square. If squaring leads to an equation of high degree but you can guess a simple solution, use conjugates, then prove that the remaining factor has no zero.

:::example
Solve the equation $\sqrt{5x-1}-\sqrt{x+2}=\sqrt{2x-3}$.

**Solution.** Domain: $5x-1\ge0,\ x+2\ge0,\ 2x-3\ge0$, that is, $x\ge \dfrac32$.

We do not square at once, because the left side might be negative. Move a term:
$$\sqrt{5x-1}=\sqrt{x+2}+\sqrt{2x-3}.$$
Both sides are non-negative, so squaring gives an equivalent equation:
$$5x-1=x+2+2x-3+2\sqrt{(x+2)(2x-3)}\iff 2x=2\sqrt{(x+2)(2x-3)}\iff x=\sqrt{2x^2+x-6}.$$
For $x\ge\dfrac32$ we have $x>0$, so both sides are non-negative and we can square again:
$$x^2=2x^2+x-6\iff x^2+x-6=0\iff (x-2)(x+3)=0\iff x=2 \text{ or } x=-3.$$
By the condition $x\ge \dfrac32$, reject $x=-3$ and keep $x=2$.

Check: $\sqrt{9}-\sqrt{4}=3-2=1=\sqrt{1}$. Correct.

So the equation has exactly one solution, $x=2$.
:::

:::example
Solve the equation $\sqrt{x+2}+\sqrt{3x-2}=x^2$.

**Solution.** Domain: $x\ge\dfrac23$.

We see that $x=2$ works ($2+2=4$). Rewrite the equation as
$$\left(\sqrt{x+2}-2\right)+\left(\sqrt{3x-2}-2\right)=x^2-4.$$
Since $\sqrt{x+2}+2>0$ and $\sqrt{3x-2}+2>0$, using the conjugates gives
$$\frac{x-2}{\sqrt{x+2}+2}+\frac{3(x-2)}{\sqrt{3x-2}+2}=(x-2)(x+2)$$
$$\iff (x-2)\left[\frac{1}{\sqrt{x+2}+2}+\frac{3}{\sqrt{3x-2}+2}-(x+2)\right]=0.$$
We prove that the bracket is negative for every $x\ge\dfrac23$. Indeed, $\sqrt{x+2}+2>2$, so $\dfrac{1}{\sqrt{x+2}+2}<\dfrac12$; and $\sqrt{3x-2}+2\ge 2$, so $\dfrac{3}{\sqrt{3x-2}+2}\le\dfrac32$. So the sum of the two fractions is less than $2$, while $x+2\ge \dfrac83>2$. Hence the bracket is negative and not $0$.

So $x-2=0\iff x=2$ (which is in the domain). Check: $\sqrt4+\sqrt4=4=2^2$. Correct.

So the equation has exactly one solution, $x=2$.
:::

### Type 2: Radical equations — substitution

Method: look for a relation between the expressions in the equation. For the form $\alpha A+\beta B=\gamma\sqrt{AB}$ (where $A,B$ are the factors of the expression under the root), put $a=\sqrt{A},\ b=\sqrt{B}$ to get a homogeneous quadratic equation in $a,b$.

:::example
Solve the equation $x^2+8=3\sqrt{x^3+8}$.

**Solution.** We have $x^3+8=(x+2)(x^2-2x+4)$ and $x^2-2x+4=(x-1)^2+3>0$, so the domain is $x+2\ge0\iff x\ge -2$.

Put $a=\sqrt{x+2}\ge0$, $b=\sqrt{x^2-2x+4}>0$. Then $\sqrt{x^3+8}=ab$ and
$$b^2+2a^2=x^2-2x+4+2x+4=x^2+8.$$
The equation becomes
$$b^2+2a^2=3ab\iff b^2-3ab+2a^2=0\iff (b-a)(b-2a)=0.$$

- If $b=a$: since $a,b\ge0$, $b=a\iff b^2=a^2\iff x^2-2x+4=x+2\iff x^2-3x+2=0\iff x=1$ or $x=2$.
- If $b=2a$: in the same way, $\iff x^2-2x+4=4(x+2)\iff x^2-6x-4=0\iff x=3\pm\sqrt{13}$.

All these values satisfy $x\ge-2$ (because $3-\sqrt{13}>3-4=-1$). Every step was an equivalence, but we check anyway: for $x=1$, $9=3\cdot3$; for $x=2$, $12=3\cdot4$; for $x=3\pm\sqrt{13}$ we have $x^2=6x+4$, so the left side is $6x+12=6(x+2)$ and the right side is $3ab=3a\cdot2a=6a^2=6(x+2)$. Correct.

So the solution set is $\left\{1,\ 2,\ 3-\sqrt{13},\ 3+\sqrt{13}\right\}$.
:::

### Type 3: Equations of higher degree

Method: recognise the structure (palindromic, a product of four factors that can be paired, a sum of fourth powers) and substitute to lower the degree. Write down the condition on the new variable.

:::example
Solve the equation $2x^4-7x^3+9x^2-7x+2=0$.

**Solution.** This is a palindromic quartic. As $x=0$ is not a solution (the left side is $2$), divide both sides by $x^2$:
$$2\left(x^2+\frac1{x^2}\right)-7\left(x+\frac1x\right)+9=0.$$
Put $t=x+\dfrac1x$ with $|t|\ge2$ (because $t^2-4=\left(x-\dfrac1x\right)^2\ge0$). Then $x^2+\dfrac1{x^2}=t^2-2$ and the equation becomes
$$2(t^2-2)-7t+9=0\iff 2t^2-7t+5=0\iff (t-1)(2t-5)=0\iff t=1 \text{ or } t=\frac52.$$
The value $t=1$ does not satisfy $|t|\ge2$: rejected. For $t=\dfrac52$: $x+\dfrac1x=\dfrac52\iff 2x^2-5x+2=0\iff x=2$ or $x=\dfrac12$.

Check: $x=2$: $32-56+36-14+2=0$; $x=\dfrac12$: $\dfrac18-\dfrac78+\dfrac94-\dfrac72+2=0$. Correct.

So the solution set is $\left\{\dfrac12,\ 2\right\}$.
:::

:::example
Solve the equation $(x+1)(x+2)(x+3)(x+6)=3x^2$.

**Solution.** Group the factors so that the products of the constants are equal: $1\cdot6=2\cdot3=6$.
$$(x+1)(x+6)=x^2+7x+6,\qquad (x+2)(x+3)=x^2+5x+6.$$
For $x=0$ the left side is $36\ne0$, so $x=0$ is not a solution. Divide both sides by $x^2$:
$$\left(x+\frac6x+7\right)\left(x+\frac6x+5\right)=3.$$
Put $t=x+\dfrac6x$. Then $(t+7)(t+5)=3\iff t^2+12t+32=0\iff (t+4)(t+8)=0$.

- $t=-4$: $x^2+4x+6=0$, where a quarter of the discriminant is $\Delta'=4-6<0$, so there is no real solution.
- $t=-8$: $x^2+8x+6=0\iff x=-4\pm\sqrt{10}$.

Check: when $x^2+8x+6=0$, $x^2+7x+6=-x$ and $x^2+5x+6=-3x$, so the left side is $(-x)(-3x)=3x^2$. Correct.

So the solution set is $\left\{-4-\sqrt{10},\ -4+\sqrt{10}\right\}$.
:::

### Type 4: Symmetric systems of the first and second kind

Method: first kind — put $S=x+y$, $P=xy$, solve for $S,P$ and check $S^2\ge4P$. Second kind — subtract the equations to get the factor $x-y$ and treat each case; when needed, add the equations to get one more.

:::example
Solve the system $\begin{cases} x^2+xy+y^2=13\\ x+y+xy=7.\end{cases}$

**Solution.** Put $S=x+y$, $P=xy$. Since $x^2+xy+y^2=S^2-P$, the system becomes
$$\begin{cases} S^2-P=13\\ S+P=7\end{cases}\Rightarrow S^2+S-20=0\iff (S-4)(S+5)=0.$$

- $S=4$, $P=3$: $S^2-4P=4\ge0$, so $x,y$ are the two roots of $t^2-4t+3=0$, that is, $t=1$ or $t=3$. This gives $(x, y)=(1, 3)$ or $(3, 1)$.
- $S=-5$, $P=12$: $S^2-4P=25-48<0$, so there are no real $x,y$.

Check $(1, 3)$: $1+3+9=13$ and $1+3+3=7$. Correct (and the same for $(3, 1)$).

So the system has two solutions, $(x, y)\in\{(1, 3),\ (3, 1)\}$.
:::

:::example
Solve the system $\begin{cases} x^3=2x+y\\ y^3=2y+x.\end{cases}$

**Solution.** The system is equivalent to the one formed by the difference and the sum of the two equations (each equation can be recovered from the sum and the difference):
$$\begin{cases} x^3-y^3=x-y\\ x^3+y^3=3(x+y)\end{cases}\iff\begin{cases} (x-y)(x^2+xy+y^2-1)=0\\ (x+y)(x^2-xy+y^2-3)=0.\end{cases}$$

*Case 1:* $x=y$. The first equation of the original system becomes $x^3=3x\iff x(x^2-3)=0\iff x\in\{0, \sqrt3, -\sqrt3\}$. This gives three solutions, $(0, 0)$, $(\sqrt3, \sqrt3)$, $(-\sqrt3, -\sqrt3)$.

*Case 2:* $x\ne y$, so $x^2+xy+y^2=1$.

- If $x+y=0$, then $y=-x$, and substituting gives $x^2-x^2+x^2=1\iff x=\pm1$. This gives $(1, -1)$ and $(-1, 1)$ (with $x\ne y$).
- If $x+y\ne0$, then $x^2-xy+y^2=3$. Together with $x^2+xy+y^2=1$ this gives $xy=-1$ and $x^2+y^2=2$, so $(x+y)^2=x^2+y^2+2xy=0$, that is, $x+y=0$, a contradiction.

Check $(1, -1)$: $1=2-1$ and $-1=-2+1$. Correct. Check $(\sqrt3, \sqrt3)$: $3\sqrt3=2\sqrt3+\sqrt3$. Correct. The others are checked in the same way.

So the system has five solutions: $(0, 0)$, $(\sqrt3, \sqrt3)$, $(-\sqrt3, -\sqrt3)$, $(1, -1)$, $(-1, 1)$.
:::

### Type 5: Homogeneous systems

Method: eliminate the constants to get one homogeneous equation, factorise it (or put $x=ty$ after treating $y=0$), express $x$ in terms of $y$ and substitute into the other equation.

:::example
Solve the system $\begin{cases} x^2+2xy-y^2=7\\ x^2-xy+2y^2=4.\end{cases}$

**Solution.** Multiply the first equation by $4$ and the second by $7$, then subtract. The system is equivalent to
$$\begin{cases} 4(x^2+2xy-y^2)-7(x^2-xy+2y^2)=0\\ x^2-xy+2y^2=4\end{cases}$$
(from the new system we get back $x^2+2xy-y^2=\frac74\cdot4=7$, so the two systems are equivalent). The first equation is
$$-3x^2+15xy-18y^2=0\iff x^2-5xy+6y^2=0\iff (x-2y)(x-3y)=0.$$

- $x=2y$: $4y^2-2y^2+2y^2=4\iff y^2=1\iff y=\pm1$. This gives $(2, 1)$, $(-2, -1)$.
- $x=3y$: $9y^2-3y^2+2y^2=4\iff y^2=\dfrac12\iff y=\pm\dfrac{\sqrt2}{2}$. This gives $\left(\dfrac{3\sqrt2}{2}, \dfrac{\sqrt2}{2}\right)$, $\left(-\dfrac{3\sqrt2}{2}, -\dfrac{\sqrt2}{2}\right)$.

Check the first equation: when $x=2y$, $4y^2+4y^2-y^2=7y^2=7$; when $x=3y$, $9y^2+6y^2-y^2=14y^2=7$. Correct.

So the system has four solutions: $(2, 1)$, $(-2, -1)$, $\left(\dfrac{3\sqrt2}{2}, \dfrac{\sqrt2}{2}\right)$, $\left(-\dfrac{3\sqrt2}{2}, -\dfrac{\sqrt2}{2}\right)$.
:::

## Common mistakes

:::warning
- Squaring both sides when one side may be negative (for example, squaring $\sqrt{5x-1}-\sqrt{x+2}=\sqrt{2x-3}$ at once) and then not checking, so that false solutions are kept. The rule: either square only when both sides are non-negative, or check every answer.
- Forgetting the condition on the new variable: $t=\sqrt{f(x)}$ needs $t\ge0$; $t=x+\frac1x$ needs $|t|\ge2$; a symmetric system of the first kind needs $S^2\ge4P$. Without these conditions you may count solutions wrongly or write down "solutions" that do not exist.
- Dividing both sides by $x$, $x^2$ or $y$ without treating the case where that expression is $0$, which can lose solutions.
- After using conjugates, writing only "the bracket has no zero" without a proof; or multiplying by a conjugate that may be $0$.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Solve the equation $\sqrt{3x+7}-\sqrt{x+1}=2$.

::solution
Domain: $x\ge-1$. The equation is equivalent to $\sqrt{3x+7}=2+\sqrt{x+1}$. Both sides are non-negative, so square:
$$3x+7=4+x+1+4\sqrt{x+1}\iff 2(x+1)=4\sqrt{x+1}\iff x+1=2\sqrt{x+1}.$$
Put $u=\sqrt{x+1}\ge0$: $u^2=2u\iff u=0$ or $u=2$, that is, $x=-1$ or $x=3$.
Check: $x=-1$: $\sqrt4-0=2$; $x=3$: $\sqrt{16}-\sqrt4=2$. Correct.
Solution set: $\{-1,\ 3\}$.
:::

:::exercise
Solve the equation $4x^4-37x^2+9=0$.

::solution
Put $t=x^2\ge0$: $4t^2-37t+9=0$ has $\Delta=37^2-4\cdot4\cdot9=1225=35^2$, so $t=\dfrac{37+35}{8}=9$ or $t=\dfrac{37-35}{8}=\dfrac14$. Both are non-negative.
$x^2=9\iff x=\pm3$; $x^2=\dfrac14\iff x=\pm\dfrac12$.
Solution set: $\left\{-3,\ -\dfrac12,\ \dfrac12,\ 3\right\}$.
:::

:::exercise
Solve the equation $(x^2-3x)^2-2(x^2-3x)-8=0$.

::solution
Put $t=x^2-3x$: $t^2-2t-8=0\iff (t-4)(t+2)=0$.
- $t=4$: $x^2-3x-4=0\iff x=-1$ or $x=4$.
- $t=-2$: $x^2-3x+2=0\iff x=1$ or $x=2$.

Solution set: $\{-1,\ 1,\ 2,\ 4\}$.
:::

:::exercise
Solve the system $\begin{cases} x+y=7\\ x^3+y^3=133.\end{cases}$

::solution
Put $S=x+y=7$, $P=xy$. We have $x^3+y^3=S^3-3SP=343-21P=133\iff P=10$. Then $S^2-4P=9\ge0$, and $x,y$ are the roots of $t^2-7t+10=0\iff t\in\{2, 5\}$.
Check: $2+5=7$, $8+125=133$.
The solutions are $(2, 5)$ and $(5, 2)$.
:::

:::exercise
Solve the system $\begin{cases} x^2+2=3y\\ y^2+2=3x.\end{cases}$

::solution
From $3y=x^2+2>0$ we get $y>0$; in the same way $x>0$. Subtract the equations:
$$x^2-y^2=3y-3x\iff (x-y)(x+y+3)=0.$$
As $x,y>0$, $x+y+3>0$, so $x=y$. Substitute: $x^2-3x+2=0\iff x=1$ or $x=2$.
Check: $(1, 1)$: $3=3$; $(2, 2)$: $6=6$.
The solutions are $(1, 1)$ and $(2, 2)$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Solve the equation $\sqrt{x+1}+\sqrt{2x+3}=x^2-4$.

::solution
Domain: $x\ge-1$. Then $\sqrt{2x+3}\ge1$, so the left side is positive and $x^2-4>0$; together with $x\ge-1$ this gives $x>2$.
We guess the solution $x=3$. Rewrite the equation:
$$\left(\sqrt{x+1}-2\right)+\left(\sqrt{2x+3}-3\right)=x^2-9$$
$$\iff (x-3)\left[\frac{1}{\sqrt{x+1}+2}+\frac{2}{\sqrt{2x+3}+3}-(x+3)\right]=0.$$
For $x>2$: $\dfrac{1}{\sqrt{x+1}+2}<\dfrac12$, $\dfrac{2}{\sqrt{2x+3}+3}<\dfrac23$, while $x+3>5$, so the bracket is negative. Therefore $x=3$.
Check: $\sqrt4+\sqrt9=5=9-4$. Correct.
The equation has exactly one solution, $x=3$.
:::

:::exercise
Solve the equation $\sqrt[3]{x+6}+\sqrt{3-x}=3$.

::solution
Domain: $x\le3$. Put $a=\sqrt[3]{x+6}$, $b=\sqrt{3-x}\ge0$. We get the system
$$\begin{cases} a+b=3\\ a^3+b^2=9.\end{cases}$$
Substitute $a=3-b$: $(3-b)^3+b^2=9\iff b^3-10b^2+27b-18=0\iff (b-1)(b-3)(b-6)=0$.
- $b=1$: $3-x=1\iff x=2$.
- $b=3$: $3-x=9\iff x=-6$.
- $b=6$: $3-x=36\iff x=-33$.

Check: $x=2$: $\sqrt[3]8+\sqrt1=3$; $x=-6$: $0+\sqrt9=3$; $x=-33$: $\sqrt[3]{-27}+\sqrt{36}=-3+6=3$. Correct.
Solution set: $\{-33,\ -6,\ 2\}$.
:::

:::exercise
Solve the equation $(x+3)^4+(x+5)^4=82$.

::solution
Put $y=x+4$. The equation becomes $(y-1)^4+(y+1)^4=82$. Expanding, $(y-1)^4+(y+1)^4=2y^4+12y^2+2$. Therefore
$$2y^4+12y^2+2=82\iff y^4+6y^2-40=0\iff (y^2-4)(y^2+10)=0\iff y=\pm2.$$
So $x=-2$ or $x=-6$. Check: $x=-2$: $1^4+3^4=82$; $x=-6$: $(-3)^4+(-1)^4=82$. Correct.
Solution set: $\{-6,\ -2\}$.
:::

:::exercise
Solve the system $\begin{cases} x^2+3xy=10\\ xy+y^2=3.\end{cases}$

::solution
Take $3$ times the first equation minus $10$ times the second. The system is equivalent to
$$\begin{cases} 3x^2-xy-10y^2=0\\ xy+y^2=3\end{cases}\iff\begin{cases} (x-2y)(3x+5y)=0\\ xy+y^2=3.\end{cases}$$
- $x=2y$: $3y^2=3\iff y=\pm1$, which gives $(2, 1)$, $(-2, -1)$.
- $x=-\dfrac{5y}{3}$: $-\dfrac{5y^2}{3}+y^2=-\dfrac{2y^2}{3}=3$, which has no solution.

Check $(2, 1)$: $4+6=10$, $2+1=3$. Correct; $(-2, -1)$ is similar.
The solutions are $(2, 1)$ and $(-2, -1)$.
:::

:::exercise
Solve the system $\begin{cases} x+y+\dfrac1x+\dfrac1y=1\\[2mm] x^2+y^2+\dfrac1{x^2}+\dfrac1{y^2}=9.\end{cases}$

::solution
Domain: $x\ne0$, $y\ne0$. Put $u=x+\dfrac1x$, $v=y+\dfrac1y$ with $|u|\ge2$, $|v|\ge2$. Since $x^2+\dfrac1{x^2}=u^2-2$, the system becomes
$$\begin{cases} u+v=1\\ u^2+v^2=13\end{cases}\Rightarrow uv=\frac{(u+v)^2-(u^2+v^2)}{2}=-6.$$
So $u,v$ are the roots of $t^2-t-6=0$, that is, $\{u, v\}=\{3, -2\}$. Both values satisfy $|t|\ge2$.
- $u=3,\ v=-2$: $x^2-3x+1=0\iff x=\dfrac{3\pm\sqrt5}{2}$; $y^2+2y+1=0\iff y=-1$.
- $u=-2,\ v=3$: swapping the roles, $x=-1$, $y=\dfrac{3\pm\sqrt5}{2}$.

Check: when $x+\frac1x=3$ and $y+\frac1y=-2$, the sum is $1$; $x^2+\frac1{x^2}=7$, $y^2+\frac1{y^2}=2$, and the sum is $9$. Correct.
The system has four solutions: $\left(\dfrac{3+\sqrt5}{2}, -1\right)$, $\left(\dfrac{3-\sqrt5}{2}, -1\right)$, $\left(-1, \dfrac{3+\sqrt5}{2}\right)$, $\left(-1, \dfrac{3-\sqrt5}{2}\right)$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Solve the equation $x^2+2x+4=(x+3)\sqrt{x^2+2}$.

::solution
The equation is defined for every $x$. Put $t=\sqrt{x^2+2}>0$. Then $x^2=t^2-2$ and the equation becomes
$$t^2+2x+2=(x+3)t\iff t^2-(x+3)t+2x+2=0.$$
Treat this as a quadratic equation in $t$: $\Delta=(x+3)^2-4(2x+2)=(x-1)^2$, so $t=\dfrac{(x+3)\pm(x-1)}{2}$, that is, $t=2$ or $t=x+1$. (You can check directly that $(t-2)(t-x-1)=t^2-(x+3)t+2x+2$.)
- $t=2$: $x^2+2=4\iff x=\pm\sqrt2$.
- $t=x+1$: we need $x+1\ge0$ and $x^2+2=x^2+2x+1\iff x=\dfrac12$ (which satisfies $x\ge-1$).

Check: $x=\frac12$: the left side is $\frac14+1+4=\frac{21}{4}$ and the right side is $\frac72\cdot\frac32=\frac{21}{4}$. $x=\pm\sqrt2$: the left side is $6\pm2\sqrt2$ and the right side is $(3\pm\sqrt2)\cdot2=6\pm2\sqrt2$. Correct.
Solution set: $\left\{-\sqrt2,\ \dfrac12,\ \sqrt2\right\}$.
:::

:::exercise
Solve the equation $\sqrt{2x-1}+\sqrt{9-2x}=4x^2-20x+29$.

::solution
Domain: $\dfrac12\le x\le\dfrac92$. By the Cauchy–Schwarz inequality,
$$\left(\sqrt{2x-1}+\sqrt{9-2x}\right)^2\le(1^2+1^2)\big[(2x-1)+(9-2x)\big]=16,$$
so the left side is at most $4$, with equality when $2x-1=9-2x\iff x=\dfrac52$. On the other hand, the right side is $(2x-5)^2+4\ge4$, with equality when $x=\dfrac52$.
So the equation holds only when both sides equal $4$, that is, $x=\dfrac52$ (which is in the domain). Check: $\sqrt4+\sqrt4=4$ and $25-50+29=4$.
The equation has exactly one solution, $x=\dfrac52$.
:::

:::exercise
Solve the system $\begin{cases} x^3-y^3=7(x-y)\\ x^2+y^2=x+y+2.\end{cases}$

::solution
The first equation $\iff (x-y)(x^2+xy+y^2-7)=0$.
*Case $x=y$:* the second equation becomes $2x^2=2x+2\iff x^2-x-1=0\iff x=\dfrac{1\pm\sqrt5}{2}$. This gives two solutions, $\left(\dfrac{1+\sqrt5}{2}, \dfrac{1+\sqrt5}{2}\right)$ and $\left(\dfrac{1-\sqrt5}{2}, \dfrac{1-\sqrt5}{2}\right)$.
*Case $x^2+xy+y^2=7$:* put $S=x+y$, $P=xy$. We get the system
$$\begin{cases} S^2-P=7\\ S^2-2P=S+2\end{cases}\Rightarrow P=S^2-7,\ \ S^2-2(S^2-7)=S+2\iff S^2+S-12=0.$$
So $S=3,\ P=2$ (which satisfies $S^2\ge4P$), giving $\{x, y\}=\{1, 2\}$; or $S=-4,\ P=9$ (rejected because $S^2-4P=-20<0$).
Check $(1, 2)$: $1-8=-7=7\cdot(1-2)$, $1+4=5=1+2+2$. Correct; $(2, 1)$ is similar. When $x=y$ the first equation always holds, and the second holds by the way $x$ was found.
The system has four solutions: $\left(\dfrac{1+\sqrt5}{2}, \dfrac{1+\sqrt5}{2}\right)$, $\left(\dfrac{1-\sqrt5}{2}, \dfrac{1-\sqrt5}{2}\right)$, $(1, 2)$, $(2, 1)$.
:::

:::exercise
Solve the system $\begin{cases} x^3+2y^3=x+2y\\ x^2+2y^2=3.\end{cases}$

::solution
By the second equation, $x^2+2y^2=3$. Replace the number $3$ by $x^2+2y^2$ to make the first equation homogeneous. The system is equivalent to
$$\begin{cases} 3(x^3+2y^3)=(x+2y)(x^2+2y^2)\\ x^2+2y^2=3.\end{cases}$$
Expand the first equation: $3x^3+6y^3=x^3+2x^2y+2xy^2+4y^3\iff 2(x^3-x^2y-xy^2+y^3)=0$. And
$$x^3-x^2y-xy^2+y^3=x^2(x-y)-y^2(x-y)=(x-y)^2(x+y).$$
- $x=y$: $3x^2=3\iff x=\pm1$, which gives $(1, 1)$, $(-1, -1)$.
- $x=-y$: $3x^2=3\iff x=\pm1$, which gives $(1, -1)$, $(-1, 1)$.

Check $(1, -1)$: $1-2=-1=1-2$ and $1+2=3$. Correct; the others are similar.
The system has four solutions: $(1, 1)$, $(-1, -1)$, $(1, -1)$, $(-1, 1)$.
:::

:::exercise
Solve the equation $x^2+2x-3=\sqrt{x+5}$.

::solution
Domain: $x\ge-5$. Put $u=x+1$. The equation becomes $u^2-4=\sqrt{u+4}$. Put also $v=\sqrt{u+4}\ge0$. We get a symmetric system of the second kind:
$$\begin{cases} u^2=v+4\\ v^2=u+4\\ v\ge0.\end{cases}$$
(Conversely, each solution of this system gives $v=\sqrt{u+4}$ and $u^2-4=v$, that is, a solution of the equation.) Subtract the equations: $u^2-v^2=v-u\iff (u-v)(u+v+1)=0$.
- $v=u$ (we need $u\ge0$): $u^2-u-4=0\iff u=\dfrac{1\pm\sqrt{17}}{2}$; take $u=\dfrac{1+\sqrt{17}}{2}\ge0$, so $x=u-1=\dfrac{\sqrt{17}-1}{2}$.
- $v=-u-1$ (we need $-u-1\ge0\iff u\le-1$): $u^2=-u-1+4\iff u^2+u-3=0\iff u=\dfrac{-1\pm\sqrt{13}}{2}$; only $u=\dfrac{-1-\sqrt{13}}{2}\le-1$ works, so $x=\dfrac{-3-\sqrt{13}}{2}$. Then $v=-u-1=\dfrac{\sqrt{13}-1}{2}\ge0$ and $v^2=u^2+2u+1=(3-u)+2u+1=u+4$, as needed.

Both values satisfy $x\ge-5$ (because $\frac{-3-\sqrt{13}}{2}>\frac{-3-4}{2}>-5$).
Another check: squaring $u^2-4=\sqrt{u+4}$ (with $u^2\ge4$) gives $u^4-8u^2-u+12=0\iff (u^2-u-4)(u^2+u-3)=0$. Among its four roots, only the two found above satisfy $u^2-4\ge0$ and the original equation.
Solution set: $\left\{\dfrac{-3-\sqrt{13}}{2},\ \dfrac{\sqrt{17}-1}{2}\right\}$.
:::
