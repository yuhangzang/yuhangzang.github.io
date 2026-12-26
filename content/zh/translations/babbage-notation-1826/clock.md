---
title: "八日钟"
description: "一座会报时的钟，四十七条指示线，四点钟前后的五十秒。"
weight: 106
book_number: "6"
aliases: ["/translation/mechanical-notation/ch06/"]
---

## 两幅图与一张表 {#plates}

图版七和图版八是一座八日钟的不同图样，供与记号对照。图版九是同一座钟的机械记号。

{{< fig num="5" src="/imgs/translation/mechanical-notation/plate-07.svg" class="ac-figure-detail" caption="图版七：两块夹板之间的轮系。右边走时，左边报时；字母与原图相同（译者按原书齿数重画成示意图，齿轮摊平在一个平面上）" alt="右侧五个由大到小的齿轮组成走时轮系，左侧六个齿轮组成报时轮系，各自由下方的发条盒带动" />}}

{{< fig num="6" src="/imgs/translation/mechanical-notation/plate-08.svg" caption="图版八：前夹板上的报时机构（译者按原书重画成示意图，省去走时部分和固定件）" alt="时轮上装着边缘呈阶梯状的蜗形轮，齿尾落在上面；上方是弯曲的齿条、钩住齿条的鹰嘴和拨齿爪，右边是由销钉抬起的预报杆" />}}

{{< fig num="7" src="/imgs/translation/mechanical-notation/plate-09.svg" class="ac-figure-sheet" link="/imgs/translation/mechanical-notation/plate-09.svg" caption="图版九：八日钟的机械记号，从 3 时 59 分 48 秒到 4 时 0 分 38 秒（译者按原书重绘）" alt="一张大表。上端竖排四十五个零件的名称，连着四十七条指示线，下面依次是字母、齿数、速度、运动的来源和调整；再往下，每条竖线旁用实线、虚线和弧线画出每秒的动作" />}}

表很大，点一下图（或在这里[单独打开](/imgs/translation/mechanical-notation/plate-09.svg)）可以放大看。

## 各栏的意思 {#columns}

每个零件的名字下面，是图版中用来区别它的字母。

下一行是数字，标明每个轮子、小齿轮或扇形齿轮的齿数。

再下一行，本来是写各零件直线速度的。八日钟的这一行空着，因为差不多所有的运动都是圆周运动。

再下一行是每个零件的角速度。为了使报时部分的速度能与走时部分的速度相比较，我假定报时的均力圆锥轮每分钟转一圈；我又取擒纵轮转一圈的时间，也就是一分钟，作为角速度的单位。

标着“相对角速度”的一栏，表示某个轮子转一圈时，另一个轮子转多少圈。它与真正的角速度不同，因为其中一个轮子可能有一部分时间停着。例如，在十二小时里，也就是时针转一圈的时间里，钟要敲 78 下。把时针的一圈当作 1，销轮在同样的时间里要走过 78 根销钉，即 78/8 圈，所以它的相对角速度是 9¾。[^comparative]

表示运动来源的那一栏，读过本文对符号的说明之后，就不需要再解释了。

| 零件 | 原名 | 字母 | 齿数 | 角速度 | 相对 |
|:--|:--|:--|:--|:--|:--|
| **走时** |  |  |  |  |  |
| 重力 | Gravity |  |  |  |  |
| 摆 | Pendulum |  |  |  |  |
| 摆叉 | Crutch |  |  |  |  |
| 擒纵爪 a | Pallet a | a |  |  |  |
| 擒纵爪 b | Pallet b | b |  |  |  |
| 擒纵轮（第三轮） | Escapement or 3rd wheel | I | 60 | 1 |  |
| 其小齿轮 | Pinion on ditto |  | 8 | 1 |  |
| 第二轮 | 2nd wheel | H | 60 | 2/15 |  |
| 其小齿轮 | Pinion on do. |  | 8 | 2/15 |  |
| 中心轮（小时轮） | Centre or hour wheel | G | 64 | 1/60 |  |
| 其小齿轮 | Pinion on hour wheel |  | 8 | 1/60 |  |
| 大轮 | Great wheel |  | 96 | <span style="white-space:nowrap">1/720</span> |  |
| 均力圆锥轮 | Fusee |  |  | <span style="white-space:nowrap">1/720</span> |  |
| 主发条盒 | Barrel for main spring |  |  |  |  |
| **传动** |  |  |  |  |  |
| 分轮 | Cannon pinion |  | 40 | 1/60 |  |
| 过轮 | Pinion of report | g | 40 | 1/60 |  |
| 其小齿轮 | Small pinion on do. |  | 6 | 1/60 |  |
| 时轮 | 12 hour wheel | i | 72 | <span style="white-space:nowrap">1/720</span> |  |
| 过轮上的销钉 | Pin on pinion of report |  |  | 1/60 |  |
| 时轮上的蜗形轮 | Snail on 12 hour wheel |  |  | <span style="white-space:nowrap">1/720</span> |  |
| **读数** |  |  |  |  |  |
| 时针 | Hour hand |  |  | <span style="white-space:nowrap">1/720</span> | 1 |
| 分针 | Minute hand |  |  | 1/60 |  |
| 秒针 | Seconds hand |  |  | 1 |  |
| **报时与打簧** |  |  |  |  |  |
| 预报杆的轴 | Arbor of warning piece | O |  |  |  |
| 风叶 | Fanner | S |  | 3024 |  |
| 风叶轴上的小齿轮 | Pinion on axis of do. |  | 8 | 3024 |  |
| 横轮 | Cross wheel | R | 48 | 504 | 351 |
| 横轮上的销钉 | Pin on cross wheel |  | 1 | 504 |  |
| 横轮的小齿轮 | Pinion on do. |  | 8 | 504 |  |
| 翻转轮 | Tumbler wheel | Q | 48 | 84 | <span style="white-space:nowrap">58½</span> |
| 其小齿轮 | Pinion of do. |  | 8 | 84 |  |
| 销轮 | Pin wheel | P | 64 | 10½ | 9¾ |
| 销轮上的 8 根销钉 | Pins on do., 8 |  | 8 | 10½ |  |
| 其小齿轮 | Pinion to do. |  | 8 | 10½ |  |
| 报时圆锥轮的齿轮 | Fusee wheel | F | 84 | 1 |  |
| 报时均力圆锥轮 | Striking fusee |  |  | 1 |  |
| 报时发条 | Striking spring |  |  |  |  |
| 带动钟锤的轴 | Arbor moving hammer for bell | T |  |  |  |
| 横杆 | Cross-piece | t |  |  |  |
| 齿条 | Rack | m | 12 |  |  |
| 齿尾 | Rack-tail | n |  |  |  |
| 齿尾弹簧 | Rack-tail spring | o |  |  |  |
| 鹰嘴 | Hawk’s bill | q | 1 |  |  |
| 拨齿爪 | Gathering pallet | s | 1 | 84 | <span style="white-space:nowrap">58½</span> |
| 预报杆 | Warning piece | <span style="white-space:nowrap">w、V、u</span> |  |  |  |

