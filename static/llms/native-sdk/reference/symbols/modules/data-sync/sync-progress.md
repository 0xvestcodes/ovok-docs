---
title: "SyncProgress"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SyncProgress

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { SyncProgress } from '@ovok/native/data-sync';
```

### TypeScript shape

```ts
type SyncProgress = {
    measurementTypeKey: HealthSyncKey;
    status: "started" | "completed" | "failed" | "idle" | "syncing" | "paused";
    reason?: SyncPauseReason;
    progress?: {
        done: number;
        total: number;
        created?: number;
    };
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `HealthSyncKey` | — |
| `status` | `"started" \| "completed" \| "failed" \| "idle" \| "syncing" \| "paused"` | — |
| `reason` | `SyncPauseReason` | Optional. — |
| `progress` | `{ done: number; total: number; created?: number; }` | Optional. — |
### Learn the workflow

Continue with [Health Data](../../../../guide/health-data.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/data-sync/types/sync-progress.ts#L5).