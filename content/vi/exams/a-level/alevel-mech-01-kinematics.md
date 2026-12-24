---
title: A-level Cơ học 1: chuyển động thẳng
description: "Gói luyện A-level, công thức suvat, đồ thị vận tốc, gia tốc biến đổi: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 70
type: pack
textlang: en
---

Bạn chọn chiều dương và ghi năm đại lượng ra giấy trước khi chọn công thức. Thói quen nhỏ này cứu được rất nhiều dấu trừ.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Motion in a straight line: the constant acceleration (*suvat*) equations, vertical motion under gravity, speed–time and velocity–time graphs, and motion with variable acceleration using calculus.

Take $g = 9.8\ \text{m s}^{-2}$ throughout and give answers to 3 significant figures unless a question says otherwise.

## Key ideas

**Quantities and units**

| Quantity | Symbol | Unit | Scalar or vector |
|---|---|---|---|
| displacement | $s$ (or $x$) | m | vector (has a sign in 1D) |
| distance | — | m | scalar (never negative) |
| initial / final velocity | $u$, $v$ | $\text{m s}^{-1}$ | vector |
| speed | — | $\text{m s}^{-1}$ | scalar, $=\lvert v\rvert$ |
| acceleration | $a$ | $\text{m s}^{-2}$ | vector |
| time | $t$ | s | scalar |

Choose a positive direction at the start and stick to it. A deceleration of $3\ \text{m s}^{-2}$ is $a = -3$ if the positive direction is the direction of motion.

**Constant acceleration (suvat) equations**

$$v = u + at \qquad s = ut + \tfrac12 at^2 \qquad s = vt - \tfrac12 at^2$$
$$v^2 = u^2 + 2as \qquad s = \tfrac12(u+v)t$$

Each equation leaves out one of $s, u, v, a, t$. List the three quantities you know and the one you want, then choose the equation that leaves out the fifth.

**Vertical motion under gravity**

- Model the object as a particle moving freely under gravity: no air resistance, no spin, constant $g$.
- Take up as positive: then $a = -9.8$. At the highest point $v = 0$.
- A quadratic in $t$ often has two positive roots: the object passes the same height on the way up and on the way down.
- An object released from something that is moving (a balloon, a lift) starts with the velocity of that object.

**Graphs**

- Velocity–time graph: gradient $=$ acceleration; signed area between the graph and the $t$-axis $=$ displacement; total area (all taken positive) $=$ distance.
- Speed–time graph: gradient gives the magnitude of acceleration; area $=$ distance.
- Displacement–time graph: gradient $=$ velocity.
- When sketching, label axes, key values (speeds, times) and use straight lines for constant acceleration.

**Variable acceleration (calculus)**

$$v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}, \qquad x = \int v\,dt, \qquad v = \int a\,dt$$

- Use the initial conditions to find each constant of integration.
- The particle is (instantaneously) at rest when $v = 0$. Maximum or minimum velocity occurs when $a = 0$.
- **Distance travelled**: find where $v = 0$ inside the interval, work out the displacement at those times, and add the sizes of each separate piece. Never just integrate across a change of direction.
- The suvat equations are only valid when $a$ is constant. If $a$ depends on $t$, use calculus.

**Writing answers**

State the positive direction, quote the equation, substitute, then give the answer with units to 3 s.f. Give a direction with a velocity (for example "$4.67\ \text{m s}^{-1}$ upwards").

## Worked examples

:::example
A cyclist moves along a straight horizontal path with constant acceleration. The cyclist passes a post $P$ with speed $3\ \text{m s}^{-1}$ and passes a second post $Q$, $40$ m beyond $P$, with speed $11\ \text{m s}^{-1}$.

(a) Find the acceleration of the cyclist. (3)

(b) Find the time taken to travel from $P$ to $Q$. (2)

**Solution**

(a) $u = 3$, $v = 11$, $s = 40$, $a = ?$. Use $v^2 = u^2 + 2as$: **[M1]**

