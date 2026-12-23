from kb import *
from math import comb,gcd
def Fr(a,b): x=F(a,b); return x.numerator,x.denominator
def tach(v,n,d,k,N,ten):   # ghi chú cho đáp số m+n
    return None
T='phân số tối giản'
def loi_chung(cnt,tot,them=()):
    n,d=Fr(cnt,tot); g=gcd(cnt,tot); r=list(them)
    if g>1: r.append((f'{cnt}+{tot}',f'Phân số $\\dfrac{{{cnt}}}{{{tot}}}$ chưa tối giản. Phải rút gọn trước khi cộng tử và mẫu.'))
    r+= [(f'{d}','Đây mới là mẫu số của phân số tối giản. Còn phải cộng với tử số.'),(f'{n}','Đây mới là tử số của phân số tối giản. Còn phải cộng với mẫu số.'),
         (f'{cnt}','Đây mới là số kết quả thuận lợi. Còn phải lập xác suất rồi rút gọn.'),(f'{tot}','Đây mới là số kết quả của không gian mẫu. Còn phải lập xác suất rồi rút gọn.'),
         (f'{n}+{d}+1','Bạn cộng lại tử và mẫu của phân số tối giản. Số này thừa $1$ đơn vị.')]
    return r,n+d
def md(cnt,tot): return lambda v:f'Tính lại số kết quả thuận lợi trên ${S(tot)}$ kết quả, rút gọn rồi mới cộng tử với mẫu. Tổng ấy không phải ${S(v)}$.'
@K('XS',r'^Có \d+ thẻ ghi các số từ 1')
def f(c):
    N,d=c.Q(r'từ 1 đến (\d+) .*?không chia hết cho (\d+)'); m=N//d; L_,a=loi_chung(N-m,N,[(f'{Fr(m,N)[0]}+{Fr(m,N)[1]}',f'Số này ứng với xác suất thẻ chia hết cho ${d}$. Đề hỏi không chia hết.')])
    return (['Đếm những số chia hết trước thì dễ hơn. Phần còn lại là những số không chia hết.',f'Số các bội của ${d}$ từ $1$ đến ${N}$ là phần nguyên của ${N}:{d}$.',
     f'Có ${m}$ bội của ${d}$. Lấy $\\dfrac{{{N}-{m}}}{{{N}}}$, rút gọn rồi cộng tử với mẫu.'],L_,md(N-m,N),a)
@K('XS',r'^Hai vòng quay có các ô bằng nhau')
def f(c):
    m,n=c.Q(r'thứ nhất ghi các số từ 1 đến (\d+) , vòng thứ hai từ 1 đến (\d+)'); p=c.Q(r'a-b\\ge ?(\d+)')[0]; cnt=sum(a-b>=p for a in range(1,m+1) for b in range(1,n+1)); tot=m*n; L_,a=loi_chung(cnt,tot)
    L_.append((sum(Fr(sum(x-y>p for x in range(1,m+1) for y in range(1,n+1)),tot)) if m-p>1 else None,f'Số này ứng với $a-b>{p}$. Đề cho cả trường hợp bằng ${p}$.'))
    ds=';'.join(str(x) for x in range(1,m-p+1))
    return ([f'Không gian mẫu gồm các cặp $(a;b)$ có thứ tự. Muốn $a-b\\ge {p}$ thì $a$ nhỏ nhất là bao nhiêu?',f'Có ${m}\\cdot {n}$ cặp đồng khả năng. Với mỗi $a$, số $b$ phải thỏa mãn $1\\le b\\le a-{p}$.',
     (f'Khi $a$ chạy từ ${p+1}$ đến ${m}$, số cách chọn $b$ lần lượt là ${ds}$. Cộng lại, chia cho ${tot}$ rồi rút gọn.' if m-p>1 else f'Chỉ có $a={m}$ thỏa mãn, khi đó $b=1$. Lập xác suất rồi cộng tử với mẫu.')],L_,md(cnt,tot),a)
@K('XS',r'^Hộp A có các thẻ từ 1')
def f(c):
    a,b=c.Q(r'từ 1 đến (\d+) , hộp B có các thẻ từ 1 đến (\d+)'); t=c.Q(r'ít nhất bằng (\d+)')[0]; row=[max(0,b-max(1,t-i)+1) for i in range(1,a+1)]; cnt=sum(row); L_,z=loi_chung(cnt,a*b)
    n2=sum(i+j>t for i in range(1,a+1) for j in range(1,b+1)); L_.append((sum(Fr(n2,a*b)) if n2 else None,f'Số này ứng với tổng lớn hơn ${t}$. Đề cho cả trường hợp bằng ${t}$.'))
    return ([f'Cố định số trên thẻ của hộp A. Khi đó thẻ của hộp B ít nhất phải bằng bao nhiêu?',f'Có ${a}\\cdot {b}$ cặp đồng khả năng. Với số $i$ của hộp A, thẻ B phải mang số từ ${t}-i$ trở lên.',
     f'Với $i$ từ $1$ đến ${a}$, số thẻ B đạt yêu cầu lần lượt là ${";".join(map(str,row))}$. Cộng lại, chia cho ${a*b}$ rồi rút gọn.'],L_,md(cnt,a*b),z)
