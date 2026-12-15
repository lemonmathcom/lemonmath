---
title: Solving triangles
slug: solving-triangles-grade-10
grade: 10
chapter: triangle-relations
description: "Use the sine and cosine rules to find missing lengths, angles and areas, including distances you cannot measure directly. Includes 13 worked examples and 12 practice questions with hints and solutions."
minutes: 150
---

:::goals
- Find the trigonometric ratios of angles from $0^\circ$ to $180^\circ$ using the table of special values, the supplementary-angle rule and the basic identities, choosing the correct sign.
- Use the cosine rule to find a side from two sides and the included angle, and an angle from three sides.
- Use the sine rule to find sides, angles and the circumradius $R$.
- Find the area of a triangle with the formula that suits the data, then deduce heights, $R$ and $r$.
- Solve a triangle from any set of data, and recognise when there are two solutions or none.
- Turn real problems about distances and heights into solving a triangle.
:::

How could you measure the width of a river without crossing it? Mark two points on your bank and sight a tree on the opposite bank. A measured baseline and two angles give you a triangle you can solve from dry land.

**Try this.** For angles given in degrees, check the calculator display says DEG. Then check that the longest side in your answer lies opposite the largest angle.

## Key facts

Throughout the handbook we use the usual notation: triangle $ABC$ has sides $a=BC$, $b=CA$, $c=AB$ (each small letter is opposite the capital with the same name); $R$ and $r$ are the radii of the circumscribed and inscribed circles; $p=\dfrac{a+b+c}{2}$ is the semi-perimeter; $S$ is the area; $h_a$ is the height from $A$.

### Trigonometric values of angles from 0° to 180°

:::definition Trigonometric ratios of an angle $\alpha$ ($0^\circ\le\alpha\le180^\circ$)
On the unit semicircle with centre $O$, take the point $M(x_0, y_0)$ with $\angle xOM=\alpha$. Then
$$\sin\alpha=y_0,\qquad \cos\alpha=x_0,\qquad \tan\alpha=\frac{y_0}{x_0}\ (\alpha\neq90^\circ),\qquad \cot\alpha=\frac{x_0}{y_0}\ (\alpha\neq0^\circ,\ \alpha\neq180^\circ).$$
:::

Since $M$ always lies in the upper half of the coordinate plane, $\sin\alpha\ge0$ for every $\alpha$. The sign of the cosine depends on whether $M$ is to the right or to the left of the $y$-axis:

| Angle $\alpha$ | $\sin\alpha$ | $\cos\alpha$ | $\tan\alpha$ | $\cot\alpha$ |
|---|---|---|---|---|
| acute ($0^\circ<\alpha<90^\circ$) | $+$ | $+$ | $+$ | $+$ |
| obtuse ($90^\circ<\alpha<180^\circ$) | $+$ | $-$ | $-$ | $-$ |

Table of special values:

| $\alpha$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|---|---|---|---|
| $\sin\alpha$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-\frac12$ | $-\frac{\sqrt2}{2}$ | $-\frac{\sqrt3}{2}$ | $-1$ |
| $\tan\alpha$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined | $-\sqrt3$ | $-1$ | $-\frac{\sqrt3}{3}$ | $0$ |
| $\cot\alpha$ | undefined | $\sqrt3$ | $1$ | $\frac{\sqrt3}{3}$ | $0$ | $-\frac{\sqrt3}{3}$ | $-1$ | $-\sqrt3$ | undefined |

You only need to remember the left half; the right half follows from the supplementary-angle rule below.

:::theorem Supplementary and complementary angles
For $0^\circ\le\alpha\le180^\circ$ (whenever the values are defined):
$$\sin(180^\circ-\alpha)=\sin\alpha,\qquad \cos(180^\circ-\alpha)=-\cos\alpha,$$
$$\tan(180^\circ-\alpha)=-\tan\alpha,\qquad \cot(180^\circ-\alpha)=-\cot\alpha.$$
For $0^\circ\le\alpha\le90^\circ$: $\sin(90^\circ-\alpha)=\cos\alpha$, $\cos(90^\circ-\alpha)=\sin\alpha$, $\tan(90^\circ-\alpha)=\cot\alpha$, $\cot(90^\circ-\alpha)=\tan\alpha$.
:::

Why does the sine stay the same while the cosine changes sign? The points for $\alpha$ and $180^\circ-\alpha$ are reflections of each other in the $y$-axis: same height (same sine), opposite $x$-coordinates (opposite cosines).

:::theorem Basic identities
$$\sin^2\alpha+\cos^2\alpha=1,\qquad \tan\alpha=\frac{\sin\alpha}{\cos\alpha},\qquad \cot\alpha=\frac{\cos\alpha}{\sin\alpha},$$
$$1+\tan^2\alpha=\frac{1}{\cos^2\alpha}\ (\alpha\neq90^\circ),\qquad 1+\cot^2\alpha=\frac{1}{\sin^2\alpha}\ (\alpha\neq0^\circ,\ 180^\circ),\qquad \tan\alpha\cdot\cot\alpha=1\ (\alpha\notin\{0^\circ, 90^\circ, 180^\circ\}).$$
:::

The first identity is just $x_0^2+y_0^2=OM^2=1$. The two with tangent and cotangent come from dividing both sides of it by $\cos^2\alpha$ or by $\sin^2\alpha$.

### The cosine rule

:::theorem The cosine rule
In every triangle $ABC$:
$$a^2=b^2+c^2-2bc\cos A,\qquad b^2=c^2+a^2-2ca\cos B,\qquad c^2=a^2+b^2-2ab\cos C.$$
Consequence:
$$\cos A=\frac{b^2+c^2-a^2}{2bc},\qquad \cos B=\frac{c^2+a^2-b^2}{2ca},\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}.$$
:::

When $A=90^\circ$, $\cos A=0$ and we are back to Pythagoras' theorem. So the cosine rule is Pythagoras' theorem "corrected" by the extra term $-2bc\cos A$ for angles that are not right angles. From the consequence, the sign of $b^2+c^2-a^2$ tells you straight away what kind of angle $A$ is:

| Comparison | $\cos A$ | Angle $A$ |
|---|---|---|
| $a^2<b^2+c^2$ | $\cos A>0$ | acute |
| $a^2=b^2+c^2$ | $\cos A=0$ | right |
| $a^2>b^2+c^2$ | $\cos A<0$ | obtuse |

