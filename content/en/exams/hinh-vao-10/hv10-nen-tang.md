---
title: "Grade 10 entrance geometry: toolkit and working backwards"
description: "Opening page of a Vietnamese-language geometry set for the grade 10 entrance exam: the toolkit used in every solution and how to work backwards."
minutes: 30
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Bài hình phẳng trong đề thi vào 10 gần như luôn có ba ý nối tiếp nhau. Ý đầu cho bạn một hình quen, ý giữa đòi một hệ thức hoặc một góc bằng nhau, còn ý cuối thử xem bạn có nhìn ra mối nối giữa các ý trước hay không. Bộ chuyên đề này gom các bài hay gặp thành từng mô hình, để mỗi lần gặp một đề mới, bạn biết nên nhìn vào đâu trước tiên.

## Hộp công cụ của cả bộ chuyên đề

Mọi lời giải trong bộ chuyên đề chỉ dùng những kiến thức dưới đây. Kết quả nào nằm ngoài danh sách đều được chứng minh lại ngay trong lời giải, nên bạn có thể chép nguyên lời giải vào bài thi mà không lo bị trừ điểm vì dùng kết quả chưa học.

**1. Tiếp tuyến.** Tiếp tuyến vuông góc với bán kính tại tiếp điểm. Ngược lại, đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính tại điểm đó là tiếp tuyến. Hai tiếp tuyến $MA$, $MB$ cắt nhau tại $M$ thì $MA = MB$, $MO$ là tia phân giác của các góc $\widehat{AMB}$ và $\widehat{AOB}$, và $MO$ là đường trung trực của $AB$.

**2. Dây và đường kính.** Đường kính là dây lớn nhất. Đường nối tâm với trung điểm của một dây (không đi qua tâm) thì vuông góc với dây ấy: bạn trình bày qua tam giác cân $OAB$ có đường trung tuyến đồng thời là đường cao.

**3. Góc nội tiếp.** Góc nội tiếp bằng nửa số đo cung bị chắn và bằng nửa góc ở tâm cùng chắn một cung. Các góc nội tiếp cùng chắn một cung (hoặc chắn các cung bằng nhau) thì bằng nhau. Góc nội tiếp chắn nửa đường tròn là góc vuông.

**4. Bốn điểm cùng thuộc một đường tròn.** Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền. Vì thế nếu $\widehat{AMB} = \widehat{ANB} = 90^\circ$ thì $M$, $N$ cùng thuộc đường tròn đường kính $AB$. Trong một tứ giác nội tiếp, tổng hai góc đối bằng $180^\circ$.

**5. Kiến thức lớp dưới.** Định lí Pythagore; ba trường hợp đồng dạng của tam giác (g.g, c.g.c, c.c.c); định lí Thalès, hệ quả và định lí đảo; tính chất đường phân giác của tam giác; đường trung bình của tam giác; ba đường cao của tam giác đồng quy tại trực tâm.

:::tip Vì sao bộ công cụ gọn như vậy?
Lời giải ở đây cố ý không dùng góc tạo bởi tia tiếp tuyến và dây cung, cung chứa góc, hay dấu hiệu "hai đỉnh kề cùng nhìn một cạnh dưới hai góc bằng nhau". Các hệ thức như $AB^2 = BH \cdot BC$ trong tam giác vuông cũng luôn được chứng minh lại bằng một cặp tam giác đồng dạng. Nhờ vậy, dù thầy cô bạn dạy theo bộ sách nào, lời giải vẫn đứng vững.
:::

## Bốn thao tác gặp trong hầu hết các bài

**Thao tác 1: gom điểm vào đường tròn bằng góc vuông.** Muốn chứng minh nhiều điểm cùng thuộc một đường tròn, bạn tìm một đoạn thẳng mà mỗi điểm đều "nhìn" nó dưới góc vuông. Đoạn ấy chính là đường kính.

**Thao tác 2: biến tích thành tỉ lệ.** Đẳng thức $MA \cdot MB = MC \cdot MD$ tương đương $\dfrac{MA}{MC} = \dfrac{MD}{MB}$. Hai tam giác cần tìm là $MAD$ và $MCB$: mỗi tam giác lấy một đoạn ở tử và một đoạn ở mẫu. Thường thì chúng có chung một góc, cộng thêm một góc vuông hoặc hai góc nội tiếp cùng chắn một cung.

