# -*- coding: utf-8 -*-
"""Gợi ý ba nấc và lời giải thích phương án sai: Toán 10, chương Hệ thức lượng trong tam giác.
H[số thứ tự] = (đáp án đúng, [3 gợi ý], {phương án sai: (lời giải thích, phép kiểm)}).
Phép kiểm là biểu thức cho ra đúng giá trị của phương án sai đó; None khi lời giải thích không nói sai từ đâu ra."""
r = r''
H = {}
q12 = r'Bạn quên hệ số $\dfrac12$ ở đầu công thức diện tích.'

H[1] = ('B', [r'Góc $150^\circ$ là góc tù. Côsin của góc tù mang dấu gì?', r'Góc bù với $150^\circ$ là góc đặc biệt nào?', r'Dùng $\cos(180^\circ-x)=-\cos x$ với góc bù vừa tìm được.'], {
 'A': (r'Độ lớn đã đúng. Bạn còn quên đổi dấu, vì côsin của góc tù luôn âm.', 'C(30)'),
 'C': (r'Đây là $\sin150^\circ$. Khi chuyển sang góc bù, sin giữ nguyên còn côsin đổi dấu.', 'S(150)'),
 'D': (r'Dấu đã đúng, nhưng đây là $\cos120^\circ$. Góc bù của $150^\circ$ là $30^\circ$ chứ không phải $60^\circ$.', 'C(120)')})
H[2] = ('C', [r'Tang là tỉ số $\dfrac{\sin x}{\cos x}$. Côtang là tỉ số $\dfrac{\cos x}{\sin x}$.', r'Một tỉ số mất nghĩa khi mẫu bằng $0$. Ở mỗi phương án, mẫu bằng bao nhiêu?', r'Trong đoạn từ $0^\circ$ đến $180^\circ$, côsin bằng $0$ tại góc nào và sin bằng $0$ tại góc nào?'], {
 'A': (r'$\tan0^\circ=\dfrac01=0$ vẫn xác định. Tử bằng $0$ không sao, chỉ mẫu mới phải khác $0$.', None),
 'B': (r'$\cot90^\circ=\dfrac01=0$ vẫn xác định. Côtang chỉ mất nghĩa khi $\sin x=0$.', None),
 'D': (r'$\cos180^\circ=-1$. Sin và côsin luôn xác định với mọi góc.', None)})
H[3] = ('B', [r'Góc $\alpha$ nằm giữa $90^\circ$ và $180^\circ$. Khi đó $\cos\alpha$ mang dấu gì?', r'Hệ thức nào nối $\sin\alpha$ với $\cos\alpha$?', r'Thay $\sin\alpha$ vào $\sin^2\alpha+\cos^2\alpha=1$ để tìm $\cos^2\alpha$, rồi chọn dấu.'], {
 'A': (r'Bạn tính đúng độ lớn. Vì $\alpha$ là góc tù nên $\cos\alpha$ phải âm.', 'sqrt(1-(4/5)**2)'),
 'C': (r'Bạn đã lấy $1-\sin\alpha$. Hệ thức cần dùng có bình phương: $\cos^2\alpha=1-\sin^2\alpha$.', '1-4/5'),
 'D': (r'Bạn chọn dấu đúng rồi. Phần độ lớn còn thiếu bình phương: phải lấy $1-\sin^2\alpha$ rồi khai căn.', '-(1-4/5)')})
H[4] = ('A', [r'Đổi góc $120^\circ$ về góc bù của nó.', r'$\sin120^\circ=\sin60^\circ$, còn $\cos120^\circ=-\cos60^\circ$.', r'Thay giá trị của từng thừa số, rồi tính hai tích trước khi cộng.'], {
 'B': (r'Kết quả này có khi lấy $\cos120^\circ=\dfrac12$. Côsin của góc tù mang dấu âm.', 'C(30)*C(30)+0.5*0.5'),
 'C': (r'Có thể bạn đã đổi chỗ $\sin30^\circ$ và $\cos30^\circ$. Nhớ lại $\sin30^\circ=\dfrac12$, còn $\cos30^\circ=\dfrac{\sqrt3}{2}$.', 'S(120)*S(30)+C(120)*C(30)'),
 'D': (r'Có thể bạn đã đổi dấu $\sin120^\circ$ thay vì $\cos120^\circ$. Góc tù có sin dương và côsin âm.', '-S(120)*C(30)-C(120)*S(30)')})
H[5] = ('A', [r'Bạn kiểm tra lần lượt từng bước bằng bảng giá trị của góc đặc biệt.', r'Góc bù với $120^\circ$ là $60^\circ$. Hai góc bù nhau có sin bằng nhau và côsin đối nhau.', r'So dấu của $\cos\alpha$ và $\tan\alpha$ trong lời giải. Cả hai có hợp với một góc tù không?'], {
 'B': (r'$\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$ nên bước này đúng. Bạn xem lại bước đứng trước nó.', None),
 'C': (r'$180^\circ-120^\circ=60^\circ$ là đúng. Chỗ lệch nằm ở một bước sớm hơn.', None),
 'D': (r'$\tan120^\circ=-\sqrt3$ là đúng. Chính dấu âm này cho thấy $\cos120^\circ$ không thể dương.', None)})
H[6] = ('A', [r'Tổng ba góc của tam giác bằng bao nhiêu? Từ đó viết $A+B$ theo $C$.', r'$A+B$ và $C$ là hai góc bù nhau.', r'Hai góc bù nhau có sin bằng nhau, còn côsin thì sao? Từ đó xét tiếp tang và côtang của chúng.'], {
 'B': (r'Hai góc bù nhau có côsin đối nhau, nên $\cos(A+B)=-\cos C$.', None),
 'C': (r'Hai góc bù nhau có sin bằng nhau. Tổng ở đây là $2\sin C$, luôn dương vì $C$ là góc của tam giác.', None),
 'D': (r'Côtang của hai góc bù nhau cũng đối nhau, nên phải có dấu trừ: $\cot(A+B)=-\cot C$.', None)})
H[7] = ('C', [r'Góc $\alpha$ nằm giữa $90^\circ$ và $180^\circ$. Khi đó $\cos\alpha$ mang dấu gì?', r'Hệ thức nào nối $\sin\alpha$ với $\cos\alpha$?', r'Thay $\sin\alpha$ vào $\sin^2\alpha+\cos^2\alpha=1$ để tìm $\cos^2\alpha$, rồi chọn dấu.'], {
 'A': (r'Bạn tính đúng độ lớn nhưng chưa xét dấu. Côsin của góc tù phải âm.', 'sqrt(1-(2/3)**2)'),
 'B': (r'Bạn đã lấy $1-\sin\alpha$, thiếu bình phương. Dấu dương cũng chưa hợp với góc tù.', '1-2/3'),
 'D': (r'Bạn chọn dấu đúng rồi. Phần độ lớn cần lấy $1-\sin^2\alpha$ rồi khai căn, không phải $1-\sin\alpha$.', '-(1-2/3)')})
H[8] = ('D', [r'Tìm trong tổng những cặp góc bù nhau.', r'$\cos(180^\circ-x)=-\cos x$, nên mỗi cặp như thế có tổng côsin bằng bao nhiêu?', r'Ghép $0^\circ$ với $180^\circ$, ghép $20^\circ$ với $160^\circ$ và cứ thế đến hết. Có góc nào còn lẻ không?'], {
 'A': (r'Kết quả này có khi bỏ sót số hạng $\cos0^\circ=1$ ở đầu tổng.', 'sum(C(20*k) for k in range(1,10))'),
 'B': (r'Kết quả này có khi bỏ sót số hạng $\cos180^\circ=-1$ ở cuối tổng.', 'sum(C(20*k) for k in range(0,9))'),
 'C': (r'Có thể bạn đã lấy $\cos180^\circ=1$. Đúng ra $\cos180^\circ=-1$, vừa khử hết $\cos0^\circ$.', 'sum(C(20*k) for k in range(0,9))+1')})
