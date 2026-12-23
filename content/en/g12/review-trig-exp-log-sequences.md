---
title: "Revision: trigonometry, exponentials, logarithms and sequences"
description: Revise trigonometric functions and equations, exponentials, logarithms and growth models, arithmetic and geometric sequences and limits, in exam style.
minutes: 40
---

:::goals
- Use the trigonometric identities correctly, solve basic trigonometric equations and count solutions in an interval.
- Manipulate powers and logarithms; solve exponential and logarithmic equations and inequalities with their conditions.
- Set up and solve exponential growth and decay models (compound interest, bacteria, a drug in the blood).
- Use the formulas for arithmetic and geometric sequences, the sum to infinity and basic limits.
:::

Open an exam paper and you will not find one long question on these grade 11 topics. They turn up here and there instead. Part I usually has two to four short questions: a trigonometric identity, a logarithmic equation, a term of a sequence, a limit. Part II or Part III often has a real-life model using an exponential or trigonometric function. Altogether these topics are usually worth about $1$ to $1.5$ marks, and you can collect them in full if the formulas are ready in your head.

So we revise in the quickest way: a short reminder of the formulas in each area, then worked examples that look exactly like exam questions. If a formula has slipped away, don't worry. It usually comes back once you use it.

## Trigonometric functions and equations

:::theorem Identities and basic equations
- $\sin^2x+\cos^2x=1$; $\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$; $\sin2x=2\sin x\cos x$.
- $\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$; $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$.
- $\sin x=\sin\alpha\iff x=\alpha+k2\pi$ or $x=\pi-\alpha+k2\pi$; $\cos x=\cos\alpha\iff x=\pm\alpha+k2\pi$; $\tan x=\tan\alpha\iff x=\alpha+k\pi$ ($k\in\mathbb{Z}$).
- The functions $y=A\sin(\omega x+\varphi)$ and $y=A\cos(\omega x+\varphi)$ have period $\dfrac{2\pi}{|\omega|}$ and take values in $[-|A|, |A|]$.
:::

A trigonometric equation has infinitely many solutions, so when a question asks for the number of solutions in an interval, we have to filter them. Write the general solution, then try each integer $k$ and see which values land in the interval. The unit circle works too. The example below is the most basic kind: finding the general solution.

:::example Multiple choice: a basic cosine equation
The solutions of the equation $2\cos x+1=0$ are

**A.** $x=\pm\dfrac{2\pi}{3}+k2\pi$, $k\in\mathbb{Z}$.

**B.** $x=\pm\dfrac{\pi}{3}+k2\pi$, $k\in\mathbb{Z}$.

**C.** $x=\dfrac{2\pi}{3}+k\pi$, $k\in\mathbb{Z}$.

**D.** $x=\pm\dfrac{2\pi}{3}+k\pi$, $k\in\mathbb{Z}$.

**Solution.** We write it in the form $\cos x=\cos\alpha$, using $\cos\dfrac{2\pi}{3}=-\dfrac12$:

$$2\cos x+1=0\iff\cos x=-\frac12=\cos\frac{2\pi}{3}\iff x=\pm\frac{2\pi}{3}+k2\pi.$$

The answer is **A**. Option B corresponds to $\cos x=\dfrac12$ (a lost minus sign); options C and D wrongly use the period $\pi$ of $\tan$.
:::

Have you ever watched an observation wheel turn? A capsule rises, falls, and then rises again just as before. Trigonometric functions describe repeated motion like this very well. The graph below shows the height of one capsule over one turn of the wheel.

:::graph Height of a capsule $h(t)=22-20\cos\dfrac{\pi t}{10}$ over one turn
alt: A sine-shaped graph from 0 to 20 minutes, starting at a height of 2 metres, rising to a highest point of 42 metres at t equal 10 and returning to 2 metres; a dashed horizontal line is drawn at a height of 32 metres
x: 0..20
y: 0..45
plot: 22 - 20*cos(pi*x/10) ; 0..20
hline: 32 ; dashed
point: (0, 2) "(0, 2)" right
point: (10, 42) "(10, 42)" below
:::

:::example True/false: an observation wheel
An observation wheel turns at a constant speed. The height (in metres) of a capsule above the ground after $t$ minutes is $h(t)=22-20\cos\dfrac{\pi t}{10}$, $t\ge0$.

a) The lowest height of the capsule is $0$ m.

