---
title: "BTManager.onDeviceFound"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BTManager.onDeviceFound

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTManager } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
onDeviceFound(callback?: (device: BTManagedDevice<KeyOfAccepted<T[number]>>, manager: BTManager<T>) => Promise<void>): void
```

| Parameter | Type | Details |
| --- | --- | --- |
| `callback` | `(device: BTManagedDevice<DeviceKeyOf<T>>, manager: BTManager<T>) => Promise<void>` | — |

**Returns:** `void`.

### Class

This method is available on `BTManager`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/bt-manager.ts#L452).