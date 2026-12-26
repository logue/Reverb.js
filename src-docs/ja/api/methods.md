---
description: リバーブを接続するメソッドと、パラメーターを変更するメソッドです。
---

# メソッド

## 接続 \{#connection}

### `connect(sourceNode: AudioNode): AudioNode` \{#connect}

音源をリバーブにつなぎ、出力ノードを返します。

### `disconnect(sourceNode?: AudioNode): AudioNode | undefined` \{#disconnect}

コンボルバーの経路を外し、渡されたノードを返します。音源自体の接続は外しません。[エフェクトをオン／オフする](../guide/usage#turn-on-and-off)を参照してください。

## パラメーター \{#parameters}

同じ名前の[オプション](./options)を変更します。`setNoise()`と`setRandomAlgorithm()`は、`noise`と`randomAlgorithm`を変更します。範囲外の値を渡すと`RangeError`が発生します。

| メソッド                               | 範囲      | IRの再生成 |
| -------------------------------------- | --------- | ---------- |
| `mix(value: number)`                   | 0～1      | なし       |
| `time(value: number)`                  | 1～50     | あり       |
| `decay(value: number)`                 | 0～100    | あり       |
| `delay(value: number)`                 | 0～100    | あり       |
| `reverse(reverse: boolean)`            | -         | あり       |
| `setNoise(type: Noise)`                | -         | あり       |
| `peaks(value: number)`                 | -         | あり       |
| `scale(value: number)`                 | -         | あり       |
| `setRandomAlgorithm(algorithm: INorm)` | -         | あり       |
| `filterType(type?: BiquadFilterType)`  | -         | なし       |
| `filterFreq(value: number)`            | 20～20000 | なし       |
| `filterQ(value: number)`               | 0～10     | なし       |