To decide whether a triangle is acute, right-angled or obtuse, you only need the angle opposite the longest side, because that is the largest angle.

### The sine rule

:::theorem The sine rule
In every triangle $ABC$ inscribed in a circle of radius $R$:
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R.$$
Hence $a=2R\sin A$, $b=2R\sin B$, $c=2R\sin C$ and $\sin A=\dfrac{a}{2R}$, $\sin B=\dfrac{b}{2R}$, $\sin C=\dfrac{c}{2R}$.
:::

The sine rule works when you know a pair "side and opposite angle" plus one more measurement. It is also a bridge between the sines of the angles and the lengths of the sides, which is very handy when proving identities.

### Area of a triangle

:::theorem Area formulas
$$S=\frac12ah_a=\frac12bh_b=\frac12ch_c,$$
$$S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C,$$
$$S=\frac{abc}{4R},\qquad S=pr,\qquad S=\sqrt{p(p-a)(p-b)(p-c)}\ \text{(Heron's formula)}.$$
:::

The formula $S=\dfrac12bc\sin A$ comes from one simple observation: the height from $C$ to the line $AB$ is exactly $b\sin A$. Substituting $\sin A=\dfrac{a}{2R}$ then gives $S=\dfrac{abc}{4R}$. Which formula to use depends on the data:

| Data you have | Formula to use |
|---|---|
| a side and the height to it | $S=\frac12ah_a$ |
| two sides and the included angle | $S=\frac12bc\sin A$ |
| three sides | Heron's formula |
| three sides and $R$ (or $R$ is wanted) | $S=\frac{abc}{4R}$ |
| the semi-perimeter and $r$ (or $r$ is wanted) | $S=pr$ |

### Solving a triangle

Solving a triangle means finding all the remaining sides and angles from some given ones (at least one of which is a side). This table helps you pick the tool:

| Data | Method | Number of triangles |
|---|---|---|
| two sides and the included angle | cosine rule for the third side, then one more angle | $1$ |
| three sides (satisfying the triangle inequality) | consequence of the cosine rule for two angles | $1$ |
| one side and two angles | angle sum $180^\circ$, then the sine rule | $1$ |
| two sides and a non-included angle | sine rule for the sine of the second angle | $0$, $1$ or $2$ |

The last case needs care, because one value $\sin B\in(0, 1)$ belongs to two angles, $B$ and $180^\circ-B$. Given $A$, $a$, $b$ with $A$ acute:

- $a<b\sin A$: no triangle;
- $a=b\sin A$: exactly one triangle (right-angled at $B$);
- $b\sin A<a<b$: two triangles;
- $a\ge b$: exactly one triangle.

If $A$ is right or obtuse, there is exactly one triangle when $a>b$, and none when $a\le b$.

On a calculator, make sure it is in degree mode, and round only at the very last step.

## Worked examples by topic

### Type 1. Values and expressions using special angles and supplementary angles

**How to start**
1. For an obtuse angle $\alpha$, write $\alpha=180^\circ-\beta$ with $\beta$ acute and use the supplementary-angle rule: the sine stays the same; cosine, tangent and cotangent change sign.
2. Read the value for the acute angle from the table of special values.
3. For angles that are not special, look for pairs of supplementary angles (sum $180^\circ$) or complementary angles (sum $90^\circ$) that cancel or combine into $\sin^2\alpha+\cos^2\alpha$.

:::example Evaluating expressions at familiar angles
Work out the value of each expression.

a) $P=\sin150^\circ+\cos120^\circ\cdot\tan135^\circ-\cot30^\circ\cdot\cos150^\circ$;

b) $Q=\cos10^\circ+\cos50^\circ+\cos130^\circ+\cos170^\circ$.

**Solution**

a) Using the rule for supplementary angles and the table of exact trigonometric values,
$$\sin150^\circ=\sin30^\circ=\frac12,\qquad \cos120^\circ=-\cos60^\circ=-\frac12,$$
$$\tan135^\circ=-\tan45^\circ=-1,\qquad \cos150^\circ=-\cos30^\circ=-\frac{\sqrt3}{2},\qquad \cot30^\circ=\sqrt3.$$

Substituting into $P$, we get
$$P=\frac12+\left(-\frac12\right)\cdot(-1)-\sqrt3\cdot\left(-\frac{\sqrt3}{2}\right)=\frac12+\frac12+\frac32=\frac52.$$

b) We have $10^\circ+170^\circ=180^\circ$ and $50^\circ+130^\circ=180^\circ$. By the supplementary-angle rule,
$$\cos170^\circ=-\cos10^\circ,\qquad \cos130^\circ=-\cos50^\circ.$$

Therefore
$$Q=\cos10^\circ+\cos50^\circ-\cos50^\circ-\cos10^\circ=0.$$

So $P=\dfrac52$ and $Q=0$.
:::

:::warning Forgetting the sign for obtuse angles
Many students write $\cos120^\circ=\dfrac12$ or $\tan135^\circ=1$. For an obtuse angle, the cosine, tangent and cotangent are all negative. When in doubt, picture the point $M$ on the semicircle: an obtuse angle puts $M$ to the left of the $y$-axis, so its $x$-coordinate is negative.
:::

### Type 2. Given one ratio, find the others

**How to start**
1. Use $\sin^2\alpha+\cos^2\alpha=1$ (or $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$) to find the square of the ratio you want.
2. Choose the sign: $\sin\alpha\ge0$ always; the cosine is positive if $\alpha$ is acute and negative if $\alpha$ is obtuse. If $\tan\alpha$ is given, its sign tells you whether $\alpha$ is acute or obtuse.
3. Find the tangent and cotangent as quotients of the sine and cosine.
4. For an expression with $\sin\alpha$ and $\cos\alpha$ of the same degree on top and bottom, divide top and bottom by $\cos\alpha$ to bring in $\tan\alpha$.

:::example Finding other ratios from the cosine
Let $\alpha$ be an angle with $0^\circ\le\alpha\le180^\circ$ and $\cos\alpha=-\dfrac{5}{13}$. Find $\sin\alpha$, $\tan\alpha$ and $\cot\alpha$.

**Solution**

From $\sin^2\alpha+\cos^2\alpha=1$ we get
$$\sin^2\alpha=1-\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}.$$

Since $0^\circ\le\alpha\le180^\circ$, $\sin\alpha\ge0$, so $\sin\alpha=\dfrac{12}{13}$.

