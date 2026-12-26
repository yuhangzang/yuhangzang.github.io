---
title: "朗伯《光度学》（1760）第 747 节白纸反照率实验表的异文比勘与数值复算"
linkTitle: "朗伯第 747 节反照率复算"
description: "对照 1760 年拉丁文初版与 1892 年安丁德译本，对约翰·海因里希·朗伯《光度学》实验二十六（§§747–748）的白纸反照率 11 次观测数据进行逐行复算，确认第 1 行德译本 LD = 68 系排印致误，并定量分析第 8 行 -0.0858 偏差的可能来源。"
weight: 110
book_number: "N001"
---

## 引言

约翰·海因里希·朗伯（Johann Heinrich Lambert，1728–1777）于 1760 年出版拉丁文著作《光度学》（*Photometria, sive de mensura et gradibus luminis, colorum et umbrae*），系统奠定了经典光度学框架，并首次引入**反照率**（*albedo*）概念。在第三部分第二章（§§732–751，本站中译本见[《白有多白》](/zh/translations/lambert-photometria-1760/albedo/)），朗伯以「实验二十六」测定普通白纸的反照率，在[第 747 节](/zh/translations/lambert-photometria-1760/albedo/#sec-747)列出 11 组实测数据，于[第 748 节](/zh/translations/lambert-photometria-1760/albedo/#sec-748)求得均值 \(0.4102\)。

在翻译并逐行核验该表时，发现两处无法单靠字面顺译解决的具体疑点：其一，第 1 行的直照距离 \(LD\) 在 1760 年拉丁初版中印作 \(65\) 巴黎寸，在 1892 年通行德译本中印作 \(68\) 巴黎寸；其二，将表内距离代回朗伯自己的计算式后，其余 10 行的偏差均不超过 \(0.0014\)，唯独第 8 行偏低达 \(0.0858\)。本文记录这一表的底本比勘与逐行复算过程。

## 相关工作

《光度学》问世后，学界最常引用的两个现代语种译注本分别是：

1. **安丁德译本（Anding, 1892）**：收入《奥斯特瓦尔德精密科学经典丛书》（*Ostwalds Klassiker der exakten Wissenschaften*, Nr. 31–33），长期是欧洲物理学史与光度学史研究引用《光度学》的主要二手底本；本文比勘中发现的第 1 行 \(LD = 68\) 异文即出自该本第二册第 32 页。
2. **迪劳拉英译评注本（DiLaura, 2001）**：由北美照明工程学会（IES）出版，附有长篇历史导言与技术评注，是当代英文世界研究朗伯光度学实验与数学推导的标准参考。

不过，现有中文译介与一般光学史文献多直接转引朗伯关于反照率的定义及最终均值 \(0.4102\)，很少对第 747 节 11 行原始观测值逐行代回公式核验。本文直接依据 1760 年奥格斯堡拉丁文初版与 1892 年安丁德译本的高清扫描，完成全部 11 行的定量复算与总和校验，为中译本的底本择善与出注提供可复现的算据（说明：本次复核未调阅 DiLaura 2001 纸本对应页的脚注，此处仅就 1760 与 1892 两版实物扫描及独立复算结果立论）。

## 实验装置与计算公式

在[实验二十六](/zh/translations/lambert-photometria-1760/albedo/#experiment)（§§732–746）中，朗伯仅使用同一支烛焰均匀的蜡烛 \(L\) 作为光源，以消去绝对发光强度的影响：

- 一叠待测白纸置于 \(G\) 处，距烛焰垂直距离为 \(LG\)；
- 一片孔径半径 \(AC = 0.93\) 巴黎寸、透光率 \(\kappa = \tfrac{5}{6}\)（由前文实验十九测得）的凸透镜置于 \(C\) 处，将 \(G\) 处白纸成像于另一张同类白纸的 \(F\) 处，像距记为 \(CF\)；
- 同一张白纸上另一处 \(D\) 直接受该蜡烛照射，距离为 \(LD\)。

调节几何距离，直至透镜所成像 \(F\) 与直照处 \(D\) 目视等亮（长度单位均为 18 世纪常用的**巴黎寸**，1 巴黎寸约 \(27.07\ \text{mm}\)）。略去小角度斜射修正项后，等亮条件给出白纸反照率 \(A\) 的近似公式：

$$A \approx \frac{LG^2 \cdot CF^2}{LD^2 \cdot AC^2 \cdot \kappa} = \frac{6}{5}\left(\frac{LG \cdot CF}{0.93\,LD}\right)^2.$$

原表将像距 \(CF\) 截断至两位小数、反照率 \(A\) 记至四位小数；因此即便不计原著可能采用的对数表插值或小角度修正，直接将表内截断数字代入近似式，也会自然产生约 \(10^{-4}\) 至 \(10^{-3}\) 量级的舍入尾差。

## 逐行复算与异文考辨

将 1760 年拉丁文初版第 340 页第 747 节全部 11 行实测数据代入上述近似式，结果列于下表（第 3 行的 \(6\tfrac{1}{4}\) 按 \(6.25\) 计算；差值为复算值减初版表值，四舍五入至四位小数）：

{{< lambert-table >}}

### 第 1 行异文：LD = 65 还是 68？

1760 年拉丁文初版第 1 行记作 \(LG = 5\)、\(LD = 65\)、\(CF = 7.04\)、\(A = 0.4080\)；1892 年安丁德译本第二册第 32 页将该行 \(LD\) 印作 \(68\)。分别代入计算式：

- 取初版 \(LD = 65\)：\(A_{\text{calc}} \approx 0.4069\)，与原表 \(0.4080\) 仅差 \(-0.0011\)，与第 2–7、9–11 行（绝对偏差不超过 \(0.0014\)）处于同一舍入量级；
- 取德译本 \(LD = 68\)：\(A_{\text{calc}} \approx 0.3718\)，与原表相差 \(-0.0362\)，显著偏离正常误差范围。

由此可以确认，1760 年拉丁初版的 \(65\) 与反照率栏一致，1892 年德译本的 \(68\) 属于排印致误。

### 第 8 行的显著偏差分析

全表除第 8 行外，其余 10 行偏差绝对值均不超过 \(0.0014\)；唯有第 8 行（\(LG = 8\)、\(LD = 110\)、\(CF = 6.72\)、\(A = 0.4172\)）复算值仅 \(0.3314\)，相差 \(-0.0858\)，约为其余各行最大偏差的 60 倍。

先核查反照率 \(A\) 一栏本身是否印错。核算[第 748 节](/zh/translations/lambert-photometria-1760/albedo/#sec-748)朗伯给出的汇总值：

$$\sum_{i=1}^{11} A_i = 4.5126,\qquad \bar{A} = \frac{4.5126}{11} \approx 0.410236 \approx 0.4102.$$

把第 8 行的 \(0.4172\) 计入后，11 行表值的总和及均值均与第 748 节吻合。这能检验表格与汇总的一致性。若某次计算在求和之前就出了错，表值和总和仍会相符，因此仅凭总和无法定位误差来源。

若假定 \(LD = 110\)、\(CF = 6.72\) 与 \(A = 0.4172\) 无误，反解 \(LG\) 可得：

$$LG \approx \frac{LD \cdot AC}{CF}\sqrt{\frac{5}{6}A} = \frac{110 \times 0.93}{6.72}\sqrt{\frac{5}{6}\times 0.4172} \approx 8.976\ \text{寸}.$$

若取 \(LG = 9\) 寸，第 7–9 行的 \(LG\) 恰好依次为 \(8, 9, 10\) 寸，复算得 \(A \approx 0.4194\)。残差虽缩小至 \(+0.0022\)，仍大于其余十行的最大绝对偏差 \(0.0014\)（取四位小数）。若保留 \(LG = 8\) 寸，改求 \(LD\)，则得约 \(98.0\) 寸。两种反推都以其他各栏无误为前提。

## 结论

第 1 行采用拉丁初版的 \(LD = 65\) 寸，复算结果比德译本的 \(68\) 寸更接近表值。第 8 行的 \(0.4172\) 与原书合计吻合，代入表中距离所得的反照率却低了 \(0.0858\)。\(LG\) 栏的 \(9\) 误印为 \(8\) 是一种可能的解释，现有证据尚不能确定哪一栏或哪一步计算出了错。中译本[《白有多白》](/zh/translations/lambert-photometria-1760/albedo/#sec-747)照录初版，在[译注](/zh/translations/lambert-photometria-1760/albedo/#note-distance)中列出推算与存疑。

## 参考文献

1. Lambert, J. H. (1760). *Photometria, sive de mensura et gradibus luminis, colorum et umbrae*. Augustae Vindelicorum [Augsburg]: Sumptibus Viduae Eberhardi Klett, §§732–748, pp. 336–341（第 747 节见[初版扫描第 340 页](https://archive.org/details/TO0E039861_TO0324_PNI-2733_000000/page/n359/mode/1up)）。
2. Lambert, J. H. (1892). *Lamberts Photometrie*, Heft 2 (E. Anding, Trans., Ostwalds Klassiker Nr. 32). Leipzig: Wilhelm Engelmann, [p. 32](https://archive.org/details/lambertsphotome00lambgoog/page/n174/mode/1up)。
3. DiLaura, D. L. (2001). *Photometry, or, On the Measure and Gradations of Light, Colors, and Shade* (Translation and historical notes of J. H. Lambert's *Photometria*). New York: Illuminating Engineering Society of North America.
4. 约翰·海因里希·朗伯著，臧宇航译（2026）。第 10 章〈白有多白〉，载[《光度学（附〈论光的渐弱〉选译）》](/zh/translations/lambert-photometria-1760/albedo/#sec-747)。
