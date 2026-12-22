---
title: "Mechanics: constant acceleration and Newton's laws"
description: "A-level Mechanics: the suvat equations, vertical motion under gravity, friction, Newton's second law and connected particles over a pulley."
minutes: 50
---

:::goals
- Choose and use the constant acceleration (suvat) equations.
- Model vertical motion under gravity.
- Resolve forces, use $F\le\mu R$ for friction and apply $F=ma$.
- Solve problems about connected particles, such as two blocks joined by a string over a pulley.
:::

A car pulls away from traffic lights, a stone falls from a bridge, a box slides across a floor and slows down. Each time we want to know where the object will be, how fast it will be moving, and why. Mechanics answers with two tools: equations for motion with constant acceleration, and Newton's second law, which links that acceleration to the forces. Almost every A-level Mechanics paper opens with these ideas, and the longer questions join them: find the acceleration from the forces, then use it in a suvat equation.

Most questions tell you which value of $g$ to use. Some exam boards use $g=9.8$ m s⁻², others $g=10$ m s⁻². In this lesson we take $g=9.8$ m s⁻² unless a question says otherwise.

## The suvat equations

:::theorem Constant acceleration
For motion in a straight line with constant acceleration $a$, initial velocity $u$, final velocity $v$, displacement $s$ and time $t$:
$$v=u+at,\qquad s=\frac{(u+v)t}{2},\qquad s=ut+\frac12at^2,\qquad v^2=u^2+2as,\qquad s=vt-\frac12at^2.$$
:::

Each equation leaves out one of the five letters. So list the three values you know and the one you want, and choose the equation that does not contain the fifth. Where do they come from? On a velocity–time graph, constant acceleration is a straight line. Its gradient is $a$, which gives $v=u+at$, and the area under it is a trapezium, which gives $s=\dfrac{(u+v)t}{2}$.

:::example A car speeding up
A car accelerates uniformly from $5$ m s⁻¹ to $25$ m s⁻¹ in $8$ s. Find:
a) its acceleration; [2 marks]
b) the distance it travels in this time. [2 marks]

**Solution.** We know $u=5$, $v=25$, $t=8$.

a) From $v=u+at$: $25=5+8a$, so $a=2.5$ m s⁻².

b) From $s=\dfrac{(u+v)t}{2}$: $s=\dfrac{(5+25)\times8}{2}=120$ m.

So the acceleration is $2.5$ m s⁻² and the car travels $120$ m.
:::

:::graph The velocity–time graph of the car: the shaded area is the distance travelled
alt: A straight line from (0, 5) to (8, 25) on a velocity-time graph, with the trapezium beneath it shaded
x: -1..10
y: -2..30
shape: free
plot: 5 + 2.5x ; 0..8
fill: 5 + 2.5x ; 0 ; 0..8
vline: 8 ; dashed
point: (0, 5) "u = 5" left
point: (8, 25) "v = 25" above
:::

## Vertical motion under gravity

An object moving freely up or down has constant acceleration $g$ downwards, as long as we ignore air resistance. Choose a positive direction at the start and keep it: if upwards is positive, then $a=-9.8$ m s⁻². At the highest point the velocity is $0$.

:::example A ball thrown upwards
A ball is thrown vertically upwards from ground level with speed $14.7$ m s⁻¹. Take $g=9.8$ m s⁻². Find:
a) the greatest height of the ball; [3 marks]
b) the time until it returns to the ground. [3 marks]

**Solution.** Take upwards as positive: $u=14.7$, $a=-9.8$.

a) At the greatest height $v=0$. From $v^2=u^2+2as$: $0=14.7^2-19.6s$, so $s=\dfrac{216.09}{19.6}\approx11.0$ m.

b) When the ball returns, $s=0$. From $s=ut+\dfrac12at^2$: $0=14.7t-4.9t^2=t(14.7-4.9t)$, so $t=0$ or $t=3$.

So the greatest height is about $11.0$ m, and the ball is back on the ground after $3$ s.
:::

## Forces, friction and Newton's second law

:::theorem Newton's second law and friction
The resultant force on a particle equals its mass times its acceleration: $F=ma$, where $F$ is in newtons, $m$ in kg and $a$ in m s⁻².

On a rough surface the friction $F$ satisfies $F\le\mu R$, where $R$ is the normal reaction and $\mu$ the coefficient of friction. When the object is moving, or about to move, $F=\mu R$.
:::

