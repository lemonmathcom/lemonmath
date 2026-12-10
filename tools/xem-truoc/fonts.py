"""Substitute fonts so LibreOffice draws MathType / Equation 3.0 formulas in Word files correctly (10/12/2026).

Most Word files in the library draw their formulas as WMF pictures that write characters in the fonts "Symbol",
"MT Extra", "Euclid Symbol" and "Euclid Extra" (Windows only). Without them LibreOffice shows the raw bytes:
"¥" for ∞, "¢" for the prime, "u u u r" instead of a vector arrow, "Î" for ∈, broken braces of systems of equations.
This script builds look-alike fonts with those family names from free fonts (Liberation Serif, DejaVu, SIL OFL /
Bitstream Vera licences), plus hand-drawn pieces (brace/bracket/parenthesis pieces, vector arrows, wide hats).
They are made on the conversion runner only and never published (see .github/workflows/xem-truoc-word.yml).

Positions were measured on 89 library .docx files (8.6k MathType pictures): Symbol bracket pieces stack every 0.958 em
and span about -0.215..0.755 em around their own baseline; MT Extra vector arrows ("u" shaft, "r" head) are written
0.891 em above the baseline of the letters; wide hats (0xB5-0xB7) 0.344 em above, spanning 0.75 / 1.3 / 1.95 em.
Character meanings: Adobe Symbol encoding; MT Extra table of wv (mtextra.c, Design Science encoding).

Usage: python3 tools/xem-truoc/fonts.py <output folder>   (then fc-cache; the folder must be a fontconfig folder)
"""
import math
import sys
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

UPM = 2048
EM = UPM
SOURCES = [  # first font that has the character wins
    'LiberationSerif-Regular.ttf', 'DejaVuSerif.ttf', 'DejaVuSans.ttf', 'DejaVuMathTeXGyre.ttf',
]
FONT_DIRS = ['/usr/share/fonts', '/usr/local/share/fonts', str(Path.home() / '.fonts')]

