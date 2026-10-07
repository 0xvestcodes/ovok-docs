---
title: "buildA606UploadCommand"
description: "Requests the next stored record after the current one was accepted."
---

# buildA606UploadCommand

Requests the next stored record after the current one was accepted.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { buildA606UploadCommand } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(ack?: boolean): string[]
```

| Parameter | Type | Details |
| --- | --- | --- |
| `ack` | `boolean` | — |

**Returns:** `string[]`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/a606/a606.command-sequencer.ts#L63).