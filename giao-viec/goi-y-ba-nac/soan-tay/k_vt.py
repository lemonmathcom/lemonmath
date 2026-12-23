from kb import *
V=lambda s:'\\overrightarrow{%s}'%s
@K('VT',r'^Ba điểm A,B,C thẳng hàng')
def f(c):
    a,k,m=c.Q(r'AB=(\d+) cm và \\overrightarrow\{AC\}=(-?\d+)\\overrightarrow\{AB\} .*\\overrightarrow\{BD\}=(\d+)'); k=-k
    return ([f'Dấu của hệ số cho biết hướng. Điểm $C$ và điểm $D$ nằm về phía nào so với $A$ và $B$?',
     f'${V("AC")}={S(-k)}{V("AB")}$ nên $C$ nằm khác phía với $B$ đối với $A$, và $AC={S(k)}AB$. Còn $D$ nằm sau $B$, với $BD={S(m)}AB$.',
     f'Trên đường thẳng, các điểm theo thứ tự $C,A,B,D$. Cộng ba đoạn $CA,AB,BD$.'],[
     (f'{m}*{a}',f'Đây mới là độ dài $BD$. Đoạn $CD$ còn gồm cả $CA$ và $AB$.'),(f'{k}*{a}',f'Đây mới là độ dài $AC$. Đoạn $CD$ còn gồm cả $AB$ và $BD$.'),(f'({k}+1)*{a}','Đây mới là độ dài $CB$. Từ $B$ đến $D$ còn một đoạn nữa.'),
     (f'({m}+1)*{a}','Đây mới là độ dài $AD$. Điểm $C$ nằm ở phía bên kia của $A$ nên phải cộng thêm $CA$.'),(f'({k}+{m})*{a}','Bạn đã cộng $AC$ với $BD$ mà quên đoạn $AB$ ở giữa.'),
     (f'({m}+1-{k})*{a}','Bạn đã coi $C$ nằm cùng phía với $B$. Hệ số âm cho biết $C$ nằm ở phía ngược lại.'),(f'({m}-{k})*{a}','Bạn đã lấy hiệu hai độ dài. Hai điểm $C$ và $D$ nằm về hai phía nên phải cộng các đoạn.'),(f'({m}-{k}-1)*{a}','Bạn đã trừ các đoạn. Hai điểm $C$ và $D$ nằm về hai phía nên phải cộng.')],
     lambda t:'Độ dài đoạn thẳng không thể âm.' if t<0 else f'Ba đoạn $CA$, $AB$, $BD$ đều dài bằng một bội của ${S(a)}$ cm. Tổng của chúng không thể là ${S(t)}$ cm.' if t%a else 'Hai điểm $C$ và $D$ nằm về hai phía của đoạn $AB$. Vì vậy $CD$ phải dài hơn cả $AC$ lẫn $BD$.',(k+1+m)*a)
@K('VT',r'^Bốn điểm A,B,C,D nằm trên')
def f(c):
    a,b,d=c.Q(r'AB=(\d+) cm, BC=(\d+) cm và CD=(\d+)')
    return ([f'Vectơ $-{V("DA")}$ còn viết gọn được thành vectơ nào?',f'$-{V("DA")}={V("AD")}$. Vậy ${V("BM")}={V("AD")}$, tức $M$ nằm trên tia $BD$ và $BM=AD$.',f'Tính $AD$ và $BD$ từ ba đoạn đã cho. Điểm $M$ nằm sau $D$ nên $DM=BM-BD$.'],[
     (f'{b}+{d}','Đây là độ dài $BD$. Bạn cần lấy $BM$ trừ đi số này.'),(f'{a}+{b}+{d}','Đây là độ dài $BM$, tính từ $B$. Đề hỏi đoạn $DM$, tính từ $D$.'),(f'{a}+{d}','Bạn đã lấy $BM-BC$, tức là độ dài $CM$. Đề hỏi $DM$.'),
     (f'{a}+{b}','Đây là độ dài $AC$. Đề hỏi $DM$.'),(b,'Đây là độ dài $BC$. Đề hỏi $DM$.'),(d,'Đây là độ dài $CD$. Đề hỏi $DM$.')],lambda t:f'Nếu $DM={S(t)}$ thì $BM={S(b+d)}+{S(t)}={S(b+d+t)}$. Trong khi đó $BM=AD={S(a+b+d)}$.',a)
