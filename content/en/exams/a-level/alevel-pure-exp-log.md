---
title: "Pure Mathematics: exponentials and logarithms"
description: "A-level Pure Mathematics: e^x and ln x, laws of logarithms, solving a^x = b, growth and decay models, and logarithms that turn curves into straight lines."
minutes: 45
---

:::goals
- Use the graphs and properties of $e^x$ and $\ln x$, and solve equations such as $e^{2x-1}=5$ and $\ln(3x+1)=2$.
- Use the laws of logarithms and solve equations of the form $a^x=b$, including ones that hide a quadratic.
- Build and use exponential growth and decay models, and comment on their limitations.
- Use logarithms to turn $y=ax^n$ and $y=kb^x$ into straight lines and find the constants from a graph.
:::

A hot drink cools quickly at first and then more and more slowly. A medicine leaves the blood in the same way. A new app gains users faster the more users it already has. In all three cases the rate of change is proportional to the amount present, and the natural model is an exponential. Logarithms are the tool that undoes exponentials: they answer questions such as "when will the drink reach $50$°C?" and they turn curved data into straight lines that you can read constants from. In A-level Pure Mathematics this topic appears both in short equation-solving questions and in longer modelling questions with a context.

:::note Which specification?
In England (Edexcel 9MA0, AQA 7357, OCR A H240, which follow the same Department for Education subject content), exponentials and logarithms include the gradient of $e^{kx}$, modelling with growth and decay, and using $\log y$ against $\log x$ or against $x$ to estimate constants. Pure Mathematics is examined in Edexcel Papers 1 and 2 (2 hours, 100 marks each).

In Cambridge 9709 the topic is in Paper 3 (Pure Mathematics 3, 1 hour 50 minutes, 75 marks). The laws of logarithms are used **without the change of base formula**, so solve $a^x=b$ by taking logarithms of both sides, as in this lesson.

Checked on 21 December 2026 against the [Pearson Edexcel A level Mathematics specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), the [Department for Education subject content](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) and the [Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## The functions e^x and ln x

:::theorem The exponential function and the natural logarithm
- $y=e^x$ is defined for all real $x$, and $e^x>0$. Its graph passes through $(0, 1)$, and the $x$-axis is an asymptote as $x\to-\infty$.
- $y=\ln x$ is defined for $x>0$. It is the inverse of $e^x$, so its graph is the reflection of $y=e^x$ in the line $y=x$, and it passes through $(1, 0)$.
- For all real $x$, $\ln\left(e^x\right)=x$; for all $x>0$, $e^{\ln x}=x$.
:::

Why is $e$ (about $2.718$) the special base? The gradient of $y=e^x$ at any point is equal to $e^x$ itself, so the curve grows exactly as fast as its height. More generally, $y=Ae^{kx}$ has gradient $kAe^{kx}=ky$: the rate of change is proportional to the amount. That is the property behind every growth and decay model in this lesson.

:::graph The graphs of $y=e^x$ and $y=\ln x$ are reflections of each other in $y=x$
alt: The exponential curve through (0, 1) and the logarithm curve through (1, 0), mirror images in the dashed line y = x
x: -4..6
y: -4..6
plot: e^x ; -4..1.8
plot: ln(x) ; 0.02..6
plot: x ; dashed
point: (0, 1) "(0, 1)" left
point: (1, 0) "(1, 0)" below-right
:::

:::example Equations with e and ln
Solve the following equations, giving each answer in exact form and to 3 significant figures:
a) $e^{2x-1}=5$; [3 marks]
b) $\ln(3x+1)=2$. [3 marks]

**Solution.** a) Take natural logarithms of both sides, using $\ln\left(e^{2x-1}\right)=2x-1$:
$$2x-1=\ln5\iff x=\frac{1+\ln5}{2}.$$

So $x=\dfrac{1+\ln5}{2}\approx1.30$.

b) Apply the exponential function to both sides, using $e^{\ln(3x+1)}=3x+1$:
$$3x+1=e^2\iff x=\frac{e^2-1}{3}.$$

Check: $3x+1=e^2>0$, so $\ln(3x+1)$ is defined.

So $x=\dfrac{e^2-1}{3}\approx2.13$.
:::

## Laws of logarithms and solving a^x = b

