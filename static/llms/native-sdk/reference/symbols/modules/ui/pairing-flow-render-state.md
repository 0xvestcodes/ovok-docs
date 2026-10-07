---
title: "PairingFlowRenderState"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PairingFlowRenderState

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { PairingFlowRenderState } from '@ovok/native/ui';
```

### TypeScript shape

```ts
type PairingFlowRenderState = {
    devices: readonly RuntimeDevice[];
    paired: readonly string[];
    selected?: RuntimeDevice;
    status: PairingFlowStatus;
    error?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `devices` | `readonly RuntimeDevice[]` | — |
| `paired` | `readonly string[]` | — |
| `selected` | `RuntimeDevice` | Optional. — |
| `status` | `PairingFlowStatus` | — |
| `error` | `string` | Optional. — |
### Learn the workflow

Continue with [Ui And Data](../../../../guide/ui-modules.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/ui/components/pairing-flow.tsx#L30).