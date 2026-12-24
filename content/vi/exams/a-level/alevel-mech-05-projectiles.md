---
title: A-level Cơ học 5: chuyển động ném
description: "Gói luyện A-level, ném ngang, ném xiên, tầm xa, độ cao: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 75
type: pack
textlang: en
---

Bạn tách chuyển động thành hai cột ngang và đứng. Thời gian là thứ duy nhất hai cột dùng chung.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The motion of a particle moving freely under gravity in a vertical plane: horizontal projection, projection at an angle, time of flight, greatest height, range, finding the speed or angle of projection, and the equation of the trajectory.

Take $g = 9.8$ m s$^{-2}$ throughout and give final answers to 3 significant figures unless a question says otherwise.

## Key ideas

**Model.** A projectile is modelled as a particle moving under gravity alone: no air resistance, no spin, $g$ constant, and motion in a single vertical plane. Then:
- horizontally the acceleration is **0**, so horizontal velocity is constant;
- vertically the acceleration is **$g$ downwards**, so the suvat equations apply.

The two directions are treated separately and linked only by the time $t$.

**Components of the initial velocity.** A particle projected with speed $U$ at angle $\alpha$ above the horizontal has
$$u_x = U\cos\alpha, \qquad u_y = U\sin\alpha.$$
In vector form, with $\mathbf{i}$ horizontal and $\mathbf{j}$ vertically upwards, the initial velocity is $(U\cos\alpha\,\mathbf{i} + U\sin\alpha\,\mathbf{j})$ m s$^{-1}$.

**Position and velocity at time $t$** (taking upwards as positive, origin at the point of projection):
$$x = U\cos\alpha\; t, \qquad y = U\sin\alpha\; t - \tfrac12 g t^2,$$
$$v_x = U\cos\alpha, \qquad v_y = U\sin\alpha - g t, \qquad v_y^2 = U^2\sin^2\alpha - 2gy.$$
Speed $= \sqrt{v_x^2 + v_y^2}$; direction of motion $= \tan^{-1}\!\left(\dfrac{|v_y|}{v_x}\right)$ above or below the horizontal (say which).

**Horizontal projection** ($\alpha = 0$): $u_y = 0$, so a particle falling a height $h$ takes $t = \sqrt{2h/g}$.

**Standard results for level ground** (launch and landing at the same height):
- time to greatest height: $\dfrac{U\sin\alpha}{g}$ (where $v_y = 0$);
- greatest height: $H = \dfrac{U^2\sin^2\alpha}{2g}$;
- time of flight: $T = \dfrac{2U\sin\alpha}{g}$;
- range: $R = \dfrac{U^2\sin 2\alpha}{g}$, greatest when $\alpha = 45^\circ$; the angles $\alpha$ and $90^\circ - \alpha$ give the same range.

In an exam, derive these from suvat unless you are told you may quote them. If the landing point is above or below the launch point, **do not** use the level-ground formulas: solve $y = U\sin\alpha\,t - 4.9t^2$ for $t$.

**Equation of the trajectory.** Eliminating $t$ using $t = \dfrac{x}{U\cos\alpha}$:
$$y = x\tan\alpha - \frac{g x^2}{2U^2\cos^2\alpha} = x\tan\alpha - \frac{g x^2(1 + \tan^2\alpha)}{2U^2}.$$
The second form, using $\sec^2\alpha = 1 + \tan^2\alpha$, gives a quadratic in $\tan\alpha$ when you need the angle to pass through a given point. Usually there are two possible angles.

**Energy check.** With no air resistance, the speed at height $y$ below the launch point satisfies $v^2 = U^2 + 2gy$, whatever the angle. This is a quick check on a final speed.

**Writing answers.** Write "$\rightarrow$:" and "$\uparrow$:" for horizontal and vertical working. When solving a quadratic for $t$, state which root you reject and why (negative, or before the greatest height when the question says after).

## Worked examples

:::example
A ball is thrown horizontally with speed 14 m s$^{-1}$ from a point on the top of a vertical cliff, 30 m above a horizontal beach. The ball is modelled as a particle.

(a) Find the time taken for the ball to reach the beach. **(2)**

(b) Find the horizontal distance from the foot of the cliff to the point where the ball lands. **(1)**

(c) Find the speed and direction of motion of the ball as it hits the beach. **(4)**

