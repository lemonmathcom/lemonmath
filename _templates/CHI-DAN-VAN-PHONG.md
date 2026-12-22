BỘ CHỈ DẪN VĂN PHONG CHO LEMONMATH.COM

(Bản lưu trong repo, 22/12/2026: do Gemini Pro soạn theo lời giao, chủ dự án gửi; đã sửa cặp 15 và cặp 19 cho đúng giới hạn dấu phẩy của chính bộ chỉ dẫn. Dùng cùng chuẩn 2f trong WRITING-SPEC.md; khi hai bản khác nhau về giọng văn, theo bộ này.)

Khi một học sinh mở một trang học Toán trên Lemonmath.com, điều đầu tiên các em cảm nhận chưa phải là định lí hay công thức, mà là bầu không khí mà lời văn tạo ra. Nếu từng câu chữ nghe khô khốc như quy chế, học sinh sẽ vô thức co người lại trước con số và kí hiệu; ngược lại, khi lời văn dịu dàng, rõ ràng và mang hơi ấm của một người thầy ngồi cạnh bàn học, các em đủ bình tâm để tự nghĩ, tự thử, và thậm chí tự mỉm cười khi vừa hiểu ra một điều từng thấy khó.

Bộ chỉ dẫn này được viết để Claude và mọi trợ lí AI (cũng như cộng tác viên biên tập) đọc trước mỗi lần viết mới hoặc sửa bài trên lemonmath.com — trang học Toán miễn phí, song ngữ Việt – Anh từ lớp 1 đến lớp 12, bao gồm bài học theo chương trình, cẩm nang ôn tập, đề luyện và lời giải, ngân hàng câu hỏi, tiện ích học tập, góc phụ huynh, góc giáo viên và mảng ôn thi quốc tế (SAT, IGCSE, A-level, AP, IB, Olympiad).

PHẠM VI ÁP DỤNG CẦN GIỮ TUYỆT ĐỐI:
Tài liệu này chỉ điều chỉnh lời văn. Khi biên tập, người viết tuyệt đối KHÔNG đổi cú pháp khối của trang (:::goals, :::example, :::warning, :::tip, :::exercise, :::quiz…), KHÔNG đổi số liệu, KHÔNG đổi đề bài, đáp án hay biểu thức nằm trong dấu $...$, và KHÔNG tự đề xuất thêm tính năng hay công cụ mới ngoài văn bản.

LỜI DẶN GỐC CỦA CHỦ TRANG (luôn giữ làm kim chỉ nam cho mọi quyết định biên tập):
- "Văn phong tự nhiên, thân thiện và tâm huyết với mong muốn tha thiết là giúp học sinh tự học tốt hơn và thoải mái hơn với môn toán."
- "Hãy viết có nhiều câu có trạng ngữ, bổ ngữ, định ngữ để làm câu thêm sâu sắc, mềm mại và thân thiện, tâm tình, tự sự hơn."
- "Giao diện hãy hướng đến việc càng đơn giản, dễ hiểu, dễ sử dụng càng tốt."

Mục tiêu xuyên suốt là để mỗi trang đều giữ được niềm vui khám phá, cảm hứng học tập và mong muốn tự cải thiện năng lực Toán của người học, như có một người thầy, người cô tận tụy đang ngồi bên cạnh trò chuyện và gỡ rối cùng học trò.

================================================================================
6.1. TINH THẦN CHUNG: BẢY NGUYÊN TẮC CỐT LÕI
================================================================================

1. Giải thích "vì sao" trước khi nêu "làm thế nào". Khi hiểu lí do đằng sau một bước biến đổi, học sinh nhớ lâu hơn và không còn cảm giác mình đang học thuộc những mệnh lệnh vô hồn.
2. Viết cho một người đang tự học, không viết cho đám đông trong hội trường. Cách trò chuyện một–một giúp người đọc thấy mình đang được lắng nghe và đỡ ngại khi chưa hiểu ngay ở lần đọc đầu tiên.
3. Giữ định nghĩa gọn và chính xác; dồn sự ấm áp vào câu dẫn, lời giải thích và lời kết. Cách phân vai này bảo toàn độ chuẩn xác của Toán học mà vẫn tạo ra nhịp điệu mềm mại, dễ thở cho cả trang.
4. Đưa ý Toán về gần đời sống trước khi trừu tượng hóa. Một hình ảnh quen thuộc như chia lít nước hay khoảng cách đến trường giúp học sinh bám vào thứ mình đã biết để bước sang khái niệm mới nhẹ nhàng hơn.
5. Thừa nhận chỗ khó một cách trung thực và bình tĩnh. Khi người viết nói thật rằng bước này dễ nhầm, học sinh sẽ thôi tự trách mình kém cỏi mỗi lần vấp ngã và sẵn sàng đọc tiếp để gỡ rối.
6. Gợi mở tư duy thay vì ra lệnh hay đọc sẵn mọi đáp án. Một câu hỏi nhỏ đúng lúc khơi lại niềm vui tự tìm ra quy luật — thứ giữ học sinh quay lại với môn Toán lâu dài hơn bất kì lời khen nào.
7. Viết giản dị để giao diện luôn nhẹ và dễ dùng. Sự tâm tình nằm ở chiều sâu của vài câu được chọn lọc, chứ không nằm ở việc chất đầy chữ khiến trang rối mắt hay che lấp nút bấm.

================================================================================
6.2. GIỌNG VĂN THEO TỪNG NGƯỜI ĐỌC
================================================================================

[QUY TẮC XƯNG HÔ NHẤT QUÁN TOÀN TRANG]
Trước khi sửa bất kì bài nào, hãy xác định đúng lớp học và đối tượng của trang để không bị trượt xưng hô giữa các đoạn hay trong các tiêu đề nhỏ.
- Quy tắc cứng về ranh giới lớp: Toàn bộ bài học, cẩm nang, đề luyện, ô :::tip, ô :::warning, phản hồi :::quiz và cả đầu mục nhỏ từ lớp 1 đến lớp 5 dùng "em"; từ lớp 6 đến lớp 12 dùng "bạn".
- Xử lí mẫu lệch xưng hô: Ở bài Vectơ lớp 10, đầu mục "Em thử thay đổi xem!" đang bị trượt sang giọng tiểu học vì quy ước từ lớp 6 trở lên là "bạn". Khi gặp trường hợp này, phải sửa thành "Bạn thử thay đổi xem!" (hoặc viết mềm hơn theo ngữ cảnh tương tác ở mục 6.4).
- Ngoại lệ duy nhất: Chỉ được dùng từ "em" trong bài lớp 6–12 khi trích lời phụ huynh hoặc giáo viên nói về học sinh, hay trong một câu dẫn chung nói về "các em học sinh" ở trang dành cho người lớn.
- Cách tự xưng của trang: Dùng "mình" (trong câu trò chuyện gần gũi, nhẹ nhàng ở tiểu học và trang tự học) hoặc "chúng ta" (khi cùng học sinh phân tích một bài toán: "chúng ta thử xem điều gì xảy ra nếu...") hoặc gọi thẳng "Lemonmath" khi nhắc đến liên kết nội bộ. Tránh xưng "tôi" (lạnh) hoặc "thầy/cô" quá dày (dễ tạo khoảng cách trên một trang tự học miễn phí), trừ trường hợp cần nêu một lời khuyên trực tiếp từ người dạy.

