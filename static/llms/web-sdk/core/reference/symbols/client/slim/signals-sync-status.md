---
title: "SignalsSyncStatus"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SignalsSyncStatus

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsSyncStatus } from '@ovok/core';
```

### TypeScript shape

```ts
type SignalsSyncStatus = {
    status: "ok";
} | {
    status: "pending";
    reason: string;
} | {
    status: "unverified";
    reason: string;
} | null;
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L255).