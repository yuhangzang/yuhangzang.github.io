---
title: "One Turn of the Drum"
description: "In sixteen beats the machine compares two numbers, decides which way round to subtract them, and may skip the rest of the work."
weight: 105
book_number: "5"
---

## One formula, two registers {#formula}

**IV.** The diagram of Figure 7 represents an automaton arranged to calculate, without anybody’s help, the value of the formula

\[
\alpha=ax(y-z)^2
\]

It will be given the value of the parameter *a* and several sets of particular values of the three variables. The automaton must perform all the calculations, print the results, and give notice that the operation is finished.

{{< fig num="7" src="/imgs/translation/torres-quevedo/en/drum.svg" caption="The devices in the top row, the brushes in the middle, and below them the drum T, unrolled, and the data plate P. (Redrawn by the translator.)" alt="Figure 7: a row of devices above, brushes in the middle, and the unrolled drum T and data plate P below." class="ac-figure-detail" />}}

Its general economy is easy to understand. In the upper part are all the operators needed in this particular case:

- Two arithmometers, one for subtraction and the other for multiplication, which are the only operations indicated in the formula.
- A comparator, which will determine in each case which of the two variables, *y* or *z*, is the greater, so that each may be written in its place in the device that has to do the subtraction.
- A typewriter.
- Two registers, whose usefulness we shall soon see.
- And a device L, whose object will be explained further on.

A little lower there is a row of slides like those already seen in Figure 6. All those we have to consider now are arranged in the same way (Figure 8). When the electromagnet works it attracts the slide and establishes the communications between the brushes. When the current of the electromagnet ceases, the opposing spring cuts the communications.

{{< fig num="8" src="/imgs/translation/torres-quevedo/slider.svg" caption="The electromagnet draws the slide across, and metal bars connect the upper and lower brushes pair by pair. The spring brings the slide back. (Redrawn by the translator.)" alt="Figure 8: an electromagnet attracts the slide, whose bars join the two rows of brushes in pairs; a spring returns it." />}}

In Figure 7 the springs and the electromagnets have been left out, and only the slides remain, with the conductors *s′*, *s″*, *m′*, *m″* and so on, which are meant to activate the electromagnets that attract these slides. Their working is simple. Each time one of these conductors is made active, *e* or *r′* for example, the connections of the corresponding slide (that of the typewriter, or that of the register R) are restored.

## The formula is written on the drum {#formula-on-drum}

The working of this machine is directed by the drum T (Figure 7), paired with a group of brushes. This drum is like that of a barrel organ. It carries a number of contacts, which come to touch the brushes as the drum turns in the direction of the arrow. The distribution of these contacts is determined in our device by the formula it has to calculate, just as in the barrel organ it is determined by the piece it has to play.[^vaucanson-barrel]

In Figure 7 this distribution can be seen, because the surface of the drum has been drawn unrolled. This surface is divided into 16 numbered horizontal zones. When the drum turns in the direction shown by the arrow, all these zones pass one after another beneath the brushes; and of course the first zone comes into contact immediately after the sixteenth, since the lines *ab* and *a′b′* really represent one and the same generating line of the cylinder.

The drum is divided into three sections (*t*, *t′*, *t″*), separated in the figure by vertical black bands. All the contacts of each section are joined together by metal and insulated from those of the other sections. There is, besides, permanent metallic contact between the section *t* and the contact τ, and likewise between *t′* and τ′ and between *t″* and τ″.

The diagram also shows the rectangular plate P, of indefinite length, paired with the brushes *v*. The particular values of the variables *x*, *y*, *z* are written on this plate by means of the contacts distributed over it. Each particular value will be written on one horizontal band: on the first (and it is so shown in the figure) the value of \(x_1\); on the second, \(y_1\); on the third, \(z_1\); and on the fourth, fifth and sixth bands the second set of given values, \(x_2,y_2,z_2\); and so on. The drawing supposes that in this particular case the calculation is to be made for four sets of values.

Besides the group of brushes meant to represent the variables, a brush π may be seen, whose object is to indicate the end of the operation.

This plate P tends to travel in the direction of the arrow (drawn, for example, by gentle friction with some piece that is moving as long as the automaton is at work), but the pawl Q does not allow it to do so. All the contacts it carries communicate with the conductor V.

