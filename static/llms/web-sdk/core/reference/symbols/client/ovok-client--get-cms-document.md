---
title: "OvokClient.getCmsDocument"
description: "A published document of a CMS collection by slug, the shared tenant's when\nthe tenant has none of its own. Signed out, it is read only with\n`allowSignedOut` and a `tenant"
---

# OvokClient.getCmsDocument

A published document of a CMS collection by slug, the shared tenant's when
the tenant has none of its own. Signed out, it is read only with
`allowSignedOut` and a `tenantCode`; otherwise it rejects with
`SignInRequiredError`.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
getCmsDocument(this: OvokClient, collection: string, slug: string, options?: OvokCmsOptions): Promise<T>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `collection` | `string` | — |
| `slug` | `string` | — |
| `options` | `OvokCmsOptions` | — |

**Returns:** `Promise<T>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/methods.ts#L49).