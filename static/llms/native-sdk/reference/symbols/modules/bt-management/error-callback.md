---
title: "ErrorCallback"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ErrorCallback

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { ErrorCallback } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface ErrorCallback {
    deviceData?: DeviceData;
    error: BluetoothError | Error | string;
    code?: BluetoothErrorCode;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `deviceData` | `DeviceData` | Optional. — |
| `error` | `BluetoothError \| Error \| string` | Measurement translation keys remain compatible with existing consumers. |
| `code` | `BluetoothErrorCode` | Optional. Stable machine-readable code for every normalized native/SDK failure. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/error-callback.ts#L4).