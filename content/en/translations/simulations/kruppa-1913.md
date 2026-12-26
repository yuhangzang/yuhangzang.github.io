---
title: "Exact Symbolic Reproduction of Kruppa’s Five-Point Sextics (1913) and the 36 = 26 + 10 Intersection Count"
linkTitle: "Kruppa’s Five-Point Sextics (1913)"
description: "We reconstruct Kruppa’s 1913 five-point sextics over the rationals, derive a first-order identity at c, check second-order contact and the projected degree count 36 = 26 + 10 in two examples, and numerically substitute ten epipoles from an independent modern solver."
weight: 100
book_number: "S001"
---

## Introduction

In December 1913, Erwin Kruppa published *Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung* (Chinese translation in this series: [《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)), reducing calibrated two-view relative orientation from five point correspondences to the intersections of two degree-6 curves \(A = 0\) and \(B = 0\).

By Bézout’s theorem, two sextics meet in \(6 \times 6 = 36\) points. Kruppa discarded the vertices of the fundamental triangle \(a, b, c\) (counting \(3 + 3 + 1 = 7\)), the three base points \(\bar d, \bar e, \bar p\) of the quadratic transformation \(\Sigma\) (counting \(4 + 4 + 4 = 12\)), and six remaining points on the conic \(C\), subtracting 25 extraneous intersections to conclude that the problem admits 11 solutions in general.

[yuhangzang/classics-sim](https://github.com/yuhangzang/classics-sim) reconstructs both sextics from Kruppa’s Equations (1)–(9). Why should \(c\) count twice when each curve is smooth there? Do the epipoles computed independently by a modern solver satisfy the original equations?

## Related Work

That calibrated five-point relative pose has generically **10** complex solutions rather than Kruppa’s 11 is a well-established result in algebraic and multi-view geometry:

- **Demazure (1988)** proved on the essential-matrix variety that the cubic constraints have degree 10;
- **Faugeras & Maybank (1990)** and **Maybank (1993)** revisited Kruppa’s projective derivation and identified the shared tangent of \(A\) and \(B\) at \(c = (0, 0, 1)\), raising its intersection multiplicity from 1 to 2 (\(7 \to 8\), \(25 \to 26\), \(11 \to 10\));
- **Nistér (2004)** introduced the widely used practical ten-degree polynomial solver for the five-point essential matrix.

The construction, local intersection tests and modular elimination use exact arithmetic. The independent modern solver uses floating-point arithmetic, with residuals and projective distances as accuracy checks.

## Reproduction and Four-Layer Verification

All code lives in [classics_sim/kruppa1913/](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913):

| Module | Companion Reference | Role |
|:--|:--|:--|
| [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py) | Calibrated two-view geometry | Builds exact rational rotations \(R \in SO(3,\mathbb{Q})\) via Cayley parameterization and rational image rays |
| [sextics.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/sextics.py) | Kruppa Eqs. (1)–(9) ([Ch. 9](/zh/translations/kruppa-1913/intersections/)) | Constructs \(\Phi_1, \Phi_2\), \(\Sigma\), and sextics \(A, B\) over \(\mathbb{Q}\); runs universal tangency proof and modular resultant factorization |
| [essential.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/essential.py) | Demazure (1988) / Nistér (2004) | Independently solves the essential-matrix cubics and maps all 10 complex epipoles into Kruppa coordinates |

The four steps below check the symbolic identity, a known pose, the projected degree count and the outputs of the modern solver.

### Layer 1 · A First-Order Identity at c

Keeping all 24 parameters (\(d_i, e_i, d'_i, e'_i, \delta_i, \delta'_i, \delta_{ij}, \delta'_{ij}\)) purely symbolic, `prove_universal_tangency_at_c()` expands Eqs. (6a), (6b), and (7) around \(c = (0,0,1)\) and proves identically:

$$A(c) \equiv 0,\qquad B(c) \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_1}\Big|_c \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_2}\Big|_c \equiv 0.$$

