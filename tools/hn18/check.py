import io, base64
from PIL import Image,ImageDraw,ImageFont
from solve import A,B,ask,require,validate,labels
from find import discover,match,eligible,dt
for g in [5,9,12]:
    require(match(g,f'Đề thi học kì I môn Toán lớp {g} Sở GDĐT Hà Nội 2026'))
    require(not match(g,f'Đề minh họa Toán {g} Hà Nội 2026'))
    require(not eligible(g,dt.datetime(2026,12,18,14,44)))
    require(eligible(g,dt.datetime(2026,12,18,15,35)))
validate(12,labels(12,22),['B']*12+['ĐSSĐ']*4+['3,5']*6)
im=Image.new('RGB',(800,480),'white')
ImageDraw.Draw(im).text((40,120),'12 × 7 = ?',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',64),fill='black')
buf=io.BytesIO()
im.save(buf,'PNG')
passed=[]
for model in (A,B):
    result=ask(model,'Read the expression and perform multiplication. Return the expression and a numeric result in JSON. Keys: expression, answer.',[base64.b64encode(buf.getvalue()).decode()],128)
    print(model,result,flush=True)
    passed.append(str(result['answer'])=='84')
require(all(passed))
print('Candidates', {g:len(v) for g,v in discover([5,9,12]).items()})
