---
title: Đề luyện AP Statistics số 1
description: Đề luyện AP Statistics trọn vẹn theo cấu trúc 2027: 42 câu trắc nghiệm chấm ngay và 4 câu tự luận có bài làm mẫu.
minutes: 180
type: test
---

Làm trọn một đề trong điều kiện như thi thật là cách tập dượt tốt nhất. Bạn sẽ biết thời gian trôi đi đâu, dạng câu nào còn làm mình chậm, và cảm giác phải viết kết luận rõ ràng khi đã mệt là thế nào. Đề luyện này theo cấu trúc AP Statistics từ kì thi tháng 5/2027. Mọi câu hỏi đều do Lemonmath soạn; đây không phải câu hỏi AP thật, nhưng bao quát năm unit theo tỉ lệ gần với tỉ lệ chính thức.

Khi phân vân giữa hai lựa chọn, ghi lại từ khiến bạn do dự. Lúc chữa, xem từ đó nói về mẫu đã quan sát hay toàn bộ tổng thể.

## Cách làm đề

| | Section I | Section II |
|---|---|---|
| Số câu | 42 trắc nghiệm, mỗi câu 4 phương án | 4 tự luận, mỗi câu 10 điểm |
| Thời gian | 90 phút | 90 phút |
| Công cụ | máy tính đồ thị, bảng công thức | máy tính đồ thị, bảng công thức |

1. Làm từng phần với đồng hồ bấm giờ và không xem lời giải. Nộp Section I để xem điểm.
2. Câu 14–16 và 36–38 là các cụm câu dùng chung một dữ kiện, giống đề thật.
3. Viết đầy đủ bài tự luận, rồi so với bài làm mẫu từng điểm, dùng bài [Bốn câu tự luận và cách đạt điểm](lesson:apstats-frq-strategies).

## Section I: trắc nghiệm

:::quiz test
::mc TH
Thu nhập năm ở một thị trấn lệch phải mạnh. Số đo nào mô tả tốt nhất thu nhập điển hình?
A. Trung bình
B. Trung vị
C. Khoảng biến thiên
D. Độ lệch chuẩn
::key B
Trung vị bền vững trước vài thu nhập rất lớn vốn kéo trung bình lên.

::mc VD
Khoảng tứ phân vị của dữ liệu $4,\ 7,\ 8,\ 10,\ 11,\ 13,\ 30$ là
A. $26$
B. $9$
C. $5$
D. $6$
::key D
Trung vị là $10$; $Q_1=7$ (trung vị của $4,7,8$) và $Q_3=13$ (trung vị của $11,13,30$), nên $\text{IQR}=6$.

::mc VD
Một bộ dữ liệu có $Q_1=20$ và $Q_3=32$. Theo quy tắc $1{,}5\times\text{IQR}$, giá trị nào là ngoại lai?
A. $52$
B. $45$
C. $49$
D. $14$
::key A
$\text{IQR}=12$, nên hai ngưỡng là $20-18=2$ và $32+18=50$; chỉ có $52$ vượt ngưỡng.

::mc TH
Một bài kiểm tra có trung bình $80$ và độ lệch chuẩn $4$. Điểm z của điểm số $74$ là
A. $1{,}5$
B. $-6$
C. $-1{,}5$
D. $-0{,}67$
::key C
$z=\dfrac{74-80}{4}=-1{,}5$.

::mc TH
Hai lớp có cùng điểm trung bình $70$, nhưng lớp A có độ lệch chuẩn $5$ còn lớp B có độ lệch chuẩn $12$. Khẳng định nào đúng?
A. Điểm lớp B phân tán hơn lớp A.
B. Điểm lớp A cao hơn lớp B.
C. Lớp B có nhiều học sinh hơn.
D. Điểm lớp A phân tán hơn lớp B.
::key A
Độ lệch chuẩn đo độ phân tán; trung tâm của hai lớp như nhau.

::mc TH
Giá trị lớn nhất của một bộ dữ liệu là ngoại lai rất xa và bị loại bỏ. Trung bình và trung vị thay đổi thế nào?
A. Cả hai giảm cùng một lượng.
B. Trung vị giảm rõ rệt; trung bình thay đổi ít.
C. Không số nào thay đổi.
D. Trung bình giảm rõ rệt; trung vị thay đổi ít.
::key D
Trung bình bị kéo bởi giá trị cực đoan; trung vị thì bền vững.

::mc TH
Một trường chọn ngẫu nhiên $10$ trong $50$ lớp chủ nhiệm và khảo sát mọi học sinh trong các lớp đó. Đây là
A. mẫu ngẫu nhiên phân tầng
B. mẫu cụm
C. mẫu ngẫu nhiên đơn giản học sinh
D. mẫu hệ thống
::key B
Chọn ngẫu nhiên trọn một số nhóm và đo mọi cá thể trong đó.

