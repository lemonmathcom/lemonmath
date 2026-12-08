"""Bài 2 (calculations), Bài 3 (find x), Bài 4 (HCF / LCM word problems + integers in context)."""
from math import gcd
from functools import reduce
from common import add, num, setl, seq, check, steps_equal, factor_tex

LCM = lambda a, b: a * b // gcd(a, b)

INTRO = {
    'dist': 'Áp dụng tính chất phân phối của phép nhân đối với phép cộng, ta có:',
    'pair': 'Áp dụng tính chất giao hoán và kết hợp để nhóm các số hạng thích hợp, ta có:',
    'order': 'Thực hiện lần lượt các phép tính trong ngoặc tròn, rồi ngoặc vuông, rồi ngoặc nhọn; trong mỗi ngoặc làm lũy thừa trước, rồi đến nhân, chia, sau cùng là cộng, trừ:',
    'distz': 'Áp dụng tính chất phân phối của phép nhân đối với phép cộng, ta có:',
    'simple': 'Cộng hai số nguyên âm: ta cộng hai số đối của chúng rồi đặt dấu "$-$" trước kết quả.',
}
LESSON = {'dist': 'g6/add-subtract-natural-numbers', 'distz': 'g6/multiplying-integers', 'pair': 'g6/add-subtract-integers',
          'order': 'g6/order-of-operations', 'simple': 'g6/add-subtract-integers'}
SKILL = {'dist': 'Tính hợp lí bằng tính chất phân phối', 'distz': 'Tính hợp lí với tích các số nguyên',
         'pair': 'Tính hợp lí tổng các số nguyên', 'order': 'Thứ tự thực hiện phép tính có ngoặc',
         'simple': 'Cộng hai số nguyên âm'}

