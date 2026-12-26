---
title: "One Line Against Two"
description: "Two lines in the left eye, only one in the right. The second line has no partner, yet depth still appears—a puzzle still debated today."
weight: 107
book_number: "7"
---

*Selected from Part II, Chapter 3.*

## 2 · The key {#limiting}

Fusing two circles differing in diameter by 1 to 3 mm, as in Wheatstone’s experiment, yields **no depth whatsoever**: the single fused circle lies flat on the paper. That alone proves depth does not spring simply from superposing contours of different widths.

Nor does a fused line step forward because superposition makes it darker: we already saw that a fused line can appear either in front or behind. What matters is solely the horizontal spacing between lines.

The following observation is even more decisive. I consider it of the highest importance, for it seems to hold the **key** to binocular depth perception.

We do not need two lines on each side. Draw two lines for one eye, and only **a single movable line** for the other.

{{< fig num="8" src="/imgs/translation/panum/en/limiting.svg" caption="The left eye sees two lines, A and B; the right eye sees only one line, C. Whichever line C fuses with, B always stands in front of A. (Redrawn by the translator)" alt="Figure 8: Left panel with two close vertical lines A and B, right panel with one line C, and fused view showing B in front of A." class="ac-figure-detail" />}}

Here is what happens:

- Bring C into coincidence with either A or B. In the common visual field, the line corresponding to B **always stands in front**, and A stands behind. Whether C coincides with B or with A makes **no difference at all**—the only change is that whichever line is formed by the union of two looks slightly brighter.
- Widen the gap between A and B and the same holds, only less vividly: in every case, whichever of the two lines **lies physically closer to the single line** appears nearer.
- The same holds for circles: draw an identical outer circle for each eye, add a smaller inner circle on **only one side**, and when fused, the single inner circle still tilts inside the outer circle—one side in front, one side behind—just as though both eyes had inner circles of slightly different sizes.

If the inner circle is much smaller than the outer one, depth grows vague and uncertain.[^limiting]

## 3 · Where two straight lines meet in space {#rays}

All of these phenomena must be intimately tied to the actual geometric relation between each retinal point and external space.

As is well known, whenever a retinal point is stimulated, we refer the impression outward along a straight line extending into space to infinity. Let us use the customary term “projection line” (*Projectionslinie*). [Helmholtz](/zh/translations/helmholtz-vision-1868/) has shown that all projection lines intersect at the centre of the pupil.

With one eye alone, projection lines fan out from the pupil and **never meet** in outer space. With two forward-facing eyes, nearly every projection line from one eye intersects every coplanar projection line from the other—and for any fixed eye position, each pair meets at exactly one point at a definite distance.

Could these intersections be what determine the perceived depth of visual points?

{{< fig num="9" src="/imgs/translation/panum/en/rays.svg" caption="Left: one line against two. The projection line through 1 intersects those through 2 and 3 at B (nearer) and A (farther). Right: two lines against two yield four intersections; at small disparity we see b (near) and c (far). (Redrawn by the translator)" alt="Figure 9: Two top-down ray diagrams. Left shows rays from the left eye through 3 and 2 intersecting a ray from the right eye through 1 at far point A and near point B. Right shows two rays per eye forming a diamond with four intersections a, b, c, d." class="ac-figure-detail" />}}

**Take the simplest case first**: one line against two. On the drawing, point 1 is visible only to one eye, while points 2 and 3 are visible only to the other. Extend the three projection lines until they meet: the intersection of 1 with the closer point 2 necessarily lies **in front** of the intersection of 1 with the farther point 3. And that is precisely the depth order we see.

**Now take two lines against two.** One eye sees the closer pair 1 and 2; the other sees the wider pair 3 and 4. The four projection lines produce four intersections: 1 with 4 at \(a\), 1 with 3 at \(b\), 2 with 4 at \(c\), and 2 with 3 at \(d\).

- At small disparities we see only two lines, 1 paired with 3 and 2 paired with 4. Their intersections \(b\) (right, closer) and \(c\) (left, farther) match the perceived positions exactly.
- When spacing 1–2 equals spacing 3–4, \(b\) and \(c\) lie in a plane parallel to the page, and depth vanishes—again matching experience.
- At larger disparities, the four alignments from the [previous chapter](../depth/)—A, B, C, D—correspond to intersections \(a, d, b, c\). Point \(d\) is always nearest and \(a\) always farthest, completely explaining our universal rule.

> **In every case, the perceived depth of a fused image formed from two compatible contours is determined by the intersection of their projection lines.**

This law holds even when the eyes remain motionless and slightly non-corresponding points fuse into one; eye movement is therefore not required for binocular depth.

Even an unmatched line receives a depth of its own, though less decisively: its location is given by the intersection of its projection line with a projection line from the opposite eye.

> **A projection line from the other eye serves, as it were, as a background onto which the solitary image point is cast.**[^match]

[^limiting]: {{< t-note "limiting" >}} Known today as **Panum’s limiting case**. A prominent modern account links it to occlusion: a nearer object often hides part of a background feature from one eye while leaving it visible to the other, giving the visual system a monocular occlusion cue for depth. [Nakayama and Shimojo (1990)](https://doi.org/10.1016/0042-6989(90)90161-D) named this “da Vinci stereopsis,” after Leonardo da Vinci’s diagrams of how each eye sees past the edge of a sphere.
[^match]: {{< t-note "match" >}} Panum’s four-intersection diamond survives almost unchanged in modern textbooks as the **stereo correspondence problem**: \(n\) features in each eye generate \(n^2\) candidate intersections, only \(n\) of which are real. The photogrammetry of [Erwin Kruppa](/zh/translations/kruppa-1913/) solves the same epipolar geometry once point correspondences are given.
