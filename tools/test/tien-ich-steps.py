"""Steps that show the new features of each tool in use (Nâng cấp tiện ích, 22/12/2026), for tien-ich-shots.py.
Each step: (name, JavaScript run on the page, or 'RELOAD', ms to wait before the picture)."""

def show(sel):   # scroll so the element sits near the top of the screen
    return "(() => { const e = document.querySelector('%s'); if (e) { e.scrollIntoView({ behavior: 'instant', block: 'start' }); window.scrollBy({ top: -80, behavior: 'instant' }); } })()" % sel

NAMES = 'Nguyễn An\\nTrần Bình\\nLê Chi\\nPhạm Dũng\\nHoàng Giang\\nVũ Hà\\nĐặng Khoa\\nBùi Lan\\nĐỗ Minh\\nHồ Nga\\nNgô Phúc\\nDương Quân'
STEPS = {
    'dong-ho-bam-gio': [
        ('gio-hay-dung', "(() => { document.querySelector('.tm-m').value = 7; document.querySelector('.tm-s').value = 30; document.querySelector('.tm-custom').requestSubmit(); })()", 400),
        ('gio-hay-dung-xem', show('.tm-set'), 300),
    ],
    'goi-ten-ngau-nhien': [
        ('nhap-lop', "(() => { const t = document.querySelector('#tl-names'); t.value = '" + NAMES + "'; t.dispatchEvent(new Event('input', { bubbles: true })); })()", 900),
        ('vang-hom-nay', "(() => { const a = document.querySelector('.tl-away'); a.open = true; const b = a.querySelectorAll('.tl-away-n'); b[1].click(); b[4].click(); a.scrollIntoView({ behavior: 'instant' }); window.scrollBy({ top: -80, behavior: 'instant' }); })()", 400),
        ('goi-ten', "(() => { document.querySelector('.np-pick').click(); })()", 4500),
    ],
    'chia-nhom-ngau-nhien': [
        ('chia', "(() => { document.querySelector('.gm-n').value = 3; document.querySelector('.gm-form').requestSubmit(); })()", 500),
        ('chia-xem', show('.gm-set'), 300),
    ],
    'giay-ke-o-he-truc': [
        ('luu-mau', "(() => { const d = document.querySelector('#gp-saved details'); d.open = true; d.querySelector('.tl-saved-name').value = 'Giấy ô li lớp 2'; d.querySelector('form').requestSubmit(); })()", 400),
        ('luu-mau-xem', show('#gp-saved'), 300),
    ],
    've-do-thi-ham-so': [
        ('luu-do-thi', "(() => { const d = document.querySelector('.gc-saved details'); d.open = true; d.querySelector('.tl-saved-name').value = 'Parabol và đường thẳng'; d.querySelector('form').requestSubmit(); })()", 400),
        ('luu-do-thi-xem', show('.gc-keep'), 300),
        ('mo-link', "location.hash = '#s=' + LMT.pack({ rows: [{ f: 'sin(x)' }, { f: 'x/2' }], params: {} })", 100),
        ('mo-link-tai', 'RELOAD', 2500),
        ('mo-link-xem', show('.tl-linked'), 300),
    ],
    'soan-cong-thuc-toan': [
        ('ghim', "(() => { document.querySelector('.ee-tex').click(); setTimeout(() => { const p = document.querySelector('.ee-pin'); if (p) p.click(); }, 300); })()", 900),
        ('ghim-xem', show('.ee-pins'), 300),
    ],
    'may-tinh-phan-so': [
        ('tu-tinh', "(() => { document.querySelector('#fc-try').click(); })()", 300),
        ('tu-tinh-xem', show('.fc-tools'), 300),
        ('tu-tinh-chua-gon', "(() => { document.querySelector('#fc-mine').value = '10/12'; document.querySelector('#fc-tryp').requestSubmit(); })()", 300),
        ('tu-tinh-dung', "(() => { document.querySelector('#fc-mine').value = '5/6'; document.querySelector('#fc-tryp').requestSubmit(); })()", 500),
    ],
    'mo-phong-xac-suat': [
        ('doan-truoc', "(() => { document.querySelector('#ps-gv').value = 40; document.querySelector('#ps-guess').requestSubmit(); document.querySelector('.ps-run [data-n=\"1000\"]').click(); })()", 900),
        ('doan-truoc-xem', show('#ps-line'), 400),
    ],
    'bang-bien-thien-bang-xet-dau': [
        ('luu-bang', "(() => { const d = document.querySelector('#vt-saved details'); d.open = true; d.querySelector('.tl-saved-name').value = 'Đề 15 phút 12A – câu 3'; d.querySelector('form').requestSubmit(); })()", 400),
        ('luu-bang-xem', show('#vt-saved'), 300),
    ],
    'tao-phieu-bai-tap': [
        ('phieu-da-luu', "(() => { const d = document.querySelector('#ws-saved details'); if (d) { d.open = true; } })()", 300),
        ('phieu-da-luu-xem', show('#ws-saved'), 300),
    ],
    'luyen-toan': [
        ('gia-lap-lan-truoc', "(async () => { const app = document.querySelector('#tl-app'); const base = new URL(app.dataset.bank, location.href); const idx = await (await fetch(new URL('practice/g6.json', base))).json(); const list = []; idx.chapters[0].lessons[0].items.slice(0, 3).forEach((x) => list.push({ id: 'g6:' + x.key, k: x.key, f: x.file, a: x.at, g: 'g6', b: 0, due: 0 })); localStorage.setItem('lm-tl-math-practice:again', JSON.stringify(list)); const k = (x) => x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); const days = []; for (let j = 3; j >= 1; j--) { const t = new Date(); t.setDate(t.getDate() - j); days.push(k(t)); } localStorage.setItem('lm-tl-math-practice:days', JSON.stringify(days)); })()", 300),
        ('quay-lai', 'RELOAD', 2000),
        ('quay-lai-xem', show('#mpb-habit'), 300),
        ('on-lai', "(() => { const b = document.querySelector('#mpb-again'); if (b) b.click(); })()", 2000),
    ],
    'bang-viet': [
        ('luu-bang-viet', "(() => { const d = document.querySelector('.wb-keep details'); d.open = true; d.querySelector('.tl-saved-name').value = '10A1 – Hàm số bậc hai'; d.querySelector('form').requestSubmit(); })()", 800),
        ('luu-bang-viet-xem', show('.wb-keep'), 300),
    ],
}
