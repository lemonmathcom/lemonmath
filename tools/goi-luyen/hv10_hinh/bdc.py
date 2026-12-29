"""Hình của trang hv10-ba-duong-cao (Tam giác nhọn, ba đường cao và các đường phân giác). Tên hình: bc-<số>."""
from hv10_base import *


def other(p, q, c, r):
    """giao điểm thứ hai (khác p) của đường thẳng pq với đường tròn (c, r), p nằm trên đường tròn"""
    a, b = cut(p, q, c, r)
    return b if dist(a, p) < dist(b, p) else a


def between(p, a, b):
    return (dist(a, p) + dist(p, b), dist(a, b))


def side(p, q, a, b):
    """hai điểm p, q nằm khác phía đối với đường thẳng ab: trả về (1, 1) nếu đúng"""
    s = lambda z: (b[0] - a[0]) * (z[1] - a[1]) - (b[1] - a[1]) * (z[0] - a[0])
    return (1 if s(p) * s(q) < 0 else 0, 1)


def dline(p, a, b):
    """khoảng cách từ p tới đường thẳng ab"""
    return dist(p, foot(p, a, b))


# ---------- VD1 (bc-1): C cách đều ba cạnh tam giác DEK
R = 3; y = 1.1; A, B, E = (0, R), (0, -R), (0, y); w = math.sqrt(R * R - y * y); M, N = (-w, y), (w, y)
C = (0.5 * w, y); K = other(B, C, O, R); I = meet(A, K, M, N); D = meet(A, C, B, I)
ok('bc-1', (angle(A, K, C), 90), (angle(A, E, C), 90), *concyc(A, K, C, E), between(C, B, K),
   (dist(B, M) ** 2, dist(B, K) * dist(B, C)), (dist(B, C) * dist(B, K), dist(B, E) * dist(B, A)), (dist(B, M) ** 2, dist(B, E) * dist(B, A)),
   (angle(A, D, B), 90), (angle(B, E, I), 90), *concyc(B, E, C, D), *concyc(C, K, I, D),
   (angle(C, E, D), angle(C, B, D)), (angle(C, E, K), angle(C, A, K)), (angle(C, B, D), angle(C, A, K)),
   (angle(C, K, D), angle(C, I, D)), (angle(C, K, E), angle(C, A, E)), (angle(C, I, D), angle(C, A, E)),
   side(D, K, E, C), side(D, E, K, C), between(C, E, I), between(K, A, I), between(D, B, I),
   (dline(C, D, E), dline(C, E, K)), (dline(C, D, E), dline(C, D, K)), (dist(D, O), R))
Fig('bc-1', 'Đường tròn (O) có đường kính AB vuông góc với dây MN tại E. C là một điểm trên dây MN, BC cắt đường tròn tại K, AK cắt đường thẳng MN tại I, AC cắt BI tại D.', h=420)\
    .pts(A=A, B=B, O=O, M=M, N=N, E=E, C=C, K=K, I=I, D=D).circ('O', R).seg('A-B B-K A-I B-I A-D').ln('M', 'I', .3, .3)\
    .seg('D-E E-K K-D', GREEN, 2.6).seg('B-M', GREY, 1.4, True).right('A E N', 'A K C', 'A D I')

# ---------- VD2 (bc-2): IM là tiếp tuyến, DN.CH = DH.CN
R = 3; A, B = (-R, 0), (R, 0); M, E = pol(O, R, 138), pol(O, R, 72)
C = meet(A, M, B, E); D = meet(A, E, B, M); N = meet(C, D, E, M); H = meet(C, D, A, B); I = mid(C, D)
Q = meet(H, add(H, sub(N, M)), M, D); P = meet(H, add(H, sub(N, M)), M, C)
ok('bc-2', (angle(C, M, D), 90), (angle(C, E, D), 90), *concyc(M, C, E, D), (angle(C, H, B), 90), (angle(I, M, O), 90),
   (dist(I, M), dist(I, C)), *concyc(A, M, D, H), (angle(D, M, H), angle(D, A, H)), (angle(D, M, E), angle(B, A, E)),
   (dist(D, N) * dist(C, H), dist(D, H) * dist(C, N)), (dist(H, Q), dist(H, M)), (dist(H, P), dist(H, M)),
   (dist(D, N) / dist(D, H), dist(M, N) / dist(H, Q)), (dist(C, N) / dist(C, H), dist(M, N) / dist(H, P)),
   between(N, C, D), between(D, N, H), between(M, C, A), between(D, M, Q), between(N, E, M), between(M, C, P),
   (dist(N, meet(N, add(N, sub(H, M)), M, C)), dist(N, M)), between(N, C, H), between(D, M, B), between(D, A, E))
