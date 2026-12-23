from kb import *
from math import comb,factorial as ft,perm
B=lambda n,k:f'C_{{{n}}}^{{{k}}}'
AA=lambda n,k:f'A_{{{n}}}^{{{k}}}'
@K('DT',r'^Chia \d+ học sinh thành hai đội')
def f(c):
    N,n,m=c.Q(r'Chia (\d+) .*?có (\d+) người, .*?có (\d+) người'); o=N-4; a=comb(o,n-3); b=comb(o,n-1)
    return ([f'Chi và Dũng cùng đội nên có hai trường hợp: cùng đội An hoặc cùng đội Bình. Bạn tách ra để đếm.',
     f'Bỏ bốn bạn đã nêu tên thì còn ${o}$ học sinh. Trong mỗi trường hợp chỉ cần chọn thêm người cho đội An.',
     f'Cùng đội An thì đội An cần thêm ${n}-3$ người. Cùng đội Bình thì đội An cần thêm ${n}-1$ người. Cộng số cách của hai trường hợp.'],[
     (f'C({o},{n-3})','Đây mới là trường hợp Chi và Dũng cùng đội An. Còn trường hợp cùng đội Bình.'),(f'C({o},{n-1})','Đây mới là trường hợp Chi và Dũng cùng đội Bình. Còn trường hợp cùng đội An.'),
     (f'C({N-2},{n-1})','Bạn chưa dùng điều kiện Chi và Dũng cùng đội. Số này đếm cả những cách chia hai bạn ấy về hai đội.')],
     lambda t:f'Hai trường hợp cho ${a}$ cách và ${b}$ cách. Tổng của chúng không phải ${S(t)}$.',a+b)
@K('DT',r'món chính cay với đồ uống lạnh')
def f(c):
    M,Sd,D=c.Q(r'trong (\d+) món, một món phụ trong (\d+) món và một đồ uống trong (\d+) loại'); s,l,t=c.Q(r'Có (\d+) món chính cay, (\d+) đồ uống lạnh và (\d+) món phụ')
    return ([f'Các điều cấm đều liên quan đến đồ uống lạnh. Bạn chia thành hai trường hợp: đồ uống không lạnh và đồ uống lạnh.',
     f'Có ${D}-{l}$ đồ uống không lạnh, khi đó hai món kia được chọn tùy ý. Với đồ uống lạnh thì phải bỏ món cay và món phụ cần tránh.',
     f'Trường hợp đầu có ${D-l}\\cdot {M}\\cdot {Sd}$ suất. Trường hợp sau có ${l}\\cdot ({M}-{s})\\cdot ({Sd}-{t})$ suất. Cộng lại.'],[
     (f'{M}*{Sd}*{D}','Đây là số suất khi chưa có điều cấm nào. Những suất có đồ uống lạnh còn bị hạn chế.'),(f'({M}-{s})*({Sd}-{t})*{D}','Bạn đã bỏ món cay và món phụ cần tránh ở mọi trường hợp. Hai món đó chỉ bị cấm khi đồ uống lạnh.'),
     (f'{M}*{Sd}*({D}-{l})','Đây mới là các suất có đồ uống không lạnh. Còn trường hợp đồ uống lạnh.'),(f'{l}*({M}-{s})*({Sd}-{t})','Đây mới là các suất có đồ uống lạnh. Còn trường hợp đồ uống không lạnh.')],
     lambda v:f'Hai trường hợp cho ${(D-l)*M*Sd}$ suất và ${l*(M-s)*(Sd-t)}$ suất. Tổng của chúng không phải ${S(v)}$.',(D-l)*M*Sd+l*(M-s)*(Sd-t))
@K('DT',r'có đúng một bạn khối 11\?')
def f(c):
    a,b,k=c.Q(r'Có (\d+) bạn khối 10 và (\d+) bạn khối 11 .*?nhóm (\d+) bạn'); z=comb(a,k-1)
    return ([f'Nhóm có ${k}$ bạn mà đúng một bạn khối 11. Vậy có bao nhiêu bạn khối 10?',
     f'Chọn hai phần độc lập: một bạn khối 11 và ${k-1}$ bạn khối 10. Trong nhóm không phân biệt thứ tự nên dùng tổ hợp, rồi nhân.',
     f'Có ${b}$ cách chọn bạn khối 11 và ${B(a,k-1)}$ cách chọn những bạn khối 10. Nhân hai số này.'],[
     (f'C({a},{k-1})','Đây mới là số cách chọn những bạn khối 10. Còn phải nhân với số cách chọn bạn khối 11.'),(f'{a}*{b}',f'Bạn mới chọn một bạn khối 10. Nhóm cần ${k-1}$ bạn khối 10.' if k>2 else ''),
     (f'C({a},{k-1})+{b}','Bạn đã cộng hai số cách. Phải chọn cả hai phần nên dùng quy tắc nhân.'),(f'C({a+b},{k})','Đây là số cách chọn nhóm bất kì, chưa dùng điều kiện đúng một bạn khối 11.')],
     lambda v:f'Mỗi cách chọn những bạn khối 10 ghép được với ${b}$ bạn khối 11 nên kết quả phải chia hết cho ${b}$. Số ${S(v)}$ thì không.' if v%b else f'Tính lại ${B(a,k-1)}$ rồi nhân với ${b}$. Kết quả không phải ${S(v)}$.',b*z)