$$121 = 9 + 2a(40) \;\Rightarrow\; 80a = 112 \quad\textbf{[A1]}$$

$$a = 1.4\ \text{m s}^{-2} \quad\textbf{[A1]}$$

(b) $v = u + at$: $11 = 3 + 1.4t$ **[M1]**, so $t = \dfrac{8}{1.4} = 5.714\ldots$, i.e. **$t = 5.71$ s** **[A1]**.

(Check with $s = \tfrac12(u+v)t = \tfrac12(14)(5.714) = 40$ ✓.)
:::

:::example
A ball is thrown vertically upwards with speed $14.7\ \text{m s}^{-1}$ from a point $A$ which is $2.5$ m above horizontal ground. The ball is modelled as a particle moving freely under gravity.

(a) Find the greatest height above the ground reached by the ball. (3)

(b) Find the time from leaving $A$ until the ball hits the ground. (4)

**Solution**

Take upwards as positive, so $a = -9.8$.

(a) At the highest point $v = 0$. $v^2 = u^2 + 2as$: $0 = 14.7^2 - 2(9.8)s$ **[M1]**

$s = \dfrac{216.09}{19.6} = 11.025$ m above $A$ **[A1]**

Height above ground $= 11.025 + 2.5 = 13.525$, so **$13.5$ m** **[A1]**.

(b) The ground is $2.5$ m below $A$, so $s = -2.5$. $s = ut + \tfrac12 at^2$: **[M1]**

$$-2.5 = 14.7t - 4.9t^2 \;\Rightarrow\; 4.9t^2 - 14.7t - 2.5 = 0 \quad\textbf{[A1]}$$

$$t = \frac{14.7 \pm \sqrt{14.7^2 + 4(4.9)(2.5)}}{2(4.9)} = \frac{14.7 \pm \sqrt{265.09}}{9.8} \quad\textbf{[dM1]}$$

The negative root is rejected, so $t = 3.1614\ldots$, **$t = 3.16$ s** **[A1]**.
:::

:::example
A particle $P$ moves along the $x$-axis. At time $t$ seconds its velocity is $v\ \text{m s}^{-1}$ where
$$v = 3t^2 - 12t + 9, \qquad 0 \le t \le 4.$$
At $t = 0$, $P$ is at the origin $O$.

(a) Find the values of $t$ at which $P$ is instantaneously at rest. (2)

(b) Find the total distance travelled by $P$ for $0 \le t \le 4$. (5)

**Solution**

(a) $3t^2 - 12t + 9 = 0 \Rightarrow 3(t-1)(t-3) = 0$ **[M1]**, so **$t = 1$ and $t = 3$** **[A1]**.

(b) $x = \int (3t^2 - 12t + 9)\,dt = t^3 - 6t^2 + 9t + c$ **[M1]**. At $t = 0$, $x = 0$ so $c = 0$ **[A1]**.

$x(1) = 4$, $x(3) = 0$, $x(4) = 4$ **[M1]** (displacements at the turning points and the end).

The particle goes out to $x = 4$, back to $x = 0$, then out to $x = 4$ again:
distance $= 4 + 4 + 4$ **[dM1]** $=$ **$12$ m** **[A1]**.

Note that the displacement at $t = 4$ is only $4$ m; integrating from $0$ to $4$ in one go would give the wrong distance.
:::

## Common mistakes

:::warning
- Mixing signs in vertical motion: if up is positive, $a = -9.8$ and a point below the start has negative $s$. Decide the direction once and keep it.
- Using suvat when the acceleration is not constant (for example when $v$ is given as a function of $t$). Use calculus instead.
- Giving displacement when the question asks for distance: split the motion wherever $v = 0$.
- Forgetting the constant of integration, or not using the initial conditions to find it.
- Rounding early. Keep full calculator values in later parts and round only the final answer to 3 s.f.
:::

## Practice questions

:::exercise (4 marks)
A car is travelling along a straight horizontal road at $24\ \text{m s}^{-1}$ when the driver applies the brakes. The car decelerates uniformly and comes to rest in $8$ s.

