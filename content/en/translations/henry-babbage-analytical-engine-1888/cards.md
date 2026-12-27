---
title: "One Expression, Three Strings of Cards"
description: "Fourteen directive cards and three operation cards work with four number cards to do a multiplication, an addition and another multiplication."
weight: 102
book_number: "2"
---

## Card by card {#in-order}

**19.** Taking the formula used by Mr. Merrifield \((ab+c)d\) as an illustration, the full detail of the cards of all sorts required, and the order in which they would come into play is this:—

The four cards for the “given numbers” *a*, *b*, *c* and *d*, strung together are placed by hand on the roller, these numbers have to be placed on the columns assigned to them in a part of the machine called “The Store,” where every quantity is first received and kept ready for use as wanted.

| Directive Card | Operation Card | |
|:--:|:--:|:--|
| 1st | | Places *a* on column 1 of Store |
| 2nd | | Places *b* on column 2 of Store |
| 3rd | | Places *c* on column 3 of Store |
| 4th | | Places *d* on column 4 of Store |
| 5th | | Brings *a* from Store to Mill |
| 6th | | Brings *b* from Store to Mill |
| | 1 | Multiplies *a* and *b* = *p* |
| 7th | | Takes *p* to column 5 of Store where it is kept for use and record |
| 8th | | Brings *p* into Mill |
| 9th | | Brings *c* into Mill |
| | 2 | Adds *p* and *c* = *q* |
| 10th | | Takes *q* to column 6 of Store |
| 11th | | Brings *d* into Mill |
| 12th | | Brings *q* into Mill |
| | 3 | Multiplies *d* × *q* = \(p_2\) |
| 13th | | Takes \(p_2\) to column 7 of Store |
| 14th | | Takes \(p_2\) to printing or stereo-moulding apparatus |

**20.** We have thus besides the “Given Number” Cards, three “Operation Cards” used, and fourteen “Directive Cards;” each set of cards would be strung together and placed on a roller or prism of its own; this roller would be suspended and be moved to and fro. Each backward motion would cause the prism to move one face bringing the next card into play, just as on the loom.

**21.** It is obvious that the rollers must be made to work in harmony, and for this purpose the levers which make the rollers turn would themselves be controlled by suitable means, or by general “Directive Cards,” and the beats of the suspended rollers be stopped in the proper intervals.

{{< worked-example "cards" >}}

## The bell rings only when all ten have happened {#bell}

**22.** This brings me to the second great distinguishing feature of the engine, the principle of “Chain.” This enables us to deal mechanically with any single combination which may occur out of many possible, and thus to be ready for any or every contingency which may arise.

**23.** Supposing that it is desired to provide for a certain possible combination such as, for example, the concurrence of ten different events, it could be effected mechanically thus—each event would be represented by an arm turning on its axis, and having at its end a block held loosely and capable of vertical motion independently of the arm which carries it.

Now suppose each of these arms to be brought, on the occurrence of the event it represents, into a position so that the blocks should all be in one vertical line, then if the block in the lowest arm was raised by a lever, it would raise all the nine blocks together, and the top one could be made to ring a bell or communicate motion, &c. &c.; but if any one of the ten events had not happened, its block would be out of the “Chain,” and the lowest block would be raised in vain and the bell remain silent.[^all]

**24.** This is the simplest form of “Chain,” there may be many modifications of it to suit various purposes.

**25.** In its largest extent it will appear in the Anticipating Carriage further on, but in its simplest form it appears here as a means of producing intermittent motion at uncertain intervals, which may or may not be previously known either to the mathematician or even to the superintendent of the engine who had prepared the cards.

**26.** In our illustration the first operation card happens to be multiplication, and the time this would occupy necessarily depends upon the number of digits in the two quantities multiplied. Now when multiplication is directed, the “Chain” to every part of the machine not wanted will be broken, and all motion thus stopped till the multiplication is completed, and whenever the last step of that is reached, the “Chain” will be restored.

## How a chain is broken and joined {#link}

**27.** The Chain for this purpose may be made this way, a link is cut and the two ends are brought side by side, overlapping each other; a part of each link is then cut away exactly the same in both pieces. Now if the piece in communication with the driving power is moved, the other is not, and remains stationary; but if a block is let fall into the space cut away so as to fill the gaps in both parts of the severed link, the chain will be complete and link—block—link will pass on the motion.

The block is hung in the end of an arm in which it can slide, and all that is required is to move the arm sideways while the link pieces are at rest in the proper position. This is shown in the diagram below.

{{< fig num="A" src="/imgs/translation/henry-babbage/en/cam.svg" caption="Double cam and chain link (from the paper). Lower left, end view of the cam; centre, front view; upper right, end view of the links. (Redrawn)" alt="Double cam and clutch links. Lower left, end view of the cam; centre, front view; upper right, end view of the links." class="ac-figure-detail" />}}

| Letter | Part |
|:--|:--|
| B, D | double cam moving the arms J and H |
| script B | link piece driven through the block C |
| C | sliding connecting block |
| E | link piece moved by the arms J and H |
| F | movable arm |
| N | rotating axis |
| P, T | fixed axes |

**28.** In a machine such as the Analytical Engine, consisting of so many distinct trains of motion of which only a few would be in action at a time, it may be easily conceived how useful this application of the principle of Chain is. It helps to realize, too, another important principle largely adopted, viz., to break up every train of motion as far as possible into short courses, the last step of each furnishing a mere guide for a fresh start in the mechanism from the driving power. Of course the link could be broken and restored also by any of the “Directive Cards” mentioned above. The interposition of such links would also be used to save the cards from the wear and tear unavoidable if they were used for the actual transmission of any force.

[^all]: {{< t-note "all" >}} In today’s terms the blocks compute a [logical AND](https://en.wikipedia.org/wiki/Logical_conjunction). Even if the top nine are in line, the bell stays silent while the tenth is missing.