@K('VT',r'Tính hoành độ của vectơ')
def f(c):
    xa,xb,vx,k=c.Q(r'A\((-?\d+);-?\d+\) , B\((-?\d+);-?\d+\) và vectơ \\vec v=\((-?\d+);-?\d+\) .*vectơ (\d+)\\over'); ab=xb-xa; ya,yb,vy=[int(x) for x in re.search(r'A\(-?\d+;(-?\d+)\) , B\(-?\d+;(-?\d+)\) và vectơ \\vec v=\(-?\d+;(-?\d+)\)',c.q).groups()]
    return ([f'Đề chỉ hỏi hoành độ. Bạn chỉ cần làm việc với các hoành độ.',f'Hoành độ của ${V("AB")}$ bằng $x_B-x_A$. Nhân với một số thì hoành độ cũng nhân với số đó.',f'Hoành độ của ${V("AB")}$ là ${S(xb)}-{P(xa)}$. Nhân kết quả với ${S(k)}$ rồi trừ hoành độ ${S(vx)}$ của $\\vec v$.'],[
     (f'{k}*({xb}-({xa}))',f'Đây mới là hoành độ của ${S(k)}{V("AB")}$. Bạn còn phải trừ hoành độ của $\\vec v$.'),(f'{k}*({xb}-({xa}))+({vx})',f'Bạn đã cộng hoành độ của $\\vec v$. Đề yêu cầu trừ $\\vec v$.'),(f'({vx})-{k}*({xb}-({xa}))',f'Bạn đã lấy $\\vec v-{S(k)}{V("AB")}$. Thứ tự của phép trừ bị ngược.'),
     (f'({xb}-({xa}))-({vx})',f'Bạn quên nhân ${V("AB")}$ với ${S(k)}$.'),(f'{k}*({yb}-({ya}))-({vy})','Bạn đã tính tung độ. Đề hỏi hoành độ.'),(f'{k}*({xb}+({xa}))-({vx})',f'Hoành độ của ${V("AB")}$ là hiệu $x_B-x_A$, không phải tổng.'),(f'{k}*(({xb})-({xa})-({vx}))',f'Bạn đã nhân ${S(k)}$ cho cả $\\vec v$. Số ${S(k)}$ chỉ nhân với ${V("AB")}$.')],None,k*ab-vx)
@K('VT',r'\\perp\\vec v')
def f(c):
    a,ya,yb,p,q=c.Q(r'A\((-?\d+);(-?\d+)\) , B\(x;(-?\d+)\) và vectơ \\vec v=\((-?\d+);(-?\d+)\)'); d=yb-ya; ans=F(a*p-d*q,p)
    def md(t): return f'Với $x={S(t)}$ thì ${V("AB")}=({S(t-a)};{S(d)})$. Tích vô hướng với $\\vec v$ bằng ${S(p)}\\cdot {P(t-a)}+{P(q)}\\cdot {P(d)}={S(p*(t-a)+q*d)}$, khác $0$.'
    return [f'Hai vectơ vuông góc khi tích vô hướng của chúng bằng bao nhiêu?',f'${V("AB")}=({L(a)};{S(d)})$. Điều kiện vuông góc là ${V("AB")}\\cdot \\vec v=0$.',f'Lập phương trình ${S(p)}({L(a)})+{P(q)}\\cdot {P(d)}=0$ rồi tìm $x$.'],[],md,ans
def tich(x1,y1,x2,y2): return f'{P(x1)}\\cdot {P(x2)}+{P(y1)}\\cdot {P(y2)}'
@K('VT',r'Tính \\vec u\\cdot\\vec v \.')
def f(c):
    x1,y1,x2,y2=c.Q(r'\\vec u=\((-?\d+);(-?\d+)\) và \\vec v=\((-?\d+);(-?\d+)\)'); p,q=x1*x2,y1*y2; ans=p+q
    return (['Tích vô hướng của hai vectơ là một số. Bạn cần nhân những tọa độ nào với nhau?','Với $\\vec u=(x_1;y_1)$ và $\\vec v=(x_2;y_2)$ thì $\\vec u\\cdot\\vec v=x_1x_2+y_1y_2$.',f'Tính ${tich(x1,y1,x2,y2)}$. Chú ý dấu của từng tích trước khi cộng.'],[
     (f'({x1})*({x2})-({y1})*({y2})','Bạn đã trừ hai tích. Công thức là cộng: $x_1x_2+y_1y_2$.'),(f'({x1})*({y2})+({y1})*({x2})','Bạn đã nhân chéo. Phải nhân hoành độ với hoành độ, tung độ với tung độ.'),(f'({x1})*({y2})-({y1})*({x2})','Bạn đã nhân chéo rồi trừ. Phải nhân hoành độ với hoành độ, tung độ với tung độ rồi cộng.'),
     (f'({y1})*({y2})-({x1})*({x2})','Độ lớn hai tích đã đúng. Bạn nhầm dấu của tích hai hoành độ.'),(f'-({x1})*({x2})-({y1})*({y2})','Độ lớn đã đúng nhưng ngược dấu. Hai số cùng dấu có tích dương, trái dấu có tích âm.'),(p,f'Đây mới là tích hai hoành độ. Bạn còn phải cộng tích hai tung độ.'),(q,f'Đây mới là tích hai tung độ. Bạn còn phải cộng tích hai hoành độ.'),
     (f'({x1})+({y1})+({x2})+({y2})','Bạn đã cộng bốn tọa độ. Phải nhân từng cặp rồi mới cộng.')],
     lambda t:f'Tích hai hoành độ là ${S(p)}$. Nếu kết quả là ${S(t)}$ thì tích hai tung độ phải bằng ${S(t-p)}$, bạn nhân lại ${P(y1)}\\cdot {P(y2)}$ xem.',ans)
