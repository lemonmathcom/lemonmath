---
title: Curve sketching and asymptotes
description: Extrema from higher derivatives, convexity and inflection points, finding oblique asymptotes (with expansions too), and a full university-style curve sketch.
minutes: 50
---

:::goals
- Classify extrema by the sign of the first derivative, by the second derivative, and by higher derivatives when the first ones vanish.
- Find intervals of convexity and concavity and inflection points, and use convexity to prove inequalities.
- Find all vertical, horizontal and oblique asymptotes, including for functions that are not rational.
- Sketch a function completely and read the meaning of each feature of the graph.
:::

At school you learnt to sketch cubics, even quartics and simple rational functions. Those functions are "well behaved": the extrema jump out of the derivative and the asymptotes can be read off by eye. In first year, exams give functions such as $xe^{1/x}$ or $\sqrt{x^2+x}$, where the oblique asymptote has to be found with limits, and points where the second derivative is $0$ so it tells you nothing yet.

This lesson brings together the tools of the previous lessons (limits, derivatives, Lagrange and Taylor) for one concrete job: understanding the shape of a graph. Once you can read a graph, you will see that the first derivative tells the story of going up or down, the second derivative tells the story of bending up or down, and limits at infinity tell you where the graph is heading.

:::note Where this sits in a syllabus
This matches the section on curve sketching in chapter 1 of Calculus I; at MIT it belongs to 18.01.
:::

## Monotonicity and extrema

From the last lesson we know that on an interval, $f'>0$ means $f$ is increasing and $f'<0$ means $f$ is decreasing. By Fermat's theorem, extrema can only occur at **critical points**, where $f'=0$ or $f'$ does not exist. There are three ways to decide whether a critical point is an extremum.

:::theorem Three tests for extrema
Let $f$ be continuous at $c$.
- **First derivative test.** If $f'$ changes from positive to negative through $c$, then $c$ is a local maximum; from negative to positive, a local minimum.
- **Second derivative test.** If $f'(c)=0$ and $f''(c)>0$, then $c$ is a local minimum; if $f''(c)<0$, a local maximum.
- **Higher derivative test.** If $f'(c)=f''(c)=\dots=f^{(n-1)}(c)=0$ and $f^{(n)}(c)\neq0$, then: for even $n$, $c$ is a minimum when $f^{(n)}(c)>0$ and a maximum when $f^{(n)}(c)<0$; for odd $n$, $c$ is not an extremum.
:::

The higher derivative test comes straight from Taylor's formula: near $c$, $f(x)-f(c)\approx\dfrac{f^{(n)}(c)}{n!}(x-c)^n$. For even $n$, $(x-c)^n\geq0$, so the difference keeps one sign; for odd $n$, it changes sign through $c$. The functions $x^4$ and $x^3$ at $0$ are the models of the two cases.

:::example When the second derivative is $0$
Decide whether $x=0$ is an extremum of $f(x)=e^x+e^{-x}+2\cos x$.

**Solution.** Work out the derivatives and their values at $0$:
$$f'(x)=e^x-e^{-x}-2\sin x,\qquad f'(0)=0,$$
$$f''(x)=e^x+e^{-x}-2\cos x,\qquad f''(0)=0,$$
$$f'''(x)=e^x-e^{-x}+2\sin x,\qquad f'''(0)=0,$$
$$f^{(4)}(x)=e^x+e^{-x}+2\cos x,\qquad f^{(4)}(0)=4>0.$$

The first non-zero derivative has order $4$, which is even, and it is positive.

Therefore $x=0$ is a local minimum of $f$, with $f(0)=4$. The second derivative test cannot answer this question, because $f''(0)=0$.
:::

## Convexity, concavity and inflection points

:::definition Convex, concave and inflection points
Let $f$ have a second derivative on an interval $I$.
- If $f''>0$ on $I$, we say $f$ is **convex** (concave up) on $I$: the graph bends upwards like the inside of a bowl and lies above every tangent.
- If $f''<0$ on $I$, we say $f$ is **concave** (concave down) on $I$: the graph bends downwards and lies below every tangent.
- A point on the graph where $f''$ changes sign is called a **point of inflection**.
:::

