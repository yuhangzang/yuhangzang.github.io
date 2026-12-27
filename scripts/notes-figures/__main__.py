"""Export all Textual Notes bilingual SVGs with strict XML validation."""

from __future__ import annotations

import pathlib
import xml.etree.ElementTree as ET

import lambert_apparatus
import lambert_residuals
import panum_apparatus
import panum_retinal_scale

ROOT = pathlib.Path(__file__).resolve().parents[2]

FIGURES = [
    ("panum/fusion-apparatus", panum_apparatus.render),
    ("panum/retinal-scale", panum_retinal_scale.render),
    ("lambert/albedo-apparatus", lambert_apparatus.render),
    ("lambert/albedo-residuals", lambert_residuals.render),
]


def main() -> None:
    out_base = ROOT / "static" / "imgs" / "translation"
    for rel, renderer in FIGURES:
        for lang, suffix in (("zh", ".svg"), ("en", "-en.svg")):
            svg = renderer(lang)
            ET.fromstring(svg)
            dst = out_base / f"{rel}{suffix}"
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_text(svg, encoding="utf-8")
            print(f"wrote {dst}")


if __name__ == "__main__":
    main()
