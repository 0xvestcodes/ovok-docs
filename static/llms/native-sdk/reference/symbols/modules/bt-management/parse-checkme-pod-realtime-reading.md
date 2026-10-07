---
title: "parseCheckmePodRealtimeReading"
description: "Decodes the 20-byte RtParam prefix used by the vendor's realtime response."
---

# parseCheckmePodRealtimeReading

Decodes the 20-byte RtParam prefix used by the vendor's realtime response.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { parseCheckmePodRealtimeReading } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(content: readonly string[]): CheckmePodRealtimeReading | undefined
```

| Parameter | Type | Details |
| --- | --- | --- |
| `content` | `readonly string[]` | — |

**Returns:** `CheckmePodRealtimeReading | undefined`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.protocol.ts#L106).