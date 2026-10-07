---
title: "CheckmeDailyRecord"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmeDailyRecord

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmeDailyRecord } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface CheckmeDailyRecord extends CheckmeTimestampedRecord {
    heartRate: number;
    bloodOxygen: number;
    systolic?: number;
    diastolic?: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `heartRate` | `number` | — |
| `bloodOxygen` | `number` | — |
| `systolic` | `number` | Optional. — |
| `diastolic` | `number` | Optional. — |
| `recordedAt` | `Date` | — |
| `recordName` | `string` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme.protocol.ts#L271).