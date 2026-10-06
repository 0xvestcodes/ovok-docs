---
title: "SlimNotification"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimNotification

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimNotification } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimNotification = {
    commId: string;
    status: string;
    authoredOn: string;
    type: string;
    noteCount: number | null;
    [key: string]: unknown;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `commId` | `string` | — |
| `status` | `string` | — |
| `authoredOn` | `string` | — |
| `type` | `string` | — |
| `noteCount` | `number \| null` | — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L192).