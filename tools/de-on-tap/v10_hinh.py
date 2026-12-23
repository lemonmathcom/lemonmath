"""Bài IV (hình học không gian thực tế + hình học phẳng với đường tròn) và Bài V (tối ưu) của đề ôn thi vào 10."""
from common import *

G = 'g9/'


def khong_gian(r, k):
    """Ý 1 của Bài IV (1 điểm): đề, đáp số, lời giải."""
    v = k % 3
    if v == 0:
        rad = r.choice([F(1, 2), F(3, 5), F(4, 5), 1]); h = r.choice([F(6, 5), F(3, 2), 2, F(5, 2)])
        q = r.choice([20, 25, 40, 50])
        V = F(314, 100) * rad * rad * h
        L = V * 1000
        t = L / q
        return ('1) Một bồn chứa nước dạng hình trụ có bán kính đáy $%s$ m và chiều cao $%s$ m (bỏ qua độ dày thành bồn). '
                'a) Tính thể tích của bồn (lấy $\\pi\\approx 3{,}14$). b) Một máy bơm mỗi phút bơm được $%d$ lít nước vào bồn. '
                'Hỏi sau bao nhiêu phút thì bồn đầy nước (lúc đầu bồn không có nước)?' % (d(rad), d(h), q),
                'a) $%s\\text{ m}^3$; b) $%s$ phút' % (d(V), d(t)),
                '1) a) Thể tích của bồn là $V=\\pi r^2h\\approx 3{,}14\\cdot %s^2\\cdot %s=%s\\ (\\text{m}^3)$. ($0{,}5$ điểm)\n\n'
                'b) Đổi $%s\\text{ m}^3=%s$ lít. Thời gian bơm đầy bồn là $%s:%d=%s$ (phút). ($0{,}5$ điểm)'
                % (d(rad), d(h), d(V), d(V), d(L), d(L), q, d(t)))
    if v == 1:
        rad = r.choice([2, 3]); h = r.choice([F(3, 2), 3, F(9, 4)]) if rad == 2 else r.choice([1, 2, F(4, 3)])
        V = F(314, 100) * rad * rad * h / 3
        cap = r.choice([4, 5, 6])
        trips = -(-V // cap)
        return ('1) Một đống cát có dạng hình nón với bán kính đáy $%s$ m và chiều cao $%s$ m. '
                'a) Tính thể tích đống cát (lấy $\\pi\\approx 3{,}14$). b) Mỗi chuyến xe chở được $%d\\text{ m}^3$ cát. '
                'Cần ít nhất bao nhiêu chuyến xe để chở hết đống cát?' % (d(rad), fr(h) if F(h).denominator == 3 else d(h), cap),
                'a) $%s\\text{ m}^3$; b) $%d$ chuyến' % (d(V), trips),
                '1) a) Thể tích đống cát là $V=\\dfrac{1}{3}\\pi r^2h\\approx\\dfrac{1}{3}\\cdot 3{,}14\\cdot %s^2\\cdot %s=%s\\ (\\text{m}^3)$. ($0{,}5$ điểm)\n\n'
                'b) Ta có $%s:%d\\approx %s$. Vì số chuyến là số tự nhiên nên cần ít nhất $%d$ chuyến xe. ($0{,}5$ điểm)'
                % (d(rad), fr(h) if F(h).denominator == 3 else d(h), d(V), d(V), cap, d(V / cap, 2), trips))
    rad = r.choice([3, 6, 9, 12])
    S = F(314, 100) * 4 * rad * rad
    V = F(314, 100) * 4 * rad ** 3 / 3
    return ('1) Một quả bóng dạng hình cầu có bán kính $%d$ cm. a) Tính diện tích bề mặt quả bóng (lấy $\\pi\\approx 3{,}14$). '
            'b) Tính thể tích của quả bóng.' % rad,
            'a) $%s\\text{ cm}^2$; b) $%s\\text{ cm}^3$' % (d(S), d(V)),
            '1) a) Diện tích mặt cầu là $S=4\\pi R^2\\approx 4\\cdot 3{,}14\\cdot %d^2=%s\\ (\\text{cm}^2)$. ($0{,}5$ điểm)\n\n'
            'b) Thể tích hình cầu là $V=\\dfrac{4}{3}\\pi R^3\\approx\\dfrac{4}{3}\\cdot 3{,}14\\cdot %d^3=%s\\ (\\text{cm}^3)$. ($0{,}5$ điểm)'
            % (rad, d(S), rad, d(V)))


def T1(r):
    return ('Cho tam giác nhọn $ABC$ $(AB<AC)$ nội tiếp đường tròn $(O)$. Hai đường cao $BE$, $CF$ của tam giác cắt nhau tại $H$.\n\n'
            'a) Chứng minh bốn điểm $B$, $C$, $E$, $F$ cùng thuộc một đường tròn.\n\n'
            'b) Chứng minh $AE\\cdot AC=AF\\cdot AB$.\n\n'
            'c) Đường thẳng $AH$ cắt $BC$ tại $K$. Chứng minh $KA$ là tia phân giác của góc $EKF$.',
            'a) Ta có $\\widehat{BEC}=\\widehat{BFC}=90^\\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BC$. Vậy $B$, $C$, $E$, $F$ cùng thuộc một đường tròn. ($1$ điểm)\n\n'
            'b) Xét $\\triangle AEB$ và $\\triangle AFC$ có: $\\widehat{A}$ chung, $\\widehat{AEB}=\\widehat{AFC}=90^\\circ$. '
            'Do đó $\\triangle AEB\\backsim\\triangle AFC$ (g.g), suy ra $\\dfrac{AE}{AF}=\\dfrac{AB}{AC}$, tức là $AE\\cdot AC=AF\\cdot AB$. ($1$ điểm)\n\n'
            'c) $H$ là trực tâm nên $AK\\perp BC$. Tứ giác $BFHK$ có $\\widehat{BFH}+\\widehat{BKH}=90^\\circ+90^\\circ=180^\\circ$ nên nội tiếp, suy ra $\\widehat{HKF}=\\widehat{HBF}$ (hai góc nội tiếp cùng chắn cung $HF$). '
            'Tương tự, tứ giác $CEHK$ nội tiếp nên $\\widehat{HKE}=\\widehat{HCE}$. '
            'Tứ giác $BCEF$ nội tiếp (câu a) nên $\\widehat{EBF}=\\widehat{ECF}$ (cùng chắn cung $EF$), tức là $\\widehat{HBF}=\\widehat{HCE}$. '
            'Do đó $\\widehat{HKF}=\\widehat{HKE}$, nên $KA$ là tia phân giác của góc $EKF$. ($1$ điểm)')


def T2(r):
    R, AB, OA = r.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15)])
    BC = F(2 * AB * R, OA)
    AH = F(AB * AB, OA)
    return ('Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Từ $A$ kẻ hai tiếp tuyến $AB$, $AC$ với $(O)$ ($B$, $C$ là các tiếp điểm). Gọi $H$ là giao điểm của $AO$ và $BC$.\n\n'
            'a) Chứng minh bốn điểm $A$, $B$, $O$, $C$ cùng thuộc một đường tròn.\n\n'
            'b) Chứng minh $AO\\perp BC$. Biết $R=%d$ cm và $OA=%d$ cm, tính độ dài các đoạn $AB$ và $BC$.\n\n'
            'c) Kẻ đường kính $BD$ của $(O)$; đường thẳng $AD$ cắt $(O)$ tại điểm thứ hai $E$. Chứng minh $AE\\cdot AD=AH\\cdot AO$ và $\\widehat{AEH}=\\widehat{AOD}$.' % (R, OA),
            'a) Vì $AB$, $AC$ là tiếp tuyến nên $\\widehat{ABO}=\\widehat{ACO}=90^\\circ$. Do đó $B$, $C$ cùng thuộc đường tròn đường kính $AO$, tức là $A$, $B$, $O$, $C$ cùng thuộc một đường tròn. ($1$ điểm)\n\n'
            'b) Theo tính chất hai tiếp tuyến cắt nhau, $AB=AC$; lại có $OB=OC=R$. Do đó $AO$ là đường trung trực của $BC$, nên $AO\\perp BC$ tại $H$ và $BH=HC$.\n\n'
            'Tam giác $ABO$ vuông tại $B$: $AB=\\sqrt{OA^2-OB^2}=\\sqrt{%d^2-%d^2}=%d$ (cm). Đường cao $BH$: $BH=\\dfrac{AB\\cdot OB}{OA}=\\dfrac{%d\\cdot %d}{%d}=%s$ (cm), nên $BC=2BH=%s$ (cm). ($1$ điểm)\n\n'
            'c) $\\widehat{BED}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn) nên $BE\\perp AD$. Tam giác $ABD$ vuông tại $B$ (vì $AB\\perp OB$) có đường cao $BE$, nên $AB^2=AE\\cdot AD$. '
            'Tam giác $ABO$ vuông tại $B$ có đường cao $BH$, nên $AB^2=AH\\cdot AO$. Do đó $AE\\cdot AD=AH\\cdot AO$.\n\n'
            'Suy ra $\\dfrac{AE}{AO}=\\dfrac{AH}{AD}$. Xét $\\triangle AEH$ và $\\triangle AOD$ có $\\widehat{A}$ chung và $\\dfrac{AE}{AO}=\\dfrac{AH}{AD}$, nên $\\triangle AEH\\backsim\\triangle AOD$ (c.g.c). Vậy $\\widehat{AEH}=\\widehat{AOD}$. ($1$ điểm)'
            % (OA, R, AB, AB, R, OA, fr(F(AB * R, OA)) if F(AB * R, OA).denominator not in (1, 2, 4, 5, 10) else d(F(AB * R, OA)),
               fr(BC) if BC.denominator not in (1, 2, 4, 5, 10) else d(BC)))


