---
title: "What Photographs Can Tell Us"
description: "A hundred years earlier, Lambert could work back from a picture to where the painter stood. Then the camera came, and the method was forgotten."
weight: 104
book_number: "4"
---

**The Geometrical Foundations of Photogrammetry**

*A report presented to the Deutsche Mathematiker-Vereinigung*

*Sebastian Finsterwalder*

## 1. Lambert forgotten {#forgotten-lambert}

[Photogrammetry](https://en.wikipedia.org/wiki/Photogrammetry) teaches how to reconstruct the object represented, in position and measure, from photographic pictures (perspectives). In a sense it appears as the reverse of perspective. But whereas in perspective artistic purposes are decisive, photogrammetry serves purely technical ones. To solve its problems it uses the methods of descriptive geometry (including perspective), of modern geometry, and occasionally also of analytical geometry. In marking out its material and choosing its methods, what decides is whether they can be applied.

A hundred years before photographic technique made it possible to produce perspectives exactly and without effort, J. H. [Lambert](https://en.wikipedia.org/wiki/Johann_Heinrich_Lambert) laid down the outlines of a geometrical procedure for photogrammetry in his *Freye Perspective* (Zurich, 1759). In the eighth section, which deals with the inverse rules of perspective, Lambert teaches not only how to test whether a given perspective is correct, but also how to find the station from which it was drawn, and how to infer the remaining dimensions of the object from a knowledge of some of them.[^lambert]

When technical progress had later created the basis on which those rules could be applied, they had in many cases been forgotten. In the hands of engineers and architects such as Meydenbauer, Laussedat, [Porro](https://en.wikipedia.org/wiki/Ignazio_Porro) and others, photogrammetry developed exclusively on the side of instruments, with the least possible theoretical apparatus. Geodesists such as Jordan and [Koppe](https://de.wikipedia.org/wiki/Carl_Koppe "Wikipedia, in German") also deepened the discipline by discussing the limits of accuracy. On the mathematical side a number of investigations had meanwhile been carried out, in particular by R. [Sturm](https://en.wikipedia.org/wiki/Friedrich_Otto_Rudolf_Sturm), whose very close connection with our subject had remained unknown to their authors. It was left to Mr [Guido Hauck](../epipoles/) to bring about the necessary contact between [projective geometry](https://en.wikipedia.org/wiki/Projective_geometry), which had become highly developed in the course of time, and one of its nearest fields of application, photogrammetry.

[§§ 2–4, which present several preparatory constructions, are omitted.]

## 5. Seven pairs of points give three pairs of centres {#seven}

[Only the third part is translated.]

Let there be seven points in each of the planes \(e\) and \(e'\), corresponding in pairs, \(P_1\cdots P_7\) and \(P_1'\cdots P_7'\). Then there are in \(e\) three points \(Q\) for which points \(Q'\) can be found in \(e'\) such that the pencils \(Q(P_1\cdots P_7)\) and \(Q'(P_1'\cdots P_7')\) are projective. They are the intersections of two curves of the third order, of which six intersections are already known.[^sturm]

## 6. Inner and outer orientation {#orientation}

For the perspectives given in photogrammetric problems the following designations will be used. Let \(O\) be the centre from which the perspective is taken. Its position with respect to the plane of the perspective is determined by the perpendicular \(Oa\) dropped on that plane. The foot \(a\) of the perpendicular is called the **principal point** of the perspective, the length \(Oa\) the image distance or **distance** \(d\), and the direction \(Oa\) the axis of the perspective. The principal point \(a\) and the distance \(d\) are called the elements of the **inner orientation** of the perspective. The quantities that determine the centre \(O\) and the direction of the axis of the perspective in space, that is, with respect to the object, may be distinguished from these as elements of the **outer orientation**.[^intrinsics]

## 7. Direct photographs and distorted ones {#derived}

Besides **actual perspectives** of objects in space, photogrammetric constructions also make use of perspective pictures of such perspectives. These are to be distinguished, as “**derived perspectives**”, from the actual or direct ones.

As a rule only the photographic negative on glass, and positives on glass taken from it, represent an actual perspective. Positive prints on paper suffer a contraction because of the baths they have to go through, and this almost without exception differs in different directions. It can be replaced approximately by an affine transformation of the actual perspective. In other processes of reproduction, which often involve enlarging or reducing the original negative, the final picture will represent, unless quite special precautions are taken, a more or less arbitrary collineation of the original negative, a derived perspective.

[The intermediate count of collineations is omitted.]

> **A collineation of a plane figure must therefore satisfy two conditions if it is to be regarded as a section of a given bundle of rays that lies in perspective with the plane figure.**[^two]

## 8. The epipoles {#epipoles}

Of the greatest importance for photogrammetry are the “**Kernpunkte**”, the epipoles, introduced by Mr Guido Hauck. They appear as soon as perspectives from more than one station come into question.[^stations] The image of the second station \(O_2\) on the perspective from the station \(O_1\) is called an epipole, and the image of the point \(O_1\) on the perspective from the station \(O_2\) the **opposite epipole** belonging to it. The line \(O_1O_2\) joining the two stations meets the two image planes in the opposite epipoles \(O_2'\) and \(O_1''\).

A point \(P\) of space has the image \(P'\) in the first image plane and the image \(P''\) in the second. If a plane is laid through \(P\) and \(O_1O_2\), it cuts the image planes in the rays \(O_2'P'\) and \(O_1''P''\). For different points \(P\) the two rays describe pencils that are in perspective with respect to the line of intersection of the two image planes. (Compare [the figure in Chapter 6](../camera-pose/#pose).) If we imagine the two image planes released from their connection, those perspective pencils are projective, and we have the important theorem:

> **From the two opposite epipoles the corresponding images of points of space are projected by projective pencils of rays.**

This theorem makes it possible to find the epipoles as soon as a sufficient number of images of points of space belonging together are given on two perspectives. The number needed is **7**. The problem to be solved is to find in the plane of the first perspective a point \(O_2'\) such that the 7 rays from it to the points \(P_1'P_2'\cdots P_7'\) have the same [cross-ratios](https://en.wikipedia.org/wiki/Cross-ratio) as the 7 rays from a point \(O_1''\), still to be sought, to the points \(P_1''P_2''\cdots P_7''\). The solution gives 3 pairs of points \(O_2'\) and \(O_1''\) that belong together. Only when an eighth pair is added to the 7 pairs of points that belong together can the choice among the 3 points be made.[^eight]

## 9. Much easier with four points in a plane {#coplanar}

Finding the opposite epipoles is made very much easier if we know that four of the points of the object represented lie in one plane. Let their images be \(P_1'P_2'P_3'P_4'\) and \(P_1''P_2''P_3''P_4''\), and let a fifth point have the images \(P_5'\) and \(P_5''\).

I can now regard \(P_5'\) also as the image \(Q_5'\) of the point \(Q_5\) in which the projecting ray \(O_1P_5\) meets the plane \(P_1P_2P_3P_4\) of the object. The corresponding image \(Q_5''\) in the plane \(e_2\) is determined, by what was said earlier, so that \(P_1''P_2''P_3''P_4''Q_5''\) forms a field of points projective to \(P_1'P_2'P_3'P_4'Q_5'\). The joining line \(P_5''Q_5''\) now gives the image of the projecting ray \(O_1Q_5P_5\) in the plane \(e_2\), and so a geometrical locus for the epipole \(O_1''\).

If we take \(P_5''\) as the image \(R_5''\) of the point \(R_5\) in which the projecting ray \(O_2P_5\) meets the plane \(P_1P_2P_3P_4\), and carry \(R_5''\) over into the plane \(e_1\) as \(R_5'\), we obtain there in \(R_5'P_5'\) a locus for \(O_2'\). Further loci for the epipoles are found as soon as the images \(P_6'\) and \(P_6''\) of a sixth point are known.

If, then, four points of the object represented in both pictures lie in one plane, a knowledge of the images of two further points is enough to construct the opposite epipoles **linearly**.[^parallax]

It may also be remarked that, if the epipole on one picture is known, the opposite epipole on the other picture can always be constructed linearly, and the images of 5 points of the object are enough for this.

## 10. Searching along a line {#along-a-line}

As Mr Hauck has already stressed, the epipoles give us a means of making it easier to **find image points that belong together** in different photographs.

To a point \(P_1'\) of the first picture there can correspond in the second picture only a point \(P_1''\) that lies on the epipolar ray \(O_1''P_1''\) opposite to \(O_2'P_1'\). For \(O_1''P_1''\) is the image of all points of the projecting ray \(O_1P_1\). If 3 pairs of corresponding rays in the two epipolar pencils are known, then for every fourth ray of one pencil the corresponding fourth ray of the other can be constructed, and on this the second image of any point whose first image lies on the first epipolar ray must be found. In this way, in looking for the corresponding point, one has only to confine oneself to **one line**.

But the epipoles do still more. They make it possible to relate the images of two corresponding **curves** in the two perspectives (for example the edges of roads, watercourses, boundaries of fields) to one another point by point, and so to make them accessible to construction. In the first perspective I draw any epipolar ray to some point of the first image of the curve. One of the intersections of the corresponding opposite epipolar ray with the second image of the curve must then be the second image of the point chosen on the first. The ambiguity that still remains here answers exactly to the fact that the two cones of projection of a curve as a rule intersect not only in the curve itself but in a further curve as well.

[^lambert]: {{< t-note "lambert" >}} The next year Lambert also published the [*Photometria*](/translations/lambert-photometria-1760/). One man wrote one book on shape and one on light, and computer vision needs them both.
[^stations]: {{< t-note "stations" >}} The original, on page 9, has “more than two stations”. For the definitions and constructions that follow, two stations are enough.
[^sturm]: {{< t-note "sturm" >}} The three solutions from seven pairs of points are the three roots of the cubic equation in today’s “seven-point algorithm”. Complex roots are counted here as well, and repeated roots by their multiplicity. There are in general one or three real solutions. When Sturm solved the problem in 1869 he took it for pure projective geometry.
[^intrinsics]: {{< t-note "intrinsics" >}} These are the intrinsic and extrinsic parameters of present-day camera calibration. Finsterwalder’s inner orientation has only three numbers, the two coordinates of the principal point and the distance \(d\). It supposes square pixels and no distortion by the lens.
[^two]: {{< t-note "two" >}} This sentence holds the key to all the counting that follows. Even when its principal point and focal length are unknown, a real photograph tells us **two things** more than an arbitrarily distorted picture. In present-day terms: we know the ratio of width to height of a pixel, and that the two axes are at right angles.
[^eight]: {{< t-note "eight" >}} With eight pairs of points the equations become linear and can be solved directly. The “eight-point algorithm” that Longuet-Higgins published in *Nature* in 1981 starts from here, and it opened modern multiple-view geometry.
[^parallax]: {{< t-note "parallax" >}} This is now called “plane plus parallax”. First find the [homography](https://en.wikipedia.org/wiki/Homography_(computer_vision)) from four coplanar points. The points outside the plane are then displaced by different amounts, but all in directions that point at the epipole.
