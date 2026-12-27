---
title: "9247 Times 8132, Step by Step"
description: "One sweep of the slides multiplies four figures at once. Carrying goes on while the machine adds, and division begins by looking up a reciprocal."
weight: 104
book_number: "4"
---

Now, to take a very simple example, suppose the machine is supplied with a formula-paper designed to cause it to evaluate \(x\) for given values of \(a\), \(b\), \(c\), and \(d\), in the equation \(ab + cd = x\), and suppose we wish to find the value of \(x\) in the particular case where \(a = 9247\), \(b = 8132\), \(c = 21893\), and \(d = 823\).

The four given numbers are first transferred to the machine by the key-board hereafter mentioned; and the formula-paper causes them to be inscribed in four shuttles. As the shuttles of the inner and outer co-axial shuttle-boxes are numbered consecutively, we may suppose the given values of \(a\) and \(c\) to be inscribed in the first and second shuttles respectively of the inner box, and of \(b\) and \(d\) in the first and second shuttles respectively of the outer box; but it is important to remember that it is a function of the formula-paper to select the shuttles to receive the Variables, as well as the shuttles to be operated on, so that (except under certain special circumstances, which arise only in more complicated formulæ) any given formula-paper always selects the same shuttles in the same sequence and manner, whatever be the values of the Variables. The magnitude of a Variable only effects[^effects] the type carried by its shuttle, and in no way influences the movements of the shuttle as a whole.

## The first digit {#first-digit}

The machine, guided by the formula-paper, now causes the shuttle-boxes to rotate until the first shuttles of both inner and outer boxes come opposite to a shuttle-race. The two shuttles are then drawn along the race to a position near the index; and certain slides are released, which move forward until stopped by striking the type carried by the outer shuttle. The slides in question will then have moved distances corresponding to the simple index numbers of the corresponding digits of the Variables \(b\). In the particular case under consideration, the first four slides will therefore move 3, 0, 7, and 1 units respectively, the remainder of the slides indicating zero by moving 50 units (see Table 1).

Another slide moves *in the opposite direction* until stopped by the first type of the inner shuttle, making a movement proportional to the simple index number of the first digit of the multiplier \(a\)—in this case 14.

As the index is attached to the last-mentioned slide, and partakes of its motion, the *relative* displacements of the index and each of the four slides are respectively 3 + 14, 0 + 14, 7 + 14, and 1 + 14 units (that is 17, 14, 21, and 15 units), so that pointers attached to the four slides, which normally point to zero on the index, will now point respectively to the 17th, 14th, 21st, and 15th divisions of the index. Consulting Table 3, we find that these divisions correspond to the partial products 72, 9, 27, and 18.

{{< fig num="3" src="/imgs/translation/ludgate/en/slides.svg" caption="The multiplier 9 moves the index back 14 divisions; the digits 8, 1, 3 and 2 of the multiplicand move the slides forward 3, 0, 7 and 1. The pointer adds the two lengths and stands at the product. (Drawn by the editor)" alt="Figure 3. Four slides move 3, 0, 7 and 1 divisions while the index moves 14 the other way. The pointers stand at 17, 14, 21 and 15, giving the products 72, 9, 27 and 18." class="ac-figure-detail" />}}

In the index the partial products are expressed mechanically by movable blades placed at the intervals shown in column 2 of the third table.[^column] Now, the duration of the first movement of any blade is as the unit figure of the partial product which it represents, so that the movements of the blades concerned in the present case will be as the numbers 2, 9, 7, and 8, which movements are conveyed by the pointers to the mill, causing it to register the number 2978.

A carriage near the index now moves one step to effect multiplication by 10, and then the blades partake of a second movement, this time transferring the tens’ figures of the partial products (*i.e.* 7, 0, 2, and 1) to the mill, which completes the addition of the units’ and tens’ figures thus—

\[
\begin{array}{rrrrr}
 & 2 & 9 & 7 & 8\\
7 & 0 & 2 & 1 & \\
\hline
7 & 3 & 1 & 8 & 8
\end{array}
\]