::mc TH
Một chương trình phát thanh mời thính giả gọi điện cho biết họ có ủng hộ một loại thuế mới không. Độ chệch nào có khả năng nhất?
A. Chệch do không trả lời
B. Chệch do cách hỏi
C. Chệch do tự nguyện trả lời
D. Không chệch vì mẫu lớn
::key C
Thính giả tự chọn mình; người có ý kiến mạnh dễ gọi hơn.

::mc NB
Thiết kế nghiên cứu nào cho phép kết luận về quan hệ nhân quả?
A. Thí nghiệm so sánh có phân nhóm ngẫu nhiên
B. Nghiên cứu quan sát quy mô lớn
C. Khảo sát chọn mẫu
D. Tổng điều tra
::key A
Phân nhóm ngẫu nhiên các nghiệm thức làm các nhóm tương đương.

::mc TH
Trong thí nghiệm về phân bón, các thửa ruộng được gom theo loại đất rồi phân bón được phân ngẫu nhiên trong từng nhóm. Mục đích chính của việc gom nhóm là
A. tăng số nghiệm thức
B. mở rộng kết quả cho mọi nông trại
C. không cần phân nhóm ngẫu nhiên nữa
D. giảm biến động của biến phản hồi do loại đất
::key D
Lập khối theo loại đất loại bỏ ảnh hưởng của nó khỏi phép so sánh các nghiệm thức.

::mc TH
Câu nào là một câu hỏi khảo sát thống kê?
A. Hôm nay Minh mất bao nhiêu phút để đến trường?
B. Học sinh trường ta thường mất bao nhiêu phút để đến trường?
C. Đi học có mệt không?
D. Tiết học đầu tiên bắt đầu lúc mấy giờ?
::key B
Câu hỏi nói về một nhóm và được trả lời bằng dữ liệu có biến động.

::mc VD
Hai biến cố $A$ và $B$ độc lập với $P(A)=0{,}5$ và $P(B)=0{,}3$. Giá trị $P(A\text{ hoặc }B)$ là
A. $0{,}80$
B. $0{,}15$
C. $0{,}65$
D. $0{,}50$
::key C
$P(A\text{ và }B)=0{,}15$, nên $0{,}5+0{,}3-0{,}15=0{,}65$.

::mc VD
Trong $100$ người dưới $30$ tuổi có $40$ người thích trà; trong $200$ người từ $30$ tuổi trở lên có $80$ người thích trà. Chọn ngẫu nhiên một người trong $300$ người này thì người đó thích trà. Xác suất để người đó dưới $30$ tuổi là
A. $0{,}333$
B. $0{,}400$
C. $0{,}133$
D. $0{,}500$
::key A
Trong $120$ người thích trà có $40$ người dưới $30$ tuổi: $\dfrac{40}{120}\approx0{,}333$.

::mc TH
Câu 14–16 dùng chung dữ kiện sau. Một máy sản xuất linh kiện, $10\%$ trong số đó bị lỗi, độc lập với nhau. Gọi $X$ là số linh kiện lỗi trong một mẫu ngẫu nhiên $8$ linh kiện. Giá trị $P(X=0)$ là
A. $0{,}900$
B. $0{,}570$
C. $0{,}430$
D. $0{,}100$
::key C
$P(X=0)=(0{,}9)^8\approx0{,}430$.

::mc TH
Câu 14–16 dùng chung dữ kiện sau. Một máy sản xuất linh kiện, $10\%$ trong số đó bị lỗi, độc lập với nhau. Gọi $X$ là số linh kiện lỗi trong một mẫu ngẫu nhiên $8$ linh kiện. Kì vọng của $X$ là
A. $0{,}1$
B. $0{,}8$
C. $8$
D. $0{,}72$
::key B
$\mu_X=np=8(0{,}1)=0{,}8$. Giá trị $0{,}72$ là phương sai $np(1-p)$.

::mc VD
Câu 14–16 dùng chung dữ kiện sau. Một máy sản xuất linh kiện, $10\%$ trong số đó bị lỗi, độc lập với nhau. Gọi $X$ là số linh kiện lỗi trong một mẫu ngẫu nhiên $8$ linh kiện. Xác suất để có ít nhất một linh kiện lỗi là
A. $0{,}430$
B. $0{,}800$
C. $0{,}100$
D. $0{,}570$
::key D
$P(X\ge1)=1-P(X=0)\approx1-0{,}430=0{,}570$.

