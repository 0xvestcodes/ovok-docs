---
title: "SlimThresholdSettingV1"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# SlimThresholdSettingV1

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/core`

### Import

```ts
import { SlimThresholdSettingV1 } from '@ovok/core';
```

### TypeScript shape

```ts
type SlimThresholdSettingV1 = {
    mode?: SlimThresholdReadableModeV1;
    relative?: {
        enabled: boolean;
        [key: string]: unknown;
    };
    [key: string]: unknown;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `mode` | `SlimThresholdReadableModeV1` | Optional. — |
| `relative` | `{ enabled: boolean; [key: string]: unknown; }` | Optional. — |
### Learn the workflow

Continue with [Slim Apis](../../../../slim-apis.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-react-sdk/blob/main/src/client/slim/types.ts#L235).