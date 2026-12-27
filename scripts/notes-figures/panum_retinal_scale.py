"""Panum (1858) Figure 2: Similar-triangle retinal projection and f=12 mm vs f=17 mm eye-model comparison."""

from __future__ import annotations

import math

LABELS = {
    "zh": {
        "aria": "双联示意图：(a) 460 毫米双黑筒将纸面间距差按相似三角形投射到视网膜；(b) 帕努姆 12 毫米与现代古尔斯特兰德 17 毫米简化眼对比，显示视网膜线长增大约四成但视角严格不变",
        "a_title": "(a) 双黑筒相似三角形换算",
        "b_title": "(b) f = 12 mm 与现代 f = 17 mm 对比",
        "card_lbl": "图卡 Δd",
        "dist_lbl": "D = 460 mm",
        "nodal": "光学节点 N",
        "retina": "视网膜 Δr",
        "eq": "Δr = Δd · (f / D)，  θ ≈ Δd / D",
        "vals": "Δd = 2, 3, 4 mm  ⇒  视角 θ ≈ 15′, 22′, 30′",
        "a_note": "光路经光学节点形成一对顶角相等的相似三角形",
        "b_nodal": "节点 N",
        "theta_inv": "视角 θ 严格不变",
        "p_lbl": "帕努姆（1858）",
        "p_val": "f = 12 mm",
        "p_num": "2 mm → 0.052 mm",
        "m_lbl": "现代简化眼",
        "m_val": "f = 17 mm (+42%)",
        "m_num": "2 mm → 0.074 mm",
        "b_note": "简化眼焦距 f 变化会改写视网膜线长，但不改变视角阈值 θ",
    },
    "en": {
        "aria": "Two-panel diagram: (a) similar triangles projecting card spacing onto the retina at D = 460 mm; (b) comparison of Panum's f = 12 mm and modern Gullstrand f = 17 mm eye models showing invariant visual angle",
        "a_title": "(a) Similar triangles (D = 460 mm)",
        "b_title": "(b) f = 12 mm vs. modern f = 17 mm",
        "card_lbl": "card Δd",
        "dist_lbl": "D = 460 mm",
        "nodal": "nodal pt N",
        "retina": "retina Δr",
        "eq": "Δr = Δd · (f / D),  θ ≈ Δd / D",
        "vals": "Δd = 2, 3, 4 mm  ⇒  θ ≈ 15′, 22′, 30′",
        "a_note": "Similar triangles through nodal point N share angle θ",
        "b_nodal": "nodal N",
        "theta_inv": "angle θ invariant",
        "p_lbl": "Panum (1858)",
        "p_val": "f = 12 mm",
        "p_num": "2 mm → 0.052 mm",
        "m_lbl": "Modern eye",
        "m_val": "f = 17 mm (+42%)",
        "m_num": "2 mm → 0.074 mm",
        "b_note": "Larger f scales Δr by +42%, leaving θ unchanged",
    },
}


