---
title: "Panum’s Binocular Fusion Thresholds: Apparatus, Punctuation, and Retinal Scale"
linkTitle: "Panum’s Binocular Fusion Thresholds"
description: "Textual collation of pp. 54–55 of Panum’s 1858 Kiel first edition separating lenticular-stereoscope and 460 mm black-tube records, fixing the German sentence boundary at 4 mm, comparing 12 mm and 17 mm reduced-eye scales, and documenting an internal cone-count discrepancy."
weight: 100
book_number: "N002"
body_class: "ac-numbered-equations"
---

## 1. Panum’s Fusional Area and Two Compact Pages {#problem}

Human [binocular vision](https://en.wikipedia.org/wiki/Binocular_vision) perceives three-dimensional depth by fusing two slightly offset planar views into a single percept; only when horizontal [binocular disparity](https://en.wikipedia.org/wiki/Binocular_disparity) exceeds a finite limit does the fused image split into [diplopia](https://en.wikipedia.org/wiki/Diplopia) (double vision). In 1858, the Danish physiologist Peter Ludvig Panum published *Physiological Investigations on Seeing with Two Eyes* [[1]](#ref-1) in Kiel, showing experimentally that single vision does not require images to fall on strictly identical geometric points. Around each point on one [retina](https://en.wikipedia.org/wiki/Retina) lies a finite “corresponding sensory circle,” known in modern [stereopsis](https://en.wikipedia.org/wiki/Stereopsis) research as **Panum’s fusional area**.

Pages 54–55 of Part II, Chapter 2 (translated in [Chapter 3, *The Fourth Millimetre*](/translations/panum-binocular-vision-1858/fusion-threshold/) [[5]](#ref-5)) pack a surprising amount of experimental detail into two pages: Panum switches between two optical instruments (a lenticular stereoscope and a pair of lensless black tubes), records two observers (himself and Professor Gustav Karsten), and converts card dimensions in millimetres into retinal spans and [cone](https://en.wikipedia.org/wiki/Cone_cell) widths. Collating those two pages directly against the 1858 Kiel first edition and recalculating the geometry clarifies three boundaries easily blurred in translation or secondary summaries: the exact German clause boundary at 4 mm, the separation of the two apparatus records, and how changing the reduced-eye focal distance alters retinal line length without altering visual angle.

{{< fig num="1" src="/imgs/translation/panum/fusion-apparatus-en.svg" caption="Overview of Panum’s (1858) binocular fusion threshold trials on pp. 54–55. (a) Vertical-line card spacing difference Δd = |dL − dR|, distinguishing diplopia-free single vision (measured here) from stereoscopic depth that persists alongside a faint ghost line; (b) comparison of the lenticular stereoscope and 460 mm lensless black tubes." alt="Fig. 1. Two-panel schematic: (a) vertical-line stimulus spacing difference and clean single vision vs. faint ghosting; (b) lenticular stereoscope compared with the 460 mm lensless black tubes." />}}

## 2. Lenticular Stereoscope Trials and German Punctuation {#stereoscope}

Panum’s stimulus consists of two pairs of parallel vertical lines ([Fig. 1(a)](#fig-1)): the left eye views two lines separated by \(d_L\), and the right eye views two lines separated by \(d_R\), giving a card spacing difference

$$\Delta d = |d_L - d_R|.$$

Before reporting his readings, Panum draws two sharp distinctions. First, the figures \(1\) to \(4\ \text{mm}\) are measured directly on the printed card, so converting them to retinal disparities or visual angles requires the viewing distance and optical magnification. Second, **stereoscopic depth** and **diplopia-free single vision** are separate phenomena: even when double images are unmistakable, the right line still stands clearly in front of the left. Pages 54–55 specifically determine the upper limit of clean single vision with no lingering faint ghost line.

On p. 54, Panum first records observations made through an ordinary lenticular [stereoscope](https://en.wikipedia.org/wiki/Stereoscope) ([Table 1](#tab-1)) at \(\Delta d = 1, 2, 3, 4\ \text{mm}\), adding that Professor Karsten could still fuse cleanly at \(3\ \text{mm}\). The local physics institute is mentioned only in the [preceding spark-illumination experiment](https://upload.wikimedia.org/wikipedia/commons/e/ef/Physiologische_Untersuchungen_%C3%BCber_das_Sehen_mit_zwei_Augen_%28IA_physiologischeun00panu%29.pdf#page=69); this threshold section specifies neither the location of the trial nor the stereoscope’s model or focal length.

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">Table 1</span> Lenticular stereoscope observations reported on p. 54 of Panum (1858).</p>

| Card spacing difference \(\Delta d\) | Lenticular stereoscope observation (1858, p. 54) |
|---:|:---|
| \(1\ \text{mm}\) | Fuses effortlessly, never failing |
| \(2\ \text{mm}\) | Still fuses completely without doubling |
| \(3\ \text{mm}\) | Panum always sees double images; Prof. Karsten still fuses cleanly |
| \(4\ \text{mm}\) | Double images are unmistakably present (German: *entschieden*) |
| \(> 4\ \text{mm}\) | None of the observers questioned by Panum could fuse without double images |

The German punctuation at \(4\ \text{mm}\) matters. On p. 54, Panum ends the \(4\ \text{mm}\) sentence immediately after writing that double images appear decisively (*entschieden*), starts a new sentence with *Bei einer grösseren Differenz* (“At a larger difference”), and only then states that none of the people he asked could fuse without diplopia. That universal negative therefore applies under two explicit bounds: disparities **strictly greater than \(4\ \text{mm}\)**, and **the observers Panum actually questioned**. Folding the second sentence back into the \(4\ \text{mm}\) row overstates his empirical report.

## 3. Black-Tube Geometry, Retinal Scale, and Internal Discrepancy {#tubes}

Because a lenticular stereoscope magnifies the card by an unspecified factor, Panum repeated the test on pp. 54–55 using two lensless blackened tubes ([Fig. 1(b)](#fig-1)) whose geometry he specifies explicitly:

- Tube length: \(390\ \text{mm}\);
- Card placed about \(35\ \text{mm}\) beyond the far end and the eye’s optical nodal point about \(35\ \text{mm}\) behind the near end, giving total card-to-nodal-point distance \(D = 390 + 35 + 35 = 460\ \text{mm}\);
- Reduced-eye distance from nodal point to retina taken as \(f = 12\ \text{mm}\).

Rays passing through the optical nodal point form a pair of similar triangles between the card and the retina ([Fig. 2(a)](#fig-2)), yielding the horizontal retinal disparity \(\Delta r\) and visual angle \(\theta\):

$$\Delta r = \Delta d \cdot \frac{f}{D} = \Delta d \cdot \frac{12}{460},\qquad \theta = \arctan\!\left(\frac{\Delta d}{D}\right) \approx \frac{\Delta d}{460}\ \text{rad}.$$

{{< fig num="2" src="/imgs/translation/panum/retinal-scale-en.svg" caption="Retinal-scale conversion for the 460 mm black tubes. (a) Card spacing Δd projects onto retinal span Δr by similar triangles through nodal point N; (b) overlaying Panum’s f = 12 mm and the modern Gullstrand f = 17 mm reduced eye shows that linear retinal span grows by about 42% while the physiological visual angle θ stays strictly unchanged." alt="Fig. 2. Two-panel diagram: (a) similar triangles in the 460 mm black tubes; (b) comparison of f = 12 mm and f = 17 mm eye models showing invariant visual angle." />}}

[Table 2](#tab-2) collects Panum’s tube observations alongside the values recomputed from Eq. (2) (retinal disparity \(\Delta r\) uses Panum’s \(f = 12\ \text{mm}\); visual angle \(\theta\) is independent of \(f\) and rounded to the nearest arcminute):

<p id="tab-2" class="ac-table-caption"><span class="td-fig-label">Table 2</span> Lensless black-tube observations and recalculated retinal scales (Panum, 1858, pp. 54–55).</p>

| Card \(\Delta d\) | Retina \(\Delta r\) (\(f=12\ \text{mm}\)) | Angle \(\theta\) | Panum’s tube observation |
|---:|---:|---:|:---|
| \(2\ \text{mm}\) | \(0.052\ \text{mm}\) | ~\(15'\) | Fuses cleanly; ghost disappears |
| \(3\ \text{mm}\) | \(0.078\ \text{mm}\) | ~\(22'\) | Barely fuses for an instant before ghost returns |
| \(4\ \text{mm}\) | \(0.104\ \text{mm}\) | ~\(30'\) | Ghost remains continuously visible |

Checking this conversion against the surrounding text clarifies three points:

1. **The two apparatus records stay separate**: the black-tube passage reports only Panum’s own readings, with no tube trials from Professor Karsten. Even for Panum himself, \(\Delta d = 3\ \text{mm}\) differs between the two instruments (“always sees double” in the magnifying stereoscope vs. “fleeting single fusion” in the 460 mm tubes).
2. **Changing the eye model leaves visual angle invariant**: modern reduced eyes (such as [Gullstrand’s](https://en.wikipedia.org/wiki/Allvar_Gullstrand) schematic eye) take \(f \approx 17\ \text{mm}\), increasing linear retinal spans by about 42% (roughly \(0.074\ \text{mm}\) and \(0.111\ \text{mm}\) at \(2\ \text{mm}\) and \(3\ \text{mm}\)). Yet as [Fig. 2(b)](#fig-2) illustrates, the visual angle \(\theta\) depends solely on \(\Delta d / D\) and not on \(f\); roughly \(15'\)–\(22'\) near the [fovea](https://en.wikipedia.org/wiki/Fovea_centralis) aligns well with later psychophysical measurements.
3. **Internal cone-count discrepancy**: p. 55 converts the fusional span to “15 to 20 cones,” whereas the monograph’s own Résumé (p. 94, translated in [Chapter 8](/translations/panum-binocular-vision-1858/innate-vision/)) states “10 to 20 cones.” Because both figures appear in the 1858 first edition, a faithful translation retains each verbatim and cross-references them in notes.

## 4. Related Work {#related-work}

- **Hübscher’s English translation [[2]](#ref-2)**: produced the 1940 Dartmouth Eye Institute translation of Panum’s monograph, making his experiments widely accessible in English vision science. **Our difference** is to collate the 1858 Kiel German first edition directly on pp. 54–55, pinning down the exact period after *entschieden*, the *Bei einer grösseren Differenz* boundary, and the internal cone-count discrepancy between text and summary.
- **Howard and Rogers [[3]](#ref-3)**: synthesized the modern psychophysics and history of Panum’s fusional area and binocular stereopsis, establishing Panum’s place in contemporary depth-perception theory. **Our difference** is a page-level audit of pp. 54–55 separating the lenticular stereoscope and 460 mm black-tube data while quantifying how \(f = 12\ \text{mm}\) vs. \(f \approx 17\ \text{mm}\) affects retinal distance without changing visual angle.
- **Wade [[4]](#ref-4)**: traced Panum’s historical relation to Wheatstone, Brewster, and Helmholtz in the history of stereoscopy and binocular rivalry. **Our difference** is editorial and quantitative, providing verifiable primary-edition grounds for the wording, figures, and notes in our bilingual edition of [*The Fourth Millimetre*](/translations/panum-binocular-vision-1858/fusion-threshold/#limit).

## 5. Conclusion {#conclusion}

Collating pp. 54–55 of the 1858 Kiel first edition separates Panum’s lenticular-stereoscope and 460 mm black-tube records, fixes the German sentence boundary at \(4\ \text{mm}\), verifies that updating \(f = 12\ \text{mm}\) to the modern \(17\ \text{mm}\) eye changes linear retinal span without shifting visual angle, and documents the monograph’s internal cone-count discrepancy (15–20 vs. 10–20).

## 6. References {#references}

<ol class="ac-ref-list">
<li id="ref-1"><span class="ac-ref-num">[1]</span> P. L. Panum, <em>Physiologische Untersuchungen über das Sehen mit zwei Augen</em>. Kiel: Schwers’sche Buchhandlung, 1858, Zweiter Theil, Cap. II, <a href="https://archive.org/details/physiologischeun00panu/page/54/mode/2up">pp. 54–55</a> (also checked against a <a href="https://archive.org/details/physiologischeu00panugoog">second 1858 scan</a>).</li>
<li id="ref-2"><span class="ac-ref-num">[2]</span> P. L. Panum, <em>Physiological Investigations Concerning Vision with Two Eyes</em>, C. Hübscher, Trans. Hanover, NH: Dartmouth Eye Institute, 1940.</li>
<li id="ref-3"><span class="ac-ref-num">[3]</span> I. P. Howard and B. J. Rogers, <em>Binocular Vision and Stereopsis</em>. Oxford: Oxford University Press, 1995 (expanded in <em>Perceiving in Depth</em>, 2012).</li>
<li id="ref-4"><span class="ac-ref-num">[4]</span> N. J. Wade, <em>A Natural History of Vision</em>. Cambridge, MA: MIT Press, 1998.</li>
<li id="ref-5"><span class="ac-ref-num">[5]</span> P. L. Panum, “Chapter 3: The Fourth Millimetre,” in <em>Physiological Investigations on Seeing with Two Eyes</em>, Y. Zang, Trans., <a href="/translations/panum-binocular-vision-1858/fusion-threshold/#limit">2026</a>.</li>
</ol>
