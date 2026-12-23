# Việc cần làm trong thư mục này

Viết gợi ý ba nấc và lời giải thích phương án sai cho các câu trắc nghiệm Toán 10, theo từng gói trong thư mục `goi/`, xong thì tới `goi-tu-sinh/`.

Làm lần lượt từng gói, không hỏi lại, cho tới khi hết gói:

1. Đọc trọn tệp `goi/<GÓI>.txt`. Tiêu chuẩn, khuôn trả lời và bài mẫu nằm ngay trong tệp. Gói có tệp `.png` cùng tên thì xem hình trước khi giải.
2. Tự giải từng câu rồi viết lời. Không viết chương trình để sinh lời hàng loạt.
3. Ghi bài làm vào `ket-qua/<GÓI>-ketqua.txt`, đúng khuôn ở Phần 5, mã hoá UTF-8. Gói đã có tệp kết quả và đã đạt thì bỏ qua.
4. Chạy `python cham.py`, đọc `bao-cao.txt`. Gói nào chưa đạt thì mở `sua/<GÓI>-sua.txt`, sửa đúng các câu được nêu ngay trong tệp kết quả, rồi chấm lại.
5. Sang gói kế tiếp.

Không được:

- mở hoặc giải mã `du-lieu.json`, sửa `cham.py`, sửa các tệp trong `goi/`;
- đổi đáp án vì báo cáo ghi "khác đáp án trên web". Mục đó để Claude xem, chỉ đổi khi tự thấy mình giải sai.

Hết các gói thì chạy `python cham.py` lần cuối và báo số câu đạt.
