---
title: "CustomDevice"
description: "Runs a device registered with defineCustomDevice.\n\nEverything specific to the device is data: the services and characteristics it exposes,\nhow a complete frame is recogni"
---

# CustomDevice

Runs a device registered with defineCustomDevice.

Everything specific to the device is data: the services and characteristics it exposes,
how a complete frame is recognised, which frame carries which reading, and how each byte
range becomes a number. What is left here is the safety net - a reading is reported only
when every property the declaration named decoded to a finite number inside the range the
catalog accepts. Anything else is reported through onError and no measurement is emitted.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { CustomDevice } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(device: Device, params: CreateDeviceParams<CustomDeviceId>, definition: CustomDeviceDefinition): CustomDevice
```

| Parameter | Type | Details |
| --- | --- | --- |
| `device` | `Device` | — |
| `params` | `CreateDeviceParams<CustomDeviceId>` | — |
| `definition` | `CustomDeviceDefinition` | — |

**Returns:** `CustomDevice`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | — |
| `deviceData` | `DeviceData` | — |
| `onError` | `(error: BleError \| Error \| string) => void` | Optional. — |
| `onDeviceStatusChanged` | `(status: DeviceStatus, measurementTypeKey?: MeasurementTypeKey) => void` | Optional. — |
| `onResult` | `(data: MeasurementWithCaseType<MeasurementTypeForDevices<[ T ]>>) => void` | Optional. — |
| `onDeviceDisconnected` | `() => void` | Optional. — |
| `onConnectionEvent` | `(data: DeviceConnectionEvent) => void` | Optional. — |
| `device` | `Device` | — |
| `destroy` | `(): void` | — |
| `disconnect` | `(): Promise<void>` | Stops this device's subscriptions and closes its BLE connection. |
| `connect` | `(): Promise<void>` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/custom/custom.device.ts#L64).