:::theorem Laws of logarithms
For $a>0$, $a\ne1$, and $x, y>0$:
$$\log_a(xy)=\log_a x+\log_a y,\quad \log_a\frac{x}{y}=\log_a x-\log_a y,\quad \log_a\left(x^k\right)=k\log_a x,$$
$$\log_a a=1,\quad \log_a1=0,\quad a^x=b\iff x=\log_a b.$$
The same laws hold for $\ln$ (base $e$) and for $\log$ (base $10$ on your calculator).
:::

To solve $a^x=b$, take $\ln$ of both sides: $x\ln a=\ln b$, so $x=\dfrac{\ln b}{\ln a}$. This works on every specification. A logarithm is only defined for positive numbers, so every answer of a log equation must be checked in the original equation.

:::example A log equation that needs a check
Solve the equation $\log_3 x+\log_3(x-8)=2$. [4 marks]

**Solution.** The equation needs $x>0$ and $x-8>0$, that is $x>8$.

Using the law for a product, the equation becomes $\log_3\big(x(x-8)\big)=2$. Hence
$$x(x-8)=3^2\iff x^2-8x-9=0\iff(x-9)(x+1)=0.$$

So $x=9$ or $x=-1$. The value $x=-1$ does not satisfy $x>8$, while $x=9$ does.

So the only solution is $x=9$.
:::

Some equations with indices are quadratics in disguise. Since $3^{2x}=\left(3^x\right)^2$, the substitution $y=3^x$ turns them into a familiar form. Remember that $3^x$ is always positive.

:::example A hidden quadratic
Solve the equation $3^{2x}-4\times3^x-5=0$, giving your answer to 3 significant figures. [4 marks]

**Solution.** Let $y=3^x$, where $y>0$. Since $3^{2x}=\left(3^x\right)^2=y^2$, the equation becomes
$$y^2-4y-5=0\iff(y-5)(y+1)=0.$$

So $y=5$ or $y=-1$. Since $3^x>0$, the value $y=-1$ is rejected.

From $3^x=5$, taking natural logarithms: $x\ln3=\ln5$, so $x=\dfrac{\ln5}{\ln3}\approx1.46$.

So the solution is $x\approx1.46$.
:::

## Exponential growth and decay

A model of the form $N=N_0e^{kt}$ describes growth if $k>0$ and decay if $k<0$. The constant $N_0$ is the value at $t=0$. To find a time, isolate the exponential, then take $\ln$ of both sides. Exam questions also ask you to comment on a model: what happens for large $t$, and whether that is realistic.

:::example A medicine in the blood
After an injection, the concentration of a medicine in a patient's blood is modelled by $C=20e^{-0.3t}$, where $C$ is in milligrams per litre and $t$ is the time in hours.
a) State the concentration immediately after the injection. [1 mark]
b) Find the time it takes for the concentration to fall to $5$ milligrams per litre. [3 marks]
c) Give one reason why the model may not be accurate for large values of $t$. [1 mark]

**Solution.** a) At $t=0$, $C=20e^0=20$. The initial concentration is $20$ mg per litre.

b) Solve $20e^{-0.3t}=5$:
$$e^{-0.3t}=\frac14\iff-0.3t=\ln\frac14\iff t=\frac{\ln4}{0.3}\approx4.62.$$

So the concentration falls to $5$ mg per litre after about $4.62$ hours (about $4$ hours $37$ minutes).

c) For every $t$, $20e^{-0.3t}>0$, so the model says the medicine never leaves the blood completely. In reality the concentration eventually becomes zero (or too small to measure).
:::

## Logarithms and straight-line graphs

:::theorem Turning curves into straight lines
- If $y=ax^n$, then $\log y=\log a+n\log x$. The graph of $\log y$ against $\log x$ is a straight line with gradient $n$ and intercept $\log a$.
- If $y=kb^x$, then $\log y=\log k+x\log b$. The graph of $\log y$ against $x$ is a straight line with gradient $\log b$ and intercept $\log k$.
The same is true with $\ln$ in place of $\log$.
:::

Why does this matter? A scientist with experimental data cannot easily tell a power curve from an exponential by eye. Taking logarithms and checking which plot is straight decides the model, and the gradient and intercept give the constants.

:::example A power law from a graph
Two variables are believed to satisfy $y=ax^n$. A graph of $\log y$ against $\log x$ is a straight line passing through the points $(0.5, 1.6)$ and $(1.5, 3.1)$. Find $n$ and $a$, giving $a$ to 3 significant figures. [4 marks]