# (paper, variant, part): (kind, [(latex, python)...]); the first line is the expression asked for
B2 = {
    (1, 0, 'a'): ('dist', [('37\\cdot 85+37\\cdot 15-200', '37*85+37*15-200'), ('37\\cdot(85+15)-200', '37*(85+15)-200'),
                           ('37\\cdot 100-200', '37*100-200'), ('3\\,700-200', '3700-200'), ('3\\,500', '3500')]),
    (1, 0, 'b'): ('pair', [('375+56+(-375)+(-156)', '375+56+(-375)+(-156)'), ('[375+(-375)]+[56+(-156)]', '(375-375)+(56-156)'),
                           ('0+(-100)', '0-100'), ('-100', '-100')]),
    (1, 0, 'c'): ('order', [('100:\\{2\\cdot[52-(4^2+11)]\\}', '100/(2*(52-(4**2+11)))'), ('100:\\{2\\cdot[52-(16+11)]\\}', '100/(2*(52-27))'),
                            ('100:[2\\cdot(52-27)]', '100/(2*(52-27))'), ('100:(2\\cdot 25)', '100/(2*25)'), ('100:50', '100/50'), ('2', '2')]),
    (1, 1, 'a'): ('dist', [('45\\cdot 73+45\\cdot 27-300', '45*73+45*27-300'), ('45\\cdot(73+27)-300', '45*(73+27)-300'),
                           ('45\\cdot 100-300', '4500-300'), ('4\\,500-300', '4500-300'), ('4\\,200', '4200')]),
    (1, 1, 'b'): ('pair', [('428+75+(-428)+(-275)', '428+75-428-275'), ('[428+(-428)]+[75+(-275)]', '0+(75-275)'), ('0+(-200)', '-200'), ('-200', '-200')]),
    (1, 1, 'c'): ('order', [('120:\\{3\\cdot[64-(3^2+15)]\\}', '120/(3*(64-(3**2+15)))'), ('120:\\{3\\cdot[64-(9+15)]\\}', '120/(3*(64-24))'),
                            ('120:[3\\cdot(64-24)]', '120/(3*40)'), ('120:(3\\cdot 40)', '120/(3*40)'), ('120:120', '120/120'), ('1', '1')]),
    (2, 0, 'a'): ('dist', [('12\\cdot 81+12\\cdot 19+100', '12*81+12*19+100'), ('12\\cdot(81+19)+100', '12*100+100'),
                           ('12\\cdot 100+100', '1200+100'), ('1\\,200+100', '1300'), ('1\\,300', '1300')]),
    (2, 0, 'b'): ('pair', [('47+432+(-147)+(-432)', '47+432-147-432'), ('[47+(-147)]+[432+(-432)]', '(47-147)+0'), ('(-100)+0', '-100'), ('-100', '-100')]),
    (2, 0, 'c'): ('order', [('205-9\\cdot[(16-6)^2-75]:5', '205-9*((16-6)**2-75)/5'), ('205-9\\cdot(10^2-75):5', '205-9*(100-75)/5'),
                            ('205-9\\cdot(100-75):5', '205-9*25/5'), ('205-9\\cdot 25:5', '205-225/5'), ('205-225:5', '205-45'), ('205-45', '160'), ('160', '160')]),
    (2, 1, 'a'): ('dist', [('15\\cdot 64+15\\cdot 36+200', '15*64+15*36+200'), ('15\\cdot(64+36)+200', '15*100+200'),
                           ('15\\cdot 100+200', '1500+200'), ('1\\,500+200', '1700'), ('1\\,700', '1700')]),
    (2, 1, 'b'): ('pair', [('59+317+(-259)+(-317)', '59+317-259-317'), ('[59+(-259)]+[317+(-317)]', '(59-259)+0'), ('(-200)+0', '-200'), ('-200', '-200')]),
    (2, 1, 'c'): ('order', [('305-8\\cdot[(18-8)^2-60]:4', '305-8*((18-8)**2-60)/4'), ('305-8\\cdot(10^2-60):4', '305-8*(100-60)/4'),
                            ('305-8\\cdot(100-60):4', '305-8*40/4'), ('305-8\\cdot 40:4', '305-320/4'), ('305-320:4', '305-80'), ('305-80', '225'), ('225', '225')]),
    (3, 0, 'a'): ('dist', [('23\\cdot 35+23\\cdot 65-120', '23*35+23*65-120'), ('23\\cdot(35+65)-120', '23*100-120'),
                           ('23\\cdot 100-120', '2300-120'), ('2\\,300-120', '2180'), ('2\\,180', '2180')]),
    (3, 0, 'b'): ('pair', [('(-123)+345+123+(-45)', '-123+345+123-45'), ('[(-123)+123]+[345+(-45)]', '0+300'), ('0+300', '300'), ('300', '300')]),
    (3, 0, 'c'): ('order', [('300:\\{2^2\\cdot[57-(2\\cdot 3+26)]\\}', '300/(2**2*(57-(2*3+26)))'), ('300:\\{4\\cdot[57-(6+26)]\\}', '300/(4*(57-32))'),
                            ('300:[4\\cdot(57-32)]', '300/(4*25)'), ('300:(4\\cdot 25)', '300/100'), ('300:100', '3'), ('3', '3')]),
    (3, 1, 'a'): ('dist', [('17\\cdot 48+17\\cdot 52-150', '17*48+17*52-150'), ('17\\cdot(48+52)-150', '17*100-150'),
                           ('17\\cdot 100-150', '1700-150'), ('1\\,700-150', '1550'), ('1\\,550', '1550')]),
    (3, 1, 'b'): ('pair', [('(-256)+480+256+(-80)', '-256+480+256-80'), ('[(-256)+256]+[480+(-80)]', '0+400'), ('0+400', '400'), ('400', '400')]),
    (3, 1, 'c'): ('order', [('480:\\{2^3\\cdot[45-(3\\cdot 4+21)]\\}', '480/(2**3*(45-(3*4+21)))'), ('480:\\{8\\cdot[45-(12+21)]\\}', '480/(8*(45-33))'),
                            ('480:[8\\cdot(45-33)]', '480/(8*12)'), ('480:(8\\cdot 12)', '480/96'), ('480:96', '5'), ('5', '5')]),
    (4, 0, 'a'): ('dist', [('26\\cdot 73+26\\cdot 27-500', '26*73+26*27-500'), ('26\\cdot(73+27)-500', '26*100-500'),
                           ('26\\cdot 100-500', '2600-500'), ('2\\,600-500', '2100'), ('2\\,100', '2100')]),
    (4, 0, 'b'): ('pair', [('(-216)+45+(-784)+(-45)+200', '-216+45-784-45+200'), ('[(-216)+(-784)]+[45+(-45)]+200', '(-1000)+0+200'),
                           ('(-1\\,000)+0+200', '-800'), ('-800', '-800')]),
    (4, 0, 'c'): ('order', [('480-[75+(7^2-8\\cdot 3):5]+2024^0', '480-(75+(7**2-8*3)/5)+2024**0'), ('480-[75+(49-24):5]+1', '480-(75+25/5)+1'),
                            ('480-(75+25:5)+1', '480-(75+5)+1'), ('480-(75+5)+1', '480-80+1'), ('480-80+1', '401'), ('401', '401')]),
    (4, 1, 'a'): ('dist', [('31\\cdot 64+31\\cdot 36-300', '31*64+31*36-300'), ('31\\cdot(64+36)-300', '31*100-300'),
                           ('31\\cdot 100-300', '3100-300'), ('3\\,100-300', '2800'), ('2\\,800', '2800')]),
    (4, 1, 'b'): ('pair', [('(-318)+72+(-682)+(-72)+300', '-318+72-682-72+300'), ('[(-318)+(-682)]+[72+(-72)]+300', '(-1000)+0+300'),
                           ('(-1\\,000)+0+300', '-700'), ('-700', '-700')]),
    (4, 1, 'c'): ('order', [('520-[60+(6^2-4\\cdot 5):4]+2025^0', '520-(60+(6**2-4*5)/4)+2025**0'), ('520-[60+(36-20):4]+1', '520-(60+16/4)+1'),
                            ('520-(60+16:4)+1', '520-(60+4)+1'), ('520-(60+4)+1', '520-64+1'), ('520-64+1', '457'), ('457', '457')]),
    (5, 0, 'a'): ('dist', [('28\\cdot 83+28\\cdot 17-200', '28*83+28*17-200'), ('28\\cdot(83+17)-200', '28*100-200'),
                           ('28\\cdot 100-200', '2800-200'), ('2\\,800-200', '2600'), ('2\\,600', '2600')]),
    (5, 0, 'b'): ('pair', [('(-268)+(-17)+268+(-18)', '-268-17+268-18'), ('[(-268)+268]+[(-17)+(-18)]', '0+(-35)'), ('0+(-35)', '-35'), ('-35', '-35')]),
    (5, 0, 'c'): ('order', [('202-74:[(2^3-21^0)\\cdot 5+2]', '202-74/((2**3-21**0)*5+2)'), ('202-74:[(8-1)\\cdot 5+2]', '202-74/((8-1)*5+2)'),
                            ('202-74:(7\\cdot 5+2)', '202-74/(35+2)'), ('202-74:(35+2)', '202-74/37'), ('202-74:37', '202-2'), ('202-2', '200'), ('200', '200')]),
    (5, 1, 'a'): ('dist', [('35\\cdot 47+35\\cdot 53-300', '35*47+35*53-300'), ('35\\cdot(47+53)-300', '35*100-300'),
                           ('35\\cdot 100-300', '3500-300'), ('3\\,500-300', '3200'), ('3\\,200', '3200')]),
    (5, 1, 'b'): ('pair', [('(-312)+(-25)+312+(-15)', '-312-25+312-15'), ('[(-312)+312]+[(-25)+(-15)]', '0+(-40)'), ('0+(-40)', '-40'), ('-40', '-40')]),
    (5, 1, 'c'): ('order', [('305-90:[(2^3-3^0)\\cdot 2+1]', '305-90/((2**3-3**0)*2+1)'), ('305-90:[(8-1)\\cdot 2+1]', '305-90/((8-1)*2+1)'),
                            ('305-90:(7\\cdot 2+1)', '305-90/(14+1)'), ('305-90:(14+1)', '305-90/15'), ('305-90:15', '305-6'), ('305-6', '299'), ('299', '299')]),
    (6, 0, 'a'): ('simple', [('(-15)+(-4)', '-15-4'), ('-(15+4)', '-(15+4)'), ('-19', '-19')]),
    (6, 0, 'b'): ('order', [('252:\\{2\\cdot[52-(4+3)^2]\\}', '252/(2*(52-(4+3)**2))'), ('252:[2\\cdot(52-7^2)]', '252/(2*(52-49))'),
                            ('252:[2\\cdot(52-49)]', '252/(2*3)'), ('252:(2\\cdot 3)', '252/6'), ('252:6', '42'), ('42', '42')]),
    (6, 0, 'c'): ('dist', [('48\\cdot 79+48\\cdot 21-300', '48*79+48*21-300'), ('48\\cdot(79+21)-300', '48*100-300'),
                           ('48\\cdot 100-300', '4800-300'), ('4\\,800-300', '4500'), ('4\\,500', '4500')]),
    # (6, 0, 'd') is the same calculation as Đề 1 Bài 2b: left out
    (6, 1, 'a'): ('simple', [('(-23)+(-7)', '-23-7'), ('-(23+7)', '-(23+7)'), ('-30', '-30')]),
    (6, 1, 'b'): ('order', [('360:\\{2\\cdot[64-(5+2)^2]\\}', '360/(2*(64-(5+2)**2))'), ('360:[2\\cdot(64-7^2)]', '360/(2*(64-49))'),
                            ('360:[2\\cdot(64-49)]', '360/(2*15)'), ('360:(2\\cdot 15)', '360/30'), ('360:30', '12'), ('12', '12')]),
    (6, 1, 'c'): ('dist', [('64\\cdot 55+64\\cdot 45-400', '64*55+64*45-400'), ('64\\cdot(55+45)-400', '64*100-400'),
                           ('64\\cdot 100-400', '6400-400'), ('6\\,400-400', '6000'), ('6\\,000', '6000')]),
    (6, 1, 'd'): ('pair', [('482+95+(-482)+(-295)', '482+95-482-295'), ('[482+(-482)]+[95+(-295)]', '0+(-200)'), ('0+(-200)', '-200'), ('-200', '-200')]),
    (7, 0, 'a'): ('distz', [('(-83)\\cdot 48+(-83)\\cdot 52+8\\,300', '-83*48-83*52+8300'), ('(-83)\\cdot(48+52)+8\\,300', '-83*100+8300'),
                            ('(-83)\\cdot 100+8\\,300', '-8300+8300'), ('(-8\\,300)+8\\,300', '0'), ('0', '0')]),
    (7, 0, 'b'): ('pair', [('54+(-200)+(-54)+100', '54-200-54+100'), ('[54+(-54)]+[(-200)+100]', '0+(-100)'), ('0+(-100)', '-100'), ('-100', '-100')]),
    (7, 0, 'c'): ('order', [('76-[160-(8+4)^2]', '76-(160-(8+4)**2)'), ('76-(160-12^2)', '76-(160-144)'), ('76-(160-144)', '76-16'), ('76-16', '60'), ('60', '60')]),
    (7, 1, 'a'): ('distz', [('(-47)\\cdot 36+(-47)\\cdot 64+4\\,700', '-47*36-47*64+4700'), ('(-47)\\cdot(36+64)+4\\,700', '-47*100+4700'),
                            ('(-47)\\cdot 100+4\\,700', '-4700+4700'), ('(-4\\,700)+4\\,700', '0'), ('0', '0')]),
    (7, 1, 'b'): ('pair', [('71+(-300)+(-71)+150', '71-300-71+150'), ('[71+(-71)]+[(-300)+150]', '0+(-150)'), ('0+(-150)', '-150'), ('-150', '-150')]),
    (7, 1, 'c'): ('order', [('85-[200-(9+3)^2]', '85-(200-(9+3)**2)'), ('85-(200-12^2)', '85-(200-144)'), ('85-(200-144)', '85-56'), ('85-56', '29'), ('29', '29')]),
    (8, 0, 'a'): ('dist', [('137\\cdot 85+137\\cdot 15-700', '137*85+137*15-700'), ('137\\cdot(85+15)-700', '137*100-700'),
                           ('137\\cdot 100-700', '13700-700'), ('13\\,700-700', '13000'), ('13\\,000', '13000')]),
    (8, 0, 'b'): ('pair', [('379+(-127)+(-379)+27', '379-127-379+27'), ('[379+(-379)]+[(-127)+27]', '0+(-100)'), ('0+(-100)', '-100'), ('-100', '-100')]),
    (8, 0, 'c'): ('order', [('568-\\{5\\cdot[143-(4-1)^2]+10\\}:10', '568-(5*(143-(4-1)**2)+10)/10'), ('568-\\{5\\cdot[143-3^2]+10\\}:10', '568-(5*(143-9)+10)/10'),
                            ('568-[5\\cdot(143-9)+10]:10', '568-(5*134+10)/10'), ('568-(5\\cdot 134+10):10', '568-(670+10)/10'),
                            ('568-(670+10):10', '568-680/10'), ('568-680:10', '568-68'), ('568-68', '500'), ('500', '500')]),
    (8, 1, 'a'): ('dist', [('245\\cdot 68+245\\cdot 32-900', '245*68+245*32-900'), ('245\\cdot(68+32)-900', '245*100-900'),
                           ('245\\cdot 100-900', '24500-900'), ('24\\,500-900', '23600'), ('23\\,600', '23600')]),
    (8, 1, 'b'): ('pair', [('523+(-198)+(-523)+68', '523-198-523+68'), ('[523+(-523)]+[(-198)+68]', '0+(-130)'), ('0+(-130)', '-130'), ('-130', '-130')]),
    (8, 1, 'c'): ('order', [('654-\\{4\\cdot[125-(5-2)^2]+16\\}:10', '654-(4*(125-(5-2)**2)+16)/10'), ('654-\\{4\\cdot[125-3^2]+16\\}:10', '654-(4*(125-9)+16)/10'),
                            ('654-[4\\cdot(125-9)+16]:10', '654-(4*116+16)/10'), ('654-(4\\cdot 116+16):10', '654-(464+16)/10'),
                            ('654-(464+16):10', '654-480/10'), ('654-480:10', '654-48'), ('654-48', '606'), ('606', '606')]),
    (9, 0, 'a'): ('dist', [('29\\cdot 75+29\\cdot 25-400', '29*75+29*25-400'), ('29\\cdot(75+25)-400', '29*100-400'),
                           ('29\\cdot 100-400', '2900-400'), ('2\\,900-400', '2500'), ('2\\,500', '2500')]),
    (9, 0, 'b'): ('pair', [('431+(-75)+(-431)+275', '431-75-431+275'), ('[431+(-431)]+[(-75)+275]', '0+200'), ('0+200', '200'), ('200', '200')]),
    # (9, 0, 'c'): the exponents were lost in the extraction; left out
    (9, 1, 'a'): ('dist', [('41\\cdot 62+41\\cdot 38-700', '41*62+41*38-700'), ('41\\cdot(62+38)-700', '41*100-700'),
                           ('41\\cdot 100-700', '4100-700'), ('4\\,100-700', '3400'), ('3\\,400', '3400')]),
    (9, 1, 'b'): ('pair', [('527+(-90)+(-527)+190', '527-90-527+190'), ('[527+(-527)]+[(-90)+190]', '0+100'), ('0+100', '100'), ('100', '100')]),
    (9, 1, 'c'): ('order', [('120:\\{2\\cdot[50-(2^3+3^3)]\\}', '120/(2*(50-(2**3+3**3)))'), ('120:\\{2\\cdot[50-(8+27)]\\}', '120/(2*(50-35))'),
                            ('120:[2\\cdot(50-35)]', '120/(2*15)'), ('120:(2\\cdot 15)', '120/30'), ('120:30', '4'), ('4', '4')]),
    (10, 0, 'a'): ('dist', [('37\\cdot 85+37\\cdot 15-100', '37*85+37*15-100'), ('37\\cdot(85+15)-100', '37*100-100'),
                            ('37\\cdot 100-100', '3700-100'), ('3\\,700-100', '3600'), ('3\\,600', '3600')]),
    (10, 0, 'b'): ('pair', [('372+51+(-372)+(-151)', '372+51-372-151'), ('[372+(-372)]+[51+(-151)]', '0+(-100)'), ('0+(-100)', '-100'), ('-100', '-100')]),
    (10, 0, 'c'): ('order', [('3\\cdot[11^2-(375+45):42]', '3*(11**2-(375+45)/42)'), ('3\\cdot(121-420:42)', '3*(121-420/42)'),
                             ('3\\cdot(121-10)', '3*111'), ('3\\cdot 111', '333'), ('333', '333')]),
    (10, 1, 'a'): ('dist', [('53\\cdot 64+53\\cdot 36-200', '53*64+53*36-200'), ('53\\cdot(64+36)-200', '53*100-200'),
                            ('53\\cdot 100-200', '5300-200'), ('5\\,300-200', '5100'), ('5\\,100', '5100')]),
    (10, 1, 'b'): ('pair', [('468+73+(-468)+(-273)', '468+73-468-273'), ('[468+(-468)]+[73+(-273)]', '0+(-200)'), ('0+(-200)', '-200'), ('-200', '-200')]),
    (10, 1, 'c'): ('order', [('2\\cdot[12^2-(480+60):45]', '2*(12**2-(480+60)/45)'), ('2\\cdot(144-540:45)', '2*(144-540/45)'),
                             ('2\\cdot(144-12)', '2*132'), ('2\\cdot 132', '264'), ('264', '264')]),
    (11, 0, 'a'): ('dist', [('25\\cdot 85+15\\cdot 25-120', '25*85+15*25-120'), ('25\\cdot 85+25\\cdot 15-120', '25*85+25*15-120'),
                            ('25\\cdot(85+15)-120', '25*100-120'), ('25\\cdot 100-120', '2500-120'), ('2\\,500-120', '2380'), ('2\\,380', '2380')]),
    (11, 0, 'b'): ('pair', [('117-(-69)+15+(-25)-117', '117+69+15-25-117'), ('117+69+15+(-25)-117', '117+69+15-25-117'),
                            ('(117-117)+[69+15+(-25)]', '0+(84-25)'), ('0+(84-25)', '59'), ('59', '59')]),
    (11, 0, 'c'): ('order', [('107-\\{38+[7\\cdot 3^2-24:6+(9-7)^3]\\}:15', '107-(38+(7*3**2-24/6+(9-7)**3))/15'),
                             ('107-\\{38+[7\\cdot 9-24:6+2^3]\\}:15', '107-(38+(63-4+8))/15'), ('107-[38+(63-4+8)]:15', '107-(38+67)/15'),
                             ('107-(38+67):15', '107-105/15'), ('107-105:15', '107-7'), ('107-7', '100'), ('100', '100')]),
    (11, 1, 'a'): ('dist', [('35\\cdot 72+28\\cdot 35-180', '35*72+28*35-180'), ('35\\cdot 72+35\\cdot 28-180', '35*72+35*28-180'),
                            ('35\\cdot(72+28)-180', '35*100-180'), ('35\\cdot 100-180', '3500-180'), ('3\\,500-180', '3320'), ('3\\,320', '3320')]),
    (11, 1, 'b'): ('pair', [('253-(-47)+25+(-35)-253', '253+47+25-35-253'), ('253+47+25+(-35)-253', '253+47+25-35-253'),
                            ('(253-253)+[47+25+(-35)]', '0+(72-35)'), ('0+(72-35)', '37'), ('37', '37')]),
    (11, 1, 'c'): ('order', [('205-\\{42+[5\\cdot 4^2-36:9+(7-5)^3]\\}:18', '205-(42+(5*4**2-36/9+(7-5)**3))/18'),
                             ('205-\\{42+[5\\cdot 16-36:9+2^3]\\}:18', '205-(42+(80-4+8))/18'), ('205-[42+(80-4+8)]:18', '205-(42+84)/18'),
                             ('205-(42+84):18', '205-126/18'), ('205-126:18', '205-7'), ('205-7', '198'), ('198', '198')]),
    (12, 0, 'a'): ('dist', [('73\\cdot 25+73\\cdot 75-2\\,300', '73*25+73*75-2300'), ('73\\cdot(25+75)-2\\,300', '73*100-2300'),
                            ('73\\cdot 100-2\\,300', '7300-2300'), ('7\\,300-2\\,300', '5000'), ('5\\,000', '5000')]),
    (12, 0, 'b'): ('pair', [('735+65+(-735)+(-265)', '735+65-735-265'), ('[735+(-735)]+[65+(-265)]', '0+(-200)'), ('0+(-200)', '-200'), ('-200', '-200')]),
    (12, 0, 'c'): ('order', [('234:\\{3\\cdot[47-(4^2+5)]\\}', '234/(3*(47-(4**2+5)))'), ('234:\\{3\\cdot[47-(16+5)]\\}', '234/(3*(47-21))'),
                             ('234:[3\\cdot(47-21)]', '234/(3*26)'), ('234:(3\\cdot 26)', '234/78'), ('234:78', '3'), ('3', '3')]),
    (12, 1, 'a'): ('dist', [('64\\cdot 35+64\\cdot 65-3\\,200', '64*35+64*65-3200'), ('64\\cdot(35+65)-3\\,200', '64*100-3200'),
                            ('64\\cdot 100-3\\,200', '6400-3200'), ('6\\,400-3\\,200', '3200'), ('3\\,200', '3200')]),
    (12, 1, 'b'): ('pair', [('842+78+(-842)+(-378)', '842+78-842-378'), ('[842+(-842)]+[78+(-378)]', '0+(-300)'), ('0+(-300)', '-300'), ('-300', '-300')]),
    (12, 1, 'c'): ('order', [('270:\\{3\\cdot[50-(4^2+4)]\\}', '270/(3*(50-(4**2+4)))'), ('270:\\{3\\cdot[50-(16+4)]\\}', '270/(3*(50-20))'),
                             ('270:[3\\cdot(50-20)]', '270/(3*30)'), ('270:(3\\cdot 30)', '270/90'), ('270:90', '3'), ('3', '3')]),
}

