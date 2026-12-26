---
title: "Lean 4 Formalization of Kempe’s Straight-Line Linkages and Angle Trisector (1877)"
linkTitle: "Kempe’s Linkages (1877)"
description: "Lean 4 and Mathlib4 formalizations of the three landmark linkage theorems in A. B. Kempe’s How to Draw a Straight Line (1877): the Peaucellier–Lipkin seven-bar straight-line linkage (both positive and negative cells), Hart’s four-bar inversor derived solely from bar lengths and the non-parallelogram condition, and Kempe’s nested antiparallelogram angle doubler and trisector."
weight: 100
book_number: "F001"
---

## Introduction

In 1877 the English mathematician Alfred Bray Kempe published *How to Draw a Straight Line: A Lecture on Linkages* (Chinese translation in this series: [《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/)), explaining how pin-jointed bars rotating about fixed pivots can trace an exact straight line without presupposing a straightedge—and how nested linkages can trisect any angle, solving mechanically what straightedge and compass cannot.

Written for a lecture audience, Kempe’s proofs rely on visual symmetry and leave non-degeneracy and branch conditions implicit (such as collapsed rhombuses or the uncrossed parallelogram branch of a four-bar linkage). This work formalizes all three core theorem groups in **Lean 4 / Mathlib4** inside the companion repository [yuhangzang/classics-lean4](https://github.com/yuhangzang/classics-lean4).

## Related Work

Mathlib4 provides general sphere/circle inversion (`Mathlib.Geometry.Euclidean.Inversion.Basic`, `EuclideanGeometry.inversion`) and proves that inversion maps a sphere through the center to a hyperplane (`ImageHyperplane`, `AffineSubspace.perpBisector`). However, across Lean 4 / Mathlib4, Coq / GeoCoq, and the Isabelle Archive of Formal Proofs, no standalone formal library previously covered the Peaucellier–Lipkin cell, Hart’s four-bar inversor, or Kempe’s angle trisector (prior automated-geometry studies used Peaucellier mainly as a Gröbner-basis benchmark rather than a reusable proof-assistant library).

Our formalization links Peaucellier’s cell and Hart’s inversor directly to Mathlib4’s `EuclideanGeometry.inversion` and `perpBisector`, while proving the crossed antiparallelogram branch characterization and complex closed-form identities from scratch.

## Formalized Modules and Main Theorems

All source files live in [ClassicsLean4/Kempe1877/](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/Kempe1877), mirroring Chapters 3, 4, and 6 of Kempe (1877):

| Module | Companion Chapter (ZH) | Main Theorems |
|:--|:--|:--|
| [Peaucellier.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Peaucellier.lean) | [Ch. 3 · Peaucellier’s Seven Bars](/zh/translations/kempe-straight-line-1877/peaucellier/) | `midpoint_eq`, `inner_eq`, `mul_dist_eq`, `eq_inversion`, `mem_perpBisector`, `inner_tracer_eq` |
| [Hart.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Hart.lean) | [Ch. 4 · Four Bars Are Enough](/zh/translations/kempe-straight-line-1877/four-bars/) | `C_sub_A_eq_smul_u`, `hart_inner_eq`, `hart_eq_inversion`, `hart_mem_perpBisector`, `hart_straight_line` |
| [Trisector.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Trisector.lean) | [Ch. 6 · Trisecting an Angle](/zh/translations/kempe-straight-line-1877/trisection/) | `E_eq`, `pinned_point_eq_mul`, `kempe_angle_doubler`, `kempe_angle_trisector`, `kempe_internal_trisection` |

### Peaucellier–Lipkin Seven-Bar Linkage {#peaucellier}

In `Plane := EuclideanSpace ℝ (Fin 2)`, we define a non-degenerate Peaucellier cell (`OA = OB = L`, rhombus `ACBP` of side `r`, `A ≠ B`, `C ≠ P`) with no coordinate assumptions:

1. Both diagonals share the same midpoint (`C + P = A + B`), yielding the signed inversion invariant
   $$\langle C - O,\ P - O\rangle = L^2 - r^2,\qquad |OC|\cdot|OP| = |L^2 - r^2|.$$
2. For \(L > r\) and \(C \ne O\), the tracer equals `EuclideanGeometry.inversion O √(L² - r²) C`; driving \(C\) along a circle through \(O\) centered at \(Q \ne O\) places \(P\) strictly on `perpBisector O (inversion O √(L² - r²) Q)` via Mathlib’s `inversion_mem_perpBisector_inversion_iff`.
3. The unified equation `inner_tracer_eq` establishes \(\langle P - O, Q - O\rangle = (L^2 - r^2)/2\), covering both the standard positive cell (\(L > r\), Figs. 5–7) and Kempe’s compact negative cell (\(L < r\), Fig. 9).

### Hart’s Four-Bar Inversor {#hart}

Solely from the four bar lengths (\(AB = CD = a\), \(AD = CB = b\)), \(B \ne D\), and the non-parallelogram condition \(A + C \ne B + D\), coordinate-free inner-product algebra proves:

1. The diagonal \(AC\) is strictly parallel to \(BD\) (`C_sub_A_eq_smul_u`):
   $$C - A = -\frac{a^2 - b^2}{2\|u\|^2}\,u,\qquad u = \tfrac{1}{2}(D - B).$$
2. Taking proportional points \(O(t), P(t), C'(t), O'(t)\) at any ratio \(t \in \mathbb{R}\) on the four bars guarantees collinearity and **Hart’s inversion identity** (`hart_inner_eq`):
   $$\langle C'(t) - O(t),\ P(t) - O(t)\rangle = t(1 - t)(b^2 - a^2).$$
3. For \(0 < t < 1\) and \(a^2 < b^2\), \(P(t)\) equals Mathlib’s circle inversion of \(C'(t)\) centered at \(O(t)\) with radius \(\sqrt{t(1-t)(b^2 - a^2)}\), yielding Hart’s five-bar straight-line theorems (`hart_mem_perpBisector`, `hart_straight_line`).

### Kempe’s Angle Doubler and Trisector {#trisector}

Placing the shared pivot at \(0 \in \mathbb{C}\), any crossed antiparallelogram \((0, A, E, B)\) (\(\|A\| = \|E - B\| = a\), \(\|B\| = \|E - A\| = b\), \(A \ne B\), \(E \ne A + B\)) obeys the exact complex closed form (`E_eq`):

$$E = \frac{a^2 - b^2}{\overline{A} - \overline{B}}.$$

Pinning \(F\) on bar \(BE\) at ratio \(b^2 / a^2\) forces \(F = (B / A)E\) (`pinned_point_eq_mul`). Nesting a second similar antiparallelogram \((0, B, F, C)\) (\(ac = b^2\)) yields \(C / B = B / A\) (**Kempe’s angle doubler**, `kempe_angle_doubler`), and nesting a third (\(bd = c^2\)) yields \(D / C = C / B = B / A\) and \(D / A = (B / A)^3\) (`kempe_angle_trisector`).

Complex ratios record turns modulo one revolution. Three successive \(90^\circ\) turns accumulate to \(270^\circ\), yet the smaller angle between the outer bars is only \(90^\circ\). We therefore need a bound on each turn.

Let \(\theta=\arg(B/A)\) be the principal signed turn between successive bars. If \(0<|\theta|<\pi/3\), three steps cover less than half a revolution in either direction. Writing \(\alpha=\arg(D/A)\), `kempe_internal_trisection` derives \(\arg(B/A)=\alpha/3\) and \(\arg(C/A)=2\alpha/3\) from the ratios above. Thus \(OB\) and \(OC\) trisect the smaller angle between \(OA\) and \(OD\).

## Reproduction

Clone the repository and run `lake exe cache get && lake build` to rebuild all proofs locally. `#print axioms` on the seven main theorems reports only Lean’s standard axioms `[propext, Classical.choice, Quot.sound]`.

## Conclusion

This formalization turns the three landmark geometric linkage proofs of Kempe’s *How to Draw a Straight Line* (1877) into machine-checked Lean 4 / Mathlib4 theorems, connecting primary-source translation, interactive browser demonstration, and formal verification in one loop.

## References

1. Kempe, A. B. (1877). *How to Draw a Straight Line: A Lecture on Linkages*. London: Macmillan and Co. (Chinese translation: [《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/)).
2. Hart, H. (1875). On certain conversions of motion. *Messenger of Mathematics*, 4, 82–88, 116–120.
3. Kudryashov, Y. (2022–2023). `Mathlib.Geometry.Euclidean.Inversion.Basic` & `ImageHyperplane`, in *Mathlib4*.
4. Zang, Y. (2026). *Classics in Lean 4* (`classics-lean4`). GitHub repository: https://github.com/yuhangzang/classics-lean4
