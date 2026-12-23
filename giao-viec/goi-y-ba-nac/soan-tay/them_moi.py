# 15 câu lớp 10 mới vào ngân hàng ngày 24/12 (từ đề thi thử tốt nghiệp), không có mã ngắn: ghi thẳng vào data/hints/vi
import json,re
R='/home/claude/lemonmath/data/hints/vi/g10-'
X={
('linear-inequalities','85268f6fcdbdd6cf','B'):("Bất phương trình bậc nhất hai ẩn chỉ chứa $x$ và $y$ ở bậc nào? Xem kĩ từng số hạng có biến.|Dạng cần tìm là $ax+by\\le c$ hoặc các dấu bất đẳng thức khác. Các số $a;b;c$ là số thực, có thể chứa căn.|Loại những phương án có biến nằm trong căn, nằm ở mẫu số hoặc có bình phương.",
 dict(A="Ở đây $x$ nằm trong dấu căn nên không phải bậc nhất theo $x$.",C="Ở đây $x$ nằm ở mẫu số nên không phải bậc nhất theo $x$.",D="Số hạng $2x^2$ có bậc hai theo $x$.")),
('linear-inequalities','694cf6d96b43ca51','A'):("Miền không bị gạch nằm bên nào của trục $Oy$, phía nào của trục $Ox$?|Đường thẳng còn lại đi qua $(0;4)$ và $(2;0)$. Viết phương trình của nó rồi thử gốc tọa độ để chọn dấu.|Phương trình đoạn chắn là $\\dfrac{x}{2}+\\dfrac{y}{4}=1$. Nhân hai vế với $4$, rồi chọn chiều bất đẳng thức chứa gốc tọa độ.",
 dict(B="Miền này nằm bên trái trục $Oy$. Trong hình, miền không gạch nằm bên phải.",C="Miền này nằm phía dưới trục $Ox$. Đường $2x-y=4$ cũng không đi qua điểm $(0;4)$.",D="Đường $2x-y=4$ đi qua $(0;-4)$, không đi qua $(0;4)$.")),
('vectors','626ac9c43118b8f9','A'):("Một vectơ được xác định bởi điểm đầu và điểm cuối. Đổi chỗ hai điểm thì có được vectơ khác không?|Chọn điểm đầu trong ba đỉnh, rồi chọn điểm cuối khác điểm đầu.|Có $3$ cách chọn điểm đầu và $2$ cách chọn điểm cuối. Dùng quy tắc nhân.",
 dict(B="Với mỗi điểm đầu có $2$ cách chọn điểm cuối, mà có $3$ điểm đầu. Tích này lớn hơn $4$.",C="Đây là số cạnh của tam giác. Mỗi cạnh cho hai vectơ ngược hướng nhau.",D="Đề hỏi vectơ khác $\\overrightarrow{0}$. Chẳng hạn $\\overrightarrow{AB}$ là một vectơ như vậy.")),
('vectors','29cdf9c5d2884e7c','A'):("Hai vectơ cùng hướng thì góc giữa chúng bằng bao nhiêu độ?|$\\overrightarrow{a}\\cdot\\overrightarrow{b}=|\\overrightarrow{a}|\\cdot|\\overrightarrow{b}|\\cdot\\cos(\\overrightarrow{a},\\overrightarrow{b})$. Đây là công thức định nghĩa tích vô hướng.|Thay góc $0^\\circ$ vào công thức, với $\\cos0^\\circ=1$.",
 dict(B="Tích vô hướng còn phụ thuộc vào độ dài hai vectơ. Đề không cho độ dài bằng $1$.",C="Công thức tích vô hướng dùng côsin, không dùng sin.",D="Dấu trừ ứng với góc $180^\\circ$, tức hai vectơ ngược hướng.")),
('functions-quadratics','8deba1564d60edba','C'):("Tập giá trị đọc trên trục nào của đồ thị? Đừng nhầm với tập xác định.|Tập giá trị gồm các tung độ của mọi điểm trên đồ thị. Tìm điểm thấp nhất và điểm cao nhất.|Đọc tung độ của điểm thấp nhất và của điểm cao nhất trên đoạn đã cho. Ghép hai số thành một đoạn.",
 dict(A="Đây là tập xác định, đọc trên trục $Ox$. Đề hỏi tập giá trị, đọc trên trục $Oy$.",B="Đồ thị còn có điểm nằm dưới trục $Ox$. Đoạn này bỏ sót các giá trị âm.",D="Không điểm nào của đồ thị có tung độ bằng $5$. Số $5$ là hoành độ.")),
('coordinate-geometry','44fe638bca625dbe','D'):("So phương trình với dạng $x^2+y^2-2ax-2by+c=0$. Đọc $a$ và $b$ trước.|Tâm của đường tròn là $(a;b)$. Hệ số của $x$ là $-2a$, hệ số của $y$ là $-2b$.|Giải $-2a=6$ và $-2b=-4$.",
 dict(A="Hệ số của $y$ là $-4=-2b$ nên tung độ của tâm là số dương.",B="Hệ số của $x$ là $6=-2a$ nên hoành độ của tâm là số âm.",C="Cả hai tọa độ đều bị sai dấu.")),
('coordinate-geometry','dab1c6fa2b45c7b5','D'):("Mặt Trời ở một tiêu điểm của elip. Điểm nào trên elip xa tiêu điểm đó nhất?|Điểm xa nhất là đỉnh trên trục lớn nằm ở phía bên kia tâm. Khoảng cách ấy bằng $a+c$ với $c=\\sqrt{a^2-b^2}$.|Tính $c=\\sqrt{227{,}9^2-226{,}9^2}$ rồi cộng với $227{,}9$.",
 dict(A="Đây mới là $c$, khoảng cách từ tâm elip đến Mặt Trời.",B="Đây là bán trục nhỏ $b$. Khoảng cách xa nhất phải lớn hơn bán trục lớn.",C="Đây là $a-c$, tức khoảng cách gần nhất.")),
('coordinate-geometry','1a90651ec9e1353a','D'):("Nhớ lại dạng chính tắc của elip. Dấu giữa hai phân số và vế phải là gì?|Phương trình chính tắc là $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$ với $a>b>0$.|Kiểm tra hai điều: giữa hai phân số là dấu cộng, và vế phải là số $1$.",
 dict(A="Giữa hai phân số là dấu trừ nên đây là hypebol.",B="Vế phải bằng $0$ thì chỉ có gốc tọa độ thỏa mãn.",C="Vế phải là số âm trong khi vế trái không âm. Không có điểm nào thỏa mãn.")),
('combinatorics','fa2794b6a5d8b49c','A'):("Ba người khác nhau, các ghế cũng khác nhau. Đổi chỗ hai người thì có được cách xếp mới không?|Chọn $3$ ghế trong $7$ ghế rồi xếp người vào có thứ tự. Đó là một chỉnh hợp.|Người thứ nhất có $7$ cách chọn ghế, người thứ hai có $6$ cách, người thứ ba có $5$ cách. Nhân lại.",
 dict(B="Số này là $7\\cdot3$. Mỗi người phải lần lượt chọn một ghế trong số ghế còn trống.",C="Đây là $C_{7}^{3}$, mới chọn ghế mà chưa xếp người vào ghế.",D="Đây là $7^3$, cho phép nhiều người ngồi chung một ghế.")),
('combinatorics','16adc6eee068deda','A'):("Chọn học sinh vào một nhóm thì thứ tự chọn có quan trọng không?|Chọn $k$ phần tử không kể thứ tự từ $n$ phần tử là một tổ hợp. Có kể thứ tự là một chỉnh hợp.|Ở đây $n=10$ và $k=3$. Chọn kí hiệu ứng với trường hợp không kể thứ tự.",
 dict(B="Số này ứng với ba lần chọn có thể chọn lại cùng một bạn học sinh.",C="Số này ứng với việc xếp $10$ học sinh vào $3$ nhóm tùy ý.",D="Chỉnh hợp có kể thứ tự. Ở đây chỉ chọn, không xếp thứ tự.")),
('combinatorics','9acdfb26ef0cad0e','D'):("Với mỗi phần tử của tập hợp, một tập con có mấy khả năng: chứa hay không chứa phần tử đó?|Mỗi phần tử có $2$ khả năng, độc lập với nhau. Dùng quy tắc nhân.|Thử với tập có $2$ phần tử và $3$ phần tử để thấy quy luật, rồi áp dụng cho $2026$ phần tử.",
 dict(A="Thử với tập có $3$ phần tử: có $8$ tập con, không phải $2\\cdot3$.",B="Đây là số phần tử, cũng là số tập con có đúng một phần tử. Còn nhiều tập con khác.",C="Thử với tập có $3$ phần tử: có $8$ tập con, không phải $3^2$.")),
('probability','eaf016baed80a85a','C'):("Cùng màu nghĩa là cùng trắng hoặc cùng đen. Hai trường hợp này không trùng nhau.|Số cặp cùng màu là $C_{8}^{2}+C_{5}^{2}$. Không gian mẫu có $C_{13}^{2}$ cặp.|Tính $\\dfrac{28+10}{78}$ rồi rút gọn.",
 dict(A="Đây là $\\dfrac{18}{78}$. Tính lại $C_{8}^{2}$ và $C_{5}^{2}$ rồi cộng.",B="Đây là $\\dfrac{40}{78}$, xác suất hai quả khác màu.",D="Đây là $\\dfrac{34}{78}$. Tính lại $C_{8}^{2}$ và $C_{5}^{2}$ rồi cộng.")),
('probability','e9b6580f3450b531','B'):("Có bao nhiêu số tự nhiên có hai chữ số? Số chia hết cho $5$ có chữ số tận cùng là gì?|Không gian mẫu gồm các số từ $10$ đến $99$. Số chia hết cho $5$ có tận cùng là $0$ hoặc $5$.|Chữ số hàng chục có $9$ cách chọn, chữ số tận cùng có $2$ cách. Lập tỉ số với $90$ rồi rút gọn.",
 dict(A="Từ $10$ đến $99$ có $99-10+1$ số, không phải $91$ số.",C="Đây là $\\dfrac{20}{90}$. Hàng chục khác $0$ nên không tính các số $0$ và $5$.",D="Đây là $\\dfrac{19}{90}$. Đếm lại: hàng chục có $9$ cách, hàng đơn vị có $2$ cách.")),
('probability','54546a77b996a484','B'):("Chọn ba viên cùng lúc nên không kể thứ tự. Đếm bằng tổ hợp.|Không gian mẫu có $C_{10}^{3}$ cách. Số cách chọn ba viên xanh là $C_{6}^{3}$.|Tính $\\dfrac{20}{120}$ rồi rút gọn.",
 dict(A="Đây là xác suất chọn một viên được bi đỏ. Đề chọn ba viên bi xanh.",C="Đây là $\\dfrac{24}{120}$. Tính lại $C_{6}^{3}$.",D="Đây là $\\dfrac{16}{120}$. Tính lại $C_{6}^{3}$.")),
('probability','9b8de9e71f87cc41','D'):("Số nguyên tố là số thế nào? Số $1$ có phải là số nguyên tố không?|Số nguyên tố có đúng hai ước dương là $1$ và chính nó. Xét các số từ $1$ đến $12$.|Bỏ số $1$, bỏ các số chẵn lớn hơn $2$, bỏ các bội của $3$ lớn hơn $3$. Những số còn lại tạo thành $A$.",
 dict(A="Số $1$ chỉ có một ước nên không phải số nguyên tố.",B="Các số $1$, $4$ và $9$ không phải số nguyên tố.",C="Còn sót một số nguyên tố lớn hơn $7$ và không lớn hơn $12$.")),
}
for (ch,key,k),(g,w) in X.items():
    h=re.split(r'\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)',g); assert len(h)==3 and set(w)==set('ABCD')-{k},key
    for t in h+list(w.values()):
        v=re.sub(r'\$[^$]*\$','X',t); assert t.count('$')%2==0 and not re.search(r'\bem\b|câu này',v),t
        for c in re.split(r'(?<=[.?:]) ',v): assert len(c.split())<=30 and c.count(',')<=3,c
    P=R+ch+'.json'; s=open(P,encoding='utf8').read(); d=json.loads(s)
    e='  '+json.dumps(key)+': '+json.dumps(dict(k=k,h=h,w=w),ensure_ascii=False,separators=(',',':'))
    if key in d: continue
    i=s.rstrip().rindex('}'); s=s[:i].rstrip()+',\n'+e+'\n}\n'; json.loads(s); open(P,'w',encoding='utf8').write(s)
print(len(X))
