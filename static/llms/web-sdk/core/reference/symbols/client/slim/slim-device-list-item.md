---
title: "SlimDeviceListItem"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimDeviceListItem

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimDeviceListItem } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimDeviceListItem = {
    id: string;
    name: string;
    thingsboardId?: string;
    status: "active" | "inactive";
    organizationId: string | null;
    organizationName: string | null;
    locationId: string | null;
    locationName: string | null;
    patientId: string | null;
    patientName: string | null;
    lastActivityTime?: string | null;
    createdAt?: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | — |
| `name` | `string` | — |
| `thingsboardId` | `string` | Optional. — |
| `status` | `"active" \| "inactive"` | — |
| `organizationId` | `string \| null` | — |
| `organizationName` | `string \| null` | — |
| `locationId` | `string \| null` | — |
| `locationName` | `string \| null` | — |
| `patientId` | `string \| null` | — |
| `patientName` | `string \| null` | — |
| `lastActivityTime` | `string \| null` | Optional. — |
| `createdAt` | `string \| null` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L99).