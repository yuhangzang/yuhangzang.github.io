---
title: "A Number for Every Digit"
description: "To multiply two digits, add their numbers. Ludgate says the set cost him some difficulty to arrange."
weight: 103
book_number: "3"
---

In referring to the numbers stored in the machine, the difficulty arises as to whether we refer to them as mere numbers in the restricted arithmetical sense, or as quantities, which, though always expressed in numerals, are capable of practically infinite variation. In the latter case they may be regarded as true mathematical variables. It was Babbage’s custom (and one which I shall adopt) when referring to them in this sense to use the term “Variable” (spelt with capital V), while applying the usual meanings to the words “number” and “variable.”

## The shuttles {#shuttles}

In my machine each Variable is stored in a separate shuttle, the individual figures of the Variable being represented by the relative positions of protruding metal rods or “type,” which each shuttle carries. There is one of these rods for every figure of the Variable, and one to indicate the sign of the Variable. Each rod protrudes a distance of from 1 to 10 units, according to the figure or sign which it is at the time representing.

The shuttles are stored in two co-axial cylindrical shuttle-boxes, which are divided for the purpose into compartments parallel to their axis. The present design of the machine provides for the storage of 192 Variables of twenty figures each; but both the number of Variables and the number of figures in each Variable may, if desired, be greatly increased. It may be observed, too, that the shuttles are quite independent of the machine, so that new shuttles, representing new Variables, can be introduced at any time.[^shuttle]

{{< fig num="2" src="/imgs/translation/ludgate/en/shuttle.svg" caption="A shuttle. How far each rod protrudes gives its digit. This one holds 8132; the places before it are zeros. (Drawn by the editor from the text)" alt="Figure 2. A shuttle with metal rods protruding to different lengths, marking the sign rod and the digits 8, 1, 3 and 2." class="ac-figure-detail" />}}

