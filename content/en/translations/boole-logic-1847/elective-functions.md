---
title: "Properties of Elective Functions"
description: "Because x² = x, every function of elective symbols can be expanded: φ(x) = φ(1)x + φ(0)(1 − x)."
weight: 107
book_number: "7"
---

## One symbol: expansion and moduli {#single-variable-expansion}

Since elective symbols combine according to the laws of quantity, we may, by [Maclaurin’s theorem](https://en.wikipedia.org/wiki/Taylor_series), expand a given function \(\phi(x)\), in ascending powers of \(x\), known cases of failure excepted. Thus we have

$$ \phi(x) = \phi(0) + \phi'(0)x + \frac{\phi''(0)}{1\cdot 2}x^{2} + \text{\&c}.
\tag{44} $$

Now \(x^{2} = x\), \(x^{3} = x\), &c., whence

$$ \phi(x) = \phi(0) + x\bigl\{\phi'(0) + \frac{\phi''(0)}{1\cdot 2} + \text{\&c}.\bigr\}.
\tag{45} $$

Now if in (44) we make \(x = 1\), we have

$$ \phi(1) = \phi(0) + \phi'(0) + \frac{\phi''(0)}{1\cdot 2} + \text{\&c}., $$

whence

$$ \phi'(0) + \frac{\phi''(0)}{1\cdot 2} + \frac{\phi'''(0)}{1\cdot 2\cdot 3} + \text{\&c}.
 = \phi(1) - \phi(0). $$

Substitute this value for the coefficient of \(x\) in the second member of (45), and we have[^fn1]

$$ \phi(x) = \phi(0) + \bigl\{\phi(1) - \phi(0)\bigr\}x,
\tag{46} $$

which we shall also employ under the form

$$ \phi(x) = \phi(1)x + \phi(0)(1 - x).
\tag{47} $$

Every function of \(x\), in which integer powers of that symbol are alone involved, is by this theorem[^boole-exp] reducible to the first order. The quantities \(\phi(0)\), \(\phi(1)\), we shall call the moduli of the function \(\phi(x)\). They are of great importance in the theory of elective functions, as will appear from the succeeding Propositions.

**Prop. 1.** Any two functions \(\phi(x)\), \(\psi(x)\), are equivalent, whose corresponding moduli are equal.

This is a plain consequence of the last Proposition. For since

$$ \begin{align*}
\phi(x) &= \phi(0) + \bigl\{\phi(1) - \phi(0)\bigr\}x, \\
\psi(x) &= \psi(0) + \bigl\{\psi(1) - \psi(0)\bigr\}x,
\end{align*} $$

it is evident that if \(\phi(0) = \psi(0)\), \(\phi(1) = \psi(1)\), the two expansions will be equivalent, and therefore the functions which they represent will be equivalent also.

The converse of this Proposition is equally true, viz.

If two functions are equivalent, their corresponding moduli are equal.

Among the most important applications of the above theorem, we may notice the following.

Suppose it required to determine for what forms of the function \(\phi(x)\), the following equation is satisfied, viz.

$$ \bigl\{\phi(x)\bigr\}^{n} = \phi(x). $$

Here we at once obtain for the expression of the conditions in question,

$$ \bigl\{\phi(0)\bigr\}^{n} = \phi(0),\quad
\bigl\{\phi(1)\bigr\}^{n} = \phi(1).
\tag{48} $$

Again, suppose it required to determine the conditions under which the following equation is satisfied, viz.

$$ \phi(x)\psi(x) = \chi(x). $$

The general theorem at once gives

$$ \phi(0)\psi(0) = \chi(0),\quad
\phi(1)\psi(1) = \chi(1).
\tag{49} $$

This result may also be proved by substituting for \(\phi(x)\), \(\psi(x)\), \(\chi(x)\), their expanded forms, and equating the coefficients of the resulting equation properly reduced.

## Several symbols, and the constituents {#multivariable-expansion}

All the above theorems may be extended to functions of more than one symbol. For, as different elective symbols combine with each other according to the same laws as symbols of quantity, we can first expand a given function with reference to any particular symbol which it contains, and then expand the result with reference to any other symbol, and so on in succession, the order of the expansions being quite indifferent.

Thus the given function being \(\phi(xy)\)[^comma-note] we have

$$ \phi(xy) = \phi(x0) + \bigl\{\phi(x1) - \phi(x0)\bigr\}y, $$

and expanding the coefficients with reference to \(x\), and reducing

$$ \begin{align*}
\phi(xy) = \phi(00)
 &+ \bigl\{\phi(10) - \phi(00)\bigr\}x
 +\bigl\{\phi(01) - \phi(00)\bigr\}y \\
 &+ \bigl\{\phi(11) - \phi(10) - \phi(01) + \phi(00)\bigr\}xy,
\tag{50}
\end{align*} $$

to which we may give the elegant symmetrical form

$$ \begin{align*}
\phi(xy) = \phi(00)(1 - x)(1 - y) &+ \phi(01)y(1 - x) \\
 &+ \phi(10)x(1 - y) + \phi(11)xy,
\tag{51}
\end{align*} $$

wherein we shall, in accordance with the language already employed, designate \(\phi(00)\), \(\phi(01)\), \(\phi(10)\), \(\phi(11)\), as the moduli of the function \(\phi(xy)\).

{{< fig num="4" src="/imgs/translation/boole/en/fig-expansion.svg" caption="Expanding a function of two symbols: the Universe 1 falls into four constituents that do not overlap (drawn for this edition)" alt="The Universe 1 divided into xy, x(1 − y), (1 − x)y and (1 − x)(1 − y), each with its modulus." />}}

By inspection of the above general form, it will appear that any functions of two variables are equivalent, whose corresponding moduli are all equal.

Thus the conditions upon which depends the satisfaction of the equation,

$$ \bigl\{\phi(xy)\bigr\}^{n} = \phi(xy) $$

are seen to be

$$ \begin{alignedat}{2}
\bigl\{\phi(00)\bigr\}^{n} &= \phi(00),\qquad&
\bigl\{\phi(01)\bigr\}^{n} &= \phi(01), \\
\bigl\{\phi(10)\bigr\}^{n} &= \phi(10), &
\bigl\{\phi(11)\bigr\}^{n} &= \phi(11).
\end{alignedat}
\tag{52} $$

And the conditions upon which depends the satisfaction of the equation

$$ \phi(xy)\psi(xy) = \chi(xy), $$

are

$$ \begin{alignedat}{2}
\phi(00)\psi(00) &= \chi(00),\qquad&
\phi(01)\psi(01) &= \chi(01), \\
\phi(10)\psi(10) &= \chi(10),\qquad&
\phi(11)\psi(11) &= \chi(11).
\end{alignedat}
\tag{53} $$

It is very easy to assign by induction from (47) and (51), the general form of an expanded elective function. It is evident that if the number of elective symbols is \(m\), the number of the moduli will be \(2^{m}\), and that their separate values will be obtained by interchanging in every possible way the values \(1\) and \(0\) in the places of the elective symbols of the given function. The several terms of the expansion of which the moduli serve as coefficients, will then be formed by writing for each \(1\) that recurs under the functional sign, the elective symbol \(x\), &c., which it represents, and for each \(0\) the corresponding \(1 - x\), &c., and regarding these as factors, the product of which, multiplied by the modulus from which they are obtained, constitutes a term of the expansion.

Thus, if we represent the moduli of any elective function \(\phi(xy\dots)\) by \(a_{1}\), \(a_{2}\), \(\dots, a_{r}\), the function itself, when expanded and arranged with reference to the moduli, will assume the form

$$ \phi(xy) = a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r},
\tag{54} $$