Therefore
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{12/13}{-5/13}=-\frac{12}{5},\qquad \cot\alpha=\frac{1}{\tan\alpha}=-\frac{5}{12}.$$

So $\sin\alpha=\dfrac{12}{13}$, $\tan\alpha=-\dfrac{12}{5}$ and $\cot\alpha=-\dfrac{5}{12}$.
:::

:::example Writing expressions in terms of the tangent
Let $\alpha$ be an angle with $\tan\alpha=3$. Evaluate the following expressions.

a) $E=\dfrac{2\sin\alpha-\cos\alpha}{\sin\alpha+3\cos\alpha}$;

b) $F=\sin\alpha\cos\alpha$.

**Solution**

Since $\tan\alpha=3$ is defined, $\cos\alpha\neq0$.

a) Dividing the top and bottom of $E$ by $\cos\alpha$, we get
$$E=\frac{2\tan\alpha-1}{\tan\alpha+3}=\frac{2\cdot3-1}{3+3}=\frac56.$$

b) We have $\sin\alpha=\tan\alpha\cdot\cos\alpha$ and $\cos^2\alpha=\dfrac{1}{1+\tan^2\alpha}=\dfrac{1}{10}$. Therefore
$$F=\tan\alpha\cdot\cos^2\alpha=3\cdot\frac{1}{10}=\frac{3}{10}.$$

So $E=\dfrac56$ and $F=\dfrac{3}{10}$.
:::

:::warning Taking a square root and forgetting the sign
From $\cos^2\alpha=\dfrac{16}{25}$ you cannot jump straight to $\cos\alpha=\dfrac45$, because $\cos\alpha=-\dfrac45$ is also possible. Use the condition on the angle (acute or obtuse) to decide. The sine is the easy one: for angles from $0^\circ$ to $180^\circ$ it is never negative.
:::

### Type 3. Finding sides and angles with the cosine rule

**How to start**
1. Two sides and the included angle: substitute into $a^2=b^2+c^2-2bc\cos A$ (the angle must lie between the two known sides and be opposite the side you want).
2. Three sides: use the consequence $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$, then find the angle on a calculator.
3. To decide whether a triangle is acute or obtuse, you only need the cosine of the angle opposite the longest side.

:::example Finding a side opposite an obtuse angle
In triangle $ABC$, $AB=7$, $AC=8$ and $A=120^\circ$. Find the length of $BC$, the value of $\cos B$, and the angles $B$ and $C$ (in degrees to two decimal places).

**Solution**

Angle $A$ lies between the sides $AB$, $AC$ and is opposite $BC$. By the cosine rule,
$$\begin{aligned}BC^2&=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos120^\circ\\&=49+64-2\cdot7\cdot8\cdot\left(-\frac12\right)\\&=113+56=169.\end{aligned}$$

Hence $BC=13$.

By the consequence of the cosine rule for angle $B$ (opposite $AC$):
$$\cos B=\frac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}=\frac{49+169-64}{2\cdot7\cdot13}=\frac{154}{182}=\frac{11}{13}.$$

A calculator gives $B\approx32.20^\circ$. Therefore $C=180^\circ-120^\circ-B\approx27.80^\circ$.

So $BC=13$, $\cos B=\dfrac{11}{13}$, $B\approx32.20^\circ$ and $C\approx27.80^\circ$.
:::

:::example Finding the angles from the three sides
Triangle $ABC$ has $a=4$, $b=5$, $c=6$. Find its angles (in degrees to two decimal places) and say whether the triangle is acute, right-angled or obtuse.

**Solution**

Using the rearranged form of the cosine rule,
$$\cos A=\frac{b^2+c^2-a^2}{2bc}=\frac{25+36-16}{60}=\frac34,\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}=\frac{16+25-36}{40}=\frac18.$$

A calculator gives $A\approx41.41^\circ$ and $C\approx82.82^\circ$. Hence
$$B=180^\circ-A-C\approx180^\circ-41.41^\circ-82.82^\circ=55.77^\circ.$$

The longest side is $c=6$, so the largest angle is $C$. Since $\cos C=\dfrac18>0$, $C$ is acute, and so all three angles are acute.

So $A\approx41.41^\circ$, $B\approx55.77^\circ$, $C\approx82.82^\circ$, and triangle $ABC$ is acute.
:::

:::warning Pairing the wrong side with the angle
In $a^2=b^2+c^2-2bc\cos A$, the angle $A$ must lie between the sides $b$ and $c$ and be opposite $a$. Before substituting, underline the side opposite the known angle. Also, when the angle is obtuse, $\cos A<0$, so the last term becomes a plus: do not lose that minus sign.
:::

### Type 4. Using the sine rule for sides and the circumradius

**How to start**
1. If two angles are known, find the third from the angle sum $180^\circ$.
2. Find a known pair "side and opposite angle" and compute $2R=\dfrac{a}{\sin A}$.
3. The other sides are $b=2R\sin B$ and $c=2R\sin C$.

:::example Solving a triangle from one side and two angles
In triangle $ABC$, $B=60^\circ$, $C=75^\circ$ and $a=10$. Find the angle $A$, the circumradius $R$, and the sides $b$ and $c$.

**Solution**

The angles of a triangle add up to $180^\circ$, so
$$A=180^\circ-60^\circ-75^\circ=45^\circ.$$

By the sine rule for the pair side $a$ and angle $A$:
$$2R=\frac{a}{\sin A}=\frac{10}{\frac{\sqrt2}{2}}=10\sqrt2,$$
so $R=5\sqrt2\approx7.07$.

Therefore
$$b=2R\sin B=10\sqrt2\cdot\frac{\sqrt3}{2}=5\sqrt6\approx12.25,\qquad c=2R\sin C=10\sqrt2\sin75^\circ\approx13.66.$$

So $A=45^\circ$, $R=5\sqrt2$, $b=5\sqrt6\approx12.25$ and $c\approx13.66$.

**Check.** The largest angle $C=75^\circ$ is opposite the longest side $c\approx13.66$, and the smallest angle $A=45^\circ$ is opposite the shortest side $a=10$, as it should be.
:::

:::warning Forgetting to halve when finding $R$
The ratio $\dfrac{a}{\sin A}$ equals $2R$, the diameter, not the radius. Writing "$2R=\ldots$" first and halving afterwards keeps you safe.
:::

