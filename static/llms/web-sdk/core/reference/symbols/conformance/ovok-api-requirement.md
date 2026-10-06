---
title: "OvokApiRequirement"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokApiRequirement

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokApiRequirement } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokApiRequirement = {
    method: OvokHttpMethod;
    path: string;
    group: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `method` | `OvokHttpMethod` | — |
| `path` | `string` | — |
| `group` | `string` | — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/conformance/api-requirements.ts#L3).