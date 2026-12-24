---
title: A-level Cơ học 4: mômen
description: "Gói luyện A-level, thanh cân bằng, trọng tâm, phản lực gối đỡ: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Chọn đúng điểm lấy mômen sẽ làm mất hẳn một ẩn. Bạn thử vài điểm trước khi viết phương trình.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Moments of forces and the equilibrium of rigid bodies: uniform and non-uniform rods and planks resting on supports or hanging from strings, rods on the point of tilting, rods held by a hinge and an inclined string, ladders against smooth and rough walls, and the centre of mass of loaded or composite rods.

Take $g = 9.8$ m s$^{-2}$ throughout and give final answers to 3 significant figures unless a question says otherwise.

## Key ideas

**Moment of a force.** The moment of a force $F$ about a point $P$ is
$$\text{moment} = F \times d,$$
where $d$ is the **perpendicular** distance from $P$ to the line of action of the force. Units: newton metres (N m). State the sense (clockwise or anticlockwise).

If the force acts at a distance $r$ from $P$ along a rod and makes an angle $\theta$ with the rod, its moment about $P$ is $F r \sin\theta$ (only the component of $F$ perpendicular to the rod turns it).

**Equilibrium of a rigid body.** A body is in equilibrium when
1. the resultant force is zero (resolve in two perpendicular directions), and
2. the sum of the moments about **any** point is zero (clockwise moments = anticlockwise moments).

Taking moments about a point where an unknown force acts removes that force from the equation. This is usually the quickest first step.

**Weight of a rod.**
- A **uniform** rod has its weight acting at its midpoint.
- A **non-uniform** rod has its weight acting at its centre of mass $G$, whose position may be unknown. Call $AG = x$ and find $x$ from a moments equation.

**On the point of tilting (turning).** If a rod resting on two supports is about to tilt about one support, it is about to lose contact with the other, so the reaction at the other support is **zero**. Set that reaction to 0, then take moments about the support it turns about.

For equilibrium every reaction must be $\ge 0$; a negative answer means the rod would already have tilted.

**Hinges.** A hinge (or a rod freely jointed to a wall) can exert a force in any direction. Give it two components, horizontal $X$ and vertical $Y$, then find the magnitude $\sqrt{X^2+Y^2}$ and direction $\tan^{-1}(Y/X)$.

**Ladders.** A ladder resting with its foot on the ground and its top against a wall:
- **smooth** wall: the only force from the wall is a normal reaction, perpendicular to the wall (horizontal);
- **rough** wall: there is also friction along the wall (vertical), acting **upwards** on the ladder if the top tends to slide down;
- rough ground: friction acts at the foot **towards** the wall if the foot tends to slide away from the wall;
- friction satisfies $F \le \mu R$, with $F = \mu R$ when the ladder is in **limiting equilibrium** (on the point of slipping). If both ends are rough and slipping is about to happen, friction is limiting at **both** ends.

Standard method: resolve horizontally, resolve vertically, take moments about the foot.

**Centre of mass of a loaded or composite rod.** For masses $m_1, m_2, \dots$ with centres of mass at distances $x_1, x_2, \dots$ from $A$ along the rod,
$$\bar{x} = \frac{\sum m_i x_i}{\sum m_i}.$$
A uniform piece of rod has its own mass acting at its own midpoint.

**Modelling assumptions and what they mean.**
- *Rod / plank*: has length but negligible thickness, and does not bend.
- *Uniform*: mass evenly spread, so the weight acts at the midpoint.
- *Particle* (for a person, box or load): its weight acts at a single point.
- *Light string*: tension the same throughout; the string's weight is ignored.
- *Smooth* surface: no friction, so the reaction is perpendicular to the surface.

**Writing answers.** Draw (or describe) a force diagram first. Write "Taking moments about $C$:" or "M($C$):" before each moments equation, and "R($\uparrow$):" or "R($\rightarrow$):" when resolving. Keep $g$ as a letter until the end, then give answers to 3 s.f.

## Worked examples

:::example
A uniform plank $AB$ has length 5 m and mass 20 kg. It rests horizontally on two supports, one at $C$ and one at $D$, where $AC = 1$ m and $DB = 1.5$ m (so $AD = 3.5$ m). A boy of mass 40 kg stands on the plank at the point $E$, where $AE = 2$ m. The plank is modelled as a uniform rod and the boy as a particle.

(a) Find the magnitudes of the reactions at $C$ and at $D$. **(5)**

The boy now walks slowly from $E$ towards $B$.

(b) Find the distance from $A$ of the boy when the plank is on the point of tilting. **(4)**

**Solution**

