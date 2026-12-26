---
title: "克鲁帕（1913）五点相对定向六次曲线的精确符号复现与 36 = 26 + 10 消元验证"
linkTitle: "克鲁帕（1913）五点六次曲线"
description: "按埃尔温·克鲁帕 1913 年论文式 (1)–(9) 在有理数域 Q 上精确复现两条六次曲线 A = 0、B = 0，给出顶点 c = (0, 0, 1) 处 ∇A(c) + ∇B(c) ≡ 0 的普遍符号切触证明，在有限域上完成 36 = 26 + 10 结式重数分解，并与独立的现代本质矩阵十解求解器建立一一对应核验。"
weight: 100
book_number: "S001"
---

## 引言

1913 年，埃尔温·克鲁帕（Erwin Kruppa）发表《从两幅已知内参的透视图测定三维物体》（本站中译本见[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)），将两幅标定视图由五对对应点恢复相对定向的问题归结为像平面上两条六次曲线 \(A = 0\) 与 \(B = 0\) 的交点计数。

根据贝祖定理，两条六次曲线共有 \(6 \times 6 = 36\) 个交点。克鲁帕逐项剔除了基本三角形三顶点 \(a, b, c\)（计 \(3 + 3 + 1 = 7\)）、二次变换 \(\Sigma\) 的三个基本点 \(\bar d, \bar e, \bar p\)（计 \(4 + 4 + 4 = 12\)）以及圆锥曲线 \(C\) 上的其余点（计 \(6\)），合计剔除 25 个伪解，得出「一般有 11 个解」的结论。