@K('VT',r'Tìm hoành độ của \\vec v')
def f(c):
    x,y,k=c.Q(r'\\vec u=\((-?\d+);(-?\d+)\) và \\vec v=(-?\d+)\\vec u')
    return ([f'Nhân một vectơ với một số thì từng tọa độ thay đổi thế nào?','Nếu $\\vec u=(x;y)$ thì $k\\vec u=(kx;ky)$.',f'Hoành độ của $\\vec u$ là ${S(x)}$. Nhân số này với ${S(k)}$, chú ý dấu.'],[
     (f'-({k})*({x})','Độ lớn đã đúng. Bạn xem lại dấu: hai số cùng dấu có tích dương, trái dấu có tích âm.'),(f'({k})+({x})',f'Bạn đã cộng ${S(k)}$ với ${S(x)}$. Phải nhân hai số này.'),(f'({k})*({y})','Bạn đã nhân tung độ của $\\vec u$. Đề hỏi hoành độ.'),(x,f'Đây là hoành độ của $\\vec u$. Bạn còn phải nhân với ${S(k)}$.'),(f'-({k})*({y})','Bạn đã dùng tung độ của $\\vec u$ và nhầm cả dấu. Đề hỏi hoành độ.'),(f'({x})-({k})',f'Bạn đã trừ hai số. Phải nhân ${S(x)}$ với ${S(k)}$.')],
     lambda t:f'Số ${S(t)}$ chia cho ${S(k)}$ không được ${S(x)}$. Bạn nhân lại ${P(k)}\\cdot {P(x)}$ xem.',k*x)
@K('VT',r'\(\\vec u\+\\vec v\)\\cdot\\vec u')
def f(c):
    a,b,p,q=c.Q(r'\\vec u=\((-?\d+);(-?\d+)\) , \\vec v=\((-?\d+);(-?\d+)\)'); sx,sy=a+p,b+q; ans=sx*a+sy*b
    return (['Bạn có thể cộng hai vectơ trước, rồi mới nhân vô hướng với $\\vec u$.',f'$\\vec u+\\vec v=({S(sx)};{S(sy)})$. Tích vô hướng bằng tổng của tích hai hoành độ và tích hai tung độ.',f'Tính ${tich(sx,sy,a,b)}$.'],[
     (f'({a})*({p})+({b})*({q})','Đây mới là $\\vec u\\cdot\\vec v$. Bạn còn phải cộng thêm $\\vec u\\cdot\\vec u$.'),(f'({a})^2+({b})^2','Đây mới là $\\vec u\\cdot\\vec u$. Bạn còn phải cộng thêm $\\vec u\\cdot\\vec v$.'),(f'({sx})*({a})-({sy})*({b})','Bạn nhầm dấu của tích hai tung độ. Công thức là $x_1x_2+y_1y_2$.'),
     (f'({sx})*({p})+({sy})*({q})','Bạn đã nhân với $\\vec v$. Đề yêu cầu nhân với $\\vec u$.'),(f'({sx})*({a})','Đây mới là tích hai hoành độ. Bạn còn phải cộng tích hai tung độ.'),(f'({a})^2+({b})^2-(({a})*({p})+({b})*({q}))','Bạn đã tính $(\\vec u-\\vec v)\\cdot\\vec u$. Đề cho dấu cộng.'),(f'({a})^2+({b})^2+({p})^2+({q})^2','Bạn đã cộng $\\vec u\\cdot\\vec u$ với $\\vec v\\cdot\\vec v$. Số hạng thứ hai phải là $\\vec v\\cdot\\vec u$.')],
     lambda t:f'Tách thành $\\vec u\\cdot\\vec u+\\vec v\\cdot\\vec u={S(a*a+b*b)}+{P(a*p+b*q)}$. Tổng này không bằng ${S(t)}$.',ans)
@K('VT',r'Tọa độ thứ nhất của \\vec u')
def f(c):
    a,b,d=c.Q(r'A\((-?\d+);-?\d+\) , B\((-?\d+);-?\d+\) , C\((-?\d+);-?\d+\)'); ya,yb,yc=[int(x) for x in re.search(r'A\(-?\d+;(-?\d+)\) , B\(-?\d+;(-?\d+)\) , C\(-?\d+;(-?\d+)\)',c.q).groups()]
    return ([f'Hai vectơ ${V("AB")}$ và ${V("BC")}$ nối tiếp nhau. Tổng của chúng là vectơ nào?',f'Theo quy tắc ba điểm, ${V("AB")}+{V("BC")}={V("AC")}$.',f'Tọa độ thứ nhất của ${V("AC")}$ bằng hoành độ của $C$ trừ hoành độ của $A$.'],[
     (f'({a})-({d})',f'Bạn đã lấy hoành độ $A$ trừ hoành độ $C$. Đó là tọa độ của ${V("CA")}$.'),(f'({b})-({a})',f'Đây là hoành độ của ${V("AB")}$. Bạn còn phải cộng hoành độ của ${V("BC")}$.'),(f'({d})-({b})',f'Đây là hoành độ của ${V("BC")}$. Bạn còn phải cộng hoành độ của ${V("AB")}$.'),(f'({yc})-({ya})','Đây là tọa độ thứ hai của $\\vec u$, tính từ các tung độ.'),
     (d,'Đây là hoành độ của điểm $C$. Tọa độ của vectơ phải lấy điểm cuối trừ điểm đầu.'),(f'({a})+({d})','Bạn đã cộng hai hoành độ. Tọa độ của vectơ là hiệu.'),(f'({b})-({d})',f'Đây là hoành độ của ${V("CB")}$. Đề cần ${V("AC")}$.')],
     lambda t:f'Thử cộng: hoành độ của ${V("AB")}$ là ${S(b-a)}$, của ${V("BC")}$ là ${S(d-b)}$. Tổng của chúng không phải ${S(t)}$.',d-a)
