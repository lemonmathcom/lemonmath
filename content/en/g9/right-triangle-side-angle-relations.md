---
title: Relations between sides and angles in a right-angled triangle, with applications
description: Find sides of a right-angled triangle from one side and an acute angle, solve right-angled triangles and measure real heights and distances.
minutes: 20
---

:::goals
- Write and use the relations between the sides and angles of a right-angled triangle.
- Solve a right-angled triangle given two sides, or one side and one acute angle.
- Find real heights and distances without measuring them directly.
:::

Minh stands $15$ m from the foot of the school flagpole. When he looks up at the top, his line of sight makes an angle of $35^\circ$ with the horizontal. His eyes are $1.5$ m above the ground. Can you use these measurements to find the height of the pole without climbing it?

Mark the point on the pole level with Minh's eyes. Draw a line from his eye to that point and another from his eye to the top of the pole. In the right-angled triangle you have drawn, you know one side length ($15$ m) and one acute angle ($35^\circ$). That is enough to find the other two side lengths.

## Relations between sides and angles

Take triangle $ABC$ with a right angle at $A$, and name the sides $BC=a$, $CA=b$, $AB=c$. The two sides that form the right angle, $b$ and $c$, are called the **legs**.

:::diagram The right-angled triangle $ABC$ with sides $a$, $b$, $c$
alt: Triangle ABC with a right angle at A, hypotenuse BC labelled a, side CA labelled b and side AB labelled c
point A 0,0 below-left
point B 5,0 below-right
point C 0,3 above-left
polygon A B C
segment B C "a"
segment A C "b"
segment A B "c"
right B A C
:::

### Explore

We start from the definition: $\sin B=\dfrac{b}{a}$. To get that side on its own, we multiply both sides by $a$ and obtain $b=a\sin B$. For example, if $a=10$ and $\angle B=30^\circ$, then $b=10\cdot\dfrac12=5$. Doing the same with the other ratios gives four relations.

:::theorem Relations between sides and angles in a right-angled triangle
In triangle $ABC$ with a right angle at $A$:
- Each leg equals the hypotenuse times the sine of the opposite angle, or times the cosine of the adjacent angle:
$$b=a\sin B=a\cos C,\qquad c=a\sin C=a\cos B.$$
- Each leg equals the other leg times the tangent of the opposite angle, or times the cotangent of the adjacent angle:
$$b=c\tan B=c\cot C,\qquad c=b\tan C=b\cot B.$$
:::

Why are these relations true? Because each equation is just a definition rewritten. For example, $\cos C=\dfrac{b}{a}$ (the side adjacent to $C$ is $b$), so $b=a\cos C$. In the same way, $\tan B=\dfrac bc$, so $b=c\tan B$. If you remember the definitions, you can work each one out yourself instead of learning every line by heart.

:::example Given the hypotenuse and an acute angle
Triangle $ABC$ has a right angle at $A$, $BC=12$ cm and $\angle B=40^\circ$. Find $AC$ and $AB$ (rounded to two decimal places).

**Solution.** Applying the side–angle relations to triangle $ABC$ with a right angle at $A$ ($AC$ is opposite angle $B$, $AB$ is adjacent to it), we get

$$AC=BC\sin B=12\sin40^\circ\approx7.71;\qquad AB=BC\cos B=12\cos40^\circ\approx9.19.$$

So $AC\approx7.71$ cm and $AB\approx9.19$ cm.
:::

And when the side we know is a leg and we want the other leg, the tangent or the cotangent is the right tool.

:::example Given a leg and an acute angle
Triangle $ABC$ has a right angle at $A$, $AB=6$ cm and $\angle B=55^\circ$. Find $AC$ (rounded to two decimal places).

**Solution.** Applying the side–angle relations to triangle $ABC$ with a right angle at $A$ ($AC$ is opposite angle $B$, $AB$ is adjacent to it), we get

$$AC=AB\tan B=6\tan55^\circ\approx8.57.$$

