---
title: Coordinate geometry in the plane
slug: plane-coordinate-geometry-grade-10
grade: 10
chapter: coordinate-geometry
description: A summary of lines, circles and the three conics in grade 10, seven problem types with worked examples, and practice with full solutions.
minutes: 150
---

:::goals
- Write the parametric and general equations of a line from the usual kinds of data.
- Decide how two lines are placed, find the angle between them and the distance from a point to a line.
- Recognise the equation of a circle, find its centre and radius, and write equations of circles and tangents.
- Read the foci, vertices and axis lengths of an ellipse, hyperbola or parabola from its standard equation, and write the standard equation from given data.
- Use coordinates to solve real problems about routes, radar coverage, arches and parabolic mirrors.
:::

A ship sails in a straight line past a lighthouse. Does it come within range of the radar, and if so, for how long? It sounds like a question for sailors, but once you lay a pair of axes over the sea it turns into one equation of a line, one equation of a circle and a few calculations. That is what this chapter gives you: it turns pictures into numbers, so you can answer with certainty without needing a perfect drawing.

This handbook gathers the whole chapter in one place. Read the Key facts first, paying attention to the lines that explain why a formula is true. Then work through the problem types one at a time: read the method and follow each example slowly, especially the way the solution is set out. Finally, try the practice exercises on paper. Open a hint only when you are really stuck, and open the solution only once you have an answer of your own.

## Key facts

### 1. Equations of a line

:::definition Direction vector and normal vector
- A **direction vector** of a line $\Delta$ is a vector $\vec{u}\neq\vec{0}$ whose line of action is parallel to or the same as $\Delta$.
- A **normal vector** of $\Delta$ is a vector $\vec{n}\neq\vec{0}$ whose line of action is perpendicular to $\Delta$.
- If $\vec{u}=(a, b)$ then $\vec{n}=(-b, a)$ (or $(b, -a)$) is a normal vector. Multiplying a direction (normal) vector by any non-zero number gives another direction (normal) vector.
:::

A line $\Delta$ passing through the point $M_0(x_0, y_0)$:

| Form | What you need | Equation |
|---|---|---|
| parametric | $\vec{u}=(a, b)$ | $\begin{cases}x=x_0+at\\ y=y_0+bt\end{cases}$ $(t\in\mathbb{R})$ |
| general | $\vec{n}=(A, B)$ | $A(x-x_0)+B(y-y_0)=0$, that is $Ax+By+C=0$ |
| gradient | gradient $k$ | $y=k(x-x_0)+y_0$ |

Why is the general form right? A point $M(x, y)$ lies on $\Delta$ exactly when $\overrightarrow{M_0M}=(x-x_0, y-y_0)$ is perpendicular to $\vec{n}$, that is when $\vec{n}\cdot\overrightarrow{M_0M}=0$. Conversely, the line $Ax+By+C=0$ always has normal vector $\vec{n}=(A, B)$ and direction vector $\vec{u}=(-B, A)$; if $B\neq0$, its gradient is $k=-\dfrac{A}{B}$.

The line through two points $A$, $B$ has direction vector $\overrightarrow{AB}$. Two parallel lines share their direction vectors and normal vectors; if $d\perp\Delta$, a direction vector of $d$ is a normal vector of $\Delta$.

### 2. Relative position, angles and distances

:::theorem Relative position of two lines
Let $d_1: a_1x+b_1y+c_1=0$ and $d_2: a_2x+b_2y+c_2=0$, with $\vec{n}_1=(a_1, b_1)$, $\vec{n}_2=(a_2, b_2)$.
- $d_1$ and $d_2$ intersect $\Leftrightarrow$ $\vec{n}_1$, $\vec{n}_2$ are not parallel ($a_1b_2-a_2b_1\neq0$). The point of intersection is the solution of the system formed by the two equations.
- $d_1\parallel d_2$ $\Leftrightarrow$ $\vec{n}_1$, $\vec{n}_2$ are parallel and the system has no solution.
- $d_1\equiv d_2$ $\Leftrightarrow$ the two equations are proportional (the system has infinitely many solutions).
:::

