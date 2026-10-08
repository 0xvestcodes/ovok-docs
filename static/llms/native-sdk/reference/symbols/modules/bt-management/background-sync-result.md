---
title: "BackgroundSyncResult"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# BackgroundSyncResult

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { BackgroundSyncResult } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface BackgroundSyncResult<T extends DeviceKey = DeviceKey> extends ResultCallback<T> {
    id: string;
    ownerKey: string;
    queueId?: string;
    queuedAt: string;
    attempt: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Stable reading identity for idempotent delivery by the application backend. |
| `ownerKey` | `string` | Stable owner that queued this reading; use it instead of the active account when routing. |
| `queueId` | `string` | Optional. Queue entry identity; unlike `id`, this changes when a reading is enqueued again. |
| `queuedAt` | `string` | — |
| `attempt` | `number` | — |
| `deviceData` | `DeviceData` | — |
| `data` | `ResultCallbackData<T>` | — |
### Learn the workflow

Continue with [Bluetooth](/native-sdk/guide/bluetooth) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/types/background-sync.ts#L12).