H[9] = ('D', [r'$\cos\alpha$ dương nên $\alpha$ là góc nhọn hay góc tù?', r'Nhớ lại côsin của ba góc đặc biệt $30^\circ$, $45^\circ$ và $60^\circ$.', r'Từ $0^\circ$ đến $180^\circ$, côsin giảm dần. Góc càng lớn thì côsin càng nhỏ.'], {
 'A': (r'$\cos45^\circ=\dfrac{\sqrt2}{2}$, lớn hơn $\dfrac12$. Muốn côsin nhỏ hơn thì góc phải lớn hơn.', None),
 'B': (r'$\cos30^\circ=\dfrac{\sqrt3}{2}$. Có thể bạn đã nhớ sang $\sin30^\circ=\dfrac12$.', None),
 'C': (r'$\cos90^\circ=0$ chứ không phải $\dfrac12$. Côsin dương thì góc phải nhọn.', None)})
H[10] = ('A', [r'Góc bù với $150^\circ$ là $30^\circ$.', r'Hai góc bù nhau có sin bằng nhau. Côsin và tang của chúng thì đối nhau.', r'Viết các giá trị lượng giác của $30^\circ$ ra nháp, rồi so với từng phương án.'], {
 'B': (r'Bài này chỉ xét góc từ $0^\circ$ đến $180^\circ$. Khi học góc lượng giác, bạn sẽ thấy $\sin(-150^\circ)=-\dfrac12$.', None),
 'C': (r'Góc tù có tang âm. Đúng ra $\tan150^\circ=-\dfrac{\sqrt3}{3}$.', None),
 'D': (r'$-\dfrac12$ là $\cos120^\circ$. Với góc này, $\cos150^\circ=-\dfrac{\sqrt3}{2}$.', None)})
H[11] = ('B', [r'Đề hỏi đẳng thức sai, nên ba phương án còn lại đều đúng.', r'Xét dấu trước: $120^\circ$ và $135^\circ$ đều là góc tù.', r'Góc tù có sin dương và côsin âm. Dấu ở phương án nào không hợp?'], {
 'A': (r'Đẳng thức này đúng, vì $\cos120^\circ=-\cos60^\circ=-\dfrac12$. Đề đang hỏi đẳng thức sai.', None),
 'C': (r'Đẳng thức này đúng, vì $\sin120^\circ=\sin60^\circ$. Đề đang hỏi đẳng thức sai.', None),
 'D': (r'Đẳng thức này đúng, vì $\sin135^\circ=\sin45^\circ$. Đề đang hỏi đẳng thức sai.', None)})

H[118] = ('A', [r'Bạn biết hai cạnh và góc xen giữa. Định lí nào tìm được cạnh thứ ba?', r'Viết $a^2=b^2+c^2-2bc\cos A$ rồi thay số.', r'$\cos120^\circ$ mang dấu âm, nên số hạng cuối trở thành cộng.'], {
 'B': (r'Kết quả này có khi lấy $\cos120^\circ=\dfrac12$. Đúng ra $\cos120^\circ=-\dfrac12$.', 'sqrt(9+25-15)'),
 'C': (r'Đây là $\sqrt{b^2+c^2}$. Công thức đó chỉ đúng khi $A=90^\circ$.', 'sqrt(9+25)'),
 'D': (r'Bạn quên hệ số $2$ trong số hạng $2bc\cos A$.', 'sqrt(9+25+7.5)')})
H[119] = ('C', [r'Bạn biết một cạnh và góc đối diện. Định lí nào có cả hai cùng với bán kính $R$?', r'Viết $\dfrac{a}{\sin A}=2R$.', r'Tính $\dfrac{a}{\sin A}$ trước. Kết quả là đường kính, chưa phải bán kính.'], {
 'A': (r'Đây là đường kính $2R$. Bạn còn một bước chia đôi.', '6/S(30)'),
 'B': (r'Bạn đã nhân cạnh với $\sin A$. Định lí sin cần chia cạnh cho sin của góc đối diện.', '6*S(30)'),
 'D': (r'Bạn đã nhân với $\sin A$ rồi chia đôi. Phép đầu tiên phải là chia cho $\sin A$.', '6*S(30)/2')})
H[120] = ('B', [r'Bạn biết hai cạnh và góc xen giữa. Công thức diện tích nào dùng đúng ba dữ kiện ấy?', r'Viết $S=\dfrac12ab\sin C$.', r'Hai góc bù nhau có sin bằng nhau, nên $\sin150^\circ=\sin30^\circ$.'], {
 'A': (q12, '4*5*S(150)'),
 'C': (r'Bạn đã dùng độ lớn của $\cos150^\circ$. Công thức diện tích cần $\sin150^\circ$.', '0.5*4*5*abs(C(150))'),
 'D': (r'Có hai chỗ cần sửa: thêm hệ số $\dfrac12$ và dùng $\sin150^\circ$ thay cho côsin.', '4*5*abs(C(150))')})
H[121] = ('A', [r'Biết ba cạnh, bạn có thể dùng công thức Heron. Tam giác này còn cân, nên hạ đường cao cũng gọn.', r'Hạ đường cao xuống cạnh $6$. Chân đường cao chia cạnh đó thành hai đoạn bằng nhau.', r'Tính đường cao bằng định lí Pythagore với cạnh huyền $5$, rồi tính diện tích.'], {
 'B': (r'Đây là $\dfrac12\cdot5\cdot6$. Cách tính này chỉ đúng khi hai cạnh $5$ và $6$ vuông góc.', '0.5*5*6'),
 'C': (r'Đây là đáy nhân chiều cao. Bạn quên chia đôi.', '6*4'),
 'D': (r'Đây mới là tích hai cạnh $5\cdot6$. Diện tích cần chiều cao ứng với đáy.', '5*6')})
H[122] = ('B', [r'Góc $C$ vuông. Số hạng $2ab\cos C$ khi đó bằng bao nhiêu?', r'Viết lại định lí côsin $c^2=a^2+b^2-2ab\cos C$ rồi thay số vào nháp.', r'Với góc $C$ vuông, định lí côsin trở thành định lí Pythagore. Bước nào chưa khớp?'], {
 'A': (r'$\cos90^\circ=0$ là đúng. Bạn xem giá trị ấy được dùng thế nào ở bước sau.', None),
 'C': (r'$\sin90^\circ=1$ là đúng, nên bước này không sai.', None),
 'D': (r'Diện tích tam giác vuông bằng nửa tích hai cạnh góc vuông, nên bước này đúng.', None)})
H[123] = ('A', [r'Góc đã cho nằm ở đỉnh $C$, xen giữa hai cạnh đã biết.', r'Dùng $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos C$.', r'Sau khi thay số, tách thừa số chính phương ra khỏi dấu căn.'], {
 'B': (r'$(7\sqrt2)^2=98$, còn $8^2+10^2-80$ chỉ bằng $84$. Bạn tính lại số hạng cuối xem.', None),
 'C': (r'$(2\sqrt{11})^2=44$, còn quá nhỏ. Tích $2\cdot8\cdot10\cdot\cos60^\circ$ bằng $80$.', None),
 'D': (r'Căn $\sqrt{84}$ tách thành $2\sqrt{21}$ vì $84=4\cdot21$. Hệ số $3$ sẽ cho $\sqrt{189}$.', None)})
H[124] = ('C', [r'Vẽ hình thoi và hai đường chéo. Tam giác $ABC$ có gì đặc biệt khi $\widehat{ABC}=60^\circ$?', r'Hai đường chéo vuông góc và cắt nhau tại trung điểm, nên $OB$ là đường cao của tam giác $ABC$.', r'Đường cao của tam giác đều cạnh $x$ bằng $\dfrac{x\sqrt3}{2}$. Ở đây cạnh là $2a$.'], {
 'A': (r'$OA$ và $OB$ nằm trên hai đường chéo vuông góc. Hai vectơ khác hướng thì không thể bằng nhau.', None),
 'B': (r'$a$ là độ dài $OA$, tức nửa đường chéo ngắn. Đoạn $OB$ thuộc đường chéo dài.', None),
 'D': (r'Đây là đường cao của tam giác đều cạnh $a$. Cạnh hình thoi trong đề là $2a$.', None)})
H[125] = ('A', [r'Đề hỏi mệnh đề sai. Bạn lần lượt gọi tên công thức ở từng phương án.', r'Nhớ lại vế phải của định lí sin. Nó là bán kính hay đường kính?', r'Thử với tam giác vuông tại $A$: khi đó cạnh huyền $a$ là đường kính, còn $\sin A=1$.'], {
 'B': (r'Đây là công thức Heron, đúng với mọi tam giác.', None),
 'C': (r'Đây là định lí côsin cho cạnh $a$ nên đúng.', None),
 'D': (r'Đây là công thức diện tích theo hai cạnh và góc xen giữa nên đúng.', None)})