b) One turn of the wheel takes $20$ minutes.

c) At time $t=10$ minutes the capsule is $42$ m high.

d) During one turn, the capsule spends $10$ minutes at a height of $32$ m or more.

**Solution.** We use $-1\le\cos\dfrac{\pi t}{10}\le1$ and the period formula.

a) **False.** When $\cos\dfrac{\pi t}{10}=1$, the lowest height is $22-20=2$ m.

b) **True.** The period is $\dfrac{2\pi}{\pi/10}=20$ minutes.

c) **True.** $h(10)=22-20\cos\pi=22+20=42$ m.

d) **False.** For $t\in[0, 20]$ we solve the inequality:

$$22-20\cos\frac{\pi t}{10}\ge32\iff\cos\frac{\pi t}{10}\le-\frac12\iff\frac{2\pi}{3}\le\frac{\pi t}{10}\le\frac{4\pi}{3}\iff\frac{20}{3}\le t\le\frac{40}{3}.$$

That time is $\dfrac{40}{3}-\dfrac{20}{3}=\dfrac{20}{3}\approx6.67$ minutes, not $10$ minutes.

So the answers are a) False, b) True, c) True, d) False.
:::

## Exponential and logarithmic functions

:::theorem Powers, logarithms and models
- For $0<a\neq1$ and $b, c>0$: $\log_a(bc)=\log_ab+\log_ac$, $\log_a\dfrac bc=\log_ab-\log_ac$, $\log_ab^\alpha=\alpha\log_ab$, $\log_ab=\dfrac{\log_cb}{\log_ca}$.
- $a^x=b\iff x=\log_ab$ (needs $b>0$); $\log_ax=b\iff x=a^b$ (needs $x>0$).
- In inequalities: with $a>1$ keep the direction; with $0<a<1$ **reverse** it.
- Compound interest: $A=A_0(1+r)^n$. Growth or decay: $N(t)=N_0e^{kt}$ or $N(t)=N_0\cdot q^t$ (growth when $q>1$, decay when $0<q<1$).
:::

With a logarithmic equation, we **state the conditions** before we do anything else. Why? A logarithm only makes sense when what is inside it is positive, and the steps that follow can bring in solutions that break this. Skipping this step is the most common way to lose marks, so write the conditions on your very first line.

:::example Multiple choice: a logarithmic equation
The solution set of the equation $\log_2(x-1)+\log_2(x+1)=3$ is

**A.** $\{3\}$.

**B.** $\{-3, 3\}$.

**C.** $\{-3\}$.

**D.** $\{\sqrt7\}$.

**Solution.** The condition is $x>1$. We combine the sum of two logarithms into the logarithm of a product:

$$\log_2\big[(x-1)(x+1)\big]=3\iff x^2-1=2^3=8\iff x=3\ \text{or}\ x=-3.$$

Checking against $x>1$, only $x=3$ is accepted. The answer is **A**. Option B forgets the condition; option D computes $2^3$ as $2\cdot3$.
:::

:::example Short answer: a drug in the blood
After an injection, the concentration of a drug in a patient's blood is $C(t)=40\cdot0.8^t$ (mg/L), where $t$ is the number of hours since the injection. After how many hours has the concentration fallen to $5$ mg/L (to 1 decimal place)?

**Solution.** We solve the exponential equation by taking logarithms:

$$40\cdot0.8^t=5\iff0.8^t=\frac18\iff t=\log_{0.8}\frac18=\frac{\ln0.125}{\ln0.8}\approx9.32.$$

So after about $9.3$ hours (write $9.3$).

**Check.** Each hour $80\%$ of the drug remains, so after $9$ hours there is $40\cdot0.8^9\approx5.4$ mg/L, slightly more than $5$; the answer $9.3$ is sensible.
:::

:::warning Common traps with exponentials and logarithms
- **Forgetting the conditions** of a logarithm. You finish solving and accept a solution that makes the expression inside the logarithm negative. Check each solution against the conditions before you give the answer.
- **Not reversing the inequality** when the base is between $0$ and $1$. For example $\log_{\frac12}x\ge-2\iff0<x\le4$, not $x\ge4$.
- **Using a false rule**: $\log_a(b+c)$ is **not** equal to $\log_ab+\log_ac$. The addition rule belongs to the logarithm of a product.
:::

## Arithmetic and geometric sequences

