---
title: "Pure Mathematics: vectors and numerical methods"
description: "A-level Pure Mathematics: vectors in 2D and 3D, position vectors, roots by change of sign, iteration with cobweb and staircase diagrams, and Newton–Raphson."
minutes: 45
---

:::goals
- Work with vectors in two and three dimensions: magnitude, unit vectors, direction and position vectors.
- Use vectors to solve geometric problems such as collinear points, midpoints and parallelograms.
- Locate a root by a change of sign and approximate it with an iteration $x_{n+1}=g(x_n)$, explaining convergence with cobweb and staircase diagrams.
- Use the Newton–Raphson method and explain when it fails.
:::

Picture a small delivery drone lifting off from a rooftop and flying in a straight line to a balcony on the other side of the street. Before it can leave the ground, someone has to tell it which way to point and how far to go, in three dimensions rather than on a flat map, and that is quietly a job for vectors. Later, when the engineers model how the battery drains, they meet an equation such as $e^{0.1t}=0.4t+1$, which no formula in any textbook can solve exactly. Then they need numerical methods: a patient way to trap the answer between two numbers and squeeze it, step by step, until it is as accurate as anyone could wish.

At first sight the two topics have little in common, yet they share a spirit. Both take a question that looks hard and turn it into a sequence of small, reliable steps, each of which you already know how to take.

Vectors and numerical methods are part of the Pure content. In AQA 7357, vectors belong to Paper 2 (Pure and Mechanics) and numerical methods to the content of Paper 1, which can be assessed on all three papers. In Edexcel 9MA0 both topics are in the Pure content assessed on Papers 1 and 2, and OCR A H240 has Pure questions on all three of its papers. In Cambridge 9709, both topics are in Paper 3.

Checked on 21 December 2026 against [the Pearson Edexcel 9MA0 specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 at a glance](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [AQA 7357 vectors content](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/j-vectors), [AQA 7357 numerical methods content](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/i-numerical-methods), [OCR H240 at a glance](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) and [the Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## Vectors in two and three dimensions

A vector has a size and a direction. In three dimensions we write it with the unit vectors $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ along the $x$-, $y$- and $z$-axes, or as a column: $3\mathbf{i}+4\mathbf{j}-12\mathbf{k}=\begin{pmatrix}3\\4\\-12\end{pmatrix}$.

:::theorem Magnitude, unit vectors and distance
- The magnitude of $\mathbf{a}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$ is $|\mathbf{a}|=\sqrt{x^2+y^2+z^2}$.
- A unit vector in the direction of $\mathbf{a}$ is $\hat{\mathbf{a}}=\dfrac{\mathbf{a}}{|\mathbf{a}|}$.
- If $A$ and $B$ have position vectors $\mathbf{a}$ and $\mathbf{b}$, then $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ and the distance $AB=|\mathbf{b}-\mathbf{a}|$.
:::

Why does the magnitude formula have three squares under the root? Imagine walking across the floor of a room and then climbing straight up a corner of the wall. Pythagoras across the floor gives $\sqrt{x^2+y^2}$, and Pythagoras once more, this time with the height $z$, gives the whole length. The familiar 2D formula is simply the special case $z=0$, so nothing you learned before is thrown away.

:::example Magnitude, unit vector and direction
a) Find the magnitude of $\mathbf{a}=3\mathbf{i}+4\mathbf{j}-12\mathbf{k}$ and a unit vector in the direction of $\mathbf{a}$. [3 marks]
b) Find the angle between the vector $\mathbf{p}=2\mathbf{i}-5\mathbf{j}$ and the positive $x$-direction. [2 marks]

**Solution.** a) We have $|\mathbf{a}|=\sqrt{3^2+4^2+(-12)^2}=\sqrt{169}=13$.

Hence a unit vector in the direction of $\mathbf{a}$ is $\hat{\mathbf{a}}=\dfrac{1}{13}(3\mathbf{i}+4\mathbf{j}-12\mathbf{k})$.

b) The vector $\mathbf{p}$ points $2$ units right and $5$ units down. The angle $\theta$ below the positive $x$-direction satisfies $\tan\theta=\dfrac52$, so $\theta\approx68.2^\circ$.