(a) Find the deceleration of the car. (2)

(b) Find the distance travelled by the car while braking. (2)

::solution
(a) $v = u + at$: $0 = 24 + 8a$, so $a = -3$. The deceleration is **$3\ \text{m s}^{-2}$**.

(b) $s = \tfrac12(u+v)t = \tfrac12(24 + 0)(8) = \boldsymbol{96}\ \textbf{m}$.

**Mark scheme**

- (a) M1: uses $v = u + at$ (or equivalent) with $u = 24$, $v = 0$, $t = 8$
- (a) A1: deceleration $3\ \text{m s}^{-2}$ (accept $a = -3$ with the direction made clear)
- (b) M1: complete method for distance, e.g. $\tfrac12(24+0)\times 8$
- (b) A1: $96$ m
:::

:::exercise (5 marks)
A small stone is released from rest from a point on a bridge directly above a river. It hits the water $2.4$ s later.

(a) Find the height of the point of release above the water. (2)

(b) Find the speed of the stone as it hits the water. (2)

(c) State one modelling assumption you have made about the stone. (1)

::solution
Take downwards as positive: $u = 0$, $a = 9.8$, $t = 2.4$.

(a) $s = ut + \tfrac12 at^2 = \tfrac12(9.8)(2.4)^2 = 28.224$, so **$28.2$ m**.

(b) $v = u + at = 9.8 \times 2.4 = 23.52$, so **$23.5\ \text{m s}^{-1}$**.

(c) For example: the stone is a particle (its size can be ignored); air resistance is ignored; the stone does not spin.

**Mark scheme**

- (a) M1: $s = \tfrac12(9.8)(2.4)^2$
- (a) A1: $28.2$ m (accept $28.224$)
- (b) M1: $v = 0 + 9.8 \times 2.4$ or $v^2 = 2(9.8)(28.224)$
- (b) A1: $23.5\ \text{m s}^{-1}$
- (c) B1: one correct assumption, e.g. no air resistance / stone is a particle / $g$ constant
:::

:::exercise (6 marks)
A particle moves with constant acceleration along a straight line $AB$, where $AB = 45$ m. It passes $A$ with speed $4\ \text{m s}^{-1}$, moving towards $B$, and reaches $B$ $5$ s later.

(a) Find the acceleration of the particle. (3)

(b) Find the speed of the particle at $B$. (1)

(c) The point $C$ is the midpoint of $AB$. Find the speed of the particle at $C$. (2)

::solution
(a) $s = 45$, $u = 4$, $t = 5$. $s = ut + \tfrac12 at^2$: $45 = 4(5) + \tfrac12 a(25)$, so $12.5a = 25$ and **$a = 2\ \text{m s}^{-2}$**.

(b) $v = u + at = 4 + 2(5) = \boldsymbol{14\ \text{m s}^{-1}}$.

(c) At $C$, $s = 22.5$. $v^2 = u^2 + 2as = 16 + 2(2)(22.5) = 106$, so $v = 10.2956\ldots$, **$10.3\ \text{m s}^{-1}$**.

**Mark scheme**

- (a) M1: uses $s = ut + \tfrac12at^2$ with $s = 45$, $u = 4$, $t = 5$
- (a) A1: correct equation $45 = 20 + 12.5a$
- (a) A1: $a = 2$
- (b) B1ft: $14\ \text{m s}^{-1}$ (follow through their $a$)
- (c) M1: $v^2 = 4^2 + 2a(22.5)$ with their $a$
- (c) A1: $10.3\ \text{m s}^{-1}$ (accept $\sqrt{106}$)
:::

:::exercise (6 marks)
A train starts from rest at station $X$. It accelerates uniformly for $30$ s until its speed is $18\ \text{m s}^{-1}$. It then travels at this constant speed for $T$ seconds and finally decelerates uniformly for $20$ s, coming to rest at station $Y$. The distance from $X$ to $Y$ is $2.25$ km.

