---
description: Methods that connect the reverb and change its parameters.
---

# Methods

## Connection \{#connection}

### `connect(sourceNode: AudioNode): AudioNode` \{#connect}

Connects the source to the reverb and returns the output node.

### `disconnect(sourceNode?: AudioNode): AudioNode | undefined` \{#disconnect}

Disconnects the convolver path and returns the given node. It does not disconnect the source itself. See [Turn the effect on and off](../guide/usage#turn-on-and-off).

## Parameters \{#parameters}

These methods change the [option](./options) of the same name. `setNoise()` and `setRandomAlgorithm()` change `noise` and `randomAlgorithm`. A value outside the range throws a `RangeError`.

| Method                                 | Range    | Generates the IR again |
| -------------------------------------- | -------- | ---------------------- |
| `mix(value: number)`                   | 0–1      | No                     |
| `time(value: number)`                  | 1–50     | Yes                    |
| `decay(value: number)`                 | 0–100    | Yes                    |
| `delay(value: number)`                 | 0–100    | Yes                    |
| `reverse(reverse: boolean)`            | -        | Yes                    |
| `setNoise(type: Noise)`                | -        | Yes                    |
| `peaks(value: number)`                 | -        | Yes                    |
| `scale(value: number)`                 | -        | Yes                    |
| `setRandomAlgorithm(algorithm: INorm)` | -        | Yes                    |
| `filterType(type?: BiquadFilterType)`  | -        | No                     |
| `filterFreq(value: number)`            | 20–20000 | No                     |
| `filterQ(value: number)`               | 0–10     | No                     |