So $AC\approx8.57$ cm.
:::

## Solving a right-angled triangle

**Solving a right-angled triangle** means finding all the remaining sides and angles once we know two facts, at least one of which is a side. Why must one be a side? Because angles alone tell us the shape, but not the size. We have three tools: Pythagoras' theorem, $\angle B+\angle C=90^\circ$, and the relations above.

:::example Given the two legs
Solve triangle $ABC$ with a right angle at $A$, given $AB=5$ cm and $AC=7$ cm (angles to the nearest degree, sides to two decimal places).

**Solution.** In the right-angled triangle $ABC$, $BC^2=AB^2+AC^2$ (Pythagoras' theorem) and $\tan B=\dfrac{AC}{AB}$. Hence

$$BC=\sqrt{5^2+7^2}=\sqrt{74}\approx8.60;\qquad \tan B=\frac75=1.4\Rightarrow \angle B\approx54^\circ;\qquad \angle C\approx90^\circ-54^\circ=36^\circ.$$

So $BC\approx8.60$ cm, $\angle B\approx54^\circ$ and $\angle C\approx36^\circ$.
:::

:::example Given the hypotenuse and an acute angle
Solve triangle $ABC$ with a right angle at $A$, given $BC=20$ cm and $\angle C=35^\circ$ (sides to two decimal places).

**Solution.** In the right-angled triangle $ABC$, $\angle B+\angle C=90^\circ$. Applying the side–angle relations ($AB$ is opposite angle $C$, $AC$ is adjacent to it), we get

$$\angle B=90^\circ-35^\circ=55^\circ;\qquad AB=20\sin35^\circ\approx11.47;\qquad AC=20\cos35^\circ\approx16.38.$$

So $\angle B=55^\circ$, $AB\approx11.47$ cm and $AC\approx16.38$ cm.
:::

## Applications: measuring heights and distances

When we look up at an object, the angle between the line of sight and the horizontal is called the **angle of elevation**. When we look down, it is called the **angle of depression**. For real-life problems, we draw a right-angled triangle with one horizontal side, then use the relations we have just learnt.

:::diagram Measuring the height of the flagpole
alt: Minh's eye is at point M, 1.5 metres above the ground and 15 metres from the flagpole; the line of sight to the top D of the pole makes an angle of 35 degrees with the horizontal
point G 0,0 below-left "G"
point M 0,1.5 left "M"
point K 15,1.5 right "K"
point F 15,0 below-right "F"
point D 15,12 above-right "D"
segment G M
segment G F "15 m"
segment F D
segment M K dashed
segment M D
right M K D
angle D M K "35°"
:::

:::example The height of the flagpole
Answer the question from the start (rounded to one decimal place).

**Solution.** *Understand:* $M$ is Minh's eye, $K$ is the point on the pole level with his eye, and $D$ is the top of the pole; $MK=15$ m, $\angle DMK=35^\circ$, $KF=1.5$ m. *Plan:* in triangle $MKD$ with a right angle at $K$, $DK$ is opposite angle $M$ and $MK$ is adjacent to it, so we use the tangent. The height of the pole is $DK$ plus the height $KF$ from Minh's eye to the ground. *Solve:* In triangle $MKD$ with a right angle at $K$, we have

$$DK=MK\tan35^\circ=15\tan35^\circ\approx10.50;\qquad DF=DK+KF\approx10.50+1.5=12.0.$$

So the flagpole is about $12.0$ m tall.
:::

Nobody climbs into the sky to measure the height of a kite. The string and one angle are enough.

:::example How high is the kite?
On a summer afternoon Bình flies a kite from the top of a dyke. The string is pulled straight, is $50$ m long and makes an angle of $60^\circ$ with the horizontal. Bình's hand holds the string $1.5$ m above the dyke. How high is the kite above the dyke, in metres (to 1 decimal place)?

![A is the hand, B the kite, and C is the perpendicular projection onto the horizontal through A; the string is 50 m long, elevation angle 60 degrees, and the hand is 1.5 m above the dyke.](/assets/img/illustrations/g9-kite-height.svg)

**Solution.** Let $A$ be the hand, $B$ the kite and $C$ the foot of the perpendicular from $B$ to the horizontal line through $A$.

In triangle $ABC$, right-angled at $C$, with $AB=50$ m and $\angle A=60^\circ$, we have
$$BC=AB\cdot\sin A=50\cdot\sin60^\circ=25\sqrt3\approx43.3\ (\text{m}).$$

Adding the height of the hand gives $43.3+1.5=44.8$ (m).

So the kite is about $44.8$ m above the dyke.

**Remark.** A real kite string sags a little, so the true height is slightly less than this.
:::

:::warning Common mistakes
- **Choosing the wrong ratio.** **Incorrect** $AC=BC\cos B$. **Why?** $AC$ is opposite angle $B$, so it goes with sine. **Correction** $AC=BC\sin B$ (or $BC\cos C$).
- **Dividing instead of multiplying.** **Incorrect** $AC=\dfrac{AB}{\tan B}$. **Why?** $\tan B=\dfrac{AC}{AB}$, so $AC=AB\tan B$. **Correction** Divide only when the side you want is in the denominator, for example $BC=\dfrac{AC}{\sin B}$.
- **Rounding too early.** **Incorrect** in the kite problem, taking $\sin38^\circ\approx0.6$ and working out $50\cdot0.6=30$ (m). **Why?** $50\sin38^\circ\approx30.78$, almost $0.8$ m more, and the error grows over several steps. **Correction** Keep the full value on the calculator and round only the final answer.
Anyone new to this can slip on these three, so before you calculate, pause and ask whether the side you want is opposite or adjacent to the given angle.
:::

## Key terms

:::terms
- leg of a right-angled triangle | cạnh góc vuông
- hypotenuse | cạnh huyền
- opposite angle | góc đối
- adjacent angle | góc kề
- solving a right-angled triangle | giải tam giác vuông
- angle of elevation | góc nâng
- angle of depression | góc hạ
- horizontal | phương nằm ngang
:::

## Summary

- Triangle $ABC$ with a right angle at $A$: $b=a\sin B=a\cos C$, $c=a\sin C=a\cos B$.
- $b=c\tan B=c\cot C$, $c=b\tan C=b\cot B$.
- Solving a right-angled triangle: Pythagoras' theorem, $\angle B+\angle C=90^\circ$ and the relations; at least one side must be known.
- Real-life problems: draw a picture, find the right-angled triangle, choose the ratio, round at the last step.
Look again at Minh's diagram. The vertical side of the triangle measures only the part of the pole above eye level. To get the full height of the pole, remember to add the height of Minh's eyes above the ground.

One side length and one acute angle are enough to find the remaining sides and angles of a right-angled triangle. Before choosing a trigonometric ratio, mark both the side you know and the one you want to find.

## Practice

**A question to start with.** Is the side of known length opposite the right angle, or is it one of the two sides that form the right angle?

:::exercise
Triangle $ABC$ has a right angle at $A$, $BC=8$ cm and $\angle C=30^\circ$. Find $AB$ and $AC$.

::hint
**What you need:** $c=a\sin C$, $b=a\cos C$; $\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}2$.

