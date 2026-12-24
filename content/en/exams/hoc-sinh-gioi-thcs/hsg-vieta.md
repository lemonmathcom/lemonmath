---
title: "Gifted maths: Vieta's formulas and quadratics"
description: "Vieta's formulas, quadratics with a parameter, signs of roots, integer roots, parabola and line: worked examples and three levels of practice."
minutes: 120
type: pack
---

Quadratic equations with a parameter and Vieta's formulas appear in most entrance exams for upper secondary school in Vietnam, often together with a parabola and a line. In competitions, Vieta's formulas are also used to find integer roots and to prove number properties of sums of powers of the roots. You should know the quadratic formula, the discriminant $\Delta$ (and $\Delta'$ below), the standard identities and how to solve linear inequalities.

## Key ideas

**1. Quadratic equations.** Consider $ax^2+bx+c=0$ with $a\ne0$ and $\Delta=b^2-4ac$. When $b=2b'$, it is quicker to use $\Delta'=b'^2-ac$, which is a quarter of $\Delta$.

- $\Delta>0$: two distinct roots $x_{1,2}=\dfrac{-b\pm\sqrt\Delta}{2a}$; $\Delta=0$: a double root; $\Delta<0$: no real roots.
- "The equation has two roots" means $\Delta\ge0$ (a double root is allowed, with $x_1=x_2$); "two distinct roots" means $\Delta>0$.
- If the coefficient $a$ contains the parameter, treat the case $a=0$ separately (the equation is then linear or degenerate).
- Roots by inspection: if $a+b+c=0$, then $x_1=1$, $x_2=\dfrac ca$; if $a-b+c=0$, then $x_1=-1$, $x_2=-\dfrac ca$.

**2. Vieta's formulas.** If $ax^2+bx+c=0$ ($a\ne0$) has two roots $x_1,x_2$, then
$$S=x_1+x_2=-\frac ba,\qquad P=x_1x_2=\frac ca.$$
*Proof.* For $\Delta\ge0$: $x_1+x_2=\dfrac{-b+\sqrt\Delta-b-\sqrt\Delta}{2a}=-\dfrac ba$ and $x_1x_2=\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$.

*Converse.* If $u+v=S$ and $uv=P$, then $u,v$ are the two roots of $t^2-St+P=0$ (because $(t-u)(t-v)=t^2-St+P$). Two such real numbers exist if and only if $S^2-4P\ge0$.

**3. Symmetric expressions in the roots** (unchanged when $x_1,x_2$ are swapped) can always be written in terms of $S,P$:
$$x_1^2+x_2^2=S^2-2P,\quad x_1^3+x_2^3=S^3-3SP,\quad (x_1-x_2)^2=S^2-4P,\quad \frac1{x_1}+\frac1{x_2}=\frac SP\ (P\ne0).$$
For an expression that is **not symmetric**, **lower the degree**: as $x_1$ is a root, $ax_1^2=-bx_1-c$. Or combine the given condition with $x_1+x_2=S$ to find $x_1,x_2$ in terms of the parameter, then substitute into $x_1x_2=P$.

**4. Signs of the roots.** For $a\ne0$:

- Roots of opposite signs $\iff P<0$ (equivalently $ac<0$; then $\Delta>0$ automatically).
- Roots of the same sign $\iff \Delta\ge0,\ P>0$.
- Both roots positive $\iff \Delta\ge0,\ P>0,\ S>0$; both negative $\iff \Delta\ge0,\ P>0,\ S<0$. (Replace $\Delta\ge0$ by $\Delta>0$ if the question asks for distinct roots.)
- Comparing the roots with a number $\alpha$: put $t=x-\alpha$. For example, $x_1,x_2>\alpha\iff (x_1-\alpha)+(x_2-\alpha)>0$ and $(x_1-\alpha)(x_2-\alpha)>0$ (together with the condition that the roots exist).

**5. A relation between the roots that does not depend on the parameter.** From $S=S(m)$ and $P=P(m)$, express $m$ from one equality and substitute it into the other.

**6. Integer roots.** Use Vieta's formulas to eliminate the parameter. This gives an integer equation in $x_1,x_2$, which can usually be written as a product $(x_1-k)(x_2-k)=n$. Or use the necessary condition that $\Delta$ is a perfect square. At the end, check each value of the parameter.

**7. Parabola and line.** Let $(P): y=ax^2$ ($a\ne0$) and $(d): y=kx+n$. The $x$-coordinates of the intersection points are the roots of
$$ax^2-kx-n=0.\qquad(*)$$
$(d)$ cuts $(P)$ at two distinct points $\iff (*)$ has $\Delta>0$; $(d)$ is tangent to $(P)$ $\iff \Delta=0$; they do not meet $\iff\Delta<0$. The two intersection points lie on opposite sides of the $y$-axis $\iff (*)$ has roots of opposite signs. The $y$-coordinates are $y_i=ax_i^2=kx_i+n$.

## Problem types and worked examples

### Type 1: Expressions in the roots, and building a quadratic equation

Method: check that the equation has roots and write down $S,P$. Then express everything in terms of $S,P$ (symmetric expressions) or lower the degree (expressions that are not symmetric). To build an equation with roots $y_1,y_2$, find $y_1+y_2$ and $y_1y_2$ and use the converse of Vieta's formulas.

:::example
Let $x_1,x_2$ be the roots of $x^2-5x+2=0$. Without solving the equation, find
$$A=x_1^2+x_2^2,\quad B=x_1^3+x_2^3,\quad C=|x_1-x_2|,\quad D=x_1^2+5x_2.$$

**Solution.** $\Delta=25-8=17>0$, so the equation has two distinct roots. By Vieta's formulas, $S=x_1+x_2=5$, $P=x_1x_2=2$.

- $A=S^2-2P=25-4=21$.
- $B=S^3-3SP=125-30=95$.
- $C=\sqrt{(x_1-x_2)^2}=\sqrt{S^2-4P}=\sqrt{17}$.
- $D$ is not symmetric. As $x_1$ is a root, $x_1^2=5x_1-2$, so $D=5x_1-2+5x_2=5S-2=23$.

So $A=21$, $B=95$, $C=\sqrt{17}$, $D=23$.
:::

:::example
Let $x_1,x_2$ be the roots of $x^2-4x+2=0$. Write a quadratic equation whose roots are $y_1=x_1^2-x_2$ and $y_2=x_2^2-x_1$.

**Solution.** $\Delta'=4-2=2>0$, so the equation has two distinct roots with $S=4$, $P=2$. We have
$$y_1+y_2=(x_1^2+x_2^2)-(x_1+x_2)=(S^2-2P)-S=12-4=8,$$
$$y_1y_2=x_1^2x_2^2-(x_1^3+x_2^3)+x_1x_2=P^2-(S^3-3SP)+P=4-40+2=-34.$$
By the converse of Vieta's formulas, $y_1,y_2$ are the roots of
$$y^2-8y-34=0.$$
(This equation has $\Delta'=16+34>0$, which agrees with $y_1,y_2$ being real numbers.)
:::

### Type 2: Finding the parameter from a relation between the roots

Method: (1) find when the equation has roots ($a\ne0$, $\Delta\ge0$ or $\Delta>0$); (2) use Vieta's formulas to turn the relation into an equation in $m$; (3) solve it and **compare with the condition from step (1)**; (4) write the conclusion.

:::example
Find $m$ such that the equation $x^2-2(m+1)x+m^2+3=0$ has two roots $x_1,x_2$ with $x_1^2+x_2^2=22$.

**Solution.** The equation has two roots $\iff\Delta'=(m+1)^2-(m^2+3)=2m-2\ge0\iff m\ge1$.

Then $S=2(m+1)$, $P=m^2+3$ and
$$x_1^2+x_2^2=S^2-2P=4(m+1)^2-2(m^2+3)=2m^2+8m-2.$$
The condition gives $2m^2+8m-2=22\iff m^2+4m-12=0\iff (m-2)(m+6)=0\iff m=2$ or $m=-6$.

Compare with $m\ge1$: reject $m=-6$ (then $\Delta'=-14<0$ and the equation has no real roots) and keep $m=2$.

Check: $m=2$ gives $x^2-6x+7=0$, $x_{1,2}=3\pm\sqrt2$, $x_1^2+x_2^2=2(9+2)=22$. Correct.

So $m=2$.
:::

:::example
Find $m$ such that the equation $x^2-2(m-1)x+m^2-3m=0$ has two roots $x_1,x_2$ with $3x_1-x_2=2$.

**Solution.** The equation has two roots $\iff\Delta'=(m-1)^2-(m^2-3m)=m+1\ge0\iff m\ge-1$.

By Vieta's formulas, $x_1+x_2=2m-2$ and $x_1x_2=m^2-3m$. Together with $3x_1-x_2=2$:
$$\begin{cases} x_1+x_2=2m-2\\ 3x_1-x_2=2\end{cases}\iff \begin{cases} x_1=\dfrac m2\\[1mm] x_2=\dfrac{3m-4}{2}.\end{cases}$$
Substitute into the product:
$$\frac{m(3m-4)}{4}=m^2-3m\iff 3m^2-4m=4m^2-12m\iff m^2-8m=0\iff m=0\ \text{or}\ m=8.$$
Both values satisfy $m\ge-1$. Check:
- $m=0$: $x^2+2x=0$ has roots $0$ and $-2$; with $x_1=0$, $x_2=-2$: $3\cdot0-(-2)=2$. Correct.
- $m=8$: $x^2-14x+40=0$ has roots $4$ and $10$; with $x_1=4$, $x_2=10$: $12-10=2$. Correct.

So $m\in\{0,\ 8\}$.
:::

### Type 3: Signs of the roots

Method: use the conditions on $\Delta$, $P$, $S$ from Key idea 4. Solve each inequality, then take the values that satisfy all of them.

:::example
Consider the equation $x^2-2(m+1)x+m^2-4=0$. Find $m$ such that the equation has
a) roots of opposite signs;
b) two distinct positive roots;
c) two distinct negative roots.

