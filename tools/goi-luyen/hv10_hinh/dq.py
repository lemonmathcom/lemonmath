"""Hình của trang hv10-dong-quy (Đường trung trực và tâm đường tròn ngoại tiếp). Tiền tố dq-."""
from hv10_base import *

cr = lambda a, b, c, d: (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])   # = 0 khi ab song song cd
def between(p, a, b): return (dist(a, p) + dist(p, b), dist(a, b))
side = lambda p, a, b: (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])   # dấu cho biết p ở phía nào của đường thẳng ab
def acute(A, B, C): return max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90

# Bổ đề 1 được kiểm trên mọi hình có hai hình chiếu: N trung điểm BC, E, F hình chiếu của B, C trên một đường thẳng thì NE = NF.

# VD1 (dq-1): đường cao AD, đường kính AK, M trung điểm AC, F hình chiếu của C trên AK, E hình chiếu của B trên AK, N trung điểm BC
A, B, C = pol(O, 5, 105), pol(O, 5, 210), pol(O, 5, 330)
D = foot(A, B, C); K = mul(-1, A); M = mid(A, C); F = foot(C, A, K); E = foot(B, A, K); N = mid(B, C)
T = meet(E, N, C, F)
assert acute(A, B, C)
ok('dq-1', *concyc(A, D, F, C), (angle(C, D, F), angle(C, A, F)), (angle(C, A, K), angle(C, B, K)), (cr(B, K, D, F), 0), (angle(A, B, K), 90),
   (cr(M, N, A, B), 0), (dot(sub(N, M), sub(F, D)), 0), (dist(M, D), dist(M, F)), (dist(N, D), dist(N, F)),
   (dist(N, E), dist(N, T)), between(N, E, T), (dist(N, F), dist(N, E)), between(F, A, K), between(D, B, C), (angle(E, F, T), 90))
assert side(F, B, C) * side(K, B, C) > 0
Fig('dq-1', 'Tam giác nhọn ABC nội tiếp đường tròn (O), đường cao AD, đường kính AK. F và E là hình chiếu của C và B trên AK; M, N là trung điểm của AC, BC. Đường tròn tâm N đi qua D, E, F.', h=390)\
    .pts(A=A, B=B, C=C, O=O, D=D, K=K, M=M, F=F, E=E, N=N).circ('O', 5, GREY, 1.4).seg('A-B B-C C-A A-K A-D').seg('B-K C-F B-E', GREY, 1.6)\
    .seg('D-F', BLUE, 2).seg('M-N', INK, 2).circ(N, dist(N, D), GREEN, 1.8, True).tick('B-N N-C').right('A D C', 'C F A', 'B E K', 'A B K')

# VD2 (dq-2): dây BC, đường cao AE, CF, đường kính AD, N hình chiếu của C trên AD, M trung điểm BC: NF đi qua M
A, B, C = pol(O, 5, 112), pol(O, 5, 208), pol(O, 5, 332)
E = foot(A, B, C); F = foot(C, A, B); D = mul(-1, A); N = foot(C, A, D); M = mid(B, C); P = mid(A, C)
assert acute(A, B, C) and dist(A, B) < dist(A, C)
ok('dq-2', *concyc(A, E, N, C), (angle(C, E, N), angle(C, A, D)), (angle(C, A, D), angle(C, B, D)), (cr(E, N, B, D), 0), (angle(A, B, D), 90),
   (dist(A, B) * dist(A, C), dist(A, E) * dist(A, D)), (angle(A, B, E), angle(A, D, C)), (cr(P, M, A, B), 0), (dot(sub(M, P), sub(N, E)), 0),
   (dist(M, E), dist(M, N)), (dist(M, F), dist(M, C)), (angle(M, E, N), angle(M, C, F)), (angle(E, M, N), angle(F, M, C)), col(F, M, N),
   between(E, B, C), between(M, E, C), between(M, F, N), between(N, A, D), between(E, B, M), (angle(A, C, D), 90), (angle(C, E, N), angle(C, A, N)))
