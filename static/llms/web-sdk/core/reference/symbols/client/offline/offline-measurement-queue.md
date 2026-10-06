---
title: "OfflineMeasurementQueue"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OfflineMeasurementQueue

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class  
**Package:** `@ovok/core`

### Import

```ts
import { OfflineMeasurementQueue } from '@ovok/core';
```

### TypeScript signatures

```ts
(storage: IClientStorage, transport: MeasurementTransport, options?: OfflineMeasurementQueueOptions): OfflineMeasurementQueue
```

| Parameter | Type | Details |
| --- | --- | --- |
| `storage` | `IClientStorage` | — |
| `transport` | `MeasurementTransport` | — |
| `options` | `OfflineMeasurementQueueOptions` | — |

**Returns:** `OfflineMeasurementQueue`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `enqueueAndFlush` | `(observations: Observation[]): Promise<{ id: string; flush: OfflineMeasurementFlushResult; }>` | — |
| `flush` | `(options?: OfflineMeasurementFlushOptions): Promise<OfflineMeasurementFlushResult>` | — |
### Learn the workflow

Continue with [Client Configuration](../../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/offline/offline-measurement-queue.ts#L130).