Some books, including many older Vietnamese school textbooks, use the Vietnamese words for these two ideas the opposite way round. The safest habit is to recognise them by shape and to say whether $f''$ is positive or negative.

Convexity is a neat tool for proving inequalities: if $f$ is convex then $f(x)\geq f(x_0)+f'(x_0)(x-x_0)$ for every $x$, meaning the graph always lies above the tangent.

:::example The inflection point of a familiar curve
Find the intervals of convexity and concavity and the inflection point of $y=xe^{-x}$.

**Solution.** We have $y'=e^{-x}-xe^{-x}=(1-x)e^{-x}$ and
$$y''=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}.$$
Since $e^{-x}>0$, the sign of $y''$ is the sign of $x-2$: $y''<0$ for $x<2$ and $y''>0$ for $x>2$.

Therefore the function is concave on $(-\infty, 2)$, convex on $(2,+\infty)$, and has an inflection point at $\left(2,\dfrac{2}{e^2}\right)$. A graph of this shape is often used as a rough model of the level of a medicine in the blood after a dose: it rises quickly, peaks at $x=1$, then falls; the inflection point is where the fall starts to slow down.
:::

## Asymptotes

:::definition Three kinds of asymptote
- The line $x=a$ is a **vertical asymptote** if $f(x)\to\pm\infty$ as $x\to a^+$ or $x\to a^-$.
- The line $y=b$ is a **horizontal asymptote** if $f(x)\to b$ as $x\to+\infty$ or $x\to-\infty$.
- The line $y=ax+b$ with $a\neq0$ is an **oblique asymptote** if $f(x)-(ax+b)\to0$ as $x\to+\infty$ or $x\to-\infty$. Then
$$a=\lim\frac{f(x)}{x},\qquad b=\lim\left(f(x)-ax\right).$$
:::

You must treat $+\infty$ and $-\infty$ separately, because a function can have different asymptotes on the two sides. For functions with roots or exponentials, a Taylor expansion often gives $a$ and $b$ faster than computing two limits.

:::example Different oblique asymptotes on each side
Find the oblique asymptotes of $y=\sqrt{x^2+x}$.

**Solution.** The function is defined for $x\leq-1$ or $x\geq0$. For large $|x|$, write
$$\sqrt{x^2+x}=|x|\sqrt{1+\frac1x}=|x|\left(1+\frac{1}{2x}+o\left(\frac1x\right)\right).$$

As $x\to+\infty$, $|x|=x$, so $y=x+\dfrac12+o(1)$; the oblique asymptote is $y=x+\dfrac12$.

As $x\to-\infty$, $|x|=-x$, so $y=-x-\dfrac12+o(1)$; the oblique asymptote is $y=-x-\dfrac12$.

Therefore the graph has two oblique asymptotes: $y=x+\dfrac12$ to the right and $y=-x-\dfrac12$ to the left. If you forget the absolute value, you will find only one of them.
:::

## The steps of a curve sketch

A full sketch goes through the following steps. Not every function needs all of them, but this order stops you missing anything.

1. Domain, symmetry (odd or even), periodicity if any.
2. Limits at the ends of the domain, and asymptotes.
3. First derivative: intervals of monotonicity and extrema.
4. Second derivative: convexity, concavity and inflection points.
5. A table of variations, a few special points, then the sketch.

:::example Sketching a rational function with an oblique asymptote
Sketch the graph of $y=\dfrac{x^2}{x-1}$.

**Solution.** Domain: $x\neq1$.

Asymptotes: as $x\to1^+$, $y\to+\infty$, and as $x\to1^-$, $y\to-\infty$, so $x=1$ is a vertical asymptote. Polynomial division gives $y=x+1+\dfrac{1}{x-1}$, and $\dfrac{1}{x-1}\to0$ as $x\to\pm\infty$, so $y=x+1$ is an oblique asymptote on both sides.

