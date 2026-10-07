---
title: "AndroidBluetoothForegroundServiceOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# AndroidBluetoothForegroundServiceOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { AndroidBluetoothForegroundServiceOptions } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
interface AndroidBluetoothForegroundServiceOptions {
    notificationTitle?: string;
    notificationBody?: string;
    requestBatteryOptimizationExemption?: boolean;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `notificationTitle` | `string` | Optional. — |
| `notificationBody` | `string` | Optional. — |
| `requestBatteryOptimizationExemption` | `boolean` | Optional. Ask Android to exempt this app from Doze when the service starts or returns to the foreground. |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/android-background-sync.ts#L25).