**Solution**

(a) $\downarrow$: $u = 0$, $a = 9.8$, $s = 30$. $s = ut + \tfrac12at^2$ gives $30 = 4.9t^2$, so $t = \sqrt{30/4.9} = 2.474\ldots$
**$t = 2.47$ s** [2]

(b) $\rightarrow$: $x = 14 \times 2.474\ldots = 34.64\ldots$ **34.6 m** [1]

(c) Vertical speed: $v_y^2 = 0 + 2 \times 9.8 \times 30 = 588$, so $v_y = 24.24\ldots$ m s$^{-1}$ downwards. Horizontal speed 14 m s$^{-1}$.
Speed $= \sqrt{14^2 + 588} = \sqrt{784} = 28$ m s$^{-1}$.
Direction: $\tan\theta = \dfrac{24.24\ldots}{14} = 1.732\ldots$, so $\theta = 60.0^\circ$.
**28 m s$^{-1}$ (28.0) at $60.0^\circ$ below the horizontal** [4]
:::

:::example
A particle is projected from a point $O$ on horizontal ground with speed 35 m s$^{-1}$ at an angle of $40^\circ$ above the horizontal.

(a) Find the greatest height of the particle above the ground. **(3)**

(b) Find the time of flight. **(2)**

(c) Find the range on the horizontal ground. **(2)**

**Solution**

$u_x = 35\cos 40^\circ = 26.81\ldots$, $u_y = 35\sin 40^\circ = 22.49\ldots$

(a) $\uparrow$: at the greatest height $v_y = 0$. $v^2 = u^2 + 2as$ gives $0 = 22.49\ldots^2 - 19.6H$, so $H = 25.82\ldots$
**25.8 m** [3]

(b) $\uparrow$: $y = 0$ when $22.49\ldots t - 4.9t^2 = 0$, so $t = \dfrac{22.49\ldots}{4.9} = 4.591\ldots$ (rejecting $t = 0$).
**4.59 s** [2]

(c) $\rightarrow$: $x = 26.81\ldots \times 4.591\ldots = 123.1\ldots$ **123 m** [2]
:::

:::example
A football is kicked from a point $O$ on horizontal ground with speed 20 m s$^{-1}$ at an angle $\alpha$ above the horizontal. It lands at a point on the ground 30 m from $O$.

(a) Find the two possible values of $\alpha$. **(5)**

A vertical wall of height 3 m stands 15 m from $O$, in the plane of the motion.

(b) Show that, for the smaller value of $\alpha$, the ball passes over the wall. **(3)**

**Solution**

(a) $\uparrow$: $y = 0$ when $t = \dfrac{2 \times 20\sin\alpha}{9.8}$. $\rightarrow$: $30 = 20\cos\alpha \times \dfrac{40\sin\alpha}{9.8}$, so
$$800\sin\alpha\cos\alpha = 294 \quad\Rightarrow\quad \sin 2\alpha = \frac{294}{400} = 0.735.$$
$2\alpha = 47.30\ldots^\circ$ or $180^\circ - 47.30\ldots^\circ = 132.69\ldots^\circ$.
**$\alpha = 23.7^\circ$ or $66.3^\circ$** [5]

(b) The wall is at half the range, which is where the ball is at its greatest height (the path is symmetrical). For $\alpha = 23.65\ldots^\circ$, $u_y = 20\sin\alpha = 8.024\ldots$, so
$$H = \frac{8.024\ldots^2}{19.6} = 3.285\ldots \text{ m} > 3 \text{ m},$$
so the ball passes over the wall, with about 0.285 m to spare. [3]
:::

## Common mistakes

:::warning
- Using $a = -9.8$ horizontally, or forgetting that horizontal velocity stays constant.
- Using the level-ground formulas for range or time of flight when the particle lands above or below its starting point.
- Using the speed $U$ instead of a component (for example writing $x = Ut$ instead of $x = U\cos\alpha\,t$).
- Choosing the wrong root of the quadratic in $t$ (a negative time, or the earlier time when the question says the particle is descending).
- Giving only the magnitude when a velocity or direction is asked for: state the angle and whether it is above or below the horizontal.
:::

## Practice questions

You may use a calculator. Take $g = 9.8$ m s$^{-2}$. Unless told otherwise, model each object as a particle moving freely under gravity.

