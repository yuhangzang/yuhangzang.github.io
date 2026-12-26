---
title: "Edition Collation and Row-by-Row Recalculation of Lambert’s White-Paper Albedo Table (Photometria, 1760, §747)"
linkTitle: "Lambert §747 Albedo Recalculation"
description: "Collating the 1760 Latin first edition of J. H. Lambert’s Photometria against E. Anding’s 1892 German edition and recalculating all eleven rows of Experiment XXVI (§§747–748), confirming that Anding’s LD = 68 in row 1 is a misprint and quantifying the -0.0858 anomaly in row 8."
weight: 110
book_number: "N001"
---

## Introduction

In 1760 Johann Heinrich Lambert (1728–1777) published *Photometria, sive de mensura et gradibus luminis, colorum et umbrae* in Augsburg, laying the mathematical foundations of classical photometry and introducing the term **albedo**. In Part III, Chapter 2 (§§732–751; Chinese translation in [Chapter 10](/zh/translations/lambert-photometria-1760/albedo/)), Lambert devised Experiment XXVI to measure the albedo of ordinary white paper, tabulating eleven independent trials in §747 and reporting a mean albedo of \(0.4102\) in §748.

Translating and numerically checking every row of §747 reveals two concrete puzzles: first, row 1 prints the direct candle distance as \(LD = 65\) Paris inches in the 1760 Latin first edition, but as \(LD = 68\) in Ernst Anding’s 1892 German edition; second, substituting the printed distances back into Lambert’s own formula reproduces ten of the eleven rows to within \(0.0014\), whereas row 8 deviates by \(-0.0858\). This note documents the edition collation and row-by-row recalculation.

## Related Work

Two modern-language editions dominate scholarship on *Photometria*:

1. **Ernst Anding’s German edition (1892)** in *Ostwalds Klassiker der exakten Wissenschaften* (Nos. 31–33), long the standard European reference—and the source of the row-1 variant \(LD = 68\) (Heft 2, p. 32).
2. **David L. DiLaura’s English translation and historical commentary (2001)**, published by the Illuminating Engineering Society of North America, the authoritative modern English edition of Lambert’s treatise.

Secondary accounts of optics generally cite Lambert’s albedo definition and final mean \(0.4102\) without verifying individual rows of the §747 table. Here we report a direct collation of scans of the 1760 Latin first edition and the 1892 Anding German edition together with a complete numerical recomputation of all eleven rows (note: we did not inspect the print footnotes of DiLaura 2001 for §747, so our findings rest directly on the 1760 and 1892 editions and independent recalculation).

## Apparatus and Approximate Formula

In Experiment XXVI (§§732–746), Lambert used a single steady candle flame \(L\) as sole light source so that its absolute luminous intensity cancels out:

- A stack of test white paper sits at \(G\) at perpendicular distance \(LG\) from the flame;
- A convex lens at \(C\) with aperture radius \(AC = 0.93\) Paris inches and transmittance \(\kappa = \tfrac{5}{6}\) (measured earlier in Experiment XIX) focuses an image of paper \(G\) onto a matching sheet at \(F\) at image distance \(CF\);
- Another spot \(D\) on the same sheet is illuminated directly by candle \(L\) at distance \(LD\).

Adjusting distances until the focused image \(F\) matches the directly lit region \(D\) in visual brightness (all lengths in **Paris inches**, ~\(27.07\ \text{mm}\)), and neglecting small-angle obliquity corrections, yields the approximate albedo formula:

$$A \approx \frac{LG^2 \cdot CF^2}{LD^2 \cdot AC^2 \cdot \kappa} = \frac{6}{5}\left(\frac{LG \cdot CF}{0.93\,LD}\right)^2.$$

Because the original table rounds \(CF\) to two decimal places and \(A\) to four, substituting the truncated printed figures naturally introduces rounding differences of order \(10^{-4}\) to \(10^{-3}\) even aside from logarithmic-table interpolation or small-angle terms.

## Row-by-Row Recalculation and Collation

Evaluating the formula across all eleven rows printed on p. 340 (§747) of the 1760 Latin first edition (taking \(6\tfrac{1}{4} = 6.25\) in row 3; differences defined as recalculated minus printed value, rounded to four decimals) yields Table 1:

{{< lambert-table >}}

### Row 1 variant: LD = 65 or 68?

