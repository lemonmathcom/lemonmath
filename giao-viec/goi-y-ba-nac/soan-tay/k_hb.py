from kb import *
@K('HB',r'P\(x\)\\ge Q\(x\)')
def f(c):
    a,b=c.E(r'\(x ?([+-]\d+)\)\(x ?([+-]\d+)\)'); r1,r2=sorted((-a,-b)); lo,hi=c.Q(r'từ (-?\d+) đến (-?\d+)')
    tot=hi-lo+1; ins=r2-r1-1; ans=(r1-lo+1)+(hi-r2+1)
    return ([ 'Muốn so sánh $P(x)$ với $Q(x)$, bạn nên xét dấu của biểu thức nào?',
     f'$P(x)\\ge Q(x)$ tương đương $P(x)-Q(x)\\ge 0$. Thu gọn hiệu này rồi phân tích thành $({L(r1)})({L(r2)})$.',
     f'Hệ số của $x^2$ dương nên hiệu không âm ở ngoài hai nghiệm, kể cả hai nghiệm. Đếm số nguyên từ ${S(lo)}$ đến ${S(r1)}$, rồi từ ${S(r2)}$ đến ${S(hi)}$.'],
     [(ans-2,f'Bạn đã bỏ ${S(r1)}$ và ${S(r2)}$. Tại hai số này hai vế bằng nhau, mà dấu $\\ge$ nhận cả trường hợp bằng.'),
      (ins,f'Đây là số các số nguyên nằm giữa ${S(r1)}$ và ${S(r2)}$. Ở đó $P(x)-Q(x)$ âm nên không thỏa.'),
      (ins+2,f'Bạn đang đếm các số nguyên từ ${S(r1)}$ đến ${S(r2)}$. Ở giữa hai nghiệm $P(x)-Q(x)$ âm, phải lấy phía ngoài.'),
      (tot,f'Đây là số mọi số nguyên từ ${S(lo)}$ đến ${S(hi)}$. Thử một số nằm giữa hai nghiệm, bạn sẽ thấy nó không thỏa.')],
     None,ans)
@K('HB',r'đúng hai nghiệm phân biệt')
def f(c):
    p,hi,lo=c.E(r'đến (-?\d+) , lấy cả(?:.*?)dưới (-?\d+)')[0:1]+c.E(r'đến (-?\d+) , lấy cả')+c.E(r'cận dưới (-?\d+)'); ans=hi-lo
    return (['Mỗi nhánh là một hàm bậc nhất đồng biến. Một giá trị $y$ gặp mỗi nhánh nhiều nhất mấy lần?',
     'Phương trình có hai nghiệm khi $y$ thuộc cả hai tập giá trị. Bạn tìm tập giá trị của từng nhánh.',
     f'Nhánh đầu lấy mọi $y\\le {S(hi)}$. Nhánh sau lấy mọi $y>{S(lo)}$. Đếm số nguyên trong phần chung.'],
     [(ans+1,f'Bạn đã tính cả $y={S(lo)}$. Nhánh sau chỉ xét $x$ lớn hơn mốc, nên không đạt giá trị ${S(lo)}$.'),
      (ans-1,f'Bạn đã bỏ $y={S(hi)}$. Nhánh đầu nhận cả mốc của $x$, nên đạt đúng giá trị ${S(hi)}$.'),
      (ans+2,f'Số này lấy dư hai giá trị. Phần chung chỉ gồm các số nguyên lớn hơn ${S(lo)}$ và không quá ${S(hi)}$.')],None,ans)