So $|\mathbf{a}|=13$, and $\mathbf{p}$ makes an angle of $68.2^\circ$ below the positive $x$-direction.
:::

## Position vectors and geometric problems

Vectors have a lovely way of turning geometry into algebra: instead of staring at a diagram and hoping to spot a pattern, you write down a few columns of numbers and let the arithmetic tell the story. Two vectors are **parallel** when one is a scalar multiple of the other. If $\overrightarrow{PQ}$ and $\overrightarrow{QR}$ are parallel and share the point $Q$, then $P$, $Q$ and $R$ lie on one straight line: they are **collinear**.

:::example Distance and a point dividing a segment
The points $A$ and $B$ have coordinates $(1, 2, -1)$ and $(4, -2, 11)$.
a) Find $\overrightarrow{AB}$ and the distance $AB$. [3 marks]
b) The point $C$ lies on $AB$ with $AC:CB=1:2$. Find the coordinates of $C$. [2 marks]

**Solution.** a) We have $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}=(4-1)\mathbf{i}+(-2-2)\mathbf{j}+(11+1)\mathbf{k}=3\mathbf{i}-4\mathbf{j}+12\mathbf{k}$.

Hence $AB=\sqrt{9+16+144}=\sqrt{169}=13$.

b) Since $AC:CB=1:2$, $C$ is one third of the way from $A$ to $B$:
$$\overrightarrow{OC}=\mathbf{a}+\frac13\overrightarrow{AB}=(\mathbf{i}+2\mathbf{j}-\mathbf{k})+\left(\mathbf{i}-\frac43\mathbf{j}+4\mathbf{k}\right)=2\mathbf{i}+\frac23\mathbf{j}+3\mathbf{k}.$$

So $AB=13$ and $C$ is the point $\left(2, \dfrac23, 3\right)$.
:::

:::example Showing that three points are collinear
The points $P$, $Q$ and $R$ have coordinates $(2, 1, 3)$, $(5, 7, 0)$ and $(9, 15, -4)$. Show that $P$, $Q$ and $R$ are collinear and find the ratio $PQ:QR$. [4 marks]

**Solution.** We have
$$\overrightarrow{PQ}=\begin{pmatrix}3\\6\\-3\end{pmatrix},\qquad\overrightarrow{QR}=\begin{pmatrix}4\\8\\-4\end{pmatrix}=\frac43\begin{pmatrix}3\\6\\-3\end{pmatrix}=\frac43\overrightarrow{PQ}.$$

So $\overrightarrow{PQ}$ and $\overrightarrow{QR}$ are parallel. They share the point $Q$, so $P$, $Q$ and $R$ lie on one straight line.

Since $QR=\dfrac43PQ$, the ratio is $PQ:QR=3:4$.

So the points are collinear and $PQ:QR=3:4$.
:::

:::note Where the specifications differ
Edexcel and AQA ask for vectors in two and three dimensions: magnitude and direction, unit vectors, position vectors, distances and geometric problems, as in this lesson. Cambridge 9709 Paper 3 goes further, with the vector equation of a line $\mathbf{r}=\mathbf{a}+t\mathbf{b}$ and the scalar product, which this lesson does not cover. On the other hand, the Cambridge syllabus says that only the midpoint result is needed, not the general ratio theorem, so a point dividing a segment in a ratio such as $1:2$ is more typical of the English papers.
:::

## Locating roots and iteration

Many equations, such as $x^3+2x-5=0$, have no convenient formula, and that is not a failure of your algebra but simply how most equations in the real world behave. The good news is that we can still find their roots as accurately as we like. If $f$ is continuous on an interval and $f(a)$ and $f(b)$ have opposite signs, the graph must cross the $x$-axis between $a$ and $b$, so there is a root there. This is the **change of sign** method.

It can mislead you in two ways. If the interval is too wide, two roots can hide inside it and the signs do not change. If $f$ is not continuous, for example $f(x)=\dfrac{1}{x-2}$, the sign changes at $x=2$ but there is no root.

