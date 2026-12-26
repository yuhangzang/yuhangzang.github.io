---
title: "阅读说明"
description: "译者写的简短说明：这篇文章的来历、符号怎样读、几个主要名词。"
weight: 20
aliases: ["/translation/analytical-engine/preface/"]
---

这一页是译者写的，不属于原著。

## 两位作者 {#two-authors}

1840 年，[巴贝奇](https://zh.wikipedia.org/wiki/查尔斯·巴贝奇)到都灵讲解他设想中的分析机。听讲的人里有一位年轻的军事工程师[梅纳布雷亚](https://zh.wikipedia.org/wiki/费德里科·路易吉_%28梅纳布雷亚伯爵%29)，他把听到的内容写成一篇法文论文，1842 年 10 月发表在《日内瓦通用丛刊》上。他后来当上了意大利首相。

[惠斯通](../../wheatstone-vision-1838/)建议[艾达·洛夫莱斯](https://zh.wikipedia.org/wiki/愛達·勒芙蕾絲)把论文译成英文。巴贝奇又劝她自己写几条注释，经过见他[自传的第八章](../../babbage-passages-1864/analytical-engine/#menabrea-lovelace)。她写了七条，从 A 到 G，篇幅约为论文的三倍。1843 年，译文和注释一起刊登在伦敦的《[科学论文集](https://en.wikipedia.org/wiki/Scientific_Memoirs "英文维基百科")》上。分析机始终没有造成，这篇文章就成了当时对它最完整的说明。

论文是第二章到第五章，注释是第六章到第十三章。如果只想读最有名的几段，可以看[注释 A 里关于音乐的一段](../note-a/#beyond-numbers)、[注释 G 的开头](../note-g-limits/#no-pretensions)和[计算伯努利数的大表](../note-g-bernoulli/#diagram)。

## 符号怎样读 {#how-to-read-symbols}

| 写法 | 意思 |
|:-:|:--|
| \(\mathrm{V}_4\) | 第 4 根变量柱，相当于第 4 个存储位置 |
| \({}^2\mathrm{V}_4\) | 第 4 根变量柱，上面的值已是第二次放上的值 |
| \({}^0\mathrm{V}_4\) | 第 4 根变量柱，上面是零 |
| \({}^1\mathrm{V}_4={{}^2\mathrm{V}_4}\) | 不是等式，意思是这根柱上换了一个新值 |
| \({}^1\mathrm{V}_4={{}^0\mathrm{V}_4}\) | 这根柱上的值用过之后归零 |
| 7(×) | 连续做七次乘法 |
| *n*(11…15) | 第 11 步到第 15 步，整组重复 *n* 次 |

这套左上角的小数字是洛夫莱斯加上的，她在[注释 D](../note-d/#upper-indices) 里有详细说明。

## 几个主要名词 {#terms}

| 本书译名 | 英文 | 大致相当于今天的 |
|:--|:--|:--|
| 仓库 | *store* | 存储器 |
| 磨坊 | *mill* | 运算器 |
| 变量柱 | *Variable* | 存储单元 |
| 运算卡 | *Operation-card* | 指令中的操作码 |
| 变量卡 | *Variable-card* | 指令中的地址 |
| 数卡 | *card of numbers* | 从外部输入的常数 |
| 回退 | *backing* | 向回跳转 |
| 循环 | *cycle* | 循环 |

第三列只是帮助理解的比喻，并不完全对应。

## 图和勘误 {#figures-and-errata}

全部插图由译者用程序重新绘制，标明“按原刊重绘”或“按原刊重排”的，内容依照原刊；标明“译者补绘”的，原刊没有。系统如果开启了“减弱动态效果”，动画会停在有代表性的一格。

原刊有不少排印错误，有几处还会使计算出错。凡是影响文意或计算的，都在译注中说明；全部改动见[版权与声明](../copyright/#errata)。
