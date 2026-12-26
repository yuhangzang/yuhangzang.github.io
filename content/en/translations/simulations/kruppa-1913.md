---
title: "Exact Symbolic Reproduction of Kruppa’s Five-Point Sextics (1913) and the 36 = 26 + 10 Intersection Count"
linkTitle: "Kruppa’s Five-Point Sextics (1913)"
description: "Equations (1)–(9) of Kruppa’s 1913 paper as code. Each is set beside the function that computes it and the tests that check it. Kruppa counted the vertex c once and found 11 solutions. In two examples the count comes to 10."
weight: 100
book_number: "S001"
---

In 1913 Erwin Kruppa asked whether two calibrated views of the same five points determine the relative position of the cameras. He reduced the problem to the intersections of two curves of degree six and counted 11 solutions in general. Later work showed that there are 10. This page turns his equations (1)–(9) into code, one at a time, and traces where the extra solution came from.

## How to read this page

The numbering is Kruppa’s. For each item you will find his equation, what it means, the Python code, folded tests, and a note on any difference. Names with a dotted underline in the code link to their definitions. Chapter links go to the [Chinese translation](/zh/translations/kruppa-1913/).

All the formulas are in [equations.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/equations.py), which refers to no particular example. To review the reconstruction, compare that file with the paper.

