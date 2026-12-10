"""Recognize questions asking for a parameter m that satisfies a condition."""

import re

VARIABLE = r"(?<![\w])m(?![\w])"
PREFIX = r"(?:tất cả|các|những|giá trị|nguyên|của|tham số|điều kiện|the|all|integer|values?|of|parameter)"
DIRECT = re.compile(r"(?:tìm|xác định|find|determine)\s+(?:" + PREFIX + r"\s+){0,7}" + VARIABLE)
COUNT = re.compile(r"(?:bao nhiêu|số|how many|number of)\s+(?:" + PREFIX + r"\s+){0,7}" + VARIABLE)
EXTREME = re.compile(r"(?:tìm|xác định)\s+(?:số nguyên|giá trị nguyên)\s+(?:nhỏ nhất|lớn nhất)\s+" + VARIABLE)
WHEN = re.compile(r"(?:với|for)\s+(?:giá trị nào|những giá trị nào|các giá trị|which values?)\s+(?:của|of)\s+" + VARIABLE + r"\s+(?:thì|does|is|are)")
DEGREE = re.compile(r"(?:bậc|degree)[^.!?]{0,35}(?:tìm|find)\s+" + VARIABLE)
CONDITION = re.compile(VARIABLE + r"[^.!?]{0,100}(?:để|sao cho|thỏa|thoả|such that|so that|for which|biết rằng)")
PARAMETER = re.compile(r"(?:tham số|parameter)\s+" + VARIABLE)


def asks_for_parameter_m(prompt):
    text = re.sub(r"<[^>]*>", " ", str(prompt or ""))
    text = re.sub(r"\\(?:mathrm|text|operatorname)\s*\{\s*m\s*\}", "m", text)
    text = re.sub(r"\s+", " ", text.replace("M", "POINT").lower())
    return bool(((DIRECT.search(text) or COUNT.search(text) or PARAMETER.search(text) or EXTREME.search(text)) and
                 CONDITION.search(text) and not re.search(r"\bm\s*=\s*-?\d", text)) or
                WHEN.search(text) or DEGREE.search(text))
