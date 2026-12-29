"""Hình cho trang hv10-thang-hang-1 (Chứng minh ba điểm thẳng hàng, phần 1: câu 1–15 của mục 4).
Thứ tự hình theo thứ tự xuất hiện trên trang: h1-1, h1-2 là hai ví dụ; h1-3 ... h1-15 là 13 bài luyện."""
from hv10_base import *


def side(p, a, b):
    """dấu cho biết p nằm phía nào của đường thẳng ab"""
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def bw(p, a, b):
    """p nằm giữa a và b"""
    return abs(dist(a, p) + dist(p, b) - dist(a, b)) < 1e-9
def refl(p, a, b):
    f = foot(p, a, b); return add(f, sub(f, p))
def other(c, r, p, q):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), biết p nằm trên đường tròn"""
    X, Y = cut(p, q, c, r); return X if dist(X, p) > dist(Y, p) else Y
def same(p, q, a, b): return side(p, a, b) * side(q, a, b) > 0
def tri_o(R, da, db, dc):
    A, B, C = pol(O, R, da), pol(O, R, db), pol(O, R, dc)
    D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); return A, B, C, D, E, F, meet(A, D, B, E)
def acute(A, B, C): return max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90


# ---------- VD1 (h1-1) = câu 1: K, I, J thẳng hàng
R = 3; A, B = (-3, 0), (3, 0); P = (-3, 4.6); t = tangents(P, O, R); M = t[0] if dist(t[0], A) > 1e-6 else t[1]
N = meet(O, (0, 1), B, M); K = meet(A, N, O, P); I = meet(P, M, O, N); J = meet(P, N, O, M)
assert dist(A, P) > R and bw(I, O, N) and bw(I, P, M) and bw(M, O, J) and bw(K, O, P) and not same(A, N, O, P)
ok('h1-1', *concyc(A, P, M, O), (angle(A, M, B), 90), (angle(A, O, P), angle(O, B, M)),
   (dist(A, P), dist(O, N)), (dist(K, O), dist(K, P)), (dist(I, P), dist(I, O)), (dist(J, P), dist(J, O)), col(K, I, J))
Fig('h1-1', 'Đường tròn (O) đường kính AB, tiếp tuyến tại A chứa điểm P, PM là tiếp tuyến thứ hai. Đường vuông góc với AB tại O cắt BM tại N; AN cắt OP tại K, PM cắt ON tại I, PN cắt OM tại J.', h=400)\
    .pts(A=A, B=B, O=O, P=P, M=M, N=N, K=K, I=I, J=J).circ('O', R).seg('A-B P-A P-M B-M A-N P-O').ln('O', 'N', 0, .5).seg('P-J', INK, 2).ln('O', 'J', 0, .3)\
    .ln(K, I, 1.3, 1.6, BLUE, 2.2, True).right('P A O', 'O M P', 'B O N')

# ---------- VD2 (h1-2) = câu 5: M, H, N thẳng hàng
A, B, C, D, E, F, H = tri_o(5, 120, 215, 340); K = meet(E, F, C, B); M = cut(K, A, O, 5)[0]; N = mid(B, C); A2 = mul(-1, A)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(B, K, C) and bw(F, K, E) and bw(M, K, A)
ok('h1-2', *concyc(B, F, E, C), (dist(K, E) * dist(K, F), dist(K, B) * dist(K, C)), *concyc(A, E, F, M), (angle(A, M, H), 90),
   col(M, H, N), col(H, N, A2), (dist(K, M) * dist(K, A), dist(K, B) * dist(K, C)))
Fig('h1-2', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Tia EF cắt tia CB tại K, KA cắt đường tròn tại M, N là trung điểm BC, AA′ là đường kính.', h=420)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, K=K, M=M, N=N, O=O, A_=A2).circ('O', 5).seg('A-B B-C C-A A-D B-E C-F K-B K-E K-A')\
    .seg("A-A'", GREY, 1.6, True).seg("M-A'", BLUE, 2.2).right('A D C', 'A M H').tick('B-N N-C')

# ---------- BT1 (h1-3) = câu 2: H, K, G thẳng hàng
R = 3; A, E = (0, 3), (0, -3); M = (5.2, 3); t = tangents(M, O, R); B = t[0] if dist(t[0], A) > 1e-6 else t[1]
N = meet(O, (1, 0), E, B); Hh = meet(M, N, O, B); G = meet(A, N, O, M); K = meet(O, N, B, M)
assert bw(G, O, M) and same(N, M, A, E) and bw(K, M, B) and bw(K, O, N) and bw(B, O, Hh) and bw(B, E, N) and not same(A, N, O, M)
ok('h1-3', *concyc(M, A, O, B), (dist(A, M), dist(O, N)), (side(N, M, add(M, sub(A, O))), 0), (dist(G, O), dist(G, M)),
   (dist(K, O), dist(K, M)), (dist(Hh, O), dist(Hh, M)), col(Hh, K, G))
Fig('h1-3', 'Hai tiếp tuyến MA, MB của đường tròn (O), AE là đường kính. Đường thẳng qua O vuông góc với AE cắt EB tại N. MN cắt OB tại H, AN cắt OM tại G, ON cắt BM tại K.', h=400)\
    .pts(M=M, A=A, B=B, O=O, E=E, N=N, H=Hh, G=G, K=K).circ('O', R).seg('M-A M-B A-E E-N M-N A-N O-M O-N').ln('O', 'H', 0, .3)\
    .ln(Hh, G, .8, 1.2, BLUE, 2.2, True).right('O A M', 'E O N')

# ---------- BT2 (h1-4) = câu 8: H, I, K thẳng hàng
A, B, C, D, E, F, H = tri_o(5, 105, 210, 328); M = other(O, 5, B, E); N = other(O, 5, A, D); I = mid(A, B); K = mul(-1, C)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(E, B, M) and same(D, N, B, M) and same(A, E, B, D)
ok('h1-4', *concyc(A, B, D, E), (dist(I, D), dist(I, A)), (angle(B, E, D), angle(B, M, N)), (angle(B, E, D), angle(B, A, D)),
   (side(add(D, sub(N, M)), D, E), 0), col(H, I, K), (dist(I, H), dist(I, K)))
Fig('h1-4', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Tia BE, AD cắt đường tròn tại M, N; I là trung điểm AB; CK là đường kính.', h=420)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, M=M, N=N, I=I, K=K, O=O).circ('O', 5).seg('A-B B-C C-A A-N B-M C-F D-E M-N C-K')\
    .seg('K-A K-B', GREY, 1.6).ln(K, H, .4, .6, BLUE, 2.2, True).right('A D C', 'B E C')

# ---------- BT3 (h1-5) = câu 7: PA cắt MH tại một điểm trên (O)
A, B, C, D, E, F, H = tri_o(5, 112, 208, 332); M = mid(B, C); P = meet(E, F, B, C); N = cut(P, A, O, 5)[0]; A2 = mul(-1, A)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(B, P, C)
ok('h1-5', *concyc(B, C, E, F), (dist(A, H) / 2, dist(O, M)), col(N, H, M), (dist(N, O), 5), (angle(A, N, H), 90))
Fig('h1-5', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, M là trung điểm BC. EF cắt BC tại P; PA cắt đường tròn tại N và N nằm trên đường thẳng MH.', h=400)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, M=M, P=P, N=N, O=O).circ('O', 5).seg('A-B B-C C-A B-E C-F P-B P-E P-A')\
    .seg('O-M', GREY, 1.6).ln(N, M, .2, .4, BLUE, 2.2).right('B E C', 'C F A').tick('B-M M-C')

# ---------- BT4 (h1-6) = câu 9: M, H, N thẳng hàng
A, B, C = pol(O, 5, 112), pol(O, 5, 208), pol(O, 5, 335); E, F = foot(A, B, C), foot(C, A, B); H = meet(A, E, C, F); M = mid(A, C); I = mid(B, H)
B2 = mul(-1, B); N = refl(B, O, I)
assert acute(A, B, C) and same(I, B, C, F) and not same(M, B, C, F)
ok('h1-6', *concyc(B, E, H, F), (angle(A, B, H), angle(A, C, H)), (angle(I, F, M), 90), (dist(N, O), 5), (dist(N, I), dist(B, I)),
   col(M, H, N), col(H, M, B2))
Fig('h1-6', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AE, CF cắt nhau tại H, M là trung điểm AC. Đường tròn tâm I đường kính BH cắt đường tròn (O) tại N.', h=420)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, M=M, I=I, N=N, O=O).circ('O', 5).circ(I, dist(I, B), GREEN, 1.8, True).seg('A-B B-C C-A A-E C-F')\
    .hi('M-F').ln(N, M, .2, .5, BLUE, 2.2).right('A E C', 'C F B').tick('A-M M-C')

# ---------- BT5 (h1-7) = câu 6: N, H, I thẳng hàng và QH vuông góc AI
A, B, C, D, E, F, H = tri_o(5, 118, 213, 336); Q = meet(E, F, C, B); I = mid(B, C); N = cut(Q, A, O, 5)[0]
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(B, Q, C)
ok('h1-7', *concyc(A, E, H, F), (dist(Q, F) * dist(Q, E), dist(Q, B) * dist(Q, C)), col(N, H, I), (angle(Q, meet(Q, H, A, I), A), 90), (angle(A, N, H), 90))
Fig('h1-7', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. EF cắt đường thẳng CB tại Q, I là trung điểm BC, QA cắt đường tròn tại N.', h=400)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, Q=Q, I=I, N=N, O=O).circ('O', 5).seg('A-B B-C C-A A-D B-E C-F Q-B Q-E Q-A A-I')\
    .ln(N, I, .2, .3, BLUE, 2.2).seg('Q-H', GREEN, 2.2, True).right('A D C', 'A N H').tick('B-I I-C')

# ---------- BT6 (h1-8) = câu 4: MH vuông góc AK
A, B, C, D, E, F, H = tri_o(5, 108, 210, 330); K = meet(E, F, B, C); M = cut(K, A, O, 5)[0]
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(B, K, C) and bw(F, K, E)
ok('h1-8', *concyc(B, C, E, F), (dist(K, B) * dist(K, C), dist(K, E) * dist(K, F)), (angle(A, M, H), 90))
Fig('h1-8', 'Đường tròn (O) có dây BC, tam giác nhọn ABC với AB nhỏ hơn AC, hai đường cao BE, CF cắt nhau tại H. EF cắt BC tại K, AK cắt đường tròn tại M.', h=380)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=H, K=K, M=M, O=O).circ('O', 5).seg('A-B B-C C-A B-E C-F K-B K-E K-A').hi('M-H').right('B E C', 'C F B', 'A M H')

# ---------- BT7 (h1-9) = câu 14: H, I, K thẳng hàng (dùng góc với HE)
A, B, C = pol(O, 5, 98), pol(O, 5, 208), pol(O, 5, 338); E = foot(B, A, C); Hh, K, F = foot(E, A, B), foot(E, B, C), foot(C, A, B); I = mid(E, F)
assert acute(A, B, C) and bw(F, B, Hh) and bw(Hh, F, A) and bw(I, Hh, K) and same(I, K, A, B) and same(I, K, Hh, E)
ok('h1-9', *concyc(B, Hh, E, K), (angle(B, Hh, K), angle(B, C, A)), (angle(B, K, Hh), angle(B, A, C)), (angle(I, Hh, E), angle(K, Hh, E)),
   (angle(K, Hh, E), 90 - angle(B, C, A)), (angle(A, F, E), angle(A, C, B)), col(Hh, I, K))
Fig('h1-9', 'Tam giác nhọn ABC nội tiếp đường tròn (O), đường cao BE và CF. H, K là chân đường vuông góc kẻ từ E tới AB, BC; I là trung điểm EF.', h=400)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=Hh, K=K, I=I).circ(O, 5, GREY, 1.4).seg('A-B B-C C-A B-E C-F E-H E-K E-F')\
    .ln(Hh, K, .5, .5, BLUE, 2.2).right('B E C', 'E H A', 'E K C', 'C F A')

# ---------- BT8 (h1-10) = câu 15: H, I, K thẳng hàng (dùng góc với AB)
A, B, C = (1.6, 5.2), (0, 0), (6.6, 0); E = foot(B, A, C); Hh, K, F = foot(E, A, B), foot(E, B, C), foot(C, A, B); I = mid(E, F)
assert acute(A, B, C) and bw(F, B, Hh) and bw(Hh, F, A) and bw(I, Hh, K) and same(I, K, A, B)
ok('h1-10', *concyc(B, Hh, E, K), (dist(B, Hh) * dist(B, A), dist(B, K) * dist(B, C)), (dist(I, Hh), dist(I, F)),
   (angle(I, Hh, F), angle(K, Hh, B)), (angle(K, Hh, B), angle(B, C, A)), col(Hh, I, K))
Fig('h1-10', 'Tam giác nhọn ABC, đường cao BE và CF. H, K là chân đường vuông góc kẻ từ E tới AB, BC; I là trung điểm EF.', h=360)\
    .pts(A=A, B=B, C=C, E=E, F=F, H=Hh, K=K, I=I).seg('A-B B-C C-A B-E C-F E-H E-K E-F')\
    .ln(Hh, K, .4, .4, BLUE, 2.2).right('B E C', 'E H A', 'E K C', 'C F A').tick('E-I I-F')

# ---------- BT9 (h1-11) = câu 3: C, K, E thẳng hàng
R = 3; A, B, M, N = (-3, 0), (3, 0), (0, 3), (0, -3); C = add(M, mul(.8, sub(M, A))); Hh = foot(M, B, C); E = meet(M, B, O, Hh)
K = refl(M, O, mid(M, C))
assert bw(Hh, B, C) and bw(E, M, B) and bw(K, C, N) and bw(E, O, Hh)
ok('h1-11', *concyc(B, O, M, Hh), (angle(M, Hh, O), 45), (angle(O, Hh, B), 45), (dist(M, E) * dist(M, Hh), dist(B, E) * dist(Hh, C)),
   (dist(Hh, M) ** 2, dist(Hh, B) * dist(Hh, C)), (dist(K, O), R), (angle(M, K, C), 90), (angle(M, K, N), 90), col(C, E, N),
   (dist(E, M) / dist(E, B), dist(M, C) / dist(B, N)), col(C, K, E))
Fig('h1-11', 'Đường tròn (O) có hai đường kính AB, MN vuông góc. C nằm trên tia đối của tia MA, MH vuông góc BC; MB cắt OH tại E. Đường tròn đường kính MC cắt (O) tại K.', h=420)\
    .pts(A=A, B=B, M=M, N=N, O=O, C=C, H=Hh, E=E, K=K).circ('O', R).circ(mid(M, C), dist(M, C) / 2, GREEN, 1.8, True).seg('A-B M-N A-C B-C M-H M-B O-H')\
    .seg('C-N', BLUE, 2.2).seg('M-K', GREY, 1.6).right('M O B', 'M H B', 'M K C')

# ---------- BT10 (h1-12) = câu 11: A, H, N thẳng hàng
R = 3; M = (-6.6, 0); t = tangents(M, O, R); C, D = (t[0], t[1]) if t[0][1] > 0 else (t[1], t[0]); A, B = cut(M, pol(M, 1, 18), O, R)
I = mid(A, B); Hh = meet(M, O, C, D); E = meet(C, D, O, I); S = meet(M, I, E, Hh); N = refl(B, M, O)
assert 0 < 18 < angle(C, M, O) and bw(Hh, M, O) and not same(A, N, M, O) and bw(I, E, O) and bw(meet(O, S, E, M), M, E) and bw(A, M, B)
ok('h1-12', *concyc(M, C, O, D), (angle(M, Hh, C), 90), (angle(O, meet(O, S, E, M), M), 90),
   (dist(M, Hh) * dist(M, O) + dist(E, I) * dist(E, O), dist(M, E) ** 2), (side(add(B, sub(D, C)), B, N), 0),
   (dist(M, A) * dist(M, B), dist(M, Hh) * dist(M, O)), (angle(M, Hh, A), angle(O, Hh, N)), col(A, Hh, N))
Fig('h1-12', 'Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O); I là trung điểm AB, H là giao điểm của MO và CD. CD cắt OI tại E, MI cắt EH tại S. Dây BN song song với CD.', h=430)\
    .pts(M=M, C=C, D=D, O=O, A=A, B=B, I=I, H=Hh, E=E, S=S, N=N).circ('O', R).seg('M-C M-D M-O M-B C-E O-E M-E B-N').seg('E-H O-S', GREY, 1.6)\
    .ln(A, N, .3, .3, BLUE, 2.2).right('O I M', 'M H C')

# ---------- BT11 (h1-13) = câu 12: IK phân giác, OF vuông góc AB
R = 3; M = (-4.3, 0); t = tangents(M, O, R); A, B = (t[0], t[1]) if t[0][1] > 0 else (t[1], t[0])
D = other(O, R, B, add(B, sub(A, M))); C = cut(M, D, O, R)[0]; I = mid(C, D); K = meet(M, D, A, B); E = other(O, R, D, add(D, sub(B, A))); F = meet(C, E, A, B)
assert bw(K, M, I) and bw(K, C, I) and bw(C, M, D) and same(I, B, A, M) and same(I, A, B, M) and not same(C, E, M, O) and bw(F, A, B)
ok('h1-13', *concyc(A, O, I, B, M), (angle(A, I, M), angle(A, B, M)), (angle(B, I, M), angle(B, A, M)), (angle(A, I, K), angle(K, I, B)),
   (dist(K, A) / dist(K, B), dist(A, M) / dist(B, D)), (dist(A, M) * dist(B, I), dist(A, I) * dist(B, D)), (angle(O, F, A), 90), (dist(F, A), dist(F, B)))
Fig('h1-13', 'Hai tiếp tuyến MA, MB của đường tròn (O). Qua B kẻ đường song song với MA cắt đường tròn tại D, MD cắt đường tròn tại C, I là trung điểm CD, K là giao điểm của MD và AB. Dây DE song song với AB, CE cắt AB tại F.', h=400)\
    .pts(M=M, A=A, B=B, O=O, C=C, D=D, I=I, K=K, E=E, F=F).circ('O', R).seg('M-A M-B A-B B-D M-D D-E C-E').seg('I-A I-B', GREY, 1.6).seg('O-F', BLUE, 2.2)\
    .seg('M-O', GREY, 1.4, True).right('O I M', 'O F A')

# ---------- BT12 (h1-14) = câu 13: N, I, H thẳng hàng
R = 3; C, D = pol(O, R, -12), pol(O, R, 192); A, B = (0, 3), (0, -3); I = meet(A, B, C, D); Hh = pol(O, R, 145)
E = meet(Hh, B, C, D); P = meet(A, Hh, C, D); K = meet(A, E, B, P); Mm = foot(K, A, B); N = refl(K, A, B)
assert bw(Hh, A, P) and bw(E, A, K) and bw(E, B, Hh) and bw(K, B, P) and same(K, Hh, A, B) and bw(E, I, P) and bw(Mm, I, B)
ok('h1-14', *concyc(P, Hh, I, B), (dist(A, Hh) * dist(A, P), dist(A, I) * dist(A, B)), (angle(A, K, B), 90), (dist(K, O), R),
   (angle(E, I, Hh), angle(E, I, K)), (angle(Hh, I, A), angle(N, I, B)), col(N, I, Hh))
Fig('h1-14', 'Đường tròn (O) có dây CD, B là điểm chính giữa cung nhỏ CD, đường kính AB cắt CD tại I. H trên cung lớn CD, HB cắt CD tại E, AH cắt đường thẳng CD tại P, AE cắt BP tại K. Đường vuông góc với AB kẻ từ K cắt AB tại M và cắt đường tròn tại N.', h=360)\
    .pts(A=A, B=B, O=O, C=C, D=D, I=I, H=Hh, E=E, P=P, K=K, M=Mm, N=N).circ('O', R).seg('A-B C-P A-P H-B B-P A-K K-N').ln(Hh, N, .3, .3, BLUE, 2.2)\
    .right('A H B', 'A K B', 'B I P')

# ---------- BT13 (h1-15) = câu 10: N, M, K thẳng hàng
R = 5; A, B, C = pol(O, R, 122), pol(O, R, 223), pol(O, R, 317); N = meet(B, perp(B, O, B), C, perp(C, O, C)); Hh = mid(B, C)
M = other(O, R, A, add(A, sub(C, B))); K = other(O, R, A, Hh)
assert acute(A, B, C) and dist(A, B) < dist(A, C) and bw(Hh, O, N) and bw(Hh, A, K) and not same(A, M, O, N)
ok('h1-15', *concyc(B, O, C, N), (dist(Hh, A) * dist(Hh, K), dist(Hh, B) ** 2), (dist(Hh, O) * dist(Hh, N), dist(Hh, B) ** 2),
   (angle(O, N, A), angle(O, N, K)), (angle(O, N, M), angle(O, N, A)), col(N, M, K))
Fig('h1-15', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại N, NO cắt BC tại H. Đường thẳng qua A song song với BC cắt đường tròn tại M, AH cắt đường tròn tại K.', h=430)\
    .pts(A=A, B=B, C=C, O=O, N=N, H=Hh, M=M, K=K).circ('O', R).seg('A-B B-C C-A N-B N-C A-M A-K').seg('O-N', GREY, 1.6).seg('N-A', GREEN, 2, True)\
    .ln(N, M, 0, .3, BLUE, 2.2).right('O B N', 'O C N').tick('B-H H-C')
