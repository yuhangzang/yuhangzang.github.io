---
title: "克鲁帕（1913）五点相对定向六次曲线的精确符号复现与 36 = 26 + 10 消元验证"
linkTitle: "克鲁帕（1913）五点六次曲线"
description: "把克鲁帕 1913 年论文的式 (1)–(9) 逐条写成程序，每条先列原式，再列代码和检验它的测试。原文把顶点 c 只计了一次，所以得出 11 个解；这里在两个算例中算出应为 10 个。"
weight: 100
book_number: "S001"
---

1913 年，克鲁帕（Erwin Kruppa）研究了一个问题。两台内参已知的相机拍下同样五个点，能不能由两幅图推出相机的相对位置？他把问题化成两条六次曲线的交点，数出一般有 11 个解。后来的研究证明应为 10 个。这一页把他的式 (1)–(9) 逐条写成程序，查清多出来的一个从何而来。

## 怎样读这一页

编号沿用原文，公式引自本站的[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)。每条依次是原式、它的意思、Python 代码和折叠起来的测试，最后说明同原文的差别。代码里带点线的名字，点一下就跳到它的定义。

全部公式都集中在 [equations.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/equations.py) 里，这个文件不涉及任何算例，核对时拿它同原文比较即可。

| | 内容 | 怎样检验 |
|:--|:--|:--|
| [K1](#k1) | 式 (1)　从核点引切线 | 符号推导 |
| [K2](#k2) | 式 (4)–(4b)　四个方程 | 符号推导，并代入已知答案 |
| [K3](#k3) | 式 (5)–(6b)　换变量 | 符号推导 |
| [K4](#k4) | 式 (7)　二次变换 Σ | 符号推导 |
| [K5](#k5) | 式 (8)　Σ 在一条边上 | 符号推导 |
| [K6](#k6) | 式 (9)　两条六次曲线 | 两个算例，精确计算 |
| [K7](#k7) | 顶点 c 计几次 | **更正原文**　符号推导和两个算例 |
| [K8](#k8) | 36 减去多少 | **更正原文**　两个算例，在素数模下计算 |
| [K9](#k9) | 剩下的点就是解 | 两个算例，数值计算 |

符号推导证明的是多项式恒等式，对字母的一切取值成立。要让它们具有几何意义，还得排除一些特殊情形。克鲁帕把“一般情形”规定为，方程的任何一边都不为零、不为无穷大、也不是不定式。下面逐条写明会在哪里出问题。

## 四个方程

### K1　从核点引切线，式 (1) {#k1}

$$\begin{aligned}
A_{11} &= \delta_{12}x_2^2+\delta_{13}x_3^2+2\delta_1x_2x_3\\
A_{12} &= \delta_3x_3^2-\delta_{12}x_1x_2-\delta_1x_1x_3-\delta_2x_2x_3\\
A_{22} &= \delta_{12}x_1^2+\delta_{23}x_3^2+2\delta_2x_1x_3
\end{aligned}\tag{1}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。从核点向绝对圆锥曲线的像引两条切线，式 (1) 给出它们同直线 ab 的交点。各个 δ 是圆锥曲线矩阵的二阶子式，代码里依次记作 `k` 的六个分量。

{{< source-code show="minors tangent_form" fold="test_eq1_tangents_from_the_epipole" >}}

**同原文的差别**　公式没有差别。核点本身不在 ab 上时，它才表示两条切线。

### K2　消去比例因子，式 (4)–(4b) {#k2}

$$\frac{d_3x_1-d_1x_3}{d_3x_2-d_2x_3}\cdot\frac{x_2}{x_1} = \frac{d_3'x_1'-d_1'x_3'}{d_3'x_2'-d_2'x_3'}\cdot\frac{x_2'}{x_1'}\tag{4}$$

$$\frac{A_{11}}{A_{12}}\cdot\frac{x_1}{x_2}=\frac{A_{11}'}{A_{12}'}\cdot\frac{x_1'}{x_2'}\tag{4a}$$

$$\frac{A_{22}}{A_{12}}\cdot\frac{x_2}{x_1}=\frac{A_{22}'}{A_{12}'}\cdot\frac{x_2'}{x_1'}\tag{4b}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。两组各七条射线成射影对应，消去式 (2)、(3) 里的比例因子，就得到四个方程。(4) 还有一式，把 d 换成 e 即可。

{{< source-code show="eq4 eq4a eq4b" fold="test_eq4_follows_from_eq3 test_eq4_holds_at_the_true_epipoles" >}}

**同原文的差别**　代码把分式写成交叉相乘。分母都不为零时，两种写法才等价，这正是克鲁帕所说的一般情形。

### K3　换变量，式 (5)–(6b) {#k3}

$$x_1:x_2:x_3 = u_2u_3:u_3u_1:u_1u_2\tag{5}$$

$$(d_1u_1-d_3u_3)(d_2'u_2'-d_3'u_3') = (d_1'u_1'-d_3'u_3')(d_2u_2-d_3u_3)\tag{6}$$

[第八章](/zh/translations/kruppa-1913/four-equations/)。用代换 Φ 并约去公因子，四个方程都变简单。(6a)、(6b) 由 (4a)、(4b) 得来，可以写成 K6 里式 (9) 的形式。

{{< source-code show="phi eq6 eq6a eq6b" fold="test_eq5_turns_eq4_into_eq6 test_eq4_and_eq6_differ_when_a_coordinate_is_zero" >}}

**同原文的差别**　没有差别。原刊把 (6a)、(6b) 的公因子印得不清楚，第一项测试确认了译本的写法。第二项测试给出一个例子：u 有一个坐标为零时，(4) 成立而 (6) 不成立，所以约分只在一般情形下可行。

## 两条六次曲线

### K4　二次变换 Σ，式 (7) {#k4}

$$\begin{aligned}
u_1':u_2':u_3' =\ &\{d_2'e_3'[du]_2[eu]_3-d_3'e_2'[du]_3[eu]_2\}\\
:\ &\{d_3'e_1'[du]_3[eu]_1-d_1'e_3'[du]_1[eu]_3\}\\
:\ &\{d_1'e_2'[du]_1[eu]_2-d_2'e_1'[du]_2[eu]_1\}
\end{aligned}\tag{7}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。(6) 的两个方程对 u′ 都是一次的，解出来就是 Σ。它把第一幅图的点变到第二幅图。

{{< source-code show="bracket sigma" fold="test_eq7_solves_eq6 test_eq7_is_the_only_solution_unless_it_vanishes" >}}

**同原文的差别**　比原文多证了一点。Σ(u) 不是 (0, 0, 0) 时，它是 (6) 的唯一解。在 d̄、ē 这样的基本点上它等于 (0, 0, 0)，不代表任何点。

### K5　Σ 在边 u₃ = 0 上，式 (8) {#k5}

$$\begin{aligned}
u_1':u_2':u_3' =\ & u_1\,[e_1d_1(e'd')_1u_1+(e_2d_1e_3'd_2'-e_1d_2e_2'd_3')u_2]\\
:\ & u_2\,[e_2d_2(e'd')_2u_2+(e_2d_1e_1'd_3'-e_1d_2e_3'd_1')u_1]\\
:\ & u_1u_2\,[e_2d_1e_1'd_2'-e_1d_2e_2'd_1']
\end{aligned}\tag{8}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。克鲁帕用它来查两条曲线在顶点 a、b 处的重数。

{{< source-code show="eq8" fold="test_eq8_is_eq7_on_the_side_u3" >}}

**同原文的差别**　公式没有差别，条件同 K4。

### K6　曲线 A 和 B，式 (9) {#k6}

$$MC' = M'C \quad\text{和}\quad NC' = N'C \tag{9}$$

[第九章](/zh/translations/kruppa-1913/intersections/)。把 Σ 代入 (6a) 和 (6b)，就得到两条六次曲线 A 和 B，所求的点必在它们的交点之中。A 以 a 为三重点、以 b 为单点，B 正好相反。两条曲线都以 c 为单点，以 d̄、ē、p̄ 为二重点。

{{< source-code show="conics" fold="build_kruppa_system test_orders_of_the_sextics_at_the_excluded_points" >}}

**同原文的差别**　只在两个算例中精确算出，没有一般的证明。p̄ 没有单独算重数，只核对了它在 K8 的计数中占 4。

## 数交点

### K7　顶点 c 要计两次 {#k7}

[第九章](/zh/translations/kruppa-1913/intersections/)。克鲁帕证明 c 是每条曲线的单点，于是只计一个交点。前半句是对的，后半句漏了一种情形，两条曲线可以在 c 处**相切**。

把两条曲线在 c 处展开，会发现一次项恰好相反：

$$A(c)=B(c)=0,\qquad \frac{\partial(A+B)}{\partial u_1}\Big|_c=\frac{\partial(A+B)}{\partial u_2}\Big|_c=0.$$

一次项相反，切线就相同，交点至少要计两次。这一步对字母的一切取值成立。要确定恰好是两次，还得看二次项。

{{< source-code show="prove_universal_tangency_at_c has_simple_tangency_at_c" fold="test_kruppas_argument_at_c_stops_at_one_curve test_layer1_universal_tangency_at_c test_tangency_requires_a_nonzero_quadratic_difference" >}}

**同原文的差别**　更正原文。c 是孤立交点、两条曲线在那里又都光滑时，重数至少为 2；在两个算例中恰好为 2。福热拉和梅班克（1990）已指出这个漏计。

### K8　36 − 26 = 10 {#k8}

{{< fig num="B" src="/imgs/translation/kruppa/count.svg" caption="克鲁帕的账。每一格是一个交点。（译者补绘）" alt="图 B　六乘六共三十六格，七格属于 a、b、c 三点，十二格属于 d、e、p 三点，六格属于圆锥曲线 C，剩下十一格。" />}}

[第九章](/zh/translations/kruppa-1913/intersections/)。两条六次曲线有 36 个交点，克鲁帕剔除 25 个，剩下 11 个。程序用消元算出同一笔账，只有 c 一行不同。

| 交点 | 克鲁帕 | 程序 |
|:--|:--:|:--:|
| 顶点 a | 3 | 3 |
| 顶点 b | 3 | 3 |
| 顶点 c | **1** | **2** |
| 基本点 d̄、ē、p̄ | 12 | 12 |
| 圆锥曲线 C 上其余的点 | 6 | 6 |
| 剔除合计 | **25** | **26** |
| 剩下 | **11** | **10** |

{{< source-code fold="verify_resultant_decomposition_mod_p test_layer3_exact_bezout_36_equals_26_plus_10" >}}

**同原文的差别**　更正原文。这里算的是消元式的次数，只算了两个算例，并在素数 1000003 的模下进行。一般情形恰有十个解，证明见德马聚尔（1988）。

### K9　剩下的十个点就是解 {#k9}

[第九章](/zh/translations/kruppa-1913/intersections/)。为了不拿克鲁帕的方程自己证明自己，这里另写了一个现代的五点求解器，它不用上面任何一条公式。求出的十个核点两两不同，都落在 A、B 两条曲线上，也都不是被剔除的点。其中一个就是算例里预先知道的真实答案。

{{< source-code fold="solve_essential_matrix_10 test_ten_modern_epipoles_are_not_excluded_points test_layer4_numerical_epipole_substitution test_layer2_exact_rational_ground_truth" >}}

**同原文的差别**　这是浮点计算，不是证明。

## 算例与查错

两个算例都用有理数写成，相机位置和五个点预先给定，因此真实答案已知，代入方程时应当恰好得零。见 [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py)。

下面几项测试故意改错一处，确认结果会跟着出错。

{{< source-code fold="test_a_wrong_match_moves_the_curves_off_the_true_epipole test_a_sign_error_in_any_minor_is_caught test_default_cayley_direction" >}}

## 没有复现的内容

- “一般有十个解”的普遍证明。
- 由核点求相机位置。每对核点对应两种定向，克鲁帕定理一的 22 就是这样来的，按十对核点算应为 20。
- 定理二及其 24 个解。
- 克鲁帕没有解出的六点问题。

## 自己运行

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

其中 `tests/test_correspondence.py` 核对公式、测试和[对照表](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/README.zh-CN.md)是否一一对应。

## 参考文献

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948.（本站中译本见[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)）。
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. 版式参考 Terence Tao, [*Analysis I* 的 Lean 对照本](https://teorth.github.io/analysis/)。
