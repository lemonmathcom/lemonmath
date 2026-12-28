"""Hình của bộ Chuyên đề hình ôn thi vào 10 (content/vi/exams/hinh-vao-10/).
Dùng chung bút vẽ của hinh_hoc.py. Mọi điểm tính bằng toạ độ từ đề; điều cần chứng minh được thử lại bằng số (ok) trước khi ghi hình.
python3 tools/goi-luyen/hinh_vao10.py   -> vẽ lại assets/img/hinh-vao-10/*.svg và chép bản tiếng Việt sang content/en (textlang: vi)
Bộ chỉ có tiếng Việt (only: "vi" trong data/curriculum.json); bản tiếng Anh chỉ để bản dựng đủ hai thứ tiếng, không liệt kê, noindex.
Chỉ sửa bản tiếng Việt rồi chạy lại script này."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hinh_hoc as h
from hinh_hoc import add, sub, mul, dot, at, mid, dist, pol, foot, meet, angle, tangents, cut, ok, INK, GREY, GREEN, RED, BLUE, FILL
h.ALL.clear()
ALL = h.ALL
OUT = os.path.join(h.ROOT, 'assets', 'img', 'hinh-vao-10')
O = (0, 0)
class F2(h.Fig):
    def ln(s, *a, **k): s.line(*a, **k); return s
def Fig(name, alt, **k): return F2(name, alt, alt, **k)
def perp(p, a, b):
    """điểm thứ hai trên đường thẳng qua p, vuông góc với ab"""
    u = sub(b, a); return add(p, (-u[1], u[0]))
def tan_pt(c, r, t):
    """điểm t trên đường tròn và một điểm thứ hai trên tiếp tuyến tại t"""
    return perp(t, c, t)
def concyc(*p):
    a, b, c = p[:3]
    ax, ay, bx, by, cx, cy = *a, *b, *c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d
    uy = ((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d
    r = dist((ux, uy), a); return [(dist((ux, uy), q), r) for q in p[3:]]
def col(a, b, c): return (((b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])) / (dist(a, b) * dist(a, c)), 0)

# ============ Dạng 1: mô hình hai tiếp tuyến =============
# VD1 (tt-1)
R = 3; A = (-8, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B)
d2 = pol(A, 1, 11); E, F = cut(A, d2, O, R); Hh = mid(B, C); I = mid(E, F); S = meet(O, I, B, C)
assert 0 < 11 < math.degrees(math.atan2(B[1] - A[1], B[0] - A[0]))
ok('tt-1', *concyc(A, B, O, C, I), (dist(O, Hh) * dist(O, A), R * R), (angle(O, F, S), 90))
Fig('tt-1', 'Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến AEF tới đường tròn (O). H là trung điểm BC, I là trung điểm EF, OI cắt đường thẳng BC tại S.', h=360)\
    .pts(A=A, B=B, C=C, O=O, E=E, F=F, H=Hh, I=I, S=S).circ('O', R).seg('A-B A-C A-F A-O').ln('C', 'S', 0, .3).seg('O-B O-C O-E', GREY, 1.6)\
    .seg('O-S', BLUE, 2).hi('S-F').seg('O-F', GREY, 1.6).right('O B A', 'A C O', 'O I A', 'B H O')

# VD2 (tt-2), R = 2
R = 2; A = (-5.2, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); D = mid(B, C); E = mul(-1, B)
F = cut(A, E, O, R)[0]; G = mid(E, F); H = meet(O, G, B, C)
ok('tt-2', (dist(O, A) * dist(O, D), 4), (dist(O, G) * dist(O, H), 4), (angle(O, E, H), 90))
Fig('tt-2', 'Đường tròn (O) bán kính 2 cm, hai tiếp tuyến AB, AC; AO cắt BC tại D. Đường kính BE, AE cắt đường tròn tại F, G là trung điểm EF, OG cắt BC tại H.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, G=G, H=H).circ('O', R).seg('A-B A-C A-O B-E A-E').ln('B', 'H', 0, .3).seg('O-C', GREY, 1.6)\
    .seg('O-H', BLUE, 2).hi('E-H').right('O B A', 'A C O', 'B D O', 'O G A')

# BT1 (tt-3)
R = 3; A = (-8, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B)
M, N = cut(A, pol(A, 1, 10), O, R); H = mid(M, N); I = meet(B, C, A, O); L = meet(B, C, O, H)
ok('tt-3', *concyc(B, H, O, C), (dist(O, H) * dist(O, L), R * R), (angle(M, I, N), 2 * angle(M, C, N)), (angle(O, N, L), 90))
Fig('tt-3', 'Hai tiếp tuyến AB, AC và cát tuyến AMN của đường tròn (O). H là trung điểm MN; BC cắt OA tại I và cắt tia OH tại L.', h=380)\
    .pts(A=A, B=B, C=C, O=O, M=M, N=N, H=H, I=I, L=L).circ('O', R).seg('A-B A-C A-N A-O').ln('C', 'L', 0, .3).seg('O-L', BLUE, 2)\
    .seg('I-M I-N C-M C-N', GREY, 1.6).hi('L-N').right('O B A', 'A C O', 'O H A')

# BT2 (tt-4)
R = 3; A, B = (-3, 0), (3, 0); C = pol(O, R, 62); M = meet(A, perp(A, O, A), C, perp(C, O, C)); H = meet(O, M, A, C)
K = meet(A, C, M, B); D = cut(M, B, O, R)[0]; I = mid(B, D); N = meet(A, C, O, I)
assert dist(A, C) > dist(B, C)
ok('tt-4', *concyc(O, H, K, I), (dist(M, D) * dist(M, B), dist(M, K) * dist(M, I)), (angle(O, B, N), 90))
Fig('tt-4', 'Đường tròn (O) đường kính AB, tiếp tuyến tại A và tại C cắt nhau tại M. OM cắt AC tại H, MB cắt AC tại K và cắt đường tròn tại D, I là trung điểm BD, tia OI cắt tia AC tại N.', h=380)\
    .pts(A=A, B=B, C=C, M=M, O=O, H=H, K=K, D=D, I=I, N=N).circ('O', R).seg('A-B M-A M-C M-B O-M A-N').seg('O-N', BLUE, 2).hi('B-N')\
    .seg('O-C', GREY, 1.6).right('M A B', 'O H K', 'O I K')

# BT3 (tt-5)
A, B, C = pol(O, 5, 104), pol(O, 5, 212), pol(O, 5, 328); D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); H = meet(A, D, B, E); M = mid(B, C); I = mid(A, H)
ok('tt-5', *concyc(A, E, H, F), (angle(I, E, M), 90), (angle(I, F, M), 90))
Fig('tt-5', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, M là trung điểm BC. Đường tròn đường kính AH đi qua E và F.', h=390)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, M=M, O=O).circ('O', 5, GREY, 1.4).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7).circ(I, dist(A, I), GREEN, 1.8, True)\
    .hi('M-E M-F').right('A D C', 'B E A', 'C F B').tick('B-M M-C')

# BT4 (tt-6)
R = 3; M = (-8, 0); D, C = tangents(M, O, R); C, D = (C, D) if C[1] > 0 else (D, C); A, B = cut(M, pol(M, 1, 9), O, R); I = mid(A, B); H = meet(M, O, C, D)
E = meet(C, D, O, I); S = meet(M, I, E, H); K = meet(O, S, M, E)
ok('tt-6', *concyc(M, O, I, C, D), (angle(O, K, M), 90), (dist(M, H) * dist(M, O) + dist(E, I) * dist(E, O), dist(M, E) ** 2))
Fig('tt-6', 'Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O); I là trung điểm AB, H là giao điểm của MO và CD. CD cắt OI tại E, MI cắt EH tại S, OS cắt ME tại K.', h=420)\
    .pts(M=M, C=C, D=D, O=O, A=A, B=B, I=I, H=H, E=E, S=S, K=K).circ('O', R).seg('M-C M-D M-O').ln('M', 'B', 0, .25).seg('C-E O-E M-E', INK, 2).seg('E-H', GREY, 1.6)\
    .seg('O-K', BLUE, 2).right('O K M', 'O I M', 'M H C')

EN = {
    'hv10-nen-tang': ('Grade 10 entrance geometry: toolkit and working backwards', 'Opening page of a Vietnamese-language geometry set for the grade 10 entrance exam: the toolkit used in every solution and how to work backwards.'),
    'hv10-tiep-tuyen': ('Grade 10 entrance geometry: two tangents and a secant', 'Vietnamese-language geometry set for the grade 10 entrance exam: two tangents and a secant from an outside point, with worked examples and exercises.'),
}
NOTE = """:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

