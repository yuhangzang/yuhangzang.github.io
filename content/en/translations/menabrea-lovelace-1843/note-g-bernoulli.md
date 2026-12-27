---
title: "Note G (2): the Numbers of Bernoulli"
description: "The large table often called the first computer program: twenty-five operations by which a machine that was never built would work out the numbers of Bernoulli."
weight: 113
book_number: "13"
---

*This chapter continues the [last one](../note-g-limits/) and is the second half of Note G.*

## Which formula to choose {#choosing-a-formula}

The simplest manner of computing [those numbers](https://en.wikipedia.org/wiki/Bernoulli_number) would be from the direct expansion of

$$\frac{x}{e^x-1}=\frac{1}{1+\dfrac{x}{2}+\dfrac{x^2}{2\cdot3}+\dfrac{x^3}{2\cdot3\cdot4}+\cdots} \tag{1.}$$

which is in fact a particular case of the development of

$$\frac{a+bx+cx^2+\cdots}{a'+b'x+c'x^2+\cdots}$$

mentioned in Note E. Or again, we might compute them from the well-known form

$$B_{2n-1}=2\cdot\frac{1\cdot2\cdot3\cdots2n}{(2\pi)^{2n}}\cdot\left\{1+\frac{1}{2^{2n}}+\frac{1}{3^{2n}}+\cdots\right\} \tag{2.}$$

or from the form

$$B_{2n-1}=\frac{\pm2n}{(2^{2n}-1)2^{2n-1}}\left\{\begin{aligned} &\tfrac12n^{2n-1}\\ &-(n-1)^{2n-1}\left\{1+\tfrac12\cdot\tfrac{2n}{1}\right\}\\ &+(n-2)^{2n-1}\left\{1+\tfrac{2n}{1}+\tfrac12\cdot\tfrac{2n(2n-1)}{1\cdot2}\right\}\\ &-(n-3)^{2n-1}\left\{1+\tfrac{2n}{1}+\tfrac{2n(2n-1)}{1\cdot2}\right.\\ &\qquad\left.{}+\tfrac12\cdot\tfrac{2n(2n-1)(2n-2)}{1\cdot2\cdot3}\right\}\\ &+\cdots \end{aligned}\right\} \tag{3.}$$

or from many others.[^formula-three] As however our object is not simplicity or facility of computation, but the illustration of the powers of the engine, we prefer selecting the formula below, marked (8.). This is derived in the following manner:—

If in the equation

$$\frac{x}{e^x-1}=1-\frac{x}{2}+B_1\frac{x^2}{2}+B_3\frac{x^4}{2\cdot3\cdot4}+B_5\frac{x^6}{2\cdot3\cdot4\cdot5\cdot6}+\cdots \tag{4.}$$

(in which \(B_{1}\), \(B_{3}\) …, &c. are the Numbers of Bernoulli), we expand the denominator of the first side in powers of *x*, and then divide both numerator and denominator by *x*, we shall derive

$$\begin{aligned} 1={}&\left(1-\frac{x}{2}+B_1\frac{x^2}{2}+B_3\frac{x^4}{2\cdot3\cdot4}+\cdots\right)\\ &\times\left(1+\frac{x}{2}+\frac{x^2}{2\cdot3}+\frac{x^3}{2\cdot3\cdot4}+\cdots\right) \end{aligned} \tag{5.}$$

> **Editor’s hint: the numbering is not today’s.** Lovelace’s \(B_1\), \(B_3\), \(B_5\), \(B_7\) are now usually written \(B_2\), \(B_4\), \(B_6\), \(B_8\). Their values are 1/6, −1/30, 1/42, −1/30. Her numbering begins with 1 and uses only odd indices.

If this latter multiplication be actually performed, we shall have a series of the general form

$$1+D_1x+D_2x^2+D_3x^3+\cdots \tag{6.}$$

in which we see, first, that all the coefficients of the powers of *x* are severally equal to zero; and secondly, that the general form for \(D_{2n}\) the coefficient of the \((2n+1)\)th *term* (that is of \(x^{2n}\), any *even* power of *x*), is the following:—

$$\left.\begin{aligned} &\frac{1}{2\cdot3\cdots(2n+1)}-\frac12\cdot\frac{1}{2\cdot3\cdots2n}+\frac{B_1}{2}\cdot\frac{1}{2\cdot3\cdots(2n-1)}+\\ &+\frac{B_3}{2\cdot3\cdot4}\cdot\frac{1}{2\cdot3\cdots(2n-3)}+\frac{B_5}{2\cdot3\cdot4\cdot5\cdot6}\cdot\frac{1}{2\cdot3\cdots(2n-5)}+\\ &+\cdots+\frac{B_{2n-1}}{2\cdot3\cdots2n}\cdot1=0 \end{aligned}\right\} \tag{7.}$$

Multiplying every term by (\(2 \cdot 3 \ldots 2 n\)) we have

$$\left.\begin{aligned} 0=&-\frac12\cdot\frac{2n-1}{2n+1}+B_1\left(\frac{2n}{2}\right)+B_3\left(\frac{2n\cdot(2n-1)\cdot(2n-2)}{2\cdot3\cdot4}\right)+\\ &+B_5\left(\frac{2n\cdot(2n-1)\cdots(2n-4)}{2\cdot3\cdot4\cdot5\cdot6}\right)+\cdots+B_{2n-1} \end{aligned}\right\} \tag{8.}$$

