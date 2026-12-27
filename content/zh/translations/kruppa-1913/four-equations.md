---
title: "四个方程"
description: "把“射影对应”四个字翻成代数，得到四个方程，四个未知数。"
weight: 108
book_number: "8"
aliases: ["/translation/kruppa/ch08/"]
---

{{< section-link "选一个方便的坐标系" >}}
## 选一个方便的坐标系 {#coordinates}

我们用解析几何。设 \(a\,b\,c\) 和 \(a'\,b'\,c'\) 各为 \(\varepsilon\) 和 \(\varepsilon'\) 里一个射影坐标系的基本三角形，并设

$$a(1,0,0),\quad b(0,1,0),\quad c(0,0,1),\quad d(d_1,d_2,d_3),\quad e(e_1,e_2,e_3)$$

$$I:\ \sum a_{ik}\,y_iy_k = 0,\qquad a_{ik}=a_{ki}$$

在 \(\varepsilon'\) 里也照此规定。所求核点的坐标设为 \(o(x_1\,x_2\,x_3)\) 和 \(o'(x_1'\,x_2'\,x_3')\)。[^six]

现在要写出上述两组七条射线成射影对应的条件。我们改写成一个等价的条件，即这些射线分别同 \(\overline{ab}\) 和 \(\overline{a'b'}\) 的交点成射影对应。这些交点的坐标依次是[^bracket]

$$[1,0];\quad [0,1];\quad [x_1,x_2];\quad [-(dx)_2,(dx)_1];\quad [-(ex)_2,(ex)_1]$$

这是射线 \(o(a\,b\,c\,d\,e)\) 的交点。两条切线的交点，则是方程

$$A_{11}y_1^2 + 2A_{12}y_1y_2 + A_{22}y_2^2 = 0$$

的根。这里处处有 \(y_3=0\)。\(\varepsilon'\) 里的相应各值，都加一撇表示。

如果记

$$\delta_{ik} = a_{ii}a_{kk} - a_{ik}^2$$

$$\delta_1 = a_{11}a_{32}-a_{31}a_{12},\quad \delta_2 = a_{22}a_{13}-a_{12}a_{23},\quad \delta_3 = a_{33}a_{21}-a_{23}a_{31}$$

就得到

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

{{< section-link "消去比例因子" >}}
## 消去比例因子 {#eliminate}

在七点组的射影对应里，第一幅图的两个基本点 \((1,0,0)\) 和 \((0,1,0)\)，分别同第二幅图里坐标相同的两个基本点对应，所以这个射影对应可以表示为

$$\rho y_1' = a\,y_1,\qquad \rho y_2' = b\,y_2 \tag{2}$$

由此得出

$$\begin{aligned}
\lambda x_1' &= a\,x_1 &\quad \mu(d'x')_2 &= a(dx)_2 &\quad \nu(e'x')_2 &= a(ex)_2\\
\lambda x_2' &= b\,x_2 &\quad \mu(d'x')_1 &= b(dx)_1 &\quad \nu(e'x')_1 &= b(ex)_1
\end{aligned}\tag{3}$$

$$\sigma A_{11} = a^2A_{11}';\qquad \sigma A_{12} = ab\,A_{12}';\qquad \sigma A_{22} = b^2A_{22}'$$

因此[^letters]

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

所求两点 \(o\) 和 \(o'\) 的坐标 \(x_i\) 和 \(x_i'\) 满足这四个方程。[^kruppa] 我们规定，“**一般情形**”的解，是指在任何一个方程里，任何一边都不为零、不为无穷大、也不是不定式的解。

{{< section-link "换一套变量" >}}
## 换一套变量 {#substitution}

用下列代换 \(\Phi_1\) 和 \(\Phi_2\)，可使它们简化：

$$\begin{aligned}
\Phi_1:&\quad x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\\
\Phi_2:&\quad x_1':x_2':x_3' = u_2'u_3':u_3'u_1':u_1'u_2'
\end{aligned}\tag{5}$$

它们变成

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

(6) 约去了 \(u_1u_2u_3u_1'u_2'u_3'\)，(6a) 约去了 \(u_1^2u_2u_3u_1'^2u_2'u_3'\)，(6b) 约去了 \(u_1u_2^2u_3u_1'u_2'^2u_3'\)。[^print]

由 \(\Phi_1\) 和 \(\Phi_2\) 同 \(o\) 和 \(o'\) 对应的点，记作 \(\bar o\) 和 \(\bar o'\)。它们的坐标 \(u_i\) 和 \(u_i'\) 满足这四个方程。

[^six]: {{< t-note "six" >}}　核点各有两个自由度，合起来四个未知数。下面正好得到四个方程。
[^bracket]: 原注　\((dx)_1 = d_2x_3-d_3x_2\)，其余符号由循环置换类推。
[^letters]: {{< t-note "letters" >}}　\(\rho,\lambda,\mu,\nu,\sigma\) 是无关紧要的比例因子，\(a,b\) 是射影对应的两个系数，同点 \(a,b\) 无关。两式相除，它们就全部消失。
[^kruppa]: {{< t-note "kruppa" >}}　(4a)、(4b) 就是后世“克鲁帕方程”的原型。两边各写同一对切线，左边用第一幅图的内参，右边用第二幅图的。1992 年以后的写法用矩阵，短得多，意思一样。
[^print]: {{< t-note "print" >}}　(6a) 和 (6b) 的约数，原文印得不清楚，按方程的次数核对写出。