To approximate a root, rearrange $f(x)=0$ into the form $x=g(x)$ and iterate: $x_{n+1}=g(x_n)$. On a graph, the root is where $y=x$ meets $y=g(x)$. If the iterates step towards it in one direction, the picture is a **staircase**; if they jump from side to side, it is a **cobweb**. The iteration converges when the curve $y=g(x)$ is not too steep near the root, that is when $|g'(x)|<1$ there.

:::example Change of sign
Show that the equation $x^3+2x-5=0$ has a root between $1.3$ and $1.4$. [2 marks]

**Solution.** Let $f(x)=x^3+2x-5$, which is continuous. We have
$$f(1.3)=2.197+2.6-5=-0.203<0,\qquad f(1.4)=2.744+2.8-5=0.544>0.$$

There is a change of sign and $f$ is continuous, so the equation has a root between $1.3$ and $1.4$.
:::

:::example Iteration and a cobweb diagram
The equation $x^3+2x-5=0$ can be rearranged as $x=\sqrt[3]{5-2x}$.
a) Use the iteration $x_{n+1}=\sqrt[3]{5-2x_n}$ with $x_0=1.3$ to find $x_1$, $x_2$, $x_3$ and $x_4$, to $4$ decimal places. [3 marks]
b) Describe how the iterates approach the root. [1 mark]
c) Explain why the rearrangement $x=\dfrac{5-x^3}{2}$ is not useful for finding this root. [2 marks]

**Solution.** a) Using the calculator's answer key each time:
$$x_1=1.3389,\quad x_2=1.3243,\quad x_3=1.3298,\quad x_4=1.3277.$$

b) The iterates are alternately above and below the root, so they form a cobweb that closes in on the root, which is about $1.328$.

c) With $g(x)=\dfrac{5-x^3}{2}$ we have $g'(x)=-\dfrac{3x^2}{2}\approx-2.6$ near the root, so $|g'(x)|>1$. Starting from $1.3$ gives $1.4015$, $1.1236$, $1.7908$, moving further away each time.

So the first iteration converges in a cobweb, while the second one diverges.
:::

:::graph A cobweb diagram for $x_{n+1}=\sqrt[3]{5-2x_n}$
alt: The line y = x and the curve y equals the cube root of 5 minus 2x, with a cobweb of horizontal and vertical segments spiralling in to their intersection near x = 1.328
x: 1.28..1.36
y: 1.28..1.36
plot: x
plot: (5 - 2x)^(1/3)
segment: (1.3, 1.3) (1.3, 1.3389)
segment: (1.3, 1.3389) (1.3389, 1.3389)
segment: (1.3389, 1.3389) (1.3389, 1.3243)
segment: (1.3389, 1.3243) (1.3243, 1.3243)
segment: (1.3243, 1.3243) (1.3243, 1.3298)
segment: (1.3243, 1.3298) (1.3298, 1.3298)
point: (1.3, 1.3) "x0" below-right
:::

## The Newton–Raphson method

Newton–Raphson rests on a simple and rather elegant idea: close to a point, a curve looks almost like its tangent, so we let the tangent stand in for the curve. From an approximation $x_n$, follow the tangent at $(x_n, f(x_n))$ down to the $x$-axis; where it crosses is the next approximation.

:::theorem The Newton–Raphson formula
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$
:::

Why this formula? The tangent at $x_n$ has gradient $f'(x_n)$ and passes through $(x_n, f(x_n))$. Setting $y=0$ in $y-f(x_n)=f'(x_n)(x-x_n)$ gives exactly $x=x_n-\dfrac{f(x_n)}{f'(x_n)}$. When it works, it is very fast: the number of correct digits roughly doubles at each step.

It fails when the tangent is horizontal or nearly horizontal. If $f'(x_n)=0$, the formula divides by zero. If $f'(x_n)$ is small, the tangent meets the axis far away and the method can jump to a different root, or nowhere useful.

:::example Newton–Raphson
Use the Newton–Raphson method with $x_0=1.5$ to find the root of $x^3+2x-5=0$ correct to $4$ decimal places. [5 marks]

**Solution.** Let $f(x)=x^3+2x-5$, so $f'(x)=3x^2+2$. The iteration is
$$x_{n+1}=x_n-\frac{x_n^3+2x_n-5}{3x_n^2+2}.$$

From $x_0=1.5$: $x_1=1.5-\dfrac{1.375}{8.75}=1.342857\dots$, then $x_2=1.328384\dots$ and $x_3=1.328269\dots$

To check the accuracy, use a change of sign: $f(1.32825)\approx-0.00014<0$ and $f(1.32835)\approx0.00059>0$. So the root lies between $1.32825$ and $1.32835$.

So the root is $1.3283$ to $4$ decimal places.

**Look back.** Newton–Raphson reached $4$ decimal places in three steps, while the cobweb iteration in the previous example was still changing in the third decimal place after four steps.
:::

:::example When Newton–Raphson fails
The equation $x^3-3x+1=0$ has a root between $1.5$ and $1.6$.
a) Explain why $x_0=1$ cannot be used as a starting value for the Newton–Raphson method. [2 marks]
b) Find $x_1$ when $x_0=1.01$, and comment on the result. [2 marks]

