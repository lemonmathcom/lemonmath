"""Mười đề của một lớp không có hai câu giống hệt nhau: câu trùng thì bốc lại số liệu."""
SEEN = set()


def key(q):
    return q['text'] + str(q.get('options') and sorted(q['options'])) + str(q.get('statements')) + str([z['q'] for z in q.get('parts', [])]) + str(q.get('fig'))


def draw(make, ctr=None):
    for _ in range(200):
        q = make()
        k = key(q)
        if k not in SEEN:
            SEEN.add(k)
            return q
        if ctr is not None and q['kind'] == 'mc':
            ctr[q['answer']] -= 1
    raise ValueError('không bốc được câu mới: ' + q['text'][:80])