in which \(t_{1}t_{2}\dots t_{r}\) are functions of \(x\), \(y\), \(\dots\), resolved into factors of the forms \(x\), \(y\), \(\dots\) \(1 - x\), \(1 - y\), \(\dots\) &c. These functions satisfy individually the index relations

$$ t_{1}^{n} = t_{1},\quad
t_{2}^{n} = t_{2},\quad \text{\&c}.,
\tag{55} $$

and the further relations,[^typo-56]

$$ t_{1}t_{2} = 0\dots t_{1}t_{2} = 0,~\text{\&c}.,
\tag{56} $$

the product of any two of them vanishing. This will at once be inferred from inspection of the particular forms (47) and (51). Thus in the latter we have for the values of \(t_{1}\), \(t_{2}\), &c., the forms

$$ xy,\quad
x(1 - y),\quad
(1 - x)y,\quad
(1 - x)(1 - y); $$

and it is evident that these satisfy the index relation, and that their products all vanish. We shall designate \(t_{1}t_{2}\dots\) as the constituent functions of \(\phi(xy)\), and we shall define the peculiarity of the vanishing of the binary products, by saying that those functions are *exclusive*. And indeed the classes which they represent are mutually exclusive.

The sum of all the constituents of an expanded function is unity. An elegant proof of this Proposition will be obtained by expanding \(1\) as a function of any proposed elective symbols. Thus if in (51) we assume \(\phi(xy) = 1\), we have \(\phi(11) = 1\), \(\phi(10) = 1\), \(\phi(01) = 1\), \(\phi(00) = 1\), and (51) gives

