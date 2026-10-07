---
title: "visomatComfortSoftBtMonitor"
description: "Declares the visomat comfort soft BT upper-arm monitor.\n\nThe monitor uses the Bluetooth SIG Blood Pressure Service and Measurement characteristic,\nso the shared profile h"
---

# visomatComfortSoftBtMonitor

Declares the visomat comfort soft BT upper-arm monitor.

The monitor uses the Bluetooth SIG Blood Pressure Service and Measurement characteristic,
so the shared profile handles the 0x2A35 measurement without a vendor-specific command or
pairing flow.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { visomatComfortSoftBtMonitor } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(params: VisomatComfortSoftBtParams): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `VisomatComfortSoftBtParams` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/uebe/visomat.comfort-soft-bt.ts#L26).