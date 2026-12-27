"""Lambert (1760) Figure 2: Recalculation residuals across all 11 rows + comparison of row 1 & row 8 hypotheses."""

from __future__ import annotations

# Exact recalculation residuals (recalculated - printed) from translation_meta.json
ROWS = [
    (1, -0.0011),
    (2, -0.0001),
    (3, +0.0001),
    (4, +0.0001),
    (5, +0.0001),
    (6, 0.0000),
    (7, +0.0001),
    (8, -0.0858),
    (9, +0.0001),
    (10, 0.0000),
    (11, -0.0014),
]

LABELS = {
    "zh": {
        "aria": "双联数据图：(a) 朗伯 1760 初版第 747 节 11 行复算残差分布，其余 10 行均在正负 0.0014 内，唯独第 8 行偏低 0.0858；(b) 第 1 行异文（LD=65 对 68）与第 8 行反推（LG=8 对 9）残差量级对比",
        "a_title": "(a) 1760 初版 11 行复算残差（复算 − 表值）",
        "b_title": "(b) 两处疑点的残差量级对照",
        "band": "其余 10 行全在 ±0.0014 内",
        "row_ax": "实验行号",
        "r8_lbl": "第 8 行：−0.0858（约 60×）",
        "a_note": "除第 8 行外，十组实测值均与朗伯公式高度吻合",
        "b_lbl1": "第 1 行：初版 LD = 65",
        "b_lbl2": "第 1 行：德译 LD = 68（排印误）",
        "b_lbl3": "第 8 行：初版 LG = 8",
        "b_lbl4": "第 8 行：假定 LG = 9（仍 > 0.0014）",
        "b_note": "第 1 行可确判为德译本排印误；第 8 行改 LG=9 虽缩小偏差但仍存疑",
    },
    "en": {
        "aria": "Two-panel residual chart: (a) recalculation residuals for all eleven rows of Lambert 1760 §747 showing ten rows within plus/minus 0.0014 and row 8 at -0.0858; (b) residual magnitude comparison for row 1 (LD=65 vs 68) and row 8 (LG=8 vs 9)",
        "a_title": "(a) Residuals across all 11 rows (1760)",
        "b_title": "(b) Row 1 variant vs. Row 8 conjecture",
        "band": "10 normal rows within ±0.0014",
        "row_ax": "Row number",
        "r8_lbl": "Row 8: −0.0858 (~60×)",
        "a_note": "Ten of eleven rows agree within ±0.0014",
        "b_lbl1": "Row 1: 1760 LD = 65",
        "b_lbl2": "Row 1: 1892 LD = 68 (misprint)",
        "b_lbl3": "Row 8: printed LG = 8",
        "b_lbl4": "Row 8: if LG = 9 (still > 0.0014)",
        "b_note": "Row 1 confirms misprint; row 8 stays open at LG=9",
    },
}