**Steps:**
1. $AB$ is opposite angle $C$.
2. $AC$ is adjacent to angle $C$.

::solution
Consider triangle $ABC$ with a right angle at $A$. The side $AB$ is opposite the angle $C$ and the side $AC$ is adjacent to it. Using the relations between the sides and angles of a right-angled triangle, we have
$$AB=BC\cdot\sin C=8\cdot\sin30^\circ=8\cdot\frac12=4\ \text{(cm)};$$
$$AC=BC\cdot\cos C=8\cdot\cos30^\circ=8\cdot\frac{\sqrt3}{2}=4\sqrt3\approx6.93\ \text{(cm)}.$$

So $AB=4$ cm and $AC=4\sqrt3\approx6.93$ cm.

**Answer.** $AB=4$ cm, $AC=4\sqrt3\approx6.93$ cm.
:::

:::exercise
Triangle $ABC$ has a right angle at $A$, $AC=10$ cm and $\angle C=42^\circ$. Find $AB$ and $BC$ (rounded to two decimal places).

::hint
**What you need:** $c=b\tan C$; $b=a\cos C\Rightarrow a=\dfrac{b}{\cos C}$.

**Steps:**
1. $AB=AC\tan C$.
2. $BC=\dfrac{AC}{\cos C}$.

::solution
Consider triangle $ABC$ with a right angle at $A$. For the angle $C$, the side $AB$ is opposite and the side $AC$ is adjacent.