@K('VT',r'\\overrightarrow\{AB\}\+\\overrightarrow\{DC\}-')
def f(c):
    a,b=c.Q(r'AB=(\d+) cm và BC=(\d+) cm'); ans=round(math.sqrt(4*a*a+b*b))
    return ([f'Trong hình chữ nhật, ${V("DC")}$ bằng vectơ nào quen thuộc?',f'${V("DC")}={V("AB")}$ nên $\\vec u=2{V("AB")}-{V("BC")}$. Hai vectơ này vuông góc với nhau.',f'Độ dài $\\vec u$ là cạnh huyền của tam giác vuông có hai cạnh góc vuông $2\\cdot {S(a)}$ và ${S(b)}$.'],[
     (f'sqrt({a}^2+{b}^2)',f'Bạn mới tính một lần ${V("AB")}$. Cả ${V("AB")}$ và ${V("DC")}$ đều có mặt nên cạnh này phải là $2AB$.'),(f'2*{a}+{b}','Bạn đã cộng các độ dài. Hai vectơ vuông góc nên phải dùng định lí Pythagore.'),(b,f'Đây là độ dài $BC$. Phần ${V("AB")}+{V("DC")}$ không bằng $\\vec 0$.'),(f'2*{a}',f'Đây là độ dài của ${V("AB")}+{V("DC")}$. Bạn còn phải trừ ${V("BC")}$.'),
     (f'{a}+{b}','Bạn đã cộng hai cạnh. Hai vectơ vuông góc nên phải dùng định lí Pythagore.'),(f'sqrt(4*{a}^2+{b}^2)/2','Kết quả này chỉ bằng một nửa độ dài cần tìm.'),(f'abs(2*{a}-{b})','Bạn đã lấy hiệu hai độ dài. Hai vectơ vuông góc nên phải dùng định lí Pythagore.'),(f'abs({b}-2*{a})','Bạn đã lấy hiệu hai độ dài. Hai vectơ vuông góc nên phải dùng định lí Pythagore.')],
     lambda t:f'Cạnh huyền phải dài hơn cả hai cạnh góc vuông $2\\cdot {S(a)}$ và ${S(b)}$.' if t<=max(2*a,b) else f'Bình phương ${S(t)}^2$ khác $(2\\cdot {S(a)})^2+{S(b)}^2$.',ans)
@K('VT',r'cùng hướng với \\overrightarrow\{AO\}')
def f(c):
    a,b=c.Q(r'AB=(\d+) cm, BC=(\d+) cm'); d=round(math.hypot(a,b))
    return ([f'Vectơ cùng hướng với ${V("AO")}$ phải nằm trên đường thẳng nào?',f'Trên đường chéo $AC$ có ba điểm $A$, $O$, $C$. Hãy liệt kê các vectơ đi theo chiều từ $A$ đến $C$.',f'Các vectơ đó là ${V("AO")}$, ${V("OC")}$ và ${V("AC")}$. Tính $AC=\\sqrt{{{S(a)}^2+{S(b)}^2}}$ rồi cộng ba độ dài.'],[
     (f'sqrt({a}^2+{b}^2)',f'Bạn mới tính ${V("AC")}$, hoặc mới cộng ${V("AO")}$ với ${V("OC")}$. Cả ba vectơ đều cùng hướng.'),(f'3*sqrt({a}^2+{b}^2)',f'Bạn đã tính cả ba vectơ dài bằng $AC$. Hai vectơ ${V("AO")}$ và ${V("OC")}$ chỉ dài bằng nửa $AC$.'),(f'2*({a}+{b})','Đây là chu vi hình chữ nhật. Các cạnh không song song với đường chéo $AC$.'),
     (f'4*sqrt({a}^2+{b}^2)',f'Bạn đã tính cả những vectơ ngược hướng như ${V("CA")}$ và ${V("OA")}$.'),(f'1.5*sqrt({a}^2+{b}^2)',f'Bạn đã bỏ sót một trong hai vectơ ${V("AO")}$, ${V("OC")}$.')],None,2*d)
@K('VT',r'^Cho lục giác đều')
def f(c):
    a=c.Q(r'cạnh (\d+) cm')[0]
    return ([f'Trong lục giác đều, những đoạn nối hai đỉnh nào song song với $AB$?','Có ba đoạn cùng phương với $AB$: cạnh $AB$, cạnh $DE$ và đường chéo $CF$ đi qua tâm. Đường chéo này dài gấp đôi cạnh.',f'Với mỗi đoạn, chọn một chiều ngược với ${V("AB")}$. Cộng độ dài của ba vectơ đó.'],[
     (f'3*{a}','Bạn đã tính ba vectơ đều dài bằng cạnh. Vectơ nằm trên đường chéo $CF$ dài gấp đôi cạnh.'),(f'2*{a}',f'Bạn mới tính hai vectơ trên hai cạnh, hoặc mới tính vectơ trên đường chéo $CF$. Còn thiếu phần kia.'),(f'6*{a}','Số này lớn hơn tổng độ dài của ba đoạn $AB$, $DE$, $CF$. Mỗi đoạn chỉ cho một vectơ ngược hướng.'),(f'8*{a}',f'Bạn đã tính cả những vectơ cùng hướng với ${V("AB")}$.'),(a,'Đây mới là độ dài một vectơ trên một cạnh.')],None,4*a)
