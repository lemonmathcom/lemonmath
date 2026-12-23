---
title: AP Calculus free-response types and how to write them
description: How AP Calculus free-response questions are scored, the recurring question types, justification sentences that earn points, and a worked 9-point example.
minutes: 35
type: guide
---

:::goals
- Know how the six free-response questions are organized, timed and scored.
- Recognize the recurring question types and what each one usually asks.
- Write justifications in the form graders accept.
- Avoid the presentation errors that cost points even when the mathematics is right.
:::

Have you ever done the mathematics correctly and still lost points? On the free-response section of AP Calculus, it happens all the time. This section is half of your AP Calculus score: six questions of nine points each. Unlike the multiple-choice section, every point is tied to something you write down. Many students understand the calculus but lose points on presentation, and the remedy is concrete: learn what graders look for, and practice writing it. See the [published scoring guidelines and sample responses on AP Central](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions). The practice at the end uses Lemonmath’s own criteria. Do read the scoring guidelines for a few recent questions yourself.

Cover your working and leave just the conclusion about a maximum. If a reader asks “How do you know?”, which line would you uncover?

## How the section works

- **Part A:** 2 questions in 30 minutes, with a graphing calculator required. Keep it in **radian mode**.
- **Part B:** 4 questions in 60 minutes, no calculator.
- Each question is worth $9$ points, and the parts are scored independently: a wrong answer in part (a) does not stop you earning points in part (b). If you cannot do part (a), assume a sensible value and carry on.
- Answers **do not need to be simplified**: $\dfrac{3}{2}\left(2^4-1\right)$ is as good as $22.5$, so you can save yourself the extra work.
- **Decimal answers** must be accurate to **three places after the decimal point**, rounded or truncated. Within one question, at most one point is lost for bad rounding. So keep full precision in the middle steps and round only at the end.
- Work must be written in **standard mathematical notation**, not calculator syntax. $\displaystyle\int_1^5x^2\,dx$ is acceptable; "fnInt(X², X, 1, 5)" is not.
Read these through once, because quite a few points are lost here for no good reason.

:::tip What the calculator may do without written steps
On Part A, the calculator can do these jobs for you: graph a function, solve an equation, find a derivative at a point and evaluate a definite integral. For these you only write the setup and the result. For anything else, graders want to see the mathematics that leads to the answer, so write it down.
:::

## The recurring question types

The exact mix changes every year, but look closely and you will see the same few types coming back. The table below gathers the ones that return most often. Know them, and on exam day you meet an old acquaintance rather than a stranger.

| Type | What is usually given | What is usually asked |
|---|---|---|
| Rates in context | A table or a formula for a rate in and a rate out | A Riemann or trapezoidal sum with units, a total amount, a time of maximum, the meaning of a derivative |
| Particle motion | Velocity as a formula, graph or table | When the particle moves left or right, speeding up or slowing down, position, total distance |
| Graph of $f'$ or of $f$ | A graph made of segments and arcs | Extrema and inflection points with justification, values of $g(x)=\displaystyle\int_a^xf(t)\,dt$ |
| Differential equation | $\dfrac{dy}{dx}$ in terms of $x$ and $y$ | Slope field sketch, tangent line approximation, solution by separation of variables |
| Area and volume | Two curves bounding a region | Area, volume with known cross sections, volume of revolution |
| Function analysis | A function defined implicitly, by a table, or as a composition | Derivatives with the chain rule, the mean value theorem or intermediate value theorem, a limit |
| BC only | Parametric or polar curves; a Taylor polynomial or power series | Speed, distance, polar area; Taylor polynomial, error bound, interval of convergence |

## Justification sentences that earn points

What makes a justification earn its point? Graders award it only when the reason is about the right function, is mathematically correct, and actually supports the conclusion. Many students slip here by writing "the function" or "the graph" without saying which one, and scoring guidelines regularly refuse that. So name the function. The table gives a ready sentence for each common conclusion.

