---
title: "Apparatus Boundaries, German Punctuation, and Retinal-Scale Conversion in Panum’s Binocular Fusion Thresholds (1858)"
linkTitle: "Panum’s Fusion Thresholds (1858)"
description: "A close textual collation of pages 54–55 of Peter Ludvig Panum’s 1858 Kiel first edition separating the lenticular stereoscope and lensless black-tube trials, establishing the exact German syntactic boundary at 4 mm, recalculating his 12 mm reduced-eye retinal disparities against modern models, and documenting an internal cone-count discrepancy between the text and summary."
weight: 100
book_number: "N002"
---

## Introduction

In 1858 the Danish physiologist Peter Ludvig Panum (1820–1885) published *Physiologische Untersuchungen über das Sehen mit zwei Augen* in Kiel, challenging the classical claim that only stimuli falling on strictly identical retinal points can fuse into a single image. Through simple geometric experiments he proposed that every point on one retina corresponds to a finite “corresponding sensory circle” (*correspondirender Empfindungskreis*) on the other—now universally called **Panum’s fusional area**.

Pages 54–55 of Part II, Chapter 2 (translated in [Chapter 3, *The Fourth Millimetre*](/translations/panum-binocular-vision-1858/fusion-threshold/)) are remarkably compact, yet within two pages Panum switches between two optical instruments (an ordinary lenticular stereoscope and a pair of lensless blackened tubes), records two different observers (himself and Professor Gustav Karsten), and converts paper distances into retinal spans and cone counts. This note collates those two pages directly against the 1858 Kiel first edition to separate apparatus records, sentence boundaries, and reduced-eye conversions that are easily conflated in translation or secondary summaries.

## Related Work

Panum’s 1858 monograph was translated into English by C. Hübscher (1940) for the Dartmouth Eye Institute (*Physiological Investigations Concerning Vision with Two Eyes*). In the modern history of vision science, **Ian P. Howard and Brian J. Rogers** (1995, 2012) provide comprehensive accounts of Panum’s fusional area and nineteenth-century binocular depth experiments, while **Nicholas J. Wade** (1998 and historical articles in *Perception* and *i-Perception*) contextualizes Panum alongside Wheatstone, Brewster, and Helmholtz.

Prior scholarship primarily addresses the conceptual emergence of fusional areas and binocular rivalry rather than line-by-line textual auditing of pp. 54–55. This note focuses on three page-level details needed for faithful translation and quantitative verification: (1) the exact German clause boundary at 4 mm, (2) the separation of lenticular-stereoscope and black-tube observations, and (3) the sensitivity of Panum’s retinal conversion to his 12 mm reduced-eye assumption alongside an internal cone-count discrepancy within the 1858 volume itself.

## Apparatus Boundaries and German Punctuation

Panum’s stimulus consists of two pairs of parallel vertical lines: the left eye views two lines separated by \(d_L\) and the right eye views two lines separated by \(d_R\), with paper spacing difference

$$\Delta d = |d_L - d_R|.$$

Two distinctions in the original text must be kept sharp. First, the values \(1\)–\(4\ \text{mm}\) are linear differences measured directly on the printed card, not retinal disparities; converting them requires specifying viewing distance and optical magnification. Second, Panum explicitly separates **stereoscopic depth** from **diplopia-free single vision**: even when wide disparities yield obvious double images, the right line still stands clearly in front of the left. Pages 54–55 specifically measure the upper limit of clean single vision with no lingering ghost line.

### Lenticular stereoscope trials (p. 54)

