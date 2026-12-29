"""15 đề giữa học kì II Toán 9 của các trường ở Hà Nội (chủ dự án gửi tuyển tập PDF ngày 25/12/2026, "đưa bộ đề này lên web").
Tuyển tập là của một giáo viên khác nên KHÔNG đăng lại tệp đó: mỗi đề của trường được gõ lại, ghi trường làm nguồn, lời giải do
Lemonmath viết và đã giải lại từng câu (đáp án của trường có chỗ sai thì sửa theo bài giải đúng). Hình vẽ lại ở gk2_hn9.py.
python3 tools/goi-luyen/gk2_hn9_de.py   -> ghi (hoặc ghi lại) 15 đề gkhnaa … gkhnao vào data/bo-sung-2612.json; chạy lại không trùng."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
DATA = os.path.join(ROOT, 'data', 'bo-sung-2612.json')
PAPERS = []
ADDED = '2026-12-29'

def img(name, alt, w=380):
    return '\n\n<img src="/assets/img/ngan-hang/gkhn-%s.svg" alt="%s" width="%d">' % (name, alt, w)

def table(*rows):
    return '\n\n<table>' + ''.join('<tr>' + ''.join('<td>%s</td>' % c for c in r) + '</tr>' for r in rows) + '</table>\n\n'

def paper(code, slug, title, info, parts, qs):
    """parts: [(nhãn phần, số câu)], qs: [(số câu, tên, bài học, mức, đề, đáp số, lời giải)]"""
    assert sum(n for _, n in parts) == len(qs), code
    doc = {'title': title, 'grade': 9, 'href': '/vi/tai-lieu/%s/' % slug, 'info': info, 'parts': [list(p) for p in parts],
           'labels': {}, 'added': ADDED}
    rows = []
    for i, (label, name, lesson, level, prompt, answer, solution) in enumerate(qs, 1):
        anchor = 'tl%d' % i; doc['labels'][anchor] = label
        rows.append({'code': code, 'anchor': anchor, 'type': 'tl', 'title': name, 'skill': name, 'lesson': lesson, 'levels': [level],
                     'prompt': prompt.strip(), 'options': [], 'answer': answer.strip(), 'solution': solution.strip(), 'variant': False})
    PAPERS.append((code, doc, rows))

SRC = ' Lời giải tham khảo do LemonMath biên soạn, đã giải lại từng câu và đối chiếu với hướng dẫn chấm của trường.'
OWN = ' Tài liệu gốc không kèm hướng dẫn chấm, lời giải do LemonMath biên soạn.'

# =====================================================================================================================
# Đề 1 · THCS Phúc Lợi (Long Biên) 2024–2025
st1 = r'Đánh giá kết quả học tập trong Học kì I của 40 học sinh lớp 8A được thống kê trong bảng sau.' + table(
    ['Mức', 'Tốt', 'Khá', 'Đạt', 'Chưa đạt'], ['Số học sinh', '16', '11', '10', '3'])
st2 = (r'Mỗi công nhân trong một đội phải hoàn thành bài thi tay nghề (lí thuyết và thực hành) trong 120 phút. '
       r'Biểu đồ tần số ghép nhóm sau biểu diễn thời gian hoàn thành bài thi của các công nhân trong đội.' +
       img('phuc-loi-cot', 'Biểu đồ tần số ghép nhóm: nhóm 90 đến 95 phút có 3 người, 95 đến 100 có 5, 100 đến 105 có 6, 105 đến 110 có 7, 110 đến 115 có 9, 115 đến 120 có 10', 470))
geo1 = (r'Cho đường tròn $(O;R)$ và dây $BC$ không đi qua tâm $O$. Trên cung lớn $BC$ lấy điểm $A$ sao cho $AB<AC$ và tam giác $ABC$ nhọn. '
        r'Kẻ $BE\perp AC$ tại $E$, $CF\perp AB$ tại $F$, $BE$ cắt $CF$ tại $H$.')
fig1 = img('phuc-loi', 'Tam giác ABC nội tiếp đường tròn tâm O, hai đường cao BE và CF cắt nhau tại H, tia BE và CF cắt đường tròn tại P và Q')
moon = r'Mặt Trăng chuyển động quanh Trái Đất theo quỹ đạo coi như đường tròn bán kính khoảng 385 nghìn kilômét, với tốc độ không đổi. Mặt Trăng quay hết một vòng mất khoảng 27,3 ngày.'
paper('gkhnaa', 'toan-9-giua-hk2-phuc-loi-long-bien-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Phúc Lợi · Long Biên · 2024–2025 · Mã 901',
      'Trường THCS Phúc Lợi, quận Long Biên, Hà Nội · Ngày 21/03/2025 · 90 phút.' + SRC,
      [('Bài 1. Bảng tần số tương đối (2,5 điểm)', 3), ('Bài 2. Mẫu số liệu ghép nhóm (2 điểm)', 2), ('Bài 3. Xác suất (2 điểm)', 2), ('Bài 4. Thực tế và hình học (3,5 điểm)', 5)], [
    ('1', 'Lập bảng tần số tương đối', 'g9/relative-frequency-tables', 'NB', st1 + 'Lập bảng tần số tương đối của mẫu số liệu trên.',
     'Tốt 40%; Khá 27,5%; Đạt 25%; Chưa đạt 7,5%.',
     r'Cỡ mẫu là $n=16+11+10+3=40$. Tần số tương đối của mỗi mức bằng tần số chia cho 40:' + table(
        ['Mức', 'Tốt', 'Khá', 'Đạt', 'Chưa đạt', 'Cộng'], ['Tần số tương đối', '40%', '27,5%', '25%', '7,5%', '100%']) +
     r'Chẳng hạn $\dfrac{16}{40}\cdot100\%=40\%$ và $\dfrac{11}{40}\cdot100\%=27{,}5\%$.'),
    ('2', 'Vẽ biểu đồ hình quạt tròn', 'g9/relative-frequency-tables', 'TH', st1 + 'Vẽ biểu đồ hình quạt tròn biểu diễn các số liệu thống kê đó.',
     r'Bốn hình quạt có góc ở tâm $144^\circ$, $99^\circ$, $90^\circ$, $27^\circ$.',
     r'Mỗi phần trăm ứng với góc ở tâm $3{,}6^\circ$. Các hình quạt có góc ở tâm lần lượt là $40\cdot3{,}6^\circ=144^\circ$, $27{,}5\cdot3{,}6^\circ=99^\circ$, $25\cdot3{,}6^\circ=90^\circ$ và $7{,}5\cdot3{,}6^\circ=27^\circ$. '
     r'Vẽ một đường tròn, chia thành bốn hình quạt có các góc đó, ghi tên mức và tỉ lệ phần trăm vào từng phần.' +
     img('phuc-loi-quat', 'Biểu đồ hình quạt tròn: Tốt 40%, Khá 27,5%, Đạt 25%, Chưa đạt 7,5%', 420)),
    ('3', 'Kiểm tra một nhận định từ số liệu', 'g9/relative-frequency-tables', 'TH',
     st1 + 'Giáo viên chủ nhiệm thông báo: tỉ lệ học sinh đạt mức Tốt và Khá so với cả lớp là trên 67%. Thông báo đó có đúng không?',
     'Đúng, vì tỉ lệ đó là 67,5%.',
     r'Số học sinh đạt mức Tốt và Khá là $16+11=27$. Tỉ lệ so với cả lớp là $\dfrac{27}{40}\cdot100\%=67{,}5\%$. Vì $67{,}5\%>67\%$ nên thông báo của giáo viên chủ nhiệm là đúng.'),
    ('1', 'Lập bảng tần số ghép nhóm từ biểu đồ', 'g9/grouped-frequency-tables', 'NB', st2 + 'Lập bảng tần số ghép nhóm của mẫu số liệu với các nhóm $[90;95)$, $[95;100)$, …, $[115;120)$.',
     'Tần số lần lượt là 3; 5; 6; 7; 9; 10, cỡ mẫu 40.',
     r'Đọc chiều cao của từng cột trên biểu đồ:' + table(['Nhóm', '[90; 95)', '[95; 100)', '[100; 105)', '[105; 110)', '[110; 115)', '[115; 120)', 'Cộng'],
                                                       ['Tần số', '3', '5', '6', '7', '9', '10', '40'])),
    ('2', 'Đọc số liệu ghép nhóm theo điều kiện', 'g9/grouped-frequency-tables', 'TH', st2 + 'Có bao nhiêu công nhân đã hoàn thành bài thi trước khi hết giờ hơn 20 phút?',
     '8 công nhân.',
     r'Hoàn thành trước khi hết giờ hơn 20 phút nghĩa là thời gian làm bài ít hơn $120-20=100$ phút. Đó là các nhóm $[90;95)$ và $[95;100)$. Số công nhân là $3+5=8$.'),
    ('1', 'Không gian mẫu khi gieo xúc xắc', 'g9/random-experiments-sample-space', 'NB', 'Xét phép thử "Gieo một con xúc xắc một lần". Viết không gian mẫu của phép thử đó.',
     r'$\Omega=\{1;2;3;4;5;6\}$ (số chấm của mặt xuất hiện).',
     r'Kết quả của phép thử là số chấm trên mặt xuất hiện. Không gian mẫu là $\Omega=\{1;2;3;4;5;6\}$, gồm 6 kết quả có thể.'),
    ('2', 'Xác suất mặt có số chấm nguyên tố', 'g9/event-probability-experiments', 'TH',
     'Gieo một con xúc xắc cân đối và đồng chất một lần. Tính xác suất của biến cố "Mặt xuất hiện có số chấm là số nguyên tố".',
     r'$\dfrac12$',
     r'Có 6 kết quả đồng khả năng. Các số nguyên tố trong $1;2;\dots;6$ là $2;3;5$, nên có 3 kết quả thuận lợi. Xác suất cần tìm là $\dfrac36=\dfrac12$.'),
    ('1a', 'Quãng đường Mặt Trăng đi trong một ngày', 'g9/arc-length-sector-area', 'TH', moon + ' Tính quãng đường Mặt Trăng đi được sau một ngày (làm tròn kết quả đến hàng nghìn kilômét).',
     'Khoảng 89 000 km.',
     r'Một vòng quỹ đạo dài $2\pi\cdot385\,000$ km. Trong một ngày, Mặt Trăng đi được khoảng $\dfrac{2\pi\cdot385\,000}{27{,}3}\approx88\,609$ km, làm tròn là $89\,000$ km.'),
    ('1b', 'Tốc độ của Mặt Trăng', 'g9/arc-length-sector-area', 'VD', moon + ' Tính tốc độ của Mặt Trăng (làm tròn kết quả đến hàng đơn vị của mét trên giây).',
     'Khoảng 1026 m/s.',
     r'Đổi $385\,000$ km $=385\,000\,000$ m và $27{,}3$ ngày $=27{,}3\cdot24\cdot3600$ giây. Tốc độ của Mặt Trăng là $\dfrac{2\pi\cdot385\,000\,000}{27{,}3\cdot24\cdot3600}\approx1026$ m/s.'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo1 + ' Chứng minh bốn điểm $B,F,E,C$ cùng thuộc một đường tròn.',
     '$B,F,E,C$ cùng thuộc đường tròn đường kính $BC$.',
     fig1 + '\n\n' + r'Tam giác $BFC$ vuông tại $F$ nên $F$ thuộc đường tròn đường kính $BC$. Tam giác $BEC$ vuông tại $E$ nên $E$ cũng thuộc đường tròn đường kính $BC$. Vậy bốn điểm $B,F,E,C$ cùng thuộc đường tròn đường kính $BC$.'),
    ('2b', 'Tam giác đồng dạng và hai dây song song', 'g9/inscribed-angles', 'VD', geo1 + r' Tia $BE$ và tia $CF$ cắt đường tròn $(O)$ lần lượt tại $P$ và $Q$. Chứng minh $\Delta HEF\backsim\Delta HCB$ và $EF\parallel PQ$.',
     r'$\Delta HEF\backsim\Delta HCB$ (g.g) và $EF\parallel PQ$.',
     fig1 + '\n\n' + r'Tứ giác $BFEC$ nội tiếp (câu a) nên $\widehat{HEF}=\widehat{BEF}=\widehat{BCF}=\widehat{HCB}$ vì cùng chắn cung $BF$. Hai tam giác $HEF$ và $HCB$ còn có $\widehat{EHF}=\widehat{CHB}$ (đối đỉnh). Vậy $\Delta HEF\backsim\Delta HCB$ (g.g).'
     '\n\n' + r'Trong đường tròn $(O)$, $\widehat{BPQ}=\widehat{BCQ}$ vì cùng chắn cung $BQ$, tức là $\widehat{EPQ}=\widehat{HCB}$. Kết hợp với trên được $\widehat{HEF}=\widehat{HPQ}$. Hai góc này ở vị trí đồng vị nên $EF\parallel PQ$.'),
    ('2c', 'Chứng minh một bất đẳng thức hình học', 'g9/inscribed-angles', 'VDC', geo1 + r' Tia $BE$ và tia $CF$ cắt đường tròn $(O)$ lần lượt tại $P$ và $Q$. Chứng minh $\dfrac{PQ}{AH}<2$.',
     r'$PQ=2EF$ và $EF<AH$, nên $\dfrac{PQ}{AH}<2$.',
     fig1 + '\n\n' + r'Ta có $\widehat{AFH}=\widehat{AEH}=90^\circ$ nên $A,F,H,E$ cùng thuộc đường tròn đường kính $AH$. Dây $EF$ của đường tròn này không đi qua tâm, nên $EF<AH$.'
     '\n\n' + r'Trong $(O)$, $\widehat{BQC}=\widehat{BAC}$ vì cùng chắn cung $BC$. Xét tam giác $BHQ$: $\widehat{BQH}=\widehat{BQC}=\widehat{BAC}$ và $\widehat{BHQ}=\widehat{EHC}=90^\circ-\widehat{ACF}=\widehat{BAC}$ (tam giác $AFC$ vuông tại $F$). Do đó tam giác $BHQ$ cân tại $B$. Đường cao $BF$ đồng thời là trung tuyến, nên $F$ là trung điểm $HQ$. Tương tự, tam giác $CHP$ cân tại $C$ và $E$ là trung điểm $HP$.'
     '\n\n' + r'Vậy $EF$ là đường trung bình của tam giác $HPQ$, suy ra $PQ=2EF<2AH$, tức là $\dfrac{PQ}{AH}<2$.'),
])

# =====================================================================================================================
# Đề 2 · THCS Nhật Tân (Tây Hồ) 2024–2025
nt = '156 157 164 166 166 165 157 155 155 158 160 163 163 161 162 159 159 160 160 160 159 158 160 160 158 163 162 162 162 161 162 161 163 161 163 161 164 166 165 165'.split()
st = 'Đo chiều cao (đơn vị: cm) của 40 học sinh lớp 9A được kết quả sau.' + table(*[nt[i:i + 10] for i in range(0, 40, 10)])
AB2 = r'Cho hai biểu thức $A=\dfrac{x+16}{\sqrt x-1}$ và $B=\dfrac{x+1}{x-1}+\dfrac{1}{\sqrt x+1}$ với $x>0$, $x\ne1$.'
geo2 = (r'Cho tam giác $ABC$ có ba góc nhọn ($AB<AC$) nội tiếp đường tròn $(O;R)$, các đường cao $AD$, $BE$, $CF$. '
        r'Đường thẳng $EF$ cắt đường thẳng $BC$ tại $M$. Gọi $I$ là trung điểm của $BC$.')
fig2 = img('nhat-tan', 'Tam giác ABC nội tiếp đường tròn O với ba đường cao, EF cắt BC tại M, dây AG song song BC, các điểm H và K trên đường tròn, A, I, K thẳng hàng')
table2 = 'Nhà bạn Hà có một bàn ăn bằng gỗ, mặt bàn là hình tròn đường kính 80 cm.'
paper('gkhnab', 'toan-9-giua-hk2-nhat-tan-tay-ho-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Nhật Tân · Tây Hồ · 2024–2025',
      'Trường THCS Nhật Tân, quận Tây Hồ, Hà Nội · Năm học 2024–2025 · 120 phút.' + SRC,
      [('Bài I. Thống kê và xác suất (1,5 điểm)', 3), ('Bài II. Biểu thức chứa căn (1,5 điểm)', 3), ('Bài III. Lập phương trình, hệ phương trình (2,5 điểm)', 3),
       ('Bài IV. Thực tế và hình học (4 điểm)', 5), ('Bài V. Bài toán tối ưu (0,5 điểm)', 1)], [
    ('1a', 'Lập bảng tần số ghép nhóm', 'g9/grouped-frequency-tables', 'NB', st + 'Lập bảng tần số ghép nhóm với các nhóm $[155;158)$, $[158;161)$, $[161;164)$, $[164;167)$.',
     'Tần số lần lượt là 5; 12; 15; 8.',
     'Đếm số giá trị thuộc từng nhóm (đầu trái lấy, đầu phải không lấy):' + table(['Chiều cao (cm)', '[155; 158)', '[158; 161)', '[161; 164)', '[164; 167)', 'Cộng'], ['Số học sinh', '5', '12', '15', '8', '40']) +
     'Chẳng hạn nhóm $[155;158)$ gồm các giá trị 155; 155; 156; 157; 157.'),
    ('1b', 'Tần số tương đối của một nhóm', 'g9/grouped-frequency-tables', 'TH', st + 'Tính tần số tương đối của nhóm $[161;164)$.',
     '37,5%', r'Nhóm $[161;164)$ có 15 học sinh. Tần số tương đối là $\dfrac{15}{40}\cdot100\%=37{,}5\%$.'),
    ('2', 'Xác suất lấy bóng không màu đỏ', 'g9/event-probability-experiments', 'TH',
     'Trong túi có 6 quả bóng bàn cùng chất liệu, kích thước và khối lượng như nhau: hai quả màu đỏ đánh số 1; 2, hai quả màu trắng đánh số 3; 4, hai quả màu xanh đánh số 5; 6. Lấy ngẫu nhiên một quả bóng từ túi. Tính xác suất của biến cố A: "Không lấy được quả bóng màu đỏ".',
     r'$\dfrac23$', r'Các quả bóng như nhau nên 6 kết quả đồng khả năng, $\Omega=\{1;2;3;4;5;6\}$. Các kết quả thuận lợi cho $A$ là $3;4;5;6$. Vậy $P(A)=\dfrac46=\dfrac23$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB2 + ' Tính giá trị của biểu thức $A$ khi $x=9$.',
     r'$A=\dfrac{25}{2}$', r'$x=9$ thoả mãn điều kiện, $\sqrt9=3$. Thay vào được $A=\dfrac{9+16}{3-1}=\dfrac{25}{2}$.'),
    ('2', 'Rút gọn biểu thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB2 + ' Rút gọn biểu thức $B$.',
     r'$B=\dfrac{\sqrt x}{\sqrt x-1}$',
     r'Với $x>0$, $x\ne1$ ta có $x-1=(\sqrt x-1)(\sqrt x+1)$. Quy đồng mẫu: $$B=\dfrac{x+1+\sqrt x-1}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x(\sqrt x+1)}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x}{\sqrt x-1}.$$'),
    ('3', 'Giá trị nhỏ nhất của một thương', 'g9/inequalities-and-properties', 'VD', AB2 + r' Tìm giá trị nhỏ nhất của biểu thức $M=\dfrac AB$.',
     r'$\min M=8$ khi $x=16$.',
     r'Theo câu 2, $M=\dfrac{x+16}{\sqrt x-1}:\dfrac{\sqrt x}{\sqrt x-1}=\dfrac{x+16}{\sqrt x}=\sqrt x+\dfrac{16}{\sqrt x}$.'
     '\n\n' + r'Ta có $M-8=\dfrac{x-8\sqrt x+16}{\sqrt x}=\dfrac{(\sqrt x-4)^2}{\sqrt x}\ge0$, nên $M\ge8$. Dấu bằng xảy ra khi $\sqrt x=4$, tức $x=16$ (thoả mãn điều kiện). Vậy giá trị nhỏ nhất của $M$ là 8, đạt khi $x=16$.'),
    ('1', 'Bài toán chuyển động lập hệ phương trình', 'g9/simultaneous-equation-problems', 'TH',
     'Một ô tô dự định đi từ A đến B với vận tốc và thời gian xác định. Nếu ô tô chạy nhanh hơn 10 km/h thì đến nơi sớm hơn dự định 30 phút. Nếu ô tô chạy chậm hơn 10 km/h thì đến nơi muộn hơn dự định 45 phút. Tính vận tốc và thời gian dự định của ô tô.',
     'Vận tốc dự định 50 km/h, thời gian dự định 3 giờ.',
     r'Gọi vận tốc dự định là $x$ (km/h, $x>10$) và thời gian dự định là $y$ (giờ, $y>0{,}5$). Quãng đường $AB$ dài $xy$ km.'
     '\n\n' + r'Đi nhanh hơn 10 km/h thì hết $y-0{,}5$ giờ: $(x+10)(y-0{,}5)=xy$, tức $-0{,}5x+10y=5$. Đi chậm hơn 10 km/h thì hết $y+0{,}75$ giờ: $(x-10)(y+0{,}75)=xy$, tức $0{,}75x-10y=7{,}5$.'
     '\n\n' + r'Cộng hai phương trình được $0{,}25x=12{,}5$, nên $x=50$. Thay vào được $10y=5+25=30$, nên $y=3$. Hai giá trị thoả mãn điều kiện. Vậy ô tô dự định đi với vận tốc 50 km/h trong 3 giờ.'),
    ('2', 'Bài toán chở hàng lập phương trình', 'g9/g9-equation-word-problems', 'TH',
     'Một đội xe dự định chở 60 tấn hàng, mỗi xe chở như nhau. Lúc sắp khởi hành có 3 xe được điều đi làm việc khác, nên mỗi xe còn lại phải chở thêm 1 tấn so với dự định mới hết số hàng. Tính số xe lúc đầu của đội.',
     '15 xe.',
     r'Gọi số xe lúc đầu là $x$ (xe, $x\in\mathbb N$, $x>3$). Theo dự định mỗi xe chở $\dfrac{60}{x}$ tấn, thực tế mỗi xe chở $\dfrac{60}{x-3}$ tấn. Ta có phương trình $\dfrac{60}{x-3}-\dfrac{60}{x}=1$.'
     '\n\n' + r'Nhân hai vế với $x(x-3)$ được $180=x^2-3x$, hay $x^2-3x-180=0$. Phương trình có hai nghiệm $x=15$ (thoả mãn) và $x=-12$ (loại). Vậy lúc đầu đội có 15 xe.'),
    ('3', 'Tìm tham số để bất phương trình có nghiệm cho trước', 'g9/linear-inequalities-one-unknown', 'VD', r'Cho bất phương trình bậc nhất ẩn $x$: $4x+m^2-4m\le0$. Tìm $m$ để bất phương trình nhận $x=1$ làm nghiệm.',
     '$m=2$', r'$x=1$ là nghiệm khi $4+m^2-4m\le0$, tức $(m-2)^2\le0$. Vì $(m-2)^2\ge0$ với mọi $m$ nên phải có $(m-2)^2=0$. Vậy $m=2$.'),
    ('1a', 'Diện tích mặt bàn hình tròn', 'g9/arc-length-sector-area', 'NB', table2 + r' Tính diện tích gỗ làm mặt bàn (lấy $\pi\approx3{,}14$).',
     '5024 cm²', r'Bán kính mặt bàn là $80:2=40$ cm. Diện tích mặt bàn là $S=\pi R^2\approx3{,}14\cdot40^2=5024$ (cm²).'),
    ('1b', 'Chi phí làm mặt bàn mở rộng', 'g9/arc-length-sector-area', 'VD',
     table2 + r' Bố bạn Hà lắp thêm trục xoay thông minh, xoay ra thì diện tích mặt bàn tăng thêm 25% so với ban đầu. Giá chiếc bàn tính theo diện tích mặt bàn, 2 500 000 đồng mỗi mét vuông. Tính số tiền bố bạn Hà cần chuẩn bị (lấy $\pi\approx3{,}14$, làm tròn diện tích đến hàng phần trăm của mét vuông).',
     'Khoảng 1 575 000 đồng.',
     r'Diện tích mặt bàn sau khi mở rộng là $5024+5024\cdot25\%=6280$ cm² $=0{,}628$ m² $\approx0{,}63$ m².'
     '\n\n' + r'Số tiền cần chuẩn bị khoảng $0{,}63\cdot2\,500\,000=1\,575\,000$ đồng.'
     '\n\n' + 'Hướng dẫn chấm của trường ghi 9 420 000 đồng, do lấy đơn giá 150 000 đồng cho mỗi 100 cm². Bài giải ở đây theo đúng đơn giá trong đề.'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo2 + ' Chứng minh bốn điểm $B,F,E,C$ cùng thuộc một đường tròn.',
     '$B,F,E,C$ thuộc đường tròn đường kính $BC$.',
     fig2 + '\n\n' + r'Tam giác $BFC$ vuông tại $F$ và tam giác $BEC$ vuông tại $E$, cùng có cạnh huyền $BC$. Do đó $F$ và $E$ cùng thuộc đường tròn đường kính $BC$. Vậy bốn điểm $B,F,E,C$ cùng thuộc đường tròn đường kính $BC$, tâm $I$.'),
    ('2b', 'Hệ thức tích và góc bằng nhau', 'g9/cyclic-quadrilaterals', 'VD', geo2 + r' Chứng minh $MF\cdot ME=MB\cdot MC$ và $\widehat{FEI}=\widehat{BAC}$.',
     r'$\Delta MBE\backsim\Delta MFC$ nên $MF\cdot ME=MB\cdot MC$; $\widehat{FEI}=\widehat{BAC}$.',
     fig2 + '\n\n' + r'Tứ giác $BFEC$ nội tiếp nên $\widehat{BEF}=\widehat{BCF}$ (cùng chắn cung $BF$), tức $\widehat{MEB}=\widehat{MCF}$. Hai tam giác $MBE$ và $MFC$ có chung góc $M$, nên $\Delta MBE\backsim\Delta MFC$ (g.g). Suy ra $\dfrac{MB}{MF}=\dfrac{ME}{MC}$, hay $MF\cdot ME=MB\cdot MC$.'
     '\n\n' + r'$I$ là tâm đường tròn qua $B,F,E,C$ nên $IE=IC$, tam giác $IEC$ cân tại $I$ và $\widehat{IEC}=\widehat{ACB}$. Tứ giác $BFEC$ nội tiếp nên $\widehat{AEF}=\widehat{ABC}$ (góc ngoài bằng góc trong đối diện). Do đó $\widehat{FEI}=180^\circ-\widehat{AEF}-\widehat{IEC}=180^\circ-\widehat{ABC}-\widehat{ACB}=\widehat{BAC}$.'),
    ('2c', 'Chứng minh ba điểm thẳng hàng', 'g9/cyclic-quadrilaterals', 'VDC',
     geo2 + r' Đường thẳng qua $A$ song song với $BC$ cắt $(O)$ tại $G$ khác $A$. Tia $GD$ cắt $(O)$ tại $H$ khác $G$, tia $MH$ cắt $(O)$ tại $K$ khác $H$. Chứng minh $A,I,K$ thẳng hàng.',
     '$A,I,K$ thẳng hàng.',
     fig2 + '\n\n' + r'Bước 1: $MD\cdot MI=MB\cdot MC$. Tứ giác $AFDC$ nội tiếp đường tròn đường kính $AC$ nên $\widehat{FDB}=\widehat{BAC}$. Theo câu b, $\widehat{FEI}=\widehat{BAC}$. Vậy $\widehat{MDF}=\widehat{MEI}$. Hai tam giác $MDF$ và $MEI$ có chung góc $M$ nên đồng dạng, suy ra $MD\cdot MI=MF\cdot ME=MB\cdot MC$.'
     '\n\n' + r'Bước 2: $MH\cdot MK=MB\cdot MC$. Hai tam giác $MBK$ và $MHC$ có chung góc $M$ và $\widehat{MKB}=\widehat{MCH}$ (cùng chắn cung $BH$), nên đồng dạng. Suy ra $MH\cdot MK=MB\cdot MC$.'
     '\n\n' + r'Bước 3: Từ hai bước trên, $MD\cdot MI=MH\cdot MK$, tức $\dfrac{MD}{MK}=\dfrac{MH}{MI}$. Hai tam giác $MDH$ và $MKI$ có chung góc $M$ nên đồng dạng (c.g.c), do đó $\widehat{MKI}=\widehat{MDH}$.'
     '\n\n' + r'Bước 4: Vì $AG\parallel BC$ nên $\widehat{MDH}=\widehat{AGH}$ (đồng vị). Trong $(O)$, $\widehat{AGH}=\widehat{AKH}$ (cùng chắn cung $AH$). Điểm $H$ nằm giữa $M$ và $K$ nên $\widehat{AKH}=\widehat{AKM}$. Vậy $\widehat{MKI}=\widehat{MKA}$, hai tia $KI$ và $KA$ trùng nhau, tức $A,I,K$ thẳng hàng.'),
    ('1', 'Thuê xe với chi phí ít nhất', 'g9/inequalities-and-properties', 'VDC',
     'Một đoàn tình nguyện cần thuê xe chở 28 người và 9 tấn hàng. Nơi thuê có 10 xe loại A và 9 xe loại B. Thuê một xe loại A giá 4 triệu đồng, chở tối đa 4 người và 0,6 tấn hàng. Thuê một xe loại B giá 3 triệu đồng, chở tối đa 2 người và 1,5 tấn hàng. Đoàn cần thuê bao nhiêu xe mỗi loại để chi phí ít nhất?',
     '5 xe loại A và 4 xe loại B, chi phí 32 triệu đồng.',
     r'Gọi số xe loại A, loại B cần thuê lần lượt là $x$, $y$ ($x,y\in\mathbb N$, $x\le10$, $y\le9$). Chi phí là $S=4x+3y$ (triệu đồng).'
     '\n\n' + r'Chở đủ người: $4x+2y\ge28$, tức $2x+y\ge14$. Chở đủ hàng: $0{,}6x+1{,}5y\ge9$, tức $2x+5y\ge30$.'
     '\n\n' + r'Ta có $4S=16x+12y=7(2x+y)+(2x+5y)\ge7\cdot14+30=128$, nên $S\ge32$. Dấu bằng xảy ra khi $2x+y=14$ và $2x+5y=30$, giải được $y=4$, $x=5$ (thoả mãn). Vậy đoàn thuê 5 xe loại A và 4 xe loại B, chi phí ít nhất là 32 triệu đồng.'),
])

# =====================================================================================================================
# Đề 3 · THCS Cầu Giấy 2024–2025
AB3 = r'Cho hai biểu thức $A=\dfrac{3}{\sqrt x-3}-\dfrac{\sqrt x+15}{x-9}$ và $B=\dfrac{\sqrt x+3}{\sqrt x-3}$ với $x\ge0$, $x\ne9$.'
geo3 = (r'Cho tam giác $ABC$ nhọn ($AB<AC$) nội tiếp đường tròn $(O;R)$. Kẻ các đường cao $AD$, $BE$ của tam giác $ABC$. '
        r'Kẻ đường kính $AK$ của đường tròn $(O)$. Gọi $F$ là hình chiếu của $B$ trên $AK$.')
fig3 = img('cau-giay', 'Tam giác ABC nội tiếp đường tròn O, hai đường cao AD và BE, đường kính AK, F là hình chiếu của B trên AK, M là trung điểm BC, ba điểm E, F, M thẳng hàng')
paper('gkhnac', 'toan-9-giua-hk2-cau-giay-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Cầu Giấy · 2024–2025',
      'Trường THCS Cầu Giấy, quận Cầu Giấy, Hà Nội · Năm học 2024–2025 · 90 phút.' + SRC,
      [('Câu I. Biểu thức chứa căn (2 điểm)', 3), ('Câu II. Bất phương trình, phương trình (3,5 điểm)', 3), ('Câu III. Hình học (4 điểm)', 3), ('Câu IV. Bài toán tối ưu (0,5 điểm)', 1)], [
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB3 + ' Tính giá trị của $B$ tại $x=4$.',
     '$B=-5$', r'$x=4$ thoả mãn điều kiện, $\sqrt4=2$. Thay vào được $B=\dfrac{2+3}{2-3}=-5$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB3 + r' Chứng minh $A=\dfrac{2}{\sqrt x+3}$.',
     r'$A=\dfrac{2}{\sqrt x+3}$',
     r'Với $x\ge0$, $x\ne9$ ta có $x-9=(\sqrt x-3)(\sqrt x+3)$. Quy đồng mẫu: $$A=\dfrac{3(\sqrt x+3)-\sqrt x-15}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{2\sqrt x-6}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{2(\sqrt x-3)}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{2}{\sqrt x+3}.$$'),
    ('3', 'Tìm số nguyên tố thoả mãn bất đẳng thức', 'g9/linear-inequalities-one-unknown', 'VD', AB3 + r' Đặt $P=A\cdot B$. Tìm số nguyên tố $x$ để $P\le-\dfrac23$.',
     r'$x\in\{2;3;5;7\}$',
     r'Ta có $P=\dfrac{2}{\sqrt x+3}\cdot\dfrac{\sqrt x+3}{\sqrt x-3}=\dfrac{2}{\sqrt x-3}$. Khi đó $$P+\dfrac23=\dfrac{6+2(\sqrt x-3)}{3(\sqrt x-3)}=\dfrac{2\sqrt x}{3(\sqrt x-3)}\le0.$$'
     '\n\n' + r'Tử số $2\sqrt x\ge0$. Nếu $\sqrt x=0$ thì $x=0$, không phải số nguyên tố. Nếu $\sqrt x>0$ thì cần $\sqrt x-3<0$, tức $x<9$. Các số nguyên tố nhỏ hơn 9 là $2;3;5;7$.'),
    ('1', 'Bài toán thi đố vui lập bất phương trình', 'g9/linear-inequalities-one-unknown', 'TH',
     'Trong cuộc thi "Đố vui để học", mỗi thí sinh phải trả lời đủ 15 câu hỏi, mỗi câu có bốn phương án và chỉ một phương án đúng. Trả lời đúng một câu được cộng 5 điểm, trả lời sai bị trừ 2 điểm. Khi bắt đầu, mỗi thí sinh có sẵn 20 điểm. Thí sinh đạt từ 90 điểm trở lên được vào vòng tiếp theo. Thí sinh phải trả lời đúng ít nhất bao nhiêu câu để vào vòng tiếp theo?',
     'Phải trả lời đúng cả 15 câu.',
     r'Gọi số câu trả lời đúng là $x$ ($x\in\mathbb N$, $0\le x\le15$). Số câu sai là $15-x$. Điểm của thí sinh là $20+5x-2(15-x)=7x-10$.'
     '\n\n' + r'Cần $7x-10\ge90$, tức $x\ge\dfrac{100}{7}\approx14{,}3$. Vì $x$ là số tự nhiên không quá 15 nên $x=15$. Vậy thí sinh phải trả lời đúng cả 15 câu (khi đó được $7\cdot15-10=95$ điểm, còn đúng 14 câu chỉ được 88 điểm).'
     '\n\n' + 'Hướng dẫn chấm của trường lập bất phương trình $20+5x+2(15-x)\\ge90$, tức là cộng thêm 2 điểm cho mỗi câu sai, nên ra kết quả 14 câu. Theo đề, câu sai bị trừ 2 điểm.'),
    ('2', 'Bài toán mảnh đất lập hệ phương trình', 'g9/simultaneous-equation-problems', 'TH',
     'Giải bài toán bằng cách lập phương trình hoặc hệ phương trình. Một mảnh đất hình chữ nhật có chu vi 30 m. Nếu tăng độ dài một cạnh thêm 1 m và giảm độ dài cạnh còn lại 2 m thì diện tích mảnh đất giảm đi 5 m². Tìm độ dài các cạnh của mảnh đất lúc đầu.',
     'Hai cạnh dài 6 m và 9 m.',
     r'Gọi độ dài cạnh được tăng là $x$ (m) và cạnh bị giảm là $y$ (m), với $0<x<15$, $2<y<15$. Nửa chu vi là 15 m nên $x+y=15$.'
     '\n\n' + r'Diện tích mới kém diện tích cũ 5 m²: $(x+1)(y-2)=xy-5$, rút gọn được $-2x+y=-3$. Trừ vế với phương trình đầu được $3x=18$, nên $x=6$ và $y=9$ (thoả mãn). Vậy mảnh đất có hai cạnh dài 6 m và 9 m.'),
    ('3', 'Tham số và hệ thức giữa hai nghiệm', 'g9/vietes-theorem', 'VD',
     r'Cho phương trình $x^2-6x+m-1=0$ với $m$ là tham số. Tìm tất cả các giá trị của $m$ để phương trình có hai nghiệm phân biệt thoả mãn $x_1x_2+1=\dfrac1{x_1}+\dfrac1{x_2}$.',
     r'$m\in\{-2;3\}$',
     r'Phương trình có hai nghiệm phân biệt khi $\Delta^{\prime}=9-(m-1)=10-m>0$, tức $m<10$. Theo định lí Viète, $x_1+x_2=6$ và $x_1x_2=m-1$. Để biểu thức có nghĩa cần $x_1x_2\ne0$, tức $m\ne1$.'
     '\n\n' + r'Đẳng thức đã cho viết thành $x_1x_2+1=\dfrac{x_1+x_2}{x_1x_2}$, tức $m=\dfrac{6}{m-1}$. Suy ra $m^2-m-6=0$, nên $m=3$ hoặc $m=-2$. Cả hai giá trị đều thoả mãn $m<10$, $m\ne1$.'),
    ('a', 'Chứng minh năm điểm cùng thuộc một đường tròn', 'g9/circumcircle-incircle', 'TH', geo3 + ' Chứng minh năm điểm $A,B,D,E,F$ cùng nằm trên một đường tròn.',
     '$A,B,D,E,F$ cùng thuộc đường tròn đường kính $AB$.',
     fig3 + '\n\n' + r'Ta có $\widehat{ADB}=90^\circ$, $\widehat{AEB}=90^\circ$ và $\widehat{AFB}=90^\circ$. Ba tam giác vuông $ADB$, $AEB$, $AFB$ có chung cạnh huyền $AB$, nên $D,E,F$ cùng thuộc đường tròn đường kính $AB$. Vậy năm điểm $A,B,D,E,F$ cùng nằm trên đường tròn đường kính $AB$.'),
    ('b', 'Hệ thức tích và hai đường thẳng song song', 'g9/inscribed-angles', 'VD', geo3 + r' Chứng minh $AB\cdot AC=AK\cdot AD$ và $DF\parallel BE$.',
     r'$\Delta ABD\backsim\Delta AKC$ nên $AB\cdot AC=AK\cdot AD$; $DF\parallel BE$.',
     fig3 + '\n\n' + r'Góc $ACK$ nội tiếp chắn nửa đường tròn nên $\widehat{ACK}=90^\circ=\widehat{ADB}$. Lại có $\widehat{ABD}=\widehat{AKC}$ (cùng chắn cung $AC$). Do đó $\Delta ABD\backsim\Delta AKC$ (g.g), suy ra $\dfrac{AB}{AK}=\dfrac{AD}{AC}$, hay $AB\cdot AC=AK\cdot AD$. Từ đó cũng có $\widehat{BAD}=\widehat{KAC}$.'
     '\n\n' + r'Trong đường tròn qua $A,B,D,E,F$: $\widehat{BFD}=\widehat{BAD}$ (cùng chắn cung $BD$) và $\widehat{EBF}=\widehat{EAF}=\widehat{CAK}$ (cùng chắn cung $EF$). Vậy $\widehat{BFD}=\widehat{EBF}$. Hai góc này ở vị trí so le trong nên $DF\parallel BE$.'),
    ('c', 'Chứng minh ba điểm thẳng hàng', 'g9/inscribed-angles', 'VDC', geo3 + r' Gọi $M$ là trung điểm của $BC$. Chứng minh ba điểm $E,F,M$ thẳng hàng.',
     '$E,F,M$ thẳng hàng.',
     fig3 + '\n\n' + r'Trong đường tròn qua $A,B,E,F$: $\widehat{BEF}=\widehat{BAF}=\widehat{BAK}$ (cùng chắn cung $BF$). Theo câu b, $\widehat{BAD}=\widehat{KAC}$, cộng thêm $\widehat{DAK}$ được $\widehat{BAK}=\widehat{DAC}$. Lại có $\widehat{DAC}=\widehat{CBE}$ vì cùng phụ với $\widehat{ACB}$. Vậy $\widehat{BEF}=\widehat{CBE}$.'
     '\n\n' + r'Tam giác $BEC$ vuông tại $E$ có $EM$ là trung tuyến nên $ME=MB$, suy ra $\widehat{BEM}=\widehat{MBE}=\widehat{CBE}$. Do đó $\widehat{BEF}=\widehat{BEM}$, hai tia $EF$ và $EM$ trùng nhau. Vậy $E,F,M$ thẳng hàng.'),
    ('1', 'Số máy để chi phí sản xuất thấp nhất', 'g9/inequalities-and-properties', 'VDC',
     'Một công ty nhận đơn hàng sản xuất 8000 quả bóng tennis. Mỗi máy sản xuất được 30 quả bóng trong một giờ, chi phí thiết lập là 200 nghìn đồng cho mỗi máy. Sau khi thiết lập, các máy chạy tự động dưới sự giám sát của một người, tiền công giám sát là 192 nghìn đồng một giờ. Công ty nên dùng bao nhiêu máy để chi phí sản xuất thấp nhất?',
     '16 máy, chi phí 6400 nghìn đồng.',
     r'Gọi số máy là $x$ ($x\in\mathbb N^*$). Trong một giờ, $x$ máy làm được $30x$ quả, nên cần $\dfrac{8000}{30x}$ giờ. Chi phí là $$M=200x+\dfrac{8000}{30x}\cdot192=200x+\dfrac{51\,200}{x}\ \text{(nghìn đồng)}.$$'
     '\n\n' + r'Ta có $M-6400=\dfrac{200x^2-6400x+51\,200}{x}=\dfrac{200(x-16)^2}{x}\ge0$. Vậy $M\ge6400$, dấu bằng khi $x=16$. Công ty nên dùng 16 máy, chi phí thấp nhất là 6400 nghìn đồng.'),
])

# =====================================================================================================================
# Đề 4 · THCS Nghĩa Tân (Cầu Giấy) 2024–2025
CR = r'Cho hai biểu thức $C=\dfrac{2\sqrt x+1}{\sqrt x-1}$ và $R=\dfrac{\sqrt x}{\sqrt x-1}-\dfrac{3}{\sqrt x+1}+\dfrac{2}{1-x}$ với $x\ge0$, $x\ne1$.'
eq4 = r'Cho phương trình $x^2-mx-4=0$ (1).'
geo4 = (r'Cho nửa đường tròn tâm $O$, đường kính $AB$. Lấy điểm $C$ thuộc nửa đường tròn sao cho $AC>CB$. Hai tiếp tuyến tại $A$ và $C$ của nửa đường tròn cắt nhau tại $M$. '
        r'Gọi $H$ là giao điểm của $MO$ và $AC$.')
fig4 = img('nghia-tan', 'Nửa đường tròn đường kính AB, hai tiếp tuyến tại A và C cắt nhau tại M, MO cắt AC tại H, MB cắt nửa đường tròn tại E, AE cắt MO tại F, K là hình chiếu của F trên AB')
paper('gkhnad', 'toan-9-giua-hk2-nghia-tan-cau-giay-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Nghĩa Tân · Cầu Giấy · 2024–2025',
      'Trường THCS Nghĩa Tân, quận Cầu Giấy, Hà Nội · Năm học 2024–2025 · 90 phút.' + SRC,
      [('Bài I. Biểu thức chứa căn (2 điểm)', 3), ('Bài II. Giải bài toán bằng cách lập phương trình (2 điểm)', 1), ('Bài III. Công thức và phương trình bậc hai (2 điểm)', 3),
       ('Bài IV. Thực tế và hình học (3,5 điểm)', 4), ('Bài V. Diện tích lớn nhất (0,5 điểm)', 1)], [
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', CR + ' Tính giá trị của biểu thức $C$ khi $x=9$.',
     r'$C=\dfrac72$', r'$x=9$ thoả mãn điều kiện, $\sqrt9=3$. Thay vào được $C=\dfrac{2\cdot3+1}{3-1}=\dfrac72$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', CR + r' Chứng minh $R=\dfrac{\sqrt x-1}{\sqrt x+1}$.',
     r'$R=\dfrac{\sqrt x-1}{\sqrt x+1}$',
     r'Với $x\ge0$, $x\ne1$ ta có $\dfrac{2}{1-x}=-\dfrac{2}{(\sqrt x-1)(\sqrt x+1)}$. Quy đồng mẫu: $$R=\dfrac{\sqrt x(\sqrt x+1)-3(\sqrt x-1)-2}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{x-2\sqrt x+1}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{(\sqrt x-1)^2}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x-1}{\sqrt x+1}.$$'),
    ('3', 'Chứng minh bất đẳng thức chứa căn', 'g9/inequalities-and-properties', 'VD', CR + ' Cho $P=C\\cdot R$. Chứng minh $P<2$.',
     '$P-2<0$ với mọi $x$ thoả mãn điều kiện.',
     r'Ta có $P=\dfrac{2\sqrt x+1}{\sqrt x-1}\cdot\dfrac{\sqrt x-1}{\sqrt x+1}=\dfrac{2\sqrt x+1}{\sqrt x+1}$. Do đó $P-2=\dfrac{2\sqrt x+1-2\sqrt x-2}{\sqrt x+1}=\dfrac{-1}{\sqrt x+1}$.'
     '\n\n' + r'Vì $\sqrt x+1>0$ nên $P-2<0$, tức $P<2$ với mọi $x\ge0$, $x\ne1$.'),
    ('1', 'Bài toán đi và về hai quãng đường khác nhau', 'g9/g9-equation-word-problems', 'TH',
     'Một người đi xe máy từ A đến B trên quãng đường dài 90 km. Lúc về, người đó đi đường khác dài 100 km với vận tốc lớn hơn vận tốc lúc đi 10 km/h. Tính vận tốc lúc đi, biết thời gian về ít hơn thời gian đi 15 phút.',
     '40 km/h.',
     r'Gọi vận tốc lúc đi là $x$ (km/h, $x>0$). Thời gian đi là $\dfrac{90}{x}$ giờ, vận tốc về là $x+10$ km/h, thời gian về là $\dfrac{100}{x+10}$ giờ. Đổi 15 phút $=\dfrac14$ giờ, ta có phương trình $\dfrac{90}{x}-\dfrac{100}{x+10}=\dfrac14$.'
     '\n\n' + r'Nhân hai vế với $4x(x+10)$ được $360(x+10)-400x=x(x+10)$, hay $x^2+50x-3600=0$. Phương trình có hai nghiệm $x=40$ (thoả mãn) và $x=-90$ (loại). Vậy vận tốc lúc đi là 40 km/h.'),
    ('1', 'Tính động năng theo công thức', 'g9/function-y-equals-ax2', 'NB',
     r'Công thức $E=\dfrac12mv^2$ (đơn vị J) dùng để tính động năng của một vật khối lượng $m$ (kg) chuyển động với vận tốc $v$ (m/s). Một quả bóng khối lượng 2 kg đang bay với vận tốc 5,4 m/s. Tính động năng của quả bóng.',
     '29,16 J', r'Thay $m=2$, $v=5{,}4$ vào công thức: $E=\dfrac12\cdot2\cdot5{,}4^2=29{,}16$ (J).'),
    ('2a', 'Phương trình luôn có hai nghiệm phân biệt', 'g9/quadratic-equations', 'TH', eq4 + r' Chứng minh phương trình (1) luôn có hai nghiệm phân biệt với mọi $m$.',
     r'$\Delta=m^2+16>0$ với mọi $m$.',
     r'Ta có $\Delta=(-m)^2-4\cdot1\cdot(-4)=m^2+16\ge16>0$ với mọi $m$. Vậy phương trình (1) luôn có hai nghiệm phân biệt. (Cách khác: hệ số $a=1$ và $c=-4$ trái dấu.)'),
    ('2b', 'Tham số và tổng bình phương hai nghiệm', 'g9/vietes-theorem', 'VD', eq4 + r' Tìm tất cả giá trị dương của $m$ để phương trình (1) có hai nghiệm $x_1,x_2$ thoả mãn $x_1^2+x_2^2=9$.',
     '$m=1$',
     r'Theo định lí Viète, $x_1+x_2=m$ và $x_1x_2=-4$. Khi đó $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=m^2+8$.'
     '\n\n' + r'Từ $m^2+8=9$ được $m^2=1$, nên $m=1$ hoặc $m=-1$. Vì $m$ dương nên $m=1$.'),
    ('1', 'Diện tích mặt bàn bầu dục', 'g9/arc-length-sector-area', 'TH',
     r'Mặt một chiếc bàn ăn hình bầu dục gồm một hình chữ nhật kích thước $1{,}2\ \text{m}\times2\ \text{m}$ ghép với hai nửa hình tròn đường kính 1,2 m ở hai đầu. Tính diện tích mặt bàn (lấy $\pi\approx3{,}14$).' +
     img('nghia-tan-ban', 'Mặt bàn gồm hình chữ nhật dài 2 m, rộng 1,2 m và hai nửa hình tròn đường kính 1,2 m ở hai đầu', 360),
     'Khoảng 3,5304 m²',
     r'Hai nửa hình tròn ghép lại thành một hình tròn bán kính 0,6 m, diện tích $\pi\cdot0{,}6^2=0{,}36\pi$ (m²). Diện tích hình chữ nhật là $1{,}2\cdot2=2{,}4$ (m²). Diện tích mặt bàn là $0{,}36\pi+2{,}4\approx0{,}36\cdot3{,}14+2{,}4=3{,}5304$ (m²).'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/line-circle-positions', 'TH', geo4 + ' Chứng minh bốn điểm $M,A,O,C$ cùng thuộc một đường tròn.',
     '$M,A,O,C$ cùng thuộc đường tròn đường kính $MO$.',
     fig4 + '\n\n' + r'$MA$, $MC$ là tiếp tuyến nên $MA\perp OA$ và $MC\perp OC$. Hai tam giác $MAO$, $MCO$ vuông tại $A$, $C$ và có chung cạnh huyền $MO$. Do đó $M,A,O,C$ cùng thuộc đường tròn đường kính $MO$.'),
    ('2b', 'Tam giác đồng dạng và hệ thức', 'g9/line-circle-positions', 'TH', geo4 + r' Chứng minh $\Delta OAH\backsim\Delta OMA$ và $OB^2=OH\cdot OM$.',
     r'$\Delta OAH\backsim\Delta OMA$ (g.g), $OB^2=OA^2=OH\cdot OM$.',
     fig4 + '\n\n' + r'Theo tính chất hai tiếp tuyến cắt nhau, $MA=MC$ và $OA=OC$, nên $MO$ là đường trung trực của $AC$, suy ra $AC\perp MO$ tại $H$. Hai tam giác vuông $OAH$ (vuông tại $H$) và $OMA$ (vuông tại $A$) có chung góc $O$, nên $\Delta OAH\backsim\Delta OMA$ (g.g).'
     '\n\n' + r'Suy ra $\dfrac{OA}{OM}=\dfrac{OH}{OA}$, hay $OA^2=OH\cdot OM$. Vì $OB=OA$ nên $OB^2=OH\cdot OM$.'),
    ('2c', 'Hai góc bằng nhau và hai đường vuông góc', 'g9/cyclic-quadrilaterals', 'VDC',
     geo4 + r' Gọi $E$ là giao điểm của đoạn thẳng $MB$ với nửa đường tròn $(O)$. Đường thẳng $AE$ cắt $MO$ tại $F$, $K$ là hình chiếu vuông góc của $F$ trên $AB$. Chứng minh $\widehat{AHK}=\widehat{AFK}$ và $HK\perp HB$.',
     r'$A,H,F,K$ cùng thuộc đường tròn đường kính $AF$; $HK\perp HB$.',
     fig4 + '\n\n' + r'Ta có $\widehat{AHF}=90^\circ$ (vì $AC\perp MO$) và $\widehat{AKF}=90^\circ$. Do đó $A,H,F,K$ cùng thuộc đường tròn đường kính $AF$, suy ra $\widehat{AHK}=\widehat{AFK}$ (cùng chắn cung $AK$).'
     '\n\n' + r'Vì $FK\parallel MA$ (cùng vuông góc với $AB$) nên $\widehat{AFK}=\widehat{MAE}$ (so le trong). Góc $AEB$ nội tiếp chắn nửa đường tròn nên tam giác $AEB$ vuông tại $E$, do đó $\widehat{MAE}=\widehat{ABE}$ (cùng phụ với $\widehat{EAB}$).'
     '\n\n' + r'Từ câu b, $\dfrac{OB}{OH}=\dfrac{OM}{OB}$. Hai tam giác $OBH$ và $OMB$ có chung góc $O$ nên đồng dạng (c.g.c), suy ra $\widehat{OHB}=\widehat{OBM}=\widehat{ABE}$.'
     '\n\n' + r'Vậy $\widehat{AHK}=\widehat{OHB}$. Do đó $\widehat{KHB}=\widehat{KHO}+\widehat{OHB}=\widehat{KHO}+\widehat{AHK}=\widehat{AHO}=90^\circ$, tức $HK\perp HB$.'),
    ('1', 'Vị trí điểm để phần tô đậm lớn nhất', 'g9/arc-length-sector-area', 'VDC',
     r'Cho tam giác $ABC$ vuông tại $A$ có $\widehat B=60^\circ$ và $AB=3$ cm. Lấy điểm $F$ trên cạnh $AB$ sao cho $BF>1$ cm. Vẽ cung tròn tâm $B$ bán kính $BF$ cắt $BC$ tại $D$, rồi vẽ cung tròn tâm $C$ bán kính $CD$ cắt cạnh $AC$ tại $E$. Phần tam giác nằm ngoài hai hình quạt được tô đậm. Tìm vị trí của $F$ trên $AB$ để diện tích phần tô đậm lớn nhất.' +
     img('nghia-tan-quat', 'Tam giác ABC vuông tại A, góc B bằng 60 độ, hai hình quạt tâm B và tâm C, phần còn lại được tô đậm', 400),
     '$BF=2$ cm.',
     r'Tam giác $ABC$ vuông tại $A$, $\widehat B=60^\circ$ nên $BC=\dfrac{AB}{\cos60^\circ}=6$ cm và $\widehat C=30^\circ$. Đặt $BF=x$ (cm), $1<x\le3$. Khi đó $BD=x$ và $CD=6-x$.'
     '\n\n' + r'Hình quạt tâm $B$ có góc $60^\circ$, diện tích $\dfrac{\pi x^2}{6}$. Hình quạt tâm $C$ có góc $30^\circ$, diện tích $\dfrac{\pi(6-x)^2}{12}$. Tổng hai diện tích là $$S=\dfrac{\pi}{12}\left[2x^2+(6-x)^2\right]=\dfrac{\pi}{4}(x^2-4x+12)=\dfrac{\pi}{4}\left[(x-2)^2+8\right]\ge2\pi.$$'
     '\n\n' + r'Diện tích tam giác $ABC$ không đổi, nên phần tô đậm lớn nhất khi $S$ nhỏ nhất, tức $x=2$. Khi đó $CD=4<AC=3\sqrt3$, nên $E$ nằm trên cạnh $AC$. Vậy $F$ là điểm trên $AB$ với $BF=2$ cm.'),
])

# =====================================================================================================================
# Đề 5 · THCS Thanh Mỹ (Sơn Tây) 2024–2025
st5 = ('Điều tra số tiền điện phải trả trong một tháng của 50 hộ gia đình (đơn vị: nghìn đồng) được biểu đồ tần số ghép nhóm sau.' +
       img('thanh-my-cot', 'Biểu đồ cột: nhóm 300 đến 400 có 17 hộ, 400 đến 500 có 12 hộ, 500 đến 600 có 10 hộ, 600 đến 700 có 11 hộ', 470))
AB5 = r'Cho hai biểu thức $A=5(\sqrt x+2)$ và $B=\dfrac{4}{\sqrt x-2}+\dfrac{\sqrt x-18}{x-4}$ với $x\ge0$, $x\ne4$.'
geo5 = (r'Cho đường tròn $(O;R)$, đường kính $AB$ vuông góc với dây $CD$ tại điểm $I$ ($I$ nằm giữa $A$ và $O$). Lấy điểm $E$ bất kì trên cung nhỏ $BC$ ($E$ khác $B$ và $C$), $AE$ cắt $CD$ tại $K$.')
fig5 = img('thanh-my', 'Đường tròn đường kính AB vuông góc với dây CD tại I, E trên cung nhỏ BC, AE cắt CD tại K, tia BE cắt tia DC tại P, AP cắt BK tại Q')
pizza = 'Một bánh pizza hình tròn đường kính 30 cm. Đầu bếp cắt một miếng bánh hình quạt có góc ở tâm $45^\\circ$.'
paper('gkhnae', 'toan-9-giua-hk2-thanh-my-son-tay-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Thanh Mỹ · Sơn Tây · 2024–2025',
      'Trường THCS Thanh Mỹ, thị xã Sơn Tây, Hà Nội · Năm học 2024–2025 · 90 phút.' + SRC,
      [('Câu 1. Thống kê và xác suất (1,5 điểm)', 2), ('Câu 2. Biểu thức chứa căn (2 điểm)', 3), ('Câu 3. Giải bài toán bằng cách lập hệ phương trình (2 điểm)', 1),
       ('Câu 4. Hình quạt và hình học (4 điểm)', 5), ('Câu 5. Diện tích nhỏ nhất (0,5 điểm)', 1)], [
    ('1', 'Đọc tần số từ biểu đồ ghép nhóm', 'g9/grouped-frequency-tables', 'NB', st5 + ' Tìm tần số ghép nhóm và tần số tương đối ghép nhóm của nhóm $[500;600)$.',
     'Tần số 10, tần số tương đối 20%.', r'Cột của nhóm $[500;600)$ cao 10, nên tần số là 10. Tần số tương đối là $\dfrac{10}{50}\cdot100\%=20\%$.'),
    ('2', 'Xác suất lấy quả bóng mang số chia hết cho 3', 'g9/event-probability-experiments', 'TH',
     'Một hộp có 25 quả bóng đánh số từ 1 đến 25. Lấy ngẫu nhiên một quả bóng từ hộp. Tính xác suất của biến cố A: "Lấy được quả bóng đánh số chia hết cho 3".',
     '0,32', r'Có 25 kết quả đồng khả năng. Các số chia hết cho 3 từ 1 đến 25 là $3;6;9;12;15;18;21;24$, gồm 8 số. Vậy $P(A)=\dfrac{8}{25}=0{,}32$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB5 + r' Tính giá trị của biểu thức $A$ khi $x=\dfrac14$.',
     r'$A=\dfrac{25}{2}$', r'$x=\dfrac14$ thoả mãn điều kiện, $\sqrt x=\dfrac12$. Thay vào được $A=5\left(\dfrac12+2\right)=\dfrac{25}{2}$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB5 + r' Chứng minh $B=\dfrac{5}{\sqrt x+2}$.',
     r'$B=\dfrac{5}{\sqrt x+2}$',
     r'Với $x\ge0$, $x\ne4$ ta có $x-4=(\sqrt x-2)(\sqrt x+2)$. Quy đồng mẫu: $$B=\dfrac{4(\sqrt x+2)+\sqrt x-18}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{5\sqrt x-10}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{5}{\sqrt x+2}.$$'),
    ('3', 'Giá trị nhỏ nhất của biểu thức', 'g9/inequalities-and-properties', 'VD', AB5 + r' Đặt $M=A:B+1$. Tìm giá trị nhỏ nhất của $M$.',
     r'$\min M=5$ khi $x=0$.',
     r'Ta có $A:B=5(\sqrt x+2)\cdot\dfrac{\sqrt x+2}{5}=(\sqrt x+2)^2$, nên $M=(\sqrt x+2)^2+1$. Vì $\sqrt x\ge0$ nên $\sqrt x+2\ge2$, suy ra $M\ge4+1=5$. Dấu bằng xảy ra khi $x=0$ (thoả mãn). Vậy giá trị nhỏ nhất của $M$ là 5, đạt khi $x=0$.'),
    ('1', 'Bài toán gửi tiền hai khoản đầu tư', 'g9/simultaneous-equation-problems', 'TH',
     'Bác An chia 800 triệu đồng cho hai khoản đầu tư. Khoản thứ nhất có lãi suất 6% một năm, khoản thứ hai có lãi suất 8% một năm. Sau một năm, tổng tiền lãi bác thu được là 54 triệu đồng. Tính số tiền bác An đầu tư cho mỗi khoản.',
     'Khoản thứ nhất 500 triệu đồng, khoản thứ hai 300 triệu đồng.',
     r'Gọi số tiền đầu tư cho hai khoản lần lượt là $x$, $y$ (triệu đồng, $0<x,y<800$). Ta có hệ $$\begin{cases}x+y=800\\0{,}06x+0{,}08y=54\end{cases}$$'
     '\n\n' + r'Từ phương trình đầu, $y=800-x$. Thay vào phương trình sau: $0{,}06x+64-0{,}08x=54$, nên $0{,}02x=10$ và $x=500$. Suy ra $y=300$ (thoả mãn). Vậy bác An đầu tư 500 triệu đồng vào khoản thứ nhất và 300 triệu đồng vào khoản thứ hai.'),
    ('1', 'Độ dài cung của miếng pizza', 'g9/arc-length-sector-area', 'NB', pizza + ' Tính độ dài cung tròn của miếng pizza.',
     r'$3{,}75\pi\approx11{,}78$ cm', r'Bán kính bánh là 15 cm. Độ dài cung $45^\circ$ là $l=\dfrac{\pi\cdot15\cdot45}{180}=3{,}75\pi\approx11{,}78$ (cm).'),
    ('2', 'Diện tích của miếng pizza', 'g9/arc-length-sector-area', 'NB', pizza + ' Tính diện tích của miếng pizza.',
     r'$28{,}125\pi\approx88{,}36$ cm²', r'Diện tích hình quạt bán kính 15 cm, góc $45^\circ$ là $S=\dfrac{\pi\cdot15^2\cdot45}{360}=28{,}125\pi\approx88{,}36$ (cm²).'),
    ('3a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo5 + ' Chứng minh bốn điểm $K,E,B,I$ cùng thuộc một đường tròn.',
     '$K,E,B,I$ cùng thuộc đường tròn đường kính $KB$.',
     fig5 + '\n\n' + r'Góc $AEB$ nội tiếp chắn nửa đường tròn nên $\widehat{KEB}=90^\circ$. Vì $AB\perp CD$ tại $I$ nên $\widehat{KIB}=90^\circ$. Hai tam giác vuông $KEB$ và $KIB$ có chung cạnh huyền $KB$, nên $K,E,B,I$ cùng thuộc đường tròn đường kính $KB$.'),
    ('3b', 'Chứng minh hệ thức tích', 'g9/cyclic-quadrilaterals', 'TH', geo5 + r' Chứng minh $AK\cdot AE=AI\cdot AB$.',
     r'$\Delta AKI\backsim\Delta ABE$ nên $AK\cdot AE=AI\cdot AB$.',
     fig5 + '\n\n' + r'Hai tam giác $AKI$ và $ABE$ có chung góc $A$ và $\widehat{AIK}=\widehat{AEB}=90^\circ$. Do đó $\Delta AKI\backsim\Delta ABE$ (g.g), suy ra $\dfrac{AK}{AB}=\dfrac{AI}{AE}$, hay $AK\cdot AE=AI\cdot AB$.'),
    ('3c', 'Chứng minh tia phân giác', 'g9/cyclic-quadrilaterals', 'VDC', geo5 + r' Gọi $P$ là giao điểm của tia $BE$ và tia $DC$, $Q$ là giao điểm của $AP$ và $BK$. Chứng minh $IK$ là tia phân giác của góc $EIQ$.',
     r'$\widehat{KIE}=\widehat{KIQ}$.',
     fig5 + '\n\n' + r'Trong tam giác $APB$, $PI\perp AB$ và $AE\perp PB$, hai đường cao này cắt nhau tại $K$. Vậy $K$ là trực tâm, nên $BK\perp AP$ tại $Q$.'
     '\n\n' + r'Ta có $\widehat{AQK}=\widehat{AIK}=90^\circ$ nên $A,I,K,Q$ cùng thuộc đường tròn đường kính $AK$, suy ra $\widehat{KIQ}=\widehat{KAQ}$ (cùng chắn cung $KQ$). Theo câu a, $K,E,B,I$ cùng thuộc một đường tròn, nên $\widehat{KIE}=\widehat{KBE}$ (cùng chắn cung $KE$).'
     '\n\n' + r'Trong tam giác $APB$, $\widehat{KAQ}=\widehat{EAP}$ và $\widehat{KBE}=\widehat{QBP}$ cùng phụ với $\widehat{APB}$, nên bằng nhau. Vậy $\widehat{KIQ}=\widehat{KIE}$, tức $IK$ là tia phân giác của góc $EIQ$.'),
    ('1', 'Bể bơi có tổng diện tích các mặt nhỏ nhất', 'g9/inequalities-and-properties', 'VDC',
     r'Một bể bơi mini có dạng hình hộp chữ nhật không có nắp, đáy là hình vuông cạnh $a$ (m), chiều cao $h$ (m) và thể tích $4$ m³. Tìm cạnh đáy và chiều cao của bể để tổng diện tích các mặt làm bể (4 mặt xung quanh và mặt đáy) nhỏ nhất.',
     'Cạnh đáy 2 m, chiều cao 1 m (diện tích 12 m²).',
     r'Ta có $a^2h=4$, nên $h=\dfrac{4}{a^2}$. Tổng diện tích các mặt là $S=a^2+4ah=a^2+\dfrac{16}{a}$ (m²), với $a>0$.'
     '\n\n' + r'Ta có $S-12=\dfrac{a^3-12a+16}{a}=\dfrac{(a-2)^2(a+4)}{a}\ge0$, nên $S\ge12$. Dấu bằng xảy ra khi $a=2$, lúc đó $h=1$. Vậy bể có cạnh đáy 2 m và chiều cao 1 m thì tổng diện tích các mặt nhỏ nhất là 12 m².'),
])

# =====================================================================================================================
# Đề 6 · THCS Trưng Vương (Hoàn Kiếm) 2024–2025
st6 = ('Trong một khổ thơ bốn câu, số lần xuất hiện của mỗi loại dấu thanh được ghi lại trong biểu đồ tần số sau.' +
       img('trung-vuong-cot', 'Biểu đồ cột: thanh ngang 12 lần, sắc 10, huyền 4, hỏi 1, ngã 1, nặng 5', 470))
AB6 = r'Cho hai biểu thức $A=\dfrac{2\sqrt x-1}{\sqrt x}$ và $B=\dfrac{3\sqrt x+1}{1-x}+\dfrac{\sqrt x+1}{\sqrt x-1}$ với $x>0$, $x\ne1$.'
cone = r'Vỏ kem ốc quế có dạng hình nón với bán kính đáy 2,5 cm và chiều cao 6 cm. Lấy $\pi\approx3{,}14$.'
geo6 = (r'Cho nửa đường tròn $(O;R)$ đường kính $AB$ và $M$ là trung điểm của đoạn $OA$. Đường thẳng qua $M$ vuông góc với $AB$ cắt nửa đường tròn tại $C$. '
        r'Lấy điểm $I$ bất kì thuộc đoạn $MC$. Tia $AI$ cắt nửa đường tròn tại điểm thứ hai $D$.')
fig6 = img('trung-vuong', 'Nửa đường tròn đường kính AB, M là trung điểm OA, MC vuông góc AB, I trên MC, tia AI cắt nửa đường tròn tại D, tia MC cắt tia BD tại K, N đối xứng với B qua M, J là tâm đường tròn qua A, I, K')
paper('gkhnaf', 'toan-9-giua-hk2-trung-vuong-hoan-kiem-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Trưng Vương · Hoàn Kiếm · 2024–2025',
      'Trường THCS Trưng Vương, quận Hoàn Kiếm, Hà Nội · Năm học 2024–2025 · 90 phút.' + SRC,
      [('Bài I. Thống kê và xác suất (2 điểm)', 3), ('Bài II. Biểu thức chứa căn (2 điểm)', 3), ('Bài III. Giải bài toán bằng cách lập phương trình (1,5 điểm)', 1),
       ('Bài IV. Hình nón và hình học (4 điểm)', 5), ('Bài V. Diện tích nhỏ nhất (0,5 điểm)', 1)], [
    ('1a', 'Đọc tần số từ biểu đồ cột', 'g9/frequency-tables-charts', 'NB', st6 + ' Tìm tần số của thanh sắc trong khổ thơ.',
     '10', 'Cột "Sắc" trên biểu đồ cao 10, nên thanh sắc xuất hiện 10 lần.'),
    ('1b', 'Tần số tương đối làm tròn', 'g9/relative-frequency-tables', 'TH', st6 + ' Tần số tương đối của thanh nặng bằng bao nhiêu phần trăm (làm tròn kết quả đến hàng đơn vị)?',
     '15%', r'Tổng số dấu thanh là $12+10+4+1+1+5=33$. Tần số tương đối của thanh nặng là $\dfrac{5}{33}\cdot100\%\approx15\%$.'),
    ('2', 'Xác suất mở được thùng sơn màu cơ bản', 'g9/event-probability-experiments', 'TH',
     'Mô hình màu RGB tạo các màu bằng cách phối ba màu cơ bản: đỏ, xanh lục và xanh lam. Bạn Hưng có 6 thùng sơn đậy kín, không có nhãn, gồm các màu đỏ, vàng, cam, xanh lục, nâu, trắng. Mở ngẫu nhiên một thùng sơn. Tính xác suất của biến cố A: "Thùng sơn được mở có màu cơ bản".',
     r'$\dfrac13$', r'Có 6 kết quả đồng khả năng. Trong 6 màu, chỉ đỏ và xanh lục là màu cơ bản, nên có 2 kết quả thuận lợi. Vậy $P(A)=\dfrac26=\dfrac13$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB6 + ' Tính giá trị của biểu thức $A$ khi $x=25$.',
     r'$A=\dfrac95$', r'$x=25$ thoả mãn điều kiện, $\sqrt{25}=5$. Thay vào được $A=\dfrac{2\cdot5-1}{5}=\dfrac95$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB6 + r' Chứng minh $B=\dfrac{\sqrt x}{\sqrt x+1}$.',
     r'$B=\dfrac{\sqrt x}{\sqrt x+1}$',
     r'Với $x>0$, $x\ne1$: $$B=\dfrac{-(3\sqrt x+1)+(\sqrt x+1)^2}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{x-\sqrt x}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x(\sqrt x-1)}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x}{\sqrt x+1}.$$'),
    ('3', 'Tìm số nguyên để biểu thức nhận giá trị nguyên', 'g9/simplifying-root-expressions', 'VD', AB6 + r' Xét biểu thức $M=AB$. Tìm số nguyên $x$ để $M$ nhận giá trị nguyên.',
     '$x=4$',
     r'Ta có $M=\dfrac{2\sqrt x-1}{\sqrt x}\cdot\dfrac{\sqrt x}{\sqrt x+1}=\dfrac{2\sqrt x-1}{\sqrt x+1}=2-\dfrac{3}{\sqrt x+1}$.'
     '\n\n' + r'Nếu $x$ nguyên mà không phải số chính phương thì $\sqrt x$ là số vô tỉ, khi đó $M$ cũng vô tỉ. Nếu $x$ là số chính phương thì $\sqrt x$ là số nguyên dương, $M$ nguyên khi $\sqrt x+1$ là ước của 3. Vì $\sqrt x+1\ge2$ nên $\sqrt x+1=3$, tức $x=4$ (thoả mãn). Khi đó $M=1$.'),
    ('1', 'Bài toán chia đất tái định cư', 'g9/g9-equation-word-problems', 'TH',
     'Một thành phố dành khu đất rộng 8000 m² để bố trí tái định cư cho một số hộ dân, mỗi hộ nhận diện tích như nhau. Thực tế có thêm 10 hộ phải di dời, nên mỗi hộ nhận ít hơn dự kiến 40 m². Hỏi theo dự kiến có bao nhiêu hộ dân phải di dời?',
     '40 hộ.',
     r'Gọi số hộ dự kiến là $x$ ($x\in\mathbb N^*$). Theo dự kiến mỗi hộ nhận $\dfrac{8000}{x}$ m², thực tế nhận $\dfrac{8000}{x+10}$ m². Ta có phương trình $\dfrac{8000}{x}-\dfrac{8000}{x+10}=40$.'
     '\n\n' + r'Chia hai vế cho 40 rồi nhân với $x(x+10)$ được $200(x+10)-200x=x(x+10)$, hay $x^2+10x-2000=0$. Phương trình có hai nghiệm $x=40$ (thoả mãn) và $x=-50$ (loại). Vậy có 40 hộ dân thuộc diện dự kiến di dời.'),
    ('1a', 'Thể tích hình nón', 'g9/cylinders-and-cones', 'NB', cone + ' Tính thể tích lượng kem mà một vỏ ốc quế chứa được (coi độ dày vỏ không đáng kể).',
     '39,25 cm³', r'Thể tích hình nón là $V=\dfrac13\pi r^2h\approx\dfrac13\cdot3{,}14\cdot2{,}5^2\cdot6=39{,}25$ (cm³).'),
    ('1b', 'Khối lượng vỏ hình nón', 'g9/cylinders-and-cones', 'VD', cone + ' Mỗi dm² vỏ ốc quế nặng 12 gam. Cần bao nhiêu ki-lô-gam nguyên liệu để làm 1000 vỏ ốc quế (bỏ qua hao hụt)?',
     'Khoảng 6,123 kg.',
     r'Đường sinh của hình nón là $l=\sqrt{6^2+2{,}5^2}=\sqrt{42{,}25}=6{,}5$ (cm). Diện tích một vỏ (diện tích xung quanh) là $\pi rl\approx3{,}14\cdot2{,}5\cdot6{,}5=51{,}025$ cm² $=0{,}51025$ dm².'
     '\n\n' + r'Khối lượng nguyên liệu cho 1000 vỏ là $1000\cdot0{,}51025\cdot12=6123$ gam $=6{,}123$ kg.'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo6 + ' Chứng minh bốn điểm $B,D,I,M$ cùng thuộc một đường tròn.',
     '$B,D,I,M$ cùng thuộc đường tròn đường kính $BI$.',
     fig6 + '\n\n' + r'Góc $ADB$ nội tiếp chắn nửa đường tròn nên $\widehat{IDB}=90^\circ$, $D$ thuộc đường tròn đường kính $BI$. Lại có $\widehat{IMB}=90^\circ$ nên $M$ cũng thuộc đường tròn đường kính $BI$. Vậy $B,D,I,M$ cùng thuộc đường tròn đường kính $BI$.'),
    ('2b', 'Tam giác đồng dạng và hệ thức tích', 'g9/inscribed-angles', 'VD', geo6 + r' Tia $MC$ cắt tia $BD$ tại $K$. Chứng minh $\Delta AMI\backsim\Delta KMB$ và $MI\cdot MK=\dfrac{3R^2}{4}$.',
     r'$\Delta AMI\backsim\Delta KMB$, $MI\cdot MK=MA\cdot MB=\dfrac{3R^2}{4}$.',
     fig6 + '\n\n' + r'Hai tam giác $AMI$ và $KMB$ vuông tại $M$. Trong tam giác vuông $ADB$, $\widehat{DAB}$ phụ với $\widehat{ABD}$; trong tam giác vuông $KMB$, $\widehat{MKB}$ phụ với $\widehat{MBK}=\widehat{ABD}$. Do đó $\widehat{MAI}=\widehat{MKB}$ và $\Delta AMI\backsim\Delta KMB$ (g.g).'
     '\n\n' + r'Suy ra $\dfrac{MA}{MK}=\dfrac{MI}{MB}$, nên $MI\cdot MK=MA\cdot MB=\dfrac R2\cdot\dfrac{3R}{2}=\dfrac{3R^2}{4}$.'),
    ('2c', 'Tâm đường tròn chạy trên một đường cố định', 'g9/cyclic-quadrilaterals', 'VDC', geo6 + r' Tia $MC$ cắt tia $BD$ tại $K$. Chứng minh tâm đường tròn ngoại tiếp tam giác $AIK$ luôn nằm trên một đường thẳng cố định khi $I$ thay đổi trên đoạn $MC$.',
     r'Đường tròn $(AIK)$ luôn đi qua điểm cố định $N$ đối xứng với $B$ qua $M$, nên tâm nằm trên đường trung trực của $AN$.',
     fig6 + '\n\n' + r'Gọi $N$ là điểm đối xứng với $B$ qua $M$. Điểm $N$ cố định, nằm trên tia đối của tia $AB$ và $AN=BN-AB=3R-2R=R$.'
     '\n\n' + r'$KM$ vừa là đường cao vừa là trung tuyến của tam giác $KNB$, nên tam giác này cân tại $K$ và $\widehat{KNA}=\widehat{KNB}=\widehat{KBA}$.'
     '\n\n' + r'Trong tam giác vuông $AMI$, $\widehat{AIM}=90^\circ-\widehat{IAM}=90^\circ-\widehat{DAB}=\widehat{ABD}=\widehat{KBA}$. Vì $I$ nằm giữa $M$ và $K$ nên $\widehat{AIK}=180^\circ-\widehat{AIM}$. Do đó $\widehat{AIK}+\widehat{KNA}=180^\circ$, tứ giác $AIKN$ nội tiếp.'
     '\n\n' + r'Vậy đường tròn ngoại tiếp tam giác $AIK$ luôn đi qua hai điểm cố định $A$ và $N$, nên tâm của nó luôn nằm trên đường trung trực cố định của đoạn $AN$.'),
    ('1', 'Tấm vách tạo hai khu vực có diện tích nhỏ nhất', 'g9/inequalities-and-properties', 'VDC',
     'Hộp kĩ thuật của một ngôi nhà đặt sát góc tường, chiếm một hình chữ nhật kích thước 60 cm × 90 cm. Chủ nhà lắp một tấm vách thẳng chạm góc ngoài của hộp, hai đầu vách chạm hai bức tường, tạo ra hai khu vực lưu trữ hình tam giác (phần tô đậm). Tính chiều dài tấm vách để tổng diện tích hai khu vực lưu trữ nhỏ nhất.' +
     img('trung-vuong-vach', 'Hộp kĩ thuật hình chữ nhật sát góc tường, tấm vách chạm góc hộp và hai bức tường, hai tam giác hai bên hộp được tô đậm', 380),
     r'$6\sqrt{13}$ dm, tức khoảng 216 cm (tổng diện tích nhỏ nhất 54 dm²).',
     r'Đổi 90 cm $=9$ dm, 60 cm $=6$ dm, đặt cạnh dài của hộp dọc theo nền. Gọi $y$ (dm) là phần tường đứng từ nóc hộp tới đầu vách và $x$ (dm) là phần nền từ hộp tới đầu kia của vách ($x,y>0$).'
     '\n\n' + r'Hai tam giác vuông tô đậm có các cạnh góc vuông $9$ và $y$, $x$ và $6$. Chúng đồng dạng (các cạnh tương ứng song song), nên $\dfrac y9=\dfrac6x$, tức $xy=54$.'
     '\n\n' + r'Tổng diện tích là $S=\dfrac{9y+6x}{2}$. Ta có $(9y+6x)^2\ge4\cdot9y\cdot6x=216xy=11\,664$, nên $9y+6x\ge108$ và $S\ge54$ (dm²). Dấu bằng khi $9y=6x$ và $xy=54$, tức $x=9$, $y=6$.'
     '\n\n' + r'Khi đó vách chạm tường đứng ở độ cao $6+6=12$ dm và chạm nền cách góc $9+9=18$ dm. Chiều dài tấm vách là $\sqrt{12^2+18^2}=\sqrt{468}=6\sqrt{13}\approx21{,}6$ dm.'),
])

# =====================================================================================================================
# Đề 7 · THCS Ba Đình 2024–2025
fn7 = r'Cho hàm số $y=(m-3)x^2$ (với $m\ne3$) có đồ thị là parabol $(P)$.'
PQ7 = r'Cho hai biểu thức $P=\dfrac{\sqrt x-6}{\sqrt x}$ và $Q=\dfrac{6-8\sqrt x}{x-9}+\dfrac{2}{\sqrt x+3}-\dfrac{\sqrt x}{3-\sqrt x}$ với $x>0$, $x\ne9$.'
eq7 = r'Cho phương trình bậc hai $x^2-3x+m=0$.'
tank = r'Một doanh nghiệp sản xuất thùng tôn hình trụ có đường kính đáy 0,6 m và chiều cao 1 m (lấy $\pi\approx3{,}14$).'
geo7 = r'Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O;R)$. Hai đường cao $AD$, $BE$ của tam giác $ABC$ cắt nhau tại $H$.'
fig7 = img('ba-dinh', 'Tam giác ABC nội tiếp đường tròn O, hai đường cao AD và BE cắt nhau tại H, đường kính AK, F là hình chiếu của B trên AK, M là trung điểm BC')
paper('gkhnag', 'toan-9-giua-hk2-ba-dinh-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Ba Đình · 2024–2025',
      'Trường THCS Ba Đình, quận Ba Đình, Hà Nội · Ngày 22/03/2025 · 90 phút.' + SRC,
      [('Bài I. Hàm số y = ax² (1 điểm)', 2), ('Bài II. Biểu thức chứa căn (2 điểm)', 3), ('Bài III. Phương trình và hệ phương trình (3 điểm)', 3),
       ('Bài IV. Hình trụ và hình học (3,5 điểm)', 5), ('Bài V. Trang tạp chí có diện tích nhỏ nhất (0,5 điểm)', 1)], [
    ('a', 'Tìm hệ số để parabol đi qua một điểm', 'g9/function-y-equals-ax2', 'NB', fn7 + ' Tìm $m$ để $(P)$ đi qua điểm $K(-3;18)$.',
     '$m=5$', r'$(P)$ đi qua $K(-3;18)$ khi $18=(m-3)\cdot(-3)^2$, tức $9(m-3)=18$, $m-3=2$, $m=5$ (thoả mãn $m\ne3$).'),
    ('b', 'Giao điểm của parabol và đường thẳng', 'g9/function-y-equals-ax2', 'TH', fn7 + r' Với $m=5$, tìm toạ độ giao điểm của $(P)$ với đường thẳng $(d)\colon y=-7x+4$.',
     r'$\left(\dfrac12;\dfrac12\right)$ và $(-4;32)$.',
     r'Với $m=5$, $(P)\colon y=2x^2$. Hoành độ giao điểm thoả mãn $2x^2=-7x+4$, tức $2x^2+7x-4=0$. Ta có $\Delta=49+32=81$, nên $x=\dfrac{-7+9}{4}=\dfrac12$ hoặc $x=\dfrac{-7-9}{4}=-4$.'
     '\n\n' + r'Với $x=\dfrac12$ thì $y=\dfrac12$; với $x=-4$ thì $y=32$. Vậy hai giao điểm là $\left(\dfrac12;\dfrac12\right)$ và $(-4;32)$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', PQ7 + ' Tính giá trị của biểu thức $P$ khi $x=25$.',
     r'$P=-\dfrac15$', r'$x=25$ thoả mãn điều kiện, $\sqrt{25}=5$. Thay vào được $P=\dfrac{5-6}{5}=-\dfrac15$.'),
    ('2', 'Rút gọn biểu thức chứa căn', 'g9/simplifying-root-expressions', 'TH', PQ7 + ' Rút gọn biểu thức $Q$.',
     r'$Q=\dfrac{\sqrt x}{\sqrt x+3}$',
     r'Với $x>0$, $x\ne9$: $-\dfrac{\sqrt x}{3-\sqrt x}=\dfrac{\sqrt x}{\sqrt x-3}$. Quy đồng mẫu $(\sqrt x-3)(\sqrt x+3)$: $$Q=\dfrac{6-8\sqrt x+2(\sqrt x-3)+\sqrt x(\sqrt x+3)}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{x-3\sqrt x}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{\sqrt x}{\sqrt x+3}.$$'),
    ('3', 'Chứng minh biểu thức không nhận giá trị nguyên dương', 'g9/simplifying-root-expressions', 'VD', PQ7 + ' Chứng tỏ rằng không có giá trị nguyên nào của $x$ để biểu thức $T=P\\cdot Q$ nhận giá trị nguyên dương.',
     r'$T=1-\dfrac{9}{\sqrt x+3}<1$ nên $T$ không là số nguyên dương.',
     r'Ta có $T=\dfrac{\sqrt x-6}{\sqrt x}\cdot\dfrac{\sqrt x}{\sqrt x+3}=\dfrac{\sqrt x-6}{\sqrt x+3}=1-\dfrac{9}{\sqrt x+3}$.'
     '\n\n' + r'Vì $\dfrac{9}{\sqrt x+3}>0$ nên $T<1$ với mọi $x>0$, $x\ne9$. Số nguyên dương nhỏ nhất là 1, nên $T$ không thể nhận giá trị nguyên dương, dù $x$ là số nguyên hay không.'),
    ('1', 'Bài toán đội xe chở quà', 'g9/g9-equation-word-problems', 'TH',
     'Giải bài toán bằng cách lập phương trình hoặc hệ phương trình. Để chở hết 60 tấn quà tặng đồng bào vùng cao, một đội xe dự định dùng một số xe cùng loại. Trước khi khởi hành có 2 xe phải đi làm việc khác, nên mỗi xe còn lại phải chở nhiều hơn dự định 1 tấn mới hết. Theo kế hoạch, đội dự định dùng bao nhiêu xe?',
     '12 xe.',
     r'Gọi số xe dự định là $x$ ($x\in\mathbb N$, $x>2$). Mỗi xe dự định chở $\dfrac{60}{x}$ tấn, thực tế chở $\dfrac{60}{x-2}$ tấn. Ta có phương trình $\dfrac{60}{x-2}-\dfrac{60}{x}=1$.'
     '\n\n' + r'Nhân hai vế với $x(x-2)$ được $120=x^2-2x$, hay $x^2-2x-120=0$. Phương trình có hai nghiệm $x=12$ (thoả mãn) và $x=-10$ (loại). Vậy đội dự định dùng 12 xe.'),
    ('2a', 'Giải phương trình bậc hai', 'g9/quadratic-equations', 'NB', eq7 + ' Giải phương trình với $m=1$.',
     r'$x=\dfrac{3\pm\sqrt5}{2}$', r'Với $m=1$: $x^2-3x+1=0$, $\Delta=9-4=5>0$. Phương trình có hai nghiệm $x_1=\dfrac{3+\sqrt5}{2}$, $x_2=\dfrac{3-\sqrt5}{2}$.'),
    ('2b', 'Tham số và hệ thức bậc nhất giữa hai nghiệm', 'g9/vietes-theorem', 'VD', eq7 + r' Tìm $m$ để phương trình có hai nghiệm phân biệt thoả mãn $x_1-2x_2=6$.',
     '$m=-4$',
     r'Phương trình có hai nghiệm phân biệt khi $\Delta=9-4m>0$, tức $m<\dfrac94$. Theo định lí Viète, $x_1+x_2=3$ và $x_1x_2=m$.'
     '\n\n' + r'Từ $x_1+x_2=3$ và $x_1-2x_2=6$, trừ vế được $3x_2=-3$, nên $x_2=-1$ và $x_1=4$. Suy ra $m=x_1x_2=-4$, thoả mãn $m<\dfrac94$.'),
    ('1a', 'Thể tích hình trụ', 'g9/cylinders-and-cones', 'NB', tank + ' Tính thể tích của mỗi thùng tôn.',
     '0,2826 m³', r'Bán kính đáy là $0{,}6:2=0{,}3$ m. Thể tích thùng là $V=\pi R^2h\approx3{,}14\cdot0{,}3^2\cdot1=0{,}2826$ (m³).'),
    ('1b', 'Chi phí làm mặt xung quanh hình trụ', 'g9/cylinders-and-cones', 'TH', tank + ' Chi phí làm mỗi thùng (không tính nắp và đáy) là 100 nghìn đồng mỗi mét vuông. Tính số tiền doanh nghiệp cần chi để sản xuất 500 thùng tôn đó.',
     '94 200 nghìn đồng, tức 94 200 000 đồng.',
     r'Diện tích xung quanh một thùng là $S=2\pi Rh\approx2\cdot3{,}14\cdot0{,}3\cdot1=1{,}884$ (m²). Số tiền cần chi là $1{,}884\cdot100\cdot500=94\,200$ nghìn đồng, tức 94 200 000 đồng.'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo7 + ' Chứng minh $A,E,D,B$ cùng thuộc một đường tròn.',
     '$A,E,D,B$ cùng thuộc đường tròn đường kính $AB$.',
     fig7 + '\n\n' + r'Ta có $\widehat{ADB}=\widehat{AEB}=90^\circ$. Hai tam giác vuông $ADB$, $AEB$ có chung cạnh huyền $AB$, nên $D$ và $E$ cùng thuộc đường tròn đường kính $AB$. Vậy $A,E,D,B$ cùng thuộc đường tròn đường kính $AB$.'
     '\n\n' + 'Hướng dẫn chấm của trường ghi "đường kính $BE$", đó là chỗ viết nhầm: cạnh huyền chung của hai tam giác vuông là $AB$.'),
    ('2b', 'Tam giác đồng dạng và hệ thức với bán kính', 'g9/inscribed-angles', 'VD', geo7 + r' Kẻ đường kính $AK$ của $(O)$. Chứng minh $\Delta ADB\backsim\Delta ACK$ và $AB\cdot AC=2AD\cdot R$.',
     r'$\Delta ADB\backsim\Delta ACK$ (g.g), $AB\cdot AC=AD\cdot AK=2AD\cdot R$.',
     fig7 + '\n\n' + r'Góc $ACK$ nội tiếp chắn nửa đường tròn nên $\widehat{ACK}=90^\circ=\widehat{ADB}$. Lại có $\widehat{ABD}=\widehat{AKC}$ (cùng chắn cung $AC$). Vậy $\Delta ADB\backsim\Delta ACK$ (g.g).'
     '\n\n' + r'Suy ra $\dfrac{AB}{AK}=\dfrac{AD}{AC}$, nên $AB\cdot AC=AD\cdot AK=AD\cdot2R$.'),
    ('2c', 'Tứ giác nội tiếp và ba điểm thẳng hàng', 'g9/cyclic-quadrilaterals', 'VDC', geo7 + r' Kẻ đường kính $AK$ của $(O)$. Gọi $F$ là hình chiếu của $B$ trên $AK$, $M$ là trung điểm của $BC$. Chứng minh $BOFM$ là tứ giác nội tiếp, từ đó suy ra ba điểm $E,F,M$ thẳng hàng.',
     '$BOFM$ nội tiếp đường tròn đường kính $OB$; $E,F,M$ thẳng hàng.',
     fig7 + '\n\n' + r'Tam giác $BOC$ cân tại $O$ nên trung tuyến $OM$ cũng là đường cao, $\widehat{OMB}=90^\circ$. Lại có $\widehat{OFB}=90^\circ$. Vậy $M,F$ cùng thuộc đường tròn đường kính $OB$, tứ giác $BOFM$ nội tiếp.'
     '\n\n' + r'Do đó $\widehat{BFM}=\widehat{BOM}$ (cùng chắn cung $BM$). Mà $\widehat{BOM}=\dfrac12\widehat{BOC}=\widehat{BAC}=\widehat{BAE}$. Vậy $\widehat{BFM}=\widehat{BAE}$.'
     '\n\n' + r'Vì $\widehat{AFB}=\widehat{AEB}=90^\circ$ nên $A,B,F,E$ cùng thuộc đường tròn đường kính $AB$, suy ra $\widehat{AFE}=\widehat{ABE}$ (cùng chắn cung $AE$).'
     '\n\n' + r'Cộng lại: $\widehat{AFE}+\widehat{BFM}=\widehat{ABE}+\widehat{BAE}=90^\circ$. Do đó $\widehat{AFE}+\widehat{AFB}+\widehat{BFM}=90^\circ+90^\circ=180^\circ$, nên $E,F,M$ thẳng hàng.'),
    ('1', 'Kích thước trang tạp chí để diện tích nhỏ nhất', 'g9/inequalities-and-properties', 'VDC',
     'Một trang tạp chí hình chữ nhật có lề trên và lề dưới đều là 3 cm, lề trái và lề phải đều là 2 cm. Phần còn lại để in chữ là hình chữ nhật có diện tích 384 cm². Tìm chiều ngang và chiều dọc của trang tạp chí để diện tích trang nhỏ nhất.',
     'Chiều ngang 20 cm, chiều dọc 30 cm (diện tích 600 cm²).',
     r'Gọi chiều ngang phần in chữ là $x$ (cm, $x>0$), chiều dọc phần in chữ là $\dfrac{384}{x}$ cm. Trang có chiều ngang $x+4$ và chiều dọc $\dfrac{384}{x}+6$, diện tích $$S=(x+4)\left(\dfrac{384}{x}+6\right)=408+6x+\dfrac{1536}{x}.$$'
     '\n\n' + r'Ta có $6x+\dfrac{1536}{x}-192=\dfrac{6(x-16)^2}{x}\ge0$, nên $S\ge408+192=600$. Dấu bằng khi $x=16$. Khi đó trang có chiều ngang $20$ cm và chiều dọc $\dfrac{384}{16}+6=30$ cm.'),
])

# =====================================================================================================================
# Đề 8 · THCS Mai Dịch (Cầu Giấy) 2024–2025
AB8 = r'Cho hai biểu thức $A=\dfrac{\sqrt x-2}{\sqrt x-1}$ và $B=\dfrac{\sqrt x}{\sqrt x+1}+\dfrac{1}{1-\sqrt x}+\dfrac{2}{x-1}$ với $x\ge0$, $x\ne1$.'
geo8 = (r'Cho nửa đường tròn $(O)$ đường kính $AB$. Trên nửa đường tròn lấy điểm $C$ (khác $A$, $B$), trên cung $CB$ lấy điểm $D$ (khác $C$, $B$). '
        r'Kẻ $CH\perp AB$ tại $H$, $CK\perp AD$ tại $K$. Gọi $I$ là giao điểm của hai đoạn thẳng $AD$ và $CH$.')
fig8 = img('mai-dich', 'Nửa đường tròn đường kính AB, C và D trên nửa đường tròn, CH vuông góc AB, CK vuông góc AD, AD cắt CH tại I, tia CK cắt HD tại P và cắt AB tại M')
paper('gkhnah', 'toan-9-giua-hk2-mai-dich-cau-giay-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Mai Dịch · Cầu Giấy · 2024–2025',
      'Trường THCS Mai Dịch, quận Cầu Giấy, Hà Nội · Năm học 2024–2025 · 90 phút.' + SRC,
      [('Bài 1. Biểu thức chứa căn (2 điểm)', 3), ('Bài 2. Bất phương trình và bài toán thực tế (2 điểm)', 2), ('Bài 3. Phương trình bậc hai (2 điểm)', 3),
       ('Bài 4. Hình quạt và hình học (3,5 điểm)', 4), ('Bài 5. Hộp có thể tích lớn nhất (0,5 điểm)', 1)], [
    ('a', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB8 + ' Tính giá trị của biểu thức $A$ khi $x=9$.',
     r'$A=\dfrac12$', r'$x=9$ thoả mãn điều kiện, $\sqrt9=3$. Thay vào được $A=\dfrac{3-2}{3-1}=\dfrac12$.'),
    ('b', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB8 + r' Chứng minh $B=\dfrac{\sqrt x-1}{\sqrt x+1}$.',
     r'$B=\dfrac{\sqrt x-1}{\sqrt x+1}$',
     r'Với $x\ge0$, $x\ne1$: $\dfrac{1}{1-\sqrt x}=-\dfrac{1}{\sqrt x-1}$. Quy đồng mẫu $(\sqrt x-1)(\sqrt x+1)$: $$B=\dfrac{\sqrt x(\sqrt x-1)-(\sqrt x+1)+2}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{x-2\sqrt x+1}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x-1}{\sqrt x+1}.$$'),
    ('c', 'Tìm số nguyên để biểu thức không dương', 'g9/linear-inequalities-one-unknown', 'VD', AB8 + r' Cho $P=A\cdot B$. Tìm các giá trị nguyên của $x$ để $|P|+P=0$.',
     r'$x\in\{0;2;3;4\}$',
     r'Ta có $P=\dfrac{\sqrt x-2}{\sqrt x-1}\cdot\dfrac{\sqrt x-1}{\sqrt x+1}=\dfrac{\sqrt x-2}{\sqrt x+1}$.'
     '\n\n' + r'$|P|+P=0$ khi và chỉ khi $|P|=-P$, tức $P\le0$. Vì $\sqrt x+1>0$ nên cần $\sqrt x-2\le0$, tức $0\le x\le4$. Kết hợp $x\ne1$ và $x$ nguyên được $x\in\{0;2;3;4\}$.'),
    ('2.1', 'Số thùng sữa xe chở được tối đa', 'g9/linear-inequalities-one-unknown', 'TH',
     'Một xe tải chở sữa tươi cho nhà máy. Mỗi thùng sữa nặng trung bình 10 kg. Trọng tải khuyến nghị của xe (tổng khối lượng tối đa cho phép xe chở) là 5 tấn. Bác lái xe nặng 75 kg. Xe chở được tối đa bao nhiêu thùng sữa?',
     '492 thùng.',
     r'Gọi số thùng sữa xe chở là $x$ ($x\in\mathbb N$). Đổi 5 tấn $=5000$ kg. Ta có $10x+75\le5000$, tức $x\le492{,}5$. Vì $x$ là số tự nhiên nên xe chở được tối đa 492 thùng.'),
    ('2.2', 'Bài toán thu mua cá vượt kế hoạch', 'g9/g9-equation-word-problems', 'TH',
     'Giải bài toán bằng cách lập phương trình hoặc hệ phương trình. Một cơ sở sản xuất nước mắm dự định thu mua 120 tấn cá trong một thời gian nhất định. Nhờ đổi mới cách thu mua, mỗi tuần cơ sở mua vượt mức 6 tấn, vì vậy hoàn thành kế hoạch sớm 1 tuần và còn vượt mức 10 tấn cá. Tính lượng cá cơ sở phải mua mỗi tuần theo kế hoạch.',
     '20 tấn.',
     r'Gọi lượng cá mua mỗi tuần theo kế hoạch là $x$ (tấn, $0<x<120$). Số tuần dự định là $\dfrac{120}{x}$. Thực tế mỗi tuần mua $x+6$ tấn, tổng cộng $130$ tấn, trong $\dfrac{130}{x+6}$ tuần. Ta có phương trình $\dfrac{120}{x}-\dfrac{130}{x+6}=1$.'
     '\n\n' + r'Nhân hai vế với $x(x+6)$ được $120(x+6)-130x=x^2+6x$, hay $x^2+16x-720=0$. Phương trình có hai nghiệm $x=20$ (thoả mãn) và $x=-36$ (loại). Vậy theo kế hoạch mỗi tuần cơ sở mua 20 tấn cá.'),
    ('3.1a', 'Giải phương trình bậc hai nhẩm nghiệm', 'g9/quadratic-equations', 'NB', r'Giải phương trình $2x^2-9x+7=0$.',
     r'$x_1=1$, $x_2=\dfrac72$', r'Ta có $a+b+c=2-9+7=0$, nên phương trình có hai nghiệm $x_1=1$ và $x_2=\dfrac ca=\dfrac72$.'),
    ('3.1b', 'Giải phương trình bậc hai có hệ số chứa căn', 'g9/quadratic-equations', 'TH', r'Giải phương trình $x^2+6\sqrt2x+2=0$.',
     r'$x=-3\sqrt2\pm4$', r'Ta có $b^{\prime}=3\sqrt2$ và $\Delta^{\prime}=(3\sqrt2)^2-2=16>0$, $\sqrt{\Delta^{\prime}}=4$. Phương trình có hai nghiệm $x_1=-3\sqrt2+4$ và $x_2=-3\sqrt2-4$.'),
    ('3.2', 'Tham số và tổng bình phương hai nghiệm', 'g9/vietes-theorem', 'VD', r'Cho phương trình $x^2-6x-2m+3=0$. Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1,x_2$ thoả mãn $x_1^2+x_2^2=20$.',
     r'$m=-\dfrac52$',
     r'Phương trình có hai nghiệm phân biệt khi $\Delta^{\prime}=9-(-2m+3)=2m+6>0$, tức $m>-3$. Theo định lí Viète, $x_1+x_2=6$ và $x_1x_2=-2m+3$.'
     '\n\n' + r'Ta có $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=36+4m-6=30+4m$. Từ $30+4m=20$ được $m=-\dfrac52$, thoả mãn $m>-3$.'),
    ('4.1', 'Diện tích phần giấy của quạt', 'g9/arc-length-sector-area', 'TH',
     'Một chiếc quạt giấy khi xoè ra có dạng nửa hình tròn bán kính 2,2 dm. Phần giấy của quạt là phần nửa hình vành khuyên, khi gấp lại thì phần giấy dài khoảng 1,6 dm. Tính diện tích phần giấy của quạt (làm tròn đến hàng phần trăm của dm²).',
     'Khoảng 7,04 dm²',
     r'Phần giấy là nửa hình vành khuyên có bán kính ngoài $2{,}2$ dm và bán kính trong $2{,}2-1{,}6=0{,}6$ dm. Diện tích là $\dfrac{\pi(2{,}2^2-0{,}6^2)}{2}=2{,}24\pi\approx7{,}04$ (dm²).'),
    ('4.2a', 'Chứng minh tứ giác nội tiếp', 'g9/cyclic-quadrilaterals', 'TH', geo8 + ' Chứng minh $AHKC$ là tứ giác nội tiếp.',
     '$A,H,K,C$ cùng thuộc đường tròn đường kính $AC$.',
     fig8 + '\n\n' + r'Ta có $\widehat{AHC}=90^\circ$ và $\widehat{AKC}=90^\circ$. Hai tam giác vuông $AHC$ và $AKC$ có chung cạnh huyền $AC$, nên $H,K$ cùng thuộc đường tròn đường kính $AC$. Vậy tứ giác $AHKC$ nội tiếp.'),
    ('4.2b', 'Hai góc bằng nhau và hệ thức tích', 'g9/inscribed-angles', 'VD', geo8 + r' Chứng minh $\widehat{KCH}=\widehat{DCB}$ và $AI\cdot AD=AH\cdot AB$.',
     r'$\widehat{KCH}=\widehat{KAH}=\widehat{DCB}$; $\Delta AIH\backsim\Delta ABD$.',
     fig8 + '\n\n' + r'Tứ giác $AHKC$ nội tiếp nên $\widehat{KCH}=\widehat{KAH}=\widehat{DAB}$ (cùng chắn cung $KH$). Trong $(O)$, $\widehat{DAB}=\widehat{DCB}$ (cùng chắn cung $DB$). Vậy $\widehat{KCH}=\widehat{DCB}$.'
     '\n\n' + r'Góc $ADB$ nội tiếp chắn nửa đường tròn nên $\widehat{ADB}=90^\circ=\widehat{AHI}$. Hai tam giác $AIH$ và $ABD$ có chung góc $A$, nên đồng dạng (g.g). Suy ra $\dfrac{AI}{AB}=\dfrac{AH}{AD}$, hay $AI\cdot AD=AH\cdot AB$.'),
    ('4.2c', 'Chứng minh hai đường thẳng song song', 'g9/inscribed-angles', 'VDC', geo8 + r' Tia $CK$ cắt đoạn thẳng $HD$ tại $P$. Chứng minh $IP\parallel CD$.',
     r'$\dfrac{HP}{HD}=\dfrac{HI}{HC}$ nên $IP\parallel CD$.',
     fig8 + '\n\n' + r'Gọi $M$ là giao điểm của tia $CK$ với $AB$. Trong tam giác $ACM$, hai đường cao $AK$ và $CH$ cắt nhau tại $I$, nên $I$ là trực tâm và $MI\perp AC$. Góc $ACB$ nội tiếp chắn nửa đường tròn nên $BC\perp AC$. Do đó $MI\parallel BC$.'
     '\n\n' + r'Trong tam giác $HCB$, $MI\parallel BC$ nên $\dfrac{HI}{HC}=\dfrac{HM}{HB}$ (1). Lại có $MP\parallel BD$ (cùng vuông góc với $AD$), nên trong tam giác $HDB$ có $\dfrac{HP}{HD}=\dfrac{HM}{HB}$ (2).'
     '\n\n' + r'Từ (1) và (2) suy ra $\dfrac{HP}{HD}=\dfrac{HI}{HC}$. Theo định lí Thalès đảo trong tam giác $HCD$, $IP\parallel CD$.'),
    ('1', 'Hộp không nắp có thể tích lớn nhất', 'g9/inequalities-and-properties', 'VDC',
     r'Từ một tấm nhôm hình vuông cạnh 12 cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau cạnh $x$ (cm), rồi gấp lên để được một cái hộp không nắp. Tìm $x$ để thể tích của hộp lớn nhất.',
     r'$x=2$, thể tích lớn nhất 128 cm³.',
     r'Hộp có đáy là hình vuông cạnh $12-2x$ và chiều cao $x$, với $0<x<6$. Thể tích $V=x(12-2x)^2$ (cm³).'
     '\n\n' + r'Ta có $128-V=128-144x+48x^2-4x^3=-4(x-2)^2(x-8)$. Vì $x<6$ nên $x-8<0$, suy ra $128-V\ge0$, tức $V\le128$. Dấu bằng khi $x=2$. Vậy cắt bốn hình vuông cạnh 2 cm thì hộp có thể tích lớn nhất là 128 cm³.'),
])

# =====================================================================================================================
# Đề 9 · THCS Chương Dương (Hoàn Kiếm) 2024–2025
cd9 = '158 164 148 150 160 151 155 152 152 163 153 154 154 154 155 155 168 157 155 156 156 156 156 157 157 151 158 150 162 163 163 163 152 163 148 165 167 168 158 170'.split()
st9 = ('Kết quả đo chiều cao (đơn vị: cm) của 40 học sinh được thống kê trong bảng sau.' + table(*[cd9[i:i + 10] for i in range(0, 40, 10)]) +
       'Theo quy định của một công ty may, cỡ áo S ứng với chiều cao từ 146 cm đến dưới 152 cm, cỡ M từ 152 cm đến dưới 158 cm, cỡ L từ 158 cm đến dưới 164 cm, cỡ XL từ 164 cm đến 170 cm.')
AB9 = r'Cho hai biểu thức $A=\dfrac{2}{\sqrt x-2}$ và $B=\dfrac{3}{\sqrt x-2}+\dfrac{\sqrt x+1}{\sqrt x+2}-\dfrac{2\sqrt x}{4-x}$ với $x\ge0$, $x\ne4$.'
geo9 = (r'Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O)$. Vẽ các đường cao $AD$, $BE$, $CF$ của tam giác $ABC$ ($D\in BC$, $E\in AC$, $F\in AB$), $H$ là trực tâm. Gọi $AQ$ là đường kính của đường tròn $(O)$.')
fig9 = img('chuong-duong', 'Tam giác ABC nội tiếp đường tròn O, ba đường cao cắt nhau tại H, đường kính AQ, EF cắt AD tại P, AQ cắt BC tại I, PI song song HQ')
garden = 'Một gia đình xây bồn cây hình tròn bán kính 15 m. Phần hình quạt tròn $AOB$ với $\\widehat{AOB}=120^\\circ$ dùng để trồng hoa, phần còn lại lát gạch (lấy $\\pi\\approx3{,}14$).' + img('chuong-duong-quat', 'Bồn cây hình tròn tâm O bán kính 15 m, hình quạt AOB góc 120 độ được tô màu', 260)
paper('gkhnai', 'toan-9-giua-hk2-chuong-duong-hoan-kiem-2024-2025', 'Đề giữa học kì II Toán 9 · THCS Chương Dương · Hoàn Kiếm · 2024–2025',
      'Trường THCS Chương Dương, quận Hoàn Kiếm, Hà Nội · Ngày 15/3/2025 · 90 phút.' + SRC,
      [('Bài I. Thống kê và xác suất (1,5 điểm)', 3), ('Bài II. Biểu thức chứa căn (2 điểm)', 3), ('Bài III. Giải bài toán bằng cách lập phương trình, hệ phương trình (2,5 điểm)', 2),
       ('Bài IV. Hình quạt và hình học (3,5 điểm)', 5), ('Bài V. Bài toán ổ khoá (0,5 điểm)', 1)], [
    ('1a', 'Lập bảng tần số ghép nhóm theo cỡ áo', 'g9/grouped-frequency-tables', 'TH', st9 + ' Lập bảng tần số ghép nhóm và tần số tương đối ghép nhóm theo cỡ áo.',
     'S: 6 (15%); M: 18 (45%); L: 10 (25%); XL: 6 (15%).',
     'Đếm số học sinh trong từng khoảng chiều cao:' + table(['Cỡ áo', 'Chiều cao (cm)', 'Tần số', 'Tần số tương đối'], ['S', '[146; 152)', '6', '15%'], ['M', '[152; 158)', '18', '45%'],
                                                             ['L', '[158; 164)', '10', '25%'], ['XL', '[164; 170]', '6', '15%'], ['Cộng', '', '40', '100%']) +
     r'Chẳng hạn cỡ S gồm các chiều cao 148; 148; 150; 150; 151; 151, tần số tương đối là $\dfrac{6}{40}\cdot100\%=15\%$.'),
    ('1b', 'Vẽ biểu đồ cột tần số tương đối', 'g9/grouped-frequency-tables', 'TH', st9 + ' Vẽ biểu đồ tần số tương đối ghép nhóm dạng biểu đồ cột để biểu diễn mẫu số liệu ghép nhóm theo cỡ áo.',
     'Bốn cột cao 15%, 45%, 25%, 15%.',
     'Dùng bảng ở câu a. Trục ngang ghi các cỡ áo S, M, L, XL, trục đứng ghi tần số tương đối (%), mỗi cỡ một cột có chiều cao bằng tần số tương đối của nó.' +
     img('chuong-duong-cot', 'Biểu đồ cột tần số tương đối: S 15%, M 45%, L 25%, XL 15%', 420)),
    ('2', 'Xác suất chọn học sinh cao từ 1,58 m trở lên', 'g9/event-probability-experiments', 'TH', st9 + ' Chọn ngẫu nhiên một học sinh trong 40 học sinh trên. Tính xác suất chọn được học sinh có chiều cao từ 1,58 m trở lên.',
     '0,4', r'Đổi 1,58 m $=158$ cm. Học sinh cao từ 158 cm trở lên thuộc cỡ L và XL, có $10+6=16$ em. Xác suất cần tìm là $\dfrac{16}{40}=0{,}4$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB9 + ' Tính giá trị của biểu thức $A$ khi $x=64$.',
     r'$A=\dfrac13$', r'$x=64$ thoả mãn điều kiện, $\sqrt{64}=8$. Thay vào được $A=\dfrac{2}{8-2}=\dfrac13$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB9 + r' Chứng minh rằng $B=\dfrac{\sqrt x+2}{\sqrt x-2}$.',
     r'$B=\dfrac{\sqrt x+2}{\sqrt x-2}$',
     r'Với $x\ge0$, $x\ne4$: $-\dfrac{2\sqrt x}{4-x}=\dfrac{2\sqrt x}{(\sqrt x-2)(\sqrt x+2)}$. Quy đồng mẫu: $$B=\dfrac{3(\sqrt x+2)+(\sqrt x+1)(\sqrt x-2)+2\sqrt x}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{x+4\sqrt x+4}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{(\sqrt x+2)^2}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{\sqrt x+2}{\sqrt x-2}.$$'),
    ('3', 'Giải bất phương trình chứa căn', 'g9/linear-inequalities-one-unknown', 'VD', AB9 + r' Cho $P=\dfrac AB$. Tìm các giá trị của $x$ để $P\ge\dfrac{2}{x+2}$.',
     r'$x=0$ hoặc $x\ge1$, $x\ne4$.',
     r'Ta có $P=\dfrac{2}{\sqrt x-2}\cdot\dfrac{\sqrt x-2}{\sqrt x+2}=\dfrac{2}{\sqrt x+2}$. Hai mẫu $\sqrt x+2$ và $x+2$ đều dương, nên $$\dfrac{2}{\sqrt x+2}\ge\dfrac{2}{x+2}\iff x+2\ge\sqrt x+2\iff\sqrt x(\sqrt x-1)\ge0.$$'
     '\n\n' + r'Điều này đúng khi $\sqrt x=0$ hoặc $\sqrt x\ge1$, tức $x=0$ hoặc $x\ge1$. Kết hợp điều kiện được $x=0$ hoặc $x\ge1$, $x\ne4$.'),
    ('1', 'Bài toán hai công nhân làm chung', 'g9/simultaneous-equation-problems', 'VD',
     'Hai công nhân làm chung một công việc thì sau 5 giờ 50 phút xong việc. Sau khi làm chung 5 giờ thì người thứ nhất đi làm việc khác, người thứ hai làm tiếp 2 giờ nữa mới xong. Hỏi nếu làm riêng thì mỗi người cần bao lâu để xong công việc?',
     'Người thứ nhất 10 giờ, người thứ hai 14 giờ.',
     r'Đổi 5 giờ 50 phút $=\dfrac{35}{6}$ giờ. Gọi thời gian làm riêng xong việc của người thứ nhất, người thứ hai lần lượt là $x$, $y$ (giờ, $x,y>\dfrac{35}{6}$). Mỗi giờ hai người làm được $\dfrac1x$ và $\dfrac1y$ công việc.'
     '\n\n' + r'Ta có hệ $\dfrac1x+\dfrac1y=\dfrac{6}{35}$ và $\dfrac5x+\dfrac7y=1$ (5 giờ làm chung và 2 giờ người thứ hai làm thêm). Đặt $u=\dfrac1x$, $v=\dfrac1y$: từ $5u+5v=\dfrac67$ và $5u+7v=1$ được $2v=\dfrac17$, nên $v=\dfrac1{14}$ và $u=\dfrac{6}{35}-\dfrac1{14}=\dfrac1{10}$.'
     '\n\n' + 'Vậy $x=10$, $y=14$ (thoả mãn). Người thứ nhất làm riêng mất 10 giờ, người thứ hai làm riêng mất 14 giờ.'),
    ('2', 'Bài toán ca nô xuôi ngược dòng', 'g9/g9-equation-word-problems', 'VD',
     'Lúc 6 giờ 30 phút sáng, một ca nô xuôi dòng sông từ A đến B dài 48 km. Đến B, ca nô nghỉ 30 phút rồi ngược dòng về A lúc 10 giờ 36 phút cùng ngày. Tìm vận tốc riêng của ca nô, biết vận tốc dòng nước là 3 km/h.',
     '27 km/h.',
     r'Gọi vận tốc riêng của ca nô là $x$ (km/h, $x>3$). Thời gian xuôi dòng là $\dfrac{48}{x+3}$ giờ, ngược dòng là $\dfrac{48}{x-3}$ giờ. Từ 6 giờ 30 phút đến 10 giờ 36 phút là 4 giờ 6 phút $=4{,}1$ giờ, trừ 0,5 giờ nghỉ còn $3{,}6$ giờ đi đường.'
     '\n\n' + r'Ta có phương trình $\dfrac{48}{x+3}+\dfrac{48}{x-3}=3{,}6$, tức $96x=3{,}6(x^2-9)$, hay $3x^2-80x-27=0$. Ta có $\Delta^{\prime}=1600+81=1681=41^2$, nên $x=\dfrac{40+41}{3}=27$ (thoả mãn) hoặc $x=-\dfrac13$ (loại). Vậy vận tốc riêng của ca nô là 27 km/h.'),
    ('1a', 'Chiều dài hàng rào quanh hình quạt', 'g9/arc-length-sector-area', 'TH', garden + ' Chủ nhà làm hàng rào quanh phần trồng hoa (cung $AB$ và hai bán kính $OA$, $OB$). Tính chiều dài hàng rào.',
     'Khoảng 61,4 m', r'Độ dài cung $AB$ là $\dfrac{\pi\cdot15\cdot120}{180}=10\pi$ m. Chiều dài hàng rào là $10\pi+15+15\approx31{,}4+30=61{,}4$ (m).'),
    ('1b', 'Diện tích phần lát gạch', 'g9/arc-length-sector-area', 'TH', garden + ' Tính diện tích phần lát gạch.',
     'Khoảng 471 m²', r'Diện tích bồn cây là $\pi\cdot15^2=225\pi$ m², diện tích phần trồng hoa là $\dfrac{225\pi\cdot120}{360}=75\pi$ m². Diện tích phần lát gạch là $225\pi-75\pi=150\pi\approx471$ (m²).'),
    ('2a', 'Chứng minh tứ giác nội tiếp', 'g9/cyclic-quadrilaterals', 'TH', geo9 + ' Chứng minh tứ giác $BCEF$ là tứ giác nội tiếp.',
     '$B,C,E,F$ cùng thuộc đường tròn đường kính $BC$.',
     fig9 + '\n\n' + r'Ta có $\widehat{BEC}=\widehat{BFC}=90^\circ$. Hai tam giác vuông $BEC$, $BFC$ có chung cạnh huyền $BC$ nên $E,F$ thuộc đường tròn đường kính $BC$. Vậy tứ giác $BCEF$ nội tiếp.'),
    ('2b', 'Hai góc bằng nhau và hệ thức tích', 'g9/inscribed-angles', 'VD', geo9 + r' Chứng minh $\widehat{BAD}=\widehat{QAC}$ và $AE\cdot AQ=AB\cdot AH$.',
     r'$\Delta BAD\backsim\Delta QAC$; $\Delta ABQ\backsim\Delta AEH$.',
     fig9 + '\n\n' + r'Góc $ACQ$ nội tiếp chắn nửa đường tròn nên $\widehat{ACQ}=90^\circ=\widehat{ADB}$. Lại có $\widehat{ABD}=\widehat{AQC}$ (cùng chắn cung $AC$). Do đó $\Delta BAD\backsim\Delta QAC$ (g.g), suy ra $\widehat{BAD}=\widehat{QAC}$.'
     '\n\n' + r'Cộng thêm $\widehat{DAQ}$ vào hai góc bằng nhau đó được $\widehat{BAQ}=\widehat{DAC}=\widehat{HAE}$. Góc $ABQ$ nội tiếp chắn nửa đường tròn nên $\widehat{ABQ}=90^\circ=\widehat{AEH}$. Vậy $\Delta ABQ\backsim\Delta AEH$ (g.g), suy ra $\dfrac{AB}{AE}=\dfrac{AQ}{AH}$, hay $AE\cdot AQ=AB\cdot AH$.'),
    ('2c', 'Chứng minh hai đường thẳng song song', 'g9/inscribed-angles', 'VDC', geo9 + r' Gọi $P$ là giao điểm của $EF$ và $AD$, $AQ$ cắt $BC$ tại $I$. Chứng minh $PI\parallel HQ$.',
     r'$\dfrac{AI}{AQ}=\dfrac{AP}{AH}$ nên $PI\parallel HQ$.',
     fig9 + '\n\n' + r'Tứ giác $BCEF$ nội tiếp nên $\widehat{AEF}=\widehat{ABC}$, tức $\widehat{AEP}=\widehat{ABI}$. Theo câu b, $\widehat{BAI}=\widehat{BAQ}=\widehat{EAH}=\widehat{EAP}$. Do đó $\Delta ABI\backsim\Delta AEP$ (g.g), suy ra $\dfrac{AB}{AE}=\dfrac{AI}{AP}$.'
     '\n\n' + r'Cũng theo câu b, $\dfrac{AB}{AE}=\dfrac{AQ}{AH}$. Vậy $\dfrac{AI}{AP}=\dfrac{AQ}{AH}$, tức $\dfrac{AI}{AQ}=\dfrac{AP}{AH}$. Theo định lí Thalès đảo trong tam giác $AHQ$, $PI\parallel HQ$.'),
    ('1', 'Bài toán ổ khoá và chìa khoá', 'g9/entrance-exam-overview', 'VDC',
     'Ba người cùng cất tài liệu quan trọng vào một cái két. Phải làm cho cái két ít nhất bao nhiêu ổ khoá và bao nhiêu chìa khoá để két chỉ mở được khi có mặt ít nhất 2 trong 3 người?',
     '3 ổ khoá, mỗi ổ 2 chìa (6 chìa).',
     r'Mỗi người đi một mình không được mở két, nên với mỗi người phải có một ổ mà người đó không có chìa. Nếu chỉ có 2 ổ thì có hai người cùng thiếu chìa của một ổ. Khi đó hai người này đi cùng nhau cũng không mở được, trái yêu cầu. Vậy cần ít nhất 3 ổ, ổ thứ $k$ là ổ người thứ $k$ không có chìa.'
     '\n\n' + r'Hai người bất kì phải mở được cả 3 ổ, nên chìa của ổ thứ $k$ phải nằm ở cả hai người còn lại, tức mỗi ổ có 2 chìa. Như vậy cần 3 ổ khoá và 6 chìa: mỗi người giữ 2 chìa của hai ổ khác nhau. Khi đó một người chỉ mở được 2 ổ, còn hai người bất kì mở được cả 3 ổ.'),
])

# =====================================================================================================================
# Đề 10 · Trường Ban Mai 2024–2025 (mã đề 001)
PQ10 = r'Cho hai biểu thức $P=\dfrac{\sqrt x-5}{3\sqrt x}$ và $Q=\dfrac{\sqrt x+1}{\sqrt x-3}+\dfrac{2x-13\sqrt x-3}{x-9}$ với $x>0$, $x\ne9$.'
fn10 = r'Trong mặt phẳng toạ độ $Oxy$, cho hàm số $y=ax^2$ ($a\ne0$) có đồ thị $(P)$.'
geo10 = (r'Cho đường tròn $(O)$ có dây cung $AB$ cố định ($AB$ không phải đường kính). Kẻ đường kính $IK$ vuông góc với $AB$ tại $N$, điểm $I$ thuộc cung lớn $AB$. '
         r'Lấy điểm $M$ bất kì trên cung lớn $AB$, $MK$ cắt $AB$ tại $D$. Hai đường thẳng $IM$ và $AB$ cắt nhau tại $C$.')
fig10 = img('ban-mai', 'Đường tròn O, dây AB, đường kính IK vuông góc AB tại N, M trên cung lớn AB, MK cắt AB tại D, IM cắt AB tại C, ID cắt CK tại E nằm trên đường tròn')
draw10 = 'Lớp 9M có hai bạn nam Huy, Việt và ba bạn nữ Nga, Thảo, Diệp trong đội vẽ lịch Tết. Cô giáo chọn ngẫu nhiên hai bạn để lên ý tưởng cho lịch Tết.'
cards10 = 'Một hộp chứa 4 tấm thẻ cùng loại đánh số 2; 5; 7; 10. Bạn Phi lấy ngẫu nhiên một tấm thẻ, không trả lại hộp, rồi bạn Thanh lấy ngẫu nhiên một tấm thẻ trong ba tấm còn lại.'
paper('gkhnaj', 'toan-9-giua-hk2-ban-mai-2024-2025', 'Đề giữa học kì II Toán 9 · Trường Ban Mai · 2024–2025 · Mã 001',
      'Trường Ban Mai, Hà Nội · Năm học 2024–2025 · 90 phút. Phần chung 8 điểm; phần riêng 2 điểm, học sinh chỉ làm Bài 6a, 7a (chương trình chuẩn) hoặc Bài 6b, 7b (chương trình hệ T).' + SRC,
      [('Bài 1. Biểu thức chứa căn (2 điểm)', 3), ('Bài 2. Hàm số y = ax² (1,5 điểm)', 3), ('Bài 3. Giải bài toán bằng cách lập phương trình (1,5 điểm)', 1),
       ('Bài 4. Hình học (2,5 điểm)', 3), ('Bài 5. Hộp có thể tích lớn nhất (0,5 điểm)', 1),
       ('Bài 6a. Chương trình chuẩn (1 điểm)', 1), ('Bài 7a. Chương trình chuẩn (1 điểm)', 2), ('Bài 6b. Chương trình hệ T (1 điểm)', 1), ('Bài 7b. Chương trình hệ T (1 điểm)', 2)], [
    ('a', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', PQ10 + ' Tính giá trị của biểu thức $P$ khi $x=4$.',
     r'$P=-\dfrac12$', r'$x=4$ thoả mãn điều kiện, $\sqrt4=2$. Thay vào được $P=\dfrac{2-5}{3\cdot2}=-\dfrac12$.'),
    ('b', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', PQ10 + r' Chứng minh $Q=\dfrac{3\sqrt x}{\sqrt x+3}$.',
     r'$Q=\dfrac{3\sqrt x}{\sqrt x+3}$',
     r'Với $x>0$, $x\ne9$: $$Q=\dfrac{(\sqrt x+1)(\sqrt x+3)+2x-13\sqrt x-3}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{3x-9\sqrt x}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{3\sqrt x(\sqrt x-3)}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{3\sqrt x}{\sqrt x+3}.$$'),
    ('c', 'Số nguyên lớn nhất thoả mãn bất đẳng thức', 'g9/linear-inequalities-one-unknown', 'VD', PQ10 + r' Cho $A=P\cdot Q$. Tìm số nguyên $x$ lớn nhất để $A<\dfrac12$.',
     '$x=168$',
     r'Ta có $A=\dfrac{\sqrt x-5}{3\sqrt x}\cdot\dfrac{3\sqrt x}{\sqrt x+3}=\dfrac{\sqrt x-5}{\sqrt x+3}$. Khi đó $A-\dfrac12=\dfrac{2\sqrt x-10-\sqrt x-3}{2(\sqrt x+3)}=\dfrac{\sqrt x-13}{2(\sqrt x+3)}$.'
     '\n\n' + r'Mẫu số dương nên $A<\dfrac12$ khi $\sqrt x<13$, tức $x<169$. Số nguyên lớn nhất thoả mãn (và $x\ne9$) là $x=168$.'),
    ('a', 'Tìm hệ số của hàm số', 'g9/function-y-equals-ax2', 'NB', fn10 + ' Xác định $a$ biết $(P)$ đi qua điểm $A(-1;1)$.',
     '$a=1$', r'$(P)$ đi qua $A(-1;1)$ nên $1=a\cdot(-1)^2$, tức $a=1$ (thoả mãn $a\ne0$).'),
    ('b', 'Vẽ đồ thị hàm số y = x²', 'g9/function-y-equals-ax2', 'TH', fn10 + ' Với $a=1$, vẽ đồ thị $(P)$.',
     'Parabol đi qua các điểm $(-2;4)$, $(-1;1)$, $(0;0)$, $(1;1)$, $(2;4)$.',
     'Lập bảng giá trị:' + table(['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$'], ['$y=x^2$', '$4$', '$1$', '$0$', '$1$', '$4$']) +
     'Đồ thị là parabol đỉnh $O$, nhận trục $Oy$ làm trục đối xứng, nằm phía trên trục hoành và đi qua năm điểm trên.' +
     img('ban-mai-parabol', 'Đồ thị parabol y bằng x bình phương đi qua các điểm âm 2 và 4, âm 1 và 1, gốc toạ độ, 1 và 1, 2 và 4', 340)),
    ('c', 'Giao điểm của parabol và đường thẳng', 'g9/review-parabola-line', 'TH', fn10 + r' Với $a=1$, cho đường thẳng $(d)\colon y=4x-3$. Tìm toạ độ giao điểm của $(P)$ và $(d)$.',
     '$(1;1)$ và $(3;9)$.', r'Hoành độ giao điểm thoả mãn $x^2=4x-3$, tức $x^2-4x+3=0$. Vì $a+b+c=0$ nên $x=1$ hoặc $x=3$. Với $x=1$ thì $y=1$, với $x=3$ thì $y=9$. Hai giao điểm là $(1;1)$ và $(3;9)$.'),
    ('1', 'Bài toán hai ô tô cùng khởi hành', 'g9/g9-equation-word-problems', 'TH',
     'Quãng đường AB dài 270 km. Hai ô tô khởi hành cùng lúc từ A đến B. Ô tô thứ nhất chạy nhanh hơn ô tô thứ hai 12 km/h nên đến B trước ô tô thứ hai 45 phút. Tính vận tốc mỗi xe.',
     'Ô tô thứ nhất 72 km/h, ô tô thứ hai 60 km/h.',
     r'Gọi vận tốc ô tô thứ nhất là $x$ (km/h, $x>12$), vận tốc ô tô thứ hai là $x-12$ km/h. Đổi 45 phút $=\dfrac34$ giờ, ta có phương trình $\dfrac{270}{x-12}-\dfrac{270}{x}=\dfrac34$.'
     '\n\n' + r'Nhân hai vế với $4x(x-12)$ rồi rút gọn được $x^2-12x-4320=0$. Ta có $\Delta^{\prime}=36+4320=4356=66^2$, nên $x=6+66=72$ (thoả mãn) hoặc $x=-60$ (loại). Vậy ô tô thứ nhất đi 72 km/h, ô tô thứ hai đi 60 km/h.'),
    ('a', 'Chứng minh tứ giác nội tiếp', 'g9/cyclic-quadrilaterals', 'TH', geo10 + ' Chứng minh tứ giác $INDM$ là tứ giác nội tiếp.',
     '$I,N,D,M$ cùng thuộc đường tròn đường kính $ID$.',
     fig10 + '\n\n' + r'Vì $IK\perp AB$ tại $N$ nên $\widehat{IND}=90^\circ$. Góc $IMK$ nội tiếp chắn nửa đường tròn nên $\widehat{IMD}=90^\circ$. Hai tam giác vuông $IND$, $IMD$ có chung cạnh huyền $ID$, nên $I,N,D,M$ cùng thuộc đường tròn đường kính $ID$. Vậy tứ giác $INDM$ nội tiếp.'),
    ('b', 'Chứng minh hệ thức tích', 'g9/cyclic-quadrilaterals', 'TH', geo10 + r' Chứng minh $IM\cdot IC=IN\cdot IK$.',
     r'$\Delta IMK\backsim\Delta INC$ nên $IM\cdot IC=IN\cdot IK$.',
     fig10 + '\n\n' + r'Hai tam giác $IMK$ và $INC$ có chung góc $I$ và $\widehat{IMK}=\widehat{INC}=90^\circ$. Do đó $\Delta IMK\backsim\Delta INC$ (g.g), suy ra $\dfrac{IM}{IN}=\dfrac{IK}{IC}$, hay $IM\cdot IC=IN\cdot IK$.'),
    ('c', 'Chứng minh điểm nằm trên đường tròn', 'g9/inscribed-angles', 'VD', geo10 + ' Gọi $E$ là giao điểm của hai đường thẳng $ID$ và $CK$. Chứng minh $E$ thuộc đường tròn $(O)$.',
     r'$D$ là trực tâm tam giác $IKC$, nên $IE\perp KC$ và $E$ thuộc $(O)$.',
     fig10 + '\n\n' + r'Trong tam giác $IKC$, $CN\perp IK$ (vì $AB\perp IK$) và $KM\perp IC$ (vì $\widehat{IMK}=90^\circ$). Hai đường cao $CN$ và $KM$ cắt nhau tại $D$, nên $D$ là trực tâm của tam giác $IKC$. Suy ra $ID\perp KC$, tức $\widehat{IEK}=90^\circ$.'
     '\n\n' + r'Vậy $E$ nằm trên đường tròn đường kính $IK$, chính là đường tròn $(O)$.'),
    ('1', 'Hộp làm từ tấm tôn có thể tích lớn nhất', 'g9/inequalities-and-properties', 'VDC',
     'Từ một tấm tôn hình chữ nhật rộng 20 cm, dài 60 cm, người ta làm mặt xung quanh của một chiếc hộp hình hộp chữ nhật, chiều rộng tấm tôn là chiều cao của hộp. Thể tích lớn nhất có thể của chiếc hộp là bao nhiêu?',
     '4500 cm³ (đáy là hình vuông cạnh 15 cm).',
     r'Chu vi đáy hộp bằng chiều dài tấm tôn, 60 cm. Gọi một cạnh đáy là $x$ (cm, $0<x<30$), cạnh kia là $30-x$ cm. Thể tích $V=20x(30-x)$ (cm³).'
     '\n\n' + r'Ta có $x(30-x)=225-(x-15)^2\le225$, nên $V\le20\cdot225=4500$. Dấu bằng khi $x=15$. Vậy thể tích lớn nhất là 4500 cm³, khi đáy là hình vuông cạnh 15 cm.'),
    ('6a', 'Giải phương trình bậc hai', 'g9/quadratic-equations', 'NB', r'Giải phương trình $2x^2+5x+3=0$.',
     r'$x_1=-1$, $x_2=-\dfrac32$', r'Ta có $\Delta=5^2-4\cdot2\cdot3=1>0$. Phương trình có hai nghiệm $x_1=\dfrac{-5+1}{4}=-1$ và $x_2=\dfrac{-5-1}{4}=-\dfrac32$.'),
    ('7a.a', 'Liệt kê không gian mẫu khi chọn hai bạn', 'g9/random-experiments-sample-space', 'NB', draw10 + ' Liệt kê các cách chọn hai bạn.',
     '10 cách chọn.',
     'Không gian mẫu gồm 10 cách chọn: (Huy, Việt), (Huy, Nga), (Huy, Thảo), (Huy, Diệp), (Việt, Nga), (Việt, Thảo), (Việt, Diệp), (Nga, Thảo), (Nga, Diệp), (Thảo, Diệp).'),
    ('7a.b', 'Xác suất của hai biến cố khi chọn hai bạn', 'g9/event-probability-experiments', 'TH',
     draw10 + ' Tính xác suất của mỗi biến cố A: "Trong hai bạn được chọn có một bạn nam và một bạn nữ" và B: "Trong hai bạn được chọn có bạn Việt".',
     r'$P(A)=\dfrac35$, $P(B)=\dfrac25$.',
     r'Có 10 cách chọn đồng khả năng. Biến cố $A$ có $2\cdot3=6$ kết quả thuận lợi (mỗi bạn nam ghép với một bạn nữ), nên $P(A)=\dfrac{6}{10}=\dfrac35$.'
     '\n\n' + r'Biến cố $B$ có 4 kết quả thuận lợi: (Huy, Việt), (Việt, Nga), (Việt, Thảo), (Việt, Diệp). Vậy $P(B)=\dfrac{4}{10}=\dfrac25$.'),
    ('6b', 'Giải phương trình bậc hai hệ số chứa căn', 'g9/quadratic-equations', 'TH', r'Giải phương trình $3x^2-(2\sqrt6+3)x+2\sqrt6=0$.',
     r'$x_1=1$, $x_2=\dfrac{2\sqrt6}{3}$', r'Ta có $a+b+c=3-2\sqrt6-3+2\sqrt6=0$, nên phương trình có hai nghiệm $x_1=1$ và $x_2=\dfrac ca=\dfrac{2\sqrt6}{3}$.'),
    ('7b.a', 'Không gian mẫu khi rút hai thẻ lần lượt', 'g9/random-experiments-sample-space', 'NB', cards10 + ' Liệt kê không gian mẫu của phép thử.',
     '12 kết quả (số của Phi viết trước).',
     r'Viết kết quả là cặp (số của Phi; số của Thanh), hai số khác nhau. Không gian mẫu gồm 12 kết quả: (2;5), (2;7), (2;10), (5;2), (5;7), (5;10), (7;2), (7;5), (7;10), (10;2), (10;5), (10;7).'),
    ('7b.b', 'Xác suất khi rút hai thẻ lần lượt', 'g9/event-probability-experiments', 'TH',
     cards10 + ' Tính xác suất của mỗi biến cố M: "Tích các số ghi trên 2 tấm thẻ là số lẻ" và Q: "Số trên thẻ của Phi lớn hơn số trên thẻ của Thanh".',
     r'$P(M)=\dfrac16$, $P(Q)=\dfrac12$.',
     r'Có 12 kết quả đồng khả năng. Tích là số lẻ khi cả hai số đều lẻ, tức hai thẻ là 5 và 7: có 2 kết quả (5;7), (7;5). Vậy $P(M)=\dfrac{2}{12}=\dfrac16$.'
     '\n\n' + r'Biến cố $Q$ có 6 kết quả: (5;2), (7;2), (7;5), (10;2), (10;5), (10;7). Vậy $P(Q)=\dfrac{6}{12}=\dfrac12$.'),
])

# =====================================================================================================================
# Đề 11 · THCS Đức Giang (Long Biên) 2025–2026
st11 = 'Khảo sát chiều cao của 40 học sinh được bảng tần số ghép nhóm sau.' + table(['Nhóm chiều cao (cm)', '[140; 148)', '[148; 156)', '[156; 164)', '[164; 172)'], ['Số học sinh', '5', '15', '12', '8'])
AB11 = r'Cho hai biểu thức $A=\dfrac{2\sqrt x}{\sqrt x-3}-\dfrac{x+9\sqrt x}{x-9}$ và $B=\dfrac{\sqrt x-5}{\sqrt x}$ với $x>0$, $x\ne9$.'
eq11 = r'Cho phương trình $x^2-2(m+1)x+m^2+2=0$ (với $m$ là tham số).'
geo11 = (r'Cho đường tròn $(O;R)$ đường kính $AB$, gọi $I$ là trung điểm của $OA$, dây $CD$ vuông góc với $AB$ tại $I$. Lấy $K$ tuỳ ý trên cung $BC$ nhỏ, $AK$ cắt $CD$ tại $H$.')
fig11 = img('duc-giang', 'Đường tròn đường kính AB, I là trung điểm OA, dây CD vuông góc AB tại I, K trên cung nhỏ BC, AK cắt CD tại H, DN vuông góc CB, DM vuông góc AC, MN đi qua I')
paper('gkhnak', 'toan-9-giua-hk2-duc-giang-long-bien-2025-2026', 'Đề giữa học kì II Toán 9 · THCS Đức Giang · Long Biên · 2025–2026',
      'Trường THCS Đức Giang, quận Long Biên, Hà Nội · Năm học 2025–2026 · 90 phút.' + SRC,
      [('Bài I. Thống kê và xác suất (1,5 điểm)', 3), ('Bài II. Biểu thức chứa căn (2 điểm)', 3), ('Bài III. Phương trình và hệ phương trình (3 điểm)', 4),
       ('Bài IV. Hình học (3 điểm)', 3), ('Bài V. Chi phí xây bể thấp nhất (0,5 điểm)', 1)], [
    ('1a', 'Tần số tương đối ghép nhóm', 'g9/grouped-frequency-tables', 'NB', st11 + ' Tính tần số tương đối ghép nhóm của các nhóm trên.',
     '12,5%; 37,5%; 30%; 20%.', 'Chia tần số mỗi nhóm cho 40:' + table(['Nhóm chiều cao (cm)', '[140; 148)', '[148; 156)', '[156; 164)', '[164; 172)'], ['Tần số tương đối', '12,5%', '37,5%', '30%', '20%'])),
    ('1b', 'Kiểm tra một nhận định từ số liệu ghép nhóm', 'g9/grouped-frequency-tables', 'TH', st11 + ' Bạn Hà nói có 30% học sinh trên có chiều cao từ 156 cm trở lên. Bạn Hà nói đúng không? Tại sao?',
     'Không đúng, tỉ lệ đó là 50%.', r'Học sinh cao từ 156 cm trở lên thuộc hai nhóm cuối, có $12+8=20$ em, chiếm $\dfrac{20}{40}\cdot100\%=50\%$. Vậy bạn Hà nói sai (30% chỉ là tỉ lệ của nhóm $[156;164)$).'),
    ('2', 'Xác suất lấy hai viên bi khác màu', 'g9/event-probability-experiments', 'TH',
     'Một hộp có ba viên bi vàng (V1, V2, V3) và hai viên bi nâu (N1, N2), các viên bi cùng kích thước và khối lượng. Lấy ngẫu nhiên đồng thời hai viên bi. Tính xác suất của biến cố "Hai viên bi lấy ra khác màu".',
     r'$\dfrac35$',
     'Có 10 kết quả đồng khả năng: V1V2, V1V3, V2V3, V1N1, V1N2, V2N1, V2N2, V3N1, V3N2, N1N2. Có 6 kết quả hai viên khác màu (một vàng, một nâu). Xác suất cần tìm là $\\dfrac{6}{10}=\\dfrac35$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB11 + ' Tính giá trị biểu thức $B$ khi $x=81$.',
     r'$B=\dfrac49$', r'$x=81$ thoả mãn điều kiện, $\sqrt{81}=9$. Thay vào được $B=\dfrac{9-5}{9}=\dfrac49$.'),
    ('2', 'Rút gọn biểu thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB11 + ' Rút gọn biểu thức $A$.',
     r'$A=\dfrac{\sqrt x}{\sqrt x+3}$',
     r'Với $x>0$, $x\ne9$: $$A=\dfrac{2\sqrt x(\sqrt x+3)-x-9\sqrt x}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{x-3\sqrt x}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{\sqrt x(\sqrt x-3)}{(\sqrt x-3)(\sqrt x+3)}=\dfrac{\sqrt x}{\sqrt x+3}.$$'),
    ('3', 'Giá trị nhỏ nhất với x là số tự nhiên', 'g9/inequalities-and-properties', 'VD', AB11 + r' Đặt $P=A\cdot B$. Tìm giá trị nhỏ nhất của $P$ với $x$ là số tự nhiên.',
     r'$\min P=-1$ khi $x=1$.',
     r'Ta có $P=\dfrac{\sqrt x}{\sqrt x+3}\cdot\dfrac{\sqrt x-5}{\sqrt x}=\dfrac{\sqrt x-5}{\sqrt x+3}=1-\dfrac{8}{\sqrt x+3}$.'
     '\n\n' + r'Vì $x$ là số tự nhiên, $x>0$ nên $x\ge1$, $\sqrt x+3\ge4$ và $\dfrac{8}{\sqrt x+3}\le2$. Suy ra $P\ge1-2=-1$, dấu bằng khi $x=1$ (thoả mãn). Vậy giá trị nhỏ nhất của $P$ là $-1$, đạt khi $x=1$.'),
    ('1a', 'Bài toán năng suất lập phương trình', 'g9/g9-equation-word-problems', 'TH',
     'Giải bài toán bằng cách lập phương trình hoặc hệ phương trình. Theo kế hoạch, một người thợ phải làm 60 sản phẩm trong một thời gian nhất định. Nhờ cải tiến kĩ thuật, mỗi giờ người đó làm thêm được 2 sản phẩm, nên không những hoàn thành sớm hơn dự định 30 phút mà còn làm thêm được 3 sản phẩm. Theo kế hoạch, mỗi giờ người đó phải làm bao nhiêu sản phẩm?',
     '12 sản phẩm.',
     r'Gọi số sản phẩm mỗi giờ theo kế hoạch là $x$ ($x\in\mathbb N^*$). Thời gian dự định là $\dfrac{60}{x}$ giờ. Thực tế làm $63$ sản phẩm, mỗi giờ $x+2$ sản phẩm, hết $\dfrac{63}{x+2}$ giờ. Ta có phương trình $\dfrac{60}{x}-\dfrac{63}{x+2}=\dfrac12$.'
     '\n\n' + r'Nhân hai vế với $2x(x+2)$ được $120(x+2)-126x=x^2+2x$, hay $x^2+8x-240=0$. Phương trình có hai nghiệm $x=12$ (thoả mãn) và $x=-20$ (loại). Vậy theo kế hoạch mỗi giờ người đó làm 12 sản phẩm.'),
    ('1b', 'Diện tích hình chữ nhật biết chu vi và đường chéo', 'g9/simultaneous-equation-problems', 'TH',
     'Một mảnh đất hình chữ nhật có chu vi 42 m, đường chéo dài 15 m. Tính diện tích mảnh đất.',
     '108 m²',
     r'Gọi hai kích thước là $x$, $y$ (m, $x,y>0$). Ta có $x+y=21$ và $x^2+y^2=15^2=225$ (định lí Pythagore).'
     '\n\n' + r'Diện tích là $xy=\dfrac{(x+y)^2-(x^2+y^2)}{2}=\dfrac{441-225}{2}=108$ (m²). (Hai kích thước là 12 m và 9 m.)'),
    ('2a', 'Điều kiện có hai nghiệm phân biệt', 'g9/quadratic-equations', 'NB', eq11 + ' Tìm điều kiện của $m$ để phương trình có hai nghiệm phân biệt.',
     r'$m>\dfrac12$', r'Ta có $\Delta^{\prime}=(m+1)^2-(m^2+2)=2m-1$. Phương trình có hai nghiệm phân biệt khi $2m-1>0$, tức $m>\dfrac12$.'),
    ('2b', 'Tính biểu thức đối xứng hai nghiệm', 'g9/vietes-theorem', 'TH', eq11 + r' Với $m=2$, không giải phương trình, tính giá trị biểu thức $A=\dfrac{x_1}{x_2}+\dfrac{x_2}{x_1}$.',
     '$A=4$',
     r'Với $m=2$, phương trình là $x^2-6x+6=0$, có $\Delta^{\prime}=3>0$. Theo định lí Viète, $x_1+x_2=6$, $x_1x_2=6$. Khi đó $$A=\dfrac{x_1^2+x_2^2}{x_1x_2}=\dfrac{(x_1+x_2)^2-2x_1x_2}{x_1x_2}=\dfrac{36-12}{6}=4.$$'),
    ('a', 'Chứng minh tứ giác nội tiếp', 'g9/cyclic-quadrilaterals', 'TH', geo11 + ' Chứng minh tứ giác $BIHK$ là tứ giác nội tiếp.',
     '$B,I,H,K$ cùng thuộc đường tròn đường kính $BH$.',
     fig11 + '\n\n' + r'Ta có $\widehat{HIB}=90^\circ$ (vì $CD\perp AB$) và $\widehat{HKB}=\widehat{AKB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn). Vậy $I$, $K$ cùng thuộc đường tròn đường kính $BH$, tứ giác $BIHK$ nội tiếp.'),
    ('b', 'Chứng minh hệ thức với bán kính', 'g9/cyclic-quadrilaterals', 'TH', geo11 + r' Chứng minh $AH\cdot AK=R^2$.',
     r'$\Delta AIH\backsim\Delta AKB$ nên $AH\cdot AK=AI\cdot AB=R^2$.',
     fig11 + '\n\n' + r'Hai tam giác $AIH$ và $AKB$ có chung góc $A$ và $\widehat{AIH}=\widehat{AKB}=90^\circ$, nên $\Delta AIH\backsim\Delta AKB$ (g.g). Suy ra $\dfrac{AH}{AB}=\dfrac{AI}{AK}$, hay $AH\cdot AK=AI\cdot AB=\dfrac R2\cdot2R=R^2$.'),
    ('c', 'Chứng minh ba đường thẳng đồng quy', 'g9/cyclic-quadrilaterals', 'VD', geo11 + r' Kẻ $DN$ vuông góc với $CB$ tại $N$, $DM$ vuông góc với $AC$ tại $M$. Chứng minh các đường thẳng $MN$, $AB$, $CD$ đồng quy.',
     'Ba đường thẳng cùng đi qua $I$.',
     fig11 + '\n\n' + r'Góc $ACB$ nội tiếp chắn nửa đường tròn nên $\widehat{MCN}=90^\circ$. Tứ giác $MCND$ có ba góc vuông tại $M$, $C$, $N$ nên là hình chữ nhật. Hai đường chéo $MN$ và $CD$ cắt nhau tại trung điểm của mỗi đường.'
     '\n\n' + r'Đường kính $AB$ vuông góc với dây $CD$ tại $I$ nên $I$ là trung điểm của $CD$. Vậy $MN$ đi qua $I$. Ba đường thẳng $MN$, $AB$, $CD$ cùng đi qua $I$, tức là đồng quy.'),
    ('1', 'Chi phí xây bể lọc nước thấp nhất', 'g9/inequalities-and-properties', 'VDC',
     'Một doanh nghiệp xây bể lọc nước dạng hình hộp chữ nhật không nắp, thể tích 400 m³, đáy là hình chữ nhật có chiều dài gấp 4 lần chiều rộng. Chi phí xây bể tính theo diện tích thi công (chỉ tính mặt trong của bể) với giá 500 000 đồng mỗi mét vuông. Tính chi phí thấp nhất để xây bể.',
     '150 000 000 đồng (chiều rộng đáy 5 m, chiều dài 20 m, cao 4 m).',
     r'Gọi chiều rộng đáy là $x$ (m, $x>0$), chiều dài $4x$, chiều cao $h=\dfrac{400}{4x^2}=\dfrac{100}{x^2}$. Diện tích thi công gồm đáy và bốn thành: $$S=4x^2+2(x+4x)\cdot\dfrac{100}{x^2}=4x^2+\dfrac{1000}{x}.$$'
     '\n\n' + r'Ta có $S-300=\dfrac{4x^3-300x+1000}{x}=\dfrac{4(x-5)^2(x+10)}{x}\ge0$, nên $S\ge300$ m², dấu bằng khi $x=5$. Chi phí thấp nhất là $300\cdot500\,000=150\,000\,000$ đồng.'),
])

# =====================================================================================================================
# Đề 12 · Đông Anh 2025–2026
AB12 = r'Cho hai biểu thức $A=\dfrac{x}{\sqrt x-3}$ và $B=\dfrac{2x-3}{x-3\sqrt x}-\dfrac{1}{\sqrt x}$ với $x>0$, $x\ne9$.'
geo12 = r'Cho tam giác $ABC$ nhọn có $AB<BC$, nội tiếp đường tròn $(O)$. Các đường cao $AE$, $BI$, $CN$ cắt nhau tại $H$.'
fig12 = img('dong-anh', 'Tam giác ABC nội tiếp đường tròn O, ba đường cao AE, BI, CN cắt nhau tại H, đường kính BK cắt AC tại Q, BH cắt EN tại P, PQ song song HK')
paper('gkhnal', 'toan-9-giua-hk2-dong-anh-2025-2026', 'Đề giữa học kì II Toán 9 · Đông Anh · 2025–2026',
      'Phòng Văn hoá – Xã hội xã Đông Anh, Hà Nội · Ngày 17/3/2026 · 120 phút.' + SRC,
      [('Bài 1. Đồ thị và phương trình bậc hai (1,5 điểm)', 3), ('Bài 2. Biểu thức chứa căn (1,5 điểm)', 3), ('Bài 3. Lập phương trình, bất phương trình và định lí Viète (2,5 điểm)', 3),
       ('Bài 4. Đường tròn nội tiếp và hình học (4 điểm)', 4), ('Bài 5. Giá trị nhỏ nhất (0,5 điểm)', 1)], [
    ('1', 'Vẽ đồ thị hàm số y = ½x²', 'g9/function-y-equals-ax2', 'NB', r'Vẽ đồ thị hàm số $y=\dfrac12x^2$.',
     'Parabol đi qua $(-2;2)$, $(-1;\\tfrac12)$, $(0;0)$, $(1;\\tfrac12)$, $(2;2)$.',
     'Lập bảng giá trị:' + table(['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$'], [r'$y=\dfrac12x^2$', '$2$', r'$\dfrac12$', '$0$', r'$\dfrac12$', '$2$']) +
     'Đồ thị là parabol đỉnh $O$, nhận trục $Oy$ làm trục đối xứng, nằm phía trên trục hoành.' +
     img('dong-anh-parabol', 'Đồ thị parabol y bằng một phần hai x bình phương đi qua các điểm âm 2 và 2, âm 1 và một phần hai, gốc toạ độ, 1 và một phần hai, 2 và 2', 340)),
    ('2a', 'Giải phương trình bậc hai', 'g9/quadratic-equations', 'NB', r'Giải phương trình $6x^2-4x-1=0$.',
     r'$x=\dfrac{2\pm\sqrt{10}}{6}$', r'Ta có $b^{\prime}=-2$, $\Delta^{\prime}=4+6=10>0$. Phương trình có hai nghiệm $x_1=\dfrac{2+\sqrt{10}}{6}$ và $x_2=\dfrac{2-\sqrt{10}}{6}$.'),
    ('2b', 'Giải phương trình bậc hai nhẩm nghiệm', 'g9/quadratic-equations', 'TH', r'Giải phương trình $x^2-\sqrt3x+\sqrt3-1=0$.',
     r'$x_1=1$, $x_2=\sqrt3-1$', r'Ta có $a+b+c=1-\sqrt3+\sqrt3-1=0$, nên phương trình có hai nghiệm $x_1=1$ và $x_2=\dfrac ca=\sqrt3-1$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB12 + ' Tính giá trị của biểu thức $A$ khi $x=4$.',
     '$A=-4$', r'$x=4$ thoả mãn điều kiện, $\sqrt4=2$. Thay vào được $A=\dfrac{4}{2-3}=-4$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB12 + r' Chứng minh $B=\dfrac{2\sqrt x-1}{\sqrt x-3}$.',
     r'$B=\dfrac{2\sqrt x-1}{\sqrt x-3}$',
     r'Với $x>0$, $x\ne9$ ta có $x-3\sqrt x=\sqrt x(\sqrt x-3)$. Quy đồng mẫu: $$B=\dfrac{2x-3-(\sqrt x-3)}{\sqrt x(\sqrt x-3)}=\dfrac{2x-\sqrt x}{\sqrt x(\sqrt x-3)}=\dfrac{\sqrt x(2\sqrt x-1)}{\sqrt x(\sqrt x-3)}=\dfrac{2\sqrt x-1}{\sqrt x-3}.$$'),
    ('3', 'Tìm giá trị nguyên để hiệu âm', 'g9/linear-inequalities-one-unknown', 'VD', AB12 + ' Tìm tất cả các giá trị nguyên của $x$ để $A-B<0$.',
     r'$x\in\{2;3;4;5;6;7;8\}$',
     r'Ta có $A-B=\dfrac{x-2\sqrt x+1}{\sqrt x-3}=\dfrac{(\sqrt x-1)^2}{\sqrt x-3}$. Tử số không âm, nên $A-B<0$ khi $(\sqrt x-1)^2\ne0$ và $\sqrt x-3<0$, tức $x\ne1$ và $x<9$.'
     '\n\n' + r'Kết hợp $x>0$ và $x$ nguyên được $x\in\{2;3;4;5;6;7;8\}$.'),
    ('1', 'Bài toán đội xe chở hàng vượt mức', 'g9/g9-equation-word-problems', 'TH',
     'Một đội xe theo kế hoạch chở hết 140 tấn hàng trong một số ngày quy định. Do mỗi ngày chở vượt mức 5 tấn, đội đã hoàn thành sớm hơn quy định 1 ngày và chở thêm được 10 tấn. Theo kế hoạch, đội xe chở hết hàng trong bao nhiêu ngày?',
     '7 ngày.',
     r'Gọi số ngày theo kế hoạch là $x$ ($x\in\mathbb N$, $x>1$). Kế hoạch mỗi ngày chở $\dfrac{140}{x}$ tấn. Thực tế chở $150$ tấn trong $x-1$ ngày, mỗi ngày $\dfrac{150}{x-1}$ tấn. Ta có phương trình $\dfrac{150}{x-1}-\dfrac{140}{x}=5$.'
     '\n\n' + r'Nhân hai vế với $x(x-1)$ được $150x-140(x-1)=5x(x-1)$, hay $x^2-3x-28=0$. Phương trình có hai nghiệm $x=7$ (thoả mãn) và $x=-4$ (loại). Vậy theo kế hoạch đội chở hết hàng trong 7 ngày.'),
    ('2', 'Bài toán gửi tiết kiệm lập bất phương trình', 'g9/linear-inequalities-one-unknown', 'TH',
     'Chị Nga gửi tiết kiệm kì hạn 12 tháng ở một ngân hàng với lãi suất 6,2% một năm. Chị dự định tổng số tiền nhận được sau kì hạn ít nhất là 318 600 000 đồng. Chị Nga phải gửi ít nhất bao nhiêu tiền?',
     '300 000 000 đồng.',
     r'Gọi số tiền gửi là $x$ (đồng, $x>0$). Sau 12 tháng chị nhận $x+6{,}2\%x=1{,}062x$ đồng. Cần $1{,}062x\ge318\,600\,000$, tức $x\ge300\,000\,000$. Vậy chị Nga phải gửi ít nhất 300 000 000 đồng.'),
    ('3', 'Tổng nghịch đảo hai nghiệm khi biết một nghiệm', 'g9/vietes-theorem', 'VD',
     r'Cho phương trình $x^2+4x+m=0$ có hai nghiệm phân biệt $x_1,x_2$, trong đó $x_1=-\sqrt3$. Tính tổng nghịch đảo hai nghiệm của phương trình.',
     r'$\dfrac1{x_1}+\dfrac1{x_2}=-\dfrac{4(4\sqrt3+3)}{39}$',
     r'Thay $x=-\sqrt3$ vào phương trình: $3-4\sqrt3+m=0$, nên $m=4\sqrt3-3$. Khi đó $\Delta^{\prime}=4-m=7-4\sqrt3=(2-\sqrt3)^2>0$, phương trình có hai nghiệm phân biệt.'
     '\n\n' + r'Theo định lí Viète, $x_1+x_2=-4$ và $x_1x_2=4\sqrt3-3$. Vậy $$\dfrac1{x_1}+\dfrac1{x_2}=\dfrac{x_1+x_2}{x_1x_2}=\dfrac{-4}{4\sqrt3-3}=\dfrac{-4(4\sqrt3+3)}{48-9}=-\dfrac{4(4\sqrt3+3)}{39}.$$'),
    ('1', 'Đường tròn nội tiếp tam giác đều', 'g9/circumcircle-incircle', 'TH',
     'Một xưởng gỗ được đặt làm khung gỗ hình tam giác đều để đặt vừa khít một chiếc đồng hồ hình tròn bên trong (đồng hồ tiếp xúc với ba cạnh khung). Một cạnh của khung dài 30 cm (bỏ qua độ dày của khung). Với kích thước đó, có đặt vừa khít được chiếc đồng hồ đường kính 1,8 dm không?',
     'Không, vì bán kính đường tròn nội tiếp là $5\\sqrt3\\approx8{,}66$ cm nhỏ hơn 9 cm.',
     r'Bán kính đường tròn nội tiếp tam giác đều cạnh $a$ là $r=\dfrac{a\sqrt3}{6}$. Với $a=30$ cm, $r=5\sqrt3\approx8{,}66$ cm.'
     '\n\n' + r'Đồng hồ có bán kính $1{,}8:2=0{,}9$ dm $=9$ cm $>5\sqrt3$ cm. Vậy với khung cạnh 30 cm không đặt vừa khít được chiếc đồng hồ này.'),
    ('2a', 'Chứng minh bốn điểm cùng thuộc một đường tròn', 'g9/cyclic-quadrilaterals', 'TH', geo12 + ' Chứng minh bốn điểm $B,E,H,N$ cùng thuộc một đường tròn.',
     '$B,E,H,N$ cùng thuộc đường tròn đường kính $BH$.',
     fig12 + '\n\n' + r'Vì $AE\perp BC$ và $CN\perp AB$ nên $\widehat{BEH}=\widehat{BNH}=90^\circ$. Hai tam giác vuông $BEH$, $BNH$ có chung cạnh huyền $BH$, nên $B,E,H,N$ cùng thuộc đường tròn đường kính $BH$.'),
    ('2b', 'Chứng minh hai góc bằng nhau', 'g9/inscribed-angles', 'TH', geo12 + r' Kẻ đường kính $BK$ của đường tròn $(O)$, $BK$ cắt cạnh $AC$ tại $Q$. Chứng minh $\widehat{IBA}=\widehat{CBQ}$.',
     r'$\Delta BAI\backsim\Delta BKC$ nên $\widehat{ABI}=\widehat{KBC}=\widehat{CBQ}$.',
     fig12 + '\n\n' + r'Góc $BCK$ nội tiếp chắn nửa đường tròn nên $\widehat{BCK}=90^\circ=\widehat{BIA}$. Lại có $\widehat{BAI}=\widehat{BAC}=\widehat{BKC}$ (cùng chắn cung $BC$). Do đó $\Delta BAI\backsim\Delta BKC$ (g.g), suy ra $\widehat{ABI}=\widehat{KBC}$, tức $\widehat{IBA}=\widehat{CBQ}$.'),
    ('2c', 'Tam giác đồng dạng và hai đường thẳng song song', 'g9/inscribed-angles', 'VDC', geo12 + r' Kẻ đường kính $BK$ cắt cạnh $AC$ tại $Q$, gọi $P$ là giao điểm của $BH$ và $EN$. Chứng minh $\Delta BEP\backsim\Delta BAQ$ và $PQ\parallel HK$.',
     r'$\dfrac{BP}{BQ}=\dfrac{BE}{BA}=\dfrac{BH}{BK}$ nên $PQ\parallel HK$.',
     fig12 + '\n\n' + r'Từ câu b, $\widehat{ABI}=\widehat{CBK}$; trừ hai góc này khỏi $\widehat{ABC}$ được $\widehat{EBP}=\widehat{CBI}=\widehat{ABK}=\widehat{ABQ}$.'
     '\n\n' + r'Vì $\widehat{ANC}=\widehat{AEC}=90^\circ$ nên tứ giác $ANEC$ nội tiếp, suy ra $\widehat{BEN}=\widehat{BAC}$ (góc ngoài bằng góc trong đối diện), tức $\widehat{BEP}=\widehat{BAQ}$. Vậy $\Delta BEP\backsim\Delta BAQ$ (g.g), nên $\dfrac{BP}{BQ}=\dfrac{BE}{BA}$.'
     '\n\n' + r'Góc $BAK$ nội tiếp chắn nửa đường tròn nên $\widehat{BAK}=90^\circ=\widehat{BEH}$. Lại có $\widehat{EBH}=\widehat{ABK}$, nên $\Delta BEH\backsim\Delta BAK$ (g.g) và $\dfrac{BH}{BK}=\dfrac{BE}{BA}$.'
     '\n\n' + r'Suy ra $\dfrac{BP}{BH}=\dfrac{BQ}{BK}$. Theo định lí Thalès đảo trong tam giác $BHK$, $PQ\parallel HK$.'),
    ('1', 'Giá trị nhỏ nhất của tổng ba căn thức', 'g9/inequalities-and-properties', 'VDC',
     r'Cho $x,y,z>0$ và $x+y+z=1$. Tìm giá trị nhỏ nhất của biểu thức $T=\sqrt{x^2-xy+y^2}+\sqrt{y^2-yz+z^2}+\sqrt{z^2-zx+x^2}$.',
     r'$\min T=1$ khi $x=y=z=\dfrac13$.',
     r'Với $a,b>0$ ta có $a^2-ab+b^2=\dfrac{(a+b)^2}{4}+\dfrac{3(a-b)^2}{4}\ge\dfrac{(a+b)^2}{4}$, nên $\sqrt{a^2-ab+b^2}\ge\dfrac{a+b}{2}$, dấu bằng khi $a=b$.'
     '\n\n' + r'Áp dụng cho ba cặp $(x,y)$, $(y,z)$, $(z,x)$ rồi cộng lại: $T\ge\dfrac{x+y}{2}+\dfrac{y+z}{2}+\dfrac{z+x}{2}=x+y+z=1$. Dấu bằng khi $x=y=z=\dfrac13$. Vậy giá trị nhỏ nhất của $T$ là 1.'),
])

# =====================================================================================================================
# Đề 13 · THCS & THPT Lương Thế Vinh 2026–2027 (khảo sát chất lượng)
geo13 = (r'Cho tam giác $ABC$ vuông tại $A$ ($AB<AC$) có đường cao $AH$ ($H\in BC$). Tia phân giác của góc $ABC$ cắt $AH$ tại $M$ và cắt $AC$ tại $N$. Vẽ $HI\perp BM$ tại $I$ và $BD\perp HN$ tại $D$.')
fig13 = img('luong-the-vinh', 'Tam giác ABC vuông tại A, đường cao AH, phân giác góc B cắt AH tại M và AC tại N, HI vuông góc BM tại I, BD vuông góc HN tại D, A, I, D thẳng hàng', 360)
paper('gkhnam', 'toan-9-khao-sat-luong-the-vinh-2026-2027', 'Đề khảo sát chất lượng Toán 9 · THCS & THPT Lương Thế Vinh · 2026–2027',
      'Trường THCS & THPT Lương Thế Vinh, Hà Nội · Năm học 2026–2027 · 90 phút · Học sinh được dùng máy tính cầm tay.' + SRC,
      [('Bài 1. Hệ phương trình (2 điểm)', 2), ('Bài 2. Nghiệm của phương trình và tỉ số lượng giác (2 điểm)', 3), ('Bài 3. Giải bài toán bằng cách lập phương trình, hệ phương trình (2 điểm)', 2),
       ('Bài 4. Đo chiều cao và hình học (3,5 điểm)', 4), ('Bài 5. Đường hầm xuyên núi (0,5 điểm)', 1)], [
    ('a', 'Giải hệ phương trình', 'g9/solving-simultaneous-equations', 'NB', r'Giải hệ phương trình $\begin{cases}x-y=3\\x+3y=-1\end{cases}$',
     '$(x;y)=(2;-1)$', r'Trừ vế phương trình thứ hai cho phương trình thứ nhất: $4y=-4$, nên $y=-1$. Thay vào $x-y=3$ được $x=2$. Hệ có nghiệm $(x;y)=(2;-1)$.'),
    ('b', 'Giải hệ phương trình đưa về bậc nhất', 'g9/solving-simultaneous-equations', 'TH', r'Giải hệ phương trình $\begin{cases}(x-2)(y+5)=xy+4\\(2x+1)(y-4)=2xy-33\end{cases}$',
     '$(x;y)=(4;3)$',
     r'Khai triển rồi rút gọn hai phương trình được hệ $\begin{cases}5x-2y=14\\-8x+y=-29\end{cases}$ Từ phương trình sau, $y=8x-29$. Thay vào phương trình đầu: $5x-16x+58=14$, nên $x=4$ và $y=3$. Hệ có nghiệm $(x;y)=(4;3)$.'),
    ('1', 'Kiểm tra một cặp số là nghiệm', 'g9/simultaneous-equations-intro', 'NB', r'Cho phương trình $x-2y=9$. Cặp số $(5;-2)$ có phải là một nghiệm của phương trình không? Vì sao?',
     'Có.', r'Thay $x=5$, $y=-2$ vào vế trái: $5-2\cdot(-2)=9$, bằng vế phải. Vậy $(5;-2)$ là một nghiệm của phương trình.'),
    ('2a', 'Tỉ số lượng giác và hệ thức cơ bản', 'g9/acute-angle-trig-ratios', 'NB', r'Cho tam giác $ABC$ vuông tại $A$. Viết các tỉ số lượng giác $\sin B$, $\cos B$ và chứng minh $\sin^2B+\cos^2B=1$.',
     r'$\sin B=\dfrac{AC}{BC}$, $\cos B=\dfrac{AB}{BC}$, $\sin^2B+\cos^2B=1$.',
     r'Ta có $\sin B=\dfrac{AC}{BC}$ và $\cos B=\dfrac{AB}{BC}$. Do đó $\sin^2B+\cos^2B=\dfrac{AC^2+AB^2}{BC^2}=\dfrac{BC^2}{BC^2}=1$ (định lí Pythagore).'),
    ('2b', 'Tính tổng bình phương các sin', 'g9/acute-angle-trig-ratios', 'TH', r'Tính giá trị của biểu thức $M=\sin^210^\circ+\sin^220^\circ+\sin^230^\circ+\sin^240^\circ+\sin^250^\circ+\sin^260^\circ+\sin^270^\circ+\sin^280^\circ$.',
     '$M=4$', r'Hai góc phụ nhau có $\sin(90^\circ-\alpha)=\cos\alpha$, nên $\sin^280^\circ=\cos^210^\circ$, $\sin^270^\circ=\cos^220^\circ$, $\sin^260^\circ=\cos^230^\circ$, $\sin^250^\circ=\cos^240^\circ$. Ghép từng cặp: $$M=(\sin^210^\circ+\cos^210^\circ)+(\sin^220^\circ+\cos^220^\circ)+(\sin^230^\circ+\cos^230^\circ)+(\sin^240^\circ+\cos^240^\circ)=4.$$'),
    ('1', 'Bài toán xe tải đi và về', 'g9/g9-equation-word-problems', 'TH',
     'Một xe tải chở hàng từ kho A đến kho B với vận tốc 50 km/h. Khi quay về kho A, đường thông thoáng hơn nên xe đi với vận tốc lớn hơn lúc đi 10 km/h, vì vậy thời gian về ít hơn thời gian đi 24 phút. Tính quãng đường từ kho A đến kho B.',
     '120 km.', r'Gọi quãng đường $AB$ là $x$ (km, $x>0$). Thời gian đi là $\dfrac{x}{50}$ giờ, thời gian về là $\dfrac{x}{60}$ giờ. Đổi 24 phút $=\dfrac25$ giờ, ta có $\dfrac{x}{50}-\dfrac{x}{60}=\dfrac25$, tức $\dfrac{x}{300}=\dfrac25$, nên $x=120$. Vậy quãng đường dài 120 km.'),
    ('2', 'Bài toán hai nhóm cùng làm', 'g9/simultaneous-equation-problems', 'VD',
     'Hai nhóm học sinh cùng trang trí sân trường. Nếu cả hai nhóm cùng làm thì 15 ngày xong việc. Tuy nhiên, sau khi cùng làm 12 ngày thì nhóm một chuyển sang việc khác, nhóm hai làm tiếp một mình 8 ngày nữa mới xong. Nếu làm một mình thì mỗi nhóm cần bao nhiêu ngày để xong công việc?',
     'Nhóm một 24 ngày, nhóm hai 40 ngày.',
     r'Gọi số ngày làm một mình xong việc của nhóm một, nhóm hai lần lượt là $x$, $y$ ($x,y>15$). Ta có $\dfrac1x+\dfrac1y=\dfrac1{15}$. Trong 12 ngày cả hai làm được $\dfrac{12}{15}=\dfrac45$ công việc, phần còn lại $\dfrac15$ do nhóm hai làm trong 8 ngày, nên $\dfrac8y=\dfrac15$.'
     '\n\n' + r'Suy ra $y=40$ và $\dfrac1x=\dfrac1{15}-\dfrac1{40}=\dfrac{1}{24}$, nên $x=24$ (thoả mãn). Vậy nhóm một làm một mình mất 24 ngày, nhóm hai mất 40 ngày.'),
    ('1', 'Đo chiều cao cây bằng tỉ số lượng giác', 'g9/right-triangle-side-angle-relations', 'TH',
     r'Bạn Nam đứng cách thân cây một khoảng nằm ngang $OH=4$ m (O là vị trí mắt). Góc nâng từ mắt lên ngọn cây $A$ là $\widehat{AOH}=42^\circ$, góc hạ xuống gốc cây $B$ là $\widehat{HOB}=28^\circ$. Thân cây $AB$ thẳng đứng, vuông góc với $OH$ tại $H$. Tính chiều cao $AB$ của cây (làm tròn đến chữ số thập phân thứ nhất).' +
     img('luong-the-vinh-cay', 'Từ mắt O nhìn ngang tới H trên thân cây, OH dài 4 m, góc nâng tới ngọn A là 42 độ, góc hạ tới gốc B là 28 độ', 300),
     'Khoảng 5,7 m.', r'Trong tam giác vuông $OHA$: $AH=OH\cdot\tan42^\circ$. Trong tam giác vuông $OHB$: $BH=OH\cdot\tan28^\circ$. Chiều cao cây là $AB=4\tan42^\circ+4\tan28^\circ\approx3{,}60+2{,}13\approx5{,}7$ (m).'),
    ('2a', 'Hệ thức cạnh và hình chiếu trong tam giác vuông', 'g9/right-triangle-side-angle-relations', 'TH', geo13 + r' Chứng minh $AB^2=BH\cdot BC$.',
     r'$\Delta AHB\backsim\Delta CAB$ nên $AB^2=BH\cdot BC$.',
     fig13 + '\n\n' + r'Hai tam giác vuông $HBA$ (vuông tại $H$) và $ABC$ (vuông tại $A$) có chung góc $B$, nên $\Delta HBA\backsim\Delta ABC$ (g.g). Suy ra $\dfrac{BH}{AB}=\dfrac{AB}{BC}$, hay $AB^2=BH\cdot BC$.'),
    ('2b', 'Tam giác cân và hệ thức tích', 'g9/right-triangle-side-angle-relations', 'VD', geo13 + r' Chứng minh tam giác $AMN$ cân tại $A$ và $AM^2=MH\cdot NC$.',
     r'$AM=AN$ và $AM^2=MH\cdot NC$.',
     fig13 + '\n\n' + r'Trong tam giác vuông $ABN$, $\widehat{ANM}=90^\circ-\widehat{ABN}$. Trong tam giác vuông $BHM$, $\widehat{BMH}=90^\circ-\widehat{MBH}$. Vì $BN$ là phân giác nên $\widehat{ABN}=\widehat{MBH}$. Do đó $\widehat{ANM}=\widehat{BMH}=\widehat{AMN}$ (đối đỉnh), tam giác $AMN$ cân tại $A$.'
     '\n\n' + r'Theo tính chất đường phân giác: trong tam giác $ABH$, $\dfrac{MH}{MA}=\dfrac{BH}{BA}$; trong tam giác $ABC$, $\dfrac{NC}{NA}=\dfrac{BC}{BA}$. Nhân vế được $\dfrac{MH\cdot NC}{MA\cdot NA}=\dfrac{BH\cdot BC}{BA^2}=1$ (theo câu a). Vậy $MH\cdot NC=MA\cdot NA=AM^2$.'),
    ('2c', 'Chứng minh ba điểm thẳng hàng', 'g9/cyclic-quadrilaterals', 'VDC', geo13 + ' Chứng minh ba điểm $A,I,D$ thẳng hàng.',
     '$A,I,D$ thẳng hàng.',
     fig13 + '\n\n' + r'Vì $\widehat{BIH}=\widehat{BDH}=90^\circ$ nên $B,I,D,H$ cùng thuộc đường tròn đường kính $BH$, suy ra $\widehat{IDB}=\widehat{IHB}$ (cùng chắn cung $IB$). Trong tam giác vuông $BIH$, $\widehat{IHB}=90^\circ-\widehat{IBH}=90^\circ-\dfrac12\widehat{ABC}$.'
     '\n\n' + r'Vì $\widehat{BAN}=\widehat{BDN}=90^\circ$ nên $A,B,D,N$ cùng thuộc đường tròn đường kính $BN$, suy ra $\widehat{ADB}=\widehat{ANB}$ (cùng chắn cung $AB$). Trong tam giác vuông $ABN$, $\widehat{ANB}=90^\circ-\widehat{ABN}=90^\circ-\dfrac12\widehat{ABC}$.'
     '\n\n' + r'Vậy $\widehat{IDB}=\widehat{ADB}$. Hai điểm $A$, $I$ nằm cùng phía đối với đường thẳng $BD$, nên hai tia $DI$ và $DA$ trùng nhau, tức $A,I,D$ thẳng hàng.'),
    ('1', 'Nhiên liệu tiết kiệm khi đi đường hầm', 'g9/right-triangle-side-angle-relations', 'VDC',
     'Hai tỉnh A và B bị ngăn bởi một ngọn núi. Đường cũ đi từ A qua tỉnh C rồi đến B: đoạn AC dài 70 km, đoạn CB dài 100 km, hai đoạn đường tạo với nhau góc $60^\\circ$. Cứ 20 km đường thì xe tiêu hao 1 lít nhiên liệu. Người ta làm đường hầm xuyên núi đi thẳng từ A đến B. Đi đường hầm thì tiết kiệm được bao nhiêu lít nhiên liệu so với đường cũ (làm tròn đến hàng phần mười)?' +
     img('luong-the-vinh-nui', 'Tam giác ABC với AC dài 70 km, CB dài 100 km, góc C bằng 60 độ, đường hầm là đoạn AB', 320),
     'Khoảng 4,1 lít.',
     r'Kẻ $AK\perp CB$ tại $K$. Trong tam giác vuông $AKC$: $CK=70\cos60^\circ=35$ km và $AK=70\sin60^\circ=35\sqrt3$ km. Khi đó $KB=100-35=65$ km.'
     '\n\n' + r'Theo định lí Pythagore, $AB=\sqrt{(35\sqrt3)^2+65^2}=\sqrt{3675+4225}=\sqrt{7900}=10\sqrt{79}\approx88{,}88$ km.'
     '\n\n' + r'Đường cũ dài $170$ km, tốn $170:20=8{,}5$ lít. Đường hầm tốn khoảng $88{,}88:20\approx4{,}44$ lít. Lượng nhiên liệu tiết kiệm được khoảng $8{,}5-4{,}44\approx4{,}1$ lít.'),
])

# =====================================================================================================================
# Đề 14 · THCS Trưng Vương (phường Cửa Nam) 2025–2026 (tài liệu gốc không kèm hướng dẫn chấm)
st14 = 'Kết quả khảo sát môn Toán tháng 2 của học sinh lớp 9G được thống kê trong bảng tần số sau.' + table(['Điểm số', '3', '4', '5', '6', '7', '8', '9', '10'], ['Tần số (n)', '1', '2', '6', '5', '7', '8', '7', '4'])
AB14 = r'Cho hai biểu thức $A=\dfrac{x}{\sqrt x+1}$ và $B=\dfrac{\sqrt x}{\sqrt x+1}+\dfrac{3\sqrt x+1}{x-1}$ với $x\ge0$, $x\ne1$.'
geo14 = r'Từ một điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA$, $SB$ với đường tròn ($A$, $B$ là hai tiếp điểm). Hai đường thẳng $SO$ và $AB$ cắt nhau tại $H$.'
fig14 = img('trung-vuong-2', 'Hai tiếp tuyến SA, SB của đường tròn O, SO cắt AB tại H, cát tuyến SCD, M là trung điểm CD, đường tròn qua A, M, C cắt AB tại K, DK cắt SB tại trung điểm L')
geo14c = r' Gọi $C$ là một điểm thuộc cung nhỏ $AB$ của $(O)$, tia $SC$ cắt $(O)$ tại $D$ khác $C$, $M$ là chân đường vuông góc kẻ từ $O$ xuống $CD$.'
paper('gkhnan', 'toan-9-giua-hk2-trung-vuong-cua-nam-2025-2026', 'Đề giữa học kì II Toán 9 · THCS Trưng Vương · Cửa Nam · 2025–2026',
      'Trường THCS Trưng Vương, phường Cửa Nam, Hà Nội · Năm học 2025–2026 · 90 phút.' + OWN,
      [('Bài I. Thống kê và xác suất (2 điểm)', 3), ('Bài II. Biểu thức chứa căn (2 điểm)', 3), ('Bài III. Lập phương trình và định lí Viète (2 điểm)', 2),
       ('Bài IV. Hình trụ và hình học (3,5 điểm)', 4), ('Bài V. Thuê xe với chi phí thấp nhất (0,5 điểm)', 1)], [
    ('1a', 'Cỡ mẫu từ bảng tần số', 'g9/frequency-tables-charts', 'NB', st14 + ' Lớp 9G có bao nhiêu học sinh?',
     '40 học sinh.', r'Số học sinh bằng tổng các tần số: $1+2+6+5+7+8+7+4=40$.'),
    ('1b', 'Tần số tương đối của một giá trị', 'g9/relative-frequency-tables', 'NB', st14 + ' Tính tần số tương đối của điểm 9.',
     '17,5%', r'Điểm 9 có tần số 7. Tần số tương đối là $\dfrac{7}{40}\cdot100\%=17{,}5\%$.'),
    ('2', 'Xác suất quay đĩa không vào số nguyên tố', 'g9/event-probability-experiments', 'TH',
     'Một tấm bìa hình tròn được chia thành 20 hình quạt như nhau, đánh số từ 1 đến 20, gắn vào trục quay có mũi tên cố định ở tâm. Quay đĩa tròn một lần. Tính xác suất của biến cố A: "Số trên hình quạt mà mũi tên chỉ vào không phải là số nguyên tố".',
     r'$\dfrac35$', r'Có 20 kết quả đồng khả năng. Các số nguyên tố từ 1 đến 20 là $2;3;5;7;11;13;17;19$, gồm 8 số. Số kết quả thuận lợi cho $A$ là $20-8=12$. Vậy $P(A)=\dfrac{12}{20}=\dfrac35$.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB14 + ' Tính giá trị của biểu thức $A$ khi $x=9$.',
     r'$A=\dfrac94$', r'$x=9$ thoả mãn điều kiện, $\sqrt9=3$. Thay vào được $A=\dfrac{9}{3+1}=\dfrac94$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB14 + r' Chứng minh $B=\dfrac{\sqrt x+1}{\sqrt x-1}$.',
     r'$B=\dfrac{\sqrt x+1}{\sqrt x-1}$',
     r'Với $x\ge0$, $x\ne1$: $$B=\dfrac{\sqrt x(\sqrt x-1)+3\sqrt x+1}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{x+2\sqrt x+1}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{(\sqrt x+1)^2}{(\sqrt x-1)(\sqrt x+1)}=\dfrac{\sqrt x+1}{\sqrt x-1}.$$'),
    ('3', 'Giải bất phương trình chứa căn', 'g9/linear-inequalities-one-unknown', 'VD', AB14 + ' Xét biểu thức $M=AB$. Tìm $x$ để $M>4$.',
     r'$x>1$ và $x\ne4$.',
     r'Ta có $M=\dfrac{x}{\sqrt x+1}\cdot\dfrac{\sqrt x+1}{\sqrt x-1}=\dfrac{x}{\sqrt x-1}$. Khi đó $M-4=\dfrac{x-4\sqrt x+4}{\sqrt x-1}=\dfrac{(\sqrt x-2)^2}{\sqrt x-1}$.'
     '\n\n' + r'$M>4$ khi $(\sqrt x-2)^2>0$ và $\sqrt x-1>0$, tức $x\ne4$ và $x>1$. Vậy $x>1$, $x\ne4$.'),
    ('1', 'Bài toán xe tải giao bánh kẹo', 'g9/g9-equation-word-problems', 'TH',
     'Để kịp giao 60 tấn bánh kẹo cho dịp Tết, một công ty vận tải dự định điều động một số xe tải cùng loại, mỗi xe chở khối lượng hàng như nhau. Trước ngày xuất phát, có 5 xe được điều đi việc khác, nên mỗi xe còn lại phải chở nhiều hơn dự định 2 tấn. Theo kế hoạch, công ty dự định dùng bao nhiêu xe?',
     '15 xe.',
     r'Gọi số xe dự định là $x$ ($x\in\mathbb N$, $x>5$). Mỗi xe dự định chở $\dfrac{60}{x}$ tấn, thực tế chở $\dfrac{60}{x-5}$ tấn. Ta có phương trình $\dfrac{60}{x-5}-\dfrac{60}{x}=2$.'
     '\n\n' + r'Nhân hai vế với $x(x-5)$ được $300=2x(x-5)$, hay $x^2-5x-150=0$. Phương trình có hai nghiệm $x=15$ (thoả mãn) và $x=-10$ (loại). Vậy công ty dự định dùng 15 xe.'),
    ('2', 'Tính biểu thức từ một hệ thức giữa hai nghiệm', 'g9/vietes-theorem', 'VD',
     r'Cho phương trình bậc hai $2x^2-ax-6=0$, biết phương trình có hai nghiệm $x_1,x_2$ thoả mãn $-3x_1+x_1x_2^2=\dfrac92$. Tính giá trị biểu thức $K=\dfrac1{x_1}+\dfrac1{x_2}$.',
     r'$K=\dfrac12$',
     r'Hệ số $a=2$ và $c=-6$ trái dấu nên phương trình luôn có hai nghiệm phân biệt. Theo định lí Viète, $x_1x_2=-3$.'
     '\n\n' + r'Khi đó $x_1x_2^2=(x_1x_2)x_2=-3x_2$, nên hệ thức đã cho trở thành $-3x_1-3x_2=\dfrac92$, tức $x_1+x_2=-\dfrac32$.'
     '\n\n' + r'Vậy $K=\dfrac{x_1+x_2}{x_1x_2}=\dfrac{-\frac32}{-3}=\dfrac12$.'),
    ('1', 'Diện tích giấy làm hộp hình trụ', 'g9/cylinders-and-cones', 'TH',
     r'Một hộp đựng chè hình trụ làm bằng giấy carton có đường kính đáy 8 cm và chiều cao 12 cm. Tính diện tích giấy carton để làm một hộp chè (gồm mặt xung quanh và hai đáy, lấy $\pi\approx3{,}14$, làm tròn đến hàng đơn vị, bỏ qua hao hụt).',
     'Khoảng 402 cm²',
     r'Bán kính đáy là 4 cm. Diện tích toàn phần của hình trụ là $S=2\pi r^2+2\pi rh\approx2\cdot3{,}14\cdot16+2\cdot3{,}14\cdot4\cdot12=100{,}48+301{,}44=401{,}92\approx402$ (cm²).'),
    ('2a', 'Chứng minh tứ giác nội tiếp', 'g9/line-circle-positions', 'TH', geo14 + ' Chứng minh tứ giác $SAOB$ là tứ giác nội tiếp.',
     '$S,A,O,B$ cùng thuộc đường tròn đường kính $SO$.',
     fig14 + '\n\n' + r'$SA$, $SB$ là tiếp tuyến nên $\widehat{SAO}=\widehat{SBO}=90^\circ$. Hai tam giác vuông $SAO$, $SBO$ có chung cạnh huyền $SO$, nên $A,B$ cùng thuộc đường tròn đường kính $SO$. Vậy tứ giác $SAOB$ nội tiếp.'),
    ('2b', 'Chứng minh hệ thức tích', 'g9/line-circle-positions', 'VD', geo14 + geo14c + r' Chứng minh $SH\cdot SO=SA^2=SC\cdot SD$.',
     r'$SH\cdot SO=SA^2$ (hệ thức lượng) và $SA^2=SC\cdot SD$ ($\Delta SAC\backsim\Delta SDA$).',
     fig14 + '\n\n' + r'Ta có $SA=SB$ và $OA=OB$ nên $SO$ là trung trực của $AB$, $AB\perp SO$ tại $H$. Trong tam giác $SAO$ vuông tại $A$ có đường cao $AH$, nên $SA^2=SH\cdot SO$.'
     '\n\n' + r'Tam giác $AOC$ cân tại $O$ nên $\widehat{AOC}=180^\circ-2\widehat{OAC}$. Góc nội tiếp $\widehat{SDA}=\widehat{CDA}=\dfrac12\widehat{AOC}=90^\circ-\widehat{OAC}$, còn $\widehat{SAC}=\widehat{SAO}-\widehat{OAC}=90^\circ-\widehat{OAC}$. Vậy hai tam giác $SAC$ và $SDA$ có chung góc $S$ và $\widehat{SAC}=\widehat{SDA}$. Do đó $\Delta SAC\backsim\Delta SDA$ (g.g), suy ra $\dfrac{SA}{SD}=\dfrac{SC}{SA}$, hay $SA^2=SC\cdot SD$.'),
    ('2c', 'Đường thẳng đi qua trung điểm', 'g9/cyclic-quadrilaterals', 'VDC', geo14 + geo14c + r' Đường tròn ngoại tiếp tam giác $AMC$ cắt đường thẳng $AB$ tại điểm $K$ khác $A$. Chứng minh đường thẳng $DK$ đi qua trung điểm của $SB$.',
     '$MK\\parallel DB$, $K$ là trung điểm $CE$ (với $E=CK\\cap BD$) và $CE\\parallel SB$, nên $DK$ đi qua trung điểm $SB$.',
     fig14 + '\n\n' + r'Bước 1: $MK\parallel DB$. Trong đường tròn qua $A,M,C,K$: $\widehat{CMK}=\widehat{CAK}=\widehat{CAB}$ (cùng chắn cung $CK$). Trong $(O)$: $\widehat{CAB}=\widehat{CDB}$ (cùng chắn cung $CB$). Vậy $\widehat{CMK}=\widehat{CDB}$, hai góc đồng vị nên $MK\parallel DB$.'
     '\n\n' + r'Bước 2: $CK\parallel SB$. Vì $\widehat{SAO}=\widehat{SMO}=\widehat{SBO}=90^\circ$ nên $S,A,M,O,B$ cùng thuộc đường tròn đường kính $SO$, suy ra $\widehat{AMS}=\widehat{ABS}$ (cùng chắn cung $AS$). Tứ giác $AKCM$ nội tiếp nên $\widehat{AKC}=180^\circ-\widehat{AMC}=\widehat{AMS}$. Do đó $\widehat{AKC}=\widehat{ABS}$, hai góc đồng vị nên $CK\parallel SB$.'
     '\n\n' + r'Bước 3: Gọi $E$ là giao điểm của $CK$ và $BD$. Trong tam giác $CDE$, $M$ là trung điểm $CD$ (vì $OM\perp CD$) và $MK\parallel DE$, nên $K$ là trung điểm $CE$.'
     '\n\n' + r'Bước 4: Gọi $L$ là giao điểm của $DK$ và $SB$. Vì $CE\parallel SB$ nên theo hệ quả định lí Thalès, $\dfrac{KC}{LS}=\dfrac{DK}{DL}=\dfrac{KE}{LB}$. Mà $KC=KE$ nên $LS=LB$. Vậy $DK$ đi qua trung điểm $L$ của $SB$.'),
    ('1', 'Thuê xe chở người và hàng với chi phí thấp nhất', 'g9/inequalities-and-properties', 'VDC',
     'Trong chiến dịch "Xuân tình nguyện 2026", một tổ chức từ thiện cần chở 160 tình nguyện viên và 28 tấn nhu yếu phẩm. Bãi xe có 10 xe loại A, mỗi xe chở tối đa 20 người và 2 tấn hàng, giá thuê 4 triệu đồng một xe; và 12 xe loại B, mỗi xe chở tối đa 10 người và 4 tấn hàng, giá thuê 3 triệu đồng một xe. Cần thuê bao nhiêu xe mỗi loại để chở đủ người và hàng với tổng chi phí thấp nhất?',
     '6 xe loại A và 4 xe loại B, chi phí 36 triệu đồng.',
     r'Gọi số xe loại A, loại B cần thuê là $x$, $y$ ($x,y\in\mathbb N$, $x\le10$, $y\le12$). Chi phí $T=4x+3y$ (triệu đồng).'
     '\n\n' + r'Chở đủ người: $20x+10y\ge160$, tức $2x+y\ge16$. Chở đủ hàng: $2x+4y\ge28$, tức $x+2y\ge14$.'
     '\n\n' + r'Ta có $3T=12x+9y=5(2x+y)+2(x+2y)\ge5\cdot16+2\cdot14=108$, nên $T\ge36$. Dấu bằng khi $2x+y=16$ và $x+2y=14$, giải được $x=6$, $y=4$ (thoả mãn). Vậy thuê 6 xe loại A và 4 xe loại B, chi phí thấp nhất 36 triệu đồng.'),
])

# =====================================================================================================================
# Đề 15 · THPT chuyên Hà Nội – Amsterdam 2025–2026 (tài liệu gốc không kèm hướng dẫn chấm)
AB15 = r'Cho hai biểu thức $A=\dfrac{2\sqrt x+7}{\sqrt x+2}$ và $B=\dfrac{1}{\sqrt x-2}+\dfrac{\sqrt x-6}{x-4}$ với $x\ge0$, $x\ne4$.'
cup = 'Một cốc nước hình trụ có chiều cao 12 cm và đường kính đáy 8 cm, độ dày của cốc không đáng kể (lấy $\\pi\\approx3{,}14$).'
geo15 = r'Cho tam giác nhọn $ABC$ ($AB<AC$) nội tiếp đường tròn $(O)$. Ba đường cao $AD$, $BE$, $CF$ của tam giác $ABC$ đồng quy tại $H$. Gọi $M$ là trung điểm cạnh $BC$.'
fig15 = img('ams', 'Tam giác ABC nội tiếp đường tròn O, ba đường cao cắt nhau tại H, M là trung điểm BC, đường tròn đường kính AH cắt đường tròn O tại G và cắt BG tại T, góc AGM vuông, T, F, D thẳng hàng')
paper('gkhnao', 'toan-9-giua-hk2-chuyen-ha-noi-amsterdam-2025-2026', 'Đề giữa học kì II Toán 9 · THPT chuyên Hà Nội – Amsterdam · 2025–2026',
      'Trường THPT chuyên Hà Nội – Amsterdam, Tổ Toán – Tin · Năm học 2025–2026 · 90 phút.' + OWN,
      [('Câu I. Thống kê và xác suất (2 điểm)', 2), ('Câu II. Giải bài toán bằng cách lập phương trình (1,5 điểm)', 1), ('Câu III. Biểu thức chứa căn (2 điểm)', 3),
       ('Câu IV. Hình trụ, hình cầu và hình học (4 điểm)', 5), ('Câu V. Diện tích lớn nhất (0,5 điểm)', 1)], [
    ('a', 'Đọc tần số từ biểu đồ ghép nhóm', 'g9/grouped-frequency-tables', 'NB',
     'Sau khi thống kê chiều cao của 40 học sinh lớp 9B, cô giáo chủ nhiệm lập biểu đồ tần số ghép nhóm sau.' +
     img('ams-cot', 'Biểu đồ cột: nhóm 150 đến 158 cm có 5 học sinh, 158 đến 161 có 8, 161 đến 164 có 18, 164 đến 167 có 9', 470) + 'Tìm tần số và tần số tương đối của nhóm $[150;158)$.',
     'Tần số 5, tần số tương đối 12,5%.', r'Cột của nhóm $[150;158)$ cao 5, nên tần số là 5. Tần số tương đối là $\dfrac{5}{40}\cdot100\%=12{,}5\%$.'),
    ('b', 'Xác suất bốc thăm số chia hết cho 6', 'g9/event-probability-experiments', 'TH',
     'Có 19 lá thăm giống hệt nhau ghi các số tự nhiên từ 1 đến 19, để trong hộp kín. Học sinh bốc được lá thăm ghi số chia hết cho 6 sẽ được tham gia hoạt động. Bạn An bốc thăm đầu tiên. Tính xác suất của biến cố A: "Bạn An được tham gia hoạt động".',
     r'$\dfrac{3}{19}$', r'Có 19 kết quả đồng khả năng. Các số chia hết cho 6 từ 1 đến 19 là $6;12;18$. Vậy $P(A)=\dfrac{3}{19}$.'),
    ('1', 'Bài toán ô tô tăng tốc', 'g9/g9-equation-word-problems', 'TH',
     'Một người lái ô tô trên quãng đường dài 160 km. Sau khi đi được 100 km với vận tốc không đổi, ô tô tăng vận tốc thêm 15 km/h trên quãng đường còn lại. Thời gian đi hết cả quãng đường là 2 giờ. Tính vận tốc lúc đầu của ô tô.',
     '75 km/h.',
     r'Gọi vận tốc lúc đầu là $x$ (km/h, $x>0$). Thời gian đi 100 km đầu là $\dfrac{100}{x}$ giờ, 60 km sau là $\dfrac{60}{x+15}$ giờ. Ta có phương trình $\dfrac{100}{x}+\dfrac{60}{x+15}=2$.'
     '\n\n' + r'Nhân hai vế với $x(x+15)$ được $100(x+15)+60x=2x(x+15)$, hay $x^2-65x-750=0$. Ta có $\Delta=4225+3000=7225=85^2$, nên $x=\dfrac{65+85}{2}=75$ (thoả mãn) hoặc $x=-10$ (loại). Vậy vận tốc lúc đầu là 75 km/h.'),
    ('1', 'Tính giá trị biểu thức chứa căn', 'g9/square-roots-radicals', 'NB', AB15 + ' Tính giá trị của biểu thức $A$ khi $x=9$.',
     r'$A=\dfrac{13}{5}$', r'$x=9$ thoả mãn điều kiện, $\sqrt9=3$. Thay vào được $A=\dfrac{2\cdot3+7}{3+2}=\dfrac{13}{5}$.'),
    ('2', 'Chứng minh đẳng thức chứa căn', 'g9/simplifying-root-expressions', 'TH', AB15 + r' Chứng minh $B=\dfrac{2}{\sqrt x+2}$.',
     r'$B=\dfrac{2}{\sqrt x+2}$', r'Với $x\ge0$, $x\ne4$: $$B=\dfrac{\sqrt x+2+\sqrt x-6}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{2\sqrt x-4}{(\sqrt x-2)(\sqrt x+2)}=\dfrac{2}{\sqrt x+2}.$$'),
    ('3', 'Tìm số thực để biểu thức nhận giá trị nguyên', 'g9/simplifying-root-expressions', 'VDC', AB15 + ' Tìm số thực $x$ để biểu thức $A+B$ nhận giá trị nguyên.',
     r'$x=9$ hoặc $x=\dfrac14$.',
     r'Ta có $A+B=\dfrac{2\sqrt x+9}{\sqrt x+2}=2+\dfrac{5}{\sqrt x+2}$. Vì $\sqrt x+2\ge2$ nên $0<\dfrac{5}{\sqrt x+2}\le\dfrac52$, suy ra $2<A+B\le\dfrac92$. Do đó $A+B$ nguyên khi $A+B=3$ hoặc $A+B=4$.'
     '\n\n' + r'Nếu $A+B=3$ thì $\sqrt x+2=5$, $x=9$. Nếu $A+B=4$ thì $\sqrt x+2=\dfrac52$, $x=\dfrac14$. Cả hai giá trị thoả mãn điều kiện.'),
    ('1a', 'Diện tích xung quanh của cốc hình trụ', 'g9/cylinders-and-cones', 'NB', cup + ' Tính diện tích xung quanh của cốc nước.',
     r'$96\pi\approx301{,}44$ cm²', r'Bán kính đáy 4 cm. Diện tích xung quanh là $S=2\pi rh=2\pi\cdot4\cdot12=96\pi\approx301{,}44$ (cm²).'),
    ('1b', 'Nước có tràn khi thả bi sắt?', 'g9/spheres', 'TH', cup + r' Ban đầu mực nước trong cốc bằng $\dfrac34$ chiều cao của cốc. Bạn Bình thả vào cốc 3 viên bi sắt đặc hình cầu bán kính 2 cm, các viên bi chìm hoàn toàn. Nước trong cốc có bị tràn ra ngoài không? Vì sao?',
     'Không tràn.',
     r'Phần cốc chưa có nước cao $12-9=3$ cm, thể tích $\pi\cdot4^2\cdot3=48\pi$ (cm³). Ba viên bi có tổng thể tích $3\cdot\dfrac43\pi\cdot2^3=32\pi$ (cm³).'
     '\n\n' + r'Vì $32\pi<48\pi$ nên nước dâng lên nhưng không tràn ra ngoài.'),
    ('2a', 'Chứng minh tứ giác nội tiếp', 'g9/cyclic-quadrilaterals', 'NB', geo15 + ' Chứng minh tứ giác $AEHF$ là tứ giác nội tiếp.',
     '$A,E,H,F$ cùng thuộc đường tròn đường kính $AH$.',
     fig15 + '\n\n' + r'Ta có $\widehat{AEH}=\widehat{AFH}=90^\circ$. Hai tam giác vuông $AEH$, $AFH$ có chung cạnh huyền $AH$, nên $E$, $F$ thuộc đường tròn đường kính $AH$. Vậy tứ giác $AEHF$ nội tiếp.'),
    ('2b', 'Hệ thức tích và số đo góc', 'g9/inscribed-angles', 'VD', geo15 + r' Đường tròn ngoại tiếp tứ giác $AEHF$ cắt đường tròn $(O)$ tại điểm thứ hai $G$ khác $A$. Chứng minh $AE\cdot AC=AH\cdot AD$ và tính số đo góc $AGM$.',
     r'$AE\cdot AC=AH\cdot AD$; $\widehat{AGM}=90^\circ$.',
     fig15 + '\n\n' + r'Hai tam giác $AEH$ và $ADC$ có chung góc $A$ và $\widehat{AEH}=\widehat{ADC}=90^\circ$, nên đồng dạng (g.g). Suy ra $\dfrac{AE}{AD}=\dfrac{AH}{AC}$, hay $AE\cdot AC=AH\cdot AD$.'
     '\n\n' + r'Gọi $A^{\prime}$ là điểm đối xứng với $A$ qua $O$ (đường kính $AA^{\prime}$). $G$ thuộc đường tròn đường kính $AH$ nên $\widehat{AGH}=90^\circ$; $G$ thuộc $(O)$ nên $\widehat{AGA^{\prime}}=90^\circ$. Vậy $G,H,A^{\prime}$ thẳng hàng.'
     '\n\n' + r'Ta có $BH\parallel A^{\prime}C$ (cùng vuông góc với $AC$) và $CH\parallel A^{\prime}B$ (cùng vuông góc với $AB$), nên $BHCA^{\prime}$ là hình bình hành. Trung điểm $M$ của đường chéo $BC$ cũng là trung điểm của $HA^{\prime}$, nên $M$ nằm trên đường thẳng $GHA^{\prime}$. Vậy $\widehat{AGM}=\widehat{AGH}=90^\circ$.'),
    ('2c', 'Chứng minh ba điểm thẳng hàng', 'g9/cyclic-quadrilaterals', 'VDC', geo15 + r' Đường tròn ngoại tiếp tứ giác $AEHF$ cắt $(O)$ tại $G$ khác $A$ và cắt đường thẳng $BG$ tại $T$ khác $G$. Chứng minh ba điểm $T,F,D$ thẳng hàng.',
     '$\\widehat{BTF}=\\widehat{BAG}=\\widehat{BCG}=\\widehat{BTD}$ nên $T,F,D$ thẳng hàng.',
     fig15 + '\n\n' + r'Trong đường tròn đường kính $AH$ (qua $A,F,T,G$): hai tam giác $BTF$ và $BAG$ có chung góc $B$ và $\widehat{BTF}=\widehat{BAG}$ (góc ngoài của tứ giác nội tiếp $AFTG$). Do đó $\Delta BTF\backsim\Delta BAG$, nên $BT\cdot BG=BF\cdot BA$.'
     '\n\n' + r'Vì $\widehat{AFC}=\widehat{ADC}=90^\circ$ nên $A,F,D,C$ cùng thuộc đường tròn đường kính $AC$. Tương tự, $\Delta BFD\backsim\Delta BCA$, nên $BF\cdot BA=BD\cdot BC$. Suy ra $BT\cdot BG=BD\cdot BC$, tức $\dfrac{BT}{BC}=\dfrac{BD}{BG}$.'
     '\n\n' + r'Hai tam giác $BTD$ và $BCG$ có chung góc $B$ nên đồng dạng (c.g.c), suy ra $\widehat{BTD}=\widehat{BCG}$. Trong $(O)$, $\widehat{BCG}=\widehat{BAG}$ (cùng chắn cung $BG$). Vậy $\widehat{BTD}=\widehat{BAG}=\widehat{BTF}$, hai tia $TD$ và $TF$ trùng nhau, tức $T,F,D$ thẳng hàng.'),
    ('1', 'Khu đất rào có diện tích lớn nhất', 'g9/inequalities-and-properties', 'VDC',
     'Nhà bạn Cường rào một khu đất hình chữ nhật để trồng rau, một cạnh dài áp sát bức tường gạch có sẵn nên không cần rào. Họ làm thêm một hàng rào ngăn ở giữa, song song với hai cạnh bên. Tổng tiền mua vật liệu rào là 12 000 000 đồng. Đoạn rào song song với bức tường giá 50 000 đồng mỗi mét, ba đoạn rào vuông góc với bức tường giá 40 000 đồng mỗi mét. Tìm chiều dài và chiều rộng của khu đất để diện tích trồng rau lớn nhất.',
     'Chiều dài 120 m, chiều rộng 50 m (diện tích 6000 m²).',
     r'Gọi chiều dài (cạnh song song với tường) là $x$ m và chiều rộng là $y$ m ($x,y>0$). Tiền vật liệu: $50\,000x+3\cdot40\,000y=12\,000\,000$, tức $5x+12y=1200$.'
     '\n\n' + r'Diện tích $S=xy=\dfrac{5x\cdot12y}{60}$. Ta có $5x\cdot12y\le\left(\dfrac{5x+12y}{2}\right)^2=600^2$, nên $S\le\dfrac{360\,000}{60}=6000$ (m²). Dấu bằng khi $5x=12y=600$, tức $x=120$, $y=50$. Vậy khu đất dài 120 m, rộng 50 m thì diện tích trồng rau lớn nhất là 6000 m².'),
])

# =====================================================================================================================
def write():
    d = json.load(open(DATA, encoding='utf-8'))
    codes = {c for c, _, _ in PAPERS}
    d['documents'] = {k: v for k, v in d['documents'].items() if k not in codes}
    d['questions'] = [q for q in d['questions'] if q['code'] not in codes]
    for code, doc, rows in PAPERS:
        d['documents'][code] = doc; d['questions'] += rows
    open(DATA, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    return len(PAPERS), sum(len(r) for _, _, r in PAPERS)

if __name__ == '__main__':
    print('Đã ghi %d đề, %d câu.' % write())
