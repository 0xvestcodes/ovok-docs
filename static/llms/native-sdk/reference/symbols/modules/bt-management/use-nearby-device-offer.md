---
title: "useNearbyDeviceOffer"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useNearbyDeviceOffer

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useNearbyDeviceOffer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
({ storage, storageKey, declinedStorageKey, enabled, onPaired, onError, }: UseNearbyDeviceOfferOptions): { device?: RuntimeDevice; status: NearbyDeviceOfferStatus; error?: BluetoothError; accept: () => Promise<void>; decline: () => Promise<void>; undecline: (deviceId: string) => Promise<void>; later: () => void; }
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `UseNearbyDeviceOfferOptions` | — |

**Returns:** `{ device?: RuntimeDevice; status: NearbyDeviceOfferStatus; error?: BluetoothError; accept: () => Promise<void>; decline: () => Promise<void>; undecline: (deviceId: string) => Promise<void>; later: () => void; }`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/use-nearby-device-offer.ts#L61).