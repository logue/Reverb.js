> For AI agents: the complete documentation index is available at /Reverb.js/ja/llms.txt, the full documentation bundle is available at /Reverb.js/ja/llms-full.txt.

# APIの概要

```ts
import Reverb from '@logue/reverb';

const reverb = new Reverb(context, options);
```

| 引数 | 型 | 説明 |
| - | - | - |
| `context` | `AudioContext` | ノードの作成に使うコンテキスト |
| `options` | `Partial<ReverbOptions>` | 省略可。[オプション](/Reverb.js/ja/api/options.md)を参照 |

## ページ \{#pages}

- [オプション](/Reverb.js/ja/api/options.md)
- [メソッド](/Reverb.js/ja/api/methods.md)

## 静的プロパティ \{#static-properties}

| プロパティ | 型 | 説明 |
| - | - | - |
| `Reverb.version` | `string` | パッケージのバージョン |
| `Reverb.build` | `string` | ビルド日時（ISO 8601） |
