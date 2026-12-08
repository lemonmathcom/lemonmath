"""Plain SVG figures for the outline questions (no script, no embedded images, system fonts only)."""
import math
import os

INK = '#1f2937'
FILL = '#fff4c2'
FONT = "font-family=\"'Be Vietnam Pro', Arial, sans-serif\""

# vertex order per shape: quadrilaterals tl, tr, br, bl; diamond top, right, bottom, left; triangle top, br, bl;
# pentagon / hexagon clockwise from the top vertex
W, H = 200, 172   # one panel; shapes stay inside x 30..170, y 28..118 so that labels never reach the next panel


def shape_points(kind):
    if kind == 'rect':
        return [(35, 40), (165, 40), (165, 110), (35, 110)]
    if kind == 'square':
        return [(60, 33), (140, 33), (140, 113), (60, 113)]
    if kind == 'para':
        return [(72, 40), (168, 40), (128, 110), (32, 110)]
    if kind == 'diamond':   # rhombus: unequal diagonals, so it does not look like a square
        return [(100, 28), (166, 72), (100, 116), (34, 72)]
    if kind == 'isotrap':
        return [(72, 40), (128, 40), (168, 110), (32, 110)]
    if kind == 'trap':      # a trapezoid that is neither isosceles nor a parallelogram
        return [(40, 40), (112, 40), (168, 110), (40, 110)]
    if kind == 'triangle':
        return [(86, 28), (166, 114), (34, 114)]
    if kind == 'equi':
        s = 104
        return [(100, 114 - s * math.sqrt(3) / 2), (100 + s / 2, 114), (100 - s / 2, 114)]
    if kind in ('pentagon', 'hexagon'):
        n = 5 if kind == 'pentagon' else 6
        r = 46
        cx, cy = 100, 74
        return [(cx + r * math.sin(2 * math.pi * i / n), cy - r * math.cos(2 * math.pi * i / n)) for i in range(n)]
    raise ValueError(kind)


def label_pos(p, centre, d=13):
    dx, dy = p[0] - centre[0], p[1] - centre[1]
    L = math.hypot(dx, dy) or 1
    return p[0] + dx / L * d, p[1] + dy / L * d + 5


