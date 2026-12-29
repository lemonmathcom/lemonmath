# them.py <tệp chương> <pack>: ghi các câu của một tệp chương vào data/question-bank-lemonmath.json (thay các câu cũ cùng pack).
# Phương án đúng của câu nhiều lựa chọn được rải đều A–D theo một thứ tự cố định (hạt giống = pack + số câu).
import json, sys, random, importlib, collections
R = '/home/claude/lemonmath/'
mod, pack = sys.argv[1].removesuffix('.py'), sys.argv[2]
sys.path.insert(0, R + 'giao-viec/ngan-hang/chuong')
Q = importlib.import_module(mod).Q
L = importlib.import_module(mod).L
P = R + 'data/question-bank-lemonmath.json'
bank = json.load(open(P, encoding='utf8'))
keep = [q for q in bank['questions'] if q['pack'] != pack]
rows, keys = [], collections.Counter()
order, r0 = [], random.Random(pack)
for _ in range(len(Q) // 4 + 1):                   # each run of 4 questions uses A, B, C, D once, in a shuffled order
    block = [0, 1, 2, 3]; r0.shuffle(block); order += block
m = 0
for no, q in enumerate(Q, 1):
    vi = dict(q['vi'])
    if q['type'] == 'mc':
        rnd = random.Random(pack + '|' + str(no))
        right = vi['opts']['ABCD'.index(vi['key'])]
        target = order[m]; m += 1
        others = [o for o in vi['opts'] if o != right]
        rnd.shuffle(others)
        opts = others[:target] + [right] + others[target:]
        vi['opts'], vi['key'] = opts, 'ABCD'[target]
        keys[vi['key']] += 1
    rows.append({'pack': pack, 'lesson': q.get('lesson', L), 'no': no, 'dang': q['dang'], 'type': q['type'], 'levels': q['levels'], 'vi': vi})
bank['questions'] = keep + rows
open(P, 'w', encoding='utf8').write(json.dumps(bank, ensure_ascii=False, indent=2) + '\n')
print(pack, len(rows), 'câu; đáp án đúng:', dict(sorted(keys.items())))
