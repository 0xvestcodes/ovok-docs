---
title: "SetSignalsThresholdBody"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SetSignalsThresholdBody

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SetSignalsThresholdBody } from '@ovok/core';
```

### TypeScript shape

```ts
type SetSignalsThresholdBody = {
    low: number | null;
    high: number | null;
    reason?: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `low` | `number \| null` | — |
| `high` | `number \| null` | — |
| `reason` | `string \| null` | Optional. — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/types.ts#L24).