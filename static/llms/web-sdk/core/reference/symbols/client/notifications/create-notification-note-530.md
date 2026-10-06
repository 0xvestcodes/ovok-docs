---
title: "CreateNotificationNote"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# CreateNotificationNote

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { CreateNotificationNote } from '@ovok/core';
```

### TypeScript shape

```ts
type CreateNotificationNote = {
    kind: NotificationTargetKind;
    id: string;
    text: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `kind` | `NotificationTargetKind` | — |
| `id` | `string` | — |
| `text` | `string` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/notifications/types.ts#L20).