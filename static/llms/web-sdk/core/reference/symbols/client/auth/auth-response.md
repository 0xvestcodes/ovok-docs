---
title: "AuthResponse"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# AuthResponse

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { AuthResponse } from '@ovok/core';
```

### TypeScript shape

```ts
type AuthResponse = {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    profile: {
        reference: string;
        display: string;
    };
    project: {
        reference: string;
        display: string;
    };
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `accessToken` | `string` | — |
| `refreshToken` | `string` | — |
| `expiresIn` | `number` | — |
| `profile` | `{ reference: string; display: string; }` | — |
| `project` | `{ reference: string; display: string; }` | — |
### Learn the workflow

Continue with [Authentication](../../../../authentication.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/auth/types/AuthResponse.ts#L1).