:::theorem Angles and distances
- The angle $\varphi$ between two lines ($0^\circ\le\varphi\le90^\circ$):
$$\cos\varphi=\frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|}=\frac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\cdot\sqrt{a_2^2+b_2^2}}.$$
You may use two direction vectors instead of two normal vectors. $d_1\perp d_2\Leftrightarrow a_1a_2+b_1b_2=0$.
- The distance from $M_0(x_0, y_0)$ to $\Delta: ax+by+c=0$:
$$d(M_0, \Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.$$
:::

The absolute value in the angle formula is there for a reason: depending on which way we point them, two normal vectors can make an angle of $\varphi$ or $180^\circ-\varphi$, but the angle between two lines is never obtuse. The distance between two parallel lines equals the distance from any point of one line to the other line.

### 3. Circles

:::definition Equation of a circle
The circle with centre $I(a, b)$ and radius $R>0$ has equation
$$(x-a)^2+(y-b)^2=R^2.$$
The equation $x^2+y^2-2ax-2by+c=0$ is the equation of a circle if and only if $a^2+b^2-c>0$; its centre is then $I(a, b)$ and $R=\sqrt{a^2+b^2-c}$.
:::

The condition $a^2+b^2-c>0$ comes from rewriting the equation as $(x-a)^2+(y-b)^2=a^2+b^2-c$: the left-hand side is never negative, so the right-hand side must be positive for a genuine circle.

:::theorem Tangents, and a line and a circle
- The tangent to the circle with centre $I(a, b)$ at a point $M_0(x_0, y_0)$ on the circle has normal vector $\overrightarrow{IM_0}$:
$$(x_0-a)(x-x_0)+(y_0-b)(y-y_0)=0.$$
- With $d=d(I, \Delta)$: $\Delta$ cuts the circle at two points when $d<R$, touches it when $d=R$, and misses it when $d>R$.
- When $d<R$, the chord cut off on $\Delta$ has length $2\sqrt{R^2-d^2}$.
:::

### 4. The three conics

Let $F_1$, $F_2$ be two points with $F_1F_2=2c$ (the **focal distance**). The ellipse and the hyperbola are defined by the sum and the difference of the distances to the two foci; the parabola is defined by one focus $F$ and a **directrix** $\Delta$ not passing through $F$.

| | Ellipse | Hyperbola | Parabola |
|---|---|---|---|
| definition | $MF_1+MF_2=2a$ $(a>c)$ | $\lvert MF_1-MF_2\rvert=2a$ $(a<c)$ | $MF=d(M, \Delta)$ |
| standard equation | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$ | $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ $(a, b>0)$ | $y^2=2px$ $(p>0)$ |
| relation | $c^2=a^2-b^2$ | $c^2=a^2+b^2$ | |
| foci | $(\pm c, 0)$ | $(\pm c, 0)$ | $F\left(\dfrac p2, 0\right)$ |
| vertices | $(\pm a, 0)$, $(0, \pm b)$ | $(\pm a, 0)$ | $O(0, 0)$ |
| other features | major axis $2a$, minor axis $2b$ | asymptotes $y=\pm\dfrac bax$ | directrix $x=-\dfrac p2$ |

The ellipse and the hyperbola are symmetric about both $Ox$ and $Oy$; the parabola $y^2=2px$ is symmetric about $Ox$. For a point $M(x, y)$ on the ellipse, the **focal radii** are
$$MF_1=a+\frac cax,\qquad MF_2=a-\frac cax;$$
for $M(x, y)$ on the parabola, $MF=x+\dfrac p2$ (because $MF$ equals the distance from $M$ to the directrix).

To recognise a conic, first rewrite the equation so that the right-hand side is $1$ (for an ellipse or hyperbola), and only then read off $a^2$ and $b^2$.

## Common problem types

### Type 1. Writing the equation of a line

**Method.**
1. Find a point the line passes through.
2. Find a direction vector $\vec{u}$ (for the parametric equation) or a normal vector $\vec{n}$ (for the general equation); switch between them using $\vec{u}=(a, b)\Rightarrow\vec{n}=(-b, a)$.
3. Parallel: keep the same direction and normal vectors. Perpendicular: a direction vector of one line is a normal vector of the other.

:::example Lines in a triangle
Triangle $ABC$ has $A(1, 3)$, $B(-1, -1)$, $C(5, 1)$.

a) Write a parametric equation of the line $BC$.

b) Write the general equation of the altitude $AH$ of the triangle.

c) Write the general equation of the line $d$ through $A$ parallel to $BC$.

**Solution.** We have $\overrightarrow{BC}=(6, 2)=2(3, 1)$, so $\vec{u}=(3, 1)$ is a direction vector of $BC$.

a) The line $BC$ passes through $B(-1, -1)$ and has direction vector $\vec{u}=(3, 1)$, so a parametric equation is
$$\begin{cases}x=-1+3t\\ y=-1+t\end{cases}\quad(t\in\mathbb{R}).$$

b) The altitude $AH$ is perpendicular to $BC$, so it has normal vector $\vec{u}=(3, 1)$. It passes through $A(1, 3)$, so its equation is
$$3(x-1)+1\cdot(y-3)=0\iff 3x+y-6=0.$$

c) The line $BC$ has normal vector $(1, -3)$. Since $d\parallel BC$, the line $d$ also has normal vector $\vec{n}=(1, -3)$. It passes through $A(1, 3)$, so its equation is
$$1\cdot(x-1)-3(y-3)=0\iff x-3y+8=0.$$

So $BC: \begin{cases}x=-1+3t\\ y=-1+t\end{cases}$, the altitude is $AH: 3x+y-6=0$ and $d: x-3y+8=0$.
:::

:::warning Mixing up direction and normal vectors
Given $\vec{u}=(3, 1)$, many students immediately write $3(x-x_0)+(y-y_0)=0$ for the very line that has direction vector $\vec{u}$. The general equation needs a **normal** vector, so switch to $\vec{n}=(1, -3)$ first. Each time you write an equation, ask yourself: is the vector I am holding parallel or perpendicular to the line?
:::

### Type 2. Relative position and the angle between two lines

