---
title: "GenialT31CommandSequencer.nextCommand"
description: "Answers one complete frame.\n\nReturning `undefined` sends nothing, which is how a sequencer waits: an unidentified\ndevice is left alone rather than addressed with an opcod"
---

# GenialT31CommandSequencer.nextCommand

Answers one complete frame.

Returning `undefined` sends nothing, which is how a sequencer waits: an unidentified
device is left alone rather than addressed with an opcode that may mean something else
on the hardware actually present.

**Kind:** Class method<br />
**Package:** `@ovok/native`

### Import

```ts
import { GenialT31CommandSequencer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
nextCommand(frame: readonly string[]): readonly DeviceCommand[] | undefined
```

| Parameter | Type | Details |
| --- | --- | --- |
| `frame` | `readonly string[]` | — |

**Returns:** `readonly DeviceCommand[] | undefined`.

### Class

This method is available on `GenialT31CommandSequencer`.
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/genial-t31/genial-t31.command-sequencer.ts#L52).