$$ 1 = xy + x(1 - y) + (1 - x)y + (1 - x)(1 - y).
\tag{57} $$

It is obvious indeed, that however numerous the symbols involved, all the moduli of unity are unity, whence the sum of the constituents is unity.

## Reading and transforming elective equations {#general-interpretation}

We are now prepared to enter upon the question of the general interpretation of elective equations. For this purpose we shall find the following Propositions of the greatest service.

**Prop. 2.** If the first member of the general equation \(\phi(xy\dots) = 0\), be expanded in a series of terms, each of which is of the form \(at\), \(a\) being a modulus of the given function, then for every numerical modulus \(a\) which does not vanish, we shall have the equation

$$ at = 0, $$

and the combined interpretations of these several equations will express the full significance of the original equation.

For, representing the equation under the form

$$ a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r} = 0.
\tag{58} $$

Multiplying by \(t_{1}\) we have, by (56),

$$ a_{1}t_{1} = 0,
\tag{59} $$

whence if \(a_{1}\) is a numerical constant which does not vanish,

$$ t_{1} = 0, $$

and similarly for all the moduli which do not vanish. And inasmuch as from these constituent equations we can form the given equation, their interpretations will together express its entire significance.

Thus if the given equation were

$$ x - y = 0,\quad \text{$X$s~and~$Y$s are identical,}
\tag{60} $$

we should have \(\phi(11) = 0\), \(\phi(10) = 1\), \(\phi(01) = -1\), \(\phi(00) = 0\), so that the expansion (51) would assume the form

$$ x(1 - y) - y(1 - x) = 0, $$

whence, by the above theorem,

$$ \begin{alignat*}{2}
x(1 - y) &= 0,\qquad& \text{All~$X$s are~$Y$s,} \\
y(1 - x) &= 0, & \text{All~$Y$s are~$X$s,}
\end{alignat*} $$

results which are together equivalent to (60).

It may happen that the simultaneous satisfaction of equations thus deduced, may require that one or more of the elective symbols should vanish. This would only imply the nonexistence of a class: it may even happen that it may lead to a final result of the form

$$ 1 = 0, $$

which would indicate the nonexistence of the logical Universe. Such cases will only arise when we attempt to unite contradictory Propositions in a single equation. The manner in which the difficulty seems to be evaded in the result is characteristic.

It appears from this Proposition, that the differences in the interpretation of elective functions depend solely upon the number and position of the vanishing moduli. No change in the value of a modulus, but one which causes it to vanish, produces any change in the interpretation of the equation in which it is found. If among the infinite number of different values which we are thus permitted to give to the moduli which do not vanish in a proposed equation, any one value should be preferred, it is unity, for when the moduli of a function are all either \(0\) or \(1\), the function itself satisfies the condition

$$ \bigl\{\phi(xy\dots)\bigr\}^{n} = \phi(xy\dots), $$

and this at once introduces symmetry into our Calculus, and provides us with fixed standards for reference.

**Prop. 3.** If \(w = \phi(xy\dots)\), \(w\), \(x\), \(y\), \(\dots\) being elective symbols, and if the second member be completely expanded and arranged in a series of terms of the form \(at\), we shall be permitted to equate separately to \(0\) every term in which the modulus \(a\) does not satisfy the condition

$$ a^{n} = a, $$

and[^index-note] to leave for the value of \(w\) the sum of the remaining terms.

