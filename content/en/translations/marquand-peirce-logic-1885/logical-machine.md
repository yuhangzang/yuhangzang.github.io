---
title: "A Red-Cedar Post"
description: "Sixteen pointers, ten keys, and a wooden box thirty-two centimetres high."
weight: 101
book_number: "1"
---

**A New Logical Machine**

*By Allan Marquand, Ph.D. Presented by Invitation, November 11, 1885.*

During the year 1881 I constructed a logical machine somewhat similar to the well-known machine of [Prof. Jevons](/translations/jevons-inference-1870/), and printed logical diagrams for problems involving as many as ten terms.[^diagrams] This earlier instrument and the logical diagrams formed the basis of the machine illustrated on the accompanying plate.

The new machine was constructed in Princeton during the winter of 1881–82, by my friend Prof. C. G. Rockwood, Jr., whose mechanical skill and untiring patience gave me invaluable assistance. The machine was made from the wood of a red-cedar post, which once formed part of the enclosure of Princeton’s oldest homestead.[^homestead] It measures 32 cm. high by 21 cm. wide and 15 cm. deep.

Like the instrument of Prof. Jevons, and that of [Prof. Venn](/translations/venn-diagrams-1880/machines/), it is constructed for problems involving only four terms, but more readily than either of those instruments admits of being extended for problems involving a larger number of terms.

## The face {#face}

{{< fig num="1" src="/imgs/translation/marquand-peirce/face.svg" caption="The face of the machine: sixteen pointers in four rows and four columns, with ten keys below. A fallen pointer marks a combination that has been excluded; this is the state after Problem I in the next chapter. (Redrawn)" alt="The front of the machine. Sixteen pointers form a square, with the keys 1 and 0 and eight letter keys beneath." class="ac-figure-detail" />}}

The face of the machine (Fig. I.) presents to view sixteen small pointers representing the sixteen logical combinations of the symbols A, B, C, and D, with their negatives *a*, *b*, *c*, *d*. These combinations are so arranged that all the A combinations are found in the two vertical columns to our left, the *a* combinations in the two vertical columns to the right. The A combinations are subdivided vertically into the B and *b* combinations, and the *a* series in like manner. Both are also subdivided horizontally into the C and *c* combinations, and each of these again into the D and *d* combinations.

Thus the uppermost pointer to the left represents the combination ABCD, the horizontally adjoining one A*b*CD, the next *a*BCD, and so on until we reach the lowermost to the right, which is *abcd*.[^karnaugh] Below the pointers may be seen the two operation keys marked 1 and 0, and the four positive and four negative letter keys under their respective symbols.

The 1 key may be called the *restoration* key. It prepares the machine for a new problem, by raising all the pointers to the horizontal position. The 0 key may be called the *destruction* key, as when pressed down it allows the pointers to fall.

The function of a letter key is to sustain in the horizontal position the pointers representing the corresponding negative combinations. Thus, if the A key is pressed, the *a* pointers are sustained; if the *b* key is pressed, the B pointers are sustained; and similarly for all the remaining letter keys.

## Behind the face {#inside}

Turning now to Fig. II., the mechanism by which this is effected will be easily seen.

{{< fig num="2" src="/imgs/translation/marquand-peirce/en/inside.svg" caption="Behind the face. Each letter key pulls two rods through a pair of cat-gut strings, and the pins on the rods hold up the corresponding drops. (Redrawn; only the strings of the A and C keys are shown)" alt="The back of the face. Vertical and horizontal rods form a grid with a drop beside each crossing, and strings run down to the keys." class="ac-figure-detail" />}}

On the inner face of the machine, and corresponding to the pointers, are sixteen drops, some of which are pictured in the horizontal position, and some as fallen. The two operation keys move rectangular frameworks, each consisting of four vertical brass rods fastened together, and carrying pins which reach all of the sixteen drops. The framework of the 0 key moves on the inner, that of the 1 key on the outer side of the drops, both horizontally.

If we wish to bring all the pointers to the horizontal position and hold them there, both operation keys are pressed down. The 1 key raises all the drops. Releasing first the 0 key, its framework is drawn back by a fixed spring, and by means of its pins holds the drops in position; on releasing the 1 key, its framework is drawn back so as not to interfere with subsequent operations.

Each letter key operates two vertical or two horizontal rods, free to revolve on their axes. In each rod are set four pins, conveniently bent, so that when the rods are partially revolved, by pressure of the letter keys, the pins are made to sustain the drops in the horizontal position without raising those which have fallen. The rods return to their original position, by means of small spiral springs, as soon as the pressure of the letter keys is released.

The desired motion is communicated to the rods by means of cat-gut strings, there being two such strings from each letter key. Thus the A key operates the two vertical rods which are to hold the *a* drops; the *b* key the rods for holding the B drops; and the other letter keys in like manner.

By this device it will be seen that, if we should press the A key (this holds the *a* combinations), and then the 0 key, only the A pointers will fall; or, if both the A and B keys are depressed (this holds the *a* and *b* combinations), and then the 0 key, only the AB pointers will fall; and similarly for the other combinations.

[^diagrams]: Author’s note. *Philos. Mag.*, October, 1881, pp. 266–270.
[^homestead]: {{< t-note "homestead" >}} Princeton’s “oldest homestead” often means Morven, the house of the Stockton family, but the paper does not say so.
[^karnaugh]: {{< t-note "karnaugh" >}} Set out in a square, logical combinations show their pattern to the eye. The [Karnaugh map](https://en.wikipedia.org/wiki/Karnaugh_map), proposed by Maurice Karnaugh in 1953 for simplifying switching circuits, is also a square of four rows and four columns for four variables. Karnaugh ordered the rows and columns so that neighbours always differ in one letter. Marquand follows the order of subdivision, and his two middle columns differ in two.
