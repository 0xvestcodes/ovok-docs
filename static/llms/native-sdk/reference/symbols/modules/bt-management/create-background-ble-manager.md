---
title: "createBackgroundBleManager"
description: "Creates a BLE manager configured for iOS CoreBluetooth state restoration. The returned\nmanager must be created once at module scope, not inside a React render."
---

# createBackgroundBleManager

Creates a BLE manager configured for iOS CoreBluetooth state restoration. The returned
manager must be created once at module scope, not inside a React render.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { createBackgroundBleManager } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ restoreStateIdentifier, onRestoreState, }?: BackgroundBleManagerOptions): BleManager
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `BackgroundBleManagerOptions` | — |

**Returns:** `BleManager`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/background-sync/background-ble-manager.ts#L21).