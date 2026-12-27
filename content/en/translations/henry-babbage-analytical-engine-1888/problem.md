---
title: "How to Put a Question to the Engine"
description: "Henry Babbage begins with his father’s Difference Engine. To put a question to the Analytical Engine, you must first write it on cards."
weight: 101
book_number: "1"
---

**The Analytical Engine**

By Major-General H. P. Babbage

From the *Proceedings of the British Association*, 1888; paper read at Bath, September 12, 1888.

**1.** Ten years have elapsed since a committee of the [British Association](https://en.wikipedia.org/wiki/British_Science_Association) reported upon the Analytical Engine of my father, Charles Babbage, and I desire now, while offering a few remarks upon that [Report](../report-principles/), to endeavour to convey some idea of the mechanical arrangements of the engine to those who may be interested in it.

**2.** I am well assured that a time will come when such an engine will be completed and be a powerful means of enlarging not only pure mathematical science, but other branches of knowledge, and I wish, as far as in me lies, to hasten that time, and to help towards the general appreciation of the labours of my father, so little known or understood by the multitude even of the educated.

**3.** He considered the [Paper by Menabrea](/translations/menabrea-lovelace-1843/), translated with notes by Lady Lovelace, published in volume 3 of Taylor’s “Scientific Memoirs,” as quite disposing of the mathematical aspect of the invention. My business now is not with that.

## “The engine eating its own tail” {#own-tail}

**4.** The idea of the Analytical Engine arose thus: When the fragment of the [Difference Engine](https://en.wikipedia.org/wiki/Difference_engine), now in the South Kensington Museum, was put together early in 1833, it was found that, as had been before anticipated, it possessed powers beyond those for which it was intended, and some of them could be and were demonstrated on that fragment.

**5.** It was evident that by interposing a few connecting-wheels, the column of Result can be made to influence the last Difference, or other part of the machine in several ways. Following out this train of thought, he first proposed to arrange the axes of the Difference Engine circularly, so that the Result column should be near that of the last Difference, and thus easily within reach of it. He called this arrangement “the engine eating its own tail.”[^tail] But this soon led to the idea of controlling the machine by entirely independent means, and making it perform not only Addition, but all the processes of arithmetic at will in any order and as many times as might be required. Work on the Difference Engine was stopped on 10th April, 1833 and the first drawing of the Analytical Engine is dated in September, 1834.

## Not even copying is left to us {#drudgery}

**6.** The object may shortly be given thus: It is a machine to calculate the numerical value or values of any formula or function of which the mathematician can indicate the method of solution. It is to perform the ordinary rules of arithmetic in any order as previously settled by the mathematician, and any number of times and on any quantities.

**7.** It is to be absolutely automatic, the slave of the mathematician carrying out his orders and relieving him from the drudgery of computing.

**8.** The Analytical Engine is of course to print the results, or any intermediate result arrived at. He regarded this as an indispensable requisite, without which a calculating machine might indeed be useful for some purposes, but not for those of any scientific value. The perpetual risk of error in copying and transferring lines of figures is most troublesome, and tends to make results, themselves perfectly accurate, unreliable in use.

**9.** It is at once seen that the necessity of the engine being automatic imposes a gigantic task on the inventor. The first means employed to meet it is the use of cards to govern the engine. These are very similar to those in use in the [Jacquard loom](https://en.wikipedia.org/wiki/Jacquard_machine), to which we owe the figured patterns in the beautiful fabrics we see everywhere in common use.[^punch]

## Three kinds of card {#three-cards}

**10.** One set of cards would be used to communicate the “given numbers,” or constants of a problem to the machine. I shall call these throughout this paper “Number Cards.”

**11.** Another set of cards would be used to direct to which particular place or column in the engine these numbers, or any intermediate numbers arising in the course of the calculation, are to be conveyed or transferred; these cards I will call “Directive Cards.” There would also be other “Directive Cards” for general purposes of control when necessary.[^cards]

**12.** A third sort, called “Operation Cards,” would direct the actual operations to be performed, these would put the engine mechanically into a condition to perform the particular operation required—Addition, Subtraction, &c., &c.

**13.** I was once asked, “How do you set the question? Do you write it on paper and put it into the machine?” Well, given the problem, the mathematician must first of all settle the operations and the particular quantities each is to be performed on and the time for each operation.

**14.** Then the superintendent of the engine must make a “Number Card” for each “given number,” and settle the particular column in the machine on to which each “given number” is to be first received, and assign columns for every intermediate result expected to arise in the course of the calculation.

**15.** He will then prepare “Directive Cards” accordingly, and these, together with the necessary “Operation Cards” being placed in the engine, the question will have been set; not exactly, as my friend suggested, written on paper, but in cardboard, and motion being supplied the engine will give the answer.

## The engine has a library of its own {#library}

**16.** Now this appears a long process for what may be a simple question, but it is to be noted that the engine is designed for analytical purposes, and it would be like using the steam hammer to crush the nut, to use the Analytical Engine to solve common sums in arithmetic; or, adopting the language of Leibnitz: “It is not made for those who sell vegetables or little fishes, but for observatories, or the private rooms of calculators, or for others who can easily bear the expense, and need a good deal of calculation.”[^leibniz-lardner]

Moreover, except the “Number Cards,” all the cards, once made for any given problem, can be used for the same problem, with any other “given numbers,” and it would not be necessary to prepare them a second time—they could be carefully kept for future use. Each formula would require its own set of cards, and by degrees the engine would have a library of its own.

**17.** Thus the values for any number of Life Insurance Policies might be calculated one after the other by merely supplying fresh cards for the age, amount, rate of interest, &c., for each individual case.

**18.** The separation of “Operation Cards” from the numbers to be operated on is complete. The powers of the engine are the most extended, but each set of cards makes it special for the solution of one particular problem; each individual case of which, again, requires its own “Number Cards.”

[^cards]: {{< t-note "cards" >}} Henry’s Directive Cards include both the cards that say where a number is to go and the cards that control the engine as a whole. The first do the work of the “Variable Cards” in the [notes to Menabrea’s paper](/translations/menabrea-lovelace-1843/operations/#columns-and-mill).
[^tail]: {{< t-note "tail" >}} The first published account of the Difference Engine feeding its result back into the column of differences, so that the law suddenly changes after a number of terms fixed beforehand, is in [Chapter 7](/translations/lardner-calculating-engine-1834/changing-laws/#change-of-law) of Lardner’s *Babbage’s Calculating Engine* (1834). Babbage used the same demonstration to discuss miracles and natural law in [Chapter 29](/translations/babbage-passages-1864/miracles/#difference-engine) of his *Passages from the Life of a Philosopher*.
[^leibniz-lardner]: {{< t-note "leibniz-lardner" >}} Lardner had quoted the same passage of Leibniz, in Latin and in full, half a century earlier, in his survey of older calculating machines in [Chapter 9](/translations/lardner-calculating-engine-1834/predecessors/#predecessors) of *Babbage’s Calculating Engine*. Leibniz’s own account of his machine is in [the Leibniz volume](/translations/leibniz-binary-1703/calculating-machine/).
[^punch]: {{< t-note "punch" >}} These are [punched cards](https://en.wikipedia.org/wiki/Punched_card). On the loom, whether there is a hole at a given place in the card decides whether the needle there can pass; the string of cards, brought up in order, weaves the pattern. To set a question “in cardboard,” as Henry says below, means the same thing.
