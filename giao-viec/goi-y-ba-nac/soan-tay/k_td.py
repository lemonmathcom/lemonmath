from kb import *
from math import gcd,sqrt,isqrt
Vt=r'\overrightarrow'
def lin(a,b,c):   # ax+by+c
    s=('' if a==1 else '-' if a==-1 else S(a))+'x' if a else ''
    if b: s+=('+' if b>0 and s else '-' if b<0 else '')+('' if abs(b)==1 else S(abs(b)))+'y'
    if c: s+=('+' if c>0 else '-')+S(abs(c))
    return s
def HS(t):  # đọc ax+by+c từ chuỗi kiểu 5x-12y+4
    t=t.replace(' ',''); m=re.match(r'^(?:([+-]?\d*)x)?(?:([+-]?\d*)y)?([+-]\d+)?$',t); assert m,t
    g=lambda s:0 if s is None else 1 if s in('','+') else -1 if s=='-' else int(s)
    return g(m[1]),g(m[2]),int(m[3] or 0)
def Fr(a,b): x=F(a,b); return x.numerator,x.denominator
def tong(num,N):
    n,d=Fr(num*num,N); r=[(f'{n}',f'Đây mới là tử số $m$ của phân số tối giản. Còn phải cộng với mẫu số.'),(f'{d}','Đây mới là mẫu số $n$ của phân số tối giản. Còn phải cộng với tử số.')]
    r+=[(f'{num}','Đây mới là giá trị tuyệt đối ở tử số của công thức khoảng cách. Đề hỏi bình phương khoảng cách rồi cộng $m+n$.'),(f'{num*num}','Đây mới là bình phương của tử số. Còn phải chia cho bình phương độ dài vectơ pháp tuyến.'),(f'{N}','Đây mới là bình phương độ dài vectơ pháp tuyến.')]
    if gcd(num*num,N)>1: r.append((f'{num*num}+{N}','Phân số chưa tối giản. Phải rút gọn trước khi cộng tử với mẫu.'))
    return r,n+d
@K('TD',r'^Cho hai đường song song')
def f(c):
    m=re.search(r'd_1:([^=]+)=0 và d_2:([^=]+)=0 \. .*?vectơ \((-?\d+);0\)',c.q); a,b,c1=HS(m[1]); _,_,c2=HS(m[2]); p=int(m[3]); c3=c2-a*p; num=abs(c3-c1); N=a*a+b*b; L_,z=tong(num,N)
    L_.append((sum(Fr((a*p)**2,N)),f'Số này dùng khoảng cách giữa $d_2$ và $d_3$. Đề hỏi khoảng cách từ $d_1$.')); L_.append((f'{(a*p)**2}+{N}',f'Số này dùng khoảng cách giữa $d_2$ và $d_3$. Đề hỏi khoảng cách từ $d_1$.')); L_.append((sum(Fr((c2-c1)**2,N)),'Số này dùng khoảng cách giữa $d_1$ và $d_2$. Đề hỏi khoảng cách đến $d_3$.'))
    return ([f'Tịnh tiến theo vectơ $({p};0)$ thì $d_3$ vẫn song song với $d_1$. Tìm phương trình của $d_3$ trước.',f'Điểm $(x;y)$ thuộc $d_3$ khi $(x-{p};y)$ thuộc $d_2$. Vậy thay $x$ bằng $x-{p}$ trong phương trình của $d_2$.',
     f'Phương trình $d_3$ là ${lin(a,b,c3)}=0$. Tính $\\dfrac{{({S(c3)}{"+" if c1<0 else "-"}{S(abs(c1))})^2}}{{{a}^2+{b}^2}}$ rồi rút gọn.'],L_,lambda v:f'Bình phương khoảng cách là $\\dfrac{{{num}^2}}{{{N}}}$. Rút gọn rồi cộng tử với mẫu, kết quả không phải ${S(v)}$.',z)
