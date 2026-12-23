from kb import *
def ds(s): return [int(x) for x in re.findall(r'-?\d+',s)]
@K('TK',r'^Hai nhóm số liệu có cùng số phần tử')
def f(c):
    m1,v1,m2,v2=c.Q(r'trung bình (\d+) và phương sai (\d+) \. .*?trung bình (\d+) và phương sai (\d+)'); b=F(abs(m1-m2),2); D=abs(m1-m2); ans=v1+v2+2*b*b
    return (['Trung bình của mẫu gộp nằm ở đâu so với hai trung bình đã cho? Từ đó mỗi nhóm lệch bao nhiêu so với trung bình chung?',
     f'Hai nhóm cùng cỡ nên trung bình chung là trung bình cộng của ${m1}$ và ${m2}$. Mỗi nhóm có trung bình lệch ${S(b)}$ đơn vị.',
     f'Khi tính độ lệch từ trung bình chung, bình phương độ lệch trung bình của mỗi nhóm tăng thêm ${S(b)}^2$. Cộng hai nhóm để được hai lần phương sai.'],[
     (f'{v1}+{v2}','Bạn mới cộng hai phương sai. Hai nhóm có trung bình khác nhau nên phương sai của mẫu gộp còn lớn hơn.'),(v1+v2+b*b,f'Bạn mới cộng ${S(b)}^2$ một lần. Cả hai nhóm đều lệch so với trung bình chung nên phải cộng hai lần.'),
     (v1+v2+4*b*b,f'Bạn đã dùng khoảng cách giữa hai trung bình là ${D}$. Độ lệch của mỗi nhóm so với trung bình chung chỉ bằng một nửa.')],
     lambda t:f'Hai lần phương sai gồm ${v1}+{v2}$ và hai lần ${S(b)}^2$. Tổng này không phải ${S(t)}$.',ans)
@K('TK',r'^Hai phép đo cùng một độ dài')
def f(c):
    a,p,b,q=c.Q(r'kết quả (\d+) cm với sai số tuyệt đối không quá (\d+) cm và (\d+) cm với sai số không quá (\d+)'); lo=max(a-p,b-q); hi=min(a+p,b+q); ans=F(hi-lo,2)
    return (['Mỗi phép đo cho một đoạn chứa giá trị đúng. Giá trị đúng phải nằm trong cả hai đoạn.',
     f'Hai đoạn là $[{a}-{p};{a}+{p}]$ và $[{b}-{q};{b}+{q}]$. Giao của chúng là đoạn chứa giá trị đúng.',
     f'Giao là $[{lo};{hi}]$. Chọn trung điểm của đoạn này thì sai số nhiều nhất bằng bao nhiêu phần độ dài đoạn?'],[
     (f'{hi}-{lo}','Đây là độ dài của đoạn chung. Khi chọn trung điểm thì khoảng cách đến mỗi đầu chỉ bằng một nửa.'),(p,f'Đây là sai số của phép đo thứ nhất. Kết hợp hai phép đo thì bảo đảm được sai số nhỏ hơn.'),(q,f'Đây là sai số của phép đo thứ hai. Kết hợp hai phép đo thì bảo đảm được sai số nhỏ hơn.'),
     (f'{b}-{a}+{p}',f'Bạn đã cộng khoảng cách ${b}-{a}$ với ${p}$. Phải tìm phần chung của hai đoạn trước.')],
     lambda t:f'Đoạn chung dài ${hi}-{lo}$ cm. Sai số bảo đảm được là một nửa số này, không phải ${S(t)}$.',ans)
@K('TK',r'^Hộp rỗng cân được')
def f(c):
    e,k,w,p,cap=c.Q(r'cân được (\d+) g, sai số tuyệt đối không quá (\d+) g\. Mỗi kiện hàng cân được (\d+) g, sai số tuyệt đối không quá (\d+) g.*?không vượt (\d+) g'); W=w+p; E=e+k; ans=(cap-E)//W
    def md(v):
        if v>ans: return f'Với ${S(v)}$ kiện, khối lượng có thể lên tới ${E}+{S(v)}\\cdot {W}={E+v*W}$ g, vượt ${cap}$ g.'
        return f'Với ${S(v)}$ kiện, khối lượng nhiều nhất là ${E}+{S(v)}\\cdot {W}={E+v*W}$ g. Vẫn còn chỗ cho thêm một kiện.'
    return (['Muốn chắc chắn thì phải xét trường hợp nặng nhất. Hộp rỗng và mỗi kiện nặng nhất là bao nhiêu?',
     f'Hộp rỗng nặng nhất ${e}+{k}$ g. Mỗi kiện nặng nhất ${w}+{p}$ g.',
     f'Gọi $x$ là số kiện. Giải ${E}+{W}x\\le {cap}$ rồi lấy số nguyên lớn nhất.'],[],md,ans)