**Solution.** a) Let $f(x)=x^3-3x+1$, so $f'(x)=3x^2-3$. At $x_0=1$, $f'(1)=0$: the tangent is horizontal and never meets the $x$-axis, and the formula would divide by zero.

b) At $x_0=1.01$: $f(1.01)=-0.999699$ and $f'(1.01)=0.0603$. Then
$$x_1=1.01-\frac{-0.999699}{0.0603}\approx17.6.$$

The gradient is very small near $x=1$, so the tangent meets the axis far away and $x_1\approx17.6$ is nowhere near the root.

So a starting value close to a stationary point makes the method fail.
:::

:::note Where the specifications differ
Edexcel and AQA include change of sign, iteration with cobweb and staircase diagrams, and the Newton–Raphson method, with an understanding of how each can fail. Cambridge 9709 Paper 3 includes change of sign and iteration $x_{n+1}=F(x_n)$, and expects you to understand that an iteration may fail to converge; Newton–Raphson is not in the Cambridge syllabus.
:::

:::warning Common traps
- **Subtracting the wrong way round.** $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$: end minus start.
- **Forgetting to divide by the magnitude** when asked for a unit vector.
- **Stopping at "$f$ changes sign".** Say that $f$ is continuous and that there is a change of sign, then conclude.
- **Rounding iterates too early.** Keep full accuracy on the calculator and round only what you write down.
- **Claiming accuracy from two equal iterates.** To show a root is correct to $4$ decimal places, check the sign of $f$ at the two ends of the rounding interval.
- **Starting Newton–Raphson near a stationary point**, where $f'(x)$ is zero or very small.
Each of these slips costs marks for students who understood the method perfectly well, which is a real shame. Writing the final sentence of a numerical answer in full, calmly and with the reason, is the easiest protection you have. And think back to the drone at the start: a few columns of numbers told it where to fly, and a few patient iterations told the engineers when its battery would run low.
:::

:::tip Iterate quickly on your calculator
Type the starting value and press "=". Then type the formula using the "Ans" key, for example $\sqrt[3]{5-2\,\text{Ans}}$, and press "=" repeatedly. Each press gives the next iterate, with no retyping and no rounding errors.
:::

:::terms
- vector, magnitude | vectơ, độ dài
- unit vector | vectơ đơn vị
- position vector | vectơ vị trí (vectơ toạ độ)
- collinear | thẳng hàng
- change of sign | đổi dấu
- iteration, iterate | phép lặp, giá trị lặp
- converge, diverge | hội tụ, phân kì
- cobweb diagram, staircase diagram | biểu đồ mạng nhện, biểu đồ bậc thang
- Newton–Raphson method | phương pháp Newton–Raphson
- starting value | giá trị ban đầu
:::

Vectors give you a neat way to describe position and direction. With numerical methods, write out each iteration so you can see how the answer converges.

## Similar exercises

:::exercise A unit vector and a scaled vector
The vector $\mathbf{a}=2\mathbf{i}-\mathbf{j}+2\mathbf{k}$.
a) Find a unit vector in the direction of $\mathbf{a}$. [2 marks]
b) Find the vector of magnitude $12$ in the same direction as $\mathbf{a}$. [1 mark]

