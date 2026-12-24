"""Phần I, câu 1–6: nguyên hàm, tích phân, diện tích – thể tích, tiệm cận, đơn điệu – cực trị, giá trị lớn nhất – nhận dạng đồ thị."""
from khung import *
S1 = ('Tìm nguyên hàm của hàm số', 'Finding antiderivatives of functions')
S2 = ('Tính tích phân', 'Evaluating definite integrals')
S3 = ('Ứng dụng hình học của tích phân', 'Geometric applications of integrals')
S4 = ('Tìm tiệm cận của đồ thị hàm số', 'Finding asymptotes of graphs')
S5 = ('Đọc tính đơn điệu và cực trị của hàm số', 'Reading monotonicity and extrema of functions')
S6 = ('Tìm giá trị lớn nhất, giá trị nhỏ nhất của hàm số', 'Finding maximum and minimum values of functions')
S6b = ('Nhận dạng đồ thị hàm số', 'Recognising graphs of functions')


# ---------------- 1. nguyên hàm
def nh1(v):
    a, b = [(4, 3), (6, 2), (8, 5)][v]; h = a // 2
    return mc('antiderivatives', S1, 'NB', r'Họ nguyên hàm của hàm số $f(x)=<a>x+<b>\cos x$ là', r'The family of antiderivatives of the function $f(x)=<a>x+<b>\cos x$ is',
        [r'$<h>x^{2}+<b>\sin x+C$', r'$<h>x^{2}-<b>\sin x+C$', r'$<a>x^{2}+<b>\sin x+C$', r'$<a>-<b>\sin x+C$'],
        r'Ta có $\displaystyle\int\left(<a>x+<b>\cos x\right)dx=<h>x^{2}+<b>\sin x+C$.', r'We have $\displaystyle\int\left(<a>x+<b>\cos x\right)dx=<h>x^{2}+<b>\sin x+C$.')
def nh2(v):
    a, b = [(5, 3), (2, 5), (7, 1)][v]; t = P([a]) ; k = P([b + 1, 0]) ; m = '%sx^{%d}' % ('' if b + 1 == 1 else b + 1, b)
    return mc('antiderivatives', S1, 'NB', r'Hàm số $F(x)=<a>e^{x}+x^{<b+1>}$ là một nguyên hàm của hàm số nào dưới đây?', r'The function $F(x)=<a>e^{x}+x^{<b+1>}$ is an antiderivative of which function below?',
        [r'$f(x)=<a>e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$', r'$f(x)=<a>e^{x}+\dfrac{x^{<b+2>}}{<b+2>}$', r'$f(x)=e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$', r'$f(x)=<a>e^{x}+<"x" if b==1 else "x^{%d}"%b>$'],
        r'Ta có $F^{\prime}(x)=<a>e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$. Do đó $F(x)$ là một nguyên hàm của hàm số $f(x)=<a>e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$.',
        r'We have $F^{\prime}(x)=<a>e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$. Therefore $F(x)$ is an antiderivative of the function $f(x)=<a>e^{x}+<b+1><"x" if b==1 else "x^{%d}"%b>$.')
def nh3(v):
    a, b = [(3, 2), (5, 4), (2, 6)][v]
    return mc('antiderivatives', S1, 'NB', r'Trên khoảng $(0;+\infty)$, họ nguyên hàm của hàm số $f(x)=\dfrac{<a>}{x}-<b>x$ là', r'On the interval $(0;+\infty)$, the family of antiderivatives of the function $f(x)=\dfrac{<a>}{x}-<b>x$ is',
        [r'$<a>\ln x-<hs(b//2)>x^{2}+C$', r'$-\dfrac{<a>}{x^{2}}-<b>+C$', r'$<a>\ln x-<b>x^{2}+C$', r'$\ln x-<hs(b//2)>x^{2}+C$'],
        r'Trên khoảng $(0;+\infty)$, ta có $\displaystyle\int\left(\dfrac{<a>}{x}-<b>x\right)dx=<a>\ln x-<hs(b//2)>x^{2}+C$.', r'On the interval $(0;+\infty)$, we have $\displaystyle\int\left(\dfrac{<a>}{x}-<b>x\right)dx=<a>\ln x-<hs(b//2)>x^{2}+C$.')
def nh4(v):
    a, k = [(3, 2), (5, 4), (7, 3)][v]
    return mc('antiderivatives', S1, 'NB', r'Họ nguyên hàm của hàm số $f(x)=<a>^{x}+<k>$ là', r'The family of antiderivatives of the function $f(x)=<a>^{x}+<k>$ is',
        [r'$\dfrac{<a>^{x}}{\ln<a>}+<k>x+C$', r'$<a>^{x}\ln<a>+<k>x+C$', r'$\dfrac{<a>^{x+1}}{x+1}+<k>x+C$', r'$\dfrac{<a>^{x}}{\ln<a>}+C$'],
        r'Áp dụng công thức $\displaystyle\int a^{x}dx=\dfrac{a^{x}}{\ln a}+C$ với $a=<a>$, ta được $\displaystyle\int\left(<a>^{x}+<k>\right)dx=\dfrac{<a>^{x}}{\ln<a>}+<k>x+C$.',
        r'Using the formula $\displaystyle\int a^{x}dx=\dfrac{a^{x}}{\ln a}+C$ with $a=<a>$, we obtain $\displaystyle\int\left(<a>^{x}+<k>\right)dx=\dfrac{<a>^{x}}{\ln<a>}+<k>x+C$.')
