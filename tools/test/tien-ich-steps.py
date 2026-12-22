"""Steps that show the new features of each tool in use (Nâng cấp tiện ích, 22/12/2026), for tien-ich-shots.py.
Each step: (name, JavaScript run on the page, or 'RELOAD', ms to wait before the picture)."""

def show(sel):   # scroll so the element sits near the top of the screen
    return "(() => { const e = document.querySelector('%s'); if (e) { e.scrollIntoView({ behavior: 'instant', block: 'start' }); window.scrollBy({ top: -80, behavior: 'instant' }); } })()" % sel

STEPS = {slug: [('chuong-trinh', show('.tl-learn'), 300)] for slug in
         ['ve-do-thi-ham-so', 'may-tinh-phan-so', 'mo-phong-xac-suat', 'bang-bien-thien-bang-xet-dau', 'tao-phieu-bai-tap', 'luyen-toan']}
