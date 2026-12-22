---
title: "Trigonometric ratios and right-triangle relations"
slug: trigonometric-ratios-and-right-triangle-relations-grade-9
grade: 9
chapter: g9-right-triangle-trig
description: "Explore trigonometric ratios and right-triangle relations with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

Two friends stand 20 m apart on level ground, in line with a building and on the same side of it. The angles of elevation to the roof are $45^\circ$ and $30^\circ$. How could they find the height of the building if they ignore eye height?

With two angles and one distance, trigonometric ratios give the height of the building. This guide covers the trigonometric ratios of acute angles and the relations between sides and angles in right-angled triangles.

## Key ideas

:::definition Trigonometric ratios of an acute angle
In a right-angled triangle with an acute angle $\alpha$:
$$\sin\alpha=\frac{\text{opposite}}{\text{hypotenuse}},\quad \cos\alpha=\frac{\text{adjacent}}{\text{hypotenuse}},\quad \tan\alpha=\frac{\text{opposite}}{\text{adjacent}},\quad \cot\alpha=\frac{\text{adjacent}}{\text{opposite}}.$$
:::

:::theorem Complementary angles
If $\alpha+\beta=90^\circ$, then
$$\sin\alpha=\cos\beta,\quad \cos\alpha=\sin\beta,\quad \tan\alpha=\cot\beta,\quad \cot\alpha=\tan\beta.$$
:::

:::theorem Relations between sides and angles in a right-angled triangle
In triangle $ABC$ with a right angle at $A$:
- Each leg equals the hypotenuse times the sine of the opposite angle, or times the cosine of the adjacent angle:
$$b=a\sin B=a\cos C,\qquad c=a\sin C=a\cos B.$$
- Each leg equals the other leg times the tangent of the opposite angle, or times the cotangent of the adjacent angle:
$$b=c\tan B=c\cot C,\qquad c=b\tan C=b\cot B.$$
:::

## Worked examples

### Example 1. Using complementary angles without a calculator

Use this to work with complementary angles, which often removes the need for a calculator.

:::example
Without a calculator, evaluate $M=\dfrac{\sin32^\circ}{\cos58^\circ}+\tan17^\circ\cdot\tan73^\circ$.

**Key idea.** Complementary angles and $\tan\alpha\cdot\cot\alpha=1$.

**How to start**
1. Write $\cos58^\circ=\sin32^\circ$.
2. Write $\tan73^\circ=\cot17^\circ$.

**Solution**

Since $58^\circ+32^\circ=90^\circ$, we have $\cos58^\circ=\sin32^\circ$.

Since $73^\circ+17^\circ=90^\circ$, we have $\tan73^\circ=\cot17^\circ$. Also $\tan17^\circ\cdot\cot17^\circ=1$.

Hence
$$M=\frac{\sin32^\circ}{\sin32^\circ}+\tan17^\circ\cdot\cot17^\circ=1+1=2.$$

So $M=2$.
:::

### Example 2. Solving a right-angled triangle from a side and an angle

The relations in a right-angled triangle let you solve it from one side and one acute angle.

:::example
Solve triangle $ABC$ with a right angle at $A$, given $AC=4$ cm and $\angle B=50^\circ$ (sides to two decimal places).

**Key idea.** $c=b\cot B$; $b=a\sin B$.

**How to start**
1. $\angle C=90^\circ-50^\circ$.
2. $AB=AC\cot B=\dfrac{AC}{\tan B}$; $BC=\dfrac{AC}{\sin B}$.

**Solution**

Consider triangle $ABC$ with a right angle at $A$. We need to find $\widehat C$, $AB$ and $BC$.

Since $\widehat B+\widehat C=90^\circ$, we have $\widehat C=90^\circ-50^\circ=40^\circ$.

For the angle $B$, the side $AC$ is opposite and the side $AB$ is adjacent. We have $AC=AB\cdot\tan B$, so
$$AB=\frac{AC}{\tan B}=\frac{4}{\tan50^\circ}\approx3.36\ \text{(cm)}.$$

We have $AC=BC\cdot\sin B$, so
$$BC=\frac{AC}{\sin B}=\frac{4}{\sin50^\circ}\approx5.22\ \text{(cm)}.$$

So $\widehat C=40^\circ$, $AB\approx3.36$ cm, $BC\approx5.22$ cm.

**Answer.** $\widehat{C}=40^\circ$, $AB\approx3.36$ cm, $BC\approx5.22$ cm.
:::

### Example 3. Finding trigonometric ratios from two sides

Knowing two sides of a right-angled triangle gives all the trigonometric ratios of an acute angle.

:::example
Triangle $ABC$ has a right angle at $A$, $AB=8$ cm and $AC=6$ cm. Find the trigonometric ratios of angle $B$.

**Solution**

