---
title: "mapOvokApiError"
description: "Types the status-bearing write failures without changing auth or rate-limit handling."
---

# mapOvokApiError

Types the status-bearing write failures without changing auth or rate-limit handling.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { mapOvokApiError } from '@ovok/core';
```

### TypeScript signatures

```ts
(error: unknown, options?: { includeAccessErrors?: boolean; }): unknown
```

| Parameter | Type | Details |
| --- | --- | --- |
| `error` | `unknown` | — |
| `options` | `{ includeAccessErrors?: boolean; }` | — |

**Returns:** `unknown`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
