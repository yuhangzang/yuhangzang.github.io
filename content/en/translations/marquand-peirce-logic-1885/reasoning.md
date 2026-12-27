---
title: "Can Reasoning Be Cranked Out?"
description: "Peirce compares two machines and finds that each leaves out one thing and adds another."
weight: 103
book_number: "3"
---

**Logical Machines**

*By C. S. Peirce*

In the [“Voyage to Laputa”](https://en.wikipedia.org/wiki/Gulliver%27s_Travels) there is a description of a [machine for evolving science automatically](https://en.wikipedia.org/wiki/The_Engine). “By this contrivance, the most ignorant person, at a reasonable charge, and with little bodily labor, might write books in philosophy, poetry, politics, laws, mathematics, and theology, without the least assistance from genius or study.” The intention is to ridicule the [Organon of Aristotle](https://en.wikipedia.org/wiki/Organon) and the [Organon of Bacon](https://en.wikipedia.org/wiki/Novum_Organum), by showing the absurdity of supposing that any “instrument” can do the work of the mind.

Yet the logical machines of [Jevons](/translations/jevons-inference-1870/) and Marquand are mills into which the premises are fed and which turn out the conclusions by the revolution of a crank.[^crank] The numerous mathematical engines that have been found practically useful, from Webb’s adder up to [Babbage’s analytical engine](/translations/henry-babbage-analytical-engine-1888/) (which was designed though never constructed), are also machines that perform reasoning of no simple kind.

Precisely how much of the business of thinking a machine could possibly be made to perform, and what part of it must be left for the living mind, is a question not without conceivable practical importance; the study of it can at any rate not fail to throw needed light on the nature of the reasoning process. Though the instruments of Jevons and of Marquand were designed chiefly to illustrate more elementary points, their utility lies mainly, as it seems to me, in the evidence they afford concerning this problem.

## Jevons’s machine {#jevons}

The machine of Jevons receives the premises in the form of logical equations, or identities. Only a limited number of different letters can enter into these equations—indeed, any attempt to extend the machine beyond four letters would complicate it intolerably.[^plate]

The machine has a keyboard, with two keys for the affirmative and the negative form of each letter to be used for the first side of the equation, and two others for the second side of the equation, making four times as many keys as letters. There is also a key for the sign of logical addition or aggregation for each side of the equation, a key for the sign of equality, and two full stop keys, the function of which need not here be explained. The keys are touched successively, in the order in which the letters and signs occur in the equation.

It is a curious anomaly, by the way, that an equation such as A = B, which in the system of the transitive copula would appear as two propositions, as All A is B and All B is A, must not be entered as a single equation. But although the premises outwardly appear to be put into the machine in equations, the conclusion presents no such appearance, but is given in the form adopted by Mr. Mitchell in his remarkable paper on the algebra of logic.[^mitchell] That is to say, the conclusion appears as a description of the universe of possible objects. In fact, all that is exhibited at the end is a list of all the possible products of the four letters.

For example, if we enter the two premises All D is C, or D = CD, and All C is B, or C = BC, we get the conclusion in the following shape, where letters in the same vertical column are supposed to be logically multiplied, while the different columns are added or aggregated:

| | | | | | | | |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| A | A | A | A | *a* | *a* | *a* | *a* |
| B | B | B | *b* | B | B | B | *b* |
| C | C | *c* | *c* | C | C | *c* | *c* |
| D | *d* | *d* | *d* | D | *d* | *d* | *d* |

The capital letters are affirmatives, the small letters negatives. It will be found that every column containing D contains B, so that we have the conclusion that All D is B, but to make this out by the study of the columns exhibited seems to be much more difficult than to draw the syllogistic conclusion without the aid of the machine.

## Marquand’s machine {#marquand}

Mr. Marquand’s machine is a vastly more clear-headed contrivance than that of Jevons. The nature of the problem has been grasped in a more masterly manner, and the directest possible means are chosen for the solution of it. In the machines actually constructed only four letters have been used, though there would have been no inconvenience in embracing six. Instead of using the cumbrous equations of Jevons, Mr. Marquand uses Professor Mitchell’s method throughout.[^franklin]

There are virtually no keys except the eight for the letters and their negatives, for two keys used in the process of erasing, etc., should not count. Any number of keys may be put down together, in which case the corresponding letters are added, or they may be put down successively, in which case the corresponding combinations are multiplied.[^add] There is a sort of diagram face, showing the combinations or logical products as in Jevons’s machine, but with the very important difference that the two dimensions of the plane are taken advantage of to arrange the combinations in such a way that the substance of the result is instantly seen.

To work a simple syllogism, two pressures of the keys only are necessary, two keys being pressed each time. A cord has also to be pulled each time so as to actualize the statement which the pressure of the keys only formulates.[^cord] This is good logic: philosophers are too apt to forget this cord to be pulled, this element of brute force in existence, and thus to regard the [*solvet ambulando*](https://en.wikipedia.org/wiki/Solvitur_ambulando) as illogical.[^ambulando] To work the syllogism with Mr. Jevons’s machine requires ten successive movements, owing to the relatively clumsy manner in which the problem has been conceived.

One peculiarity of both these machines is that while they perform the inference from (A + B)C to AC + BC, they will not perform the converse inference from AC + BC to (A + B)C.[^misprint] This is curious, because the inference they refuse to perform seems to be merely syllogistic, while the one they do perform, and in fact continually insist on performing, whether it is wanted or not, is dilemmatic, and therefore essentially more complicated.

But in point of fact neither of the machines really gives the conclusion of a pair of syllogistic premises; it merely presents a list of all the possible species in the universe, and leaves us to pick out the syllogistic conclusions for ourselves. Thus, with Marquand’s machine, we enter the premise All A is B in the form *a* + B, and the premise All B is C in the form *b* + C; but instead of finding the conclusion in the form *a* + C, it appears as—

> ABCD + ABC*d* + *a*BCD + *a*BC*d* + *ab*C*d* + *ab*CD + *abcd* + *abc*D.

As we only want a description of A, we multiply by that letter, and so reduce the conclusion to ABCD + ABC*d*, but there is no elimination of the B nor of the D. We do not even get the full conclusion in the form *ab* + BC, although it is one of the advantages of Marquand’s machine that it does give the conclusion, not only in the form just cited, but also, simultaneously, as

> (*a* + B + *c* + *d*)(*a* + B + *c* + D)(*a* + B + C + *d*)(*a* + B + C + D)(*a* + *b* + C + D)(*a* + *b* + C + *d*)(A + *b* + C + D)(A + *b* + C + *d*).

## The sixteen circles in the author’s note {#circles}

Peirce added a long footnote on the face of Marquand’s machine. It reads as follows.

It would be equally true to say that the machine is based upon Mrs. Franklin’s system. The face of the machine always shows every possible combination; putting down the keys and pulling the cord only alters the appearance of some of them. For example, the following figure represents, diagrammatically, the face of such a machine with certain combinations modified:

{{< fig num="3" src="/imgs/translation/marquand-peirce/circles.svg" caption="The face in Peirce’s note. The nine shaded circles are the combinations that have been modified. (Redrawn)" alt="Sixteen circles in four rows and four columns, each with four letters; nine are shaded." />}}

This face may be interpreted in several different ways. First, as showing in the shaded portions—

> (A + B + C + D)(A + *b* + C + D)(A + *b* + C + *d*)(A + B + C + *d*),

which is the same as what is seen on the unshaded portions if we regard the small letters as affirmative and the capitals as negative, and interchange addition and multiplication, that is, as—

> *a*BCD + *ab*CD + ABC*d* + ABCD + A*b*CD + AB*cd* + AB*c*D.

Or, looking at the unshaded portion, we may regard it as the negative of the above, or—

> (A + *b* + *c* + *d*)(A + B + *c* + *d*)(*a* + *b* + *c* + D)(*a* + *b* + *c* + *d*),

or, what is the same thing, as—

> *abcd* + *a*B*cd* + *a*B*c*D + *abc*D + *ab*C*d* + *a*BC*d* + A*b*C*d* + A*bcd* + A*bc*D.

There are two other obvious interpretations. We see, then, that the machine always shows two states of the universe, one the negative of the other, and each in two conjugate forms of development. In one interpretation simultaneously impressed terms are multiplied and successively impressed combinations added, and in the other interpretation the reverse is the case.[^dual]

[^crank]: {{< t-note "crank" >}} Neither machine has a crank; both have keys. The mill is a figure of speech, though the working part of Babbage’s Analytical Engine really was called the “mill.”
[^plate]: Author’s note. *Phil. Trans.* for 1870.
[^mitchell]: {{< t-note "mitchell" >}} O. H. Mitchell, “On a New Algebra of Logic,” in the *[Studies in Logic](https://archive.org/details/studiesinlogic00peiruoft)* edited by Peirce (1883). Marquand and Christine Ladd (later Ladd-Franklin) also have papers in that book.
[^franklin]: {{< t-note "franklin" >}} Peirce’s note here is long, and is printed at the end of this chapter. Mrs. Franklin is [Christine Ladd-Franklin](https://en.wikipedia.org/wiki/Christine_Ladd-Franklin), logician and psychologist, who had also studied with Peirce.
[^add]: {{< t-note "add" >}} Here the face is read as the world that is still possible. Each pressing makes one statement; the letters pressed together are joined by “or,” and the statements by “and.” Marquand himself pressed the combinations to be denied. The two readings are two sides of one thing.
[^cord]: {{< t-note "cord" >}} In Marquand’s paper the 0 key makes the pointers fall. Peirce’s cord may belong to another machine; he does not explain.
[^misprint]: {{< t-note "misprint" >}} The original prints (A + BC), which does not agree with the (A + B)C just before it.
[^dual]: {{< t-note "dual" >}} These are what are now called [De Morgan’s laws](https://en.wikipedia.org/wiki/De_Morgan%27s_laws) and duality. The four expressions were checked term by term: the first and third have nine and seven factors, for the nine shaded and seven unshaded circles.
[^ambulando]: {{< t-note "ambulando" >}} “It is solved by walking.” Lewis Carroll’s [Achilles](/translations/carroll-achilles-1895/tortoise/) opens with the same tag when he overtakes the Tortoise.