@K('HB',r'Tính f\(\d+\)-f\(\d+\)')
def f(c):
    a,p,q,b,_=c.Q(r'cases\}(-?\d+)x,&x\\le(-?\d+),\\\\(-?\d+)\+(-?\d+)\(x-(\d+)'); u,v=c.Q(r'f\((-?\d+)\)-f\((-?\d+)\)')
    fu=q+b*(u-p); fv=a*v; ans=fu-fv
    return ([f'Hai số ${S(u)}$ và ${S(v)}$ nằm về hai phía của mốc ${S(p)}$. Mỗi số dùng nhánh nào?',
      f'Vì ${S(v)}\\le {S(p)}$ nên $f({S(v)})={S(a)}\\cdot {S(v)}$. Vì ${S(u)}>{S(p)}$ nên dùng nhánh thứ hai cho $f({S(u)})$.',
      f'Tính $f({S(u)})={S(q)}+{S(b)}({S(u)}-{S(p)})$ rồi trừ đi ${S(fv)}$.'],
      [(f'{a}*{u}-{a}*{v}',f'Bạn đã dùng nhánh đầu cho cả hai số. Số ${S(u)}$ lớn hơn ${S(p)}$ nên phải thay vào nhánh thứ hai.'),
       (f'{b}*({u}-{v})',f'Bạn đã lấy hệ số ${S(b)}$ cho cả đoạn từ ${S(v)}$ đến ${S(u)}$. Hệ số này chỉ dùng từ mốc ${S(p)}$ trở đi.'),
       (f'{q}+{b}*({u}-{p})',f'Đây mới là $f({S(u)})$. Bạn còn phải trừ $f({S(v)})$.'),
       (f'{a}*{u}',f'Bạn đã tính ${S(a)}\\cdot {S(u)}$, tức là thay ${S(u)}$ vào nhánh đầu và chưa trừ $f({S(v)})$.'),
       (f'{q}+{b}*({u}-{p})+{a}*{v}',f'Bạn đã cộng hai giá trị. Đề hỏi hiệu $f({S(u)})-f({S(v)})$.'),
       (f'{a}+{b}',f'Bạn đã cộng hai hệ số góc. Cần tính riêng từng giá trị rồi trừ.'),
       (f'{b}*({u}-{p})',f'Đây chỉ là phần tăng từ $x={S(p)}$ đến $x={S(u)}$. Còn phần từ $x={S(v)}$ đến $x={S(p)}$ nữa.'),
       (f'{q}+{b}*({u}-{p})-{v}',f'Bạn đã trừ ${S(v)}$ thay vì trừ $f({S(v)})$.')],
      lambda v_:f'Thử lại: $f({S(v)})={S(fv)}$. Nếu hiệu bằng ${S(v_)}$ thì $f({S(u)})$ phải bằng ${S(v_+fv)}$, trong khi nhánh sau cho số khác.' ,ans)
@K('HB',r'bội nguyên của \d+ mà tại đó')
def f(c):
    m=re.search(r'tức (-?\d+)\\lt x\\lt (-?\d+)',c.e); a,b=int(m[1]),int(m[2]); d=c.Q(r'bội nguyên của (\d+)')[0]
    ans=len([x for x in range(a+1,b) if x%d==0]); lg=c.Q(r'tam thức (-?\d+)')[0]
    return (['Tam thức đã ở dạng tích. Hệ số đứng đầu mang dấu gì, và tích hai nhân tử phải mang dấu gì?',
      f'Hệ số ${S(lg)}$ âm nên tam thức dương khi $x$ nằm giữa hai nghiệm ${S(a)}$ và ${S(b)}$.',
      f'Đặt $x={d}j$ với $j$ nguyên. Tìm các $j$ thỏa ${S(a)}<{d}j<{S(b)}$ rồi đếm.'],
      [(b-a-1,f'Đây là số mọi số nguyên nằm giữa ${S(a)}$ và ${S(b)}$. Đề chỉ đếm những số chia hết cho ${d}$.'),
       (ans-1,f'Bạn đếm sót một số. Hãy viết lần lượt các bội của ${d}$ lớn hơn ${S(a)}$ và nhỏ hơn ${S(b)}$'+(', nhớ cả số $0$.' if a<0<b else '.')),
       (ans+1,f'Bạn đếm dư một số. Tại hai nghiệm ${S(a)}$ và ${S(b)}$ tam thức bằng $0$, còn ngoài khoảng đó nó âm.')],None,ans)