These identities hold for the original equations. When both curves are smooth at \(c\) and their intersection is isolated, opposite nonzero gradients imply a shared tangent and intersection multiplicity **at least two**. The first derivatives alone cannot exclude higher-order contact.

In the chart \(u_3=1\), clearing denominators separately may rescale the gradients. `has_simple_tangency_at_c()` checks that they are nonzero and proportional, then takes a linear combination of the equations that cancels their linear terms. The quadratic term along the common tangent is nonzero in both rational examples below. This establishes multiplicity **exactly two** at \(c\) in those examples.

### Layer 2: Exact Rational Ground-Truth Injection (`0/1` Residual)

Let \(S=[s]_\times\), so \(Sv=s\times v\). We use \(R=(I-S)^{-1}(I+S)\) and camera coordinates \(X_2=RX_1+t\), with \(s=(1/2,-1/5,1/3)\) in the default scene. Transforming the known epipoles by \(\Phi_1,\Phi_2\) and evaluating the equations over the rationals gives

$$\begin{gathered}\deg(A) = \deg(B) = 6,\qquad \Sigma(\bar o_{\text{true}}) \times \bar o'_{\text{true}} = \mathbf{0},\\ A(\bar o_{\text{true}}) = 0,\qquad B(\bar o_{\text{true}}) = 0.\end{gathered}$$

### Layer 3: Exact Degree-36 Resultant Decomposition (`36 = 26 + 10`)

For both rational scenes we apply the same projective coordinate change and factor the resultant over \(\mathbb{F}_p\) at \(p=1000003\). The table groups contributions to the projected degree using known projections and common factors. Distinct points can share a projection, so a local multiplicity needs a separate check.

| Locus | Kruppa | Degree share | Explanation |
|:--|:--:|:--:|:--|
| Vertex \(a(1,0,0)\) | 3 | 3 | Triple point of \(A\), simple point of \(B\) |
| Vertex \(b(0,1,0)\) | 3 | 3 | Simple point of \(A\), triple point of \(B\) |
| Vertex \(c(0,0,1)\) | **1** | **2** | Local check in Layer 1 |
| Base points \(\bar d, \bar e, \bar p\) of \(\Sigma\) | 12 | 12 | Double point on both sextics (\(4 + 4 + 4\)) |
| Remaining points on conic \(C\) | 6 | 6 | \(C \cap C'\) minus \(a, b\) |
| **Total Extraneous** | **25** | **26** | |
| **Residual degree** | **11** | **10** | Includes the known projection |

### Layer 4 · Numerical Substitution of Ten Epipoles

For the default scene, `solve_essential_matrix_10()` computes the four-dimensional nullspace of the five epipolar equations. In the affine chart \(E=xE_1+yE_2+zE_3+E_4\), it solves the cubic constraints by \(10\times20\) Macaulay elimination and a \(10\times10\) action matrix eigendecomposition. `cross_check_epipoles()` maps the right null vectors back through \(\Phi_1\) and checks two numerical conditions.

- The ten complex epipoles have minimum pairwise projective separation above \(10^{-3}\) and relative residuals below \(10^{-10}\) on both sextics.
- One lies within projective distance \(10^{-11}\) of the known epipole.

The test substitutes the modern solver’s outputs into Kruppa’s equations. It does not independently enumerate the remaining complex intersections or establish a bijection between the two solution sets.

## Reproduction

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

## Conclusion

Both examples reproduce the correction from \(36-25=11\) to \(36-26=10\). The local quadratic test explains why \(c\) counts twice, and the modular resultant accounts for the projected degree. In the default scene all ten epipoles from the independent solver also pass numerical substitution.

## References

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948. (Chinese translation: [《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)).
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. Zang, Y. (2026). *Executable Classics* (`classics-sim`). GitHub repository: https://github.com/yuhangzang/classics-sim