:::theorem The two kinds of sequence
| | Arithmetic sequence (common difference $d$) | Geometric sequence (common ratio $q$) |
|---|---|---|
| General term | $u_n=u_1+(n-1)d$ | $u_n=u_1\cdot q^{n-1}$ |
| Sum of the first $n$ terms | $S_n=\dfrac{n(u_1+u_n)}{2}=\dfrac{n\big[2u_1+(n-1)d\big]}{2}$ | $S_n=\dfrac{u_1(1-q^n)}{1-q}$ ($q\neq1$) |
| Three consecutive terms | $u_k=\dfrac{u_{k-1}+u_{k+1}}{2}$ | $u_k^2=u_{k-1}\cdot u_{k+1}$ |
:::

Exam questions rarely say "here is an arithmetic sequence". The sequence is usually hidden inside a story. Seats per row increasing by the same amount each time form an arithmetic sequence. Money growing by a percentage forms a geometric sequence. Once you spot the sequence "in disguise", you have got past the hardest part of the problem.

:::example Short answer: seats in a hall
A hall has $20$ rows of seats. The first row has $16$ seats, and each row has $2$ seats more than the row in front of it. How many seats does the hall have altogether?

**Solution.** The numbers of seats form an arithmetic sequence with $u_1=16$, $d=2$, $n=20$:

$$S_{20}=\frac{20\big[2\cdot16+19\cdot2\big]}{2}=10\cdot70=700.$$

So the hall has $700$ seats.

**Look back.** The last row has $u_{20}=16+19\cdot2=54$ seats; using $u_1+20d$ is the common "one difference too many" error.
:::

## Limits

:::note Basic limits
- Two limits to know by heart: $\lim\dfrac{1}{n^k}=0$ ($k>0$) and $\lim q^n=0$ when $|q|<1$.
- The limit of a rational expression in $n$: divide the numerator and the denominator by the highest power of $n$ in the denominator.
- For a sum to infinity ($|q|<1$), the sum is $S=u_1+u_1q+u_1q^2+\cdots=\dfrac{u_1}{1-q}$.
- A limit of a function of the form $\dfrac00$: factorise, then cancel the common factor. For example $\lim\limits_{x\to2}\dfrac{x^2-4}{x-2}=\lim\limits_{x\to2}(x+2)=4$.
:::

:::example Multiple choice: the limit of a sequence
The value of $\lim\dfrac{2n^2+1}{n^2-3n}$ is

**A.** $0$.

**B.** $-\dfrac13$.

**C.** $2$.

**D.** $+\infty$.

**Solution.** We divide the numerator and the denominator by $n^2$:

$$\lim\frac{2n^2+1}{n^2-3n}=\lim\frac{2+\frac{1}{n^2}}{1-\frac3n}=\frac{2+0}{1-0}=2.$$

The answer is **C**. Option B takes the ratio $\dfrac{1}{-3}$ of the lowest-order coefficients by mistake.
:::

## Key terms

:::terms
- basic trigonometric equation | phương trình lượng giác cơ bản
- period | chu kì
- natural logarithm | lôgarit tự nhiên
- compound interest | lãi kép
- exponential growth | tăng trưởng mũ
- arithmetic sequence | cấp số cộng
- geometric sequence | cấp số nhân
- common difference | công sai
- common ratio | công bội
- convergent geometric series (sum to infinity) | cấp số nhân lùi vô hạn
- limit | giới hạn
:::

## Exercises

Now it is your turn. The exercises go from easy to hard, and each one states its exam format so you can get used to how questions are asked. Take them one at a time. If one will not work out, look back at the formula and try again.

**A question to start with.** Which double-angle formula needs only the sine?

:::exercise Multiple choice
Given $\sin x=\dfrac13$, the value of $\cos2x$ is

**A.** $\dfrac79$. **B.** $\dfrac13$. **C.** $-\dfrac79$. **D.** $\dfrac89$.

::hint
**What you need:** $\cos2x=1-2\sin^2x$.

**Steps:**
1. Find $\sin^2x$.
2. Substitute into the identity.

::solution
Using the double-angle formula $\cos2x=1-2\sin^2x$, we have
$$\cos2x=1-2\cdot\left(\frac13\right)^2=1-\frac29=\frac79.$$

So the answer is **A**.

*Remark.* Option B forgets to square $\sin x$; option C uses the wrong formula $2\sin^2x-1$; option D is the value of $\cos^2x$.

