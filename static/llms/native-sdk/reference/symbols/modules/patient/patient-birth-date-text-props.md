---
title: "PatientBirthDateTextProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# PatientBirthDateTextProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { PatientBirthDateTextProps } from '@ovok/native/patient';
```

### TypeScript shape

```ts
type PatientBirthDateTextProps = TextProps & {
    birthDate: string;
} & ({
    variant: "date";
    dateFormat?: string;
} | {
    variant: "both";
    dateFormat?: string;
} | {
    variant: "age";
    dateFormat?: undefined;
});
```

This is a type-level export; it has no call parameters.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/patient/types/patient-birth-date-text-props.ts#L3).