# Adobe Symbol encoding (Windows variant: 0xA0 = euro). Code -> Unicode.
SYMBOL = {
    0x20: 0x20, 0x21: 0x21, 0x22: 0x2200, 0x23: 0x23, 0x24: 0x2203, 0x25: 0x25, 0x26: 0x26, 0x27: 0x220B,
    0x28: 0x28, 0x29: 0x29, 0x2A: 0x2217, 0x2B: 0x2B, 0x2C: 0x2C, 0x2D: 0x2212, 0x2E: 0x2E, 0x2F: 0x2F,
    **{c: c for c in range(0x30, 0x3A)}, 0x3A: 0x3A, 0x3B: 0x3B, 0x3C: 0x3C, 0x3D: 0x3D, 0x3E: 0x3E, 0x3F: 0x3F,
    0x40: 0x2245, 0x41: 0x391, 0x42: 0x392, 0x43: 0x3A7, 0x44: 0x394, 0x45: 0x395, 0x46: 0x3A6, 0x47: 0x393,
    0x48: 0x397, 0x49: 0x399, 0x4A: 0x3D1, 0x4B: 0x39A, 0x4C: 0x39B, 0x4D: 0x39C, 0x4E: 0x39D, 0x4F: 0x39F,
    0x50: 0x3A0, 0x51: 0x398, 0x52: 0x3A1, 0x53: 0x3A3, 0x54: 0x3A4, 0x55: 0x3A5, 0x56: 0x3C2, 0x57: 0x3A9,
    0x58: 0x39E, 0x59: 0x3A8, 0x5A: 0x396, 0x5B: 0x5B, 0x5C: 0x2234, 0x5D: 0x5D, 0x5E: 0x22A5, 0x5F: 0x5F,
    0x61: 0x3B1, 0x62: 0x3B2, 0x63: 0x3C7, 0x64: 0x3B4, 0x65: 0x3B5, 0x66: 0x3C6, 0x67: 0x3B3, 0x68: 0x3B7,
    0x69: 0x3B9, 0x6A: 0x3D5, 0x6B: 0x3BA, 0x6C: 0x3BB, 0x6D: 0x3BC, 0x6E: 0x3BD, 0x6F: 0x3BF, 0x70: 0x3C0,
    0x71: 0x3B8, 0x72: 0x3C1, 0x73: 0x3C3, 0x74: 0x3C4, 0x75: 0x3C5, 0x76: 0x3D6, 0x77: 0x3C9, 0x78: 0x3BE,
    0x79: 0x3C8, 0x7A: 0x3B6, 0x7B: 0x7B, 0x7C: 0x7C, 0x7D: 0x7D, 0x7E: 0x223C,
    0xA0: 0x20AC, 0xA1: 0x3D2, 0xA2: 0x2032, 0xA3: 0x2264, 0xA4: 0x2044, 0xA5: 0x221E, 0xA6: 0x192, 0xA7: 0x2663,
    0xA8: 0x2666, 0xA9: 0x2665, 0xAA: 0x2660, 0xAB: 0x2194, 0xAC: 0x2190, 0xAD: 0x2191, 0xAE: 0x2192, 0xAF: 0x2193,
    0xB0: 0xB0, 0xB1: 0xB1, 0xB2: 0x2033, 0xB3: 0x2265, 0xB4: 0xD7, 0xB5: 0x221D, 0xB6: 0x2202, 0xB7: 0x2022,
    0xB8: 0xF7, 0xB9: 0x2260, 0xBA: 0x2261, 0xBB: 0x2248, 0xBC: 0x2026, 0xBF: 0x21B5,
    0xC0: 0x2135, 0xC1: 0x2111, 0xC2: 0x211C, 0xC3: 0x2118, 0xC4: 0x2297, 0xC5: 0x2295, 0xC6: 0x2205, 0xC7: 0x2229,
    0xC8: 0x222A, 0xC9: 0x2283, 0xCA: 0x2287, 0xCB: 0x2284, 0xCC: 0x2282, 0xCD: 0x2286, 0xCE: 0x2208, 0xCF: 0x2209,
    0xD0: 0x2220, 0xD1: 0x2207, 0xD2: 0xAE, 0xD3: 0xA9, 0xD4: 0x2122, 0xD5: 0x220F, 0xD6: 0x221A, 0xD7: 0x22C5,
    0xD8: 0xAC, 0xD9: 0x2227, 0xDA: 0x2228, 0xDB: 0x21D4, 0xDC: 0x21D0, 0xDD: 0x21D1, 0xDE: 0x21D2, 0xDF: 0x21D3,
    0xE0: 0x25CA, 0xE1: 0x2329, 0xE2: 0xAE, 0xE3: 0xA9, 0xE4: 0x2122, 0xE5: 0x2211, 0xF1: 0x232A, 0xF2: 0x222B,
}
# MT Extra / Euclid Extra (Design Science encoding, as in wv's mtextra.c): characters with a standard Unicode form.
MTEXTRA = {
    0x20: 0x20, 0x28: 0x2323, 0x29: 0x2322, 0x3A: 0x223C, 0x3B: 0x2243, 0x3C: 0x22B2, 0x3D: 0x226A, 0x3E: 0x22B3,
    0x3F: 0x226B, 0x40: 0x225C, 0x41: 0x2259, 0x42: 0x2250, 0x43: 0x2210, 0x44: 0x19B, 0x49: 0x2229, 0x4A: 0x2127,
    0x4B: 0x2026, 0x4C: 0x22EF, 0x4D: 0x22EE, 0x4E: 0x22F0, 0x4F: 0x22F1, 0x50: 0x2225, 0x51: 0x2235, 0x52: 0x2221,
    0x53: 0x2222, 0x55: 0x222A, 0x56: 0x25B3, 0x57: 0x25A1, 0x58: 0x25AD, 0x59: 0x25B1, 0x5A: 0x2197, 0x5B: 0x2199,
    0x5D: 0x2198, 0x5E: 0x2196, 0x60: 0x2035, 0x61: 0x21A6, 0x62: 0x2195, 0x63: 0x21D5, 0x64: 0x25CB, 0x65: 0x2299,
    0x66: 0x227B, 0x68: 0x210F, 0x6C: 0x2113, 0x6D: 0x2213, 0x6F: 0x2218, 0x70: 0x227A, 0x80: 0x21C4, 0x83: 0x21CC,
    0x86: 0x21C0, 0x87: 0x21BD, 0xA1: 0x211D, 0xA2: 0x2124, 0xA3: 0x2102, 0xA4: 0x211A, 0xA5: 0x2115, 0xA7: 0x301A,
    0xA8: 0x301B, 0xF3: 0xB9, 0xF4: 0xB2, 0xF5: 0xB3, 0xF6: 0xBD, 0xF7: 0xBC, 0xF8: 0xBE, 0xFA: 0xA6, 0xFB: 0x2DD,
    0xFC: 0x2D8, 0xFD: 0x2C7, 0xFE: 0x2DA,
}

