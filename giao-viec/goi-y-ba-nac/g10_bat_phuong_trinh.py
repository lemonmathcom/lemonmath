# -*- coding: utf-8 -*-
"""Gợi ý ba nấc và lời giải thích phương án sai: Toán 10, chương Bất phương trình và hệ bất phương trình bậc nhất hai ẩn.
H[số thứ tự] = (đáp án đúng, [3 gợi ý], {phương án sai: lời giải thích}).
Câu thử điểm: lời giải thích do diem()/he()/chon() tính ra từ số, sai chỗ nào máy báo ngay chỗ đó."""
import re, math
from fractions import Fraction as F
H = {}; O = {}          # O[n] = [phương án A..D dạng (x, y)], nạp từ ngân hàng trước khi gọi dung(O)
OPS = {'<=': lambda a, b: a <= b, '>=': lambda a, b: a >= b, '<': lambda a, b: a < b, '>': lambda a, b: a > b}
SIGN = {'<=': r'\le ', '>=': r'\ge ', '<': '<', '>': '>'}

def so(v):
    v = F(v).limit_denominator(1000)
    if v.denominator == 1: return str(v.numerator)
    if v.denominator in (2, 5, 10, 4) and v.denominator != 2: return str(float(v)).replace('.', '{,}')
    return ('-' if v < 0 else '') + r'\dfrac{%d}{%d}' % (abs(v.numerator), v.denominator)

class BPT:
    """BPT('3x-2y>4'): vế trái, dấu, vế phải là số."""
    def __init__(s, t):
        s.lhs, s.op, s.rhs = re.fullmatch(r'(.+?)(<=|>=|<|>)(.+)', t).groups(); s.c = F(s.rhs)
        s.f = lambda x, y: eval(re.sub(r'(?<=[\d)])(?=[xy(])', '*', s.lhs), {'x': F(x), 'y': F(y)})
        s.tex = s.lhs + SIGN[s.op] + so(s.c)
    def ok(s, p): return OPS[s.op](s.f(*p), s.c)
    def vs(s, p):
        """Vế câu nói kết quả thay số."""
        v = s.f(*p); head = '$%s=%s$' % (s.lhs, so(v)) if s.lhs not in ('x', 'y') else '$%s=%s$' % (s.lhs, so(v))
        if v == s.c: return head + ', đúng bằng vế phải'
        return head + (', lớn hơn $%s$' if v > s.c else ', nhỏ hơn $%s$') % so(s.c)

def thay(p): return 'Thay $x=%s$ và $y=%s$' % (so(p[0]), so(p[1]))
def loai(b, p):
    if b.f(*p) == b.c: return '%s thì %s. Dấu $%s$ không lấy trường hợp bằng, nên điểm này bị loại.' % (thay(p), b.vs(p), b.op)
    return '%s thì %s. Bất phương trình không được thoả mãn.' % (thay(p), b.vs(p))

def diem(n, key, bpt, hints, khong=False, rutgon=None):
    """Bốn phương án là bốn điểm, một bất phương trình. khong=True: đề hỏi điểm KHÔNG thoả mãn."""
    b = BPT(bpt); w = {}
    for L, p in zip('ABCD', O[n]):
        assert b.ok(p) == ((L == key) != khong), (n, L, p, b.tex)
        if L == key: continue
        if khong: w[L] = '%s thì %s nên điểm này thoả mãn. Đề hỏi điểm không thoả mãn.' % (thay(p), b.vs(p))
        else: w[L] = loai(b, p)
        if rutgon: w[L] = w[L].replace(' thì ', ' vào dạng rút gọn thì ', 1)
    H[n] = (key, hints, w)

def he(n, key, bpts, hints, khong=False):
    """Bốn phương án là bốn điểm, một hệ."""
    B = [BPT(t) for t in bpts]; w = {}
    for L, p in zip('ABCD', O[n]):
        bad = [b for b in B if not b.ok(p)]; assert (not bad) == ((L == key) != khong), (n, L, p)
        if L == key: continue
        if khong: w[L] = '%s thì mọi bất phương trình của hệ đều đúng. Đề hỏi điểm không thoả mãn hệ.' % thay(p)
        else:
            b = bad[0]; eq = b.f(*p) == b.c
            w[L] = '%s thì %s. Hệ cần $%s$%s, nên điểm này bị loại.' % (thay(p), b.vs(p), b.tex, ', không lấy dấu bằng' if eq else '')
            if eq: w[L] = '%s thì %s. Hệ cần $%s$ nên không lấy trường hợp bằng.' % (thay(p), b.vs(p), b.tex)
    H[n] = (key, hints, w)

def chon(n, key, p, bpts, hints, khong=False):
    """Một điểm cho sẵn, bốn phương án là bốn bất phương trình."""
    w = {}
    for L, t in zip('ABCD', bpts):
        b = BPT(t); assert b.ok(p) == ((L == key) != khong), (n, L, t)
        if L == key: continue
        if khong: w[L] = '%s thì %s. Điểm này vẫn thuộc miền nghiệm, trong khi đề hỏi trường hợp không thuộc.' % (thay(p), b.vs(p))
        else: w[L] = loai(b, p)
    H[n] = (key, hints, w)

def cuc(F_, dk, p):
    """(p thoả mãn hết điều kiện dk?, giá trị F_ tại p)."""
    return all(BPT(t).ok(p) for t in dk), F_(*map(F, p))