### Type 5. Area, heights, $R$ and $r$

**How to start**
1. Choose an area formula that fits the data (see the table in the key facts).
2. From $S$, deduce the rest: $h_a=\dfrac{2S}{a}$, $R=\dfrac{abc}{4S}$, $r=\dfrac{S}{p}$.
3. If the area and two sides are known, use $\sin A=\dfrac{2S}{bc}$ to find the angle; remember that two supplementary angles share the same sine.

:::example Using three sides to find an area, a height and two radii
Triangle $ABC$ has $BC=21$, $CA=17$, $AB=10$. Find its area $S$, the height $h_a$ from $A$, and the radii $R$ and $r$.

**Solution**

We have $a=21$, $b=17$, $c=10$, and the semi-perimeter is
$$p=\frac{21+17+10}{2}=24.$$

By Heron's formula,
$$S=\sqrt{p(p-a)(p-b)(p-c)}=\sqrt{24\cdot3\cdot7\cdot14}=\sqrt{7056}=84.$$

From $S=\dfrac12ah_a$,
$$h_a=\frac{2S}{a}=\frac{168}{21}=8.$$

From $S=\dfrac{abc}{4R}$ and $S=pr$,
$$R=\frac{abc}{4S}=\frac{21\cdot17\cdot10}{4\cdot84}=\frac{3570}{336}=\frac{85}{8},\qquad r=\frac{S}{p}=\frac{84}{24}=\frac72.$$

So $S=84$, $h_a=8$, $R=\dfrac{85}{8}=10.625$ and $r=\dfrac72=3.5$.
:::

:::example Finding an angle from the area
Triangle $ABC$ has $AB=4$, $AC=6$ and area $6\sqrt3$. Find the angle $A$ and the length of $BC$.

**Solution**

Using $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$, we have
$$6\sqrt3=\frac12\cdot4\cdot6\cdot\sin A=12\sin A,$$
so $\sin A=\dfrac{\sqrt3}{2}$.

Since $0^\circ<A<180^\circ$, either $A=60^\circ$ or $A=120^\circ$. We look at both cases.

Case $A=60^\circ$. By the cosine rule,
$$BC^2=16+36-2\cdot4\cdot6\cdot\frac12=28,$$
so $BC=2\sqrt7\approx5.29$.

Case $A=120^\circ$. By the cosine rule,
$$BC^2=16+36-2\cdot4\cdot6\cdot\left(-\frac12\right)=76,$$
so $BC=2\sqrt{19}\approx8.72$.

So there are two triangles: $A=60^\circ$ with $BC=2\sqrt7$, or $A=120^\circ$ with $BC=2\sqrt{19}$.
:::

### Type 6. Solving a triangle

**How to start**
1. Identify the data: two sides and the included angle, three sides, one side and two angles, or two sides and a non-included angle.
2. Choose the rule using the table in the key facts.
3. When finding an angle with the sine rule, only do it for the angle opposite the shorter side (that angle is certainly acute); if the data are two sides and a non-included angle, always consider both $B$ and $180^\circ-B$ and reject any value that makes two angles add up to more than $180^\circ$.
4. Check: the longer side is opposite the larger angle, and the angles add up to $180^\circ$.

:::example Can two sides and a non-included angle give two triangles?
Solve triangle $ABC$ in each case (angles in degrees to two decimal places, sides to two decimal places).

a) $A=40^\circ$, $a=7$, $b=10$;

b) $A=50^\circ$, $a=9$, $b=6$.

**Solution**

Keep the full precision of each angle on your calculator when finding the sides. The angles shown below are rounded to two decimal places.

a) By the sine rule,
$$\sin B=\frac{b\sin A}{a}=\frac{10\sin40^\circ}{7}\approx0.9183.$$

Two angles have this sine: $B_1\approx66.67^\circ$ and $B_2\approx180^\circ-66.67^\circ=113.33^\circ$. Both are possible, because $40^\circ+113.33^\circ<180^\circ$.

With $B_1\approx66.67^\circ$: $C_1\approx180^\circ-40^\circ-66.67^\circ=73.33^\circ$ and
$$c_1=\frac{a\sin C_1}{\sin A}\approx\frac{7\sin73.33^\circ}{\sin40^\circ}\approx10.43.$$

With $B_2\approx113.33^\circ$: $C_2\approx180^\circ-40^\circ-113.33^\circ=26.67^\circ$ and
$$c_2=\frac{7\sin C_2}{\sin40^\circ}\approx\frac{7\sin26.67^\circ}{\sin40^\circ}\approx4.89.$$

b) By the sine rule,
$$\sin B=\frac{b\sin A}{a}=\frac{6\sin50^\circ}{9}\approx0.5107.$$

Since $b<a$, we have $B<A$, so $B$ is acute: $B\approx30.71^\circ$. (The angle $180^\circ-30.71^\circ=149.29^\circ$ is rejected because $50^\circ+149.29^\circ>180^\circ$.)

Hence $C\approx180^\circ-50^\circ-30.71^\circ=99.29^\circ$ and
$$c=\frac{a\sin C}{\sin A}\approx\frac{9\sin99.29^\circ}{\sin50^\circ}\approx11.59.$$

So in part a) there are two triangles: $B\approx66.67^\circ$, $C\approx73.33^\circ$, $c\approx10.43$, or $B\approx113.33^\circ$, $C\approx26.67^\circ$, $c\approx4.89$; in part b) there is one triangle: $B\approx30.71^\circ$, $C\approx99.29^\circ$, $c\approx11.59$.
:::

:::example Using two sides and the angle between them
Solve triangle $ABC$ given $b=10$, $c=6$ and $A=40^\circ$ (sides to two decimal places, angles in degrees to two decimal places).

**Solution**

Angle $A$ lies between the sides $b$ and $c$. By the cosine rule,
$$a^2=b^2+c^2-2bc\cos A=100+36-120\cos40^\circ\approx44.07,$$
so $a\approx6.64$.

The shortest side is $c=6$, so $C$ is the smallest angle and is therefore acute. By the sine rule,
$$\sin C=\frac{c\sin A}{a}\approx\frac{6\sin40^\circ}{6.639}\approx0.5809,$$
so $C\approx35.52^\circ$.

Hence $B\approx180^\circ-40^\circ-35.52^\circ=104.48^\circ$.

So $a\approx6.64$, $C\approx35.52^\circ$ and $B\approx104.48^\circ$.
:::

