---
title: "ResultCallback"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ResultCallback

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { ResultCallback } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface ResultCallback<T extends DeviceKey> {
    id: string;
    deviceData: DeviceData;
    data: ResultCallbackData<T>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Stable identity derived from the peripheral and recorded reading. |
| `deviceData` | `DeviceData` | — |
| `data` | `ResultCallbackData<T>` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/result-callback.ts#L13).