def dung(points):
    O.update(points)
    BN = [r'Dạng bậc nhất hai ẩn là $ax+by$ so với một số. Mỗi ẩn đứng riêng và chỉ có bậc $1$.', r'Tìm dấu hiệu làm hỏng dạng ấy: ẩn có mũ, hai ẩn nhân nhau, ẩn ở mẫu hoặc trong căn.', r'Loại từng phương án có một trong các dấu hiệu trên. Kiểm tra cả dấu: phải là bất phương trình chứ không phải phương trình.']
    THU = [r'Một cặp số là nghiệm khi thay vào ta được một mệnh đề đúng.', r'Thay lần lượt từng cặp vào vế trái rồi tính.', r'So kết quả với vế phải. Để ý dấu của đề có lấy trường hợp bằng không.']
    KTHU = [r'Đề hỏi cặp số không thoả mãn. Ba cặp còn lại đều là nghiệm.', r'Thay lần lượt từng cặp vào vế trái rồi tính.', r'So kết quả với vế phải. Cặp nào cho mệnh đề sai thì chọn cặp đó.']
    RG = [r'Đừng vội thay số. Bất phương trình còn ngoặc, bạn thu gọn trước cho dễ tính.', r'Bỏ ngoặc, chuyển hết ẩn về một vế và số về vế kia.', r'Thay từng điểm vào dạng đã thu gọn. Đọc kĩ đề hỏi điểm nằm trong hay nằm ngoài miền nghiệm.']
    HE = [r'Cặp số là nghiệm của hệ khi thoả mãn mọi bất phương trình của hệ.', r'Thay từng cặp vào bất phương trình đầu tiên để loại bớt.', r'Cặp nào còn lại thì thử tiếp vào các bất phương trình sau. Để ý dấu nào lấy trường hợp bằng.']
    KHE = [r'Đề hỏi điểm không thoả mãn hệ. Chỉ cần một bất phương trình sai là điểm bị loại khỏi miền nghiệm.', r'Thay toạ độ từng điểm vào từng bất phương trình của hệ.', r'Chú ý trường hợp hai vế bằng nhau: dấu $<$ và $>$ không nhận trường hợp này.']
    CB = [r'Điểm đã cho sẵn, chỉ bất phương trình thay đổi.', r'Thay toạ độ của điểm vào vế trái của từng phương án.', r'Mỗi phương án cho một mệnh đề về số. Mệnh đề nào hợp với câu hỏi của đề?']
    HINH = [r'Đường biên cho biết phương trình $ax+by=c$. Bạn đọc hai điểm mà nó đi qua.', r'Chọn một điểm dễ thử, thường là gốc $O$ nếu biên không đi qua $O$.', r'Xem điểm thử nằm trong hay ngoài miền nghiệm rồi chọn chiều của dấu. Nét liền thì lấy cả biên.']
    HHE = [r'Mỗi đường biên ứng với một bất phương trình. Bạn xét từng đường một.', r'Lấy một điểm nằm hẳn trong miền nghiệm trên hình và đọc toạ độ của nó.', r'Thay điểm ấy vào từng hệ. Hệ đúng phải thoả mãn ở mọi bất phương trình.']
    QH = [r'Trên miền đa giác, biểu thức bậc nhất đạt giá trị lớn nhất và nhỏ nhất tại đỉnh.', r'Tìm toạ độ các đỉnh bằng cách giải hệ hai đường biên cắt nhau. Nhớ kiểm tra đỉnh có thoả mãn các điều kiện còn lại không.', r'Tính giá trị biểu thức tại từng đỉnh rồi so sánh.']

    H[1] = ('A', BN, {'B': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.', 'C': r'Hai ẩn nhân với nhau: $xy$. Dạng bậc nhất không có tích hai ẩn.', 'D': r'Ẩn $x$ nằm ở mẫu trong $\dfrac1x$. Dạng bậc nhất không cho phép điều này.'})
    diem(2, 'B', '3x-2y>4', THU)
    H[3] = ('C', [r'Trả lời hai việc riêng: miền nghiệm nằm phía nào, và có lấy bờ không.', r'Thay toạ độ gốc $O(0;0)$ vào bất phương trình. Kết quả đúng hay sai?', r'Dấu $\ge$ có nhận trường hợp bằng không? Điều đó quyết định bờ có thuộc miền nghiệm không.'], {
        'A': r'Phần bờ đã đúng. Thay $O(0;0)$ được $0\ge6$ là sai, nên miền nghiệm không chứa gốc $O$.', 'B': r'Có hai chỗ cần sửa. Gốc $O$ không thoả mãn vì $0<6$, và dấu $\ge$ lấy cả bờ.', 'D': r'Phía của miền nghiệm đã đúng. Dấu $\ge$ nhận cả trường hợp bằng, nên bờ thuộc miền nghiệm.'})
    H[4] = ('B', [r'Viết phương trình đường thẳng đi qua $(2;0)$ và $(0;4)$ trước.', r'Đường thẳng cắt hai trục tại $2$ và $4$ có dạng $\dfrac x2+\dfrac y4=1$.', r'Thay $O(0;0)$ vào vế trái để chọn chiều của dấu. Miền này kể cả bờ, nên dấu phải nhận trường hợp bằng.'], {
        'A': r'Đường biên đã đúng. Nhưng $O(0;0)$ cho $0\le4$ là đúng, nên miền này lại chứa gốc $O$.', 'C': r'Đường $x+2y=4$ đi qua $(4;0)$ và $(0;2)$, không qua hai điểm của đề.', 'D': r'Chiều của dấu đã đúng. Đề nói kể cả bờ nên cần dấu $\ge$.'})
    H[5] = ('D', [r'Bạn kiểm tra lần lượt: đọc toạ độ, thay số, rồi so sánh.', r'Tính $1+2$ rồi so với $3$.', r'Kí hiệu $\le$ nghĩa là nhỏ hơn hoặc bằng. Lời giải đã dùng đúng nghĩa này chưa?'], {
        'A': r'$M(1;2)$ có hoành độ $1$ nên bước này đúng.', 'B': r'$M(1;2)$ có tung độ $2$ nên bước này đúng.', 'C': r'$1+2=3$ là phép tính đúng. Chỗ lệch nằm ở cách so sánh sau đó.'})
    diem(6, 'D', '2x+y>=1', [r'Đề hỏi điểm nằm ngoài miền nghiệm.', r'Thay toạ độ từng điểm vào $2x+y$.', r'Điểm nằm ngoài khi giá trị tính được nhỏ hơn $1$.'], khong=True)
    diem(7, 'D', '2x-y+1<0', THU); diem(8, 'B', 'x-2y<3', THU)
    chon(9, 'A', (1, 2), ['x-y<0', '2x-3y-1>0', '4x-y<0', 'x-3y-2>=0'], CB)
    H[9][2]['C'] = r'Thay $x=1$ và $y=2$ thì $4x=4$. Mệnh đề $4<2$ là sai.'
    H[10] = ('A', BN, {'B': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.', 'C': r'Hai ẩn nhân với nhau: $xy$. Dạng bậc nhất không có tích hai ẩn.', 'D': r'Mỗi ẩn đều có bậc $1$, nhưng ở đây có tới ba ẩn $x$, $y$ và $z$.'})
    H[11] = ('C', [r'Muốn là bất phương trình bậc nhất thì phải còn ít nhất một ẩn.', r'Thử $a=0$ và $b=1$: bất phương trình $y>c$ có được chấp nhận không?', r'Trường hợp nào làm cả hai ẩn cùng biến mất? Điều kiện cần loại đúng trường hợp đó.'], {
        'A': r'Khi $a=b=0$ thì cả hai ẩn biến mất, chỉ còn $0>c$.', 'B': r'Điều kiện này quá chặt. $x>2$ có $b=0$ mà vẫn là bất phương trình bậc nhất hai ẩn.', 'D': r'Điều kiện này quá chặt. $x+y>0$ có $c=0$ mà vẫn hợp lệ.'})
    diem(12, 'B', '2x+y<=5', THU); diem(13, 'D', '-x+3y>2', KTHU, khong=True)
    H[14] = ('C', [r'Biết $x=1$, bất phương trình chỉ còn một ẩn $y$.', r'Thay $x=1$ vào rồi chuyển số sang vế phải.', r'Tìm số nguyên nhỏ nhất thoả mãn. Dấu $\ge$ nhận cả trường hợp bằng.'], {
        'A': r'Thử lại: $4\cdot1+2\cdot2=8$, còn nhỏ hơn $12$.', 'B': r'Thử lại: $4\cdot1+2\cdot3=10$, còn nhỏ hơn $12$.', 'D': r'$y=5$ thoả mãn nhưng chưa nhỏ nhất. Với $y=4$ ta có $4+8=12$ vẫn đúng.'})
    w = {}
    for L, p in zip('ABCD', O[15]):
        v = 3 * p[0] - p[1]; assert (v == 7) == (L == 'A')
        if L != 'A': w[L] = '%s thì $3x-y=%s$, khác $7$.' % (thay(p), so(v))
    H[15] = ('A', [r'Điểm nằm trên đường thẳng khi toạ độ thoả mãn phương trình.', r'Thay toạ độ từng điểm vào $3x-y$.', r'Cẩn thận dấu khi tung độ âm: trừ một số âm là cộng.'], w)
    H[16] = ('B', [r'Dấu $\le$ gồm hai trường hợp: nhỏ hơn và bằng.', r'Điểm trên đường thẳng $ax+by=c$ ứng với trường hợp nào?', r'Thay một điểm như thế vào bất phương trình: mệnh đề $c\le c$ đúng hay sai?'], {
        'A': r'Điểm trên đường thẳng cho $ax+by=c$. Mệnh đề $c\le c$ đúng, nên đó là nghiệm.', 'C': r'Dấu $\le$ nhận trường hợp bằng, nên miền nghiệm chứa cả đường thẳng.', 'D': r'Các điểm có $ax+by<c$ cũng là nghiệm. Chúng lấp đầy cả một nửa mặt phẳng.'})
    H[17] = ('B', [r'Đường biên là một đường thẳng, nên nó được cho bởi phương trình.', r'Thay dấu bất đẳng thức bằng dấu bằng để có đường biên.', r'Điểm trên biên có là nghiệm khi dấu là $<$ không? Từ đó chọn nét liền hay nét đứt.'], {
        'A': r'$2x+3y<12$ là cả một miền. Đường biên phải là đường thẳng, viết bằng dấu $=$.', 'C': r'Đường biên đã đúng. Dấu $<$ không lấy biên, nên phải vẽ nét đứt.', 'D': r'$2x+3y>12$ là nửa mặt phẳng phía bên kia, không phải đường biên.'})
    H[18] = ('C', [r'Nét vẽ cho biết đường biên có thuộc miền nghiệm không.', r'Lấy một điểm trên biên, chẳng hạn $(2;0)$, rồi thử vào bất phương trình.', r'Biên thuộc miền nghiệm thì vẽ nét liền. Không thuộc thì vẽ nét đứt.'], {
        'A': r'Dấu $\le$ nhận trường hợp bằng, nên biên thuộc miền nghiệm. Khi đó ta vẽ nét liền.', 'B': r'Điểm $(2;0)$ nằm trên biên và cho $10\le10$ là đúng. Vậy biên thuộc miền nghiệm.', 'D': r'Nét vẽ có ý nghĩa: nét liền là lấy biên, nét đứt là không lấy.'})
    H[19] = ('A', [r'Thử một điểm nghĩa là thay toạ độ của nó vào.', r'Tính $3x-2y$ tại $O(0;0)$.', r'So kết quả với $6$. Mệnh đề thu được đúng hay sai?'], {
        'B': r'$0$ nhỏ hơn $6$, không phải lớn hơn. Mệnh đề $0<6$ đúng nên $O$ là nghiệm.', 'C': r'Trên biên thì $3x-2y=6$. Tại $O$ giá trị này bằng $0$.', 'D': r'Chỉ cần thay $x=0$ và $y=0$ là xác định được ngay.'})
    H[20] = ('D', [r'Thay $O(0;0)$ vào vế trái được bao nhiêu?', r'Kết quả đúng thì miền nghiệm chứa $O$. Kết quả sai thì miền nghiệm nằm phía bên kia.', r'Sau đó xét bờ: dấu $\ge$ có nhận trường hợp bằng không?'], {
        'A': r'Trên biên thì $x-2y=4$. Tại $O$ giá trị này bằng $0$.', 'B': r'Thay $O$ được $0\ge4$ là sai, nên miền nghiệm không chứa $O$. Dấu $\ge$ cũng lấy cả bờ.', 'C': r'Phần bờ đã đúng. Thay $O$ được $0\ge4$ là sai, nên miền nghiệm không chứa $O$.'})
    H[21] = ('A', [r'Thay $O(0;0)$ vào $2x+y$ rồi so với $6$.', r'$O$ có $2x+y<6$. Nửa mặt phẳng không chứa $O$ thì ngược lại.', r'Đề nói có kể bờ, nên dấu phải nhận trường hợp bằng.'], {
        'B': r'Chiều của dấu đã đúng. Đề nói có kể bờ nên cần dấu $\ge$.', 'C': r'Thay $O$ được $0\le6$ là đúng, nên miền này chứa gốc toạ độ.', 'D': r'Thay $O$ được $0<6$ là đúng, nên miền này chứa gốc toạ độ. Dấu $<$ cũng không lấy bờ.'})
    H[22] = ('B', [r'Tách thành hai việc: chọn nét vẽ và chọn phía.', r'Dấu $>$ không nhận trường hợp bằng. Vậy biên vẽ nét gì?', r'Thử $O(0;0)$ vào bất phương trình để chọn phía.'], {
        'A': r'Dấu $>$ không lấy biên nên phải vẽ nét đứt. Gốc $O$ cho $0>6$ là sai, nên cũng phải chọn phía kia.', 'C': r'Phía đã đúng. Dấu $>$ không lấy biên nên phải vẽ nét đứt.', 'D': r'Nét vẽ đã đúng. Gốc $O$ cho $0>6$ là sai, nên phải chọn phía không chứa $O$.'})
    diem(23, 'A', 'x+2y<4', THU)
    H[24] = ('C', [r'Nét liền cho biết điều gì về đường biên?', r'Thay toạ độ $M(-2;1)$ vào $3x-2y$.', r'So kết quả với $6$ để chọn chiều của dấu, rồi kết hợp với nét liền.'], {
        'A': r'Tại $M(-2;1)$ ta có $3x-2y=-8$, nhỏ hơn $6$. Nét liền cũng cần dấu có trường hợp bằng.', 'B': r'Tại $M(-2;1)$ ta có $3x-2y=-8$, nhỏ hơn $6$. Chiều của dấu phải ngược lại.', 'D': r'Chiều của dấu đã đúng. Biên vẽ nét liền nên phải lấy cả trường hợp bằng.'})
    H[25] = ('D', [r'$x=5$ là đường thẳng đứng hay nằm ngang?', r'Các điểm có hoành độ nhỏ hơn $5$ nằm bên nào của đường này?', r'Dấu $\le$ có lấy bờ không?'], {
        'A': r'Bất phương trình nói về $x$, nên bờ là đường thẳng đứng $x=5$. Đường $y=5$ nằm ngang.', 'B': r'Bờ $y=5$ ứng với điều kiện về $y$. Ở đây điều kiện là của $x$.', 'C': r'Bên phải đường $x=5$ là các điểm có $x>5$. Đề cần $x\le5$.'})
    H[26] = ('B', [r'$y=-2$ là đường thẳng đứng hay nằm ngang?', r'Các điểm có tung độ lớn hơn $-2$ nằm phía nào của đường này?', r'Dấu $>$ có lấy bờ không?'], {
        'A': r'Phía dưới đường $y=-2$ là các điểm có $y<-2$. Dấu $>$ cũng không lấy bờ.', 'C': r'Đường $x=-2$ thẳng đứng, ứng với điều kiện về $x$. Đề cho điều kiện về $y$.', 'D': r'Bờ phải là $y=-2$. Đường $y=2$ là đường khác.'})
    H[27] = ('C', [r'Muốn tìm $x$, chia hai vế cho $4$.', r'Chia cho một số dương thì chiều của dấu có đổi không?', r'Dấu $\ge$ nhận trường hợp bằng, nên kết quả cũng phải giữ điều đó.'], {
        'A': r'Chia hai vế cho $4$ là số dương nên giữ nguyên chiều. Dấu $\ge$ không đổi thành $\le$.', 'B': r'Với $x=3$ ta có $12\ge12$ là đúng. Kết quả phải nhận cả $x=3$.', 'D': r'Thử $x=0$: $0\ge12$ là sai. Chia cho số dương thì giữ nguyên chiều.'})
    H[28] = ('A', [r'Muốn tìm $y$, chia hai vế cho $-2$.', r'Chia hai vế cho một số âm thì chiều của dấu thay đổi thế nào?', r'Thử lại với $y=0$ để chắc chắn mình chọn đúng chiều.'], {
        'B': r'Chia cho số âm phải đổi chiều. Thử $y=0$: $0<6$ là đúng, vậy $0$ phải thuộc tập nghiệm.', 'C': r'Chiều đã đúng. Với $y=-3$ ta có $6<6$ là sai, nên không lấy dấu bằng.', 'D': r'Chia cho số âm phải đổi chiều. Dấu $<$ cũng không nhận trường hợp bằng.'})
    H[29] = ('C', [r'Viết doanh thu theo $x$ và $y$ từ bảng giá.', r'“Ít nhất” nghĩa là doanh thu lớn hơn hoặc bằng số đã cho.', r'Có $30x+45y\ge1800$ rồi, chia hai vế cho $15$.'], {
        'A': r'Hệ số đã đúng. “Ít nhất” ứng với dấu $\ge$, không phải $\le$.', 'B': r'Hai hệ số bị đổi chỗ. Chia $30x+45y$ cho $15$ được $2x+3y$.', 'D': r'“Ít nhất $1800$” nghĩa là từ $1800$ trở lên. Dấu $<$ cho điều ngược lại.'})
    H[30] = ('A', [r'Viết khối lượng của $x$ kiện loại A và của $y$ kiện loại B.', r'Loại A nặng $2$ kg nên góp $2x$. Loại B góp bao nhiêu?', r'“Phải nhỏ hơn” ứng với dấu nào? Có nhận trường hợp bằng không?'], {
        'B': r'“Nhỏ hơn $300$ kg” không nhận trường hợp bằng $300$. Dấu cần dùng là $<$.', 'C': r'Hai hệ số bị đổi chỗ. Loại A nặng $2$ kg nên góp $2x$.', 'D': r'Tổng khối lượng phải nhỏ hơn $300$ kg. Dấu $>$ cho điều ngược lại.'})
    H[31] = ('D', [r'Viết tổng chi phí theo $x$ và $y$.', r'“Không quá” nghĩa là nhỏ hơn hoặc bằng.', r'Có $0{,}5x+2y\le120$ rồi, nhân hai vế với $2$ để hết số thập phân.'], {
        'A': r'Hệ số đã đúng. “Không quá” vẫn nhận trường hợp bằng, nên cần dấu $\le$.', 'B': r'Hai hệ số bị đổi chỗ. Trang đen trắng giá $0{,}5$, nhân $2$ được $1$.', 'C': r'“Không quá” ứng với dấu $\le$. Dấu $\ge$ nghĩa là chi ít nhất chừng ấy.'})
    H[32] = ('B', [r'Viết số lít dùng cho $x$ chuyến loại A và $y$ chuyến loại B.', r'Loại A dùng $3$ lít mỗi chuyến nên góp $3x$.', r'“Không vượt quá” có nhận trường hợp dùng hết đúng $210$ lít không?'], {
        'A': r'Hai hệ số bị đổi chỗ. Loại A dùng $3$ lít nên góp $3x$.', 'C': r'Dùng hết đúng $210$ lít vẫn được. Dấu cần dùng là $\le$.', 'D': r'“Không vượt quá” ứng với dấu $\le$. Dấu $\ge$ cho điều ngược lại.'})
    H[33] = ('A', [r'Viết doanh thu theo $x$ và $y$.', r'“Ít nhất” nghĩa là lớn hơn hoặc bằng.', r'Có $80x+50y\ge6000$ rồi, chia hai vế cho $10$.'], {
        'B': r'Hệ số đã đúng. “Ít nhất” ứng với dấu $\ge$.', 'C': r'Hai hệ số bị đổi chỗ. Vé người lớn giá $80$ nên đi với $x$.', 'D': r'“Ít nhất $6000$” nghĩa là từ $6000$ trở lên. Dấu $<$ cho điều ngược lại.'})
    H[34] = ('C', [r'Tổng khối lượng gồm hai loại thùng và cả thiết bị có sẵn.', r'Viết $8x+12y+80\le500$ rồi chuyển số $80$ sang vế phải.', r'Rút gọn bằng cách chia hai vế cho $4$.'], {
        'A': r'Các số đã đúng. “Không được vượt quá” ứng với dấu $\le$.', 'B': r'Bạn quên $80$ kg thiết bị có sẵn trên xe.', 'D': r'“Không được vượt quá” vẫn nhận trường hợp bằng, nên cần dấu $\le$.'})
    H[35] = ('C', HINH, {'A': r'Đường biên đã đúng. Gốc $O$ cho $0\ge1$ là sai, trong khi miền được tô chứa $O$.', 'B': r'Đường $x+y=1$ đi qua $(0;1)$, không qua $(0;-1)$.', 'D': r'Đường $x+y=1$ không qua $(0;-1)$. Gốc $O$ cũng không thoả mãn $x+y\ge1$.'})
    H[36] = ('D', [HINH[0], r'Điểm thử đã có sẵn: $M(3;1)$ thuộc miền nghiệm.', r'Thay $M$ vào vế trái rồi so với vế phải để chọn chiều của dấu. Biên vẽ nét liền.'], {
        'A': r'Tại $M(3;1)$ ta có $2x+y=7$, lớn hơn $4$. Nét liền cũng cần dấu có trường hợp bằng.', 'B': r'Đường $x+2y=4$ đi qua $(4;0)$ và $(0;2)$, không qua hai điểm của đề.', 'C': r'Đường $x+2y=4$ đi qua $(4;0)$ và $(0;2)$. Bạn thử lại với điểm $(2;0)$.'})
    H[37] = ('B', HINH, {'A': r'Đường biên đã đúng. Gốc $O$ cho $0\ge10$ là sai, mà miền nghiệm lại chứa $O$.', 'C': r'Đường $2x+y=10$ đi qua $(5;0)$ và $(0;10)$, không qua $A$ và $B$.', 'D': r'Đường $2x+y=10$ không qua $A(0;5)$. Gốc $O$ cũng không thoả mãn $2x+y\ge10$.'})
    H[38] = ('D', [HINH[0], r'Thay $O(0;0)$ vào vế trái. Kết quả dương hay âm?', r'Miền nghiệm không chứa $O$ nên dấu phải ngược với kết quả ấy. Biên nét đứt thì không lấy dấu bằng.'], {
        'A': r'Gốc $O$ cho $6>0$ là đúng, nên miền này chứa $O$. Đề cần miền không chứa $O$.', 'B': r'Đường $3x+2y+6=0$ đi qua $(0;-3)$, không qua $B(0;3)$.', 'C': r'Chiều của dấu đã đúng. Biên vẽ nét đứt nên không lấy trường hợp bằng.'})
    diem(39, 'B', '-2x+3y-5>0', THU); diem(40, 'D', 'x+2y-3>0', KTHU, khong=True)
    chon(41, 'D', (9, 8), ['2x-5y-1>0', 'x-y<0', 'x+3y-5<0', '2x-y+1>=0'], CB)
    diem(42, 'C', 'x+2y<4', RG, khong=True, rutgon=1)
    w = {}
    for L, (a, b) in zip('ABCD', ((90, 30), (85, 35), (78, 42), (83, 37))):
        t = 15 * a + 20 * b; assert (t >= 2000) == (L == 'C')
        if L != 'C': w[L] = r'Số tiền thu được là $%d\cdot15+%d\cdot20=%d$ nghìn đồng, chưa đủ $2000$ nghìn đồng.' % (a, b, t)
    H[43] = ('C', [r'Đổi mọi số tiền về cùng đơn vị nghìn đồng cho gọn.', r'Với $x$ ly loại $A$ và $y$ ly loại $B$, điều kiện là $15x+20y\ge2000$.', r'Tính $15x+20y$ cho từng phương án rồi so với $2000$.'], w)
    H[44] = ('C', [r'Có hai loại điều kiện: tổng chi phí và thời lượng mà mỗi đài chấp nhận.', r'Truyền hình hiệu quả hơn nhiều, nên phát thanh chỉ lấy mức ít nhất mà đài chấp nhận.', r'Lấy $12$ triệu trừ tiền phát thanh, rồi chia cho giá mỗi phút truyền hình.'], {
        'A': r'Chi phí là $3\cdot1{,}5+5\cdot4=24{,}5$ triệu đồng, vượt $12$ triệu. Truyền hình cũng chỉ nhận tối đa $4$ phút.', 'B': r'Chi phí là $5\cdot1{,}5+3\cdot4=19{,}5$ triệu đồng, vượt $12$ triệu.', 'D': r'Đài phát thanh chỉ nhận từ $3$ phút trở lên. $\dfrac58$ phút là quá ngắn.'})
    assert 3 * 1.5 + 5 * 4 == 24.5 and 5 * 1.5 + 3 * 4 == 19.5 and 3 * 1.5 + 15 / 8 * 4 == 12
    chon(45, 'A', (-1, 3), ['-3x+2y-4<0', 'x+3y>0', '3x-y<=0', '2x-y+4<0'], CB, khong=True)
    diem(46, 'C', '-x+3y>1', RG, rutgon=1); diem(47, 'B', '3x+2y<6', RG, khong=True, rutgon=1)
    H[48] = ('A', [r'Thử lần lượt từng điểm. Các điểm đều có toạ độ rất gọn.', r'Với điểm $(1;-1)$, vế trái là $(1+\sqrt3)+(1-\sqrt3)$. Các căn sẽ thế nào?', r'So kết quả với $2$. Dấu $\ge$ nhận cả trường hợp bằng.'], {
        'B': r'Vế trái bằng $-(1+\sqrt3)+(1-\sqrt3)=-2\sqrt3$, nhỏ hơn $2$.', 'C': r'Vế trái bằng $-(1+\sqrt3)-(1-\sqrt3)=-2$, nhỏ hơn $2$.', 'D': r'Vế trái bằng $-\sqrt3-3-\sqrt3+3=-2\sqrt3$, nhỏ hơn $2$.'})
    s3 = math.sqrt(3); g = lambda x, y: (1 + s3) * x - (1 - s3) * y
    assert abs(g(1, -1) - 2) < 1e-9 and abs(g(-1, -1) + 2 * s3) < 1e-9 and abs(g(-1, 1) + 2) < 1e-9 and abs(g(-s3, s3) + 2 * s3) < 1e-9
    diem(49, 'B', '-x+2y>8', RG, rutgon=1); diem(50, 'C', '2x-y+1<0', THU); diem(51, 'B', '-x+3y-2>0', THU); diem(52, 'D', '2x+y-7>0', KTHU, khong=True)
    chon(53, 'D', (19, 8), ['2x-5y-1>0', 'x-y<0', '3x-y-5<0', 'x-2y+1>=0'], CB); diem(54, 'C', '2x-y<0', THU)
    KG = [r'Đường biên cắt hai trục tại những điểm nào? Từ đó nhận ra phương trình của nó.', r'Thay gốc $O(0;0)$ vào vế trái của phương trình biên.', r'Xem $O$ nằm ở phần không gạch hay phần bị gạch, rồi chọn chiều của dấu.']
    H[55] = ('B', KG, {'A': r'Đường biên đã đúng. Gốc $O$ nằm ở phần không gạch, mà $0>3$ lại sai.', 'C': r'Đường $x-2y=3$ cắt trục hoành tại $3$. Trên hình, biên cắt trục hoành tại $\dfrac32$.', 'D': r'Đường $x-2y=3$ cắt trục hoành tại $3$. Trên hình, biên cắt trục hoành tại $\dfrac32$.'})
    H[56] = ('B', KG, {'A': r'Đường biên đã đúng. Gốc $O$ nằm ở phần không gạch, mà $0<-6$ lại sai.', 'C': r'Đường $3x-2y=0$ đi qua gốc $O$. Biên trên hình cắt trục tại $-2$ và $3$.', 'D': r'Đường $3x-2y=0$ đi qua gốc $O$. Biên trên hình không đi qua $O$.'})
    H[57] = ('B', KG, {'A': r'Đường biên đã đúng. Gốc $O$ cho $0<8$ là đúng, trong khi $O$ nằm ở phần bị gạch.', 'C': r'Đường $2x-4y=-5$ không đi qua $(4;0)$. Tại điểm này $2x-4y=8$.', 'D': r'Đường $2x-4y=-3$ không đi qua $(4;0)$. Tại điểm này $2x-4y=8$.'})
    H[58] = ('A', KG, {'B': r'Đường biên đã đúng. Gốc $O$ nằm ở phần không gạch, mà $0>6$ lại sai.', 'C': r'Đường $3x+2y=0$ đi qua gốc $O$. Biên trên hình cắt trục tại $2$ và $3$.', 'D': r'Đường $3x+2y=0$ đi qua gốc $O$. Biên trên hình không đi qua $O$.'})
    H[59] = ('C', [r'Gọi $x$, $y$ là số quyển mỗi loại. Tổng tiền không quá $15$ nghìn đồng.', r'Muốn mua được nhiều quyển thì nên ưu tiên loại rẻ hơn. Nhưng phải có cả hai loại.', r'Lấy đúng $1$ quyển loại $B$, số tiền còn lại mua được mấy quyển loại $A$?'], {
        'A': r'Vẫn mua thêm được. $3$ quyển loại $A$ và $1$ quyển loại $B$ hết $13$ nghìn đồng.', 'B': r'$5$ quyển loại $A$ vừa hết $15$ nghìn đồng, nhưng khi đó không có loại $B$.', 'D': r'$6$ quyển loại rẻ nhất đã hết $18$ nghìn đồng, vượt số tiền của Lan.'})
    H[60] = ('A', [r'Trong hình vuông, phần nào không thuộc miền $2x+y\ge2$?', r'Đường $2x+y=2$ cắt hai trục tại $(1;0)$ và $(0;2)$, tạo với $O$ một tam giác vuông nhỏ.', r'Lấy diện tích hình vuông trừ diện tích tam giác ấy, cho bằng $2022$.'], {
        'B': r'$44{,}5^2=1980{,}25$ còn nhỏ hơn $2023$. Vậy $a$ phải lớn hơn $44{,}5$.', 'C': r'$45^2=2025$ đã vượt $2023$. Vậy $a$ phải nhỏ hơn $45$.', 'D': r'$44^2=1936$ còn nhỏ hơn $2023$. Vậy $a$ phải lớn hơn $44$.'})
    assert 44.5 ** 2 == 1980.25 < 2023 < 2025
    diem(61, 'A', '2x-2y-1<0', THU)
    H[62] = ('B', BN, {'A': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.', 'C': r'Ẩn $x$ nằm ở mẫu trong $\dfrac1x$. Dạng bậc nhất không cho phép điều này.', 'D': r'Hai ẩn nhân với nhau: $xy$. Dạng bậc nhất không có tích hai ẩn.'})
    diem(63, 'C', '3x+y-4<=0', KTHU, khong=True); diem(64, 'B', '2x-y>3', THU)
    w = {}
    for L, p in zip('ABCD', O[65]):
        assert (p[0] < F(1, 2)) == (L == 'A')
        if L != 'A': w[L] = r'Rút gọn được $x\ge\dfrac12$. Điểm này có $x=%s$ nên thuộc miền nghiệm.' % so(p[0])
    H[65] = ('A', [RG[0], RG[1], r'Sau khi rút gọn, ẩn $y$ còn lại không? Khi đó chỉ cần nhìn hoành độ của từng điểm.'], w)
    chon(66, 'A', (2, -1), ['x-2y>=4', 'x+3y>0', '2x-y<4', 'y-x>0'], CB)
    H[67] = ('D', BN, {'A': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.', 'B': r'Có tích $xy$. Dạng bậc nhất không có tích hai ẩn.', 'C': r'Có $y^2$, nên ẩn $y$ không còn bậc $1$.'})
    H[68] = ('C', [r'Mỗi nghiệm là một cặp số, ứng với một điểm trên mặt phẳng.', r'Miền nghiệm của $2x+3y\le6$ là hình gì trên mặt phẳng toạ độ?', r'Một nửa mặt phẳng có bao nhiêu điểm?'], {
        'A': r'$(0;0)$ là một nghiệm, nhưng $(1;1)$ và $(-1;0)$ cũng là nghiệm.', 'B': r'$(0;0)$ cho $0\le6$ là đúng, nên bất phương trình có nghiệm.', 'D': r'$(0;0)$, $(1;0)$ và $(0;1)$ đã là ba nghiệm khác nhau.'})
    diem(69, 'D', 'x-2y+5>0', KTHU, khong=True); diem(70, 'C', 'x+2y<-4', THU); diem(71, 'D', 'x+2y<4', RG, khong=True, rutgon=1)
    chon(72, 'A', (-1, 3), ['-3x+2y-4>0', 'x+y<0', '2x-y+2>0', 'x-2y+3>0'], CB)
    chon(73, 'D', (3, -2), ['2x+7y>1', 'x+5y>=3', '4x+2y<7', 'x-5y>=3'], CB)
    H[74] = ('C', BN, {'A': r'Ẩn $x$ nằm trong dấu căn: $\sqrt x$. Khi đó $x$ không còn bậc $1$.', 'B': r'Có tích $xy$. Dạng bậc nhất không có tích hai ẩn.', 'D': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.'})
    chon(75, 'B', (3, -2), ['x-5y>=3', '2x+7y>1', 'x+y<3', '3x+2y<7'], CB, khong=True)
    H[76] = ('B', BN, {'A': r'Đây là phương trình vì có dấu $=$. Đề hỏi bất phương trình.', 'C': r'Có $x^2$, nên ẩn $x$ không còn bậc $1$.', 'D': r'Cả hai ẩn đều có bậc $2$.'})

    BNH = [r'Hệ bất phương trình bậc nhất hai ẩn gồm toàn bất phương trình bậc nhất với cùng hai ẩn.', r'Kiểm tra từng dòng của mỗi hệ. Chỉ một dòng hỏng là cả hệ bị loại.', r'Dấu hiệu hỏng: ẩn có mũ, tích hai ẩn hoặc ẩn ở mẫu. Thêm ẩn thứ ba hay có dấu $=$ cũng không được.']
    H[77] = ('B', BNH, {'A': r'Dòng thứ hai có $x^2$ nên không phải bậc nhất.', 'C': r'Dòng đầu có tích $xy$ nên không phải bậc nhất.', 'D': r'Dòng đầu là phương trình vì có dấu $=$.'})
    he(78, 'A', ['x+y<=3', '2x-y>0'], HE)
    H[79] = ('C', [r'Đỉnh của miền nghiệm phải thoả mãn mọi điều kiện của hệ.', r'Thay toạ độ từng điểm vào cả bốn điều kiện.', r'Chú ý điều kiện $x\le3$. Nó cắt bớt miền nghiệm ở phía bên phải.'], {
        'A': r'$(3;2)$ là giao của $x=3$ với $x+y=5$ và thoả mãn mọi điều kiện, nên là một đỉnh.', 'B': r'$(0;5)$ là giao của $x=0$ với $x+y=5$ và thoả mãn mọi điều kiện, nên là một đỉnh.', 'D': r'$(3;0)$ là giao của $x=3$ với $y=0$ và thoả mãn mọi điều kiện, nên là một đỉnh.'})
    H[80] = ('B', [r'Đề đã cho sẵn bốn đỉnh.', r'Giá trị lớn nhất của $F$ đạt tại một trong các đỉnh.', r'Tính $x+2y$ tại từng đỉnh rồi so sánh. Nhớ nhân đôi tung độ.'], {
        'A': r'$6$ là giá trị tại $(0;3)$. Còn một đỉnh khác cho giá trị lớn hơn.', 'C': r'Không đỉnh nào cho $16$. Bạn tính lại $x+2y$ tại bốn đỉnh.', 'D': r'$4$ là giá trị tại $(4;0)$. Còn hai đỉnh khác cho giá trị lớn hơn.'})
    H[81] = ('C', [r'Bạn kiểm tra lần lượt từng phép tính và từng phép so sánh.', r'Tính $1-2$ rồi so với $0$.', r'Số âm có thể lớn hơn $0$ không?'], {
        'A': r'$1+2=3$ là phép tính đúng.', 'B': r'$1-2=-1$ là phép tính đúng. Bạn xem kết quả này được dùng thế nào ở bước sau.', 'D': r'$3\le3$ là đúng, vì dấu $\le$ nhận trường hợp bằng.'})
    he(82, 'D', ['x+3y<=0', 'x-2y>=1'], HE)
    H[83] = ('C', BNH, {'A': r'Dòng thứ hai có $y^2$ nên không phải bậc nhất.', 'B': r'Dòng thứ hai có $x^2$ nên không phải bậc nhất.', 'D': r'Dòng thứ hai có thêm ẩn $z$, nên hệ có ba ẩn.'})
    he(84, 'C', ['2x-5y-1>0', '2x+y+5>0', 'x+y+1<0'], HE); he(85, 'C', ['x+2y<=8', '3x-y>3'], HE); he(86, 'D', ['x-y+2>0', '2x+y>3'], HE)
    H[87] = ('C', [r'Thay $O(0;0)$ thì chỉ còn lại các hằng số.', r'Tính $x+3y-6$ và $2x+y+4$ tại $O$.', r'Một giá trị âm, một giá trị dương. Hệ nào có đúng hai dấu ấy?'], {
        'A': r'Tại $O$ ta có $x+3y-6=-6$, là số âm. Dòng đầu phải là dấu $<$.', 'B': r'Tại $O$ hai vế trái lần lượt bằng $-6$ và $4$. Cả hai dấu trong hệ này đều ngược.', 'D': r'Tại $O$ ta có $2x+y+4=4$, là số dương. Dòng thứ hai phải là dấu $>$.'})
    he(88, 'C', ['x+y<=2', 'x-2y>=4', 'x>0'], HE); he(89, 'A', ['x+y<=2', 'x>=-3', 'y>=-1'], KHE, khong=True)
    he(90, 'A', ['x-y+1<0', '2x-y+4>0', 'x+y-4<0'], KHE, khong=True); he(91, 'D', ['x-2y<0', 'x+3y>-2', 'y-x<3'], HE)
    H[92] = ('C', [r'Gọi số trứng giỏ $A$, giỏ $B$ là $m$, $n$ với $m+n=20$. Xác suất là tích hai phân số có mẫu $m$ và $n$.', r'Mẫu số $84$ cho biết $mn$ phải chia hết cho $84$. Cặp $m>n$ nào có tổng $20$ thoả mãn?', r'Khi đó tích số trứng lành ở hai giỏ là $55$. Phân tích $55$ thành hai thừa số vừa với mỗi giỏ.'], {
        'A': r'$6$ là tổng số trứng trong giỏ $B$. Đề hỏi số trứng lành trong giỏ $A$.', 'B': r'$14$ là tổng số trứng trong giỏ $A$. Đề chỉ hỏi số trứng lành.', 'D': r'Tích số trứng lành ở hai giỏ là $55$, mà $55$ không chia hết cho $10$.'})
    assert [m for m in range(11, 20) if m * (20 - m) % 84 == 0] == [14]
    H[93] = ('D', [r'Có hai giới hạn: diện tích và số công. Mỗi giới hạn cho một bất phương trình.', r'Số công là $20x+30y\le180$. Bạn chia hai vế cho $10$.', r'Diện tích không âm nên $x\ge0$ và $y\ge0$. Dùng hết đúng $8$ ha hoặc đúng $180$ công vẫn được.'], {
        'A': r'“Không vượt quá $180$ công” ứng với dấu $\le$, không phải $\ge$.', 'B': r'Dùng hết đúng $180$ công vẫn được nên cần dấu $\le$. Hộ này cũng có thể không trồng đậu.', 'C': r'Số công cho cà phê là $30y$, chia $10$ được $3y$. Trồng hết đúng $8$ ha cũng được.'})
    he(94, 'C', ['x+3y<=0', 'x-2y>=1'], HE); he(95, 'D', ['3x+4y-1>0', 'x+2y-3<=0'], KHE, khong=True); he(96, 'A', ['x>0', 'x-y<=2', 'x+y<=1'], HE)
    H[97] = ('D', HHE, {'A': r'Lấy điểm $(1;-1)$ trong miền không tô. Ở đó $2x-y=3$, không nhỏ hơn $1$.', 'B': r'Lấy điểm $(1;-1)$ trong miền không tô. Ở đó $2x+y=1$, không lớn hơn $2$.', 'C': r'Lấy điểm $(1;-1)$ trong miền không tô. Ở đó $2x-y=3$ và $x+y=0$, trái cả hai dòng đầu.'})
    H[98] = ('A', [r'Chọn trong mỗi miền một điểm có toạ độ dễ đọc.', r'Thay toạ độ điểm ấy vào cả hai bất phương trình.', r'Chỉ cần một bất phương trình sai là loại được cả miền. Miền nào thoả mãn cả hai?'], {
        'B': r'Điểm $(0;2)$ nằm ở miền 2 và cho $x-y=-2$, không lớn hơn $-1$.', 'C': r'Điểm $(-3;0)$ nằm ở miền 3 và cho $x-y=-3$, không lớn hơn $-1$.', 'D': r'Điểm $(0;-1)$ nằm ở miền 4 và cho $x+2y=-2$, không lớn hơn $2$.'})
    H[99] = ('B', HHE, {'A': r'Điểm $(3;0)$ nằm trong miền không gạch và cho $x-y=3$, không nhỏ hơn $1$.', 'C': r'Điểm $(3;0)$ nằm trong miền không gạch nhưng làm sai cả hai bất phương trình này.', 'D': r'Điểm $(3;0)$ nằm trong miền không gạch và cho $x+y=3$, không nhỏ hơn $1$.'})
    H[100] = ('A', [r'Rút gọn hệ: $x+y\le5$, $y\le2$ và $x+2y\le6$ cùng $x,y\ge0$.', r'Tìm các đỉnh bằng cách cho từng cặp đường biên cắt nhau. Miền này có năm đỉnh.', r'Vẽ hai đường $x=2$ và $x=4$. Miền được chia thành một hình chữ nhật, một hình thang và một tam giác.'], {
        'B': r'$\dfrac{25}{2}$ là diện tích tam giác $x+y\le5$ với $x,y\ge0$. Còn phải cắt bớt theo hai điều kiện kia.', 'C': r'Miền này nằm trong hình chữ nhật dài $5$ và cao $2$, nên diện tích không thể quá $10$.', 'D': r'$10$ là diện tích hình chữ nhật dài $5$ và cao $2$. Miền nghiệm nhỏ hơn vì bị cắt góc.'})
    V = [(0, 0), (5, 0), (4, 1), (2, 2), (0, 2)]; assert abs(sum(V[i][0] * V[(i + 1) % 5][1] - V[(i + 1) % 5][0] * V[i][1] for i in range(5))) == 15
    GT = {'<0,>': r'Điểm $(3;0)$ thuộc phần không tô và cho $x-y=3$, là số dương. Dòng đầu phải là dấu $>$.', '>,<': r'Điểm $(3;0)$ thuộc phần không tô và cho $2x-y=6$, không nhỏ hơn $1$.', '<,<': r'Điểm $(3;0)$ thuộc phần không tô nhưng làm sai cả hai bất phương trình này.'}
    H[101] = ('B', HHE, {'A': GT['<0,>'], 'C': GT['>,<'], 'D': GT['<,<']})
    H[102] = ('B', HHE, {'A': r'Điểm $(-3;0)$ thuộc phần không gạch nhưng làm sai cả hai bất phương trình này.', 'C': r'Điểm $(-3;0)$ thuộc phần không gạch và cho $2x+y+2=-4$, là số âm.', 'D': r'Điểm $(-3;0)$ thuộc phần không gạch và cho $x+3y-3=-6$, là số âm.'})
    H[103] = ('C', [r'Vẽ ba đường biên $x=-1$, $x+y=0$ và $y=0$.', r'Tìm giao điểm của từng cặp đường.', r'Miền bị chặn bởi mấy đoạn thẳng? Đếm số đỉnh là biết hình.'], {
        'A': r'Một nửa mặt phẳng chỉ có một đường biên. Hệ này có ba đường cùng chặn miền.', 'B': r'Ba đường biên chỉ tạo ra ba đỉnh $(-1;0)$, $(0;0)$ và $(-1;1)$.', 'D': r'Ba đường biên không thể tạo ra năm cạnh.'})
    TG = {'B': r'Điểm $(0;1)$ thuộc phần không gạch và cho $3x+2y=2$, không nhỏ hơn $-6$.', 'C': r'Phần không gạch lấy cả những điểm có $x<0$, chẳng hạn $(-1;1)$. Biên nằm ngang là $y=0$.', 'D': r'Phần không gạch lấy cả những điểm có $x<0$. Trục hoành là một biên nên cần điều kiện của $y$.'}
    H[104] = ('A', HHE, TG); H[112] = ('A', HHE, TG)
    H[105] = ('C', HHE, {'A': r'Gốc $O$ thuộc miền không gạch. Tại $O$ hai vế trái bằng $-1$ và $4$, ngược cả hai dấu.', 'B': r'Gốc $O$ thuộc miền không gạch và cho $x+y-1=-1$, là số âm.', 'D': r'Gốc $O$ thuộc miền không gạch và cho $2x-y+4=4$, là số dương.'})
    he(106, 'B', ['3x-4y+12>=0', 'x+y-5>=0', 'x+1>0'], HE)
    H[107] = ('C', [r'Vẽ ba đường biên. Miền nghiệm là một tam giác vuông.', r'Tìm ba đỉnh bằng cách cho từng cặp đường biên cắt nhau.', r'Hai cạnh góc vuông song song với hai trục, nên đọc được độ dài từ toạ độ.'], {
        'A': r'Ba đỉnh là $(2;-2)$, $(5;-2)$ và $(2;4)$. Bạn tính lại hai cạnh góc vuông.', 'B': r'Miền này xuống tới $y=-2$. Có thể bạn chỉ tính phần nằm trên trục hoành.', 'D': r'Đây là tích hai cạnh góc vuông $3\cdot6$. Bạn quên chia đôi.'})
    H[108] = ('A', [r'Tìm giao điểm của hai đường $x+y=100$ và $2x+y=120$.', r'Mỗi đường này cắt hai trục tại đâu? Phần nào thuộc miền nghiệm?', r'Đếm số đỉnh của miền, kể cả gốc $O$.'], {
        'B': r'Có bốn đường biên cùng tham gia. Các đỉnh là $(0;0)$, $(60;0)$, $(20;80)$ và $(0;100)$.', 'C': r'Hai cạnh trên hai trục dài $60$ và $100$, không bằng nhau.', 'D': r'Hai cạnh nằm trên hai đường xiên có hệ số góc $-1$ và $-2$, không song song với trục nào.'})
    dk = ['x-y-1<=0', 'x+4y+9>=0', 'x-2y+3>=0']; T = lambda x, y: 3 * x - 2 * y - 4
    assert cuc(T, dk, (-5, -1)) == (True, -17) and cuc(T, dk, (5, 4)) == (True, 3) and cuc(T, dk, (-1, -2)) == (True, -3) and not cuc(T, dk, (-2, 5))[0]
    H[109] = ('C', QH, {'A': r'Tại $(5;4)$ ta có $T=3$. Đây lại là giá trị lớn nhất trong ba đỉnh.', 'B': r'Tại $(-1;-2)$ ta có $T=-3$. Còn một đỉnh cho giá trị nhỏ hơn.', 'D': r'Điểm $(-2;5)$ không thuộc miền $(S)$, vì $x-2y+3=-9$ là số âm.'})
    H[110] = ('D', [r'Miền nghiệm là dải nằm giữa hai đường thẳng song song. Đọc hai điểm trên mỗi đường.', r'Rút gọn bất phương trình thứ hai: chuyển hết $x$ sang một vế rồi chia cho $4$.', r'Lấy một điểm nằm trong dải, chẳng hạn $\left(0;\dfrac52\right)$, rồi thử vào từng hệ.'], {
        'A': r'Đường $x-y=3$ đi qua $(3;0)$. Trên hình, không đường nào cắt trục hoành ở phía dương.', 'B': r'Đường $2x-y=3$ đi qua $\left(\dfrac32;0\right)$. Trên hình, biên cắt trục hoành tại $-\dfrac32$.', 'C': r'Hệ này không chặn được phía trên. Mọi điểm nằm cao trên trục tung đều thoả mãn.'})
    H[111] = ('A', [r'Viết hai bất phương trình về cùng một vế trái để dễ so sánh.', r'Nhân hai vế của $(2)$ với $2$.', r'Một số nhỏ hơn $5$ thì có chắc chắn nhỏ hơn $10$ không? Điều ngược lại thì sao?'], {
        'B': r'$(2)$ tương đương với $2x+3y<10$. Cặp $(3;0)$ thoả mãn $(2)$ nhưng không thoả mãn $(1)$.', 'C': r'$(1)$ chặt hơn $(2)$, nên nghiệm của hệ chính là nghiệm của $(1)$. Vậy $S=S_1$.', 'D': r'Mọi nghiệm của $(1)$ đều thoả mãn $(2)$. Vì thế $S$ trùng với $S_1$.'})
    H[113] = ('D', HHE, {'A': r'Điểm $(0;-1)$ thuộc tam giác, kể cả cạnh, mà có $y<0$. Vậy không thể có $y\ge0$.', 'B': r'Tam giác lấy cả ba cạnh. Cạnh $AC$ nằm trên trục tung nên phải là $x\ge0$.', 'C': r'Đường $5x+4y=10$ đi qua $(2;0)$. Trên hình, đường $AB$ cắt trục hoành tại $\dfrac52$.'})
    H[114] = ('B', HHE, {'A': r'Hai đường biên vẽ nét đứt nên không lấy trường hợp bằng.', 'C': r'Điểm $(3;0)$ thuộc phần không gạch và cho $x-y=3$, là số dương. Dòng đầu phải là dấu $>$.', 'D': r'Điểm $(3;0)$ thuộc phần không gạch nhưng làm sai cả hai bất phương trình này.'})
    f = lambda x, y: 2025 * x - 2024 * y
    assert f(0, -2) == 4048 and f(F(-3), F(0)) == -6075 and f(F(-7), F(-2)) == -14175 + 4048
    H[115] = ('D', [QH[0], QH[1], r'Hệ số của $y$ âm nên $y$ càng nhỏ thì $f$ càng lớn. Bạn thử trước các đỉnh nằm trên đường $y=-2$.'], {
        'A': r'Đỉnh $(0;-2)$ cho $f=-2024\cdot(-2)$, lớn hơn số này nhiều.', 'B': r'Muốn có $6066$ thì phải ra ngoài miền. Trong ba đỉnh, giá trị lớn nhất là tại $(0;-2)$.', 'C': r'Rất gần rồi. Bạn tính lại $-2024\cdot(-2)$.'})
    f = lambda x, y: 2022 * x - 2021 * y - 2023; assert (f(0, -2), f(1, -2), f(2, 0)) == (2019, 4041, 2021)
    H[116] = ('B', QH, {'A': r'Ba đỉnh cho các giá trị $2019$, $4041$ và $2021$. Không đỉnh nào cho $2018$.', 'C': r'Bạn tính lại tại đỉnh $(0;-2)$: $2021\cdot2=4042$, rồi trừ $2023$.', 'D': r'$4041$ là giá trị tại đỉnh $(1;-2)$, lớn nhất trong ba đỉnh. Đề hỏi giá trị nhỏ nhất.'})
    dk = ['x>=0', 'x<=10', 'y>=0', 'y<=9', '2x+y>=14', '2x+5y>=30']; f = lambda x, y: 6 * x + 5 * y
    assert [cuc(f, dk, p) for p in ((5, 4), (10, 2), (F(5, 2), 9), (10, 9))] == [(True, 50), (True, 70), (True, 60), (True, 105)]
    H[117] = ('C', QH, {'A': r'Bốn đỉnh cho các giá trị $50$, $70$, $60$ và $105$. Không đỉnh nào cho $45$.', 'B': r'$60$ là giá trị tại đỉnh $\left(\dfrac52;9\right)$. Đỉnh $(5;4)$ cho giá trị nhỏ hơn.', 'D': r'Bốn đỉnh cho các giá trị $50$, $70$, $60$ và $105$. Không điểm nào trong miền cho $40$.'})
    dk = ['y-2x<=2', '2y-x>=4', 'x+y<=5']; f = lambda x, y: 3 * x + y
    assert [cuc(f, dk, p) for p in ((0, 2), (1, 4), (2, 3))] == [(True, 2), (True, 7), (True, 9)]
    H[118] = ('B', QH, {'A': r'$2$ là giá trị tại đỉnh $(0;2)$, nhỏ nhất trong ba đỉnh.', 'C': r'$7$ là giá trị tại đỉnh $(1;4)$. Còn một đỉnh cho giá trị lớn hơn.', 'D': r'Ba đỉnh cho các giá trị $2$, $7$ và $9$. Không đỉnh nào cho $10$.'})
    dk = ['x>=0', 'x<=10', 'y>=0', 'y<=9', '2x+y>=14', '2x+5y>=30']; f = lambda x, y: x + 6 * y
    assert [cuc(f, dk, p)[1] for p in ((5, 4), (10, 2), (10, 9))] == [29, 22, 64]
    H[119] = ('C', QH, {'A': r'$29$ là giá trị tại đỉnh $(5;4)$. Còn một đỉnh cho giá trị nhỏ hơn.', 'B': r'$64$ là giá trị tại đỉnh $(10;9)$, lớn nhất trong bốn đỉnh.', 'D': r'Đỉnh có tung độ nhỏ nhất là $(10;2)$. Bạn tính lại $10+6\cdot2$.'})
    f = lambda x, y: 2 * x + 3 * y + 2025; assert (f(0, 0), f(8, 0), f(6, 2), f(0, 6)) == (2025, 2041, 2043, 2043)
    H[120] = ('C', [r'Đọc toạ độ bốn đỉnh $O$, $A$, $B$ và $C$ trên hình.', r'Đỉnh $A$ là giao của $x+y=8$ với trục hoành. Đỉnh $B$ và $C$ đọc được trên lưới.', r'Tính $2x+3y$ tại từng đỉnh, chọn số lớn nhất rồi mới cộng $2025$.'], {
        'A': r'Tại $O$ đã có $F=2025$. Số này còn nhỏ hơn.', 'B': r'Đỉnh $B(6;2)$ cho $2x+3y=18$. Cộng với $2025$ sẽ lớn hơn số này.', 'D': r'Số này quá lớn. Trên miền, $2x+3y$ không vượt quá $18$.'})
    H[121] = ('B', HHE, {'A': r'Gốc $O$ thuộc miền không tô và cho $x-3y-1=-1$, là số âm.', 'C': r'Gốc $O$ thuộc miền không tô và cho $x+y+1=1$, là số dương.', 'D': r'Trên hình có một biên đi qua cả $(-1;0)$ và $(0;-1)$. Không đường nào của hệ này đi qua cả hai điểm ấy.'})
    f = lambda x, y: y - x; assert (f(0, 2), f(2, 3), f(1, 4)) == (2, 1, 3)
    H[122] = ('A', QH, {'B': r'Tại $(1;4)$ ta có $y-x=3$. Đây là giá trị lớn nhất trong ba đỉnh.', 'C': r'Điểm $(2;0)$ không thuộc $(S)$, vì $2y-x=-2$ nhỏ hơn $4$.', 'D': r'Điểm $(4;1)$ không thuộc $(S)$, vì $2y-x=-2$ nhỏ hơn $4$.'})
    dk = ['2x+y<=2', 'x-y<=2', '5x+y>=-4']; f = lambda x, y: x + y
    assert [cuc(f, dk, p) for p in ((F(4, 3), F(-2, 3)), (F(-1, 3), F(-7, 3)), (-2, 6))] == [(True, F(2, 3)), (True, F(-8, 3)), (True, 4)]
    H[123] = ('C', QH, {'A': r'$\dfrac23$ là giá trị tại đỉnh $\left(\dfrac43;-\dfrac23\right)$. Còn một đỉnh cho giá trị nhỏ hơn.', 'B': r'Ba đỉnh cho các giá trị $\dfrac23$, $-\dfrac83$ và $4$. Có đỉnh cho giá trị âm.', 'D': r'$4$ là giá trị tại đỉnh $(-2;6)$, lớn nhất trong ba đỉnh.'})
    H[124] = ('D', [r'Tính lượng calo trong $1$ g gạo và $1$ g yến mạch.', r'Đề hỏi mức tối thiểu nên tổng lượng calo cần đạt là $480$.', r'Yến mạch nhiều nhất khi gạo ít nhất, tức $200$ g. Phần calo còn thiếu lấy từ yến mạch.'], {
        'A': r'$800$ g yến mạch đã có $400$ calo. Cộng $300$ calo từ gạo thì vượt mức $480$.', 'B': r'$200$ g yến mạch chỉ có $100$ calo. Cùng với $300$ calo từ gạo, tổng mới là $400$.', 'C': r'$320$ g yến mạch có $160$ calo. Cùng với $300$ calo từ gạo, tổng là $460$, còn thiếu.'})
    H[125] = ('A', [r'Điều kiện: $50x+40y\le2300$ với $x\ge10$ và $0\le y\le15$, tính theo nghìn đồng.', r'Muốn được nhiều bánh thì nên mua loại rẻ hơn tới mức cho phép.', r'Lấy $y=15$, tính tiền còn lại rồi chia cho giá bánh thập cẩm.'], {
        'B': r'Số tiền là $50\cdot38+40\cdot12=2380$ nghìn đồng, vượt $2300$ nghìn đồng.', 'C': r'An chỉ mua không quá $15$ bánh đậu xanh, mà ở đây là $16$.', 'D': r'An chỉ mua không quá $15$ bánh đậu xanh, mà ở đây là $20$.'})
    dk = ['x>=0', 'x<=8/5', 'y>=0', 'y<=11/10', '8x+6y>=9', '2x+4y>=4']; f = lambda x, y: 200 * x + 100 * y
    assert cuc(f, dk, (F(3, 10), F(11, 10))) == (True, 170) and cuc(f, dk, (F(3, 5), F(7, 10))) == (True, 190)
    H[126] = ('D', [r'Gọi $x$, $y$ là số kg thịt bò và thịt heo. Mỗi chất dinh dưỡng cho một điều kiện.', r'Thịt heo rẻ hơn, nên mua nhiều nhất có thể là $1{,}1$ kg.', r'Tính phần protein còn thiếu để suy ra số kg thịt bò. Nhớ kiểm tra lại lipit.'], {
        'A': r'$190$ nghìn đồng ứng với $0{,}6$ kg bò và $0{,}7$ kg heo. Vẫn còn cách mua rẻ hơn.', 'B': r'Với $1{,}1$ kg heo, tiền heo đã là $110$ nghìn. Thêm $0{,}2$ kg bò thì mới có $820$ đơn vị protein.', 'C': r'Với $1{,}1$ kg heo và $0{,}3$ kg bò đã đủ chất, mà chi phí còn thấp hơn số này.'})
    assert 600 * 1.1 + 800 * .2 == 820
    H[127] = ('D', HHE, {'A': r'Điểm $(-1;0)$ thuộc miền không tô và cho $x-y-2=-3$, là số âm.', 'B': r'Biên trên hình đi qua $O$ và $(1;-4)$. Tại $(1;-4)$ thì $2x+y=-2$, khác $0$.', 'C': r'Biên trên hình đi qua $(1;-4)$. Tại điểm này $x+4y=-15$, khác $0$.'})
    dk = ['x>=0', 'y>=0', 'x+y<=6', '10x+20y<=100']; f = lambda x, y: 30 * x + 50 * y
    assert [cuc(f, dk, p) for p in ((6, 0), (0, 5), (2, 4))] == [(True, 180), (True, 250), (True, 260)]
    H[128] = ('C', [r'Gọi $x$, $y$ là số ha bắp và cà chua. Có hai giới hạn: đất và số ngày.', r'Hệ gồm $x+y\le6$ và $10x+20y\le100$ cùng $x,y\ge0$.', r'Tìm các đỉnh rồi tính $30x+50y$ tại từng đỉnh.'], {
        'A': r'$180$ triệu là khi chỉ trồng bắp trên cả $6$ ha. Trồng xen cà chua thì được nhiều hơn.', 'B': r'$250$ triệu là khi chỉ trồng $5$ ha cà chua, còn $1$ ha bỏ trống.', 'D': r'Ba đỉnh khác $O$ cho $180$, $250$ và $260$ triệu. Không cách nào đạt $270$ triệu.'})
    dk = ['x>=0', 'y>=0', '6x+8y<=30000', '8x+4y<=20000']; f = lambda x, y: 18000 * x + 20000 * y
    assert [cuc(f, dk, p) for p in ((2500, 0), (0, 3750), (1000, 3000))] == [(True, 45000000), (True, 75000000), (True, 78000000)]
    H[129] = ('C', [r'Gọi $x$, $y$ là số bánh mỗi loại. Đường và đậu cho hai điều kiện.', r'Hệ gồm $0{,}06x+0{,}08y\le300$ và $0{,}08x+0{,}04y\le200$. Nhân hai vế với $100$ cho dễ tính.', r'Tìm các đỉnh rồi tính $18000x+20000y$ tại từng đỉnh.'], {
        'A': r'Đây là tiền lãi khi chỉ làm $2500$ bánh đậu xanh. Kết hợp hai loại thì lãi hơn.', 'B': r'Đây là tiền lãi khi chỉ làm $3750$ bánh thập cẩm. Kết hợp hai loại thì lãi hơn.', 'D': r'Các đỉnh cho lãi cao nhất là $78$ triệu đồng. Nguyên liệu không đủ để đạt $95$ triệu.'})
    H[130] = ('B', [r'Gọi $x$, $y$ là số bánh chưng và bánh ống. Mỗi nguyên liệu cho một điều kiện.', r'So sánh ba điều kiện sau khi rút gọn. Nguyên liệu nào hết trước?', r'Thịt là giới hạn chặt nhất: $2x+3y\le80$. Tìm các đỉnh rồi tính $5x+7y$.'], {
        'A': r'$50$ bánh chưng cần $50\cdot0{,}05=2{,}5$ kg thịt, vượt $2$ kg.', 'C': r'Lượng thịt cần là $35\cdot0{,}05+5\cdot0{,}075=2{,}125$ kg, vượt $2$ kg.', 'D': r'Lượng thịt cần là $31\cdot0{,}05+14\cdot0{,}075=2{,}6$ kg, vượt $2$ kg.'})
    assert abs(35 * .05 + 5 * .075 - 2.125) < 1e-9 and abs(31 * .05 + 14 * .075 - 2.6) < 1e-9
    H[131] = ('C', HHE, {'A': r'Điểm $(-4;3)$ thuộc phần không tô và cho $2x+y+3=-2$, là số âm.', 'B': r'Điểm $(-4;3)$ thuộc phần không tô và cho $x+4y=8$, là số dương.', 'D': r'Điểm $(-4;3)$ thuộc phần không tô và cho $2x+y+3=-2$, là số âm.'})
    dk = ['x>=6', 'y>=0', 'y<=3', '20x+40y<=160']; f = lambda x, y: x + 3 * y
    assert [cuc(f, dk, p) for p in ((6, 0), (8, 0), (6, 1))] == [(True, 6), (True, 8), (True, 9)] and not cuc(f, dk, (6, 2))[0]
    H[132] = ('C', [r'Tính theo triệu lượt xem: chi phí là $20x+40y\le160$.', r'Thêm điều kiện của hai nền tảng: $x$ ít nhất $6$ và $y$ nhiều nhất $3$.', r'Tìm các đỉnh của miền rồi tính $x+3y$.'], {
        'A': r'$6$ là giá trị khi chỉ đặt $6$ triệu lượt trên Tik Tok. Tiền vẫn còn để đặt thêm.', 'B': r'$8$ là giá trị khi dồn hết tiền vào Tik Tok. You Tube hiệu quả hơn nên cần đặt thêm ở đó.', 'D': r'Muốn có $12$ với $x=6$ thì $y=2$. Khi đó chi phí là $200$ triệu, vượt $160$ triệu.'})
    H[133] = ('B', [r'$|x+2y|<3$ nghĩa là $x+2y$ nằm giữa hai số nào?', r'Hai số ấy cho đúng hai đường thẳng $d$ và $d\'$ của đề.'.replace("\\'", "'"), r'Thử gốc $O$ vào bất phương trình rồi xem $O$ nằm ở miền nào.'], {
        'A': r'Hai miền này nằm ngoài dải. Ở đó $x+2y$ lớn hơn $3$ hoặc nhỏ hơn $-3$.', 'C': r'Miền I nằm trên đường $x+2y=3$, nên $x+2y>3$ ở đó.', 'D': r'Miền III nằm dưới đường $x+2y=-3$, nên $x+2y<-3$ ở đó.'})
    dk = ['x>=0', 'y>=0', '2x+2y<=10', '2y<=4', '2x+4y<=12']; f = lambda x, y: 3 * x + 5 * y
    assert [cuc(f, dk, p) for p in ((5, 0), (4, 1), (2, 2), (0, 2))] == [(True, 15), (True, 17), (True, 16), (True, 10)]
    H[134] = ('D', [r'Gọi $x$, $y$ là số sản phẩm loại I và loại II. Mỗi nhóm máy cho một bất phương trình.', r'Đọc bảng theo hàng: nhóm $A$ cho $2x+2y\le10$. Làm tương tự với hai nhóm kia.', r'Tìm các đỉnh của miền rồi tính $3x+5y$ tại từng đỉnh.'], {
        'A': r'$10$ triệu là khi chỉ làm $2$ sản phẩm loại II. Máy vẫn còn để làm thêm loại I.', 'B': r'$15$ triệu là khi chỉ làm $5$ sản phẩm loại I. Làm cả hai loại thì lãi hơn.', 'C': r'$16$ triệu là lãi tại đỉnh $(2;2)$. Còn một đỉnh cho lãi cao hơn.'})
    dk = ['3x-y>=-1', '2x+y<=6', 'x+3y>=3']; f = lambda x, y: 2 * x - 3 * y + 1
    assert [cuc(f, dk, p) for p in ((1, 4), (0, 1), (3, 0))] == [(True, -9), (True, -2), (True, 7)]
    H[135] = ('A', QH, {'B': r'Giá trị lớn nhất đã đúng. $-2$ là giá trị tại $(0;1)$, còn đỉnh $(1;4)$ cho giá trị nhỏ hơn.', 'C': r'Giá trị nhỏ nhất đã đúng. Đỉnh $(3;0)$ cho giá trị lớn hơn $-2$.', 'D': r'Giá trị nhỏ nhất đã đúng. Tại $(3;0)$ ta có $2\cdot3-0+1$, là số dương.'})
    dk = ['x>=0', 'y>=0', 'x<=5000', 'y<=3500', '3x+5y<=30000']; f = lambda x, y: 25 * x + 30 * y
    assert cuc(f, dk, (5000, 3000)) == (True, 215000) and not cuc(f, dk, (4500, 3500))[0] and not cuc(f, dk, (5000, 3500))[0] and f(3500, 2000) == 147500
    H[136] = ('A', [r'Giới hạn gồm thời gian máy chạy và mức tiêu thụ của thị trường.', r'Sản xuất $x$ tấn thép tấm mất $\dfrac{x}{250}$ giờ. Thép cuộn tính tương tự, tổng không quá $40$ giờ.', r'Tìm các đỉnh của miền rồi tính $25x+30y$.'], {
        'B': r'Thời gian cần là $\dfrac{4500}{250}+\dfrac{3500}{150}$, hơn $41$ giờ. Máy chỉ chạy được $40$ giờ.', 'C': r'Cách này làm được nhưng chỉ thu $147500$ USD. Máy vẫn còn thời gian để làm thêm.', 'D': r'Thời gian cần là $\dfrac{5000}{250}+\dfrac{3500}{150}$, hơn $43$ giờ. Máy chỉ chạy được $40$ giờ.'})
    assert 41 < 4500 / 250 + 3500 / 150 < 42 and 43 < 5000 / 250 + 3500 / 150 < 44
    H[137] = ('D', BNH, {'A': r'Dòng thứ hai có $x^2$ nên không phải bậc nhất.', 'B': r'Dòng đầu có tích $xy$ nên không phải bậc nhất.', 'C': r'Dòng đầu có ẩn $y$ ở mẫu nên không phải bậc nhất.'})
    dk = ['x>=0', 'y>=0', 'x+y<=6', '2x+y<=8']; f = lambda x, y: 3 * x + 2 * y
    assert [cuc(f, dk, p) for p in ((4, 0), (2, 4), (0, 6))] == [(True, 12), (True, 14), (True, 12)] and not cuc(f, dk, (6, 0))[0]
    H[138] = ('B', QH, {'A': r'$12$ là giá trị tại $(4;0)$ và $(0;6)$. Còn đỉnh là giao của hai đường xiên.', 'C': r'Các đỉnh cho nhiều nhất là $14$. Bạn tính lại tại giao điểm $(2;4)$.', 'D': r'$18$ là giá trị tại $(6;0)$, nhưng điểm này có $2x+y=12$, vượt $8$.'})
    dk = ['x>=0', 'y>=0', 'x+y>=4', 'x+3y>=6']; f = lambda x, y: 2 * x + 3 * y
    assert [cuc(f, dk, p) for p in ((6, 0), (3, 1), (0, 4))] == [(True, 12), (True, 9), (True, 12)] and not cuc(f, dk, (0, 2))[0] and not cuc(f, dk, (4, 0))[0]
    H[139] = ('C', QH, {'A': r'$6$ là giá trị tại $(0;2)$, nhưng điểm này có $x+y=2$, chưa đủ $4$.', 'B': r'$8$ là giá trị tại $(4;0)$, nhưng điểm này có $x+3y=4$, chưa đủ $6$.', 'D': r'$12$ là giá trị tại $(6;0)$ và $(0;4)$. Đỉnh còn lại cho giá trị nhỏ hơn.'})
    dk = ['x>=0', 'y>=0', '2x+y<=40', 'x+y<=30']; f = lambda x, y: 300 * x + 200 * y
    assert [cuc(f, dk, p) for p in ((20, 0), (10, 20), (0, 30))] == [(True, 6000), (True, 7000), (True, 6000)]
    H[140] = ('D', [r'Gọi $x$, $y$ là số bàn và số ghế. Giờ cắt gỗ và giờ sơn cho hai điều kiện.', r'Hệ gồm $2x+y\le40$ và $x+y\le30$ cùng $x,y\ge0$.', r'Tìm giao điểm của hai đường xiên rồi tính $300x+200y$ tại các đỉnh.'], {
        'A': r'$6$ triệu là lãi khi chỉ làm $20$ bàn hoặc chỉ làm $30$ ghế. Làm cả hai loại thì lãi hơn.', 'B': r'Bạn thử $10$ bàn và $20$ ghế: đủ giờ ở cả hai khâu mà lãi còn cao hơn.', 'C': r'Bạn thử $10$ bàn và $20$ ghế: đủ giờ ở cả hai khâu mà lãi còn cao hơn.'})
    dk = ['x>=0', 'y>=0', 'x+2y<=100', '2x+y<=80']; f = lambda x, y: 4 * x + 3 * y
    assert [cuc(f, dk, p) for p in ((40, 0), (20, 40), (0, 50))] == [(True, 160), (True, 200), (True, 150)] and not cuc(f, dk, (0, 80))[0]
    H[141] = ('A', QH, {'B': r'$240$ là giá trị tại $(0;80)$, nhưng điểm này có $x+2y=160$, vượt $100$.', 'C': r'Các đỉnh cho $160$, $200$ và $150$. Không đỉnh nào cho $180$.', 'D': r'$160$ là giá trị tại $(40;0)$. Đỉnh $(20;40)$ cho giá trị lớn hơn.'})
    dk = ['x>=0', 'y>=0', '30x+10y<=210', 'x+y<=9', 'x+4y<=24']; f = lambda x, y: 60 * x + 80 * y
    assert cuc(f, dk, (4, 5)) == (True, 640) and cuc(f, dk, (5, 4)) == (True, 620) and not cuc(f, dk, (6, 5))[0] and not cuc(f, dk, (4, 6))[0]
    H[142] = ('C', [r'Gọi $x$, $y$ là số lít nước cam và nước táo. Đường, nước và hương liệu cho ba điều kiện.', r'Hệ gồm $30x+10y\le210$, $x+y\le9$ và $x+4y\le24$.', r'Kiểm tra từng phương án có đủ nguyên liệu không, rồi so điểm $60x+80y$.'], {
        'A': r'Cách này đủ nguyên liệu và được $620$ điểm. Vẫn có cách được nhiều điểm hơn.', 'B': r'Tổng cộng $11$ lít nước, vượt $9$ lít cho phép.', 'D': r'Tổng cộng $10$ lít nước, vượt $9$ lít cho phép.'})
    dk = ['x>=0', 'y>=0', '3x+y<=6', 'x+y<=4']; f = lambda x, y: 2 * x + F(8, 5) * y
    assert [cuc(f, dk, p) for p in ((2, 0), (1, 3), (0, 4))] == [(True, 4), (True, F(34, 5)), (True, F(32, 5))]
    H[143] = ('A', [r'Gọi $x$, $y$ là số tấn sản phẩm loại I và loại II. Mỗi máy cho một điều kiện.', r'Hệ gồm $3x+y\le6$ và $x+y\le4$ cùng $x,y\ge0$.', r'Tìm các đỉnh rồi tính $2x+1{,}6y$ tại từng đỉnh.'], {
        'B': r'$6{,}4$ triệu là khi chỉ làm $4$ tấn loại II. Làm thêm loại I thì lãi hơn.', 'C': r'Các đỉnh cho lãi cao nhất là $6{,}8$ triệu. Hai máy không đủ giờ để đạt số này.', 'D': r'Các đỉnh cho lãi cao nhất là $6{,}8$ triệu. Hai máy không đủ giờ để đạt số này.'})
    dk = ['x>=0', 'y>=0', 'x<=45', 'y<=80', '12x+9y<=900']; f = lambda x, y: 250 * x + 180 * y
    assert [cuc(f, dk, p) for p in ((15, 80), (45, 40), (30, 60), (36, 52))] == [(True, 18150), (True, 18450), (True, 18300), (True, 18360)]
    H[144] = ('B', [r'Gọi $x$, $y$ là số radio kiểu A và kiểu B. Giới hạn gồm công suất hai dây chuyền và số linh kiện.', r'Hệ gồm $x\le45$, $y\le80$ và $12x+9y\le900$.', r'Tính tiền lãi $250x+180y$ (nghìn đồng) của từng phương án rồi so sánh.'], {
        'A': r'Tiền lãi là $18150$ nghìn đồng. Vẫn có phương án lãi hơn.', 'C': r'Tiền lãi là $18300$ nghìn đồng. Vẫn có phương án lãi hơn.', 'D': r'Tiền lãi là $18360$ nghìn đồng. Vẫn có phương án lãi hơn.'})
    return H

def n3(x): s = str(abs(int(x))); s = re.sub(r'(?<=\d)(?=(\d{3})+$)', r'\\,', s) if len(s) > 4 else s; return ('-' if x < 0 else '') + s

def family(q):
    d = list(map(int, re.findall(r'\d+', re.sub(r'\\[a-z]+', ' ', q))))
    if q.startswith('Một cửa hàng đặt đúng'):
        N, p, r, B = d; ans = sum(1 for x in range(1, N) if p * x + r * (N - x) <= B); c = p * (ans + 1) + r * (N - ans - 1); assert c > B and ans + 1 <= N - 1
        w = {ans - 1: rf'Kết quả thiếu một cách. Với ${ans}$ hộp loại A, tổng tiền là ${p*ans+r*(N-ans)}$ nghìn đồng, vẫn trong ngân sách.'}
        w[ans + 1] = rf'Kết quả thừa một cách. Với ${ans+1}$ hộp loại A, tổng tiền là ${c}$ nghìn đồng, vượt ${B}$ nghìn đồng.'
        w.setdefault(N - 1, rf'Đây là số cách chia ${N}$ hộp thành hai loại khi chưa xét ngân sách.')
        return 'Đặt đúng N hộp, đếm số cách', [r'Tổng số hộp đã biết, nên chỉ cần một ẩn: số hộp loại A là $x$.', rf'Số hộp loại B là ${N}-x$. Viết tổng tiền theo $x$ rồi cho không quá ${B}$.', r'Giải ra $x$, rồi đếm các số nguyên hợp lệ. Nhớ mỗi loại có ít nhất một hộp.'], ans, w
    if q.startswith('Xét bất phương trình'):
        a, b, c, x0 = d; rem = c - a * x0; ans = rem // b
        return 'Thay x, đếm số nguyên dương y', [rf'Thay $x={x0}$, bất phương trình chỉ còn ẩn $y$.', rf'Chuyển số sang vế phải rồi chia hai vế cho ${b}$.', r'Đếm các số nguyên dương thoả mãn, bắt đầu từ $1$.'], ans, {
            ans - 1: rf'Kết quả thiếu một số. Với $y={ans}$, vế trái bằng ${a*x0+b*ans}$, vẫn không vượt ${c}$.', ans + 1: rf'Kết quả thừa một số. Với $y={ans+1}$, vế trái bằng ${a*x0+b*(ans+1)}$, đã vượt ${c}$.',
            rem: rf'${rem}$ mới là vế phải sau khi chuyển số. Bạn còn phải chia cho ${b}$ rồi đếm.'}
    if q.startswith('Một quán có ngân sách'):
        B, p, r, m = d; xs = [B // r - (p // r) * x - m + 1 for x in range(1, 999) if B // r - (p // r) * x >= m]; k = len(xs); ans = sum(xs); assert p % r == 0 and ans == k * k and B // r - m + 1 == 2 * k + 1
        return 'Ngân sách, đếm cặp nguyên', [r'Gọi $x$, $y$ là số gói A và B. Rút gọn điều kiện ngân sách bằng cách chia cho số lớn nhất có thể.', rf'Cho $x$ tăng dần từ $1$. Ở mỗi giá trị của $x$, tìm xem $y$ chạy từ ${m}$ đến đâu.', r'Đếm số giá trị của $y$ ứng với mỗi $x$ rồi cộng lại. Các số cần cộng giảm đều.'], ans, {
            k * k - k: rf'Kết quả thiếu ${k}$ cặp, tức mỗi giá trị của $x$ thiếu một. Khi đếm $y$, nhớ tính cả hai đầu.', k * k + k: rf'Kết quả thừa ${k}$ cặp, tức mỗi giá trị của $x$ thừa một. Số gói B bắt đầu từ ${m}$.',
            2 * k + 1: r'Đây là số cách chọn $y$ khi $x=0$. Đề cần ít nhất một gói A, rồi phải cộng qua mọi giá trị của $x$.'}
    if q.startswith('Một xưởng có'):
        P, Q = d[0], d[1]; assert d[2:] == [2, 1, 4, 1, 2, 5]; ans, bx, by = max((4 * x + 5 * y, x, y) for x in range(P + 1) for y in range(Q + 1) if 2 * x + y <= P and x + 2 * y <= Q); assert ans == P + 2 * Q
        return 'Hai bộ, điểm lớn nhất', [r'Gọi $x$, $y$ là số bộ A và B. Bìa và dây cho hai điều kiện.', rf'Hệ gồm $2x+y\le {P}$ và $x+2y\le {Q}$. Điểm số là $4x+5y$.', r'Thử nhân một bất phương trình với $2$ rồi cộng với bất phương trình kia, sao cho vế trái thành $4x+5y$.'], ans, {
            ans - 1: rf'Vẫn còn cách được nhiều điểm hơn. Bạn thử ${bx}$ bộ A và ${by}$ bộ B, vật liệu vẫn đủ.', P + Q: rf'Đây là ${P}+{Q}$, tức chặn trên của $3x+3y$. Điểm số là $4x+5y$ nên còn cao hơn.', 2 * P + Q: rf'Đây là $2\cdot {P}+{Q}$, tức chặn trên của $5x+4y$. Bạn đã nhân đôi nhầm điều kiện.',
            ans + 1: rf'Nhân đôi điều kiện về dây rồi cộng với điều kiện về bìa, được $4x+5y\le {ans}$. Không thể vượt số này.'}
    if q.startswith('Một xưởng làm hai loại'):
        P, Q, c = d; best = max((x + y, x, y) for x in range(Q + 1) for y in range(P + 1) if x + 2 * y <= P and 2 * x + y <= Q); k, x, y = best; assert k == (P + Q) // 3
        w = {c * (k - 1): rf'Số tiền này ứng với ${k-1}$ sản phẩm. Vẫn làm thêm được: ${x}$ sản phẩm A và ${y}$ sản phẩm B là đủ vật liệu.', c * (k + 1): rf'Số tiền này ứng với ${k+1}$ sản phẩm. Cộng hai điều kiện được $3(x+y)\le {P+Q}$, nên không thể làm nhiều như vậy.'}
        return 'Hai sản phẩm, doanh thu lớn nhất', [r'Mỗi sản phẩm bán cùng một giá, nên chỉ cần làm được nhiều sản phẩm nhất.', rf'Hệ gồm $x+2y\le {P}$ và $2x+y\le {Q}$. Bạn thử cộng hai vế.', r'Chia cho $3$ rồi lấy số nguyên lớn nhất cho $x+y$. Nhớ tìm một cách làm cụ thể để chắc là đạt được.'], c * k, (w, lambda v: rf'Số tiền này chỉ ứng với ${v//c}$ sản phẩm. Vật liệu đủ cho nhiều hơn, chẳng hạn ${x}$ sản phẩm A và ${y}$ sản phẩm B.' if v % c == 0 and v // c < k - 1 else None)
    if q.startswith('Một nhóm mua các gói'):
        P, Q, a, b = d; ans, x, y = min((a * x + b * y, x, y) for x in range(P + Q) for y in range(P + Q) if x + 2 * y >= P and 3 * x + y >= Q); assert x + 2 * y == P and 3 * x + y == Q
        assert (a * (x - 1) + b * y, x) and x - 1 + 2 * y < P
        return 'Hai gói, chi phí nhỏ nhất', [r'Gọi $x$, $y$ là số gói A và B. Đạm và chất xơ cho hai điều kiện.', rf'Hệ gồm $x+2y\ge {P}$ và $3x+y\ge {Q}$. Chi phí là ${a}x+{b}y$.', r'Chi phí nhỏ nhất đạt tại đỉnh của miền. Bạn thử giao điểm của hai đường biên trước.'], ans, {
            ans - a: rf'Số tiền này ứng với ${x-1}$ gói A và ${y}$ gói B. Khi đó chỉ có ${x-1+2*y}$ đơn vị đạm, thiếu so với ${P}$.', ans + b: rf'Số tiền này ứng với ${x}$ gói A và ${y+1}$ gói B. Bớt một gói B vẫn đủ chất nên chưa phải ít nhất.',
            P * a + Q * b: rf'Đây là ${P}\cdot {a}+{Q}\cdot {b}$, tức lấy số đơn vị chất nhân với giá. Giá tính theo gói, nên phải nhân với số gói.'}
    if q.startswith('Có bao nhiêu cặp số nguyên'):
        x0, x1, y0, y1, lo, hi = d; row = [sum(1 for y in range(y0, y1 + 1) if lo <= x + y <= hi) for x in range(x0, x1 + 1)]; ans = sum(row); full = (x1 - x0 + 1) * (y1 - y0 + 1); L = ', '.join(f'${r}$' for r in row)
        t = rf'Với $x$ từ ${x0}$ đến ${x1}$, số giá trị của $y$ lần lượt là ${";".join(map(str,row))}$.'
        return 'Đếm điểm nguyên trong miền', [rf'Cố định $x$ rồi đếm $y$. Làm lần lượt từ $x={x0}$ đến $x={x1}$.', rf'Với mỗi $x$, tung độ phải thoả mãn hai điều kiện: từ ${y0}$ đến ${y1}$ và ${lo}\le x+y\le {hi}$.', r'Ghi số giá trị của $y$ ứng với từng $x$ rồi cộng lại. Nhớ tính cả hai đầu.'], ans, {
            ans - 1: 'Kết quả thiếu một cặp. ' + t, ans + 1: 'Kết quả thừa một cặp. ' + t, full: rf'Đây là ${x1-x0+1}\cdot {y1-y0+1}$, số cặp khi chưa xét điều kiện của $x+y$.'}
    return None
