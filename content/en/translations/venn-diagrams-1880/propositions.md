---
title: "Shading Out the Impossible"
description: "Shade only what a proposition says does not exist. A compartment left blank may hold something, or nothing."
weight: 103
book_number: "3"
---

So far, then, this diagrammatic scheme has only been described as representing terms or classes; we have now to see how it can be applied so as to represent propositions.

## What a universal proposition denies {#denial}

Before doing this it will be necessary to indicate a certain view as to the Import of Propositions, because it is one which is not familiar or generally accepted, though it is very relevant and important for our present purpose. That view is briefly this—that **every [universal proposition](https://en.wikipedia.org/wiki/Universal_quantification), whether or not it be originally stated in a negative form, may be adequately represented by one or more negations.** To give a complete justification of this view would involve a discussion which would be quite unsuitable to a general article like this; but a very few remarks will serve to explain, and to a considerable extent to justify it.

For instance, the common proposition “No X is Y,” will be read as just denying the existence of the combination \(X Y\), and therefore needs but little alteration. The proposition “All X is Y” will be read as denying the combination “X that is not Y” or \(X \bar{Y}\); and the destruction of that combination will here be regarded as its full import.

“X is either Y or Z” will be considered fully accounted for when we have said that it denies “X that is neither Y nor Z” or \(X \bar{Y} \bar{Z}\). “Every X that is not Y must be both Z and W” destroys the two combinations \(X \bar{Y} \bar{Z}\) and \(X \bar{Y} \bar{W}\), and so on.

In a full exposition of the method here indicated, rules might conveniently be given for thus breaking up complex propositions into all the elementary denials which they implicitly contain; but the exercise of ordinary ingenuity will quite suffice thus to interpret any of the premises which we propose to take account of.

## Compartments that may be empty {#compartments}

Another way of approaching the same question is by inquiring whether the various subdivisions in our diagram are to be considered as representing classes, or merely compartments into which classes may or may not have to be put. The latter view must be accepted as being the only one with which we can conveniently work. We may doubtless regard them as representing classes; but if we do so, we must keep in mind the proviso “if there be such a class of things in existence.” And when this condition is insisted on, we appear to express our meaning best by saying that what our diagrammatic subdivisions (or, for that matter, the corresponding literal symbols) stand for are compartments which may or may not happen to be occupied.

One main reason for insisting upon this point is to be found in the impossibility of ascertaining, until we have fully analyzed our premises, whether or not any particular combination is possible. In the simple propositions of the common logic this difficulty hardly occurs; so that when we say “All X is Y,” we take it for granted, or are apt to do so, that there must be both X’s and Y’s to be found. But if this proposition, or, still more, a complicated one of the same type, occurred as one of a group of premises, matters would be very different. We should then find that to maintain the existence of all the subjects and predicates, instead of merely denying the existence of the various combinations destroyed by them, would sadly hamper us in our interpretation of groups of premises.[^boole]

Take, for instance, the following group of premises, which are by no means of a very complicated nature:—

1. All X is either both Y and Z or not-Y,
2. All XY that is Z is also W,
3. No WX is YZ.

 It would not be easy to detect, from mere contemplation of these data, that though they admit the possible existence of such classes as XZ and YZ, they deny that of the class XY. But since, as they stand, XY is the subject of one of them, we could not consistently admit such a conclusion unless we restricted the force of that second premise to what it denies, viz. by saying that it just destroys the class \(X Y Z \bar{W}\) or “X that is Y and Z but not W,” and does nothing else.[^force]

## Each fact adds a stroke {#shading}

The method of employing the diagrams in order to express propositions will readily be understood. It is merely this:— Ascertain what each given proposition denies, and then put some kind of mark upon the corresponding partition in the figure. The most effective means of doing this is just to shade it out.

For instance, the proposition “All X is Y” is interpreted to mean that there is no such class of things in existence as “X that is not-Y” or \(X \bar{Y}\). All, then, that we have to do is to scratch out that subdivision in the two-circle figure, as on the left. If we want to represent “All X is all Y,” we take this as adding on another denial, viz. that of \(\bar{X} Y\), and we proceed to scratch out that division also, as on the right.

{{< fig num="7" src="/imgs/translation/venn/include.svg" caption="Left, the part of X outside Y is shaded. Right, the part of Y outside X is shaded as well. (Redrawn)" alt="Two pairs of crossing circles. On the left only X outside Y is shaded; on the right Y outside X is shaded too." />}}

The main characteristic of this scheme, viz. the facility with which it enables us to express each separate accretion of knowledge, and so to break up any complicated group of data, and attack them in detail, will begin to show itself even in such a simple instance as this. On the common plan we should have to begin again with a new figure in each case respectively, viz. for “All X is Y,” and “All X is all Y;” whereas here we use the same figure each time, merely modifying it in accordance with the new information.

Or take the disjunctive “All X is either Y or Z.” It is very seldom even attempted to represent this diagrammatically (and then, so far as I have seen, only if the alternatives are mutually exclusive); but it is readily enough exhibited when we regard it as merely extinguishing any X that is neither Y nor Z, as in the first figure below. If to this were added the statement that “none but the X’s are either Y or Z,” we should then abolish the \(\bar{X} Y\) and the \(\bar{X} Z\), and have the second. Scratch out, again, the \(X Y Z\) compartment, and we have made our alternatives exclusive; *i.e.* the X is then Y or Z only.

{{< fig num="8" src="/imgs/translation/venn/either.svg" caption="Shaded in turn: X outside both Y and Z; Y and Z outside X; the part common to all three. (Redrawn)" alt="Three three-circle figures with successively more shading." />}}

## Any number of premises {#any-number}

Of course the same plan is easy to adopt with any number of premises. Our first data abolish, say, such and such classes. This is final; for, as already intimated, all the resultant elementary denials which our propositions yield must be regarded as absolute and unconditional. This first step then leaves the field open to any similar accession of knowledge from the next data; and so more classes are swept away. Thus we go on till all the data have had their fire; and the muster-roll at the end will show what classes may be taken as surviving.

If, therefore, we simply shade out the compartments in our figure which have thus been successively proved to be empty, nothing is easier than to go on doing this till all the information yielded by the data is exhausted. In doing this it may, of course, often happen that some of the data wholly or partially go over the same ground as others. In that case, whichever of such data is considered after the other, finds its work already done for it entirely or in part; the class which we were going to mark for destruction is found to be already gone, and there is nothing to do so far as it is concerned.

[^boole]: Author’s note. I am not aware that it has ever been maintained that such a group of elementary denials is to be regarded as an adequate interpretation of these propositions. But it seems quite clear to me (on grounds too intricate to enter upon here) that this is the view which must be considered to underlie Boole’s system, and, indeed, any general symbolic system of logic, if it is to be worked successfully. {{< t-note "boole" >}} Boole had said so in print thirty-three years earlier, in the section on the “ultimate analysis” of propositions in [Chapter 8 of his *Mathematical Analysis of Logic*](/translations/boole-logic-1847/equations/#ultimate-analysis): every categorical proposition can be resolved into denials of the existence of certain compound classes.
[^force]: Author’s note. Though this interpretation, however, of the import of propositions seems desirable for a really generalized system of logic, it is by no means necessary to adopt it in order to explain and justify the use of the diagrammatic method here proposed.