STROKE = 0.045 * EM          # stroke of drawn pieces
PIECE_LO, PIECE_HI = -0.22 * EM, 0.76 * EM   # Symbol bracket pieces (stack every 0.958 em)
ARROW_Y = -0.125 * EM        # MT Extra vector arrow, below its own baseline (written 0.891 em above the letters)
HAT_LO, HAT_HI = 0.38 * EM, 0.52 * EM        # MT Extra wide hats (written 0.344 em above the letters)


def find_font(name):
    for folder in FONT_DIRS:
        hits = sorted(Path(folder).rglob(name)) if Path(folder).exists() else []
        if hits:
            return hits[0]
    return None


class Sources:
    def __init__(self):
        self.fonts = []
        for name in SOURCES:
            path = find_font(name)
            if path:
                font = TTFont(path)
                self.fonts.append((font, font.getBestCmap(), font.getGlyphSet(), font['head'].unitsPerEm))
        if not self.fonts:
            raise SystemExit('No source fonts (install fonts-liberation and fonts-dejavu)')

    def glyph(self, code):
        """(TTGlyph, advance) copied from the first source font with the character, scaled to UPM."""
        for font, cmap, glyphset, upm in self.fonts:
            name = cmap.get(code)
            if name is None:
                continue
            scale = UPM / upm
            pen = TTGlyphPen(None)
            recording = DecomposingRecordingPen(glyphset)
            glyphset[name].draw(recording)
            recording.replay(TransformPen(pen, (scale, 0, 0, scale, 0, 0)))
            return pen.glyph(), round(glyphset[name].width * scale)
        return None


def stroke_polyline(pen, points, width=STROKE):
    """Draw a stroked open polyline as one closed contour (left side forward, right side back)."""
    half = width / 2
    left, right = [], []
    for i, (x, y) in enumerate(points):
        if i == 0:
            dx, dy = points[1][0] - x, points[1][1] - y
        elif i == len(points) - 1:
            dx, dy = x - points[i - 1][0], y - points[i - 1][1]
        else:
            dx, dy = points[i + 1][0] - points[i - 1][0], points[i + 1][1] - points[i - 1][1]
        length = math.hypot(dx, dy) or 1
        nx, ny = -dy / length * half, dx / length * half
        left.append((x + nx, y + ny))
        right.append((x - nx, y - ny))
    outline = left + right[::-1]
    # TrueType outer contours run clockwise
    area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(outline, outline[1:] + outline[:1]))
    if area > 0:
        outline.reverse()
    pen.moveTo(tuple(round(v) for v in outline[0]))
    for point in outline[1:]:
        pen.lineTo(tuple(round(v) for v in point))
    pen.closePath()


def polygon(pen, points):
    area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(points, points[1:] + points[:1]))
    if area > 0:
        points = points[::-1]
    pen.moveTo(tuple(round(v) for v in points[0]))
    for point in points[1:]:
        pen.lineTo(tuple(round(v) for v in point))
    pen.closePath()


