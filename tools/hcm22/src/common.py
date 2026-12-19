"""Shared helpers for the Lemonmath TP.HCM practice papers (Dec 2026).

Text uses ReportLab Paragraph markup (<b>, <i>, <sup>, <sub>), Unicode maths.
"""
from fractions import Fraction as F
import math, random

MINUS = '\u2212'


def vn(x, dp=None):
    """Vietnamese number: comma decimal, true minus sign."""
    if isinstance(x, F):
        if x.denominator == 1:
            x = x.numerator
        else:
            d = x.denominator
            while d % 2 == 0: d //= 2
            while d % 5 == 0: d //= 5
            if d != 1 and dp is None:
                raise ValueError('not a terminating decimal: %s' % x)
            x = float(x)
    if isinstance(x, float):
        if dp is None:
            s = ('%.10f' % x).rstrip('0').rstrip('.')
        else:
            s = ('%.' + str(dp) + 'f') % x
            if '.' in s and dp > 0:
                pass
        if s in ('-0', '-0.0'): s = '0'
    else:
        s = str(int(x))
    s = s.replace('-', MINUS).replace('.', ',')
    return s


def frac(x):
    """Fraction as a/b (or integer)."""
    x = F(x)
    if x.denominator == 1:
        return vn(x.numerator)
    s = '%d/%d' % (abs(x.numerator), x.denominator)
    return (MINUS if x < 0 else '') + s


def num(x):
    """Prefer decimal when finite, else fraction."""
    x = F(x)
    d = x.denominator
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    return vn(x) if d == 1 else frac(x)


def pt(*c):
    return '(' + '; '.join(num(v) for v in c) + ')'


SUP = {2: '²', 3: '³', 4: '⁴'}


def poly(coefs, var='x'):
    """coefs: list from highest power down to constant."""
    n = len(coefs) - 1
    out = []
    for i, c in enumerate(coefs):
        p = n - i
        c = F(c)
        if c == 0: continue
        sign = MINUS if c < 0 else '+'
        a = abs(c)
        if p == 0:
            body = num(a)
        else:
            co = '' if a == 1 else num(a)
            body = co + var + (SUP[p] if p > 1 else '')
        out.append((sign, body))
    if not out:
        return '0'
    s = ('' if out[0][0] == '+' else MINUS) + out[0][1]
    for sign, body in out[1:]:
        s += ' ' + sign + ' ' + body
    return s


def lin(a, b, var='x'):
    return poly([a, b], var)


def signed(c):
    """ ' + 3' or ' − 3' for appending."""
    c = F(c)
    return (' + ' if c >= 0 else ' ' + MINUS + ' ') + num(abs(c))


def shuffle_options(rng, correct, wrong, counter=None):
    """Return (options list, letter). wrong must have >=3 distinct items != correct."""
    seen = {correct}
    w = []
    for x in wrong:
        if x not in seen:
            seen.add(x); w.append(x)
        if len(w) == 3: break
    if len(w) < 3:
        raise ValueError('not enough distractors for %r: %r' % (correct, wrong))
    if counter is not None:
        # choose the least used position to balance A-D
        least = min(counter.values())
        pos = rng.choice([k for k, v in counter.items() if v == least])
        counter[pos] += 1
        idx = 'ABCD'.index(pos)
    else:
        idx = rng.randrange(4)
    rng.shuffle(w)
    opts = w[:idx] + [correct] + w[idx:]
    return opts, 'ABCD'[idx]


def tf_letters(truths):
    return ' – '.join('Đ' if t else 'S' for t in truths)


def short_ok(s):
    """THPT answer sheet: at most 4 characters incl. sign and comma."""
    return len(s.replace(MINUS, '-')) <= 4


def it(s):
    return '<i>' + s + '</i>'