**Method.**
1. Put both lines in general form (or substitute the parametric equation of one line into the equation of the other).
2. Compare the two normal vectors; solve the system if you need the point of intersection.
3. Find the angle with the $\cos\varphi$ formula; the lines are perpendicular when the dot product of the normal vectors is $0$.

:::example Intersection, angle and a parameter
Consider the lines $d_1: x-2y+5=0$ and $d_2: \begin{cases}x=2+t\\ y=1+3t\end{cases}$.

a) Show that $d_1$ and $d_2$ intersect, find their point of intersection and the angle between them.

b) Find $m$ such that the line $d_3: mx+y-1=0$ is perpendicular to $d_1$; parallel to $d_1$.

**Solution.** a) Substituting $x=2+t$, $y=1+3t$ into the equation of $d_1$ gives
$$(2+t)-2(1+3t)+5=0\iff -5t+5=0\iff t=1.$$
The equation has exactly one solution, so $d_1$ and $d_2$ meet at the point with $t=1$, namely $(3, 4)$.

The line $d_2$ has direction vector $(1, 3)$, so it has normal vector $\vec{n}_2=(3, -1)$; also $\vec{n}_1=(1, -2)$. We have
$$\cos\varphi=\frac{|1\cdot3+(-2)\cdot(-1)|}{\sqrt{1+4}\cdot\sqrt{9+1}}=\frac{5}{\sqrt{50}}=\frac{\sqrt2}{2},$$
hence $\varphi=45^\circ$.

b) The line $d_3$ has normal vector $\vec{n}_3=(m, 1)$.

We have $d_3\perp d_1\iff\vec{n}_1\cdot\vec{n}_3=0\iff m-2=0\iff m=2$.

If $d_3\parallel d_1$ then $\vec{n}_3$ is parallel to $\vec{n}_1$: $\dfrac{m}{1}=\dfrac{1}{-2}$, that is $m=-\dfrac12$. Then $d_3: -\dfrac12x+y-1=0$, or $x-2y+2=0$; this equation is not proportional to $x-2y+5=0$, so $d_3\parallel d_1$ (and they do not coincide).

So $d_1$ meets $d_2$ at $(3, 4)$ at an angle of $45^\circ$; $d_3\perp d_1$ when $m=2$ and $d_3\parallel d_1$ when $m=-\dfrac12$.
:::

:::warning The angle between two lines is never obtuse
If you forget the absolute value in the numerator, you may get $\cos\varphi<0$ and an obtuse angle. The angle between two lines always lies in $[0^\circ, 90^\circ]$.
:::

### Type 3. Distance from a point to a line

**Method.**
1. Put the line in general form $ax+by+c=0$.
2. Substitute the coordinates of the point into the left-hand side, take the absolute value and divide by $\sqrt{a^2+b^2}$.
3. If the point is unknown, write its coordinates in terms of one unknown and solve the equation with the absolute value.

:::example Finding points at a given distance from a line
Consider the line $\Delta: 3x-4y+2=0$.

a) Find the distance from the point $A(2, -1)$ to $\Delta$.

b) Find the points $M$ on the axis $Oy$ such that $d(M, \Delta)=2$.

**Solution.** a) By the distance formula,
$$d(A, \Delta)=\frac{|3\cdot2-4\cdot(-1)+2|}{\sqrt{3^2+(-4)^2}}=\frac{12}{5}.$$

b) The point $M$ lies on $Oy$, so $M(0, y)$. We have
$$d(M, \Delta)=\frac{|-4y+2|}{5}=2\iff|-4y+2|=10.$$
Hence $-4y+2=10$ or $-4y+2=-10$, that is $y=-2$ or $y=3$.

So $d(A, \Delta)=\dfrac{12}{5}$, and there are two such points, $M(0, -2)$ and $M(0, 3)$.
:::

### Type 4. The equation of a circle

**Method.**
1. To recognise it: rewrite as $x^2+y^2-2ax-2by+c=0$ (coefficients of $x^2$ and $y^2$ equal to $1$), check $a^2+b^2-c>0$, then read off the centre $I(a, b)$ and $R=\sqrt{a^2+b^2-c}$.
2. To write it: find the centre and the radius (the centre is the midpoint of a diameter; the radius is the distance from the centre to a tangent, and so on).
3. Through three points: substitute into the expanded form to get a system in the three unknowns $a$, $b$, $c$.

:::example An equation with a parameter
Consider the equation $x^2+y^2-4x+2y+m=0$ $(1)$.

a) Find $m$ such that $(1)$ is the equation of a circle.

b) For $m=-4$, find the centre and the radius of the circle.

**Solution.** Matching $(1)$ with $x^2+y^2-2ax-2by+c=0$ gives $-2a=-4$, $-2b=2$, $c=m$, that is $a=2$, $b=-1$, $c=m$.

a) $(1)$ is the equation of a circle if and only if
$$a^2+b^2-c>0\iff 4+1-m>0\iff m<5.$$

b) For $m=-4$ (which satisfies $m<5$), the circle has centre $I(2, -1)$ and radius $R=\sqrt{4+1+4}=3$.

So $(1)$ is the equation of a circle when $m<5$; for $m=-4$ the centre is $I(2, -1)$ and $R=3$.
:::

