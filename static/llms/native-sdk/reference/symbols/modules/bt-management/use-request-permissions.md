---
title: "useRequestPermissions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useRequestPermissions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useRequestPermissions } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ onAccessPermissionChanged, }: Pick<BTProviderProps<IntegratedDevices[]>, "onAccessPermissionChanged">): { accessPermission: boolean | undefined; status: BluetoothPermissionStatus; openBleSetting: () => void; requestPermission: () => Promise<boolean>; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `Pick<BTProviderProps<IntegratedDevices[]>, "onAccessPermissionChanged">` | — |

**Returns:** `{ accessPermission: boolean | undefined; status: BluetoothPermissionStatus; openBleSetting: () => void; requestPermission: () => Promise<boolean>; }`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-request-permissions.ts#L7).