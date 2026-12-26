---
title: "命题的换位"
description: "将亚里士多德逻辑中的单纯换位、限量换位与否定换位转化为纯粹的代数变换。"
weight: 104
book_number: "4"
aliases: ["/translation/boole/ch04/"]
---

## 传统逻辑中的三种换位 {#traditional-conversion}

> 当一个命题的两个词项互换位置时，便称该命题经过了[**换位**](https://en.wikipedia.org/wiki/Conversion_%28logic%29 "英文维基百科")（conversion）；若除此之外不作任何变动，则称为**单纯换位**（simple conversion），例如：“没有有德之人是暴君”，换位为“没有暴君是有德之人”。
>
> 逻辑学家还承认**限量换位**（conversion *per accidens*，或 conversion by limitation），例如：“所有鸟都是动物”，换位为“有些动物是鸟”。
>
> 以及[**换质位**](https://zh.wikipedia.org/wiki/逆否命题)或**否定换位**（conversion by *contraposition* or *negation*），例如：“每个诗人都是天才”，换位为“凡非天才者皆非诗人”。
>
> 借助这三种方式之一，每一个命题皆可合乎逻辑地换位，即：\(E\) 与 \(I\) 行单纯换位，\(A\) 与 \(O\) 行否定换位，\(A\) 与 \(E\) 行限量换位。

## 传统换位律的代数推导 {#algebraic-conversion}

先前已确定的用于表达命题的基本规范形式为：

$$
\begin{aligned}
A\text{：} &\quad \text{所有 } X \text{ 都是 } Y, &&\quad x(1 - y) = 0, \\
E\text{：} &\quad \text{没有 } X \text{ 是 } Y, &&\quad xy = 0, \\
I\text{：} &\quad \text{有些 } X \text{ 是 } Y, &&\quad v = xy, \\
O\text{：} &\quad \text{有些 } X \text{ 不是 } Y, &&\quad v = x(1 - y).
\end{aligned}
$$

审视以上方程，我们发现 \(E\) 与 \(I\) 关于 \(x\) 和 \(y\) 是对称的，也就是说，把 \(x\) 换成 \(y\)、把 \(y\) 换成 \(x\)，方程保持不变。因此，\(E\) 与 \(I\) 可以分别解释为：

$$
\begin{aligned}
&\text{没有 } Y \text{ 是 } X, \\
&\text{有些 } Y \text{ 是 } X.
\end{aligned}
$$

由此我们便得到了逻辑学家熟知的规则：特称肯定命题与全称否定命题容许单纯换位。

方程 \(A\) 与 \(O\) 可以改写为如下形式：

$$
\begin{aligned}
(1 - y)\bigl\{1 - (1 - x)\bigr\} &= 0, \\
v &= (1 - y)\bigl\{1 - (1 - x)\bigr\}.
\end{aligned}
$$

而这恰恰就是我们在原方程中把 \(x\) 换成 \(1 - y\)、把 \(y\) 换成 \(1 - x\) 之后所会得到的形式；这一代换在原命题中相当于把 \(X\) 换成非-\(Y\)、把 \(Y\) 换成非-\(X\)，所得命题为：

$$
\begin{aligned}
&\text{所有非-}Y \text{ 都是非-}X, \\
&\text{有些非-}Y \text{ 不是非-}X. &&(a)
\end{aligned}
$$

或者，我们只需将方程 \(O\) 右端两个因子的次序颠倒，将其写作

$$v = (1 - y)x,$$

便可根据 \(I\) 将其解释为

$$\text{有些非-}Y \text{ 是 } X,$$

这实际上是上述命题 \((a)\) 的另一种表达形式。由此得出规则：全称肯定命题与特称否定命题容许否定换位，或如人们常称的，换质位。

方程 \(A\) 与 \(E\) 写作

$$
\begin{aligned}
(1 - y)x &= 0, \\
yx &= 0,
\end{aligned}
$$

求解后分别给出

$$
\begin{aligned}
x &= vy, \\
x &= v(1 - y),
\end{aligned}
$$

其正确性可以通过将这两个 \(x\) 的表达式代回各自所属的方程加以验证——可以看到，无论符号 \(v\) 的性质如何，两方程均恒获满足。第一个解可以解释为

$$\text{有些 } Y \text{ 是 } X,$$

第二个解可以解释为

$$\text{有些非-}Y \text{ 是 } X.$$

由此可见，全称肯定命题与全称否定命题均可限量换位，即按传统术语所称的 *per accidens* 换位。

## 怀特利分类法的缺陷与一般变换律 {#general-transformation-laws}

以上便是[怀特利](https://en.wikipedia.org/wiki/Richard_Whately "英文维基百科")大主教所承认的换位法则。然而，各家著述对于否定换位是否可取，意见颇有分歧。问题的症结在于：我们是否愿意接受诸如“非-\(X\)”、“非-\(Y\)”这样的词项。我赞同那些认为应当接纳此类词项的学者——哪怕它们会改变命题的**种类**；但我不得不指出，现行对这类换位的分类既欠妥当，又失之残缺。例如，将“没有 \(X\) 是 \(Y\)”换位为“所有 \(Y\) 都是非-\(X\)”，虽然完全合法，却并未被上述方案所收录。因此，不妨对这一课题作一番更为充分的考察。

倘若我们试图从已经获得的方程组出发，不仅推导出换位的法则，而且推导出命题一般变换的法则，我们便会辨识出以下三个截然不同的要素，每一个都与一项独特的数学过程相对应：

**第一**，词项的否定，即将 \(X\) 变为非-\(X\)，或将非-\(X\) 变为 \(X\)。

**第二**，命题从一种**种类**向另一种**种类**的转换，例如把

$$\text{“所有 } X \text{ 都是 } Y\text{”变为“有些 } X \text{ 是 } Y\text{”} \quad (A \text{ 变为 } I),$$

这是合法的；或者把

$$\text{“所有 } X \text{ 都是 } Y\text{”变为“没有 } X \text{ 是 } Y\text{”} \quad (A \text{ 变为 } E),$$

这是非法的。[^typo-ys]

**第三**，命题的单纯换位。

上述过程得以合法执行的条件，皆可从表达命题的方程推导而出。

我们有

$$
\begin{aligned}
A\text{：} &\quad \text{所有 } X \text{ 都是 } Y, &&\quad x(1 - y) = 0, \\
E\text{：} &\quad \text{没有 } X \text{ 是 } Y, &&\quad xy = 0.
\end{aligned}
$$

将 \(E\) 写作如下形式：

$$x\bigl\{1 - (1 - y)\bigr\} = 0,$$

按 \(A\) 解释，便得

$$\text{所有 } X \text{ 都是非-}Y,$$

于是我们可以把

$$\text{“没有 } X \text{ 是 } Y\text{”变为“所有 } X \text{ 都是非-}Y\text{”。}$$

同样地，将 \(A\) 按 \(E\) 解释，便得

$$\text{没有 } X \text{ 是非-}Y,$$

于是我们可以把

$$\text{“所有 } X \text{ 都是 } Y\text{”变为“没有 } X \text{ 是非-}Y\text{”。}$$

由这两种情形，我们得到如下规则：**通过对谓项取否定，全称肯定命题可转换为全称否定命题，反之亦然。**

再者，我们有

$$
\begin{aligned}
&\text{有些 } X \text{ 是 } Y, &&\quad v = xy, \\
&\text{有些 } X \text{ 不是 } Y, &&\quad v = x(1 - y).
\end{aligned}
$$

这两个方程与方才考察的那两个方程，区别仅在于多出了因子 \(v\)。因此同样的推论依然适用，我们得到规则：

**通过对谓项取否定，特称肯定命题可转换为特称否定命题，反之亦然。**

今假定全称命题

$$
\begin{aligned}
&\text{所有 } X \text{ 都是 } Y, &&\quad x(1 - y) = 0, \\
&\text{没有 } X \text{ 是 } Y, &&\quad xy = 0.
\end{aligned}
$$

两边同乘以 \(v\)，我们得到

$$
\begin{aligned}
vx(1 - y) &= 0, \\
vxy &= 0,
\end{aligned}
$$

它们可分别解释为

$$
\begin{aligned}
I\text{：} &\quad \text{有些 } X \text{ 是 } Y, \\
O\text{：} &\quad \text{有些 } X \text{ 不是 } Y.
\end{aligned}
$$

因此，**无需对主项或谓项取否定，全称肯定命题可转换为特称肯定命题，全称否定命题可转换为特称否定命题。**

将以上各条与前已证明的单纯换位规则结合起来，我们便得到了以下这套相互独立的一般变换律：

1. **通过对谓项取否定，肯定命题可以变为其对应的否定命题（\(A\) 变为 \(E\)，或 \(I\) 变为 \(O\)），反之亦然。**
2. **全称命题可以变为其对应的特称命题（\(A\) 变为 \(I\)，或 \(E\) 变为 \(O\)）。**
3. **在特称肯定命题或全称否定命题中，主项与谓项可以互相换位。**

其中，词项的否定是指将 \(X\) 变为非-\(X\)，以及反之；不应将其理解为改变了命题的**种类**。

一切合法的变换皆可归结为上述三条规则。例如，我们有：

$$
\begin{aligned}
&\text{所有 } X \text{ 都是 } Y, \\
&\text{没有 } X \text{ 是非-}Y &&\quad \text{（据第 1 条规则）}, \\
&\text{没有非-}Y \text{ 是 } X &&\quad \text{（据第 3 条规则）}, \\
&\text{所有非-}Y \text{ 都是非-}X &&\quad \text{（据第 1 条规则）},
\end{aligned}
$$

这就是一个**否定换位**的例子。又如：

$$
\begin{aligned}
&\text{没有 } X \text{ 是 } Y, \\
&\text{没有 } Y \text{ 是 } X &&\quad \text{（第 3 条规则）}, \\
&\text{所有 } Y \text{ 都是非-}X &&\quad \text{（第 1 条规则）},
\end{aligned}
$$

这正是前文已推导出的那种情形。

[^typo-ys]: {{< t-note "typo-ys" >}}：1847 年底本此处误印为“No \(X\)s are \(Y\).”，漏去复数 `s` 并误作句点，已据校订本改正为“No \(X\)s are \(Y\)s,”。
