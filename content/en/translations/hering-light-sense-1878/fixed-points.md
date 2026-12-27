---
title: "Once the Change in Three Lights Is Known"
description: "If both laws hold, the change in three lights gives the change in all. And there are a few points that no retuning moves."
weight: 111
book_number: "11"
---

[Von Kries, “Theoretical Studies on the Retuning of the Visual Organ” (1902), from pp. 151–155.]

## Are three lights enough? {#three}

Things admit of an especially simple and interesting mathematical treatment if we take both the law of persistence and the law of proportionality for granted. After what has been said, we shall be led not so much to propositions whose truth we can assert as to propositions that it is especially desirable to test by experiment.

Since lights that look alike can stand for one another, the effects of retuning can also be shown on the colour chart. The effect on a single light can always be represented as if one unit of the light at the point \(L\) had been changed into the quantity \(q\) of the light at the point \(M\).

The apparent changes of all lights then hang together in a simple way. If

$$\begin{aligned}
\text{one unit of}\ L_1\ &\text{becomes}\ q_1\ \text{units of}\ M_1,\\
\text{one unit of}\ L_2\ &\text{becomes}\ q_2\ \text{units of}\ M_2,\\
\text{one unit of}\ L_3\ &\text{becomes}\ q_3\ \text{units of}\ M_3,
\end{aligned}$$

then the change in any other light is already fixed. For every light can be matched optically by a linear function of the three lights \(L_1,L_2,L_3\); and on the assumptions we have made, its changed appearance is found by putting together in the same way the lights into which these three have been changed.

**A knowledge of the apparent change in three lights would thus suffice to calculate the change in any other.**[^matrix]

## Points that do not move {#fixed-points}

If the retuning were really a “fatigue” of three components in the sense of Helmholtz’s theory, the shifts on the chart would follow from the proportions in which each of the three had changed its excitability. A light that acted on only one of them would be altered in strength but would undergo **no shift on the colour chart**.

To name such points without presuming any theory, we can call them **invariable points**.

{{< fig num="12" src="/imgs/translation/hering-kries/en/tafel.svg" caption="Retuning on the colour chart. The three corners are the three components, and the curved line encloses the actual lights. The coefficients for the red, green and blue components are 0.6, 0.6 and 1. The points drawn move towards the blue corner. That corner does not move, nor do the points on the side facing it, which is the exception mentioned in the author’s note below. (Drawn by the translator.)" alt="A triangle with a horseshoe curve inside it and small points with arrows towards the blue corner; the blue corner and the opposite side are marked in red and stay where they are." class="ac-figure-detail" />}}

If there are in reality no lights that act on one component alone, these points fall outside the real part of the chart, and could not be found directly by experiment. It is therefore of interest that **they can be calculated**, if enough other shifts are known.

This is especially simple for a dichromatic colour system, and presumably also for a trichromatic one if stimuli and retunings are confined to one complementary series, say yellow and blue. The chart then shrinks to a line. Take any two lights \(L_1\) and \(L_2\), and let the retuning change

$$\begin{aligned}
L_1&\ \text{into}\ \alpha L_1+\beta L_2,\\
L_2&\ \text{into}\ \gamma L_1+\delta L_2.
\end{aligned}$$

Then any light \(L_1+xL_2\) becomes

$$(\alpha+x\gamma)\,L_1+(\beta+x\delta)\,L_2.$$

The condition for an invariable point is that the ratio of the two lights has not changed, that is,

$$x=\frac{\beta+x\delta}{\alpha+x\gamma}.$$

The solution of this quadratic equation gives the two roots

$$x=\frac{\delta-\alpha}{2\gamma}\pm\sqrt{\left(\frac{\delta-\alpha}{2\gamma}\right)^2+\frac{\beta}{\gamma}}.$$

In general then **two** invariable points appear to be possible. But it is conceivable that the quantity under the root vanishes, so that there is only one, or that it is negative, so that no invariable points actually occur on the colour line.[^eigen]

## Three components {#three-components}

For the normal, trichromatic system the treatment is somewhat more involved but on the whole similar. Let the retuning change

$$\begin{aligned}
L_1&\ \text{into}\ \alpha L_1+\beta L_2+\gamma L_3,\\
L_2&\ \text{into}\ \delta L_1+\varepsilon L_2+\zeta L_3,\\
L_3&\ \text{into}\ \eta L_1+\vartheta L_2+\varkappa L_3.
\end{aligned}$$

Any light can be put equal to the mixture \(L_1+xL_2+yL_3\). The condition for an invariable point is

$$x=\frac{\beta+x\varepsilon+y\vartheta}{\alpha+x\delta+y\eta},\qquad
y=\frac{\gamma+x\zeta+y\varkappa}{\alpha+x\delta+y\eta}.$$

If one of the unknowns is eliminated, an equation of the fourth degree results, whose roots cannot be surveyed at once from the mathematical form alone. But the nature of the problem teaches us directly that there can be **no more than three** invariable points. For if we lay down that three given points of the chart are to be invariable, and fix the apparent change of quantity for each by a coefficient, the whole system of shifts is determined, and in such a way that no other point can remain where it was.[^line]

## Why it is worth calculating {#why}

With special reference to Helmholtz’s theory of fatigue, the calculation of the invariable points from a larger body of experiments would be of great interest. It would open a way of fixing the place of the components in the colour chart, which cannot be done directly. But above all, whether such points are found at all, how many there are, and whether they keep their place would be a valuable criterion for the correctness of the whole conception from which we have set out.

What conclusions Hering’s theory would lead to in the same matter is not easy to judge. Its simplest and best known ideas do not even lead to an explanation of the law of persistence, and a number of further assumptions have to be added. [A discussion of the additional assumptions of Hering and his pupils is omitted.] So far as I can see, one would have to expect only two invariable points, those that correspond to the isolated activity of the two coloured substances.

From the facts already known little can be concluded for the present, and hardly anything with certainty. Homogeneous yellow gains considerably in saturation when the eye has been fatigued by blue. This seems to teach that the components calculated from the dichromatic systems cannot be invariable points, for according to that calculation spectral yellow should not act on the blue component at all, and should already be saturated. One must bear in mind, however, that it is not yet established whether these gains in saturation also hold for a range of stimuli in which the law of proportionality is true. So it cannot yet be judged with full certainty whether Helmholtz’s idea of changes in excitability really proves insufficient here, or whether there is also some change of the inner state, perhaps a very considerable one, that is not to be regarded as a change of excitability at all.[^cones]

[^matrix]: {{< t-note "matrix" >}} The three lights must be suitably chosen, so that none of them can be expressed linearly by the other two. The numbers in the combination may also be negative, and in an experiment that share of light is then moved to the other side of the match. With the three lights as a basis, the coordinates of what they become are the three columns of a 3×3 matrix. Only if each of the three vectors changes its length and not its direction is it enough to write down three coefficients.
[^eigen]: {{< t-note "eigen" >}} An invariable point stands for a direction. The non-zero vectors in that direction are [eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors) of the matrix, and the factor by which the quantity of light is multiplied is the eigenvalue. The original uses neither word.
[^line]: Author’s note. The only case to be excepted is that in which two of these coefficients are chosen equal. Then there results not one more invariable point but a whole line, all of whose points have this property.
[^cones]: {{< t-note "cones" >}} The [LMS colour space](https://en.wikipedia.org/wiki/LMS_color_space) of modern colour science uses the responses of the three kinds of cone as coordinates. The sensitivity curves of the long-wave and medium-wave cones overlap a great deal, and so the stimulus that one corner of the chart stands for cannot always be made with actual light.