**Answer.** A.
:::

:::exercise Multiple choice
The solutions of the equation $\tan x=\sqrt3$ are

**A.** $x=\dfrac{\pi}{3}+k\pi$. **B.** $x=\dfrac{\pi}{3}+k2\pi$. **C.** $x=\dfrac{\pi}{6}+k\pi$. **D.** $x=\pm\dfrac{\pi}{3}+k\pi$ ($k\in\mathbb{Z}$).

::hint
**What you need:** $\tan x=\tan\alpha\iff x=\alpha+k\pi$; $\tan\dfrac{\pi}{3}=\sqrt3$.

**Steps:**
1. Find $\alpha$ with $\tan\alpha=\sqrt3$.
2. Write the general solution with period $\pi$.

::solution
We have $\sqrt3=\tan\dfrac{\pi}{3}$. Hence the equation becomes
$$\tan x=\tan\frac{\pi}{3}.$$

The function $y=\tan x$ is periodic with period $\pi$, so
$$\tan x=\tan\frac{\pi}{3}\iff x=\frac{\pi}{3}+k\pi\quad(k\in\mathbb Z).$$

So the answer is **A**.

*Remark.* Option B uses the period $2\pi$ and misses half of the solutions; option C confuses this with $\tan\dfrac{\pi}{6}=\dfrac{\sqrt3}{3}$.

**Answer.** A.
:::

:::exercise Multiple choice
Let $a=\log_23$. Then $\log_224$ equals

**A.** $3a$. **B.** $3+a$. **C.** $8+a$. **D.** $1+3a$.

::hint
**What you need:** $\log_2(bc)=\log_2b+\log_2c$.

**Steps:**
1. Write $24=8\cdot3$.
2. Use $\log_28=3$.

::solution
We have $24=8\cdot3$. Using the rule for the logarithm of a product, we get
$$\log_224=\log_2(8\cdot3)=\log_28+\log_23=3+a.$$

So the answer is **B**.

*Remark.* Option A turns the sum into a product; option C forgets to work out $\log_28=3$.

**Answer.** B.
:::

:::exercise True/false
The geometric sequence $(u_n)$ has $u_1=3$ and common ratio $q=2$.

a) $u_5=48$.

b) The sum of the first $5$ terms is $93$.

c) $u_n=3\cdot2^n$ for every $n\ge1$.

d) The number $384$ is the $7$th term of the sequence.

::hint
**What you need:** $u_n=u_1q^{n-1}$; $S_n=\dfrac{u_1(1-q^n)}{1-q}$.

**Steps:**
1. Compute $u_5$ and $S_5$.
2. Solve $3\cdot2^{n-1}=384$.

::solution
The general term of the geometric sequence is $u_n=u_1q^{n-1}=3\cdot2^{n-1}$.

a) **True.** We have $u_5=3\cdot2^{5-1}=3\cdot16=48$.

b) **True.** The sum of the first $n$ terms is $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$, so
$$S_5=\frac{3\left(1-2^5\right)}{1-2}=\frac{3\cdot(-31)}{-1}=93.$$

c) **False.** As above, $u_n=3\cdot2^{n-1}$. The formula $u_n=3\cdot2^n$ gives $u_1=6\neq3$.

d) **False.** We have $u_n=384\iff3\cdot2^{n-1}=384\iff2^{n-1}=128=2^7\iff n=8$. So $384$ is the 8th term, not the 7th.

So statements a) and b) are true; statements c) and d) are false.

**Answer.** a) True; b) True; c) False; d) False.
:::

:::exercise Short answer
Find the sum of the solutions of the equation $4^x-6\cdot2^x+8=0$.

::hint
**What you need:** $4^x=(2^x)^2$; put $t=2^x>0$.

**Steps:**
1. Solve the quadratic equation in $t$.
2. Find $x$ from $2^x=t$.

::solution
We have $4^x=\left(2^x\right)^2$. Let $t=2^x$ ($t>0$); the equation becomes
$$t^2-6t+8=0.$$

We have $\Delta'=9-8=1$, so $t=3+1=4$ or $t=3-1=2$. Both values satisfy $t>0$.

- For $t=2$: $2^x=2$, so $x=1$.
- For $t=4$: $2^x=4=2^2$, so $x=2$.

The equation has two solutions, $x=1$ and $x=2$, so the sum of the solutions is $1+2=3$.

