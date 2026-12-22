---
title: "Pure Mathematics: trigonometry, radians and identities"
description: "A-level Pure Mathematics: radians, arcs and sectors, small angles, sec, cosec and cot, identities, compound and double angles, R cos(θ − α), equations."
minutes: 50
---

:::goals
- Work in radians, and find arc lengths, sector areas and segment areas.
- Use the small-angle approximations (England only) and the functions $\sec$, $\operatorname{cosec}$ and $\cot$.
- Use the identities $\sin^2\theta+\cos^2\theta\equiv1$, $1+\tan^2\theta\equiv\sec^2\theta$, $1+\cot^2\theta\equiv\operatorname{cosec}^2\theta$, and the compound and double angle formulae.
- Write $a\cos\theta+b\sin\theta$ as $R\cos(\theta-\alpha)$ and solve trigonometric equations in a given interval.
:::

In a small fishing harbour, the water creeps up the harbour wall and slips back down again, twice in every day, as patiently as a breath. On a rainy morning, a car's windscreen wiper sweeps out the same curved fan of clean glass again and again. Both pictures are made of circles and of the sine and cosine functions, and both raise quiet, practical questions: how much glass does the wiper really clean, and at what time is the water deepest? Trigonometry at A-level gives you the tools to answer them exactly, not just roughly.

It is one of the largest topics on the Pure papers, and many students find it the most formula-heavy. Take heart from this: almost every formula grows out of a handful of simple ideas about the unit circle, and once you see where each one comes from, the list stops feeling like a wall to climb. The identities you meet here come back later, in differentiation and in integration, so every hour you spend on them pays off twice.

:::note Which specification?
In England (Edexcel 9MA0, AQA 7357, OCR A H240, which follow the same Department for Education subject content), the content includes radians, arcs and sectors, the **small-angle approximations** $\sin\theta\approx\theta$, $\cos\theta\approx1-\dfrac{\theta^2}{2}$, $\tan\theta\approx\theta$, the functions $\sec$, $\operatorname{cosec}$, $\cot$, the compound and double angle formulae, and $a\cos\theta+b\sin\theta$ in the forms $R\cos(\theta\pm\alpha)$ and $R\sin(\theta\pm\alpha)$. Pure Mathematics is examined in Edexcel Papers 1 and 2 (2 hours, 100 marks each).

In Cambridge 9709, radians, arcs, sectors and the identities $\tan\theta\equiv\dfrac{\sin\theta}{\cos\theta}$, $\sin^2\theta+\cos^2\theta\equiv1$ are in Paper 1 (1 hour 50 minutes, 75 marks). The functions $\sec$, $\operatorname{cosec}$, $\cot$, the compound and double angle formulae and the $R$ forms are in Paper 3 (1 hour 50 minutes, 75 marks). The small-angle approximations are **not** in the 9709 syllabus.

Checked on 21 December 2026 against the [Pearson Edexcel A level Mathematics specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 subject content: trigonometry](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry), the [Department for Education subject content](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) and the [Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Radians, arcs and sectors

:::theorem Radian measure
One radian is the angle at the centre of a circle that cuts off an arc equal in length to the radius. Since the whole circumference is $2\pi r$, a full turn is $2\pi$ radians: $\pi\ \text{rad}=180^\circ$.

For a sector of radius $r$ and angle $\theta$ radians:
$$\text{arc length } s=r\theta,\qquad \text{area } A=\frac12r^2\theta.$$
:::

Why are radians worth the trouble, when degrees have served you well for years? Measured in radians, the angle is simply the arc divided by the radius, so the formulae lose their awkward constants: compare $s=r\theta$ with $s=\dfrac{\theta}{360}\times2\pi r$ in degrees. Calculus, which you will meet again and again, needs radians too: the result "the derivative of $\sin x$ is $\cos x$" is only true when $x$ is in radians.

:::example A sector and a segment
The diagram shows a sector $OAB$ of a circle with centre $O$ and radius $8$ cm. The angle $AOB$ is $1.2$ radians.
a) Find the length of the arc $AB$ and the perimeter of the sector. [2 marks]
b) Find the area of the sector. [2 marks]
c) Find the area of the segment between the chord $AB$ and the arc $AB$, giving your answer to 3 significant figures. [3 marks]

