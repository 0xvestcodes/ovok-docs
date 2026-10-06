---
title: "OvokTheme"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# OvokTheme

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { OvokTheme } from '@ovok/native/ui';
```

### TypeScript shape

```ts
type OvokTheme = MD3Theme & {
    spacing: (value: number) => number;
    borderRadius: (value: number) => number;
    fontFamily?: string;
};
```

This is a type-level export; it has no call parameters.

### Learn the workflow

Continue with [Ui And Data](../../../../ui-and-data.mdx) for the workflow context and examples.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/ui/types.ts#L16).