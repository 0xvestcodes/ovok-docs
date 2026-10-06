---
title: "ProgressBarProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ProgressBarProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { ProgressBarProps } from '@ovok/native/progress-bar';
```

### TypeScript shape

```ts
type ProgressBarProps = ViewProps & {
    progress: number | SharedValue<number>;
    color?: string;
    innerStyle?: StyleProp<ViewStyle>;
    innerTestID?: string;
};
```

This is a type-level export; it has no call parameters.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/progress-bar/types/progress-bar-props.ts#L4).