**Solution.** We have $\Delta'=(m+1)^2-(m^2-4)=2m+5$, $S=2(m+1)$, $P=m^2-4$.

a) Roots of opposite signs $\iff P<0\iff m^2<4\iff -2<m<2$.

b) Two distinct positive roots
$$\iff\begin{cases}\Delta'>0\\ P>0\\ S>0\end{cases}\iff\begin{cases} m>-\frac52\\ m>2\ \text{or}\ m<-2\\ m>-1\end{cases}\iff m>2.$$

c) Two distinct negative roots
$$\iff\begin{cases}\Delta'>0\\ P>0\\ S<0\end{cases}\iff\begin{cases} m>-\frac52\\ m>2\ \text{or}\ m<-2\\ m<-1\end{cases}\iff -\frac52<m<-2.$$

Test one value: $m=3$ gives $x^2-8x+5=0$, $S=8>0$, $P=5>0$, $\Delta'=11>0$: two distinct positive roots. $m=-\frac94$ gives $\Delta'=\frac12>0$, $P=\frac{17}{16}>0$, $S=-\frac52<0$: two distinct negative roots.

Answer: a) $-2<m<2$; b) $m>2$; c) $-\dfrac52<m<-2$.
:::

### Type 4: Integer roots of a quadratic with a parameter

