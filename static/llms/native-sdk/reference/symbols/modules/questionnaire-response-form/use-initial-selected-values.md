---
title: "useInitialSelectedValues"
description: "Hook to handle initializing conditional questions with default values"
---

# useInitialSelectedValues

Hook to handle initializing conditional questions with default values

**Kind:** React hook  
**Package:** `@ovok/native`

### Import

```ts
import { useInitialSelectedValues } from '@ovok/native/questionnaire-response-form';
```

### TypeScript signatures

```ts
(pages: ExtendedQuestionnaireItem[], values: QuestionnaireFormValues, setFieldValue: (field: string, value: string | boolean | null, shouldValidate?: boolean) => void): void
```

| Parameter | Type | Details |
| --- | --- | --- |
| `pages` | `ExtendedQuestionnaireItem[]` | — |
| `values` | `QuestionnaireFormValues` | — |
| `setFieldValue` | `(field: string, value: string \| boolean \| null, shouldValidate?: boolean) => void` | — |

**Returns:** `void`.

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/questionnaire-response-form/hooks/use-initial-selected-values.ts#L11).