H[126] = ('D', [r'Biết $B+C$, bạn tìm được góc $A$ ngay.', r'Cạnh $BC=a$ đối diện góc $A$. Dùng $\dfrac{a}{\sin A}=2R$.', r'Thay giá trị $\sin45^\circ$ để có $2R$, rồi chia đôi và khử căn ở mẫu.'], {
 'A': (r'Giá trị $\dfrac{\sqrt3}{2}$ gắn với góc $60^\circ$. Ở đây $A=180^\circ-135^\circ=45^\circ$.', None),
 'B': (r'Đây là đường kính $2R$. Bạn còn một bước chia đôi.', '1/S(45)'),
 'C': (r'Với $A=45^\circ$, kết quả không thể chứa $\sqrt3$. Bạn kiểm tra lại góc $A$.', None)})
H[127] = ('A', [r'Nhìn xem góc nào đối diện cạnh $a$.', r'Thử với $A=90^\circ$: công thức phải trở về định lí Pythagore.', r'Khi $A$ nhọn, $a^2$ nhỏ hơn $b^2+c^2$. Vậy số hạng chứa $\cos A$ phải mang dấu gì?'], {
 'B': (r'Thử $A=90^\circ$ thì công thức này cho $a^2=b^2-c^2$, trái với định lí Pythagore. Cả $b^2$ và $c^2$ đều mang dấu cộng.', None),
 'C': (r'Trước $2bc\cos A$ phải là dấu trừ. Nếu là dấu cộng thì góc $A$ càng nhỏ, cạnh $a$ lại càng dài.', None),
 'D': (r'Công thức này thiếu hệ số $2$ trong $2bc\cos A$.', None)})
H[128] = ('D', [r'Góc $A$ nằm giữa hai cạnh $AB$ và $AC$ đã biết.', r'Dùng $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$.', r'Thay $\sin30^\circ=\dfrac12$. Để ý trong công thức có hai lần nhân với một nửa.'], {
 'A': (q12, '4*5*S(30)'),
 'B': (r'Có hai chỗ cần sửa: thêm hệ số $\dfrac12$ và dùng $\sin30^\circ$ thay cho $\cos30^\circ$.', '4*5*C(30)'),
 'C': (r'Bạn đã dùng $\cos30^\circ$. Công thức diện tích cần $\sin30^\circ$.', '0.5*4*5*C(30)')})
H[129] = ('A', [r'Ghi rõ từng cặp đối diện: $AB$ với góc $C$, còn $AC$ với góc $B$.', r'Dùng định lí sin: $\dfrac{AC}{\sin B}=\dfrac{AB}{\sin C}$.', r'Thay $\sin60^\circ=\dfrac{\sqrt3}{2}$ và $\sin45^\circ=\dfrac{\sqrt2}{2}$, rồi khử căn ở mẫu.'], {
 'B': (r'Đây là $\dfrac{AB}{\sin C}$, tức đường kính $2R$. Bạn còn phải nhân với $\sin60^\circ$.', '5/S(45)'),
 'C': (r'Kết quả này có khi lấy $\sin45^\circ=\dfrac12$. Đúng ra $\sin45^\circ=\dfrac{\sqrt2}{2}$.', '5*S(60)/0.5'),
 'D': (r'Tỉ số $AC:AB$ bằng $\sin60^\circ:\sin45^\circ$, khoảng $1{,}22$. Kết quả $10$ lại gấp đôi $AB$.', None)})
H[130] = ('B', [r'Góc $C$ nằm giữa hai cạnh $BC$ và $AC$ đã biết.', r'Dùng $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos C$.', r'Thay số để có $AB^2$, rồi nhớ lấy căn bậc hai.'], {
 'A': (r'Đây là $AB^2$. Bạn còn bước lấy căn bậc hai.', '16+25-20'),
 'C': (r'Cạnh thứ ba luôn nhỏ hơn tổng hai cạnh kia, tức nhỏ hơn $4+5=9$. Vậy $11$ không thể đúng.', None),
 'D': (r'$121$ lớn hơn cả $4+5=9$ nên không thể là một cạnh của tam giác. Bạn kiểm tra lại phép thay số.', None)})
H[131] = ('B', [r'Công thức nào nối một cạnh với góc đối diện và bán kính $R$?', r'Viết $\dfrac{a}{\sin A}=2R$ rồi rút $a$.', r'Thử với góc $A$ vuông: khi đó $a$ là đường kính của đường tròn ngoại tiếp.'], {
 'A': (r'Với $A=90^\circ$ thì $\tan A$ không xác định, trong khi $a$ vẫn bằng $2R$. Định lí sin dùng $\sin A$.', None),
 'C': (r'Công thức này thiếu hệ số $2$. Định lí sin cho $\dfrac{a}{\sin A}=2R$ chứ không phải $R$.', None),
 'D': (r'Với $A=90^\circ$, công thức này cho $a=0$. Định lí sin dùng $\sin A$ chứ không dùng $\cos A$.', None)})
H[132] = ('C', [r'$\tan A$ âm nên $A$ là góc tù. Vậy $\cos A$ mang dấu gì?', r'Dùng $1+\tan^2A=\dfrac{1}{\cos^2A}$ để tìm $\cos A$.', r'Có $\cos A$ rồi, áp dụng định lí côsin cho cạnh $BC$.'], {
 'A': (r'Góc $A$ tù nên $BC^2$ phải lớn hơn $3^2+4^2=25$. Ở đây $(3\sqrt2)^2=18$ còn nhỏ hơn.', None),
 'B': (r'$(4\sqrt3)^2=48$ thì quá lớn. Với $\cos A=-\dfrac13$, số hạng cuối chỉ thêm $2\cdot3\cdot4\cdot\dfrac13=8$.', None),
 'D': (r'$7=3+4$ chỉ xảy ra khi ba điểm thẳng hàng. Trong tam giác, $BC$ phải nhỏ hơn $7$.', '3+4')})
H[133] = ('C', [r'Góc $A$ nằm giữa hai cạnh $AB$ và $AC$ đã biết.', r'Dùng $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.', r'Thay số để có $BC^2$, rồi lấy căn bậc hai.'], {
 'A': (r'Nếu $BC=AB=7$ và $A=60^\circ$ thì tam giác phải đều. Nhưng $AC$ lại bằng $8$.', None),
 'B': (r'$47$ lớn hơn $7+8=15$ nên không thể là cạnh thứ ba của tam giác.', None),
 'D': (r'Bạn thừa hệ số $2$. Từ $BC^2=57$, chỉ cần lấy căn bậc hai.', '2*sqrt(57)')})
H[134] = ('B', [r'Góc $B$ nằm giữa hai cạnh nào? Cạnh nào đối diện với nó?', r'Dùng $\cos B=\dfrac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}$.', r'So $AC^2$ với $BA^2+BC^2$ trước. Phép so này cho biết dấu của $\cos B$.'], {
 'A': (r'Độ lớn đúng, dấu chưa đúng. Vì $9^2$ lớn hơn $4^2+7^2$ nên $B$ là góc tù.', '-(16+49-81)/56'),
 'C': (r'$\dfrac23$ là giá trị của $\cos A$, nên có lẽ bạn đã dùng nhầm góc. Cạnh đối diện góc $B$ là $AC=9$.', '-(16+81-49)/72'),
 'D': (r'Vì $9^2$ lớn hơn $4^2+7^2$ nên góc $B$ tù. Khi đó $\cos B$ phải âm.', None)})
H[135] = ('A', [r'Góc lớn nhất đối diện với cạnh nào?', r'Viết côsin của góc đó theo ba cạnh, nhờ hệ quả của định lí côsin.', r'Lấy tổng bình phương hai cạnh kề trừ bình phương cạnh đối diện, rồi chia cho hai lần tích hai cạnh kề.'], {
 'B': (r'Dấu chưa đúng. Vì $5^2+8^2=89$ lớn hơn $9^2=81$ nên góc lớn nhất vẫn là góc nhọn.', '-(25+64-81)/80'),
 'C': (r'Bạn tính lại từng phần: mẫu là $2\cdot5\cdot8=80$, còn tử chỉ bằng $89-81=8$.', None),
 'D': (r'Côsin âm nghĩa là góc tù. Ở đây $5^2+8^2$ lớn hơn $9^2$ nên tam giác không có góc tù.', None)})
