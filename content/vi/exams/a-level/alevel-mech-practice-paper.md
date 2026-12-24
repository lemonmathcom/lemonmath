---
title: Đề luyện A-level Mechanics
description: "Đề luyện A-level Mechanics: 8 câu, 75 điểm, 90 phút, được dùng máy tính, có lời giải và thang điểm từng bước."
minutes: 90
type: pack
textlang: en
---

Đề đi từ dễ đến khó và phủ cả sáu gói Cơ học. Bạn vẽ hình cho mọi câu, ghi chiều dương, rồi tự chấm theo thang điểm sau khi hết giờ.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Instructions

- **Time allowed:** 1 hour 30 minutes.
- **Total marks:** 75. There are 8 questions. Answer **all** of them.
- Show clear working: marks are given for method as well as for correct answers.
- **You may use a calculator.**
- Whenever a numerical value of $g$ is required, take $g = 9.8\ \text{m s}^{-2}$.
- Give non-exact numerical answers to 3 significant figures unless a question says otherwise.
- Diagrams are not supplied; every situation is described fully in words. You may find it helpful to draw your own sketch and force diagrams.
- The marks for each part are shown in brackets. Use them as a guide to how long to spend: about 1 minute per mark, leaving time to check.

## Questions

:::exercise (6 marks)
A tram moves along a straight horizontal track. It passes a signal $A$ with speed $4\ \text{m s}^{-1}$ and then accelerates uniformly at $0.6\ \text{m s}^{-2}$ for 15 s, reaching a point $B$. From $B$ it decelerates uniformly and comes to rest at a stop $C$, where $BC = 80$ m.

(a) Find the speed of the tram at $B$. **(2)**

(b) Find the distance $AB$. **(2)**

(c) Find the deceleration of the tram between $B$ and $C$. **(2)**

::solution
(a) $v = u + at = 4 + 0.6 \times 15 = 13$.
**$13\ \text{m s}^{-1}$**

(b) $s = ut + \tfrac12at^2 = 4 \times 15 + \tfrac12(0.6)(15^2) = 60 + 67.5 = 127.5$.
(Or $s = \tfrac12(u+v)t = \tfrac12(4+13)(15) = 127.5$.)
**$AB = 127.5$ m (128 m to 3 s.f.)**

(c) From $B$ to $C$: $u = 13$, $v = 0$, $s = 80$. Using $v^2 = u^2 + 2as$: $0 = 169 + 160a$, so $a = -1.05625$.
**Deceleration $1.06\ \text{m s}^{-2}$**

**Mark scheme**

- (a) M1: $v = u + at$ with $u = 4$, $a = 0.6$, $t = 15$. A1: $13\ \text{m s}^{-1}$.
- (b) M1: complete suvat method for distance. A1: 127.5 m (accept 128 m).
- (c) M1: $v^2 = u^2 + 2as$ with $u$ = their (a), $v = 0$, $s = 80$. A1: $1.06\ \text{m s}^{-2}$ (accept $-1.06$ if "acceleration" is stated as negative).
:::

:::exercise (7 marks)
Two toy railway trucks $P$ and $Q$, of masses 0.8 kg and 1.2 kg, move along a smooth straight horizontal track in the same direction. $P$ is behind $Q$. $P$ has speed $2.5\ \text{m s}^{-1}$ and $Q$ has speed $1\ \text{m s}^{-1}$. $P$ catches up with $Q$ and they collide directly. Immediately after the collision $P$ is still moving in the same direction, with speed $1.3\ \text{m s}^{-1}$. The trucks are modelled as particles.

(a) Find the speed of $Q$ immediately after the collision. **(2)**

(b) Find the magnitude of the impulse exerted on $Q$ by $P$ in the collision. **(2)**

(c) Find the kinetic energy lost in the collision. **(3)**

::solution
Take the direction of motion as positive.

(a) Conservation of linear momentum:
$$0.8(2.5) + 1.2(1) = 0.8(1.3) + 1.2v_Q \;\Rightarrow\; 3.2 = 1.04 + 1.2v_Q \;\Rightarrow\; v_Q = 1.8.$$
**$1.8\ \text{m s}^{-1}$**

(Check: $Q$ now moves faster than $P$ in the same direction, $1.8 > 1.3$, so the trucks separate, as they must.)