def T3(r):
    return ('Cho đường tròn $(O)$ đường kính $AB$. Lấy điểm $C$ thuộc $(O)$ sao cho $CA<CB$. Kẻ $CH\\perp AB$ ($H$ thuộc $AB$). Gọi $E$, $F$ lần lượt là hình chiếu của $H$ trên $CA$, $CB$.\n\n'
            'a) Chứng minh tứ giác $CEHF$ là hình chữ nhật.\n\n'
            'b) Chứng minh $CE\\cdot CA=CF\\cdot CB$.\n\n'
            'c) Chứng minh tứ giác $AEFB$ nội tiếp một đường tròn.',
            'a) $\\widehat{ACB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn). Tứ giác $CEHF$ có $\\widehat{ECF}=\\widehat{CEH}=\\widehat{CFH}=90^\\circ$ nên là hình chữ nhật. ($1$ điểm)\n\n'
            'b) Tam giác $CHA$ vuông tại $H$ có đường cao $HE$ nên $CH^2=CE\\cdot CA$. Tam giác $CHB$ vuông tại $H$ có đường cao $HF$ nên $CH^2=CF\\cdot CB$. Do đó $CE\\cdot CA=CF\\cdot CB$. ($1$ điểm)\n\n'
            'c) Từ câu b), $\\dfrac{CE}{CB}=\\dfrac{CF}{CA}$. Xét $\\triangle CEF$ và $\\triangle CBA$ có $\\widehat{C}$ chung và $\\dfrac{CE}{CB}=\\dfrac{CF}{CA}$, nên $\\triangle CEF\\backsim\\triangle CBA$ (c.g.c), suy ra $\\widehat{CEF}=\\widehat{CBA}$.\n\n'
            'Do đó $\\widehat{AEF}+\\widehat{ABF}=\\widehat{AEF}+\\widehat{CEF}=180^\\circ$ (hai góc kề bù). Vậy tứ giác $AEFB$ nội tiếp. ($1$ điểm)')


