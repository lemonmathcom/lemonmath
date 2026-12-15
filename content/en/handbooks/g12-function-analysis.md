---
title: "Applications of Derivatives in Function Analysis"
slug: "derivative-applications-function-analysis"
grade: 12
chapter: derivative-applications
description: "A free self-study guide to Grade 12 mathematics covering monotonicity, extrema, absolute maximum and minimum values, asymptotes, curve sketching, and optimization using derivatives."
---

## 1. Introduction

A derivative is more than a tool for calculating rates of change. It is also one of the most important tools for understanding the behavior and shape of a function.

By studying derivatives, you can determine where a function increases or decreases, locate local maxima and minima, find absolute maximum and minimum values on a given domain, identify asymptotes, and sketch graphs. Derivatives are also useful in real-life situations, such as finding the dimensions of a box that give it the greatest possible volume.

This guide takes you from essential concepts to practical applications. Each problem type includes recognition clues, a step-by-step method, and a fully worked example.

**Learning objectives**

By the end of this guide, you should be able to:

- Determine intervals of increase and decrease using the sign of the derivative.
- Find critical points and distinguish critical points from extreme values.
- Calculate absolute maximum and minimum values on closed intervals and handle open intervals.
- Identify vertical, horizontal, and oblique asymptotes.
- Follow a systematic procedure to analyze and sketch function graphs.
- Formulate and solve optimization problems using derivatives.

## 2. Key Mathematical Concepts

### 2.1. Monotonicity of a Function

Consider a function $y=f(x)$ defined on an interval.

- If $f'(x)>0$ throughout the interval, the function is increasing.
- If $f'(x)<0$ throughout the interval, the function is decreasing.

To investigate monotonicity:

1. Determine the domain of the function.
2. Calculate its derivative $f'(x)$.
3. Solve $f'(x)=0$ and identify points where the derivative does not exist but the function is still defined.
4. Divide the domain into appropriate intervals.
5. Construct a sign chart for the derivative and state the conclusions.

Remember: A function cannot be analyzed for monotonicity across a point where it is undefined. Also, if the derivative is zero at a point but does not change sign, the function does not necessarily have an extremum there.

### 2.2. Local Extrema

Here we use strict local extrema. A function has a local maximum at $x_0$ if $f(x)<f(x_0)$ for all sufficiently close $x\ne x_0$. For a local minimum the inequality is reversed.

Use the first derivative sign test:

- If $f'$ changes from positive to negative, the function has a local maximum.
- If $f'$ changes from negative to positive, the function has a local minimum.
- If $f'$ does not change sign, the condition $f'(x_0)=0$ alone does not establish an extremum.

Distinguish between:

- An extremum point: the abscissa $x_0$ or the point on the graph $(x_0,f(x_0))$, depending on the question.
- An extreme value: the number $f(x_0)$.

### 2.3. Absolute Maximum and Minimum Values

If a function is continuous on a closed interval $[a,b]$, it always attains both an absolute maximum and an absolute minimum on that interval.

Follow these steps:

1. Calculate $f'(x)$.
2. Find critical points inside $(a,b)$.
3. Evaluate the function at those critical points.
4. Also calculate $f(a)$ and $f(b)$.
5. Compare all the values to determine the absolute maximum and minimum.

For open intervals or half-open intervals, also examine the limits at endpoints that are not included in the domain. A limiting value is not necessarily an attained function value. Therefore, a function may have no absolute maximum or minimum on the interval under consideration.

### 2.4. Asymptotes

**Vertical asymptote:** The line $x=x_0$ is a vertical asymptote if at least one one-sided limit of the function at $x_0$ is $+\infty$ or $-\infty$.

**Horizontal asymptote:** The line $y=L$ is a horizontal asymptote if:

$\lim_{x\to+\infty}f(x)=L$

or

$\lim_{x\to-\infty}f(x)=L$.

The two directions may produce different horizontal asymptotes.

**Oblique asymptote:** A line $y=ax+b$, where $a\ne0$, is an oblique asymptote if:

$\lim_{x\to\pm\infty}[f(x)-(ax+b)]=0$.

For rational functions, polynomial division often reveals the oblique asymptote. Always check limits and simplify common factors before deciding that an excluded point is a vertical asymptote.

### 2.5. Function Analysis and Graph Sketching

A standard function-analysis procedure consists of:

1. Determine the domain.
2. Calculate the derivative and examine its sign.
3. Find intervals of monotonicity and local extrema.
4. Evaluate relevant limits and identify asymptotes.
5. Construct a variation table.
6. Find intersections with the coordinate axes when they exist and are easy to determine.
7. Use the information above to sketch the graph.

A variation table summarizes the essential behavior of a function. Before sketching, check the direction of each arrow, the extreme values, and the limits at domain boundaries.

## 3. Four Essential Problem Types

### Type 1. Investigating Monotonicity and Finding Local Extrema

**How to recognize this type:** The question asks you to determine increasing or decreasing intervals, local maximum points, local minimum points, or extreme values.

**Step-by-step method:**

1. Determine the domain.
2. Calculate and factorize $f'(x)$ whenever possible.
3. Solve $f'(x)=0$.
4. Construct a sign chart on each interval of the domain.
5. Check whether the derivative changes sign around each critical point.
6. Substitute the extremum's abscissa into the original function to find its extreme value.

:::example Monotonicity and extrema of a cubic function

Consider:

$f(x)=x^3-3x^2-9x+1$.

Determine its intervals of monotonicity and its local extrema.

**Solution**

The domain is $\mathbb R$.

Differentiate:

$f'(x)=3x^2-6x-9=3(x+1)(x-3)$.

Solving $f'(x)=0$ gives:

$x=-1 \quad \text{or}\quad x=3$.

Examine the sign:

- For $x<-1$, both factors $(x+1)$ and $(x-3)$ are negative, so $f'(x)>0$.
- For $-1<x<3$, their product is negative, so $f'(x)<0$.
- For $x>3$, both factors are positive, so $f'(x)>0$.

Sign chart:

| Interval | $(-\infty;-1)$ | $(-1;3)$ | $(3;+\infty)$ |
|---|---|---|---|
| $f'(x)$ | $+$ | $-$ | $+$ |
| $f(x)$ | Increasing | Decreasing | Increasing |

At $x=-1$, the derivative changes from positive to negative, so the function has a local maximum:

$f(-1)=-1-3+9+1=6$.

At $x=3$, the derivative changes from negative to positive, so the function has a local minimum:

$f(3)=27-27-27+1=-26$.

**Conclusion:**

- Increasing on $(-\infty;-1)$ and $(3;+\infty)$.
- Decreasing on $(-1;3)$.
- Local maximum at $x=-1$, with maximum value $6$.
- Local minimum at $x=3$, with minimum value $-26$.

:::

### Type 2. Finding Absolute Maximum and Minimum Values

**How to recognize this type:** The question contains phrases such as greatest value, smallest value, maximum, minimum, or asks you to optimize an expression on an interval.

**Step-by-step method:**

1. Identify the exact domain under consideration.
2. Calculate the derivative.
3. Find critical points that belong to the domain.
4. Evaluate the function at all critical points and included endpoints.
5. Compare the results and verify that the values are actually attained.

:::example Finding absolute extrema on a closed interval

Consider:

$f(x)=x+\dfrac{4}{x},\quad x\in[1;4]$.

Find the absolute maximum and minimum values.

**Solution**

Differentiate:

$f'(x)=1-\dfrac{4}{x^2}=\dfrac{x^2-4}{x^2}$.

Solving $f'(x)=0$ gives $x=2$, which belongs to the interval $[1;4]$.

Since $x^2>0$, the sign of the derivative depends on $x^2-4$:

- On $(1;2)$, $f'(x)<0$.
- On $(2;4)$, $f'(x)>0$.

Evaluate the function at the critical point and both endpoints:

$f(1)=1+4=5$.

$f(2)=2+2=4$.

$f(4)=4+1=5$.

