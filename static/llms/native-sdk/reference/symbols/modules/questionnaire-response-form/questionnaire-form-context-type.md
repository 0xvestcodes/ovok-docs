---
title: "QuestionnaireFormContextType"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# QuestionnaireFormContextType

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Interface  
**Package:** `@ovok/native`

### Import

```ts
import { QuestionnaireFormContextType } from '@ovok/native/questionnaire-response-form';
```

### TypeScript shape

```ts
interface QuestionnaireFormContextType extends FormikProps<QuestionnaireFormValues> {
    questionnaire: Questionnaire;
    currentItem: ExtendedQuestionnaireItem | undefined;
    currentPage: ExtendedQuestionnaireItem;
    currentPageIndex: number;
    currentItemIndex: number;
    errorMessage: string | null;
    submissionError: string | null;
    retrySubmit: () => void;
    paged: boolean;
    allItems: ExtendedQuestionnaireItem[];
    pages: ExtendedQuestionnaireItem[];
    setCurrentItemIndex: React.Dispatch<React.SetStateAction<number>>;
    setCurrentPageIndex: React.Dispatch<React.SetStateAction<number>>;
    setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>;
}
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `questionnaire` | `Questionnaire` | — |
| `currentItem` | `ExtendedQuestionnaireItem \| undefined` | — |
| `currentPage` | `ExtendedQuestionnaireItem` | — |
| `currentPageIndex` | `number` | — |
| `currentItemIndex` | `number` | — |
| `errorMessage` | `string \| null` | — |
| `submissionError` | `string \| null` | — |
| `retrySubmit` | `(): void` | — |
| `paged` | `boolean` | — |
| `allItems` | `ExtendedQuestionnaireItem[]` | — |
| `pages` | `ExtendedQuestionnaireItem[]` | — |
| `setCurrentItemIndex` | `React.Dispatch<React.SetStateAction<number>>` | — |
| `setCurrentPageIndex` | `React.Dispatch<React.SetStateAction<number>>` | — |
| `setErrorMessage` | `React.Dispatch<React.SetStateAction<string \| null>>` | — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/questionnaire-response-form/types/questionnaire-form-context-type.ts#L7).