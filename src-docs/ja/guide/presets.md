---
description: 大きなホール、小さな部屋、リバースリバーブの設定例です。
---

# プリセット

よく使う響きの設定例です。[Playground](../playground)で試聴できます。

## 大きなホール \{#large-hall}

高域を抑えた、長い残響です。

```ts
const reverb = new Reverb(context, {
  time: 8,
  decay: 6,
  mix: 0.65,
  noise: 'pink',
  filterType: 'lowpass'
});
reverb.filterFreq(6000);
```

## 小さな部屋 \{#small-room}

短く控えめな残響です。

```ts
const reverb = new Reverb(context, {
  time: 1,
  decay: 1,
  mix: 0.25,
  noise: 'white',
  filterType: 'highpass'
});
reverb.filterFreq(200);
```

## リバースリバーブ \{#reverse-reverb}

残響が減衰せず、だんだん大きくなります。

```ts
const reverb = new Reverb(context, {
  reverse: true,
  time: 3,
  decay: 4,
  mix: 0.6,
  noise: 'blue'
});
```