:::exercise (5 marks)
A stone is thrown horizontally with speed 8 m s$^{-1}$ from the top of a tower. The point of projection is 19.6 m above horizontal ground.

(a) Find the time taken for the stone to reach the ground. **(2)**

(b) Find the horizontal distance travelled by the stone. **(1)**

(c) Find the speed of the stone just before it hits the ground. **(2)**

::solution
(a) $\downarrow$: $19.6 = \tfrac12 \times 9.8 \times t^2$, so $t^2 = 4$ and $t = 2$. **2 s** (2.00 s)

(b) $\rightarrow$: $x = 8 \times 2 = 16$. **16 m** (16.0 m)

(c) $v_y = 9.8 \times 2 = 19.6$ m s$^{-1}$; speed $= \sqrt{8^2 + 19.6^2} = \sqrt{448.16} = 21.16\ldots$ **21.2 m s$^{-1}$**

**Mark scheme**

- (a) M1: $s = \tfrac12 g t^2$ with $s = 19.6$, $u_y = 0$. A1: $t = 2$.
- (b) B1: 16 m.
- (c) M1: finds $v_y$ and combines with 8 by Pythagoras. A1: 21.2 m s$^{-1}$.
:::

:::exercise (6 marks)
A particle is projected from a point on horizontal ground with speed 24.5 m s$^{-1}$ at an angle of $30^\circ$ above the horizontal.

(a) Find the time taken for the particle to reach its greatest height. **(2)**

(b) Find the greatest height above the ground. **(2)**

(c) Find the horizontal distance from the point of projection to the point where the particle lands. **(2)**

::solution
$u_y = 24.5\sin 30^\circ = 12.25$, $u_x = 24.5\cos 30^\circ = 21.21\ldots$

(a) $\uparrow$: $0 = 12.25 - 9.8t$, so $t = 1.25$. **1.25 s**

(b) $\uparrow$: $0 = 12.25^2 - 19.6H$, so $H = 7.656\ldots$ **7.66 m**

(c) Time of flight $= 2 \times 1.25 = 2.5$ s (symmetry, or solving $12.25t - 4.9t^2 = 0$). $\rightarrow$: $x = 21.21\ldots \times 2.5 = 53.04\ldots$ **53.0 m**

**Mark scheme**

- (a) M1: $v = u + at$ vertically with $v = 0$, $u = 24.5\sin 30^\circ$. A1: 1.25 s.
- (b) M1: $v^2 = u^2 + 2as$ (or $s = ut + \tfrac12at^2$ with $t = 1.25$). A1: 7.66 m.
- (c) M1: time of flight 2.5 s used with $24.5\cos 30^\circ$. A1: 53.0 m.
:::

:::exercise (6 marks)
[In this question $\mathbf{i}$ and $\mathbf{j}$ are unit vectors, horizontal and vertically upwards respectively.]

A particle is projected from the origin $O$ with velocity $(6\mathbf{i} + 14.7\mathbf{j})$ m s$^{-1}$.

(a) Find the position vector of the particle 2 seconds after projection. **(2)**

(b) Find the time after projection when the particle is moving in the direction $45^\circ$ below the horizontal. **(3)**

(c) Find the speed of the particle at this time. **(1)**

::solution
(a) $x = 6 \times 2 = 12$; $y = 14.7 \times 2 - 4.9 \times 2^2 = 29.4 - 19.6 = 9.8$.
**$(12\mathbf{i} + 9.8\mathbf{j})$ m**

(b) Moving at $45^\circ$ below the horizontal means $v_y = -v_x = -6$. $\uparrow$: $-6 = 14.7 - 9.8t$, so $t = \dfrac{20.7}{9.8} = 2.112\ldots$ **2.11 s**

(c) Speed $= \sqrt{6^2 + 6^2} = 6\sqrt2 = 8.485\ldots$ **8.49 m s$^{-1}$**

**Mark scheme**

- (a) M1: uses $x = 6t$ and $y = 14.7t - 4.9t^2$. A1: $12\mathbf{i} + 9.8\mathbf{j}$.
- (b) B1: $v_y = -6$ (correct sign). M1: $v = u + at$ vertically. A1: 2.11 s.
- (c) B1: 8.49 m s$^{-1}$.
:::

