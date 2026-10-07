---
title: "isTrasenseS9Advertisement"
description: "The SH09 reuses company ID 0x0A0A and advertises only as \"S9\". Require both\nfields and the exact manufacturer payload length; the name alone is ambiguous.\nreact-native-bl"
---

# isTrasenseS9Advertisement

The SH09 reuses company ID 0x0A0A and advertises only as "S9". Require both
fields and the exact manufacturer payload length; the name alone is ambiguous.
react-native-ble-plx exposes the manufacturer-specific bytes as base64, including
the two company-ID bytes at the start of the AD structure.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { isTrasenseS9Advertisement } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(advertisedName: string, manufacturerData?: string): boolean
```

| Parameter | Type | Details |
| --- | --- | --- |
| `advertisedName` | `string` | — |
| `manufacturerData` | `string` | — |

**Returns:** `boolean`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/trasense/s9-advertisement.ts#L14).