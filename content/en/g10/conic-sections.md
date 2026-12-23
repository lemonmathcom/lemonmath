---
title: The three conic sections
description: Meet the ellipse, hyperbola and parabola as sets of points, learn their standard equations, foci and asymptotes, and find the equation from given data.
minutes: 28
---

:::goals
- Describe the ellipse, the hyperbola and the parabola by the distances that define them.
- Read off $a$, $b$, $c$, the foci and the vertices from a standard equation.
- Write the equation of a conic from given data.
- Recognise conics in real life.
:::

:::guess
Put two pins $8$ cm apart, tie the ends of a $10$ cm string to them, and draw round with a pencil keeping the string tight. The shape is $10$ cm across at its widest. How wide is it at its narrowest: $8$ cm, $6$ cm or $2$ cm?
::reveal
It is $6$ cm. You have drawn an ellipse with $2a=10$ and focal distance $2c=8$, so $b=\sqrt{a^2-c^2}=\sqrt{25-16}=3$ and the minor axis is $2b=6$ cm. Move the pins closer and the ellipse gets rounder; move them apart and it gets flatter.
:::

Picture a gardener marking out an oval flower bed. He places two stakes $8$ m apart and ties one end of a $10$ m rope to each stake. He pulls the rope tight with a stick and keeps it taut as he moves the stick all the way round. The tip traces a closed curve. How long and how wide is the bed, and what equation describes its outline?

The curve is an **ellipse**. Imagine stopping the stick anywhere along the outline. The two stretches of rope from the stick to the stakes may have different lengths, but together they always add up to the length of the rope. The ellipse, hyperbola and parabola form the family of **conic sections**. Look for an ellipse in a planetary orbit, a parabola in a cross-section through the axis of a satellite dish and a hyperbola in the outline of some cooling towers. For each curve, we will use a relationship between distances to build its equation.

## The ellipse

### Explore: a constant sum of two distances

To keep the coordinates simple, put the origin halfway between the stakes and place them at $F_1(-4, 0)$ and $F_2(4, 0)$. When the tip of the stick is at $M$, the taut rope gives us $MF_1+MF_2=10$. Read down each column of the table. As one distance increases, what happens to the other?

| $M$ | $(5, 0)$ | $(0, 3)$ | $(-5, 0)$ | $(3, 2.4)$ |
|---|---|---|---|---|
| $MF_1$ | $9$ | $5$ | $1$ | $7.4$ |
| $MF_2$ | $1$ | $5$ | $9$ | $2.6$ |
| sum | $10$ | $10$ | $10$ | $10$ |

The flower bed runs from $(-5, 0)$ to $(5, 0)$, so it is $10$ m long, and from $(0, -3)$ to $(0, 3)$, so it is $6$ m wide. All four points satisfy $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$; for example $\dfrac{9}{25}+\dfrac{5.76}{9}=0.36+0.64=1$.

:::definition Ellipse
Let $F_1, F_2$ be two points (the **foci**) with $F_1F_2=2c$, and let $a>c>0$. The **ellipse** is the set of points $M$ with
$$MF_1+MF_2=2a.$$
With $F_1(-c, 0)$, $F_2(c, 0)$ and $b^2=a^2-c^2$, the ellipse has the **standard equation**
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\qquad(a>b>0).$$
The vertices are $(\pm a, 0)$ and $(0, \pm b)$; $2a$ is the length of the major axis and $2b$ the length of the minor axis.
:::

### Why that equation?

This part has quite a lot of algebra; you can skim it the first time and come back later. The main idea: starting from the condition that the two distances add up to $2a$, we remove the square roots step by step until only $x^2$ and $y^2$ are left. For $M(x, y)$: $MF_1^2-MF_2^2=(x+c)^2-(x-c)^2=4cx$. Dividing by $MF_1+MF_2=2a$ gives $MF_1-MF_2=\dfrac{2cx}{a}$. Adding and subtracting with $MF_1+MF_2=2a$:
$$MF_1=a+\frac{c}{a}x,\qquad MF_2=a-\frac{c}{a}x.$$
Substituting into $MF_2^2=(x-c)^2+y^2$ and simplifying gives $\dfrac{x^2}{a^2}+\dfrac{y^2}{a^2-c^2}=1$. The two formulas for $MF_1$, $MF_2$ above are called the **focal radii**; they will be useful in the practice.

