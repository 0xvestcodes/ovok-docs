---
title: "CheckmePodMeasurement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmePodMeasurement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodMeasurement } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type CheckmePodMeasurement = PulseOximeterMeasurement | {
    measurementTypeKey: MeasurementTypeKey.temperature;
    bodyTemp: number;
    recordedAt: Date;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `MeasurementTypeKey.temperature` | — |
| `recordedAt` | `Date` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.sequencer.ts#L17).