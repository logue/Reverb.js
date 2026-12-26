---
description: Reverbのコンストラクターに渡すオプションと初期値です。
---

# オプション

すべて省略できます。

| オプション        | 型                 | 初期値      | 説明                                                                                            |
| ----------------- | ------------------ | ----------- | ----------------------------------------------------------------------------------------------- |
| `time`            | `number`           | `2`         | IRの長さ。単位は秒（1～50）                                                                     |
| `decay`           | `number`           | `2`         | IRの減衰の速さ（0～100）                                                                        |
| `delay`           | `number`           | `0`         | IRの先頭に入れる無音の長さ。単位は秒（0～100）。`time`より短くします                            |
| `reverse`         | `boolean`          | `false`     | IRを反転する                                                                                    |
| `mix`             | `number`           | `0.5`       | ドライ（0）とウェット（1）の比率                                                                |
| `noise`           | `Noise`            | `'white'`   | [ノイズの種類](../guide/noise)                                                                  |
| `peaks`           | `number`           | `2`         | ノイズのピーク数                                                                                |
| `scale`           | `number`           | `1`         | ノイズの振幅                                                                                    |
| `randomAlgorithm` | `INorm`            | `SYSTEM`    | [`@thi.ng/random`](https://github.com/thi-ng/umbrella/tree/develop/packages/random)の乱数生成器 |
| `filterType`      | `BiquadFilterType` | `'allpass'` | [フィルターの種類](https://developer.mozilla.org/ja/docs/Web/API/BiquadFilterNode/type)         |
| `filterFreq`      | `number`           | `2200`      | フィルターの周波数。単位はHz（20～20000）                                                       |
| `filterQ`         | `number`           | `1`         | フィルターのQ値（0～10）                                                                        |
| `once`            | `boolean`          | `false`     | 接続済みのとき`connect()`を無視する                                                             |

:::warning
`mix`、`filterFreq`、`filterQ`が範囲外のとき、コンストラクターは`RangeError`を投げます。`time`、`decay`、`delay`の範囲は検査しません。
:::