:::graph The ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$
drag: ellipse
alt: A horizontal ellipse with foci at (-4, 0) and (4, 0) and vertices at (±5, 0) and (0, ±3)
x: -7..7
y: -5..5
plot: 3*sqrt(1 - x^2/25)
plot: -3*sqrt(1 - x^2/25)
point: (-4, 0) "F_1" above
point: (4, 0) "F_2" above
point: (5, 0) "A_2" above-right
point: (-5, 0) "A_1" above-left
point: (0, 3) "B_2" above-right
point: (0, -3) "B_1" below-right
:::

From the definition, writing the equation of an ellipse only needs $a$ and $b$. The first example gives the foci, which means it gives $c$.

:::example An ellipse from its foci
Write the standard equation of the ellipse with foci $(\pm3, 0)$ and $MF_1+MF_2=10$ for every point $M$ of the ellipse.

**Solution.** The sum of distances gives $a$, the foci give $c$, and then $b^2=a^2-c^2$:

$$2a=10\Rightarrow a=5,\qquad c=3,\qquad b^2=25-9=16.$$

So the ellipse is $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.
:::

Now the other way round: if we know how long and how wide the flower bed is, where should the two stakes go?

:::example An ellipse from the lengths of its axes
An ellipse has a major axis of length $12$ and a minor axis of length $8$, with its foci on $Ox$. Write its standard equation and find its foci.

**Solution.** The semi-major axis is $a$, the semi-minor axis is $b$, and for an ellipse $c^2=a^2-b^2$:

$$a=6,\ b=4,\qquad c^2=36-16=20\Rightarrow c=2\sqrt5.$$

So the ellipse is $\dfrac{x^2}{36}+\dfrac{y^2}{16}=1$, with foci $(\pm2\sqrt5, 0)$.
:::

## The hyperbola

Let us change one word in the definition of the ellipse: replace the **sum** of the two distances by their **difference**. The result is quite different: no longer a closed curve, but a curve with two separate branches, back to back.

:::definition Hyperbola
Let $F_1, F_2$ be two foci with $F_1F_2=2c$, and let $0<a<c$. The **hyperbola** is the set of points $M$ with
$$|MF_1-MF_2|=2a.$$
With foci $(\pm c, 0)$ and $b^2=c^2-a^2$, the hyperbola has the standard equation
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1.$$
The vertices are $(\pm a, 0)$; the two branches approach the two **asymptotes** $y=\pm\dfrac{b}{a}x$.
:::

:::graph The hyperbola $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$
alt: A hyperbola with two branches opening left and right, vertices at (±4, 0), foci at (±5, 0) and two dashed asymptotes
x: -9..9
y: -7..7
plot: 3*sqrt(x^2/16 - 1) ; 4..8.5
plot: -3*sqrt(x^2/16 - 1) ; 4..8.5
plot: 3*sqrt(x^2/16 - 1) ; -8.5..-4
plot: -3*sqrt(x^2/16 - 1) ; -8.5..-4
plot: 3/4*x ; dashed
plot: -3/4*x ; dashed
point: (-5, 0) "F_1" above
point: (5, 0) "F_2" above
point: (4, 0) "A_2" below-left
point: (-4, 0) "A_1" below-right
:::

As with the ellipse, everything comes down to finding $a$ and $b$. The thing to watch is that the relation between $a$, $b$, $c$ for a hyperbola is not the same as for an ellipse.

:::example A hyperbola from its foci and vertices
Write the standard equation of the hyperbola with foci $(\pm5, 0)$ and vertices $(\pm3, 0)$, then write its asymptotes.

**Solution.** The vertices give $a$ and the foci give $c$. For a hyperbola $b^2=c^2-a^2$ (unlike the ellipse):

$$a=3,\ c=5,\qquad b^2=25-9=16\Rightarrow b=4.$$

So the hyperbola is $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$, with asymptotes $y=\pm\dfrac43x$.
:::

## The parabola

The third conic needs only one focus, together with a straight line. A point on a parabola is "fair": it is exactly as far from the focus as it is from that line.

:::definition Parabola
Let $F$ be a point (the **focus**) and $\Delta$ a line not through $F$ (the **directrix**). The **parabola** is the set of points equidistant from $F$ and $\Delta$.
With $F\left(\dfrac p2, 0\right)$ and $\Delta: x=-\dfrac p2$ ($p>0$), the parabola has the standard equation
$$y^2=2px.$$
:::

