---
title: "QuestionnaireItemRenderProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# QuestionnaireItemRenderProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
**Package:** `@ovok/native`

### Import

```ts
import { QuestionnaireItemRenderProps } from '@ovok/native/questionnaire-response-form';
```

### TypeScript shape

```ts
type QuestionnaireItemRenderProps = {
    item: ExtendedQuestionnaireItem;
    value?: QuestionnaireFormValue;
    constraints: QuestionnaireItemConstraints;
    onChange: (value: QuestionnaireFormValue) => void;
    locale?: string;
    testID?: string;
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `item` | `ExtendedQuestionnaireItem` | — |
| `value` | `QuestionnaireFormValue` | Optional. — |
| `constraints` | `QuestionnaireItemConstraints` | — |
| `onChange` | `(value: QuestionnaireFormValue): void` | — |
| `locale` | `string` | Optional. — |
| `testID` | `string` | Optional. — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/questionnaire-response-form/types/questionnaire-item-render-props.ts#L8).