:::warning Using the sine rule for an angle that may be obtuse
In the example above, if you compute $\sin B=\dfrac{10\sin40^\circ}{6.639}\approx0.9682$ and press $\sin^{-1}$, the calculator gives $B\approx75.52^\circ$, which is wrong: the correct angle is $104.48^\circ$. A calculator only returns acute angles. So either use the sine rule for the angle opposite the shorter side, or use the consequence of the cosine rule (the cosine tells you at once whether the angle is acute or obtuse).
:::

### Type 7. Proving identities and recognising the shape of a triangle

**How to start**
1. Turn every trigonometric value into side lengths: $\sin A=\dfrac{a}{2R}$ (sine rule), $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ (cosine rule).
2. Simplify algebraically until you reach a relation between the sides.
3. Read off the result: $b=c$ means the triangle is isosceles with apex $A$; $a^2=b^2+c^2$ means it is right-angled at $A$; $a^2>b^2+c^2$ means angle $A$ is obtuse.

:::example Proving a triangle is isosceles
Prove that if triangle $ABC$ satisfies $\sin A=2\sin B\cos C$, then triangle $ABC$ is isosceles.

**Solution**

Let $R$ be the circumradius of triangle $ABC$. By the sine rule and the consequence of the cosine rule,
$$\sin A=\frac{a}{2R},\qquad \sin B=\frac{b}{2R},\qquad \cos C=\frac{a^2+b^2-c^2}{2ab}.$$

Substituting these values into the given equation gives
$$\frac{a}{2R}=2\cdot\frac{b}{2R}\cdot\frac{a^2+b^2-c^2}{2ab}=\frac{a^2+b^2-c^2}{2Ra}.$$

Multiplying both sides by $2Ra>0$ gives
$$a^2=a^2+b^2-c^2,$$
so $b^2=c^2$, that is $b=c$ (since $b$ and $c$ are lengths, both positive).

Hence triangle $ABC$ is isosceles with $AB=AC$.
:::

### Type 8. Real-life problems: distances and heights

**How to start**
1. Name the points, and identify the triangle that contains the quantity you want and what has been measured (sides, angles).
2. The angle of elevation (or depression) is the angle between the line of sight and the horizontal at the observer's eye; find the other angles of the triangle from the angle sum or an exterior angle.
3. Solve the triangle with the sine or cosine rule; sometimes you need to solve two triangles in turn.
4. Remember to add the height of the eye or of the instrument if it is given, and round as asked.

:::example How high is the tower?
To measure the height of a tower $CD$ (foot $D$ on level ground, top $C$), an observer sets up a clinometer in two places. The eyepiece in the two positions is at points $A$ and $B$, both $1.5$ m above the ground and in line with a point $H$ of the tower so that $AH$ is horizontal, with $B$ between $A$ and $H$ and $AB=30$ m. From $A$ the angle of elevation of the top $C$ is $35^\circ$, and from $B$ it is $50^\circ$. Find the height $CD$ of the tower (to one decimal place).

**Solution**

From the statement, $\angle CAB=35^\circ$ and $\angle CBH=50^\circ$. In triangle $ABC$:
$$\angle ABC=180^\circ-50^\circ=130^\circ,\qquad \angle ACB=180^\circ-35^\circ-130^\circ=15^\circ.$$

By the sine rule in triangle $ABC$:
$$BC=\frac{AB\cdot\sin\angle CAB}{\sin\angle ACB}=\frac{30\sin35^\circ}{\sin15^\circ}\approx66.48\ \text{(m)}.$$

Triangle $BHC$ is right-angled at $H$, so
$$CH=BC\cdot\sin\angle CBH\approx66.48\cdot\sin50^\circ\approx50.93\ \text{(m)}.$$

Point $H$ is $1.5$ m above the ground, so
$$CD=CH+HD\approx50.93+1.5=52.43\ \text{(m)}.$$

So the tower is about $52.4$ m tall.
:::

:::example How far is the lighthouse from the shore?
Two points $A$ and $B$ lie on a straight shoreline with $AB=500$ m. A lighthouse $C$ stands on an island offshore. The measured angles are $\angle CAB=72^\circ$ and $\angle CBA=65^\circ$. Find the distance from the lighthouse to the shore (that is, to the line $AB$), to the nearest metre.

**Solution**

In triangle $ABC$:
$$\angle ACB=180^\circ-72^\circ-65^\circ=43^\circ.$$

By the sine rule,
$$AC=\frac{AB\cdot\sin\angle CBA}{\sin\angle ACB}=\frac{500\sin65^\circ}{\sin43^\circ}\approx664.45\ \text{(m)}.$$

Let $H$ be the foot of the perpendicular from $C$ to the line $AB$. Triangle $AHC$ is right-angled at $H$, so
$$CH=AC\cdot\sin\angle CAB\approx664.45\cdot\sin72^\circ\approx631.93\ \text{(m)}.$$

So the lighthouse is about $632$ m from the shore.
:::

:::warning Forgetting the height of the observer's eye
An angle of elevation is measured from the eye (or the instrument), not from the ground. The triangle only gives the height above the horizontal plane through the eye; you must add the height of the eye above the ground to get the real height.
:::

## Practice

### Getting started

:::exercise
Evaluate the following expressions.

a) $E=2\sin150^\circ+\cos^2135^\circ-3\tan^2120^\circ$;

b) $F=\cos0^\circ+\cos30^\circ+\cos45^\circ+\cos60^\circ+\cos90^\circ+\cos120^\circ+\cos135^\circ+\cos150^\circ+\cos180^\circ$.

::hint
Use the table of exact trigonometric values together with the supplementary angle identity $\cos(180^\circ-\alpha)=-\cos\alpha$.

**Work it through**
1. a) Read off or work out $\sin150^\circ$, $\cos135^\circ$, $\tan120^\circ$ and substitute.
2. b) Pair up supplementary angles: $0^\circ$ with $180^\circ$, $30^\circ$ with $150^\circ$, $45^\circ$ with $135^\circ$, $60^\circ$ with $120^\circ$.

::solution
a) By the supplementary-angle rule and the table of special values,
$$\sin150^\circ=\sin30^\circ=\frac12,\qquad \cos135^\circ=-\cos45^\circ=-\frac{\sqrt2}{2},\qquad \tan120^\circ=-\tan60^\circ=-\sqrt3.$$