@K('HB',r'thỏa \(x-?\+?\d+\)\(x[+-]\d+\)\\leq 0')
def f(c):
    lo,hi,a,b=c.Q(r'\[(-?\d+);(-?\d+)\] thỏa \(x([+-]\d+)\)\(x([+-]\d+)\)'); a,b=sorted((-a,-b)); l,h=max(lo,a),min(hi,b); ans=h-l+1
    return ([f'Tích $({L(a)})({L(b)})$ không dương khi $x$ nằm ở đâu so với hai nghiệm?',
      f'Bất phương trình cho ${S(a)}\\le x\\le {S(b)}$. Kết hợp với điều kiện $x$ thuộc $[{S(lo)};{S(hi)}]$.',
      f'Phần chung là đoạn từ ${S(l)}$ đến ${S(h)}$. Số số nguyên của một đoạn bằng số cuối trừ số đầu rồi cộng $1$.'],
      [(ans-1,f'Bạn đã lấy ${S(h)}-{P(l)}$ mà quên cộng $1$. Cả hai đầu mút đều được tính.'),
       (b-a+1,f'Bạn đếm mọi số nguyên từ ${S(a)}$ đến ${S(b)}$. Trong đó có số nằm ngoài đoạn $[{S(lo)};{S(hi)}]$.'),
       (hi-lo+1,f'Đây là số mọi số nguyên của đoạn $[{S(lo)};{S(hi)}]$. Có số làm tích dương nên phải bỏ bớt.'),
       (ans+1,f'Bạn đếm dư một số. Số nguyên ngay ngoài đoạn từ ${S(l)}$ đến ${S(h)}$ không thỏa cả hai điều kiện.'),
       (ans-2,f'Bạn đã bỏ cả hai đầu mút ${S(l)}$ và ${S(h)}$. Dấu $\\leq$ và đoạn đóng cho phép lấy cả hai.'),
       (ans+2,f'Số này dư hai số nguyên. Chỉ được lấy từ ${S(l)}$ đến ${S(h)}$.')],None,ans)
@K('HB',r'^Giải phương trình \\sqrt\{x\+?-?\d*\}-\\sqrt')
def f(c):
    p,q,d=c.Q(r'\\sqrt\{x([+-]\d+)\}-\\sqrt\{(-?\d+)-x\}=(\d+)'); s=p+q
    sol=[x for x in range(-p,q+1) if eq(math.sqrt(x+p)-math.sqrt(q-x),d)]; ans=sol[0]
    def md(v):
        if v+p<0: return f'Với $x={S(v)}$, căn thứ nhất là $\\sqrt{{{S(v+p)}}}$ nên không xác định.'
        if q-v<0: return f'Với $x={S(v)}$, căn thứ hai là $\\sqrt{{{S(q-v)}}}$ nên không xác định.'
        a,b=math.sqrt(v+p),math.sqrt(q-v)
        if abs(a-round(a))<1e-9 and abs(b-round(b))<1e-9:
            g=f'Thay $x={S(v)}$, vế trái bằng ${S(a)}-{S(b)}={S(a-b)}$, khác ${S(d)}$.'
            return g+(' Số này xuất hiện do bình phương mà chưa thử lại.' if eq(b-a,d) or eq(abs(a-b),d) or eq(a+b,abs(d)) else '')
        return f'Thay $x={S(v)}$, vế trái là $\\sqrt{{{S(v+p)}}}-\\sqrt{{{S(q-v)}}}$, không bằng ${S(d)}$.'
    return (['Hai căn liên hệ với nhau thế nào? Thử tính tổng hai biểu thức dưới dấu căn.',
      f'Đặt $V=\\sqrt{{{S(q)}-x}}\\ge 0$. Khi đó căn thứ nhất bằng $V+{S(d)}$, còn tổng bình phương hai căn bằng ${S(s)}$.',
      f'Giải $(V+{S(d)})^2+V^2={S(s)}$, chỉ nhận $V\\ge 0$. Sau đó tính $x={S(q)}-V^2$.'],[],md,ans)
