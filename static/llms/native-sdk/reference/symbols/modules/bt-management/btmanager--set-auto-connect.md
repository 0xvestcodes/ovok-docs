---
title: "BTManager.setAutoConnect"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BTManager.setAutoConnect

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTManager } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
setAutoConnect(enabledOrOptions: boolean | { enabled: boolean; delayMs?: number; onDeviceSelectionRequired?: BTManagerOptions["onDeviceSelectionRequired"]; }, delayMs?: number, onDeviceSelectionRequired?: BTManagerOptions["onDeviceSelectionRequired"]): void
```

| Parameter | Type | Details |
| --- | --- | --- |
| `enabledOrOptions` | `boolean \| { enabled: boolean; delayMs?: number; onDeviceSelectionRequired?: BTManagerOptions["onDeviceSelectionRequired"]; }` | — |
| `delayMs` | `number` | — |
| `onDeviceSelectionRequired` | `BTManagerOptions["onDeviceSelectionRequired"]` | — |

**Returns:** `void`.

### Class

This method is available on `BTManager`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/bt-manager.ts#L99).