---
title: "OvokClient.getDocumentDownloadUrl"
description: "Returns the authenticated document endpoint; navigating/fetching it follows the backend redirect."
---

# OvokClient.getDocumentDownloadUrl

Returns the authenticated document endpoint; navigating/fetching it follows the backend redirect.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
getDocumentDownloadUrl(documentId: string, params?: { width?: string | number; height?: string | number; fit?: string; }): Promise<string>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `documentId` | `string` | — |
| `params` | `{ width?: string \| number; height?: string \| number; fit?: string; }` | — |

**Returns:** `Promise<string>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/methods.ts#L80).