—the result being the product of the multiplicand \(b\) by the first digit of the multiplier \(a\).

## The remaining digits {#remaining-digits}

After this the index makes a rapid reciprocating movement, bringing its slide into contact with the second type of the inner shuttle (which represents the figure 2 in the quantity \(a\)), and the process just described is repeated for this and the subsequent figures of the multiplier \(a\) until the whole product \(ab\) is found.

The shuttles are afterwards replaced in the shuttle-boxes, the latter being then rotated until the second shuttles of both boxes are opposite to the shuttle-race. These shuttles are brought to the index, as in the former case, and the product of their Variables (21893 × 823) is obtained, which, being added to the previous product (that product having been purposely retained in the mill), gives the required value of \(x\).[^answer]

It may be mentioned that the position of the decimal point in a product is determined by special mechanism which is independent of both mill and index. Most of the movements mentioned above, as well as many others, are derived from a set of cams placed on a common shaft parallel to the driving-shaft; and all movements so derived are under the control of the formula-paper.

The ordinals in Table 1 are not mathematically important, but refer to special mechanism which cannot be described in this paper, and are included in the tables merely to render them complete.[^ordinal]

The sum of two products is obtained by retaining the first product in the mill until the second product is found—the mill will then indicate their sum. By reversing the direction of rotation of the mill before the second product is obtained, the difference of the products results. Consequently, by making the multiplier unity in each case, simple addition and subtraction may be performed.

## Carrying while adding {#carrying}

In designing a calculating machine it is a matter of peculiar difficulty and of great importance to provide for the expeditious carrying of tens. In most machines the carryings are performed in rapid succession; but Babbage invented an apparatus (of which I have been unable to ascertain the details) by means of which the machine could “foresee” the carryings and act on the foresight.[^foresee]

After several years’ work on the problem, I have devised a method in which the carrying is practically in complete mechanical independence of the adding process, so that the two movements proceed simultaneously. By my method the sum of \(m\) numbers of \(n\) figures would take \(9m + n\) units of time. In finding the product of two numbers of twenty figures each, forty additions are required (the units’ and tens’ figures of the partial products being added separately). Substituting the values 40 and 20 for \(m\) and \(n\), we get \(9 \times 40 + 20 = 380\), or 9½ time-units for each addition—the time-unit being the period required to move a figure-wheel through ⅒ revolution. With Variables of 20 figures each the quantity \(n\) has a constant value of 20, which is the number of units of time required by the machine to execute any carrying which has not been performed at the conclusion of an indefinite number of additions.

Now, if the carryings were performed in succession, the time required could not be less than \(9 + n\), or 29 units for each addition, and is, in practice, considerably greater.[^carry]

## Division by way of a reciprocal {#division}

In ordinary calculating machines division is accomplished by repeated subtractions of the divisor from the dividend. The divisor is subtracted from the figures of the dividend representing the higher powers of ten until the remainder is less than the divisor. The divisor is then moved one place to the right, and the subtraction proceeds as before. The number of subtractions performed in each case denotes the corresponding figure of the quotient. This is a very simple and convenient method for ordinary calculating machines; but it scarcely meets the requirements of an Analytical Machine. At the same time, it must be observed that Babbage used this method, but found it gave rise to many mechanical complications.[^babdiv]

My method of dividing is based on quite different principles, and to explain it I must assume that the machine can multiply, add, or subtract any of its Variables; or, in other words, that a formula-paper can be prepared which could direct the machine to evaluate any specified function (which does not contain the sign of division or its equivalent) for given values of its variables.

Suppose, then, we wish to find the value of \(\dfrac{p}{q}\) for particular values of \(p\) and \(q\) which have been communicated to the machine. Let the first three figures of \(q\) be represented by \(f\), and let \(A\) be the reciprocal of \(f\), where \(A\) is expressed as a decimal of 20 figures. Multiplying the numerator and denominator of the fraction by \(A\), we have \(\dfrac{Ap}{Aq}\), where \(Aq\) must give a number of the form 100 . . . because \(Aq = \dfrac{q}{f}\). On placing the decimal point after the unit, we have unity plus a small decimal. Represent this decimal by \(x\): then—

