---
title: "decodeCheckmeResponse"
description: "Decodes the two response envelopes used by Checkme Pro's vendor library."
---

# decodeCheckmeResponse

Decodes the two response envelopes used by Checkme Pro's vendor library.

**Kind:** Function  
**Package:** `@ovok/native`

### Import

```ts
import { decodeCheckmeResponse } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(bytes: readonly string[]): CheckmeResponse | undefined
```

| Parameter | Type | Details |
| --- | --- | --- |
| `bytes` | `readonly string[]` | — |

**Returns:** `CheckmeResponse | undefined`.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme.protocol.ts#L89).