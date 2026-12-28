---
title: Calculus 2, formula sheet
description: The formulas you need for Calculus 2 on one page: tangent planes, curvature, multiple integrals, coordinate systems, line and surface integrals, field theory.
minutes: 15
type: pack
---

This page gathers the most important formulas of the Calculus 2 course, in the same order as the lessons. The course has many formulas that look alike, so what matters is not only knowing them but telling them apart: when to multiply by $r$, when by $\rho^2\sin\theta$, when the limits run from the starting point to the end point, when the surface must be taken with its outer side.

When revising, pay attention to the last section: the table of "the four big theorems" that link an integral over a boundary to an integral inside. Almost every hard question at the end of the paper comes back to one of those four.

## Geometric applications

- Curve $\vec r(t)$: the tangent line has direction vector $\vec r\,'(t_0)$; the normal plane has normal vector $\vec r\,'(t_0)$.
- Surface $F(x,y,z)=0$: tangent plane $F'_x(M_0)(x-x_0)+F'_y(M_0)(y-y_0)+F'_z(M_0)(z-z_0)=0$.
- Surface $z=f(x,y)$: tangent plane $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.
- Curve of intersection of two surfaces: direction vector $\nabla F\times\nabla G$.
- Curvature: $k=\dfrac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$; $k=\dfrac{\lvert x'y''-x''y'\rvert}{(x'^2+y'^2)^{3/2}}$; $k=\dfrac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$; $R=\frac1k$.
- Envelope of the family $F(x,y,c)=0$: eliminate $c$ from $F=0$, $F'_c=0$.

## Double integrals

- Type I: $\displaystyle\iint_Df=\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$; type II: $\displaystyle\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f\,dx$.
- Reversing the order: sketch the region from the limits, describe it with the other variable.
- Change of variables: $dx\,dy=\lvert J\rvert\,du\,dv$, $J=\dfrac{\partial(x,y)}{\partial(u,v)}=1\Big/\dfrac{\partial(u,v)}{\partial(x,y)}$.
- Polar coordinates: $x=r\cos\varphi$, $y=r\sin\varphi$, $dx\,dy=r\,dr\,d\varphi$.
- $x^2+y^2\leq2ax$: $r\leq2a\cos\varphi$, $\varphi\in\left[-\frac\pi2, \frac\pi2\right]$; $x^2+y^2\leq2ay$: $r\leq2a\sin\varphi$, $\varphi\in[0, \pi]$.
- Ellipse: $x=ar\cos\varphi$, $y=br\sin\varphi$, $J=abr$.
- $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$.

## Triple integrals

- $\displaystyle\iiint_Vf=\iint_D\left(\int_{z_1(x,y)}^{z_2(x,y)}f\,dz\right)dx\,dy$, with $D$ the projection onto the $xy$-plane.
- Cylindrical: $x=r\cos\varphi$, $y=r\sin\varphi$, $z=z$, $J=r$.
- Spherical: $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$, $J=\rho^2\sin\theta$.
- The cone $z=\sqrt{x^2+y^2}$ is $\theta=\frac\pi4$. The volume of a ball is $\frac43\pi R^3$.
- Mass $m=\iiint\mu$; centre of mass $\bar z=\frac1m\iiint z\mu$.

## Integrals depending on a parameter

- $f$, $f'_y$ continuous: $\dfrac{d}{dy}\displaystyle\int_a^bf(x,y)\,dx=\int_a^bf'_y(x,y)\,dx$.
- Leibniz: $\dfrac{d}{dy}\displaystyle\int_{a(y)}^{b(y)}f\,dx=\int_{a(y)}^{b(y)}f'_y\,dx+f(b,y)b'-f(a,y)a'$.
- $\Gamma(p)=\int_0^{+\infty}x^{p-1}e^{-x}dx$, $\Gamma(n+1)=n!$, $\Gamma\left(\frac12\right)=\sqrt\pi$.
- $B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}dx=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$; $\displaystyle\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.

## Line integrals