def nh5(v):
    a, b, c = [(3, -4, 5), (6, 2, -1), (3, 8, 2)][v]; f = P([a, b, 0]); p = P([a//3, F(b, 2) if b % 2 else b//2, 0, 0]); q = P([a//3, b//2, 0, c])
    return mc('antiderivatives', S1, 'TH', r'Cho $F(x)$ là một nguyên hàm của hàm số $f(x)=<f>$ và $F(0)=<c>$. Khẳng định nào dưới đây đúng?', r'Let $F(x)$ be an antiderivative of the function $f(x)=<f>$ with $F(0)=<c>$. Which statement below is correct?',
        [r'$F(x)=<q>$', r'$F(x)=<P([a//3,b//2,0,-c])>$', r'$F(x)=<P([a,b,0,c])>$', r'$F(x)=<P([2*a,b+c])>$'],
        r'Ta có $F(x)=\displaystyle\int\left(<f>\right)dx=<p>+C$. Vì $F(0)=<c>$ nên $C=<c>$. Vậy $F(x)=<q>$.', r'We have $F(x)=\displaystyle\int\left(<f>\right)dx=<p>+C$. Since $F(0)=<c>$, we get $C=<c>$. Hence $F(x)=<q>$.')
def nh6(v):
    a, b, g, G, sai = [(2, 3, r'\cos', r'\tan x', r'\cot x'), (4, 5, r'\sin', r'\cot x', r'\tan x'), (6, 1, r'\cos', r'\tan x', r'\cot x')][v]; s = '+' if g == r'\cos' else '-'; t = '-' if s == '+' else '+'; A = n(a//2) if a > 2 else ''; B = '' if b == 1 else n(b)
    return mc('antiderivatives', S1, 'NB', r'Họ nguyên hàm của hàm số $f(x)=<a>x+\dfrac{<b>}{<g>^{2}x}$ là', r'The family of antiderivatives of the function $f(x)=<a>x+\dfrac{<b>}{<g>^{2}x}$ is',
        [r'$<A>x^{2}<s><B><G>+C$', r'$<A>x^{2}<t><B><G>+C$', r'$<A>x^{2}<s><B><sai>+C$', r'$<a>x^{2}<s><B><G>+C$'],
        r'Ta có $\displaystyle\int\dfrac{1}{<g>^{2}x}dx=<"" if s=="+" else "-"><G>+C$ nên $\displaystyle\int\left(<a>x+\dfrac{<b>}{<g>^{2}x}\right)dx=<A>x^{2}<s><B><G>+C$.',
        r'We have $\displaystyle\int\dfrac{1}{<g>^{2}x}dx=<"" if s=="+" else "-"><G>+C$, so $\displaystyle\int\left(<a>x+\dfrac{<b>}{<g>^{2}x}\right)dx=<A>x^{2}<s><B><G>+C$.')
def nh7(v):
    a, m = [(4, 3), (6, 2), (2, 5)][v]; A = n(a//2) if a > 2 else ''
    return mc('antiderivatives', S1, 'TH', r'Cho $\displaystyle\int f(x)dx=<m>\sin x+C$. Khi đó $\displaystyle\int\left[f(x)+<a>x\right]dx$ bằng', r'It is given that $\displaystyle\int f(x)dx=<m>\sin x+C$. The integral $\displaystyle\int\left[f(x)+<a>x\right]dx$ is equal to',
        [r'$<m>\sin x+<A>x^{2}+C$', r'$<m>\cos x+<A>x^{2}+C$', r'$<m>\sin x+<a>x^{2}+C$', r'$<m>\sin x+<a>+C$'],
        r'Ta có $\displaystyle\int\left[f(x)+<a>x\right]dx=\int f(x)dx+\int <a>x\,dx=<m>\sin x+<A>x^{2}+C$.', r'We have $\displaystyle\int\left[f(x)+<a>x\right]dx=\int f(x)dx+\int <a>x\,dx=<m>\sin x+<A>x^{2}+C$.')
C1 = [nh1, nh2, nh3, nh4, nh5, nh6, nh7]


# ---------------- 2. tích phân
def tp1(v):
    a, b, p, q, i, j = [(0, 2, 3, 2, 5, -4), (1, 3, 2, 5, 7, 2), (-1, 4, 4, 3, 2, -3)][v]; r = p*i - q*j
    return mc('definite-integrals', S2, 'NB', r'Cho $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$ và $\displaystyle\int_{<a>}^{<b>}g(x)dx=<j>$. Khi đó $\displaystyle\int_{<a>}^{<b>}\left[<p>f(x)-<q>g(x)\right]dx$ bằng', r'It is given that $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$ and $\displaystyle\int_{<a>}^{<b>}g(x)dx=<j>$. The integral $\displaystyle\int_{<a>}^{<b>}\left[<p>f(x)-<q>g(x)\right]dx$ is equal to',
        ['$<r>$', '$<p*i+q*j>$', '$<i-j>$', '$<q*i-p*j if q*i-p*j not in (r,p*i+q*j,i-j) else r+1>$'],
        r'Ta có $\displaystyle\int_{<a>}^{<b>}\left[<p>f(x)-<q>g(x)\right]dx=<p>\int_{<a>}^{<b>}f(x)dx-<q>\int_{<a>}^{<b>}g(x)dx=<p>\cdot<i>-<q>\cdot<ng(j)>=<r>$.', r'We have $\displaystyle\int_{<a>}^{<b>}\left[<p>f(x)-<q>g(x)\right]dx=<p>\int_{<a>}^{<b>}f(x)dx-<q>\int_{<a>}^{<b>}g(x)dx=<p>\cdot<i>-<q>\cdot<ng(j)>=<r>$.')
def tp2(v):
    a, b, A, B = [(1, 3, 4, -2), (0, 5, -3, 6), (2, 7, 8, 11)][v]
    return mc('definite-integrals', S2, 'NB', r'Cho $F(x)$ là một nguyên hàm của hàm số $f(x)$ trên đoạn $[<a>;<b>]$. Biết $F(<a>)=<A>$ và $F(<b>)=<B>$. Giá trị của $\displaystyle\int_{<a>}^{<b>}f(x)dx$ bằng', r'Let $F(x)$ be an antiderivative of the function $f(x)$ on the closed interval $[<a>;<b>]$. It is given that $F(<a>)=<A>$ and $F(<b>)=<B>$. The value of $\displaystyle\int_{<a>}^{<b>}f(x)dx$ is',
        ['$<B-A>$', '$<A-B>$', '$<A+B>$', '$<A*B>$'],
        r'Theo định nghĩa tích phân, $\displaystyle\int_{<a>}^{<b>}f(x)dx=F(<b>)-F(<a>)=<B>-<ng(A)>=<B-A>$.', r'By the definition of the definite integral, $\displaystyle\int_{<a>}^{<b>}f(x)dx=F(<b>)-F(<a>)=<B>-<ng(A)>=<B-A>$.')
def tp3(v):
    a, k = [(1, 2), (2, 4), (3, 6)][v]; h = k//2*a*a
    f = lambda m: r'e^{%s}%s' % (a, '' if m == 0 else '%+d' % m) if a > 1 else 'e%s' % ('' if m == 0 else '%+d' % m)
    return mc('definite-integrals', S2, 'TH', r'Tích phân $\displaystyle\int_{0}^{<a>}\left(e^{x}+<k>x\right)dx$ bằng', r'The integral $\displaystyle\int_{0}^{<a>}\left(e^{x}+<k>x\right)dx$ is equal to',
        ['$<f(h-1)>$', '$<f(h)>$', '$<f(h+1)>$', '$<f(k*a-1) if k*a!=h and k*a!=h+1 and k*a-1!=h+1 else f(h+2)>$'],
        r'Ta có $\displaystyle\int_{0}^{<a>}\left(e^{x}+<k>x\right)dx=\left.\left(e^{x}+<hs(k//2)>x^{2}\right)\right|_{0}^{<a>}=\left(<f(h)>\right)-1=<f(h-1)>$.', r'We have $\displaystyle\int_{0}^{<a>}\left(e^{x}+<k>x\right)dx=\left.\left(e^{x}+<hs(k//2)>x^{2}\right)\right|_{0}^{<a>}=\left(<f(h)>\right)-1=<f(h-1)>$.')
def tp4(v):
    a, b, c, i, j = [(0, 2, 5, 3, 10), (-1, 1, 4, 6, -2), (1, 4, 6, -5, 4)][v]
    return mc('definite-integrals', S2, 'NB', r'Cho hàm số $f(x)$ liên tục trên $\mathbb{R}$. Biết $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$ và $\displaystyle\int_{<a>}^{<c>}f(x)dx=<j>$. Giá trị của $\displaystyle\int_{<b>}^{<c>}f(x)dx$ bằng', r'Let $f(x)$ be a function continuous on $\mathbb{R}$. It is given that $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$ and $\displaystyle\int_{<a>}^{<c>}f(x)dx=<j>$. The value of $\displaystyle\int_{<b>}^{<c>}f(x)dx$ is',
        ['$<j-i>$', '$<i-j>$', '$<i+j>$', '$<i*j>$'],
        r'Ta có $\displaystyle\int_{<a>}^{<c>}f(x)dx=\int_{<a>}^{<b>}f(x)dx+\int_{<b>}^{<c>}f(x)dx$ nên $\displaystyle\int_{<b>}^{<c>}f(x)dx=<j>-<ng(i)>=<j-i>$.', r'We have $\displaystyle\int_{<a>}^{<c>}f(x)dx=\int_{<a>}^{<b>}f(x)dx+\int_{<b>}^{<c>}f(x)dx$, so $\displaystyle\int_{<b>}^{<c>}f(x)dx=<j>-<ng(i)>=<j-i>$.')
def tp5(v):
    a, b, k, i = [(1, 3, 2, 5), (0, 4, 4, -7), (2, 5, 6, 3)][v]; t = k//2*(b*b-a*a); r = i - t
    return mc('definite-integrals', S2, 'TH', r'Cho $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$. Khi đó $\displaystyle\int_{<a>}^{<b>}\left[f(x)-<k>x\right]dx$ bằng', r'It is given that $\displaystyle\int_{<a>}^{<b>}f(x)dx=<i>$. The integral $\displaystyle\int_{<a>}^{<b>}\left[f(x)-<k>x\right]dx$ is equal to',
        ['$<r>$', '$<i+t>$', '$<i-k*(b-a)>$', '$<i-2*t>$'],
        r'Ta có $\displaystyle\int_{<a>}^{<b>}<k>x\,dx=\left.<hs(k//2)>x^{2}\right|_{<a>}^{<b>}=<t>$. Vậy $\displaystyle\int_{<a>}^{<b>}\left[f(x)-<k>x\right]dx=<i>-<t>=<r>$.', r'We have $\displaystyle\int_{<a>}^{<b>}<k>x\,dx=\left.<hs(k//2)>x^{2}\right|_{<a>}^{<b>}=<t>$. Hence $\displaystyle\int_{<a>}^{<b>}\left[f(x)-<k>x\right]dx=<i>-<t>=<r>$.')
def tp6(v):
    a, k = [(3, 4), (5, 2), (2, 6)][v]; h = '' if k//2 == 1 else n(k//2)
    return mc('definite-integrals', S2, 'TH', r'Tích phân $\displaystyle\int_{0}^{\frac{\pi}{2}}\left(<a>\cos x+<k>\right)dx$ bằng', r'The integral $\displaystyle\int_{0}^{\frac{\pi}{2}}\left(<a>\cos x+<k>\right)dx$ is equal to',
        [r'$<a>+<h>\pi$', r'$-<a>+<h>\pi$', r'$<a>+<k>\pi$', r'$<h>\pi$'],
        r'Ta có $\displaystyle\int_{0}^{\frac{\pi}{2}}\left(<a>\cos x+<k>\right)dx=\left.\left(<a>\sin x+<k>x\right)\right|_{0}^{\frac{\pi}{2}}=<a>+<h>\pi$.', r'We have $\displaystyle\int_{0}^{\frac{\pi}{2}}\left(<a>\cos x+<k>\right)dx=\left.\left(<a>\sin x+<k>x\right)\right|_{0}^{\frac{\pi}{2}}=<a>+<h>\pi$.')
def tp7(v):
    a, m = [(3, 2), (4, 3), (2, 5)][v]
    return mc('definite-integrals', S2, 'NB', r'Tích phân $\displaystyle\int_{1}^{<m>}\dfrac{<a>}{x}dx$ bằng', r'The integral $\displaystyle\int_{1}^{<m>}\dfrac{<a>}{x}dx$ is equal to',
        [r'$<a>\ln<m>$', r'$\ln<m>$', r'$-<a>\ln<m>$', r'$\dfrac{<a>}{<m>}$'],
        r'Ta có $\displaystyle\int_{1}^{<m>}\dfrac{<a>}{x}dx=\left.<a>\ln x\right|_{1}^{<m>}=<a>\ln<m>-<a>\ln1=<a>\ln<m>$.', r'We have $\displaystyle\int_{1}^{<m>}\dfrac{<a>}{x}dx=\left.<a>\ln x\right|_{1}^{<m>}=<a>\ln<m>-<a>\ln1=<a>\ln<m>$.')
C2 = [tp1, tp2, tp3, tp4, tp5, tp6, tp7]


# ---------------- 3. diện tích, thể tích
def dt1(v):
    a, b = [(0, 3), (1, 4), (-1, 2)][v]
    return mc('integral-applications', S3, 'NB', r'Diện tích hình phẳng giới hạn bởi đồ thị hai hàm số $y=f(x)$, $y=g(x)$ liên tục trên đoạn $[<a>;<b>]$ và hai đường thẳng $x=<a>$, $x=<b>$ được tính theo công thức nào dưới đây?', r'The area of the region bounded by the graphs of two functions $y=f(x)$, $y=g(x)$ continuous on the closed interval $[<a>;<b>]$ and the two lines $x=<a>$, $x=<b>$ is given by which formula below?',
        [r'$S=\displaystyle\int_{<a>}^{<b>}\left|f(x)-g(x)\right|dx$', r'$S=\displaystyle\int_{<a>}^{<b>}\left[f(x)-g(x)\right]dx$', r'$S=\pi\displaystyle\int_{<a>}^{<b>}\left|f(x)-g(x)\right|dx$', r'$S=\left|\displaystyle\int_{<a>}^{<b>}\left[f(x)+g(x)\right]dx\right|$'],
        r'Theo công thức tính diện tích hình phẳng giới hạn bởi hai đồ thị, ta có $S=\displaystyle\int_{<a>}^{<b>}\left|f(x)-g(x)\right|dx$.', r'By the formula for the area between two graphs, we have $S=\displaystyle\int_{<a>}^{<b>}\left|f(x)-g(x)\right|dx$.')
def dt2(v):
    k, a, b = [(1, 1, 3), (2, 0, 3), (4, 1, 2)][v]; I = F(b**3-a**3, 3) + k*(b-a)
    return mc('integral-applications', S3, 'TH', r'Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y=x^{2}+<k>$, trục $Ox$ và hai đường thẳng $x=<a>$, $x=<b>$ bằng', r'The area of the region bounded by the graph of the function $y=x^{2}+<k>$, the $Ox$ axis and the two lines $x=<a>$, $x=<b>$ is',
        ['$<I>$', r'$<I>\pi$', '$<F(b**3-a**3,3)>$', '$<I+k>$'],
        r'Vì $x^{2}+<k>>0$ với mọi $x$ nên $S=\displaystyle\int_{<a>}^{<b>}\left(x^{2}+<k>\right)dx=\left.\left(\dfrac{x^{3}}{3}+<P([k,0])>\right)\right|_{<a>}^{<b>}=<I>$.'.replace('<k>>0', '<k>\\gt 0'), r'Since $x^{2}+<k>\gt 0$ for every $x$, we have $S=\displaystyle\int_{<a>}^{<b>}\left(x^{2}+<k>\right)dx=\left.\left(\dfrac{x^{3}}{3}+<P([k,0])>\right)\right|_{<a>}^{<b>}=<I>$.')
def dt3(v):
    a, k = [(2, 1), (1, 3), (3, 1)][v]; I = F(a**5, 5) + F(2*k*a**3, 3) + k*k*a
    return mc('integral-applications', S3, 'TH', r'Cho hình phẳng giới hạn bởi đồ thị hàm số $y=x^{2}+<k>$, trục $Ox$ và hai đường thẳng $x=0$, $x=<a>$. Quay hình phẳng này quanh trục $Ox$, ta được khối tròn xoay có thể tích bằng', r'Consider the region bounded by the graph of the function $y=x^{2}+<k>$, the $Ox$ axis and the two lines $x=0$, $x=<a>$. Rotating this region about the $Ox$ axis gives a solid of revolution whose volume is',
        [r'$\dfrac{<I.numerator>\pi}{<I.denominator>}$', r'$\dfrac{<I.numerator>}{<I.denominator>}$', r'$<F(a**3,3)+k*a if (F(a**3,3)+k*a).denominator==1 else n(F(a**3,3)+k*a)>\pi$', r'$\dfrac{<2*I.numerator>\pi}{<I.denominator>}$'],
        r'Thể tích của khối tròn xoay là $V=\pi\displaystyle\int_{0}^{<a>}\left(x^{2}+<k>\right)^{2}dx=\pi\int_{0}^{<a>}\left(x^{4}+<2*k>x^{2}+<k*k>\right)dx=\dfrac{<I.numerator>\pi}{<I.denominator>}$.', r'The volume of the solid of revolution is $V=\pi\displaystyle\int_{0}^{<a>}\left(x^{2}+<k>\right)^{2}dx=\pi\int_{0}^{<a>}\left(x^{4}+<2*k>x^{2}+<k*k>\right)dx=\dfrac{<I.numerator>\pi}{<I.denominator>}$.')
def dt4(v):
    a, b = [(3, 1), (4, 1), (6, 2)][v]; w = a-b; nx = 'x^{2}' if w == 2 else r'\dfrac{%dx^{2}}{2}' % w if w % 2 else '%dx^{2}' % (w//2); I = F(w**3, 6)
    return mc('integral-applications', S3, 'TH', r'Diện tích hình phẳng giới hạn bởi parabol $y=<a>x-x^{2}$ và đường thẳng $y=<P([b,0])>$ bằng', r'The area of the region bounded by the parabola $y=<a>x-x^{2}$ and the line $y=<P([b,0])>$ is',
        ['$<I>$', r'$<I>\pi$', '$<F(w**3,3)>$', '$<F(a**3,6)>$'],
        r'Phương trình hoành độ giao điểm: $<a>x-x^{2}=<P([b,0])>\Leftrightarrow x=0$ hoặc $x=<w>$.'+'\n\n'+r'Trên đoạn $[0;<w>]$ ta có $<a>x-x^{2}\ge<P([b,0])>$ nên $S=\displaystyle\int_{0}^{<w>}\left(<w>x-x^{2}\right)dx=\left.\left(<nx>-\dfrac{x^{3}}{3}\right)\right|_{0}^{<w>}=<I>$.',
        r'The equation for the x-coordinates of the intersection points is $<a>x-x^{2}=<P([b,0])>\Leftrightarrow x=0$ or $x=<w>$.'.replace('points is', 'points:')+'\n\n'+r'On the closed interval $[0;<w>]$ we have $<a>x-x^{2}\ge<P([b,0])>$, so $S=\displaystyle\int_{0}^{<w>}\left(<w>x-x^{2}\right)dx=\left.\left(<nx>-\dfrac{x^{3}}{3}\right)\right|_{0}^{<w>}=<I>$.')
def dt5(v):
    a, k, c = [(3, 2, 1), (2, 3, 5), (4, 3, 2)][v]; I = k*a**3//3*3//3 if (k*a**3) % 3 == 0 else F(k*a**3, 3); T = I + c*a
    return mc('integral-applications', S3, 'TH', r'Một vật thể nằm giữa hai mặt phẳng $x=0$ và $x=<a>$. Cắt vật thể bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$ $(0\le x\le<a>)$, ta được mặt cắt có diện tích $S(x)=<k>x^{2}+<c>$. Thể tích của vật thể bằng', r'A solid lies between the two planes $x=0$ and $x=<a>$. Cutting the solid by the plane perpendicular to the $Ox$ axis at the point with x-coordinate $x$ $(0\le x\le<a>)$ gives a cross-section of area $S(x)=<k>x^{2}+<c>$. The volume of the solid is',
        ['$<T>$', r'$<T>\pi$', '$<k*a*a+c>$', '$<I>$' if v != 9 else ''],
        r'Thể tích của vật thể là $V=\displaystyle\int_{0}^{<a>}S(x)dx=\int_{0}^{<a>}\left(<k>x^{2}+<c>\right)dx=\left.\left(<"\\dfrac{%d%s}{3}"%(k,"x^{3}") if k%3 else P([k//3,0,0,0])>+<P([c,0])>\right)\right|_{0}^{<a>}=<T>$.', r'The volume of the solid is $V=\displaystyle\int_{0}^{<a>}S(x)dx=\int_{0}^{<a>}\left(<k>x^{2}+<c>\right)dx=\left.\left(<"\\dfrac{%d%s}{3}"%(k,"x^{3}") if k%3 else P([k//3,0,0,0])>+<P([c,0])>\right)\right|_{0}^{<a>}=<T>$.')
def dt6(v):
    a, m, r1, r2 = [(0, 'x^{2}-4', -2, 2), (0, 'x^{2}-9', -3, 3), (0, 'x^{2}-1', -1, 1)][v]; I = F(4*r2**3, 3)
    return mc('integral-applications', S3, 'TH', r'Diện tích hình phẳng giới hạn bởi parabol $y=<m>$ và trục $Ox$ bằng', r'The area of the region bounded by the parabola $y=<m>$ and the $Ox$ axis is',
        ['$<I>$', '$<-I>$', r'$<I>\pi$', '$<I/2>$'],
        r'Ta có $<m>=0\Leftrightarrow x=\pm<r2>$ và $<m>\le0$ với mọi $x\in[<r1>;<r2>]$.'+'\n\n'+r'Diện tích hình phẳng là $S=\displaystyle\int_{<r1>}^{<r2>}\left(<r2*r2>-x^{2}\right)dx=\left.\left(<P([r2*r2,0])>-\dfrac{x^{3}}{3}\right)\right|_{<r1>}^{<r2>}=<I>$.', r'We have $<m>=0\Leftrightarrow x=\pm<r2>$ and $<m>\le0$ for every $x\in[<r1>;<r2>]$.'+'\n\n'+r'The area of the region is $S=\displaystyle\int_{<r1>}^{<r2>}\left(<r2*r2>-x^{2}\right)dx=\left.\left(<P([r2*r2,0])>-\dfrac{x^{3}}{3}\right)\right|_{<r1>}^{<r2>}=<I>$.')
def dt7(v):
    a, b, c = [(2, 1, 4), (3, 2, 2), (4, 0, 3)][v]; I = F(a*c*c, 2) + b*c
    f = P([a, b])
    return mc('integral-applications', S3, 'TH', r'Cho hình phẳng giới hạn bởi đồ thị hàm số $y=\sqrt{<f>}$, trục $Ox$ và hai đường thẳng $x=0$, $x=<c>$. Quay hình phẳng này quanh trục $Ox$, ta được khối tròn xoay có thể tích bằng', r'Consider the region bounded by the graph of the function $y=\sqrt{<f>}$, the $Ox$ axis and the two lines $x=0$, $x=<c>$. Rotating this region about the $Ox$ axis gives a solid of revolution whose volume is',
        [r'$<I>\pi$', '$<I>$', r'$<I+c>\pi$', r'$<2*I>\pi$'],
        r'Thể tích của khối tròn xoay là $V=\pi\displaystyle\int_{0}^{<c>}\left(\sqrt{<f>}\right)^{2}dx=\pi\int_{0}^{<c>}\left(<f>\right)dx=<I>\pi$.', r'The volume of the solid of revolution is $V=\pi\displaystyle\int_{0}^{<c>}\left(\sqrt{<f>}\right)^{2}dx=\pi\int_{0}^{<c>}\left(<f>\right)dx=<I>\pi$.')
C3 = [dt1, dt2, dt3, dt4, dt5, dt6, dt7]


# ---------------- 4. tiệm cận
def tc1(v):
    a, b, c, e = [(2, 1, 1, -3), (3, -5, 1, 2), (-1, 4, 1, -1)][v]; r = F(-e, c)
    return mc('asymptotes', S4, 'NB', r'Tiệm cận đứng của đồ thị hàm số $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ là đường thẳng có phương trình', r'The vertical asymptote of the graph of the function $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ is the line with equation',
        ['$x=<r>$', '$x=<-r>$', '$x=<a if a not in (r,-r) else a+5>$', '$y=<a>$'],
        r'Tử số tại $x=<r>$ bằng $<a*r+b>$ và khác $0$ nên $\lim\limits_{x\to<ng(r)>^{+}}|y|=+\infty$. Vậy tiệm cận đứng của đồ thị hàm số là đường thẳng $x=<r>$.', r'The numerator at $x=<r>$ equals $<a*r+b>$, which is not $0$, so $\lim\limits_{x\to<ng(r)>^{+}}|y|=+\infty$. Hence the vertical asymptote of the graph is the line $x=<r>$.'.replace(', which is not $0$, so', ' and is not $0$, so'))
def tc2(v):
    a, b, c, e = [(3, 2, 1, -1), (4, -1, 2, 3), (-6, 5, 3, 1)][v]; r = F(a, c)
    return mc('asymptotes', S4, 'NB', r'Tiệm cận ngang của đồ thị hàm số $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ là đường thẳng có phương trình', r'The horizontal asymptote of the graph of the function $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ is the line with equation',
        ['$y=<r>$', '$y=<-r>$', '$x=<F(-e,c)>$', '$y=<b>$' if b not in (r, -r) else '$y=<b+3>$'],
        r'Ta có $\lim\limits_{x\to+\infty}\dfrac{<P([a,b])>}{<P([c,e])>}=<r>$ và $\lim\limits_{x\to-\infty}\dfrac{<P([a,b])>}{<P([c,e])>}=<r>$. Vậy tiệm cận ngang của đồ thị hàm số là đường thẳng $y=<r>$.', r'We have $\lim\limits_{x\to+\infty}\dfrac{<P([a,b])>}{<P([c,e])>}=<r>$ and $\lim\limits_{x\to-\infty}\dfrac{<P([a,b])>}{<P([c,e])>}=<r>$. Hence the horizontal asymptote of the graph is the line $y=<r>$.')
def tc3(v):
    a, b, h, r = [(1, 2, 1, 3), (2, -1, -2, 5), (1, -3, 2, 4)][v]; N = P([a, b - a*h, r - b*h]); g = P([a, b]); m = P([1, -h])
    return mc('asymptotes', S4, 'TH', r'Tiệm cận xiên của đồ thị hàm số $y=\dfrac{<N>}{<m>}$ là đường thẳng có phương trình', r'The oblique asymptote of the graph of the function $y=\dfrac{<N>}{<m>}$ is the line with equation',
        ['$y=<g>$', '$y=<P([a,-b])>$', '$y=<P([a,b-a*h if b-a*h not in (b,-b) else b+4])>$', '$x=<h>$'],
        r'Thực hiện phép chia, ta được $y=<g>+\dfrac{<r>}{<m>}$. Vì $\lim\limits_{x\to+\infty}\left[y-(<g>)\right]=\lim\limits_{x\to+\infty}\dfrac{<r>}{<m>}=0$ nên tiệm cận xiên của đồ thị hàm số là đường thẳng $y=<g>$.', r'Dividing, we obtain $y=<g>+\dfrac{<r>}{<m>}$. Since $\lim\limits_{x\to+\infty}\left[y-(<g>)\right]=\lim\limits_{x\to+\infty}\dfrac{<r>}{<m>}=0$, the oblique asymptote of the graph is the line $y=<g>$.')
def tc4(v):
    a, b = [(2, -1), (-3, 4), (5, 1)][v]
    return mc('asymptotes', S4, 'NB', r'Cho hàm số $y=f(x)$ có $\lim\limits_{x\to+\infty}f(x)=<a>$ và $\lim\limits_{x\to<ng(b)>^{-}}f(x)=-\infty$. Khẳng định nào dưới đây về đồ thị hàm số $y=f(x)$ đúng?', r'The function $y=f(x)$ satisfies $\lim\limits_{x\to+\infty}f(x)=<a>$ and $\lim\limits_{x\to<ng(b)>^{-}}f(x)=-\infty$. Which statement below about the graph of $y=f(x)$ is correct?'.replace('graph of $', 'graph of the function $'),
        [('Đường thẳng $y=<a>$ là tiệm cận ngang và đường thẳng $x=<b>$ là tiệm cận đứng.', 'The line $y=<a>$ is a horizontal asymptote and the line $x=<b>$ is a vertical asymptote.'), ('Đường thẳng $x=<a>$ là tiệm cận đứng và đường thẳng $y=<b>$ là tiệm cận ngang.', 'The line $x=<a>$ is a vertical asymptote and the line $y=<b>$ is a horizontal asymptote.'), ('Đường thẳng $y=<a>$ là tiệm cận ngang và đồ thị không có tiệm cận đứng.', 'The line $y=<a>$ is a horizontal asymptote and the graph has no vertical asymptote.'), ('Đường thẳng $x=<b>$ là tiệm cận đứng và đồ thị không có tiệm cận ngang.', 'The line $x=<b>$ is a vertical asymptote and the graph has no horizontal asymptote.')],
        r'Vì $\lim\limits_{x\to+\infty}f(x)=<a>$ nên đường thẳng $y=<a>$ là tiệm cận ngang. Vì $\lim\limits_{x\to<ng(b)>^{-}}f(x)=-\infty$ nên đường thẳng $x=<b>$ là tiệm cận đứng.', r'Since $\lim\limits_{x\to+\infty}f(x)=<a>$, the line $y=<a>$ is a horizontal asymptote. Since $\lim\limits_{x\to<ng(b)>^{-}}f(x)=-\infty$, the line $x=<b>$ is a vertical asymptote.')
def tc5(v):
    a, b, c, e = [(3, 1, 1, -2), (2, 7, 1, 3), (-4, 3, 2, -2)][v]; x0, y0 = F(-e, c), F(a, c)
    return mc('asymptotes', ('Tìm tâm đối xứng của đồ thị hàm phân thức', 'Finding the centre of symmetry of a rational function graph'), 'TH', r'Tâm đối xứng của đồ thị hàm số $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ có toạ độ là', r'The centre of symmetry of the graph of the function $y=\dfrac{<P([a,b])>}{<P([c,e])>}$ has coordinates',
        ['$<pt(x0,y0)>$', '$<pt(-x0,y0)>$', '$<pt(y0,x0)>$', '$<pt(x0,-y0)>$'],
        r'Đồ thị hàm số có tiệm cận đứng $x=<x0>$ và tiệm cận ngang $y=<y0>$. Tâm đối xứng của đồ thị là giao điểm của hai đường tiệm cận, tức là điểm $<pt(x0,y0)>$.', r'The graph has the vertical asymptote $x=<x0>$ and the horizontal asymptote $y=<y0>$. The centre of symmetry of the graph is the intersection of the two asymptotes, that is, the point $<pt(x0,y0)>$.')
def tc6(v):
    a, b, c = [(2, 1, 3), (1, 3, -2), (3, 2, -1)][v]; g = P([a, -b])
    return mc('asymptotes', S4, 'NB', r'Tiệm cận xiên của đồ thị hàm số $y=<g><dau(c)>\dfrac{<abs(c)>}{x+<b+a>}$ là đường thẳng có phương trình', r'The oblique asymptote of the graph of the function $y=<g><dau(c)>\dfrac{<abs(c)>}{x+<b+a>}$ is the line with equation',
        ['$y=<g>$', '$y=<P([a,b])>$', '$y=<P([1,b+a])>$', '$x=<-(a+b)>$'],
        r'Ta có $\lim\limits_{x\to+\infty}\left[y-(<g>)\right]=\lim\limits_{x\to+\infty}\dfrac{<c>}{x+<b+a>}=0$. Vậy tiệm cận xiên của đồ thị hàm số là đường thẳng $y=<g>$.', r'We have $\lim\limits_{x\to+\infty}\left[y-(<g>)\right]=\lim\limits_{x\to+\infty}\dfrac{<c>}{x+<b+a>}=0$. Hence the oblique asymptote of the graph is the line $y=<g>$.')
def tc7(v):
    a, b, L, R = [(1, 3, '2', '−∞'), (-2, 1, '4', '+∞'), (2, -1, '5', '+∞')][v]
    h = bbt(['−∞', so(a), '+∞'], ['−', '||', '−'] , [(so(b), 1), (('−∞', 0), ('+∞', 1)), (L, 0)], 'Bảng biến thiên của hàm số không xác định tại x = %s, có giới hạn %s khi x → −∞ và %s khi x → +∞' % (so(a), so(b), L), '')
    return mc('asymptotes', S4, 'TH', 'Cho hàm số $y=f(x)$ có bảng biến thiên như sau.\n\n<h>\n\nTổng số tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là', 'The function $y=f(x)$ has the variation table below.\n\n<h>\n\nThe total number of vertical and horizontal asymptotes of its graph is'.replace('its graph', 'the graph of this function'),
        ['$3$', '$2$', '$1$', '$4$'],
        r'Từ bảng biến thiên, $\lim\limits_{x\to-\infty}f(x)=<b>$ và $\lim\limits_{x\to+\infty}f(x)=<L>$ nên đồ thị có hai tiệm cận ngang $y=<b>$, $y=<L>$. Ngoài ra $\lim\limits_{x\to<ng(a)>^{+}}f(x)=+\infty$ nên đồ thị có tiệm cận đứng $x=<a>$. Vậy tổng số tiệm cận là $3$.', r'From the variation table, $\lim\limits_{x\to-\infty}f(x)=<b>$ and $\lim\limits_{x\to+\infty}f(x)=<L>$, so the graph has two horizontal asymptotes $y=<b>$, $y=<L>$. In addition $\lim\limits_{x\to<ng(a)>^{+}}f(x)=+\infty$, so the graph has the vertical asymptote $x=<a>$. Hence the total number of asymptotes is $3$.')
C4 = [tc1, tc2, tc3, tc4, tc5, tc6, tc7]


# ---------------- 5. đơn điệu, cực trị
def _bac3(a, x1, x2, c):
    """f = a(x^3/3-(x1+x2)x^2/2+x1x2 x)+c"""
    return lambda x: a*(x**3/3-(x1+x2)*x*x/2+x1*x2*x)+c
def ct1(v):
    a, x1, x2, c = [(1.5, 0, 2, 1), (-1.5, -1, 1, 1), (.75, -2, 2, 0)][v]; f = _bac3(a, x1, x2, c); y1, y2 = f(x1), f(x2); up = a > 0
    h = dothi([(f, -3.85, 3.85 if v == 2 else 4.5)], -4.3 if v == 2 else -2.8, 4.7 if v == 2 else 3.6, min(y1, y2)-1.6, max(y1, y2)+1.6, u=[44, 44, 30][v], ux=44, danh=[(x1, y1), (x2, y2)], tick_x=[(x,) if (f(x) >= 0 or x == 0) else (x, 1) for x in (x1, x2) if x], tick_y=[(y,) if (x >= 0 and x != 0) else (y, 1) for x, y in ((x1, y1), (x2, y2)) if y], vi='Đồ thị hàm số bậc ba có hai điểm cực trị (%s; %s) và (%s; %s)' % tuple(so(z) for z in (x1, y1, x2, y2)))
    cd = (x1, y1) if up else (x2, y2)
    return mc('monotonicity-extrema', S5, 'NB', 'Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình vẽ.\n\n<h>\n\nGiá trị cực đại của hàm số đã cho bằng', 'The cubic function $y=f(x)$ has the graph shown in the figure.\n\n<h>\n\nThe local maximum value of this function is',
        ['$<d(cd[1])>$', '$<d(min(y1,y2))>$', '$<cd[0] if cd[0] not in (y1,y2) else x1+x2+5>$', '$<d(max(y1,y2)+2)>$'],
        r'Đồ thị hàm số có điểm cực đại là $(<cd[0]>;<d(cd[1])>)$ nên giá trị cực đại của hàm số bằng $<d(cd[1])>$.', r'The graph has the local maximum point $(<cd[0]>;<d(cd[1])>)$, so the local maximum value of the function is $<d(cd[1])>$.')
def ct2(v):
    x1, x2, y1, y2 = [(-1, 3, 5, -2), (-2, 1, 4, -3), (0, 4, 6, 1)][v]
    h = bbt(['−∞', so(x1), so(x2), '+∞'], ['+', '0', '−', '0', '+'], [('−∞', 0), (so(y1), 1), (so(y2), 0), ('+∞', 1)], 'Bảng biến thiên của hàm số có điểm cực đại x = %s, giá trị cực đại %s, điểm cực tiểu x = %s, giá trị cực tiểu %s' % tuple(so(z) for z in (x1, y1, x2, y2)), '')
    return mc('monotonicity-extrema', S5, 'NB', 'Cho hàm số $y=f(x)$ có bảng biến thiên như sau.\n\n<h>\n\nHàm số đã cho nghịch biến trên khoảng nào dưới đây?', 'The function $y=f(x)$ has the variation table below.\n\n<h>\n\nOn which interval below is this function decreasing?',
        ['$(<x1>;<x2>)$', '$(<y2>;<y1>)$', r'$(-\infty;<x1>)$', r'$(<x2>;+\infty)$'],
        r'Từ bảng biến thiên, $f^{\prime}(x)<0$ khi $<x1>\lt x\lt<x2>$. Vậy hàm số nghịch biến trên khoảng $(<x1>;<x2>)$.'.replace('(x)<0', r'(x)\lt0'), r'From the variation table, $f^{\prime}(x)\lt0$ when $<x1>\lt x\lt<x2>$. Hence the function is decreasing on the interval $(<x1>;<x2>)$.')
def ct3(v):
    a, b = [(2, 3), (1, 4), (3, 1)][v]
    return mc('monotonicity-extrema', S5, 'TH', r'Cho hàm số $y=f(x)$ có đạo hàm $f^{\prime}(x)=x\left(x-<a>\right)\left(x+<b>\right)^{2}$ với mọi $x\in\mathbb{R}$. Số điểm cực trị của hàm số đã cho là', r'The function $y=f(x)$ has the derivative $f^{\prime}(x)=x\left(x-<a>\right)\left(x+<b>\right)^{2}$ for every $x\in\mathbb{R}$. The number of extreme points of this function is',
        ['$2$', '$3$', '$1$', '$4$'],
        r'Ta có $f^{\prime}(x)=0\Leftrightarrow x=0$, $x=<a>$ hoặc $x=-<b>$. Đạo hàm đổi dấu khi $x$ đi qua $0$ và $<a>$ nhưng không đổi dấu khi $x$ đi qua $-<b>$. Vậy hàm số có $2$ điểm cực trị.', r'We have $f^{\prime}(x)=0\Leftrightarrow x=0$, $x=<a>$ or $x=-<b>$. The derivative changes sign as $x$ passes through $0$ and $<a>$ but does not change sign as $x$ passes through $-<b>$. Hence the function has $2$ extreme points.')
def ct4(v):
    x1, x2, y1, y2, m = [(-2, 1, 3, -1, 2), (0, 2, 4, 0, 5), (-1, 2, 6, -3, -3)][v]; so_n = 3 if y2 < m < y1 else 2 if m in (y1, y2) else 1
    h = bbt(['−∞', so(x1), so(x2), '+∞'], ['+', '0', '−', '0', '+'], [('−∞', 0), (so(y1), 1), (so(y2), 0), ('+∞', 1)], 'Bảng biến thiên của hàm số có giá trị cực đại %s tại x = %s và giá trị cực tiểu %s tại x = %s' % tuple(so(z) for z in (y1, x1, y2, x2)), '')
    ss = [('nằm giữa giá trị cực tiểu và giá trị cực đại', 'lies between the local minimum value and the local maximum value') if so_n == 3 else ('bằng giá trị cực tiểu', 'equals the local minimum value') if m == y2 else ('lớn hơn giá trị cực đại', 'is greater than the local maximum value')][0]; s0, s1 = ss
    return mc('monotonicity-extrema', ('Đếm nghiệm của phương trình từ bảng biến thiên', 'Counting solutions of an equation from a variation table'), 'TH', 'Cho hàm số $y=f(x)$ có bảng biến thiên như sau.\n\n<h>\n\nSố nghiệm thực của phương trình $f(x)=<m>$ là', 'The function $y=f(x)$ has the variation table below.\n\n<h>\n\nThe number of real solutions of the equation $f(x)=<m>$ is',
        ['$<so_n>$'] + ['$%d$' % k for k in (0, 1, 2, 3) if k != so_n][:3],
        r'Số nghiệm của phương trình $f(x)=<m>$ bằng số giao điểm của đồ thị hàm số $y=f(x)$ và đường thẳng $y=<m>$. Giá trị $<m>$ <s0> nên phương trình có $<so_n>$ nghiệm.', r'The number of solutions of the equation $f(x)=<m>$ equals the number of intersection points of the graph of the function $y=f(x)$ and the line $y=<m>$. The value $<m>$ <s1>, so the equation has $<so_n>$ solution<"" if so_n==1 else "s">.')
def ct5(v):
    a, x1, x2 = [(1, -1, 2), (1, 1, 3), (-1, -2, 1)][v]; f = lambda x: a*(x-x1)*(x-x2)*.8; m = f((x1+x2)/2)
    h = dothi([(f, -5, 6)], x1-1.6, x2+1.7, min(m, 0)-1.1 if a > 0 else -2.6, 2.6 if a > 0 else m+1.1, u=44, tick_x=[(x1, 1) if a < 0 else (x1,), (x2, 1) if a < 0 else (x2,)], vi='Đồ thị của đạo hàm là parabol cắt trục hoành tại x = %s và x = %s' % (so(x1), so(x2)))
    kq = (x1 if a > 0 else x2)
    return mc('monotonicity-extrema', S5, 'TH', 'Cho hàm số $y=f(x)$ có đạo hàm trên $\\mathbb{R}$ và đồ thị của hàm số $y=f^{\\prime}(x)$ là parabol trong hình vẽ.\n\n<h>\n\nHàm số $y=f(x)$ đạt cực đại tại điểm', 'The function $y=f(x)$ is differentiable on $\\mathbb{R}$ and the graph of the function $y=f^{\\prime}(x)$ is the parabola in the figure.\n\n<h>\n\nThe function $y=f(x)$ has a local maximum at',
        ['$x=<kq>$', '$x=<x1+x2-kq>$', '$x=<F(x1+x2,2)>$', '$x=0$'],
        r'Đạo hàm $f^{\prime}(x)$ đổi dấu từ dương sang âm khi $x$ đi qua $<kq>$ nên hàm số đạt cực đại tại $x=<kq>$.', r'The derivative $f^{\prime}(x)$ changes from positive to negative as $x$ passes through $<kq>$, so the function has a local maximum at $x=<kq>$.')
def ct6(v):
    x1, x2, c = [(0, 2, 5), (-1, 3, 2), (-3, 1, -4)][v]; f = P([2, -3*(x1+x2), 6*x1*x2, c]) if (x1+x2) % 2 else P([1, -3*(x1+x2)//2, 3*x1*x2, c]); k = 6 if (x1+x2) % 2 else 3
    return mc('monotonicity-extrema', S5, 'TH', r'Hàm số $y=<f>$ nghịch biến trên khoảng nào dưới đây?', r'On which interval below is the function $y=<f>$ decreasing?',
        ['$(<x1>;<x2>)$', r'$(-\infty;<x1>)$', r'$(<x2>;+\infty)$', '$(<x1-2>;<x2-2 if x2-2!=x1 else x2-1>)$'],
        r'Ta có $y^{\prime}=<k><XX(x1)><XX(x2)>$, $y^{\prime}=0\Leftrightarrow x=<x1>$ hoặc $x=<x2>$. Vì $y^{\prime}\lt0$ khi $<x1>\lt x\lt<x2>$ nên hàm số nghịch biến trên khoảng $(<x1>;<x2>)$.', r'We have $y^{\prime}=<k><XX(x1)><XX(x2)>$, $y^{\prime}=0\Leftrightarrow x=<x1>$ or $x=<x2>$. Since $y^{\prime}\lt0$ when $<x1>\lt x\lt<x2>$, the function is decreasing on the interval $(<x1>;<x2>)$.')
def ct7(v):
    a, b, c, e = [(2, -1, 1, 3), (1, 4, 1, -2), (-3, 1, 1, 1)][v]; D = a*e-b*c; r = -e; tang = D > 0
    tv, te = ('đồng biến', 'increasing') if tang else ('nghịch biến', 'decreasing'); kv, ke = ('nghịch biến', 'decreasing') if tang else ('đồng biến', 'increasing'); y = r'\dfrac{%s}{%s}' % (P([a, b]), P([c, e]))
    return mc('monotonicity-extrema', S5, 'NB', r'Khẳng định nào dưới đây về hàm số $y=<y>$ đúng?', r'Which statement below about the function $y=<y>$ is correct?',
        [(r'Hàm số <tv> trên mỗi khoảng $(-\infty;<r>)$ và $(<r>;+\infty)$.', r'The function is <te> on each of the intervals $(-\infty;<r>)$ and $(<r>;+\infty)$.'), (r'Hàm số <kv> trên mỗi khoảng $(-\infty;<r>)$ và $(<r>;+\infty)$.', r'The function is <ke> on each of the intervals $(-\infty;<r>)$ and $(<r>;+\infty)$.'), (r'Hàm số <tv> trên $\mathbb{R}$.', r'The function is <te> on $\mathbb{R}$.'), (r'Hàm số <kv> trên $\mathbb{R}$.', r'The function is <ke> on $\mathbb{R}$.')],
        r'Tập xác định của hàm số là $\mathbb{R}\setminus\{<r>\}$. Ta có $y^{\prime}=\dfrac{<D>}{\left(<P([c,e])>\right)^{2}}$ nên $y^{\prime}<"\\gt0" if tang else "\\lt0">$ với mọi $x\ne<r>$. Vậy hàm số <tv> trên mỗi khoảng $(-\infty;<r>)$ và $(<r>;+\infty)$.', r'The domain of the function is $\mathbb{R}\setminus\{<r>\}$. We have $y^{\prime}=\dfrac{<D>}{\left(<P([c,e])>\right)^{2}}$, so $y^{\prime}<"\\gt0" if tang else "\\lt0">$ for every $x\ne<r>$. Hence the function is <te> on each of the intervals $(-\infty;<r>)$ and $(<r>;+\infty)$.')
C5 = [ct1, ct2, ct3, ct4, ct5, ct6, ct7]


# ---------------- 6. GTLN–GTNN, nhận dạng đồ thị
def mx1(v):
    x1, x2, c, a, b = [(0, 2, 4, -1, 3), (-1, 1, 5, 0, 2), (1, 3, -1, 0, 3)][v]; k = 1; co = [1, -F(3*(x1+x2), 2), 3*x1*x2, c]; f = lambda x: sum(q*x**(3-i) for i, q in enumerate(co)); fx = P(co)
    tr = [x for x in (x1, x2) if a < x < b]; ds = sorted({a, b, *tr}); M = max(f(x) for x in ds); m = min(f(x) for x in ds); lk = ', '.join('$y(%s)=%s$' % (n(x), n(f(x))) for x in ds)
    return mc('max-min-values', S6, 'TH', r'Giá trị lớn nhất của hàm số $y=<fx>$ trên đoạn $[<a>;<b>]$ bằng', r'The maximum value of the function $y=<fx>$ on the closed interval $[<a>;<b>]$ is',
        ['$<M>$', '$<m>$', '$<M+2>$', '$<b if b not in (M,m,M+2) else M+5>$'],
        r'Ta có $y^{\prime}=3<XX(x1)><XX(x2)>$, $y^{\prime}=0\Leftrightarrow x=<x1>$ hoặc $x=<x2>$. Trên đoạn đang xét, <lk>. Vậy giá trị lớn nhất của hàm số trên đoạn $[<a>;<b>]$ bằng $<M>$.', r'We have $y^{\prime}=3<XX(x1)><XX(x2)>$, $y^{\prime}=0\Leftrightarrow x=<x1>$ or $x=<x2>$. On the given closed interval, <lk>. Hence the maximum value of the function on the closed interval $[<a>;<b>]$ is $<M>$.')
def mx2(v):
    a, b, xs = [(1, 2, 1), (2, -1, -1), (-1, 2, 1)][v]                    # y=(ax+b)/(x-xs)
    f = lambda x: (a*x+b)/(x-xs); den = P([1, -xs])
    y0, ya, yb = a, a-3.6, a+3.6; x0 = F(-b, a); oy = F(b, -xs)
    h = dothi([(f, xs-4.4, xs-.02), (f, xs+.02, xs+4.4)], min(xs-3.4, -1.4), max(xs+3.6, 1.4), min(ya, -1.4), max(yb, 1.4), u=34, tc=[('x', xs), ('y', y0)], tick_x=[(xs, 1)], tick_y=[(y0, 1)] , vi='Đồ thị hàm phân thức có tiệm cận đứng x = %s, tiệm cận ngang y = %s' % (so(xs), so(y0)))
    g = lambda p, q, r: r'$y=\dfrac{%s}{%s}$' % (P([p, q]), P([1, r]))
    up = (a*(-xs)-b) > 0
    return mc('graphing-functions', S6b, 'TH', 'Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?\n\n<h>', 'The curve in the figure is the graph of which function below?\n\n<h>',
        [g(a, b, -xs), g(a, b, xs), g(-a, b if -a*-xs-b != 0 else b+1, -xs), g(a, (-a*xs*2-b) if (-a*xs*2-b) != b else b+7, -xs)],
        r'Đồ thị có tiệm cận đứng $x=<xs>$, tiệm cận ngang $y=<a>$ và <"đi lên" if up else "đi xuống"> trên mỗi khoảng xác định. Trong bốn hàm số đã cho, chỉ có hàm số $y=\dfrac{<P([a,b])>}{<den>}$ thoả mãn cả ba điều kiện này.', r'The graph has the vertical asymptote $x=<xs>$, the horizontal asymptote $y=<a>$ and <"rises" if up else "falls"> on each interval of its domain. Among the four functions, only $y=\dfrac{<P([a,b])>}{<den>}$ satisfies all three conditions.'.replace('only $y', 'only the function $y'))
def mx3(v):
    a, x1, x2, c, sais = [(1, -1, 1, 2, ['x^{3}+3x+2', '-x^{3}+3x+2', 'x^{3}-3x-2']), (-1, 0, 2, -1, ['x^{3}-3x^{2}-1', '-x^{3}+3x^{2}+1', '-x^{3}-3x^{2}-1']), (1, 0, 2, 3, ['x^{3}+3x^{2}+3', '-x^{3}+3x^{2}+3', 'x^{3}-3x^{2}-3'])][v]
    f = lambda x: a*(x**3-3*(x1+x2)*x*x/2+3*x1*x2*x)+c; y1, y2 = f(x1), f(x2); fx = P([a, -a*3*(x1+x2)//2, a*3*x1*x2, c])
    h = dothi([(f, -4, 5)], -2.9, 3.7, min(y1, y2)-1.4, max(y1, y2)+1.4, u=38, ux=44, danh=[(x1, y1), (x2, y2)], tick_x=[(x,) if f(x) >= 0 else (x, 1) for x in (x1, x2) if x], tick_y=[(y,) if x > 0 else (y, 1) for x, y in ((x1, y1), (x2, y2)) if y], vi='Đồ thị hàm số bậc ba có hai điểm cực trị (%s; %s) và (%s; %s)' % tuple(so(z) for z in (x1, y1, x2, y2)))
    return mc('graphing-functions', S6b, 'TH', 'Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?\n\n<h>', 'The curve in the figure is the graph of which function below?\n\n<h>',
        ['$y=<fx>$'] + ['$y=%s$' % s for s in sais],
        r'Đồ thị có hai điểm cực trị $(<x1>;<int(y1)>)$, $(<x2>;<int(y2)>)$ và cắt trục tung tại điểm có tung độ $<c>$. Chỉ có hàm số $y=<fx>$ thoả mãn các điều kiện này.', r'The graph has two extreme points $(<x1>;<int(y1)>)$, $(<x2>;<int(y2)>)$ and meets the $Oy$ axis at the point with y-coordinate $<c>$. Only the function $y=<fx>$ satisfies these conditions.'.replace('the $Oy$ axis', 'the vertical axis'))
def mx4(v):
    a, k = [(1, 9), (4, 1), (1, 16)][v]; r = 2*int(math.isqrt(a*k)); x0 = F(math.isqrt(k), math.isqrt(a)); fx = P([a, 0]) + r'+\dfrac{%d}{x}' % k
    return mc('max-min-values', S6, 'TH', r'Giá trị nhỏ nhất của hàm số $y=<fx>$ trên khoảng $(0;+\infty)$ bằng', r'The minimum value of the function $y=<fx>$ on the interval $(0;+\infty)$ is',
        ['$<r>$', '$<x0>$', '$<a+k>$', '$<-r>$'],
        r'Ta có $y^{\prime}=<a>-\dfrac{<k>}{x^{2}}$, $y^{\prime}=0\Leftrightarrow x=<x0>$ (vì $x\gt0$). Đạo hàm âm khi $0\lt x\lt<x0>$ và dương khi $x\gt<x0>$ nên giá trị nhỏ nhất của hàm số là $y\left(<x0>\right)=<r>$.', r'We have $y^{\prime}=<a>-\dfrac{<k>}{x^{2}}$, $y^{\prime}=0\Leftrightarrow x=<x0>$ (since $x\gt0$). The derivative is negative when $0\lt x\lt<x0>$ and positive when $x\gt<x0>$, so the minimum value of the function is $y\left(<x0>\right)=<r>$.')
def mx5(v):
    a, b, pts = [(-1, 3, [(-1, 1), (0, 3), (2, -2), (3, 0)]), (-2, 2, [(-2, -1), (-1, 2), (1, -3), (2, 1)]), (0, 4, [(0, 1), (1, 4), (3, -1), (4, 2)])][v]
    def f(x):
        for (p, q), (r, s) in zip(pts, pts[1:]):
            if p <= x <= r: t = (x-p)/(r-p); return q+(s-q)*(3*t*t-2*t**3)
    M = max(q for _, q in pts); m = min(q for _, q in pts); T = M+m
    h = dothi([(f, a, b)], a-.9, b+.9, m-.8, M+.9, u=40, ux=52, danh=pts, tick_x=[(p,) if q >= 0 else (p, 1) for p, q in pts if p], tick_y=[(q,) if p > 0 else (q, 1) for p, q in pts if q], vi='Đồ thị hàm số liên tục trên đoạn [%s; %s] đi qua các điểm ' % (so(a), so(b)) + ', '.join('(%s; %s)' % (so(p), so(q)) for p, q in pts))
    return mc('max-min-values', S6, 'NB', 'Cho hàm số $y=f(x)$ liên tục trên đoạn $[<a>;<b>]$ và có đồ thị như hình vẽ.\n\n<h>\n\nGọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn $[<a>;<b>]$. Giá trị của $M+m$ bằng', 'The function $y=f(x)$ is continuous on the closed interval $[<a>;<b>]$ and has the graph shown in the figure.\n\n<h>\n\nLet $M$ and $m$ be the maximum and minimum values of the function on the closed interval $[<a>;<b>]$ respectively. The value of $M+m$ is',
        ['$<T>$', '$<M-m>$', '$<M>$', '$<M+pts[-1][1] if M+pts[-1][1] not in (T,M-m,M) else M-m+2>$'],
        r'Từ đồ thị, $M=<M>$ và $m=<m>$. Vậy $M+m=<M>+<ng(m)>=<T>$.', r'From the graph, $M=<M>$ and $m=<m>$. Hence $M+m=<M>+<ng(m)>=<T>$.')
def mx6(v):
    a, b, p, q = [(2, 1, 0, 3), (1, 5, 1, 3), (3, -1, 0, 4)][v]; e = 1; f = lambda x: F(a*x+b, x+e); D = a*e-b; M = max(f(p), f(q)); m = min(f(p), f(q)); y = r'\dfrac{%s}{x+1}' % P([a, b]); tv, te = ('đồng biến', 'increasing') if D > 0 else ('nghịch biến', 'decreasing'); xm = p if D > 0 else q
    return mc('max-min-values', S6, 'TH', r'Giá trị nhỏ nhất của hàm số $y=<y>$ trên đoạn $[<p>;<q>]$ bằng', r'The minimum value of the function $y=<y>$ on the closed interval $[<p>;<q>]$ is',
        ['$<m>$', '$<M>$', '$<a if a not in (m,M) else a+4>$', '$<b-4 if b-4 not in (m,M,a) else b-7>$'],
        r'Ta có $y^{\prime}=\dfrac{<D>}{(x+1)^{2}}$ nên hàm số <tv> trên đoạn $[<p>;<q>]$. Vậy giá trị nhỏ nhất của hàm số trên đoạn này là $y(<xm>)=<m>$.', r'We have $y^{\prime}=\dfrac{<D>}{(x+1)^{2}}$, so the function is <te> on the closed interval $[<p>;<q>]$. Hence the minimum value of the function on this interval is $y(<xm>)=<m>$.')
def mx7(v):
    k, a, b = [(1, 0, 2), (2, -1, 3), (3, 0, 4)][v]; m = P([1, -(k+1)]) # f=(x-k-1)e^x, f'=(x-k)e^x
    return mc('max-min-values', S6, 'TH', r'Giá trị nhỏ nhất của hàm số $y=(<m>)e^{x}$ trên đoạn $[<a>;<b>]$ bằng', r'The minimum value of the function $y=(<m>)e^{x}$ on the closed interval $[<a>;<b>]$ is',
        [r'$-e<"" if k==1 else "^{%d}"%k>$', '$<-(k+1)>$' if a == 0 else r'$-\dfrac{<k+2>}{e}$', '$0$', r'$e<"" if k==1 else "^{%d}"%k>$'],
        r'Ta có $y^{\prime}=e^{x}+(<m>)e^{x}=<XX(k)>e^{x}$, $y^{\prime}=0\Leftrightarrow x=<k>$. Đạo hàm âm khi $x\lt<k>$ và dương khi $x\gt<k>$ nên giá trị nhỏ nhất của hàm số trên đoạn $[<a>;<b>]$ là $y(<k>)=-e<"" if k==1 else "^{%d}"%k>$.', r'We have $y^{\prime}=e^{x}+(<m>)e^{x}=<XX(k)>e^{x}$, $y^{\prime}=0\Leftrightarrow x=<k>$. The derivative is negative when $x\lt<k>$ and positive when $x\gt<k>$, so the minimum value of the function on the closed interval $[<a>;<b>]$ is $y(<k>)=-e<"" if k==1 else "^{%d}"%k>$.')
C6 = [mx1, mx2, mx3, mx4, mx5, mx6, mx7]
