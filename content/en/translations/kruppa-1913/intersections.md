---
title: "Thirty-Six Minus Twenty-Five"
description: "Two curves of the sixth order cross thirty-six times. Go through the crossings one by one, and most of them are impostors."
weight: 109
book_number: "9"
---

## Two curves of the sixth order {#two-sextics}

To find the number of solutions we interpret these equations as follows. The two equations (6) represent a quadratic birational transformation \(\Sigma\) between the fields \(\varepsilon\) and \(\varepsilon'\), which can also be written[^square]

$$\begin{aligned}
u_1':u_2':u_3' =\ &\{d_2'e_3'[du]_2[eu]_3-d_3'e_2'[du]_3[eu]_2\}\\
:\ &\{d_3'e_1'[du]_3[eu]_1-d_1'e_3'[du]_1[eu]_3\}\\
:\ &\{d_1'e_2'[du]_1[eu]_2-d_2'e_1'[du]_2[eu]_1\}
\end{aligned}\tag{7}$$

If these ratios are introduced into (6a) and (6b), one obtains the equations of two **curves of the 6th order** \(A\) and \(B\), among whose **36** points of intersection the points \(\bar o\) sought must occur. Likewise there exist in \(\varepsilon'\) two curves of the 6th order \(A'\) and \(B'\) with the corresponding meaning. By \(\Sigma\), \(A\) is related one to one to \(A'\) and \(B\) to \(B'\), and therefore the points \(\bar o\) to the points \(\bar o'\).[^bezout]

It now has to be investigated how many of the 36 points of intersection of \(A\) and \(B\) lead to solutions of our problem.

Among them there are some which, although they are algebraic solutions of the system of equations (6), (6a), (6b) (before the division), do not satisfy the conditions for solutions of the “general case” whatever the choice of the given elements. They are points that make both sides of the undivided equations (6), (6a), (6b) **separately zero**. We shall now look for these points and recognise that they are not solutions of our problem.

{{< fig num="B" src="/imgs/translation/kruppa/en/count.svg" caption="Kruppa’s account. Each square is one point of intersection. (Added by the translator)" alt="Figure B. Six by six, thirty-six squares in all. Seven belong to the points a, b and c, twelve to the points d, e and p, six to the conic C, and eleven are left." />}}

## Seven struck out: the corners of the fundamental triangle {#seven-removed}

For \(u_3=0\) it follows from (7) that

$$\begin{aligned}
u_1':u_2':u_3' =\ & u_1\,[e_1d_1(e'd')_1u_1+(e_2d_1e_3'd_2'-e_1d_2e_2'd_3')u_2]\\
:\ & u_2\,[e_2d_2(e'd')_2u_2+(e_2d_1e_1'd_3'-e_1d_2e_3'd_1')u_1]\\
:\ & u_1u_2\,[e_2d_1e_1'd_2'-e_1d_2e_2'd_1']
\end{aligned}\tag{8}$$

If these ratios are put into (6a) and \(u_3\) is made \(0\), we see that \(u_1u_2^3\) can be taken out as a factor, while the form of the 2nd degree that remains does not in general vanish identically. If we further imagine (7) substituted into (6a), we see that the terms in \(u_1^6\), \(u_1^5\), \(u_1^4\) and \(u_2^6\) are missing from the equation of \(A\).

From these remarks it follows that \(A\) has a triple point at \(a\) and a simple point at \(b\). Correspondingly we find that \(B\) has a simple point at \(a\) and a triple point at \(b\).

If in (6a) and (7) we put \(u_1=u_2=0\), the equation of \(A\) is satisfied. \(A\) therefore passes at least once through \(c\), and so does \(B\). That \(c\) is only a **simple** point of \(A\) (and of \(B\)) is seen thus. If in (6a) we put \(u_2=0\), \(\delta_{12}'\) occurs only in one term, \(\delta_{12}'\delta_2u_1u_3u_3'^2\). If then \(u_1\) is taken out, the form that remains does not in general vanish identically, and therefore \(u_1=0\) is only a simple root.

Further common points of intersection cannot in general lie on the fundamental triangle \(a,b,c\), since \(\delta_{13}\) and \(\delta_{13}'\) occur only in (6a), and \(\delta_{23}\) and \(\delta_{23}'\) only in (6b).

We have thus identified **7** points of intersection that lead to no solution.[^multiplicity]

## Twelve struck out: the transformation’s own fundamental points {#twelve-removed}

In the same way all points of intersection that lie at the fundamental points of the transformation \(\Sigma\) are to be excluded. By (7) there correspond to the fundamental lines \(\overline{a'b'c'}\) conics whose equations are obtained by setting the quadratic forms in the curly brackets equal to zero. These 3 conics pass through the 3 fundamental points[^doehlemann] of the transformation \(\Sigma\) in the field \(\varepsilon\), and therefore the curly brackets vanish simultaneously for these points.

Two of them can be recognised at once from (7). They are the points

$$\bar d\left(\frac1{d_1},\frac1{d_2},\frac1{d_3}\right)\quad\text{and}\quad \bar e\left(\frac1{e_1},\frac1{e_2},\frac1{e_3}\right)$$

that is, the points assigned to \(d\) and \(e\) by \(\Phi_1\). The third is the point \(\bar p\) that corresponds by \(\Phi_1\) to the “associated pole” \(p\)[^pole] of \(a\,b\,c\,d\,e\). Again it is evident that \(d\), \(e\) and \(p\) cannot in general be solutions.

We now show that \(\bar d\), \(\bar e\) and \(\bar p\) are in general common **double points** of \(A\) and \(B\). As the curves of the 6th order \(A \rightarrow A'\) and \(B \rightarrow B'\) are related to one another by \(\Sigma\), each of them must pass 6 times in all through the fundamental points. From (6a) and (7) we see that \(\bar d\) and \(\bar e\) are double points of \(A\) and \(B\), and therefore \(\bar p\) is too. In these three points, then, **12** points of intersection are united.

## Six struck out: a conic {#six-removed}

We now examine whether the equations (6a) and (6b) too give occasion to exclude points of intersection. These equations are of the form

$$MC' = M'C \quad\text{and}\quad NC' = N'C \tag{9}$$

On the conic \(C\) there lie 8 points to which \(\Sigma\) assigns points that lie on \(C'\). For the coordinates of these 8 pairs of points the equations (6), (6a) and (6b) are satisfied simultaneously. \(A\) and \(B\) therefore intersect in 8 points on \(C\). But now \(C'\) passes through \(a'\) and \(b'\), to which by (7) \(a\) and \(b\) are assigned through \(\Sigma\). As we have already removed \(a\) and \(b\), we here learn of only **6** new points of intersection to be excluded.

Further consideration of (9) shows that the points of \(A\) that make the two sides of the equation of \(A\) separately zero do not in general lie on \(B\), and conversely. The investigation is therefore complete.

## Eleven left {#eleven}

Altogether we have excluded **25** points.

> **The problem therefore has in general, without regard to reality, 11 solutions.**[^ten]

[^square]: Author’s note. \([du]_1 = d_2u_2-d_3u_3\); the remaining symbols similarly by cyclic permutation.
[^bezout]: {{< t-note "bezout" >}} The number of points in which two plane curves intersect is the product of their degrees. This is [Bézout’s theorem](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_theorem). \(6\times6=36\), with coincident intersections counted by their multiplicity and imaginary ones and those at infinity included.
[^multiplicity]: {{< t-note "multiplicity" >}} A triple point meeting a simple point counts as 3 intersections. There are 3 at \(a\), 3 at \(b\) and 1 at \(c\), 7 in all. Below, a double point meets a double point and counts as 4, in three places, which makes 12.
[^doehlemann]: Author’s note. Compare for example Doehlemann, *Geometrische Transformationen* (Sammlung Schubert), vol. II, p. 24.
[^pole]: Author’s note. Sturm, op. cit., p. 536.
[^ten]: {{< t-note "ten" >}} It was later proved that in general there are at most 10. For the story see the [Translator’s Note](../preface/#ten). A symbolic recalculation of equations (1)–(9) over the rational numbers, a second-order test at the corner \(c\) in two examples and a check against the ten solutions of a modern five-point solver are given in [an article on this site](/blog/math/kruppa-1913/). The practical five-point algorithm that Nistér published in 2004 comes down in the end to solving an equation of the **tenth** degree.
