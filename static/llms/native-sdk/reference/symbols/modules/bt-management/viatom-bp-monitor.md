---
title: "viatomBpMonitor"
description: "Declares one monitor of the BP2 series.\n\n`advertisedName` is the name the vendor's SDK matches - `BP2A`, `BP2T` - and the matcher\nderived from it excludes every longer na"
---

# viatomBpMonitor

Declares one monitor of the BP2 series.

`advertisedName` is the name the vendor's SDK matches - `BP2A`, `BP2T` - and the matcher
derived from it excludes every longer name in the family, so a declaration for `BP2`
cannot pick up a `BP2W`.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { viatomBpMonitor } from '@ovok/native/bt-management';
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

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.bp-monitors.ts#L91).