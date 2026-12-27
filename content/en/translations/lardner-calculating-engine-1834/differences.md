---
title: "The Method of Differences: Everything by Addition"
description: "The fourth powers of the whole numbers show how a table can be made by adding alone, and how even subtraction can be turned into addition."
weight: 104
book_number: "4"
---

We trust that we have succeeded in proving, first, the great national and universal utility of numerical tables, by showing the vast number of them, which have been calculated and published; secondly, that more effectual means are necessary to obtain such tables suitable to the present state of the arts, sciences and commerce, by showing that the existing supply of tables, vast as it certainly is, is still scanty, and utterly inadequate to the demands of the community;—that it is rendered inefficient, not only in quantity, but in quality, by its want of numerical correctness; and that such numerical correctness is altogether unattainable until some more perfect method be discovered, not only of calculating the numerical results, but of tabulating these,—of reducing such tables to type, and of printing that type so as to intercept the possibility of error during the press-work. Such are the ends which are proposed to be attained by the calculating machinery invented by Mr Babbage.

## What astronomy asks for {#method-of-differences}

The benefits to be derived from this invention cannot be more strongly expressed than they have been by [Mr Colebrooke](https://en.wikipedia.org/wiki/Henry_Thomas_Colebrooke), President of the [Astronomical Society](https://en.wikipedia.org/wiki/Royal_Astronomical_Society), on the occasion of presenting the gold medal voted by that body to Mr Babbage:[^colebrooke-medal]—‘In no department of science, or of the arts, does this discovery promise to be so eminently useful as in that of astronomy, and its kindred sciences, with the various arts dependent on them. In none are computations more operose than those which astronomy in particular requires;—in none are preparatory facilities more needful;—in none is error more detrimental. The practical astronomer is interrupted in his pursuit, and diverted from his task of observation by the irksome labours of computation, or his diligence in observing becomes ineffectual for want of yet greater industry of calculation. Let the aid which tables previously computed afford, be furnished to the utmost extent which mechanism has made attainable through Mr Babbage’s invention, and the most irksome portion of the astronomer’s task is alleviated, and a fresh impulse is given to astronomical research.’

The first step in the progress of this singular invention was the discovery of some common principle which pervaded numerical tables of every description; so that by the adoption of such a principle as the basis of the machinery, a corresponding degree of generality would be conferred upon its calculations. Among the properties of numerical functions, several of a general nature exist; and it was a matter of no ordinary difficulty, and requiring no common skill, to select one which might, in all respects, be preferable to the others. Whether or not that which was selected by Mr Babbage affords the greatest practical advantages, would be extremely difficult to decide—perhaps impossible, unless some other projector could be found possessed of sufficient genius, and sustained by sufficient energy of mind and character, to attempt the invention of calculating machinery on other principles. The principle selected by Mr Babbage as the basis of that part of the machinery which calculates, is the Method of Differences; and he has in fact literally thrown this mathematical principle into wheel-work. In order to form a notion of the nature of the machinery, it will be necessary, first to convey to the reader some idea of the mathematical principle just alluded to.

A numerical table, of whatever kind, is a series of numbers which possess some common character, and which proceed increasing or decreasing according to some general law. Supposing such a series continually to increase, let us imagine each number in it to be subtracted from that which follows it, and the remainders thus successively obtained to be ranged beside the first, so as to form another table: these numbers are called the *first differences*. If we suppose these likewise to increase continually, we may obtain a third table from them by a like process, subtracting each number from the succeeding one: this series is called the *second differences*. By adopting a like method of proceeding, another series may be obtained, called the *third differences*; and so on. By continuing this process, we shall at length obtain a series of differences, of some order, more or less high, according to the nature of the original table, in which we shall find the same number constantly repeated, to whatever extent the original table may have been continued; so that if the next series of differences had been obtained in the same manner as the preceding ones, every term of it would be 0. In some cases this would continue to whatever extent the original table might be carried; but in all cases a series of differences would be obtained, which would continue constant for a very long succession of terms.

As the successive serieses of differences are derived from the original table, and from each other, by *subtraction*, the same succession of series may be reproduced in the other direction by *addition*. But let us suppose that the first number of the original table, and of each of the series of differences, including the last, be given: all the numbers of each of the series may thence be obtained by the mere process of addition. The second term of the original table will be obtained by adding to the first the first term of the first difference series; in like manner, the second term of the first difference series will be obtained by adding to the first term, the first term of the third difference series,[^err-third-diff] and so on. The second terms of all the serieses being thus obtained, the third terms may be obtained by a like process of addition; and so the series may be continued. These observations will perhaps be rendered more clearly intelligible when illustrated by a numerical example.

## An example: the fourth powers {#fourth-powers-example}

The following is the commencement of a series of the fourth powers of the natural numbers:—

| No. | Table |
| ---: | ---: |
| 1 | 1 |
| 2 | 16 |
| 3 | 81 |
| 4 | 256 |
| 5 | 625 |
| 6 | 1296 |
| 7 | 2401 |
| 8 | 4096 |
| 9 | 6561 |
| 10 | 10,000 |
| 11 | 14,641 |
| 12 | 20,736 |
| 13 | 28,561 |

By subtracting each number from the succeeding one in this series, we obtain the following series of first differences:

| First differences |
| ---: |
| 15 |
| 65 |
| 175 |
| 369 |
| 671 |
| 1105 |
| 1695 |
| 2465 |
| 3439 |
| 4641 |
| 6095 |
| 7825 |

In like manner, subtracting each term of this series from the succeeding one, we obtain the following series of second differences:—

| Second differences |
| ---: |
| 50 |
| 110 |
| 194 |
| 302 |
| 434 |
| 590 |
| 770 |
| 974 |
| 1202 |
| 1454 |
| 1730 |

Proceeding with this series in the same way, we obtain the following series of third differences:—

| Third differences |
| ---: |
| 60 |
| 84 |
| 108 |
| 132 |
| 156 |
| 180 |
| 204 |
| 228 |
| 252 |
| 276 |

Proceeding in the same way with these, we obtain the following for the series of fourth differences:—

| Fourth differences |
| ---: |
| 24 |
| 24 |
| 24 |
| 24 |
| 24 |
| 24 |
| 24 |
| 24 |
| 24 |

It appears, therefore, that in this case the series of fourth differences consists of a constant repetition of the number 24.[^factorial-24] Now, a slight consideration of the succession of arithmetical operations by which we have obtained this result, will show, that by reversing the process, we could obtain the table of fourth powers by the mere process of addition. Beginning with the first numbers in each successive series of differences, and designating the table and the successive differences by the letters T, \(D^1\), \(D^2\), \(D^3\), \(D^4\), we have then the following to begin with:—

| \(T\) | \(D^1\) | \(D^2\) | \(D^3\) | \(D^4\) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 15 | 50 | 60 | 24 |

Adding each number to the number on its left, and repeating 24, we get the following as the second terms of the several series:—

| \(T\) | \(D^1\) | \(D^2\) | \(D^3\) | \(D^4\) |
| ---: | ---: | ---: | ---: | ---: |
| 16 | 65 | 110 | 84 | 24 |

And, in the same manner, the third and succeeding terms as follows:—

| No. | \(T\) | \(D^1\) | \(D^2\) | \(D^3\) | \(D^4\) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 15 | 50 | 60 | 24 |
| 2 | 16 | 65 | 110 | 84 | 24 |
| 3 | 81 | 175 | 194 | 108 | 24 |
| 4 | 256 | 369 | 302 | 132 | 24 |
| 5 | 625 | 671 | 434 | 156 | 24 |
| 6 | 1296 | 1105 | 590 | 180 | 24 |
| 7 | 2401 | 1695 | 770 | 204 | 24 |
| 8 | 4096 | 2465 | 974 | 228 | 24 |
| 9 | 6561 | 3439 | 1202 | 252 | 24 |
| 10 | 10000 | 4641 | 1454 | 276 | |
| 11 | 14641 | 6095 | 1730 | | |
| 12 | 20736 | 7825 | | | |
| 13 | 28561 | | | | |

There are numerous tables in which, as already stated, to whatever order of differences we may proceed, we should not obtain a series of rigorously constant differences; but we should always obtain a certain number of differences which to a given number of decimal places would remain constant for a long succession of terms. It is plain that such a table might be calculated by addition in the same manner as those which have a difference rigorously and continuously constant; and if at every point where the last difference requires an increase, that increase be given to it, the same principle of addition may again be applied for a like succession of terms, and so on.

## Subtraction by addition {#arithmetical-complement}

By this principle it appears, that all tables in which each series of differences continually increases, may be produced by the operation of addition alone; provided the first terms of the table, and of each series of differences, be given in the first instance. But it sometimes happens, that while the table continually increases, one or more serieses of differences may continually diminish. In this case, the series of differences are found by subtracting each term of the series, not from that which follows, but from that which precedes it; and consequently, in the re-production of the several serieses, when their first terms are given, it will be necessary in some cases to obtain them by *addition*, and in others by *subtraction*. It is possible, however, still to perform all the operations by addition alone: this is effected in performing the operation of subtraction, by substituting for the subtrahend its *[arithmetical complement](https://en.wikipedia.org/wiki/Method_of_complements)*, and adding that, omitting the unit of the highest order in the result. This process, and its principle, will be readily comprehended by an example. Let it be required to subtract 357 from 768.

The common process would be as follows:—

| | |
| :--- | ---: |
| From | 768 |
| Subtract | 357 |
| **Remainder** | **411** |

The *arithmetical complement* of 357, or the number by which it falls short of 1000, is 643. Now, if this number be added to 768, and the first figure on the left be struck out of the sum, the process will be as follows:—

| | |
| :--- | ---: |
| To | 768 |
| Add | 643 |
| Sum | 1411 |
| **Remainder sought** | **411** |

The principle on which this process is founded is easily explained. In the latter process we have first added 643, and then subtracted 1000. On the whole, therefore, we have subtracted 357, since the number actually subtracted exceeds the number previously added by that amount.

Since, therefore, subtraction may be effected in this manner by addition, it follows that the calculation of all serieses, so far as an order of differences can be found in them which continues constant, may be conducted by the process of addition alone.

## From two figures to a row of dials {#single-digit-dials}

It also appears from what has been stated, that each addition consists only of two operations. However numerous the figures may be of which the several pairs of numbers to be thus added may consist, it is obvious that the operation of adding them can only consist of repetitions of the process of adding one digit to another; and of carrying one from the column of inferior units to the column of units next superior when necessary. If we would therefore reduce such a process to machinery, it would only be necessary to discover such a combination of moving parts as are capable of performing these two processes of *adding* and *carrying* on two single figures; for, this being once accomplished, the process of adding two numbers, consisting of any number of digits, will be effected by repeating the same mechanism as often as there are pairs of digits to be added. Such was the simple form to which Mr Babbage reduced the problem of discovering the calculating machinery; and we shall now proceed to convey some notion of the manner in which he solved it.

For the sake of illustration, we shall suppose that the table to be calculated shall consist of numbers not exceeding six places of figures; and we shall also suppose that the difference of the fifth order is the constant difference. Imagine, then, six rows of wheels, each wheel carrying upon it a dial-plate like that of a common clock, but consisting of *ten* instead of *twelve* divisions; the several divisions being marked 1, 2, 3, 4, 5, 6, 7, 8, 9, 0. Let these dials be supposed to revolve whenever the wheels to which they are attached are put in motion, and to turn in such a direction that the series of increasing numbers shall pass under the index which appears over each dial:—thus, after 0 passes the index, 1 follows, then 2, 3, and so on, as the dial revolves. In Fig. 1 are represented six horizontal rows of such dials.

[^colebrooke-medal]: {{< t-note "colebrooke-medal" >}} The Society, founded in 1820, voted Babbage its first gold medal in 1823, and Colebrooke presented it in February 1824. It became the Royal Astronomical Society in 1831.
[^err-third-diff]: {{< t-note "err-third-diff" >}} So printed; it should be the *second* difference series. In the table of fourth powers below, the second of the first differences, 65, is 15 + 50, and 50 is the first of the second differences.
[^factorial-24]: {{< t-note "factorial-24" >}} In general the \(n\)th differences of the \(n\)th powers are all equal to \(n!\). Here \(4! = 24\); for the fifth powers in the next chapter, \(5! = 120\).
