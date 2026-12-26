---
title: APIの概要
description: Reverbクラスのコンストラクターと静的プロパティです。
---

# APIの概要

```ts
import Reverb from '@logue/reverb';

const reverb = new Reverb(context, options);
```

| 引数      | 型                       | 説明                                  |
| --------- | ------------------------ | ------------------------------------- |
| `context` | `AudioContext`           | ノードの作成に使うコンテキスト        |
| `options` | `Partial<ReverbOptions>` | 省略可。[オプション](./options)を参照 |

## ページ \{#pages}

- [オプション](./options)
- [メソッド](./methods)

## 静的プロパティ \{#static-properties}

| プロパティ       | 型       | 説明                   |
| ---------------- | -------- | ---------------------- |
| `Reverb.version` | `string` | パッケージのバージョン |
| `Reverb.build`   | `string` | ビルド日時（ISO 8601） |
