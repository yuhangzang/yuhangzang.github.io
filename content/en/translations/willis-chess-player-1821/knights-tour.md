---
title: "The Knight’s Move over the Chess Board"
description: "The knight visits every square once and only once: thirty-eight routes, from a board of 12 squares to the full 64."
weight: 107
book_number: "7"
---

*Appendix*

The [Knight’s](https://en.wikipedia.org/wiki/Knight_(chess)) move over the chess board[^tour] has engaged the attention of so many scientific men, that I cannot doubt that a collection of different solutions of the problem will prove acceptable to all admirers of chess.

## Terminable and interminable {#terminable}

The Knight’s path is of two kinds—terminable and interminable—it is interminable, whenever the last, or concluding, move of a series be made on a square, which lies within the Knight’s reach of that from which he originally set out—and terminable in every other instance.[^closed]

[Euler](https://en.wikipedia.org/wiki/Leonhard_Euler) published a paper[^euler] in the Memoirs of the Academy of Berlin, 1759, which contains a method of filling up all the squares, setting out from one of the corners. It also contains an endless or interminable route; and explains a principle by which these routes may be varied so as to end upon any square. [Montmort](https://en.wikipedia.org/wiki/Pierre_Raymond_de_Montmort), [Demoivre](https://en.wikipedia.org/wiki/Abraham_de_Moivre), and [Mairan](https://en.wikipedia.org/wiki/Jean-Jacques_d%27Ortous_de_Mairan), have severally given solutions of the same problem. These solutions will be found in the following collection.

{{< fig num="19" src="/imgs/translation/willis/en/fig-tour.svg" caption="No. 32, an interminable route of the author’s. After 64 squares one more move brings the knight back to the start (animation by the editor from the plate)" alt="A board of eight by eight squares on which the knight moves from square to square, leaving a line behind it; the number of squares visited is shown at the right." />}}

## Smaller boards {#smaller-boards}

Observing that the Automaton, under the direction of Mr. Maelzel, occasionally traversed half the board, I was induced to pursue the subject, and I found that the move might be performed on any parallelogram consisting of twelve squares and upwards, with the exception of *fifteen* and *eighteen* squares.[^sixteen] The whole board admits of a great variety both in the terminable and interminable routes.

In describing the Knight’s path, I have preferred lines to figures; the former giving a clearer idea of the plan pursued, and affording a greater facility of comparing one route with another, than the latter.

## List of the Knight’s Moves {#list}

*Contained in Plates 6, 7, 8, 9, and 10.*[^nineteen]

### Methods of performing the move on parallelograms less than the whole board {#list-smaller}

| No. | Squares | Board (across × down) | Kind |
|:--|:--|:--|:--|
| 1 | 12 | 3 × 4 | terminable |
| 2 | 20 | 4 × 5 | terminable |
| 3 | 25 | 5 × 5 | terminable |
| 4 | 21 | 7 × 3 | terminable |
| 5 | 24 | 8 × 3 | terminable |
| 6 | 24 | 4 × 6 | terminable |
| 7 | 30 | 5 × 6 | terminable |
| 8 | 36 | 6 × 6 | terminable |
| 9 | 28 | 7 × 4 | terminable |
| 10 | 32 | 8 × 4 | terminable |
| 11 | 35 | 7 × 5 | terminable |
| 12 | 40 | 8 × 5 | terminable |
| 13 | 42 | 7 × 6 | terminable |
| 14 | 48 | 8 × 6 | terminable |
| 15 | 49 | 7 × 7 | terminable |
| 16 | 56 | 8 × 7 | terminable |
| 17 | 48 | 8 × 6 | interminable |
| 18 | 56 | 8 × 7 | interminable |

The third column is the editor’s, taken from the figures.

### Routes over the whole board {#list-whole}

| No. | Kind | By |
|:--|:--|:--|
| 20–23 | terminable | Euler |
| 24, 25 | terminable | Demoivre |
| 26 | terminable | Mairan |
| 27 | terminable | Montmort |
| 28, 29 | terminable | the Author |
| 30 | interminable | Euler |
| 31 | interminable | Mons. W.[^mr-w] |
| 32–39 | interminable | the Author |

{{< fig num="14" src="/imgs/translation/willis/en/plate-06.svg" class="ac-figure-detail" caption="Nos. 1 to 12, terminable routes on small boards. The dots are the two ends (Plate 6, redrawn)" alt="Twelve rectangular boards of various sizes, each with a knight’s route." />}}

{{< fig num="15" src="/imgs/translation/willis/en/plate-07.svg" class="ac-figure-detail" caption="Nos. 13 to 18, smaller boards; Nos. 20 and 21, routes by Euler over the whole board (Plate 7, redrawn)" alt="Eight boards, each with a knight’s route." />}}

{{< fig num="16" src="/imgs/translation/willis/en/plate-08.svg" class="ac-figure-detail" caption="Nos. 22 to 27, terminable routes over the whole board (Plate 8, redrawn)" alt="Six boards of eight by eight squares, each with a knight’s route." />}}

{{< fig num="17" src="/imgs/translation/willis/en/plate-09.svg" class="ac-figure-detail" caption="Nos. 28 and 29, terminable; Nos. 30 to 33, interminable (Plate 9, redrawn)" alt="Six boards of eight by eight squares, each with a knight’s route." />}}

{{< fig num="18" src="/imgs/translation/willis/en/plate-10.svg" class="ac-figure-detail" caption="Nos. 34 to 39, interminable routes by the author (Plate 10, redrawn)" alt="Six boards of eight by eight squares, each with a knight’s route." />}}

[^tour]: {{< t-note "tour" >}} Now called the [knight’s tour](https://en.wikipedia.org/wiki/Knight%27s_tour). In the language of graph theory it is a search for a [Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path). It was one of the things the Automaton performed.
[^closed]: {{< t-note "closed" >}} The two kinds are now called open and closed tours.
[^euler]: {{< t-note "euler" >}} *Solution d’une question curieuse qui ne paroit soumise à aucune analyse* (“Solution of a curious question which does not seem to be subject to any analysis”), [number 309 in the Euler Archive](https://scholarlycommons.pacific.edu/euler-works/309/).
[^sixteen]: {{< t-note "sixteen" >}} Sixteen squares should be added: a 4 × 4 board has no tour either. An exhaustive search by program shows that among rectangles with sides from 3 to 8 and at least 12 squares, just three have none: 3 × 5, 3 × 6 and 4 × 4. The author’s Nos. 1 to 16 do not include 4 × 4.
[^nineteen]: {{< t-note "nineteen" >}} There are thirty-eight routes, numbered 1 to 39: both the list and the plates go from 18 to 20 without explanation. For the redrawing every route was read from the scan and checked by program. Every step is a knight’s move, every square is visited once, and the terminable and interminable routes are as the list says.
[^mr-w]: {{< t-note "mr-w" >}} “Mons. W.” in the list and “By M. W....” on the plate. Who this was is not known.
