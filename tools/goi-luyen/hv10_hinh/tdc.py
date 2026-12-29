"""Hình cho trang hv10-trung-diem (Bổ đề trung điểm: đường thẳng chia đôi một đoạn vuông góc với đường kính).
Mọi điểm tính bằng toạ độ từ đề; điều cần chứng minh và các đẳng thức trung gian của lời giải được thử bằng ok()."""
from hv10_base import *


def arc(f, c, r, a0, a1, color=INK, w=2, n=60):
    """cung tròn tâm c, bán kính r, từ góc a0 tới a1 (độ), vẽ bằng các đoạn ngắn"""
    q = [pol(c, r, a0 + (a1 - a0) * j / n) for j in range(n + 1)]
    for a, b in zip(q, q[1:]): f.items.append(('seg', a, b, color, w, False))
    f.ext += [q[0], q[-1], pol(c, r, (a0 + a1) / 2)]
    return f


def par(a, b, c, d):
    """sin góc giữa hai đường thẳng ab và cd (bằng 0 khi song song)"""
    u, v = sub(b, a), sub(d, c)
    return ((u[0] * v[1] - u[1] * v[0]) / (math.hypot(*u) * math.hypot(*v)), 0)


def tmeet(c1, c2, r=3):
    """giao điểm của hai tiếp tuyến tại c1 và c2 của đường tròn (O; r)"""
    return meet(c1, perp(c1, O, c1), c2, perp(c2, O, c2))


def between(p, a, b):
    """p nằm giữa a và b (trên đoạn ab)"""
    return (dist(a, p) + dist(p, b), dist(a, b))


R = 3
A0, B0 = (-3, 0), (3, 0)

# ---------- VD1 (Câu 1): td-1 ----------
A, B = A0, B0; C = pol(O, R, 62); M = tmeet(A, C); H = foot(C, A, B)
K = cut(M, B, O, R)[0]; N = meet(M, B, H, C); D = meet(B, C, A, M)
ok('td-1', *concyc(A, K, N, H), (angle(A, K, N), 90),
   (dist(B, C) ** 2, dist(B, H) * dist(B, A)), (dist(B, N) * dist(B, K), dist(B, H) * dist(B, A)),
   (dist(B, C) ** 2, dist(B, N) * dist(B, K)), (dist(M, A), dist(M, D)), (dist(N, H), dist(N, C)),
   between(C, B, D), between(N, M, B), between(K, M, N))
Fig('td-1', 'Đường tròn (O) đường kính AB, tiếp tuyến tại A và tại C cắt nhau tại M, CH vuông góc với AB. MB cắt đường tròn tại K và cắt CH tại N.', h=380)\
    .pts(A=A, B=B, C=C, M=M, O=O, H=H, K=K, N=N).circ('O', R).seg('A-B M-A M-C M-B C-H').seg('A-K', GREY, 1.6).seg('B-C', GREY, 1.6)\
    .hi('H-N N-C').tick('H-N N-C').right('M A B', 'C H B', 'A K B')

# ---------- VD2 (Câu 5): td-2 ----------
A, B = A0, B0; C = (0, R); M = pol(O, R, 150); Hh = meet(M, B, A, C); K = foot(Hh, A, B)
P = (-3, R * dist(M, A) / dist(M, B)); Q = meet(B, M, A, P); I = mid(Hh, K)
ok('td-2', *concyc(C, B, Hh, K), (angle(M, C, A), angle(A, C, K)), (angle(M, C, A), angle(M, B, A)), (angle(Hh, C, K), angle(Hh, B, K)),
   (dist(A, P) * dist(M, B) / dist(M, A), R), par(O, P, B, M), (dist(P, A), dist(P, Q)), col(P, I, B),
   (dist(P, tmeet(A, M)), 0), between(Hh, A, C), between(K, A, O))
Fig('td-2', 'Đường tròn (O) đường kính AB, bán kính OC vuông góc với AB, M thuộc cung nhỏ AC. MB cắt AC tại H, K là hình chiếu của H trên AB. Điểm P trên tiếp tuyến tại A, PB đi qua trung điểm của HK.', h=380)\
    .pts(A=A, B=B, C=C, O=O, M=M, H=Hh, K=K, P=P, N=I).circ('O', R).seg('A-B O-C A-C M-B C-M C-K').seg('H-K', INK, 2.2).ln('A', 'P', .2, .6)\
    .seg('P-B', BLUE, 2).tick('H-N N-K').right('C O B', 'H K B', 'P A B')

