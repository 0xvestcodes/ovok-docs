---
title: "PushNotificationContent"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PushNotificationContent

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { PushNotificationContent } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
interface PushNotificationContent {
    title: string;
    body?: string;
    data?: Record<string, string | number | boolean | null>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `title` | `string` | — |
| `body` | `string` | Optional. — |
| `data` | `Record<string, string \| number \| boolean \| null>` | Optional. — |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/notifications.ts#L8).