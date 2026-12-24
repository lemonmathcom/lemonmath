"""Phần I, câu 7–12: mặt phẳng, đường thẳng – mặt cầu, vectơ, thống kê, mũ – lôgarit, cấp số – lượng giác – hình học – xác suất."""
from khung import *
S7 = ('Viết phương trình mặt phẳng', 'Writing equations of planes')
S7b = ('Tính khoảng cách từ điểm đến mặt phẳng', 'Finding the distance from a point to a plane')
S8 = ('Viết phương trình đường thẳng', 'Writing equations of lines')
S8b = ('Xác định tâm, bán kính và phương trình mặt cầu', 'Finding the centre, radius and equation of a sphere')
S9 = ('Tính toán với toạ độ của vectơ', 'Calculating with coordinates of vectors')
S9b = ('Biểu diễn vectơ trong không gian', 'Expressing vectors in space')
S10 = ('Tính số đặc trưng của mẫu số liệu ghép nhóm', 'Finding measures of a grouped data sample')
S11 = ('Giải phương trình, bất phương trình mũ và lôgarit', 'Solving exponential and logarithmic equations and inequalities')
OX = ('Trong không gian $Oxyz$, ', 'In the space $Oxyz$, ')


# ---------------- 7. mặt phẳng
def pl1(v):
    A, m = [((2, -1, 3), (1, 2, -2)), ((0, 4, -1), (3, -1, 2)), ((-1, 2, 5), (2, 3, 1))][v]; e = -dot(A, m)
    return mc('plane-equation', S7, 'NB', r'Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M<pt(*A)>$ và có một vectơ pháp tuyến $\overrightarrow{n}=<pt(*m)>$ có phương trình là', r'In the space $Oxyz$, the plane passing through the point $M<pt(*A)>$ with a normal vector $\overrightarrow{n}=<pt(*m)>$ has equation',
        ['$<mp(*m,e)>$', '$<mp(*m,-e)>$', '$<mp(*A,e if e not in (0,) else 1)>$', '$<mp(*m,e+3)>$'],
        r'Phương trình mặt phẳng là $<m[0] if m[0]!=1 else ""><XX(A[0])><dau(m[1])><hs(abs(m[1]))><XX(A[1],"y")><dau(m[2])><hs(abs(m[2]))><XX(A[2],"z")>=0$, tức là $<mp(*m,e)>$.', r'The equation of the plane is $<m[0] if m[0]!=1 else ""><XX(A[0])><dau(m[1])><hs(abs(m[1]))><XX(A[1],"y")><dau(m[2])><hs(abs(m[2]))><XX(A[2],"z")>=0$, that is, $<mp(*m,e)>$.')
def pl2(v):
    m, e = [((3, -2, 1), 5), ((1, 0, -4), 7), ((2, 5, -1), -3)][v]; s = {(3,-2,1): [(3,2,1), (3,-2,5), (-2,1,5)], (1,0,-4): [(1,-4,7), (1,4,0), (0,-4,7)], (2,5,-1): [(2,5,1), (2,-1,-3), (5,-1,-3)]}[m]
    return mc('plane-equation', ('Tìm vectơ pháp tuyến của mặt phẳng', 'Finding a normal vector of a plane'), 'NB', r'Trong không gian $Oxyz$, vectơ nào dưới đây là một vectơ pháp tuyến của mặt phẳng $(P)\colon<mp(*m,e)>$?', r'In the space $Oxyz$, which vector below is a normal vector of the plane $(P)\colon<mp(*m,e)>$?',
        [r'$\overrightarrow{n_{1}}=<pt(*m)>$', r'$\overrightarrow{n_{2}}=<pt(*s[0])>$', r'$\overrightarrow{n_{3}}=<pt(*s[1])>$', r'$\overrightarrow{n_{4}}=<pt(*s[2])>$'],
        r'Mặt phẳng $ax+by+cz+d=0$ có một vectơ pháp tuyến là $(a;b;c)$. Do đó mặt phẳng $(P)$ có một vectơ pháp tuyến là $<pt(*m)>$.', r'The plane $ax+by+cz+d=0$ has $(a;b;c)$ as a normal vector. Therefore the plane $(P)$ has $<pt(*m)>$ as a normal vector.')
def pl3(v):
    A, m, e = [((1, 0, 2), (2, -1, 3), 4), ((3, 1, -1), (1, 4, -2), -5), ((-2, 2, 1), (3, 1, 2), 6)][v]; k = -dot(A, m); q = {0: (1, 2, 3), 1: (4, 1, -2), 2: (3, -1, 2)}[v]
    return mc('plane-equation', S7, 'TH', r'Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A<pt(*A)>$ và song song với mặt phẳng $(P)\colon<mp(*m,e)>$ có phương trình là', r'In the space $Oxyz$, the plane passing through the point $A<pt(*A)>$ and parallel to the plane $(P)\colon<mp(*m,e)>$ has equation',
        ['$<mp(*m,k)>$', '$<mp(*m,-k)>$', '$<mp(*q,-dot(A,q))>$', '$<mp(*m,-e if -e not in (k,-k) else e+k)>$'],
        r'Mặt phẳng cần tìm song song với $(P)$ nên có phương trình dạng $<mp(*m,0).replace("=0","")>+D=0$ với $D\ne<e>$. Vì mặt phẳng đi qua $A<pt(*A)>$ nên $D=<k>$. Vậy phương trình cần tìm là $<mp(*m,k)>$.', r'The required plane is parallel to $(P)$, so its equation has the form $<mp(*m,0).replace("=0","")>+D=0$ with $D\ne<e>$. Since the plane passes through $A<pt(*A)>$, we get $D=<k>$. Hence the required equation is $<mp(*m,k)>$.')
def pl4(v):
    a, b, c = [(2, -3, 4), (4, 5, -2), (-3, 2, 6)][v]; f = lambda a, b, c, r=1: '='.join([''.join((r'%s\dfrac{%s}{%d}' % ('+' if x > 0 and i else '-' if x < 0 else '', w, abs(x))) for i, (x, w) in enumerate(((a, 'x'), (b, 'y'), (c, 'z')))), n(r)])
    g = lambda a, b, c, r=1: f(a, b, c, r)
    return mc('plane-equation', S7, 'NB', r'Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(<a>;0;0)$, $B(0;<b>;0)$, $C(0;0;<c>)$ có phương trình là', r'In the space $Oxyz$, the plane passing through the three points $A(<a>;0;0)$, $B(0;<b>;0)$, $C(0;0;<c>)$ has equation',
        ['$<f(a,b,c)>$', '$<f(a,b,c,0)>$', '$<f(-a,-b,-c)>$', '$<f(a,b,c,-1)>$' if False else '$<f(a,-b,c)>$'],
        r'Theo phương trình mặt phẳng theo đoạn chắn $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$, mặt phẳng $(ABC)$ có phương trình là $<f(a,b,c)>$.', r'By the intercept form $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$, the plane $(ABC)$ has equation $<f(a,b,c)>$.')
def pl5(v):
    A, B = [((1, 2, -1), (3, 1, 1)), ((0, -1, 2), (1, 2, 4)), ((2, 0, 1), (-1, 1, 3))][v]; m = tru(B, A); e = -dot(A, m); e2 = -dot(B, m); q = tuple(x+y for x, y in zip(A, B))
    return mc('plane-equation', S7, 'TH', r'Trong không gian $Oxyz$, cho hai điểm $A<pt(*A)>$ và $B<pt(*B)>$. Mặt phẳng đi qua $A$ và vuông góc với đường thẳng $AB$ có phương trình là', r'In the space $Oxyz$, consider two points $A<pt(*A)>$ and $B<pt(*B)>$. The plane passing through $A$ and perpendicular to the line $AB$ has equation',
        ['$<mp(*m,e)>$', '$<mp(*m,e2)>$', '$<mp(*m,-e if e else 2)>$', '$<mp(*q,-dot(A,q))>$'],
        r'Mặt phẳng cần tìm nhận $\overrightarrow{AB}=<pt(*m)>$ làm một vectơ pháp tuyến và đi qua $A<pt(*A)>$ nên có phương trình là $<mp(*m,e)>$.', r'The required plane has $\overrightarrow{AB}=<pt(*m)>$ as a normal vector and passes through $A<pt(*A)>$, so its equation is $<mp(*m,e)>$.')
