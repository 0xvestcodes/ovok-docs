---
title: "DeviceListContextValue"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# DeviceListContextValue

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { DeviceListContextValue } from '@ovok/native/bt-device';
```

### TypeScript shape

```ts
interface DeviceListContextValue {
    deviceListItems: DeviceListItem[];
    setDeviceListItems: React.Dispatch<React.SetStateAction<DeviceListItem[]>>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `deviceListItems` | `DeviceListItem[]` | — |
| `setDeviceListItems` | `(value: React.SetStateAction<DeviceListItem[]>): void` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-device/contexts/device-list-context.ts#L5).