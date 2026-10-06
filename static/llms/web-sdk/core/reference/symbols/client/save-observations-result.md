---
title: "SaveObservationsResult"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SaveObservationsResult

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SaveObservationsResult } from '@ovok/core';
```

### TypeScript shape

```ts
type SaveObservationsResult = {
    status: "saved";
    response: Bundle;
} | {
    status: "queued";
    queueId: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `status` | `"saved"` | — |
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/ovok-client.ts#L53).