**Solution.** Taking logarithms, $\log y=\log a+n\log x$, so the gradient of the line is $n$ and the intercept on the vertical axis is $\log a$.

The gradient is
$$n=\frac{3.1-1.6}{1.5-0.5}=1.5.$$

Substituting the point $(0.5, 1.6)$ into $\log y=\log a+1.5\log x$:
$$1.6=\log a+1.5\times0.5\iff\log a=0.85\iff a=10^{0.85}\approx7.08.$$

So $n=1.5$ and $a\approx7.08$, and the model is $y\approx7.08x^{1.5}$.
:::

:::graph The straight line $\log y=0.85+1.5\log x$; the horizontal axis shows $\log x$ and the vertical axis shows $\log y$
alt: A straight line rising from the point (0, 0.85) and passing through the marked points (0.5, 1.6) and (1.5, 3.1)
x: -0.2..2
y: -0.2..4
shape: free
plot: 1.5x + 0.85 ; 0..2
point: (0.5, 1.6) "(0.5, 1.6)" above-left
point: (1.5, 3.1) "(1.5, 3.1)" above-left
point: (0, 0.85) "0.85" left
:::

:::example Growth of an app
The number of users $N$ of a new app $t$ months after its launch is modelled by $N=kb^t$. A graph of $\log N$ against $t$ is a straight line passing through $(0, 3.2)$ and $(10, 4.7)$.
a) Find the values of $k$ and $b$, giving each to 3 significant figures. [4 marks]
b) Interpret the value of $b$ in this context. [1 mark]
c) Use the model to predict the number of users $12$ months after launch. [2 marks]

**Solution.** a) Taking logarithms, $\log N=\log k+t\log b$, so the intercept is $\log k$ and the gradient is $\log b$.

The intercept gives $\log k=3.2$, so $k=10^{3.2}\approx1580$.

The gradient gives $\log b=\dfrac{4.7-3.2}{10-0}=0.15$, so $b=10^{0.15}\approx1.41$.

b) Each month the number of users is multiplied by about $1.41$, an increase of about $41\%$ per month.

c) When $t=12$: $\log N=3.2+0.15\times12=5$, so $N=10^5=100\,000$.

So the model predicts about $100\,000$ users after $12$ months.
:::

:::warning Common traps
- **Logs of a sum.** $\ln(x+3)$ is not $\ln x+\ln3$. The laws only split products, quotients and powers.
- **Forgetting the check.** Every solution of a log equation must make each logarithm defined. In the example above, $x=-1$ had to go.
- **Accepting $3^x=-1$.** An exponential is always positive, so a negative value of $y=3^x$ gives no solution.
- **Mixing the two straight-line forms.** $y=ax^n$ uses $\log y$ against $\log x$; $y=kb^x$ uses $\log y$ against $x$.
- **Rounding too early.** Keep $\ln4$ or the full calculator value until the last line.
Go back to the hot drink at the start: an exponential describes how it cools, and a logarithm tells you when it reaches the temperature you want. With practice the two feel like one tool.
:::

:::tip Check with your calculator
After solving $e^{2x-1}=5$, put your rounded $x$ back into $e^{2x-1}$: you should get close to $5$. On a calculator paper, a table of values or a graph of both sides of an exponential equation shows how many solutions to expect.
:::

:::terms
- exponential function | hàm số mũ
- natural logarithm | lôgarit tự nhiên
- laws of logarithms | các quy tắc tính lôgarit
- asymptote | tiệm cận
- exponential growth, exponential decay | tăng theo hàm mũ, giảm theo hàm mũ
- initial value | giá trị ban đầu
- model, limitation of a model | mô hình, hạn chế của mô hình
- gradient, intercept | hệ số góc, tung độ gốc
- power law | quy luật luỹ thừa
:::

Exponentials and logarithms are two sides of one idea, so switching between them soon becomes second nature. When you see exponential data, try taking logs to turn it into a straight line.

## Similar exercises

:::exercise Two equations with e and ln
Solve the following equations, giving each answer in exact form and to 3 significant figures:
a) $e^{3x+2}=20$; [3 marks]
b) $\ln(2x-1)=3$. [3 marks]

::hint
**What you need:** $\ln$ undoes $e$, and $e$ undoes $\ln$.

**Steps:**
1. In a), take $\ln$ of both sides and solve the linear equation.
2. In b), write $2x-1=e^3$.

::solution
a) Taking natural logarithms of both sides:
$$3x+2=\ln20\iff x=\frac{\ln20-2}{3}\approx0.332.$$