(a) Sketch a speed–time graph for the journey, labelling the key values. (2)

(b) Find the value of $T$. (3)

(c) Find the deceleration of the train. (1)

::solution
(a) Sketch: a straight line from $(0, 0)$ up to $(30, 18)$; a horizontal line at speed $18$ from $t = 30$ to $t = 30 + T$; a straight line down to the $t$-axis at $t = 50 + T$. Axes labelled $t$ (s) and $v$ ($\text{m s}^{-1}$); $18$, $30$ and $T$ (or $30 + T$, $50 + T$) shown.

(b) Distance $=$ area under the graph:
$$\tfrac12(30)(18) + 18T + \tfrac12(20)(18) = 2250$$
$$270 + 18T + 180 = 2250 \;\Rightarrow\; 18T = 1800 \;\Rightarrow\; T = 100.$$
**$T = 100$**.

(c) Deceleration $= \dfrac{18}{20} = \boldsymbol{0.9\ \text{m s}^{-2}}$.

**Mark scheme**

- (a) B1: correct trapezium shape starting and ending on the $t$-axis
- (a) B1: $18$, $30$ and $T$ (or the times $30+T$, $50+T$) correctly marked
- (b) M1: uses area under the graph (three parts, or trapezium formula) set equal to $2250$ (units consistent)
- (b) A1: correct equation, e.g. $450 + 18T = 2250$
- (b) A1: $T = 100$
- (c) B1: $0.9\ \text{m s}^{-2}$
:::

:::exercise (7 marks)
A ball is projected vertically upwards from ground level with speed $19.6\ \text{m s}^{-1}$. It is modelled as a particle moving freely under gravity.

(a) Find the greatest height reached by the ball. (2)

(b) Find the length of time for which the ball is at least $14.7$ m above the ground. (4)

(c) Find the speed of the ball when it is $14.7$ m above the ground. (1)

::solution
Take upwards as positive, $a = -9.8$.

(a) $0 = 19.6^2 - 2(9.8)s$, so $s = \dfrac{384.16}{19.6} = \boldsymbol{19.6}\ \textbf{m}$.

(b) $14.7 = 19.6t - 4.9t^2 \Rightarrow 4.9t^2 - 19.6t + 14.7 = 0 \Rightarrow t^2 - 4t + 3 = 0 \Rightarrow (t-1)(t-3) = 0.$
So $t = 1$ (going up) and $t = 3$ (coming down). The ball is at least $14.7$ m high for $3 - 1 = \boldsymbol{2}\ \textbf{s}$.

(c) $v^2 = 19.6^2 - 2(9.8)(14.7) = 384.16 - 288.12 = 96.04$, so speed $= \boldsymbol{9.8\ \text{m s}^{-1}}$.

**Mark scheme**

- (a) M1: $0 = 19.6^2 - 2(9.8)s$
- (a) A1: $19.6$ m
- (b) M1: $14.7 = 19.6t - 4.9t^2$ (or $\pm$ consistent signs)
- (b) A1: correct three-term quadratic
- (b) dM1: solves to find two values of $t$ and subtracts
- (b) A1: $2$ s
- (c) B1: $9.8\ \text{m s}^{-1}$
:::

:::exercise (7 marks)
A particle $P$ moves along the $x$-axis. At time $t$ seconds, $t \ge 0$, its displacement from the origin $O$ is $x$ metres, where
$$x = t^3 - 9t^2 + 24t.$$

(a) Find expressions for the velocity and the acceleration of $P$ at time $t$. (2)

(b) Find the times at which $P$ is instantaneously at rest. (2)

(c) Find the total distance travelled by $P$ in the first $5$ seconds. (3)

::solution
(a) $v = \dfrac{dx}{dt} = 3t^2 - 18t + 24$, $\quad a = \dfrac{dv}{dt} = 6t - 18$.

