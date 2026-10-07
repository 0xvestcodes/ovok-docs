---
title: "MeasurementListItemProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# MeasurementListItemProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { MeasurementListItemProps } from '@ovok/native/measurement';
```

### TypeScript shape

```ts
type MeasurementListItemProps<T = unknown> = TouchableOpacityProps & {
    data: {
        value: string;
        unit: string;
        date: string;
    } & T;
    badge?: ReactNode;
    style?: StyleProp<ViewStyle>;
    testID?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `style` | `StyleProp<ViewStyle> \| undefined` | Optional. //FIXME: not in doc but available in examples |
| `testID` | `string \| undefined` | Optional. Used to locate this view in end-to-end tests. |
| `data` | `{ value: string; unit: string; date: string; } & T` | — |
| `badge` | `ReactNode` | Optional. — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/measurement/types/measurement-list-item-props.ts#L4).