# raw answers, to compare (rows d9b2 c and the duplicate d6b2 d are not used)
B2_RAW = {(1, 0): [3500, -100, 2], (1, 1): [4200, -200, 1], (2, 0): [1300, -100, 160], (2, 1): [1700, -200, 225],
          (3, 0): [2180, 300, 3], (3, 1): [1550, 400, 5], (4, 0): [2100, -800, 401], (4, 1): [2800, -700, 457],
          (5, 0): [2600, -35, 200], (5, 1): [3200, -40, 299], (6, 0): [-19, 42, 4500], (6, 1): [-30, 12, 6000, -200],
          (7, 0): [0, -100, 60], (7, 1): [0, -150, 29], (8, 0): [13000, -100, 500], (8, 1): [23600, -130, 606],
          (9, 0): [2500, 200], (9, 1): [3400, 100, 4], (10, 0): [3600, -100, 333], (10, 1): [5100, -200, 264],
          (11, 0): [2380, 59, 100], (11, 1): [3320, 37, 198], (12, 0): [5000, -200, 3], (12, 1): [3200, -300, 3]}


def bai2(code):
    got = {}
    for (de, var, part), (kind, steps) in sorted(B2.items(), key=lambda kv: (kv[0][1], kv[0][0], kv[0][2])):
        val = steps_equal(steps, f'Đề {de} Bài 2{part}')
        got.setdefault((de, var), []).append(val)
        first = steps[0][0]
        chain = ' \\\\ '.join(['&=' + s for s, _ in steps[1:]])
        sol = INTRO[kind] + '\n\n$$\\begin{aligned}' + first + ' ' + chain + '\\end{aligned}$$\n\n' + f'Vậy ${first}={num(int(val))}$.'
        lead = 'Tính' if kind == 'simple' else 'Thực hiện phép tính (tính hợp lí nếu có thể)'
        lv = 'NB' if kind == 'simple' else 'TH'
        add(code=code, de=de, variant=bool(var), anchor=('bt-' if var else '') + f'de-{de:02d}-bai-2{part}',
            title=f'Đề {de} · Bài 2{part}' + (' (biến thể)' if var else ''), lesson=LESSON[kind], skill=SKILL[kind], levels=[lv],
            prompt=f'{lead}: ${first}$.', answer=f'${num(int(val))}$', solution=sol)
    for k, vals in got.items():
        check([int(v) for v in vals], B2_RAW[k], f'Đề {k[0]} Bài 2 ' + ('biến thể' if k[1] else 'gốc'))