(b) Impulse on $Q$ = change in momentum of $Q$ $= 1.2(1.8 - 1) = 0.96$.
(Equivalently, impulse on $P$ $= 0.8(1.3 - 2.5) = -0.96$, equal and opposite.)
**$0.96$ N s**

(c) KE before $= \tfrac12(0.8)(2.5^2) + \tfrac12(1.2)(1^2) = 2.5 + 0.6 = 3.1$ J.
KE after $= \tfrac12(0.8)(1.3^2) + \tfrac12(1.2)(1.8^2) = 0.676 + 1.944 = 2.62$ J.
Loss $= 3.1 - 2.62 = 0.48$.
**$0.48$ J**

**Mark scheme**

- (a) M1: momentum equation with four terms, dimensionally correct. A1: $1.8\ \text{m s}^{-1}$.
- (b) M1: impulse as $m(v - u)$ for $Q$ (or for $P$). A1: 0.96 N s (positive magnitude).
- (c) M1: total KE before or after, using $\tfrac12mv^2$ for both trucks. M1: subtracts KE after from KE before. A1: 0.48 J.
:::

:::exercise (8 marks)
A particle $P$ moves along a straight line. At time $t = 0$ it passes through a fixed point $O$ on the line. At time $t$ seconds, the velocity of $P$ is $v\ \text{m s}^{-1}$, where
$$v = 3t^2 - 16t + 16, \qquad t \ge 0.$$

(a) Find the values of $t$ at which $P$ is instantaneously at rest. **(2)**

(b) Find the acceleration of $P$ when $t = 3$. **(2)**

(c) Find the total distance travelled by $P$ in the interval $0 \le t \le 5$. **(4)**

::solution
(a) $v = 0$: $3t^2 - 16t + 16 = 0 \Rightarrow (3t - 4)(t - 4) = 0$.
**$t = \tfrac43$ and $t = 4$**

(b) $a = \dfrac{dv}{dt} = 6t - 16$. When $t = 3$, $a = 18 - 16 = 2$.
**$2\ \text{m s}^{-2}$**

(c) $s = \displaystyle\int v\,dt = t^3 - 8t^2 + 16t + c$, and $s = 0$ when $t = 0$, so $c = 0$:
$$s = t^3 - 8t^2 + 16t.$$
$P$ changes direction at $t = \tfrac43$ and $t = 4$, so find $s$ at each turning point:

| $t$ | $0$ | $\tfrac43$ | $4$ | $5$ |
|---|---|---|---|---|
| $s$ (m) | $0$ | $\tfrac{256}{27} = 9.481\ldots$ | $0$ | $5$ |

Distance $= \tfrac{256}{27} + \tfrac{256}{27} + 5 = \tfrac{647}{27} = 23.96\ldots$
**24.0 m**

(Note: $\displaystyle\int_0^5 v\,dt = 5$ is the displacement, not the distance, and scores no further marks.)

**Mark scheme**

- (a) M1: sets $v = 0$ and solves the quadratic. A1: both values.
- (b) M1: differentiates $v$ (at least one power reduced correctly). A1: $2\ \text{m s}^{-2}$.
- (c) M1: integrates $v$ (at least one power increased correctly). M1: uses the times from (a) to split the interval / evaluates $s$ at $t = \tfrac43$, $4$, $5$. A1: correct values $\tfrac{256}{27}$, $0$, $5$ (or the three separate distances $9.48$, $9.48$, $5$). A1: 24.0 m (accept $\tfrac{647}{27}$).
:::

:::exercise (10 marks)
A crane is lifting two crates. Crate $A$, of mass 200 kg, hangs from the end of the crane's cable. Crate $B$, of mass 150 kg, hangs directly below $A$, attached to $A$ by a light inextensible rope. The cable and the rope are both vertical at all times. The crates are modelled as particles and air resistance is ignored.

At first the tension in the cable is 3850 N and the crates move vertically upwards.

(a) Find the acceleration of the crates and the tension in the rope. **(4)**

The rope will break if its tension exceeds 1800 N.

(b) Find the greatest tension the cable can have, while the crates are being lifted, without the rope breaking. **(3)**

On another occasion, at the instant when the crates are moving vertically upwards with speed $4\ \text{m s}^{-1}$ and $B$ is 6 m above horizontal ground, the rope breaks. After this, $B$ moves freely under gravity.

(c) Find the time from the moment the rope breaks until $B$ hits the ground. **(3)**

