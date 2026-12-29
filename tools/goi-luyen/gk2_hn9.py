"""Hình và biểu đồ của 15 đề giữa học kì II Toán 9 Hà Nội (data/bo-sung-2612.json, mã gkhnaa … gkhnao, 29/12/2026).
Đề do Lemonmath soạn lại từ đề của các trường, ghi trường làm nguồn; hình vẽ lại bằng mã, không dùng ảnh của tài liệu gốc.
Mọi điểm tính bằng toạ độ từ giả thiết, điều cần chứng minh được thử lại bằng số (ok) trước khi ghi hình.
python3 tools/goi-luyen/gk2_hn9.py   -> vẽ lại assets/img/ngan-hang/gkhn-*.svg"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hinh_hoc as h
from hinh_hoc import add, sub, mul, dot, at, mid, dist, pol, foot, meet, angle, tangents, cut, ok, INK, GREY, GREEN, RED, BLUE, FILL
h.ALL.clear()
ALL = h.ALL
OUT = os.path.join(h.ROOT, 'assets', 'img', 'ngan-hang')
O = (0, 0)
class F2(h.Fig):
    def ln(s, *a, **k): s.line(*a, **k); return s
def Fig(name, alt, **k): return F2('gkhn-' + name, alt, alt, **k)
def perp(p, a, b):
    u = sub(b, a); return add(p, (-u[1], u[0]))
def center(a, b, c):
    ax, ay, bx, by, cx, cy = *a, *b, *c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d
    uy = ((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d
    return (ux, uy)
def concyc(*p):
    c = center(*p[:3]); r = dist(c, p[0]); return [(dist(c, q), r) for q in p[3:]]
def col(a, b, c): return ((b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])) / (dist(a, b) * dist(a, c)), 0
def par(a, b, c, d): return ((b[0]-a[0])*(d[1]-c[1]) - (b[1]-a[1])*(d[0]-c[0])) / (dist(a, b) * dist(c, d)), 0
def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn tâm c bán kính r, p nằm trên đường tròn"""
    a, b = cut(p, q, c, r); return b if dist(a, p) < dist(b, p) else a
def half(f, c, r, color=INK, w=2):
    """nửa đường tròn phía trên đường kính nằm ngang"""
    q = [pol(c, r, 180 * j / 60) for j in range(61)]; f.ext += [(c[0] - r, c[1]), (c[0] + r, c[1] + r)]
    f.items += [('seg', q[j], q[j + 1], color, w, False) for j in range(60)]; return f
def orth(A, B, C):
    D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); return D, E, F, meet(A, D, B, E)

# ======================================================== đề 1 · THCS Phúc Lợi
R = 3; A, B, C = pol(O, R, 105), pol(O, R, 215), pol(O, R, 330)
D, E, F, H = orth(A, B, C); P, Q = other(B, E, O, R), other(C, F, O, R)
assert dist(A, B) < dist(A, C)
ok('phuc-loi', *concyc(B, F, E, C), par(E, F, P, Q), (dist(P, Q), 2 * dist(E, F)), (dist(H, F), dist(F, Q)), (dist(H, E), dist(E, P)))
assert dist(P, Q) / dist(A, H) < 2
Fig('phuc-loi', 'Tam giác ABC nội tiếp đường tròn (O), BE vuông góc với AC tại E, CF vuông góc với AB tại F, BE cắt CF tại H. Tia BE, CF cắt đường tròn tại P, Q.', h=380)\
    .pts(A=A, B=B, C=C, O=O, E=E, F=F, H=H, P=P, Q=Q).circ('O', R).seg('A-B B-C C-A').seg('B-P C-Q', GREY, 1.8).hi('E-F P-Q').right('B E C', 'C F B')

# ======================================================== đề 2 · THCS Nhật Tân
R = 3; A, B, C = pol(O, R, 128), pol(O, R, 212), pol(O, R, 336)
D, E, F, H = orth(A, B, C); M = meet(E, F, B, C); I = mid(B, C)
G = other(A, add(A, sub(C, B)), O, R); Hh = other(G, D, O, R); K = other(Hh, M, O, R)
assert dist(A, B) < dist(A, C)
ok('nhat-tan', *concyc(B, F, E, C), (dist(M, F) * dist(M, E), dist(M, B) * dist(M, C)), (angle(F, E, I), angle(B, A, C)), col(A, I, K),
   (dist(M, D) * dist(M, I), dist(M, B) * dist(M, C)), (dist(M, Hh) * dist(M, K), dist(M, B) * dist(M, C)))
