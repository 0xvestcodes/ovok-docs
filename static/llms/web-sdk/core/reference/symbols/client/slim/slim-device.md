---
title: "SlimDevice"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimDevice

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimDevice } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimDevice = {
    name: string;
    status?: "active" | "inactive" | "entered-in-error" | "unknown";
    statusReason: Array<{
        code: string;
        display: string | null;
    }>;
    thingsboardId?: string;
    organizationId?: string;
    organizationName: string | null;
    locationId?: string;
    locationName: string | null;
    patientId?: string;
    patientName: string | null;
    floor?: string;
    room?: string;
    bed?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `string` | — |
| `status` | `"active" \| "inactive" \| "entered-in-error" \| "unknown"` | Optional. — |
| `statusReason` | `Array<{ code: string; display: string \| null; }>` | — |
| `thingsboardId` | `string` | Optional. — |
| `organizationId` | `string` | Optional. — |
| `organizationName` | `string \| null` | — |
| `locationId` | `string` | Optional. — |
| `locationName` | `string \| null` | — |
| `patientId` | `string` | Optional. — |
| `patientName` | `string \| null` | — |
| `floor` | `string` | Optional. — |
| `room` | `string` | Optional. — |
| `bed` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L83).