def pl6(v):
    M, m, e = [((1, 2, 3), (2, -2, 1), 5), ((3, -1, 0), (1, 2, 2), 8), ((2, 1, -1), (6, -3, 2), 7)][v]; t = dot(M, m)+e; r = int(math.isqrt(nn(m))); k = F(abs(t), r)
    return mc('plane-equation', S7b, 'NB', r'Trong không gian $Oxyz$, khoảng cách từ điểm $M<pt(*M)>$ đến mặt phẳng $(P)\colon<mp(*m,e)>$ bằng', r'In the space $Oxyz$, the distance from the point $M<pt(*M)>$ to the plane $(P)\colon<mp(*m,e)>$ is',
        ['$<k>$', '$<abs(t)>$', '$<F(abs(t),r*r)>$', '$<k+1>$'],
        r'Ta có $d(M,(P))=\dfrac{|<m[0]>\cdot<ng(M[0])>+<ng(m[1])>\cdot<ng(M[1])>+<m[2]>\cdot<ng(M[2])>+<e>|}{\sqrt{<m[0]>^{2}+<ng(m[1])>^{2}+<m[2]>^{2}}}=\dfrac{<abs(t)>}{<r>}<"="+n(k) if abs(t)%r==0 else "">$.', r'We have $d(M,(P))=\dfrac{|<m[0]>\cdot<ng(M[0])>+<ng(m[1])>\cdot<ng(M[1])>+<m[2]>\cdot<ng(M[2])>+<e>|}{\sqrt{<m[0]>^{2}+<ng(m[1])>^{2}+<m[2]>^{2}}}=\dfrac{<abs(t)>}{<r>}<"="+n(k) if abs(t)%r==0 else "">$.')