def T4(r):
    return ('Cho tam giác $ABC$ vuông tại $A$ $(AB<AC)$, đường cao $AH$. Đường tròn đường kính $AH$ cắt $AB$, $AC$ lần lượt tại $M$, $N$ (khác $A$).\n\n'
            'a) Chứng minh tứ giác $AMHN$ là hình chữ nhật.\n\n'
            'b) Chứng minh $AM\\cdot AB=AN\\cdot AC$.\n\n'
            'c) Gọi $I$ là trung điểm của $BC$. Chứng minh $AI\\perp MN$.',
            'a) $\\widehat{AMH}=\\widehat{ANH}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AH$) và $\\widehat{MAN}=90^\\circ$, nên tứ giác $AMHN$ có ba góc vuông, là hình chữ nhật. ($1$ điểm)\n\n'
            'b) Tam giác $AHB$ vuông tại $H$ có đường cao $HM$ nên $AH^2=AM\\cdot AB$. Tam giác $AHC$ vuông tại $H$ có đường cao $HN$ nên $AH^2=AN\\cdot AC$. Do đó $AM\\cdot AB=AN\\cdot AC$. ($1$ điểm)\n\n'
            'c) Bốn điểm $A$, $M$, $H$, $N$ cùng thuộc đường tròn đường kính $AH$ nên $\\widehat{AMN}=\\widehat{AHN}$ (cùng chắn cung $AN$). '
            'Trong tam giác $AHC$ vuông tại $H$ có $HN\\perp AC$ nên $\\widehat{AHN}=\\widehat{ACB}$ (cùng phụ với $\\widehat{HAC}$). Do đó $\\widehat{AMN}=\\widehat{ACB}$.\n\n'
            '$AI$ là đường trung tuyến ứng với cạnh huyền nên $IA=IC$, suy ra $\\widehat{IAC}=\\widehat{ACB}$. '
            'Tam giác $AMN$ vuông tại $A$ nên $\\widehat{ANM}=90^\\circ-\\widehat{AMN}=90^\\circ-\\widehat{ACB}$. '
            'Do đó $\\widehat{IAN}+\\widehat{ANM}=90^\\circ$, nên $AI\\perp MN$. ($1$ điểm)')


