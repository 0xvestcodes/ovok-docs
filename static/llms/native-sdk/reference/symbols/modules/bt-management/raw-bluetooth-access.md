---
title: "RawBluetoothAccess"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# RawBluetoothAccess

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { RawBluetoothAccess } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface RawBluetoothAccess {
    read: (serviceUUID: string, characteristicUUID: string) => Promise<Characteristic>;
    write: (serviceUUID: string, characteristicUUID: string, base64Value: string, withResponse?: boolean) => Promise<Characteristic>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `read` | `(serviceUUID: string, characteristicUUID: string): Promise<Characteristic>` | — |
| `write` | `(serviceUUID: string, characteristicUUID: string, base64Value: string, withResponse?: boolean): Promise<Characteristic>` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-bt-device.ts#L20).