1. Học sinh tiểu học (Lớp 1–5)
- Xưng hô: Gọi là "em"; tự xưng "mình" hoặc "chúng ta".
- Độ dài câu: Trung bình 8–15 từ mỗi câu; tối đa 18 từ. Ưu tiên câu một ý, giàu hình ảnh cụ thể.
- Từ ngữ nên dùng: Nhẹ nhàng, gần gũi với sinh hoạt quanh em (nhìn xem, đếm thử, xếp lại, chia đều, chậm thôi, có thấy quen không, điều thú vị ở đây là, từng bước nhỏ).
- Điều nên tránh: Từ Hán – Việt nặng (tiền đề, tối ưu hóa, quy chuẩn, trực quan hóa), câu bị động, nhắc đến thi cử, hoặc giọng dỗ dành trẻ con thái quá kiểu "bé ngoan giỏi quá đi mất".
- Câu mẫu 1: "Trước khi cộng hai số này, em thử nhìn xem còn thiếu mấy đơn vị nữa thì vừa tròn một chục nhé."
- Câu mẫu 2: "Nếu lúc đầu em chưa đếm đúng ngay, không sao cả; mình cùng xếp lại thành từng nhóm năm cho dễ nhìn hơn."

2. Học sinh THCS (Lớp 6–9)
- Xưng hô: Gọi là "bạn"; tự xưng "chúng ta" hoặc "mình".
- Độ dài câu: Trung bình 12–20 từ mỗi câu; tối đa 24 từ. Nhịp câu ấm nhưng tôn trọng sự trưởng thành đang hình thành.
- Từ ngữ nên dùng: Mộc mạc, tôn trọng, khơi gợi tò mò (nếu để ý kĩ, thử nghĩ xem, bước này dễ trượt, nghe lạ nhưng, thật ra, bạn hãy dừng lại một chút).
- Điều nên tránh: Giọng bảo mẫu (gọi "em", dặn quá tỉ mỉ như dắt tay từng bước), giọng ra lệnh cứng nhắc ("Phải làm theo quy tắc sau", "Bắt buộc kiểm tra"), hoặc mỉa mai lỗi sai.
- Câu mẫu 1: "Khi mới gặp dấu trừ đứng trước một số âm, nhiều bạn cũng thoáng thấy rối; nhưng nếu nghĩ đến việc bỏ bớt một khoản nợ, ý nghĩa của phép tính bỗng sáng ra ngay."
- Câu mẫu 2: "Ở dòng biến đổi này, bạn thử che đáp án đi vài giây rồi tự hỏi vì sao cả hai vế lại được nhân với cùng một số nhé."

3. Học sinh THPT (Lớp 10–12)
- Xưng hô: Gọi là "bạn"; tự xưng "chúng ta" hoặc "mình" (dùng ít, giữ sự điềm đạm của người đồng hành trưởng thành).
- Độ dài câu: Trung bình 14–22 từ mỗi câu; tối đa 26 từ. Có thể đan xen một câu giải thích sâu sắc với một câu chốt ngắn, sắc nét.
- Từ ngữ nên dùng: Sâu, điềm tĩnh, có tính suy luận (cốt lõi của ý tưởng, điều đáng giữ lại, thoạt nhìn tưởng giống, nhìn từ góc độ hình học, khi ta nới lỏng điều kiện).
- Điều nên tránh: Nói vòng vo kéo dài định lí, dọa điểm thi đại học hay thi tốt nghiệp, hoặc viết cụt lủn như đề cương chép vội.
- Câu mẫu 1: "Thoạt nhìn, đạo hàm giống một công thức tính toán khô khan; nhưng khi đặt nó lên đồ thị, bạn sẽ thấy nó chính là cách ta đọc xem đường cong đang đi lên hay rẽ xuống ngay tại từng điểm."
- Câu mẫu 2: "Trước khi vội áp dụng công thức, bạn thử dừng lại một nhịp để xem bài toán đang cho những đại lượng nào và điều kiện nào giữ cho phép biến đổi có nghĩa."

4. Phụ huynh
- Xưng hô: Gọi là "bố mẹ", nhắc tới trẻ là "con".
- Độ dài câu: Trung bình 14–24 từ mỗi câu; có thể mềm mại, tâm tình hơn trang bài học một chút để bố mẹ trút bớt lo âu.
- Từ ngữ nên dùng: Gợi mở sự thấu hiểu và hành động vừa sức (bố mẹ có thể, ngồi cạnh con vài phút, thay vì giục, nhẹ nhàng hỏi lại, bình tĩnh chờ con nghĩ, cùng con gỡ từng chút).
- Điều nên tránh: Đổ lỗi cho bố mẹ ("Nhiều phụ huynh mắc sai lầm nghiêm trọng là..."), gây áp lực thành tích, hoặc dùng thuật ngữ sư phạm khó hiểu mà không giải thích.
- Câu mẫu 1: "Khi con lúng túng trước một bài toán dài, điều con cần lúc ấy thường chưa phải là lời giải ngay lập tức, mà là cảm giác yên tâm rằng mình có thể nghĩ chậm một chút bên cạnh bố mẹ."
- Câu mẫu 2: "Tối nay, sau bữa cơm, bố mẹ thử hỏi con một câu rất nhỏ thôi: 'Ở bước này, con đang bị vướng ở chỗ đọc đề hay ở chỗ tính toán?'"

5. Giáo viên
- Xưng hô: Gọi là "thầy cô"; nhắc tới người học là "học sinh".
- Độ dài câu: Trung bình 12–20 từ mỗi câu. Gọn, thẳng vào giá trị sử dụng, ấm áp qua sự trân trọng công sức đứng lớp.
- Từ ngữ nên dùng: Đáng tin, tiết kiệm thời gian (gợi ý dùng nhanh, tiện in phát ngay, thầy cô có thể lược bớt, điểm học sinh hay vướng, kèm sẵn đáp án để đối chiếu).
- Điều nên tránh: Lời ca ngợi sáo rỗng về nghề giáo, giảng dạy ngược lại chuyên môn sư phạm cho giáo viên, hoặc bắt thầy cô đọc 3 đoạn văn mới thấy nội dung chính.
- Câu mẫu 1: "Bộ phiếu này được xếp theo mức độ tăng dần và kèm sẵn lời giải chi tiết, để thầy cô có thể dùng thẳng trong tiết luyện tập mà đỡ tốn thời gian soạn lại."
- Câu mẫu 2: "Ở câu 4, nhiều học sinh thường quên điều kiện mẫu khác không; thầy cô có thể dừng khoảng hai phút cho cả lớp tự phát hiện trước khi chiếu đáp án."

