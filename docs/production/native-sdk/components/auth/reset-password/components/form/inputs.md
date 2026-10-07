# ResetPassword.Form.Inputs

Input fields component containing email address input and account type selector for the password reset form.

## Usage

### Default Inputs

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const DefaultInputs = () => {
  return (
    <ResetPassword.Form onSuccess={() => {}} onError={() => {}}>
      <ResetPassword.Form.Inputs />
    </ResetPassword.Form>
  );
};

export default DefaultInputs;
```

## Props

| Prop         | Type                   | Default | Description                   |
| ------------ | ---------------------- | ------- | ----------------------------- |
| `testID`     | `string`               | -       | Test identifier for container |
| `style`      | `StyleProp<ViewStyle>` | -       | Container styling             |
| `inputProps` | `Omit<TextInputProps, "ref" \| "onChangeText" \| "value" \| "testID"> & { containerStyle?: ViewStyle }` | - | React Native Paper TextInput props passed to each field |

### `inputProps` type

Properties passed to individual form fields:

```tsx
type InputProps = Omit<
  TextInputProps,
  "ref" | "onChangeText" | "value" | "testID"
> & {
  containerStyle?: ViewStyle;
};

`inputProps` is based on React Native Paper's `TextInputProps`. Formik-controlled
`ref`, `onChangeText`, `value`, and `testID` are owned by the form and cannot be
overridden. `containerStyle` styles each field's wrapper view.
```

## Default Styles

The inputs container uses these default styles:

```tsx
const defaultStyles = {
  gap: theme.spacing(4), // 16px gap between fields
};
```

## Localization

The component uses these translation keys:

```json
{
  "reset-password": {
    "email": "Email Address",
    "account-type": "Account Type",
    "patient": "Patient",
    "practitioner": "Practitioner"
  },
  "sign-in": {
    "form": {
      "email": {
        "invalid": "Please enter a valid email address",
        "required": "Email address is required"
      }
    }
  }
}
```