::solution
(a) Whole system (350 kg), upwards positive:
$$3850 - 350g = 350a \;\Rightarrow\; 3850 - 3430 = 350a \;\Rightarrow\; a = 1.2.$$
Crate $B$ alone, with rope tension $T$:
$$T - 150g = 150 \times 1.2 \;\Rightarrow\; T = 150(9.8 + 1.2) = 1650.$$
**Acceleration $1.2\ \text{m s}^{-2}$ upwards; rope tension 1650 N**

(Alternatively, use crate $A$: $3850 - T - 200g = 200a$, together with the equation for $B$.)

(b) Greatest acceleration: for $B$ with $T = 1800$: $1800 - 150g = 150a \Rightarrow a = 2.2\ \text{m s}^{-2}$.
Whole system: cable tension $= 350(g + 2.2) = 350 \times 12 = 4200$.
**4200 N**

(c) After the rope breaks, $B$ moves freely under gravity with initial velocity $4\ \text{m s}^{-1}$ upwards. Taking upwards as positive, $s = -6$, $u = 4$, $a = -9.8$:
$$-6 = 4t - 4.9t^2 \;\Rightarrow\; 4.9t^2 - 4t - 6 = 0 \;\Rightarrow\; t = \frac{4 + \sqrt{16 + 117.6}}{9.8} = 1.5876\ldots$$
(the other root is negative and is rejected).
**1.59 s**

**Mark scheme**

- (a) M1: $F = ma$ for the whole system or for $A$, correct forces. A1: $a = 1.2$. M1: $F = ma$ for $B$ (or $A$) involving $T$. A1: 1650 N.
- (b) M1: $F = ma$ for $B$ with $T = 1800$. M1: whole-system equation (or equation for $A$) with their acceleration. A1: 4200 N.
- (c) M1: $s = ut + \tfrac12at^2$ with $u = \pm4$, $s = \mp6$ and $a = \mp9.8$, signs consistent. A1: correct quadratic. A1: 1.59 s.
:::

:::exercise (9 marks)
A sledge of mass 18 kg is pulled up a slope of snow by a rope. The slope is a rough plane inclined at $12°$ to the horizontal, and the coefficient of friction between the sledge and the slope is 0.1. The rope is held so that it lies in the vertical plane containing a line of greatest slope, and it makes an angle of $20°$ above that line of greatest slope (so the rope points up the slope and slightly away from it). The sledge is modelled as a particle and the rope as light.

The sledge moves up the slope at constant speed.

(a) Find the tension in the rope. **(5)**

At an instant when the sledge is moving up the slope with speed $2.5\ \text{m s}^{-1}$, the rope is let go, so its tension becomes zero.

(b) Use the work–energy principle to find the further distance the sledge travels up the slope before it comes to instantaneous rest. **(3)**

(c) Explain, with a reason, whether the sledge then stays at rest. **(1)**

::solution
(a) The forces on the sledge: weight $18g$ vertically down; normal reaction $R$ perpendicular to the slope; tension $T$ at $20°$ above the line of greatest slope; friction $F$ down the slope (the sledge moves up). Constant speed means the resultant force is zero.

Perpendicular to the slope:
$$R + T\sin20° = 18g\cos12° \;\Rightarrow\; R = 172.55\ldots - T\sin20°.$$
Friction is limiting since the sledge is moving: $F = 0.1R$.

Parallel to the slope:
$$T\cos20° = 18g\sin12° + 0.1(18g\cos12° - T\sin20°).$$
$$T(\cos20° + 0.1\sin20°) = 18g(\sin12° + 0.1\cos12°) \;\Rightarrow\; 0.97389\ldots\,T = 53.930\ldots$$
$$T = 55.375\ldots$$
**55.4 N**

(b) Once the rope is let go, $R = 18g\cos12° = 172.55\ldots$ N, so friction $= 0.1R = 17.254\ldots$ N, acting down the slope while the sledge moves up.

Let $d$ m be the distance travelled. Work–energy principle: initial KE = gain in PE + work done against friction:
$$\tfrac12(18)(2.5^2) = 18g\,(d\sin12°) + 17.254\ldots\,d$$
$$56.25 = 36.675\ldots\,d + 17.254\ldots\,d = 53.930\ldots\,d \;\Rightarrow\; d = 1.0430\ldots$$
**1.04 m**