Before the operation begins, the brush α must also be put in communication with the conductor that represents the value of the parameter *a*. This is shown in the diagram by supposing that a plug has been driven into the contact corresponding to that value.[^alpha]

## Sixteen intervals {#table}

Now it will be easy to follow the working of the automaton. We shall consider one after another a number of intervals of time, each corresponding to the passage of one of the horizontal zones of the drum T beneath the line formed by the tips of the brushes.

In the table to the left of the principal figure I have shown which brushes are in contact, during each interval, with the contacts of the three sections *t*, *t′*, *t″*. This table is only a translation of what may equally well be read on the unrolled drum.[^roll]

| Interval | t | t′ | t″ |
|:--:|:--|:--:|:--:|
| I | V　m′　e | | |
| II | φ | | |
| III | α　m″ | | |
| IV | V　k′　r′　e | | |
| V | φ | | |
| VI | V　k″　r″　e | | |
| VII | φ　K | | |
| VIII | R₁　K | s′ | s″ |
| IX | R₂　K | s″ | s′ |
| X | M　K　r′ | | |
| XI | S　K　m′　m″ | | |
| XII | M　K　r″ | | |
| XIII | R₁　K　m′ | | |
| XIV | R₂　K　m″ | | |
| XV | M　K　e | | |
| XVI | B | | |

The explanations given in describing the preceding diagram are enough to make clear what will happen in each interval.

**I.** The brushes V, *m′* and *e* are made positive. The brush V, for its part, makes positive all the contacts of the plate P, and consequently that brush of the bundle *v* which corresponds to the particular value \(x_1\).

The brushes *m′* and *e* establish (Figure 8) the communications of the corresponding slides. The value \(x_1\) is therefore printed by the machine and at the same time represented as a factor in the arithmometer.

**II.** The brush φ, made positive for a moment, makes the electromagnet E work. This attracts its armature and allows the plate P to advance one step. The plate advances slowly, so that it cannot travel more than one step while E remains active.

**III.** The brush α makes active the conductor that represents the parameter denoted by the letter *a*, and the brush *m″* causes this value to be written as the second factor in the arithmometer. We have thus recorded in this arithmometer the product \(ax_1\).

**IV.** The brush V becomes positive again; but as the plate P has advanced one step, it is now the conductor corresponding to the value of \(y_1\) that is made positive. This value, as the figure shows, will be recorded in R₁, printed by the typewriter, and at the same time represented as the first term of the comparison in the device C.

**V.** The plate P advances one step.

**VI.** The value of \(z_1\) is recorded in R₂, printed by the machine, and represented as the second term of the comparison in the device C.

## At the seventh beat the road divides in three {#choice}

**VII.** The brush φ makes the plate P advance one step more. The action of the brush K is more interesting. It makes active one of these conductors:

| Condition | Conductor |
|:--:|:--:|
| \(y_1=z_1\) | β |
| \(y_1>z_1\) | γ |
| \(y_1<z_1\) | δ |

**First case: y = z.** Since \(y_1=z_1\), there is no need to carry the calculations further. One may write \(\alpha=0\), and this is what the automaton does, by making active the conductor β, which goes to the typewriter and corresponds precisely to the value 0. It also makes the electromagnet E′ work, which breaks the contact at *h*.[^relay]

When this happens none of the devices can go on working, because the current of the battery is cut off. The interruption will last as long as the contact between the brush K and the contact piece that extends without a break as far as the fifteenth band inclusive. The drum T will continue on its way, but the automaton will perform no operation.

**Second case: \(y_1>z_1\).** The conductor γ makes positive the contacts of the section *t′*, and the operation continues as follows.

**VIII.** The active brushes R₁ and *s′* cause the value recorded in R₁ (the value \(y_1\)) to be carried over to the rule X′ of the device for subtraction.

**IX.** The value of \(z_1\) is written on the rule X″ of the same device. The value recorded in this device as the result of the operation will therefore be \(y_1-z_1\).

**Third case: \(y_1<z_1\).** The conductor δ makes active the contacts of the section *t″*, and, as may be seen in the table and in the figure, the order in which the conductors *s′* and *s″* are made positive is altered in relation to the previous case. This causes \(z_1\) to be written on the rule X′ and \(y_1\) on the rule X″. The value written in the device will be \(z_1-y_1\).[^reverse] In reality \(y_1-z_1\) is now a negative quantity; but the automaton has no need to concern itself with signs in this particular case, because the square of the difference, which is what enters into the calculations, is always positive.

