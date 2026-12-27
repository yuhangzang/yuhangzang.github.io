---
title: "Appendix: Characteristics and Capability of the Engine"
description: "How the committee understood the variable cards, the operation cards, and one degree of freedom in tentative processes."
weight: 107
book_number: "7"
---

## II. Special characteristics of Mr. Babbage’s Analytical Engine {#characteristics}

**The mill.**—The fundamental operation of Mr. Babbage’s analytical engine is simple addition. This and the other elementary rules of subtraction, multiplication, and division, and all combinations of these, are performed in what is called “*the mill*.” All the shifts which have to take place, such as changing addition into subtraction by throwing a reversing train into gear, or the shift of the decimal place, carrying and borrowing, and so forth, are effected by a system of rotating cams acting upon or actuated by bell-cranks, tangs, and other similar devices commonly used in shifting machinery, sometimes under the name of clutches or escapements. These clutches and bell cranks control the purely additive and carrying processes effected in the additive trains described in the note to § I., and, *being themselves suitably directed*, secure that the proper processes shall be performed upon the proper subject-matter of operation, and duly recorded, or used, as may be required.

**The store.**—A series of columns, each containing a series of wheels, constitutes the store. This store, which may be in three or more dimensions, both receives the results of operations performed in the mill, and serves as a store for the numbers which are to be used in the mill, whether as original or as fresh subjects of operation in it. Each column in the store corresponds to a definite number, to which it is set either automatically or by hand, and the number of digits in this number is limited by the number of wheels carried on the shaft of the column. The wheels gear into a series of racks, which can be thrown into or out of gear by means of the cards.

**Variable cards.**—All the numbers which are the subject of operation in the mill, whether they are the result of previous operations therein, or new numbers to be operated upon for the first time, are introduced to it in the form of Jacquard cards (see [Note 3](#note3)), such as are used in weaving. One set of wires or axes transfers the numbers on these cards to the subject of operation in the mill, exactly as similar cards direct which of the warp threads are to be pushed up, and which down, in the Jacquard loom. The mill itself punches such cards when required.

**Operation cards.**—A different set of cards selects and prescribes the sequence of operations. These act, not upon the number wheels of the mill or store, but upon the cams and clutches which direct the gearing of these wheels and trains. Thus, in such an operation as \((ab+c)d\), we should require:—[^compare]

| | |
|:-:|:--|
| 1st, | 4 variable cards with the numbers *a*, *b*, *c*, *d*. |
| 2nd, | an operation card directing the machine to multiply *a* and *b* together. |
| 3rd, | a record of the result, namely the product *ab* = *p*, as a fifth variable card. |
| 4th, | an operation card directing the addition of *p* and *c*. |
| 5th, | a record of the result, namely the sum *p* + *c* = *q*, as a 6th variable card. |
| 6th, | an operation card directing the machine to multiply *q* and *d* together. |
| 7th, | a record of the result, namely the product *qd* = \(p_2\), either printed as a final result or punched in a seventh variable card. |

## III. Capability of the engine {#capability}

It has already been remarked that the direct work of the engine is a combination and repetition of the processes of addition and subtraction. But in leading up to any given datum by these combinations, there is no difficulty in ascertaining tentatively when this datum is reached, or about to be reached. This is strictly a tentative process, and it appears probable that each such *tentamen* requires to be specially provided for, so as to be duly noted in the subsequent operations of the machine. There is, however, no necessary restriction to any particular process, such as division; but any direct combination of arithmetic, such as the formation of a polynomial, can be made to lead up to a given value in such a manner as to yield the solution of the corresponding equation.

In any such process, however, it is evident that there can be only (to choose a simile from mechanism) one degree of freedom; otherwise the problem would yield a locus, indeterminate alike in common arithmetic, and as regards the capabilities of the machine. The possibility of several roots would be a difficulty of exactly the same character as that which presents itself in [Horner’s solution of equations](https://en.wikipedia.org/wiki/Horner%27s_method), and the same may be said of imaginary roots differing but little from equality. These, however, are extreme cases, with which it is usually possible to deal specially as they arise, and they need not be considered as detracting materially from the value of the engine.

Theoretically, the grasp of the engine appears to include the whole synthesis of arithmetic, together with one degree of freedom tentatively. Its capability thus extends to any system of operations or equations which leads to a single numerical result.[^one]

It appears to have been primarily designed with the following general object in view—to be coextensive with numerical synthesis and solution, without any special adaptation to a particular class of work, such as we see in the difference engine. It includes that *à majori*, and it can either calculate any single result, or tabulate any consecutive series of results just as well. But the absence of any speciality of adaptation is one of the leading features of the design.

Mr. Babbage had also considered the indication of the passage through infinity as well as through zero, and also the approach to imaginary roots. For details upon these points we must refer to his ‘[Passages from the Life of a Philosopher](/translations/babbage-passages-1864/).’

## Note 3. Mr. Babbage’s letter to Arago {#note3}

In a letter written by Mr. Babbage to [Arago](https://en.wikipedia.org/wiki/Fran%C3%A7ois_Arago) in December 1839, the following explanation of the use of these cards is given. It probably conveys the idea in the fewest words possible. It is only necessary to add that their twofold employment embodies the separation of the symbols of operation from those of quantity.

> “You are aware that the system of cards which Jacquard invented are the means by which we can communicate to a very ordinary loom orders to weave any pattern that may be desired. Availing myself of the same beautiful invention, I have by similar means communicated to my calculating engine orders to calculate my formula however complicated; but I have also advanced one stage further, and I have communicated through the same means orders to follow certain laws in the use of those cards, and thus the calculating engine can solve any equations, eliminate between any number of variables, and perform the highest operations of analysis.”

[^compare]: {{< t-note "compare" >}} This is how the committee understood the cards. Compare Henry’s [section 19](../cards/): there the cards that give the numbers are separate from the cards that say where they go, and intermediate results stay on the columns of the Store.
[^one]: {{< t-note "one" >}} Henry answers this sentence directly in [section 62](../funding/).