First derivative: $y'=1-\dfrac{1}{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$. The function increases on $(-\infty, 0)$ and $(2,+\infty)$ and decreases on $(0, 1)$ and $(1, 2)$. There is a local maximum at $x=0$ with $y=0$, and a local minimum at $x=2$ with $y=4$.

Second derivative: $y''=\dfrac{2}{(x-1)^3}$, negative for $x<1$ and positive for $x>1$. The graph is concave to the left of the vertical asymptote and convex to the right, with no inflection point because $x=1$ is not in the domain.

Therefore the graph has two branches, one on each side of the vertical asymptote $x=1$, both approaching the oblique asymptote $y=x+1$, as in the figure below. The local maximum $0$ is smaller than the local minimum $4$, which can only happen because the two points are on different branches.
:::

:::graph The graph of $y=\dfrac{x^2}{x-1}$ with vertical asymptote $x=1$ and oblique asymptote $y=x+1$
alt: Two branches of the graph on either side of the vertical line x equals 1; the left branch has its peak at the origin and the right branch has its lowest point at (2, 4); both branches approach the slanted line y equals x plus 1
x: -4..6
y: -8..10
plot: x^2/(x-1) ; -4..0.88
plot: x^2/(x-1) ; 1.12..6
plot: x+1 ; dashed
vline: 1 ; dashed
point: (0, 0) "max"
point: (2, 4) "min"
:::

:::warning Common slips
- **Treating every point with $f'=0$ as an extremum.** $x^3$ has $f'(0)=0$ but no extremum; check for a sign change or use higher derivatives.
- **Treating every point with $f''=0$ as an inflection point.** $x^4$ has $f''(0)=0$ but $f''$ does not change sign, so $0$ is not an inflection point.
- **Looking for an oblique asymptote on one side only.** With roots, the two sides are often different.
- **Mixing up "convex" and "concave" between books.** Always state the sign of $f''$ as well.
:::

## Common exam question types

Besides a full curve-sketching question, exams often ask shorter questions that require you to read information from the derivatives. These are the most common types.

| Type | How to spot it | What to do |
|---|---|---|
| Maximum and minimum on an interval | "on the interval $[a,b]$" | compare the values at critical points inside the interval and at both endpoints |
| Number of roots depending on a parameter | "discuss the number of roots of $f(x)=m$" | make the variation table of $f$ and count intersections with the line $y=m$ |
| Extrema when $f''(x_0)=0$ | the second derivative test is inconclusive | study the sign of $f'$ or use a higher derivative |
| Oblique asymptotes with roots | $\sqrt{ax^2+bx+c}$ | treat $x\to+\infty$ and $x\to-\infty$ separately, remembering $\sqrt{x^2}=|x|$ |
| An inequality | "prove $f(x)\ge g(x)$" | study $h=f-g$ and find its minimum, or use convexity |
| Points of inflection | "convexity, concavity, inflection points" | study the sign of $f''$, including points where $f''$ is undefined |

:::example Counting roots from the graph (exam style)
Discuss, in terms of $m$, the number of roots of the equation $xe^{-x}=m$.

**Solution.** Consider $f(x)=xe^{-x}$ on $\mathbb{R}$. We have $f'(x)=(1-x)e^{-x}$, which changes from positive to negative at $x=1$, so $f$ increases on $(-\infty,1)$, decreases on $(1,+\infty)$ and has a maximum $f(1)=\dfrac1e$.

At the ends: as $x\to-\infty$, $f(x)\to-\infty$; as $x\to+\infty$, $f(x)=\dfrac x{e^x}\to0^+$. Count the intersections of the graph with the horizontal line $y=m$:
- $m>\dfrac1e$: no roots;
- $m=\dfrac1e$: one root, $x=1$;
- $0<m<\dfrac1e$: two roots, one in $(0, 1)$ and one in $(1,+\infty)$;
- $m\le0$: one root, in $(-\infty,0]$.