We have $AB=AC\cdot\tan C$, so
$$AB=10\cdot\tan42^\circ\approx9.00\ \text{(cm)}.$$

We have $AC=BC\cdot\cos C$, so
$$BC=\frac{AC}{\cos C}=\frac{10}{\cos42^\circ}\approx13.46\ \text{(cm)}.$$

So $AB\approx9.00$ cm and $BC\approx13.46$ cm.

**Answer.** $AB\approx9.00$ cm, $BC\approx13.46$ cm.
:::

:::exercise
Solve triangle $ABC$ with a right angle at $A$, given $AB=9$ cm and $BC=15$ cm (angles to the nearest degree).

::hint
**What you need:** Pythagoras' theorem; $\sin C=\dfrac{AB}{BC}$.

**Steps:**
1. Find $AC$.
2. Find angle $C$, then angle $B=90^\circ-\angle C$.

::solution
Solving a right-angled triangle means finding all the remaining sides and angles: here $AC$, $\widehat C$ and $\widehat B$.

Consider triangle $ABC$ with a right angle at $A$. By Pythagoras' theorem, we have
$$AC^2=BC^2-AB^2=15^2-9^2=225-81=144,$$
so $AC=12$ cm.

We have $\sin C=\dfrac{AB}{BC}=\dfrac{9}{15}=0.6$, so $\widehat C\approx37^\circ$.

Since $\widehat B+\widehat C=90^\circ$, we have $\widehat B\approx90^\circ-37^\circ=53^\circ$.

So $AC=12$ cm, $\widehat C\approx37^\circ$, $\widehat B\approx53^\circ$.

**Answer.** $AC=12$ cm, $\widehat{C}\approx37^\circ$, $\widehat{B}\approx53^\circ$.
:::

:::exercise
Solve triangle $ABC$ with a right angle at $A$, given $AC=4$ cm and $\angle B=50^\circ$ (sides to two decimal places).

::hint
**What you need:** $c=b\cot B$; $b=a\sin B$.

**Steps:**
1. $\angle C=90^\circ-50^\circ$.
2. $AB=AC\cot B=\dfrac{AC}{\tan B}$; $BC=\dfrac{AC}{\sin B}$.

::solution
Consider triangle $ABC$ with a right angle at $A$. We need to find $\widehat C$, $AB$ and $BC$.

Since $\widehat B+\widehat C=90^\circ$, we have $\widehat C=90^\circ-50^\circ=40^\circ$.

For the angle $B$, the side $AC$ is opposite and the side $AB$ is adjacent. We have $AC=AB\cdot\tan B$, so
$$AB=\frac{AC}{\tan B}=\frac{4}{\tan50^\circ}\approx3.36\ \text{(cm)}.$$

We have $AC=BC\cdot\sin B$, so
$$BC=\frac{AC}{\sin B}=\frac{4}{\sin50^\circ}\approx5.22\ \text{(cm)}.$$

So $\widehat C=40^\circ$, $AB\approx3.36$ cm, $BC\approx5.22$ cm.

**Answer.** $\widehat{C}=40^\circ$, $AB\approx3.36$ cm, $BC\approx5.22$ cm.
:::