::hint
**What you need:** $|\mathbf{a}|=\sqrt{x^2+y^2+z^2}$ and $\hat{\mathbf{a}}=\dfrac{\mathbf{a}}{|\mathbf{a}|}$.

**Steps:**
1. Find $|\mathbf{a}|$.
2. Divide by it, then multiply the unit vector by $12$.

::solution
a) We have $|\mathbf{a}|=\sqrt{4+1+4}=3$. Hence the unit vector is
$$\hat{\mathbf{a}}=\frac13(2\mathbf{i}-\mathbf{j}+2\mathbf{k})=\frac23\mathbf{i}-\frac13\mathbf{j}+\frac23\mathbf{k}.$$

b) Multiplying the unit vector by $12$: $12\hat{\mathbf{a}}=8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.

So the unit vector is $\dfrac23\mathbf{i}-\dfrac13\mathbf{j}+\dfrac23\mathbf{k}$ and the required vector is $8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.

**Answer.** a) $\dfrac13(2\mathbf{i}-\mathbf{j}+2\mathbf{k})$; b) $8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.
:::

:::exercise Distance and midpoint
The points $A$ and $B$ have coordinates $(2, -1, 5)$ and $(8, 2, -1)$. Find the distance $AB$ and the coordinates of the midpoint of $AB$. [4 marks]

::hint
**What you need:** $AB=|\mathbf{b}-\mathbf{a}|$; the midpoint has position vector $\dfrac12(\mathbf{a}+\mathbf{b})$.

**Steps:**
1. Find $\overrightarrow{AB}$.
2. Find its magnitude, then average the coordinates.

::solution
We have $\overrightarrow{AB}=6\mathbf{i}+3\mathbf{j}-6\mathbf{k}$, so
$$AB=\sqrt{36+9+36}=\sqrt{81}=9.$$

The midpoint $M$ has position vector $\dfrac12(\mathbf{a}+\mathbf{b})=\dfrac12(10\mathbf{i}+\mathbf{j}+4\mathbf{k})$, so $M=\left(5, \dfrac12, 2\right)$.

So $AB=9$ and the midpoint is $\left(5, \dfrac12, 2\right)$.

**Answer.** $AB=9$; $\left(5, \dfrac12, 2\right)$.
:::

:::exercise The fourth vertex of a parallelogram
The points $A(1, 0, 2)$, $B(3, 4, -1)$ and $C(6, 5, 0)$ are three vertices of the parallelogram $ABCD$. Find the coordinates of $D$. [3 marks]

::hint
**What you need:** in a parallelogram $ABCD$, $\overrightarrow{AD}=\overrightarrow{BC}$.

**Steps:**
1. Find $\overrightarrow{BC}$.
2. Add it to the position vector of $A$.

::solution
In the parallelogram $ABCD$, $\overrightarrow{AD}=\overrightarrow{BC}$. We have
$$\overrightarrow{BC}=(6-3)\mathbf{i}+(5-4)\mathbf{j}+(0+1)\mathbf{k}=3\mathbf{i}+\mathbf{j}+\mathbf{k}.$$

Hence $\overrightarrow{OD}=\mathbf{a}+\overrightarrow{BC}=(1+3)\mathbf{i}+(0+1)\mathbf{j}+(2+1)\mathbf{k}=4\mathbf{i}+\mathbf{j}+3\mathbf{k}$.

So $D$ is the point $(4, 1, 3)$.

**Answer.** $D(4, 1, 3)$.
:::

:::exercise Change of sign and a staircase
Let $f(x)=e^x-3x$.
a) Show that $f(x)=0$ has a root between $1.5$ and $1.6$. [2 marks]
b) Use the iteration $x_{n+1}=\ln(3x_n)$ with $x_0=1.5$ to find $x_1$, $x_2$ and $x_3$, to $4$ decimal places. [2 marks]
c) Show that the root is $1.512$ correct to $3$ decimal places. [2 marks]

::hint
**What you need:** a change of sign on a continuous function; for c), test $1.5115$ and $1.5125$.

**Steps:**
1. Work out $f(1.5)$ and $f(1.6)$.
2. Iterate with the "Ans" key.
3. Check the sign of $f$ at both ends of the rounding interval.