@K('XS',r'^Hộp có \d+ bi đỏ, .*?khác màu')
def f(c):
    a,b,d=c.Q(r'có (\d+) bi đỏ, (\d+) bi xanh, (\d+) bi vàng'); N=a+b+d; cnt=a*b+a*d+b*d; tot=comb(N,2); L_,z=loi_chung(cnt,tot); L_.insert(0,(sum(Fr(tot-cnt,tot)),'Số này ứng với xác suất hai bi cùng màu. Đề hỏi hai bi khác màu.')); L_.append((cnt+1,'Đây là số cặp khác màu cộng thêm $1$. Còn phải lập xác suất rồi rút gọn.'))
    return (['Hai bi khác màu có thể là những cặp màu nào? Lấy cùng lúc nên không kể thứ tự.',f'Có ba cặp màu: đỏ và xanh, đỏ và vàng, xanh và vàng. Không gian mẫu có ${{C_{{{N}}}^{{2}}}}$ cặp.'.replace('{C_','C_').replace('}} cặp','} cặp') if 0 else f'Có ba cặp màu: đỏ và xanh, đỏ và vàng, xanh và vàng. Không gian mẫu có $C_{{{N}}}^{{2}}$ cặp.',
     f'Tính ${a}\\cdot {b}+{a}\\cdot {d}+{b}\\cdot {d}$ rồi chia cho ${tot}$. Rút gọn trước khi cộng tử với mẫu.'],L_,md(cnt,tot),z)
@K('XS',r'^Hộp thứ nhất có các thẻ đánh số từ 1')
def f(c):
    a,miss,b=c.Q(r'từ 1 đến (\d+) , trừ thẻ số (\d+) \. Hộp thứ hai có các thẻ từ 1 đến (\d+)'); w=a-1; tot=w*b; L_,z=loi_chung(w,tot)
    L_=[(f'{tot}+1',f'Số này ứng với một cặp thuận lợi. Mỗi thẻ ở hộp thứ nhất đều có một thẻ cùng số ở hộp thứ hai.'),(f'{a}+{b}','Đây là tổng hai số lớn nhất ghi trên thẻ ở hai hộp. Phải lập xác suất rồi rút gọn.'),(f'{a}+1',f'Mẫu số phải tính theo số thẻ của hộp thứ hai, có ${b}$ thẻ.')]+L_
    return (['Cố định thẻ rút từ hộp thứ nhất. Hộp thứ hai có mấy thẻ mang cùng số đó?',f'Hộp thứ nhất có ${a}-1$ thẻ, hộp thứ hai có ${b}$ thẻ. Số cặp đồng khả năng là tích của hai số này.',
     f'Có ${w}$ cặp cùng số trong ${w}\\cdot {b}$ cặp. Rút gọn rồi cộng tử với mẫu.'],L_,md(w,tot),z)
@K('XS',r'được đánh dấu sao')
def f(c):
    m,n=c.Q(r'có (\d+) thẻ đỏ và (\d+) thẻ xanh'); t=c.Q(r'đúng (\d+) thẻ được đánh dấu')[0]; tot=comb(m+n,2); cnt=t*n; L_,z=loi_chung(cnt,tot); L_.append((sum(Fr(m*n,tot)),'Số này tính mọi thẻ đỏ. Đề yêu cầu thẻ đỏ có dấu sao.'))
    return (['Cặp thẻ cần chọn gồm một thẻ đỏ có sao và một thẻ xanh. Mỗi phần có bao nhiêu cách chọn?',f'Dùng quy tắc nhân cho hai phần. Không gian mẫu có $C_{{{m+n}}}^{{2}}$ cặp.',
     f'Có ${t}\\cdot {n}$ cặp thuận lợi trong ${tot}$ cặp. Rút gọn rồi cộng tử với mẫu.'],L_,md(cnt,tot),z)
