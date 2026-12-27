---
title: "Several Conditions at Once"
description: "Relay contacts in a chain can count people who are native, white and male. Then the reckoning of time, accuracy and cost."
weight: 105
book_number: "5"
---

As the cards are punched they are arranged by enumerators’ districts, which form our unit of area. The first compilation that would be desired would be to obtain the statistics for each enumeration district according to some few condensed groupings of facts. Thus it might be desired to know the number of males and of females, of native born and of foreign born, of whites and of colored, of single, married, and widowed, the number at each of certain groups of ages, etc., in each enumeration district.

In order to obtain such statistics the corresponding binding-posts on the back of the press frame are connected, by means of suitable pieces of covered wire, with the binding-posts of the counters upon which it is desired to register the corresponding facts. A proper battery being arranged in circuit, it is apparent that if a card is placed on the hard rubber bed plate, and the box of the press brought down upon the card, the pins corresponding with the punched spaces will close the circuit through the magnets of the corresponding counters which thus register one each.

If the counters are first set at 0, and the cards of the given enumeration district then passed through the press one by one, the number of males and of females, of whites and of colored, etc., will be indicated on the corresponding counters.

## Counting combinations with relays {#relays}

If it is desired to count on the counters directly, combinations of two or more items, small relays are used to control secondary circuits through the counters.

If, for example, it is desired to know the number of native white males, of native white females, of foreign white males, of foreign white females, of colored males, and of colored females; these being combinations of sex, race, and nativity, ordinary relays are arranged as shown in the diagram, Fig. 8, the magnets of which are connected with the press as indicated. If a card punched for native white, and male is placed in the press, the corresponding relays are actuated, which close a secondary circuit through the counter magnet, native white male, thus registering one on the corresponding counter.

{{< fig num="5" src="/imgs/translation/hollerith/en/relays.svg" caption="The circuit for counting combinations. The current first takes one of three paths for nativity and color, then one of two for sex, and reaches only one counter. The red line is “native white male.” (Redrawn after the original Fig. 8)" alt="A battery feeds three paths through relay contacts for nativity; each divides through male and female contacts into two, leading to six counters." class="ac-figure-detail" />}}

By a suitable arrangement of relays any possible combination of the data recorded on the cards may be counted.[^logic] When it is desired to count more complicated combinations, however, special relays with multiple contact points are employed.

## Counting and sorting together {#sort}

If it is desired to assort or distribute the cards according to any desired item or combination of items recorded on the card, it is only necessary to connect the magnets of the sorting-box in exactly the same manner as has been described for the counters. When a card is then placed in the press, one of the lids of the sorting-box, according to the data recorded on the card, will open. The card is deposited in the open compartment of the sorting-box and the lid closed with the right hand, while at the same time the next card is placed in position in the press with the left hand.

It is, of course, apparent that any number of items or combinations of items can be counted. The number of such items or combinations, which can be counted at any one time, being limited only by the number of counters, while at the same time the cards are sorted according to any desired set of statistical facts.

In a census the cards as they come from the punching machines would, of course, be arranged according to enumeration districts. Each district could then be run through the press, and such facts as it is desired to know in relation to this unit of area could be counted on the counters, while the cards are at the same time assorted according to some other set of facts, arranging them in convenient form for further tabulations. In this manner, by the arrangement of a judicious “scheme,” it will be found that a most elaborate compilation may be effected with but a few handlings of the cards.

## Time and accuracy {#time-and-accuracy}

Two of the most important elements, in almost all statistical compilations, are “time” and “accuracy.”

The rapidity with which results could be obtained with the present method, in a census, for example, would be dependent upon: 1st, the rate at which a clerk could punch the record-cards, and, 2d, the number of clerks employed upon this part of the work. The first can readily be determined by experiment, when the second becomes merely a simple arithmetical computation.[^many-hands]

The work of counting or tabulating on the machines can be so arranged that, within a few hours after the last card is punched, the first set of tables, including condensed grouping of all the leading statistical facts, would be complete. The rapidity with which subsequent tables could be published would depend merely upon the number of machines employed.

In regard to accuracy, it is apparent that the processes of counting and sorting, being purely mechanical, can be arranged, with such checks, that an error is practically impossible. The one possible source of error is in the punching of the cards. If proper precautions are here taken, a census practically free from errors of compilation could be obtained. Even in this respect the present method would have manifest advantages. A card wrongly punched could involve an error of only a single unit, while by all previous methods single errors involving an error in the result of tens, of hundreds, of thousands, or even more, are possible.[^check]

It is firmly believed that in regard to cost, time and accuracy, this method would possess very great advantages in doing the work that has heretofore been done, but this is believed to be insignificant in comparison with the fact that a thorough compilation would be possible, within reasonable limits of cost, while such compilation is practically impossible, by the ordinary methods, on account of the enormous expense involved.[^after]

[^logic]: {{< t-note "logic" >}} Contacts in series mean “and”; contacts in parallel mean “or.” This was not put into algebra until the [switching theory](https://en.wikipedia.org/wiki/Switching_circuit_theory) of the 1930s. Peirce had suggested something close to it privately to [Marquand](/translations/marquand-peirce-logic-1885/preface/#letter) in 1886.
[^check]: {{< t-note "check" >}} Babbage and Lardner too gave [fewer human errors](/translations/lardner-calculating-engine-1834/prony/) as a chief reason for building machines. They were guarding against copying and typesetting; Hollerith was guarding against tallying and adding.
[^after]: {{< t-note "after" >}} These machines were used for the census of 1890. Hollerith founded the Tabulating Machine Company in 1896. It merged with others in 1911, and in 1924 the firm became [International Business Machines](https://en.wikipedia.org/wiki/IBM).
[^many-hands]: {{< t-note "many-hands" >}} Prony had met the clock in the same way when he made his logarithmic tables, breaking a great calculation into small steps and adding hands. See [On the Division of Mental Labour](/translations/babbage-mental-labour-1822/logarithms/#sections).
