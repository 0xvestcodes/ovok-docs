---
title: "ObservationDetailDateTimeProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# ObservationDetailDateTimeProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { ObservationDetailDateTimeProps } from '@ovok/native/observation-detail';
```

### TypeScript shape

```ts
type ObservationDetailDateTimeProps = Omit<React.ComponentProps<typeof Text>, "children"> & ({
    dateTime: string;
    format?: string;
    children?: React.ReactNode;
} | {
    dateTime?: undefined;
    children: React.ReactNode;
});
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `dateTime` | `string` | Optional. — |
| `format` | `string` | Optional. — |
| `children` | `React.ReactNode` | Optional. — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/observation-detail/types/observation-detail-date-time-props.ts#L3).