(c) Component of weight down the slope $= 18g\sin12° = 36.7$ N; maximum friction $= 0.1 \times 18g\cos12° = 17.3$ N. Since $36.7 > 17.3$ (equivalently $\mu = 0.1 < \tan12° = 0.213$), friction cannot hold the sledge.
**The sledge does not stay at rest: it slides back down the slope.**

**Mark scheme**

- (a) M1: resolves perpendicular to the slope with three terms, including $T\sin20°$. A1: $R = 18g\cos12° - T\sin20°$. M1: uses $F = 0.1R$. M1: resolves parallel to the slope with three terms, including $T\cos20°$, set to zero. A1: 55.4 N.
- (b) M1: new friction $0.1 \times 18g\cos12°$ (no tension term). M1: work–energy equation: KE $= mgd\sin12° + Fd$. A1: 1.04 m.
- (c) B1: compares $18g\sin12°$ with maximum friction (or $\tan12°$ with $0.1$) and concludes it slides down.
:::

:::exercise (10 marks)
A shop sign is modelled as a non-uniform rod $AB$ of length 2.4 m and mass 12 kg. It hangs in a horizontal position from two light vertical chains, one attached at $C$ and one attached at $D$, where $C$ and $D$ are points on the rod with $AC = 0.3$ m and $DB = 0.5$ m (so $C$ is between $A$ and $D$, and $CD = 1.6$ m). Both chains pull vertically upwards on the rod.

With nothing else attached to the sign, the tension in the chain at $D$ is three times the tension in the chain at $C$.

(a) Find the distance of the centre of mass of the sign from $A$. **(4)**

A lamp, modelled as a particle of mass $m$ kg, is now hung from the sign at $B$. The sign stays horizontal. Each chain will break if its tension exceeds 150 N.

(b) Find the greatest possible value of $m$, showing that the chain at $C$ remains taut in this case. **(5)**

(c) State how you have used the modelling assumption that the sign is a **rod**. **(1)**

::solution
(a) Let $T_C$ and $T_D$ be the tensions and $x$ m the distance of the centre of mass $G$ from $A$.

Resolving vertically: $T_C + T_D = 12g$. With $T_D = 3T_C$: $4T_C = 12g$, so $T_C = 3g = 29.4$ N and $T_D = 9g = 88.2$ N.

Taking moments about $A$ ($AC = 0.3$, $AD = 2.4 - 0.5 = 1.9$):
$$T_C(0.3) + T_D(1.9) = 12g\,x \;\Rightarrow\; 3g(0.3) + 9g(1.9) = 12g\,x \;\Rightarrow\; 0.9 + 17.1 = 12x.$$
$x = 1.5$.
**1.5 m from $A$**

(b) With the lamp at $B$, the extra load is on the $D$ side, so the chain at $D$ carries the larger tension (check below). Set $T_D = 150$ and take moments about $C$. Distances from $C$: $G$ is $1.5 - 0.3 = 1.2$ m, $D$ is $1.6$ m, $B$ is $2.1$ m, all on the same side of $C$.
$$150(1.6) = 12g(1.2) + mg(2.1) \;\Rightarrow\; 240 = 141.12 + 20.58m \;\Rightarrow\; m = 4.8046\ldots$$
Check the chain at $C$: resolving vertically, $T_C = (12 + m)g - 150 = 164.69 - 150 = 14.7$ N. This is positive (so the chain is taut) and less than 150 N (so it does not break). Hence the chain at $D$ is the one that limits $m$.
**$m = 4.80$**

(c) The sign is treated as a straight, rigid object with no thickness: it does not bend, and all the distances (and the position of its weight) are measured along the single line $AB$.

**Mark scheme**

- (a) M1: resolves vertically and uses $T_D = 3T_C$. A1: $T_C = 3g$, $T_D = 9g$ (or 29.4 N and 88.2 N). M1: moments equation about any point, with correct distances. A1: 1.5 m.
- (b) M1: sets $T_D = 150$ (accept moments about $C$ with one unknown $m$). M1: moments about $C$ with three terms, correct distances 1.6, 1.2 (ft their (a)) and 2.1. A1: $m = 4.80$. M1: resolves vertically (or moments about $D$) to find $T_C$. A1: $T_C = 14.7$ N $> 0$ and $< 150$, so taut and does not break.
- (c) B1: rigid / does not bend / one-dimensional, so distances are measured along $AB$ and the weight acts at a point on $AB$.
:::

