---
title: "ChangeHistoryQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ChangeHistoryQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { ChangeHistoryQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type ChangeHistoryQuery = {
    page?: number;
    count?: number;
    types?: readonly string[];
    scope?: string;
    userId?: string;
    residentId?: string;
    deviceId?: string;
    locationId?: string;
    zoneId?: string;
    startDate?: string;
    endDate?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `page` | `number` | Optional. — |
| `count` | `number` | Optional. — |
| `types` | `readonly string[]` | Optional. — |
| `scope` | `string` | Optional. — |
| `userId` | `string` | Optional. — |
| `residentId` | `string` | Optional. — |
| `deviceId` | `string` | Optional. — |
| `locationId` | `string` | Optional. — |
| `zoneId` | `string` | Optional. — |
| `startDate` | `string` | Optional. — |
| `endDate` | `string` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/change-history/types.ts#L34).