Why $y^2=2px$? Write out the two distances: $MF=\sqrt{\left(x-\frac p2\right)^2+y^2}$ and the distance from $M$ to $\Delta$ is $\left|x+\frac p2\right|$. Squaring both and simplifying gives $y^2=2px$.

:::graph The parabola $y^2=4x$
alt: A parabola opening to the right with vertex at the origin, focus at (1, 0) and the dashed vertical directrix x equals -1
x: -2..7
y: -5..5
plot: 2*sqrt(x) ; 0..6.25
plot: -2*sqrt(x) ; 0..6.25
vline: -1 ; dashed
point: (1, 0) "F" below-right
point: (0, 0) "O" above-left
:::

A parabola has only one parameter, $p$, so writing its equation is even lighter: knowing the focus means knowing $p$.

:::example A parabola from its focus
Write the standard equation of the parabola with focus $F(3, 0)$, then write its directrix.

**Solution.** The focus is at $\dfrac p2$, so:

$$\frac p2=3\Rightarrow p=6,\qquad y^2=2\cdot6\cdot x=12x.$$

So the parabola is $y^2=12x$, with directrix $x=-3$.
:::

## Recognising and applying

In exercises, an equation is not always handed to you in standard form. When it is not, do not rush to read off $a^2$ and $b^2$; first transform it so that the right side is $1$.

:::example Which conic is it?
Identify the curve $9x^2+16y^2=144$ and find its foci.

**Solution.** Divide both sides by $144$ so that the right side is $1$:

$$\frac{9x^2}{144}+\frac{16y^2}{144}=1\iff\frac{x^2}{16}+\frac{y^2}{9}=1.$$

This is an ellipse with $a=4$, $b=3$, so $c^2=16-9=7$.

So the curve is an ellipse with foci $(\pm\sqrt7, 0)$.
:::

The parabola has a lovely property that satellite dishes make use of: every ray parallel to the axis passes through the focus after reflection. That is why the receiver must sit exactly at the focus to collect all the signal.

:::example Placing the receiver of a satellite dish
A satellite dish has a parabolic cross-section; its opening is $1.2$ m wide and it is $0.18$ m deep. The receiver must sit at the focus. How far from the bottom of the dish is the receiver?

**Solution.** Put the vertex of the parabola (the bottom of the dish) at the origin with the axis along $Ox$, so the cross-section is $y^2=2px$. The rim is $0.6$ m from the axis and $0.18$ m from the bottom, so the point $(0.18, 0.6)$ lies on the parabola:

$$0.6^2=2p\cdot0.18\iff 0.36=0.36p\iff p=1.$$

The focus is $\left(\dfrac p2, 0\right)=(0.5, 0)$.

So the receiver is $0.5$ m from the bottom of the dish.

![The receiver of a dish sits at the focus. Parabolic cross-section y² = 2x; opening 1.2 m, depth 0.18 m.](/assets/img/lemonmath80/en/LM-050-g10-conic-sections.svg)

:::

The ellipse has a curious property: a whisper at one focus can be heard clearly at the other.

:::example The whispering room
The walls of an exhibition room curve in the shape of an ellipse $20$ m long and $16$ m wide. Sound that starts at one focus and bounces off the wall always passes through the other focus.

a) Nam wants to whisper to Hà. How far apart must they stand, in metres?

b) The whisper bounces off many different points of the wall. Why does all of it reach Hà at the same moment?

**Solution.** a) Choose axes so that the ellipse has the standard equation $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ with $a>b>0$.

We have $2a=20$ and $2b=16$, so $a=10$ and $b=8$. Hence
$$c=\sqrt{a^2-b^2}=\sqrt{100-64}=6.$$

They stand at the two foci, so the distance between them is $F_1F_2=2c=12$ (m).

So they must stand $12$ m apart.

b) Suppose the sound bounces off the wall at a point $M$. The distance it travels is $MF_1+MF_2$.

Since $M$ lies on the ellipse, $MF_1+MF_2=2a=20$ (m) wherever $M$ is.

So every echo travels $20$ m and they all arrive together. That is why Hà hears clearly, while someone in the middle of the room may hear nothing.
:::

:::warning Common mistakes
The three conics have formulas that look alike, so they are easy to mix up. Each time, ask yourself: is this an ellipse, a hyperbola or a parabola, and which relation goes with it?

