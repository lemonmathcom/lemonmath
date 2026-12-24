---
title: AP Calculus AB: công thức và câu lập luận
description: "Một trang công thức AP Calculus AB cần thuộc và những câu lập luận tiếng Anh giúp bạn được điểm tự luận."
minutes: 10
type: pack
textlang: en
---

Đề AP Calculus không phát bảng công thức, nên trang này gom những gì cần thuộc. Phần cuối là các câu lập luận viết sẵn bằng tiếng Anh. Bạn in ra, dán ở góc học tập và mỗi ngày đọc lại vài dòng.

:::note Tài liệu bằng tiếng Anh
Phần công thức và câu lập luận để tiếng Anh, vì bài thi yêu cầu viết bằng tiếng Anh. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Limits and continuity
- $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$, $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x}=0$.
- $f$ is continuous at $a$ when $f(a)$ exists, $\lim_{x\to a}f(x)$ exists, and they are equal.
- Horizontal asymptote: compare the leading terms as $x\to\pm\infty$. Watch $\sqrt{x^2}=|x|$ when $x\to-\infty$.
- L'Hôpital's rule (only for $\tfrac00$ or $\tfrac{\infty}{\infty}$): $\displaystyle\lim\frac{f}{g}=\lim\frac{f'}{g'}$, provided the limit on the right exists (or is $\pm\infty$). Say which form you have.

## Derivatives
| Function | Derivative | Function | Derivative |
|---|---|---|---|
| $x^n$ | $nx^{n-1}$ | $\tan x$ | $\sec^2x$ |
| $\sin x$ | $\cos x$ | $\sec x$ | $\sec x\tan x$ |
| $\cos x$ | $-\sin x$ | $\cot x$ | $-\csc^2x$ |
| $e^x$ | $e^x$ | $\csc x$ | $-\csc x\cot x$ |
| $a^x$ | $a^x\ln a$ | $\arcsin x$ | $\dfrac{1}{\sqrt{1-x^2}}$ |
| $\ln x$ | $\dfrac1x$ | $\arctan x$ | $\dfrac{1}{1+x^2}$ |

- Product: $(fg)'=f'g+fg'$. Quotient: $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$. Chain: $\big(f(g(x))\big)'=f'(g(x))\,g'(x)$.
- Inverse function: if $f(a)=b$, then $(f^{-1})'(b)=\dfrac{1}{f'(a)}$.
- Limit definition: $f'(a)=\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$. Recognise this form and name the function and the point.
- Tangent line at $x=a$: $y=f(a)+f'(a)(x-a)$. It overestimates where $f$ is concave down and underestimates where $f$ is concave up.

## Integrals
- $\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C\ (n\ne-1)$, $\int\dfrac1x\,dx=\ln|x|+C$, $\int e^x\,dx=e^x+C$, $\int\sin x\,dx=-\cos x+C$, $\int\cos x\,dx=\sin x+C$, $\int\sec^2x\,dx=\tan x+C$, $\int\dfrac{dx}{1+x^2}=\arctan x+C$.
- FTC: $\displaystyle\int_a^bf'(x)\,dx=f(b)-f(a)$ and $\dfrac{d}{dx}\displaystyle\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)$.
- Amount at time $t$: $A(t)=A(0)+\displaystyle\int_0^t(\text{rate in}-\text{rate out})\,ds$.
- Average value on $[a,b]$: $\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$.
- Displacement $=\int_a^bv(t)\,dt$. Total distance $=\int_a^b|v(t)|\,dt$.
- Area between curves: $\int(\text{top}-\text{bottom})\,dx$ or $\int(\text{right}-\text{left})\,dy$.
- Volume: cross sections $\int A(x)\,dx$ (square $s^2$, semicircle $\tfrac{\pi}{8}s^2$, equilateral triangle $\tfrac{\sqrt3}{4}s^2$, isosceles right triangle with leg $s$: $\tfrac12s^2$). Washer: $\pi\int(R^2-r^2)\,dx$, with $R$ and $r$ measured from the axis of rotation.
- Riemann sums: left, right, midpoint, trapezoid: add up $\tfrac{\Delta x_k}{2}\big(f(x_{k-1})+f(x_k)\big)$ over all subintervals; on an uneven table use each interval's own width $\Delta x_k$.

## Differential equations
- Separate variables first, integrate both sides, add $C$ right away, use the initial condition, then solve for $y$. State the domain if asked.
- $\dfrac{dy}{dt}=ky \Rightarrow y=y_0e^{kt}$.

## Theorems and their conditions
- **IVT:** $f$ continuous on $[a,b]$ and $N$ strictly between $f(a)$ and $f(b)$, so $f(c)=N$ for some $c$ in $(a,b)$.
- **MVT:** $f$ continuous on $[a,b]$ and differentiable on $(a,b)$, so $f'(c)=\dfrac{f(b)-f(a)}{b-a}$ for some $c$ in $(a,b)$.
- **EVT:** $f$ continuous on $[a,b]$, so $f$ has an absolute maximum and minimum on $[a,b]$.

## Justification sentences that earn the point
- **Relative maximum:** "$f'$ changes from positive to negative at $x=c$, so $f$ has a relative maximum at $x=c$."
- **Relative minimum:** "$f'$ changes from negative to positive at $x=c$, so ..."
- **Increasing:** "$f'(x)>0$ on $(a,b)$, so $f$ is increasing on $(a,b)$."
- **Inflection point:** "$f''$ changes sign at $x=c$" (or "$f'$ changes from increasing to decreasing at $x=c$"), so the graph of $f$ has a point of inflection there.
- **Second derivative test:** "$f'(c)=0$ and $f''(c)<0$, so $f$ has a relative maximum at $x=c$."
- **Absolute extremum (Candidates Test):** list $f$ at every critical point and at both endpoints, then name the largest or smallest value.
- **Speeding up:** velocity and acceleration have the same sign.
- **Over or underestimate:** state concavity on the interval, not only at one point when you can.
- Always answer in context with units when asked, and name the function you use ("$f'$", not "it" or "the graph").

## Calculator part
- Put your calculator in radian mode. Store long decimals instead of retyping them.
- Write the setup (the integral or equation) before the number; the setup often earns its own point.
- Give 3 decimal places, rounded or truncated. Rounding too early inside a problem can cost a point.

</div>