@K('DT',r'chọn một trong \d+ phòng để họp')
def f(c):
    a,b,p=c.Q(r'Có (\d+) học sinh lớp A và (\d+) học sinh lớp B\. .*?trong (\d+) phòng')
    return (['Trưởng nhóm có thể thuộc lớp A hoặc lớp B. Hai trường hợp này có trùng nhau không?',
     f'Nếu trưởng nhóm thuộc lớp A thì thư kí thuộc lớp B, và ngược lại. Mỗi trường hợp có ${a}\\cdot {b}$ cách chọn hai người.',
     f'Cộng hai trường hợp được $2\\cdot {a}\\cdot {b}$ cách chọn người. Nhân tiếp với số cách chọn phòng.'],[
     (f'{a}*{b}*{p}','Bạn mới xét một trường hợp, chẳng hạn trưởng nhóm ở lớp A. Trưởng nhóm còn có thể ở lớp B.'),(f'({a}+{b})*({a}+{b}-1)*{p}','Bạn chưa dùng điều kiện hai người khác lớp. Số này đếm cả những cặp cùng lớp.'),
     (f'2*{a}*{b}','Đây mới là số cách chọn trưởng nhóm và thư kí. Còn phải chọn phòng họp.'),(f'{a}*{b}','Đây mới là số cách chọn hai người khác lớp. Còn phải chia vai trò và chọn phòng.')],
     lambda v:f'Kết quả phải bằng ${2*a*b}$ nhân với ${p}$. Số ${S(v)}$ không khớp.',2*a*b*p)
@K('DT',r'để giữa An và Bình có đúng')
def f(c):
    n,g=c.Q(r'Có (\d+) người .*?có đúng (\d+) người'); s=n-g-1
    return (['Trước hết đếm số cặp chỗ dành cho An và Bình. Sau đó mới xếp những người còn lại.',
     f'Giữa hai bạn có ${g}$ người nên hai chỗ cách nhau ${g+1}$ vị trí. Người đứng trước có thể ở chỗ $1$ đến chỗ ${n}-{g+1}$.',
     f'Nhân số vị trí của người đứng trước với $2$ (An trước hoặc Bình trước). Sau đó nhân với ${n-2}!$ cách xếp những người còn lại.'],[
     (f'{s}*P({n-2})','Bạn quên rằng An có thể đứng trước hoặc đứng sau Bình. Còn phải nhân với $2$.'),(f'2*{s}*P({n-1})',f'Bạn đã xếp ${n-1}$ người. Khi An và Bình đã có chỗ thì chỉ còn ${n-2}$ người.'),
     (f'2*{s+1}*P({n-2})',f'Bạn đếm thừa một vị trí. Nếu người đứng trước ở chỗ ${s+1}$ thì người kia phải ở chỗ ${n+1}$, vượt ra ngoài hàng.')],
     lambda v:f'Kết quả phải chia hết cho ${n-2}!={S(ft(n-2))}$, vì những người còn lại xếp tùy ý. Số ${S(v)}$ thì không.' if v%ft(n-2) else f'Chia ${S(v)}$ cho ${n-2}!$ được ${v//ft(n-2)}$. Số cách chọn chỗ cho An và Bình là $2\\cdot {s}$.',2*s*ft(n-2))
@K('DT',r'hai đầu hàng đều là sách Toán')
def f(c):
    a,p,k=c.Q(r'Có (\d+) sách Toán .*? và (\d+) sách Văn .*?chọn (\d+) sách Văn')
    return (['Hàng xen kẽ và hai đầu là sách Toán. Vị trí của từng loại sách đã cố định chưa?',
     f'${a}$ sách Toán đứng ở các chỗ lẻ, giữa chúng có ${k}$ chỗ cho sách Văn. Các quyển sách đều khác nhau nên thứ tự có ý nghĩa.',
     f'Xếp sách Toán có ${a}!$ cách. Chọn và xếp sách Văn có ${AA(p,k)}$ cách. Nhân hai số này.'],[
     (f'A({p},{k})','Đây mới là số cách chọn và xếp sách Văn. Còn phải xếp các sách Toán.'),(f'P({a})*{p}',f'Bạn đã nhân ${a}!$ với số sách Văn. Cần chọn và xếp ${k}$ quyển Văn vào ${k}$ chỗ khác nhau.'),
     (f'P({a})*A({p},{k})*{k}',f'Bạn đã nhân thêm ${k}$. Số ${AA(p,k)}$ đã gồm cả việc chọn sách lẫn việc xếp chỗ.'),(f'P({a})*C({p},{k})','Bạn dùng tổ hợp nên chưa tính thứ tự các sách Văn. Các chỗ xen giữa là khác nhau.'),(f'P({a})','Đây mới là số cách xếp sách Toán. Còn phải chọn và xếp sách Văn.')],
     lambda v:f'Kết quả là ${ft(a)}$ nhân với ${perm(p,k)}$. Số ${S(v)}$ không khớp.',ft(a)*perm(p,k))