(b) $3t^2 - 18t + 24 = 0 \Rightarrow t^2 - 6t + 8 = 0 \Rightarrow (t-2)(t-4) = 0$, so **$t = 2$ and $t = 4$**.

(c) $x(0) = 0$, $x(2) = 8 - 36 + 48 = 20$, $x(4) = 64 - 144 + 96 = 16$, $x(5) = 125 - 225 + 120 = 20$.
Distance $= 20 + (20 - 16) + (20 - 16) = \boldsymbol{28}\ \textbf{m}$.

**Mark scheme**

- (a) B1: $v = 3t^2 - 18t + 24$
- (a) B1ft: $a = 6t - 18$ (follow through their $v$)
- (b) M1: sets $v = 0$ and solves the quadratic
- (b) A1: $t = 2$ and $t = 4$
- (c) M1: finds $x$ at $t = 2$, $4$ and $5$
- (c) dM1: adds the sizes of the separate stages
- (c) A1: $28$ m
:::

:::exercise (8 marks)
A straight horizontal road passes a marker post $P$. Car $A$ passes $P$ travelling at a constant speed of $20\ \text{m s}^{-1}$. At the instant $A$ passes $P$, car $B$ starts from rest at $P$ and moves in the same direction as $A$. Car $B$ accelerates uniformly at $2.5\ \text{m s}^{-2}$ until its speed is $30\ \text{m s}^{-1}$ and then continues at this constant speed.

(a) Find the time taken for $B$ to reach $30\ \text{m s}^{-1}$. (1)

(b) Show that $B$ has not caught up with $A$ by this time. (2)

(c) Find the time, measured from the instant $A$ passes $P$, at which $B$ draws level with $A$. (4)

(d) Find the distance from $P$ at which this happens. (1)

::solution
(a) $30 = 0 + 2.5t$, so **$t = 12$ s**.

(b) At $t = 12$: $A$ has travelled $20 \times 12 = 240$ m; $B$ has travelled $\tfrac12(2.5)(12^2) = 180$ m. Since $180 < 240$, $B$ is still behind $A$.

(c) For $t > 12$: distance of $B$ from $P$ $= 180 + 30(t - 12)$; distance of $A$ $= 20t$.
$$180 + 30(t - 12) = 20t \;\Rightarrow\; 30t - 180 = 20t \;\Rightarrow\; t = 18.$$
**$t = 18$ s**.

(d) $20 \times 18 = \boldsymbol{360}\ \textbf{m}$.

**Mark scheme**

- (a) B1: $12$ s
- (b) M1: finds both distances at $t = 12$ (or one distance and compares correctly)
- (b) A1: $240$ m and $180$ m with a correct conclusion
- (c) M1: expression for $B$'s distance for $t > 12$ (two-stage)
- (c) M1: equates to $20t$
- (c) A1: correct equation, e.g. $180 + 30(t-12) = 20t$
- (c) A1: $t = 18$
- (d) B1: $360$ m
:::

:::exercise (8 marks)
A particle $P$ moves in a straight line. At time $t$ seconds its acceleration is $(6 - 2t)\ \text{m s}^{-2}$. When $t = 0$, $P$ is at rest at the point $O$ on the line.

(a) Find the velocity of $P$ at time $t$. (2)

(b) Find the greatest speed of $P$ in the interval $0 \le t \le 6$. (2)

(c) Find the value of $T$, $T > 0$, at which $P$ is next instantaneously at rest. (1)

(d) Find the distance of $P$ from $O$ at time $T$. (3)

::solution
(a) $v = \int (6 - 2t)\,dt = 6t - t^2 + c$. At $t = 0$, $v = 0$ so $c = 0$: **$v = 6t - t^2$**.

(b) Greatest speed when $a = 0$: $6 - 2t = 0$, $t = 3$; $v = 18 - 9 = \boldsymbol{9\ \text{m s}^{-1}}$. (For $0 \le t \le 6$, $v \ge 0$, and the end values are $0$, so this is the greatest speed.)

