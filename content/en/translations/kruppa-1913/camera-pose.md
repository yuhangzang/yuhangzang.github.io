---
title: "With Known Inner Orientation, Two Are Enough"
description: "If the camera is calibrated, two photographs will do. If the object is symmetrical, one will do. If it is not, give it a mirror."
weight: 106
book_number: "6"
---

## 15. What inner orientation is worth {#pose}

The reconstruction of the object is greatly simplified as soon as the **inner orientation** of the pictures used is known.

> **Two pictures are then already enough to determine the object up to scale.**

It is clear from this how important it is, for the practical use of photogrammetry, to use apparatus for making the pictures that makes the inner orientation of the pictures possible.[^metric]

For the reconstruction it should be noted that the two bundles of projecting rays are now known, and that it only remains to bring them into such a position with respect to one another that corresponding rays intersect. To do this one first obtains once more the two opposite epipoles \(O_1''\) and \(O_2'\) (Fig. 4). If they are joined to the centres \(O_2\) and \(O_1\) that belong to them, the joining lines must coincide when the bundles of rays are in the right position.

{{< fig num="4" src="/imgs/translation/kruppa/finster-4.svg" caption="Two bundles of rays put back in place. The line joining O₁ and O₂ pierces both image planes, and the points where it does so are the epipoles O₂′ and O₁″. (Recalculated by the translator after the relations in Fig. 4 of the original)" alt="Figure 4. Two upright image planes e₁ and e₂ intersect, each with cross-lines and a principal point. The line joining the two centres, produced, passes through the planes at the epipoles. A point P₁ and its two images are also shown." class="ac-figure-detail" />}}

The position of the image planes and of the axes of the perspectives with respect to one another is now found by the following consideration. In the image planes \(e_1\) and \(e_2\) draw the corresponding epipolar rays \(O_2'P_1'\) and \(O_1''P_1''\). As the position of \(O_1\) with respect to \(e_1\) and to the principal point \(a_1\) of the first picture is known, the angle \(P_1'O_2'O_1 = \alpha_1\) and the inclination \(\beta_1\) of the plane \(P_1'O_2'O_1\) to \(e_1\) can be calculated or constructed. In the same way one finds the corresponding angles \(\alpha_2\) and \(\beta_2\) on the second picture. From \(\alpha_1\) and \(\alpha_2\) there results the angle

$$\gamma = 180^\circ - \alpha_1 - \alpha_2$$

that the two epipolar rays \(O_2'P_1'\) and \(O_1''P_1''\) enclose in space. Now one side \(\gamma\) and the two adjacent angles \(\beta_1\) and \(\beta_2\) are known in the trihedral angle that the planes \(e_1\) and \(e_2\) form with \(O_2'P_1'P_1''O_1''\), and the remaining parts can be calculated, namely the angle that the two image planes enclose with one another and the inclination of their line of intersection to the two epipolar rays.

> **If one length is known, for example the distance \(O_1O_2\) of the stations (the baseline), the distance of the two epipoles and all other lengths in the figure can be calculated.**[^scale]

To reconstruct single points, unless other considerations decide, it is simplest to choose a ground plane perpendicular to the two image planes \(e_1\) and \(e_2\), and to project on it the figure so far developed. The reconstruction of different points of space then follows in the simplest way in plan, on the principle of forward intersection.

The height of the points above the ground plane is most simply found by calculating the differences of height between the points and the stations, from vertical similar right-angled triangles, as fourth proportionals to known parts. With the letters of Fig. 5 the difference of height \(H\) is

$$H = \frac{h}{d'}\cdot D$$

{{< fig num="5" src="/imgs/translation/kruppa/finster-5.svg" caption="The horizontal distances from the station O to Q′ and Q are d′ and D. The height h in the picture is to d′ as the height H on the ground is to D. (Redrawn by the translator)" alt="Figure 5. From the station O a high point P is seen through the image plane e, which forms two similar upright right-angled triangles." />}}

The quantity \(h\) is to be taken from the picture, the quantities \(d'\) and \(D\) from the plan. Added to the height of the station, this gives the height of the point. As we see, the height is calculated twice. The two heights must agree as soon as the image points lie on corresponding epipolar rays.

[§ 16, on using a known rectangular block for comparison, is omitted.]

## 17. For something symmetrical, one is enough {#symmetry}

If the object to be reconstructed has a **plane of symmetry**, it should be noted that any picture \(e_1\) of the object taken from a station \(O_1\) gives us at the same time the picture \(e_2\) of the same object from a station \(O_2\), where both \(O_2\) and the plane \(e_2\) are to be taken as symmetrical to \(O_1\) and to the image plane \(e_1\) with respect to the object’s plane of symmetry. The picture \(e_2\) is simply the mirror image of \(e_1\), with the left and right views of the object exchanged.

{{< fig num="7" src="/imgs/translation/kruppa/en/finster-7.svg" caption="A house that is the same on left and right. A picture taken from the right, turned over, is a picture taken from the left. The lines joining symmetrical points run together in the photograph at the epipole. (Recalculated by the translator after the arrangement of Fig. 7 of the original)" alt="Figure 7. Above, the plan of a symmetrical house and two symmetrical stations. Below, two perspectives that are mirror images of one another, with the lines joining the corners of the house running together at a point." class="ac-figure-detail" />}}

But the epipoles on the two pictures \(e_1\) and \(e_2\) can here be given directly as well. They are the points in which the **lines joining the images of symmetrically placed points** intersect. (Compare Fig. 7.)

This also gives the number of pictures needed to reconstruct a symmetrical object. We see that one derived perspective, or any number of them, determines the object only up to \(\infty^4\) collineations that differ in form. An actual photograph leaves, besides similarity, a simply infinite manifold of collineations. Two direct perspectives determine the object up to scale.

> **One photograph with known inner orientation is enough to reconstruct the symmetrical object up to scale (by § 15).**[^single]

## 18. If it is not symmetrical, give it a mirror {#mirror}

[Shortened.]

When the objects are fairly small, the simplifying case of symmetry can be produced artificially by **photographing the object together with its mirror image**.

This method is to be recommended above all where perishable objects are to be recorded by photogrammetry, because here a single instantaneous exposure is enough instead of two simultaneous ones, provided that the inner orientation of the picture is known.

If it is not known, as will be the case especially with photographs through the microscope, because of the complicated construction of the objectives and the instability of the bellows camera used, the method of symmetry can be combined with that of the body of comparison. Of the many possibilities that exist in this respect I propose one as particularly suitable for many purposes.

> **Use 3 mirrors at right angles to one another**

on which the sides of a square of known length are scratched. An object placed inside the corner formed by the mirrors then appears mirrored seven times, and the 7 mirror images lie with the object at the 8 corners of a rectangular block whose planes of symmetry coincide with the planes of the mirrors. The object and its mirror images taken together then form a single object with 3 planes of symmetry, and the scratched lines give the elements of a body of comparison.[^mirror]

[An explanation of how coordinates are found from the eight images is omitted.]

[^metric]: {{< t-note "metric" >}} A camera for surveying has marks on its frame that show where the principal point is, and its focal length is measured beforehand. It is called a metric camera. Every lens in a mobile phone is now calibrated too before it leaves the factory.
[^scale]: {{< t-note "scale" >}} The scale is lost for good. From photographs alone one cannot tell a real house far away from a model close by. Navigation systems with a single ordinary camera still need an inertial sensor or a second lens to supply this one number.
[^single]: {{< t-note "single" >}} One photograph, plus the assumption that “it is the same on left and right”, gives a solid shape. Faces, chairs and cars are nearly symmetrical, and research in this century on recovering three-dimensional shape from a single photograph has used the same trick.
[^mirror]: {{< t-note "mirror" >}} In 1838 Wheatstone used [two mirrors](/translations/wheatstone-vision-1838/stereoscope/) to join two pictures into one solid. In 1899 Finsterwalder used three mirrors to split one picture into eight points of view.
