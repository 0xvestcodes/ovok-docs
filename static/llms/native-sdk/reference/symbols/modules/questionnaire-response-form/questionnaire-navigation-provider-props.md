---
title: "QuestionnaireNavigationProviderProps"
description: "No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract."
---

# QuestionnaireNavigationProviderProps

No behavioral description is attached to this declaration. The public signature, parameter and return types, and source location below document its published contract.

**Kind:** Type alias<br />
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
    renderItem?: QuestionnaireItemRenderer;
    resolveQuestionnaireConstraint?: QuestionnaireConstraintResolver;
    resolveQuestionnaireUnitOptions?: QuestionnaireUnitOptionsResolver;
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
| `renderItem` | `QuestionnaireItemRenderer` | Optional. — |
| `resolveQuestionnaireConstraint` | `QuestionnaireConstraintResolver` | Optional. — |
| `resolveQuestionnaireUnitOptions` | `QuestionnaireUnitOptionsResolver` | Optional. — |
| `values` | `QuestionnaireFormValues` | — |
| `currentItemIndex` | `number` | — |
| `currentPageIndex` | `number` | — |
| `setCurrentItemIndex` | `(value: SetStateAction<number>): void` | — |
| `setCurrentPageIndex` | `(value: SetStateAction<number>): void` | — |
| `setErrorMessage` | `(value: SetStateAction<string \| null>): void` | — |
| `formik` | `{ values: QuestionnaireFormValues; isSubmitting: boolean; }` | — |

### Source

[View the declaration in the SDK source](https://github.com/Actimi/ovok-mobile-sdk/blob/main/src/modules/questionnaire-response-form/types/questionnaire-navigation-provider-props.ts#L10).