@K('VT',r'^Cho tam giác ABC có trọng tâm G \. Biết')
def f(c):
    p,q=c.Q(r'=(-?\d+)\\overrightarrow\{GA\}([+-]\d+)\\overrightarrow\{GC\}'); m,n=p-q,-q
    return ([f'Vế trái không có ${V("GC")}$. Bạn biểu diễn ${V("GC")}$ theo ${V("GA")}$ và ${V("GB")}$ được không?',f'Vì $G$ là trọng tâm nên ${V("GA")}+{V("GB")}+{V("GC")}=\\vec 0$. Suy ra ${V("GC")}=-{V("GA")}-{V("GB")}$.',f'Thay vào vế phải: hệ số của ${V("GA")}$ là ${S(p)}-{P(q)}$, hệ số của ${V("GB")}$ là số đối của ${S(q)}$. Cộng hai hệ số này.'],[
     (f'({p})-({q})',f'Đây mới là giá trị của $m$. Bạn còn phải cộng $n$, hệ số của ${V("GB")}$.'),(p,f'Đây là hệ số của ${V("GA")}$ trong đề. Khi thay ${V("GC")}$, hệ số này còn thay đổi.'),(f'({p})+2*({q})',f'Bạn đã thay ${V("GC")}={V("GA")}+{V("GB")}$. Thiếu dấu trừ ở cả hai vectơ.'),(f'({p})+({q})',f'Bạn đã cộng hai hệ số trong đề. Hệ số thứ hai là của ${V("GC")}$, chưa phải của ${V("GB")}$.'),(f'-({q})',f'Đây mới là giá trị của $n$. Bạn còn phải cộng $m$.'),(q,f'Đây là hệ số của ${V("GC")}$ trong đề. Bạn cần đổi sang ${V("GA")}$ và ${V("GB")}$.'),
     (f'2*({q})-({p})','Độ lớn đã đúng nhưng ngược dấu.'),(f'({q})-({p})','Đây là số đối của $m$.')],None,m+n)
@K('VT',r'^Hai người xuất phát')
def f(c):
    m=re.search(r'đi (\d+) chặng có độ dời mỗi chặng \\vec u\+(\d*)\\vec v , rồi (\d+) chặng có độ dời mỗi chặng \\vec u-(\d*)\\vec v',c.q); s,p,t,q=int(m[1]),int(m[2] or 1),int(m[3]),int(m[4] or 1); M=s+t; N=p*s-q*t
    return (['Độ dời của mỗi người là tổng các chặng. Hãy viết độ dời của người thứ nhất theo $\\vec u$ và $\\vec v$.','Hai vectơ $\\vec u$ và $\\vec v$ không cùng phương. Hai độ dời bằng nhau thì hệ số của $\\vec u$ bằng nhau, hệ số của $\\vec v$ cũng vậy.',f'Hệ số của $\\vec u$ là ${s}+{t}$. Hệ số của $\\vec v$ là ${s}\\cdot {p}-{t}\\cdot {q}$. Cộng hai hệ số này.'],[
     (f'{s}+{t}','Đây mới là giá trị của $m$. Bạn còn phải cộng $n$.'),(f'{p}*{s}-{q}*{t}','Đây mới là giá trị của $n$. Bạn còn phải cộng $m$.'),(f'{s}+{t}+{p}*{s}+{q}*{t}','Bạn đã cộng phần $\\vec v$ của chặng sau. Ở các chặng sau, $\\vec v$ mang dấu trừ.'),(f'{p}*{s}+{q}*{t}','Bạn mới tính hệ số của $\\vec v$ và còn nhầm dấu ở chặng sau.'),
     (f'{s}+{t}+{p}-{q}',f'Bạn quên nhân hệ số của $\\vec v$ với số chặng.'),(f'{s}+{t}-({p}*{s}-{q}*{t})','Bạn đã lấy $m-n$. Đề hỏi $m+n$.')],
     lambda v:f'Từ $m={S(M)}$ suy ra $n$ phải bằng ${S(v-M)}$. Hệ số của $\\vec v$ là ${s}\\cdot {p}-{t}\\cdot {q}$, không bằng số này.',M+N)