- **Mixing up the relation between $a$, $b$, $c$.** **Incorrect** a hyperbola with vertices $(\pm3, 0)$ and foci $(\pm5, 0)$ has $b^2=9-25$. **Why?** For a hyperbola $c>a$ and $c^2=a^2+b^2$. **Correction** $b^2=c^2-a^2=16$. For an ellipse it is the other way round, $c^2=a^2-b^2$.
- **Reading $a^2$, $b^2$ before the right side is $1$.** **Incorrect** $9x^2+16y^2=144$ has $a^2=9$, $b^2=16$. **Why?** Both sides must be divided by $144$ first. **Correction** $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$, $a=4$, $b=3$.
- **Confusing $p$ with $\dfrac p2$.** **Incorrect** $y^2=8x$ has focus $(4, 0)$. **Why?** $2p=8$ gives $p=4$, and the focus is at $\dfrac p2$. **Correction** Focus $(2, 0)$, directrix $x=-2$.
:::

## Key terms

:::terms
- conic section | đường conic
- ellipse | elip
- hyperbola | hypebol
- parabola | parabol
- focus (foci) | tiêu điểm
- directrix | đường chuẩn
- asymptote | đường tiệm cận
- vertex | đỉnh
:::

## Summary

- Ellipse: $MF_1+MF_2=2a$; $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$; $c^2=a^2-b^2$; focal radii $MF_{1,2}=a\pm\dfrac cax$.
- Hyperbola: $|MF_1-MF_2|=2a$; $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$; $c^2=a^2+b^2$; asymptotes $y=\pm\dfrac bax$.
- Parabola: $MF=d(M, \Delta)$; $y^2=2px$; focus $\left(\dfrac p2, 0\right)$, directrix $x=-\dfrac p2$.
- In standard form the foci always lie on $Ox$. To read off $a^2$, $b^2$: make the right side $1$.

Think back to the taut rope. The constant sum of the distances gave us both a way to draw the ellipse and a way to write its equation. If you forget a formula, ask how the distances are related. For a hyperbola, think of the absolute difference between two distances. For a parabola, compare the distances to the focus and the directrix.

## Practice

**A question to start with.** Before you calculate anything, look at the denominators. Which lengths on the ellipse do they represent when you take their square roots?

:::exercise
For the ellipse $\dfrac{x^2}{49}+\dfrac{y^2}{25}=1$, find $a$, $b$, $c$, the foci and the vertices.

::hint
**What you need:** the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ has $c^2=a^2-b^2$, foci $(\pm c, 0)$, vertices $(\pm a, 0)$, $(0, \pm b)$.

**Steps:**
1. Read off $a^2=49$, $b^2=25$.
2. Compute $c$.

::solution
An ellipse has a standard equation of the form $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ with $a>b>0$; the focal distance is $2c$ with $c^2=a^2-b^2$.

Comparing with $\dfrac{x^2}{49}+\dfrac{y^2}{25}=1$, we have $a^2=49$, $b^2=25$, so $a=7$, $b=5$.

Then $c^2=a^2-b^2=49-25=24$, so $c=\sqrt{24}=2\sqrt6$.

The foci are $F_1(-c, 0)$, $F_2(c, 0)$, that is, $F_1(-2\sqrt6, 0)$, $F_2(2\sqrt6, 0)$.

The vertices are where the ellipse meets the coordinate axes: $A_1(-7, 0)$, $A_2(7, 0)$ on the $x$-axis and $B_1(0, -5)$, $B_2(0, 5)$ on the $y$-axis.

So $a=7$, $b=5$, $c=2\sqrt6$; the foci are $(\pm2\sqrt6, 0)$; the vertices are $(\pm7, 0)$ and $(0, \pm5)$.

**Answer.** Foci $(\pm2\sqrt6, 0)$; vertices $(\pm7, 0)$ and $(0, \pm5)$.
:::

:::exercise
Write the standard equation of the ellipse with foci $(\pm2, 0)$ and $a=3$.

::hint
**What you need:** $b^2=a^2-c^2$.

**Steps:**
1. Read off $c=2$.
2. Compute $b^2$ and write the equation.

::solution
The foci $(\pm2, 0)$ lie on the $x$-axis, so the ellipse has a standard equation $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$ and $c=2$.

We are given $a=3$, so $a^2=9$.

Since $c^2=a^2-b^2$,
$$b^2=a^2-c^2=9-4=5.$$

We see that $b^2=5>0$ and $b^2<a^2$, so the condition $a>b>0$ holds.

So the standard equation of the ellipse is $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$.

**Answer.** $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$.
:::

:::exercise
Find $a$, $b$ and the foci of the ellipse $4x^2+9y^2=36$.