(c) $6t - t^2 = 0 \Rightarrow t(6 - t) = 0$, so **$T = 6$**.

(d) $x = \int (6t - t^2)\,dt = 3t^2 - \tfrac13 t^3 + k$, with $x = 0$ at $t = 0$, so $k = 0$.
$x(6) = 108 - 72 = \boldsymbol{36}\ \textbf{m}$. (Since $v \ge 0$ throughout, this displacement is also the distance from $O$.)

**Mark scheme**

- (a) M1: integrates $a$ (powers increased by one)
- (a) A1: $v = 6t - t^2$ (constant shown to be $0$)
- (b) M1: sets $a = 0$ (or completes the square on $v$)
- (b) A1: $9\ \text{m s}^{-1}$
- (c) B1: $T = 6$
- (d) M1: integrates $v$
- (d) dM1: substitutes $t = 6$ (limits $0$ and $6$)
- (d) A1: $36$ m
:::

:::exercise (9 marks)
A ball $A$ is thrown vertically upwards from ground level with speed $21\ \text{m s}^{-1}$. At the same instant a second ball $B$ is released from rest at a point $35$ m vertically above the point of projection of $A$. Both balls move freely under gravity along the same vertical line until they collide.

(a) Find the time at which the balls collide. (4)

(b) Find the height above the ground at which they collide. (2)

(c) Find the velocity of each ball immediately before the collision, stating whether each is moving upwards or downwards. (3)

::solution
Take upwards as positive with ground level as zero height.

(a) Height of $A$: $h_A = 21t - 4.9t^2$. Height of $B$: $h_B = 35 - 4.9t^2$.
They collide when $h_A = h_B$: $21t - 4.9t^2 = 35 - 4.9t^2 \Rightarrow 21t = 35$, so $t = \tfrac53 = 1.666\ldots$, **$t = 1.67$ s**.

(b) $h_B = 35 - 4.9\left(\tfrac53\right)^2 = 35 - 13.611\ldots = 21.388\ldots$, **$21.4$ m**.

(c) $v_A = 21 - 9.8\left(\tfrac53\right) = 4.666\ldots$, so $A$: **$4.67\ \text{m s}^{-1}$ upwards**.
$v_B = 0 - 9.8\left(\tfrac53\right) = -16.33\ldots$, so $B$: **$16.3\ \text{m s}^{-1}$ downwards**.

**Mark scheme**

- (a) M1: height (or displacement) expression for $A$ using $s = ut + \tfrac12 at^2$
- (a) M1: height expression for $B$ measured from the same level (or distance fallen)
- (a) dM1: equates heights (or sets distances fallen and risen to total $35$)
- (a) A1: $t = 1.67$ s (accept $\tfrac53$)
- (b) M1: substitutes their $t$ into either height expression
- (b) A1: $21.4$ m
- (c) M1: uses $v = u + at$ for either ball with their $t$
- (c) A1: $4.67\ \text{m s}^{-1}$ upwards
- (c) A1: $16.3\ \text{m s}^{-1}$ downwards
:::

:::exercise (11 marks)
A lift starts from rest at ground level and moves vertically upwards. It accelerates uniformly at $1.2\ \text{m s}^{-2}$ for $2.5$ s. It then moves at constant speed and finally decelerates uniformly at $0.75\ \text{m s}^{-2}$, coming to rest at a floor $40$ m above ground level.

(a) Find the greatest speed of the lift. (1)

(b) Sketch a velocity–time graph for the motion of the lift. (2)

(c) Find the time for which the lift is decelerating. (1)

(d) Find the total time taken for the journey. (4)

(e) Find the time, from the start, at which the lift has risen $20$ m. (3)

::solution
(a) $v = 0 + 1.2(2.5) = \boldsymbol{3\ \text{m s}^{-1}}$.

(b) Sketch: straight line from $(0, 0)$ to $(2.5, 3)$, horizontal line at $v = 3$, then a straight line down to the $t$-axis; the final line is less steep than the first. $3$ and $2.5$ marked.

