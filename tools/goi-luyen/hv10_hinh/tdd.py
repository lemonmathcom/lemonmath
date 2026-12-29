"""Hình của trang hv10-trung-diem-dong-dang (Chứng minh trung điểm bằng song song và phân giác). Tiền tố dd-."""
from hv10_base import *

cr = lambda a, b, c, d: (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])   # = 0 khi ab song song cd
def between(p, a, b): return (dist(a, p) + dist(p, b), dist(a, b))
def acute(a1, a2, a3, R=5):
    A, B, C = pol(O, R, a1), pol(O, R, a2), pol(O, R, a3)
    D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); return A, B, C, D, E, F, meet(A, D, B, E)

# VD1 (dd-1): đường cao BE, CF; M = EF ∩ CB; qua B song song AC cắt tia AD tại P, đoạn AM tại Q
A, B, C, D, E, F, H = acute(122, 205, 335)
M = meet(E, F, C, B); B2 = add(B, sub(C, A)); P = meet(B, B2, A, D); Q = meet(B, B2, A, M)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('dd-1', *concyc(B, F, E, C), *concyc(B, D, H, F), (angle(E, F, C), angle(E, B, C)), (angle(H, F, D), angle(H, B, D)),
   (angle(C, F, E), angle(C, F, D)), (angle(M, F, B), angle(B, F, D)), between(F, M, E), between(B, M, D), between(D, B, C),
   (dist(B, M) / dist(B, D), dist(F, M) / dist(F, D)), (dist(C, M) / dist(C, D), dist(F, M) / dist(F, D)),
   (dist(B, P) / dist(A, C), dist(D, B) / dist(D, C)), (dist(B, Q) / dist(A, C), dist(M, B) / dist(M, C)),
   (dist(B, P), dist(B, Q)), between(D, A, P), between(Q, A, M))
Y = meet(D, add(D, sub(M, F)), F, C)   # bổ đề 2: qua D song song FM cắt FC tại Y, E nằm trên tia đối của tia FM
ok('dd-1 bổ đề 2', (angle(D, Y, F), angle(Y, F, E)), (angle(D, Y, F), angle(D, F, Y)), (dist(D, Y), dist(D, F)), (dist(C, D) / dist(C, M), dist(D, F) / dist(M, F)),
   (angle(C, F, E), 90 - angle(M, F, B)), (angle(C, F, D), 90 - angle(B, F, D)), between(D, B, C), between(Y, F, C))
