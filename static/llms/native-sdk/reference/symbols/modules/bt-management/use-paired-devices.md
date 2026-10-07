---
title: "usePairedDevices"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# usePairedDevices

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { usePairedDevices } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ storage, storageKey, autoPair, }: UsePairedDevicesOptions): { paired: readonly string[]; pair: (device: RuntimeDevice) => Promise<void>; forget: (id: string) => Promise<void>; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `UsePairedDevicesOptions` | — |

**Returns:** `{ paired: readonly string[]; pair: (device: RuntimeDevice) => Promise<void>; forget: (id: string) => Promise<void>; }`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-paired-devices.ts#L20).