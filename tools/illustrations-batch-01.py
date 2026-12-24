"""Draw the first verified lesson illustration batch. Run from any directory.
The SVGs are shared by the Vietnamese and English lesson; no question/answer keys change.
"""
from pathlib import Path
from math import sqrt, dist, isclose
from xml.sax.saxutils import escape
from xml.etree import ElementTree as ET
import re

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/img/illustrations'
INK, BLUE, ORANGE, LIGHT = '#263747', '#1d5fa8', '#b45309', '#eaf3fc'
OUT.mkdir(parents=True, exist_ok=True)

def xy(p):
    return f'{p[0]:.3f},{p[1]:.3f}'

def check(actual, expected):
    assert isclose(actual, expected, abs_tol=1e-7), (actual, expected)

def points(P, origin, scale):
    return [(origin[0]+scale*x, origin[1]-scale*y) for x,y in P]

def poly(P, fill=LIGHT):
    return f'<polygon points="{" ".join(map(xy,P))}" fill="{fill}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>'

def line(A,B,dash=False,color=BLUE,width=2):
    return f'<line x1="{A[0]:.3f}" y1="{A[1]:.3f}" x2="{B[0]:.3f}" y2="{B[1]:.3f}" stroke="{color}" stroke-width="{width}" stroke-linecap="round"'+(' stroke-dasharray="6 4"' if dash else '')+'/>'

def text(x,y,s,c=INK):
    return f'<text x="{x:.3f}" y="{y:.3f}" font-family="Arial,sans-serif" font-size="16" font-weight="500" text-anchor="middle" dominant-baseline="middle" fill="{c}" stroke="white" stroke-width="3" stroke-linejoin="round" paint-order="stroke">{escape(s)}</text>'

def right(A,dx=1,dy=-1,sz=12):
    x,y=A
    return f'<polyline points="{xy((x+dx*sz,y))} {xy((x+dx*sz,y+dy*sz))} {xy((x,y+dy*sz))}" fill="none" stroke="{ORANGE}" stroke-width="1.8"/>'

def svg(name,w,h,items):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="100%" height="100%" rx="8" fill="white"/>'+''.join(items)+'</svg>\n'
    ET.fromstring(s)
    (OUT / (name+'.svg')).write_text(s, encoding='utf-8')

def parallelogram(name,a,b,dx,dy,labels=None,altitude=False):
    check(dist((0,0),(dx,dy)),b)
    P = [(0,0),(a,0),(a+dx,dy),(dx,dy)]
    A,B,C,D=points(P,(56,174), min(21,250/(a+dx),130/dy))
    assert dist(A,B)>0
    out=[poly([A,B,C,D])]
    if labels:
        for p,(ox,oy),lab in zip([A,B,C,D],[(-13,14),(13,14),(13,-14),(-13,-14)],labels):
            out.append(text(p[0]+ox,p[1]+oy,lab))
    out += [text((A[0]+B[0])/2,A[1]+17,f'{a} cm',BLUE),text((A[0]+D[0])/2-26,(A[1]+D[1])/2,f'{b} cm',BLUE)]
    if altitude:
        H=(D[0],A[1])
        out += [line(D,H,True),right(H),text(D[0]+27,(D[1]+H[1])/2,f'{dy} cm',BLUE)]
    svg(name,360,210,out)

parallelogram('g4-parallelogram-6-5',6,5,3,4,'ABCD')
# Rhombus 7 cm: exact 7*(3/5,4/5); label only the given side.
r=7; P=[(0,0),(r,0),(r+4.2,5.6),(4.2,5.6)]
for k in range(4): check(dist(P[k],P[(k+1)%4]), r)
A,B,C,D=points(P,(53,177),20)
svg('g4-rhombus-7',360,220,[poly([A,B,C,D]),text(A[0]-14,A[1]+14,'M'),text(B[0]+14,B[1]+14,'N'),text(C[0]+14,C[1]-14,'P'),text(D[0]-13,D[1]-14,'Q'),text((A[0]+B[0])/2,A[1]+18,'7 cm',BLUE)])
# Two cells in different positions, with equal bar lengths. The same scale is used.
out=[]
for cx,dx,dy in [(107,7,24),(270,20,15)]:
    r=25; P=[(0,0),(r,0),(r+dx,dy),(dx,dy)]
    for k in range(4): check(dist(P[k],P[(k+1)%4]),r)
    sc=3.4; center=(r+dx)/2
    A,B,C,D=points(P,(cx-center*sc,154),sc)
    out += [poly([A,B,C,D],'#fff1d7'),text((A[0]+B[0])/2,A[1]+18,'25 cm',BLUE)]