Method: use Vieta's formulas to eliminate the parameter and reach an integer equation in product form. List the cases, find the parameter and check.

:::example
Find all values of $m$ for which the equation $x^2-(m+1)x+2m+3=0$ has roots and all its roots are integers.

**Solution.** Suppose the equation has two integer roots $x_1,x_2$ (possibly equal). By Vieta's formulas,
$$x_1+x_2=m+1,\qquad x_1x_2=2m+3.$$
Eliminate $m$: $x_1x_2-2(x_1+x_2)=2m+3-2m-2=1$, so
$$x_1x_2-2x_1-2x_2+4=5\iff (x_1-2)(x_2-2)=5.$$
As $x_1-2$ and $x_2-2$ are integers with product $5$, we have (ignoring order) $\{x_1-2,\,x_2-2\}=\{1, 5\}$ or $\{-1, -5\}$, that is, $\{x_1, x_2\}=\{3, 7\}$ or $\{1, -3\}$.

- $\{3, 7\}$: $m=x_1+x_2-1=9$.
- $\{1, -3\}$: $m=x_1+x_2-1=-3$.

Check: $m=9$: $x^2-10x+21=0$ has roots $3$ and $7$. $m=-3$: $x^2+2x-3=0$ has roots $1$ and $-3$. Correct.

