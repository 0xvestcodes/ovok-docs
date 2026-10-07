---
title: "EcgCalibration"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# EcgCalibration

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { EcgCalibration } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface EcgCalibration {
    physicalMinimumMicrovolts: number;
    physicalMaximumMicrovolts: number;
    digitalMinimum: number;
    digitalMaximum: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `physicalMinimumMicrovolts` | `number` | — |
| `physicalMaximumMicrovolts` | `number` | — |
| `digitalMinimum` | `number` | — |
| `digitalMaximum` | `number` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/veroval/veroval.ecg-samples.ts#L34).