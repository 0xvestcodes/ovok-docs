---
title: "getLegalPage"
description: "A legal page (\"terms-and-conditions\", \"data-privacy\", …). Readable before sign-in with a tenant code."
---

# getLegalPage

A legal page ("terms-and-conditions", "data-privacy", …). Readable before sign-in with a tenant code.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { getLegalPage } from '@ovok/core';
```

### TypeScript signatures

```ts
(slug: string, options?: OvokCmsOptions): Promise<OvokCmsDocument>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `slug` | `string` | — |
| `options` | `OvokCmsOptions` | — |

**Returns:** `Promise<OvokCmsDocument>`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
