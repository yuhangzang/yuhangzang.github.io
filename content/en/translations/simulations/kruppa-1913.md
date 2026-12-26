---
title: "Exact Symbolic Reproduction of Kruppa’s Five-Point Sextics (1913) and the 36 = 26 + 10 Intersection Count"
linkTitle: "Kruppa’s Five-Point Sextics (1913)"
description: "Exact rational reproduction of Erwin Kruppa’s 1913 Equations (1)–(9) over Q, universal symbolic proof that grad A(c) + grad B(c) = 0 at c = (0, 0, 1), exact degree-36 resultant decomposition 36 = 26 + 10 over finite fields, and 1-to-1 bijection against an independent modern Demazure/Nistér ten-solution essential-matrix solver."
weight: 100
book_number: "S001"
---

## Introduction

In December 1913, Erwin Kruppa published *Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung* (Chinese translation in this series: [《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)), reducing calibrated two-view relative orientation from five point correspondences to the intersections of two degree-6 curves \(A = 0\) and \(B = 0\).

By Bézout’s theorem, two sextics meet in \(6 \times 6 = 36\) points. Kruppa discarded the vertices of the fundamental triangle \(a, b, c\) (counting \(3 + 3 + 1 = 7\)), the three base points \(\bar d, \bar e, \bar p\) of the quadratic transformation \(\Sigma\) (counting \(4 + 4 + 4 = 12\)), and six remaining points on the conic \(C\), subtracting 25 extraneous intersections to conclude that the problem admits 11 solutions in general.

This work reproduces Kruppa’s 1913 Equations (1)–(9) verbatim in exact rational arithmetic over \(\mathbb{Q}\) inside [yuhangzang/classics-sim](https://github.com/yuhangzang/classics-sim), pinpoints the missing extraneous intersection symbolically, and checks all 10 genuine solutions one-to-one against an independent modern essential-matrix solver.

## Related Work

That calibrated five-point relative pose has generically **10** complex solutions rather than Kruppa’s 11 is a well-established result in algebraic and multi-view geometry:

- **Demazure (1988)** proved on the essential-matrix variety that the cubic constraints have degree 10;
- **Faugeras & Maybank (1990)** and **Maybank (1993)** revisited Kruppa’s projective derivation and identified the shared tangent of \(A\) and \(B\) at \(c = (0, 0, 1)\), raising its intersection multiplicity from 1 to 2 (\(7 \to 8\), \(25 \to 26\), \(11 \to 10\));
- **Nistér (2004)** introduced the widely used practical ten-degree polynomial solver for the five-point essential matrix.

Rather than claiming novelty for the multiplicity correction, this project turns Kruppa’s purely hand-derived 1913 equations—published without diagrams or worked numerical examples—into an exact, executable symbolic reproduction linked directly to modern five-point verification.

## Reproduction and Four-Layer Verification

All code lives in [classics_sim/kruppa1913/](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913):

| Module | Companion Reference | Role |
|:--|:--|:--|
| [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py) | Calibrated two-view geometry | Builds exact rational rotations \(R \in SO(3,\mathbb{Q})\) via Cayley parameterization and rational image rays |
| [sextics.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/sextics.py) | Kruppa Eqs. (1)–(9) ([Ch. 9](/zh/translations/kruppa-1913/intersections/)) | Constructs \(\Phi_1, \Phi_2\), \(\Sigma\), and sextics \(A, B\) over \(\mathbb{Q}\); runs universal tangency proof and modular resultant factorization |
| [essential.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/essential.py) | Demazure (1988) / Nistér (2004) | Independently solves the essential-matrix cubics and maps all 10 complex epipoles into Kruppa coordinates |

Four independent verification layers cross-check the implementation:

### Layer 1: Universal Symbolic Tangency Proof at c = (0, 0, 1)

Keeping all 24 parameters (\(d_i, e_i, d'_i, e'_i, \delta_i, \delta'_i, \delta_{ij}, \delta'_{ij}\)) purely symbolic, `prove_universal_tangency_at_c()` expands Eqs. (6a), (6b), and (7) around \(c = (0,0,1)\) and proves identically:

$$A(c) \equiv 0,\qquad B(c) \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_1}\Big|_c \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_2}\Big|_c \equiv 0.$$