b) Applying the exponential function to both sides:
$$2x-1=e^3\iff x=\frac{e^3+1}{2}\approx10.5.$$

Check: $2x-1=e^3>0$, so $\ln(2x-1)$ is defined.

So the solutions are $x=\dfrac{\ln20-2}{3}\approx0.332$ and $x=\dfrac{e^3+1}{2}\approx10.5$.

**Answer.** a) $x\approx0.332$; b) $x\approx10.5$.
:::

:::exercise A product inside a logarithm
Solve the equation $\log_2 x+\log_2(x+2)=3$. [4 marks]

::hint
**What you need:** $\log_2 x+\log_2(x+2)=\log_2\big(x(x+2)\big)$, and the solution must satisfy $x>0$.

::solution
The equation needs $x>0$ and $x+2>0$, that is $x>0$.

Using the law for a product: $\log_2\big(x(x+2)\big)=3$. Hence
$$x(x+2)=2^3\iff x^2+2x-8=0\iff(x+4)(x-2)=0.$$

So $x=-4$ or $x=2$. The value $x=-4$ does not satisfy $x>0$.

So the only solution is $x=2$.

**Answer.** $x=2$.
:::

:::exercise Another hidden quadratic
Solve the equation $4^{2x}-5\times4^x+6=0$, giving your answers to 3 significant figures where appropriate. [5 marks]

::hint
**What you need:** let $y=4^x$, so $4^{2x}=y^2$.

**Steps:**
1. Solve $y^2-5y+6=0$.
2. Solve $4^x=2$ and $4^x=3$.

::solution
Let $y=4^x$, where $y>0$. Then $4^{2x}=y^2$ and the equation becomes
$$y^2-5y+6=0\iff(y-2)(y-3)=0.$$

So $4^x=2$ or $4^x=3$; both values are positive.

From $4^x=2$: since $4^{\frac12}=2$, we get $x=\dfrac12$.

From $4^x=3$: $x\ln4=\ln3$, so $x=\dfrac{\ln3}{\ln4}\approx0.792$.

So the solutions are $x=0.5$ and $x\approx0.792$.

**Answer.** $x=0.5$ or $x\approx0.792$.
:::

:::exercise A radioactive sample
The mass $m$ grams of a radioactive substance $t$ days after it is measured is modelled by $m=80e^{-kt}$. The mass halves every $12$ days.
a) Show that $k=\dfrac{\ln2}{12}$ and find $k$ to 3 significant figures. [3 marks]
b) Find the time it takes for the mass to fall to $5$ grams. [3 marks]

::hint
**What you need:** at $t=12$, $m=40$; for b), $80\to5$ means the mass is divided by $16=2^4$.

::solution
a) When $t=12$, $m=40$, so $80e^{-12k}=40$, that is $e^{-12k}=\dfrac12$.

Taking natural logarithms, $-12k=\ln\dfrac12=-\ln2$, so $k=\dfrac{\ln2}{12}\approx0.0578$.

b) Solve $80e^{-kt}=5$: $e^{-kt}=\dfrac1{16}$, so $kt=\ln16=4\ln2$.

Hence $t=\dfrac{4\ln2}{k}=\dfrac{4\ln2}{\ln2/12}=48$.

So the mass falls to $5$ grams after $48$ days, which is four half-lives.

**Answer.** a) $k\approx0.0578$; b) $48$ days.
:::

:::exercise Another power law
Two variables satisfy $y=ax^n$. A graph of $\log y$ against $\log x$ is a straight line through $(0, 0.3)$ and $(2, 1.5)$. Find $n$ and $a$, giving $a$ to 3 significant figures. [4 marks]

::hint
**What you need:** gradient $=n$, intercept $=\log a$.

::solution
Taking logarithms, $\log y=\log a+n\log x$.

The gradient is $n=\dfrac{1.5-0.3}{2-0}=0.6$.

The line passes through $(0, 0.3)$, so the intercept is $\log a=0.3$, and $a=10^{0.3}\approx2.00$.

So $n=0.6$ and $a\approx2.00$, and the model is $y\approx2.00x^{0.6}$.

**Answer.** $n=0.6$, $a\approx2.00$.
:::

## Application exercises

