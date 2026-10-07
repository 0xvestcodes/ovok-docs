---
title: "RuntimeEventMap"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# RuntimeEventMap

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { RuntimeEventMap } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface RuntimeEventMap {
    deviceFound: RuntimeDevice;
    pairedDevices: {
        storageKey: string;
    };
    error: RuntimeError;
    status: DeviceStatusChangeCallback;
    result: RuntimeResult;
    connection: RuntimeConnectionEvent;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `deviceFound` | `RuntimeDevice` | — |
| `pairedDevices` | `{ storageKey: string; }` | — |
| `error` | `RuntimeError` | — |
| `status` | `DeviceStatusChangeCallback` | — |
| `result` | `RuntimeResult` | — |
| `connection` | `RuntimeConnectionEvent` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/runtime-context.tsx#L37).