本工作严格按克鲁帕 1913 年原文的式 (1)–(9)，在独立仓库 [yuhangzang/classics-sim](https://github.com/yuhangzang/classics-sim) 中用有理数域 \(\mathbb{Q}\) 精确符号计算将其完整复活，并通过四层互相独立的检验定位到遗漏的那个伪交点，同时将其十个真解与现代五点本质矩阵求解器逐一对应。

## 相关工作

五点相对定向问题一般情形下恰有 **10** 组复数解（而非克鲁帕所计的 11 组），已由现代代数几何与多视图几何文献彻底确立：

- **Demazure (1988)** 在本质矩阵（Essential Matrix）流形上直接证明三次约束簇的次数为 10；
- **Faugeras & Maybank (1990)** 与 **Maybank (1993)** 复核了克鲁帕 1913 年的射影几何论证，指出克鲁帕漏算了曲线 \(A\) 与 \(B\) 在顶点 \(c = (0,0,1)\) 处的公共切线（交点重数应为 2 而非 1，由此 \(7 \to 8\)、\(25 \to 26\)、\(11 \to 10\)）；
- **Nistér (2004)** 给出了高效实用的五点本质矩阵十次方程求解算法。

本复现不声称首次发现该重数修正，而是将 1913 年原文中全靠手工射影推演、从未给出具体算例的式 (1)–(9) 转化为一份可读、可跑、零浮点近似误差的精确符号程序，并直接对接现代十解求解器。

## 复现内容与四层验证

全部源码位于 [classics_sim/kruppa1913/](https://github.com/yuhangzang/classics-sim/tree/main/classics_sim/kruppa1913)，包含三个模块：

| 模块 | 对应原典位置 | 职责 |
|:--|:--|:--|
| [scene.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/scene.py) | 标定双视图与绝对二次曲线 | 用凯莱（Cayley）参数化构造严格有理旋转 \(R \in SO(3,\mathbb{Q})\) 与五对有理像点 |
| [sextics.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/sextics.py) | 原文式 (1)–(9)（见[第 9 章](/zh/translations/kruppa-1913/intersections/)） | 精确构造 \(\Phi_1, \Phi_2\)、二次双有理变换 \(\Sigma\) 与六次曲线 \(A, B\)，执行符号切触证明与有限域结式分解 |
| [essential.py](https://github.com/yuhangzang/classics-sim/blob/main/classics_sim/kruppa1913/essential.py) | 现代对照（Demazure 1988 / Nistér 2004） | 独立求解本质矩阵三次方程组，将十个复极点映射回克鲁帕坐标逐一核验 |

为保证代码本身无误、而非「用一套有错的代码自圆其说」，测试套件设置四层独立验证：

### 第一层：顶点 c = (0, 0, 1) 处的普遍符号切触证明

不代入具体场景，保持全部 24 个符号参数（\(d_i, e_i, d'_i, e'_i, \delta_i, \delta'_i, \delta_{ij}, \delta'_{ij}\)）为不定元，直接展开克鲁帕式 (6a)、(6b) 与 (7) 在 \(c = (0,0,1)\) 处的泰勒展开。`prove_universal_tangency_at_c()` 给出恒等式：

$$A(c) \equiv 0,\qquad B(c) \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_1}\Big|_c \equiv 0,\qquad \frac{\partial (A + B)}{\partial u_2}\Big|_c \equiv 0.$$

也就是说，对**任意**一般参数的五对对应点，\(A\) 与 \(B\) 在 \(c\) 处的梯度严格互为相反数（\(\nabla A(c) = -\nabla B(c)\)），两条曲线在 \(c\) 处必然共享同一条切线，因此交点重数恒为 **2**，而非克鲁帕在[第 9 章](/zh/translations/kruppa-1913/intersections/)仅凭单点性质所计的 1。

### 第二层：严格有理真值注入（精确 `0/1` 残差）

使用凯莱有理旋转矩阵 \(R = (I - [s]_\times)(I + [s]_\times)^{-1} \in SO(3,\mathbb{Q})\) 构造已知真值位姿 \((R, t)\) 与五个三维点，经二次反演变换 \(\Phi_1, \Phi_2\) 计算两视图真实极点 \(\bar o_{\text{true}}, \bar o'_{\text{true}}\)。在有理数域 \(\mathbb{Q}\) 上直接求值，得到严格精确的

$$\deg(A) = \deg(B) = 6,\qquad \Sigma(\bar o_{\text{true}}) \times \bar o'_{\text{true}} = \mathbf{0},\qquad A(\bar o_{\text{true}}) = 0,\qquad B(\bar o_{\text{true}}) = 0.$$

### 第三层：有限域上 36 次结式的精确分解（`36 = 26 + 10`）

为彻底排除任何隐藏的公共分支或重数误计，在一般线性射影坐标变换下计算 \(A\) 与 \(B\) 在 \(\mathbb{F}_p\)（\(p = 1000003\)）上的精确结式，在两组独立构造的一般场景上均精确回收全部 36 次因子并逐项归类：

| 交点类别 | 克鲁帕（1913）计数 | 结式精确重数 | 说明 |
|:--|:--:|:--:|:--|
| 基本三角形顶点 \(a(1,0,0)\) | 3 | 3 | \(A\) 三重点、\(B\) 单点 |
| 基本三角形顶点 \(b(0,1,0)\) | 3 | 3 | \(A\) 单点、\(B\) 三重点 |
| 基本三角形顶点 \(c(0,0,1)\) | **1** | **2** | 双方均为单点但必共切线（\(\nabla A(c) + \nabla B(c) \equiv 0\)） |
| 变换 \(\Sigma\) 基本点 \(\bar d, \bar e, \bar p\) | 12 | 12 | 三点各为二重点对二重点（\(4 + 4 + 4\)） |
| 圆锥曲线 \(C\) 上其余点 | 6 | 6 | \(C \cap C'\) 除去 \(a, b\) 后的 6 点 |
| **剔除伪解合计** | **25** | **26** | |
| **有效真解** | **11** | **10** | 含唯一注入真值 \(\bar o_{\text{true}}\) |

### 第四层：与独立现代本质矩阵求解器的十解一一对应

完全不调用克鲁帕方程，仅由五对三维射线构建现代线性零空间 \(E = xE_1 + yE_2 + zE_3 + E_4\)，通过 Demazure / Nistér 的 \(10 \times 20\) Macaulay 消元与 \(10 \times 10\) 作用矩阵特征分解求出全部 10 个复本质矩阵，再取其右零向量经 \(\Phi_1\) 映回克鲁帕射影坐标。验证结果：

- 10 个复极点两两互异，且全部满足克鲁帕六次方程 \(A(u) = 0\) 与 \(B(u) = 0\)（相对残差 \(< 10^{-10}\)）；
- 精确包含构造场景时注入的真值极点（射影距离 \(< 10^{-11}\)）。

## 复现方式

```bash
git clone https://github.com/yuhangzang/classics-sim.git
cd classics-sim
pip install -e ".[dev]"
pytest -v
```

## 结论

通过有理数域精确符号构造、普遍切触恒等式证明、36 次结式重数清点与独立现代十解求解器对照，本工作完整复现了克鲁帕 1913 年论文的核心代数推导，将原典中「36 − 25 = 11」到「36 − 26 = 10」的几何机理转化为可直接运行与检视的代码。

## 参考文献

1. Kruppa, E. (1913). Zur Ermittlung eines Objektes aus zwei Perspektiven mit innerer Orientierung. *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien, Math.-Naturwiss. Klasse*, 122(IIa), 1939–1948.（本站中译本见[《从两幅已知内参的透视图测定三维物体》](/zh/translations/kruppa-1913/)）。
2. Demazure, M. (1988). Sur deux problèmes de reconstruction. Technical Report No. 882, INRIA.
3. Faugeras, O. D., & Maybank, S. J. (1990). Motion from point matches: Multiplicity of solutions. *International Journal of Computer Vision*, 4(3), 225–246.
4. Maybank, S. J. (1993). *Theory of Reconstruction from Image Motion*. Springer.
5. Nistér, D. (2004). An efficient solution to the five-point relative pose problem. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 26(6), 756–770.
6. Zang, Y. (2026). *Executable Classics* (`classics-sim`). GitHub repository: https://github.com/yuhangzang/classics-sim