| To conclude | Write this |
|---|---|
| Relative maximum of $f$ at $x=a$ | "$f'$ changes from positive to negative at $x=a$." |
| Relative minimum of $f$ at $x=a$ | "$f'$ changes from negative to positive at $x=a$." |
| Absolute extremum on $[a,b]$ | Candidates test: list $f$ at the endpoints and at the critical points, then pick the largest or smallest. |
| Inflection point at $x=a$ | "$f''$ changes sign at $x=a$", or "$f'$ changes from increasing to decreasing at $x=a$." |
| Speeding up at $t=c$ | "$v(c)$ and $a(c)$ have the same sign." |
| Particle changes direction at $t=c$ | "$v$ changes sign at $t=c$." |
| A value exists (IVT) | "$f$ is continuous on $[a,b]$ and $k$ is between $f(a)$ and $f(b)$, so ..." |
| A derivative value exists (MVT) | "$f$ is differentiable, hence continuous, on $[a,b]$, and $\dfrac{f(b)-f(a)}{b-a}=m$, so ..." |
| Over- or underestimate | Tie it to monotonicity (left and right sums) or concavity (tangent lines, trapezoids). |

To see how each of these sentences wins or loses a point, visit the [justification lab](lesson:apcalc-justification-lab): every trap has a losing answer beside a full-mark one.

Two small habits help. First, state the **hypotheses** of a theorem before using it: continuity for the intermediate value theorem, differentiability for the mean value theorem. Why? Because a theorem only works when its hypotheses hold, and graders want to see that you know it. Second, interpret answers **in context, with units**. For example: "At time $t=3$ hours, the amount of water in the tank is decreasing at a rate of $2.5$ litres per hour."

## A worked example with an illustrative scoring

To see how the points are shared out, we will work one complete question. The question below is original, written in the style of a no-calculator particle question. The point breakdown imitates the way published scoring guidelines split the $9$ points. Try it yourself first, then compare with the solution point by point.

:::example A particle question, scored
A particle moves along the $x$-axis with velocity $v(t)=t^2-6t+8$ for $0\le t\le5$. At $t=0$ it is at $x=2$.

(a) On what open intervals is the particle moving to the left? Give a reason.
(b) Is the speed of the particle increasing or decreasing at $t=1$? Give a reason.
(c) Find the position of the particle at $t=3$.
(d) Find the total distance the particle travels from $t=0$ to $t=5$.

**Solution and points.**

(a) $v(t)=(t-2)(t-4)<0$ for $2<t<4$. The particle moves left on $(2,4)$ because $v(t)<0$ there. **2 points:** one for the interval, one for the reason.

(b) $v(1)=3>0$ and $a(t)=2t-6$, so $a(1)=-4<0$. Velocity and acceleration have opposite signs, so the speed is decreasing. **2 points:** one for $a(1)$, one for the conclusion with its reason.

(c) $x(3)=2+\displaystyle\int_0^3\left(t^2-6t+8\right)dt=2+\left[\frac{t^3}{3}-3t^2+8t\right]_0^3=2+6=8$. **2 points:** one for the integral with the initial position, one for the answer.

(d) Split where $v$ changes sign: $\displaystyle\int_0^2v\,dt=\frac{20}{3}$, $\displaystyle\int_2^4v\,dt=-\frac43$ and $\displaystyle\int_4^5v\,dt=\frac43$. The total distance is $\dfrac{20}{3}+\dfrac43+\dfrac43=\dfrac{28}{3}$. **3 points:** one for using $|v|$ or splitting at the sign changes, one for the antiderivative, one for the answer.
:::

Now look back at the question and see where points could disappear even with correct mathematics. In (a), an interval with no reason. In (b), "slowing down" with no mention of $v$ and $a$. In (c), a position without the starting value $2$. In (d), the net displacement $\dfrac{20}{3}$ instead of the distance. Many students slip in exactly these places.

## Presentation habits that protect your score

:::warning Errors that cost points with correct mathematics
- **Bald answers.** On no-calculator questions, a number with no supporting work usually earns very little.
- **Linkage errors.** Writing $\displaystyle\int_0^3v(t)\,dt=x(3)$ when you mean $x(3)-x(0)$. An equals sign between unequal things can cost the point.
- **Rounding too early.** Keep the full calculator value in memory and round only the reported answer.
- **Degree mode** on the calculator part. The numbers then come out completely off.
- **Answering a different question.** "When is $f$ increasing?" needs intervals of $x$. "What is the maximum value?" needs a value of $f$, not $x$.
- **Missing units** when the question asks for them.
Every one of these is cured by habit, not by more calculus. Before you hand in a paper, read your work once against this list.
:::

