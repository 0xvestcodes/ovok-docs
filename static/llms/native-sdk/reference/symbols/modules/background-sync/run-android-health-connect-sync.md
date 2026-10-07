---
title: "runAndroidHealthConnectSync"
description: "Runs one Health Connect import without mounting React components.\n\nHeadless JS tasks have no React tree, so AndroidHealthSync cannot be rendered\nafter the OS recreates th"
---

# runAndroidHealthConnectSync

Runs one Health Connect import without mounting React components.

Headless JS tasks have no React tree, so AndroidHealthSync cannot be rendered
after the OS recreates the app process. The host app still restores its own
client and patient identity, then calls this function with the same mapping
it uses in the foreground.

**Kind:** Function<br />
**Package:** `@ovok/native`

### Import

```ts
import { runAndroidHealthConnectSync } from '@ovok/native/background-sync';
```

### TypeScript signatures

```ts
({ client, patientId, dataToSync, chunkSize, onError, onProgress, }: AndroidHealthConnectSyncRunOptions): Promise<void>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `__0` | `AndroidHealthConnectSyncRunOptions` | — |

**Returns:** `Promise<void>`.

### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/android-background-sync.ts#L146).