## 六项调整 {#adjustments}

调整的编号，就是进行的次序。

1. 写在摆叉上：第一项调整，是使钟的[滴答声](https://en.wikipedia.org/wiki/Anchor_escapement "英文维基百科")间隔均匀。
2. 调整摆的长度，使它[每秒一摆](https://zh.wikipedia.org/wiki/秒摆)。
3. 出现在三个地方：时针、分针和时轮上的蜗形轮。时针指着某个数字，比如三点时，分针必须指着十二点；蜗形轮的位置也必须使钟正好敲三下。这几项调整必须同时进行。
4. 把秒针调到 60 秒。
5. 有两处，把分针和时针调到对时用的表所指时刻之后的下一个整分钟。
6. 用于摆：必须把它拉到一边，停在摆动的最远处，等表走到钟面上拨好的时刻，再把它放开。

## 四点零七秒 {#seven-seconds}

记号的其余部分，表示每个零件在所有时刻的动作。十二小时的整个循环太占地方，所以只画出四点钟前后的一段；由此已经足以理解这台机器。

举一个例子，看看四点零七秒时有哪些动作正在进行。沿着左边往下，找到这个时刻，我们看到，在第六秒末和第七秒末之间[^interval]：

- 摆和摆叉开始从右向左运动，速度增加到最大，然后减小；
- 走时部分的整套轮系，在这一秒的大部分时间里静止，在这一秒将要结束之前一齐动一下[^train]；
- 报时轮系的大部分在匀速运动；
- 但有两个零件，即横杆和带动钟锤的轴，在这一秒开始时正从右向左运动，突然短暂地反了方向，这正是敲钟的一刻；
- 另外两件，即鹰嘴和拨齿爪，看来也在同一时刻动作。

{{< fig num="8" src="/imgs/translation/mechanical-notation/fig-seven.svg" caption="四点零七秒前后，八个零件的动作（译者从图版九节选放大，红线处为四点零七秒）" alt="五秒钟的放大图。零七秒处，钟锤轴和横杆右边的实线中断，左边出现一小段实线，表示反向运动" />}}

如果想知道某一个零件在机器整个循环中的动作，只要顺着它的指示线往下看。如果想知道有哪些动作同时发生，只要沿着标有那个时刻的横线看过去。

## 分针的动力从哪里来 {#minute-hand}

现在来查一查分针的运动来源。往下看到表示运动来源的那一栏，有一个箭头，领我们一步步追上去：

- **分针**与**分轮**固定相连；
- **分轮**由**中心轮**（又叫小时轮）带动，两者靠紧摩擦相连；
- **小时轮**由它的小齿轮带动，与之固定相连；
- **小时轮的小齿轮**由与它啮合的**大轮**带动；
- **大轮**由**均力圆锥轮**带动，两者以棘轮相连；
- **均力圆锥轮**由**发条盒**，也就是主发条带动。这就是一切动作的起源。

## 一张活动的纸条 {#slip}

记号中表示机器先后动作的部分如果很长，可以另取一张纸，写上所有零件的名字，彼此的间隔与各条指示线相同，排列也与顶端完全一样。把这张纸沿页面往下滑到正在查看的地方，就不必不断回头去看图的顶端了。

[^comparative]: {{< t-note "comparative" >}}：销轮的 9¾ 是对的，但图版中后面两个数看来算错了。销轮 64 齿，带动 8 齿的小齿轮，所以翻转轮应转 9¾ × 8 = 78 圈，正好每敲一下转一圈；横轮再快 6 倍，应转 468 圈。图版却写作 58½ 和 351，相当于把第一步的 8 倍当成了 6 倍。同一张表里的角速度（10½、84、504）没有错。
[^interval]: {{< t-note "interval" >}}：照图版的画法，标着 7 的横线是零七秒，下面所说的动作紧接在这条线之后。
[^train]: {{< t-note "train" >}}：图版画的与这句话不同：走时轮系的短线紧接在每秒开始之后，约在 0.1 秒到 0.3 秒之间。另外，图版中的摆每秒一来一回，摆了两次；擒纵轮有 60 齿，每分钟转一圈，也与此相合。这样的摆，单程是半秒，不是第二项调整所说的一秒。译文照录，图照图版重绘。