Therefore the number of roots is $0$, $1$, $2$ or $1$ according to the four ranges of $m$ above. The dashed line in the figure is $y=\dfrac1e\approx0.37$.
:::

:::graph The graph of $y=xe^{-x}$ and the line $y=\dfrac1e$ touching its peak at $x=1$
alt: The graph rises from very negative values on the left, passes through the origin, peaks at the point (1, 0.37) and then decreases towards the horizontal axis on the right; the dashed horizontal line y equals 1 over e touches the peak exactly
x: -1.5..6
y: -2..1
plot: x*exp(-x)
hline: 0.3679 ; dashed
point: (1, 0.3679) "max"
:::

:::example Maximum and minimum on an interval (exam style)
Find the largest and smallest values of $f(x)=x-2\sin x$ on the interval $[0,\pi]$.

**Solution.** We have $f'(x)=1-2\cos x$; on $[0,\pi]$, $f'(x)=0\iff\cos x=\dfrac12\iff x=\dfrac\pi3$.

Compare the values:
$$f(0)=0,\qquad f\left(\frac\pi3\right)=\frac\pi3-\sqrt3\approx-0.685,\qquad f(\pi)=\pi.$$

Therefore the largest value is $\pi$, at $x=\pi$, and the smallest is $\dfrac\pi3-\sqrt3$, at $x=\dfrac\pi3$. A common slip is to forget the endpoints: here the largest value is exactly at an endpoint.
:::

## Key terms

:::terms
- critical point | điểm tới hạn
- local maximum / local minimum | cực đại / cực tiểu
- convex / concave | lồi / lõm
- point of inflection | điểm uốn
- vertical asymptote | tiệm cận đứng
- horizontal asymptote | tiệm cận ngang
- oblique asymptote | tiệm cận xiên
- table of variations | bảng biến thiên
:::

## Summary

- Extrema occur at critical points; test them by the sign change of $f'$, the sign of $f''$, or the first non-zero derivative (only even order gives an extremum).
- $f''>0$: convex, graph above its tangents; $f''<0$: concave; $f''$ changes sign: inflection point.
- Oblique asymptote: $a=\lim\frac{f(x)}{x}$, $b=\lim(f(x)-ax)$, each side separately.
- Sketch: domain, asymptotes, $f'$, $f''$, table of variations, graph.

## Practice

After each question, make a quick rough sketch of the graph. A picture is the fastest way to check your working.

:::exercise
Find the intervals of monotonicity and the extrema of $f(x)=xe^{-\frac{x^2}{2}}$.

::hint
**What you need:** the sign of $f'$.

**Steps:**
1. Find $f'(x)=(1-x^2)e^{-\frac{x^2}{2}}$.
2. Study its sign through $1-x^2$.

::solution
We have $f'(x)=e^{-\frac{x^2}{2}}+x\cdot(-x)e^{-\frac{x^2}{2}}=(1-x^2)e^{-\frac{x^2}{2}}$. Since $e^{-\frac{x^2}{2}}>0$, the sign of $f'$ is the sign of $1-x^2$.

So $f'>0$ on $(-1, 1)$ and $f'<0$ on $(-\infty,-1)$ and $(1,+\infty)$. The function has a local minimum at $x=-1$ with $f(-1)=-\dfrac{1}{\sqrt e}$, and a local maximum at $x=1$ with $f(1)=\dfrac{1}{\sqrt e}$.

**Answer.** Increasing on $(-1, 1)$, decreasing on $(-\infty,-1)$ and $(1,+\infty)$; minimum $-\dfrac{1}{\sqrt e}$ at $x=-1$, maximum $\dfrac{1}{\sqrt e}$ at $x=1$.
:::

:::exercise
Decide whether $x=0$ is an extremum of $f(x)=\cos x+\dfrac{x^2}{2}$.

::hint
**What you need:** the higher derivative test.

**Steps:**
1. Find the derivatives at $0$ until one is non-zero.
2. Check whether its order is even or odd, and its sign.

