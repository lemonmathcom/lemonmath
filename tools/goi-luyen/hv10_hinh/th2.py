"""Hình cho trang hv10-thang-hang-2 (Chứng minh ba điểm thẳng hàng, phần 2: câu 16–29 của mục 4).
Thứ tự hình theo thứ tự xuất hiện trên trang: h2-0 là hình của bổ đề, h2-1, h2-2 là hai ví dụ; h2-3 ... h2-13 là 11 bài luyện
(câu 22 và câu 23 của tài liệu gốc trùng nhau nên gộp làm một bài)."""
from hv10_base import *


def side(p, a, b):
    """dấu cho biết p nằm phía nào của đường thẳng ab"""
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def bw(p, a, b):
    """p nằm giữa a và b"""
    return abs(dist(a, p) + dist(p, b) - dist(a, b)) < 1e-9
def same(p, q, a, b): return side(p, a, b) * side(q, a, b) > 0
def other(c, r, p, q):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), biết p nằm trên đường tròn"""
    X, Y = cut(p, q, c, r); return X if dist(X, p) > dist(Y, p) else Y
def tri_o(R, da, db, dc):
    A, B, C = pol(O, R, da), pol(O, R, db), pol(O, R, dc)
    D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); return A, B, C, D, E, F, meet(A, D, B, E)
def acute(A, B, C): return max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90


# ---------- Bổ đề trung điểm (h2-0): BM đi qua trung điểm của EF
R = 5; A, B, C, D, E, F, H = tri_o(R, 106, 208, 332); K = other(O, R, A, H); M = other(O, R, K, E); N = meet(B, M, E, F)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(H, A, K) and bw(E, K, M) and bw(N, B, M) and bw(N, E, F) and same(B, K, A, M) and same(F, H, A, E)
ok('h2-0', (angle(B, M, E), angle(B, A, K)), (angle(B, A, K), angle(B, C, F)), (angle(B, C, F), angle(B, E, F)), (dist(B, E) ** 2, dist(B, N) * dist(B, M)),
   (angle(F, B, N), angle(H, K, E)), (angle(B, F, N), angle(K, H, E)), (dist(H, E) * dist(B, E), dist(A, E) * dist(E, C)), (dist(K, E) * dist(M, E), dist(A, E) * dist(E, C)),
   (angle(E, K, A), angle(E, C, M)), (angle(H, A, E), angle(C, B, E)), (dist(N, E), dist(N, F)))
Fig('h2-0', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H. Tia AH cắt đường tròn tại K, KE cắt đường tròn tại M, BM cắt EF tại N là trung điểm của EF.', h=420)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, K=K, M=M, N=N, O=O).circ('O', R).seg('A-B B-C C-A').seg('B-E C-F A-K', GREY, 1.7).seg('K-M E-F')\
    .hi('B-M').right('B E C', 'C F B').tick('E-N N-F', 2)

# ---------- VD1 (h2-1) = câu 26: B, E, K thẳng hàng
R = 3; A, B = (-3, 0), (3, 0); Hh = (-1.1, 0); C, D = (-1.1, math.sqrt(R * R - 1.21)), (-1.1, -math.sqrt(R * R - 1.21)); F = pol(O, R, 146)
I = meet(B, F, C, D); K = meet(A, F, C, D); E = other(mid(K, I), dist(K, I) / 2, I, A)
assert bw(Hh, A, O) and bw(I, Hh, C) and bw(I, B, F) and bw(F, A, K) and bw(C, D, K) and angle(A, O, F) < angle(A, O, C) and bw(I, A, E)
ok('h2-1', *concyc(A, Hh, I, F), (angle(H := Hh, A, K), angle(Hh, I, B)), (dist(Hh, A) * dist(Hh, B), dist(Hh, I) * dist(Hh, K)),
   (angle(A, F, B), 90), (dot(sub(I, A), sub(K, B)), 0), *concyc(K, I, F, E), col(B, E, K))
Fig('h2-1', 'Đường tròn (O) đường kính AB, dây CD vuông góc với AB tại H. F trên cung nhỏ AC, BF cắt CD tại I, AF cắt tia DC tại K. Đường tròn đường kính KI đi qua F và cắt AI kéo dài tại E nằm trên BK.', h=440)\
    .pts(A=A, B=B, C=C, D=D, H=Hh, F=F, I=I, K=K, E=E, O=O).circ('O', R).seg('A-B D-K A-K B-F').seg('A-E', GREY, 1.7)\
    .circ(mid(K, I), dist(K, I) / 2, GREEN, 1.6, True).ln('B', 'K', .3, .4, BLUE, 2.2, True).right('B H C', 'A F B', 'K E A')

# ---------- VD2 (h2-2) = câu 17: D, M, K thẳng hàng
R = 3; A, B, C, D = (-3, 0), (3, 0), (0, 3), (0, -3); M = pol(O, R, 141); H = meet(B, M, A, C); K = foot(H, A, B); I = meet(M, B, O, C)
assert bw(H, A, C) and bw(K, A, O) and bw(I, O, C) and bw(I, H, B) and same(K, D, M, B) and not same(K, C, M, B) and not same(M, K, A, C)
ok('h2-2', *concyc(C, B, K, H), (angle(A, C, M), angle(A, B, M)), (angle(H, C, K), angle(H, B, K)), (angle(A, C, M), angle(A, C, K)),
   *concyc(A, M, H, K), (angle(K, M, H), 45), (angle(H, M, C), 45), (angle(K, M, C), 90), (dist(I, A), dist(I, B)), (angle(M, I, A), 2 * angle(M, B, A)),
   (angle(M, C, K), 2 * angle(M, C, A)), (dist(M, A) * dist(M, C), dist(M, K) * dist(M, I)), (angle(D, M, B), 45), col(D, M, K))
Fig('h2-2', 'Đường tròn (O) với hai đường kính AB, CD vuông góc. M trên cung nhỏ AC, BM cắt AC tại H và cắt OC tại I, K là hình chiếu của H trên AB. Ba điểm D, M, K thẳng hàng.', h=430)\
    .pts(A=A, B=B, C=C, D=D, M=M, H=H, K=K, I=I, O=O).circ('O', R).seg('A-B C-D A-C B-M H-K').seg('M-A M-C C-K B-C', GREY, 1.6)\
    .ln('M', 'D', .3, .3, BLUE, 2.2, True).right('B O C', 'H K B')

# ---------- BT1, BT2, BT3 (h2-3, h2-4, h2-5) = câu 18, 19, 20: cùng một hình gốc
R = 3; A, B, C, D = (-3, 0), (3, 0), (0, 3), (0, -3); I = (1.5, 0); E = other(O, R, C, I); H = meet(A, E, C, D); K = foot(O, B, D)
Q = meet(A, D, B, E); K2 = meet(B, D, A, E); Mc = mid(A, C)
assert bw(I, C, E) and bw(H, O, D) and bw(H, A, E) and bw(K, A, E) and bw(D, A, Q) and bw(E, B, Q) and same(H, K, A, B) and dist(K, K2) < 1e-9
ok('h2-3', *concyc(O, I, E, D), (angle(A, E, C), 45), (angle(C, E, B), 45), (dist(I, B) / dist(I, A), dist(E, B) / dist(E, A)), (dist(O, H) / dist(O, A), dist(E, B) / dist(E, A)),
   (dist(O, A) * dist(B, I), dist(O, H) * dist(A, I)), (angle(K, I, B), 90), (dist(K, I), R / 2), col(A, K, E))
ok('h2-4', (dist(A, H) * dist(A, E), 2 * R * R), (dist(O, A), 3 * dist(O, H)), (angle(A, D, B), 90), (angle(A, E, B), 90), col(Q, K, I))
ok('h2-5', (dist(O, H) / dist(O, A), 1 / 3), col(K2, O, Mc), (dot(sub(Mc, O), sub(C, A)), 0))
def base18(name, alt, h=400):
    return Fig(name, alt, h=h).pts(A=A, B=B, C=C, D=D, O=O, I=I, E=E, H=H).circ('O', R).seg('A-B C-D C-E A-E')
base18('h2-3', 'Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H. K là hình chiếu của O trên BD, ba điểm A, K, E thẳng hàng.')\
    .pts(K=K).seg('B-D').seg('O-K E-B', GREY, 1.6).hi('A-E').right('C O B', 'O K B')
base18('h2-4', 'Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H. K là hình chiếu của O trên BD, AD cắt BE tại Q, ba điểm Q, K, I thẳng hàng.', h=460)\
    .pts(K=K, Q=Q).seg('B-D A-Q B-Q').seg('O-K', GREY, 1.6).ln('Q', 'I', .3, .5, BLUE, 2.2, True).right('C O B', 'O K B', 'A D B', 'A E B')
base18('h2-5', 'Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H và cắt BD tại K. M là trung điểm AC, ba điểm K, O, M thẳng hàng.')\
    .pts(K=K2, M=Mc).seg('B-D A-C').ln('M', 'K', .4, .4, BLUE, 2.2, True).right('C O B').tick('A-M M-C')

# ---------- BT4 (h2-6) = câu 25: I, J, K thẳng hàng
R = 5; A, B, C, D, E, F, H = tri_o(R, 116, 208, 338); K = mid(B, C)
un = lambda p, q: mul(1 / dist(p, q), sub(q, p)); dr = add(H, add(un(H, F), un(H, B))); M = meet(H, dr, A, B); N = meet(H, dr, A, C); I = mid(M, N); J = mid(A, H)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(F, A, M) and bw(M, A, B) and bw(E, A, N) and bw(N, A, C) and bw(H, M, N) and same(F, A, I, E) and same(E, A, I, F)
ok('h2-6', (angle(A, E, F), angle(A, B, C)), (angle(A, F, E), angle(A, C, B)), (angle(O, A, C), 90 - angle(A, B, C)), (dot(sub(A, O), sub(E, F)), 0),
   (angle(F, H, M), angle(M, H, B)), (angle(E, H, N), angle(F, H, M)), (dist(A, M), dist(A, N)), (angle(A, I, H), 90), *concyc(A, F, H, I, E),
   (angle(I, F, E), angle(I, A, E)), (angle(I, E, F), angle(I, A, F)), (dist(I, E), dist(I, F)), (dist(K, E), dist(K, F)), col(I, J, K))
Fig('h2-6', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, K là trung điểm BC. Phân giác của góc FHB cắt AB, AC tại M, N; I là trung điểm MN, J là trung điểm AH. Ba điểm I, J, K thẳng hàng.', h=470)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, K=K, M=M, N=N, I=I, J=J, O=O).circ('O', R, GREY, 1.4).seg('A-B B-C C-A').seg('B-E C-F', GREY, 1.7).seg('M-N E-F')\
    .seg('O-A A-I', GREY, 1.4).aux('A-H').ln('K', 'J', .5, .5, BLUE, 2.2, True).right('B E C', 'C F B').ang('F H M', 1, r=22).ang('M H B', 1, r=26)

# ---------- BT5 (h2-7) = câu 29: I, A, N thẳng hàng
R = 5; A, B, C, D, E, F, H = tri_o(R, 110, 212, 330); M = mid(B, C); P = meet(O, M, A, B); Q = meet(O, M, A, C); N = mid(P, Q)
X, Y = cut(M, H, O, R); I = X if dot(sub(X, M), sub(H, M)) > 0 else Y; A2 = mul(-1, A); Xn = meet(A, N, M, H)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(A, B, P) and bw(Q, A, C) and bw(Q, P, M) and bw(H, M, I) and same(H, B, O, M) and bw(A, N, Xn) and bw(H, M, Xn) and bw(M, H, A2)
ok('h2-7', *concyc(A, B, D, E), (angle(A, P, Q), angle(B, E, D)), (angle(A, Q, P), angle(H, B, C)), (angle(A, P, Q), angle(H, C, B)),
   (dist(A, P) / dist(C, H), dist(P, N) / dist(C, M)), (angle(A, N, P), angle(H, M, C)), (angle(M, Xn, N), 90), col(H, M, A2), (angle(A, I, H), 90), col(I, A, N))
Fig('h2-7', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD, BE cắt nhau tại H. Đường thẳng OM vuông góc với BC tại M, cắt đường thẳng AB tại P và cắt AC tại Q; N là trung điểm PQ. Tia MH cắt đường tròn tại I, ba điểm I, A, N thẳng hàng.', h=460)\
    .pts(A=A, B=B, C=C, D=D, E=E, H=H, M=M, P=P, Q=Q, N=N, I=I, O=O).circ('O', R).seg('A-B B-C C-A A-P P-M').seg('A-D B-E D-E', GREY, 1.6).seg('M-I', INK, 2)\
    .ln('I', 'N', .4, .5, BLUE, 2.2, True).right('A D C', 'B E C', 'P M C').tick('P-N N-Q')

# ---------- BT6 (h2-8) = câu 27: K, H, Q thẳng hàng và IK // BC
R = 5; A, B, C, D0, E, F, H = tri_o(R, 108, 210, 332); M = other(O, R, B, E); N = other(O, R, C, F); m = mid(B, C); D = mul(R / dist(O, m), m)
K = meet(D, M, A, C); Q = meet(D, N, A, B); I = meet(A, D, B, E)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(E, H, M) and bw(F, H, N) and bw(K, E, C) and bw(Q, F, B) and bw(I, H, E) and not same(D, A, B, C)
ok('h2-8', *concyc(B, F, E, C), (angle(E, H, C), angle(B, A, C)), (angle(B, M, C), angle(B, A, C)), (dist(H, E), dist(E, M)), (angle(B, M, D), angle(D, M, C)),
   (dist(K, E) / dist(K, C), dist(M, E) / dist(M, C)), (dist(Q, F) / dist(Q, B), dist(N, F) / dist(N, B)), (dist(N, F) / dist(N, B), dist(M, E) / dist(M, C)),
   (dist(F, B) * dist(C, K), dist(B, Q) * dist(C, E)), (dist(K, H), dist(K, M)), (angle(K, H, E), angle(B, A, C) / 2), (angle(Q, H, F), angle(B, A, C) / 2),
   (angle(K, H, E) + angle(E, H, F) + angle(F, H, Q), 180), col(K, H, Q), (dist(I, E) / dist(I, B), dist(A, E) / dist(A, B)), (dist(A, E) / dist(A, B), dist(H, E) / dist(H, C)),
   col(I, K, add(I, sub(C, B))))
Fig('h2-8', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H và cắt đường tròn tại M, N. D là điểm chính giữa cung nhỏ BC, DM cắt AC tại K, DN cắt AB tại Q, AD cắt BE tại I.', h=450)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, M=M, N=N, D=D, K=K, Q=Q, I=I, O=O).circ('O', R).seg('A-B B-C C-A B-M C-N').seg('D-M D-N A-D', GREY, 1.6)\
    .ln('Q', 'K', .4, .4, BLUE, 2.2, True).hi('I-K').right('B E C', 'C F B')

# ---------- BT7 (h2-9) = câu 16: ET vuông góc với BC
R = 5; A, B, C, D, E, F, H = tri_o(R, 108, 212, 330); M = D; N = other(O, R, A, M); K = foot(E, A, B); I = mid(E, F); T = meet(K, I, B, C); A2 = mul(-1, A)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(K, A, F) and bw(T, B, C) and bw(I, K, T) and same(K, E, B, C) and same(I, T, A, B)
ok('h2-9', *concyc(B, F, H, M), (angle(B, C, N), angle(B, A, N)), (angle(B, A, N), angle(B, C, F)), (dist(M, H), dist(M, N)), (angle(A, A2, C), angle(A, B, C)),
   (angle(B, A, H), angle(C, A, O)), (angle(B, K, T), angle(A, C, B)), (dist(I, K), dist(I, F)), (angle(I, K, F), angle(A, C, B)), (angle(E, T, B), 90))
Fig('h2-9', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, AH cắt BC tại M và cắt đường tròn tại N. K là chân đường vuông góc từ E đến AB, I là trung điểm EF, KI cắt BC tại T.', h=460)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, M=M, N=N, K=K, I=I, T=T, O=O).circ('O', R).seg('A-B B-C C-A').seg('B-E C-F A-N', GREY, 1.7).seg('A-O', GREY, 1.3).seg('E-F E-K K-T')\
    .hi('E-T').right('E K A', 'E T C', 'A M C', 'B E C', 'C F B')

# ---------- BT8 (h2-10) = câu 28: A, T, Q thẳng hàng
R = 3; A = (-6.5, 0); T1, T2 = tangents(A, O, R); M, N = cut(A, pol(A, 1, 17), O, R)
C = T1 if not same(T1, O, M, N) else T2; B = T2 if C is T1 else T1
I = mid(M, N); E = other(O, R, C, I); P = mul(R / dist(O, I), I); Q = mul(-1, P); F = meet(M, N, B, C); T = other(O, R, P, F); Hh = meet(A, O, B, C); Xq = meet(P, F, A, Q)
assert bw(I, C, E) and same(A, B, C, E) and bw(I, O, P) and bw(F, M, N) and bw(F, A, I) and bw(F, B, C) and bw(F, P, Xq) and bw(Xq, A, Q) and not same(P, Q, M, N)
ok('h2-10', *concyc(A, B, O, I, C), (angle(C, E, B), angle(B, O, C) / 2), (angle(C, O, A), angle(C, I, A)), (angle(C, E, B), angle(C, I, A)), (dot(sub(I, O), sub(E, B)), 0),
   (dist(A, F) * dist(A, I), dist(A, Hh) * dist(A, O)), (dist(A, Hh) * dist(A, O), dist(A, B) ** 2), (dist(A, M) * dist(A, N), dist(A, B) ** 2), (dist(I, F) * dist(I, A), dist(I, M) ** 2),
   (dist(I, P) * dist(I, Q), dist(I, M) ** 2), (angle(I, F, P), angle(I, Q, A)), (angle(P, Xq, A), 90), (dist(Xq, T), 0), col(A, T, Q))
Fig('h2-10', 'Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến AMN tới đường tròn (O), I là trung điểm MN, tia CI cắt đường tròn tại E. Đường thẳng OI cắt đường tròn tại P, Q; MN cắt BC tại F, PF cắt đường tròn tại T. Ba điểm A, T, Q thẳng hàng.', w=460, h=400)\
    .pts(A=A, B=B, C=C, M=M, N=N, I=I, E=E, P=P, Q=Q, F=F, T=T, O=O).circ('O', R).seg('A-B A-C A-N B-C C-E P-Q').seg('B-E', GREEN, 2.4).seg('P-T', INK, 2)\
    .ln('A', 'Q', .3, .4, BLUE, 2.2, True).right('O B A', 'A C O', 'O I N', 'P T Q')

# ---------- BT9 (h2-11) = câu 22 và câu 23: N là trung điểm EF
R = 5; A, B, C, D, E, F, H = tri_o(R, 104, 212, 334); K = other(O, R, A, H); M = other(O, R, K, E); N = meet(B, M, E, F)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(H, A, K) and bw(E, K, M) and bw(N, B, M) and bw(N, E, F)
ok('h2-11', *concyc(B, C, E, F), (angle(B, M, E), angle(B, E, F)), (dist(B, M) * dist(B, N), dist(B, E) ** 2), (angle(F, B, N), angle(H, K, E)), (angle(B, F, N), angle(K, H, E)),
   (dist(H, E) * dist(B, E), dist(K, E) * dist(M, E)), (dist(N, E), dist(N, F)))
Fig('h2-11', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H. AH cắt đường tròn tại K, KE cắt đường tròn tại M, BM cắt EF tại N.', h=430)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, K=K, M=M, N=N, O=O).circ('O', R).seg('A-B B-C C-A').seg('B-E C-F A-K', GREY, 1.7).seg('K-M B-M').hi('E-F').right('B E C', 'C F B')

# ---------- BT10 (h2-12) = câu 21: M, N, P thẳng hàng
R = 5; A, B, C, D, F, E, H = tri_o(R, 118, 207, 336); K = other(O, R, A, D); I = other(O, R, K, E); N = meet(C, I, E, F); M = mid(B, C); P = mid(A, H)
assert acute(A, B, C) and bw(H, A, K) and bw(E, K, I) and bw(N, C, I) and bw(N, E, F)
ok('h2-12', *concyc(B, E, H, D), (angle(C, E, N), angle(H, A, F)), (angle(C, I, E), angle(C, A, K)), (dist(C, E) ** 2, dist(C, N) * dist(C, I)),
   (angle(F, C, N), angle(H, K, E)), (angle(C, F, N), angle(K, H, E)), (dist(H, E) * dist(C, E), dist(K, E) * dist(I, E)), (dist(H, E) * dist(C, E), dist(A, E) * dist(E, B)),
   (angle(E, A, K), angle(E, I, B)), (angle(E, A, H), angle(E, C, B)), (angle(C, E, N), angle(D, A, C)),
   (dist(N, E), dist(N, F)), (dist(M, E), dist(M, F)), (dist(P, E), dist(P, F)), col(M, N, P))
Fig('h2-12', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BF, CE cắt nhau tại H. AD cắt đường tròn tại K, KE cắt đường tròn tại I, CI cắt EF tại N; M là trung điểm BC, P là trung điểm AH. Ba điểm M, N, P thẳng hàng.', h=440)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, K=K, I=I, N=N, M=M, P=P, O=O).circ('O', R).seg('A-B B-C C-A').seg('A-K B-F C-E O-M', GREY, 1.6).seg('K-I C-I E-F')\
    .ln('M', 'P', .4, .5, BLUE, 2.2, True).right('A D C', 'B F C', 'C E B', 'O M C')

# ---------- BT11 (h2-13) = câu 24: B, M, K thẳng hàng
R = 5; A, B, C, D, E, F, H = tri_o(R, 110, 214, 330); I = other(O, R, A, D); K = other(O, R, I, E); M = mid(E, F)
assert acute(A, B, C) and bw(H, A, I) and bw(E, I, K) and bw(M, B, K)
ok('h2-13', *concyc(B, F, E, C), (dist(B, H) * dist(B, E), dist(B, D) * dist(B, C)), (angle(B, F, E), angle(D, H, E)), (angle(B, E, F), angle(D, E, H)),
   (angle(B, K, E), angle(B, E, F)), (angle(F, B, M), angle(H, I, E)), (angle(B, F, M), angle(I, H, E)), (dist(H, E) * dist(B, E), dist(I, E) * dist(K, E)),
   (angle(E, A, I), angle(E, K, C)), (angle(B, K, E), angle(B, A, D)), (angle(B, E, F), angle(B, C, F)), (angle(B, E, F), angle(D, E, H)), col(B, M, K))
Fig('h2-13', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. AD cắt đường tròn tại I, IE cắt đường tròn tại K, M là trung điểm EF. Ba điểm B, M, K thẳng hàng.', h=430)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, I=I, K=K, M=M, O=O).circ('O', R).seg('A-B B-C C-A').seg('A-I B-E C-F D-E', GREY, 1.6).seg('I-K E-F')\
    .ln('B', 'K', .3, .3, BLUE, 2.2, True).right('A D C', 'B E C', 'C F B').tick('E-M M-F')
