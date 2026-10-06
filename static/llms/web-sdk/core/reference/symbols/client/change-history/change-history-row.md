---
title: "ChangeHistoryRow"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ChangeHistoryRow

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { ChangeHistoryRow } from '@ovok/core';
```

### TypeScript shape

```ts
type ChangeHistoryRow = {
    id: string;
    type: string;
    user: Record<string, unknown> | null;
    residentId: string | null;
    deviceId: string | null;
    locationId?: string | null;
    zoneId?: string | null;
    time: string;
    details: {
        key: ChangeHistoryKey | (string & {});
        values: Record<string, unknown>;
    };
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | — |
| `type` | `string` | — |
| `user` | `Record<string, unknown> \| null` | — |
| `residentId` | `string \| null` | — |
| `deviceId` | `string \| null` | — |
| `locationId` | `string \| null` | Optional. — |
| `zoneId` | `string \| null` | Optional. — |
| `time` | `string` | — |
| `details` | `{ key: ChangeHistoryKey \| (string & {}); values: Record<string, unknown>; }` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/change-history/types.ts#L19).