\[
\frac pq=\frac{Ap}{1+x}\quad\text{or}\quad Ap(1+x)^{-1}
\]

Expanding by the binomial theorem—

\[
\frac pq=Ap\,(1-x+x^2-x^3+x^4-x^5+\text{\&c.}),\tag{1}
\]

or

\[
\frac pq=Ap\,(1-x)(1+x^2)(1+x^4)(1+x^8),\ \text{\&c.}\tag{2}
\]

The series (1) converges rapidly, and by finding the sum as far as \(x^{10}\) we obtain the correct result to at least twenty figures; whilst the expression (2) gives the result correctly to at least thirty figures. The position of the decimal point in the quotient is determined independently of these formulæ.[^newton]

As the quantity \(A\) must be the reciprocal of one of the numbers 100 to 999, it has 900 possible values. The machine must, therefore, have the power of selecting the proper value for the quantity \(A\), and of applying that value in accordance with the formula. For this purpose the 900 values of \(A\) are stored in a cylinder—the individual figures being indicated by holes of from one to nine units deep in its periphery. When division is to be performed, this cylinder is rotated, by a simple device, until the number \(A\) (represented on the cylinder by a row of holes), which is the reciprocal of the first three figures of the divisor, comes opposite to a set of rods. These rods then transfer that number to the proper shuttle, whence it becomes an ordinary Variable, and is used in accordance with the formula.[^rom]

It is not necessary that every time the process of division is required the dividing formula should be worked out in detail in the formula-paper. To obviate the necessity of so doing the machine is provided with a special permanent *dividing cylinder*, on which this formula is represented in the proper notation of perforations. When the arrangement of perforations on the formula-paper indicates that division is to be performed, and the Variables which are to constitute divisor and dividend, the formula-paper then allows the dividing cylinder to usurp its functions until that cylinder has caused the machine to complete the division.[^sub]

[^effects]: {{< t-note "effects" >}} So printed, for “affects.” Below, “the Variables *b*” should be “the Variable *b*.”
[^column]: {{< t-note "column" >}} In Table 3 as printed, column 2 holds the products and column 1 the divisions of the index. The positions of the blades are therefore given by column 1.
[^answer]: {{< t-note "answer" >}} 9247 × 8132 = 75,196,604 and 21893 × 823 = 18,017,939, so *x* = 93,214,543. Ludgate does not print the result.
[^ordinal]: {{< t-note "ordinal" >}} The ordinals rank the ten digits by simple index number, from smallest to largest. This is probably connected with the rods that protrude from 1 to 10 units.
[^foresee]: {{< t-note "foresee" >}} In his autobiography Babbage tells [how the idea came to him in October 1834](https://www.gutenberg.org/cache/epub/57532/pg57532-images.html#p114).
[^carry]: Author’s note. For further notes on the problem of the carrying of tens, see C. Babbage: “Passages from the Life of a Philosopher,” p. 114, &c.
[^babdiv]: {{< t-note "babdiv" >}} Henry Babbage describes the engine’s method of division in his [lecture of 1888](https://www.fourmilab.ch/babbage/hpb.html).
[^newton]: {{< t-note "newton" >}} The leading error is *x*¹¹ in (1), and *x*¹⁶ in (2) when the product stops at 1 + *x*⁸. Since *x* is less than one hundredth, at least twenty and thirty figures are safe. Many electronic computers later [divided in the same way](https://en.wikipedia.org/wiki/Division_algorithm), looking up an approximate reciprocal and correcting it by multiplication.
[^rom]: {{< t-note "rom" >}} A cylinder that holds a fixed table and can only be read is, in today’s terms, a [read-only memory](https://en.wikipedia.org/wiki/Read-only_memory).
[^sub]: {{< t-note "sub" >}} The main program hands over control for a division and takes it back when the division is done: what would later be called a [subroutine](https://en.wikipedia.org/wiki/Subroutine).
