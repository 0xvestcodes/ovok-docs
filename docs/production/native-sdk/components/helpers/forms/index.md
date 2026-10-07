---
title: Form helpers
description: Formik-connected text, select, and date fields
---

# Form helpers

`FormField`, `FormSelect`, and `FormDateField` connect native controls to the
Formik context supplied through their `context` prop. Render them inside the matching
Formik form, pass its context explicitly, and keep validation and submission logic in
the form that owns the fields.

```tsx
import { FormikContext } from "formik";
import { FormDateField, FormField, FormSelect } from "@ovok/native/helpers";

<FormField name="email" context={FormikContext} label="Email" />
<FormSelect
  name="language"
  context={FormikContext}
  label="Language"
  options={languageOptions}
  labelField="label"
  valueField="value"
/>
<FormDateField name="dateOfBirth" context={FormikContext} label="Date of birth" />
```

| Component | Use |
| --- | --- |
| [`FormField`](/native-sdk/components/helpers/forms/form-field) | Text input bound to a Formik field, with touched error display. |
| [`FormSelect`](/native-sdk/components/helpers/forms/form-select) | Dropdown bound to a Formik field and an options array. |
| [`FormDateField`](/native-sdk/components/helpers/forms/form-date-field) | Read-only text input that opens a native date/time picker. |

The controls rely on the SDK theme and translation context for styling and error
messages. Confirm those providers are in place before using them outside SDK-owned
screens.
