---
title: "Translator’s Note"
description: "You know the inner orientation of a camera, photograph the same thing twice and recognise five points in both pictures. How many ways of taking them are possible, and what shape do the five points make? Kruppa solved this in ten pages in 1913. With selections from his forerunners Hauck and Finsterwalder."
weight: 20
---

Written by the translator.

## Three people, one line {#three-people}

**Hauck** taught descriptive geometry at the technical university in Berlin. His was a draughtsman’s question: given the plan and the elevation of a house, how can its perspective be drawn directly? He found that three pictures are tied together in a fixed way, and that the key lies in certain special points, which he called *Kernpunkte*, “kernel points”. They are the **epipoles** of today.

**Finsterwalder** taught mathematics at the technical university in Munich. He was also a mountaineer, and had surveyed the glaciers of the Alps with photographs. He asked the question the other way round: with nothing in hand but photographs, how much can be known about the thing photographed, and how many are needed?

**Kruppa** took up where he left off. Finsterwalder found the epipoles from seven pairs of points. Kruppa pointed out that if the inner orientation of the cameras is known, five pairs are enough. He also counted the answers.

## The words then and now {#terms}

| Original | Translation used here | In computer vision today |
|:--|:--|:--|
| Perspektive | perspective | a photograph, a view |
| Zentrum, Standpunkt | centre of projection, station | optical centre of the camera |
| innere Orientierung | inner orientation | intrinsic parameters: principal point and focal length |
| äußere Orientierung | outer orientation | extrinsic parameters: rotation and translation |
| Kernpunkt | epipole | epipole |
| Kernstrahl | epipolar ray | epipolar line |
| Kernstrahlbüschel | epipolar pencil | pencil of epipolar lines |
| orientierte Lage | oriented position | relative pose recovered |
| abgeleitete Perspektive | derived perspective | an uncalibrated picture, further changed by a homography |
| Hilfsobjekt | auxiliary object | projective reconstruction |
| absoluter Kegelschnitt | absolute conic | the same |

*Kern* is the stone of a fruit. English took a different word, “epipole”, and since it is now used everywhere the translation uses it too.

## He counted one too many {#ten}

Kruppa finds 11 solutions for the epipoles. To each belong 2 orientations, which differ by a half turn about the baseline, and this gives the 22 of his first theorem. In 1988 [Demazure](https://hal.science/inria-00075672 "INRIA research report 882") and in 1990 [Faugeras and Maybank](https://hal.science/inria-00075401) (*IJCV*, 1990) proved again, with modern algebraic geometry, that in general there are at most **10** essential matrices. In striking spurious points off his list of intersections, Kruppa left one degenerate intersection standing. But the geometrical idea of using the tangents to the absolute conic has lasted. The translation keeps his 11 and 22 as he wrote them, and says so in the notes.

Another matter is easily confused with this. In 1992 Maybank and Faugeras asked the reverse question in “A Theory of Self-Calibration of a Moving Camera” (*IJCV*, 1992): if the epipolar relation between two pictures is known, can the intrinsic parameters of the camera be found? This is the use in self-calibration for which “Kruppa’s equations” later became known. For the history of both and a comparison with modern terms, see the [introduction and English translation](https://arxiv.org/abs/1801.01454) by Gallego, Mueggler and Sturm (2018).

## In what order to read {#reading-order}

Readers who are not at home in mathematics can read Chapters 1, 2, 4, 5, 6 and 7, which have hardly any formulas. Chapters 8 and 9 are algebra, and it is enough to look at the results.

The [Lambert](/translations/lambert-photometria-1760/) whom Finsterwalder mentions is the one who wrote the *Photometria*. By 1759 he already knew how to work back from a perspective to the place where the painter had stood.