::hint
**What you need:** make the right side $1$ before reading off $a^2$, $b^2$.

**Steps:**
1. Divide both sides by $36$.
2. Compute $c^2=a^2-b^2$.

::solution
We bring the equation to standard form by dividing both sides by $36$:
$$4x^2+9y^2=36\iff\frac{4x^2}{36}+\frac{9y^2}{36}=1\iff\frac{x^2}{9}+\frac{y^2}{4}=1.$$

Comparing with $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, we have $a^2=9$, $b^2=4$, so $a=3$, $b=2$ (and $a>b>0$ holds).

Then $c^2=a^2-b^2=9-4=5$, so $c=\sqrt5$. The foci are $F_1(-\sqrt5, 0)$, $F_2(\sqrt5, 0)$.

So $a=3$, $b=2$ and the foci are $(\pm\sqrt5, 0)$.

**Answer.** $a=3$, $b=2$, foci $(\pm\sqrt5, 0)$.
:::

:::exercise
For the hyperbola $\dfrac{x^2}{25}-\dfrac{y^2}{144}=1$, find $a$, $b$, $c$, the foci and the asymptotes.

::hint
**What you need:** a hyperbola has $c^2=a^2+b^2$ and asymptotes $y=\pm\dfrac bax$.

**Steps:**
1. Read off $a$, $b$.
2. Compute $c$ and $\dfrac ba$.

::solution
A hyperbola has a standard equation of the form $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ with $a>0$, $b>0$; then $c^2=a^2+b^2$.

Comparing with $\dfrac{x^2}{25}-\dfrac{y^2}{144}=1$, we have $a^2=25$, $b^2=144$, so $a=5$, $b=12$.

Then
$$c^2=a^2+b^2=25+144=169,$$
so $c=13$. The foci are $F_1(-13, 0)$, $F_2(13, 0)$.

The two asymptotes of the hyperbola are $y=\pm\dfrac{b}{a}x$, that is, $y=\pm\dfrac{12}{5}x$.

So $a=5$, $b=12$, $c=13$; the foci are $(\pm13, 0)$; the asymptotes are $y=\pm\dfrac{12}{5}x$.

**Answer.** Foci $(\pm13, 0)$; asymptotes $y=\pm\dfrac{12}{5}x$.
:::

:::exercise
Find the focus and the directrix of the parabola $y^2=8x$.

::hint
**What you need:** $y^2=2px$ has focus $\left(\dfrac p2, 0\right)$ and directrix $x=-\dfrac p2$.

**Steps:**
1. From $2p=8$ find $p$.
2. Compute $\dfrac p2$.

::solution
A parabola has a standard equation of the form $y^2=2px$ with $p>0$; its focus is $F\left(\dfrac p2, 0\right)$ and its directrix is $\Delta: x=-\dfrac p2$.

Comparing $y^2=8x$ with $y^2=2px$, we have $2p=8$, so $p=4>0$ and $\dfrac p2=2$.

Hence the focus is $F(2, 0)$ and the directrix is $x=-2$.

So the parabola $y^2=8x$ has focus $F(2, 0)$ and directrix $x=-2$.

**Answer.** Focus $(2, 0)$; directrix $x=-2$.
:::

:::exercise
Consider the hyperbola $(H): \dfrac{x^2}{9}-\dfrac{y^2}{16}=1$ and the point $P\left(5, \dfrac{16}{3}\right)$. Is each claim true or false?

a) $(H)$ has foci $(\pm5, 0)$.

b) The asymptotes of $(H)$ are $y=\pm\dfrac34x$.

c) The point $P$ lies on $(H)$.

d) $|PF_1-PF_2|=6$.

::hint
**What you need:** $c^2=a^2+b^2$; asymptotes $y=\pm\dfrac bax$; the definition $|MF_1-MF_2|=2a$.

**Steps:**
1. Compute $c$ and $\dfrac ba$.
2. Substitute $P$ into the equation.
3. Compute $PF_1$, $PF_2$.

::solution
From the equation $(H): \dfrac{x^2}{9}-\dfrac{y^2}{16}=1$, we have $a^2=9$, $b^2=16$, so $a=3$, $b=4$ and $c=\sqrt{a^2+b^2}=\sqrt{9+16}=5$. The two foci are $F_1(-5, 0)$, $F_2(5, 0)$.

a) **True.** Since $c=5$, the foci of $(H)$ are $(\pm5, 0)$.

