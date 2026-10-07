---
title: "CheckmePodResult"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmePodResult

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodResult } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type CheckmePodResult = MeasurementWithCaseType<MeasurementTypeForDevices<[
    IntegratedDevices.CHECKME_POD
]>> & {
    caseType: CaseType;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `caseType` | `CaseType` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.device.ts#L70).