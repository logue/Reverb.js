> For AI agents: the complete documentation index is available at /Reverb.js/ja/llms.txt, the full documentation bundle is available at /Reverb.js/ja/llms-full.txt.

# 使いはじめる

## インストール \{#installation}

ピア依存パッケージと一緒にインストールします。


```sh [npm]
npm install @logue/reverb @thi.ng/colored-noise @thi.ng/random @thi.ng/transducers
```

```sh [yarn]
yarn add @logue/reverb @thi.ng/colored-noise @thi.ng/random @thi.ng/transducers
```

```sh [pnpm]
pnpm add @logue/reverb @thi.ng/colored-noise @thi.ng/random @thi.ng/transducers
```

```sh [bun]
bun add @logue/reverb @thi.ng/colored-noise @thi.ng/random @thi.ng/transducers
```

```sh [deno]
deno add npm:@logue/reverb npm:@thi.ng/colored-noise npm:@thi.ng/random npm:@thi.ng/transducers
```

```sh [vlt]
vlt install @logue/reverb @thi.ng/colored-noise @thi.ng/random @thi.ng/transducers
```


## 最小の例 \{#minimal-example}

```ts
import Reverb from '@logue/reverb';

const button = document.querySelector('button');

button?.addEventListener('click', async () => {
  const context = new AudioContext();

  const response = await fetch('/your-audio.mp3');
  const source = context.createBufferSource();
  source.buffer = await context.decodeAudioData(await response.arrayBuffer());

  const reverb = new Reverb(context, { time: 2, decay: 2, mix: 0.5 });
  reverb.connect(source).connect(context.destination);

  source.start();
});
```

`connect()`は出力ノードを返します。これを`destination`か、次のエフェクトにつなぎます。

:::warning ユーザーの操作から始める
ブラウザは、ユーザーがページを操作するまで音を鳴らしません。`AudioContext`の作成や再開は、`click`などのイベントハンドラー内で行ってください。
:::

## CDNから使う \{#using-from-a-cdn}

UMD版は依存パッケージを含み、グローバル変数`Reverb`を定義します。クラスはその`default`プロパティです。通常の`<script>`タグで読み込めるのは、1.6.3より後のバージョンです。

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/reverb/dist/index.umd.js"></script>
<script>
  const context = new AudioContext();
  const reverb = new Reverb.default(context);
</script>
```
