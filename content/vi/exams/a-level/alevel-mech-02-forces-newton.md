---
title: A-level Cơ học 2: lực và định luật Newton
description: "Gói luyện A-level, phân tích lực, cân bằng, vật nối nhau: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Hình vẽ lực là một nửa lời giải. Bạn vẽ riêng cho từng vật rồi mới viết phương trình.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Resolving forces, particles in equilibrium (including Lami's theorem as an option), Newton's second law in one and two dimensions, and connected particles: lifts, cars towing trailers, and pulleys, including a particle on a smooth table.

Take $g = 9.8\ \text{m s}^{-2}$ throughout and give answers to 3 significant figures unless a question says otherwise. Friction on rough surfaces is covered in Mechanics 03; every surface in this pack is smooth unless stated.

## Key ideas

**Common forces**

| Force | Acts | Notes |
|---|---|---|
| Weight $W = mg$ | vertically downwards | mass in kg, weight in N |
| Normal reaction $R$ | perpendicular to a surface, away from it | becomes $0$ if the object leaves the surface |
| Tension $T$ | along a string, away from the object | a string can only pull |
| Thrust | along a rod or towbar, towards the object | a rod can push (thrust) or pull (tension) |
| Resistance / driving force | along the direction of motion | resistances oppose motion |

**Resolving**

A force $F$ at angle $\theta$ to a direction has component $F\cos\theta$ along that direction and $F\sin\theta$ perpendicular to it. Resolve in two perpendicular directions chosen to make the algebra simple (usually horizontal/vertical, or along the motion).

**Equilibrium**

- A particle is in equilibrium when the resultant force is zero: the components in each of two perpendicular directions sum to zero.
- For forces given as vectors, $\sum \mathbf{F} = \mathbf{0}$ means the $\mathbf{i}$ and $\mathbf{j}$ components each sum to zero.
- **Lami's theorem** (optional): for three forces $P, Q, R$ in equilibrium, each divided by the sine of the angle between the other two is the same:
$$\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}.$$

**Newton's laws**

1. A particle stays at rest or moves with constant velocity unless a resultant force acts.
2. $\mathbf{F} = m\mathbf{a}$: resultant force $=$ mass $\times$ acceleration (in the direction of the acceleration).
3. If $A$ exerts a force on $B$, then $B$ exerts an equal and opposite force on $A$.

**Connected particles: standard method**

- Draw a force diagram for each particle. Mark the direction of acceleration.
- Write $F = ma$ for each particle separately. You may also write it for the whole system (internal tensions cancel) when all parts have the same acceleration in the same direction (e.g. car and trailer, lift and passenger).
- **Lift**: for a person of mass $m$ in a lift accelerating upwards at $a$, the floor's reaction is $R = m(g + a)$; downwards at $a$, $R = m(g - a)$.
- **Pulleys**: with a light inextensible string over a smooth pulley, the tension is the same on both sides and both particles have the same magnitude of acceleration.
- **Force on a pulley**: the two string tensions act on the pulley; add them as vectors. If the string turns through a right angle, the force is $T\sqrt2$ along the bisector; if the strings hang vertically, it is $2T$.
- When a string becomes slack (for example when a hanging particle hits the floor), its tension becomes zero and the motion of each particle must be reconsidered.

**Modelling assumptions and what they mean**

| Assumption | Consequence |
|---|---|
| particle | size ignored; all forces act at one point; no rotation |
| light string / rod | its mass is ignored; tension is the same along it |
| inextensible string | connected particles have the same speed and acceleration |
| smooth pulley / surface | no friction; tension same on both sides of the pulley |
| no air resistance | only the forces listed act |

## Worked examples

:::example
A particle $P$ of mass $2$ kg hangs in equilibrium, supported by two light inextensible strings $AP$ and $BP$. The points $A$ and $B$ are fixed, with $A$ to the left of $P$ and $B$ to the right. String $AP$ makes an angle of $30°$ with the horizontal and string $BP$ makes an angle of $50°$ with the horizontal; both strings slope upwards from $P$.

Find the tension in each string. (7)

**Solution**

Let $T_A$ and $T_B$ be the tensions in $AP$ and $BP$. The weight is $2g = 19.6$ N.

Resolving horizontally: $T_A\cos30° = T_B\cos50°$ **[M1 A1]**