The 1760 Latin first edition reads \(LG = 5\), \(LD = 65\), \(CF = 7.04\), \(A = 0.4080\); Anding’s 1892 German edition (Heft 2, p. 32) prints \(LD = 68\). Testing both values:

- With \(LD = 65\) (1760): \(A_{\text{calc}} \approx 0.4069\), differing from \(0.4080\) by only \(-0.0011\)—entirely consistent with the other nine normal rows (absolute residuals at most \(0.0014\)).
- With \(LD = 68\) (1892): \(A_{\text{calc}} \approx 0.3718\), differing by \(-0.0362\), far outside normal rounding error.

Thus the 1760 reading \(LD = 65\) matches Lambert’s albedo column, confirming that \(68\) in Anding (1892) is a typesetting error.

### Quantifying the row 8 discrepancy

While ten rows agree within \(0.0014\), row 8 (\(LG = 8\), \(LD = 110\), \(CF = 6.72\), \(A = 0.4172\)) recalculates to \(0.3314\)—a discrepancy of \(-0.0858\), about 60 times the largest of those residuals.

First, could \(A = 0.4172\) itself be a misprint? Summing all eleven printed values and checking §748’s reported total and mean:

$$\sum_{i=1}^{11} A_i = 4.5126,\qquad \bar{A} = \frac{4.5126}{11} \approx 0.410236 \approx 0.4102.$$

Both sum and mean match Lambert’s text to the last digit, proving that \(0.4172\) is genuinely the figure Lambert summed and averaged. Any transcription or typesetting error therefore lies in the left-hand distance columns (\(LG\) or \(LD\)).

Holding \(LD = 110\), \(CF = 6.72\), and \(A = 0.4172\) fixed and solving for \(LG\) gives:

$$LG \approx \frac{LD \cdot AC}{CF}\sqrt{\frac{5}{6}A} = \frac{110 \times 0.93}{6.72}\sqrt{\frac{5}{6}\times 0.4172} \approx 8.976\ \text{Paris inches}.$$

This sits remarkably close to the integer \(9\) (which yields \(A \approx 0.4194\), residual \(+0.0022\)) and fits the ascending sequence of \(LG\) across rows 7–9 (\(8,\,[9?],\,10\)). Still, one equation cannot uniquely identify the corrupted column: holding \(LG = 8\) fixed and solving for \(LD\) yields \(LD \approx 98.0\) (vs. printed \(110\)). Thus \(LG = 9\) is plausible in both sequence and numeral shape, yet remains a conjecture without original manuscript notes.

## Conclusion

Collation of the 1760 Latin and 1892 German editions together with full recalculation of §747 yields two clear conclusions: (1) row 1 follows the 1760 first edition (\(LD = 65\)), rejecting Anding’s 1892 misprint (\(68\)); (2) row 8’s albedo \(0.4172\) is confirmed by §748’s exact sum \(4.5126\), locating the \(-0.0858\) inconsistency in the distance columns (most plausibly \(LG = 9\) printed as \(8\)). Our [Chinese translation](/zh/translations/lambert-photometria-1760/albedo/#sec-747) reproduces the 1760 values verbatim without silent emendation and records the recalculation in the [translator’s note](/zh/translations/lambert-photometria-1760/albedo/#note-distance).

## References

1. Lambert, J. H. (1760). *Photometria, sive de mensura et gradibus luminis, colorum et umbrae*. Augustae Vindelicorum [Augsburg]: Sumptibus Viduae Eberhardi Klett, §§732–748, pp. 336–341 (§747 on [p. 340 scan](https://archive.org/details/TO0E039861_TO0324_PNI-2733_000000/page/n359/mode/1up)).
2. Lambert, J. H. (1892). *Lamberts Photometrie*, Heft 2 (E. Anding, Trans., Ostwalds Klassiker Nr. 32). Leipzig: Wilhelm Engelmann, [p. 32](https://archive.org/details/lambertsphotome00lambgoog/page/n174/mode/1up).
3. DiLaura, D. L. (2001). *Photometry, or, On the Measure and Gradations of Light, Colors, and Shade* (Translation and historical notes of J. H. Lambert’s *Photometria*). New York: Illuminating Engineering Society of North America.
4. Lambert, J. H. (2026). Chapter 10: How White Is White, in [*Photometria* (Chinese selected translation)](/zh/translations/lambert-photometria-1760/albedo/#sec-747) (Y. Zang, Trans.).