H[136] = ('C', [r'Cả bốn phương án đều liên quan đến định lí sin. Bạn viết định lí đó ra trước.', r'Từ $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$, biến đổi về dạng của từng phương án.', r'Để ý phép tính giữa cạnh và sin của góc đối diện: đó là chia hay nhân?'], {
 'A': (r'Đây chính là định lí sin nên đúng. Đề đang hỏi công thức sai.', None),
 'B': (r'Từ $\dfrac{a}{\sin A}=2R$ suy ra $\sin A=\dfrac{a}{2R}$, nên công thức này đúng.', None),
 'D': (r'Từ $\dfrac{a}{\sin A}=\dfrac{c}{\sin C}$ suy ra $\sin C=\dfrac{c\sin A}{a}$, nên công thức này đúng.', None)})
H[137] = ('B', [r'Đề hỏi phát biểu sai. Bạn gọi tên từng công thức trước đã.', r'Với công thức có $R$, thử tam giác vuông tại $A$. Khi đó cạnh huyền $a$ bằng $2R$.', r'Thay $a=2R$ và $\sin A=1$ vào từng công thức có $R$, rồi xem hai vế có bằng nhau không.'], {
 'A': (r'Công thức này đúng. Thay $\sin C=\dfrac{c}{2R}$ vào $S=\dfrac12ab\sin C$ là được.', None),
 'C': (r'Đây là công thức diện tích theo hai cạnh và góc xen giữa nên đúng.', None),
 'D': (r'Chuyển vế định lí côsin $c^2=a^2+b^2-2ab\cos C$ sẽ được công thức này, nên nó đúng.', None)})
H[138] = ('B', [r'Giả thiết nối ba cạnh. Định lí nào đổi cạnh thành sin của góc đối diện?', r'Viết $a=2R\sin A$ rồi làm tương tự với $b$ và $c$.', r'Thay vào $b+c=2a$ rồi rút gọn $2R$ ở hai vế.'], {
 'A': (r'Định lí sin đổi cạnh thành sin, không đổi thành côsin.', None),
 'C': (r'Hệ số bị đảo ngược. Từ $b+c=2a$, số $2$ vẫn đứng trước $\sin A$.', None),
 'D': (r'Cạnh $c$ ứng với $\sin C$ chứ không phải $\cos C$.', None)})
H[139] = ('B', [r'Tìm góc còn lại trước. Cạnh $AB$ đối diện góc nào?', r'Dùng $\dfrac{BC}{\sin A}=\dfrac{AB}{\sin C}$.', r'Bấm máy $\dfrac{5\sin40^\circ}{\sin80^\circ}$ ở chế độ độ, rồi so với bốn phương án.'], {
 'A': (r'Kết quả này có khi chia cho $\sin60^\circ$. Cạnh $AB$ đối diện góc $C=80^\circ$.', 'round(5*S(40)/S(60),1)'),
 'C': (r'Bạn bấm lại $\dfrac{5\sin40^\circ}{\sin80^\circ}$, kết quả khoảng $3{,}26$.', None),
 'D': (r'Giá trị gần đúng là $3{,}26$, nên còn phương án khác gần hơn $3{,}1$.', None)})
H[140] = ('C', [r'Ghi rõ từng cặp đối diện: $AB$ với góc $C$, còn $AC$ với góc $B$.', r'Dùng định lí sin: $\dfrac{AC}{\sin B}=\dfrac{AB}{\sin C}$.', r'Thay $\sin30^\circ=\dfrac12$ và $\sin45^\circ=\dfrac{\sqrt2}{2}$, rồi khử căn ở mẫu.'], {
 'A': (r'Đây là $\dfrac{AB}{\sin C}$, tức đường kính $2R$. Bạn còn phải nhân với $\sin30^\circ$.', '5/S(45)'),
 'B': (r'Kết quả này có khi lấy $\sin30^\circ=\dfrac{\sqrt3}{2}$. Đúng ra $\sin30^\circ=\dfrac12$.', '5*S(60)/S(45)'),
 'D': (r'Hai góc $30^\circ$ và $45^\circ$ có sin là $\dfrac12$ và $\dfrac{\sqrt2}{2}$. Kết quả không thể chứa $\sqrt3$.', None)})
H[141] = ('A', [r'Định lí sin cho $\sin A=\dfrac{a}{2R}$. Nhờ đó giả thiết về sin trở thành giả thiết về cạnh.', r'$2\sin A=3\sin B=4\sin C$ tương đương với $2a=3b=4c$.', r'$AB$ chính là cạnh $c$. Tính $4c$ rồi suy ra $a$ và $b$.'], {
 'B': (r'Đây là nửa chu vi. Bạn cộng lại cả ba cạnh xem.', '(12+8+6)/2'),
 'C': (r'Từ $4c=24$ suy ra $a$ và $b$ đều là số nguyên. Chu vi vì thế không thể chứa căn.', None),
 'D': (r'Ba cạnh ở đây đều là số nguyên nên chu vi không có căn. Bạn thử lại từ $2a=3b=4c$ với $c=6$.', None)})
H[142] = ('B', [r'Hai cạnh đều cho theo $R$. Dùng $\dfrac{AB}{\sin C}=2R$ và $\dfrac{AC}{\sin B}=2R$.', r'Từ $\sin B=\dfrac{\sqrt3}{2}$ và $B$ là góc tù, bạn tìm được góc $B$.', r'Tìm $C$ từ $\sin C=\dfrac12$, rồi lấy $180^\circ$ trừ đi hai góc đã biết.'], {
 'A': (r'Hai góc $B$ và $C$ ở đây là $120^\circ$ và $30^\circ$. Bạn lấy $180^\circ$ trừ tổng của chúng.', None),
 'C': (r'$60^\circ$ là góc bù của $B$. Đề hỏi góc $A$, bằng $180^\circ-B-C$.', None),
 'D': (r'Kết quả này có khi lấy $B=60^\circ$. Đề cho $B$ là góc tù nên $B=120^\circ$.', '180-60-30')})
H[143] = ('A', [r'Đổi cạnh thành sin bằng định lí sin: $a=2R\sin A$, tương tự với $b$ và $c$.', r'Giả thiết $b+c=2a$ trở thành $\sin B+\sin C=2\sin A$.', r'Thay $A=30^\circ$ vào vế phải.'], {
 'B': (r'Bạn đã lấy $\sin30^\circ=\dfrac{\sqrt3}{2}$. Đúng ra $\sin30^\circ=\dfrac12$.', '2*C(30)'),
 'C': (r'Đây mới là $\sin A$. Vế phải là $2\sin A$.', 'S(30)'),
 'D': (r'Đây là $\cos30^\circ$. Vế phải cần $2\sin30^\circ$.', 'C(30)')})
H[144] = ('A', [r'Thay $\sin A=\dfrac{a}{2R}$ rồi làm tương tự với $B$ và $C$.', r'Rút gọn $4R^2$ ở hai vế. Bạn được hệ thức nào giữa ba cạnh?', r'So với định lí Pythagore: cạnh nào đóng vai cạnh huyền?'], {
 'B': (r'Hệ thức thu được là $a^2+b^2=c^2$, nên $c$ là cạnh huyền. Góc vuông đối diện $c$, không đối diện $a$.', None),
 'C': (r'Hệ thức $a^2+b^2=c^2$ không buộc hai cạnh nào bằng nhau. Tam giác có ba cạnh $3$, $4$, $5$ là một ví dụ.', None),
 'D': (r'Tam giác đều có ba sin bằng nhau, khi đó vế trái gấp đôi vế phải. Giả thiết không thoả mãn.', None)})
H[145] = ('C', [r'Định lí sin cho $\sin A=\dfrac{a}{2R}$ và $\sin B=\dfrac{b}{2R}$. Giả thiết trở thành $a=2b\cos C$.', r'Thay $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$ theo định lí côsin.', r'Nhân hai vế với $a$ rồi rút gọn $a^2$. Hai cạnh nào bằng nhau?'], {
 'A': (r'Nếu $C=90^\circ$ thì $\cos C=0$, kéo theo $\sin A=0$. Điều này không xảy ra trong tam giác.', None),
 'B': (r'Thử $A=90^\circ$, $B=30^\circ$ và $C=60^\circ$: vế trái bằng $1$, còn vế phải chỉ bằng $\dfrac12$.', None),
 'D': (r'Tam giác đều thoả mãn, nhưng giả thiết chưa đủ để kết luận đều. Tam giác vuông cân tại $A$ cũng thoả mãn.', None)})
