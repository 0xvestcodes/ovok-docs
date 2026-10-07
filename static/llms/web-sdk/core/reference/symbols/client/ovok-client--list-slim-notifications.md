---
title: "OvokClient.listSlimNotifications"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract."
---

# OvokClient.listSlimNotifications

No behavioral description is attached to this declaration. The public signature, parameter and return types below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
listSlimNotifications(params?: SlimNotificationsQuery): Promise<SlimNotificationsResponse>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `params` | `SlimNotificationsQuery` | — |

**Returns:** `Promise<SlimNotificationsResponse>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Additional notes

**Deprecated:** Use listSlimOutOfBedNotifications, listSlimAlarms, or listSlimMedicalNotifications.