---
title: "HealthAuthorizationValue"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# HealthAuthorizationValue

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { HealthAuthorizationValue } from '@ovok/native/data-sync';
```

### TypeScript shape

```ts
type HealthAuthorizationValue = {
    platform: "apple-health";
    status: AppleHealthAuthorizationStatus;
    missingTypes: readonly string[];
    request: () => Promise<void>;
} | {
    platform: "health-connect";
    status: AndroidHealthConnectAuthorizationStatus;
    missingTypes: readonly string[];
    request: () => Promise<void>;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `platform` | `"apple-health"` | — |
| `status` | `AppleHealthAuthorizationStatus` | — |
| `missingTypes` | `readonly string[]` | — |
| `request` | `(): Promise<void>` | — |
### Learn the workflow

Continue with [Health Data](../../../../guide/health-data.md) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/data-sync/contexts/health-authorization-context.tsx#L8).