H[146] = ('D', [r'$A+B$ bù với $C$, nên $\tan C=-\tan(A+B)$.', r'Từ $\tan C$, tìm $\sin C$. Góc $C$ nằm trong tam giác nên $\sin C>0$.', r'Cạnh $AB$ đối diện góc $C$. Dùng $\dfrac{AB}{\sin C}=2R$.'], {
 'A': (r'Đường kính không thể ngắn hơn một dây cung, nên $R$ phải từ $5$ trở lên. Kết quả này chỉ khoảng $1{,}8$.', None),
 'B': (r'Bạn đã lấy $AB$ nhân với $\dfrac13$. Trong định lí sin, cạnh $AB$ được chia cho $\sin C$.', '10/3'),
 'C': (r'Đây là $2\sin C$. Bạn còn phải lấy $AB$ chia cho giá trị này.', '2/sqrt(10)')})
H[147] = ('A', [r'$A+B$ bù với $C$, nên $\cot C=-\cot(A+B)$.', r'Dùng $1+\cot^2C=\dfrac{1}{\sin^2C}$ để tìm $\sin C$.', r'Cạnh $AB$ đối diện góc $C$. Dùng $\dfrac{AB}{\sin C}=2R$.'], {
 'B': (r'Bạn đã nhân $\dfrac{AB}{2}$ với $\sin C$. Định lí sin cần chia cho $\sin C$.', '6*3/sqrt(10)'),
 'C': (r'Bạn tính lại $\sin C$: từ $\cot C=-\dfrac13$ ta có $\dfrac{1}{\sin^2C}=1+\dfrac19=\dfrac{10}{9}$.', None),
 'D': (r'Đường kính không thể ngắn hơn dây $AB=12$, nên $R$ phải từ $6$ trở lên. $3\sqrt2$ chỉ khoảng $4{,}2$.', None)})
H[148] = ('C', [r'Tìm góc $A$ trước. Cạnh $BC$ đối diện góc này.', r'$AB$ đối diện góc $C$, nên $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}$.', r'Bấm máy $\dfrac{5\sin40^\circ}{\sin20^\circ}$ ở chế độ độ, rồi làm tròn đến hàng đơn vị.'], {
 'A': (r'Bạn kiểm tra lại góc $A=180^\circ-120^\circ-40^\circ=20^\circ$ và chế độ độ trên máy tính.', None),
 'B': (r'Phép chia $\dfrac{5\sin40^\circ}{\sin20^\circ}$ cho kết quả khoảng $9{,}4$. Bạn bấm lại từng giá trị sin xem.', None),
 'D': (r'Kết quả gần đúng là $9{,}397$. Chữ số hàng phần mười là $3$ nên ta làm tròn xuống.', None)})
H[149] = ('B', [r'Công thức nào nối một cạnh với góc đối diện và bán kính $R$?', r'Viết $\dfrac{a}{\sin A}=2R$ rồi rút $a$.', r'Thử với góc $A$ vuông: khi đó $a$ là đường kính của đường tròn ngoại tiếp.'], {
 'A': (r'Với $A=90^\circ$, công thức này cho $a=0$. Định lí sin dùng $\sin A$ chứ không dùng $\cos A$.', None),
 'C': (r'Với $A=90^\circ$ thì $\tan A$ không xác định, trong khi $a$ vẫn bằng $2R$. Định lí sin dùng $\sin A$.', None),
 'D': (r'Công thức này thiếu hệ số $2$. Định lí sin cho $\dfrac{a}{\sin A}=2R$ chứ không phải $R$.', None)})
H[150] = ('B', [r'Vế trái là $a^2$. Góc nào đối diện cạnh $a$?', r'Góc đối diện ấy chính là góc xuất hiện trong số hạng cuối.', r'Còn dấu trước số hạng cuối: khi góc đó nhọn, $a^2$ nhỏ hơn hay lớn hơn $b^2+c^2$?'], {
 'A': (r'Trước $2bc\cos A$ phải là dấu trừ. Nếu là dấu cộng thì góc $A$ càng nhỏ, cạnh $a$ lại càng dài.', None),
 'C': (r'Góc trong công thức phải đối diện cạnh $a$. Góc $C$ đối diện cạnh $c$.', None),
 'D': (r'Góc trong công thức phải đối diện cạnh $a$. Góc $B$ đối diện cạnh $b$.', None)})
H[151] = ('A', [r'Góc $A$ nằm giữa hai cạnh $b$ và $c$ đã biết.', r'Dùng $a^2=b^2+c^2-2bc\cos A$.', r'Thay số để có $a^2$, rồi tách thừa số chính phương ra khỏi dấu căn.'], {
 'B': (r'$(3\sqrt{12})^2=108$, lớn hơn $6^2+8^2=100$. Góc $A$ nhọn nên $a^2$ phải nhỏ hơn $100$.', None),
 'C': (r'Bạn đã cộng $2bc\cos A$ thay vì trừ.', 'sqrt(36+64+48)'),
 'D': (r'Bạn tính lại số hạng cuối: $2\cdot6\cdot8\cdot\cos60^\circ=48$, rồi lấy $100$ trừ đi.', None)})
H[152] = ('A', [r'Cạnh cần tìm là $b$, đối diện với góc $B$ đã biết.', r'Dùng $b^2=a^2+c^2-2ac\cos B$.', r'Thay số để có $b^2$, rồi nhớ lấy căn bậc hai.'], {
 'B': (r'Có hai chỗ cần sửa: phải trừ $2ac\cos B$ chứ không cộng, và còn bước lấy căn.', '64+25+40'),
 'C': (r'Đây là $b^2$. Bạn còn bước lấy căn bậc hai.', '64+25-40'),
 'D': (r'Bạn đã cộng $2ac\cos B$ thay vì trừ.', 'sqrt(64+25+40)')})
H[153] = ('B', [r'Hai cạnh $a$ và $b$ không đổi. Viết diện tích theo $a$, $b$ và góc $C$.', r'$S=\dfrac12ab\sin C$ lớn nhất khi $\sin C$ lớn nhất.', r'Từ $0^\circ$ đến $180^\circ$, sin lớn nhất bằng bao nhiêu và đạt tại góc nào?'], {
 'A': (r'$\sin60^\circ=\dfrac{\sqrt3}{2}$ vẫn nhỏ hơn $1$, nên diện tích chưa lớn nhất.', None),
 'C': (r'$\sin150^\circ$ chỉ bằng $\dfrac12$. Góc càng tù thì tam giác càng dẹt.', None),
 'D': (r'$\sin120^\circ=\dfrac{\sqrt3}{2}$ vẫn nhỏ hơn $1$, nên diện tích chưa lớn nhất.', None)})
H[154] = ('C', [r'Từ diện tích và hai cạnh, bạn tìm được $\sin A$.', r'Dùng $\sin^2A+\cos^2A=1$ để tìm $\cos A$. Vì $A$ nhọn nên $\cos A>0$.', r'Áp dụng định lí côsin cho cạnh $BC$.'], {
 'A': (r'Bạn tính lại: $\sin A=\dfrac{2\cdot12}{5\cdot8}=\dfrac35$ nên $\cos A=\dfrac45$. Khi đó $BC^2=89-64$.', None),
 'B': (r'$BC=4$ ứng với $BC^2=16$. Trong khi đó $5^2+8^2=89$ và $2\cdot5\cdot8\cdot\dfrac45=64$.', None),
 'D': (r'$(3\sqrt2)^2=18$ chưa khớp. Bạn kiểm tra lại $\cos A=\dfrac45$ và tích $2\cdot5\cdot8\cdot\dfrac45=64$.', None)})
H[155] = ('B', [r'Đường chéo $BD$ chia hình thoi thành hai tam giác bằng nhau.', r'Diện tích tam giác $ABD$ là $\dfrac12\cdot AB\cdot AD\cdot\sin\widehat{BAD}$.', r'Thay $AB=AD=a$ cùng giá trị $\sin30^\circ$, rồi nhân đôi.'], {
 'A': (r'Đây mới là diện tích tam giác $ABD$. Hình thoi gồm hai tam giác như thế.', '0.5*S(30)'),
 'C': (r'Bạn đã dùng $\cos30^\circ$. Công thức diện tích cần $\sin30^\circ$.', 'C(30)'),
 'D': (r'$a^2$ là diện tích hình vuông cạnh $a$. Bạn còn phải nhân với $\sin30^\circ$.', '1')})
