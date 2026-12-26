---
title: "肯普《怎样画一条直线》（1877）连杆定理群的 Lean 4 形式化：波塞利耶连杆、哈特反演器与三等分角"
linkTitle: "肯普（1877）连杆定理群"
description: "把肯普 1877 年《怎样画一条直线》里的九条结论逐条写成 Lean 4 命题：波塞利耶和哈特的直线机构、反向机构与三等分角器。每条先列原话，再列形式命题和证明，并写明同原书的差别。"
weight: 100
book_number: "F001"
---

肯普（A. B. Kempe）在 1877 年的讲演里说明，怎样用铰接的直杆画出准确的直线，又怎样用连杆把一个角三等分。他面对的是听众，不少前提只画在图上，没有说出口。这一页把其中九条结论逐条写成 [Lean 4](https://lean-lang.org/) 命题，并给出机器检查过的证明。

## 怎样读这一页

顺序和图号都沿用原书，中文引自本站的[《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/)。每条依次是肯普的话、它的意思、Lean 命题和折叠起来的证明，最后说明同原书的差别。代码里带点线的名字，点一下就跳到它的定义。

Lean 能保证证明没有错，却不能保证命题就是肯普的意思，这要靠人来核对。所以全部定义和命题都集中在一个不含证明的文件 [Statements.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Statements.lean) 里。

| | 结论 | 同原书相比 |
|:--|:--|:--|
| [K1](#k1) | 波塞利耶单元的 O、C、P 共线 | 写明了两个前提 |
| [K2](#k2) | OC·OP 不变 | 相同，也包括图九 |
| [K3](#k3) | P 走直线 | 较弱，没有证明能走多长 |
| [K4](#k4) | 哈特单元的四点共线 | 写明了一个前提 |
| [K5](#k5) | 哈特单元的四个乘积不变 | 较强，算出了常数 |
| [K6](#k6) | 五杆也能画直线 | 较弱，同 K3 |
| [K7](#k7) | 两根尖头杆反向转过相等的角 | 比较位置，不比较速度 |
| [K8](#k8) | 四根尖头杆依次夹角相等 | 比较位置，不比较速度 |
| [K9](#k9) | 中间两根杆三等分外侧两杆的夹角 | 写明了转角的范围 |

## 波塞利耶单元 {#peaucellier}

{{< fig num="7" src="/imgs/translation/kempe/fig-07.svg" caption="波塞利耶单元的骨架。（译者重绘）" alt="图七　O 点引出两条长杆到 A、B，A、B 同 C、P 组成菱形，An 垂直于 CP。" />}}

两根长杆 OA、OB 长为 L，菱形 ACBP 的边长为 r。平面取作二维欧氏空间，不必另选坐标系。

{{< source-code show="Plane PeaucellierCell" >}}

最后两行是肯普没有说的。同样的杆也可以压扁，使 C 与 P 重合，或者 A 与 B 重合，这两种情形要排除。

### K1　O、C、P 在一条直线上 {#k1}

> 从构造的对称可知，O、C、P 都在同一直线上。

[第三章](/zh/translations/kempe-straight-line-1877/peaucellier/)，原书第 [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png) 页。

{{< source-code show="PeaucellierCollinear" fold="peaucellier_collinear" >}}

**同原书的差别**　肯普直接从图上看出。这里假定 A ≠ B、C ≠ P，然后给出证明。

### K2　乘积 OC·OP 不变 {#k2}

> 由于 OA 和 AP 都不变，所以不论 C 和 P 离 O 多远多近，OC·OP 总是不变。

[第三章](/zh/translations/kempe-straight-line-1877/peaucellier/)，原书第 [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) 页。写成公式，就是

$$\langle C-O,\ P-O\rangle = L^2-r^2,\qquad |OC|\cdot|OP| = |L^2-r^2|.$$

{{< source-code show="PeaucellierProduct" fold="peaucellier_product" >}}

**同原书的差别**　没有实质差别。内积带正负号，所以也包括图九。那里长杆和短杆互换，O 位于 C、P 之间，内积为负。

### K3　P 走直线 {#k3}

> 那么 P 就会画出垂直于直线 OQ 的直线 PM。

[第三章](/zh/translations/kempe-straight-line-1877/peaucellier/)，原书第 [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png) 页，图六、图七。附加杆 QC 与 OQ 等长，所以 C 在过 O 的圆上。这时

$$\langle P-O,\ Q-O\rangle = \frac{L^2-r^2}{2}.$$

等号右边是常数，P 就始终落在一条垂直于 OQ 的直线上。

{{< source-code show="PeaucellierStraightLine" fold="peaucellier_straight_line" >}}

**同原书的差别**　比原书弱。这里证明 P 不会离开直线，没有证明它能走过多长一段。

**原书的一处误印**　第 [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) 页说直线的距离取决于 OA² − OP²，应为 OA² − AP²。同一页上方刚推出 OA² − AP² = OC·OP，而 OP 会随连杆移动而变。[扫描页](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png)上印的就是 OP，中译本已经改正。

## 哈特单元 {#hart}

{{< fig num="12" src="/imgs/translation/kempe/fig-12.svg" caption="哈特的反平行四边形。O、C、P、O′ 始终在一条直线上。（译者重绘）" alt="图十二　a、b、c、d 四个铰链由四根杆交叉连接，各杆上的 O、C、P、O′ 四点共线。" />}}

原书的铰链 a、b、c、d 在代码里写作 A、B、C、D，杆长 AB = CD = a，AD = CB = b。四根杆上各取一点，都按 t : (1 − t) 分割。原书的 C 点在代码里写作 `C'`，以免同铰链 C 相混。

{{< source-code show="Antiparallelogram O P C' O'" >}}

同样四根杆，不交叉时就是普通的平行四边形。`not_parallelogram` 排除的正是这种情形。

### K4　O、C、P、O′ 在一条直线上 {#k4}

> O、C、P、O′ 就在同一直线上。

[第四章](/zh/translations/kempe-straight-line-1877/four-bars/)，原书第 [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png) 页。

{{< source-code show="HartCollinear" fold="hart_collinear" >}}

**同原书的差别**　写明了单元必须是交叉的。比例 t 可以任取，分点落在铰链以外也成立。

### K5　四个乘积都不变 {#k5}

> 乘积 OC·OP 不变。同样可以证明 O′P·O′C 不变，OC·CO′ 和 OP·PO′ 也不变。

[第四章](/zh/translations/kempe-straight-line-1877/four-bars/)，原书第 [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png)–[20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png) 页。四个乘积都等于

$$\bigl|\,t(1-t)(b^2-a^2)\,\bigr|.$$

{{< source-code show="HartProducts" fold="hart_products" >}}

**同原书的差别**　比原书强。这里算出了常数，还证明四个乘积彼此相等。

### K6　五杆也能画直线 {#k6}

> 我们就得到五杆的直线机构。

[第四章](/zh/translations/kempe-straight-line-1877/four-bars/)，原书第 [20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png) 页。附加杆的装法同 K3 一样。

{{< source-code show="HartStraightLine" fold="hart_straight_line" >}}

**同原书的差别**　较弱之处同 K3。

## 反向机构与三等分角器 {#trisector}

{{< fig num="32" src="/imgs/translation/kempe/fig-32.svg" caption="三等分角器。张开最外面两根杆，中间两根自动把角分成三等份。（译者重绘）" alt="图三十二　四根尖头杆从左侧一个中心附近散开，彼此夹角相等，由小杆相连。" />}}

这里改用复数，把公共销轴放在原点。两根杆的夹角就是两个复数之比的辐角。

{{< source-code show="ComplexAntiparallelogram Reversor Trisector" >}}

`Reversor` 是六杆的反向机构。两个反平行四边形大小相似，共用一根杆（`shared`），小单元还要按图铰接在大单元的杆上（`pinned`）。`Trisector` 照样再接上第三个单元。

### K7　两根尖头杆反向转过相等的角 {#k7}

> 尖头的杆以相等的速度朝相反方向转动。

[第六章](/zh/translations/kempe-straight-line-1877/trisection/)，原书第 [40](https://www.gutenberg.org/files/25155/25155-page-images/p0040.png) 页，图三十、图三十一。

{{< source-code show="ReversorEqualTurns" fold="reversor_equal_turns" >}}

**同原书的差别**　比较的是每个位置上的夹角，不是速度。

### K8　四根尖头杆依次夹角相等 {#k8}

> 它有四根尖头杆从一个中心散开，相邻各杆夹角相等。

[第六章](/zh/translations/kempe-straight-line-1877/trisection/)，原书第 [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png) 页，图三十二。

{{< source-code show="TrisectorEqualTurns" fold="trisector_equal_turns" >}}

**同原书的差别**　夹角带方向，三步朝同一边转。

### K9　三等分角 {#k9}

> 如果我把最外面两根张开到任何所需的角度，你们会看到，中间两根恰好把这个角三等分。

[第六章](/zh/translations/kempe-straight-line-1877/trisection/)，原书第 [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png)–[42](https://www.gutenberg.org/files/25155/25155-page-images/p0042.png) 页。

{{< source-code show="TrisectorTrisects" fold="trisector_trisects" >}}

**同原书的差别**　写明了条件，每步转角 θ 要满足 |θ| < 60°。只看外侧两根杆，定不出中间两根在哪里。杆长不变，外侧两杆同样相距 90° 时，至少有两种位置：

| 每步转角 | 四根杆的方向 | 中间两杆是否三等分这个 90° 角 |
|:--|:--|:--|
| −30° | 0°、−30°、−60°、−90° | 是 |
| +90° | 0°、90°、180°、270° | 否 |

这不是说肯普错了，他只是没有说明指的是哪一种位置。

## 去掉前提会怎样

下面的例子都在 [Examples.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Examples.lean) 里证明了。同一文件还给出了满足全部前提的具体杆长，说明这些前提能够同时成立。

| 去掉的前提 | 会出现什么情形 |
|:--|:--|
| 菱形没有压扁（C ≠ P） | 杆长取 17 和 10，OC·OP 可以是 81，而不是 189。 |
| 哈特单元是交叉的 | 杆长 3、4、3、4 也能围成矩形，这时乘积是 25/4，而不是 7/4。 |
| 小单元铰接在大单元的杆上 | 把小单元沿共用杆翻转，两步转角就方向相反，不再相等。 |
| 每步转角小于 60° | 见 K9 的表。 |

## 没有形式化的内容

- 运动过程。每条命题只讲连杆的一个位置，没有证明各杆能从一个位置连续地动到另一个位置。
- 外侧两杆的任意夹角，是否都能用小于 60° 的转角达到。
- 图十的单元，以及画大半径圆的方法（图十七）。
- 西尔维斯特的斜缩放仪、四板机构和等分角器，以及双风筝一类的连杆。

## 自己运行

```bash
git clone https://github.com/yuhangzang/classics-lean4.git
cd classics-lean4
lake exe cache get && lake build
python3 scripts/check_statements.py
```

最后一条命令核对九条命题、对照表和证明是否一一对应，并确认证明只用了 Lean 的三条标准公理。

## 参考文献

1. Kempe, A. B. (1877). *How to Draw a Straight Line: A Lecture on Linkages*. London: Macmillan and Co. [古腾堡计划录文](https://www.gutenberg.org/ebooks/25155)，[扫描页](https://www.gutenberg.org/files/25155/25155-page-images/)。
2. Hart, H. (1875). On certain conversions of motion. *Messenger of Mathematics*, 4, 82–88, 116–120.
3. 版式参考 Terence Tao, [*Analysis I* 的 Lean 对照本](https://teorth.github.io/analysis/)。
