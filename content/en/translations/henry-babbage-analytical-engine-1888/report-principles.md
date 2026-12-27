---
title: "Appendix: General Principles of Calculating Engines"
description: "Why cannot a clock print its own figures? The committee begins there, and explains counting, carrying and tentative processes."
weight: 106
book_number: "6"
---

**Report of the Committee,** consisting of Professor [Cayley](https://en.wikipedia.org/wiki/Arthur_Cayley), Dr. [Farr](https://en.wikipedia.org/wiki/William_Farr), Mr. [J. W. L. Glaisher](https://en.wikipedia.org/wiki/James_Whitbread_Lee_Glaisher), Dr. Pole, Professor Fuller, Professor [A. B. W. Kennedy](https://en.wikipedia.org/wiki/Alexander_Kennedy), Professor [Clifford](https://en.wikipedia.org/wiki/William_Kingdon_Clifford), and Mr. C. W. Merrifield, *appointed to consider the advisability and to estimate the expense of constructing* Mr. Babbage’s *Analytical Machine, and of printing Tables by its means. Drawn up by* Mr. Merrifield. 1878.

We desire in the first place to record our obligations to General Henry Babbage for the frank and liberal manner in which he has assisted the Committee, not only by placing at their disposal all the information within his reach, but by exhibiting and explaining to them, at no small loss of time and sacrifice of personal convenience, the machinery and papers left by his father, the late Mr. Babbage. Without the valuable aid thus kindly rendered to them by General Babbage it would have been simply impossible for the Committee to have come to any definite conclusions, or to present any useful report.

We refer to the chapter in Mr. Babbage’s ‘[Passages from the Life of a Philosopher](/translations/babbage-passages-1864/analytical-engine/),’ and to [General Menabrea’s paper](https://www.fourmilab.ch/babbage/sketch.html), translated and annotated by Lady Lovelace, in the third volume of Taylor’s ‘Scientific Memoirs,’ for a general description of the Analytical Engine.

## I. The general principles of calculating engines {#principles}

The application of arithmetic to calculating machines differs from ordinary clockwork, and from geometrical construction, in that it is essentially discontinuous. In common clockwork, if two wheels are geared together so as to have a velocity ratio of 10 to 1 (say), when the faster wheel moves through the space of one tooth, the angular space moved through by the slower wheels is one tenth of a tooth. Now in a calculating machine, which is to work with actual figures and to print them, this is exactly what we *don’t* want. We require the second wheel not to move at all until it has to make a complete step, and then we require that step to be taken all at once. The time can be very easily read from the hands of a clock, and so can the gas consumption from an ordinary counter; but a moment’s reflection will show what a mess any such machinery would make of an attempt at printing.

This necessity of jumping discontinuously from one figure to another is the fundamental distinction between calculating and numbering machines on the one hand, and millwork or clockwork on the other. A parallel distinction is found in pure mathematics, between the theory of numbers on the one hand, and the doctrine of continuous variation, of which the Differential Calculus is the type, on the other. A calculating machine may exist in either case. The common slide-rule is, in fact, a very powerful calculating machine in which the continuous process is used, and the [planimeter](https://en.wikipedia.org/wiki/Planimeter) is another.

Geometrical construction, being essentially continuous, would be quite out of place in the calculating machine which has to print its results. Linkwork also, for the same reason, is out of place as an auxiliary in any form to the calculation. It may be of service in simplifying the construction of the machine; but it must not enter into the work as an equivalent for arithmetical computation.[^linkages]

### A whole turn moves one tooth {#one-tooth}

The primary movement of calculating engines is the *discontinuous train*, of which one form is sketched in the accompanying diagram (fig. 1):—B is the follower, an ordinary spur wheel with (say) 10 teeth; A is its driver, and this has only a single tooth. With a suitable proportion of parts, the single tooth of A only moves B one interval for a whole revolution of A; for it only gears with B by means of this single tooth. When that is not in gear, A simply slips past the teeth of B without moving the latter.

{{< fig num="1" src="/imgs/translation/henry-babbage/driver.svg" caption="The driver A has a single tooth, the follower B has ten. (Redrawn)" alt="Fig. 1. The driver A has a single tooth; the follower B has ten." />}}

All the other machinery of calculating engines leads up to and makes use of this, or of some transformation of it, as its means of dealing with units of whatever decimal rank, instead of allowing indefinite fractions of units to appear in the result which has to be printed from.

### 3245 turns of the handle, or fourteen {#turns}

The primary operation of calculation is counting: the secondary operation is addition, with its counterpart, subtraction. The addition and subtraction are in reality effected by means of counting, which still remains the primary operation; but the necessity for economising labour and time forces upon us devices for performing the counting processes in a summary manner, and for allowing several of them to go on simultaneously in the calculating engine.

For, if we use simple counting as our only operation, and suppose our engine set to 2312 (say), then, in order to add 3245 to it by mere repetition, we have 3245 unit operations to perform, and this is practically intolerable. If, however, we can separate the counting, so as to count on units to units only, tens to tens only, hundreds to hundreds only, and so forth, we shall only have

\[ 3+2+4+5=14 \]

turns of the handle, as against 3245 turns. In general terms the number of operations will be measured by the sum of the digits of the number, instead of by the actual number itself. This is exactly analogous to what we should do ourselves in ordinary arithmetic in working an addition sum, if we had not learnt the addition table, but had to count on our fingers in order to add. This statement of the work is, however, incomplete.

In the first place the convenience of machinery obliges us to provide 10 steps for each figure, whatever it may be, and there must be an arrangement by which the setting of the figure to be added shall cause a wheel to *gain ground* by so many steps as the number indicates, and to *mark time* without gaining ground for the other steps up to 10. Thus, in adding 7 our driver must make a complete turn or 10 steps, equivalent to 1 step of the follower; but only 7 of these steps of the driver must be effective steps, the others being skipped steps.

There are various devices for this. One of the simplest and most direct is that used in Thomas’s ‘[Arithmomètre](https://en.wikipedia.org/wiki/Arithmometer);’ (see [Note 1](#note1)) another is the Reducing Bar used by Mr. Babbage (see [Note 2](#note2)).

In the second place, the *carrying* has to be provided for just as in ordinary addition of numbers. Taking account of all this, it follows that by separating the counting on the whole into counting, on figure by figure, the number of separate steps is reduced from that expressed by the number itself to eleven times the number of its digits; that is to say, for example, the addition of the number 73592 to any other number is reduced from 73592 to 55 steps, and although of this latter some are slipped, there is no gain of time thereby, except in so far as several of the steps may be made simultaneously. The ordinary engines beat the human calculator in respect of adding all the figures simultaneously; but Mr. Babbage was the first to devise a method of performing all the carrying simultaneously too.

Mechanical invention has not yet gone beyond the reduction of the distinct steps involved in the addition of a number consisting of *n* digits to less than \(11n\); practically, from the necessity of accompanying the carrying with a *warning* step, rather more are required.

### Tentative processes and the shift {#tentative}

In all the calculating machines at present known, including Mr. Babbage’s analytical engine, multiplication is really effected by repeated addition. It is true that, by a multiplication of parts, more than one addition may be going on simultaneously; but it yet remains true, as a matter of mechanism, that the process is purely one of iterated addition.

By means of reversing wheels or trains, subtraction is as easily and directly performed as addition, and that without becoming in any degree a tentative process. But it is important to observe that the process can be made tentative, so as to give notice when a minuend is, or is about to become, exhausted. This is the necessary preparation for division, which is thus essentially a tentative process. That does not take it out of the power of the machine, because the machine may be, and is, so devised as to accept and act upon the notice. Nevertheless it is a step *alieni generis* from the direct processes of addition, multiplication, and subtraction. It need hardly be stated that the process of obtaining a quotient consists in counting the number of subtractions employed, up to the machine giving notice of the minuend being exhausted.

Another essentially distinct train is involved in the decimal shift of the unit, in all the four elementary rules. This is most simply and most commonly effected by the sliding of an axis or frame longitudinally, after the manner of a common sliding-scale or rule, so as to bring either the figures, or the teeth which represent them, against those to which their decimal places correspond, and to no others. In multiplication and division, this means a shift for each step of the multiplication and division.

## Note 1. Thomas’s Arithmomètre {#note1}

{{< fig num="2" src="/imgs/translation/henry-babbage/ribs.svg" caption="Ten ribs of different lengths, and a wheel that slides along a square axis. (Redrawn)" alt="Fig. 2. Ten ribs of different lengths, and a wheel that slides along a square axis." />}}

Let ZO (fig. 2) be a plate with ten ribs of different lengths, A*a*, B*b*,.... K*k* soldered on it. Let M*m* be a square axis on which the wheel N is made to slide by the fork P. Then, supposing N to have teeth which can engage in the ribs A*a*, &c., when the plate is pushed past the wheel N, the number of teeth through which the wheel N, carrying with it the shaft M*m*, is made to rotate, depends upon the number of ribs in which it engages, and this depends upon how far along the axis N is made to slide by means of the fork P.

If this fork is set opposite the line marked 3, M*m* will turn through a space equivalent to 3 teeth. If a wheel, keyed to the shaft M*m*, be geared to other wheels, this enables us to add any digit to any number at a single motion of the plate, by simply changing the position of P to suit the digit required. This is the principle used in Thomas’s arithmomètre, only that there the traversing plate is replaced by a rotating cylinder.

## Note 2. The reducing bar {#note2}

{{< fig num="3" src="/imgs/translation/henry-babbage/racks.svg" caption="Six racks project from the plate xz. As PQ is pushed down the wheels turn three, one, four, two, three and six teeth. (Redrawn)" alt="Fig. 3. Six racks project from the plate xz. As PQ is pushed down the wheels turn three, one, four, two, three and six teeth." />}}

Suppose A*a*, B*b*,.... F*f* (fig. 3) to be a series of racks passing through mortices in a plate *xz*, and meeting a series of spur-wheels mounted loose on a shaft, so that each wheel gears with one of the racks at the line *pq*, and that all the whole series can be thrown in or out of gear together.

Starting with them out of gear, let the racks be drawn out through the plate *xy* as indicated. Next throw the shaft *pq* into gear, and then press a plate PQ against the ends of the racks, pushing them back until the plates PQ and *xy* meet.[^plate] Then each wheel on *pq* will turn through the number of teeth corresponding to the original projection of the racks. In this way, if the wheels on *pq* stood at any given number, say 543243, we should have added 314236 to them, and they would then stand at the sum of these two numbers, namely, 857479. This, it will be observed, makes no provision for carrying.

PQ is the reducing bar. In practice the arrangement is usually circular, the bar PQ revolving about an axis parallel to itself instead of sliding. If the numbers on the wheels *pq* are placed one way we get addition; if reversed, subtraction. Otherwise we may reverse by introducing an additional set of wheels between the wheels *pq* and the racks.

This is the bare principle, admitting of many transformations, and making, like the other, no provision for carrying.

[^plate]: {{< t-note "plate" >}} The plate is called *xz* the first time and *xy* the next two times. It is one plate, and the end is marked *z* in the figure.
[^linkages]: {{< t-note "linkages" >}} For what linkwork can do, such as drawing straight lines, enlarging figures and [trisecting an angle](/translations/kempe-straight-line-1877/trisection/#trisect), see Kempe’s [*How to Draw a Straight Line*](/translations/kempe-straight-line-1877/).
