---
title: "Five Points"
description: "Seven pairs of points for the epipoles: everybody did it that way. Kruppa counted, and found that two pairs were not needed."
weight: 107
book_number: "7"
---

**Determining an Object from Two Perspectives with Known Inner Orientation**

*Erwin Kruppa, Czernowitz*

*(Presented at the meeting of 4 December 1913)*

## Two things to prove {#two-theorems}

In his report [“The Geometrical Foundations of Photogrammetry”](../camera-pose/#pose) (*Jahresbericht der Deutschen Mathematiker-Vereinigung*, vol. 6, part 2), S. Finsterwalder proves the theorem (p. 15):

> Two perspectives with known inner orientation are enough to determine the object up to scale.

By “inner orientation” is meant the knowledge of the position of the centre of projection relative to the perspective.

To carry out the orientation of the perspectives, Mr Finsterwalder determines Hauck’s epipoles from **7** pairs of images of points of the object. Now it follows from a simple count of constants[^count] that the epipoles are already determined by **5** pairs of images of points of the object if the inner orientation is brought in as well. The present work is devoted to this fact. The following theorems result.

> {{< section-link "theorem-1" >}}**Theorem 1. A pentagon in space can be determined, apart from its scale, by choosing arbitrarily 2 perspectives with inner orientation** [in general in 22 ways, without regard to reality].[^pentagon]

> {{< section-link "theorem-2" >}}**Theorem 2. A heptagon in space can be determined, apart from its scale, by choosing arbitrarily 2 perspectives, the inner orientation of the one, and the distance of the centre of projection of the other** [in general in 24 ways, without regard to reality; see the [footnote in Chapter 10](../reconstruction/#theorem-2)].

## On Theorem 1: something already known {#known-theorem}

We denote the centres of the perspectives by \(o_1\) and \(o_2\), and the image planes that belong to them by \(\varepsilon\) and \(\varepsilon'\). The line \(\overline{o_1o_2}\) cuts \(\varepsilon\) in \(o\) and \(\varepsilon'\) in \(o'\). As is well known, \(o\) and \(o'\) are called the **epipoles** of the perspectives.[^notation]

For every point \(p^r\) of space that does not lie on \(\overline{o_1o_2}\), the lines of sight \(\overline{o_1p^r}\) and \(\overline{o_2p^r}\) lie in a definite plane \(\alpha\), and its images \(p\) and \(p'\) therefore lie on the lines of intersection \([\varepsilon\alpha]\) and \([\varepsilon'\alpha]\). All these lines of intersection together form the two “epipolar pencils” \(o\) and \(o'\). As they lie in perspective with the pencil of planes \(\alpha\), the well-known theorem holds:

> **(a) The pairs of images of the points of the object are projected from the epipoles by projective pencils.**

## Something added {#tangents}

Our investigation rests on the following addition:

> **(b) In the projectivity of the two epipolar pencils, the tangents that can be drawn from the epipoles to the images of a curve in general also correspond to one another.**[^tangent]

Indeed, if through \(\overline{o_1o_2}\) there passes a plane \(\alpha\) tangent to the space curve \(I^r\), with the point of contact \(p^r\), then the epipolar rays to \(p\) and \(p'\) are in general tangents to \(I\) and \(I'\) respectively.

This addition we apply to the **absolute conic** \(I^r\).[^conic] Through the inner orientation its images \(I\) and \(I'\) are known. In addition, 5 pairs of image points \(a\,b\,c\,d\,e \rightarrow a'\,b'\,c'\,d'\,e'\) are available for determining the object.

{{< fig num="A" src="/imgs/translation/kruppa/tangent.svg" caption="A plane through the baseline that just grazes the curve appears in the two pictures as two epipolar lines tangent to its images. Five pairs of points and the two pairs of tangents to one curve do the work of seven pairs of points. (Added by the translator. The real absolute conic is made of imaginary points and cannot be drawn; an ellipse that can be seen stands in for it here.)" alt="Figure A. Two pictures, each with an epipole, the epipolar lines of five points and an ellipse. The two tangents from the epipole to the ellipse correspond in the two pictures." class="ac-figure-detail" />}}

By what has been said, the determination of the epipoles comes down to finding a point \(o\) in \(\varepsilon\) and a point \(o'\) in \(\varepsilon'\) such that the projectivity

$$o\,(a\,b\,c\,d\,e\,I)\ \barwedge\ o'\,(a'\,b'\,c'\,d'\,e'\,I')$$

holds.[^seven]

It is a matter, then, of a generalisation of the well-known “**problem of projectivity**”[^problem] for 7 pairs of points, in which irreducible curves of the 2nd class take the place of 2 pairs of points.

[^count]: Author’s note. Mr Finsterwalder makes this remark in his paper “Eine Grundaufgabe der Photogrammetrie” (*Abhandlungen der Mathematisch-Physikalischen Klasse der Königlich Bayerischen Akademie der Wissenschaften*, class II, vol. XXII, part II, p. 230). Compare E. Kruppa, “Über einige Orientierungsprobleme der Photogrammetrie” (these *Berichte*, vol. CXXI, section IIa, p. 9, note). {{< t-note "count" >}} The count goes like this. The relative position of two cameras has 6 unknowns, 3 angles of rotation and 3 of translation. The scale cannot be found, which leaves 5. Every point recognised in both pictures gives one condition, that the two lines of sight should lie in one plane. Five unknowns, five conditions.
[^pentagon]: {{< t-note "pentagon" >}} This is what is now called the “five-point problem”. The 22 should be 20; see the [Translator’s Note](../preface/#ten).
[^notation]: {{< t-note "notation" >}} Unlike Hauck and Finsterwalder, Kruppa uses small letters for points. Here \(o_1\) and \(o_2\) are the cameras and \(o\) and \(o'\) the epipoles. A raised \(r\) marks things in space, from the German *Raum*.
[^tangent]: {{< t-note "tangent" >}} This one sentence is the discovery of the paper. Where there are not enough points, the tangents to a curve make up the number.
[^conic]: {{< t-note "conic" >}} The absolute conic is an imaginary curve in the plane at infinity; see the [note in Chapter 5](../uncalibrated-views/#four). The equation of its image contains only the inner orientation, so “the inner orientation is known” means the same as “the image of this curve is known”. No one has ever seen it, yet it is in every photograph.
[^seven]: {{< t-note "seven" >}} The sign \(\barwedge\) means “is projective to”. Five pairs of points give five pairs of epipolar rays. Two tangents can be drawn to a conic, which gives two more pairs. Together they are still seven, exactly the number the old problem needs. In 1992 Maybank and Faugeras turned this round: with the epipoles known, find the inner orientation. The equations they obtained are called [Kruppa’s equations](https://en.wikipedia.org/wiki/Camera_auto-calibration).
[^problem]: Author’s note. Compare R. Sturm, “Das Problem der Projektivität und seine Anwendung auf Flächen 2. Grades” (*Mathematische Annalen* I, 1869); Hesse, “Die cubische Gleichung, von welcher die Lösung des Problems der Homographie von M. Chasles abhängt” (*Journal für die reine und angewandte Mathematik* 62, p. 188); H. v. Sanden, “Bestimmung der Kernpunkte in der Photogrammetrie” (Göttingen dissertation, 1908).