::solution
a) The function $f$ is continuous. We have $f(1.5)=e^{1.5}-4.5\approx-0.0183<0$ and $f(1.6)=e^{1.6}-4.8\approx0.1530>0$. There is a change of sign, so there is a root between $1.5$ and $1.6$.

b) Iterating: $x_1=\ln4.5\approx1.5041$, $x_2\approx1.5068$, $x_3\approx1.5086$. The values increase steadily towards the root, which is a staircase.

c) We have $f(1.5115)\approx-0.00097<0$ and $f(1.5125)\approx0.00056>0$. There is a change of sign, so the root lies between $1.5115$ and $1.5125$.

So the root is $1.512$ to $3$ decimal places.

**Answer.** b) $1.5041$, $1.5068$, $1.5086$; c) $1.512$.
:::

:::exercise Two steps of Newton–Raphson
Use the Newton–Raphson method with $x_0=2$ to find $x_1$ and $x_2$ for the equation $x^3-2x-2=0$. Give $x_2$ to $4$ decimal places. [4 marks]

::hint
**What you need:** $f'(x)=3x^2-2$ and $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$.

**Steps:**
1. $f(2)=2$ and $f'(2)=10$.
2. Repeat with $x_1$.

::solution
Let $f(x)=x^3-2x-2$, so $f'(x)=3x^2-2$.

With $x_0=2$: $f(2)=8-4-2=2$ and $f'(2)=10$, so $x_1=2-\dfrac{2}{10}=1.8$.

With $x_1=1.8$: $f(1.8)=5.832-3.6-2=0.232$ and $f'(1.8)=9.72-2=7.72$, so
$$x_2=1.8-\frac{0.232}{7.72}\approx1.7699.$$

So $x_1=1.8$ and $x_2\approx1.7699$.

**Answer.** $x_1=1.8$; $x_2\approx1.7699$.
:::

## Application exercises

:::exercise A delivery drone
A drone takes off from a point $A$ with coordinates $(40, 30, 0)$ and flies in a straight line to a balcony at $B(160, 120, 80)$. Distances are in metres, and the $z$-axis points vertically upwards.
a) Find the distance $AB$. [2 marks]
b) The drone flies at a constant speed of $10$ m/s. Find the time taken and its velocity vector. [3 marks]
c) Find the angle between the path $AB$ and the horizontal. [2 marks]

::hint
**What you need:** velocity $=$ speed $\times$ unit vector of the direction; the vertical rise is the $z$-component.

**Steps:**
1. $\overrightarrow{AB}=120\mathbf{i}+90\mathbf{j}+80\mathbf{k}$.
2. Divide by $|\overrightarrow{AB}|$ and multiply by $10$.
3. $\sin\theta=\dfrac{\text{rise}}{AB}$.

::solution
a) We have $\overrightarrow{AB}=120\mathbf{i}+90\mathbf{j}+80\mathbf{k}$, so
$$AB=\sqrt{14400+8100+6400}=\sqrt{28900}=170.$$

b) The time is $\dfrac{170}{10}=17$ seconds. The velocity is $10$ times the unit vector of $\overrightarrow{AB}$:
$$\mathbf{v}=\frac{10}{170}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})=\frac{1}{17}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})\approx7.06\mathbf{i}+5.29\mathbf{j}+4.71\mathbf{k}.$$

c) The drone rises $80$ m over a path of $170$ m, so the angle $\theta$ with the horizontal satisfies $\sin\theta=\dfrac{80}{170}$, giving $\theta\approx28.1^\circ$.

So the flight is $170$ m long, takes $17$ s, and climbs at about $28.1^\circ$ to the horizontal.

**Answer.** a) $170$ m; b) $17$ s, $\dfrac{1}{17}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})$ m/s; c) $28.1^\circ$.
:::

:::exercise When will the two models agree?
A company models its monthly sales in two ways. After $t$ months, model $A$ predicts $50e^{0.1t}$ items and model $B$ predicts $20t+50$ items. Both give $50$ when $t=0$.
a) Show that the models agree again for a value of $t$ between $20$ and $25$. [2 marks]
b) Use the iteration $t_{n+1}=10\ln(0.4t_n+1)$ with $t_0=20$ to find $t_1$, $t_2$ and $t_3$, to $3$ decimal places. [3 marks]
c) Find the value of $t$ to $1$ decimal place, justifying your answer. [2 marks]

