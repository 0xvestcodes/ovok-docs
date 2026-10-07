---
title: "RecordedBleFrame"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# RecordedBleFrame

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { RecordedBleFrame } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface RecordedBleFrame {
    characteristicUUID: string;
    value: string;
    delayMs?: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `characteristicUUID` | `string` | — |
| `value` | `string` | — |
| `delayMs` | `number` | Optional. Optional delay used by replay tests; defaults to zero. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/testing/recorded-frames.ts#L3).