assert side(N, B, C) * side(F, B, C) < 0 and side(N, B, C) * side(D, B, C) > 0
Fig('dq-2', 'Dây BC cố định của đường tròn (O), A trên cung lớn. Hai đường cao AE, CF của tam giác ABC, đường kính AD, N là hình chiếu của C trên AD, M là trung điểm của BC. Đường thẳng NF đi qua M.', h=390)\
    .pts(A=A, B=B, C=C, O=O, E=E, F=F, D=D, N=N, M=M).circ('O', 5).seg('A-B B-C C-A A-D').seg('A-E C-F C-N B-D', GREY, 1.6)\
    .seg('E-N', BLUE, 2).hi('F-N').right('A E C', 'C F A', 'C N A')

# BT1 (dq-3): ba đường cao AD, BE, CF, H; AO cắt (O) tại K; HK cắt BC tại I
A, B, C = pol(O, 5, 104), pol(O, 5, 212), pol(O, 5, 328)
D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); H = meet(A, D, B, E); K = mul(-1, A); I = meet(H, K, B, C)
assert acute(A, B, C)
ok('dq-3', *concyc(A, B, D, E), (cr(B, H, C, K), 0), (cr(C, H, B, K), 0), (dist(I, B), dist(I, C)), (dist(I, H), dist(I, K)),
   (dist(A, H) / dist(A, D) + dist(B, H) / dist(B, E) + dist(C, H) / dist(C, F), 2))
Fig('dq-3', 'Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Đường kính AK, đoạn HK cắt BC tại I.', h=390)\
    .pts(A=A, B=B, C=C, O=O, D=D, E=E, F=F, H=H, K=K, I=I).circ('O', 5, GREY, 1.4).seg('A-B B-C C-A A-K').seg('A-D B-E C-F', GREY, 1.6)\
    .seg('B-K C-K', BLUE, 2).hi('H-K').tick('B-I I-C').right('A D C', 'B E C', 'C F A')

# BT2 (dq-4): đường kính AD, đường cao AH, E, F hình chiếu của B, C trên AD; P, Q trung điểm AB, BC
A, B, C = pol(O, 5, 74), pol(O, 5, 211), pol(O, 5, 329)
D = mul(-1, A); H = foot(A, B, C); E = foot(B, A, D); F = foot(C, A, D); P = mid(A, B); Q = mid(B, C)
assert acute(A, B, C)
ok('dq-4', *concyc(A, E, H, B), (angle(B, H, E), angle(B, A, E)), (angle(B, A, D), angle(B, C, D)), (cr(H, E, C, D), 0), (angle(A, C, D), 90),
   (dot(sub(Q, P), sub(E, H)), 0), (dist(P, H), dist(P, E)), (dist(Q, H), dist(Q, E)), (dist(Q, E), dist(Q, F)), between(H, B, C), between(E, A, D),
   (dist(Q, E), dist(Q, meet(E, Q, C, F))), between(Q, E, meet(E, Q, C, F)))
assert side(E, B, C) * side(D, B, C) > 0
Fig('dq-4', 'Tam giác nhọn ABC nội tiếp đường tròn (O) đường kính AD, đường cao AH. E, F là hình chiếu của B, C trên AD; P, Q là trung điểm của AB, BC. Đường tròn tâm Q đi qua H, E, F.', h=390)\
    .pts(A=A, B=B, C=C, O=O, D=D, H=H, E=E, F=F, P=P, Q=Q).circ('O', 5, GREY, 1.4).seg('A-B B-C C-A A-D A-H').seg('B-E C-F C-D', GREY, 1.6)\
    .seg('H-E', BLUE, 2).seg('P-Q').circ(Q, dist(Q, H), GREEN, 1.8, True).tick('B-Q Q-C').right('A H C', 'B E A', 'C F A', 'A C D')

