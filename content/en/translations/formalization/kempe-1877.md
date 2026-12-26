---
title: "Lean 4 Formalization of Kempe’s Straight-Line Linkages and Angle Trisector (1877)"
linkTitle: "Kempe’s Linkages (1877)"
description: "Nine claims from A. B. Kempe’s How to Draw a Straight Line (1877) stated and proved in Lean 4: the straight-line linkages of Peaucellier and Hart, the reversor and the angle trisector. Each claim is set beside Kempe’s words, with a note on how the two differ."
weight: 100
book_number: "F001"
---

In his 1877 lecture A. B. Kempe showed how pin-jointed bars can draw an exact straight line, and how a linkage can trisect an angle. He was speaking to an audience, and several of his assumptions appear only in the figures. This page states nine of his claims in [Lean 4](https://lean-lang.org/) and gives machine-checked proofs.

## How to read this page

The order and the figure numbers are those of the book. For each claim you will find Kempe’s words, what they mean, the Lean statement, a folded proof, and a note on any difference. Names with a dotted underline in the code link to their definitions.

Lean guarantees that a proof is correct. It cannot tell whether the statement says what Kempe meant, so a reader has to compare the two. For that reason every definition and claim is in one file without proofs, [Statements.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Statements.lean).

| | Claim | Compared with the book |
|:--|:--|:--|
| [K1](#k1) | O, C and P of Peaucellier’s cell are collinear | Two assumptions made explicit |
| [K2](#k2) | OC·OP is constant | The same, and covers fig. 9 |
| [K3](#k3) | P moves on a straight line | Weaker: no claim about how far |
| [K4](#k4) | Four points of Hart’s cell are collinear | One assumption made explicit |
| [K5](#k5) | Four products in Hart’s cell are constant | Stronger: gives the constant |
| [K6](#k6) | Five bars also draw a line | Weaker, as in K3 |
| [K7](#k7) | Two pointed bars turn equally in opposite directions | Positions, not velocities |
| [K8](#k8) | Four pointed bars are at equal angles | Positions, not velocities |
| [K9](#k9) | The inner bars trisect the angle | Range of the turn made explicit |

## Peaucellier’s cell {#peaucellier}

{{< fig num="7" src="/imgs/translation/kempe/fig-07.svg" caption="The skeleton of Peaucellier’s cell. (Redrawn)" alt="Fig. 7. Two long bars run from O to A and B. A, B, C and P form a rhombus, and An is perpendicular to CP." />}}

The long bars OA and OB have length L, and the rhombus ACBP has side r. The plane is two-dimensional Euclidean space, with no choice of coordinates.

{{< source-code show="Plane PeaucellierCell" >}}

Kempe does not mention the last two lines. The same bars can also fold flat, with C on P or A on B, and these cases must be excluded.

### K1 · O, C and P are collinear {#k1}

> from the symmetry of the construction of the cell, O, C, P, all lie in the same straight line

Kempe, p. [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png).

{{< source-code show="PeaucellierCollinear" fold="peaucellier_collinear" >}}

**Difference from the book.** Kempe reads this off the figure. Here it is proved from A ≠ B and C ≠ P.

### K2 · The product OC·OP is constant {#k2}

> OC·OP is always constant, however far or near C and P may be to O

Kempe, p. [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png). As a formula,

$$\langle C-O,\ P-O\rangle = L^2-r^2,\qquad |OC|\cdot|OP| = |L^2-r^2|.$$

{{< source-code show="PeaucellierProduct" fold="peaucellier_product" >}}

**Difference from the book.** None of substance. The inner product carries a sign, so the claim also covers fig. 9, where the long and short bars change places, O lies between C and P, and the inner product is negative.

### K3 · P moves on a straight line {#k3}

> P will describe the straight line PM perpendicular to the line OQ

Kempe, p. [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png), figs. 6 and 7. The extra bar QC is as long as OQ, so C lies on a circle through O. Then

$$\langle P-O,\ Q-O\rangle = \frac{L^2-r^2}{2}.$$

The right-hand side is constant, so P stays on one line perpendicular to OQ.

{{< source-code show="PeaucellierStraightLine" fold="peaucellier_straight_line" >}}

**Difference from the book.** Weaker. P never leaves the line, but how much of the line it covers is not proved.

**A misprint in the book.** Page [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) says that the distance of the line depends on OA² − OP². It should be OA² − AP². The same page has just derived OA² − AP² = OC·OP, and OP changes as the linkage moves. The [scan](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) shows OP in print.

## Hart’s cell {#hart}

{{< fig num="12" src="/imgs/translation/kempe/fig-12.svg" caption="Hart’s contra-parallelogram. O, C, P and O′ stay on one line. (Redrawn)" alt="Fig. 12. Four crossed bars join the pivots a, b, c and d. The points O, C, P and O′ on the bars are collinear." />}}

Kempe’s pivots a, b, c, d are A, B, C, D in the code, with AB = CD = a and AD = CB = b. One point on each bar divides it in the ratio t : (1 − t). Kempe’s point C is `C'` in the code, to keep it apart from the pivot C.

{{< source-code show="Antiparallelogram O P C' O'" >}}

Uncrossed, the same four bars form an ordinary parallelogram. `not_parallelogram` excludes that case.

### K4 · O, C, P and O′ are collinear {#k4}

> O C P O′ lie in the same straight line

Kempe, p. [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png).

{{< source-code show="HartCollinear" fold="hart_collinear" >}}

**Difference from the book.** States that the cell must be crossed. The ratio t is arbitrary, and the points may lie beyond the pivots.

### K5 · Four products are constant {#k5}

> similarly it may be shown that O′P·O′C is constant, as also OC·CO′ and OP·PO′

Kempe, pp. [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png)–[20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png), who begins with OC·OP. All four products equal

$$\bigl|\,t(1-t)(b^2-a^2)\,\bigr|.$$

{{< source-code show="HartProducts" fold="hart_products" >}}

**Difference from the book.** Stronger. It gives the constant and shows that the four products are equal.

### K6 · Five bars also draw a line {#k6}

> we get a five-link straight line motion

Kempe, p. [20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png). The extra bar is fitted as in K3.

{{< source-code show="HartStraightLine" fold="hart_straight_line" >}}

**Difference from the book.** Weaker in the same way as K3.

## The reversor and the trisector {#trisector}

{{< fig num="32" src="/imgs/translation/kempe/fig-32.svg" caption="The trisector. When the outer bars are opened, the inner two divide the angle into three. (Redrawn)" alt="Fig. 32. Four pointed bars spread from a centre at equal angles, joined by smaller bars." />}}

This part uses complex numbers, with the common pivot at the origin. The angle between two bars is the argument of a quotient.

{{< source-code show="ComplexAntiparallelogram Reversor Trisector" >}}

`Reversor` is the six-bar linkage. Its two contra-parallelograms have similar sizes and share a bar (`shared`), and the smaller one is pivoted to a bar of the larger one as in the figure (`pinned`). `Trisector` adds a third cell in the same way.

### K7 · Two pointed bars turn equally in opposite directions {#k7}

> The pointed links rotate with equal velocity in opposite directions

Kempe, p. [40](https://www.gutenberg.org/files/25155/25155-page-images/p0040.png), figs. 30 and 31.

{{< source-code show="ReversorEqualTurns" fold="reversor_equal_turns" >}}

**Difference from the book.** Compares the angles in each position, not the velocities.

### K8 · Four pointed bars are at equal angles {#k8}

> four pointed links radiating from a centre at equal angles

Kempe, p. [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png), fig. 32.

{{< source-code show="TrisectorEqualTurns" fold="trisector_equal_turns" >}}

**Difference from the book.** The angles are signed, so all three steps turn the same way.

### K9 · Trisecting an angle {#k9}

> if I open out the two extreme ones to any desired angle, you will see that the two intermediate ones will exactly trisect the angle

Kempe, pp. [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png)–[42](https://www.gutenberg.org/files/25155/25155-page-images/p0042.png).

{{< source-code show="TrisectorTrisects" fold="trisector_trisects" >}}

**Difference from the book.** The condition is made explicit: each turn θ must satisfy |θ| < 60°. The outer bars alone do not settle where the inner bars are. With the same bar lengths and the outer bars 90° apart, at least two positions are possible:

| Each turn | Directions of the four bars | Do the inner bars trisect this 90° angle? |
|:--|:--|:--|
| −30° | 0°, −30°, −60°, −90° | Yes |
| +90° | 0°, 90°, 180°, 270° | No |

This does not refute Kempe. He does not say which position he means.

## What happens without the assumptions

These examples are proved in [Examples.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Examples.lean). The same file gives actual bar lengths that meet all the assumptions, which shows that they can hold together.

| Assumption dropped | What can happen |
|:--|:--|
| The rhombus is not folded flat (C ≠ P) | With bars 17 and 10, OC·OP can be 81 instead of 189. |
| Hart’s cell is crossed | The bars 3, 4, 3, 4 also form a rectangle, where the product is 25/4 instead of 7/4. |
| The smaller cell is pivoted to the larger one’s bar | Reflected in the shared bar, the smaller cell turns the opposite way. |
| Each turn is less than 60° | See the table in K9. |

## Not formalized

- Motion. Each claim is about one position. Nothing here proves that the bars can move continuously from one position to another.
- Whether every angle between the outer bars can be reached with turns below 60°.
- The cell of fig. 10, and drawing circles of large radius (fig. 17).
- Sylvester’s plagiograph, Quadruplane and isoklinostat, and the linkages built from the double kite.

## Run it yourself

```bash
git clone https://github.com/yuhangzang/classics-lean4.git
cd classics-lean4
lake exe cache get && lake build
python3 scripts/check_statements.py
```

The last command checks that the nine claims, the comparison tables and the proofs correspond, and that the proofs use only Lean’s three standard axioms.

## References

1. Kempe, A. B. (1877). *How to Draw a Straight Line: A Lecture on Linkages*. London: Macmillan and Co. [Project Gutenberg transcription](https://www.gutenberg.org/ebooks/25155), [page scans](https://www.gutenberg.org/files/25155/25155-page-images/). Chinese translation in this series: [《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/).
2. Hart, H. (1875). On certain conversions of motion. *Messenger of Mathematics*, 4, 82–88, 116–120.
3. The layout follows Terence Tao’s [Lean companion to *Analysis I*](https://teorth.github.io/analysis/).