::solution
We have $f'(x)=-\sin x+x$, $f''(x)=-\cos x+1$, $f'''(x)=\sin x$, $f^{(4)}(x)=\cos x$. At $0$: $f'(0)=f''(0)=f'''(0)=0$ and $f^{(4)}(0)=1>0$.

The first non-zero derivative has even order $4$ and is positive, so $x=0$ is a local minimum, with $f(0)=1$.

**Answer.** $x=0$ is a local minimum.
:::

:::exercise
Find the intervals of convexity and concavity and the inflection points of $y=\ln(1+x^2)$.

::hint
**What you need:** the sign of $y''$.

**Steps:**
1. $y'=\dfrac{2x}{1+x^2}$.
2. Find $y''$ with the quotient rule and study its sign.

::solution
We have $y'=\dfrac{2x}{1+x^2}$ and
$$y''=\frac{2(1+x^2)-2x\cdot2x}{(1+x^2)^2}=\frac{2(1-x^2)}{(1+x^2)^2}.$$
The sign of $y''$ is the sign of $1-x^2$.

Therefore the function is convex on $(-1, 1)$, concave on $(-\infty,-1)$ and $(1,+\infty)$, and has two inflection points $(-1,\ln2)$ and $(1,\ln2)$.

**Answer.** Convex on $(-1, 1)$; concave on $(-\infty,-1)$ and $(1,+\infty)$; inflection points $(\pm1,\ln2)$.
:::

:::exercise
Find the asymptotes of $y=\dfrac{2x^2+3x}{x+1}$.

::hint
**What you need:** polynomial division to separate the polynomial part.

**Steps:**
1. Divide $2x^2+3x$ by $x+1$.
2. Read off the vertical and oblique asymptotes.

::solution
Dividing, $2x^2+3x=(x+1)(2x+1)-1$, so
$$y=2x+1-\frac{1}{x+1}.$$

As $x\to-1^\pm$, $\dfrac{1}{x+1}\to\pm\infty$, so $x=-1$ is a vertical asymptote. As $x\to\pm\infty$, $\dfrac{1}{x+1}\to0$, so $y=2x+1$ is an oblique asymptote on both sides.

**Answer.** Vertical asymptote $x=-1$; oblique asymptote $y=2x+1$.
:::

:::exercise
Find the asymptotes of $y=xe^{\frac1x}$.

::hint
**What you need:** the expansion $e^u=1+u+o(u)$ with $u=\dfrac1x\to0$; one-sided limits at $0$.

**Steps:**
1. As $x\to\pm\infty$: $xe^{\frac1x}=x\left(1+\dfrac1x+o\left(\dfrac1x\right)\right)$.
2. Treat $x\to0^+$ and $x\to0^-$ separately.

::solution
As $x\to\pm\infty$, $u=\dfrac1x\to0$, so
$$xe^{\frac1x}=x\left(1+\frac1x+o\left(\frac1x\right)\right)=x+1+o(1).$$
So $y=x+1$ is an oblique asymptote on both sides.

At $0$: as $x\to0^+$, $\dfrac1x\to+\infty$ and $e^{\frac1x}$ grows faster than any power, so $xe^{\frac1x}=\dfrac{e^{1/x}}{1/x}\to+\infty$. As $x\to0^-$, $e^{\frac1x}\to0$, so $y\to0$.

Therefore $x=0$ is a vertical asymptote (on the right only), and $y=x+1$ is an oblique asymptote.

**Answer.** Vertical asymptote $x=0$ (right side); oblique asymptote $y=x+1$.
:::

:::exercise
Use convexity to prove that $e^x\geq1+x$ for every real number $x$.

::hint
**What you need:** a convex function lies above all its tangents.

**Steps:**
1. Check that $f(x)=e^x$ is convex on $\mathbb{R}$.
2. Write down the tangent at $x_0=0$.

::solution
For $f(x)=e^x$, $f''(x)=e^x>0$ for every $x$, so $f$ is convex on $\mathbb{R}$ and its graph lies above every tangent.

