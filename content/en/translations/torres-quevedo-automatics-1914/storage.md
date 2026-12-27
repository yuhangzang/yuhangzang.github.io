---
title: "Writing a Number on a Sliding Rule"
description: "How does a rule stop by itself at the fifth place? And how do two rules and a board of contacts give four times three?"
weight: 103
book_number: "3"
---

## A chain of actions with a purpose {#purpose}

**III.** I believe I have shown by all that precedes that one can easily conceive, for an automaton, the theoretical possibility of determining its action at a given moment by weighing all the circumstances it must take into consideration in order to do the work entrusted to it.

One can equally conceive an automaton that acts with an end in view, an automaton that performs a series of acts tending towards a determined object.

The matter is too complicated for me to be able to treat it abstractly; I should run the risk of not expressing myself clearly. It will be better for the present to study the application of the method to a particular case.

The example to choose in order to illustrate my explanations is plainly indicated: analytical machines. Any others would present great difficulties of exposition, due chiefly to the need to represent, if only schematically, the senses and the limbs of the automaton: the devices meant to put it in relation with its surroundings, and the operators that would have to carry out operations more or less complicated.

These inconveniences do not exist in calculating machines. Every value that has to enter into the calculations, whether among the data or among the provisional results of the successive operations, will be represented in our diagrams by the displacement of a moving part, as in Figures 1 and 2. To calculate a value will therefore be, for the automaton, to displace the corresponding moving part and bring it to the necessary position. **This operation, repeated as many times as may be needed, is the only one the automaton has to perform.**

Besides, I believe that these machines will offer us the most general case that can be examined, and that all the conclusions obtained from their theoretical study will easily be generalised by the reader.

An analytical machine, as I understand it here, must carry out any calculations whatever, however complicated, without anybody’s help. It will be given a formula and one or more sets of particular values of the independent variables, and it must calculate and record all the values of the functions, explicit or implicit, that the formula defines. It will have to follow a course like that of a human computer: it will necessarily perform the indicated operations one by one, taking the results of some as factors or arguments of the next, until it arrives at the final results.

Before beginning the description of the whole, I shall describe the devices intended for each of the elementary operations that the automaton must carry out in order to do its calculations properly.

## (a) Recording a particular value by displacing the corresponding part {#register}

The rule A (Figure 3) can slide between the stop B and the spring B′, which exerts a moderate pressure, and it is also guided by one of the two rollers Q, Q′.

{{< fig num="3" src="/imgs/translation/torres-quevedo/register.svg" caption="The recording rule A. Brush R, at the top, reads the number. The gap between the two long contacts below decides where the rule stops. (Redrawn by the translator.)" alt="Figure 3: the recording rule A, with reading brush R above and two long contacts below, whose gap fixes the stopping place." class="ac-figure-detail" />}}