::mc TH
Một biến ngẫu nhiên nhận các giá trị $0,1,2,3$ với xác suất $0{,}1;\ 0{,}3;\ 0{,}4;\ 0{,}2$. Kì vọng của nó là
A. $1{,}7$
B. $1{,}5$
C. $2$
D. $0{,}25$
::key A
$0(0{,}1)+1(0{,}3)+2(0{,}4)+3(0{,}2)=1{,}7$.

::mc VD
Một biến có phân phối chuẩn với trung bình $50$ và độ lệch chuẩn $8$. Tỉ lệ giá trị nhỏ hơn $62$ là
A. $0{,}0668$
B. $0{,}9332$
C. $0{,}8413$
D. $0{,}9772$
::key B
$z=\dfrac{62-50}{8}=1{,}5$ và $P(Z<1{,}5)\approx0{,}9332$.

::mc TH
Một tổng thể có độ lệch chuẩn $20$. Độ lệch chuẩn của $\bar x$ với các mẫu ngẫu nhiên cỡ $100$ là
A. $20$
B. $0{,}2$
C. $2$
D. $5$
::key C
$\dfrac{20}{\sqrt{100}}=2$.

::mc VD
Trong một tổng thể, $p=0{,}04$. Cỡ mẫu nhỏ nhất trong các cỡ sau mà điều kiện số đếm đủ lớn cho $\hat p$ được thoả mãn là
A. $100$
B. $150$
C. $200$
D. $250$
::key D
Cần $np\ge10$: $250(0{,}04)=10$, còn $200(0{,}04)=8$.

::mc VD
Trong một mẫu ngẫu nhiên $400$ cử tri, $45\%$ ủng hộ một đề xuất. Khoảng nào là khoảng tin cậy $95\%$ cho tỉ lệ toàn bộ cử tri ủng hộ?
A. $0{,}45\pm0{,}025$
B. $0{,}45\pm0{,}098$
C. $0{,}45\pm0{,}049$
D. $0{,}45\pm0{,}041$
::key C
$1{,}96\sqrt{\dfrac{0{,}45(0{,}55)}{400}}\approx1{,}96(0{,}0249)\approx0{,}049$. Giá trị $0{,}025$ thiếu $z^*$, còn $0{,}041$ dùng $z^*=1{,}645$.

::mc TH
"Độ tin cậy $95\%$" của một khoảng tin cậy nghĩa là gì?
A. Khoảng $95\%$ số khoảng lập theo cách này từ nhiều mẫu chứa tham số thật.
B. Xác suất để thống kê mẫu nằm trong khoảng là $95\%$.
C. $95\%$ dữ liệu nằm trong khoảng.
D. Tham số thay đổi $5\%$ số lần.
::key A
Độ tin cậy mô tả tỉ lệ thành công trong dài hạn của phương pháp.

::mc TH
Một công ty khẳng định hơn $30\%$ khách hàng của họ dưới $25$ tuổi. Cặp giả thuyết nào kiểm định lời khẳng định đó?
A. $H_0:p>0{,}3$, $H_a:p=0{,}3$
B. $H_0:p=0{,}3$, $H_a:p>0{,}3$
C. $H_0:\hat p=0{,}3$, $H_a:\hat p>0{,}3$
D. $H_0:p=0{,}3$, $H_a:p\ne0{,}3$
::key B
Lời khẳng định cần bằng chứng đặt ở $H_a$, và giả thuyết nói về $p$.

::mc TH
Trong kiểm định $H_0:p=0{,}5$ với $n=100$, tỉ lệ mẫu là $0{,}55$. Thống kê kiểm định là
A. $z=0{,}10$
B. $z=2{,}00$
C. $z=0{,}05$
D. $z=1{,}00$
::key D
$z=\dfrac{0{,}55-0{,}5}{\sqrt{0{,}5(0{,}5)/100}}=\dfrac{0{,}05}{0{,}05}=1{,}00$.

::mc TH
Một kiểm định cho giá trị P bằng $0{,}08$ với $\alpha=0{,}05$. Kết luận đúng là
A. không bác bỏ $H_0$; không có bằng chứng thuyết phục cho $H_a$
B. bác bỏ $H_0$; có bằng chứng thuyết phục cho $H_a$
C. chấp nhận $H_0$; nó được chứng minh là đúng
D. bác bỏ $H_a$; $H_0$ đúng
::key A
$0{,}08>0{,}05$ nên ta không bác bỏ $H_0$; điều này không chứng minh $H_0$ đúng.

::mc TH
Một nhà máy kiểm định $H_0$: tỉ lệ lỗi là $2\%$, với $H_a$: tỉ lệ lỗi cao hơn $2\%$. Đâu là sai lầm loại II?
A. Kết luận tỉ lệ cao hơn trong khi thực tế là $2\%$
B. Kết luận tỉ lệ là $2\%$ trong khi thực tế là $2\%$
C. Kết luận không có bằng chứng thuyết phục về tỉ lệ cao hơn trong khi tỉ lệ thật sự cao hơn
D. Kết luận tỉ lệ cao hơn trong khi thực tế cao hơn
::key C
Sai lầm loại II là không bác bỏ một $H_0$ sai.