@K('DT',r'^Gọi c_i là hệ số')
def f(c):
    n=c.Q(r'\(1\+ax\)\^(\d+)')[0]; m=re.search(r'c_\{(\d+)\}\}\{c_\{(\d+)\}\}=(\d+|\\dfrac\{\d+\}\{\d+\}) \. Tính c_\{(\d+)\}',c.q); assert m,c.q
    i,j=int(m[1]),int(m[2]); k=int(m[4]); a=c.E(r'được a=(\d+)')[0]; ans=comb(n,k)*a**k
    return ([f'Viết hệ số tổng quát $c_i$ theo $a$ trước. Tỉ số đã cho giúp tìm $a$.',
     f'$c_i=C_{{{n}}}^i a^i$. Vì vậy $\\dfrac{{c_{{{i}}}}}{{c_{{{j}}}}}=\\dfrac{{{B(n,i)}}}{{{B(n,j)}}}a$.',
     f'Thay ${B(n,i)}={comb(n,i)}$ và ${B(n,j)}={comb(n,j)}$ để tìm $a$. Sau đó tính $c_{{{k}}}={B(n,k)}\\cdot a^{{{k}}}$.'],[
     (f'{a}^{k}',f'Đây là $a^{{{k}}}$. Còn phải nhân với ${B(n,k)}$.'),(f'C({n},{k})*{a}^{k-1}',f'Bạn đã dùng $a^{{{k-1}}}$. Hệ số của $x^{{{k}}}$ phải có $a^{{{k}}}$.'),
     (f'C({n},{k})*{a}',f'Bạn quên lũy thừa của $a$. Hệ số của $x^{{{k}}}$ phải có $a^{{{k}}}$, vì cả $ax$ được nâng lên lũy thừa.'),(f'C({n},{i})*{a}^{i}',f'Đây là $c_{{{i}}}$. Đề hỏi $c_{{{k}}}$.'),(f'C({n},{j})*{a}^{j}',f'Đây là $c_{{{j}}}$. Đề hỏi $c_{{{k}}}$.'),(f'C({n},{k})',f'Đây mới là ${B(n,k)}$. Còn phải nhân với $a^{{{k}}}$.')],
     lambda v:f'$c_{{{k}}}$ phải chia hết cho $a^{{{k}}}$. Bạn tính lại $a$ từ tỉ số đã cho rồi thay vào.',ans)
@K('DT',r'^Hai đường thẳng phân biệt d')
def f(c):
    a,b=c.Q(r'Đánh dấu (\d+) điểm .*? và (\d+) điểm')
    return (['Tam giác có đúng hai đỉnh trên $d$. Bạn chọn đỉnh trên từng đường thẳng riêng rẽ.',
     f'Hai đỉnh trên $d$ không phân biệt thứ tự nên có ${B(a,2)}$ cách chọn. Đỉnh còn lại có ${b}$ cách chọn.',
     f'Tính ${B(a,2)}=\\dfrac{{{a}\\cdot {a-1}}}{{2}}$ rồi nhân với ${b}$.'],[
     (f'{a}*{b}','Bạn mới chọn một điểm trên $d$. Tam giác cần hai đỉnh trên $d$.'),(f'2*C({a},2)*{b}',f'Bạn đã tính cả thứ tự hai điểm trên $d$, tức dùng ${a}\\cdot {a-1}$. Hai đỉnh không phân biệt thứ tự.'),
     (f'C({a},2)*{b}+C({b},2)*{a}','Bạn đã cộng thêm những tam giác có hai đỉnh trên $d\'$. Đề chỉ lấy loại có đúng hai đỉnh trên $d$.'),(f'C({a+b},3)','Đây là số cách chọn ba điểm bất kì, chưa dùng điều kiện về vị trí các đỉnh.')],
     lambda v:f'Kết quả là ${comb(a,2)}$ nhân với ${b}$. Số ${S(v)}$ không khớp.',comb(a,2)*b)
@K('DT',r'^Lớp A cử')
def f(c):
    a,b=c.Q(r'Lớp A cử (\d+) học sinh và lớp B cử (\d+)'); t=comb(a,2)*b+a*comb(b,2)
    return (['Tổ ba người có đủ cả hai lớp thì cơ cấu là $2$ và $1$. Có mấy trường hợp?',
     f'Hai người lớp A và một người lớp B: ${B(a,2)}\\cdot {b}$ tổ. Một người lớp A và hai người lớp B: ${a}\\cdot {B(b,2)}$ tổ.',
     'Cộng hai trường hợp để có số tổ. Mỗi tổ có $3$ cách chọn tổ trưởng nên nhân tiếp với $3$.'],[
     (f'C({a},2)*{b}+{a}*C({b},2)','Đây mới là số tổ. Còn phải chọn một trong ba người làm tổ trưởng.'),(f'2*(C({a},2)*{b}+{a}*C({b},2))','Bạn đã nhân với $2$. Tổ có ba người nên có $3$ cách chọn tổ trưởng.'),
     (f'3*{a}*{b}','Bạn mới chọn mỗi lớp một người. Tổ cần thêm người thứ ba.'),(f'C({a},2)*{b}','Đây mới là số tổ có hai người lớp A. Còn trường hợp hai người lớp B và việc chọn tổ trưởng.'),(f'{a}*C({b},2)','Đây mới là số tổ có hai người lớp B. Còn trường hợp hai người lớp A và việc chọn tổ trưởng.')],
     lambda v:f'Có ${t}$ tổ thỏa mãn. Kết quả phải gấp $3$ lần số này, không phải ${S(v)}$.',3*t)