:::exercise (12 marks)
A ball is thrown from a point $A$ which is 2.5 m above horizontal ground. It is thrown with speed $16\ \text{m s}^{-1}$ at an angle of $40°$ above the horizontal. A thin vertical wall of height 4 m stands on the ground; the wall is perpendicular to the vertical plane in which the ball moves, and the foot of the wall is 20 m horizontally from the point of the ground directly below $A$. The ball is thrown towards the wall. The ball is modelled as a particle moving freely under gravity.

(a) Find the greatest height of the ball above the ground. **(3)**

(b) Show that the ball passes over the wall, and find by how much it clears the top of the wall. **(4)**

(c) Find the horizontal distance beyond the wall at which the ball first hits the ground. **(3)**

(d) Find the speed of the ball as it hits the ground. **(2)**

::solution
Components of the initial velocity:
$u_x = 16\cos40° = 12.2567\ldots\ \text{m s}^{-1}$, $u_y = 16\sin40° = 10.2846\ldots\ \text{m s}^{-1}$.

(a) At the greatest height the vertical velocity is zero: $0 = u_y^2 - 2gh$, so
$$h = \frac{10.2846\ldots^2}{19.6} = 5.3965\ldots \text{ m above } A.$$
Height above the ground $= 2.5 + 5.3965\ldots = 7.896\ldots$
**7.90 m**

(b) Horizontally (constant velocity): the ball is above the wall when $t = \dfrac{20}{12.2567\ldots} = 1.6317\ldots$ s.

Vertically, at that time, displacement above $A$:
$$y = 10.2846\ldots(1.6317\ldots) - 4.9(1.6317\ldots)^2 = 16.782\ldots - 13.047\ldots = 3.7350\ldots \text{ m}.$$
Height above the ground $= 2.5 + 3.735 = 6.235$ m. Since $6.235 > 4$, the ball passes over the wall.
**Clears the wall by 2.24 m**

(c) The ball hits the ground when its vertical displacement from $A$ is $-2.5$ m:
$$-2.5 = 10.2846\ldots t - 4.9t^2 \;\Rightarrow\; 4.9t^2 - 10.2846\ldots t - 2.5 = 0 \;\Rightarrow\; t = \frac{10.2846\ldots + \sqrt{105.77\ldots + 49}}{9.8} = 2.3189\ldots$$
(rejecting the negative root). Horizontal distance from below $A$ $= 12.2567\ldots \times 2.3189\ldots = 28.422\ldots$ m, so the distance beyond the wall is $28.422 - 20 = 8.422\ldots$
**8.42 m**

(d) By conservation of energy (or $v^2 = u^2 + 2as$ vertically, combined with the unchanged horizontal component):
$$v^2 = 16^2 + 2(9.8)(2.5) = 256 + 49 = 305 \;\Rightarrow\; v = 17.464\ldots$$
**17.5 m s$^{-1}$**

(Using components: $v_y = 10.2846 - 9.8(2.3189) = -12.441$, so $v = \sqrt{12.2567^2 + 12.441^2} = 17.46$ ✓.)

**Mark scheme**

- (a) M1: $0 = (16\sin40°)^2 - 2gh$ or equivalent suvat. A1: 5.40 m above $A$. A1: 7.90 m above the ground.
- (b) M1: $t = 20 / (16\cos40°)$. A1: $t = 1.63$ s. M1: vertical displacement $16\sin40°\,t - 4.9t^2$ at their $t$. A1: 6.24 m above ground $> 4$ m, so clears it; by 2.24 m (accept 2.23–2.24).
- (c) M1: vertical equation with displacement $-2.5$ (or $+2.5$ with $+g$ consistently), solved for $t$. A1: $t = 2.32$ s. A1: 8.42 m.
- (d) M1: energy equation, or finds both components at impact and combines them. A1: 17.5 m s$^{-1}$.
:::

:::exercise (13 marks)
A van of mass 2000 kg moves along a straight road. When the van moves with speed $v\ \text{m s}^{-1}$, the resistance to its motion has magnitude $kv$ newtons, where $k$ is a constant. The engine of the van works at a constant rate of 36 kW. On a horizontal road the maximum speed of the van is $30\ \text{m s}^{-1}$.

(a) Show that $k = 40$. **(3)**

(b) Find the acceleration of the van on the horizontal road at the instant when its speed is $20\ \text{m s}^{-1}$. **(3)**

The van now moves up a straight hill inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \frac{1}{25}$. The engine still works at 36 kW and the resistance is still $40v$ newtons.