def panel(kind, letters, caption, ox, diagonals=False):
    pts = [(x + ox, y) for x, y in shape_points(kind)]
    cx = sum(x for x, _ in pts) / len(pts)
    cy = sum(y for _, y in pts) / len(pts)
    out = [f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="{FILL}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>']
    if diagonals:
        n = len(pts)
        for i in range(n // 2):
            a, b = pts[i], pts[i + n // 2]
            out.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{INK}" stroke-width="1.3" stroke-dasharray="5 4"/>')
    if letters:
        for p, t in zip(pts, letters):
            x, y = label_pos(p, (cx, cy))
            out.append(f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="middle" font-size="16" font-style="italic" fill="{INK}">{t}</text>')
    if caption:
        out.append(f'<text x="{ox + 100:.1f}" y="{H - 8}" text-anchor="middle" font-size="15" font-weight="600" fill="{INK}">{caption}</text>')
    return '\n'.join(out)


def svg(width, height, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" '
            f'role="img" {FONT}>\n<title>{title}</title>\n<rect width="{width}" height="{height}" fill="#ffffff"/>\n{body}\n</svg>\n')


def shapes_figure(panels, title, captions=None, diagonals=False):
    """Four figures go in a 2 × 2 grid so that they stay readable on a phone; fewer stay in one row."""
    n = len(panels)
    captions = captions or [f'Hình {i + 1}' for i in range(n)]
    cols = 2 if n == 4 else n
    rows = (n + cols - 1) // cols
    parts = []
    for i, ((kind, letters), cap) in enumerate(zip(panels, captions)):
        r, c = divmod(i, cols)
        parts.append(f'<g transform="translate(0 {r * H})">' + panel(kind, letters, cap, c * W, diagonals) + '</g>')
    return svg(cols * W, rows * H, '\n'.join(parts), title), cols * W


def hexagon_figure(letters, title):
    body = panel('hexagon', letters, '', 0, diagonals=True)
    return svg(W, 140, body, title), W


def rect_inside(w, h, iw, ih, title, unit='m', striped=True):
    """A plot w × h with a striped inner rectangle iw × ih in the middle (sizes written on the sides)."""
    S = 26 if w <= 12 else 12
    pw, ph = w * S, h * S
    ox, oy = 40, 20
    ix, iy = ox + (pw - iw * S) / 2, oy + (ph - ih * S) / 2
    body = [f'<defs><pattern id="sq" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
            f'<line x1="0" y1="0" x2="0" y2="8" stroke="#2f855a" stroke-width="2"/></pattern></defs>',
            f'<rect x="{ox}" y="{oy}" width="{pw}" height="{ph}" fill="#fafafa" stroke="{INK}" stroke-width="2"/>',
            f'<rect x="{ix}" y="{iy}" width="{iw * S}" height="{ih * S}" fill="url(#sq)" stroke="{INK}" stroke-width="1.6"/>',
            f'<text x="{ox + pw / 2}" y="{oy + ph + 20}" text-anchor="middle" font-size="15" fill="{INK}">{w} {unit}</text>',
            f'<text x="{ox - 8}" y="{oy + ph / 2 + 5}" text-anchor="end" font-size="15" fill="{INK}">{h} {unit}</text>',
            f'<text x="{ix + iw * S / 2}" y="{iy - 6}" text-anchor="middle" font-size="13" fill="{INK}">{iw} {unit}</text>',
            f'<text x="{ix + iw * S + 6}" y="{iy + ih * S / 2 + 5}" font-size="13" fill="{INK}">{ih} {unit}</text>']
    width, height = ox + pw + 50, oy + ph + 32
    return svg(width, height, '\n'.join(body), title), width


def rhombus_in_rect(ab, bc, title):
    S = 50 if ab <= 4 else 34
    ox, oy = 30, 25
    pw, ph = ab * S, bc * S
    A, B, C, D = (ox, oy), (ox + pw, oy), (ox + pw, oy + ph), (ox, oy + ph)
    E, F, G, Hh = (ox + pw / 2, oy), (ox + pw, oy + ph / 2), (ox + pw / 2, oy + ph), (ox, oy + ph / 2)
    poly = lambda ps, fill: f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in ps)}" fill="{fill}" stroke="{INK}" stroke-width="2"/>'
    body = [poly([A, B, C, D], '#fafafa'), poly([E, F, G, Hh], '#fde2e4'),
            f'<line x1="{E[0]}" y1="{E[1]}" x2="{G[0]}" y2="{G[1]}" stroke="{INK}" stroke-dasharray="5 4"/>',
            f'<line x1="{Hh[0]}" y1="{Hh[1]}" x2="{F[0]}" y2="{F[1]}" stroke="{INK}" stroke-dasharray="5 4"/>']
    for (x, y), t, dx, dy in ((A, 'A', -12, -6), (B, 'B', 12, -6), (C, 'C', 12, 18), (D, 'D', -12, 18),
                              (E, 'E', 0, -8), (F, 'F', 14, 5), (G, 'G', 0, 20), (Hh, 'H', -14, 5)):
        body.append(f'<text x="{x + dx:.1f}" y="{y + dy:.1f}" text-anchor="middle" font-size="16" font-style="italic" fill="{INK}">{t}</text>')
    return svg(ox + pw + 30, oy + ph + 30, '\n'.join(body), title), ox + pw + 30


def pictograph(rows, unit_label, half_label, title, head='Lớp'):
    """rows: [(label, full, half)]. One circle = unit, half circle = half unit."""
    r, gap = 13, 32
    lw = 70
    width = lw + 6 * gap + 30
    body = [f'<text x="10" y="24" font-size="15" font-weight="600" fill="{INK}">{head}</text>']
    y0 = 46
    for i, (label, full, half) in enumerate(rows):
        y = y0 + i * 36
        body.append(f'<line x1="0" y1="{y + 18}" x2="{width}" y2="{y + 18}" stroke="#d1d5db"/>')
        body.append(f'<text x="10" y="{y + 5}" font-size="15" fill="{INK}">{label}</text>')
        for k in range(full):
            body.append(f'<circle cx="{lw + 20 + k * gap}" cy="{y}" r="{r}" fill="#f6c343" stroke="#b7791f" stroke-width="1.5"/>')
        if half:
            cx = lw + 20 + full * gap
            body.append(f'<path d="M {cx} {y - r} A {r} {r} 0 0 0 {cx} {y + r} Z" fill="#f6c343" stroke="#b7791f" stroke-width="1.5"/>')
    y = y0 + len(rows) * 36 + 4
    body.append(f'<circle cx="22" cy="{y}" r="{r}" fill="#f6c343" stroke="#b7791f" stroke-width="1.5"/>')
    body.append(f'<text x="42" y="{y + 5}" font-size="14" fill="{INK}">= {unit_label}</text>')
    body.append(f'<path d="M 22 {y + 22} A {r} {r} 0 0 0 22 {y + 48} Z" fill="#f6c343" stroke="#b7791f" stroke-width="1.5"/>')
    body.append(f'<text x="42" y="{y + 40}" font-size="14" fill="{INK}">= {half_label}</text>')
    height = y + 60
    width = max(width, 240)
    return svg(width, height, '\n'.join(body), title), width


def double_bars(groups, series, values, ymax, ystep, ylabel, title):
    """values[g][s]; value written over every bar."""
    colors = ['#2b6cb0', '#f6ad55']
    left, top, ph = 56, 40, 220
    gw = 110
    pw = gw * len(groups)
    width, height = left + pw + 20, top + ph + 56
    sy = ph / ymax
    body = [f'<text x="{left}" y="18" font-size="13" fill="{INK}">{ylabel}</text>']
    for v in range(0, ymax + 1, ystep):
        y = top + ph - v * sy
        body.append(f'<line x1="{left}" y1="{y:.1f}" x2="{left + pw}" y2="{y:.1f}" stroke="#e5e7eb"/>')
        body.append(f'<text x="{left - 6}" y="{y + 4:.1f}" text-anchor="end" font-size="12" fill="{INK}">{v}</text>')
    body.append(f'<line x1="{left}" y1="{top}" x2="{left}" y2="{top + ph}" stroke="{INK}" stroke-width="1.5"/>')
    body.append(f'<line x1="{left}" y1="{top + ph}" x2="{left + pw}" y2="{top + ph}" stroke="{INK}" stroke-width="1.5"/>')
    bw = 30
    for gi, g in enumerate(groups):
        gx = left + gi * gw + (gw - 2 * bw - 6) / 2
        for si in range(len(series)):
            v = values[gi][si]
            x = gx + si * (bw + 6)
            y = top + ph - v * sy
            body.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{bw}" height="{v * sy:.1f}" fill="{colors[si]}"/>')
            body.append(f'<text x="{x + bw / 2:.1f}" y="{y - 5:.1f}" text-anchor="middle" font-size="12" font-weight="600" fill="{INK}">{v}</text>')
        body.append(f'<text x="{left + gi * gw + gw / 2:.1f}" y="{top + ph + 18}" text-anchor="middle" font-size="13" fill="{INK}">{g}</text>')
    lx = left
    for si, s in enumerate(series):
        body.append(f'<rect x="{lx}" y="{height - 22}" width="14" height="14" fill="{colors[si]}"/>')
        body.append(f'<text x="{lx + 20}" y="{height - 10}" font-size="13" fill="{INK}">{s}</text>')
        lx += 30 + 8 * len(s)
    return svg(width, height, '\n'.join(body), title), width


def save(dirpath, name, svgtext):
    os.makedirs(dirpath, exist_ok=True)
    with open(os.path.join(dirpath, name), 'w', encoding='utf-8') as f:
        f.write(svgtext)