@K('VT',r'có độ dài lần lượt \d+ và \d+ \. Biết')
def f(c):
    m=re.search(r'lần lượt (\d+) và (\d+) \. Biết \|(\d*)\\vec u-(\d*)\\vec v\|\^2=(\d+) \. Tính \|(\d*)\\vec u\+(\d*)\\vec v\|',c.q); a,b,p,q,R,r,s=[int(x or 1) for x in m.groups()]; d=F(p*p*a*a+q*q*b*b-R,2*p*q); ans=r*r*a*a+s*s*b*b+2*r*s*d
    k=lambda n:'' if n==1 else S(n); T=lambda n,x:f'{S(n*n)}\\cdot {x}^2' if n>1 else f'{x}^2'
    return (['Bình phương độ dài một vectơ bằng tích vô hướng của nó với chính nó. Bạn còn thiếu đại lượng nào?',f'Khai triển: $|{k(p)}\\vec u-{k(q)}\\vec v|^2={T(p,a)}+{T(q,b)}-{S(2*p*q)}\\,\\vec u\\cdot\\vec v$.',f'Cho biểu thức trên bằng ${S(R)}$ để tìm $\\vec u\\cdot\\vec v$. Sau đó khai triển $|{k(r)}\\vec u+{k(s)}\\vec v|^2$ và thay vào.'],[
     (R,f'Đây là $|{k(p)}\\vec u-{k(q)}\\vec v|^2$ mà đề đã cho. Vectơ cần tính có hệ số và dấu khác.'),(float(r*r*a*a+s*s*b*b),'Bạn đã bỏ qua số hạng chứa $\\vec u\\cdot\\vec v$. Hai vectơ này không vuông góc.'),(float(r*r*a*a+s*s*b*b-2*r*s*d),'Bạn đã trừ số hạng chứa $\\vec u\\cdot\\vec v$. Trong vectơ cần tính là dấu cộng.'),
     (float(r*r*a*a+s*s*b*b+r*s*d),'Bạn quên hệ số $2$ ở số hạng chứa $\\vec u\\cdot\\vec v$.'),(float((r*a+s*b)**2),'Bạn đã cộng hai độ dài rồi bình phương. Cách này chỉ đúng khi hai vectơ cùng hướng.'),(a*a+b*b,'Bạn đã bỏ qua các hệ số và số hạng chứa $\\vec u\\cdot\\vec v$.'),(float(a*a+b*b+2*d),'Bạn đã tính $|\\vec u+\\vec v|^2$, quên hệ số trước vectơ.')],
     lambda t:f'Bạn tính lại $\\vec u\\cdot\\vec v$ trước: ${S(2*p*q)}\\,\\vec u\\cdot\\vec v={S(p*p*a*a+q*q*b*b)}-{S(R)}$. Thay vào khai triển thì không ra ${S(t)}$.',ans)
@K('VT',r'lớn hơn độ dài của')
def f(c):
    k,v,a=c.Q(r'\\vec u=(-?\d+)\\vec v và \|\\vec v\|=(\d+) \. Độ dài của (\d+)'); K_=abs(k); ans=a*(K_-1)*v
    return (['Độ dài của $k\\vec v$ liên hệ thế nào với độ dài của $\\vec v$?',f'$|k\\vec v|=|k|\\cdot|\\vec v|$. Dấu của $k$ chỉ đổi hướng, không đổi độ dài.',f'Tính $|\\vec u|={K_}\\cdot {v}$. Sau đó tính $|{a}\\vec u|$ và $|-{a}\\vec v|$ rồi lấy hiệu.'],[
     (f'{a}*{K_}*{v}',f'Đây là độ dài của ${a}\\vec u$. Bạn còn phải trừ độ dài của $-{a}\\vec v$.'),(f'{a}*{v}',f'Đây là độ dài của $-{a}\\vec v$. Đề hỏi hiệu hai độ dài.'),(f'{a}*({K_}+1)*{v}',f'Bạn đã cộng hai độ dài. Độ dài của $-{a}\\vec v$ là số dương nên khi tìm hiệu phải trừ.'),(f'({K_}-1)*{v}',f'Bạn đã so sánh $|\\vec u|$ với $|\\vec v|$. Còn phải nhân với ${a}$.'),(f'{K_}*{v}','Đây mới là độ dài của $\\vec u$.')],None,ans)
@K('VT',r'^Một lưới hình chữ nhật')
def f(c):
    m,n,r,u=c.Q(r'gồm (\d+) cột và (\d+) hàng ô vuông. .*phải (\d+) ô và lên (\d+) ô'); ans=(m+1-r)*(n+1-u)
    return (['Mỗi vectơ bằng $\\vec u$ được xác định khi biết điểm đầu. Điểm đầu có thể đặt ở những nút nào?',f'Lưới có ${m}$ cột ô nên có ${m+1}$ cột nút. Tương tự có ${n+1}$ hàng nút.',f'Đi sang phải ${r}$ ô mà vẫn trong lưới thì điểm đầu chỉ ở ${m+1}-{r}$ cột nút đầu. Làm tương tự với hàng rồi nhân.'],[
     (f'({m}-{r})*({n}-{u})',f'Bạn đã đếm theo số ô. Có ${m}$ cột ô nhưng có ${m+1}$ cột nút.'),(f'({m}+1)*({n}+1)','Đây là số mọi nút của lưới. Có những nút mà từ đó đi theo $\\vec u$ sẽ ra ngoài lưới.'),(f'2*({m}+1-{r})*({n}+1-{u})','Bạn đã tính cả những vectơ ngược hướng. Vectơ bằng $\\vec u$ phải cùng hướng với $\\vec u$.'),(f'{m}*{n}','Đây là số ô vuông của lưới. Bạn cần đếm số nút làm điểm đầu được.'),(f'({m}+1-{r})*({n}+1-{u})-1','Đề tính cả $\\vec u$ nên không được bớt đi một.')],None,ans)
