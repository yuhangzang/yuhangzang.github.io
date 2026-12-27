---
title: "Adding Up the Sky"
description: "Ring by ring, the whole sky adds up to a triangle. Even the distance of the Sun can be hidden in a sine."
weight: 109
book_number: "9"
---

[§§ 102–106, which divide luminous objects into circular, straight-edged and other shapes and distinguish cones of diverging and of converging light, are omitted.]

## Ring by ring {#zones}

{{< section-link "sec-107" >}}**107.** Let \(ADB\) be a hemisphere standing on the plane \(AB\), and let an infinitely small particle of that plane at the centre \(C\) be the thing to be illuminated. Rays fall on it through the cone \(MCS\) from the segment \(MDS\) of the sphere, which may be put in place of the light. From the centre \(C\) raise the perpendicular radius \(CD\), and draw \(MS\) and, infinitely near to it, \(ms\), meeting the axis \(CD\) at \(Q\) and \(q\). Then \(MSsm\) is an infinitely narrow zone of the sphere.

We have now to find the increase of illumination due to this zone. As it is parallel to the plane \(AB\) and its axis is the normal \(CD\), the angle of incidence of all its rays will be \(MCA\), and the sine of this is \(CQ\). The area of the zone, to which the quantity of rays falling on \(C\) is proportional, is as the piece \(Qq\) that it cuts off on the axis. The illumination will therefore be as the product of \(Qq\) and \(CQ\).

Complete the square \(CDEB\) and draw the diagonal \(CE\). Then \(QR=CQ\), and so the product \(CQ\cdot Qq\) is equal to the strip \(QRrq\). As a like strip in the triangle \(CDE\) corresponds to every zone, it is evident that the illumination due to the sum of the zones, or to the segment \(MDS\), is to be expressed by the sum of the strips, and so by the quadrilateral \(QRED\).

> **However large, then, the segment \(MDS\) of the sphere may be, only the line \(MS\) need be drawn, and the illumination due to it will be represented by the space \(QRED\). It will be to the absolute illumination, due to the whole hemisphere, as that space is to the whole triangle \(CDE\).**

{{< fig num="9" src="/imgs/translation/lambert/zones.svg" caption="On the left the hemisphere of the sky, cut into horizontal rings. On the right each ring becomes a thin strip of the triangle. The whole sky is the whole triangle. (Redrawn by the translator)" alt="Figure 9. A zone MSsm in the hemisphere ADB. On the right the diagonal of a square turns it into the strip QRrq, and the shaded part QRED represents the illumination from the light." class="ac-figure-detail" />}}

{{< section-link "sec-108" >}}**108.** As \(CE\) is the diagonal of a square whose side is the radius of the sphere, the area of the triangle \(CDE\) is half the square of the radius. The area of the triangle \(CQR\) is half the square of the side \(CQ\), or, what is the same, half the square of the cosine of the angle \(DCS\). Taking this from the former, there remains the space \(QRED\), equal to half the square of the sine of the same angle. And the angle \(DCS\) is the apparent semidiameter of the light. Doubling everything, we therefore get

{{< section-link "sec-109" >}}**109. Theorem V.**

> **If a luminous object whose apparent outline is circular hangs perpendicularly above a plane, the illumination arising from it will be to the absolute illumination as the square of the sine of the apparent semidiameter to the square of the whole sine.**

Written as a formula, with the apparent semidiameter \(\alpha\) and the absolute illumination 1,

$$E=\sin^2\alpha .$$

[§ 110 remarks that Euler reached the same result from different principles, but only because the circle is a special case. With any other figure the agreement vanishes.]

{{< section-link "sec-112" >}}**112.** From this it is at once clear that, as we hinted above, it is false to conclude that the absolute illumination is to that produced by a luminous body with a circular outline as the area of the whole hemisphere is to the area of the apparent disc. That ratio would be as unity to **twice** the square of the sine of half the apparent semidiameter. But it ought to be as unity to the square of the sine of the apparent semidiameter. For small segments of the sphere, such as the Sun’s disc presents, this second ratio is almost half the first.[^half]

## How bright the Sun is overhead {#overhead}

{{< section-link "sec-113" >}}**113.** From what has been said there now flows another proposition no less neat, which you will find everywhere, but assumed for nothing rather than demonstrated. It concerns a luminous body of spherical shape, such as the Sun, the Moon and the other planets.

{{< section-link "sec-114" >}}**114.** Let \(CB\) be the semidiameter of the Sun or of any spherical luminous body. From its centre draw the axis \(CAE\), and on it let there be the plane \(E\) to be illuminated. From \(E\) draw the line \(ED\) touching the circle, and to this from the centre \(C\) the perpendicular \(CD\). Then \(EC\) is the distance of the plane from the centre, the angle \(DEC\) is the apparent semidiameter of the luminous body, and \(CD\) is the true one. If \(CE\) is regarded as the whole sine, \(CD\) will be the sine of the apparent semidiameter. This sine will therefore be inversely as the distance \(EC\), and its square inversely as the square of the distance. But the illumination at \(E\) is as the square of this sine. From this follows

{{< section-link "sec-115" >}}**115. Theorem VI.**

> **If the luminous body is spherical, the absolute illumination at its surface \(A\) will be to any other normal illumination at \(E\) as the square of the distance \(CE\) to the square of the semidiameter \(CA\) of the body, and so inversely as the square of the distance of the object \(E\) from the centre \(C\) of the body.**[^sphere]

