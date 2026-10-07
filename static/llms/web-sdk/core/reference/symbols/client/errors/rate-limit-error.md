---
title: "RateLimitError"
description: "A typed error returned when the server asks the client to slow down."
---

# RateLimitError

A typed error returned when the server asks the client to slow down.

**Kind:** Class  
**Package:** `@ovok/core`

### Import

```ts
import { RateLimitError } from '@ovok/core';
```

### TypeScript signatures

```ts
(retryAfterMs?: number, options?: { cause?: unknown; }): RateLimitError
```

| Parameter | Type | Details |
| --- | --- | --- |
| `retryAfterMs` | `number` | — |
| `options` | `{ cause?: unknown; }` | — |

**Returns:** `RateLimitError`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `code` | `"rate_limit"` | — |
| `retryAfterMs` | `number \| undefined` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
