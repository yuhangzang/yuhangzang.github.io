---
title: "Four Equations"
description: "Put the word “projective” into algebra, and out come four equations in four unknowns."
weight: 108
book_number: "8"
---

## Choosing convenient coordinates {#coordinates}

We make use of analytical geometry. Let \(a\,b\,c\) and \(a'\,b'\,c'\) each be the fundamental triangle of a system of projective coordinates in \(\varepsilon\) and \(\varepsilon'\), and let

$$a(1,0,0),\quad b(0,1,0),\quad c(0,0,1),\quad d(d_1,d_2,d_3),\quad e(e_1,e_2,e_3)$$

$$I:\ \sum a_{ik}\,y_iy_k = 0,\qquad a_{ik}=a_{ki}$$

Let the corresponding statements hold in \(\varepsilon'\). Let the coordinates of the epipoles sought be \(o(x_1\,x_2\,x_3)\) and \(o'(x_1'\,x_2'\,x_3')\).[^six]

We now have to set up the condition that the sets of seven rays named above are projective. We set up the equivalent condition that the points in which these pairs of rays meet \(\overline{ab}\) and \(\overline{a'b'}\) respectively are projective. The coordinates of these points of intersection are, in order,[^bracket]

$$[1,0];\quad [0,1];\quad [x_1,x_2];\quad [-(dx)_2,(dx)_1];\quad [-(ex)_2,(ex)_1]$$

for the intersections of the rays \(o(a\,b\,c\,d\,e)\), and the roots of an equation

$$A_{11}y_1^2 + 2A_{12}y_1y_2 + A_{22}y_2^2 = 0$$

for the intersections of the pair of tangents, where everywhere \(y_3=0\). The corresponding values in \(\varepsilon'\) are denoted by accents.

If we write

$$\delta_{ik} = a_{ii}a_{kk} - a_{ik}^2$$

$$\delta_1 = a_{11}a_{32}-a_{31}a_{12},\quad \delta_2 = a_{22}a_{13}-a_{12}a_{23},\quad \delta_3 = a_{33}a_{21}-a_{23}a_{31}$$

there results

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

## Removing the factors of proportion {#eliminate}

Since in the projective assignment of the sets of seven points the fundamental points \((1,0,0)\) and \((0,1,0)\) correspond to one another, this projectivity can be represented by

$$\rho y_1' = a\,y_1,\qquad \rho y_2' = b\,y_2 \tag{2}$$

From this follows

$$\begin{aligned}
\lambda x_1' &= a\,x_1 &\quad \mu(d'x')_2 &= a(dx)_2 &\quad \nu(e'x')_2 &= a(ex)_2\\
\lambda x_2' &= b\,x_2 &\quad \mu(d'x')_1 &= b(dx)_1 &\quad \nu(e'x')_1 &= b(ex)_1
\end{aligned}\tag{3}$$

$$\sigma A_{11} = a^2A_{11}';\qquad \sigma A_{12} = ab\,A_{12}';\qquad \sigma A_{22} = b^2A_{22}'$$

and therefore[^letters]

$$\begin{aligned}
\frac{d_3x_1-d_1x_3}{d_3x_2-d_2x_3}\cdot\frac{x_2}{x_1} &= \frac{d_3'x_1'-d_1'x_3'}{d_3'x_2'-d_2'x_3'}\cdot\frac{x_2'}{x_1'}\\[4pt]
\frac{e_3x_1-e_1x_3}{e_3x_2-e_2x_3}\cdot\frac{x_2}{x_1} &= \frac{e_3'x_1'-e_1'x_3'}{e_3'x_2'-e_2'x_3'}\cdot\frac{x_2'}{x_1'}
\end{aligned}\tag{4}$$

$$\begin{aligned}
&\frac{\delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3}{\delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3}\cdot\frac{x_1}{x_2}\\
&\quad= \frac{\delta_{12}'x_2'^2+\delta_{13}'x_3'^2+2\delta_1'x_2'x_3'}{\delta_3'x_3'^2-\delta_{12}'x_1'x_2'-\delta_1'x_1'x_3'-\delta_2'x_2'x_3'}\cdot\frac{x_1'}{x_2'}
\end{aligned}\tag{4a}$$

$$\begin{aligned}
&\frac{\delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3}{\delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3}\cdot\frac{x_2}{x_1}\\
&\quad= \frac{\delta_{12}'x_1'^2+\delta_{23}'x_3'^2+2\delta_2'x_1'x_3'}{\delta_3'x_3'^2-\delta_{12}'x_1'x_2'-\delta_1'x_1'x_3'-\delta_2'x_2'x_3'}\cdot\frac{x_2'}{x_1'}
\end{aligned}\tag{4b}$$

These four equations are satisfied by the coordinates \(x_i\) and \(x_i'\) of the points \(o\) and \(o'\) sought.[^kruppa] We define the solutions of the “**general case**” by the requirement that in none of the equations should one side be zero, infinite or indeterminate.

## A change of variables {#substitution}

They are simplified by the following substitutions \(\Phi_1\) and \(\Phi_2\):

$$\begin{aligned}
\Phi_1:&\quad x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\\
\Phi_2:&\quad x_1':x_2':x_3' = u_2'u_3':u_3'u_1':u_1'u_2'
\end{aligned}\tag{5}$$

by which they become

$$\begin{aligned}
(d_1u_1-d_3u_3)(d_2'u_2'-d_3'u_3') &= (d_1'u_1'-d_3'u_3')(d_2u_2-d_3u_3)\\
(e_1u_1-e_3u_3)(e_2'u_2'-e_3'u_3') &= (e_1'u_1'-e_3'u_3')(e_2u_2-e_3u_3)
\end{aligned}\tag{6}$$

$$\begin{aligned}
&(\delta_{12}u_3^2+\delta_{13}u_2^2+2\delta_1u_2u_3)\\
&\quad\cdot(\delta_{12}'u_3'^2+\delta_1'u_2'u_3'+\delta_2'u_1'u_3'-\delta_3'u_1'u_2')\\
&=(\delta_{12}'u_3'^2+\delta_{13}'u_2'^2+2\delta_1'u_2'u_3')\\
&\quad\cdot(\delta_{12}u_3^2+\delta_1u_2u_3+\delta_2u_1u_3-\delta_3u_1u_2)
\end{aligned}\tag{6a}$$

$$\begin{aligned}
&(\delta_{12}u_3^2+\delta_{23}u_1^2+2\delta_2u_1u_3)\\
&\quad\cdot(\delta_{12}'u_3'^2+\delta_1'u_2'u_3'+\delta_2'u_1'u_3'-\delta_3'u_1'u_2')\\
&=(\delta_{12}'u_3'^2+\delta_{23}'u_1'^2+2\delta_2'u_1'u_3')\\
&\quad\cdot(\delta_{12}u_3^2+\delta_1u_2u_3+\delta_2u_1u_3-\delta_3u_1u_2)
\end{aligned}\tag{6b}$$

(6) has been divided through by \(u_1u_2u_3u_1'u_2'u_3'\), (6a) by \(u_1^2u_2u_3u_1'^2u_2'u_3'\), and (6b) by \(u_1u_2^2u_3u_1'u_2'^2u_3'\).[^print]

These four equations are satisfied by the coordinates \(u_i\) and \(u_i'\) of the points \(\bar o\) and \(\bar o'\) assigned to the points \(o\) and \(o'\) by \(\Phi_1\) and \(\Phi_2\).

[^six]: {{< t-note "six" >}} Each epipole has two degrees of freedom, which makes four unknowns. What follows gives exactly four equations.
[^bracket]: Author’s note. \((dx)_1 = d_2x_3-d_3x_2\); the remaining symbols similarly by cyclic permutation.
[^letters]: {{< t-note "letters" >}} \(\rho,\lambda,\mu,\nu,\sigma\) are factors of proportion that do not matter. \(a\) and \(b\) are the two coefficients of the projectivity and have nothing to do with the points \(a\) and \(b\). Divide one equation by another and all of them vanish.
[^kruppa]: {{< t-note "kruppa" >}} (4a) and (4b) are the originals of what were later called “Kruppa’s equations”. Each side describes the same pair of tangents, the left with the inner orientation of the first picture, the right with that of the second. Since 1992 they have been written with matrices, much more briefly, but they mean the same.
[^print]: {{< t-note "print" >}} The divisors of (6a) and (6b) are not clearly printed in the original. They are given here after checking against the degrees of the equations.