:::example A circle through three points
Write the equation of the circle $(C)$ through the three points $A(5, 5)$, $B(-2, 4)$, $C(2, -4)$.

**Solution.** Let $(C)$ have equation $x^2+y^2-2ax-2by+c=0$ (with $a^2+b^2-c>0$). Substituting the coordinates of the three points gives the system
$$\begin{cases}50-10a-10b+c=0\\ 20+4a-8b+c=0\\ 20-4a+8b+c=0.\end{cases}$$

Adding the last two equations: $40+2c=0$, so $c=-20$. Subtracting them: $8a-16b=0$, so $a=2b$.

Substituting into the first equation: $50-20b-10b-20=0$, hence $b=1$, $a=2$.

We have $a^2+b^2-c=4+1+20=25>0$ (as required), so the centre is $I(2, 1)$ and the radius is $R=5$.

So $(C): (x-2)^2+(y-1)^2=25$.
:::

:::warning Wrong signs for the centre
The circle $(x+2)^2+(y-3)^2=16$ has centre $(-2, 3)$, not $(2, -3)$, because $x+2=x-(-2)$. Also remember that the right-hand side is $R^2$: for a radius of $2\sqrt2$ the right-hand side is $8$.
:::

### Type 5. Tangents, and a line and a circle

**Method.**
1. Tangent at a point $M_0$ on the circle: check that $M_0$ lies on the circle, then use $\overrightarrow{IM_0}$ as the normal vector.
2. Position of $\Delta$ relative to the circle: compute $d=d(I, \Delta)$ and compare it with $R$.
3. Tangent parallel (perpendicular) to a given line: write the form of the tangent with one unknown coefficient, then solve $d(I, \Delta)=R$.

:::example A tangent and a chord
Consider the circle $(C): (x-2)^2+(y+1)^2=10$ and the point $M(3, 2)$.

a) Write the equation of the tangent to $(C)$ at $M$.

b) Show that the line $\Delta: x-3y+5=0$ touches $(C)$.

c) Find the length of the chord that $(C)$ cuts off on the axis $Ox$.

**Solution.** The circle $(C)$ has centre $I(2, -1)$ and radius $R=\sqrt{10}$.

a) We have $(3-2)^2+(2+1)^2=1+9=10$, so $M$ lies on $(C)$. The tangent at $M$ has normal vector $\overrightarrow{IM}=(1, 3)$, so its equation is
$$1\cdot(x-3)+3(y-2)=0\iff x+3y-9=0.$$

b) We have
$$d(I, \Delta)=\frac{|2-3\cdot(-1)+5|}{\sqrt{1+9}}=\frac{10}{\sqrt{10}}=\sqrt{10}=R,$$
so $\Delta$ touches $(C)$.

c) The axis $Ox$ has equation $y=0$, so $d(I, Ox)=|-1|=1<R$. The length of the chord is
$$2\sqrt{R^2-d^2}=2\sqrt{10-1}=6.$$

So the tangent at $M$ is $x+3y-9=0$, $\Delta$ touches $(C)$, and $(C)$ cuts off a chord of length $6$ on $Ox$.
:::

### Type 6. Ellipse, hyperbola, parabola: recognising them and writing the standard equation

**Method.**
1. Rewrite the equation in standard form (right-hand side $1$ for an ellipse or hyperbola; the form $y^2=2px$ for a parabola).
2. Read off $a$, $b$ (or $p$), then find $c$ with the right relation for each curve: ellipse $c^2=a^2-b^2$, hyperbola $c^2=a^2+b^2$.
3. To write the equation from data: turn each piece of data into an equation in $a^2$, $b^2$ (or $p$), solve, and substitute into the standard form.

:::example Reading the features of a conic
Which conic does each equation describe? Find its foci and vertices.

a) $16x^2-9y^2=144$.

b) $y^2=6x$.

c) $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$.

**Solution.** a) Dividing both sides by $144$ gives $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$. This is a hyperbola with $a=3$, $b=4$, so $c^2=a^2+b^2=25$, $c=5$. The hyperbola has foci $(\pm5, 0)$, vertices $(\pm3, 0)$ and asymptotes $y=\pm\dfrac43x$.

b) This is a parabola with $2p=6$, that is $p=3$. Its focus is $F\left(\dfrac32, 0\right)$, its vertex is $O(0, 0)$ and its directrix is $x=-\dfrac32$.

c) This is an ellipse with $a=6$, $b=2\sqrt5$, so $c^2=a^2-b^2=36-20=16$, $c=4$. The ellipse has foci $(\pm4, 0)$ and vertices $(\pm6, 0)$, $(0, \pm2\sqrt5)$.

So a) is a hyperbola, b) is a parabola and c) is an ellipse, with the foci and vertices found above.
:::

:::example Writing the standard equation from data
Write the standard equation of:

a) the ellipse with focal distance $8$ passing through the point $(0, 3)$;

b) the hyperbola with a vertex at $(2, 0)$ passing through the point $(4, 3)$;

c) the parabola with directrix $x=-\dfrac52$.

