---
title: "useBluetoothState"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useBluetoothState

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useBluetoothState } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ bleManager, requestPermission, }?: UseBluetoothStateOptions): { state: BluetoothState; requestPermission: () => Promise<boolean>; permissionStatus: BluetoothPermissionStatus; openSettings: () => void; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `UseBluetoothStateOptions` | — |

**Returns:** `{ state: BluetoothState; requestPermission: () => Promise<boolean>; permissionStatus: BluetoothPermissionStatus; openSettings: () => void; }`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-bluetooth-state.ts#L18).