Compare the three values: $5,4,5$.

**Conclusion:**

- The absolute minimum is $4$, attained at $x=2$.
- The absolute maximum is $5$, attained at both $x=1$ and $x=4$.

The important lesson is that ignoring the endpoints may still give you the correct minimum while causing you to miss the absolute maximum.

:::

### Type 3. Finding Asymptotes and Analyzing Graphs

**How to recognize this type:** The question asks you to find asymptotes, construct a variation table, analyze a rational function, or sketch a graph.

**Step-by-step method:**

1. Determine the domain, paying attention to values that make the denominator zero.
2. Simplify or perform polynomial division when appropriate.
3. Calculate limits at excluded domain points and at infinity.
4. Identify vertical, horizontal, or oblique asymptotes.
5. Differentiate, construct a sign chart, and find extrema.
6. Identify useful points for sketching the graph.

:::example Analyzing a rational function

Consider:

$f(x)=\dfrac{x^2+1}{x-1}$.

Find its asymptotes, intervals of monotonicity, and local extrema.

**Solution**

The domain is:

$\mathcal D=\mathbb R\setminus\{1\}$.

Using polynomial division:

$f(x)=x+1+\dfrac{2}{x-1}$.

Therefore:

$\lim_{x\to1^-}f(x)=-\infty,\qquad \lim_{x\to1^+}f(x)=+\infty$.

Hence, the vertical asymptote is $x=1$.

Also:

$\lim_{x\to\pm\infty}[f(x)-(x+1)]=0$.

Hence, the oblique asymptote is $y=x+1$.

Next, differentiate:

$f'(x)=1-\dfrac{2}{(x-1)^2}$.

Solving $f'(x)=0$ gives:

$(x-1)^2=2$

$\Rightarrow x=1-\sqrt2\quad \text{or}\quad x=1+\sqrt2$.

The derivative signs are:

- Positive on $(-\infty;1-\sqrt2)$.
- Negative on $(1-\sqrt2;1)$.
- Negative on $(1;1+\sqrt2)$.
- Positive on $(1+\sqrt2;+\infty)$.

Therefore:

- Local maximum at $x=1-\sqrt2$, with value $2-2\sqrt2$.
- Local minimum at $x=1+\sqrt2$, with value $2+2\sqrt2$.

The graph intersects the $y$-axis at $(0;-1)$. Since $x^2+1>0$ for every real $x$, the graph has no intersection with the $x$-axis.

When sketching the graph, draw two separate branches divided by $x=1$, together with the oblique asymptote $y=x+1$. The left branch increases to its local maximum and then decreases toward $-\infty$. The right branch decreases from $+\infty$ to its local minimum and then increases toward $+\infty$.

:::

### Type 4. Solving Optimization Problems Using Derivatives

**How to recognize this type:** The question asks you to find dimensions, production levels, area, volume, profit, or cost under optimal conditions.

**Step-by-step method:**

1. Choose a variable to represent an unknown quantity.
2. Establish the constraints and determine the variable's domain.
3. Express the quantity to be optimized as a function of one variable.
4. Differentiate and find critical points.
5. Examine the derivative's sign and compare with boundary values when the boundaries belong to the domain.
6. State the result with appropriate units and interpret it in context.

:::example Finding the maximum volume of a box

A square piece of cardboard has side length $12$ cm. Four equal squares are cut from its corners, and the sides are folded upward to make an open-top box. Find the size of each cut-out square that maximizes the volume.

**Solution**

Let $x$ cm be the side length of each square cut from the corners.

The constraint is:

$0<x<6$.

After folding:

- Height: $x$.
- Base length: $12-2x$.
- Base width: $12-2x$.

The volume is:

$V(x)=x(12-2x)^2$.

Differentiate:

$V'(x)=(12-2x)(12-6x)$.

Therefore:

$V'(x)=12(6-x)(2-x)$.

On the domain $(0;6)$:

- $V'(x)>0$ when $0<x<2$.
- $V'(x)<0$ when $2<x<6$.

