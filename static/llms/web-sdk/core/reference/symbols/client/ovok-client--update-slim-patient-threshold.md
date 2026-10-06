---
title: "OvokClient.updateSlimPatientThreshold"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokClient.updateSlimPatientThreshold

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class method  
**Package:** `@ovok/core`

### Import

```ts
import { OvokClient } from '@ovok/core';
```

### TypeScript signatures

```ts
updateSlimPatientThreshold(patientId: string, body: { settings: SlimThresholdSettingsUpdateV1; }): Promise<Record<string, unknown>>
```

| Parameter | Type | Details |
| --- | --- | --- |
| `patientId` | `string` | — |
| `body` | `{ settings: SlimThresholdSettingsUpdateV1; }` | — |

**Returns:** `Promise<Record<string, unknown>>`.

### Class

This method is available on [`OvokClient`](./ovok-client.mdx).
### Learn the workflow

Continue with [Client Configuration](../../../client-configuration.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/methods.ts#L407).