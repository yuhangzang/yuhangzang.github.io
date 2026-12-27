---
title: "One Roll of Paper for Both Jobs"
description: "Babbage kept his cards in two sets. Ludgate uses a single roll of paper, and each row of holes across it is one complete step."
weight: 102
book_number: "2"
---

Notwithstanding the complete and masterly treatment of the question to be found in the papers mentioned, it will be necessary for me briefly to outline the principles on which an Analytical Machine is based, in order that my subsequent remarks may be understood.

An Analytical Machine must have some means of storing the numerical data of the problem to be solved, and the figures produced at each successive step of the work (together with the proper algebraical signs); and, lastly, a means of recording the result or results. It must be capable of submitting any two of the numbers stored to the arithmetical operation of addition, subtraction, multiplication, or division. It must also be able to select from the numbers it contains the proper numbers to be operated on; to determine the nature of the operation to which they are to be submitted; and to dispose of the result of the operation, so that such result can be recalled by the machine and further operated on, should the terms of the problem require it.

The sequence of operations, the numbers (considered as abstract quantities only) submitted to those operations, and the disposition of the result of each operation, depend upon the algebraical statement of the calculation on which the machine is engaged; while the magnitude of the numbers involved in the work varies with the numerical data of that particular case of the general formula which is in process of solution.

## Weaving numbers into patterns {#weaving}

The question therefore naturally arises as to how a machine can be made to follow a particular law of development as expressed by an algebraic formula. An eminently satisfactory answer to that question (and one utilized by both Babbage and myself) is suggested by the [Jacquard loom](https://en.wikipedia.org/wiki/Jacquard_machine), in which interesting invention a system of perforated cards is used to direct the movements of the warp and weft threads, so as to produce in the woven material the pattern intended by the designer. It is not difficult to imagine that a similar arrangement of cards could be used in a mathematical machine to direct the weaving of numbers, as it were, into algebraic patterns, in which case the cards in question would constitute a kind of mathematical notation.

It must be distinctly understood that, if a set of such cards were once prepared in accordance with a specified formula, it would possess all the generality of algebra, and include an infinite number of particular cases.

I have prepared many drawings of the machine and its parts; but it is not possible in a short paper to go into any detail as to the mechanism by means of which elaborate formulæ can be evaluated, as the subject is necessarily extensive and somewhat complicated; and I must, therefore, confine myself to a superficial description, touching only points of particular interest or importance.

## Two sets of cards become one roll {#one-roll}

Babbage’s Jacquard-system and mine differ considerably; for, while Babbage designed two sets of cards—one set to govern the operations, and the other set to select the numbers to be operated on[^two]—I use one sheet or roll of perforated paper (which, in principle, exactly corresponds to a set of Jacquard-cards) to perform both these functions in the order and manner necessary to solve the formula to which the particular paper is assigned. To such a paper I apply the term *formula-paper*.

Each row of perforations across the formula-paper directs the machine in some definite step in the process of calculation—such as, for instance, a complete multiplication, including the selection of the numbers to be multiplied together. Of course a single formula-paper can be used for an indefinite number of calculations, provided that they are all of one type or kind (*i.e.* algebraically identical).

{{< fig num="1" src="/imgs/translation/ludgate/en/plan.svg" caption="The parts of Ludgate’s machine. The formula-paper gives the orders; numbers leave the shuttle-boxes, pass through the index and the mill, and are written back to a shuttle. (Drawn by the editor from the text)" alt="Figure 1. The formula-paper controls the shuttle-boxes, the index and the mill. Numbers run from the outer and inner shuttle-boxes to the index, then to the mill, and the result returns to the boxes." class="ac-figure-detail" />}}

[^two]: {{< t-note "two" >}} The operation cards and variable cards, explained in Lovelace’s [Note B](/translations/menabrea-lovelace-1843/note-b/#operation-and-variable-cards).
