---
title: "decodeCheckmeEcgFile"
description: "Decodes Checkme's 21-byte ECG header and little-endian signed waveform."
---

# decodeCheckmeEcgFile

Decodes Checkme's 21-byte ECG header and little-endian signed waveform.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { decodeCheckmeEcgFile } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(bytes: readonly string[]): CheckmeEcgFile | undefined
```

| Parameter | Type | Details |
| --- | --- | --- |
| `bytes` | `readonly string[]` | — |

**Returns:** `CheckmeEcgFile | undefined`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme.protocol.ts#L395).