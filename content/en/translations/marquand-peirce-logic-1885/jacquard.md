---
title: "From Hand-Loom to Jacquard Loom"
description: "Six handles and several faces: can a machine learn to leave a term out?"
weight: 105
book_number: "5"
---

Mr. Marquand’s machines, even with only four letters, facilitate the treatment of problems in more letters, while still leaving considerable for the mind to do unaided. It is very desirable a machine on the same principle should be constructed with six letters.

It would be a little more elegant, perhaps, instead of two keys to each letter, to have a handle which should stand up when the letter was not used, and be turned to the right or left, according as the letter was to be used, positively or negatively.

## A face that ignores a letter {#elimination}

An obvious extension of the principle of the machine would also render it possible to perform elimination. Thus, if six letters, A, B, C, D, E, F, were used, there could be an additional face which should simply take no notice of F, a third which should take no notice of F or E, a fourth which should take no notice of F, E or D; and these would suffice.

With such a machine to represent AB + CD, we should proceed as follows:

1. Put down handle E to the left. [The left hand would naturally signify the negative.]
2. Leaving it down, put down handle A to the right and then bring it back after pulling the cord.
3. Put down handle B to the right and pull the cord, and then restore handles B and E to the vertical.
4. Next, put down handle F to the left and successively put down the handles C and D to the right, as before.
5. After restoring these to the vertical, put down handles E and F to the right, and pull the cord.

Then we should see on the third face

> (A + B + C + D)(A + *b* + C + D)(A + *b* + C + *d*)(A + B + C + *d*)

or, what comes to the same thing,

> *a*BCD + *ab*CD + ABC*d* + ABCD + A*b*CD + AB*cd* + AB*c*D.[^tseitin]

## The logic of relations {#relations}

I do not think there would be any great difficulty in constructing a machine which should work the [logic of relations](https://en.wikipedia.org/wiki/Relation_algebra) with a large number of terms. But owing to the great variety of ways in which the same premises can be combined to produce different conclusions in that branch of logic, the machine, in its first state of development, would be no more mechanical than a hand-loom for weaving in many colors with many shuttles.

The study of how to pass from such a machine as that to one corresponding to a [Jacquard loom](https://en.wikipedia.org/wiki/Jacquard_machine), would be likely to do very much for the improvement of logic.[^jacquard]

*C. S. Peirce.*

[^tseitin]: {{< t-note "tseitin" >}} First “not E, or A” and “not E, or B” are entered, which says “if E, then AB”; next “if F, then CD”; last “E or F.” Ignore E and F and what remains is AB + CD. Two new letters stand in for the brackets and are then eliminated, the same idea as the *t* at the end of the [last chapter](../machines-as-reasoners/). The seven combinations were checked by enumeration. They are the unshaded circles of the figure in [Chapter 3](../reasoning/#circles) under the conjugate reading.
[^jacquard]: {{< t-note "jacquard" >}} Babbage had taken the idea of his Analytical Engine’s cards from the Jacquard loom; see [Menabrea and Lovelace](/translations/menabrea-lovelace-1843/operations/#jacquard). As Peirce wrote, [Herman Hollerith](/translations/hollerith-tabulation-1889/) was putting punched cards to work on population statistics.