**Solution.** a) Let the ellipse be $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$. The focal distance is $2c=8$, so $c=4$. Substituting $(0, 3)$ gives $\dfrac{9}{b^2}=1$, so $b^2=9$. Hence $a^2=b^2+c^2=9+16=25$.

b) Let the hyperbola be $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$. The vertex $(2, 0)$ gives $a=2$. Substituting $(4, 3)$ gives
$$\frac{16}{4}-\frac{9}{b^2}=1\iff\frac{9}{b^2}=3\iff b^2=3.$$

c) Let the parabola be $y^2=2px$ $(p>0)$. The directrix is $x=-\dfrac p2=-\dfrac52$, so $p=5$.

So a) $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$; b) $\dfrac{x^2}{4}-\dfrac{y^2}{3}=1$; c) $y^2=10x$.
:::

:::warning Mixing up the relations between $a$, $b$, $c$
Ellipse: $a$ is the largest, $c^2=a^2-b^2$. Hyperbola: $c$ is the largest, $c^2=a^2+b^2$. Parabola: the focus is at $\dfrac p2$, not at $p$; for example $y^2=8x$ has focus $(2, 0)$.
:::

### Type 7. Real-life problems

**Method.**
1. Choose convenient axes (usually with the origin at the centre of symmetry or at a vertex), and state the unit.
2. Translate the data into points, lines, circles or conics, and write their equations.
3. Calculate, then answer the question in words, with units.

:::example A lorry in a semi-elliptical tunnel
The cross-section of a tunnel is half an ellipse. It is $20$ m wide at the base, and its highest point is $8$ m above the road.

a) Choose axes and write the equation of the ellipse containing the cross-section.

b) Find the height of the tunnel at a point on the road $6$ m from the centre of the base.

c) A lorry's load is $4.8$ m high. At most how far from the centre of the base can the outer side of the lorry be for it to get through?

**Solution.** a) Put the origin $O$ at the centre of the base, the axis $Ox$ along the road and the axis $Oy$ pointing up, with the metre as unit. The ellipse has $2a=20$ and $b=8$, so $a=10$, and its equation is
$$\frac{x^2}{100}+\frac{y^2}{64}=1\quad(y\ge0).$$

b) Substituting $x=6$ gives $\dfrac{y^2}{64}=1-\dfrac{36}{100}=\dfrac{16}{25}$, hence $y=8\cdot\dfrac45=6.4$.

c) The lorry gets through when, at the position of its outer side, the tunnel is at least $4.8$ m high. Substituting $y=4.8$:
$$\frac{x^2}{100}=1-\frac{4.8^2}{64}=1-0.36=0.64\iff x^2=64\iff x=\pm8.$$
The height of the tunnel decreases as we move away from the centre, so we need $|x|\le8$.

So the ellipse is $\dfrac{x^2}{100}+\dfrac{y^2}{64}=1$; $6$ m from the centre the tunnel is $6.4$ m high; the outer side of the lorry must be no more than $8$ m from the centre of the base.
:::

## Practice

### Basic

:::exercise
The line $d$ passes through $A(2, -1)$ and has direction vector $\vec{u}=(3, 4)$.

a) Write a parametric equation and the general equation of $d$.

b) Does each of the points $B(8, 7)$, $C(5, 2)$ lie on $d$?

::hint
**What you need:** if $\vec{u}=(a, b)$ then $\vec{n}=(b, -a)$ is a normal vector; a point lies on a line when its coordinates satisfy the equation.

**Steps:**
1. Write the parametric equation from $A$ and $\vec{u}$.
2. Switch to $\vec{n}=(4, -3)$ to write the general equation.
3. Substitute the coordinates of $B$ and $C$ into the general equation.

::solution
a) The line $d$ passes through $A(2, -1)$ and has direction vector $\vec{u}=(3, 4)$, so a parametric equation is $\begin{cases}x=2+3t\\ y=-1+4t\end{cases}$ $(t\in\mathbb{R})$.

The line $d$ has normal vector $\vec{n}=(4, -3)$, so its general equation is
$$4(x-2)-3(y+1)=0\iff 4x-3y-11=0.$$

b) Substituting $B(8, 7)$: $4\cdot8-3\cdot7-11=0$, so $B\in d$.

Substituting $C(5, 2)$: $4\cdot5-3\cdot2-11=3\neq0$, so $C\notin d$.

So $d: \begin{cases}x=2+3t\\ y=-1+4t\end{cases}$, or $4x-3y-11=0$; the point $B$ lies on $d$ and the point $C$ does not.

**Answer.** $4x-3y-11=0$; $B\in d$, $C\notin d$.
:::

:::exercise
Consider the circle $(C): x^2+y^2+4x-6y-12=0$.

a) Find the centre and the radius of $(C)$.

b) Is the point $A(1, 7)$ inside, on or outside $(C)$?

::hint
**What you need:** $x^2+y^2-2ax-2by+c=0$ has centre $(a, b)$ and $R=\sqrt{a^2+b^2-c}$; compare $IA$ with $R$.

**Steps:**
1. From $-2a=4$, $-2b=-6$ find $a$, $b$; read off $c$.
2. Find $R$.
3. Find $IA^2$ and compare it with $R^2$.