H[156] = ('A', [r'Góc $C$ nằm giữa hai cạnh $BC$ và $AC$ đã biết.', r'Dùng $AB^2=AC^2+BC^2-2\cdot AC\cdot BC\cdot\cos C$.', r'$\cos150^\circ=-\dfrac{\sqrt3}{2}$, nên số hạng cuối trở thành cộng.'], {
 'B': (r'Góc $C$ tù nên $AB$ phải là cạnh dài nhất. $\sqrt3$ còn ngắn hơn cạnh $AC=2$.', None),
 'C': (r'$AB$ phải nhỏ hơn tổng hai cạnh kia, tức nhỏ hơn $2+\sqrt3$. Vậy $10$ không thể đúng.', None),
 'D': (r'Kết quả này có khi lấy $\cos150^\circ=\dfrac{\sqrt3}{2}$. Côsin của góc tù phải âm.', 'sqrt(4+3-6)')})
H[157] = ('A', [r'Biết ba cạnh thì công thức Heron là đường ngắn nhất.', r'Tính nửa chu vi $p$ trước.', r'Thay vào $\sqrt{p(p-AB)(p-BC)(p-CA)}$. Bạn cứ để kết quả dưới dấu căn.'], {
 'B': (r'Bạn tính lại từng thừa số với $p=7$: ba hiệu lần lượt là $4$, $2$ và $1$.', None),
 'C': (r'Diện tích bằng $\sqrt{7\cdot4\cdot2\cdot1}$, lớn hơn $7$ một chút. Kết quả $6$ còn thấp.', None),
 'D': (r'$8^2=64$, còn $7\cdot4\cdot2\cdot1$ chỉ bằng $56$. Diện tích phải nhỏ hơn $8$ một chút.', None)})
H[158] = ('B', [r'Góc $B$ nằm giữa hai cạnh $a$ và $c$ đã biết.', r'Dùng $S=\dfrac12ac\sin B$.', r'Hai góc bù nhau có sin bằng nhau, nên $\sin150^\circ=\sin30^\circ$.'], {
 'A': (r'Bạn đã dùng độ lớn của $\cos150^\circ$. Công thức diện tích cần $\sin150^\circ$.', '0.5*4*5*abs(C(150))'),
 'C': (q12, '4*5*S(150)'),
 'D': (r'Có hai chỗ cần sửa: thêm hệ số $\dfrac12$ và dùng $\sin150^\circ$ thay cho côsin.', '4*5*abs(C(150))')})
H[159] = ('A', [r'Có hệ thức nối trung tuyến với ba cạnh: $m_a^2=\dfrac{b^2+c^2}{2}-\dfrac{a^2}{4}$.', r'Viết ba hệ thức cho ba trung tuyến. Coi $a^2$, $b^2$, $c^2$ là ba ẩn.', r'Cách khác: tam giác có ba cạnh bằng ba trung tuyến có diện tích bằng $\dfrac34S$. Ở đây $9$, $12$, $15$ là bộ ba Pythagore.'], {
 'B': (r'Kết quả này gấp đôi diện tích cần tìm. Bạn kiểm tra lại hệ số $\dfrac12$ trong công thức diện tích.', '2*(4/3)*54'),
 'C': (r'Đây là diện tích tam giác có ba cạnh bằng ba trung tuyến. Diện tích cần tìm gấp $\dfrac43$ lần số này.', '0.5*9*12'),
 'D': (r'Đây là tích hai trung tuyến $9\cdot12$, chưa phải diện tích tam giác $ABC$.', '9*12')})
H[160] = ('B', [r'Góc $A$ nằm giữa hai cạnh $AB$ và $AC$ đã biết.', r'Dùng $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$.', r'$\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$. Nhớ $a\cdot a=a^2$.'], {
 'A': (r'Đây mới là tích hai cạnh. Bạn còn phải nhân với $\dfrac12\sin120^\circ$.', '2*4'),
 'C': (r'Kết quả này bằng một nửa diện tích cần tìm. Có thể bạn đã nhân với $\dfrac12$ hai lần.', '0.5*0.5*8*S(120)'),
 'D': (r'Bạn quên nhân với $\sin120^\circ$.', '0.5*2*4')})
H[161] = ('C', [r'Công thức nào nối diện tích với bán kính đường tròn nội tiếp?', r'$S=pr$, trong đó $p$ là nửa chu vi.', r'Đề cho cả chu vi. Bạn cần chia đôi trước khi nhân với $r$.'], {
 'A': (r'Bạn đã nhân cả chu vi với $r$. Công thức dùng nửa chu vi.', '12*1'),
 'B': (r'Bạn đã chia đôi hai lần. Chỉ cần lấy nửa chu vi nhân với $r$.', '12/4'),
 'D': (r'Bạn đã nhân đôi chu vi. Công thức cần nửa chu vi.', '12*2')})
H[162] = ('A', [r'So $3^2+4^2$ với $5^2$. Tam giác này có gì đặc biệt?', r'Tính diện tích $S$ và nửa chu vi $p$.', r'Dùng $r=\dfrac{S}{p}$.'], {
 'B': (r'Bạn tính lại hai đại lượng: nửa chu vi $p=\dfrac{3+4+5}{2}$ và diện tích $S=\dfrac{3\cdot4}{2}$.', None),
 'C': (r'Đây là tỉ số $\dfrac{AC}{BC}$, tức $\sin B$. Bán kính cần tìm là $\dfrac{S}{p}$.', '4/5'),
 'D': (r'Đây là tỉ số $\dfrac{AB}{AC}$, tức $\tan C$. Bán kính cần tìm là $\dfrac{S}{p}$.', '3/4')})
H[163] = ('D', [r'Tam giác vuông tại $A$, nên diện tích tính được theo hai cách.', r'Từ hai cách ấy suy ra $AB\cdot AC=AH\cdot BC$.', r'Tính $BC$ bằng định lí Pythagore, rồi khử căn ở mẫu.'], {
 'A': (r'Bạn xem lại phép nhân $6\sqrt2\cdot3\sqrt3$. Hệ số là $6\cdot3=18$, không phải $6:3=2$.', '2*sqrt(6)/(3*sqrt(11))'),
 'B': (r'Kết quả này bằng một nửa đường cao. $AH\cdot BC$ bằng đúng $AB\cdot AC$, không cần chia đôi nữa.', '9*sqrt(6)/(3*sqrt(11))'),
 'C': (r'Bạn xem lại hệ số khi rút gọn $\dfrac{18\sqrt6}{3\sqrt{11}}$. Phần hệ số là $18:3$.', None)})
H[164] = ('A', [r'Tính diện tích $S$ bằng công thức Heron trước.', r'Công thức $S=\dfrac{abc}{4R}$ nối diện tích với bán kính đường tròn ngoại tiếp.', r'Rút $R=\dfrac{abc}{4S}$ rồi thay số. Cuối cùng trục căn thức ở mẫu.'], {
 'B': (r'Bạn quên số $4$ ở mẫu của $R=\dfrac{abc}{4S}$.', '90/(2*sqrt(14))'),
 'C': (r'Bạn đã đảo ngược phân số. Bán kính là $\dfrac{abc}{4S}$, không phải $\dfrac{4S}{abc}$.', '4*2*sqrt(14)/90'),
 'D': (r'Bạn đã chia cho $2S$. Mẫu đúng là $4S$.', '90/(2*2*sqrt(14))')})
H[165] = ('B', [r'Biết ba cạnh thì tính được diện tích $S$.', r'Dùng công thức Heron với nửa chu vi $p=7$.', r'Từ $S=\dfrac12bc\sin A$ suy ra $\sin A=\dfrac{2S}{bc}$.'], {
 'A': (r'Bạn quên nhân đôi. Từ $S=\dfrac12bc\sin A$ ta có $\sin A=\dfrac{2S}{bc}$.', '2*sqrt(14)/15'),
 'C': (r'Bạn tính lại diện tích: $S=\sqrt{7\cdot1\cdot2\cdot4}=2\sqrt{14}$, rồi mới thay vào $\dfrac{2S}{bc}$.', None),
 'D': (r'Bạn đã đảo ngược phân số. Giá trị này còn lớn hơn $1$ nên không thể là sin của một góc.', '15/(4*sqrt(14))')})
