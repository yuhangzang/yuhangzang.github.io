---
title: "Recalculating Lambert’s §747 Albedo Table: Edition Collation and the Row 8 Anomaly"
linkTitle: "Recalculating Lambert’s §747 Albedo Table"
description: "Edition collation of the 1760 Latin first edition and Anding’s 1892 German edition with a row-by-row recalculation of all eleven trials in Lambert’s Photometria §747, confirming that Anding’s LD = 68 in row 1 is a misprint and quantifying the -0.0858 anomaly in row 8."
weight: 110
book_number: "N001"
body_class: "ac-numbered-equations"
---

## 1. Lambert’s White-Paper Albedo Experiment and Two Table Puzzles {#problem}

[Albedo](https://en.wikipedia.org/wiki/Albedo) measures the fraction of incident light reflected by a diffuse surface and remains a core physical quantity in [photometry](https://en.wikipedia.org/wiki/Photometry_(optics)), planetary science, and computer graphics. In 1760, Johann Heinrich Lambert introduced the term in his Augsburg treatise *Photometria* [[1]](#ref-1) and designed Experiment XXVI (Part III, Chapter 2, §§732–751; Chinese translation in [Chapter 10](/zh/translations/lambert-photometria-1760/albedo/) [[4]](#ref-4)) to measure the albedo of ordinary white paper: he tabulated eleven trials in §747 and averaged them to \(0.4102\) in §748.

Collating early editions and substituting all eleven rows back into Lambert’s own formula uncovers two concrete puzzles that literal translation cannot resolve on its own. First, row 1 prints the direct candle distance as \(LD = 65\) Paris inches in the 1760 Latin first edition, whereas Ernst Anding’s 1892 German edition [[2]](#ref-2) prints \(LD = 68\). Second, ten of the eleven rows match Lambert’s formula to within \(0.0014\), while row 8 falls short by \(0.0858\). Below we trace the optical bench and audit both anomalies quantitatively.

## 2. Optical Bench and Approximate Albedo Formula {#apparatus}

Lacking an absolute luminous standard, Lambert used a single steady candle flame \(L\) in Experiment XXVI (§§732–746) to feed two optical paths simultaneously so that the unknown candle intensity cancels out ([Fig. 1](#fig-1)):

- **Imaged path**: a stack of test white paper sits at \(G\) at perpendicular distance \(LG\) from the flame; a convex lens at \(C\) with aperture radius \(AC = 0.93\) Paris inches and transmittance \(\kappa = \tfrac{5}{6}\) (measured earlier in Experiment XIX) focuses an image of paper \(G\) onto spot \(F\) of a matching comparison sheet at image distance \(CF\).
- **Direct path**: another spot \(D\) on the same comparison sheet is illuminated directly by candle \(L\) at distance \(LD\), separated from \(F\) by a light baffle.

{{< fig num="1" src="/imgs/translation/lambert/albedo-apparatus-en.svg" caption="Single-candle dual-path optical bench for Lambert’s Experiment XXVI (Photometria, §§732–747). Adjusting distances until lens image F matches directly lit spot D in visual brightness cancels the unknown absolute candle intensity." alt="Fig. 1. Optical schematic of Lambert's Experiment XXVI: candle L lights test white paper G imaged through convex lens C onto F, while directly lighting D on the same comparison sheet until F and D match." />}}

Distances are adjusted until image \(F\) and directly lit spot \(D\) match in visual brightness (all lengths in 18th-century Paris inches, about \(27.07\ \text{mm}\) each). Applying the [inverse-square law](https://en.wikipedia.org/wiki/Inverse-square_law) and dropping small-angle obliquity corrections gives the approximate albedo formula

$$A \approx \frac{LG^2 \cdot CF^2}{LD^2 \cdot AC^2 \cdot \kappa} = \frac{6}{5}\left(\frac{LG \cdot CF}{0.93\,LD}\right)^2.$$

Because the original table truncates \(CF\) to two decimal places and \(A\) to four, plugging the printed numbers into Eq. (1) naturally produces rounding residuals of order \(10^{-4}\) to \(10^{-3}\) even aside from logarithmic-table interpolation or small-angle terms.

## 3. Row-by-Row Recalculation, Row 1 Variant, and Row 8 Anomaly {#recalculation}

Evaluating Eq. (1) across all eleven rows on p. 340 (§747) of the 1760 Latin first edition (taking \(6\tfrac{1}{4} = 6.25\) in row 3; residual defined as recalculated minus printed value, rounded to four decimals) yields [Table 1](#tab-1), and [Fig. 2](#fig-2) plots the residuals alongside both anomalies.

{{< lambert-table >}}

{{< fig num="2" src="/imgs/translation/lambert/albedo-residuals-en.svg" caption="Residual analysis of all eleven rows in Lambert §747. (a) In the 1760 first edition, ten rows lie within ±0.0014 while row 8 drops to −0.0858 (roughly 60 times the largest normal residual); (b) replacing LD = 65 with Anding’s 1892 LD = 68 degrades row 1 to −0.0362, whereas testing LG = 9 on row 8 shrinks the discrepancy to +0.0022 yet still exceeds the normal rounding band." alt="Fig. 2. Two-panel chart: (a) bar chart of residuals for rows 1 through 11 highlighting row 8; (b) comparison of row 1 variant and row 8 conjecture." />}}

### Row 1 variant: LD = 65 or 68? {#row-1}

The 1760 Latin first edition gives \(LG = 5\), \(LD = 65\), \(CF = 7.04\), and \(A = 0.4080\); Anding’s 1892 German edition [[2]](#ref-2) (Heft 2, p. 32) prints \(LD = 68\). Evaluating Eq. (1) for both readings ([Fig. 2(b)](#fig-2), top):

- With \(LD = 65\) (1760): \(A_{\text{calc}} \approx 0.4069\), differing from \(0.4080\) by \(-0.0011\), squarely inside the \(\pm 0.0014\) band of the other nine normal rows.
- With \(LD = 68\) (1892): \(A_{\text{calc}} \approx 0.3718\), opening a gap of \(-0.0362\), more than twenty times the largest normal rounding error.

This confirms that the 1760 reading \(LD = 65\) is consistent with Lambert’s albedo column and that \(68\) in Anding (1892) is a typesetting error.

### Quantifying the row 8 discrepancy {#row-8}

In [Table 1](#tab-1), ten rows agree with Eq. (1) within \(0.0014\) (eight of them within \(\pm 0.0001\)), whereas row 8 (\(LG = 8\), \(LD = 110\), \(CF = 6.72\), \(A = 0.4172\)) recalculates to \(0.3314\), a shortfall of \(-0.0858\), roughly 60 times the largest normal residual ([Fig. 2(a)](#fig-2)).

First we test whether \(A = 0.4172\) itself was misprinted by checking the sum and mean Lambert reports in §748:

$$\sum_{i=1}^{11} A_i = 4.5126,\qquad \bar{A} = \frac{4.5126}{11} \approx 0.410236 \approx 0.4102.$$

Including \(0.4172\) reproduces Lambert’s sum and mean exactly, showing that \(0.4172\) is the value he averaged. Because any error made before summation would propagate identically into both the table and the total, internal consistency with §748 alone cannot pinpoint the faulty column.

Holding \(LD = 110\), \(CF = 6.72\), and \(A = 0.4172\) fixed and inverting Eq. (1) for \(LG\) gives

$$LG \approx \frac{LD \cdot AC}{CF}\sqrt{\frac{5}{6}A} = \frac{110 \times 0.93}{6.72}\sqrt{\frac{5}{6}\times 0.4172} \approx 8.976\ \text{Paris inches}.$$

Setting \(LG = 9\) Paris inches turns rows 7–9 into the tidy sequence \(8, 9, 10\) and brings the recalculated albedo to \(0.4194\), reducing the residual to \(+0.0022\) ([Fig. 2(b)](#fig-2), bottom). Even then, \(+0.0022\) still slightly exceeds the \(0.0014\) maximum among the other ten rows; alternatively, keeping \(LG = 8\) and solving for \(LD\) yields about \(98.0\) Paris inches. Both inversions assume the remaining three columns are exact, so printing \(8\) for \(9\) in \(LG\) is a plausible hypothesis without settling which column or calculation erred. Our [Chinese translation](/zh/translations/lambert-photometria-1760/albedo/#sec-747) retains the 1760 figures verbatim and records the inversion in a [translator’s note](/zh/translations/lambert-photometria-1760/albedo/#note-distance).

## 4. Related Work {#related-work}

- **Anding’s German edition [[2]](#ref-2)**: translated *Photometria* into *Ostwalds Klassiker* in 1892 and served for a century as the standard European reference for Lambert’s photometric experiments. **Our difference** is to collate Heft 2, p. 32 directly against the 1760 Latin first edition and verify numerically that Anding’s row-1 reading \(LD = 68\) is a misprint.
- **DiLaura’s English edition [[3]](#ref-3)**: published the authoritative modern English translation with extensive historical commentary in 2001, establishing the standard English reference on Lambert’s photometry and albedo. **Our difference** is a self-contained primary-scan collation and row-by-row numerical audit of §747, publishing all eleven recalculation residuals, the row-1 edition test, and the row-8 inversion bounds in tabular and visual form.

## 5. Conclusion {#conclusion}

Collating the 1760 Latin first edition against Anding’s 1892 German edition and recalculating all eleven rows of *Photometria* §747 confirms that Anding’s row-1 value \(LD = 68\) is a typesetting error and quantifies both the \(-0.0858\) row-8 anomaly and the limits of the \(LG = 9\) inversion hypothesis.

## 6. References {#references}

<ol class="ac-ref-list">
<li id="ref-1"><span class="ac-ref-num">[1]</span> J. H. Lambert, <em>Photometria, sive de mensura et gradibus luminis, colorum et umbrae</em>. Augustae Vindelicorum [Augsburg]: Sumptibus Viduae Eberhardi Klett, 1760, §§732–748, pp. 336–341 (§747 on <a href="https://archive.org/details/TO0E039861_TO0324_PNI-2733_000000/page/n359/mode/1up">p. 340 scan</a>).</li>
<li id="ref-2"><span class="ac-ref-num">[2]</span> J. H. Lambert, <em>Lamberts Photometrie</em>, Heft 2, E. Anding, Trans. (Ostwalds Klassiker der exakten Wissenschaften, Nr. 32). Leipzig: Wilhelm Engelmann, 1892, <a href="https://archive.org/details/lambertsphotome00lambgoog/page/n174/mode/1up">p. 32</a>.</li>
<li id="ref-3"><span class="ac-ref-num">[3]</span> D. L. DiLaura, <em>Photometry, or, On the Measure and Gradations of Light, Colors, and Shade</em>. New York: Illuminating Engineering Society of North America, 2001.</li>
<li id="ref-4"><span class="ac-ref-num">[4]</span> J. H. Lambert, “Chapter 10: How White Is White,” in <em>Photometria</em> (Chinese selected translation), Y. Zang, Trans., <a href="/zh/translations/lambert-photometria-1760/albedo/#sec-747">2026</a>.</li>
</ol>
