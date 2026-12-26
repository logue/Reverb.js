> For AI agents: the complete documentation index is available at /Reverb.js/llms.txt, the full documentation bundle is available at /Reverb.js/llms-full.txt.

# API Overview

```ts
import Reverb from '@logue/reverb';

const reverb = new Reverb(context, options);
```

| Argument | Type | Description |
| - | - | - |
| `context` | `AudioContext` | Context that the reverb creates its nodes in. |
| `options` | `Partial<ReverbOptions>` | Optional. See [Options](/Reverb.js/api/options.md). |

## Pages \{#pages}

- [Options](/Reverb.js/api/options.md)
- [Methods](/Reverb.js/api/methods.md)

## Static properties \{#static-properties}

| Property | Type | Description |
| - | - | - |
| `Reverb.version` | `string` | Package version |
| `Reverb.build` | `string` | Build date (ISO 8601) |
