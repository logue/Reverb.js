> For AI agents: the complete documentation index is available at /Reverb.js/ja/llms.txt, the full documentation bundle is available at /Reverb.js/ja/llms-full.txt.

# はじめに

Reverb.jsは、[Web Audio API](https://developer.mozilla.org/ja/docs/Web/API/Web_Audio_API)で再生する音にリバーブをかけるライブラリです。

`ConvolverNode`を使うには、通常、実際の部屋の響きを録音したインパルス応答（IR）が必要です。Reverb.jsは録音を使わず、[`@thi.ng/colored-noise`](https://github.com/thi-ng/umbrella/tree/develop/packages/colored-noise)で作ったノイズを減衰させてIRを生成します。

## 信号の流れ \{#signal-flow}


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


`mix`オプションで、ドライ用ゲインとウェット用ゲインの比率を決めます。フィルターがかかるのは、コンボルバーの出力だけです。

## 次のステップ \{#next-steps}

- [使いはじめる](/Reverb.js/ja/guide/getting-started.md)
- [Playground](/Reverb.js/ja/playground.md)