Forces: reactions $R_C$ and $R_D$ upwards at $C$ ($1$ m from $A$) and $D$ ($3.5$ m from $A$); weight of plank $20g$ downwards at the midpoint ($2.5$ m from $A$); weight of boy $40g$ downwards at $E$ ($2$ m from $A$).

(a) Taking moments about $C$ (distances measured from $C$: plank's weight $1.5$ m, boy $1$ m, $R_D$ $2.5$ m):
$$R_D \times 2.5 = 20g \times 1.5 + 40g \times 1 = 70g \quad\Rightarrow\quad R_D = 28g = 274.4 \text{ N}.$$
Resolving vertically: $R_C + R_D = 60g$, so $R_C = 32g = 313.6$ N.

$R_C = \boldsymbol{314}\ \textbf{N}$, $R_D = \boldsymbol{274}\ \textbf{N}$. [5]

(b) As the boy moves towards $B$, the plank is about to tilt about $D$, so $R_C = 0$. Let the boy be $x$ m from $A$. Taking moments about $D$:
$$20g \times (3.5 - 2.5) = 40g \times (x - 3.5) \quad\Rightarrow\quad 20 = 40x - 140 \quad\Rightarrow\quad x = 4.$$
The boy is **4 m from $A$** (0.5 m beyond $D$, still on the plank since $AB = 5$ m). [4]
:::

:::example
A non-uniform rod $AB$ has length 3 m and mass 15 kg. It is held in equilibrium in a horizontal position by two light vertical strings, one attached at $P$ and one at $Q$, where $AP = 0.5$ m and $QB = 0.4$ m. The tension in the string at $Q$ is twice the tension in the string at $P$.

(a) Find the tension in each string. **(3)**

(b) Find the distance of the centre of mass of the rod from $A$. **(3)**

**Solution**

(a) Let the tension at $P$ be $T$, so the tension at $Q$ is $2T$. Resolving vertically:
$$T + 2T = 15g \quad\Rightarrow\quad T = 5g = 49 \text{ N}, \qquad 2T = 98 \text{ N}.$$
Tensions: **49 N at $P$** and **98 N at $Q$**. [3]

(b) Let the centre of mass $G$ be $x$ m from $A$. $AQ = 3 - 0.4 = 2.6$ m. Taking moments about $A$:
$$5g \times 0.5 + 10g \times 2.6 = 15g \times x \quad\Rightarrow\quad 28.5 = 15x \quad\Rightarrow\quad x = 1.9.$$
$AG = \boldsymbol{1.9}\ \textbf{m}$ (1.90 m to 3 s.f.). [3]
:::

:::example
A uniform ladder $AB$ has length 6 m and mass 25 kg. Its foot $A$ rests on rough horizontal ground and its top $B$ rests against a smooth vertical wall. The ladder lies in a vertical plane perpendicular to the wall and makes an angle of $60^\circ$ with the ground. A man of mass 75 kg stands on the ladder at the point $C$, where $AC = 4$ m. The ladder is on the point of slipping. The man is modelled as a particle.

Find the coefficient of friction between the ladder and the ground. **(7)**

**Solution**

Forces on the ladder: at $A$, normal reaction $R$ vertically upwards and friction $F$ horizontally towards the wall; at $B$, normal reaction $S$ horizontally away from the wall (smooth wall, so no friction there); weight $25g$ at the midpoint (3 m from $A$); weight of man $75g$ at $C$.

Resolving vertically: $R = 25g + 75g = 100g$.

Resolving horizontally: $F = S$.

Taking moments about $A$. The perpendicular distance from $A$ to the line of action of $S$ is the height of $B$, $6\sin 60^\circ$; the weights act at horizontal distances $3\cos 60^\circ$ and $4\cos 60^\circ$ from $A$:
$$S \times 6\sin 60^\circ = 25g \times 3\cos 60^\circ + 75g \times 4\cos 60^\circ = 375g \cos 60^\circ,$$
$$S = \frac{375g\cos 60^\circ}{6\sin 60^\circ} = \frac{62.5g}{\sqrt{3}} = 36.08\ldots g.$$
Limiting friction: $F = \mu R$, so
$$\mu = \frac{F}{R} = \frac{36.08\ldots g}{100g} = 0.3608\ldots$$
$\mu = \boldsymbol{0.361}$ (3 s.f.). [7]
:::

## Common mistakes

:::warning
- Using the distance **along** a rod instead of the **perpendicular** distance to the line of action. For a horizontal force on a ladder this is the vertical height; for a vertical force it is the horizontal distance.
- Forgetting the weight of the rod itself, or putting the weight of a non-uniform rod at its midpoint.
- On the point of tilting, setting the wrong reaction to zero: the reaction that becomes zero is at the support the rod is turning **away from**.
- Giving friction the wrong direction on a ladder, or assuming friction is limiting when the question does not say the ladder is about to slip.
- Mixing up moments about different points in one equation, or substituting $g = 9.8$ early and making rounding errors; keep $g$ until the end.
:::

## Practice questions

You may use a calculator. Take $g = 9.8$ m s$^{-2}$.

:::exercise (4 marks)
A uniform rod $AB$ has length 2.4 m and mass 6 kg. It is smoothly pivoted at the point $C$ on the rod, where $AC = 0.8$ m. A particle of mass $m$ kg is attached to the rod at $A$, and the rod rests in equilibrium in a horizontal position.

(a) Find the value of $m$. **(2)**

(b) Find the magnitude of the force exerted on the rod by the pivot. **(2)**

::solution
(a) The rod's weight $6g$ acts at its midpoint, 1.2 m from $A$, which is $1.2 - 0.8 = 0.4$ m from $C$ on the $B$ side. The particle is 0.8 m from $C$ on the $A$ side. Taking moments about $C$:
$$mg \times 0.8 = 6g \times 0.4 \quad\Rightarrow\quad m = 3.$$
**$m = 3$**

(b) Resolving vertically: $R = (6 + 3)g = 9g = 88.2$ N. **88.2 N**

**Mark scheme**

- (a) M1: moments about $C$ with both terms, correct distances 0.8 and 0.4. A1: $m = 3$.
- (b) M1: resolve vertically, $R = (6 + m)g$. A1: 88.2 N.
:::

:::exercise (6 marks)
A uniform beam $AB$ has length 6 m and weight 300 N. It rests horizontally on two supports, one at $A$ and one at $C$, where $AC = 4.5$ m (so $C$ is 1.5 m from $B$). A load of weight 120 N is placed on the beam at $D$, where $AD = 2$ m.

(a) Find the magnitudes of the reactions at $A$ and at $C$. **(4)**

The load at $D$ is removed. A load of weight $W$ newtons is then placed on the beam at $B$.

(b) Find the greatest value of $W$ for which the beam remains in equilibrium. **(2)**

::solution
(a) Beam's weight acts at 3 m from $A$. Taking moments about $A$:
$$R_C \times 4.5 = 300 \times 3 + 120 \times 2 = 1140 \quad\Rightarrow\quad R_C = 253.3\ldots \text{ N}.$$
Resolving vertically: $R_A + R_C = 420$, so $R_A = 166.6\ldots$ N.
**$R_A = 167$ N, $R_C = 253$ N**

(b) As $W$ increases the beam is about to tilt about $C$, so $R_A = 0$. Taking moments about $C$ (beam's weight is $4.5 - 3 = 1.5$ m from $C$; $B$ is 1.5 m from $C$):
$$300 \times 1.5 = W \times 1.5 \quad\Rightarrow\quad W = 300.$$
**$W = 300$**

**Mark scheme**

- (a) M1: moments about a point (or resolve) with all relevant terms. A1: correct equation, e.g. $4.5R_C = 1140$. M1: second equation (resolve vertically or second moments equation). A1: both reactions correct.
- (b) M1: $R_A = 0$ used with moments about $C$. A1: $W = 300$.
:::

:::exercise (8 marks)
A non-uniform rod $AB$ has length 2 m and mass 4 kg. It rests horizontally on two supports, one at $A$ and one at $B$. The magnitude of the reaction at $A$ is 1.5 times the magnitude of the reaction at $B$.

(a) Find the magnitude of each reaction. **(3)**

(b) Find the distance of the centre of mass of the rod from $A$. **(2)**

A particle of mass 2 kg is now placed on the rod at the point $P$. The reactions at $A$ and $B$ are now equal.

(c) Find the distance $AP$. **(3)**

::solution
(a) Let $R_B = R$, so $R_A = 1.5R$. Resolving vertically: $2.5R = 4g$, so $R = 15.68$ N and $R_A = 23.52$ N.
**$R_A = 23.5$ N, $R_B = 15.7$ N**

(b) Let $AG = x$. Taking moments about $A$: $R_B \times 2 = 4g \times x$, so $x = \dfrac{2 \times 15.68}{39.2} = 0.8$.
**0.8 m** (0.800 m)

(c) Total weight is now $6g$, so each reaction is $3g$. Taking moments about $A$:
$$3g \times 2 = 4g \times 0.8 + 2g \times AP \quad\Rightarrow\quad 6 = 3.2 + 2\,AP \quad\Rightarrow\quad AP = 1.4.$$
**$AP = 1.4$ m** (1.40 m)

**Mark scheme**

- (a) M1: resolve vertically using $R_A = 1.5R_B$. A1: one reaction correct. A1: both correct.
- (b) M1: moments about $A$ (or $B$) with correct terms. A1: 0.8 m.
- (c) B1: each reaction $3g$ (or 29.4 N). M1: moments equation including the particle. A1: 1.4 m.
:::

:::exercise (7 marks)
A uniform rod $AB$ has length 1.2 m and mass 0.5 kg. Three particles are attached to it: 0.3 kg at $A$, 0.4 kg at the point $C$ where $AC = 0.5$ m, and 0.8 kg at $B$.

(a) Find the distance from $A$ of the centre of mass of the loaded rod. **(4)**

The loaded rod is held in equilibrium in a horizontal position by a light vertical string attached at $A$ and a single support at the point $E$, where $AE = 1$ m.

(b) Find the tension in the string and the magnitude of the reaction at $E$. **(3)**

::solution
(a) Taking moments about $A$ (sum of $m x$):

| Mass (kg) | 0.5 (rod) | 0.3 | 0.4 | 0.8 | Total 2.0 |
|---|---|---|---|---|---|
| Distance from $A$ (m) | 0.6 | 0 | 0.5 | 1.2 | $\bar x$ |

$$2.0\,\bar x = 0.5(0.6) + 0.3(0) + 0.4(0.5) + 0.8(1.2) = 0.3 + 0 + 0.2 + 0.96 = 1.46 \quad\Rightarrow\quad \bar x = 0.73.$$
**0.73 m** (0.730 m)

(b) Total weight $2g$ acts 0.73 m from $A$. Taking moments about $A$: $R \times 1 = 2g \times 0.73$, so $R = 1.46g = 14.308$ N. Resolving vertically: $T = 2g - R = 0.54g = 5.292$ N.
**Tension 5.29 N, reaction 14.3 N**

Both are positive, so the string stays taut and the rod stays on the support.

**Mark scheme**

- (a) M1: moments about $A$ (or any point) using all four masses. A1: rod's mass at 0.6 m. A1: correct sum 1.46 (or equivalent). A1: 0.73 m.
- (b) M1: moments about $A$ for the reaction (or about $E$ for the tension). A1: $R = 14.3$ N. A1: $T = 5.29$ N.
:::

:::exercise (7 marks)
A uniform plank $PQ$ has length 8 m and mass 40 kg. It rests horizontally on two supports at $R$ and $S$, where $PR = 2$ m and $SQ = 2$ m (so $RS = 4$ m). A child of mass 30 kg stands on the plank at $P$. The child is modelled as a particle.

(a) Find the magnitudes of the reactions at $R$ and at $S$. **(3)**

With the child still at $P$, a bag of mass $M$ kg is placed on the plank at $Q$. The reactions at $R$ and $S$ are now equal.

(b) Find the value of $M$. **(4)**

::solution
(a) The plank's weight $40g$ acts at the midpoint, 4 m from $P$, which is 2 m from $R$ and 2 m from $S$. The child at $P$ is 6 m from $S$. Taking moments about $S$:
$$R_R \times 4 = 40g \times 2 + 30g \times 6 = 260g \quad\Rightarrow\quad R_R = 65g = 637 \text{ N}.$$
Resolving vertically: $R_S = 70g - 65g = 5g = 49$ N.
**$R_R = 637$ N, $R_S = 49$ N** (49.0 N)

(b) Total weight $(70 + M)g$, so each reaction is $\tfrac12(70 + M)g$. Taking moments about $S$ ($Q$ is 2 m from $S$):
$$\tfrac12(70 + M)g \times 4 + Mg \times 2 = 40g \times 2 + 30g \times 6$$
$$140 + 2M + 2M = 260 \quad\Rightarrow\quad M = 30.$$
**$M = 30$**

**Mark scheme**

- (a) M1: moments about $S$ (or $R$) with all terms. A1: $R_R = 637$ N. A1: $R_S = 49$ N.
- (b) B1: each reaction $\tfrac12(70 + M)g$. M1: moments equation including the bag. A1: correct equation. A1: $M = 30$.
:::

:::exercise (8 marks)
A uniform rod $AB$ has length 2 m and weight 40 N. The end $A$ is freely hinged to a vertical wall. The rod is held in a horizontal position, perpendicular to the wall, by a light string. One end of the string is attached to the rod at $B$ and the other end to a point on the wall vertically above $A$, so that the string makes an angle of $30^\circ$ with the rod. A particle of weight 20 N hangs from the rod at the point $D$, where $AD = 1.5$ m. The rod and string lie in a vertical plane perpendicular to the wall.

(a) Find the tension in the string. **(3)**

(b) Find the magnitude of the force exerted on the rod by the hinge, and the angle this force makes with the rod. **(5)**

::solution
(a) Only the vertical component $T\sin 30^\circ$ of the tension has a moment about $A$ (the horizontal component acts along the rod). Taking moments about $A$:
$$T\sin 30^\circ \times 2 = 40 \times 1 + 20 \times 1.5 = 70 \quad\Rightarrow\quad T = 70.$$
**70 N**

(b) Let the hinge force have a horizontal component $X$ (taken as acting away from the wall) and a vertical component $Y$ (taken as acting upwards).

Resolving horizontally: the string pulls $B$ towards the wall with component $T\cos 30^\circ$, so the hinge pushes the rod away from the wall with $X = 70\cos 30^\circ = 60.62\ldots$ N.

Resolving vertically: $Y + T\sin 30^\circ = 40 + 20$, so $Y = 60 - 35 = 25$ N (upwards).

Magnitude: $\sqrt{60.62\ldots^2 + 25^2} = 65.57\ldots$ N.

Angle with the rod: $\tan^{-1}\!\left(\dfrac{25}{60.62\ldots}\right) = 22.4^\circ$.

**65.6 N at $22.4^\circ$ above the rod** (acting away from the wall)

**Mark scheme**

- (a) M1: moments about $A$ using the perpendicular component $T\sin 30^\circ$ (or perpendicular distance $2\sin 30^\circ$). A1: correct equation. A1: $T = 70$ N.
- (b) M1: resolve horizontally. A1: $X = 60.6$ N. M1: resolve vertically. A1: $Y = 25$ N. A1: magnitude 65.6 N and angle $22.4^\circ$ (both needed).
:::

:::exercise (8 marks)
A uniform ladder $AB$ has length 5 m and mass 20 kg. Its foot $A$ rests on rough horizontal ground and its top $B$ rests against a smooth vertical wall. The foot of the ladder is 1.4 m from the wall, so $B$ is 4.8 m above the ground. The ladder lies in a vertical plane perpendicular to the wall. The coefficient of friction between the ladder and the ground is 0.2.

(a) Show that the ladder, with nobody on it, can rest in equilibrium in this position. **(3)**

A decorator of mass 70 kg climbs slowly up the ladder. The decorator is modelled as a particle.

(b) Find the distance the decorator has climbed along the ladder, from $A$, when the ladder is on the point of slipping. **(5)**

::solution
The ladder makes angle $\theta$ with the ground where $\cos\theta = \frac{1.4}{5} = 0.28$, $\sin\theta = \frac{4.8}{5} = 0.96$.

(a) With nobody on the ladder: resolving vertically, $R = 20g$. Resolving horizontally, $F = S$. Taking moments about $A$ (the weight acts at horizontal distance 0.7 m from $A$; $S$ acts at height 4.8 m):
$$S \times 4.8 = 20g \times 0.7 \quad\Rightarrow\quad S = 2.916\ldots g = 28.58\ldots \text{ N}.$$
So friction needed is $F = 28.6$ N. Maximum friction available is $\mu R = 0.2 \times 20g = 39.2$ N. Since $28.6 < 39.2$, the ladder can rest in equilibrium.

(b) With the decorator on the point of slipping: $R = 90g$, so $F = \mu R = 0.2 \times 90g = 18g$, and $S = F = 18g$. The decorator at distance $d$ m along the ladder is at horizontal distance $0.28d$ from $A$. Taking moments about $A$:
$$18g \times 4.8 = 20g \times 0.7 + 70g \times 0.28d$$
$$86.4 = 14 + 19.6d \quad\Rightarrow\quad d = 3.693\ldots$$
**3.69 m**

**Mark scheme**

- (a) M1: moments about $A$ with correct perpendicular distances (4.8 and 0.7). A1: friction required $= 28.6$ N (or $\frac{35}{12}g$). A1: compares with $\mu R = 39.2$ N and concludes.
- (b) B1: $R = 90g$. M1: $F = \mu R$ used, with $S = F$. M1: moments about $A$ with three terms. A1: correct equation. A1: $d = 3.69$ m.
:::

:::exercise (8 marks)
A non-uniform plank $AB$ has length 4 m. It rests horizontally on two supports at $C$ and $D$, where $AC = 0.5$ m and $DB = 1$ m. When a box of mass 30 kg is placed on the plank at $A$, the plank is on the point of tilting about $C$. When the box is instead placed at $B$, the plank is on the point of tilting about $D$. The plank is modelled as a non-uniform rod and the box as a particle.

(a) Using $M$ kg for the mass of the plank and $x$ m for the distance of its centre of mass from $A$, write down two equations in $M$ and $x$. **(4)**

(b) Hence find $M$ and $x$. **(3)**

(c) Explain what is meant by modelling the plank as a *rod*. **(1)**

::solution
(a) $C$ is 0.5 m from $A$ and $D$ is $4 - 1 = 3$ m from $A$.

Box at $A$, on the point of tilting about $C$, so $R_D = 0$. Moments about $C$:
$$30g \times 0.5 = Mg(x - 0.5) \quad\Rightarrow\quad 15 = M(x - 0.5). \qquad (1)$$
Box at $B$, on the point of tilting about $D$, so $R_C = 0$. Moments about $D$:
$$30g \times 1 = Mg(3 - x) \quad\Rightarrow\quad 30 = M(3 - x). \qquad (2)$$

(b) Adding (1) and (2): $45 = 2.5M$, so $M = 18$. Then $x - 0.5 = \frac{15}{18}$, so $x = 1.333\ldots$
**$M = 18$, $x = 1.33$**

Check: $18(3 - 1.333\ldots) = 30$ ✓.

(c) The plank's thickness and width are negligible compared with its length, so it is treated as a straight line that does not bend.

**Mark scheme**

- (a) M1: uses zero reaction at the other support for one case. A1: equation (1). M1: second case with moments about $D$. A1: equation (2).
- (b) M1: solves simultaneously. A1: $M = 18$. A1: $x = 1.33$.
- (c) B1: one-dimensional / negligible thickness / rigid (does not bend).
:::

:::exercise (9 marks)
A straight rod $AB$ of length 1.5 m is made by joining a uniform rod $AC$, of length 0.6 m and mass 1.5 kg, to a uniform rod $CB$, of length 0.9 m and mass 1.2 kg, end to end at $C$.

(a) Find the distance of the centre of mass of $AB$ from $A$. **(3)**

The rod rests horizontally on two supports, one at $A$ and one at $E$, where $AE = 1.2$ m.

(b) Find the magnitudes of the reactions at $A$ and at $E$. **(3)**

A particle of mass $m$ kg is attached to the rod at $B$.

(c) Find the greatest value of $m$ for which the rod remains in equilibrium. **(3)**

::solution
(a) Weight of $AC$ at 0.3 m from $A$; weight of $CB$ at $0.6 + 0.45 = 1.05$ m from $A$. Taking moments about $A$:
$$2.7\,\bar x = 1.5 \times 0.3 + 1.2 \times 1.05 = 0.45 + 1.26 = 1.71 \quad\Rightarrow\quad \bar x = 0.6333\ldots$$
**0.633 m**

(b) Taking moments about $A$: $R_E \times 1.2 = 2.7g \times 0.6333\ldots = 1.71g$, so $R_E = 1.425g = 13.965$ N. Resolving vertically: $R_A = 2.7g - 1.425g = 1.275g = 12.495$ N.
**$R_A = 12.5$ N, $R_E = 14.0$ N**

(c) With the particle at $B$ the rod is about to tilt about $E$, so $R_A = 0$. $G$ is $1.2 - 0.6333\ldots = 0.5666\ldots$ m from $E$; $B$ is 0.3 m from $E$. Taking moments about $E$:
$$2.7g \times 0.5666\ldots = mg \times 0.3 \quad\Rightarrow\quad 1.53 = 0.3m \quad\Rightarrow\quad m = 5.1.$$
**$m = 5.1$** (5.10)

**Mark scheme**

- (a) M1: moments with both parts at their own midpoints. A1: 1.05 m used for $CB$. A1: 0.633 m.
- (b) M1: moments about $A$ (or $E$). A1: $R_E = 14.0$ N. A1: $R_A = 12.5$ N.
- (c) M1: $R_A = 0$. M1: moments about $E$ with correct distances. A1: $m = 5.1$.
:::

:::exercise (11 marks)
A uniform ladder $AB$ has length 8 m and mass 30 kg. Its foot $A$ rests on rough horizontal ground and its top $B$ rests against a rough vertical wall. The ladder lies in a vertical plane perpendicular to the wall and makes an angle $\alpha$ with the ground, where $\tan\alpha = \frac{4}{3}$. The coefficient of friction between the ladder and the ground is 0.4 and the coefficient of friction between the ladder and the wall is 0.25.

A man of mass 80 kg climbs the ladder. When he is at the point $C$, where $AC = d$ m, the ladder is on the point of slipping. The man is modelled as a particle.

(a) Explain why the frictional force at $B$ acts vertically upwards on the ladder. **(1)**

(b) Show that the normal reaction at $A$ has magnitude $100g$ N. **(4)**

(c) Find the value of $d$. **(5)**

(d) State one way in which you have used the modelling of the man as a particle. **(1)**

::solution
$\tan\alpha = \frac43$ gives $\sin\alpha = 0.8$, $\cos\alpha = 0.6$. $B$ is $8 \times 0.8 = 6.4$ m above $A$ and the wall is $8 \times 0.6 = 4.8$ m from $A$.

(a) The ladder is about to slip with its top moving **down** the wall, and friction opposes the tendency to move, so it acts upwards on the ladder at $B$.

(b) Let $R$ and $F$ be the normal reaction and friction at $A$ (friction towards the wall), and $S$ and $F_B$ the normal reaction and friction at $B$. Both are limiting: $F = 0.4R$, $F_B = 0.25S$.

Resolving horizontally: $S = F = 0.4R$.

Resolving vertically: $R + F_B = 30g + 80g = 110g$, so $R + 0.25(0.4R) = 110g$, giving $1.1R = 110g$ and $R = 100g$. ✓

(c) Then $S = 40g$ and $F_B = 10g$. Taking moments about $A$ ($S$ has perpendicular distance 6.4 m; $F_B$ has perpendicular distance 4.8 m; the ladder's weight acts 2.4 m and the man $0.6d$ m horizontally from $A$):
$$40g \times 6.4 + 10g \times 4.8 = 30g \times 2.4 + 80g \times 0.6d$$
$$256 + 48 = 72 + 48d \quad\Rightarrow\quad d = \frac{232}{48} = 4.833\ldots$$
**$d = 4.83$**

(d) His whole weight acts at the single point $C$ (so his weight has a moment about $A$ of $80g \times 0.6d$).

**Mark scheme**

- (a) B1: top tends to slide down, friction opposes this.
- (b) M1: resolve horizontally. M1: resolve vertically. M1: uses $F = 0.4R$ and $F_B = 0.25S$. A1: $R = 100g$ shown convincingly (given answer).
- (c) M1: moments about $A$ (or another point) including all four relevant forces. A1: correct terms for $S$ and $F_B$. A1: correct weight terms. dM1: solves for $d$. A1: 4.83.
- (d) B1: weight acts at one point / at $C$.
:::

:::exercise (12 marks)
A uniform beam $AB$ has length 4 m and mass 10 kg. The end $A$ rests against a rough vertical wall. The beam is held in a horizontal position, perpendicular to the wall, by a light string. One end of the string is attached to the beam at $C$, where $AC = 3$ m, and the other end to the point $D$ on the wall, where $D$ is 2.25 m vertically above $A$. A particle of mass 5 kg is attached to the beam at $B$. The beam and string lie in a vertical plane perpendicular to the wall, and the beam is in equilibrium.

(a) Show that the tension in the string is 218 N, correct to 3 significant figures. **(3)**

(b) Find the magnitude of the normal reaction and the magnitude of the frictional force exerted by the wall on the beam, stating the direction of the frictional force. **(4)**

(c) Find the least possible value of the coefficient of friction between the beam and the wall. **(2)**

The coefficient of friction between the beam and the wall is in fact 0.2. The particle is moved from $B$ to the point $E$ on the beam, where $AE = x$ m, and the beam stays horizontal with the string in the same position.

(d) Find the least value of $x$ for which the beam remains in equilibrium. **(3)**

::solution
The string $CD$ joins $C$ (3 m from the wall) to $D$ (2.25 m above $A$), so its length is $\sqrt{3^2 + 2.25^2} = 3.75$ m. If $\theta$ is the angle between the string and the beam, $\sin\theta = \frac{2.25}{3.75} = 0.6$ and $\cos\theta = \frac{3}{3.75} = 0.8$.

(a) Taking moments about $A$ (beam's weight at 2 m, particle at 4 m):
$$T \sin\theta \times 3 = 10g \times 2 + 5g \times 4 = 40g \quad\Rightarrow\quad T = \frac{40g}{1.8} = 217.7\ldots \text{ N} = 218 \text{ N (3 s.f.)} ✓$$

(b) Resolving horizontally: the string pulls the beam towards the wall, so the normal reaction $R = T\cos\theta = 0.8 \times 217.7\ldots = 174.2\ldots$ N.

Resolving vertically: $F + T\sin\theta = 15g$, so $F = 15g - 0.6 \times 217.7\ldots = 147 - 130.66\ldots = 16.33\ldots$ N. Since $F > 0$ it acts **vertically upwards**.

**$R = 174$ N, $F = 16.3$ N upwards**

(c) $F \le \mu R$, so $\mu \ge \dfrac{16.33\ldots}{174.2\ldots} = 0.09375$.
**Least $\mu = 0.0938$** (exactly $\tfrac{3}{32}$)

(d) With the particle at $AE = x$, moments about $A$: $1.8T = 20g + 5gx$, so $T = \dfrac{(20 + 5x)g}{1.8}$.
Then $R = 0.8T = \dfrac{(80 + 20x)g}{9}$ and $F = 15g - 0.6T = 15g - \dfrac{(20 + 5x)g}{3} = \dfrac{(25 - 5x)g}{3}$, which is positive for $x < 5$, so friction still acts upwards.

The beam is on the point of slipping when $F = 0.2R$:
$$\frac{25 - 5x}{3} = 0.2 \times \frac{80 + 20x}{9} \quad\Rightarrow\quad 75 - 15x = 16 + 4x \quad\Rightarrow\quad x = \frac{59}{19} = 3.105\ldots$$
As $x$ decreases the friction needed increases, so equilibrium needs $x \ge 3.105\ldots$
**Least $x = 3.11$**

**Mark scheme**

- (a) M1: moments about $A$ using the perpendicular component of $T$ (or perpendicular distance $3\sin\theta$). A1: correct equation with $\sin\theta = 0.6$. A1: 218 N shown (given answer).
- (b) M1: resolve horizontally. A1: $R = 174$ N. M1: resolve vertically. A1: $F = 16.3$ N, upwards.
- (c) M1: $\mu \ge F/R$. A1: 0.0938.
- (d) M1: $T$ (or $R$ and $F$) in terms of $x$. M1: sets $F = 0.2R$. A1: $x = 3.11$.
:::

:::exercise (12 marks)
A non-uniform rod $AB$ has length 5 m and mass 16 kg. Its centre of mass is at $G$. The rod rests horizontally on two supports at $C$ and $D$, where $AC = 1$ m and $AD = 3.5$ m. When a particle of mass 4 kg is placed on the rod at $A$, the reactions at $C$ and $D$ are equal.

(a) Find the distance $AG$. **(4)**

The 4 kg particle is removed and a particle of mass $m$ kg is placed at $B$.

(b) Find the greatest value of $m$ for which the rod does not tilt. **(3)**

The particle at $B$ is removed. A child of mass 25 kg stands on the rod at the point $P$.

(c) Find the range of values of $AP$ for which the rod remains in equilibrium. **(4)**

(d) State one assumption you have made about the child in answering part (c). **(1)**

::solution
(a) With the 4 kg particle at $A$, the total weight is $20g$, so each reaction is $10g$. Taking moments about $A$:
$$10g \times 1 + 10g \times 3.5 = 16g \times AG + 4g \times 0 \quad\Rightarrow\quad 45 = 16\,AG \quad\Rightarrow\quad AG = 2.8125.$$
**$AG = 2.81$ m**

(b) With the particle at $B$ the rod is about to tilt about $D$, so $R_C = 0$. $G$ is $3.5 - 2.8125 = 0.6875$ m from $D$ and $B$ is $1.5$ m from $D$. Taking moments about $D$:
$$16g \times 0.6875 = mg \times 1.5 \quad\Rightarrow\quad m = \frac{11}{1.5} = 7.333\ldots$$
**$m = 7.33$**

(c) *Tilting about $D$* (child beyond $D$, $R_C = 0$): need $25(AP - 3.5) \le 16 \times 0.6875 = 11$, so $AP \le 3.94$.

*Tilting about $C$* (child between $A$ and $C$, $R_D = 0$): need $25(1 - AP) \le 16(2.8125 - 1) = 29$. Even with the child at $A$, $25 \times 1 = 25 < 29$, so the rod never tilts about $C$.

Check at $A$: moments about $C$ give $R_D \times 2.5 = 29g - 25g$, so $R_D = 1.6g > 0$ ✓.

**$0 \le AP \le 3.94$ m**

(d) The child is a particle (whole weight acts at $P$) / the child stands still.

**Mark scheme**

- (a) B1: each reaction $10g$. M1: moments about $A$ (or another point) with all terms. A1: correct equation. A1: 2.81 m.
- (b) M1: $R_C = 0$ and moments about $D$. A1: correct distances 0.6875 and 1.5. A1: 7.33.
- (c) M1: tilting about $D$ condition. A1: $AP \le 3.94$. M1: considers tilting about $C$ (child at $A$). A1: concludes no tilting about $C$, so $0 \le AP \le 3.94$.
- (d) B1: particle / weight acts at a point (or stands still).
:::

</div>
