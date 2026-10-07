---
title: "A606Device"
description: "Viatom/Lepu ZH-SG-A606 meter, which uploads stored records after connection."
---

# A606Device

Viatom/Lepu ZH-SG-A606 meter, which uploads stored records after connection.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { A606Device } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(device: Device, params: CreateDeviceParams<IntegratedDevices.ZH_SG_A606>): A606Device
```

| Parameter | Type | Details |
| --- | --- | --- |
| `device` | `Device` | — |
| `params` | `CreateDeviceParams<IntegratedDevices.ZH_SG_A606>` | — |

**Returns:** `A606Device`.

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

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/a606/a606.device.ts#L24).