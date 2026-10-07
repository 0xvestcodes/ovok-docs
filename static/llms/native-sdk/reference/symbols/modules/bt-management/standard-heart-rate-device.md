---
title: "standardHeartRateDevice"
description: "Heart Rate Service 0x180D, Heart Rate Measurement 0x2A37.\n\nBoth heart-rate layouts are declared. A contact-not-detected frame is idle, so it cannot\nbecome a false reading"
---

# standardHeartRateDevice

Heart Rate Service 0x180D, Heart Rate Measurement 0x2A37.

Both heart-rate layouts are declared. A contact-not-detected frame is idle, so it cannot
become a false reading while the strap is off the body.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { standardHeartRateDevice } from '@ovok/native/bt-management';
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

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/standard-gatt/standard-gatt.devices.ts#L235).