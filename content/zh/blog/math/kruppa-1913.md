---
title: "克鲁帕五点问题新解：从六次曲线相切到本质矩阵"
linkTitle: "克鲁帕五点问题新解"
description: "在克鲁帕 1913 年的倒数坐标下，用同一个 2×2 Gram 矩阵统一解释两条六次曲线在假解 c 处的恒定相切并推出本质矩阵三次方程，同时补上一般位置恰有十解的有理数精确认证与 1990 年表 1 的独立复算。"
body_class: "ac-numbered-equations"
weight: 10
aliases: ["/translations/simulations/kruppa-1913/"]
---

## 1. 克鲁帕五点问题与相切悬案 {#background}

计算机视觉里的克鲁帕（Kruppa）[五点问题](https://en.wikipedia.org/wiki/Eight-point_algorithm#Using_fewer_than_eight_points "英文维基百科")问的是：如[图 1](#fig-1) 所示，用[内参](https://en.wikipedia.org/wiki/Camera_resectioning "英文维基百科")已知的相机在不同位置拍下两张照片 \(I_1, I_2\)，只要标出空间中 5 个点在 \(I_1, I_2\) 上的[对应位置](https://zh.wikipedia.org/wiki/图像匹配问题)，如何反推出两台相机之间的相对旋转和平移方向？它是[运动恢复结构（SfM）](https://zh.wikipedia.org/wiki/运动推断结构)与视觉 [SLAM](https://zh.wikipedia.org/wiki/即時定位與地圖構建) 中估计两视图相对位姿的最小解基础。

{{< fig num="1" src="/imgs/translation/kruppa/five-point.svg" caption="五点问题示意图：已知空间中 5 个点在两张照片 I₁, I₂ 上的对应像点 a–e 与 a′–e′，求两台相机之间的相对旋转 R 与平移方向 t；光心连线 O₁O₂ 穿过 I₁, I₂ 得到的交点 x、x′ 即核点。" alt="图 1　两台相机光心 O1 与 O2 拍摄空间中的五个点 A、B、C、D、E，在两张照片 I1 与 I2 上分别投影为 a 至 e 与 a′ 至 e′，基线 O1O2 穿过两张照片得到核点 x 与 x′。" />}}

1913 年，克鲁帕在[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/) [[1]](#ref-1) 中最早给出了代数解法。沿用[图 1](#fig-1) 的记号，他把求 \((R, t)\) 拆成了两步：先找一对[核点](https://zh.wikipedia.org/wiki/对极几何) \(x\) 和 \(x'\)（即两台相机光心 \(O_1,O_2\) 各自在另一张照片上的投影），核点一找到，基线 \(O_1O_2\) 的方向（也就是平移方向 \(t\)）就定下来了，再由核点反推出旋转 \(R\)。具体来说，克鲁帕先对核点坐标做了一次倒数换元得到坐标 \(u\)（详见[第 2 节](#add-equations)）：只要知道 \(u\)，就能用 5 对已知像点（\(a\text{–}e\) 与 \(a'\text{–}e'\)）算出照片 \(I_2\) 对应的 \(u'\)，再把剩下的约束写成关于 \(u\) 的两个六次方程。如[图 2(a)](#fig-2) 所示，在倒数坐标 \(u\) 平面上，每个方程都画出一条六次曲线，两条曲线的交点就是待筛选的候选点（其中合法交点再映回照片 \(I_1\) 上的核点 \(x\)）。

{{< fig num="2" src="/imgs/translation/kruppa/sextics-and-twist.svg" caption="克鲁帕求核点与相机定向的直观示意。(a) 倒数坐标 u 平面上两条六次曲线求交，合法交点映回照片 I₁ 上的候选核点 x，而假解 c 处两条曲线擦边相切（无法映回合法核点）；(b) 保持基线 O₁O₂ 与核点 x、x′ 不动，将第二台相机绕基线翻转 180°，得到一对核点对应的两种定向。" alt="图 2　双联示意图。(a) 展示倒数坐标 u 平面上曲线 A=0 与 B=0 的合法候选交点、其他假解与 c 处相切；(b) 展示第二台相机绕基线 O1O2 翻转 180 度得到两种定向。" />}}

只给 5 对对应点时，满足约束的相机位姿 \((R, t)\) 并不唯一，就像一元二次方程总有 2 个根一样（这里连同复数解一起计数，候选解的个数才不随具体数据变化；实际应用里先用“空间点位于两台相机前方”筛掉物理上不可行的解，往往仍会留下多组候选，例如[第 6 节](#decic-check)的算例还剩 3 组，最终再靠第 6 个及更多对应点挑出唯一真解）。按[贝祖定理](https://zh.wikipedia.org/wiki/贝祖定理)，复射影平面上两条六次曲线计重数共有 \(6\times6=36\) 个交点名额；就像解分式方程去分母会引入“增根”一样，化简过程中也会混进一批代回原坐标不合法的**假解**，必须从 36 个名额里扣除。克鲁帕扣掉假解后，算出一般还剩 **11 对**候选核点。而如[图 2(b)](#fig-2) 所示，给定一对核点后，把第二台相机绕基线 \(O_1O_2\) 翻转 \(180^\circ\)，核点 \(x,x'\) 不动、五对视线却依然两两相交，所以每对核点对应 2 个不同的旋转 \(R\)。克鲁帕由此得出：五点问题一般有 \(2\times11=22\) 组候选位姿 \((R, t)\)。

直到 1988 年，德马聚尔（Demazure）[[2]](#ref-2) 才推翻了克鲁帕“11 对解”的计数结论：他绕开核点和六次曲线，直接分析[本质矩阵](https://en.wikipedia.org/wiki/Essential_matrix "英文维基百科")所满足的代数方程，证明一般情形下其实只有 **10 对**解（共 20 组候选位姿 \((R, t)\)）。这留下了一个悬案：既然答案是 10，克鲁帕 1913 年的推导究竟错在了哪一步？两年后，福热拉（Faugeras）和梅班克（Maybank）[[3]](#ref-3) 顺着克鲁帕的原路用符号计算软件 MAPLE 重算了一遍，证实他的四个方程全都没有写错，错只在数交点时：两条六次曲线在其中一个假解 \(c\) 处**相切**。

{{< fig num="3" src="/imgs/translation/kruppa/tangency-multiplicity.svg" caption="为什么相切占 2 个交点名额。(a) 二次曲线模型：直线 y=x 与抛物线 y=x+x² 在原点相切，上移 ε 后分裂为横坐标 ±√ε 的两个交点；(b) 局部放大两条六次曲线在 c 处：共享公切线但弯曲程度不同，施加微小扰动同样分裂为两个交点。" alt="图 3　双联图。(a) 直线 y=x 切抛物线 y=x+x²，微移 ε 分裂为 ±√ε 两交点；(b) 局部放大两条六次曲线在 c 处，共享公切线而曲率不同，微扰后同样分裂成两个交点。" />}}

注意，假解和相切是两回事（\(c\) 本来就是不合法的增根，无论相不相切都要踢掉），而相切意味着两个交点重合在了一起：如[图 3(a)](#fig-3) 所示，直线 \(y=x\) 切抛物线 \(y=x+x^2\) 于原点，联立得 \(x^2=0\)，把直线微微上移成 \(y=x+\epsilon\)，这一个切点立刻分裂成两个交点（横坐标 \(\pm\sqrt{\epsilon}\)）。对任意次数的光滑曲线，在切点附近放大看都是同样的道理（[图 3(b)](#fig-3)）：切线相同就意味着至少 2 个交点重合在一起（[第 3 节](#exactly-two)还会验证，两条六次曲线在 \(c\) 处恰好重合了 2 个）。于是假解 \(c\) 一个人就占掉了 36 个名额里的 2 个，克鲁帕以为那里只是普通交叉、只扣了 1；把漏扣的这 1 次补上后，克鲁帕原法与德马聚尔的 10 解结论严丝合缝地对上了。

一般来说，平面上两条曲线相交，大多是直接交叉而过；刚好擦边相切需要两条曲线在交点处斜率完全一致，本该是凑巧才会发生的特例。可在五点问题里，只要处于一般位置，无论怎么移动相机、怎么挪动空间中的 5 个点，那两条六次曲线每次都会在同一个假解 \(c\) 处相切。这显然不是巧合，背后一定藏着某种始终成立的代数结构。

## 2. 把两个方程加起来 {#add-equations}

怎样从方程本身直接看出两条曲线相切？把[图 3(a)](#fig-3) 里的直线和抛物线改写一下：

$$A=x-y,\qquad B=y-x-x^2.\tag{1}$$

单独看 \(A=0\) 或 \(B=0\)，原点都只是单点，联立起来怎么就成了二重交点？因为它们在原点处的一次项恰好相反：**两个方程相加，一次项抵消，只剩二次项**。克鲁帕证明了 \(c\) 分别是两条六次曲线的单点，却没把两式合起来看。照着式 (1) 的思路，把克鲁帕的两个方程也加起来，相切的原因马上就浮出来了。

先整理一下原文的[式 (6)、(6a)、(6b)](/zh/translations/kruppa-1913/four-equations/)。沿用[图 1](#fig-1) 的记号，在两张照片 \(I_1, I_2\) 上分别把前三个对应像点选作坐标三角形的三个顶点（照片 \(I_1\) 取 \(a,b,c\)，照片 \(I_2\) 取 \(a',b',c'\)），照片 \(I_1\) 上的待求核点记作[齐次坐标](https://zh.wikipedia.org/wiki/齐次坐标) \(x=(x_1:x_2:x_3)\)。克鲁帕先对核点坐标做了一个倒数变换：

$$u=(1/x_1:1/x_2:1/x_3),\qquad x=\Phi(u)=(u_2u_3:u_3u_1:u_1u_2).\tag{2}$$

倒数变换 \(\Phi\) 的好处是把经过三角形顶点的二次约束化成了线性式；同时也直接解释了假解从何而来：当 \(u\) 三个坐标全非零时 \(\Phi\) 一一可逆，但一旦落到顶点 \(c=(0:0:1)\)，代回 \(\Phi\) 就会塌缩成无效零向量 \((0,0,0)\)，不再代表照片 \(I_1\) 上的任何点（[图 4(b)](#fig-4)）。

照片 \(I_2\) 上的所有像点、核点坐标和代数式一律加撇（例如顶点 \(a',b',c'\)、第四个像点 \(d'\)、核点倒数坐标 \(u'\)）。记照片 \(I_1\) 的第四个像点在坐标三角形 \(abc\) 中的坐标为 \(d=(d_1:d_2:d_3)\)，构造二维向量

$$w(d)=\begin{pmatrix}d_1u_1-d_3u_3\\d_2u_2-d_3u_3\end{pmatrix}.\tag{3}$$

如[图 4(a)](#fig-4) 所示，从照片 \(I_1\) 的核点 \(x\) 出发望向 \(a,b,c,d\) 四点形成四条射线；在倒数坐标下，这四条射线的[交比](https://zh.wikipedia.org/wiki/交比)恰好完全由二维向量 \(w(d)\) 的方向决定。由于两台相机拍的是同一组空间点，照片 \(I_1\) 与 \(I_2\) 中对应的四射线交比必须相等，因此原文式 (6) 说的就是 \(w(d)\) 与 \(w'(d')\) 成比例；把第四个点换成第五个点 \(e\) 又得一式。把两条成比例条件写成二阶行列式为零，就得到关于照片 \(I_2\) 核点坐标 \(u'\) 的两个齐次线性方程，系数都是 \(u\) 的一次式。两行系数做叉乘即可解出二次映射 \(u'=\Sigma(u)\)，每个分量都是 \(u\) 的二次式。

{{< fig num="4" src="/imgs/translation/kruppa/triangle-transform.svg" caption="倒数坐标与假解的来源。(a) 在照片 I₁ 上以 a, b, c 为坐标三角形，核点 x 发出的四条射线交比决定二维向量 w(d) 的方向；(b) 倒数变换 Φ 把一般点映为合法核点，但把顶点 c=(0:0:1) 塌缩为无效零向量 (0,0,0)。" alt="图 4　双联图。(a) 照片 I1 上的坐标三角形 abc 与核点 x 发出的四射线交比；(b) 倒数变换把一般点 u 映为合法核点 x，把顶点 c=(0:0:1) 塌缩为 (0,0,0)。" />}}

把 \(u'=\Sigma(u)\) 代入另外两个方程，得到两条六次曲线：

$$\begin{aligned}
A&=MC'-M'C=0,\\
B&=NC'-N'C=0,
\end{aligned}\tag{4}$$

其中

$$\begin{aligned}
M&=\delta_{12}u_3^2+2\delta_1u_2u_3+\delta_{13}u_2^2,\\
N&=\delta_{12}u_3^2+2\delta_2u_1u_3+\delta_{23}u_1^2,\\
C&=\delta_{12}u_3^2+\delta_1u_2u_3+\delta_2u_1u_3-\delta_3u_1u_2.
\end{aligned}\tag{5}$$

式 (5) 中的六个常数 \(\delta\) 只取决于照片 \(I_1\) 前三个像点 \(a,b,c\) 的几何位置（[第 4 节](#gram-matrix)会揭开它们的几何含义），照片 \(I_2\) 对应的 \(M',N',C'\) 形式完全相同。代入二次映射 \(u'=\Sigma(u)\) 后，带撇的二次式变为四次式，乘上不带撇的二次式，便得到六次曲线 \(A=0\) 与 \(B=0\)。

现在聚焦到 \(u\) 平面上的顶点 \(c=(0:0:1)\)。令 \(u_3=1\)，把式 (5) 展开到 \(u_1,u_2\) 的一次项，立刻能看出一个惊人的关系：截至一次项，\(C\) 恰好是 \(M\) 和 \(N\) 的平均值。于是记

$$\begin{aligned}
Q&=M+N-2C\\
 &=\delta_{23}u_1^2+2\delta_3u_1u_2+\delta_{13}u_2^2,
\end{aligned}\tag{6}$$

把式 (4) 里的两个方程相加，就有

$$\begin{aligned}
A+B&=(M+N)C'-(M'+N')C\\
&=(2C+Q)C'-(2C'+Q')C\\
&=QC'-Q'C.
\end{aligned}\tag{7}$$

观察式 (7) 右边的两项在 \(c=(0:0:1)\) 附近的最低次数：
- **\(Q\) 从二次项开始**：式 (6) 根本不含 \(u_3\)，自然既无常数项也无一次项。
- **\(Q'\) 同样从二次项开始**：把 \(u=c=(0:0:1)\) 代入式 (3)，\(w(d)\) 和 \(w(e)\) 的两个分量各自相等，于是照片 \(I_1, I_2\) 之间的成比例条件退化成 \(d'_1u'_1=d'_2u'_2\) 和 \(e'_1u'_1=e'_2u'_2\)。一般位置下该齐次方程组只有零解 \(u'_1=u'_2=0\)，也就是 \(u'=c'\)。因此 \(\Sigma\) 必然把 \(c\) 映到 \(c'\)，\(u'_1,u'_2\) 在 \(c\) 处均为零，\(Q'\) 也从二次项开始。

于是，只要满足上述一般位置条件（确保 \(\Sigma(c)=c'\)），\(A+B\) 在 \(c\) 处的一次项就恒为零，即梯度满足 \(\nabla A(c)+\nabla B(c)=0\)；当两条六次曲线在 \(c\) 处光滑（各自梯度非零，一般位置下恒成立）时，两者必然拥有同一条公切线。整个推导甚至连 \(\Sigma\) 的展开式都用不着写。

## 3. 恰好计两次 {#exactly-two}

有公切线只保证交点重数**至少**为 2。如果两条曲线不仅斜率相同，连弯曲程度也恰好一致（例如把[图 3(a)](#fig-3) 的抛物线换成三次曲线 \(y=x+x^3\)），一次项同样会抵消，但交点重数就会跳到 3 或更高。怎么确认两条六次曲线在 \(c\) 处**恰好**占 2 个交点，而不是 3 个以上？

沿着光滑曲线 \(A=0\) 贴近 \(c\) 点走一小步即可。设 \(A=0\) 在 \(c\) 处的切向量为 \(v\)，局部参数化写成 \((u_1,u_2)=tv+O(t^2)\)。沿途恒有 \(A\equiv0\)，代入式 (7) 得

$$B=(A+B)\big|_{A=0}=\alpha t^2+O(t^3).\tag{8}$$

只要二次项系数 \(\alpha\ne0\)，重数就恰好是 2。因为切向量可以直接取 \(v=(-A_{u_2},A_{u_1})\big|_c\)，所以 \(\alpha\) 是输入像点坐标的有理函数。要证明系数 \(\alpha\) 在“一般情形”下非零，其实只需找到**一组**具体像点数据算出 \(\alpha\ne0\)：正如一个非零一元多项式只会在有限个孤立点上取零一样，只要分子不是恒为零的多项式，它在绝大多数输入数据上都不会为零。在[附录 B.7](#tangency-code)中，取一组极简整数坐标即可直接手算出 \(B=-t^2+O(t^3)\)，二次项系数 \(\alpha=-1\ne0\)，无需借助计算机就能确认 \(c\) 处重数在一般情形下恰好为 2。

顺手把其余剔除点的重数一并精确算出来，两组不同的有理数算例给出完全一致的账目（[图 5](#fig-5) 与[表 1](#tab-1)）：

{{< fig num="5" src="/imgs/translation/kruppa/bezout-count.svg" caption="贝祖定理的 36 个交点账目：每一格代表一个交点（计重数），顶点 c 实占两格（高亮标出克鲁帕漏扣的那一次），扣除 26 个假解后恰剩 10 对核点。" alt="图 5　六乘六共三十六格，顶点 a 与 b 各占三格，顶点 c 占两格（第二格标出加一），三个基点占十二格，分母圆锥曲线占六格，余下十个真解。" />}}

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">表 1</span> 克鲁帕（1913）与精确复算的 36 个交点计数对照。</p>

| 要剔除的交点 | 克鲁帕（1913） | 精确复算 |
|:--|:--:|:--:|
| 顶点 \(a,b\) | \(3+3\) | \(3+3\) |
| 顶点 \(c\) | 1 | **2** |
| \(\Sigma\) 三个分量同时为零的基点 | \(3\times4\) | \(3\times4\) |
| 分母 \(C,C'\) 共同为零的其余交点 | 6 | 6 |
| 余下（核点对数） | **11** | **10** |

“第 11 个解”的下落就此水落石出：顶点 \(c\) 一个人占掉了 2 个交点而非 1 个，剩下 \(36-26=10\) 对核点，对应 \(2\times10=20\) 组候选位姿 \((R, t)\)。

当然，光把剔除数算到 26 还不够严格：剩下的 10 个根里有没有可能出现重根，或者某个根代回原式变成 \(0/0\)？好在“无重根”和“代回不出现 \(0/0\)”同样可以写成输入像点坐标的多项式非零条件，因此同样只需一组有理数算例即可证明在一般位置下不会发生。完整的代数证明放在[附录 A](#proof)。

## 4. 藏在 M+N−2C 背后的 Gram 矩阵 {#gram-matrix}

前面的恒等式 (7) 虽然简洁，但留下一个结构上的疑问：为什么偏偏是 \(M+N-2C\) 消掉了 \(u_3\)？如果把 \(M,N\) 看作两个向量的模长平方，把 \(C\) 看作两向量的内积，\(M+N-2C\) 正好就是两向量之差的模长平方。\(M,N,C\) 背后真的藏着这样两个向量吗？

把照片 \(I_1\) 前三个像点对应的归一化视线向量仍记作 \(a,b,c\)，按列排成 \(3\times3\) 矩阵 \(H=(a,b,c)\)。照片 \(I_1\) 的这三条视线两两做内积，得到对称的内积矩阵 \(S=H^\top H\)（在射影几何里，\(S\) 正是绝对圆锥曲线在坐标三角形 \(abc\) 下的对称矩阵）。原文式 (1) 之前定义的六个常数 \(\delta_{12},\delta_{13},\delta_{23},\delta_1,\delta_2,\delta_3\)，恰是 \(S\) 的六个二阶子式（对角元对应[伴随矩阵](https://zh.wikipedia.org/wiki/伴随矩阵) \(\operatorname{adj}(S)\) 的对角项，非对角元相差负号）。记 \(\Delta=\det(H^\top H)\)，再记 \(H^{-\top}\) 的三列为 \(h_1,h_2,h_3\)，则有 \(\Delta\, h_i^\top h_j = \bigl(\operatorname{adj}(S)\bigr)_{ij}\)。

现在构造两个三维向量：

$$p=u_1h_1-u_3h_3,\qquad q=u_2h_2-u_3h_3.\tag{9}$$

向量 \(p,q\) 的几何意义非常直观：把照片 \(I_1\) 核点的相机坐标 \(H(1/u_1,1/u_2,1/u_3)^\top\) 分别与 \(p,q\) 做内积，利用 \(H^\top H^{-\top}=I\) 直接得到 \(1-1=0\)；再与三角形顶点做内积，又有 \(p^\top b=q^\top a=(p-q)^\top c=0\)。也就是说，\(p,q,p-q\) 正是照片 \(I_1\) 上从核点 \(x\) 分别连向 \(b,a,c\) 的三条极线。

直接展开 \(p,q\) 的内积并用 \(\Delta\,h_i^\top h_j\) 代换各个 \(\delta\)，立刻就能看出 \(M,N,C\) 正是向量 \(p,q\) 组成的 \(2\times2\) [Gram 矩阵](https://zh.wikipedia.org/wiki/格拉姆矩阵)（乘上常数 \(\Delta\)）：

$$\begin{pmatrix}N&C\\ C&M\end{pmatrix}
=\Delta\begin{pmatrix}p^\top p&p^\top q\\q^\top p&q^\top q\end{pmatrix}.\tag{10}$$

于是式 (6) 里看上去像是凑出来的消去，立刻有了透明的几何解释：

$$\begin{aligned}
Q&=\Delta(p-q)^\top(p-q),\\
p-q&=u_1h_1-u_2h_2.
\end{aligned}\tag{11}$$

{{< fig num="6" src="/imgs/translation/kruppa/gram-vectors.svg" caption="为什么 M+N−2C 在 c 处自动从二阶开始。(a) 在 c=(0:0:1) 处向量 p 与 q 重合于 −h₃，离开一小步后的差向量 p−q 是一阶小量；(b) 将 M, N, C 写成内积后，Q=Δ‖p−q‖² 作为一阶小量的平方自然从二阶项开始。" alt="图 6　双联图。(a) 在 c 处 p 与 q 重合于负 h3，差向量 p 减 q 为一阶小量；(b) Q 等于 Delta 乘以 p 减 q 的模长平方，故从二阶项开始。" />}}

如[图 6(a)](#fig-6) 所示，在顶点 \(c=(0:0:1)\) 处，\(p\) 和 \(q\) 都退化到同一个向量 \(-h_3\)。两个向量从同一点出发，离开 \(c\) 一小步后的差 \(p-q\) 是一阶小量，差的平方自然从二阶开始（[图 6(b)](#fig-6)）；这就是两条六次曲线总在 \(c\) 处相切的最短几何解释。（涉及复解时，上述内积仍按双线性转置计算，不取复共轭。）

## 5. 顺手推出本质矩阵方程 {#essential-matrix}

既然 \(M,N,C\) 本身就是一个 \(2\times2\) Gram 矩阵的三个元素，往前再迈一步就能直通现代五点算法的核心方程。记 \(L=(p,q)\)，\(G=L^\top L\)（照片 \(I_2\) 对应记为 \(L',G'\)）。下面只需由 \(L,L'\) 拼出一个秩二矩阵 \(E\)，再依次验证两件事：五对对应像点全部满足 \(X'^\top EX=0\)，且 \(E\) 满足德马聚尔的本质矩阵三次方程。

对照片 \(I_1, I_2\) 中的任意一对对应像点 \(X,X'\)，用 \(L^\top X\) 和 \(L'^\top X'\) 各自算出一对二维向量。要判断两个二维向量成比例，只需令它们的二阶行列式为零。引入反对称矩阵 \(J\)，令

$$J=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad E=L'JL^\top,\tag{12}$$

则成比例条件正是 \(X'^\top EX=(L'^\top X')^\top J(L^\top X)=0\)。逐一核对五对对应点：
- 由 \((H^{-\top})^\top H=H^{-1}H=I\)，前三对点映射到 \(L^\top a=(u_1,0)^\top\)、\(L^\top b=(0,u_2)^\top\)、\(L^\top c=(-u_3,-u_3)^\top\)，照片 \(I_2\) 的 \(L'^\top a',L'^\top b',L'^\top c'\) 同理，方向逐一成比例，因此前三对点自动满足 \(X'^\top EX=0\)；
- 第四、第五对点写成 \(X=Hd\)（或 \(He\)）时，直接展开得 \(L^\top Hd=w(d)\)，恰好就是式 (3) 中的二维向量；于是后两对点满足 \(X'^\top EX=0\)，等价于当初用来解出 \(u'=\Sigma(u)\) 的[原文式 (6)](/zh/translations/kruppa-1913/four-equations/)。

接下来检查 \(E\) 是否满足本质矩阵三次方程。借助二阶对称矩阵独有的恒等式 \(JGJ^\top=\operatorname{adj}(G)\)，记 \(P=\operatorname{adj}(G)G'\)，直接展开并利用迹的循环性可得

$$\begin{aligned}
EE^\top E&=L'JGJ^\top G'JL^\top=L'PJL^\top,\\
\operatorname{tr}(EE^\top)&=\operatorname{tr}\bigl(L'JGJ^\top L'^\top\bigr)=\operatorname{tr}(P).
\end{aligned}\tag{13}$$

把 \(G,G'\) 的元素按式 (10) 换回 \(N,C,M\) 与 \(N',C',M'\)，并记第三个二阶子式 \(T=MN'-NM'\)，开头那两条六次曲线 \(A,B\) 竟直接出现在了中间的 \(2\times2\) 矩阵里：

$$\begin{aligned}
&2EE^\top E-\operatorname{tr}(EE^\top)E\\
&=L'\bigl(2P-\operatorname{tr}(P)I_2\bigr)JL^\top\\
&=\frac{1}{\Delta\Delta'}\,L'
\begin{pmatrix}T&2A\\2B&-T\end{pmatrix}JL^\top.
\end{aligned}\tag{14}$$

在十个合法交点上，分母 \(C,C'\) 均非零，此时克鲁帕的方程 \(A=B=0\) 意味着 \(M/C=M'/C'\) 且 \(N/C=N'/C'\)（即两个 Gram 矩阵成比例 \(G'=\lambda G\)），从而 \(T=MN'-NM'=0\) 也自动成立，中间的 \(2\times2\) 矩阵全为零，立得

$$2EE^\top E-\operatorname{tr}(EE^\top)E=0.\tag{15}$$

式 (15) 正是德马聚尔用来求解五点问题的本质矩阵三次方程 [[2]](#ref-2)（由式 (14) 反向推出克鲁帕方程、以及为何表 1 中 6 个分母假解 \(C=C'=0\) 不满足 \(T=0\)，详见[附录 A.5](#matrix-converse)）。如[图 7](#fig-7) 所示，原本只是为了追查两条六次曲线为何在 \(c\) 处相切，结果借着同一个 \(2\times2\) Gram 矩阵 \(G\)，把克鲁帕 1913 年的核点方程和现代本质矩阵方程直接连了起来。

{{< fig num="7" src="/imgs/translation/kruppa/gram-bridge.svg" caption="全篇结构总览：把克鲁帕方程中的 M, N, C 识别为同一个 2×2 Gram 矩阵后，上方导出 c 点恒相切与 36−26=10 解，下方直接推出德马聚尔的本质矩阵三次方程。" alt="图 7　流程图：克鲁帕 1913 的二次式 M、N、C 组成二乘二 Gram 矩阵，向上导出 c 处恒相切与十解，向下导出德马聚尔 1988 的本质矩阵三次方程。" />}}

## 6. 用 11 个有理数验算 1990 年的十次式 {#decic-check}

最后回到历史算例。福热拉和梅班克 [[3]](#ref-3) 在 1990 年报告的第 20–21 页给出了一个具体五点场景（该报告表 1）对应的十次多项式：11 个整数系数全是七八十位的大整数，光印系数就占了半页纸。他们报告说，这个十次式居然有 10 个互异实根。

把 1990 年报告表 1 的 5 对像点抄下来（具体坐标见[表 A.1](#tab-a1)），按福热拉和梅班克第 6.2 节的做法从 \(c\) 点投影消去 \(u_3\)、约去多余因子（详见[附录 A](#fm1990)），再置 \(u_2=1\)、记 \(t=u_1/u_2\)，整理为首项系数为正的本原整系数十次多项式 \(P(t)\)。复算得到的 11 个整数系数与原报告逐位吻合（整体相差一个负号）。

要验证 \(P(t)\) 的 10 个根全是实数，其实连一个根都不必数值求解。只需把下面 11 个有理数代入 \(P(t)\)：

$$-6,\ -1,\ 0,\ \frac{1}{10},\ \frac{1}{2},\ 1,\ \frac{6}{5},\ 2,\ 4,\ 6,\ 11,$$

计算结果的正负号严格交替（\(+,-,+,-,+,-,+,-,+,-,+\)）。如[图 8](#fig-8) 所示，相邻两个有理数之间至少夹着一个实根，10 个互不相交的区间各含至少一个实根，而 \(P(t)\) 恰好是 10 次多项式，因此全部 10 个根必然都是互异实数。（若进一步要求空间点位于两台相机前方，按原报告的检验，该算例只剩 3 组物理可行解。）

{{< fig num="8" src="/imgs/translation/kruppa/decic-roots.svg" caption="1990 年表 1 十次式 P(t) 的符号交替与实根隔离：在 11 个有理采样点处 P(t) 严格正负交替，将全部 10 个互异实根一一锁定在 10 个互不相交的区间内（横轴按区间等宽分段绘制）。" alt="图 8　十次多项式在负六到十一的十一个有理采样点处正负号严格交替，曲线十次穿越横轴，标出全部十个实根的近似值。" />}}

## 7. 相关工作 {#related-work}

**关于五点问题的解数计数。** 德马聚尔 [[2]](#ref-2) 直接分析本质矩阵所满足的代数方程，证明一般情形恰有 10 对解（20 组位姿，定理 6.4），但论证完全绕开了克鲁帕的核点与六次曲线。内特拉瓦利（Netravali）等人 [[4]](#ref-4) 从运动方程出发，借助代数与同伦延拓独立证明了五点问题至多 10 解，同样不经过克鲁帕原方程。福热拉和梅班克 [[3]](#ref-3) 沿克鲁帕原路借助 MAPLE 复算，在[第 5.6 节](https://inria.hal.science/inria-00075401v1/file/RR-1157.pdf#page=21)找出两条六次曲线在假解 \(c\) 处相切、将结式约到十次，并给出报告表 1 的十实根算例；不过他们依赖符号软件展开来确认相切，未给出 \(c\) 点为何恒相切的初等解释，且按局部消失阶下界相乘严格说只得到“至多 10 解”。海登（Heyden）和斯帕尔（Sparr）[[5]](#ref-5) 则换用另一套射影参数化，再次证明了一般 10 解的结论并给出了相应的数值求解方法，但同样不经过克鲁帕原方程。**本文的区别**在于始终停留在克鲁帕 1913 年的倒数坐标里：不用展开六次式，只凭恒等式 (7) 和式 (11) 就说明了 \(c\) 点为何必然相切，并用[附录 B.7](#tangency-code) 的整数手算见证证明了一般情形重数恰为 2；再借助有理数域上的精确结式认证，把计数补全为一般位置下恰好 10 个互异且满足全部非零条件的解，并独立复算验证了 [[3]](#ref-3) 报告表 1 的十次式。

**关于核点法与矩阵法的联系。** 特拉格（Trager）、奥瑟曼（Osserman）与庞斯（Ponce）[[6]](#ref-6) 指出，两张照片的核点加上三对一般位置对应点即可唯一确定基础矩阵；哈特利（Hartley）[[7]](#ref-7)（[式 (1)–(3)](https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf#page=2)）与莫尔（Mohr）、特里格斯（Triggs）[[10]](#ref-10) 讨论了极线束上两个二次型成比例的克鲁帕约束，其中哈特利从基础矩阵的奇异值分解出发反推出相机自标定中的克鲁帕方程。在实用算法一侧，尼斯特（Nistér）[[8]](#ref-8) 与斯泰韦纽斯（Stewénius）等人 [[9]](#ref-9) 正是以德马聚尔的本质矩阵三次方程为出发点，通过消元与 Gröbner 基构造出了现代 SfM 与视觉 SLAM 中广泛使用的实时五点求解器。**本文的区别**在于不借助奇异值分解，而是在克鲁帕 1913 年的倒数坐标下把 \(M,N,C\) 直接认作同一个 \(2\times2\) Gram 矩阵的三个元素，借这同一个矩阵一边给出 \(c\) 点相切的几何解释（式 (11)），另一边直接写出不含分母的显式分解式 (14) 把 \(A,B\) 嵌入德马聚尔三次方程（式 (15)），打通了克鲁帕 1913 年核点法与现代本质矩阵法两条路线（这也是福热拉和梅班克 [[3]](#ref-3) 第 7 节曾专门留下的开放线索）。

## 8. 总结 {#summary}

本文在克鲁帕 1913 年的倒数坐标下，用同一个 \(2\times2\) Gram 矩阵统一解释了两条六次曲线在假解 \(c\) 处的恒定相切并推出本质矩阵三次方程，同时补上了一般位置下恰有十解的有理数精确认证与 1990 年表 1 的独立复算。未来工作可以探讨五点问题的 10 个解里有几个是实解。在[第 6 节](#decic-check)的算例中，我们只用了 11 个有理数，就验证了这 10 个解全是实解。但如果换一组照片，只看五对像点在两张照片上的位置，在求解方程之前，是否能判断这 10 个解中至少有几个是实解，值得进一步的研究。

## 9. 参考文献 {#references}

<ol class="ac-references">
<li id="ref-1">E. Kruppa. <a href="https://arxiv.org/pdf/1801.01454#page=6">Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung</a>. <em>Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien</em>, 122(IIa):1939–1948, 1913. （英译：G. Gallego, E. Mueggler &amp; P. Sturm, arXiv:1801.01454；<a href="/zh/translations/kruppa-1913/">中译本</a>）</li>
<li id="ref-2">M. Demazure. <a href="https://inria.hal.science/inria-00075672">Sur deux problèmes de reconstruction</a>. Technical Report RR-0882, INRIA, 1988.</li>
<li id="ref-3">O. Faugeras and S. Maybank. <a href="https://inria.hal.science/inria-00075401">Motion from point matches: Multiplicity of solutions</a>. Technical Report RR-1157, INRIA, 1990. （期刊版：<em>International Journal of Computer Vision</em>, 4(3):225–246, 1990, <a href="https://doi.org/10.1007/BF00054997">DOI</a>）</li>
<li id="ref-4">A. N. Netravali, T. S. Huang, A. S. Krishnakumar, and R. J. Holt. <a href="https://doi.org/10.1002/ima.1850010110">Algebraic methods in 3-D motion estimation from two-view point correspondences</a>. <em>International Journal of Imaging Systems and Technology</em>, 1(1):78–99, 1989.</li>
<li id="ref-5">A. Heyden and G. Sparr. <a href="https://doi.org/10.1023/A:1008370905794">Reconstruction from calibrated cameras: A new proof of the Kruppa-Demazure theorem</a>. <em>Journal of Mathematical Imaging and Vision</em>, 10:123–142, 1999.</li>
<li id="ref-6">M. Trager, B. Osserman, and J. Ponce. <a href="https://www.ecva.net/papers/eccv_2018/papers_ECCV/papers/Matthew_Trager_On_the_Solvability_ECCV_2018_paper.pdf#page=4">On the solvability of viewing graphs</a>. In <em>ECCV</em>, 2018.</li>
<li id="ref-7">R. I. Hartley. <a href="https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf">Kruppa’s equations derived from the fundamental matrix</a>. <em>IEEE TPAMI</em>, 19(2):133–135, 1997.</li>
<li id="ref-8">D. Nistér. <a href="https://doi.org/10.1109/TPAMI.2004.17">An efficient solution to the five-point relative pose problem</a>. <em>IEEE TPAMI</em>, 26(6):756–770, 2004.</li>
<li id="ref-9">H. Stewénius, C. Engels, and D. Nistér. <a href="https://doi.org/10.1016/j.isprsjprs.2006.03.005">Recent developments on direct relative orientation</a>. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 60(4):284–294, 2006.</li>
<li id="ref-10">R. Mohr and B. Triggs. <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/isprs96.html">Projective Geometry for Image Analysis</a>. ISPRS tutorial, Vienna, 1996, <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/node57.html">Eq. (5.5)</a> and <a href="https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/node58.html">Eq. (5.6)</a>.</li>
</ol>

## 附录 {#appendix}

本文全部可复现代码、逐式对照与配图脚本开源在 [GitHub Repo](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913)；对应的 Lean 4 泛交换环形式化证明与前提反例见姊妹篇[《克鲁帕—德马聚尔桥梁的形式化》](/zh/blog/math/kruppa-demazure/)。

### 附录 A　一般位置下恰有十个解的证明 {#proof}

正文用算例说明了 \(36-26=10\)；这里补上从具体算例推到一般位置的严格论证。

**命题（一般有十解）。** 限定两个核点的各坐标均非零。在参数空间 \((\mathbf{P}^2_{\mathbb{C}})^{10}\) 的某个非空扎里斯基开集中，克鲁帕的四个分式方程恰有十对互异核点，且全部满足原文的非零、有限条件。这里的“一般”针对五对像点数据而言；以下列出的是充分条件，因此单次检验失败不能断言解数减少。

以下沿用原文记号（正文的 \(E\) 为本质矩阵，\(e\) 为第五个点），\(\bar d,\bar e,\bar p\) 为二次变换 \(\Sigma\) 的三个基点。

#### 1. 用一元结式记录全部交点与重数

在包含算例的仿射坐标片上固定各像点的齐次代表。照片 \(I_1, I_2\) 的前三个像点分别组成可逆矩阵 \(H_1,H_2\)，其余点在对应三角形中的坐标 \(d,e,d',e'\) 各分量非零。固定线性投影

$$
\begin{gathered}
u=T(x,1,z)^\top,\quad
T=\begin{pmatrix}1&2&3\\1&5&7\\2&3&11\end{pmatrix},\\
R=\operatorname{Res}_z(A,B),\\
D=\operatorname{Res}_z(C,C'\circ\Sigma).
\end{gathered}\tag{A.1}
$$

要求 \(A,B,C,C'\circ\Sigma\) 关于 \(z\) 的次数依次为 \(6,6,2,4\)，两个结式关于 \(x\) 的次数为 \(36,8\)，并将结式化为首一多项式。这保证了投影中心不在曲线上、每组曲线都没有公共分支，且没有交点落在该坐标片的无穷远线上。

结式在 \(x_0\) 处的根重数等于该投影纤维上所有交点重数之和。事实上，把第一个多项式化为关于 \(z\) 的首一式后，结式即在其商环上乘以第二个多项式的行列式；在 \(x_0\) 处局部化并化为史密斯标准形，行列式的消失阶等于余核的长度，而余核正是两式定义的局部商环，长度按各交点相加。因此只要投影把交点分离开，就能逐点读出各自重数。

#### 2. 必定整除结式的因子（下界 26）

记 \(S=\{a,b,c,\bar d,\bar e,\bar p\}\)，要求六点均有定义且投影有限、互异，写 \(L_q=x-x(q)\)。在孤立交点处，[交点重数至少是两条曲线消失阶的乘积](https://www.csd.uwo.ca/~mmorenom/Publications/On_Fulton_s_algorithm_for_computing_intersection_multiplicities.MCAG-2012.pdf#page=11)，取等当且仅当两条曲线无公共切向。

- **三个顶点**：在 \(a\) 处，\(u_2=u_3=0\)，由原文式 (6) 所得叉积亦满足 \(u'_2=u'_3=0\)，故 \(M,M'\) 至少二阶消失，\(C,C'\) 至少一阶消失，从而 \(A\) 至少三阶、\(B\) 至少一阶；在 \(b\) 处两式互换角色，两点各至少贡献 3。在 \(c\) 处，由正文式 (7) 知 \(A+B\) 至少二阶消失，用 \((A,A+B)\) 替代 \((A,B)\) 不改变局部理想，故重数至少为 2。
- **三个基点**：写 \(\Sigma(u)=Xu\times Yu\)。\(\bar d,\bar e\) 分别是 \(d,e\) 逐坐标取倒数，分别使 \(Xu,Yu\) 为零。由 \(\det(sX+tY)=st(gs+kt)\)，取 \(kX-gY\) 前两行叉积为 \(\bar p\)；该向量非零时落在核内，故 \(\Sigma(\bar p)=0\)。两式关于 \(u'\) 均为齐二次，代入 \(\Sigma\) 后在三基点各至少二阶消失，每点至少贡献 4。
- **分母的公共零点**：\(C\) 与 \(C'\circ\Sigma\) 均过 \(a,b\)，其公共零点也都在 \(A,B\) 上。要求 \(D\) 无重根，且 \(D_6=D/(L_aL_b)\) 在 \(S\) 的六个投影处均非零，从而给出另外 6 个互异交点。（若前三条视线两两垂直，\(C\) 会退化为重直线，测试 `test_double_line_is_not_a_generic_conic` 即给出此例。）

由此得整除关系，末尾首一商式记作 \(h\)：

$$
\begin{gathered}
R=L_a^3 L_b^3 L_c^2 (L_{\bar d} L_{\bar e} L_{\bar p})^4 D_6 h,\\
\deg h=36-(3+3+2+12+6)=10.
\end{gathered}\tag{A.2}
$$

#### 3. 确认剩余十点都是合法解

要求 \(D_6h\) 无重根且在六个指定投影处均非零。此时六个剔除点恰好取到各自下界，\(h\) 的十个单根各对应唯一的单交点。令 \(u'=\Sigma(u)\)，对两张照片各取 12 个因子（三个坐标、两组方括号 \([du],[eu]\) 的六个分量以及 \(M,N,C\)），再加上 \(MN-C^2\) 供第 5 节使用。对每个因子 \(f\) 要求

$$\gcd\bigl(h,\operatorname{Res}_z(A,f)\bigr)=1.\tag{A.3}$$

于是十个交点上这些因子均非零，原文式 (4)–(7) 的约分、代换与回代均可逆。特别地，\(\Phi\) 在这十点处为对合，十个互异的 \(u\) 给出十对互异核点，而顶点及分母的公共零点均不合原文条件。

**基点处会不会漏解？** 若 \(\Sigma(q)=0\)，两条六次曲线在 \(q\) 处均至少二阶消失，故 \(q\) 只能是上述三个基点之一。此处原文式 (6) 的两条线性约束秩为 1（\(Xq,Yq\) 同为零会迫使 \(\bar d=\bar e\)）。对式 (6) 求导可见，微分 \(\mathrm d\Sigma_q\) 将二维切空间映入这两条约束的二维公共核；两曲线的二次首项正是固定 \(u=q\) 后把 \(\mathrm d\Sigma_q\) 代入 (6a)、(6b) 所得。由于交点重数恰为 4，这两个二次式无公共非零解，故 \(\mathrm d\Sigma_q\) 的核为零、必为满射。若存在满足 (6) 且同时满足 (6a)、(6b) 的 \(u'\)，取其原像即得公共非零解，矛盾。

#### 4. 为什么一个算例足够推到一般位置

上述整除关系来自多项式恒等式与局部下界；剥离规定为零的因子后，其余全部要求（分母、首项系数、投影差、判别式、结式非零）在当前坐标片上均为正则函数的非消失条件（即使某个 \(f\) 对 \(z\) 降次，也可改用模首一式 \(A\) 的乘法行列式检验）。清分母后即得有限多个多项式非零条件，在不可约的参数空间中定义一个扎里斯基开集。

程序 [`certify_general_count`](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/counting.py) 在 `default_scene` 和 `second_scene` 上直接在有理数域 \(\mathbb Q\) 核验上述全部条件。任一算例通过即证明该开集非空，从而稠密。指定素数 `p` 时程序还会与模素数结式分解交叉比对。结论在复数域上成立，不限定其中实解个数。

#### 5. 坐标片外的解与反向唯一性 {#matrix-converse}

令 \(W\) 的两列为 \((1,0,-1)^\top,(0,1,-1)^\top\)，则正文的 \(L=H_1^{-\top}\operatorname{diag}(u)W\)（\(H_1,H_2\) 对应照片 \(I_1, I_2\)）。本节记 \(G=L^\top L\)，不带因子 \(\Delta\)。

**式 (14) 的反向推导。** 当 \(L,L'\) 都列满秩时，\(L'\) 有左逆，\(JL^\top\) 有右逆。因此式 (14) 为零当且仅当中间的小矩阵为零。这里的内积在复数域上仍取双线性转置，不取共轭。

$$\begin{gathered}
2EE^\top E-\operatorname{tr}(EE^\top)E=0\\
\iff A=B=T=0\\
\iff G'=\lambda G\quad(\lambda\ne0).
\end{gathered}\tag{A.3a}$$

最后一步用的是两个非零三元组 \((N,C,M)\)、\((N',C',M')\) 成比例的充要条件，即三个二阶子式全为零。即使在复数域上，\(G\) 也不可能是零矩阵，否则 \(p,q\) 所张成的二维平面会包含在自己的一维正交补里。\(G'\) 同理。

**为什么要保留第三个子式？** 当 \(CC'\ne0\) 时，\(A=B=0\) 就能推出 \(T=0\)。可要是 \(C=C'=0\)，前两式自动成立。比如把 \(\Delta G,\Delta'G'\) 分别取为单位阵和 \(\operatorname{diag}(1,2)\)，此时 \(A=B=0\)，却有 \(T=-1\)。式 (14) 不用除以任何 Gram 矩阵元素，直接指出了[表 1](#tab-1)里那六个分母假解缺少的条件。

因为 \(L,L'\) 均列满秩，\(E=L'JL^\top\) 的秩为 2，右、左核分别由 \(H_1\Phi(u)\) 和 \(H_2\Phi(u')\) 生成。十个互异的照片 \(I_1\) 核点给出十个互不成比例的本质矩阵；因子 \(MN-C^2\ne0\) 保证了 \(\operatorname{tr}(EE^\top)\ne0\)，每个本质矩阵给出两种定向（德马聚尔 [[2]](#ref-2)，推论 3.5）。

**反过来会不会漏掉其他本质矩阵？** 在同一坐标片内，设 \(E_0\) 为满足五对匹配的秩二本质矩阵。由其左右核取出 \(u',u\) 后，矩阵

$$\operatorname{diag}(u')^{-1}H_2^\top E_0 H_1\operatorname{diag}(u)^{-1}\tag{A.4}$$

的对角元为零、行和与列和亦为零，故必为 \(WJW^\top\) 的非零倍数。于是 \(E_0\) 与构造出的 \(E\) 只差比例因子，且原文式 (6) 成立。由式 (A.3a) 得到 \(A=B=T=0\)。若 \(C=C'=0\)，对恒等式 \(NA-MB=CT\) 求微分即得 \(N\,\mathrm dA=M\,\mathrm dB\)。因 \(N,M\) 不同时为零，这与 \(D_6\) 对应交点都是单交点矛盾。结合第 3 节对基点的论证，\(E_0\) 只能来自 \(h\) 的十个根。

最后排除坐标片之外的几何解。固定任一秩二本质矩阵 \(E_0\)，满足 \(q^\top E_0 p=0\) 的像点对在 \(\mathbf P^2\times\mathbf P^2\) 中构成不可约三维超曲面（秩二双线性式不可约），且到每张照片的投影满射，故五对匹配空间不可约且为 15 维。任一核点落在三角形某边上是真闭条件，维数至多 14；加上 3 维旋转与 2 维平移方向，所有这类例外数据的闭包至多 \(14+5=19\) 维，严格小于数据空间的 20 维。删去该闭包后仍得非空开集。

**精确复算。** [`certify_essential_matrices`](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/exact.py) 取 \(A,B\) 关于 \(z\) 的一次子结式 \(\ell(x)z+m(x)\)，验证 \(\gcd(\ell,h)=1\) 并在 \(\mathbb Q[x]/(h)\) 中解出 \(z=-m/\ell\)，代回构造 \(E(x)\)，在商环中逐项验证五对匹配、行列式、九个三次式全为零且迹与 \(h\) 互素。因 \(h\) 无重根，一次精确运算同时覆盖全部十个解，无须数值求根。

#### 6. 1990 年表 1 算例的复算 {#fm1990}

<p id="tab-a1" class="ac-table-caption"><span class="td-fig-label">表 A.1</span> 福热拉与梅班克报告 <a href="#ref-3">[3]</a> 第 21 页表 1 的五对像点坐标。</p>

| 点 | 照片 \(I_1\) | 照片 \(I_2\) |
|:--|:--|:--|
| \(a\) | \((1000,2000,1000)\) | \((1100,1900,900)\) |
| \(b\) | \((1414,-1414,1414)\) | \((1314,-1514,1314)\) |
| \(c\) | \((-1732,0,1732)\) | \((-1832,100,1632)\) |
| \(d\) | \((2000,1000,3000)\) | \((-1100,-900,1900)\) |
| \(e\) | \((-1000,-1000,2000)\) | \((2100,1100,2900)\) |

照片 \(I_1\) 的前三条视线恰好两两垂直，因此 \(C\) 正比于 \(u_3^2\)，该例不能充当上述一般位置的见证。按报告式 (20) 调整照片 \(I_1, I_2\) 对应的 \(H\) 的列比例，使第四点坐标为 \((1,1,1)^\top\)（以下 \(e\) 指调整后的第五点坐标）。

报告从 \(c\) 点投影消去 \(u_3\)，结式直接降至 35 次。记 \(x=u_1,y=u_2\)，\(\ell\) 为 \(A\) 中 \(u_3^5\) 的系数，令

$$\begin{aligned}
D_6&=\operatorname{Res}_{u_3}(C,C'\circ\Sigma)/(xy),\\
F&=(x-y)(e_1x-e_2y)(\bar p_2x-\bar p_1y).
\end{aligned}\tag{A.5}$$

按第 6.2 节将 \(\operatorname{Res}_{u_3}(A,B)\) 除以 \((xy)^3F^4D_6\ell\)，即得十次齐次式；这里的 \(\ell\) 正是共切线多贡献的那一次，从而报告的 \(35-25\) 与本文的 \(36-26\) 完全吻合。令 \(y=1\)、清分母、除去系数的最大公因数并取首项为正，即得正文的 \(P(t)\)。复算脚本见 [`test_kruppa1913_faugeras_maybank.py`](https://github.com/yuhangzang/classics-sim/blob/main/tests/test_kruppa1913_faugeras_maybank.py)。

### 附录 B　原文公式与代码 {#code}

本附录引用的公式沿用[1913 年论文中译本](/zh/translations/kruppa-1913/)的原编号，配套代码默认折叠并同步自 [classics-sim](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913)。一般位置下的严格十解证明见[附录 A](#proof)，两种定向见德马聚尔 [[2]](#ref-2) 推论 3.5。

#### 1. 从核点引切线，式 (1) {#eq1}

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。从核点向绝对圆锥曲线的像引两条切线，式 (1) 给出它们同直线 ab 的交点。各个 δ 是圆锥曲线矩阵的二阶子式，代码里依次记作 `k` 的六个分量。

{{< source-code fold="minors tangent_form" >}}

**同原文的差别**　公式没有差别。核点本身不在 ab 上时，它才表示两条切线。

#### 2. 消去比例因子，式 (4)–(4b) {#eq4}

$$\frac{d_3x_1-d_1x_3}{d_3x_2-d_2x_3}\cdot\frac{x_2}{x_1} = \frac{d_3'x_1'-d_1'x_3'}{d_3'x_2'-d_2'x_3'}\cdot\frac{x_2'}{x_1'}\tag{4}$$

$$\frac{A_{11}}{A_{12}}\cdot\frac{x_1}{x_2}=\frac{A_{11}'}{A_{12}'}\cdot\frac{x_1'}{x_2'}\tag{4a}$$

$$\frac{A_{22}}{A_{12}}\cdot\frac{x_2}{x_1}=\frac{A_{22}'}{A_{12}'}\cdot\frac{x_2'}{x_1'}\tag{4b}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。两组各七条射线成射影对应，消去式 (2)、(3) 里的比例因子，就得到四个方程。(4) 还有一式，把 d 换成 e 即可。

{{< source-code fold="eq4 eq4a eq4b" >}}

**同原文的差别**　代码把分式写成交叉相乘。分母都不为零时，两种写法才等价。例如取 \(x_3=x'_3=0\)，其余坐标非零，对一般数据，(4) 两边都等于 1，(4a)、(4b) 两边都等于 \(-1\)，但核点落在截线上，几何作图已经失效。

#### 3. 换变量，式 (5)–(6b) {#eq5}

$$x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\tag{5}$$

$$\begin{aligned}
&(d_1u_1-d_3u_3)(d_2'u_2'-d_3'u_3')\\
&=(d_1'u_1'-d_3'u_3')(d_2u_2-d_3u_3)
\end{aligned}\tag{6}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。用代换 Φ 并约去公因子，四个方程变简单。(6a)、(6b) 由 (4a)、(4b) 得来，可写成式 (9) 的形式。

{{< source-code fold="phi eq6 eq6a eq6b" >}}

**同原文的差别**　公式没有差别。原刊把 (6a)、(6b) 的公因子印得不清楚，代码中已核对确认；当 \(u\) 有坐标为零时，(4) 与 (6) 不等价，约分只在一般情形下成立。

#### 4. 二次变换 Σ，式 (7) {#eq7}

$$\begin{aligned}
&u_1':u_2':u_3'\\
=\,&\{d_2'e_3'[du]_2[eu]_3-d_3'e_2'[du]_3[eu]_2\}\\
:\,&\{d_3'e_1'[du]_3[eu]_1-d_1'e_3'[du]_1[eu]_3\}\\
:\,&\{d_1'e_2'[du]_1[eu]_2-d_2'e_1'[du]_2[eu]_1\}
\end{aligned}\tag{7}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。(6) 的两个方程对 u′ 都是一次的，解出来就是 Σ，把照片 I₁ 上的点变到照片 I₂。

{{< source-code fold="bracket sigma" >}}

**同原文的差别**　当 Σ(u) 不为 (0, 0, 0) 时，它是 (6) 的唯一解；在 d̄、ē 等基点上它等于 (0, 0, 0)，不代表任何点。

#### 5. Σ 在边 u₃ = 0 上，式 (8) {#eq8}

$$\begin{aligned}
&u_1':u_2':u_3'\\
=\,& u_1\,[e_1d_1(e'd')_1u_1+(e_2d_1e_3'd_2'-e_1d_2e_2'd_3')u_2]\\
:\,& u_2\,[e_2d_2(e'd')_2u_2+(e_2d_1e_1'd_3'-e_1d_2e_3'd_1')u_1]\\
:\,& u_1u_2\,[e_2d_1e_1'd_2'-e_1d_2e_2'd_1']
\end{aligned}\tag{8}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。克鲁帕用它来查两条曲线在顶点 a、b 处的重数。

{{< source-code fold="eq8" >}}

**同原文的差别**　公式没有差别，条件同式 (7)。

#### 6. 曲线 A 和 B，式 (9) {#eq9}

$$MC' = M'C \quad\text{和}\quad NC' = N'C \tag{9}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。把 Σ 代入 (6a) 和 (6b)，得到两条六次曲线 A 和 B。A 以 a 为三重点、以 b 为单点，B 正好相反；两者都以 c 为单点，以 d̄、ē、p̄ 为二重点。

{{< source-code fold="conics build_kruppa_system" >}}

**同原文的差别**　消失阶给出交点重数的下界。同时验证三个基点各占 4 的方法见[附录 A](#proof)。

#### 7. 顶点 c 要计两次 {#tangency-code}

[第九章](/zh/translations/kruppa-1913/intersections/)。两条曲线在 c 处展开后一次项恰好相反：

$$\begin{gathered}
A(c)=B(c)=0,\\
\frac{\partial(A+B)}{\partial u_1}\Big|_c=\frac{\partial(A+B)}{\partial u_2}\Big|_c=0.
\end{gathered}\tag{B.1}$$

**式 (8) 的二次项。** 取 \(v=(-A_{u_2},A_{u_1})|_c\)，写 \((u_1,u_2)=tv+O(t^2)\)。由于 \(A+B\) 没有一次项，\(\alpha\) 就是其二次齐次部分在 \(v\) 上的值，因而是输入坐标的有理函数。

**手算见证。** 把照片 \(I_1, I_2\) 前三条标定视线的齐次代表按列排成矩阵 \(H,H'\)，取

$$\begin{gathered}
H=I_3,\qquad H'=\begin{pmatrix}1&0&-1\\-1&1&1\\0&0&1\end{pmatrix},\\
d=d'=(1,1,1)^\top,\quad e=e'=(1,2,3)^\top.
\end{gathered}$$

令 \(u=(x,y,1)\)。因为 \(d=d',e=e'\)，取 \(u'=u\) 就满足后两对像点的匹配条件。在 \(c\) 处，这两条约束化为 \(u'_1=u'_2\) 与 \(u'_1=2u'_2\)，在 \(c\) 附近仍线性无关，故解唯一。把 \(u'_3\) 归一为 1，便可直接取 \(u'=u\)；这相当于给 \(A,B\) 同乘一个在 \(c\) 处非零的因子，不改变交点重数。

用[第 4 节的内积公式](#gram-matrix)计算式 (5) 中的六个二次式，得到

$$\begin{aligned}
M&=1+y^2,& M'&=1+2y^2,\\
N&=1+x^2,& N'&=1-2x+2x^2,\\
C&=1,& C'&=1-x+xy.
\end{aligned}$$

代回式 (4)，只保留决定重数的项。这里 \(O(k)\) 表示总次数至少为 \(k\) 的项。

$$A=-x+O(2),\qquad A+B=-(x-y)^2+O(3).$$

所以公切线是 \(x=0\)。沿 \(A=0\) 取 \(y=t\)，就有 \(x=O(t^2)\)，于是 \(B=-t^2+O(t^3)\)。**这组数据给出 \(\alpha=-1\)，所以一般位置下 \(c\) 处的交点重数恰为 2。** 这个局部证明用不到其他交点。

{{< source-code fold="prove_universal_tangency_at_c has_simple_tangency_at_c" >}}

**同原文的差别**　更正原文，福热拉和梅班克 [[3]](#ref-3) 已指出这个漏计。c 为孤立交点且两曲线光滑时重数至少为 2，在两个算例中恰好为 2。

#### 8. 36 − 26 = 10 {#count-code}

[第九章](/zh/translations/kruppa-1913/intersections/)。克鲁帕在 36 个交点中剔除 25 个、余下 11 个；程序用模素数消元算出同一笔账，唯有顶点 c 多扣 1 次（完整对比见正文[图 5](#fig-5) 与[表 1](#tab-1)）。

{{< source-code fold="verify_resultant_decomposition_mod_p" >}}

**同原文的差别**　更正原文。这里在素数 1000003 模下核对两个算例；有理数域上的一般性论证见[附录 A](#proof)。
