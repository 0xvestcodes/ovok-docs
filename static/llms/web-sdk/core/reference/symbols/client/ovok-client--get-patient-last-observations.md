---
title: "OvokClient.getPatientLastObservations"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokClient.getPatientLastObservations

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
getPatientLastObservations(patientId: string, params: { code: string; max?: number; }): Promise<OvokPatientObservations>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `patientId` | `string` | — |
| `params` | `{ code: string; max?: number; }` | — |

**Returns:** `Promise<OvokPatientObservations>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/platform/methods.ts#L233).