@K('TK',r'^Mẫu gồm bảy giá trị đã sắp tăng dần')
def f(c):
    v=ds(re.search(r'tăng dần (.*?) \. Sửa',c.q)[1]); r=c.Q(r'lớn nhất thành (-?\d+)')[0]; n=sorted(v[:6]+[r]); ans=v[3]-n[3]
    return (['Mẫu có bảy giá trị. Trung vị đứng ở vị trí thứ mấy khi đã sắp xếp?',
     f'Trung vị cũ là giá trị thứ tư, bằng ${S(v[3])}$. Số ${S(r)}$ nhỏ hơn mọi số còn lại nên đứng đầu dãy mới.',
     'Viết lại dãy mới theo thứ tự tăng dần rồi đọc giá trị thứ tư. Lấy trung vị cũ trừ trung vị mới.'],[
     (v[1]-v[0],f'Đây là hiệu hai giá trị nhỏ nhất ${S(v[1])}-{P(v[0])}$. Trung vị là giá trị thứ tư.'),(v[3]-v[1],f'Bạn đã lùi hai vị trí, xuống ${S(v[1])}$. Khi thêm một số vào đầu dãy, trung vị chỉ lùi một vị trí.'),
     (v[4]-v[2],f'Đây là hiệu ${S(v[4])}-{P(v[2])}$. Trung vị cũ là ${S(v[3])}$.'),(v[2]-v[1],f'Đây là hiệu ${S(v[2])}-{P(v[1])}$. Trung vị cũ là ${S(v[3])}$, đứng ở vị trí thứ tư.'),(v[4]-v[3],f'Đây là hiệu ${S(v[4])}-{P(v[3])}$. Dãy mới dịch sang phải nên giá trị thứ tư mới nhỏ hơn ${S(v[3])}$.')],
     lambda t:f'Trung vị mới phải là một số có trong dãy. Nếu giảm ${S(t)}$ thì trung vị mới là ${S(v[3]-t)}$, không đứng ở vị trí thứ tư.',ans)
@K('TK',r'giá trị còn thiếu lớn hơn cả sáu')
def f(c):
    v=ds(re.search(r'sáu giá trị là (.*?) và giá trị',c.q)[1]); m=c.Q(r'của mẫu là (\d+)')[0]; u=7*m-sum(v); q1=v[1]; ans=u-q1
    return (['Tìm giá trị còn thiếu trước, dựa vào số trung bình. Sau đó tìm $Q_1$.',
     f'Tổng của bảy giá trị là $7\\cdot {m}$. Tổng của sáu giá trị đã biết là ${sum(v)}$.',
     f'Giá trị còn thiếu bằng $7\\cdot {m}-{sum(v)}$. $Q_1$ là trung vị của ba giá trị nhỏ nhất ${v[0]};{v[1]};{v[2]}$.'],[
     (u,'Đây là số liệu lớn nhất. Đề hỏi hiệu giữa số này và $Q_1$.'),(u-v[3],f'Bạn đã trừ trung vị ${v[3]}$. Đề yêu cầu trừ $Q_1$.'),(u-v[0],'Bạn đã trừ giá trị nhỏ nhất, tức là tính khoảng biến thiên. Đề yêu cầu trừ $Q_1$.'),(u-v[2],f'Bạn đã trừ ${v[2]}$. $Q_1$ là số đứng giữa ba giá trị nhỏ nhất.')],
     lambda t:f'Giá trị lớn nhất là ${u}$. Lấy ${u}$ trừ $Q_1$ thì không ra ${S(t)}$.',ans)
