---
title: "AcceptedDevice"
description: "An entry of BTProvider's `acceptedDevices`: a built-in device, or a declared one."
---

# AcceptedDevice

An entry of BTProvider's `acceptedDevices`: a built-in device, or a declared one.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { AcceptedDevice } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type AcceptedDevice = IntegratedDevices | CustomDeviceDefinition;
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/accepted-device.ts#L5).