from kb import *
@K('MT',r'^Ba tập hợp hữu hạn')
def f(c):
    U,s,k=c.Q(r'=(\d+) và .*?=(\d+) \. .*?có (\d+) phần tử')
    return (['Trong tổng $|A|+|B|+|C|$, phần tử thuộc hai tập được đếm mấy lần? Phần tử thuộc cả ba tập được đếm mấy lần?',
     'So với khi đếm hợp, mỗi phần tử thuộc đúng hai tập bị đếm thừa $1$ lần. Mỗi phần tử thuộc cả ba tập bị đếm thừa $2$ lần.',
     f'Tổng số lần đếm thừa là ${s}-{U}$. Bớt phần thừa của ${k}$ phần tử thuộc cả ba tập, tức $2\\cdot{k}$.'],[
     (f'{s}-{U}',f'Đây là tổng số lần đếm thừa. Bạn còn phải bớt phần thừa của ${k}$ phần tử thuộc cả ba tập.'),
     (f'{s}-{U}-{k}',f'Bạn mới bớt ${k}$ một lần. Mỗi phần tử thuộc cả ba tập bị đếm thừa $2$ lần nên phải bớt $2\\cdot{k}$.'),
     (f'{U}-{k}',f'Đây là số phần tử của hợp không thuộc cả ba tập. Trong đó còn có những phần tử chỉ thuộc một tập.')],None,s-U-2*k)
@K('MT',r'^Cho C\\subset A')
def f(c):
    a,b,m,n=c.Q(r'\|A\|=(\d+) , \|C\|=(\d+) , \|A\\cap B\|=(\d+) , .*?=(\d+) \.')
    return ([f'Tập $C$ nằm trong $A$. Bạn chia $A$ thành phần thuộc $C$ và phần ngoài $C$.',
     f'Phần của $A$ ngoài $C$ có ${a}-{b}$ phần tử. Trong đó ${n}$ phần tử không thuộc $B$, số còn lại thuộc $B$.',
     f'$A\\cap B$ có ${m}$ phần tử, gồm phần thuộc $C$ và phần ngoài $C$. Lấy ${m}$ trừ đi số phần tử thuộc $B$ mà ngoài $C$ vừa tìm.'],[
     (f'{a}-{b}-{n}','Đây là số phần tử thuộc $A\\cap B$ nhưng ngoài $C$. Đề hỏi phần thuộc cả $B$ và $C$.'),(m,'Đây là $|A\\cap B|$. Trong đó còn có những phần tử không thuộc $C$.'),
     (b,'Đây là $|C|$. Không phải phần tử nào của $C$ cũng thuộc $B$.'),(f'{a}-{b}','Đây là số phần tử của $A$ ngoài $C$. Đề hỏi phần nằm trong $C$.'),(f'{m}-{n}',f'Bạn đã lấy ${m}$ trừ ${n}$. Số ${n}$ đếm phần tử không thuộc $B$ nên không nằm trong $A\\cap B$.')],
     lambda t:f'Nếu $|B\\cap C|={S(t)}$ thì phần của $A\\cap B$ ngoài $C$ có ${S(m-t)}$ phần tử. Theo đề, phần này có ${a-b}-{n}={a-b-n}$ phần tử.',m-(a-b-n))
