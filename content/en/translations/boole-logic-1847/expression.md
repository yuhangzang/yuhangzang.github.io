---
title: "Of Expression and Interpretation"
description: "How to write “All Xs are Ys” and its fellows as equations, with a new symbol v for “some.”"
weight: 103
book_number: "3"
---

## The four kinds of proposition {#traditional-classification}

A Proposition is a sentence which either affirms or denies, as, All men are mortal, No creature is independent.

A Proposition has necessarily two terms, as *men*, *mortal*; the former of which, or the one spoken of, is called the subject; the latter, or that which is affirmed or denied of the subject, the predicate. These are connected together by the copula *is*, or *is not*, or by some other modification of the substantive verb.

The substantive verb is the only verb recognised in Logic; all others are resolvable by means of the verb *to be* and a participle or adjective, *e.g.* “The Romans conquered”; the word conquered is both copula and predicate, being equivalent to “were (copula) victorious” (predicate).

A Proposition must either be affirmative or negative, and must be also either universal or particular. Thus we reckon in all, four kinds of pure categorical Propositions.

1st. Universal-affirmative, usually represented by \(A\),

$$ \text{Ex. All $X$s are $Y$s.} $$

2nd. Universal-negative, usually represented by \(E\),

$$ \text{Ex. No $X$s are $Y$s.} $$

3rd. Particular-affirmative, usually represented by \(I\),

$$ \text{Ex. Some $X$s are $Y$s.} $$

4th. Particular-negative, usually represented by \(O\),[^fn1]

$$ \text{Ex. Some $X$s are not $Y$s.} $$

## Equations for the four kinds of proposition {#categorical-equations}

1. To express the class, not-\(X\), that is, the class including all individuals that are not \(X\)s.

The class \(X\) and the class not-\(X\) together make the Universe. But the Universe is \(1\), and the class \(X\) is determined by the symbol \(x\), therefore the class not-\(X\) will be determined by the symbol \(1 - x\).

Hence the office of the symbol \(1 - x\) attached to a given subject will be, to select from it all the not-\(X\)s which it contains.

And in like manner, as the product \(xy\) expresses the entire class whose members are both \(X\)s and \(Y\)s, the symbol \(y(1 - x)\) will represent the class whose members are \(Y\)s but not \(X\)s, and the symbol \((1 - x)(1 - y)\) the entire class whose members are neither \(X\)s nor \(Y\)s.

2. To express the Proposition, All \(X\)s are \(Y\)s.

As all the \(X\)s which exist are found in the class \(Y\), it is obvious that to select out of the Universe all \(Y\)s, and from these to select all \(X\)s, is the same as to select at once from the Universe all \(X\)s.

Hence

$$ xy = x, $$

or

$$ x(1 - y) = 0.
\tag{4} $$

3. To express the Proposition, No \(X\)s are \(Y\)s.

To assert that no \(X\)s are \(Y\)s, is the same as to assert that there are no terms common to the classes \(X\) and \(Y\). Now all individuals common to those classes are represented by \(xy\). Hence the Proposition that No \(X\)s are \(Y\)s, is represented by the equation

$$ xy = 0.
\tag{5} $$

4. To express the Proposition, Some \(X\)s are \(Y\)s.

If some \(X\)s are \(Y\)s, there are some terms common to the classes \(X\) and \(Y\). Let those terms constitute a separate class \(V\), to which there shall correspond a separate elective symbol \(v\), then

$$ v = xy.
\tag{6} $$

And as \(v\) includes all terms common to the classes \(X\) and \(Y\), we can indifferently interpret it, as Some \(X\)s, or Some \(Y\)s.

5. To express the Proposition, Some \(X\)s are not \(Y\)s.

In the last equation write \(1 - y\) for \(y\), and we have

$$ v = x(1 - y),
\tag{7} $$

the interpretation of \(v\) being indifferently Some \(X\)s or Some not-\(Y\)s.

{{< fig num="2" src="/imgs/translation/boole/en/fig-propositions.svg" caption="The four kinds of proposition, A, E, I and O, as equations and as classes (drawn for this edition)" alt="Diagrams of classes for xy = x, xy = 0, v = xy, and v = x(1 − y)." />}}

The above equations involve the complete theory of categorical Propositions, and so far as respects the employment of analysis for the deduction of logical inferences, nothing more can be desired. But it may be satisfactory to notice some particular forms deducible from the third and fourth equations[^third-fourth], and susceptible of similar application.

## Other forms of the particular propositions {#derived-particular-forms}

If we multiply the equation (6) by \(x\), we have

$$ vx = x^{2}y = xy\quad\text{by~(3).} $$

Comparing with (6), we find

$$ v = vx, $$

or

$$ v(1 - x) = 0.
\tag{8} $$

And multiplying (6) by \(y\), and reducing in a similar manner, we have

$$ v = vy, $$

or

$$ v(1 - y) = 0.
\tag{9} $$

Comparing (8) and (9),

$$ vx = vy = v.
\tag{10} $$

And further comparing (8) and (9) with (4), we have as the equivalent of this system of equations the Propositions

$$ \left.\begin{aligned} &\text{All $V$s are $X$s} \\ &\text{All $V$s are $Y$s} \end{aligned}\right\}. $$

The system (10) might be used to replace (6), or the single equation

$$ vx = vy,
\tag{11} $$

might be used, assigning to \(vx\) the interpretation, Some \(X\)s, and to \(vy\) the interpretation, Some \(Y\)s. But it will be observed that this system does not express quite so much as the single equation (6), from which it is derived. Both, indeed, express the Proposition, Some \(X\)s are \(Y\)s, but the system (10) does not imply that the class \(V\) includes *all* the terms that are common to \(X\) and \(Y\).

