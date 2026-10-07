---
title: "UseBTDeviceOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# UseBTDeviceOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { UseBTDeviceOptions } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface UseBTDeviceOptions {
    id?: string;
    autoConnect?: boolean;
    allowRawAccess?: boolean;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Optional. — |
| `autoConnect` | `boolean` | Optional. — |
| `allowRawAccess` | `boolean` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-bt-device.ts#L14).