---
description: Change reverb parameters during playback, turn the effect on and off, and use the filter.
---

# Usage

## Change parameters \{#change-parameters}

Each option has a method, which also works during playback:

```ts
reverb.mix(0.7);
reverb.filterType('lowpass');
reverb.filterFreq(4000);
reverb.time(5);
```

Methods that change the shape of the IR generate it again, which takes longer as `time` grows. When you connect them to a slider, wait until the user stops moving it. See [Methods](../api/methods) for which ones do this.

## Turn the effect on and off \{#turn-on-and-off}

Disconnect the source first, then connect it again with or without the reverb:

```ts
function setEnabled(enabled: boolean): void {
  source.disconnect();

  if (enabled) {
    reverb.connect(source).connect(context.destination);
  } else {
    reverb.disconnect(source);
    source.connect(context.destination);
  }
}
```

`reverb.disconnect()` only stops the convolver path. Without `source.disconnect()`, the source stays connected to the dry and wet gains.

## Filter \{#filter}

The filter changes the tone of the echo. The default type `allpass` keeps every frequency.

```ts
const reverb = new Reverb(context, { filterType: 'lowpass' });
reverb.filterFreq(6000);
reverb.filterQ(1);
```

:::warning
The constructor does not apply `filterFreq` and `filterQ` yet. Call the methods after creating the instance, as above.
:::

## Version information \{#version}

```ts
console.log(Reverb.version);
console.log(Reverb.build);
```