:::exercise A cup of coffee cools down
The temperature of a cup of coffee $t$ minutes after it is poured is modelled by $T=20+70e^{-0.05t}$ degrees Celsius.
a) Find the temperature when the coffee is poured. [1 mark]
b) Find how long it takes for the coffee to cool to $50$°C. [3 marks]
c) Describe what happens to $T$ for large values of $t$, and explain what the number $20$ represents. [2 marks]

::hint
**What you need:** isolate $e^{-0.05t}$ first, then take $\ln$.

::solution
a) At $t=0$, $T=20+70=90$, so the coffee is poured at $90$°C.

b) Solve $20+70e^{-0.05t}=50$:
$$70e^{-0.05t}=30\iff e^{-0.05t}=\frac37\iff t=\frac{\ln(7/3)}{0.05}\approx16.9.$$

So the coffee cools to $50$°C after about $16.9$ minutes.

c) As $t$ increases, $e^{-0.05t}$ gets closer and closer to $0$, so $T$ gets closer to $20$ but stays above it. The number $20$ is the temperature of the room, which the coffee approaches.

**Answer.** a) $90$°C; b) about $16.9$ minutes; c) $T$ approaches $20$°C, the room temperature.
:::

:::exercise A second dose
After one dose of a medicine, the concentration in the blood is $12e^{-0.2t}$ milligrams per litre, $t$ hours later. A second identical dose is given $6$ hours after the first, and the concentrations from the two doses add up.
a) Find how long after the first dose its concentration alone falls below $1$ milligram per litre. [3 marks]
b) Find the total concentration $10$ hours after the first dose, to 3 significant figures. [3 marks]

::hint
**What you need:** at time $t\ge6$, the second dose has been in the blood for $t-6$ hours.

::solution
a) Solve $12e^{-0.2t}<1$: $e^{-0.2t}<\dfrac1{12}$, so $-0.2t<-\ln12$, that is $t>5\ln12\approx12.4$.

So the concentration from the first dose falls below $1$ mg per litre after about $12.4$ hours.

b) At $t=10$, the first dose contributes $12e^{-0.2\times10}=12e^{-2}\approx1.624$.

The second dose has been in the blood for $10-6=4$ hours, so it contributes $12e^{-0.2\times4}=12e^{-0.8}\approx5.392$.

The total is $1.624+5.392\approx7.02$.

So the total concentration after $10$ hours is about $7.02$ mg per litre.

**Answer.** a) about $12.4$ hours; b) about $7.02$ mg per litre.
:::

:::exercise Different bases on each side
Solve the equation $5^{2x-1}=3^{x+2}$, giving your answer to 3 significant figures. [4 marks]

::hint
**What you need:** take $\ln$ of both sides, then collect the terms in $x$.

::solution
Taking natural logarithms of both sides:
$$(2x-1)\ln5=(x+2)\ln3.$$

Expanding and collecting the terms in $x$:
$$2x\ln5-x\ln3=\ln5+2\ln3\iff x\left(2\ln5-\ln3\right)=\ln5+2\ln3.$$

Hence
$$x=\frac{\ln5+2\ln3}{2\ln5-\ln3}\approx1.80.$$

**Check.** With $x\approx1.795$, both sides are about $64.7$.

So $x\approx1.80$.

**Answer.** $x\approx1.80$.
:::

:::exercise The planets follow a power law
The time $T$ (in years) that a planet takes to orbit the Sun and its average distance $r$ from the Sun (in astronomical units, AU) are believed to satisfy $T=ar^n$. For the Earth, $r=1$ and $T=1$. For Jupiter, $r=5.20$ and $T=11.86$ (values from NASA's planetary fact sheet, rounded).
a) Explain why a graph of $\log T$ against $\log r$ is a straight line, and use the two planets to find $a$ and $n$, giving $n$ to 2 decimal places. [5 marks]
b) Use your model to predict the time to orbit the Sun for an object at an average distance of $4$ AU. [2 marks]

::hint
**What you need:** $\log T=\log a+n\log r$; the Earth gives the point $(0, 0)$.

**Steps:**
1. The Earth gives the intercept $\log a$.
2. The gradient through $(0, 0)$ and $(\log5.20, \log11.86)$ gives $n$.

::solution
a) Taking logarithms of $T=ar^n$ gives $\log T=\log a+n\log r$, which has the form $Y=c+mX$ with $Y=\log T$ and $X=\log r$. So the graph is a straight line with gradient $n$ and intercept $\log a$.

For the Earth, $\log1=0$ on both axes, so the line passes through $(0, 0)$. Hence $\log a=0$ and $a=1$.