::mc VD
Cỡ mẫu nhỏ nhất để khoảng tin cậy $95\%$ cho $p$ có sai số biên không quá $0{,}05$, khi chưa có ước lượng trước, là
A. $384$
B. $385$
C. $20$
D. $196$
::key B
$n\ge\left(\dfrac{1{,}96}{0{,}05}\right)^2(0{,}25)=384{,}16$; làm tròn lên thành $385$.

::mc TH
Một khoảng tin cậy $95\%$ cho $p_1-p_2$ là $(-0{,}03;\ 0{,}08)$. Kết luận nào đúng?
A. $p_1$ lớn hơn $p_2$.
B. $p_1$ nhỏ hơn $p_2$.
C. Hai tỉ lệ bằng nhau.
D. Không có bằng chứng thuyết phục rằng hai tỉ lệ khác nhau.
::key D
Khoảng chứa $0$ nên "không khác biệt" là hợp lí; điều này không chứng minh hai tỉ lệ bằng nhau.

::mc TH
Dùng phương pháp $t$ ghép cặp với $12$ cặp. Số bậc tự do là
A. $11$
B. $12$
C. $22$
D. $24$
::key A
Dữ liệu ghép cặp được phân tích như một mẫu $12$ hiệu: df $=11$.

::mc TH
Vì sao khoảng tin cậy $t$ cho trung bình rộng hơn khoảng $z$ có cùng sai số chuẩn?
A. Trung bình mẫu bị chệch.
B. Phân phối $t$ bị lệch.
C. Ước lượng $\sigma$ bằng $s$ làm tăng độ bất định, nên $t^*>z^*$.
D. Cỡ mẫu luôn nhỏ hơn.
::key C
Phân phối $t$ có đuôi dày hơn phân phối chuẩn.

::mc TH
Nghiên cứu nào nên phân tích bằng phương pháp $t$ ghép cặp?
A. So sánh thời gian của $20$ vận động viên đi giày cũ với $20$ người khác đi giày mới.
B. Mỗi người trong $20$ vận động viên được bấm giờ khi đi giày cũ và khi đi giày mới.
C. So sánh tỉ lệ vận động viên về đích ở hai câu lạc bộ.
D. Ghi lại chiều cao của $50$ vận động viên.
::key B
Cùng các vận động viên được đo hai lần.

::mc VD
Một mẫu ngẫu nhiên $36$ giá trị có $\bar x=40$ và $s=9$. Với $t^*\approx2{,}030$, khoảng tin cậy $95\%$ cho $\mu$ là
A. $(39{,}49;\ 40{,}51)$
B. $(21{,}73;\ 58{,}27)$
C. $(38{,}50;\ 41{,}50)$
D. $(36{,}95;\ 43{,}05)$
::key D
Sai số chuẩn là $\dfrac{9}{6}=1{,}5$, nên $40\pm2{,}030(1{,}5)=40\pm3{,}045$.

::mc TH
Trong kiểm định $H_0:\mu=100$, một mẫu $25$ giá trị có $\bar x=103$ và $s=10$. Thống kê kiểm định là
A. $t=1{,}5$
B. $t=0{,}3$
C. $t=7{,}5$
D. $t=3{,}0$
::key A
$t=\dfrac{103-100}{10/\sqrt{25}}=\dfrac{3}{2}=1{,}5$.

::mc TH
Một mẫu ngẫu nhiên $15$ thời gian đi làm lệch phải mạnh với hai giá trị ngoại lai. Khoảng tin cậy $t$ một mẫu có phù hợp không?
A. Có, vì mẫu ngẫu nhiên.
B. Có, vì $15<30$.
C. Không, vì mẫu nhỏ và lệch mạnh, có ngoại lai.
D. Không, vì khoảng $t$ cần $n\ge100$.
::key C
Với $n<30$, điều kiện chuẩn / mẫu lớn đòi hỏi không lệch mạnh, không có ngoại lai.

::mc TH
Các nhà nghiên cứu so sánh thời gian ngủ trung bình của một mẫu ngẫu nhiên $40$ bạn nam và một mẫu ngẫu nhiên độc lập $40$ bạn nữ. Phương pháp phù hợp là
A. phương pháp $t$ hai mẫu
B. phương pháp $t$ ghép cặp
C. kiểm định $z$ một tỉ lệ
D. kiểm định $z$ hai tỉ lệ
::key A
Hai mẫu độc lập và một biến định lượng.

