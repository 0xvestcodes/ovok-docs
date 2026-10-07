---
title: "checkmePodCommand"
description: "Builds the AA command envelope used by Checkme Pod and Checkme Pod-WPS."
---

# checkmePodCommand

Builds the AA command envelope used by Checkme Pod and Checkme Pod-WPS.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { checkmePodCommand } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(command: number, payload?: readonly string[], sequence?: number): string[]
```

| Parameter | Type | Details |
| --- | --- | --- |
| `command` | `number` | — |
| `payload` | `readonly string[]` | — |
| `sequence` | `number` | — |

**Returns:** `string[]`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.protocol.ts#L30).