It carries two contacts P, P′, paired with seven brushes \(r'_1,r'_2,\ldots,r'_7\), and a brush R, paired with the seven contacts \(r_1,r_2,\ldots,r_7\).

The two rollers are always turning in the direction shown by the arrows. But the distance between them is slightly greater than the width of the rule, for which reason the rule is not carried along. The friction of the stop B and the spring B′ holds it back.[^ruler]

Suppose that we make the brush \(r'_i\) positive.[^positive]

If this brush is touching the contact P, a circuit will be made that passes through the electromagnet E.[^diagram] This will attract the rule A, which will come to bear on the roller Q. The friction then produced at the point where they touch is enough to carry the rule along, until the moment when the brush \(r'_i\) falls on the space that separates the two contacts and cuts off the current, thus leaving the electromagnet E inactive.

If the brush \(r'_i\) were touching the contact P′, everything would happen in a similar way. The electromagnet E′ would be the one to receive the current, and the rule A, carried along by the roller Q′, would travel upwards until the brush \(r'_i\) came to stand between the two contacts P, P′.

If the brush \(r'_i\) were already in this position at the moment when it is made positive, the rule A would not move.

In every case, by the act of connecting the brush \(r'_i\) to the positive contact, we shall have brought the rule to this position, and by means of the brush mounted on the upper part of the rule A we shall have made contact between the conductor R and the contact \(r_i\). We shall then say that we have recorded the value \(R_i\) in this device.

## (b) Performing one of the four operations of arithmetic: adding, subtracting, multiplying or dividing {#arithmetic}

From the point of view of construction there is no essential difference between these four operations. To fix ideas, I have shown in Figure 4 the device that performs multiplication.

{{< fig num="4" src="/imgs/translation/torres-quevedo/product.svg" caption="Each rule sets one factor, and brush H falls on a contact whose product is 12. Contacts with the same product are joined together. (Redrawn by the translator.)" alt="Figure 4: two rules each set a factor, and brush H rests on a contact standing for 12; contacts of equal product are joined." class="ac-figure-detail" />}}

The factors are represented by the rules X′, X″, and the product by the bundle *m*.

Each of the rules can be worked by making positive one of the brushes paired with it, by means of an arrangement like the one just described; but to simplify the drawing the stops, the electromagnets and the rollers have been left out.

The rule X′ carries with it in its movement a board T with a number of contacts, and the rule X″ carries a brush, always active, whose tip rests on one of the contacts. Which one it is depends on the positions of X′ and of X″.

If one brush of the group *m′* and another of the group *m″* are made active, at the same time or one after the other, the rules X′ and X″ will move, as has been explained, in such a way as to represent the particular values desired for the factors. The drawing shows the value 4 represented by the rule X′ and 3 by the rule X″.

By these manoeuvres the tip of the brush H will be brought to touch a particular contact, and therefore one of the conductors of the group *m*. The device is so constructed that the value represented by this conductor is the product of the two quantities recorded on the rules X′, X″.

So it is enough to write in the factors to put the conductor M in contact with that conductor of the bundle *m* which corresponds to the product.

The construction is easily understood. The board T is, in short, the [nomogram](https://en.wikipedia.org/wiki/Nomogram) of multiplication, in which the curves are given material form by the conductors that join the contacts corresponding to all products equal to one another.[^twelve]

At this moment we have written on the device, so to speak, the operation **4 × 3 = 12**.

It is enough to change the board T and its connections with the brushes for the device to perform any other of the operations of arithmetic. It should be noticed, however, that in multiplication and in addition either of the given quantities may be represented indifferently on either of the rules X′, X″; in the other two operations this is not so, because there it is not a matter of calculating symmetrical functions.

In division two results are obtained, quotient and remainder. If it is desired to obtain both with the same device, the rule X′ can be made to carry two boards and X″ two brushes. But this is a detail of no importance for the moment.

In all the arithmometers, just as in the one for multiplication, it will be enough to write in the two arguments of the operation for the brush to make contact between M and that conductor of the bundle *m* which corresponds to the result of the operation.

## (c) Comparing two quantities {#comparison}

In Figure 5 the two rules X′, X″ are worked, as has been said, by means of the brushes paired with them.

{{< fig num="5" src="/imgs/translation/torres-quevedo/compare.svg" caption="The comparator. When the numbers are equal, H touches P; the other two contacts tell which of them is the greater. (Redrawn by the translator.)" alt="Figure 5: the comparator, with H on P when the numbers are equal and two further contacts for the two inequalities." />}}

One of them, X′, carries a brush H, and the other, X″, three contacts, P, P′, P″. When the values represented by the two rules are equal, as in the present case, the tip of the brush makes contact on P. When they are not equal, the brush H makes contact on P′ if the quantity on the left is the greater, and on P″ in the contrary case.

## (d) Printing the values given or calculated {#printing}

This can be done with a typewriter. Each key would correspond to a different value, and instead of being pressed with the finger it would be worked by an electromagnet. There would thus be as many electromagnets as keys.

[^ruler]: {{< t-note "ruler" >}} Where the width of the rule is mentioned, p. 400 of the original calls it M. The first sentence of the section and Figure 3 show that A is meant. The subscript *i* stands for any one of the seven positions.
[^positive]: Author’s note. We shall say that a conductor is positive when it is in direct communication with the positive pole of the source of electricity.
[^diagram]: Author’s note. We shall suppose in these drawings, first, that the red lines, such as α, show that the two pieces in which they end are in constant electrical communication, but do not represent a conductor of invariable shape. For example, the line α means that the wire wound on the electromagnet E is in contact, never interrupted, with the contact P by means of a brush, a flexible wire, or any other means that does not in the least hinder the movement of the rule A. Secondly, that circles with two diameters at right angles represent contacts always joined by metal to the positive pole of the battery; they therefore form a single conductor joined to that pole. Thirdly, that the two circles in Figures 3 and 7 with an ω inside represent contacts ordinarily joined to the negative pole. These contacts communicate with each other, forming a single conductor, which we shall call ω, and which is joined by metal, invariably, to the negative contacts of all the electromagnets in the diagrams except E′ (Figure 7). The conductor ω is also joined to the negative pole of the battery by the contact of the armature *h* of the electromagnet E′ (Figure 7) against its stop. When this electromagnet attracts its armature it breaks that contact, and prevents all the other electromagnets from working.
[^twelve]: {{< t-note "twelve" >}} Think of the board T as a [multiplication table](https://en.wikipedia.org/wiki/Multiplication_table). Follow the red line in Figure 4 and you pass through four squares, 6 × 2, 4 × 3, 3 × 4 and 2 × 6. Brush H touches only one square, but whichever of the four it is, the same conductor is connected.
