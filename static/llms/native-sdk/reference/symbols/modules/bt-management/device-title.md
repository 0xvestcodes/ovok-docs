---
title: "deviceTitle"
description: "Returns the most useful human-readable name for a connected device.\nKnown integrated and catalog devices keep their product name even when the\nperipheral reports a radio-"
---

# deviceTitle

Returns the most useful human-readable name for a connected device.
Known integrated and catalog devices keep their product name even when the
peripheral reports a radio-module manufacturer and model. Unknown devices
fall back to their reported identity and then their advertised name.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { deviceTitle } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(deviceData: DeviceData): string
```

| Parameter | Type | Details |
| --- | --- | --- |
| `deviceData` | `DeviceData` | — |

**Returns:** `string`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/utils/device-title.ts#L10).