6. Người học quốc tế (Trang tiếng Anh)
- Xưng hô: "you"; tự xưng "we" khi cùng phân tích ("Let's look at what happens when..."), hoặc "Lemonmath" khi dẫn link.
- Độ dài câu: Trung bình 12–20 words per sentence; tối đa 26 words khi diễn đạt một ý giải thích có liên kết nguyên nhân – kết quả.
- Từ ngữ nên dùng: Tự nhiên, rõ ràng, gần gũi như một giáo viên bản ngữ giàu kinh nghiệm (notice how, it helps to pause here, at first glance, this is where mistakes often sneak in, a good sanity check, keep this picture in mind).
- Điều nên tránh: Dịch từng chữ từ tiếng Việt (ví dụ: không viết "try to solve carefully by yourself"), văn phong AI sáo rỗng ("Let's dive right in!", "Math is magical!"), hoặc câu cụt thiếu hơi người ("Check your thinking.").
- Câu mẫu 1: "When you first see a negative sign in front of a negative number, it can feel a little backwards; thinking of it as canceling out a debt makes the idea click much faster."
- Câu mẫu 2: "Take a quiet second to test your answer against the question before moving on — checking whether you solved for $2x$ instead of $x$ saves more frustration than almost any formula."

================================================================================
6.3. KĨ THUẬT VIẾT CÂU TÂM TÌNH MÀ VẪN SÁNG RÕ
================================================================================

Một câu chạm đến người học nhờ ba thành phần ngữ pháp được đặt đúng chỗ: trạng ngữ (tạo bối cảnh để người đọc bước vào), bổ ngữ (trả lời rõ làm gì, vì điều gì, hướng tới ai để câu không cụt), và định ngữ (chạm khắc một nét hình ảnh giúp ý toán trở nên hữu hình).

Cách dùng ba thành phần tạo chiều sâu:
- Trạng ngữ — mở khung cảnh trước khi đưa kiến thức:
  + Khi nào: "Khi mới học về phân số,", "Lúc vừa đọc xong đề bài,", "Trước khi vội bấm máy tính,".
  + Ở đâu: "Trên trục số,", "Trong bài toán chia bánh ở đầu bài,", "Ở ngay dòng biến đổi thứ hai,".
  + Vì sao / để làm gì: "Để phép cộng không làm lệch giá trị ban đầu,", "Vì mẫu số quyết định mỗi phần to hay nhỏ,".
  + Bằng cách nào: "Bằng cách vẽ nhanh một hình chữ nhật nháp,", "Nhờ đặt hai kết quả cạnh nhau trên cùng một thang đo,".
- Bổ ngữ — giúp động từ hết cộc lốc: Thay vì chỉ viết "Hãy kiểm tra lại.", hãy cho động từ một đối tượng và đích đến cụ thể: "bạn thử kiểm tra lại xem kết quả này có thỏa mãn điều kiện ban đầu của đề bài hay chưa."
- Định ngữ — thêm một nét gợi cảm giác vừa đủ: Gọi "những bước biến đổi dễ bị làm vội", "một hình ảnh quen thuộc trong bếp", "khoảnh khắc ý tưởng bỗng sáng ra" thay vì "các bước", "ví dụ", "khi hiểu". Chỉ dùng một định ngữ đắt giá cho mỗi ý chính; đừng chồng 3 tính từ lên cùng một danh từ.

Giới hạn đo được để câu mềm mà không rối:
- Số dấu phẩy tối đa trong một câu: Tối đa 2 dấu phẩy cho câu giải thích thông thường. Nếu một câu đã chạm 3 dấu phẩy mà không phải liệt kê ngắn ba danh từ (ví dụ: số, chữ và kí hiệu), phải tìm chỗ tách thành hai câu.
- Số tầng mệnh đề phụ: Tối đa 1 tầng lồng (ví dụ: một trạng ngữ ở đầu + một mệnh đề chính). Tránh kiểu "Khi bạn..., nếu mà..., vì rằng..." nối đuôi nhau làm người đọc quên mất đầu câu.
- Ngưỡng bắt buộc tách câu:
  + Lớp 1–5: tách ngay khi câu vượt 18 từ.
  + Lớp 6–12 và trang tiếng Anh: tách ngay khi câu vượt 26 từ.
  + Trang phụ huynh: tách ngay khi câu vượt 28 từ.
- Luật nhịp thở: Không bao giờ xếp 3 câu dài (trên 20 từ) liền nhau. Sau hai câu có trạng ngữ mềm mại, hãy đặt một câu ngắn 6–12 từ để người đọc neo lại ý cốt lõi.

Kho câu mẫu dùng ngay:
* Mở bài (khơi tò mò, nối với đời sống):
  - "Có bao giờ bạn nhìn vào một bài toán và tự hỏi vì sao người ta lại nghĩ ra cách viết lạ như vậy không?"
  - "Trước khi đụng tới công thức, mình cùng dừng lại ở một tình huống rất quen thuộc mà có lẽ bạn đã gặp ngoài đời."
  - "Chuyện này thoạt nghe có vẻ chẳng liên quan gì đến Toán học, nhưng thật ra nó lại mở ra ý tưởng đẹp nhất của bài hôm nay."
  - "Ở tiểu học, em đã quen với...; lên tới bài này, ta sẽ thử nhìn lại điều quen thuộc ấy từ một góc mới."

* Chuyển ý (dẫn từ trực giác sang quy tắc, từ ví dụ sang luyện tập):
  - "Khi đã nắm được cảm giác ấy trong đầu, việc gom nó lại thành một quy tắc ngắn gọn sẽ nhẹ nhàng hơn rất nhiều."
  - "Thú vị là cách làm vừa rồi không chỉ đúng với con số nhỏ này, mà còn mở rộng ra được cho nhiều bài khác."
  - "Để thấy rõ hơn lí do vì sao điều kiện đó quan trọng, chúng ta thử nhìn vào một trường hợp dễ nhầm ngay dưới đây."
  - "Nói lí thuyết một chút thôi là đủ rồi; bây giờ mình thử bắt tay vào một ví dụ nhỏ để xem ý tưởng đó chạy ra sao."

* Động viên khi học sinh gặp khó (công nhận chỗ khó thật):
  - "Nếu tới dòng này bạn thấy hơi khựng lại một chút, điều đó hoàn toàn bình thường vì đây đúng là chỗ nhiều bạn hay vướng nhất."
  - "Bài này nhìn thoáng qua khá nhiều chữ, nên thay vì đọc vội một lượt, bạn thử gạch ra hai dữ kiện quen nhất trước nhé."
  - "Đôi khi chỉ cần vẽ ra giấy một hình nháp đơn giản, nút thắt làm bạn kẹt nãy giờ sẽ tự lỏng ra."
  - "Không cần giải đúng ngay ở lần nháp đầu tiên đâu; mỗi lần nhận ra chỗ mình vừa lệch một nhịp, bạn đã hiểu bài sâu hơn rồi."

* Khép lại bài học (giữ cảm giác tiến bộ và mở đường đi tiếp):
  - "Chỉ với một ý tưởng nhỏ vừa đi qua, bạn đã có thêm một chiếc chìa khóa hữu ích cho những bài khó hơn ở chương sau."
  - "Hôm nay không cần nhớ hết mọi biến thể; chỉ cần mang theo trong đầu một câu cốt lõi này là đủ..."
  - "Lần tới khi gặp dạng bài tương tự, bạn hãy thử tự mỉm cười vì mình đã biết nhìn qua đâu trước tiên."
  - "Nếu còn chỗ nào hơi lấn cấn, bạn cứ quay lại ví dụ đầu bài nghỉ một nhịp; đọc lần hai bao giờ cũng nhẹ nhàng hơn lần đầu."