assert dist(F, M) > dist(F, D)
Fig('dd-1', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, tia AH cắt BC tại D. Tia EF cắt tia CB tại M; đường thẳng qua B song song với AC cắt tia AD tại P và cắt đoạn AM tại Q.', h=360)\
    .pts(A=A, B=B, C=C, O=O, E=E, F=F, H=H, D=D, M=M, P=P, Q=Q).circ('O', 5, GREY, 1.4).seg('A-B A-C M-C A-M M-E')\
    .seg('B-E C-F A-P', GREY, 1.7).seg('F-D', GREY, 1.6).hi('P-Q').tick('B-P B-Q').right('B E C', 'C F A', 'A D C')

# VD2 (dd-2): hai tiếp tuyến AB, AC; H = OA ∩ BC; đường kính BD, AD cắt (O) tại E; OI ⊥ DE tại I
R = 3; A = (-8, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B)
H = meet(A, O, B, C); D = mul(-1, B); E = cut(A, D, O, R)[0]; I = foot(O, A, D)
ok('dd-2', *concyc(A, B, O, I, C), (angle(B, E, D), 90), (dist(A, B) ** 2, dist(A, E) * dist(A, D)), (dist(A, B) ** 2, dist(A, H) * dist(A, O)),
   (angle(A, H, E), angle(A, D, O)), (angle(A, H, D), angle(A, E, O)), (angle(O, H, D), angle(A, H, E)), (angle(O, E, D), angle(O, D, E)),
   (angle(D, H, C), angle(E, H, C)), (angle(A, H, E) + angle(E, H, C), 90), (angle(O, H, D) + angle(D, H, C), 90), between(E, A, D))
Fig('dd-2', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Đường kính BD, đoạn AD cắt đường tròn tại E, I là chân đường vuông góc kẻ từ O tới DE. Hai đoạn HE và HD tạo với HC hai góc bằng nhau.', h=360)\
    .pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E, I=I).circ('O', R).seg('A-B A-C A-O B-C A-D').seg('B-D O-I', GREY, 1.6).hi('H-E H-D')\
    .ang('E H C', 1, '', RED, 22).ang('C H D', 1, '', RED, 26).right('O B A', 'A C O', 'O I D', 'A H B')

# BT1 (dd-3): ba đường cao AD, BE, CF; M = EF ∩ BC; qua B song song AC cắt AM tại I, AH tại K
A, B, C, D, E, F, H = acute(118, 207, 333)
M = meet(E, F, B, C); B2 = add(B, sub(C, A)); I = meet(B, B2, A, M); K = meet(B, B2, A, H)
assert dist(A, B) < dist(A, C)
ok('dd-3', *concyc(B, D, H, F), *concyc(B, C, E, F), (angle(E, F, C), angle(C, F, D)), (dist(B, M) / dist(B, D), dist(C, M) / dist(C, D)),
   (dist(B, I), dist(B, K)), (angle(H, B, I), 90), (dist(H, I), dist(H, K)), between(B, M, D), between(B, M, C), between(F, M, E),
   (angle(M, F, B), 90 - angle(C, F, E)), (angle(B, F, D), 90 - angle(C, F, D)))
Fig('dd-3', 'Tam giác nhọn ABC với ba đường cao AD, BE, CF cắt nhau tại H. Đường thẳng EF cắt BC tại M; đường thẳng qua B song song với AC cắt AM tại I và cắt AH tại K.', h=360)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, M=M, I=I, K=K).seg('A-B A-C M-C A-M M-E').seg('B-E C-F A-K F-D', GREY, 1.6)\
    .seg('I-K', BLUE, 2).hi('H-I H-K').tick('B-I B-K').right('A D C', 'B E C', 'C F A')

# BT2 (dd-4): như BT1, hình khác, chứng minh HI = HK
A, B, C, D, E, F, H = acute(112, 212, 328)
M = meet(E, F, B, C); B2 = add(B, sub(C, A)); I = meet(B, B2, A, M); K = meet(B, B2, A, H)
assert dist(A, B) < dist(A, C)
ok('dd-4', between(B, M, C), between(F, M, E), between(B, M, D), (angle(M, F, B), angle(B, F, D)),
   (angle(E, F, C), angle(E, B, C)), (angle(C, F, D), angle(H, B, D)), (angle(E, F, C), angle(C, F, D)), (dist(B, M) / dist(B, D), dist(C, M) / dist(C, D)), (dist(B, I), dist(B, K)), (dist(H, I), dist(H, K)))
Fig('dd-4', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. EF cắt BC tại M; đường thẳng qua B song song với AC cắt AM tại I và cắt AH tại K.', h=360)\
    .pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, M=M, I=I, K=K, O=O).circ('O', 5, GREY, 1.4).seg('A-B A-C M-C A-M M-E').seg('B-E C-F A-K', GREY, 1.6)\
    .seg('I-K', BLUE, 2).hi('H-I H-K').right('A D C', 'B E C', 'C F A')

# BT3 (dd-5): đường tròn (O) đường kính BC cắt AB, AC tại F, E; AH cắt EF tại I, BC tại D; qua I song song BC cắt AB, BE tại P, Q; AQ cắt BC tại K
A, B, C = (-1.2, 6.2), (-4, 0), (5, 0); Oc = mid(B, C); r = dist(B, C) / 2
F = cut(B, A, Oc, r)[1]; E = cut(C, A, Oc, r)[1]; H = meet(B, E, C, F); D = meet(A, H, B, C); I = meet(A, H, E, F)
J = add(I, sub(C, B)); P = meet(I, J, A, B); Q = meet(I, J, B, E); K = meet(A, Q, B, C)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('dd-5', *concyc(A, E, H, F), *concyc(A, C, D, F), (angle(A, D, C), 90), (angle(E, F, C), angle(E, B, C)), (angle(C, F, D), angle(C, A, D)),
   (angle(I, F, H), angle(H, F, D)), (dist(H, I) / dist(H, D), dist(F, I) / dist(F, D)), (dist(A, I) / dist(A, D), dist(F, I) / dist(F, D)),
   (dist(I, Q) / dist(B, D), dist(H, I) / dist(H, D)), (dist(I, Q) / dist(D, K), dist(A, I) / dist(A, D)), (dist(B, D), dist(D, K)), between(D, B, K),
   between(I, A, H), between(H, I, D), between(I, F, E), between(H, F, C), (angle(A, F, H), 90), (angle(E, B, C), 90 - angle(A, C, B)))
Fig('dd-5', 'Tam giác ABC, đường tròn (O) đường kính BC cắt AB tại F, cắt AC tại E. BE cắt CF tại H; AH cắt EF tại I, cắt BC tại D. Đường thẳng qua I song song với BC cắt AB, BE tại P, Q; tia AQ cắt BC tại K.', h=380)\
    .pts(A=A, B=B, C=C, O=Oc, E=E, F=F, H=H, D=D, I=I, P=P, Q=Q, K=K).circ(Oc, r, GREY, 1.4).seg('A-B A-C B-C E-F')\
    .seg('B-E C-F A-D F-D', GREY, 1.6).seg('P-Q A-K', BLUE, 2).hi('B-D D-K').tick('B-D D-K').right('A D C', 'B E C', 'C F B')

# BT4 (dd-6): tiếp tuyến AB, AC; đường kính CF, AF cắt (O) tại E; qua E song song BF cắt BC tại K; AK cắt BF tại M
R = 3; A = (-5.6, 0); C, B = tangents(A, O, R); B, C = (B, C) if B[1] > 0 else (C, B)
F = mul(-1, C); E = cut(A, F, O, R)[0]; H = meet(A, O, B, C); K = meet(E, add(E, sub(F, B)), B, C); M = meet(A, K, B, F)
ok('dd-6', *concyc(A, B, O, C), (dist(B, A) ** 2, dist(A, E) * dist(A, F)), (dist(A, E) * dist(A, F), dist(A, H) * dist(A, O)),
   (angle(A, H, E), angle(A, F, O)), (angle(A, H, F), angle(A, E, O)), (angle(O, H, F), angle(A, H, E)), (angle(E, H, B), angle(F, H, B)),
   (dist(H, E) / dist(H, F), dist(A, E) / dist(A, F)), (angle(E, K, H), 90), (dist(K, E) / dist(B, F), dist(H, E) / dist(H, F)),
   (dist(E, K) / dist(F, M), dist(A, E) / dist(A, F)), (dist(F, M), dist(B, F)), between(F, B, M), between(K, H, B), (dist(M, C), 2 * dist(H, F)),
   (angle(A, H, E) + angle(E, H, B), 90), (angle(O, H, F) + angle(F, H, B), 90), (angle(A, E, C), 90), between(E, A, F), (angle(O, E, F), angle(O, F, E)))
assert E[1] > 0 and F[1] > 0 and B[1] > 0 and E[0] < H[0] < F[0]   # E, F cùng phía B đối với OA; E phía A, F phía O đối với BC
Fig('dd-6', 'Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Đường kính CF, AF cắt đường tròn tại E. Đường thẳng qua E song song với BF cắt BC tại K, AK cắt đường thẳng BF tại M.', h=400)\
    .pts(A=A, B=B, C=C, O=O, F=F, E=E, H=H, K=K, M=M).circ('O', R).seg('A-B A-C A-O B-C A-F C-F B-M A-M').seg('E-K', BLUE, 2)\
    .hi('M-C H-F').tick('B-F F-M').right('O B A', 'A C O', 'A H B')