Resolving vertically: $T_A\sin30° + T_B\sin50° = 19.6$ **[M1 A1]**

From the first equation, $T_B = \dfrac{T_A\cos30°}{\cos50°} = 1.3473T_A$. Substituting:
$$T_A(0.5 + 1.3473 \times 0.76604) = 19.6 \;\Rightarrow\; 1.5321T_A = 19.6 \quad\textbf{[dM1]}$$

**$T_A = 12.8$ N** **[A1]**, **$T_B = 17.2$ N** **[A1]**.

*Check with Lami's theorem:* the angle between $T_B$ and the weight is $90° + 50° = 140°$, between $T_A$ and the weight $90° + 30° = 120°$, and between the strings $180° - 30° - 50° = 100°$. So $T_A = \dfrac{19.6\sin140°}{\sin100°} = 12.79$ and $T_B = \dfrac{19.6\sin120°}{\sin100°} = 17.24$ ✓.
:::

:::example
A car of mass $1200$ kg tows a trailer of mass $400$ kg along a straight horizontal road using a light rigid towbar, which is horizontal. The resistances to motion are $300$ N on the car and $140$ N on the trailer. The engine produces a constant driving force of $2600$ N.

(a) Find the acceleration of the car and trailer. (2)

(b) Find the tension in the towbar. (2)

Later, the engine is switched off and the driver applies the brakes, giving a braking force of $1500$ N on the car only. The resistances are unchanged.

(c) Find the deceleration of the car and trailer. (2)

(d) Find the magnitude of the force in the towbar, and state whether it is a tension or a thrust. (3)

**Solution**

(a) Whole system: $2600 - 300 - 140 = 1600a$ **[M1]**, so **$a = 1.35\ \text{m s}^{-2}$** **[A1]**.

(b) Trailer: $T - 140 = 400 \times 1.35$ **[M1]**, so **$T = 680$ N** **[A1]**.

(c) Whole system, taking the direction of motion as positive: $-1500 - 300 - 140 = 1600a$ **[M1]**, $a = -1.2125$, so the deceleration is **$1.21\ \text{m s}^{-2}$** **[A1]**.

(d) Let the towbar exert a force $F$ on the trailer **backwards** (a thrust). Trailer: $-F - 140 = 400 \times (-1.2125)$ **[M1 A1]**, so $F = 485 - 140 = 345$. Since $F > 0$, the towbar pushes backwards on the trailer: a **thrust of $345$ N** **[A1]**.

(Interpretation: resistance alone would slow the trailer at only $0.35\ \text{m s}^{-2}$, so the car, braking harder, has to push back on the trailer.)
:::

:::example
A particle $A$ of mass $3$ kg rests on a smooth horizontal table. It is attached to one end of a light inextensible string, which passes over a small smooth pulley fixed at the edge of the table. The other end of the string is attached to a particle $B$ of mass $2$ kg, which hangs freely, vertically below the pulley, $0.8$ m above the floor. The part of the string between $A$ and the pulley is horizontal and perpendicular to the edge of the table. The system is released from rest with the string taut. $A$ does not reach the pulley before $B$ hits the floor.

(a) Find the acceleration of the system and the tension in the string. (4)

(b) Find the speed of $B$ as it hits the floor. (2)

(c) Find the magnitude and direction of the force exerted by the string on the pulley while the particles are moving. (3)

**Solution**

(a) $A$ (horizontal): $T = 3a$ **[M1]**. $B$ (vertical, downwards positive): $2g - T = 2a$ **[A1]** (both equations).
Adding: $2g = 5a$, so **$a = 3.92\ \text{m s}^{-2}$** **[A1]**, and **$T = 11.8$ N** ($11.76$) **[A1]**.

(b) $v^2 = 0 + 2(3.92)(0.8) = 6.272$ **[M1]**, **$v = 2.50\ \text{m s}^{-1}$** **[A1]**.

(c) The string pulls the pulley horizontally (towards $A$) with $T$ and vertically downwards with $T$. **[M1]**
Resultant $= \sqrt{T^2 + T^2} = T\sqrt2 = 16.63$, so **$16.6$ N** **[A1]**, acting at **$45°$ below the horizontal**, towards the side of $A$ **[A1]**.
:::