b) **False.** The asymptotes are $y=\pm\dfrac{b}{a}x=\pm\dfrac43x$, not $y=\pm\dfrac34x$ (the claim swaps $a$ and $b$).

c) **True.** Substitute $P\left(5, \dfrac{16}{3}\right)$ into the left-hand side of the equation of $(H)$:
$$\frac{5^2}{9}-\frac{1}{16}\cdot\left(\frac{16}{3}\right)^2=\frac{25}{9}-\frac{256}{9\cdot16}=\frac{25}{9}-\frac{16}{9}=1.$$
The left-hand side equals the right-hand side, so $P\in(H)$.

d) **True.** The points $P\left(5, \dfrac{16}{3}\right)$ and $F_2(5, 0)$ have the same $x$-coordinate, so $PF_2=\dfrac{16}{3}$. Also
$$PF_1=\sqrt{(5+5)^2+\left(\frac{16}{3}\right)^2}=\sqrt{100+\frac{256}{9}}=\sqrt{\frac{1156}{9}}=\frac{34}{3}.$$
Hence $|PF_1-PF_2|=\left|\dfrac{34}{3}-\dfrac{16}{3}\right|=\dfrac{18}{3}=6$. This is exactly $2a=6$, as the definition of a hyperbola requires.

So claims a), c), d) are true; claim b) is false.

**Answer.** a) True; b) False; c) True; d) True.
:::

:::exercise
The entrance of a tunnel is half an ellipse: it is $8$ m wide at the base and $3$ m high at the top. How high, in metres, is the entrance at a point $1$ m from the centre line of the tunnel? (Round to two decimal places.)

::hint
**What you need:** put the origin at the middle of the base; the half-ellipse is $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, $y\ge 0$.

**Steps:**
1. Find $a$ (half the width) and $b$ (the height).
2. Substitute $x=1$ and compute $y$.

::solution
Choose axes $Oxy$ with the origin $O$ at the midpoint of the base of the entrance, the $x$-axis along the road and the $y$-axis along the centre line of the tunnel (unit: metre). Then the entrance is the upper half of the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.

The base is $8$ m wide, so $2a=8$, that is, $a=4$. The top is $3$ m high, so $b=3$. The equation of the ellipse is
$$\frac{x^2}{16}+\frac{y^2}{9}=1.$$

At a point $1$ m from the centre line, $x=1$. Substituting, with $y\ge0$:
$$\frac{y^2}{9}=1-\frac{1}{16}=\frac{15}{16}\Rightarrow y=3\sqrt{\frac{15}{16}}=\frac{3\sqrt{15}}{4}\approx2.90.$$

So at a point $1$ m from the centre line, the entrance is about $2.90$ m high.

**Answer.** $2.90$.
:::

:::exercise
The mirror of a headlamp has a parabolic cross-section: it is $20$ cm wide at the opening and $10$ cm deep. The bulb must sit at the focus so that the light leaves in a parallel beam. How many centimetres from the bottom of the mirror is the bulb?

::hint
**What you need:** with the vertex at the origin, the cross-section is $y^2=2px$, with focus $\left(\dfrac p2, 0\right)$.

**Steps:**
1. A point on the rim is $(10, 10)$.
2. Substitute it to find $p$, then compute $\dfrac p2$.

::solution
Choose axes $Oxy$ with the origin $O$ at the vertex of the parabola (the bottom of the mirror) and the $x$-axis along the axis of symmetry, pointing towards the opening (unit: centimetre). Then the cross-section of the mirror is the parabola $(P): y^2=2px$ with $p>0$.

The opening is $20$ cm wide and the mirror is $10$ cm deep, so the rim of the opening is the point $M(10, 10)$ ($10$ cm from the axis and $10$ cm from the bottom). Since $M\in(P)$,
$$10^2=2p\cdot10\iff100=20p\iff p=5\ \text{(so}\ p>0\ \text{holds)}.$$

The focus of $(P)$ is $F\left(\dfrac p2, 0\right)=F(2.5, 0)$, so the bulb lies on the axis of the mirror, $2.5$ cm from the vertex $O$ (the bottom of the mirror).

So the bulb is $2.5$ cm from the bottom of the mirror.

**Answer.** $2.5$ cm.
:::

:::exercise Challenge
Find the points $M$ of the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ with $MF_2=3$, where $F_2(4, 0)$.

::hint
**What you need:** the focal radius $MF_2=a-\dfrac cax$.