Thus, the volume increases until $x=2$ and decreases afterward.

At $x=2$:

$V(2)=2(12-4)^2=2\cdot64=128$.

As $x$ approaches $0$ or $6$, the volume approaches $0$.

**Conclusion:** Cutting four squares of side length $2$ cm produces the maximum volume of $128$ cm$^3$. The resulting box has a base measuring $8$ cm by $8$ cm and a height of $2$ cm.

:::

## 4. Three Common Mistakes and How to Avoid Them

:::warning Mistake 1. Assuming that a zero derivative always means an extremum

A point satisfying $f'(x)=0$ is not necessarily a local extremum. For example, $f(x)=x^3$ has $f'(0)=0$, but the function continues to increase through $0$.

**How to avoid it:** Always construct a sign chart and check whether the derivative changes sign. Do not simply solve $f'(x)=0$ and immediately state that every solution is an extremum.

:::

:::warning Mistake 2. Ignoring the domain and interval endpoints

A solution of the derivative equation may lie outside the interval under consideration. When finding absolute extrema on a closed interval, ignoring either endpoint may also produce an incorrect answer.

**How to avoid it:** Write the domain before differentiating. Clearly identify all points belonging to the domain and evaluate the function at every endpoint of a closed interval.

:::

:::warning Mistake 3. Confusing an excluded point with a vertical asymptote

A zero denominator does not automatically establish a vertical asymptote. For example, $f(x)=\dfrac{x^2-1}{x-1}$ is undefined at $x=1$, but for $x\ne1$ it simplifies to $f(x)=x+1$. Its limit at $1$ is $2$, so there is no vertical asymptote.

**How to avoid it:** Simplify common factors when possible and examine one-sided limits. Only conclude that a vertical asymptote exists when at least one one-sided limit is infinite.

:::

## 5. Practice Exercises

Each exercise includes a hint and a detailed solution. Try solving the problem independently before reading the explanation.

### Level 1. Recognition

:::exercise
**Single-answer multiple choice**

Consider $f(x)=x^2-4x+1$. On which interval is the function decreasing?

A. $(2;+\infty)$.

B. $(-\infty;2)$.

C. $\mathbb R$.

D. $(0;4)$.
::hint
Calculate $f'(x)$ and examine its sign on either side of the solution of $f'(x)=0$.
::solution
We have:

$f'(x)=2x-4=2(x-2)$.

Therefore:

- $f'(x)<0$ when $x<2$.
- $f'(x)>0$ when $x>2$.

The function is decreasing on $(-\infty;2)$ and increasing on $(2;+\infty)$.

**Answer: B.**
:::

:::exercise
**Short answer**

Given $f(x)=x^3-3x$, find the abscissas of its two local extrema and their corresponding maximum and minimum values.
::hint
Factorize $f'(x)=3(x^2-1)$ and examine its sign.
::solution
We have:

$f'(x)=3(x-1)(x+1)$.

The derivative is positive on $(-\infty;-1)$, negative on $(-1;1)$, and positive on $(1;+\infty)$.

Therefore:

- At $x=-1$, the function has a local maximum with $f(-1)=2$.
- At $x=1$, the function has a local minimum with $f(1)=-2$.

**Answer:** The local maximum occurs at $x=-1$ with value $2$. The local minimum occurs at $x=1$ with value $-2$.
:::

### Level 2. Understanding

:::exercise
**True/False**

Consider $g(x)=x+\dfrac4x$ on the interval $[1;4]$. Determine whether each statement is true or false.

a) $g'(x)=\dfrac{x^2-4}{x^2}$.

b) The function is decreasing on $(1;2)$.

c) The absolute minimum value is $5$.

d) The absolute maximum value is $5$, attained at both $x=1$ and $x=4$.
::hint
Calculate the derivative and compare the three values $g(1)$, $g(2)$, and $g(4)$.
::solution
We have:

$g'(x)=1-\dfrac4{x^2}=\dfrac{x^2-4}{x^2}$.