## Common mistakes

:::warning
- Writing $F = ma$ with the weight in kg instead of newtons, or forgetting that the mass on the right is the mass of the whole system when you use the whole-system equation.
- Swapping $\sin$ and $\cos$ when resolving. The component **adjacent** to the angle uses $\cos$.
- Using the whole-system method when the parts do not move together in a straight line (e.g. over a pulley) without thinking: treat each particle separately instead.
- Forgetting that a lift accelerating upwards (or moving downwards and slowing down) needs $R > mg$.
- Assuming a string stays taut after a particle lands: once the string is slack, the tension is zero and the other particle moves under its remaining forces.
:::

## Practice questions

:::exercise (4 marks)
A particle of mass $0.5$ kg is acted on by two forces, $\mathbf{F}_1 = (3\mathbf{i} - 2\mathbf{j})$ N and $\mathbf{F}_2 = (-\mathbf{i} + 5\mathbf{j})$ N, where $\mathbf{i}$ and $\mathbf{j}$ are perpendicular horizontal unit vectors. No other forces act in the horizontal plane.

(a) Find the resultant force on the particle. (1)

(b) Find the magnitude of the acceleration of the particle. (2)

(c) Find the angle between the acceleration and the vector $\mathbf{i}$. (1)

::solution
(a) $\mathbf{R} = \mathbf{F}_1 + \mathbf{F}_2 = \boldsymbol{(2\mathbf{i} + 3\mathbf{j})}\ \textbf{N}$.

(b) $\lvert\mathbf{R}\rvert = \sqrt{2^2 + 3^2} = \sqrt{13}$, so $a = \dfrac{\sqrt{13}}{0.5} = 7.211\ldots$, **$7.21\ \text{m s}^{-2}$**.

(c) $\tan\theta = \dfrac32$, **$\theta = 56.3°$**.

**Mark scheme**

- (a) B1: $2\mathbf{i} + 3\mathbf{j}$
- (b) M1: magnitude of resultant divided by $0.5$ (or $\mathbf{a} = 4\mathbf{i} + 6\mathbf{j}$ then magnitude)
- (b) A1: $7.21\ \text{m s}^{-2}$
- (c) B1: $56.3°$
:::

:::exercise (5 marks)
A passenger of mass $75$ kg stands in a lift of mass $500$ kg. The lift is raised by a vertical cable and is accelerating upwards at $0.6\ \text{m s}^{-2}$.

(a) Find the tension in the cable. (2)

(b) Find the magnitude of the force exerted on the passenger by the floor of the lift. (2)

(c) The lift is later moving **downwards** and slowing down at $0.6\ \text{m s}^{-2}$. State, with a reason, whether the force exerted by the floor on the passenger is now greater than, less than or equal to your answer to (b). (1)

::solution
(a) Lift and passenger together, mass $575$ kg: $T - 575g = 575 \times 0.6$, so $T = 575 \times 10.4 = \boldsymbol{5980}\ \textbf{N}$.

(b) Passenger: $R - 75g = 75 \times 0.6$, so $R = 75 \times 10.4 = \boldsymbol{780}\ \textbf{N}$.

(c) Moving downwards and slowing down means the acceleration is $0.6\ \text{m s}^{-2}$ **upwards**, the same as in (b). So the force is **equal** ($780$ N).

**Mark scheme**

- (a) M1: $F = ma$ for the whole system with three terms ($T$, $575g$, $575 \times 0.6$)
- (a) A1: $5980$ N
- (b) M1: $F = ma$ for the passenger
- (b) A1: $780$ N
- (c) B1: "equal", with the reason that the acceleration is still upwards at $0.6\ \text{m s}^{-2}$
:::

:::exercise (6 marks)
A box of mass $8$ kg rests on a smooth horizontal floor. It is pulled by a light rope inclined at $30°$ above the horizontal. The tension in the rope is $40$ N.

(a) Find the acceleration of the box. (2)

(b) Find the normal reaction between the floor and the box. (2)

(c) Find the greatest tension in the rope, with the rope still at $30°$, for which the box remains in contact with the floor. (2)

::solution
(a) Horizontally: $40\cos30° = 8a$, so $a = 4.330\ldots$, **$4.33\ \text{m s}^{-2}$**.

