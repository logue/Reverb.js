---
description: Choose the colored noise that Reverb.js uses to generate the impulse response.
---

# Noise Types

The noise used to generate the IR decides the character of the reverb.

```ts
const reverb = new Reverb(context, { noise: 'pink' });

reverb.setNoise('brown');
```

| Type           | Character                                                        |
| -------------- | ---------------------------------------------------------------- |
| `white`        | Flat spectrum. The standard reverb.                              |
| `pink`         | More low frequencies. A natural space.                           |
| `brown`, `red` | Even more low frequencies. Deep. Both names give the same noise. |
| `green`        | More mid frequencies.                                            |
| `blue`         | More high frequencies. Bright.                                   |
| `violet`       | The most high frequencies.                                       |

`peaks` and `scale` tune the noise further. `peaks` has no effect on white noise.
