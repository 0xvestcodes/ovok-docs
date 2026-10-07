---
title: "useRuntimeEvent"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# useRuntimeEvent

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** React hook<br />
**Package:** `@ovok/native`

### Import

```ts
import { useRuntimeEvent } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
<K extends RuntimeEvent>(event: K, callback: (value: RuntimeEventMap[K]) => void): void
```

| Parameter | Type | Details |
| --- | --- | --- |
| `event` | `K` | — |
| `callback` | `(value: RuntimeEventMap[K]) => void` | — |

**Returns:** `void`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/hooks/runtime-context.tsx#L447).