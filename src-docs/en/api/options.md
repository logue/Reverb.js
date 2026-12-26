---
description: Options of the Reverb constructor and their default values.
---

# Options

Every option is optional.

| Option            | Type               | Default     | Description                                                                                                      |
| ----------------- | ------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `time`            | `number`           | `2`         | Length of the IR in seconds (1–50)                                                                               |
| `decay`           | `number`           | `2`         | How fast the IR fades out (0–100)                                                                                |
| `delay`           | `number`           | `0`         | Silence at the start of the IR in seconds (0–100). Keep it shorter than `time`.                                  |
| `reverse`         | `boolean`          | `false`     | Reverse the IR                                                                                                   |
| `mix`             | `number`           | `0.5`       | Balance from dry (0) to wet (1)                                                                                  |
| `noise`           | `Noise`            | `'white'`   | [Noise type](../guide/noise)                                                                                     |
| `peaks`           | `number`           | `2`         | Number of noise peaks                                                                                            |
| `scale`           | `number`           | `1`         | Amplitude of the noise                                                                                           |
| `randomAlgorithm` | `INorm`            | `SYSTEM`    | Random number generator from [`@thi.ng/random`](https://github.com/thi-ng/umbrella/tree/develop/packages/random) |
| `filterType`      | `BiquadFilterType` | `'allpass'` | [Filter type](https://developer.mozilla.org/docs/Web/API/BiquadFilterNode/type)                                  |
| `filterFreq`      | `number`           | `2200`      | Filter frequency in Hz (20–20000)                                                                                |
| `filterQ`         | `number`           | `1`         | Filter Q (0–10)                                                                                                  |
| `once`            | `boolean`          | `false`     | Ignore `connect()` while already connected                                                                       |

:::warning
The constructor throws a `RangeError` when `mix`, `filterFreq`, or `filterQ` is out of range. It does not check `time`, `decay`, and `delay`.
:::
