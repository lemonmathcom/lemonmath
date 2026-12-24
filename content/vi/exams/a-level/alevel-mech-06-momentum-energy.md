---
title: A-level Cơ học 6: động lượng và năng lượng
description: "Gói luyện A-level, va chạm, xung lượng, công, năng lượng, công suất: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Động lượng có hướng, năng lượng thì không. Bạn giữ rõ hai ý này là đã tránh được lỗi hay gặp nhất.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Momentum and impulse, conservation of momentum in direct (one-dimensional) collisions, work done by a force, kinetic and gravitational potential energy, the work–energy principle with resistances and friction, and power, including the driving force of a vehicle at its maximum speed on level roads and slopes.

Take $g = 9.8$ m s$^{-2}$ throughout and give final answers to 3 significant figures unless a question says otherwise.

## Key ideas

**Momentum.** A particle of mass $m$ kg moving with velocity $v$ m s$^{-1}$ has momentum $mv$, measured in N s (equivalently kg m s$^{-1}$). Momentum is a vector: in one dimension choose a positive direction and give velocities signs.

**Impulse.** A constant force $F$ acting for time $t$ has impulse $I = Ft$ (N s). The impulse–momentum principle:
$$I = mv - mu \qquad (\text{impulse} = \text{change in momentum}).$$
In a collision the impulse on one particle is equal in magnitude and opposite in direction to the impulse on the other (Newton's third law).

**Conservation of linear momentum.** If no external impulse acts along the line of motion (for example in a collision on a smooth surface, or when particles join or separate),
$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2.$$
If the particles **coalesce** (stick together), they share one final velocity $v$: $m_1u_1 + m_2u_2 = (m_1 + m_2)v$. Kinetic energy is usually **not** conserved in a collision; the loss is $\text{KE}_{\text{before}} - \text{KE}_{\text{after}}$. (Newton's law of restitution is not needed in this pack.)

**Work done by a force.** A constant force $F$ moving its point of application a distance $s$ in the direction of the force does work $W = Fs$ (joules, J). If the force makes an angle $\theta$ with the direction of motion, $W = Fs\cos\theta$. Work done **against** friction or resistance $R$ over distance $s$ is $Rs$. Work done against gravity in raising a mass $m$ through a vertical height $h$ is $mgh$; up a slope at angle $\theta$, a distance $s$ along the slope gives $h = s\sin\theta$.

**Energy.**
- Kinetic energy: $\text{KE} = \tfrac12 mv^2$.
- Gravitational potential energy: $\text{PE} = mgh$ relative to a chosen level.

**Work–energy principle.**
$$\text{work done by driving forces} - \text{work done against resistances} = \text{change in KE} + \text{change in PE}.$$
If gravity is the only force doing work, mechanical energy is conserved: $\text{KE} + \text{PE}$ is constant. A normal reaction does no work (it is perpendicular to the motion).

**Power.** Power is the rate of doing work, measured in watts (W); 1 kW = 1000 W. For a vehicle whose engine exerts a driving force $F$ while moving at speed $v$:
$$P = Fv \qquad \Rightarrow \qquad F = \frac{P}{v}.$$
At **maximum speed** the acceleration is zero, so:
- on a level road, driving force = resistance;
- up a slope at angle $\theta$, driving force = resistance $+\, mg\sin\theta$;
- down a slope, driving force $+\, mg\sin\theta$ = resistance.

When the speed is below the maximum, use $F = P/v$ and Newton's second law: $F - \text{resistance} - mg\sin\theta = ma$. Resistances may be constant or depend on speed (for example $kv$).

**Writing answers.** Always state your positive direction for momentum. For work–energy, list each energy term with its sign before combining. Keep exact values until the end and give 3 s.f.

## Worked examples

:::example
Two particles $P$ and $Q$ move in opposite directions along the same straight line on a smooth horizontal surface. $P$ has mass 3 kg and speed 5 m s$^{-1}$; $Q$ has mass 2 kg and speed 2 m s$^{-1}$. They collide directly. Immediately after the collision $P$ is still moving in the same direction, with speed 1 m s$^{-1}$.

(a) Find the velocity of $Q$ immediately after the collision. **(3)**

(b) Find the magnitude of the impulse exerted on $Q$ in the collision. **(2)**

(c) Find the kinetic energy lost in the collision. **(3)**

**Solution**

Take the original direction of $P$ as positive. Before: $u_P = 5$, $u_Q = -2$. After: $v_P = 1$, $v_Q = v$.

(a) Conservation of momentum:
$$3(5) + 2(-2) = 3(1) + 2v \quad\Rightarrow\quad 11 = 3 + 2v \quad\Rightarrow\quad v = 4.$$
**$Q$ moves at 4 m s$^{-1}$ in the original direction of $P$** (its direction is reversed). [3]

(b) Impulse on $Q$ = $2(4) - 2(-2) = 12$. **12 N s** [2]

(c) KE before $= \tfrac12(3)(5^2) + \tfrac12(2)(2^2) = 37.5 + 4 = 41.5$ J.
KE after $= \tfrac12(3)(1^2) + \tfrac12(2)(4^2) = 1.5 + 16 = 17.5$ J.
Loss $= 41.5 - 17.5 = 24$ J. **24 J** (24.0 J) [3]
:::

:::example
A particle of mass 5 kg is projected with speed 12 m s$^{-1}$ up a line of greatest slope of a rough plane inclined at $25^\circ$ to the horizontal. The coefficient of friction between the particle and the plane is 0.3.

Use the work–energy principle to find the distance the particle travels up the plane before coming to instantaneous rest. **(7)**

**Solution**

Perpendicular to the plane: $R = 5g\cos 25^\circ = 44.40\ldots$ N.
Friction is limiting while the particle slides: $F = 0.3R = 13.32\ldots$ N, acting down the plane.

Let the distance be $d$ m. Then:
- loss of KE $= \tfrac12(5)(12^2) - 0 = 360$ J;
- gain of PE $= 5g \times d\sin 25^\circ = 20.70\ldots d$ J;
- work done against friction $= 13.32\ldots d$ J.

Work–energy: loss of KE = gain of PE + work done against friction:
$$360 = 20.70\ldots d + 13.32\ldots d = 34.03\ldots d \quad\Rightarrow\quad d = 10.57\ldots$$
**10.6 m** [7]
:::

:::example
A car of mass 1200 kg has an engine with a maximum power of 36 kW. When the car moves, it experiences a constant resistance of magnitude 900 N.

(a) Find the maximum speed of the car on a straight horizontal road. **(2)**

(b) Find the acceleration of the car on the horizontal road when it is working at maximum power and moving at 20 m s$^{-1}$. **(3)**

(c) The car moves up a straight road inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \frac{1}{20}$. The resistance is unchanged. Find the maximum speed of the car up this road. **(3)**

**Solution**

(a) At maximum speed, $F = 900$ N. $P = Fv$: $36\,000 = 900v$, so $v = 40$. **40 m s$^{-1}$** (40.0) [2]

(b) $F = \dfrac{36\,000}{20} = 1800$ N. Newton's second law: $1800 - 900 = 1200a$, so $a = 0.75$. **0.75 m s$^{-2}$** (0.750) [3]

(c) At maximum speed, $F = 900 + 1200g\sin\theta = 900 + 588 = 1488$ N. $v = \dfrac{36\,000}{1488} = 24.19\ldots$ **24.2 m s$^{-1}$** [3]
:::

## Common mistakes

:::warning
- Not choosing a positive direction, so a velocity that reverses keeps the wrong sign in the momentum equation or impulse.
- Assuming kinetic energy is conserved in a collision. Only momentum is conserved; work out each KE separately.
- In work–energy, using the distance along a slope as the height ($h = s\sin\theta$), or forgetting to include either the PE term or the work against resistance.
- Using $P = Fv$ with the resistance as $F$ when the vehicle is accelerating. $F$ is the **driving force**; it equals the resistance only at maximum (constant) speed on a level road.
- Mixing kW and W, or kJ and J.
:::

## Practice questions

You may use a calculator. Take $g = 9.8$ m s$^{-2}$. Collisions take place on a smooth horizontal surface unless stated otherwise.

:::exercise (4 marks)
A particle $A$ of mass 0.4 kg moves with speed 6 m s$^{-1}$ towards a particle $B$ of mass 0.6 kg, which is at rest. The particles collide and coalesce.

(a) Find the speed of the combined particle immediately after the collision. **(2)**

(b) Find the magnitude of the impulse exerted on $B$ in the collision. **(2)**

::solution
(a) Momentum: $0.4 \times 6 + 0 = (0.4 + 0.6)v$, so $v = 2.4$. **2.4 m s$^{-1}$** (2.40)

(b) Impulse on $B$ = change in momentum of $B$ = $0.6 \times 2.4 - 0 = 1.44$. **1.44 N s**

**Mark scheme**

- (a) M1: conservation of momentum with combined mass 1 kg. A1: 2.4 m s$^{-1}$.
- (b) M1: impulse = $m(v - u)$ for $B$ (or for $A$). A1: 1.44 N s.
:::

:::exercise (6 marks)
A ball of mass 0.15 kg moves horizontally with speed 12 m s$^{-1}$ and hits a vertical wall at right angles. It rebounds along the same line with speed 8 m s$^{-1}$.

(a) Find the magnitude of the impulse exerted on the ball by the wall. **(2)**

(b) The ball is in contact with the wall for 0.05 s. Find the magnitude of the average force exerted by the wall on the ball. **(2)**

(c) Find the kinetic energy lost by the ball in the impact. **(2)**

::solution
Take the direction away from the wall as positive: $u = -12$, $v = 8$.

(a) $I = 0.15(8 - (-12)) = 0.15 \times 20 = 3$. **3 N s** (3.00)

(b) $F = \dfrac{I}{t} = \dfrac{3}{0.05} = 60$. **60 N** (60.0)

(c) Loss $= \tfrac12(0.15)(12^2) - \tfrac12(0.15)(8^2) = 10.8 - 4.8 = 6$. **6 J** (6.00)

**Mark scheme**

- (a) M1: $m(v - u)$ with opposite signs for the two velocities. A1: 3 N s.
- (b) M1: $Ft = I$. A1: 60 N.
- (c) M1: difference of two KEs. A1: 6 J.
:::

:::exercise (6 marks)
A block of mass 4 kg is at rest on a rough horizontal floor. It is pulled along the floor by a constant horizontal force of magnitude 30 N. The coefficient of friction between the block and the floor is 0.25. The block is modelled as a particle.

(a) Find the work done by the 30 N force as the block moves 8 m. **(1)**

(b) Find the work done against friction as the block moves 8 m. **(2)**

(c) Use the work–energy principle to find the speed of the block when it has moved 8 m. **(3)**

::solution
(a) $W = 30 \times 8 = 240$. **240 J**

(b) $R = 4g = 39.2$ N, so friction $F = 0.25 \times 39.2 = 9.8$ N. Work against friction $= 9.8 \times 8 = 78.4$. **78.4 J**

(c) Work–energy: gain in KE = work by the pulling force − work against friction:
$$\tfrac12(4)v^2 = 240 - 78.4 = 161.6 \quad\Rightarrow\quad v^2 = 80.8 \quad\Rightarrow\quad v = 8.988\ldots$$
**8.99 m s$^{-1}$**

**Mark scheme**

- (a) B1: 240 J.
- (b) M1: $F = \mu R$ with $R = 4g$. A1: 78.4 J.
- (c) M1: work–energy equation with three terms. A1ft: correct equation. A1: 8.99 m s$^{-1}$.
:::

:::exercise (7 marks)
Two particles $P$ and $Q$ have masses 2 kg and $m$ kg. They move towards each other along the same straight line, $P$ with speed 4 m s$^{-1}$ and $Q$ with speed 3 m s$^{-1}$, and collide directly. As a result of the collision the direction of motion of each particle is reversed. Immediately after the collision $P$ has speed 2 m s$^{-1}$ and $Q$ has speed 1 m s$^{-1}$.

(a) Find the value of $m$. **(3)**

(b) Find the magnitude of the impulse exerted on $P$ in the collision. **(2)**

(c) Find the loss of kinetic energy in the collision. **(2)**

::solution
Take the original direction of $P$ as positive. Before: $u_P = 4$, $u_Q = -3$. After (both reversed): $v_P = -2$, $v_Q = 1$.

(a) $2(4) + m(-3) = 2(-2) + m(1)$, so $8 - 3m = -4 + m$, giving $4m = 12$ and $m = 3$.
**$m = 3$**

(b) Impulse on $P$ = $2(-2) - 2(4) = -12$. Magnitude **12 N s**.

(c) KE before $= \tfrac12(2)(16) + \tfrac12(3)(9) = 16 + 13.5 = 29.5$ J. KE after $= \tfrac12(2)(4) + \tfrac12(3)(1) = 4 + 1.5 = 5.5$ J. Loss $= 24$ J.
**24 J** (24.0 J)

**Mark scheme**

- (a) M1: conservation of momentum with all four terms. A1: correct signs throughout. A1: $m = 3$.
- (b) M1: $m(v - u)$ for $P$ with correct signs. A1: 12 N s.
- (c) M1: KE before − KE after. A1: 24 J.
:::

:::exercise (7 marks)
A lorry of mass 8000 kg moves along a straight horizontal road. The resistance to its motion has constant magnitude 2400 N. The maximum speed of the lorry on this road is 25 m s$^{-1}$.

(a) Find the maximum power of the lorry's engine, in kW. **(2)**

(b) The engine works at this maximum power. Find the acceleration of the lorry when its speed is 15 m s$^{-1}$. **(3)**

The lorry now moves up a straight road inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \frac{1}{40}$. The resistance is unchanged and the engine works at the same maximum power.

(c) Find the maximum speed of the lorry up this road. **(2)**

::solution
(a) At maximum speed, driving force = resistance = 2400 N. $P = Fv = 2400 \times 25 = 60\,000$ W.
**60 kW** (60.0 kW)

(b) $F = \dfrac{60\,000}{15} = 4000$ N. Newton's second law: $4000 - 2400 = 8000a$, so $a = 0.2$.
**0.2 m s$^{-2}$** (0.200)

(c) At maximum speed: $F = 2400 + 8000g \times \frac{1}{40} = 2400 + 1960 = 4360$ N. $v = \dfrac{60\,000}{4360} = 13.76\ldots$
**13.8 m s$^{-1}$**

**Mark scheme**

- (a) M1: $P = Fv$ with $F = 2400$. A1: 60 kW.
- (b) M1: $F = P/v$. M1: $F - 2400 = 8000a$. A1: 0.2 m s$^{-2}$.
- (c) M1: $\dfrac{60\,000}{v} = 2400 + 8000g\sin\theta$. A1: 13.8 m s$^{-1}$.
:::

:::exercise (8 marks)
A child of mass 25 kg slides from rest down a playground slide. The bottom of the slide is 5 m vertically below the top. The slide is modelled as smooth. At the bottom the child moves onto a rough horizontal mat with no change of speed. The coefficient of friction between the child and the mat is 0.4. The child is modelled as a particle.

(a) Use conservation of energy to find the speed of the child at the bottom of the slide. **(3)**

(b) Use the work–energy principle to find the distance the child slides along the mat before coming to rest. **(3)**

(c) Explain why the answer to (b) would be the same for a child of any mass. **(1)**

(d) Give one reason why the answer to (a) is likely to be an overestimate in practice. **(1)**

::solution
(a) Loss of PE = gain of KE: $25g \times 5 = \tfrac12(25)v^2$, so $v^2 = 98$ and $v = 9.899\ldots$
**9.90 m s$^{-1}$**

(b) On the mat $R = 25g$, so friction $F = 0.4 \times 25g = 98$ N. Work done against friction = loss of KE:
$$98d = \tfrac12(25)(98) = 1225 \quad\Rightarrow\quad d = 12.5.$$
**12.5 m**

(c) Both the KE at the bottom ($\tfrac12 m \cdot 2g \cdot 5$) and the friction force ($0.4mg$) are proportional to $m$, so $m$ cancels: $d = \dfrac{5}{0.4} = 12.5$ m for any mass.

(d) The slide is not really smooth (there is friction on the slide) / air resistance acts, so some energy is lost and the speed is less.

**Mark scheme**

- (a) M1: PE lost = KE gained. A1: correct equation. A1: 9.90 m s$^{-1}$.
- (b) M1: friction $0.4 \times 25g$. M1: work against friction = KE lost. A1: 12.5 m.
- (c) B1: $m$ cancels (both terms proportional to mass).
- (d) B1: friction on the slide or air resistance.
:::

:::exercise (8 marks)
A car of mass 900 kg moves up a straight road from $A$ to $B$, where $AB = 400$ m. The road is inclined at an angle $\theta$ to the horizontal, where $\sin\theta = 0.05$. The speed of the car at $A$ is 20 m s$^{-1}$ and its speed at $B$ is 12 m s$^{-1}$. The resistance to the motion of the car, from friction and air resistance, has constant magnitude 500 N.

(a) Find the loss of kinetic energy of the car as it moves from $A$ to $B$. **(2)**

(b) Find the gain in gravitational potential energy of the car as it moves from $A$ to $B$. **(2)**

(c) Find the work done by the car's engine as the car moves from $A$ to $B$. **(3)**

(d) The car takes 25 s to travel from $A$ to $B$. Find the average rate at which the engine does work. **(1)**

::solution
(a) Loss of KE $= \tfrac12(900)(20^2) - \tfrac12(900)(12^2) = 180\,000 - 64\,800 = 115\,200$.
**115 200 J** (115 kJ)

(b) Height gained $= 400 \times 0.05 = 20$ m. Gain of PE $= 900 \times 9.8 \times 20 = 176\,400$.
**176 400 J** (176 kJ)

(c) Work–energy: work by engine = gain of PE − loss of KE + work against resistance:
$$W = 176\,400 - 115\,200 + 500 \times 400 = 261\,200.$$
**261 200 J** (261 kJ)

(d) Average power $= \dfrac{261\,200}{25} = 10\,448$ W. **10.4 kW**

**Mark scheme**

- (a) M1: difference of KEs. A1: 115 200 J.
- (b) M1: $mgh$ with $h = 400\sin\theta$. A1: 176 400 J.
- (c) M1: work–energy equation with all three energy terms. A1: correct signs. A1: 261 200 J.
- (d) B1ft: 10.4 kW.
:::

:::exercise (9 marks)
Three particles $A$, $B$ and $C$, of masses 2 kg, 3 kg and 1 kg respectively, lie at rest in a straight line on a smooth horizontal surface, with $B$ between $A$ and $C$. Particle $A$ is projected towards $B$ with speed 5 m s$^{-1}$. After $A$ collides with $B$, particle $A$ continues in the same direction with speed 1 m s$^{-1}$.

(a) Find the speed of $B$ immediately after this collision. **(2)**

Particle $B$ then collides with $C$ and the two particles coalesce.

(b) Find the speed of the combined particle. **(2)**

(c) Find the total kinetic energy lost in the two collisions. **(3)**

(d) Explain why there are no further collisions. **(2)**

::solution
Take the direction from $A$ towards $C$ as positive.

(a) $2 \times 5 = 2 \times 1 + 3v_B$, so $v_B = \dfrac{8}{3} = 2.666\ldots$ **2.67 m s$^{-1}$**

(b) $3 \times \dfrac83 = (3 + 1)w$, so $w = 2$. **2 m s$^{-1}$** (2.00)

(c) KE at start $= \tfrac12(2)(5^2) = 25$ J. KE at end $= \tfrac12(2)(1^2) + \tfrac12(4)(2^2) = 1 + 8 = 9$ J. Total loss $= 16$ J.
**16 J** (16.0 J)

(d) After both collisions all particles move in the positive direction: $A$ at 1 m s$^{-1}$ and the combined particle at 2 m s$^{-1}$. The combined particle is ahead of $A$ and moving faster, so $A$ never catches it up and there are no more collisions.

**Mark scheme**

- (a) M1: conservation of momentum. A1: 2.67 m s$^{-1}$ (or $\tfrac83$).
- (b) M1: momentum with combined mass 4 kg. A1: 2 m s$^{-1}$.
- (c) M1: KE before and after (either collision or overall). M1: finds total loss. A1: 16 J.
- (d) M1: compares velocities of $A$ and the combined particle (same direction). A1: $1 < 2$, so no further collision.
:::

:::exercise (9 marks)
A sledge of mass 25 kg is pulled up a line of greatest slope of a rough slope inclined at $15^\circ$ to the horizontal by a rope parallel to the slope. The tension in the rope is constant, of magnitude 150 N. The coefficient of friction between the sledge and the slope is 0.2. The sledge starts from rest at $A$ and passes through $B$, where $AB = 20$ m. The sledge is modelled as a particle and the rope as light and inextensible.

(a) Find the work done by the tension as the sledge moves from $A$ to $B$. **(1)**

(b) Find the work done against friction as the sledge moves from $A$ to $B$. **(3)**

(c) Find the gain in gravitational potential energy of the sledge from $A$ to $B$. **(2)**

(d) Find the speed of the sledge at $B$. **(3)**

::solution
(a) $W = 150 \times 20 = 3000$. **3000 J**

(b) $R = 25g\cos 15^\circ = 236.6\ldots$ N; friction $F = 0.2R = 47.33\ldots$ N. Work against friction $= 47.33\ldots \times 20 = 946.6\ldots$
**947 J**

(c) Height gained $= 20\sin 15^\circ = 5.176\ldots$ m. Gain of PE $= 25 \times 9.8 \times 5.176\ldots = 1268.2\ldots$
**1270 J** (1268 J)

(d) Work–energy: $\tfrac12(25)v^2 = 3000 - 946.6\ldots - 1268.2\ldots = 785.1\ldots$, so $v^2 = 62.81\ldots$ and $v = 7.925\ldots$
**7.93 m s$^{-1}$**

**Mark scheme**

- (a) B1: 3000 J.
- (b) M1: $R = 25g\cos 15^\circ$. M1: $F = 0.2R$, times 20. A1: 947 J.
- (c) M1: $mg \times 20\sin 15^\circ$. A1: 1270 J.
- (d) M1: work–energy equation with all terms. A1ft: KE $= 785$ J. A1: 7.93 m s$^{-1}$.
:::

:::exercise (11 marks)
A cyclist and her bicycle have a combined mass of 80 kg. When moving at speed $v$ m s$^{-1}$, the cyclist experiences a resistance to motion of magnitude $kv$ newtons, where $k$ is a constant. On a straight horizontal road the cyclist can reach a maximum speed of 12 m s$^{-1}$ when working at a rate of 288 W.

(a) Show that $k = 2$. **(3)**

The cyclist now rides up a straight road inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \frac{1}{28}$, working at a rate of 400 W.

(b) Show that the maximum speed $v$ m s$^{-1}$ up this road satisfies $v^2 + 14v - 200 = 0$, and hence find this maximum speed. **(5)**

(c) The cyclist returns to the horizontal road and works at 288 W. Find her acceleration at the instant when her speed is 5 m s$^{-1}$. **(3)**

::solution
(a) At maximum speed on the level, driving force = resistance. Driving force $= \dfrac{288}{12} = 24$ N, and resistance $= 12k$. So $12k = 24$ and $k = 2$ ✓

(b) Up the slope at maximum speed $v$: driving force $= \dfrac{400}{v}$, resistance $= 2v$, component of weight down the slope $= 80g \times \frac{1}{28} = 28$ N. With zero acceleration:
$$\frac{400}{v} = 2v + 28 \quad\Rightarrow\quad 2v^2 + 28v - 400 = 0 \quad\Rightarrow\quad v^2 + 14v - 200 = 0 ✓$$
$$v = \frac{-14 + \sqrt{196 + 800}}{2} = \frac{-14 + 31.55\ldots}{2} = 8.779\ldots$$
(rejecting the negative root). **8.78 m s$^{-1}$**

(c) Driving force $= \dfrac{288}{5} = 57.6$ N; resistance $= 2 \times 5 = 10$ N. $57.6 - 10 = 80a$, so $a = 0.595$.
**0.595 m s$^{-2}$**

**Mark scheme**

- (a) M1: $F = P/v = 24$. M1: sets driving force equal to $kv$ at maximum speed. A1: $k = 2$ shown.
- (b) M1: driving force $400/v$. B1: weight component $80g/28 = 28$ N. M1: equation with zero acceleration and three forces. A1: given quadratic obtained. A1: 8.78 m s$^{-1}$.
- (c) M1: $F = 288/5$. M1: $F - 2v = 80a$. A1: 0.595 m s$^{-2}$.
:::

:::exercise (12 marks)
A particle $A$ of mass 0.5 kg slides along a rough horizontal floor. The coefficient of friction between each particle and the floor is 0.2. Particle $A$ passes through the point $P$ with speed 7 m s$^{-1}$ and then travels 2.5 m in a straight line to collide directly with a particle $B$ of mass 1.5 kg, which is at rest. Immediately after the collision $A$ moves back towards $P$ with speed 1.2 m s$^{-1}$.

(a) Use the work–energy principle to find the speed of $A$ immediately before the collision. **(3)**

(b) Find the speed of $B$ immediately after the collision. **(3)**

(c) Find the magnitude of the impulse exerted on $A$ in the collision. **(2)**

(d) Find the distance travelled by $B$ after the collision before it comes to rest. **(3)**

(e) Determine whether $A$ comes to rest before it reaches $P$. **(1)**

::solution
Friction on each particle: $F = 0.2mg$, so the deceleration from friction alone is $0.2g = 1.96$ m s$^{-2}$.

(a) Friction on $A$: $0.2 \times 0.5g = 0.98$ N. Work–energy over 2.5 m:
$$\tfrac12(0.5)(7^2) - \tfrac12(0.5)v^2 = 0.98 \times 2.5 \quad\Rightarrow\quad 12.25 - 0.25v^2 = 2.45 \quad\Rightarrow\quad v^2 = 39.2.$$
$v = 6.260\ldots$ **6.26 m s$^{-1}$**

(b) Take the direction from $P$ to $B$ as positive. Momentum (friction gives negligible impulse during the very short collision):
$$0.5 \times 6.260\ldots + 0 = 0.5(-1.2) + 1.5v_B \quad\Rightarrow\quad v_B = \frac{3.130\ldots + 0.6}{1.5} = 2.486\ldots$$
**2.49 m s$^{-1}$**

(c) Impulse on $A$ $= 0.5(-1.2 - 6.260\ldots) = -3.730\ldots$. Magnitude **3.73 N s**.

(d) Friction on $B$: $0.2 \times 1.5g = 2.94$ N. Work against friction = loss of KE:
$$2.94d = \tfrac12(1.5)(2.486\ldots^2) = 4.638\ldots \quad\Rightarrow\quad d = 1.577\ldots$$
**1.58 m**

(e) $A$ stops when $0.98s = \tfrac12(0.5)(1.2^2) = 0.36$, so $s = 0.367$ m. Since $0.367 < 2.5$, **$A$ comes to rest before reaching $P$**.

**Mark scheme**

- (a) M1: friction $0.2 \times 0.5g$. M1: work–energy with KE change and work against friction. A1: 6.26 m s$^{-1}$.
- (b) M1: conservation of momentum. A1: correct signs ($-1.2$ for $A$). A1ft: 2.49 m s$^{-1}$.
- (c) M1: $m(v - u)$ for $A$ (or for $B$). A1: 3.73 N s.
- (d) M1: friction $0.2 \times 1.5g$. M1: work against friction = KE of $B$. A1: 1.58 m.
- (e) B1: stopping distance 0.367 m compared with 2.5 m, with conclusion.
:::

:::exercise (12 marks)
A car of mass 1100 kg tows a trailer of mass 400 kg along a straight horizontal road. The tow bar joining them is light, rigid and horizontal. The resistances to motion of the car and the trailer are constant, of magnitudes 600 N and 300 N respectively. The car's engine has a maximum power of 30 kW.

(a) Find the maximum speed of the car and trailer on the horizontal road. **(2)**

(b) With the engine working at 30 kW, find the acceleration of the car and trailer and the tension in the tow bar when their speed is 20 m s$^{-1}$. **(4)**

The car and trailer now move up a straight road inclined at an angle $\theta$ to the horizontal, where $\sin\theta = \frac{1}{35}$, at a constant speed of 15 m s$^{-1}$. The resistances are unchanged.

(c) Find the rate at which the engine is working, in kW. **(3)**

While the car and trailer are moving up this road at 15 m s$^{-1}$, the tow bar breaks.

(d) Use the work–energy principle to find the distance the trailer travels up the road after the tow bar breaks, before it comes to instantaneous rest. **(3)**

::solution
(a) At maximum speed the driving force equals the total resistance, $600 + 300 = 900$ N. $v = \dfrac{30\,000}{900} = 33.33\ldots$
**33.3 m s$^{-1}$**

(b) Driving force $= \dfrac{30\,000}{20} = 1500$ N.
Whole system: $1500 - 900 = 1500a$, so $a = 0.4$ m s$^{-2}$.
Trailer: $T - 300 = 400 \times 0.4$, so $T = 460$ N.
**$a = 0.4$ m s$^{-2}$ (0.400), tension 460 N**

(c) Constant speed, so driving force $= 900 + 1500g \times \frac{1}{35} = 900 + 420 = 1320$ N. Power $= 1320 \times 15 = 19\,800$ W.
**19.8 kW**

(d) After the tow bar breaks, the forces doing work against the trailer's motion are its resistance (300 N) and the weight component $400g \times \frac{1}{35} = 112$ N. Work–energy:
$$\tfrac12(400)(15^2) = (300 + 112)d \quad\Rightarrow\quad 45\,000 = 412d \quad\Rightarrow\quad d = 109.2\ldots$$
(Equivalently: KE lost = work against resistance + PE gained, with PE gained $= 400g \times \frac{d}{35}$.)
**109 m**

**Mark scheme**

- (a) M1: $P = Fv$ with $F = 900$. A1: 33.3 m s$^{-1}$.
- (b) M1: Newton's second law for the whole system with $F = 1500$. A1: $a = 0.4$. M1: Newton's second law for the trailer (or car) alone. A1: $T = 460$ N.
- (c) M1: driving force includes $1500g\sin\theta$. A1: 1320 N. A1: 19.8 kW.
- (d) M1: work–energy with KE lost, work against resistance and PE gained. A1: correct equation. A1: 109 m.
:::

</div>
