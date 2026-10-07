---
title: "OvokClient.flushOfflineMeasurementQueue"
description: "Flushes measurements queued while offline. Call this on connectivity/app-resume events."
---

# OvokClient.flushOfflineMeasurementQueue

Flushes measurements queued while offline. Call this on connectivity/app-resume events.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
flushOfflineMeasurementQueue(options?: OfflineMeasurementFlushOptions): Promise<OfflineMeasurementFlushResult>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `options` | `OfflineMeasurementFlushOptions` | — |

**Returns:** `Promise<OfflineMeasurementFlushResult>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.