**Solution.** a) The arc length is $s=r\theta=8\times1.2=9.6$ cm.

The perimeter is $8+8+9.6=25.6$ cm.

b) The area of the sector is $A=\dfrac12r^2\theta=\dfrac12\times64\times1.2=38.4$ cm².

c) The area of triangle $OAB$ is $\dfrac12r^2\sin\theta=\dfrac12\times64\times\sin1.2\approx29.825$ cm² (calculator in radian mode).

The segment is the sector minus the triangle:
$$38.4-29.825\approx8.57\ \text{cm}^2.$$

So the area of the segment is about $8.57$ cm².
:::

:::diagram Sector $OAB$ with radius $8$ cm and angle $1.2$ radians
alt: A sector of a circle with centre O, two radii OA and OB, the chord AB dashed and the angle 1.2 marked at O
point O 0,0 below-left
point A 8,0 right
point B 2.9,7.46 above
segment O A
segment O B
segment A B dashed
angle A O B "1.2"
label 4,-0.6 "8 cm"
:::

If you zoom in on the graphs near the origin, with $\theta$ small and in radians, something gentle happens: the curves of $\sin\theta$ and $\tan\theta$ almost lie on the line $y=\theta$, and the curve of $\cos\theta$ almost lies on the parabola $1-\dfrac{\theta^2}{2}$. Questions on the English specifications use these approximations to turn a complicated expression into a simple one.

:::example Small-angle approximations (England only)
Given that $\theta$ is small and measured in radians, show that
$$\frac{1-\cos4\theta}{\theta\sin2\theta}\approx4.$$
[3 marks]

**Solution.** Using $\cos x\approx1-\dfrac{x^2}{2}$ with $x=4\theta$:
$$1-\cos4\theta\approx1-\left(1-\frac{16\theta^2}{2}\right)=8\theta^2.$$

Using $\sin x\approx x$ with $x=2\theta$: $\theta\sin2\theta\approx\theta\times2\theta=2\theta^2$.

Hence
$$\frac{1-\cos4\theta}{\theta\sin2\theta}\approx\frac{8\theta^2}{2\theta^2}=4.$$

**Check.** With $\theta=0.05$, a calculator gives $3.993$.
:::

## Reciprocal functions and identities

:::theorem sec, cosec, cot and the Pythagorean identities
$$\sec\theta=\frac{1}{\cos\theta},\qquad \operatorname{cosec}\theta=\frac{1}{\sin\theta},\qquad \cot\theta=\frac{1}{\tan\theta}=\frac{\cos\theta}{\sin\theta}.$$
$$\sin^2\theta+\cos^2\theta\equiv1,\qquad 1+\tan^2\theta\equiv\sec^2\theta,\qquad 1+\cot^2\theta\equiv\operatorname{cosec}^2\theta.$$
:::

The last two identities are not new facts to memorise blindly. Divide $\sin^2\theta+\cos^2\theta\equiv1$ by $\cos^2\theta$ and the second one appears; divide it by $\sin^2\theta$ and you get the third. So if your memory slips in the exam hall, a single line of working brings them back. Their main use is to turn an equation that mixes two different functions into a quadratic in just one of them.

:::example An equation in sec and tan
Solve the equation $2\tan^2\theta-\sec\theta-1=0$ for $0^\circ\le\theta<360^\circ$, giving your answers to 1 decimal place. [6 marks]

**Solution.** Using $\tan^2\theta=\sec^2\theta-1$, the equation becomes
$$2\left(\sec^2\theta-1\right)-\sec\theta-1=0\iff2\sec^2\theta-\sec\theta-3=0\iff(2\sec\theta-3)(\sec\theta+1)=0.$$

So $\sec\theta=\dfrac32$ or $\sec\theta=-1$, that is $\cos\theta=\dfrac23$ or $\cos\theta=-1$.

From $\cos\theta=\dfrac23$: $\theta=48.2^\circ$ or $\theta=360^\circ-48.2^\circ=311.8^\circ$.

