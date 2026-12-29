"""Hình của trang hv10-tong-hop-1 (Bài tổng hợp, phần 1: mục 9, câu 1–20 của tài liệu gốc). Tiền tố g1-."""
from hv10_base import *

def on_seg(p, a, b): return (dist(a, p) + dist(p, b), dist(a, b))
def side(p, a, b): return (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0])
def same_side(p, q, a, b): assert side(p, a, b) * side(q, a, b) > 0, 'khác phía'
def opp_side(p, q, a, b): assert side(p, a, b) * side(q, a, b) < 0, 'cùng phía'
def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), p thuộc đường tròn"""
    a, b = cut(p, q, c, r); return b if dist(a, p) < 1e-6 else a
def perp_ang(a, b, c, d):
    """góc giữa hai đường thẳng ab và cd (độ)"""
    u, v = sub(b, a), sub(d, c); return math.degrees(math.atan2(abs(u[0]*v[1]-u[1]*v[0]), abs(dot(u, v))))
def par(a, b, c, d): return (perp_ang(a, b, c, d), 0)
def ray(p, a, b):
    """p nằm trên tia ab"""
    assert dot(sub(p, a), sub(b, a)) > 0, 'không cùng tia'
def tan2(p, r=None):
    c1, c2 = tangents(p, O, r or R); return (c1, c2) if c1[1] > c2[1] else (c2, c1)
sq = lambda x: x * x
def semi(f, c, r, a0=0, a1=180, color=INK, w=2):
    """cung tròn tâm c bán kính r từ góc a0 tới a1 (độ), vẽ bằng nhiều đoạn ngắn"""
    n = 72; pts = [pol(c, r, a0 + (a1 - a0) * j / n) for j in range(n + 1)]
    for p, q in zip(pts, pts[1:]): f.items.append(('seg', p, q, color, w, False))
    f.ext += [pts[0], pts[-1], pol(c, r, (a0 + a1) / 2)]
    return f

# ============ VD1 (g1-1): câu 1. Dây BD song song OA, AD cắt (O) tại E; K = BE ∩ OA là trung điểm AH
R = 3; A = (-7, 0); B, C = tan2(A); D = (-B[0], B[1]); E = cut(A, D, O, R)[0]; H = mid(B, C); K = meet(B, E, O, A)
ok('g1-1', *concyc(A, B, O, C), (sq(dist(A, B)), dist(A, D) * dist(A, E)), on_seg(E, A, D), (dist(D, C), 2 * R), on_seg(O, D, C),
   (angle(K, A, E), angle(A, D, B)), (angle(A, B, E), angle(A, D, B)), (sq(dist(K, A)), dist(K, E) * dist(K, B)),
   (dist(A, H) * dist(A, O), dist(A, E) * dist(A, D)), (angle(A, H, E), angle(A, D, O)), (angle(E, D, C), angle(E, B, C)),
   (angle(K, H, E), angle(K, B, H)), (sq(dist(K, H)), dist(K, E) * dist(K, B)), (dist(K, A), dist(K, H)), on_seg(K, A, H), on_seg(E, K, B))
same_side(B, D, E, C); opp_side(A, D, B, H)
Fig('g1-1', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); dây BD song song với OA, AD cắt đường tròn tại E. OA cắt BC tại H và cắt BE tại K.', h=330)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, H=H, K=K).circ('O', R).seg('A-B A-C A-O B-C B-D A-D B-K').seg('D-C', GREY, 1.6, True)\
    .hi('K-A K-H').tick('A-K K-H').right('O B A', 'A C O', 'B H O')

# ============ VD2 (g1-2): câu 5. AB là đường kính, H trung điểm BC, tiếp tuyến tại B cắt OH tại D
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 122); H = mid(B, C); D = meet(O, H, B, (R, 1)); E = other(A, D, O, R); M = mid(A, E)
I = mid(D, H); F = other(B, I, O, R)
assert dist(A, C) < dist(B, C)
ok('g1-2', (dist(D, H) * dist(D, O), sq(dist(D, B))), (angle(D, C, O), 90), *concyc(D, B, M, C), (angle(O, M, D), 90),
   (angle(D, B, H), angle(B, A, C)), (dist(D, H) / dist(B, C), dist(H, B) / dist(C, A)), (dist(I, H) / dist(H, B), dist(H, C) / dist(C, A)),
   (angle(H, B, I), angle(C, A, H)), (angle(A, F, B), 90), col(A, H, F), on_seg(H, A, F), on_seg(H, B, C))
Fig('g1-2', 'Đường tròn (O) đường kính AB, H là trung điểm BC, tiếp tuyến tại B cắt OH tại D. AD cắt đường tròn tại E, M là trung điểm AE; I là trung điểm DH, BI cắt đường tròn tại F.', h=380)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, M=M, I=I, F=F).circ('O', R).seg('A-B A-C B-C B-D D-C A-D O-D').seg('O-M O-C', GREY, 1.6).seg('B-F', BLUE, 2)\
    .hi('A-F').right('A C B', 'O B D', 'O H B', 'A F B').tick('D-I I-H')

# ============ BT (g1-3): câu 16. I trên đoạn BE, đường qua I vuông góc OI cắt tia AB, AC tại D, F
R = 3; A = (-6.5, 0); B, C = tan2(A); E = mid(B, C); I = at(B, E, .42); Ip = perp(I, O, I); D = meet(I, Ip, A, B); F = meet(I, Ip, A, C)
ok('g1-3', *concyc(A, B, O, C), (angle(B, E, O), 90), (angle(B, A, E), angle(O, B, E)), (dist(B, A) * dist(B, E), dist(A, E) * dist(B, O)),
   *concyc(O, I, B, D), *concyc(O, I, C, F), (angle(O, D, I), angle(O, B, I)), (angle(O, F, I), angle(O, C, I)), (dist(O, D), dist(O, F)), (dist(I, D), dist(I, F)))
ray(D, A, B); ray(F, A, C); same_side(D, B, O, I); same_side(F, C, O, I)
Fig('g1-3', 'Hai tiếp tuyến AB, AC của đường tròn (O), OA cắt BC tại E. Điểm I trên đoạn BE; đường thẳng qua I vuông góc với OI cắt tia AB tại D và tia AC tại F.', h=330)\
    .pts(A=A, B=B, C=C, O=O, E=E, I=I, D=D, F=F).circ('O', R).seg('A-B A-C A-O B-C').ln('A', 'D', 0, .4).seg('O-I O-D O-F O-B O-C', GREY, 1.6).hi('D-F')\
    .right('O B A', 'A C O', 'O I D', 'B E O').tick('D-I I-F')

# ============ BT (g1-4): câu 17. I trung điểm BE, đường qua I vuông góc OI cắt tia AC tại F: F là trung điểm AC
R = 3; A = (0, -6.4); B, C = tangents(A, O, R); B, C = (B, C) if B[0] < 0 else (C, B); E = mid(B, C); I = mid(B, E); Ip = perp(I, O, I)
F = meet(I, Ip, A, C); D = meet(I, Ip, A, B)
ok('g1-4', *concyc(B, O, C, A), (dist(B, A) / dist(C, O), dist(A, E) / dist(B, E)), (angle(O, D, I), angle(O, B, I)), (angle(O, F, I), angle(O, C, I)),
   (dist(I, D), dist(I, F)), par(E, F, A, B), (dist(A, F), dist(F, C)))
ray(F, A, C); same_side(D, B, O, I); same_side(F, C, O, I)
Fig('g1-4', 'Dây BC của đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại A, OA cắt BC tại E. I là trung điểm BE; đường thẳng qua I vuông góc với OI cắt tia AC tại F và cắt AB tại D.', h=360)\
    .pts(A=A, B=B, C=C, O=O, E=E, I=I, F=F, D=D).circ('O', R).seg('A-B A-C A-O B-C D-F').seg('O-I O-D O-F O-B O-C', GREY, 1.6).aux('E-F E-D')\
    .right('O B A', 'A C O', 'O I F').tick('A-F F-C', 2)

# ============ BT (g1-5): câu 14. Đường kính BM, AM cắt (O) tại N, E = MA ∩ BC, I = AO ∩ BN: EI // BM
R = 3; A = (-7, 0); B, C = tan2(A); H = mid(B, C); M = mul(-1, B); N = other(M, A, O, R); E = meet(M, A, B, C); I = meet(A, O, B, N)
ok('g1-5', *concyc(A, B, O, C), (angle(B, N, M), 90), (dist(A, N) * dist(A, M), sq(dist(A, B))), (dist(A, H) * dist(A, O), sq(dist(A, B))),
   (perp_ang(E, I, A, B), 90), par(E, I, B, M), on_seg(N, A, M))
Fig('g1-5', 'Hai tiếp tuyến AB, AC của đường tròn (O), BC cắt OA tại H, BM là đường kính. AM cắt đường tròn tại N, cắt BC tại E; BN cắt AO tại I.', h=330)\
    .pts(A=A, B=B, C=C, O=O, H=H, M=M, N=N, E=E, I=I).circ('O', R).seg('A-B A-C A-O B-C A-M B-M B-N').hi('E-I').right('O B A', 'B N M', 'B H O')

# ============ BT (g1-6): câu 2. Đường kính BE, ME cắt (O) tại F, AF cắt MO tại N: N là trung điểm HM
R = 3; M = (-6.2, 0); A, B = tan2(M); E = mul(-1, B); F = other(E, M, O, R); N = meet(A, F, M, O); H = mid(A, B)
ok('g1-6', *concyc(M, A, O, B), par(M, O, A, E), (angle(B, A, E), 90), (angle(B, F, E), 90), (sq(dist(M, A)), dist(M, F) * dist(M, E)),
   (angle(M, A, F), angle(M, E, A)), (angle(N, M, F), angle(F, E, A)), (sq(dist(N, M)), dist(N, F) * dist(N, A)),
   (dist(M, F) * dist(M, E), dist(M, H) * dist(M, O)), (angle(M, H, F), angle(M, E, O)), (angle(F, E, B), angle(F, A, B)),
   (sq(dist(N, H)), dist(N, F) * dist(N, A)), (dist(N, H), dist(N, M)), on_seg(F, M, E), on_seg(N, H, M), on_seg(F, N, A))
same_side(A, E, F, B)
Fig('g1-6', 'Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O), BE là đường kính. ME cắt đường tròn tại F, AF cắt MO tại N, AB cắt MO tại H.', h=330)\
    .pts(M=M, A=A, B=B, O=O, E=E, F=F, N=N, H=H).circ('O', R).seg('M-A M-B M-O A-B B-E M-E A-E A-N').seg('B-F', GREY, 1.6)\
    .right('O A M', 'M B O', 'B H O').tick('M-N N-H')

# ============ BT (g1-7): câu 4. Qua A kẻ đường song song MO cắt (O) tại E; ME cắt (O) tại F; AF cắt MO tại N
R = 3; M = (6.4, 0); B, A = tan2(M); E = (-A[0], A[1]); F = other(E, M, O, R); N = meet(A, F, M, O); H = mid(A, B)
ok('g1-7', *concyc(M, A, O, B), (dist(E, B), 2 * R), (angle(B, F, E), 90), (sq(dist(M, B)), dist(M, F) * dist(M, E)), (sq(dist(M, A)), dist(M, F) * dist(M, E)),
   (angle(M, A, F), angle(M, E, A)), (angle(N, M, F), angle(A, E, F)), (sq(dist(N, M)), dist(N, F) * dist(N, A)),
   (dist(M, H) * dist(M, O), dist(M, F) * dist(M, E)), (angle(N, H, F), angle(M, E, O)), (angle(M, E, O), angle(F, A, B)), (dist(N, M), dist(N, H)),
   (dist(H, B) / dist(M, B), R / dist(M, O)), (dist(H, F) / dist(M, F), R / dist(M, O)),
   (sq(dist(H, B)) / sq(dist(H, F)) - dist(E, F) / dist(M, F), 1), on_seg(F, M, E), on_seg(N, H, M), on_seg(F, N, A))
same_side(E, A, F, B)
Fig('g1-7', 'Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O). Qua A kẻ đường thẳng song song với MO cắt đường tròn tại E; ME cắt đường tròn tại F, AF cắt MO tại N, AB cắt MO tại H.', h=330)\
    .pts(M=M, A=A, B=B, O=O, E=E, F=F, N=N, H=H).circ('O', R).seg('M-A M-B M-O A-B A-E M-E A-N').seg('B-E H-F B-F', GREY, 1.6)\
    .right('O A M', 'M B O', 'B H O').tick('M-N N-H')

# ============ BT (g1-8): câu 3. Như câu 1; đường qua E vuông góc BC tại M cắt AB tại N: E là trung điểm MN
R = 3; A = (5.2, 0); B, C = tan2(A); D = (-B[0], B[1]); E = cut(A, D, O, R)[0]; H = mid(B, C); K = meet(B, E, O, A)
M = foot(E, B, C); N = meet(E, M, A, B)
ok('g1-8', *concyc(A, B, O, C), (sq(dist(A, B)), dist(A, D) * dist(A, E)), (dist(K, A), dist(K, H)), (angle(K, A, E), angle(K, B, A)), (angle(K, H, E), angle(K, B, H)),
   (dist(N, E) / dist(A, K), dist(B, E) / dist(B, K)), (dist(E, M) / dist(K, H), dist(B, E) / dist(B, K)), (dist(E, M), dist(E, N)),
   on_seg(E, K, B), on_seg(N, B, A), on_seg(M, B, H))
Fig('g1-8', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); dây BD song song với OA, AD cắt đường tròn tại E. Đường thẳng qua E vuông góc với BC tại M cắt AB tại N.', h=330)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, M=M, N=N, H=H, K=K).circ('O', R).seg('A-B A-C A-O B-C B-D A-D').seg('B-K', GREY, 1.6).hi('N-M')\
    .tick('N-E E-M').right('O B A', 'A C O', 'E M B')

# ============ BT (g1-9): câu 8. Cát tuyến ADE, I trung điểm DE; P trung điểm HN, đường qua H vuông góc BP cắt tia BM tại S
R = 3; A = (-6.6, 0); B, C = tan2(A); D, E = cut(A, pol(A, 1, -9), O, R); I = mid(D, E); H = mid(B, C); K = meet(B, C, A, E)
M, N = (-R, 0), (R, 0); P = mid(H, N); S = meet(H, perp(H, B, P), B, M); M2 = sub(mul(2, M), H)
ok('g1-9', *concyc(A, I, B, O), (dist(A, H) * dist(A, O), sq(dist(A, B))), (dist(A, K) * dist(A, I), sq(dist(A, B))),
   (sq(dist(B, H)), dist(H, M) * dist(H, N)), (dist(H, P) / dist(H, B), dist(H, B) / dist(H, M2)), (angle(P, B, M2), 90), par(H, S, B, M2),
   (dist(M, B), dist(M, S)), on_seg(M, B, S), on_seg(H, M, N), on_seg(K, A, I))
same_side(O, B, A, E)
Fig('g1-9', 'Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến ADE tới đường tròn (O); I là trung điểm DE, BC cắt OA tại H, cắt AE tại K. Tia AO cắt đường tròn tại M, N; P là trung điểm HN, đường thẳng qua H vuông góc với BP cắt tia BM tại S.', h=360)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, I=I, H=H, K=K, M=M, N=N, P=P, S=S).circ('O', R).seg('A-B A-C A-N B-C A-E').seg('O-I', GREY, 1.6)\
    .seg('B-P B-S', BLUE, 2).hi('H-S').right('O B A', 'O I A', 'B H N').tick('B-M M-S')

# ============ BT (g1-10): câu 9. Đường kính AC, MC cắt AB tại K, cắt (O) tại D; I = MO ∩ BD; L = IK ∩ HC thuộc MB
R = 3; M = (-8, 0); A, B = tan2(M); C = mul(-1, A); D = other(C, M, O, R); K = meet(M, C, A, B); I = meet(M, O, B, D); H = mid(A, B)
L = meet(I, K, H, C); J = mid(B, C)
ok('g1-10', *concyc(M, A, O, B), (angle(A, B, C), 90), par(M, O, B, C), (sq(dist(M, A)), dist(M, D) * dist(M, C)),
   (angle(M, B, D), angle(M, C, B)), (angle(I, M, D), angle(D, C, B)), (sq(dist(I, M)), dist(I, D) * dist(I, B)),
   (dist(M, H) * dist(M, O), dist(M, D) * dist(M, C)), (angle(M, H, D), angle(M, C, O)), (angle(D, B, A), angle(D, C, A)), (dist(I, H), dist(I, M)),
   col(I, K, J), col(L, I, J), col(M, B, L), on_seg(D, M, C), on_seg(D, B, I), on_seg(I, H, M), on_seg(K, M, C), on_seg(B, M, L))
same_side(B, C, D, A)
Fig('g1-10', 'Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O), AC là đường kính. MC cắt AB tại K và cắt đường tròn tại D; MO cắt BD tại I, cắt AB tại H; IK cắt HC tại L.', h=340)\
    .pts(M=M, A=A, B=B, O=O, C=C, D=D, K=K, I=I, H=H, L=L).circ('O', R).seg('M-A M-B M-O A-B A-C M-C B-C B-I').seg('H-L', GREY, 1.6).seg('I-L', BLUE, 2)\
    .hi('M-L').right('O A M', 'M B O', 'A H O').tick('M-I I-H')

# ============ BT (g1-11): câu 12. Đường kính BC, PB = BO = 2 cm
R = 2; B, C = (-2, 0), (2, 0); P = (-4, 0); A = tan2(P)[0]; D = meet(O, (0, 1), A, C)
assert dist(A, B) < dist(A, C)
ok('g1-11', *concyc(A, B, O, D), (angle(B, A, C), 90), (dist(P, A), 2 * math.sqrt(3)), (dist(A, B), 2), (angle(A, O, B), 60), (angle(A, P, C), 30),
   (sq(dist(P, A)), dist(P, B) * dist(P, C)), (dist(P, B) / dist(P, C), sq(dist(A, B)) / sq(dist(A, C))), (angle(P, A, B), angle(P, C, A)), on_seg(D, A, C))
Fig('g1-11', 'Tam giác ABC nội tiếp đường tròn (O) đường kính BC; đường thẳng qua O vuông góc với BC cắt AC tại D. Tiếp tuyến tại A cắt đường thẳng BC tại P, với PB = BO = 2 cm.', h=300)\
    .pts(A=A, B=B, C=C, O=O, D=D, P=P).circ('O', R).seg('P-C A-B A-C P-A O-D').seg('O-A B-D', GREY, 1.6).right('B O D', 'P A O')\
    .num('P-B', '2', 1).num('B-O', '2', 1).ang('A P C', 1, '30°', r=40)

# ============ BT (g1-12): câu 18. Nửa đường tròn đường kính BC, A trên tia đối tia CB, tiếp tuyến AF cắt Bx tại D
R = 3; B, C = (-R, 0), (R, 0); A = (7.2, 0); F = tan2(A)[0]; D = meet(A, F, B, (-R, 1)); H = meet(B, F, D, O); K = other(C, D, O, R)
M = meet(O, (0, 1), A, D)
ok('g1-12', *concyc(O, B, D, F), (sq(dist(D, B)), dist(D, H) * dist(D, O)), (angle(B, K, C), 90), (sq(dist(D, B)), dist(D, K) * dist(D, C)),
   (dist(D, H) * dist(D, O), dist(D, K) * dist(D, C)), (angle(M, O, D), angle(O, D, B)), (angle(O, D, B), angle(O, D, M)), (dist(M, O), dist(M, D)),
   (dist(A, M) / dist(A, D), dist(M, O) / dist(B, D)), (dist(B, D) / dist(D, M) - dist(D, M) / dist(A, M), 1), on_seg(M, A, D), on_seg(K, D, C), on_seg(F, A, D))
assert K[1] > 0
semi(Fig('g1-12', 'Nửa đường tròn (O) đường kính BC, A trên tia đối của tia CB. Tiếp tuyến AF cắt tiếp tuyến Bx tại D; BF cắt DO tại H, DC cắt nửa đường tròn tại K; đường thẳng qua O vuông góc với BC cắt AD tại M.', h=300)\
    .pts(A=A, B=B, C=C, O=O, F=F, D=D, H=H, K=K, M=M), O, R).seg('B-A A-D B-D D-O D-C B-F').ln('B', 'D', 0, .5).seg('O-M', BLUE, 2).seg('O-F B-K', GREY, 1.6)\
    .right('O B D', 'D F O', 'B K C').tick('M-O M-D').text((-R - .35, D[1] + .45), 'x')

# ============ BT (g1-13): câu 19. Đường kính AB, D trên tia đối tia AB, tiếp tuyến DC cắt tiếp tuyến tại B ở E
R = 3; A, B = (-R, 0), (R, 0); D = (-6.6, 0); C = tan2(D)[0]; E = meet(D, C, B, (R, 1)); M = meet(B, C, O, E); H = other(A, E, O, R)
K = meet(O, (0, 1), D, E)
ok('g1-13', *concyc(B, O, C, E), (angle(A, H, B), 90), (sq(dist(E, B)), dist(E, H) * dist(E, A)), (sq(dist(E, B)), dist(E, M) * dist(E, O)),
   (angle(E, M, H), angle(E, A, O)), (angle(E, M, H), angle(H, A, B)), (angle(K, O, E), angle(O, E, B)), (angle(O, E, B), angle(O, E, K)), (dist(K, O), dist(K, E)),
   (dist(D, K) / dist(D, E), dist(K, O) / dist(E, B)), (dist(E, B) / dist(E, K) - dist(K, O) / dist(K, D), 1), on_seg(K, D, E), on_seg(C, D, E), on_seg(H, A, E), on_seg(M, O, E))
Fig('g1-13', 'Đường tròn (O) đường kính AB, D trên tia đối của tia AB, tiếp tuyến DC cắt tiếp tuyến tại B ở E. BC cắt OE tại M, AE cắt đường tròn tại H; đường thẳng vuông góc với AB tại O cắt DE tại K.', h=330)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, M=M, H=H, K=K).circ('O', R).seg('D-B D-E B-E O-E B-C A-E').seg('M-H B-H', GREY, 1.6).seg('O-K', BLUE, 2)\
    .right('O C D', 'O B E', 'A H B').ang('E M H', 1, r=22).ang('H A B', 1, r=34).tick('K-O K-E')

# ============ BT (g1-14): câu 5.1. Đường thẳng qua O vuông góc với BC tại H cắt tiếp tuyến Bx tại D; I trung điểm HD, BI cắt (O) tại F
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 113); H = mid(B, C); D = meet(O, H, B, (R, 1)); E = other(A, D, O, R); I = mid(H, D); F = other(B, I, O, R)
assert dist(A, C) < dist(B, C) and C[1] > 0 and D[1] > 0
ok('g1-14', *concyc(B, H, E, D), (angle(B, E, D), 90), (angle(D, C, O), 90), (dist(A, E) * dist(A, D), sq(2 * R)), (dist(O, H) * dist(O, D), R * R),
   (dist(A, E) * dist(A, D), 4 * dist(O, H) * dist(O, D)), (angle(H, B, I), angle(C, A, H)), (angle(H, F, B), 90), col(A, H, F), on_seg(E, A, D))
Fig('g1-14', 'Đường tròn (O) đường kính AB, tiếp tuyến Bx cùng phía với C. Đường thẳng qua O vuông góc với BC tại H cắt Bx tại D; AD cắt đường tròn tại E; I là trung điểm HD, BI cắt đường tròn tại F.', h=380)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, I=I, F=F).circ('O', R).seg('A-B A-C B-C A-D D-C O-D').ln('B', 'D', 0, .6).seg('B-E', GREY, 1.6).seg('B-F', BLUE, 2)\
    .hi('H-F').right('O H B', 'O B D', 'B E D', 'H F B').tick('H-I I-D').text((R + .3, D[1] + .5), 'x')

# ============ BT (g1-15): câu 7. Đường kính BA, E trung điểm MH, AH cắt (O) tại D: B, D, E thẳng hàng
R = 3; M = (-6.6, 0); B, C = tan2(M); A = mul(-1, B); H = mid(B, C); E = mid(M, H); D = other(A, H, O, R)
ok('g1-15', *concyc(M, B, O, C), (angle(B, C, A), 90), (angle(M, B, H), angle(B, A, C)), (dist(M, B) / dist(B, A), dist(B, H) / dist(A, C)),
   (dist(M, H) / dist(B, C), dist(B, H) / dist(A, C)), (dist(E, H) / dist(B, H), dist(H, C) / dist(A, C)), (angle(H, B, E), angle(C, A, H)),
   (angle(A, D, B), 90), col(B, D, E), on_seg(H, A, D), on_seg(D, B, E))
Fig('g1-15', 'Từ M kẻ hai tiếp tuyến MB, MC tới đường tròn (O), MO cắt BC tại H. BA là đường kính, E là trung điểm MH, AH cắt đường tròn tại D.', h=330)\
    .pts(M=M, B=B, C=C, O=O, A=A, H=H, E=E, D=D).circ('O', R).seg('M-B M-C M-O B-C B-A A-C A-D').hi('B-E').right('O B M', 'M C O', 'B H O', 'B C A', 'A D B').tick('M-E E-H')

# ============ BT (g1-16): câu 6. Nửa đường tròn đường kính AB, tiếp tuyến tại B và C cắt nhau tại M; OM cắt BC tại H, cắt nửa đường tròn tại K
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 126); M = meet(B, (R, 1), C, perp(C, O, C)); H = mid(B, C); K = at(O, M, R / dist(O, M))
E = other(A, H, O, R); I = meet(B, E, O, M)
assert dist(C, A) < dist(C, B) and E[1] > 0
ok('g1-16', *concyc(O, B, M, C), (sq(dist(O, K)), dist(O, H) * dist(O, M)), (angle(K, B, M), angle(K, B, H)), (dist(K, H) / dist(K, M), dist(B, H) / dist(B, M)),
   (dist(B, H) / dist(B, M), dist(O, B) / dist(O, M)), (1 / dist(K, O) + 1 / dist(K, M), 1 / dist(K, H)), (angle(M, B, H), angle(B, A, C)),
   (angle(H, B, I), angle(C, A, H)), (angle(B, E, A), 90), (dist(I, H), dist(I, M)), on_seg(K, H, M), on_seg(H, A, E), on_seg(E, B, I), on_seg(H, O, K))
semi(Fig('g1-16', 'Nửa đường tròn (O) đường kính AB, tiếp tuyến tại B và tại C cắt nhau tại M; OM cắt BC tại H và cắt nửa đường tròn tại K. AH cắt nửa đường tròn tại E, BE cắt OM tại I.', h=340)\
    .pts(A=A, B=B, C=C, O=O, M=M, H=H, K=K, E=E, I=I), O, R).seg('A-B B-M C-M O-M B-C A-C A-E B-I').seg('O-C B-K', GREY, 1.6)\
    .right('O B M', 'M C O', 'A C B', 'B H M', 'A E B').tick('H-I I-M')

# ============ BT (g1-17): câu 6.1. Tiếp tuyến tại C và tại A cắt nhau tại M; tia BH cắt nửa đường tròn tại D; tia AD cắt MH tại I
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 64); M = meet(A, (-R, 1), C, perp(C, O, C)); H = meet(A, C, O, M); D = other(B, H, O, R); I = meet(A, D, M, O)
assert D[1] > 0
ok('g1-17', *concyc(O, A, M, C), (angle(A, H, O), 90), (dist(O, H) * dist(O, M), R * R), (dist(O, D) / dist(O, H), dist(O, M) / dist(O, D)), (angle(O, D, M), angle(O, H, D)),
   (angle(C, A, D), angle(C, B, D)), (dist(H, I) / dist(C, H), dist(A, H) / dist(B, C)), (sq(dist(A, H)), dist(H, M) * dist(H, O)), (dist(H, O), dist(B, C) / 2),
   (dist(I, M), dist(I, H)), on_seg(H, B, D), on_seg(D, A, I), on_seg(I, H, M), on_seg(H, A, C))
same_side(A, B, C, D)
semi(Fig('g1-17', 'Nửa đường tròn (O) đường kính AB, tiếp tuyến tại C và tại A cắt nhau tại M; AC cắt OM tại H. Tia BH cắt nửa đường tròn tại D, tia AD cắt MH tại I.', h=340)\
    .pts(A=A, B=B, C=C, O=O, M=M, H=H, D=D, I=I), O, R).seg('A-B A-M M-C M-O A-C B-D A-I B-C').seg('O-C O-D', GREY, 1.6)\
    .right('O A M', 'M C O', 'A H O', 'A D B').tick('M-I I-H')

# ============ BT (g1-18): câu 13. Nửa đường tròn đường kính AB = 2R, I trung điểm AO, góc PIQ vuông, H hình chiếu của I trên PQ
R = 4; A, B = (-R, 0), (R, 0); I = mid(A, O); P = (-R, 3); Q = (R, dist(A, I) * dist(B, I) / 3); H = foot(I, P, Q); M = meet(A, H, P, I); N = meet(B, H, I, Q)
area = lambda p, q: 0.5 * dist(I, p) * dist(I, q)
ok('g1-18', (angle(P, I, Q), 90), *concyc(A, P, H, I), *concyc(B, Q, H, I), (angle(A, H, B), 90), *concyc(M, H, N, I), (angle(H, M, N), angle(H, A, B)),
   (angle(H, A, I), angle(H, P, I)), (angle(H, I, Q), angle(H, P, I)), par(M, N, A, B), (dist(A, P) * dist(B, Q), 3 * R * R / 4),
   (area((-R, R / 2), (R, 3 * R / 2)), 3 * R * R / 4), on_seg(M, A, H), on_seg(N, B, H))
assert area(P, Q) > 3 * R * R / 4 and all(area((-R, t), (R, 3 * R * R / 4 / t)) >= 3 * R * R / 4 - 1e-9 for t in [.3, 1, 1.9, 2, 2.1, 4, 9])
semi(Fig('g1-18', 'Nửa đường tròn (O) đường kính AB, hai tia tiếp tuyến Ax, By; I là trung điểm AO. P trên Ax, Q trên By sao cho góc PIQ vuông, H là hình chiếu của I trên PQ; AH cắt PI tại M, BH cắt IQ tại N.', h=330)\
    .pts(A=A, B=B, O=O, I=I, P=P, Q=Q, H=H, M=M, N=N), O, R).seg('A-B P-Q P-I I-Q I-H A-H B-H').ln('A', 'P', 0, 1.4).ln('B', 'Q', 0, .5)\
    .hi('M-N').right('P I Q', 'I H Q', 'I A P', 'Q B I').text((-R - .4, P[1] + 1.3), 'x').text((R + .4, Q[1] + .4), 'y')

# ============ BT (g1-19): câu 10. Đường kính AB, I trên BC, AI cắt (O) tại D, H hình chiếu của I trên AB, CH cắt (O) tại K
R = 3; A, B = (-R, 0), (R, 0); C = pol(O, R, 124); I = at(B, C, .38); D = other(A, I, O, R); H = foot(I, A, B); K = other(C, H, O, R)
assert dist(A, C) < dist(B, C)
ok('g1-19', *concyc(B, D, I, H), (angle(A, D, B), 90), (dist(B, I) * dist(B, C), dist(B, H) * dist(B, A)), *concyc(A, C, I, H),
   (angle(I, C, H), angle(I, A, H)), (angle(B, O, K), angle(B, O, D)), (dist(B, K), dist(B, D)), (perp_ang(D, K, A, B), 90), par(I, H, D, K),
   on_seg(I, A, D), on_seg(H, C, K))
same_side(C, A, I, H); opp_side(D, K, A, B)
Fig('g1-19', 'Đường tròn (O) đường kính AB, điểm I trên dây BC, AI cắt đường tròn tại D, H là hình chiếu của I trên AB, CH cắt đường tròn tại K.', h=350)\
    .pts(A=A, B=B, C=C, O=O, I=I, D=D, H=H, K=K).circ('O', R).seg('A-B A-C B-C A-D C-K I-H').seg('B-D O-D O-K B-K', GREY, 1.6).hi('D-K')\
    .right('A C B', 'A D B', 'I H B')

# ============ BT (g1-20): câu 11. Đường kính BC, D trên cung nhỏ AC, BD cắt AC tại E, EF vuông góc BC tại F, M trung điểm EC
R = 3; B, C = (-R, 0), (R, 0); A = pol(O, R, 122); D = pol(O, R, 40); E = meet(B, D, A, C); F = foot(E, B, C); M = mid(E, C)
assert dist(A, B) < dist(A, C)
ok('g1-20', *concyc(B, A, E, F), *concyc(E, D, F, C), (angle(A, D, B), angle(A, C, B)), (angle(E, D, F), angle(E, C, F)), (angle(A, D, B), angle(B, D, F)),
   (dist(C, F) * dist(C, B), dist(C, E) * dist(C, A)), (dist(D, M) * dist(C, A), dist(C, F) * dist(C, O)), on_seg(E, B, D), on_seg(E, A, C))
same_side(D, C, E, F); same_side(D, C, A, B)
Fig('g1-20', 'Tam giác ABC nội tiếp đường tròn (O) đường kính BC, D trên cung nhỏ AC, BD cắt AC tại E, EF vuông góc với BC tại F, M là trung điểm EC.', h=340)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, M=M).circ('O', R).seg('A-B B-C C-A B-D E-F A-D D-F').seg('D-C D-M', GREY, 1.6)\
    .right('B A C', 'E F B', 'B D C').ang('A D B', 1, r=26).ang('B D F', 1, r=30)

# ============ BT (g1-21): câu 15. Đường kính AD, đường cao AH, BE vuông góc AD tại E, M, N trung điểm AB, BC
R = 5; A, B, C = pol(O, R, 118), pol(O, R, 200), pol(O, R, 338); D = mul(-1, A); H = foot(A, B, C); E = foot(B, A, D); M, N = mid(A, B), mid(B, C)
assert abs(dist(A, B) - dist(A, C)) > .5
ok('g1-21', *concyc(A, B, H, E), (angle(A, B, D), 90), (angle(A, D, B), angle(A, C, B)), (angle(B, A, D), angle(H, A, C)), (angle(A, H, E), angle(A, B, E)),
   (angle(A, H, E) + angle(H, A, C), 90), (perp_ang(H, E, M, N), 90), par(M, N, A, C), on_seg(H, B, C), on_seg(E, A, D))
same_side(D, C, A, B); same_side(H, B, A, E)
Fig('g1-21', 'Tam giác ABC nội tiếp đường tròn (O) đường kính AD, đường cao AH, BE vuông góc với AD tại E; M, N là trung điểm của AB, BC.', h=360)\
    .pts(A=A, B=B, C=C, O=O, D=D, H=H, E=E, M=M, N=N).circ('O', R).seg('A-B B-C C-A A-D A-H B-E M-N').seg('B-D', GREY, 1.6).hi('H-E')\
    .right('A H C', 'B E A').ang('B A D', 1, r=40).ang('H A C', 1, r=46)

# ============ BT (g1-22): câu 20. Tam giác nhọn, ba đường cao; EF cắt BC tại M, cắt (O) tại K, T; I trung điểm BC
R = 5; A, B, C = pol(O, R, 125), pol(O, R, 212), pol(O, R, 335); D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); H = meet(A, D, B, E)
I = mid(B, C); M = meet(E, F, B, C); K, T = cut(M, E, O, R)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
pw = lambda p, q: dist(M, p) * dist(M, q)
ok('g1-22', *concyc(B, F, E, C), (dist(I, E), dist(B, C) / 2), (pw(K, T), sq(dist(M, O)) - R * R), (pw(K, T), sq(dist(M, I)) - sq(dist(I, B))),
   (pw(E, F), sq(dist(M, I)) - sq(dist(I, B))), (pw(K, T), pw(E, F)), (pw(B, C), pw(K, T)),
   (angle(C, E, D), angle(C, B, A)), (angle(A, F, E), angle(A, C, B)), (angle(I, E, C), angle(A, C, B)),
   (angle(I, E, D), angle(A, B, C) - angle(A, C, B)), (angle(I, M, E), angle(A, B, C) - angle(A, C, B)), (dist(I, D) * dist(I, M), sq(dist(I, E))),
   (pw(D, I), pw(B, C)), (dist(M, D) / dist(M, T), dist(M, K) / dist(M, I)), (angle(M, D, K), angle(M, T, I)),
   on_seg(B, M, D), on_seg(D, M, I), on_seg(F, M, E), on_seg(K, M, F), on_seg(E, M, T))
same_side(I, D, E, C)
Fig('g1-22', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF. EF cắt BC tại M, cắt đường tròn tại K và T; I là trung điểm BC, tâm đường tròn qua B, F, E, C.', h=360)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, I=I, M=M, K=K, T=T).circ('O', R).seg('A-B B-C C-A M-T M-C').seg('A-D B-E C-F', GREY, 1.6)\
    .circ(I, dist(B, C) / 2, GREEN, 1.6, True).seg('D-K T-I', BLUE, 2).right('A D C', 'B E C', 'C F B')
