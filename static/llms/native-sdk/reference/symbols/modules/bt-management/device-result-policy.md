---
title: "DeviceResultPolicy"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# DeviceResultPolicy

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/native`

### Import

```ts
import { DeviceResultPolicy } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
interface DeviceResultPolicy {
    default?: ResultPolicy;
    byMeasurement?: ResultPolicyByMeasurement;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `default` | `ResultPolicy` | Optional. — |
| `byMeasurement` | `ResultPolicyByMeasurement` | Optional. — |
### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/types/result-policy.ts#L14).