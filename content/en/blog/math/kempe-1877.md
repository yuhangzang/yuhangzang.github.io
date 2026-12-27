---
title: "Formalizing Kempe’s Linkage Theorems: From Straight-Line Mechanisms to Angle Trisection"
linkTitle: "Formalizing Kempe’s Linkage Theorems"
description: "Machine-checked Lean 4 and Mathlib4 proofs of nine linkage theorems from Kempe’s 1877 lecture How to Draw a Straight Line, covering Peaucellier’s cell, Hart’s inversor, and the angle trisector, alongside verified counterexamples for four implicit diagram hypotheses."
body_class: "ac-numbered-equations"
weight: 20
aliases: ["/translations/formalization/kempe-1877/"]
---

## 1. The Straight-Line Problem and What Formalization Uncovers {#background}

Without a straightedge, using only pin-jointed bars that naturally draw circles, can one draw an exact straight line? For nearly a century during the Industrial Revolution, this question stumped engineers: Watt’s steam-engine linkage produced only an approximate straight line, and many geometers suspected that an exact straight-line linkage was impossible. Furthermore, although [angle trisection](https://en.wikipedia.org/wiki/Angle_trisection) is impossible with straightedge and compass, a planar linkage can trisect any angle exactly.

In his classic 1877 lecture *How to Draw a Straight Line* [[1]](#ref-1), Alfred Bray Kempe wove Peaucellier’s seven-bar straight-line linkage, Hart’s five-bar linkage, and his own reversor and eight-bar angle trisector into a single geometric story. As shown in [Fig. 1(a)](#fig-1), both straight-line mechanisms rest on [circle inversion](https://en.wikipedia.org/wiki/Inversive_geometry): fix a center of inversion \(O\) in the plane; whenever two points \(C\) and \(P\) stay collinear with \(O\) and satisfy a constant product \(OC\cdot OP = R^2\), guiding \(C\) along a circle passing through \(O\) (\(C\ne O\)) forces the inverse point \(P\) onto an exact straight line perpendicular to the line \(OQ\) joining \(O\) to the circle’s center.

{{< fig num="1" src="/imgs/translation/kempe/inversion-overview-en.svg" caption="Unifying straight-line mechanisms and the three linkages. (a) Circle inversion: as C moves on a circle through the center of inversion O, the point P satisfying OC·OP=R² stays strictly on a line perpendicular to OQ; (b) overview of the three linkages formalized in Lean 4." alt="Fig. 1. Two-panel schematic: (a) circle inversion OC·OP=R² maps a circle through O to an exact line perpendicular to OQ; (b) summary of Peaucellier's 7-bar, Hart's 5-bar, and Kempe's 6- and 8-bar linkages." />}}

Because Kempe addressed a live audience, several geometric conditions obvious from the diagrams were left unstated in the text. Translating nine core claims from the lecture into the interactive theorem prover [Lean 4](https://lean-lang.org/) forces every hidden assumption into the open: omit any non-degeneracy hypothesis and the proof stalls, pointing directly to a concrete geometric counterexample. Formalizing these nine theorems under Lean’s standard axioms ([Fig. 1(b)](#fig-1)) surfaced **four implicit diagram hypotheses** and caught a 150-year-old misprint on page 15 of the 1877 edition.

## 2. Peaucellier’s Cell: Circle Inversion by a Rhombus {#peaucellier}

In 1864, French army engineer Charles-Nicolas Peaucellier (independently rediscovered by Lipkin in 1871) invented the first exact straight-line mechanism: the [Peaucellier–Lipkin linkage](https://en.wikipedia.org/wiki/Peaucellier%E2%80%93Lipkin_linkage) [[2]](#ref-2). As illustrated in [Fig. 2(a)](#fig-2), two equal long bars \(OA=OB=L\) are pivoted to a rhombus \(ACBP\) of side length \(r\).

Working directly in the two-dimensional Euclidean plane with inner products and no choice of coordinates yields three core properties (matching Chapter 3 of the lecture, with machine-checked proofs in [Appendix A](#peaucellier-code)):
1. **Collinearity**: \(O,C,P\) always lie on one straight line;
2. **Constant inversion product**: regardless of how the linkage opens or closes,
$$\langle C-O,\ P-O\rangle = L^2-r^2,\qquad |OC|\cdot|OP| = |L^2-r^2|;\tag{1}$$
because the inner product carries a sign, Eq. (1) simultaneously covers Kempe’s Fig. 9, where the long and short bars swap roles and \(O\) lies between \(C\) and \(P\) (negative inner product);
3. **Exact straight-line locus**: adding a seventh bar \(QC\) anchored at \(Q\) with \(QC=OQ\) and \(C\ne O\) gives
$$\langle P-O,\ Q-O\rangle = \frac{L^2-r^2}{2},\tag{2}$$
whose right-hand side is constant, keeping \(P\) on a fixed line perpendicular to \(OQ\).

{{< fig num="2" src="/imgs/translation/kempe/peaucellier-counterexample-en.svg" caption="Peaucellier’s cell and the folded-rhombus counterexample (exact coordinates from our verified examples). (a) With L=17 and r=10, OC=9 and OP=21 give OC·OP=189=17²−10², and the extra bar QC=OQ drives P along a vertical line; (b) dropping C≠P allows the rhombus to fold flat onto diagonal AB so C=P=(9,0), keeping all bar lengths intact while OC·OP drops to 81≠189." alt="Fig. 2. Two-panel comparison: (a) Peaucellier linkage with bars 17 and 10 giving OC=9, OP=21, product 189; (b) folded rhombus counterexample with C=P giving product 81." />}}

**Missing hypothesis and a misprint in the book.** Kempe remarks from the figure that “from the symmetry of the construction of the cell, \(O, C, P\) all lie in the same straight line.” Writing the six bar-length equations formally exposes an immediate collapse: the same six bars can fold the rhombus flat onto a diagonal so that \(C=P\) (or \(A=B\)). As shown in [Fig. 2(b)](#fig-2), for \(L=17\) and \(r=10\) the open cell has \(OC=9,\ OP=21\) and product \(189=17^2-10^2\); allowing \(C=P=(9,0)\) preserves all six bar lengths yet yields \(9\times9=81\ne189\). A rigorous statement therefore requires \(A\ne B\) and \(C\ne P\).

Line-by-line checking of page [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) also revealed a misprint in the original 1877 edition: the text states that the distance of the straight line from \(O\) depends on \(OA^2-OP^2\), which should be \(OA^2-AP^2\) (i.e., \(L^2-r^2\)). Because \(OP\) varies as the linkage moves, it cannot fix a stationary line; the page scan confirms the error is in the original print.

## 3. Hart’s Cell: Saving Two Bars with an Antiparallelogram {#hart}

Peaucellier’s mechanism uses seven bars in total. In 1875, Harry Hart [[3]](#ref-3) showed that four crossed bars suffice for circle inversion, reducing the complete straight-line mechanism to **five bars** (Chapter 4 of the lecture). As shown in [Fig. 3(a)](#fig-3), two equal pairs of bars \(AB=CD=a\) and \(AD=CB=b\) are crossed into an [antiparallelogram](https://en.wikipedia.org/wiki/Antiparallelogram) ([Hart’s inversor](https://en.wikipedia.org/wiki/Hart%27s_inversors)), and four points are marked along the four bars in the common ratio \(t:(1-t)\) (writing \(C'\) for Kempe’s point \(C\) to distinguish it from the pivot \(C\), the four points are \(O,C',P,O'\)).

The same coordinate-free inner-product algebra establishes three properties (machine-checked proofs in [Appendix B](#hart-code)):
1. **Four-point collinearity**: for any real ratio \(t\) (even beyond the pivots), \(O,C',P,O'\) are always collinear;
2. **Four equal constant products**:
$$|OC'|\cdot|OP| = |O'P|\cdot|O'C'| = |OC'|\cdot|C'O'| = |OP|\cdot|PO'| = \bigl|\,t(1-t)(b^2-a^2)\,\bigr|;\tag{3}$$
whereas Kempe only asserts that each of the four products is constant, the formal derivation determines the exact shared constant and proves all four equal;
3. **Five-bar straight-line motion**: adding the guiding bar \(QC'=OQ\) (\(C'\ne O\)) yields
$$\langle P-O,\ Q-O\rangle = \frac{t(1-t)(b^2-a^2)}{2},\tag{4}$$
keeping \(P\) on a fixed line perpendicular to \(OQ\).

{{< fig num="3" src="/imgs/translation/kempe/hart-counterexample-en.svg" caption="Hart’s antiparallelogram and the rectangle counterexample (exact coordinates from our verified examples). (a) Crossed bars a=26, b=40 keep all four midpoints O, C′, P, O′ collinear with OC′·OP=231; (b) dropping the crossedness condition lets bars 3, 4, 3, 4 form an ordinary rectangle whose midpoints are not collinear and yield OC′·OP=25/4≠7/4." alt="Fig. 3. Two-panel comparison: (a) Hart crossed antiparallelogram with collinear midpoints; (b) uncrossed 3x4 rectangle counterexample whose midpoints form a triangle with product 25/4 instead of 7/4." />}}

**Missing hypothesis.** The same four bar lengths \(AB=CD=a,\ AD=CB=b\) also assemble into an ordinary uncrossed parallelogram. As shown in [Fig. 3(b)](#fig-3), for \(a=3,\ b=4\) and midpoints \(t=1/2\), Eq. (3) predicts a product of \(\frac{1}{4}(4^2-3^2)=7/4\); removing the crossedness condition \(A+C\ne B+D\) admits a \(3\times4\) rectangle where the midpoints \(O,C',P\) form an isosceles triangle with \(|OC'|=|OP|=5/2\) and product \(25/4\ne7/4\).

## 4. Reversor and Angle Trisector: Why |θ| < 60° Is Required {#trisector}

Antiparallelograms do more than draw straight lines. In Chapter 6, Kempe hinged two **similar** antiparallelograms along a shared bar to build a six-bar **reversor**: holding the middle bar fixed, the two outer pointed bars turn through equal angles in opposite directions. Nesting a third, smaller similar antiparallelogram in the same way produces an eight-bar **angle trisector**, with four pointed bars radiating from one pivot at equal successive angles.

Placing the common pivot at the origin of the complex plane represents each pointed bar by a nonzero complex number, so the signed angle between adjacent bars is simply the argument of their ratio (machine-checked proofs in [Appendix C](#trisector-code)). The chapter’s three main claims reduce to two concise argument identities:
- **Equal signed turns**: writing \(z_0,z_1,z_2,z_3\) for the four pointed bars, adjacent turns are identically equal,
$$\arg\!\left(\frac{z_1}{z_0}\right) = \arg\!\left(\frac{z_2}{z_1}\right) = \arg\!\left(\frac{z_3}{z_2}\right) = \theta;\tag{5}$$
- **Exact angle trisection**: whenever each step satisfies \(|\theta| < \pi/3\) (i.e., \(|\theta| < 60^\circ\)), the three turns stay within \((-\pi,\pi)\) without wrapping around, so the two inner bars trisect the angle between the outer bars:
$$\arg\!\left(\frac{z_1}{z_0}\right) = \frac{1}{3}\arg\!\left(\frac{z_3}{z_0}\right),\qquad \arg\!\left(\frac{z_2}{z_0}\right) = \frac{2}{3}\arg\!\left(\frac{z_3}{z_0}\right).\tag{6}$$

{{< fig num="4" src="/imgs/translation/kempe/trisector-counterexample-en.svg" caption="Two valid configurations of the same trisector (bars 8, 4, 2, 1) with identical outer bars at 0° and −90°. (a) Step θ=−30° satisfies |θ|<60° and genuinely trisects the 90° wedge; (b) step θ=+90° still satisfies equal adjacent turns yet wraps 270° around the outside and fails to trisect the 90° angle." alt="Fig. 4. Two-panel comparison: (a) step -30 degrees trisects the 90-degree angle; (b) same bars and outer rays with step +90 degrees wrapping 270 degrees without trisecting." />}}

**Two missing hypotheses.** Formalizing the reversor and trisector uncovers two subtle requirements that diagrams hide:
1. **The smaller cell must be pinned to the larger cell’s bar**: sharing a bar between two similar antiparallelograms is not enough. Reflecting the smaller cell across the shared bar preserves similarity and the shared bar, yet reverses the sign of the second turn so the two turns become opposite rather than equal.
2. **Each turn must satisfy \(|\theta|<60^\circ\)**: Kempe states that opening the two extreme bars to any desired angle makes the two intermediate bars trisect it. Yet the positions of the outer bars alone do not fix the inner bars. As shown in [Fig. 4](#fig-4), with Kempe’s bar ratios \(8:4:2:1\) and outer bars fixed at \(0^\circ\) and \(-90^\circ\) (\(90^\circ\) apart), at least two valid assemblies exist: taking steps of \(-30^\circ\) ([Fig. 4(a)](#fig-4)) places the inner bars at \(-30^\circ\) and \(-60^\circ\), trisecting the \(90^\circ\) angle, whereas taking steps of \(+90^\circ\) ([Fig. 4(b)](#fig-4)) places them at \(+90^\circ\) and \(180^\circ\), wrapping \(270^\circ\) the long way around while still satisfying Eq. (5). Kempe’s lecture implicitly stays on the principal branch \(|\theta|<60^\circ\) opened continuously from zero; a static geometric theorem must state this branch bound explicitly.

[Table 1](#tab-1) collects all four implicit hypotheses alongside the machine-verified counterexamples proved in [`Examples.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Examples.lean).

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">Table 1</span> Four diagram hypotheses left implicit in Kempe (1877) and their machine-verified counterexamples.</p>

| Implicit hypothesis | Exact condition | Verified counterexample when dropped |
|:--|:--|:--|
| Rhombus not folded flat | \(A\ne B,\ C\ne P\) | Bars \(17, 10\) with \(C=P=(9,0)\) give \(OC\cdot OP=81\ne189\) ([Fig. 2(b)](#fig-2)) |
| Hart’s four bars crossed | \(A+C\ne B+D\) | Bars \(3,4,3,4\) form a rectangle with \(OC'\cdot OP=25/4\ne7/4\) ([Fig. 3(b)](#fig-3)) |
| Smaller cell pinned to larger bar | Pivot fixed on larger bar | Reflecting across the shared bar flips the second turn’s sign |
| Principal trisection branch | Step angle \(\lvert\theta\rvert<60^\circ\) | Outer bars \(90^\circ\) apart admit \(+90^\circ\) steps wrapping \(270^\circ\) ([Fig. 4(b)](#fig-4)) |

## 5. Nine Theorems Compared with the Book {#scope}

[Table 2](#tab-2) lists all nine formalized statements in the order of Kempe’s lecture alongside how each compares with the original text (every proof uses only Lean 4’s three standard axioms).

<p id="tab-2" class="ac-table-caption"><span class="td-fig-label">Table 2</span> Comparison of the nine Lean 4 theorems against Kempe (1877).</p>

| Linkage | Formal claim | Core result | Comparison with the book |
|:--|:--|:--|:--|
| Peaucellier cell | [`PeaucellierCollinear`](#peaucellier-code) | \(O,C,P\) collinear | Explicitly states \(A\ne B,\ C\ne P\) |
| Peaucellier cell | [`PeaucellierProduct`](#peaucellier-code) | \(OC\cdot OP = L^2-r^2\) | Matches; signed inner product covers Fig. 9 |
| Peaucellier cell | [`PeaucellierStraightLine`](#peaucellier-code) | \(P\) stays on line \(\perp OQ\) | Static position; arc length traced not proved |
| Hart’s cell | [`HartCollinear`](#hart-code) | \(O,C',P,O'\) collinear | Explicitly states crossedness; holds for any \(t\in\mathbb R\) |
| Hart’s cell | [`HartProducts`](#hart-code) | Four products equal \(\lvert t(1-t)(b^2-a^2)\rvert\) | Gives the exact shared constant and proves equality |
| Hart’s cell | [`HartStraightLine`](#hart-code) | Five-bar straight-line locus | Static position; arc length traced not proved |
| Reversor | [`ReversorEqualTurns`](#trisector-code) | Outer bars turn equally opposite | Compares positions rather than angular velocities |
| Trisector | [`TrisectorEqualTurns`](#trisector-code) | Four pointed bars at equal turns | Compares signed angles; explicitly requires pinning |
| Trisector | [`TrisectorTrisects`](#trisector-code) | Inner bars trisect outer angle | Explicitly states branch bound \(\lvert\theta\rvert<60^\circ\) |

This formalization focuses on the static geometry of these three mechanisms. Continuous motion paths, dead points (Kempe’s note 12), reachability of arbitrary outer angles within \(|\theta|<60^\circ\), and the remaining mechanisms in the lecture (Fig. 10, large-radius circles in Fig. 17, Sylvester’s plagiograph and Quadruplane in Figs. 13–16, double-kite linkages in Figs. 18–27, and the isoklinostat in Fig. 33) are left for future extensions.

## 6. Related Work {#related-work}

**Classical theory of planar linkages.** Peaucellier [[2]](#ref-2) (1864) and Lipkin (1871) independently invented the seven-bar inversor that first solved the exact straight-line problem without a straightedge; Hart [[3]](#ref-3) (1875) reduced the mechanism from seven bars to five via a crossed antiparallelogram. In 1876, Kempe published his famous [universality theorem](https://en.wikipedia.org/wiki/Kempe%27s_universality_theorem) [[4]](#ref-4), asserting that every bounded planar algebraic curve can be traced by a linkage, and followed it with his 1877 lecture [[1]](#ref-1) surveying straight-line mechanisms and angle trisectors. Kempe’s 1876 universality proof likewise hid degenerate-configuration gaps that were resolved rigorously using algebraic geometry and topology by Kapovich and Millson [[5]](#ref-5) (2002). **Our difference** is to return to the nine foundational linkage theorems of Kempe’s 1877 lecture, state each geometric claim directly as a machine-checked proposition, and supply concrete coordinate counterexamples for all four implicit diagram hypotheses.

**Interactive formalization of geometry.** Built on Lean 4 and Mathlib4 [[6]](#ref-6), modern proof assistants express classical Euclidean geometry cleanly in coordinate-free inner-product spaces and the complex plane. **Our difference** lies in separating statements from proofs and pairing every hypothesis with verified witnesses and counterexamples: all nine propositions live together in the proof-free file [`Statements.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Statements.lean) for direct auditing against the source text, while `Examples.lean` exhibits both concrete linkages satisfying every hypothesis and counterexamples showing that each added hypothesis is necessary.

## 7. Summary {#summary}

Using Lean 4 and Mathlib4, we formalized and machine-checked nine core linkage theorems from Kempe’s 1877 lecture *How to Draw a Straight Line* covering Peaucellier’s cell, Hart’s five-bar inversor, and the eight-bar angle trisector, making explicit four diagram hypotheses with verified counterexamples and documenting a print error in the original edition.

## 8. References {#references}

<ol class="ac-references">
<li id="ref-1">A. B. Kempe. <a href="https://www.gutenberg.org/ebooks/25155">How to Draw a Straight Line: A Lecture on Linkages</a>. London: Macmillan and Co., 1877. (<a href="https://www.gutenberg.org/files/25155/25155-page-images/">page scans</a>; <a href="/zh/translations/kempe-straight-line-1877/">Chinese translation</a>)</li>
<li id="ref-2">C.-N. Peaucellier. Lettre au rédacteur. <em>Nouvelles Annales de Mathématiques</em>, 2e série, 3:414–415, 1864.</li>
<li id="ref-3">H. Hart. On certain conversions of motion. <em>Messenger of Mathematics</em>, 4:82–88, 116–120, 1875.</li>
<li id="ref-4">A. B. Kempe. <a href="https://doi.org/10.1112/plms/s1-7.1.213">On a general method of describing plane curves of the nth degree by linkwork</a>. <em>Proceedings of the London Mathematical Society</em>, s1-7(1):213–216, 1876.</li>
<li id="ref-5">M. Kapovich and J. J. Millson. <a href="https://doi.org/10.1016/S0040-9383(01)00034-9">Universality theorems for configuration spaces of planar linkages</a>. <em>Topology</em>, 41(6):1051–1107, 2002.</li>
<li id="ref-6">L. de Moura and S. Ullrich. <a href="https://doi.org/10.1007/978-3-030-79876-5_37">The Lean 4 theorem prover and programming language</a>. In <em>CADE-28</em>, pp. 625–635, 2021.</li>
</ol>

## Appendix {#appendix}

All reproducible Lean 4 statements, proofs, counterexamples, and figure scripts for this article are open-sourced in the [GitHub Repo](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/Kempe1877). All 28 declarations are collected below by mechanism (collapsed by default; identifiers with a dotted underline link to their definitions).

### Appendix A. Peaucellier’s Cell in Lean 4 {#peaucellier-code}

#### 1. Plane and Peaucellier cell definition

{{< source-code fold="Plane PeaucellierCell" >}}

#### 2. Collinearity of O, C, and P

> From the symmetry of the construction of the cell, O, C, P, all lie in the same straight line. (p. [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png), fig. 7)

{{< source-code fold="PeaucellierCollinear peaucellier_collinear" >}}

#### 3. Constant product OC·OP

> Since OA and AP are constant, OC·OP is always constant, however far or near C and P may be to O. (p. [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png))

{{< source-code fold="PeaucellierProduct peaucellier_product" >}}

#### 4. Straight-line locus of P

> P will describe the straight line PM perpendicular to the line OQ. (p. [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png), figs. 6–7)

{{< source-code fold="PeaucellierStraightLine peaucellier_straight_line" >}}

### Appendix B. Hart’s Cell in Lean 4 {#hart-code}

#### 1. Antiparallelogram and division points

{{< source-code fold="Antiparallelogram O P C' O'" >}}

#### 2. Collinearity of O, C′, P, and O′

> O, C, P, O′ lie in the same straight line. (p. [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png), fig. 12)

{{< source-code fold="HartCollinear hart_collinear" >}}

#### 3. Four equal constant products

> The product OC·OP is constant; similarly it may be shown that O′P·O′C is constant, as also OC·CO′ and OP·PO′. (pp. [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png)–[20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png))

{{< source-code fold="HartProducts hart_products" >}}

#### 4. Five-bar straight-line motion

> We get a five-link straight line motion. (p. [20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png))

{{< source-code fold="HartStraightLine hart_straight_line" >}}

### Appendix C. Reversor and Angle Trisector in Lean 4 {#trisector-code}

#### 1. Complex antiparallelogram, reversor, and trisector definitions

{{< source-code fold="ComplexAntiparallelogram Reversor Trisector" >}}

#### 2. Equal opposite turns of the reversor

> The pointed links rotate with equal velocity in opposite directions. (p. [40](https://www.gutenberg.org/files/25155/25155-page-images/p0040.png), figs. 30–31)

{{< source-code fold="ReversorEqualTurns reversor_equal_turns" >}}

#### 3. Equal successive turns of the trisector

> It has four pointed links radiating from a centre at equal angles. (p. [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png), fig. 32)

{{< source-code fold="TrisectorEqualTurns trisector_equal_turns" >}}

#### 4. Exact angle trisection

> If I open out the two extreme ones to any desired angle, you will see that the two intermediate ones will exactly trisect the angle. (pp. [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png)–[42](https://www.gutenberg.org/files/25155/25155-page-images/p0042.png))

{{< source-code fold="TrisectorTrisects trisector_trisects" >}}