svg('g4-folding-gate',375,190,out)

parallelogram('g6-parallelogram-10-6',10,6,sqrt(11),5,altitude=True)
# Rhombus: half-diagonals 4 and 3, all four sides 5. No calculated area or perimeter.
P=[(-4,0),(0,3),(4,0),(0,-3)]
for k in range(4): check(dist(P[k],P[(k+1)%4]),5)
check(dist(P[0],P[2]),8); check(dist(P[1],P[3]),6)
A,B,C,D=points(P,(180,104),23)
# Dimension lines span the FULL diagonals, not a half-diagonal.
svg('g6-rhombus-diagonals',390,242,[poly([A,B,C,D]),line(A,C,True),line(B,D,True),right((180,104)),
    line((A[0],A[1]),(A[0],208),True,color=INK,width=1),line((C[0],C[1]),(C[0],208),True,color=INK,width=1),
    line((A[0],208),(C[0],208)),line((A[0],202),(A[0],214)),line((C[0],202),(C[0],214)),text(180,225,'8 cm',BLUE),
    line((B[0],B[1]),(296,B[1]),True,color=INK,width=1),line((D[0],D[1]),(296,D[1]),True,color=INK,width=1),
    line((296,B[1]),(296,D[1])),line((290,B[1]),(302,B[1])),line((290,D[1]),(302,D[1])),text(322,104,'6 cm',BLUE),text(106,57,'5 cm',BLUE)])
# Isosceles trapezium: bases 9 and 15, legs 5 and height 4.
P=[(0,0),(15,0),(12,4),(3,4)]
check(dist(P[0],P[3]),5);check(dist(P[1],P[2]),5)
A,B,C,D=points(P,(42,156),18)
H=(D[0],A[1])
svg('g6-trapezium-9-15',360,205,[poly([A,B,C,D]),line(D,H,True),right(H),text((A[0]+B[0])/2,A[1]+18,'15 m',BLUE),text((D[0]+C[0])/2,D[1]-17,'9 m',BLUE),text((A[0]+D[0])/2-18,(A[1]+D[1])/2,'5 m',BLUE),text((B[0]+C[0])/2+18,(B[1]+C[1])/2,'5 m',BLUE),text(H[0]+25,(H[1]+D[1])/2,'4 m',BLUE)])

def triangle_panel(origin,scale,b,c,labels,a_label,b_label,hyp_label,letter=''):
    # right angle at first point; horizontal and vertical lengths b, c.
    A,B,C=points([(0,0),(b,0),(0,c)],origin,scale)
    out=[poly([A,B,C]),right(A),text(A[0]-12,A[1]+13,labels[0]),text(B[0]+12,B[1]+13,labels[1]),text(C[0]-12,C[1]-14,labels[2])]
    if a_label: out.append(text((A[0]+B[0])/2,A[1]+17,a_label,BLUE))
    if b_label: out.append(text(A[0]-18,(A[1]+C[1])/2,b_label,BLUE))
    if hyp_label: out.append(text((B[0]+C[0])/2+14,(B[1]+C[1])/2-10,hyp_label,BLUE))
    if letter: out.append(text(origin[0]-16,18,letter))
    return out

