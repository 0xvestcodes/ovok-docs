---
title: "parseOvokError"
description: "Normalizes Ovok's Nest and FHIR error envelopes without exposing transport details."
---

# parseOvokError

Normalizes Ovok's Nest and FHIR error envelopes without exposing transport details.

**Kind:** Function  
**Package:** `@ovok/core`

### Import

```ts
import { parseOvokError } from '@ovok/core';
```

### TypeScript signatures

```ts
(error: unknown): ParsedOvokError
```

| Parameter | Type | Details |
| --- | --- | --- |
| `error` | `unknown` | — |

**Returns:** `ParsedOvokError`.

### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/errors/ovok-error.ts#L168).