So the sum of the solutions of the equation is $3$.

**Answer.** $3$.
:::

:::exercise Short answer
How many integer solutions does the inequality $\log_{\frac12}(x-2)\ge-2$ have?

::hint
**What you need:** the base $\dfrac12<1$, so the direction reverses; the condition is $x-2>0$.

**Steps:**
1. Write $-2=\log_{\frac12}4$.
2. Solve $0<x-2\le4$.

::solution
Condition: $x-2>0$, that is $x>2$.

We have $-2=\log_{\frac12}\left(\dfrac12\right)^{-2}=\log_{\frac12}4$. The inequality becomes
$$\log_{\frac12}(x-2)\ge\log_{\frac12}4.$$

Since the base $\dfrac12$ lies in $(0, 1)$, the function $y=\log_{\frac12}t$ is decreasing; hence the inequality is equivalent to
$$x-2\le4,\ \text{that is}\ x\le6.$$

Combining with the condition $x>2$, we get $2<x\le6$. The integer solutions are $3$, $4$, $5$, $6$.

So the inequality has $4$ integer solutions.

**Answer.** $4$.
:::

:::exercise Short answer
Your friend An deposits $100$ million đồng in a bank at $6\%$ interest per year, with the interest added to the balance every year. After at least how many years is the balance $150$ million đồng or more?

::hint
**What you need:** $A=A_0(1+r)^n$; $n$ is a positive integer.

**Steps:**
1. Solve $100\cdot1.06^n\ge150$.
2. Take the least integer that works.

::solution
Let $n$ be the number of years ($n$ is a positive integer). By the compound interest formula, after $n$ years the balance is
$$T_n=100\cdot(1+6\%)^n=100\cdot1.06^n\ \text{(million đồng)}.$$

The balance reaches $150$ million đồng or more when
$$100\cdot1.06^n\ge150\iff1.06^n\ge1.5\iff n\ge\log_{1.06}1.5\approx6.96.$$

Since $n$ is an integer, $n\ge7$.

Check: $100\cdot1.06^6\approx141.9<150$ and $100\cdot1.06^7\approx150.4\ge150$ (million đồng).

So after at least $7$ years the balance is $150$ million đồng or more.

**Answer.** $7$.
:::

:::exercise Short answer
A culture starts with $1000$ bacteria, and the number doubles every $3$ hours, so after $t$ hours there are $N(t)=1000\cdot2^{\frac t3}$ bacteria. After at least how many whole hours does the number exceed $20\,000$?

::hint
**What you need:** $2^{\frac t3}>20\iff\dfrac t3>\log_220$.

**Steps:**
1. Solve the exponential inequality.
2. Take the least integer that works, then check.

::solution
The number of bacteria exceeds $20\,000$ when
$$1000\cdot2^{\frac t3}>20\,000\iff2^{\frac t3}>20\iff\frac t3>\log_220\iff t>3\log_220\approx12.97.$$

Since $t$ is a whole number, $t\ge13$.

Check: $N(12)=1000\cdot2^4=16\,000<20\,000$ and $N(13)=1000\cdot2^{\frac{13}{3}}\approx20\,159>20\,000$.

So after at least $13$ hours the number of bacteria exceeds $20\,000$.

**Answer.** $13$.
:::

:::exercise Written answer
Solve the equation $\sin2x=\cos x$ on $[0, \pi]$.

::hint
**What you need:** $\sin2x=2\sin x\cos x$; turn it into a product equal to zero.

**Steps:**
1. Write $\cos x(2\sin x-1)=0$.
2. Solve each factor and keep the solutions in $[0, \pi]$.

::solution
Using the double-angle formula $\sin2x=2\sin x\cos x$, the equation becomes
$$2\sin x\cos x-\cos x=0\iff\cos x\,(2\sin x-1)=0.$$

Hence $\cos x=0$ or $\sin x=\dfrac12$.

- On $[0, \pi]$, $\cos x=0\iff x=\dfrac{\pi}{2}$.
- On $[0, \pi]$, $\sin x=\dfrac12\iff x=\dfrac{\pi}{6}$ or $x=\dfrac{5\pi}{6}$.

So on $[0, \pi]$ the equation has three solutions: $x=\dfrac{\pi}{6}$, $x=\dfrac{\pi}{2}$, $x=\dfrac{5\pi}{6}$.