From $\cos\theta=-1$: $\theta=180^\circ$.

So $\theta=48.2^\circ$, $180^\circ$ or $311.8^\circ$.
:::

Proving an identity is a different kind of task from solving an equation, and it deserves a calm, patient approach. Start from one side, usually the more complicated one, and work step by step towards the other, like walking along a path whose end you already know. Never treat the identity as an equation and "do the same to both sides".

:::example Proving an identity
Prove that $\dfrac{1+\sin x}{\cos x}+\dfrac{\cos x}{1+\sin x}\equiv2\sec x$. [4 marks]

**Solution.** Write the left-hand side over a common denominator:
$$\frac{(1+\sin x)^2+\cos^2x}{\cos x(1+\sin x)}=\frac{1+2\sin x+\sin^2x+\cos^2x}{\cos x(1+\sin x)}.$$

Using $\sin^2x+\cos^2x=1$, the numerator becomes $2+2\sin x=2(1+\sin x)$. Hence
$$\text{LHS}=\frac{2(1+\sin x)}{\cos x(1+\sin x)}=\frac{2}{\cos x}=2\sec x=\text{RHS}.$$

So the identity is proved.
:::

## Compound and double angle formulae

:::theorem Compound and double angles
$$\sin(A\pm B)\equiv\sin A\cos B\pm\cos A\sin B,\qquad \cos(A\pm B)\equiv\cos A\cos B\mp\sin A\sin B,$$
$$\tan(A\pm B)\equiv\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}.$$
Putting $B=A$:
$$\sin2A\equiv2\sin A\cos A,\qquad \cos2A\equiv\cos^2A-\sin^2A\equiv2\cos^2A-1\equiv1-2\sin^2A,\qquad \tan2A\equiv\frac{2\tan A}{1-\tan^2A}.$$
:::

The three forms of $\cos2A$ are a gift rather than a burden, because the choice is yours to make. When you meet $\cos2A$ inside an equation, pick the form that leaves only one trigonometric function behind, and the equation usually turns into a quadratic you already know how to solve.

:::example Exact values
Given that $\sin A=\dfrac35$ and $\cos B=\dfrac{5}{13}$, where $A$ and $B$ are acute angles, find the exact values of:
a) $\sin(A+B)$; [3 marks]
b) $\tan2A$. [2 marks]

**Solution.** Since $A$ and $B$ are acute, their cosines and sines are positive. Using $\sin^2+\cos^2=1$: $\cos A=\sqrt{1-\dfrac{9}{25}}=\dfrac45$ and $\sin B=\sqrt{1-\dfrac{25}{169}}=\dfrac{12}{13}$.

a) We have
$$\sin(A+B)=\sin A\cos B+\cos A\sin B=\frac35\cdot\frac5{13}+\frac45\cdot\frac{12}{13}=\frac{15+48}{65}=\frac{63}{65}.$$

b) We have $\tan A=\dfrac{3/5}{4/5}=\dfrac34$, so
$$\tan2A=\frac{2\cdot\frac34}{1-\frac9{16}}=\frac{3/2}{7/16}=\frac{24}{7}.$$

So $\sin(A+B)=\dfrac{63}{65}$ and $\tan2A=\dfrac{24}{7}$.
:::

:::example A double angle equation in radians
Solve the equation $\cos2x=3\sin x-1$ for $0\le x\le2\pi$. Give your answers as exact multiples of $\pi$. [5 marks]

**Solution.** The right-hand side contains $\sin x$, so use $\cos2x=1-2\sin^2x$:
$$1-2\sin^2x=3\sin x-1\iff2\sin^2x+3\sin x-2=0\iff(2\sin x-1)(\sin x+2)=0.$$

Since $-1\le\sin x\le1$, the equation $\sin x=-2$ has no solution.

From $\sin x=\dfrac12$: $x=\dfrac{\pi}{6}$ or $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$.

So $x=\dfrac{\pi}{6}$ or $x=\dfrac{5\pi}{6}$.
:::

## The form R cos(θ − α)