@K('TK',r'^Mẫu đã sắp tăng dần là')
def f(c):
    v=ds(re.search(r'tăng dần là (.*?) \. Thay',c.q)[1]); ans=v[1]-v[0]; R=v[-1]-v[0]; R2=v[-1]-v[1]
    return (['Khoảng biến thiên chỉ phụ thuộc giá trị lớn nhất và nhỏ nhất. Sau khi thay, giá trị nào trở thành nhỏ nhất?',
     f'Giá trị lớn nhất vẫn là ${S(v[-1])}$. Giá trị nhỏ nhất mới là số đứng thứ hai trong dãy cũ.',
     f'Khoảng biến thiên cũ là ${S(v[-1])}-{P(v[0])}$, mới là ${S(v[-1])}-{P(v[1])}$. Lấy số cũ trừ số mới.'],[
     (R2,'Đây là khoảng biến thiên mới. Đề hỏi giảm bao nhiêu so với cũ.'),(R,'Đây là khoảng biến thiên cũ. Đề hỏi giảm bao nhiêu.'),(v[2]-v[1],f'Đây là hiệu ${S(v[2])}-{P(v[1])}$. Giá trị nhỏ nhất đổi từ ${S(v[0])}$ thành ${S(v[1])}$.'),(v[2]-v[0],f'Đây là hiệu ${S(v[2])}-{P(v[0])}$. Giá trị nhỏ nhất mới là số đứng thứ hai, không phải thứ ba.')],
     lambda t:f'Giá trị nhỏ nhất đổi từ ${S(v[0])}$ thành ${S(v[1])}$, giá trị lớn nhất giữ nguyên. Khoảng biến thiên không thể giảm ${S(t)}$.',ans)
@K('TK',r'^Một hình chữ nhật được đo là dài')
def f(c):
    L_,w,p,q=c.Q(r'dài (\d+) cm và rộng (\d+) cm\. .*?không quá (\d+) cm và (\d+) cm'); up=(L_+p)*(w+q)-L_*w; dn=L_*w-(L_-p)*(w-q)
    return (['Diện tích thật có thể lớn hơn hoặc nhỏ hơn diện tích ước tính. Bên nào lệch nhiều hơn?',
     f'Diện tích ước tính là ${L_}\\cdot {w}={L_*w}$. Diện tích thật lớn nhất khi cả hai kích thước đều lớn nhất.',
     f'Tính $({L_}+{p})({w}+{q})-{L_*w}$ và ${L_*w}-({L_}-{p})({w}-{q})$. Lấy số lớn hơn.'],[
     (f'{L_*w}-({L_}-{p})*({w}-{q})','Đây là độ lệch về phía nhỏ hơn. Khi cả hai kích thước đều lớn nhất thì lệch nhiều hơn.'),(f'{L_}*{w}','Đây là diện tích ước tính. Đề hỏi sai số của diện tích.'),
     (f'{L_}*{q}+{w}*{p}',f'Bạn quên phần ${p}\\cdot {q}$. Khi cả hai kích thước cùng tăng thì có thêm một góc nhỏ.')],
     lambda t:f'Tính lại $({L_}+{p})({w}+{q})$ rồi trừ ${L_*w}$. Kết quả không phải ${S(t)}$.',up)