So $m\in\{-3,\ 9\}$.
:::

### Type 5: Parabola and line

Method: write the equation $(*)$ for the $x$-coordinates of the intersection points. Turn the geometric condition (number of points, position relative to the $y$-axis, coordinates, lengths, areas) into a condition on the roots of $(*)$, then use Vieta's formulas.

:::example
Let $(P): y=x^2$ be a parabola and $(d): y=mx+2$ a line.
a) Prove that for every $m$, $(d)$ cuts $(P)$ at two distinct points $A,B$ on opposite sides of the $y$-axis.
b) Let $x_1,x_2$ be the $x$-coordinates of $A,B$. Find $m$ such that $|x_1|+|x_2|=3$.
c) Find $m$ such that the sum of the $y$-coordinates of $A$ and $B$ is $13$.

**Solution.** The equation for the $x$-coordinates is $x^2=mx+2\iff x^2-mx-2=0$. $(1)$

a) In equation $(1)$, $ac=-2<0$, so it always has roots of opposite signs. This means that $(d)$ always cuts $(P)$ at two distinct points on opposite sides of the $y$-axis. By Vieta's formulas, $x_1+x_2=m$, $x_1x_2=-2$.

b) As $x_1,x_2$ have opposite signs, $|x_1|\cdot|x_2|=-x_1x_2$, so
$$(|x_1|+|x_2|)^2=x_1^2+x_2^2-2x_1x_2=(x_1+x_2)^2-4x_1x_2=m^2+8.$$
The condition gives $|x_1|+|x_2|=3\iff m^2+8=9\iff m=\pm1$.
Check: $m=1$: $x^2-x-2=0$ has roots $2,-1$, and $|2|+|-1|=3$; $m=-1$: $x^2+x-2=0$ has roots $1,-2$. Correct.

c) The $y$-coordinates are $y_1=x_1^2$, $y_2=x_2^2$, so $y_1+y_2=x_1^2+x_2^2=m^2+4$. The condition gives $m^2+4=13\iff m=\pm3$. Check $m=3$: $x^2-3x-2=0$, $x_1^2+x_2^2=9+4=13$. Correct; $m=-3$ is similar.

Answer: b) $m=\pm1$; c) $m=\pm3$.
:::

:::example
Let $(P): y=x^2$ be a parabola and $(d): y=2(m+1)x-2m$ a line. Find $m$ such that $(d)$ cuts $(P)$ at two distinct points whose $x$-coordinates $x_1,x_2$ are the lengths of the legs of a right triangle with hypotenuse $2\sqrt3$.

**Solution.** The equation for the $x$-coordinates is $x^2-2(m+1)x+2m=0$. Here $\Delta'=(m+1)^2-2m=m^2+1>0$ for every $m$, so $(d)$ always cuts $(P)$ at two distinct points. By Vieta's formulas, $S=2(m+1)$, $P=2m$.

As $x_1,x_2$ are lengths, $x_1>0$ and $x_2>0$
$$\iff\begin{cases} S>0\\ P>0\end{cases}\iff\begin{cases} m>-1\\ m>0\end{cases}\iff m>0.$$
Any two positive numbers are the legs of some right triangle. By Pythagoras' theorem, the hypotenuse is $2\sqrt3$ if and only if
$$x_1^2+x_2^2=12\iff S^2-2P=12\iff 4(m+1)^2-4m=12\iff m^2+m-2=0\iff m=1\ \text{or}\ m=-2.$$
Compare with $m>0$: only $m=1$ is accepted.

