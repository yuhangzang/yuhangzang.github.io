---
title: "肯普连杆定理群的形式化：从直线机构到三等分角"
linkTitle: "肯普连杆定理群的形式化"
description: "在 Lean 4 与 Mathlib4 中机器验证肯普 1877 年《怎样画一条直线》中波塞利耶连杆、哈特反演器与三等分角器的九条几何定理，并为原书靠插图默示的四条隐含前提构造坐标反例。"
body_class: "ac-numbered-equations"
weight: 20
aliases: ["/translations/formalization/kempe-1877/"]
---

## 1. 百年直线难题与形式化的意外发现 {#background}

不用直尺，只靠只能画圆的铰接直杆，能不能画出一条绝对精确的直线？这个问题曾困扰了工业革命时期的工程师近一个世纪：瓦特（Watt）为蒸汽机设计的连杆只能近似走直线，连杆几何学家一度怀疑严格直线机构根本不存在。更进一步，尺规作图早已被证明无法[三等分任意角](https://zh.wikipedia.org/wiki/三等分角)，可只要换成铰接的[连杆机构](https://zh.wikipedia.org/wiki/连杆机构)，任意角竟能被精确三等分。

1877 年，英国数学家肯普（A. B. Kempe）在经典科普讲演[《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/) [[1]](#ref-1) 中，把波塞利耶（Peaucellier）的七杆直线机构、哈特（Hart）的五杆直线机构，以及他自己设计的反向机构与八杆三等分角器串成了一条清澈的几何主线。如[图 1(a)](#fig-1) 所示，两套直线机构背后的共同秘密是[圆反演](https://zh.wikipedia.org/wiki/反演)：在平面上固定反演中心 \(O\)，若点 \(C\) 与点 \(P\) 始终和 \(O\) 共线且满足乘积恒定 \(OC\cdot OP = R^2\)，那么只要用一根附加杆把点 \(C\) 约束在一个经过 \(O\) 的圆上（\(C\ne O\)），反演像点 \(P\) 就会严丝合缝地落在一条垂直于圆心连线 \(OQ\) 的直线上。

{{< fig num="1" src="/imgs/translation/kempe/inversion-overview.svg" caption="直线机构与三套连杆的统一脉络。(a) 圆反演定理：点 C 在经过反演中心 O 的圆上运动时，满足 OC·OP=R² 的像点 P 严格落在垂直于 OQ 的直线上；(b) 本篇在 Lean 4 中形式化的三套连杆及其隐含前提。" alt="图 1　双联示意图。(a) 经过反演中心 O 的输入圆经圆反演 OC·OP=R² 映成垂直于 OQ 的严格直线；(b) 列出波塞利耶 7 杆、哈特 5 杆与反向/三等分角器 6/8 杆三套连杆。" />}}

但肯普当年面对的是公众听众，许多“看图就懂”的几何前提并没有写进文字。把原书九条核心结论逐条搬进交互式定理证明器 [Lean 4](https://lean-lang.org/) 做[形式化验证](https://zh.wikipedia.org/wiki/形式化验证)时，机器不会替作者脑补插图：只要漏写哪怕一条非退化前提，证明就会当场卡住，逼着我们去构造对应的几何反例。结果，形式化不仅把九条定理全部在标准公理下证通（[图 1(b)](#fig-1)），还直接挖出了原书靠图默示的**四条关键前提**，并顺手抓出了 1877 年原刊第 15 页的一处印刷错误。

## 2. 波塞利耶单元：用菱形实现圆反演 {#peaucellier}

1864 年，法国工程军官波塞利耶（与 1871 年独立发现同一机构的利普金［Lipkin］）造出了史上第一套严格直线机构：[波塞利耶–利普金机械](https://zh.wikipedia.org/wiki/波塞利耶-利普金机械) [[2]](#ref-2)。如[图 2(a)](#fig-2) 所示，机构由两根等长长杆 \(OA=OB=L\) 与一个边长为 \(r\) 的菱形 \(ACBP\) 铰接而成。

在二维[欧几里得空间](https://zh.wikipedia.org/wiki/欧几里得空间)中，不依赖任何坐标选取，单凭向量内积就能推出波塞利耶单元的三条核心性质（对应原书[第三章](/zh/translations/kempe-straight-line-1877/peaucellier/)，机器验证证明见[附录 A](#peaucellier-code)）：
1. **三点共线**：\(O,C,P\) 始终落在同一直线上；
2. **反演乘积恒定**：不论连杆如何伸缩，内积与距离乘积恒满足
$$\langle C-O,\ P-O\rangle = L^2-r^2,\qquad |OC|\cdot|OP| = |L^2-r^2|;\tag{1}$$
由于内积带有正负号，式 (1) 同时覆盖了原书图九中长短杆互换、\(O\) 落在 \(C,P\) 之间的紧凑构型（此时内积为负）；
3. **描绘严格直线**：固定另一支点 \(Q\) 并加装第七根杆 \(QC\) 使 \(QC=OQ\)，只要 \(C\ne O\)，就有
$$\langle P-O,\ Q-O\rangle = \frac{L^2-r^2}{2},\tag{2}$$
等号右边是与连杆位置无关的常数，因此点 \(P\) 必然落在垂直于 \(OQ\) 的固定直线上。

{{< fig num="2" src="/imgs/translation/kempe/peaucellier-counterexample.svg" caption="波塞利耶单元与压扁菱形反例（坐标取自验证算例）。(a) 杆长 L=17, r=10 时，OC=9, OP=21，乘积恒为 189=17²−10²，附加杆 QC=OQ 驱动 P 走竖直线；(b) 去掉 C≠P 前提后，菱形沿对角线 AB 压扁使 C 与 P 重合于 (9,0)，杆长不变而乘积变为 81≠189。" alt="图 2　双联对照图。(a) 杆长 17 与 10 的波塞利耶单元，OC=9、OP=21、乘积 189；(b) 去掉 C 不等于 P 后菱形压扁，C 与 P 重合，乘积变为 81。" />}}

**补齐隐含前提与原书印错。** 肯普只从图上直观说“由对称可知 \(O,C,P\) 共线”。可一旦把它写成严格命题，就会立刻撞上一个漏洞：只给六条杆长约束，完全可以把菱形沿对角线压扁，使 \(C\) 与 \(P\) 重合（或 \(A\) 与 \(B\) 重合）。如[图 2(b)](#fig-2) 所示，取长杆 \(L=17\)、短杆 \(r=10\)，正常构型中 \(OC=9,\ OP=21\)，乘积确为 \(189=17^2-10^2\)；可一旦允许 \(C=P=(9,0)\)，六根杆的长度分毫不差，乘积却变成 \(9\times9=81\ne189\)。因此严格陈述必须明文补上 \(A\ne B\) 与 \(C\ne P\) 两条非退化前提。

此外，逐行核对原书第 [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) 页时还发现一处百年笔误：原刊说直线到 \(O\) 的距离取决于 \(OA^2-OP^2\)，实应为 \(OA^2-AP^2\)（即 \(L^2-r^2\)）。因为 \(OP\) 会随连杆移动不断变化，不可能决定一条固定直线的距离；对照影印扫描页确认这是 1877 年初版印错，本站中译本已作订正。

## 3. 哈特单元：少用两根杆的反平行四边形 {#hart}

波塞利耶直线机构连同附加杆一共需要 7 根杆。1875 年，哈特 [[3]](#ref-3) 发现只需 4 根杆就能实现同样的圆反演，加上驱动圆周的附加杆总共只要 **5 根杆**（对应原书[第四章](/zh/translations/kempe-straight-line-1877/four-bars/)）。如[图 3(a)](#fig-3) 所示，取两组等长杆 \(AB=CD=a\)、\(AD=CB=b\) 交叉连接成[反平行四边形](https://en.wikipedia.org/wiki/Antiparallelogram "英文维基百科")（哈特称其为反演器，[Hart’s inversor](https://en.wikipedia.org/wiki/Hart%27s_inversor "英文维基百科")），再在四根杆上按同一比例 \(t:(1-t)\) 取四个分点（为免与铰链 \(C\) 重名，下面把该杆上的分点记作 \(C'\)，四点依次为 \(O,C',P,O'\)）。

沿用同样的向量内积推演，可以严格证明哈特单元的三条性质（机器验证证明见[附录 B](#hart-code)）：
1. **四点恒共线**：对任意实数比例 \(t\)（甚至分点落在杆的延长线上时），\(O,C',P,O'\) 始终共线；
2. **四个反演乘积不仅恒定，而且彼此相等**：
$$|OC'|\cdot|OP| = |O'P|\cdot|O'C'| = |OC'|\cdot|C'O'| = |OP|\cdot|PO'| = \bigl|\,t(1-t)(b^2-a^2)\,\bigr|;\tag{3}$$
肯普原书只说这四个乘积各自为常数，严格推演顺手比原书证得更强，算出了统一精确常数并证明四者相等；
3. **五杆直线机构**：同式 (2) 一样加装一根等长附加杆 \(QC'=OQ\)（\(C'\ne O\)），点 \(P\) 满足
$$\langle P-O,\ Q-O\rangle = \frac{t(1-t)(b^2-a^2)}{2},\tag{4}$$
从而始终落在垂直于 \(OQ\) 的固定直线上。

{{< fig num="3" src="/imgs/translation/kempe/hart-counterexample.svg" caption="哈特单元与普通矩形反例（坐标取自验证算例）。(a) 杆长 a=26, b=40 的交叉反平行四边形，四杆中点 O, C′, P, O′ 恒共线且 OC′·OP=231；(b) 去掉交叉前提后，杆长 3, 4, 3, 4 围成普通矩形，中点 O, C′, P 不再共线，乘积变为 25/4 而非 7/4。" alt="图 3　双联对照图。(a) 哈特反平行四边形四中点共线；(b) 去掉交叉前提后围成 3 乘 4 矩形，中点构成三角形且乘积为 25/4 而非 7/4。" />}}

**补齐隐含前提。** 同样四根满足 \(AB=CD=a,\ AD=CB=b\) 的直杆，如果不交叉，就会围成普通的平行四边形。如[图 3(b)](#fig-3) 所示，取杆长 \(a=3,\ b=4\) 与中点 \(t=1/2\)，按式 (3) 交叉构型的乘积应为 \(\frac{1}{4}(4^2-3^2)=7/4\)；但若去掉“四杆必须交叉”的前提（也就是不排除两条对角线互相平分的普通平行四边形 \(A+C=B+D\)），让四杆围成 \(3\times4\) 矩形，中点 \(O,C',P\) 根本不共线，反而构成一个等腰三角形，且 \(|OC'|=|OP|=5/2\)，乘积变成 \(25/4\ne7/4\)。

## 4. 反向机构与三等分角器：为什么必须限制 |θ| < 60° {#trisector}

反平行四边形的威力不止于画直线。肯普在[第六章](/zh/translations/kempe-straight-line-1877/trisection/)把一大一小两个**相似**的反平行四边形共用一根长杆铰接起来，得到六杆**反向机构**：固定中间杆时，两侧的尖头杆总是朝相反方向转过相等的角。照同样方法再嵌套接上第三个更小的相似反平行四边形，便构成八杆**三等分角器**：四根尖头杆从同一销轴散开，相邻两杆之间的有向转角步步相等。

把公共销轴放在[复平面](https://zh.wikipedia.org/wiki/复平面)原点，每根尖头杆就可以直接表示为一个非零复数，相邻杆的夹角就是复数之比的辐角（机器验证证明见[附录 C](#trisector-code)）。于是这一章的三条核心结论化成了极简的辐角等式：
- **反向机构与三等分角器的等转角**：设四根尖头杆依次对应复数 \(z_0,z_1,z_2,z_3\)，则相邻有向转角严格相等，
$$\arg\!\left(\frac{z_1}{z_0}\right) = \arg\!\left(\frac{z_2}{z_1}\right) = \arg\!\left(\frac{z_3}{z_2}\right) = \theta;\tag{5}$$
- **精确三等分角**：当每步转角满足 \(|\theta| < \pi/3\)（即 \(|\theta| < 60^\circ\)）时，三步转角之和不会越过半周 \(\pm\pi\)，因此中间两杆精确三等分外侧两杆的夹角：
$$\arg\!\left(\frac{z_1}{z_0}\right) = \frac{1}{3}\arg\!\left(\frac{z_3}{z_0}\right),\qquad \arg\!\left(\frac{z_2}{z_0}\right) = \frac{2}{3}\arg\!\left(\frac{z_3}{z_0}\right).\tag{6}$$

{{< fig num="4" src="/imgs/translation/kempe/trisector-counterexample.svg" caption="三等分角器在相同杆长（8, 4, 2, 1）与相同外侧夹角（0° 与 −90°）下的两种合法构型。(a) 每步转角 θ=−30° 满足 |θ|<60°，中间两杆精准三等分 90°；(b) 每步转角 θ=+90° 虽仍满足相邻等角，却绕远路转了 270°，并不三等分该 90° 角。" alt="图 4　双联对照图。(a) 每步负 30 度将 90 度角三等分；(b) 同样杆长与外侧两杆，每步正 90 度绕 270 度并不三等分该角。" />}}

**补齐两条隐含前提。** 在证明反向机构与三等分角器时，严格推演又暴露出两处仅靠文字极易忽略的条件：
1. **小单元必须按图铰接在大单元的杆上**：两个相似反平行四边形仅仅“共用一根杆”还不够。把小单元沿共用杆做镜面翻折后，两个单元依然相似且共用该杆，但两步转角会变成一正一负，反向机构直接失效。
2. **每步转角必须满足 \(|\theta|<60^\circ\)**：肯普在讲演中说“把最外面两根杆张开到任意所需角度，中间两根就会把它三等分”。但只看外侧两杆的位置，并不能唯一决定中间两杆在哪儿。如[图 4](#fig-4) 所示，取肯普原书的杆长比例 \(8:4:2:1\)，保持外侧两杆始终在 \(0^\circ\) 与 \(-90^\circ\)（相距 \(90^\circ\)），机构至少有两种合法装配：每步转 \(-30^\circ\) 时（[图 4(a)](#fig-4)）中间两杆位于 \(-30^\circ,-60^\circ\)，精确三等分这个 \(90^\circ\) 角；可每步转 \(+90^\circ\) 时（[图 4(b)](#fig-4)）中间两杆跑到了 \(+90^\circ,180^\circ\)，三步绕远路共转 \(270^\circ\)，同样满足式 (5) 却根本没有三等分这个 \(90^\circ\) 角。肯普的讲演默认连杆从零角连续张开、停在 \(|\theta|<60^\circ\) 主分支；写进静态几何命题时，必须把这条分支条件明确补出来。

把这四条由机器证明逼出来的隐含前提，连同我们在 [`Examples.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Examples.lean) 中逐一构造并验证的反例汇总在[表 1](#tab-1)：

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">表 1</span> 原书靠插图默示的四条前提及其机器验证反例。</p>

| 原书默示的前提 | 精确数学条件 | 去掉该前提后的反例 |
|:--|:--|:--|
| 波塞利耶菱形未压扁 | \(A\ne B,\ C\ne P\) | 杆长 \(17, 10\) 时令 \(C=P=(9,0)\)，\(OC\cdot OP=81\ne189\)（[图 2(b)](#fig-2)） |
| 哈特四杆必须交叉 | \(A+C\ne B+D\) | 杆长 \(3,4,3,4\) 围成矩形，中点不共线且 \(OC'\cdot OP=25/4\ne7/4\)（[图 3(b)](#fig-3)） |
| 小单元铰接在大单元杆上 | 小单元销轴钉在大单元长杆对应分点 | 小单元沿共用杆翻折后仍相似，但两步转角符号相反 |
| 停在三等分主分支 | 每步转角 \(\lvert\theta\rvert<60^\circ\) | 外侧同夹 \(90^\circ\) 时，\(+90^\circ\) 步长绕转 \(270^\circ\) 不三等分（[图 4(b)](#fig-4)） |

## 5. 九条定理与原书对照 {#scope}

[表 2](#tab-2) 按原书顺序列出九条形式化命题及其与肯普原书陈述的对应关系（全部证明仅依赖 Lean 4 的三条标准公理）。

<p id="tab-2" class="ac-table-caption"><span class="td-fig-label">表 2</span> 九条形式化命题与肯普（1877）原书陈述对照。</p>

| 所属机构 | 形式命题 | 核心结论 | 同原书的差异 |
|:--|:--|:--|:--|
| 波塞利耶单元 | [`PeaucellierCollinear`](#peaucellier-code) | \(O,C,P\) 三点共线 | 显式写出 \(A\ne B, C\ne P\) |
| 波塞利耶单元 | [`PeaucellierProduct`](#peaucellier-code) | \(OC\cdot OP = L^2-r^2\) | 一致，带号内积同时覆盖图九 |
| 波塞利耶单元 | [`PeaucellierStraightLine`](#peaucellier-code) | \(P\) 落在垂直于 \(OQ\) 的直线上 | 刻画静态构型，未证轨迹覆盖长度 |
| 哈特单元 | [`HartCollinear`](#hart-code) | \(O,C',P,O'\) 四点共线 | 显式写出交叉条件，\(t\) 可取任意实数 |
| 哈特单元 | [`HartProducts`](#hart-code) | 四个反演乘积全等于 \(\lvert t(1-t)(b^2-a^2)\rvert\) | 算出精确常数并证四者相等 |
| 哈特单元 | [`HartStraightLine`](#hart-code) | 五杆机构画出严格直线 | 刻画静态构型，未证轨迹覆盖长度 |
| 反向机构 | [`ReversorEqualTurns`](#trisector-code) | 两根尖头杆与中杆夹角相等 | 比较位置夹角，而非瞬时角速度 |
| 三等分角器 | [`TrisectorEqualTurns`](#trisector-code) | 四根尖头杆相邻有向转角相等 | 比较有向夹角，显式要求小单元铰接在大单元杆上 |
| 三等分角器 | [`TrisectorTrisects`](#trisector-code) | 中间两杆精确三等分外侧夹角 | 显式写出分支条件 \(\lvert\theta\rvert<60^\circ\) |

本篇聚焦上述三套机构的静态几何性质；原书中的连续运动轨迹、机构死点（肯普注 12）、外侧任意夹角的可达性，以及图十变体、画大半径圆（图十七）、西尔维斯特（Sylvester）斜缩放仪与四板机构（图十三至十六）、双风筝连杆（图十八至二十七）和等分角器（图三十三）留待后续扩展。

## 6. 相关工作 {#related-work}

**关于平面连杆与直线机构的经典理论。** 波塞利耶 [[2]](#ref-2)（1864）与利普金（1871）各自独立发明了七杆反演直线机构，首次从理论上解决了不用直尺画严格直线的难题；哈特 [[3]](#ref-3)（1875）进一步用交叉四杆反平行四边形把所需杆数从 7 根减到 5 根。肯普在 1876 年发表了著名的[普遍性定理](https://en.wikipedia.org/wiki/Kempe%27s_universality_theorem "英文维基百科") [[4]](#ref-4)，宣称平面上任意有界代数曲线都可以由连杆机构精确描绘，并在次年的科普讲演 [[1]](#ref-1) 中系统展示了上述直线机构与三等分角器。肯普 1876 年的普遍性证明同样隐含了退化构型漏洞，直到卡波维奇（Kapovich）与米尔森（Millson）[[5]](#ref-5)（2002）才用现代代数几何与拓扑工具给出了严格证明。**本文的区别**在于回到肯普 1877 年讲演中最基础的九条连杆定理，将每一条几何陈述直接写成可执行的机器命题，并用具体坐标为原书靠插图默示的四条前提构造机器验证反例。

**关于几何定理的交互式形式化。** 基于 Lean 4 与 Mathlib4 [[6]](#ref-6) 的欧氏几何和复分析基础设施，现代证明助手已经能够在无坐标系内积空间与复平面上直接表达古典平面几何。**本文的区别**在于采用声明与证明分离、并随附算例与反例的组织方式：全部九条命题集中在无证明文件 [`Statements.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Statements.lean) 中直接对照原著，配套 `Examples.lean` 同时给出满足全部前提的具体杆长与去掉前提后的反例，完整刻画每条假设的必要性。

## 7. 总结 {#summary}

本文用 Lean 4 与 Mathlib4 完成了肯普 1877 年《怎样画一条直线》中波塞利耶直线机构、哈特五杆反演器与八杆三等分角器九条核心定理的机器验证，显式补全了原书靠插图默示的四条非退化与分支前提，并给出对应的机器验证反例及原书笔误勘误。

## 8. 参考文献 {#references}

<ol class="ac-references">
<li id="ref-1">A. B. Kempe. <a href="https://www.gutenberg.org/ebooks/25155">How to Draw a Straight Line: A Lecture on Linkages</a>. London: Macmillan and Co., 1877. （<a href="https://www.gutenberg.org/files/25155/25155-page-images/">扫描页</a>；<a href="/zh/translations/kempe-straight-line-1877/">中译本</a>）</li>
<li id="ref-2">C.-N. Peaucellier. Lettre au rédacteur. <em>Nouvelles Annales de Mathématiques</em>, 2e série, 3:414–415, 1864.</li>
<li id="ref-3">H. Hart. On certain conversions of motion. <em>Messenger of Mathematics</em>, 4:82–88, 116–120, 1875.</li>
<li id="ref-4">A. B. Kempe. <a href="https://doi.org/10.1112/plms/s1-7.1.213">On a general method of describing plane curves of the nth degree by linkwork</a>. <em>Proceedings of the London Mathematical Society</em>, s1-7(1):213–216, 1876.</li>
<li id="ref-5">M. Kapovich and J. J. Millson. <a href="https://doi.org/10.1016/S0040-9383(01)00034-9">Universality theorems for configuration spaces of planar linkages</a>. <em>Topology</em>, 41(6):1051–1107, 2002.</li>
<li id="ref-6">L. de Moura and S. Ullrich. <a href="https://doi.org/10.1007/978-3-030-79876-5_37">The Lean 4 theorem prover and programming language</a>. In <em>CADE-28</em>, pp. 625–635, 2021.</li>
</ol>

## 附录 {#appendix}

本文全部可复现的 Lean 4 命题、证明、反例与配图脚本开源在 [GitHub Repo](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/Kempe1877)。以下按三大机构收录全部 28 个声明（默认折叠，代码内带点线的标识符可点击跳转到定义）。

### 附录 A　波塞利耶单元的 Lean 4 命题与证明 {#peaucellier-code}

#### 1. 平面与波塞利耶单元定义

{{< source-code fold="Plane PeaucellierCell" >}}

#### 2. O、C、P 三点共线

> 从构造的对称可知，O、C、P 都在同一直线上。（[第三章](/zh/translations/kempe-straight-line-1877/peaucellier/)，原书第 [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png) 页）

{{< source-code fold="PeaucellierCollinear peaucellier_collinear" >}}

#### 3. 乘积 OC·OP 不变

> 由于 OA 和 AP 都不变，所以不论 C 和 P 离 O 多远多近，OC·OP 总是不变。（原书第 [15](https://www.gutenberg.org/files/25155/25155-page-images/p0015.png) 页）

{{< source-code fold="PeaucellierProduct peaucellier_product" >}}

#### 4. P 沿严格直线运动

> 那么 P 就会画出垂直于直线 OQ 的直线 PM。（原书第 [14](https://www.gutenberg.org/files/25155/25155-page-images/p0014.png) 页，图六、图七）

{{< source-code fold="PeaucellierStraightLine peaucellier_straight_line" >}}

### 附录 B　哈特单元的 Lean 4 命题与证明 {#hart-code}

#### 1. 反平行四边形与等比分点定义

{{< source-code fold="Antiparallelogram O P C' O'" >}}

#### 2. O、C′、P、O′ 四点共线

> O、C、P、O′ 就在同一直线上。（[第四章](/zh/translations/kempe-straight-line-1877/four-bars/)，原书第 [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png) 页）

{{< source-code fold="HartCollinear hart_collinear" >}}

#### 3. 四个反演乘积恒定且相等

> 乘积 OC·OP 不变。同样可以证明 O′P·O′C 不变，OC·CO′ 和 OP·PO′ 也不变。（原书第 [19](https://www.gutenberg.org/files/25155/25155-page-images/p0019.png)–[20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png) 页）

{{< source-code fold="HartProducts hart_products" >}}

#### 4. 五杆直线机构

> 我们就得到五杆的直线机构。（原书第 [20](https://www.gutenberg.org/files/25155/25155-page-images/p0020.png) 页）

{{< source-code fold="HartStraightLine hart_straight_line" >}}

### 附录 C　反向机构与三等分角器的 Lean 4 命题与证明 {#trisector-code}

#### 1. 复平面反平行四边形、反向机构与三等分角器定义

{{< source-code fold="ComplexAntiparallelogram Reversor Trisector" >}}

#### 2. 反向机构：两根尖头杆反向等角转动

> 尖头的杆以相等的速度朝相反方向转动。（[第六章](/zh/translations/kempe-straight-line-1877/trisection/)，原书第 [40](https://www.gutenberg.org/files/25155/25155-page-images/p0040.png) 页，图三十、图三十一）

{{< source-code fold="ReversorEqualTurns reversor_equal_turns" >}}

#### 3. 三等分角器：四根尖头杆依次夹角相等

> 它有四根尖头杆从一个中心散开，相邻各杆夹角相等。（原书第 [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png) 页，图三十二）

{{< source-code fold="TrisectorEqualTurns trisector_equal_turns" >}}

#### 4. 三等分角

> 如果我把最外面两根张开到任何所需的角度，你们会看到，中间两根恰好把这个角三等分。（原书第 [41](https://www.gutenberg.org/files/25155/25155-page-images/p0041.png)–[42](https://www.gutenberg.org/files/25155/25155-page-images/p0042.png) 页）

{{< source-code fold="TrisectorTrisects trisector_trisects" >}}