"""
def english():
    import re
    src = os.path.join(h.ROOT, 'content', 'vi', 'exams', 'hinh-vao-10'); dst = src.replace(os.sep + 'vi' + os.sep, os.sep + 'en' + os.sep)
    os.makedirs(dst, exist_ok=True)
    for name in sorted(os.listdir(src)):
        if not name.endswith('.md'): continue
        key = name[:-3]
        if key not in EN: raise SystemExit('Thiếu tên tiếng Anh cho ' + key + ' (thêm vào EN trong hinh_vao10.py)')
        text = open(os.path.join(src, name), encoding='utf-8').read()
        m = re.match(r'^---\n(.*?)\n---\n\n?(.*)$', text, re.S); front, body = m.group(1), m.group(2)
        front = re.sub(r'^title: .*$', 'title: "%s"' % EN[key][0], front, count=1, flags=re.M)
        front = re.sub(r'^description: .*$', 'description: "%s"' % EN[key][1], front, count=1, flags=re.M)
        out = '---\n' + front + '\ntextlang: vi\n---\n\n' + NOTE + '<div lang="vi">\n\n' + body.rstrip('\n') + '\n\n</div>\n'
        open(os.path.join(dst, name), 'w', encoding='utf-8', newline='\n').write(out)

if __name__ == '__main__':
    english()
    os.makedirs(OUT, exist_ok=True)
    for f in ALL: open(os.path.join(OUT, f.name + '.svg'), 'w', encoding='utf-8', newline='\n').write(f.svg())
    print('Đã vẽ %d hình.' % len(ALL))