In the right-angled triangle $ABC$, $BC^2=AB^2+AC^2$ (Pythagoras' theorem). For angle $B$, the opposite side is $AC$ and the adjacent side is $AB$. Hence

$$BC=\sqrt{8^2+6^2}=\sqrt{100}=10;\qquad \sin B=\frac{6}{10}=\frac35,\quad \cos B=\frac{8}{10}=\frac45,\quad \tan B=\frac68=\frac34,\quad \cot B=\frac86=\frac43.$$

So $\sin B=\dfrac35$, $\cos B=\dfrac45$, $\tan B=\dfrac34$, $\cot B=\dfrac43$.
:::

### Example 4. Finding both shorter sides from the hypotenuse and an angle

From the hypotenuse and one acute angle, sine and cosine give both shorter sides.

:::example
Triangle $ABC$ has a right angle at $A$, $BC=12$ cm and $\angle B=40^\circ$. Find $AC$ and $AB$ (rounded to two decimal places).

**Solution**

Applying the side–angle relations to triangle $ABC$ with a right angle at $A$ ($AC$ is opposite angle $B$, $AB$ is adjacent to it), we get

$$AC=BC\sin B=12\sin40^\circ\approx7.71;\qquad AB=BC\cos B=12\cos40^\circ\approx9.19.$$

So $AC\approx7.71$ cm and $AB\approx9.19$ cm.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Mixing up opposite and adjacent.** Many people write, in a triangle with a right angle at $A$, $\sin C=\dfrac{AC}{BC}$. That is wrong, because the side opposite $C$ is $AB$. Right: $\sin C=\dfrac{AB}{BC}$.
:::

:::warning
**Choosing the wrong ratio.**

**Common slip.** $AC=BC\cos B$.

**Why?** $AC$ is opposite angle $B$, so it goes with sine.

**Try this instead.** $AC=BC\sin B$ (or $BC\cos C$).
:::

:::warning
**Putting the hypotenuse on top.** Some people write $\cos B=\dfrac{BC}{AB}$. This ratio is greater than $1$, but $\cos B<1$. Right: $\cos B=\dfrac{AB}{BC}$.
:::

:::warning
**Dividing instead of multiplying.**

**Common slip.** $AC=\dfrac{AB}{\tan B}$.

**Why?** $\tan B=\dfrac{AC}{AB}$, so $AC=AB\tan B$.

**Try this instead.** Divide only when the side you want is in the denominator, for example $BC=\dfrac{AC}{\sin B}$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Point to the angle you’re using. Now switch to the other acute angle. Which two sides have swapped roles?

### Recall

:::exercise Recall
Triangle $ABC$ has a right angle at $A$, $BC=8$ cm and $\angle C=30^\circ$. Find $AB$ and $AC$.

::hint
**Key idea.** $c=a\sin C$, $b=a\cos C$; $\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}2$.

**How to start**
1. $AB$ is opposite angle $C$.
2. $AC$ is adjacent to angle $C$.

::solution
Consider triangle $ABC$ with a right angle at $A$. The side $AB$ is opposite the angle $C$ and the side $AC$ is adjacent to it. Using the relations between the sides and angles of a right-angled triangle, we have
$$AB=BC\cdot\sin C=8\cdot\sin30^\circ=8\cdot\frac12=4\ \text{(cm)};$$
$$AC=BC\cdot\cos C=8\cdot\cos30^\circ=8\cdot\frac{\sqrt3}{2}=4\sqrt3\approx6.93\ \text{(cm)}.$$

So $AB=4$ cm and $AC=4\sqrt3\approx6.93$ cm.
:::

:::exercise Recall
Triangle $ABC$ has a right angle at $A$, $AB=3$ and $AC=4$. Find the trigonometric ratios of angle $B$.

::hint
**Key idea.** The definitions of the four ratios; Pythagoras' theorem.

**How to start**
1. Find $BC$.
2. For angle $B$: the opposite side is $AC$, the adjacent side is $AB$.

::solution
Consider triangle $ABC$ with a right angle at $A$. By Pythagoras' theorem, we have
$$BC^2=AB^2+AC^2=3^2+4^2=25,$$
so $BC=5$.

For the angle $B$: the opposite side is $AC=4$, the adjacent side is $AB=3$ and the hypotenuse is $BC=5$. Hence
$$\sin B=\frac{AC}{BC}=\frac45;\quad \cos B=\frac{AB}{BC}=\frac35;\quad \tan B=\frac{AC}{AB}=\frac43;\quad \cot B=\frac{AB}{AC}=\frac34.$$

So $\sin B=\dfrac45$, $\cos B=\dfrac35$, $\tan B=\dfrac43$, $\cot B=\dfrac34$.
:::

### Understanding

:::exercise Understanding
Triangle $ABC$ has a right angle at $A$, $BC=17$ and $AB=8$. Find the trigonometric ratios of angle $C$.

