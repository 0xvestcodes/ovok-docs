---
title: "OvokErrorDetails"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# OvokErrorDetails

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokErrorDetails } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokErrorDetails = ParsedOvokError & {
    status: number | undefined;
    code: string | undefined;
    missing: string[];
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `message` | `string` | — |
| `fieldErrors` | `ValidationError[]` | — |
| `status` | `number \| undefined` | — |
| `code` | `string \| undefined` | — |
| `missing` | `string[]` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.
