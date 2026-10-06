---
title: "requestPushNotificationPermission"
description: "Requests notification permission. Call this while the app is in the foreground."
---

# requestPushNotificationPermission

Requests notification permission. Call this while the app is in the foreground.

**Kind:** Function  
**Package:** `@ovok/native`

### Import

```ts
import { requestPushNotificationPermission } from '@ovok/native/background-sync';
```

### TypeScript signatures

```ts
(): Promise<PushNotificationPermissionStatus>
```

This symbol has no call parameters.

### Learn the workflow

Continue with [Background Sync](../../../../background-sync.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/background-sync/notifications.ts#L49).