@K('DT',r'^Một bộ chữ số gồm chữ số 0')
def f(c):
    e,o=c.Q(r'chữ số 0 , (\d+) chữ số chẵn khác 0 và (\d+) chữ số lẻ'); n=e+o; z=n*(n-1)*(n-2); w=e*(n-1)**2*(n-2)
    return (['Số chẵn có chữ số cuối là chữ số chẵn. Chữ số $0$ ở cuối và khác $0$ ở cuối có cần tách ra không?',
     f'Có ${n+1}$ chữ số. Nếu cuối là $0$ thì chữ số đầu tùy ý. Nếu cuối khác $0$ thì chữ số đầu còn phải tránh $0$.',
     f'Cuối là $0$: ${n}\\cdot {n-1}\\cdot {n-2}$ số. Cuối khác $0$: ${e}\\cdot {n-1}\\cdot {n-1}\\cdot {n-2}$ số. Cộng lại.'],[
     (f'{n}*{n-1}*{n-2}','Đây mới là các số tận cùng bằng $0$. Còn các số tận cùng bằng chữ số chẵn khác $0$.'),(f'{e}*{n-1}^2*{n-2}','Đây mới là các số tận cùng bằng chữ số chẵn khác $0$. Còn các số tận cùng bằng $0$.'),
     (f'{e+1}*{n}*{n-1}*{n-2}','Bạn chưa loại những số có chữ số $0$ đứng đầu. Khi cuối khác $0$ thì chữ số đầu phải tránh $0$.')],
     lambda v:f'Hai trường hợp cho ${z}$ số và ${w}$ số. Tổng của chúng không phải ${S(v)}$.',z+w)
@K('DT',r'^Một chuyến tham quan')
def f(c):
    a,b,p,q=c.Q(r'trong (\d+) bảo tàng hoặc (\d+) công viên\. Với bảo tàng có (\d+) giờ .*?có (\d+) giờ'); t=a*p+b*q
    return (['Chỉ chọn bảo tàng hoặc công viên. Hai loại có số giờ khác nhau nên bạn tính riêng từng loại.',
     f'Bảo tàng có ${a}\\cdot {p}$ cách chọn địa điểm và giờ. Công viên có ${b}\\cdot {q}$ cách.',
     'Cộng hai loại rồi nhân với $2$ loại vé.'],[
     (f'{a}*{p}+{b}*{q}','Đây mới là số cách chọn địa điểm và giờ. Còn phải chọn một trong hai loại vé.'),(f'2*({a}+{b})*({p}+{q})','Bạn đã ghép mọi địa điểm với mọi giờ. Bảo tàng chỉ đi với giờ của bảo tàng, công viên cũng vậy.'),
     (f'2*({a}*{p}+{b}*{p})',f'Bạn đã dùng ${p}$ giờ cho cả công viên. Công viên có ${q}$ giờ phù hợp.'),(f'2*{a}*{p}','Đây mới là phần bảo tàng. Còn phần công viên.'),(f'2*{b}*{q}','Đây mới là phần công viên. Còn phần bảo tàng.')],
     lambda v:f'Có ${t}$ cách chọn địa điểm và giờ. Kết quả phải gấp đôi số này, không phải ${S(v)}$.',2*t)
@K('DT',r'^Một câu lạc bộ có')
def f(c):
    a,b=c.Q(r'có (\d+) học sinh lớp 10A và (\d+)')
    return (['Hai người phải cùng lớp. Bạn tách thành hai trường hợp: cùng lớp 10A hoặc cùng lớp 10B.',
     f'Đội trưởng và thư ký là hai vai trò khác nhau nên có thứ tự. Lớp 10A cho ${AA(a,2)}={a}\\cdot {a-1}$ cách.',
     f'Lớp 10B cho ${AA(b,2)}={b}\\cdot {b-1}$ cách. Cộng hai trường hợp.'],[
     (f'2*{a}*{b}','Đây là số cách chọn hai người khác lớp. Đề yêu cầu cùng lớp.'),(f'C({a},2)+C({b},2)','Bạn dùng tổ hợp nên chưa phân biệt đội trưởng với thư ký. Đổi vai trò được một cách khác.'),
     (f'({a}+{b})*({a}+{b}-1)','Bạn chưa dùng điều kiện cùng lớp. Số này đếm cả những cặp khác lớp.'),(f'{a}*{a-1}','Đây mới là trường hợp cùng lớp 10A. Còn trường hợp cùng lớp 10B.'),(f'{b}*{b-1}','Đây mới là trường hợp cùng lớp 10B. Còn trường hợp cùng lớp 10A.')],
     lambda v:f'Hai lớp cho ${a*(a-1)}$ cách và ${b*(b-1)}$ cách. Tổng của chúng không phải ${S(v)}$.',a*(a-1)+b*(b-1))
