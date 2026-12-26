---
title: "肯普《怎样画一条直线》（1877）连杆定理群的 Lean 4 形式化：波塞利耶连杆、哈特反演器与三等分角"
linkTitle: "肯普（1877）连杆定理群"
description: "在 Lean 4 与 Mathlib4 中形式化 A. B. 肯普 1877 年《怎样画一条直线》三大核心机构定理：波塞利耶–利普金七杆直线连杆（正负双单元）、仅由四根杆长与非平行四边形条件导出的哈特反演器五杆直线定理，以及复平面上交叉反平行四边形嵌套实现的肯普倍角器与三等分角定理。"
weight: 100
book_number: "F001"
---

## 引言

1877 年，英国数学家 A. B. 肯普（Alfred Bray Kempe）出版科普名著《怎样画一条直线：关于连杆的讲演》（*How to Draw a Straight Line: A Lecture on Linkages*，本站中译本见[《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/)），系统阐述了如何仅用绕定轴转动的铰接直杆（不预先借助任何直尺）精确画出严格直线，并进一步用嵌套连杆实现了尺规作图办不到的任意角三等分。

原著面向听众，证明以图示对称与相似三角形口述为主，省略了多处退化与构型分叉条件（例如菱形坍缩、交叉反平行四边形与普通平行四边形的双解分支）。本工作在 **Lean 4 / Mathlib4** 中对原书三组最核心的定理进行了完整的机器形式化，并托管于独立开源仓库 [yuhangzang/classics-lean4](https://github.com/yuhangzang/classics-lean4)。

## 相关工作

Mathlib4 已经在 `Mathlib.Geometry.Euclidean.Inversion.Basic` 与 `ImageHyperplane` 中建立了欧氏仿射空间上的球/圆反演（`EuclideanGeometry.inversion`）及过反演中心球面映为超平面（`AffineSubspace.perpBisector`）的基础理论。不过，在公开的 Lean 4 / Mathlib4、Coq / GeoCoq 与 Isabelle AFP 库中，尚未有针对波塞利耶–利普金连杆、哈特四杆反演器或肯普三等分角连杆的独立形式化库（动态几何自动推理领域虽曾将波塞利耶连杆用作自动证明算例，但未形成交互式定理证明器中可复用的欧氏几何定理群）。

本工作直接将波塞利耶连杆与哈特反演器对接至 Mathlib4 的 `EuclideanGeometry.inversion` 与 `perpBisector`，同时补齐了反平行四边形构型判别与复平面闭式刻画的完整形式证明。

## 形式化内容与核心定理

全部源码位于 [ClassicsLean4/Kempe1877/](https://github.com/yuhangzang/classics-lean4/tree/main/ClassicsLean4/Kempe1877)，分三个模块对应原书第三、四、六章：

| 模块与源码 | 对应译本章节 | 核心形式化定理 |
|:--|:--|:--|
| [Peaucellier.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Peaucellier.lean) | [第 3 章〈一位军官的七根杆〉](/zh/translations/kempe-straight-line-1877/peaucellier/) | `midpoint_eq`、`inner_eq`、`mul_dist_eq`、`eq_inversion`、`mem_perpBisector`、`inner_tracer_eq` |
| [Hart.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Hart.lean) | [第 4 章〈四根杆就够，还能转弯〉](/zh/translations/kempe-straight-line-1877/four-bars/) | `C_sub_A_eq_smul_u`、`hart_inner_eq`、`hart_eq_inversion`、`hart_mem_perpBisector`、`hart_straight_line` |
| [Trisector.lean](https://github.com/yuhangzang/classics-lean4/blob/main/ClassicsLean4/Kempe1877/Trisector.lean) | [第 6 章〈把一个角分成三份〉](/zh/translations/kempe-straight-line-1877/trisection/) | `E_eq`、`pinned_point_eq_mul`、`kempe_angle_doubler`、`kempe_angle_trisector`、`kempe_internal_trisection` |

### 波塞利耶–利普金七杆连杆 {#peaucellier}

在欧氏平面 `Plane := EuclideanSpace ℝ (Fin 2)` 中定义非退化波塞利耶单元（`OA = OB = L`，菱形 `ACBP` 边长 `r`，非退化条件 `A ≠ B` 且 `C ≠ P`）。不引入任何坐标系假设，仅凭垂直平分线正交性证得：

1. 菱形两对角线共中点（`C + P = A + B`），且对任意构型恒有**有向反演不变量**
   $$\langle C - O,\ P - O\rangle = L^2 - r^2,\qquad |OC|\cdot|OP| = |L^2 - r^2|.$$
2. 当 \(L > r\) 且 \(C \ne O\) 时，描点 \(P\) 严格等于 Mathlib 的 `EuclideanGeometry.inversion O √(L² - r²) C`；当输入点 \(C\) 被附加杆约束在过 \(O\) 的圆上（\(\operatorname{dist}(C, Q) = \operatorname{dist}(Q, O)\)）时，直接调用 Mathlib 的 `inversion_mem_perpBisector_inversion_iff` 证得 \(P\) 严格落在固定直线 `perpBisector O (inversion O √(L² - r²) Q)` 上。
3. 统一直线方程 `inner_tracer_eq` 给出了无坐标形式 \(\langle P - O, Q - O\rangle = (L^2 - r^2)/2\)，同时覆盖常规正单元（\(L > r\)，原书图 5–7）与肯普图 9 的紧凑负单元（\(L < r\)）。

### 哈特四杆反演器与五杆直线机构 {#hart}

仅从四根杆长（\(AB = CD = a\)、\(AD = CB = b\)）、非退化对角线 \(B \ne D\) 与排除普通平行四边形分支的条件 \(A + C \ne B + D\) 出发，完全用无坐标内积代数证明：

1. 对角线 \(AC\) 必与 \(BD\) 严格平行，且有精确向量公式（`C_sub_A_eq_smul_u`）：
   $$C - A = -\frac{a^2 - b^2}{2\|u\|^2}\,u,\qquad u = \tfrac{1}{2}(D - B).$$
2. 在四根杆上按同一比例 \(t \in \mathbb{R}\) 取点 \(O(t), P(t), C'(t), O'(t)\)，四点恒共线且满足**哈特反演恒等式**（`hart_inner_eq`）：
   $$\langle C'(t) - O(t),\ P(t) - O(t)\rangle = t(1 - t)(b^2 - a^2).$$
3. 当 \(0 < t < 1\)、\(a^2 < b^2\) 时，\(P(t)\) 严格等于以 \(O(t)\) 为中心、半径 \(\sqrt{t(1-t)(b^2 - a^2)}\) 的 Mathlib 圆反演；补上一根驱动杆后，五杆机构即可严格画出直线（`hart_mem_perpBisector` 与 `hart_straight_line`）。

### 肯普倍角器与三等分角连杆 {#trisector}

将公共定轴置于复平面原点 \(0 \in \mathbb{C}\)，证明任一交叉反平行四边形 \((0, A, E, B)\)（\(\|A\| = \|E - B\| = a\)、\(\|B\| = \|E - A\| = b\)、\(A \ne B\)、\(E \ne A + B\)）的第四顶点满足精确闭式恒等式（`E_eq`）：

$$E = \frac{a^2 - b^2}{\overline{A} - \overline{B}}.$$

由此在杆 \(BE\) 上按相似比 \(b^2 / a^2\) 铰接点 \(F\) 时，必有 \(F = (B / A)E\)（`pinned_point_eq_mul`）；进而嵌套第二个相似反平行四边形 \((0, B, F, C)\)（\(ac = b^2\)）强制推出 \(C / B = B / A\)（**肯普倍角器定理** `kempe_angle_doubler`），再嵌套第三个相似单元（\(bd = c^2\)）即得 \(D / C = C / B = B / A\) 且 \(D / A = (B / A)^3\)（`kempe_angle_trisector`）。

复数的辐角相差一整圈就表示同一方向。若每步转 \(90^\circ\)，三步共转 \(270^\circ\)，首尾两杆的较小夹角却只有 \(90^\circ\)。要判断中间两杆是否落在这个角内，还需限定转角范围。

令 \(\theta=\arg(B/A)\) 为相邻两杆的有向转角（取主值）。在 \(0<|\theta|<\pi/3\) 时，顺时针或逆时针转三步都未到半圈。`kempe_internal_trisection` 由上述比例关系证明，若 \(\alpha=\arg(D/A)\)，则 \(\arg(B/A)=\alpha/3\)，\(\arg(C/A)=2\alpha/3\)。这时 \(OB\) 和 \(OC\) 正好三等分 \(OA\) 与 \(OD\) 的较小夹角。

## 复现方式

克隆仓库后运行 `lake exe cache get && lake build` 即可本地复现全部证明；对七个主定理执行 `#print axioms` 仅依赖 Lean 4 标准公理 `[propext, Classical.choice, Quot.sound]`。

## 结论

本工作将肯普 1877 年《怎样画一条直线》中从七杆到五杆再到三等分角的三组代表性连杆定理全部转化为机器可验证的 Lean 4 / Mathlib4 证明，并与本站译本及网页交互演示形成「原典译本 ↔ 在线仿真 ↔ 机器证明」的闭环。

## 参考文献

1. Kempe, A. B. (1877). *How to Draw a Straight Line: A Lecture on Linkages*. London: Macmillan and Co.（本站中译本见[《怎样画一条直线》](/zh/translations/kempe-straight-line-1877/)）。
2. Hart, H. (1875). On certain conversions of motion. *Messenger of Mathematics*, 4, 82–88, 116–120.
3. Kudryashov, Y. (2022–2023). `Mathlib.Geometry.Euclidean.Inversion.Basic` & `ImageHyperplane`, in *Mathlib4*.
4. Zang, Y. (2026). *Classics in Lean 4* (`classics-lean4`). GitHub repository: https://github.com/yuhangzang/classics-lean4