@K('VT',r'^Tam giác ABC có trọng tâm G\(')
def f(c):
    gx,gy,ax,ay,bx,by=c.Q(r'G\((-?\d+);(-?\d+)\) , đỉnh A\((-?\d+);(-?\d+)\) và \\overrightarrow\{BC\}=\((-?\d+);(-?\d+)\)'); mx,my=F(3*gx-ax,2),F(3*gy-ay,2); sm=mx+my; sb=F(bx+by,2); ans=sm+sb
    e=[(sm-sb,'Đây là tổng tọa độ của điểm $B$. Đề hỏi điểm $C$.'),(sm,'Đây là tổng tọa độ của trung điểm $M$ của $BC$. Từ $M$ bạn còn phải đi thêm nửa vectơ $\\overrightarrow{BC}$.'),(sm+2*sb,'Bạn đã cộng cả vectơ $\\overrightarrow{BC}$. Từ trung điểm $M$ đến $C$ chỉ là một nửa vectơ này.'),(gx+gy,'Đây là tổng tọa độ của trọng tâm $G$.'),(F(gx+gy)+sb,'Bạn đã đi từ trọng tâm $G$. Phải đi từ trung điểm $M$ của $BC$.'),(ax+ay,'Đây là tổng tọa độ của đỉnh $A$.'),(3*(gx+gy)-ax-ay,'Đây là tổng tọa độ của cả $B$ và $C$ cộng lại.')]
    if sb==0: e=[x for x in e if x[0]!=ans]
    return (['Biết trọng tâm và một đỉnh, bạn tìm được trung điểm $M$ của cạnh đối diện.',f'Vì $\\overrightarrow{{AM}}=\\dfrac{{3}}{{2}}\\overrightarrow{{AG}}$ nên tìm được $M$. Điểm $C$ thỏa $\\overrightarrow{{MC}}=\\dfrac{{1}}{{2}}\\overrightarrow{{BC}}$.',f'Tọa độ $M$ là $\\left(\\dfrac{{3\\cdot {P(gx)}-{P(ax)}}}{{2}};\\dfrac{{3\\cdot {P(gy)}-{P(ay)}}}{{2}}\\right)$. Cộng thêm nửa tọa độ của $\\overrightarrow{{BC}}$ rồi lấy tổng.'],e,
     lambda t:f'Ba đỉnh có tổng tọa độ bằng $3\\cdot {P(gx+gy)}={S(3*(gx+gy))}$. Nếu $C$ có tổng ${S(t)}$ thì $B$ có tổng ${S(3*(gx+gy)-ax-ay-t)}$, không khớp với $\\overrightarrow{{BC}}$.',ans)
@K('VT',r'^Tam giác ABC vuông tại A')
def f(c):
    a,b=c.Q(r'AB=(\d+) cm và AC=(\d+) cm'); d=round(math.hypot(a,b))
    return ([f'Hai vectơ ${V("PC")}$ và ${V("PB")}$ có chung điểm đầu $P$. Hiệu của chúng là vectơ nào?',f'Quy tắc hiệu cho ${V("PC")}-{V("PB")}={V("BC")}$. Kết quả không phụ thuộc vị trí của $P$.',f'$BC$ là cạnh huyền của tam giác vuông có hai cạnh góc vuông ${S(a)}$ cm và ${S(b)}$ cm.'],[
     (f'{a}+{b}','Bạn đã cộng hai cạnh góc vuông. Cạnh huyền tính theo định lí Pythagore.'),(f'abs({a}-{b})','Bạn đã lấy hiệu hai cạnh góc vuông. Hiệu của hai vectơ ở đây là vectơ $\\overrightarrow{BC}$.'),(b,'Đây là độ dài $AC$. Vectơ hiệu là $\\overrightarrow{BC}$.'),(a,'Đây là độ dài $AB$. Vectơ hiệu là $\\overrightarrow{BC}$.'),(f'{a}^2+{b}^2','Đây là $BC^2$. Bạn còn phải lấy căn bậc hai.')],
     lambda t:f'Bình phương ${S(t)}^2$ không bằng ${S(a)}^2+{S(b)}^2$.',d)
@K('VT',r'tính PX\^2')
def f(c):
    A=c.Q(r'A\((-?\d+);(-?\d+)\) , B\((-?\d+);(-?\d+)\) và C\((-?\d+);(-?\d+)\)'); p=c.Q(r'P\((-?\d+);(-?\d+)\)'); X=F(A[0]+A[2]+A[4],3); Y=F(A[1]+A[3]+A[5],3); dx,dy=X-p[0],Y-p[1]
    return (['Điểm $X$ thỏa điều kiện này là điểm đặc biệt nào của tam giác $ABC$?','$X$ là trọng tâm tam giác $ABC$. Tọa độ của nó là trung bình cộng tọa độ ba đỉnh.',f'Tính $X$ rồi dùng $PX^2=(x_X-{P(p[0])})^2+(y_X-{P(p[1])})^2$.'],[
     (dx*dx,'Bạn mới tính bình phương chênh lệch hoành độ. Còn phải cộng bình phương chênh lệch tung độ.'),(dy*dy,'Bạn mới tính bình phương chênh lệch tung độ. Còn phải cộng bình phương chênh lệch hoành độ.'),((X+p[0])**2+dy*dy,f'Bạn nhầm dấu khi trừ hoành độ của $P$. Trừ ${P(p[0])}$ thì thành cộng.' if p[0]<0 else 'Bạn đã cộng hoành độ của $P$ thay vì trừ.'),(X*X+Y*Y,'Đây là $OX^2$, tính từ gốc tọa độ. Đề hỏi khoảng cách từ $P$.'),((dx+dy)**2,'Bạn đã cộng hai chênh lệch rồi mới bình phương. Phải bình phương từng số rồi cộng.'),(dx+dy,'Bạn chưa bình phương hai chênh lệch.'),(dx*dx-dy*dy,'Bạn đã trừ hai bình phương. Công thức khoảng cách là cộng.')],
     lambda t:f'Bạn tính lại tọa độ trọng tâm: tổng ba hoành độ là ${S(A[0]+A[2]+A[4])}$, tổng ba tung độ là ${S(A[1]+A[3]+A[5])}$, rồi chia mỗi số cho $3$.',dx*dx+dy*dy)
