---
title: "OvokLocalization"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokLocalization

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokLocalization } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokLocalization = {
    id?: string;
    key: string;
    language: string;
    value: string;
    author: {
        reference: string;
        display?: string;
    };
    date?: string;
    projectId?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Optional. — |
| `key` | `string` | — |
| `language` | `string` | — |
| `value` | `string` | — |
| `author` | `{ reference: string; display?: string; }` | — |
| `date` | `string` | Optional. — |
| `projectId` | `string` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/platform/types.ts#L143).