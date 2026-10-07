---
title: "AppleHealthAuthorizationStatus"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# AppleHealthAuthorizationStatus

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { AppleHealthAuthorizationStatus } from '@ovok/native/data-sync';
```

### TypeScript shape

```ts
type AppleHealthAuthorizationStatus = {
    state: "unknown" | "shouldRequest" | "requesting" | "ready" | "error";
    notRequestedReadIdentifiers: AppleHealthDataTypeIdentifier[];
    notRequestedWriteIdentifiers: HKSampleTypeIdentifier[];
    notRequestedMeasurementTypes: HealthSyncKey[];
    error?: Error;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `state` | `"unknown" \| "shouldRequest" \| "requesting" \| "ready" \| "error"` | — |
| `notRequestedReadIdentifiers` | `AppleHealthDataTypeIdentifier[]` | HealthKit types that still need to be answered in Settings. |
| `notRequestedWriteIdentifiers` | `HKSampleTypeIdentifier[]` | HealthKit write types that still need to be answered in Settings. |
| `notRequestedMeasurementTypes` | `HealthSyncKey[]` | Configured measurement types with at least one unanswered read identifier. |
| `error` | `Error` | Optional. — |
### Learn the workflow

Continue with [Health Data](/native-sdk/guide/health-data) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/data-sync/types/health-authorization-status.ts#L6).