def render(lang: str = "zh") -> str:
    if lang not in LABELS:
        raise ValueError(f"unsupported lang: {lang!r}")
    t = LABELS[lang]

    w, h = 740, 316
    halo = 'paint-order="stroke" stroke="#fffdf4" stroke-width="3.0"'

    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{t["aria"]}" '
        'font-family="Georgia,Songti SC,STSong,Noto Serif CJK SC,serif" '
        'stroke-linejoin="round" stroke-linecap="round">',
        f'<rect x="0" y="0" width="{w}" height="{h}" fill="#fbf8ef"/>',
        f'<text x="188" y="24" font-size="14.2" fill="#302e28" font-weight="600" text-anchor="middle">{t["a_title"]}</text>',
        f'<text x="552" y="24" font-size="14.2" fill="#302e28" font-weight="600" text-anchor="middle">{t["b_title"]}</text>',
        '<rect x="20" y="38" width="336" height="240" rx="4" fill="#fffdf4" stroke="#cfc5b0" stroke-width="1.3"/>',
        '<rect x="384" y="38" width="336" height="240" rx="4" fill="#fffdf4" stroke="#cfc5b0" stroke-width="1.3"/>',
        f'<text x="188" y="300" font-size="12.4" fill="#544b42" text-anchor="middle">{t["a_note"]}</text>',
        f'<text x="552" y="300" font-size="12.4" fill="#544b42" text-anchor="middle">{t["b_note"]}</text>',
    ]

    # === PANEL (a): VERTICAL BAR CHART OF 11 ROWS ===
    # Plot box x=66..340, y=68..236; y_zero at 88; scale: -0.09 -> y=232 (1600 px per unit)
    x0, x1 = 68.0, 338.0
    y_zero = 88.0
    scale_y = 1600.0  # 0.01 -> 16 px; -0.0858 -> +137.3 px -> y=225.3

    # Subtle horizontal gridlines at 0, -0.03, -0.06, -0.09
    for val, lbl in ((0.0, "0"), (-0.03, "−0.03"), (-0.06, "−0.06"), (-0.09, "−0.09")):
        gy = y_zero - val * scale_y
        sw = "1.4" if val == 0.0 else "0.9"
        col = "#544b42" if val == 0.0 else "#e2dac7"
        dash = "" if val == 0.0 else ' stroke-dasharray="3,3"'
        lines.append(f'<line x1="{x0}" y1="{gy:.1f}" x2="{x1}" y2="{gy:.1f}" stroke="{col}" stroke-width="{sw}"{dash}/>')
        lines.append(f'<text x="{x0-6}" y="{gy+3.5:.1f}" font-size="10" fill="#544b42" text-anchor="end">{lbl}</text>')

    # Shaded ±0.0014 tolerance band (slightly thickened visually to 5 px so it's readable)
    lines.append(f'<rect x="{x0}" y="{y_zero-3.5:.1f}" width="{x1-x0:.1f}" height="7.0" fill="#2d5a6b" fill-opacity="0.16"/>')
    lines.append(f'<text x="200" y="70" font-size="11" fill="#2d5a6b" font-weight="600" text-anchor="middle">{t["band"]}</text>')

    # Plot bars & dots for rows 1..11
    step = (x1 - x0 - 20.0) / 10.0
    for idx, val in ROWS:
        bx = x0 + 10.0 + (idx - 1) * step
        by = y_zero - val * scale_y
        if idx == 8:
            lines.append(f'<rect x="{bx-7:.1f}" y="{y_zero:.1f}" width="14" height="{by-y_zero:.1f}" rx="1.5" fill="#a63426" fill-opacity="0.88"/>')
            lines.append(f'<text x="{bx-14:.1f}" y="176" font-size="11.2" fill="#a63426" font-weight="700" text-anchor="end" {halo}>{t["r8_lbl"]}</text>')
        else:
            bar_h = max(abs(by - y_zero), 1.8)
            bar_y = y_zero if val <= 0 else y_zero - bar_h
            lines.append(f'<rect x="{bx-5:.1f}" y="{bar_y:.1f}" width="10" height="{bar_h:.1f}" rx="1" fill="#2d5a6b"/>')
            lines.append(f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="2.6" fill="#2d5a6b"/>')
        # Row index tick label at top of axis (or bottom)
        lines.append(f'<text x="{bx:.1f}" y="264" font-size="10.2" fill="{"#a63426" if idx==8 else "#544b42"}" font-weight="{"700" if idx==8 else "400"}" text-anchor="middle">{idx}</text>')

    # X-axis caption
    lines.append(f'<text x="203" y="251" font-size="9.8" fill="#8b6f5c" text-anchor="middle">{t["row_ax"]}</text>')

    # === PANEL (b): HORIZONTAL COMPARISON OF 4 CASES ===
    # Scale x: value in [-0.09, +0.01]; x_zero = 648, scale_x = 2250 px/unit
    xz = 648.0
    sx_b = 2250.0

    # Vertical gridlines
    for val, lbl in ((-0.08, "−0.08"), (-0.04, "−0.04"), (0.0, "0")):
        gx = xz + val * sx_b
        col = "#544b42" if val == 0.0 else "#e2dac7"
        sw = "1.4" if val == 0.0 else "0.9"
        dash = "" if val == 0.0 else ' stroke-dasharray="3,3"'
        lines.append(f'<line x1="{gx:.1f}" y1="54" x2="{gx:.1f}" y2="252" stroke="{col}" stroke-width="{sw}"{dash}/>')
        lines.append(f'<text x="{gx:.1f}" y="266" font-size="10" fill="#544b42" text-anchor="middle">{lbl}</text>')

    cases = [
        (78, -0.0011, "−0.0011", "#2d5a6b", t["b_lbl1"], False),
        (124, -0.0362, "−0.0362", "#c27a2c", t["b_lbl2"], False),
        (182, -0.0858, "−0.0858", "#a63426", t["b_lbl3"], False),
        (228, +0.0022, "+0.0022", "#8b6f5c", t["b_lbl4"], True),
    ]
    # Subtle horizontal separator between Row 1 group and Row 8 group
    lines.append('<line x1="402" y1="154" x2="702" y2="154" stroke="#e2dac7" stroke-width="1.1" stroke-dasharray="4,3"/>')

    for cy, val, vstr, col, lbl, dashed in cases:
        lines.append(f'<text x="404" y="{cy-8}" font-size="11.2" fill="#302e28" font-weight="600" text-anchor="start">{lbl}</text>')
        bw = max(abs(val) * sx_b, 3.0)
        bx = xz - bw if val < 0 else xz
        if dashed:
            lines.append(f'<rect x="{bx:.1f}" y="{cy}" width="{bw:.1f}" height="14" rx="2" fill="{col}" fill-opacity="0.35" stroke="{col}" stroke-width="1.3" stroke-dasharray="3,2"/>')
        else:
            lines.append(f'<rect x="{bx:.1f}" y="{cy}" width="{bw:.1f}" height="14" rx="2" fill="{col}" fill-opacity="0.88"/>')
        # Put value label neatly next to the bar
        if val < -0.01:
            tx = bx - 6.0
            anchor = "end"
        elif val < 0:
            tx = bx - 6.0
            anchor = "end"
        else:
            tx = bx + bw + 6.0
            anchor = "start"
        lines.append(f'<text x="{tx:.1f}" y="{cy+11:.1f}" font-size="10.8" fill="{col}" font-weight="700" text-anchor="{anchor}" {halo}>{vstr}</text>')

    lines.append("</svg>\n")
    return "\n".join(lines)