# ---------- BT1 (Câu 2): td-3 ----------
A, B = A0, B0; C = pol(O, R, 70); M = tmeet(B, C); D = meet(A, C, B, (3, 1)); H = foot(C, A, B); I = mid(C, H)
ok('td-3', (dist(M, B), dist(M, C)), (dist(A, B) ** 2, dist(A, C) * dist(A, D)), (dist(M, B), dist(M, D)), col(A, I, M), (angle(A, C, B), 90))
f = Fig('td-3', 'Nửa đường tròn (O) đường kính AB, tiếp tuyến Bx. Tiếp tuyến tại C cắt Bx tại M, tia AC cắt Bx tại D, CH vuông góc với AB và I là trung điểm CH.', h=380)
arc(f, O, R, 0, 180)
f.pts(A=A, B=B, C=C, O=O, M=M, D=D, H=H, I=I).seg('A-B A-D C-M C-H B-C').ln('B', 'D', .2, .6).seg('A-M', BLUE, 2).tick('C-I I-H').right('C H B', 'A B D')
f.text(add(D, (0, .55)), 'x', 14, 0)

# ---------- BT2 (Câu 3): td-4 ----------
A, B = A0, B0; C = pol(O, R, 60); M = tmeet(A, C); E = meet(A, C, O, M); D = cut(M, B, O, R)[0]; H = foot(C, A, B)
ok('td-4', *concyc(A, M, C, O), (angle(A, M, C), 60), (angle(C, O, B), 60), (angle(A, D, E), angle(A, C, O)), (angle(A, D, E), angle(A, M, E)),
   (angle(A, M, E), angle(E, A, O)), col(M, mid(C, H), B), (dist(E, A), dist(E, C)))
C2 = pol(O, R, 80); M2 = tmeet(A, C2); E2 = meet(A, C2, O, M2); D2 = cut(M2, B, O, R)[0]
ok('td-4 (vị trí khác)', (angle(A, D2, E2), angle(A, C2, O)), col(M2, mid(C2, foot(C2, A, B)), B))
f = Fig('td-4', 'Nửa đường tròn (O) đường kính AB, tiếp tuyến Ax. Tiếp tuyến tại C cắt Ax tại M, AC cắt OM tại E, MB cắt nửa đường tròn tại D, CH vuông góc với AB.', h=400)
arc(f, O, R, 0, 180)
f.pts(A=A, B=B, C=C, O=O, M=M, E=E, D=D, H=H, N=mid(C, H)).seg('A-B A-M M-C O-M A-C M-B O-C C-H').seg('A-D D-E', GREY, 1.6).ln('A', 'M', 0, .6)\
    .tick('C-N N-H').right('M A B', 'A E O', 'C H B')
f.text(add(M, (0, .9)), 'x', 14, 0)

# ---------- BT3 (Câu 8): td-5 ----------
A, B = A0, B0; E = pol(O, R, 64); C = tmeet(A, E); D = tmeet(B, E); H = foot(E, A, B); I = meet(C, B, E, H)
ok('td-5', (angle(C, O, D), 90), (dist(A, B) ** 2, 4 * dist(A, C) * dist(B, D)), (dist(C, E) * dist(E, D), R * R), (dist(I, E), dist(I, H)))
f = Fig('td-5', 'Nửa đường tròn (O) đường kính AB, hai tiếp tuyến Ax, By. Tiếp tuyến tại E cắt Ax, By tại C, D; EH vuông góc với AB, CB cắt EH tại I.', h=380)
arc(f, O, R, 0, 180)
f.pts(A=A, B=B, C=C, D=D, E=E, O=O, H=H, I=I).seg('A-B C-D O-C O-D E-H').ln('A', 'C', 0, 1.2).ln('B', 'D', 0, .8).seg('C-B', BLUE, 2).seg('O-E', GREY, 1.6)\
    .tick('E-I I-H').right('C O D', 'E H B')

