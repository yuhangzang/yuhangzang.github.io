---
title: "A Framework for Every Combination"
description: "First draw the compartments and say nothing. Each new term must cut every compartment in two."
weight: 102
book_number: "2"
---

We must therefore cast about for some new scheme of diagrammatic representation which shall be competent to indicate imperfect knowledge on our part; for this will at once enable us to appeal to it step by step in the process of working out our conclusions. I have never seen any hint at such a scheme, though the want seems so evident that one would suppose that something of the kind must have been proposed before. The one here offered may be said to underlie [Boole’s](https://en.wikipedia.org/wiki/George_Boole) method[^trial], and to be the appropriate diagrammatic representation for it. He makes no employment of diagrams himself, nor any suggestion for them.

## Each term doubles the number {#doubling}

One essential characteristic of Boole’s method, as many readers of this article will probably know, is the complete subdivision of our field of inquiry into all the elementary classes which can possibly be yielded by combination of all the terms involved.[^boole-constituents]

Let there be two terms, X and Y; then we have to take account of the four subclasses, X that is Y, X that is not Y, Y that is not X, and what is neither X nor Y. Writing, for simplicity, \(\bar X\) for not-X, the four classes are

\[
XY,\quad X\bar Y,\quad \bar X Y,\quad \bar X\bar Y.
\]

 Three class terms similarly yield eight subclasses, which admit of equally ready symbolic representation, and so on. Generally, if there be *n* classes involved in any given combination of logical premises there will be \(2^n\) subclasses, every one of which must, somehow or other, be taken account of in any complete investigation of the problem.

This consideration seems to suggest a more hopeful scheme of diagrammatic representation. Whereas the Eulerian plan endeavoured at once and directly to represent propositions, or relations of class terms to one another, we shall find it best to begin by representing only classes, and then proceed to modify these in some way so as to make them indicate what our propositions have to say.

How, then, shall we represent all the subclasses which two or more class terms can produce? Bear in mind that what we have to indicate is the successive duplication of the number of subdivisions produced by the introduction of every successive term, and we shall see our way to a very important departure from the Eulerian conception. All that we have to do is to draw our figures, say circles, so that each successive one which we introduce shall intersect once, and once only, all the subdivisions already existing, and we then have what may be called a general framework indicating every possible combination producible by the given class terms.

This successive duplication of the number of subclasses was the essential characteristic when we were dealing with such symbols as X and Y. For suppose these two terms only involved, and there resulted the four minor classes indicated by \(X Y\), \(X \bar{Y}\), \(\bar{X} Y\), and \(\bar{X} \bar{Y}\). Now suppose that a third term Z makes its appearance. This at once calls for a subdivision of each of these four into its Z and \(\bar Z\) parts respectively. Thus XY is split up into \(X Y Z\) and \(X Y \bar{Z}\), and so with the others, whence we get the eight subdivisions demanded. Provided our diagrams represent this characteristic clearly and unambiguously, they will do all that we can require of them.

## Two circles that say nothing yet {#empty-frame}

The leading conception of this scheme is then simple enough; but it involves some consideration in order to decide upon the most effective and symmetrical plan of carrying it out. Up to three terms, indeed, there is but little opening for any difference; and as the departure from the familiar Eulerian plan has to be made from the very first, we will examine these simpler cases somewhat carefully. The diagram for two terms, then, is to be thus drawn, as on the left.

{{< fig num="3" src="/imgs/translation/venn/frames.svg" caption="Left, two circles and four compartments. Right, three circles and eight. The outside counts as one. (Redrawn)" alt="Left, two crossing circles X and Y. Right, three mutually crossing circles X, Y and Z." />}}

On the common plan this would represent a proposition, and is, indeed, very commonly taken as illustrative of the proposition “Some X is Y.”[^three] With us it does not as yet represent a proposition at all, but only the framework into which propositions can be fitted:[^framework] that is, it represents only the four combinations indicated by the letter-compounds \(X Y\), \(X \bar{Y}\), \(\bar{X} Y\), \(\bar{X} \bar{Y}\).

Now conceive that we have to reckon also with the presence, and consequently with the absence, of Z. We just draw a third circle intersecting the two above, as on the right, and we have the eight compartments or classes which we need.

The subdivisions thus produced correspond precisely with the letter-combinations. Quote one of these latter, and the appropriate class-division is ready to meet it; put a finger on any compartment, and the letter indication is unambiguous. Moreover both schemes, that of letters and that of spaces, agree in being mutually exclusive and collectively exhaustive in respect of all their elements. No one of the elements trespasses upon the ground of any other; and amongst them they account for all possibilities. Either scheme, therefore, may be taken as a fair representative of the other.

## Four ellipses, sixteen compartments {#ellipses}

Beyond three terms circles fail us, since we cannot draw a fourth circle which shall intersect three others in the way required.[^four-circles] But there is no theoretic difficulty in carrying out the scheme indefinitely. Of course any closed figure will do as well as a circle, since all that we demand of it, in order that it shall adequately represent the contents of a class, is that it shall have an inside and an outside, so as to indicate what does and what does not belong to the class. There is nothing to prevent us from going on for ever thus drawing successive figures, doubling the consequent number of subdivisions. The only objection is, that since diagrams are primarily meant to assist the eye and the mind by the intuitive nature of their evidence, any excessive complication entirely frustrates their main object.

For four terms the simplest and neatest figure seems to me to be one composed of four equal ellipses thus arranged.

{{< fig num="4" src="/imgs/translation/venn/four.svg" caption="The four-ellipse figure. The star is inside X, Y and Z and outside W. (Redrawn)" alt="Four crossing ellipses X, Y, Z and W making sixteen compartments, one of them starred." />}}

It is obvious that we thus get the sixteen compartments that we want, counting, as usual, the outside of them all as one compartment. The eye can distinguish any one of them in a moment by following the outlines of the various component figures. Thus the one which is asterisked is instantly seen to be “X that is Y and Z, but is not W,” or \(X Y Z \bar{W}\); and similarly with any of the others. The desired condition that these sixteen alternatives shall be mutually exclusive and collectively exhaustive, so as to represent all the component elements yielded by the four terms taken positively and negatively, is of course secured.

## Five terms, a hundred and sixty letters {#letters}

With five terms ellipses fail, at least in the above simple form. It would be quite possible to sketch out figures of a somewhat horse-shoe shape which should answer the purpose— that is, five of which should fulfil the condition of yielding the desired thirty-two distinctive and exhaustive compartments.

For all practical purposes, however, any outline which is not very simple and easy to follow with the eye, fails entirely in its main purpose of affording intuitive and sensible illustration. What is wanted is that we should be able to distinguish and identify any assigned compartment in a moment, so as to see how it lies in respect of being inside and outside each of the principal component figures.

For this purpose, when five class terms are introduced, I do not think that any arrangement will much surpass the following (the small ellipse in the centre is here to be reckoned as a piece of the outside of Z; *i.e.* its four component portions are inside of Y and W, but are no part of Z).

{{< fig num="5" src="/imgs/translation/venn/five.svg" caption="The five-term figure. The small ellipse in the middle cuts a piece out of Z; the four parts it holds are still inside Y and W. (Redrawn)" alt="Five closed curves X, Y, Z, W and V making thirty-two compartments, with a small ellipse marking a hole in Z." />}}

It must be admitted that such a diagram is not quite so simple to draw as one might wish it to be; but then we must remember what are the alternatives before any one who wishes to grapple effectively with five terms and all the thirty-two possibilities which they yield. He must either write down or in some way or other have set before him all those thirty-two compounds of which \(X Y Z W V\) is a sample; that is, he must contemplate the array produced by 160 letters. In comparison with most ways of doing that, the sketching out of such a figure is a pleasure, besides being far more expeditious; for, with a very little practice, any of the diagrams here offered might be drawn in but a minute fraction of the time requisite to write down all the letter-compounds.

I can only say for myself that, after having for various purposes worked through hundreds of logical examples, I generally resort to diagrams of this description; it not only avoids a deal of unpleasant drudgery, but is also a valuable security against error and oversight. The way in which this last advantage is secured will be best seen presently, when we come to inquire how these diagrams are to be used to represent propositions as distinguished from mere terms or classes.

Beyond five terms it hardly seems as if diagrams offered much substantial help; but then we do not often have occasion to meddle with problems of a purely logical kind which involve such intricacies. If we did have such occasion, viz. to visualize the sixty-four compounds yielded by the six terms X, Y, Z, W, V, U, the best plan would probably be to take two of the above five-term figures—one for the U part and the other for the not-U part of all the other combinations. This would yield the desired distinctive sixty-four subdivisions, but, of course, it to some extent loses the advantage of the *coup d’œil* afforded by a single figure.

## A rule for going on {#rule}

We have endeavoured above to employ only symmetrical figures, such as should not merely be an aid to the sense of sight, but should also be to some extent elegant in themselves. But for merely theoretical purposes the rule of formation would be very simple. It would merely be to begin by drawing any closed figure, and then proceed to draw others, subject to the one condition that each is to intersect once and once only all the existing subdivisions produced by those which had gone before. Proceeding thus we should naturally select circles as the simplest figures, so long as they would answer our purpose; that would be, up to three terms inclusive. The two successive modifications, aiming always at simplicity of figure, would then be naturally such as the following (the fifth figure is marked, for clearness, by a dotted line).

{{< fig num="6" src="/imgs/translation/venn/recursive.svg" caption="Two more curves added to three circles. The dashed line on the right is the fifth. (Redrawn)" alt="Left, three circles crossed by a fourth curve. Right, the same with a fifth curve drawn as a dashed line." />}}

A number of deductions will occur to the logical reader which it may be left to him to work out. Some of them may be just indicated. For instance, any two compartments between which we can communicate by crossing only one line, can differ by the affirmation and denial of one term only, *ex. gr.* \(X Y Z W\) and \(X Y \bar{Z} W\). Accordingly, when two such are compounded, or, as we may say, “added” together, they may be simplified by the omission of such term; for the two together make up all \(X Y W\).

Any compartments between which we can only communicate by crossing two boundaries, *ex. gr.* \(X Y \bar{Z} W\) and \(X \bar{Y} Z W\), must differ in two respects; it would need four such compartments to admit of simplification, the simplification then resulting in the opportunity of dropping the reference to two terms; *ex. gr.*

\[
XY\bar ZW,\quad X\bar YZW,\quad XYZW,\quad X\bar Y\bar ZW,
\]

taken together lead simply to \(X W\). Many similar suggestions will present themselves.

[^trial]: Author’s note. I tried at first, as others have done, to represent the complicated propositions, there introduced, by the old plan; but the representations failed altogether to answer the desired purpose; and after some consideration I hit upon the plan here described.
[^three]: Author’s note. It really takes, however, three common propositions to exhaust its significance; for the figure involves in addition the two statements “Some X is not Y,” and “Some Y is not X.”
[^framework]: {{< t-note "framework" >}} This framework is what is now called a [Venn diagram](https://en.wikipedia.org/wiki/Venn_diagram). The two circles always cross, leaving room for the [intersection](https://en.wikipedia.org/wiki/Intersection_(set_theory)) of the two classes. If it turns out that they have nothing in common, that room is shaded and the circles still cross.
[^four-circles]: {{< t-note "four-circles" >}} A new circle meets each old one in at most two points, so three old circles cut it into at most six arcs, and each arc splits at most one compartment. Eight compartments become at most fourteen, two short of the sixteen required.
[^boole-constituents]: {{< t-note "boole-constituents" >}} These are the \(2^n\) mutually exclusive “constituents” of [Chapter 7 of Boole’s *Mathematical Analysis of Logic*](/translations/boole-logic-1847/elective-functions/#multivariable-expansion). Boole handles them only by algebraic expansion; Venn turns them into compartments on paper.