Start every force question with a clear diagram: the weight $mg$, the normal reaction, friction against the motion, and any pulling force. Then resolve in two directions. Perpendicular to the motion there is no acceleration, so the forces balance. Along the motion, use $F=ma$.

:::example A box pulled across a rough floor
A box of mass $5$ kg is pulled along a rough horizontal floor by a horizontal force of $30$ N. The coefficient of friction is $0.4$. Find the acceleration of the box. [4 marks]

**Solution.** Vertically there is no acceleration, so $R=5g=49$ N.

The box is moving, so friction is $F=\mu R=0.4\times49=19.6$ N.

Horizontally, by Newton's second law: $30-19.6=5a$, so $a=2.08$ m s⁻².

So the box accelerates at $2.08$ m s⁻².
:::

## Connected particles

When two objects are joined by a light inextensible string, they move with the same acceleration and the tension is the same along the string (if any pulley is smooth). Write $F=ma$ for each object separately, then solve the two equations together.

:::diagram Block A on a smooth table, joined by a string over a smooth pulley to block B
alt: Block A of mass 3 kg rests on a horizontal table; a string runs from A over a pulley at the edge of the table and down to block B of mass 2 kg hanging freely
point T1 0,2 ""
point T2 6,2 ""
point T3 6,0 ""
segment T1 T2
segment T2 T3
point A1 1.5,2 ""
point A2 3.5,2 ""
point A3 3.5,3 ""
point A4 1.5,3 ""
polygon A1 A2 A3 A4
label 2.5,2.5 "A (3 kg)"
point P 6.3,2.5 ""
circle P 0.3
point S1 3.5,2.8 ""
point S2 6.3,2.8 ""
segment S1 S2
point S3 6.6,2.5 ""
point S4 6.6,1.2 ""
segment S3 S4
point B1 6.2,1.2 ""
point B2 7,1.2 ""
point B3 7,0.4 ""
point B4 6.2,0.4 ""
polygon B1 B2 B3 B4
label 8,0.8 "B (2 kg)"
:::

:::example Over a pulley
Block $A$ of mass $3$ kg lies on a smooth horizontal table. It is joined by a light inextensible string, passing over a smooth pulley at the edge of the table, to block $B$ of mass $2$ kg, which hangs freely. The system is released from rest. Find the acceleration of the blocks and the tension in the string. [5 marks]

**Solution.** Let $a$ be the acceleration and $T$ the tension.

For $A$ (horizontally, the table is smooth): $T=3a$.

For $B$ (vertically, downwards positive): $2g-T=2a$.

Adding the two equations: $2g=5a$, so $a=\dfrac{2\times9.8}{5}=3.92$ m s⁻².

Then $T=3\times3.92=11.76$ N.

So the blocks accelerate at $3.92$ m s⁻², and the tension is about $11.8$ N.
:::

:::warning Common traps
- **Mixing signs** in vertical motion. Choose a positive direction, write it down, and give $g$ the right sign.
- **Using suvat when the acceleration is not constant.** The equations need constant $a$.
- **$R=mg$ everywhere.** That is true only on a horizontal surface with no other vertical forces.
- **Friction in the wrong direction.** It acts against the motion, or against the way the object would move.
- **Treating the system as one block for the tension.** The whole system gives $a$, but you need one block's equation to find $T$.
These mistakes are common, so do not be hard on yourself when they happen. Come back to the car and the stone: a clear diagram and a positive direction settle most of them.
:::

:::tip Write the five suvat letters first
At the start of each motion problem, write $s=$, $u=$, $v=$, $a=$, $t=$ in a column and fill in what you know. The empty letter you do not need tells you which equation to use, and the column earns method marks even if an arithmetic slip follows.
:::

:::terms
- displacement, velocity, acceleration | độ dời, vận tốc, gia tốc
- constant acceleration | gia tốc không đổi
- velocity–time graph | đồ thị vận tốc theo thời gian
- weight, normal reaction | trọng lực, phản lực pháp tuyến
- friction, coefficient of friction | lực ma sát, hệ số ma sát
- resultant force | hợp lực
- tension, light inextensible string | lực căng, dây nhẹ không giãn
- smooth pulley, connected particles | ròng rọc nhẵn, các vật nối với nhau
:::

Most mechanics questions become clear the moment you draw a full force diagram. Choose a positive direction first, then let the equations of motion do the rest.

