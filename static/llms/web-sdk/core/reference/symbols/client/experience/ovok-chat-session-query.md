---
title: "OvokChatSessionQuery"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokChatSessionQuery

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OvokChatSessionQuery } from '@ovok/core';
```

### TypeScript shape

```ts
type OvokChatSessionQuery = {
    _id?: string;
    _sort?: "-sent" | "sent";
    _count?: number;
    _offset?: number;
    messageCount?: number;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `_id` | `string` | Optional. — |
| `_sort` | `"-sent" \| "sent"` | Optional. — |
| `_count` | `number` | Optional. — |
| `_offset` | `number` | Optional. — |
| `messageCount` | `number` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/experience/types.ts#L210).