:::exercise (7 marks)
A particle is projected from a point $A$ on a cliff, 45 m above the sea, with speed 15 m s$^{-1}$ at an angle of $20^\circ$ above the horizontal. It moves in a vertical plane perpendicular to the cliff and hits the sea at the point $B$.

(a) Find the time taken for the particle to travel from $A$ to $B$. **(4)**

(b) Find the horizontal distance from $A$ to $B$. **(1)**

(c) Find the speed of the particle as it hits the sea. **(2)**

::solution
$u_x = 15\cos 20^\circ = 14.09\ldots$, $u_y = 15\sin 20^\circ = 5.130\ldots$

(a) $\uparrow$ (upwards positive, $B$ is 45 m below $A$): $-45 = 5.130\ldots t - 4.9t^2$, so
$$4.9t^2 - 5.130\ldots t - 45 = 0 \quad\Rightarrow\quad t = \frac{5.130\ldots + \sqrt{5.130\ldots^2 + 4 \times 4.9 \times 45}}{9.8} = 3.598\ldots$$
(the other root is negative). **3.60 s**

(b) $\rightarrow$: $14.09\ldots \times 3.598\ldots = 50.72\ldots$ **50.7 m**

(c) $v_y = 5.130\ldots - 9.8 \times 3.598\ldots = -30.13\ldots$; speed $= \sqrt{14.09\ldots^2 + 30.13\ldots^2} = 33.27\ldots$
Check by energy: $v^2 = 15^2 + 2 \times 9.8 \times 45 = 1107$, $v = 33.27\ldots$ ✓ **33.3 m s$^{-1}$**

**Mark scheme**

- (a) M1: vertical $s = ut + \tfrac12at^2$ with $s = -45$ (or consistent signs) and $u = 15\sin 20^\circ$. A1: correct quadratic. M1: solves the quadratic. A1: 3.60 s.
- (b) B1ft: 50.7 m (follow through their $t$).
- (c) M1: finds $v_y$ and uses Pythagoras (or energy). A1: 33.3 m s$^{-1}$.
:::

:::exercise (7 marks)
A ball is kicked from a point on horizontal ground at an angle of $35^\circ$ above the horizontal. It first lands on the ground 40 m from the point where it was kicked.

(a) Find the speed with which the ball was kicked. **(4)**

(b) Find the time the ball is in the air. **(2)**

(c) State one modelling assumption you have made about the ball. **(1)**

::solution
(a) Let the speed be $U$. $\uparrow$: $y = 0$ when $t = \dfrac{2U\sin 35^\circ}{9.8}$. $\rightarrow$: $40 = U\cos 35^\circ \times \dfrac{2U\sin 35^\circ}{9.8}$, so
$$U^2 = \frac{40 \times 9.8}{2\sin 35^\circ \cos 35^\circ} = \frac{392}{\sin 70^\circ} = 417.1\ldots \quad\Rightarrow\quad U = 20.42\ldots$$
**20.4 m s$^{-1}$**

(b) $t = \dfrac{40}{U\cos 35^\circ} = \dfrac{40}{16.73\ldots} = 2.390\ldots$ **2.39 s**

(c) For example: the ball is a particle (no size or spin); there is no air resistance.

**Mark scheme**

- (a) M1: time of flight in terms of $U$ from vertical motion. M1: horizontal distance $= U\cos 35^\circ \times t$ set equal to 40. A1: correct equation in $U$. A1: 20.4 m s$^{-1}$.
- (b) M1: valid method for $t$. A1: 2.39 s.
- (c) B1: one valid assumption.
:::

:::exercise (8 marks)
A particle is projected from a point $O$ on horizontal ground with speed 21 m s$^{-1}$ at an angle $\alpha$ above the horizontal. It passes through the point $P$, which is 18 m horizontally from $O$ and 4 m above the ground.

(a) Show that $9\tan^2\alpha - 45\tan\alpha + 19 = 0$. **(4)**

(b) Find the two possible values of $\alpha$. **(3)**

(c) State, with a reason, which value of $\alpha$ gives the shorter time to reach $P$. **(1)**