As the nature of the demonstration of this Proposition is quite unaffected by the number of the terms in the second member, we will for simplicity confine ourselves to the supposition of there being four, and suppose that the moduli of the two first only, satisfy the index law.

We have then

$$ w = a_{1}t_{1} + a_{2}t_{2} + a_{3}t_{3} + a_{4}t_{4},
\tag{61} $$

with the relations

$$ a_{1}^{n} = a_{1},\quad
a_{2}^{n} = a_{2}, $$

in addition to the two sets of relations connecting \(t_{1}\), \(t_{2}\), \(t_{3}\), \(t_{4}\), in accordance with (55) and (56).

Squaring (61), we have

$$ w = a_{1}t_{1} + a_{2}t_{2} + a_{3}^{2}t_{3} + a_{4}^{2}t_{4}, $$

and subtracting (61) from this,

$$ (a_{3}^{2} - a_{3})t_{3} + (a_{4}^{2} - a_{4})t_{4} = 0; $$

and it being an hypothesis, that the coefficients of these terms do not vanish, we have, by Prop. 2,

$$ t_{3} = 0,\quad
t_{4} = 0,
\tag{62} $$

whence (61) becomes

$$ w = a_{1}t_{1} + a_{2}t_{2}. $$

The utility of this Proposition will hereafter appear.

**Prop. 4.** The functions \(t_{1}t_{2}\dots t_{r}\) being mutually exclusive, we shall always have

$$ \psi(a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r})
 = \psi(a_{1})t_{1} + \psi(a_{2})t_{2} \dots + \psi(a_{r})t_{r},
\tag{63} $$

whatever may be the values of \(a_{1}a_{2}\dots a_{r}\) or the form of \(\psi\).

Let the function \(a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r}\) be represented by \(\phi(xy\dots)\), then the moduli \(a_{1}a_{2}\dots a_{r}\) will be given by the expressions

$$ \phi(11\dots),\quad
\phi(10\dots),\quad
(\dots)\ \phi(00\dots). $$

Also

$$ \begin{align*}
&\phantom{{}={}}\psi(a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r})
 = \psi\bigl\{\phi(xy\dots)\bigr\} \\
 &= \psi\bigl\{\phi(11\dots)\bigr\}xy\dots
 +\psi\bigl\{\phi(10\dots)\bigr\}x(1 - y)\dots \\
 &\qquad+ \psi\bigl\{\phi(00\dots)\bigr\}(1 - x)(1 - y)\dots \\
 &= \psi(a_{1})xy\dots + \psi(a_{2})x(1 - y)\dots + \psi(a_{r})(1 - x)(1 - y)\dots \\
 &= \psi(a_{1})t_{1} + \psi(a_{2})t_{2}\dots + \psi(a_{r})t_{r}.
\tag{64}
\end{align*} $$

It would not be difficult to extend the list of interesting properties, of which the above are examples. But those which we have noticed are sufficient for our present requirements. The following Proposition may serve as an illustration of their utility.

**Prop. 5.** Whatever process of reasoning we apply to a single given Proposition, the result will either be the same Proposition or a limitation of it.

Let us represent the equation of the given Proposition under its most general form,

$$ a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r} = 0,
\tag{65} $$

resolvable into as many equations of the form \(t = 0\) as there are moduli which do not vanish.

Now the most general transformation of this equation is

$$ \psi(a_{1}t_{1} + a_{2}t_{2} \dots + a_{r}t_{r}) = \psi(0),
\tag{66} $$

provided that we attribute to \(\psi\) a perfectly arbitrary character, allowing it even to involve new elective symbols, having *any proposed relation* to the original ones.

The development of (66) gives, by the last Proposition,

$$ \psi(a_{1})t_{1} + \psi(a_{2})t_{2}\dots + \psi(a_{r})t_{r} = \psi(0). $$

To reduce this to the general form of reference, it is only necessary to observe that since

$$ t_{1} + t_{2} \dots + t_{r} = 1, $$

we may write for \(\psi(0)\),

$$ \psi(0)(t_{1} + t_{2} \dots + t_{r}), $$

whence, on substitution and transposition,

$$ \bigl\{\psi(a_{1}) - \psi(0)\bigr\}t_{1} +
\bigl\{\psi(a_{2}) - \psi(0)\bigr\}t_{2} \dots +
\bigl\{\psi(a_{r}) - \psi(0)\bigr\}t_{r} = 0. $$

