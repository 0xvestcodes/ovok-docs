---
title: "OvokClient.getPublicDocumentDownloadUrl"
description: "Returns a public document endpoint for use in an image, download, or media element."
---

# OvokClient.getPublicDocumentDownloadUrl

Returns a public document endpoint for use in an image, download, or media element.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
getPublicDocumentDownloadUrl(token: string, params?: { width?: string | number; height?: string | number; fit?: string; }): Promise<string>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `token` | `string` | — |
| `params` | `{ width?: string \| number; height?: string \| number; fit?: string; }` | — |

**Returns:** `Promise<string>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/methods.ts#L89).