# BT3 (dq-5): dây BC cố định, A trên cung lớn, đường kính AK, E, F hình chiếu của C, B trên AK, D chân đường cao từ A, M trung điểm BC
B, C = pol(O, 5, 215), pol(O, 5, 325); A = pol(O, 5, 108); K = mul(-1, A); E = foot(C, A, K); F = foot(B, A, K); M = mid(B, C); D = foot(A, B, C); Pm = mid(A, C)
assert acute(A, B, C) and dist(A, B) < dist(A, C)
ok('dq-5', *concyc(C, E, M, O), (dist(A, D) * dist(A, K), dist(A, B) * dist(A, C)), (angle(A, B, D), angle(A, K, C)), *concyc(A, D, E, C),
   (angle(C, D, E), angle(C, A, E)), (angle(C, A, K), angle(C, B, K)), (cr(D, E, B, K), 0), (cr(Pm, M, A, B), 0), (dot(sub(M, Pm), sub(E, D)), 0),
   (dist(M, D), dist(M, E)), (dist(M, E), dist(M, F)), between(E, A, K), between(D, B, C), (angle(A, C, K), 90), (angle(A, B, K), 90))
T = meet(F, M, C, E); ok('dq-5 T', (dist(M, F), dist(M, T)), between(M, F, T), (angle(F, E, T), 90))
assert side(E, B, C) * side(K, B, C) > 0
Fig('dq-5', 'Dây BC cố định của đường tròn (O), A trên cung lớn, đường kính AK. E, F là hình chiếu của C, B trên AK; AD vuông góc với BC tại D; M là trung điểm của BC. Đường tròn tâm M đi qua D, E, F.', h=390)\
    .pts(A=A, B=B, C=C, O=O, K=K, E=E, F=F, M=M, D=D).circ('O', 5, GREY, 1.4).seg('A-B B-C C-A A-K A-D').seg('C-E B-F O-M C-K', GREY, 1.6)\
    .seg('D-E', BLUE, 2).circ(M, dist(M, D), GREEN, 1.8, True).tick('B-M M-C').right('A D C', 'C E A', 'B F K', 'O M C')

# BT4 (dq-6): tiếp tuyến AB, đường kính BC, I trên đoạn CO, AI cắt (O) tại D, E; H trung điểm DE; qua E song song AO cắt BC tại K
R = 3; B, C = (0, 3), (0, -3); A = (4, 3); I = at(C, O, .5); D, E = cut(A, I, O, R); H = mid(D, E)
K = meet(E, add(E, sub(O, A)), B, C)
ok('dq-6', *concyc(A, B, O, H), (dist(A, B) ** 2, dist(A, D) * dist(A, E)), (dist(A, B) / dist(A, E), dist(B, D) / dist(B, E)),
   (dist(I, H) * dist(I, A), dist(I, O) * dist(I, B)), (dist(I, D) * dist(I, E), dist(I, B) * dist(I, C)), (angle(I, D, B), angle(I, C, E)),
   (dist(I, K) / dist(I, O), dist(I, E) / dist(I, A)), (dist(I, H) / dist(I, D), dist(I, K) / dist(I, C)), (cr(H, K, D, C), 0),
   between(H, A, I), between(I, D, E), between(K, I, C), between(I, C, O), between(H, I, D), between(O, I, B), between(D, A, E),
   (angle(I, H, O), 90), (dist(A, D) * dist(A, E), dist(A, O) ** 2 - R * R))
Fig('dq-6', 'Tiếp tuyến AB của đường tròn (O), đường kính BC, điểm I trên đoạn CO. Đường thẳng AI cắt đường tròn tại D và E, H là trung điểm của DE. Đường thẳng qua E song song với AO cắt BC tại K.', h=430)\
    .pts(A=A, B=B, C=C, O=O, I=I, D=D, E=E, H=H, K=K).circ('O', R).seg('A-B B-C A-E A-O').seg('O-H B-D B-E', GREY, 1.6)\
    .seg('E-K', BLUE, 2).hi('H-K D-C').right('A B O', 'O H A')
