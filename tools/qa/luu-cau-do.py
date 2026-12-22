"""Lưu câu đố tuần hiện tại vào kho các tuần trước (22/12/2026).

    python3 tools/qa/luu-cau-do.py

Chạy TRƯỚC khi thay content/<lang>/weekly-puzzle.md bằng câu đố tuần mới. Với cả hai ngôn ngữ, chép câu đố hiện tại
sang content/<lang>/weekly-puzzles/<week>.md (week lấy từ frontmatter), đổi tiêu đề thành "<tên câu đố> (tuần …)"
và bỏ dòng "opens:" để lời giải mở sẵn. Câu đố mới cần frontmatter week: (ngày đầu tuần YYYY-MM-DD) và name:.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
done = []
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
for lang in ('vi', 'en'):
    src = os.path.join(ROOT, 'content', lang, 'weekly-puzzle.md')
    text = open(src, encoding='utf8').read()
    m = re.match(r'---\n(.*?)\n---\n', text, re.S)
    if not m:
        sys.exit(src + ': không đọc được frontmatter')
    front = dict(re.findall(r'^(\w+):\s*(.*)$', m.group(1), re.M))
    week, name = front.get('week', ''), front.get('name', '')
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', week) or not name:
        sys.exit(src + ': cần "week: YYYY-MM-DD" và "name:" trong frontmatter')
    y, mo, d = week.split('-')
    label = ('%s (tuần bắt đầu %s/%s/%s)' % (name, d, mo, y)) if lang == 'vi' else ('%s (week of %d %s %s)' % (name, int(d), MONTHS[int(mo) - 1], y))
    lines = [l for l in m.group(1).split('\n') if not re.match(r'^(title|opens|week):', l)]
    out = '---\ntitle: ' + label + '\n' + '\n'.join(lines) + '\n---\n' + text[m.end():]
    dst_dir = os.path.join(ROOT, 'content', lang, 'weekly-puzzles')
    os.makedirs(dst_dir, exist_ok=True)
    dst = os.path.join(dst_dir, week + '.md')
    open(dst, 'w', encoding='utf8').write(out)
    done.append(os.path.relpath(dst, ROOT))
print('Đã lưu:', ', '.join(done))
