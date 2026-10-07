---
title: "A606CommandSequencer"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# A606CommandSequencer

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { A606CommandSequencer } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(clockSync?: ClockSyncOptions | undefined): A606CommandSequencer
```

| Parameter | Type | Details |
| --- | --- | --- |
| `clockSync` | `ClockSyncOptions` | — |

**Returns:** `A606CommandSequencer`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `initialCommands` | `(): readonly DeviceCommand[]` | Sent once every characteristic is subscribed. Empty starts a device that only listens. |
| `isHistoryTransfer` | `(): boolean` | True when accepted results are records downloaded from device history. |
| `nextCommand` | `(frame: readonly string[]): readonly DeviceCommand[] \| undefined` | Answers one complete frame. Returning `undefined` sends nothing, which is how a sequencer waits: an unidentified device is left alone rather than addressed with an opcode that may mean something else on the hardware actually present. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/a606/a606.command-sequencer.ts#L66).