def T5(r):
    return ('Cho đường tròn $(O; R)$ và điểm $M$ nằm ngoài đường tròn. Kẻ tiếp tuyến $MA$ ($A$ là tiếp điểm) và cát tuyến $MBC$ không đi qua $O$ ($B$ nằm giữa $M$ và $C$). Gọi $I$ là trung điểm của $BC$.\n\n'
            'a) Chứng minh bốn điểm $M$, $A$, $O$, $I$ cùng thuộc một đường tròn.\n\n'
            'b) Chứng minh $MA^2=MB\\cdot MC$.\n\n'
            'c) Gọi $H$ là hình chiếu của $A$ trên $MO$. Chứng minh tứ giác $BHOC$ nội tiếp.',
            'a) $I$ là trung điểm của dây $BC$ không đi qua tâm nên $OI\\perp BC$, tức $\\widehat{MIO}=90^\\circ$. Lại có $\\widehat{MAO}=90^\\circ$. Do đó $A$, $I$ cùng thuộc đường tròn đường kính $MO$. ($1$ điểm)\n\n'
            'b) Tam giác $MAO$ vuông tại $A$: $MA^2=MO^2-R^2$. Mặt khác $MB\\cdot MC=(MI-IB)(MI+IB)=MI^2-IB^2$. '
            'Theo định lí Pythagore, $MI^2=MO^2-OI^2$ và $IB^2=R^2-OI^2$, nên $MB\\cdot MC=MO^2-R^2$. Vậy $MA^2=MB\\cdot MC$. ($1$ điểm)\n\n'
            'c) Tam giác $MAO$ vuông tại $A$ có đường cao $AH$ nên $MA^2=MH\\cdot MO$. Kết hợp câu b): $MH\\cdot MO=MB\\cdot MC$, suy ra $\\dfrac{MH}{MC}=\\dfrac{MB}{MO}$.\n\n'
            'Xét $\\triangle MHB$ và $\\triangle MCO$ có $\\widehat{M}$ chung và $\\dfrac{MH}{MC}=\\dfrac{MB}{MO}$, nên $\\triangle MHB\\backsim\\triangle MCO$ (c.g.c), suy ra $\\widehat{MHB}=\\widehat{MCO}$. '
            'Do đó $\\widehat{BHO}+\\widehat{BCO}=(180^\\circ-\\widehat{MHB})+\\widehat{MCO}=180^\\circ$. Vậy tứ giác $BHOC$ nội tiếp. ($1$ điểm)')


