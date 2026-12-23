#!/usr/bin/env python3
"""English templates for the generated review papers, from a sentence table.

The build needs an English template for every Vietnamese question text
(tools/question-bank-english.js). Generated papers repeat a small set of
sentences, so they are translated sentence by sentence from tools/de-on-tap/en.json
instead of through the Gemini command.

    node tools/translate-question-bank.js --refresh --audit   # writes tmp/question-bank-english/pending.json
    python3 tools/de-on-tap/dich.py thieu                     # sentences not yet in en.json, numbered
    python3 tools/de-on-tap/dich.py nhap <file>               # add "N|English" lines for those numbers
    python3 tools/de-on-tap/dich.py --ghi                     # write the templates into data/question-bank-english.json

In en.json each "§" is a formula in the Vietnamese order; English may write "§2" to place
the second formula (then every formula must be numbered). "‹›" stands for a survey
category such as "bóng đá" (CATS); "‹p›", "‹n›", "‹d›" for a name, a counted thing and a weekday
(NAMES, NOUNS, DAYS), tried only when the sentence as written is not in en.json.
"""
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
PENDING = os.path.join(ROOT, 'tmp', 'question-bank-english', 'pending.json')
TABLE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'en.json')
DICT = os.path.join(ROOT, 'data', 'question-bank-english.json')
KEYS = os.path.join(ROOT, 'tmp', 'question-bank-english', 'de-on-tap-keys.json')
TOKEN = re.compile(r'\[\[LM(?:ONE)?\d+\]\]')
CATS = {'bóng đá': 'football', 'cầu lông': 'badminton', 'bóng rổ': 'basketball', 'bơi': 'swimming',
        'đọc sách': 'reading', 'vẽ': 'drawing', 'âm nhạc': 'music', 'thể thao': 'sports',
        'xe đạp': 'cycling', 'đi bộ': 'walking', 'xe buýt': 'bus', 'được đưa đón': 'being driven'}
CAT_RE = re.compile(r'(?<![\wÀ-ỹ])(' + '|'.join(sorted(map(re.escape, CATS), key=len, reverse=True)) + r')(?![\wÀ-ỹ])')
TF = {'đúng': 'true', 'sai': 'false'}
# Primary papers: names, counted things and weekdays vary from paper to paper; one English sentence covers them all.
# Used only when the sentence as written is not in en.json. Placeholders keep the Vietnamese order.
NAMES = {x: x for x in ('Mai', 'Lan', 'Minh', 'Hùng', 'Hoa', 'An')}
NOUNS = {'quả cam': 'oranges', 'bông hoa': 'flowers', 'con vịt': 'ducks', 'quyển vở': 'notebooks', 'cái kẹo': 'sweets', 'quả bóng': 'balls'}
DAYS = {'Hai': 'Monday', 'Ba': 'Tuesday', 'Tư': 'Wednesday', 'Năm': 'Thursday', 'Sáu': 'Friday'}
MORE = [
    ('‹p›', re.compile(r'(?<!\w)(' + '|'.join(NAMES) + r')(?!\w)'), NAMES),
    ('‹n›', re.compile(r'(?:(?<=§ )|(?<=hiêu ))(' + '|'.join(NOUNS) + r')(?!\w)'), NOUNS),
    ('‹d›', re.compile(r'[Tt]hứ (' + '|'.join(DAYS) + r')(?!\w)'), DAYS),
]
MARKS = ['‹›'] + [mark for mark, _, _ in MORE]


def is_tag(value):
    return value.startswith('<') and not value.startswith('<span class="tex"')


def pieces(item):
    """Split a template into tag tokens, line breaks and sentences."""
    values = item['values']
    out, text = [], ''
    for part in re.split(r'(\[\[LM(?:ONE)?\d+\]\]|\n)', item['source']):
        if not part:
            continue
        m = TOKEN.fullmatch(part)
        if part == '\n' or (m and is_tag(values[int(re.search(r'\d+', part).group())])):
            if text:
                out.extend(sentences(text))
                text = ''
            out.append(('keep', part))
        else:
            text += part
    if text:
        out.extend(sentences(text))
    return out


def sentences(text):
    out = []
    for i, part in enumerate(re.split(r'((?<=[.!?:;])\s+)', text)):
        if not part:
            continue
        if i % 2 or not re.search(r'[A-Za-zÀ-ỹ]', TOKEN.sub('', part)):
            out.append(('keep', part))
        else:
            lead = re.match(r'\s*', part).group()
            tail = re.search(r'\s*$', part).group()
            core = part[len(lead):len(part) - len(tail)] if tail else part[len(lead):]
            if lead:
                out.append(('keep', lead))
            out.append(('say', core))
            if tail:
                out.append(('keep', tail))
    return out


