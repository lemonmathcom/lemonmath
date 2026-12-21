---
title: A-level Pure Mathematics practice paper
description: "An A-level Pure Mathematics practice paper: 2 hours, calculator allowed, 100 marks, 14 questions rising in difficulty, with mark-by-mark worked solutions."
minutes: 120
type: exam
---

On the morning of a Pure paper, the hardest part is often not a single question but the long, quiet stretch of two hours in which you have to keep thinking clearly, page after page. This paper gives you a safe place to practise exactly that, at home and at your own desk, before the real day comes. Set a timer, put your notes away, and treat it as gently and as seriously as you would the real thing.

| Before you start | |
|---|---|
| Time | $2$ hours ($120$ minutes) for $100$ marks: a little over a minute per mark |
| Equipment | Pen, pencil, ruler and a calculator (a scientific calculator is enough; no calculator that does algebra, differentiation or integration symbolically) |
| Questions | $14$ questions, from short warm-ups to a long final question; answer all of them |
| How to self-mark | **M** marks are method marks: you earn them for a correct method, even after a small slip. **A** marks are accuracy marks: they need a correct answer from a correct method, so an A mark cannot be earned without the M mark before it. **B** marks are independent marks for a correct statement or result |

The format follows the Pure Mathematics papers of the English boards. In Pearson Edexcel 9MA0, Paper 1 and Paper 2 are both Pure Mathematics papers of $2$ hours and $100$ marks, and calculators are permitted. In AQA 7357, Paper 1 is a $2$-hour, $100$-mark paper on pure content only, and a calculator is required in all of the AQA papers. In OCR A H240, the Pure Mathematics component is also $2$ hours and $100$ marks, and you may use a scientific or graphical calculator. If you sit Cambridge 9709, your Pure papers (Paper 1 and Paper 3) are shorter: $1$ hour $50$ minutes and $75$ marks each. AQA tests vectors in Paper 2 rather than Paper 1, so for AQA students question 9 is simply extra practice. All questions are written by Lemonmath; they are not real exam questions, although they follow the style of the specifications.

