---
title: A-level Cơ học 3: ma sát và mặt phẳng nghiêng
description: "Gói luyện A-level, lực ma sát, mặt phẳng nghiêng, trạng thái sắp trượt: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Trên mặt phẳng nghiêng, bạn phân tích lực theo phương song song và vuông góc với mặt phẳng, không theo phương ngang.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The friction model $F \le \mu R$, limiting equilibrium, particles on rough horizontal surfaces and rough inclined planes (sliding up, sliding down, on the point of moving), particles pulled by strings at an angle or pushed by horizontal forces, and connected particles involving rough surfaces.

Take $g = 9.8\ \text{m s}^{-2}$ throughout and give answers to 3 significant figures unless a question says otherwise. It builds on Mechanics 02 (resolving and Newton's second law).

## Key ideas

**The friction model**

- Friction acts along the surface, opposing the motion, or opposing the direction in which the object would move if there were no friction.
- While the object is at rest, friction takes whatever value is needed for equilibrium, up to a maximum: $F \le \mu R$, where $R$ is the normal reaction and $\mu$ is the coefficient of friction.
- **Limiting equilibrium** (on the point of moving): $F = \mu R$.
- **Moving** on a rough surface: $F = \mu R$, acting against the direction of motion.
- A smooth surface has $\mu = 0$. $\mu$ has no units.

**Finding $R$ correctly**

$R$ is found by resolving **perpendicular** to the surface. It is $mg$ (horizontal surface) or $mg\cos\alpha$ (slope at angle $\alpha$) **only** if no other force has a component perpendicular to the surface. A string pulling upwards at an angle reduces $R$; a horizontal push into a slope increases it.

**Particle on a rough slope inclined at $\alpha$ to the horizontal**

Resolve parallel and perpendicular to the line of greatest slope:

| | perpendicular | parallel (down the slope) |
|---|---|---|
| weight $mg$ | $mg\cos\alpha$ into the slope | $mg\sin\alpha$ |

- Sliding **down**: $ma = mg\sin\alpha - \mu mg\cos\alpha$.
- Sliding **up** (no driving force): deceleration $= g(\sin\alpha + \mu\cos\alpha)$.
- A particle resting on a slope under its weight alone is on the point of slipping when $\mu = \tan\alpha$. If $\mu \ge \tan\alpha$, a particle that comes to rest stays at rest; if $\mu < \tan\alpha$, it slides back down.
- **Horizontal force $P$** on a slope (acting in the vertical plane containing a line of greatest slope, towards the slope): component $P\cos\alpha$ up the slope and $P\sin\alpha$ into the slope.
- **String at angle $\beta$ above the line of greatest slope**: component $T\cos\beta$ up the slope and $T\sin\beta$ away from the slope.

**Useful exact values**

If $\tan\alpha = \tfrac34$, then $\sin\alpha = \tfrac35$ and $\cos\alpha = \tfrac45$. If $\tan\alpha = \tfrac{5}{12}$, then $\sin\alpha = \tfrac{5}{13}$ and $\cos\alpha = \tfrac{12}{13}$.

**Standard method**

1. Draw a clear force diagram; decide the direction of motion (or of the tendency to move) and mark friction opposite to it.
2. Resolve perpendicular to the surface to find $R$.
3. Use $F = \mu R$ if moving or limiting; otherwise $F$ is unknown with $F \le \mu R$.
4. Resolve along the surface: $= 0$ (equilibrium) or $= ma$ (moving).
5. Check physical sense: is the direction of friction right? Does the particle really move? Does it stay on the surface ($R \ge 0$)?

**Ranges of equilibrium**

For the least force that stops a particle sliding down, friction acts **up** the slope; for the greatest force before it slides up, friction acts **down** the slope. Any force between these values gives equilibrium, with friction less than or equal to $\mu R$.

## Worked examples

:::example
A box of mass $12$ kg rests on rough horizontal ground. The coefficient of friction between the box and the ground is $0.35$. A light rope is attached to the box and pulled with tension $50$ N at an angle of $20°$ above the horizontal.

(a) Show that the box moves. (4)

(b) Find the acceleration of the box. (2)

**Solution**

(a) Resolving vertically: $R + 50\sin20° = 12g$, so $R = 117.6 - 17.10\ldots = 100.49\ldots$ N **[M1 A1]**

Maximum friction $= 0.35 \times 100.49\ldots = 35.17\ldots$ N **[M1]**

Horizontal component of the tension $= 50\cos20° = 46.98\ldots$ N. Since $46.98 > 35.17$, friction cannot hold the box, so it moves **[A1]**.

(b) $50\cos20° - 35.17\ldots = 12a$ **[M1]**, so $a = 0.9841\ldots$, **$a = 0.984\ \text{m s}^{-2}$** **[A1]**.
:::

:::example
A rough plane is inclined at an angle $\alpha$ to the horizontal, where $\tan\alpha = \tfrac34$. A small block is projected up a line of greatest slope of the plane with speed $8\ \text{m s}^{-1}$. The coefficient of friction between the block and the plane is $0.5$.

(a) Find the deceleration of the block as it moves up the plane. (3)

(b) Find the distance the block travels up the plane before coming to rest. (2)

(c) Show that the block then slides back down, and find its speed when it returns to its starting point. (4)

**Solution**

$\sin\alpha = 0.6$, $\cos\alpha = 0.8$. Let the mass be $m$; then $R = mg\cos\alpha = 0.8mg$.

(a) Moving up: weight component and friction both act down the slope.
$-mg(0.6) - 0.5(0.8mg) = ma$ **[M1 A1]**, so $a = -g = -9.8$; deceleration **$9.8\ \text{m s}^{-2}$** **[A1]**.

(b) $0 = 8^2 - 2(9.8)s$ **[M1]**, $s = \dfrac{64}{19.6} = 3.265\ldots$, **$3.27$ m** **[A1]**.

(c) At rest, the weight component down the slope is $0.6mg$ and the maximum friction is $0.5 \times 0.8mg = 0.4mg$. Since $0.6mg > 0.4mg$ (equivalently $\tan\alpha = 0.75 > \mu = 0.5$), the block slides back **[B1]**.

Moving down, friction now acts **up** the slope: $mg(0.6) - 0.4mg = ma$ **[M1]**, so $a = 0.2g = 1.96\ \text{m s}^{-2}$.

$v^2 = 2(1.96)(3.265\ldots) = 12.8$ **[M1]**, **$v = 3.58\ \text{m s}^{-1}$** **[A1]**.
:::

:::example
A particle of mass $4$ kg rests on a rough plane inclined at $30°$ to the horizontal. The coefficient of friction is $0.25$. A horizontal force of magnitude $P$ newtons acts on the particle, in the vertical plane containing a line of greatest slope, pushing towards the plane. The particle is on the point of moving **up** the plane.

(a) Find the value of $P$. (6)

(b) The force $P$ is removed. Determine whether the particle stays at rest, and if not find its acceleration. (2)

**Solution**

(a) On the point of moving up, so friction acts **down** the plane and $F = 0.25R$.

Perpendicular to the plane: $R = 4g\cos30° + P\sin30°$ **[M1 A1]**

Parallel to the plane: $P\cos30° = 4g\sin30° + F$ **[M1 A1]**

With $F = 0.25R$: $P\cos30° = 4g\sin30° + 0.25(4g\cos30° + P\sin30°)$
$$P(\cos30° - 0.25\sin30°) = 4g(\sin30° + 0.25\cos30°)$$
$$P = \frac{39.2 \times 0.71650\ldots}{0.74102\ldots} = 37.90\ldots \quad\textbf{[dM1]}$$
**$P = 37.9$** **[A1]**.

(b) With $P$ removed, the weight component down the plane is $4g\sin30° = 19.6$ N and the maximum friction is $0.25 \times 4g\cos30° = 8.49$ N. Since $19.6 > 8.49$ the particle slides down, with $a = g(\sin30° - 0.25\cos30°) = 2.778\ldots$, **$2.78\ \text{m s}^{-2}$** **[M1 A1]**.
:::

## Common mistakes

:::warning
- Taking $R = mg\cos\alpha$ when another force (a string at an angle, a horizontal push) also has a component perpendicular to the plane.
- Putting friction in the wrong direction. Ask "which way would it move without friction?" and put friction the other way. On a "least force" problem friction acts up the slope; on a "greatest force" problem it acts down the slope.
- Using $F = \mu R$ when the particle is at rest and not on the point of moving. Then $F$ is just whatever balances the other forces.
- Assuming a particle that stops on a slope slides back: compare $\tan\alpha$ with $\mu$ (or $mg\sin\alpha$ with $\mu mg\cos\alpha$) first.
- Rounding $\mu$ or $R$ early, which can change the third significant figure of a later answer.
:::

## Practice questions

:::exercise (4 marks)
A block of mass $5$ kg rests on rough horizontal ground. The coefficient of friction between the block and the ground is $0.4$. A horizontal force of $15$ N is applied to the block.

(a) Show that the block does not move, and state the magnitude of the friction force. (3)

(b) Find the least horizontal force that would make the block move. (1)

::solution
(a) $R = 5g = 49$ N. Maximum friction $= 0.4 \times 49 = 19.6$ N. Since $15 < 19.6$, friction can balance the applied force, so the block does not move, and the friction force is **$15$ N**.

(b) **$19.6$ N** (any force greater than this moves the block).

**Mark scheme**

- (a) M1: $R = 5g$
- (a) M1: $F_{\max} = 0.4R = 19.6$ and compares with $15$
- (a) A1: does not move; friction $= 15$ N
- (b) B1: $19.6$ N
:::

:::exercise (5 marks)
A particle of mass $2$ kg is released from rest on a rough plane inclined at $25°$ to the horizontal. The coefficient of friction between the particle and the plane is $0.3$. The particle slides down a line of greatest slope.

(a) Find the acceleration of the particle. (4)

(b) Find the speed of the particle after it has slid $2$ m. (1)

::solution
(a) $R = 2g\cos25°$. Friction (up the plane) $= 0.3 \times 2g\cos25°$.
Down the plane: $2g\sin25° - 0.3(2g\cos25°) = 2a$, so $a = 9.8(\sin25° - 0.3\cos25°) = 1.477\ldots$, **$1.48\ \text{m s}^{-2}$**.
(It does slide, since $\tan25° = 0.466 > 0.3$.)

(b) $v^2 = 2(1.477\ldots)(2) = 5.908\ldots$, **$v = 2.43\ \text{m s}^{-1}$**.

**Mark scheme**

- (a) B1: $R = 2g\cos25°$
- (a) M1: $F = ma$ down the plane with weight component and friction ($F = 0.3R$)
- (a) A1: correct equation
- (a) A1: $1.48\ \text{m s}^{-2}$
- (b) B1ft: $2.43\ \text{m s}^{-1}$
:::

:::exercise (5 marks)
A small object rests on a rough plane inclined at an angle $\alpha$ to the horizontal. The coefficient of friction between the object and the plane is $\mu$. No forces act on the object other than its weight, the normal reaction and friction.

(a) Given that the object is on the point of slipping down the plane, show that $\mu = \tan\alpha$. (3)

(b) The object is on the point of slipping when $\alpha = 18°$. Find $\mu$. (1)

(c) The plane is lowered so that $\alpha = 15°$. State, with a reason, whether the object remains at rest. (1)

::solution
(a) Perpendicular: $R = mg\cos\alpha$. Parallel: $F = mg\sin\alpha$. On the point of slipping, $F = \mu R$:
$$\mu mg\cos\alpha = mg\sin\alpha \;\Rightarrow\; \mu = \frac{\sin\alpha}{\cos\alpha} = \tan\alpha.$$

(b) $\mu = \tan18° = 0.3249\ldots$, **$0.325$**.

(c) At $15°$, the friction needed is $mg\sin15°$, and $\dfrac{mg\sin15°}{mg\cos15°} = \tan15° = 0.268 < 0.325$, so the friction needed is less than $\mu R$: **the object remains at rest**.

**Mark scheme**

- (a) M1: resolves perpendicular and parallel to the plane
- (a) M1: uses $F = \mu R$
- (a) A1: obtains $\mu = \tan\alpha$ convincingly (given answer)
- (b) B1: $0.325$
- (c) B1: remains at rest, with reason $\tan15° < \mu$ (or equivalent)
:::

:::exercise (6 marks)
A puck is struck so that it slides across a rough horizontal sheet of ice with initial speed $6\ \text{m s}^{-1}$. It comes to rest after sliding $9$ m in a straight line. The puck is modelled as a particle, and the only horizontal force on it is friction.

(a) Find the deceleration of the puck. (2)

(b) Find the coefficient of friction between the puck and the ice. (3)

(c) State one way in which the model used here might be unrealistic. (1)

::solution
(a) $0 = 6^2 + 2a(9)$, so $a = -2$; deceleration **$2\ \text{m s}^{-2}$**.

(b) $R = mg$; friction $= \mu mg$. Newton's second law: $\mu mg = m \times 2$, so $\mu = \dfrac{2}{9.8} = 0.2040\ldots$, **$\mu = 0.204$**.

(c) For example: air resistance is ignored; the friction may not be constant (the ice may not be uniformly rough); the puck may spin.

**Mark scheme**

- (a) M1: $v^2 = u^2 + 2as$ with $u = 6$, $v = 0$, $s = 9$
- (a) A1: $2\ \text{m s}^{-2}$
- (b) M1: $R = mg$ and $F = \mu R$
- (b) M1: $F = ma$ horizontally with their deceleration
- (b) A1: $0.204$
- (c) B1: one sensible criticism
:::

:::exercise (7 marks)
A parcel of mass $3$ kg is pushed up a line of greatest slope of a rough ramp inclined at $20°$ to the horizontal by a force of $30$ N acting parallel to the ramp. The coefficient of friction between the parcel and the ramp is $0.4$.

(a) Find the normal reaction on the parcel. (1)

(b) Find the acceleration of the parcel. (4)

(c) When the parcel is moving at $5\ \text{m s}^{-1}$ the pushing force is removed. Find the further distance the parcel moves up the ramp. (2)

::solution
(a) $R = 3g\cos20° = 27.62\ldots$, **$27.6$ N**.

(b) Friction (down the ramp) $= 0.4 \times 27.62\ldots = 11.05\ldots$ N. Weight component down the ramp $= 3g\sin20° = 10.05\ldots$ N.
$30 - 10.05\ldots - 11.05\ldots = 3a$, so $a = 2.964\ldots$, **$2.96\ \text{m s}^{-2}$**.

(c) Without the push, both the weight component and friction act down the ramp: deceleration $= g(\sin20° + 0.4\cos20°) = 7.035\ldots\ \text{m s}^{-2}$.
$0 = 25 - 2(7.035\ldots)s$, so $s = 1.776\ldots$, **$1.78$ m**.
(It then stays at rest, since $\tan20° = 0.364 < 0.4$, though this is not asked.)

**Mark scheme**

- (a) B1: $27.6$ N
- (b) M1: $F = ma$ along the ramp with four terms (push, weight component, friction, $ma$)
- (b) A1: friction $= 0.4 \times 3g\cos20°$ ($11.1$ N)
- (b) A1: correct equation
- (b) A1: $2.96\ \text{m s}^{-2}$
- (c) M1: new deceleration (weight component plus friction) and $v^2 = u^2 + 2as$
- (c) A1: $1.78$ m
:::

:::exercise (8 marks)
A sledge of mass $20$ kg is pulled across rough horizontal snow by a light rope inclined at $25°$ above the horizontal. When the tension in the rope is $60$ N the sledge moves at constant speed.

(a) Find the normal reaction between the sledge and the snow. (2)

(b) Find the coefficient of friction between the sledge and the snow. (3)

(c) The tension is increased to $80$ N, with the rope at the same angle. Find the acceleration of the sledge. (3)

::solution
(a) Vertically: $R + 60\sin25° = 20g$, so $R = 196 - 25.35\ldots = 170.64\ldots$, **$171$ N**.

(b) Constant speed, so horizontal forces balance and friction is limiting (the sledge is moving): $60\cos25° = \mu R$, so $\mu = \dfrac{54.37\ldots}{170.64\ldots} = 0.3186\ldots$, **$\mu = 0.319$**.

(c) New $R = 196 - 80\sin25° = 162.19\ldots$ N; friction $= 0.3186\ldots \times 162.19\ldots = 51.68\ldots$ N.
$80\cos25° - 51.68\ldots = 20a$, so $a = \dfrac{72.50\ldots - 51.68\ldots}{20} = 1.040\ldots$, **$1.04\ \text{m s}^{-2}$**.

**Mark scheme**

- (a) M1: resolves vertically with three terms
- (a) A1: $171$ N
- (b) M1: resolves horizontally, $60\cos25° = F$
- (b) M1: uses $F = \mu R$ with their $R$
- (b) A1: $0.319$
- (c) M1: new value of $R$ with $80\sin25°$
- (c) M1: $F = ma$ horizontally with $F = \mu R$
- (c) A1: $1.04\ \text{m s}^{-2}$
:::

:::exercise (8 marks)
A block of mass $2$ kg is projected with speed $7\ \text{m s}^{-1}$ up a line of greatest slope of a rough plane inclined at an angle $\alpha$ to the horizontal, where $\tan\alpha = \tfrac{5}{12}$. The coefficient of friction between the block and the plane is $0.5$.

(a) Find the deceleration of the block. (4)

(b) Find the distance the block moves up the plane before coming to rest. (2)

(c) Show that the block remains at rest after it stops. (2)

::solution
$\sin\alpha = \tfrac{5}{13}$, $\cos\alpha = \tfrac{12}{13}$.

(a) $R = 2g \times \tfrac{12}{13}$. Moving up, friction and the weight component both act down the plane:
$-2g\left(\tfrac{5}{13}\right) - 0.5 \times 2g\left(\tfrac{12}{13}\right) = 2a$, so $a = -\tfrac{11}{13}g = -8.292\ldots$; deceleration **$8.29\ \text{m s}^{-2}$**.

(b) $0 = 49 - 2(8.292\ldots)s$, so $s = 2.954\ldots$, **$2.95$ m**.

(c) At rest, the weight component down the plane is $2g \times \tfrac{5}{13} = 7.54$ N; the maximum friction is $0.5 \times 2g \times \tfrac{12}{13} = 9.05$ N. Since $7.54 < 9.05$, friction can hold the block, so **it remains at rest**. (Equivalently $\tan\alpha = 0.417 < 0.5$.)

**Mark scheme**

- (a) B1: $R = 2g\cos\alpha$ (with $\cos\alpha = \tfrac{12}{13}$)
- (a) M1: $F = ma$ along the plane with weight component and friction in the same direction
- (a) A1: correct equation
- (a) A1: $8.29\ \text{m s}^{-2}$
- (b) M1: $v^2 = u^2 + 2as$ with $u = 7$, $v = 0$
- (b) A1: $2.95$ m
- (c) M1: compares $2g\sin\alpha$ with $\mu \times 2g\cos\alpha$ (or $\tan\alpha$ with $\mu$)
- (c) A1: correct values and conclusion
:::

:::exercise (9 marks)
A crate of mass $6$ kg rests on a rough plane inclined at $30°$ to the horizontal. The coefficient of friction between the crate and the plane is $0.3$. A light rope is attached to the crate and pulled with tension $T$ newtons. The rope lies in the vertical plane containing a line of greatest slope and is inclined at $15°$ **above** the line of greatest slope, pulling up the plane.

(a) Given that the crate is on the point of moving up the plane, find $T$. (5)

(b) The tension is increased to $60$ N, with the rope at the same angle. Find the acceleration of the crate. (4)

::solution
(a) On the point of moving up, so friction acts **down** the plane and $F = 0.3R$.
Perpendicular: $R + T\sin15° = 6g\cos30°$, so $R = 6g\cos30° - T\sin15°$.
Parallel: $T\cos15° = 6g\sin30° + 0.3R$.
Substituting: $T\cos15° = 6g\sin30° + 0.3(6g\cos30° - T\sin15°)$
$$T(\cos15° + 0.3\sin15°) = 58.8(\sin30° + 0.3\cos30°)$$
$$T = \frac{58.8 \times 0.7598\ldots}{1.0435\ldots} = 42.81\ldots$$
**$T = 42.8$**.

(b) $R = 6g\cos30° - 60\sin15° = 50.92\ldots - 15.52\ldots = 35.39\ldots$ N ($> 0$, so the crate stays on the plane). Friction $= 0.3R = 10.61\ldots$ N, down the plane.
$60\cos15° - 6g\sin30° - 10.61\ldots = 6a$, so $57.95\ldots - 29.4 - 10.61\ldots = 6a$ and $a = 2.989\ldots$, **$2.99\ \text{m s}^{-2}$**.

**Mark scheme**

- (a) M1: resolves perpendicular to the plane with $T\sin15°$ included
- (a) M1: resolves parallel to the plane with $T\cos15°$, weight component and friction down the plane
- (a) M1: uses $F = 0.3R$ and substitutes
- (a) A1: both equations correct
- (a) A1: $T = 42.8$
- (b) M1: new $R$ with $60\sin15°$
- (b) M1: $F = ma$ along the plane with $F = 0.3R$
- (b) A1: correct equation
- (b) A1: $2.99\ \text{m s}^{-2}$
:::

:::exercise (9 marks)
A particle $A$ of mass $4$ kg lies on a rough horizontal table. The coefficient of friction between $A$ and the table is $0.25$. $A$ is attached to a light inextensible string which passes over a small smooth pulley at the edge of the table, $2$ m from $A$, and carries a particle $B$ of mass $3$ kg hanging freely, $0.7$ m above the floor. The string between $A$ and the pulley is horizontal. The system is released from rest with the string taut.

(a) Find the acceleration of the system. (4)

(b) Find the tension in the string. (1)

$B$ hits the floor and does not rebound.

(c) Determine whether $A$ reaches the pulley. If it does not, find how far from the pulley it comes to rest. (4)

::solution
(a) $R = 4g = 39.2$ N, so friction on $A$ $= 0.25 \times 39.2 = 9.8$ N (it moves, since $3g = 29.4 > 9.8$).
$A$: $T - 9.8 = 4a$. $\quad B$: $3g - T = 3a$. Adding: $29.4 - 9.8 = 7a$, so **$a = 2.8\ \text{m s}^{-2}$**.

(b) $T = 3(9.8 - 2.8) = \boldsymbol{21}\ \textbf{N}$.

(c) When $B$ lands, $A$ has moved $0.7$ m and $v^2 = 2(2.8)(0.7) = 3.92$.
The string is slack; only friction acts on $A$ horizontally: deceleration $= 0.25g = 2.45\ \text{m s}^{-2}$.
Further distance: $0 = 3.92 - 2(2.45)s$, so $s = 0.8$ m.
Total distance moved by $A$ $= 0.7 + 0.8 = 1.5$ m $< 2$ m, so **$A$ does not reach the pulley**; it stops **$0.5$ m** from the pulley.

**Mark scheme**

- (a) M1: friction $= 0.25 \times 4g$
- (a) M1: $F = ma$ for both particles (or the whole system)
- (a) A1: both equations correct
- (a) A1: $2.8\ \text{m s}^{-2}$
- (b) B1: $21$ N
- (c) M1: speed (or $v^2$) of $A$ when $B$ lands
- (c) M1: deceleration of $A$ with only friction acting
- (c) M1: $v^2 = u^2 + 2as$ to find the further distance $0.8$ m
- (c) A1: does not reach; $0.5$ m from the pulley
:::

:::exercise (11 marks)
A rough plane is inclined at an angle $\alpha$ to the horizontal, where $\tan\alpha = \tfrac34$. A particle $A$ of mass $2$ kg lies on the plane and is attached to a light inextensible string. The string runs up a line of greatest slope, parallel to the plane, passes over a small smooth pulley fixed at the top of the plane, and carries a particle $B$ of mass $3$ kg hanging freely, vertically below the pulley. The coefficient of friction between $A$ and the plane is $0.25$. The system is released from rest with the string taut.

(a) Show that $A$ moves up the plane. (2)

(b) Find the acceleration of the system. (4)

(c) Find the tension in the string. (2)

(d) Find the magnitude of the force exerted by the string on the pulley. (3)

::solution
$\sin\alpha = 0.6$, $\cos\alpha = 0.8$. For $A$: $R = 2g\cos\alpha = 15.68$ N, so the maximum friction is $0.25 \times 15.68 = 3.92$ N.

(a) For $A$ to move up, $B$'s weight must exceed the component of $A$'s weight down the plane plus the maximum friction: $3g = 29.4$ N against $2g\sin\alpha + 3.92 = 11.76 + 3.92 = 15.68$ N. Since $29.4 > 15.68$, $A$ moves up the plane. (Motion of $A$ down the plane is impossible: that would need $B$ to rise, but even with no friction $2g\sin\alpha = 11.76 < 29.4$.)

(b) $A$: $T - 2g(0.6) - 3.92 = 2a$. $\quad B$: $3g - T = 3a$.
Adding: $29.4 - 15.68 = 5a$, so $a = 2.744$, **$2.74\ \text{m s}^{-2}$**.

(c) $T = 3(9.8 - 2.744) = 21.168$, **$21.2$ N**.

(d) At the pulley, one part of the string runs down the plane (at $\alpha$ below the horizontal) and the other hangs vertically. The angle between them is $90° - \alpha = 53.13°$.
Resultant $= 2T\cos\left(\dfrac{90° - \alpha}{2}\right) = 2(21.168)\cos26.57° = 37.86\ldots$, **$37.9$ N**.
(Equivalently, by components: $T\sqrt{\cos^2\alpha + (1 + \sin\alpha)^2} = T\sqrt{3.2}$.)

**Mark scheme**

- (a) M1: compares $3g$ with $2g\sin\alpha + \mu \times 2g\cos\alpha$
- (a) A1: $29.4 > 15.68$ with conclusion
- (b) M1: $F = ma$ for $A$ with four terms
- (b) M1: $F = ma$ for $B$
- (b) A1: both equations correct
- (b) A1: $2.74\ \text{m s}^{-2}$
- (c) M1: substitutes their $a$
- (c) A1: $21.2$ N
- (d) M1: identifies the angle $90° - \alpha$ between the strings (or resolves both tensions into components)
- (d) M1: combines correctly, e.g. $2T\cos\tfrac12(90° - \alpha)$
- (d) A1: $37.9$ N
:::

:::exercise (12 marks)
A particle of mass $5$ kg is held in equilibrium on a rough plane inclined at $40°$ to the horizontal by a horizontal force of magnitude $P$ newtons. The force acts in the vertical plane containing a line of greatest slope and pushes towards the plane. The coefficient of friction between the particle and the plane is $0.3$.

(a) Find the least value of $P$ for which the particle does not slide down the plane. (5)

(b) Find the greatest value of $P$ for which the particle does not slide up the plane. (5)

(c) Given that $P = 50$, find the magnitude and direction of the friction force acting on the particle. (2)

::solution
Weight $= 5g = 49$ N. $\sin40° = 0.6427\ldots$, $\cos40° = 0.7660\ldots$.

(a) On the point of sliding **down**, so friction acts **up** the plane, $F = 0.3R$.
Perpendicular: $R = 49\cos40° + P\sin40°$.
Parallel: $P\cos40° + 0.3R = 49\sin40°$.
$$P(\cos40° + 0.3\sin40°) = 49(\sin40° - 0.3\cos40°) \;\Rightarrow\; P = \frac{49 \times 0.4129\ldots}{0.9588\ldots} = 21.10\ldots$$
Least value **$P = 21.1$**.

(b) On the point of sliding **up**, so friction acts **down** the plane.
Parallel: $P\cos40° = 49\sin40° + 0.3R$, with the same $R$:
$$P(\cos40° - 0.3\sin40°) = 49(\sin40° + 0.3\cos40°) \;\Rightarrow\; P = \frac{49 \times 0.8726\ldots}{0.5732\ldots} = 74.59\ldots$$
Greatest value **$P = 74.6$**.

(c) With $P = 50$: component up the plane $= 50\cos40° = 38.30$ N; weight component down the plane $= 49\sin40° = 31.50$ N.
Friction must balance the difference: **$6.81$ N acting down the plane**.
(Check: $R = 49\cos40° + 50\sin40° = 69.7$ N, so $\mu R = 20.9$ N $> 6.81$ N ✓.)

**Mark scheme**

- (a) M1: resolves perpendicular to the plane, including $P\sin40°$
- (a) M1: resolves parallel with friction up the plane
- (a) M1: uses $F = 0.3R$ and substitutes
- (a) A1: correct equation in $P$
- (a) A1: $21.1$
- (b) M1: resolves parallel with friction down the plane
- (b) M1: uses $F = 0.3R$ with the correct $R$
- (b) dM1: solves for $P$
- (b) A1: correct equation in $P$
- (b) A1: $74.6$
- (c) M1: resolves parallel to the plane with $P = 50$ and unknown friction
- (c) A1: $6.81$ N down the plane
:::

:::exercise (12 marks)
A particle $A$ of mass $4$ kg lies on a rough plane inclined at $30°$ to the horizontal. The coefficient of friction between $A$ and the plane is $0.2$. $A$ is attached to a light inextensible string which runs up a line of greatest slope, parallel to the plane, passes over a small smooth pulley at the top of the plane, and carries a particle $B$ of mass $5$ kg hanging freely, $1.5$ m above horizontal ground. The system is released from rest with the string taut. $A$ does not reach the pulley in the motion described.

(a) Find the acceleration of the system. (5)

(b) Find the speed of $B$ just before it hits the ground. (2)

$B$ does not rebound.

(c) Find the further distance $A$ moves up the plane before coming to instantaneous rest. (3)

(d) Determine whether $A$ then remains at rest or slides back down the plane. (2)

::solution
(a) $R = 4g\cos30° = 33.94\ldots$ N, so friction on $A$ $= 0.2R = 6.789\ldots$ N, acting down the plane (since $B$'s weight, $49$ N, exceeds $4g\sin30° + 6.79 = 26.39$ N, $A$ moves up).
$A$: $T - 4g\sin30° - 0.2R = 4a$. $\quad B$: $5g - T = 5a$.
Adding: $49 - 19.6 - 6.789\ldots = 9a$, so $a = 2.512\ldots$, **$2.51\ \text{m s}^{-2}$**.

(b) $v^2 = 2(2.512\ldots)(1.5) = 7.536\ldots$, so $v = 2.745\ldots$, **$2.75\ \text{m s}^{-1}$**.

(c) The string is now slack. Moving up, $A$ decelerates at $g(\sin30° + 0.2\cos30°) = 6.597\ldots\ \text{m s}^{-2}$.
$0 = 7.536\ldots - 2(6.597\ldots)s$, so $s = 0.5711\ldots$, **$0.571$ m**.

(d) At rest, the weight component down the plane is $4g\sin30° = 19.6$ N; the maximum friction is $0.2 \times 4g\cos30° = 6.79$ N. Since $19.6 > 6.79$ (equivalently $\tan30° = 0.577 > 0.2$), **$A$ slides back down the plane**.

**Mark scheme**

- (a) B1: $R = 4g\cos30°$ and friction $0.2R$
- (a) M1: $F = ma$ for $A$ with four terms
- (a) M1: $F = ma$ for $B$
- (a) A1: both equations correct
- (a) A1: $2.51\ \text{m s}^{-2}$
- (b) M1: $v^2 = 2as$ with $s = 1.5$
- (b) A1: $2.75\ \text{m s}^{-1}$
- (c) M1: new deceleration with weight component and friction both down the plane (no tension)
- (c) A1: $6.60\ \text{m s}^{-2}$
- (c) A1: $0.571$ m
- (d) M1: compares $4g\sin30°$ with $0.2 \times 4g\cos30°$ (or $\tan30°$ with $0.2$)
- (d) A1: slides back down, with correct values
:::

</div>
