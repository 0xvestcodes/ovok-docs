---
title: FormField
description: Formik-connected text input with touched error display
---

# FormField

`FormField` wraps React Native Paper `TextInput` and binds its value, change, blur,
and touched error state to a Formik context. Pass that context explicitly.

```tsx
import { FormikContext } from "formik";
import { FormField } from "@ovok/native/helpers";

<FormField
  name="email"
  context={FormikContext}
  label="Email address"
  keyboardType="email-address"
/>
```

`name` supports Formik paths, and `context` must be the context used by the form.
Other supported Paper `TextInput` props are forwarded; `value` and `onChangeText`
are controlled by the form state.
