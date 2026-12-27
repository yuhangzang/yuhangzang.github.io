---
title: "Note E: Cycles, and Cycles of Cycles"
description: "How the engine would find the coefficients of a trigonometrical series; what a cycle is, and a cycle of cycles, and how to write them in a formula."
weight: 110
book_number: "10"
---

*This note belongs to [Chapter 4](../variables/#variables), where the paper multiplies two expressions that contain variables.*

This example has evidently been chosen on account of its brevity and simplicity, with a view merely to explain the *manner* in which the engine would proceed in the case of an *analytical calculation containing variables*, rather than to illustrate the extent of its powers to solve cases of a difficult and complex nature. The equations of [Chapter 3](../operations/#two-equations) are in fact a more complicated problem than the present one.

We have not subjoined any diagram of its development for this new example, as we did for the former one, because this is unnecessary after the full application already made of those diagrams to the illustration of M. Menabrea’s excellent tables.

It may be remarked that a slight discrepancy exists between the formulæ

$$\begin{aligned} &(a + bx^1)\\ &(A + B\cos^1 x) \end{aligned}$$

given in the Memoir as the *data* for calculation, and the *results* of the calculation as developed in the last division of the table which accompanies it. To agree perfectly with this latter, the data should have been given as

$$\begin{aligned} &(ax^0 + bx^1)\\ &(A\cos^0 x + B\cos^1 x) \end{aligned}$$

## A trigonometrical series {#trigonometric-series}

The following is a more complicated example of the manner in which the engine would compute a trigonometrical function containing variables. To multiply

$$A + A_1\cos\theta + A_2\cos2\theta + A_3\cos3\theta + \cdots$$

by

$$B + B_1\cos\theta$$

Let the resulting products be represented under the general form

$$C_0 + C_1\cos\theta + C_2\cos2\theta + C_3\cos3\theta + \cdots \tag{1.}$$

This [trigonometrical series](https://en.wikipedia.org/wiki/Trigonometric_series) is not only in itself very appropriate for illustrating the processes of the engine, but is likewise of much practical interest from its frequent use in astronomical computations. Before proceeding further with it, we shall point out that there are three very distinct classes of ways in which it may be desired to deduce numerical values from any analytical formula.

First. We may wish to find the collective numerical value of the *whole formula*, without any reference to the quantities of which that formula is a function, or to the particular mode of their combination and distribution, of which the formula is the result and representative. Values of this kind are of a strictly arithmetical nature in the most limited sense of the term, and retain no trace whatever of the processes through which they have been deduced. In fact, any one such numerical value may have been attained from an *infinite variety* of data, or of problems. The values for *x* and *y* in the two equations (see Note D.), come under this class of numerical results.

Secondly. We may propose to compute the collective numerical value of *each term* of a formula, or of a series, and to keep these results separate. The engine must in such a case appropriate as many columns to *results* as there are terms to compute.

Thirdly. It may be desired to compute the numerical value of various *subdivisions of each term*, and to keep all these results separate. It may be required, for instance, to compute each coefficient separately from its variable, in which particular case the engine must appropriate *two* result-columns to *every term that contains both a variable and coefficient*.

There are many ways in which it may be desired in special cases to distribute and keep separate the numerical values of different parts of an algebraical formula; and the power of effecting such distributions to any extent is essential to the *algebraical* character of the Analytical Engine. Many persons who are not conversant with mathematical studies, imagine that because the business of the engine is to give its results in *numerical notation*, the *nature of its processes* must consequently be *arithmetical* and *numerical*, rather than *algebraical* and *analytical*. This is an error. The engine can arrange and combine its numerical quantities exactly as if they were *letters* or any other *general* symbols; and in fact it might bring out its results in algebraical *notation*, were provisions made accordingly. It might develope three sets of results simultaneously, viz. *symbolic* results (as already alluded to in Notes A. and B.); *numerical* results (its chief and primary object); and *algebraical* results in *literal* notation. This latter however has not been deemed a necessary or desirable addition to its powers, partly because the necessary arrangements for effecting it would increase the complexity and extent of the mechanism to a degree that would not be commensurate with the advantages, where the main object of the invention is to translate into numerical language general formulæ of analysis already known to us, or whose laws of formation are known to us. But it would be a mistake to suppose that because its *results* are given in the *notation* of a more restricted science, its *processes* are therefore restricted to those of that science. The object of the engine is in fact to give the *utmost practical efficiency* to the resources of *numerical interpretations* of the higher science of analysis, while it uses the processes and combinations of this latter.

To return to the trigonometrical series. We shall only consider the four first terms of the factor \((A + A_1\cos\theta + \&c.)\), since this will be sufficient to show the method. We propose to obtain separately the numerical value of *each coefficient* \(C_0\), \(C_1\), &c. of (1.). The direct multiplication of the two factors gives

$$\left.\begin{aligned} BA &+ BA_1\cos\theta + BA_2\cos2\theta + BA_3\cos3\theta + \cdots\\ &+ B_1A\cos\theta + B_1A_1\cos\theta\cdot\cos\theta \\ &+ B_1A_2\cos2\theta\cdot\cos\theta + B_1A_3\cos3\theta\cdot\cos\theta \end{aligned}\right\} \tag{2.}$$

a result which would stand thus on the engine:—

{{< fig num="9" src="/imgs/translation/analytical-engine/en/fig-columns-trig.svg" caption="Data-columns and result-columns. The variables are written below the squares as a memorandum only. (Redrawn after the original)" alt="Above, six data-columns V0 to V3, V10 and V11; below, eight result-columns V20 to V23 and V31 to V34, with coefficients in the squares and the corresponding cosines beneath." />}}

The variable belonging to each coefficient is written below it, as we have done in the diagram, by way of memorandum. The only further reduction which is at first apparently possible in the preceding result, would be the addition of \(\mathrm{V}_{21}\) to \(\mathrm{V}_{31}\) (in which case \(B_1A\) should be effaced from \(\mathrm{V}_{31}\)). The whole operations from the beginning would then be—

| 1st Series of Operations | 2nd Series of Operations | 3rd Series, which contains only one (final) operation |
|:--|:--|:--|
| \({}^1\mathrm{V}_{10}\times{{}^1\mathrm{V}_0}={{}^1\mathrm{V}_{20}}\) | \({}^1\mathrm{V}_{11}\times{{}^1\mathrm{V}_0}={{}^1\mathrm{V}_{31}}\) | \({}^1\mathrm{V}_{21}+{{}^1\mathrm{V}_{31}}={{}^2\mathrm{V}_{21}}\), and \(\mathrm{V}_{31}\) becomes 0 |
| \({}^1\mathrm{V}_{10}\times{{}^1\mathrm{V}_1}={{}^1\mathrm{V}_{21}}\) | \({}^1\mathrm{V}_{11}\times{{}^1\mathrm{V}_1}={{}^1\mathrm{V}_{32}}\) | |
| \({}^1\mathrm{V}_{10}\times{{}^1\mathrm{V}_2}={{}^1\mathrm{V}_{22}}\) | \({}^1\mathrm{V}_{11}\times{{}^1\mathrm{V}_2}={{}^1\mathrm{V}_{33}}\) | |
| \({}^1\mathrm{V}_{10}\times{{}^1\mathrm{V}_3}={{}^1\mathrm{V}_{23}}\) | \({}^1\mathrm{V}_{11}\times{{}^1\mathrm{V}_3}={{}^1\mathrm{V}_{34}}\) | |

We do not enter into the same detail of *every* step of the processes as in the examples of Notes D. and G., thinking it unnecessary and tedious to do so. The reader will remember the meaning and use of the upper and lower indices, &c., as before explained.

To proceed: we know that

$$\cos n\theta\cdot\cos\theta = \tfrac12\cos\overline{n+1}\,\theta + \tfrac12\cos\overline{n-1}\,\theta \tag{3.}$$

Consequently,[^overline] a slight examination of the second line of (2.)[^second-line] will show that by making the proper substitutions, (2.) will become

| \(C_0\) | \(C_1\) | \(C_2\) | \(C_3\) | \(C_4\) |
|:-:|:-:|:-:|:-:|:-:|
| \(BA\) | \(+BA_1\cdot\cos\theta\) | \(+BA_2\cdot\cos2\theta\) | \(+BA_3\cdot\cos3\theta\) | |
| | \(+B_1A\cdot\cos\theta\) | | | |
| \(+\frac12B_1A_1\) | | \(+\frac12B_1A_1\cdot\cos2\theta\) | | |
| | \(+\frac12B_1A_2\cdot\cos\theta\) | | \(+\frac12B_1A_2\cdot\cos3\theta\) | |
| | | \(+\frac12B_1A_3\cdot\cos2\theta\) | | \(+\frac12B_1A_3\cdot\cos4\theta\) |

These coefficients should respectively appear on \(\mathrm{V}_{20}\), \(\mathrm{V}_{21}\), \(\mathrm{V}_{22}\), \(\mathrm{V}_{23}\), \(\mathrm{V}_{24}\). We shall perceive, if we inspect the particular arrangement of the results in (2.) on the Result-columns as represented in the diagram, that, in order to effect this transformation, each successive coefficient upon \(\mathrm{V}_{32}\), \(\mathrm{V}_{33}\), &c. (beginning with \(\mathrm{V}_{32}\)), must through means of proper cards be divided by *two*[^two]; and that one of the halves thus obtained must be added to the coefficient on the Variable which precedes it by ten columns, and the other half to the coefficient on the Variable which precedes it by twelve columns; \(\mathrm{V}_{32}\), \(\mathrm{V}_{33}\), &c. themselves becoming zeros during the process.

This series of operations may be thus expressed:—

**Fourth Series**[^six-terms]

$$\begin{cases} {{}^1\mathrm{V}_{32}}\div2+{{}^1\mathrm{V}_{22}}={{}^2\mathrm{V}_{22}}=BA_2+\tfrac12B_1A_1\\ {{}^1\mathrm{V}_{32}}\div2+{{}^1\mathrm{V}_{20}}={{}^2\mathrm{V}_{20}}=BA+\tfrac12B_1A_1=C_0 \end{cases}$$

$$\begin{cases} {{}^1\mathrm{V}_{33}}\div2+{{}^1\mathrm{V}_{23}}={{}^2\mathrm{V}_{23}}=BA_3+\tfrac12B_1A_2=C_3\\ {{}^1\mathrm{V}_{33}}\div2+{{}^2\mathrm{V}_{21}}={{}^3\mathrm{V}_{21}}=BA_1+B_1A+\tfrac12B_1A_2=C_1 \end{cases}$$

$$\begin{cases} {{}^1\mathrm{V}_{34}}\div2+{{}^0\mathrm{V}_{24}}={{}^1\mathrm{V}_{24}}=\tfrac12B_1A_3=C_4\\ {{}^1\mathrm{V}_{34}}\div2+{{}^2\mathrm{V}_{22}}={{}^3\mathrm{V}_{22}}=BA_2+\tfrac12B_1A_1+\tfrac12B_1A_3=C_2 \end{cases}$$

The calculation of the coefficients \(C_0\), \(C_1\), &c. of (1.), would now be completed, and they would stand ranged in order on \(\mathrm{V}_{20}\), \(\mathrm{V}_{21}\), &c. It will be remarked, that from the moment the fourth series of operations is ordered, the Variables \(\mathrm{V}_{31}\), \(\mathrm{V}_{32}\), &c. cease to be *Result*-Variables, and become mere *Working*-Variables.

The substitution made by the engine of the processes in the second side of (3.) for those in the first side, is an excellent illustration of the manner in which we may arbitrarily order it to substitute any function, number, or process, at pleasure, for any other function, number or process, on the occurrence of a specified contingency.

We will now suppose that we desire to go a step further, and to obtain the numerical value of each *complete* term of the product (1.), that is of each *coefficient and variable united*, which for the \((n+1)\)th term would be \(C_n\cdot\cos n\theta\).

We must for this purpose place the variables themselves on another set of columns, \(\mathrm{V}_{41}\), \(\mathrm{V}_{42}\), &c., and then order their successive multiplication by \(\mathrm{V}_{21}\), \(\mathrm{V}_{22}\), &c., each for each. There would thus be a final series of operations as follows:—

**Fifth and Final Series of Operations**

$$\begin{aligned} {{}^2\mathrm{V}_{20}}\times{{}^0\mathrm{V}_{40}}&={{}^1\mathrm{V}_{40}}\\ {{}^3\mathrm{V}_{21}}\times{{}^0\mathrm{V}_{41}}&={{}^1\mathrm{V}_{41}}\\ {{}^3\mathrm{V}_{22}}\times{{}^0\mathrm{V}_{42}}&={{}^1\mathrm{V}_{42}}\\ {{}^2\mathrm{V}_{23}}\times{{}^0\mathrm{V}_{43}}&={{}^1\mathrm{V}_{43}}\\ {{}^1\mathrm{V}_{24}}\times{{}^0\mathrm{V}_{44}}&={{}^1\mathrm{V}_{44}} \end{aligned}$$

(N.B. that \(\mathrm{V}_{40}\) being intended to receive the coefficient on \(\mathrm{V}_{20}\) which has *no* variable, will only have \(\cos 0\theta\) (= 1) inscribed on it, preparatory to commencing the fifth series of operations.)[^zero-index]

From the moment that the fifth and final series of operations is ordered, the Variables \(\mathrm{V}_{20}\), \(\mathrm{V}_{21}\), &c. then in their turn cease to be *Result*-Variables and become mere *Working*-Variables; \(\mathrm{V}_{40}\), \(\mathrm{V}_{41}\), &c. being now the recipients of the ultimate results.

We should observe, that if the variables \(\cos \theta\), \(\cos 2\theta\), \(\cos 3\theta\), &c. are furnished, they would be placed directly upon \(\mathrm{V}_{41}\), \(\mathrm{V}_{42}\), &c., like any other data. If not, a separate computation might be entered upon in a separate part of the engine, in order to calculate them, and place them on \(\mathrm{V}_{41}\), &c.

## Cycles {#cycles}

We have now explained how the engine might compute (1.) in the most direct manner, supposing we knew nothing about the *general* term of the resulting series. But the engine would in reality set to work very differently, whenever (as in this case) we *do* know the law for the general term.

The two first terms of (1.) are

$$\left(BA+\tfrac12B_1A_1\right)+\left(\overline{BA_1+B_1A+\tfrac12B_1A_2}\cdot\cos\theta\right) \tag{4.}$$

and the general term for all after these is

$$\left(BA_n+\tfrac12B_1\cdot\overline{A_{n-1}+A_{n+1}}\right)\cos n\theta \tag{5.}$$

which is the coefficient of the \((n+1)\)th term.[^general-term] The engine would calculate the two first terms by means of a separate set of suitable Operation-cards, and would then need another set for the third term; which last set of Operation-cards would calculate all the succeeding terms *ad infinitum*; merely requiring certain new Variable-cards for each term to direct the operations to act on the proper columns. The following would be the successive sets of operations for computing the coefficients of \(n + 2\) terms:—

$$(\times,\times,\div,+),\ (\times,\times,\times,\div,+,+),\ n(\times,+,\times,\div,+)$$

Or we might represent them as follows, according to the numerical order of the operations:—

$$(1, 2 \dots 4),\ (5, 6 \dots 10),\ n(11, 12 \dots 15)$$

The brackets, it should be understood, point out the relation in which the operations may be *grouped*, while the comma marks *succession*. The symbol + might be used for this latter purpose, but this would be liable to produce confusion, as + is also necessarily used to represent one class of the actual operations which are the subject of that succession. In accordance with this meaning attached to the comma, care must be taken when any one group of operations recurs more than once, as is represented above by *n*(11…15), not to insert a comma after the number or letter prefixed to that group. *n*, (11…15) would stand for *an operation n followed by the group of operations* (11…15); instead of denoting *the number of groups which are to follow each other*.

Wherever a *general term* exists, there will be a *recurring group* of operations, as in the above example. Both for brevity and for distinctness, a *recurring group* is called a *cycle*. A *cycle* of operations, then, must be understood to signify any *set of operations* which is repeated *more than once*. It is equally a *cycle*, whether it be repeated *twice* only, or an indefinite number of times; for it is the fact of a *repetition occurring at all* that constitutes it such. In many cases of analysis there is a *recurring group* of one or more *cycles*; that is, a *cycle of a cycle*, or a *cycle of cycles*. For instance: suppose we wish to divide a series by a series,

$$\frac{a+bx+cx^2+\cdots}{a'+b'x+c'x^2+\cdots} \tag{1.}$$

it being required that the result shall be developed, like the dividend and the divisor, in successive powers of *x*. A little consideration of (1.), and of the steps through which algebraical division is effected, will show that (if the denominator be supposed to consist of *p* terms) the first partial quotient will be completed by the following operations:—

$$\{(\div), p(\times,-)\}\quad\text{or}\quad\{(1), p(2,3)\} \tag{2.}$$

that the second partial quotient will be completed by an exactly similar set of operations, which acts on the remainder obtained by the first set, instead of on the original dividend. The whole of the processes therefore that have been gone through, by the time the *second* partial quotient has been obtained, will be:—

$$2\{(\div), p(\times,-)\}\quad\text{or}\quad2\{(1), p(2,3)\} \tag{3.}$$

which is a cycle that includes a cycle, or a cycle of the second order. The operations for the *complete* division, supposing we propose to obtain *n* terms of the series constituting the quotient, will be:—

$$n\{(\div), p(\times,-)\}\quad\text{or}\quad n\{(1), p(2,3)\} \tag{4.}$$

It is of course to be remembered that the process of algebraical division in reality continues *ad infinitum*, except in the few exceptional cases which admit of an exact quotient being obtained. The number *n* in the formula (4.), is always that of the number of terms we propose to ourselves to obtain; and the *n*th partial quotient is the coefficient of the \((n-1)\)th power of *x*.

## Cycles of cycles of cycles {#nested-cycles}

There are some cases which entail *cycles of cycles of cycles*, to an indefinite extent. Such cases are usually very complicated, and they are of extreme interest when considered with reference to the engine. The algebraical development in a series, of the *n*th function of any given function, is of this nature. Let it be proposed to obtain the *n*th function of

$$\phi(a, b, c, \dots, x),\ x\ \text{being the variable} \tag{5.}$$

We should premise that we suppose the reader to understand what is meant by an *n*th function.[^nth-function] We suppose him likewise to comprehend distinctly the difference between developing *an nth function algebraically*, and merely *calculating an nth function arithmetically*. If he does not, the following will be by no means very intelligible; but we have not space to give any preliminary explanations. To proceed: the law, according to which the successive functions of (5.) are to be developed, must of course first be fixed on. This law may be of very various kinds. We may propose to obtain our results in successive *powers* of *x*, in which case the general form would be

$$C + C_1x + C_2x^2 + \cdots$$

or in successive powers of *n* itself, the index of the function we are ultimately to obtain, in which case the general form would be

$$C + C_1n + C_2n^2 + \cdots$$

and *x* would only enter in the coefficients. Again, other functions of *x* or of *n* instead of *powers*, might be selected. It might be in addition proposed, that the coefficients themselves should be arranged according to given functions of a certain quantity. Another mode would be to make equations arbitrarily amongst the coefficients only, in which case the several functions, according to either of which it might be possible to develop the *n*th function of (5.), would have to be determined from the combined consideration of these equations and of (5.) itself.

The *algebraical* nature of the engine (so strongly insisted on in a previous part of this Note) would enable it to follow out any of these various modes indifferently; just as we recently showed that it can distribute and separate the numerical results of any one prescribed series of processes, in a perfectly arbitrary manner. Were it otherwise, the engine could merely *compute the arithmetical nth function*, a result which, like any other purely arithmetical results, would be simply a collective number, bearing no traces of the data or the processes which had led to it.

Secondly, the *law* of development for the *n*th function being selected, the next step would obviously be to develope (5.) itself, according to this law. This result would be the first function, and would be obtained by a determinate series of processes. These in most cases would include amongst them one or more *cycles* of operations.

The third step (which would consist of the various processes necessary for effecting the actual substitution of the series constituting the *first function*, for the *variable* itself) might proceed in either of two ways. It might make the substitution either wherever *x* occurs in the original (5.), or it might similarly make it wherever *x* occurs in the first function itself which is the equivalent of (5.). In some cases the former mode might be best, and in others the latter.

Whichever is adopted, it must be understood that the result is to appear arranged in a series following the law originally prescribed for the development of the *n*th function. This result constitutes the second function; with which we are to proceed exactly as we did with the first function, in order to obtain the third function; and so on, \(n - 1\) times, to obtain the *n*th function. We easily perceive that since every successive function is arranged in a series *following the same law*, there would (after the *first* function is obtained) be a *cycle*, *of a cycle, of a cycle*, &c. of operations[^order], one, two, three, up to \(n - 1\) times, in order to get the *n*th function. We say, *after the first function is obtained*, because (for reasons on which we cannot here enter) the *first* function might in many cases be developed through a set of processes peculiar to itself, and not recurring for the remaining functions.

We have given but a very slight sketch of the principal *general* steps which would be requisite for obtaining an *n*th function of such a formula as (5.). The question is so exceedingly complicated, that perhaps few persons can be expected to follow, to their own satisfaction, so brief and general a statement as we are here restricted to on this subject. Still it is a very important case as regards the engine, and suggests ideas peculiar to itself, which we should regret to pass wholly without allusion. Nothing could be more interesting than to follow out, in every detail, the solution by the engine of such a case as the above; but the time, space and labour this would necessitate, could only suit a very extensive work.

## Writing cycles with Σ {#sigma-notation}

To return to the subject of *cycles* of operations: some of the notation of the integral calculus[^integral] lends itself very aptly to express them: (2.) might be thus written:—

$$(\div), \Sigma(+1)^p(\times,-)\quad\text{or}\quad(1), \Sigma(+1)^p(2,3) \tag{6.}$$

where *p* stands for the variable; \((+1)^p\) for the function of the variable, that is, for \(\phi p\); and the limits are from 1 to *p*, or from 0 to \(p - 1\), each increment being equal to unity. Similarly, (4.) would be:—

$$\Sigma(+1)^n\{(\div), \Sigma(+1)^p(\times,-)\} \tag{7.}$$

the limits of *n* being from 1 to *n*, or from 0 to \(n - 1\),

$$\text{or}\quad\Sigma(+1)^n\{(1), \Sigma(+1)^p(2,3)\} \tag{8.}$$

Perhaps it may be thought that this notation is merely a circuitous way of expressing what was more simply and as effectually expressed before; and, in the above example, there may be some truth in this. But there is another description of cycles which *can* only effectually be expressed, in a condensed form, by the preceding notation. We shall call them *varying cycles*. They are of frequent occurrence, and include successive cycles of operations of the following nature:—

$$p(1,2\dots m),\ \overline{p-1}(1,2\dots m),\ \overline{p-2}(1,2\dots m)\ \dots\ \overline{p-n}(1,2\dots m) \tag{9.}$$

where each cycle contains the same group of operations, but in which the number of repetitions of the group varies according to a fixed rate, with every cycle. (9.) can be well expressed as follows:—

$$\Sigma p(1,2\dots m),\ \text{the limits of}\ p\ \text{being from}\ p-n\ \text{to}\ p \tag{10.}$$

Independent of the intrinsic advantages which we thus perceive to result in certain cases from this use of the notation of the integral calculus, there are likewise considerations which make it interesting, from the connections and relations involved in this new application. It has been observed in some of the former Notes, that the processes used in analysis form a logical system of much higher generality than the applications to number merely. Thus, when we read over any algebraical formula, considering it exclusively with reference to the processes of the engine, and putting aside for the moment its abstract signification as to the relations of quantity, the symbols +, ×, &c., in reality represent (as their immediate and proximate effect, when the formula is applied to the engine) that a certain prism which is a part of the mechanism (see Note C.), turns a new face, and thus presents a new card to act on the bundles of levers of the engine; the new card being perforated with holes, which are arranged according to the peculiarities of the operation of addition, or of multiplication, &c. Again, the *numbers* in the preceding formula (8.), each of them really represents one of these very pieces of card that are hung over the prism.

Now in the use made in the formulæ (7.), (8.) and (10.), of the notation of the integral calculus, we have glimpses of a similar new application of the language of the *higher* mathematics. Σ, in reality, here indicates that when a certain number of cards have acted in succession, the prism over which they revolve must *rotate backwards*, so as to bring those cards into their former position; and the limits 1 to *n*, 1 to *p* &c., regulate how often this backward rotation is to be repeated.

A. A. L.

[^overline]: {{< t-note "overline" >}} The bar does the work of our brackets: \(\overline{n+1}\,\theta\) is (*n* + 1)*θ*, and so below. In the original the cos of the second term on the right of (3.) is missing. It has been supplied.
[^second-line]: {{< t-note "second-line" >}} That is, the terms that contain \(B_1\). In the original they stand in one line. Here they are set in two, as the page is narrower.
[^two]: Author’s note. This division would be managed by ordering the number two to appear on any separate new column which should be conveniently situated for the purpose, and then directing this column (which is in the strictest sense a *Working*-Variable) to divide itself successively with \(\mathrm{V}_{32}\), \(\mathrm{V}_{33}\), &c.
[^six-terms]: Author’s note. It should be observed, that were the rest of the factor \((A + A_1\cos\theta + \&c.)\) taken into account, instead of *four* terms only, \(C_3\) would have the additional term \(\tfrac12B_1A_4\); and \(C_4\), the two additional terms, \(BA_4\), \(\tfrac12B_1A_5\). This would indeed have been the case had even *six* terms been multiplied.
[^zero-index]: {{< t-note "zero-index" >}} At this point \(\mathrm{V}_{40}\) to \(\mathrm{V}_{44}\) already hold the values 1, cos *θ*, cos 2*θ* and so on. By the rule of Note D the upper indices after the sign × should therefore be 1, and those on the right of the equations 2. The original has 0 and 1.
[^general-term]: {{< t-note "general-term" >}} In the original the last index in (5.) is printed *n* + 2. The table above and the result for \(C_2\) show that it should be *n* + 1, and this has been corrected. Strictly speaking, too, only the part in brackets is the “coefficient” of the (*n* + 1)th term.
[^nth-function]: {{< t-note "nth-function" >}} The *n*th function is what one gets by applying a function to itself *n* times, that is, an [iterated function](https://en.wikipedia.org/wiki/Iterated_function). The second function, for example, is *φ*(*φ*(*x*)). Babbage had worked on this subject when he was young.
[^order]: Author’s note. A cycle that includes *n* other cycles, successively *contained one within another*, is called a cycle of the *n* + 1th order. A cycle may simply include many other cycles, and yet only be of the second order. If a series follows a certain law for a certain number of terms, and then another law for another number of terms, there will be a cycle of operations for every new law; but these cycles will not be *contained one within another*,—they merely *follow each other*. Therefore their number may be infinite without influencing the *order* of a cycle that includes a repetition of such a series.
[^integral]: {{< t-note "integral" >}} Σ is now read as the sign of summation. At that time summation in the calculus of finite differences was called “finite integration” and counted as part of the integral calculus.