Check: $m=1$: $x^2-4x+2=0$ has roots $2\pm\sqrt2$, both positive, and $(2+\sqrt2)^2+(2-\sqrt2)^2=12=(2\sqrt3)^2$. Correct.

So $m=1$.
:::

## Common mistakes

:::warning
- Using Vieta's formulas and solving for $m$ without comparing with the condition that the roots exist: in Example 3, $m=-6$ leaves the equation with no real roots, so it must be rejected.
- When the coefficient $a$ contains the parameter, forgetting the case $a=0$ (the equation may then have exactly one root), or forgetting $a\ne0$ when using Vieta's formulas.
- Confusing "two roots" ($\Delta\ge0$) with "two distinct roots" ($\Delta>0$); or, for two positive roots, checking only $S>0$, $P>0$ and forgetting $\Delta$.
- With a relation that is not symmetric or that contains absolute values or roots ($|x_1|+|x_2|$, $x_1=x_2^2$, ...), transforming it without looking at the signs of the roots, or without checking which root is called $x_1$ and which is $x_2$.
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Let $x_1,x_2$ be the roots of $x^2-6x+4=0$. Without solving the equation, find $x_1^2+x_2^2$, $\dfrac1{x_1}+\dfrac1{x_2}$ and $(x_1-x_2)^2$.

::solution
$\Delta'=9-4=5>0$; $S=6$, $P=4$.
$x_1^2+x_2^2=S^2-2P=36-8=28$; $\dfrac1{x_1}+\dfrac1{x_2}=\dfrac SP=\dfrac64=\dfrac32$; $(x_1-x_2)^2=S^2-4P=36-16=20$.
:::

:::exercise
Find two numbers $u,v$ in each case:
a) $u+v=11$, $uv=28$; b) $u+v=3$, $uv=-40$; c) $u+v=2$, $uv=5$.

::solution
$u,v$ are the roots of $t^2-St+P=0$ (they exist when $S^2\ge4P$).
a) $t^2-11t+28=0\iff t\in\{4, 7\}$: $(u, v)=(4, 7)$ or $(7, 4)$.
b) $t^2-3t-40=0\iff t\in\{8, -5\}$: $(u, v)=(8, -5)$ or $(-5, 8)$.
c) $S^2-4P=4-20<0$: there are no such real numbers $u,v$.
:::

:::exercise
Consider the equation $x^2-2(m-1)x+m-3=0$.
a) Prove that it has two distinct roots for every $m$.
b) Find a relation between the roots $x_1,x_2$ that does not depend on $m$.

::solution
a) $\Delta'=(m-1)^2-(m-3)=m^2-3m+4=\left(m-\dfrac32\right)^2+\dfrac74>0$ for every $m$.
b) By Vieta's formulas, $x_1+x_2=2m-2$ and $x_1x_2=m-3$. The second equality gives $m=x_1x_2+3$; substituting into the first gives $x_1+x_2=2x_1x_2+4$. So the relation is
$$x_1+x_2-2x_1x_2=4.$$
(Check with $m=3$: $x^2-4x=0$ has roots $0,4$, and $0+4-0=4$. Correct.)
:::

:::exercise
Find $m$ such that the equation $x^2+4x+m-1=0$ has two roots $x_1,x_2$ with $x_1^2+x_2^2=10$.

::solution
There are two roots $\iff\Delta'=4-(m-1)=5-m\ge0\iff m\le5$. Then $S=-4$, $P=m-1$ and
$$x_1^2+x_2^2=16-2(m-1)=18-2m=10\iff m=4\ (\text{which satisfies } m\le5).$$
Check: $x^2+4x+3=0$ has roots $-1,-3$, and $1+9=10$. Answer: $m=4$.
:::

:::exercise
Consider the equation $x^2-2x+m+3=0$. Find $m$ such that the equation has
a) roots of opposite signs;
b) two distinct positive roots.

