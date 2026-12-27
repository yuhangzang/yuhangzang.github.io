---
title: "The Fourth Millimetre"
description: "When two pairs of lines differ by one millimetre, they fuse cleanly. At three millimetres, Panum and Karsten no longer see the same thing."
weight: 103
book_number: "3"
---

*Selected from Part II, Chapter 2.*

**Chapter 2 · Why Contours Falling on Non-Corresponding Points Can Still Be Seen as Single**

{{< section-link "1--two-pairs-of-lines" >}}
## 1 · Two pairs of lines {#two-pairs}

Direct the eyes to fuse A and B in the upper row of the figure below, and then repeat the same with A and B in the lower row. The two resulting images differ dramatically.

{{< fig num="3" src="/imgs/translation/panum/en/pairs.svg" caption="Top: when the spacing difference between the two pairs is small, they fuse into two clean lines with the right line in front. Bottom: when the difference is larger, depth persists, but a faint ghost line appears. Original numbering: left eye 4, 3; right eye 2, 1. (Redrawn by the translator)" alt="Figure 3: Top row shows slightly wider pair in left eye and narrower pair in right eye fusing into two crisp lines with the right line nearer. Bottom row shows a wider disparity with a faint grey ghost line appearing between the two crisp lines." class="ac-figure-detail" />}}

The upper row fuses into **two lines**, the right one standing in front and the left receding obliquely behind it. This depth-bearing image is completely clean, free of any ghost line. We unmistakably see only two lines—even though, as Wheatstone pointed out, at most one of the left eye’s two lines can simultaneously fall on strictly identical retinal points with one of the right eye’s lines.

The lower row also produces a clear impression of depth, with the right line (3) standing obliquely in front of the left line (4). Yet the image is **not clean**: between or beside the two sharp lines, a faint ghost line is visible. The smaller the difference in spacing between the two pairs, the dimmer this ghost line becomes. Sometimes it appears as a single line separated from the nearer or farther main line by the exact width of the narrower pair (1 and 2); sometimes it appears as two faint lines nestled between the two main lines.

Fixate on the nearer line, and the ghost attaches itself to the nearer line. Fixate on the farther line, and it attaches itself to the farther line. While the eyes swing from one line to the other, two ghost lines appear—usually only fleetingly, though with practice one can fixate on the space between the two main lines and hold both ghosts steady.

{{< section-link "the-ghost-moves-slowly" >}}
## The ghost moves slowly {#moving-ghost}

Two features of this ghost line deserve special note.

First, as long as fixation holds steady, the ghost sits quietly in place, so we can position it at will. When fixation shifts, it glides from one main line to the other, not rapidly at all, but **slowly enough for attention to follow easily**. This has nothing in common with the rapid succession of images blending together in a [stroboscopic disc](/zh/translations/plateau-optical-illusion-1833/preface/).[^bruecke]

Second, illuminated by an electric spark lasting roughly 0.000001 second, the difference between the upper and lower rows remains just as clear. I performed this experiment at the local physics institute with the kind assistance of Professor Karsten, following Dove’s setup: a [Leyden jar](https://en.wikipedia.org/wiki/Leyden_jar) discharged four or five times a minute, illuminating the drawings solely by its spark.

- Viewing the upper row, we clearly saw two single lines with not a trace of doubling, the left line unmistakably receding obliquely behind the right.
- Viewing the lower row, the ghost line was just as visible and just as faint as in steady light, and line 3 unmistakably stood in front of line 4.

Dove had observed that the characteristic stereoscopic depth of binocular vision still appears under an electric spark. Simple line figures like these confirm his claim decisively.[^dove]

## 2 · How large a difference still fuses {#limit}

Small spacing differences fuse cleanly; larger differences leave a ghost. The natural question follows: where lies the boundary, and how does it relate to the structure of the retina?

With an ordinary lenticular stereoscope I obtained:

| Difference in line spacing | Observation |
|--:|:--|
| 1 mm | Fuses effortlessly, never failing |
| 2 mm | Still fuses completely |
| 3 mm | Panum always sees double images; Professor Karsten still fuses cleanly |
| 4 mm | Double images are unmistakably present (*entschieden*) |

At any larger difference, not one of the observers I questioned could fuse the pairs without double images.

To translate these figures into retinal dimensions, a lenticular stereoscope would require correcting for its magnification. To avoid that complication, I switched to my pair of blackened lensless tubes. The tubes were 390 mm long; the drawing stood 35 mm beyond the far end, and the eye’s [nodal point](https://en.wikipedia.org/wiki/Cardinal_point_(optics)) lay roughly 35 mm behind the near end—giving a total distance of 460 mm from drawing to nodal point.

Through this tube apparatus, pairs differing by 2 mm fused easily without any ghost line. At 3 mm, fusion succeeded only with strain and for a fleeting instant before the ghost reappeared, usually between the two main lines. At 4 mm, the ghost remained continuously visible.

{{< fusion-lab >}}

{{< section-link "fifteen-to-twenty-cones" >}}
## Fifteen to twenty cones {#cones}

Taking the distance from the nodal point to the retina as 12 mm yields:[^calc]

| Difference on the drawing | Disparity on the retina |
|--:|--:|
| 2 mm | 0.052 mm |
| 3 mm | 0.078 mm |
| 4 mm | 0.104 mm |

Retinal [cones](https://en.wikipedia.org/wiki/Cone_cell) measure between 0.0045 and 0.0067 mm across, and [rods](https://en.wikipedia.org/wiki/Rod_cell) roughly 0.0018 mm. The fusional limit therefore corresponds to roughly **15 to 20 cone widths**.[^cones] Individual differences across observers do not appear to exceed about 0.026 mm on the retina. For horizontal lines, the limit seems somewhat smaller.

According to [Ernst Heinrich Weber’s](https://en.wikipedia.org/wiki/Ernst_Heinrich_Weber) measurements, a normal eye viewing two parallel black lines on a white ground can resolve them as separate when their retinal images lie only 0.00268 to 0.00333 mm apart. Bearing that in mind highlights just how large the retinal region is that can unite with a single point in the opposite eye into one undivided sensation.

[^bruecke]: {{< t-note "bruecke" >}} This refutes [Ernst Brücke](https://en.wikipedia.org/wiki/Ernst_Wilhelm_von_Br%C3%BCcke), who argued that the eyes sweep rapidly back and forth across successive convergence planes, fusing sequential views like a stroboscopic disc so that double images go unnoticed.
[^dove]: {{< t-note "dove" >}} Even the fastest eye movement takes tens of milliseconds, long after the microsecond spark has vanished. Depth seen under a spark therefore cannot depend on eye movements; [Helmholtz](/zh/translations/helmholtz-vision-1868/stereopsis/) cited the same experiment against Brücke.
[^calc]: {{< t-note "calc" >}} By similar triangles: \(2\times 12/460\approx 0.052\ \text{mm}\). Expressed as visual angle (independent of the eye’s focal length), 2 mm at 460 mm equals about 15 arcmin and 3 mm about 22 arcmin. Modern reduced-eye models (e.g., Gullstrand’s \(f\approx 17\ \text{mm}\)) increase the linear retinal span by ~40%, while leaving visual angles unchanged. Later studies showed the fusional limit is not fixed, widening with larger, blurrier, or more eccentric stimuli.
[^cones]: {{< t-note "cones" >}} Page 55 of the 1858 German edition writes “15 to 20” cones here, whereas the [book’s own Résumé](../innate-vision/) (p. 94) writes “10 to 20.” Both figures are preserved as printed; see [Textual Note N002](/translations/notes/panum-four-millimetres/).
