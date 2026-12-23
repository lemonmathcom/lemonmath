# Vẽ 6 hình SVG của Đề thi thử số 1 (nét, chữ theo các hình SVG đã có trên trang)
import math, os
M='#172b3a'; X='#1c6fb8'; D='#c2410c'
class H:
    def __init__(s,w,h,ten,ti=1,tren=0): s.w,s.h,s.ten,s.o,s.ti,s.tren=w,h,ten,[],ti,tren
    def duong(s,P,mau=M,day=2.2,net='',to='none',mo=1,kin=False,mt=''):
        d='M'+'L'.join('%.1f %.1f'%tuple(p) for p in P)+('Z' if kin else '')
        s.o.append(f'<path d="{d}" fill="{to}"'+(f' fill-opacity="{mo}"' if to!='none' else '')+f' stroke="{mau}" stroke-width="{day}"'+(f' stroke-dasharray="{net}"' if net else '')+(f' marker-end="url(#{mt})"' if mt else '')+'/>')
    def cham(s,p,r=3.2,mau=M): s.o.append('<circle cx="%.1f" cy="%.1f" r="%s" fill="%s"/>'%(*p,r,mau))
    def chu(s,p,t,co=18,neo='middle',nghieng=False,mau=M):
        s.o.append('<text x="%.1f" y="%.1f" font-size="%s" text-anchor="%s" fill="%s"%s stroke="white" stroke-width="3" paint-order="stroke">%s</text>'%(*p,co,neo,mau,' font-style="italic"' if nghieng else '',t))
    def ghi(s,f):
        os.makedirs('hinh',exist_ok=True)
        open('hinh/'+f,'w',encoding='utf-8',newline='\n').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{round(s.w*s.ti)}" height="{round(s.h*s.ti)}" viewBox="0 {s.tren} {s.w} {s.h}" role="img" aria-labelledby="title"><title id="title">{s.ten}</title><defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="{M}"/></marker></defs><rect y="{s.tren}" width="{s.w}" height="{s.h}" fill="white"/><g font-family="Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round">'+''.join(s.o)+'</g></svg>\n')
def day(a,b,n=80): return [a+(b-a)*i/n for i in range(n+1)]

# 1. đồ thị y = x^3 - 3x + 1
h=H(340,330,'Đồ thị hàm số bậc ba có điểm cực đại (−1; 3) và điểm cực tiểu (1; −1)',ti=.85); u=44; T=lambda x,y:(165+u*x,195-u*y)
h.duong([T(-3.2,0),T(3.4,0)],mt='mt',day=1.8); h.duong([T(0,-2.7),T(0,4.2)],mt='mt',day=1.8)
h.duong([T(-1,0),T(-1,3),T(0,3)],net='5 4',day=1.4); h.duong([T(1,0),T(1,-1),T(0,-1)],net='5 4',day=1.4)
h.duong([T(x,x**3-3*x+1) for x in day(-2.08,2.02)],mau=X,day=2.8)
h.cham(T(-1,3)); h.cham(T(1,-1))
h.chu((T(3.4,0)[0]-4,T(3.4,0)[1]+20),'x',nghieng=True); h.chu((T(0,4.2)[0]-14,T(0,4.2)[1]+10),'y',nghieng=True); h.chu(T(-.25,-.42),'O',17)
h.chu(T(-1.05,-.42),'−1',17); h.chu(T(1,.17),'1',17); h.chu(T(.24,2.87),'3',17); h.chu(T(-.33,-1.13),'−1',17)
h.ghi('de-1-cau-7.svg')

# 2. mái hiên
h=H(490,345,'Mái hiên hình chữ nhật ABCD trong hệ trục Oxyz, bóng đèn E ở phía dưới mái',ti=.88)
T=lambda x,y,z:(135-11*x+56*y,205+16*x+3*y-24*z)
P={'A':(0,0,3),'B':(6,0,3),'C':(6,4,6),'D':(0,4,6),'E':(3,2,3.5)}
h.duong([T(0,0,0),T(7.8,0,0)],mt='mt',day=1.8); h.duong([T(0,0,0),T(0,5.8,0)],mt='mt',day=1.8); h.duong([T(0,0,0),T(0,0,7.2)],mt='mt',day=1.8)
for a in 'BCD': x,y,z=P[a]; h.duong([T(x,y,0),T(x,y,z)],net='6 5',day=1.5)
h.duong([T(6,0,0),T(6,4,0),T(0,4,0)],net='6 5',day=1.5)
h.duong([T(*P[a]) for a in 'ABCD'],to='#9cc7ea',mo=.55,kin=True,mau=X,day=2.6)
h.duong([T(3,2,4.5),T(*P['E'])],day=1.5); h.cham(T(*P['E']),5,D)
for a,dx,dy in (('A',-14,-4),('B',-15,4),('C',14,14),('D',12,-8),('E',16,8)): p=T(*P[a]); h.chu((p[0]+dx,p[1]+dy),a,19)
p=T(0,0,0); h.chu((p[0]+13,p[1]+18),'O',17); p=T(7.8,0,0); h.chu((p[0]-13,p[1]-2),'x',nghieng=True); p=T(0,5.8,0); h.chu((p[0]-2,p[1]+20),'y',nghieng=True); p=T(0,0,7.2); h.chu((p[0]-14,p[1]+10),'z',nghieng=True)
h.ghi('de-1-mai-hien.svg')

