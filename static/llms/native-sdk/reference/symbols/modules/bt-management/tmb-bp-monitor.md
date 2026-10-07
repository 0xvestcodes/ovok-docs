---
title: "tmbBpMonitor"
description: "Declares a Viatom TMB monitor, whose history protocol is separate from the BP3 Lepu flow."
---

# tmbBpMonitor

Declares a Viatom TMB monitor, whose history protocol is separate from the BP3 Lepu flow.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { tmbBpMonitor } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(advertisedName: string, params: ViatomBpParams): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `advertisedName` | `string` | — |
| `params` | `ViatomBpParams` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.bp-monitors.ts#L157).