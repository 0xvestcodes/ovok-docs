---
title: "CheckmePodSequencer"
description: "Drives the info -> clock sync -> realtime exchange used by Checkme Pod."
---

# CheckmePodSequencer

Drives the info -> clock sync -> realtime exchange used by Checkme Pod.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodSequencer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(params: CheckmePodSequencerParams): CheckmePodSequencer
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `CheckmePodSequencerParams` | — |

**Returns:** `CheckmePodSequencer`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `initialCommands` | `(): readonly DeviceCommand[]` | Sent once every characteristic is subscribed. Empty starts a device that only listens. |
| `nextCommand` | `(frame: readonly string[]): readonly DeviceCommand[] \| undefined` | Answers one complete frame. Returning `undefined` sends nothing, which is how a sequencer waits: an unidentified device is left alone rather than addressed with an opcode that may mean something else on the hardware actually present. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.sequencer.ts#L41).