@K('DT',r'^Một lớp có \d+ học sinh đăng ký tình nguyện')
def f(c):
    n,k=c.Q(r'có (\d+) học sinh .*?chọn (\d+) bạn')
    tich='\\cdot '.join(str(n-i) for i in range(k))
    return (['Nhóm có phân biệt thứ tự người được chọn không? Từ đó quyết định dùng tổ hợp hay chỉnh hợp.',
     f'Đổi thứ tự những người trong nhóm vẫn được cùng một nhóm. Số cách chọn là số tổ hợp chập ${k}$ của ${n}$ phần tử.',
     f'Tính ${B(n,k)}=\\dfrac{{{tich}}}{{{k}!}}$.' if k<=4 else f'Tính ${B(n,k)}=\\dfrac{{{n}!}}{{{k}!\\cdot {n-k}!}}$. Rút gọn trước khi nhân.'],[
     (f'C({n},{k})*{k}',f'Bạn đã nhân thêm ${k}$, như khi chọn một nhóm trưởng. Đề chỉ yêu cầu lập nhóm.' if k>2 else f'Bạn đã tính cả thứ tự hai bạn. Chọn An rồi Bình hay Bình rồi An vẫn là một nhóm.'),
     (f'{n}*{k}',f'Bạn đã nhân ${n}$ với ${k}$. Số cách chọn nhóm phải tính bằng tổ hợp.'),(f'{n}-{k}','Đây là số bạn không được chọn. Đề hỏi số cách chọn.'),
     (f'A({n},{k})',f'Bạn dùng chỉnh hợp nên đã tính cả thứ tự. Còn phải chia cho ${k}!$.'),(f'C({n},{k-1})',f'Đây là số cách chọn ${k-1}$ bạn. Đề yêu cầu ${k}$ bạn.'),(f'C({n},{k+1})',f'Đây là số cách chọn ${k+1}$ bạn. Đề yêu cầu ${k}$ bạn.')],
     lambda v:f'Tính lại tử số và mẫu số của ${B(n,k)}$. Kết quả không phải ${S(v)}$.',comb(n,k))
@K('DT',r'trộn lịch để giữ đúng thứ tự')
def f(c):
    a,b=c.Q(r'có (\d+) bài thuyết trình, nhóm kia có (\d+) bài')
    return (['Thứ tự trong mỗi nhóm đã cố định. Vậy còn điều gì để chọn?',
     f'Có tất cả ${a}+{b}$ vị trí. Chỉ cần chọn vị trí cho nhóm thứ nhất, các bài tự vào chỗ theo đúng thứ tự.',
     f'Số cách là ${B(a+b,a)}$. Nhóm thứ hai nhận các vị trí còn lại.'],[
     (f'{a}*{b}','Bạn đã nhân số bài của hai nhóm. Cần đếm số cách chọn vị trí cho một nhóm.'),(f'{a}+{b}','Đây là tổng số bài. Đề hỏi số cách xếp lịch.'),
     (f'2*C({a+b},{a})','Bạn đã nhân thêm $2$. Khi chọn vị trí cho nhóm thứ nhất thì vị trí nhóm thứ hai đã xác định.'),(f'P({a+b})','Đây là số cách xếp tùy ý mọi bài. Thứ tự trong từng nhóm đã cố định nên phải ít hơn.')],
     lambda v:f'Kết quả phải bằng ${B(a+b,a)}$. Bạn tính lại tổ hợp này.',comb(a+b,a))
@K('DT',r'^Một nhóm có \d+ học sinh nữ và')
def f(c):
    g,b=c.Q(r'có (\d+) học sinh nữ và (\d+) học sinh nam'); s=b-g; p=s//2; mx=perm(b,g); gr=ft(s)//(2**p*ft(p))
    return ([f'Chia làm hai bước: ghép mỗi học sinh nữ với một học sinh nam, rồi chia số học sinh nam còn lại thành cặp.',
     f'Bước đầu có ${AA(b,g)}$ cách, vì các học sinh nữ khác nhau. Bước sau còn ${s}$ học sinh nam, chia thành ${p}$ cặp không có thứ tự.',
     f'Chia ${s}$ người thành ${p}$ cặp có $\\dfrac{{{s}!}}{{2^{p}\\cdot {p}!}}$ cách. Nhân với kết quả của bước đầu.'],[
     (f'A({b},{g})','Đây mới là số cách ghép các học sinh nữ. Còn phải chia số học sinh nam còn lại thành cặp.'),(f'2*A({b},{g})*{gr}','Bạn đã tính thừa $2$ lần. Hai người trong một cặp và các cặp đều không phân thứ tự.'),
     (f'C({b},{g})*{gr}','Bạn đã dùng tổ hợp ở bước ghép với học sinh nữ. Các học sinh nữ khác nhau nên phải tính cả ai ghép với ai.')],
     lambda v:f'Kết quả là ${S(mx)}$ nhân với ${gr}$. Số ${S(v)}$ không khớp.',mx*gr)
@K('DT',r'^Một suất ăn gồm một món chính')
def f(c):
    a,b,d=c.Q(r'trong (\d+) món, một món phụ trong (\d+) món và một đồ uống trong (\d+) loại')
    return (['Bạn đếm số cặp món chính và món phụ trước. Có bao nhiêu cặp bị cấm?',
     f'Có ${a}\\cdot {b}$ cặp, phải bỏ $1$ cặp. Mỗi cặp hợp lệ ghép với đồ uống nào cũng được.',
     f'Tính $({a}\\cdot {b}-1)\\cdot {d}$.'],[
     (f'{a}*{b}*{d}-1',f'Bạn mới bỏ một suất. Cặp bị cấm đi với ${d}$ loại đồ uống nên phải bỏ ${d}$ suất.'),(f'{a}*{b}*{d}','Bạn chưa bỏ cặp bị cấm.'),(f'({a}-1)*{b}*{d}','Bạn đã bỏ hẳn một món chính. Món đó chỉ bị cấm đi với một món phụ, vẫn ghép được với những món phụ khác.')],
     lambda v:f'Kết quả phải chia hết cho ${d}$, vì mỗi cặp hợp lệ đi với ${d}$ loại đồ uống. Số ${S(v)}$ thì không.' if v%d else f'Tính lại $({a}\\cdot {b}-1)\\cdot {d}$. Kết quả không phải ${S(v)}$.',(a*b-1)*d)
