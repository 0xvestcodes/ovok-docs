---
title: "SlimObservationIds"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimObservationIds

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimObservationIds } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimObservationIds = {
    heartRate: string | null;
    respiratoryRate: string | null;
    sleepStatus: string | null;
    presenceStatus: string | null;
    batch?: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `heartRate` | `string \| null` | — |
| `respiratoryRate` | `string \| null` | — |
| `sleepStatus` | `string \| null` | — |
| `presenceStatus` | `string \| null` | — |
| `batch` | `string \| null` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L184).