def pl7(v):
    A, B = [((1, 3, 0), (3, -1, 2)), ((-2, 1, 4), (0, 5, 2)), ((4, 0, -1), (2, 2, 3))][v]; I = tuple((x+y)//2 for x, y in zip(A, B)); m = tuple((y-x)//2 for x, y in zip(A, B)); e = -dot(I, m); w = tuple(2*x for x in m)
    return mc('plane-equation', S7, 'TH', r'Trong không gian $Oxyz$, cho hai điểm $A<pt(*A)>$ và $B<pt(*B)>$. Mặt phẳng trung trực của đoạn thẳng $AB$ có phương trình là', r'In the space $Oxyz$, consider two points $A<pt(*A)>$ and $B<pt(*B)>$. The perpendicular bisector plane of the segment $AB$ has equation',
        ['$<mp(*m,e)>$', '$<mp(*m,-dot(A,m))>$', '$<mp(*m,-e if e else 4)>$', '$<mp(*m,-dot(B,m))>$'],
        r'Trung điểm của đoạn thẳng $AB$ là $I<pt(*I)>$. Mặt phẳng trung trực của $AB$ đi qua $I$ và có một vectơ pháp tuyến $\overrightarrow{n}=\dfrac{1}{2}\overrightarrow{AB}=<pt(*m)>$. Phương trình của mặt phẳng này là $<mp(*m,e)>$.', r'The midpoint of the segment $AB$ is $I<pt(*I)>$. The perpendicular bisector plane of $AB$ passes through $I$ and has a normal vector $\overrightarrow{n}=\dfrac{1}{2}\overrightarrow{AB}=<pt(*m)>$. The equation of this plane is $<mp(*m,e)>$.')
C1 = [pl1, pl2, pl3, pl4, pl5, pl6, pl7]


# ---------------- 8. đường thẳng, mặt cầu
def dg1(v):
    M, u = [((1, -3, 2), (2, 1, -4)), ((-2, 0, 5), (3, -1, 2)), ((4, 1, -1), (-1, 5, 3))][v]; s = [(M, 1), (tuple(-x for x in M), 2), (tuple(a+b for a, b in zip(M, u)), 3)]; ab = tuple(abs(x) for x in u)
    return mc('line-equation-space', ('Tìm vectơ chỉ phương của đường thẳng', 'Finding a direction vector of a line'), 'NB', r'Trong không gian $Oxyz$, vectơ nào dưới đây là một vectơ chỉ phương của đường thẳng $d\colon<ct(M,u)>$?', r'In the space $Oxyz$, which vector below is a direction vector of the line $d\colon<ct(M,u)>$?',
        [r'$\overrightarrow{u}=<pt(*u)>$', r'$\overrightarrow{u}=<pt(*M)>$', r'$\overrightarrow{u}=<pt(*s[1][0])>$', r'$\overrightarrow{u}=<pt(*ab)>$'],
        r'Đường thẳng $\dfrac{x-x_{0}}{a}=\dfrac{y-y_{0}}{b}=\dfrac{z-z_{0}}{c}$ có một vectơ chỉ phương là $(a;b;c)$. Do đó $d$ có một vectơ chỉ phương là $<pt(*u)>$.', r'The line $\dfrac{x-x_{0}}{a}=\dfrac{y-y_{0}}{b}=\dfrac{z-z_{0}}{c}$ has $(a;b;c)$ as a direction vector. Therefore $d$ has $<pt(*u)>$ as a direction vector.')
def dg2(v):
    A, B = [((1, 2, -3), (3, 1, 0)), ((0, 4, 1), (2, 3, 5)), ((-1, 1, 2), (1, 4, 3))][v]; u = tru(B, A); q = tuple(x+y for x, y in zip(A, B))
    return mc('line-equation-space', S8, 'TH', r'Trong không gian $Oxyz$, đường thẳng đi qua hai điểm $A<pt(*A)>$ và $B<pt(*B)>$ có phương trình tham số là', r'In the space $Oxyz$, the line passing through the two points $A<pt(*A)>$ and $B<pt(*B)>$ has parametric equations',
        ['$<ts(A,u)>$', '$<ts(u,A)>$', '$<ts(A,q)>$', '$<ts(A,B)>$'],
        r'Đường thẳng $AB$ đi qua $A<pt(*A)>$ và có một vectơ chỉ phương $\overrightarrow{AB}=<pt(*u)>$ nên có phương trình tham số là $<ts(A,u)>$ $(t\in\mathbb{R})$.', r'The line $AB$ passes through $A<pt(*A)>$ and has a direction vector $\overrightarrow{AB}=<pt(*u)>$, so its parametric equations are $<ts(A,u)>$ $(t\in\mathbb{R})$.')
def dg3(v):
    M, m, e = [((2, 1, -3), (1, -2, 4), 6), ((-1, 3, 5), (2, 1, -3), -4), ((3, -2, 1), (4, 3, -1), 9)][v]; mm = tuple(-x for x in M)
    return mc('line-equation-space', S8, 'TH', r'Trong không gian $Oxyz$, đường thẳng đi qua điểm $M<pt(*M)>$ và vuông góc với mặt phẳng $(P)\colon<mp(*m,e)>$ có phương trình chính tắc là', r'In the space $Oxyz$, the line passing through the point $M<pt(*M)>$ and perpendicular to the plane $(P)\colon<mp(*m,e)>$ has canonical equation',
        ['$<ct(M,m)>$', '$<ct(mm,m)>$', '$<ct(m,M)>$', '$<ct(M,tuple(abs(x) for x in m))>$'],
        r'Đường thẳng vuông góc với $(P)$ nên nhận vectơ pháp tuyến $\overrightarrow{n}=<pt(*m)>$ của $(P)$ làm một vectơ chỉ phương. Vậy phương trình chính tắc của đường thẳng là $<ct(M,m)>$.', r'The line is perpendicular to $(P)$, so the normal vector $\overrightarrow{n}=<pt(*m)>$ of $(P)$ is a direction vector of the line. Hence the canonical equation of the line is $<ct(M,m)>$.')
def _cau(I, r2): return '+'.join(('(%s)^{2}' % X(c, w)) if c else w + '^{2}' for c, w in zip(I, 'xyz')) + '=%d' % r2
def dg4(v):
    I, r = [((1, -2, 3), 4), ((-3, 1, 0), 5), ((2, 4, -1), 3)][v]; e = nn(I)-r*r; g = 'x^{2}+y^{2}+z^{2}' + ''.join(('%+d' % (-2*c)).replace('+1x', '+x') + w for c, w in zip(I, 'xyz') if c) + ('%+d' % e if e else ''); J = tuple(-c for c in I)
    return mc('sphere-equation', S8b, 'TH', r'Trong không gian $Oxyz$, mặt cầu $(S)\colon<g>=0$ có tâm $I$ và bán kính $R$ là', r'In the space $Oxyz$, the sphere $(S)\colon<g>=0$ has centre $I$ and radius $R$ equal to'.replace(' equal to', ' given by'),
        ['$I<pt(*I)>$, $R=<r>$', '$I<pt(*J)>$, $R=<r>$', '$I<pt(*I)>$, $R=<r*r>$', '$I<pt(*J)>$, $R=<r*r>$'],
        r'Phương trình của $(S)$ viết lại thành $<_cau(I,r*r)>$. Vậy $(S)$ có tâm $I<pt(*I)>$ và bán kính $R=<r>$.', r'The equation of $(S)$ can be rewritten as $<_cau(I,r*r)>$. Hence $(S)$ has centre $I<pt(*I)>$ and radius $R=<r>$.')
def dg5(v):
    I, M = [((1, 2, -1), (3, 1, 1)), ((0, -3, 2), (2, 1, -2)), ((-2, 1, 4), (0, 4, -2))][v]; r2 = nn(tru(M, I)); J = tuple(-c for c in I); r = int(math.isqrt(r2))
    return mc('sphere-equation', S8b, 'TH', r'Trong không gian $Oxyz$, mặt cầu có tâm $I<pt(*I)>$ và đi qua điểm $M<pt(*M)>$ có phương trình là', r'In the space $Oxyz$, the sphere with centre $I<pt(*I)>$ passing through the point $M<pt(*M)>$ has equation',
        ['$<_cau(I,r2)>$', '$<_cau(J,r2)>$', '$<_cau(I,r)>$', '$<_cau(M,r2)>$'],
        r'Bán kính của mặt cầu là $R=IM=\sqrt{<r2>}=<r>$. Vậy phương trình mặt cầu là $<_cau(I,r2)>$.', r'The radius of the sphere is $R=IM=\sqrt{<r2>}=<r>$. Hence the equation of the sphere is $<_cau(I,r2)>$.')
def dg6(v):
    M, u, t = [((1, 2, -1), (2, -1, 3), 1), ((0, 3, 1), (1, 2, -2), 2), ((-2, 1, 4), (3, 0, -1), 1)][v]; N = tuple(a+t*b for a, b in zip(M, u)); s = [u, (N[0], N[1]+1, N[2]), (N[0]-1, N[1], N[2]+2)]
    return mc('line-equation-space', ('Nhận biết điểm thuộc đường thẳng', 'Recognising a point on a line'), 'NB', r'Trong không gian $Oxyz$, điểm nào dưới đây thuộc đường thẳng $d\colon<ts(M,u)>$?', r'In the space $Oxyz$, which point below lies on the line $d\colon<ts(M,u)>$?',
        ['$N<pt(*N)>$', '$Q<pt(*s[0])>$', '$K<pt(*s[1])>$', '$H<pt(*s[2])>$'],
        r'Với $t=<t>$, ta được $x=<N[0]>$, $y=<N[1]>$, $z=<N[2]>$. Vậy điểm $N<pt(*N)>$ thuộc đường thẳng $d$.', r'For $t=<t>$ we get $x=<N[0]>$, $y=<N[1]>$, $z=<N[2]>$. Hence the point $N<pt(*N)>$ lies on the line $d$.')
def dg7(v):
    u, w, goc = [((1, 0, 1), (0, 1, 1), 60), ((1, 1, 0), (2, 2, 0), 0), ((1, 1, 0), (1, 0, 0), 45)][v]
    if v == 1: u, w, goc = (1, 2, -1), (1, 1, 3), 90
    t = abs(dot(u, w)); cs = {60: r'\dfrac{1}{2}', 45: r'\dfrac{\sqrt{2}}{2}', 90: '0'}[goc]; o = [g for g in (30, 45, 60, 90) if g != goc]
    return mc('angle-formulas-space', ('Tính góc giữa hai đường thẳng', 'Finding the angle between two lines'), 'TH', r'Trong không gian $Oxyz$, cho hai đường thẳng $d_{1}$, $d_{2}$ có vectơ chỉ phương lần lượt là $\overrightarrow{u_{1}}=<pt(*u)>$ và $\overrightarrow{u_{2}}=<pt(*w)>$. Góc giữa $d_{1}$ và $d_{2}$ bằng', r'In the space $Oxyz$, the lines $d_{1}$, $d_{2}$ have direction vectors $\overrightarrow{u_{1}}=<pt(*u)>$ and $\overrightarrow{u_{2}}=<pt(*w)>$ respectively. The angle between $d_{1}$ and $d_{2}$ is',
        [r'$<goc>^\circ$', r'$<o[0]>^\circ$', r'$<o[1]>^\circ$', r'$<o[2]>^\circ$'],
        r'Ta có $\cos(d_{1},d_{2})=\dfrac{\left|\overrightarrow{u_{1}}\cdot\overrightarrow{u_{2}}\right|}{\left|\overrightarrow{u_{1}}\right|\cdot\left|\overrightarrow{u_{2}}\right|}=\dfrac{<t>}{\sqrt{<nn(u)>}\cdot\sqrt{<nn(w)>}}=<cs>$. Vậy góc giữa hai đường thẳng bằng $<goc>^\circ$.', r'We have $\cos(d_{1},d_{2})=\dfrac{\left|\overrightarrow{u_{1}}\cdot\overrightarrow{u_{2}}\right|}{\left|\overrightarrow{u_{1}}\right|\cdot\left|\overrightarrow{u_{2}}\right|}=\dfrac{<t>}{\sqrt{<nn(u)>}\cdot\sqrt{<nn(w)>}}=<cs>$. Hence the angle between the two lines is $<goc>^\circ$.')
C2 = [dg1, dg2, dg3, dg4, dg5, dg6, dg7]


# ---------------- 9. vectơ
def vt1(v):
    A, B = [((1, -2, 3), (4, 1, 1)), ((0, 5, -1), (2, 3, 4)), ((-3, 2, 6), (1, 0, 2))][v]; u = tru(B, A); q = tuple(x+y for x, y in zip(A, B)); w = tuple(-x for x in u); z = (u[0], -u[1], u[2])
    return mc('vector-coordinate-operations', S9, 'NB', r'Trong không gian $Oxyz$, cho hai điểm $A<pt(*A)>$ và $B<pt(*B)>$. Toạ độ của vectơ $\overrightarrow{AB}$ là', r'In the space $Oxyz$, consider two points $A<pt(*A)>$ and $B<pt(*B)>$. The coordinates of the vector $\overrightarrow{AB}$ are',
        ['$<pt(*u)>$', '$<pt(*w)>$', '$<pt(*q)>$', '$<pt(*z)>$'],
        r'Ta có $\overrightarrow{AB}=\left(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A}\right)=<pt(*u)>$.', r'We have $\overrightarrow{AB}=\left(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A}\right)=<pt(*u)>$.')
def vt2(v):
    a, b = [((2, -1, 3), (1, 4, 2)), ((3, 0, -2), (-1, 5, 4)), ((1, 6, -1), (2, -2, 3))][v]; r = dot(a, b); q = a[0]*b[0]-a[1]*b[1]+a[2]*b[2]
    return mc('vector-coordinate-operations', S9, 'NB', r'Trong không gian $Oxyz$, cho hai vectơ $\overrightarrow{a}=<pt(*a)>$ và $\overrightarrow{b}=<pt(*b)>$. Tích vô hướng $\overrightarrow{a}\cdot\overrightarrow{b}$ bằng', r'In the space $Oxyz$, consider two vectors $\overrightarrow{a}=<pt(*a)>$ and $\overrightarrow{b}=<pt(*b)>$. The dot product $\overrightarrow{a}\cdot\overrightarrow{b}$ is',
        ['$<r>$', '$<-r>$', '$<q if q not in (r,-r) else r+6>$', '$<sum(a)+sum(b)+1 if sum(a)+sum(b) in (r,-r,q) else sum(a)+sum(b)>$'],
        r'Ta có $\overrightarrow{a}\cdot\overrightarrow{b}=<a[0]>\cdot<ng(b[0])>+<ng(a[1])>\cdot<ng(b[1])>+<ng(a[2])>\cdot<ng(b[2])>=<r>$.', r'We have $\overrightarrow{a}\cdot\overrightarrow{b}=<a[0]>\cdot<ng(b[0])>+<ng(a[1])>\cdot<ng(b[1])>+<ng(a[2])>\cdot<ng(b[2])>=<r>$.')
def vt3(v):
    dinh = ['A', 'B', 'C'][v]; ba = [('B', 'D', "A'", "C'"), ('A', 'C', "B'", "D'"), ('B', 'D', "C'", "A'")][v]; p, q, r, k = ba; h = {'A': 'C', 'B': 'D', 'C': 'A'}[dinh]; o = {'A': "B'", 'B': "A'", 'C': "B'"}[dinh]; o2 = {'A': "D'", 'B': "C'", 'C': "D'"}[dinh]
    return mc('vectors-in-space', S9b, 'NB', r"Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\overrightarrow{<dinh><p>}+\overrightarrow{<dinh><q>}+\overrightarrow{<dinh><r>}$ bằng vectơ nào dưới đây?", r"Consider the parallelepiped $ABCD.A'B'C'D'$. Which vector below equals $\overrightarrow{<dinh><p>}+\overrightarrow{<dinh><q>}+\overrightarrow{<dinh><r>}$?",
        [r'$\overrightarrow{<dinh><k>}$', r'$\overrightarrow{<dinh><h>}$', r'$\overrightarrow{<dinh><o>}$', r'$\overrightarrow{<dinh><o2>}$'],
        r'Theo quy tắc hình hộp, tổng ba vectơ có chung gốc $<dinh>$ và nằm trên ba cạnh của hình hộp bằng vectơ nằm trên đường chéo xuất phát từ $<dinh>$. Vậy tổng đã cho bằng $\overrightarrow{<dinh><k>}$.', r'By the parallelepiped rule, the sum of three vectors with common origin $<dinh>$ along three edges equals the vector along the space diagonal from $<dinh>$. Hence the given sum equals $\overrightarrow{<dinh><k>}$.')
def vt4(v):
    A, B, C = [((1, 2, 0), (3, -1, 4), (2, 5, -1)), ((0, 1, 5), (4, 2, -1), (-1, 3, 2)), ((2, -3, 1), (1, 0, 4), (3, 6, -2))][v]; s = tuple(x+y+z for x, y, z in zip(A, B, C)); G = tuple(F(x, 3) for x in s)
    return mc('coordinate-system-space', S9, 'NB', r'Trong không gian $Oxyz$, cho tam giác $ABC$ với $A<pt(*A)>$, $B<pt(*B)>$, $C<pt(*C)>$. Trọng tâm $G$ của tam giác $ABC$ có toạ độ là', r'In the space $Oxyz$, consider the triangle $ABC$ with $A<pt(*A)>$, $B<pt(*B)>$, $C<pt(*C)>$. The centroid $G$ of the triangle $ABC$ has coordinates',
        ['$<pt(*G)>$', '$<pt(*s)>$', '$<pt(*[F(x,2) for x in s])>$', '$<pt(G[0],-G[1],G[2])>$'],
        r'Toạ độ của trọng tâm $G$ là trung bình cộng các toạ độ tương ứng của $A$, $B$, $C$. Vậy $G<pt(*G)>$.', r'The coordinates of the centroid $G$ are the means of the corresponding coordinates of $A$, $B$, $C$. Hence $G<pt(*G)>$.')
def vt5(v):
    x, y, z, w = ['ABCD', 'ACBD', 'ADBC'][v]
    return mc('vectors-in-space', S9b, 'TH', r'Cho tứ diện $ABCD$. Gọi $M$, $N$ lần lượt là trung điểm của $<x><y>$ và $<z><w>$. Khẳng định nào dưới đây đúng?', r'Consider the tetrahedron $ABCD$. Let $M$, $N$ be the midpoints of $<x><y>$ and $<z><w>$ respectively. Which statement below is correct?',
        [r'$\overrightarrow{MN}=\dfrac{1}{2}\left(\overrightarrow{<x><z>}+\overrightarrow{<y><w>}\right)$', r'$\overrightarrow{MN}=\overrightarrow{<x><z>}+\overrightarrow{<y><w>}$', r'$\overrightarrow{MN}=\dfrac{1}{2}\left(\overrightarrow{<x><y>}+\overrightarrow{<z><w>}\right)$', r'$\overrightarrow{MN}=\dfrac{1}{2}\left(\overrightarrow{<x><z>}-\overrightarrow{<y><w>}\right)$'],
        r'Ta có $\overrightarrow{MN}=\overrightarrow{M<x>}+\overrightarrow{<x><z>}+\overrightarrow{<z>N}$ và $\overrightarrow{MN}=\overrightarrow{M<y>}+\overrightarrow{<y><w>}+\overrightarrow{<w>N}$. Cộng hai đẳng thức và chú ý $\overrightarrow{M<x>}+\overrightarrow{M<y>}=\overrightarrow{0}$, $\overrightarrow{<z>N}+\overrightarrow{<w>N}=\overrightarrow{0}$, ta được $2\overrightarrow{MN}=\overrightarrow{<x><z>}+\overrightarrow{<y><w>}$.', r'We have $\overrightarrow{MN}=\overrightarrow{M<x>}+\overrightarrow{<x><z>}+\overrightarrow{<z>N}$ and $\overrightarrow{MN}=\overrightarrow{M<y>}+\overrightarrow{<y><w>}+\overrightarrow{<w>N}$. Adding the two equalities and noting that $\overrightarrow{M<x>}+\overrightarrow{M<y>}=\overrightarrow{0}$, $\overrightarrow{<z>N}+\overrightarrow{<w>N}=\overrightarrow{0}$, we obtain $2\overrightarrow{MN}=\overrightarrow{<x><z>}+\overrightarrow{<y><w>}$.')
def vt6(v):
    p, q, goc, tg = [("AB", "A'C'", 45, ("AC", "ABC", 'vuông cân tại $B$', 'right-angled isosceles at $B$')), ("AC", "A'D", 60, ("B'C", "AB'C", 'đều', 'equilateral')), ("AB", "CC'", 90, None)][v]
    o = [g for g in (30, 45, 60, 90, 120) if g != goc][:3]
    sv = [r"Vì $\overrightarrow{A'C'}=\overrightarrow{AC}$ nên góc giữa hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{A'C'}$ bằng góc $\widehat{BAC}=45^\circ$.", r"Vì $\overrightarrow{A'D}=\overrightarrow{B'C}$ nên góc cần tìm là góc giữa hai vectơ $\overrightarrow{AC}$ và $\overrightarrow{B'C}$. Tam giác $AB'C$ có ba cạnh là ba đường chéo của các mặt hình lập phương nên là tam giác đều. Do đó $\left(\overrightarrow{AC},\overrightarrow{B'C}\right)=\left(\overrightarrow{CA},\overrightarrow{CB'}\right)=60^\circ$.", r"Vì $CC'\perp(ABCD)$ nên $CC'\perp AB$. Vậy góc giữa hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{CC'}$ bằng $90^\circ$."][v]
    se = [r"Since $\overrightarrow{A'C'}=\overrightarrow{AC}$, the angle between the vectors $\overrightarrow{AB}$ and $\overrightarrow{A'C'}$ equals the angle $\widehat{BAC}=45^\circ$.", r"Since $\overrightarrow{A'D}=\overrightarrow{B'C}$, the required angle is the angle between the vectors $\overrightarrow{AC}$ and $\overrightarrow{B'C}$. The sides of the triangle $AB'C$ are three face diagonals of the cube, so it is equilateral. Therefore $\left(\overrightarrow{AC},\overrightarrow{B'C}\right)=\left(\overrightarrow{CA},\overrightarrow{CB'}\right)=60^\circ$.", r"Since $CC'\perp(ABCD)$, we have $CC'\perp AB$. Hence the angle between the vectors $\overrightarrow{AB}$ and $\overrightarrow{CC'}$ is $90^\circ$."][v]
    return mc('vectors-in-space', ('Xác định góc giữa hai vectơ trong không gian', 'Finding the angle between two vectors in space'), 'TH', r"Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\overrightarrow{<p>}$ và $\overrightarrow{<q>}$ bằng", r"Consider the cube $ABCD.A'B'C'D'$. The angle between the vectors $\overrightarrow{<p>}$ and $\overrightarrow{<q>}$ is",
        [r'$<goc>^\circ$', r'$<o[0]>^\circ$', r'$<o[1]>^\circ$', r'$<o[2]>^\circ$'], '<sv>', '<se>')
def vt7(v):
    a, b, k = [((1, 2, -1), (3, 0, 2), 2), ((2, -1, 4), (1, 3, -2), 3), ((0, 3, 1), (-2, 1, 5), 2)][v]; r = tuple(k*x-y for x, y in zip(a, b)); s = tuple(k*x+y for x, y in zip(a, b)); q = tuple(x-y for x, y in zip(a, b)); w = tuple(x-k*y for x, y in zip(a, b))
    return mc('vector-coordinate-operations', S9, 'NB', r'Trong không gian $Oxyz$, cho hai vectơ $\overrightarrow{a}=<pt(*a)>$ và $\overrightarrow{b}=<pt(*b)>$. Vectơ $<k>\overrightarrow{a}-\overrightarrow{b}$ có toạ độ là', r'In the space $Oxyz$, consider two vectors $\overrightarrow{a}=<pt(*a)>$ and $\overrightarrow{b}=<pt(*b)>$. The vector $<k>\overrightarrow{a}-\overrightarrow{b}$ has coordinates',
        ['$<pt(*r)>$', '$<pt(*s)>$', '$<pt(*q)>$', '$<pt(*w)>$'],
        r'Ta có $<k>\overrightarrow{a}=<pt(*[k*x for x in a])>$ nên $<k>\overrightarrow{a}-\overrightarrow{b}=<pt(*r)>$.', r'We have $<k>\overrightarrow{a}=<pt(*[k*x for x in a])>$, so $<k>\overrightarrow{a}-\overrightarrow{b}=<pt(*r)>$.')
C3 = [vt1, vt2, vt3, vt4, vt5, vt6, vt7]


# ---------------- 10. thống kê ghép nhóm
def tuphan(nh, tan, p):                                                    # phân vị theo công thức ghép nhóm
    N = sum(tan); c = F(p*N); t = 0
    for (a, b), f in zip(nh, tan):
        if t + f >= c: return a + (c-t)/F(f)*(b-a), t, f, (a, b)
        t += f
NC = [(('Thời gian (phút)', 'Time (minutes)'), ('Số học sinh', 'Number of students'), ('Thời gian đi từ nhà đến trường của $%d$ học sinh được thống kê ở bảng sau.', 'The times taken by $%d$ students to travel from home to school are given in the table below.'), ('phút', 'minutes')),
      (('Khối lượng (gam)', 'Mass (grams)'), ('Số quả', 'Number of fruits'), ('Khối lượng của $%d$ quả xoài trong một lô hàng được thống kê ở bảng sau.', 'The masses of $%d$ mangoes in a batch are given in the table below.'), ('gam', 'grams')),
      (('Quãng đường (km)', 'Distance (km)'), ('Số ngày', 'Number of days'), ('Quãng đường chạy bộ mỗi ngày của bác Nam trong $%d$ ngày được thống kê ở bảng sau.', 'The distances run each day by Mr Nam over $%d$ days are given in the table below.'), ('km', 'km')),
      (('Chiều cao (cm)', 'Height (cm)'), ('Số cây', 'Number of plants'), ('Chiều cao của $%d$ cây giống trong vườn ươm được thống kê ở bảng sau.', 'The heights of $%d$ seedlings in a nursery are given in the table below.'), ('cm', 'cm')),
      (('Số tiền (nghìn đồng)', 'Amount (thousand dong)'), ('Số khách', 'Number of customers'), ('Số tiền mua hàng của $%d$ khách tại một cửa hàng tiện lợi được thống kê ở bảng sau.', 'The amounts spent by $%d$ customers at a convenience store are given in the table below.'), ('nghìn đồng', 'thousand dong')),
      (('Tuổi thọ (giờ)', 'Lifetime (hours)'), ('Số pin', 'Number of batteries'), ('Tuổi thọ của $%d$ viên pin được thống kê ở bảng sau.', 'The lifetimes of $%d$ batteries are given in the table below.'), ('giờ', 'hours')),
      (('Nhiệt độ (°C)', 'Temperature (°C)'), ('Số ngày', 'Number of days'), ('Nhiệt độ cao nhất trong ngày tại một địa phương trong $%d$ ngày được thống kê ở bảng sau.', 'The daily maximum temperatures at a place over $%d$ days are given in the table below.'), ('°C', '°C'))]
def _nc(i, a, h, tan):
    nh = [(a+h*k, a+h*(k+1)) for k in range(len(tan))]; c = NC[i]; bv, be = bang(c[0][0], c[0][1], nh, c[1][0], c[1][1], tan); N = sum(tan)
    return nh, c[2][0] % N + '\n\n' + bv + '\n\n', c[2][1] % N + '\n\n' + be + '\n\n'
def tk1(v):
    i, a, h, tan = [(0, 5, 5, [6, 12, 10, 8, 4]), (3, 20, 10, [5, 12, 16, 9, 4]), (5, 30, 6, [3, 8, 15, 10, 4])][v]; nh, bv, be = _nc(i, a, h, tan); R = h*len(tan)
    return mc('grouped-range-iqr', S10, 'NB', '<bv>Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng', '<be>The range of this grouped data sample is',
        ['$<R>$', '$<h>$', '$<a+R>$', '$<max(tan)-min(tan)>$'], r'Khoảng biến thiên của mẫu số liệu ghép nhóm là $R=<a+R>-<a>=<R>$.', r'The range of the grouped data sample is $R=<a+R>-<a>=<R>$.')
def _qu(v, bo, p, ten, kh, W):
    pass
def tk2(v):
    i, a, h, tan = [(1, 250, 20, [6, 10, 12, 8, 4]), (4, 20, 30, [5, 20, 20, 10, 5]), (6, 24, 2, [3, 5, 10, 8, 4])][v]; nh, bv, be = _nc(i, a, h, tan); N = sum(tan); q, t, f, (c, e) = tuphan(nh, tan, F(1, 4)); q3 = tuphan(nh, tan, F(3, 4))[0]; q2 = tuphan(nh, tan, F(1, 2))[0]
    return mc('grouped-range-iqr', S10, 'TH', '<bv>Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm này bằng', '<be>The first quartile of this grouped data sample is',
        ['$<d(q,2)>$', '$<d(q2,2)>$', '$<c+h//2 if c+h//2 not in (q,q2,q3) else c+h>$', '$<d(q3,2)>$'],
        r'Cỡ mẫu $n=<N>$, $\dfrac{n}{4}=<d(N/4,2)>$. Nhóm đầu tiên có tần số tích luỹ không nhỏ hơn $<d(N/4,2)>$ là $[<c>;<e>)$ nên nhóm này chứa $Q_{1}$.'+'\n\n'+r'Vậy $Q_{1}=<c>+\dfrac{<d(N/4,2)>-<t>}{<f>}\cdot<h>=<d(q,2)>$.',
        r'The sample size is $n=<N>$, $\dfrac{n}{4}=<d(N/4,2)>$. The first class whose cumulative frequency is at least $<d(N/4,2)>$ is $[<c>;<e>)$, so this class contains $Q_{1}$.'+'\n\n'+r'Hence $Q_{1}=<c>+\dfrac{<d(N/4,2)>-<t>}{<f>}\cdot<h>=<d(q,2)>$.')
def tk3(v):
    i, a, h, tan = [(2, 2, 2, [4, 10, 16, 8, 2]), (0, 0, 10, [5, 20, 15, 10, 10]), (1, 200, 40, [5, 10, 20, 10, 5])][v]; nh, bv, be = _nc(i, a, h, tan); N = sum(tan); q1, t1, f1, g1 = tuphan(nh, tan, F(1, 4)); q3, t3, f3, g3 = tuphan(nh, tan, F(3, 4)); D = q3-q1; s = [d(x, 2) for x in (D/2, h*len(tan), q3, q1, D+h)]; o = [x for x in dict.fromkeys(s) if x != d(D, 2)][:3]
    return mc('grouped-range-iqr', S10, 'TH', '<bv>Khoảng tứ phân vị của mẫu số liệu ghép nhóm này bằng', '<be>The interquartile range of this grouped data sample is',
        ['$<d(D,2)>$', '$<o[0]>$', '$<o[1]>$', '$<o[2]>$'],
        r'Cỡ mẫu $n=<N>$. Nhóm chứa $Q_{1}$ là $[<g1[0]>;<g1[1]>)$, nhóm chứa $Q_{3}$ là $[<g3[0]>;<g3[1]>)$.'+'\n\n'+r'$Q_{1}=<g1[0]>+\dfrac{<d(N/4,2)>-<t1>}{<f1>}\cdot<h>=<d(q1,3)>$; $Q_{3}=<g3[0]>+\dfrac{<d(3*N/4,2)>-<t3>}{<f3>}\cdot<h>=<d(q3,3)>$.'+'\n\n'+r'Khoảng tứ phân vị là $\Delta_{Q}=Q_{3}-Q_{1}=<d(D,2)>$.',
        r'The sample size is $n=<N>$. The class containing $Q_{1}$ is $[<g1[0]>;<g1[1]>)$ and the class containing $Q_{3}$ is $[<g3[0]>;<g3[1]>)$.'.replace('$n=<N>$. The class', '$n=<N>$. The class')+'\n\n'+r'$Q_{1}=<g1[0]>+\dfrac{<d(N/4,2)>-<t1>}{<f1>}\cdot<h>=<d(q1,3)>$; $Q_{3}=<g3[0]>+\dfrac{<d(3*N/4,2)>-<t3>}{<f3>}\cdot<h>=<d(q3,3)>$.'+'\n\n'+r'The interquartile range is $\Delta_{Q}=Q_{3}-Q_{1}=<d(D,2)>$.')
def _lc(c): return ', '.join('$%s$' % n(x) for x in c)
def _ps(nh, tan): N = sum(tan); c = [F(a+b, 2) for a, b in nh]; m = sum(x*f for x, f in zip(c, tan))/N; return c, m, sum(f*(x-m)**2 for x, f in zip(c, tan))/N
def tk4(v):
    i, a, h, tan = [(0, 0, 10, [2, 5, 6, 5, 2]), (3, 10, 4, [1, 4, 10, 4, 1]), (2, 1, 2, [3, 6, 2, 6, 3])][v]; nh, bv, be = _nc(i, a, h, tan); c, m, s2 = _ps(nh, tan); lc = _lc(c); N = sum(tan); T = '+'.join(r'%d\cdot%s' % (f, n(x)) for f, x in zip(tan, c)); U = '+'.join(r'%d\cdot%s^{2}' % (f, ng(x-m) if x-m else '0') for f, x in zip(tan, c))
    return mc('grouped-variance-sd', S10, 'TH', '<bv>Phương sai của mẫu số liệu ghép nhóm này bằng', '<be>The variance of this grouped data sample is',
        ['$<d(s2,2)>$', '$<d(math.sqrt(s2),1)>$', '$<d(m,2)>$', '$<d(s2*2,2)>$'],
        r'Các giá trị đại diện của các nhóm lần lượt là <lc>. Số trung bình là $\overline{x}=\dfrac{<T>}{<N>}=<d(m,2)>$.'+'\n\n'+r'Phương sai là $s^{2}=\dfrac{<U>}{<N>}=<d(s2,2)>$.', r'The midpoints of the classes are <lc> respectively. The mean is $\overline{x}=\dfrac{<T>}{<N>}=<d(m,2)>$.'+'\n\n'+r'The variance is $s^{2}=\dfrac{<U>}{<N>}=<d(s2,2)>$.')
def tk5(v):
    i, a, h, tan = [(4, 0, 40, [4, 6, 6, 4]), (6, 20, 4, [5, 10, 20, 5]), (1, 100, 20, [6, 14, 20, 10])][v]; nh, bv, be = _nc(i, a, h, tan); c, m, s2 = _ps(nh, tan); lc = _lc(c); N = sum(tan); s = lt(math.sqrt(s2), 1); o = [d(lt(s2, 1), 1), d(lt(s/2, 1), 1), d(lt(m, 1), 1)]
    return mc('grouped-variance-sd', S10, 'TH', '<bv>Độ lệch chuẩn của mẫu số liệu ghép nhóm này (làm tròn kết quả đến hàng phần mười) bằng', '<be>The standard deviation of this grouped data sample (rounded to the nearest tenth) is',
        ['$<d(s,1)>$', '$<o[0]>$', '$<o[1]>$', '$<o[2]>$'],
        r'Các giá trị đại diện của các nhóm lần lượt là <lc>. Số trung bình là $\overline{x}=<d(m,2)>$ và phương sai là $s^{2}=<d(s2,2)>$.'+'\n\n'+r'Độ lệch chuẩn là $s=\sqrt{<d(s2,2)>}\approx<d(s,1)>$.', r'The midpoints of the classes are <lc> respectively. The mean is $\overline{x}=<d(m,2)>$ and the variance is $s^{2}=<d(s2,2)>$.'+'\n\n'+r'The standard deviation is $s=\sqrt{<d(s2,2)>}\approx<d(s,1)>$.')
def tk6(v):
    i, a, h, tan = [(5, 10, 10, [4, 9, 12, 5]), (0, 10, 6, [5, 15, 20, 10]), (4, 50, 20, [8, 12, 15, 5])][v]; nh, bv, be = _nc(i, a, h, tan); c, m, s2 = _ps(nh, tan); lc = _lc(c); N = sum(tan); T = '+'.join(r'%d\cdot%s' % (f, n(x)) for f, x in zip(tan, c)); lo = d(lt(m-F(h, 2), 1), 1); k = lt(m, 1); rv, re_ = ('', '') if abs(k-m) < 1e-9 else (' (làm tròn kết quả đến hàng phần mười)', ' (rounded to the nearest tenth)')
    return mc('grouped-variance-sd', S10, 'NB', '<bv>Số trung bình của mẫu số liệu ghép nhóm này<rv> bằng', '<be>The mean of this grouped data sample<re_> is',
        ['$<d(k,1)>$', '$<lo>$', '$<d(k+h/2,1)>$', '$<d(sum(c)/len(c),1) if abs(sum(c)/len(c)-m)>.06 else d(k+1.5,1)>$'.replace('>.06', '.__gt__(.06)')],
        r'Các giá trị đại diện của các nhóm lần lượt là <lc>. Số trung bình là $\overline{x}=\dfrac{<T>}{<N>}<"=" if abs(k-m)==0 else r"\approx"><d(k,1)>$.', r'The midpoints of the classes are <lc> respectively. The mean is $\overline{x}=\dfrac{<T>}{<N>}<"=" if abs(k-m)==0 else r"\approx"><d(k,1)>$.')
def tk7(v):
    i, a, h, tan = [(2, 3, 1, [5, 12, 18, 10, 5]), (1, 300, 25, [8, 12, 16, 10, 4]), (3, 40, 8, [6, 10, 16, 20, 8])][v]; nh, bv, be = _nc(i, a, h, tan); N = sum(tan); q, t, f, (c, e) = tuphan(nh, tan, F(3, 4)); k = lt(q, 2); rv, re_ = ('', '') if abs(k-q) < 1e-9 else (' (làm tròn kết quả đến hàng phần trăm)', ' (rounded to the nearest hundredth)'); q1, q2 = (lt(tuphan(nh, tan, F(x, 4))[0], 2) for x in (1, 2))
    return mc('grouped-range-iqr', S10, 'TH', '<bv>Tứ phân vị thứ ba của mẫu số liệu ghép nhóm này<rv> bằng', '<be>The third quartile of this grouped data sample<re_> is',
        ['$<d(k,2)>$', '$<d(q2,2)>$', '$<d(q1,2)>$', '$<e if e!=k else c>$'],
        r'Cỡ mẫu $n=<N>$, $\dfrac{3n}{4}=<d(3*N/4,2)>$. Nhóm chứa $Q_{3}$ là $[<c>;<e>)$.'+'\n\n'+r'Vậy $Q_{3}=<c>+\dfrac{<d(3*N/4,2)>-<t>}{<f>}\cdot<h>\approx<d(k,2)>$.'.replace(r'\approx', '<"=" if abs(k-q).__lt__(1e-9) else r"\\approx">'), r'The sample size is $n=<N>$, $\dfrac{3n}{4}=<d(3*N/4,2)>$. The class containing $Q_{3}$ is $[<c>;<e>)$.'+'\n\n'+r'Hence $Q_{3}=<c>+\dfrac{<d(3*N/4,2)>-<t>}{<f>}\cdot<h>\approx<d(k,2)>$.'.replace(r'\approx', '<"=" if abs(k-q).__lt__(1e-9) else r"\\approx">'))
C4 = [tk1, tk2, tk3, tk4, tk5, tk6, tk7]


# ---------------- 11. mũ, lôgarit
def ml1(v):
    a, b, k = [(2, 1, 3), (3, -2, 2), (5, 4, 1)][v]; x0 = a**k-b
    return mc('review-trig-exp-log-sequences', S11, 'NB', r'Nghiệm của phương trình $\log_{<a>}(<P([1,b])>)=<k>$ là', r'The solution of the equation $\log_{<a>}(<P([1,b])>)=<k>$ is',
        ['$x=<x0>$', '$x=<a**k+b>$', '$x=<a*k-b if a*k-b!=x0 else a*k+b+1>$', '$x=<k**a-b if k**a-b not in (x0,a*k-b,a**k+b) else x0+3>$'],
        r'Ta có $\log_{<a>}(<P([1,b])>)=<k>\Leftrightarrow <P([1,b])>=<a>^{<k>}=<a**k>\Leftrightarrow x=<x0>$.', r'We have $\log_{<a>}(<P([1,b])>)=<k>\Leftrightarrow <P([1,b])>=<a>^{<k>}=<a**k>\Leftrightarrow x=<x0>$.')
def ml2(v):
    a, p, q, k = [(3, 2, -1, 3), (2, 1, 3, 5), (5, 3, -4, 2)][v]; x0 = F(k-q, p)
    return mc('review-trig-exp-log-sequences', S11, 'NB', r'Nghiệm của phương trình $<a>^{<P([p,q])>}=<a**k>$ là', r'The solution of the equation $<a>^{<P([p,q])>}=<a**k>$ is',
        ['$x=<x0>$', '$x=<F(k+q,p) if F(k+q,p)!=x0 else x0+2>$', '$x=<F(a**k-q,p)>$', '$x=<x0+1>$'],
        r'Ta có $<a>^{<P([p,q])>}=<a**k>\Leftrightarrow <a>^{<P([p,q])>}=<a>^{<k>}\Leftrightarrow <P([p,q])>=<k>\Leftrightarrow x=<x0>$.', r'We have $<a>^{<P([p,q])>}=<a**k>\Leftrightarrow <a>^{<P([p,q])>}=<a>^{<k>}\Leftrightarrow <P([p,q])>=<k>\Leftrightarrow x=<x0>$.')
def ml3(v):
    m, k = [(2, 3), (3, 2), (5, 1)][v]; A = r'\left(\dfrac{1}{%d}\right)' % m; b = 1; x0 = -k-b
    return mc('review-trig-exp-log-sequences', S11, 'TH', r'Tập nghiệm của bất phương trình $<A>^{x+1}\gt<m**k>$ là', r'The solution set of the inequality $<A>^{x+1}\gt<m**k>$ is',
        [r'$(-\infty;<x0>)$', r'$(<x0>;+\infty)$', r'$(-\infty;<k-1>)$', r'$(<k-1>;+\infty)$'],
        r'Ta có $<m**k>=<A>^{-<k>}$ và $0\lt\dfrac{1}{<m>}\lt1$ nên $<A>^{x+1}\gt<m**k>\Leftrightarrow x+1\lt-<k>\Leftrightarrow x\lt<x0>$. Vậy tập nghiệm là $(-\infty;<x0>)$.', r'We have $<m**k>=<A>^{-<k>}$ and $0\lt\dfrac{1}{<m>}\lt1$, so $<A>^{x+1}\gt<m**k>\Leftrightarrow x+1\lt-<k>\Leftrightarrow x\lt<x0>$. Hence the solution set is $(-\infty;<x0>)$.')
def ml4(v):
    a, b, k = [(2, 3, 4), (3, -1, 2), (5, 2, 1)][v]; x0 = a**k-b
    return mc('review-trig-exp-log-sequences', S11, 'TH', r'Tập nghiệm của bất phương trình $\log_{<a>}(<P([1,b])>)\le<k>$ là', r'The solution set of the inequality $\log_{<a>}(<P([1,b])>)\le<k>$ is',
        ['$(<-b>;<x0>]$', r'$(-\infty;<x0>]$', '$[<-b>;<x0>]$', r'$[<x0>;+\infty)$'],
        r'Điều kiện: $x\gt<-b>$.'+'\n\n'+r'Vì $<a>\gt1$ nên bất phương trình tương đương với $<P([1,b])>\le<a>^{<k>}=<a**k>$, tức là $x\le<x0>$. Kết hợp với điều kiện, tập nghiệm là $(<-b>;<x0>]$.', r'Condition: $x\gt<-b>$.'+'\n\n'+r'Since $<a>\gt1$, the inequality is equivalent to $<P([1,b])>\le<a>^{<k>}=<a**k>$, that is, $x\le<x0>$. Combining this with the condition, the solution set is $(<-b>;<x0>]$.')
def ml5(v):
    a, p, q = [(2, 3, 5), (3, 2, 4), (5, 4, 3)][v]
    return mc('review-trig-exp-log-sequences', ('Biến đổi biểu thức lôgarit', 'Transforming logarithmic expressions'), 'NB', r'Với $a$, $b$ là các số thực dương tuỳ ý, $\log_{<a>}\left(<a**2>a^{<p>}b^{<q>}\right)$ bằng', r'For arbitrary positive real numbers $a$, $b$, the expression $\log_{<a>}\left(<a**2>a^{<p>}b^{<q>}\right)$ equals',
        [r'$2+<p>\log_{<a>}a+<q>\log_{<a>}b$', r'$<a**2>+<p>\log_{<a>}a+<q>\log_{<a>}b$', r'$2+<q>\log_{<a>}a+<p>\log_{<a>}b$', r'$2\cdot<p>\log_{<a>}a\cdot<q>\log_{<a>}b$'],
        r'Ta có $\log_{<a>}\left(<a**2>a^{<p>}b^{<q>}\right)=\log_{<a>}<a**2>+\log_{<a>}a^{<p>}+\log_{<a>}b^{<q>}=2+<p>\log_{<a>}a+<q>\log_{<a>}b$.', r'We have $\log_{<a>}\left(<a**2>a^{<p>}b^{<q>}\right)=\log_{<a>}<a**2>+\log_{<a>}a^{<p>}+\log_{<a>}b^{<q>}=2+<p>\log_{<a>}a+<q>\log_{<a>}b$.')
def ml6(v):
    a, p, q = [(3, 1, 4), (7, -2, 2), (2, -1, 5)][v]; f = P([1, -(p+q), p*q]) if p*q else P([1, -(p+q), 0])
    return mc('review-trig-exp-log-sequences', ('Tìm tập xác định của hàm số lôgarit', 'Finding the domain of a logarithmic function'), 'TH', r'Tập xác định của hàm số $y=\log_{<a>}\left(<P([-1,p+q,-p*q])>\right)$ là', r'The domain of the function $y=\log_{<a>}\left(<P([-1,p+q,-p*q])>\right)$ is',
        ['$(<p>;<q>)$', '$[<p>;<q>]$', r'$(-\infty;<p>)\cup(<q>;+\infty)$', r'$(0;+\infty)$'],
        r'Hàm số xác định khi $<P([-1,p+q,-p*q])>\gt0\Leftrightarrow<p>\lt x\lt<q>$. Vậy tập xác định của hàm số là $(<p>;<q>)$.', r'The function is defined when $<P([-1,p+q,-p*q])>\gt0\Leftrightarrow<p>\lt x\lt<q>$. Hence the domain of the function is $(<p>;<q>)$.')
def ml7(v):
    a, k, b = [(2, 3, 1), (3, 2, -2), (4, 2, 3)][v]; x0 = k-b
    return mc('review-trig-exp-log-sequences', S11, 'TH', r'Tập nghiệm của bất phương trình $<a>^{<P([1,b])>}\ge<a**k>$ là', r'The solution set of the inequality $<a>^{<P([1,b])>}\ge<a**k>$ is',
        [r'$[<x0>;+\infty)$', r'$(<x0>;+\infty)$', r'$(-\infty;<x0>]$', r'$[<k+b if k+b!=x0 else k+b+1>;+\infty)$'],
        r'Vì $<a>\gt1$ nên $<a>^{<P([1,b])>}\ge<a>^{<k>}\Leftrightarrow <P([1,b])>\ge<k>\Leftrightarrow x\ge<x0>$. Vậy tập nghiệm là $[<x0>;+\infty)$.', r'Since $<a>\gt1$, we have $<a>^{<P([1,b])>}\ge<a>^{<k>}\Leftrightarrow <P([1,b])>\ge<k>\Leftrightarrow x\ge<x0>$. Hence the solution set is $[<x0>;+\infty)$.')
C5 = [ml1, ml2, ml3, ml4, ml5, ml6, ml7]


# ---------------- 12. cấp số, lượng giác, hình học không gian, xác suất
def kh1(v):
    a, r, m = [(3, 4, 10), (-5, 3, 12), (20, -3, 9)][v]; u = a+(m-1)*r
    return mc('review-trig-exp-log-sequences', ('Tìm số hạng của cấp số cộng', 'Finding a term of an arithmetic sequence'), 'NB', r'Cho cấp số cộng $(u_{n})$ có số hạng đầu $u_{1}=<a>$ và công sai $d=<r>$. Số hạng $u_{<m>}$ bằng', r'An arithmetic sequence $(u_{n})$ has first term $u_{1}=<a>$ and common difference $d=<r>$. The term $u_{<m>}$ equals',
        ['$<u>$', '$<u+r>$', '$<u-r>$', '$<a*m+r if a*m+r not in (u,u+r,u-r) else u+2*r>$'],
        r'Ta có $u_{<m>}=u_{1}+<m-1>d=<a>+<m-1>\cdot<ng(r)>=<u>$.', r'We have $u_{<m>}=u_{1}+<m-1>d=<a>+<m-1>\cdot<ng(r)>=<u>$.')
def kh2(v):
    p, q, i, j = [(6, 48, 2, 5), (5, 40, 1, 4), (12, 108, 3, 5)][v]; k = j-i; r = round((q/p)**(1/k)); neg = k % 2 == 0
    if neg: vi, en = r'Cho cấp số nhân $(u_{n})$ có các số hạng đều dương, $u_{<i>}=<p>$ và $u_{<j>}=<q>$. Công bội $q$ của cấp số nhân bằng', r'A geometric sequence $(u_{n})$ has all terms positive, $u_{<i>}=<p>$ and $u_{<j>}=<q>$. The common ratio $q$ of the sequence equals'
    else: vi, en = r'Cho cấp số nhân $(u_{n})$ có $u_{<i>}=<p>$ và $u_{<j>}=<q>$. Công bội $q$ của cấp số nhân bằng', r'A geometric sequence $(u_{n})$ has $u_{<i>}=<p>$ and $u_{<j>}=<q>$. The common ratio $q$ of the sequence equals'
    return mc('review-trig-exp-log-sequences', ('Tìm công bội của cấp số nhân', 'Finding the common ratio of a geometric sequence'), 'TH', vi, en,
        ['$<r>$', '$<q//p>$', '$<F(q-p,k)>$', '$<F(1,r)>$'],
        r'Ta có $u_{<j>}=u_{<i>}\cdot q^{<k>}$ nên $q^{<k>}=\dfrac{<q>}{<p>}=<q//p>$. Vậy $q=<r>$.', r'We have $u_{<j>}=u_{<i>}\cdot q^{<k>}$, so $q^{<k>}=\dfrac{<q>}{<p>}=<q//p>$. Hence $q=<r>$.')
def kh3(v):
    ham, gt, ng_, sai = [(r'\sin', r'\dfrac{1}{2}', (r'x=\dfrac{\pi}{6}+k2\pi', r'x=\dfrac{5\pi}{6}+k2\pi'), [(r'x=\dfrac{\pi}{6}+k2\pi', r'x=-\dfrac{\pi}{6}+k2\pi'), (r'x=\dfrac{\pi}{3}+k2\pi', r'x=\dfrac{2\pi}{3}+k2\pi'), (r'x=\dfrac{\pi}{6}+k\pi', r'x=\dfrac{5\pi}{6}+k\pi')]),
        (r'\cos', r'\dfrac{\sqrt{2}}{2}', (r'x=\dfrac{\pi}{4}+k2\pi', r'x=-\dfrac{\pi}{4}+k2\pi'), [(r'x=\dfrac{\pi}{4}+k2\pi', r'x=\dfrac{3\pi}{4}+k2\pi'), (r'x=\dfrac{\pi}{4}+k\pi', r'x=-\dfrac{\pi}{4}+k\pi'), (r'x=\dfrac{\pi}{3}+k2\pi', r'x=-\dfrac{\pi}{3}+k2\pi')]),
        (r'\sin', r'\dfrac{\sqrt{3}}{2}', (r'x=\dfrac{\pi}{3}+k2\pi', r'x=\dfrac{2\pi}{3}+k2\pi'), [(r'x=\dfrac{\pi}{3}+k2\pi', r'x=-\dfrac{\pi}{3}+k2\pi'), (r'x=\dfrac{\pi}{6}+k2\pi', r'x=\dfrac{5\pi}{6}+k2\pi'), (r'x=\dfrac{\pi}{3}+k\pi', r'x=\dfrac{2\pi}{3}+k\pi')])][v]
    g = lambda t: (r'$%s$ hoặc $%s$ $(k\in\mathbb{Z})$' % t, r'$%s$ or $%s$ $(k\in\mathbb{Z})$' % t); al = ng_[0].split('=')[1].split('+')[0]
    return mc('review-trig-exp-log-sequences', ('Giải phương trình lượng giác cơ bản', 'Solving basic trigonometric equations'), 'NB', r'Nghiệm của phương trình $<ham> x=<gt>$ là', r'The solutions of the equation $<ham> x=<gt>$ are',
        [g(ng_), g(sai[0]), g(sai[1]), g(sai[2])],
        r'Vì $<gt>=<ham><al>$ nên phương trình tương đương với $<ng_[0]>$ hoặc $<ng_[1]>$ $(k\in\mathbb{Z})$.', r'Since $<gt>=<ham><al>$, the equation is equivalent to $<ng_[0]>$ or $<ng_[1]>$ $(k\in\mathbb{Z})$.')
def kh4(v):
    day, dv, de, dg, ph, sai, ly, le = [
        ('ABC', 'tam giác vuông tại $B$', 'a triangle right-angled at $B$', 'BC', 'SAB', ['SAC', 'SBC', 'ABC'], r'$BC\perp AB$ (vì tam giác $ABC$ vuông tại $B$) và $BC\perp SA$ (vì $SA\perp(ABC)$)', r'$BC\perp AB$ (since the triangle $ABC$ is right-angled at $B$) and $BC\perp SA$ (since $SA\perp(ABC)$)'),
        ('ABCD', 'hình vuông', 'a square', 'BD', 'SAC', ['SAB', 'SAD', 'SCD'], r'$BD\perp AC$ (hai đường chéo của hình vuông) và $BD\perp SA$ (vì $SA\perp(ABCD)$)', r'$BD\perp AC$ (the diagonals of a square) and $BD\perp SA$ (since $SA\perp(ABCD)$)'),
        ('ABCD', 'hình chữ nhật', 'a rectangle', 'CD', 'SAD', ['SAB', 'SBC', 'SAC'], r'$CD\perp AD$ (vì $ABCD$ là hình chữ nhật) và $CD\perp SA$ (vì $SA\perp(ABCD)$)', r'$CD\perp AD$ (since $ABCD$ is a rectangle) and $CD\perp SA$ (since $SA\perp(ABCD)$)')][v]
    return mc('review-space-geometry', ('Nhận biết đường thẳng vuông góc với mặt phẳng', 'Recognising a line perpendicular to a plane'), 'NB', r'Cho hình chóp $S.<day>$ có đáy $<day>$ là <dv> và $SA\perp(<day>)$. Đường thẳng $<dg>$ vuông góc với mặt phẳng nào dưới đây?', r'The pyramid $S.<day>$ has base $<day>$, which is <de>, and $SA\perp(<day>)$. To which plane below is the line $<dg>$ perpendicular?'.replace(', which is <de>, and', ' in the shape of <de> and'),
        ['$(<ph>)$', '$(<sai[0]>)$', '$(<sai[1]>)$', '$(<sai[2]>)$'],
        r'Ta có <ly>. Vậy $<dg>\perp(<ph>)$.', r'We have <le>. Hence $<dg>\perp(<ph>)$.')
def kh5(v):
    p, q = [(F(3, 10), F(2, 5)), (F(1, 4), F(1, 2)), (F(6, 25), F(3, 5))][v]; r = p/q; D_ = lambda x: d(x, 3); o = [p*q, q-p, p+q]
    return mc('conditional-probability-intro', ('Tính xác suất có điều kiện', 'Finding a conditional probability'), 'NB', r'Cho hai biến cố $A$ và $B$ có $P(B)=<D_(q)>$ và $P(AB)=<D_(p)>$. Xác suất có điều kiện $P(A\mid B)$ bằng', r'Two events $A$ and $B$ satisfy $P(B)=<D_(q)>$ and $P(AB)=<D_(p)>$. The conditional probability $P(A\mid B)$ equals',
        ['$<D_(r)>$', '$<D_(o[0])>$', '$<D_(o[1])>$', '$<D_(o[2])>$'],
        r'Ta có $P(A\mid B)=\dfrac{P(AB)}{P(B)}=\dfrac{<D_(p)>}{<D_(q)>}=<D_(r)>$.', r'We have $P(A\mid B)=\dfrac{P(AB)}{P(B)}=\dfrac{<D_(p)>}{<D_(q)>}=<D_(r)>$.')
def kh6(v):
    a, h = [(3, 4), (2, 6), (6, 5)][v]; V_ = F(a*a*h, 3); o = [a*a*h, F(a*a*h, 6) if a*a*h % 3 else F(a*a*h, 6), F(4*a*h, 3)]
    return mc('review-space-geometry', ('Tính thể tích khối chóp', 'Finding the volume of a pyramid'), 'NB', r'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $<a>$, $SA\perp(ABCD)$ và $SA=<h>$. Thể tích khối chóp $S.ABCD$ bằng', r'The pyramid $S.ABCD$ has as its base the square $ABCD$ of side $<a>$, with $SA\perp(ABCD)$ and $SA=<h>$. The volume of the pyramid $S.ABCD$ is',
        ['$<V_>$', '$<o[0]>$', '$<o[1]>$', '$<o[2] if o[2] not in (V_,o[0],o[1]) else V_+5>$'],
        r'Ta có $V=\dfrac{1}{3}\cdot S_{ABCD}\cdot SA=\dfrac{1}{3}\cdot<a>^{2}\cdot<h>=<V_>$.', r'We have $V=\dfrac{1}{3}\cdot S_{ABCD}\cdot SA=\dfrac{1}{3}\cdot<a>^{2}\cdot<h>=<V_>$.')
def kh7(v):
    pA, pBA, pBnA = [(.4, .7, .5), (.3, .9, .2), (.6, .25, .75)][v]; r = pA*pBA+(1-pA)*pBnA; o = [pA*pBA, pBA+pBnA if pBA+pBnA < 1 else (pBA+pBnA)/2, (1-pA)*pBnA]
    return mc('total-probability-bayes', ('Áp dụng công thức xác suất toàn phần', 'Applying the law of total probability'), 'TH', r'Cho hai biến cố $A$ và $B$ có $P(A)=<pA>$, $P(B\mid A)=<pBA>$ và $P(B\mid\overline{A})=<pBnA>$. Xác suất $P(B)$ bằng', r'Two events $A$ and $B$ satisfy $P(A)=<pA>$, $P(B\mid A)=<pBA>$ and $P(B\mid\overline{A})=<pBnA>$. The probability $P(B)$ equals',
        ['$<d(r)>$', '$<d(o[0])>$', '$<d(o[1]) if d(o[1]) not in (d(r),d(o[0])) else d(r+.1)>$', '$<d(o[2])>$'],
        r'Theo công thức xác suất toàn phần, $P(B)=P(A)\cdot P(B\mid A)+P(\overline{A})\cdot P(B\mid\overline{A})=<pA>\cdot<pBA>+<d(1-pA)>\cdot<pBnA>=<d(r)>$.', r'By the law of total probability, $P(B)=P(A)\cdot P(B\mid A)+P(\overline{A})\cdot P(B\mid\overline{A})=<pA>\cdot<pBA>+<d(1-pA)>\cdot<pBnA>=<d(r)>$.')
C6 = [kh1, kh2, kh3, kh4, kh5, kh6, kh7]
