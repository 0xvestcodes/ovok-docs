---
title: "standardWeightScaleDevice"
description: "Weight Scale Service 0x181D, Weight Measurement 0x2A9D.\n\nThe reading is a scaled integer rather than a float, so the resolution is applied here."
---

# standardWeightScaleDevice

Weight Scale Service 0x181D, Weight Measurement 0x2A9D.

The reading is a scaled integer rather than a float, so the resolution is applied here.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { standardWeightScaleDevice } from '@ovok/native/bt-management';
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

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/standard-gatt/standard-gatt.devices.ts#L170).