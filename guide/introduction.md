> For AI agents: the complete documentation index is available at /Reverb.js/llms.txt, the full documentation bundle is available at /Reverb.js/llms-full.txt.

# Introduction

Reverb.js adds reverb to a sound played with the [Web Audio API](https://developer.mozilla.org/docs/Web/API/Web_Audio_API).

A `ConvolverNode` normally needs a recording of a real room, called an impulse response (IR). Reverb.js generates the IR instead: it creates colored noise with [`@thi.ng/colored-noise`](https://github.com/thi-ng/umbrella/tree/develop/packages/colored-noise) and fades it out.

## Signal flow \{#signal-flow}


```mermaid
flowchart LR
Source([Source]) --> Convolver[ConvolverNode]
Convolver --> Filter[BiquadFilterNode]
Filter --> Wet[GainNode: wet]
Source --> Wet
Source --> Dry[GainNode: dry]
Wet --> Out[GainNode: output]
Dry --> Out
Out --> Destination([destination])
```


The `mix` option sets the balance between the dry and wet gains. The filter only affects the output of the convolver.

## Next steps \{#next-steps}

- [Getting Started](/Reverb.js/guide/getting-started.md)
- [Playground](/Reverb.js/playground.md)
