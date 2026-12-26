---
title: Calculus 1, formula sheet for revision
description: Every formula you need for first-year Calculus 1 on one page, with the conditions for using each and the common slips, ready to print before the final exam.
minutes: 15
type: pack
---

This page collects every formula of Calculus 1, from limits to extrema of functions of several variables, in the same order as the lessons in the course. Each formula comes with its conditions, because most marks lost in an exam come from using the right formula in the wrong place. You can print it, and read one section again each evening before doing exercises.

A small piece of advice: do not just memorise. For each line, ask yourself "where does this come from?". If you can answer, you will no longer fear forgetting it in the exam room.

## Limits and equivalent infinitesimals

- Standard limits: $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$, $\displaystyle\lim_{x\to\infty}\left(1+\frac1x\right)^x=e$, $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}=1$, $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1$.
- As $x\to0$: $\sin x\sim x$, $\tan x\sim x$, $\arcsin x\sim x$, $\arctan x\sim x$, $1-\cos x\sim\dfrac{x^2}2$, $\ln(1+x)\sim x$, $e^x-1\sim x$, $a^x-1\sim x\ln a$, $(1+x)^\alpha-1\sim\alpha x$.
- Replace by equivalents only in **products and quotients**, never in sums or differences.
- As $x\to+\infty$: $\ln x$ grows more slowly than every $x^\alpha$ ($\alpha>0$), and $x^\alpha$ more slowly than every $a^x$ ($a>1$).
- The form $1^\infty$: $\lim u^v=e^{\lim v(u-1)}$ when $u\to1$ and $v\to\infty$.
- $f$ is continuous at $x_0$ when $\lim_{x\to x_0}f(x)=f(x_0)$. A function continuous on $[a,b]$ is bounded, attains its maximum and minimum, and takes every intermediate value.

## Derivatives and differentials