::hint
**Key idea.** $AC^2=BC^2-AB^2$; for angle $C$, the opposite side is $AB$.

**How to start**
1. Find $AC$.
2. Write the four ratios.

::solution
Consider triangle $ABC$ with a right angle at $A$. By Pythagoras' theorem, we have
$$AC^2=BC^2-AB^2=17^2-8^2=289-64=225,$$
so $AC=15$.

For the angle $C$: the opposite side is $AB=8$, the adjacent side is $AC=15$ and the hypotenuse is $BC=17$. Hence
$$\sin C=\frac{AB}{BC}=\frac8{17};\quad \cos C=\frac{AC}{BC}=\frac{15}{17};\quad \tan C=\frac{AB}{AC}=\frac8{15};\quad \cot C=\frac{AC}{AB}=\frac{15}8.$$

So $\sin C=\dfrac8{17}$, $\cos C=\dfrac{15}{17}$, $\tan C=\dfrac8{15}$, $\cot C=\dfrac{15}8$.
:::

:::exercise Understanding
Calculate:

a) $\sin45^\circ\cdot\cos45^\circ$;
b) $\tan60^\circ-\cot30^\circ+\tan45^\circ$.

::hint
**Key idea.** The table of special-angle ratios.

**How to start**
1. Substitute the values.
2. Work it out.

::solution
We use the table of trigonometric ratios of special angles.

a) $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$. Hence
$$\sin45^\circ\cdot\cos45^\circ=\frac{\sqrt2}2\cdot\frac{\sqrt2}2=\frac24=\frac12.$$

b) We have $\tan60^\circ=\sqrt3$, $\cot30^\circ=\sqrt3$, $\tan45^\circ=1$. Hence
$$\tan60^\circ-\cot30^\circ+\tan45^\circ=\sqrt3-\sqrt3+1=1.$$

So the values of the two expressions are $\dfrac12$ and $1$ respectively.
:::

:::exercise Understanding
Solve triangle $ABC$ with a right angle at $A$, given $AB=9$ cm and $BC=15$ cm (angles to the nearest degree).

::hint
**Key idea.** Pythagoras' theorem; $\sin C=\dfrac{AB}{BC}$.

**How to start**
1. Find $AC$.
2. Find angle $C$, then angle $B=90^\circ-\angle C$.

::solution
To solve this right-angled triangle, we still need to find $AC$, $\widehat C$ and $\widehat B$.

Consider triangle $ABC$ with a right angle at $A$. By Pythagoras' theorem, we have
$$AC^2=BC^2-AB^2=15^2-9^2=225-81=144,$$
so $AC=12$ cm.

$\sin C=\dfrac{AB}{BC}=\dfrac{9}{15}=0.6$, so $\widehat C\approx37^\circ$.

Since $\widehat B+\widehat C=90^\circ$, we have $\widehat B\approx90^\circ-37^\circ=53^\circ$.

So $AC=12$ cm, $\widehat C\approx37^\circ$, $\widehat B\approx53^\circ$.

**Answer.** $AC=12$ cm, $\widehat{C}\approx37^\circ$, $\widehat{B}\approx53^\circ$.
:::

### Application

:::exercise Application
A $6$ m ladder leans against a wall and makes an angle of $70^\circ$ with the ground. How far is its foot from the wall, and how high is its top (rounded to two decimal places)?

::hint
**Key idea.** The ladder is the hypotenuse; the distance to the wall is adjacent to the $70^\circ$ angle.

**How to start**
1. Distance $=6\cos70^\circ$.
2. Height $=6\sin70^\circ$.

::solution
Let $A$ be the top of the ladder (touching the wall), $B$ its foot and $C$ the foot of the wall. Then triangle $ABC$ has a right angle at $C$, hypotenuse $AB=6$ m and $\widehat{ABC}=70^\circ$.

The distance from the foot of the ladder to the wall is
$$BC=AB\cdot\cos70^\circ=6\cos70^\circ\approx2.05\ \text{(m)}.$$

The height of the top of the ladder is
$$AC=AB\cdot\sin70^\circ=6\sin70^\circ\approx5.64\ \text{(m)}.$$

So the foot of the ladder is about $2.05$ m from the wall and its top is about $5.64$ m high.
:::

:::exercise Application
When the sun's rays make an angle of $52^\circ$ with the ground, a tree casts a shadow $9$ m long on flat ground. Find the height of the tree (rounded to one decimal place).

::hint
**Key idea.** The height is opposite the $52^\circ$ angle and the shadow is adjacent to it.

**How to start**
1. Draw the right-angled triangle: tree, shadow, sun's ray.
2. Height $=9\tan52^\circ$.

