---
title: "Formalizing the Kruppa–Demazure Bridge: From Epipolar Sextics to Essential-Matrix Cubics"
linkTitle: "Formalizing the Kruppa–Demazure Bridge"
description: "Machine-checked Lean 4 and Mathlib4 proofs of the denominator-free commutative-ring bridge from Kruppa’s 1913 epipolar sextics to Demazure’s 1988 cubic essential-matrix equations, accompanied by four verified boundary counterexamples (including characteristic 2) and exact ten-solution certificates."
body_class: "ac-numbered-equations"
weight: 5
---

## 1. Two Routes Seventy-Five Years Apart: What Algebraic Conditions Govern Each Step? {#background}

For the calibrated [five-point relative pose problem](https://en.wikipedia.org/wiki/Eight-point_algorithm#Using_fewer_than_eight_points) in two-view geometry, two classical algebraic formulations stand 75 years apart. In 1913, Erwin Kruppa [[1]](#ref-1) applied a reciprocal coordinate transformation \(x=\Phi(u)\) to the epipoles and reduced the problem to intersecting two plane sextic curves \(A=0\) and \(B=0\). In 1988, Michel Demazure [[2]](#ref-2) bypassed epipoles and coordinate triangles altogether, analyzing the determinant and nine cubic equations of the \(3\times3\) [essential matrix](https://en.wikipedia.org/wiki/Essential_matrix) \(E\) to prove that a generic five-point configuration admits exactly 10 projective essential matrices (20 camera poses).

In the companion note [*Kruppa’s Five-Point Problem Revisited*](/blog/math/kruppa-1913/) [[7]](#ref-7), we observed that Kruppa’s three quadratic forms \(M,N,C\) assemble into a single \(2\times2\) [Gram matrix](https://en.wikipedia.org/wiki/Gram_matrix), simultaneously explaining the universal tangency at the spurious vertex \(c\) discovered symbolically by Faugeras and Maybank [[3]](#ref-3) and embedding the two sextics \(A,B\) directly into Demazure’s cubic matrix polynomial. Yet a pen-and-paper derivation tacitly assumes real or complex numbers, invertible camera frames, and epipoles away from the coordinate-triangle sides. Translating the entire derivation into the interactive theorem prover [Lean 4](https://lean-lang.org/) brings a concrete structural question into focus:

> **What sufficient algebraic conditions guarantee each step of the bridge between Kruppa’s epipolar sextics and Demazure’s essential-matrix cubics, and how does omitting a condition cause the general implication to fail?**

{{< fig num="1" src="/imgs/translation/kruppa-demazure/bridge-overview-en.svg" link="/imgs/translation/kruppa-demazure/bridge-overview-en.svg" caption="Formalized bridge between Kruppa (1913) and Demazure (1988) and its four sufficiency boundaries (click to open full SVG). The top 2×2 flow shows the bidirectional algebraic bridge proved in Lean 4; the four cards below show the machine-verified counterexamples in Examples.lean triggered when each condition is omitted." alt="Fig. 1. Stacked diagram: top 2x2 flow connects Kruppa's 1913 equations, reciprocal coordinates and map Σ, the adjugate 2x2 Gram matrix, and Demazure's 1988 cubics; bottom 2x2 grid shows four counterexample cards when each condition is dropped." />}}

As summarized in [Fig. 1](#fig-1), proving all fourteen core claims under Lean 4’s three standard axioms clarifies both the algebraic structure and its exact scope:
1. **Replacing frame inverses by adjugates removes \(\det H\ne0\) and \(\Delta\)**: writing \(L=H^{-\top}D_uW\) in the previous note required invertible camera frames and carried scalar factors \(\Delta\Delta'\). Redefining \(\widehat L=\operatorname{adj}(H)^\top D_uW\) makes both \(\widehat L^\top\widehat L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\) and the Demazure cubic factorization hold **without division over any commutative ring `CommRing R` and for any \(3\times3\) matrix \(H\)**—covering singular frames and quotient rings with zero divisors directly;
2. **Pairing each step’s sufficient conditions with verified boundary counterexamples (including characteristic 2)**: formalization makes three implicit reduction conditions in Kruppa’s 1913 paper explicit (nonzero coordinates, non-base points, and non-vanishing denominator conics), and highlights a field-characteristic condition invisible over \(\mathbb{R}\) or \(\mathbb{C}\): **cancelling the off-diagonal factor \(2\) to recover \(A=B=0\) from Demazure’s cubics requires \(\operatorname{char} K\ne2\)**, illustrated by an explicit counterexample over \(\mathbb{F}_2\) with invertible camera frames where Demazure’s cubics vanish while \(A=B=1\ne0\);
3. **Offline symbolic certificate generation with independent Lean kernel verification**: exact symbolic computation is used offline to produce rational sample points, integer Bézout multipliers, and cubic-reduction weights, which Lean 4’s kernel then verifies independently by pure ring arithmetic (requiring neither floating-point root-finding nor trust in an external CAS)—certifying both the 10 distinct real roots of Faugeras and Maybank’s 80-digit integer decic (1990, Table 1) and unique representative coverage (`∃! i`) of all complex essential-matrix solutions on a calibrated stereo scene by 10 Kruppa-constructed representatives.

## 2. Explicit Conditions for Kruppa’s Reductions and Expansion-Free Tangency at c {#reduction-and-tangency}

Kruppa’s 1913 derivation picks the first three matched image rays as coordinate triangles \(abc\) and \(a'b'c'\), writes four projective cross-ratio equations for the epipoles \(x,x'\) (Eqs. (4), (4a), (4b)), substitutes \(x=\Phi(u)=(u_2u_3,u_3u_1,u_1u_2)\), and divides out coordinate factors to obtain the bilinear cross-ratio equation (6) alongside the two sextics \(A=MC'-M'C\) and \(B=NC'-N'C\).

Because field division in Lean 4 is a total function (`a / 0 = 0`), we cross-multiply Eqs. (4), (4a), (4b) into polynomial form so that all nonzero-denominator assumptions remain explicit in the theorem statements (machine-checked proofs in [Appendix A](#reduction-code)), establishing the ring identities:

$$\begin{aligned}
\Phi(\Phi(u)) &= (u_1u_2u_3)\,u,\\
\operatorname{eq4}\bigl(d,d',\Phi(u),\Phi(u')\bigr) &= (u_1u_2u_3)(u'_1u'_2u'_3)\,\operatorname{eq6}(d,d',u,u'),\\
\operatorname{eq4a}\bigl(k,k',\Phi(u),\Phi(u')\bigr) &= -(u_1^2u_2u_3\,u'^{2}_1u'_2u'_3)\,A(u,u'),\\
\operatorname{eq4b}\bigl(k,k',\Phi(u),\Phi(u')\bigr) &= -(u_1u_2^2u_3\,u'_1u'^{2}_2u'_3)\,B(u,u').
\end{aligned}\tag{1}$$

Equation (1) makes Kruppa’s informal cancellation transparent: over any integral domain, whenever \(u_1u_2u_3\ne0\) and \(u'_1u'_2u'_3\ne0\), the cross-multiplied original system and the reduced system are **equivalent**; if the nonzero-coordinate condition is omitted—for instance at \(d=d'=(1,1,1)\), \(u=(0,1,1)\), \(u'=(1,2,1)\)—the cancelled factor vanishes so Eq. (4) evaluates to \(0\) whereas reduced Eq. (6) evaluates to \(-1\ne0\).

Solving the two equations (6) from the fourth and fifth point pairs for \(u'=\Sigma(u)\) similarly separates existence, uniqueness, and base-point degeneracy:
- **Universal cross-product factorization**: writing \(X,Y\) for the linear coefficient matrices of Eq. (6) in \(u'\), \(\Sigma(u)=(Xu)\times(Yu)\) unconditionally solves both equations (6) over any commutative ring, and the matrix pencil satisfies \(\det(sX+tY)=st(gs+ht)\);
- **Proving \(\Sigma(\bar p)=0\) over any commutative ring without expanding a degree-36 polynomial**: alongside the division-free reciprocals \(\Phi(d)\) and \(\Phi(e)\), taking the cross product of the first two rows of the singular pencil member \(M=hX-gY\) defines Sturm’s third base point \(\bar p\). Expanding \(\Sigma(\bar p)\) directly in 12 indeterminate coordinates produces tens of thousands of degree-36 monomials. Instead, we prove \(\Sigma(\bar p)=0\) in 10 lines with zero polynomial expansion over the free integral domain \(\mathbb{Z}[X_1,\dots,X_{12}]\) by case-splitting on \(h=0\) and \(g=0\), and transfer the identity via the universal evaluation ring homomorphism to **every commutative ring**, including rings with zero divisors (`sigma_thirdBasePoint` in Appendix A);
- **Base points remove uniqueness of \(u'\)**: over a field, \(\Sigma(u)\ne0\) uniquely fixes the projective class of \(u'\); at a base point such as \(u=\Phi(d)=(1,1,1)\), \(\Sigma(u)=(0,0,0)\) makes \(A=B=0\) trivially while the two linear equations in \(u'\) drop rank, admitting non-proportional solutions \(u'_1=(1,1,1)\) and \(u'_2=(4,1,0)\) (`base_point_non_uniqueness`).

At the corner \(c=(0:0:1)\) (the origin of the affine chart \(u=(u_1,u_2,1)\)), formalization separates first-order gradient cancellation from smoothness and second-order contact ([Appendix B](#tangency-code)):
1. **Unconditional gradient cancellation (`UniversalTangencyAtC`)**: using the \(u_3\)-free quadratic \(Q=M+N-2C=\delta_{23}u_1^2+2\delta_3u_1u_2+\delta_{13}u_2^2\), we have \(A+B=QC'-Q'C\) over every commutative ring. Along any ray \((tv_x,tv_y,1)\) through \(c\), the first two coordinates of \(\Sigma\) factor out \(t\), so both \(Q\) and \(Q'\circ\Sigma\) factor out \(t^2\), giving an explicit remainder \(R(t)\) without expanding either sextic:
$$A(tv_x,tv_y,1)+B(tv_x,tv_y,1)=t^2\cdot R(t),\tag{2}$$
so constant and linear terms cancel identically in every direction (\(\nabla A(c)+\nabla B(c)=0\));
2. **Smoothness and second-order contact witness (`SimpleTangencyWitnessAtC`)**: asserting that two smooth curves are tangent with multiplicity 2 further requires nonzero gradients and a nonzero quadratic remainder along the common tangent. On the integer witness \(H_1=I_3\), \(H_2=\bigl(\begin{smallmatrix}1&0&-1\\-1&1&1\\0&0&1\end{smallmatrix}\bigr)\), \(d=d'=(1,1,1)\), \(e=e'=(1,2,3)\), the raw cross product gives \(\Sigma(x,y,1)=(-x+4y-3)(x,y,1)\), taking the nonzero value \((0,0,-3)\) at \(c\); transversely \(A(x,0,1)=-9x-6x^2-x^3\) and \(B(x,0,1)=9x-3x^2-14x^3-7x^4-x^5\) have nonzero opposite linear terms \(\mp9x\), while along the exact smooth branch \(u(t)=(0,t,1)\) of \(B=0\) we have \(B\equiv0\) and
$$A\bigl((0,t,1),\,\Sigma(0,t,1)\bigr) = -9t^2+24t^3-16t^4,$$
with leading quadratic coefficient \(-9\ne0\) under raw \(\Sigma\) (and \(-t^2\), coefficient \(-1\ne0\), after normalizing \(u'_3=1\)).

## 3. Removing Matrix Inverses with Adjugates: The Universal-Ring Gram–Demazure Factorization {#adjugate-bridge}

In the previous note, defining the epipolar-line matrix \(L=H^{-\top}\operatorname{diag}(u)W\) (where \(W\) has columns \((1,0,-1)^\top\) and \((0,1,-1)^\top\)) yielded \(\Delta\,L^\top L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\). Extending this directly to an arbitrary commutative ring hits an immediate obstruction: even if one assigns a matrix \(L\) to a singular frame such as \(H=\operatorname{diag}(1,1,0)\) at \(u=(1,1,1)\), the determinant factor \(\Delta=\det(H^\top H)=0\) makes the left-hand side \(\Delta\,L^\top L\) identically zero, whereas the right-hand matrix of minors of \(H^\top H\) evaluates to \(\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)\ne0\).

Replacing the inverse \(H^{-1}\) by the **adjugate matrix** \(\operatorname{adj}(H)\) resolves this cleanly. Define the division-free adjugate line frame and adjugate essential matrix ([Appendix C](#bridge-code)):

$$\widehat L = \operatorname{adj}(H)^\top \operatorname{diag}(u)\,W,\qquad \widehat E = \widehat L' J \widehat L^\top,\qquad J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.\tag{3}$$

Whenever \(H\) is invertible, \(\widehat L=(\det H)L\) lies in the same projective class as \(L\), while algebraically the factor \(\Delta\) disappears altogether. In `AdjugateConicsGram`, `EpipolarMatchingBridge`, and `DemazureCubicBridge`, we prove that over **any commutative ring `CommRing R`** and for **any \(3\times3\) matrices \(H,H'\)** (invertible or not),

$$\widehat L^\top \widehat L = \begin{pmatrix}N & C \\ C & M\end{pmatrix},\qquad (\widehat p-\widehat q)^\top(\widehat p-\widehat q) = Q,\tag{4}$$

and Demazure’s cubic matrix operator factors with zero denominators (writing \(T=MN'-NM'\)):

$$2\widehat E\widehat E^\top\widehat E - \operatorname{tr}(\widehat E\widehat E^\top)\widehat E = \widehat L'\begin{pmatrix}T & 2A \\ 2B & -T\end{pmatrix}J\widehat L^\top.\tag{5}$$

Moreover, \(\widehat E\) unconditionally satisfies the first three basis epipolar constraints \((H'e_i)^\top\widehat E(He_i)=0\), maps any pair \((Hd,H'd')\) to \((\det H)(\det H')\operatorname{eq6}(d,d',u,u')\), and annihilates \(H\Phi(u)\) on the right and \(H'\Phi(u')\) on the left (\(\widehat E(H\Phi(u))=0,\ \widehat E^\top(H'\Phi(u'))=0,\ \det\widehat E=0\)).

{{< fig num="2" src="/imgs/translation/kruppa-demazure/universal-ring-bridge-en.svg" link="/imgs/translation/kruppa-demazure/universal-ring-bridge-en.svg" caption="Unifying power of the adjugate substitution (click to open full SVG). Replacing H⁻¹ by adj(H) removes both det H ≠ 0 and every Δ factor from Eqs. (4)–(5), allowing one CommRing R theorem in Lean 4 to cover real cameras, complex projective solutions, and singular frames or quotient rings." alt="Fig. 2. Top hero box displays the denominator-free Demazure factorization; three arrows below specialize R to real cameras ℝ, complex solutions ℂ, and singular frames or quotient rings." />}}

As illustrated in [Fig. 2](#fig-2), proving Eqs. (4)–(5) over `CommRing R` unifies three settings at once: specializing \(R=\mathbb{R}\) recovers Euclidean camera geometry; specializing \(R=\mathbb{C}\) handles complex epipole pairs via ordinary bilinear transpose without conjugation; and specializing to \(\mathbb{Z}\), finite fields \(\mathbb{F}_p\), or quotient rings \(\mathbb{Q}[x]/(h(x))\) works verbatim even in the presence of zero divisors.

Conversely, over any field \(K\) with \(\operatorname{char} K\ne2\) and invertible frames \(H,H'\), `EssentialMatrixConverse` proves that every nonzero matrix \(E_0\) satisfying the five point matches and Demazure’s cubics whose right and left null vectors \(H\Phi(u),H'\Phi(u')\) lie off the coordinate-triangle sides (\(u_1u_2u_3\ne0,\ u'_1u'_2u'_3\ne0\)) is a nonzero scalar multiple of \(\widehat E(u,u')\), forcing Eq. (6) and \(A=B=T=0\).

## 4. Two Matrix Counterexamples Governed by the Defect Matrix: Denominator Zeros and Characteristic 2 {#counterexamples}

Inspecting the \(2\times2\) defect matrix in the middle of Eq. (5),

$$\mathcal{D}(u,u') = \begin{pmatrix}T & 2A \\ 2B & -T\end{pmatrix},\tag{6}$$

reveals two opposite conditional boundaries between Kruppa’s sextics \(A=B=0\) and Demazure’s cubics \(2\widehat E\widehat E^\top\widehat E-\operatorname{tr}(\widehat E\widehat E^\top)\widehat E=0\): one on the **diagonal entry \(T\)**, and one on the **off-diagonal factor \(2\)**.

{{< fig num="3" src="/imgs/translation/kruppa-demazure/char-two-and-spurious-en.svg" link="/imgs/translation/kruppa-demazure/char-two-and-spurious-en.svg" caption="Two machine-checked matrix counterexamples governed by the defect matrix [[T, 2A], [2B, −T]] (click to open full SVG). (a) Over ℚ, a common zero C=C′=0 of the denominator conics makes A=B=0 automatically while T=−12≠0 keeps Demazure’s cubics nonzero; (b) over 𝔽₂, the factor 2≡0 erases A=B=1 so Demazure’s cubics vanish without Kruppa’s sextics holding." alt="Fig. 3. Two-panel matrix comparison: (a) G_hat=diag(1,1) and G_hat'=diag(4,16) over QQ giving A=B=0, T=-12, nonzero cubics; (b) G_hat=I2 and swapped G_hat' over F2 giving A=B=1 yet zero defect matrix mod 2." />}}

As shown in [Fig. 3(a)](#fig-3), **the forward implication (\(A=B=0 \implies\) Demazure cubics) fails in general at common zeros \(C=C'=0\) unless \(T=0\) is also imposed**. From \(C\cdot T=NA-MB\) and \(C'\cdot T=N'A-M'B\), either \(C\ne0\) or \(C'\ne0\) forces \(T=0\) whenever \(A=B=0\). When \(C=C'=0\), however, `denominator_conic_spurious` exhibits invertible rational camera frames

$$H_1=\begin{pmatrix}1&0&-1\\0&1&-1\\0&0&1\end{pmatrix},\qquad H_2=\begin{pmatrix}2&0&-2\\0&1&-1\\0&0&2\end{pmatrix},\qquad u=u'=(1,1,1),$$

with \(\widehat G=\operatorname{diag}(1,1)\) and \(\widehat G'=\operatorname{diag}(4,16)\): here \(C=C'=0\) makes \(A=B=0\) automatically, yet \(T=1\times4-1\times16=-12\ne0\) keeps Demazure’s cubic matrix nonzero—explaining why the 6 common intersections of \(C\) and \(C'\circ\Sigma\) in Bézout’s 36-point count are generically spurious.

Conversely, [Fig. 3(b)](#fig-3) shows the **characteristic-2 failure of the reverse implication (Demazure \(\implies\) Kruppa)**. When \(\widehat L\) and \(\widehat L'\) admit left inverses, vanishing of Demazure’s cubics is equivalent to \(\mathcal{D}(u,u')=0\), i.e.,

$$T=0,\qquad 2A=0,\qquad 2B=0.$$

Cancelling \(2\) yields \(A=B=0\) in every characteristic except \(2\). Over the binary field \(\mathbb{F}_2\) (`ZMod 2`), \(2=0\) clears the off-diagonal entries regardless of \(A\) and \(B\). In `char_two_counterexample`, taking the invertible \(\mathbb{F}_2\) frames

$$H_1=\begin{pmatrix}1&0&1\\0&1&1\\0&0&1\end{pmatrix},\qquad H_2=I_3,\qquad u=u'=(1,1,1),$$

gives \(\widehat L_1=\bigl(\begin{smallmatrix}1&0\\0&1\\0&0\end{smallmatrix}\bigr)\) and \(\widehat L_2=\bigl(\begin{smallmatrix}1&0\\0&1\\1&1\end{smallmatrix}\bigr)\), both left-invertible via \(P=\bigl(\begin{smallmatrix}1&0&0\\0&1&0\end{smallmatrix}\bigr)\), with Gram matrices \(\widehat G=I_2\) and \(\widehat G'=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)\). Here \(T=0\) and \(A=B=1\ne0\), yet \(\widehat E=\bigl(\begin{smallmatrix}0&1&0\\1&0&0\\1&1&0\end{smallmatrix}\bigr)\) satisfies \(2\widehat E\widehat E^\top\widehat E-\operatorname{tr}(\widehat E\widehat E^\top)\widehat E=0\) in \(\mathbb{F}_2\), confirming that `(2 : K) ≠ 0` cannot be dropped from `DemazureCubicBridge` or `EssentialMatrixConverse`.

Logically, these four counterexamples in [`Examples.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/KruppaDemazure/Examples.lean) demonstrate that **omitting a condition invalidates the general implication, not that every individual valid solution must satisfy the condition pointwise**. For example, taking `H₁ = H₂ = denomSpuriousH1` with \(u=u'=(1,1,1)\) over \(\mathbb{Q}\) gives \(\widehat G=\widehat G'=I_2\): here \(C=C'=0\), yet \(T=A=B=0\) holds as well, so \(\widehat E\) is still a valid nonzero Demazure essential matrix. [Table 1](#tab-1) summarizes the four sufficient conditions and their boundary counterexamples in `BridgeCounterexamples` (alongside `fm1990_orthogonal_conic_degenerate`, which verifies in exact integer arithmetic that the three reference rays \((1000,2000,1000)\), \((1414,-1414,1414)\), \((-1732,0,1732)\) of Faugeras and Maybank’s 1990 Table 1 are pairwise orthogonal and collapse \(C=\delta_{12}u_3^2\) into a double line).

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">Table 1</span> Sufficient conditions along the Kruppa–Demazure bridge and machine-verified counterexamples when each condition is omitted.</p>

| Bridge step | Sufficient condition for the general step | Machine-verified counterexample when omitted |
|:--|:--|:--|
| Original Eqs. (4)–(4b) \(\leftrightarrow\) Eq. (6), \(A,B\) | \(u_1u_2u_3\ne0,\ u'_1u'_2u'_3\ne0\) | `zero_coord_counterexample`: \(u=(0,1,1), u'=(1,2,1), d=(1,1,1)\) gives Eq. (4)\(=0\) yet Eq. (6)\(=-1\) |
| Projective uniqueness of \(u'=\Sigma(u)\) | \(\Sigma(u)\ne0\) (not a base point) | `base_point_non_uniqueness`: at \(u=\Phi(d)=(1,1,1)\), \(\Sigma(u)=0\) and both \((1,1,1)\) and \((4,1,0)\) solve Eq. (6) |
| \(A=B=0 \implies\) Demazure cubics \(=0\) | \(C\ne0 \lor C'\ne0\) (else needs \(T=0\)) | `denominator_conic_spurious`: over \(\mathbb{Q}\), \(\widehat G=I_2, \widehat G'=\operatorname{diag}(4,16)\) gives \(A=B=0, T=-12\), cubics \(\ne0\) |
| Demazure cubics \(=0 \implies A=B=0\) | Field characteristic \(\operatorname{char} K\ne2\) (with full-rank \(\widehat L,\widehat L'\)) | `char_two_counterexample`: invertible frames over \(\mathbb{F}_2\) with full-rank \(\widehat L,\widehat L'\) give cubics \(=0\) yet \(A=B=1\ne0\) |

## 5. Offline Symbolic Certificates and Independent Lean Verification of Ten Solutions {#ten-solutions}

Beyond the general ring bridge, we verify two complementary “ten-solution” benchmarks inside Lean 4’s kernel ([Appendix D](#certificates-code)). In our workflow, rational sample points, integer Bézout multipliers, polynomial quotients, and \(10\times10\) rational reduction weights are generated offline and Sturm-audited by the standalone symbolic script [`verify_kruppa_certificates.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/verify_kruppa_certificates.py); **at verification time, Lean 4’s kernel checks the resulting certificates independently by exact polynomial and matrix ring arithmetic, without floating-point root-finding or trusting an external CAS**. [Table 2](#tab-2) contrasts the two certified degree-10 instances:

<p id="tab-2" class="ac-table-caption"><span class="td-fig-label">Table 2</span> Root structure and scope of the two degree-10 benchmarks certified in Lean 4.</p>

| Benchmark & eliminant | Real roots | Non-real roots | Statement certified in Lean 4 |
|:--|--:|--:|:--|
| Faugeras & Maybank (1990), Table 1 `fm1990Decic` | 10 | 0 | `FM1990TenRealRoots`: the printed 80-digit integer decic has 10 distinct real roots |
| Calibrated integer-ray scene `witnessScene` `witnessHPoly` | 4 | 6 (3 conj. pairs) | `RationalSceneExactTenSolutions`: every complex essential-matrix solution is projectively equivalent to a unique (`∃! i`) Kruppa-constructed representative among 10 |

**First: 10 distinct real roots of the 1990 decic (`FM1990TenRealRoots`).** The decic eliminant `fm1990Decic` printed on pp. 20–21 of Faugeras and Maybank [[3]](#ref-3) has 11 ~80-digit integer coefficients. In `Decic1990.lean`, evaluating `fm1990Decic` via `norm_num` at the 11 strictly increasing rational points

$$-6,\ -1,\ 0,\ \frac{1}{10},\ \frac{1}{2},\ 1,\ \frac{6}{5},\ 2,\ 4,\ 6,\ 11$$

confirms strict sign alternation (\(+,-,+,\dots,+,-,+\)). Applying Mathlib’s intermediate value theorems `intermediate_value_Ioo` and `intermediate_value_Ioo'` across the 10 disjoint open intervals produces 10 strictly ordered real roots \(r_0<r_1<\dots<r_9\); combining with `Polynomial.card_roots'` (at most 10 roots counted with multiplicity) yields `fm1990Decic.roots.toFinset.card = 10`.

{{< fig num="4" src="/imgs/translation/kruppa-demazure/ten-solutions-lock-en.svg" link="/imgs/translation/kruppa-demazure/ten-solutions-lock-en.svg" caption="Two-sided machine certification and unique representative coverage on witnessScene ℂ (click to open full SVG). (a) Lower bound n ≥ 10: an integer Bézout certificate proves separability of the degree-10 eliminant, and an integer-polynomial lift feeds the adjugate Gram bridge to construct 10 non-proportional valid solutions; (b) upper bound n ≤ 10 and unique coverage: the inverse 10×10 pure-cubic matrix in the 4D match nullspace rules out d = 0 roots, embeds any solution family into the 10D span of degree-≤2 monomials, and yields ∃! i coverage." alt="Fig. 4. Vertically stacked two-panel diagram: top panel derives lower bound n >= 10 via Kruppa sextic lift; bottom panel derives upper bound n <= 10 via 10x10 cubic reduction and unique coverage exists! i." />}}

**Second: lower bound, upper bound, and unique coverage (`∃! i`) on a calibrated stereo scene.** Fix the single-digit integer-ray stereo scene `witnessScene` generated by an exact integer rotation \(R\in\mathrm{SO}(3,\mathbb{Z})\) and translation \(t=(1,-1,2)^\top\) (`witnessScene_is_calibrated`). Expanding a bivariate \(12\times12\) Sylvester determinant inside Lean’s kernel would trigger \(12!\approx4.79\times10^8\) Leibniz permutations. Instead, as shown in [Fig. 4](#fig-4), we pair a constructive lower bound with a quantifier-general upper bound:

1. **Lower bound `n ≥ 10` (`RationalSceneAtLeastTenSolutions`)**: in the chart \(u_1:u_2=1:x\), the primitive degree-10 integer eliminant factors as \(h(x)=(13x+4)h_9(x)\) (where the rational root \(-4/13\) gives the true camera epipole and the irreducible degree-9 factor \(h_9(x)\) contributes 3 further real roots and 3 pairs of non-real conjugate roots, totaling 10 complex roots). An integer Bézout identity
$$u_{\text{sep}}(x)\,h(x)+v_{\text{sep}}(x)\,h'(x)=N_{\text{sep}}\ne0\tag{7}$$
combined with `IsAlgClosed.splits` proves that \(h\) has 10 distinct simple roots \(x_0,\dots,x_9\in\mathbb{C}\). Clearing the common integer denominator \(D_z\) of the subresultant lift gives **division-free integer polynomial triples representing homogeneous coordinates**, \(u(x)=(D_z,\ D_zx,\ z_{\text{num}}(x))\) (of degrees \(0,1,9\) in \(x\)) and \(u'(x)=\Sigma(u(x))\); integer quotient identities \(A=q_Ah,\ B=q_Bh\) and Bézout non-vanishing certificates then feed into Claims 1, 2, 7, and 8 to construct 10 pairwise non-proportional epipole pairs and 10 pairwise non-proportional essential-matrix representatives \(\widehat E_0,\dots,\widehat E_9\) with \(\operatorname{tr}(\widehat E_i\widehat E_i^\top)\ne0\);
2. **Upper bound `n ≤ 10` (`RationalSceneAtMostTenSolutions`)**: quantifying over **all** Demazure solutions on `witnessScene ℂ` (without assuming beforehand that candidates arise from \(\Sigma\) or lie in a chosen affine chart), we parameterize the 4D nullspace of the five linear matches as \(E(x,y,z,d)\) in terms of the last four entries—in Lean’s 0-based indexing, \((x,y,z,d)=(E_{12},E_{20},E_{21},E_{22})\), with \(d=E_{22}\) the bottom-right entry. Restricting \(\det E=0\) and the nine Demazure cubics to this 4D subspace yields an invertible \(10\times10\) rational coefficient matrix \(C_3\) on the 10 pure cubics \((x^3,x^2y,\dots,z^3)\). Multiplying by \(C_3^{-1}\) produces 10 four-variable degree-3 `linear_combination` identities:
   - At \(d=0\), every right-hand side vanishes, giving \(x^3=y^3=z^3=0\implies E=0\) and ruling out projective solutions at \(d=0\);
   - At \(d=1\), any \(n\) pairwise non-proportional essential-matrix solutions normalize to \(n\) distinct points in \(\mathbb{C}^3\) on which every cubic monomial reduces to the **10 monomials of degree \(\le2\)** (\(1,x,y,z,x^2,xy,xz,y^2,yz,z^2\)). Multiplying coordinate-separating shifts constructs the Kronecker delta basis \(\delta_j\) inside that 10-dimensional span, embedding \(\mathrm{Fin}\,n\to\mathbb{C}\) injectively into \(\mathrm{Fin}\,10\to\mathbb{C}\) so `LinearMap.finrank_le_finrank_of_injective` proves **\(n\le10\)**;
3. **Unique representative coverage (`RationalSceneExactTenSolutions`)**: using only Claims 12 and 13, any Demazure solution \(E\) inequivalent to all \(\widehat E_0,\dots,\widehat E_9\) would extend `Fin.cons E rep` into an 11-element pairwise inequivalent family, contradicting \(n\le10\); pairwise inequivalence of \(\widehat E_i\) then gives uniqueness:

$$\forall E\in\mathbb{C}^{3\times3},\quad \operatorname{IsEssentialSolution}(\text{witnessScene}_{\mathbb{C}}, E) \longrightarrow \exists!\, i \in \mathrm{Fin}\,10,\ \operatorname{ProjectivelyEquivalent}_{\mathbb{C}}(E, \widehat E_i).\tag{8}$$

Equation (8) joins both historical routes on the same five ray pairs: the Demazure solution set on `witnessScene ℂ` has exact projective size 10, and every solution is uniquely represented by one of Kruppa’s 1913 sextic intersections.

## 6. Fourteen Formalized Theorems Compared with Historical Texts {#scope}

[Table 3](#tab-3) lists all fourteen proof-free top-level statements in [`Statements.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/KruppaDemazure/Statements.lean) alongside their scope relative to Kruppa (1913), Demazure (1988), Faugeras–Maybank (1990), and our companion note (audited by [`check_statements.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/check_statements.py) to depend only on Lean 4’s three standard axioms `propext`, `Classical.choice`, and `Quot.sound`).

<p id="tab-3" class="ac-table-caption"><span class="td-fig-label">Table 3</span> Comparison of the fourteen Lean 4 claims against Kruppa (1913), Demazure (1988), and Faugeras–Maybank (1990).</p>

| Module | Formal claim | Core result | Scope & comparison with original texts |
|:--|:--|:--|:--|
| Reductions & \(\Sigma\) | [`ReciprocalReductionEquiv`](#reduction-code) | Eq. (1) factorizations; equivalence of Eqs. (4)–(4b) with Eq. (6) and \(A=B=0\) when coordinates are nonzero | Keeps \(u_1u_2u_3\ne0, u'_1u'_2u'_3\ne0\) explicit via cross-multiplied numerators |
| Reductions & \(\Sigma\) | [`QuadraticMapCharacterization`](#reduction-code) | \(\Sigma(u)=(Xu)\times(Yu)\) solves Eq. (6), is unique up to scale when \(\Sigma(u)\ne0\), and vanishes at all three base points | Proves \(\Sigma(\bar p)=0\) over any commutative ring with zero degree-36 expansion |
| Tangency at \(c\) | [`CornerCSumIdentity`](#tangency-code) | \(M+N-2C=Q\) eliminates \(u_3\), giving \(A+B=QC'-Q'C\) | Holds unconditionally over any commutative ring |
| Tangency at \(c\) | [`UniversalTangencyAtC`](#tangency-code) | At \(c=(0:0:1)\), \(A(c)=B(c)=0\) and \(A+B=t^2R(t)\) along every ray | Proves \(\nabla A(c)+\nabla B(c)=0\) unconditionally; smoothness separated below |
| Tangency at \(c\) | [`SimpleTangencyWitnessAtC`](#tangency-code) | Integer witness has \(\nabla A(c)=(-9,0)\ne0\), \(B\equiv0\) on \((0,t,1)\), and \(A=-9t^2+O(t^3)\) | Records both raw \(\Sigma\) coefficient \(-9\) and normalized coefficient \(-1\); abstract local-ring length omitted |
| Adjugate Gram bridge | [`AdjugateConicsGram`](#bridge-code) | \(\widehat L^\top\widehat L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\) and \(\|\widehat p-\widehat q\|^2=Q\) | Replaces \(H^{-1}\) by \(\operatorname{adj}(H)\), eliminating \(\det H\ne0\) and \(\Delta\) over any `CommRing` |
| Adjugate Gram bridge | [`EpipolarMatchingBridge`](#bridge-code) | \(\widehat E=\widehat L'J\widehat L^\top\) satisfies first 3 matches, maps any pair to \(\det H\det H'\operatorname{eq6}\), annihilates \(H\Phi(u)\) on right and \(H'\Phi(u')\) on left | Universal over any commutative ring with \(\det\widehat E=0\) |
| Adjugate Gram bridge | [`DemazureCubicBridge`](#bridge-code) | Eq. (5) division-free ring factorization; for \(\operatorname{char} K\ne2\), invertible frames, and nonzero coordinates, cubics \(=0\iff A=B=T=0\) | Makes explicit the \(\operatorname{char} K\ne2\) condition needed to cancel `2` |
| Converse & counterexamples | [`EssentialMatrixConverse`](#bridge-code) | For \(\operatorname{char} K\ne2\), every nonzero five-point Demazure solution with off-side null vectors is proportional to \(\widehat E(u,u')\) | Explicitly restricts null directions off coordinate-triangle sides |
| Converse & counterexamples | [`BridgeCounterexamples`](#bridge-code) | Four verified counterexamples when omitting each sufficient condition (including \(\operatorname{char} K=2\) over \(\mathbb{F}_2\)) | Registered as a top-level claim audited under standard axioms |
| Ten-solution certificates | [`FM1990TenRealRoots`](#certificates-code) | Faugeras & Maybank’s 1990 Table 1 80-digit decic has 10 distinct real roots | Certifies the printed decic; elimination from Table 1 rays is in companion scripts |
| Ten-solution certificates | [`RationalSceneAtLeastTenSolutions`](#certificates-code) | On `witnessScene ℂ`, Kruppa’s sextics construct 10 non-proportional epipole pairs and essential matrices with \(\operatorname{tr}(\widehat E\widehat E^\top)\ne0\) | Certified on an explicit \(\mathrm{SO}(3,\mathbb{Z})\) scene; generic Zariski-open extrapolation is in [[7]](#ref-7) |
| Ten-solution certificates | [`RationalSceneAtMostTenSolutions`](#certificates-code) | On `witnessScene ℂ`, any pairwise non-proportional family of Demazure solutions has size \(\le10\) | Quantifies over all Demazure solutions without assuming \(\Sigma\) lift or \(d\ne0\) |
| Ten-solution certificates | [`RationalSceneExactTenSolutions`](#certificates-code) | Every Demazure solution on `witnessScene ℂ` is projectively equivalent to a unique (`∃! i`) Kruppa representative among 10 | Derived purely from Claims 12 and 13 under standard axioms |

The scope of the machine-checked theorems stays sharply delineated: polynomial and adjugate identities hold unconditionally over any `CommRing`; bidirectional recovery holds under explicit sufficient conditions; and exact ten-representative unique coverage is proved for the concrete calibrated scene `witnessScene ℂ`. The local-ring intersection-length formulation of Bézout’s theorem on \(\mathbf{P}^2_{\mathbb{C}}\), dimension-counting extrapolation to a dense Zariski-open subset of \((\mathbf{P}^2_{\mathbb{C}})^{10}\) (\(14+5=19<20\)), positive-depth camera chirality filtering, and numerical solver conditioning are outside this Lean formalization (the first two remain in [Appendix A of the companion note](/blog/math/kruppa-1913/#proof)).

## 7. Related Work {#related-work}

**Algebra of the five-point problem and the epipole–essential-matrix link.** Kruppa [[1]](#ref-1) (1913) introduced reciprocal coordinates and the epipolar sextic intersection; Demazure [[2]](#ref-2) (1988) established the exact generic count of 10 solutions from the cubic ideal of the essential matrix, laying the algebraic foundation for modern real-time solvers by Nistér [[5]](#ref-5) and Stewénius et al. [[6]](#ref-6); Faugeras and Maybank [[3]](#ref-3) (1990) used MAPLE to locate the tangency at \(c\) and exhibited a ten-real-root example; and Hartley [[4]](#ref-4) linked Kruppa’s conic-proportionality equations to the SVD of the fundamental matrix. **Compared with our companion derivation [[7]](#ref-7)**, the present work eliminates frame inversion and \(\Delta\) via \(\widehat L=\operatorname{adj}(H)^\top D_uW\) so the Gram–Demazure decomposition holds over arbitrary commutative rings, and clarifies the \(\operatorname{char} K\ne2\) requirement together with its \(\mathbb{F}_2\) counterexample.

**Interactive formalization of algebraic and geometric theorems.** Building on Lean 4 [[8]](#ref-8) and Mathlib4’s matrix adjugates, multivariate polynomial universal properties, real intermediate value theorem, and algebraic closure of \(\mathbb{C}\), classical elimination arguments in multi-view geometry can be machine-checked without a Gröbner-basis library. Two proof-engineering choices keep kernel verification self-contained here: transferring domain cancellation from the free polynomial ring \(\mathbb{Z}[X]\) to arbitrary commutative rings to prove degree-36 base-point vanishing without expansion, and pairing offline-generated integer Bézout certificates with a \(10\times10\) pure-cubic reduction in the 4D match nullspace—checked independently inside Lean—instead of expanding a \(12!\) bivariate Sylvester determinant.

## 8. Summary {#summary}

We have formalized in Lean 4 and Mathlib4 the algebraic bridge between Kruppa’s 1913 epipolar sextics and Demazure’s 1988 essential-matrix cubics: replacing matrix inverses by adjugates yields a division-free `2×2` Gram-matrix and cubic decomposition over arbitrary commutative rings, four machine-checked counterexamples (including an \(\mathbb{F}_2\) construction) illustrate the boundary of each sufficient condition, and exact certificates verify both the 10 distinct real roots of Faugeras and Maybank’s 1990 decic and unique representative coverage (`∃! i`) of all complex essential-matrix solutions on a calibrated stereo scene by 10 Kruppa-constructed matrices.

## 9. References {#references}

<ol class="ac-references">
<li id="ref-1">E. Kruppa. <a href="https://arxiv.org/pdf/1801.01454#page=6">Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung</a>. <em>Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien</em>, 122(IIa):1939–1948, 1913. (English translation: G. Gallego, E. Mueggler &amp; P. Sturm, arXiv:1801.01454; <a href="/zh/translations/kruppa-1913/">Chinese translation</a>)</li>
<li id="ref-2">M. Demazure. <a href="https://inria.hal.science/inria-00075672">Sur deux problèmes de reconstruction</a>. Technical Report RR-0882, INRIA, 1988.</li>
<li id="ref-3">O. Faugeras and S. Maybank. <a href="https://inria.hal.science/inria-00075401">Motion from point matches: Multiplicity of solutions</a>. Technical Report RR-1157, INRIA, 1990. (Journal version: <em>International Journal of Computer Vision</em>, 4(3):225–246, 1990, <a href="https://doi.org/10.1007/BF00054997">DOI</a>)</li>
<li id="ref-4">R. I. Hartley. <a href="https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf">Kruppa’s equations derived from the fundamental matrix</a>. <em>IEEE TPAMI</em>, 19(2):133–135, 1997.</li>
<li id="ref-5">D. Nistér. <a href="https://doi.org/10.1109/TPAMI.2004.17">An efficient solution to the five-point relative pose problem</a>. <em>IEEE TPAMI</em>, 26(6):756–770, 2004.</li>
<li id="ref-6">H. Stewénius, C. Engels, and D. Nistér. <a href="https://doi.org/10.1016/j.isprsjprs.2006.03.005">Recent developments on direct relative orientation</a>. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 60(4):284–294, 2006.</li>
<li id="ref-7">Y. Zang. <a href="/blog/math/kruppa-1913/">Kruppa’s Five-Point Problem Revisited: From Tangent Sextics to the Essential Matrix</a>. <em>Math &amp; Proofs</em>, 2026. (Companion symbolic and numerical code: <a href="https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913">classics-sim</a>)</li>
<li id="ref-8">L. de Moura and S. Ullrich. <a href="https://doi.org/10.1007/978-3-030-79876-5_37">The Lean 4 theorem prover and programming language</a>. In <em>CADE-28</em>, pp. 625–635, 2021.</li>
</ol>

## Appendix {#appendix}

All reproducible Lean 4 statements, proofs, counterexamples, symbolic certificate generator/verifier ([`verify_kruppa_certificates.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/verify_kruppa_certificates.py)), and figure scripts are open-sourced in the [GitHub Repo](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/KruppaDemazure). The 88 declarations quoted below are folded by default; dotted identifiers inside code blocks link back to their definitions on this page.

### Appendix A: Formalizing Kruppa’s Reduction Chain and Map Σ {#reduction-code}

#### 1. Minors, Reciprocal Map Φ, and Original / Reduced Equations

{{< source-code fold="Vec3 ConicMinors minorsOfSymmetric phi conicM conicN conicC cornerQ eq4 eq4a eq4b eq6 sexticA sexticB minorT" >}}

#### 2. Coordinate-Factor Identities and Domain Equivalence (Claim 1)

{{< source-code fold="ReciprocalReductionEquiv reciprocal_reduction_equiv" >}}

#### 3. Quadratic Map Σ and Sturm’s Third Base Point

{{< source-code fold="cross3 bracket sigma sigmaFactor pencilCoeffG pencilCoeffH singularPencilMember thirdBasePoint" >}}

#### 4. Uniqueness of Σ and Expansion-Free Base-Point Vanishing (Claim 2)

{{< source-code fold="QuadraticMapCharacterization quadratic_map_characterization sigma_thirdBasePoint" >}}

### Appendix B: Universal Tangency and Second-Order Contact at Corner c {#tangency-code}

#### 1. Expansion-Free Sum Identities M + N − 2C = Q and A + B = QC′ − Q′C (Claim 3)

{{< source-code fold="CornerCSumIdentity corner_c_sum_identity" >}}

#### 2. Directional First-Order Cancellation at c (Claim 4)

{{< source-code fold="UniversalTangencyAtC universal_tangency_at_c" >}}

#### 3. Smooth Common Tangent and Quadratic Coefficients −9 / −1 on the Integer Witness (Claim 5)

{{< source-code fold="tangencyWitnessH1 tangencyWitnessH2 tangencyWitnessD tangencyWitnessE SimpleTangencyWitnessAtC simple_tangency_witness_at_c" >}}

### Appendix C: Universal-Ring Adjugate Gram Bridge, Converse, and Four Counterexamples {#bridge-code}

#### 1. Adjugate Line Frame L̂, Essential Matrix Ê, and Defect Matrix

{{< source-code fold="epipolarW symplecticJ adjugateLineMatrix adjugateEssential demazureCubic kruppaDefect ProjectivelyEquivalent" >}}

#### 2. Denominator-Free 2×2 Gram Identity (Claim 6)

{{< source-code fold="AdjugateConicsGram adjugate_conics_gram" >}}

#### 3. Five-Point Epipolar Matching and Kernel Equations (Claim 7)

{{< source-code fold="EpipolarMatchingBridge epipolar_matching_bridge" >}}

#### 4. Universal-Ring Demazure Factorization and char K ≠ 2 Equivalence (Claim 8)

{{< source-code fold="DemazureCubicBridge demazure_cubic_bridge demazureCubic_adjugateEssential" >}}

#### 5. Converse Uniqueness Off Coordinate-Triangle Sides (Claim 9)

{{< source-code fold="EssentialMatrixConverse essential_matrix_converse" >}}

#### 6. Four Verified Boundary Counterexamples (Including 𝔽₂) and Orthogonal-Ray Conic Degeneracy (Claim 10)

{{< source-code fold="zero_coord_counterexample base_point_non_uniqueness denomSpuriousH1 denomSpuriousH2 denominator_conic_spurious charTwoFrame1 charTwoFrame2 charTwoLeftInv char_two_counterexample fm1990Frame1 fm1990_orthogonal_conic_degenerate BridgeCounterexamples bridge_counterexamples" >}}

### Appendix D: Ten Real Roots (1990) and Exact Ten-Representative Unique Coverage {#certificates-code}

#### 1. Ten Distinct Real Roots of Faugeras & Maybank’s 1990 Decic (Claim 11)

{{< source-code fold="fm1990Decic fm1990Sample FM1990TenRealRoots fm1990_ten_real_roots" >}}

#### 2. Calibrated Witness Scene, Bounds 10 ≤ n ≤ 10, and Unique Coverage ∃! i (Claims 12–14)

{{< source-code fold="StereoScene sceneFrame1 sceneFrame2 sceneCoord1 sceneCoord2 IsEssentialSolution witnessScene witnessRotation witnessTranslation witnessScene_is_calibrated witnessNullParam RationalSceneAtLeastTenSolutions rational_scene_at_least_ten_solutions RationalSceneAtMostTenSolutions rational_scene_at_most_ten_solutions RationalSceneExactTenSolutions rational_scene_exact_ten_solutions" >}}