**Thao tác 3: đi qua một tích trung gian.** Khi hai tích cần so sánh không nằm trong một cặp tam giác, bạn hãy cho cả hai cùng bằng một tích thứ ba, thường là bình phương bán kính $R^2$ hoặc bình phương một đoạn tiếp tuyến.

**Thao tác 4: đảo ngược để lấy góc vuông.** Khi đã có $OI \cdot OS = OF^2$ và $\widehat{OIF} = 90^\circ$, hai tam giác $OIF$ và $OFS$ đồng dạng theo trường hợp c.g.c nên $\widehat{OFS} = 90^\circ$. Đây là cách chứng minh tiếp tuyến xuất hiện nhiều nhất trong đề thi.

## Nghĩ ngược: đi từ kết luận về giả thiết

Một lời giải hình học đọc theo chiều xuôi, nhưng thường được tìm ra theo chiều ngược. Bạn đứng ở điều cần chứng minh và hỏi: "muốn có điều này, mình cần điều gì ngay trước nó?". Lặp lại câu hỏi ấy cho tới khi gặp giả thiết hoặc một ý đã chứng minh.

:::example
Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm); $AO$ cắt $BC$ tại $H$. Chứng minh $OH \cdot OA = R^2$.

**Lời giải.** *Nghĩ ngược:* $OH \cdot OA = R^2 = OB^2 \Leftarrow \dfrac{OH}{OB} = \dfrac{OB}{OA} \Leftarrow \triangle OHB \backsim \triangle OBA \Leftarrow$ hai tam giác vuông chung góc $O$ $\Leftarrow OA \perp BC$ tại $H$.

*Viết theo chiều xuôi.* Vì $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC = R$ nên $OA$ là đường trung trực của $BC$, suy ra $OA \perp BC$ tại $H$. Hai tam giác $OHB$ và $OBA$ có $\widehat{OHB} = \widehat{OBA} = 90^\circ$ và chung góc $O$, nên $\triangle OHB \backsim \triangle OBA$ (g.g). Suy ra $\dfrac{OH}{OB} = \dfrac{OB}{OA}$, tức $OH \cdot OA = OB^2 = R^2$.
:::

Trong các trang tiếp theo, mỗi ý của mỗi bài đều mở đầu bằng một dòng *Nghĩ ngược* như trên. Bạn thử che phần lời giải lại, tự viết dòng ấy ra nháp rồi mới đối chiếu: chỉ sau vài bài, bạn sẽ thấy mình tự tìm được hướng đi mà không cần nhìn gợi ý.

## Các mô hình trong bộ chuyên đề

- [Mô hình hai tiếp tuyến và cát tuyến](lesson:hv10-tiep-tuyen): bốn, năm điểm cùng thuộc một đường tròn, hệ thức $OH \cdot OA = R^2$, chứng minh tiếp tuyến.
- [Bổ đề trung điểm](lesson:hv10-trung-diem): đường thẳng chia đôi một đoạn vuông góc với đường kính.
- [Định lí Thalès đảo và hai đường song song](lesson:hv10-thales-dao).
- [Chứng minh ba điểm thẳng hàng, phần 1](lesson:hv10-thang-hang-1) và [phần 2](lesson:hv10-thang-hang-2).
- [Tam giác nhọn, ba đường cao và các đường phân giác](lesson:hv10-ba-duong-cao).
- [Chứng minh trung điểm bằng song song và phân giác](lesson:hv10-trung-diem-dong-dang).
- [Đường trung trực và tâm đường tròn ngoại tiếp](lesson:hv10-dong-quy).
- [Tiếp tuyến và cát tuyến](lesson:hv10-cat-tuyen), giải không cần góc tạo bởi tia tiếp tuyến và dây cung.
- Bài tổng hợp [phần 1](lesson:hv10-tong-hop-1) và [phần 2](lesson:hv10-tong-hop-2), để bạn luyện nhận ra mô hình trong một đề lạ.

</div>
