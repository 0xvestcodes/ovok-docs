---
title: "DeviceKeyOf"
description: "The device keys an `acceptedDevices` list can report."
---

# DeviceKeyOf

The device keys an `acceptedDevices` list can report.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { DeviceKeyOf } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type DeviceKeyOf<T extends readonly AcceptedDevice[]> = KeyOfAccepted<T[number]>;
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/device-key-of.ts#L10).