:::theorem Harmonic form
For $a, b>0$:
$$a\cos\theta+b\sin\theta\equiv R\cos(\theta-\alpha),\quad\text{where } R=\sqrt{a^2+b^2},\ \tan\alpha=\frac ba,\ 0<\alpha<\frac{\pi}{2}.$$
:::

Why does it work? Expanding, $R\cos(\theta-\alpha)=R\cos\alpha\cos\theta+R\sin\alpha\sin\theta$. Matching coefficients gives $R\cos\alpha=a$ and $R\sin\alpha=b$. Squaring and adding gives $R^2=a^2+b^2$; dividing gives $\tan\alpha=\dfrac ba$. The reward for this small piece of algebra is a beautiful one: two waves added together turn out to be a single wave, and from that single wave you can read at a glance how high it rises and where it reaches its peak.

:::example Maximum value and an equation
a) Express $3\cos\theta+4\sin\theta$ in the form $R\cos(\theta-\alpha)$, where $R>0$ and $0<\alpha<\dfrac{\pi}{2}$. Give $\alpha$ to 4 significant figures. [3 marks]
b) State the maximum value of $3\cos\theta+4\sin\theta$ and the smallest positive value of $\theta$ at which it occurs. [2 marks]
c) Solve $3\cos\theta+4\sin\theta=2$ for $0\le\theta<2\pi$, giving your answers to 2 decimal places. [4 marks]

**Solution.** a) We need $R\cos\alpha=3$ and $R\sin\alpha=4$. Hence $R=\sqrt{3^2+4^2}=5$ and $\tan\alpha=\dfrac43$, so $\alpha\approx0.9273$.

So $3\cos\theta+4\sin\theta\equiv5\cos(\theta-0.9273)$.

b) The greatest value of $\cos$ is $1$, so the maximum value is $5$. It occurs when $\theta-0.9273=0$, that is $\theta\approx0.927$.

c) We need $5\cos(\theta-\alpha)=2$, that is $\cos(\theta-\alpha)=0.4$.

Since $0\le\theta<2\pi$, we have $-0.9273\le\theta-\alpha<5.3559$. In this interval, $\cos u=0.4$ gives $u=\cos^{-1}0.4\approx1.1593$ and $u=-1.1593+2\pi\approx5.1239$.

Hence $\theta\approx1.1593+0.9273\approx2.09$ or $\theta\approx5.1239+0.9273\approx6.05$.

So $\theta\approx2.09$ or $\theta\approx6.05$.
:::

:::graph The graph of $y=3\cos\theta+4\sin\theta=5\cos(\theta-0.9273)$ and the line $y=2$
alt: A wave between -5 and 5 with its maximum at about (0.93, 5), crossing the dashed horizontal line y = 2 at about 2.09 and 6.05
x: -0.3..6.6
y: -6..6
shape: free
plot: 3cos(x) + 4sin(x) ; 0..6.2832
hline: 2 ; dashed
point: (0.9273, 5) "max" above
point: (2.0866, 2) "2.09" above-right
point: (6.0512, 2) "6.05" above-left
:::

:::warning Common traps
- **Degree mode in a radian question.** Check the calculator mode before every trigonometry question; $\sin1.2$ in degree mode gives a wrong area.
- **Dividing by $\cos x$.** In $\sin2x=\cos x$, dividing by $\cos x$ loses the solutions of $\cos x=0$. Factorise instead.
- **Missing solutions in the interval.** After finding the principal value, use the graph or symmetry to find every solution, and adjust the interval when the angle is $2x$ or $\theta-\alpha$.
- **Impossible values.** $\sin x=-2$ or $\operatorname{cosec}\theta=\dfrac12$ has no solution; say so.
- **Treating an identity as an equation.** Work from one side to the other.
Trigonometry has many formulae, and nobody holds them all comfortably at first, so be patient with yourself while they settle in. Keep the formula booklet in mind for the compound angles, and think back to the harbour at the start of the lesson: a single expression $R\cos(\theta-\alpha)$ tells you both how high the water rises and at what time it gets there.
:::