From this moment on, the course of the calculations is the same in the last two cases.

## Save the product before writing over it {#save}

**X.** To continue the calculation the automaton must square the quantity \(y_1-z_1\) (positive or negative). This is very easy for it with the arithmometer for multiplication. But in performing this new operation the value of the product \(ax_1\), which was written there, is going to disappear; and since this value must figure later in the calculations, it is necessary to note it down before rubbing it out. The automaton does so in the present interval: it writes the value \(ax_1\) in the device R₁. At the same time it rubs out the value \(y_1\); but that is no longer needed.

**XI.** The difference \(y_1-z_1\) is written at the same time on the two rules *m′*, *m″* of the device M.[^absolute]

**XII.** The value \((y_1-z_1)^2\) is written in R₂.

**XIII.** The product \(ax_1\) is written as the first factor in the device M.

**XIV.** The value \((y_1-z_1)^2\) is written as the second factor.

**XV.** The value α is printed by the machine, and the operation is finished for the first set of particular values given.

**XVI.** The typewriter must leave a blank space between the first set of values and the second, which is to be printed immediately. For this purpose the conductor B must be made positive, and that in all three of the cases we have considered. This is the reason why the contact piece that touches the brush K extends only as far as the sixteenth band; so that at the end of the fifteenth interval the electromagnet E′ lets go its armature, the contact is restored, and the typewriter works as soon as the brush B becomes active, even though we are in the case where \(y_1=z_1\).

{{< worked-example "drum" >}}

## After the last set {#stopping}

But the drum T does not stop; it goes on turning. As we have seen above, the end of the sixteenth period coincides with the beginning of the first. The same calculations are going to begin again; but as the plate P has advanced three steps during the first turn of the drum T, the values \(x_1,y_1,z_1\) will be replaced respectively by \(x_2,y_2,z_2\). The automaton will calculate a second value of α, and in the same way all the others in succession.

On the plate P, following all the contacts that correspond to the particular values of the variables *x*, *y*, *z*, there may be seen a contact that comes to touch the brush π, whose object is to signal the end of the calculations and to stop the automaton.

This manoeuvre is easily understood. After the last value of α has been calculated, the drum begins a new turn and makes positive the brush V, and consequently the brush π. This produces a current that passes through the device L, in which, by the effect of this current, a mechanism is released that throws the drum T out of gear, cuts the communication of the battery with the automaton, and, in a word, does what is necessary to suspend the operation. At the same time, if desired, it announces the fact by ringing a bell or by any other signal agreed upon.

[^alpha]: {{< t-note "alpha" >}} Keep three uses apart. The α on the left of the formula is the result; the italic *a* on the right is the parameter; and in the figure the brush α is what selects this parameter.
[^roll]: {{< t-note "roll" >}} The table has been checked against the drum on the folding plate, the small table beside it and the text. Line VI of the small table is poorly printed. In lines VIII and IX, *s′* and *s″* are alternative connections, only one column being live in any one case. The contact for φ takes up only a small part of a beat.
[^relay]: {{< t-note "relay" >}} Page 409 of the original has E here. According to Figure 7 and pp. 401 and 411, it is E′ that breaks *h*; E looks after the steps of the data plate.
[^reverse]: {{< t-note "reverse" >}} In this sentence p. 410 of the original still has z₁ written on X″ and y₁ on X′. By column *t″* of beats VIII and IX, where R₁ goes with *s″* and then R₂ with *s′*, it is the other way about. The translation follows the wiring, and the author’s own statement in the next section that the greater goes on X′.
[^absolute]: {{< t-note "absolute" >}} This keeps the author’s algebraic way of writing. In the third case what actually goes to the two rules is the absolute value of the difference. The squares are the same.
[^vaucanson-barrel]: {{< t-note "vaucanson-barrel" >}} A hundred and seventy-six years earlier Vaucanson had a barrel set with brass bars work fifteen levers to play a flute, and what it followed was still one unchanging tune (see [Chapter 5 of *The Mechanism of the Automaton Flute-Player*](/translations/vaucanson-flute-player-1738/cylinder/#bars)). Torres’s leap is to divide the drum into three sections, \(t, t', t''\), and at the [seventh beat](#choice) to switch the brush circuits by the result of a comparison, so that a drum program can branch on a condition.
