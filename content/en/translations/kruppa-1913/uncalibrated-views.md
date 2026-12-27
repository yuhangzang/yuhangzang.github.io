---
title: "Uncalibrated: How Many Are Needed?"
description: "With two photographs, five measurements; with three, three; with four, none at all. A century later the sum was done afresh."
weight: 105
book_number: "5"
---

**Reconstruction of whole objects from several pictures**

## 11. Two derived perspectives: nine measurements {#two-derived}

After these preliminary remarks we go on to discuss the most important problems of photogrammetry. We suppose at first that **no** elements of the inner orientation of the photographs are known.

Let **two derived perspectives** of an object be given. We are to find out what can be said about the object.

First, the epipoles can be found from 7 pairs of points that belong together with the help of Sturm’s construction. They keep their meaning in the derived pictures too, since it rests on purely projective properties. An **auxiliary object** can now be constructed in very many different ways, of which the **derived** perspectives are **actual** perspectives. This is done as follows.

In the plane \(e_1\) I draw a transversal, which cuts the epipolar pencil in a range of points (\(\infty^2\) possibilities). This range I now fit into the opposite epipolar pencil (by means of a strip of paper, say), and obtain there a congruent range (2 possibilities). The two planes can now be made to intersect along the two transversals in such a way that corresponding points of the congruent ranges coincide. The angle between the two planes is still arbitrary (\(\infty^1\) possibilities). Next, join the two epipoles by a straight line and choose on it at will two points \(O_1\) and \(O_2\) (\(\infty^2\) possibilities).

If two corresponding points \(P'\) and \(P''\) in the planes \(e_1\) and \(e_2\) are then joined to the points \(O_1\) and \(O_2\), the joining lines always lie in one plane and meet in a point \(P\) of space, which, seen from \(O_1\), gives the image \(P'\) in the plane \(e_1\) and, seen from \(O_2\), the image \(P''\) in the plane \(e_2\). The points \(P\) taken together then form an object in space.

This auxiliary object is **collinear** with the object represented in the pictures, for to all straight lines of the true object there correspond straight lines on the derived perspectives too, and from these the corresponding straight lines of the auxiliary object are constructed.[^projrec]

[The intermediate count, which finds that there are \(\infty^8\) such auxiliary objects, is omitted.]

To find the true object, one would have to obtain data about it, for example such as fix the **relative position of 5 points**. For this 9 lengths are needed, or, if only the form matters and not the scale, 8 ratios or else eight angles. If the collinear figure in space is constructed with the help of these 5 points by the rule given earlier, one obtains the true object that was sought and, in the points that correspond to \(O_1\) and \(O_2\), also the two stations from which it was taken with respect to the true object. The actual photographs and the elements of the inner orientation, on the other hand, remain undetermined.

> **A knowledge of any number of further derived perspectives would contribute nothing more to determining the object, since either they themselves or others derived from them can be fitted into every auxiliary object, and so do not determine it further.**

## 12. Two photographs: five measurements {#two-photographs}

Let **two photographs** of an object (actual perspectives) be given.

One proceeds in this case exactly as in the preceding one, and first finds a collinear auxiliary object, of which there are still \(\infty^5\). To reconstruct the true object from the collinear auxiliary object, a knowledge of only 5 measurements is now needed. The missing four are replaced by the two times two conditions which say that the two bundles of rays with the centres \(O_1\) and \(O_2\) can be cut in the given perspectives in the true object as well. By fitting the given perspectives into the bundles of rays of the true object one now also arrives at the elements of the inner orientation (principal point and image distance) of the pictures used for the reconstruction.

## 13. Three photographs: three measurements {#three-photographs}

Let **three actual perspectives** of an object now be given. The construction of an auxiliary object has been treated by Mr Guido Hauck in a fundamental work.[^cite]

[The intermediate account of Hauck’s construction, which finds \(\infty^3\) possible collineations, is omitted.]

We see that the \(\infty^8\) possible collineations are restricted by the knowledge of 2 actual pictures to \(\infty^5\), and that the addition of a third actual picture reduces this number to \(\infty^3\).

> **Three measurements taken on the object will therefore determine it, together with the three actual perspectives.**