# H nằm giữa M và K, D nằm giữa G và H, A và I cùng phía với đường thẳng MK
assert dist(M, Hh) < dist(M, K) and abs(dist(G, D) + dist(D, Hh) - dist(G, Hh)) < 1e-9
Fig('nhat-tan', 'Tam giác ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF. EF cắt BC tại M, I là trung điểm BC. Dây AG song song với BC, tia GD cắt đường tròn tại H, tia MH cắt đường tròn tại K.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, M=M, I=I, G=G, H=Hh, K=K).circ('O', R).seg('A-B B-C C-A A-D B-E C-F', GREY, 1.6).seg('A-B B-C C-A')\
    .seg('M-B M-E A-G G-H M-K', INK, 1.8).hi('A-K').right('A D C')

# ======================================================== đề 3 · THCS Cầu Giấy (và đề 7 · THCS Ba Đình)
R = 3; A, B, C = pol(O, R, 102), pol(O, R, 212), pol(O, R, 330)
D, E, _, H = orth(A, B, C); K = mul(-1, A); F = foot(B, A, K); M = mid(B, C)
assert dist(A, B) < dist(A, C)
ok('cau-giay', *concyc(A, B, D, E, F), (dist(A, B) * dist(A, C), dist(A, K) * dist(A, D)), par(D, F, B, E), col(E, F, M), *concyc(B, O, F, M))
Fig('cau-giay', 'Tam giác ABC nội tiếp đường tròn (O), hai đường cao AD và BE, đường kính AK. F là hình chiếu của B trên AK, M là trung điểm BC.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, K=K, F=F, M=M).circ('O', R).seg('A-B B-C C-A A-K').seg('A-D B-E B-F', GREY, 1.7).seg('C-K', GREY, 1.4, True)\
    .hi('E-M').seg('D-F', BLUE, 2).right('A D C', 'B E C', 'B F A').tick('B-M M-C')

Hb = meet(A, D, B, E)
Fig('ba-dinh', 'Tam giác ABC nội tiếp đường tròn (O), hai đường cao AD và BE cắt nhau tại H, đường kính AK. F là hình chiếu của B trên AK, M là trung điểm BC.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, H=Hb, K=K, F=F, M=M).circ('O', R).seg('A-B B-C C-A A-K').seg('A-D B-E B-F', GREY, 1.7).seg('C-K', GREY, 1.4, True)\
    .hi('E-M').seg('O-M O-B', BLUE, 1.6).right('A D C', 'B E C', 'B F A', 'O M C').tick('B-M M-C')

# ======================================================== đề 4 · THCS Nghĩa Tân
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 76); M = meet(A, add(A, (0, 1)), C, perp(C, O, C)); Hh = meet(M, O, A, C)
E = other(B, M, O, R); Fp = meet(A, E, M, O); K = foot(Fp, A, B)
assert dist(A, C) > dist(C, B)
ok('nghia-tan', *concyc(M, A, O, C), (dist(O, B) ** 2, dist(O, Hh) * dist(O, M)), (angle(A, Hh, K), angle(A, Fp, K)), (angle(K, Hh, B), 90))
Fig('nghia-tan', 'Nửa đường tròn (O) đường kính AB, hai tiếp tuyến tại A và C cắt nhau tại M, MO cắt AC tại H. MB cắt nửa đường tròn tại E, AE cắt MO tại F, K là hình chiếu của F trên AB.', h=380)\
    .pts(A=A, B=B, C=C, O=O, M=M, H=Hh, E=E, F=Fp, K=K).seg('A-B M-A M-C M-O A-C M-B A-E').seg('F-K', GREY, 1.7)\
    .hi('H-K H-B').right('M A B', 'A H O', 'F K A', 'K H B'); half(ALL[-1], O, R)
# hình 1: mặt bàn bầu dục (vẽ trực tiếp, không có điểm đặt tên)
def table_svg():
    k, ox, oy = 110, 90, 40; X = lambda x: ox + x * k; Y = lambda y: oy + (1.2 - y) * k
    w, hgt = int(X(2.6) + 30), int(Y(0) + 60)
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>' % (w, hgt, w, hgt)]
    s.append('<path d="M%.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f Z" fill="%s" stroke="%s" stroke-width="2.2"/>' % (
        X(0), Y(1.2), X(2), Y(1.2), .6 * k, .6 * k, X(2), Y(0), X(0), Y(0), .6 * k, .6 * k, X(0), Y(1.2), FILL, INK))
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.6" stroke-dasharray="6 5"/>' % (X(0), Y(0), X(0), Y(1.2), GREY))
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.6" stroke-dasharray="6 5"/>' % (X(2), Y(0), X(2), Y(1.2), GREY))
    s.append('<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" font-size="18" fill="%s" text-anchor="middle">' % BLUE)
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.3"/><text x="%.1f" y="%.1f">2 m</text>' % (X(0), Y(0) + 26, X(2), Y(0) + 26, BLUE, X(1), Y(0) + 48))
    s.append('<text x="%.1f" y="%.1f">1,2 m</text>' % (X(0) + 34, Y(.6) + 6))
    s.append('</g></svg>\n'); return s
RAW = [('gkhn-nghia-tan-ban', ''.join(table_svg()))]
# hình bài V: tam giác vuông và hai hình quạt
B5, C5 = (0, 0), (6, 0); A5 = pol(B5, 3, 60); x = 2; F5 = at(B5, A5, x / 3); D5 = (x, 0); E5 = at(C5, A5, (6 - x) / dist(C5, A5))
T = Fig('nghia-tan-quat', 'Tam giác ABC vuông tại A, góc B bằng 60 độ. Cung tròn tâm B bán kính BF từ F tới D trên BC, cung tròn tâm C bán kính CD từ D tới E trên AC. Phần còn lại của tam giác được tô đậm.', w=460, h=270)
T.pts(A=A5, B=B5, C=C5, F=F5, D=D5, E=E5)
arc = lambda c, r, a0, a1: [pol(c, r, a0 + (a1 - a0) * j / 30) for j in range(31)]
shade = [F5] + [A5, E5] + arc(C5, 6 - x, 150, 180) + arc(B5, x, 0, 60)
T.items.append(('poly', shade, '#9fb0bb'))
for c, r, a0, a1 in ((B5, x, 0, 60), (C5, 6 - x, 150, 180)):
    q = arc(c, r, a0, a1); T.items += [('seg', q[j], q[j + 1], INK, 1.8, False) for j in range(30)]
T.seg('A-B B-C C-A').right('B A C').ang('A B C', 1, '60°', RED, 26)

# ======================================================== đề 5 · THCS Thanh Mỹ
R = 3; A, B = (-R, 0), (R, 0); I = (-1.2, 0); C, D = (I[0], math.sqrt(R*R - I[0]**2)), (I[0], -math.sqrt(R*R - I[0]**2))
E = pol(O, R, 66); K = meet(A, E, C, D); P = meet(B, E, C, D); Q = foot(B, A, P)
assert P[1] > C[1]
ok('thanh-my', *concyc(K, E, B, I), (dist(A, K) * dist(A, E), dist(A, I) * dist(A, B)), (angle(E, I, K), angle(K, I, Q)), col(B, K, Q), *concyc(A, I, K, Q))
Fig('thanh-my', 'Đường tròn (O) đường kính AB vuông góc với dây CD tại I. E trên cung nhỏ BC, AE cắt CD tại K. Tia BE cắt tia DC tại P, AP cắt BK tại Q.', h=400)\
    .pts(A=A, B=B, O=O, I=I, C=C, D=D, E=E, K=K, P=P, Q=Q).circ('O', R).seg('A-B C-D A-E B-P C-P A-P B-Q').seg('I-E I-Q', BLUE, 2).right('A I C', 'A E B', 'B Q A')

# ======================================================== đề 6 · THCS Trưng Vương 2024–2025
R = 3; A, B = (-R, 0), (R, 0); M = (-R / 2, 0); C = (M[0], math.sqrt(R*R - M[0]**2)); Ii = at(M, C, .45)
D = other(A, Ii, O, R); K = meet(M, C, B, D); N = (2 * M[0] - B[0], 0); J = center(A, Ii, K)
ok('trung-vuong', *concyc(B, D, Ii, M), (dist(M, Ii) * dist(M, K), 3 * R * R / 4), *concyc(A, Ii, K, N), (J[0], (A[0] + N[0]) / 2))
Fig('trung-vuong', 'Nửa đường tròn (O) đường kính AB, M là trung điểm OA, đường vuông góc với AB tại M cắt nửa đường tròn tại C. I trên đoạn MC, tia AI cắt nửa đường tròn tại D, tia MC cắt tia BD tại K. N đối xứng với B qua M, J là tâm đường tròn ngoại tiếp tam giác AIK.', h=420)\
    .pts(A=A, B=B, O=O, M=M, C=C, I=Ii, D=D, K=K, N=N, J=J).seg('N-B M-K A-D B-K').seg('K-N', GREY, 1.6).circ(J, dist(J, A), GREEN, 1.6, True)\
    .ln((J[0], -.6), (J[0], K[1] + .4), 0, 0, BLUE, 1.8, True).right('A M C', 'A D B'); half(ALL[-1], O, R)
# tấm vách (vẽ trực tiếp)
def wall_svg():
    k, ox, oy = 18, 40, 20; X = lambda x: ox + x * k; Y = lambda y: oy + (12.6 - y) * k
    w, hgt = int(X(19) + 20), int(Y(0) + 24)
    tri = lambda p: ' '.join('%.1f,%.1f' % (X(a), Y(b)) for a, b in p)
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>' % (w, hgt, w, hgt)]
    s.append('<polygon points="%s" fill="#cfd8de"/><polygon points="%s" fill="#cfd8de"/>' % (tri([(0, 6), (0, 12), (9, 6)]), tri([(9, 0), (9, 6), (18, 0)])))
    s.append('<polygon points="%s" fill="%s" stroke="%s" stroke-width="2"/>' % (tri([(0, 0), (9, 0), (9, 6), (0, 6)]), FILL, INK))
    s.append('<polyline points="%s" fill="none" stroke="%s" stroke-width="4"/>' % (tri([(0, 12.6), (0, 0), (19, 0)]), INK))
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="3"/>' % (X(0), Y(12), X(18), Y(0), GREEN))
    s.append('<g font-family="system-ui, sans-serif" font-size="16" fill="%s" text-anchor="middle"><text x="%.1f" y="%.1f">Hộp kĩ thuật</text><text x="%.1f" y="%.1f" fill="%s">Tấm vách</text></g>' % (
        INK, X(4.5), Y(3) + 6, X(12), Y(6.6), GREEN))
    s.append('</svg>\n'); return s
RAW.append(('gkhn-trung-vuong-vach', ''.join(wall_svg())))

# ======================================================== đề 8 · THCS Mai Dịch
R = 3; A, B = (-R, 0), (R, 0); C, D = pol(O, R, 122), pol(O, R, 48); Hh = foot(C, A, B); K = foot(C, A, D); I = meet(A, D, C, Hh)
P = meet(C, K, Hh, D); Mm = meet(C, K, A, B)
ok('mai-dich', *concyc(A, Hh, K, C), (angle(K, C, Hh), angle(D, C, B)), (dist(A, I) * dist(A, D), dist(A, Hh) * dist(A, B)), par(I, P, C, D))
Fig('mai-dich', 'Nửa đường tròn (O) đường kính AB, C và D trên nửa đường tròn, D thuộc cung CB. CH vuông góc với AB tại H, CK vuông góc với AD tại K, AD cắt CH tại I, tia CK cắt HD tại P và cắt AB tại M.', h=380)\
    .pts(A=A, B=B, O=O, C=C, D=D, H=Hh, K=K, I=I, P=P, M=Mm).seg('A-B A-C C-B C-D A-D C-H C-M H-D B-D').hi('I-P').right('C H B', 'C K D'); half(ALL[-1], O, R)

# ======================================================== đề 9 · THCS Chương Dương
R = 3; A, B, C = pol(O, R, 104), pol(O, R, 214), pol(O, R, 332)
D, E, F, H = orth(A, B, C); Q = mul(-1, A); P = meet(E, F, A, D); I = meet(A, Q, B, C)
ok('chuong-duong', *concyc(B, C, E, F), (angle(B, A, D), angle(Q, A, C)), (dist(A, E) * dist(A, Q), dist(A, B) * dist(A, H)), par(P, I, H, Q))
Fig('chuong-duong', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, đường kính AQ. EF cắt AD tại P, AQ cắt BC tại I.', h=390)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, Q=Q, P=P, I=I).circ('O', R).seg('A-B B-C C-A A-Q').seg('A-D B-E C-F E-F', GREY, 1.7).seg('B-Q C-Q', GREY, 1.4, True).hi('P-I H-Q').right('A D C')
T = Fig('chuong-duong-quat', 'Bồn cây hình tròn tâm O bán kính 15 m, hình quạt AOB có góc ở tâm 120 độ được tô màu.', w=320, h=300)
T.pts(O=O, A=pol(O, 15, 150), B=pol(O, 15, 30))
q = [pol(O, 15, 30 + j * 4) for j in range(31)]; T.items.append(('poly', [O] + q, '#f3b4a8')); T.circ('O', 15, GREEN, 2).seg('O-A O-B').ang('B O A', 1, '120°', RED, 22)

# ======================================================== đề 10 · Trường Ban Mai
R = 3; IK = (0, 1); I, K = (0, R), (0, -R); N = (0, -1.3); hw = math.sqrt(R*R - 1.69); A, B = (-hw, N[1]), (hw, N[1])
M = pol(O, R, 160); D = meet(M, K, A, B); C = meet(I, M, A, B); E = meet(I, D, C, K)
ok('ban-mai', *concyc(I, N, D, M), (dist(I, M) * dist(I, C), dist(I, N) * dist(I, K)), (dist(O, E), R))
Fig('ban-mai', 'Đường tròn (O), dây AB, đường kính IK vuông góc với AB tại N. M trên cung lớn AB, MK cắt AB tại D, IM cắt AB tại C, ID cắt CK tại E.', h=400)\
    .pts(O=O, A=A, B=B, I=I, K=K, N=N, M=M, D=D, C=C, E=E).circ('O', R).seg('I-K C-B I-C M-K C-K I-E').right('I N B', 'I M K', 'I E K')

# ======================================================== đề 11 · THCS Đức Giang
R = 3; A, B = (-R, 0), (R, 0); I = (-R / 2, 0); C, D = (I[0], math.sqrt(R*R - 2.25)), (I[0], -math.sqrt(R*R - 2.25)); K = pol(O, R, 40); Hh = meet(A, K, C, D)
N = foot(D, C, B); Mm = foot(D, A, C)
ok('duc-giang', *concyc(B, I, Hh, K), (dist(A, Hh) * dist(A, K), R * R), col(Mm, N, I))
Fig('duc-giang', 'Đường tròn (O) đường kính AB, I là trung điểm OA, dây CD vuông góc với AB tại I. K trên cung nhỏ BC, AK cắt CD tại H. DN vuông góc với CB tại N, DM vuông góc với AC tại M.', h=400)\
    .pts(A=A, B=B, O=O, I=I, C=C, D=D, K=K, H=Hh, N=N, M=Mm).circ('O', R).seg('A-B C-D A-K B-K A-C C-B D-N D-M').hi('M-N').right('A I C', 'D N B', 'D M A')

# ======================================================== đề 12 · Đông Anh
R = 3; A, B, C = pol(O, R, 200), pol(O, R, 102), pol(O, R, 322)
E, I, N, H = orth(A, B, C); K = mul(-1, B); Q = meet(B, K, A, C); P = meet(B, H, E, N)
assert dist(A, B) < dist(B, C)
ok('dong-anh', *concyc(B, E, H, N), (angle(I, B, A), angle(C, B, Q)), (dist(B, E) / dist(B, A), dist(B, P) / dist(B, Q)), par(P, Q, H, K))
Fig('dong-anh', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AE, BI, CN cắt nhau tại H. Đường kính BK cắt AC tại Q, BH cắt EN tại P.', h=390)\
    .pts(A=A, B=B, C=C, O=O, E=E, I=I, N=N, H=H, K=K, Q=Q, P=P).circ('O', R).seg('A-B B-C C-A B-K').seg('A-E B-I C-N E-N', GREY, 1.7).hi('P-Q H-K').right('A E C', 'B I C', 'C N B')

# ======================================================== đề 13 · THCS & THPT Lương Thế Vinh
B, C = (0, 0), (10, 0); A = (3.6, 4.8); Hh = (3.6, 0); bis = pol(B, 1, math.degrees(math.atan2(A[1], A[0])) / 2)
Mm = meet(B, bis, A, Hh); Nn = meet(B, bis, A, C); I = foot(Hh, B, Nn); D = foot(B, Hh, Nn)
assert dist(A, B) < dist(A, C)
ok('luong-the-vinh', (dist(A, B) ** 2, dist(B, Hh) * dist(B, C)), (dist(A, Mm), dist(A, Nn)), (dist(A, Mm) ** 2, dist(Mm, Hh) * dist(Nn, C)), col(A, I, D))
Fig('luong-the-vinh', 'Tam giác ABC vuông tại A, đường cao AH. Phân giác của góc ABC cắt AH tại M, cắt AC tại N. HI vuông góc với BM tại I, BD vuông góc với HN tại D.', h=360)\
    .pts(A=A, B=B, C=C, H=Hh, M=Mm, N=Nn, I=I, D=D).seg('A-B B-C C-A A-H B-N H-N').seg('H-I B-D', GREY, 1.7).hi('A-D').right('B A C', 'A H C', 'H I N', 'B D N')
T = Fig('luong-the-vinh-cay', 'Từ mắt O, đoạn nằm ngang OH dài 4 m tới thân cây AB. Góc nâng AOH bằng 42 độ, góc hạ HOB bằng 28 độ.', w=360, h=330)
Hc = (4, 0); Ac = (4, 4 * math.tan(math.radians(42))); Bc = (4, -4 * math.tan(math.radians(28)))
T.pts(O=O, H=Hc, A=Ac, B=Bc).seg('O-H A-B').seg('O-A O-B', GREY, 1.8).right('O H A').ang('H O A', 1, '42°', RED, 30).ang('B O H', 1, '28°', BLUE, 40).num('O-H', '4 m', -1, .74)
T = Fig('luong-the-vinh-nui', 'Đường từ A tới C dài 70 km, từ C tới B dài 100 km, góc ACB bằng 60 độ. Đường hầm đi thẳng từ A tới B.', w=380, h=300)
Cn, Bn = (0, 0), (100, 0); An = pol(Cn, 70, 60)
T.pts(A=An, C=Cn, B=Bn).seg('A-C C-B').seg('A-B', GREEN, 2.4, True).note(mid(An, Cn), '70 km', -40, 0).num('C-B', '100 km', 1).ang('B C A', 1, '60°', RED, 26)

# ======================================================== đề 14 · THCS Trưng Vương 2025–2026
R = 3; S = (-7.5, 0); A, B = tangents(S, O, R); A, B = (A, B) if A[1] > 0 else (B, A); Hh = meet(S, O, A, B)
C, D = cut(S, pol(S, 1, 10), O, R); Mm = foot(O, C, D)
cA = center(A, Mm, C); K = other(A, B, cA, dist(cA, A)); Lm = mid(S, B); Ep = meet(C, K, B, D)
ok('trung-vuong-2', *concyc(S, A, O, B), (dist(S, Hh) * dist(S, O), dist(S, A) ** 2), (dist(S, C) * dist(S, D), dist(S, A) ** 2), col(D, K, Lm), par(C, K, S, B), (dist(C, K), dist(K, Ep)))
Fig('trung-vuong-2', 'Từ S kẻ hai tiếp tuyến SA, SB tới đường tròn (O), SO cắt AB tại H. Cát tuyến SCD với C trên cung nhỏ AB, M là trung điểm CD. Đường tròn qua A, M, C cắt AB tại K, DK cắt SB tại L.', h=380)\
    .pts(S=S, O=O, A=A, B=B, H=Hh, C=C, D=D, M=Mm, K=K, L=Lm).circ('O', R).seg('S-A S-B S-O A-B S-D').seg('O-M', GREY, 1.7).circ(cA, dist(cA, A), GREY, 1.4, True).hi('D-L').right('O A S', 'O M D').tick('S-L L-B')

# ======================================================== đề 15 · THPT chuyên Hà Nội – Amsterdam
R = 3; A, B, C = pol(O, R, 100), pol(O, R, 210), pol(O, R, 334)
D, E, F, H = orth(A, B, C); M = mid(B, C); cH = mid(A, H); G = other(A, add(A, (dist(A, H), 0)), O, R)
# G: giao điểm thứ hai của đường tròn đường kính AH với (O)
def circles(c1, r1, c2, r2):
    d = dist(c1, c2); a = (r1*r1 - r2*r2 + d*d) / (2*d); hh = math.sqrt(r1*r1 - a*a); m = add(c1, mul(a/d, sub(c2, c1))); u = mul(hh/d, (-(c2[1]-c1[1]), c2[0]-c1[0]))
    return add(m, u), sub(m, u)
g1, g2 = circles(O, R, cH, dist(cH, A)); G = g1 if dist(g1, A) > dist(g2, A) else g2
T_ = other(G, B, cH, dist(cH, A))
assert dist(A, B) < dist(A, C)
ok('ams', *concyc(A, E, H, F), (dist(A, E) * dist(A, C), dist(A, H) * dist(A, D)), (angle(A, G, M), 90), col(T_, F, D), col(G, H, M))
Fig('ams', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, M là trung điểm BC. Đường tròn đường kính AH cắt (O) tại G, cắt BG tại T.', h=390)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, M=M, G=G, T=T_).circ('O', R).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7).circ(cH, dist(cH, A), GREEN, 1.6, True)\
    .seg('B-G A-G G-M').hi('T-D').right('A G M', 'A D C')

# ======================================================== biểu đồ (thống kê) và đồ thị
CH = []
def chart(name, alt, bars, ymax, ystep, xlab, ylab, labels=True, w=520, h=320, pct=False, hist=False):
    """biểu đồ cột (hist=True: các cột liền nhau, nhãn ở hai mép)"""
    L, Rr, T0, B0 = 58, 20, 30, 62; pw, ph = w - L - Rr, h - T0 - B0; n = len(bars)
    X = lambda i: L + pw * i / n; Y = lambda v: T0 + ph * (1 - v / ymax)
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>' % (w, h, w, h),
         '<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" font-size="15" fill="%s">' % INK]
    v = 0
    while v <= ymax + 1e-9:
        s.append('<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#dfe5e8"/>' % (L, Y(v), L + pw, Y(v)))
        s.append('<text x="%d" y="%.1f" text-anchor="end">%s</text>' % (L - 8, Y(v) + 5, ('%g' % v).replace('.', ',') + ('%' if pct else '')))
        v += ystep
    for i, (lab, val) in enumerate(bars):
        if hist: x0, x1 = X(i), X(i + 1)
        else: x0, x1 = X(i) + pw / n * .2, X(i + 1) - pw / n * .2
        s.append('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#5b8fc7" stroke="%s" stroke-width="1"/>' % (x0, Y(val), x1 - x0, Y(0) - Y(val), INK))
        if labels: s.append('<text x="%.1f" y="%.1f" text-anchor="middle" font-weight="bold">%s</text>' % ((x0 + x1) / 2, Y(val) - 6, ('%g' % val).replace('.', ',') + ('%' if pct else '')))
        if not hist: s.append('<text x="%.1f" y="%d" text-anchor="middle">%s</text>' % ((x0 + x1) / 2, T0 + ph + 20, lab))
    if hist:
        for i, t in enumerate(hist):
            s.append('<text x="%.1f" y="%d" text-anchor="middle">%s</text>' % (X(i), T0 + ph + 20, t))
    s.append('<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="%s" stroke-width="1.6"/>' % (L, Y(0), L + pw, Y(0), INK))
    s.append('<line x1="%d" y1="%d" x2="%d" y2="%.1f" stroke="%s" stroke-width="1.6"/>' % (L, T0 - 10, L, Y(0), INK))
    s.append('<text x="%.1f" y="%d" text-anchor="middle" font-style="italic">%s</text>' % (L + pw / 2, h - 12, xlab))
    s.append('<text x="%d" y="%d" font-style="italic">%s</text>' % (8, T0 - 14, ylab))
    s.append('</g></svg>\n')
    CH.append(('gkhn-' + name, ''.join(s)))
chart('phuc-loi-cot', '', [('', 3), ('', 5), ('', 6), ('', 7), ('', 9), ('', 10)], 14, 2, 'Thời gian (phút)', 'Tần số (n)', hist=['90', '95', '100', '105', '110', '115', '120'])
chart('thanh-my-cot', '', [('[300; 400)', 17), ('[400; 500)', 12), ('[500; 600)', 10), ('[600; 700)', 11)], 18, 2, 'Số tiền điện (nghìn đồng)', 'Số hộ gia đình (n)')
chart('trung-vuong-cot', '', [('Ngang', 12), ('Sắc', 10), ('Huyền', 4), ('Hỏi', 1), ('Ngã', 1), ('Nặng', 5)], 14, 2, 'Dấu thanh', 'Tần số (n)')
chart('chuong-duong-cot', '', [('S', 15), ('M', 45), ('L', 25), ('XL', 15)], 50, 10, 'Cỡ áo', 'Tần số tương đối (%)', pct=True)
chart('ams-cot', '', [('[150; 158)', 5), ('[158; 161)', 8), ('[161; 164)', 18), ('[164; 167)', 9)], 20, 5, 'Chiều cao (cm)', 'Tần số (n)')

def pie(name, parts, colors):
    w, hgt, c, r = 520, 300, (150, 150), 120
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>' % (w, hgt, w, hgt),
         '<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" font-size="16" fill="%s">' % INK]
    a = -90.0
    for (lab, pct), col_ in zip(parts, colors):
        b = a + 360 * pct / 100; p0, p1 = pol(c, r, a), pol(c, r, b)
        s.append('<path d="M%d %d L%.2f %.2f A%d %d 0 %d 1 %.2f %.2f Z" fill="%s" stroke="#fff" stroke-width="2"/>' % (*c, *p0, r, r, int(b - a > 180), *p1, col_))
        m = pol(c, r * .64, (a + b) / 2); s.append('<text x="%.1f" y="%.1f" text-anchor="middle" font-weight="bold">%s%%</text>' % (m[0], m[1] + 5, ('%g' % pct).replace('.', ',')))
        a = b
    for i, ((lab, pct), col_) in enumerate(zip(parts, colors)):
        y = 70 + 42 * i; s.append('<rect x="320" y="%d" width="22" height="22" fill="%s"/><text x="352" y="%d">%s</text>' % (y, col_, y + 17, lab))
    s.append('</g></svg>\n'); CH.append(('gkhn-' + name, ''.join(s)))
pie('phuc-loi-quat', [('Tốt', 40), ('Khá', 27.5), ('Đạt', 25), ('Chưa đạt', 7.5)], ['#2f7d5b', '#5b8fc7', '#e3a33b', '#c2410c'])

def parabola(name, k, xs, ymax):
    """đồ thị y = k x² trên lưới, đánh dấu các điểm của bảng giá trị"""
    w, hgt = 420, 380; x0, x1, y0, y1 = -3.4, 3.4, -0.8, ymax + .6; sx, sy = (w - 60) / (x1 - x0), (hgt - 50) / (y1 - y0)
    X = lambda x: 30 + (x - x0) * sx; Y = lambda y: 20 + (y1 - y) * sy
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>' % (w, hgt, w, hgt),
         '<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" font-size="15" fill="%s">' % INK]
    for i in range(-3, 4): s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#e3e8eb"/>' % (X(i), Y(y0), X(i), Y(y1)))
    for j in range(0, int(ymax) + 1): s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#e3e8eb"/>' % (X(x0), Y(j), X(x1), Y(j)))
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.5" marker-end="url(#a)"/>' % (X(x0), Y(0), X(x1), Y(0), INK))
    s.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="1.5" marker-end="url(#a)"/>' % (X(0), Y(y0), X(0), Y(y1), INK))
    s.insert(1, '<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="%s"/></marker></defs>' % INK)
    s.append('<text x="%.1f" y="%.1f">x</text><text x="%.1f" y="%.1f">y</text><text x="%.1f" y="%.1f">O</text>' % (X(x1) - 4, Y(0) + 18, X(0) + 8, Y(y1) + 10, X(0) - 16, Y(0) + 17))
    for i in range(-3, 4):
        if i: s.append('<text x="%.1f" y="%.1f" text-anchor="middle" font-size="13">%d</text>' % (X(i), Y(0) + 17, i))
    for j in range(1, int(ymax) + 1): s.append('<text x="%.1f" y="%.1f" text-anchor="end" font-size="13">%d</text>' % (X(0) - 5, Y(j) + 4, j))
    pts = []; t = x0
    while t <= x1 + 1e-9:
        if k * t * t <= y1: pts.append('%.1f,%.1f' % (X(t), Y(k * t * t)))
        t += .05
    s.append('<polyline points="%s" fill="none" stroke="%s" stroke-width="2.4"/>' % (' '.join(pts), BLUE))
    for x in xs: s.append('<circle cx="%.1f" cy="%.1f" r="4" fill="%s"/>' % (X(x), Y(k * x * x), RED))
    s.append('</g></svg>\n'); CH.append(('gkhn-' + name, ''.join(s)))
parabola('ban-mai-parabol', 1, [-2, -1, 0, 1, 2], 4)
parabola('dong-anh-parabol', .5, [-2, -1, 0, 1, 2], 2)

def draw():
    os.makedirs(OUT, exist_ok=True)
    for f in ALL: open(os.path.join(OUT, f.name + '.svg'), 'w', encoding='utf-8', newline='\n').write(f.svg())
    for name, svg in CH + RAW: open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8', newline='\n').write(svg)
    return len(ALL) + len(CH) + len(RAW)

if __name__ == '__main__':
    print('Đã vẽ %d hình.' % draw())
