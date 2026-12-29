"""Hình của trang hv10-thales-dao (Định lí Thalès đảo và hai đường song song). Tên hình: ts-<số>."""
from hv10_base import *


def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), p nằm trên đường tròn"""
    a, b = cut(p, q, c, r)
    return b if dist(a, p) < dist(b, p) else a


def between(p, a, b):
    """p nằm giữa a và b (trên đoạn ab)"""
    return (dist(a, p) + dist(p, b), dist(a, b))


def orthic(A, B, C):
    D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B)
    return D, E, F, meet(A, D, B, E)


# ---------- VD1 (ts-1): đường kính AQ, PI song song HQ
R = 3; A, B, C = pol(O, R, 100), pol(O, R, 205), pol(O, R, 335)
D, E, F, H = orthic(A, B, C); Q = mul(-1, A); I = meet(A, Q, B, C); P = meet(A, H, E, F)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-1', *concyc(A, F, H, E), (angle(B, A, D), angle(C, A, Q)), (angle(A, B, C), angle(A, Q, C)),
   (angle(A, E, F), angle(A, B, C)), (dist(A, E) * dist(A, C), dist(A, F) * dist(A, B)),
   (dist(A, P) / dist(A, I), dist(A, E) / dist(A, B)), (dist(A, E) / dist(A, B), dist(A, H) / dist(A, Q)),
   (angle(E, A, H), angle(B, A, Q)), (angle(A, B, Q), 90),
   (dist(A, P) / dist(A, H), dist(A, I) / dist(A, Q)), col(P, I, add(P, sub(Q, H))),
   between(P, A, H), between(I, A, Q), between(P, E, F))
Fig('ts-1', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Đường kính AQ cắt BC tại I, AH cắt EF tại P; đoạn PI song song với HQ.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, Q=Q, I=I, P=P).circ('O', R).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7)\
    .seg('A-Q E-F').seg('B-Q C-Q', GREY, 1.5).hi('P-I H-Q').right('A D C', 'B E A', 'C F B')

# ---------- VD2 (ts-2): DE song song MN, bán kính đường tròn CDE không đổi
R = 3; A, B, C = pol(O, R, 220), pol(O, R, 330), pol(O, R, 105)
D, E = foot(A, B, C), foot(B, C, A); H = meet(A, D, B, E); M = other(A, D, O, R); N = other(B, E, O, R)
K = mul(-1, C); L = mid(A, B)
assert max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-2', *concyc(A, B, D, E), (angle(M, B, C), angle(M, A, C)), (angle(H, B, D), angle(M, B, D)),
   (dist(H, D), dist(D, M)), (dist(H, E), dist(E, N)), col(D, E, add(D, sub(N, M))),
   *concyc(C, D, H, E), (dist(mid(C, H), D), dist(C, H) / 2), (dist(C, H), 2 * dist(O, L)), (dist(mid(H, K), L), 0),
   between(D, H, M), between(E, H, N))
Fig('ts-2', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD, BE cắt nhau tại H và cắt đường tròn lần lượt tại M, N; đoạn DE song song với MN.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, H=H, M=M, N=N).circ('O', R).seg('A-B B-C C-A').seg('A-M B-N', GREY, 1.7)\
    .seg('B-M', GREY, 1.4, True).hi('D-E M-N').right('A D C', 'B E C').tick('H-D D-M', 1).tick('H-E E-N', 2)

# ---------- BT1 (ts-3): đường tròn đường kính BC, BD^2 = BH.BF, góc A = 60 độ, BC = 6
B, C = (-3, 0), (3, 0); Oc = (0, math.sqrt(3)); A = add(Oc, pol(O, 2 * math.sqrt(3), 112))
E, F = foot(C, A, B), foot(B, A, C); H = meet(B, F, C, E); K = meet(A, H, B, C); D = cut(A, K, O, 3)[0]
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-3', (angle(B, A, C), 60), (dist(O, E), 3), (dist(O, F), 3), *concyc(A, E, H, F), (angle(A, K, B), 90),
   (angle(B, D, H), angle(B, C, D)), (angle(B, F, D), angle(B, C, D)), (dist(B, D) ** 2, dist(B, H) * dist(B, F)),
   between(D, A, H), between(H, D, K), (dist(A, F) * math.sqrt(3), dist(B, F)), (dist(A, H), 2 * math.sqrt(3)),
   (math.pi * dist(A, H), 2 * math.sqrt(3) * math.pi))
Fig('ts-3', 'Tam giác nhọn ABC có góc A bằng 60 độ, BC bằng 6 cm. Đường tròn đường kính BC cắt AB, AC tại E, F; BF cắt CE tại H, tia AH cắt BC tại K và cắt đường tròn tại D.', h=400)\
    .pts(A=A, B=B, C=C, O=O, E=E, F=F, H=H, K=K, D=D).circ('O', 3).seg('A-B B-C C-A').seg('B-F C-E A-K', GREY, 1.7)\
    .hi('B-D').seg('D-F D-C', GREY, 1.4, True).right('B F C', 'C E B', 'A K C').ang('B A C', 1, '60°', r=26).num('B-C', '6', 1, .78)

# ---------- BT2 (ts-4): góc A = 60 độ, R = 3, AK vuông góc EF, chu vi đường tròn EHF
R = 3; A, B, C = pol(O, R, 100), pol(O, R, 210), pol(O, R, 330)
D, E, F, H = orthic(A, B, C); K = mul(-1, A); L = mid(B, C); J = meet(A, K, E, F)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-4', (angle(B, A, C), 60), *concyc(A, E, H, F), (angle(A, J, E), 90), (angle(C, A, K), 90 - angle(A, B, C)),
   (dist(mid(H, K), L), 0), (dist(A, H), 2 * dist(O, L)), (dist(O, L), 1.5), (dist(A, H), 3), (math.pi * dist(A, H), 3 * math.pi))
Fig('ts-4', 'Tam giác nhọn ABC có góc A bằng 60 độ nội tiếp đường tròn (O) bán kính 3 cm, ba đường cao AD, BE, CF cắt nhau tại H, đường kính AK vuông góc với EF.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, K=K).circ('O', R).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7).seg('E-F')\
    .hi('A-K').seg('C-K', GREY, 1.4, True).right('A D C', 'B E A', 'C F B', 'A C K').ang('B A C', 1, '60°', r=26)

# ---------- BT3 (ts-5): góc A = 45 độ, bán kính đường tròn AEF
R = 3; A, B, C = pol(O, R, 105), pol(O, R, 225), pol(O, R, 315)
D, E, F, H = orthic(A, B, C); K = mul(-1, A); J = meet(A, K, E, F)
assert max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-5', (angle(B, A, C), 45), *concyc(B, C, E, F), (angle(B, A, D), angle(C, A, K)), (angle(A, J, E), 90),
   (dist(A, E), dist(B, E)), (dist(A, H), dist(B, C)), (dist(B, C), R * math.sqrt(2)),
   *concyc(A, E, H, F), (dist(E, mid(A, H)), dist(A, mid(A, H))), (dist(A, mid(A, H)), R * math.sqrt(2) / 2))
Fig('ts-5', 'Tam giác nhọn ABC có góc A bằng 45 độ nội tiếp đường tròn (O; R), đường kính AK, ba đường cao AD, BE, CF cắt nhau tại H; đường tròn ngoại tiếp tam giác AEF có đường kính AH.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, K=K).circ('O', R).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7).seg('E-F A-K')\
    .circ(mid(A, H), dist(A, H) / 2, GREEN, 1.8, True).right('A D C', 'B E A', 'C F B').ang('B A C', 1, '45°', r=26)

# ---------- BT4 (ts-6): AH = R căn 2 thì M, O, N thẳng hàng
R = 3; Cg = math.degrees(math.asin(math.sqrt(2) / 2 / math.sin(math.radians(60))))
rt = 270 - (90 + 2 * Cg + 330) / 2
A, B, C = pol(O, R, 90 + rt), pol(O, R, 90 + 2 * Cg + rt), pol(O, R, 330 + rt)
H = foot(A, B, C); M, N = foot(H, A, B), foot(H, A, C); K = mul(-1, A); P = meet(A, K, M, N)
assert max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-6', (dist(A, H), R * math.sqrt(2)), *concyc(A, M, H, N), (angle(A, B, C), angle(A, N, M)), (angle(A, P, N), 90),
   (dist(A, B) * dist(A, C), dist(A, H) * 2 * R), (dist(A, N) * dist(A, C), dist(A, H) ** 2),
   (dist(A, P), dist(A, H) * dist(A, N) / dist(A, B)), (dist(A, P), R), (dist(P, O), 0), col(M, O, N))
Fig('ts-6', 'Tam giác nhọn ABC nội tiếp đường tròn (O; R), đường cao AH bằng R nhân căn hai; M, N là chân đường vuông góc kẻ từ H tới AB, AC. Đường thẳng MN đi qua O.', h=400)\
    .pts(A=A, B=B, C=C, O=O, H=H, M=M, N=N).circ('O', R).seg('A-B B-C C-A A-H').seg('H-M H-N', GREY, 1.7).hi('M-N')\
    .seg('A-O', BLUE, 1.8).right('A H C', 'H M A', 'H N A')

# ---------- BT5 (ts-7): đường kính AM, AD.AM = AB.AC, H, K, M thẳng hàng, PI song song HK
R = 3; A, B, C = pol(O, R, 115), pol(O, R, 208), pol(O, R, 336)
D, E, F, H = orthic(A, B, C); M = mul(-1, A); P = meet(A, H, E, F); I = meet(A, M, B, C); K = mid(B, C)
assert max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-7', *concyc(A, F, H, E), (dist(A, D) * dist(A, M), dist(A, B) * dist(A, C)), (angle(A, C, M), 90),
   (dist(mid(H, M), K), 0), col(H, K, M), (dist(A, P) / dist(A, H), dist(A, I) / dist(A, M)), col(P, I, add(P, sub(K, H))))
Fig('ts-7', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, đường kính AM. AH cắt EF tại P, AM cắt BC tại I, K là trung điểm BC; H, K, M thẳng hàng và PI song song với HK.', h=400)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, M=M, P=P, I=I, K=K).circ('O', R).seg('A-B B-C C-A').seg('A-D B-E C-F', GREY, 1.7)\
    .seg('A-M E-F').seg('B-M C-M', GREY, 1.4, True).hi('P-I').seg('H-M', BLUE, 2).right('A D C', 'B E A', 'C F B')

# ---------- BT6 (ts-8): trực tâm I của tam giác AEF, AM đi qua trung điểm EF
R = 3; A, B, C = pol(O, R, 119), pol(O, R, 205), pol(O, R, 335)
D, E, F, H = orthic(A, B, C); N = other(C, F, O, R); K = foot(A, E, F)
I = meet(E, add(E, sub(perp(O, A, B), O)), F, add(F, sub(perp(O, A, C), O))); M = mid(D, K); J = mid(E, F)
assert dist(A, B) < dist(A, C) and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
ok('ts-8', *concyc(A, E, H, F), (angle(A, B, N), angle(A, C, N)), (dist(B, N) * dist(B, E), dist(B, F) * dist(B, A)),
   col(A, I, K), (dist(mid(H, I), J), 0), (dist(A, K) / dist(A, D), dist(A, E) / dist(A, B)), (dist(A, I) / dist(A, H), dist(A, E) / dist(A, B)),
   (angle(A, E, K), angle(A, B, C)), (angle(I, A, E), angle(H, A, B)), (angle(A, E, I), angle(A, B, H)),
   col(H, I, add(H, sub(K, D))), col(A, M, J), between(K, E, F), between(I, A, K), between(H, A, D))
Fig('ts-8', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, CF cắt đường tròn tại N. K là hình chiếu của A trên EF, I là trực tâm tam giác AEF, M là trung điểm DK; AM đi qua trung điểm của EF.', h=420)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, N=N, K=K, I=I, M=M).circ('O', R, GREY, 1.4).seg('A-B B-C C-A').seg('A-D B-E C-N', GREY, 1.7)\
    .seg('E-F A-K').seg('E-I F-I', GREY, 1.5, True).seg('D-K', BLUE, 2).hi('A-M').right('A D C', 'A K E')