::solution
Let $A$ be the top of the tree, $H$ its foot and $B$ the end of its shadow on the ground. Then triangle $AHB$ has a right angle at $H$, with $HB=9$ m, and the angle between the sun's rays and the ground is $\widehat{ABH}=52^\circ$.

In triangle $AHB$, we have
$$AH=HB\cdot\tan B=9\tan52^\circ\approx11.5\ \text{(m)}.$$

So the tree is about $11.5$ m tall.
:::

:::exercise Application
Triangle $ABC$ has a right angle at $A$, $BC=10$ cm and $\sin B=0.6$.

a) Find $AC$.

b) Find $AB$.

c) Find $\tan B$ and $\cos C$.

d) Find the size of angle $B$ (to the nearest degree).

::hint
**Key idea.** $\sin B=\dfrac{AC}{BC}$; Pythagoras' theorem; $\cos C=\sin B$ because the angles are complementary.

**How to start**
1. $AC=BC\cdot\sin B$.
2. $AB=\sqrt{BC^2-AC^2}$.
3. Write the ratios; press `SHIFT` `sin` $0.6$.

::solution
a) Consider triangle $ABC$ with a right angle at $A$. We have $\sin B=\dfrac{AC}{BC}$, so
$$AC=BC\cdot\sin B=10\cdot0.6=6\ \text{(cm)}.$$

So $AC=6$ cm.

b) By Pythagoras' theorem, we have
$$AB^2=BC^2-AC^2=10^2-6^2=64,$$
so $AB=8$ cm.

So $AB=8$ cm.

c) $\tan B=\dfrac{AC}{AB}=\dfrac68=0.75$.

Since $\widehat B+\widehat C=90^\circ$ (complementary angles), we have $\cos C=\sin B=0.6$.

So $\tan B=0.75$ and $\cos C=0.6$.

d) From $\sin B=0.6$, using a calculator, we get $\widehat B\approx36.87^\circ\approx37^\circ$.

So $\widehat B\approx37^\circ$.

**Answer.** a) $6$ cm; b) $8$ cm; c) $0.75$ and $0.6$; d) $37^\circ$.
:::

### Challenge

:::exercise Challenge
Two friends stand on the same straight line through the foot of a building, on the same side, $20$ m apart. The nearer one sees the top of the building at an angle of elevation of $45^\circ$, the farther one at $30^\circ$. Find the height of the building (ignore eye height; give an exact form, then round to two decimal places).

::hint
**Key idea.** The distance to the foot of the building is $h\cot\alpha$; rationalising the denominator.

**How to start**
1. Let $h$ be the height. The two distances are $h\cot45^\circ=h$ and $h\cot30^\circ=h\sqrt3$.
2. Form the equation $h\sqrt3-h=20$ and solve it.

::solution
Let $h$ (m) be the height of the building ($h>0$), $H$ its foot and $A$ its top; let $M$ and $N$ be the positions of the nearer and the farther friend.

Consider triangle $AHM$ with a right angle at $H$ and $\widehat{AMH}=45^\circ$. We have $HM=AH\cdot\cot45^\circ=h$.

Consider triangle $AHN$ with a right angle at $H$ and $\widehat{ANH}=30^\circ$. We have $HN=AH\cdot\cot30^\circ=h\sqrt3$.

The two friends are on the same side and $20$ m apart, so $HN-HM=20$, that is
$$h\sqrt3-h=20.$$

So $h\left(\sqrt3-1\right)=20$, so
$$h=\frac{20}{\sqrt3-1}=\frac{20\left(\sqrt3+1\right)}{\left(\sqrt3-1\right)\left(\sqrt3+1\right)}=\frac{20\left(\sqrt3+1\right)}{2}=10\left(\sqrt3+1\right)\approx27.32.$$

This value satisfies the condition $h>0$.

So the building is $10\left(\sqrt3+1\right)$ m tall, about $27.32$ m.

**Answer.** $10\left(\sqrt3+1\right)\approx27.32$ m.
:::

:::exercise Challenge
Triangle $ABC$ is right-angled at $A$. The perpendicular from $A$ meets $BC$ at $H$. Given $AH=6$ and $CH-BH=5$, find $\tan B$.

::hint
The altitude gives you the product of $BH$ and $CH$. Use the difference of these lengths to find their sum.

::solution
By similarity, $BH\cdot CH=AH^2=36$. Then $(BH+CH)^2=(CH-BH)^2+4BH\cdot CH=25+144=169$. The sum is 13 and the difference is 5, so $BH=4$ and $CH=9$. In triangle $ABH$, $\tan B=AH/BH=6/4=3/2$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Trigonometric ratios of acute angles](lesson:acute-angle-trig-ratios)
- [Relations between sides and angles in a right-angled triangle, with applications](lesson:right-triangle-side-angle-relations)

Once the examples feel comfortable, try the [chapter review test](review:g9-right-triangle-trig), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
