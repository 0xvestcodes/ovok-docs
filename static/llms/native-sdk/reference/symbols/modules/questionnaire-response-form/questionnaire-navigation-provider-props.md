---
title: "QuestionnaireNavigationProviderProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# QuestionnaireNavigationProviderProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias  
**Package:** `@ovok/native`

### Import

```ts
import { QuestionnaireNavigationProviderProps } from '@ovok/native/questionnaire-response-form';
```

### TypeScript shape

```ts
type QuestionnaireNavigationProviderProps = {
    currentItem: ExtendedQuestionnaireItem | undefined;
    currentPage: ExtendedQuestionnaireItem;
    enabledItems: ExtendedQuestionnaireItem[];
    allEnabledItems: ExtendedQuestionnaireItem[];
    pages: ExtendedQuestionnaireItem[];
    values: QuestionnaireFormValues;
    currentItemIndex: number;
    currentPageIndex: number;
    setCurrentItemIndex: React.Dispatch<React.SetStateAction<number>>;
    setCurrentPageIndex: React.Dispatch<React.SetStateAction<number>>;
    setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>;
    formik: {
        values: QuestionnaireFormValues;
        isSubmitting: boolean;
    };
};
```

This is a type-level export; it has no call parameters.

### Public members

| Member | Type | Details |
| --- | --- | --- |
| `currentItem` | `ExtendedQuestionnaireItem \| undefined` | — |
| `currentPage` | `ExtendedQuestionnaireItem` | — |
| `enabledItems` | `ExtendedQuestionnaireItem[]` | — |
| `allEnabledItems` | `ExtendedQuestionnaireItem[]` | — |
| `pages` | `ExtendedQuestionnaireItem[]` | — |
| `values` | `QuestionnaireFormValues` | — |
| `currentItemIndex` | `number` | — |
| `currentPageIndex` | `number` | — |
| `setCurrentItemIndex` | `React.Dispatch<React.SetStateAction<number>>` | — |
| `setCurrentPageIndex` | `React.Dispatch<React.SetStateAction<number>>` | — |
| `setErrorMessage` | `React.Dispatch<React.SetStateAction<string \| null>>` | — |
| `formik` | `{ values: QuestionnaireFormValues; isSubmitting: boolean; }` | — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-native-sdk/blob/main/src/modules/questionnaire-response-form/types/questionnaire-navigation-provider-props.ts#L4).