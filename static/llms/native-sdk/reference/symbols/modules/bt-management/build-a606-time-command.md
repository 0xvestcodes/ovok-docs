---
title: "buildA606TimeCommand"
description: "Writes the local clock in the six-byte YY MM DD hh mm ss payload."
---

# buildA606TimeCommand

Writes the local clock in the six-byte YY MM DD hh mm ss payload.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { buildA606TimeCommand } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(now: Date): string[]
```

| Parameter | Type | Details |
| --- | --- | --- |
| `now` | `Date` | — |

**Returns:** `string[]`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/a606/a606.command-sequencer.ts#L44).