@K('XS',r'có cả thẻ đỏ lẫn thẻ xanh')
def f(c):
    a,b,d=c.Q(r'có (\d+) thẻ đỏ, (\d+) thẻ xanh và (\d+) thẻ trắng'); N=a+b+d; x,y,w=comb(N-a,3),comb(N-b,3),comb(d,3); tot=comb(N,3); cnt=tot-x-y+w; L_,z=loi_chung(cnt,tot)
    L_.append((sum(Fr(a*b*d,tot)),'Số này chỉ tính trường hợp đủ ba màu. Bộ ba gồm hai đỏ một xanh cũng thỏa mãn.'))
    return (['Đếm trực tiếp có nhiều trường hợp. Hãy đếm những bộ ba thiếu đỏ hoặc thiếu xanh trước.',f'Không gian mẫu có $C_{{{N}}}^{{3}}={tot}$ bộ ba. Thiếu đỏ có $C_{{{N-a}}}^{{3}}$ bộ, thiếu xanh có $C_{{{N-b}}}^{{3}}$ bộ.',
     (f'Bộ ba toàn trắng bị tính hai lần nên cộng lại $C_{{{d}}}^{{3}}$ bộ. ' if w else 'Không có bộ ba nào toàn trắng nên hai nhóm này không trùng nhau. ')+f'Lấy ${tot}$ trừ số bộ không đạt, chia cho ${tot}$ rồi rút gọn.'],L_,md(cnt,tot),z)
@K('XS',r'hiệu dương giữa số lớn và số nhỏ')
def f(c):
    n=c.Q(r'từ 1 đến (\d+)')[0]; d=c.Q(r'là bội của (\d+)')[0]; H=list(range(d,n,d)); cnt=sum(n-h for h in H); tot=comb(n,2); L_,z=loi_chung(cnt,tot)
    L_.append((sum(Fr(n-d,tot)),f'Số này chỉ tính hiệu bằng ${d}$. Các bội khác của ${d}$ nhỏ hơn ${n}$ cũng được tính.'))
    return ([f'Hiệu có thể bằng những bội nào của ${d}$ mà nhỏ hơn ${n}$?',f'Nếu hiệu bằng $k$ thì số nhỏ chạy từ $1$ đến ${n}-k$, nên có ${n}-k$ cặp. Không gian mẫu có $C_{{{n}}}^{{2}}={tot}$ cặp.',
     f'Hiệu nhận các giá trị ${";".join(map(str,H))}$, số cặp lần lượt là ${";".join(str(n-h) for h in H)}$. Cộng lại, chia cho ${tot}$ rồi rút gọn.'],L_,md(cnt,tot),z)
@K('XS',r'hai viên cùng màu đỏ hoặc hai viên cùng màu xanh')
def f(c):
    a,b,d=c.Q(r'có (\d+) viên bi đỏ, (\d+) viên bi xanh và (\d+) viên bi vàng'); N=a+b+d; cnt=comb(a,2)+comb(b,2); tot=comb(N,2); L_,z=loi_chung(cnt,tot)
    L_.append((sum(Fr(cnt+comb(d,2),tot)),'Số này tính cả hai viên cùng màu vàng. Đề chỉ hỏi màu đỏ hoặc màu xanh.'))
    return (['Hai trường hợp cùng đỏ và cùng xanh không thể xảy ra đồng thời. Đếm riêng từng trường hợp.',f'Có $C_{{{a}}}^{{2}}$ cặp cùng đỏ và $C_{{{b}}}^{{2}}$ cặp cùng xanh. Không gian mẫu có $C_{{{N}}}^{{2}}$ cặp.',
     f'Tính ${comb(a,2)}+{comb(b,2)}$ rồi chia cho ${tot}$. Rút gọn (nếu được) rồi cộng tử với mẫu.'],L_,md(cnt,tot),z)
@K('XS',r'tổng hai số chẵn và đúng một trong hai số chia hết')
def f(c):
    n=c.Q(r'đánh số 1 đến (\d+)')[0]; d=c.Q(r'chia hết cho (\d+)')[0]; e=n//2; o=n-e; em=n//(2*d); om=n//d-em; ev,od=em*(e-em),om*(o-om); cnt=ev+od; tot=comb(n,2); L_,z=loi_chung(cnt,tot)
    L_+= [(ev+o,'Số này cộng số cặp chẵn thỏa mãn với số thẻ lẻ. Còn phải đếm số cặp lẻ rồi lập xác suất.'),(sum(Fr(ev,tot)) if ev else None,'Số này chỉ tính các cặp cùng chẵn. Hai số lẻ cũng có tổng chẵn.'),(sum(Fr(od,tot)) if od else None,'Số này chỉ tính các cặp cùng lẻ. Hai số chẵn cũng có tổng chẵn.')]
    return (['Tổng chẵn khi hai số cùng chẵn hoặc cùng lẻ. Xét riêng từng nhóm số.',f'Có ${e}$ số chẵn, trong đó ${em}$ bội của ${d}$. Có ${o}$ số lẻ, trong đó ${om}$ bội của ${d}$.',
     f'Trong mỗi nhóm, nhân số bội với số không phải bội: ${em}\\cdot {e-em}+{om}\\cdot {o-om}$. Chia cho $C_{{{n}}}^{{2}}={tot}$ rồi rút gọn.'],L_,md(cnt,tot),z)
chay('XS','ra-XS-T.txt')