| Function | Derivative | Function | Derivative |
|---|---|---|---|
| $x^\alpha$ | $\alpha x^{\alpha-1}$ | $\arcsin x$ | $\dfrac1{\sqrt{1-x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\arccos x$ | $-\dfrac1{\sqrt{1-x^2}}$ |
| $\log_ax$ | $\dfrac1{x\ln a}$ | $\arctan x$ | $\dfrac1{1+x^2}$ |
| $\tan x$ | $\dfrac1{\cos^2x}$ | $\operatorname{arccot}x$ | $-\dfrac1{1+x^2}$ |
| $\cot x$ | $-\dfrac1{\sin^2x}$ | $\sinh x$, $\cosh x$ | $\cosh x$, $\sinh x$ |

- Inverse function: $(f^{-1})'(y_0)=\dfrac1{f'(x_0)}$ where $y_0=f(x_0)$ and $f'(x_0)\neq0$.
- Parametric curve $x=x(t)$, $y=y(t)$: $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$.
- Functions of the form $u^v$: take logarithms, $(u^v)'=u^v\left(v'\ln u+\dfrac{vu'}u\right)$.
- Leibniz's formula: $(uv)^{(n)}=\displaystyle\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$.
- Differential $dy=f'(x)\,dx$; approximation $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$.

## Mean value theorems and L'Hôpital

- **Rolle:** if $f$ is continuous on $[a,b]$, differentiable on $(a,b)$ and $f(a)=f(b)$, then $f'(c)=0$ for some $c\in(a,b)$.
- **Lagrange:** with the same continuity and differentiability, $f(b)-f(a)=f'(c)(b-a)$ for some $c$.
- **Cauchy:** if also $g'(x)\neq0$, then $\dfrac{f(b)-f(a)}{g(b)-g(a)}=\dfrac{f'(c)}{g'(c)}$ for some $c$.
- **L'Hôpital:** only for the forms $\frac00$ or $\frac\infty\infty$, and the limit $\lim\frac{f'}{g'}$ must exist. The forms $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$, $\infty^0$ must first be rewritten as one of those two.

## Maclaurin expansions (as $x\to0$)

- $e^x=1+x+\dfrac{x^2}{2!}+\dots+\dfrac{x^n}{n!}+o(x^n)$.
- $\sin x=x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\dots+o(x^{2n})$, $\cos x=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\dots+o(x^{2n+1})$.
- $\ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3-\dots+(-1)^{n-1}\dfrac{x^n}n+o(x^n)$.
- $(1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}{2!}x^2+\dots+o(x^n)$; in particular $\dfrac1{1-x}=1+x+x^2+\dots+x^n+o(x^n)$.
- $\arctan x=x-\dfrac{x^3}3+\dfrac{x^5}5-\dots$
- Taylor at $x_0$: $f(x)=\displaystyle\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n$, with Lagrange remainder $R_n=\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$.

## Curve sketching

- If $f'$ changes from $+$ to $-$ at $x_0$: maximum; from $-$ to $+$: minimum. Or $f'(x_0)=0$ with $f''(x_0)<0$: maximum; $f''(x_0)>0$: minimum.
- $f''>0$: convex (concave up), the graph bends upwards and lies above its tangents; $f''<0$: concave (concave down); $f''$ changes sign: point of inflection. Some books use the words the other way round, so always state the sign of $f''$.
- Vertical asymptote $x=x_0$ when $f\to\pm\infty$; horizontal asymptote $y=b$ when $f\to b$ at infinity; oblique asymptote $y=ax+b$ with $a=\lim\dfrac{f(x)}x$, $b=\lim\big(f(x)-ax\big)$.

## Antiderivatives

- $\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C$, $\displaystyle\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C$.
- $\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$, $\displaystyle\int\frac{dx}{\sqrt{x^2+k}}=\ln\left|x+\sqrt{x^2+k}\right|+C$.
- $\displaystyle\int\frac{dx}{\cos^2x}=\tan x+C$, $\displaystyle\int\frac{dx}{\sin^2x}=-\cot x+C$.
- By parts: $\int u\,dv=uv-\int v\,du$. Choose as $u$ the function that gets simpler when differentiated: logarithms, inverse trigonometric functions, polynomials.
- Rational functions: divide if the degree of the numerator $\geq$ the degree of the denominator, then split into partial fractions $\dfrac A{(x-a)^k}$, $\dfrac{Mx+N}{(x^2+px+q)^k}$.
- Substitutions for roots: $\sqrt{a^2-x^2}$, put $x=a\sin t$; $\sqrt{a^2+x^2}$, put $x=a\tan t$. Rational functions of $\sin x$ and $\cos x$: put $t=\tan\dfrac x2$.

## Definite integrals and applications

- Newton–Leibniz: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. Variable limit: $\left(\displaystyle\int_a^{u(x)}f(t)\,dt\right)'=f(u(x))\,u'(x)$.
- Area: $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$; in polar coordinates $S=\dfrac12\displaystyle\int_\alpha^\beta r^2(\varphi)\,d\varphi$.
- Arc length: $\ell=\displaystyle\int_a^b\sqrt{1+f'(x)^2}\,dx$, and for a parametric curve $\ell=\displaystyle\int\sqrt{x'(t)^2+y'(t)^2}\,dt$.
- Volume of revolution about $Ox$: $V=\pi\displaystyle\int_a^bf^2(x)\,dx$; about $Oy$ (shell method): $V=2\pi\displaystyle\int_a^bx|f(x)|\,dx$ with $0\leq a<b$.
- Surface area of revolution about $Ox$: $S=2\pi\displaystyle\int_a^b|f(x)|\sqrt{1+f'(x)^2}\,dx$.

## Improper integrals

- $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ converges if and only if $p>1$; $\displaystyle\int_0^1\frac{dx}{x^p}$ converges if and only if $p<1$.
- Comparison: if $0\leq f\leq g$ and $\int g$ converges, then $\int f$ converges.
- Limit comparison: if $f,g>0$ and $\lim\frac fg=k\in(0,+\infty)$, the two integrals both converge or both diverge.
- If $\int|f|$ converges then $\int f$ converges (absolute convergence).

## Functions of several variables

- Total differential: $dz=z_x\,dx+z_y\,dy$; approximation $\Delta z\approx dz$.
- Chain rule for $z=f(x(t),y(t))$: $\dfrac{dz}{dt}=f_x\,x'(t)+f_y\,y'(t)$.
- Implicit function $F(x,y)=0$: $y'=-\dfrac{F_x}{F_y}$.
- Gradient $\nabla f=(f_x,f_y)$; directional derivative along a unit vector $u$: $D_uf=\nabla f\cdot u$, largest in the direction of $\nabla f$.
- Free extrema: solve $f_x=f_y=0$; with $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$, $\Delta=AC-B^2$: $\Delta>0$, $A>0$ minimum; $\Delta>0$, $A<0$ maximum; $\Delta<0$ no extremum; $\Delta=0$ needs a separate look.
- Constrained extrema with $g(x,y)=0$: solve $\nabla f=\lambda\nabla g$ together with $g=0$.

## Quick self-check

:::quiz
::mc NB
As $x\to0$, which infinitesimal is equivalent to $1-\cos2x$?
A. $2x$.
B. $2x^2$.
C. $x^2$.
D. $4x^2$.
::key B
$1-\cos u\sim\frac{u^2}2$ with $u=2x$ gives $\frac{4x^2}2=2x^2$.

::mc TH
Which improper integral converges?
A. $\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt x}$.
B. $\displaystyle\int_0^1\frac{dx}{x^2}$.
C. $\displaystyle\int_1^{+\infty}\frac{dx}{x\sqrt x}$.
D. $\displaystyle\int_1^{+\infty}\frac{dx}x$.
::key C
$\frac1{x\sqrt x}=x^{-3/2}$ with $p=\frac32>1$.

::mc TH
The coefficient of $x^3$ in the Maclaurin expansion of $e^x\sin x$ is
A. $\frac13$.
B. $\frac16$.
C. $\frac12$.
D. $0$.
::key A
$(1+x+\frac{x^2}2)(x-\frac{x^3}6)$ has $x^3$ coefficient $\frac12-\frac16=\frac13$.

::sa TH
Find $\displaystyle\lim_{x\to0}\frac{\ln(1+3x)}{\sin x}$.
::key 3
$\ln(1+3x)\sim3x$ and $\sin x\sim x$.

::sa VD
The function $f(x,y)=x^2+y^2-2x+4y$ has a minimum at $(1, -2)$. Find the minimum value.
::key -5
$f(1, -2)=1+4-2-8=-5$.
:::
