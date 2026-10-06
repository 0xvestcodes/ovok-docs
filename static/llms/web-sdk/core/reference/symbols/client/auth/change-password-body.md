---
title: "ChangePasswordBody"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ChangePasswordBody

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/core`

### Import

```ts
import { ChangePasswordBody } from '@ovok/core';
```

### TypeScript shape

```ts
interface ChangePasswordBody {
    oldPassword: string;
    newPassword: string;
    confirmPassword?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `oldPassword` | `string` | — |
| `newPassword` | `string` | — |
| `confirmPassword` | `string` | Optional. Optional client-side confirmation; Ovok Core does not receive this field. |
### Learn the workflow

Continue with [Authentication](../../../../authentication.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/auth/types/ChangePasswordBody.ts#L1).