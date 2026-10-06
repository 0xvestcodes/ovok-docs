---
title: "CheckmePodSequencerParams"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmePodSequencerParams

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodSequencerParams } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface CheckmePodSequencerParams {
    write: Omit<DeviceCommand, "frame">;
    onResult: (result: MeasurementWithCaseType<CheckmePodMeasurement>) => void;
    now?: () => Date;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `write` | `Omit<DeviceCommand, "frame">` | — |
| `onResult` | `(result: MeasurementWithCaseType<CheckmePodMeasurement>): void` | — |
| `now` | `() => Date` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.sequencer.ts#L25).