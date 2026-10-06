---
title: "SlimTrends"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimTrends

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimTrends } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimTrends = {
    heartRate?: Record<string, SlimTrendPoint[]>;
    respiratoryRate?: Record<string, SlimTrendPoint[]>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `heartRate` | `Record<string, SlimTrendPoint[]>` | Optional. — |
| `respiratoryRate` | `Record<string, SlimTrendPoint[]>` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L295).