## Similar exercises

:::exercise A train slowing down
A train decelerates uniformly from $30$ m s⁻¹ to rest over a distance of $600$ m. Find the deceleration and the time taken. [4 marks]

::hint
**What you need:** $u=30$, $v=0$, $s=600$; use $v^2=u^2+2as$, then $v=u+at$.

::solution
We know $u=30$, $v=0$, $s=600$.

From $v^2=u^2+2as$: $0=30^2+2\times600a$, so $a=-\dfrac{900}{1200}=-0.75$ m s⁻².

From $v=u+at$: $0=30-0.75t$, so $t=40$ s.

So the deceleration is $0.75$ m s⁻², and the train takes $40$ s to stop.

**Answer.** $0.75$ m s⁻²; $40$ s.
:::

:::exercise A stone dropped from a cliff
A stone is dropped from rest from the top of a cliff and hits the sea $2.5$ s later. Take $g=9.8$ m s⁻². Find the height of the cliff and the speed of the stone as it hits the sea. [4 marks]

::hint
**What you need:** downwards positive, $u=0$, $a=9.8$, $t=2.5$.

::solution
Take downwards as positive: $u=0$, $a=9.8$, $t=2.5$.

From $s=ut+\dfrac12at^2$: $s=0+\dfrac12\times9.8\times2.5^2=30.625\approx30.6$ m.

From $v=u+at$: $v=0+9.8\times2.5=24.5$ m s⁻¹.

So the cliff is about $30.6$ m high, and the stone hits the sea at $24.5$ m s⁻¹.

**Answer.** $30.6$ m; $24.5$ m s⁻¹.
:::

:::exercise Constant speed on a rough floor
A crate of mass $4$ kg is pulled at constant speed along a rough horizontal floor by a horizontal force of $20$ N. Take $g=9.8$ m s⁻². Find the coefficient of friction. [4 marks]

::hint
**What you need:** constant speed means the resultant force is $0$, so friction equals $20$ N.

::solution
Vertically: $R=4g=39.2$ N.

The speed is constant, so the acceleration is $0$ and the horizontal forces balance: $F=20$ N.

The crate is moving, so $F=\mu R$: $20=39.2\mu$, which gives $\mu=\dfrac{20}{39.2}\approx0.510$.

So the coefficient of friction is about $0.51$.

**Answer.** $\mu\approx0.51$.
:::

:::exercise In a lift
A person of mass $60$ kg stands in a lift that is accelerating upwards at $1.5$ m s⁻². Take $g=9.8$ m s⁻². Find the normal reaction of the floor on the person. [3 marks]

::hint
**What you need:** upwards positive: $R-60g=60\times1.5$.

::solution
Take upwards as positive. The forces on the person are the normal reaction $R$ upwards and the weight $60g$ downwards.

By Newton's second law: $R-60g=60\times1.5$.

Hence $R=60\times9.8+90=588+90=678$ N.

So the floor pushes on the person with a force of $678$ N.

**Answer.** $678$ N.
:::

:::exercise Two blocks over a pulley
Two blocks of masses $5$ kg and $3$ kg are joined by a light inextensible string that passes over a smooth fixed pulley, with both blocks hanging freely. The system is released from rest. Take $g=9.8$ m s⁻². Find the acceleration of the blocks and the tension in the string. [5 marks]

::hint
**What you need:** the $5$ kg block moves down: $5g-T=5a$ and $T-3g=3a$.

::solution
Let $a$ be the acceleration and $T$ the tension. The heavier block moves down.

For the $5$ kg block (downwards positive): $5g-T=5a$.

For the $3$ kg block (upwards positive): $T-3g=3a$.

Adding: $2g=8a$, so $a=\dfrac{2\times9.8}{8}=2.45$ m s⁻².

Then $T=3g+3a=3\times(9.8+2.45)=36.75$ N.

So the acceleration is $2.45$ m s⁻² and the tension is about $36.8$ N.

**Answer.** $2.45$ m s⁻²; $36.75$ N.
:::

## Application exercises

:::exercise Catching up
Car $A$ passes a point $O$ at a constant speed of $20$ m s⁻¹. At the same moment, car $B$ starts from rest at $O$ and accelerates uniformly at $2.5$ m s⁻² in the same direction. Find when and where $B$ catches up with $A$. [5 marks]