When two Variables are to be multiplied together, the corresponding shuttles are brought to a certain system of slides called the *index*, by means of which the machine computes the product. It is impossible precisely to describe the mechanism of the index without drawings; but it may be compared to a [slide-rule](https://en.wikipedia.org/wiki/Slide_rule) on which the usual markings are replaced by movable blades.

The index is arranged so as to give several readings simultaneously. The numerical values of the readings are indicated by periodic displacements of the blades mentioned, the duration of which displacements are recorded in units measured by the driving shaft on a train of wheels called the *mill*, which performs the carrying of tens, and indicates the final product.

The product can be transferred from thence to any shuttle, or to two shuttles simultaneously, provided that they do not belong to the same shuttle-box. The act of inscribing a new value in a shuttle automatically cancels any previous value that the shuttle may have contained.

The fundamental action of the machine may be said to be the multiplying together of the numbers contained in any two shuttles, and the inscribing of the product in one or two shuttles. It may be mentioned here that the fundamental process of Babbage’s Engine was not multiplication but addition.

## Index numbers instead of logarithms {#index-numbers}

Though the index is analogous to the slide-rule, it is not divided logarithmically, but in accordance with certain *index numbers*, which, after some difficulty, I have arranged for the purpose. I originally intended to use the logarithmic method, but found that some of the resulting intervals were too large; while the fact that a logarithm of zero does not exist is, for my purpose, an additional disadvantage. The index numbers (which I believe to be the smallest whole numbers that will give the required results) are contained in the following tables:—

**Table 1**

| Unit | Simple Index No. | Ordinal |
|:--:|:--:|:--:|
| 0 | 50 | 9 |
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 7 | 4 |
| 4 | 2 | 2 |
| 5 | 23 | 7 |
| 6 | 8 | 5 |
| 7 | 33 | 8 |
| 8 | 3 | 3 |
| 9 | 14 | 6 |

**Table 2**

| Partial product | Comp. Index No. | Partial product | Comp. Index No. | Partial product | Comp. Index No. |
|:--:|:--:|:--:|:--:|:--:|:--:|
| 1 | 0 | 15 | 30 | 36 | 16 |
| 2 | 1 | 16 | 4 | 40 | 26 |
| 3 | 7 | 18 | 15 | 42 | 41 |
| 4 | 2 | 20 | 25 | 45 | 37 |
| 5 | 23 | 21 | 40 | 48 | 11 |
| 6 | 8 | 24 | 10 | 49 | 66 |
| 7 | 33 | 25 | 46 | 54 | 22 |
| 8 | 3 | 27 | 21 | 56 | 36 |
| 9 | 14 | 28 | 35 | 63 | 47 |
| 10 | 24 | 30 | 31 | 64 | 6 |
| 12 | 9 | 32 | 5 | 72 | 17 |
| 14 | 34 | 35 | 56 | 81 | 28 |

Comp. index numbers of zero:—50, 51, 52, 53, 57, 58, 64, 73, 83, 100.

**Table 3**

| Comp. Index No. | Partial product | Comp. Index No. | Partial product | Comp. Index No. | Partial product | Comp. Index No. | Partial product |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| 0 | 1 | 17 | 72 | 34 | 14 | 51 | 0 |
| 1 | 2 | 18 | — | 35 | 28 | 52 | 0 |
| 2 | 4 | 19 | — | 36 | 56 | 53 | 0 |
| 3 | 8 | 20 | — | 37 | 45 | 54 | — |
| 4 | 16 | 21 | 27 | 38 | — | 55 | — |
| 5 | 32 | 22 | 54 | 39 | — | 56 | 35 |
| 6 | 64 | 23 | 5 | 40 | 21 | 57 | 0 |
| 7 | 3 | 24 | 10 | 41 | 42 | 58 | 0 |
| 8 | 6 | 25 | 20 | 42 | — | 59 | — |
| 9 | 12 | 26 | 40 | 43 | — | 60 | — |
| 10 | 24 | 27 | — | 44 | — | 61 | — |
| 11 | 48 | 28 | 81 | 45 | — | 62 | — |
| 12 | — | 29 | — | 46 | 25 | 63 | — |
| 13 | — | 30 | 15 | 47 | 63 | 64 | 0 |
| 14 | 9 | 31 | 30 | 48 | — | 65 | — |
| 15 | 18 | 32 | — | 49 | — | 66 | 49 |
| 16 | 36 | 33 | 7 | 50 | 0 |  |  |

Col. 1 of Table 1 contains zero and the nine digits, and col. 2 of the same Table the corresponding *simple index numbers*. Col. 1 of Table 2 sets forth all *partial products* (a term applied to the product of any two units), while col. 2 contains the corresponding *compound index numbers*. The relation between the index numbers is such that the sum of the simple index numbers of any two units is equal to the compound index number of their product.

Table 3 is really a re-arrangement of Table 2, the numbers 0 to 66 (representing 67 divisions on the index) being placed in col. 1, and in col. 2, opposite to each number in col. 1 which is a compound index number, is placed the corresponding simple product.[^irish]

{{< irish-log >}}

[^shuttle]: {{< t-note "shuttle" >}} In a loom the shuttle carries the weft thread to and fro, so the name fits the figure of “weaving numbers into algebraic patterns.” A store that can be taken out and replaced also recalls the later exchangeable disk.
[^irish]: {{< t-note "irish" >}} These index numbers are now called [Irish logarithms](https://en.wikipedia.org/wiki/Irish_logarithm). Like logarithms, they turn multiplication into addition, but they only have to serve the ten digits. 2, 4 and 8 are powers of 2 and take 1, 2 and 3; the numbers for 3, 5 and 7 must avoid every sum already in use, which pushes them up to 7, 23 and 33. A related device, for multiplication modulo a prime, goes back to Jacobi in the nineteenth century (see [Zech’s logarithm](https://en.wikipedia.org/wiki/Zech%27s_logarithm)).
