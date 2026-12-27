---
title: "Reading Off the Result"
description: "From the syllogism to four terms: shading finds a necessary and sufficient condition, and shows a whole class disappearing."
weight: 104
book_number: "4"
---

As the syllogistic figures are the form of reasoning most familiar to ordinary readers, I will begin with one of them, though they are too simple to serve as effective examples.

## Three circles {#three-circles}

Take, for instance,

> No Y is Z,
> All X is Y,
> ∴ No X is Z.

This would commonly be exhibited as on the left below. It is easy enough to do this; for in drawing our circles we have only to attend to two terms at a time, and consequently the relation of X to Z is readily detected; there is not any of that troublesome interconnexion of a number of terms simultaneously with one another which gives rise to the main perplexity in complicated problems.

Accordingly such a simple example as this is not a very good one for illustrating the method now proposed; but, in order to mark the distinction, the figure to represent it is given on the right.

{{< fig num="9" src="/imgs/translation/venn/syllogism.svg" caption="Euler’s figure and the new one. On the right the two small compartments common to X and Z are both shaded. (Redrawn)" alt="Left, X inside Y with Z apart. Right, three crossing circles with the parts common to X and Z shaded." />}}

In this case the one particular relation asked for, viz. that of X to Z, it must be admitted, is not made more obvious on our plan than on the old one. The superiority, if any, in such an example must rather be sought in the completeness of the pictorial information in other respects—as, for instance, that, of the four kinds of X which may have to be taken into consideration, one only, viz. the \(X Y \bar{Z}\), or the “X that is Y but is not Z,” is left surviving. Similarly with the possibilities of Y and Z: the relative number of these, as compared with the actualities permitted by the data, are detected at a glance.

## Four terms {#four-terms}

As a more suitable example consider the following:

> All X is either Y and Z, or not-Y,
> If any XY is Z, then it is W,
> No WX is YZ;

and suppose we are asked to exhibit the relation of X and Y to one another as regards their inclusion and exclusion. The problem is essentially of the same kind as the syllogistic one; but we certainly could not draw the figures in the same offhand way we did there.

Since there are four terms, we sketch the appropriate 4-ellipse figure, and then proceed to analyze the premises in order to see what classes are destroyed by them. The reader will readily see that the first premise annihilates all “XY which is not Z,” or \(X Y \bar{Z}\); the second destroys “XYZ which is not W,” or \(X Y Z \bar{W}\); and the third “WX which is YZ,” or \(W X Y Z\). Shade out these three classes, and we see the resultant figure at once.

{{< fig num="10" src="/imgs/translation/venn/no-xy.svg" caption="In the four ellipses, everything common to X and Y has been shaded. (Redrawn)" alt="Four crossing ellipses with the whole of the part common to X and Y shaded." />}}

It is then evident that **all XY has been thus made away with**; that is, X and Y must be mutually exclusive, or, as it would commonly be thrown into propositional form, “No X is Y.”

I will not say that it would be impossible to draw Eulerian circles to represent all this, just as we draw them to represent the various moods of the syllogism; but it would certainly be an extremely intricate and perplexing task to do so. This is mainly owing to the fact already alluded to, viz. that we cannot break the process up conveniently into a series of easy steps each of which shall be complete and accurate as far as it goes.

But it should be understood that the failure of the older method is simply due to its attempted application to a somewhat more complicated set of data than those for which it was designed. But these data are really of the same kind as when we take the two propositions “All X is Y,” “All Y is Z,” and draw the customary figure. When the problem, however, has been otherwise solved, it is easy enough to draw a figure of the old-fashioned, or “inclusion-and-exclusion” kind, to represent the result, as follows; but one may safely assert that not many persons would have seen their way to drawing it at first hand for themselves.[^provisional]

{{< fig num="11" src="/imgs/translation/venn/after.svg" caption="A figure of the old kind, drawn after the event. X and Y lie apart; W and Z each cross both. (Redrawn)" alt="Four circles. X and Y are separate, and W and Z each cross both of them and one another." />}}

## What condition is still needed? {#condition}

One main source of aid which diagrams can afford is worth noticing here. It is that sort of visual aid which is their especial function. Take the following problem:—

> “Every X is either Y or Z; every Y is either Z or W; every Z is either W or X; and every W is either X or Y: what further condition, if any, is needed in order to ensure that every XY shall be W?”

 It is readily seen that the first statement abolishes any X that is neither Y nor Z, and similarly with the others; so that the four abolished classes are

\[
X\bar Y\bar Z,\; Y\bar Z\bar W,\; Z\bar W\bar X,\; W\bar X\bar Y.
\]

Shade them out in our diagram, and it stands thus:

{{< fig num="12" src="/imgs/translation/venn/cycle.svg" caption="The four conditions together. Of the parts of XY left unshaded, only one lies outside W. (Redrawn)" alt="Four crossing ellipses with four groups of compartments shaded." />}}

It is then obvious that, of the surviving component parts of XY, one only (viz. \(X Y Z \bar{W}\)) is not W. If, then, this be destroyed, all XY will be W; that is, the necessary and sufficient condition is that **“all XYZ is W.”**

## Where a whole class goes {#empty-y}

In the same way the implied total abolition of any one class is thus made extremely obvious. Take, for example, the following premises, and let us ask quite generally for any obvious conclusion which follows from them:—

1. Every Y is either X and not Z, or Z and not X;
2. Every WY is either both X and Z, or neither of the two;
3. All \(\bar X Y\) is either W or Z, and all YZ is either X or W.[^bar]

 It will be seen on reflection that these statements involve respectively the abolition of the following classes, viz.:

1. of \(Y X Z\), \(Y \bar{X} \bar{Z}\);
2. of \(W Y X \bar{Z}\) and \(W Y \bar{X} Z\);
3. of \(X Y \bar{W} \bar{Z}\), \(Y Z \bar{X} \bar{W}\).

 Shade out the corresponding compartments in the diagram, and it presents the following appearance.

{{< fig num="13" src="/imgs/translation/venn/no-y.svg" caption="Drawn from the six denials Venn lists. The whole of the Y ellipse is shaded. (Redrawn)" alt="Four crossing ellipses with the whole of Y shaded." />}}

It is then clear at a glance that the collective effect of the given premises is just to deny that there can be any such class of things as Y in existence, though they leave every one of the remaining eight combinations perfectly admissible. This, then, is the diagrammatic answer to the proposed question.

{{< worked-example "venn" >}}

[^provisional]: Author’s note. Even then we have said more in this figure than we are entitled to say. For instance, we have implied that there *is* some X which is W, and so forth. The other scheme does not thus commit us; for though the extinction of a class is final, its being let alone merely spares it conditionally. It holds its life subject to the sentence, it may be, of more premises to come. This must be noticed, as it is an important distinction between the customary plan and the one here proposed. The latter makes the distinction between rejection and non-rejection—such non-rejection being provisional, and not necessarily indicating ultimate acceptance. The former has to make the distinction between rejection and acceptance; for the circles must either intersect or not, and their non-intersection indicates the definite abandonment of the class common to both. Hence the practical impossibility of appealing to such diagrams for aid in representing complicated groups of propositions.
[^bar]: {{< t-note "bar" >}} Page 15 of the original prints a bar over the first X of the third premise, but the third group of denials below has none. The premise is given here as printed and the figure is drawn from the denials. Read literally, a thing that is X and Y but neither Z nor W satisfies all three premises, so Y is not empty. Without the bar, “All XY is either W or Z” excludes exactly that case and agrees with Venn’s own working, figure and conclusion.
