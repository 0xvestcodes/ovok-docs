---
title: "SignalsThresholds"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SignalsThresholds

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsThresholds } from '@ovok/core';
```

### TypeScript shape

```ts
type SignalsThresholds = {
    patientId: string;
    thresholds: SignalsThreshold[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `patientId` | `string` | — |
| `thresholds` | `SignalsThreshold[]` | — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/types.ts#L19).