(b) Vertically: $R + 40\sin30° = 8g$, so $R = 78.4 - 20 = \boldsymbol{58.4}\ \textbf{N}$.

(c) The box stays on the floor while $R \ge 0$: $T\sin30° \le 8g$, so $T \le \dfrac{78.4}{0.5} = 156.8$. Greatest tension **$157$ N**.

**Mark scheme**

- (a) M1: $40\cos30° = 8a$
- (a) A1: $4.33\ \text{m s}^{-2}$
- (b) M1: resolving vertically with three terms
- (b) A1: $58.4$ N
- (c) M1: sets $R = 0$ (or $T\sin30° = 8g$)
- (c) A1: $157$ N
:::

:::exercise (7 marks)
A particle of mass $1.5$ kg is attached to one end of a light string; the other end is fixed at a point $O$. A horizontal force of magnitude $P$ newtons acts on the particle, which hangs in equilibrium with the string making an angle of $25°$ with the downward vertical through $O$.

(a) Find the tension in the string. (3)

(b) Find the value of $P$. (2)

(c) The horizontal force is changed to $10$ N. Find the new angle between the string and the vertical when the particle is in equilibrium. (2)

::solution
(a) Vertically: $T\cos25° = 1.5g = 14.7$, so $T = \dfrac{14.7}{\cos25°} = 16.219\ldots$, **$16.2$ N**.

(b) Horizontally: $P = T\sin25° = 14.7\tan25° = 6.854\ldots$, **$6.85$ N**.

(c) $\tan\theta = \dfrac{10}{14.7}$, so **$\theta = 34.2°$**.

**Mark scheme**

- (a) M1: resolving vertically, $T\cos25°$ and weight
- (a) A1: $T\cos25° = 14.7$
- (a) A1: $16.2$ N
- (b) M1: resolving horizontally, $P = T\sin25°$
- (b) A1: $6.85$ N
- (c) M1: $\tan\theta = \dfrac{10}{14.7}$ (or two resolutions and division)
- (c) A1: $34.2°$
:::

:::exercise (7 marks)
A cyclist and bicycle have total mass $90$ kg. The cyclist rides along a straight horizontal road. The cyclist provides a constant driving force of $120$ N and the resistance to motion is a constant $30$ N.

(a) Find the acceleration of the cyclist. (2)

(b) The cyclist passes a point $A$ at $2\ \text{m s}^{-1}$. Find the speed $6$ s later. (1)

At this instant the cyclist stops pedalling. The resistance is still $30$ N.

(c) Find the further distance travelled before the cyclist comes to rest. (3)

(d) Explain why modelling the resistance as constant may be unrealistic. (1)

::solution
(a) $120 - 30 = 90a$, so **$a = 1\ \text{m s}^{-2}$**.

(b) $v = 2 + 1 \times 6 = \boldsymbol{8\ \text{m s}^{-1}}$.

(c) $-30 = 90a$, so $a = -\tfrac13$. Then $0 = 8^2 + 2\left(-\tfrac13\right)s$, so $s = \dfrac{64 \times 3}{2} = \boldsymbol{96}\ \textbf{m}$.

(d) Air resistance increases with speed, so the resistance is unlikely to be constant (it will be smaller at low speeds). Any sensible reason.

**Mark scheme**

- (a) M1: $120 - 30 = 90a$
- (a) A1: $1\ \text{m s}^{-2}$
- (b) B1ft: $8\ \text{m s}^{-1}$ (follow through their $a$)
- (c) M1: $F = ma$ with $30$ N only, to find the deceleration
- (c) M1: $v^2 = u^2 + 2as$ with $v = 0$ and their deceleration
- (c) A1: $96$ m
- (d) B1: resistance (air resistance) depends on speed, or similar sensible comment
:::

:::exercise (8 marks)
Two particles $P$ and $Q$, of masses $4$ kg and $2.5$ kg, are attached to the ends of a light inextensible string which passes over a smooth fixed pulley. Both particles hang vertically, at the same height of $1.5$ m above the floor, with the string taut. The system is released from rest. In the motion considered, $Q$ does not reach the pulley.

(a) Find the acceleration of the particles. (4)

(b) Find the tension in the string. (2)

(c) Find the speed of $P$ as it hits the floor. (2)

