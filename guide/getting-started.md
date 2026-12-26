> For AI agents: the complete documentation index is available at /Reverb.js/llms.txt, the full documentation bundle is available at /Reverb.js/llms-full.txt.

# Getting Started

## Installation \{#installation}

Install the package together with its peer dependencies:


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


## Minimal example \{#minimal-example}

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

`connect()` returns the output node. Connect it to `destination`, or to the next effect.

:::warning Start from a user action
Browsers block audio until the user interacts with the page. Create or resume the `AudioContext` in an event handler such as `click`.
:::

## Using from a CDN \{#using-from-a-cdn}

The UMD build includes its dependencies and sets the global variable `Reverb`. The class is its `default` property. A plain `<script>` tag needs a version later than 1.6.3.

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/reverb/dist/index.umd.js"></script>
<script>
  const context = new AudioContext();
  const reverb = new Reverb.default(context);
</script>
```
