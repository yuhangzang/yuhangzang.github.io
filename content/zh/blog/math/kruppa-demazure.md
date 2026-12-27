---
title: "克鲁帕—德马聚尔桥梁的形式化：从核点六次式到本质矩阵三次方程"
linkTitle: "克鲁帕—德马聚尔桥梁的形式化"
description: "在 Lean 4 与 Mathlib4 中完成克鲁帕 1913 年核点六次曲线到德马聚尔 1988 年本质矩阵三次方程的无分母泛交换环桥梁证明，给出包含特征 2 在内的四类机器验证反例，并完成十实根与标定场景十代表唯一覆盖（∃! i）的双重机器认证。"
body_class: "ac-numbered-equations"
weight: 5
---

## 1. 跨越七十五年的两条路线：各步推导依赖哪些代数条件？ {#background}

在已知相机内参的[两视图五点相对位姿问题](https://en.wikipedia.org/wiki/Eight-point_algorithm#Using_fewer_than_eight_points "英文维基百科")中，历史上有两条相隔 75 年的经典代数路线：1913 年，克鲁帕（E. Kruppa）在[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/) [[1]](#ref-1) 中对核点做倒数变换 \(x=\Phi(u)\)，将问题归结为平面上两条六次曲线 \(A=0,B=0\) 求交；1988 年，德马聚尔（M. Demazure）[[2]](#ref-2) 则绕开核点与坐标三角形，直接研究 \(3\times3\) [本质矩阵](https://en.wikipedia.org/wiki/Essential_matrix "英文维基百科") \(E\) 所满足的行列式与九个三次方程，严格证明一般情形恰有 10 对候选解（20 组相机位姿）。

在姊妹篇[《克鲁帕五点问题新解》](/zh/blog/math/kruppa-1913/)中，我们发现克鲁帕方程中的三个二次式 \(M,N,C\) 恰好组成同一个 \(2\times2\) [Gram 矩阵](https://zh.wikipedia.org/wiki/格拉姆矩阵)，既直接解释了福热拉（O. Faugeras）和梅班克（S. Maybank）[[3]](#ref-3) 用符号软件找出的“假解 \(c\) 处恒定相切”现象，又把两条六次式 \(A,B\) 直接嵌进了德马聚尔三次方程。但纸面推导默认实数或复数域、默认相机标架可逆、默认核点不落在坐标三角形边上。一旦把整条推导搬进交互式定理证明器 [Lean 4](https://lean-lang.org/) 做[形式化验证](https://zh.wikipedia.org/wiki/形式化验证)，一个核心的代数结构问题便显现出来：

> **从克鲁帕的核点六次曲线到德马聚尔的本质矩阵三次方程，究竟哪些充分条件能保证各步双向推导成立？直接删去其中某项条件，一般蕴含会在哪里失效？**

{{< fig num="1" src="/imgs/translation/kruppa-demazure/bridge-overview.svg" link="/imgs/translation/kruppa-demazure/bridge-overview.svg" caption="克鲁帕（1913）到德马聚尔（1988）的形式化桥梁与四处条件边界（点击可查看矢量原图）。上方为在 Lean 4 中逐段证通的双向代数桥梁；下方卡片展示直接删去对应充分条件时在 Examples.lean 中触发的机器验证反例。" alt="图 1　上下叠排图：上方两行四框展示从克鲁帕 1913 原式经倒数换元与映射 Σ、伴随 2×2 Gram 矩阵到德马聚尔 1988 三次式的双向桥梁；下方四张卡片列出直接删去四条条件时的反例。" />}}

如[图 1](#fig-1) 所示，全部十四条核心命题在 Lean 4 的三条标准公理下证通后，形式化同时推进了对数学结构与证明边界的梳理：
1. **用伴随矩阵彻底消去逆矩阵与因子 \(\Delta\)**：前篇使用 \(L=H^{-\top}D_uW\) 需要假定相机标架 \(H\) 可逆并在分解式中保留因子 \(\Delta\Delta'\)。改用伴随矩阵定义 \(\widehat L=\operatorname{adj}(H)^\top D_uW\) 后，\(\widehat L^\top\widehat L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\) 与德马聚尔三次分解在**任意交换环 `CommRing R`、任意 \(3\times3\) 矩阵 \(H\)** 上完全无分母成立——连奇异标架与带零因子的多项式商环都无需例外处理；
2. **给出各步推导的充分条件与删去条件时的反例（含特征 2 反例）**：机器证明将克鲁帕原文约分默示的三处非退化假设（坐标非零、非基点、非分母圆锥公共零点）整理为清晰的代数条件，并揭示了一条在实复数直觉下容易忽略的域特征条件：**在列满秩标架下从德马聚尔三次方程反推 \(A=B=0\) 需要 \(\operatorname{char} K\ne2\)**——我们在二元域 \(\mathbb{F}_2\) 上构造出可逆相机标架下的显式反例，满足德马聚尔全部三次方程却使 \(A=B=1\ne0\)；
3. **离线符号生成证书、Lean 内核独立校验的双重十解认证**：精确符号计算仅用于离线生成有理采样点、整系数 Bézout 乘子与三次降次权重，Lean 4 内核则仅凭精确环算术独立完成校验（无需浮点求根，也无需信任外部计算机代数系统）——一边用介值定理证出 1990 年表 1 的 80 位整系数十次式在 \(\mathbb{R}\) 上恰有 10 个互异实根，另一边在整视线标定场景上结合**克鲁帕下界回代构造（\(n\ge10\)）**与**四维零空间 \(10\times10\) 纯三次降次（\(n\le10\)）**，证出任意复本质矩阵解都存在且唯一（`∃! i`）射影等价于克鲁帕构造的十个代表解之一。

## 2. 克鲁帕约分链的精确条件与顶点 c 的无展开相切 {#reduction-and-tangency}

克鲁帕 1913 年的推导从两张照片的坐标三角形 \(abc\) 与 \(a'b'c'\) 出发，先写出核点 \(x,x'\) 满足的四条射影交比分式方程（原文[式 (4)、(4a)、(4b)](/zh/translations/kruppa-1913/four-equations/)），再代入倒数变换 \(x=\Phi(u)=(u_2u_3,u_3u_1,u_1u_2)\)，约去公因子得到化简交比式 (6) 与两条六次式 \(A=MC'-M'C\)、\(B=NC'-N'C\)。

由于 Lean 4 中域上的除法定义为全函数（约定 `a / 0 = 0`），为把分母非零前提显式保留在命题条件中，我们将原文式 (4)、(4a)、(4b) 写成交叉相乘多项式（机器验证证明见[附录 A](#reduction-code)），在任意交换环上证出精确分解恒等式：

$$\begin{aligned}
\Phi(\Phi(u)) &= (u_1u_2u_3)\,u,\\
\operatorname{eq4}\bigl(d,d',\Phi(u),\Phi(u')\bigr) &= (u_1u_2u_3)(u'_1u'_2u'_3)\,\operatorname{eq6}(d,d',u,u'),\\
\operatorname{eq4a}\bigl(k,k',\Phi(u),\Phi(u')\bigr) &= -(u_1^2u_2u_3\,u'^{2}_1u'_2u'_3)\,A(u,u'),\\
\operatorname{eq4b}\bigl(k,k',\Phi(u),\Phi(u')\bigr) &= -(u_1u_2^2u_3\,u'_1u'^{2}_2u'_3)\,B(u,u').
\end{aligned}\tag{1}$$

式 (1) 把克鲁帕口头带过的“约去公因子”转化为显式代数判据：在任意整环上，当 \(u_1u_2u_3\ne0\) 且 \(u'_1u'_2u'_3\ne0\) 时，原交叉相乘方程组与化简方程组**双向充要等价**；反之若删去坐标非零条件（例如取 \(d=d'=(1,1,1)\)，\(u=(0,1,1)\)，\(u'=(1,2,1)\)），公因子归零会令式 (4) 恒等于 \(0\)，而化简式 (6) 的值却是 \(-1\ne0\)。

由第四、第五对像点的两条式 (6) 解出 \(u'=\Sigma(u)\) 时，形式化同样区分了“存在性”“唯一性”与“基点退化”三件事：
- **泛环叉积分解**：记两条式 (6) 关于 \(u'\) 的系数矩阵为 \(X,Y\)，则 \(\Sigma(u)=(Xu)\times(Yu)\) 在任意交换环上恒满足两条式 (6)，且矩阵束行列式满足 \(\det(sX+tY)=st(gs+ht)\)；
- **不展开 36 次多项式证明第三基点 \(\Sigma(\bar p)=0\)**：除无分母倒数点 \(\Phi(d),\Phi(e)\) 外，奇异矩阵 \(M=hX-gY\) 前两行叉积给出斯图姆（Sturm）第三基点 \(\bar p\)。若将 \(\Sigma(\bar p)\) 对 12 个输入坐标直接展开，会产生数万项的 36 次多项式；我们在证明中转而先在自由多元多项式整环 \(\mathbb{Z}[X_1,\dots,X_{12}]\) 上利用整环消去律对 \(h=0,g=0\) 分情况用 10 行完成零展开证明，再通过泛求值环同态直接推广到**任意含零因子的交换环**（见附录 A `sigma_thirdBasePoint`）；
- **基点处失去的是唯一性**：在任意域上，当 \(\Sigma(u)\ne0\) 时，它唯一确定满足两条式 (6) 的 \(u'\) 射影类；一旦落到基点（如 \(u=\Phi(d)=(1,1,1)\)），\(\Sigma(u)=(0,0,0)\) 自动使 \(A=B=0\)，此时两条关于 \(u'\) 的线性约束退化相关，公共核至少二维（在 `base_point_non_uniqueness` 中显式给出两组不成比例的非零解 \(u'_1=(1,1,1)\) 与 \(u'_2=(4,1,0)\)）。

接着考察仿射坐标片 \(u=(u_1,u_2,1)\) 原点处的顶点 \(c=(0:0:1)\)。形式化把“为何在 \(c\) 处相切”严格拆成两步（[附录 B](#tangency-code)）：
1. **无条件梯度抵消（`UniversalTangencyAtC`）**：利用不含 \(u_3\) 的二次式 \(Q=M+N-2C=\delta_{23}u_1^2+2\delta_3u_1u_2+\delta_{13}u_2^2\)，在任意交换环上恒有 \(A+B=QC'-Q'C\)。沿经过 \(c\) 的任意直线方向 \((tv_x,tv_y,1)\) 观察，\(\Sigma\) 的前两个分量天然提出因子 \(t\)，故 \(Q\) 与 \(Q'\circ\Sigma\) 双双提出 \(t^2\)，无需展开六次式即得显式余项分解
$$A(tv_x,tv_y,1)+B(tv_x,tv_y,1)=t^2\cdot R(t),\tag{2}$$
即常数项与一次项在一切方向上恒精确抵消（\(\nabla A(c)+\nabla B(c)=0\)）；
2. **光滑性与二阶接触见证（`SimpleTangencyWitnessAtC`）**：仅有 \(\nabla A(c)+\nabla B(c)=0\) 还不足以断言“两条光滑曲线相切”，还须排除梯度本身为零以及三阶以上退化接触。在整系数标定见证（\(H_1=I_3\)，\(H_2=\bigl(\begin{smallmatrix}1&0&-1\\-1&1&1\\0&0&1\end{smallmatrix}\bigr)\)，\(d=d'=(1,1,1)\)，\(e=e'=(1,2,3)\)）上，原始叉积给出 \(\Sigma(x,y,1)=(-x+4y-3)(x,y,1)\)，在 \(c\) 处取非零值 \((0,0,-3)\)；横截方向上 \(A(x,0,1)=-9x-6x^2-x^3\)、\(B(x,0,1)=9x-3x^2-14x^3-7x^4-x^5\) 具有非零相反一次项 \(\mp9x\)，而在光滑公切线分支 \(u(t)=(0,t,1)\) 上恒有 \(B\equiv0\) 且
$$A\bigl((0,t,1),\,\Sigma(0,t,1)\bigr) = -9t^2+24t^3-16t^4,$$
精确消失到二阶（原始 \(\Sigma\) 下二次项系数为 \(-9\ne0\)；若将 \(u'_3\) 归一为 \(1\) 则化为 \(-t^2\)，二次项系数为 \(-1\ne0\)）。

## 3. 用伴随矩阵消去逆矩阵：任意交换环上的 Gram–Demazure 分解 {#adjugate-bridge}

在前篇中，我们用逆转置标架定义极线矩阵 \(L=H^{-\top}\operatorname{diag}(u)W\)（其中 \(W\) 的两列为 \((1,0,-1)^\top,(0,1,-1)^\top\)），得到 \(\Delta\,L^\top L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\)。若试图把这一写法直接搬到一般交换环与奇异标架上，立刻会遇到结构障碍：即使为奇异标架（例如 \(H=\operatorname{diag}(1,1,0),\ u=(1,1,1)\)）另行指定某个矩阵 \(L\)，行列式因子 \(\Delta=\det(H^\top H)=0\) 也会使等号左侧 \(\Delta\,L^\top L\) 恒为零矩阵，而等号右侧由 \(H^\top H\) 二阶子式组成的矩阵却取非零值 \(\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)\)。

解决方法是用**伴随矩阵** \(\operatorname{adj}(H)\) 替代逆矩阵 \(H^{-1}\)，直接定义无除法的伴随极线矩阵与伴随本质矩阵（[附录 C](#bridge-code)）：

$$\widehat L = \operatorname{adj}(H)^\top \operatorname{diag}(u)\,W,\qquad \widehat E = \widehat L' J \widehat L^\top,\qquad J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.\tag{3}$$

当 \(H\) 可逆时，\(\widehat L=(\det H)L\) 与前篇定义只差非零标量因子，射影几何意义完全一致；而在代数上，因子 \(\Delta\) 被伴随矩阵自然吸收。我们在 `AdjugateConicsGram`、`EpipolarMatchingBridge` 与 `DemazureCubicBridge` 中严格证明：对**任意交换环 `CommRing R`** 及**任意 \(3\times3\) 矩阵 \(H,H'\)**（无需可逆假设），恒有

$$\widehat L^\top \widehat L = \begin{pmatrix}N & C \\ C & M\end{pmatrix},\qquad (\widehat p-\widehat q)^\top(\widehat p-\widehat q) = Q,\tag{4}$$

且德马聚尔三次矩阵算子满足完全无分母的显式分解（记第三个二阶子式 \(T=MN'-NM'\)）：

$$2\widehat E\widehat E^\top\widehat E - \operatorname{tr}(\widehat E\widehat E^\top)\widehat E = \widehat L'\begin{pmatrix}T & 2A \\ 2B & -T\end{pmatrix}J\widehat L^\top.\tag{5}$$

与此同时，\(\widehat E\) 无条件满足前三对基准视线的极线匹配 \((H'e_i)^\top\widehat E(He_i)=0\)，将任意视线对 \((Hd,H'd')\) 映为 \((\det H)(\det H')\operatorname{eq6}(d,d',u,u')\)，并使 \(H\Phi(u),H'\Phi(u')\) 分别满足右、左核方程（\(\widehat E(H\Phi(u))=0,\ \widehat E^\top(H'\Phi(u'))=0,\ \det\widehat E=0\)）。

{{< fig num="2" src="/imgs/translation/kruppa-demazure/universal-ring-bridge.svg" link="/imgs/translation/kruppa-demazure/universal-ring-bridge.svg" caption="伴随矩阵换元带来的泛交换环统一性（点击可查看矢量原图）。用 adj(H) 替代 H⁻¹ 后，Gram 矩阵恒等式 (4) 与德马聚尔三次分解式 (5) 不含任何除法或行列式因子 Δ，同一条 Lean 4 定理同时覆盖实相机、复射影解空间以及奇异标架与多项式商环。" alt="图 2　上方红色主框写出无分母分解式，下方三支箭头分别指向实数标定相机 R=ℝ、复射影解空间 R=ℂ 与奇异标架及商环 ℤ, ℚ[x]/(h)。" />}}

如[图 2](#fig-2) 所示，把定理建在 `CommRing R` 上带来了三重统一：在 \(\mathbb{R}\) 上恢复经典欧氏相机几何；在 \(\mathbb{C}\) 上直接对应不取共轭的双线性转置内积，无需为复核点重写证明；而在含零因子的多项式商环 \(\mathbb{Q}[x]/(h(x))\) 或奇异标架上，式 (4)–(5) 依然逐项成立。

反过来，若给定特征不为 2 的域 \(K\) 上任意满足五对视线匹配与德马聚尔三次方程的非零矩阵 \(E_0\)，只要两标架可逆且 \(E_0\) 的右、左核向量 \(H\Phi(u),H'\Phi(u')\) 不落在坐标三角形三边上（\(u_1u_2u_3\ne0,\ u'_1u'_2u'_3\ne0\)），`EssentialMatrixConverse` 证明 \(H'^\top E_0 H\) 的零对角与核约束会唯一确定其射影类：\(E_0\) 必为 \(\widehat E(u,u')\) 的非零标量倍，且 \((u,u')\) 必然满足克鲁帕交比式 (6) 以及 \(A=B=T=0\)。

## 4. 缺陷矩阵揭示的两类边界反例：分母公共零点与特征 2 {#counterexamples}

观察无分母分解式 (5) 中间的 \(2\times2\) 缺陷矩阵

$$\mathcal{D}(u,u') = \begin{pmatrix}T & 2A \\ 2B & -T\end{pmatrix},\tag{6}$$

克鲁帕六次式 \(A=B=0\) 与德马聚尔三次式 \(2\widehat E\widehat E^\top\widehat E-\operatorname{tr}(\widehat E\widehat E^\top)\widehat E=0\) 之间的双向推演存在两处方向相反的条件边界——一处在**对角线的 \(T\)**，另一处在**非对角线的系数 \(2\)**。

{{< fig num="3" src="/imgs/translation/kruppa-demazure/char-two-and-spurious.svg" link="/imgs/translation/kruppa-demazure/char-two-and-spurious.svg" caption="缺陷矩阵 [[T, 2A], [2B, −T]] 控制的两组机器验证矩阵反例（点击可查看矢量原图）。(a) 有理数域 ℚ 上分母圆锥公共零点 C=C′=0 令 A=B=0 自动成立，但对角元 T=−12≠0，德马聚尔三次式非零；(b) 二元域 𝔽₂ 上非对角系数 2≡0 抹去 A=B=1，导致德马聚尔三次式恒为零却推不出克鲁帕方程。" alt="图 3　双联矩阵反例图。(a) 展示 Ĝ=diag(1,1) 与 Ĝ′=diag(4,16) 给出 A=B=0 而 T=−12；(b) 展示二元域 F2 上 Ĝ=I2 与置换阵 Ĝ′ 给出 A=B=1 而缺陷矩阵模 2 全零。" />}}

如[图 3(a)](#fig-3) 所示，**正向（仅由 \(A=B=0\) 推德马聚尔三次式）在分母圆锥公共零点 \(C=C'=0\) 处一般不成立**。借助恒等式 \(C\cdot T=NA-MB\) 与 \(C'\cdot T=N'A-M'B\)，只要 \(C\ne0\) 或 \(C'\ne0\)，\(A=B=0\) 就能推出 \(T=0\)。但在 \(C=C'=0\) 处，在 `denominator_conic_spurious` 中取有理可逆标架

$$H_1=\begin{pmatrix}1&0&-1\\0&1&-1\\0&0&1\end{pmatrix},\qquad H_2=\begin{pmatrix}2&0&-2\\0&1&-1\\0&0&2\end{pmatrix},\qquad u=u'=(1,1,1),$$

算得 \(\widehat G=\operatorname{diag}(1,1)\)、\(\widehat G'=\operatorname{diag}(4,16)\)，此时 \(C=C'=0\) 使 \(A=B=0\) 自动成立，但 \(T=1\times4-1\times16=-12\ne0\)，代入式 (5) 证实德马聚尔三次矩阵非零。这正是克鲁帕 36 个贝祖交点中那 6 个分母圆锥公共交点沦为假解的矩阵根源。

与之相对的是[图 3(b)](#fig-3) 所示的**逆向（由德马聚尔反推克鲁帕）特征 2 边界**。当 \(\widehat L,\widehat L'\) 均拥有左逆（列满秩）时，德马聚尔三次式为零等价于整个缺陷矩阵 \(\mathcal{D}(u,u')=0\)，即

$$T=0,\qquad 2A=0,\qquad 2B=0.$$

在特征不为 2 的域上，消去因子 \(2\) 即得 \(A=B=0\)；而在特征为 2 的二元域 \(\mathbb{F}_2\)（Lean 中的 `ZMod 2`）上，\(2=0\) 把非对角线上的 \(2A,2B\) 直接清零。在 `char_two_counterexample` 中，取 \(\mathbb{F}_2\) 上的两个可逆标架

$$H_1=\begin{pmatrix}1&0&1\\0&1&1\\0&0&1\end{pmatrix},\qquad H_2=I_3,\qquad u=u'=(1,1,1),$$

此时 \(\widehat L_1=\bigl(\begin{smallmatrix}1&0\\0&1\\0&0\end{smallmatrix}\bigr)\) 与 \(\widehat L_2=\bigl(\begin{smallmatrix}1&0\\0&1\\1&1\end{smallmatrix}\bigr)\) 拥有同一个左逆 \(P=\bigl(\begin{smallmatrix}1&0&0\\0&1&0\end{smallmatrix}\bigr)\)，对应 Gram 矩阵为 \(\widehat G=I_2\) 与 \(\widehat G'=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)\)。直接计算给出 \(T=0\) 且 \(A=B=1\ne0\)，而构造出的 \(\widehat E=\bigl(\begin{smallmatrix}0&1&0\\1&0&0\\1&1&0\end{smallmatrix}\bigr)\) 却在 \(\mathbb{F}_2\) 上严格满足 \(2\widehat E\widehat E^\top\widehat E-\operatorname{tr}(\widehat E\widehat E^\top)\widehat E=0\)，说明 `DemazureCubicBridge` 与 `EssentialMatrixConverse` 中的 `(2 : K) ≠ 0` 无法直接删去。

需要强调各条件的逻辑定位：[`Examples.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/KruppaDemazure/Examples.lean) 中的四组反例证明的是**直接删去某项充分条件会导致一般蕴含命题失效**，而非断言该条件对每个具体解逐点必要。例如在 \(\mathbb{Q}\) 上若两边同取 `denomSpuriousH1` 且 \(u=u'=(1,1,1)\)，两个伴随 Gram 矩阵均为单位阵 \(I_2\)，此时虽有 \(C=C'=0\)，却同时满足 \(T=A=B=0\)，所得 \(\widehat E\) 依然是非零合法本质矩阵。各步充分条件与删去条件时的反例汇总见[表 1](#tab-1)（此外，`fm1990_orthogonal_conic_degenerate` 验证了福热拉与梅班克 1990 年表 1 算例的照片 \(I_1\) 前三条视线 \((1000,2000,1000)\)、\((1414,-1414,1414)\)、\((-1732,0,1732)\) 两两正交，使分母圆锥 \(C=\delta_{12}u_3^2\) 退化为重直线）：

<p id="tab-1" class="ac-table-caption"><span class="td-fig-label">表 1</span> 克鲁帕—德马聚尔桥梁各步推导的充分条件及删去该条件时的机器验证反例。</p>

| 所在桥梁环节 | 保证一般推导成立的充分条件 | 直接删去该条件后的机器验证反例 |
|:--|:--|:--|
| 原式 (4)–(4b) \(\leftrightarrow\) 化简式 (6), \(A,B\) | \(u_1u_2u_3\ne0,\ u'_1u'_2u'_3\ne0\) | `zero_coord_counterexample`：\(u=(0,1,1), u'=(1,2,1), d=(1,1,1)\) 使式 (4)\(=0\) 而式 (6)\(=-1\) |
| 二次映射 \(u'=\Sigma(u)\) 射影唯一性 | \(\Sigma(u)\ne0\)（非基点） | `base_point_non_uniqueness`：基点 \(u=\Phi(d)=(1,1,1)\) 处 \(\Sigma(u)=0\)，\((1,1,1)\) 与 \((4,1,0)\) 同解两条式 (6) |
| \(A=B=0 \implies\) 德马聚尔三次式 \(=0\) | \(C\ne0 \lor C'\ne0\)（否则须补 \(T=0\)） | `denominator_conic_spurious`：\(\mathbb{Q}\) 上 \(\widehat G=I_2, \widehat G'=\operatorname{diag}(4,16)\) 使 \(A=B=0, T=-12\)，三次式 \(\ne0\) |
| 德马聚尔三次式 \(=0 \implies A=B=0\) | 域特征 \(\operatorname{char} K\ne2\)（且 \(\widehat L,\widehat L'\) 列满秩） | `char_two_counterexample`：\(\mathbb{F}_2\) 上可逆标架给出列满秩 \(\widehat L,\widehat L'\)，三次式 \(=0\) 而 \(A=B=1\ne0\) |

## 5. 离线符号证书与 Lean 独立校验的双重十解认证 {#ten-solutions}

证明了代数桥梁之后，我们还在 Lean 4 内核中对两套具体的“十解”算例做了互为补充的机器认证（[附录 D](#certificates-code)）。在工作流上，有理采样点、整系数 Bézout 乘子、商多项式与 \(10\times10\) 有理消元权重由独立复现脚本 [`verify_kruppa_certificates.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/verify_kruppa_certificates.py) 通过精确符号计算离线生成并做 Sturm 根数审计；**而在验证阶段，Lean 4 内核仅依赖精确多项式与矩阵环算术独立核验现成证书，无需浮点求根，也无需信任外部计算机代数系统**。两套算例的根结构与认证范围对比如下（[表 2](#tab-2)）：

<p id="tab-2" class="ac-table-caption"><span class="td-fig-label">表 2</span> 本文在 Lean 4 中完成机器认证的两组十次消元算例及其根分布对照。</p>

| 算例与多项式 | 实根数 | 非实复根数 | Lean 4 内核认证的精确命题 |
|:--|--:|--:|:--|
| 福热拉—梅班克（1990）表 1 `fm1990Decic` | 10 | 0 | `FM1990TenRealRoots`：该 80 位整系数十次式在 \(\mathbb{R}\) 上恰有 10 个互异单实根 |
| 整视线立体场景 `witnessScene` `witnessHPoly` | 4 | 6（3 对共轭） | `RationalSceneExactTenSolutions`：`witnessScene ℂ` 的全体复本质矩阵解恰由克鲁帕构造的 10 个不等价代表唯一覆盖（`∃! i`） |

**第一类：1990 年十次式的 10 个互异实根（`FM1990TenRealRoots`）。** 福热拉与梅班克 [[3]](#ref-3) 第 20–21 页印出的表 1 十次消元多项式 `fm1990Decic` 拥有 11 个七八十位的大整数系数。在 `Decic1990.lean` 中，我们选取 11 个严格递增的有理采样点

$$-6,\ -1,\ 0,\ \frac{1}{10},\ \frac{1}{2},\ 1,\ \frac{6}{5},\ 2,\ 4,\ 6,\ 11,$$

由 `norm_num` 在精确有理算术下核验 `fm1990Decic` 在这 11 点处的取值严格正负交替（\(+,-,+,\dots,+,-,+\)）。对 10 个相邻开区间逐一调用 Mathlib 的介值定理 `intermediate_value_Ioo` 与 `intermediate_value_Ioo'`，得到 10 个严格递增的实根 \(r_0<r_1<\dots<r_9\)；再结合整环上多项式根重数和不超过次数的定理 `Polynomial.card_roots'`（上界 10），得出 `fm1990Decic.roots.toFinset.card = 10`——全部 10 个复根皆为互异单实根。

{{< fig num="4" src="/imgs/translation/kruppa-demazure/ten-solutions-lock.svg" link="/imgs/translation/kruppa-demazure/ten-solutions-lock.svg" caption="标定立体场景 witnessScene ℂ 上本质矩阵射影解数的上下界与唯一代表覆盖证明（点击可查看矢量原图）。(a) 下界 n ≥ 10：由整系数 Bézout 证书认证无重根十次消元式，经整系数多项式回代接入伴随 Gram 桥梁构造 10 个互不成比例的合法解；(b) 上界 n ≤ 10 与唯一覆盖：在四维线性匹配零空间中用 10×10 纯三次系数逆矩阵排除 d = 0 解并将任意解族压入 ≤2 次单项式张成的 10 维空间，导出 ∃! i 代表唯一性。" alt="图 4　上下叠排双联流程图。上框三步导出下界至少 10 解，下框三步由四维零空间三次降次与坐标插值导出上界至多 10 解及存在唯一代表覆盖 ∃! i。" />}}

**第二类：标定立体场景上复射影本质矩阵解的上下界与唯一代表覆盖。** 我们在 `Statements.lean` 中固定一组单数字整视线标定立体场景 `witnessScene`（由精确整数旋转 \(R\in\mathrm{SO}(3,\mathbb{Z})\) 与平移 \(t=(1,-1,2)^\top\) 生成，见 `witnessScene_is_calibrated`）。若在 Lean 内核中直接展开二元 \(12\times12\) Sylvester 结式行列式，Leibniz 求和会产生 \(12!\approx4.79\times10^8\) 项。如[图 4](#fig-4) 所示，我们改用上下界分离的组合方案：

1. **下界构造 `n ≥ 10`（`RationalSceneAtLeastTenSolutions`）**：在仿射比例 \(u_1:u_2=1:x\) 下取出本原十次整系数消元多项式 \(h(x)=(13x+4)h_9(x)\)（其中有理根 \(-4/13\) 对应生成该场景的真实相机核点，九次不可约因子 \(h_9(x)\) 经 Sturm 定理复核另有 3 个实根与 3 对非实共轭复根，总计 10 个复根）。先用一条一元整系数 Bézout 恒等式
$$u_{\text{sep}}(x)\,h(x)+v_{\text{sep}}(x)\,h'(x)=N_{\text{sep}}\ne0\tag{7}$$
配合代数闭域定理 `IsAlgClosed.splits` 证出 \(h\) 在 \(\mathbb{C}\) 上恰有 10 个互异单根 \(x_0,\dots,x_9\)；再把线性子结式回代坐标清去公共整数分母 \(D_z\)，写成**表示齐次坐标的无分母整系数多项式三元组** \(u(x)=(D_z,\ D_zx,\ z_{\text{num}}(x))\)（各分量关于 \(x\) 的次数依次为 \(0,1,9\)）与 \(u'(x)=\Sigma(u(x))\)，用整系数商式 \(A=q_Ah,\ B=q_Bh\) 与 Bézout 非零证书接入第 3 节的形式化桥梁定理，端到端构造出 10 对互不成比例的合法核点与 10 个满足 \(\operatorname{tr}(\widehat E\widehat E^\top)\ne0\) 的本质矩阵代表 \(\widehat E_0,\dots,\widehat E_9\)；
2. **上界封顶 `n ≤ 10`（`RationalSceneAtMostTenSolutions`）**：对满足五条匹配、\(\det E=0\) 与德马聚尔三次式的**任意**候选解族量化（无需预先假定解来自 \(\Sigma\) 回代或落在特定仿射片内）。将五条线性匹配的四维解空间显式参数化为 \(E(x,y,z,d)\)——按 Lean 的 0 起始下标记为 \((x,y,z,d)=(E_{12},E_{20},E_{21},E_{22})\)，其中 \(d=E_{22}\) 为右下角元素。10 个三次方程关于不含 \(d\) 的 10 个纯三次单项式 \((x^3,x^2y,\dots,z^3)\) 的 \(10\times10\) 有理系数矩阵 \(C_3\) 可逆，左乘 \(C_3^{-1}\) 得到 10 条四变量三次 `linear_combination` 恒等式：
   - 置 \(d=0\) 时，右端含 \(d\) 项全部归零，直接给出 \(x^3=y^3=z^3=0\implies E=0\)，排除 \(d=0\) 处的无穷远射影解；
   - 置 \(d=1\) 时，任意 \(n\) 个两两不成比例的本质矩阵解在归一化坐标下给出 \(\mathbb{C}^3\) 中 \(n\) 个互异点，且在这 \(n\) 点上全部三次单项式都落在 \(1,x,y,z,x^2,xy,xz,y^2,yz,z^2\) 这 **10 个不超二次单项式**的线性张成空间内。对每个解点用坐标差连乘构造出拉格朗日 Kronecker 基向量 \(\delta_j\)，即可将 \(n\) 维函数空间 \(\mathrm{Fin}\,n\to\mathbb{C}\) 单射嵌入一个 10 维空间，由 `LinearMap.finrank_le_finrank_of_injective` 证出 **\(n\le 10\)**；
3. **存在唯一代表覆盖推论（`RationalSceneExactTenSolutions`）**：仅调用上述第 12、13 条定理，若存在某个合法本质矩阵 \(E\) 与 \(\widehat E_0,\dots,\widehat E_9\) 均不成比例，则 `Fin.cons E rep` 会构成大小为 11 的两两不等价解族，与 \(n\le10\) 矛盾；再由 \(\widehat E_i\) 两两不等价立得唯一性：

$$\forall E\in\mathbb{C}^{3\times3},\quad \operatorname{IsEssentialSolution}(\text{witnessScene}_{\mathbb{C}}, E) \longrightarrow \exists!\, i \in \mathrm{Fin}\,10,\ \operatorname{ProjectivelyEquivalent}_{\mathbb{C}}(E, \widehat E_i).\tag{8}$$

式 (8) 在同一组五对视线上把两条历史路线严密缝合：`witnessScene ℂ` 的全体现代德马聚尔本质矩阵解集不仅规模恰为 10，而且每一个解都唯一对应到克鲁帕 1913 年六次曲线交点构造出的代表矩阵。

## 6. 十四条形式化定理与原典范围对照 {#scope}

[表 3](#tab-3) 按逻辑顺序汇总 [`Statements.lean`](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/KruppaDemazure/Statements.lean) 中的全部十四条无证明顶层形式命题及其同历史原典的范围对照（经 [`check_statements.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/check_statements.py) 自动审计，所有证明与反例仅依赖 Lean 4 的三条标准公理 `propext`、`Classical.choice` 与 `Quot.sound`）。

<p id="tab-3" class="ac-table-caption"><span class="td-fig-label">表 3</span> 十四条 Lean 4 形式化命题与克鲁帕（1913）、德马聚尔（1988）、福热拉—梅班克（1990）的范围对照。</p>

| 模块 | 形式命题 | 核心结论 | 同原典及前篇的范围对照 |
|:--|:--|:--|:--|
| 约分与映射 | [`ReciprocalReductionEquiv`](#reduction-code) | 式 (1) 公因子分解；非零坐标下原式 (4)–(4b) 与式 (6)、\(A=B=0\) 充要等价 | 明文写出 \(u_1u_2u_3\ne0, u'_1u'_2u'_3\ne0\)，采用交叉相乘保持前提显式 |
| 约分与映射 | [`QuadraticMapCharacterization`](#reduction-code) | \(\Sigma(u)=(Xu)\times(Yu)\) 恒解式 (6)，\(\Sigma(u)\ne0\) 时射影唯一，三基点处恒为零 | 在任意交换环上零展开证明 \(\Sigma(\bar p)=0\) |
| 顶点 \(c\) 相切 | [`CornerCSumIdentity`](#tangency-code) | \(M+N-2C=Q\) 消去 \(u_3\), 给出 \(A+B=QC'-Q'C\) | 对任意交换环无条件成立 |
| 顶点 \(c\) 相切 | [`UniversalTangencyAtC`](#tangency-code) | \(c=(0:0:1)\) 处 \(A(c)=B(c)=0\)，任意方向射线满足 \(A+B=t^2R(t)\) | 无条件证出 \(\nabla A(c)+\nabla B(c)=0\)；光滑性拆入下一条 |
| 顶点 \(c\) 相切 | [`SimpleTangencyWitnessAtC`](#tangency-code) | 整数见证在 \(c\) 处 \(\nabla A(c)=(-9,0)\ne0\)，切线分支上 \(B\equiv0\)、\(A=-9t^2+O(t^3)\) | 同时记录原始 \(\Sigma\) 系数 \(-9\) 与归一系数 \(-1\)；未形式化局部环长度定义 |
| 伴随 Gram 桥 | [`AdjugateConicsGram`](#bridge-code) | \(\widehat L^\top\widehat L=\bigl(\begin{smallmatrix}N&C\\C&M\end{smallmatrix}\bigr)\) 且 \(\|\widehat p-\widehat q\|^2=Q\) | 以 \(\operatorname{adj}(H)\) 替代 \(H^{-1}\)，在任意交换环上消去 \(\det H\ne0\) 与因子 \(\Delta\) |
| 伴随 Gram 桥 | [`EpipolarMatchingBridge`](#bridge-code) | \(\widehat E=\widehat L'J\widehat L^\top\) 满足前三对匹配，后两对映为 \(\det H\det H'\operatorname{eq6}\)，使 \(H\Phi(u),H'\Phi(u')\) 分别满足右、左核方程 | 对任意交换环无条件成立，且恒有 \(\det\widehat E=0\) |
| 伴随 Gram 桥 | [`DemazureCubicBridge`](#bridge-code) | 式 (5) 泛环无分母分解；\(\operatorname{char} K\ne2\)、标架可逆、坐标非零时三次式 \(=0\iff A=B=T=0\) | 显式标明逆向消去因子 `2` 所需的域特征条件 \(\operatorname{char} K\ne2\) |
| 反向重构与反例 | [`EssentialMatrixConverse`](#bridge-code) | \(\operatorname{char} K\ne2\) 下满足五对匹配与三次方程且核在三角形边外的非零 \(E_0\) 必与 \(\widehat E(u,u')\) 成比例 | 明文限定右、左核方向落在坐标三角形三边之外 |
| 反向重构与反例 | [`BridgeCounterexamples`](#bridge-code) | 直接删去四条充分条件（含 \(\mathbb{F}_2\) 上 \(\operatorname{char} K=2\)）时的四组机器验证反例 | 全部反例纳入顶层命题接受标准公理审计 |
| 十解机器认证 | [`FM1990TenRealRoots`](#certificates-code) | 1990 年表 1 的 80 位整系数十次式在 \(\mathbb{R}\) 上恰有 10 个互异实根 | 认证报告印出的十次式；从表 1 五对像点消元导出该式的过程见前篇脚本 |
| 十解机器认证 | [`RationalSceneAtLeastTenSolutions`](#certificates-code) | `witnessScene ℂ` 上由克鲁帕六次曲线构造出 10 对不等价核点与满足 \(\operatorname{tr}(\widehat E\widehat E^\top)\ne0\) 的本质矩阵 | 在显式 \(\mathrm{SO}(3,\mathbb{Z})\) 场景上认证；向稠密 Zariski 开集的维数外推见前篇 |
| 十解机器认证 | [`RationalSceneAtMostTenSolutions`](#certificates-code) | `witnessScene ℂ` 上任意两两不成比例的本质矩阵解族规模至多为 10 | 对全体合法解量化，不预先假定解来自 \(\Sigma\) 或满足 \(d\ne0\) |
| 十解机器认证 | [`RationalSceneExactTenSolutions`](#certificates-code) | `witnessScene ℂ` 的每个合法复本质矩阵解存在且唯一（`∃! i`）等价于上述 10 个克鲁帕代表之一 | 仅由第 12、13 条定理推出，完成单场景解集双向闭环 |

本篇的机器证明范围保持分明：泛交换环上无条件成立的是多项式与伴随矩阵恒等式；双向恢复依赖各步显式充分条件；十个复射影本质矩阵的唯一覆盖针对指定标定场景 `witnessScene ℂ`。抽象射影平面上的局部环余核长度版贝祖定理、从单个有理见证外推到参数空间 \((\mathbf{P}^2_{\mathbb{C}})^{10}\) 非空扎里斯基开集的维数论证（\(14+5=19<20\)），以及正深度实相机位姿筛选与数值求解器精度问题，均不在本套 Lean 证明的覆盖范围内（前两者详见前篇[附录 A](/zh/blog/math/kruppa-1913/#proof)）。

## 7. 相关工作 {#related-work}

**关于五点问题的代数理论与核点—本质矩阵桥梁。** 克鲁帕 [[1]](#ref-1)（1913）首创倒数坐标核点六次曲线解法；德马聚尔 [[2]](#ref-2)（1988）直接从本质矩阵三次理想证明一般情形恰有 10 解，成为尼斯特（Nistér）[[5]](#ref-5) 与斯泰韦纽斯（Stewénius）等人 [[6]](#ref-6) 现代实时五点求解器的代数起点；福热拉与梅班克 [[3]](#ref-3)（1990）用 MAPLE 验证了两条六次曲线在顶点 \(c\) 处的相切并给出十实根算例；哈特利（Hartley）[[4]](#ref-4) 则从基础矩阵奇异值分解出发讨论了自标定中的克鲁帕二次型比例方程。**与前篇[[7]](#ref-7)相比**，本文进一步用伴随极线矩阵 \(\widehat L=\operatorname{adj}(H)^\top D_uW\) 消去了逆矩阵与行列式因子 \(\Delta\)，把 Gram–Demazure 分解推广到任意交换环，并厘清了逆向推导对域特征 \(\operatorname{char} K\ne2\) 的依赖及 \(\mathbb{F}_2\) 反例。

**关于代数与几何定理的交互式形式化。** 基于 Lean 4 [[8]](#ref-8) 与 Mathlib4 的矩阵伴随、多元多项式泛性质、实多项式介值定理与复代数闭域基础设施，代数几何与多视图几何中的核心消元结果可以在不构建庞大 Gröbner 基库的前提下实现轻量而严格的机器检验。**本文在形式化工程上的特点**在于两点：一是利用自由整系数多元多项式环 \(\mathbb{Z}[X]\) 的整环性质零展开证明高次泛环恒等式（如 36 次基点恒等式 \(\Sigma(\bar p)=0\)）；二是用“离线符号生成整系数 Bézout 下界证书 + 四维匹配零空间 \(10\times10\) 纯三次逆矩阵降次插值上界、Lean 内核独立校验”替代 \(12!\) 阶二元 Sylvester 结式展开，在标准公理下完成了指定标定场景十个复本质矩阵代表解的存在唯一覆盖证明。

## 8. 总结 {#summary}

本文在 Lean 4 与 Mathlib4 中完成了克鲁帕（1913）核点六次曲线与德马聚尔（1988）本质矩阵三次方程之间双向桥梁的形式化验证：通过伴随矩阵换元给出了任意交换环上零除法的 `2×2` Gram 矩阵与三次分解恒等式，结合包含二元域 \(\mathbb{F}_2\) 在内的四组机器验证反例说明了各步充分条件的适用边界，并完成了 1990 年十次式十实根与标定立体场景十个复射影本质矩阵代表解唯一覆盖（`∃! i`）的机器认证。

## 9. 参考文献 {#references}

<ol class="ac-references">
<li id="ref-1">E. Kruppa. <a href="https://arxiv.org/pdf/1801.01454#page=6">Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung</a>. <em>Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien</em>, 122(IIa):1939–1948, 1913. （英译：G. Gallego, E. Mueggler &amp; P. Sturm, arXiv:1801.01454；<a href="/zh/translations/kruppa-1913/">中译本</a>）</li>
<li id="ref-2">M. Demazure. <a href="https://inria.hal.science/inria-00075672">Sur deux problèmes de reconstruction</a>. Technical Report RR-0882, INRIA, 1988.</li>
<li id="ref-3">O. Faugeras and S. Maybank. <a href="https://inria.hal.science/inria-00075401">Motion from point matches: Multiplicity of solutions</a>. Technical Report RR-1157, INRIA, 1990. （期刊版：<em>International Journal of Computer Vision</em>, 4(3):225–246, 1990, <a href="https://doi.org/10.1007/BF00054997">DOI</a>）</li>
<li id="ref-4">R. I. Hartley. <a href="https://users.cecs.anu.edu.au/~hartley/Papers/kruppa/final-version/kruppa2.pdf">Kruppa’s equations derived from the fundamental matrix</a>. <em>IEEE TPAMI</em>, 19(2):133–135, 1997.</li>
<li id="ref-5">D. Nistér. <a href="https://doi.org/10.1109/TPAMI.2004.17">An efficient solution to the five-point relative pose problem</a>. <em>IEEE TPAMI</em>, 26(6):756–770, 2004.</li>
<li id="ref-6">H. Stewénius, C. Engels, and D. Nistér. <a href="https://doi.org/10.1016/j.isprsjprs.2006.03.005">Recent developments on direct relative orientation</a>. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 60(4):284–294, 2006.</li>
<li id="ref-7">臧宇航. <a href="/zh/blog/math/kruppa-1913/">克鲁帕五点问题新解：从六次曲线相切到本质矩阵</a>. <em>数理笔记</em>, 2026. （配套符号与数值代码：<a href="https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913">classics-sim</a>）</li>
<li id="ref-8">L. de Moura and S. Ullrich. <a href="https://doi.org/10.1007/978-3-030-79876-5_37">The Lean 4 theorem prover and programming language</a>. In <em>CADE-28</em>, pp. 625–635, 2021.</li>
</ol>

## 附录 {#appendix}

本文全部可复现的 Lean 4 命题、证明、反例、证书复算脚本（[`verify_kruppa_certificates.py`](https://github.com/yuhangzang/classics-lean4/blob/main/scripts/verify_kruppa_certificates.py)）与配图脚本开源在 [GitHub Repo](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/KruppaDemazure)。以下按四大模块收录全部 88 个核心声明（默认折叠，代码内带点线的标识符可点击跳转到本页对应定义）。

### 附录 A　克鲁帕约分链与二次映射 Σ 的形式化 {#reduction-code}

#### 1. 二阶子式、倒数变换 Φ 与原方程 / 化简方程定义

{{< source-code fold="Vec3 ConicMinors minorsOfSymmetric phi conicM conicN conicC cornerQ eq4 eq4a eq4b eq6 sexticA sexticB minorT" >}}

#### 2. 倒数代换的公因子分解与充要等价（命题 1）

{{< source-code fold="ReciprocalReductionEquiv reciprocal_reduction_equiv" >}}

#### 3. 二次映射 Σ 与矩阵束第三基点定义

{{< source-code fold="cross3 bracket sigma sigmaFactor pencilCoeffG pencilCoeffH singularPencilMember thirdBasePoint" >}}

#### 4. 二次映射 Σ 的唯一解刻画与零展开基点定理（命题 2）

{{< source-code fold="QuadraticMapCharacterization quadratic_map_characterization sigma_thirdBasePoint" >}}

### 附录 B　顶点 c 恒定相切与二阶接触见证 {#tangency-code}

#### 1. 无展开和式 M + N − 2C = Q 与 A + B = QC′ − Q′C（命题 3）

{{< source-code fold="CornerCSumIdentity corner_c_sum_identity" >}}

#### 2. 顶点 c 处任意方向的一阶梯度抵消（命题 4）

{{< source-code fold="UniversalTangencyAtC universal_tangency_at_c" >}}

#### 3. 整系数标定见证上的光滑公切线与二阶系数 −9 / −1（命题 5）

{{< source-code fold="tangencyWitnessH1 tangencyWitnessH2 tangencyWitnessD tangencyWitnessE SimpleTangencyWitnessAtC simple_tangency_witness_at_c" >}}

### 附录 C　泛交换环伴随 Gram 桥梁、反向重构与四类反例 {#bridge-code}

#### 1. 伴随极线矩阵 L̂、伴随本质矩阵 Ê 与缺陷矩阵定义

{{< source-code fold="epipolarW symplecticJ adjugateLineMatrix adjugateEssential demazureCubic kruppaDefect ProjectivelyEquivalent" >}}

#### 2. 无分母 2×2 Gram 矩阵恒等式（命题 6）

{{< source-code fold="AdjugateConicsGram adjugate_conics_gram" >}}

#### 3. 五点极线匹配与右、左核方程（命题 7）

{{< source-code fold="EpipolarMatchingBridge epipolar_matching_bridge" >}}

#### 4. 泛交换环德马聚尔三次分解与 char K ≠ 2 双向定理（命题 8）

{{< source-code fold="DemazureCubicBridge demazure_cubic_bridge demazureCubic_adjugateEssential" >}}

#### 5. 坐标三角形边外本质矩阵的反向唯一重构（命题 9）

{{< source-code fold="EssentialMatrixConverse essential_matrix_converse" >}}

#### 6. 删去四条充分条件时的反例（含 𝔽₂ 特征 2 反例）与正交三视线退化（命题 10）

{{< source-code fold="zero_coord_counterexample base_point_non_uniqueness denomSpuriousH1 denomSpuriousH2 denominator_conic_spurious charTwoFrame1 charTwoFrame2 charTwoLeftInv char_two_counterexample fm1990Frame1 fm1990_orthogonal_conic_degenerate BridgeCounterexamples bridge_counterexamples" >}}

### 附录 D　1990 十实根与标定场景十代表唯一覆盖认证 {#certificates-code}

#### 1. 福热拉—梅班克（1990）十次式的 10 个互异实根（命题 11）

{{< source-code fold="fm1990Decic fm1990Sample FM1990TenRealRoots fm1990_ten_real_roots" >}}

#### 2. 整视线标定场景、上下界 10 ≤ n ≤ 10 与存在唯一代表覆盖 ∃! i（命题 12–14）

{{< source-code fold="StereoScene sceneFrame1 sceneFrame2 sceneCoord1 sceneCoord2 IsEssentialSolution witnessScene witnessRotation witnessTranslation witnessScene_is_calibrated witnessNullParam RationalSceneAtLeastTenSolutions rational_scene_at_least_ten_solutions RationalSceneAtMostTenSolutions rational_scene_at_most_ten_solutions RationalSceneExactTenSolutions rational_scene_exact_ten_solutions" >}}