@K('DT',r'^Một tập chữ số có')
def f(c):
    e,o,k=c.Q(r'có (\d+) chữ số chẵn, trong đó có 0 , và (\d+) chữ số lẻ\. .*?đúng (\d+) chữ số'); n=e+o; z=perm(n-1,k-1); w=(e-1)*(perm(n-1,k-1)-perm(n-2,k-2))
    return (['Số chẵn có chữ số cuối chẵn, và chữ số đầu phải khác $0$. Bạn tách riêng trường hợp chữ số cuối là $0$.',
     f'Cuối là $0$: xếp ${k-1}$ chữ số phía trước từ ${n-1}$ chữ số còn lại. Cuối khác $0$: phải trừ những số có $0$ đứng đầu.',
     f'Cuối là $0$ có ${AA(n-1,k-1)}$ số. Cuối khác $0$ có ${e-1}\\cdot \\left({AA(n-1,k-1)}-{AA(n-2,k-2)}\\right)$ số. Cộng lại.'],[
     (f'{e}*A({n-1},{k-1})','Bạn chưa trừ những số có chữ số $0$ đứng đầu.'),(f'A({n-1},{k-1})','Đây mới là các số tận cùng bằng $0$. Còn các số tận cùng bằng chữ số chẵn khác $0$.')],
     lambda v:f'Số các số tận cùng bằng $0$ là ${z}$. Số các số tận cùng khác $0$ là ${w}$. Tổng của chúng không phải ${S(v)}$.',z+w)
@K('DT',r'^Nhóm thiết kế có')
def f(c):
    a,b=c.Q(r'Nhóm thiết kế có (\d+) người, nhóm truyền thông có (\d+)'); u=comb(a,2)*comb(b,2); fb=(a-1)*(b-1)
    return (['Đếm tất cả các tổ trước, rồi bỏ những tổ có cả Linh và Nam. Cuối cùng mới chọn thư ký.',
     f'Có ${B(a,2)}\\cdot {B(b,2)}$ tổ khi chưa có điều cấm. Nếu cả Linh và Nam có mặt thì mỗi nhóm chỉ còn chọn thêm một người.',
     f'Số tổ phải bỏ là ${a-1}\\cdot {b-1}$. Lấy số tổ hợp lệ nhân với $2$ cách chọn thư ký.'],[
     (f'C({a},2)*C({b},2)-{a-1}*{b-1}','Đây mới là số tổ hợp lệ. Còn phải chọn một trong hai người truyền thông làm thư ký.'),(f'2*C({a},2)*C({b},2)','Bạn chưa bỏ những tổ có cả Linh và Nam.'),
     (f'2*C({a},2)*C({b},2)-{a-1}*{b-1}','Bạn đã nhân đôi trước rồi mới bỏ các tổ bị cấm. Mỗi tổ bị cấm khi đó cũng ứng với $2$ cách nên phải bỏ gấp đôi.')],
     lambda v:f'Có ${u}-{fb}={u-fb}$ tổ hợp lệ. Kết quả phải gấp đôi số này, không phải ${S(v)}$.',2*(u-fb))
@K('DT',r'nhận thêm danh hiệu đặc biệt')
def f(c):
    n,k=c.Q(r'Trong (\d+) bạn, chọn đúng (\d+) bạn')
    return ([f'Có hai việc: chọn ${k}$ bạn nhận giải, rồi chọn một bạn trong số đó. Hai việc này nối tiếp nhau.',
     f'${k}$ bạn nhận giải không phân thứ tự nên có ${B(n,k)}$ cách chọn. Danh hiệu đặc biệt chỉ trao cho một trong ${k}$ bạn ấy.',
     f'Tính ${B(n,k)}$ rồi nhân với ${k}$.'],[
     (f'C({n},{k})',f'Đây mới là số cách chọn ${k}$ bạn nhận giải. Còn phải chọn bạn nhận danh hiệu đặc biệt.'),(f'{n}*C({n},{k})',f'Bạn đã cho cả ${n}$ bạn có thể nhận danh hiệu đặc biệt. Danh hiệu chỉ trao cho một trong ${k}$ bạn nhận giải.'),
     (f'{k}*{n}',f'Bạn đã nhân ${k}$ với ${n}$. Số cách chọn nhóm ${k}$ bạn phải tính bằng tổ hợp.')],
     lambda v:f'Kết quả là ${comb(n,k)}$ nhân với ${k}$. Số ${S(v)}$ không khớp.',k*comb(n,k))
