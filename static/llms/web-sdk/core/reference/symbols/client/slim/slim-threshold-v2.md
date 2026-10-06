---
title: "SlimThresholdV2"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimThresholdV2

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimThresholdV2 } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimThresholdV2 = {
    id?: string;
    projectId?: string;
    status?: "active" | "retired";
    date?: string;
    settings: Record<string, SlimThresholdV2Setting>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Optional. — |
| `projectId` | `string` | Optional. — |
| `status` | `"active" \| "retired"` | Optional. — |
| `date` | `string` | Optional. — |
| `settings` | `Record<string, SlimThresholdV2Setting>` | — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L261).