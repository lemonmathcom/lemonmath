#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Nhận bài gợi ý ba nấc do Gemini viết (gói ở giao-viec/goi-y-ba-nac/gemini/).
  python3 tools/qa/nhan_goi_y.py <thư mục hoặc GUI-CLAUDE.zip>          chỉ xem: đạt, chưa đạt, khác đáp án, ghi chú về đề
  python3 tools/qa/nhan_goi_y.py <…> --ghi                              ghi câu đạt vào data/hints/vi/g10-<chương>.json
Câu Gemini giải khác đáp án trên web KHÔNG được ghi: tính lại tay, đáp án web sai thì sửa ngân hàng, Gemini sai thì cho làm lại.
Câu đã có gợi ý soạn trước được giữ nguyên, trừ khi thêm --de."""
import json, os, re, subprocess, sys, tempfile, zipfile
REPO = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../..'); GM = REPO + '/giao-viec/goi-y-ba-nac/gemini'; sys.path.insert(0, GM)
import cham as K
CHUONG = dict(HB='functions-quadratics', VT='vectors', MT='statements-sets', DT='combinatorics', TK='statistics', XS='probability', TD='coordinate-geometry')

def main(argv):
    src = next(a for a in argv if not a.startswith('--')); hints = next((a[8:] for a in argv if a.startswith('--hints=')), REPO + '/data/hints/vi')
    if src.endswith('.zip'):
        d = tempfile.mkdtemp()
        with zipfile.ZipFile(src) as z:
            for n in z.namelist():
                if n.lower().endswith(('.txt', '.md')): open(os.path.join(d, os.path.basename(n)), 'wb').write(z.read(n))
        src = d
    if os.path.isdir(src + '/ket-qua'): src += '/ket-qua'
    du = K.doc_json(GM + '/du-lieu.json'); dat, hong, lech, ghichu, thieu = {}, [], [], [], []; n_goi = 0
    for goi, ds in du['goi'].items():
        got = K.cham_goi(du, goi, src)
        if not got: continue
        n_goi += 1; thieu += [m for m in ds if m not in got]
        for ma, (errs, warn, b) in got.items():
            q = du['cau'][ma]
            if warn: ghichu += [(ma, w) for w in warn if 'dùng chung' not in w]
            if b.get('DAPAN') == '?': continue
            if K.lech(du, ma, b): lech.append((ma, q, b)); continue
            if errs: hong.append((ma, errs)); continue
            dat[ma] = b
    tex = [[ma, k, f[1:-1]] for ma, b in dat.items() for k, t in b.items() if k[0] in 'GABCD' and k not in ('GHICHU', 'DAPAN') for f in K.FX.findall(t)]
    js = "const k=require('katex'),a=JSON.parse(require('fs').readFileSync(0,'utf8')),b=[];for(const [m,l,f] of a)try{k.renderToString(f,{throwOnError:true,strict:false})}catch(e){b.push([m,l,f,e.message])}console.log(JSON.stringify(b))"
    for ma, k, f, e in json.loads(subprocess.run(['node', '-e', js], input=json.dumps(tex), capture_output=True, text=True, cwd=REPO, check=True).stdout): dat.pop(ma, None); hong.append((ma, [f'{k}: công thức không vẽ được {f}: {e[:80]}']))
    print(f'{n_goi} gói: đạt {len(dat)}, chưa đạt {len(hong)}, thiếu {len(thieu)}, khác đáp án web {len(lech)}')
    if hong: print('\nCHƯA ĐẠT'); [print(' ', ma, '; '.join(e)) for ma, e in hong]
    if thieu: print('\nTHIẾU:', ' '.join(thieu))
    if lech:
        print('\nKHÁC ĐÁP ÁN TRÊN WEB (tính lại tay)')
        for ma, q, b in lech: print(f'  {ma} {q["key"]}: web {K.dap_an(du, ma)}, Gemini {b["DAPAN"]}\n     {q["q"][:400]}\n     {q["o"]}\n     ghi chú: {b.get("GHICHU", "")}')
    if ghichu: print('\nGHI CHÚ VỀ ĐỀ'); [print(' ', ma, w) for ma, w in ghichu]
    if '--ghi' not in argv: return
    os.makedirs(hints, exist_ok=True)
    for pre, ch in CHUONG.items():
        moi = {du['cau'][ma]['key']: dict(k=b['DAPAN'], h=[b['G1'], b['G2'], b['G3']], w={L: b[L] for L in 'ABCD' if L != b['DAPAN']}) for ma, b in dat.items() if ma[:2] == pre}
        if not moi: continue
        p = f'{hints}/g10-{ch}.json'; cu = json.load(open(p, encoding='utf8')) if os.path.exists(p) else {}; them = 0
        for k, v in moi.items():
            if k in cu and '--de' not in argv: continue
            them += k not in cu; cu[k] = v
        with open(p, 'w', encoding='utf8') as f: f.write('{\n' + ',\n'.join('  ' + json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in cu.items()) + '\n}\n')
        print(f'{p}: {len(cu)} câu, thêm {them}')
if __name__ == '__main__': main(sys.argv[1:])