::hint
**What you need:** the models agree when $e^{0.1t}=0.4t+1$, that is when $f(t)=e^{0.1t}-0.4t-1=0$.

**Steps:**
1. Find $f(20)$ and $f(25)$.
2. Iterate with the "Ans" key.
3. Check the sign of $f$ at $23.35$ and $23.45$.

::solution
a) The models agree when $50e^{0.1t}=20t+50$, that is $e^{0.1t}=0.4t+1$. Let $f(t)=e^{0.1t}-0.4t-1$, which is continuous. We have $f(20)=e^2-9\approx-1.61<0$ and $f(25)=e^{2.5}-11\approx1.18>0$, so there is a root between $20$ and $25$.

b) Iterating from $t_0=20$: $t_1=10\ln9\approx21.972$, $t_2\approx22.812$, $t_3\approx23.150$.

c) We have $f(23.35)\approx-0.0105<0$ and $f(23.45)\approx0.0533>0$. There is a change of sign, so the root lies between $23.35$ and $23.45$.

So the models agree again when $t\approx23.4$, that is, after about $23$ months.

**Answer.** b) $21.972$, $22.812$, $23.150$; c) $t\approx23.4$.
:::

:::exercise Choosing a starting value
Let $f(x)=2x^3-3x^2-1$.
a) Show that $f(x)=0$ has a root between $1.6$ and $1.7$. [2 marks]
b) Explain why $x_0=1$ cannot be used as a starting value for the Newton–Raphson method. [2 marks]
c) Use the Newton–Raphson method with $x_0=1.7$ to find the root correct to $4$ decimal places. [4 marks]

::hint
**What you need:** $f'(x)=6x^2-6x$.

**Steps:**
1. Find $f(1.6)$ and $f(1.7)$.
2. Evaluate $f'(1)$.
3. Iterate until two iterates agree to $4$ decimal places, then check by a change of sign.

::solution
a) The polynomial $f$ is continuous, with $f(1.6)=8.192-7.68-1=-0.488<0$ and $f(1.7)=9.826-8.67-1=0.156>0$. There is a change of sign, so there is a root between $1.6$ and $1.7$.

b) We have $f'(x)=6x^2-6x$, so $f'(1)=0$. The tangent at $x=1$ is horizontal, so it does not meet the $x$-axis, and the formula would divide by zero.

c) The iteration is $x_{n+1}=x_n-\dfrac{2x_n^3-3x_n^2-1}{6x_n^2-6x_n}$. From $x_0=1.7$: $x_1\approx1.678151$, $x_2\approx1.677651$, $x_3\approx1.677651$.

Check: $f(1.67755)<0$ and $f(1.67775)>0$, since the root $1.677651\dots$ lies between them. So the root is $1.6777$ to $4$ decimal places.

**Answer.** c) $1.6777$.
:::

:::exercise Challenge: where two lines in a parallelogram cross
$OABC$ is a parallelogram with $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OC}=\mathbf{c}$. The point $M$ is the midpoint of $AB$, and the line $OM$ meets the diagonal $AC$ at $P$. Find the ratios $OP:PM$ and $AP:PC$. [6 marks]

::hint
**What you need:** write $\overrightarrow{OP}$ in two ways, using $\lambda$ along $OM$ and $\mu$ along $AC$; $\mathbf{a}$ and $\mathbf{c}$ are not parallel, so you can compare coefficients.

**Steps:**
1. $\overrightarrow{OM}=\mathbf{a}+\dfrac12\mathbf{c}$ (because $\overrightarrow{AB}=\overrightarrow{OC}$).
2. $\overrightarrow{OP}=\lambda\left(\mathbf{a}+\dfrac12\mathbf{c}\right)$ and $\overrightarrow{OP}=\mathbf{a}+\mu(\mathbf{c}-\mathbf{a})$.
3. Equate the coefficients of $\mathbf{a}$ and of $\mathbf{c}$.

