# Reverb.js

[![npm version](https://img.shields.io/npm/v/@logue/reverb.svg)](https://www.npmjs.com/package/@logue/reverb)
[![NPM Downloads](https://img.shields.io/npm/dm/@logue/reverb.svg?style=flat)](https://www.npmjs.com/package/@logue/reverb)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/@logue/reverb/badge)](https://www.jsdelivr.com/package/npm/@logue/reverb)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/@logue/reverb/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/@logue/reverb)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

Append reverb effect to audio source.

This script is originally a spin out of [sf2synth.js](https://github.com/logue/smfplayer.js)'s reverb effect.

## Installation

```bash
pnpm add @logue/reverb @thi.ng/colored-noise @thi.ng/transducers @thi.ng/random
```

## Usage

```js
import Reverb from '@logue/reverb';

// Create the AudioContext in a user action such as a click.
const ctx = new AudioContext();

// Put audio data in a source node
const sourceNode = ctx.createBufferSource();
sourceNode.buffer = audioBuffer;

// Connect the source through the reverb
const reverb = new Reverb(ctx, { time: 2, decay: 2, mix: 0.5 });
reverb.connect(sourceNode).connect(ctx.destination);

sourceNode.start();
```

## Documentation

<https://logue.dev/Reverb.js/>

- [Getting Started](https://logue.dev/Reverb.js/guide/getting-started)
- [Options](https://logue.dev/Reverb.js/api/options) and [methods](https://logue.dev/Reverb.js/api/methods)
- [Playground](https://logue.dev/Reverb.js/playground)

The documentation is also available in [Japanese](https://logue.dev/Reverb.js/ja/).

## Development

This project uses [Rstack CLI](https://rstack.rs/). All tools are configured in `rstack.config.ts`.

```bash
pnpm install
pnpm run dev         # demo
pnpm run dev:docs    # documentation site
pnpm run test
pnpm run lint
pnpm run build       # library into dist/
pnpm run build:docs  # demo and documentation into docs/
```

## Reference

- [Web Audio API](https://www.w3.org/TR/webaudio/)
  - [Web Audio API 日本語訳](https://g200kg.github.io/web-audio-api-ja/)
- [コンボルバーの使い方](https://www.g200kg.com/jp/docs/webaudio/convolver.html)
- [WebAudio の闇](https://qiita.com/zprodev/items/7fcd8335d7e8e613a01f)
- [@thi.ng/colored-noise](https://github.com/thi-ng/umbrella/tree/develop/packages/colored-noise)

## License

©2019-2026 by Logue.
Licensed under the [MIT License](LICENSE).
