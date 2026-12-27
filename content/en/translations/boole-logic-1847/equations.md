---
title: "Of the Solution of Elective Equations"
description: "How to solve any elective equation for any symbol, how to read 0/0 and 1/0, and a proof of the method of indeterminate multipliers."
weight: 108
book_number: "8"
---

## Particular examples {#particular-examples}

In whatever way an elective symbol, considered as unknown, may be involved in a proposed equation, it is possible to assign its complete value in terms of the remaining elective symbols considered as known. It is to be observed of such equations, that from the very nature of elective symbols, they are necessarily linear, and that their solutions have a very close analogy with those of linear differential equations, arbitrary elective symbols in the one, occupying the place of arbitrary constants in the other. The method of solution we shall in the first place illustrate by particular examples, and, afterwards, apply to the investigation of general theorems.

Given \((1 - x)y = 0\), (All \(Y\)s are \(X\)s), to determine \(y\) in terms of \(x\).

As \(y\) is a function of \(x\), we may assume \(y = vx + v'(1 - x)\), (such being the expression of an arbitrary function of \(x\)), the moduli \(v\) and \(v'\) remaining to be determined. We have then

$$ (1 - x)\bigl\{vx + v'(1 - x)\bigr\} = 0, $$

or, on actual multiplication,

$$ v'(1 - x) = 0; $$

that this may be generally true, without imposing any restriction upon \(x\), we must assume \(v' = 0\), and there being no condition to limit \(v\), we have

$$ y = vx.
\tag{67} $$

This is the complete solution of the equation. The condition that \(y\) is an elective symbol requires that \(v\) should be an elective symbol also (since it must satisfy the index law), its interpretation in other respects being arbitrary.

Similarly the solution of the equation, \(xy = 0\), is

$$ y = v(1 - x).
\tag{68} $$

Given \((1 - x)zy = 0\), (All \(Y\)s which are \(Z\)s are \(X\)s), to determine \(y\).

As \(y\) is a function of \(x\) and \(z\), we may assume

$$ y = v(1 - x) (1 - z) + v'(1 - x)z + v''x(1 - z) + v'''zx. $$

And substituting, we get

$$ v'(1 - x)z = 0, $$

whence \(v' = 0\). The complete solution is therefore

$$ y = v(1 - x)(1 - z) + v''x(1 - z) + v'''xz,
\tag{69} $$

\(v'\), \(v''\), \(v'''\), being arbitrary elective symbols[^typo-v], and the rigorous interpretation of this result is, that Every \(Y\) is *either* a not-\(X\) and not-\(Z\), or an \(X\) and not-\(Z\), or an \(X\) and \(Z\).

It is deserving of note that the above equation may, in consequence of its linear form, be solved by adding the two particular solutions with reference to \(x\) and \(z\); and replacing the arbitrary constants which each involves by an arbitrary function of the other symbol, the result is

$$ y = x\phi(z) + (1 - z)\psi(x).
\tag{70} $$

To shew that this solution is equivalent to the other, it is only necessary to substitute for the arbitrary functions \(\phi(z)\), \(\psi(x)\), their equivalents

$$ wz + w'(1 - z)\quad\text{and}\quad w''x + w'''(1 - x), $$

we get

$$ y = wxz + (w + w'')x(1 - z) + w'''(1 - x)(1 - z). $$

In consequence of the perfectly arbitrary character of \(w'\) and \(w''\), we may replace their sum by a single symbol \(w\)[^typo-w], whence

$$ y = wxz + w'x(1 - z) + w'''(1 - x)(1 - z), $$

which agrees with (69).

The solution of the equation \(wx(1 - y)z = 0\), expressed by arbitrary functions, is

$$ z = (1 - w) \phi(xy) + (1 - x)\psi(wy) + y\chi(wx).
\tag{71} $$

These instances may serve to shew the analogy which exists between the solutions of elective equations and those of the corresponding order of linear differential equations. Thus the expression of the integral of a partial differential equation, either by arbitrary functions or by a series with arbitrary coefficients, is in strict analogy with the case presented in the two last examples. To pursue this comparison further would minister to curiosity rather than to utility. We shall prefer to contemplate the problem of the solution of elective equations under its most general aspect, which is the object of the succeeding investigations.

## The general solution {#general-solution}

To solve the general equation \(\phi(xy) = 0\), with reference to \(y\).

If we expand the given equation with reference to \(x\) and \(y\), we have

$$ \begin{aligned}
&\phi(00)(1 - x)(1 - y) + \phi(01)(1 - x)y \\
&\qquad{}+ \phi(10)x(1 - y) + \phi(11)xy = 0,
\end{aligned}
\tag{72} $$

the coefficients \(\phi(00)\) &c. being numerical constants.

Now the general expression of \(y\), as a function of \(x\), is

$$ y = vx + v'(1 - x), $$

\(v\) and \(v'\) being unknown symbols to be determined. Substituting this value in (72), we obtain a result which may be written in the following form,[^typo-00]

$$ \bigl[\phi(10) + \bigl\{\phi(11) - \phi(10)\bigr\}v\bigr]x
 +\bigl[\phi(00) + \bigl\{\phi(00) - \phi(00)\bigr\} v'\bigr](1 - x) = 0; $$

and in order that this equation may be satisfied without any way restricting the generality of \(x\), we must have

$$ \begin{alignat*}{2}
\phi(10) &+ \bigl\{\phi(11) - \phi(10)\bigr\}v &&= 0, \\
\phi(00) &+ \bigl\{\phi(01) - \phi(00)\bigr\}v' &&= 0,
\end{alignat*} $$

from which we deduce[^typo-denom]

$$ v = \frac{\phi(10)}{\phi(10) - \phi(11)}\;,\qquad
v' = \frac{\phi(00)}{\phi(01) - \phi(00)}\;, $$

wherefore

$$ y = \frac{\phi(10)}{\phi(10) - \phi(11)}\, x
 +\frac{\phi(00)}{\phi(00) - \phi(01)}\, (1 - x).
\tag{73} $$

Had we expanded the original equation with respect to \(y\) only, we should have had

$$ \phi(x0) + \bigl\{\phi(x1) - \phi(x0)\bigr\}y = 0; $$

but it might have startled those who are unaccustomed to the processes of [Symbolical Algebra](https://en.wikipedia.org/wiki/George_Peacock), had we from this equation deduced

$$ y = \frac{\phi(x0)}{\phi(x0) - \phi(x1)}\;, $$

because of the apparently meaningless character of the second member. Such a result would however have been perfectly lawful, and the expansion of the second member would have given us the solution above obtained. I shall in the following example employ this method, and shall only remark that those to whom it may appear doubtful, may verify its conclusions by the previous method.

To solve the general equation \(\phi(xyz) = 0\), or in other words to determine the value of \(z\) as a function of \(x\) and \(y\).

Expanding the given equation with reference to \(z\), we have

$$ \begin{gather*}
\phi(xy0) + \bigl\{\phi(xy1) - \phi(xy0)\bigr\}z = 0; \\
\therefore z = \frac{\phi(xy0)}{\phi(xy0) - \phi(xy1)}\;,
\tag{74}
\end{gather*} $$

and expanding the second member as a function of \(x\) and \(y\) by aid of the general theorem, we have

$$ \begin{gather*}
z = \frac{\phi(110)}{\phi(110) - \phi(111)}\, xy
 +\frac{\phi(100)}{\phi(100) - \phi(101)}\, x(1 - y) \\
 +\frac{\phi(010)}{\phi(010) - \phi(011)}\, (1 - x)y
 +\frac{\phi(000)}{\phi(000) - \phi(001)}\, (1 - x)(1 - y),
\tag{75}
\end{gather*} $$

and this is the complete solution required. By the same method we may resolve an equation involving any proposed number of elective symbols.

In the interpretation of any general solution of this nature, the following cases may present themselves.

The values of the moduli \(\phi(00)\), \(\phi(01)\), &c. being constant, one or more of the coefficients of the solution may assume the form \(\frac{0}{0}\) or \(\frac{1}{0}\). In the former case, the indefinite symbol \(\frac{0}{0}\) must be replaced by an arbitrary elective symbol \(v\). In the latter case, the term, which is multiplied by a factor \(\frac{1}{0}\) (or by any numerical constant except \(1\)[^zero-coeff]), must be separately equated to \(0\), and will indicate the existence of a subsidiary Proposition. This is evident from (62).

## Worked examples {#worked-examples}

Ex. Given \(x(1 - y) = 0\), All \(X\)s are \(Y\)s, to determine \(y\) as a function of \(x\).

Let \(\phi(xy) = x(1 - y)\), then \(\phi(10) = 1\), \(\phi(11) = 0\), \(\phi(01) = 0\), \(\phi(00) = 0\); whence, by (73),

$$ \begin{align*}
y &= \frac{1}{1 - 0}\, x + \frac{0}{0 - 0}\, (1 - x) \\
 &= x + \tfrac{0}{0}(1 - x) \\
 &= x + v(1 - x),
\tag{76}
\end{align*} $$

\(v\) being an arbitrary elective symbol. The interpretation of this result is that the class \(Y\) consists of the entire class \(X\) with an indefinite remainder of not-\(X\)s. This remainder is indefinite in the highest sense, *i.e.* it may vary from \(0\) up to the entire class of not-\(X\)s.

Ex. Given \(x(1 - z) + z = y\), (the class \(Y\) consists of the entire class \(Z\), with such not-\(Z\)s as are \(X\)s), to find \(Z\).

Here \(\phi(xyz) = x(1 - z) - y + z\), whence we have the following set of values for the moduli,

$$ \begin{alignat*}{4}
\phi(110) &= 0,\quad& \phi(111) &= 0,\quad& \phi(100) &= 1,\quad& \phi(101) &= 1, \\
\phi(010) &=-1,\quad& \phi(011) &= 0,\quad& \phi(000) &= 0,\quad& \phi(001) &= 1,
\end{alignat*} $$

and substituting these in the general formula (75), we have

$$ z = \tfrac{0}{0}xy + \tfrac{1}{0}x(1 - y) + (1 - x)y,
\tag{77} $$

the infinite coefficient of the second term indicates the equation

$$ x(1 - y) = 0,\quad\text{All~$X$s are~$Y$s;} $$

and the indeterminate coefficient of the first term being replaced by \(v\), an arbitrary elective symbol, we have

$$ z = (1 - x)y + vxy, $$

the interpretation of which is, that the class \(Z\) consists of all the \(Y\)s which are not \(X\)s, and an *indefinite* remainder of \(Y\)s which are \(X\)s. Of course this indefinite remainder may vanish. The two results we have obtained are logical inferences (not very obvious ones) from the original Propositions, and they give us all the information which it contains respecting the class \(Z\), and its constituent elements.

Ex. Given \(x = y(1 - z) + z(1 - y)\). The class \(X\) consists of all \(Y\)s which are not-\(Z\)s, and all \(Z\)s which are not-\(Y\)s: required the class \(Z\).

We have

$$ \begin{alignat*}{4}
\phi(xyz) &= x - y(1 - z) - z(1 - y), \\
\phi(110) &= 0,\quad& \phi(111) &= 1,\quad&
\phi(100) &= 1,\quad& \phi(101) &= 0, \\
\phi(010) &= -1,\quad& \phi(011) &= 0, &
\phi(000) &= 0, & \phi(001) &= -1;
\end{alignat*} $$

whence, by substituting in (75),

$$ z = x(1 - y) + y(1 - x),
\tag{78} $$

the interpretation of which is, the class \(Z\) consists of all \(X\)s which are not \(Y\)s, and of all \(Y\)s which are not \(X\)s; an inference strictly logical.

Ex. Given \(y\bigl\{1 - z(1 - x)\bigr\} = 0\), All \(Y\)s are \(Z\)s and not-\(X\)s.

Proceeding as before to form the moduli, we have, on substitution in the general formulæ,

$$ z = \tfrac{1}{0}xy
 +\tfrac{0}{0}x(1 - y)
 +y(1 - x)
 +\tfrac{0}{0}(1 - x)(1 - y), $$

or

$$ \begin{align*}
z &= y(1 - x) + vx(1 - y) + v'(1 - x)(1 - y) \\
 &= y(1 - x) + (1 - y)\phi(x),
\tag{79}
\end{align*} $$

with the relation

$$ xy = 0; $$

from these it appears that No \(Y\)s are \(X\)s, and that the class \(Z\) consists of all \(Y\)s which are not \(X\)s, and of an indefinite remainder of not-\(Y\)s.

This method, in combination with [Lagrange](https://en.wikipedia.org/wiki/Joseph-Louis_Lagrange)’s method of indeterminate multipliers, may be very elegantly applied to the treatment of simultaneous equations. Our limits only permit us to offer a single example, but the subject is well deserving of further investigation.

Given the equations \(x(1 - z) = 0\), \(z(1 - y) = 0\), All \(X\)s are \(Z\)s, All \(Z\)s are \(Y\)s, to determine the complete value of \(z\) with any subsidiary relations connecting \(x\) and \(y\).

Adding the second equation multiplied by an indeterminate constant \(\lambda\), to the first, we have

$$ x(1 - z) + \lambda z(1 - y) = 0, $$

whence determining the moduli, and substituting in (75),

$$ z = xy + \frac{1}{1 - \lambda}\, x(1 - y) + \tfrac{0}{0}(1 - x)y,
\tag{80} $$

from which we derive

$$ z = xy + v(1 - x)y, $$

with the subsidiary relation

$$ x(1 - y) = 0; $$

the former of these expresses that the class \(Z\) consists of all \(X\)s that are \(Y\)s, with an indefinite remainder of not-\(X\)s that are \(Y\)s; the latter, that All \(X\)s are \(Y\)s, being in fact the conclusion of the syllogism of which the two given Propositions are the premises.

By assigning an appropriate meaning to our symbols, all the equations we have discussed would admit of interpretation in hypothetical, but it may suffice to have considered them as examples of categoricals.

## Every proposition as a set of denials {#ultimate-analysis}

That peculiarity of elective symbols, in virtue of which every elective equation is reducible to a system of equations \(t_{1} = 0\), \(t_{2} = 0\), &c., so constituted, that all the binary products \(t_{1}t_{2}\), \(t_{1}t_{3}\), &c., vanish, represents a general doctrine in Logic with reference to the ultimate analysis of Propositions, of which it may be desirable to offer some illustration.

Any of these constituents \(t_{1}\), \(t_{2}\), &c. consists only of factors of the forms \(x\), \(y\), \(\dots\) \(1 - w\), \(1 - z\), &c. In categoricals it therefore represents a compound class, *i.e.* a class defined by the presence of certain qualities, and by the absence of certain other qualities.

Each constituent equation \(t_{1} = 0\), &c. expresses a denial of the existence of some class so defined, and the different classes are mutually exclusive.

*Thus all categorical Propositions are resolvable into a denial of the existence of certain compound classes, no member of one such class being a member of another.*[^venn-denial]

The Proposition, All \(X\)s are \(Y\)s, expressed by the equation \(x(1 - y) = 0\), is resolved into a denial of the existence of a class whose members are \(X\)s and not-\(Y\)s.

The Proposition Some \(X\)s are \(Y\)s, expressed by \(v = xy\), is resolvable as follows. On expansion,

$$ \begin{gather*}
v - xy = vx(1 - y) + vy(1 - x) + v(1 - x)(1 - y) - xy(1 - v); \\
\therefore
vx(1 - y) = 0,\quad
vy(1 - x) = 0,\quad
v(1 - x)(1 - y) = 0,\quad
(1 - v)xy = 0.
\end{gather*} $$

The three first imply that there is no class whose members belong to a certain unknown Some, and are 1st, \(X\)s and not \(Y\)s; 2nd, \(Y\)s and not \(X\)s; 3rd, not-\(X\)s and not-\(Y\)s. The fourth implies that there is no class whose members are \(X\)s and \(Y\)s without belonging to this unknown Some.

From the same analysis it appears that *all hypothetical Propositions may be resolved into denials of the coexistence of the truth or falsity of certain assertions.*

Thus the Proposition, If \(X\) is true, \(Y\) is true, is resolvable by its equation \(x(1 - y) = 0\), into a denial that the truth of \(X\) and the falsity of \(Y\) coexist.

And the Proposition Either \(X\) is true, or \(Y\) is true, members exclusive, is resolvable into a denial, first, that \(X\) and \(Y\) are both true; secondly, that \(X\) and \(Y\) are both false.

But it may be asked, is not something more than a system of negations necessary to the constitution of an affirmative Proposition? is not a positive element required? Undoubtedly there is need of one; and this positive element is supplied in categoricals by the assumption (which may be regarded as a prerequisite of reasoning in such cases) that there *is* a Universe of conceptions, and that each individual it contains either belongs to a proposed class or does not belong to it; in hypotheticals, by the assumption (equally prerequisite) that there is a Universe of conceivable cases, and that any given Proposition is either true or false. Indeed the question of the existence of conceptions (εἰ ἔστι) is preliminary to any statement of their qualities or relations (τί ἐστι).—*Aristotle, Anal. Post.* lib. ii. cap. 2.

It would appear from the above, that Propositions may be regarded as resting at once upon a positive and upon a negative foundation. Nor is such a view either foreign to the spirit of Deductive Reasoning or inappropriate to its Method; the latter ever proceeding by limitations, while the former contemplates the particular as derived from the general.

## Demonstration of the Method of Indeterminate Multipliers, as applied to Simultaneous Elective Equations {#indeterminate-multipliers-proof}

To avoid needless complexity, it will be sufficient to consider the case of three equations involving three elective symbols, those equations being the most general of the kind. It will be seen that the case is marked by every feature affecting the character of the demonstration, which would present itself in the discussion of the more general problem in which the number of equations and the number of variables are both unlimited.

Let the given equations be[^eq-restart]

$$ \phi(xyz) = 0,\quad
\psi(xyz) = 0,\quad
\chi(xyz) = 0.
\tag{1} $$

Multiplying the second and third of these by the arbitrary constants \(h\) and \(k\), and adding to the first, we have

$$ \phi(xyz) + h\psi(xyz) + k\chi(xyz) = 0;
\tag{2} $$

and we are to shew, that in solving this equation with reference to any variable \(z\) by the general theorem (75), we shall obtain not only the general value of \(z\) independent of \(h\) and \(k\), but also any subsidiary relations which may exist between \(x\) and \(y\) independently of \(z\).

If we represent the general equation (2) under the form \(F(xyz) = 0\), its solution may by (75) be written in the form

$$ z = \frac{xy}{1 - \dfrac{F(111)}{F(110)}}
 +\frac{x(1 - y)}{1 - \dfrac{F(101)}{F(100)}}
 +\frac{y(1 - x)}{1 - \dfrac{F(011)}{F(010)}}
 +\frac{(1 - x)(1 - y)}{1 - \dfrac{F(001)}{F(000)}}; $$

and we have seen, that any one of these four terms is to be equated to \(0\), whose modulus, which we may represent by \(M\), does not satisfy the condition \(M^{n} = M\), or, which is here the same thing, whose modulus has any other value than \(0\) or \(1\).

Consider the modulus (suppose \(M_{1}\)) of the first term, viz. \(\dfrac{1}{1 - \dfrac{F(111)}{F(110)}}\), and giving to the symbol \(F\) its full meaning, we have

$$ M_{1} = \frac{1}{1 - \dfrac{\phi(111) + h\psi(111) + k\chi(111)}
 {\phi(110) + h\psi(110) + k\chi(110)}}. $$

It is evident that the condition \(M_{1}^{n} = M_{1}\) cannot be satisfied unless the right-hand member be independent of \(h\) and \(k\); and in order that this may be the case, we must have the function \(\dfrac{\phi(111) + h\psi(111) + k\chi(111)} {\phi(110) + h\psi(110) + k\chi(110)}\) independent of \(h\) and \(k\).

Assume then

$$ \frac{\phi(111) + h\psi(111) + k\chi(111)}
 {\phi(110) + h\psi(110) + k\chi(110)} = c, $$

\(c\) being independent of \(h\) and \(k\); we have, on clearing of fractions and equating coefficients,

$$ \phi(111) = c\phi(110),\quad
\psi(111) = c\psi(110),\quad
\chi(111) = c\chi(110); $$

whence, eliminating \(c\),

$$ \frac{\phi(111)}{\phi(110)}
 = \frac{\psi(111)}{\psi(110)}
 = \frac{\chi(111)}{\chi(110)}, $$

being equivalent to the triple system[^typo-app3]

$$ \left.\begin{alignedat}{3}
&\phi(111)\psi(110) &&- \phi(110)\psi(111) &&= 0, \\
&\psi(111)\chi(110) &&- \psi(110)\chi(111) &&= 0, \\
&\chi(111)\phi(110) &&- \chi(110)\phi(111) &&= 0;
\end{alignedat}
\right\}
\tag{3} $$

and it appears that if any one of these equations is not satisfied, the modulus \(M_{1}\) will not satisfy the condition \(M_{1}^{n} = M_{1}\), whence the first term of the value of \(z\) must be equated to \(0\), and we shall have

$$ xy = 0, $$

a relation between \(x\) and \(y\) independent of \(z\).

Now if we expand in terms of \(z\) each pair of the primitive equations (1), we shall have

$$ \begin{alignat*}{3}
&\phi(xy0) &&+ \bigl\{\phi(xy1) - \phi(xy0)\bigr\}z &&= 0, \\
&\psi(xy0) &&+ \bigl\{\psi(xy1) - \psi(xy0)\bigr\}z &&= 0, \\
&\chi(xy0) &&+ \bigl\{\chi(xy1) - \chi(xy0)\bigr\}z &&= 0,
\end{alignat*} $$

and successively eliminating \(z\) between each pair of these equations, we have

$$ \begin{alignat*}{3}
&\phi(xy1)\psi(xy0) &&- \phi(xy0)\psi(xy1) &&= 0, \\
&\psi(xy1)\chi(xy0) &&- \psi(xy0)\chi(xy1) &&= 0, \\
&\chi(xy1)\phi(xy0) &&- \chi(xy0)\phi(xy1) &&= 0,
\end{alignat*} $$

which express all the relations between \(x\) and \(y\) that are formed by the elimination of \(z\). Expanding these, and writing in full the first term, we have

$$ \begin{alignat*}{3}
&\bigl\{\phi(111)\psi(110) &&- \phi(110)\psi(111)\bigr\}xy &&+ \text{\&c}. = 0, \\
&\bigl\{\psi(111)\chi(110) &&- \psi(110)\chi(111)\bigr\}xy &&+ \text{\&c}. = 0, \\
&\bigl\{\chi(111)\phi(110) &&- \chi(110)\phi(111)\bigr\}xy &&+ \text{\&c}. = 0;
\end{alignat*} $$

and it appears from [Prop. 2](../elective-functions/#general-interpretation) that if the coefficient of \(xy\) in any of these equations does not vanish, we shall have the equation

$$ xy = 0; $$

but the coefficients in question are the same as the first members of the system (3), and the two sets of conditions exactly agree. Thus, as respects the first term of the expansion, the method of indeterminate coefficients leads to the same result as ordinary elimination; and it is obvious that from their similarity of form, the same reasoning will apply to all the other terms.

Suppose, in the second place, that the conditions (3) are satisfied so that \(M_{1}\) is independent of \(h\) and \(k\). It will then indifferently assume the equivalent forms

$$ M_{1} = \frac{1}{1 - \dfrac{\phi(111)}{\phi(110)}}
 = \frac{1}{1 - \dfrac{\psi(111)}{\psi(110)}}
 = \frac{1}{1 - \dfrac{\chi(111)}{\chi(110)}}. $$

These are the exact forms of the first modulus in the expanded values of \(z\), deduced from the solution of the three primitive equations singly. If this common value of \(M_{1}\) is \(1\) or \(\frac{0}{0} = v\), the term will be retained in \(z\); if any other constant value (except \(0\)), we have a relation \(xy = 0\), not given by elimination, but deducible from the primitive equations singly, and similarly for all the other terms. Thus in every case the expression of the subsidiary relations is a necessary accompaniment of the process of solution.

It is evident, upon consideration, that a similar proof will apply to the discussion of a system indefinite as to the number both of its symbols and of its equations.

[^typo-v]: {{< t-note "typo-v" >}} So printed. Since \(v' = 0\), the three symbols left in (69) are \(v\), \(v''\) and \(v'''\).
[^typo-w]: {{< t-note "typo-w" >}} Two slips here. In the equation above, \((w + w'')\) should be \((w' + w'')\); and the single symbol should be \(w'\), as in the next equation.
[^typo-00]: {{< t-note "typo-00" >}} In the second bracket \(\bigl\{\phi(00) - \phi(00)\bigr\}\) is a misprint for \(\bigl\{\phi(01) - \phi(00)\bigr\}\), as the next equations show.
[^typo-denom]: {{< t-note "typo-denom" >}} In the value of \(v'\) the sign is wrong. The denominator should be \(\phi(00) - \phi(01)\), as in (73).
[^zero-coeff]: {{< t-note "zero-coeff" >}} Zero must be excepted too: a term with the coefficient \(0\) simply vanishes. Boole makes this exception himself at the end of the chapter.
[^venn-denial]: {{< t-note "venn-denial" >}} Venn’s [diagrams of 1880](/translations/venn-diagrams-1880/propositions/) rest on this idea: a universal proposition denies that certain compound classes exist, so he shades them out. He thought that nobody had said it before him.
[^eq-restart]: {{< t-note "eq-restart" >}} The numbering starts again at (1) here.
[^typo-app3]: {{< t-note "typo-app3" >}} In the third line the last factor was printed \(\psi(111)\) in 1847; it is corrected here to \(\phi(111)\).
