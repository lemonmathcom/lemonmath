# -*- coding: utf-8 -*-
"""Tính lại đáp án các câu soạn riêng bằng số và soi gợi ý có để lộ đáp số không."""
import json, sys, os, re, math
sys.path.insert(0, os.path.dirname(__file__))
from dung import value, tex, S, C, sqrt
from math import isclose, acos, degrees, pi, atan
T = lambda d: S(d) / C(d)
heron = lambda a, b, c: sqrt((a+b+c)/2 * ((a+b+c)/2-a) * ((a+b+c)/2-b) * ((a+b+c)/2-c))
third = lambda b, c, cosA: sqrt(b*b + c*c - 2*b*c*cosA)
def k182():
    a = 4; bc = None  # BM vuông góc CN, góc A = 60 (đọc từ đề), b²+c² = 5a²
    s2 = 5*a*a; bc = (s2 - a*a) / (2*C(60)); per = a + sqrt(s2 + 2*bc); return 0.5*bc*S(60) / (per/2)
def k179():
    AB = 70; Cg = 14.5; AC = AB*S(105.5)/S(Cg); return AC*S(30)
K = {1: C(150), 3: -3/5, 4: S(120)*C(30)+C(120)*S(30), 7: -sqrt(5)/3, 8: sum(C(20*k) for k in range(10)), 9: 60,
 118: third(3,5,C(120)), 119: 6/(2*S(30)), 120: .5*4*5*S(150), 121: heron(5,5,6), 123: third(8,10,C(60)), 124: sqrt(3), 126: 1/(2*S(45)),
 128: .5*4*5*S(30), 129: 5*S(60)/S(45), 130: third(4,5,C(60)), 132: third(3,4,-1/3), 133: third(7,8,.5), 134: (16+49-81)/56, 135: (25+64-81)/80,
 139: 5*S(40)/S(80), 140: 5*S(30)/S(45), 141: 26, 142: 30, 143: 1, 146: None, 147: None, 148: 5*S(40)/S(20), 151: third(6,8,.5), 152: third(8,5,.5), 153: 90,
 154: third(5,8,.8), 155: .5, 156: third(2,sqrt(3),C(150)), 157: heron(3,5,6), 158: .5*20*S(150), 159: 72, 160: .5*8*S(120), 161: 6, 162: 1,
 163: 6*sqrt(2)*3*sqrt(3)/sqrt(72+27), 164: None, 165: None, 170: sqrt(15)/8, 172: heron(20,28,32), 173: None, 174: third(7,5,.8), 175: third(4,5,1/8),
 176: third(3,sqrt(5),2/sqrt(5)), 177: sqrt(34), 178: 9.5/(2*S(60)), 179: k179(), 181: None, 182: k182(), 183: pi*(5/S(145)/2)**2, 184: 3/(2*S(60))}
items = json.load(open(sys.argv[1], encoding='utf8')); hints = json.load(open(sys.argv[2], encoding='utf8'))
show = [int(x) for x in sys.argv[3:]]
for i, e in K.items():
    it = items[i-1]['it']; v = value(it['o']['ABCD'.index(it['k'])])
    if e is None or v is None or not isclose(v, e, rel_tol=3e-2 if i in (139,148,172,178,179,183) else 1e-9): print(f'#{i} đáp án {it["k"]}: {tex(it["o"]["ABCD".index(it["k"])])} -> {v}; tính lại {e}')
for i in show: it = items[i-1]['it']; print(i, tex(it['q']), '|', [tex(o) for o in it['o']], it['k'])
leaks = 0
for key, h in hints.items():
    it = items[h['n']-1]['it']; o = it['o']['ABCD'.index(h['key'])]; v = value(o); t = re.sub(r'[\s$.{}]', '', tex(o))
    for n, g in enumerate(h['hints'], 1):
        ms = re.findall(r'\$([^$]*)\$', g)
        for m in ms:
            x = value('$' + m + '$')
            if v is not None and x is not None and abs(x - v) < 1e-9: leaks += 1; print(f'  LỘ? #{h["n"]} gợi ý {n}: {g}  (đáp số {tex(o)})')
            elif len(t) > 3 and t in re.sub(r'[\s{}]', '', m): leaks += 1; print(f'  LỘ? #{h["n"]} gợi ý {n}: {g}')
print('nghi lộ:', leaks)
