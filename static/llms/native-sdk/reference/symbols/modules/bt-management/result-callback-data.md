---
title: "ResultCallbackData"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ResultCallbackData

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { ResultCallbackData } from '@ovok/native/bt-management';
```

### TypeScript shape

```ts
type ResultCallbackData<T extends DeviceKey> = OmitCaseType<MeasurementTypeForDevices<[
    T
]>>;
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Bluetooth](../../../../bluetooth.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/bt-management/types/result-callback.ts#L9).