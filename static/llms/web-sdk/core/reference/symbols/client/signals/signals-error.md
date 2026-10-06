---
title: "SignalsError"
description: "A typed error returned by an Ovok Signals API route."
---

# SignalsError

A typed error returned by an Ovok Signals API route.

**Kind:** Class  
**Package:** `@ovok/core`

### Import

```ts
import { SignalsError } from '@ovok/core';
```

### TypeScript signatures

```ts
(code: SignalsErrorCode, status: number, message: string, options?: SignalsErrorOptions): SignalsError
```

| Parameter | Type | Details |
| --- | --- | --- |
| `code` | `SignalsErrorCode` | — |
| `status` | `number` | — |
| `message` | `string` | — |
| `options` | `SignalsErrorOptions` | — |

**Returns:** `SignalsError`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `code` | `SignalsErrorCode` | — |
| `status` | `number` | — |
| `fieldErrors` | `SignalsFieldError[]` | — |
| `cause` | `unknown` | — |
### Learn the workflow

Continue with [Signals](../../../../signals.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/errors.ts#L32).