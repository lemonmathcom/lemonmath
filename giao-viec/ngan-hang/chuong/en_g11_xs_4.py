import sys, json; sys.path.insert(0, '/home/claude/lemonmath/giao-viec/goi-y-ba-nac/soan-tay')
from dich import dich
src = {x['id'][:8]: x['source'] for x in json.load(open('/home/claude/lemonmath/tmp/question-bank-english/pending.json'))}
def tr(k, pairs):
    s = src[k]
    for a, b in pairs:
        assert a in s, (k, a); s = s.replace(a, b)
    return s
TFQ = ('Xét tính đúng sai của các khẳng định sau.', 'Decide whether each of the following statements is true or false.')
D = {
'009bc2e4': "[[LM0]]The data have [[LM1]] classes, each of width [[LMONE2]].[[LM3]]\n",
'85827dfb': "[[LM0]][[LM1]] students study on their own for less than [[LM2]] hours a day.[[LM3]]\n",
'4d4267be': "[[LM0]]a) True. b) True. c) True: [[LM1]]. d) False: the number of students studying less than [[LM2]] hours is [[LM3]].[[LM4]]\n",
'62bfcba8': "[[LM0]]The number of books each student reads in a year is grouped into the classes [[LM1]], [[LM2]], [[LM3]], [[LM4]] with cumulative frequencies [[LM5]], [[LM6]], [[LM7]], [[LM8]]. Decide whether each of the following statements is true or false.[[LM9]]\n",
'eaecf889': "[[LM0]]The frequency of the class [[LM1]] is [[LM2]].[[LM3]]\n",
'17ac5322': "[[LM0]][[LM1]] students read [[LM2]] books or more.[[LM3]]\n",
'46175009': "[[LM0]]The class [[LM1]] has the largest frequency.[[LM2]]\n",
'4368ddcb': "[[LM0]]The class frequencies are [[LM1]], [[LM2]], [[LM3]], [[LM4]]. a) True. b) False: [[LM5]] is the cumulative frequency; the frequency is [[LM6]]. c) False: the number of students reading [[LM7]] books or more is [[LM8]]. d) True.[[LM9]]\n",
'5cd6e5db': "[[LM0]]The class “[[LM1]]–[[LM2]]” is adjusted to the half-open interval [[LM3]].[[LM4]]\n",
'722d24a0': "[[LM0]]The midpoint of the class “[[LM1]]–[[LM2]]” is [[LM3]].[[LM4]]\n",
'c768d090': "[[LM0]]After adjustment, the classes all have the same width.[[LM1]]\n",
'bbfbe407': "[[LM0]]The proportion of students scoring [[LM1]] or more is greater than [[LM2]].[[LM3]]\n",
'5c4ade4c': "[[LM0]]a) True. b) True: the class “[[LM1]]–[[LM2]]” is [[LM3]]. c) False: the class “[[LM4]]–[[LM5]]” becomes [[LM6]] with width [[LM7]], while the other classes have width [[LM8]]. d) False: [[LM9]].[[LM10]]\n",
'9d03c6ff': "[[LM0]]The lifetimes of [[LM1]] light bulbs are grouped with these relative frequencies: the class [[LM2]] hours makes up [[LM3]], [[LM4]] makes up [[LM5]], [[LM6]] makes up [[LM7]] and [[LM8]] makes up [[LM9]]. Decide whether each of the following statements is true or false.[[LM10]]\n",
'd464740f': "[[LM0]][[LM1]] bulbs have a lifetime from [[LM2]] hours to under [[LM3]] hours.[[LM4]]\n",
'290b97b0': "[[LM0]][[LM1]] of the bulbs have a lifetime under [[LM2]] hours.[[LM3]]\n",
'70593a48': "[[LM0]][[LM1]] bulbs have a lifetime of [[LM2]] hours or more.[[LM3]]\n",
'09571905': "[[LM0]]a) True: [[LM1]]. b) True: [[LM2]]. c) False: [[LM3]] bulbs. d) True.[[LM4]]\n",
'1a32c863': "[[LM0]]A data set whose smallest value is [[LM1]] and largest value is [[LM2]] is grouped into the classes [[LM3]], [[LM4]], [[LM5]], [[LM6]]. Decide whether each of the following statements is true or false.[[LM7]]\n",
'c42a9b34': "[[LM0]]The data are grouped into [[LM1]] classes.[[LM2]]\n",
'd8780690': "[[LM0]]The value [[LM1]] belongs to the class [[LM2]].[[LM3]]\n",
'370a1005': "[[LM0]]The value [[LM1]] belongs to the last class.[[LM2]]\n",
'd8ac44fb': "[[LM0]]Each class has width [[LMONE1]].[[LM2]]\n",
'80bfb34b': "[[LM0]]a) True: the classes start at [[LM1]]. b) False: [[LM2]] belongs to the class [[LM3]]. c) True. d) True.[[LM4]]\n",
'd8f9df7f': "[[LM0]]On [[LM1]] days the takings were under [[LM2]] million đồng.[[LM3]]\n",
'537e9ca5': "[[LM0]]There were certainly exactly [[LM1]] days with takings greater than [[LM2]] million đồng.[[LM3]]\n",
'98e24dd2': "[[LM0]]Using the class midpoints, the total takings over the [[LM1]] days are estimated at about [[LM2]] million đồng.[[LM3]]\n",
'f8b9b497': "[[LM0]]a) True: [[LM1]]. b) True: [[LM2]]. c) False: the class [[LM3]] may include a day with takings of exactly [[LM4]] million đồng. d) True: [[LM5]].[[LM6]]\n",
'15d75562': "[[LM0]]The masses of [[LM1]] students are grouped into the classes [[LM2]], [[LM3]], [[LM4]], [[LM5]], [[LM6]] (kg) with frequencies [[LM7]], [[LM8]], [[LM9]], [[LM10]], [[LM11]] respectively. Decide whether each of the following statements is true or false.[[LM12]]\n",
'0e06dbc2': "[[LM0]]The number of students weighing [[LM1]] kg or more is less than the number weighing under [[LM2]] kg.[[LM3]]\n",
'1d75f2f3': "[[LM0]]a) False: [[LM1]]. b) True: [[LM2]]. c) False: [[LM3]] students weigh [[LM4]] kg or more and [[LM5]] weigh under [[LM6]] kg. d) True.[[LM7]]\n",
'e63b9e0f': "[[LM0]][[LM1]] cars exceed the speed limit.[[LM2]]\n",
'6c6183e3': "[[LM0]]The proportion of cars exceeding the speed limit is about [[LM1]].[[LM2]]\n",
'0d6305ac': "[[LM0]]If regrouped into the classes [[LM1]], [[LM2]], [[LM3]], the class [[LM4]] has frequency [[LM5]].[[LM6]]\n",
'9555a6b0': "[[LM0]]a) False: there are [[LM1]] cars. b) True: [[LM2]]. c) True: [[LM3]]. d) True: [[LM4]].[[LM5]]\n",
'52c1373e': "[[LM0]]A class [[LM1]] of a grouped data set has midpoint [[LM2]] and width [[LM3]]. Find [[LM4]].[[LM5]]\n",
'833246e3': "[[LM0]]From [[LM1]] and [[LM2]] we get [[LM3]], [[LM4]].[[LM5]]\n",
'066aeaf7': "[[LM0]]A grouped data set has five classes with cumulative frequencies [[LM1]], [[LM2]], [[LM3]], [[LM4]], [[LM5]]. What is the largest class frequency?[[LM6]]\n",
'7b389000': "[[LM0]]The class frequencies are [[LM1]], [[LM2]], [[LM3]], [[LM4]], [[LM5]]. The largest frequency is [[LM6]].[[LM7]]\n",
'c10b488f': "[[LM0]]Integer data from [[LM1]] to [[LM2]] are grouped into classes of width [[LM3]], the first class being [[LM4]]. How many classes are needed?[[LM5]]\n",
'd4516c0f': "[[LM0]]The classes are [[LM1]], [[LM2]], [[LM3]], [[LM4]], [[LM5]], so [[LM6]] classes are needed.[[LM7]]\n",
'c5bb01f1': "[[LM0]]Exam marks are integers. The class of marks from [[LM1]] to [[LM2]] is adjusted to the half-open interval [[LM3]] so that consecutive classes join up. Find [[LM4]].[[LM5]]\n",
'9dce353f': "[[LM0]]The class “[[LM1]]–[[LM2]]” becomes [[LM3]], so [[LM4]].[[LM5]]\n",
'b48d4ca2': "[[LM0]]A data set of size [[LM1]] is grouped into four classes with relative frequencies [[LM2]]; [[LM3]]; [[LM4]] and [[LM5]]. What is the frequency of the last class?[[LM6]]\n",
'b89aa726': "[[LM0]][[LM1]], so the frequency of the last class is [[LM2]].[[LM3]]\n",
'bd2f3fe1': "[[LM0]]Waiting times (minutes) of [[LM1]] customers at a service counter: the class [[LM2]] has [[LM3]] customers, [[LM4]] has [[LM5]], [[LM6]] has [[LM7]] and [[LM8]] has [[LM9]]. What percentage of customers waited [[LM10]] minutes or more?[[LM11]]\n",
'83152261': "[[LM0]]The number of customers who waited [[LM1]] minutes or more is [[LM2]], that is [[LM3]].[[LM4]]\n",
'8137456a': "[[LM0]]Daily water use (litres) of [[LM1]] households: the class [[LM2]] has [[LM3]] households, [[LM4]] has [[LM5]], [[LM6]] has [[LM7]] and [[LM8]] has [[LM9]]. Using the class midpoints, estimate the total water used by the [[LM10]] households that day (in thousands of litres).[[LM11]]\n",
'0bdc0d8e': "[[LM0]][[LM1]] litres, that is [[LM2]] thousand litres.[[LM3]]\n",
'1f88271e': "[[LM0]]A data set of size [[LM1]] is grouped into four classes. The frequencies of the four classes, in order, form a geometric progression with common ratio [[LM2]]. Find the cumulative frequency of the third class.[[LM3]]\n",
'14b00b95': "[[LM0]]Let the frequency of the first class be [[LM1]]. Then [[LM2]], so [[LM3]] and the frequencies are [[LM4]], [[LM5]], [[LM6]], [[LM7]]. The cumulative frequency of the third class is [[LM8]].[[LM9]]\n",
'783e1128': "[[LM0]]The times (minutes) taken by [[LM1]] students to get from home to school are:[[LM2]]\n[[LM3]][[LM4]]; [[LM5]]; [[LM6]]; [[LM7]]; [[LM8]]; [[LM9]]; [[LM10]]; [[LM11]]; [[LM12]]; [[LM13]]; [[LM14]]; [[LM15]]; [[LM16]]; [[LM17]]; [[LM18]]; [[LM19]]; [[LM20]]; [[LM21]]; [[LM22]]; [[LM23]].[[LM24]]\n[[LM25]]Make a grouped frequency table with the classes [[LM26]], [[LM27]], [[LM28]], [[LM29]], [[LM30]] and find the relative frequency of each class.[[LM31]]\n",
'2c16e293': "Frequencies: [[LM0]], [[LM1]], [[LM2]], [[LM3]], [[LMONE4]]; relative frequencies: [[LM5]], [[LM6]], [[LM7]], [[LM8]], [[LM9]].",
'5f9d1015': "[[LM0]]Frequencies: [[LM1]], [[LM2]], [[LM3]], [[LM4]], [[LMONE5]]; relative frequencies: [[LM6]], [[LM7]], [[LM8]], [[LM9]], [[LM10]].[[LM11]]\n",
'3e3d322c': "[[LM0]]Count the values in each class: [[LM1]] contains [[LM2]], [[LM3]], [[LM4]], [[LM5]], [[LM6]], so it has [[LM7]] values; [[LM8]] contains [[LM9]], [[LM10]], [[LM11]], [[LM12]], [[LM13]], [[LM14]], so it has [[LM15]] values; [[LM16]] contains [[LM17]], [[LM18]], [[LM19]], [[LM20]], [[LM21]], so it has [[LM22]] values; [[LM23]] contains [[LM24]], [[LM25]], [[LM26]], so it has [[LM27]] values; [[LM28]] contains only [[LM29]].[[LM30]]\n[[LM31]]Dividing each frequency by [[LM32]] gives the relative frequencies [[LM33]], [[LM34]], [[LM35]], [[LM36]], [[LM37]].[[LM38]]\n",
'd89f4a3b': "[[LM0]]The weekly exercise times of [[LM1]] people are grouped into the classes [[LM2]], [[LM3]], [[LM4]], [[LM5]] (hours) with cumulative frequencies [[LM6]], [[LM7]], [[LM8]], [[LM9]].[[LM10]]\n[[LM11]]a) Find the frequency and relative frequency of each class.[[LM12]]\n[[LM13]]b) How many people exercise [[LM14]] hours a week or more?[[LM15]]\n",
'4ae7095a': "a) Frequencies [[LM0]], [[LM1]], [[LM2]], [[LM3]]; relative frequencies [[LM4]], [[LM5]], [[LM6]], [[LM7]]. b) [[LM8]] people.",
'faee7f6d': "[[LM0]]a) Frequencies [[LM1]], [[LM2]], [[LM3]], [[LM4]]; relative frequencies [[LM5]], [[LM6]], [[LM7]], [[LM8]]. b) [[LM9]] people.[[LM10]]\n",
'3a04e25e': "[[LM0]]a) The frequency of each class is the difference of two consecutive cumulative frequencies: [[LM1]], [[LM2]], [[LM3]], [[LM4]]. Dividing by [[LM5]] gives [[LM6]], [[LM7]], [[LM8]], [[LM9]].[[LM10]]\n[[LM11]]b) People exercising [[LM12]] hours or more are in the last two classes: [[LM13]] people (also equal to [[LM14]]).[[LM15]]\n",
'ae9a27d7': "[[LM0]]Exam marks (integers, on a scale of [[LM1]]) of [[LM2]] students are grouped as follows: the class “[[LMONE3]]–[[LM4]]” has [[LM5]] students, “[[LM6]]–[[LM7]]” has [[LM8]], “[[LM9]]–[[LM10]]” has [[LM11]] and “[[LM12]]–[[LM13]]” has [[LM14]].[[LM15]]\n[[LM16]]a) Rewrite the classes as half-open intervals that join up.[[LM17]]\n[[LM18]]b) Find the midpoint of each class.[[LM19]]\n[[LM20]]c) Do the classes all have the same width?[[LM21]]\n",
'aeb3524e': "a) [[LM0]], [[LM1]], [[LM2]], [[LM3]]. b) [[LM4]]; [[LM5]]; [[LM6]]; [[LM7]]. c) No.",
'3e18e631': "[[LM0]]a) [[LM1]], [[LM2]], [[LM3]], [[LM4]]. b) [[LM5]]; [[LM6]]; [[LM7]]; [[LM8]]. c) No.[[LM9]]\n",
'a3137aa1': "[[LM0]]a) Move each endpoint out by [[LM1]] units: [[LM2]], [[LM3]], [[LM4]], [[LM5]].[[LM6]]\n[[LM7]]b) The midpoint is the middle of each class: [[LM8]]; [[LM9]]; [[LM10]]; [[LM11]].[[LM12]]\n[[LM13]]c) No: the first class has width [[LM14]], and the other three have width [[LM15]].[[LM16]]\n",
}
D['c3484e1e'] = tr('c3484e1e', [('Thời gian tự học mỗi ngày của ', 'The daily self-study times of '), (' học sinh được cho trong bảng sau.', ' students are given in the table below.'), ('Thời gian (giờ)', 'Time (hours)'), ('Số học sinh', 'Number of students'), TFQ])
D['5025f47b'] = tr('5025f47b', [('Điểm kiểm tra (số nguyên từ ', 'Test marks (integers from '), (' đến ', ' to '), (') của ', ') of '), (' học sinh được ghép nhóm như sau.', ' students are grouped as follows.'), ('Điểm[[', 'Mark[['), ('Số học sinh', 'Number of students'), TFQ])
D['4ccc8344'] = tr('4ccc8344', [('Doanh thu mỗi ngày của một quán ăn trong ', 'The daily takings of a restaurant over '), (' ngày được cho trong bảng sau.', ' days are given in the table below.'), ('Doanh thu (triệu đồng)', 'Takings (million đồng)'), ('Số ngày', 'Number of days'), TFQ])
D['2c3822f6'] = tr('2c3822f6', [('Tốc độ của ', 'The speeds of '), (' xe ô tô đi qua một trạm đo được cho trong bảng sau.', ' cars passing a speed checkpoint are given in the table below.'), ('Tốc độ (km/h)', 'Speed (km/h)'), ('Số xe', 'Number of cars'), ('Xe chạy từ ', 'A car travelling at '), (' km/h trở lên được coi là vượt quá tốc độ cho phép. ', ' km/h or more is considered to exceed the speed limit. '), TFQ])
dich(D)