::solution
a) Matching with $x^2+y^2-2ax-2by+c=0$, we have $a=-2$, $b=3$, $c=-12$. We have $a^2+b^2-c=4+9+12=25>0$, so $(C)$ has centre $I(-2, 3)$ and radius $R=5$.

b) We have $IA^2=(1+2)^2+(7-3)^2=9+16=25=R^2$, so $IA=R$.

So $(C)$ has centre $I(-2, 3)$ and radius $5$, and the point $A$ lies on $(C)$.

**Answer.** $I(-2, 3)$, $R=5$; $A$ lies on $(C)$.
:::

:::exercise
Consider the ellipse $(E): 4x^2+25y^2=100$. Find the lengths of the major axis and the minor axis, the focal distance, and the coordinates of the vertices and the foci of $(E)$.

::hint
**What you need:** the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ has major axis $2a$, minor axis $2b$, and $c^2=a^2-b^2$.

**Steps:**
1. Divide both sides by $100$.
2. Read off $a$, $b$ and find $c$.

::solution
Dividing both sides by $100$ gives
$$\frac{x^2}{25}+\frac{y^2}{4}=1.$$

Hence $a=5$, $b=2$ and $c^2=a^2-b^2=25-4=21$, so $c=\sqrt{21}$.

So $(E)$ has major axis $10$, minor axis $4$ and focal distance $2\sqrt{21}$; its vertices are $(\pm5, 0)$, $(0, \pm2)$ and its foci are $(\pm\sqrt{21}, 0)$.

**Answer.** $2a=10$, $2b=4$, $2c=2\sqrt{21}$; vertices $(\pm5, 0)$, $(0, \pm2)$; foci $(\pm\sqrt{21}, 0)$.
:::

:::exercise
a) Find the angle between the lines $d_1: x+2y-5=0$ and $d_2: 3x+y+2=0$.

b) Find the distance from the point $M(1, -2)$ to the line $\Delta: 3x-4y+4=0$.

::hint
**What you need:** $\cos\varphi=\dfrac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\sqrt{a_2^2+b_2^2}}$; $d(M, \Delta)=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.

**Steps:**
1. Read off $\vec{n}_1=(1, 2)$, $\vec{n}_2=(3, 1)$ and use the angle formula.
2. Substitute the coordinates of $M$ into the distance formula.

::solution
a) We have $\vec{n}_1=(1, 2)$, $\vec{n}_2=(3, 1)$, so
$$\cos\varphi=\frac{|1\cdot3+2\cdot1|}{\sqrt5\cdot\sqrt{10}}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2},$$
hence $\varphi=45^\circ$.

b) We have
$$d(M, \Delta)=\frac{|3\cdot1-4\cdot(-2)+4|}{\sqrt{9+16}}=\frac{15}{5}=3.$$

So the angle between $d_1$ and $d_2$ is $45^\circ$, and $d(M, \Delta)=3$.

**Answer.** a) $45^\circ$; b) $3$.
:::

### Applying

:::exercise
Triangle $ABC$ has $A(1, 2)$, $B(4, -2)$, $C(1, -6)$.

a) Write the general equation of the line $BC$.

b) Find the length of the altitude from $A$ and the area of triangle $ABC$.

::hint
**What you need:** the altitude from $A$ has length $d(A, BC)$; $S=\dfrac12\cdot BC\cdot d(A, BC)$.

**Steps:**
1. Find $\overrightarrow{BC}$ and deduce a normal vector of $BC$.
2. Find $d(A, BC)$ and $BC$.
3. Use the area formula.

::solution
a) We have $\overrightarrow{BC}=(-3, -4)$, so the line $BC$ has normal vector $\vec{n}=(4, -3)$. The line $BC$ passes through $B(4, -2)$, so its equation is
$$4(x-4)-3(y+2)=0\iff 4x-3y-22=0.$$

b) The length of the altitude from $A$ is
$$d(A, BC)=\frac{|4\cdot1-3\cdot2-22|}{\sqrt{16+9}}=\frac{24}{5}.$$

We have $BC=\sqrt{(-3)^2+(-4)^2}=5$, so
$$S_{ABC}=\frac12\cdot5\cdot\frac{24}{5}=12.$$

So $BC: 4x-3y-22=0$, the altitude from $A$ has length $\dfrac{24}{5}$ and the area of the triangle is $12$.

**Answer.** $4x-3y-22=0$; $h_A=\dfrac{24}{5}$; $S=12$.
:::

:::exercise
Write the equation of the circle $(C)$ with centre $I(2, -1)$ that touches the line $\Delta: 3x+4y+8=0$. Find the coordinates of the point of contact $H$.

::hint
**What you need:** $(C)$ touches $\Delta$ when $R=d(I, \Delta)$; the point of contact is the foot of the perpendicular from $I$ to $\Delta$.

**Steps:**
1. Find $R=d(I, \Delta)$.
2. Write a parametric equation of the line through $I$ perpendicular to $\Delta$.
3. Find where that line meets $\Delta$.

::solution
Since $(C)$ touches $\Delta$,
$$R=d(I, \Delta)=\frac{|3\cdot2+4\cdot(-1)+8|}{\sqrt{9+16}}=\frac{10}{5}=2.$$
Therefore $(C): (x-2)^2+(y+1)^2=4$.

