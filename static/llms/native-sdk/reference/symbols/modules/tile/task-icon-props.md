---
title: "TaskIconProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# TaskIconProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { TaskIconProps } from '@ovok/native/tile';
```

### TypeScript shape

```ts
type TaskIconProps = {
    measurementTypeKey: MeasurementTypeKey;
    style?: React.ComponentProps<typeof SvgXml>["style"];
    size?: number;
    color?: string;
    testID?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `measurementTypeKey` | `MeasurementTypeKey` | — |
| `style` | `React.ComponentProps<typeof SvgXml>["style"]` | Optional. — |
| `size` | `number` | Optional. — |
| `color` | `string` | Optional. — |
| `testID` | `string` | Optional. — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/tile/types/task-icon-props.ts#L4).