**Steps:**
1. Write $MF_2=5-\dfrac45x$ and solve $MF_2=3$.
2. Substitute $x$ into the equation of the ellipse to find $y$.

::solution
The ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ has $a=5$, $b=3$, $c=\sqrt{25-9}=4$, so $F_2(4, 0)$ is indeed a focus.

Let $M(x, y)$ lie on the ellipse, with $-5\le x\le5$. From the equation of the ellipse, $y^2=9-\dfrac{9x^2}{25}$. Hence
$$\begin{aligned}MF_2^2&=(x-4)^2+y^2=x^2-8x+16+9-\frac{9x^2}{25}\\&=\frac{16x^2}{25}-8x+25=\left(5-\frac45x\right)^2.\end{aligned}$$
Since $-5\le x\le5$, we have $5-\dfrac45x\ge5-4=1>0$, so $MF_2=5-\dfrac45x$.

The condition $MF_2=3$ becomes
$$5-\frac45x=3\iff\frac45x=2\iff x=\frac52\ \text{(and}\ -5\le x\le5\ \text{holds)}.$$

Substitute $x=\dfrac52$ into the equation of the ellipse:
$$y^2=9\left(1-\frac{25/4}{25}\right)=9\left(1-\frac14\right)=\frac{27}{4}\Rightarrow y=\pm\frac{3\sqrt3}{2}.$$

Check: $MF_2^2=\left(\dfrac52-4\right)^2+\dfrac{27}{4}=\dfrac94+\dfrac{27}{4}=9$, so $MF_2=3$.

So there are two such points: $M\left(\dfrac52, \dfrac{3\sqrt3}{2}\right)$ and $M\left(\dfrac52, -\dfrac{3\sqrt3}{2}\right)$.

**Answer.** $M\left(\dfrac52, \pm\dfrac{3\sqrt3}{2}\right)$.
:::

:::exercise Review
Consider the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ with foci $F_1(-4, 0)$, $F_2(4, 0)$. Find the points $M$ of the ellipse with $\angle F_1MF_2=90^\circ$.

::hint
**What you need:** $\angle F_1MF_2=90^\circ$ exactly when $M$ lies on the [circle](lesson:circles) with diameter $F_1F_2$, that is $x^2+y^2=16$.

**Steps:**
1. Write the circle with diameter $F_1F_2$.
2. Solve the system of the ellipse and the circle.

::solution
Let $O$ be the origin, which is also the midpoint of $F_1F_2$, with $F_1F_2=8$. Triangle $F_1MF_2$ has a right angle at $M$ exactly when the median $MO$ is half the hypotenuse, that is, $OM=\dfrac{F_1F_2}{2}=4$. So $M(x, y)$ must satisfy $x^2+y^2=16$.

Also, $M$ lies on the ellipse, so we solve the system
$$\begin{cases}x^2+y^2=16\\\dfrac{x^2}{25}+\dfrac{y^2}{9}=1.\end{cases}$$

From the first equation, $x^2=16-y^2$. Substitute into the second equation and multiply both sides by $225$:
$$\begin{aligned}\frac{16-y^2}{25}+\frac{y^2}{9}=1&\iff9(16-y^2)+25y^2=225\\&\iff144+16y^2=225\iff16y^2=81.\end{aligned}$$
Hence $y^2=\dfrac{81}{16}$, that is, $y=\pm\dfrac94$.

Then $x^2=16-\dfrac{81}{16}=\dfrac{175}{16}$, so $x=\pm\dfrac{\sqrt{175}}{4}=\pm\dfrac{5\sqrt7}{4}$.

Check with $M\left(\dfrac{5\sqrt7}{4}, \dfrac94\right)$: $\overrightarrow{MF_1}\cdot\overrightarrow{MF_2}=\left(-4-x\right)\left(4-x\right)+y^2=x^2+y^2-16=0$, so $\angle F_1MF_2=90^\circ$.

So there are four such points: $\left(\dfrac{5\sqrt7}{4}, \dfrac94\right)$, $\left(\dfrac{5\sqrt7}{4}, -\dfrac94\right)$, $\left(-\dfrac{5\sqrt7}{4}, \dfrac94\right)$, $\left(-\dfrac{5\sqrt7}{4}, -\dfrac94\right)$.

**Answer.** Four points $\left(\pm\dfrac{5\sqrt7}{4}, \pm\dfrac94\right)$.
:::

## Mini test

