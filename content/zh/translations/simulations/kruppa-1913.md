---
title: "克鲁帕（1913）五点相对定向六次曲线的精确符号复现与 36 = 26 + 10 消元验证"
linkTitle: "克鲁帕（1913）五点六次曲线"
description: "在有理数域复现克鲁帕 1913 年的五点相对定向方程。推导两条六次曲线在顶点 c 处的一阶恒等式，在两个算例中检验二阶项和 36 = 26 + 10 的结式次数分解，并将现代求解器给出的十个极点代回原方程作数值核验。"
weight: 100
book_number: "S001"
---

## 引言

1913 年，埃尔温·克鲁帕（Erwin Kruppa）发表《从两幅已知内参的透视图测定三维物体》（本站中译本见[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)），将两幅标定视图由五对对应点恢复相对定向的问题归结为像平面上两条六次曲线 \(A = 0\) 与 \(B = 0\) 的交点计数。

根据贝祖定理，两条六次曲线共有 \(6 \times 6 = 36\) 个交点。克鲁帕逐项剔除了基本三角形三顶点 \(a, b, c\)（计 \(3 + 3 + 1 = 7\)）、二次变换 \(\Sigma\) 的三个基本点 \(\bar d, \bar e, \bar p\)（计 \(4 + 4 + 4 = 12\)）以及圆锥曲线 \(C\) 上的其余点（计 \(6\)），合计剔除 25 个伪解，得出「一般有 11 个解」的结论。

配套仓库 [yuhangzang/classics-sim](https://github.com/yuhangzang/classics-sim) 按原文式 (1)–(9) 构造两条六次曲线。关键在于区分两个问题：两条曲线在顶点 \(c\) 各自都是光滑的，为什么相交时还要计两次？扣除多计或漏计的交点后，现代算法求出的极点是否满足这两条方程？

## 相关工作

五点相对定向问题一般情形下恰有 **10** 组复数解（而非克鲁帕所计的 11 组），已由现代代数几何与多视图几何文献彻底确立：

- **Demazure (1988)** 在本质矩阵（Essential Matrix）流形上直接证明三次约束簇的次数为 10；
- **Faugeras & Maybank (1990)** 与 **Maybank (1993)** 复核了克鲁帕 1913 年的射影几何论证，指出克鲁帕漏算了曲线 \(A\) 与 \(B\) 在顶点 \(c = (0,0,1)\) 处的公共切线（交点重数应为 2 而非 1，由此 \(7 \to 8\)、\(25 \to 26\)、\(11 \to 10\)）；
- **Nistér (2004)** 给出了高效实用的五点本质矩阵十次方程求解算法。

本复现把克鲁帕的射影推导写成程序。曲线构造、局部重数检验和有限域消元使用精确算术，独立的现代求解器使用浮点数，结果按残差和射影距离评估。

## 复现内容与四层验证

全部源码位于 [classics_sim/kruppa1913/](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913)，包含三个模块：

| 模块 | 对应原典位置 | 职责 |
|:--|:--|:--|
| [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py) | 标定双视图与绝对二次曲线 | 用凯莱（Cayley）参数化构造严格有理旋转 \(R \in SO(3,\mathbb{Q})\) 与五对有理像点 |
| [sextics.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/sextics.py) | 原文式 (1)–(9)（见[第 9 章](/zh/translations/kruppa-1913/intersections/)） | 精确构造 \(\Phi_1, \Phi_2\)、二次双有理变换 \(\Sigma\) 与六次曲线 \(A, B\)，执行符号切触证明与有限域结式分解 |
| [essential.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/essential.py) | 现代对照（Demazure 1988 / Nistér 2004） | 独立求解本质矩阵三次方程组，将十个复极点映射回克鲁帕坐标逐一核验 |

以下四步分别检查符号恒等式、已知位姿、结式次数与现代求解器的数值结果。

### 第一层　顶点 c 处的一阶恒等式

不代入具体场景，保持全部 24 个符号参数（\(d_i, e_i, d'_i, e'_i, \delta_i, \delta'_i, \delta_{ij}, \delta'_{ij}\)）为不定元，直接展开克鲁帕式 (6a)、(6b) 与 (7) 在 \(c = (0,0,1)\) 处的泰勒展开。`prove_universal_tangency_at_c()` 给出恒等式：

$$A(c) \equiv 0,\qquad B(c) \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_1}\Big|_c \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_2}\Big|_c \equiv 0.$$