def arc(cx, cy, rx, ry, start, end, steps=14):
    return [(cx + rx * math.cos(math.radians(start + (end - start) * i / steps)),
             cy + ry * math.sin(math.radians(start + (end - start) * i / steps))) for i in range(steps + 1)]


def mirror(points, width):
    return [(width - x, y) for x, y in points]


def bezier(p0, p1, p2, steps=16):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
             (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1])
            for t in (i / steps for i in range(steps + 1))]


def piece_paths():
    """Symbol bracket pieces as centerlines. Returns {code: (advance, [polyline, ...])}."""
    lo, hi = PIECE_LO, PIECE_HI
    mid = (lo + hi) / 2
    half = STROKE / 2
    out = {}
    w = 0.384 * EM
    # parentheses: stem at 0.12 em, curling out to 0.33 em at the end
    x0, x1 = 0.12 * EM, 0.33 * EM
    top = [(x0, lo)] + bezier((x0, hi - 0.62 * EM), (x0, hi - 0.12 * EM), (x1, hi - half))
    bottom = bezier((x1, lo + half), (x0, lo + 0.12 * EM), (x0, lo + 0.62 * EM)) + [(x0, hi)]
    stem = [(x0, lo), (x0, hi)]
    out[0xE6], out[0xE7], out[0xE8] = (w, [top]), (w, [stem]), (w, [bottom])
    out[0xF6], out[0xF7], out[0xF8] = (w, [mirror(top, w)]), (w, [mirror(stem, w)]), (w, [mirror(bottom, w)])
    # brackets: stem at 0.15 em, arm to 0.33 em
    xb, xa = 0.15 * EM, 0.33 * EM
    pieces = {0xE9: [(xb, lo), (xb, hi - half), (xa, hi - half)], 0xEA: [(xb, lo), (xb, hi)],
              0xEB: [(xb, hi), (xb, lo + half), (xa, lo + half)]}
    for code, line in pieces.items():
        out[code] = (w, [line])
        out[code + 0x10] = (w, [mirror(line, w)])
    # braces: width 0.494 em, stem at 0.25 em, point at 0.05 em, hooks out to 0.44 em
    w = 0.494 * EM
    xs, xt, xo = 0.25 * EM, 0.05 * EM, 0.44 * EM
    btop = [(xs, lo)] + bezier((xs, hi - 0.3 * EM), (xs, hi - half), (xo, hi - half))
    bbottom = bezier((xo, lo + half), (xs, lo + half), (xs, lo + 0.3 * EM)) + [(xs, hi)]
    upper = [(xs, hi)] + bezier((xs, mid + 0.26 * EM), (xs, mid), (xt, mid))
    lower = bezier((xt, mid), (xs, mid), (xs, mid - 0.26 * EM)) + [(xs, lo)]
    stem = [(xs, lo), (xs, hi)]
    for code, lines in ((0xEC, [btop]), (0xED, [upper, lower]), (0xEE, [bbottom]), (0xEF, [stem])):
        out[code] = (w, lines)
    for code, lines in ((0xFC, [btop]), (0xFD, [upper, lower]), (0xFE, [bbottom])):
        out[code] = (w, [mirror(line, w) for line in lines])
    # integral pieces and extenders
    w = 0.686 * EM
    xi = 0.34 * EM
    out[0xF3] = (w, [[(xi, lo)] + bezier((xi, hi - 0.3 * EM), (xi, hi - half), (xi + 0.22 * EM, hi - 0.1 * EM))])
    out[0xF4] = (w, [[(xi, lo), (xi, hi)]])
    out[0xF5] = (w, [bezier((xi - 0.22 * EM, lo + 0.1 * EM), (xi, lo + half), (xi, lo + 0.3 * EM)) + [(xi, hi)]])
    out[0xBD] = (0.6 * EM, [[(0.3 * EM, lo), (0.3 * EM, hi)]])
    out[0xBE] = (EM, [[(-0.02 * EM, 0.27 * EM), (1.02 * EM, 0.27 * EM)]])
    out[0x60] = (0.5 * EM, [[(-0.02 * EM, 0.86 * EM), (0.52 * EM, 0.86 * EM)]])
    return out


