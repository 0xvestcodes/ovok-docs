---
title: "IBTManagedDevice"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# IBTManagedDevice

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/native`

### Import

```ts
import { IBTManagedDevice } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface IBTManagedDevice {
    id: string;
    connect: () => Promise<void>;
    disconnect: () => Promise<void>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | — |
| `connect` | `(): Promise<void>` | — |
| `disconnect` | `(): Promise<void>` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/types/i-bt-managed-device.ts#L1).