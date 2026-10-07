---
title: "decodeViatomEcgRecording"
description: "Decodes the official ER1/ER2 file container and its signed ECG samples."
---

# decodeViatomEcgRecording

Decodes the official ER1/ER2 file container and its signed ECG samples.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { decodeViatomEcgRecording } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(content: readonly string[]): { samples: number[]; duration: number; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `content` | `readonly string[]` | — |

**Returns:** `{ samples: number[]; duration: number; }`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.ecg-files.ts#L62).