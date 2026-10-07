---
title: "useNearbyDevices"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useNearbyDevices

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useNearbyDevices } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(): { devices: readonly RuntimeDevice[]; pair: (id: string) => Promise<RuntimeDevice | undefined>; }
```

This symbol has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-nearby-devices.ts#L11).