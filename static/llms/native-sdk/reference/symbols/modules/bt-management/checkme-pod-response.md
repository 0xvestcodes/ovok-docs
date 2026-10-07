---
title: "CheckmePodResponse"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CheckmePodResponse

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { CheckmePodResponse } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface CheckmePodResponse {
    state: boolean;
    sequence: number;
    content: string[];
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `state` | `boolean` | — |
| `sequence` | `number` | — |
| `content` | `string[]` | — |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/checkme/checkme-pod.protocol.ts#L67).