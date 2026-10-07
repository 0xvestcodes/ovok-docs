---
title: "UseBluetoothPermissionOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# UseBluetoothPermissionOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { UseBluetoothPermissionOptions } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface UseBluetoothPermissionOptions {
    requestOnMount?: boolean;
    requestPermission?: () => Promise<boolean>;
    onPermissionChanged?: (granted: boolean) => void;
    onRequestError?: (error: unknown) => void;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `requestOnMount` | `boolean` | Optional. — |
| `requestPermission` | `() => Promise<boolean>` | Optional. — |
| `onPermissionChanged` | `(granted: boolean) => void` | Optional. — |
| `onRequestError` | `(error: unknown) => void` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-bluetooth-permission.ts#L7).