def T6(r):
    return ('Cho đường tròn $(O)$ đường kính $AB$. Dây $CD$ vuông góc với $AB$ tại $H$ ($H$ nằm giữa $O$ và $B$). Lấy điểm $M$ thuộc cung nhỏ $AC$ ($M$ khác $A$, $C$); $BM$ cắt $CD$ tại $K$.\n\n'
            'a) Chứng minh tứ giác $AHKM$ nội tiếp.\n\n'
            'b) Chứng minh $BK\\cdot BM=BH\\cdot BA$.\n\n'
            'c) Chứng minh $BC^2=BK\\cdot BM$.',
            'a) $\\widehat{AMB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn) nên $\\widehat{AMK}=90^\\circ$; lại có $\\widehat{AHK}=90^\\circ$. '
            'Tứ giác $AHKM$ có $\\widehat{AMK}+\\widehat{AHK}=180^\\circ$ nên nội tiếp. ($1$ điểm)\n\n'
            'b) Xét $\\triangle BHK$ và $\\triangle BMA$ có $\\widehat{B}$ chung, $\\widehat{BHK}=\\widehat{BMA}=90^\\circ$, nên $\\triangle BHK\\backsim\\triangle BMA$ (g.g). '
            'Suy ra $\\dfrac{BH}{BM}=\\dfrac{BK}{BA}$, tức là $BK\\cdot BM=BH\\cdot BA$. ($1$ điểm)\n\n'
            'c) $\\widehat{ACB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn) và $CH\\perp AB$, nên trong tam giác vuông $ACB$ ta có $BC^2=BH\\cdot BA$. Kết hợp câu b) được $BC^2=BK\\cdot BM$. ($1$ điểm)')


def T7(r):
    return ('Cho nửa đường tròn $(O)$ đường kính $AB$ và tiếp tuyến $Ax$ cùng phía với nửa đường tròn. Lấy điểm $C$ trên nửa đường tròn ($C$ khác $A$, $B$); tia $BC$ cắt $Ax$ tại $D$. Gọi $E$ là trung điểm của $AD$.\n\n'
            'a) Chứng minh $AC\\perp BD$ và $AD^2=DC\\cdot DB$.\n\n'
            'b) Chứng minh $EC$ là tiếp tuyến của nửa đường tròn $(O)$.\n\n'
            'c) Chứng minh tứ giác $AECO$ nội tiếp và $OE\\perp AC$.',
            'a) $\\widehat{ACB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn) nên $AC\\perp BD$. Tam giác $DAB$ vuông tại $A$ (vì $Ax\\perp AB$) có đường cao $AC$ nên $AD^2=DC\\cdot DB$. ($1$ điểm)\n\n'
            'b) Tam giác $ACD$ vuông tại $C$ có $CE$ là trung tuyến ứng với cạnh huyền nên $EC=EA$. Lại có $OC=OA$, $OE$ chung, nên $\\triangle OCE=\\triangle OAE$ (c.c.c). '
            'Suy ra $\\widehat{OCE}=\\widehat{OAE}=90^\\circ$, tức $EC\\perp OC$ tại $C$. Vậy $EC$ là tiếp tuyến của $(O)$. ($1$ điểm)\n\n'
            'c) Tứ giác $AECO$ có $\\widehat{OAE}+\\widehat{OCE}=180^\\circ$ nên nội tiếp. $OE$ là đường trung bình của tam giác $ABD$ ($O$, $E$ là trung điểm của $AB$, $AD$) nên $OE\\parallel BD$. '
            'Mà $AC\\perp BD$ nên $OE\\perp AC$. ($1$ điểm)')