::solution
$P$ ($4$ kg) moves down and $Q$ ($2.5$ kg) moves up, each with acceleration $a$.

(a) $P$: $4g - T = 4a$. $\quad Q$: $T - 2.5g = 2.5a$.
Adding: $1.5g = 6.5a$, so $a = \dfrac{14.7}{6.5} = 2.2615\ldots$, **$2.26\ \text{m s}^{-2}$**.

(b) $T = 2.5(g + a) = 2.5 \times 12.0615\ldots = 30.153\ldots$, **$30.2$ N**.

(c) $v^2 = 2(2.2615\ldots)(1.5) = 6.7846\ldots$, so **$v = 2.60\ \text{m s}^{-1}$**.

**Mark scheme**

- (a) M1: $F = ma$ for either particle (correct number of terms)
- (a) A1: correct equation for $P$
- (a) A1: correct equation for $Q$
- (a) A1: $2.26\ \text{m s}^{-2}$
- (b) M1: substitutes their $a$ into either equation
- (b) A1: $30.2$ N
- (c) M1: $v^2 = 2as$ with $s = 1.5$ and their $a$
- (c) A1: $2.60\ \text{m s}^{-1}$
:::

:::exercise (8 marks)
A particle $A$ of mass $5$ kg lies on a smooth horizontal table, $2$ m from a small smooth pulley fixed at the edge of the table. A light inextensible string attached to $A$ passes over the pulley and carries a particle $B$ of mass $3$ kg hanging freely, $1.2$ m above the floor. The string between $A$ and the pulley is horizontal. The system is released from rest with the string taut.

(a) Find the acceleration of the system. (3)

(b) Find the tension in the string. (1)

(c) Find the speed of $B$ as it reaches the floor. (2)

$B$ does not rebound.

(d) Find the time taken for $A$, after $B$ reaches the floor, to reach the pulley. (2)

::solution
(a) $A$: $T = 5a$. $\quad B$: $3g - T = 3a$. Adding: $3g = 8a$, so $a = 3.675$, **$3.68\ \text{m s}^{-2}$**.

(b) $T = 5 \times 3.675 = 18.375$, **$18.4$ N**.

(c) $v^2 = 2(3.675)(1.2) = 8.82$, so $v = 2.969\ldots$, **$2.97\ \text{m s}^{-1}$**.

(d) When $B$ lands, $A$ has moved $1.2$ m and is $0.8$ m from the pulley. The string is slack, so there is no horizontal force on $A$ (the table is smooth) and $A$ moves at constant speed $2.969\ldots\ \text{m s}^{-1}$.
$t = \dfrac{0.8}{2.969\ldots} = 0.2693\ldots$, **$0.269$ s**.

**Mark scheme**

- (a) M1: $F = ma$ for both particles (or the whole system, $3g = 8a$)
- (a) A1: both equations correct
- (a) A1: $3.68\ \text{m s}^{-2}$ (accept $3.675$)
- (b) B1: $18.4$ N
- (c) M1: $v^2 = 2as$ with $s = 1.2$
- (c) A1: $2.97\ \text{m s}^{-1}$
- (d) M1: uses constant speed over $0.8$ m (distance $\div$ speed)
- (d) A1: $0.269$ s
:::

:::exercise (8 marks)
A particle $P$ of weight $40$ N hangs in equilibrium from two light strings $PA$ and $PB$, where $A$ and $B$ are fixed points above $P$. String $PA$ makes an angle of $35°$ with the upward vertical through $P$, to the left; string $PB$ makes an angle of $55°$ with the upward vertical, to the right. (So the strings are perpendicular to each other.)

(a) Find the tension in each string. (5)

(b) String $PB$ is removed and replaced by a horizontal force of magnitude $Q$ newtons acting to the right, so that $P$ stays in equilibrium with $PA$ still at $35°$ to the vertical. Find $Q$ and the new tension in $PA$. (3)

::solution
(a) Let $T_A$, $T_B$ be the tensions.
Horizontally: $T_A\sin35° = T_B\sin55°$.
Vertically: $T_A\cos35° + T_B\cos55° = 40$.
Since $\sin55° = \cos35°$ and $\cos55° = \sin35°$, the first gives $T_B = T_A\tan35°$. Substituting:
$T_A(\cos35° + \tan35°\sin35°) = 40 \Rightarrow \dfrac{T_A}{\cos35°} = 40 \Rightarrow T_A = 40\cos35°$.
**$T_A = 32.8$ N**, **$T_B = 40\cos55° = 22.9$ N**.

