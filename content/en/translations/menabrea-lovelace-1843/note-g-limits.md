---
title: "Note G (1): What the Engine Cannot Do"
description: "“The Analytical Engine has no pretensions whatever to originate any thing.” More than a hundred years later the sentence drew a reply from Turing."
weight: 112
book_number: "12"
---

*This note belongs to [Chapter 5](../principles/#two-principles), where the paper says that the machine does not reflect but may be considered as executing the conceptions of intelligence. In the original Note G is one continuous text. Here it is divided into two chapters.*

## It originates nothing {#no-pretensions}

It is desirable to guard against the possibility of exaggerated ideas that might arise as to the powers of the Analytical Engine. In considering any new subject, there is frequently a tendency, first, to *overrate* what we find to be already interesting or remarkable; and, secondly, by a sort of natural reaction, to *undervalue* the true state of the case, when we do discover that our notions have surpassed those that were really tenable.

The Analytical Engine has no pretensions whatever to *originate* any thing. It can do whatever we *know how to order it* to perform. It can *follow* analysis; but it has no power of *anticipating* any analytical relations or truths.[^peirce-impotence] Its province is to assist us in making *available* what we are already acquainted with.[^turing] This it is calculated to effect primarily and chiefly of course, through its executive faculties; but it is likely to exert an *indirect* and reciprocal influence on science itself in another manner. For, in so distributing and combining the truths and the formulæ of analysis, that they may become most easily and rapidly amenable to the mechanical combinations of the engine, the relations and the nature of many subjects in that science are necessarily thrown into new lights, and more profoundly investigated. This is a decidedly indirect, and a somewhat *speculative*, consequence of such an invention. It is however pretty evident, on general principles, that in devising for mathematical truths a new form in which to record and throw themselves out for actual use, views are likely to be induced, which should again react on the more theoretical phase of the subject. There are in all extensions of human power, or additions to human knowledge, various *collateral* influences, besides the main and primary object attained.

## Six things the engine can do {#six-faculties}

To return to the executive faculties of this engine: the question must arise in every mind, are they *really* even able to *follow* analysis in its whole extent? No reply, entirely satisfactory to all minds, can be given to this query, excepting the actual existence of the engine, and actual experience of its practical results. We will however sum up for each reader’s consideration the chief elements with which the engine works:—

1. It performs the four operations of simple arithmetic upon any numbers whatever.
2. By means of certain artifices and arrangements (upon which we cannot enter within the restricted space which such a publication as the present may admit of), there is no limit either to the *magnitude* of the *numbers* used, or to the *number* of *quantities* (either variables or constants) that may be employed.
3. It can combine these numbers and these quantities either algebraically or arithmetically, in relations unlimited as to variety, extent, or complexity.
4. It uses algebraic *signs* according to their proper laws, and developes the logical consequences of these laws.
5. It can arbitrarily substitute any formula for any other; effacing the first from the columns on which it is represented, and making the second appear in its stead.
6. It can provide for [singular values](https://en.wikipedia.org/wiki/Singularity_(mathematics)). Its power of doing this is referred to in M. Menabrea’s memoir, [Chapter 4](../variables/#bell), where he mentions the passage of values through zero and infinity. The practicability of causing it arbitrarily to change its processes at any moment, on the occurrence of any specified contingency (of which its substitution of \((\tfrac12\cos\overline{n+1}\,\theta+\tfrac12\cos\overline{n-1}\,\theta)\) for \((\cos n\theta\cdot\cos\theta)\) explained in Note E., is in some degree an illustration), at once secures this point.

## Integration and differentiation {#integration}

The subject of [integration](https://en.wikipedia.org/wiki/Integral) and of [differentiation](https://en.wikipedia.org/wiki/Derivative) demands some notice. The engine can effect these processes in either of two ways:—

First. We may order it, by means of the Operation and of the Variable-cards, to go through the various steps by which the required *[limit](https://en.wikipedia.org/wiki/Limit_(mathematics))* can be worked out for whatever function is under consideration.

Secondly. It may (if we know the form of the limit for the function in question) effect the integration or differentiation by direct[^direct] substitution. We remarked in Note B., that any *set* of columns on which numbers are inscribed, represents merely a *general* function of the several quantities, until the special function have been impressed by means of the Operation and Variable-cards. Consequently, if instead of requiring the value of the function, we require that of its integral, or of its differential coefficient, we have merely to order whatever particular combination of the ingredient quantities may constitute that integral or that coefficient. In \(ax^{n}\), for instance, instead of the quantities on \(\mathrm{V}_0\), \(\mathrm{V}_1\), \(\mathrm{V}_2\) being ordered to appear on \(\mathrm{V}_3\) in the combination \(ax^n\), they would be ordered to appear in that of \(anx^{n-1}\). They would then stand thus:—

{{< fig num="10" src="/imgs/translation/analytical-engine/fig-columns-diff.svg" caption="The same three data with another set of cards. What appears on V₃ is then not axⁿ but its differential coefficient, anxⁿ⁻¹. (Redrawn after the original)" alt="Two rows of Variable-columns with the same data a, n and x. The result in the upper row is a x to the power n, in the lower row a n x to the power n minus 1." />}}

Similarly, we might have \(\dfrac{a}{n+1}x^{n+1}\), the integral of \(ax^n\).[^integral-misprint]

An interesting example for following out the processes of the engine would be such a form as

$$\int\frac{x^n\,dx}{\sqrt{a^2-x^2}}$$

or any other cases of integration by [successive reductions](https://en.wikipedia.org/wiki/Integration_by_reduction_formulae), where an integral which contains an operation repeated *n* times can be made to depend upon another which contains the same \(n - 1\) or \(n - 2\) times, and so on until by continued reduction we arrive at a certain *ultimate* form, whose value has then to be determined.

The methods in [Arbogast’s](https://en.wikipedia.org/wiki/Louis_Fran%C3%A7ois_Antoine_Arbogast) *[Calcul des Dérivations](https://archive.org/details/ducalculdesdriv01arbogoog)* are peculiarly fitted for the notation and the processes of the engine. Likewise the whole of the [Combinatorial Analysis](https://en.wikipedia.org/wiki/Combinatorics), which consists first in a purely numerical calculation of indices, and secondly in the distribution and combination of the quantities according to laws prescribed by these indices.

We will terminate these Notes by following up in detail the steps through which the engine could compute the Numbers of Bernoulli, this being (in the form in which we shall deduce it) a rather complicated example of its powers.

[The text goes on in the [next chapter](../note-g-bernoulli/).]

[^turing]: {{< t-note "turing" >}} In his paper [“Computing Machinery and Intelligence”](https://doi.org/10.1093/mind/LIX.236.433) of 1950, [Alan Turing](https://en.wikipedia.org/wiki/Alan_Turing) called the view expressed in this sentence “Lady Lovelace’s Objection” and replied to it. Seventy-one years after her, Torres Quevedo said almost the same thing in his answer to Descartes, in the [second chapter of *Essays on Automatics*](/translations/torres-quevedo-automatics-1914/dialogue/): the thinking is done beforehand, by whoever builds the machine.
[^direct]: Author’s note. The engine cannot of course compute limits for perfectly *simple* and *uncompounded* functions, except in this manner. It is obvious that it has no power of representing or of manipulating with any but *finite* increments or decrements; and consequently that wherever the computation of limits (or of any other functions) depends upon the direct introduction of quantities which either increase or decrease *indefinitely*, we are absolutely beyond the sphere of its powers. Its nature and arrangements are remarkably adapted for taking into account all *finite* increments or decrements (however small or large), and for developing the true and logical modifications of form or value dependent upon differences of this nature. The engine may indeed be considered as including the whole [Calculus of Finite Differences](https://en.wikipedia.org/wiki/Finite_difference); many of whose theorems would be especially and beautifully fitted for development by its processes, and would offer peculiarly interesting considerations. We may mention, as an example, the calculation of the Numbers of Bernoulli by means of the *Differences of Nothing*.
[^integral-misprint]: {{< t-note "integral-misprint" >}} The original has \(\dfrac{a}{n}x^{(n+1)}\), with the wrong coefficient. It is corrected here.
[^peirce-impotence]: {{< t-note "peirce-impotence" >}} Forty-four years later Peirce too said that every reasoning machine has [two inherent impotencies](/translations/marquand-peirce-logic-1885/machines-as-reasoners/), the first being that it is destitute of all originality.