::solution
a) Opposite signs $\iff P=m+3<0\iff m<-3$.
b) Two distinct positive roots $\iff\Delta'=1-(m+3)=-m-2>0$, $P=m+3>0$, $S=2>0$ $\iff -3<m<-2$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
Find $m$ such that the equation $x^2-(m+3)x+2m+2=0$ has two distinct roots $x_1,x_2$ with $x_1^2+x_2^2=8$.

::solution
$\Delta=(m+3)^2-4(2m+2)=m^2-2m+1=(m-1)^2$. Two distinct roots $\iff m\ne1$.
$x_1^2+x_2^2=(m+3)^2-2(2m+2)=m^2+2m+5$. The condition gives $m^2+2m+5=8\iff m^2+2m-3=0\iff m=1$ or $m=-3$.
Reject $m=1$ (a double root). For $m=-3$: $x^2-4=0$ has roots $\pm2$, and $4+4=8$. Answer: $m=-3$.
:::

:::exercise
Find $m$ such that the equation $x^2-6x+m=0$ has two roots, one of which is the square of the other.

::solution
There are roots $\iff\Delta'=9-m\ge0\iff m\le9$. Let the roots be $x_1,x_2$ with $x_1=x_2^2$. By Vieta's formulas $x_1+x_2=6$, so $x_2^2+x_2-6=0\iff x_2=2$ or $x_2=-3$.
- $x_2=2$, $x_1=4$: $m=x_1x_2=8$.
- $x_2=-3$, $x_1=9$: $m=x_1x_2=-27$.

Both satisfy $m\le9$. Check: $m=8$: $x^2-6x+8=0$ has roots $2,4$ and $4=2^2$; $m=-27$: $x^2-6x-27=0$ has roots $9,-3$ and $9=(-3)^2$. Answer: $m\in\{-27,\ 8\}$.
:::

:::exercise
Consider the equation $x^2-2mx+2m-3=0$. Prove that it always has two distinct roots $x_1,x_2$, and find the minimum value of $A=x_1^2+x_2^2$.

::solution
$\Delta'=m^2-2m+3=(m-1)^2+2>0$ for every $m$. By Vieta's formulas $S=2m$, $P=2m-3$, so
$$A=S^2-2P=4m^2-4m+6=(2m-1)^2+5\ge5.$$
Equality holds when $m=\dfrac12$ (then $x^2-x-2=0$ has roots $2,-1$ and $A=4+1=5$). The minimum value of $A$ is $5$, attained when $m=\dfrac12$.
:::

:::exercise
Let $(P): y=x^2$ be a parabola and $(d): y=2x+m$ a line. Find $m$ such that
a) $(d)$ cuts $(P)$ at two distinct points on opposite sides of the $y$-axis;
b) $(d)$ cuts $(P)$ at two distinct points, both to the right of the $y$-axis;
c) $(d)$ is tangent to $(P)$; in this case find the point of contact.

::solution
The equation for the $x$-coordinates is $x^2-2x-m=0$, with $\Delta'=1+m$, $S=2$, $P=-m$.
a) Roots of opposite signs $\iff -m<0\iff m>0$.
b) Two distinct positive roots $\iff \Delta'>0,\ P>0,\ S>0\iff m>-1,\ m<0\iff -1<m<0$.
c) Tangent $\iff\Delta'=0\iff m=-1$. Then the double root is $x=1$ and the point of contact is $(1, 1)$.
:::

:::exercise
Let $x_1,x_2$ be the roots of $x^2+3x-5=0$. Write a quadratic equation whose roots are $y_1=2x_1-x_2$ and $y_2=2x_2-x_1$.

::solution
$\Delta=9+20=29>0$; $S=-3$, $P=-5$.
$y_1+y_2=x_1+x_2=-3$;
$y_1y_2=4x_1x_2-2x_1^2-2x_2^2+x_1x_2=5P-2(S^2-2P)=9P-2S^2=-45-18=-63$.
The equation is $y^2+3y-63=0$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
Find all integers $m$ for which the equation $x^2-(m+1)x+3m-2=0$ has an integer root.