@K('VT',r'chia đoạn thành ba phần bằng nhau')
def f(c):
    a,b,p,q=c.Q(r'P\((-?\d+);(-?\d+)\) và Q\((-?\d+);(-?\d+)\)'); ans=2*p-a+2*q-b
    return (['Bốn điểm theo thứ tự $A,P,Q,B$ cách đều nhau. Vectơ $\\overrightarrow{QB}$ bằng vectơ nào đã tính được?','Vì $AP=PQ=QB$ và cùng hướng nên $\\overrightarrow{QB}=\\overrightarrow{PQ}$. Như vậy $Q$ là trung điểm của $PB$.',f'Tính $\\overrightarrow{{PQ}}$ rồi cộng vào tọa độ của $Q({S(p)};{S(q)})$ để có $B$. Sau đó cộng hai tọa độ của $B$.'],[
     (f'({p})+({q})','Đây là tổng tọa độ của $Q$. Từ $Q$ đến $B$ còn một đoạn nữa.'),(f'2*({a})-({p})+2*({b})-({q})','Đây là tổng tọa độ của điểm $A$. Đề hỏi điểm $B$.'),(f'({a})+({b})','Đây là tổng tọa độ của $P$.'),(f'({p})+({q})+2*(({p})-({a})+({q})-({b}))','Bạn đã cộng vectơ $\\overrightarrow{PQ}$ hai lần từ $Q$. Từ $Q$ đến $B$ chỉ có một phần.'),(f'({p})-({a})+({q})-({b})','Đây là tổng tọa độ của vectơ $\\overrightarrow{PQ}$. Bạn còn phải cộng vào tọa độ của $Q$.'),(f'({a})+({b})+({p})+({q})','Bạn đã cộng tọa độ của $P$ và $Q$.')],
     lambda t:f'$Q$ là trung điểm của $PB$ nên tổng tọa độ của $P$ và $B$ gấp đôi của $Q$. Thử: ${P(a+b)}+{P(t)}$ khác $2\\cdot {P(p+q)}$.',ans)
@K('VT',r'^Vectơ \\vec u dài')
def f(c):
    m=re.search(r'dài (\d+) đơn vị. Đặt \\vec v=(-?\d+)\\vec u và \\vec w=(-?\d+)\\vec v',c.q); a,k,l=[int(x) for x in m.groups()]; k0,l0=k,l; k,l=abs(k),abs(l)
    return (['Độ dài của $k\\vec u$ bằng độ dài của $\\vec u$ nhân với số nào?','$|k\\vec u|=|k|\\cdot|\\vec u|$. Độ dài không bao giờ âm.',f'Tính $|\\vec v|={k}\\cdot {a}$ trước. Sau đó nhân tiếp với ${l}$.'],[
     (f'{l}*{a}',f'Bạn đã nhân ${l}$ với độ dài của $\\vec u$. Vectơ $\\vec w$ gấp ${l}$ lần $\\vec v$, không phải $\\vec u$.' if l0>0 else f'Bạn mới nhân $|\\vec u|$ với ${l}$ mà bỏ qua hệ số của $\\vec v$.'),(f'{k}*{a}','Đây mới là độ dài của $\\vec v$. Bạn còn phải nhân tiếp để có $\\vec w$.'),(f'({k}+{l})*{a}',f'Bạn đã cộng hai hệ số ${k}$ và ${l}$. Nhân liên tiếp thì phải nhân hai hệ số với nhau.'),
     (f'abs({l}-{k})*{a}',f'Bạn đã cộng hai hệ số có dấu. Nhân liên tiếp thì phải nhân hai hệ số với nhau.'),(f'{k}*{l}',f'Bạn mới nhân hai hệ số. Còn phải nhân với độ dài ${a}$ của $\\vec u$.'),(f'-{k}*{l}*{a}','Độ dài không thể âm. Phải lấy giá trị tuyệt đối của hệ số.')],
     lambda t:'Độ dài không thể âm. Phải lấy giá trị tuyệt đối của hệ số.' if t<0 else f'Độ dài của $\\vec w$ là một bội của ${S(a)}$. Số ${S(t)}$ không chia hết cho ${S(a)}$.' if t%a else None,k*l*a)
if __name__=='__main__': chay('VT','ra-VT-T.txt')
