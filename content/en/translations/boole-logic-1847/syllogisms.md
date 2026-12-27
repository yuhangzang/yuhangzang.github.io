---
title: "Of Syllogisms"
description: "Every valid mood comes from two equations by striking out the middle term, and some that Aristotle’s rules cannot reach."
weight: 105
book_number: "5"
---

## The old logic in brief {#abstract}

A [Syllogism](https://en.wikipedia.org/wiki/Syllogism) consists of three Propositions, the last of which, called the conclusion, is a logical consequence of the two former, called the premises; *e.g.*[^carroll-counters]

| Part | Proposition |
| :--- | :--- |
| **Premises** | All \(Y\)s are \(X\)s.<br>All \(Z\)s are \(Y\)s. |
| **Conclusion** | All \(Z\)s are \(X\)s. |

Every syllogism has three and only three terms, whereof that which is the subject of the conclusion is called the *minor* term, the predicate of the conclusion, the *major* term, and the remaining term common to both premises, the middle term. Thus, in the above formula, \(Z\) is the minor term, \(X\) the major term, \(Y\) the middle term.

The figure of a syllogism consists in the situation of the middle term with respect to the terms of the conclusion. The varieties of figure are exhibited in the annexed scheme.

| 1st Fig. | 2nd Fig. | 3rd Fig. | 4th Fig. |
| :---: | :---: | :---: | :---: |
| \(YX\) | \(XY\) | \(YX\) | \(XY\) |
| \(ZY\) | \(ZY\) | \(YZ\) | \(YZ\) |
| \(ZX\) | \(ZX\) | \(ZX\) | \(ZX\) |

When we designate the three propositions of a syllogism by their usual symbols (\(A\), \(E\), \(I\), \(O\)), and in their actual order, we are said to determine the mood of the syllogism. Thus the syllogism given above, by way of illustration, belongs to the mood \(AAA\) in the first figure.

The moods of all syllogisms commonly received as valid, are represented by the vowels in the following mnemonic verses.[^mnemonic]

Fig. 1.—bArbArA, cElArEnt, dArII, fErIO que prioris.

Fig. 2.—cEsArE, cAmEstrEs, fEstInO, bArOkO, secundæ.

Fig. 3.—Tertia dArAptI, dIsAmIs, dAtIsI, fElAptOn, bOkArdO, fErIsO, habet: quarta insuper addit.

Fig. 4.—brAmAntIp, cAmEnEs, dImArIs, fEsApO, frEsIsOn.

## Eliminating the middle term {#elimination-method}

The equation by which we express any Proposition concerning the classes \(X\) and \(Y\), is an equation between the symbols \(x\) and \(y\), and the equation by which we express any Proposition concerning the classes \(Y\) and \(Z\), is an equation between the symbols \(y\) and \(z\). If from two such equations we eliminate \(y\), the result, if it do not vanish, will be an equation between \(x\) and \(z\), and will be interpretable into a Proposition concerning the classes \(X\) and \(Z\). And it will then constitute the third member, or Conclusion, of a Syllogism, of which the two given Propositions are the premises.

The result of the elimination of \(y\) from the equations

$$ \begin{alignedat}{2}
ay &+ b &&= 0, \\
a'y &+ b' &&= 0,
\end{alignedat}
\tag{14} $$

is the equation

$$ ab' - a'b = 0.
\tag{15} $$

Now the equations of Propositions being of the first order with reference to each of the variables involved, all the cases of elimination which we shall have to consider, will be reducible to the above case, the constants \(a\), \(b\), \(a'\), \(b'\), being replaced by functions of \(x\), \(z\), and the auxiliary symbol \(v\).

As to the choice of equations for the expression of our premises, the only restriction is, that the equations must not *both* be of the form \(ay = 0\), for in such cases elimination would be impossible. When both equations are of this form, it is necessary to solve one of them, and it is indifferent which we choose for this purpose. If that which we select is of the form \(xy = 0\), its solution is

$$ y = v(1 - x),
\tag{16} $$

if of the form \((1 - x)y = 0\), the solution will be

$$ y = vx,
\tag{17} $$

and these are the only cases which can arise. The reason of this exception will appear in the sequel.

For the sake of uniformity we shall, in the expression of particular propositions, confine ourselves to the forms

$$ \begin{alignat*}{2}
vx &= vy, &&\text{Some~$X$s are~$Y$s,} \\
vx &= v(1 - y),\quad&&\text{Some~$X$s are not~$Y$s.}
\end{alignat*} $$

These have a closer analogy with (16) and (17), than the other forms which might be used.

Between the forms about to be developed, and the Aristotelian canons, some points of difference will occasionally be observed, of which it may be proper to forewarn the reader.

To the right understanding of these it is proper to remark, that the essential structure of a Syllogism is, in some measure, arbitrary. Supposing the order of the premises to be fixed, and the distinction of the major and the minor term to be thereby determined, it is purely a matter of choice which of the two shall have precedence in the Conclusion. Logicians have settled this question in favour of the minor term, but it is clear, that this is a convention. Had it been agreed that the major term should have the first place in the conclusion, a logical scheme might have been constructed, less convenient in some cases than the existing one, but superior in others. What it lost in *barbara*, it would gain in *bramantip*. Convenience is *perhaps* in favour of the adopted arrangement,[^fn1] but it is to be remembered that it is *merely* an arrangement.

Now the method we shall exhibit, not having reference to one scheme of arrangement more than to another, will always give the more general conclusion, regard being paid only to its abstract lawfulness, considered as a result of pure reasoning. And therefore we shall sometimes have presented to us the spectacle of conclusions, which a logician would pronounce informal, but never of such as a reasoning being would account false.

The Aristotelian canons, however, beside restricting the *order* of the terms of a conclusion, limit their nature also;—and this limitation is of more consequence than the former. We may, by a change of figure, replace the particular conclusion of *bramantip* by the general conclusion of *barbara*; but we cannot thus reduce to rule such inferences, as

$$ \text{Some not-$X$s are not~$Y$s.} $$

Yet there are cases in which such inferences may lawfully be drawn, and in unrestricted argument they are of frequent occurrence. Now if an inference of this, or of any other kind, is lawful in itself, it will be exhibited in the results of our method.

We may by restricting the canon of interpretation confine our expressed results within the limits of the scholastic logic; but this would only be to restrict ourselves to the use of a part of the conclusions to which our analysis entitles us.

The classification we shall adopt will be purely mathematical, and we shall afterwards consider the logical arrangement to which it corresponds. It will be sufficient, for reference, to name the premises and the Figure in which they are found.

## Four mathematical classes {#four-classes}

### Class 1st.—Forms in which *v* does not enter. {#class-1}

Those which admit of an inference are \(AA\), \(EA\), Fig. 1; \(AE\), \(EA\), Fig. 2; \(AA\), \(AE\), Fig. 4.

Ex. \(AA\), Fig. 1, and, by mutation of premises (change of order), \(AA\), Fig. 4.

$$ \begin{alignat*}{4}
&\text{All~$Y$s are~$X$s,}\qquad&
y(1 - x) &= 0,\qquad&& \text{or }& (1 - x) y &= 0, \\
&\text{All~$Z$s are~$Y$s,} &
z(1 - y) &= 0, &&\text{or }& zy - z &= 0.
\end{alignat*} $$

Eliminating \(y\) by (13)[^err-eq13] we have

$$ \begin{gather*}
z(1 - x) = 0, \\
\therefore\ \text{All~$Z$s are~$X$s.}
\end{gather*} $$

A convenient mode of effecting the elimination, is to write the equation of the premises, so that \(y\) shall appear only as a factor of one member in the first equation, and only as a factor of the opposite member in the second equation, and then to multiply the equations, omitting the \(y\). This method we shall adopt.

{{< fig num="3" src="/imgs/translation/boole/en/fig-syllogism.svg" caption="Eliminating the middle term y: Barbara and Celarent (drawn for this edition)" alt="A flow chart in which the equations of the two premises lose the common term y and give the conclusion." />}}

{{< boole-syllogism >}}

Ex. \(AE\), Fig. 2, and, by mutation of premises, \(EA\), Fig. 2.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(X\)s are \(Y\)s | \(x(1 - y) = 0\) | \(x = xy\) |
| No \(Z\)s are \(Y\)s | \(zy = 0\) | \(zy = 0\) |
| **Eliminating \(y\)** | — | \(zx = 0\) |

The only case in which there is no inference is \(AA\), Fig. 2,

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(X\)s are \(Y\)s | \(x(1 - y) = 0\) | \(x = xy\) |
| All \(Z\)s are \(Y\)s | \(z(1 - y) = 0\) | \(zy = z\) |
| **Eliminating \(y\)** | — | \(xz = xz\) |

### Class 2nd.—When *v* is introduced by the solution of an equation. {#class-2}

The lawful cases directly or indirectly[^fn2] determinable by the Aristotelian Rules are \(AE\), Fig. 1; \(AA\), \(AE\), \(EA\), Fig. 3; \(EA\), Fig. 4.

The lawful cases not so determinable, are \(EE\), Fig. 1; \(EE\), Fig. 2; \(EE\), Fig. 3; \(EE\), Fig. 4.

Ex. \(AE\), Fig. 1, and, by mutation of premises, \(EA\), Fig. 4.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(Y\)s are \(X\)s | \(y(1 - x) = 0\) | \(y = vx \quad (*)\) |
| No \(Z\)s are \(Y\)s | \(zy = 0\) | \(0 = zy\) |
| **Eliminating \(y\)** | — | \(0 = vzx\) |

The reason why we cannot interpret \(vzx = 0\) into Some \(Z\)s are not-\(X\)s, is that by the very terms of the first equation (a)\ the interpretation of \(vx\) is fixed, as Some \(X\)s; \(v\) is regarded as the representative of Some, only with reference to the class \(X\).

For the reason of our employing a solution of one of the primitive equations, see the remarks on (16) and (17). Had we solved the second equation instead of the first, we should have had

$$ \begin{gather*}
\begin{aligned}
(1 - x)y &= 0, \\
v(1 - z) &= y,\qquad (a) \\
v(1 - z)(1 - x) &= 0,\qquad (b)
\end{aligned} \\
\therefore\ \text{Some not-$Z$s are~$X$s.}
\end{gather*} $$

Here it is to be observed, that the second equation (a) fixes the meaning of \(v(1 - z)\), as Some not-\(Z\)s. The full meaning of the result (b) is, that all the not-\(Z\)s which are found in the class \(Y\) are found in the class \(X\), and it is evident that this could not have been expressed in any other way.

Ex. 2. \(AA\), Fig. 3.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(Y\)s are \(X\)s | \(y(1 - x) = 0\) | \(y = vx\) |
| All \(Y\)s are \(Z\)s | \(y(1 - z) = 0\) | \(0 = y(1 - z)\) |
| **Eliminating \(y\)** | — | \(0 = vx(1 - z)\) |

Had we solved the second equation, we should have had as our result, Some \(Z\)s are \(X\)s. The form of the final equation particularizes what \(X\)s or what \(Z\)s are referred to, and this remark is general.

The following, \(EE\), Fig. 1, and, by mutation, \(EE\), Fig. 4, is an example of a lawful case not determinable by the Aristotelian Rules.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| No \(Y\)s are \(X\)s | \(xy = 0\) | \(0 = xy\) |
| No \(Z\)s are \(Y\)s | \(zy = 0\) | \(y = v(1 - z)\) |
| **Eliminating \(y\)** | — | \(0 = v(1 - z)x\) |

### Class 3rd.—When *v* is met with in one of the equations, but not introduced by solution. {#class-3}

The lawful cases determinable *directly* or *indirectly* by the Aristotelian Rules, are \(AI\), \(EI\), Fig. 1; \(AO\), \(EI\), \(OA\), \(IE\), Fig. 2; \(AI\), \(AO\), \(EI\), \(EO\), \(IA\), \(IE\), \(OA\), \(OE\), Fig. 3; \(IA\), \(IE\), Fig. 4.

Those not so determinable are \(OE\), Fig. 1; \(EO\), Fig. 4.

The cases in which no inference is possible, are \(AO\), \(EO\), \(IA\), \(IE\), \(OA\), Fig. 1; \(AI\), \(EO\), \(IA\), \(OE\), Fig. 2; \(OA\), \(OE\), \(AI\), \(EI\), \(AO\), Fig. 4.

Ex. 1. \(AI\), Fig. 1, and, by mutation, \(IA\), Fig. 4.

| Proposition | Set out for elimination |
| :--- | :--- |
| All \(Y\)s are \(X\)s | \(y(1 - x) = 0\) |
| Some \(Z\)s are \(Y\)s | \(vz = vy\) |
| **Eliminating \(y\)** | \(vz(1 - x) = 0\) |

Ex. 2. \(AO\), Fig. 2, and, by mutation, \(OA\), Fig. 2.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(X\)s are \(Y\)s | \(x(1 - y) = 0\) | \(x = xy\) |
| Some \(Z\)s are not \(Y\)s | \(vz = v(1 - y)\) | \(vy = v(1 - z)\) |
| **Eliminating \(y\)** | — | \(vx = vx(1 - z)\), *i.e.* \(vxz = 0\) |

The interpretation of \(vz\) as Some \(Z\)s, is implied, it will be observed, in the equation \(vz = v(1 - y)\) considered as representing the proposition Some \(Z\)s are not \(Y\)s.

The cases not determinable by the Aristotelian Rules are \(OE\), Fig. 1, and, by mutation, \(EO\), Fig. 4.

| Proposition | Set out for elimination |
| :--- | :--- |
| Some \(Y\)s are not \(X\)s | \(vy = v(1 - x)\) |
| No \(Z\)s are \(Y\)s | \(0 = zy\) |
| **Eliminating \(y\)** | \(0 = v(1 - x)z\) |

The equation of the first premiss here permits us to interpret \(v(1 - x)\), but it does not enable us to interpret \(vz\).

Of cases in which no inference is possible, we take as examples—

\(AO\), Fig. 1, and, by mutation, \(OA\), Fig. 4.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(Y\)s are \(X\)s | \(y(1 - x) = 0\) | \(y(1 - x) = 0\) |
| Some \(Z\)s are not \(Y\)s | \(vz = v(1 - y) \quad (*)\) | \(v(1 - z) = vy\) |
| **Eliminating \(y\)** | — | \(v(1 - z)(1 - x) = 0 \quad (\dag)\) |

since the auxiliary equation in this case is \(v(1 - z) = 0\).

Practically it is not necessary to perform this reduction, but it is satisfactory to do so. The equation (a), it is seen, defines \(vz\) as Some \(Z\)s, but it does not define \(v(1 - z)\), so that we might stop at the result of elimination (b), and content ourselves with saying, that it is not interpretable into a relation between the classes \(X\) and \(Z\).

Take as a second example \(AI\), Fig. 2, and, by mutation, \(IA\), Fig. 2.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| All \(X\)s are \(Y\)s | \(x(1 - y) = 0\) | \(x = xy\) |
| Some \(Z\)s are \(Y\)s | \(vz = vy\) | \(vy = vz\) |
| **Eliminating \(y\)** | — | \(vx = vxz\), *i.e.* \(v(1 - z)x = 0\) |

the auxiliary equation in this case being \(v(1 - z)= 0\).

Indeed in every case in this class, in which no inference is possible, the result of elimination is reducible to the form \(0 = 0\). Examples therefore need not be multiplied.

### Class 4th.—When *v* enters into both equations. {#class-4}

No inference is possible in any case, but there exists a distinction among the unlawful cases which is peculiar to this class. The two divisions are,

1st. When the result of elimination is reducible by the auxiliary equations to the form \(0 = 0\). The cases are \(II\), \(OI\), Fig. 1; \(II\), \(OO\), Fig. 2; \(II\), \(IO\), \(OI\), \(OO\), Fig. 3; \(II\), \(IO\), Fig. 4.

2nd. When the result of elimination is not reducible by the auxiliary equations to the form \(0 = 0\).

The cases are \(IO\), \(OO\), Fig. 1; \(IO\), \(OI\), Fig. 2; \(OI\), \(OO\), Fig. 4.

Let us take as an example of the former case, \(II\), Fig. 3.[^err-fig3]

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| Some \(X\)s are \(Y\)s | \(vx = vy\) | \(vx = vy\) |
| Some \(Z\)s are \(Y\)s | \(v'z = v'y\) | \(v'y = v'z\) |
| **Eliminating \(y\)** | — | \(vv'x = vv'z\) |

Now the auxiliary equations \(v(1 - x) = 0\), \(v'(1 - z) = 0\), give

$$ vx = v,\quad v'z = v'. $$

Substituting we have

$$ \begin{align*}
vv' &= vv', \\
\therefore 0 &= 0.
\end{align*} $$

As an example of the latter case, let us take \(IO\), Fig. 1.

| Proposition | Equation | Set out for elimination |
| :--- | :--- | :--- |
| Some \(Y\)s are \(X\)s | \(vy = vx\) | \(vy = vx\) |
| Some \(Z\)s are not \(Y\)s | \(v'z = v'(1 - y)\) | \(v'(1 - z) = v'y\) |
| **Eliminating \(y\)** | — | \(vv'(1 - z) = vv'x\) |

Now the auxiliary equations being \(v(1 - x) = 0\), \(v'(1 - z) = 0\), the above reduces to \(vv' = 0\). It is to this form that all similar cases are reducible. Its interpretation is, that the classes \(v\) and \(v'\) have no common member, as is indeed evident.

## What the classes mean in logic {#logical-correspondence}

The above classification is purely founded on mathematical distinctions. We shall now inquire what is the logical division to which it corresponds.

The lawful cases of the first class comprehend all those in which, from two universal premises, a universal conclusion may be drawn. We see that they include the premises of *barbara* and *celarent* in the first figure, of *cesare* and *camestres* in the second, and of *bramantip* and *camenes* in the fourth. The premises of *bramantip* are included, because they admit of an universal conclusion, although not in the same figure.

The lawful cases of the second class are those in which a particular conclusion only is deducible from two universal premises.

The lawful cases of the third class are those in which a conclusion is deducible from two premises, one of which is universal and the other particular.

The fourth class has no lawful cases.

Among the cases in which no inference of any kind is possible, we find six in the fourth class distinguishable from the others by the circumstance, that the result of elimination does not assume the form \(0 = 0\). The cases are

| First pair | Second pair | Third pair |
| :--- | :--- | :--- |
| Some \(Y\)s are \(X\)s<br>Some \(Z\)s are not \(Y\)s | Some \(Y\)s are not \(X\)s<br>Some \(Z\)s are not \(Y\)s | Some \(X\)s are \(Y\)s<br>Some \(Z\)s are not \(Y\)s |

and the three others which are obtained by mutation of premises.

It might be presumed that some logical peculiarity would be found to answer to the mathematical peculiarity which we have noticed, and in fact there exists a very remarkable one. If we examine each pair of premises in the above scheme, we shall find that there *is virtually* no middle term, **i.e.* no medium of comparison*, in any of them. Thus, in the first example, the individuals spoken of in the first premiss are asserted to belong to the class \(Y\), but those spoken of in the second premiss are *virtually* asserted to belong to the class not-\(Y\): nor can we by any lawful transformation or conversion alter this state of things. The comparison will still be made with the class \(Y\) in one premiss, and with the class not-\(Y\) in the other.

Now in every case beside the above six, there will be found a middle term, either expressed or implied. I select two of the most difficult cases.

In \(AO\), Fig. 1, viz.

$$ \begin{align*}
&\text{All~$Y$s are~$X$s,} \\
&\text{Some~$Z$s are not~$Y$s,}
\end{align*} $$

we have, by *negative conversion* of the first premiss,

$$ \begin{align*}
&\text{All not-$X$s are not-$Y$s,} \\
&\text{Some~$Z$s are not~$Y$s,}
\end{align*} $$

and the middle term is now seen to be not-\(Y\).

Again, in \(EO\), Fig. 1,

$$ \begin{align*}
&\text{No~$Y$s are~$X$s,} \\
&\text{Some~$Z$s are not~$Y$s,}
\end{align*} $$

a proved conversion of the first premiss (see *[Conversion of Propositions](../conversion/)*), gives

$$ \begin{align*}
&\text{All~$X$s are not-$Y$s,} \\
&\text{Some~$Z$s are not-$Y$s,}
\end{align*} $$

and the middle term, the true medium of comparison, is plainly not-\(Y\), although as the not-\(Y\)s in the one premiss *may be* different from those in the other, no conclusion can be drawn.

The mathematical condition in question, therefore,—the irreducibility of the final equation to the form \(0 = 0\),—adequately represents the logical condition of there being no middle term, or common medium of comparison, in the given premises.

I am not aware that the distinction occasioned by the presence or absence of a middle term, in the strict sense here understood, has been noticed by logicians before. The distinction, though real and deserving attention, is indeed by no means an obvious one, and it would have been unnoticed in the present instance but for the peculiarity of its mathematical expression.

What appears to be novel in the above case is the proof of the existence of combinations of premises in which there is absolutely no medium of comparison. When such a medium of comparison, or true middle term, does exist, the condition that its quantification in both premises together shall exceed its quantification as a single whole, has been ably and clearly shewn by Professor De Morgan to be necessary to lawful inference (*Cambridge Memoirs*, Vol. viii. Part 3). And this is undoubtedly the true principle of the Syllogism, viewed from the standing-point of Arithmetic.

I have said that it would be possible to impose conditions of interpretation which should restrict the results of this calculus to the Aristotelian forms. Those conditions would be,

1st. That we should agree not to interpret the forms \(v(1 - x)\), \(v(1 - z)\).

2ndly. That we should agree to reject every interpretation in which the order of the terms should violate the Aristotelian rule.

Or, instead of the second condition, it might be agreed that, the conclusion being determined, the order of the premises should, if necessary, be changed, so as to make the syllogism formal.

From the *general* character of the system it is indeed plain, that it may be made to represent any conceivable scheme of logic, by imposing the conditions proper to the case contemplated.

## One form for every case, and a theorem {#general-forms-and-theorems}

We have found it, in a certain class of cases, to be necessary to replace the two equations expressive of universal Propositions, by their solutions; and it may be proper to remark, that it would have been allowable in all instances to have done this,[^fn3] so that every case of the Syllogism, without exception, might have been treated by equations comprised in the general forms

$$ \begin{alignat*}{3}
y &= vx, &&\text{or} & y - vx &= 0,
\tag{A} \\
 y &= v(1 - x),\qquad&&\text{or}\quad & y + vx - v &= 0,
\tag{E} \\
vy &= vx, &&& vy - vx &= 0,
\tag{I} \\
vy &= v(1 - x), &&& vy + vx - v &= 0.
\tag{O}
\end{alignat*} $$

Perhaps the system we have actually employed is better, as distinguishing the cases in which \(v\) only *may* be employed, from those in which it *must*. But for the demonstration of certain general properties of the Syllogism, the above system is, from its simplicity, and from the mutual analogy of its forms, very convenient. We shall apply it to the following theorem.[^fn4]

Given the three propositions of a Syllogism, prove that there is but one order in which they can be legitimately arranged, and determine that order.

All the forms above given for the expression of propositions, are particular cases of the general form,

$$ a + bx + cy = 0. $$

Assume then for the premises of the given syllogism, the equations

$$ \begin{alignat*}{3}
a &+ bx &&+ cy &&= 0,
\tag{18} \\
a' &+ b'z &&+ c'y &&= 0,
\tag{19}
\end{alignat*} $$

then, eliminating \(y\), we shall have for the conclusion

$$ ac' - a'c + bc'x - b'cz = 0.
\tag{20} $$

Now taking this as one of our premises, and either of the original equations, suppose (18), as the other, if by elimination of a common term \(x\), between them, we can obtain a result equivalent to the remaining premiss (19), it will appear that there are more than one order in which the Propositions may be lawfully written; but if otherwise, one arrangement only is lawful.

Effecting then the elimination, we have

$$ bc(a' + b'z + c'y) = 0,
\tag{21} $$

which is equivalent to (19) multiplied by a factor \(bc\). Now on examining the value of this factor in the equations \(A\), \(E\), \(I\), \(O\), we find it in each case to be \(v\) or \(-v\). But it is evident, that if an equation expressing a given Proposition be multiplied by an extraneous factor, derived from another equation, its interpretation will either be limited or rendered impossible. Thus there will either be no result at all, or the result will be a *limitation* of the remaining Proposition.

If, however, one of the original equations were

$$ x = y,\quad\text{or}\quad x - y = 0, $$

the factor \(bc\) would be \(-1\), and would *not* limit the interpretation of the other premiss. Hence if the first member of a syllogism should be understood to represent the double proposition All \(X\)s are \(Y\)s, and All \(Y\)s are \(X\)s, it would be indifferent in what order the remaining Propositions were written.

A more general form of the above investigation would be, to express the premises by the equations

$$ \begin{alignat*}{4}
a &+ bx &&+ cy &&+ dxy &&= 0,
\tag{22} \\
a' &+ b'z &&+ c'y &&+ d'zy &&= 0.
\tag{23}
\end{alignat*} $$

After the double elimination of \(y\) and \(x\) we should find

$$ (bc - ad)(a' + b'z + c'y + d'zy) = 0; $$

and it would be seen that the factor \(bc - ad\) must in every case either vanish or express a limitation of meaning.

The determination of the order of the Propositions is sufficiently obvious.

[^fn1]: Author’s note. The contrary view was maintained by [Hobbes](https://en.wikipedia.org/wiki/Thomas_Hobbes). The question is very fairly discussed in [Hallam](https://en.wikipedia.org/wiki/Henry_Hallam)’s *Introduction to the Literature of Europe*, vol. iii. p. 309. In the rhetorical use of Syllogism, the advantage appears to rest with the rejected form.
[^fn2]: Author’s note. We say *directly* or *indirectly*, mutation or conversion of premises being in some instances required. Thus, \(AE\) (fig. 1) is resolvable by *fesapo* (fig. 4), or by *ferio* (fig. 1). Aristotle and his followers rejected the fourth figure as only a modification of the first, but this being a mere question of form, either scheme may be termed Aristotelian.
[^fn3]: Author’s note. It may be satisfactory to illustrate this statement by an example. In *barbara*, we should have

    | Proposition | Equation |
    | :--- | :--- |
    | All \(Y\)s are \(X\)s | \(y = vx\) |
    | All \(Z\)s are \(Y\)s | \(z = v'y\) |
    | **Eliminating \(y\)** | \(z = vv'x\) |
    | Therefore, All \(Z\)s are \(X\)s. | |

    Or, we may multiply the resulting equation by \(1 - x\), which gives

    $$ z(1 - x) = 0, $$

    whence the same conclusion, All \(Z\)s are \(X\)s.

    Some additional examples of the application of the system of equations in the text to the demonstration of general theorems, may not be inappropriate.

    Let \(y\) be the term to be eliminated, and let \(x\) stand indifferently for either of the other symbols, then each of the equations of the premises of any given syllogism may be put in the form

    $$ ay + bx = 0,
      \qquad (\alpha) $$

    if the premiss is affirmative, and in the form

    $$ ay + b(1 - x) = 0,
      \qquad (\beta) $$

    if it is negative, \(a\) and \(b\) being either constant, or of the form \(\pm v\). To prove this in detail, let us examine each kind of proposition, making \(y\) successively subject and predicate.

    $$ \begin{alignat*}{2}
    A,\ &\text{All~$Y$s are~$X$s,} & y - vx &= 0,
        \qquad (\gamma) \\
           &\text{All~$X$s are~$Y$s,} & x - vy &= 0,
        \qquad (\delta) \\
        E,\ &\text{No~$Y$s are~$X$s,}  & xy &= 0, \\
           &\text{No~$X$s are~$Y$s,}  & y - v(1 - x) &= 0,
        \qquad (\varepsilon) \\
        I,\ &\text{Some~$X$s are~$Y$s,} && \\
           &\text{Some~$Y$s are~$X$s,} &vx - vy &= 0,
        \qquad (\zeta) \\
        O,\ &\text{Some~$Y$s are not~$X$s,}\qquad& vy - v(1 - x) &= 0,
        \qquad (\eta) \\
           &\text{Some~$X$s are not~$Y$s,} &      vx &= v(1 - y), \\
           && \therefore vy - v(1 - x) &= 0.
        \qquad (\theta)
    \end{alignat*} $$

    The affirmative equations \((\gamma)\), \((\delta)\) and \((\zeta)\), belong to \((\alpha)\), and the negative equations \((\varepsilon)\), \((\eta)\) and \((\theta)\), to \((\beta)\). It is seen that the two last negative equations are alike, but there is a difference of interpretation. In the former

    $$ v(1 - x) = \text{Some not-$X$s,} $$

    in the latter,

    $$ v(1 - x) = 0. $$

    The utility of the two general forms of reference, \((\alpha)\) and \((\beta)\), will appear from the following application.

    1st. *A conclusion drawn from two affirmative propositions* is itself affirmative.

    By \((\alpha)\) we have for the given propositions,

    $$ \begin{alignat*}{2}
    ay  &+ bx  &&= 0, \\
        a'y &+ b'z &&= 0,
    \end{alignat*} $$

    and eliminating

    $$ ab'z - a'bx = 0, $$

    which is of the form \((\alpha)\). Hence, if there is a conclusion, it is affirmative.

    2nd. *A conclusion drawn from an affirmative and a negative proposition is negative.*

    By \((\alpha)\) and \((\beta)\), we have for the given propositions

    $$ \begin{align*}
    ay + bx &= 0, \\
        a'y + b'(1 - z) &= 0, \\
        \therefore\ a'bx - ab'(1 - z) &= 0,
    \end{align*} $$

    which is of the form \((\beta)\). Hence the conclusion, if there is one, is negative.

    3rd. *A conclusion drawn from two negative premises will involve a negation,   (not-\(X\), not-\(Z\)) in both subject and predicate, and will therefore be inadmissible in   the Aristotelian system, though just in itself.*

    For the premises being

    $$ \begin{alignat*}{2}
    ay &+ b (1 - x) &&= 0, \\
        a'y &+ b'(1 - z) &&= 0,
    \end{alignat*} $$

    the conclusion will be

    $$ ab'(1 - z) - a'b(1 - x) = 0, $$

    which is only interpretable into a proposition that has a negation in each term.

    4th. *Taking into account those syllogisms only, in which the conclusion is the   most general, that can be deduced from the premises,—if, in an Aristotelian   syllogism, the minor premises be changed in quality (from affirmative to negative   or from negative to affirmative), whether it be changed in quantity or not, no conclusion   will be deducible in the same figure.*

    An Aristotelian proposition does not admit a term of the form not-\(Z\) in the subject,—Now on changing the quantity [so printed; “quality” is meant] of the minor proposition of a syllogism, we transfer it from the general form

    $$ \begin{align*}
    ay + bz &= 0,
    \end{align*} $$

    to the general form

    $$ \begin{align*}
    a'y + b'(1 - z) &= 0,
    \end{align*} $$

    see \((\alpha)\) *and* \((\beta)\), or *vice versâ*. And therefore, in the equation of the conclusion, there will be a change from \(z\) to \(1 - z\), or *vice versâ*. But this is equivalent to the change of \(Z\) into not-\(Z\), or not-\(Z\) into \(Z\). Now the subject of the original conclusion must have involved a \(Z\) and not a not-\(Z\), therefore the subject of the new conclusion will involve a not-\(Z\), and the conclusion will not be admissible in the Aristotelian forms, except by conversion, which would render necessary a change of Figure.

    Now the conclusions of this calculus are always the most general that can be drawn, and therefore the above demonstration must not be supposed to extend to a syllogism, in which a particular conclusion is deduced, when a universal one is possible. This is the case with *bramantip* only, among the Aristotelian forms, and therefore the transformation of *bramantip* into *camenes*, and *vice versâ*, is the case of restriction contemplated in the preliminary statement of the theorem.

    5th. *If for the minor premiss of an Aristotelian syllogism, we substitute its contradictory,   no conclusion is deducible in the same figure.*

    It is here only necessary to examine the case of *bramantip*, all the others being determined by the last proposition.

    On changing the minor of *bramantip* to its contradictory, we have \(AO\), Fig. 4, and this admits of no legitimate inference.

    Hence the theorem is true without exception. Many other general theorems may in like manner be proved.
[^fn4]: Author’s note. This elegant theorem was communicated by the Rev. [Charles Graves](https://en.wikipedia.org/wiki/Charles_Graves_(bishop)), Fellow and Professor of Mathematics in Trinity College, Dublin, to whom the Author desires further to record his grateful acknowledgments for a very judicious examination of the former portion of this work, and for some new applications of the method. The following example of Reduction *ad impossibile* is among the number:

    | Mood | Proposition | Equation |
    | :--- | :--- | :--- |
    | Reducend Mood, *baroko* | All \(X\)s are \(Y\)s | \(1 - y = v'(1 - x)\) |
    | | Some \(Z\)s are not \(Y\)s | \(vz = v(1 - y)\) |
    | | Some \(Z\)s are not \(X\)s | \(vz = vv'(1 - x)\) |
    | Reduct Mood, *barbara* | All \(X\)s are \(Y\)s | \(1 - y = v'(1 - x)\) |
    | | All \(Z\)s are \(X\)s | \(z(1 - x) = 0\) |
    | | All \(Z\)s are \(Y\)s | \(z(1 - y) = 0\) |

    The conclusion of the reduct mood is seen to be the contradictory of the suppressed minor premiss. Whence, &c. It may just be remarked that the mathematical test of contradictory propositions is, that on eliminating one elective symbol between their equations, the other elective symbol vanishes. The *ostensive* reduction of *baroko* and *bokardo* involves no difficulty.

    Professor Graves suggests the employment of the equation \(x = vy\) for the primary expression of the Proposition All \(X\)s are \(Y\)s, and remarks, that on multiplying both members by \(1 - y\), we obtain \(x(1 - y) = 0\), the equation from which we set out in the text, and of which the previous one is a solution.
[^carroll-counters]: {{< t-note "carroll-counters" >}} Lewis Carroll made a game of the same reasoning, with [counters on a little board](/translations/carroll-achilles-1895/syllogisms/).
[^mnemonic]: {{< t-note "mnemonic" >}} The capital vowels give the three propositions of each mood: b**A**rb**A**r**A** is \(AAA\), c**E**l**A**r**E**nt is \(EAE\), and so on. Some of the consonants tell how to reduce a mood to the first figure. *prioris*, *secundæ*, *tertia*, *quarta*: of the first, second, third and fourth figure. Two vowels misprinted in 1847 (*fEstIno*, *fEsapO*) are corrected.
[^err-eq13]: {{< t-note "err-eq13" >}} So printed; equation (15) is meant.
[^err-fig3]: {{< t-note "err-fig3" >}} As written, with \(Y\) second in both premises, the pair stands in the second figure. Since \(I\) converts simply, the equations are the same in every figure and the argument holds.
