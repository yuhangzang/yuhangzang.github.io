---
title: "朗伯第 747 节反照率复算：异文比勘与第 8 行偏差"
linkTitle: "朗伯第 747 节反照率复算"
description: "比勘 1760 年拉丁文初版与 1892 年安丁德译本，逐行复算朗伯《光度学》第 747 节白纸反照率实验的全部 11 组观测数据，确认第 1 行德译本 LD = 68 系排印致误，并定量分析第 8 行 -0.0858 异常偏差。"
weight: 110
book_number: "N001"
body_class: "ac-numbered-equations"
---

## 1. 朗伯白纸反照率实验与表格里的两处疑点 {#problem}

[反照率](https://zh.wikipedia.org/wiki/%E5%8F%8D%E7%85%A7%E7%8E%87)（*albedo*）衡量漫反射表面将入射光反射出去的比例，是[光度学](https://zh.wikipedia.org/wiki/%E5%85%89%E5%BA%A6%E5%AD%A6)、行星科学与计算机图形学中最基础的物理量之一。1760 年，瑞士裔数学家与物理学家约翰·海因里希·朗伯（Johann Heinrich Lambert）在奥格斯堡出版的《光度学》[[1]](#ref-1)中首次引入这一术语，并在第三部分第二章（§§732–751，中译本见[《白有多白》](/zh/translations/lambert-photometria-1760/albedo/) [[4]](#ref-4)）设计「实验二十六」测定普通白纸的反照率：他在[第 747 节](/zh/translations/lambert-photometria-1760/albedo/#sec-747)列出 11 组实测距离与对应的反照率，随后在[第 748 节](/zh/translations/lambert-photometria-1760/albedo/#sec-748)取平均得到 \(0.4102\)。

对照底本扫描并把 11 行原始距离逐行代回朗伯自己的计算式后，冒出了两处单靠顺译文字无法绕开的疑点：第一，第 1 行的直照距离 \(LD\) 在 1760 年拉丁文初版印作 \(65\) 巴黎寸，在 1892 年通行德译本 [[2]](#ref-2)中却印作 \(68\) 巴黎寸；第二，其余 10 行的公式复算值与原表表值之差都不超过 \(0.0014\)，唯独第 8 行偏低达 \(0.0858\)。下面从实验光路出发，逐行核查这一表格的异文与偏差来源。

## 2. 实验装置与反照率近似公式 {#apparatus}

在[实验二十六](/zh/translations/lambert-photometria-1760/albedo/#experiment)（§§732–746）中，朗伯没有绝对发光标准，于是巧妙地只用同一支烛焰均匀的蜡烛 \(L\) 同时照亮两条光路，把未知的蜡烛发光强度从等式中直接消去（[图 1](#fig-1)）：

- **成像光路**：一叠待测白纸置于 \(G\) 处，距蜡烛垂直距离为 \(LG\)；一片孔径半径 \(AC = 0.93\) 巴黎寸、透光率 \(\kappa = \tfrac{5}{6}\)（由前文实验十九测得）的[凸透镜](https://zh.wikipedia.org/wiki/%E5%87%B8%E9%80%8F%E9%95%9C)置于 \(C\) 处，将白纸 \(G\) 成像于比亮白纸屏的 \(F\) 处，像距为 \(CF\)。
- **直照光路**：同一张比亮白纸屏上的另一处 \(D\) 直接接受蜡烛 \(L\) 的照明，距离为 \(LD\)，中间用遮光隔板分开两束光。

{{< fig num="1" src="/imgs/translation/lambert/albedo-apparatus.svg" caption="朗伯《光度学》实验二十六（§§732–747）单烛双光路反照率测定装置。调节距离使透镜所成像 F 与蜡烛直照处 D 目视等亮，即可消去未知的蜡烛绝对发光强度。" alt="图 1　朗伯实验二十六双光路示意图：同一支蜡烛 L 分别照亮待测白纸 G（经凸透镜 C 成像于 F）与比亮屏直照处 D，调至 F 与 D 目视等亮。" />}}

实验时调节各段距离，直到像点 \(F\) 与直照点 \(D\) 目视等亮（长度均以 18 世纪常用的巴黎寸计量，1 巴黎寸约合 \(27.07\ \text{mm}\)）。按[平方反比定律](https://zh.wikipedia.org/wiki/%E5%B9%B3%E6%96%B9%E5%8F%8D%E6%AF%94%E5%AE%9A%E5%BE%8B)列出两处照度相等的条件并略去小角度斜射修正项，便得白纸反照率 \(A\) 的近似公式：

$$A \approx \frac{LG^2 \cdot CF^2}{LD^2 \cdot AC^2 \cdot \kappa} = \frac{6}{5}\left(\frac{LG \cdot CF}{0.93\,LD}\right)^2.$$

原表将像距 \(CF\) 截断到两位小数、反照率 \(A\) 记到四位小数。即便不计朗伯当时手算可能用到的对数表插值或小角度修正，把截断后的表内数字直接代入式 (1)，也会自然带出 \(10^{-4}\) 至 \(10^{-3}\) 量级的舍入尾差。

## 3. 逐行复算、第 1 行异文与第 8 行偏差 {#recalculation}

将 1760 年拉丁文初版第 340 页第 747 节全部 11 行原始数据代入式 (1)（第 3 行的 \(6\tfrac{1}{4}\) 按 \(6.25\) 计，残差定义为复算值减初版表值、四舍五入至四位小数），汇总结果见[表 1](#tab-1)，残差分布与疑点对照见[图 2](#fig-2)。

{{< lambert-table >}}

{{< fig num="2" src="/imgs/translation/lambert/albedo-residuals.svg" caption="朗伯第 747 节 11 行复算残差分析。(a) 1760 年初版 11 行中，其余 10 行残差全落在 ±0.0014 窄带内，唯有第 8 行偏低 0.0858（约正常最大偏差的 60 倍）；(b) 第 1 行改用 1892 年德译本 LD = 68 后残差恶化至 −0.0362，第 8 行若假定 LG = 9 则残差缩小至 +0.0022，但仍超出正常舍入范围。" alt="图 2　双联数据图。(a) 11 行复算残差柱状图，第 8 行显著偏低；(b) 第 1 行异文与第 8 行反推假设的残差量级对比。" />}}

### 第 1 行异文：LD = 65 还是 68？ {#row-1}

1760 年拉丁文初版第 1 行记作 \(LG = 5\)、\(LD = 65\)、\(CF = 7.04\)、\(A = 0.4080\)；1892 年安丁（Ernst Anding）德译本 [[2]](#ref-2)第二册第 32 页将该行 \(LD\) 印作 \(68\)。分别代入式 (1)（[图 2(b)](#fig-2) 上半部分）：

- 取初版 \(LD = 65\)：\(A_{\text{calc}} \approx 0.4069\)，与原表 \(0.4080\) 仅差 \(-0.0011\)，和第 2–7、9–11 行（绝对偏差均不超过 \(0.0014\)）同属正常舍入量级；
- 取德译本 \(LD = 68\)：\(A_{\text{calc}} \approx 0.3718\)，与原表偏差骤增至 \(-0.0362\)，超出正常舍入范围二十余倍。

据此可以确判：1760 年拉丁文初版的 \(LD = 65\) 与反照率栏一致，1892 年安丁德译本的 \(68\) 属于排印致误。

### 第 8 行的显著偏差分析 {#row-8}

在[表 1](#tab-1)中，其余 10 行的残差绝对值均不超过 \(0.0014\)（其中第 2–7、9–10 八行更在 \(\pm 0.0001\) 以内），唯独第 8 行（\(LG = 8\)、\(LD = 110\)、\(CF = 6.72\)、\(A = 0.4172\)）复算值只有 \(0.3314\)，偏低达 \(-0.0858\)，约为其余各行最大偏差的 60 倍（[图 2(a)](#fig-2)）。

先核查反照率 \(A\) 一栏本身是否排错。核算[第 748 节](/zh/translations/lambert-photometria-1760/albedo/#sec-748)朗伯写下的总和与均值：

$$\sum_{i=1}^{11} A_i = 4.5126,\qquad \bar{A} = \frac{4.5126}{11} \approx 0.410236 \approx 0.4102.$$

把第 8 行的 \(0.4172\) 计入后，11 行表值的总和与均值与第 748 节完全吻合。这说明印刷出来的 \(0.4172\) 就是朗伯用来求平均的数；不过，只要差错发生在求和之前，表格与汇总依然会自洽，因此仅靠总和还不能反推出错落在哪一栏。

如果假定 \(LD = 110\)、\(CF = 6.72\) 与 \(A = 0.4172\) 无误，由式 (1) 反解光源至待测白纸的距离 \(LG\)，得

$$LG \approx \frac{LD \cdot AC}{CF}\sqrt{\frac{5}{6}A} = \frac{110 \times 0.93}{6.72}\sqrt{\frac{5}{6}\times 0.4172} \approx 8.976\ \text{寸}.$$

取整数 \(LG = 9\) 寸时，第 7、8、9 行的 \(LG\) 恰好依次递增为 \(8, 9, 10\) 寸，复算反照率拉回至 \(0.4194\)，残差缩小为 \(+0.0022\)（[图 2(b)](#fig-2) 下半部分）。但 \(+0.0022\) 仍略大于其余十行的最大绝对偏差 \(0.0014\)；若改为保留 \(LG = 8\) 寸并反解直照距离 \(LD\)，则得约 \(98.0\) 寸。两种反推都依赖其余三栏无误的前提，因此 \(LG\) 栏将 \(9\) 误印为 \(8\) 是一种自然的候选解释，却尚不足以断定究竟哪一栏或哪一步手算出了差错。中译本[《白有多白》](/zh/translations/lambert-photometria-1760/albedo/#sec-747)据此照录初版原文，并在[译注](/zh/translations/lambert-photometria-1760/albedo/#note-distance)中记下推算与存疑。

## 4. 相关工作 {#related-work}

- **安丁（Anding）德译本 [[2]](#ref-2)**：1892 年将拉丁文《光度学》译入《奥斯特瓦尔德精密科学经典丛书》，长期作为欧洲物理学史引用朗伯实验的主要通行底本。**本文的区别**在于将该本第二册第 32 页的表格与 1760 年拉丁文初版逐项比勘并用公式复算，确认其第 1 行 \(LD = 68\) 系排印失误。
- **迪劳拉（DiLaura）英译评注本 [[3]](#ref-3)**：2001 年由北美照明工程学会出版，给出了《光度学》的现代英文全译本与系统历史评注，确立了当代英语学界研究朗伯光度学与反照率概念的标准文本。**本文的区别**在于围绕中译校勘直接公开 1760 年初版与 1892 年德译本的扫描核对及全部 11 行的逐行复算残差，把第 1 行异文判据与第 8 行反解区间做成可独立复核的表格与残差图。

## 5. 总结 {#conclusion}

本文比勘 1760 年拉丁文初版与 1892 年安丁德译本，逐行复算了朗伯《光度学》第 747 节白纸反照率实验的全部 11 组数据，确认第 1 行德译本的 \(LD = 68\) 属于排印致误，并定量刻画了第 8 行 \(-0.0858\) 异常偏差与 \(LG = 9\) 反推假说的边界。

## 6. 参考文献 {#references}

<ol class="ac-ref-list">
<li id="ref-1"><span class="ac-ref-num">[1]</span> J. H. Lambert, <em>Photometria, sive de mensura et gradibus luminis, colorum et umbrae</em>. Augustae Vindelicorum [Augsburg]: Sumptibus Viduae Eberhardi Klett, 1760, §§732–748, pp. 336–341 (§747 on <a href="https://archive.org/details/TO0E039861_TO0324_PNI-2733_000000/page/n359/mode/1up">p. 340 scan</a>).</li>
<li id="ref-2"><span class="ac-ref-num">[2]</span> J. H. Lambert, <em>Lamberts Photometrie</em>, Heft 2, E. Anding, Trans. (Ostwalds Klassiker der exakten Wissenschaften, Nr. 32). Leipzig: Wilhelm Engelmann, 1892, <a href="https://archive.org/details/lambertsphotome00lambgoog/page/n174/mode/1up">p. 32</a>.</li>
<li id="ref-3"><span class="ac-ref-num">[3]</span> D. L. DiLaura, <em>Photometry, or, On the Measure and Gradations of Light, Colors, and Shade</em>. New York: Illuminating Engineering Society of North America, 2001.</li>
<li id="ref-4"><span class="ac-ref-num">[4]</span> 约翰·海因里希·朗伯著，臧宇航译，〈白有多白〉，《光度学（附〈论光的渐弱〉选译）》第 10 章，<a href="/zh/translations/lambert-photometria-1760/albedo/#sec-747">2026</a>。</li>
</ol>
