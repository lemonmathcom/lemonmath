# Helpers to write Lemonmath's own bank questions (29/12/2026, task "nghiên cứu lại ngân hàng câu hỏi").
# Each chapter file builds a list with MC/TF/SA/TL, then them.py writes them into data/question-bank-lemonmath.json.
def MC(dang, lv, q, opts, key, expl):
    assert len(opts) == 4 and key in 'ABCD'
    return dict(type='mc', dang=dang, levels=[lv], vi=dict(q=q, opts=opts, key=key, expl=expl))
def TF(dang, lvs, q, stmts, key, expl):
    assert len(stmts) == 4 and len(lvs) == 4 and len(key) == 4 and set(key) <= set('ĐS')
    return dict(type='tf', dang=dang, levels=lvs, vi=dict(q=q, opts=stmts, key=key, expl=expl))
def SA(dang, lv, q, key, expl):
    k = key.replace('-', '')
    assert len(key) <= 4 and k.replace(',', '').isdigit() and key.count(',') <= 1, key
    return dict(type='sa', dang=dang, levels=[lv], vi=dict(q=q, opts=[], key=key, expl=expl))
def TL(dang, lv, q, key, expl):
    return dict(type='tl', dang=dang, levels=[lv], vi=dict(q=q, opts=[], key=key, expl=expl))