# ---------- BT4 (Câu 7): td-6 ----------
A = (-5.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); D = mul(-1, C); H = foot(B, C, D); I = meet(B, H, A, D); M = meet(B, C, O, A)
ok('td-6', *concyc(B, M, O, H), (dist(O, A) * dist(B, D), 2 * R * R), par(I, M, C, D), (dist(I, B), dist(I, H)), par(B, D, O, A), (dist(M, B), dist(M, C)))
Fig('td-6', 'Hai tiếp tuyến AB, AC của đường tròn (O), đường kính CD, BH vuông góc với CD. AD cắt BH tại I, BC cắt OA tại M.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, H=H, I=I, M=M).circ('O', R).seg('A-B A-C A-O C-D B-C B-H A-D').seg('B-D', GREY, 1.6).seg('I-M', BLUE, 2)\
    .tick('B-I I-H').right('A B O', 'B H O', 'B M O')

# ---------- BT5 (Câu 6): td-7 ----------
A = (-5.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); D = mul(-1, B); Hh = meet(A, O, B, C); K = foot(C, B, D); I = meet(A, D, C, K)
ok('td-7', *concyc(A, B, O, C), par(Hh, O, C, D), (dist(C, K) * dist(O, C), dist(A, C) * dist(K, D)), (dot(sub(I, Hh), sub(B, A)) / dist(I, Hh) / dist(A, B), 0), (angle(A, B, D), 90), par(Hh, I, B, D),
   (dist(I, C), dist(I, K)), (angle(K, D, C), angle(C, O, A)))
Fig('td-7', 'Hai tiếp tuyến AB, AC của đường tròn (O), đường kính BD, AO cắt BC tại H. CK vuông góc với BD tại K, AD cắt CK tại I.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, H=Hh, K=K, I=I).circ('O', R).seg('A-B A-C A-O B-D B-C C-K A-D').seg('C-D', GREY, 1.6).seg('H-I', BLUE, 2)\
    .tick('C-I I-K').right('A B O', 'C K D')

# ---------- BT6 (Câu 4): td-8 ----------
Mp = (-5.5, 0); E, F = tangents(Mp, O, R); E, F = (E, F) if E[1] > 0 else (F, E); I = (-R, 0); D = mul(-1, E); K = foot(F, E, D); P = meet(Mp, D, F, K)
Hx = meet(Mp, O, E, F)
ok('td-8', *concyc(O, E, Mp, F), (angle(Mp, E, I), angle(I, E, F)), (angle(E, F, I), angle(I, F, Mp)), (dist(P, F), dist(P, K)), between(Hx, O, I))
Fig('td-8', 'Hai tiếp tuyến ME, MF của đường tròn (O), OM cắt đường tròn tại I. Đường kính ED, FK vuông góc với ED, MD cắt FK tại P.', h=380)\
    .pts(M=Mp, E=E, F=F, O=O, I=I, D=D, K=K, P=P).circ('O', R).seg('M-E M-F M-O E-D F-K M-D E-F').seg('E-I F-I', GREY, 1.6).tick('F-P P-K').right('M E O', 'F K D')

# ---------- BT7 (Câu 10): td-9 ----------
A, B = A0, B0; C = pol(O, R, 115); K = mid(B, C); D = meet(O, K, B, (3, 1)); H = foot(C, A, B); I = mid(C, H); E = meet(B, I, A, (-3, 1))
ok('td-9', (angle(D, K, B), 90), (angle(A, C, B), 90), (angle(O, C, D), 90), col(E, C, D), (dist(E, A), dist(E, C)))
f = Fig('td-9', 'Nửa đường tròn (O) đường kính AB, K là trung điểm dây BC, tiếp tuyến tại B cắt OK tại D. CH vuông góc với AB, I là trung điểm CH, tiếp tuyến tại A cắt BI tại E.', h=400)
arc(f, O, R, 0, 180)
f.pts(A=A, B=B, C=C, O=O, K=K, D=D, H=H, I=I, E=E).seg('A-B A-C B-C O-D C-H A-E B-D').seg('B-E', BLUE, 2).hi('E-C C-D').tick('C-I I-H').right('C H B', 'O K B', 'A B D')

# ---------- BT8 (Câu 13): td-10 ----------
A, B = A0, B0; M = pol(O, R, 120); C = tmeet(A, M); D = tmeet(B, M); P = meet(C, D, A, B); E = meet(A, M, B, D); F = meet(A, C, B, M)
ok('td-10', *concyc(A, C, M, O), (dist(P, A) * dist(P, O), dist(P, C) * dist(P, M)), col(E, F, P), (dist(D, B), dist(D, E)), (dist(C, A), dist(C, F)),
   between(A, P, B), between(C, P, D))
f = Fig('td-10', 'Nửa đường tròn (O) đường kính AB, tiếp tuyến tại M cắt các tiếp tuyến tại A, B ở C, D và cắt đường thẳng AB tại P. AM cắt BD tại E, AC cắt BM tại F.', w=400, h=430)
arc(f, O, R, 0, 180)
f.pts(A=A, B=B, M=M, C=C, D=D, O=O, P=P, E=E, F=F).seg('P-B P-D A-F B-E A-E B-F O-M O-C').seg('P-E', BLUE, 2).right('C A B', 'A B D', 'O M D')

# ---------- BT9 (Câu 14): td-11 ----------
A = (-5.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); E = mul(-1, C); I = meet(A, E, O, B)
K = meet(I, add(I, sub(A, O)), A, B); G = meet(I, add(I, sub(A, O)), C, E)
ok('td-11', *concyc(A, B, O, C), par(B, E, O, A), (dist(K, G), 2 * dist(I, K)), between(I, K, G), between(I, O, B), between(I, A, E))
Fig('td-11', 'Hai tiếp tuyến AB, AC của đường tròn (O), đường kính CE, AE cắt OB tại I. Đường thẳng qua I song song với OA cắt AB, CE tại K, G.', h=380)\
    .pts(A=A, B=B, C=C, O=O, E=E, I=I, K=K, G=G).circ('O', R).seg('A-B A-C A-O C-E A-E O-B').seg('B-E', GREY, 1.6).seg('K-G', BLUE, 2).tick('K-I I-G').right('A B O', 'A C O')

# ---------- BT10 (Câu 9): td-12 ----------
Mm, Nn = A0, B0; C = pol(O, R, 120); A = tmeet(Mm, C); B = tmeet(Nn, C); I = meet(A, Nn, B, Mm); E = meet(O, A, C, Mm); F = meet(O, B, C, Nn); Hc = foot(C, Mm, Nn)
ok('td-12', *concyc(A, Mm, O, C), (dist(O, B), 2 * R), (dist(B, Nn), R * math.sqrt(3)), (angle(Nn, B, C), 60), par(C, I, Mm, (Mm[0], 1)),
   col(E, I, F), (dist(I, C), dist(I, Hc)), (dist(I, A) / dist(I, Nn), dist(C, A) / dist(C, B)), (dist(C, Mm) < dist(C, Nn), True))
f = Fig('td-12', 'Nửa đường tròn (O) đường kính MN, tiếp tuyến tại C cắt hai tiếp tuyến Mx, Ny tại A, B. AN cắt BM tại I, OA cắt CM tại E, OB cắt CN tại F.', h=400)
arc(f, O, R, 0, 180)
f.pts(M=Mm, N=Nn, C=C, A=A, B=B, O=O, I=I, E=E, F=F).seg('M-N A-B M-A N-B O-A O-B C-M C-N A-N B-M').seg('C-I', BLUE, 2).seg('E-F', GREEN, 2.4).right('A M N', 'M N B')

# ---------- BT11 (Câu 11): td-13 ----------
B, C = (0, 0), (8, 0); A = (2.8, 4.6); ab, ac = dist(A, B), dist(A, C); Ob = at(B, C, ab / (ab + ac)); D = foot(A, B, C); M = foot(Ob, A, B); N = foot(Ob, A, C)
I = meet(Ob, add(Ob, (0, 1)), M, N); K = meet(A, I, B, C); Pp = meet(I, add(I, (1, 0)), A, B); Qq = meet(I, add(I, (1, 0)), A, C)
ok('td-13', *concyc(Ob, M, A, D, N), (angle(B, D, M), angle(Ob, D, N)), (dist(K, B), dist(K, C)), (angle(B, A, Ob), angle(Ob, A, C)), (dist(I, Pp), dist(I, Qq)),
   (dist(Ob, Pp), dist(Ob, Qq)), (angle(M, Ob, Pp), angle(Pp, I, M)), (angle(N, Ob, Qq), angle(N, I, Qq)), (angle(A, D, M), angle(A, Ob, M)),
   (ab < ac, True), between(D, B, Ob), between(I, M, N), between(M, A, B), between(N, A, C),
   (angle(B, A, C) < 90 and angle(A, B, C) < 90 and angle(A, C, B) < 90, True))
Fig('td-13', 'Tam giác nhọn ABC có đường cao AD và phân giác AO, OM vuông góc với AB, ON vuông góc với AC. Đường thẳng qua O vuông góc với BC cắt MN tại I, AI cắt BC tại K.', h=380)\
    .pts(A=A, B=B, C=C, D=D, O=Ob, M=M, N=N, I=I, K=K).seg('A-B B-C C-A A-D A-O O-M O-N M-N O-I').seg('A-K', BLUE, 2).circ(mid(A, Ob), dist(A, Ob) / 2, GREY, 1.4, True)\
    .tick('B-K K-C').right('A D B', 'O M A', 'O N C')

# ---------- BT12 (Câu 12): td-14 ----------
A, B = A0, B0; C = pol(O, R, 78); H = mid(A, C); D = meet(A, (-3, 1), O, H); E = cut(D, B, O, R)[0]; F = sub(mul(2, E), A); K = foot(F, A, D); M = meet(F, K, B, C)
Q = meet(B, C, A, D)
ok('td-14', (angle(A, E, B), 90), *concyc(E, H, A, D), (dist(D, H) * dist(D, O), dist(D, E) * dist(D, B)), (dist(M, K), dist(M, F)), (dist(D, A), dist(D, Q)),
   (dist(D, F), dist(D, A)), (dist(B, F), dist(B, A)), (angle(D, F, B), 90), (dist(A, C) > dist(B, C), True), between(M, F, K), between(C, B, M), between(E, D, B),
   between(H, O, D), (dist(D, C), dist(D, A)))
Fig('td-14', 'Đường tròn (O) đường kính AB, OH vuông góc với dây AC tại H, tiếp tuyến tại A cắt OH tại D, DB cắt đường tròn tại E. E là trung điểm AF, FK vuông góc với AD tại K, FK cắt tia BC tại M.', h=420)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, F=F, K=K, M=M).circ('O', R).seg('A-B A-C O-D D-B A-F F-K B-M').ln('A', 'K', .3, .4).tick('K-M M-F').right('O H A', 'F K A', 'D A B')

# ---------- kiểm thêm các điểm phụ dùng trong lời giải ----------
# td-14: QF cắt AB tại T thì B là trung điểm AT, F nằm giữa Q và T, K thuộc đoạn AQ
T = meet(Q, F, A, B)
ok('td-14 (phụ)', (dist(B, A), dist(B, T)), between(F, Q, T), between(K, A, Q), (angle(A, F, Q), 90), between(D, A, Q))
# td-6 (Câu 7): DB cắt AC tại T thì A là trung điểm CT; td-8 (Câu 4): DF cắt ME tại T thì M là trung điểm ET
A = (-5.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); D = mul(-1, C); T = meet(D, B, A, C)
ok('td-6 (phụ)', (dist(A, C), dist(A, T)), between(B, D, T))
Mp = (-5.5, 0); E, F = tangents(Mp, O, R); E, F = (E, F) if E[1] > 0 else (F, E); D = mul(-1, E); T = meet(D, F, Mp, E)
ok('td-8 (phụ)', (dist(Mp, E), dist(Mp, T)), between(F, D, T))
# td-5 (Câu 8): BE cắt Ax tại T thì C là trung điểm AT
A, B = A0, B0; E = pol(O, R, 64); C = tmeet(A, E); T = meet(B, E, A, (-3, 1))
ok('td-5 (phụ)', (dist(C, A), dist(C, T)), between(E, B, T))
# td-6 (Câu 7): hai góc đồng vị; td-14: C nằm giữa B và Q
A = (-5.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); D = mul(-1, C)
ok('td-6 (góc)', (angle(B, D, C), angle(A, O, C)))
A, B = A0, B0; C = pol(O, R, 78); D = meet(A, (-3, 1), O, mid(A, C)); Q = meet(B, C, A, D)
ok('td-14 (Q)', between(C, B, Q))
