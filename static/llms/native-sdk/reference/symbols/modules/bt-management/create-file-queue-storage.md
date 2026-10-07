---
title: "createFileQueueStorage"
description: "Stores each queue key in its own document file, so ECGs are not limited by KV entry sizes."
---

# createFileQueueStorage

Stores each queue key in its own document file, so ECGs are not limited by KV entry sizes.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { createFileQueueStorage } from '@ovok/native/bt-management';
```

### TypeScript signatures

```ts
(prefix?: string): BackgroundSyncStorage
```

| Parameter | Type | Details |
| --- | --- | --- |
| `prefix` | `string` | — |

**Returns:** `BackgroundSyncStorage`.

### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/background-sync/file-queue-storage.ts#L26).