:::tip How to practice in the last six weeks
1. Each week, do two released free-response questions under time: $15$ minutes each.
2. Grade yourself with the official scoring guideline, point by point, as strictly as a real grader would.
3. Copy every justification you missed into your error log, in the exact form the guideline uses.
4. Read the scoring commentary for one question a week: it shows real student responses and why each point was or was not earned.
Do not worry if your first self-scored papers look low. Log the errors, practice again, and the score will climb.
:::

The AP Calculus AB and AP Calculus BC exam pages on AP Central have released questions from past years, with scoring guidelines and sample responses. Use the guidelines to see how the graders award points for each step. You can also take Lemonmath's full [AB free-response exam](lesson:apcalc-frq-exam-ab) or [BC free-response exam](lesson:apcalc-frq-exam-bc), each with a point-by-point key. To come back to where we began: losing points with correct mathematics is real, but it can be trained away. Remember that every point is tied to something you write down. Pick one question, set a timer and begin this week.

<section id="practice-ab" tabindex="-1">

## AP Calculus quick practice · Justifying an extremum

**Round A · 7 minutes.** Write your solution by hand, including units and justification. Then open the guide. Award one practice point for each criterion met. Lemonmath wrote this four-point checklist for practice. It is not an official AP scoring guide. Your check marks are used only on this page.

A tank initially contains 10 litres of water. For $0\le t\le 4$ minutes the net rate of change of the amount of water is $r(t)=6-2t$ litres per minute. Find the amount after 4 minutes. At what time is the amount greatest over the given interval? Justify your answer.

<div class="drill-mark">

:::solution Check your work and score round A
1. <span data-drill-skill="calc.accumulate"></span>Set up the final amount correctly, $V(4)=10+\int_0^4(6-2t)\,dt$.
2. <span data-drill-skill="calc.accumulate"></span>Calculate $V(4)=10+24-16=18$ litres, with units.
3. <span data-drill-skill="calc.extrema"></span>Identify $t=3$ minutes by solving $r(t)=0$.
4. <span data-drill-skill="calc.extrema"></span>Explain that $r(t)>0$ before minute 3 and $r(t)<0$ afterwards, so the amount increases and then decreases. You can also compare $V(0)=10$, $V(3)=19$ and $V(4)=18$.

**A response worth 3/4.** “$V(4)=10+\int_0^4(6-2t)\,dt=18$ litres. The amount is greatest at $t=3$ minutes because $r(3)=0$.” This stops at step 3. A zero rate alone does not distinguish a maximum from a minimum.
:::

</div>

**Repair the reasoning.** Cover the solution and write a sentence beginning “The amount of water increases until…”. If you missed the initial amount, review [accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc).

<details class="drill-b" id="practice-b">
<summary>Round B · 7 min · Try again in three days</summary>

A particle starts at $x(0)=12$ metres. Its velocity graph consists of two straight line segments joining $(0,-4)$, $(2,0)$ and $(5,3)$ in order. Time is in seconds and velocity is in metres per second. Find $x(5)$ and the time at which the position is smallest on $[0,5]$. Justify your answer.

<div class="drill-mark">

:::solution Check your work and score round B
1. <span data-drill-skill="calc.accumulate"></span>Find the signed area of the two triangles, $-\frac{2\cdot4}{2}+\frac{3\cdot3}{2}=-4+4.5=0.5$ metres.
2. <span data-drill-skill="calc.accumulate"></span>Add the initial position to obtain $x(5)=12+0.5=12.5$ metres.
3. <span data-drill-skill="calc.extrema"></span>Identify $t=2$ seconds as the time of minimum position.
4. <span data-drill-skill="calc.extrema"></span>Explain that the velocity changes from negative to positive, so the position decreases and then increases. Alternatively, compare $x(0)=12$, $x(2)=8$ and $x(5)=12.5$.

If you got $8.5$ metres, you found the distance travelled. If you got $0.5$ metres, you found the displacement. The question asks for final position.
:::

</div>

</details>

</section>