def T8(r):
    R = r.choice([3, 6, 9, 12])
    arc = F(314, 100) * 2 * R / 3
    S = F(R * R, 2)
    return ('Cho đường tròn $(O; R)$ đường kính $AB$, với $R=%d$ cm. Gọi $C$ là trung điểm của $OA$; dây $MN$ vuông góc với $AB$ tại $C$.\n\n'
            'a) Chứng minh tứ giác $AMON$ là hình thoi.\n\n'
            'b) Chứng minh tam giác $AMO$ đều. Tính độ dài dây $MN$ và diện tích tứ giác $AMON$.\n\n'
            'c) Tính độ dài cung nhỏ $MN$ (lấy $\\pi\\approx 3{,}14$).' % R,
            'a) $OC\\perp MN$ nên $C$ là trung điểm của dây $MN$. Tứ giác $AMON$ có hai đường chéo $AO$, $MN$ cắt nhau tại trung điểm $C$ của mỗi đường và vuông góc với nhau, nên là hình thoi. ($1$ điểm)\n\n'
            'b) $AMON$ là hình thoi nên $AM=OM=R=OA$, do đó tam giác $AMO$ đều. Đường cao $MC=\\dfrac{R\\sqrt3}{2}$, nên $MN=2MC=R\\sqrt3=%d\\sqrt3$ (cm). '
            'Diện tích hình thoi: $S=\\dfrac{1}{2}AO\\cdot MN=\\dfrac{1}{2}\\cdot %d\\cdot %d\\sqrt3=%s\\sqrt3\\ (\\text{cm}^2)$. ($1$ điểm)\n\n'
            'c) Tam giác $AMO$, $ANO$ đều nên $\\widehat{MOA}=\\widehat{NOA}=60^\\circ$, do đó $\\widehat{MON}=120^\\circ$. '
            'Độ dài cung nhỏ $MN$ là $l=\\dfrac{\\pi R\\cdot 120}{180}\\approx\\dfrac{3{,}14\\cdot %d\\cdot 120}{180}=%s$ (cm). ($1$ điểm)'
            % (R, R, R, d(S), R, d(arc)))


TEMPLATES = [T1, T2, T3, T4, T5, T6, T7, T8, T2, T8]


def bai4(p, k):
    r = p.rng
    q1, a1, s1 = khong_gian(r, k)
    q2, s2 = TEMPLATES[(k - 1) % len(TEMPLATES)](r)
    p.tl(G + 'review-circle-geometry', 'Hình học không gian thực tế; đường tròn', ['TH', 'TH', 'VD', 'VDC'], '4,0',
         q1 + '\n\n2) ' + q2, '1) %s. 2) Xem lời giải.' % a1, s1 + '\n\n2) ' + s2)