Fig('bc-2', 'Đường tròn (O) đường kính AB, hai điểm M, E nằm trên đường tròn theo thứ tự A, M, E, B. AM cắt BE tại C, AE cắt BM tại D; CD cắt EM tại N và cắt AB tại H, I là trung điểm CD.', h=400)\
    .pts(A=A, B=B, O=O, M=M, E=E, C=C, D=D, N=N, H=H, I=I).circ('O', R).seg('A-B A-C B-C A-E B-M C-H E-M').seg('M-H E-H', GREY, 1.6)\
    .hi('I-M').seg('O-M', GREY, 1.4, True).right('C H B', 'A M B', 'A E B')

# ---------- BT1 (bc-3): nửa đường tròn, tam giác EMF vuông cân, MK.ED = MD.EK
R = 3; A, B, M = (-R, 0), (R, 0), (0, R); E = pol(O, R, 122); F = at(B, E, dist(A, E) / dist(B, E)); K = meet(M, O, B, E); D = meet(A, E, O, M)
ok('bc-3', (dist(B, F), dist(A, E)), *concyc(E, A, O, K), (dist(M, E), dist(M, F)), (angle(E, M, F), 90), (angle(M, E, B), 45),
   (angle(M, A, E), angle(M, B, F)), (angle(D, E, M), 45), (dist(M, K) * dist(E, D), dist(M, D) * dist(E, K)),
   between(K, E, B), between(F, E, B), between(K, O, M), between(M, D, K), between(E, A, D))
f = Fig('bc-3', 'Nửa đường tròn tâm O đường kính AB, M là điểm chính giữa cung AB, E nằm trên cung AM. F trên đoạn BE với BF bằng AE, MO cắt BE tại K, AE cắt OM tại D.', h=400)\
    .pts(A=A, B=B, O=O, M=M, E=E, F=F, K=K, D=D)
f.items.append(('seg', A, B, INK, 2.2, False))
for t in range(0, 180, 3): f.items.append(('seg', pol(O, R, t), pol(O, R, t + 3), INK, 2, False))
f.ext += [(-R, 0), (R, R)]
f.seg('B-E A-D D-O').seg('M-A M-B', GREY, 1.5).seg('M-E M-F', GREEN, 2.6).tick('A-E B-F').right('E M F', 'A O M')

# ---------- BT2 (bc-4): KI.KM = KC.KD, NE là phân giác góc MNI, KC/KD = CN/DN
R = 3; yN = -2; C, D, Nn = (0, -R), (0, R), (0, yN); w = math.sqrt(R * R - yN * yN); A, B = (-w, yN), (w, yN)
M = pol(O, R, 190); F = meet(M, C, A, B); E = meet(D, M, A, B); I = meet(D, F, C, E); K = meet(M, I, C, D)
ok('bc-4', (angle(C, M, E), 90), (angle(C, Nn, E), 90), *concyc(M, Nn, C, E), (angle(D, I, E), 90), (dist(I, O), R),
   (dist(K, I) * dist(K, M), dist(K, C) * dist(K, D)), (angle(K, D, I), angle(K, M, C)), (angle(C, D, I), angle(C, M, I)), (1 - side(D, M, C, I)[0], 1),
   (angle(E, Nn, M), angle(E, Nn, I)), (angle(C, M, I), angle(C, M, Nn)), (dist(K, C) / dist(K, D), dist(C, Nn) / dist(D, Nn)),
   side(M, I, Nn, E), (1 - side(M, E, C, D)[0], 1), between(C, K, Nn), between(I, M, K),
   (angle(C, M, Nn), angle(C, E, Nn)), (angle(K, M, C), angle(C, M, Nn)), (angle(C, M, D), 90), between(F, A, B), between(F, M, C), between(F, D, I), between(M, D, E),
   (angle(E, Nn, M), angle(E, C, M)), (angle(E, Nn, I), angle(E, D, I)), between(I, E, C), between(C, K, D), between(Nn, C, D),
   (dist(Nn, meet(Nn, add(Nn, sub(K, M)), M, D)), dist(Nn, M)))
Fig('bc-4', 'Đường tròn (O), dây AB có trung điểm N, đường kính CD đi qua N. M trên cung lớn AB, MC cắt AB tại F, DM cắt AB tại E, DF cắt CE tại I, MI cắt CD tại K.', h=420)\
    .pts(A=A, B=B, O=O, C=C, D=D, N=Nn, M=M, F=F, E=E, I=I, K=K).circ('O', R).seg('M-C D-E C-E D-I').ln('E', 'B', .1, .2).seg('D-K', INK, 2.2)\
    .seg('M-K', BLUE, 2).seg('N-M N-I', GREEN, 2.2).right('C N E', 'C M D', 'D I C')
