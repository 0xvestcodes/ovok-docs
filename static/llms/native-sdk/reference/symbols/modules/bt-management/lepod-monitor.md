---
title: "lepodMonitor"
description: "Declares a Lepod, reporting every reading its realtime frame carries.\n\nAn instrument that is not attached reports a value outside the physiological range for\nwhat it meas"
---

# lepodMonitor

Declares a Lepod, reporting every reading its realtime frame carries.

An instrument that is not attached reports a value outside the physiological range for
what it measures, so that reading is discarded and reported while the others in the same
frame are still delivered. The device also marks those conditions in bits of a lead-off
byte, which a declaration cannot select on - reading them quietly needs a device class.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { lepodMonitor } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(advertisedName: string, params: LepodParams): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `advertisedName` | `string` | — |
| `params` | `LepodParams` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/viatom/viatom.lepod.ts#L126).