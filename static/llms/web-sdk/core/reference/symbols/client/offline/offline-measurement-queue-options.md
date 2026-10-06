---
title: "OfflineMeasurementQueueOptions"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OfflineMeasurementQueueOptions

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { OfflineMeasurementQueueOptions } from '@ovok/core';
```

### TypeScript shape

```ts
type OfflineMeasurementQueueOptions = {
    enabled?: boolean;
    storageKey?: string;
    maxRetries?: number;
    retryBackoffMs?: number;
    maxRetryBackoffMs?: number;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `enabled` | `boolean` | Optional. — |
| `storageKey` | `string` | Optional. — |
| `maxRetries` | `number` | Optional. — |
| `retryBackoffMs` | `number` | Optional. — |
| `maxRetryBackoffMs` | `number` | Optional. — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/offline/offline-measurement-queue.ts#L13).