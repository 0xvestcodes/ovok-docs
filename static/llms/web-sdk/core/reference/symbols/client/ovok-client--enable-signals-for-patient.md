---
title: "OvokClient.enableSignalsForPatient"
description: "Enables Signals for an existing patient. The operation is idempotent; retry after 409 or 503.\nObservations saved through Ovok are forwarded by the backend, so callers sho"
---

# OvokClient.enableSignalsForPatient

Enables Signals for an existing patient. The operation is idempotent; retry after 409 or 503.
Observations saved through Ovok are forwarded by the backend, so callers should not submit
the same readings to Signals separately.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
enableSignalsForPatient(patientId: string): Promise<EnableSignalsResponse>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `patientId` | `string` | — |

**Returns:** `Promise<EnableSignalsResponse>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/signals/methods.ts#L28).