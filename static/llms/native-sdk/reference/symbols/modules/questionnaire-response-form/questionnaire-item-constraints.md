---
title: "QuestionnaireItemConstraints"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# QuestionnaireItemConstraints

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { QuestionnaireItemConstraints } from '@ovok/native/questionnaire-response-form';
```

### TypeScript shape

```ts
type QuestionnaireItemConstraints = {
    minValue?: number | string;
    maxValue?: number | string;
    minQuantity?: Quantity;
    maxQuantity?: Quantity;
    step?: number;
    minLength?: number;
    maxLength?: number;
    unitOptions: Coding[];
    unitValueSet?: string;
    unitOpen?: string;
    unresolvedUnitValueSet: boolean;
    unresolvedDynamicBounds: Array<"minValue" | "maxValue" | "minQuantity" | "maxQuantity">;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `minValue` | `number \| string` | Optional. — |
| `maxValue` | `number \| string` | Optional. — |
| `minQuantity` | `Quantity` | Optional. — |
| `maxQuantity` | `Quantity` | Optional. — |
| `step` | `number` | Optional. — |
| `minLength` | `number` | Optional. — |
| `maxLength` | `number` | Optional. — |
| `unitOptions` | `Coding[]` | — |
| `unitValueSet` | `string` | Optional. — |
| `unitOpen` | `string` | Optional. — |
| `unresolvedUnitValueSet` | `boolean` | — |
| `unresolvedDynamicBounds` | `Array<"minValue" \| "maxValue" \| "minQuantity" \| "maxQuantity">` | — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/questionnaire-response-form/utils/questionnaire-item-constraints.ts#L41).