@K('MT',r'^Trong tập hữu hạn U')
def f(c):
    u,x,y,o=c.Q(r'có (\d+) phần tử\. .*?\|=(\d+) , .*?\|=(\d+) và .*?\|=(\d+) \.')
    return ([f'$U\\setminus A$ gồm hai phần. Đó là những phần tử chỉ thuộc $B$ và những phần tử không thuộc tập nào.',
     f'Có ${o}$ phần tử nằm ngoài cả hai tập. Bỏ phần này khỏi $U\\setminus A$ thì còn những phần tử chỉ thuộc $B$.',
     f'Số phần tử chỉ thuộc $B$ là ${x}-{o}$, chỉ thuộc $A$ là ${y}-{o}$. Cộng hai số này.'],[
     (f'{u}-{o}','Đây là số phần tử của $A\\cup B$. Trong đó còn có phần tử thuộc cả hai tập.'),(u,'Đây là số phần tử của cả $U$. Còn phải bỏ phần nằm ngoài hai tập và phần thuộc cả hai tập.'),
     (f'{x}+{y}',f'Bạn đã cộng ${x}$ với ${y}$ mà chưa bỏ phần nằm ngoài cả hai tập. Phần này bị tính hai lần.'),(f'{x}+{y}-{o}',f'Bạn mới bỏ ${o}$ một lần. Phần nằm ngoài cả hai tập có mặt trong cả $U\\setminus A$ và $U\\setminus B$.')],
     lambda t:f'Số phần tử chỉ thuộc $B$ là ${x-o}$, chỉ thuộc $A$ là ${y-o}$. Tổng của chúng không phải ${S(t)}$.',x+y-2*o)
@K('MT',r'^Với mỗi số nguyên x từ')
def f(c):
    N,p,Lm=c.Q(r'đến (\d+) , .*?chia hết cho (\d+) khi và chỉ khi x\\gt (\d+)'); m=N//p; g=N-Lm; t=sum(1 for x in range(Lm+1,N+1) if x%p==0)
    return ([f'Mệnh đề “khi và chỉ khi” sai khi nào? Bạn xét trường hợp hai vế cùng đúng, cùng sai và một đúng một sai.',
     f'Mệnh đề sai khi đúng một vế đúng. Vế trái đúng với các bội của ${p}$, vế phải đúng với các số lớn hơn ${Lm}$.',
     f'Từ $1$ đến ${N}$ có ${m}$ bội của ${p}$ và ${g}$ số lớn hơn ${Lm}$. Có ${t}$ số thỏa cả hai vế, phải bỏ khỏi cả hai nhóm.'],
     ([(t,f'Đây là số giá trị làm cả hai vế đúng. Khi hai vế cùng đúng thì mệnh đề đúng.')] if t else [(0,f'Lấy $x={p}$: số này chia hết cho ${p}$ nhưng không lớn hơn ${Lm}$. Mệnh đề sai tại đây nên kết quả khác $0$.')])+[
     (f'{m}+{g}-{t}',f'Đây là số giá trị làm ít nhất một vế đúng. Còn phải bỏ ${t}$ số làm cả hai vế đúng.' if t else 'x'),(f'{m}+{g}',f'Bạn đã cộng ${m}$ với ${g}$ mà chưa bỏ những số thỏa cả hai vế.'),
     (m,f'Đây là số bội của ${p}$. Còn phải xét những số lớn hơn ${Lm}$ mà không chia hết cho ${p}$.'),(g,f'Đây là số các số lớn hơn ${Lm}$. Còn phải xét các bội của ${p}$ không lớn hơn ${Lm}$.')],
     lambda v:f'Số giá trị chỉ thỏa vế trái là ${m-t}$, chỉ thỏa vế phải là ${g-t}$. Tổng của chúng không phải ${S(v)}$.',m+g-2*t)
