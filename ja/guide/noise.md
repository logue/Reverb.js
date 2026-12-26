> For AI agents: the complete documentation index is available at /Reverb.js/ja/llms.txt, the full documentation bundle is available at /Reverb.js/ja/llms-full.txt.

# ノイズの種類

IRの生成に使うノイズによって、リバーブの質感が決まります。

```ts
const reverb = new Reverb(context, { noise: 'pink' });

reverb.setNoise('brown');
```

| 種類 | 特徴 |
| - | - |
| `white` | 平坦なスペクトル。標準的なリバーブ |
| `pink` | 低域が豊か。自然な空間の響き |
| `brown`, `red` | さらに低域が豊かで、深い響き。どちらの名前でも同じノイズ |
| `green` | 中域が豊か |
| `blue` | 高域が豊かで、明るい響き |
| `violet` | 高域が最も豊か |

`peaks`と`scale`で、ノイズをさらに調整できます。ホワイトノイズでは`peaks`は効きません。
