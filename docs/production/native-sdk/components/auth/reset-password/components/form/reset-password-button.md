# ResetPassword.Form.Button

Submit button component for the password reset form with loading states, error display, and proper form integration.

## Usage

### Default Button

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const DefaultButton = () => {
  return (
    <ResetPassword.Form>
      <ResetPassword.Form.Button />
    </ResetPassword.Form>
  );
};

export default DefaultButton;
```

## Props

Extends all `ButtonProps` from `react-native-paper` with additional properties:

| Prop              | Type                                          | Default                   | Description              |
| ----------------- | --------------------------------------------- | ------------------------- | ------------------------ |
| `containerStyle`  | `StyleProp<ViewStyle>`                        | -                         | Button container styling |
| `helperTextProps` | `Omit<HelperTextProps, "children" \| "type">` | -                         | Error text styling props |
| `testID`          | `string`                                      | `"reset-password-button"` | Test identifier          |

### Inherited Props

All props from `ButtonProps` except `children` are supported. The button text is
always the localized `reset-password.reset-password` value.

- `style` - Button styling
- `mode` - Button mode ("contained", "outlined", etc.)
- `disabled` - Disable button
- `icon` - Button icon
- And all other `ButtonProps`

## Button States

### Normal State

Default state when form is ready for submission:

```tsx
// Button is enabled and ready
<Button mode="contained" onPress={handleSubmit}>
  <Text>Reset Password</Text>
</Button>
```

### Loading State

During form submission with loading indicator:

```tsx
// Button shows loading spinner
<Button mode="contained" loading={true} onPress={handleSubmit}>
  <Text>Reset Password</Text>
</Button>
```

### Error State

When form has validation or submission errors:

```tsx
<View>
  <Button mode="contained" onPress={handleSubmit}>
    <Text>Reset Password</Text>
  </Button>
  <HelperText type="error">{t(errors.submit)}</HelperText>
</View>
```

## Default Styles

### Button Styles

```tsx
const buttonStyles = {
  width: "100%", // Full width
  mode: "contained", // Filled button style
};
```

### Text Styles

```tsx
const textStyles = {
  fontFamily: "DMSans_700Bold",
  fontSize: 16,
  color: theme.colors.onPrimary,
};
```

## Localization

The button uses this translation key:

```json
{
  "reset-password": {
    "reset-password": "Reset Password"
  }
}
```

Error messages use these keys:

```json
{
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
