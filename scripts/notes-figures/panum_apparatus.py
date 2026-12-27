"""Panum (1858) Figure 1: Vertical-line stimulus & fusion boundary vs. two instruments."""

from __future__ import annotations

LABELS = {
    "zh": {
        "aria": "双联示意图：(a) 帕努姆双竖线刺激的间距差及干净单像与重影的区别；(b) 原书第 54–55 页透镜立体镜与 460 毫米无透镜双黑筒两套仪器对比",
        "a_title": "(a) 双竖线刺激与融合边界",
        "b_title": "(b) 两套实验仪器边界（原书第 54–55 页）",
        "left_eye": "左眼图卡",
        "right_eye": "右眼图卡",
        "diff_lbl": "纸面间距差 Δd = |dL − dR|",
        "clean_t": "干净单像（无虚影）",
        "clean_s": "两眼合为一条清晰竖线（本文所测上限）",
        "ghost_t": "带淡灰虚影（仍有深度）",
        "ghost_s": "右线仍显靠前，但已超出无重影融合区",
        "a_note": "原书第 54–55 页测定的严格是无虚影单像阈值，而非深度感上限",
        "b1_t": "1. 透镜立体镜（第 54 页）",
        "b1_l1": "含凸透镜放大，无法直接由 Δd 推算视网膜像差",
        "b1_l2": "受试者：帕努姆、卡斯滕教授（3 mm 仍可融合）",
        "b1_l3": "句读：4 mm 重影明显；&gt; 4 mm 无人无重影合拢",
        "b2_t": "2. 无透镜双黑筒（第 54–55 页）",
        "b2_l1": "仅记录帕努姆本人（无卡斯滕读数）；3 mm 可瞬时合拢",
        "eye": "眼节点",
        "tube": "黑筒 390 mm",
        "card": "图卡",
        "total": "总距 D = 35 + 390 + 35 = 460 mm",
        "b_note": "两套仪器的放大率与受试者范围不同，不可混并读数",
    },
    "en": {
        "aria": "Two-panel schematic: (a) Panum's vertical-line stimulus spacing difference and clean single vision vs. ghosting; (b) comparison of the lenticular stereoscope and 460 mm lensless black tubes on pp. 54-55",
        "a_title": "(a) Stimulus spacing &amp; fusion limit",
        "b_title": "(b) Two instruments compared (pp. 54–55)",
        "left_eye": "Left-eye card",
        "right_eye": "Right-eye card",
        "diff_lbl": "Card spacing diff. Δd = |dL − dR|",
        "clean_t": "Clean single vision (no ghost)",
        "clean_s": "Fuses into one crisp line (threshold measured here)",
        "ghost_t": "Faint ghost line (depth still felt)",
        "ghost_s": "Right line still appears closer, yet past fusion limit",
        "a_note": "Measures clean single vision, not stereo depth",
        "b1_t": "1. Lenticular stereoscope (p. 54)",
        "b1_l1": "Lenses magnify card; no direct retinal-span formula",
        "b1_l2": "Observers: Panum &amp; Prof. Karsten (fuses at 3 mm)",
        "b1_l3": "Punctuation: 4 mm decisive; &gt; 4 mm none fuse",
        "b2_t": "2. Lensless black tubes (pp. 54–55)",
        "b2_l1": "Panum only (no Karsten trials); fleeting fusion at 3 mm",
        "eye": "nodal pt",
        "tube": "390 mm tube",
        "card": "card",
        "total": "Total distance D = 35 + 390 + 35 = 460 mm",
        "b_note": "Different optics &amp; observers: keep records separate",
    },
}


