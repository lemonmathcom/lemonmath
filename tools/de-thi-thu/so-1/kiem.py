# Tính lại độc lập đáp án 22 câu của Đề thi thử số 1
from sympy import *
import itertools, math
from fractions import Fraction as F
x,t=symbols('x t',real=True); ok=lambda n,c: print(('đúng ' if c else 'SAI  ')+n) or c
R=[]
R+=[ok('mc1',simplify(diff(x**3-sin(x),x)-(3*x**2-cos(x)))==0)]
f=2*x-1+3/(x+2); R+=[ok('mc2',limit(f-(2*x-1),x,oo)==0)]
R+=[ok('mc4',3*(-2)**3==-24)]
n=[4,12,16,6,2]; assert sum(n)==40
def q(p):
    c=0
    for i,k in enumerate(n):
        if c+k>=p: return F(4*i)+F(p-c,k)*4
        c+=k
R+=[ok('mc5',q(30)-q(10)==F(11,2)),ok('mc5 nhiễu: Q1=6, Q3=11,5, R=20',(q(10),q(30))==(6,F(23,2)))]
R+=[ok('mc6',all((Rational(v)>1 and simplify(log(Rational(v)-1)/log(Rational(1,3))+2)>=0)==(1<v<=10) for v in [Rational(11,10),2,5,10,11,20]))]
g=x**3-3*x+1; R+=[ok('mc7',solveset(diff(g,x)<0,x,S.Reals)==Interval.open(-1,1))]
R+=[ok('mc8',2*1-(-2)+4*3-16==0)]
R+=[ok('mc11',pi*integrate(x+1,(x,0,3))==15*pi/2)]
R+=[ok('mc12',len(solveset(2*cos(x)+1,x,Interval(0,2*pi)))==2)]
h=x**2-8*log(x); xp=symbols('xp',positive=True)
R+=[ok('tf1 a',simplify(diff(h,x)-(2*x-8/x))==0),ok('tf1 b sai',diff(h,x).subs(x,1)<0),
    ok('tf1 c',h.subs(x,2)<h.subs(x,1) and N(h.subs(x,2))<N(h.subs(x,E)) and 1<2<math.e),
    ok('tf1 d',N(h.subs(x,2))<0 and h.subs(x,1)>0 and N(h.subs(x,4))>0)]
P=3*t-t**2/4; I=lambda a,b: integrate(P,(t,a,b))
R+=[ok('tf2 a',P.subs(t,4)==8),ok('tf2 b',solve(diff(P,t),t)==[6]),ok('tf2 c sai (36)',I(0,6)==36),ok('tf2 d (%s)'%N(I(0,9)/I(0,12)),I(0,9)/I(0,12)>Rational(4,5) and I(0,12)==72)]
A,B,D,Ee=map(lambda v:Matrix(v),[(0,0,3),(6,0,3),(0,4,6),(3,2,Rational(7,2))]); C=B+D-A; nn=(B-A).cross(D-A)
R+=[ok('tf3 a',list(C)==[6,4,6]),ok('tf3 hình chữ nhật',(B-A).dot(D-A)==0),ok('tf3 b sai',3*D[1]+4*D[2]-12!=0),ok('tf3 c',math.degrees(math.acos(abs(nn[2])/nn.norm()))>35),ok('tf3 d sai (4/5)',abs((Ee-A).dot(nn))/nn.norm()==Rational(4,5))]
W=list(itertools.permutations(range(12),2)); pr=lambda s:F(len(s),len(W)); a=lambda w:w[0]<3; b=lambda w:w[1]<3
Aa=[w for w in W if a(w)]; Bb=[w for w in W if b(w)]; AB=[w for w in W if a(w) and b(w)]; U=[w for w in W if a(w) or b(w)]
R+=[ok('tf4 a sai (1/4)',pr(Aa)==F(1,4)),ok('tf4 b',F(len(AB),len(Aa))==F(2,11)),ok('tf4 c sai',pr(Bb)==pr(Aa)),ok('tf4 d',F(len(AB),len(U))==F(1,10))]
A,B,C=Matrix([0,4,0]),Matrix([-3,0,0]),Matrix([3,0,0]); M=(B+C)/2; B1=B+Matrix([0,0,8]); u,v=M-A,C-B1; w=u.cross(v)
R+=[ok('sa1 2,4',(A-B).norm()==5 and abs((B1-A).dot(w))/w.norm()==Rational(12,5))]
th=Rational(8,5)*x/(x**2+Rational(9,4)); s=[r for r in solve(diff(th,x),x) if r>0]; R+=[ok('sa2 1,5',s==[Rational(3,2)])]
V=integrate(pi/8*(4-x**2)**2,(x,-2,2)); R+=[ok('sa3 %s=%.4f'%(V,N(V)),V==64*pi/15)]
def bong(p): S0=Matrix([0,0,9]); k=Rational(9,9-p[2]); return S0+k*(Matrix(p)-S0)
p1,p2,p3,p4=[bong(p) for p in [(5,-1,0),(5,3,0),(5,3,3),(5,-1,3)]]; Z=[p1,p2,p3,p4]
R+=[ok('sa4 12,5',abs(sum(Z[i][0]*Z[(i+1)%4][1]-Z[(i+1)%4][0]*Z[i][1] for i in range(4)))/2==Rational(25,2))]
def th3(i,j): return 1 if i==3 else 0 if j==3 else F(3,5)*th3(i+1,j)+F(2,5)*th3(i,j+1)
R+=[ok('sa5 %.5f'%float(th3(0,0)),round(float(th3(0,0)),2)==.68)]
no,k=500.0,0
while no>1e-9: k+=1; no=no*1.008-12
R+=[ok('sa6 %d'%k,k==51)]
print('TẤT CẢ ĐÚNG' if all(R) else 'CÓ LỖI')