@K('MT',r'bác bỏ mệnh đề đảo')
def f(c):
    M,s,p=c.Q(r'b\\le (\d+) \. .*?lớn hơn (\d+) thì chu vi lớn hơn (\d+)'); m=M-s
    return ([f'Phát biểu mệnh đề đảo trước. Một cặp bác bỏ mệnh đề đảo phải thỏa mãn điều gì?',
     f'Cần chu vi lớn hơn ${p}$ nhưng không phải cả hai cạnh đều lớn hơn ${s}$. Vì $a\\le b$ nên điều kiện là $a\\le {s}$ và $a+b>{p//2}$.',
     f'Với $a={s}$ thì $b$ chạy từ số liền sau ${s}$ đến giá trị lớn nhất mà đề cho. Mỗi khi $a$ giảm $1$ thì số cách chọn $b$ cũng giảm $1$. Cộng các số đó lại.'],[
     (m,f'Bạn mới đếm trường hợp $a={s}$. Khi $a$ nhỏ hơn ${s}$ vẫn còn những cặp có $a+b>{p//2}$.'),
     (f'{m}^2',f'Bạn đã cho mỗi giá trị của $a$ đều có ${m}$ cách chọn $b$. Khi $a$ giảm thì $b$ phải lớn hơn nên số cách ít dần.'),
     (f'{m}*({m}+1)/2-1',f'Bạn đếm thiếu một cặp. Thử lại cặp ở đầu dãy: $a={s-m+1}$ và $b={M}$ có tổng ${s-m+1+M}$, lớn hơn ${p//2}$.')],
     lambda v:f'Số cách chọn $b$ lần lượt là ${m}$, ${m-1}$ và cứ thế giảm đến $1$. Tổng của dãy này không phải ${S(v)}$.',m*(m+1)//2)
@K('MT',r'để hình này là một phản ví dụ')
def f(c):
    p,s,w=c.Q(r'lớn hơn (\d+) thì cả hai cạnh đều lớn hơn (\d+) ”\. Cạnh thứ nhất dài (\d+)'); ans=p//2-w+1
    def md(v):
        if v<ans: return f'Với cạnh thứ hai bằng ${S(v)}$ thì chu vi là $2({w}+{S(v)})={2*(w+v)}$, không lớn hơn ${p}$. Giả thiết chưa đúng.'
        return f'Cạnh ${S(v)}$ cũng cho một phản ví dụ nhưng chưa nhỏ nhất. Thử cạnh ngắn hơn $1$ đơn vị xem chu vi còn lớn hơn ${p}$ không.'
    return ([f'Phản ví dụ của mệnh đề “Nếu $P$ thì $Q$” phải làm cho $P$ đúng hay sai? Còn $Q$ thì sao?',
     f'Phản ví dụ cần chu vi lớn hơn ${p}$ mà không phải cả hai cạnh đều lớn hơn ${s}$. Cạnh thứ nhất dài ${w}$ nên điều thứ hai đã có.',
     f'Gọi cạnh thứ hai là $b$. Giải $2({w}+b)>{p}$ rồi lấy số nguyên nhỏ nhất.'],[],md,ans)
@K('MT',r'giá trị của x bác bỏ mệnh đề')
def f(c):
    N,p,q=c.Q(r'đến (\d+) , nếu x chia hết cho (\d+) thì x chia hết cho (\d+)'); a=N//p; b=N//q
    return ([f'Một giá trị bác bỏ mệnh đề “nếu … thì …” phải làm giả thiết đúng hay sai? Còn kết luận thì sao?',
     f'Cần đếm những số chia hết cho ${p}$ mà không chia hết cho ${q}$. Mỗi bội của ${q}$ đều là bội của ${p}$.',
     f'Từ $1$ đến ${N}$, số bội của ${p}$ là phần nguyên của $\\dfrac{{{N}}}{{{p}}}$. Trừ đi số bội của ${q}$, tính tương tự.'],[
     (a,f'Đây là số bội của ${p}$. Trong đó còn có những số chia hết cho ${q}$, các số này làm mệnh đề đúng.'),(b,f'Đây là số bội của ${q}$. Những số này làm cả giả thiết lẫn kết luận đúng.'),
     (f'{a}+{b}',f'Bạn đã cộng số bội của ${p}$ với số bội của ${q}$. Những số chia hết cho ${q}$ phải bỏ ra.'),(f'{N}-{a}',f'Đây là số các số không chia hết cho ${p}$. Với chúng, giả thiết sai nên không bác bỏ được mệnh đề.')],
     lambda v:f'Có ${a}$ bội của ${p}$ và ${b}$ bội của ${q}$. Hiệu của hai số này không phải ${S(v)}$.',a-b)
if __name__=='__main__': chay('MT','ra-MT-T.txt')
