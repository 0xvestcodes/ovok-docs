---
title: "er3Recorder"
description: "The ER3, which reads the same parameter block from a different opcode."
---

# er3Recorder

The ER3, which reads the same parameter block from a different opcode.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { er3Recorder } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(advertisedName: string, params: ViatomEcgParams): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `advertisedName` | `string` | — |
| `params` | `ViatomEcgParams` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.ecg-recorders.ts#L165).