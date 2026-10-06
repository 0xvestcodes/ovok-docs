---
title: "OvokPage"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokPage

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokPage } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokPage<T> = {
    total: number;
    page: number;
    count: number;
    resources: T[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `total` | `number` | — |
| `page` | `number` | — |
| `count` | `number` | — |
| `resources` | `T[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/platform/types.ts#L3).