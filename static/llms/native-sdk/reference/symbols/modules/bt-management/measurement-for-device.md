---
title: "MeasurementForDevice"
description: "A built-in device has a measurement type the SDK knows statically. A device registered\nthrough defineCustomDevice reports the catalog-checked properties its declaration n"
---

# MeasurementForDevice

A built-in device has a measurement type the SDK knows statically. A device registered
through defineCustomDevice reports the catalog-checked properties its declaration named.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { MeasurementForDevice } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type MeasurementForDevice<K extends DeviceKey> = K extends IntegratedDevices ? DeviceMeasurementMap[K] : CustomMeasurement;
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/types/device-measurement-map.ts#L136).