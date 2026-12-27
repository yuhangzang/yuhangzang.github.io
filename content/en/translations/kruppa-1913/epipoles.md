---
title: "The Epipoles"
description: "In every photograph there is a point that is the image of the other camera. All the secrets radiate from it."
weight: 102
book_number: "2"
---

**§ 2. Fundamental theorem on the relation between two projections of one and the same figure in space**

## Where the other one stands {#other-station}

Let \(S'\) and \(S''\) (Fig. 1a) be two planes of projection and \(O_1\) and \(O_2\) the centres of projection that belong to them. The line \(g_{12}\) in which the two planes intersect we call the **fundamental line**. Let the line \(O_1O_2\) meet the two planes in the points \(o_2'\) and \(o_1''\), which we call the **epipoles** of the two planes. Their meaning is that each represents the image (projection), in its own system, of **the opposite centre of projection**. (The accents and indices of \(o_2'\) and \(o_1''\) are chosen in accordance with this meaning.)[^epipole]

{{< fig num="1" src="/imgs/translation/kruppa/en/hauck-1.svg" caption="Above: two centres of projection O₁ and O₂ look at the same point X, and all three lie in one plane. Below: curves in the two pictures are swept by pencils of lines from the epipoles, and corresponding lines always meet on the fundamental line. (Redrawn by the translator)" alt="Figure 1. Above, two upright planes of projection meet along a fold, and the point X in space forms a triangle with the two centres. Below, the same pair of planes with two curves and lines drawn from the epipoles." class="ac-figure-detail" />}}

If now \(x'\) and \(x''\) are to represent the projections of one and the same point \(X\) of the object, or, as we shall say for short, if \(x'\) and \(x''\) are to be two **corresponding points** of the planes \(S'\) and \(S''\), the projecting rays \(O_1x'\) and \(O_2x''\) must lie in **one** plane.

This condition can easily be verified in the planes of projection themselves. The three planes \(S'\), \(S''\) and \(O_1O_2X\) intersect in the lines \(g_{12}\), \(x'o_2'\) and \(x''o_1''\), and since the lines of intersection of three planes meet in **one** point, \(x'o_2'\) and \(x''o_1''\) must meet in a point \(G_{12}\) of the fundamental line \(g_{12}\). As this holds for every pair of corresponding points \(x'\) and \(x''\), and as the epipoles \(o_2'\) and \(o_1''\) do not change, we have the theorem (see Fig. 1b):

> **The two figures of projection are projected from the epipoles by perspective pencils of rays, and the fundamental line is the axis of the perspectivity.**

{{< epipolar-lab >}}

## They can be taken apart and put back {#oriented}

If two plane figures that represent the projections of one and the same object in space are in that position in space in which each is in perspective with the object, we shall say that they are in an **oriented position** to one another. By the theorem just found, then, the perspectivity of the two **epipolar pencils** is the criterion for the oriented position.

But since two projective pencils of rays can always be brought into perspective position, and in infinitely many different ways, our theorem can also be stated in a more general form:

> **Two plane figures whose points are assigned to one another in pairs can be regarded as the projections of one and the same figure in space if they can be projected by projective pencils of rays from two points lying in their planes. Two plane figures that satisfy this condition can always be brought into an oriented position, in infinitely many different ways, by bringing the two pencils into perspective position.**

The various figures in space whose projections the two plane figures can be regarded as being, for different oriented positions and for different choices of the centres of projection on the line joining the two epipoles, are **collinearly related** to one another.[^projective]

## One point against one line {#point-line}

We have already remarked that the two epipoles represent the images of the two centres of projection. We now see further (compare Fig. 1a and b) that each of the two pencils \(o_2'\) and \(o_1''\) represents the image, in its own system, of the **bundle of projecting rays of the opposite system of projection**.

(Starting from this consideration, our theorem could also have been proved simply as follows. Two rays of the pencils \(o_1''\) and \(o_2'\) that represent the images of two projecting rays \(O_1X\) and \(O_2X\) leading to the same point \(X\) of space may be called **corresponding** rays. If we now take the single points \(G_{12}\) of the fundamental line \(g_{12}\) as points \(X\) of space, then for each such point its two projections \(x'\) and \(x''\) also fall on \(G_{12}\). Therefore any two rays drawn from \(o_1''\) and \(o_2'\) to a point \(G_{12}\) always correspond to one another.)

The two epipoles are **singular points** of their respective planes. While in general the points that can correspond to a definite point of one plane are confined in the other plane to a definite straight line, namely an **epipolar ray**, the epipole has the peculiarity that **any point whatever** of the other plane can be assigned to it as a corresponding point.[^line]

## A centre at infinity {#infinity}

Our theorem suffers no change at all if one of the two centres of projection, for example \(O_1\), falls at infinity, that is, if the projection on \(S'\) is a **parallel projection**. In the particular case where the bundle of parallel projecting rays from \(O_1\) is also parallel to the other plane of projection \(S''\), \(o_1''\) falls at infinity as well, and the pencil \(o_1''\) becomes a pencil of parallel rays, parallel to the bundle \(O_1\).

If **both** centres of projection lie at infinity, both epipoles fall at infinity too. If, then, both projections are parallel projections, the two pencils \(o_2'\) and \(o_1''\) become pencils of parallel rays, parallel to the lines in which the planes of projection are cut by a plane parallel to both bundles of projecting rays. In the special case of **orthogonal** projection they are therefore perpendicular to the fundamental line. Our theorem can accordingly be regarded as a generalisation of the fundamental theorem of the descriptive geometry of [Monge](https://en.wikipedia.org/wiki/Gaspard_Monge) (“the two projections of a point lie on a perpendicular to the fundamental line”).[^monge]

[^epipole]: {{< t-note "epipole" >}} Here the epipole appears for the first time under a name of its own, *Kernpunkt*. For the English term see [epipolar geometry](https://en.wikipedia.org/wiki/Epipolar_geometry). When you and a friend stand face to face and photograph one another, the place of your friend’s phone in your picture is the epipole. If your friend is out of the picture the epipole lies beyond its edge, but it can be worked out all the same.
[^projective]: {{< t-note "projective" >}} A collineation, a transformation that keeps straight lines straight, is now called a projective transformation. The sentence says that from two uncalibrated pictures alone an object can be determined only up to a projective transformation. In 1992 this result was found again in computer vision, as “projective reconstruction”.
[^line]: {{< t-note "line" >}} This is the basis of stereo matching. To find the partner of a point in the left picture one need not search the whole of the right one, only a line. Software for [3D reconstruction](https://en.wikipedia.org/wiki/3D_reconstruction) and stereo cameras use it to turn a search in two dimensions into a search in one.
[^monge]: {{< t-note "monge" >}} Readers who have learned technical drawing will remember that a point’s plan lies directly below its elevation. That is the special case in which the epipoles are at infinity.