# 3. góc nhìn màn hình
h=H(460,270,'Mắt người xem ở vị trí M, màn hình AB gắn trên tường, H là hình chiếu của M trên tường'); k=82; W=370; y0=232
A=(W,y0-2.5*k*.96); B=(W,y0-.9*k*.96); Hh=(W,y0); Mt=(W-1.5*k*2.05,y0)
h.duong([(W,12),(W,258)],mau='#8a97a3',day=2); 
for i in range(9): h.duong([(W,24+28*i),(W+12,12+28*i)],mau='#8a97a3',day=1.2)
h.duong([Mt,Hh],net='6 5',day=1.8); h.duong([Mt,A],day=2); h.duong([Mt,B],day=2); h.duong([A,B],mau=X,day=8)
a1=math.atan2(y0-A[1],W-Mt[0]); a2=math.atan2(y0-B[1],W-Mt[0]); r=58
h.duong([(Mt[0]+r*math.cos(a),Mt[1]-r*math.sin(a)) for a in day(a2,a1,20)],mau=D,day=2); m=(a1+a2)/2; h.chu((Mt[0]+(r+15)*math.cos(m),Mt[1]-(r+15)*math.sin(m)+6),'θ',19,mau=D)
h.duong([(W-12,y0),(W-12,y0-12),(W,y0-12)],day=1.4); h.cham(Mt,4)
h.chu((A[0]-14,A[1]-2),'A',19); h.chu((B[0]-15,B[1]+17),'B',19); h.chu((W-16,y0+22),'H',19); h.chu((Mt[0]-14,Mt[1]+7),'M',19)
h.chu((W+22,(A[1]+B[1])/2+6),'1,6 m',17,'start'); h.chu((W+22,(B[1]+y0)/2+6),'0,9 m',17,'start'); h.chu(((Mt[0]+W)/2,y0+22),'x (m)',17)
h.ghi('de-1-goc-nhin.svg')

# 4. khối có thiết diện nửa hình tròn
h=H(460,205,'Khối có đáy giới hạn bởi parabol y = 4 − x² và trục Ox, thiết diện vuông góc với Ox là nửa hình tròn',tren=36)
T=lambda x,y,z:(205+66*x+27*y,205-23*y-46*z)
def nua(x): R=(4-x*x)/2; return [T(x,R-R*math.cos(a),R*math.sin(a)) for a in day(0,math.pi,60)]
xs=day(-2,2,200)
h.duong([T(x,0,0) for x in xs]+[T(x,4-x*x,0) for x in reversed(xs)],mau='none',to='#e7eef4',mo=1,kin=True)
# đường bao nhìn thấy: điểm cao nhất của mỗi cột màn hình
bao={}
for x in day(-2,2,800):
    for p in nua(x):
        c=round(p[0]); bao[c]=min(bao.get(c,1e9),p[1])
cs=sorted(bao); h.duong([(c,bao[c]) for c in cs],mau=M,day=2.2)
for x in (-1.5,-1,-.5,1,1.5): h.duong(nua(x),mau='#8fb3cf',day=1.2)
h.duong([T(x,4-x*x,0) for x in xs],net='6 5',day=1.6)
h.duong(nua(.35),mau=D,day=2.4,to='#f6b48f',mo=.55,kin=True)
h.duong([T(-2.6,0,0),T(3,0,0)],mt='mt',day=1.8); h.duong([T(-2,0,0),T(2,0,0)],day=2.6); h.duong([T(0,0,0),T(0,5.6,0)],mt='mt',day=1.4)
p=T(3,0,0); h.chu((p[0]-3,p[1]+21),'x',nghieng=True); p=T(0,5.6,0); h.chu((p[0]+13,p[1]+4),'y',nghieng=True)
for x,t in ((-2,'−2'),(2,'2'),(0,'O')): p=T(x,0,0); h.chu((p[0],p[1]+22),t,17)
p=T(.35,0,0); h.chu((p[0]+4,p[1]+21),'x',17,nghieng=True,mau=D); h.cham(p,3,D)
h.ghi('de-1-khoi-thach-cao.svg')