*Alternative (Lami):* the angle between the strings is $90°$, between $PB$ and the weight $180° - 55° = 125°$, and between $PA$ and the weight $180° - 35° = 145°$. So $T_A = \dfrac{40\sin125°}{\sin90°} = 32.8$ N and $T_B = \dfrac{40\sin145°}{\sin90°} = 22.9$ N.

(b) Vertically: $T_A\cos35° = 40$, so $T_A = 48.83\ldots$, **$48.8$ N**.
Horizontally: $Q = T_A\sin35° = 40\tan35° = 28.008\ldots$, **$Q = 28.0$**.

**Mark scheme**

- (a) M1: resolves in two directions (or uses Lami's theorem with correct angles)
- (a) A1: correct horizontal equation (or first Lami ratio)
- (a) A1: correct vertical equation (or second Lami ratio)
- (a) A1: $T_A = 32.8$ N
- (a) A1: $T_B = 22.9$ N
- (b) M1: resolves vertically for $T_A$ and horizontally for $Q$
- (b) A1: $T_A = 48.8$ N
- (b) A1: $Q = 28.0$
:::

:::exercise (9 marks)
A car of mass $1400$ kg tows a trailer of mass $600$ kg along a straight horizontal road by means of a light horizontal towbar. The resistances to motion are $350$ N on the car and $150$ N on the trailer. The car and trailer are accelerating at $0.8\ \text{m s}^{-2}$.

(a) Find the driving force produced by the engine. (2)

(b) Find the tension in the towbar. (2)

When the speed is $15\ \text{m s}^{-1}$, the towbar breaks. The driving force and the resistances do not change.

(c) Find the acceleration of the car immediately after the towbar breaks. (2)

(d) Find the distance travelled by the trailer after the towbar breaks before it comes to rest. (3)

::solution
(a) Whole system: $D - 350 - 150 = 2000 \times 0.8$, so **$D = 2100$ N**.

(b) Trailer: $T - 150 = 600 \times 0.8$, so **$T = 630$ N**.

(c) Car alone: $2100 - 350 = 1400a$, so **$a = 1.25\ \text{m s}^{-2}$**.

(d) Trailer alone: $-150 = 600a$, $a = -0.25$. Then $0 = 15^2 + 2(-0.25)s$, so **$s = 450$ m**.

**Mark scheme**

- (a) M1: $F = ma$ for the whole system with all forces
- (a) A1: $2100$ N
- (b) M1: $F = ma$ for the trailer (or car) alone
- (b) A1: $630$ N
- (c) M1: $F = ma$ for the car with $T = 0$
- (c) A1: $1.25\ \text{m s}^{-2}$
- (d) M1: deceleration of trailer from $150 = 600a$
- (d) M1: $v^2 = u^2 + 2as$ with $u = 15$, $v = 0$
- (d) A1: $450$ m
:::

:::exercise (12 marks)
A particle $A$ of mass $3$ kg lies on a smooth horizontal table. Two light inextensible strings are attached to $A$. One string passes over a small smooth pulley at the left-hand edge of the table and carries a particle $B$ of mass $4$ kg, hanging freely. The other passes over a small smooth pulley at the right-hand edge and carries a particle $C$ of mass $2$ kg, hanging freely. Both strings on the table are horizontal and lie in the same straight line through $A$ and the two pulleys. The system is released from rest with both strings taut and with $B$ $1$ m above the floor. In the motion considered, $A$ does not reach either pulley and $C$ does not reach its pulley.

(a) Find the acceleration of the system. (5)

(b) Find the tension in each string. (2)

(c) Find the speed of $B$ as it hits the floor. (2)

$B$ does not rebound.

(d) Find the further distance travelled by $A$ before it comes to instantaneous rest. (3)

::solution
$B$ is heavier than $C$, so $B$ moves down, $A$ moves towards the left-hand pulley and $C$ moves up, all with acceleration $a$. Let $T_1$ be the tension in the string to $B$ and $T_2$ the tension in the string to $C$.

(a) $B$: $4g - T_1 = 4a$. $\quad A$: $T_1 - T_2 = 3a$. $\quad C$: $T_2 - 2g = 2a$.
Adding: $2g = 9a$, so $a = \dfrac{19.6}{9} = 2.177\ldots$, **$2.18\ \text{m s}^{-2}$**.

(b) $T_1 = 4(g - a) = 4 \times 7.622\ldots = 30.48\ldots$, **$T_1 = 30.5$ N**.
$T_2 = 2(g + a) = 2 \times 11.977\ldots = 23.95\ldots$, **$T_2 = 24.0$ N**.
(Check: $T_1 - T_2 = 6.53 = 3a$ ✓.)

(c) $v^2 = 2(2.177\ldots)(1) = 4.355\ldots$, so $v = 2.086\ldots$, **$2.09\ \text{m s}^{-1}$**.

(d) After $B$ lands, its string is slack. $A$ and $C$ are still connected and moving with speed $2.086\ldots$, but now only $C$'s weight acts along the motion (opposing it):
$-2g = (3 + 2)a'$, so $a' = -3.92\ \text{m s}^{-2}$.
(The tension $2(g - 3.92) = 11.76$ N $> 0$, so this string stays taut.)
$0 = 4.355\ldots + 2(-3.92)s$, so $s = \dfrac{4.355\ldots}{7.84} = 0.5555\ldots$, **$0.556$ m**.

**Mark scheme**

- (a) M1: $F = ma$ for $B$
- (a) M1: $F = ma$ for $A$ (two tensions)
- (a) M1: $F = ma$ for $C$
- (a) A1: all three equations correct
- (a) A1: $2.18\ \text{m s}^{-2}$
- (b) A1: $T_1 = 30.5$ N
- (b) A1: $T_2 = 24.0$ N
- (c) M1: $v^2 = 2as$ with $s = 1$
- (c) A1: $2.09\ \text{m s}^{-1}$
- (d) M1: new equation of motion for $A$ and $C$ with $B$'s string slack
- (d) A1: deceleration $3.92\ \text{m s}^{-2}$
- (d) A1: $0.556$ m
:::

:::exercise (11 marks)
A lift of mass $600$ kg carries a crate of mass $150$ kg on its floor. The lift is raised by a vertical cable from rest. It accelerates uniformly at $1.4\ \text{m s}^{-2}$ for $2$ s, then moves at constant speed for $5$ s, then decelerates uniformly, coming to rest in a further $3$ s.

(a) Find the tension in the cable during the first $2$ s. (2)

(b) Find the force exerted on the crate by the floor of the lift during the last $3$ s. (3)

(c) Find the total distance travelled by the lift. (3)

(d) The cable can safely carry a tension of at most $9000$ N. Find the greatest upward acceleration of the lift, carrying the crate, for which the cable is safe. (2)

(e) State one modelling assumption you have made about the cable. (1)

::solution
(a) Lift and crate, mass $750$ kg: $T - 750g = 750 \times 1.4$, so $T = 750 \times 11.2 = \boldsymbol{8400}\ \textbf{N}$.

(b) Top speed $= 1.4 \times 2 = 2.8\ \text{m s}^{-1}$; deceleration $= \dfrac{2.8}{3} = 0.9333\ldots\ \text{m s}^{-2}$.
Crate (upwards positive): $R - 150g = 150 \times (-0.9333\ldots)$, so $R = 1470 - 140 = \boldsymbol{1330}\ \textbf{N}$.

(c) Distance $= \tfrac12(2)(2.8) + 5(2.8) + \tfrac12(3)(2.8) = 2.8 + 14 + 4.2 = \boldsymbol{21}\ \textbf{m}$.

(d) $9000 - 750g = 750a$, so $a = 12 - 9.8 = \boldsymbol{2.2\ \text{m s}^{-2}}$.

(e) For example: the cable is light (its mass is ignored), or the cable is inextensible, or the cable is vertical.

**Mark scheme**

- (a) M1: $F = ma$ for lift and crate with $750$ kg
- (a) A1: $8400$ N
- (b) M1: finds the deceleration $2.8 \div 3$
- (b) M1: $F = ma$ for the crate with $R$, $150g$ and their deceleration (correct sign)
- (b) A1: $1330$ N
- (c) M1: area under velocity–time graph (or suvat for each stage)
- (c) A1: at least two stage distances correct ($2.8$, $14$, $4.2$)
- (c) A1: $21$ m
- (d) M1: $9000 - 750g = 750a$
- (d) A1: $2.2\ \text{m s}^{-2}$
- (e) B1: a sensible assumption about the cable
:::

:::exercise (12 marks)
[In this question $\mathbf{i}$ and $\mathbf{j}$ are perpendicular horizontal unit vectors.]

A particle $P$ of mass $2.5$ kg moves on a smooth horizontal surface under the action of a single constant horizontal force $\mathbf{F}$ newtons. At time $t = 0$, $P$ is at the point $O$ with velocity $(3\mathbf{i} - 4\mathbf{j})\ \text{m s}^{-1}$. At time $t = 4$ s, its velocity is $(11\mathbf{i} + 2\mathbf{j})\ \text{m s}^{-1}$.

(a) Find the acceleration of $P$. (2)

(b) Find $\mathbf{F}$ and its magnitude. (2)

(c) Find the speed of $P$ when $t = 4$. (1)

(d) Find the time at which $P$ is moving parallel to $\mathbf{i}$. (2)

(e) Find the distance of $P$ from $O$ when $t = 6$. (3)

(f) Find the time at which $P$ is moving in the direction of the vector $(2\mathbf{i} + \mathbf{j})$. (2)

::solution
(a) $\mathbf{a} = \dfrac{(11\mathbf{i} + 2\mathbf{j}) - (3\mathbf{i} - 4\mathbf{j})}{4} = \boldsymbol{(2\mathbf{i} + 1.5\mathbf{j})\ \text{m s}^{-2}}$.

(b) $\mathbf{F} = 2.5\mathbf{a} = \boldsymbol{(5\mathbf{i} + 3.75\mathbf{j})}\ \textbf{N}$, with magnitude $\sqrt{25 + 14.0625} = \boldsymbol{6.25}\ \textbf{N}$.

(c) $\sqrt{11^2 + 2^2} = \sqrt{125} = 11.18\ldots$, **$11.2\ \text{m s}^{-1}$**.

(d) $\mathbf{v} = (3 + 2t)\mathbf{i} + (-4 + 1.5t)\mathbf{j}$. Parallel to $\mathbf{i}$ when $-4 + 1.5t = 0$, i.e. $t = \tfrac83$, **$t = 2.67$ s**. (The $\mathbf{i}$ component is then $8.33 \ne 0$.)

(e) $\mathbf{r} = \mathbf{u}t + \tfrac12\mathbf{a}t^2 = 6(3\mathbf{i} - 4\mathbf{j}) + 18(2\mathbf{i} + 1.5\mathbf{j}) = 54\mathbf{i} + 3\mathbf{j}$.
Distance $= \sqrt{54^2 + 3^2} = 54.08\ldots$, **$54.1$ m**.

(f) Need $\dfrac{3 + 2t}{-4 + 1.5t} = \dfrac21$: $3 + 2t = -8 + 3t$, so **$t = 11$ s**. (Then $\mathbf{v} = 25\mathbf{i} + 12.5\mathbf{j} = 12.5(2\mathbf{i} + \mathbf{j})$, a positive multiple, so the direction is correct.)

**Mark scheme**

- (a) M1: $\mathbf{v} = \mathbf{u} + \mathbf{a}t$ with $t = 4$
- (a) A1: $2\mathbf{i} + 1.5\mathbf{j}$
- (b) B1ft: $\mathbf{F} = 5\mathbf{i} + 3.75\mathbf{j}$
- (b) B1ft: $6.25$ N
- (c) B1: $11.2\ \text{m s}^{-1}$
- (d) M1: sets the $\mathbf{j}$ component of $\mathbf{v}$ equal to $0$
- (d) A1: $t = 2.67$ s (accept $\tfrac83$)
- (e) M1: $\mathbf{r} = \mathbf{u}t + \tfrac12\mathbf{a}t^2$ with $t = 6$
- (e) A1: $54\mathbf{i} + 3\mathbf{j}$
- (e) A1: $54.1$ m
- (f) M1: forms the ratio of components equal to $2 : 1$
- (f) A1: $t = 11$ s
:::

</div>