@K('HB',r'\\sqrt\{x[+-]?\d*\}=x-\d+ trên tập số thực')
def f(c):
    m=re.search(r'\\sqrt\{x([+-]\d+)?\}=x-(\d+)',c.q); p=int(m[1] or 0); k=int(m[2])
    sol=[x for x in range(k,400) if x+p==(x-k)**2]; ans=sum(sol); rad='x' if p==0 else L(-p)
    ex=[x for x in range(-400,400) if x+p==(x-k)**2 and x<k]
    def md(v):
        if v==k: return f'Thay $x={S(k)}$, vế phải bằng $0$ còn vế trái là $\\sqrt{{{S(k+p)}}}$ khác $0$.'
        if v+p>=0:
            r=math.sqrt(v+p); return f'Thay $x={S(v)}$, vế phải bằng ${S(v-k)}$ còn vế trái là $\\sqrt{{{S(v+p)}}}'+(f'={S(r)}$.' if abs(r-round(r))<1e-9 else '$. Hai vế không bằng nhau.')
        return f'Với $x={S(v)}$, biểu thức dưới căn âm nên không thể là nghiệm.'
    e=[(sum(sol)+sum(ex),f'Bạn đã cộng cả $x={S(ex[0])}$. Tại đó vế phải bằng ${S(ex[0]-k)}<0$ nên số này bị loại.')] if ex else []
    if len(sol)==1: e+=[(f'2*{ans}',f'Bạn đã tính nghiệm hai lần. Sau khi loại nghiệm không thỏa điều kiện thì chỉ còn một nghiệm.')]
    return (['Căn bậc hai không âm. Vậy vế phải phải thỏa điều kiện gì?',
      f'Với điều kiện $x\\ge {S(k)}$, bình phương hai vế được ${rad}=({L(k)})^2$.',
      f'Đặt $t={L(k)}\\ge 0$, phương trình thành $t^2-t={S(k+p)}$. Tìm $t$, bỏ giá trị âm rồi đổi về $x$.'],e,md,ans)
@K('HB',r'có hai nghiệm -?\d+ và -?\d+ , và có giá trị lớn nhất')
def f(c):
    r1,r2,M,k=c.Q(r'nghiệm (-?\d+) và (-?\d+) , và có giá trị lớn nhất ([\d\\,]+) .*f\(x\)\\ge ([\d\\,]+)'); h=(r1+r2)//2; w=r2-h; a=M//(w*w); o=round(math.sqrt((M-k)/a)); ans=2*o+1
    return (['Biết hai nghiệm, bạn tìm được hoành độ đỉnh bằng cách nào?',
      f'Hoành độ đỉnh $h$ là trung điểm của ${S(r1)}$ và ${S(r2)}$. Viết $f(x)={S(M)}-a(x-h)^2$ rồi dùng $f({S(r2)})=0$ để tìm $a$.',
      f'Được $a={S(a)}$. Giải $({L(h)})^2\\le \\dfrac{{{S(M)}-{S(k)}}}{{{S(a)}}}$ rồi đếm số nguyên, nhớ tính cả hoành độ đỉnh.'],
      [(f'2*{o}',f'Bạn đã đếm ${S(o)}$ số ở mỗi bên đỉnh nhưng quên chính số $x={S(h)}$.'),
       (f'2*{w}+1',f'Đây là số các số nguyên từ ${S(r1)}$ đến ${S(r2)}$, tức là khi $f(x)\\ge 0$. Đề cần $f(x)\\ge {S(k)}$.'),
       (f'{o}+1','Bạn mới đếm một phía của trục đối xứng, kể cả đỉnh. Phía bên kia cũng có chừng ấy số nữa.'),
       (f'2*{w}-1',f'Đây là số các số nguyên nằm giữa hai nghiệm. Đề cần $f(x)\\ge {S(k)}$ chứ không phải $f(x)>0$.')],
     lambda t:f'${S(t)}$ là số chẵn. Đỉnh có hoành độ nguyên $x={S(h)}$ và hai phía đối xứng nhau, nên số các số nguyên phải lẻ.' if t%2==0 else None,ans)