# ---------------------------------------------------------------- Bài 3
# (form, numbers): 'x+b=c', 'b+x=c', 'x-b=c', 'b-x=c', 'ax+b=c'
B3 = {
    (1, 0, 'a'): ('x+b=c', 5, 3, -2), (1, 0, 'b'): ('ax+b=c', 2, -9, -11, -1),
    (1, 1, 'a'): ('x+b=c', 8, 2, -6), (1, 1, 'b'): ('ax+b=c', 3, -7, -19, -4),
    (2, 0, 'a'): ('x+b=c', 9, 6, -3), (2, 0, 'b'): ('ax+b=c', 5, -2, -17, -3),
    (2, 1, 'a'): ('x+b=c', 12, 7, -5), (2, 1, 'b'): ('ax+b=c', 4, -3, -19, -4),
    (3, 0, 'a'): ('x-b=c', 5, -23, -18), (3, 0, 'b'): ('ax+b=c', -2, 9, -11, 10),
    (3, 1, 'a'): ('x-b=c', 7, -30, -23), (3, 1, 'b'): ('ax+b=c', -3, 8, -13, 7),
    (4, 0, 'a'): ('b-x=c', 12, 25, -13), (4, 0, 'b'): ('ax+b=c', 4, 7, -13, -5),
    (4, 1, 'a'): ('b-x=c', 15, 32, -17), (4, 1, 'b'): ('ax+b=c', 5, 9, -11, -4),
    (5, 0, 'a'): ('x+b=c', 17, 10, -7), (5, 0, 'b'): ('ax+b=c', -3, -5, -11, 2),
    (5, 1, 'a'): ('x+b=c', 20, 6, -14), (5, 1, 'b'): ('ax+b=c', -4, -3, -19, 4),
    (6, 0, ''): ('x-b=c', 9, -11, -2),
    (6, 1, ''): ('x-b=c', 6, -15, -9),
    (7, 0, 'a'): ('x+b=c', 25, 72, 47), (7, 0, 'b'): ('ax+b=c', 3, 15, 9, -2),
    (7, 1, 'a'): ('x+b=c', 38, 90, 52), (7, 1, 'b'): ('ax+b=c', 4, 13, 1, -3),
    (8, 0, 'a'): ('x+b=c', 25, 20, -5), (8, 0, 'b'): ('ax+b=c', 3, -7, -25, -6),
    (8, 1, 'a'): ('x+b=c', 30, 12, -18), (8, 1, 'b'): ('ax+b=c', 4, -9, -29, -5),
    (9, 0, 'a'): ('b+x=c', 26, 12, -14), (9, 0, 'b'): ('ax+b=c', 15, -17, -47, -2),
    (9, 1, 'a'): ('b+x=c', 31, 9, -22), (9, 1, 'b'): ('ax+b=c', 12, -5, -41, -3),
    (10, 0, 'a'): ('x+b=c', 7, 9, 2),   # (10, 0, 'b') repeats Đề 1 Bài 3b: left out
    (10, 1, 'a'): ('x+b=c', 11, 4, -7), (10, 1, 'b'): ('ax+b=c', 3, -8, -20, -4),
    (11, 0, 'a'): ('x+b=c', 6, 2, -4), (11, 0, 'b'): ('ax+b=c', 5, -3, -23, -4),
    (11, 1, 'a'): ('x+b=c', 9, 4, -5), (11, 1, 'b'): ('ax+b=c', 6, -4, -28, -4),
    (12, 0, 'a'): ('x+b=c', 15, 13, -2), (12, 0, 'b'): ('ax+b=c', 3, -5, -41, -12),
    (12, 1, 'a'): ('x+b=c', 22, 17, -5), (12, 1, 'b'): ('ax+b=c', 5, -6, -46, -8),
}


def p(n):
    """a negative number in a sum or product gets brackets"""
    return f'({num(n)})' if n < 0 else num(n)


def coef(a):
    return '-' if a == -1 else ('' if a == 1 else num(a))


