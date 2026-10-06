---
title: "listCmsDocuments"
description: "A page of a CMS collection's published documents, merged with the shared\ntenant's. Signed out, as `getCmsDocument`."
---

# listCmsDocuments

A page of a CMS collection's published documents, merged with the shared
tenant's. Signed out, as `getCmsDocument`.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { listCmsDocuments } from '@ovok/core';
```

### TypeScript signatures

```ts
<T extends object = OvokCmsDocument>(this: OvokClient, collection: string, options?: OvokCmsListOptions): Promise<OvokCmsPage<T>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `collection` | `string` | — |
| `options` | `OvokCmsListOptions` | — |

**Returns:** `Promise<OvokCmsPage<T>>`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/cms/methods.ts#L67).