which it may be convenient to write under the general form:—

$$0=A_0+A_1B_1+A_3B_3+A_5B_5+\cdots+B_{2n-1} \tag{9.}$$

\(A_1\), \(A_3\), &c. being those functions of *n* which respectively belong to \(B_1\), \(B_3\), &c.

We might have derived a form nearly similar to (8.), from \(D_{2n-1}\) the coefficient of any *odd* power of *x* in (6.); but the general form is a little different for the coefficients of the *odd* powers, and not quite so convenient.

On examining (7.) and (8.), we perceive that, when these formulæ are isolated from (6.) whence they are derived, and considered in themselves separately and independently, *n* may be any whole number whatever; although when (7.) occurs *as one of the* \(D\)’s in (6.), it is obvious that *n* is then not arbitrary, but is always a certain function of the *distance of that* \(D\) *from the beginning*. If that distance be = *d*, then

$$\begin{aligned} 2n+1&=d,\ \text{and}\ n=\frac{d-1}{2}\ (\text{for any \textit{even} power of}\ x)\\ 2n&=d,\ \text{and}\ n=\frac{d}{2}\ (\text{for any \textit{odd} power of}\ x) \end{aligned}$$

It is with the *independent* formula (8.) that we have to do. Therefore it must be remembered that the conditions for the value of *n* are now modified, and that *n* is a perfectly *arbitrary* whole number. This circumstance, combined with the fact (which we may easily perceive) that whatever *n* is, every term of (8.) after the (\(n+1\))th is = 0, and that the (\(n+1\))th term itself is always \(=B_{2n-1} \cdot \frac{1}{1}=B_{2n-1}\) enables us to find the value (either numerical or algebraical) of any *n*th Number of Bernoulli \(B_{2n-1}\), *in terms of all the preceding ones*, if we but know the values of \(B_1\), \(B_3\) … \(B_{2n-3}\). We append to this Note a [Diagram and Table](#diagram), containing the details of the computation for \(B_7\), (\(B_1\), \(B_3\), \(B_5\) being supposed given).

On attentively considering (8.), we shall likewise perceive that we may derive from it the numerical value of every Number of Bernoulli in succession, from the very beginning, *ad infinitum*, by the following series of computations:—

1st Series.—Let \(n = 1\), and calculate (8.) for this value of *n*. The result is \(B_1\).

2nd Series.—Let \(n = 2\). Calculate (8.) for this value of *n* substituting the value of \(B_1\), just obtained. The result is \(B_3\).

3rd Series.—Let \(n = 3\). Calculate (8.) for this value of *n*, substituting the values of \(B_1\), \(B_3\) before obtained. The result is \(B_5\). And so on, to any extent.

## Six data {#six-data}

The [diagram](#fig-11) represents the columns of the engine when just prepared for computing \(B_{2n-1}\), (in the case of \(n = 4\)); while the table beneath them presents a complete simultaneous view of all the successive changes which these columns then severally pass through in order to perform the computation. (The reader is referred to [Note D](../note-d/) for explanations respecting the nature and notation of such tables.)

Six numerical *data* are in this case necessary for making the requisite combinations. These data are 1, 2, *n* (= 4), \(B_1\), \(B_3\), \(B_5\). Were *n* = 5, the additional datum \(B_7\) would be needed. Were *n* = 6, the datum \(B_9\) would be needed; and so on. Thus the actual number of data needed will always be \(n + 2\), for \(n = n\); and out of these \(n + 2\) data, \((\overline{n+2}-3)\) of them are successive Numbers of Bernoulli. The reason why the Bernoulli Numbers used as data, are nevertheless placed on *Result*-columns in the diagram, is because they may properly be supposed to have been previously computed in succession by the *engine* itself; under which circumstances each \(B\) will appear as a *result*, previous to being used as a *datum* for computing the succeeding \(B\). Here then is an instance (of the kind alluded to in Note D.) of the same Variables filling more than one office in turn. It is true that if we consider our computation of \(B_7\) as a perfectly *isolated* calculation, we may conclude \(B_1\), \(B_3\), \(B_5\), to have been arbitrarily placed on the columns; and it would then perhaps be more consistent to put them on \(\mathrm{V}_4\), \(\mathrm{V}_5\), \(\mathrm{V}_6\) as data and not results. But we are not taking this view. On the contrary, we suppose the engine to be *in the course* of computing the Numbers to an indefinite extent, from the very beginning; and that we merely single out, by way of example, *one amongst* the successive but distinct series of computations it is thus performing. Where the \(B\)’s are fractional, it must be understood that they are computed and appear in the notation of *decimal* fractions. Indeed this is a circumstance that should be noticed with reference to all calculations. In any of the examples already given in the translation and in the Notes, some of the *data*, or of the temporary or permanent results, might be fractional, quite as probably as whole numbers. But the arrangements are so made, that the nature of the processes would be the same as for whole numbers.

In the above table and diagram we are not considering the *signs* of any of the \(B\)’s, merely their numerical magnitude.[^signs-of-b] The engine would bring out the sign for each of them correctly of course, but we cannot enter on *every* additional detail of this kind, as we might wish to do. The circles for the signs are therefore intentionally left blank in the diagram.

## Twenty-five operations {#twenty-five-operations}

Operation-cards 1, 2, 3, 4, 5, 6 prepare \(-\dfrac{1}{2} \cdot \dfrac{2n - 1}{2n + 1}\). Thus, Card 1 multiplies *two* into *n*, and the three *Receiving* Variable-cards belonging respectively to \(\mathrm{V}_4\), \(\mathrm{V}_5\), \(\mathrm{V}_6\), allow the result \(2n\) to be placed on each of these latter columns (this being a case in which a triple receipt of the result is needed for subsequent purposes); we see that the upper indices of the two Variables used, during Operation 1, remain unaltered.

We shall not go through the details of every operation singly, since the table and diagram sufficiently indicate them; we shall merely notice some few peculiar cases.

By Operation 6, a *positive* quantity is turned into a *negative* quantity, by simply subtracting the quantity from a column which has only zero upon it. (The sign at the top of \(\mathrm{V}_{13}\) would become − during this process.)[^v-eight]

Operation 7 will be unintelligible, unless it be remembered that if we were calculating for \(n = 1\) instead of \(n = 4\), Operation 6 would have completed the computation of \(B_1\) itself; in which case the engine, instead of continuing its processes, would have to put \(B_1\) on \(\mathrm{V}_{21}\); and then either to stop altogether, or to begin Operations 1, 2 … 7 all over again for the value of *n* (= 2), in order to enter on the computation of \(B_3\); (having however taken care, previous to this recommencement, to make the number on \(\mathrm{V}_3\), equal to *two*, by the addition of unity to the former \(n = 1\) on that column). Now Operation 7 must either bring out a result equal to zero (if \(n = 1\)); or a result *greater* than *zero*, as in the present case; and the engine follows the one or the other of the two courses just explained, contingently on the one or the other result of Operation 7. In order fully to perceive the necessity of this *experimental* operation, it is important to keep in mind what was pointed out, that we are not treating a perfectly isolated and independent computation, but one out of a series of antecedent and prospective computations.

Cards 8, 9, 10 produce \(-\dfrac{1}{2} \cdot \dfrac{2n - 1}{2n + 1} + B_1 \dfrac{2n}{2}\).[^cards-eight] In Operation 9 we see an example of an upper index which again becomes a value after having passed from preceding values to zero. \(\mathrm{V}_{11}\) has successively been \({}^0\mathrm{V}_{11}\), \({}^1\mathrm{V}_{11}\), \({}^2\mathrm{V}_{11}\), \({}^0\mathrm{V}_{11}\), \({}^3\mathrm{V}_{11}\); and, from the nature of the office which \(\mathrm{V}_{11}\) performs in the calculation, its index will continue to go through further changes of the same description, which, if examined, will be found to be regular and periodic.

Card 12 has to perform the same office as Card 7 did in the preceding section; since, if *n* had been = 2, the 11th operation would have completed the computation of \(B_3\).

Cards 13 to 20 make \(A_3\). Since \(A_{2n-1}\) always consists of \(2n - 1\) factors, \(A_3\) has three factors; and it will be seen that Cards 13, 14, 15, 16 make the second of these factors, and then multiply it with the first; and that 17, 18, 19, 20 make the third factor, and then multiply this with the product of the two former factors.

Card 23 has the office of Cards 12[^card-twelve] and 7 to perform, since if *n* were = 3, the 21st and 22nd operations would complete the computation of \(B_5\). As our case is \(B_7\), the computation will continue one more stage; and we must now direct attention to the fact, that in order to compute \(A_5\)[^a-five] it is merely necessary precisely to repeat the group of Operations 13 to 20; and then, in order to complete the computation of \(B_7\), to repeat Operations 21, 22.

It will be perceived that every unit added to *n* in \(B_{2n-1}\), entails an additional repetition of operations (13…23) for the computation of \(B_{2n-1}\). Not only are all the *operations* precisely the same however for every such repetition, but they require to be respectively supplied with numbers from the very *same pairs of columns*; with only the one exception of Operation 21, which will of course need \(B_5\) (from \(\mathrm{V}_{23}\)) instead of \(B_3\) (from \(\mathrm{V}_{22}\)). This identity in the *columns* which supply the requisite numbers, must not be confounded with identity in the *values* these columns have upon them and give out to the mill. Most of those values undergo alterations during a performance of the operations (13…23), and consequently the columns present a new set of values for the *next* performance of (13…23) to work on.

At the termination of the *repetition* of operations (13…23) in computing \(B_7\), the alterations in the values on the Variables are as follows:

| Variable | After the repetition | Instead of |
|:-:|:--|:--|
| \(\mathrm{V}_6\) | 2*n* − 4 | 2*n* − 2 |
| \(\mathrm{V}_7\) | 6 | 4 |
| \(\mathrm{V}_{10}\) | 0 | 1 |
| \(\mathrm{V}_{13}\) | \(A_0+A_1B_1+A_3B_3+A_5B_5\) | \(A_0+A_1B_1+A_3B_3\) |

In this state the only remaining processes are first: to transfer the value which is on \(\mathrm{V}_{13}\) to \(\mathrm{V}_{24}\); and secondly to reduce \(\mathrm{V}_6\), \(\mathrm{V}_7\), \(\mathrm{V}_{13}\) to zero, and to add[^add-one] *one* to \(\mathrm{V}_3\), in order that the engine may be ready to commence computing \(B_9\). Operations 24 and 25 accomplish these purposes. It may be thought anomalous that Operation 25 is represented as leaving the upper index of \(\mathrm{V}_3\) still = unity. But it must be remembered that these indices always begin anew for a separate calculation, and that Operation 25 places upon \(\mathrm{V}_3\) the *first* value *for the new calculation*.

It should be remarked, that when the group (13…23) is *repeated*, changes occur in some of the *upper* indices during the course of the repetition: for example, \({}^3\mathrm{V}_6\) would become \({}^4\mathrm{V}_6\), and \({}^5\mathrm{V}_6\).

## How many cards {#how-many-cards}

We thus see that when \(n = 1\), nine Operation-cards are used; that when \(n = 2\), fourteen Operation-cards are used; and that when \(n > 2\), twenty-five Operation-cards are used; but that no more are needed, however great *n* may be; and not only this, but that these same twenty-five cards suffice for the successive computation of all the Numbers from \(B_1\) to \(B_{2n - 1}\) inclusive. With respect to the number of *Variable*-cards, it will be remembered, from the explanations in previous Notes, that an average of three such cards to each *operation* (not however to each Operation-*card*) is the estimate. According to this the computation of \(B_1\) will require twenty-seven Variable-cards; \(B_3\) forty-two such cards; \(B_5\) seventy-five; and for every succeeding \(B\) after \(B_5\), there would be thirty-three additional Variable-cards (since each repetition of the group (13…23) adds eleven to the number of operations required for computing the previous \(B\)). But we must now explain, that whenever there is a *cycle of operations*, and if these merely require to be supplied with numbers from the *same pairs of columns* and likewise each operation to place its *result* on the *same* column for every repetition of the whole group, the process then admits of a *cycle of Variable-cards* for effecting its purposes. There is obviously much more symmetry and simplicity in the arrangements, when cases do admit of repeating the Variable as well as the Operation-cards. Our present example is of this nature. The only exception to a *perfect identity* in *all* the processes and columns used, for every repetition of Operations (13…23) is, that Operation 21 always requires one of its factors from a new column, and Operation 24 always puts its result on a new column. But as these variations follow the same law at each repetition, (Operation 21 always requiring its factor from a column one in advance of that which it used the previous time, and Operation 24 always putting its result on the column *one* in advance of that which received the previous result), they are easily provided for in arranging the recurring group (or cycle) of Variable-cards.

We may here remark that the average estimate of three Variable-cards coming into use to each operation, is not to be taken as an absolutely and literally correct amount for all cases and circumstances. Many special circumstances, either in the nature of a problem, or in the arrangements of the engine under certain contingencies, influence and modify this average to a greater or less extent. But it is a very safe and correct *general* rule to go upon. In the preceding case it will give us seventy-five Variable-cards as the total number which will be necessary for computing any \(B\) after \(B_3\). This is very nearly the precise amount really used, but we cannot here enter into the minutiæ of the few particular circumstances which occur in this example (as indeed at some one stage or other of probably most computations) to modify slightly this number.

It will be obvious that the very *same* seventy-five Variable-cards may be repeated for the computation of every succeeding Number, just on the same principle as admits of the repetition of the thirty-three Variable-cards of Operations (13…23) in the computation of any *one* Number. Thus there will be a *cycle of a cycle* of Variable-cards.

## The whole program written as cycles {#program-as-cycles}

If we now apply the notation for cycles, as explained in Note E, we may express the operations for computing the Numbers of Bernoulli in the following manner:—

| Operations | gives |
|:--|:--|
| (1…7), (24, 25) | \(B_1\) = 1st number (*n* being = 1) |
| (1…7), (8…12), (24, 25) | \(B_3\) = 2nd number (*n* being = 2) |
| (1…7), (8…12), (13…23), (24, 25) | \(B_5\) = 3rd number (*n* being = 3) |
| (1…7), (8…12), 2(13…23), (24, 25) | \(B_7\) = 4th number (*n* being = 4) |
| … | … |
| (1…7), (8…12), \(\Sigma(+1)^{n-2}\)(13…23), (24, 25) | \(B_{2n-1}\) = *n*th number (*n* being = *n*) |

Again,

$$(1\dots7), (24,25), \underset{\text{limits }1\text{ to }n}{\Sigma(+1)^n}\Big\{(1\dots7), (8\dots12), \underset{\text{limits }0\text{ to }(n+2)}{\Sigma(n+2)}(13\dots23), (24,25)\Big\}$$

represents the total operations for computing every number in succession, from \(B_1\) to \(B_{2n-1}\) inclusive.[^limits]

In this formula we see a *varying cycle* of the *first* order, and an ordinary cycle of the *second* order. The latter cycle in this case includes in it the varying cycle.

## What each column does {#offices}

On inspecting the ten Working-Variables of the diagram, it will be perceived, that although the *value* on any one of them (excepting \(\mathrm{V}_4\) and \(\mathrm{V}_5\)) goes through a series of changes, the *office* which each performs is in this calculation *fixed* and *invariable*. Thus \(\mathrm{V}_6\) always prepares the *numerators* of the factors of any \(A\); \(\mathrm{V}_7\) the *denominators*. \(\mathrm{V}_8\) always receives the \((2n-2)\)th factor of \(A_{2n-1}\), and \(\mathrm{V}_9\) the \((2n-1)\)th.[^factor] \(\mathrm{V}_{10}\) always decides which of two courses the succeeding processes are to follow, by feeling for the value of *n* through means of a subtraction; and so on; but we shall not enumerate further. It is desirable in all calculations, so to arrange the processes, that the *offices* performed by the Variables may be as uniform and fixed as possible.

Supposing that it was desired not only to tabulate \(B_1\), \(B_3\), &c., but \(A_0\), \(A_1\), &c.; we have only then to appoint another series of Variables, \(\mathrm{V}_{41}\), \(\mathrm{V}_{42}\), &c., for receiving these latter results as they are successively produced upon \(\mathrm{V}_{11}\). Or again, we may, instead of this, or in addition to this second series of results, wish to tabulate the value of each successive *total* term of the series (8.), viz. \(A_0\), \(A_1B_1\), \(A_3B_3\), &c. We have then merely to multiply each \(B\) with each corresponding \(A\), as produced; and to place these successive products on Result-columns appointed for the purpose.

The formula (8.) is interesting in another point of view. It is one particular case of the general Integral of the following Equation of Mixed Differences:—

$$\frac{d^2}{dx^2}\left(z_{n+1}x^{2n+2}\right)=(2n+1)(2n+2)z_nx^{2n}$$

for certain special suppositions respecting *z*, *x* and *n*.[^mixed]

The *general* integral itself is of the form

$$z_n=f(n)\cdot x+f_1(n)+f_2(n)\cdot x^{-1}+f_3(n)\cdot x^{-3}+\cdots$$

and it is worthy of remark, that the engine might (in a manner more or less similar to the preceding) calculate the value of this formula upon most *other* hypotheses for the functions in the integral, with as much, or (in many cases) with more, ease than it can formula (8.).

A. A. L.[^all]

## Diagram and table: the engine computes the Numbers of Bernoulli {#diagram}

In the original the diagram and table are on a folding sheet, with the table of operations on the left and the changes of the seventeen Variable-columns on the right. Here they are given separately.

{{< tbl num="5" caption="Twenty-five operations for computing the Numbers of Bernoulli (n = 4, to find B₇)" >}}
| Number of<br>operation | Nature of<br>operation | Variables<br>acted upon | Variables<br>receiving results | Indication of change in the<br>value on any Variable | Statement of results |
|:-:|:-:|:-:|:-:|:-:|:--|
| 1 | × | \({}^1\mathrm{V}_2\times{{}^1\mathrm{V}_3}\) | \({}^1\mathrm{V}_4,\,{{}^1\mathrm{V}_5},\,{{}^1\mathrm{V}_6}\) | \(\begin{Bmatrix}^1\mathrm{V}_2={{}^1\mathrm{V}_2}\\ {}^1\mathrm{V}_3={{}^1\mathrm{V}_3}\end{Bmatrix}\) | \(=2n\) |
| 2 | − | \({}^1\mathrm{V}_4-{{}^1\mathrm{V}_1}\) | \({}^2\mathrm{V}_4\) | \(\begin{Bmatrix}^1\mathrm{V}_4={{}^2\mathrm{V}_4}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=2n-1\) |
| 3 | + | \({}^1\mathrm{V}_5+{{}^1\mathrm{V}_1}\) | \({}^2\mathrm{V}_5\) | \(\begin{Bmatrix}^1\mathrm{V}_5={{}^2\mathrm{V}_5}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=2n+1\) |
| 4 | ÷ | \({}^2\mathrm{V}_5\div{{}^2\mathrm{V}_4}\) (see below) | \({}^1\mathrm{V}_{11}\) | \(\begin{Bmatrix}^2\mathrm{V}_5={{}^0\mathrm{V}_5}\\ {}^2\mathrm{V}_4={{}^0\mathrm{V}_4}\end{Bmatrix}\) | \(=\dfrac{2n-1}{2n+1}\) |
| 5 | ÷ | \({}^1\mathrm{V}_{11}\div{{}^1\mathrm{V}_2}\) | \({}^2\mathrm{V}_{11}\) | \(\begin{Bmatrix}^1\mathrm{V}_{11}={{}^2\mathrm{V}_{11}}\\ {}^1\mathrm{V}_2={{}^1\mathrm{V}_2}\end{Bmatrix}\) | \(=\dfrac12\cdot\dfrac{2n-1}{2n+1}\) |
| 6 | − | \({}^0\mathrm{V}_{13}-{{}^2\mathrm{V}_{11}}\) | \({}^1\mathrm{V}_{13}\) | \(\begin{Bmatrix}^2\mathrm{V}_{11}={{}^0\mathrm{V}_{11}}\\ {}^0\mathrm{V}_{13}={{}^1\mathrm{V}_{13}}\end{Bmatrix}\) | \(=-\dfrac12\cdot\dfrac{2n-1}{2n+1}=A_0\) |
| 7 | − | \({}^1\mathrm{V}_3-{{}^1\mathrm{V}_1}\) | \({}^1\mathrm{V}_{10}\) | \(\begin{Bmatrix}^1\mathrm{V}_3={{}^1\mathrm{V}_3}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=n-1\ (=3)\) |
| 8 | + | \({}^1\mathrm{V}_2+{{}^0\mathrm{V}_7}\) | \({}^1\mathrm{V}_7\) | \(\begin{Bmatrix}^1\mathrm{V}_2={{}^1\mathrm{V}_2}\\ {}^0\mathrm{V}_7={{}^1\mathrm{V}_7}\end{Bmatrix}\) | \(=2+0=2\) |
| 9 | ÷ | \({}^1\mathrm{V}_6\div{{}^1\mathrm{V}_7}\) | \({}^3\mathrm{V}_{11}\) | \(\begin{Bmatrix}^1\mathrm{V}_6={{}^1\mathrm{V}_6}\\ {}^0\mathrm{V}_{11}={{}^3\mathrm{V}_{11}}\end{Bmatrix}\) | \(=\dfrac{2n}{2}=A_1\) |
| 10 | × | \({}^1\mathrm{V}_{21}\times{{}^3\mathrm{V}_{11}}\) | \({}^1\mathrm{V}_{12}\) | \(\begin{Bmatrix}^1\mathrm{V}_{21}={{}^1\mathrm{V}_{21}}\\ {}^3\mathrm{V}_{11}={{}^3\mathrm{V}_{11}}\end{Bmatrix}\) | \(=B_1\cdot\dfrac{2n}{2}=B_1A_1\) |
| 11 | + | \({}^1\mathrm{V}_{12}+{{}^1\mathrm{V}_{13}}\) | \({}^2\mathrm{V}_{13}\) | \(\begin{Bmatrix}^1\mathrm{V}_{12}={{}^0\mathrm{V}_{12}}\\ {}^1\mathrm{V}_{13}={{}^2\mathrm{V}_{13}}\end{Bmatrix}\) | \(=-\dfrac12\cdot\dfrac{2n-1}{2n+1}+B_1\cdot\dfrac{2n}{2}\) |
| 12 | − | \({}^1\mathrm{V}_{10}-{{}^1\mathrm{V}_1}\) | \({}^2\mathrm{V}_{10}\) | \(\begin{Bmatrix}^1\mathrm{V}_{10}={{}^2\mathrm{V}_{10}}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=n-2\ (=2)\) |
| 13 | − | \({}^1\mathrm{V}_6-{{}^1\mathrm{V}_1}\) | \({}^2\mathrm{V}_6\) | \(\begin{Bmatrix}^1\mathrm{V}_6={{}^2\mathrm{V}_6}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=2n-1\) |
| 14 | + | \({}^1\mathrm{V}_1+{{}^1\mathrm{V}_7}\) | \({}^2\mathrm{V}_7\) | \(\begin{Bmatrix}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\\ {}^1\mathrm{V}_7={{}^2\mathrm{V}_7}\end{Bmatrix}\) | \(=2+1=3\) |
| 15 | ÷ | \({}^2\mathrm{V}_6\div{{}^2\mathrm{V}_7}\) | \({}^1\mathrm{V}_8\) | \(\begin{Bmatrix}^2\mathrm{V}_6={{}^2\mathrm{V}_6}\\ {}^2\mathrm{V}_7={{}^2\mathrm{V}_7}\end{Bmatrix}\) | \(=\dfrac{2n-1}{3}\) |
| 16 | × | \({}^1\mathrm{V}_8\times{{}^3\mathrm{V}_{11}}\) | \({}^4\mathrm{V}_{11}\) | \(\begin{Bmatrix}^1\mathrm{V}_8={{}^0\mathrm{V}_8}\\ {}^3\mathrm{V}_{11}={{}^4\mathrm{V}_{11}}\end{Bmatrix}\) | \(=\dfrac{2n}{2}\cdot\dfrac{2n-1}{3}\) |
| 17 | − | \({}^2\mathrm{V}_6-{{}^1\mathrm{V}_1}\) | \({}^3\mathrm{V}_6\) | \(\begin{Bmatrix}^2\mathrm{V}_6={{}^3\mathrm{V}_6}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=2n-2\) |
| 18 | + | \({}^1\mathrm{V}_1+{{}^2\mathrm{V}_7}\) | \({}^3\mathrm{V}_7\) | \(\begin{Bmatrix}^2\mathrm{V}_7={{}^3\mathrm{V}_7}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=3+1=4\) |
| 19 | ÷ | \({}^3\mathrm{V}_6\div{{}^3\mathrm{V}_7}\) | \({}^1\mathrm{V}_9\) | \(\begin{Bmatrix}^3\mathrm{V}_6={{}^3\mathrm{V}_6}\\ {}^3\mathrm{V}_7={{}^3\mathrm{V}_7}\end{Bmatrix}\) | \(=\dfrac{2n-2}{4}\) |
| 20 | × | \({}^1\mathrm{V}_9\times{{}^4\mathrm{V}_{11}}\) | \({}^5\mathrm{V}_{11}\) | \(\begin{Bmatrix}^1\mathrm{V}_9={{}^0\mathrm{V}_9}\\ {}^4\mathrm{V}_{11}={{}^5\mathrm{V}_{11}}\end{Bmatrix}\) | \(=\dfrac{2n}{2}\cdot\dfrac{2n-1}{3}\cdot\dfrac{2n-2}{4}=A_3\) |
| 21 | × | \({}^1\mathrm{V}_{22}\times{{}^5\mathrm{V}_{11}}\) | \({}^2\mathrm{V}_{12}\) | \(\begin{Bmatrix}^1\mathrm{V}_{22}={{}^1\mathrm{V}_{22}}\\ {}^0\mathrm{V}_{12}={{}^2\mathrm{V}_{12}}\end{Bmatrix}\) | \(=B_3\cdot\dfrac{2n}{2}\cdot\dfrac{2n-1}{3}\cdot\dfrac{2n-2}{4}=B_3A_3\) |
| 22 | + | \({}^2\mathrm{V}_{12}+{{}^2\mathrm{V}_{13}}\) | \({}^3\mathrm{V}_{13}\) | \(\begin{Bmatrix}^2\mathrm{V}_{12}={{}^0\mathrm{V}_{12}}\\ {}^2\mathrm{V}_{13}={{}^3\mathrm{V}_{13}}\end{Bmatrix}\) | \(=A_0+B_1A_1+B_3A_3\) |
| 23 | − | \({}^2\mathrm{V}_{10}-{{}^1\mathrm{V}_1}\) | \({}^3\mathrm{V}_{10}\) | \(\begin{Bmatrix}^2\mathrm{V}_{10}={{}^3\mathrm{V}_{10}}\\ {}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\end{Bmatrix}\) | \(=n-3\ (=1)\) |
| | | | | **Here follows a repetition of Operations 13 to 23** | |
| 24 | + | \({}^4\mathrm{V}_{13}+{{}^0\mathrm{V}_{24}}\) | \({}^1\mathrm{V}_{24}\) | \(\begin{Bmatrix}^4\mathrm{V}_{13}={{}^0\mathrm{V}_{13}}\\ {}^0\mathrm{V}_{24}={{}^1\mathrm{V}_{24}}\end{Bmatrix}\) | \(=B_7\)(see below) |
| 25 | + | \({}^1\mathrm{V}_1+{{}^1\mathrm{V}_3}\) | \({}^1\mathrm{V}_3\) | \(\begin{Bmatrix}^1\mathrm{V}_1={{}^1\mathrm{V}_1}\\ {}^1\mathrm{V}_3={{}^1\mathrm{V}_3}\\ {}^5\mathrm{V}_6={{}^0\mathrm{V}_6}\\ {}^5\mathrm{V}_7={{}^0\mathrm{V}_7}\end{Bmatrix}\) | \(=n+1=4+1=5\)<br>\(\mathrm{V}_6\) and \(\mathrm{V}_7\) are each brought to zero by a Variable-card |
{{< /tbl >}}

In three places the table, carried out as it stands, does not give the right result. In Operation 4 the division is the wrong way round;[^op-four] Operation 21 should not bring \(\mathrm{V}_{11}\) to zero;[^op-twentyone] and in Operation 24 the change of sign is not written.[^op-twentyfour]

{{< fig num="11" src="/imgs/translation/analytical-engine/en/fig-note-g.svg" caption="How the Variable-columns change in the course of the twenty-five operations. (Reset after the folding sheet of the original; the circles are for the signs and are left blank as in the original.) The figure is wide and can be moved sideways." alt="A large table of seventeen Variable-columns and twenty-five operations: V1 to V3 are for data, V4 to V13 for working, V21 to V24 for results." class="ac-wide" />}}

## Running the program {#run-the-program}

*This section has been added by the editor.*

The animation below is produced by a program written by the editor. It carries out the table above step by step, calculating exactly with fractions, for the example of the text, *n* = 4. To obtain the right result three things have been changed: Operation 4 takes \(\mathrm{V}_4\div\mathrm{V}_5\), the value on \(\mathrm{V}_{11}\) is kept after Operation 21, and Operation 24 takes the number with the opposite sign.

{{< fig num="12" src="/imgs/translation/analytical-engine/en/fig-run.svg" caption="The calculation for n = 4, step by step. The present step is shown at the upper left, and the columns in use are lit. (Added by the editor; the values are calculated by the program)" alt="The fractions on seventeen Variable-columns change from step to step, and at the end minus one thirtieth appears on V24." />}}

If the machine is started at *n* = 1 and puts each number, as soon as it is found, on the next result-column, the numbers it gives are 1/6, −1/30, 1/42, −1/30, 5/66, −691/2730, which are exactly today’s \(B_2\), \(B_4\), \(B_6\), \(B_8\), \(B_{10}\), \(B_{12}\). If Operation 4 divides as the original table has it, the first number becomes 3/2 and all the later ones are wrong too.

[^formula-three]: {{< t-note "formula-three" >}} In the original the exponent of 2 in the denominator of (3.) is printed *n* − 1. The first three numbers it gives are then 1/3, 2/15 and 4/21, which are not the numbers of Bernoulli. It should be 2*n* − 1, and is corrected here. The sign + or − is chosen according to the *B* that is sought.
[^signs-of-b]: {{< t-note "signs-of-b" >}} By equation (8.) above each *B* has a sign of its own, and the operations of the table give the right result only if the *B*’s are used with their signs.
[^v-eight]: {{< t-note "v-eight" >}} The original has \(\mathrm{V}_8\). The result of Operation 6 is placed on \(\mathrm{V}_{13}\), and this is corrected here.
[^cards-eight]: {{< t-note "cards-eight" >}} This expression is reached only in Operation 11. Cards 8, 9 and 10 go no further than \(B_1\dfrac{2n}{2}\).
[^card-twelve]: {{< t-note "card-twelve" >}} The original has Card 11. It is Operations 7, 12 and 23 that try the value of *n*, while Operation 11 is an addition. This is corrected here.
[^a-five]: {{< t-note "a-five" >}} The original has \(A_7\). In computing \(B_7\) the last coefficient needed is \(A_5\), and this is corrected here.
[^add-one]: Author’s note. It is interesting to observe, that so complicated a case as this calculation of the Bernoullian Numbers, nevertheless, presents a remarkable simplicity in one respect; viz., that during the processes for the computation of *millions* of these Numbers, no other arbitrary modification would be requisite in the arrangements, excepting the above simple and uniform provision for causing one of the data periodically to receive the finite increment unity.
[^limits]: {{< t-note "limits" >}} The formula stands as in the original, but its limits are wrong. According to the lines above it, (13…23) is repeated *n* − 2 times in finding the *n*th number, so both (*n* + 2) should be (*n* − 2). And as \(B_1\) has already been listed separately at the beginning, the outer cycle need be repeated only *n* − 1 times.
[^factor]: {{< t-note "factor" >}} The original has the (2*n* − 3)th factor. \(A_{2n-1}\) has 2*n* − 1 factors, and each repetition forms two of them, first one on \(\mathrm{V}_8\) and then one on \(\mathrm{V}_9\). For \(A_3\), for example, these are the second and the third. It should therefore be the (2*n* − 2)th, and this is corrected here.
[^mixed]: {{< t-note "mixed" >}} An “equation of mixed differences” is one that contains both differentials and differences. The original has \(z^n\) on the right instead of \(z_n\), no doubt a misprint.
[^all]: {{< t-note "all" >}} Misprinted A. L. L. here in the original.
[^op-four]: {{< t-note "op-four" >}} The table is given as in the original. The result on the right, \(\dfrac{2n-1}{2n+1}\), requires \(\mathrm{V}_4\) to be divided by \(\mathrm{V}_5\), and here it is the other way round. This is the best-known mistake in [Note G](https://en.wikipedia.org/wiki/Note_G), and some have called it the first program bug in history.
[^op-twentyone]: {{< t-note "op-twentyone" >}} In the original, and in Figure 11, \(\mathrm{V}_{11}\) is 0 after Operation 21. But when Operations 13 to 20 are repeated, \(A_3\) has to be multiplied by two further factors to give \(A_5\), and so the \(A_3\) on \(\mathrm{V}_{11}\) must be kept. If it is brought to zero, the result for *n* = 4 is not −1/30. \(\mathrm{V}_{11}\) should be brought to zero only when one number is finished and the calculation begins again.
[^op-twentyfour]: {{< t-note "op-twentyfour" >}} By (9.), \(B_7=-(A_0+A_1B_1+A_3B_3+A_5B_5)\), so the number on \(\mathrm{V}_{13}\) should change its sign before it is placed on \(\mathrm{V}_{24}\). The table does not show this step; the text has said that the signs of the *B*’s are not considered here.