| | Content | How it is checked |
|:--|:--|:--|
| [K1](#k1) | Eq. (1): tangents from the epipole | Symbolically |
| [K2](#k2) | Eqs. (4)–(4b): four equations | Symbolically, and at a known answer |
| [K3](#k3) | Eqs. (5)–(6b): new variables | Symbolically |
| [K4](#k4) | Eq. (7): the quadratic map Σ | Symbolically |
| [K5](#k5) | Eq. (8): Σ on one side | Symbolically |
| [K6](#k6) | Eq. (9): the two sextics | Exactly, in two examples |
| [K7](#k7) | How often c counts | **Corrects the paper.** Symbolically, and in two examples |
| [K8](#k8) | What to subtract from 36 | **Corrects the paper.** Two examples, modulo a prime |
| [K9](#k9) | The remaining points are solutions | Numerically, in two examples |

The symbolic checks prove polynomial identities, which hold for all values of the letters. Their geometric meaning needs some special cases to be excluded. Kruppa defines the general case as one where no side of any equation is zero, infinite or indeterminate. The notes below say where this matters.

## Four equations

### K1 · Tangents from the epipole, Eq. (1) {#k1}

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). Two tangents run from the epipole to the image of the absolute conic. Eq. (1) gives the points where they meet the line ab. Each δ is a second-order minor of the conic’s matrix, and `k` holds the six of them in the code.

{{< source-code show="minors tangent_form" fold="test_eq1_tangents_from_the_epipole" >}}

**Difference from the paper.** None in the formula. It describes the two tangents only if the epipole is not itself on ab.

### K2 · Removing the scale factors, Eqs. (4)–(4b) {#k2}

$$\frac{d_3x_1-d_1x_3}{d_3x_2-d_2x_3}\cdot\frac{x_2}{x_1} = \frac{d_3'x_1'-d_1'x_3'}{d_3'x_2'-d_2'x_3'}\cdot\frac{x_2'}{x_1'}\tag{4}$$

$$\frac{A_{11}}{A_{12}}\cdot\frac{x_1}{x_2}=\frac{A_{11}'}{A_{12}'}\cdot\frac{x_1'}{x_2'}\tag{4a}$$

$$\frac{A_{22}}{A_{12}}\cdot\frac{x_2}{x_1}=\frac{A_{22}'}{A_{12}'}\cdot\frac{x_2'}{x_1'}\tag{4b}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). Two pencils of seven rays correspond projectively. Removing the scale factors in Eqs. (2) and (3) leaves four equations. The second equation of (4) has e in place of d.

{{< source-code show="eq4 eq4a eq4b" fold="test_eq4_follows_from_eq3 test_eq4_holds_at_the_true_epipoles" >}}

**Difference from the paper.** The code cross-multiplies the fractions. The two forms agree only if no denominator is zero, which is Kruppa’s general case.

### K3 · New variables, Eqs. (5)–(6b) {#k3}

$$x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\tag{5}$$

$$(d_1u_1-d_3u_3)(d_2'u_2'-d_3'u_3') = (d_1'u_1'-d_3'u_3')(d_2u_2-d_3u_3)\tag{6}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). The substitution Φ simplifies all four equations once a common factor is divided out. Eqs. (6a) and (6b) come from (4a) and (4b), and have the form of Eq. (9) in K6.

{{< source-code show="phi eq6 eq6a eq6b" fold="test_eq5_turns_eq4_into_eq6 test_eq4_and_eq6_differ_when_a_coordinate_is_zero" >}}

**Difference from the paper.** None. The common factors of (6a) and (6b) are hard to read in the original print, and the first test confirms the reading used in the translation. The second test gives a case where a coordinate of u is zero, (4) holds and (6) does not. Dividing out the factor is therefore valid only in the general case.

## The two sextics

### K4 · The quadratic map Σ, Eq. (7) {#k4}

$$\begin{aligned}
u_1':u_2':u_3' =\ &\{d_2'e_3'[du]_2[eu]_3-d_3'e_2'[du]_3[eu]_2\}\\
:\ &\{d_3'e_1'[du]_3[eu]_1-d_1'e_3'[du]_1[eu]_3\}\\
:\ &\{d_1'e_2'[du]_1[eu]_2-d_2'e_1'[du]_2[eu]_1\}
\end{aligned}\tag{7}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Both equations (6) are linear in u′. Their solution is Σ, which takes points of the first image to points of the second.

{{< source-code show="bracket sigma" fold="test_eq7_solves_eq6 test_eq7_is_the_only_solution_unless_it_vanishes" >}}

**Difference from the paper.** Slightly more is proved. When Σ(u) is not (0, 0, 0), it is the only solution of (6). At base points such as d̄ and ē it is (0, 0, 0), which is not a point.

### K5 · Σ on the side u₃ = 0, Eq. (8) {#k5}

$$\begin{aligned}
u_1':u_2':u_3' =\ & u_1\,[e_1d_1(e'd')_1u_1+(e_2d_1e_3'd_2'-e_1d_2e_2'd_3')u_2]\\
:\ & u_2\,[e_2d_2(e'd')_2u_2+(e_2d_1e_1'd_3'-e_1d_2e_3'd_1')u_1]\\
:\ & u_1u_2\,[e_2d_1e_1'd_2'-e_1d_2e_2'd_1']
\end{aligned}\tag{8}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Kruppa uses this to find the multiplicities of the curves at the vertices a and b.

{{< source-code show="eq8" fold="test_eq8_is_eq7_on_the_side_u3" >}}

**Difference from the paper.** None in the formula. The condition of K4 applies.

### K6 · The curves A and B, Eq. (9) {#k6}

$$MC' = M'C \quad\text{and}\quad NC' = N'C \tag{9}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Substituting Σ into (6a) and (6b) gives two curves of degree six, A and B. The point we want is one of their intersections. A has a triple point at a and a simple point at b, and B has the reverse. Both have a simple point at c and double points at d̄, ē and p̄.

{{< source-code show="conics" fold="build_kruppa_system test_orders_of_the_sextics_at_the_excluded_points" >}}

**Difference from the paper.** Computed exactly in two examples, not proved in general. The multiplicity at p̄ is not computed separately. Only its share of four in the count of K8 is checked.

## Counting the intersections

### K7 · The vertex c counts twice {#k7}

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Kruppa shows that c is a simple point of each curve and counts one intersection. The first half is right. The second overlooks that the curves can be **tangent** at c.

Expanding both curves at c shows that their linear terms are opposite:

$$A(c)=B(c)=0,\qquad \frac{\partial(A+B)}{\partial u_1}\Big|_c=\frac{\partial(A+B)}{\partial u_2}\Big|_c=0.$$

Opposite linear terms give the same tangent, so the intersection counts at least twice. This step holds for all values of the letters. Whether it counts exactly twice depends on the quadratic terms.

{{< source-code show="prove_universal_tangency_at_c has_simple_tangency_at_c" fold="test_kruppas_argument_at_c_stops_at_one_curve test_layer1_universal_tangency_at_c test_tangency_requires_a_nonzero_quadratic_difference" >}}

**Difference from the paper.** Corrects it. If c is an isolated intersection and both curves are smooth there, the multiplicity is at least two. In both examples it is exactly two. Faugeras and Maybank (1990) identified the missing count.

### K8 · 36 − 26 = 10 {#k8}

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Two curves of degree six meet in 36 points. Kruppa removes 25 and is left with 11. The program reaches the same account by elimination, except in the row for c.

| Intersections | Kruppa | Program |
|:--|:--:|:--:|
| Vertex a | 3 | 3 |
| Vertex b | 3 | 3 |
| Vertex c | **1** | **2** |
| Base points d̄, ē, p̄ | 12 | 12 |
| Other points on the conic C | 6 | 6 |
| Removed | **25** | **26** |
| Left | **11** | **10** |

{{< source-code fold="verify_resultant_decomposition_mod_p test_layer3_exact_bezout_36_equals_26_plus_10" >}}

**Difference from the paper.** Corrects it. The program computes degrees of a resultant, for two examples, modulo the prime 1000003. For a proof that there are ten solutions in general, see Demazure (1988).

### K9 · The ten remaining points are solutions {#k9}

[Chapter 9](/zh/translations/kruppa-1913/intersections/). To avoid testing Kruppa’s equations against themselves, a separate modern five-point solver uses none of the formulas above. Its ten epipoles are distinct, lie on both curves, and are not among the removed points. One of them is the true answer known in advance.

{{< source-code fold="solve_essential_matrix_10 test_ten_modern_epipoles_are_not_excluded_points test_layer4_numerical_epipole_substitution test_layer2_exact_rational_ground_truth" >}}

**Difference from the paper.** This is a floating-point computation, not a proof.

## Examples and deliberate mistakes

Both examples use rational numbers. The cameras and the five points are given in advance, so the true answer is known and must satisfy the equations exactly. See [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py).

The tests below introduce one mistake each and confirm that the result goes wrong.

{{< source-code fold="test_a_wrong_match_moves_the_curves_off_the_true_epipole test_a_sign_error_in_any_minor_is_caught test_default_cayley_direction" >}}

## Not reproduced

- A general proof that there are ten solutions.
- The step from epipoles to camera positions. Each pair of epipoles allows two orientations, which is where Kruppa’s 22 in Theorem 1 comes from. Ten pairs give 20.
- Theorem 2 and its 24 solutions.
- The six-point problem that Kruppa left open.

## Run it yourself

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

`tests/test_correspondence.py` checks that the formulas, the tests and the [comparison table](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/README.md) correspond.

## References

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948. (Chinese translation: [《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)).
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. The layout follows Terence Tao’s [Lean companion to *Analysis I*](https://teorth.github.io/analysis/).