::solution
Suppose the equation has an integer root $x_1$. The other root $x_2=m+1-x_1$ is also an integer. By Vieta's formulas, $x_1+x_2=m+1$, $x_1x_2=3m-2$. Eliminate $m$ (put $m=x_1+x_2-1$):
$$x_1x_2=3(x_1+x_2)-5\iff x_1x_2-3x_1-3x_2+9=4\iff (x_1-3)(x_2-3)=4.$$
The pairs of integers with product $4$ (ignoring order) are $(1, 4)$, $(2, 2)$, $(-1, -4)$, $(-2, -2)$. They give:
- $\{x_1, x_2\}=\{4, 7\}$: $m=10$;
- $x_1=x_2=5$: $m=9$;
- $\{x_1, x_2\}=\{2, -1\}$: $m=0$;
- $x_1=x_2=1$: $m=1$.

Check: $m=10$: $x^2-11x+28=0$ has roots $4,7$; $m=9$: $x^2-10x+25=0$ has the double root $5$; $m=0$: $x^2-x-2=0$ has roots $-1,2$; $m=1$: $x^2-2x+1=0$ has the double root $1$. Correct.
Answer: $m\in\{0,\ 1,\ 9,\ 10\}$.
:::

:::exercise
Consider the equation $(m-1)x^2-2mx+m+2=0$, where $m$ is a parameter.
a) Find $m$ such that the equation has exactly one root.
b) Find $m$ such that the equation has two distinct roots $x_1,x_2$ with $\dfrac1{x_1}+\dfrac1{x_2}=-2$.

::solution
a) If $m=1$, the equation becomes $-2x+3=0\iff x=\dfrac32$, exactly one root.
If $m\ne1$: $\Delta'=m^2-(m-1)(m+2)=2-m$. The equation has exactly one root (a double root) $\iff\Delta'=0\iff m=2$; then $x^2-4x+4=0$ has the root $x=2$.
So $m\in\{1,\ 2\}$.

b) We need $m\ne1$ and $\Delta'=2-m>0$, that is, $m<2$, $m\ne1$. For the expression to be defined we need $x_1x_2\ne0\iff P=\dfrac{m+2}{m-1}\ne0\iff m\ne-2$. By Vieta's formulas $S=\dfrac{2m}{m-1}$, so
$$\frac1{x_1}+\frac1{x_2}=\frac SP=\frac{2m}{m+2}=-2\iff 2m=-2m-4\iff m=-1.$$
The value $m=-1$ satisfies all the conditions. Check: $-2x^2+2x+1=0$ has $S=1$, $P=-\frac12$, $\frac SP=-2$. Answer: $m=-1$.
:::

:::exercise
Find $m$ such that the equation $x^2-2mx+m+2=0$ has two distinct roots, both greater than $1$.

::solution
Two distinct roots $\iff\Delta'=m^2-m-2=(m+1)(m-2)>0\iff m<-1$ or $m>2$.
The real numbers $x_1-1$ and $x_2-1$ are both positive if and only if their sum and their product are positive:
$$(x_1-1)+(x_2-1)=2m-2>0\iff m>1;$$
$$(x_1-1)(x_2-1)=x_1x_2-(x_1+x_2)+1=(m+2)-2m+1=3-m>0\iff m<3.$$
Together: $2<m<3$. (Check $m=\frac52$: $x^2-5x+\frac92=0$ has roots $\frac{5\pm\sqrt7}{2}\approx1.18$ and $3.82$, both greater than $1$.)
Answer: $2<m<3$.
:::

:::exercise
In the coordinate plane $Oxy$, let $(P): y=\dfrac12x^2$ be a parabola and let $(d)$ be the line through $I(0, 2)$ with gradient $m$.
a) Prove that for every $m$, $(d)$ cuts $(P)$ at two distinct points $A,B$.
b) Prove that triangle $OAB$ has a right angle at $O$.
c) Find $m$ such that the area of triangle $OAB$ is $4\sqrt2$.

::solution
$(d): y=mx+2$. The equation for the $x$-coordinates is $\dfrac12x^2=mx+2\iff x^2-2mx-4=0$. $(1)$

