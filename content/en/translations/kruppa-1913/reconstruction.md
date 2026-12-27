---
title: "Putting Them Back in Place"
description: "The epipoles are found. How are the two cameras to be set facing one another? There are two ways left, the true one and the one turned over."
weight: 110
book_number: "10"
---

## From the epipoles to the cameras {#from-epipoles}

We now show that to every solution \(o\), \(o'\) there belong 2 possible orientations of the perspectives.

From the epipolar pencil \(o\) we pick out one of the two tangents \(T\) to \(I\). In the projectivity of the epipolar pencils there corresponds to it uniquely a tangent \(T'\) to \(I'\). We now bring the two systems \((\varepsilon o_1)\) and \((\varepsilon'o_2)\) into such a position that the straight lines \(\overline{o_1o}\) and \(\overline{o_2o'}\) coincide and the minimal planes \([To_1]\) and \([T'o_2]\) cover one another.[^minimal]

By this condition, however, the relative position of the systems is determined only up to **screw motions** about the axis \(\overline{o_1o_2}\). We can therefore introduce the new condition that the planes \([o_1o_2a]\) and \([o_1o_2a']\) also coincide. Then \(a\) and \(a'\) really are the central projections of a point \(a^r\) of space, and it now has to be proved that the other pairs of images \(b\,c\,d\,e \rightarrow b'\,c'\,d'\,e'\) also belong to points \(b^r\,c^r\,d^r\,e^r\) of space.

The two epipolar pencils are already in such a position that \(\overline{oa}\) and \(\overline{o'a'}\), and also \(T\) and \(T'\), meet on the line of intersection of \(\varepsilon\) and \(\varepsilon'\). But since the minimal cones with the vertices \(o_1\) and \(o_2\) have two common tangent planes \(\tau_1\) and \(\tau_2\), the other tangents from \(o\) and \(o'\) to \(I\) and \(I'\) respectively must also intersect on this line. By the fundamental theorem of projective geometry, therefore, the two epipolar pencils lie in perspective, and so the perspectives are in an [oriented position](../epipoles/#oriented).

## The true one and the one turned over {#two-poses}

The question remains to be answered how many possible orientations belong to one pair of epipoles.

First, we are free to choose the distance \(\overline{o_1o_2}\) as we like. The consequence is that not the **true size** but only the **shape** of the pentagon can be found.

If the distance \(\overline{o_1o_2}\) has been chosen and the orientation carried out in **one** way, a **second** orientation is obtained by turning the system \((\varepsilon'o_2)\) through 180° about \(\overline{o_1o_2}\), for in this turning the projecting planes \(\overline{o_1o_2}(a\,b\,c\,d\,e)\) pass into themselves.[^eightways]

## On Theorem 2 {#theorem-2}

The correctness of the second theorem too follows easily from the [auxiliary theorem (b)](../five-points/#tangents).

By the problem of projectivity for 7 pairs of points, the pair of epipoles \(o\,o'\) can be determined in **three** ways. If the inner orientation of \(\varepsilon\) is given, the central projection \(I\) of the absolute conic \(I^r\) is to be regarded as known. The central projection \(I'\) of \(I^r\) on \(\varepsilon'\), which has still to be found, must by (b) touch the pair of lines that corresponds, in the projectivity of the epipolar pencils, to the pair of tangents through \(o\) to \(I\). If the **distance** of \(o_2\) is given as well, then, \(o_2\) can be determined in **four** ways.[^side] If the pair of epipoles is real, 2 of the 4 solutions are real and 2 conjugate imaginary.

For the problem of orientation contained in Theorem 2 there result, therefore, in general **24** solutions.[^times]

## Closing remarks {#closing-remarks}

In conclusion it may be pointed out that the possibility of the two problems of orientation treated here is also suggested by the count of constants explained in my paper cited in the [footnote in Chapter 7](../five-points/#two-theorems). But this count of constants also points to the possibility of the following problem. Given are two perspectives of 6 points of space, the inner orientation of the one and the principal point of the other. One sees that this problem stands between the two we have treated, but I have not succeeded in solving it.[^sixpoint]

The count of constants shows further that choosing 2 perspectives with inner orientation of **4** points is not in general enough to determine a quadrangle in space. But it is known that this problem is determinate if one knows that the 4 points of space lie in one plane.[^planar]

On the ambiguity of the problems of orientation the following remains to be said. If a problem of orientation is based not on arbitrary choices but on **actual perspectives** of an object extended in space, which let more elements be recognised than are needed to make the problem determinate, there arises the new task of finding those solutions by which the remaining elements of the images can be brought into agreement too. **In general there is then only one possible orientation.**[^ransac]

[^minimal]: {{< t-note "minimal" >}} Minimal planes are imaginary planes tangent to the absolute conic, and a minimal cone is the cone drawn from a point to the absolute conic. Using imaginary figures to make sure that real angles come out right is an old device of projective geometry.
[^eightways]: Author’s note. If one lets only the principal points and the distance enter into the concept of “inner orientation”, without stating on which side of the image plane (a Euclidean plane) the centre is to lie, there are added to the screw motions about \(\overline{o_1o_2}\) mentioned above the reflections in the points of \(\overline{o_1o_2}\) and in the normal planes of \(\overline{o_1o_2}\). When the distance \(\overline{o_1o_2}\) has been fixed, 8 possible orientations then belong to a pair of epipoles. {{< t-note "eightways" >}} This is now called the “twisted pair”. An [essential matrix](https://en.wikipedia.org/wiki/Essential_matrix) can be broken up into four positions of the cameras, of which in general only one has all the points in front of both cameras, and that is how a program chooses among them.
[^side]: Author’s note. On the assumption that the centre is on that side of the (Euclidean) image plane which bears the perspective; otherwise there are twice as many solutions.
[^times]: {{< t-note "times" >}} 3 pairs of epipoles, 4 positions of \(o_2\) for each, and 2 orientations for each of these: \(3\times4\times2=24\).
[^sixpoint]: {{< t-note "sixpoint" >}} One calibrated camera with another whose focal length alone is unknown was later called the “six-point problem with one unknown focal length”. Practical solutions came only at the beginning of this century.
[^planar]: {{< t-note "planar" >}} For a sheet of paper on the ground or a poster on the wall, four corners are enough. Augmented reality uses this planar case to stand a virtual object on a poster.
[^ransac]: {{< t-note "ransac" >}} Matching points in photographs is still often done this way. First work out candidate answers from as few as five pairs of points, then see which of them also makes sense of the hundreds of other pairs.
