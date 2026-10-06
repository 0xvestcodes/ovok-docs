---
title: "SlimPatientListQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimPatientListQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimPatientListQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimPatientListQuery = {
    page?: number;
    count?: number;
    sortBy?: string;
    orderBy?: "ASC" | "DESC";
    search?: string;
    residentState?: SlimResidentState | "all";
    includeDischargedRecent?: boolean;
    organizationId?: string;
    hasDevice?: boolean;
    medicalSettings?: string;
    bedActivitySettings?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `page` | `number` | Optional. — |
| `count` | `number` | Optional. — |
| `sortBy` | `string` | Optional. — |
| `orderBy` | `"ASC" \| "DESC"` | Optional. — |
| `search` | `string` | Optional. — |
| `residentState` | `SlimResidentState \| "all"` | Optional. — |
| `includeDischargedRecent` | `boolean` | Optional. — |
| `organizationId` | `string` | Optional. — |
| `hasDevice` | `boolean` | Optional. — |
| `medicalSettings` | `string` | Optional. — |
| `bedActivitySettings` | `string` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L54).