(c) $0 = 3 - 0.75t$, so **$t = 4$ s**.

(d) Distance while accelerating $= \tfrac12(2.5)(3) = 3.75$ m. Distance while decelerating $= \tfrac12(4)(3) = 6$ m.
Distance at constant speed $= 40 - 3.75 - 6 = 30.25$ m, taking $\dfrac{30.25}{3} = 10.083\ldots$ s.
Total time $= 2.5 + 10.083\ldots + 4 = 16.583\ldots$, **$16.6$ s**.

(e) After $2.5$ s the lift has risen $3.75$ m. It needs a further $16.25$ m at $3\ \text{m s}^{-1}$, taking $\dfrac{16.25}{3} = 5.4166\ldots$ s. Time $= 2.5 + 5.4166\ldots = 7.9166\ldots$, **$7.92$ s**.
(This is during the constant-speed stage, since $3.75 + 30.25 = 34 > 20$.)

**Mark scheme**

- (a) B1: $3\ \text{m s}^{-1}$
- (b) B1: correct shape (three straight-line stages, starting and ending at $v = 0$, last stage less steep than first)
- (b) B1: $3$ and $2.5$ marked on the axes
- (c) B1: $4$ s
- (d) M1: finds distance for the accelerating or decelerating stage
- (d) A1: $3.75$ m and $6$ m
- (d) M1: subtracts from $40$ and divides by $3$ to find the constant-speed time
- (d) A1: $16.6$ s
- (e) M1: finds the remaining $16.25$ m (or $20 - 3.75$)
- (e) dM1: divides by $3$ and adds $2.5$
- (e) A1: $7.92$ s
:::

:::exercise (12 marks)
A particle moves along a straight line. At time $t$ seconds its velocity is $v\ \text{m s}^{-1}$, where
$$v = \begin{cases} 2t^2 - 10t + 12, & 0 \le t \le 4,\\[4pt] \dfrac{64}{t^2}, & t > 4. \end{cases}$$
When $t = 0$ the particle is at the point $O$.

(a) Find the values of $t$ for which the particle is instantaneously at rest. (2)

(b) Find the acceleration of the particle when $t = 1$. (2)

(c) Find the total distance travelled by the particle between $t = 0$ and $t = 4$. (4)

(d) Find the distance travelled between $t = 4$ and $t = 8$. (2)

(e) Show that the particle never reaches a point $27$ m from $O$. (2)

::solution
(a) For $0 \le t \le 4$: $2t^2 - 10t + 12 = 0 \Rightarrow 2(t-2)(t-3) = 0$, so **$t = 2$ and $t = 3$**. (For $t > 4$, $\dfrac{64}{t^2} > 0$, so there are no other values.)

(b) $a = \dfrac{dv}{dt} = 4t - 10$; at $t = 1$, $a = \boldsymbol{-6\ \text{m s}^{-2}}$ (a deceleration of $6\ \text{m s}^{-2}$).

(c) $x = \tfrac23 t^3 - 5t^2 + 12t$ (with $x = 0$ at $t = 0$).
$x(2) = \tfrac{16}{3} - 20 + 24 = \tfrac{28}{3}$, $\quad x(3) = 18 - 45 + 36 = 9$, $\quad x(4) = \tfrac{128}{3} - 80 + 48 = \tfrac{32}{3}$.
Distance $= \tfrac{28}{3} + \left(\tfrac{28}{3} - 9\right) + \left(\tfrac{32}{3} - 9\right) = \tfrac{28}{3} + \tfrac13 + \tfrac53 = \tfrac{34}{3}$, i.e. **$11.3$ m**.

(d) $\displaystyle\int_4^8 \frac{64}{t^2}\,dt = \left[-\frac{64}{t}\right]_4^8 = -8 + 16 = \boldsymbol{8}\ \textbf{m}$.

