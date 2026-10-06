---
title: "createFakeBleDevice"
description: "Creates a GATT-capable fake device for connection and notification tests."
---

# createFakeBleDevice

Creates a GATT-capable fake device for connection and notification tests.

**Kind:** Function  
**Package:** `@ovok/native`

### Import

```ts
import { createFakeBleDevice } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ id, name, localName, manufacturerData, serviceUUIDs, mtu, characteristics, }: FakeBleDeviceOptions): FakeBleDevice
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `FakeBleDeviceOptions` | — |

**Returns:** `FakeBleDevice`.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/testing/fake-ble-manager.ts#L45).