:::tip Sketch, then count
Before solving $\cos(\theta-\alpha)=0.4$, sketch the cosine curve over the new interval for $\theta-\alpha$ and count how many times the line $0.4$ crosses it. Then you know how many answers to look for. On a calculator paper, check each answer by substituting it into the original equation.
:::

:::terms
- radian | radian
- arc length, sector, segment | độ dài cung, hình quạt, hình viên phân
- small-angle approximation | xấp xỉ góc nhỏ
- secant, cosecant, cotangent | sec, cosec, côtang
- identity | đồng nhất thức (đẳng thức lượng giác)
- compound angle formulae | công thức cộng
- double angle formulae | công thức nhân đôi
- harmonic form $R\cos(\theta-\alpha)$ | dạng $R\cos(\theta-\alpha)$
- principal value | giá trị chính
:::

A-level trigonometry mostly works in radians, so check your calculator mode before each question. When solving equations, list every solution in the given interval so none go missing.

## Similar exercises

:::exercise A sector with a given area
A sector of a circle has radius $6$ cm and area $27$ cm².
a) Find the angle of the sector in radians. [2 marks]
b) Find the perimeter of the sector. [2 marks]

::hint
**What you need:** $A=\dfrac12r^2\theta$ and $s=r\theta$.

**Steps:**
1. Substitute $r=6$ and $A=27$ into the area formula to find $\theta$.
2. Find the arc length, then add the two radii.

::solution
a) We have $\dfrac12\times36\times\theta=27$, so $18\theta=27$ and $\theta=1.5$ radians.

b) The arc length is $s=6\times1.5=9$ cm. The perimeter is $6+6+9=21$ cm.

So the angle is $1.5$ radians and the perimeter is $21$ cm.

**Answer.** a) $1.5$ rad; b) $21$ cm.
:::

:::exercise A small-angle approximation (England only)
Given that $\theta$ is small and measured in radians, find the approximate value of $\dfrac{1-\cos\theta}{\theta\tan3\theta}$. [3 marks]

::hint
**What you need:** $\cos\theta\approx1-\dfrac{\theta^2}{2}$ and $\tan3\theta\approx3\theta$.

**Steps:**
1. Approximate the numerator and the denominator separately.
2. Cancel $\theta^2$.

::solution
Using $\cos\theta\approx1-\dfrac{\theta^2}{2}$, we have $1-\cos\theta\approx\dfrac{\theta^2}{2}$.

Using $\tan x\approx x$ with $x=3\theta$, we have $\theta\tan3\theta\approx3\theta^2$.

Hence
$$\frac{1-\cos\theta}{\theta\tan3\theta}\approx\frac{\theta^2/2}{3\theta^2}=\frac16.$$

So the expression is approximately $\dfrac16$.

**Answer.** $\dfrac16$.
:::

:::exercise An equation in cot and cosec
Solve the equation $2\cot^2\theta-5\operatorname{cosec}\theta+4=0$ for $0^\circ\le\theta<360^\circ$. [6 marks]

::hint
**What you need:** $\cot^2\theta=\operatorname{cosec}^2\theta-1$, and $|\operatorname{cosec}\theta|\ge1$.

**Steps:**
1. Rewrite as a quadratic in $\operatorname{cosec}\theta$ and factorise.
2. Reject the impossible root, then solve $\sin\theta=\dfrac12$.

::solution
Using $\cot^2\theta=\operatorname{cosec}^2\theta-1$:
$$2\left(\operatorname{cosec}^2\theta-1\right)-5\operatorname{cosec}\theta+4=0\iff2\operatorname{cosec}^2\theta-5\operatorname{cosec}\theta+2=0.$$

Factorising: $(2\operatorname{cosec}\theta-1)(\operatorname{cosec}\theta-2)=0$, so $\operatorname{cosec}\theta=\dfrac12$ or $\operatorname{cosec}\theta=2$.

Since $|\operatorname{cosec}\theta|\ge1$ for all $\theta$, the value $\dfrac12$ is impossible.

From $\operatorname{cosec}\theta=2$: $\sin\theta=\dfrac12$, so $\theta=30^\circ$ or $\theta=180^\circ-30^\circ=150^\circ$.