It is now to be expected that, if a fourth picture too is given, the object is determined up to \(\infty^1\) collineations. These \(\infty^1\) collineations can then be nothing other than similarity transformations. For any number of actual pictures of an object are certainly to be found again on all objects similar to it. If the inference is justified, then, **4** actual pictures must determine the object up to scale.

## 14. Four photographs: nothing to measure {#four}

Let **four actual perspectives** of an object now be given. From two of them, or from others derived from them, one can then find an auxiliary object collinear with the object sought. In this auxiliary object the position of the 4 perspective centres can also be found, once the 12 opposite epipoles have been found in the 4 image planes.

Finding the true object now comes down to

> **so transforming the auxiliary object collinearly that the 4 bundles of rays which go from the 4 centres to the object can be cut in fields of points congruent to the actual perspectives.**

Let us imagine for a moment that the true object has been found and that the correct position of the 4 planes of perspective has been entered in it. Each of the 4 planes will then cut the spherical circle at infinity in 2 points.[^absolute] If in each case I join these two points to the centre belonging to the plane, the joining lines lie in the plane parallel to the image plane. In the space of the auxiliary object the lines corresponding to these joining lines can be given. They are those lines of the bundle of rays that correspond to the imaginary circular points of the image planes.

In the collinear auxiliary space, then, a pair of lines can be given through each of the 4 centres \(O_1O_2O_3O_4\) that must meet the collinear image of the spherical circle at infinity of the original space. By this the collinear image of the spherical circle at infinity is fixed. I have to cut the 8 lines by a plane in such a way that the 8 points of intersection lie on a conic, and this problem has only a finite number of solutions. An arbitrary plane would cut the 8 lines in points of which every 5 lie on a conic. The 3 conditions that the 6th, 7th and 8th points of intersection are to lie on the same conic then determine the position of the plane.

If we have thus found, in the space of the auxiliary object, the image of the plane at infinity and of the spherical circle lying in it, the family of \(\infty^1\) collineations that carry the auxiliary object into the actual one is also given.

A more exact discussion can be dispensed with here all the more easily, as no usable solution of the required problem on conics is known to me, and such a solution would in any case mean only the first step towards a real construction of the object from four perspectives.[^schubert] When the object has been reconstructed, the perspectives can be fitted into the corresponding bundles of rays. The elements of their inner orientation are then known as well.[^autocalib]

[^projrec]: {{< t-note "projrec" >}} This is the complete procedure for projective reconstruction, explained in 1899 with a strip of paper and a ruler. In computer vision it was found again independently in 1992, by Faugeras and by Hartley among others.
[^cite]: {{< t-note "cite" >}} The original cites Hauck’s work as “Crelle’s Journal, vols. 96 and 97”. The first article is in [vol. 95](../third-view/).
[^absolute]: {{< t-note "absolute" >}} The “spherical circle at infinity” is now called the **absolute conic**. It is a curve that cannot be seen, made of imaginary points, all lying in the plane at infinity. Every sphere in space passes through it. However the camera is moved about, its image in the photograph stays the same and depends only on the inner orientation, so it can serve as a calibration board that one always carries. It is what [Kruppa](../five-points/) used.
[^schubert]: Author’s note. According to Mr [Schubert](https://en.wikipedia.org/wiki/Hermann_Schubert), *Kalkül der abzählenden Geometrie*, 1879, p. 95, the number of conics that meet 8 straight lines in space is 92. Even if this number is reduced because in the present problem two lines intersect four times, the prospects of finding a serviceable solution are vanishingly small.
[^autocalib]: {{< t-note "autocalib" >}} Finding the inner orientation without a calibration board, from the photographs alone, is now called [auto-calibration](https://en.wikipedia.org/wiki/Camera_auto-calibration). The counts above are not all made in the same way, and the figures are left as in the original. With the scale included, the freedom that remains with derived perspectives, two, three and four actual pictures is 9, 5, 3 and 1. Without it the figures are 8, 4, 2 and 0. Each further actual picture adds two conditions. In the late 1990s it was found again that cameras whose focal length and principal point are both unknown need at least four views. The solution he thought “vanishingly” unlikely is now found by computers through numerical optimisation.
