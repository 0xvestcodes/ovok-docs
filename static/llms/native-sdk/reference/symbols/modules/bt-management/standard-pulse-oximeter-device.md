---
title: "standardPulseOximeterDevice"
description: "Pulse Oximeter Service 0x1822, PLX Spot-Check Measurement 0x2A5E.\n\nSaturation and pulse rate are both required by the catalog, which matches the\nspecification: a spot-che"
---

# standardPulseOximeterDevice

Pulse Oximeter Service 0x1822, PLX Spot-Check Measurement 0x2A5E.

Saturation and pulse rate are both required by the catalog, which matches the
specification: a spot-check measurement always carries both.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { standardPulseOximeterDevice } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(params: StandardDeviceParams): CustomDeviceDefinition
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `StandardDeviceParams` | — |

**Returns:** `CustomDeviceDefinition`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/standard-gatt/standard-gatt.devices.ts#L214).