def bai3(code):
    for (de, var, part), spec in sorted(B3.items(), key=lambda kv: (kv[0][1], kv[0][0], kv[0][2])):
        form = spec[0]
        if form == 'ax+b=c':
            a, b, c, raw = spec[1:]
            x = (c - b) // a
            check((c - b) % a, 0, f'Đề {de} Bài 3{part}')
            eq = f'{coef(a)}x{"+" if b > 0 else "-"}{num(abs(b))}={num(c)}'
            rhs = f'{num(c)}-{num(b)}' if b > 0 else f'{num(c)}+{num(-b)}'
            lines = [eq, f'{coef(a)}x&={rhs}', f'{coef(a)}x&={num(c - b)}', f'x&={p(c - b)}:{p(a)}', f'x&={num(x)}']
            lines[0] = eq.replace('=', '&=', 1)
            lesson, skill = 'g6/multiplying-integers', 'Tìm x dạng ax + b = c với số nguyên'
        else:
            b, c, raw = spec[1:]
            if form == 'x+b=c':
                x, eq, step = c - b, f'x+{num(b)}&={num(c)}', f'x&={num(c)}-{num(b)}'
            elif form == 'b+x=c':
                x, eq, step = c - b, f'{num(b)}+x&={num(c)}', f'x&={num(c)}-{num(b)}'
            elif form == 'x-b=c':
                x, eq, step = c + b, f'x-{num(b)}&={num(c)}', f'x&={num(c)}+{num(b)}'
            else:
                x, eq, step = b - c, f'{num(b)}-x&={num(c)}', f'x&={num(b)}-{num(c)}'
            lines = [eq, step, f'x&={num(x)}']
            lesson, skill = 'g6/add-subtract-integers', 'Tìm x trong phép cộng, trừ số nguyên'
        check(x, raw, f'Đề {de} Bài 3{part} ' + ('biến thể' if var else 'gốc'))
        shown = lines[0].replace('&', '')
        sol = 'Ta có:\n\n$$\\begin{aligned}' + ' \\\\ '.join(lines) + '\\end{aligned}$$\n\n' + f'Vậy $x={num(x)}$.'
        add(code=code, de=de, variant=bool(var), anchor=('bt-' if var else '') + f'de-{de:02d}-bai-3{part}',
            title=f'Đề {de} · Bài 3{part}' + (' (biến thể)' if var else ''), lesson=lesson, skill=skill, levels=['TH'],
            prompt=f'Tìm số nguyên $x$, biết: ${shown}$.', answer=f'$x={num(x)}$', solution=sol)


# ---------------------------------------------------------------- Bài 4
def factorisation_lines(ns):
    return '; '.join(f'${n}={factor_tex(n)}$' for n in ns)


def hcf_solution(ns, var_text, unit_answer, conclusion, extra=''):
    g = reduce(gcd, ns)
    args = ',\\,'.join(map(str, ns))
    s = (f'{var_text}\n\n'
         f'Ta có {factorisation_lines(ns)}.\n\n'
         f'Suy ra ƯCLN$({args})={factor_tex(g) if g > 1 else 1}={g}$.\n\n')
    if extra:
        s += extra + '\n\n'
    return s + conclusion, g


