> For AI agents: the complete documentation index is available at /Reverb.js/ja/llms.txt, the full documentation bundle is available at /Reverb.js/ja/llms-full.txt.

# 使い方

## パラメーターを変更する \{#change-parameters}

オプションごとにメソッドがあり、再生中でも呼び出せます。

```ts
reverb.mix(0.7);
reverb.filterType('lowpass');
reverb.filterFreq(4000);
reverb.time(5);
```

IRの形を変えるメソッドは、IRを作り直します。`time`が長いほど時間がかかるので、スライダーにつなぐときは、操作が止まるのを待ってから呼び出してください。どのメソッドが該当するかは[メソッド](/Reverb.js/ja/api/methods.md)を参照してください。

## エフェクトをオン／オフする \{#turn-on-and-off}

先に音源の接続を外してから、リバーブあり、またはなしでつなぎ直します。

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

`reverb.disconnect()`が止めるのは、コンボルバーの経路だけです。`source.disconnect()`を呼ばないと、音源はドライ用とウェット用のゲインにつながったままになります。

## フィルター \{#filter}

フィルターで響きの音色を変えられます。初期値の`allpass`は、すべての周波数を通します。

```ts
const reverb = new Reverb(context, {
  filterType: 'lowpass',
  filterFreq: 6000,
  filterQ: 1
});
```

## バージョン情報 \{#version}

```ts
console.log(Reverb.version);
console.log(Reverb.build);
```
