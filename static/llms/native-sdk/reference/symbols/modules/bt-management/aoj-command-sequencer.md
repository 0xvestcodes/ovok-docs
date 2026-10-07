---
title: "AojCommandSequencer"
description: "Walks AOJ's clock, metadata, history and optional clear exchange."
---

# AojCommandSequencer

Walks AOJ's clock, metadata, history and optional clear exchange.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { AojCommandSequencer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(params: AojCommandSequencerParams): AojCommandSequencer
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `AojCommandSequencerParams` | — |

**Returns:** `AojCommandSequencer`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `initialCommands` | `(): readonly DeviceCommand[]` | Sent once every characteristic is subscribed. Empty starts a device that only listens. |
| `isHistoryTransfer` | `(): boolean` | True when accepted results are records downloaded from device history. |
| `commandProgress` | `(frame: readonly string[]): "ignored" \| "partial" \| "complete"` | Describes whether a frame is ignored, partial, or completes the outstanding command. |
| `nextCommand` | `(frame: readonly string[]): readonly DeviceCommand[] \| undefined` | Answers one complete frame. Returning `undefined` sends nothing, which is how a sequencer waits: an unidentified device is left alone rather than addressed with an opcode that may mean something else on the hardware actually present. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/aoj/aoj.command-sequencer.ts#L43).