So $\theta=30^\circ$ or $\theta=150^\circ$.

**Answer.** $30^\circ$, $150^\circ$.
:::

:::exercise Do not divide by cos x
Solve the equation $\sin2x=\cos x$ for $0\le x\le2\pi$. Give your answers as exact multiples of $\pi$. [5 marks]

::hint
**What you need:** $\sin2x=2\sin x\cos x$.

**Steps:**
1. Move every term to one side.
2. Take out the common factor $\cos x$ and solve each equation.

::solution
Using $\sin2x=2\sin x\cos x$:
$$2\sin x\cos x-\cos x=0\iff\cos x(2\sin x-1)=0.$$

From $\cos x=0$: $x=\dfrac{\pi}{2}$ or $x=\dfrac{3\pi}{2}$.

From $\sin x=\dfrac12$: $x=\dfrac{\pi}{6}$ or $x=\dfrac{5\pi}{6}$.

So $x=\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$, $\dfrac{5\pi}{6}$ or $\dfrac{3\pi}{2}$.

**Answer.** $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$, $\dfrac{5\pi}{6}$, $\dfrac{3\pi}{2}$.
:::

:::exercise Another harmonic form
a) Express $12\cos\theta+5\sin\theta$ in the form $R\cos(\theta-\alpha)$, where $R>0$ and $0^\circ<\alpha<90^\circ$. Give $\alpha$ to 2 decimal places. [3 marks]
b) State the minimum value of $12\cos\theta+5\sin\theta$ and the value of $\theta$ in $0^\circ\le\theta<360^\circ$ at which it occurs. [2 marks]
c) Solve $12\cos\theta+5\sin\theta=6.5$ for $0^\circ\le\theta<360^\circ$. [4 marks]

::hint
**What you need:** $R=\sqrt{12^2+5^2}$, $\tan\alpha=\dfrac{5}{12}$; the minimum of $\cos$ is $-1$ at $180^\circ$.

**Steps:**
1. Find $R$ and $\alpha$.
2. Put $\theta-\alpha=180^\circ$ for the minimum.
3. Solve $\cos(\theta-\alpha)=0.5$ in the new interval.

::solution
a) We need $R\cos\alpha=12$ and $R\sin\alpha=5$, so $R=\sqrt{144+25}=13$ and $\tan\alpha=\dfrac5{12}$, giving $\alpha\approx22.62^\circ$.

So $12\cos\theta+5\sin\theta\equiv13\cos(\theta-22.62^\circ)$.

b) The minimum value is $-13$, when $\theta-22.62^\circ=180^\circ$, that is $\theta\approx202.62^\circ$.

c) We need $13\cos(\theta-\alpha)=6.5$, so $\cos(\theta-\alpha)=0.5$. For $0^\circ\le\theta<360^\circ$, we have $-22.62^\circ\le\theta-\alpha<337.38^\circ$, and in this interval $\theta-\alpha=60^\circ$ or $\theta-\alpha=300^\circ$.

Hence $\theta\approx82.62^\circ$ or $\theta\approx322.62^\circ$.

**Answer.** a) $13\cos(\theta-22.62^\circ)$; b) $-13$ at $\theta\approx202.62^\circ$; c) $82.62^\circ$, $322.62^\circ$.
:::

## Application exercises

:::exercise The area cleaned by a wiper
A windscreen wiper is a rod of length $55$ cm that turns about one end through an angle of $2.2$ radians. Only the part of the rod from $15$ cm to $55$ cm from the pivot carries the rubber blade. Find the area of glass cleaned in one sweep. [4 marks]

::hint
**What you need:** the cleaned region is a large sector minus a small sector with the same angle.

**Steps:**
1. Write the area of each sector as $\dfrac12r^2\theta$.
2. Subtract, taking out the common factor $\dfrac12\times2.2$.

::solution
The cleaned region is the sector of radius $55$ cm minus the sector of radius $15$ cm, both with angle $2.2$ radians.

Its area is
$$\frac12\times55^2\times2.2-\frac12\times15^2\times2.2=\frac12\times2.2\times\left(3025-225\right)=1.1\times2800=3080.$$

