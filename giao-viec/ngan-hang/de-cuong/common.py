"""Helpers for turning the Long Toàn grade 6 outline (batch01) into question-bank entries.

Every answer is computed here, never copied from the raw extraction, and the solution text is built from
the same computation, so the printed working always matches the answer.
"""
from fractions import Fraction
from math import gcd
from functools import reduce
import re
import sympy as sp

QUESTIONS = []


def num(n):
    """A number in a formula: thin spaces from 5 digits, Vietnamese decimal comma."""
    if isinstance(n, Fraction):
        n = float(n) if n.denominator != 1 else int(n)
    if isinstance(n, float):
        if n == int(n):
            n = int(n)
        else:
            s = ('%.6f' % n).rstrip('0').rstrip('.')
            whole, frac = s.split('.')
            return group(whole) + '{,}' + frac
    return group(str(n))


def group(s):
    neg = s.startswith('-')
    s = s.lstrip('-')
    if len(s) >= 5:
        parts = []
        while s:
            parts.insert(0, s[-3:])
            s = s[:-3]
        s = '\\,'.join(parts)
    return ('-' if neg else '') + s


def money(n):
    """Money in running text: 2 880 000 đồng."""
    s = str(int(n))
    parts = []
    while s:
        parts.insert(0, s[-3:])
        s = s[:-3]
    return '$' + '\\,'.join(parts) + '$ đồng'


def setl(xs):
    return '\\{' + ';\\,'.join(num(x) for x in xs) + '\\}'


def seq(xs):
    return ';\\,'.join(num(x) for x in xs)


def factor_tex(n):
    f = sp.factorint(n)
    return '\\cdot '.join(f'{p}^{{{e}}}' if e > 1 else str(p) for p, e in sorted(f.items()))


def add(**q):
    for k in ('code', 'anchor', 'title', 'lesson', 'skill', 'levels', 'prompt', 'answer', 'solution'):
        assert q.get(k), (q.get('anchor'), k)
    q.setdefault('type', 'tl')
    q.setdefault('options', [])
    QUESTIONS.append(q)


def check(value, expected, where):
    if value != expected:
        raise SystemExit(f'SAI {where}: tính được {value!r}, mong đợi {expected!r}')


def steps_equal(steps, where):
    """steps: list of (latex, python expression); every expression must give the same value."""
    vals = [eval(py, {'Fraction': Fraction}) for _, py in steps]
    for (tx, py), v in zip(steps, vals):
        if v != vals[-1]:
            raise SystemExit(f'SAI {where}: bước "{tx}" = {v}, kết quả cuối {vals[-1]}')
    return vals[-1]