def key_of(core):
    """Sentence key: formulas become §, survey categories ‹›."""
    tokens = TOKEN.findall(core)
    key = TOKEN.sub('§', core)
    cats = []
    if re.match(r'(?:Số bạn|Lựa chọn được|Khi biểu diễn)', key) or '§ bạn,' in key:
        cats = CAT_RE.findall(key)
        key = CAT_RE.sub('‹›', key)
    return key, tokens, cats


def special(key):
    m = re.fullmatch(r'Vậy a\) (đúng|sai), b\) (đúng|sai), c\) (đúng|sai), d\) (đúng|sai)\.', key)
    if m:
        return 'So a) is %s, b) is %s, c) is %s, d) is %s.' % tuple(TF[x] for x in m.groups())
    m = re.fullmatch(r'Vậy chọn ([A-D])\.', key)
    if m:
        return 'So choose %s.' % m.group(1)
    return None


def key_more(key):
    """Second try: names, counted things and weekdays as placeholders."""
    found = []
    for mark, rx, words in MORE:
        found.append([words[w] for w in rx.findall(key)])
        key = rx.sub(mark, key)
    return key, found


def english(core, table):
    key, tokens, cats = key_of(core)
    en = special(key)
    if en is None:
        en = table.get(key)
    more = []
    if en is None:
        key, more = key_more(key)
        en = table.get(key)
    if en is None:
        return None
    for c in cats:
        en = en.replace('‹›', CATS[c], 1)
    for (mark, _, _), words in zip(MORE, more):
        for w in words:
            en = en.replace(mark, w, 1)
    if re.search(r'§\d', en):
        out = re.sub(r'§(\d)', lambda m: tokens[int(m.group(1)) - 1], en)
    else:
        it = iter(tokens)
        out = re.sub(r'§', lambda m: next(it), en)
    return out


def translate(item, table):
    parts, missing = [], []
    for kind, text in pieces(item):
        if kind == 'keep':
            parts.append(text)
            continue
        en = english(text, table)
        if en is None:
            missing.append(key_more(key_of(text)[0])[0])
            parts.append(text)
        else:
            parts.append(en)
    return ''.join(parts), missing


def load(path, default):
    if os.path.exists(path):
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    return default


def save_dict(dictionary):
    entries = dictionary.pop('entries')
    head = json.dumps(dictionary, indent=2, ensure_ascii=False)[:-2]
    lines = ['    %s: %s' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False, separators=(',', ':')))
             for k, v in entries.items()]
    with open(DICT + '.tmp', 'w', encoding='utf-8') as f:
        f.write('%s,\n  "entries": {\n%s\n  }\n}\n' % (head, ',\n'.join(lines)))
    os.replace(DICT + '.tmp', DICT)


def main():
    table = load(TABLE, {})
    pending = load(PENDING, [])
    args = sys.argv[1:]
    if args[:1] == ['thieu']:
        keys = []
        for item in pending:
            for k in translate(item, table)[1]:
                if k not in keys:
                    keys.append(k)
        with open(KEYS, 'w', encoding='utf-8') as f:
            json.dump(keys, f, ensure_ascii=False)
        for i, k in enumerate(keys, 1):
            print('%d|%s' % (i, k))
        return
    if args[:1] == ['nhap']:
        keys = load(KEYS, [])
        with open(args[1], encoding='utf-8') as f:
            for line in f:
                line = line.rstrip('\n')
                if not line.strip():
                    continue
                n, en = line.split('|', 1)
                k = keys[int(n) - 1]
                if k.count('§') != len(re.findall(r'§', en)) or any(k.count(x) != en.count(x) for x in MARKS):
                    sys.exit('Số công thức không khớp ở dòng %s: %s' % (n, en))
                table[k] = en.strip()
        with open(TABLE, 'w', encoding='utf-8') as f:
            json.dump(dict(sorted(table.items())), f, ensure_ascii=False, indent=1)
            f.write('\n')
        print('en.json: %d câu' % len(table))
        return
    dictionary = load(DICT, {'version': 1, 'entries': {}})
    done, left = 0, 0
    for item in pending:
        en, missing = translate(item, table)
        if missing:
            left += 1
            continue
        if sorted(TOKEN.findall(item['source'])) != sorted(TOKEN.findall(en)):
            sys.exit('Lệch công thức: %s' % item['id'])
        dictionary['entries'][item['id']] = {'source': item['source'], 'en': en}
        done += 1
    if '--ghi' in args:
        save_dict(dictionary)
    print('dịch được %d mẫu, còn thiếu %d%s' % (done, left, '' if '--ghi' in args else ' (chưa ghi, thêm --ghi)'))


if __name__ == '__main__':
    main()