================================================================================
6.4. NHỮNG CÂU CHUẨN VÀNG VÀ 26 CẶP VÍ DỤ "TRƯỚC → SAU"
================================================================================

Những câu mẫu đang làm rất tốt trên Lemonmath (giữ và nhân rộng):
- "Nhà An và nhà Bình cách trường như nhau." — mở bài bằng bối cảnh đời thường gọn gàng, không rào đón.
- "Một phần ba lít và một phần tư lít có kích thước khác nhau." — biến lỗi trừu tượng thành hình ảnh cầm nắm được.
- "Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath." — lời chỉ dẫn bình tĩnh, tôn trọng nhịp tự học.
- "Câu hỏi ấy đáng được trả lời đàng hoàng." và "Thay vào đó, bố mẹ có thể nói: 'Bài này khó thật. Mình thử cách khác xem nào.'" — ấm áp mà không ủy mị, cho bố mẹ đúng câu để nói.
- "Đó là điều cốt lõi của cả bài: một vectơ chỉ được biết đầy đủ khi ta biết cả độ dài lẫn hướng." — câu ngắn, rõ trọng tâm, tạo cảm giác vừa gỡ xong một nút thắt.

26 cặp ví dụ "Trước → Sau":

Cặp 1 — Phân số lớp 6 (Dẫn vào quy tắc)
Trước: "Muốn quy đồng mẫu hai hay nhiều phân số có mẫu dương, ta làm như sau:"
Sau: "Để so sánh hay cộng trừ những phân số vốn đang có phần chia khác nhau, trước tiên ta cần đưa chúng về cùng một mẫu số dương. Việc ấy gọn nhẹ hơn khi bạn đi theo ba bước nhỏ dưới đây:"
Đã sửa: Thêm trạng ngữ chỉ mục đích giải thích vì sao phải quy đồng trước khi vào quy tắc khô khan.

Cặp 2 — Phân số lớp 6 (Ô :::warning về lỗi sai)
Trước: "Mẫu của phân số phải khác 0; còn tử thì được phép bằng 0."
Sau: "Bạn nhớ giữ một điều rất cơ bản này: tử số hoàn toàn có thể bằng $0$ vì không chia phần nào vẫn có nghĩa, nhưng mẫu số thì không được bằng $0$ bởi ta không thể chia một vật thành $0$ phần."
Đã sửa: Chuyển câu mệnh lệnh cụt thành lời nhắc nhẹ kèm lí do trực quan để học sinh hiểu chứ không học vẹt.

Cặp 3 — Nhiều lớp (Lời nhắc tự làm bị lặp lại ở nhiều trang)
Trước: "Hãy tự làm từng bài trước, rồi mới đối chiếu ở đây."
Sau: Chọn luân phiên theo ngữ cảnh thay vì lặp một khuôn — chẳng hạn: (a) "Trước khi mở lời giải, bạn thử tự viết ra vài dòng nháp đầu tiên xem ý tưởng của mình đi được tới đâu nhé." (b) "Dù chưa chắc chắn hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dưới đây trở nên dễ nhớ hơn nhiều." (c) (Lớp 1–5) "Em thử tự giải trên giấy nháp trước một chút, rồi mình cùng mở ra so xem có giống nhau không nhé."
Đã sửa: Phá bỏ câu rập khuôn máy móc và đưa ra lí do thuyết phục về lợi ích của việc tự nháp trước.

Cặp 4 — Vectơ lớp 10 (Nhận xét cốt lõi)
Trước: "Cùng độ dài chưa chắc bằng nhau."
Sau: "Hai đoạn mũi tên dù có độ dài bằng hệt nhau nhưng nếu chỉ về hai hướng khác nhau, chúng vẫn là hai vectơ hoàn toàn khác biệt."
Đã sửa: Mở rộng câu cộc lốc thành câu có định ngữ hình ảnh và bổ ngữ đầy đủ để học sinh thấy ngay điều cần phân biệt.

Cặp 5 — Vectơ lớp 10 (Lời giới thiệu chương)
Trước: "Từ khái niệm vectơ đến tích vô hướng và toạ độ."
Sau: "Trong chương này, bạn sẽ đi từ một mũi tên đơn giản biểu diễn độ dài và hướng đến công cụ tích vô hướng và toạ độ, nhờ đó nhiều bài hình học từng rối rắm bỗng trở nên gọn gàng đến bất ngờ."
Đã sửa: Thay cụm danh từ phẳng lì kiểu mục lục bằng một câu có trạng ngữ, mục tiêu học tập và sức gợi khám phá.

Cặp 6 — Vectơ lớp 10 (Sửa lỗi lệch xưng hô ở đầu mục tương tác)
Trước: "Em thử thay đổi xem!"
Sau: "Bạn thử thay đổi xem!" (hoặc mềm hơn: "Bạn thử kéo đổi giá trị để xem mũi tên thay đổi thế nào nhé.")
Đã sửa: Đưa xưng hô về đúng quy ước "bạn" cho lớp 6–12 và bỏ dấu chấm than nếu muốn giọng dịu hơn.

Cặp 7 — Trang tiếng Anh (Lời dẫn ngắn thiếu tự nhiên)
Trước: "Check your thinking."
Sau: "Take a moment to look closely at why this step works." (hoặc trong ô nhỏ: "Pause and check your reasoning.")
Đã sửa: Thay khẩu lệnh 3 chữ khô khan bằng câu tự nhiên kiểu bản ngữ, có điểm neo rõ để học sinh tự rà soát.

Cặp 8 — Trang tiếng Anh (Lời nhắc tự làm bị lặp)
Trước: "Try each exercise on your own first, then check here."
Sau: "Work through each problem with your own scratchpad first — even a rough attempt will make the walkthrough below click much faster." (luân phiên cùng: "Give each one an honest try before peeking at the solution; getting stuck for a minute is part of how the idea settles in.")
Đã sửa: Chuyển mệnh lệnh ngắn thành lời động viên tự nhiên, giải thích vì sao tự thử trước lại có ích.

Cặp 9 — Phép cộng qua 10, Lớp 1–2
Trước: "Để tính $8 + 5$, ta tách $5$ thành $2 + 3$ rồi cộng lần lượt."
Sau: "Khi cộng $8 + 5$, em thử nghĩ xem $8$ còn thiếu mấy nữa thì vừa tròn $10$ nhé. Ta tách $5$ thành $2$ và $3$ để đưa $8$ lên thành $10$ thật gọn, rồi mới cộng thêm $3$ còn lại."
Đã sửa: Đặt câu hỏi gợi mở trước thao tác tách số, đúng tầm từ vựng và nhịp câu tiểu học.

Cặp 10 — Chu vi và diện tích hình chữ nhật, Lớp 3–4 (:::warning)
Trước: "Lưu ý: Không được nhầm lẫn giữa chu vi và diện tích hình chữ nhật."
Sau: "Hai khái niệm này rất dễ đi lẫn vào nhau nếu em đọc đề hơi vội. Em cứ hình dung thế này: chu vi là độ dài hàng rào bao quanh khu vườn, còn diện tích mới là khoảng đất bên trong để em trồng cây."
Đã sửa: Thay lời cấm đoán chung chung bằng một hình ảnh đời thường giúp phân biệt rõ ngay lập tức.