The tangent at $x_0=0$ is $y=f(0)+f'(0)x=1+x$. So $e^x\geq1+x$ for every $x$, with equality only at $x=0$.

**Answer.** Proved.
:::

:::exercise
Find the oblique asymptotes of the graph of $y=\sqrt{x^2+2x}$.

::hint
**What you need:** $\sqrt{x^2}=|x|$; treat the two sides separately.

**Steps:**
1. For $x\to+\infty$: find $a=\lim\frac yx$ and $b=\lim(y-ax)$.
2. Do the same for $x\to-\infty$.

::solution
As $x\to+\infty$: $\dfrac yx=\sqrt{1+\frac2x}\to1$, and
$$y-x=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}+x}=\frac{2x}{\sqrt{x^2+2x}+x}\to1.$$
Oblique asymptote on the right: $y=x+1$.

As $x\to-\infty$: $\sqrt{x^2+2x}=|x|\sqrt{1+\frac2x}=-x\sqrt{1+\frac2x}$, so $\dfrac yx\to-1$, and
$$y+x=\frac{(x^2+2x)-x^2}{\sqrt{x^2+2x}-x}=\frac{2x}{\sqrt{x^2+2x}-x}\to\frac{2x}{-2x}=-1.$$
Oblique asymptote on the left: $y=-x-1$.

**Answer.** $y=x+1$ as $x\to+\infty$ and $y=-x-1$ as $x\to-\infty$.
:::

:::exercise
Prove that $\ln x\le x-1$ for every $x>0$, and say when equality holds.

::hint
**What you need:** study the difference function and find its maximum.

**Steps:**
1. Let $h(x)=\ln x-x+1$ and compute $h'(x)$.
2. Make the variation table on $(0,+\infty)$.

::solution
Consider $h(x)=\ln x-x+1$ on $(0,+\infty)$. We have $h'(x)=\dfrac1x-1$, positive on $(0, 1)$ and negative on $(1,+\infty)$. So $h$ has its largest value at $x=1$, with $h(1)=0$.

Hence $h(x)\le0$, that is $\ln x\le x-1$, with equality if and only if $x=1$. Geometrically, the line $y=x-1$ is the tangent to $y=\ln x$ at $(1, 0)$ and lies above the graph, because $\ln x$ is concave.

**Answer.** Proved; equality when $x=1$.
:::

:::exercise Applied
A factory wants to make a cylindrical can holding $330$ ml of a soft drink using as little material as possible, that is with the smallest total surface area. Find the base radius, to two decimal places in cm, and the ratio of the height to the radius.

::hint
**What you need:** extrema of a one-variable function after removing a variable with the volume condition.

**Steps:**
1. $V=\pi r^2h=330$, so $h=\dfrac{330}{\pi r^2}$.
2. Write $S=2\pi r^2+2\pi rh$ in terms of $r$ and find its minimum.

::solution
With $1$ ml $=1$ cm$^3$, we have $\pi r^2h=330$, so $h=\dfrac{330}{\pi r^2}$. The total surface area is
$$S(r)=2\pi r^2+2\pi r\cdot\frac{330}{\pi r^2}=2\pi r^2+\frac{660}{r},\qquad r>0.$$

We have $S'(r)=4\pi r-\dfrac{660}{r^2}$, which is $0$ when $r^3=\dfrac{165}{\pi}$, that is $r=\sqrt[3]{\dfrac{165}{\pi}}\approx3.74$ cm. $S'$ changes from negative to positive there, so this is a minimum, and it is the smallest value on $(0,+\infty)$.

Then $h=\dfrac{330}{\pi r^2}=\dfrac{2\cdot165}{\pi r^2}=\dfrac{2\pi r^3}{\pi r^2}=2r$.

Therefore the radius is about $3.74$ cm and the height is twice the radius: the can is "square" in profile, with diameter equal to height.

**Answer.** $r\approx3.74$ cm; $h=2r$.
:::

:::exercise Challenge
Prove that the graph of $y=\dfrac{x+1}{x^2+1}$ has three inflection points and that they are collinear.

