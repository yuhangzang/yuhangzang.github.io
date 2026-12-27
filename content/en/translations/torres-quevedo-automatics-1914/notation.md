---
title: "Trial and Error, and Writing Large Numbers"
description: "From choosing at a fork in the road to six significant figures and an exponent of two: where do the automaton’s difficulties lie?"
weight: 106
book_number: "6"
---

## V. At the fork {#fork}

This example is enough to show us the generality of the method. The automaton takes each value it needs either from the plate P, when it is among the data, or from one of the devices, in which it is recorded as the result of an earlier operation. It performs one by one all the operations indicated in the formula to be calculated, and writes down all the results that ought to be kept.

The automaton proceeds in everything like an intelligent being that follows certain rules, and I wish especially to call attention to this, that **it proceeds like an intelligent being at the moment when a road has to be chosen in each particular case.**

Before making the subtraction indicated in the formula, it compares the two quantities that are to be subtracted one from the other. If they are equal, it writes the value zero for α and waits, doing nothing, for the drum T to finish its turn. If the two quantities are not equal the operations continue, but they may follow two different roads. The difference consists only in this, that the order in which the variables *y*, *z* are written varies from one case to the other, because the greater of the two must be written on the rule X′ and the smaller on X″.

It is true that a very simple case has been considered; but the method is completely general.

In other cases the rules imposed on the automaton for determining the road it must follow will be much more complicated. To take a decision it will have to know many values, given or calculated in earlier operations. It will have to know whether a certain event has occurred, and perhaps the number of times it has occurred; or whether a certain quantity that figures in the calculations is real or imaginary; and so on. But each of these circumstances, and of any others that may influence its decisions, will be written down one by one, in the course of the operations, in a device like the one described at the beginning ([Figure 2](../dialogue/)).

To decide the road it must follow, the automaton will only have to make the switch M positive at the moment desired. This road may perhaps lead to other forks, and at each of them the automaton will make its choice by applying the same procedure.

I have insisted on this point because it is of capital importance for defining the extent of Automatics. It is generally asserted that an automaton can never proceed by trial and error, and it was desirable to show that this assertion is ill founded, at least when the rules that must be followed in the trials are precisely known; and that is the only case that interests us.[^trial]

## VI. Too many values {#too-many-values}

It is evidently impossible to carry out the diagram of Figure 7 in a form of any practical use. But this difficulty comes exclusively from the great number of particular values that the variables entering into the calculations can take.

The automatic action, properly so called, would be obtained without trouble. It depends on the arrangement of the drum T and of the brushes paired with it. It is on the drum that the formula to be calculated has been written by means of contacts, and the drum and the brushes could very well be built. If that number were very limited, say fifteen, twenty, or even a hundred, the diagram could be constructed more or less as it has been described.

The difficulty can be got over (and has been got over in all known arithmometers) by applying the principle of decimal numeration.

In the usual operations of arithmetic a number of several figures is treated not as a simple quantity but as a complex one, as a sum of several quantities, each of which is equal to the product of a number of a single figure by an integral power of ten.

The simplest operation, an addition or a multiplication, is thus transformed into a series of partial operations. But this complication has been absolutely necessary to make numerical calculation possible, because in each of the elementary operations it is then necessary to take account only of numbers less than ten.

Each arithmometer used by the automaton for its calculations will no longer be an elementary device but a complicated machine, of the same kind as the automaton of Figure 7.

At the moment desired the automaton will give it the two particular values that are to figure as factors or arguments, and will start the operation. When this is ended and the result written down, the automaton will receive notice of it through a conductor like π (Figure 7), and will continue its calculations.

This would not be the place to enter into details on the manner of carrying out the operations. But they are like those whose description has been sketched, and I hope that their possibility will be admitted.[^hand]

By this means we shall get over the first difficulty: we shall make the elementary operations possible.

## Only eight figures to write {#eight-digits}

Very large numbers are, all the same, as cumbersome in mechanical calculation as in the ordinary kind.[^fifty] In the latter the inconvenience is ordinarily avoided by representing each quantity by a small number of [significant figures](https://en.wikipedia.org/wiki/Significant_figures) (six or eight at most, save in exceptional cases), and by indicating with a decimal point, and with zeros if need be, the order of magnitude of the units represented by each figure.

Sometimes too, so as not to write many zeros, quantities are written in the form \(n\times10^m\).

We could greatly simplify this notation by laying down arbitrarily three very simple rules:

1. *n* shall always have the same number of figures (six, for example).
2. The first figure of *n* shall be of the order of tenths, the second of hundredths, and so on.
3. Each quantity shall be written in the form \(n\,;\,m\).

Thus, instead of 2,435.27 and 0.00000341862, one will write respectively

\[
243527\,;\,4 \qquad\text{and}\qquad 341862\,;\,{-5}.
\]

I have set no limit to the value of the exponent; but it is evident that in all usual calculations it will be less than a hundred, so that in this system all the quantities that enter into the calculations will be written with only eight figures.[^decimal]

This can be applied to the arithmometers with which we are concerned, and the number of elementary operations can in this way be sufficiently reduced.

The rules for co-ordinating all these operations will, on the contrary, be more complicated; but there is no obstacle to formulating them first and then writing them on the drum of the arithmometer.

I believe it is possible to arrive at practical solutions by this road, but I do not claim to prove that assertion here. That would require developments unsuited to the present paper. I have only wished to point out the road that seems to me most practicable for attaining this end.

[^trial]: {{< t-note "trial" >}} Compare [Henry Babbage on division](/translations/henry-babbage-analytical-engine-1888/division/) and [the committee’s own words](/translations/henry-babbage-analytical-engine-1888/report-principles/). All three speak of trial, each with its own emphasis.
[^hand]: Author’s note. In this way, according to what was said at the beginning, an automaton could be constructed to work an ordinary arithmometer. It would then have to order in good time the operation required: to make the handle turn once, to shift the totaliser, and so on.
[^fifty]: Author’s note. Babbage provided for fifty wheels to represent each variable, and even these would be too few if one did not resort to the means I shall presently indicate, or to others like them.
[^decimal]: {{< t-note "decimal" >}} The semicolon is the separator the author has laid down. The first group reads 0.243527 × 10⁴, the second 0.341862 × 10⁻⁵. In today’s [scientific notation](https://en.wikipedia.org/wiki/Scientific_notation) the first would be 2.43527 × 10³: move the point one place to the right and the exponent falls by one. The eight figures are six significant ones and two for the exponent, signs not counted. The scheme is an early form of [floating-point arithmetic](https://en.wikipedia.org/wiki/Floating-point_arithmetic).