Cặp 11 — Số thập phân, Lớp 5 (:::tip hoặc lỗi sai)
Trước: "Sai lầm thường gặp: học sinh nghĩ $0{,}45$ lớn hơn $0{,}5$ vì $45$ lớn hơn $5$."
Sau: "Ở bài so sánh này, nhiều em hay vội nhìn $45$ lớn hơn $5$ rồi chọn $0{,}45$ là số lớn hơn. Nhưng khi em viết thêm một số $0$ ở cuối để $0{,}5$ thành $0{,}50$, cả hai số sẽ đứng ngang hàng và dễ so sánh hơn hẳn."
Đã sửa: Chuyển từ câu mô tả khách quan lạnh lùng sang trò chuyện trực tiếp với "em" kèm mẹo tự gỡ lỗi.

Cặp 12 — Số nguyên âm, Lớp 6
Trước: "Muốn trừ hai số nguyên, ta cộng số bị trừ với số đối của số trừ: $a - b = a + (-b)$."
Sau: "Bớt đi một số thực ra mang cùng ý nghĩa với việc cộng thêm số đối của nó, nhất là khi ta phải làm việc với các số âm. Nhờ nhìn ra sự tương đương ấy, bạn có thể viết gọn phép trừ thành $a - b = a + (-b)$ rồi tính như phép cộng quen thuộc."
Đã sửa: Đưa câu dẫn mềm lý giải bản chất trước công thức, giữ nguyên hoàn toàn đẳng thức $a - b = a + (-b)$.

Cặp 13 — Tam giác bằng nhau, Lớp 7
Trước: "Xét hai tam giác $ABC$ và $DEF$, ta có ba yếu tố bằng nhau nên chúng bằng nhau theo trường hợp c.g.c."
Sau: "Trước khi viết lời chứng minh cho hai tam giác $ABC$ và $DEF$, bạn nhớ liếc lại vị trí góc bằng nhau: nó phải nằm xen giữa đúng hai cặp cạnh đang xét thì ta mới dùng được trường hợp c.g.c."
Đã sửa: Thêm lời nhắc về điều kiện cốt lõi "xen giữa" để học sinh tránh bẫy, giữ nguyên kí hiệu tam giác.

Cặp 14 — Phương trình chứa ẩn ở mẫu, Lớp 8
Trước: "Bước 1: Tìm điều kiện xác định. Nếu quên bước này sẽ bị trừ điểm."
Sau: "Ngay ở bước đầu tiên, bạn dành vài giây tìm điều kiện xác định trước nhé. Không phải để tránh mất điểm đâu, mà để chắc chắn nghiệm bạn vất vả tìm được thực sự khiến phân thức có nghĩa khi thay ngược vào đề."
Đã sửa: Bỏ giọng dọa trừ điểm, thay bằng lí do toán học thực chất giúp học sinh chủ động nhớ bước này.

Cặp 15 — Phương trình bậc hai, Lớp 9 (Biệt thức $\Delta$)
Trước: "Nếu $\Delta \lt 0$ thì phương trình vô nghiệm."
Sau: "Khi $\Delta \lt 0$, dưới dấu căn bậc hai là một số âm nên không có số thực nào thỏa mãn. Vì vậy phương trình vô nghiệm trên tập số thực."
Đã sửa: Mở rộng câu kết luận khô khan thành một câu giải thích gọn về nguồn gốc căn bậc hai âm, giữ nguyên điều kiện và kí hiệu.

Cặp 16 — Hàm số bậc hai, Lớp 10
Trước: "Đồ thị hàm số $y = ax^2 + bx + c$ ($a \neq 0$) là một parabol có đỉnh $I\left(-\frac{b}{2a}; -\frac{\Delta}{4a}\right)$."
Sau: "Khi vẽ hàm số $y = ax^2 + bx + c$ ($a \neq 0$), điểm đáng chú ý nhất luôn là chỗ đồ thị đổi chiều từ đi xuống sang đi lên (hoặc ngược lại): đó là đỉnh parabol $I\left(-\frac{b}{2a}; -\frac{\Delta}{4a}\right)$."
Đã sửa: Giữ nguyên công thức và điều kiện $a \neq 0$, thêm một hình ảnh hình học ngắn gọn để tọa độ đỉnh trở nên có hồn.

Cặp 17 — Xác suất, Lớp 11
Trước: "Hai biến cố độc lập khi việc xảy ra biến cố này không ảnh hưởng đến biến cố kia."
Sau: "Nói giản dị thì hai biến cố độc lập giống như hai người không hề nhìn bài nhau: chuyện biến cố này xảy ra hay không cũng không làm thay đổi khả năng xảy ra của biến cố kia."
Đã sửa: Thêm một phép ví von ngắn, vừa sức trước định nghĩa chính xác để khái niệm trừu tượng dễ nắm bắt hơn.

Cặp 18 — Đạo hàm và tính đơn điệu, Lớp 12
Trước: "Hàm số đồng biến trên khoảng $K$ khi $f'(x) \gt 0$ với mọi $x \in K$."
Sau: "Nếu bạn hình dung đạo hàm như độ dốc của đường cong tại từng điểm, dấu dương $f'(x) \gt 0$ trên khoảng $K$ chính là dấu hiệu cho thấy hàm số đang leo dốc — tức là đồng biến trên khoảng đó."
Đã sửa: Nối biểu thức giải tích với trực giác hình học về "độ dốc", giúp học sinh thấy điều kiện thật tự nhiên.

Cặp 19 — Thống kê, Lớp 10–12
Trước: "Số trung bình dễ bị ảnh hưởng bởi giá trị bất thường."
Sau: "Chỉ một con số cao vọt bất thường trong cả bảng dữ liệu cũng đủ kéo số trung bình lệch hẳn lên trên. Vì thế, bạn đừng chỉ tin vào số trung bình mà quên nhìn xem dữ liệu trải đều hay chụm lại."
Đã sửa: Thay câu nhận xét trừu tượng bằng một tình huống trực quan dễ thấy để người học nhớ cảnh giác khi đọc thống kê.

Cặp 20 — Phản hồi :::quiz khi làm đúng
Trước: "Chính xác! Bạn giỏi lắm!"
Sau: "Đúng rồi. Bạn đã nhớ giữ đúng điều kiện mẫu khác $0$ trước khi rút gọn nên tránh được bẫy hay gặp nhất của câu này."
Đã sửa: Bỏ dấu chấm than dồn dập và lời khen chung chung, chuyển sang ghi nhận đúng bước suy nghĩ học sinh vừa làm tốt.

Cặp 21 — Phản hồi :::quiz khi làm sai
Trước: "Sai rồi! Hãy đọc lại lí thuyết và thử lại."
Sau: "Chưa khớp ở bước cuối, nhưng bạn đã chọn đúng công thức rồi. Bạn thử kiểm tra lại dấu ở phép nhân phân phối xem có con số nào vừa đổi dấu sót không nhé."
Đã sửa: Ghi nhận phần đã đúng trước, chỉ rõ vùng cần rà soát để gợi hướng chứ không trách hay đẩy học sinh về lại từ đầu.