:::warmup
? What are $a$ and $b$ for the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$?
= $a=5$, $b=3$.
? For that ellipse, find $c$ (half the focal distance).
= $c=\sqrt{a^2-b^2}=\sqrt{16}=4$.
? Where is the focus of the parabola $y^2=8x$?
= $y^2=2px$ with $p=4$, so the focus is $F\left(\dfrac p2, 0\right)=(2, 0)$.
:::

:::quiz
::mc TH
The foci of the ellipse $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$ are
A. $(\pm4, 0)$.
B. $(\pm2\sqrt{14}, 0)$.
C. $(\pm6, 0)$.
D. $(\pm16, 0)$.
::key A
For an ellipse $c^2=a^2-b^2=36-20=16$, so $c=4$. Option B uses $c^2=a^2+b^2$ (the hyperbola formula), C gives the vertices, and D forgets the square root.

::mc NB
The asymptotes of the hyperbola $\dfrac{x^2}{16}-\dfrac{y^2}{9}=1$ are
A. $y=\pm\dfrac43x$.
B. $y=\pm\dfrac34x$.
C. $y=\pm\dfrac{9}{16}x$.
D. $y=\pm\dfrac54x$.
::key B
$a=4$ and $b=3$, so the asymptotes are $y=\pm\dfrac bax=\pm\dfrac34x$. Option A turns the fraction upside down, and C uses $\dfrac{b^2}{a^2}$.

::mc TH
The focus of the parabola $y^2=6x$ is
A. $(3, 0)$.
B. $(6, 0)$.
C. $\left(\dfrac32, 0\right)$.
D. $\left(-\dfrac32, 0\right)$.
::key C
$2p=6$, so $p=3$ and the focus is $\left(\dfrac p2, 0\right)=\left(\dfrac32, 0\right)$. Option A confuses $p$ with $\dfrac p2$; D lies on the directrix $x=-\dfrac32$.

::mc VD
An ellipse has a major axis of length $10$ and its foci are $6$ apart (on $Ox$). Its standard equation is
A. $\dfrac{x^2}{25}+\dfrac{y^2}{34}=1$.
B. $\dfrac{x^2}{100}+\dfrac{y^2}{64}=1$.
C. $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.
D. $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.
::key C
$2a=10$ and $2c=6$, so $a=5$, $c=3$ and $b^2=a^2-c^2=16$. Option B uses the lengths $10$ and $6$ as $a$ and $c$; A adds instead of subtracting.

::tf TH TH TH TH
Consider the ellipse $(E): 4x^2+25y^2=100$ with foci $F_1$, $F_2$.
a) The major axis of $(E)$ has length $10$.
b) The foci of $(E)$ are $(\pm\sqrt{21}, 0)$.
c) Every point $M$ of $(E)$ satisfies $MF_1+MF_2=5$.
d) The distance between the foci of $(E)$ is $\sqrt{21}$.
::key T T F F
Dividing both sides by $100$: $\dfrac{x^2}{25}+\dfrac{y^2}{4}=1$, so $a=5$, $b=2$, $c^2=21$. a) True: $2a=10$. b) True: $c=\sqrt{21}$. c) False: $MF_1+MF_2=2a=10$. d) False: $F_1F_2=2c=2\sqrt{21}$.

::sa VD
Consider the hyperbola $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$ with foci $F_1(-5, 0)$ and $F_2(5, 0)$. A point $M$ lies on the right-hand branch and $MF_1=10$. Find $MF_2$.
::key 4
By definition $|MF_1-MF_2|=2a=6$. On the right-hand branch $M$ is closer to $F_2$, so $MF_1-MF_2=6$ and $MF_2=10-6=4$.

::sa VDC
A gateway is half an ellipse, $10$ m wide at the base and $4$ m high at the top. A lorry $3.2$ m high wants to drive through. At most how many metres wide can its body be?
::key 6
Put the origin at the middle of the base: $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$. For $y=3.2$: $x^2=25(1-0.64)=9$, so $x=\pm3$. The lorry can be at most $6$ m wide.
:::

:::quiz Spot the mistake
::mc TH
Consider $x^2/25+y^2/9=1$.
Step 1. $a=5$.
Step 2. $b=3$.
Step 3. $c^2=25-9$.
Step 4. $c=16$.
Which step is incorrect?
A. Step 1.
B. Step 2.
C. Step 3.
D. Step 4.
::key D
Check using $4^2=16$.

Step 4 is incorrect. The correct step is $c=4$.
:::
