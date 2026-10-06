---
title: "OvokClient.listSlimZones"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokClient.listSlimZones

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
listSlimZones(params?: { page?: number; count?: number; sortBy?: string; orderBy?: "ASC" | "DESC"; search?: string; }): Promise<SlimPage<SlimZone>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `{ page?: number; count?: number; sortBy?: string; orderBy?: "ASC" \| "DESC"; search?: string; }` | — |

**Returns:** `Promise<SlimPage<SlimZone>>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/methods.ts#L515).