On p. 54 Panum reports observations at \(\Delta d = 1, 2, 3, 4\ \text{mm}\) with an ordinary lenticular stereoscope. He adds that Professor Karsten could still fuse the pair at \(3\ \text{mm}\). The reference to the local physics institute occurs in the [preceding experiment with spark illumination](https://upload.wikimedia.org/wikipedia/commons/e/ef/Physiologische_Untersuchungen_%C3%BCber_das_Sehen_mit_zwei_Augen_%28IA_physiologischeun00panu%29.pdf#page=69). The threshold passage specifies neither the location of the trial nor the model of stereoscope.

| Paper spacing difference \(\Delta d\) | Lenticular stereoscope observation (1858, p. 54) |
|---:|:---|
| \(1\ \text{mm}\) | Fuses effortlessly, never failing |
| \(2\ \text{mm}\) | Still fuses completely without doubling |
| \(3\ \text{mm}\) | Panum always sees double images; Prof. Karsten still fuses cleanly |
| \(4\ \text{mm}\) | Double images are unmistakably present (German: *entschieden*) |
| \(> 4\ \text{mm}\) | None of the observers questioned by Panum could fuse without double images |

German punctuation at the \(4\ \text{mm}\) mark is critical. On p. 54, Panum closes the \(4\ \text{mm}\) sentence immediately after noting that double images appear decisively (*entschieden*), begins a new sentence with *Bei einer grösseren Differenz* (“At a larger difference”), and only then states that none of the people he asked could fuse without diplopia. That universal negative therefore carries two explicit boundaries: disparities **strictly greater than \(4\ \text{mm}\)**, and **the observers Panum actually questioned**. Merging the second clause back into the \(4\ \text{mm}\) row overstates Panum’s empirical claim.

## Retinal-Scale Conversion and Internal Discrepancy

Because a lenticular stereoscope magnifies the drawing, Panum repeated the measurements with two lensless blackened cardboard tubes (pp. 54–55) whose geometry he states explicitly:

- Tube length: \(390\ \text{mm}\);
- Card placed ~\(35\ \text{mm}\) beyond the far end and the eye’s nodal point ~\(35\ \text{mm}\) behind the near end, giving total card-to-nodal-point distance \(D = 390 + 35 + 35 = 460\ \text{mm}\);
- Reduced-eye nodal-point-to-retina distance taken as \(f = 12\ \text{mm}\).

By similar triangles, the retinal horizontal disparity \(\Delta r\) and visual angle \(\theta\) are

$$\Delta r = \Delta d \cdot \frac{f}{D} = \Delta d \cdot \frac{12}{460},\qquad \theta = \arctan\!\left(\frac{\Delta d}{D}\right) \approx \frac{\Delta d}{460}\ \text{rad}.$$

Summarizing Panum’s lensless-tube observations and conversions (retinal disparity \(\Delta r\) with \(f = 12\ \text{mm}\); visual angle \(\theta\), independent of \(f\), rounded to the nearest arcminute):

| Paper \(\Delta d\) | Retina \(\Delta r\) | Angle \(\theta\) | Panum’s tube observation |
|---:|---:|---:|:---|
| \(2\ \text{mm}\) | \(0.052\ \text{mm}\) | ~\(15'\) | Fuses cleanly; ghost disappears |
| \(3\ \text{mm}\) | \(0.078\ \text{mm}\) | ~\(22'\) | Barely fuses for an instant before ghost returns |
| \(4\ \text{mm}\) | \(0.104\ \text{mm}\) | ~\(30'\) | Ghost remains continuously visible |

Three factual details follow from checking this passage:

1. **The two apparatus sets cannot be merged**: the black-tube section reports only Panum’s own observations, with no tube readings from Professor Karsten. Even for Panum himself, \(3\ \text{mm}\) behaves slightly differently across the two instruments (“always sees double” in the magnifying stereoscope vs. “fleeting single fusion” in the 460 mm tubes).
2. **Visual angle is invariant to the eye model**: modern schematics such as the Gullstrand reduced eye take \(f \approx 17\ \text{mm}\), increasing the linear retinal span by ~40% (to ~\(0.074\) and ~\(0.111\ \text{mm}\) for 2 and 3 mm). Yet the physiological angular threshold \(\theta\) depends solely on \(\Delta d / D\), not on \(f\); roughly \(15'\)–\(22'\) near the fovea agrees broadly with later psychophysical estimates.
3. **Internal cone-count discrepancy**: p. 55 converts the limit to “15 to 20 cones,” whereas the monograph’s own Résumé (p. 94, translated in [Chapter 8](/translations/panum-binocular-vision-1858/innate-vision/)) states “10 to 20 cones”—an authorial discrepancy within the 1858 edition itself.

## Conclusion

Collation of pp. 54–55 of the 1858 Kiel first edition establishes three editorial boundaries adopted in our [English](/translations/panum-binocular-vision-1858/fusion-threshold/#limit) and [Chinese](/zh/translations/panum-binocular-vision-1858/fusion-threshold/#limit) translations: keep lenticular-stereoscope and black-tube records separate; respect the German period after *entschieden* at \(4\ \text{mm}\); and preserve Panum’s \(f = 12\ \text{mm}\) figures alongside both cone-count ranges (15–20 and 10–20) verbatim in the text while documenting modern \(f \approx 17\ \text{mm}\) and visual-angle equivalents in notes.

## References

1. Panum, P. L. (1858). *Physiologische Untersuchungen über das Sehen mit zwei Augen*. Kiel: Schwers’sche Buchhandlung, Zweiter Theil, Cap. II, [pp. 54–55](https://archive.org/details/physiologischeun00panu/page/54/mode/2up) (also checked against a [second 1858 scan](https://archive.org/details/physiologischeu00panugoog)).
2. Panum, P. L. (1940). *Physiological Investigations Concerning Vision with Two Eyes* (C. Hübscher, Trans.). Hanover, NH: Dartmouth Eye Institute.
3. Howard, I. P., & Rogers, B. J. (1995). *Binocular Vision and Stereopsis*. Oxford: Oxford University Press (expanded in *Perceiving in Depth*, 2012).
4. Wade, N. J. (1998). *A Natural History of Vision*. Cambridge, MA: MIT Press.
5. Panum, P. L. (2026). Chapter 3: The Fourth Millimetre, in [*Physiological Investigations on Seeing with Two Eyes*](/translations/panum-binocular-vision-1858/fusion-threshold/#limit) (Y. Zang, Trans.).
