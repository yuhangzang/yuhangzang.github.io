---
title: "Editor’s Note"
description: "A short note by the editor: where the text comes from, how to read the symbols, and the main terms."
weight: 20
---

This page is by the editor and is not part of the original.

## The two authors {#two-authors}

In 1840 [Babbage](https://en.wikipedia.org/wiki/Charles_Babbage) went to Turin to explain the Analytical Engine he was planning. Among his hearers was a young military engineer, [Menabrea](https://en.wikipedia.org/wiki/Luigi_Federico_Menabrea), who wrote up what he had heard as a paper in French, published in October 1842 in the *Bibliothèque universelle de Genève*. He later became prime minister of Italy.

[Wheatstone](/translations/wheatstone-vision-1838/) suggested to [Ada Lovelace](https://en.wikipedia.org/wiki/Ada_Lovelace) that she should translate the paper into English. Babbage then urged her to add some notes of her own; he tells the story in [Chapter VIII of his autobiography](/translations/babbage-passages-1864/analytical-engine/#menabrea-lovelace). She wrote seven, from A to G, about three times as long as the paper. In 1843 the translation and the notes were printed together in London in [*Scientific Memoirs*](https://en.wikipedia.org/wiki/Scientific_Memoirs). The Analytical Engine was never built, and so this became the fullest account of it at the time.

The paper is Chapters 2 to 5, the notes Chapters 6 to 13. Readers who want only the most famous passages can turn to [the lines on music in Note A](../note-a/#beyond-numbers), [the opening of Note G](../note-g-limits/#no-pretensions) and [the large table for the numbers of Bernoulli](../note-g-bernoulli/#diagram).

## How to read the symbols {#how-to-read-symbols}

| Written | Meaning |
|:-:|:--|
| \(\mathrm{V}_4\) | Variable-column no. 4, that is, storage location no. 4 |
| \({}^2\mathrm{V}_4\) | Variable-column no. 4, now holding the second value placed on it |
| \({}^0\mathrm{V}_4\) | Variable-column no. 4, standing at zero |
| \({}^1\mathrm{V}_4={{}^2\mathrm{V}_4}\) | Not an equation: a new value has been placed on this column |
| \({}^1\mathrm{V}_4={{}^0\mathrm{V}_4}\) | The value on this column has been used and the column returns to zero |
| 7(×) | Seven multiplications one after another |
| *n*(11…15) | Operations 11 to 15, the whole group repeated *n* times |

The small figures at the upper left were added by Lovelace, who explains them in detail in [Note D](../note-d/#upper-indices).

## The main terms {#terms}

| Term in the text | What it is | Roughly equivalent today |
|:--|:--|:--|
| *store* | the columns that hold the numbers | memory |
| *mill* | the part that does the arithmetic | arithmetic unit |
| *Variable* | one column of the store | memory location |
| *Operation-card* | says which operation to perform | operation code of an instruction |
| *Variable-card* | says which columns to use | address in an instruction |
| *card of numbers* | supplies a number ready made | constant read from outside |
| *backing* | turning the cards back | backward jump |
| *cycle* | a repeated group of operations | loop |

The third column is only a comparison to help the reader, and does not correspond exactly.

## Figures and misprints {#figures-and-errata}

All the figures have been redrawn by the editor with a program. Those marked “redrawn” or “reset after the original” follow the original in content; those marked “added by the editor” are not in the original. If “reduce motion” is switched on in your system, the animations stop at a representative frame.

The original has a good many misprints, and in a few places they would make the calculation come out wrong. Everything that affects the sense or the calculation is explained in the editor’s notes. All changes are listed under [Copyright](../copyright/#errata).