Since the denominator is positive on $[1;4]$, the derivative is negative when $1<x<2$ and positive when $2<x<4$.

Calculate:

$g(1)=5,\quad g(2)=4,\quad g(4)=5$.

Therefore:

- a) True.
- b) True.
- c) False. The absolute minimum is $4$.
- d) True. The absolute maximum is $5$, attained at both endpoints.

**Answer:** True, True, False, True.
:::

:::exercise
**Single-answer multiple choice**

Consider:

$f(x)=\dfrac{2x^2+1}{x-1}$.

Which line is the oblique asymptote of its graph?

A. $y=2x+1$.

B. $y=2x+2$.

C. $y=2$.

D. $y=x+2$.
::hint
Use polynomial division to divide the numerator by the denominator.
::solution
We obtain:

$\dfrac{2x^2+1}{x-1}=2x+2+\dfrac3{x-1}$.

Since:

$\lim_{x\to\pm\infty}\dfrac3{x-1}=0$,

the oblique asymptote is $y=2x+2$.

**Answer: B.**
:::

:::exercise
**Short answer**

Consider:

$f(x)=\dfrac{x^2-4}{x-1}$.

Find the asymptotes of the graph and the intervals on which the function is increasing.
::hint
Use polynomial division to identify the oblique asymptote. Differentiate and remember that the domain is separated into two intervals by $x=1$.
::solution
The domain is:

$\mathcal D=\mathbb R\setminus\{1\}$.

We have:

$f(x)=x+1-\dfrac3{x-1}$.

Therefore:

$\lim_{x\to1^-}f(x)=+\infty,\qquad \lim_{x\to1^+}f(x)=-\infty$.

The vertical asymptote is $x=1$.

Furthermore:

$\lim_{x\to\pm\infty}[f(x)-(x+1)]=0$.

The oblique asymptote is $y=x+1$.

Differentiate:

$f'(x)=1+\dfrac3{(x-1)^2}>0$.

Thus, the function is increasing on each of the intervals $(-\infty;1)$ and $(1;+\infty)$.

**Answer:** The asymptotes are $x=1$ and $y=x+1$. The function is increasing on the two intervals stated above. Do not combine them into one interval crossing $x=1$.
:::

### Level 3. Application

:::exercise
**Single-answer multiple choice**

Consider the parameter-dependent function:

$f_m(x)=x^3-3mx+1$.

Under which condition does the function have exactly two local extrema?

A. $m\leq0$.

B. $m<0$.

C. $m>0$.

D. Every real value of $m$.
::hint
Calculate $f'_m(x)$ and determine the number of distinct roots of the derivative equation. Do not confuse a repeated root with two distinct extrema.
::solution
We have:

$f'_m(x)=3(x^2-m)$.

For the derivative to have two distinct roots, the equation:

$x^2=m$

must have two distinct solutions.

This happens if and only if $m>0$.

The two roots are $-\sqrt m$ and $\sqrt m$. The derivative changes from positive to negative at the first root and from negative to positive at the second. Therefore, the function has two local extrema.

When $m=0$, the derivative is $3x^2$ and does not change sign through $0$. When $m<0$, the derivative is always positive.

**Answer: C.**
:::

:::exercise
**True/False**

Consider:

$f(x)=\dfrac{x^2}{x-1},\quad x\in[2;4]$.

Determine whether the following statements are true or false.

a) $f'(x)=\dfrac{x(x-2)}{(x-1)^2}$.

b) The function is increasing on $[2;4]$.

c) Its absolute minimum is $4$, attained at $x=2$.

d) Its absolute maximum is $4$, attained at $x=4$.
::hint
Calculate the derivative, then evaluate the function at both endpoints of the interval.
::solution
Differentiate:

$f'(x)=\dfrac{2x(x-1)-x^2}{(x-1)^2} =\dfrac{x(x-2)}{(x-1)^2}$.

On $[2;4]$, we have $f'(x)\geq0$, and the derivative is positive for $x>2$. Therefore, the function is strictly increasing on the given interval.

Evaluate both endpoints:

$f(2)=\dfrac4{1}=4$.

$f(4)=\dfrac{16}{3}$.

Therefore:

- a) True.
- b) True.
- c) True.
- d) False. The absolute maximum is $\dfrac{16}{3}$.

**Answer:** True, True, True, False.
:::

:::exercise
**Short answer – Real-life optimization**

A person has $20$ meters of fencing to build a rectangular garden alongside a straight wall. The wall forms one side of the garden, so only the remaining three sides need fencing.

Find the garden dimensions that maximize its area.
::hint
Let $x$ represent the width perpendicular to the wall. Express the remaining length using the condition that the total fencing is $20$ meters.
::solution
Let $x$ meters be the width and $y$ meters be the length parallel to the wall.

The constraint is:

$2x+y=20$.

Hence:

$y=20-2x,\quad 0<x<10$.

The area is:

$A(x)=x(20-2x)=20x-2x^2$.

Differentiate:

$A'(x)=20-4x$.

Solving $A'(x)=0$ gives $x=5$.

The derivative is positive on $(0;5)$ and negative on $(5;10)$. Therefore, the area reaches its maximum at $x=5$.

Then:

$y=20-2\cdot5=10$.

$A_{\max}=5\cdot10=50$.

**Answer:** The width is $5$ m, the length is $10$ m, and the maximum area is $50$ m$^2$.
:::

### Level 4. Advanced Application

:::exercise
**Short answer – Geometric optimization**

A rectangle has its base on the $x$-axis, and its two upper vertices lie on the parabola $y=12-x^2$. The rectangle is symmetric about the $y$-axis and lies above the $x$-axis.

Find the dimensions and the maximum area of the rectangle.
::hint
Let $x$ be the abscissa of the upper-right vertex. The width is then $2x$, and the height is $12-x^2$. Determine the domain $0<x<\sqrt{12}$.
::solution
For $x>0$, the width and height are:

$w=2x,\qquad h=12-x^2$.

The area is:

$A(x)=2x(12-x^2)=24x-2x^3$.

The domain is:

$0<x<\sqrt{12}$.

Differentiate:

$A'(x)=24-6x^2=6(4-x^2)$.

The derivative is positive when $0<x<2$ and negative when $2<x<\sqrt{12}$.

Therefore, the maximum area occurs at $x=2$.

The dimensions are:

$w=2\cdot2=4$,

$h=12-2^2=8$.

The maximum area is:

$A_{\max}=4\cdot8=32$.

At both domain boundaries, the area approaches $0$. Thus, no boundary value is greater than the value found.

**Answer:** The width is $4$, the height is $8$, and the maximum area is $32$ square units.
:::

:::exercise
**Short answer – A parameter and the signs of extreme values**

Consider:

$f_m(x)=x^3-3x+m$.

Find all values of $m$ for which the local maximum value and the local minimum value have opposite signs.
::hint
First, determine the abscissas of the two extrema. Then express their corresponding values in terms of $m$ and form an inequality requiring their product to be negative.
::solution
Differentiate:

$f'_m(x)=3x^2-3=3(x-1)(x+1)$.

The derivative changes from positive to negative at $x=-1$ and from negative to positive at $x=1$.

The local maximum value is:

$f_m(-1)=-1+3+m=m+2$.

The local minimum value is:

$f_m(1)=1-3+m=m-2$.

The two values have opposite signs if and only if:

$(m+2)(m-2)<0$.

Therefore:

$m^2<4$.

Hence:

$-2<m<2$.

When $m=-2$ or $m=2$, one of the extreme values is zero, so the two values do not have opposite signs.

**Answer:** $m\in(-2;2)$.
:::

## 6. Continue Learning

You have completed this guide to the applications of derivatives in function analysis.

Continue practicing by constructing variation tables for new functions, changing the conditions in optimization problems, and attempting the exercises again without looking at the hints.

Revisit [Monotonicity and extrema](lesson:monotonicity-extrema), then take the [chapter review test](review:derivative-applications). Choose a practice level below and try any missed questions again.