(c) Show that the maximum speed $V\ \text{m s}^{-1}$ of the van up the hill satisfies $V^2 + 19.6V - 900 = 0$, and hence find $V$. **(5)**

(d) The van moves down the same hill with its engine switched off. Find the speed at which the van can move down the hill at a constant speed. **(2)**

::solution
(a) At maximum speed on the level, the acceleration is zero, so driving force = resistance.
Driving force $= \dfrac{P}{v} = \dfrac{36\,000}{30} = 1200$ N, and resistance $= 30k$.
$30k = 1200 \Rightarrow k = 40$ ✓

(b) At $20\ \text{m s}^{-1}$: driving force $= \dfrac{36\,000}{20} = 1800$ N; resistance $= 40 \times 20 = 800$ N.
$$1800 - 800 = 2000a \;\Rightarrow\; a = 0.5.$$
**$0.5\ \text{m s}^{-2}$**

(c) Component of weight down the hill $= 2000g\sin\theta = \dfrac{2000 \times 9.8}{25} = 784$ N.
At maximum speed $V$ the acceleration is zero:
$$\frac{36\,000}{V} = 40V + 784 \;\Rightarrow\; 36\,000 = 40V^2 + 784V \;\Rightarrow\; V^2 + 19.6V - 900 = 0 \ ✓$$
$$V = \frac{-19.6 + \sqrt{19.6^2 + 3600}}{2} = \frac{-19.6 + 63.120\ldots}{2} = 21.760\ldots$$
(rejecting the negative root).
**$V = 21.8$**, i.e. maximum speed $21.8\ \text{m s}^{-1}$

(d) With the engine off and constant speed $w$, the component of weight down the hill balances the resistance (which now acts up the hill):
$$784 = 40w \;\Rightarrow\; w = 19.6.$$
**$19.6\ \text{m s}^{-1}$**

**Mark scheme**

- (a) M1: driving force $= 36\,000/30$. M1: driving force $= k \times 30$ at maximum speed (zero acceleration). A1: $k = 40$ shown, with no errors.
- (b) M1: driving force $36\,000/20$. M1: $F - 40v = 2000a$ with three terms. A1: $0.5\ \text{m s}^{-2}$.
- (c) B1: weight component $2000g/25 = 784$ N. M1: driving force $36\,000/V$. M1: zero-acceleration equation with driving force, resistance and weight component, all correct signs. A1: given quadratic obtained convincingly. A1: $V = 21.8$.
- (d) M1: weight component $= 40w$ (engine off, zero acceleration). A1: $19.6\ \text{m s}^{-1}$.
:::

## Which pack each question comes from

| Question | Topic | Pack |
|---|---|---|
| 1 | Constant acceleration (suvat) in a straight line | [A-level Cơ học 1: chuyển động thẳng](lesson:alevel-mech-01-kinematics) |
| 2 | Conservation of momentum, impulse, kinetic energy lost in a collision | [A-level Cơ học 6: động lượng và năng lượng](lesson:alevel-mech-06-momentum-energy) |
| 3 | Variable acceleration using calculus; distance vs displacement | [A-level Cơ học 1: chuyển động thẳng](lesson:alevel-mech-01-kinematics) |
| 4 | Connected particles moving vertically (crane and crates), tension; free motion under gravity | [A-level Cơ học 2: lực và định luật Newton](lesson:alevel-mech-02-forces-newton) (with [A-level Cơ học 1: chuyển động thẳng](lesson:alevel-mech-01-kinematics) for (c)) |
| 5 | Rough inclined plane, string at an angle to the slope; work–energy principle | [A-level Cơ học 3: ma sát và mặt phẳng nghiêng](lesson:alevel-mech-03-friction-slopes) (with [A-level Cơ học 6: động lượng và năng lượng](lesson:alevel-mech-06-momentum-energy) for (b)) |
| 6 | Moments: non-uniform rod hanging from two chains, limiting tension | [A-level Cơ học 4: mômen](lesson:alevel-mech-04-moments) |
| 7 | Projectile launched at an angle from a height, clearing a wall | [A-level Cơ học 5: chuyển động ném](lesson:alevel-mech-05-projectiles) |
| 8 | Power, driving force and variable resistance on the level and on a hill | [A-level Cơ học 6: động lượng và năng lượng](lesson:alevel-mech-06-momentum-energy) |

</div>