The point of contact $H$ is the foot of the perpendicular from $I$ to $\Delta$. The line through $I$ perpendicular to $\Delta$ has direction vector $(3, 4)$: $\begin{cases}x=2+3t\\ y=-1+4t.\end{cases}$

Substituting into the equation of $\Delta$:
$$3(2+3t)+4(-1+4t)+8=0\iff 25t+10=0\iff t=-\frac25.$$
Hence $H\left(2-\dfrac65, -1-\dfrac85\right)=\left(\dfrac45, -\dfrac{13}{5}\right)$.

So $(C): (x-2)^2+(y+1)^2=4$ and the point of contact is $H\left(\dfrac45, -\dfrac{13}{5}\right)$.

**Answer.** $(x-2)^2+(y+1)^2=4$; $H\left(\dfrac45, -\dfrac{13}{5}\right)$.
:::

:::exercise
Consider the circle $(C): x^2+y^2-2x+4y-20=0$ and the line $d: 3x-4y+1=0$. Write the equations of the tangents to $(C)$ that are parallel to $d$.

::hint
**What you need:** a line parallel to $d$ has the form $3x-4y+c=0$ $(c\neq1)$; it is a tangent when its distance from the centre equals $R$.

**Steps:**
1. Find the centre and the radius of $(C)$.
2. Let the tangent be $\Delta: 3x-4y+c=0$ and solve $d(I, \Delta)=R$.
3. Check the condition $c\neq1$.

::solution
The circle $(C)$ has $a=1$, $b=-2$, $c=-20$, so its centre is $I(1, -2)$ and $R=\sqrt{1+4+20}=5$.

A tangent $\Delta$ parallel to $d$ has the form $3x-4y+c=0$ with $c\neq1$. The condition for tangency is
$$d(I, \Delta)=\frac{|3\cdot1-4\cdot(-2)+c|}{5}=5\iff|11+c|=25.$$

Hence $11+c=25$ or $11+c=-25$, that is $c=14$ or $c=-36$ (both satisfy $c\neq1$).

So there are two tangents, $3x-4y+14=0$ and $3x-4y-36=0$.

**Answer.** $3x-4y+14=0$ and $3x-4y-36=0$.
:::

:::exercise
Write the standard equation of the ellipse $(E)$ that has a vertex at $A_1(-3, 0)$ and passes through the point $M\left(2, \dfrac53\right)$. Find the foci $F_1$, $F_2$ (with $F_1$ having a negative $x$-coordinate) and find $MF_1$, $MF_2$.

::hint
**What you need:** $(E): \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ has vertices $(\pm a, 0)$; the focal radii are $MF_1=a+\dfrac cax$, $MF_2=a-\dfrac cax$.

**Steps:**
1. Deduce $a$ from the vertex $A_1$.
2. Substitute the coordinates of $M$ to find $b^2$, then find $c$.
3. Use the focal radius formulas with $x=2$.

::solution
Let $(E): \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$. The vertex $A_1(-3, 0)$ lies on $Ox$, so $a=3$.

Substituting $M\left(2, \dfrac53\right)$ into the equation of $(E)$:
$$\frac49+\frac{25}{9b^2}=1\iff\frac{25}{9b^2}=\frac59\iff b^2=5.$$

Hence $c^2=a^2-b^2=9-5=4$, $c=2$, so $F_1(-2, 0)$, $F_2(2, 0)$.

By the focal radius formulas with $x=2$:
$$MF_1=3+\frac23\cdot2=\frac{13}{3},\qquad MF_2=3-\frac23\cdot2=\frac53.$$

Check: $MF_1+MF_2=6=2a$.

So $(E): \dfrac{x^2}{9}+\dfrac{y^2}{5}=1$, $F_1(-2, 0)$, $F_2(2, 0)$, $MF_1=\dfrac{13}{3}$ and $MF_2=\dfrac53$.

**Answer.** $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$; $MF_1=\dfrac{13}{3}$, $MF_2=\dfrac53$.
:::

:::exercise
The mirror of a headlamp has a parabolic cross-section. The opening of the mirror is $24$ cm wide and the mirror is $8$ cm deep. The bulb is placed at the focus of the parabola.

a) Choose axes with the origin at the vertex of the parabola and $Ox$ along its axis of symmetry, and write the standard equation of the parabola.

b) How many centimetres from the vertex of the mirror is the bulb?

::hint
**What you need:** the parabola $y^2=2px$ has focus $F\left(\dfrac p2, 0\right)$.

**Steps:**
1. The rim of the mirror is the point $(8, 12)$ on the parabola.
2. Substitute into $y^2=2px$ to find $p$.
3. The focus is $\dfrac p2$ from the vertex.

::solution
a) With these axes (unit: cm), the parabola has equation $y^2=2px$ $(p>0)$. The rim of the mirror is $12$ cm from the axis of symmetry and $8$ cm from the vertex along the axis, so the point $(8, 12)$ lies on the parabola:
$$12^2=2p\cdot8\iff 144=16p\iff p=9.$$
Therefore the parabola is $y^2=18x$.