::solution
(a) $\rightarrow$: $18 = 21\cos\alpha\; t$, so $t = \dfrac{18}{21\cos\alpha}$. $\uparrow$: $4 = 21\sin\alpha\; t - 4.9t^2$. Substituting:
$$4 = 18\tan\alpha - \frac{4.9 \times 324}{441\cos^2\alpha} = 18\tan\alpha - 3.6\sec^2\alpha.$$
Using $\sec^2\alpha = 1 + \tan^2\alpha$:
$$4 = 18\tan\alpha - 3.6 - 3.6\tan^2\alpha \quad\Rightarrow\quad 3.6\tan^2\alpha - 18\tan\alpha + 7.6 = 0.$$
Multiplying by $2.5$: $9\tan^2\alpha - 45\tan\alpha + 19 = 0$ ✓

(b) $\tan\alpha = \dfrac{45 \pm \sqrt{45^2 - 4 \times 9 \times 19}}{18} = \dfrac{45 \pm \sqrt{1341}}{18}$, so $\tan\alpha = 4.534\ldots$ or $0.4655\ldots$
**$\alpha = 77.6^\circ$ or $25.0^\circ$**

(Both are valid: the particle is still in the air at $x = 18$ in each case, since the ranges are about 18.9 m and 34.4 m.)

(c) $t = \dfrac{18}{21\cos\alpha}$ is smaller when $\cos\alpha$ is larger, so **$\alpha = 25.0^\circ$** gives the shorter time (0.945 s compared with 3.98 s): it has the larger horizontal velocity.

**Mark scheme**

- (a) M1: $t$ from horizontal motion. M1: substitutes into the vertical equation. M1: uses $\sec^2\alpha = 1 + \tan^2\alpha$. A1: given equation obtained with no errors.
- (b) M1: solves the quadratic in $\tan\alpha$. A1: $77.6^\circ$. A1: $25.0^\circ$.
- (c) B1: $25.0^\circ$ with a correct reason (larger horizontal component of velocity).
:::

:::exercise (8 marks)
A particle is projected from a point on horizontal ground with speed $u$ m s$^{-1}$ at an angle $\alpha$ above the horizontal. Its greatest height above the ground is half of its range on the ground.

(a) Show that $\tan\alpha = 2$. **(4)**

The range of the particle is 50 m.

(b) Find the value of $u$. **(3)**

(c) Find the time of flight. **(1)**

::solution
(a) Greatest height: $0 = u^2\sin^2\alpha - 2gH$, so $H = \dfrac{u^2\sin^2\alpha}{2g}$.
Time of flight $\dfrac{2u\sin\alpha}{g}$, so range $R = u\cos\alpha \times \dfrac{2u\sin\alpha}{g} = \dfrac{2u^2\sin\alpha\cos\alpha}{g}$.
$H = \tfrac12 R$:
$$\frac{u^2\sin^2\alpha}{2g} = \frac{u^2\sin\alpha\cos\alpha}{g} \quad\Rightarrow\quad \sin\alpha = 2\cos\alpha \quad\Rightarrow\quad \tan\alpha = 2 ✓$$
(dividing by $\sin\alpha \ne 0$).

(b) $\tan\alpha = 2$ gives $\sin\alpha = \dfrac{2}{\sqrt5}$, $\cos\alpha = \dfrac{1}{\sqrt5}$, so $2\sin\alpha\cos\alpha = 0.8$. Then
$$50 = \frac{0.8u^2}{9.8} \quad\Rightarrow\quad u^2 = 612.5 \quad\Rightarrow\quad u = 24.74\ldots$$
**$u = 24.7$**

(c) $T = \dfrac{2u\sin\alpha}{g} = \dfrac{2 \times 24.74\ldots \times 0.8944\ldots}{9.8} = 4.517\ldots$ **4.52 s**

(Check: $H = 25$ m, which is half of 50 m ✓.)

**Mark scheme**

- (a) M1: greatest height derived. M1: time of flight and range derived. M1: sets $H = \tfrac12 R$. A1: $\tan\alpha = 2$ shown.
- (b) M1: $\sin 2\alpha$ (or $\sin\alpha\cos\alpha$) from $\tan\alpha = 2$. M1: range equation with $R = 50$. A1: 24.7.
- (c) B1: 4.52 s.
:::

:::exercise (10 marks)
A ball is thrown from a point $A$, which is 1.5 m above horizontal ground, with speed 18 m s$^{-1}$ at an angle of $50^\circ$ above the horizontal. After passing its highest point, the ball lands on the flat horizontal roof of a shed. The roof is 6 m above the ground.