check(sqrt(6**2+8**2),10);check(sqrt(5**2+12**2),13)
svg('g8-right-triangles',380,230,triangle_panel((42,184),17,6,8,'ABC','6','8','?', 'a)')+triangle_panel((222,184),11,5,12,'DEF','5','?','13','b)'))
svg('g8-right-triangle-2-3',250,230,triangle_panel((66,176),43,2,3,'ABC','2','3','?'))
# In the diagonal example the diagram explicitly does not label either diagonal with its answer.
out=[]
for x,y,a,b,sc,tag in [(26,155,12,5,16,'a)'),(275,155,4,4,20,'b)')]:
    A,B,C,D=points([(0,0),(a,0),(a,b),(0,b)],(x,y),sc)
    out += [poly([A,B,C,D]),line(A,C),right(B,dx=-1),text((A[0]+B[0])/2,A[1]+17,str(a),BLUE),text(B[0]+18,(B[1]+C[1])/2,str(b),BLUE),text((A[0]+C[0])/2,(A[1]+C[1])/2-12,'?',BLUE),text(x,27,tag)]
svg('g8-rectangle-square-diagonals',390,196,out)
# Equilateral triangle: the altitude divides base into equal halves, but neither half nor altitude is labelled with its computed value.
P=[(0,0),(6,0),(3,3*sqrt(3))]
for k in range(3):check(dist(P[k],P[(k+1)%3]),6)
A,B,C=points(P,(58,192),30);H=(C[0],A[1])
svg('g8-equilateral-altitude',300,235,[poly([A,B,C]),line(C,H,True),right(H),text((A[0]+B[0])/2,A[1]+17,'6',BLUE),text(H[0]+15,(H[1]+C[1])/2,'?',BLUE)])
# Ladder: each position has length 5 m. Show both in one common wall-ground diagram.
check(dist((0,4),(3,0)),5);check(dist((0,3),(4,0)),5)
O,T1,F1,T2,F2=points([(0,0),(0,4),(3,0),(0,3),(4,0)],(70,184),33)
svg('g8-ladder-two-positions',285,235,[line((70,23),O,color=INK,width=4),line(O,(244,184),color=INK,width=4),right(O),line(T1,F1,color=BLUE,width=3),line(T2,F2,True,color=ORANGE,width=3),text(125,82,'5 m',BLUE),text(182,128,'5 m',ORANGE),text((O[0]+F1[0])/2,201,'3 m',BLUE),text((F1[0]+F2[0])/2,218,'1 m',ORANGE),line(F1,(F1[0],208),True,color=ORANGE,width=1),line(F2,(F2[0],208),True,color=ORANGE,width=1),line((47,T1[1]),(64,T1[1]),True,color=ORANGE,width=1),line((47,T2[1]),(64,T2[1]),True,color=ORANGE,width=1),line((47,T1[1]),(47,T2[1]),color=ORANGE),line((41,T1[1]),(53,T1[1]),color=ORANGE),line((41,T2[1]),(53,T2[1]),color=ORANGE),text(29,(T1[1]+T2[1])/2,'?',ORANGE)])