::hint
**What you need:** after $t$ seconds, $A$ has travelled $20t$ and $B$ has travelled $\dfrac12\times2.5t^2$.

::solution
Let $t$ (s) be the time after both cars pass $O$, $t>0$.

Car $A$ moves at constant speed, so its distance from $O$ is $20t$ (m). Car $B$ has $u=0$ and $a=2.5$, so its distance is $\dfrac12\times2.5t^2=1.25t^2$ (m).

$B$ catches $A$ when $1.25t^2=20t$, that is $1.25t(t-16)=0$. Since $t>0$, $t=16$.

At that moment both cars are $20\times16=320$ m from $O$.

So $B$ catches $A$ after $16$ s, $320$ m from $O$.

**Answer.** $16$ s; $320$ m from $O$.
:::

:::exercise A ball from a rooftop
A ball is thrown vertically upwards at $19.6$ m s⁻¹ from the top of a building $24.5$ m high. Take $g=9.8$ m s⁻². Find the time it takes to reach the ground and its speed just before it lands. [5 marks]

::hint
**What you need:** upwards positive, the ground is at $s=-24.5$.

**Steps:**
1. Solve $-24.5=19.6t-4.9t^2$.
2. Use $v=u+at$.

::solution
Take upwards as positive, with the starting point as origin: $u=19.6$, $a=-9.8$, and the ground is at $s=-24.5$.

From $s=ut+\dfrac12at^2$:
$$-24.5=19.6t-4.9t^2\iff4.9t^2-19.6t-24.5=0\iff t^2-4t-5=0.$$

Factorising, $(t-5)(t+1)=0$. Since $t>0$, $t=5$.

From $v=u+at$: $v=19.6-9.8\times5=-29.4$ m s⁻¹. The minus sign means the ball is moving downwards.

So the ball reaches the ground after $5$ s, moving at $29.4$ m s⁻¹.

**Answer.** $5$ s; $29.4$ m s⁻¹.
:::

:::exercise Sliding down a slope
A block of mass $2$ kg is released from rest on a rough plane inclined at $30^\circ$ to the horizontal. The coefficient of friction is $0.2$. Take $g=9.8$ m s⁻². Find the acceleration of the block and the distance it slides in the first $2$ s. [6 marks]

::hint
**What you need:** perpendicular to the plane $R=2g\cos30^\circ$; along the plane $2g\sin30^\circ-\mu R=2a$.

::solution
Perpendicular to the plane there is no acceleration: $R=2g\cos30^\circ=19.6\times0.8660\approx16.97$ N.

The block slides, so friction acts up the plane with $F=\mu R=0.2\times16.97\approx3.395$ N.

Along the plane, downwards positive: $2g\sin30^\circ-F=2a$, that is $9.8-3.395=2a$, so $a\approx3.20$ m s⁻².

With $u=0$ and $t=2$: $s=\dfrac12at^2=\dfrac12\times3.2026\times4\approx6.41$ m.

So the block accelerates at about $3.20$ m s⁻² and slides about $6.41$ m in $2$ s.

**Answer.** $3.20$ m s⁻²; $6.41$ m.
:::

:::exercise A car and its trailer
A car of mass $1200$ kg tows a trailer of mass $400$ kg along a straight level road using a light rigid tow bar. The engine produces a driving force of $2400$ N. The resistances to motion are $300$ N on the car and $100$ N on the trailer. Find the acceleration and the tension in the tow bar. [5 marks]

::hint
**What you need:** the whole system: $2400-300-100=1600a$; the trailer alone: $T-100=400a$.

::solution
Let $a$ (m s⁻²) be the acceleration and $T$ (N) the tension in the tow bar.

For the whole system (car and trailer together): $2400-300-100=1600a$, so $a=\dfrac{2000}{1600}=1.25$ m s⁻².

For the trailer alone: $T-100=400a=400\times1.25=500$, so $T=600$ N.

Check with the car: $2400-300-T=1200\times1.25$ gives $T=600$ N.

So the acceleration is $1.25$ m s⁻² and the tension is $600$ N.

**Answer.** $1.25$ m s⁻²; $600$ N.
:::