# ---------- Bài V: tối ưu ----------
def bai5(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        L = 4 * r.randint(8, 25)
        x0, y0, S = L // 4, L // 2, L * L // 8
        q = ('Bác Minh có $%d$ m lưới để rào một mảnh vườn hình chữ nhật; một cạnh của mảnh vườn dựa vào bức tường dài nên không cần rào. '
             'Hỏi bác nên rào mảnh vườn có kích thước như thế nào để diện tích mảnh vườn lớn nhất?' % L)
        s = ('Gọi độ dài cạnh vuông góc với bức tường là $x$ (m), $0<x<%s$. Cạnh song song với bức tường dài $%d-2x$ (m).\n\n'
             'Diện tích mảnh vườn là $S=x(%d-2x)=-2x^2+%dx=-2(x-%d)^2+%d\\le %d$.\n\n'
             'Dấu bằng xảy ra khi $x=%d$. Vậy bác nên rào mảnh vườn có hai cạnh vuông góc với tường dài $%d$ m và cạnh song song với tường dài $%d$ m; khi đó diện tích lớn nhất là $%d\\text{ m}^2$. ($0{,}5$ điểm)'
             % (d(F(L, 2)), L, L, L, x0, S, S, x0, x0, y0, S))
        a = 'Kích thước $%d$ m và $%d$ m, diện tích lớn nhất $%d\\text{ m}^2$' % (x0, y0, S)
    elif v == 1:
        R = r.choice([5, 10]); m_ = r.choice([80, 100, 120]); x0 = r.randint(1, (m_ - 40) // 20)
        Q = R * (m_ - 20 * x0) // 10
        P = r.choice([200, 220, 250, 300]); N = P - m_
        a2, b2, c2 = -10 * R, m_ * R - 10 * Q, m_ * Q
        top = c2 + b2 * x0 + a2 * x0 * x0
        q = ('Một cửa hàng nhập áo với giá $%d$ nghìn đồng một chiếc và bán với giá $%d$ nghìn đồng một chiếc thì mỗi tháng bán được $%d$ chiếc. '
             'Cửa hàng ước tính: cứ giảm giá bán mỗi chiếc $10$ nghìn đồng thì mỗi tháng bán thêm được $%d$ chiếc. '
             'Hỏi cửa hàng nên bán mỗi chiếc áo với giá bao nhiêu để lợi nhuận mỗi tháng lớn nhất?' % (N, P, Q, R))
        s = ('Gọi $x$ là số lần giảm giá $10$ nghìn đồng ($x\\ge 0$). Giá bán là $%d-10x$ (nghìn đồng), số áo bán được là $%d+%dx$ (chiếc).\n\n'
             'Lợi nhuận mỗi tháng là $T=(%d-10x-%d)(%d+%dx)=(%d-10x)(%d+%dx)=%dx^2+%dx+%s$ (nghìn đồng).\n\n'
             'Ta có $T=%s-%d(x-%d)^2\\le %s$, dấu bằng xảy ra khi $x=%d$.\n\n'
             'Vậy cửa hàng nên bán mỗi chiếc áo với giá $%d$ nghìn đồng; khi đó lợi nhuận lớn nhất là $%s$ nghìn đồng mỗi tháng. ($0{,}5$ điểm)'
             % (P, Q, R, P, N, Q, R, m_, Q, R, a2, b2, n(c2), n(top), -a2, x0, n(top), x0, P - 10 * x0, n(top)))
        a = 'Giá bán $%d$ nghìn đồng một chiếc' % (P - 10 * x0)
    else:
        side = r.choice([10, 12, 15, 20, 25]); S = side * side; c = r.choice([50, 60, 80, 100])
        q = ('Một mảnh đất hình chữ nhật có diện tích $%s\\text{ m}^2$. Người ta rào xung quanh mảnh đất, mỗi mét rào có giá $%d$ nghìn đồng. '
             'Tìm kích thước của mảnh đất để chi phí rào là ít nhất và tính chi phí đó.' % (n(S), c))
        s = ('Gọi chiều dài một cạnh là $x$ (m), $x>0$; cạnh còn lại dài $\\dfrac{%s}{x}$ (m). Chu vi mảnh đất là $C=2\\left(x+\\dfrac{%s}{x}\\right)$.\n\n'
             'Ta có $x+\\dfrac{%s}{x}-%d=\\dfrac{x^2-%dx+%s}{x}=\\dfrac{(x-%d)^2}{x}\\ge 0$, nên $C\\ge 2\\cdot %d=%d$ (m). Dấu bằng xảy ra khi $x=%d$.\n\n'
             'Vậy mảnh đất là hình vuông cạnh $%d$ m; chi phí rào ít nhất là $%d\\cdot %d=%s$ (nghìn đồng). ($0{,}5$ điểm)'
             % (n(S), n(S), n(S), 2 * side, 2 * side, n(S), side, 2 * side, 4 * side, side, side, 4 * side, c, n(4 * side * c)))
        a = 'Hình vuông cạnh $%d$ m, chi phí $%s$ nghìn đồng' % (side, n(4 * side * c))
    p.tl(G + 'inequalities-and-properties', 'Bài toán tối ưu thực tế', ['VDC'], '0,5', q, a, s)
