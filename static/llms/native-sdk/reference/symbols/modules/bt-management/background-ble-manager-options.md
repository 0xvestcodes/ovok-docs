---
title: "BackgroundBleManagerOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BackgroundBleManagerOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundBleManagerOptions } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface BackgroundBleManagerOptions extends Pick<BleManagerOptions, "restoreStateIdentifier"> {
    onRestoreState?: (state: BleRestoredState | null) => void;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `onRestoreState` | `(state: BleRestoredState \| null) => void` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/services/background-sync/background-ble-manager.ts#L12).