Substituting into $E$, we get
$$E=2\cdot\frac12+\left(-\frac{\sqrt2}{2}\right)^2-3\cdot\left(-\sqrt3\right)^2=1+\frac12-9=-\frac{15}{2}.$$

b) By the supplementary-angle rule, $\cos180^\circ=-\cos0^\circ$, $\cos150^\circ=-\cos30^\circ$, $\cos135^\circ=-\cos45^\circ$, $\cos120^\circ=-\cos60^\circ$. So the supplementary pairs cancel:
$$F=(\cos0^\circ+\cos180^\circ)+(\cos30^\circ+\cos150^\circ)+(\cos45^\circ+\cos135^\circ)+(\cos60^\circ+\cos120^\circ)+\cos90^\circ=0+0+0+0+0=0.$$

So $E=-\dfrac{15}{2}$ and $F=0$.

**Answer.** $E=-\dfrac{15}{2}$; $F=0$.
:::

:::exercise
Let $\alpha$ be an angle with $90^\circ<\alpha<180^\circ$ and $\sin\alpha=\dfrac23$. Find $\cos\alpha$, $\tan\alpha$ and $\cot\alpha$.

::hint
Use $\sin^2\alpha+\cos^2\alpha=1$ to find $\cos\alpha$, remembering that an obtuse angle always gives a negative cosine.

**Work it through**
1. Find $\cos^2\alpha$.
2. Take the negative value for $\cos\alpha$.
3. Find $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ and $\cot\alpha=\dfrac{1}{\tan\alpha}$, rationalising the denominator.

::solution
From $\sin^2\alpha+\cos^2\alpha=1$ we get
$$\cos^2\alpha=1-\sin^2\alpha=1-\frac49=\frac59.$$

Since $90^\circ<\alpha<180^\circ$, $\cos\alpha<0$, so $\cos\alpha=-\dfrac{\sqrt5}{3}$.

Therefore
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{2/3}{-\sqrt5/3}=-\frac{2}{\sqrt5}=-\frac{2\sqrt5}{5},\qquad \cot\alpha=\frac{\cos\alpha}{\sin\alpha}=\frac{-\sqrt5/3}{2/3}=-\frac{\sqrt5}{2}.$$

So $\cos\alpha=-\dfrac{\sqrt5}{3}$, $\tan\alpha=-\dfrac{2\sqrt5}{5}$ and $\cot\alpha=-\dfrac{\sqrt5}{2}$.

**Answer.** $\cos\alpha=-\dfrac{\sqrt5}{3}$; $\tan\alpha=-\dfrac{2\sqrt5}{5}$; $\cot\alpha=-\dfrac{\sqrt5}{2}$.
:::

:::exercise
Triangle $ABC$ has $AB=8$, $BC=15$ and $B=60^\circ$. Find the length of $AC$ and the area of triangle $ABC$.

::hint
Apply the cosine rule $b^2=a^2+c^2-2ac\cos B$ for the third side, then find the area with $S=\dfrac12ac\sin B$.

**Work it through**
1. Angle $B$ lies between $BA$ and $BC$ and is opposite $AC$: use the cosine rule.
2. Use the two sides $BA$, $BC$ and the angle $B$ for the area.

::solution
Angle $B$ lies between the sides $BA=8$ and $BC=15$ and is opposite $AC$. By the cosine rule,
$$AC^2=BA^2+BC^2-2\cdot BA\cdot BC\cdot\cos60^\circ=64+225-2\cdot8\cdot15\cdot\frac12=289-120=169.$$

Hence $AC=13$.

The area of triangle $ABC$ is
$$S=\frac12\cdot BA\cdot BC\cdot\sin60^\circ=\frac12\cdot8\cdot15\cdot\frac{\sqrt3}{2}=30\sqrt3.$$

So $AC=13$ and the area of triangle $ABC$ is $30\sqrt3\approx51.96$.

**Answer.** $AC=13$; $S=30\sqrt3$.
:::

:::exercise
Triangle $ABC$ has $B=45^\circ$, $C=105^\circ$ and $BC=6$. Find the angle $A$, the circumradius $R$ and the length of $AC$.

::hint
Find the missing angle using the $180^\circ$ angle sum, then apply $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=2R$ for the rest.

**Work it through**
1. Find $A$.
2. The side $BC=a$ is opposite angle $A$: compute $2R=\dfrac{a}{\sin A}$.
3. The side $AC=b$ is opposite angle $B$: $b=2R\sin B$.

::solution
The angles of a triangle add up to $180^\circ$, so
$$A=180^\circ-45^\circ-105^\circ=30^\circ.$$

The side $BC=a=6$ is opposite angle $A$. By the sine rule,
$$2R=\frac{a}{\sin A}=\frac{6}{\sin30^\circ}=\frac{6}{1/2}=12,$$
so $R=6$.

The side $AC=b$ is opposite angle $B$, so
$$AC=2R\sin B=12\sin45^\circ=12\cdot\frac{\sqrt2}{2}=6\sqrt2.$$

So $A=30^\circ$, $R=6$ and $AC=6\sqrt2\approx8.49$.

**Answer.** $A=30^\circ$; $R=6$; $AC=6\sqrt2$.
:::

### Putting the ideas to work

:::exercise
Triangle $ABC$ has $BC=20$, $CA=13$, $AB=11$. Find its area $S$, the height $h_a$ from $A$, the inradius $r$ and the circumradius $R$.

::hint
Use Heron’s formula to find $S$. Then use $h_a=\dfrac{2S}{a}$, $r=\dfrac{S}{p}$ and $R=\dfrac{abc}{4S}$.

**Work it through**
1. Find the semi-perimeter $p$.
2. Find $S$ with Heron's formula.
3. Deduce $h_a$, $r$ and $R$ from $S$.

::solution
We have $a=20$, $b=13$, $c=11$, and the semi-perimeter is
$$p=\frac{20+13+11}{2}=22.$$

By Heron's formula,
$$S=\sqrt{p(p-a)(p-b)(p-c)}=\sqrt{22\cdot2\cdot9\cdot11}=\sqrt{4356}=66.$$

The height from $A$ is
$$h_a=\frac{2S}{a}=\frac{132}{20}=6.6.$$

The inradius and circumradius are
$$r=\frac{S}{p}=\frac{66}{22}=3,\qquad R=\frac{abc}{4S}=\frac{20\cdot13\cdot11}{4\cdot66}=\frac{2860}{264}=\frac{65}{6}.$$

