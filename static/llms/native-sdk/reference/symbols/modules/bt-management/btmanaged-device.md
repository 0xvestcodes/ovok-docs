---
title: "BTManagedDevice"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BTManagedDevice

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { BTManagedDevice } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
<T extends DeviceKey = IntegratedDevices.BP2>(device: Device, { deviceName, onError: onErrorCallback, onDeviceStatusChanged: onDeviceStatusChangedCallback, onResult: onResultCallback, onConnectionEvent: onConnectionEventCallback, onDeviceDisconnected: onDeviceDisconnectedCallback, oneReadingPerConnection, resultPolicy, }: CreateDeviceParams<T>): BTManagedDevice<T>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `device` | `Device` | — |
| `__1` | `CreateDeviceParams<T>` | — |

**Returns:** `BTManagedDevice<T>`.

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

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/bt-managed-device.ts#L32).