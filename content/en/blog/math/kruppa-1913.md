---
title: "Kruppa’s Five-Point Problem Revisited: From Tangent Sextics to the Essential Matrix"
linkTitle: "Kruppa’s Five-Point Problem Revisited"
description: "Working in Kruppa’s 1913 reciprocal coordinates, a single 2×2 Gram matrix explains why the two sextics always stay tangent at the spurious vertex c and yields the cubic essential-matrix equation, backed by an exact rational ten-solution witness and an independent check of Faugeras and Maybank’s 1990 Table 1."
body_class: "ac-numbered-equations"
weight: 10
aliases: ["/translations/simulations/kruppa-1913/"]
---

## 1. Kruppa’s Five-Point Problem and the Tangency Puzzle {#background}

Kruppa’s [five-point problem](https://en.wikipedia.org/wiki/Eight-point_algorithm#Using_fewer_than_eight_points) in computer vision asks: as shown in [Fig. 1](#fig-1), given two photographs \(I_1, I_2\) taken from different viewpoints with a [calibrated camera](https://en.wikipedia.org/wiki/Camera_resectioning) and the [corresponding image positions](https://en.wikipedia.org/wiki/Correspondence_problem) of five 3D points in \(I_1, I_2\), how can we recover the relative rotation and translation direction between the two cameras? It is the minimal solver foundation for estimating two-view relative pose in [Structure from Motion (SfM)](https://en.wikipedia.org/wiki/Structure_from_motion) and visual [SLAM](https://en.wikipedia.org/wiki/Simultaneous_localization_and_mapping).

{{< fig num="1" src="/imgs/translation/kruppa/five-point-en.svg" caption="Schematic of the five-point problem: given the image projections a–e and a′–e′ of five 3D points in images I₁ and I₂, recover the relative rotation R and translation direction t; the baseline O₁O₂ pierces I₁ and I₂ at the epipoles x and x′." alt="Fig. 1. Two camera centres O1 and O2 observe five 3D points A, B, C, D, E projecting to a–e in image I1 and a′–e′ in image I2; the baseline O1O2 meets the two images at epipoles x and x′." />}}

In 1913, Erwin Kruppa gave the first algebraic solution in *Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung* [[1]](#ref-1). Using the notation of [Fig. 1](#fig-1), he split the recovery of \((R, t)\) into two steps: first find the pair of [epipoles](https://en.wikipedia.org/wiki/Epipolar_geometry) \(x\) and \(x'\) (the projection of each camera centre \(O_1, O_2\) into the other image). Once the epipoles are known, the direction of the baseline \(O_1O_2\) (the translation direction \(t\)) is fixed, and the rotation \(R\) follows from the epipoles. Specifically, Kruppa first applied a reciprocal change of coordinates to the epipole to obtain coordinates \(u\) (detailed in [Section 2](#add-equations)): given \(u\), the five known point pairs (\(a\text{–}e\) and \(a'\text{–}e'\)) determine the corresponding coordinate \(u'\) for image \(I_2\), and the remaining constraints become two degree-six equations in \(u\). As illustrated in [Fig. 2(a)](#fig-2), each equation defines a sextic curve in the reciprocal \(u\)-plane, and their intersections supply the candidate solutions (with the admissible ones mapping back to epipoles \(x\) in image \(I_1\)).

{{< fig num="2" src="/imgs/translation/kruppa/sextics-and-twist-en.svg" caption="Geometric view of Kruppa’s epipole search and camera orientations. (a) Intersecting two sextics in the reciprocal u-plane: admissible crossings map back to candidate epipoles x in I₁, while the two curves are tangent at the excluded point c (which maps to no valid epipole); (b) rotating the second camera by 180° around the baseline O₁O₂ keeps x and x′ fixed and produces two orientations per epipole pair." alt="Fig. 2. Two-panel diagram: (a) sextics A=0 and B=0 in the reciprocal u-plane with valid crossings, excluded points, and tangency at c; (b) 180-degree baseline twist giving two camera orientations per epipole pair." />}}

With only five point correspondences, the relative pose \((R, t)\) satisfying the constraints is not unique, much as a quadratic equation always has two roots (counting complex solutions together keeps the solution count independent of the particular data; in practice, requiring the 3D points to lie in front of both cameras filters out physically infeasible poses, though multiple candidates may still survive, as in the example of [Section 6](#decic-check) with 3 feasible poses, and a sixth or further correspondences select the unique true pose). By [Bézout’s theorem](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_theorem), two sextic curves in the complex projective plane have \(6\times6=36\) intersections counting multiplicity. Just as clearing denominators in a rational equation introduces extraneous roots, algebraic elimination introduces **extraneous intersections** that do not correspond to valid epipoles and must be subtracted from the 36 slots. After removing them, Kruppa counted **11 pairs** of candidate epipoles generically. As shown in [Fig. 2(b)](#fig-2), rotating the second camera by \(180^\circ\) around the baseline \(O_1O_2\) leaves \(x,x'\) unchanged while all five pairs of viewing rays still intersect, so each epipole pair yields two distinct rotations \(R\). Kruppa therefore concluded that the five-point problem generically has \(2\times11=22\) candidate poses \((R, t)\).

It was not until 1988 that Demazure [[2]](#ref-2) overturned Kruppa’s count of 11. Bypassing epipoles and sextic curves entirely, he analyzed the algebraic equations satisfied by the [essential matrix](https://en.wikipedia.org/wiki/Essential_matrix) and proved that generically there are only **10 pairs** of solutions (20 candidate poses \((R, t)\)). This left a puzzle: if the true count is 10, which step in Kruppa’s 1913 derivation went wrong? Two years later, Faugeras and Maybank [[3]](#ref-3) retraced Kruppa’s original route using MAPLE and confirmed that all four of his equations were completely right. The sole error lay in counting intersections: the two sextic curves are **tangent** at one of the extraneous points, \(c\).

{{< fig num="3" src="/imgs/translation/kruppa/tangency-multiplicity-en.svg" caption="Why tangency consumes 2 intersection slots. (a) Quadratic model: the line y=x is tangent to y=x+x² at the origin, and shifting it by ε splits the tangency into two crossings at ±√ε; (b) zooming in at c on the two sextics: sharing a tangent with different curvatures likewise splits into two intersections under a small perturbation." alt="Fig. 3. Two-panel diagram: (a) line y=x tangent to parabola y=x+x², splitting into ±√ε under shift ε; (b) local zoom at c on the two sextics showing common tangent, different curvatures, and splitting into two crossings." />}}

Being extraneous and being tangent are two separate facts (\(c\) is already an invalid root that must be discarded regardless of tangency), while tangency means two intersections have coalesced into one. As shown in [Fig. 3(a)](#fig-3), the line \(y=x\) touches the parabola \(y=x+x^2\) at the origin, giving \(x^2=0\); nudging the line upward to \(y=x+\epsilon\) immediately splits that single contact point into two intersections at \(x=\pm\sqrt{\epsilon}\). Zooming in near a point of tangency of two smooth curves of any degree reveals the same local picture ([Fig. 3(b)](#fig-3)): sharing a tangent means at least two intersections coincide ([Section 3](#exactly-two) verifies that the two sextics meet with multiplicity exactly 2 at \(c\)). Thus the extraneous point \(c\) alone accounts for 2 of the 36 slots rather than 1; subtracting the missing 1 brings Kruppa’s original method into exact agreement with Demazure’s count of 10.

In general, two plane curves meet transversely; becoming tangent requires matching slopes at the intersection and ought to be a rare coincidence. Yet in the five-point problem, for generic data, no matter how the cameras are placed or how the five 3D points are moved, the two sextics are always tangent at the very same extraneous point \(c\). This is clearly no coincidence; an algebraic structure must force it identically.

## 2. Adding the Two Equations {#add-equations}

How can we read tangency directly off the equations? Rewrite the line and parabola of [Fig. 3(a)](#fig-3) as

$$A=x-y,\qquad B=y-x-x^2.\tag{1}$$

The origin is a simple point of \(A=0\) and of \(B=0\) separately; why does the pair produce a double intersection? Because their linear terms at the origin are exact opposites: **adding the two equations cancels the linear terms, leaving only a quadratic term**. Kruppa proved that \(c\) is a simple point on each sextic separately, but never added the two equations together. Following Eq. (1) and summing Kruppa’s two equations immediately exposes the reason for the tangency.

Let us organize Kruppa’s [Eqs. (6), (6a), and (6b)](https://arxiv.org/pdf/1801.01454#page=5). Using the notation of [Fig. 1](#fig-1), choose the first three corresponding image points in \(I_1, I_2\) as the vertices of a coordinate triangle (\(a,b,c\) in image \(I_1\), and \(a',b',c'\) in image \(I_2\)), and write the unknown epipole in \(I_1\) in [homogeneous coordinates](https://en.wikipedia.org/wiki/Homogeneous_coordinates) as \(x=(x_1:x_2:x_3)\). Kruppa first applied a reciprocal coordinate transformation:

$$u=(1/x_1:1/x_2:1/x_3),\qquad x=\Phi(u)=(u_2u_3:u_3u_1:u_1u_2).\tag{2}$$

The benefit of the reciprocal map \(\Phi\) is that quadratic constraints passing through the triangle vertices turn into linear expressions. It also reveals where extraneous solutions come from: \(\Phi\) is invertible whenever all three coordinates of \(u\) are nonzero, but at the vertex \(c=(0:0:1)\), substituting into \(\Phi\) collapses it to the invalid zero vector \((0,0,0)\), representing no point in image \(I_1\) ([Fig. 4(b)](#fig-4)).

All image points, epipole coordinates, and algebraic forms in image \(I_2\) carry primes (such as vertices \(a',b',c'\), fourth point \(d'\), and reciprocal epipole \(u'\)). Write \(d=(d_1:d_2:d_3)\) for the coordinates of the fourth point of image \(I_1\) in the triangle frame \(abc\), and define the 2-vector

$$w(d)=\begin{pmatrix}d_1u_1-d_3u_3\\d_2u_2-d_3u_3\end{pmatrix}.\tag{3}$$

As shown in [Fig. 4(a)](#fig-4), the four rays from the epipole \(x\) in image \(I_1\) to \(a,b,c,d\) form a pencil whose [cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio) is completely determined in reciprocal coordinates by the direction of \(w(d)\). Because both cameras view the same 3D points, the corresponding four-ray cross-ratios in \(I_1\) and \(I_2\) must be equal, so Kruppa’s Eq. (6) simply states that \(w(d)\) and \(w'(d')\) are proportional; replacing the fourth point with the fifth point \(e\) gives a second proportionality condition. Setting each \(2\times2\) determinant to zero yields two homogeneous linear equations in \(u'\) whose coefficients are linear in \(u\). Taking the cross product of their two coefficient rows produces the quadratic map \(u'=\Sigma(u)\), with each component quadratic in \(u\).

{{< fig num="4" src="/imgs/translation/kruppa/triangle-transform-en.svg" caption="Reciprocal coordinates and extraneous solutions. (a) In image I₁, the cross-ratio of the four rays from epipole x to a, b, c, d determines the direction of w(d); (b) the reciprocal map Φ sends generic u to valid epipoles x, but collapses vertex c=(0:0:1) to the invalid zero vector (0,0,0)." alt="Fig. 4. Two-panel diagram: (a) coordinate triangle abc in image I1 and four-ray pencil from epipole x; (b) reciprocal map Phi sending generic u to valid epipole x while collapsing c=(0:0:1) to (0,0,0)." />}}

Substituting \(u'=\Sigma(u)\) into the remaining two equations produces two sextic curves:

$$\begin{aligned}
A&=MC'-M'C=0,\\
B&=NC'-N'C=0,
\end{aligned}\tag{4}$$

where

$$\begin{aligned}
M&=\delta_{12}u_3^2+2\delta_1u_2u_3+\delta_{13}u_2^2,\\
N&=\delta_{12}u_3^2+2\delta_2u_1u_3+\delta_{23}u_1^2,\\
C&=\delta_{12}u_3^2+\delta_1u_2u_3+\delta_2u_1u_3-\delta_3u_1u_2.
\end{aligned}\tag{5}$$

The six constants \(\delta\) in Eq. (5) depend only on the geometry of the first three points \(a,b,c\) in image \(I_1\) ([Section 4](#gram-matrix) explains their geometric meaning), and \(M',N',C'\) for image \(I_2\) have the identical form. Substituting the quadratic map \(u'=\Sigma(u)\) turns the primed quadratics into quartics, and multiplying by the unprimed quadratics yields the sextics \(A=0\) and \(B=0\).

Now zoom in on the vertex \(c=(0:0:1)\) in the \(u\)-plane. Setting \(u_3=1\) and keeping terms up to first order in \(u_1,u_2\) in Eq. (5) immediately reveals a striking relation: through first order, \(C\) is the exact average of \(M\) and \(N\). Define

$$\begin{aligned}
Q&=M+N-2C\\
 &=\delta_{23}u_1^2+2\delta_3u_1u_2+\delta_{13}u_2^2,
\end{aligned}\tag{6}$$

and add the two equations in Eq. (4):

$$\begin{aligned}
A+B&=(M+N)C'-(M'+N')C\\
&=(2C+Q)C'-(2C'+Q')C\\
&=QC'-Q'C.
\end{aligned}\tag{7}$$

Inspect the lowest-order terms on the right-hand side of Eq. (7) near \(c=(0:0:1)\):
- **\(Q\) starts at order two**: Eq. (6) does not contain \(u_3\) at all, so it has neither constant nor linear terms.
- **\(Q'\) also starts at order two**: substituting \(u=c=(0:0:1)\) into Eq. (3) makes the two entries of \(w(d)\) equal, and likewise for \(w(e)\), so the proportionality conditions between \(I_1\) and \(I_2\) reduce to \(d'_1u'_1=d'_2u'_2\) and \(e'_1u'_1=e'_2u'_2\). In general position this homogeneous linear system has only the zero solution \(u'_1=u'_2=0\), i.e., \(u'=c'\). Hence \(\Sigma\) maps \(c\) to \(c'\), so \(u'_1,u'_2\) both vanish at \(c\), and \(Q'\) likewise starts at order two.

Consequently, under this general-position condition (ensuring \(\Sigma(c)=c'\)), the linear term of \(A+B\) at \(c\) vanishes identically, meaning \(\nabla A(c)+\nabla B(c)=0\). Whenever both sextics are smooth at \(c\) (nonzero gradients, which holds generically), they necessarily share a common tangent line. Notice that the entire argument never even needs the expanded formula for \(\Sigma\).

## 3. Why Exactly Twice? {#exactly-two}

A shared tangent only guarantees an intersection multiplicity of **at least** 2. If two curves also matched in curvature (for instance, replacing the parabola in [Fig. 3(a)](#fig-3) by the cubic \(y=x+x^3\)), the linear terms would still cancel, yet the intersection multiplicity would jump to 3 or higher. How do we confirm that the two sextics consume **exactly** 2 intersections at \(c\), rather than 3 or more?

Walk a short step along the smooth curve \(A=0\) near \(c\). Let \(v\) be the tangent vector of \(A=0\) at \(c\), with local parametrization \((u_1,u_2)=tv+O(t^2)\). Along this branch \(A\equiv0\), so Eq. (7) gives

$$B=(A+B)\big|_{A=0}=\alpha t^2+O(t^3).\tag{8}$$

The multiplicity is exactly 2 as soon as the quadratic coefficient satisfies \(\alpha\ne0\). Because we may take \(v=(-A_{u_2},A_{u_1})\big|_c\), \(\alpha\) is a rational function of the input image coordinates. To prove that \(\alpha\ne0\) generically, it suffices to exhibit **one** concrete dataset with \(\alpha\ne0\): just as a nonzero univariate polynomial vanishes at only finitely many points, once the numerator is not the zero polynomial, it is nonzero on almost all inputs. In [Appendix B.7](#tangency-code), a minimal integer example evaluates by hand to \(B=-t^2+O(t^3)\), giving \(\alpha=-1\ne0\) and certifying without a computer that the generic multiplicity at \(c\) is exactly 2.

Computing the remaining excluded multiplicities in exact arithmetic on two distinct rational scenes produces the exact same tally ([Fig. 5](#fig-5) and [Table 1](#tab-1)):

{{< fig num="5" src="/imgs/translation/kruppa/bezout-count-en.svg" caption="Accounting for all 36 Bézout intersections: each tile represents one intersection (counting multiplicity), with vertex c taking two tiles (highlighting the +1 tangency Kruppa missed), leaving 10 genuine epipole pairs after removing 26 extraneous slots." alt="Fig. 5. 6x6 grid of 36 Bézout intersections: 3 each at a and b, 2 at c (second tile highlighted +1), 12 at the three base points, 6 on the denominator conics, leaving 10 genuine epipole pairs." />}}

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">Table 1</span> Comparison of the 36 Bézout intersection counts between Kruppa (1913) and exact recalculation.</p>

| Intersections to discard | Kruppa (1913) | Exact recalculation |
|:--|:--:|:--:|
| Vertices \(a,b\) | \(3+3\) | \(3+3\) |
| Vertex \(c\) | 1 | **2** |
| Base points where all three components of \(\Sigma\) vanish | \(3\times4\) | \(3\times4\) |
| Remaining common zeros of denominators \(C,C'\) | 6 | 6 |
| Remaining (epipole pairs) | **11** | **10** |

The fate of the “eleventh solution” is now completely clear: the vertex \(c\) alone takes 2 intersections instead of 1, leaving \(36-26=10\) epipole pairs, or \(2\times10=20\) candidate poses \((R, t)\).

Of course, reaching 26 excluded slots is not yet a complete proof: could two of the remaining 10 roots coincide, or could a root produce \(0/0\) upon substitution back into the original rational equations? Fortunately, both “no repeated roots” and “no \(0/0\) on back-substitution” can also be expressed as polynomial nonvanishing conditions on the input image coordinates, so a single rational witness suffices to establish them generically as well. The complete algebraic proof is given in [Appendix A](#proof).

## 4. The Gram Matrix Behind M+N−2C {#gram-matrix}

While identity (7) is remarkably short, it raises a structural question: why does \(M+N-2C\) specifically eliminate \(u_3\)? If \(M,N\) were squared norms of two vectors and \(C\) their inner product, then \(M+N-2C\) would simply be the squared norm of their difference. Are there really two such vectors behind \(M,N,C\)?

Write \(a,b,c\) for the normalized viewing-ray vectors of the first three points in image \(I_1\), and stack them as columns of the \(3\times3\) matrix \(H=(a,b,c)\). Taking pairwise inner products of these three rays gives the symmetric inner-product matrix \(S=H^\top H\) (projectively, \(S\) is the symmetric matrix of the absolute conic in the coordinate triangle \(abc\)). The six constants \(\delta_{12},\delta_{13},\delta_{23},\delta_1,\delta_2,\delta_3\) introduced before Kruppa’s Eq. (1) are precisely the six \(2\times2\) minors of \(S\) (the diagonal entries match those of the [adjugate matrix](https://en.wikipedia.org/wiki/Adjugate_matrix) \(\operatorname{adj}(S)\), and the off-diagonal entries differ by a sign). Set \(\Delta=\det(H^\top H)\) and let \(h_1,h_2,h_3\) be the columns of \(H^{-\top}\), so that \(\Delta\, h_i^\top h_j = \bigl(\operatorname{adj}(S)\bigr)_{ij}\).

Now form two 3-vectors:

$$p=u_1h_1-u_3h_3,\qquad q=u_2h_2-u_3h_3.\tag{9}$$

Their geometric meaning is direct: dotting the camera-frame epipole \(H(1/u_1,1/u_2,1/u_3)^\top\) of image \(I_1\) with \(p\) or \(q\) uses \(H^\top H^{-\top}=I\) to give \(1-1=0\); moreover, \(p^\top b=q^\top a=(p-q)^\top c=0\). Thus \(p,q,p-q\) represent the three epipolar lines in image \(I_1\) joining the epipole \(x\) to \(b,a,c\) respectively.

Expanding the inner products of \(p,q\) and replacing each \(\delta\) via \(\Delta\,h_i^\top h_j\) immediately reveals that \(M,N,C\) are the entries of the \(2\times2\) [Gram matrix](https://en.wikipedia.org/wiki/Gram_matrix) of \(p,q\) (scaled by \(\Delta\)):

$$\begin{pmatrix}N&C\\ C&M\end{pmatrix}
=\Delta\begin{pmatrix}p^\top p&p^\top q\\q^\top p&q^\top q\end{pmatrix}.\tag{10}$$

What looked like a lucky cancellation in Eq. (6) now becomes transparent:

$$\begin{aligned}
Q&=\Delta(p-q)^\top(p-q),\\
p-q&=u_1h_1-u_2h_2.
\end{aligned}\tag{11}$$

{{< fig num="6" src="/imgs/translation/kruppa/gram-vectors-en.svg" caption="Why M+N−2C automatically starts at second order at c. (a) At c=(0:0:1) both p and q coincide at −h₃, so stepping away produces a first-order difference p−q; (b) once M, N, C are written as inner products, Q=Δ‖p−q‖² is the square of a first-order vector and therefore starts at order two." alt="Fig. 6. Two-panel diagram: (a) near c=(0:0:1), p and q start at -h3 so their difference p-q is first-order; (b) Q = Delta ||p-q||^2 is the square of a first-order vector and starts at order two." />}}

As shown in [Fig. 6(a)](#fig-6), at the vertex \(c=(0:0:1)\) both \(p\) and \(q\) collapse to the same vector \(-h_3\). Two vectors departing from the same point have a first-order difference \(p-q\), so its square automatically starts at second order ([Fig. 6(b)](#fig-6)). This is the shortest geometric explanation of why the two sextics are always tangent at \(c\). (For complex solutions, the bilinear transpose is kept throughout without complex conjugation.)

## 5. Deriving the Essential Matrix Equations in One Step {#essential-matrix}

Once \(M,N,C\) are recognized as the three entries of a \(2\times2\) Gram matrix, one more step leads directly to the core equation of modern five-point solvers. Set \(L=(p,q)\) and \(G=L^\top L\) (with \(L',G'\) for image \(I_2\)). We now assemble a rank-two matrix \(E\) from \(L,L'\) and verify two things: all five point pairs satisfy \(X'^\top EX=0\), and \(E\) satisfies Demazure’s cubic essential-matrix constraint.

For any corresponding pair of image points \(X,X'\) in \(I_1, I_2\), compute the two 2-vectors \(L^\top X\) and \(L'^\top X'\). Two 2-vectors are proportional precisely when their \(2\times2\) determinant vanishes. Introducing the skew-symmetric matrix \(J\) and setting

$$J=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad E=L'JL^\top,\tag{12}$$

that proportionality condition is exactly \(X'^\top EX=(L'^\top X')^\top J(L^\top X)=0\). Checking all five correspondences:
- By \((H^{-\top})^\top H=H^{-1}H=I\), the first three points map to \(L^\top a=(u_1,0)^\top\), \(L^\top b=(0,u_2)^\top\), \(L^\top c=(-u_3,-u_3)^\top\), and similarly for \(L'^\top a', L'^\top b', L'^\top c'\) in image \(I_2\); their directions match pairwise, so the first three correspondences automatically satisfy \(X'^\top EX=0\).
- For the fourth and fifth points, writing \(X=Hd\) (or \(He\)) expands directly to \(L^\top Hd=w(d)\), the exact 2-vector of Eq. (3); thus \(X'^\top EX=0\) on the last two pairs is equivalent to Kruppa’s [Eq. (6)](https://arxiv.org/pdf/1801.01454#page=5) used to solve for \(u'=\Sigma(u)\).

Next, using the identity \(JGJ^\top=\operatorname{adj}(G)\) for symmetric \(2\times2\) matrices and setting \(P=\operatorname{adj}(G)G'\), direct expansion and cyclicity of the trace give

$$\begin{aligned}
EE^\top E&=L'JGJ^\top G'JL^\top=L'PJL^\top,\\
\operatorname{tr}(EE^\top)&=\operatorname{tr}\bigl(L'JGJ^\top L'^\top\bigr)=\operatorname{tr}(P).
\end{aligned}\tag{13}$$

Rewriting the entries of \(G,G'\) in terms of \(N,C,M\) and \(N',C',M'\) via Eq. (10), and setting \(T=MN'-NM'\), Kruppa’s two sextics \(A\) and \(B\) reappear directly inside the middle \(2\times2\) matrix:

$$\begin{aligned}
&2EE^\top E-\operatorname{tr}(EE^\top)E\\
&=L'\bigl(2P-\operatorname{tr}(P)I_2\bigr)JL^\top\\
&=\frac{1}{\Delta\Delta'}\,L'
\begin{pmatrix}T&2A\\2B&-T\end{pmatrix}JL^\top.
\end{aligned}\tag{14}$$

At the ten admissible intersections, \(C,C'\) are both nonzero, so Kruppa’s equations \(A=B=0\) imply \(M/C=M'/C'\) and \(N/C=N'/C'\) (i.e., proportional Gram matrices \(G'=\lambda G\)), which forces \(T=MN'-NM'=0\) as well. The middle matrix vanishes identically, yielding

$$2EE^\top E-\operatorname{tr}(EE^\top)E=0.\tag{15}$$

Eq. (15) is precisely Demazure’s cubic essential-matrix equation for the five-point problem [[2]](#ref-2) (for the converse direction and why the six extraneous denominator zeros \(C=C'=0\) in [Table 1](#tab-1) fail \(T=0\), see [Appendix A.5](#matrix-converse)). As summarized in [Fig. 7](#fig-7), chasing why two sextic curves are tangent at \(c\) uncovered a single \(2\times2\) Gram matrix \(G\) that connects Kruppa’s 1913 epipole equations directly to modern essential-matrix equations.

{{< fig num="7" src="/imgs/translation/kruppa/gram-bridge-en.svg" caption="Structural overview: identifying M, N, C in Kruppa’s equations as a single 2×2 Gram matrix yields both the c-tangency (36−26=10 solutions) on the upper branch and Demazure’s cubic essential-matrix equations on the lower branch." alt="Fig. 7. Flowchart: Kruppa 1913 quadratics M, N, C form a 2x2 Gram matrix that simultaneously implies tangency at c (10 solutions) and Demazure 1988 cubic essential-matrix equations." />}}

## 6. Checking the 1990 Decic with 11 Rational Numbers {#decic-check}

Finally, we return to a classic historical test case. On pages 20–21 of their 1990 report, Faugeras and Maybank [[3]](#ref-3) printed the degree-ten polynomial for a concrete five-point scene (Table 1 of their report): its 11 integer coefficients are 70- to 80-digit integers filling half a page. They reported that all 10 roots of this decic are distinct and real.

Taking the five point pairs from Table 1 of the 1990 report (listed in [Table A.1](#tab-a1)), projecting from \(c\) to eliminate \(u_3\) and dividing out the extraneous factors as in their §6.2 (see [Appendix A](#fm1990)), setting \(u_2=1\) and \(t=u_1/u_2\), and normalizing to a primitive integer polynomial \(P(t)\) with positive leading coefficient reproduces all 11 integer coefficients digit for digit (up to an overall sign).

To certify that all 10 roots of \(P(t)\) are real, we do not need to solve for a single root numerically. Evaluating \(P(t)\) at the 11 rational numbers

$$-6,\ -1,\ 0,\ \frac{1}{10},\ \frac{1}{2},\ 1,\ \frac{6}{5},\ 2,\ 4,\ 6,\ 11,$$

yields strictly alternating signs (\(+,-,+,-,+,-,+,-,+,-,+\)). As shown in [Fig. 8](#fig-8), each of the 10 disjoint intervals between consecutive sample points must contain at least one real root; since \(P(t)\) has degree 10, all 10 roots are necessarily distinct and real. (With the further physical requirement that all 3D points lie in front of both cameras, the original report finds 3 physically feasible poses in this example.)

{{< fig num="8" src="/imgs/translation/kruppa/decic-roots-en.svg" caption="Sign alternation and real-root isolation for the 1990 Table 1 decic P(t): strict sign changes across 11 rational samples isolate all 10 distinct real roots in 10 disjoint intervals (horizontal axis drawn piecewise-linearly per interval)." alt="Fig. 8. Sign-alternation plot of the degree-10 polynomial P(t) across 11 rational sample points from -6 to 11, crossing the axis 10 times at all 10 real roots." />}}

## 7. Related Work {#related-work}

**Counting solutions to the five-point problem.** Demazure [[2]](#ref-2) analyzed the algebraic equations of the essential matrix directly and proved that there are generically 10 solution pairs (20 poses, Theorem 6.4), bypassing Kruppa’s epipoles and sextic curves entirely. Netravali et al. [[4]](#ref-4) independently proved an upper bound of 10 solutions from the algebraic motion equations and solved them via homotopy continuation, likewise bypassing Kruppa’s original equations. Faugeras and Maybank [[3]](#ref-3) retraced Kruppa’s route in MAPLE, discovered the tangency at the extraneous point \(c\) in [Section 5.6](https://inria.hal.science/inria-00075401v1/file/RR-1157.pdf#page=21), reduced the resultant to degree 10, and produced the ten-real-root example in Table 1 of their report; however, they relied on symbolic expansion to observe tangency without an elementary explanation of why it holds universally, and multiplying local vanishing-order lower bounds strictly yields only “at most 10 solutions.” Heyden and Sparr [[5]](#ref-5) introduced a different projective parametrization to re-prove the generic count of 10 and also gave a corresponding numerical solver, again without passing through Kruppa’s original equations. **Our difference** is to stay entirely within Kruppa’s 1913 reciprocal coordinates: without expanding the sextics, identities (7) and (11) explain why tangency at \(c\) is forced, and the hand-computed integer witness in [Appendix B.7](#tangency-code) proves the generic multiplicity is exactly 2; exact resultant certification over \(\mathbb Q\) upgrades the count to exactly 10 distinct solutions satisfying all nonvanishing conditions generically; and we independently reproduce and verify the decic of [[3]](#ref-3) Table 1.

**Connecting epipole and matrix formulations.** Trager, Osserman, and Ponce [[6]](#ref-6) showed that the two epipoles together with three generic point correspondences uniquely determine the fundamental matrix; Hartley [[7]](#ref-7) ([Eqs. (1)–(3)](https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf#page=2)) and Mohr and Triggs [[10]](#ref-10) formulated Kruppa’s constraints as proportionality of quadratic forms on the two epipolar pencils, with Hartley starting from the singular value decomposition of the fundamental matrix to derive the self-calibration form of Kruppa’s equations. On the algorithmic side, Nistér [[8]](#ref-8) and Stewénius et al. [[9]](#ref-9) built directly on Demazure’s cubic essential-matrix equations, using algebraic elimination and Gröbner bases to produce the real-time five-point solvers standard in modern SfM and visual SLAM pipelines. **Our difference** is to avoid singular value decomposition and directly identify \(M,N,C\) in Kruppa’s original 1913 equations as the three entries of one \(2\times2\) Gram matrix, which simultaneously gives the geometric explanation of tangency at \(c\) (Eq. (11)) and yields the denominator-free explicit factorization (14) embedding \(A,B\) into Demazure’s cubic essential-matrix equation (Eq. (15)), bridging Kruppa’s 1913 epipole route and modern essential-matrix solvers directly (an open connection specifically noted in §7 of Faugeras and Maybank [[3]](#ref-3)).

## 8. Summary {#summary}

Working in Kruppa’s 1913 reciprocal coordinates, we used the same \(2\times2\) Gram matrix to explain why the two sextics are always tangent at the extraneous point \(c\) and to derive the cubic equation for the essential matrix. We also used exact rational arithmetic to certify that there are exactly ten solutions in general position and independently recomputed the degree-ten polynomial from Table 1 of the 1990 report. Future work could explore how many of the ten solutions to the five-point problem are real. In the example in [Section 6](#decic-check), we used just eleven rational numbers to verify that all ten solutions were real. For a different pair of photographs, it would be worth investigating whether the positions of the five matched points alone give a lower bound on the number of real solutions before we solve the equations.

## 9. References {#references}

<ol class="ac-references">
<li id="ref-1">E. Kruppa. <a href="https://arxiv.org/pdf/1801.01454#page=6">Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung</a>. <em>Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien</em>, 122(IIa):1939–1948, 1913. (English translation: G. Gallego, E. Mueggler &amp; P. Sturm, arXiv:1801.01454; <a href="/zh/translations/kruppa-1913/">Chinese translation</a>)</li>
<li id="ref-2">M. Demazure. <a href="https://inria.hal.science/inria-00075672">Sur deux problèmes de reconstruction</a>. Technical Report RR-0882, INRIA, 1988.</li>
<li id="ref-3">O. Faugeras and S. Maybank. <a href="https://inria.hal.science/inria-00075401">Motion from point matches: Multiplicity of solutions</a>. Technical Report RR-1157, INRIA, 1990. (Journal version: <em>International Journal of Computer Vision</em>, 4(3):225–246, 1990, <a href="https://doi.org/10.1007/BF00054997">DOI</a>)</li>
<li id="ref-4">A. N. Netravali, T. S. Huang, A. S. Krishnakumar, and R. J. Holt. <a href="https://doi.org/10.1002/ima.1850010110">Algebraic methods in 3-D motion estimation from two-view point correspondences</a>. <em>International Journal of Imaging Systems and Technology</em>, 1(1):78–99, 1989.</li>
<li id="ref-5">A. Heyden and G. Sparr. <a href="https://doi.org/10.1023/A:1008370905794">Reconstruction from calibrated cameras: A new proof of the Kruppa-Demazure theorem</a>. <em>Journal of Mathematical Imaging and Vision</em>, 10:123–142, 1999.</li>
<li id="ref-6">M. Trager, B. Osserman, and J. Ponce. <a href="https://www.ecva.net/papers/eccv_2018/papers_ECCV/papers/Matthew_Trager_On_the_Solvability_ECCV_2018_paper.pdf#page=4">On the solvability of viewing graphs</a>. In <em>ECCV</em>, 2018.</li>
<li id="ref-7">R. I. Hartley. <a href="https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf">Kruppa’s equations derived from the fundamental matrix</a>. <em>IEEE TPAMI</em>, 19(2):133–135, 1997.</li>
<li id="ref-8">D. Nistér. <a href="https://doi.org/10.1109/TPAMI.2004.17">An efficient solution to the five-point relative pose problem</a>. <em>IEEE TPAMI</em>, 26(6):756–770, 2004.</li>
<li id="ref-9">H. Stewénius, C. Engels, and D. Nistér. <a href="https://doi.org/10.1016/j.isprsjprs.2006.03.005">Recent developments on direct relative orientation</a>. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 60(4):284–294, 2006.</li>
<li id="ref-10">R. Mohr and B. Triggs. <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/isprs96.html">Projective Geometry for Image Analysis</a>. ISPRS tutorial, Vienna, 1996, <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/node57.html">Eq. (5.5)</a> and <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/node58.html">Eq. (5.6)</a>.</li>
</ol>

## Appendix {#appendix}

All reproducible code, equation-by-equation cross-references, and figure scripts for this article are open-sourced in the [GitHub Repo](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913); for the machine-checked Lean 4 commutative-ring formalization and sharp counterexamples, see the companion entry [*Formalizing the Kruppa–Demazure Bridge*](/blog/math/kruppa-demazure/).

### Appendix A. Proof of Exactly Ten Solutions in General Position {#proof}

The main text illustrated \(36-26=10\) via examples; here we complete the rigorous argument from a concrete witness to general position.

**Proposition (Generic count of ten).** Work in the chart where both epipoles have all coordinates nonzero. On a nonempty Zariski open set of the image data \((\mathbf{P}^2_{\mathbb{C}})^{10}\), Kruppa’s four rational equations have exactly ten distinct epipole pairs satisfying all of his finite, nonzero conditions. Genericity refers to the five pairs of image points; the conditions below are sufficient, so failure of one check alone does not imply a drop in the solution count.

Below we retain the paper’s notation (\(E\) is the essential matrix, \(e\) is the fifth point), and \(\bar d,\bar e,\bar p\) denote the three base points of the quadratic map \(\Sigma\).

#### 1. Recording all intersections and multiplicities in one variable

Fix homogeneous representatives on affine charts containing the witness. The first three image points in \(I_1, I_2\) form invertible matrices \(H_1,H_2\), and all coordinates of the remaining points \(d,e,d',e'\) in their triangle frames are nonzero. Fix the linear projection

$$
\begin{gathered}
u=T(x,1,z)^\top,\quad
T=\begin{pmatrix}1&2&3\\1&5&7\\2&3&11\end{pmatrix},\\
R=\operatorname{Res}_z(A,B),\\
D=\operatorname{Res}_z(C,C'\circ\Sigma).
\end{gathered}\tag{A.1}
$$

Require \(A,B,C,C'\circ\Sigma\) to have degrees \(6,6,2,4\) in \(z\), and the two resultants to have degrees \(36,8\) in \(x\), normalized to be monic. This ensures that the centre of projection lies off all four curves, neither pair shares a common component, and no intersection lies on the line at infinity of this chart.

The vanishing order of a resultant at \(x_0\) equals the sum of local intersection multiplicities over the fibre above \(x_0\). Indeed, after making the first polynomial monic in \(z\), the resultant is the determinant of multiplication by the second modulo the first; localizing at \(x_0\) and taking Smith normal form identifies the vanishing order of that determinant with the length of its cokernel, which is the quotient ring by both equations and adds over the points in the fibre. Thus a separating projection reads off individual multiplicities directly.

#### 2. Factors forced to divide the resultant (lower bound 26)

Let \(S=\{a,b,c,\bar d,\bar e,\bar p\}\), require all six points to be defined with distinct finite projections, and write \(L_q=x-x(q)\). At an isolated intersection, the [intersection multiplicity is at least the product of the vanishing orders](https://www.csd.uwo.ca/~mmorenom/Publications/On_Fulton_s_algorithm_for_computing_intersection_multiplicities.MCAG-2012.pdf#page=11), with equality if and only if the two curves have no common tangent direction.

- **Three vertices.** At \(a\) we have \(u_2=u_3=0\), and the cross product from Kruppa’s (6) gives \(u'_2=u'_3=0\); hence \(M,M'\) vanish to order at least 2 and \(C,C'\) to order at least 1, giving orders at least 3 for \(A\) and 1 for \(B\). At \(b\) the roles swap, so each vertex contributes at least 3. At \(c\), Eq. (7) of the main text shows that \(A+B\) vanishes to order at least 2; replacing \((A,B)\) by \((A,A+B)\) preserves the local ideal, giving multiplicity at least 2.
- **Three base points.** Write \(\Sigma(u)=Xu\times Yu\). The coordinatewise reciprocals \(\bar d,\bar e\) of \(d,e\) annihilate \(X,Y\) respectively. Writing \(\det(sX+tY)=st(gs+kt)\), let \(\bar p\) be the cross product of the first two rows of \(kX-gY\); when nonzero it lies in the kernel, so \(\Sigma(\bar p)=0\). Both equations are homogeneous quadratics in \(u'\), so substituting \(\Sigma\) makes each vanish to order at least 2 at every base point, contributing at least 4 per point.
- **Common zeros of the denominators.** Both \(C\) and \(C'\circ\Sigma\) pass through \(a,b\), and all their common zeros lie on \(A,B\). Require \(D\) to be squarefree and \(D_6=D/(L_aL_b)\) to be nonzero at all six projections in \(S\), giving 6 further distinct intersections. (When the first three viewing rays in \(I_1\) are mutually orthogonal, \(C\) degenerates to a double line, as verified by `test_double_line_is_not_a_generic_conic`.)

This establishes the divisibility defining the monic quotient \(h\):

$$
\begin{gathered}
R=L_a^3 L_b^3 L_c^2 (L_{\bar d} L_{\bar e} L_{\bar p})^4 D_6 h,\\
\deg h=36-(3+3+2+12+6)=10.
\end{gathered}\tag{A.2}
$$

#### 3. Confirming that the remaining ten points are genuine solutions

Require \(D_6h\) to be squarefree and nonzero at the six specified projections. All six excluded points then attain their exact lower bounds, and each simple root of \(h\) lifts to a unique simple intersection. With \(u'=\Sigma(u)\), take 12 factors per image (the three coordinates, all six entries of \([du],[eu]\), and \(M,N,C\)), together with \(MN-C^2\) for Section 5. For each factor \(f\) require

$$\gcd\bigl(h,\operatorname{Res}_z(A,f)\bigr)=1.\tag{A.3}$$

All these factors are then nonzero at the ten intersections, so the cancellations, substitutions, and back-substitutions of Eqs. (4)–(7) are reversible there. In particular \(\Phi\) is an involution at all ten points, yielding ten distinct epipole pairs, whereas the vertices and denominator zeros violate Kruppa’s conditions.

**Could a base point hide a solution?** If \(\Sigma(q)=0\), both sextics vanish to order at least 2 at \(q\), so \(q\) must be one of the three base points. The two linear constraints in Kruppa’s (6) have rank 1 there (since \(Xq=Yq=0\) would force \(\bar d=\bar e\)). Differentiating Kruppa’s (6) shows that \(\mathrm d\Sigma_q\) maps the two-dimensional tangent space into their two-dimensional common kernel, and the quadratic leading terms of the two sextics are obtained by fixing \(u=q\) and substituting \(\mathrm d\Sigma_q\) into (6a), (6b). Since the intersection multiplicity at \(q\) is exactly 4, those two quadratics have no common nonzero zero; hence \(\mathrm d\Sigma_q\) is injective and therefore surjective onto the kernel. Any admissible \(u'\) solving (6), (6a), (6b) would pull back to a common nonzero zero, a contradiction.

#### 4. Why a single witness suffices for general position

The divisibility above comes from polynomial identities and local lower bounds. After stripping the forced factors, every remaining condition (denominators, leading coefficients, projection differences, discriminants, and resultants being nonzero) is a nonvanishing condition on regular functions on this chart (even if some factor \(f\) drops degree in \(z\), one can test the multiplication determinant modulo monic \(A\)). Clearing denominators yields finitely many polynomial nonvanishing conditions defining a Zariski open set in the irreducible parameter space.

[`certify_general_count`](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/counting.py) verifies all these conditions directly over \(\mathbb Q\) on `default_scene` and `second_scene`. Either witness proves the open set is nonempty and hence dense. Passing a prime `p` adds a cross-check against modular resultant factorization. The count holds over \(\mathbb C\) without restricting how many solutions are real.

#### 5. Solutions outside the chart and the converse {#matrix-converse}

Let \(W\) have columns \((1,0,-1)^\top,(0,1,-1)^\top\), so that \(L=H_1^{-\top}\operatorname{diag}(u)W\) (with \(H_1,H_2\) for images \(I_1, I_2\)). Here \(G=L^\top L\) omits the factor \(\Delta\).

**Reading Eq. (14) in reverse.** When \(L,L'\) have full column rank, \(L'\) has a left inverse and \(JL^\top\) has a right inverse. Thus Eq. (14) vanishes exactly when its middle matrix does. Over the complex numbers we use bilinear transpose without conjugation.

$$\begin{gathered}
2EE^\top E-\operatorname{tr}(EE^\top)E=0\\
\iff A=B=T=0\\
\iff G'=\lambda G\quad(\lambda\ne0).
\end{gathered}\tag{A.3a}$$

The last equivalence tests proportionality of the two nonzero triples \((N,C,M)\) and \((N',C',M')\) by their three minors. Even over the complex numbers \(G\) cannot be the zero matrix. Otherwise the plane spanned by \(p,q\) would lie in its own one-dimensional orthogonal complement. The same argument applies to \(G'\).

**Why keep the third minor?** When \(CC'\ne0\), \(A=B=0\) forces \(T=0\). When \(C=C'=0\), the first two equations hold automatically. For example, take \(\Delta G=I_2\) and \(\Delta'G'=\operatorname{diag}(1,2)\). Then \(A=B=0\) but \(T=-1\). Equation (14) involves no division by a Gram entry. It pinpoints the missing condition at the six extraneous denominator intersections in [Table 1](#tab-1).

Since \(L,L'\) have full column rank, \(E=L'JL^\top\) has rank 2 with right and left kernels spanned by \(H_1\Phi(u)\) and \(H_2\Phi(u')\). Ten distinct epipoles in \(I_1\) yield ten projectively distinct essential matrices; \(MN-C^2\ne0\) ensures \(\operatorname{tr}(EE^\top)\ne0\), giving two orientations per essential matrix (Demazure [[2]](#ref-2), Corollary 3.5).

**Could any other essential matrix be missed?** Within the same chart, let \(E_0\) be a rank-two essential matrix satisfying the five correspondences. Extracting \(u',u\) from its left and right kernels, the matrix

$$\operatorname{diag}(u')^{-1}H_2^\top E_0 H_1\operatorname{diag}(u)^{-1}\tag{A.4}$$

has zero diagonal and zero row and column sums, so it must be a nonzero scalar multiple of \(WJW^\top\). Hence \(E_0\) agrees with the constructed \(E\) up to scale and satisfies Kruppa’s (6). Equation (A.3a) gives \(A=B=T=0\). If \(C=C'=0\), differentiating \(NA-MB=CT\) yields \(N\,\mathrm dA=M\,\mathrm dB\). Since \(N,M\) cannot both vanish there, this contradicts simplicity at the points of \(D_6\). Together with the base-point argument in subsection 3, this leaves only the ten roots of \(h\) as possible sources of \(E_0\).

Finally, we rule out geometric solutions outside the chart. Fix any rank-two essential matrix \(E_0\); the correspondences \(q^\top E_0 p=0\) form an irreducible 3-dimensional hypersurface in \(\mathbf P^2\times\mathbf P^2\) projecting onto each image, so the space of five matches is irreducible of dimension 15. Requiring either epipole to lie on a side of its coordinate triangle is a proper closed condition of dimension at most 14; adding 3 rotation parameters and 2 translation-direction parameters gives dimension at most \(14+5=19\) for the closure of all such exceptional datasets, strictly less than the 20-dimensional data space. Removing this closure still leaves a nonempty open set.

**Exact verification.** [`certify_essential_matrices`](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/exact.py) extracts the linear subresultant \(\ell(x)z+m(x)\) of \(A,B\) in \(z\), checks \(\gcd(\ell,h)=1\), solves \(z=-m/\ell\) in \(\mathbb Q[x]/(h)\), constructs \(E(x)\), and verifies in the quotient ring that all five matches, the determinant, and all nine cubics vanish identically while the trace is coprime to \(h\). Because \(h\) is squarefree, one exact calculation covers all ten solutions simultaneously without numerical root finding.

#### 6. Recalculating the 1990 Table 1 example {#fm1990}

<p id="tab-a1" class="ac-table-caption"><span class="td-fig-label">Table A.1</span> The five image point pairs from Table 1 (p. 21) of Faugeras and Maybank <a href="#ref-3">[3]</a>.</p>

| Point | Image \(I_1\) | Image \(I_2\) |
|:--|:--|:--|
| \(a\) | \((1000,2000,1000)\) | \((1100,1900,900)\) |
| \(b\) | \((1414,-1414,1414)\) | \((1314,-1514,1314)\) |
| \(c\) | \((-1732,0,1732)\) | \((-1832,100,1632)\) |
| \(d\) | \((2000,1000,3000)\) | \((-1100,-900,1900)\) |
| \(e\) | \((-1000,-1000,2000)\) | \((2100,1100,2900)\) |

The first three rays in image \(I_1\) are mutually orthogonal, so \(C\) is proportional to \(u_3^2\), and this scene cannot serve as a witness for the generic open set above. Following Eq. (20) of the report, rescale the columns of \(H\) in both \(I_1\) and \(I_2\) so that the fourth point has coordinates \((1,1,1)^\top\) (below \(e\) denotes the rescaled fifth point).

The report projects from \(c\) to eliminate \(u_3\), reducing the resultant degree to 35. Setting \(x=u_1,y=u_2\) and letting \(\ell\) be the coefficient of \(u_3^5\) in \(A\), define

$$\begin{aligned}
D_6&=\operatorname{Res}_{u_3}(C,C'\circ\Sigma)/(xy),\\
F&=(x-y)(e_1x-e_2y)(\bar p_2x-\bar p_1y).
\end{aligned}\tag{A.5}$$

Following §6.2, dividing \(\operatorname{Res}_{u_3}(A,B)\) by \((xy)^3F^4D_6\ell\) gives the homogeneous decic; the extra linear factor \(\ell\) is precisely the contribution of the common tangent, reconciling the report’s \(35-25\) with our \(36-26\). Setting \(y=1\), clearing denominators, dividing out the integer content, and choosing a positive leading coefficient yields \(P(t)\). See [`test_kruppa1913_faugeras_maybank.py`](https://github.com/yuhangzang/classics-sim/blob/main/tests/test_kruppa1913_faugeras_maybank.py) for the reproduction script.

### Appendix B. Original Equations and Code {#code}

The equations below keep the original numbering of Kruppa’s 1913 paper, with collapsible code synced from [classics-sim](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913). See [Appendix A](#proof) for the generic ten-solution proof and Demazure [[2]](#ref-2) Corollary 3.5 for the two orientations.

#### 1. Tangents from the epipole, Eq. (1) {#eq1}

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). Two tangents run from the epipole to the image of the absolute conic; Eq. (1) gives the points where they meet the line ab. Each δ is a second-order minor of the conic’s matrix, stored in `k` in the code.

{{< source-code fold="minors tangent_form" >}}

**Difference from the paper.** None in the formula. It represents two tangents only when the epipole does not lie on ab.

#### 2. Removing the scale factors, Eqs. (4)–(4b) {#eq4}

$$\frac{d_3x_1-d_1x_3}{d_3x_2-d_2x_3}\cdot\frac{x_2}{x_1} = \frac{d_3'x_1'-d_1'x_3'}{d_3'x_2'-d_2'x_3'}\cdot\frac{x_2'}{x_1'}\tag{4}$$

$$\frac{A_{11}}{A_{12}}\cdot\frac{x_1}{x_2}=\frac{A_{11}'}{A_{12}'}\cdot\frac{x_1'}{x_2'}\tag{4a}$$

$$\frac{A_{22}}{A_{12}}\cdot\frac{x_2}{x_1}=\frac{A_{22}'}{A_{12}'}\cdot\frac{x_2'}{x_1'}\tag{4b}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). Two pencils of seven rays correspond projectively. Eliminating the scale factors in Eqs. (2) and (3) leaves four equations (the second equation of (4) replaces d with e).

{{< source-code fold="eq4 eq4a eq4b" >}}

**Difference from the paper.** The code cross-multiplies the fractions. The two forms agree only when all denominators are nonzero, which is Kruppa’s general case.

#### 3. New variables, Eqs. (5)–(6b) {#eq5}

$$x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\tag{5}$$

$$(d_1u_1-d_3u_3)(d_2'u_2'-d_3'u_3') = (d_1'u_1'-d_3'u_3')(d_2u_2-d_3u_3)\tag{6}$$

[Chapter 8](/zh/translations/kruppa-1913/four-equations/). The substitution Φ simplifies all four equations once a common factor is divided out. Eqs. (6a) and (6b) follow from (4a) and (4b) and take the form of Eq. (9).

{{< source-code fold="phi eq6 eq6a eq6b" >}}

**Difference from the paper.** None in the formula. The common factors of (6a) and (6b) are indistinct in the original print and are verified in the code; dividing them out holds only when no coordinate of u vanishes.

#### 4. The quadratic map Σ, Eq. (7) {#eq7}

$$\begin{aligned}
u_1':u_2':u_3' =\ &\{d_2'e_3'[du]_2[eu]_3-d_3'e_2'[du]_3[eu]_2\}\\
:\ &\{d_3'e_1'[du]_3[eu]_1-d_1'e_3'[du]_1[eu]_3\}\\
:\ &\{d_1'e_2'[du]_1[eu]_2-d_2'e_1'[du]_2[eu]_1\}
\end{aligned}\tag{7}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Both equations (6) are linear in u′; solving them gives Σ, mapping points of image I₁ to image I₂.

{{< source-code fold="bracket sigma" >}}

**Difference from the paper.** Whenever Σ(u) is not (0, 0, 0), it is the unique solution of (6); at base points such as d̄ and ē it evaluates to (0, 0, 0), representing no point.

#### 5. Σ on the side u₃ = 0, Eq. (8) {#eq8}

$$\begin{aligned}
u_1':u_2':u_3' =\ & u_1\,[e_1d_1(e'd')_1u_1+(e_2d_1e_3'd_2'-e_1d_2e_2'd_3')u_2]\\
:\ & u_2\,[e_2d_2(e'd')_2u_2+(e_2d_1e_1'd_3'-e_1d_2e_3'd_1')u_1]\\
:\ & u_1u_2\,[e_2d_1e_1'd_2'-e_1d_2e_2'd_1']
\end{aligned}\tag{8}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Kruppa uses this restriction to compute the multiplicities of the curves at vertices a and b.

{{< source-code fold="eq8" >}}

**Difference from the paper.** None in the formula; same domain condition as Eq. (7).

#### 6. The curves A and B, Eq. (9) {#eq9}

$$MC' = M'C \quad\text{and}\quad NC' = N'C \tag{9}$$

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Substituting Σ into (6a) and (6b) produces two sextic curves A and B. A has a triple point at a and a simple point at b, and B the reverse; both have a simple point at c and double points at d̄, ē, and p̄.

{{< source-code fold="conics build_kruppa_system" >}}

**Difference from the paper.** Vanishing orders give lower bounds on intersection multiplicities; see [Appendix A](#proof) for certifying that all three base points count 4.

#### 7. The vertex c counts twice {#tangency-code}

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Expanding both curves at c shows that their linear terms cancel:

$$\begin{gathered}
A(c)=B(c)=0,\\
\frac{\partial(A+B)}{\partial u_1}\Big|_c=\frac{\partial(A+B)}{\partial u_2}\Big|_c=0.
\end{gathered}\tag{B.1}$$

**The quadratic coefficient in Eq. (8).** Take \(v=(-A_{u_2},A_{u_1})|_c\) and write \((u_1,u_2)=tv+O(t^2)\). Since \(A+B\) has no linear term, \(\alpha\) is its quadratic part evaluated at \(v\), hence a rational function of the input coordinates.

**A calculation by hand.** Stack homogeneous representatives of the first three calibrated viewing rays in images \(I_1, I_2\) as the columns of \(H,H'\), and take

$$\begin{gathered}
H=I_3,\qquad H'=\begin{pmatrix}1&0&-1\\-1&1&1\\0&0&1\end{pmatrix},\\
d=d'=(1,1,1)^\top,\quad e=e'=(1,2,3)^\top.
\end{gathered}$$

Write \(u=(x,y,1)\). Since \(d=d',e=e'\), the last two matches admit \(u'=u\). At \(c\) their equations reduce to \(u'_1=u'_2\) and \(u'_1=2u'_2\). They stay independent near \(c\), so the solution is unique. Normalizing \(u'_3=1\) lets us use \(u'=u\) directly. This rescales both \(A,B\) by a factor nonzero at \(c\), preserving the intersection multiplicity.

Using the [inner products in Section 4](#gram-matrix) to evaluate Eq. (5) gives

$$\begin{aligned}
M&=1+y^2,& M'&=1+2y^2,\\
N&=1+x^2,& N'&=1-2x+2x^2,\\
C&=1,& C'&=1-x+xy.
\end{aligned}$$

Substitute in Eq. (4) and keep only the terms needed for the multiplicity. Here \(O(k)\) denotes terms of total degree at least \(k\).

$$A=-x+O(2),\qquad A+B=-(x-y)^2+O(3).$$

The common tangent is \(x=0\). Set \(y=t\) along \(A=0\). Then \(x=O(t^2)\), so \(B=-t^2+O(t^3)\). **The quadratic coefficient is \(-1\), proving that the generic intersection multiplicity is exactly two.** This example tests only the local terms at \(c\).

{{< source-code fold="prove_universal_tangency_at_c has_simple_tangency_at_c" >}}

**Difference from the paper.** Corrects it, as Faugeras and Maybank [[3]](#ref-3) pointed out. When c is an isolated intersection and both curves are smooth there, the multiplicity is at least 2, and in both examples it is exactly 2.

#### 8. 36 − 26 = 10 {#count-code}

[Chapter 9](/zh/translations/kruppa-1913/intersections/). Two sextics meet in 36 points; Kruppa discards 25 and keeps 11, whereas modular elimination reaches the same account except at c, which counts twice (full comparison in [Fig. 5](#fig-5) and [Table 1](#tab-1)).

{{< source-code fold="verify_resultant_decomposition_mod_p" >}}

**Difference from the paper.** Corrects it. The program verifies the resultant factorization modulo 1000003 on two scenes; see [Appendix A](#proof) for the generic proof over the rationals.