So $S=66$, $h_a=6.6$, $r=3$ and $R=\dfrac{65}{6}\approx10.83$.

**Answer.** $S=66$; $h_a=6.6$; $r=3$; $R=\dfrac{65}{6}$.
:::

:::exercise
Triangle $ABC$ has $A=60^\circ$, $a=5$, $b=4$. Find the angles $B$ and $C$ (in degrees to two decimal places) and the length of side $c$.

::hint
Use $\sin B=\dfrac{b\sin A}{a}$. Could both angles with this sine fit alongside the given angle?

**Work it through**
1. Find $\sin B$, find the two angles with that sine, and reject the one that does not work.
2. Find $C$.
3. To get $c$ exactly, write the cosine rule for angle $A$ as a quadratic equation in $c$.

::solution
By the sine rule,
$$\sin B=\frac{b\sin A}{a}=\frac{4\cdot\frac{\sqrt3}{2}}{5}=\frac{2\sqrt3}{5}\approx0.6928.$$

The two angles with this sine are $B\approx43.85^\circ$ and $B\approx136.15^\circ$. The second is rejected because $60^\circ+136.15^\circ>180^\circ$ (you can also see it from $b<a$, which gives $B<A=60^\circ$). So $B\approx43.85^\circ$.

Hence
$$C\approx180^\circ-60^\circ-43.85^\circ=76.15^\circ.$$

By the cosine rule for angle $A$:
$$a^2=b^2+c^2-2bc\cos A\ \Leftrightarrow\ 25=16+c^2-2\cdot4\cdot c\cdot\frac12\ \Leftrightarrow\ c^2-4c-9=0.$$

This equation has the roots $c=2+\sqrt{13}$ and $c=2-\sqrt{13}<0$ (rejected, since $c>0$). Therefore $c=2+\sqrt{13}\approx5.61$.

So $B\approx43.85^\circ$, $C\approx76.15^\circ$ and $c=2+\sqrt{13}\approx5.61$.

**Answer.** $B\approx43.85^\circ$; $C\approx76.15^\circ$; $c=2+\sqrt{13}\approx5.61$.
:::

:::exercise
Solve triangle $ABC$ given $a=9$, $b=6$ and $C=50^\circ$ (sides to two decimal places, angles in degrees to two decimal places).

::hint
Find the missing side via the cosine rule, then use the sine rule on the angle opposite the shorter side.

**Work it through**
1. Find $c$ with the cosine rule.
2. Angle $B$ is opposite $b=6<a$, so $B$ is acute: find $B$ with the sine rule.
3. Find $A$ from the angle sum.

::solution
Angle $C$ lies between the sides $a$ and $b$. By the cosine rule,
$$c^2=a^2+b^2-2ab\cos C=81+36-108\cos50^\circ\approx47.58,$$
so $c\approx6.90$.

Since $b<a$, we have $B<A$, so $B$ is acute. By the sine rule,
$$\sin B=\frac{b\sin C}{c}\approx\frac{6\sin50^\circ}{6.898}\approx0.6663,$$
so $B\approx41.79^\circ$.

Hence
$$A\approx180^\circ-50^\circ-41.79^\circ=88.21^\circ.$$

So $c\approx6.90$, $B\approx41.79^\circ$ and $A\approx88.21^\circ$.

**Answer.** $c\approx6.90$; $B\approx41.79^\circ$; $A\approx88.21^\circ$.
:::

:::exercise
A walker goes from point $A$ along a straight road to point $B$, with $AB=8$ km, then turns onto another straight road and walks a further $5$ km to point $C$. Given that $\angle ABC=140^\circ$, how far is the walker from the starting point $A$ (to two decimal places of a kilometre)?

::hint
Identify the two known sides and the angle between them so you can apply the cosine rule directly.

**Work it through**
1. In triangle $ABC$, angle $B$ lies between the known sides $BA$ and $BC$.
2. Find $AC^2$, noting that $\cos140^\circ<0$.

::solution
Consider triangle $ABC$ with $BA=8$ km, $BC=5$ km and $\angle ABC=140^\circ$ between these sides. By the cosine rule,
$$AC^2=BA^2+BC^2-2\cdot BA\cdot BC\cdot\cos140^\circ=64+25-80\cos140^\circ.$$

Since $\cos140^\circ=-\cos40^\circ\approx-0.7660$,
$$AC^2\approx89+80\cdot0.7660=150.28,$$
so $AC\approx12.26$ (km).

So the walker is about $12.26$ km from the starting point.

**Answer.** $AC\approx12.26$ km.
:::

:::exercise
From point $A$ on the roof of a building $8$ m high, a person sees the top $C$ of an aerial mast at an angle of elevation of $40^\circ$ and the foot $D$ of the mast at an angle of depression of $15^\circ$. The building and the mast both stand vertically on level ground; take the person's eye to be exactly at $A$. Find the height $CD$ of the mast (to one decimal place).

::hint
Draw a horizontal line through the observer’s eye. Mark the angles above and below it before applying the sine rule.

**Work it through**
1. Let $H$ be the point on the mast with $AH$ horizontal; triangle $AHD$ is right-angled at $H$ with $HD=8$ m, so find $AD$.
2. In triangle $ACD$, find the angles $\angle CAD$, $\angle ADC$ and $\angle ACD$.
3. Use the sine rule to find $CD$.

::solution
Let $H$ be the point on the mast with $AH$ horizontal. Then $HD$ equals the height of the building, $HD=8$ m, and $\angle HAD=15^\circ$, $\angle HAC=40^\circ$.

Triangle $AHD$ is right-angled at $H$, so
$$AD=\frac{HD}{\sin\angle HAD}=\frac{8}{\sin15^\circ}\approx30.91\ \text{(m)}.$$

Consider triangle $ACD$. We have $\angle CAD=40^\circ+15^\circ=55^\circ$. In the right-angled triangle $AHD$, $\angle ADH=90^\circ-15^\circ=75^\circ$, that is $\angle ADC=75^\circ$. Hence
$$\angle ACD=180^\circ-55^\circ-75^\circ=50^\circ.$$

By the sine rule in triangle $ACD$:
$$CD=\frac{AD\cdot\sin\angle CAD}{\sin\angle ACD}\approx\frac{30.91\cdot\sin55^\circ}{\sin50^\circ}\approx33.05\ \text{(m)}.$$