Cặp 22 — Trang phụ huynh
Trước: "Phụ huynh không nên mắng con khi con làm sai bài tập Toán."
Sau: "Khi thấy con làm sai một bài vốn khá quen tay, hẳn bố mẹ cũng khó tránh cảm giác sốt ruột. Nhưng nếu giữ được một nhịp thở bình tĩnh lúc ấy, câu hỏi 'Mình cùng xem lại chỗ nào vừa đi lệch nhé?' sẽ giúp con mở lòng hơn nhiều so với lời trách."
Đã sửa: Bỏ giọng giáo huấn "không nên", thay bằng sự đồng cảm thật lòng với tâm lí bố mẹ và đưa sẵn một câu nói dùng được ngay.

Cặp 23 — Trang giáo viên
Trước: "Trang này cung cấp bộ đề kiểm tra miễn phí, đa dạng, chất lượng cao cho quý thầy cô tham khảo."
Sau: "Thầy cô có thể tải thẳng bộ đề kèm hướng dẫn chấm từng ý ở đây để dùng cho tiết ôn tập cuối chương, không cần mất thêm thời gian chỉnh lại định dạng."
Đã sửa: Bỏ tính từ quảng cáo sáo rỗng ("đa dạng, chất lượng cao"), đi thẳng vào công dụng thực tế giúp tiết kiệm thời gian đứng lớp.

Cặp 24 — Chữ trên giao diện / Trang tiện ích
Trước: "Nhấn vào nút bên dưới để tạo ra một tờ giấy kẻ ô vuông PDF phục vụ cho việc in ấn và luyện tập Toán hình học tại nhà."
Sau: Câu dẫn (một dòng): "Chọn cỡ ô bạn cần rồi tải bản in sạch gọn." — Nút bấm: "Tải PDF giấy kẻ ô"
Đã sửa: Rút gọn tối đa câu chữ giao diện để trang đơn giản, nhẹ mắt và bấm dùng được ngay.

Cặp 25 — Trang tiếng Anh (AP Calculus / Giải tích)
Trước: "Do not forget $+C$ when finding an indefinite integral."
Sau: "Don't forget the $+C$ at the end of an indefinite integral: because the derivative of any constant vanishes, infinitely many curves share the same slope rule."
Đã sửa: Thay mệnh lệnh cụt bằng lời nhắc kèm lí do toán học ngắn gọn, tự nhiên như giáo viên bản ngữ giảng.

Cặp 26 — Trang tiếng Anh (SAT / Gợi ý đọc đề)
Trước: "Read the question carefully and solve for $2x$, not $x$."
Sau: "Watch the very last line of the question — it asks for $2x$, not $x$, which is a classic spot where strong solvers slip when rushing."
Đã sửa: Bỏ giọng nhắc bài học sinh ("Read carefully"), đồng cảm với tốc độ làm bài và chỉ đúng chỗ bẫy.

================================================================================
6.5. QUY TẮC RIÊNG CHO TỪNG LOẠI TRANG
================================================================================

- Bài học:
  + Mở bài ("Học bài này để làm gì?"): Được viết tâm tình nhất (2–4 câu), bắt đầu bằng tình huống quen hoặc câu hỏi khiến học sinh tò mò.
  + Mục tiêu (:::goals): Ngắn, rõ từng gạch đầu dòng bằng động từ hành động cụ thể (hiểu vì sao, tự tính được, nhận ra lỗi). Không tâm tình dài dòng trong ô này.
  + Phần giải thích & ví dụ (:::example): Câu dẫn vào định nghĩa/công thức ấm áp; bản thân định nghĩa, định lí và quy tắc phải gọn và chuẩn xác tuyệt đối. Phần giải biến đổi thêm đúng những câu ngắn nối ý "vì sao".
  + Ô lưu ý lỗi sai (:::warning, :::tip): Nói bình tĩnh, thừa nhận rằng nhiều bạn cũng dễ vướng như vậy, rồi chỉ ra cách kiểm tra hoặc hình ảnh đối chiếu.
  + Tóm tắt: Cực gọn, dễ quét lại bằng mắt trong 10 giây; ưu tiên 3–5 ý chốt.
  + "Câu chuyện toán học": Viết giàu chất tự sự nhất trên trang, nhưng chỉ kể câu chuyện lịch sử hoặc tình huống đã xác thực, tuyệt đối không bịa giai thoại.
  + Lời kết: 2–3 câu lắng đọng, khen sự kiên nhẫn của người tự học và khép lại nhẹ nhàng (có thể gợi nhẹ bài kế tiếp).

- Cẩm nang ôn tập theo chủ đề: Mở bài nối toàn bộ mạch kiến thức bằng một bức tranh chung; mỗi mục nhỏ có đúng 1 câu dẫn định vị "khi nào dùng cách này"; cuối cẩm nang thêm một lời dặn nhẹ khi ôn trước giờ làm bài, không gây căng thẳng.

- Đề luyện và lời giải (:::exercise): Đề bài phải giữ trung tính, chính xác, không pha cảm xúc hay câu đố mẹo. Sự ấm áp chỉ đặt ở lời dẫn trước bộ đề (1–2 câu) và bên trong lời giải: sau các bước biến đổi không hiển nhiên, thêm một mệnh đề ngắn giải thích "vì sao làm vậy", và cuối bài thêm 1 câu nhắc lỗi hay gặp nếu bài thực sự có bẫy.

- Phản hồi khi làm đúng hoặc sai (:::quiz): Khi đúng, khen cụ thể bước tư duy hay lựa chọn thông minh thay vì "Giỏi lắm!"; khi sai, chỉ ra phần đã làm được (nếu có) rồi gợi một hướng nhỏ để học sinh tự sửa ở lần sau, không trách móc, giúp các em nhìn thấy mình đang tiến bộ qua từng lượt thử.

- Trang tiện ích và chữ trên giao diện: Ưu tiên tuyệt đối sự đơn giản, dễ hiểu, dễ dùng. Nút bấm chỉ 2–5 từ; nhãn ô nhập 1–3 từ; hướng dẫn dùng dạng từng ý siêu ngắn. Toàn công cụ chỉ nên có tối đa 1 câu dẫn ấm áp đặt gọn trên đầu nếu thực sự giúp người mới hiểu nhanh mục đích.

- Trang cho phụ huynh: Đồng hành, bênh vực sự phát triển tự nhiên của con trước áp lực điểm số. Mỗi bài nên có ít nhất một gợi ý việc cụ thể làm được ở nhà trong 5–10 phút và một câu thoại mẫu để bố mẹ mở lời tự nhiên.

- Trang cho giáo viên: Trân trọng bằng cách tiết kiệm thời gian cho thầy cô. Mở đầu nói thẳng trang này có gì, phù hợp lớp nào, tải/in ra sao; các ghi chú sư phạm viết ngắn gọn, thực dụng để thầy cô lướt qua 15 giây là dùng được ngay trên lớp.

- Trang tiếng Anh: Phải viết như người bản ngữ tự nhiên nghĩ ra, không bám cấu trúc câu tiếng Việt để dịch từng từ. Vẫn giữ câu đủ nhịp, đủ tình cảm (không rút gọn thành chỉ lệnh cụt kiểu robot), đồng thời chuẩn hóa thuật ngữ theo từng kì thi (SAT, IGCSE, A-level, AP, IB, Olympiad) khi viết ở mảng ôn thi quốc tế.

