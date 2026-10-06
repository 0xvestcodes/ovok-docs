---
title: "SlimExportPdf"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimExportPdf

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimExportPdf } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimExportPdf = {
    documentReference: Record<string, unknown>;
    binary: Record<string, unknown>;
    downloadUrl: string;
    expiresAt?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `documentReference` | `Record<string, unknown>` | — |
| `binary` | `Record<string, unknown>` | — |
| `downloadUrl` | `string` | — |
| `expiresAt` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L373).