---
title: "SlimMedicalNotificationsPage"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimMedicalNotificationsPage

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimMedicalNotificationsPage } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimMedicalNotificationsPage = {
    items: Array<SlimNotification & {
        noteCount: number | null;
    }>;
    nextCursor: string | null;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `items` | `Array<SlimNotification & { noteCount: number \| null; }>` | — |
| `nextCursor` | `string \| null` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/notifications/types.ts#L86).