(a) Find the greatest height of the ball above the ground. **(3)**

(b) Find the time from leaving $A$ to landing on the roof. **(4)**

(c) Find the horizontal distance travelled by the ball. **(1)**

(d) Find the direction of motion of the ball as it lands on the roof. **(2)**

::solution
$u_x = 18\cos 50^\circ = 11.57\ldots$, $u_y = 18\sin 50^\circ = 13.78\ldots$

(a) $\uparrow$: rise above $A$: $0 = 13.78\ldots^2 - 19.6h$, so $h = 9.700\ldots$ m. Height above ground $= 9.700\ldots + 1.5 = 11.20\ldots$ **11.2 m**

(b) The roof is $6 - 1.5 = 4.5$ m above $A$. $\uparrow$: $4.5 = 13.78\ldots t - 4.9t^2$, so
$$4.9t^2 - 13.78\ldots t + 4.5 = 0 \quad\Rightarrow\quad t = \frac{13.78\ldots \pm \sqrt{13.78\ldots^2 - 88.2}}{9.8} = 0.3768\ldots \text{ or } 2.437\ldots$$
The highest point is reached at $t = 13.78\ldots/9.8 = 1.41$ s, and the ball lands after this, so $t = 2.437\ldots$ **2.44 s**

(c) $\rightarrow$: $11.57\ldots \times 2.437\ldots = 28.19\ldots$ **28.2 m**

(d) $v_y = 13.78\ldots - 9.8 \times 2.437\ldots = -10.09\ldots$ (downwards). $\tan\theta = \dfrac{10.09\ldots}{11.57\ldots}$, $\theta = 41.1^\circ$.
**$41.1^\circ$ below the horizontal**

**Mark scheme**

- (a) M1: $v^2 = u^2 + 2as$ vertically with $u = 18\sin 50^\circ$. A1: 9.70 m above $A$. A1: 11.2 m.
- (b) M1: vertical displacement 4.5 m used in $s = ut + \tfrac12at^2$. A1: correct quadratic. M1: solves. A1: 2.44 s, choosing the larger root with reason.
- (c) B1ft: 28.2 m.
- (d) M1: finds $v_y$ at landing and uses $\tan^{-1}(|v_y|/v_x)$. A1: $41.1^\circ$ below the horizontal.
:::

:::exercise (9 marks)
A marble rolls off the edge of a horizontal bench with speed $V$ m s$^{-1}$, moving horizontally. The top of the bench is 0.9 m above a horizontal floor. The marble lands on the floor 1.2 m horizontally from the edge of the bench.

(a) Find the value of $V$. **(3)**

(b) Find the speed of the marble as it hits the floor, and the angle its direction of motion makes with the floor. **(3)**

A shallow tray of negligible height is placed on the floor in the plane of the motion. The near edge of the tray is 1.4 m horizontally from the edge of the bench and the far edge is 1.9 m from it. The marble is rolled off the bench again with a different horizontal speed $W$ m s$^{-1}$.

(c) Find the range of values of $W$ for which the marble lands in the tray. **(3)**

::solution
(a) $\downarrow$: $0.9 = 4.9t^2$, so $t = \sqrt{0.9/4.9} = 0.4285\ldots$ s ($= \tfrac37$ s). $\rightarrow$: $1.2 = V \times 0.4285\ldots$, so $V = 2.8$.
**$V = 2.8$** (2.80)

(b) $v_y^2 = 2 \times 9.8 \times 0.9 = 17.64$, so $v_y = 4.2$ m s$^{-1}$. Speed $= \sqrt{2.8^2 + 4.2^2} = \sqrt{25.48} = 5.047\ldots$ m s$^{-1}$.
Angle with the floor: $\tan^{-1}\!\left(\dfrac{4.2}{2.8}\right) = 56.3^\circ$.
**5.05 m s$^{-1}$ at $56.3^\circ$ to the floor**

(c) The time to fall is the same, $\tfrac37$ s, whatever the horizontal speed. Landing in the tray needs $1.4 \le \tfrac37 W \le 1.9$, so
$$3.266\ldots \le W \le 4.433\ldots$$
**$3.27 \le W \le 4.43$**

**Mark scheme**