:::exercise
Triangle $ABC$ has a right angle at $A$, $AB=2\sqrt3$ cm and $\angle B=60^\circ$. Find the exact values of $AC$ and $BC$.

::hint
**What you need:** $\tan60^\circ=\sqrt3$, $\cos60^\circ=\dfrac12$ (see [trigonometric ratios of acute angles](lesson:acute-angle-trig-ratios)).

**Steps:**
1. $AC=AB\tan B$.
2. $BC=\dfrac{AB}{\cos B}$.

::solution
Consider triangle $ABC$ with a right angle at $A$. For the angle $B$, the side $AC$ is opposite and the side $AB$ is adjacent.

We have
$$AC=AB\cdot\tan B=2\sqrt3\cdot\tan60^\circ=2\sqrt3\cdot\sqrt3=6\ \text{(cm)}.$$

We have $AB=BC\cdot\cos B$, so
$$BC=\frac{AB}{\cos60^\circ}=\frac{2\sqrt3}{\frac12}=4\sqrt3\ \text{(cm)}.$$

So $AC=6$ cm and $BC=4\sqrt3$ cm.

**Answer.** $AC=6$ cm, $BC=4\sqrt3$ cm.
:::

:::exercise
A $6$ m ladder leans against a wall and makes an angle of $70^\circ$ with the ground. How far is its foot from the wall, and how high is its top (rounded to two decimal places)?

::hint
**What you need:** the ladder is the hypotenuse; the distance to the wall is adjacent to the $70^\circ$ angle.

**Steps:**
1. Distance $=6\cos70^\circ$.
2. Height $=6\sin70^\circ$.

::solution
Let $A$ be the top of the ladder (touching the wall), $B$ its foot and $C$ the foot of the wall. Then triangle $ABC$ has a right angle at $C$, hypotenuse $AB=6$ m and $\widehat{ABC}=70^\circ$.

The distance from the foot of the ladder to the wall is
$$BC=AB\cdot\cos70^\circ=6\cos70^\circ\approx2.05\ \text{(m)}.$$

The height of the top of the ladder is
$$AC=AB\cdot\sin70^\circ=6\sin70^\circ\approx5.64\ \text{(m)}.$$

So the foot of the ladder is about $2.05$ m from the wall and its top is about $5.64$ m high.

**Answer.** About $2.05$ m and $5.64$ m.
:::

:::exercise
From the top of a lighthouse $40$ m above the sea, the keeper sees a boat at an angle of depression of $12^\circ$. How far is the boat from the foot of the lighthouse (to the nearest metre)?

::hint
**What you need:** the angle of depression equals the angle between the line of sight and the sea (alternate angles).

**Steps:**
1. In the right-angled triangle, the $40$ m side is opposite the $12^\circ$ angle at the boat.
2. Distance $=\dfrac{40}{\tan12^\circ}$.

::solution
Let $A$ be the top of the lighthouse, $H$ its foot (at sea level) and $B$ the position of the boat. Then triangle $AHB$ has a right angle at $H$, with $AH=40$ m.

The angle of depression $12^\circ$ is the angle between the line of sight $AB$ and the horizontal through $A$. Since the horizontal through $A$ is parallel to the sea surface $HB$, we have $\widehat{ABH}=12^\circ$ (alternate angles).

Let $d=HB$ (m). In triangle $AHB$, we have $AH=HB\cdot\tan B$, that is $40=d\tan12^\circ$. Hence
$$d=\frac{40}{\tan12^\circ}\approx188\ \text{(m)}.$$

So the boat is about $188$ m from the foot of the lighthouse.

**Answer.** About $188$ m.
:::

:::exercise
When the sun's rays make an angle of $52^\circ$ with the ground, a tree casts a shadow $9$ m long on flat ground. Find the height of the tree (rounded to one decimal place).

::hint
**What you need:** the height is opposite the $52^\circ$ angle and the shadow is adjacent to it.

**Steps:**
1. Draw the right-angled triangle: tree, shadow, sun's ray.
2. Height $=9\tan52^\circ$.