In like manner, from the equation (7) which expresses the Proposition Some \(X\)s are not \(Y\)s, we may deduce the system

$$ vx = v(1 - y) = v,
\tag{12} $$

in which the interpretation of \(v(1 - y)\) is Some not-\(Y\)s. Since in this case \(vy = 0\), we must of course be careful not to interpret \(vy\) as Some \(Y\)s.

If we multiply the first equation of the system (12), viz.

$$ vx = v(1 - y), $$

by \(y\), we have

$$ \begin{align*}
vxy &= vy(1 - y); \\
\therefore vxy &= 0,
\tag{13}
\end{align*} $$

which is a form that will occasionally present itself. It is not necessary to revert to the primitive equation in order to interpret this, for the condition that \(vx\) represents Some \(X\)s, shews us by virtue of (5), that its import will be

$$ \text{Some~$X$s are not~$Y$s,} $$

the subject comprising *all* the \(X\)s that are found in the class \(V\).

Universally in these cases, difference of form implies a difference of interpretation with respect to the auxiliary symbol \(v\), and each form is interpretable by itself.

Further, these differences do not introduce into the Calculus a needless perplexity. It will hereafter be seen that they give a precision and a definiteness to its conclusions, which could not otherwise be secured.

## From general to particular, and a table {#deduction-and-summary-table}

Finally, we may remark that all the equations by which particular truths are expressed, are deducible from any one general equation, expressing any one general Proposition, from which those particular Propositions are necessary deductions. This has been partially shewn already, but it is much more fully exemplified in the following scheme.

The general equation

$$ x = y, $$

implies that the classes \(X\) and \(Y\) are equivalent, member for member; that every individual belonging to the one, belongs to the other also. Multiply the equation by \(x\), and we have

$$ \begin{align*}
x^{2} &= xy; \\
\therefore x &= xy,
\end{align*} $$

which implies, by (4), that all \(X\)s are \(Y\)s. Multiply the same equation by \(y\), and we have in like manner

$$ y = xy; $$

the import of which is, that all \(Y\)s are \(X\)s. Take either of these equations, the latter for instance, and writing it under the form

$$ (1 - x)y = 0, $$

we may regard it as an equation in which \(y\), an unknown quantity, is sought to be expressed in terms of \(x\). Now it will be shewn when we come to treat of the Solution of Elective Equations (and the result may here be verified by substitution) that the most general solution of this equation is

$$ y = vx, $$

which implies that All \(Y\)s are \(X\)s, and that Some \(X\)s are \(Y\)s. Multiply by \(x\), and we have[^typo-mult-x]

$$ vy = vx, $$

which indifferently implies that some \(Y\)s are \(X\)s and some \(X\)s are \(Y\)s, being the particular form at which we before arrived.

For convenience of reference the above and some other results have been classified in the annexed Table, the first column of which contains propositions, the second equations, and the third the conditions of final interpretation. It is to be observed, that the auxiliary equations which are given in this column are not independent: they are implied either in the equations of the second column, or in the condition for the interpretation of \(v\). But it has been thought better to write them separately, for greater ease and convenience. And it is further to be borne in mind, that although three different forms are given for the expression of each of the *particular* propositions, everything is really included in the first form.

| Proposition | Equation | Conditions of final interpretation |
| :--- | :--- | :--- |
| The class \(X\) | \(x\) | — |
| The class not-\(X\) | \(1 - x\) | — |
| All \(X\)s are \(Y\)s; All \(Y\)s are \(X\)s | \(x = y\) | — |
| All \(X\)s are \(Y\)s | \(x(1 - y) = 0\) | — |
| No \(X\)s are \(Y\)s | \(xy = 0\) | — |
| All \(Y\)s are \(X\)s; Some \(X\)s are \(Y\)s | \(y = vx\) | \(vx = \text{some } X\text{s}\); \(v(1 - x) = 0\) |
| No \(Y\)s are \(X\)s; Some not-\(X\)s are \(Y\)s | \(y = v(1 - x)\) | \(v(1 - x) = \text{some not-}X\text{s}\); \(vx = 0\) |
| Some \(X\)s are \(Y\)s | \(v = xy\), or \(vx = vy\), or \(vx(1 - y) = 0\) | \(v = \text{some } X\text{s or some } Y\text{s}\); \(vx = \text{some } X\text{s}\), \(vy = \text{some } Y\text{s}\); \(v(1 - x) = 0\), \(v(1 - y) = 0\) |
| Some \(X\)s are not \(Y\)s | \(v = x(1 - y)\), or \(vx = v(1 - y)\), or \(vxy = 0\) | \(v = \text{some } X\text{s, or some not-}Y\text{s}\); \(vx = \text{some } X\text{s}\), \(v(1 - y) = \text{some not-}Y\text{s}\); \(v(1 - x) = 0\), \(vy = 0\) |

[^fn1]: Author’s note. The above is taken, with little variation, from the Treatises of [Aldrich](https://en.wikipedia.org/wiki/Henry_Aldrich) and [Whately](https://en.wikipedia.org/wiki/Richard_Whately).
[^third-fourth]: {{< t-note "third-fourth" >}} The equations of the third and fourth kinds of proposition, that is (6) and (7).
[^typo-mult-x]: {{< t-note "typo-mult-x" >}} A slip: it should be “Multiply by \(v\).” From \(y = vx\) we get \(vy = v^2x = vx\). Multiplying by \(x\) would give \(xy = vx\).
