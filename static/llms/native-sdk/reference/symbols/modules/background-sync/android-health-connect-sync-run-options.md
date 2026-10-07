---
title: "AndroidHealthConnectSyncRunOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# AndroidHealthConnectSyncRunOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { AndroidHealthConnectSyncRunOptions } from '@ovok/native/background-sync';
```

### TypeScript shape

```ts
type AndroidHealthConnectSyncRunOptions = {
    client: OvokClient;
    patientId: string;
    dataToSync: AndroidHealthSyncProps["dataToSync"];
    chunkSize?: number;
    onError?: (error: Error) => void;
    onProgress?: (progress: Partial<Record<HealthSyncKey, SyncProgress>>) => void;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `client` | `OvokClient` | — |
| `patientId` | `string` | — |
| `dataToSync` | `AndroidHealthSyncProps["dataToSync"]` | — |
| `chunkSize` | `number` | Optional. — |
| `onError` | `(error: Error) => void` | Optional. — |
| `onProgress` | `(progress: Partial<Record<HealthSyncKey, SyncProgress>>) => void` | Optional. — |
### Learn the workflow

Continue with [Background Sync](../../../../guide/background-sync.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/background-sync/android-background-sync.ts#L44).