@K('DT',r'^Trong khai triển \(1\+\d*x\)\^\{\d+\}\(1-mx\)')
def f(c):
    m=re.search(r'\(1\+(\d*)x\)\^\{(\d+)\}',c.q); a=int(m[1] or 1); n=int(m[2]); c1,c2,c3=[comb(n,i)*a**i for i in (1,2,3)]; mm=F(c2,c1); ans=c3-mm*c2
    return (['Hệ số của $x^2$ trong tích lấy từ những số hạng nào? Từ đó tìm $m$ trước.',
     f'Trong $(1+{m[1]}x)^{{{n}}}$, hệ số của $x,x^2,x^3$ lần lượt là ${S(c1)};\\ {S(c2)};\\ {S(c3)}$. Nhân với $(1-mx)$ thì hệ số của $x^2$ là ${S(c2)}-{S(c1)}m$.',
     f'Cho ${S(c2)}-{S(c1)}m=0$ để tìm $m$. Hệ số của $x^3$ trong tích là ${S(c3)}-{S(c2)}m$.'],[
     (c3,f'Đây là hệ số của $x^3$ trong $(1+{m[1]}x)^{{{n}}}$. Còn phải trừ ${S(c2)}m$ do nhân với $-mx$.'),(f'-({mm})*{c2}',f'Đây mới là phần do $-mx$ nhân với số hạng chứa $x^2$. Còn hệ số của $x^3$ có sẵn trong lũy thừa.'),(-ans,'Độ lớn đúng nhưng ngược dấu. Hệ số là hiệu, lấy phần có sẵn trừ đi phần do $mx$ tạo ra.'),(f'{c3}+({mm})*{c2}','Bạn đã cộng hai phần. Trong $(1-mx)$ có dấu trừ nên phải lấy hiệu.')],
     lambda v:f'Thay $m={S(mm)}$ vào ${S(c3)}-{S(c2)}m$. Kết quả không phải ${S(v)}$.',ans)
@K('DT',r'^Trên lưới tọa độ nguyên')
def f(c):
    X,Y,a1,a2,b1,b2=c.Q(r'đến \((\d+);(\d+)\) , .*?A\((\d+);(\d+)\) và B\((\d+);(\d+)\)'); W=lambda u,v:comb(u+v,u)
    A=W(a1,a2)*W(X-a1,Y-a2); Bb=W(b1,b2)*W(X-b1,Y-b2); I=W(a1,a2)*W(b1-a1,b2-a2)*W(X-b1,Y-b2)
    return (['Đi qua đúng một điểm nghĩa là bỏ những đường đi qua cả hai. Bạn đếm riêng đường qua $A$, đường qua $B$ và đường qua cả hai.',
     'Đoạn đường gồm $u$ bước phải và $v$ bước lên có $C_{u+v}^u$ cách đi. Đường đi qua một điểm thì tách thành hai chặng rồi nhân.',
     f'Có ${A}$ đường qua $A$, ${Bb}$ đường qua $B$. Đường qua cả hai được đếm hai lần nên phải trừ $2$ lần số đó.'],[
     (I,'Đây là số đường đi qua cả hai điểm. Đề hỏi đúng một trong hai điểm.'),(f'{A}+{Bb}-{I}','Bạn mới trừ một lần. Kết quả này là số đường qua ít nhất một điểm, còn gồm những đường qua cả hai.'),(f'{A}+{Bb}','Bạn chưa bỏ những đường đi qua cả hai điểm.')],
     lambda v:f'Có ${I}$ đường qua cả hai điểm. Tính lại ${A}+{Bb}-2\\cdot {I}$.',A+Bb-2*I)
@K('DT',r'thành tổng các lũy thừa của x')
def f(c):
    m=re.search(r'\(x\^2\+\\dfrac\{(\d+)\}\{x\}\)\^\{(\d+)\}\(x\^3\+(\d+)\) .*?Hệ số của x\^(\{?-?\d+\}?) bằng',c.q); assert m,c.q
    a,n,b=int(m[1]),int(m[2]),int(m[3]); e=int(m[4].strip('{}')); k=(2*n-e)//3; assert 2*n-3*k==e
    r=b*comb(n,k)*a**k; sh=comb(n,k+1)*a**(k+1); ex=f'x^{{{e}}}' if e not in(0,1) else 'x' if e==1 else 'x^0'
    return ([f'Số hạng chứa ${ex}$ của tích đến từ hai nơi: phần nhân với ${b}$ và phần nhân với $x^3$.',
     f'Số hạng tổng quát của $\\left(x^2+\\dfrac{{{a}}}{{x}}\\right)^{{{n}}}$ là $C_{{{n}}}^j {a}^j x^{{{2*n}-3j}}$. Cần số mũ ${e}$ khi nhân với ${b}$ và số mũ ${e-3}$ khi nhân với $x^3$.',
     f'Giải được $j={k}$ và $j={k+1}$. Tính ${b}\\cdot {B(n,k)}\\cdot {a}^{{{k}}}$ và ${B(n,k+1)}\\cdot {a}^{{{k+1}}}$ rồi cộng lại.'],[
     (r,f'Đây mới là phần nhân với ${b}$. Còn phần nhân với $x^3$.'),(sh,f'Đây mới là phần nhân với $x^3$. Còn phần nhân với ${b}$.'),
     (f'(C({n},{k})+C({n},{k+1}))*{a}^{k}',f'Bạn đã dùng cùng lũy thừa ${a}^{{{k}}}$ cho cả hai phần và quên hệ số ${b}$.'),(f'C({n},{k})*{a}^{k}',f'Bạn chưa nhân với ${b}$ và còn thiếu phần nhân với $x^3$.')],
     lambda v:f'Hai phần có giá trị ${S(r)}$ và ${S(sh)}$. Tổng của chúng không phải ${S(v)}$.',r+sh)