Checked on 21 December 2026 against [the Pearson Edexcel 9MA0 specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 at a glance](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [the AQA 7357 specification](https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7357-SP-2017.PDF), [OCR H240 at a glance](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance), [the OCR H240/01 sample paper](https://ocr-live-prd95.cambridgeassessment.org.uk/Images/308724-unit-h240-01-pure-mathematics-sample-assessment-material.pdf) and [the Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

**Instructions.** Show your working in every question, because most of the marks on an A-level paper are given for the method you write down, not only for the final line. When a question says "show that", the answer is already printed, so every step that leads to it must be visible. Give non-exact answers to $3$ significant figures unless the question asks for something else, and give exact answers when the question says "exact". Each question has a short hint: keep it covered unless you are truly stuck, and open the solution only when you have written your own answer.

:::exercise [5 marks]
$f(x)=2x^2-12x+23$.

(a) Write $f(x)$ in the form $a(x+b)^2+c$, where $a$, $b$ and $c$ are constants. [3 marks]
(b) Write down the coordinates of the turning point of the graph of $y=f(x)$. [1 mark]
(c) Explain why the equation $f(x)=0$ has no real roots. [1 mark]

::hint
**What you need:** take out the factor $2$ from the first two terms, then complete the square inside the bracket.

**Steps:** $2(x^2-6x)+23$, then $x^2-6x=(x-3)^2-9$.

::solution
(a) Taking out the factor $2$ from the first two terms, we have
$$f(x)=2(x^2-6x)+23.$$

Completing the square, $x^2-6x=(x-3)^2-9$, so
$$f(x)=2\big[(x-3)^2-9\big]+23=2(x-3)^2+5.$$

*Marks:* M1 for taking out the $2$ and starting to complete the square; A1 for $a=2$ and $b=-3$; A1 for $c=5$.

(b) The squared term is smallest, equal to $0$, when $x=3$, so the turning point is $(3, 5)$. *Marks:* B1, which can be earned from a correct (a) or by any other correct method.

(c) Since $(x-3)^2\ge0$, we have $f(x)\ge5>0$ for every $x$. The graph never reaches the $x$-axis, so $f(x)=0$ has no real roots. *Marks:* B1 for a reason that uses the minimum value $5$ (or a negative discriminant, $144-184=-40<0$).

So $f(x)=2(x-3)^2+5$, the turning point is $(3, 5)$, and the equation has no real roots because $f(x)$ is never less than $5$.

**Answer.** (a) $2(x-3)^2+5$; (b) $(3, 5)$; (c) the minimum value of $f$ is $5>0$.
:::

:::exercise [5 marks]
The equation $kx^2+4x+(k-3)=0$, where $k$ is a constant, has two distinct real roots.

(a) Show that $k^2-3k-4<0$. [2 marks]
(b) Hence find the set of possible values of $k$. [3 marks]

::hint
**What you need:** two distinct real roots means the discriminant $b^2-4ac$ is positive.

**Steps:** write $b^2-4ac>0$, divide by $-4$ (and turn the inequality round); then solve the quadratic inequality, remembering that the equation must stay quadratic.

::solution
(a) The equation has two distinct real roots, so its discriminant is positive:
$$4^2-4k(k-3)>0.$$

This gives $16-4k^2+12k>0$. Dividing by $-4$ reverses the inequality, so $k^2-3k-4<0$, as required.

*Marks:* M1 for using $b^2-4ac$ with $a=k$, $b=4$, $c=k-3$; A1 for reaching the printed inequality with the sign reversed correctly.

(b) Factorising, $k^2-3k-4=(k+1)(k-4)$, so the critical values are $k=-1$ and $k=4$.

The graph of $y=(k+1)(k-4)$ is a U-shaped parabola, so it is negative between the critical values: $-1<k<4$.

There is one more condition. If $k=0$, the equation becomes $4x-3=0$, which is linear and has only one root. So $k=0$ must be excluded.

*Marks:* M1 for the critical values $-1$ and $4$; M1 for choosing the region between them; A1 for the complete answer including $k\neq0$.

So the possible values are $-1<k<4$ with $k\neq0$.

**Answer.** $-1<k<4$, $k\neq0$.
:::

:::exercise [6 marks]
(a) Prove that $n^3-n$ is divisible by $6$ for every integer $n$. [3 marks]
(b) Show that the statement "$2^n+1$ is prime for every positive integer $n$" is false. [1 mark]
(c) Prove by contradiction that there are no integers $a$ and $b$ such that $6a+9b=1$. [2 marks]

::hint
**What you need:** factorise $n^3-n$ fully; one counterexample is enough to disprove a statement; for a proof by contradiction, assume the opposite and reach something impossible.

**Steps:** in (a), look for three consecutive integers; in (c), take out the common factor $3$.

::solution
(a) Factorising,
$$n^3-n=n(n^2-1)=(n-1)n(n+1).$$

This is the product of three consecutive integers. Among any two consecutive integers one is even, so the product is divisible by $2$. Among any three consecutive integers one is a multiple of $3$, so the product is divisible by $3$. Since $2$ and $3$ have no common factor, the product is divisible by $2\times3=6$.

*Marks:* B1 for the factorisation $(n-1)n(n+1)$; M1 for the argument about a factor $2$ and a factor $3$; A1 for a complete conclusion that covers every integer $n$.

(b) When $n=3$, $2^3+1=9=3\times3$, which is not prime. So the statement is false. *Marks:* B1 for a correct counterexample, with the factorisation shown.

(c) Assume, for contradiction, that there are integers $a$ and $b$ with $6a+9b=1$. Then $3(2a+3b)=1$, so $2a+3b=\dfrac13$.

But $2a+3b$ is an integer, because $a$ and $b$ are integers, and $\dfrac13$ is not an integer. This is a contradiction, so no such integers exist.

*Marks:* M1 for stating the assumption and taking out the factor $3$; A1 for explaining the contradiction and writing the conclusion.

So $n^3-n$ is always a multiple of $6$, $n=3$ disproves the statement, and $6a+9b=1$ has no integer solutions.

**Answer.** (a) $n^3-n=(n-1)n(n+1)$ is divisible by $2$ and by $3$; (b) $n=3$ gives $9$; (c) $2a+3b=\dfrac13$ is impossible.
:::

:::exercise [7 marks]
(a) Solve $3^{2x+1}=7^x$, giving your answer to $3$ significant figures. [3 marks]
(b) Solve $\log_2(x+2)+\log_2(x-4)=4$. [4 marks]

::hint
**What you need:** take logarithms of both sides in (a); in (b), use $\log_a p+\log_a q=\log_a pq$ and then remove the logarithm.

**Steps:** in (b), check each answer in the original equation, because a logarithm needs a positive input.

::solution
(a) Taking natural logarithms of both sides,
$$(2x+1)\ln3=x\ln7.$$

Collecting the terms in $x$, $x(2\ln3-\ln7)=-\ln3$, so
$$x=\frac{-\ln3}{2\ln3-\ln7}\approx-4.37.$$

*Marks:* M1 for taking logs and bringing the powers down; M1 for collecting the $x$ terms; A1 for $-4.37$.

(b) For the logarithms to exist we need $x+2>0$ and $x-4>0$, that is $x>4$.

Combining the logarithms, $\log_2\big[(x+2)(x-4)\big]=4$, so
$$(x+2)(x-4)=2^4=16.$$

Expanding, $x^2-2x-8=16$, that is $x^2-2x-24=0$, or $(x-6)(x+4)=0$. So $x=6$ or $x=-4$.

The value $x=-4$ would make $x-4$ negative, so it is rejected. The value $x=6$ satisfies $x>4$.

*Marks:* M1 for combining the logarithms correctly; M1 for removing the logarithm to get $(x+2)(x-4)=16$; A1 for solving the quadratic; A1 for $x=6$ only, with $x=-4$ rejected.

So the solution of (a) is $x\approx-4.37$, and the only solution of (b) is $x=6$.

**Answer.** (a) $x\approx-4.37$; (b) $x=6$.
:::

:::exercise [7 marks]
The functions $f$ and $g$ are defined by
$$f(x)=e^{2x}+3,\ x\in\mathbb{R},\qquad g(x)=\ln x,\ x>0.$$

(a) State the range of $f$. [1 mark]
(b) Find $f^{-1}(x)$ and state its domain. [3 marks]
(c) Solve the equation $fg(x)=12$. [3 marks]

::hint
**What you need:** $e^{2x}$ takes every positive value and no other value; the domain of $f^{-1}$ is the range of $f$; $fg(x)$ means "apply $g$ first, then $f$".

**Steps:** in (c), simplify $e^{2\ln x}$ to $x^2$, and remember the domain of $g$.

::solution
(a) Since $e^{2x}>0$ for every real $x$, we have $f(x)>3$. *Marks:* B1 for $f(x)>3$.

(b) Let $y=e^{2x}+3$. Then $e^{2x}=y-3$, so $2x=\ln(y-3)$ and $x=\dfrac12\ln(y-3)$.

So $f^{-1}(x)=\dfrac12\ln(x-3)$, with domain $x>3$, which is the range of $f$.

*Marks:* M1 for making $x$ the subject; A1 for $f^{-1}(x)=\dfrac12\ln(x-3)$; B1 for the domain $x>3$.

(c) Applying $g$ first and then $f$,
$$fg(x)=e^{2\ln x}+3=e^{\ln x^2}+3=x^2+3.$$

So $x^2+3=12$, which gives $x^2=9$, so $x=3$ or $x=-3$.

The domain of $g$ is $x>0$, so $x=-3$ is rejected and $x=3$.

*Marks:* M1 for forming $fg(x)$ in the right order; M1 for simplifying it to $x^2+3$; A1 for $x=3$ only.

So the range of $f$ is $f(x)>3$, the inverse is $f^{-1}(x)=\dfrac12\ln(x-3)$ for $x>3$, and the equation has the single solution $x=3$.

**Answer.** (a) $f(x)>3$; (b) $f^{-1}(x)=\dfrac12\ln(x-3)$, $x>3$; (c) $x=3$.
:::

:::exercise [6 marks]
(a) Show that the equation $6\cos^2x+\sin x=5$ can be written as $6\sin^2x-\sin x-1=0$. [2 marks]
(b) Hence solve $6\cos^2x+\sin x=5$ for $0^\circ\le x<360^\circ$, giving your answers to $1$ decimal place where appropriate. [4 marks]

::hint
**What you need:** $\cos^2x=1-\sin^2x$; a quadratic in $\sin x$ can be factorised like a quadratic in $s$.

**Steps:** solve for $\sin x$ first, then find every angle in the interval, including those in the third and fourth quadrants.

::solution
(a) Using $\cos^2x=1-\sin^2x$, the equation becomes
$$6(1-\sin^2x)+\sin x=5.$$

So $6-6\sin^2x+\sin x-5=0$, which rearranges to $6\sin^2x-\sin x-1=0$, as required.

*Marks:* M1 for using $\cos^2x=1-\sin^2x$; A1 for reaching the printed equation with no errors.

(b) Factorising, $(3\sin x+1)(2\sin x-1)=0$, so $\sin x=\dfrac12$ or $\sin x=-\dfrac13$.

When $\sin x=\dfrac12$, $x=30^\circ$ or $x=180^\circ-30^\circ=150^\circ$.

When $\sin x=-\dfrac13$, the principal value is $-19.47^\circ$, which is outside the interval. The sine is negative in the third and fourth quadrants, so $x=180^\circ+19.47^\circ\approx199.5^\circ$ or $x=360^\circ-19.47^\circ\approx340.5^\circ$.

*Marks:* M1 for solving the quadratic in $\sin x$; A1 for $30^\circ$ and $150^\circ$; M1 for a correct method for the angles with $\sin x=-\dfrac13$; A1 for $199.5^\circ$ and $340.5^\circ$, with no extra answers in the interval.

So the equation has four solutions in the interval.

**Answer.** $x=30^\circ$, $150^\circ$, $199.5^\circ$, $340.5^\circ$.
:::

:::exercise [7 marks]
Mai starts a running plan. She runs $5$ km in the first week, and each week she runs $0.5$ km more than in the week before.

(a) Find the distance Mai runs in week $12$. [2 marks]
(b) Find the total distance she runs in the first $12$ weeks. [2 marks]
(c) Find the first week in which her total distance since the start of the plan is more than $200$ km. [3 marks]

::hint
**What you need:** an arithmetic sequence with $a=5$ and $d=0.5$; $u_n=a+(n-1)d$ and $S_n=\dfrac n2\big[2a+(n-1)d\big]$.

**Steps:** in (c), write $S_n>200$ as a quadratic inequality in $n$ and remember that $n$ is a whole number.

::solution
The weekly distances form an arithmetic sequence with first term $a=5$ and common difference $d=0.5$.

(a) $u_{12}=5+11\times0.5=10.5$ km. *Marks:* M1 for using $a+(n-1)d$ with $n=12$; A1 for $10.5$.

(b) $S_{12}=\dfrac{12}{2}(5+10.5)=6\times15.5=93$ km. *Marks:* M1 for a correct sum formula; A1 for $93$.

(c) The total after $n$ weeks is
$$S_n=\frac n2\big[10+0.5(n-1)\big]=\frac{n^2+19n}{4}.$$

We need $\dfrac{n^2+19n}{4}>200$, that is $n^2+19n-800>0$. The positive root of $n^2+19n-800=0$ is
$$n=\frac{-19+\sqrt{3561}}{2}\approx20.3.$$

So the first whole number of weeks is $n=21$. Checking: $S_{20}=195$ and $S_{21}=210$.

*Marks:* M1 for setting up $S_n>200$ (or $=200$); M1 for solving the quadratic; A1 for week $21$.

So Mai runs $10.5$ km in week $12$, $93$ km in the first $12$ weeks, and her total first passes $200$ km in week $21$.

**Answer.** (a) $10.5$ km; (b) $93$ km; (c) week $21$.
:::

:::exercise [7 marks]
(a) Find the binomial expansion of $\sqrt{4-x}$ in ascending powers of $x$, up to and including the term in $x^2$. [4 marks]
(b) State the values of $x$ for which the expansion is valid. [1 mark]
(c) Use your expansion with a suitable value of $x$ to find an approximation to $\sqrt{3.96}$, giving your answer to $6$ decimal places. [2 marks]

::hint
**What you need:** $(1+y)^n=1+ny+\dfrac{n(n-1)}{2}y^2+\dots$ for $|y|<1$; first write $\sqrt{4-x}=2\left(1-\dfrac x4\right)^{\frac12}$.

**Steps:** in (c), choose $x$ so that $4-x=3.96$.

::solution
(a) Taking out the factor $4$,
$$\sqrt{4-x}=2\left(1-\frac x4\right)^{\frac12}.$$

With $n=\dfrac12$ and $y=-\dfrac x4$,
$$\left(1-\frac x4\right)^{\frac12}=1+\frac12\left(-\frac x4\right)+\frac{\frac12\left(-\frac12\right)}{2}\left(-\frac x4\right)^2+\dots=1-\frac x8-\frac{x^2}{128}+\dots$$

Multiplying by $2$, $\sqrt{4-x}=2-\dfrac x4-\dfrac{x^2}{64}+\dots$

*Marks:* B1 for taking out $4^{\frac12}=2$; M1 for the binomial expansion with $n=\dfrac12$ and $-\dfrac x4$; A1 for $1-\dfrac x8$; A1 for the complete answer $2-\dfrac x4-\dfrac{x^2}{64}$.

(b) The expansion is valid when $\left|\dfrac x4\right|<1$, that is $|x|<4$. *Marks:* B1.

(c) Taking $x=0.04$ gives $\sqrt{4-0.04}=\sqrt{3.96}$, so
$$\sqrt{3.96}\approx2-\frac{0.04}{4}-\frac{0.04^2}{64}=2-0.01-0.000025=1.989975.$$

*Marks:* M1 for substituting $x=0.04$; A1 for $1.989975$.

So the expansion is $2-\dfrac x4-\dfrac{x^2}{64}$, valid for $|x|<4$, and it gives $\sqrt{3.96}\approx1.989975$, which agrees with the calculator to $6$ decimal places.

**Answer.** (a) $2-\dfrac x4-\dfrac{x^2}{64}$; (b) $|x|<4$; (c) $1.989975$.
:::

:::exercise [10 marks]
Relative to a fixed origin $O$, the points $A$, $B$ and $C$ have position vectors
$$\overrightarrow{OA}=2\mathbf{i}-\mathbf{j}+3\mathbf{k},\quad \overrightarrow{OB}=4\mathbf{i}+3\mathbf{j}-\mathbf{k},\quad \overrightarrow{OC}=8\mathbf{i}+11\mathbf{j}-9\mathbf{k}.$$

(a) Find $\overrightarrow{AB}$ and $|\overrightarrow{AB}|$. [2 marks]
(b) Show that $A$, $B$ and $C$ lie on a straight line. [2 marks]
(c) The point $D$ has position vector $-2\mathbf{i}+p\mathbf{j}+5\mathbf{k}$, where $p$ is a constant, and $|\overrightarrow{AD}|=|\overrightarrow{AB}|$. Find the possible values of $p$. [3 marks]
(d) Given that $p=3$, show that angle $DAB$ is a right angle, and find the area of triangle $ABD$. [3 marks]

::hint
**What you need:** $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$; the magnitude of $x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$ is $\sqrt{x^2+y^2+z^2}$; points are collinear when two of the vectors between them are parallel and share a point.

**Steps:** in (d), find $|\overrightarrow{BD}|$ and use the converse of Pythagoras' theorem.

::solution
(a) $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=2\mathbf{i}+4\mathbf{j}-4\mathbf{k}$, so
$$|\overrightarrow{AB}|=\sqrt{2^2+4^2+(-4)^2}=\sqrt{36}=6.$$

*Marks:* B1 for $\overrightarrow{AB}$; B1 for the magnitude $6$.

(b) $\overrightarrow{BC}=\overrightarrow{OC}-\overrightarrow{OB}=4\mathbf{i}+8\mathbf{j}-8\mathbf{k}=2\overrightarrow{AB}$.

So $\overrightarrow{AB}$ and $\overrightarrow{BC}$ are parallel, and they share the point $B$. Therefore $A$, $B$ and $C$ lie on a straight line.

*Marks:* M1 for finding $\overrightarrow{BC}$ and comparing it with $\overrightarrow{AB}$; A1 for the conclusion, which must mention the common point $B$.

(c) $\overrightarrow{AD}=\overrightarrow{OD}-\overrightarrow{OA}=-4\mathbf{i}+(p+1)\mathbf{j}+2\mathbf{k}$. Since $|\overrightarrow{AD}|=6$,
$$16+(p+1)^2+4=36.$$

So $(p+1)^2=16$, which gives $p+1=4$ or $p+1=-4$, that is $p=3$ or $p=-5$.

*Marks:* M1 for $\overrightarrow{AD}$ in terms of $p$; M1 for setting its magnitude equal to $6$; A1 for both values.

(d) With $p=3$, $\overrightarrow{BD}=\overrightarrow{OD}-\overrightarrow{OB}=-6\mathbf{i}+0\mathbf{j}+6\mathbf{k}$, so $|\overrightarrow{BD}|^2=36+0+36=72$.

Since $AB^2+AD^2=36+36=72=BD^2$, by the converse of Pythagoras' theorem angle $DAB$ is a right angle.

The two shorter sides are perpendicular, so the area of triangle $ABD$ is $\dfrac12\times6\times6=18$.

*Marks:* M1 for finding $|\overrightarrow{BD}|$; A1 for the argument with Pythagoras; A1 for the area $18$.

So $|\overrightarrow{AB}|=6$, the three points are collinear, $p=3$ or $p=-5$, and the right-angled triangle $ABD$ has area $18$.

**Answer.** (a) $2\mathbf{i}+4\mathbf{j}-4\mathbf{k}$, $6$; (b) $\overrightarrow{BC}=2\overrightarrow{AB}$; (c) $p=3$ or $p=-5$; (d) area $18$.
:::

:::exercise [8 marks]
A curve has equation $y=(2x-1)e^{-x}$.

(a) Show that $\dfrac{dy}{dx}=(3-2x)e^{-x}$. [3 marks]
(b) Find the exact coordinates of the stationary point of the curve. [2 marks]
(c) Find $\dfrac{d^2y}{dx^2}$ and hence determine the nature of the stationary point. [3 marks]

::hint
**What you need:** the product rule $\dfrac{d}{dx}(uv)=u'v+uv'$, and $\dfrac{d}{dx}e^{-x}=-e^{-x}$.

**Steps:** a stationary point has $\dfrac{dy}{dx}=0$; $e^{-x}$ is never $0$, so only the bracket can be $0$.

::solution
(a) Let $u=2x-1$ and $v=e^{-x}$, so $u'=2$ and $v'=-e^{-x}$. By the product rule,
$$\frac{dy}{dx}=2e^{-x}-(2x-1)e^{-x}=(2-2x+1)e^{-x}=(3-2x)e^{-x},$$
as required.

*Marks:* M1 for using the product rule; B1 for the derivative of $e^{-x}$; A1 for the printed result with a correct factorisation shown.

(b) At a stationary point $\dfrac{dy}{dx}=0$. Since $e^{-x}>0$, we need $3-2x=0$, so $x=\dfrac32$.

Then $y=\left(2\times\dfrac32-1\right)e^{-\frac32}=2e^{-\frac32}$.

*Marks:* M1 for solving $3-2x=0$; A1 for the exact coordinates $\left(\dfrac32, 2e^{-\frac32}\right)$.

(c) Differentiating $(3-2x)e^{-x}$ by the product rule again,
$$\frac{d^2y}{dx^2}=-2e^{-x}-(3-2x)e^{-x}=(2x-5)e^{-x}.$$

At $x=\dfrac32$, $\dfrac{d^2y}{dx^2}=(3-5)e^{-\frac32}=-2e^{-\frac32}<0$, so the stationary point is a maximum.

*Marks:* M1 for differentiating again with the product rule; A1 for $(2x-5)e^{-x}$; A1 for "maximum" with the sign of the second derivative as the reason.

So the curve has one stationary point, a maximum at $\left(\dfrac32, 2e^{-\frac32}\right)$, which is about $(1.5, 0.446)$.

**Answer.** (b) $\left(\dfrac32, 2e^{-\frac32}\right)$; (c) $\dfrac{d^2y}{dx^2}=(2x-5)e^{-x}$, a maximum.
:::

:::exercise [6 marks]
A curve has equation $x^2+3xy+y^2=11$.

(a) Find $\dfrac{dy}{dx}$ in terms of $x$ and $y$. [3 marks]
(b) Find the equation of the normal to the curve at the point $(1, 2)$, giving your answer in the form $ax+by+c=0$, where $a$, $b$ and $c$ are integers. [3 marks]

::hint
**What you need:** implicit differentiation: $\dfrac{d}{dx}(y^2)=2y\dfrac{dy}{dx}$, and $3xy$ needs the product rule.

**Steps:** the normal is perpendicular to the tangent, so its gradient is $-1$ divided by the gradient of the tangent.

::solution
(a) Differentiating each term with respect to $x$,
$$2x+3y+3x\frac{dy}{dx}+2y\frac{dy}{dx}=0.$$

So $(3x+2y)\dfrac{dy}{dx}=-(2x+3y)$, which gives
$$\frac{dy}{dx}=-\frac{2x+3y}{3x+2y}.$$

*Marks:* M1 for differentiating $y^2$ implicitly; M1 for the product rule on $3xy$; A1 for the correct expression.

(b) First, $(1, 2)$ lies on the curve, because $1+6+4=11$. At this point the gradient of the tangent is
$$\frac{dy}{dx}=-\frac{2+6}{3+4}=-\frac87.$$

So the gradient of the normal is $\dfrac78$, and the normal is $y-2=\dfrac78(x-1)$. Multiplying by $8$, $8y-16=7x-7$, that is $7x-8y+9=0$.

*Marks:* M1 for substituting $(1, 2)$ into $\dfrac{dy}{dx}$; M1 for using the negative reciprocal in a straight-line equation; A1 for $7x-8y+9=0$ or any multiple of it with integer coefficients.

So $\dfrac{dy}{dx}=-\dfrac{2x+3y}{3x+2y}$, and the normal at $(1, 2)$ is $7x-8y+9=0$.

**Answer.** (a) $-\dfrac{2x+3y}{3x+2y}$; (b) $7x-8y+9=0$.
:::

:::exercise [9 marks]
(a) Find $\displaystyle\int x\cos2x\,dx$. [4 marks]
(b) Use the substitution $u=2x+1$ to find the exact value of $\displaystyle\int_0^4 x\sqrt{2x+1}\,dx$. [5 marks]

::hint
**What you need:** integration by parts, $\displaystyle\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx$; for a substitution, change $x$, $dx$ and the limits.

**Steps:** in (a), differentiate $x$ and integrate $\cos2x$; in (b), $x=\dfrac{u-1}{2}$, $dx=\dfrac12\,du$, and the limits become $1$ and $9$.

::solution
(a) Let $u=x$ and $\dfrac{dv}{dx}=\cos2x$, so $\dfrac{du}{dx}=1$ and $v=\dfrac12\sin2x$. Then
$$\int x\cos2x\,dx=\frac x2\sin2x-\int\frac12\sin2x\,dx=\frac x2\sin2x+\frac14\cos2x+c.$$

*Marks:* M1 for choosing $u=x$ and applying parts; A1 for $\dfrac x2\sin2x-\displaystyle\int\dfrac12\sin2x\,dx$; M1 for integrating $\sin2x$; A1 for the full answer including $+c$.

(b) With $u=2x+1$ we have $x=\dfrac{u-1}{2}$ and $dx=\dfrac12\,du$. When $x=0$, $u=1$; when $x=4$, $u=9$. So
$$\int_0^4 x\sqrt{2x+1}\,dx=\int_1^9\frac{u-1}{2}\,u^{\frac12}\cdot\frac12\,du=\frac14\int_1^9\left(u^{\frac32}-u^{\frac12}\right)du.$$

Integrating,
$$\frac14\left[\frac25u^{\frac52}-\frac23u^{\frac32}\right]_1^9=\frac14\left[\left(\frac{486}{5}-18\right)-\left(\frac25-\frac23\right)\right]=\frac14\times\frac{1192}{15}=\frac{298}{15}.$$

*Marks:* M1 for replacing $x$ and $dx$ in terms of $u$; B1 for the new limits $1$ and $9$; M1 for integrating the powers of $u$; M1 for substituting the limits; A1 for $\dfrac{298}{15}$.

So the indefinite integral is $\dfrac x2\sin2x+\dfrac14\cos2x+c$, and the definite integral is exactly $\dfrac{298}{15}$, about $19.9$.

**Answer.** (a) $\dfrac x2\sin2x+\dfrac14\cos2x+c$; (b) $\dfrac{298}{15}$.
:::

:::exercise [7 marks]
(a) Express $\dfrac{8x+2}{(x+1)(2x-1)}$ in partial fractions. [3 marks]
(b) Hence show that $\displaystyle\int_1^2\frac{8x+2}{(x+1)(2x-1)}\,dx=\ln k$, where $k$ is a rational number to be found. [4 marks]

::hint
**What you need:** $\dfrac{8x+2}{(x+1)(2x-1)}=\dfrac{A}{x+1}+\dfrac{B}{2x-1}$; $\displaystyle\int\frac{1}{ax+b}\,dx=\frac1a\ln|ax+b|+c$.

**Steps:** substitute $x=-1$ and $x=\dfrac12$ to find $A$ and $B$; at the end, combine the logarithms into one.

::solution
(a) Write $\dfrac{8x+2}{(x+1)(2x-1)}=\dfrac{A}{x+1}+\dfrac{B}{2x-1}$, so $8x+2=A(2x-1)+B(x+1)$.

Putting $x=-1$: $-6=-3A$, so $A=2$. Putting $x=\dfrac12$: $6=\dfrac32B$, so $B=4$.

So $\dfrac{8x+2}{(x+1)(2x-1)}=\dfrac{2}{x+1}+\dfrac{4}{2x-1}$.

*Marks:* M1 for a correct identity; A1 for $A=2$; A1 for $B=4$.

(b) Integrating each fraction,
$$\int_1^2\left(\frac{2}{x+1}+\frac{4}{2x-1}\right)dx=\Big[2\ln(x+1)+2\ln(2x-1)\Big]_1^2.$$

Substituting the limits, $(2\ln3+2\ln3)-(2\ln2+2\ln1)=4\ln3-2\ln2$.

Using the laws of logarithms, $4\ln3-2\ln2=\ln81-\ln4=\ln\dfrac{81}{4}$.

*Marks:* M1 for integrating to logarithms; A1 for $2\ln(x+1)+2\ln(2x-1)$, with the $\dfrac12$ from $2x-1$ handled correctly; M1 for substituting the limits; A1 for $\ln\dfrac{81}{4}$.

So the integral equals $\ln\dfrac{81}{4}$, about $3.01$, and $k=\dfrac{81}{4}$.

**Answer.** (a) $\dfrac{2}{x+1}+\dfrac{4}{2x-1}$; (b) $k=\dfrac{81}{4}$.
:::

:::exercise [10 marks]
**Challenge.** The equation $e^{0.5x}=3x$ has a root $\alpha$ between $5$ and $6$. Let $f(x)=e^{0.5x}-3x$.

(a) Show that $\alpha$ lies in the interval $[5, 6]$. [2 marks]
(b) Show that the equation $e^{0.5x}=3x$ can be rearranged to $x=2\ln(3x)$. Starting with $x_0=5.5$, use the iteration $x_{n+1}=2\ln(3x_n)$ to find $x_1$, $x_2$ and $x_3$, giving each to $4$ decimal places. [3 marks]
(c) Taking $x_0=5.5$, apply the Newton–Raphson method once to $f(x)$ to find $x_1$, giving your answer to $4$ decimal places. [3 marks]
(d) Explain why the Newton–Raphson method cannot be used with the starting value $x_0=2\ln6$. [2 marks]

::hint
**What you need:** a change of sign of a continuous function shows a root; Newton–Raphson uses $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$.

**Steps:** in (b), take natural logarithms of both sides; in (d), work out $f'(2\ln6)$.

::solution
(a) $f(5)=e^{2.5}-15\approx-2.818<0$ and $f(6)=e^3-18\approx2.086>0$. The function $f$ is continuous and changes sign between $5$ and $6$, so there is a root $\alpha$ in $[5, 6]$.

*Marks:* M1 for evaluating $f(5)$ and $f(6)$; A1 for both signs and a conclusion that mentions continuity.

(b) Taking natural logarithms of $e^{0.5x}=3x$ gives $0.5x=\ln(3x)$, so $x=2\ln(3x)$.

Starting from $x_0=5.5$:
$$x_1=2\ln16.5\approx5.6067,\quad x_2\approx5.6452,\quad x_3\approx5.6588.$$

*Marks:* B1 for the rearrangement; M1 for using the iteration at least once; A1 for all three values correct to $4$ decimal places.

(c) Here $f'(x)=0.5e^{0.5x}-3$. At $x_0=5.5$, $f(5.5)=e^{2.75}-16.5\approx-0.8574$ and $f'(5.5)=0.5e^{2.75}-3\approx4.8213$. So
$$x_1=5.5-\frac{-0.8574}{4.8213}\approx5.6778.$$

*Marks:* B1 for $f'(x)$; M1 for a correct use of the Newton–Raphson formula; A1 for $5.6778$.

(d) At $x_0=2\ln6$, $f'(x_0)=0.5e^{\ln6}-3=0.5\times6-3=0$. The tangent there is horizontal and never meets the $x$-axis, so the formula would divide by zero and gives no $x_1$.

*Marks:* M1 for evaluating $f'(2\ln6)$; A1 for explaining that $f'(x_0)=0$ means division by zero (a horizontal tangent).

So the iterates creep up towards the root, Newton–Raphson jumps much closer in one step, and the starting value $2\ln6$ fails because the tangent there is horizontal. (For interest, $\alpha\approx5.6663$.)

**Answer.** (b) $5.6067$, $5.6452$, $5.6588$; (c) $5.6778$; (d) $f'(2\ln6)=0$.
:::

## After the paper

When the two hours are over, take a short break before you mark, so that you can read your own work with fresh and patient eyes. Then mark it part by part, as an examiner would: give yourself every method mark you have honestly earned, even where a small slip later spoiled the answer, because that is exactly how the real marking works. Grade boundaries change from one series to the next, so let your score show you which topics need more care rather than trying to turn it into a grade.

| Question | Topic | Lesson to revisit |
|---|---|---|
| 1, 2 | Quadratics, discriminant, inequalities | [Quadratics and functions](lesson:alevel-pure-quadratics-functions) |
| 3 | Proof | [Proof and algebra](lesson:alevel-pure-proof-algebra) |
| 4 | Exponential equations and logarithms | [Exponentials and logarithms](lesson:alevel-pure-exp-log) |
| 5 | Range, inverse and composite functions | [Quadratics and functions](lesson:alevel-pure-quadratics-functions), [Exponentials and logarithms](lesson:alevel-pure-exp-log) |
| 6 | Trigonometric equations and identities | [Trigonometry](lesson:alevel-pure-trigonometry) |
| 7, 8 | Arithmetic series, binomial expansion | [Sequences and the binomial expansion](lesson:alevel-pure-sequences-binomial) |
| 9 | Vectors in three dimensions | [Vectors and numerical methods](lesson:alevel-pure-vectors-numerical) |
| 10, 11 | Product rule, second derivative, implicit differentiation | [Differentiation](lesson:alevel-pure-differentiation) |
| 12 | Integration by parts and by substitution | [Integration](lesson:alevel-pure-integration) |
| 13 | Partial fractions and integration | [Proof and algebra](lesson:alevel-pure-proof-algebra), [Integration](lesson:alevel-pure-integration) |
| 14 | Change of sign, iteration, Newton–Raphson | [Vectors and numerical methods](lesson:alevel-pure-vectors-numerical) |

Before you close the paper, ask yourself one quiet question: where did the time go? If the last two questions were rushed, the cure is rarely more knowledge; more often it is a calmer pace in the first half, so that you reach the long final questions with enough time and a clear head. Come back to this paper in a few weeks, and you will probably be surprised by how much more smoothly the same questions go.