::mc TH
Câu 36–38 dùng chung dữ kiện sau. Với một nhóm học sinh, đường bình phương nhỏ nhất liên hệ thời gian luyện tập mỗi tuần $x$ (giờ) với điểm bài kiểm tra ngắn $y$ (điểm) là $\hat y=3{,}2+0{,}85x$, với $r=0{,}78$. Cách diễn giải đúng của $0{,}85$ là
A. Điểm của mỗi học sinh tăng đúng $0{,}85$ điểm mỗi giờ.
B. $85\%$ sự biến động của điểm được giải thích bởi việc luyện tập.
C. Học sinh không luyện tập được dự đoán đạt $0{,}85$ điểm.
D. Mỗi giờ luyện tập thêm, điểm dự đoán tăng $0{,}85$ điểm.
::key D
Hệ số góc cho mức thay đổi của giá trị dự đoán khi $x$ tăng một đơn vị.

::mc VD
Câu 36–38 dùng chung dữ kiện sau. Với một nhóm học sinh, đường bình phương nhỏ nhất liên hệ thời gian luyện tập mỗi tuần $x$ (giờ) với điểm bài kiểm tra ngắn $y$ (điểm) là $\hat y=3{,}2+0{,}85x$, với $r=0{,}78$. Một học sinh luyện tập $20$ giờ đạt $22$ điểm. Phần dư là
A. $-1{,}8$
B. $1{,}8$
C. $20{,}2$
D. $2{,}2$
::key B
$\hat y=3{,}2+0{,}85(20)=20{,}2$, nên phần dư là $22-20{,}2=1{,}8$.

::mc TH
Câu 36–38 dùng chung dữ kiện sau. Với một nhóm học sinh, đường bình phương nhỏ nhất liên hệ thời gian luyện tập mỗi tuần $x$ (giờ) với điểm bài kiểm tra ngắn $y$ (điểm) là $\hat y=3{,}2+0{,}85x$, với $r=0{,}78$. Khoảng bao nhiêu phần trăm sự biến động của điểm được giải thích bởi mô hình tuyến tính theo thời gian luyện tập?
A. $78\%$
B. $85\%$
C. $61\%$
D. $39\%$
::key C
$r^2=0{,}78^2\approx0{,}608$.

::mc VD
Một bộ dữ liệu có $\bar x=10$, $s_x=2$, $\bar y=50$, $s_y=8$ và $r=0{,}5$. Đường bình phương nhỏ nhất là
A. $\hat y=50+2x$
B. $\hat y=30+2x$
C. $\hat y=45+0{,}5x$
D. $\hat y=10+4x$
::key B
$b=0{,}5\cdot\dfrac82=2$ và $a=50-2(10)=30$.

::mc TH
Chiều cao được đổi từ xăng-ti-mét sang inch. Hệ số tương quan giữa chiều cao và cân nặng thay đổi thế nào?
A. Bị chia cho $2{,}54$.
B. Bị nhân với $2{,}54$.
C. Trở thành số âm.
D. Không thay đổi.
::key D
Hệ số tương quan không có đơn vị và không bị ảnh hưởng khi đổi đơn vị.

::mc NB
Một đường thẳng liên hệ tuổi với chiều cao được lập từ trẻ $3$ đến $12$ tuổi. Dùng nó để dự đoán chiều cao của người $30$ tuổi là một ví dụ về
A. phần dư
B. biến ẩn
C. ngoại suy
D. cặp ghép
::key C
$x=30$ nằm xa ngoài khoảng dữ liệu.

::mc TH
Biểu đồ phần dư của một đường bình phương nhỏ nhất cho thấy một quy luật cong rõ rệt. Điều này gợi ý gì?
A. Mô hình tuyến tính không phù hợp với dữ liệu này.
B. Hệ số tương quan bằng $0$.
C. Mô hình tuyến tính rất khớp.
D. Không có giá trị ngoại lai.
::key A
Phần dư phân tán ngẫu nhiên ủng hộ mô hình tuyến tính; có quy luật nghĩa là dạng không tuyến tính.
:::

## Section II: tự luận

Viết câu trả lời thành câu đầy đủ: gọi tên phương pháp, kiểm tra điều kiện và kết luận gắn với tình huống. Điểm của từng ý ghi trong ngoặc vuông; mỗi câu $10$ điểm.

:::exercise Câu 1 (10 điểm): Thu thập dữ liệu
Một trường có $1200$ học sinh, mỗi khối 10, 11, 12 có $400$ em, muốn tìm hiểu thời gian học sinh làm bài tập về nhà.