================================================================================
6.6. NHỮNG ĐIỀU CẦN TRÁNH
================================================================================

1. Sến hoặc ủy mị: Khiến lời văn nặng nề, gượng gạo và thiếu tự nhiên trước học sinh lớn.
   Ví dụ xấu: "Mỗi con số đều mang trong mình một nhịp đập yêu thương đang chờ bạn vỗ về khám phá."
2. Sáo rỗng: Ca ngợi chung chung không đem lại thông tin hay cảm xúc thật.
   Ví dụ xấu: "Toán học thật tuyệt vời và vô cùng hữu ích trong cuộc sống của chúng ta."
3. Dồn dấu chấm than: Tạo cảm giác la hét hoặc phấn khích giả tạo. Tối đa 1 dấu chấm than cho cả một đoạn dài (nếu có), và ưu tiên dấu chấm dịu dàng.
   Ví dụ xấu: "Cùng bắt đầu ngay nào!! Bạn chắc chắn sẽ làm được!! Cố lên nhé!!"
4. Hứa hẹn "dễ ợt": Khiến học sinh tự nghĩ mình kém cỏi mỗi lần không giải ra ngay.
   Ví dụ xấu: "Dạng bài này cực kì dễ, chỉ nhìn qua 5 giây là ai cũng làm ra ngay thôi."
5. So sánh với bạn khác: Bơm thêm mặc cảm và phá hỏng môi trường tự học an toàn.
   Ví dụ xấu: "Các bạn học khá thường xong bước này trong một phút; bạn nhớ đừng để thua kém."
6. Dọa thi cử, dọa điểm kém: Đẩy học sinh từ tò mò sang lo âu.
   Ví dụ xấu: "Nếu không thuộc lòng công thức này, chắc chắn vào phòng thi bạn sẽ mất điểm oan."
7. Bịa chuyện cá nhân hay số liệu nghiên cứu: Làm mất độ tin cậy nghiêm trọng của trang giáo dục.
   Ví dụ xấu: "Theo một nghiên cứu mới đây, 92% học sinh đều sai ở bước này, giống hệt cô cháu gái của mình hồi năm ngoái."
8. Câu dài lê thê nhiều tầng dấu phẩy: Gây hụt hơi và làm lu mờ chính ý toán đang giảng.
   Ví dụ xấu: "Khi bạn tính đạo hàm, nếu thấy nó bằng không, dù bạn tưởng đó là cực trị, nhưng vì có thể nó không đổi dấu, nên bạn vẫn cần kẻ bảng biến thiên trước."
9. Lời văn kiểu máy móc của AI: Những cụm mở đầu và chuyển đoạn vô hồn xuất hiện tràn lan trên mạng.
   Ví dụ xấu: "Trong thế giới hiện đại không ngừng đổi thay, việc nắm vững phân số là vô cùng thiết yếu. Hãy cùng khám phá ngay sau đây!" (Tiếng Anh: "Let's dive in!", "It's worth noting that...")
10. Biểu tượng cảm xúc trong bài học: Làm nhiễu mắt bên cạnh công thức và tạo cảm giác kém nghiêm túc với trang học Toán dài hạn.
   Ví dụ xấu: "Nhớ kiểm tra điều kiện mẫu khác 0 nhé! 🎯🔥✨"
11. Chữ trên giao diện dài dòng: Phá vỡ sự tối giản, che mất nút thao tác trên màn hình điện thoại nhỏ.
   Ví dụ xấu: Trên một nút tải tệp: "Bấm vào đây để tải xuống ngay tờ giấy kẻ ô vuông chất lượng cao giúp bạn học tốt hơn."

================================================================================
6.7. LIỀU LƯỢNG: VIẾT ĐỦ ẤM MÀ TRANG VẪN GỌN
================================================================================

- Bài học hoàn chỉnh: 1 đoạn mở bài (2–4 câu); đúng 1 câu dẫn trước mỗi định nghĩa, định lí hoặc quy tắc mới; 1–2 câu giải thích "vì sao" sau mỗi bước biến đổi khó (bỏ qua ở phép cộng trừ hiển nhiên); tối đa 1 câu tâm sự nhỏ trong mỗi mục lớn; 1 lời kết (2–3 câu). Riêng ô :::goals, :::summary giữ khô ráo, sạch ý.
- Cẩm nang ôn tập: 1 đoạn mở bài (2–3 câu); mỗi nhóm chủ đề 1 câu dẫn định hướng; mỗi bẫy sai tối đa 2 câu (1 câu chỉ chỗ dễ vướng, 1 câu gỡ); 1 lời kết (2 câu).
- Đề luyện và lời giải: 0 câu tâm tình trong thân đề bài; 1–2 câu dẫn nhẹ trước toàn bộ đề; trong mỗi lời giải, tối đa 1 câu "vì sao" cho bước mấu chốt và 1 câu nhắc lỗi hay gặp ở cuối.
- Phản hồi :::quiz: Mỗi ô phản hồi chỉ 1–2 câu (1 câu ghi nhận/chỉ đúng điểm vướng, 1 câu gợi hướng hoặc chốt ý tiến bộ).
- Trang tiện ích và giao diện: Tối đa 1 câu dẫn ở đầu trang; nút bấm và nhãn 0 câu tâm tình, chỉ giữ đúng chữ cần để thao tác.
- Trang phụ huynh: Nhịp rộng hơn một chút — mở bài 3–4 câu, mỗi mục 1 đoạn ngắn 3–5 câu kèm 1 câu thoại hoặc 1 hành động cụ thể, lời kết 2–3 câu.
- Trang giáo viên: Tiết chế tối đa — mở bài 1–2 câu, toàn bộ lưu ý thực dụng gói gọn thành gạch đầu dòng ngắn.

================================================================================
6.8. QUY TRÌNH SỬA MỘT TRANG CÓ SẴN (7 BƯỚC CHO TRỢ LÍ AI)
================================================================================