@K('HB',r'^Lợi nhuận khi bán x sản phẩm')
def f(c):
    M,a,v,n=c.Q(r'P\(x\)=([\d\\,]+)-(\d+)\(2x-(\d+)\)\^2 .*theo lô (\d+) sản'); lo=n*((v//2)//n); hi=lo+n
    g=lambda x:M-a*(2*x-v)**2; x=max((lo,hi),key=g); y=lo if x==hi else hi; ans=g(x)
    return ([f'Biểu thức $(2x-{S(v)})^2$ càng nhỏ thì $P(x)$ càng lớn. Nhưng $x$ có được lấy tùy ý không?',
      f'Bình phương nhỏ nhất khi $x$ gần $\\dfrac{{{S(v)}}}{{2}}$ nhất. Chọn trong các bội của ${n}$ hai số kề giá trị này.',
      f'So sánh $P({S(lo)})$ với $P({S(hi)})$ rồi lấy số lớn hơn.'],
      [(M,f'Để đạt ${S(M)}$ phải có $2x={S(v)}$. Khi đó $x$ không phải số nguyên, càng không phải bội của ${n}$.'),
       (f'{M}-{a}*(2*{y}-{v})^2',f'Đây là $P({S(y)})$. Bội còn lại kề đỉnh là ${S(x)}$ cho ít bị trừ hơn.')],
      lambda t:f'Nếu $P(x)={S(t)}$ thì $(2x-{S(v)})^2=\\dfrac{{{S(M-t)}}}{{{S(a)}}}$. Không có bội nào của ${n}$ cho giá trị này.' ,ans)
@K('HB',r'có cùng tung độ tại hai hoành độ')
def f(c):
    zl,zr,y,x1,kn,x2=c.Q(r'hoành độ (-?\d+) và (-?\d+) . Tung độ đỉnh là (-?\d+) . Biết tung độ tại x=(-?\d+) là (-?\d+) . Tính tung độ tại x=(-?\d+)'); h=(zl+zr)//2; a=(kn-y)//(x1-h)**2; ans=y+a*(x2-h)**2
    Y=f'+{S(y)}' if y>0 else S(y) if y<0 else ''
    return (['Hai điểm cùng tung độ đối xứng qua trục của parabol. Trục đi qua hoành độ nào?',
      f'Trục đối xứng là $x={S(h)}$. Vì tung độ đỉnh là ${S(y)}$ nên $y=a({L(h)})^2{Y}$.',
      f'Thay $x={S(x1)}$ và $y={S(kn)}$ để tìm $a$. Sau đó thay $x={S(x2)}$.'],
      [(kn,f'Đây là tung độ tại $x={S(x1)}$. Hai số ${S(x1)}$ và ${S(x2)}$ cách trục $x={S(h)}$ những khoảng khác nhau.'),
       (y,f'Đây là tung độ đỉnh, chỉ đạt tại $x={S(h)}$. Đề hỏi tại $x={S(x2)}$.'),
       (f'{a}*({x2}-({h}))^2',f'Bạn đã tính $a({L(h)})^2$ mà quên cộng tung độ đỉnh ${S(y)}$.')],
      lambda t:f'Nếu tung độ tại $x={S(x2)}$ là ${S(t)}$ thì $a=\\dfrac{{{S(t-y)}}}{{{S((x2-h)**2)}}}$. Giá trị này không khớp với tung độ ${S(kn)}$ tại $x={S(x1)}$.',ans)
@K('HB',r'^Phương trình x-?\+?\d*-\d+\\sqrt')
def f(c):
    m=re.search(r'x([+-]\d+)-(\d+)\\sqrt\{x[+-]\d+\}\+(\d+)=0',c.q); h=-int(m[1]); s=int(m[2]); p=int(m[3]); t1=(s-round(math.sqrt(s*s-4*p)))//2; t2=s-t1; ans=2*h+t1**2+t2**2
    return ([f'Biểu thức ${L(h)}$ xuất hiện hai lần. Đặt ẩn phụ nào để mất dấu căn?',
      f'Đặt $t=\\sqrt{{{L(h)}}}\\ge 0$ thì ${L(h)}=t^2$. Phương trình thành $t^2-{S(s)}t+{S(p)}=0$.',
      f'Tìm hai giá trị $t$, rồi đổi về $x={S(h)}+t^2$ cho từng giá trị trước khi cộng.'],
      [(f'{t1}+{t2}+2*{h}',f'Bạn đã lấy $x={S(h)}+t$. Vì $t$ là căn bậc hai nên phải là $x={S(h)}+t^2$.'),
       (f'{t1}^2+{t2}^2',f'Bạn mới cộng hai giá trị $t^2={L(h)}$. Mỗi nghiệm còn phải cộng thêm ${S(h)}$.'),
       (f'{h}+{t1}*{t2}',f'Bạn đã dùng tích hai giá trị $t$. Đề hỏi tổng hai nghiệm $x$.'),
       (f'{t1}^2+{t2}^2+{h}',f'Bạn mới cộng ${S(h)}$ một lần. Có hai nghiệm nên phải cộng hai lần.'),
       (f'{t1}+{t2}',f'Đây là tổng hai giá trị của $t$, chưa phải tổng hai nghiệm $x$.')],None,ans)
@K('HB',r'^Trên parabol y=')
def f(c):
    h,xa=c.Q(r'\(x([+-]\d+)\)\^2.*hoành độ (-?\d+) '); h=-h; k=xa-h; ans=h-k
    return ['Hai điểm khác nhau của parabol có cùng tung độ thì nằm thế nào so với trục đối xứng?', f'Trục đối xứng của $y=a({L(h)})^2+c$ là $x={S(h)}$. Hai điểm $A$ và $B$ đối xứng nhau qua đường này.', f'Điểm $A$ cách trục $|{S(xa)}-{P(h)}|$ đơn vị. Đi sang phía bên kia trục đúng chừng ấy đơn vị.'],[
      (h,f'${S(h)}$ là hoành độ của đỉnh. Đỉnh có tung độ khác với $A$.'),(xa,'Đây là hoành độ của chính điểm $A$. Đề yêu cầu $B$ khác $A$.'),
      (f'-{xa}',f'Bạn đã lấy đối xứng qua trục tung. Trục đối xứng của parabol này là $x={S(h)}$.'),
      (f'-{h}-{k}',f'Bạn đã lấy số đối của ${S(xa)}$, tức là đối xứng qua trục tung. Trục của parabol là $x={S(h)}$.')],None,ans
@K('HB',r'^Trục đối xứng của parabol')
def f(c):
    m=re.search(r'y=(-?\d*)x\^2 ?([+-]) ?(\d*)x ?([+-]) ?(\d+)',c.q); a=int(m[1]) if m[1] not in('','-') else (-1 if m[1] else 1); b=int(m[3] or 1)*(1 if m[2]=='+' else -1); d=int(m[5])*(1 if m[4]=='+' else -1); ans=F(-b,2*a)
    return ['Phương trình trục đối xứng chỉ phụ thuộc hai hệ số nào của parabol?','Parabol $y=ax^2+bx+c$ có trục đối xứng $x=-\\dfrac{b}{2a}$.',f'Ở đây $a={S(a)}$ và $b={S(b)}$. Thay vào công thức, chú ý dấu trừ đứng trước phân số.'],[
      (f'{b}/(2*({a}))','Độ lớn đã đúng. Bạn quên dấu trừ trong công thức $-\\dfrac{b}{2a}$.'),(f'-({b})/({a})','Bạn đã chia cho $a$ thay vì chia cho $2a$.'),
      (d,f'${S(d)}$ là hệ số tự do, tức tung độ giao điểm với trục tung. Trục đối xứng không phụ thuộc số này.'),(f'{b}/({a})','Bạn vừa quên dấu trừ vừa chia cho $a$ thay vì $2a$.'),
      (f'-({b})/2',f'Bạn đã chia $-b$ cho $2$ mà quên hệ số $a={S(a)}$.'),(b,f'Đây là hệ số $b$. Bạn còn phải đổi dấu rồi chia cho $2a$.'),(f'-({b})','Bạn mới lấy $-b$, chưa chia cho $2a$.'),(f'({b})/2',f'Bạn đã quên dấu trừ và quên hệ số $a={S(a)}$ ở mẫu.')],lambda t:f'Thử hai điểm cách đều $x={S(t)}$. Tại $x={S(t-1)}$ có $y={S(a*(t-1)**2+b*(t-1)+d)}$ còn tại $x={S(t+1)}$ có $y={S(a*(t+1)**2+b*(t+1)+d)}$, không đối xứng.',ans
@K('HB',r'^Tìm nghiệm dương lớn nhất')
def f(c):
    s,p=c.Q(r'x\^4-(\d+)x\^2\+([\d\\,]+)=0'); r=round(math.sqrt(s*s-4*p)); b=round(math.sqrt((s+r)//2)); a=round(math.sqrt((s-r)//2))
    return ['Phương trình chỉ chứa $x^4$ và $x^2$. Bạn đặt ẩn phụ nào?',f'Đặt $t=x^2\\ge 0$, phương trình thành $t^2-{S(s)}t+{S(p)}=0$.',f'Hai giá trị $t$ có tổng ${S(s)}$ và tích ${S(p)}$. Lấy giá trị lớn hơn, rồi tìm $x$ dương từ $x^2=t$.'],[
      (a,f'${S(a)}$ cũng là một nghiệm dương nhưng chưa lớn nhất. Giá trị $t$ còn lại cho nghiệm lớn hơn.'),(f'{b}^2',f'${S(b*b)}$ là giá trị của $t=x^2$. Bạn còn phải lấy căn bậc hai.'),(f'-{b}',f'${S(-b)}$ là nghiệm của phương trình nhưng là số âm. Đề hỏi nghiệm dương.'),(f'{a}^2',f'${S(a*a)}$ là một giá trị của $t=x^2$, chưa phải nghiệm $x$.')],None,b
@K('HB',r'^Tìm nghiệm thực dương của')
def f(c):
    m=re.search(r'x\^4([+-]\d+)x\^2-([\d\\,]+)=0',c.q); s=int(m[1]); p=int(m[2].replace('\\,','')); r=round(math.sqrt(s*s+4*p)); t1=(-s+r)//2; t2=(-s-r)//2; a=round(math.sqrt(t1)); b=round(math.sqrt(-t2))
    return ['Phương trình chỉ chứa $x^4$ và $x^2$. Bạn đặt ẩn phụ nào, với điều kiện gì?',f'Đặt $t=x^2\\ge 0$. Phương trình bậc hai theo $t$ có tích hai nghiệm âm, nên chỉ một giá trị $t$ dùng được.','Giải phương trình theo $t$, bỏ giá trị âm. Lấy căn bậc hai của giá trị dương.'],[
      (b,f'${S(b)}$ có được khi lấy $x^2={S(b*b)}$. Giá trị đúng của $t$ là ${S(t2)}$, số âm nên phải loại.'),(f'{a}^2',f'${S(a*a)}$ là giá trị của $t=x^2$. Bạn còn phải lấy căn bậc hai.'),(f'{b}^2',f'Bạn đã lấy $t={S(b*b)}$. Phương trình cho $t={S(t2)}$, một số âm nên bị loại.')],None,a
@K('HB',r'^Tìm tổng các nghiệm thực của phương trình')
def f(c):
    m=re.search(r'\\sqrt\{(\d+)x([+-]\d+)\}=x\+(\d+)',c.q); n,q,b=int(m[1]),int(m[2]),int(m[3]); s=n-2*b; r=round(math.sqrt(s*s-4*(b*b-q))); x1,x2=(s-r)//2,(s+r)//2
    return ['Vế phải cần thỏa điều kiện gì trước khi bình phương?',f'Với $x\\ge {S(-b)}$, bình phương hai vế rồi thu gọn thành phương trình bậc hai $x^2-{S(s)}x+{S(b*b-q)}=0$.','Kiểm tra hai nghiệm với điều kiện. Nếu cả hai đều thỏa thì cộng chúng lại.'],[
      (x2,f'$x={S(x2)}$ đúng là một nghiệm. Bạn còn bỏ sót nghiệm $x={S(x1)}$, thử thay vào phương trình xem.'),(x1,f'$x={S(x1)}$ đúng là một nghiệm. Bạn còn bỏ sót nghiệm $x={S(x2)}$, thử thay vào phương trình xem.'),
      (f'{x2}-{x1}','Bạn đã lấy hiệu hai nghiệm. Đề hỏi tổng.'),(f'2*{x1}',f'Bạn đã tính nghiệm $x={S(x1)}$ hai lần. Phương trình bậc hai có hai nghiệm khác nhau.'),(f'{x1}*{x2}','Đây là tích hai nghiệm. Đề hỏi tổng.')],lambda t:f'Hệ số của $x$ trong phương trình bậc hai sau khi thu gọn là $-{S(n)}+2\\cdot {S(b)}$. Tổng hai nghiệm là số đối của hệ số này, không phải ${S(t)}$.',x1+x2
@K('HB',r'chứa bao nhiêu số nguyên\?')
def f(c):
    a,b,u,v=c.Q(r'\(x\+(\d+)\)\((\d+)-x\)\}\}\{\(x([+-]\d+)\)\(x([+-]\d+)\)'); a=-a;u=-u;v=-v; n=b-a+1; ans=n-3
    return ['Hàm số có hai dấu căn và hai mẫu số. Mỗi chỗ đòi hỏi điều kiện gì?',f'Căn ở tử cho ${S(a)}\\le x\\le {S(b)}$. Căn ở mẫu đòi $x>{S(a)}$. Mẫu còn lại đòi $x\\ne {S(u)}$ và $x\\ne {S(v)}$.',f'Đếm số nguyên từ ${S(a)}$ đến ${S(b)}$. Sau đó bỏ đi những số không được phép.'],[
      (n-2,f'Bạn mới bỏ hai số ${S(u)}$ và ${S(v)}$. Tại $x={S(a)}$ căn ở mẫu bằng $0$ nên cũng phải bỏ.'),(n-1,f'Bạn mới bỏ $x={S(a)}$. Hai số ${S(u)}$ và ${S(v)}$ làm mẫu thứ nhất bằng $0$ nên cũng phải bỏ.'),
      (n-4,f'Bạn bỏ dư một số. Tại $x={S(b)}$ căn ở tử bằng $0$, hàm số vẫn xác định.'),(n,f'Đây là số mọi số nguyên từ ${S(a)}$ đến ${S(b)}$. Trong đó có số làm mẫu bằng $0$.')],None,ans
@K('HB',r'^Đồ thị y=\d+\|x-\d+\|')
def f(c):
    a,h,q,y=c.Q(r'y=(\d+)\|x-(\d+)\|\+(\d+) cắt đường thẳng y=(\d+)'); d=(y-q)//a
    return ['Tại giao điểm hai tung độ bằng nhau. Bạn lập được phương trình nào?',f'Từ ${S(a)}|{L(h)}|+{S(q)}={S(y)}$ suy ra $|{L(h)}|={S(d)}$.',f'Hai hoành độ là ${S(h)}-{S(d)}$ và ${S(h)}+{S(d)}$. Bình phương từng số rồi cộng.'],[
      (f'(2*{h})^2',f'Bạn đã cộng hai hoành độ rồi mới bình phương. Đề hỏi tổng các bình phương.'),(f'({h}-{d})^2',f'Đây mới là bình phương của hoành độ nhỏ hơn. Còn hoành độ ${S(h+d)}$ nữa.'),(f'({h}+{d})^2',f'Đây mới là bình phương của hoành độ lớn hơn. Còn hoành độ ${S(h-d)}$ nữa.'),
      (f'2*{h}^2+{d}^2',f'Khi khai triển, ${S(d)}^2$ xuất hiện ở cả hai bình phương. Bạn mới cộng một lần.'),(f'2*{h}^2',f'Bạn đã bỏ mất phần ${S(d)}^2$ trong mỗi bình phương.'),(f'2*({h}-{d})*({h}+{d})','Bạn đã tính hai lần tích của hai hoành độ. Đề hỏi tổng bình phương.'),
      (f'{h}^2+{d}^2','Khi cộng hai bình phương, cả hai số hạng đều xuất hiện hai lần. Bạn còn thiếu một nửa.'),(f'2*({h}^2-{d}^2)',f'Dấu trước ${S(d)}^2$ phải là cộng, vì bình phương của $\\pm {S(d)}$ đều dương.'),(f'({h}-{d})*({h}+{d})','Đây là tích hai hoành độ. Đề hỏi tổng bình phương.'),(f'2*({h}+{d})','Bạn đã nhân đôi hoành độ lớn hơn. Đề hỏi tổng bình phương.')],lambda t:f'Hai hoành độ có tổng ${S(2*h)}$ là số chẵn nên cùng chẵn hoặc cùng lẻ. Tổng hai bình phương phải chẵn, không thể là ${S(t)}$.' if t%2 else None,2*(h*h+d*d)
if __name__=='__main__': chay('HB','ra-HB-T.txt')