- (a) M1: time to fall from $0.9 = 4.9t^2$. A1: $t = 0.429$ s. A1: $V = 2.8$.
- (b) M1: finds $v_y = 4.2$ and combines by Pythagoras. A1: 5.05 m s$^{-1}$. A1: $56.3^\circ$.
- (c) B1: time of fall unchanged. M1: forms inequality (or both boundary speeds). A1: $3.27 \le W \le 4.43$.
:::

:::exercise (11 marks)
A particle is projected from a point $O$ on horizontal ground with speed $U$ m s$^{-1}$ at an angle $\alpha$ above the horizontal. At time $t$ seconds after projection its horizontal and vertical displacements from $O$ are $x$ m and $y$ m.

(a) Show that
$$y = x\tan\alpha - \frac{g x^2}{2U^2\cos^2\alpha}.$$
**(4)**

A golf ball is struck from $O$ with speed 30 m s$^{-1}$ at an angle $\alpha$ above the horizontal, where $\tan\alpha = \frac{3}{4}$.

(b) Find the greatest height of the ball above the ground. **(2)**

A tree of height 11 m stands on the ground, with its base 20 m from $O$, in the plane of the motion. The tree is modelled as a vertical line.

(c) Determine whether the ball passes over the tree, giving the vertical distance between the ball and the top of the tree when the ball is vertically above the base of the tree. **(3)**

(d) Find the distance from $O$ of the point where the ball first lands. **(2)**

::solution
(a) $\rightarrow$: $x = U\cos\alpha\; t$, so $t = \dfrac{x}{U\cos\alpha}$.
$\uparrow$: $y = U\sin\alpha\; t - \tfrac12 g t^2$. Substituting:
$$y = U\sin\alpha \cdot \frac{x}{U\cos\alpha} - \frac12 g \frac{x^2}{U^2\cos^2\alpha} = x\tan\alpha - \frac{g x^2}{2U^2\cos^2\alpha} ✓$$

(b) $\tan\alpha = \frac34$ gives $\sin\alpha = 0.6$, $\cos\alpha = 0.8$. $u_y = 18$. $H = \dfrac{18^2}{19.6} = 16.53\ldots$ **16.5 m**

(c) At $x = 20$:
$$y = 20 \times 0.75 - \frac{9.8 \times 400}{2 \times 900 \times 0.64} = 15 - 3.402\ldots = 11.59\ldots$$
Since $11.597 > 11$, the ball **passes over the tree**, about **0.597 m** above the top.

(d) $y = 0$ when $x\tan\alpha = \dfrac{g x^2}{2U^2\cos^2\alpha}$, so $x = \dfrac{2U^2\sin\alpha\cos\alpha}{g} = \dfrac{2 \times 900 \times 0.6 \times 0.8}{9.8} = 88.16\ldots$ **88.2 m**

**Mark scheme**

- (a) M1: $t$ from horizontal motion. M1: vertical displacement equation. dM1: substitutes for $t$. A1: given result obtained with clear working.
- (b) M1: uses $u_y = 18$ in $v^2 = u^2 + 2as$ (or $H$ formula). A1: 16.5 m.
- (c) M1: substitutes $x = 20$ into the trajectory with correct values. A1: $y = 11.6$ m. A1: concludes it clears the tree by 0.597 m (accept 0.6 m).
- (d) M1: sets $y = 0$ (or uses time of flight). A1: 88.2 m.
:::

:::exercise (12 marks)
A particle is projected from a point $O$ with speed $u$ m s$^{-1}$ at an angle $\theta$ above the horizontal. It reaches its greatest height, 10 m above $O$, when it has travelled 25 m horizontally from $O$.

(a) Show that the vertical component of the initial velocity is 14 m s$^{-1}$. **(2)**

(b) Find the horizontal component of the initial velocity. **(3)**

(c) Find $u$ and $\theta$. **(3)**

The particle lands at the point $A$ on horizontal ground which is 5 m below $O$.

(d) Find the horizontal distance from $O$ to $A$. **(4)**

::solution
(a) At the greatest height $v_y = 0$: $0 = u_y^2 - 2 \times 9.8 \times 10$, so $u_y^2 = 196$ and $u_y = 14$ m s$^{-1}$ ✓

(b) Time to greatest height: $0 = 14 - 9.8t$, so $t = \dfrac{14}{9.8} = 1.428\ldots$ s. $\rightarrow$: $25 = u_x \times 1.428\ldots$, so $u_x = 17.5$.
**17.5 m s$^{-1}$**

