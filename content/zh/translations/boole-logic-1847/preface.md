---
title: "阅读说明"
description: "译者写的简短说明：本书的写作背景、为什么把 elective symbol 译作“选择符号”、数学记号提示。"
weight: 20
aliases: ["/translation/boole/preface/"]
---

这一页是译者写的，不属于原著。

## 本书的来历 {#origin}

1847 年初，苏格兰哲学家[威廉·汉密顿爵士](https://en.wikipedia.org/wiki/Sir_William_Hamilton,_9th_Baronet "英文维基百科")（注意不是发明四元数的爱尔兰数学家[威廉·罗恩·哈密顿](https://zh.wikipedia.org/wiki/威廉·哈密頓)）与数学家[奥古斯都·德·摩根](https://zh.wikipedia.org/wiki/奧古斯塔斯·德摩根)因“谓项量化”的优先权爆发公开论战。这场争论勾起了[乔治·布尔](https://zh.wikipedia.org/wiki/乔治·布尔)少年时期“用数学方法重构逻辑”的念头，他在数周内写成这本八十二页的小册子，并于 1847 年 11 月在剑桥和伦敦出版——巧合的是，它几乎与德·摩根的《形式逻辑》同一天面世。

七年后，布尔将这套体系扩充为长篇巨著《[思维规律的研究](https://en.wikipedia.org/wiki/The_Laws_of_Thought "英文维基百科")》（*An Investigation of the Laws of Thought*，1854）。但 1847 年这本小书更为凝练锋利，首次给出了[布尔代数](https://zh.wikipedia.org/wiki/逻辑代数)的核心公理 \(x^2 = x\)、布尔展开定理 \(f(x) = f(1)x + f(0)(1-x)\)，以及用代数消元统一处理三段论与命题逻辑的完整方案。

## 术语与记号说明 {#terms}

| 原文 | 本译本译名 | 说明 |
|:--|:--|:--|
| elective symbol | 选择符号 | 布尔用 \(x\) 表示“从论域 \(1\) 中选取类 \(X\)”的算子，故译“选择符号”，避免与“选言命题”（disjunctive proposition）混淆 |
| elective function / equation | 选择函数 / 选择方程 | 由选择符号构成的函数与方程 |
| Universe (\(1\)) | 论域（\(1\)） | 讨论所及的一切事物的总和；在第六章假言命题中转为“一切可能情形” |
| index law (\(x^n = x\)) | 指数律 | 即现代代数所称的幂等律 \(x^2 = x\)，它使逻辑代数与普通数量代数分道扬镳 |
| modulus / moduli | 模 | 选择函数展开式中的系数 \(f(1), f(0)\) 等，布尔沿用代数惯称称其为 *moduli* |
| constituent | 组成项 | 如 \(xy,\, x(1-y),\, (1-x)y,\, (1-x)(1-y)\) 这些互斥且穷尽论域的基本项 |

- **多变量记号**：1847 年原版在多元函数和模中习惯省略逗号（写作 \(\phi(xy)\)、\(\phi(10)\)）。为避免与乘积或十进制数混淆，译文统一补加逗号写作 \(\phi(x, y)\)、\(\phi(1, 0)\)，并在第七章首次出现处注明。
- **插图与交互演示**：原书没有插图，书中四幅示意图由译者补绘；第五章另附交互式三段论代数消元器，读者可自由组合前提，查看消去中项后的结论与对应的古典三段论式。