def render(lang: str = "zh") -> str:
    if lang not in LABELS:
        raise ValueError(f"unsupported lang: {lang!r}")
    t = LABELS[lang]

    w, h = 740, 326
    halo = 'paint-order="stroke" stroke="#fffdf4" stroke-width="3.0"'

    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{t["aria"]}" '
        'font-family="Georgia,Songti SC,STSong,Noto Serif CJK SC,serif" '
        'stroke-linejoin="round" stroke-linecap="round">',
        f'<rect x="0" y="0" width="{w}" height="{h}" fill="#fbf8ef"/>',
        f'<text x="188" y="24" font-size="14.2" fill="#302e28" font-weight="600" text-anchor="middle">{t["a_title"]}</text>',
        f'<text x="552" y="24" font-size="14.2" fill="#302e28" font-weight="600" text-anchor="middle">{t["b_title"]}</text>',
        '<rect x="20" y="38" width="336" height="250" rx="4" fill="#fffdf4" stroke="#cfc5b0" stroke-width="1.3"/>',
        '<rect x="384" y="38" width="336" height="250" rx="4" fill="#fffdf4" stroke="#cfc5b0" stroke-width="1.3"/>',
        f'<text x="188" y="310" font-size="12.4" fill="#544b42" text-anchor="middle">{t["a_note"]}</text>',
        f'<text x="552" y="310" font-size="12.4" fill="#544b42" text-anchor="middle">{t["b_note"]}</text>',
    ]

    # === PANEL (a): STIMULUS CARDS + PERCEPTUAL COMPARISON ===
    # Left card: x=42..166, y=58..132
    lines.append('<rect x="42" y="64" width="126" height="72" rx="3" fill="#fbf8ef" stroke="#b9a88a" stroke-width="1.2"/>')
    lines.append(f'<text x="105" y="57" font-size="11.2" fill="#544b42" font-weight="600" text-anchor="middle">{t["left_eye"]}</text>')
    # Two vertical lines d_L = 44 px (x=80, x=124)
    lines.append('<line x1="80" y1="74" x2="80" y2="124" stroke="#302e28" stroke-width="2.4"/>')
    lines.append('<line x1="124" y1="74" x2="124" y2="124" stroke="#2d5a6b" stroke-width="2.4"/>')
    lines.append('<line x1="80" y1="114" x2="124" y2="114" stroke="#8b6f5c" stroke-width="1.1"/>')
    lines.append(f'<text x="102" y="109" font-size="11.5" fill="#2d5a6b" font-style="italic" font-weight="600" text-anchor="middle" {halo}>dL</text>')

    # Right card: x=208..334, y=64..136
    lines.append('<rect x="208" y="64" width="126" height="72" rx="3" fill="#fbf8ef" stroke="#b9a88a" stroke-width="1.2"/>')
    lines.append(f'<text x="271" y="57" font-size="11.2" fill="#544b42" font-weight="600" text-anchor="middle">{t["right_eye"]}</text>')
    # Two vertical lines d_R = 66 px (x=238, x=304) plus ghost reference of d_L at x=282
    lines.append('<line x1="238" y1="74" x2="238" y2="124" stroke="#302e28" stroke-width="2.4"/>')
    lines.append('<line x1="282" y1="76" x2="282" y2="122" stroke="#2d5a6b" stroke-width="1.3" stroke-dasharray="3,2.5" stroke-opacity="0.7"/>')
    lines.append('<line x1="304" y1="74" x2="304" y2="124" stroke="#a63426" stroke-width="2.4"/>')
    # Highlight Δd bracket between 282 and 304
    lines.append('<rect x="282" y="76" width="22" height="46" fill="#a63426" fill-opacity="0.12"/>')
    lines.append('<line x1="238" y1="114" x2="304" y2="114" stroke="#8b6f5c" stroke-width="1.1"/>')
    lines.append(f'<text x="260" y="109" font-size="11.5" fill="#544b42" font-style="italic" font-weight="600" text-anchor="middle" {halo}>dR</text>')
    lines.append(f'<text x="293" y="95" font-size="11" fill="#a63426" font-weight="700" text-anchor="middle" {halo}>Δd</text>')

    lines.append(f'<text x="188" y="156" font-size="11.5" fill="#a63426" font-weight="600" text-anchor="middle">{t["diff_lbl"]}</text>')

    # Perceptual distinction cards inside Panel (a)
    # Row 1: Clean single vision
    lines.append('<rect x="36" y="170" width="304" height="48" rx="4" fill="#e6f0ef" fill-opacity="0.7" stroke="#2d5a6b" stroke-width="1.2"/>')
    # Mini icon of 2 crisp fused lines
    lines.append('<line x1="56" y1="181" x2="56" y2="207" stroke="#302e28" stroke-width="2.2"/>')
    lines.append('<line x1="76" y1="181" x2="76" y2="207" stroke="#2d5a6b" stroke-width="2.4"/>')
    lines.append(f'<text x="94" y="190" font-size="12" fill="#2d5a6b" font-weight="700" text-anchor="start">{t["clean_t"]}</text>')
    lines.append(f'<text x="94" y="208" font-size="10.6" fill="#544b42" text-anchor="start">{t["clean_s"]}</text>')

    # Row 2: Ghosting
    lines.append('<rect x="36" y="228" width="304" height="48" rx="4" fill="#f9ece6" fill-opacity="0.75" stroke="#a63426" stroke-width="1.2"/>')
    # Mini icon of left line + right solid line + faint gray ghost line
    lines.append('<line x1="56" y1="239" x2="56" y2="265" stroke="#302e28" stroke-width="2.2"/>')
    lines.append('<line x1="72" y1="239" x2="72" y2="265" stroke="#9b9288" stroke-width="2.0" stroke-opacity="0.55"/>')
    lines.append('<line x1="81" y1="239" x2="81" y2="265" stroke="#a63426" stroke-width="2.4"/>')
    lines.append(f'<text x="94" y="248" font-size="12" fill="#a63426" font-weight="700" text-anchor="start">{t["ghost_t"]}</text>')
    lines.append(f'<text x="94" y="266" font-size="10.6" fill="#544b42" text-anchor="start">{t["ghost_s"]}</text>')

    # === PANEL (b): TWO INSTRUMENTS ===
    # Top box: Lenticular stereoscope (y=52..152)
    lines.append('<rect x="398" y="52" width="308" height="96" rx="5" fill="#f4eedc" fill-opacity="0.65" stroke="#8b6f5c" stroke-width="1.3"/>')
    lines.append(f'<text x="412" y="73" font-size="12.4" fill="#302e28" font-weight="700" text-anchor="start">{t["b1_t"]}</text>')
    lines.append(f'<text x="412" y="96" font-size="10.8" fill="#544b42" text-anchor="start">• {t["b1_l1"]}</text>')
    lines.append(f'<text x="412" y="116" font-size="10.8" fill="#544b42" text-anchor="start">• {t["b1_l2"]}</text>')
    lines.append(f'<text x="412" y="136" font-size="10.8" fill="#a63426" font-weight="600" text-anchor="start">• {t["b1_l3"]}</text>')

    # Bottom box: Lensless black tubes (y=160..276)
    lines.append('<rect x="398" y="160" width="308" height="116" rx="5" fill="#e6f0ef" fill-opacity="0.55" stroke="#2d5a6b" stroke-width="1.3"/>')
    lines.append(f'<text x="412" y="180" font-size="12.4" fill="#2d5a6b" font-weight="700" text-anchor="start">{t["b2_t"]}</text>')
    lines.append(f'<text x="412" y="199" font-size="10.8" fill="#544b42" text-anchor="start">• {t["b2_l1"]}</text>')

    # Compact exact tube diagram inside bottom box (y=212..250)
    # Nodal point at x=432, tube x=466..626 (len 160), card at x=660
    ty = 228
    lines.append(f'<circle cx="432" cy="{ty}" r="4.2" fill="#302e28"/>')
    lines.append(f'<text x="432" y="{ty+16}" font-size="10" fill="#302e28" text-anchor="middle">{t["eye"]}</text>')
    # Gaps 35 mm each side
    lines.append(f'<line x1="436" y1="{ty}" x2="466" y2="{ty}" stroke="#8b6f5c" stroke-width="1.2" stroke-dasharray="3,2"/>')
    lines.append(f'<text x="451" y="{ty-6}" font-size="9.5" fill="#8b6f5c" text-anchor="middle">35</text>')
    # Black tube rectangle
    lines.append(f'<rect x="466" y="{ty-11}" width="160" height="22" rx="2" fill="#302e28" fill-opacity="0.88" stroke="#302e28" stroke-width="1"/>')
    lines.append(f'<text x="546" y="{ty+4}" font-size="10.5" fill="#fffdf4" font-weight="600" text-anchor="middle">{t["tube"]}</text>')
    # Far gap 35 mm
    lines.append(f'<line x1="626" y1="{ty}" x2="660" y2="{ty}" stroke="#8b6f5c" stroke-width="1.2" stroke-dasharray="3,2"/>')
    lines.append(f'<text x="643" y="{ty-6}" font-size="9.5" fill="#8b6f5c" text-anchor="middle">35</text>')
    # Card bar
    lines.append(f'<line x1="662" y1="{ty-14}" x2="662" y2="{ty+14}" stroke="#a63426" stroke-width="2.8"/>')
    lines.append(f'<text x="677" y="{ty+4}" font-size="10.2" fill="#a63426" font-weight="600" text-anchor="start">{t["card"]}</text>')
    # Total distance label
    lines.append(f'<text x="552" y="266" font-size="10.8" fill="#2d5a6b" font-weight="600" text-anchor="middle">{t["total"]}</text>')

    lines.append("</svg>\n")
    return "\n".join(lines)