(e) For $t > 4$ the particle moves in the positive direction. Displacement from $O$ at time $T > 4$:
$$x = \tfrac{32}{3} + \int_4^T \frac{64}{t^2}\,dt = \tfrac{32}{3} + 16 - \frac{64}{T} < \tfrac{32}{3} + 16 = 26.67 < 27.$$
For $0 \le t \le 4$, $x \le \tfrac{32}{3}$. So the particle never reaches $27$ m from $O$.

**Mark scheme**

- (a) M1: sets $2t^2 - 10t + 12 = 0$ and solves
- (a) A1: $t = 2$ and $t = 3$ only
- (b) M1: differentiates $v$
- (b) A1: $-6\ \text{m s}^{-2}$ (or deceleration $6\ \text{m s}^{-2}$)
- (c) M1: integrates $2t^2 - 10t + 12$
- (c) M1: finds $x$ at $t = 2$, $3$ and $4$
- (c) dM1: adds sizes of separate stages
- (c) A1: $11.3$ m (accept $\tfrac{34}{3}$)
- (d) M1: integrates $64t^{-2}$ and uses limits $4$ and $8$
- (d) A1: $8$ m
- (e) M1: obtains $\tfrac{32}{3} + 16 - \tfrac{64}{T}$ or the limit $16$ for the distance after $t = 4$
- (e) A1: correct conclusion with $26.7 < 27$ clearly stated
:::

:::exercise (12 marks)
A hot-air balloon is rising vertically at a constant speed of $4\ \text{m s}^{-1}$. When the basket is $60$ m above horizontal ground, a small sandbag is released from the basket. The sandbag is modelled as a particle moving freely under gravity.

(a) Find the time taken for the sandbag to reach the ground. (4)

(b) Find the speed of the sandbag as it hits the ground. (2)

(c) Find the height of the basket above the ground at the instant the sandbag hits the ground. (2)

(d) Find the greatest height above the ground reached by the sandbag. (2)

(e) Find the length of time for which the sandbag is more than $60$ m above the ground. (2)

::solution
Take upwards as positive. The sandbag starts with the balloon's velocity: $u = 4$, $a = -9.8$.

(a) Ground is $60$ m below: $-60 = 4t - 4.9t^2 \Rightarrow 4.9t^2 - 4t - 60 = 0$.
$$t = \frac{4 + \sqrt{16 + 4(4.9)(60)}}{9.8} = \frac{4 + \sqrt{1192}}{9.8} = 3.9311\ldots$$
(negative root rejected), **$t = 3.93$ s**.

(b) $v^2 = 4^2 + 2(-9.8)(-60) = 16 + 1176 = 1192$, so speed $= 34.525\ldots$, **$34.5\ \text{m s}^{-1}$**.

(c) Basket height $= 60 + 4 \times 3.9311\ldots = 75.724\ldots$, **$75.7$ m**.

(d) Rise above the point of release: $0 = 16 - 19.6s$, $s = 0.8163\ldots$; greatest height $= 60.816\ldots$, **$60.8$ m**.

(e) The sandbag is back at $60$ m when $0 = 4t - 4.9t^2$, i.e. $t = \dfrac{4}{4.9} = 0.8163\ldots$, so for **$0.816$ s**.

**Mark scheme**

- (a) B1: uses $u = 4$ upwards (initial velocity of the balloon)
- (a) M1: $\pm 60 = 4t - 4.9t^2$ with consistent signs
- (a) dM1: solves the three-term quadratic
- (a) A1: $3.93$ s
- (b) M1: $v^2 = 4^2 + 2(9.8)(60)$ or $v = 4 - 9.8t$ with their $t$
- (b) A1: $34.5\ \text{m s}^{-1}$
- (c) M1: $60 + 4 \times$ their $t$
- (c) A1: $75.7$ m
- (d) M1: $0 = 4^2 - 2(9.8)s$
- (d) A1: $60.8$ m
- (e) M1: $0 = 4t - 4.9t^2$ (or twice the time to the top, $2 \times \tfrac{4}{9.8}$)
- (e) A1: $0.816$ s
:::

</div>