@K('DT',r'cuốn sách loại A')
def f(c):
    a,b,d=c.Q(r'Xếp (\d+) cuốn sách loại A, (\d+) cuốn loại B và (\d+) cuốn loại C'); n=a+b+d; al=ft(n)//(ft(a)*ft(b)*ft(d)); en=2*ft(n-2)//(ft(a-1)*ft(b-1)*ft(d))
    return (['Xếp hai đầu hàng trước. Đầu trái và đầu phải có thể là những loại nào?',
     f'Hai đầu là A rồi B, hoặc B rồi A. Phần giữa còn ${n-2}$ chỗ cho ${a-1}$ cuốn A, ${b-1}$ cuốn B, ${d}$ cuốn C.',
     f'Các cuốn cùng loại giống hệt nhau nên phần giữa có $\\dfrac{{{n-2}!}}{{{a-1}!\\cdot {b-1}!\\cdot {d}!}}$ cách. Nhân với số cách xếp hai đầu.'],[
     (f'{en}/2','Đây mới là một cách xếp hai đầu, chẳng hạn A bên trái và B bên phải. Còn cách ngược lại.'),(al,'Đây là số cách xếp cả hàng khi chưa có điều kiện về hai đầu.'),(2*al,'Số này gấp đôi số cách xếp tùy ý cả hàng. Có thêm điều kiện thì kết quả phải nhỏ hơn.')],
     lambda v:f'Phần giữa có ${S(en//2)}$ cách xếp. Kết quả phải gấp đôi số này, không phải ${S(v)}$.',en)
@K('DT',r'quanh bàn tròn')
def f(c):
    n,g=c.Q(r'Xếp (\d+) học sinh .*?có đúng (\d+) chỗ ngồi ở giữa'); d=g+1; bl=3 if d==2 else 4; av=n-2-bl; ans=2*av*ft(n-3)
    return (['Bàn tròn: cố định chỗ của An để không đếm trùng do xoay. Sau đó lần lượt chọn chỗ cho Bình, rồi cho Chi.',
     f'Khi An đã có chỗ, Bình có $2$ vị trí, một theo mỗi chiều. Chi phải tránh chỗ kề An và chỗ kề Bình.',
     f'Có ${n}-2$ chỗ trống, bỏ ${bl}$ chỗ kề An hoặc Bình thì còn lại chỗ cho Chi. Những người khác xếp tùy ý, có ${n-3}!$ cách.'],[
     (f'{av}*P({n-3})','Bạn mới xét một vị trí của Bình. Bình có thể ngồi theo hai chiều so với An.'),(f'2*{n-2}*P({n-3})','Bạn chưa dùng điều kiện của Chi. Chi không được ngồi cạnh An hoặc Bình.'),
     (f'2*{av}*P({n-2})',f'Bạn đã xếp ${n-2}$ người ở bước cuối. An, Bình và Chi đã có chỗ nên chỉ còn ${n-3}$ người.')],
     lambda v:f'Kết quả phải chia hết cho ${n-3}!={S(ft(n-3))}$. Bạn tính lại số chỗ còn lại cho Chi.',ans)
@K('DT',r'cặp học sinh được chỉ định')
def f(c):
    n,p=c.Q(r'Xếp (\d+) học sinh phân biệt vào một hàng\. Có (\d+) cặp'); s=2*p*ft(n-1); bo=4*comb(p,2)*ft(n-2); tr=8*ft(n-3) if p==3 else 0; al=ft(n); ans=al-s+bo-tr
    dk='$S_1-S_2$' if p==2 else '$S_1-S_2+S_3$'
    g3=(f'Một cặp dính nhau: ${2}\\cdot 2\\cdot {n-1}!$ lượt. Cả hai cặp dính nhau: $2^2\\cdot {n-2}!$ cách. Lấy ${n}!$ trừ số đầu rồi cộng số sau.' if p==2 else
        f'Số lượt vi phạm một cặp là $3\\cdot 2\\cdot {n-1}!$, hai cặp là $3\\cdot 2^2\\cdot {n-2}!$, ba cặp là $2^3\\cdot {n-3}!$. Từ ${n}!$ lần lượt trừ, cộng rồi trừ ba số này.')
    return (['Đếm trực tiếp khá rối. Bạn lấy tất cả cách xếp rồi bỏ những cách có cặp ngồi cạnh nhau.',
     f'Cặp ngồi cạnh nhau thì gộp thành một khối, có $2$ thứ tự bên trong. Những cách vi phạm nhiều cặp bị trừ lặp nên phải cộng bù.',g3],[
     (f'P({n})-{s}','Bạn mới trừ từng cặp. Những cách có hai cặp cùng ngồi cạnh đã bị trừ hai lần nên phải cộng lại.'),(al,'Đây là số cách xếp tùy ý. Còn phải bỏ những cách có cặp ngồi cạnh nhau.'),(f'{al}-{s}+{bo}' if p==3 else -1,'Bạn chưa trừ những cách có cả ba cặp cùng ngồi cạnh nhau.')],
     lambda v:f'Mọi số hạng trong phép tính đều chẵn nên kết quả phải chẵn. Số ${S(v)}$ là số lẻ.' if v%2 else f'Tính lại ${S(al)}-{S(s)}+{S(bo)}'+(f'-{S(tr)}' if tr else '')+f'$. Kết quả không phải ${S(v)}$.',ans)
if __name__=='__main__': chay('DT','ra-DT-T.txt')
