---
title: "HealthSyncBatchError"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# HealthSyncBatchError

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Class<br />
**Package:** `@ovok/native`

### Import

```ts
import { HealthSyncBatchError } from '@ovok/native/data-sync';
```

### TypeScript signatures

```ts
(message: string, bundle?: Bundle | undefined, outcome?: OperationOutcome | undefined): HealthSyncBatchError
```

| Parameter | Type | Details |
| --- | --- | --- |
| `message` | `string` | — |
| `bundle` | `Bundle` | — |
| `outcome` | `OperationOutcome` | — |

**Returns:** `HealthSyncBatchError`.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `name` | `"HealthSyncBatchError"` | — |
| `bundle` | `Bundle` | Optional. — |
| `outcome` | `OperationOutcome` | Optional. — |
### Learn the workflow

Continue with [Health Data](../../../../guide/health-data.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/data-sync/types/health-sync-batch-error.ts#L3).