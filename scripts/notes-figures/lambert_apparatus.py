"""Lambert (1760) Figure 1: Experiment XXVI dual-path photometry optical bench schematic."""

from __future__ import annotations

LABELS = {
    "zh": {
        "aria": "朗伯《光度学》实验二十六双光路示意图：同一支蜡烛 L 一路照亮待测白纸 G 并经孔径半径 AC=0.93 寸、透光率 5/6 的凸透镜 C 成像于 F，另一路直照同一白纸的 D 处，目视调至 F 与 D 等亮",
        "title": "朗伯实验二十六（§§732–747）：单烛双光路反照率测定装置",
        "candle": "同一支蜡烛 L",
        "paper_g": "待测白纸 G",
        "lens_t": "凸透镜 C",
        "lens_s": "孔径 AC = 0.93 寸，透光率 κ = 5/6",
        "screen": "比亮白纸屏",
        "spot_f": "透镜所成像 F",
        "spot_d": "蜡烛直照处 D",
        "baffle": "遮光隔板",
        "match": "目视等亮：F = D",
        "eq": "消去蜡烛光强后得：  A ≈ (LG² · CF²) / (LD² · AC² · κ) = (6/5) · (LG · CF / (0.93 · LD))²",
        "note": "所有距离以 18 世纪巴黎寸计量（1 巴黎寸 ≈ 27.07 mm）",
    },
    "en": {
        "aria": "Optical schematic of Lambert's Experiment XXVI (Photometria, 1760): one candle L illuminates test white paper G, imaged by convex lens C (aperture AC = 0.93 Paris inches, transmittance 5/6) onto F, while also directly lighting D on the same comparison sheet until F and D match in brightness",
        "title": "Lambert’s Experiment XXVI (§§732–747): single-candle dual-path albedo bench",
        "candle": "Single candle L",
        "paper_g": "Test white paper G",
        "lens_t": "Convex lens C",
        "lens_s": "radius AC = 0.93 in., κ = 5/6",
        "screen": "Comparison sheet",
        "spot_f": "Lens image F",
        "spot_d": "Directly lit spot D",
        "baffle": "light baffle",
        "match": "Visual match: F = D",
        "eq": "Candle intensity cancels:  A ≈ (LG² · CF²) / (LD² · AC² · κ) = (6/5) · (LG · CF / (0.93 · LD))²",
        "note": "All lengths in 18th-century Paris inches (1 Paris inch ≈ 27.07 mm)",
    },
}


