---
title: "useSlimMedicalNotifications"
description: "Fetches every cursor page; a short page is not treated as the end of the feed."
---

# useSlimMedicalNotifications

Fetches every cursor page; a short page is not treated as the end of the feed.

**Kind:** React hook  
**Package:** `@ovok/core`

### Import

```ts
import { useSlimMedicalNotifications } from '@ovok/core';
```

### TypeScript signatures

```ts
(params?: Omit<SlimMedicalNotificationsQuery, "cursor">): OvokRequestState<SlimMedicalNotificationsPage>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `Omit<SlimMedicalNotificationsQuery, "cursor">` | — |

**Returns:** `OvokRequestState<SlimMedicalNotificationsPage>`.

### Learn the workflow

Continue with [React](../../../react.mdx) for the workflow context and examples.