::solution
Let $A$ be the top of the tree, $H$ its foot and $B$ the end of its shadow on the ground. Then triangle $AHB$ has a right angle at $H$, with $HB=9$ m, and the angle between the sun's rays and the ground is $\widehat{ABH}=52^\circ$.

In triangle $AHB$, we have
$$AH=HB\cdot\tan B=9\tan52^\circ\approx11.5\ \text{(m)}.$$

So the tree is about $11.5$ m tall.

**Answer.** About $11.5$ m.
:::

:::exercise
Hà is flying a kite. The string is straight and $50$ m long, and makes an angle of $38^\circ$ with the horizontal; Hà holds the string $1.2$ m above the ground.

a) How high is the kite above the ground (rounded to one decimal place)?

b) What is the horizontal distance from Hà's hand to the point directly below the kite (rounded to one decimal place)?

c) Hà lets out more string until it is $60$ m long, keeping the same angle. How many metres higher does the kite go (rounded to one decimal place)?

::hint
**What you need:** the string is the hypotenuse; the height is opposite the $38^\circ$ angle.

**Steps:**
1. Height above the hand: $50\sin38^\circ$; add $1.2$.
2. Horizontal distance: $50\cos38^\circ$.
3. The rise: $(60-50)\sin38^\circ$.

::solution
Let $T$ be Hà's hand holding the string, $D$ the kite and $K$ the point at the height of Hà's hand directly below the kite. Then triangle $TKD$ has a right angle at $K$, hypotenuse $TD=50$ m and $\widehat{DTK}=38^\circ$.

a) The height of the kite above Hà's hand is
$$DK=TD\cdot\sin38^\circ=50\sin38^\circ\approx30.78\ \text{(m)}.$$

Hà's hand is $1.2$ m above the ground, so the height of the kite above the ground is about $30.78+1.2\approx32.0$ (m).

So the kite is about $32.0$ m above the ground.

b) The horizontal distance from Hà's hand to the point directly below the kite is
$$TK=TD\cdot\cos38^\circ=50\cos38^\circ\approx39.4\ \text{(m)}.$$

So this distance is about $39.4$ m.

c) With a $60$ m string at the same angle, the height of the kite above Hà's hand is $60\sin38^\circ$ (m). The kite rises by
$$60\sin38^\circ-50\sin38^\circ=10\sin38^\circ\approx6.2\ \text{(m)}.$$

So the kite goes about $6.2$ m higher.

**Answer.** a) $32.0$ m; b) $39.4$ m; c) $6.2$ m.
:::

:::exercise Challenge
Two friends stand on the same straight line through the foot of a building, on the same side, $20$ m apart. The nearer one sees the top of the building at an angle of elevation of $45^\circ$, the farther one at $30^\circ$. Find the height of the building (ignore eye height; give an exact form, then round to two decimal places).

::hint
**What you need:** the distance to the foot of the building is $h\cot\alpha$; rationalising the denominator.

**Steps:**
1. Let $h$ be the height. The two distances are $h\cot45^\circ=h$ and $h\cot30^\circ=h\sqrt3$.
2. Form the equation $h\sqrt3-h=20$ and solve it.

::solution
Let $h$ (m) be the height of the building ($h>0$), $H$ its foot and $A$ its top; let $M$ and $N$ be the positions of the nearer and the farther friend.

Consider triangle $AHM$ with a right angle at $H$ and $\widehat{AMH}=45^\circ$. We have $HM=AH\cdot\cot45^\circ=h$.

Consider triangle $AHN$ with a right angle at $H$ and $\widehat{ANH}=30^\circ$. We have $HN=AH\cdot\cot30^\circ=h\sqrt3$.

The two friends are on the same side and $20$ m apart, so $HN-HM=20$, that is
$$h\sqrt3-h=20.$$