def bai4(code):
    def put(de, var, part, lesson, level, skill, prompt, answer, solution):
        add(code=code, de=de, variant=bool(var), anchor=('bt-' if var else '') + f'de-{de:02d}-bai-4{part}',
            title=f'Đề {de} · Bài 4{part}' + (' (biến thể)' if var else ''), lesson=lesson, skill=skill, levels=[level],
            prompt=prompt, answer=answer, solution=solution)

    H = 'g6/highest-common-factor'
    HS = 'Bài toán thực tế về ƯCLN'
    # --- HCF problems: (de, var, numbers, prompt, x-meaning, unit word, expected)
    hcf = [
        (1, 0, (120, 84), 'Một lớp cần chia $120$ quyển vở và $84$ chiếc bút bi vào các túi quà tặng trung tâm trẻ mồ côi sao cho số quyển vở và số bút bi ở mỗi túi đều như nhau. Tính số túi quà nhiều nhất có thể chia được.', 'túi quà', 12),
        (1, 1, (150, 90), 'Một nhóm cần chia $150$ quyển vở và $90$ chiếc bút vào các phần quà sao cho số vở và số bút ở mỗi phần đều như nhau. Tính số phần quà nhiều nhất có thể chia được.', 'phần quà', 30),
        (2, 0, (48, 60), 'Đội văn nghệ của một trường có $48$ nam và $60$ nữ được chia đều vào các tổ sao cho số nam và số nữ của mỗi tổ như nhau. Hỏi có thể chia được nhiều nhất mấy tổ?', 'tổ', 12),
        (2, 1, (54, 72), 'Câu lạc bộ có $54$ nam và $72$ nữ được chia đều vào các nhóm sao cho số nam và số nữ của mỗi nhóm như nhau. Hỏi có thể chia được nhiều nhất mấy nhóm?', 'nhóm', 18),
        (3, 0, (96, 72), 'Lớp 6A quyên góp sách vở tặng các bạn vùng bị bão lụt, thu được $96$ cuốn sách và $72$ cuốn vở. Hỏi lớp có thể chia được nhiều nhất bao nhiêu phần quà sao cho số sách và số vở ở mỗi phần quà đều bằng nhau?', 'phần quà', 24),
        (3, 1, (84, 60), 'Một lớp quyên góp được $84$ cuốn sách và $60$ cuốn vở. Hỏi lớp có thể chia được nhiều nhất bao nhiêu phần quà sao cho số sách và số vở ở mỗi phần đều bằng nhau?', 'phần quà', 12),
        (5, 0, (18, 24), 'Để hưởng ứng phong trào xanh – sạch – đẹp, cô giáo chia lớp 6A thành các nhóm nhỏ để lao động. Các bạn nam và các bạn nữ được chia đều vào các nhóm (không thừa bạn nào). Hỏi chia được nhiều nhất bao nhiêu nhóm, biết lớp có $18$ bạn nam và $24$ bạn nữ?', 'nhóm', 6),
        (5, 1, (20, 28), 'Giáo viên chia lớp 6B thành các nhóm để lao động, các bạn nam và các bạn nữ được chia đều vào các nhóm (không thừa bạn nào). Hỏi chia được nhiều nhất bao nhiêu nhóm, biết lớp có $20$ bạn nam và $28$ bạn nữ?', 'nhóm', 4),
        (9, 0, (18, 24), 'Lớp 6A có $18$ bạn nam và $24$ bạn nữ. Trong một buổi sinh hoạt, lớp trưởng dự kiến chia các bạn thành từng nhóm sao cho số bạn nam trong mỗi nhóm đều bằng nhau và số bạn nữ trong mỗi nhóm cũng đều bằng nhau. Hỏi lớp 6A có thể chia được nhiều nhất bao nhiêu nhóm?', 'nhóm', 6),
        (9, 1, (36, 48), 'Lớp 6B có $36$ bạn nam và $48$ bạn nữ. Giáo viên muốn chia lớp thành các nhóm sao cho số bạn nam trong mỗi nhóm đều bằng nhau và số bạn nữ trong mỗi nhóm cũng đều bằng nhau. Hỏi có thể chia được nhiều nhất bao nhiêu nhóm?', 'nhóm', 12),
        (10, 0, (36, 60), 'Một đoàn học sinh giỏi gồm $36$ nam và $60$ nữ đi tham quan. Khi đi, đoàn dự định chia thành các nhóm sao cho số nam và số nữ được chia đều vào các nhóm. Có thể chia được nhiều nhất bao nhiêu nhóm?', 'nhóm', 12),
        (10, 1, (48, 72), 'Một đoàn học sinh gồm $48$ nam và $72$ nữ đi tham quan. Đoàn dự định chia thành các nhóm sao cho số nam và số nữ được chia đều vào các nhóm. Có thể chia được nhiều nhất bao nhiêu nhóm?', 'nhóm', 24),
        (12, 0, (72, 96), 'Có $72$ viên bi màu xanh và $96$ viên bi màu đỏ được chia đều vào các hộp quà sao cho không lẻ viên bi nào. Hỏi có thể chia được nhiều nhất bao nhiêu hộp quà?', 'hộp quà', 24),
        (12, 1, (84, 126), 'Có $84$ viên bi màu xanh và $126$ viên bi màu đỏ được chia đều vào các hộp quà sao cho không lẻ viên bi nào. Hỏi có thể chia được nhiều nhất bao nhiêu hộp quà?', 'hộp quà', 42),
    ]
    for de, var, ns, prompt, unit, raw in hcf:
        args = ',\\,'.join(map(str, ns))
        intro = (f'Gọi số {unit} nhiều nhất có thể chia được là $x$ ($x\\in\\mathbb{{N}}^*$).\n\n'
                 f'Vì các số ${"$, $".join(map(str, ns))}$ đều được chia đều vào $x$ {unit} nên ' +
                 ' và '.join(f'${n}\\,\\vdots\\,x$' for n in ns) + f', tức là $x\\in$ ƯC$({args})$. Mà $x$ lớn nhất nên $x=$ ƯCLN$({args})$.')
        sol, g = hcf_solution(ns, intro, unit, '')
        check(g, raw, f'Đề {de} Bài 4a')
        sol += f'Vậy có thể chia được nhiều nhất ${g}$ {unit}.'
        put(de, var, 'a', H, 'VD', HS, prompt, f'${g}$ {unit}.', sol)

    # HCF with the share of each group
    shares = [
        (7, 0, (195, 117), ('nam', 'nữ'), 'Học sinh khối 6 có $195$ nam và $117$ nữ tham gia lao động. Thầy phụ trách muốn chia thành các tổ sao cho số nam và số nữ ở mỗi tổ đều bằng nhau. Hỏi có thể chia được nhiều nhất mấy tổ? Khi đó mỗi tổ có bao nhiêu nam, bao nhiêu nữ?', 'tổ', 39),
        (7, 1, (144, 108), ('nam', 'nữ'), 'Một đoàn có $144$ nam và $108$ nữ tham gia hoạt động ngoại khóa. Người phụ trách muốn chia thành các tổ sao cho số nam và số nữ ở mỗi tổ đều bằng nhau. Hỏi có thể chia được nhiều nhất mấy tổ? Khi đó mỗi tổ có bao nhiêu nam, bao nhiêu nữ?', 'tổ', 36),
        (8, 0, (24, 48, 36), ('quyển vở', 'bút bi', 'bút chì'), 'Cô tổng phụ trách muốn chia $24$ quyển vở, $48$ bút bi và $36$ bút chì thành một số phần quà như nhau để tặng các bạn có hoàn cảnh khó khăn. Hỏi có thể chia được nhiều nhất bao nhiêu phần quà? Khi đó mỗi phần quà có bao nhiêu quyển vở, bao nhiêu bút bi và bao nhiêu bút chì?', 'phần quà', 12),
        (8, 1, (30, 45, 60), ('quyển vở', 'bút bi', 'bút chì'), 'Một nhóm muốn chia $30$ quyển vở, $45$ bút bi và $60$ bút chì thành một số phần quà như nhau. Hỏi có thể chia được nhiều nhất bao nhiêu phần quà? Khi đó mỗi phần quà có bao nhiêu quyển vở, bao nhiêu bút bi và bao nhiêu bút chì?', 'phần quà', 15),
    ]
    for de, var, ns, names, prompt, unit, raw in shares:
        args = ',\\,'.join(map(str, ns))
        intro = (f'Gọi số {unit} nhiều nhất có thể chia được là $x$ ($x\\in\\mathbb{{N}}^*$).\n\n'
                 'Vì ' + ', '.join(f'${n}$ {nm}' for n, nm in zip(ns, names)) + f' đều được chia đều vào $x$ {unit} nên '
                 + ', '.join(f'${n}\\,\\vdots\\,x$' for n in ns) + f', tức là $x\\in$ ƯC$({args})$. Mà $x$ lớn nhất nên $x=$ ƯCLN$({args})$.')
        g = reduce(gcd, ns)
        check(g, raw, f'Đề {de} Bài 4a')
        each = [n // g for n in ns]
        extra = 'Khi đó mỗi ' + unit.split()[0] + ' có ' + '; '.join(f'${n}:{g}={e}$ ({nm})' for n, e, nm in zip(ns, each, names)) + '.'
        sol, _ = hcf_solution(ns, intro, unit, '', extra)
        listing = ', '.join(f'${e}$ {nm}' for e, nm in zip(each, names))
        sol += f'Vậy có thể chia được nhiều nhất ${g}$ {unit}; mỗi {unit.split()[0]} có {listing}.'
        put(de, var, 'a', H, 'VD', HS, prompt, f'${g}$ {unit}; mỗi {unit.split()[0]} có {listing}.', sol)

    # square plots
    for de, var, (L, Wd), raw in ((11, 0, (60, 36), (12, 15)), (11, 1, (84, 48), (12, 28))):
        g = gcd(L, Wd)
        n = (L // g) * (Wd // g)
        check((g, n), raw, f'Đề {de} Bài 4a')
        prompt = (f'Một đám đất hình chữ nhật dài ${L}$ m, rộng ${Wd}$ m. Người ta muốn chia đám đất thành từng khoảnh đất hình vuông bằng nhau '
                  f'để trồng {"các loại " if not var else ""}rau. Tính độ dài lớn nhất của cạnh hình vuông và số khoảnh đất chia được.')
        sol = (f'Gọi độ dài cạnh hình vuông là $a$ (m), $a\\in\\mathbb{{N}}^*$.\n\n'
               f'Để chia hết đám đất thành các hình vuông bằng nhau thì chiều dài và chiều rộng đều phải chia hết cho $a$: ${L}\\,\\vdots\\,a$ và ${Wd}\\,\\vdots\\,a$, '
               f'tức là $a\\in$ ƯC$({L},\\,{Wd})$. Mà $a$ lớn nhất nên $a=$ ƯCLN$({L},\\,{Wd})$.\n\n'
               f'Ta có {factorisation_lines((L, Wd))}. Suy ra ƯCLN$({L},\\,{Wd})={factor_tex(g)}={g}$.\n\n'
               f'Khi đó chiều dài chia được ${L}:{g}={L // g}$ cạnh hình vuông, chiều rộng chia được ${Wd}:{g}={Wd // g}$ cạnh hình vuông, '
               f'nên số khoảnh đất là ${L // g}\\cdot {Wd // g}={n}$.\n\n'
               f'Vậy cạnh hình vuông dài nhất là ${g}$ m và chia được ${n}$ khoảnh đất.')
        put(de, var, 'a', H, 'VD', 'Chia hình chữ nhật thành hình vuông lớn nhất', prompt, f'Cạnh dài nhất ${g}$ m; ${n}$ khoảnh đất.', sol)

    # LCM problems
    lcm_items = [
        (4, 0, (12, 15, 18), (400, 600), 'Một số sách nếu xếp thành từng bó $12$ quyển, $15$ quyển hoặc $18$ quyển đều vừa đủ bó. Tính số sách đó, biết số sách trong khoảng từ $400$ đến $600$ quyển.', 'sách', 540),
        (4, 1, (10, 15, 20), (250, 350), 'Một số quyển vở nếu xếp thành từng chồng $10$ quyển, $15$ quyển hoặc $20$ quyển đều vừa đủ. Tính số vở đó, biết số vở trong khoảng từ $250$ đến $350$ quyển.', 'vở', 300),
        (6, 0, (8, 12, 15), (300, 400), 'Trong đợt quyên góp sách của thư viện, số quyển sách học sinh khối 6 của một trường quyên góp được trong khoảng từ $300$ đến $400$ quyển. Nếu xếp mỗi chồng $8$ quyển, $12$ quyển hay $15$ quyển đều vừa đủ, không thừa quyển nào. Tính số quyển sách đã quyên góp.', 'sách', 360),
        (6, 1, (6, 8, 10), (200, 300), 'Số quyển truyện học sinh khối 6 một trường quyên góp được trong khoảng từ $200$ đến $300$ quyển. Nếu xếp mỗi chồng $6$ quyển, $8$ quyển hay $10$ quyển đều vừa đủ, không thừa quyển nào. Tính số quyển truyện đã quyên góp.', 'truyện', 240),
    ]
    for de, var, ns, (lo, hi), prompt, what, raw in lcm_items:
        pile = 'bó' if de == 4 and not var else 'chồng'
        l = reduce(LCM, ns)
        mults = [l * k for k in range(0, hi // l + 2)]
        ok = [m for m in mults if lo <= m <= hi]
        check(ok, [raw], f'Đề {de} Bài 4a')
        args = ',\\,'.join(map(str, ns))
        sol = (f'Gọi số quyển {what} là $x$ ($x\\in\\mathbb{{N}}$, ${lo}\\le x\\le {hi}$).\n\n'
               f'Vì xếp thành từng {pile} ' + ', '.join(f'${n}$' for n in ns) + f' quyển đều vừa đủ nên ' + ', '.join(f'$x\\,\\vdots\\,{n}$' for n in ns)
               + f', tức là $x\\in$ BC$({args})$.\n\n'
               f'Ta có {factorisation_lines(ns)}. Suy ra BCNN$({args})={factor_tex(l)}={l}$.\n\n'
               f'Do đó BC$({args})=$ B$({l})={setl(mults)[:-2]};\\,\\dots\\}}$.\n\n'
               f'Vì ${lo}\\le x\\le {hi}$ nên $x={raw}$.\n\n'
               f'Vậy số quyển {what} là ${raw}$ quyển.')
        put(de, var, 'a', 'g6/lowest-common-multiple', 'VD', 'Bài toán thực tế về BCNN', prompt, f'${raw}$ quyển.', sol)

    # --- part b: integers (or whole numbers) in context
    I = 'g6/add-subtract-integers'
    M = 'g6/multiplying-integers'
    deg = '^\\circ\\mathrm{C}'
    b_items = [
        (1, 0, I, 'VD', 'Một tủ cấp đông khi chưa bật có nhiệt độ $22' + deg + '$. Khi bật tủ, nhiệt độ bên trong tủ giảm $2' + deg + '$ mỗi phút. Hỏi phải mất bao lâu để tủ đạt $-10' + deg + '$?',
         [('Nhiệt độ cần giảm là', '22-(-10)', '22+10'), ('Thời gian cần là', '32:2', None)], 'Vậy phải mất $16$ phút để tủ đạt $-10' + deg + '$.', '$16$ phút.', 16, '(22-(-10))//2'),
        (1, 1, I, 'VD', 'Một kho lạnh có nhiệt độ $25' + deg + '$. Khi bật máy, nhiệt độ trong kho giảm $5' + deg + '$ mỗi phút. Hỏi mất bao lâu để kho đạt $-15' + deg + '$?',
         [('Nhiệt độ cần giảm là', '25-(-15)', '25+15'), ('Thời gian cần là', '40:5', None)], 'Vậy mất $8$ phút để kho đạt $-15' + deg + '$.', '$8$ phút.', 8, '(25-(-15))//5'),
        (2, 0, I, 'VD', 'Một bạn đang ngồi trên máy bay thấy màn hình báo nhiệt độ bên ngoài là $-17' + deg + '$. Máy bay đang hạ cánh, nhiệt độ bên ngoài trung bình mỗi phút tăng $4' + deg + '$. Hỏi sau $10$ phút nữa nhiệt độ bên ngoài máy bay là bao nhiêu độ C?',
         [('Sau $10$ phút nhiệt độ tăng thêm', '4\\cdot 10', None), ('Nhiệt độ bên ngoài máy bay lúc đó là', '-17+40', None)], 'Vậy sau $10$ phút nhiệt độ bên ngoài máy bay là $23' + deg + '$.', '$23' + deg + '$.', 23, '-17+4*10'),
        (2, 1, I, 'VD', 'Máy bay đang hạ cánh, nhiệt độ bên ngoài hiện là $-25' + deg + '$ và trung bình mỗi phút tăng $3' + deg + '$. Hỏi sau $10$ phút nữa nhiệt độ bên ngoài là bao nhiêu độ C?',
         [('Sau $10$ phút nhiệt độ tăng thêm', '3\\cdot 10', None), ('Nhiệt độ bên ngoài lúc đó là', '-25+30', None)], 'Vậy sau $10$ phút nhiệt độ bên ngoài là $5' + deg + '$.', '$5' + deg + '$.', 5, '-25+3*10'),
        (3, 0, M, 'VD', 'Nhiệt độ đầu tuần tại một trạm nghiên cứu ở Bắc Cực là $-20' + deg + '$. Sau $5$ ngày, nhiệt độ tại đây là $-30' + deg + '$. Hỏi trung bình mỗi ngày nhiệt độ thay đổi bao nhiêu độ C?',
         [('Sau $5$ ngày nhiệt độ thay đổi', '-30-(-20)', '-30+20'), ('Trung bình mỗi ngày nhiệt độ thay đổi', '(-10):5', None)],
         'Vậy trung bình mỗi ngày nhiệt độ thay đổi $-2' + deg + '$, tức là giảm $2' + deg + '$.', 'Thay đổi $-2' + deg + '$ mỗi ngày (giảm $2' + deg + '$).', -2, '(-30-(-20))//5'),
        (3, 1, M, 'VD', 'Nhiệt độ đầu tuần tại một trạm quan sát là $-15' + deg + '$. Sau $4$ ngày, nhiệt độ là $-35' + deg + '$. Hỏi trung bình mỗi ngày nhiệt độ thay đổi bao nhiêu độ C?',
         [('Sau $4$ ngày nhiệt độ thay đổi', '-35-(-15)', '-35+15'), ('Trung bình mỗi ngày nhiệt độ thay đổi', '(-20):4', None)],
         'Vậy trung bình mỗi ngày nhiệt độ thay đổi $-5' + deg + '$, tức là giảm $5' + deg + '$.', 'Thay đổi $-5' + deg + '$ mỗi ngày (giảm $5' + deg + '$).', -5, '(-35-(-15))//4'),
        (4, 0, I, 'TH', 'Nhiệt độ bên ngoài của một máy bay ở độ cao $10\\,000$ m là $-48' + deg + '$. Khi hạ cánh, nhiệt độ ở sân bay là $27' + deg + '$. Hỏi nhiệt độ bên ngoài máy bay ở độ cao $10\\,000$ m và khi hạ cánh chênh lệch nhau bao nhiêu độ C?',
         [('Độ chênh lệch nhiệt độ là', '27-(-48)', '27+48')], 'Vậy nhiệt độ chênh lệch nhau $75' + deg + '$.', '$75' + deg + '$.', 75, '27-(-48)'),
        (4, 1, I, 'TH', 'Nhiệt độ bên ngoài của một máy bay ở độ cao $9\\,000$ m là $-35' + deg + '$. Khi hạ cánh, nhiệt độ ở sân bay là $18' + deg + '$. Hỏi nhiệt độ bên ngoài máy bay ở độ cao $9\\,000$ m và khi hạ cánh chênh lệch nhau bao nhiêu độ C?',
         [('Độ chênh lệch nhiệt độ là', '18-(-35)', '18+35')], 'Vậy nhiệt độ chênh lệch nhau $53' + deg + '$.', '$53' + deg + '$.', 53, '18-(-35)'),
        # (5, 0, 'b') asks "giảm mấy lần", which the outline leaves unclear: left out
        (5, 1, I, 'TH', 'Vào một ngày mùa đông ở một thành phố, nhiệt độ lúc $6$ giờ sáng là $-3' + deg + '$. Lúc $18$ giờ cùng ngày, nhiệt độ giảm $6' + deg + '$ so với lúc $6$ giờ sáng. Hỏi nhiệt độ lúc $18$ giờ là bao nhiêu độ C?',
         [('Nhiệt độ lúc $18$ giờ là', '-3-6', '(-3)+(-6)')], 'Vậy nhiệt độ lúc $18$ giờ là $-9' + deg + '$.', '$-9' + deg + '$.', -9, '-3-6'),
        (6, 0, I, 'TH', 'Một công ty nhập khẩu hàng đông lạnh cần bảo quản hàng hóa ở một nhiệt độ cố định. Do hàng nhiều hơn dự kiến nên công ty phải giảm nhiệt độ xuống thêm $4' + deg + '$, khi đó nhiệt độ là $-11' + deg + '$. Hỏi nhiệt độ cố định ban đầu là bao nhiêu?',
         [('Nhiệt độ ban đầu giảm $4' + deg + '$ thì được $-11' + deg + '$, nên nhiệt độ ban đầu là', '-11+4', None)], 'Vậy nhiệt độ cố định ban đầu là $-7' + deg + '$.', '$-7' + deg + '$.', -7, '-11+4'),
        (6, 1, I, 'TH', 'Một kho lạnh bảo quản hàng ở một nhiệt độ cố định. Do hàng nhiều hơn dự kiến nên phải giảm nhiệt độ xuống thêm $5' + deg + '$, khi đó nhiệt độ là $-18' + deg + '$. Hỏi nhiệt độ cố định ban đầu là bao nhiêu?',
         [('Nhiệt độ ban đầu giảm $5' + deg + '$ thì được $-18' + deg + '$, nên nhiệt độ ban đầu là', '-18+5', None)], 'Vậy nhiệt độ cố định ban đầu là $-13' + deg + '$.', '$-13' + deg + '$.', -13, '-18+5'),
        (7, 0, I, 'VD', 'Một bạn đang ngồi trên máy bay thấy màn hình báo nhiệt độ bên ngoài là $-28' + deg + '$. Máy bay đang hạ cánh, nhiệt độ bên ngoài trung bình mỗi phút tăng $4' + deg + '$. Hỏi sau $10$ phút nữa nhiệt độ bên ngoài máy bay là bao nhiêu độ C?',
         [('Sau $10$ phút nhiệt độ tăng thêm', '4\\cdot 10', None), ('Nhiệt độ bên ngoài máy bay lúc đó là', '-28+40', None)], 'Vậy sau $10$ phút nhiệt độ bên ngoài máy bay là $12' + deg + '$.', '$12' + deg + '$.', 12, '-28+4*10'),
        (7, 1, I, 'VD', 'Máy bay đang hạ cánh, nhiệt độ bên ngoài hiện là $-35' + deg + '$ và trung bình mỗi phút tăng $3' + deg + '$. Hỏi sau $10$ phút nữa nhiệt độ bên ngoài là bao nhiêu độ C?',
         [('Sau $10$ phút nhiệt độ tăng thêm', '3\\cdot 10', None), ('Nhiệt độ bên ngoài lúc đó là', '-35+30', None)], 'Vậy sau $10$ phút nhiệt độ bên ngoài là $-5' + deg + '$.', '$-5' + deg + '$.', -5, '-35+3*10'),
        (8, 0, I, 'TH', 'Nhiệt độ ở một vùng là $-10' + deg + '$ vào buổi sáng. Sau $4$ giờ, nhiệt độ tăng thêm $6' + deg + '$. Hỏi trung bình mỗi giờ nhiệt độ thay đổi bao nhiêu độ C?',
         [('Trong $4$ giờ nhiệt độ thay đổi $+6' + deg + '$, nên trung bình mỗi giờ nhiệt độ thay đổi', '6:4', None)],
         'Vậy trung bình mỗi giờ nhiệt độ tăng $1{,}5' + deg + '$.', 'Tăng $1{,}5' + deg + '$ mỗi giờ.', 1.5, '6/4'),
        (8, 1, I, 'TH', 'Nhiệt độ ở một vùng là $-12' + deg + '$ vào buổi sáng. Sau $3$ giờ, nhiệt độ tăng thêm $9' + deg + '$. Hỏi trung bình mỗi giờ nhiệt độ thay đổi bao nhiêu độ C?',
         [('Trong $3$ giờ nhiệt độ thay đổi $+9' + deg + '$, nên trung bình mỗi giờ nhiệt độ thay đổi', '9:3', None)],
         'Vậy trung bình mỗi giờ nhiệt độ tăng $3' + deg + '$.', 'Tăng $3' + deg + '$ mỗi giờ.', 3, '9//3'),
        (9, 0, I, 'VD', 'Một kho lạnh đang ở nhiệt độ $8' + deg + '$. Một công nhân đặt chế độ để nhiệt độ trong kho trung bình mỗi phút giảm $2' + deg + '$. Hỏi sau $5$ phút nữa nhiệt độ trong kho là bao nhiêu độ C?',
         [('Sau $5$ phút nhiệt độ giảm', '2\\cdot 5', None), ('Nhiệt độ trong kho lúc đó là', '8-10', None)], 'Vậy sau $5$ phút nhiệt độ trong kho là $-2' + deg + '$.', '$-2' + deg + '$.', -2, '8-2*5'),
        (9, 1, I, 'VD', 'Một kho lạnh đang ở nhiệt độ $6' + deg + '$, nhiệt độ trong kho trung bình mỗi phút giảm $3' + deg + '$. Hỏi sau $4$ phút nữa nhiệt độ trong kho là bao nhiêu độ C?',
         [('Sau $4$ phút nhiệt độ giảm', '3\\cdot 4', None), ('Nhiệt độ trong kho lúc đó là', '6-12', None)], 'Vậy sau $4$ phút nhiệt độ trong kho là $-6' + deg + '$.', '$-6' + deg + '$.', -6, '6-3*4'),
        (10, 0, 'g6/add-subtract-natural-numbers', 'TH', 'Một máy điều hòa đang tắt, nhiệt độ trong phòng là $30' + deg + '$. Khi bật máy, nhiệt độ trong phòng giảm $2' + deg + '$ mỗi phút. Hỏi sau bao nhiêu phút thì nhiệt độ trong phòng đạt $20' + deg + '$?',
         [('Nhiệt độ cần giảm là', '30-20', None), ('Thời gian cần là', '10:2', None)], 'Vậy sau $5$ phút nhiệt độ trong phòng đạt $20' + deg + '$.', '$5$ phút.', 5, '(30-20)//2'),
        (10, 1, 'g6/add-subtract-natural-numbers', 'TH', 'Một máy điều hòa đang tắt, nhiệt độ trong phòng là $32' + deg + '$. Khi bật máy, nhiệt độ giảm $3' + deg + '$ mỗi phút. Hỏi sau bao nhiêu phút thì nhiệt độ trong phòng đạt $20' + deg + '$?',
         [('Nhiệt độ cần giảm là', '32-20', None), ('Thời gian cần là', '12:3', None)], 'Vậy sau $4$ phút nhiệt độ trong phòng đạt $20' + deg + '$.', '$4$ phút.', 4, '(32-20)//3'),
        (11, 0, M, 'TH', 'Một phân xưởng may chuyển sang may mẫu váy mới, mỗi ngày may $500$ chiếc. Biết số vải để may mỗi chiếc váy theo mẫu mới giảm đi $2\\ \\mathrm{dm}^2$. Vậy số vải để may $500$ chiếc váy theo mẫu mới tăng bao nhiêu đề-xi-mét vuông?',
         [('Mỗi chiếc váy, số vải "tăng" $-2\\ \\mathrm{dm}^2$ (giảm $2\\ \\mathrm{dm}^2$). Với $500$ chiếc váy, số vải tăng', '500\\cdot(-2)', None)],
         'Vậy số vải để may $500$ chiếc váy tăng $-1\\,000\\ \\mathrm{dm}^2$, nghĩa là giảm $1\\,000\\ \\mathrm{dm}^2$.', 'Tăng $-1\\,000\\ \\mathrm{dm}^2$ (tức là giảm $1\\,000\\ \\mathrm{dm}^2$).', -1000, '500*(-2)'),
        (11, 1, M, 'TH', 'Một xưởng may mỗi ngày may $300$ chiếc áo. Biết số vải để may mỗi chiếc áo theo mẫu mới giảm đi $3\\ \\mathrm{dm}^2$. Vậy số vải để may $300$ chiếc áo theo mẫu mới tăng bao nhiêu đề-xi-mét vuông?',
         [('Mỗi chiếc áo, số vải "tăng" $-3\\ \\mathrm{dm}^2$ (giảm $3\\ \\mathrm{dm}^2$). Với $300$ chiếc áo, số vải tăng', '300\\cdot(-3)', None)],
         'Vậy số vải để may $300$ chiếc áo tăng $-900\\ \\mathrm{dm}^2$, nghĩa là giảm $900\\ \\mathrm{dm}^2$.', 'Tăng $-900\\ \\mathrm{dm}^2$ (tức là giảm $900\\ \\mathrm{dm}^2$).', -900, '300*(-3)'),
        (12, 0, I, 'VD', 'Một tủ cấp đông khi chưa bật có nhiệt độ $21' + deg + '$. Khi bật tủ, nhiệt độ bên trong tủ giảm $3' + deg + '$ mỗi phút. Hỏi phải mất bao lâu để tủ đạt $-12' + deg + '$?',
         [('Nhiệt độ cần giảm là', '21-(-12)', '21+12'), ('Thời gian cần là', '33:3', None)], 'Vậy phải mất $11$ phút để tủ đạt $-12' + deg + '$.', '$11$ phút.', 11, '(21-(-12))//3'),
        # (12, 1, 'b') repeats the numbers of Đề 1 Bài 4b (biến thể): left out
    ]
    for de, var, lesson, level, prompt, steps, concl, answer, raw, py in b_items:
        val = eval(py)
        check(val, raw, f'Đề {de} Bài 4b')
        lines = []
        for words, a, b in steps:
            v = eval(a.replace('\\cdot', '*').replace(':', '/'))
            v = int(v) if v == int(v) else v
            mid = f'={b}' if b else ''
            lines.append(f'{words} ${a}{mid}={num(v)}$' + (' (phút).' if 'Thời gian' in words else ('.' if 'dm' in prompt else f' $\\left({deg}\\right)$.')))
        sol = '\n\n'.join(lines) + '\n\n' + concl
        skill = 'Bài toán thực tế về nhiệt độ' if 'dm' not in prompt else 'Ý nghĩa của tích với số âm trong thực tế'
        put(de, var, 'b', lesson, level, skill, prompt, answer, sol)