::hint
**What you need:** solve $y''=0$, check the sign change, then show the three points lie on one line.

**Steps:**
1. Show that $y''=\dfrac{2(x-1)(x^2+4x+1)}{(x^2+1)^3}$.
2. Find the three roots, their $y$-values, and check they satisfy $y=\dfrac{x+3}{4}$.

::solution
We have $y'=\dfrac{(x^2+1)-(x+1)2x}{(x^2+1)^2}=\dfrac{-x^2-2x+1}{(x^2+1)^2}$. Differentiating again and simplifying gives
$$y''=\frac{2(x-1)(x^2+4x+1)}{(x^2+1)^3}.$$
$y''=0$ when $x=1$ or $x=-2\pm\sqrt3$. These three roots are simple and distinct, so $y''$ changes sign through each; the graph has three inflection points.

We show all three lie on the line $y=\dfrac{x+3}{4}$. An inflection point has $x=1$ or $x^2=-4x-1$.

For $x=1$: $y=\dfrac{2}{2}=1=\dfrac{1+3}{4}$.

For $x^2=-4x-1$: $x^2+1=-4x$, so $y=\dfrac{x+1}{-4x}$. We need $\dfrac{x+1}{-4x}=\dfrac{x+3}{4}$, that is $-(x+1)=x(x+3)$, or $x^2+4x+1=0$, which holds.

Therefore the three inflection points lie on the line $y=\dfrac{x+3}{4}$.

**Answer.** The three inflection points lie on the line $y=\dfrac{x+3}{4}$.
:::

## Mini test

:::quiz
::mc NB
If $f'(x_0)=0$ and $f''(x_0)>0$, then
A. $x_0$ is a local maximum.
B. $x_0$ is a local minimum.
C. $x_0$ is an inflection point.
D. no conclusion can be drawn.
::key B
Second derivative test: $f''>0$ means the graph bends up around $x_0$, so it is a low point.

::mc TH
The oblique asymptote of $y=\dfrac{x^2+1}{x}$ is
A. $y=x+1$.
B. $y=1$.
C. $y=2x$.
D. $y=x$.
::key D
$y=x+\frac1x$, and $\frac1x\to0$ as $x\to\pm\infty$.

::mc TH
The $x$-coordinate of the inflection point of $y=x^3-3x^2+1$ is
A. $1$.
B. $0$.
C. $2$.
D. $-1$.
::key A
$y''=6x-6$ changes sign at $x=1$.

::mc VD
The greatest value of $f(x)=xe^{-x}$ on $[0,+\infty)$ is
A. $1$.
B. $e$.
C. $\dfrac1e$.
D. $0$.
::key C
$f'(x)=(1-x)e^{-x}$ changes from positive to negative at $x=1$, so the greatest value is $f(1)=\frac1e$.

::tf NB TH TH VD
Let $f(x)=x^4$. Decide whether each statement is true or false:
a) $f'(0)=0$.
b) $f''(0)=0$.
c) The second derivative test gives no conclusion at $x=0$.
d) The point $(0, 0)$ is an inflection point of the graph.
::key T T T F
a), b) True. c) True: $f''(0)=0$. d) False: $f''(x)=12x^2\geq0$ does not change sign; in fact $x=0$ is a minimum because $f^{(4)}(0)=24>0$.

::sa TH
Find the gradient of the oblique asymptote of $y=\sqrt{4x^2+x}$ as $x\to+\infty$.
::key 2
$a=\lim_{x\to+\infty}\frac{\sqrt{4x^2+x}}{x}=\sqrt4=2$.

::sa VD
A farmer has $100$ m of fencing to enclose a rectangular garden against a long wall, so only three sides need fencing. What is the largest possible area of the garden, in m$^2$?
::key 1250
Let the two sides perpendicular to the wall be $x$, so the side parallel is $100-2x$. $S=x(100-2x)$ is largest at $x=25$, giving $S=25\cdot50=1250$ m$^2$.
:::
