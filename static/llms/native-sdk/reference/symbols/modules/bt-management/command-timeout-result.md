---
title: "CommandTimeoutResult"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CommandTimeoutResult

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { CommandTimeoutResult } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface CommandTimeoutResult {
    commands?: readonly DeviceCommand[];
    terminal?: boolean;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `commands` | `readonly DeviceCommand[]` | Optional. — |
| `terminal` | `boolean` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/command-sequencer.ts#L4).