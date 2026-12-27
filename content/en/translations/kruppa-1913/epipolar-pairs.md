---
title: "Three Pairs of Epipoles"
description: "Two rulers, two lines, one crossing. Mark six epipoles on a drawing laid flat, and the third picture grows by itself."
weight: 103
book_number: "3"
---

**§ 3. The fundamental construction of the projective-trilinear relation of plane systems**

## Without leaving the paper {#on-the-paper}

Let three planes of projection \(S\), \(S'\), \(S''\) be given (Fig. 2a), with their centres of projection \(O\), \(O_1\), \(O_2\). On two of them, for example \(S'\) and \(S''\), let the projections of an object in space be given. The problem is to find its projection on the third plane \(S\), and to do so by a construction that takes place only in the planes of projection themselves.

The lines in which the three planes intersect are again called **fundamental lines**. Let them be \(g_1\) between \(S\) and \(S'\), \(g_2\) between \(S\) and \(S''\), and \(g_{12}\) between \(S'\) and \(S''\). Let the common point of the three fundamental lines be \(A\).

The theorem proved in the preceding section holds for every two of the three projections, and provides the means of solving the problem.

The three planes of projection form a trihedral angle. If this is cut by the plane \(OO_1O_2\) in the triangle \(M_1M_2M_{12}\), the points where the sides of this triangle meet the lines joining the three centres of projection are the three pairs of epipoles, \(o_1\) and \(o'\), \(o_2'\) and \(o_1''\), \(o''\) and \(o_2\). The accents show the plane to which the point belongs, the indices the centre of projection whose image it represents. The three lines \(M_2M_1\), \(M_1M_{12}\) and \(M_{12}M_2\) joining the epipoles we call the **principal axes** of the planes concerned, and the whole of Fig. 2a the **preparatory figure**.

{{< fig num="2" src="/imgs/translation/kruppa/en/hauck-2.svg" caption="Above: the preparatory figure. The plane through the three centres cuts the three planes of projection in a triangle, with all six epipoles on its sides. Below: the working figure. The three planes are cut open along g₁₂ and laid flat, and x is found from x′ and x″. (Redrawn by the translator)" alt="Figure 2. Above, the triangle M₁M₂M₁₂ and the lines joining the three centres O, O₁ and O₂. Below, the three planes unfolded, with the two lines that construct the third point from two known ones." class="ac-figure-detail" />}}

## Cut it open, lay it flat, draw two lines {#unfold}

Now imagine the trihedral angle cut open along the edge \(g_{12}\) and its three faces spread out in the plane of the drawing (the planes \(S'\) and \(S''\) turned down into the plane \(S\)), as in Fig. 2b. The two positions of the edge \(g_{12}\) that has been cut open, and of the points on it, may be distinguished by single and double accents. The figure that arises in this way we call the **working figure**. The epipoles are carried over from the preparatory to the working figure by first marking off on the fundamental lines the distances of the points \(M\) from the point \(A\), and then marking the epipoles on the lines joining the points \(M\).

If now \(x'\) and \(x''\) are any two corresponding points of the given projections, then by the theorem of the preceding section the corresponding point \(x\) of the third projection is found by the following construction:

> **Draw \(x'o'\) and \(x''o''\) until they meet the respective fundamental lines \(g_1\) and \(g_2\) in \(G_1\) and \(G_2\). Then draw \(G_1o_1\) and \(G_2o_2\), and their intersection is the point \(x\) sought.**[^transfer]

That \(x'\) and \(x''\) really are two corresponding points can be checked by means of the two epipoles \(o_2'\) and \(o_1''\). Draw \(x'o_2'\) and \(x''o_1''\) until they meet \(g_{12}'\) and \(g_{12}''\) in \(G_{12}'\) and \(G_{12}''\). Then it must be that \(AG_{12}' = AG_{12}''\).

## What to do with curves {#curves}

This check is particularly useful when the two given projections contain **curves** (compare Fig. 1b). To be able to draw the third corresponding curve from single points \(x\), one must first mark on the two given curves \(K'\) and \(K''\) a series of pairs of corresponding points. This is done by choosing \(x'\) on \(K'\) as one pleases, drawing \(x'o_2'\) to its intersection \(G_{12}'\) with \(g_{12}'\), making \(AG_{12}'' = AG_{12}'\) on \(g_{12}''\), and drawing \(G_{12}''o_1''\), which cuts the curve \(K''\) in \(x''\).

In general one will obtain **several** points of intersection \(x''\). But it should be noted that, if a curve in space is to be uniquely determined by \(K'\) and \(K''\), the corresponding branches of \(K'\) and \(K''\) must be expressly marked (as is already sufficiently well known from Monge’s descriptive geometry).

It is easily seen that the method remains fully valid, and how it is modified, if one or more centres of projection or epipoles fall at infinity.

## Where the construction fails {#degenerate}

If one point of a set of three corresponding points \(x\), \(x'\), \(x''\) lies on the **principal axis** of its plane, the same is true of the other two (apart from the special cases of the epipoles [discussed later in the original and omitted here]). The general construction given above then leaves us in the lurch.[^plane]

In this case we can fall back on the **preparatory figure** (Fig. 2a). There the points \(x\), \(x'\), \(x''\) on the three principal axes are assigned to one another through the three centres of projection in such a way that they form three trilinearly related ranges of points. For a pair \(x'\), \(x''\) one obtains the \(x\) that belongs to it by drawing \(O_1x'\) and \(O_2x''\) to their intersection \(X\), and then \(OX\), which cuts the principal axis \(o_1o_2\) in \(x\).

If the operations are to be confined to the **working figure** alone, one can join \(x'\) and \(x''\) to \(A\), choose on the joining lines any other pair of corresponding points \(y'\) and \(y''\) (checking the correspondence by means of \(o_2'\) and \(o_1''\)), construct the third corresponding point \(y\), and join it to \(A\). The intersection of the line \(Ay\) with the principal axis \(o_1o_2\) is the point \(x\) sought.

This procedure is to be recommended not only for points on the **principal axes** themselves but also for those in their immediate neighbourhood.

[The sections that follow, which use this construction to draw a house in perspective and to obtain a plan from photographs, are omitted.]

[^transfer]: {{< t-note "transfer" >}} This is now called “epipolar transfer”. A point in the first picture gives an epipolar line in the third, its partner in the second gives another, and where the two cross is its place in the third, without the coordinates of the point in space ever being worked out. Computer graphics has made new views from a few photographs in the same way.
[^plane]: {{< t-note "plane" >}} If the point in space happens to lie in the plane of the three centres of projection, the two epipolar lines coincide and have no single point in common. The trifocal tensor does not have this weakness, and that is one of the reasons why it replaced pure epipolar transfer in the 1990s. Hauck had already seen the ailment and written out a remedy.
