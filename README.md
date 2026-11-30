# Milk Moustache

[![Cutest Cat Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/arestafirman/cutest-cat-picture/rank.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/arestafirman/cutest-cat-picture/reward.svg)](https://make.fun/c/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

A tiny cream kitten, caught red-pawed right after drinking its milk: a bold white milk moustache on its upper lip, big round eyes staring straight at the camera, and a small saucer of milk cropped at the bottom of the frame. Warm blurred kitchen, golden morning light. No cardboard box, no yawn — the whole story is one glance: *caught after the milk*.

## The picture

`assets/cat.png` (928×928, 1,000,744 bytes) is a photorealistic image generated with an image model during this build. It is the whole entry: face to camera, milk moustache readable even at thumbnail size, one prop only.

## How it runs

`main.ts` (Node 22, standard library only) copies `assets/cat.png` to `/output/entry.png` byte for byte — no network, no randomness, no editing at runtime. Set `OUTPUT_DIR` to override the output directory for local tests:

```sh
OUTPUT_DIR=/tmp/cat-test-output node main.ts
```