**Answer.** $x\in\left\{\dfrac{\pi}{6}, \dfrac{\pi}{2}, \dfrac{5\pi}{6}\right\}$.
:::

:::exercise Short answer (challenge)
A ball is dropped from a height of $10$ m onto the floor. Each time it hits the floor, it bounces back up to $\dfrac34$ of its previous height. Assuming it bounces like this for ever, find the total distance travelled by the ball (in m).

::hint
**What you need:** the sum to infinity $S=\dfrac{u_1}{1-q}$.

**Steps:**
1. The distance is the first drop of $10$ m, then for each bounce one trip up and an equal trip down.
2. The bounce heights $7.5$, $7.5\cdot\dfrac34$, … form a convergent geometric series.

::solution
The distance travelled by the ball consists of the first drop of $10$ m and the bounces up and down.

The bounce heights form a geometric sequence with first term $u_1=10\cdot\dfrac34=7.5$ (m) and common ratio $q=\dfrac34$. Since $|q|<1$, the bounce heights add up to
$$S=\frac{u_1}{1-q}=\frac{7.5}{1-\frac34}=30\ \text{(m)}.$$

On each bounce the ball goes up and comes down the same height, so each height is travelled twice. Hence the total distance travelled is
$$10+2\cdot30=70\ \text{(m)}.$$

So the ball travels $70$ m in total.

**Answer.** $70$.
:::

## Mini test

:::quiz
::mc NB
The period of the function $y=\sin2x$ is
A. $2\pi$.
B. $\pi$.
C. $\dfrac{\pi}{2}$.
D. $4\pi$.
::key B
The period is $\dfrac{2\pi}{2}=\pi$. Option D multiplies by $2$ instead of dividing; option A is the period of $\sin x$.

::mc TH
The solution of the equation $\log_3(2x-1)=2$ is
A. $x=\dfrac92$.
B. $x=\dfrac72$.
C. $x=5$.
D. $x=\dfrac32$.
::key C
$2x-1=3^2=9\iff x=5$ (and $2x-1>0$ holds). Option A forgets the $-1$, option B computes $3^2=6$, and option D takes $2x-1=2$.

::mc NB
The arithmetic sequence $(u_n)$ has $u_1=2$ and common difference $d=3$. The term $u_{10}$ is
A. $32$.
B. $26$.
C. $30$.
D. $29$.
::key D
$u_{10}=2+9\cdot3=29$. Option A uses $u_1+10d$ by mistake and option B uses $u_1+8d$.

::mc TH
The value of $\lim\dfrac{3n-1}{n+2}$ is
A. $3$.
B. $-\dfrac12$.
C. $1$.
D. $+\infty$.
::key A
Divide the numerator and denominator by $n$: $\dfrac{3-\frac1n}{1+\frac2n}\to3$. Option B is the ratio of the two constant terms.

::tf NB TH TH TH
Consider the function $y=\log_2x$.
a) The domain of the function is $(0, +\infty)$.
b) The function is increasing on its domain.
c) The graph passes through the point $(0, 1)$.
d) $\log_2x<3\iff x<8$.
::key T T F F
a) True: we need $x>0$. b) True: the base $2>1$. c) False: the graph passes through $(1, 0)$; the point $(0, 1)$ is on the graph of $y=2^x$. d) False: the condition is missing; $\log_2x<3\iff0<x<8$.

::sa TH
Find the sum to infinity $S=6+2+\dfrac23+\dfrac29+\cdots$.
::key 9
$u_1=6$ and $q=\dfrac13$, so $S=\dfrac{6}{1-\frac13}=9$.

::sa VD
How many solutions does the equation $\sin x=\dfrac12$ have in $[0, 3\pi]$?
::key 4
The solutions are $x=\dfrac{\pi}{6}+k2\pi$ and $x=\dfrac{5\pi}{6}+k2\pi$. In $[0, 3\pi]$ they are $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{13\pi}{6}$, $\dfrac{17\pi}{6}$, that is $4$ solutions.

::sa TH
Mai's class posts a clip of their teacher dancing with the students. It has $500$ views at the moment it is posted, and the number of views doubles every hour. After at least how many whole hours does it pass $100\,000$ views?
::key 8
After $n$ hours there are $500\cdot2^n$ views. We need $500\cdot2^n>100\,000\iff2^n>200\iff n>\log_2200\approx7.64$. So at least $8$ hours are needed.
:::