So the mast is about $33.1$ m tall.

**Answer.** $CD\approx33.1$ m.
:::

:::exercise
Prove that in every triangle $ABC$:
$$b^2-c^2=a\left(b\cos C-c\cos B\right).$$

::hint
Express the cosines in terms of the side lengths using $\cos B=\dfrac{c^2+a^2-b^2}{2ca}$ and $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$.

**Work it through**
1. Write $b\cos C$ and $c\cos B$ separately in terms of $a$, $b$, $c$.
2. Subtract, then multiply by $a$.

::solution
By the consequence of the cosine rule,
$$b\cos C=b\cdot\frac{a^2+b^2-c^2}{2ab}=\frac{a^2+b^2-c^2}{2a},\qquad c\cos B=c\cdot\frac{c^2+a^2-b^2}{2ca}=\frac{a^2+c^2-b^2}{2a}.$$

Subtracting, we get
$$b\cos C-c\cos B=\frac{(a^2+b^2-c^2)-(a^2+c^2-b^2)}{2a}=\frac{2b^2-2c^2}{2a}=\frac{b^2-c^2}{a}.$$

Multiplying both sides by $a$ gives $a\left(b\cos C-c\cos B\right)=b^2-c^2$.

Hence the identity $b^2-c^2=a\left(b\cos C-c\cos B\right)$ holds in every triangle $ABC$.

**Answer.** The identity is proved.
:::

### Challenge questions

:::exercise
Triangle $ABC$ has $AB=4$, $AC=6$, $BC=8$. Let $M$ be the midpoint of side $BC$.

a) Find $\cos B$.

b) Find the length of the median $AM$.

c) Find $\cos\angle AMB$.

::hint
Find $\cos B$ from the main triangle's sides first, then apply the cosine rule inside triangle $ABM$.

**Work it through**
1. a) Use the three sides of triangle $ABC$ to find $\cos B$.
2. b) In triangle $ABM$ you know $BA$, $BM$ and the included angle $B$: use the cosine rule.
3. c) Triangle $ABM$ now has all three sides known: use the consequence of the cosine rule for the angle at $M$.

::solution
a) By the consequence of the cosine rule in triangle $ABC$ (angle $B$ is opposite $AC$):
$$\cos B=\frac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}=\frac{16+64-36}{2\cdot4\cdot8}=\frac{44}{64}=\frac{11}{16}.$$

b) Since $M$ is the midpoint of $BC$, $BM=\dfrac{BC}{2}=4$. In triangle $ABM$, angle $B$ lies between the sides $BA=4$ and $BM=4$. By the cosine rule,
$$AM^2=BA^2+BM^2-2\cdot BA\cdot BM\cdot\cos B=16+16-2\cdot4\cdot4\cdot\frac{11}{16}=32-22=10.$$

Hence $AM=\sqrt{10}$.

c) Triangle $ABM$ has $MA=\sqrt{10}$, $MB=4$, $AB=4$. By the consequence of the cosine rule for the angle at $M$ (opposite $AB$):
$$\cos\angle AMB=\frac{MA^2+MB^2-AB^2}{2\cdot MA\cdot MB}=\frac{10+16-16}{2\cdot\sqrt{10}\cdot4}=\frac{10}{8\sqrt{10}}=\frac{\sqrt{10}}{8}.$$

So $\cos B=\dfrac{11}{16}$, $AM=\sqrt{10}\approx3.16$ and $\cos\angle AMB=\dfrac{\sqrt{10}}{8}$.

**Answer.** a) $\cos B=\dfrac{11}{16}$; b) $AM=\sqrt{10}$; c) $\cos\angle AMB=\dfrac{\sqrt{10}}{8}$.
:::

:::exercise
Two trees, $C$ and $D$, stand on the far bank of a river. On the near bank, two points $A$ and $B$ are chosen with $AB=100$ m; the points $C$ and $D$ lie on the same side of the line $AB$. The measured angles are
$$\angle CAB=80^\circ,\quad \angle CBA=50^\circ,\quad \angle DAB=45^\circ,\quad \angle DBA=95^\circ.$$
Find the distance $CD$ between the two trees (to one decimal place).

::hint
Which two distances from $A$ can you find using the sine rule? They form two sides of a triangle with $CD$.

**Work it through**
1. In triangle $ABC$, find $\angle ACB$ and then $AC$.
2. In triangle $ABD$, find $\angle ADB$ and then $AD$.
3. Since $C$ and $D$ are on the same side of $AB$, $\angle CAD=\angle CAB-\angle DAB$; use the cosine rule in triangle $ACD$.

::solution
In triangle $ABC$: $\angle ACB=180^\circ-80^\circ-50^\circ=50^\circ$. By the sine rule,
$$AC=\frac{AB\cdot\sin\angle CBA}{\sin\angle ACB}=\frac{100\sin50^\circ}{\sin50^\circ}=100\ \text{(m)}.$$

In triangle $ABD$: $\angle ADB=180^\circ-45^\circ-95^\circ=40^\circ$. By the sine rule,
$$AD=\frac{AB\cdot\sin\angle DBA}{\sin\angle ADB}=\frac{100\sin95^\circ}{\sin40^\circ}\approx154.98\ \text{(m)}.$$

Since $C$ and $D$ lie on the same side of the line $AB$ and $\angle DAB<\angle CAB$, the ray $AD$ lies between the rays $AB$ and $AC$. Therefore
$$\angle CAD=\angle CAB-\angle DAB=80^\circ-45^\circ=35^\circ.$$

By the cosine rule in triangle $ACD$:
$$CD^2=AC^2+AD^2-2\cdot AC\cdot AD\cdot\cos35^\circ\approx100^2+154.98^2-2\cdot100\cdot154.98\cdot\cos35^\circ\approx8628.4,$$
so $CD\approx92.9$ (m).

So the two trees are about $92.9$ m apart.

**Answer.** $CD\approx92.9$ m.
:::

## Check your understanding

Look at the angle you know. If it lies between two known sides, the cosine rule gives you the third. If you have an angle and its opposite side, look for a second pair to use in the sine rule.

The distance from your first marker to the tree may run diagonally across the river. To find the width between parallel banks, which perpendicular distance do you need?

**Related lessons**

- [Trigonometric values of angles from 0° to 180°](lesson:trig-ratios-0-180)
- [Trigonometry in triangles](lesson:triangle-relations)