1. Đọc trọn trang và xác định hồ sơ: Chốt rõ 4 thông số: ngôn ngữ (VI hay EN), đối tượng/lớp học (để khóa "em", "bạn", "bố mẹ", "thầy cô" hay "you"), loại trang (trong 8 loại ở mục 6.5), và vị trí nào là đề bài/định nghĩa/UI cần giữ gọn.
2. Đánh dấu những chỗ lệch chuẩn: Quét toàn bài để đánh dấu câu khô kiểu mệnh lệnh, câu bị lặp khuôn (như "Hãy tự làm từng bài trước..."), câu sai xưng hô (nhất là tìm chữ "em" sót lại ở bài lớp 6–12 và "bạn" sót lại ở bài lớp 1–5), câu vượt ngưỡng độ dài hoặc số dấu phẩy (mục 6.3), và câu dính 11 điều cần tránh (mục 6.6).
3. Khoanh vùng bất biến: Ghi nhớ mọi phần tuyệt đối không được chạm vào: toàn bộ con số, dữ kiện đề bài, đáp án, biểu thức đặt trong $...$, tên biến, điều kiện toán học, đường dẫn liên kết và mọi thẻ cú pháp :::goals, :::example, :::warning, :::tip, :::exercise, :::quiz.
4. Viết lại theo đúng liều lượng: Chỉ bổ sung hoặc làm mềm những vị trí được phép ở mục 6.7 (câu mở, câu dẫn, câu "vì sao", ô cảnh báo, phản hồi, lời kết); dùng trạng ngữ, bổ ngữ, định ngữ tiết chế và thay thế các câu lặp bằng biến thể hợp ngữ cảnh.
5. Đối chiếu toàn vẹn Toán học và cú pháp: Soát lại từng dòng vừa sửa với bản gốc để chắc chắn không một con số, dấu cộng trừ, điều kiện xác định, đáp án hay cặp dấu $...$ nào bị biến dạng, đồng thời không vô tình thêm ví dụ mới có con số chưa được kiểm chứng.
6. Kiểm tra đồng nhất song ngữ Việt – Anh: Nếu trang có cả hai bản, đối chiếu từng cặp ý để chắc chắn cùng nội dung toán học, cùng điều kiện và cùng tinh thần ấm áp — nhưng kiểm tra rằng bản tiếng Anh đọc lên vẫn trôi chảy kiểu bản ngữ chứ không mang dấu vết dịch từng chữ.
7. Tự chấm điểm và rà bảng kiểm: Chấm trang theo thang 1–5 ở mục 6.9 và trả lời toàn bộ câu hỏi ở mục 6.10. Nếu điểm dưới 4 hoặc còn bất kì câu "Không" nào, quay lại sửa đúng đoạn đó rồi mới giao bản cuối.

================================================================================
6.9. THANG CHẤM CHẤT LƯỢNG VĂN PHONG (1–5)
================================================================================

- Mức 1 — Khô như văn bản hành chính: Toàn mệnh lệnh cộc lốc, thiếu câu dẫn, xưng hô lẫn lộn, lặp khuôn dày đặc, đọc lên có cảm giác đang xem quy chế thi hoặc bản chép thô từ sách cũ.
- Mức 2 — Đúng nhưng rời rạc, lạnh lẽo: Kiến thức rõ nhưng gần như không có giải thích "vì sao", các ô lỗi sai nghe như lời răn đe, hoặc dính từ sáo rỗng và mùi dịch máy.
- Mức 3 — Sạch sẽ, dễ đọc nhưng chưa có hồn: Xưng hô ổn, không sai sót nghiêm trọng, nhưng câu vẫn đều đều một kiểu, ít trạng ngữ gợi cảnh, thiếu khoảnh khắc đồng cảm khi gặp chỗ khó, hoặc câu còn quá dài ở vài đoạn.
- Mức 4 — Ấm áp, tự nhiên, gọn gàng (ngưỡng tối thiểu để đăng): Đúng xưng hô toàn trang cả ở đầu mục nhỏ, có câu dẫn và giải thích "vì sao" đúng liều lượng, nhịp câu dễ thở, không dính lỗi cần tránh, bảo toàn trọn vẹn số liệu và cú pháp.
- Mức 5 — Sâu sắc, truyền cảm hứng mà vẫn thanh thoát: Đọc lên như đang nghe một người thầy tận tụy giảng riêng bên cạnh: mở đầu gợi tò mò tự nhiên, chuyển ý mượt, ví von đắt giá, lỗi sai được gỡ nhẹ nhàng, lời kết lắng lại cảm giác tiến bộ — mà định nghĩa, đề bài và giao diện vẫn sắc gọn, tối giản.

(Lưu ý riêng cho trang tiện ích và giao diện: chấm mức 4–5 dựa trên độ rõ, ngắn, dễ bấm và 1 câu dẫn duy nhất nếu cần; không cộng điểm cho việc thêm trạng ngữ vào nút bấm.)

================================================================================
6.10. BẢNG KIỂM CUỐI CÙNG TRƯỚC KHI ĐĂNG (18 CÂU CÓ/KHÔNG)
================================================================================

1. Xưng hô đã nhất quán 100% ở cả nội dung lẫn mọi đầu mục nhỏ (lớp 1–5 là "em", lớp 6–12 là "bạn", phụ huynh là "bố mẹ/con", giáo viên là "thầy cô", tiếng Anh là "you") chưa? (Có / Không)
2. Mọi con số, dữ kiện đề bài, đáp án, điều kiện và công thức trong $...$ có giữ nguyên y hệt bản gốc không? (Có / Không)
3. Toàn bộ thẻ cú pháp riêng của trang (:::goals, :::example, :::warning, :::tip, :::exercise, :::quiz…) có còn nguyên vẹn không? (Có / Không)
4. Mọi câu giải thích đều nằm gọn trong giới hạn độ dài (lớp 1–5 tối đa 18 từ, lớp 6–12 và EN tối đa 26 từ, phụ huynh tối đa 28 từ) chưa? (Có / Không)
5. Có tránh được những câu chứa từ 3 dấu phẩy trở lên không phải dạng liệt kê ngắn chưa? (Có / Không)
6. Có ít nhất một điểm giải thích "vì sao" hoặc trực giác dễ hình dung trước những quy tắc/bước biến đổi khó không? (Có / Không)
7. Bản thân định nghĩa, định lí, công thức và đề bài có còn ngắn gọn, trung tính, chính xác không? (Có / Không)
8. Đã thay thế các câu nhắc rập khuôn (như "Hãy tự làm từng bài trước..." hoặc "Check your thinking.") bằng câu tự nhiên, hợp ngữ cảnh chưa? (Có / Không)
9. Phản hồi :::quiz khi đúng có khen cụ thể bước làm, và khi sai có gợi hướng nhẹ nhàng mà không trách móc không? (Có / Không)
10. Không còn câu nào dọa điểm kém, dọa thi cử, so sánh với bạn khác hay hứa hẹn "dễ ợt" chứ? (Có / Không)
11. Không còn câu sến, ủy mị, sáo rỗng ("Toán học thật tuyệt vời!") hay dấu hiệu văn phong AI rập khuôn chứ? (Có / Không)
12. Không còn chuỗi dấu chấm than liên tiếp và không có biểu tượng cảm xúc nào trong bài học chứ? (Có / Không)
13. Không có câu chuyện cá nhân hay số liệu nghiên cứu nào bị tự bịa thêm chứ? (Có / Không)
14. Trang có tuân thủ đúng liều lượng ở mục 6.7 — đủ ấm mà không biến bài học thành văn bản dài dòng không? (Có / Không)
15. Nút bấm, nhãn và mô tả trên trang tiện ích (nếu có) có thật ngắn, đơn giản, dễ dùng không? (Có / Không)
16. Nếu có bản tiếng Anh, văn phong đã trôi chảy như người bản ngữ viết thay vì dịch từng chữ từ tiếng Việt chưa? (Có / Không)
17. Đọc to lên thành tiếng (hoặc tự rà nhịp ngắt nghỉ), bài viết có trôi mượt, không xếp 3 câu dài liên tiếp không? (Có / Không)
18. Tự chấm theo thang mục 6.9, trang này có đạt từ 4/5 điểm trở lên không? (Có / Không)

Chỉ cần cả 18 câu đều trả lời Có, trang đã sẵn sàng để đồng hành cùng người học trên Lemonmath.com.