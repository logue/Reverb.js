---
title: API Overview
description: Constructor and static properties of the Reverb class.
---

# API Overview

```ts
import Reverb from '@logue/reverb';

const reverb = new Reverb(context, options);
```

| Argument  | Type                     | Description                                   |
| --------- | ------------------------ | --------------------------------------------- |
| `context` | `AudioContext`           | Context that the reverb creates its nodes in. |
| `options` | `Partial<ReverbOptions>` | Optional. See [Options](./options).           |

## Pages \{#pages}

- [Options](./options)
- [Methods](./methods)

## Static properties \{#static-properties}

| Property         | Type     | Description           |
| ---------------- | -------- | --------------------- |
| `Reverb.version` | `string` | Package version       |
| `Reverb.build`   | `string` | Build date (ISO 8601) |
