import sys, json; sys.path.insert(0, '/home/claude/lemonmath/giao-viec/goi-y-ba-nac/soan-tay')
from dich import dich
src = {x['id'][:8]: x['source'] for x in json.load(open('/home/claude/lemonmath/tmp/question-bank-english/pending.json'))}
def tr(k, pairs):
    s = src[k]
    for a, b in pairs:
        assert a in s, (k, a); s = s.replace(a, b)
    return s
D = {
'8f3f52fb': "[[LM0]]At each crossroads on Minh's way to school, the traffic light is green [[LM1]] of the time. Minh passes two crossroads whose lights work independently. The probability that Minh gets a green light at both crossroads is[[LM2]]\n",
'760a7e29': "[[LM0]][[LM1]]. The number [[LM2]] is the probability of not getting green at either crossroads.[[LM3]]\n",
'6373733f': "[[LM0]]Box I contains [[LM1]] red balls and [[LM2]] white balls; box II contains [[LM3]] red balls and [[LMONE4]] white ball. One ball is drawn at random from each box. The probability that both balls are red is[[LM5]]\n",
'c4fc0a44': "[[LM0]]The draws from the two boxes are independent, so the probability is [[LM1]]. The number [[LM2]] is the probability that the two balls have the same colour (red or white).[[LM3]]\n",
'ead363c4': "Combining the addition and multiplication rules",
'9ebdba90': "[[LM0]]An and Bình play chess, and every game has a winner; An wins each game with probability [[LM1]], and the games are independent. They play at most three games, and whoever wins two games first wins the match. The probability that An wins the match is[[LM2]]\n",
'06da9938': "[[LM0]]An wins the match by winning the first two games ([[LM1]]), or by winning one of the first two games and then the third ([[LM2]]). The two cases are mutually exclusive, so the probability is [[LM3]].[[LM4]]\n",
'7d49eb6a': "[[LM0]]Three students work on the same problem independently, solving it with probabilities [[LM1]], [[LM2]] and [[LM3]] respectively. The probability that the problem is solved (at least one student solves it) is[[LM4]]\n",
'b941f6ee': "[[LM0]]The probability that none of the three solves it is [[LM1]]. So the probability that the problem is solved is [[LM2]].[[LM3]]\n",
'865956cd': "[[LM0]]A shooter hits the target with probability [[LM1]] on each shot, and the shots are independent. What is the least number of shots needed so that the probability of at least one hit is greater than [[LM2]]?[[LM3]]\n",
'd16b582e': "[[LM0]]With [[LM1]] shots, the probability of at least one hit is [[LM2]]. We need [[LM3]]. We have [[LM4]] and [[LM5]], so the smallest [[LM6]] is [[LM7]].[[LM8]]\n",
'9a0278dd': "[[LM0]]A fair die is rolled and a fair coin is tossed. The probability that the die shows an even number or the coin shows heads is[[LM1]]\n",
'2a0bded2': "[[LM0]]The two events are independent, each with probability [[LM1]]. The complementary event is “the die shows an odd number and the coin shows tails”, with probability [[LM2]]. So the required probability is [[LM3]].[[LM4]]\n",
'25c2243f': "[[LM0]]A workshop has three machines working independently; the probabilities that each machine runs well during the day are [[LM1]]; [[LM2]] and [[LM3]]. The probability that exactly one machine runs well during the day is[[LM4]]\n",
'e22d8f70': "[[LM0]]A test has [[LM1]] multiple-choice questions, each with [[LM2]] options of which only [[LMONE3]] is correct. A student picks one option at random for each question. The probability that the student answers at least [[LM4]] questions correctly is[[LM5]]\n",
'c2b783ba': "[[LM0]]Exactly [[LM1]] correct: [[LM2]]. All [[LM3]] correct: [[LM4]]. Adding gives [[LM5]].[[LM6]]\n",
'a7085144': "[[LM0]]A and B take turns shooting a ball at a hoop, A first, one ball per turn; whoever scores first wins and the game stops. Each person shoots at most two balls. A scores each shot with probability [[LM1]] and B with probability [[LM2]], and the shots are independent. The probability that A wins is[[LM3]]\n",
'e1a3d7f4': "[[LM0]]A wins by scoring with the first shot ([[LM1]]), or if A misses, B misses and then A scores ([[LM2]]). The probability that A wins is [[LM3]]; [[LM4]] is the probability that B wins.[[LM5]]\n",
'5e8314cd': "[[LM0]]A fire alarm system has [[LM1]] detectors working independently, each detecting a fire with probability [[LM2]]. The system sounds the alarm when at least [[LM3]] detectors detect the fire. The probability that the system sounds the alarm when there is a fire is[[LM4]]\n",
'96be920c': "[[LM0]]Exactly two detectors detect it: [[LM1]]. All three detect it: [[LM2]]. Adding gives [[LM3]].[[LM4]]\n",
'e29f0ad1': "[[LM0]]A fair die is rolled repeatedly, stopping when it shows [[LM1]] dots, with at most [[LM2]] rolls. The probability of having to roll exactly [[LM3]] times is[[LM4]]\n",
'81de513e': "[[LM0]]A third roll is needed exactly when the first two rolls do not show [[LM1]]; the third roll may show anything. The probability is [[LM2]]. The number [[LM3]] only counts the case where the third roll shows [[LM4]].[[LM5]]\n",
'ed6f15ce': "[[LM0]]Two shops do business independently. On a given day, the probabilities that the first and the second shop sell out are [[LM1]] and [[LM2]] respectively. Decide whether each of the following statements is true or false.[[LM3]]\n",
'c1149145': "[[LM0]]The probability that both shops sell out is [[LM1]].[[LM2]]\n",
'd562205c': "[[LM0]]The probability that neither shop sells out is [[LM1]].[[LM2]]\n",
'd09b75b1': "[[LM0]]The probability that exactly one shop sells out is [[LM1]].[[LM2]]\n",
'3aab948f': "[[LM0]]The probability that at least one shop sells out is [[LM1]].[[LM2]]\n",
'52574e1e': "[[LM0]]In grouped data, the class [[LM1]] has width[[LM2]]\n",
'0f9db607': "[[LM0]]The width of the class [[LM1]] is [[LM2]]. On the other hand, [[LM3]] is the class midpoint.[[LM4]]\n",
'9c3992a1': "Classes, class widths and class midpoints",
'81cbb680': "[[LM0]]The class midpoint is the middle of the class: [[LM1]].[[LM2]]\n",
'83f2b8e0': "[[LM0]]The cumulative frequency of a class in grouped data is[[LM1]]\n",
'658dd301': "[[LM0]]the frequency of the class just before it[[LM1]]\n",
'4a6a233f': "[[LM0]]the sum of the frequencies of all classes[[LM1]]\n",
'8cc715d6': "[[LM0]]the sum of the frequencies of that class and the classes before it[[LM1]]\n",
'3251b182': "[[LM0]]the frequency of that class divided by the sample size[[LM1]]\n",
'a6584f73': "[[LM0]]The cumulative frequency of a class is the sum of the frequencies from the first class up to that class. The frequency divided by the sample size is the relative frequency.[[LM1]]\n",
'eb6d8282': "Frequency, relative frequency and cumulative frequency",
'b7ad1908': "[[LM0]]A data set is grouped into the classes [[LM1]], [[LM2]], [[LM3]], [[LM4]]. Which class does the value [[LM5]] belong to?[[LM6]]\n",
'23f67f28': "[[LM0]]none of the classes[[LM1]]\n",
'4cb4d31a': "[[LM0]]The class [[LM1]] does not contain its right endpoint [[LM2]], while the class [[LM3]] contains its left endpoint [[LM4]]. So [[LM5]] belongs to the class [[LM6]].[[LM7]]\n",
'396e3f5f': "[[LM0]]The sample size is [[LM1]], so the relative frequency of the class [[LM2]] is [[LM3]].[[LM4]]\n",
'a4698bf2': "[[LM0]]Students shorter than [[LM1]] cm are in the two classes [[LM2]] and [[LM3]]: [[LM4]] students.[[LM5]]\n",
'f6bbd48f': "Reading and reasoning from a grouped table",
'4c5161f8': "[[LM0]]Times (minutes) that are integers from [[LM1]] to [[LM2]] are grouped into classes of width [[LM3]], the first class being [[LM4]]. The number of classes needed is[[LM5]]\n",
'2fa34948': "[[LM0]]The classes are [[LM1]], [[LM2]], [[LM3]], [[LM4]], [[LM5]], [[LM6]]; the last class contains the values from [[LM7]] to [[LM8]]. So [[LM9]] classes are needed.[[LM10]]\n",
'14d48807': "[[LM0]]The data are integers. The class of integers from [[LM1]] to [[LM2]] is adjusted to which half-open interval so that consecutive classes join up?[[LM3]]\n",
'1eb58528': "[[LM0]]Move each endpoint out by [[LM1]] units: the class “[[LM2]]–[[LM3]]” becomes [[LM4]]. Then the next class “[[LM5]]–[[LM6]]” is [[LM7]], which joins the previous one.[[LM8]]\n",
'be8661c4': "Adjusting classes for integer data",
'c8b99e00': "[[LM0]]A grouped data set has four classes with cumulative frequencies [[LM1]], [[LM2]], [[LM3]], [[LM4]]. The frequency of the third class is[[LM5]]\n",
'1492ae1f': "[[LM0]]The frequency of the third class is the difference of two consecutive cumulative frequencies: [[LM1]].[[LM2]]\n",
'4eb77383': "[[LM0]]Students running under [[LM1]] seconds are in the first two classes: [[LM2]] students, that is [[LM3]].[[LM4]]\n",
'ab525a29': "[[LM0]]A data set has smallest value [[LM1]] and largest value [[LM2]]. It is to be grouped into [[LM3]] classes of equal integer width, the first class starting at [[LM4]]. The smallest possible class width is[[LM5]]\n",
'fbdeed98': "[[LM0]]Five classes of width [[LM1]] cover the half-open interval [[LM2]], which must contain [[LM3]], that is, [[LM4]] or [[LM5]]. The smallest integer that works is [[LM6]]; with [[LM7]] the last class is [[LM8]], which does not contain [[LM9]].[[LM10]]\n",
'8698424a': "[[LM0]]A data set of size [[LM1]] is grouped into four classes [[LM2]], [[LM3]], [[LM4]], [[LM5]] with relative frequencies [[LM6]], [[LM7]], [[LM8]] and [[LM9]] respectively. The number of values in the class [[LM10]] is[[LM11]]\n",
'07815de8': "[[LM0]]The relative frequencies add up to [[LM1]], so [[LM2]]. The number of values in the class [[LM3]] is [[LM4]].[[LM5]]\n",
'39e8a6ae': "[[LM0]]The masses of a group of students are rounded to the nearest kilogram and grouped into the classes “[[LM1]]–[[LM2]]”, “[[LM3]]–[[LM4]]”, “[[LM5]]–[[LM6]]”. After adjusting them into consecutive half-open intervals, the midpoint of the class “[[LM7]]–[[LM8]]” is[[LM9]]\n",
'30e68426': "[[LM0]]The class “[[LM1]]–[[LM2]]” is adjusted to [[LM3]], whose midpoint is [[LM4]]. The number [[LM5]] is the midpoint of [[LM6]], obtained without the correct adjustment.[[LM7]]\n",
'989b8f2c': "[[LM0]]A data set is grouped into the classes [[LM1]], [[LM2]], [[LM3]], [[LM4]] with cumulative frequencies [[LM5]], [[LM6]], [[LM7]], [[LM8]]. The number of values not less than [[LM9]] is[[LM10]]\n",
'49d0f15d': "[[LM0]]The values not less than [[LM1]] are in the last two classes. The number of values less than [[LM2]] equals the cumulative frequency of the class [[LM3]], which is [[LM4]], so the required number is [[LM5]].[[LM6]]\n",
'3ded94c9': "[[LM0]]The class midpoints are [[LM1]], [[LM2]], [[LM3]], [[LM4]]. The estimated total is [[LM5]] thousand đồng, that is, about [[LM6]] million đồng.[[LM7]]\n",
'b7bd5405': "[[LM0]]In a grouped data set, one class has relative frequency [[LM1]]; the cumulative frequency of the class just before it is [[LM2]] and that of the class itself is [[LM3]]. The sample size is[[LM4]]\n",
'be079167': "[[LM0]]The frequency of the class is [[LM1]]. Since [[LM2]] is [[LM3]] of the sample size, the sample size is [[LM4]].[[LM5]]\n",
'aa171495': "[[LM0]]A data set of size [[LM1]] is grouped into [[LM2]] classes. The frequencies of the five classes, in order, form an arithmetic progression, and the last class has frequency [[LM3]]. The frequency of the first class is[[LM4]]\n",
'e11e5704': "[[LM0]]The sum of five terms of the arithmetic progression is [[LM1]], so [[LM2]] and [[LM3]]. The frequencies are [[LM4]], [[LM5]], [[LM6]], [[LM7]], [[LM8]].[[LM9]]\n",
'9a3d9bb2': "[[LM0]][[LM1]] students use their phones for less than [[LM2]] minutes[[LM3]]\n",
'9c00d377': "[[LM0]][[LM1]] students use their phones for [[LM2]] to [[LM3]] minutes[[LM4]]\n",
'234fa642': "[[LM0]][[LM1]] students use their phones for more than [[LM2]] minutes[[LM3]]\n",
'7ef73037': "[[LM0]][[LM1]] students use their phones for at least [[LM2]] minutes[[LM3]]\n",
'85bff361': "[[LM0]]“At least [[LM1]] minutes” covers exactly the two classes [[LM2]] and [[LM3]]: [[LM4]] students. The class [[LM5]] may include students using exactly [[LM6]] minutes, so it is not certain that [[LM7]] students use more than [[LM8]] minutes; likewise “from [[LM9]] to [[LM10]] minutes” may include students using exactly [[LM11]] minutes. The number of students using less than [[LM12]] minutes is [[LM13]].[[LM14]]\n",
}
H = [('được cho trong bảng sau.', 'are given in the table below.'), ('Chiều cao (cm)', 'Height (cm)'), ('Số học sinh', 'Number of students')]
D['bceee84c'] = tr('bceee84c', [('Chiều cao của ', 'The heights of '), (' học sinh lớp ', ' students in class ')] + H + [('Tần số tương đối của nhóm ', 'The relative frequency of the class '), (' là[[LM44]]', ' is[[LM44]]')])
D['d0c601cf'] = tr('d0c601cf', [('Số học sinh có chiều cao dưới ', 'The number of students shorter than '), (' cm là[[LM44]]', ' cm is[[LM44]]'), ('Chiều cao của ', 'The heights of '), (' học sinh lớp ', ' students in class ')] + H)
D['be19b056'] = tr('be19b056', [('Thời gian chạy ', 'The '), (' m (giây) của ', ' m running times (seconds) of '), (' học sinh được cho trong bảng sau.', ' students are given in the table below.'), ('Thời gian (giây)', 'Time (seconds)'), ('Số học sinh', 'Number of students'), ('Học sinh đạt yêu cầu nếu chạy hết dưới ', 'A student meets the standard if they finish in under '), (' giây. Tỉ lệ học sinh đạt yêu cầu là', ' seconds. The proportion of students meeting the standard is')])
D['2466f865'] = tr('2466f865', [('Một cửa hàng ghi lại số tiền (nghìn đồng) mỗi khách thanh toán trong một buổi sáng.', 'A shop recorded the amount (thousand đồng) each customer paid during one morning.'), ('Số tiền (nghìn đồng)', 'Amount (thousand đồng)'), ('Số khách', 'Number of customers'), ('Dùng giá trị đại diện của các nhóm, tổng số tiền cửa hàng thu được trong buổi sáng đó ước lượng khoảng', 'Using the class midpoints, the total amount the shop took that morning is estimated at about')])
D['522a4982'] = tr('522a4982', [('Thời gian dùng điện thoại trong một ngày (phút, là số nguyên) của ', 'The daily phone time (minutes, whole numbers) of '), (' học sinh được ghép nhóm như sau.', ' students is grouped as follows.'), ('Thời gian (phút)', 'Time (minutes)'), ('Số học sinh', 'Number of students'), ('Chỉ dựa vào bảng trên, khẳng định nào sau đây chắc chắn đúng?', 'Based only on the table above, which statement is certainly true?')])
dich(D)