For Jupiter, $\log5.20\approx0.7160$ and $\log11.86\approx1.0741$, so
$$n=\frac{1.0741}{0.7160}\approx1.50.$$

So $a=1$ and $n\approx1.50$, that is $T\approx r^{1.5}$, which agrees with Kepler's third law, $T^2\propto r^3$.

b) When $r=4$: $T=4^{1.5}=\left(\sqrt4\right)^3=8$.

So the model predicts an orbit of about $8$ years.

**Answer.** a) $a=1$, $n\approx1.50$; b) about $8$ years.
:::

:::exercise Challenge: a system with indices
Solve the simultaneous equations
$$2^x\times3^y=72,\qquad 3^x\times2^y=108.$$
[6 marks]

::hint
**What you need:** take $\ln$ of both equations; note that $72=2^3\times3^2$ and $108=2^2\times3^3$.

**Steps:**
1. Add the two log equations to find $x+y$.
2. Subtract them to find $x-y$.

::solution
Taking natural logarithms of both equations, and using $72=2^3\times3^2$ and $108=2^2\times3^3$:
$$x\ln2+y\ln3=3\ln2+2\ln3,\quad(1)$$
$$x\ln3+y\ln2=2\ln2+3\ln3.\quad(2)$$

Adding (1) and (2): $(x+y)(\ln2+\ln3)=5(\ln2+\ln3)$, so $x+y=5$.

Subtracting (2) from (1): $(x-y)(\ln2-\ln3)=\ln2-\ln3$. Since $\ln2\ne\ln3$, $x-y=1$.

Solving $x+y=5$ and $x-y=1$ gives $x=3$, $y=2$.

**Check.** $2^3\times3^2=72$ and $3^3\times2^2=108$.

So the solution is $x=3$, $y=2$.

**Answer.** $x=3$, $y=2$.
:::

:::quiz
::mc TH
Given that $\log_a2=p$ and $\log_a3=q$, which expression is equal to $\log_a12$?
A. $2pq$
B. $p^2+q$
C. $2p+q$
D. $p+2q$
::key C
$12=2^2\times3$, so $\log_a12=2\log_a2+\log_a3=2p+q$.

::mc TH
The solution of $3^x=20$, to 3 significant figures, is
A. $6.67$
B. $2.73$
C. $1.10$
D. $0.367$
::key B
$x=\dfrac{\ln20}{\ln3}\approx2.73$. The value $6.67$ comes from dividing $20$ by $3$, and $0.367$ from turning the fraction upside down.

::mc NB
Two variables satisfy $y=kb^x$. Which graph is a straight line?
A. $\ln y$ against $x$
B. $\ln y$ against $\ln x$
C. $y$ against $\ln x$
D. $y$ against $x$
::key A
$\ln y=\ln k+x\ln b$ is linear in $x$. The plot of $\ln y$ against $\ln x$ is the one for $y=ax^n$.

::mc VD
A quantity decays according to $N=400e^{-0.25t}$. The value of $t$ for which $N=100$, to 3 significant figures, is
A. $1.39$
B. $0.347$
C. $16.0$
D. $5.55$
::key D
$e^{-0.25t}=\dfrac14$, so $t=\dfrac{\ln4}{0.25}\approx5.55$. The value $1.39$ is $\ln4$ before dividing by $0.25$.

::tf NB TH TH TH
Consider the curve $y=3+2e^{-x}$. Decide whether each statement is true or false.
a) The curve passes through the point $(0, 5)$.
b) As $x\to+\infty$, $y\to3$.
c) The curve crosses the $x$-axis.
d) $y$ increases as $x$ increases.
::key T T F F
a) True: $3+2e^0=5$. b) True: $e^{-x}\to0$. c) False: $2e^{-x}>0$, so $y>3$ for all $x$. d) False: $e^{-x}$ decreases, so $y$ decreases.

::sa VD
Solve the equation $\log_3x+\log_3(x+6)=3$.
::key 3
$x(x+6)=27$, so $x^2+6x-27=0$, $(x+9)(x-3)=0$. Only $x=3$ is positive.

::sa TH
Two variables satisfy $y=ax^n$, and a graph of $\log y$ against $\log x$ has intercept $0.699$. Find $a$ (give your answer to the nearest whole number).
::key 5
$\log a=0.699$, so $a=10^{0.699}\approx5$.
:::
