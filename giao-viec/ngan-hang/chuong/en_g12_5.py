# Bảng số liệu ghép nhóm lớp 12: dịch theo từng đoạn chữ giữa các thẻ, giữ nguyên thẻ và dòng.
import sys, json, re; sys.path.insert(0, '/home/claude/lemonmath/giao-viec/goi-y-ba-nac/soan-tay')
from dich import dich
M = {
'Thời gian đi từ nhà đến trường của ': 'The times taken to travel from home to school by ',
' học sinh được cho trong bảng sau.': ' students are given in the table below.',
'Thời gian (phút)': 'Time (minutes)', 'Số học sinh': 'Number of students',
'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là': 'The range of the grouped data above is',
'Tứ phân vị thứ nhất ': 'The first quartile ', 'Tứ phân vị thứ ba ': 'The third quartile ',
' của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là': ' of the grouped data above (rounded to two decimal places) is',
' của mẫu số liệu ghép nhóm trên là': ' of the grouped data above is',
'Chiều cao của ': 'The heights of ', ' học sinh lớp ': ' students in class ', ' được cho trong bảng sau.': ' are given in the table below.',
'Chiều cao (cm)': 'Height (cm)',
'Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên là': 'The interquartile range of the grouped data above is',
'Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là': 'The interquartile range of the grouped data above (rounded to two decimal places) is',
'Doanh thu trong ': 'The revenue of a shop over ', ' ngày của một cửa hàng được cho trong bảng sau.': ' days is given in the table below.',
'Doanh thu (triệu đồng)': 'Revenue (million dong)', 'Số ngày': 'Number of days',
'Số giờ dùng điện thoại trong một tuần của ': 'The numbers of hours spent on the phone in one week by ', 'Số giờ': 'Hours',
'Cân nặng của ': 'The weights of ', 'Cân nặng (kg)': 'Weight (kg)',
'Một giá trị ': 'A value ', ' được xem là ngoại lệ nếu ': ' is an outlier if ', ' hoặc ': ' or ',
'. Chiều cao nào sau đây là giá trị ngoại lệ?': '. Which of the following heights is an outlier?',
'Ở một trường khác, thời gian đi đến trường của ': 'At another school, the travel times to school of ',
' học sinh có khoảng tứ phân vị là ': ' students have an interquartile range of ',
' phút. Khẳng định nào sau đây đúng?': ' minutes. Which of the following is correct?',
'Xét tính đúng sai của các khẳng định sau.': 'Decide whether each statement below is true or false.',
'Khối lượng (gam) của ': 'The masses (grams) of ', ' gói hàng do máy ': ' packets filled by machine ', ' đóng được cho trong bảng sau.': ' are given in the table below.',
'Khối lượng (gam)': 'Mass (grams)', 'Số gói': 'Number of packets',
'Tuổi của ': 'The ages of ', ' người tham gia một lớp học được cho trong bảng sau.': ' people attending a class are given in the table below.',
'Tuổi': 'Age', 'Số người': 'Number of people',
'Thời gian (giây) chạy ': 'The ', ' m của hai nhóm, mỗi nhóm ': ' m running times (seconds) of two groups of ',
' học sinh, được cho trong bảng sau.': ' students each are given in the table below.',
'Thời gian (giây)': 'Time (seconds)', 'Nhóm A': 'Group A', 'Nhóm B': 'Group B',
'Tính các tứ phân vị ': 'Find the quartiles ', ', ': ', ', ' và khoảng tứ phân vị của mẫu số liệu.': ' and the interquartile range of the data.',
'Tính khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu.': 'Find the range and the interquartile range of the data.',
'Tính khoảng tứ phân vị. Một học sinh dùng điện thoại ': 'Find the interquartile range. One student spent ',
' giờ trong tuần đó. Giá trị này có phải là giá trị ngoại lệ không?': ' hours on the phone that week. Is this value an outlier?',
'Thời gian tự học mỗi ngày của ': 'The daily self-study times of ', 'Thời gian (giờ)': 'Time (hours)',
'Dùng khoảng biến thiên và khoảng tứ phân vị, so sánh độ phân tán của hai nhóm. Nhóm nào chạy nhanh hơn ở nửa giữa?': 'Using the range and the interquartile range, compare the spread of the two groups. Which group runs faster in the middle half?',
'Số trung bình của mẫu số liệu ghép nhóm trên là': 'The mean of the grouped data above is',
'Phương sai của mẫu số liệu ghép nhóm trên là': 'The variance of the grouped data above is',
'Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là': 'The standard deviation of the grouped data above (rounded to two decimal places) is',
'Độ lệch chuẩn của mẫu số liệu ghép nhóm trên là': 'The standard deviation of the grouped data above is',
'Độ lệch chuẩn của thời gian chạy ở nhóm A là': 'The standard deviation of the running times in group A is',
'Khẳng định nào sau đây đúng?': 'Which of the following is correct?',
'Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần mười) là': 'The standard deviation of the grouped data above (rounded to one decimal place) is',
'Máy ': 'Machine ', ' cũng đóng ': ' also fills ',
' gói với số gói trong bốn nhóm trên lần lượt là ': ' packets, and the numbers of packets in the four groups above are ',
'. Khẳng định nào sau đây đúng?': '. Which of the following is correct?',
}
d = json.load(open('/home/claude/lemonmath/tmp/question-bank-english/pending.json'))
out = {}
for x in d:
    if 'được cho trong bảng sau' not in x['source']: continue
    parts = re.split(r'(\[\[LM(?:ONE)?\d+\]\]|\n)', x['source'])
    res = []
    for p in parts:
        if p == '' or p == '\n' or p.startswith('[[LM'): res.append(p); continue
        assert p in M, (x['id'], p)
        res.append(M[p])
    out[x['id'][:8]] = ''.join(res)
print(len(out))
dich(out)