def render(lang: str = "zh") -> str:
    if lang not in LABELS:
        raise ValueError(f"unsupported lang: {lang!r}")
    t = LABELS[lang]

    w, h = 740, 316
    halo = 'paint-order="stroke" stroke="#fffdf4" stroke-width="3.2"'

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

    # === PANEL (a): SIMILAR TRIANGLES ===
    # Optical axis y=148; card at x=64, nodal N at x=244 (dist 180), retina at x=306 (dist 62, schematic)
    oy = 148.0
    x_card, x_n, x_ret = 66.0, 240.0, 306.0
    h_card = 42.0  # half height of card Δd (schematic)
    h_ret = h_card * (x_ret - x_n) / (x_n - x_card)  # exact similar triangle!

    # Optical axis
    lines.append(f'<line x1="44" y1="{oy}" x2="328" y2="{oy}" stroke="#cfc5b0" stroke-width="1.2" stroke-dasharray="4,3"/>')
    # Shaded similar triangles
    lines.append(
        f'<polygon points="{x_card},{oy-h_card} {x_card},{oy+h_card} {x_n},{oy}" fill="#e6f0ef" fill-opacity="0.55"/>'
    )
    lines.append(
        f'<polygon points="{x_ret},{oy-h_ret:.1f} {x_ret},{oy+h_ret:.1f} {x_n},{oy}" fill="#f9ece6" fill-opacity="0.75"/>'
    )
    # Crossing rays
    lines.append(f'<line x1="{x_card}" y1="{oy-h_card}" x2="{x_ret}" y2="{oy+h_ret:.1f}" stroke="#302e28" stroke-width="1.5"/>')
    lines.append(f'<line x1="{x_card}" y1="{oy+h_card}" x2="{x_ret}" y2="{oy-h_ret:.1f}" stroke="#302e28" stroke-width="1.5"/>')
    # Card segment Δd
    lines.append(f'<line x1="{x_card}" y1="{oy-h_card}" x2="{x_card}" y2="{oy+h_card}" stroke="#2d5a6b" stroke-width="3.2"/>')
    # Retina segment Δr + curved schematic eyeball arc
    lines.append(f'<path d="M {x_ret-6:.1f} {oy-38:.1f} Q {x_ret+12:.1f} {oy} {x_ret-6:.1f} {oy+38:.1f}" fill="none" stroke="#8b6f5c" stroke-width="1.6"/>')
    lines.append(f'<line x1="{x_ret}" y1="{oy-h_ret:.1f}" x2="{x_ret}" y2="{oy+h_ret:.1f}" stroke="#a63426" stroke-width="3.2"/>')
    # Nodal point N
    lines.append(f'<circle cx="{x_n}" cy="{oy}" r="4.5" fill="#302e28" stroke="#fffdf4" stroke-width="1.3"/>')

    # Angle θ arcs around N
    ang = math.atan2(h_card, x_n - x_card)
    r_arc = 30.0
    lx0, ly0 = x_n - r_arc * math.cos(ang), oy - r_arc * math.sin(ang)
    lx1, ly1 = x_n - r_arc * math.cos(ang), oy + r_arc * math.sin(ang)
    lines.append(f'<path d="M {lx0:.1f} {ly0:.1f} A {r_arc} {r_arc} 0 0 0 {lx1:.1f} {ly1:.1f}" fill="none" stroke="#a63426" stroke-width="1.5"/>')
    lines.append(f'<text x="{x_n-42:.1f}" y="{oy+4:.1f}" font-size="12.5" fill="#a63426" font-style="italic" font-weight="700" text-anchor="middle" {halo}>θ</text>')

    # Dimension brackets for D and f
    by = 212.0
    lines.append(f'<line x1="{x_card}" y1="{by}" x2="{x_n-2}" y2="{by}" stroke="#2d5a6b" stroke-width="1.2"/>')
    lines.append(f'<line x1="{x_card}" y1="{by-4}" x2="{x_card}" y2="{by+4}" stroke="#2d5a6b" stroke-width="1.2"/>')
    lines.append(f'<line x1="{x_n}" y1="{by-4}" x2="{x_n}" y2="{by+4}" stroke="#302e28" stroke-width="1.2"/>')
    lines.append(f'<line x1="{x_n+2}" y1="{by}" x2="{x_ret}" y2="{by}" stroke="#a63426" stroke-width="1.2"/>')
    lines.append(f'<line x1="{x_ret}" y1="{by-4}" x2="{x_ret}" y2="{by+4}" stroke="#a63426" stroke-width="1.2"/>')
    lines.append(f'<text x="{(x_card+x_n)/2:.1f}" y="{by+16:.1f}" font-size="11.2" fill="#2d5a6b" font-weight="600" text-anchor="middle">{t["dist_lbl"]}</text>')
    lines.append(f'<text x="{(x_n+x_ret)/2:.1f}" y="{by+16:.1f}" font-size="11.2" fill="#a63426" font-style="italic" font-weight="600" text-anchor="middle">f</text>')

    # Top labels & formulas
    lines.append(f'<text x="{x_card}" y="{oy-h_card-10}" font-size="11.2" fill="#2d5a6b" font-weight="600" text-anchor="middle">{t["card_lbl"]}</text>')
    lines.append(f'<text x="{x_n}" y="{oy-26}" font-size="10.8" fill="#302e28" font-weight="600" text-anchor="middle">{t["nodal"]}</text>')
    lines.append(f'<text x="{x_ret+2}" y="{oy-h_ret-28:.1f}" font-size="11.2" fill="#a63426" font-weight="600" text-anchor="middle">{t["retina"]}</text>')
    lines.append(f'<text x="188" y="60" font-size="12" fill="#302e28" font-weight="600" text-anchor="middle">{t["eq"]}</text>')
    lines.append(f'<text x="188" y="264" font-size="11.2" fill="#544b42" font-weight="600" text-anchor="middle">{t["vals"]}</text>')

    # === PANEL (b): f=12 mm vs f=17 mm EXACT PROPORTIONAL COMPARISON ===
    # Nodal point at x=416, y=154; scale 10.5 px/mm -> f=12 => x=542, f=17 => x=594.5
    nx, ny = 416.0, 154.0
    x12 = nx + 12.0 * 10.2   # 538.4
    x17 = nx + 17.0 * 10.2   # 589.4
    slope = 0.28  # schematic enlarged half-angle ~15.6 deg so both spans are unmistakable
    h12 = (x12 - nx) * slope  # 34.3
    h17 = (x17 - nx) * slope  # 48.6

    # Shaded angle wedge
    lines.append(
        f'<polygon points="{nx},{ny} {x17},{ny-h17:.1f} {x17},{ny+h17:.1f}" fill="#f4eedc" fill-opacity="0.55"/>'
    )
    lines.append(f'<line x1="{nx}" y1="{ny}" x2="{x17+14:.1f}" y2="{ny}" stroke="#cfc5b0" stroke-width="1.1" stroke-dasharray="3,3"/>')
    # Same rays for both eye models
    lines.append(f'<line x1="{nx}" y1="{ny}" x2="{x17+10:.1f}" y2="{ny-(x17+10-nx)*slope:.1f}" stroke="#302e28" stroke-width="1.6"/>')
    lines.append(f'<line x1="{nx}" y1="{ny}" x2="{x17+10:.1f}" y2="{ny+(x17+10-nx)*slope:.1f}" stroke="#302e28" stroke-width="1.6"/>')

    # Panum f=12 mm vertical span (teal)
    lines.append(f'<line x1="{x12:.1f}" y1="{ny-h12:.1f}" x2="{x12:.1f}" y2="{ny+h12:.1f}" stroke="#2d5a6b" stroke-width="3.6"/>')
    lines.append(f'<circle cx="{x12:.1f}" cy="{ny-h12:.1f}" r="3.2" fill="#2d5a6b"/>')
    lines.append(f'<circle cx="{x12:.1f}" cy="{ny+h12:.1f}" r="3.2" fill="#2d5a6b"/>')

    # Modern f=17 mm vertical span (crimson)
    lines.append(f'<line x1="{x17:.1f}" y1="{ny-h17:.1f}" x2="{x17:.1f}" y2="{ny+h17:.1f}" stroke="#a63426" stroke-width="3.6"/>')
    lines.append(f'<circle cx="{x17:.1f}" cy="{ny-h17:.1f}" r="3.2" fill="#a63426"/>')
    lines.append(f'<circle cx="{x17:.1f}" cy="{ny+h17:.1f}" r="3.2" fill="#a63426"/>')

    # Shared angle θ arc at N
    ang_b = math.atan(slope)
    rb = 44.0
    ax0, ay0 = nx + rb * math.cos(ang_b), ny - rb * math.sin(ang_b)
    ax1, ay1 = nx + rb * math.cos(ang_b), ny + rb * math.sin(ang_b)
    lines.append(f'<path d="M {ax0:.1f} {ay0:.1f} A {rb} {rb} 0 0 1 {ax1:.1f} {ay1:.1f}" fill="none" stroke="#8b6f5c" stroke-width="1.8"/>')
    lines.append(f'<text x="{nx+56:.1f}" y="{ny+5:.1f}" font-size="13" fill="#8b6f5c" font-style="italic" font-weight="700" text-anchor="middle" {halo}>θ</text>')

    lines.append(f'<circle cx="{nx}" cy="{ny}" r="4.5" fill="#302e28" stroke="#fffdf4" stroke-width="1.3"/>')
    lines.append(f'<text x="{nx+4}" y="{ny+22}" font-size="10.5" fill="#302e28" font-weight="600" text-anchor="middle">{t["b_nodal"]}</text>')

    # Top badge: θ invariant
    lines.append(f'<text x="552" y="60" font-size="12" fill="#8b6f5c" font-weight="700" text-anchor="middle">{t["theta_inv"]}</text>')

    # Panum callout (left-bottom under x12)
    lines.append(f'<text x="{x12-10:.1f}" y="226" font-size="11.2" fill="#2d5a6b" font-weight="700" text-anchor="middle">{t["p_lbl"]}</text>')
    lines.append(f'<text x="{x12-10:.1f}" y="242" font-size="10.8" fill="#2d5a6b" font-weight="600" text-anchor="middle">{t["p_val"]}</text>')
    lines.append(f'<text x="{x12-10:.1f}" y="258" font-size="10.2" fill="#544b42" text-anchor="middle">{t["p_num"]}</text>')

    # Modern callout (right side of x17)
    lines.append(f'<text x="656" y="138" font-size="11.2" fill="#a63426" font-weight="700" text-anchor="middle">{t["m_lbl"]}</text>')
    lines.append(f'<text x="656" y="155" font-size="10.8" fill="#a63426" font-weight="600" text-anchor="middle">{t["m_val"]}</text>')
    lines.append(f'<text x="656" y="172" font-size="10.2" fill="#544b42" text-anchor="middle">{t["m_num"]}</text>')

    lines.append("</svg>\n")
    return "\n".join(lines)