a) Viết một câu hỏi khảo sát thống kê mà trường có thể trả lời bằng một cuộc khảo sát. [2 điểm]
b) Mô tả cách chọn một mẫu ngẫu nhiên phân tầng $90$ học sinh, với các khối là tầng. [4 điểm]
c) Giải thích một ưu điểm của việc phân tầng theo khối trong tình huống này. [2 điểm]
d) Một giáo viên đề xuất đăng phiếu khảo sát lên trang web của trường cho ai muốn thì trả lời. Mô tả một độ chệch có khả năng xảy ra và chiều của nó. [2 điểm]

::hint
**Kiến thức:** câu hỏi khảo sát nói về một nhóm và được trả lời bằng dữ liệu có biến động; mẫu phân tầng lấy một mẫu ngẫu nhiên đơn giản từ mỗi tầng.

::solution
a) Một câu hỏi phù hợp: "Học sinh trường ta thường dành bao nhiêu phút làm bài tập về nhà vào một buổi tối trước ngày đi học?" Câu hỏi nói về toàn bộ học sinh, và câu trả lời thay đổi từ bạn này sang bạn khác.

b) Lấy $30$ học sinh ở mỗi khối, vì $\dfrac{90}{3}=30$ và các khối có sĩ số bằng nhau. Đánh số $400$ học sinh khối 10 từ $1$ đến $400$, dùng máy sinh số ngẫu nhiên chọn $30$ số khác nhau từ $1$ đến $400$ (bỏ qua số lặp), và khảo sát các em đó. Làm tương tự, riêng rẽ, cho khối 11 và khối 12.

c) Thời gian làm bài tập có lẽ khác nhau giữa các khối, chẳng hạn học sinh lớp lớn có thể có nhiều bài hơn. Phân tầng theo khối đảm bảo khối nào cũng có mặt trong mẫu và cho ước lượng thời gian làm bài điển hình của trường chính xác hơn so với mẫu ngẫu nhiên đơn giản cùng cỡ.

d) Học sinh tự chọn có trả lời hay không, đó là độ chệch do tự nguyện trả lời. Những em dành nhiều thời gian cho bài tập và có cảm nhận mạnh về điều này dễ trả lời hơn, nên cuộc khảo sát nhiều khả năng ước lượng quá cao thời gian làm bài điển hình.

Vậy các ý gồm một câu hỏi khảo sát rõ ràng, mẫu gồm $30$ học sinh chọn ngẫu nhiên trong mỗi khối, ước lượng chính xác hơn nhờ phân tầng, và nguy cơ ước lượng quá cao do tự nguyện trả lời.

**Đáp số.** Xem bài làm mẫu; ý chính: $30$ em mỗi khối chọn ngẫu nhiên, độ chệch tự nguyện trả lời dẫn đến ước lượng quá cao.
:::

:::exercise Câu 2 (10 điểm): Phân tích dữ liệu
Hai mẫu ngẫu nhiên, mỗi mẫu $40$ khách ở hai quán cà phê, cho thời gian chờ (phút) như sau.

| Quán | Min | $Q_1$ | Trung vị | $Q_3$ | Max | Trung bình | Độ lệch chuẩn |
|---|---|---|---|---|---|---|---|
| A | $2$ | $5$ | $7$ | $9$ | $16$ | $7{,}4$ | $3{,}0$ |
| B | $1$ | $3$ | $5$ | $11$ | $22$ | $7{,}1$ | $5{,}2$ |

a) So sánh trung tâm và độ phân tán của hai phân phối thời gian chờ. [4 điểm]
b) Dùng quy tắc $1{,}5\times\text{IQR}$ để xét xem quán B có giá trị ngoại lai không. [3 điểm]
c) Một khách muốn khá chắc chắn không phải chờ quá $12$ phút. Bạn khuyên quán nào? Giải thích. [3 điểm]

::hint
**Kiến thức:** so sánh bằng từ so sánh; với quán B, $\text{IQR}=11-3=8$.

::solution
a) Trung tâm: trung vị thời gian chờ ở quán B ($5$ phút) nhỏ hơn ở quán A ($7$ phút), còn hai trung bình gần bằng nhau ($7{,}1$ và $7{,}4$ phút). Độ phân tán: thời gian chờ ở quán B biến động nhiều hơn hẳn, với IQR là $11-3=8$ phút so với $9-5=4$ phút ở quán A, và độ lệch chuẩn $5{,}2$ so với $3{,}0$ phút.

b) Với quán B, $\text{IQR}=8$, nên hai ngưỡng là $3-1{,}5(8)=-9$ và $11+1{,}5(8)=23$ phút. Giá trị nhỏ nhất $1$ và lớn nhất $22$ đều nằm trong hai ngưỡng, nên quán B không có giá trị ngoại lai.