near166 = r'Sai lệch nhỏ như thế thường do làm tròn sớm. Giữ đủ chữ số trên máy thì $CH\approx28{,}29$.'
H[166] = ('C', [r'$CH$ là đường cao ứng với cạnh $AB$. Muốn có $CH$, bạn cần diện tích và độ dài $AB$.', r'Diện tích là $\dfrac12\cdot AC\cdot BC\cdot\sin C$. Cạnh $AB$ tìm bằng định lí côsin.', r'$CH=\dfrac{2S}{AB}$. Giữ nguyên kết quả trên máy, chỉ làm tròn ở bước cuối.'], {'A': (near166, None), 'B': (near166, None), 'D': (near166, None)})
near167 = r'Sai lệch nhỏ như thế thường do làm tròn sớm. Giữ đủ chữ số trên máy thì $r\approx13{,}45$, gần $13{,}4$ nhất trong bốn phương án.'
H[167] = ('D', [r'Tìm góc $A$ trước, rồi dùng định lí sin để có $b$ và $c$.', r'Tính diện tích $S=\dfrac12ab\sin C$ và nửa chu vi $p$.', r'$r=\dfrac{S}{p}$. Giữ nguyên kết quả trên máy, chỉ làm tròn ở bước cuối.'], {'A': (near167, None), 'B': (near167, None), 'C': (near167, None)})
H[168] = ('B', [r'Tam giác đều có ba cạnh bằng nhau. Viết cạnh $a$ theo $R$ và $\sin A$.', r'Dùng $S=\dfrac{abc}{4R}$ với $a=b=c$.', r'Thay $a=2R\sin A$ vào $\dfrac{a^3}{4R}$ rồi rút gọn.'], {
 'A': (r'Định lí sin cho $a=2R\sin A$. Bạn đã dùng côsin thay cho sin.', None),
 'C': (r'Bạn tính lại hệ số: $(2R)^3=8R^3$, chia cho $4R$ còn $2R^2$.', None),
 'D': (r'Diện tích phải tỉ lệ với $R^2$. Có thể bạn quên chia cho $R$ ở mẫu.', None)})
H[169] = ('A', [r'Gọi $p$ là nửa chu vi. Công thức nào nối $S$, $p$ và $r$?', r'Từ $S=pr$ rút ra $r$.', r'Thay $S$ bằng công thức Heron.'], {
 'B': (r'Mẫu phải là nửa chu vi $p$, không phải cả chu vi $a+b+c$.', None),
 'C': (r'Công thức Heron có cả thừa số $p$ dưới dấu căn.', None),
 'D': (r'Bạn thừa hệ số $2$. Bán kính nội tiếp là $\dfrac{S}{p}$.', None)})
H[170] = ('A', [r'Góc bé nhất đối diện cạnh nào?', r'Tính côsin của góc đó từ ba cạnh.', r'Có côsin rồi, dùng $\sin^2x+\cos^2x=1$. Góc trong tam giác có sin dương.'], {
 'B': (r'Đây là côsin của góc bé nhất. Đề hỏi sin của góc đó.', '(9+16-4)/24'),
 'C': (r'Sin bằng $\dfrac12$ ứng với góc $30^\circ$. Góc ở đây có côsin bằng $\dfrac78$ nên không phải góc đặc biệt.', None),
 'D': (r'Bạn tính lại phép trừ $1-\dfrac{49}{64}$. Tử số là $64-49$.', None)})
H[171] = ('B', [r'Tính cạnh $a$ theo $b$ và $c$ bằng định lí côsin.', r'Viết diện tích theo hai cách: $\dfrac12bc\sin A$ và $\dfrac12a\cdot h_a$.', r'Suy ra $h_a=\dfrac{bc\sin A}{a}$, rồi thay $a$ và $\sin60^\circ$.'], {
 'A': (r'Dấu trước $bc$ dưới căn phải là dấu trừ, vì $\cos60^\circ$ dương.', None),
 'C': (r'Bạn đã lấy $\sin60^\circ=\dfrac12$. Đúng ra $\sin60^\circ=\dfrac{\sqrt3}{2}$.', None),
 'D': (r'Bạn quên nhân với $\sin60^\circ$ ở tử.', None)})
H[172] = ('C', [r'Biết ba cạnh thì dùng công thức Heron.', r'Tính nửa chu vi $p$ trước.', r'Bấm máy $\sqrt{p(p-20)(p-28)(p-32)}$ rồi làm tròn đến hàng phần mười.'], {
 'A': (r'Với $p=40$, công thức Heron cho $\sqrt{40\cdot20\cdot12\cdot8}$. Bạn bấm lại căn này xem.', None),
 'B': (r'Đây là $\dfrac12\cdot20\cdot32$. Cách tính này chỉ đúng khi hai cạnh đó vuông góc.', '0.5*20*32'),
 'D': (r'Đây là $\dfrac12\cdot20\cdot28$. Cách tính này chỉ đúng khi hai cạnh đó vuông góc.', '0.5*20*28')})
am = r'Bạn thử lại với $\cos B=\dfrac{11}{16}$: khi đó $AM^2=36+16-33$.'
H[173] = ('D', [r'Góc $B$ dùng chung cho hai tam giác $ABC$ và $ABM$.', r'Tính $\cos B$ từ ba cạnh của tam giác $ABC$.', r'Áp dụng định lí côsin cho tam giác $ABM$, với $AB=6$ và $BM=4$.'], {'A': (am, None), 'B': (am, None), 'C': (am, None)})
H[174] = ('A', [r'Góc $A$ nằm giữa hai cạnh $b$ và $c$ đã biết.', r'Dùng $a^2=b^2+c^2-2bc\cos A$ với $\cos A$ cho sẵn.', r'Thay số để có $a^2$, rồi tách thừa số chính phương ra khỏi dấu căn.'], {
 'B': (r'Bạn tính lại: $7^2+5^2=74$, còn $2\cdot7\cdot5\cdot\dfrac45=56$. Lấy hiệu rồi khai căn.', None),
 'C': (r'$a^2$ ở đây là một số nguyên, bằng $74-56$. Bạn khai căn số đó là được.', None),
 'D': (r'Nếu $a=6$ thì $a^2=36$. Trong khi đó $74-56$ nhỏ hơn nhiều.', None)})
H[175] = ('D', [r'$A+B$ bù với $C$, nên $\cos C=-\cos(A+B)$.', r'Góc $C$ nằm giữa $AC$ và $BC$. Bạn dùng định lí côsin cho cạnh $AB$.', r'$\cos C$ dương nên $AB^2$ nhỏ hơn $4^2+5^2$.'], {
 'A': (r'Bạn đã lấy $\cos C=-\dfrac18$. Hai góc bù nhau có côsin đối nhau, nên $\cos C=\dfrac18$.', 'sqrt(16+25+5)'),
 'B': (r'Cạnh thứ ba luôn nhỏ hơn tổng hai cạnh kia, tức nhỏ hơn $4+5=9$. Vậy $11$ không thể đúng.', None),
 'C': (r'$(5\sqrt2)^2=50$, lớn hơn $4^2+5^2=41$. Góc $C$ nhọn nên $AB^2$ phải nhỏ hơn $41$.', None)})
H[176] = ('B', [r'$\cot C$ dương nên góc $C$ nhọn. Từ $\cot C=2$ suy ra $\tan C$.', r'Dùng $\dfrac{1}{\cos^2C}=1+\tan^2C$ để tìm $\cos C$.', r'Áp dụng định lí côsin cho cạnh $AB$, với $\cos C=\dfrac{2}{\sqrt5}$.'], {
 'A': (r'$AB$ phải nhỏ hơn $AC+BC=3+\sqrt5$, tức khoảng $5{,}2$. Vậy $6$ không thể đúng.', None),
 'C': (r'Bạn tính lại số hạng cuối: $2\cdot3\cdot\sqrt5\cdot\dfrac{2}{\sqrt5}=12$. Sau đó lấy $14$ trừ đi rồi khai căn.', None),
 'D': (r'$2\sqrt{10}$ khoảng $6{,}3$, lớn hơn cả tổng hai cạnh kia. Trong tam giác điều đó không xảy ra.', None)})