def render(lang: str = "zh") -> str:
    if lang not in LABELS:
        raise ValueError(f"unsupported lang: {lang!r}")
    t = LABELS[lang]

    w, h = 740, 316
    halo = 'paint-order="stroke" stroke="#fffdf4" stroke-width="3.2"'

    # Coordinates:
    # Candle L at (124, 176)
    # Test paper G at (124, 82) -> perpendicular distance LG straight up!
    # Convex lens C at (350, 96)
    # Comparison screen at x=578, y=64..216 -> image spot F at (578, 108), direct spot D at (578, 176)
    lx, ly = 124.0, 176.0
    gx, gy = 124.0, 82.0
    cx, cy = 350.0, 96.0
    sx = 576.0
    fy, dy = 108.0, 176.0

    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{t["aria"]}" '
        'font-family="Georgia,Songti SC,STSong,Noto Serif CJK SC,serif" '
        'stroke-linejoin="round" stroke-linecap="round">',
        f'<rect x="0" y="0" width="{w}" height="{h}" fill="#fbf8ef"/>',
        f'<text x="370" y="24" font-size="14.5" fill="#302e28" font-weight="600" text-anchor="middle">{t["title"]}</text>',
        '<rect x="20" y="38" width="700" height="240" rx="4" fill="#fffdf4" stroke="#cfc5b0" stroke-width="1.3"/>',
        f'<text x="370" y="300" font-size="12.5" fill="#544b42" text-anchor="middle">{t["note"]}</text>',
    ]

    # === UPPER OPTICAL PATH: L -> G -> Lens C -> F ===
    # Light cone from G to Lens C and Lens C to F
    lines.append(
        f'<polygon points="{gx+8},{gy} {cx},{cy-24} {cx},{cy+24}" fill="#e6f0ef" fill-opacity="0.45"/>'
    )
    lines.append(
        f'<polygon points="{cx},{cy-24} {cx},{cy+24} {sx-4},{fy}" fill="#e6f0ef" fill-opacity="0.55"/>'
    )
    # Illumination ray L -> G (vertical distance LG)
    lines.append(f'<line x1="{lx}" y1="{ly-18}" x2="{gx}" y2="{gy+8}" stroke="#c27a2c" stroke-width="2.0" stroke-dasharray="5,3"/>')
    lines.append(f'<text x="{lx-14}" y="{(ly+gy)/2:.1f}" font-size="13" fill="#b36a1e" font-style="italic" font-weight="700" text-anchor="end">LG</text>')

    # Rays G -> C -> F
    lines.append(f'<line x1="{gx+8}" y1="{gy}" x2="{cx}" y2="{cy-24}" stroke="#2d5a6b" stroke-width="1.35"/>')
    lines.append(f'<line x1="{gx+8}" y1="{gy}" x2="{cx}" y2="{cy+24}" stroke="#2d5a6b" stroke-width="1.35"/>')
    lines.append(f'<line x1="{cx}" y1="{cy-24}" x2="{sx-4}" y2="{fy}" stroke="#2d5a6b" stroke-width="1.45"/>')
    lines.append(f'<line x1="{cx}" y1="{cy+24}" x2="{sx-4}" y2="{fy}" stroke="#2d5a6b" stroke-width="1.45"/>')
    # Principal axis C -> F (labeled CF)
    lines.append(f'<line x1="{cx}" y1="{cy}" x2="{sx-4}" y2="{fy}" stroke="#2d5a6b" stroke-width="1.2" stroke-dasharray="4,3"/>')
    lines.append(f'<text x="{(cx+sx)/2:.1f}" y="{(cy+fy)/2 - 18:.1f}" font-size="13" fill="#2d5a6b" font-style="italic" font-weight="700" text-anchor="middle" {halo}>CF</text>')

    # === LOWER DIRECT PATH: L -> D ===
    lines.append(f'<line x1="{lx+12}" y1="{ly}" x2="{sx-4}" y2="{dy}" stroke="#a63426" stroke-width="2.1" stroke-dasharray="6,3.5"/>')
    lines.append(f'<text x="{(lx+sx)/2:.1f}" y="{dy+19:.1f}" font-size="13" fill="#a63426" font-style="italic" font-weight="700" text-anchor="middle" {halo}>LD</text>')

    # Light baffle separating upper lens beam from direct beam near screen
    lines.append(f'<line x1="496" y1="142" x2="{sx-8}" y2="142" stroke="#544b42" stroke-width="2.6"/>')
    lines.append(f'<text x="530" y="156" font-size="10.2" fill="#7a6352" text-anchor="middle">{t["baffle"]}</text>')

    # === COMPONENTS ===
    # Test white paper G (angled slightly to catch candle & face lens)
    lines.append(f'<rect x="{gx-22}" y="{gy-6}" width="44" height="10" rx="1.5" fill="#fffdf4" stroke="#302e28" stroke-width="1.8" transform="rotate(-12 {gx} {gy})"/>')
    lines.append(f'<circle cx="{gx}" cy="{gy}" r="3.6" fill="#2d5a6b"/>')
    lines.append(f'<text x="{gx}" y="{gy-16}" font-size="12" fill="#302e28" font-weight="700" text-anchor="middle">{t["paper_g"]}</text>')

    # Candle L (body + flame)
    lines.append(f'<rect x="{lx-5}" y="{ly+4}" width="10" height="24" rx="1.5" fill="#e8ddc5" stroke="#8b6f5c" stroke-width="1.3"/>')
    lines.append(f'<path d="M {lx} {ly-14} C {lx+7} {ly-4} {lx+6} {ly+4} {lx} {ly+4} C {lx-6} {ly+4} {lx-7} {ly-4} {lx} {ly-14} Z" fill="#e09432" stroke="#a63426" stroke-width="1.2"/>')
    lines.append(f'<circle cx="{lx}" cy="{ly-2}" r="2.4" fill="#fff5cc"/>')
    lines.append(f'<text x="{lx}" y="{ly+44}" font-size="12" fill="#302e28" font-weight="700" text-anchor="middle">{t["candle"]}</text>')

    # Convex lens C
    lines.append(
        f'<path d="M {cx} {cy-28} Q {cx+11} {cy} {cx} {cy+28} Q {cx-11} {cy} {cx} {cy-28} Z" '
        'fill="#d5e5e8" fill-opacity="0.8" stroke="#2d5a6b" stroke-width="1.9"/>'
    )
    # Aperture radius AC marker
    lines.append(f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy-26}" stroke="#a63426" stroke-width="1.5"/>')
    lines.append(f'<text x="{cx}" y="{cy-35}" font-size="12" fill="#2d5a6b" font-weight="700" text-anchor="middle">{t["lens_t"]}</text>')
    lines.append(f'<text x="{cx}" y="{cy+44}" font-size="10.8" fill="#544b42" text-anchor="middle" {halo}>{t["lens_s"]}</text>')

    # Comparison white paper screen (vertical)
    lines.append(f'<rect x="{sx-3}" y="72" width="7" height="132" rx="1.5" fill="#fffdf4" stroke="#302e28" stroke-width="1.8"/>')
    lines.append(f'<text x="{sx}" y="62" font-size="12" fill="#302e28" font-weight="700" text-anchor="middle">{t["screen"]}</text>')
    # Spots F and D on screen
    lines.append(f'<circle cx="{sx}" cy="{fy}" r="5.0" fill="#2d5a6b" stroke="#fffdf4" stroke-width="1.4"/>')
    lines.append(f'<circle cx="{sx}" cy="{dy}" r="5.0" fill="#a63426" stroke="#fffdf4" stroke-width="1.4"/>')
    lines.append(f'<text x="{sx+14}" y="{fy+4}" font-size="11.5" fill="#2d5a6b" font-weight="700" text-anchor="start">{t["spot_f"]}</text>')
    lines.append(f'<text x="{sx+14}" y="{dy+4}" font-size="11.5" fill="#a63426" font-weight="700" text-anchor="start">{t["spot_d"]}</text>')

    # Visual-match bracket connecting F and D on the right
    lines.append(f'<path d="M {sx+12} {fy+15} C {sx+22} {fy+24} {sx+22} {dy-24} {sx+12} {dy-15}" fill="none" stroke="#8b6f5c" stroke-width="1.5"/>')
    lines.append(f'<text x="{sx+24}" y="{(fy+dy)/2 + 4:.1f}" font-size="11.2" fill="#8b6f5c" font-weight="700" text-anchor="start">{t["match"]}</text>')

    # Bottom formula band inside card
    lines.append('<rect x="40" y="236" width="660" height="30" rx="4" fill="#f4eedc" fill-opacity="0.75" stroke="#d9ceb4" stroke-width="1.1"/>')
    lines.append(f'<text x="370" y="255" font-size="11.8" fill="#302e28" font-weight="600" text-anchor="middle">{t["eq"]}</text>')

    lines.append("</svg>\n")
    return "\n".join(lines)