c) Quán A. Ở quán A, $75\%$ khách chờ không quá $9$ phút và lâu nhất là $16$ phút. Ở quán B, khoảng một phần tư số khách chờ từ $11$ phút trở lên và lâu nhất là $22$ phút, nên chờ lâu xảy ra thường hơn, dù trung vị thấp hơn.

Vậy quán B có thời gian chờ điển hình ngắn hơn nhưng biến động nhiều hơn hẳn, không có giá trị ngoại lai, và quán A là lựa chọn an toàn hơn để tránh chờ quá $12$ phút.

**Đáp số.** a) B có trung vị thấp hơn, trung bình gần bằng, độ phân tán lớn hơn nhiều; b) không có ngoại lai (ngưỡng $-9$ và $23$); c) quán A.
:::

:::exercise Câu 3 (10 điểm): Suy luận thống kê
Năm mươi học sinh tình nguyện được phân ngẫu nhiên vào nhóm ôn thi bằng một ứng dụng mới ($25$ em) hoặc bằng sách giáo khoa ($25$ em). Điểm nhóm dùng ứng dụng có trung bình $78{,}4$ và độ lệch chuẩn $8{,}1$; nhóm dùng sách có trung bình $73{,}6$ và độ lệch chuẩn $9{,}0$. Biểu đồ chấm của cả hai nhóm không lệch mạnh, không có ngoại lai.

Với $\alpha=0{,}05$, dữ liệu có cho bằng chứng thuyết phục rằng ôn bằng ứng dụng dẫn đến điểm trung bình cao hơn ôn bằng sách không? [10 điểm]

::hint
**Kiến thức:** kiểm định $t$ hai mẫu; sai số chuẩn $\sqrt{\dfrac{8{,}1^2}{25}+\dfrac{9{,}0^2}{25}}$.

::solution
*Nêu* [2 điểm]: $H_0:\mu_U-\mu_S=0$ và $H_a:\mu_U-\mu_S>0$, với $\mu_U$ và $\mu_S$ là điểm trung bình thật của những học sinh như các em này khi ôn bằng ứng dụng và bằng sách; $\alpha=0{,}05$.

*Kế hoạch* [3 điểm]: kiểm định $t$ hai mẫu cho hiệu hai trung bình. Ngẫu nhiên: các nghiệm thức được phân ngẫu nhiên. Chuẩn / mẫu lớn: mỗi nhóm có $25<30$ học sinh, nhưng biểu đồ chấm không lệch mạnh, không có ngoại lai.

*Thực hiện* [3 điểm]: sai số chuẩn là $\sqrt{\dfrac{8{,}1^2}{25}+\dfrac{9{,}0^2}{25}}=\sqrt{2{,}6244+3{,}24}\approx2{,}422$, nên
$$t=\frac{78{,}4-73{,}6}{2{,}422}\approx1{,}98,$$
với df $\approx47{,}5$ theo máy tính, cho giá trị P xấp xỉ $0{,}027$.

*Kết luận* [2 điểm]: vì giá trị P khoảng $0{,}027$ nhỏ hơn $\alpha=0{,}05$ nên ta bác bỏ $H_0$. Có bằng chứng thuyết phục rằng ôn bằng ứng dụng dẫn đến điểm trung bình cao hơn ôn bằng sách, với những học sinh như các tình nguyện viên này. Vì nghiệm thức được phân ngẫu nhiên nên kết luận được quan hệ nhân quả, nhưng tình nguyện viên không phải mẫu ngẫu nhiên, nên không mở rộng cho mọi học sinh.

Vậy dữ liệu thuyết phục ở mức $5\%$.

**Đáp số.** $t\approx1{,}98$, giá trị P $\approx0{,}027$; bác bỏ $H_0$.
:::

:::exercise Câu 4 (10 điểm): Câu tổng hợp
Một cầu thủ bóng rổ đã ném phạt thành công $75\%$ trong sự nghiệp. Giả sử các lần ném độc lập.

a) Trong một trận, cô ném $12$ quả phạt. Tính xác suất cô ném trúng ít nhất $10$ quả. [3 điểm]
b) Mùa này cô ném trúng $162$ trên $240$ quả phạt. Coi các lần ném này là một mẫu ngẫu nhiên phản ánh phong độ hiện tại, với $\alpha=0{,}05$, có bằng chứng thuyết phục rằng tỉ lệ thành công hiện tại của cô nhỏ hơn $0{,}75$ không? [4 điểm]
c) Huấn luyện viên nói sự sụt giảm cho thấy đôi giày mới khiến cô ném kém đi. Giải thích vì sao dữ liệu không ủng hộ kết luận này. [2 điểm]
d) Mô tả sai lầm loại I trong tình huống của ý b). [1 điểm]

::hint
**Kiến thức:** nhị thức với $n=12$, $p=0{,}75$; kiểm định $z$ một mẫu với $p_0=0{,}75$.

