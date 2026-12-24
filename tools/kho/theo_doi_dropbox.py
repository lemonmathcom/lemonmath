#!/usr/bin/env python3
"""Sổ theo dõi thư mục Dropbox\\Lemonmath.com: tệp nào mới, tệp nào đã đăng. Quy trình: giao-viec/theo-doi-dropbox/HUONG-DAN.md
Chỉ dùng thư viện chuẩn, chạy được khi chưa có repo (tải riêng tệp này và so-ghi.json về cùng một chỗ).

  so  <so-ghi.json> <kết quả list_folder ...>            in tệp mới hoặc đã đổi; mã thoát 0 = không có gì, 3 = có việc
  ghi <so-ghi.json> <trạng thái> "<ghi chú>" <đầu đường dẫn ...> -- <kết quả list_folder ...>
      trạng thái: dang-lam (khoá, hết hạn sau 6 giờ) | da-dang | giu-lai (chờ chủ dự án) | bo-qua

Kết quả list_folder: JSON của mcp__Dropbox__list_folder, hoặc của mcp__remote-devices__device_list_dir viết thêm
trường "goc" là đường dẫn thư mục đã liệt kê (tính từ Lemonmath.com, dùng dấu /, gốc thì để "").
Danh sách ngắn hiện ngay trong chat thì chép tay thành tệp .tsv: mỗi dòng "đường dẫn<tab>cỡ<tab>client_modified";
thư mục: "đường dẫn/<tab>0<tab>-"."""
import datetime, json, sys
UTC = datetime.timezone.utc
now = lambda: datetime.datetime.now(UTC)
iso = lambda t: t.strftime('%Y-%m-%dT%H:%M:%SZ')
when = lambda s: datetime.datetime.strptime(s, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=UTC)
LOCK_H, WAIT_MIN = 6, 10          # khoá quá 6 giờ coi như phiên trước đã hỏng; tệp vừa ghi dưới 10 phút thì để lượt sau

def read(paths):
    files, dirs, more = {}, set(), []
    for p in paths:
        s = open(p, encoding='utf-8').read()
        if not s.lstrip().startswith('{'):                      # dòng chép tay: đường dẫn <tab> cỡ <tab> giờ sửa
            for x in filter(str.strip, s.split('\n')):
                rel, size, t = x.split('\t')
                if rel.endswith('/'): dirs.add(rel.rstrip('/'))
                else: files[rel] = {'co': int(size), 'sua': t}
            continue
        d = json.loads(s)
        if d.get('has_more') or d.get('truncated'): more.append(p)
        for e in d['entries']:
            if 'path' in e:                                     # Dropbox
                rel = e['path'].split('//', 1)[-1].split('/', 1); rel = rel[1] if len(rel) > 1 else ''
                if e['object_type'] == 'file': files[rel] = {'co': e.get('file', {}).get('size', 0), 'sua': e.get('client_modified') or e['modified_time']}
                else: dirs.add(rel)
            else:                                               # máy tính
                rel = '/'.join(x for x in (d.get('goc', ''), e['name'].replace('\\', '/')) if x)
                if e['type'] == 'file': files[rel] = {'co': e.get('size', 0), 'sua': iso(datetime.datetime.fromtimestamp(e['mtimeMs'] // 1000, UTC))}
                elif e['type'] == 'dir': dirs.add(rel)
    return files, dirs, more

def same(a, b): return a['co'] == b['co'] and abs((when(a['sua']) - when(b['sua'])).total_seconds()) <= 2
def under(p, heads): return any(p == h or p.startswith(h.rstrip('/') + '/') for h in heads)

def compare(book, files, dirs):
    new, fresh, busy = [], [], []
    for p, f in sorted(files.items()):
        if under(p, book['khong_xem']): continue
        o = book['tep'].get(p)
        if o and same(o, f):
            if o['tt'] != 'dang-lam': continue
            if (now() - when(o['luc'])).total_seconds() < LOCK_H * 3600: busy.append(p); continue
        (fresh if (now() - when(f['sua'])).total_seconds() < WAIT_MIN * 60 else new).append((p, f, 'đã đổi' if o and not same(o, f) else 'làm dở' if o else 'mới'))
    odd = sorted(d for d in dirs if not under(d, book['khong_xem']) and not under(d, book['xem']) and not any(x.startswith(d + '/') for x in book['xem']))
    return new, fresh, busy, odd

def main(a):
    if len(a) < 3 or a[0] not in ('so', 'ghi'): raise SystemExit(__doc__)
    book = json.load(open(a[1], encoding='utf-8'))
    if a[0] == 'so':
        files, dirs, more = read(a[2:]); new, fresh, busy, odd = compare(book, files, dirs)
        for p, f, why in new: print('%s\t%s\t%d\t%s' % (why.upper(), f['sua'], f['co'], p))
        for p, f, why in fresh: print('CHỜ (vừa ghi)\t%s\t%d\t%s' % (f['sua'], f['co'], p))
        for p in busy: print('PHIÊN KHÁC ĐANG LÀM\t' + p)
        for d in odd: print('THƯ MỤC LẠ, liệt kê thêm (recursive) rồi so lại\t' + d)
        for p in more: print('CÒN TRANG SAU (cursor)\t' + p)
        print('Có %d tệp cần làm, %d tệp chờ, %d tệp phiên khác đang làm, %d thư mục lạ.' % (len(new), len(fresh), len(busy), len(odd)))
        return 3 if new or odd or more else 0
    state, note, rest = a[2], a[3], a[4:]
    if state not in ('dang-lam', 'da-dang', 'giu-lai', 'bo-qua'): raise SystemExit('Trạng thái lạ: ' + state)
    k = rest.index('--'); heads, lists = rest[:k], rest[k + 1:]; files = read(lists)[0]
    hit = [p for p in files if under(p, heads)]
    if not hit: raise SystemExit('Không tệp nào khớp.')
    for p in hit: book['tep'][p] = {**files[p], 'tt': state, 'luc': iso(now()), **({'ghi_chu': note} if note else {})}
    book['tep'] = dict(sorted(book['tep'].items()))
    head = {k: v for k, v in book.items() if k != 'tep'}
    rows = ',\n'.join('    %s: %s' % (json.dumps(p, ensure_ascii=False), json.dumps(v, ensure_ascii=False)) for p, v in book['tep'].items())
    open(a[1], 'w', encoding='utf-8', newline='\n').write(json.dumps(head, ensure_ascii=False, indent=2)[:-2] + ',\n  "tep": {\n' + rows + '\n  }\n}\n')
    print('Đã ghi %d tệp: %s' % (len(hit), state)); return 0

if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
