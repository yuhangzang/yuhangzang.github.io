---
title: "Translator’s Note"
description: "A white wall looks equally bright from every angle. The law behind this ordinary fact is still used to draw three-dimensional scenes. Lambert wrote it down in 1760, and also gave us the word “albedo”. With selections from Bouguer’s founding work of 1729, which found with one candle how many times brighter the Sun is than the Moon."
weight: 20
---

Written by the translator.

## Two books {#two-books}

**Bouguer** taught hydrography at Le Croisic, a small town on the French coast. He had taken over his father’s professorship at fifteen. In 1729, at thirty-one, he published his *Essay on the Gradation of Light*, a little book of fewer than two hundred pages with two new things in it. One is a method: make two lights equal, then work back from the distances to their strengths. The other is a law: passing through a medium, light loses in each equal layer the same **proportion**, not the same amount.

**Lambert** was the son of a tailor in Alsace and almost entirely self-taught. In 1760 he published the *Photometria*, more than twelve hundred sections, all in Latin. He turned Bouguer’s method into a science with axioms, theorems and experiments, and gave names to many of its ideas. Illuminance and albedo, as we now speak of them, can both be traced back to this book.

Their names were later joined. The law by which light weakens in a solution is called the [Beer–Lambert law](https://en.wikipedia.org/wiki/Beer%E2%80%93Lambert_law), or the Bouguer–Lambert–Beer law. Bouguer was the first to write it down.

## Who uses this today {#today}

- **Three-dimensional rendering.** Many programs have a diffuse material that is simply called Lambert. With a point light at a fixed distance, how bright a lit face appears is proportional to the albedo times the cosine of the angle between the light and the normal. [Chapter 6](../three-laws/), [Chapter 7](../solar-disc/) and [Chapter 10](../albedo/) of this book supply exactly these pieces.
- **Shape from shading.** Turned round: if we know where the light comes from and how a surface reflects, the shading in a photograph gives clues to which way the surface faces. Horn’s doctoral thesis of 1970 opened the way, and [photometric stereo](https://en.wikipedia.org/wiki/Photometric_stereo) followed from it.
- **Lighting design.** [Chapter 8](../apparent-size/) and [Chapter 9](../sky-illumination/) replace a light source of any shape by a patch of the celestial sphere. [View factors](https://en.wikipedia.org/wiki/View_factor) and ambient lighting are still computed this way.

## A few terms {#terms}

| Original | Translation used here | Modern term |
|:--|:--|:--|
| claritas visa | brightness as seen | [luminance](https://en.wikipedia.org/wiki/Luminance) |
| vis illuminans, splendor | illuminating power, splendour | luminance or exitance of the source |
| illuminatio | illumination | [illuminance](https://en.wikipedia.org/wiki/Illuminance) |
| illuminatio absoluta | absolute illumination | illuminance under a whole hemisphere of uniformly bright sky |
| quantitas radiorum | quantity of rays | luminous flux |
| densitas radiorum | density of rays | luminous flux per unit area |
| angulus incidentiae | angle of incidence | the **complement** of the angle of incidence |
| angulus emanationis | angle of emission | the **complement** of the angle of emission |
| albedo | albedo | [albedo](https://en.wikipedia.org/wiki/Albedo) |

The thing to watch most closely is the **angle**. Lambert measures from the **surface**: light that grazes it is at 0°, light that falls perpendicularly is at 90°, and so he writes a **sine**. Today we measure from the **normal** and write a **cosine**. The two say the same thing.

Lambert did not strictly separate “luminance” from “exitance”; that was done later. The translation keeps his own words.

## Old units {#old-units}

One French foot is about 32.5 centimetres, and holds 12 inches. One French inch is about 2.7 centimetres, and holds 12 lines. One [*toise*](https://en.wikipedia.org/wiki/Toise) is 6 feet, about 1.95 metres.