def extra_paths():
    """MT Extra embellishments: vector arrows, hats, tildes, arcs. Returns {code: (advance, polylines, polygons)}."""
    y = ARROW_Y
    head_l, head_h = 0.17 * EM, 0.085 * EM
    w = 0.33 * EM
    out = {}
    out[0x75] = (w, [[(-0.03 * EM, y), (w + 0.03 * EM, y)]], [])                 # arrow shaft
    out[0x88] = out[0x75]
    tip = w
    right_head = [(tip, y), (tip - head_l, y + head_h), (tip - head_l * 0.72, y), (tip - head_l, y - head_h)]
    out[0x72] = (w, [[(-0.03 * EM, y), (tip - head_l * 0.6, y)]], [right_head])  # right arrow head
    left_head = [(0, y), (head_l, y + head_h), (head_l * 0.72, y), (head_l, y - head_h)]
    out[0x73] = (w, [[(head_l * 0.6, y), (w + 0.03 * EM, y)]], [left_head])      # left arrow head
    both = 0.66 * EM
    out[0x74] = (both, [[(head_l * 0.6, y), (both - head_l * 0.6, y)]],
                 [left_head, [(both - x, yy) for x, yy in left_head]])
    for code, width in ((0xB5, 0.75), (0xB6, 1.3), (0xB7, 1.95)):                 # wide hats
        width *= EM
        out[code] = (width, [[(0.02 * EM, HAT_LO), (width / 2, HAT_HI), (width - 0.02 * EM, HAT_LO)]], [])
    out[0x24] = (0.5 * EM, [[(0.08 * EM, HAT_LO), (0.25 * EM, HAT_HI), (0.42 * EM, HAT_LO)]], [])
    for code, width in ((0xB0, 0.75), (0xB1, 1.3), (0xB2, 1.95)):                 # wide tildes
        width *= EM
        wave = [(0.03 * EM + (width - 0.06 * EM) * i / 24,
                 (HAT_LO + HAT_HI) / 2 + 0.05 * EM * math.sin(math.pi * 2 * i / 24 + math.pi)) for i in range(25)]
        out[code] = (width, [wave], [])
    out[0x25] = (0.5 * EM, [[(0.06 * EM + 0.38 * EM * i / 12, (HAT_LO + HAT_HI) / 2
                             + 0.05 * EM * math.sin(math.pi * 2 * i / 12 + math.pi)) for i in range(13)]], [])
    for code, width in ((0xBA, 0.75), (0xBB, 1.3), (0xBC, 1.95)):                 # arcs (cung)
        width *= EM
        out[code] = (width, [arc(width / 2, HAT_LO - 0.02 * EM, width / 2 - 0.03 * EM, 0.14 * EM, 180, 0, 20)], [])
    dot = 0.045 * EM
    out[0x26] = (0.5 * EM, [], [[(0.25 * EM + dot * math.cos(a / 8 * math.pi), (HAT_LO + 0.06 * EM)
                                  + dot * math.sin(a / 8 * math.pi)) for a in range(16)]])
    out[0x67] = (0.4 * EM, [], [[(0.2 * EM + dot * math.cos(a / 8 * math.pi), 0.27 * EM
                                  + dot * math.sin(a / 8 * math.pi)) for a in range(16)]])
    return out