b) The focus is $F\left(\dfrac92, 0\right)$, so the bulb is $\dfrac92=4.5$ cm from the vertex.

So the parabola is $y^2=18x$ and the bulb is placed $4.5$ cm from the vertex of the mirror.

**Answer.** a) $y^2=18x$; b) $4.5$ cm.
:::

### Challenge

:::exercise
A lighthouse stands at the origin $O(0, 0)$, and its radar tracks everything within $10$ km of it (the unit on both axes is the kilometre). A ship leaves $A(-10, 15)$ and sails in a straight line at a constant speed of $20$ km/h in the direction of the vector $\vec{u}=(4, -3)$.

a) Write a parametric equation giving the position of the ship after $t$ hours, and the general equation of its route.

b) Find the shortest distance from the lighthouse to the ship's route.

c) How many minutes after setting off does the ship enter the radar range, and how long does it stay inside it?

::hint
**What you need:** each hour the ship moves by a vector in the direction of $\vec{u}$ with length $20$; the distance from a point to a line; the ship is in range when $OM\le10$.

**Steps:**
1. $|\vec{u}|=5$, so the displacement each hour is $4\vec{u}=(16, -12)$.
2. Convert the parametric equation to general form and find the distance from $O$.
3. Solve $OM^2=100$ for $t$.

::solution
a) We have $|\vec{u}|=\sqrt{16+9}=5$, so each hour the ship moves by the vector $4\vec{u}=(16, -12)$, of length $20$. The position of the ship after $t$ hours is
$$M(t): \begin{cases}x=-10+16t\\ y=15-12t\end{cases}\quad(t\ge0).$$
The route has normal vector $(3, 4)$ and passes through $A(-10, 15)$, so its equation is $3(x+10)+4(y-15)=0$, that is $3x+4y-30=0$.

b) The shortest distance is
$$d(O, \Delta)=\frac{|3\cdot0+4\cdot0-30|}{\sqrt{9+16}}=6\ \text{(km)}.$$

c) At the start $OA=\sqrt{100+225}=5\sqrt{13}>10$, so the ship is out of range. The ship is exactly on the edge of the radar range when $OM^2=100$:
$$(-10+16t)^2+(15-12t)^2=100\iff 400t^2-680t+225=0\iff 80t^2-136t+45=0.$$
This equation has two solutions, $t_1=\dfrac{9}{20}$ and $t_2=\dfrac54$. Since $6<10$, the ship is within range between these two times.

We have $t_1=\dfrac{9}{20}$ hours $=27$ minutes and $t_2-t_1=\dfrac54-\dfrac{9}{20}=\dfrac45$ hours $=48$ minutes.

Check: the chord that the circle with centre $O$ and radius $10$ cuts off on the route has length $2\sqrt{100-36}=16$ km, which takes $\dfrac{16}{20}=\dfrac45$ hours at $20$ km/h.

So the shortest distance is $6$ km; the ship enters the radar range after $27$ minutes and stays in it for $48$ minutes.

**Answer.** a) $x=-10+16t$, $y=15-12t$; $3x+4y-30=0$; b) $6$ km; c) after $27$ minutes, in range for $48$ minutes.
:::

:::exercise
Consider the circle $(C): x^2+y^2-2x-4y-4=0$ and the line $\Delta: x-y+m=0$. Find $m$ such that $\Delta$ cuts $(C)$ at two points $A$, $B$ with $AB=2\sqrt7$.

::hint
**What you need:** when $d=d(I, \Delta)<R$, the chord has length $2\sqrt{R^2-d^2}$.

**Steps:**
1. Find the centre $I$ and the radius $R$.
2. Deduce $d(I, \Delta)$ from $AB=2\sqrt7$.
3. Solve the equation with the absolute value for $m$.

::solution
The circle $(C)$ has centre $I(1, 2)$ and radius $R=\sqrt{1+4+4}=3$.

Let $d=d(I, \Delta)$. Since $AB=2\sqrt{R^2-d^2}=2\sqrt7$, we get $R^2-d^2=7$, hence $d^2=2$, $d=\sqrt2$ (which satisfies $d<R$).

We have
$$d(I, \Delta)=\frac{|1-2+m|}{\sqrt{1+1}}=\frac{|m-1|}{\sqrt2}=\sqrt2\iff|m-1|=2.$$

Hence $m-1=2$ or $m-1=-2$, that is $m=3$ or $m=-1$.

So $m=3$ or $m=-1$.

**Answer.** $m\in\{-1, 3\}$.
:::

## A last word

The whole chapter turns on one idea: every figure is a condition about distance, and distance can be computed from coordinates. A line needs a point and a direction, a circle needs a centre and a radius, and the three conics need $a$, $b$, $c$ or $p$ together with the right relation between them. If something still feels shaky, go back to the lessons [Equation of a line](lesson:equation-of-a-line), [Relative position of two lines, angles and distances](lesson:lines-angles-distances), [Circles in the coordinate plane](lesson:circles) or [The three conic sections](lesson:conic-sections). Then redo the exercises where you needed a hint the first time; solving on your own a problem that once tripped you up is the surest way to remember it.