::solution
Since $OABC$ is a parallelogram, $\overrightarrow{AB}=\overrightarrow{OC}=\mathbf{c}$. Then $\overrightarrow{OM}=\mathbf{a}+\dfrac12\mathbf{c}$ and $\overrightarrow{AC}=\mathbf{c}-\mathbf{a}$.

The point $P$ lies on $OM$, so $\overrightarrow{OP}=\lambda\left(\mathbf{a}+\dfrac12\mathbf{c}\right)$ for some $\lambda$. It also lies on $AC$, so $\overrightarrow{OP}=\mathbf{a}+\mu(\mathbf{c}-\mathbf{a})=(1-\mu)\mathbf{a}+\mu\mathbf{c}$ for some $\mu$.

Since $\mathbf{a}$ and $\mathbf{c}$ are not parallel, we can equate coefficients:
$$\lambda=1-\mu,\qquad\frac12\lambda=\mu.$$

Hence $\lambda=1-\dfrac12\lambda$, so $\lambda=\dfrac23$ and $\mu=\dfrac13$.

Since $\lambda=\dfrac23$, $OP=\dfrac23OM$, so $OP:PM=2:1$. Since $\mu=\dfrac13$, $AP=\dfrac13AC$, so $AP:PC=1:2$.

So $OP:PM=2:1$ and $AP:PC=1:2$.

**Answer.** $OP:PM=2:1$; $AP:PC=1:2$.
:::

:::quiz
::mc NB
The magnitude of $2\mathbf{i}-3\mathbf{j}+6\mathbf{k}$ is
A. $11$
B. $7$
C. $49$
D. $\sqrt{13}$
::key B
$\sqrt{4+9+36}=\sqrt{49}=7$. Option A adds the components without squaring; option C forgets the square root.

::mc TH
Let $f(x)=x^3-x-3$. Between which two consecutive integers does the equation $f(x)=0$ have a root?
A. $0$ and $1$
B. $-1$ and $0$
C. $2$ and $3$
D. $1$ and $2$
::key D
$f(1)=-3<0$ and $f(2)=3>0$, and $f$ is continuous, so there is a root between $1$ and $2$.

::mc TH
The Newton–Raphson method is applied to $f(x)=x^2-5$ with $x_0=2$. What is $x_1$?
A. $2.25$
B. $2.5$
C. $1.75$
D. $2.2$
::key A
$x_1=2-\dfrac{f(2)}{f'(2)}=2-\dfrac{-1}{4}=2.25$. Option C has the sign of $f(2)$ the wrong way round.

::mc VD
The iteration $x_{n+1}=2+\dfrac{1}{x_n}$ starts with $x_0=2$. What is $x_2$?
A. $2.5$
B. $2.25$
C. $2.4$
D. $2.4142$
::key C
$x_1=2+\dfrac12=2.5$, then $x_2=2+\dfrac{1}{2.5}=2.4$. Option A is $x_1$; option D is the limit $1+\sqrt2$.

::tf TH TH VD TH
The points $A$ and $B$ have coordinates $(1, 2, 3)$ and $(3, 0, 4)$. Decide whether each statement is true or false.
a) $\overrightarrow{AB}=2\mathbf{i}-2\mathbf{j}+\mathbf{k}$.
b) $AB=3$.
c) A unit vector in the direction of $\overrightarrow{AB}$ is $\dfrac19(2\mathbf{i}-2\mathbf{j}+\mathbf{k})$.
d) The midpoint of $AB$ is $(2, 1, 3.5)$.
::key T T F T
a) True: end minus start. b) True: $\sqrt{4+4+1}=3$. c) False: divide by the magnitude $3$, not by $9$. d) True.

::sa TH
Find the distance from the origin to the point $(2, 6, 9)$.
::key 11
$\sqrt{4+36+81}=\sqrt{121}=11$.

::sa VD
The Newton–Raphson method is applied to $x^3-10=0$ with $x_0=2$. Find $x_1$ (give your answer to 2 decimal places).
::key 2.17
$x_1=2-\dfrac{8-10}{12}=2+\dfrac16\approx2.17$.
:::