@K('TD',r'^Cho điểm A.*?phân số tối giản')
def f(c):
    m=re.search(r'A\((-?\d+);(-?\d+)\) và đường thẳng ([^=]+)=0',c.q); x,y=int(m[1]),int(m[2]); a,b,k=HS(m[3]); num=abs(a*x+b*y+k); N=a*a+b*b; L_,z=tong(num,N)
    return ([f'Viết công thức khoảng cách từ một điểm đến một đường thẳng. Bình phương hai vế thì mất dấu căn.',f'Bình phương khoảng cách bằng $\\dfrac{{(ax_0+by_0+c)^2}}{{a^2+b^2}}$ với $a={a}$, $b={b}$, $c={k}$.',
     f'Thay tọa độ của $A$: tử số là $({a}\\cdot {P(x)}+{b}\\cdot {P(y)}+{k})^2$, mẫu số là ${a}^2+{b}^2$. Rút gọn rồi cộng.'],L_,lambda v:f'Bình phương khoảng cách là $\\dfrac{{{num}^2}}{{{N}}}$. Rút gọn rồi cộng tử với mẫu, kết quả không phải ${S(v)}$.',z)
@K('TD',r'Hai điểm P,Q có cùng tung độ')
def f(c):
    m=re.search(r'phương trình (\d+)\(x-(\d+)\)\+(\d+)\(y-(\d+)\)=0 .*?lần lượt là (-?\d+) , (-?\d+)',c.q); a,x0,b,y0,xp,xq=map(int,m.groups()); r=isqrt(a*a+b*b); u,v=xp-x0,xq-x0; dp,dq=a*u//r,a*v//r
    return ([f'Hai điểm có tung độ ${y0}$ nên $y-{y0}=0$. Khi đó tử số của công thức khoảng cách chỉ còn phần nào?',f'Khoảng cách từ điểm $(x;{y0})$ đến $d$ là $\\dfrac{{{a}|x-{x0}|}}{{\\sqrt{{{a}^2+{b}^2}}}}$.',
     f'Tính $\\dfrac{{{a}\\cdot {v}}}{{{r}}}$ và $\\dfrac{{{a}\\cdot {u}}}{{{r}}}$, rồi lấy số lớn trừ số nhỏ.'],[(dq,'Đây mới là khoảng cách từ $Q$ đến $d$. Còn phải trừ khoảng cách từ $P$.'),(dp,'Đây mới là khoảng cách từ $P$ đến $d$. Đề hỏi hiệu của hai khoảng cách.'),
     (v-u,'Đây là độ dài $PQ$. Khoảng cách đến $d$ phải đo theo phương vuông góc với $d$.'),(b*(v-u)//r,f'Số này dùng hệ số ${b}$ của $y$. Hai điểm chỉ khác hoành độ nên phải dùng hệ số ${a}$ của $x$.')],
     lambda t:f'Hai khoảng cách là ${dq}$ và ${dp}$. Hiệu của chúng không phải ${S(t)}$.',dq-dp)
@K('TD',r'^Elip có phương trình chính tắc')
def f(c):
    A,B=c.Q(r'x\^2\}\{(\d+)\}\+\\dfrac\{y\^2\}\{(\d+)\}'); a,b=isqrt(A),isqrt(B)
    return (['Giao điểm với trục $Ox$ có tung độ bằng $0$, giao điểm với trục $Oy$ có hoành độ bằng $0$.',f'Elip $\\dfrac{{x^2}}{{a^2}}+\\dfrac{{y^2}}{{b^2}}=1$ cắt $Ox$ tại $(\\pm a;0)$ và cắt $Oy$ tại $(0;\\pm b)$.',
     f'Ở đây $a^2={A}$ và $b^2={B}$. Độ dài luôn dương, tính $a+b$.'],[(2*a,'Đây là độ dài trục lớn $2a$. Đề hỏi $AO+OB=a+b$.'),(2*b,'Đây là độ dài trục nhỏ $2b$. Đề hỏi $AO+OB=a+b$.'),(a-b,'Điểm $B$ có tung độ âm nhưng độ dài $OB$ vẫn dương. Phải cộng hai độ dài.'),(A+B,'Số này cộng $a^2$ với $b^2$. Phải lấy căn từng số trước.')],
     lambda t:f'$OA=a$ và $OB=b$ với $a^2={A}$, $b^2={B}$. Tổng của chúng không phải ${S(t)}$.',a+b)
@K('TD',r'^Elip có trục lớn dài')
def f(c):
    A,D=c.Q(r'dài (\d+) .*?MF_1-MF_2=(\d+)'); a=A//2; d=D//2
    return (['Biết hiệu $MF_1-MF_2$. Điểm $M$ thuộc elip thì tổng $MF_1+MF_2$ bằng bao nhiêu?','Với mọi điểm $M$ thuộc elip, $MF_1+MF_2=2a$, tức là bằng độ dài trục lớn.',
     f'Giải hệ $MF_1+MF_2={A}$ và $MF_1-MF_2={D}$ để tìm từng đoạn. Sau đó nhân hai độ dài.'],[(a*a,'Số này là $a^2$, ứng với $MF_1=MF_2$. Hai đoạn này không bằng nhau.'),(a*a+d*d,f'Số này là ${a}^2+{d}^2$. Tích của ${a}+{d}$ và ${a}-{d}$ là hiệu hai bình phương.'),(2*a*d,f'Số này là ${A}\\cdot {d}$. Phải tìm riêng $MF_1$ và $MF_2$ rồi nhân.')],
     lambda t:f'Tìm $MF_1$ và $MF_2$ từ tổng ${A}$ và hiệu ${D}$. Tích của chúng không phải ${S(t)}$.',a*a-d*d)
@K('TD',r'^Gọi \\alpha là góc giữa hai đường thẳng')
def f(c):
    m=re.search(r'd_1:([^=]+)=0 và d_2:([^=]+)=0',c.q); a,b,_=HS(m[1]); a2,b2,_=HS(m[2]); r=isqrt(a*a+b*b); z=abs(a*a2+b*b2)//isqrt(a2*a2+b2*b2)
    return (['Góc giữa hai đường thẳng tính qua góc giữa hai vectơ pháp tuyến. Góc này có thể là góc tù không?',f'$\\cos\\alpha=\\dfrac{{|a_1a_2+b_1b_2|}}{{\\sqrt{{a_1^2+b_1^2}}\\cdot\\sqrt{{a_2^2+b_2^2}}}}$. Hai vectơ pháp tuyến là $({a};{b})$ và $({a2};{b2})$.',
     f'Tử số là $|{b}\\cdot {b2}|$, mẫu số là ${r}\\cdot {b2}$. Rút gọn $\\cos\\alpha$ rồi nhân với ${r}$.'],[(-z,'Góc giữa hai đường thẳng không quá $90^\\circ$ nên côsin không âm. Tử số phải có dấu giá trị tuyệt đối.'),(abs(a),f'Số này là ${r}\\sin\\alpha$. Bạn xem lại vectơ pháp tuyến của $d_2$, là $(0;{b2})$ chứ không phải $({b2};0)$.')],
     lambda t:f'Số này không khớp với công thức. Bạn tính lại $\\cos\\alpha$ theo hai vectơ pháp tuyến $({a};{b})$ và $(0;{b2})$.',z)
@K('TD',r'cắt nhau tại I \. Tính khoảng cách')
def f(c):
    p,q=c.Q(r'2x\+y=(\d+) và x\+2y=(\d+)'); m=re.search(r'đến đường thẳng ([^=]+)=0',c.q); a,b,k=HS(m[1]); x=(2*p-q)//3; y=p-2*x; val=abs(a*x+b*y+k); r=isqrt(a*a+b*b); z=val//r
    return (['Muốn tính khoảng cách thì phải biết tọa độ điểm $I$. Tìm $I$ từ hai đường thẳng đã cho.',f'Tọa độ $I$ là nghiệm của hệ $2x+y={p}$ và $x+2y={q}$. Sau đó dùng công thức khoảng cách.',
     f'Giải hệ được $I({x};{y})$. Tính $\\dfrac{{|{a}\\cdot {x}+{b}\\cdot {y}{k}|}}{{\\sqrt{{{a}^2+{b}^2}}}}$.'],[(val,f'Đây mới là tử số của công thức khoảng cách. Còn phải chia cho $\\sqrt{{{a}^2+{b}^2}}$.'),(r,'Đây là độ dài vectơ pháp tuyến, tức mẫu số của công thức khoảng cách.'),
     (val/a,f'Số này chia tử số cho ${a}$. Mẫu số phải là $\\sqrt{{{a}^2+{b}^2}}$.')],lambda t:f'Tử số là ${val}$, mẫu số là $\\sqrt{{{a}^2+{b}^2}}$. Thương của chúng không phải ${S(t)}$.',z)
@K('TD',r'^Một hypebol có phương trình chính tắc')
def f(c):
    m=re.search(r'hoành độ (\d+) \. .*?\\dfrac\{(\d+)\}\{(\d+)\}',c.q); u,s,t=map(int,m.groups()); v=u*s//t; h=isqrt(u*u+v*v)
    return (['Đỉnh cho biết $u$, tiệm cận cho biết tỉ số giữa $v$ và $u$. Khoảng cách hai tiêu điểm liên quan đến đại lượng nào?','Tiệm cận của hypebol là $y=\\pm\\dfrac{v}{u}x$. Hypebol có $c^2=u^2+v^2$, hai tiêu điểm cách nhau $2c$.',
     f'Từ $u={u}$ và $\\dfrac{{v}}{{u}}=\\dfrac{{{s}}}{{{t}}}$ suy ra $v={v}$. Tính $2\\sqrt{{{u}^2+{v}^2}}$.'],[(h,'Đây mới là khoảng cách từ tâm đến một tiêu điểm. Hai tiêu điểm cách nhau gấp đôi số này.'),(2*(u+v),'Số này lấy $c=u+v$. Phải dùng $c^2=u^2+v^2$.'),(2*v,'Số này là $2v$, độ dài trục ảo. Đề hỏi khoảng cách hai tiêu điểm.'),(2*u,'Số này là $2u$, độ dài trục thực. Đề hỏi khoảng cách hai tiêu điểm.')],
     lambda w:f'Tính lại $c=\\sqrt{{{u}^2+{v}^2}}$ rồi nhân đôi. Kết quả không phải ${S(w)}$.',2*h)
@K('TD',r'^Một đường thẳng đi qua P\(')
def f(c):
    x,y,D=c.Q(r'P\((\d+);(\d+)\) .*?diện tích (\d+)'); T2=2*D; z=T2//y; d=isqrt(z*z-4*x*T2//y); a1,a2=(z-d)//2,(z+d)//2
    return (['Diện tích tam giác vuông $OAB$ cho biết tích $ab$. Điểm $P$ cho thêm một phương trình nữa.',f'$ab=2\\cdot {S(D)}$ và phương trình đoạn chắn cho $\\dfrac{{{x}}}{{a}}+\\dfrac{{{y}}}{{b}}=1$.',
     f'Thay $b=\\dfrac{{{S(T2)}}}{{a}}$ được phương trình bậc hai ${y}a^2-{S(T2)}a+{S(x*T2)}=0$. Dùng định lí Viète để tính tổng hai nghiệm.'],[(a1,'Đây mới là một giá trị của $a$. Đề hỏi tổng của hai giá trị.'),(a2,'Đây mới là một giá trị của $a$. Đề hỏi tổng của hai giá trị.'),(a2-a1,'Đây là hiệu của hai giá trị $a$. Đề hỏi tổng.')],
     lambda w:f'Tổng hai nghiệm là ${S(T2)}:{y}$. Kết quả không phải ${S(w)}$.',z)
@K('TD',r'^Parabol y\^2=\d+x có tiêu điểm F')
def f(c):
    k,y1,y2=c.Q(r'y\^2=(\d+)x .*?lần lượt là (-?\d+) và (-?\d+)'); q=F(k,4); x1,x2=F(y1*y1,k),F(y2*y2,k); z=x1+x2+2*q
    return ([f'Khoảng cách từ một điểm của parabol đến tiêu điểm bằng khoảng cách từ điểm đó đến đường nào?',f'Từ $2p={k}$ suy ra đường chuẩn $x=-{S(q)}$. Điểm $M(x;y)$ thuộc parabol có $MF=x+{S(q)}$.',
     f'Hoành độ của $P$ là ${S(x1)}$, của $Q$ là ${S(x2)}$. Cộng thêm ${S(q)}$ vào mỗi hoành độ rồi lấy tổng.'],[(x1+x2,f'Đây mới là tổng hai hoành độ. Mỗi khoảng cách còn phải cộng thêm $\\dfrac{{p}}{{2}}={S(q)}$.'),(x1+x2+q,f'Số này chỉ cộng $\\dfrac{{p}}{{2}}={S(q)}$ một lần. Phải cộng cho cả $P$ và $Q$.'),(x2-x1+2*q,'Số này lấy hiệu hai hoành độ. Phải lấy tổng.')],
     lambda w:f'Tính lại $({S(x1)}+{S(q)})+({S(x2)}+{S(q)})$. Kết quả không phải ${S(w)}$.',z)
@K('TD',r'một đường tròn đi qua A\(')
def f(c):
    x1,h,x2,_=c.Q(r'A\((-?\d+);(-?\d+)\) và B\((-?\d+);(-?\d+)\)'); d=(x2-x1)//2; R=F(d*d+h*h,2*h); xm=(x1+x2)//2
    return ([f'$A$ và $B$ có cùng tung độ nên tâm nằm trên đường thẳng đứng nào? Tiếp xúc với $Ox$ thì tung độ của tâm bằng bao nhiêu?',f'Hoành độ của tâm là trung bình cộng hai hoành độ, bằng ${xm}$. Tung độ của tâm bằng bán kính $R$ vì đường tròn nằm phía trên $Ox$.',
     f'Tâm là $({xm};R)$. Điều kiện đi qua $A$ cho ${d}^2+(R-{h})^2=R^2$. Giải phương trình này.'],[(d,'Đây là nửa độ dài $AB$. Bán kính phải tính từ điều kiện tâm cách đều $A$ và trục hoành.'),(h,'Đây là tung độ của $A$ và $B$. Bán kính là khoảng cách từ tâm đến trục hoành.'),(2*d,'Đây là độ dài $AB$. Bán kính phải tính từ điều kiện tâm cách đều $A$ và trục hoành.')],
     lambda w:f'Thử $R={S(w)}$: vế trái ${d}^2+({S(w)}-{h})^2$ không bằng ${S(w)}^2$.',R)
@K('TD',r'tiếp xúc với cả hai trục tọa độ và đi qua')
def f(c):
    a,b=c.Q(r'P\((\d+);(\d+)\)')
    return (['Đường tròn tiếp xúc cả hai trục, tâm ở góc phần tư thứ nhất. Tọa độ tâm liên hệ với bán kính thế nào?',f'Tâm là $(r;r)$ với bán kính $r$. Đi qua $P$ nghĩa là $({a}-r)^2+({b}-r)^2=r^2$.',
     f'Khai triển được $r^2-2({a}+{b})r+{a}^2+{b}^2=0$. Dùng định lí Viète để tính tổng hai nghiệm.'],[(a+b,'Tổng hai nghiệm là $2(a+b)$ với $P(a;b)$. Số này mới bằng một nửa.'),(a*a+b*b,'Đây là tích hai nghiệm. Đề hỏi tổng hai bán kính.'),(2*max(a,b),f'Số này chỉ dùng một tọa độ của $P$. Hệ số của $r$ gồm cả ${a}$ và ${b}$.')],
     lambda w:f'Tổng hai nghiệm là $2({a}+{b})$. Kết quả không phải ${S(w)}$.',2*(a+b))
@K('TD',r'đường trung trực của đoạn nối A')
def f(c):
    x1,y1,x2,y2,k=c.Q(r'A\((-?\d+);(-?\d+)\) và B\((-?\d+);(-?\d+)\) .*?Tính (\d+)t'); xm,ym=(x1+x2)//2,(y1+y2)//2; u,v=x2-x1,y2-y1; g=u//k; p,q=k,v//g; z=p*xm+q*ym
    return (['Đường trung trực đi qua trung điểm của $AB$ và vuông góc với $AB$. Vectơ pháp tuyến của nó là gì?',f'Trung điểm là $({xm};{ym})$. Vectơ ${Vt}{{AB}}=({u};{v})$ cùng phương với $({p};{q})$, dùng làm vectơ pháp tuyến.',
     f'Phương trình là ${p}(x-{xm})+{q}(y-{ym})=0$. Thay $x=t$, $y=0$ rồi tính ${p}t$.'],[(p*xm-q*ym,f'Bạn xem lại dấu khi thay $y=0$: ${q}(0-{ym})=-{q*ym}$. Chuyển vế thì thành số dương.'),(q*xm+p*ym,f'Số này đổi chỗ hai tọa độ ${p}$ và ${q}$ của vectơ pháp tuyến.'),(2*z,'Số này gấp đôi kết quả. Trung điểm phải lấy trung bình cộng, không lấy tổng.')],
     lambda w:f'Từ ${p}(t-{xm})+{q}(0-{ym})=0$ thì ${p}t={p*xm}+{q*ym}$. Tổng này không phải ${S(w)}$.',z)
@K('TD',r'^Trên trục Ox , hai điểm phân biệt')
def f(c):
    m=re.search(r'đường thẳng ([^=]+)=0 bằng khoảng cách đến đường thẳng ([^=]+)=0',c.q); a,b,k=HS(m[1]); a2,b2,l=HS(m[2]); x1,x2=F(l-k,a-a2),F(-l-k,a+a2)
    return ([f'Điểm trên $Ox$ có dạng $(x;0)$. Hai mẫu số trong công thức khoảng cách có bằng nhau không?',f'Hai mẫu số đều bằng $\\sqrt{{{a}^2+{b}^2}}$. Vậy hai tử số bằng nhau: $|{lin(a,0,k)}|=|{lin(a2,0,l)}|$.',
     'Bỏ dấu giá trị tuyệt đối theo hai trường hợp: hai biểu thức bằng nhau hoặc đối nhau. Giải từng phương trình rồi cộng hai nghiệm.'],[(x1,'Đây mới là hoành độ của một điểm. Còn trường hợp thứ hai, rồi cộng hai nghiệm.'),(x2,'Đây mới là hoành độ của một điểm. Còn trường hợp thứ hai, rồi cộng hai nghiệm.'),(x2-x1,'Đây là hiệu hai hoành độ, tức khoảng cách hai điểm. Đề hỏi tổng.'),(x1-x2,'Đây là hiệu hai hoành độ. Đề hỏi tổng.')],
     lambda w:f'Hai nghiệm là ${S(x1)}$ và ${S(x2)}$. Tổng của chúng không phải ${S(w)}$.',x1+x2)
@K('TD',r'^Tính khoảng cách từ M\(')
def f(c):
    m=re.search(r'M\((-?\d+);(-?\d+)\) đến đường thẳng ([^=]+)=0',c.q); x,y=int(m[1]),int(m[2]); a,b,k=HS(m[3]); val=abs(a*x+b*y+k); r=isqrt(a*a+b*b); z=val//r
    return (['Công thức khoảng cách có tử số và mẫu số. Tử số tính từ tọa độ $M$, mẫu số tính từ đâu?','$d=\\dfrac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$ với $M(x_0;y_0)$ và đường thẳng $ax+by+c=0$.',
     f'Tử số là $|{a}\\cdot {P(x)}+{b}\\cdot {P(y)}{"+" if k>=0 else "-"}{abs(k)}|$, mẫu số là $\\sqrt{{{a}^2+{b}^2}}$. Tính rồi chia.'],[(val,f'Đây mới là tử số của công thức khoảng cách. Còn phải chia cho $\\sqrt{{{a}^2+{b}^2}}$.'),(z*z,'Đây là bình phương của khoảng cách. Mẫu số có dấu căn.'),(abs(k),'Đây chỉ là hệ số tự do của phương trình. Tử số phải thay cả tọa độ của $M$.'),(r,'Đây là mẫu số của công thức khoảng cách.')],
     lambda w:f'Tử số là ${val}$, mẫu số là $\\sqrt{{{a}^2+{b}^2}}$. Thương của chúng không phải ${S(w)}$.',z)
@K('TD',r'^Đường thẳng d cắt tia dương Ox tại')
def f(c):
    A,p,_=c.Q(r'tại \((\d+);0\) và đi qua điểm P\((\d+);(\d+)\)'); B=F(A*p,A-p)
    return (['Đối xứng qua đường $y=x$ thì tọa độ $(x;y)$ thành $(y;x)$. Ảnh của hai điểm đã cho là gì?',f'Ảnh của $({A};0)$ là $(0;{A})$. Điểm $P({p};{p})$ nằm trên đường $y=x$ nên giữ nguyên.',
     f'Viết phương trình đường thẳng qua $(0;{A})$ và $({p};{p})$, cho $y=0$ để tìm giao điểm với $Ox$. Diện tích bằng nửa tích hai đoạn chắn.'],[(A*B,'Đây là tích hai cạnh góc vuông. Diện tích tam giác vuông còn phải chia cho $2$.'),(F(A*p,2),f'Số này dùng tam giác có đỉnh $P$, chiều cao ${p}$. Đề hỏi tam giác tạo bởi hai giao điểm với hai trục.'),(B*p/2,f'Số này dùng tam giác có đỉnh $P$, chiều cao ${p}$. Đề hỏi tam giác tạo bởi hai giao điểm với hai trục.')],
     lambda w:f'Hai đoạn chắn là ${A}$ và ${S(B)}$. Nửa tích của chúng không phải ${S(w)}$.',A*B/2)
@K('TD',r'^Đường thẳng d đi qua A\(.*?vectơ pháp tuyến')
def f(c):
    x,y,p,q=c.Q(r'A\((-?\d+);(-?\d+)\) và có vectơ pháp tuyến \((-?\d+);(-?\d+)\)'); z=F(p*x+q*y,q); t=F(p*x,q)
    return (['Viết phương trình tổng quát từ điểm $A$ và vectơ pháp tuyến. Giao điểm với trục tung có hoành độ bằng bao nhiêu?',f'Phương trình là ${p}(x-{x})+{q}(y-{y})=0$. Trên trục tung thì $x=0$.',
     f'Thay $x=0$: ${q}(y-{y})={p}\\cdot {x}$. Chia hai vế cho ${q}$ rồi tìm $y$.'],[(y,'Đây là tung độ của $A$. Đường thẳng không song song với trục hoành nên tung độ thay đổi.'),(y-t,f'Bạn xem lại dấu: ${p}(0-{x})$ là số âm, chuyển vế thành số dương. Phải cộng thêm vào ${y}$.'),(q*y,f'Số này là ${q}\\cdot {y}$. Còn thiếu phần ${p}\\cdot {x}$, sau đó phải chia cho ${q}$.')],
     lambda w:f'Thay $x=0$ và $y={S(w)}$ vào phương trình thì hai vế không bằng nhau.',z)
@K('TD',r'^Đường tròn có đường kính AB')
def f(c):
    x1,y1,x2,y2,k=c.Q(r'A\((-?\d+);(-?\d+)\) và B\((-?\d+);(-?\d+)\) \. Đường thẳng y=(-?\d+)'); xm,ym=(x1+x2)//2,(y1+y2)//2; R=isqrt((x1-xm)**2+(y1-ym)**2); d=abs(k-ym); h=isqrt(R*R-d*d)
    return (['Tìm tâm và bán kính của đường tròn trước. Sau đó tính khoảng cách từ tâm đến đường thẳng.',f'Tâm là trung điểm $I({xm};{ym})$ của $AB$. Nửa dây cung bằng $\\sqrt{{R^2-d^2}}$ với $d$ là khoảng cách từ $I$ đến đường thẳng.',
     f'Tính được $R={R}$ và $d=|{S(k)}-{P(ym)}|={d}$. Tính $2\\sqrt{{{R}^2-{d}^2}}$.'],[(h,'Đây mới là nửa dây cung. Còn phải nhân đôi.'),(2*d,'Số này gấp đôi khoảng cách từ tâm đến đường thẳng. Phải dùng định lí Pythagore để tìm nửa dây cung.'),(2*R,'Đây là độ dài đường kính. Đường thẳng không đi qua tâm nên dây cung ngắn hơn.')],
     lambda w:f'Nửa dây cung là $\\sqrt{{{R}^2-{d}^2}}$. Hai lần số này không phải ${S(w)}$.',2*h)
chay('TD','ra-TD-T.txt')
