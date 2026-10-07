---
title: "LepuFileTransfer.initialCommands"
description: "Sent once every characteristic is subscribed. Empty starts a device that only listens."
---

# LepuFileTransfer.initialCommands

Sent once every characteristic is subscribed. Empty starts a device that only listens.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { LepuFileTransfer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
initialCommands(delayBeforeWriteMs?: number): readonly DeviceCommand[]
```

| Parameter | Type | Details |
| --- | --- | --- |
| `delayBeforeWriteMs` | `number` | — |

**Returns:** `readonly DeviceCommand[]`.

### Class

This method is available on `LepuFileTransfer`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/lepu/lepu.file-transfer.ts#L98).