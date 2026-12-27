---
title: "Two Machines of My Own"
description: "Venn divides reasoning into four steps and trusts a machine with only the third. He builds two all the same, to show that it can be done."
weight: 105
book_number: "5"
---

It will be easily seen that such methods as those here described readily lend themselves to mechanical performance. I have no high estimate myself of the interest or importance of what are sometimes called logical machines, and this on two grounds.

## Which of the four steps can a machine help with? {#third-step}

In the first place, it is very seldom that intricate logical calculations are practically forced upon us; it is rather we who look about for complicated examples in order to illustrate our rules and methods. In this respect logical calculations stand in marked contrast with those of mathematics, where economical devices of any kind may subserve a really valuable purpose by enabling us to avoid otherwise inevitable labour.

Moreover, in the second place, it does not seem to me that any contrivances at present known or likely to be discovered really deserve the name of logical machines. It is but a very small part of the entire process which goes to form a piece of reasoning which they are capable of performing. For, if we begin from the beginning, that process would involve four tolerably distinct steps.

**There is, first, the statement of our data in accurate logical language.** This step deserves to be reckoned, since the variations of popular language are so multitudinous, and often so vague and ambiguous, that they may need careful consideration before they can be reduced to form.

**Then, secondly, we have to throw these statements into a form fit for the engine to work with**—in this case the reduction of each proposition to its elementary denials. It would task the energies of a machine to deal at once, say, with all the premises employed even in the few examples here offered.

**Thirdly, there is the combination or further treatment of our premises after such reduction.**

**Finally, the results have to be interpreted or read off.** This last generally gives rise to much opening for skill and sagacity; for though in such examples as [the last](../inference/#empty-y) (in which one class, Y, was simply abolished) there is but one answer fairly before us, yet in most cases there are many ways of reading off the answer. It then becomes a question of judgment which of these is the simplest and best. For instance, in [the last example but one](../inference/#condition), there are a quantity of alternative ways of reading off our conclusion; and until this is done the problem cannot be said to be solved.

I cannot see that any machine can hope to help us except in the third of these steps; so that it seems very doubtful whether any thing of this sort really deserves the name of a logical engine.

It may also be remarked that when we make appeal, as here, to the aid of diagrams, the additional help to be obtained by resort to any kind of mechanical contrivance is very slight indeed. So very little trouble is required to sketch out a fresh diagram for ourselves on each occasion, that it is really not worth while to get a machine to do any part of the work for us. Still as some persons have felt much interest in such attempts, it seemed worth while seeing how the thing could be effected here. There is the more reason for this, since the exact kind of aid afforded by mechanical appliances in reasoning, and the very limited range of such aid, do not seem to be generally appreciated.

For myself, if I wanted any help in constructing or employing a diagram, I should just have one of the three-, four-, or five-term figures made into a stamp; this would save a few minutes sometimes in drawing them; and we could then proceed to shade out or otherwise mark the requisite compartments. More help than this would be of very little avail. However, since this is not exactly what people understand by a logical machine, I have made two others, in order to give practical proof of feasibility.

## Like a child’s puzzle map {#puzzle}

For instance, a plan somewhat analogous, I apprehend, to Prof. Jevons’s abacus would be the following:—Have the desired diagram (say the five-term figure with its thirty-two compartments) drawn on paper and then pasted on to thin board. Cut out all the subdivisions by following the lines of the different figures, after the fashion of the children’s maps which are put together in pieces. The corresponding step to shading out any compartment would then be the simple removal of the piece in question.

We begin with all the pieces arranged together, and then pick out and remove those which represent the non-existent classes. When every one of the given premises has thus had its turn, the pieces left behind will indicate all the remaining combinations of terms which are consistent with the data. I have sometimes found it convenient, where the saving of a little time was an object, to use a contrivance of this kind. There is no reason to give a drawing of it, since any one of the figures we have hitherto employed may really be regarded as such a drawing.

## Sixteen wooden plugs {#plugs}

Again, corresponding to Prof. Jevons’s logical machine,[^jevons-pins] the following contrivance may be described. I prefer to call it merely a logical-diagram machine, for the reasons already given; but I suppose that it would do very completely all that can be rationally expected of any logical machine. Certainly, as regards portability, nothing has been proposed to equal it, so far as I know; for though needlessly large as made by me, it is only between five and six inches square and three inches deep.[^smee-contrast] It is intended to work for four terms; and the following figures will serve to show its construction:—

{{< fig num="14" src="/imgs/translation/venn/machine.svg" caption="Fig. I, the upper surface of the logical-diagram machine. Fig. II, a horizontal section through the middle. There are four pins on each side. (Redrawn)" alt="Two square plans of the machine, each with four crossing ellipses and four pins on every side; the second shows how the pins reach the compartments." class="ac-figure-detail" />}}

The first figure represents the upper surface of the instrument. It shows the diagram of four ellipses, the small irregular compartment at the top of them being a representative part of the outside of all the four class-figures; that is, this compartment stands for what is neither X, Y, Z, nor W, or \(\bar{X} \bar{Y} \bar{Z} \bar{W}\).

The second figure represents a horizontal section through the middle of the instrument. Each of the ellipses here is, in fact, a section of an elliptical cylinder, these cylinders intersecting one another so as to yield sixteen compartments. Each compartment has a wooden plug half its height, which can move freely up and down in the compartment.

When the machine is ready for use each plug stands flush with the surface, being retained there by a pin; we therefore have the appearance presented in fig. I. When we wish to represent the destruction of any class, all we have to do is slightly to draw out the appropriate pin (the pins of course are duly labelled, and will be found to be conveniently grouped), on which the plug in question drops to the bottom. This, of course, is equivalent to the shading of a subdivision in the plane diagram.

As the plugs have to drop independently of one another, a certain number of them, it will be seen, have to have a slot cut in them, so as to play free from the pins belonging to other plugs. When the plugs have to be returned to their places at the top, all we have to do is to turn the instrument upside down, when they instantly fall back, and on pressing in the pins again they are retained in their place. The guards outside the pins are merely to prevent them from being drawn entirely out.

[^smee-contrast]: {{< t-note "smee-contrast" >}} In 1851 [Alfred Smee had reckoned](/translations/smee-thought-1851/machines/#uses-of-relational-machine) that a relational machine with a place for every word would cover more ground than London and destroy itself in working. Venn and Jevons use only combinations of a few terms, and their machines sit on a table. For an earlier hand-held device see the [Stanhope Demonstrator](/translations/harley-stanhope-1879/examples/#stanhope).
[^jevons-pins]: {{< t-note "jevons-pins" >}} Jevons describes his machine in [*On the Mechanical Performance of Logical Inference*](/translations/jevons-inference-1870/mechanism/). Venn pulls pins and lets plugs fall; Jevons presses keys and moves rods. Both remove the combinations that the premises exclude. Allan Marquand later gave the sixteen combinations of four terms [sixteen pointers](/translations/marquand-peirce-logic-1885/logical-machine/).
