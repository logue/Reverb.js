> For AI agents: the complete documentation index is available at /Reverb.js/llms.txt, the full documentation bundle is available at /Reverb.js/llms-full.txt.

# Presets

Starting points for common sounds. You can hear them in the [Playground](/Reverb.js/playground.md).

## Large hall \{#large-hall}

A long echo with the high frequencies removed.

```ts
const reverb = new Reverb(context, {
  time: 8,
  decay: 6,
  mix: 0.65,
  noise: 'pink',
  filterType: 'lowpass',
  filterFreq: 6000
});
```

## Small room \{#small-room}

A short, quiet echo.

```ts
const reverb = new Reverb(context, {
  time: 1,
  decay: 1,
  mix: 0.25,
  noise: 'white',
  filterType: 'highpass',
  filterFreq: 200
});
```

## Reverse reverb \{#reverse-reverb}

The echo grows louder instead of fading out.

```ts
const reverb = new Reverb(context, {
  reverse: true,
  time: 3,
  decay: 4,
  mix: 0.6,
  noise: 'blue'
});
```