| | With respect to arc length $\int_Cf\,ds$ | Of a vector field $\int_CP\,dx+Q\,dy$ |
|---|---|---|
| Meaning | mass of a wire, length | work done by a force |
| Computation | $ds=\sqrt{x'^2+y'^2}\,dt$ | $\int_{t_A}^{t_B}(Px'+Qy')\,dt$ |
| Limits | lower limit smaller than upper | from the starting point to the end point |
| Reversing the direction | no change | changes sign |

- $ds$: $\sqrt{1+y'^2}\,dx$ for $y=y(x)$; $\sqrt{r^2+r'^2}\,d\varphi$ for $r=r(\varphi)$.
- Path-independent (simply connected region) if and only if $P'_y=Q'_x$; then $\int_A^B=u(B)-u(A)$ with $du=P\,dx+Q\,dy$.

## Surface integrals

- Of a function: $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$; surface area $\iint_SdS$.
- Flux: $\iint_SR\,dx\,dy=\pm\iint_DR\big(x,y,z(x,y)\big)dx\,dy$, $+$ for the upper side; changing the side changes the sign.

## Field theory

- $\dfrac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; fastest increase along $\operatorname{grad}u$, at rate $\lvert\operatorname{grad}u\rvert$.
- $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$; $\operatorname{curl}\vec F=\left(R'_y-Q'_z,\ P'_z-R'_x,\ Q'_x-P'_y\right)$.
- Conservative: $\operatorname{curl}\vec F=\vec0$; solenoidal: $\operatorname{div}\vec F=0$; harmonic: both, $\Delta u=0$.
- $\operatorname{curl}(\operatorname{grad}u)=\vec0$, $\operatorname{div}(\operatorname{curl}\vec F)=0$.

## The four big theorems

| Theorem | Statement | Conditions to check |
|---|---|---|
| Fundamental theorem for conservative fields | $\int_A^B\nabla u\cdot d\vec r=u(B)-u(A)$ | $\operatorname{curl}\vec F=\vec0$, simply connected region |
| Green | $\oint_CP\,dx+Q\,dy=\iint_D(Q'_x-P'_y)$ | $C$ closed, positively oriented, no singular point in $D$ |
| Divergence (Gauss–Ostrogradsky) | $\iint_S\vec F\cdot\vec n\,dS=\iiint_V\operatorname{div}\vec F$ | $S$ closed, outer side |
| Stokes | $\oint_C\vec F\cdot d\vec r=\iint_S\operatorname{curl}\vec F\cdot\vec n\,dS$ | direction of $C$ and side of $S$ by the right-hand rule |

## Quick self-check

:::quiz
::mc NB
In spherical coordinates, $dx\,dy\,dz$ is replaced by
A. $\rho\,d\rho\,d\theta\,d\varphi$.
B. $\rho^2\cos\theta\,d\rho\,d\theta\,d\varphi$.
C. $\rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$.
D. $r\,dr\,d\varphi\,dz$.
::key C
The Jacobian of spherical coordinates is $\rho^2\sin\theta$.

::mc TH
$\displaystyle\iint_{x^2+y^2\leq2x}\left(x^2+y^2\right)dx\,dy$ equals
A. $\frac{3\pi}2$.
B. $2\pi$.
C. $\pi$.
D. $\frac{\pi}2$.
::key A
$\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r^3dr=\int4\cos^4\varphi\,d\varphi=\frac{3\pi}2$.

::mc TH
With $C$ the positively oriented ellipse $\frac{x^2}4+\frac{y^2}9=1$, $\displaystyle\oint_C-y\,dx+x\,dy$ equals
A. $6\pi$.
B. $36\pi$.
C. $13\pi$.
D. $12\pi$.
::key D
By Green it is $2$ times the area $6\pi$.

::sa TH
Compute $\Gamma(5)$.
::key 24
$4!=24$.

::sa VD
Find the outward flux of $\vec F=(x,y,z)$ through the boundary of the cube $[0, 2]^3$.
::key 24
$\operatorname{div}\vec F=3$, the volume is $8$, so the flux is $24$.
:::