@K('TK',r'^Một mảnh đất hình chữ nhật')
def f(c):
    L_,w,p,D=c.Q(r'dài (\d+) m và rộng (\d+) m\. .*?không quá (\d+) m\. .*?không quá (\d+) m²'); ans=F(D+L_*w,L_+p)-w; ans=int(ans//1)
    def md(v):
        x=(L_+p)*(w+v)-L_*w
        return f'Với sai số chiều rộng ${S(v)}$ m, độ lệch có thể tới $({L_}+{p})({w}+{S(v)})-{L_*w}={x}$ mét vuông, '+(f'vượt ${D}$ mét vuông.' if x>D else f'vẫn còn nhỏ hơn ${D}$ mét vuông. Có thể lấy số lớn hơn.')
    return (['Diện tích lệch nhiều nhất khi cả hai kích thước thật đều lớn nhất. Gọi sai số chiều rộng là $t$.',
     f'Diện tích ước tính là ${L_}\\cdot {w}={L_*w}$ mét vuông. Diện tích lớn nhất có thể là $({L_}+{p})({w}+t)$.',
     f'Giải $({L_}+{p})({w}+t)-{L_*w}\\le {D}$ rồi lấy số nguyên lớn nhất.'],[],md,ans)
@K('TK',r'^Một mẫu có \d+ số liệu, số trung bình')
def f(c):
    n,m,v,a,b,k=c.Q(r'có (\d+) số liệu, số trung bình bằng (\d+) và phương sai bằng (\d+) \. Thêm hai số (-?\d+) và (-?\d+) .*?Tính (\d*)s\^2') if re.search(r'Tính \d+s\^2',c.q) else c.Q(r'có (\d+) số liệu, số trung bình bằng (\d+) và phương sai bằng (\d+) \. Thêm hai số (-?\d+) và (-?\d+)')+[1]
    d=abs(b-m); tot=n*v+2*d*d; ans=F(tot*k,n+2)
    ks='' if k==1 else S(k)
    return ([f'Hai số thêm vào có trung bình cộng là bao nhiêu? Số trung bình của mẫu có thay đổi không?',
     f'$\\dfrac{{{S(a)}+{P(b)}}}{{2}}={m}$ nên số trung bình giữ nguyên. Tổng bình phương độ lệch của mẫu cũ là ${n}\\cdot {v}$.',
     f'Hai số mới góp thêm $2\\cdot {d}^2$. Cộng lại, chia cho ${n+2}$ để có $s^2$'+(f' rồi nhân với ${k}$.' if k!=1 else '.')],[
     (f'{n}*{v}*{k}/{n+2}','Bạn quên phần đóng góp của hai số mới. Chúng cách số trung bình khá xa.'),(v*k,f'Đây là {"phương sai cũ" if k==1 else f"${k}$ lần phương sai cũ"}. Hai số mới cách số trung bình ${d}$ đơn vị nên phương sai phải thay đổi.'),
     (f'2*{d}^2*{k}/{n+2}','Bạn mới tính phần đóng góp của hai số mới. Còn tổng bình phương độ lệch của mẫu cũ.'),(f'({n}*{v}+{d}^2)*{k}/{n+2}',f'Bạn mới cộng ${d}^2$ một lần. Có hai số mới, mỗi số cách trung bình ${d}$ đơn vị.'),
     (f'({n}*{v}+2*{d}^2)*{k}/{n}',f'Bạn đã chia cho ${n}$. Mẫu mới có ${n+2}$ số liệu.'),(f'({n+1})*{v}+{d}^2',f'Bạn đã tính như thêm một số bằng trung bình và một số cách trung bình ${d}$ đơn vị. Cả hai số mới đều cách ${d}$ đơn vị.')],
     lambda t:f'Tổng bình phương độ lệch mới là ${n}\\cdot {v}+2\\cdot {d}^2={tot}$. Chia cho ${n+2}$'+(f' rồi nhân ${k}$' if k!=1 else '')+f' thì không ra ${S(t)}$.',ans)
@K('TK',r'^Một mẫu có bảy số đã sắp tăng dần')
def f(c):
    v=ds(re.search(r'tăng dần: (.*?) \. Xóa',c.q)[1]); a=F(v[0]+v[6],2); n=sorted([F(x) for x in v[1:6]]+[a,a]); ans=n[3]-v[3]
    A=S(a) if a.denominator==1 else S(float(a))
    return (['Tính số được thêm vào trước. Nó nằm ở đâu so với trung vị cũ?',
     f'Số thêm vào là $\\dfrac{{{S(v[0])}+{S(v[6])}}}{{2}}={A}$, xuất hiện hai lần. Trung vị cũ là giá trị thứ tư, bằng ${S(v[3])}$.',
     f'Sắp năm số giữa cùng hai số ${A}$ theo thứ tự tăng dần. Đọc giá trị thứ tư rồi trừ ${S(v[3])}$.'],[
     (-ans if ans else 'x*0',f'Bạn đã lấy trung vị cũ trừ trung vị mới. Đề yêu cầu lấy trung vị mới trừ trung vị cũ.') if ans else (None,''),
     (v[6]-v[0],f'Đây là khoảng biến thiên của mẫu cũ. Đề hỏi về trung vị.'),(v[4]-v[3],f'Kết quả này coi trung vị mới là ${S(v[4])}$. Bạn sắp lại dãy cùng hai số ${A}$ rồi đếm đến vị trí thứ tư.'),(v[3]-v[4],f'Bạn đã lấy ${S(v[3])}-{S(v[4])}$. Hãy sắp lại dãy cùng hai số ${A}$ rồi đọc giá trị thứ tư.')],
     lambda t:f'Nếu hiệu là ${S(t)}$ thì trung vị mới bằng ${S(v[3]+t)}$. Bạn sắp lại dãy cùng hai số ${A}$ rồi kiểm tra vị trí thứ tư.',ans)
@K('TK',r'^Một mẫu có phương sai bằng')
def f(c):
    v,k,a=c.Q(r'bằng (\d+) \. Nhân mọi số liệu với (\d+) rồi cộng cùng (\d+)'); r=int(math.isqrt(v))
    return (['Phương sai đo độ phân tán quanh số trung bình. Cộng cùng một số vào mọi số liệu có làm thay đổi độ phân tán không?',
     f'Cộng ${a}$ thì mọi độ lệch giữ nguyên. Nhân với ${k}$ thì mỗi độ lệch cũng nhân với ${k}$.',
     f'Phương sai là trung bình của bình phương các độ lệch. Vì vậy nó nhân với ${k}^2$.'],[
     (f'{k}*{v}',f'Bạn mới nhân phương sai với ${k}$. Độ lệch nhân với ${k}$ thì bình phương độ lệch nhân với ${k}^2$.'),(f'{k}^2*{v}+{a}',f'Bạn đã cộng thêm ${a}$. Cộng cùng một số vào mọi số liệu không làm thay đổi phương sai.'),
     (f'({r}+{a})^2',f'Bạn đã cộng ${a}$ vào độ lệch chuẩn rồi bình phương. Phép cộng không làm thay đổi độ lệch chuẩn, còn phép nhân với ${k}$ thì có.'),(f'{k}*{v}+{a}',f'Phương sai không nhân với ${k}$ mà nhân với ${k}^2$. Phép cộng ${a}$ cũng không ảnh hưởng.')],
     lambda t:f'Phương sai mới bằng ${v}$ nhân với một số chính phương. Số ${S(t)}$ không khớp.',k*k*v)
@K('TK',r'^Một mẫu gồm năm giá trị')
def f(c):
    v=ds(re.search(r'năm giá trị (.*?) \. Thêm',c.q)[1]); d,m=c.Q(r'cách nhau (\d+) đơn vị .*?vẫn là (\d+) \.'); x,y=F(2*m-d,2),F(2*m+d,2); al=sorted([F(t) for t in v]+[x,y]); ans=al[5]
    return (['Tìm hai giá trị thêm vào trước. Trung bình không đổi thì hai số ấy có tổng bằng bao nhiêu?',
     f'Trung bình vẫn là ${m}$ nên hai số thêm vào có tổng $2\\cdot {m}$. Hiệu của chúng bằng ${d}$.',
     f'Lấy nửa tổng rồi cộng, trừ nửa hiệu để có hai số ấy. Sắp xếp bảy giá trị, lấy ba giá trị lớn nhất rồi đọc số đứng giữa.'],[
     (al[6],'Đây là giá trị lớn nhất. Trung vị của ba số là số đứng giữa.'),(al[4],'Đây là số nhỏ nhất trong ba giá trị lớn nhất. Trung vị của ba số là số đứng giữa.'),(m,f'Đây là số trung bình của mẫu. Đề hỏi trung vị của ba giá trị lớn nhất.'),(al[3],'Đây là trung vị của cả mẫu. Đề chỉ xét ba giá trị lớn nhất.')],
     lambda t:f'Ba giá trị lớn nhất là ${S(al[4])};{S(al[5])};{S(al[6])}$. Số đứng giữa không phải ${S(t)}$.',ans)
@K('TK',r'^Một mẫu số liệu có bốn giá trị')
def f(c):
    p,q,m=c.Q(r'đã biết là (\d+) và (\d+) \. Biết số trung bình là (\d+)'); g=re.search(r'phương sai là (.*?) \. Tìm',c.q)[1].strip(); mm=re.match(r'\\d?frac\{(\d+)\}\{(\d+)\}$',g); V=F(int(mm[1]),int(mm[2])) if mm else F(g.replace('{,}','.')); a=F(abs(q-p),2); b2=2*V-a*a; b=int(math.isqrt(int(b2))); assert b*b==b2,(c.ma,b2)
    return (['Tổng của hai giá trị chưa biết bằng bao nhiêu? Chúng cách số trung bình như thế nào?',
     f'Hai giá trị đã biết có tổng ${p+q}=2\\cdot {m}$. Hai giá trị kia cũng có tổng $2\\cdot {m}$ nên viết được là ${m}-t$ và ${m}+t$ với $t\\ge0$.',
     f'Phương sai bằng $\\dfrac{{2\\cdot {S(a)}^2+2t^2}}{{4}}$. Cho bằng ${g}$ để tìm $t$, rồi tính ${m}+t$.'],[
     (m-b,f'Đây là giá trị nhỏ hơn, ${m}-t$. Đề hỏi giá trị lớn hơn.'),(max(p,q),'Đây là một giá trị đã biết. Đề hỏi giá trị chưa biết.'),(m+b*b,f'Bạn đã cộng $t^2$ vào ${m}$. Phải lấy căn để có $t$ rồi mới cộng.'),(b,f'Đây là $t$. Còn phải cộng với ${m}$.')],
     lambda t:f'Thay $t={S(t-m)}$ vào công thức phương sai. Kết quả khác ${g}$.',m+b)
@K('TK',r'^Một phép đo cho giá trị gần đúng')
def f(c):
    a,d=c.Q(r'gần đúng (\d+) m với sai số tuyệt đối không quá (\d+)'); ans=F(d*100,a-d)
    return (['Sai số tương đối ở đây lấy sai số tuyệt đối chia cho giá trị đúng. Tỉ số lớn nhất khi giá trị đúng lớn nhất hay nhỏ nhất?',
     f'Giá trị đúng nằm từ ${a}-{d}$ đến ${a}+{d}$ (m). Mẫu số càng nhỏ thì tỉ số càng lớn.',
     f'Tính $\\dfrac{{{d}}}{{{a}-{d}}}$ rồi đổi ra phần trăm.'],[
     (d,f'Đây là sai số tuyệt đối tính bằng mét. Còn phải chia cho giá trị đúng.'),(100-ans,'Bạn đã lấy $100$ trừ đi. Sai số tương đối chỉ là tỉ số giữa sai số và giá trị đúng.'),(100+ans,'Đây là $100$ phần trăm cộng thêm sai số tương đối. Đề chỉ hỏi sai số tương đối.')],
     lambda t:f'Giá trị đúng nhỏ nhất là ${a-d}$ m. Lấy ${d}$ chia cho ${a-d}$ thì không ra ${S(t)}$ phần trăm.',ans)
@K('TK',r'^Một tuyến đường gồm hai chặng')
def f(c):
    T,p,a,q=c.Q(r'được là (\d+) m với sai số tuyệt đối không quá (\d+) m\. .*?được là (\d+) m với sai số tuyệt đối không quá (\d+) m')
    return (['Chặng sau dài nhất khi cả tuyến dài nhất hay ngắn nhất? Còn chặng đầu thì sao?',
     f'Cả tuyến dài nhất là ${T}+{p}$ m. Chặng đầu ngắn nhất là ${a}-{q}$ m.',
     f'Lấy độ dài lớn nhất của cả tuyến trừ độ dài nhỏ nhất của chặng đầu: $({T}+{p})-({a}-{q})$.'],[
     (f'{T}-{a}','Bạn chưa xét sai số. Đề hỏi độ dài lớn nhất có thể.'),(f'({T}+{p})-({a}+{q})',f'Bạn đã dùng chặng đầu dài nhất. Muốn chặng sau dài nhất thì chặng đầu phải ngắn nhất.'),(f'({T}-{p})-({a}+{q})','Đây là độ dài nhỏ nhất có thể. Đề hỏi độ dài lớn nhất.'),(f'({T}-{p})-({a}-{q})','Bạn đã dùng cả tuyến ngắn nhất. Muốn chặng sau dài nhất thì cả tuyến phải dài nhất.')],
     lambda t:f'Cả tuyến dài nhất ${T+p}$ m, chặng đầu ngắn nhất ${a-q}$ m. Hiệu của chúng không phải ${S(t)}$ m.',T+p-a+q)
@K('TK',r'^Một vận động viên thực hiện năm lượt thử')
def f(c):
    v=ds(re.search(r'đã ghi là (.*?) , còn',c.q)[1]); m=c.Q(r'năm lượt là (\d+)')[0]; s=sum(v)
    L2=[(m,'Đây là số trung bình. Đề hỏi kết quả còn thiếu.')]
    for x in v: L2+=[(f'5*{m}-({s}-{x})',f'Bạn quên cộng ${x}$ vào tổng các kết quả đã ghi.'),(f'5*{m}-({s}+{x})',f'Bạn đã cộng ${x}$ hai lần vào tổng các kết quả đã ghi.')]
    return (['Từ số trung bình, bạn tính được tổng của cả năm lượt. Còn thiếu gì nữa?',
     f'Tổng của năm lượt bằng $5\\cdot {m}$. Tổng của bốn lượt đã ghi bằng ${"+".join(map(str,v))}$.',
     'Lấy tổng của năm lượt trừ đi tổng của bốn lượt đã ghi.'],L2+[(f'4*{m}-{s}',f'Bạn đã nhân ${m}$ với $4$. Số trung bình tính cho cả năm lượt.')],
     lambda t:f'Bốn lượt đã ghi có tổng ${s}$. Cộng thêm ${S(t)}$ rồi chia cho $5$ thì không ra ${m}$.',5*m-s)
if __name__=='__main__': chay('TK','ra-TK-T.txt')