:::exercise Challenge: after the string goes slack
Block $A$ of mass $4$ kg lies on a rough horizontal table, with coefficient of friction $0.25$. It is joined by a light inextensible string over a smooth pulley at the edge of the table to block $B$ of mass $3$ kg, which hangs $1.2$ m above the floor. The system is released from rest. Take $g=9.8$ m s⁻². $B$ hits the floor and does not bounce, and $A$ does not reach the pulley.
a) Find the acceleration of the system while $B$ is falling. [4 marks]
b) Find the speed of $B$ just before it hits the floor. [2 marks]
c) Find the total distance moved by $A$ before it comes to rest. [4 marks]

::hint
**What you need:** while the string is taut, $3g-T=3a$ and $T-0.25\times4g=4a$. After $B$ lands, only friction acts on $A$.

**Steps:**
1. Solve for $a$, then $v^2=2a\times1.2$.
2. After the string goes slack, $A$ decelerates at $\mu g$.

::solution
a) For $A$: $R=4g=39.2$ N, so friction is $0.25\times39.2=9.8$ N. With $T$ the tension:
- for $A$: $T-9.8=4a$;
- for $B$: $3g-T=3a$, that is $29.4-T=3a$.

Adding: $29.4-9.8=7a$, so $a=2.8$ m s⁻².

b) For $B$: $u=0$, $a=2.8$, $s=1.2$. From $v^2=u^2+2as$: $v^2=2\times2.8\times1.2=6.72$, so $v\approx2.59$ m s⁻¹.

c) While $B$ falls, $A$ also moves $1.2$ m and reaches speed $v$ with $v^2=6.72$. After $B$ lands the string is slack, and the only horizontal force on $A$ is friction $9.8$ N, so its deceleration is $\dfrac{9.8}{4}=2.45$ m s⁻².

From $0=v^2-2\times2.45s$: $s=\dfrac{6.72}{4.9}\approx1.37$ m.

The total distance is $1.2+1.37\approx2.57$ m.

So the acceleration is $2.8$ m s⁻², $B$ hits the floor at about $2.59$ m s⁻¹, and $A$ moves about $2.57$ m in total.

**Answer.** a) $2.8$ m s⁻²; b) $2.59$ m s⁻¹; c) $2.57$ m.
:::

:::quiz
::mc NB
A particle starts from rest and accelerates at $4$ m s⁻² for $5$ s. How far does it travel?
A. $50$ m
B. $100$ m
C. $20$ m
D. $25$ m
::key A
$s=\dfrac12\times4\times5^2=50$ m.

::mc NB
An object of mass $2$ kg has a resultant force of $10$ N acting on it. What is its acceleration?
A. $20$ m s⁻²
B. $0.2$ m s⁻²
C. $5$ m s⁻²
D. $12$ m s⁻²
::key C
$a=\dfrac{F}{m}=\dfrac{10}{2}=5$ m s⁻².

::mc TH
A box of mass $10$ kg rests on a rough horizontal floor with $\mu=0.3$. Take $g=9.8$ m s⁻². What is the greatest possible friction force?
A. $3$ N
B. $29.4$ N
C. $98$ N
D. $32.7$ N
::key B
$R=10g=98$ N, so $\mu R=0.3\times98=29.4$ N.

::mc TH
A ball is thrown vertically upwards at $9.8$ m s⁻¹. Take $g=9.8$ m s⁻². How long does it take to reach its highest point?
A. $9.8$ s
B. $2$ s
C. $0.5$ s
D. $1$ s
::key D
$0=9.8-9.8t$, so $t=1$ s.

::tf NB TH TH VD
A car has initial speed $10$ m s⁻¹ and constant acceleration $2$ m s⁻² for $5$ s. Decide whether each statement is true or false.
a) Its final speed is $20$ m s⁻¹.
b) It travels $100$ m in the $5$ s.
c) Its average speed over the $5$ s is $15$ m s⁻¹.
d) With zero acceleration it would have travelled $50$ m.
::key T F T T
a) True: $10+2\times5=20$. b) False: $s=10\times5+\dfrac12\times2\times25=75$ m. c) True: $\dfrac{75}{5}=15$. d) True: $10\times5=50$.

::sa TH
A person of mass $50$ kg stands in a lift moving at constant speed. Take $g=9.8$ m s⁻². Find the normal reaction, in newtons.
::key 490
Constant speed means no acceleration, so $R=50g=490$ N.

::sa NB
A cyclist rides at a constant $6$ m s⁻¹ for $10$ s. How many metres does the cyclist travel?
::key 60
$6\times10=60$ m.
:::
