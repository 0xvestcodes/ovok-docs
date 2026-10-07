---
title: "ValidationError"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# ValidationError

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { ValidationError } from '@ovok/core';
```

### TypeScript shape

```ts
type ValidationError = {
    code?: string;
    message: string;
    path: string[];
    validation?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `code` | `string` | Optional. — |
| `message` | `string` | — |
| `path` | `string[]` | — |
| `validation` | `string` | Optional. — |
