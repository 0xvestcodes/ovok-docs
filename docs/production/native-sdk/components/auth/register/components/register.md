# Register

The main Register component provides a complete registration interface with keyboard-aware scrolling and safe area handling.

## Usage

### Basic Implementation

```tsx
import { Register } from "@ovok/native";
import React from "react";

const RegistrationScreen = () => {
  return (
    <Register>
      <Register.Header>
        <Register.Header.Title />
        <Register.Header.Description />
      </Register.Header>

      <Register.EmailForm>
        <Register.EmailForm.Inputs />
        <Register.EmailForm.RegisterButton />
      </Register.EmailForm>
    </Register>
  );
};

export default RegistrationScreen;
```

## Props

The Register component accepts all `KeyboardAwareScrollViewProps` from `react-native-keyboard-controller`.

### Additional Props

| Prop                           | Type      | Default | Description                 |
| ------------------------------ | --------- | ------- | --------------------------- |
| `showsVerticalScrollIndicator` | `boolean` | `false` | Show scroll indicator       |
| `bottomOffset`                 | `number`  | `75`    | Keyboard offset from bottom |

## Features

- **Keyboard Awareness**: Automatically adjusts for keyboard appearance
- **Safe Area Support**: Handles device safe areas (notches, home indicators)
- **Scroll Behavior**: Smooth scrolling with customizable indicators
- **Keyboard Toolbar**: Built-in keyboard toolbar for input navigation
- **Theme Integration**: Consistent spacing and styling with app theme

## Sub-components

- **Register.Header**: Title and description section
- **Register.EmailForm**: Email registration form components
- **Register.RegisterWithSeparator**: "Or register with" separator
- **Register.SocialLogins**: Social authentication options
- **Register.Footer**: Footer content and login link
- **Register.LoginLink**: Link to redirect to sign-in

## Accessibility

- Proper keyboard navigation support
- Screen reader compatibility
- Focus management during keyboard interactions
- Accessible scroll behavior