So one sweep cleans $3080$ cm² of glass.

**Answer.** $3080$ cm².
:::

:::exercise When is the water deepest?
The depth of water $h$ metres at the entrance to a harbour, $t$ hours after midnight, is modelled by
$$h=4+1.5\cos(0.5t)+2\sin(0.5t),\qquad 0\le t<12.$$
a) Express $1.5\cos(0.5t)+2\sin(0.5t)$ in the form $R\cos(0.5t-\alpha)$, where $R>0$ and $0<\alpha<\dfrac{\pi}{2}$. [3 marks]
b) Find the greatest and least depths given by the model, and the time when the water is deepest, to the nearest minute. [4 marks]

::hint
**What you need:** $R=\sqrt{1.5^2+2^2}$; the depth is greatest when $0.5t-\alpha=0$.

**Steps:**
1. Find $R$ and $\alpha$ as in the worked example.
2. Use $-1\le\cos\le1$ for the greatest and least depths.
3. Solve $0.5t-\alpha=0$ and turn the decimal part of an hour into minutes.

::solution
a) We need $R\cos\alpha=1.5$ and $R\sin\alpha=2$, so $R=\sqrt{2.25+4}=2.5$ and $\tan\alpha=\dfrac{2}{1.5}=\dfrac43$, giving $\alpha\approx0.9273$.

So $1.5\cos(0.5t)+2\sin(0.5t)\equiv2.5\cos(0.5t-0.9273)$.

b) Since $-1\le\cos(0.5t-\alpha)\le1$, the depth lies between $4-2.5=1.5$ m and $4+2.5=6.5$ m.

The depth is greatest when $0.5t-0.9273=0$, that is $t\approx1.855$ hours, which is about $1$ hour $51$ minutes after midnight.

So the greatest depth is $6.5$ m, at about 01:51, and the least depth is $1.5$ m.

**Answer.** a) $2.5\cos(0.5t-0.9273)$; b) greatest $6.5$ m at about 01:51, least $1.5$ m.
:::

:::exercise A short identity
Prove that $\dfrac{\sin2\theta}{1+\cos2\theta}\equiv\tan\theta$. [3 marks]

::hint
**What you need:** $\sin2\theta=2\sin\theta\cos\theta$ and $1+\cos2\theta=2\cos^2\theta$.

**Steps:**
1. Rewrite the numerator and the denominator of the left-hand side.
2. Cancel $2\cos\theta$.

::solution
Using $\sin2\theta=2\sin\theta\cos\theta$ and $\cos2\theta=2\cos^2\theta-1$, the denominator is $1+2\cos^2\theta-1=2\cos^2\theta$.

Hence
$$\text{LHS}=\frac{2\sin\theta\cos\theta}{2\cos^2\theta}=\frac{\sin\theta}{\cos\theta}=\tan\theta=\text{RHS}.$$

So the identity is proved.

**Answer.** Both sides reduce to $\dfrac{\sin\theta}{\cos\theta}$.
:::

:::exercise A quick height estimate (England only)
From a point on level ground $400$ m from the foot of a tower, the angle of elevation of the top of the tower is $0.05$ radians.
a) Use a small-angle approximation to estimate the height of the tower. [2 marks]
b) Find the exact height to 4 significant figures and the percentage error of the estimate. [3 marks]

::hint
**What you need:** height $=400\tan0.05$, and $\tan\theta\approx\theta$.

**Steps:**
1. Replace $\tan0.05$ by $0.05$.
2. Work out the exact value in radian mode and compare.

::solution
a) The height is $400\tan0.05$. Using $\tan\theta\approx\theta$, the height is about $400\times0.05=20$ m.

b) With a calculator in radian mode, $400\tan0.05\approx20.02$ m.

The percentage error is
$$\frac{20.017-20}{20.017}\times100\%\approx0.08\%.$$

So the estimate of $20$ m is less than $0.1\%$ below the true height of about $20.02$ m.

**Answer.** a) $20$ m; b) $20.02$ m, about $0.08\%$.
:::