# Bilingual descriptions; positions are at the end of a problem / before the worked answer.
cases=[
(4,'parallelograms-and-rhombuses',1,'g4-parallelogram-6-5','Hình bình hành ABCD có cạnh AB ghi 6 cm và cạnh AD ghi 5 cm.','Parallelogram ABCD with AB labelled 6 cm and AD labelled 5 cm.'),
(4,'parallelograms-and-rhombuses',2,'g4-rhombus-7','Hình thoi MNPQ, cạnh MN ghi 7 cm.','Rhombus MNPQ with side MN labelled 7 cm.'),
(4,'parallelograms-and-rhombuses',5,'g4-folding-gate','Hai ô hình thoi của cổng ở hai độ nghiêng khác nhau, mỗi ô có cạnh ghi 25 cm.','Two rhombus gate cells at different slants, each with a side labelled 25 cm.'),
(6,'quadrilateral-perimeter-area',2,'g6-parallelogram-10-6','Hình bình hành có đáy 10 cm, cạnh bên 6 cm và đường cao vuông góc với đáy ghi 5 cm.','A parallelogram with base 10 cm, side 6 cm and perpendicular height 5 cm.'),
(6,'quadrilateral-perimeter-area',3,'g6-rhombus-diagonals','Hình thoi cạnh 5 cm, hai đường chéo vuông góc dài 8 cm và 6 cm.','A rhombus with side 5 cm and perpendicular diagonals 8 cm and 6 cm.'),
(6,'quadrilateral-perimeter-area',4,'g6-trapezium-9-15','Hình thang cân có hai đáy 9 m và 15 m, hai cạnh bên 5 m và chiều cao 4 m.','An isosceles trapezium with bases 9 m and 15 m, legs 5 m and height 4 m.'),
(8,'pythagoras-theorem',1,'g8-right-triangles','Hai tam giác vuông ABC và DEF; AB ghi 6, AC ghi 8; DE ghi 5, EF ghi 13.','Right-angled triangles ABC and DEF: AB labelled 6, AC 8; DE 5, EF 13.'),
(8,'pythagoras-theorem',2,'g8-right-triangle-2-3','Tam giác ABC vuông tại A, AB ghi 2, AC ghi 3, cạnh huyền chưa biết.','Triangle ABC right-angled at A, AB labelled 2, AC 3, unknown hypotenuse.'),
(8,'pythagoras-theorem',4,'g8-rectangle-square-diagonals','Hình chữ nhật cạnh 12 và 5, hình vuông cạnh 4; mỗi hình có một đường chéo chưa biết độ dài.','A rectangle with sides 12 and 5 and a square of side 4, each with an unknown diagonal.'),
(8,'pythagoras-theorem',5,'g8-equilateral-altitude','Tam giác đều cạnh 6, đường cao nét đứt vuông góc với đáy.','An equilateral triangle of side 6, with a dashed altitude perpendicular to the base.'),
(8,'pythagoras-theorem',6,'g8-ladder-two-positions','Hai vị trí của chiếc thang dài 5 m; chân ban đầu cách tường 3 m, sau đó dịch xa thêm 1 m.','Two positions of a 5 m ladder; its foot is initially 3 m from the wall, then moves 1 m further away.'),
]
for grade,slug,index,name,vi,en in cases:
    for lang,alt in [('vi',vi),('en',en)]:
        p=ROOT / f'content/{lang}/g{grade}/{slug}.md'
        s=p.read_text(encoding='utf-8')
        src=f'/assets/img/illustrations/{name}.svg'
        if src in s: continue
        boxes=list(re.finditer(r'^:::example[^\n]*\n[\s\S]*?^:::[ \t]*$',s,re.M))
        assert len(boxes)>=index,(p,index)
        m=boxes[index-1]
        block=m.group(0)
        # The first bold subsection or explanation is the beginning of the worked solution.
        match=re.search(r'\n\n(?=\*\*(?:Lời giải|Solution|Hiểu đề|Understand|Working|Giải|Solve))',block)
        if not match: raise RuntimeError(f'Missing solution boundary {p} example {index}')
        cut=match.start()
        inserted=f'\n\n![{alt}]({src})'
        p.write_text(s[:m.start()]+block[:cut]+inserted+block[cut:]+s[m.end():],encoding='utf-8')

# The introductory page previously showed only a cube in the comparison.
for lang,title,alt in [
    ('vi','Khối hộp chữ nhật','Khối hộp chữ nhật nhìn nghiêng, mặt trước là hình chữ nhật dài; cạnh khuất vẽ nét đứt'),
    ('en','A cuboid','A cuboid seen from an angle, with a long rectangular front face and dashed hidden edges')]:
    p=ROOT/f'content/{lang}/g1/cubes-and-cuboids.md'
    s=p.read_text(encoding='utf-8')
    if f':::diagram {title}\n' in s: continue
    block=f''':::diagram {title}
alt: {alt}
point A 0,0 ""
point B 4,0 ""
point C 4,2 ""
point D 0,2 ""
point E 1,1 ""
point F 5,1 ""
point G 5,3 ""
point H 1,3 ""
segment A B
segment B C
segment C D
segment D A
segment D H
segment C G
segment H G
segment B F
segment F G
segment A E dashed
segment E F dashed
segment E H dashed
:::'''
    m=re.search(r'^:::diagram[^\n]*\n[\s\S]*?^:::[ \t]*$',s,re.M)
    assert m
    p.write_text(s[:m.end()]+'\n\n'+block+s[m.end():],encoding='utf-8')
