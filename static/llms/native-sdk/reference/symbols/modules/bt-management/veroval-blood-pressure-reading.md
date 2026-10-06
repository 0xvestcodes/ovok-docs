---
title: "VerovalBloodPressureReading"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# VerovalBloodPressureReading

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { VerovalBloodPressureReading } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type VerovalBloodPressureReading = MeasurementWithCaseType<Measurement> & {
    tripleMeasurement?: boolean;
    atrialFibrillation?: boolean;
    restingMeasurement?: boolean;
};
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/services/devices/veroval/veroval.bp-monitors.ts#L32).