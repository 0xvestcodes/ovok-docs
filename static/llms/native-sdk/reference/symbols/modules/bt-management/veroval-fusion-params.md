---
title: "VerovalFusionParams"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# VerovalFusionParams

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface<br />
**Package:** `@ovok/native`

### Import

```ts
import { VerovalFusionParams } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface VerovalFusionParams {
    id?: string;
    nameMatch?: string | RegExp;
    stuckDataTimeoutMs?: number;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `id` | `string` | Optional. Reported back as deviceData.name for the registered declaration. |
| `nameMatch` | `string \| RegExp` | Optional. Overrides the product-name matcher for firmware variants or test fixtures. |
| `stuckDataTimeoutMs` | `number` | Optional. Overrides the default settle time for a slower monitor. |
### Learn the workflow

Continue with [Bluetooth](../../../../guide/bluetooth.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/bt-management/services/devices/veroval/veroval.fusion.ts#L7).