# 5. bóng của tấm biển
h=H(560,345,'Đèn S trên trục Oz chiếu vào tấm biển hình chữ nhật dựng trên mặt đất, bóng của tấm biển là hình thang')
T=lambda x,y,z:(205-13*x+52*y,200+14*x+2*y-19*z)
S=(0,0,9); P,Q,Q1,P1=(5,-1,0),(5,3,0),(5,3,3),(5,-1,3); b=lambda p:tuple(S[i]+1.5*(p[i]-S[i]) for i in range(3)); p1,q1=b(P1),b(Q1)
h.duong([T(*P),T(*Q),T(*q1),T(*p1)],to='#9aa5ae',mo=.6,kin=True,mau='#5b6770',day=1.8)
h.duong([T(0,0,0),T(9.2,0,0)],mt='mt',day=1.6); h.duong([T(0,0,0),T(0,6.3,0)],mt='mt',day=1.6); h.duong([T(0,0,0),T(0,0,10)],mt='mt',day=1.6)
h.duong([T(*P),T(*Q),T(*Q1),T(*P1)],to='#9cc7ea',mo=.75,kin=True,mau=X,day=2.4)
for a,c in ((P1,p1),(Q1,q1)): h.duong([T(*S),T(*c)],mau=D,net='7 5',day=1.6)
h.cham(T(*S),5.5,D)
for v,t,dx,dy in ((S,'S',-15,6),(P,'P',-11,16),(Q,'Q',14,12)): p=T(*v); h.chu((p[0]+dx,p[1]+dy),t,19)
p=T(0,0,0); h.chu((p[0]+13,p[1]-6),'O',17); p=T(9.2,0,0); h.chu((p[0]-12,p[1]-4),'x',nghieng=True); p=T(0,6.3,0); h.chu((p[0]-2,p[1]+21),'y',nghieng=True); p=T(0,0,10); h.chu((p[0]+14,p[1]+10),'z',nghieng=True)
h.ghi('de-1-bong-bien.svg')

# 6. lăng trụ đứng
h=H(380,340,"Lăng trụ đứng ABC.A'B'C', M là trung điểm của BC, MH vuông góc với B'C tại H",ti=.75)
A,B,C=(150,246),(50,304),(320,304); up=lambda p:(p[0],p[1]-216); Mm=((B[0]+C[0])/2,304); B1,C1,A1=up(B),up(C),up(A)
k=3*3/(5*10)*1.0; Hh=(C[0]+(B1[0]-C[0])*.18,C[1]+(B1[1]-C[1])*.18)
h.duong([A1,B1,C1],kin=True); h.duong([B1,B,C,C1]); h.duong([B,A,C],net='6 5',day=1.8); h.duong([A,A1],net='6 5',day=1.8); h.duong([A,Mm],net='6 5',mau=X,day=2.2); h.duong([B1,C],mau=X,day=2.2); h.duong([Mm,Hh],mau=D,day=2.4)
vx,vy=(B1[0]-C[0]),(B1[1]-C[1]); L=math.hypot(vx,vy); e=(vx/L*10,vy/L*10); vx,vy=(Mm[0]-Hh[0]),(Mm[1]-Hh[1]); L=math.hypot(vx,vy); g=(vx/L*10,vy/L*10)
h.duong([(Hh[0]+e[0],Hh[1]+e[1]),(Hh[0]+e[0]+g[0],Hh[1]+e[1]+g[1]),(Hh[0]+g[0],Hh[1]+g[1])],mau=D,day=1.4); h.cham(Mm); h.cham(Hh)
for p,t,dx,dy in ((A,'A',-15,0),(B,'B',-13,15),(C,'C',14,15),(A1,"A'",0,-8),(B1,"B'",-15,4),(C1,"C'",16,4),(Mm,'M',0,24),(Hh,'H',12,-6)): h.chu((p[0]+dx,p[1]+dy),t,19)
h.ghi('de-1-lang-tru.svg')