::solution
a) Số quả ném trúng $X$ có phân phối nhị thức với $n=12$ và $p=0{,}75$, vì mỗi lần ném thành công hoặc thất bại, các lần ném độc lập, $n$ cố định và $p$ không đổi. Khi đó
$$P(X\ge10)=P(X=10)+P(X=11)+P(X=12)\approx0{,}2323+0{,}1267+0{,}0317=0{,}3907.$$

b) *Nêu:* $H_0:p=0{,}75$ và $H_a:p<0{,}75$, với $p$ là tỉ lệ thành công thật hiện tại của cô; $\alpha=0{,}05$. *Kế hoạch:* kiểm định $z$ một mẫu; các lần ném được coi là mẫu ngẫu nhiên; $np_0=180$ và $n(1-p_0)=60$ đều ít nhất $10$. *Thực hiện:* $\hat p=\dfrac{162}{240}=0{,}675$ và $z=\dfrac{0{,}675-0{,}75}{\sqrt{0{,}75(0{,}25)/240}}=\dfrac{-0{,}075}{0{,}02795}\approx-2{,}68$, nên giá trị P xấp xỉ $0{,}0036$. *Kết luận:* vì $0{,}0036<0{,}05$ nên ta bác bỏ $H_0$; có bằng chứng thuyết phục rằng tỉ lệ thành công hiện tại của cô nhỏ hơn $0{,}75$.

c) Đôi giày không được phân ngẫu nhiên trong một thí nghiệm; đây là so sánh quan sát theo thời gian. Các biến khác như mệt mỏi, chấn thương hay thay đổi thời gian tập có thể giải thích sự sụt giảm, nên không kết luận được đôi giày là nguyên nhân.

d) Sai lầm loại I là kết luận tỉ lệ thành công của cô đã giảm dưới $0{,}75$ trong khi thực tế vẫn là $0{,}75$.

Vậy xác suất ở ý a) xấp xỉ $0{,}3907$, bằng chứng ở ý b) là thuyết phục, và không thể đổ lỗi sự sụt giảm cho đôi giày.

**Đáp số.** a) $\approx0{,}3907$; b) $z\approx-2{,}68$, giá trị P $\approx0{,}0036$, bác bỏ $H_0$; c) không có phân nhóm ngẫu nhiên; d) như trên.
:::

## Sau khi làm đề

Section I chấm trên 42 câu và Section II trên 40 điểm. Trong kì thi thật, mỗi phần chiếm $50\%$ tổng điểm, và College Board quy đổi điểm tổng sang thang 1–5, nên đề luyện này không đưa ra điểm AP. Điều quan trọng hơn là quy luật của những lỗi sai: dùng bảng dưới để biết mỗi câu trắc nghiệm sai cần ôn lại bài nào, và làm lại những ý tự luận mà kết luận còn thiếu tình huống.

| Câu | Bài cần ôn |
|---|---|
| 1 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 2 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 3 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 4 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 5 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 6 | [Mô tả dữ liệu một biến](lesson:apstats-one-variable-data) |
| 7 | [Chọn mẫu, nghiên cứu quan sát và thí nghiệm](lesson:apstats-collecting-data) |
| 8 | [Chọn mẫu, nghiên cứu quan sát và thí nghiệm](lesson:apstats-collecting-data) |
| 9 | [Chọn mẫu, nghiên cứu quan sát và thí nghiệm](lesson:apstats-collecting-data) |
| 10 | [Chọn mẫu, nghiên cứu quan sát và thí nghiệm](lesson:apstats-collecting-data) |
| 11 | [Chọn mẫu, nghiên cứu quan sát và thí nghiệm](lesson:apstats-collecting-data) |
| 12 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 13 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 14 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 15 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 16 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 17 | [Xác suất và biến ngẫu nhiên](lesson:apstats-probability-random-variables) |
| 18 | [Phân phối chuẩn và phân phối mẫu](lesson:apstats-sampling-distributions) |
| 19 | [Phân phối chuẩn và phân phối mẫu](lesson:apstats-sampling-distributions) |
| 20 | [Phân phối chuẩn và phân phối mẫu](lesson:apstats-sampling-distributions) |
| 21 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 22 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 23 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 24 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 25 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 26 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 27 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 28 | [Suy luận cho tỉ lệ](lesson:apstats-inference-proportions) |
| 29 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 30 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 31 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 32 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 33 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 34 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 35 | [Suy luận cho trung bình](lesson:apstats-inference-means) |
| 36 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 37 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 38 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 39 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 40 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 41 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
| 42 | [Dữ liệu hai biến và hồi quy tuyến tính](lesson:apstats-two-variable-regression) |