:::exercise Challenge: a compound angle equation
Solve the equation $\tan(\theta+45^\circ)=6\tan\theta$ for $0^\circ\le\theta<360^\circ$, giving your answers to 2 decimal places. [6 marks]

::hint
**What you need:** $\tan(\theta+45^\circ)=\dfrac{\tan\theta+1}{1-\tan\theta}$; let $t=\tan\theta$.

**Steps:**
1. Clear the fraction and solve the quadratic in $t$.
2. For each value of $t$, find two angles $180^\circ$ apart.

::solution
Let $t=\tan\theta$. Since $\tan45^\circ=1$,
$$\tan(\theta+45^\circ)=\frac{t+1}{1-t}\quad(t\ne1).$$

The equation becomes $\dfrac{t+1}{1-t}=6t$, so
$$t+1=6t-6t^2\iff6t^2-5t+1=0\iff(2t-1)(3t-1)=0.$$

So $\tan\theta=\dfrac12$ or $\tan\theta=\dfrac13$; neither equals $1$.

From $\tan\theta=\dfrac12$: $\theta\approx26.57^\circ$ or $\theta\approx206.57^\circ$.

From $\tan\theta=\dfrac13$: $\theta\approx18.43^\circ$ or $\theta\approx198.43^\circ$.

So $\theta\approx18.43^\circ$, $26.57^\circ$, $198.43^\circ$ or $206.57^\circ$.

**Answer.** $18.43^\circ$, $26.57^\circ$, $198.43^\circ$, $206.57^\circ$.
:::

:::quiz
::mc NB
An angle of $135^\circ$ in radians is
A. $\dfrac{3\pi}{2}$
B. $\dfrac{3\pi}{4}$
C. $\dfrac{4\pi}{3}$
D. $\dfrac{2\pi}{3}$
::key B
$135\times\dfrac{\pi}{180}=\dfrac{3\pi}{4}$.

::mc TH
A sector has radius $5$ cm and angle $0.8$ radians. Its area is
A. $4$ cm²
B. $20$ cm²
C. $10$ cm²
D. $31.4$ cm²
::key C
$\dfrac12\times25\times0.8=10$. The value $4$ is the arc length, and $20$ forgets the $\dfrac12$.

::mc NB
Which expression is identically equal to $1+\cot^2\theta$?
A. $\sec^2\theta$
B. $\tan^2\theta$
C. $\cos^2\theta$
D. $\operatorname{cosec}^2\theta$
::key D
Divide $\sin^2\theta+\cos^2\theta\equiv1$ by $\sin^2\theta$.

::mc TH
The maximum value of $6\sin\theta+8\cos\theta$ is
A. $10$
B. $14$
C. $8$
D. $2$
::key A
$R=\sqrt{36+64}=10$. Adding $6$ and $8$ gives the wrong value $14$.

::tf TH TH NB VD
Let $f(\theta)=\sin\theta+\sqrt3\cos\theta$. Decide whether each statement is true or false.
a) The maximum value of $f(\theta)$ is $1+\sqrt3$.
b) $f(\theta)\equiv2\sin\left(\theta+\dfrac{\pi}{3}\right)$.
c) $f\left(\dfrac{\pi}{6}\right)=2$.
d) The equation $f(\theta)=3$ has no real solutions.
::key F T T T
a) False: $R=\sqrt{1+3}=2$, so the maximum is $2$. b) True: $2\sin\left(\theta+\dfrac{\pi}{3}\right)=\sin\theta+\sqrt3\cos\theta$. c) True: $\dfrac12+\dfrac32=2$. d) True: $f(\theta)\le2<3$.

::sa TH
How many solutions does the equation $\tan2\theta=1$ have for $0^\circ\le\theta<360^\circ$?
::key 4
$2\theta=45^\circ+180^\circ k$, so $\theta=22.5^\circ, 112.5^\circ, 202.5^\circ, 292.5^\circ$.

::sa VD
Given that $\sin A=0.6$, find the value of $\cos2A$ (give the exact decimal).
::key 0.28
$\cos2A=1-2\sin^2A=1-2\times0.36=0.28$.
:::
