"""Hình của trang hv10-tong-hop-2 (Bài tổng hợp, phần 2: mục 9, câu 21–40 và câu 23.1 của tài liệu gốc). Tiền tố g2-.
Mỗi hình kiểm bằng số mọi điều cần chứng minh và các bước trung gian chính của lời giải (kể cả vị trí điểm)."""
from hv10_base import *

def on_seg(p, a, b): return (dist(a, p) + dist(p, b), dist(a, b))
def side(p, a, b): return (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0])
def same_side(p, q, a, b): assert side(p, a, b) * side(q, a, b) > 0, 'khác phía'
def opp_side(p, q, a, b): assert side(p, a, b) * side(q, a, b) < 0, 'cùng phía'
def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), p thuộc đường tròn"""
    a, b = cut(p, q, c, r); return b if dist(a, p) < 1e-6 else a
def lang(a, b, c, d):
    """góc giữa hai đường thẳng ab và cd (độ, từ 0 tới 90)"""
    u, v = sub(b, a), sub(d, c); return math.degrees(math.atan2(abs(u[0]*v[1]-u[1]*v[0]), abs(dot(u, v))))
def par(a, b, c, d): return (lang(a, b, c, d), 0)
def ray(p, a, b):
    """p nằm trên tia ab"""
    assert dot(sub(p, a), sub(b, a)) > 0, 'không cùng tia'
sq = lambda x: x * x
def semi(f, c, r, a0=0, a1=180, color=INK, w=2):
    """cung tròn tâm c bán kính r từ góc a0 tới a1 (độ), vẽ bằng nhiều đoạn ngắn"""
    n = 72; pts = [pol(c, r, a0 + (a1 - a0) * j / n) for j in range(n + 1)]
    for p, q in zip(pts, pts[1:]): f.items.append(('seg', p, q, color, w, False))
    f.ext += [pts[0], pts[-1], pol(c, r, (a0 + a1) / 2)]
    return f

# ============ VD1 (g2-1): câu 38. A, E, C thẳng hàng
R = 3; A, B = (-R, 0), (R, 0); M = (-R, 4.5); C = max(tangents(M, O, R), key=lambda p: dist(p, A)); H = meet(O, M, A, C)
D = cut(M, B, O, R)[0]; K = mid(B, D); E = meet(O, K, B, (R, 1))
ok('g2-1', (angle(O, H, A), 90), on_seg(D, M, B), (dist(M, D) * dist(M, B), sq(dist(M, A))), (dist(M, H) * dist(M, O), sq(dist(M, A))),
   (angle(M, H, D), angle(M, B, A)), (angle(M, D, A), 90), on_seg(H, M, O), (angle(O, K, B), 90), col(A, E, C),
   (dist(O, K) * dist(O, E), dist(O, H) * dist(O, M)), (dist(O, H) * dist(O, M), R * R))
ray(E, O, K); ray(H, O, M)  # hai tam giác OKM, OHE có chung góc O
Fig('g2-1', 'Đường tròn (O) đường kính AB, tiếp tuyến Ax tại A. Từ M trên Ax kẻ tiếp tuyến MC; OM cắt AC tại H; MB cắt đường tròn tại D, K là trung điểm BD; tiếp tuyến tại B cắt OK tại E.', h=390)\
    .pts(A=A, B=B, M=M, C=C, O=O, H=H, D=D, K=K, E=E).circ('O', R).ln('A', 'M', 1.2, .8).ln('B', 'E', 1.2, .8).seg('A-B M-C M-O A-C M-B').seg('H-D', GREY, 1.6)\
    .seg('O-E', BLUE, 2).hi('A-E').seg('O-C', GREY, 1.6).right('M A B', 'O H C', 'O K B', 'O B E')

# ============ VD2 (g2-2): câu 35. Tam giác BMH cân, H, E, M thẳng hàng, BC/HE − HC/HG = 1
A, B, C = pol(O, 5, 100), pol(O, 5, 210), pol(O, 5, 315); H = foot(B, A, C); D = mul(-1, A); E = foot(B, A, D); G = meet(B, E, A, C); M = mid(B, C)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('g2-2', *concyc(A, H, E, B), (dist(M, H), dist(M, B)), col(H, E, M), (dist(B, C) / dist(H, E) - dist(H, C) / dist(H, G), 1),
   (angle(A, H, E) + angle(A, B, E), 180), (angle(A, B, E), angle(A, C, B)), (angle(E, H, C), angle(A, C, B)), (angle(M, H, C), angle(A, C, B)),
   on_seg(H, A, C), on_seg(G, H, C), on_seg(E, B, G), on_seg(E, H, M), on_seg(E, A, D),
   (angle(G, H, E), angle(G, C, B)))
same_side(E, M, A, C)
T = meet(G, add(G, sub(C, B)), H, M); x, m = dist(T, G), dist(M, C)  # đường qua G song song với BC cắt HM tại T
ok('g2-2 T', (dist(T, H), x), on_seg(T, H, M), on_seg(E, T, M), (dist(H, C) / dist(H, G), m / x), (dist(E, T) / dist(E, M), x / m),
   (dist(E, T), x * (m - x) / (x + m)), (dist(H, E), 2 * x * m / (x + m)), (dist(B, C) / dist(H, E), (x + m) / x), (angle(T, G, H), angle(M, C, H)))
Fig('g2-2', 'Tam giác nhọn ABC nội tiếp đường tròn (O), AB nhỏ hơn AC, đường cao BH, đường kính AD. Đường thẳng qua B vuông góc với AD tại E cắt AC tại G; M là trung điểm BC.', h=400)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, G=G, M=M).circ('O', 5).seg('A-B B-C C-A A-D').seg('B-H B-G', GREY, 1.8).hi('H-M').tick('B-M M-C').right('B H C', 'B E A')

# ============ Nhóm 1
# g2-3: câu 21
R = 3; A, B = (-R, 0), (R, 0); K = (-R, 6); C = max(tangents(K, O, R), key=lambda p: dist(p, A)); D = meet(K, C, A, B); M = meet(O, K, A, C)
assert dist(A, K) > R; ray(D, K, C)
ok('g2-3', *concyc(K, A, O, C), (sq(dist(D, C)), dist(D, A) * dist(D, B)), par(B, C, O, K), (angle(K, B, C), angle(M, B, O)),
   on_seg(B, A, D), (angle(O, C, D), 90), (sq(dist(D, C)), sq(dist(D, O)) - R * R), (angle(A, C, B), 90), (angle(O, M, A), 90),
   (dist(O, M) * dist(O, K), R * R), (angle(O, B, M), angle(O, K, B)), (angle(K, B, C), angle(B, K, O)))
opp_side(C, O, K, B); on_seg(M, O, K)
Fig('g2-3', 'Đường tròn (O) đường kính AB, tiếp tuyến tại A chứa điểm K; tiếp tuyến KC cắt đường thẳng AB tại D; OK cắt AC tại M.', h=380)\
    .pts(A=A, B=B, K=K, C=C, D=D, O=O, M=M).circ('O', R).ln('A', 'K', .8, .6).seg('A-D K-D K-O A-C').seg('B-C', GREEN, 2.4).seg('B-K B-M', GREY, 1.7).right('K A O', 'O C K', 'A C B')

# g2-4: câu 39 (nửa đường tròn)
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 138); D = meet(B, (R, 1), C, perp(C, O, C)); E = other(A, D, O, R); H = meet(O, D, B, C); K = foot(E, A, B); I = meet(E, K, B, C)
assert dist(A, C) < dist(B, C)
ok('g2-4', *concyc(O, B, D, C), (dist(D, H) * dist(D, O), dist(D, E) * dist(D, A)), (dist(I, E), dist(I, K)), (dist(D, H) * dist(D, O), sq(dist(D, B))),
   (dist(D, E) * dist(D, A), sq(dist(D, B))), on_seg(E, A, D), par(O, D, A, C), (angle(B, O, D), angle(B, A, C)),
   (dist(B, D), R * dist(C, B) / dist(A, C)), (dist(E, K), dist(B, K) * dist(A, E) / dist(B, E)), (dist(A, E) / dist(B, E), dist(A, B) / dist(B, D)),
   (dist(I, K), dist(B, K) * dist(A, C) / dist(B, C)), on_seg(I, E, K))
f = Fig('g2-4', 'Nửa đường tròn (O) đường kính AB, C trên nửa đường tròn với AC nhỏ hơn BC. Tiếp tuyến tại B và tại C cắt nhau tại D, AD cắt nửa đường tròn tại E, OD cắt BC tại H, EK vuông góc với AB tại K cắt BC tại I.', h=400)
semi(f, O, R).pts(A=A, B=B, C=C, D=D, E=E, O=O, H=H, K=K, I=I).seg('A-B B-D C-D A-D O-D B-C A-C').hi('E-K').right('O B D', 'O C D', 'E K B').tick('E-I I-K')

# g2-5: câu 29
R = 3; M = (-7.5, 0); A, B = tangents(M, O, R); A, B = (A, B) if A[1] > B[1] else (B, A); H = meet(M, O, A, B); C, D = (-R, 0), (R, 0)
P = mid(M, A); Q = mid(M, B); I = at(P, Q, -.75); N1, N2 = tangents(I, O, R); N = N1 if N1[1] > N2[1] else N2; G = meet(P, Q, M, O)
ok('g2-5', *concyc(M, A, O, B), (angle(M, A, C), angle(C, A, H)), (dist(D, M) * dist(C, H), dist(D, H) * dist(C, M)), (dist(I, M), dist(I, N)),
   on_seg(C, H, M), on_seg(H, O, C), (dist(M, C) * dist(M, D), sq(dist(M, A))), (dist(M, H) * dist(M, O), sq(dist(M, A))), (dist(M, C) + dist(M, D), 2 * dist(M, O)),
   (dist(G, M), dist(M, H) / 2), on_seg(G, M, O), (dist(G, O) - dist(G, M), dist(O, H)), (dist(O, H) * dist(O, M), R * R), (angle(I, G, M), 90))
Fig('g2-5', 'Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O); MO cắt AB tại H và cắt đường tròn tại C, D. Đường thẳng d qua trung điểm MA song song với AB; từ I trên d kẻ tiếp tuyến IN.', h=380)\
    .pts(M=M, A=A, B=B, O=O, H=H, C=C, D=D, I=I, N=N).circ('O', R).seg('M-A M-B A-B M-D A-C A-D').ln(P, I, 1.0, .5, GREY, 1.8).seg('I-M I-N', GREEN, 2.4).seg('O-N', GREY, 1.6)\
    .right('M A O', 'O B M', 'I N O').text(at(P, I, -.32), 'd', 14, 0)

# g2-6: câu 22
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 120); D = meet(A, (-R, 1), B, C); H = foot(A, D, O); F = other(A, H, O, R)
ok('g2-6', *concyc(A, H, C, D), (angle(F, C, H), 90), (dist(B, H) * dist(B, C) / dist(B, F), 2 * R),
   (angle(H, C, A), angle(H, D, A)), (angle(H, D, A), angle(O, A, H)), (angle(O, A, H), angle(B, C, F)), (angle(H, C, A) + angle(H, C, B), 90),
   (angle(H, C, B) + angle(B, C, F), 90), (dist(O, H) * dist(O, D), R * R), (angle(O, H, B), angle(O, B, D)), (angle(A, H, B), 90 + angle(A, B, C)),
   (angle(B, F, C), 180 - angle(B, A, C)), (angle(B, A, H), angle(B, C, F)), on_seg(C, B, D), on_seg(H, A, F), on_seg(H, O, D))
ray(H, O, D)
Fig('g2-6', 'Đường tròn (O) đường kính AB, tiếp tuyến tại A cắt tia BC tại D; H là hình chiếu của A trên DO, tia AH cắt đường tròn tại F.', h=390)\
    .pts(A=A, B=B, C=C, D=D, O=O, H=H, F=F).circ('O', R).seg('A-B A-D B-D D-O A-F A-C').hi('C-F C-H H-F').seg('B-H B-F', GREY, 1.6).right('D A B', 'A H D', 'A C B')

# g2-7: câu 33
R = 3; A = (-6.8, 0); B, C = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); M = mid(A, B); I = mid(A, O); N = mid(A, C)
G = mul(1 / 3, add(add(A, C), M)); Hh = meet(A, O, B, C); K = meet(M, N, A, O); C1 = foot(C, M, N); X = meet(I, G, C, M)
ok('g2-7', *concyc(A, B, O, C), (dist(I, A), dist(I, O)), (dist(A, M) * dist(A, O), dist(A, B) * dist(A, I)), par(M, G, B, C), (angle(I, X, M), 90),
   col(M, G, N), (dist(M, G), 2 / 3 * dist(M, N)), (dist(K, A), dist(K, Hh)), on_seg(K, A, I), (dist(I, K), dist(O, Hh) / 2), (dist(M, K), dist(B, C) / 4),
   (dist(K, G), dist(B, C) / 12), on_seg(G, K, N), (dist(C, C1), dist(A, Hh) / 2), (dist(K, C1), dist(B, C) / 2), (dist(M, C1), 3 * dist(B, C) / 4),
   (sq(dist(Hh, B)), dist(Hh, A) * dist(Hh, O)), (dist(K, G) / dist(I, K), dist(C, C1) / dist(M, C1)), (angle(K, I, G), angle(C1, M, C)), on_seg(X, M, C))
same_side(I, C, M, N)
Fig('g2-7', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); M là trung điểm AB, I là trung điểm AO, G là trọng tâm tam giác ACM.', h=370)\
    .pts(A=A, B=B, C=C, O=O, M=M, I=I, G=G).circ('O', R).seg('A-B A-C A-O C-M').seg('B-C O-B O-C', GREY, 1.6).seg('M-G', GREEN, 2.4).hi('I-G').seg('C-G', GREY, 1.6, True)\
    .tick('A-M M-B').right('O B A', 'A C O')

# g2-8: câu 37 (nửa đường tròn)
R = 3; A, B = (-R, 0), (R, 0); I = (-1.5, 0); K = pol(O, R, 78); u = perp(K, I, K); C = meet(K, u, A, (-R, 1)); D = meet(K, u, B, (R, 1))
E = meet(A, K, C, I); F = meet(B, K, D, I)
ok('g2-8', *concyc(A, C, K, I), *concyc(B, D, K, I), (angle(C, I, D), 90), par(E, F, A, B), (angle(I, C, K), angle(I, A, K)), (angle(I, D, K), angle(I, B, K)),
   *concyc(I, E, K, F), (angle(K, F, E), angle(K, I, E)), (angle(K, I, C), angle(K, A, C)), (angle(K, A, C), angle(K, B, A)),
   on_seg(E, A, K), on_seg(F, B, K), on_seg(E, C, I), on_seg(F, D, I), on_seg(K, C, D), (dist(E, C) * dist(E, I), dist(E, A) * dist(E, K)))
# ý c): khi EC·EI = FD·FI thì KA = KB, tức K là điểm chính giữa nửa đường tròn, và khi đó AI = BD (với mọi I trên AO)
for xi in (-2.2, -1.1, -.4):
    I2, K2 = (xi, 0), (0, R); u2 = perp(K2, I2, K2); C2, D2 = meet(K2, u2, A, (-R, 1)), meet(K2, u2, B, (R, 1)); E2, F2_ = meet(A, K2, C2, I2), meet(B, K2, D2, I2)
    ok('g2-8 c', (dist(E2, C2) * dist(E2, I2), dist(F2_, D2) * dist(F2_, I2)), (dist(A, I2), dist(B, D2)))
f = Fig('g2-8', 'Nửa đường tròn (O) đường kính AB, I trên AO, K trên nửa đường tròn. Đường thẳng qua K vuông góc với KI cắt tiếp tuyến tại A, tại B lần lượt ở C, D; AK cắt CI tại E, BK cắt DI tại F.', h=380)
semi(f, O, R).pts(A=A, B=B, O=O, I=I, K=K, C=C, D=D, E=E, F=F).ln('A', 'C', .6, .5).ln('B', 'D', .6, .5).seg('A-B C-D A-K B-K C-I D-I K-I').hi('E-F').right('C A B', 'A B D', 'I K D')

# g2-9: câu 40
R = 3; A, B = pol(O, R, 205), pol(O, R, 335); P, Q = (0, R), (0, -R); D = meet(P, Q, A, B); C = at(A, B, -.75); I = other(P, C, O, R); K = meet(Q, I, A, B)
ok('g2-9', *concyc(P, D, K, I), (dist(C, I) * dist(C, P), dist(C, K) * dist(C, D)), (2 * angle(C, I, A), 180 - angle(A, I, B)), (angle(A, I, Q), angle(Q, I, B)),
   (dist(D, A), dist(D, B)), (angle(P, D, B), 90), (angle(P, I, Q), 90), on_seg(I, C, P), on_seg(A, C, B), on_seg(K, A, B),
   (dist(C, I) * dist(C, P), dist(C, A) * dist(C, B)), (dist(C, K), dist(C, A) * dist(C, B) / dist(C, D)), (dist(K, A) / dist(K, B), dist(C, A) / dist(C, B)))
for r2 in (3.4, 4.5):  # ý c): đổi đường tròn qua A, B, điểm K không đổi
    yO = math.sqrt(r2 * r2 - sq(dist(A, B) / 2)) + D[1]; O2 = (D[0], yO); P2 = (D[0], yO + r2); Q2 = (D[0], yO - r2); I2 = other(P2, C, O2, r2)
    ok('g2-9 c', (meet(Q2, I2, A, B)[0], K[0]), (meet(Q2, I2, A, B)[1], K[1]))
Fig('g2-9', 'Đường tròn (O), dây AB, C trên tia đối của tia AB. P là điểm chính giữa cung lớn AB, đường kính PQ cắt AB tại D. Tia CP cắt đường tròn tại I, QI cắt AB tại K.', h=370)\
    .pts(A=A, B=B, C=C, P=P, Q=Q, D=D, I=I, K=K, O=O).circ('O', R).seg('C-B C-P P-Q Q-I').seg('I-A I-B', GREY, 1.7).hi('I-K').right('P D B', 'P I Q')

# ============ Nhóm 2: dây vuông góc với đường kính
# g2-10: câu 25
R = 3; A, B = (-R, 0), (R, 0); M = (-1.6, math.sqrt(9 - 2.56)); N = (-1.6, -M[1]); K = meet(B, M, N, A); H = foot(K, A, B); G = (-1.6, 0)
assert dist(A, M) < dist(B, M)
ok('g2-10', *concyc(A, H, K, M), (dist(N, B) * dist(H, K), dist(A, N) * dist(H, B)), (angle(O, M, H), 90), (angle(H, B, K), angle(N, B, A)),
   (angle(H, M, A), angle(H, K, A)), (angle(H, K, A), angle(A, N, M)), (angle(A, N, M), angle(A, M, N)), (angle(A, M, O), angle(G, A, M)),
   (angle(A, M, G) + angle(G, A, M), 90), on_seg(M, B, K), on_seg(A, N, K), on_seg(A, H, B), (angle(H, M, A) + angle(A, M, O), angle(H, M, O)))
Fig('g2-10', 'Đường tròn (O) đường kính AB, dây MN vuông góc với AB, AM nhỏ hơn BM. BM cắt NA tại K, H là chân đường vuông góc kẻ từ K tới AB.', h=380)\
    .pts(A=A, B=B, M=M, N=N, K=K, H=H, O=O).circ('O', R).seg('H-B M-N B-K N-K K-H A-M N-B').seg('O-M', GREY, 1.6).hi('H-M').right('K H B', 'B M A')

def chord_cfg(h, cy, R=3):
    """đường tròn (O; R) đường kính AB nằm ngang; dây MN vuông góc với AB tại (h, 0); C trên tia MN, ngoài đường tròn"""
    A, B = (-R, 0), (R, 0); y = math.sqrt(R * R - h * h); M, N, H = (h, -y), (h, y), (h, 0); C = (h, cy); K = other(A, C, O, R); E = meet(B, K, M, N)
    return A, B, M, N, H, C, K, E
def chord_check(name, A, B, M, N, H, C, K, E, F):
    J = mid(A, K)
    ok(name, *concyc(A, H, E, K), (dist(C, H) * dist(C, E), dist(C, M) * dist(C, N)), (dist(K, N), dist(K, F)), (dot(sub(F, N), sub(C, A)), 0), col(A, mid(N, F), C),
       (dist(C, H) * dist(C, E), dist(C, K) * dist(C, A)), (dist(C, M) * dist(C, N), sq(dist(C, O)) - 9), (dist(C, K) * dist(C, A), sq(dist(C, O)) - 9),
       on_seg(K, A, C), on_seg(N, M, C), on_seg(E, M, N), on_seg(K, M, F), (angle(F, K, A), angle(N, K, A)), (angle(N, K, A) + angle(N, M, A), 180), (angle(M, K, A), angle(M, N, A)), (angle(F, K, A) + angle(M, K, A), 180),
       (angle(N, M, A), angle(M, N, A)), (angle(C, K, E), 90), on_seg(J, A, C))
    opp_side(N, F, A, C)

# g2-11: câu 23
A, B, M, N, H, C, K, E = chord_cfg(1.2, 4.3); F = meet(N, perp(N, A, C), M, K)
chord_check('g2-11', A, B, M, N, H, C, K, E, F)
Fig('g2-11', 'Đường tròn (O) đường kính AB vuông góc với dây MN tại H nằm giữa O và B. C trên tia MN, ngoài đường tròn; AC cắt đường tròn tại K, BK cắt MN tại E. Đường thẳng qua N vuông góc với AC cắt MK tại F.', h=400)\
    .pts(A=A, B=B, M=M, N=N, H=H, C=C, K=K, E=E, O=O, F=F).circ('O', R).seg('A-B M-C A-C B-K M-K').hi('N-F').seg('K-N', GREY, 1.6).right('A H E', 'A K B')

# g2-12: câu 23.1 (đổi tên: AB vuông góc CD tại K, E trên tia CD, AE cắt đường tròn tại F, CD cắt BF tại H; G trên tia CF)
A, B, Cc, Dd, Kk, Ee, Ff, Hh = chord_cfg(.9, 4.6); Gg = meet(Dd, perp(Dd, A, Ee), Cc, Ff)
chord_check('g2-12', A, B, Cc, Dd, Kk, Ee, Ff, Hh, Gg)
ok('g2-12 EDG', (dist(Ee, Dd), dist(Ee, Gg)))
Fig('g2-12', 'Đường tròn (O) đường kính AB vuông góc với dây CD tại K nằm giữa O và B. E trên tia CD, ngoài đường tròn; AE cắt đường tròn tại F, BF cắt CD tại H. Đường thẳng qua D vuông góc với AE cắt tia CF tại G.', h=400)\
    .pts(A=A, B=B, C=Cc, D=Dd, K=Kk, E=Ee, F=Ff, H=Hh, O=O, G=Gg).circ('O', R).seg('A-B C-E A-E B-F C-F').seg('D-G', GREY, 1.8).hi('E-D E-G').right('A K H', 'A F B')

# g2-13: câu 26 (vẽ đúng trường hợp KE = KC của ý c)
h = 1.2; A, B = (-R, 0), (R, 0); y = math.sqrt(R * R - h * h); M, N, H = (h, -y), (h, y), (h, 0); C = meet(A, (0, R), M, N); K = other(A, C, O, R); E = meet(B, K, M, N); F = meet(N, perp(N, A, C), M, K)
chord_check('g2-13', A, B, M, N, H, C, K, E, F)
P = foot(K, M, N)
ok('g2-13 c', (dist(K, E), dist(K, C)), (angle(K, C, E), 45), (angle(O, A, K), 45), (angle(A, O, K), 90), par(O, K, M, N), (sq(dist(K, M)) + sq(dist(K, N)), 4 * R * R),
   (dist(P, H), R), (dist(K, P), dist(O, H)), (sq(dist(P, M)) + sq(dist(P, N)), 2 * R * R + 2 * sq(dist(H, M))))
Fig('g2-13', 'Đường tròn (O; R) đường kính AB vuông góc với dây MN tại H nằm giữa O và B. C trên tia MN, ngoài đường tròn; AC cắt đường tròn tại K, BK cắt MN tại E, và KE bằng KC. Đường thẳng qua N vuông góc với AC cắt tia MK tại F.', h=400)\
    .pts(A=A, B=B, M=M, N=N, H=H, C=C, K=K, E=E, O=O, F=F).circ('O', R).seg('A-B M-C A-C B-K M-K').seg('N-F', GREY, 1.8).hi('K-N K-F').seg('O-K', BLUE, 2).tick('K-E K-C').right('A H E', 'A K B')

# ============ Nhóm 3: tam giác, đường cao, đường kính
# g2-14: câu 34
A, B, C = (0, 0), (6, 0), (0, 4); H = foot(A, B, C); M = (4, 0); K = meet(M, (4, 1), B, C); I = foot(K, A, C); E = meet(K, perp(K, B, C), A, B)
ok('g2-14', *concyc(A, I, H, K), (sq(dist(M, K)), dist(M, E) * dist(M, B)), (dist(C, H) * dist(C, B), dist(C, K) * dist(H, A)), (1 / sq(dist(A, C)), 1 / sq(dist(B, C)) + 1 / sq(dist(K, C))),
   (dist(I, K), dist(A, C)), (angle(I, K, C), angle(H, A, C)), (dist(C, K) * dist(H, A), sq(dist(A, C))), (dist(C, H) * dist(C, B), sq(dist(A, C))), on_seg(M, E, B), on_seg(K, B, C))
Fig('g2-14', 'Tam giác ABC vuông tại A, AB lớn hơn AC, đường cao AH. M trên AB với AM bằng AC, MK song song với AC (K trên BC), KI vuông góc với AC tại I, đường vuông góc với BC tại K cắt AB tại E.', h=330, pad=40)\
    .pts(A=A, B=B, C=C, H=H, M=M, K=K, I=I, E=E).seg('A-B B-C C-A A-H').seg('M-K K-I', GREEN, 2.4).seg('K-E', GREY, 1.8).right('B A C', 'A H B', 'K I A', 'E K B').tick('A-M A-C')

# g2-15: câu 24
A, B, C = pol(O, 5, 108), pol(O, 5, 208), pol(O, 5, 332); M, N = foot(B, A, C), foot(C, A, B); H = meet(B, M, C, N); D = foot(A, B, C); P = other(A, D, O, 5); I = mid(A, H); F = meet(I, M, A, B); Km = mid(B, C)
L = mid(N, B)
ok('g2-15', *concyc(A, M, H, N), (angle(M, B, C), angle(C, B, P)), (sq(dist(F, M)), dist(F, N) * dist(F, B)), (angle(C, B, P), angle(C, A, P)),
   (angle(I, M, Km), 90), (dist(Km, M), dist(Km, N)), (sq(dist(F, M)), sq(dist(F, Km)) - sq(dist(Km, M))), (dist(F, N) * dist(F, B), sq(dist(F, L)) - sq(dist(L, N))),
   on_seg(N, F, B), on_seg(M, A, C), on_seg(D, B, C))
Fig('g2-15', 'Tam giác nhọn ABC nội tiếp đường tròn (O; R), hai đường cao BM, CN cắt nhau tại H; AH cắt BC tại D và cắt đường tròn tại P. I là trung điểm AH, IM cắt đường thẳng AB tại F.', h=400)\
    .pts(A=A, B=B, C=C, O=O, M=M, N=N, H=H, D=D, P=P, I=I, F=F).circ('O', 5).seg('A-B B-C C-A A-P').seg('B-M C-N B-P', GREY, 1.8).seg('F-B', INK, 2.2).hi('F-M').right('B M C', 'C N B', 'A D C')

# g2-16: câu 27
B, C = (-4, 0), (4, 0); A = (-1.2, 5.6); E, D = other(B, A, O, 4), other(C, A, O, 4); H = meet(C, E, B, D); F = foot(A, B, C); K = other(E, F, O, 4)
ok('g2-16', col(A, H, F), (angle(B, E, C), 90), (angle(B, D, C), 90), *concyc(B, E, H, F), par(D, K, A, F), (angle(E, K, D), angle(E, B, D)), (angle(E, B, H), angle(E, F, H)),
   on_seg(F, E, K), on_seg(E, A, B), on_seg(D, A, C), on_seg(H, A, F))
same_side(D, A, E, K)
Fig('g2-16', 'Tam giác ABC, đường tròn (O) đường kính BC cắt AB, AC tại E, D; CE cắt BD tại H; AH cắt BC tại F; EF cắt đường tròn tại K.', h=380)\
    .pts(A=A, B=B, C=C, O=O, E=E, D=D, H=H, F=F, K=K).circ('O', 4).seg('A-B B-C C-A B-D C-E A-F E-K').hi('D-K').right('A F C', 'B E C', 'C D B')

# g2-17: câu 31
A, B, C = (0, 0), (0, 5.4), (5, 0); M = (2.1, 0); Z = mid(M, C); r = dist(Z, C); E = other(C, B, Z, r); D = other(M, B, Z, r); Nn = other(D, A, Z, r)
K = meet(M, D, C, Nn); H = meet(M, Nn, C, D)
assert dist(A, B) > dist(A, C)
ok('g2-17', *concyc(A, B, C, D), (angle(A, B, D), angle(M, E, D)), par(K, H, Nn, E), (angle(A, B, D), angle(A, C, D)), (angle(M, C, D), angle(M, E, D)),
   (angle(M, Nn, C), 90), (angle(M, D, C), 90), par(H, K, A, B), (angle(Nn, E, C), angle(Nn, D, C)), (angle(A, D, C) + angle(A, B, C), 180), (angle(Nn, D, C), angle(A, B, C)), par(Nn, E, A, B), on_seg(D, A, Nn),
   on_seg(M, B, D), on_seg(E, B, C))
same_side(Nn, A, B, C)
Fig('g2-17', 'Tam giác ABC vuông tại A, M trên cạnh AC; đường tròn đường kính MC cắt BC tại E, cắt BM tại D. AD cắt đường tròn tại N; MD cắt CN tại K, MN cắt CD tại H.', h=400)\
    .pts(A=A, B=B, C=C, M=M, E=E, D=D, N=Nn, K=K, H=H).circ(Z, r).seg('A-B B-C C-A B-D A-D C-D C-K M-H').hi('K-H N-E').right('B A C', 'M D C', 'M N C')

# g2-18: câu 32
A, B, C = pol(O, 5, 100), pol(O, 5, 205), pol(O, 5, 335); H = foot(A, B, C); P, Q = foot(H, A, B), foot(H, A, C); E = mul(-1, A); I = meet(A, E, P, Q)
K = [p for p in cut(P, Q, O, 5) if dot(sub(p, P), sub(Q, P)) > 0][0]
assert dist(A, B) < dist(A, C)
ok('g2-18', *concyc(A, P, H, Q), (dist(A, P) * dist(A, B), dist(A, Q) * dist(A, C)), (angle(A, Q, I), angle(A, E, C)), (dist(A, H), dist(A, K)),
   (angle(A, Q, P), angle(A, B, C)), (angle(A, E, C), angle(A, B, C)), (angle(A, I, Q), 90), (sq(dist(A, K)), dist(A, I) * dist(A, E)), (dist(A, I) * dist(A, E), dist(A, Q) * dist(A, C)),
   (sq(dist(A, H)), dist(A, Q) * dist(A, C)), on_seg(Q, P, K))
ray(I, Q, P)
Fig('g2-18', 'Tam giác nhọn ABC nội tiếp đường tròn (O; R), AB nhỏ hơn AC, AH vuông góc với BC; HP, HQ vuông góc với AB, AC. Đường kính AE cắt PQ tại I, tia PQ cắt đường tròn tại K.', h=400)\
    .pts(A=A, B=B, C=C, O=O, H=H, P=P, Q=Q, E=E, I=I, K=K).circ('O', 5).seg('A-B B-C C-A A-H A-E P-K').seg('H-P H-Q E-C', GREY, 1.8).hi('A-K').right('A H C', 'H P A', 'H Q C')

# g2-19: câu 36
A, B, C = pol(O, 5, 115), pol(O, 5, 230), pol(O, 5, 325); D = mul(-1, A); E = foot(B, A, D); F = meet(B, E, A, C); H = foot(B, A, C); M = mid(B, C)
ok('g2-19', *concyc(C, D, E, F), (angle(M, H, C) + angle(B, A, D), 90), (dist(H, C) / dist(H, F) + 1, dist(B, C) / dist(H, E)),
   (angle(D, C, A), 90), (angle(M, H, C), angle(A, C, B)), (angle(B, A, D), 90 - angle(A, C, B)), col(H, E, M), (angle(E, H, C), angle(A, C, B)),
   on_seg(F, H, C), on_seg(E, B, F), on_seg(E, H, M), on_seg(E, A, D))
T = meet(F, add(F, sub(C, B)), H, M); x, m = dist(T, F), dist(M, C)
ok('g2-19 T', (dist(T, H), x), on_seg(T, H, M), on_seg(E, T, M), (dist(H, C) / dist(H, F), m / x), (dist(H, E), 2 * x * m / (x + m)), (angle(A, H, E) + angle(A, B, E), 180), (angle(A, B, E), angle(A, C, B)))
same_side(E, M, A, C)
Fig('g2-19', 'Tam giác nhọn ABC nội tiếp đường tròn (O), đường kính AD. Đường thẳng qua B vuông góc với AD tại E cắt AC tại F; H là hình chiếu của B trên AC, M là trung điểm BC.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, M=M).circ('O', 5).seg('A-B B-C C-A A-D C-D').seg('B-F B-H', GREY, 1.8).seg('H-M', GREEN, 2.4).seg('E-F', INK, 2.2).right('B E D', 'B H C', 'A C D').tick('B-M M-C')

# g2-20: câu 30
A, B, C = pol(O, 5, 115), pol(O, 5, 210), pol(O, 5, 335); D = mul(-1, A); K = meet(D, perp(D, O, D), B, C); M = meet(K, O, A, B); N = meet(K, O, A, C); H = mid(B, C)
Q = meet(C, add(C, sub(O, K)), A, D); P = meet(C, Q, A, B); S = meet(A, D, B, C)
assert dist(A, B) < dist(A, C)
ok('g2-20', *concyc(O, H, D, K), (sq(dist(K, D)), dist(K, B) * dist(K, C)), (dist(O, M), dist(O, N)), (sq(dist(K, D)), sq(dist(K, O)) - 25),
   (angle(Q, C, B), angle(O, K, B)), (angle(O, K, H), angle(O, D, H)), (angle(Q, C, H), angle(Q, D, H)), on_seg(S, H, C), on_seg(S, Q, D), on_seg(Q, A, D),
   (dist(S, Q) * dist(S, D), dist(S, H) * dist(S, C)), (angle(C, H, Q), angle(Q, D, C)), (angle(Q, D, C), angle(A, B, C)), par(H, Q, A, B), (dist(Q, P), dist(Q, C)),
   on_seg(C, B, K), on_seg(M, A, B), on_seg(N, A, C), on_seg(P, A, B))
same_side(Q, O, B, C); same_side(K, D, O, H)
Fig('g2-20', 'Tam giác nhọn ABC nội tiếp đường tròn (O), AB nhỏ hơn AC, đường kính AD. Tiếp tuyến tại D cắt BC tại K; tia KO cắt AB tại M, cắt AC tại N; H là trung điểm BC.', h=380)\
    .pts(A=A, B=B, C=C, O=O, D=D, K=K, M=M, N=N, H=H).circ('O', 5).seg('A-B B-K C-A A-D D-K').seg('K-M', GREY, 1.8).seg('O-H', GREY, 1.6).hi('O-M O-N').tick('O-M O-N').right('O D K', 'O H K')

# g2-21: câu 28
A, B, C = pol(O, 5, 130), pol(O, 5, 210), pol(O, 5, 330); P = pol(O, 5, 270); Q = (0, 5); D = meet(A, P, B, C); M = at(A, D, .62); E, F = foot(M, A, B), foot(M, A, C)
K = meet(A, D, E, F); I = meet(P, Q, B, C); H = foot(I, E, F)
ok('g2-21', *concyc(A, E, M, F), (angle(M, A, F), angle(M, F, E)), par(E, F, A, Q), (dist(A, K) * dist(P, I), dist(Q, I) * dist(K, M)), col(M, H, Q),
   (angle(B, A, P), angle(P, A, C)), (angle(P, A, Q), 90), (angle(A, K, E), 90), (dist(I, B), dist(I, C)), (angle(B, Q, P), angle(B, A, P)),
   (dist(A, E) / dist(E, M), dist(Q, B) / dist(B, P)), (dist(A, K) / dist(K, M), sq(dist(A, E) / dist(E, M))), (dist(Q, I) / dist(P, I), sq(dist(Q, B) / dist(B, P))),
   on_seg(K, A, M), on_seg(I, Q, P), on_seg(M, A, D), (dist(Q, H) / dist(Q, M), dist(A, K) / dist(A, M)), par(I, H, A, P), on_seg(H, Q, M))
same_side(Q, A, B, P)
Fig('g2-21', 'Tam giác nhọn ABC nội tiếp đường tròn (O), phân giác AD cắt đường tròn tại P, PO cắt đường tròn tại Q. M trên AD; E, F là hình chiếu của M trên AB, AC; AD cắt EF tại K; PQ cắt BC tại I, IH vuông góc với EF tại H.', h=420)\
    .pts(A=A, B=B, C=C, O=O, P=P, Q=Q, D=D, M=M, E=E, F=F, K=K, I=I, H=H).circ('O', 5).seg('A-B B-C C-A A-P P-Q').seg('M-E M-F', GREY, 1.7).seg('E-F', INK, 2.2).seg('I-H', GREY, 1.8)\
    .hi('M-Q').seg('A-Q', BLUE, 2).right('M E A', 'M F C', 'I H F', 'P I C')