def build(family, table, drawn, sources, out_path, extra=None):
    glyphs, metrics, cmap = {'.notdef': TTGlyphPen(None).glyph()}, {'.notdef': EM // 2}, {}
    order = ['.notdef']

    def add(code, glyph, advance):
        name = 'c%02X' % code
        glyphs[name] = glyph
        metrics[name] = advance
        order.append(name)
        cmap[code] = name                       # ANSI / default charset: the byte as Latin-1
        cmap[0xF000 + code] = name              # symbol charset: U+F0xx

    for code, (advance, lines) in sorted((drawn or {}).items()):
        pen = TTGlyphPen(None)
        for line in lines:
            stroke_polyline(pen, line)
        add(code, pen.glyph(), round(advance))
    for code, (advance, lines, shapes) in sorted((extra or {}).items()):
        pen = TTGlyphPen(None)
        for line in lines:
            stroke_polyline(pen, line)
        for shape in shapes:
            polygon(pen, shape)
        add(code, pen.glyph(), round(advance))
    for code, uni in sorted(table.items()):
        if 'c%02X' % code in glyphs:
            continue
        found = sources.glyph(uni)
        if found:
            add(code, *found)
    hmtx = {}
    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    glyf = fb.font['glyf']
    for name in order:
        glyph = glyf[name]
        glyph.recalcBounds(glyf)
        hmtx[name] = (metrics[name], getattr(glyph, 'xMin', 0) if glyph.numberOfContours else 0)
    fb.setupHorizontalMetrics(hmtx)
    fb.setupHorizontalHeader(ascent=round(1.0 * EM), descent=-round(0.25 * EM))
    fb.setupNameTable({'familyName': family, 'styleName': 'Regular',
                       'uniqueFontIdentifier': 'Lemonmath preview substitute ' + family,
                       'fullName': family, 'psName': family.replace(' ', '') + '-LMPreview',
                       'version': 'Version 1.0'})
    fb.setupOS2(sTypoAscender=round(1.0 * EM), sTypoDescender=-round(0.25 * EM), sTypoLineGap=0,
                usWinAscent=round(1.0 * EM), usWinDescent=round(0.25 * EM), achVendID='LMTH',
                ulUnicodeRange1=1, fsType=0)
    fb.setupPost()
    fb.save(out_path)
    return len(order) - 1


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else 'fonts-xem-truoc')
    out.mkdir(parents=True, exist_ok=True)
    sources = Sources()
    pieces = piece_paths()
    extra = extra_paths()
    for family, file in (('Symbol', 'lm-symbol.ttf'), ('Euclid Symbol', 'lm-euclid-symbol.ttf')):
        print(family, build(family, SYMBOL, pieces, sources, out / file), 'glyphs')
    for family, file in (('MT Extra', 'lm-mt-extra.ttf'), ('Euclid Extra', 'lm-euclid-extra.ttf')):
        print(family, build(family, MTEXTRA, None, sources, out / file, extra), 'glyphs')
    # Text fonts of old MathType pictures: let fontconfig use the Times look-alike.
    (out / 'lm-xem-truoc.conf').write_text('''<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <alias binding="same"><family>Euclid</family><prefer><family>Times New Roman</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Euclid Math One</family><prefer><family>Times New Roman</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Euclid Math Two</family><prefer><family>DejaVu Serif</family></prefer></alias>
  <alias binding="same"><family>Palatino Linotype</family><prefer><family>TeX Gyre Pagella</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Book Antiqua</family><prefer><family>TeX Gyre Pagella</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>UTM Centur</family><prefer><family>TeX Gyre Schola</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Century Schoolbook</family><prefer><family>TeX Gyre Schola</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Century</family><prefer><family>TeX Gyre Schola</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Century Gothic</family><prefer><family>TeX Gyre Adventor</family><family>Liberation Sans</family></prefer></alias>
  <alias binding="same"><family>Calibri</family><prefer><family>Carlito</family><family>Liberation Sans</family></prefer></alias>
  <alias binding="same"><family>Calibri Light</family><prefer><family>Carlito</family><family>Liberation Sans</family></prefer></alias>
  <alias binding="same"><family>Cambria</family><prefer><family>Caladea</family><family>Liberation Serif</family></prefer></alias>
  <alias binding="same"><family>Tahoma</family><prefer><family>DejaVu Sans</family></prefer></alias>
  <alias binding="same"><family>Segoe UI</family><prefer><family>DejaVu Sans</family></prefer></alias>
</fontconfig>
''', 'utf-8')


if __name__ == '__main__':
    main()