It follows that $h\left(\sqrt3-1\right)=20$, so
$$h=\frac{20}{\sqrt3-1}=\frac{20\left(\sqrt3+1\right)}{\left(\sqrt3-1\right)\left(\sqrt3+1\right)}=\frac{20\left(\sqrt3+1\right)}{2}=10\left(\sqrt3+1\right)\approx27.32.$$

This value satisfies the condition $h>0$.

So the building is $10\left(\sqrt3+1\right)$ m tall, about $27.32$ m.

**Answer.** $10\left(\sqrt3+1\right)\approx27.32$ m.
:::

## Mini test

:::warmup
? Fill the gap. $10\sin30^\circ=?$
= $5$
? Fill the gap. $6\tan45^\circ=?$
= $6$
? Fill the gap. $8\cos60^\circ=?$
= $4$
:::

:::quiz
::mc TH
Triangle $ABC$ has a right angle at $A$, $BC=a$ and $CA=b$. Then
A. $b=a\sin C$.
B. $b=a\cos B$.
C. $b=a\tan B$.
D. $b=a\sin B$.
::key D
Since the leg $b$ is opposite angle $B$, $b=a\sin B$ (or $b=a\cos C$). Options B and A mix up the opposite and adjacent angles, and C uses the tangent with the hypotenuse.

::mc TH
Triangle $ABC$ has a right angle at $A$ and $AB=c$. Then $AC$ equals
A. $c\cot B$.
B. $c\sin B$.
C. $c\tan B$.
D. $c\cos B$.
::key C
We have $\tan B=\dfrac{AC}{AB}$, so $AC=c\tan B$. Option A uses the cotangent of the opposite angle; B and D use sine and cosine with a leg instead of the hypotenuse.

::mc TH
Triangle $ABC$ has a right angle at $A$, $BC=10$ and $\angle B=30^\circ$. Then $AC$ equals
A. $5$.
B. $5\sqrt3$.
C. $10\sqrt3$.
D. $20$.
::key A
We have $AC=BC\sin B=10\sin30^\circ=5$. Option B is $10\cos30^\circ$ (the side $AB$), and D divides by $\sin30^\circ$ instead of multiplying.

::mc VD
An $8$ m electricity pole casts a shadow $8\sqrt3$ m long on the ground. The angle between the sun's rays and the ground is
A. about $0.58^\circ$.
B. $30^\circ$.
C. $45^\circ$.
D. $60^\circ$.
::key B
Let $\alpha$ be the angle. We have $\tan\alpha=\dfrac{8}{8\sqrt3}=\dfrac{\sqrt3}3$, so $\alpha=30^\circ$. Option D turns the ratio upside down (shadow over pole), and A writes the ratio $0.58$ as if it were the angle.

::tf TH VD TH TH
Triangle $ABC$ has a right angle at $A$, $AB=6$ cm and $\angle C=30^\circ$. Decide whether each statement is true or false.
a) $BC=12$ cm.
b) $AC=6\sqrt3$ cm.
c) $\angle B=30^\circ$.
d) $AC=BC\sin C$.
::key T T F F
a) True. Since $AB=BC\sin C$, $BC=\dfrac{AB}{\sin C}=\dfrac{6}{1/2}=12$ (cm). b) True. $AC=AB\cot C=6\sqrt3$ (cm). c) False. $\angle B=90^\circ-30^\circ=60^\circ$. d) False. $BC\sin C=6=AB$; the correct relation is $AC=BC\cos C$.

::sa VD
A $4$ m ladder leans against a wall and makes an angle of $60^\circ$ with the ground. How many metres above the ground is its top? (Give your answer to 1 decimal place.)
::key 3.5
The height of the top of the ladder is $4\sin60^\circ=2\sqrt3\approx3.5$ (m).

::sa VD
A building casts a shadow $25$ m long on the ground when the sun's rays make an angle of $40^\circ$ with the ground. How tall is the building in metres? (Give your answer to the nearest whole number.)
::key 21
The height of the building is $25\tan40^\circ\approx21$ (m).
:::
