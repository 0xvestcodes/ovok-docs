---
title: "RegisterBody"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# RegisterBody

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/core`

### Import

```ts
import { RegisterBody } from '@ovok/core';
```

### TypeScript shape

```ts
interface RegisterBody {
    email: string;
    password: string;
    passwordConfirm: string;
    name: string;
    surname: string;
    tenantCode: string;
    continueAsPatientToken?: string;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `email` | `string` | — |
| `password` | `string` | — |
| `passwordConfirm` | `string` | — |
| `name` | `string` | — |
| `surname` | `string` | — |
| `tenantCode` | `string` | — |
| `continueAsPatientToken` | `string` | Optional. — |
### Learn the workflow

Continue with [Authentication](../../../../authentication.mdx) for the workflow context and examples.