## The other way round: a small light shining everywhere {#seven}

[§§ 120–123 derive Theorem V again by integration. The area of a zone, \(2\pi\sin v\,dv\), is multiplied by the sine of the angle of incidence, \(\cos v\), which gives

$$\int_0^{\alpha}2\pi\sin v\cos v\,dv=\pi\sin^2\alpha ,$$

so that the illumination from the whole hemisphere is \(\pi\). Here and in what follows Lambert takes the brightness of the light as 1.]

{{< section-link "sec-124" >}}**124–125.** Let \(C\) be an infinitely small particle of a luminous surface, with radius \(z\) and area \(\pi z^2\). The question now is what quantity of rays the particle \(C\) sheds through any given luminous cone \(MCS\).

The quantity of the rays issuing depends, first, on the splendour of the particle; second, on its area; third, on the angle of emission, since the quantity of rays that issue at a slant is diminished as the sine of this angle. Call the angle \(MCD\) \(v\), and the sine of emission will be \(\cos v\). The quantity of rays falling at the angle \(MCA\) on the zone \(MSsm\) will therefore be

$$2\pi^2z^2\cos v\sin v\,dv .$$

By integrating we have the quantity of rays that spread through the luminous cone \(MCS\), which is \(\pi^2z^2\sin^2v\). But \(\pi z^2\) is the area of the little circle \(C\), and \(\pi\sin^2v\) is the area of the base of the cone, whose side is 1. An elegant theorem therefore flows from this too.

{{< section-link "sec-126" >}}**126. Theorem VII.**

> **Let \(MCcS\) be a cone whose axis is perpendicular to its base \(MS\), and which is cut off so that the section \(Cc\) is infinitely small and also perpendicular to the axis, the side \(CM\) being 1. If the section \(Cc\) is luminous and sheds rays through the cone on the base, their quantity will be the product of the area of the section \(Cc\) and the area of the base \(MS\).**

{{< section-link "sec-128" >}}**128. Theorem VIII.**

> **If the base \(MS\) of the cone is conceived to be luminous, the quantity of rays falling on the infinitely small section \(Cc\) will be the product of the area of the section \(Cc\) and the area of the luminous base \(MS\). If the splendour is the same in both cases, then, that quantity will be equal.**[^etendue]

## Coming in at a slant {#oblique}

[§§ 130–134 work out the case of a circular light hanging obliquely above a plane. In what follows the whole disc is supposed to be above the horizon. The “area of the apparent disc” here means the area \(\pi\sin^2\alpha\) of the circular base that the cone of light cuts off in the unit sphere.]

{{< section-link "sec-135" >}}**135. Theorem IX.**

> **Let a circular or spherical luminous body hang in any position above a given plane. The illumination of the plane will be the product of the sine of the altitude of its centre and the area of the apparent disc.**

{{< section-link "sec-137" >}}**137. Theorem X.** The absolute illumination is to the illumination from such a body as unity to the product of the sine of the altitude of its centre and the square of the sine of its apparent semidiameter. With \(h\) for the altitude,

$$\frac{E}{E_{\text{abs}}}=\sin h\,\sin^2\alpha .$$

{{< section-link "sec-139" >}}**139. Theorem XI.** If the same circular or spherical body, with its centre at the same distance, hangs above a given plane once perpendicularly and once obliquely, the normal illumination will be to the oblique illumination as the whole sine to the sine of the altitude of the centre in the second case.

{{< section-link "sec-140" >}}**140.** These theorems have something unexpected in them, and it is this that makes them so neat. It was quite open to doubt whether the slants of the rays that issue from the several points of a circular or spherical body, and arrive at the plane, could be drawn together as it were into one sum, so that the mean of them all should answer to the altitude of the **centre**. [Halley](https://en.wikipedia.org/wiki/Edmond_Halley) did take this altitude when he inquired into the heating power of the Sun’s rays, but, if I am not mistaken, only as nearly true. That it is the mean altitude which stands **exactly** for all the others I have nowhere yet seen demonstrated.

[§§ 141–187, on the illumination from windows, eaves and other straight-edged lights and on the quantity of rays passing between two surfaces, are omitted.][^polygon]

[^half]: {{< t-note "half" >}} The Sun’s apparent semidiameter is about 16′, and \(\sin^2 16'\) is about 1/46,000. If the whole sky were as bright as the Sun, then, the ground would be 46,000 times as bright as it is. Reckoning by area alone, without regard to the angle of incidence, we should get 92,000 times, twice too much.
[^sphere]: {{< t-note "sphere" >}} The inverse-square law was first stated for a “point”. The Sun is not a point, and close to it the parts of its surface are at different distances from us. Lambert proves that for a uniformly bright sphere the law is not in error by even a little, provided we measure from **the centre of the sphere**.
[^etendue]: {{< t-note "etendue" >}} Whichever of the two areas shines on the other, it comes to the same. Optical engineers now call this symmetrical quantity [étendue](https://en.wikipedia.org/wiki/Etendue). That ray tracing can start from the eye and work backwards rests on the same symmetry.
[^polygon]: {{< t-note "polygon" >}} In §§ 145–152 Lambert gave an exact formula for a polygonal light, in which each edge is worked out separately and the results are added. When researchers in computer graphics worked on soft area lights in the 1980s they brought it back, and it is still in use.
