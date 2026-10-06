---
title: "SlimZoneDetail"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimZoneDetail

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimZoneDetail } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimZoneDetail = {
    id: string;
    name: string;
    locations: Array<{
        id: string;
        name: string;
        floor?: string;
        room?: string;
        bed?: string;
        devices: Array<{
            id: string;
            name?: string;
        }>;
        residents: Array<{
            id: string;
            name?: string;
        }>;
    }>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | — |
| `name` | `string` | — |
| `locations` | `Array<{ id: string; name: string; floor?: string; room?: string; bed?: string; devices: Array<{ id: string; name?: string; }>; residents: Array<{ id: string; name?: string; }>; }>` | — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L359).