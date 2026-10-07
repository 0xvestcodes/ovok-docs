---
title: "PatientListProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PatientListProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { PatientListProps } from '@ovok/native/patient';
```

### TypeScript shape

```ts
type PatientListProps<TData extends Patient = Patient> = Omit<FlashListProps<TData>, "renderItem"> & {
    data: TData[];
    renderItem?: ListRenderItem<TData>;
    onItemPress?: (item: TData, index: number) => void;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `data` | `TData[]` | For simplicity, data is a plain array of items of a given type. |
| `renderItem` | `ListRenderItem<TData>` | Optional. — |
| `onItemPress` | `(item: TData, index: number) => void` | Optional. — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/patient/types/patient-list-props.ts#L4).