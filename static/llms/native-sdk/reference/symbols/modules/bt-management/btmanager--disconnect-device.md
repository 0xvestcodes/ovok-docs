---
title: "BTManager.disconnectDevice"
description: "Disconnects one device so it can be rediscovered by a later advertisement."
---

# BTManager.disconnectDevice

Disconnects one device so it can be rediscovered by a later advertisement.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTManager } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
disconnectDevice(deviceId: string): Promise<void>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `deviceId` | `string` | — |

**Returns:** `Promise<void>`.

### Class

This method is available on `BTManager`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/bt-manager.ts#L433).