(c) $u = \sqrt{17.5^2 + 14^2} = \sqrt{502.25} = 22.41\ldots$; $\tan\theta = \dfrac{14}{17.5} = 0.8$, so $\theta = 38.65\ldots^\circ$.
**$u = 22.4$, $\theta = 38.7^\circ$**

(d) $\uparrow$: $-5 = 14t - 4.9t^2$, so $4.9t^2 - 14t - 5 = 0$ and
$$t = \frac{14 + \sqrt{196 + 98}}{9.8} = \frac{14 + 17.14\ldots}{9.8} = 3.178\ldots$$
(rejecting the negative root). $\rightarrow$: $OA = 17.5 \times 3.178\ldots = 55.61\ldots$
**55.6 m**

**Mark scheme**

- (a) M1: $v^2 = u^2 + 2as$ with $v = 0$, $s = 10$. A1: 14 shown.
- (b) M1: time to greatest height. A1: $t = 1.43$ s ($\tfrac{10}{7}$). A1: 17.5 m s$^{-1}$.
- (c) M1: Pythagoras or trigonometry. A1: $u = 22.4$. A1: $\theta = 38.7^\circ$.
- (d) M1: vertical equation with $s = -5$. A1: correct quadratic. M1: solves and multiplies by 17.5. A1: 55.6 m.
:::

:::exercise (12 marks)
In a game, a ball is thrown from a point 2.1 m above horizontal ground at an angle of $50^\circ$ above the horizontal, with speed $U$ m s$^{-1}$. The ball passes through the centre of a horizontal hoop. The centre of the hoop is 3.05 m above the ground and 6.0 m horizontally from the point of release.

(a) Show that $U = 8.30$, correct to 3 significant figures. **(5)**

(b) Find the time taken for the ball to reach the centre of the hoop. **(2)**

(c) Show that the ball is descending as it passes through the hoop, and find the angle its direction of motion makes with the horizontal at that moment. **(4)**

(d) Suggest one refinement to the model that would make it more realistic. **(1)**

::solution
(a) Relative to the release point the hoop is at $x = 6.0$, $y = 3.05 - 2.1 = 0.95$. Using the trajectory equation (or eliminating $t$):
$$0.95 = 6\tan 50^\circ - \frac{9.8 \times 36}{2U^2\cos^2 50^\circ}.$$
$6\tan 50^\circ = 7.150\ldots$, so
$$\frac{352.8}{2U^2\cos^2 50^\circ} = 7.150\ldots - 0.95 = 6.200\ldots \quad\Rightarrow\quad U^2 = \frac{352.8}{0.8263\ldots \times 6.200\ldots} = 68.85\ldots$$
$U = 8.297\ldots = 8.30$ (3 s.f.) ✓

(b) $\rightarrow$: $t = \dfrac{6}{U\cos 50^\circ} = \dfrac{6}{5.333\ldots} = 1.124\ldots$ **1.12 s**

(c) $v_y = U\sin 50^\circ - 9.8t = 6.356\ldots - 11.02\ldots = -4.667\ldots$ m s$^{-1}$. This is negative, so the ball is moving downwards (descending) ✓.
Angle: $\tan^{-1}\!\left(\dfrac{4.667\ldots}{5.333\ldots}\right) = 41.18\ldots^\circ$.
**$41.2^\circ$ below the horizontal**

(Equivalently, the greatest height is reached at $t = 6.356\ldots/9.8 = 0.649$ s, before $1.12$ s.)

(d) For example: include air resistance; model the ball's size (not a particle); include spin.

**Mark scheme**

- (a) B1: vertical displacement 0.95 m. M1: horizontal $t = 6/(U\cos 50^\circ)$ or trajectory equation. M1: vertical equation with $t$ substituted. A1: correct equation in $U^2$. A1: 8.30 shown (accept $U^2 = 68.9$ leading to 8.30).
- (b) M1: $t = 6/(U\cos 50^\circ)$. A1: 1.12 s.
- (c) M1: $v_y = U\sin 50^\circ - gt$. A1: $v_y = -4.67$, negative so descending. M1: $\tan^{-1}(|v_y|/v_x)$. A1: $41.2^\circ$ below the horizontal.
- (d) B1: one sensible refinement.
:::

</div>
