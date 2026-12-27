---
title: "Note F: Three Cards for 330"
description: "How many cards do cycles and backing save? From ten equations with ten unknowns to motions of the moon that human brains cannot reckon without error."
weight: 111
book_number: "11"
---

*This note belongs to the end of [Chapter 4](../variables/#number-cards), where the paper speaks of the number of cards.*

There is in existence a beautiful woven [portrait](/translations/babbage-passages-1864/analytical-engine/#jacquard-loom) of Jacquard, in the fabrication of which 24,000 cards were required.

## Repeating the cards {#repeating-cards}

The power of *repeating* the cards, alluded to by M. Menabrea in [Chapter 3](../operations/#two-equations), and more fully explained in [Note C](../note-c/), reduces to an immense extent the number of cards required. It is obvious that this mechanical improvement is especially applicable wherever *cycles* occur in the mathematical operations, and that, in preparing data for calculations by the engine, it is desirable to arrange the order and combination of the processes with a view to obtain them as much as possible *symmetrically* and in cycles, in order that the mechanical advantages of the *backing* system may be applied to the utmost. It is here interesting to observe the manner in which the value of an *analytical* resource is *met* and *enhanced* by an ingenious *mechanical* contrivance. We see in it an instance of one of those mutual *adjustments* between the purely mathematical and the mechanical departments, mentioned in Note A. as being a main and essential condition of success in the invention of a calculating engine. The nature of the resources afforded by such adjustments would be of two principal kinds. In some cases, a difficulty (perhaps in itself insurmountable) in the one department, would be overcome by facilities in the other; and sometimes (as in the present case) a strong point in the one, would be rendered still stronger and more available, by combination with a corresponding strong point in the other.

## Ten equations, nine variables to eliminate {#ten-equations}

As a mere example of the degree to which the combined systems of cycles and of backing can diminish the *number* of cards requisite, we shall choose a case which places it in strong evidence, and which has likewise the advantage of being a perfectly different *kind* of problem from those that are mentioned in any of the other Notes. Suppose it be required to eliminate nine variables from ten simple equations of the form:—

$$\begin{aligned} ax_0+bx_1+cx_2+dx_3+\cdots&=p &&(1.)\\ a'x_0+b'x_1+c'x_2+d'x_3+\cdots&=p' &&(2.)\\ &\ \,\vdots \end{aligned}$$

We should explain, before proceeding, that it is not our object to consider this problem with reference to the actual arrangement of the data on the Variables of the engine, but simply as an abstract question of the *nature* and *number* of the *operations* required to be performed during its complete solution.

The first step would be the elimination of the first unknown quantity \(x_0\) between the two first equations. This would be obtained by the form:—

$$(a'a-aa')x_0+(a'b-ab')x_1+(a'c-ac')x_2+(a'd-ad')x_3+\cdots=a'p-ap'$$

for which the operations 10(×, ×, −) would be needed. The second step would be the elimination of \(x_0\), between the second and third equations, for which the operations would be precisely the same. We should then have had altogether the following operations:—

$$10(\times,\times,-),\ 10(\times,\times,-)=20(\times,\times,-)$$

Continuing in the same manner, the total number of operations for the complete elimination of \(x_0\) between all the successive pairs of equations, would be:—

$$9\cdot10(\times,\times,-)=90(\times,\times,-)$$

We should then be left with nine simple equations of nine variables from which to eliminate the next variable \(x_1\); for which the total of the processes would be:—

$$8\cdot9(\times,\times,-)=72(\times,\times,-)$$

We should then be left with eight simple equations of eight variables from which to eliminate \(x_2\), for which the processes would be:—

$$7\cdot8(\times,\times,-)=56(\times,\times,-)$$

and so on. The total operations for the elimination of all the variables would thus be:—

$$9\cdot10+8\cdot9+7\cdot8+6\cdot7+5\cdot6+4\cdot5+3\cdot4+2\cdot3+1\cdot2=330$$

So that *three* Operation-cards would perform the office of 330 such cards.[^three-thirty]

If we take *n* simple equations containing \(n - 1\) variables,[^n-variables] *n* being a number unlimited in magnitude, the case becomes still more obvious, as the same three cards might then take the place of thousands or millions of cards.

## Without having been worked out {#not-worked-out}

We shall now draw further attention to the fact, already noticed, of its being by no means necessary that a formula proposed for solution should ever have been actually worked out, as a condition for enabling the engine to solve it. Provided we know the *series of operations* to be gone through, that is sufficient. In the foregoing instance this will be obvious enough on a slight consideration. And it is a circumstance which deserves particular notice, since herein may reside a latent value of such an engine almost incalculable in its possible ultimate results. We already know that there are functions whose numerical value it is of importance for the purposes both of abstract and of practical science to ascertain, but whose determination requires processes so lengthy and so complicated, that, although it is possible to arrive at them through great expenditure of time, labour and money, it is yet on these accounts practically almost unattainable; and we can conceive there being some results which it may be *absolutely impossible* in practice to attain with any accuracy, and whose precise determination it may prove highly important for some of the future wants of science in its manifold, complicated and rapidly-developing fields of inquiry, to arrive at.

Without, however, stepping into the region of conjecture, we will mention a particular problem which occurs to us at this moment as being an apt illustration of the use to which such an engine may be turned for determining that which human brains find it difficult or impossible to work out unerringly. In the solution of the famous problem of the [Three Bodies](https://en.wikipedia.org/wiki/Three-body_problem), there are, out of about 295 coefficients of [lunar perturbations](https://en.wikipedia.org/wiki/Lunar_theory) given by M. [Clausen](https://en.wikipedia.org/wiki/Thomas_Clausen_(mathematician)) (*[Astronomische Nachrichten](https://en.wikipedia.org/wiki/Astronomische_Nachrichten)*, No. 406) as the result of the calculations by [Bürg](https://en.wikipedia.org/wiki/Johann_Tobias_B%C3%BCrg), of two by [Damoiseau](https://en.wikipedia.org/wiki/Marie-Charles_Damoiseau), and of one by [Burckhardt](https://en.wikipedia.org/wiki/Johann_Karl_Burckhardt), fourteen coefficients that differ in the nature of their algebraic sign; and out of the remainder there are only 101 (or about one-third) that agree precisely both in signs and in amount. These discordances, which are generally small in individual magnitude, may arise either from an erroneous determination of the abstract coefficients in the development of the problem, or from discrepancies in the data deduced from observation, or from both causes combined. The former is the most ordinary source of error in astronomical computations, and this the engine would entirely obviate.

We might even invent laws for series or formulæ in an arbitrary manner, and set the engine to work upon them, and thus deduce numerical results which we might not otherwise have thought of obtaining. But this would hardly perhaps in any instance be productive of any great practical utility, or calculated to rank higher than as a kind of philosophical amusement.

A. A. L.

[^three-thirty]: {{< t-note "three-thirty" >}} 330 is the number of times the group “multiply, multiply, subtract” is repeated. Each group contains three operations, so with one Operation-card to each operation 990 cards would be needed. More exactly, then, three cards repeated 330 times do the work of 990.
[^n-variables]: {{< t-note "n-variables" >}} So in the original. In the example above, ten equations contain ten variables, of which nine are eliminated. What is meant must therefore be *n* equations containing *n* variables, of which *n* − 1 are eliminated.