H[177] = ('C', [r'Góc $B$ dùng chung cho hai tam giác $ABC$ và $ABM$.', r'Tính $\cos B$ từ ba cạnh của tam giác $ABC$.', r'Áp dụng định lí côsin cho tam giác $ABM$, với $AB=6$ và $BM=8$.'], {
 'A': (r'Đây là $AM^2$. Bạn còn bước lấy căn bậc hai.', '36+64-66'),
 'B': (r'Đây là một nửa của $AM^2$. Bạn cần lấy căn bậc hai, không phải chia đôi.', '(36+64-66)/2'),
 'D': (r'Bạn kiểm tra lại phép trừ: $AM^2=36+64-66$.', None)})
H[178] = ('A', [r'Vành đĩa chính là đường tròn ngoại tiếp tam giác $ABC$.', r'$AB$ đối diện góc $ACB$. Dùng $\dfrac{AB}{\sin C}=2R$.', r'Bấm máy $\dfrac{9{,}5}{2\sin60^\circ}$ rồi làm tròn.'], {
 'B': (r'Đường kính của đĩa là $\dfrac{9{,}5}{\sin60^\circ}$, chỉ khoảng $11$ cm. Bán kính không thể tới $18$ cm.', None),
 'C': (r'Đây là đường kính. Bạn còn một bước chia đôi.', 'round(9.5/S(60))'),
 'D': (r'Đây là độ dài dây $AB$. Bán kính chỉ bằng dây $AB$ khi góc $ACB$ bằng $30^\circ$ hoặc $150^\circ$.', '9.5')})
H[179] = ('A', [r'$AB$ thẳng đứng nên vuông góc với phương nằm ngang. Từ đó tìm góc $CAB$ và góc $ABC$ của tam giác $ABC$.', r'Góc $CAB$ bằng $60^\circ$, góc $ABC$ bằng $105^\circ30\'$. Dùng định lí sin để tính $AC$.', r'Chiều cao của núi là $AC\sin30^\circ$.'.replace("\\'", "'")], {
 'B': (r'Kết quả này gần với $AC\cos30^\circ$, tức khoảng cách theo phương ngang. Chiều cao là $AC\sin30^\circ$.', None),
 'C': (r'Bạn kiểm tra lại góc $C$, bằng $14^\circ30\'$. Khi đó $AC\approx269$ m và chiều cao là một nửa số ấy.'.replace("\\'", "'"), None),
 'D': (r'Bạn kiểm tra lại góc $C$, bằng $14^\circ30\'$. Khi đó $AC\approx269$ m và chiều cao là một nửa số ấy.'.replace("\\'", "'"), None)})
H[179][1][1] = H[179][1][1].replace("\\'", "'")
H[180] = ('B', [r'Tìm $AC$ bằng định lí côsin, rồi cộng ba cạnh.', r'Diện tích là $\dfrac12\cdot AB\cdot BC\cdot\sin\widehat{ABC}$.', r'Nhớ phân biệt: tính $AC$ dùng $\cos60^\circ$, còn tính diện tích dùng $\sin60^\circ$.'], {
 'A': (r'Chu vi đã đúng. Ở phần diện tích, bạn đã lấy $\sin60^\circ=\dfrac12$, trong khi giá trị đúng là $\dfrac{\sqrt3}{2}$.', None),
 'C': (r'Diện tích đã đúng. Chu vi là tổng $2+3+\sqrt7$, không phải tích $5\cdot\sqrt7$.', None),
 'D': (r'$\sqrt{19}$ có khi cộng $2\cdot2\cdot3\cdot\cos60^\circ$ thay vì trừ. Phần diện tích cũng cần $\sin60^\circ=\dfrac{\sqrt3}{2}$.', None)})
H[181] = ('A', [r'Tam giác $ABE$ vuông tại $B$. Từ đó tính được $AE$ rồi $AF$.', r'Xét tam giác $ADF$: đã biết $AD$ và $AF$, bạn cần thêm côsin của góc $DAF$.', r'Vì $AD\parallel BC$ nên góc $DAE$ bằng góc $AEB$. Tính côsin góc này trong tam giác vuông $ABE$.'], {
 'B': (r'Đây là độ dài $AF$, bằng nửa $AE$. Đề hỏi $DF$.', 'sqrt(5)/4'),
 'C': (r'Đây là đường cao của tam giác đều cạnh $a$. Trong hình này không có tam giác đều nào.', 'sqrt(3)/2'),
 'D': (r'Đây là khoảng cách từ $F$ đến cạnh $DC$. Đoạn $DF$ là đường xiên nên dài hơn.', '3/4')})
H[182] = ('C', [r'Gọi $G$ là trọng tâm. Vì $BM\perp CN$ nên tam giác $GBC$ vuông tại $G$.', r'Thay $GB=\dfrac23BM$ và $GC=\dfrac23CN$ vào $GB^2+GC^2=BC^2$ để được $b^2+c^2=5a^2$.', r'Kết hợp với định lí côsin để tìm $bc$ và $b+c$, rồi dùng $r=\dfrac{S}{p}$.'], {
 'A': (r'Mẫu số đến từ nửa chu vi, là tổng của các số dương. Vì thế $\sqrt3$ phải mang dấu cộng.', None),
 'B': (r'Giá trị này xấp xỉ $12$, lớn hơn cả cạnh $BC=4$. Bán kính đường tròn nội tiếp không thể lớn như vậy.', None),
 'D': (r'Dấu dưới căn chưa đúng. Ta cần $(b+c)^2=b^2+c^2+2bc$ nên phải là dấu cộng.', None)})
H[183] = ('D', [r'Thành giếng là đường tròn ngoại tiếp tam giác $ABC$.', r'$BC$ đối diện góc $BAC$, nên $2R=\dfrac{BC}{\sin145^\circ}$.', r'Tính $R$ rồi thay vào $\pi R^2$. Chỉ làm tròn ở bước cuối.'], {
 'A': (r'Bán kính giếng khoảng $4{,}36$ m, nên $R^2$ đã khoảng $19$. Nhân với $\pi$ phải được gần $60$.', None),
 'B': (r'Bán kính giếng khoảng $4{,}36$ m. Bạn thử bình phương lại số này rồi nhân với $\pi$.', None),
 'C': (r'Bạn đã dùng đường kính thay cho bán kính, nên diện tích gấp bốn lần.', 'round(3.14*(5/S(145))**2,2)')})
H[184] = ('D', [r'Cạnh $AC$ đối diện góc nào?', r'Dùng $\dfrac{AC}{\sin B}=2R$.', r'Tính vế trái với $\sin60^\circ=\dfrac{\sqrt3}{2}$, rồi chia đôi.'], {
 'A': (r'Đường kính không thể ngắn hơn dây $AC=3$, nên $R$ phải từ $1{,}5$ trở lên. Kết quả này chỉ khoảng $0{,}58$.', None),
 'B': (r'Đây là đường kính $2R$. Bạn còn một bước chia đôi.', '3/S(60)'),
 'C': (r'Đây là độ dài cạnh $AC$. Bán kính chỉ bằng $AC$ khi góc $B$ bằng $30^\circ$ hoặc $150^\circ$.', '3')})
H[185] = ('A', [r'Đề có hai cạnh và hai góc đối diện. Định lí nào gồm đúng bốn đại lượng ấy?', r'Trong định lí sin, mỗi cạnh được chia cho sin của góc đối diện.', r'Kiểm tra từng vế: cạnh có ở tử không, và dưới mẫu có đúng là sin không?'], {
 'B': (r'Định lí này dùng sin của góc, không dùng côsin.', None),
 'C': (r'Vế phải bị đảo ngược. Cạnh $b$ phải ở tử, còn $\sin B$ ở mẫu.', None),
 'D': (r'Có hai chỗ cần sửa: dùng sin thay cho côsin, và cạnh $b$ phải ở tử.', None)})
H[226] = ('D', [r'Cạnh $BC$ đối diện góc nào?', r'Dùng $\dfrac{BC}{\sin A}=2R$.', r'Tính vế trái trước. Kết quả là đường kính, chưa phải bán kính.'], {
 'A': (r'Kết quả này có khi lấy $\sin30^\circ=\dfrac{\sqrt3}{2}$. Đúng ra $\sin30^\circ=\dfrac12$.', '3/(2*S(60))'),
 'B': (r'Đường kính không thể ngắn hơn dây $BC=3$, nên $R$ phải từ $1{,}5$ trở lên. Kết quả này chỉ khoảng $0{,}58$.', None),
 'C': (r'Đây là $\dfrac{BC}{\sin60^\circ}$. Góc $A$ bằng $30^\circ$, và bạn còn phải chia đôi để có bán kính.', '3/S(60)')})