From which it appears, that if \(a\) be any modulus of the original equation, the corresponding modulus of the transformed equation will be

$$ \psi(a) - \psi(0). $$

If \(a = 0\), then \(\psi(a) - \psi(0) = \psi(0) - \psi(0) = 0\), whence there are no *new terms* in the transformed equation, and therefore there are no *new Propositions* given by equating its constituent members to \(0\).

Again, since \(\psi(a) - \psi(0)\) may vanish without \(a\) vanishing, terms may be wanting in the transformed equation which existed in the primitive. Thus some of the constituent truths of the original Proposition may entirely disappear from the interpretation of the final result.

Lastly, if \(\psi(a) - \psi(0)\) do not vanish, it must either be a numerical constant, or it must involve new elective symbols. In the former case, the term in which it is found will give

$$ t = 0, $$

which is one of the constituents of the original equation: in the latter case we shall have

$$ \bigl\{\psi(a) - \psi(0)\bigr\}t = 0, $$

in which \(t\) has a limiting factor. The interpretation of this equation, therefore, is a limitation of the interpretation of (65).

The purport of the last investigation will be more apparent to the mathematician than to the logician. As from any mathematical equation an infinite number of others may be deduced, it seemed to be necessary to shew that when the original equation expresses a logical Proposition, every member of the derived series, even when obtained by expansion under a functional sign, admits of exact and consistent interpretation.

[^fn1]: Author’s note. Although this and the following theorems have only been proved for those forms of functions which are expansible by Maclaurin’s theorem, they may be regarded as true for all forms whatever; this will appear from the applications. The reason seems to be that, as it is only through the one form of expansion that elective functions become interpretable, no conflicting interpretation is possible.

    The development of \(\phi(x)\) may also be determined thus. By the known formula for expansion in factorials,

    $$ \phi(x) = \phi(0) + \Delta\phi(0)x
        + \frac{\Delta^{2}\phi(0)}{1\cdot 2}x(x - 1) + \text{\&c}. $$

    Now \(x\) being an elective symbol, \(x(x - 1) = 0\), so that all the terms after the second, vanish. Also \(\Delta\phi(0) = \phi(1) - \phi(0)\), whence

    $$ \phi\bigl\{x = \phi(0)\bigr\} + \bigl\{\phi(1) - \phi(0)\bigr\}x. $$

    [So printed in 1847; \(\phi(x) = \phi(0) + \{\phi(1) - \phi(0)\}x\) is meant.]

    The mathematician may be interested in the remark, that this is not the only case in which an expansion stops at the second term. The expansions of the compound operative functions \(\phi\left(\dfrac{d}{dx} + x^{-1}\right)\) and \(\phi\left\{x + \left(\dfrac{d}{dx}\right)^{-1}\right\}\) are, respectively,

    $$ \phi\left(\frac{d}{dx}\right) + \phi'\left(\frac{d}{dx}\right)x^{-1}, $$

    and

    $$ \phi(x) + \phi'(x)\left(\frac{d}{dx}\right)^{-1}. $$

    See *Cambridge Mathematical Journal*, Vol. iv. p. 219.
[^typo-56]: {{< t-note "typo-56" >}} The last product should be \(t_{1}t_{3}\), or any other pair; the first is printed twice.
[^index-note]: {{< t-note "index-note" >}} The condition is to hold for every \(n\), and so for \(n = 2\). Among numbers only \(0\) and \(1\) satisfy it, which is why Boole can square the equation below and subtract.
[^boole-exp]: {{< t-note "boole-exp" >}} Now called [Boole’s expansion theorem](https://en.wikipedia.org/wiki/Boole%27s_expansion_theorem). It is much used in the design of digital circuits, often under Shannon’s name.
[^comma-note]: {{< t-note "comma-note" >}} Boole leaves out the commas: \(\phi(xy)\) is a function of the two symbols \(x\) and \(y\), not of their product, and \(\phi(10)\) is its value when \(x = 1\) and \(y = 0\). We now write \(\phi(x, y)\) and \(\phi(1, 0)\). The constituents are cells of the same kind that Venn drew in [his diagrams](/translations/venn-diagrams-1880/possibilities/).