Thus \(\nabla A(c) = -\nabla B(c)\) for every generic five-point configuration: \(A\) and \(B\) always share the same tangent line at \(c\), giving intersection multiplicity **2** rather than Kruppa’s 1.

### Layer 2: Exact Rational Ground-Truth Injection (`0/1` Residual)

Generating calibrated stereo pairs with rational Cayley rotations \(R = (I - [s]_\times)(I + [s]_\times)^{-1} \in SO(3,\mathbb{Q})\) and five rational 3D points, direct evaluation over \(\mathbb{Q}\) yields exact zeros:

$$\deg(A) = \deg(B) = 6,\qquad \Sigma(\bar o_{\text{true}}) \times \bar o'_{\text{true}} = \mathbf{0},\qquad A(\bar o_{\text{true}}) = 0,\qquad B(\bar o_{\text{true}}) = 0.$$

### Layer 3: Exact Degree-36 Resultant Decomposition (`36 = 26 + 10`)

Under a generic projective coordinate change, factoring the resultant of \(A\) and \(B\) over \(\mathbb{F}_p\) (\(p = 1000003\)) across two independent generic scenes accounts for all 36 intersections without remainder:

| Intersection Locus | Kruppa (1913) | Exact Resultant | Geometric Reason |
|:--|:--:|:--:|:--|
| Triangle vertex \(a(1,0,0)\) | 3 | 3 | Triple point of \(A\), simple point of \(B\) |
| Triangle vertex \(b(0,1,0)\) | 3 | 3 | Simple point of \(A\), triple point of \(B\) |
| Triangle vertex \(c(0,0,1)\) | **1** | **2** | Simple on both, universally tangent (\(\nabla A(c) + \nabla B(c) \equiv 0\)) |
| Base points \(\bar d, \bar e, \bar p\) of \(\Sigma\) | 12 | 12 | Double point on both sextics (\(4 + 4 + 4\)) |
| Remaining points on conic \(C\) | 6 | 6 | \(C \cap C'\) minus \(a, b\) |
| **Total Extraneous** | **25** | **26** | |
| **Genuine Solutions** | **11** | **10** | Includes exact injected ground truth \(\bar o_{\text{true}}\) |

### Layer 4: 1-to-1 Bijection with the Modern Ten-Solution Essential-Matrix Solver

Independently of Kruppa’s equations, `solve_essential_matrix_10()` computes the 4D nullspace \(E = xE_1 + yE_2 + zE_3 + E_4\) of the five epipolar equations and solves the 10 Demazure/Nistér cubics via \(10 \times 20\) Macaulay elimination and a \(10 \times 10\) action matrix. Mapping all 10 right-nullspace epipoles back through \(\Phi_1\) verifies:

- All 10 complex epipoles are pairwise distinct and satisfy \(A(u) = B(u) = 0\) with relative residual \(< 10^{-10}\);
- The set recovers the exact injected ground-truth epipole within projective error \(< 10^{-11}\).

## Reproduction

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

## Conclusion

Combining exact rational construction, a universal symbolic tangency identity, full degree-36 modular resultant accounting, and an independent modern essential-matrix cross-check turns Kruppa’s 1913 algebraic derivation from `36 - 25 = 11` to `36 - 26 = 10` into runnable, inspectable code alongside the primary-source translation.

## References

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948. (Chinese translation: [《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)).
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. Zang, Y. (2026). *Executable Classics* (`classics-sim`). GitHub repository: https://github.com/yuhangzang/classics-sim
