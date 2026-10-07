---
title: "VerovalDuoControlMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# VerovalDuoControlMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { VerovalDuoControlMeasurement } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type VerovalDuoControlMeasurement = BloodPressureMeasurement & {
    memorySlot: 1 | 2;
    recordedAt: Date;
    irregularHeartbeat?: boolean;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `recordedAt` | `Date` | The timestamp stored in the monitor, rather than the download time. |
| `memorySlot` | `number` | User memory slot reported by a device, when available. |
| `irregularHeartbeat` | `boolean` | Optional. Whether the device detected an irregular heartbeat during the reading. Whether the monitor marked the reading as an irregular heartbeat. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/veroval/veroval.duo-control-device.ts#L41).