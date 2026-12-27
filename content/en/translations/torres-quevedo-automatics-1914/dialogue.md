---
title: "A Machine That Can Answer"
description: "Three switches pick out twenty-four paths. What if the contacts were letters, figures and stops?"
weight: 102
book_number: "2"
---

## One case, one electromagnet {#one-case}

**II.** The principle of the electromechanical method I am about to set out is exceedingly simple.

We have just agreed that the variation of each of the circumstances which take part in directing the automaton shall be represented by a certain displacement. We may suppose that the piece that moves is a switch. In place of a pointer running along a graduated scale we shall then have a brush that sweeps over a line of contacts and touches each of them in turn.

If there are *n* switches, and if we denote by \(P_1,P_2,P_3,\ldots,P_n\) the number of contacts paired with each of them, the number of positions of the system will be

\[
P_1\times P_2\times P_3\times\cdots\times P_n.
\]

To each of these positions, as we have just seen, there will correspond a certain operation, which must be set off by some very simple means. Since ours is an electromechanical machine, the simplest thing will be for the movement of an armature, when it is attracted by its [electromagnet](https://en.wikipedia.org/wiki/Electromagnet), to release the mechanism charged with that operation. There must be one electromagnet for each position of the system; and to make the thing automatic it will be enough to arrange the electrical connections in such a way that each electromagnet comes into action at the moment when the corresponding position of the switches is produced.

In the simplest case, when the working of the automaton depends on a single element, the solution is that shown schematically in Figure 1.

{{< fig num="1" src="/imgs/translation/torres-quevedo/switch.svg" caption="Switch M points to C. When key k is closed, it is electromagnet E that receives the current. (Redrawn by the translator.)" alt="Figure 1: switch M points to C; closing key k connects electromagnet E." />}}

The variations of this element are represented by the movements of the switch M, which in turning comes into contact successively with each of the contacts A, B, C, D. At present the current passes through the electromagnet E, and the operation set off by it (by attracting its armature, as said above) is the one that will be performed if the key *k* closes the circuit at this moment. This key may itself be worked automatically when a certain circumstance foreseen in building the automaton comes about, for example when a given hour strikes.

Difficulties would sometimes be met with in actually making this apparatus. But its theoretical possibility, with which alone we are concerned, does not admit the least doubt. And it is no less evident in the more general case, when several switches have to be considered instead of one.

## Two times three times four {#combinations}

In the diagram of Figure 2 there are three switches, M, N and P. The second carries with it, by means of a connecting bar, another switch, N′. The third carries with it the five switches P′, P″, P‴, Pᴵⱽ and Pⱽ.[^rods]

{{< fig num="2" src="/imgs/translation/torres-quevedo/choices.svg" caption="A switch in three stages. Each path chooses first A or B, then E, F or G, and lastly R, S, T or U. In the drawing BGS is connected. (Redrawn by the translator.)" alt="Figure 2: a three-stage switch choosing A or B, then E, F or G, then R, S, T or U; BGS is connected." class="ac-figure-detail" />}}

M can take the two positions A and B; N the three positions E, F and G; P the four positions R, S, T and U. The system admits in all twenty-four different positions, and to each position there corresponds an electromagnet, which comes into action as soon as the contact is made.[^routes]

The number of switches, and the number of contacts paired with each of them, can be increased as much as one likes. In other words, the number of particular cases that the automaton will have to consider in order to regulate its acts can be increased indefinitely. Its life of relation can be made as complicated as one likes.

And this without the least theoretical difficulty. There is no essential difference between the simplest machine and the most complicated automaton. Both reduce to a material system subject to physical laws that derive from its composition. But when these laws are complicated, when a considerable piece of reasoning is needed to deduce from them the corresponding manoeuvres, the machine that carried them out would seem to be reasoning for itself; and this is what generally leads astray the judgement of those who take up this question.

## Descartes’s monkey {#descartes}

I will recall, by way of example, the ideas of [Descartes](https://en.wikipedia.org/wiki/Ren%C3%A9_Descartes) on this point, in the fifth part of the [*Discourse on the Method*](https://en.wikipedia.org/wiki/Discourse_on_the_Method).

He readily admits that the body of an animal may be regarded “as a machine which, having been made by the hand of God, is incomparably better ordered, and has in itself more admirable movements, than any of those that can be invented by men”.

He adds that “if there were machines that had the organs and the outward shape of a monkey, or of any other animal without reason, we should have no means of recognising that they were not in everything of the same nature as those animals”.

But Descartes denies even to the infinite power of God the ability to construct automata capable of imitating those human actions that are guided by reason. He judges it metaphysically impossible, for example, that an automaton should use words or other signs “to answer to the sense of all that may be said in its presence, as the dullest of men can do”.

He easily admits that the automaton might speak, but does not conceive that it could speak reasonably.

## Suppose every contact were a letter {#letters}

Let us imagine a machine like the one shown in Figure 2, but in which there are not three switches but thousands, or millions if need be; and in which each switch has, instead of three or four different positions, a position for each of the signs used in writing: letters, figures, marks of punctuation and so on.

It is perfectly easy to understand that with these switches one can write any sentence whatever, and even a more or less lengthy speech. That will depend on the number of switches one has at one’s disposal.

To each speech there will correspond a position of the system, and consequently an electromagnet.

We may suppose that this electromagnet releases a [phonograph](https://en.wikipedia.org/wiki/Phonograph) on which is recorded the answer to the question that provoked its movement; and in this way we shall have an automaton capable of discussing *de omni re scibile*.[^latin]

Certainly the preliminary study of all possible questions, the drawing up of the answer to each of them, and finally the construction of such a machine would not be altogether plain sailing. But it would not be much more difficult than the construction of a monkey, or some other animal, so well imitated that naturalists could class it among the living species.

There is not, between the two cases, the difference that Descartes saw. He thought, no doubt, that the automaton, in order to answer reasonably, would need to do some reasoning itself; whereas in this case, as in all the others, it would be its constructor who did the thinking for it beforehand.[^lovelace-chess]

[^rods]: {{< t-note "rods" >}} The text calls the first connecting bar T; on the folding plate the two bars of Figure 2 are marked H and H′. The point to follow in the drawing is that the brushes on one bar all turn together, while the current runs only along the path selected.
[^latin]: {{< t-note "latin" >}} Latin, “of everything that can be known”. The limit on length given in the paragraph above still holds.
[^lovelace-chess]: {{< t-note "lovelace-chess" >}} This judgement comes straight down from Lady Lovelace’s famous sentence of seventy-one years before, in Note G to the [*Sketch of the Analytical Engine*](/translations/menabrea-lovelace-1843/note-g-limits/#no-pretensions): “It can do whatever we know how to order it to perform.” At about the time of this paper Torres used the same electromechanical switching to build the first true chess-playing machine with nobody hidden inside, [*El Ajedrecista*](https://en.wikipedia.org/wiki/El_Ajedrecista), which played a rook endgame. It brings to a close the story of the cabinet that [Willis exposed](/translations/willis-chess-player-1821/classification/#not-the-first) nearly a century earlier and of the chess machine that [Babbage argued for](/translations/babbage-passages-1864/further-contributions/#automaton-can-play) on paper.
[^routes]: {{< t-note "routes" >}} To count the paths, work from the right. In the last stage each group offers four ways out; the middle stage has three such groups, which makes twelve; the first stage divides in two, which makes twenty-four. By the [rule of product](https://en.wikipedia.org/wiki/Rule_of_product), count only positions that can be chosen independently: several brushes carried by one bar make a single choice.