以上等式针对原式中的 \(A,B\)。在 \(c\) 是两条曲线的光滑点且交点孤立时，非零梯度互为相反数，说明两曲线共切，交点重数**至少为 2**。仅凭一阶项无法排除更高阶接触。

要检验重数是否恰为 2，程序在 \(u_3=1\) 的局部坐标中进一步考察二次项。分别清除两式的分母后，梯度可能相差一个比例因子。`has_simple_tangency_at_c()` 先检查两梯度非零且成比例，再将两式作线性组合消去一次项。沿公切线代入后，二次项系数在下文两个有理算例中均非零，因此这两个算例在 \(c\) 处的交点重数恰为 **2**。

### 第二层：严格有理真值注入（精确 `0/1` 残差）

记 \(S=[s]_\times\)，即 \(Sv=s\times v\)。程序取 \(R=(I-S)^{-1}(I+S)\)，第二相机坐标为 \(X_2=RX_1+t\)。默认场景取 \(s=(1/2,-1/5,1/3)\)。由已知位姿算出两视图真实极点，经二次反演变换 \(\Phi_1,\Phi_2\) 得 \(\bar o_{\text{true}},\bar o'_{\text{true}}\)，代入原式可得

$$\begin{gathered}\deg(A) = \deg(B) = 6,\qquad \Sigma(\bar o_{\text{true}}) \times \bar o'_{\text{true}} = \mathbf{0},\\ A(\bar o_{\text{true}}) = 0,\qquad B(\bar o_{\text{true}}) = 0.\end{gathered}$$

### 第三层：有限域上 36 次结式的精确分解（`36 = 26 + 10`）

对两个有理算例作相同的射影坐标变换，再在 \(\mathbb{F}_p\)（\(p=1000003\)）上计算结式。下表列出按已知点的投影及公共因子归类后，各类因子对结式次数的贡献。不同交点可能投影到同一点，因此局部重数需另行检验。

| 交点类别 | 克鲁帕计数 | 投影次数贡献 | 说明 |
|:--|:--:|:--:|:--|
| 顶点 \(a(1,0,0)\) | 3 | 3 | \(A\) 三重点、\(B\) 单点 |
| 顶点 \(b(0,1,0)\) | 3 | 3 | \(A\) 单点、\(B\) 三重点 |
| 顶点 \(c(0,0,1)\) | **1** | **2** | 两算例的局部重数另见第一层 |
| 变换 \(\Sigma\) 基本点 \(\bar d, \bar e, \bar p\) | 12 | 12 | 三点各为二重点对二重点（\(4 + 4 + 4\)） |
| 圆锥曲线 \(C\) 上其余点 | 6 | 6 | \(C \cap C'\) 除去 \(a, b\) 后的 6 点 |
| **剔除伪解合计** | **25** | **26** | |
| **剩余次数** | **11** | **10** | 含已知真值的投影 |

### 第四层　现代五点求解器的数值代回

对默认场景，`solve_essential_matrix_10()` 从五对视线建立核线约束，求得四维零空间，在仿射坐标中写作 \(E=xE_1+yE_2+zE_3+E_4\)。求解器用 \(10\times20\) 的 Macaulay 消元和 \(10\times10\) 的作用矩阵特征分解求解本质矩阵。`cross_check_epipoles()` 再由各矩阵的右零向量求出极点，经 \(\Phi_1\) 映回克鲁帕坐标，检验下列数值条件。

- 10 个复极点两两之间的最小射影距离大于 \(10^{-3}\)，代入两条六次方程的相对残差均小于 \(10^{-10}\)。
- 其中一个极点与已知真值的射影距离小于 \(10^{-11}\)。

这一步检验的是现代求解器给出的极点是否满足克鲁帕方程。程序并未独立求出扣除伪交点后的全部复交点，也未逐点建立两组解之间的双向匹配。

## 复现方式

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

## 结论

两个算例都重现了从 \(36-25=11\) 到 \(36-26=10\) 的计数修正。少扣的一次来自顶点 \(c\) 处的共切。局部二阶检验解释了为什么这里要计两次，有限域结式给出整体次数分解，默认场景中的十个现代极点也通过了数值代回。

## 参考文献

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948.（本站中译本见[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)）。
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. Zang, Y. (2026). *Executable Classics* (`classics-sim`). GitHub repository: https://github.com/yuhangzang/classics-sim
