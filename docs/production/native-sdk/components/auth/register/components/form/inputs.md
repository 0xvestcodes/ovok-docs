# Register.EmailForm.Inputs

The inputs component provides all form fields needed for user registration including name, surname, email, password, and password confirmation.

## Usage

### Basic Implementation

```tsx
import { Register } from "@ovok/native";
import React from "react";

const BasicInputs = () => {
  return (
    <Register.EmailForm>
      <Register.EmailForm.Inputs />
    </Register.EmailForm>
  );
};

export default BasicInputs;
```

### With Default Values

When default values are provided, corresponding fields are hidden:

```tsx
import { Register } from "@ovok/native";
import React from "react";

const defaultValues = {
  name: "John",
  surname: "Doe",
  email: "john@example.com",
};

const PreFilledInputs = () => {
  return (
    <Register.EmailForm defaultValues={defaultValues}>
      {/* Only password and password confirmation fields will show */}
      <Register.EmailForm.Inputs />
    </Register.EmailForm>
  );
};

export default PreFilledInputs;
```

## Props

| Prop         | Type                   | Default     | Description                       |
| ------------ | ---------------------- | ----------- | --------------------------------- |
| `style`      | `StyleProp<ViewStyle>` | `undefined` | Custom container style            |
| `inputProps` | `InputProps`           | `undefined` | Props passed to all input fields  |
| `testID`     | `string`               | `undefined` | Test identifier for the container |

### InputProps Type

```tsx
type InputProps = Omit<
  TextInputProps,
  "ref" | "onChangeText" | "value" | "testID"
> & {
  containerStyle?: ViewStyle;
};
```

## Form Fields

### Name Field

- **Label**: Uses `"register.name"` translation
- **Validation**: Required, 2-25 characters
- **Conditional**: Hidden if `defaultValues.name` is provided

### Surname Field

- **Label**: Uses `"register.surname"` translation
- **Validation**: Required, 2-25 characters
- **Conditional**: Hidden if `defaultValues.surname` is provided

### Email Field

- **Label**: Uses `"sign-in.email"` translation
- **Type**: Email keyboard
- **Auto Capitalize**: None
- **Validation**: Valid email format, required
- **Conditional**: Hidden if `defaultValues.email` is provided

### Password Field

- **Label**: Uses `"sign-in.password"` translation
- **Type**: Secure text entry with visibility toggle
- **Max Length**: 64 characters
- **Icon**: Eye/EyeSlash toggle for visibility
- **Validation**: Required, 8-64 characters
- **Conditional**: Hidden if `defaultValues.password` is provided

### Password Confirmation Field

- **Label**: Uses `"register.password-confirm"` translation
- **Type**: Secure text entry with visibility toggle
- **Max Length**: 64 characters
- **Icon**: Eye/EyeSlash toggle for visibility
- **Validation**: Must match password
- **Conditional**: Hidden if `defaultValues.passwordConfirm` OR `defaultValues.password` is provided

## Features

- **Conditional Rendering**: Fields are automatically hidden when default values are provided
- **Password Visibility**: Toggle icons for password fields
- **Input Validation**: Real-time validation with error messages
- **Keyboard Types**: Appropriate keyboard types for each field
- **Theme Integration**: Consistent styling with app theme
- **Accessibility**: Proper labels and hints for screen readers
- **Auto Capitalize**: Disabled for email field

## Styling

### Default Layout

The container uses vertical layout with theme-based spacing:

```tsx
{
  gap: theme.spacing(4), // Default gap between fields
}
```

## Validation

Each field has built-in validation rules:

- **Name/Surname**: Minimum 2, maximum 25 characters
- **Email**: Valid email format with regex validation
- **Password**: Minimum 8, maximum 64 characters
- **Password Confirmation**: Must match the password field

Validation errors are displayed below each field automatically.