a) In $(1)$, $ac=-4<0$, so it always has roots $x_1,x_2$ of opposite signs: $(d)$ always cuts $(P)$ at two distinct points $A\left(x_1, \frac{x_1^2}{2}\right)$, $B\left(x_2, \frac{x_2^2}{2}\right)$. By Vieta's formulas, $x_1+x_2=2m$, $x_1x_2=-4$.

b) Compute the squares of the lengths:
$$OA^2+OB^2-AB^2=\left(x_1^2+\frac{x_1^4}{4}\right)+\left(x_2^2+\frac{x_2^4}{4}\right)-\left[(x_1-x_2)^2+\frac{(x_1^2-x_2^2)^2}{4}\right]=2x_1x_2+\frac{x_1^2x_2^2}{2}.$$
With $x_1x_2=-4$: $2\cdot(-4)+\dfrac{16}{2}=0$. So $OA^2+OB^2=AB^2$, and by the converse of Pythagoras' theorem, triangle $OAB$ has a right angle at $O$.

c) As $x_1,x_2$ have opposite signs, $A$ and $B$ lie on opposite sides of the $y$-axis, and the segment $AB$ meets the $y$-axis at $I(0, 2)$. The distances from $A$ and $B$ to the $y$-axis are $|x_1|$ and $|x_2|$, so
$$S_{OAB}=S_{OAI}+S_{OBI}=\frac12\cdot OI\cdot|x_1|+\frac12\cdot OI\cdot|x_2|=|x_1|+|x_2|=|x_1-x_2|$$
(because $OI=2$ and $x_1,x_2$ have opposite signs). Now $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=4m^2+16$, so the area is $S_{OAB}=2\sqrt{m^2+4}$.
$S_{OAB}=4\sqrt2\iff\sqrt{m^2+4}=2\sqrt2\iff m^2=4\iff m=\pm2$.
Check $m=2$: $x^2-4x-4=0$ has roots $2\pm2\sqrt2$, and $|x_1-x_2|=4\sqrt2$. Correct; $m=-2$ is similar.
Answer: $m=\pm2$.
:::

:::exercise
Let $x_1,x_2$ be the roots of $x^2-3x+1=0$. For each positive integer $n$, put $S_n=x_1^n+x_2^n$.
a) Prove that $S_{n+2}=3S_{n+1}-S_n$ for every $n\ge1$.
b) Prove that $S_n$ is an integer that is not divisible by $5$, for every positive integer $n$.
c) Find $x_1^5+x_2^5$.

::solution
$\Delta=9-4=5>0$; $x_1+x_2=3$, $x_1x_2=1$.

a) As $x_1$ is a root, $x_1^2=3x_1-1$. Multiply both sides by $x_1^n$: $x_1^{n+2}=3x_1^{n+1}-x_1^n$. In the same way, $x_2^{n+2}=3x_2^{n+1}-x_2^n$. Adding gives $S_{n+2}=3S_{n+1}-S_n$.

b) $S_1=3$ and $S_2=(x_1+x_2)^2-2x_1x_2=7$ are integers. By the relation in part a) and induction, every $S_n$ is an integer.
We prove by induction that $S_n\equiv3\pmod5$ if $n$ is odd and $S_n\equiv2\pmod5$ if $n$ is even. This is true for $n=1,2$. Suppose it is true for $n$ and $n+1$.
- If $n$ is odd: $S_{n+2}=3S_{n+1}-S_n\equiv3\cdot2-3=3\pmod5$, and $n+2$ is odd.
- If $n$ is even: $S_{n+2}\equiv3\cdot3-2=7\equiv2\pmod5$, and $n+2$ is even.

So the statement is true for every $n\ge1$. The remainder of $S_n$ modulo $5$ is always $2$ or $3$, so $S_n$ is not divisible by $5$.

c) $S_3=3\cdot7-3=18$, $S_4=3\cdot18-7=47$, $S_5=3\cdot47-18=123$. So $x_1^5+x_2^5=123$ (and $123\equiv3\pmod5$, which agrees with part b).
:::
