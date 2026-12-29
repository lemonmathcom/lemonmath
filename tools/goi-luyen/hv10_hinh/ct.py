"""Hình của trang hv10-cat-tuyen (Tiếp tuyến và cát tuyến). Tiền tố ct-."""
from hv10_base import *

def on_seg(p, a, b): return (dist(a, p) + dist(p, b), dist(a, b))
def same_side(p, q, a, b):
    s = lambda z: (b[0]-a[0])*(z[1]-a[1]) - (b[1]-a[1])*(z[0]-a[0])
    assert s(p) * s(q) > 0, 'khác phía'
def opp_side(p, q, a, b):
    s = lambda z: (b[0]-a[0])*(z[1]-a[1]) - (b[1]-a[1])*(z[0]-a[0])
    assert s(p) * s(q) < 0, 'cùng phía'
def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), p thuộc đường tròn"""
    a, b = cut(p, q, c, r); return b if dist(a, p) < 1e-6 else a

# ============ VD1 (ct-1): Câu 1, R = 5, góc CMD = 60 độ
R = 5; M = (-10, 0); D, C = tangents(M, O, R); C, D = (C, D) if C[1] > 0 else (D, C)
A, B = cut(M, pol(M, 1, 14), O, R); I = mid(A, B); H = meet(M, O, C, D)
assert dist(M, A) < dist(M, B)
ok('ct-1', (angle(O, I, A), 90), *concyc(I, O, C, D, M), (angle(C, I, M), angle(M, I, D)), (angle(C, I, M), angle(C, O, M)),
   (dist(M, A) * dist(M, B), dist(M, C) ** 2), (dist(M, C) ** 2, dist(M, O) ** 2 - R * R), (dist(M, H) * dist(M, O), dist(M, C) ** 2),
   (dist(M, A) * dist(M, B), dist(M, H) * dist(M, O)), (angle(C, M, D), 60), (dist(M, O), 10), (dist(M, C), 5 * math.sqrt(3)), (angle(C, O, D), 120),
   (2 * 0.5 * R * dist(M, C) - math.pi * R * R * 120 / 360, 25 * math.sqrt(3) - 25 * math.pi / 3))
same_side(I, O, C, M); same_side(I, O, M, D)
Fig('ct-1', 'Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O). I là trung điểm AB, H là giao điểm của MO và CD; năm điểm M, C, O, I, D cùng nằm trên đường tròn đường kính MO.', h=360)\
    .pts(M=M, C=C, D=D, O=O, A=A, B=B, I=I, H=H).circ('O', R).circ(mid(M, O), dist(M, O) / 2, GREY, 1.4, True).seg('M-C M-D M-B M-O C-D')\
    .seg('O-C O-D O-I', GREY, 1.6).seg('I-C I-D', GREEN, 2).right('O C M', 'M D O', 'O I B').ang('C I M', 1, r=26).ang('M I D', 1, r=30)

# ============ VD2 (ct-2): Câu 2
R = 3; A = (-9, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B); H = meet(O, A, B, C)
D = other(C, add(C, sub(B, A)), O, R); E = cut(A, D, O, R)[0]; I = meet(C, E, A, B)
ok('ct-2', *concyc(A, B, O, C), (dist(A, H) * dist(A, O), dist(A, E) * dist(A, D)), (dist(A, H) * dist(A, O), dist(A, B) ** 2),
   (dist(A, E) * dist(A, D), dist(A, B) ** 2), (angle(E, C, A), 90 - angle(O, C, E)), (angle(E, C, A), angle(C, O, E) / 2),
   (angle(C, D, E), angle(C, O, E) / 2), (angle(C, D, A), angle(D, A, B)), (dist(I, A) ** 2, dist(I, E) * dist(I, C)),
   (dist(I, B) ** 2, dist(I, E) * dist(I, C)), (dist(I, A), dist(I, B)), on_seg(I, A, B), on_seg(E, A, D), on_seg(E, I, C),
   (angle(O, C, E) + angle(E, C, A), 90), (angle(A, C, E), angle(A, D, C)))
opp_side(B, C, A, D)
Fig('ct-2', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Dây CD song song với AB, AD cắt đường tròn tại E, CE cắt AB tại I.', h=360)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, I=I).circ('O', R).seg('A-B A-C A-O B-C A-D').seg('C-D', BLUE, 2).seg('C-I', GREEN, 2)\
    .seg('O-C O-E', GREY, 1.6).right('O B A', 'A C O').tick('A-I I-B')

# ============ BT (ct-3): Câu 7
R = 3; M = (-7.2, -1.2); A, B = tangents(M, O, R); A, B = (A, B) if A[1] > B[1] else (B, A); H = meet(O, M, A, B); I = cut(O, M, O, R)[1]
Dd = mul(-1, A); Cc = cut(M, Dd, O, R)[0]
ok('ct-3', *concyc(M, A, O, B), (dist(M, A) ** 2, dist(M, H) * dist(M, O)), (dist(M, A) ** 2, dist(M, Cc) * dist(M, Dd)), (angle(A, Cc, Dd), 90),
   (dist(I, H) * dist(I, O), dist(I, M) * dist(O, H)), on_seg(H, O, I), on_seg(I, O, M), (dist(O, H) * dist(O, M), R * R),
   (angle(M, A, I), angle(I, A, H)), on_seg(Cc, M, Dd))
Fig('ct-3', 'Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O); OM cắt AB tại H và cắt đường tròn tại I. Đường kính AD, MD cắt đường tròn tại C.', h=360)\
    .pts(M=M, A=A, B=B, O=O, H=H, I=I, D=Dd, C=Cc).circ('O', R).seg('M-A M-B M-O A-B A-D M-D').seg('A-C', GREEN, 2).seg('O-B', GREY, 1.6)\
    .right('O A M', 'M B O', 'A H O', 'A C D')

# ============ BT (ct-4): Câu 4
R = 3; A, B, C = pol(O, R, 110), pol(O, R, 215), pol(O, R, 325)
M = meet(B, perp(B, O, B), C, perp(C, O, C)); D = cut(A, M, O, R)[1]; E = mid(A, D); F = other(C, E, O, R)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ct-4', *concyc(O, B, M, C, E), (dist(M, B) ** 2, dist(M, D) * dist(M, A)), on_seg(D, A, M), (angle(O, E, A), 90),
   (angle(C, E, M), angle(C, O, M)), (angle(C, O, M), angle(B, O, C) / 2), (angle(C, F, B), angle(B, O, C) / 2), (angle(C, F, B), angle(C, E, M)),
   col(B, F, add(B, sub(M, A))), on_seg(E, F, C))
same_side(B, M, F, C); same_side(E, O, C, M)
Fig('ct-4', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại M, tia AM cắt đường tròn tại D. E là trung điểm AD, tia CE cắt đường tròn tại F.', h=400)\
    .pts(A=A, B=B, C=C, O=O, M=M, D=D, E=E, F=F).circ('O', R).seg('A-B B-C C-A M-B M-C A-M').seg('C-F', GREY, 1.8).hi('B-F')\
    .seg('O-B O-C O-M O-E', GREY, 1.5).right('O B M', 'M C O', 'O E M').tick('A-E E-D')

# ============ BT (ct-5): Câu 6 (bỏ các điểm F, K, L không dùng tới)
R = 3; A, B, C = pol(O, R, 125), pol(O, R, 195), pol(O, R, 350); D = foot(A, B, C); E = foot(C, A, B)
G = meet(A, perp(A, O, A), B, C)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ct-5', *concyc(A, E, D, C), (dist(G, A) ** 2, dist(G, B) * dist(G, C)), (dist(G, B) / dist(G, A), dist(A, B) / dist(A, C)),
   (dist(B, D) * dist(B, C), dist(B, E) * dist(B, A)), (dist(D, E) / dist(A, C), dist(B, D) / dist(B, A)),
   (dist(G, B) / dist(G, C), dist(D, B) ** 2 / dist(D, E) ** 2), on_seg(B, G, C), on_seg(E, A, B), on_seg(D, B, C))
Fig('ct-5', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD và CE. Tiếp tuyến tại A cắt đường thẳng BC tại G.', h=340)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, G=G).circ('O', R).seg('A-B A-C G-C G-A').seg('A-D C-E', GREY, 1.8).hi('D-E').seg('O-A', GREY, 1.5)\
    .right('A D C', 'C E A', 'O A G')

# ============ BT (ct-7): Câu 3
R = 3; A = (-7.5, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B)
Dp, Ep = cut(A, pol(A, 1, -9), O, R); F = other(B, add(B, sub(Ep, Dp)), O, R); I = meet(F, C, A, Ep); G = meet(B, C, A, Ep); Hm = meet(B, C, A, O)
ok('ct-7', *concyc(A, B, O, C, I), (dist(I, Dp), dist(I, Ep)), (angle(A, I, C), angle(B, F, C)), (angle(B, F, C), angle(B, O, C) / 2),
   (angle(A, O, C), angle(A, C, B)), (angle(A, I, C), angle(A, C, G)), (dist(A, I) * dist(A, G), dist(A, C) ** 2),
   (dist(A, I) * dist(A, G), dist(A, Hm) * dist(A, O)), (angle(A, I, O), 90), (dist(A, Dp) * dist(A, Ep), dist(A, C) ** 2),
   (dist(A, Dp) * dist(G, Ep), dist(I, Dp) * dist(G, A)), on_seg(I, F, C), on_seg(G, A, I), on_seg(Dp, A, I), on_seg(G, A, Ep), on_seg(G, Dp, Ep))
same_side(B, A, F, C)   # tia FB và tia IA cùng phía với đường thẳng FC (đồng vị)
assert dot(sub(B, F), sub(A, I)) > 0
Fig('ct-7', 'Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến ADE tới đường tròn (O). Dây BF song song với DE, FC cắt AE tại I, BC cắt DE tại G.', h=370)\
    .pts(A=A, B=B, C=C, O=O, D=Dp, E=Ep, F=F, I=I, G=G).circ('O', R).seg('A-B A-C A-E B-C').seg('B-F', BLUE, 2).seg('F-C', GREEN, 2)\
    .seg('O-I O-A', GREY, 1.5).right('O B A', 'A C O', 'O I A')

# ============ BT (ct-6): Câu 8
R = 3; A, B = (-R, 0), (R, 0); C = mid(A, O); M, N = (C[0], math.sqrt(R * R - C[0] ** 2)), (C[0], -math.sqrt(R * R - C[0] ** 2))
K = pol(O, R, 85); I = at(K, N, dist(K, M) / dist(K, N)); H = meet(A, K, M, N)
ok('ct-6', *concyc(B, C, H, K), (dist(A, K) * dist(A, H), R * R), (dist(A, C) * dist(A, B), R * R), (dist(N, I), dist(B, K)),
   (dist(M, A), dist(M, O)), (angle(M, O, A), 60), (angle(M, O, N), 120), (angle(M, B, N), 60), (angle(M, K, N), 60), (dist(M, I), dist(M, K)),
   (dist(M, B), dist(M, N)), (angle(K, M, I), 60), (angle(K, M, B), angle(I, M, N)), (angle(K, M, B) + angle(B, M, I), 60),
   (angle(B, M, I) + angle(I, M, N), 60), on_seg(I, K, N), on_seg(H, A, K), on_seg(H, M, N), (angle(B, K, A), 90))
assert 0 < 85 < 120
Fig('ct-6', 'Đường tròn (O) đường kính AB, C là trung điểm OA, dây MN vuông góc với AB tại C. K thuộc cung nhỏ BM, I trên KN với KI bằng KM, AK cắt MN tại H.', h=380)\
    .pts(A=A, B=B, O=O, C=C, M=M, N=N, K=K, I=I, H=H).circ('O', R).seg('A-B M-N A-K K-N B-K').seg('M-K M-I', GREEN, 2).seg('B-M B-N', GREY, 1.6)\
    .seg('N-I', BLUE, 2.6).right('M C B', 'A K B').tick('K-M K-I')

# ============ BT (ct-8): Câu 5
R0 = 5; A, B, C = pol(O, R0, 105), pol(O, R0, 212), pol(O, R0, 328)
D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); Hh = meet(A, D, B, E); Oc = mid(B, C); r = dist(B, C) / 2; I = mid(A, Hh)
M = other(C, I, Oc, r); K = meet(E, F, A, D); T = meet(Oc, I, E, F)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ct-8', *concyc(B, F, E, C), (dist(Oc, E), r), (dist(Oc, F), r), (angle(I, E, Oc), 90), (angle(I, T, E), 90), (dist(I, E) ** 2, dist(I, T) * dist(I, Oc)),
   (dist(I, K) * dist(I, D), dist(I, T) * dist(I, Oc)), (dist(I, M) * dist(I, C), dist(I, E) ** 2), (angle(I, M, K), 90), (angle(B, M, C), 90),
   col(B, K, M), on_seg(M, I, C), on_seg(K, I, D), on_seg(T, I, Oc), on_seg(E, A, C))
Fig('ct-8', 'Tam giác nhọn ABC, ba đường cao AD, BE, CF cắt nhau tại H; đường tròn đường kính BC đi qua E, F. I là trung điểm AH, CI cắt đường tròn tại M, EF cắt AD tại K.', h=420)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=Hh, O=Oc, I=I, M=M, K=K).circ(Oc, r, GREY, 1.6).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7)\
    .seg('E-F C-I I-E', INK, 1.8).seg('O-E', GREY, 1.5).hi('B-M').right('A D C', 'I E O', 'B M C')
