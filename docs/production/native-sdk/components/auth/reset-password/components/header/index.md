# ResetPassword.Header

Header section component containing title and description for the password reset flow.

## Usage

### Default Header

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const DefaultHeader = () => {
  return (
    <ResetPassword.Header>
      <ResetPassword.Header.Title />
      <ResetPassword.Header.Description />
    </ResetPassword.Header>
  );
};

export default DefaultHeader;
```

## Props

| Prop       | Type                   | Default | Description                           |
| ---------- | ---------------------- | ------- | ------------------------------------- |
| `children` | `ReactNode`            | -       | Child components (Title, Description) |
| `style`    | `StyleProp<ViewStyle>` | -       | Container styling                     |
| `testID`   | `string`               | -       | Test identifier                       |

## Sub-Components

### ResetPassword.Header.Title

Displays the main title for the reset password screen.

- **Default**: Uses `"reset-password.title"` translation
- **Customizable**: Can override with custom text
- **[Documentation](/native-sdk/components/auth/reset-password/components/header/title)**: Complete Title component guide

### ResetPassword.Header.Description

Displays descriptive text explaining the reset process.

- **Default**: Uses `"reset-password.subtitle"` translation
- **Customizable**: Can override with custom text
- **[Documentation](/native-sdk/components/auth/reset-password/components/header/description)**: Complete Description component guide

## Default Styles

The header uses these default styles:

```tsx
const defaultStyles = {
  gap: theme.spacing(4), // 16px gap between title and description
};
```

## Features

### Localization Support

Uses translation keys for default content:

```tsx
// Default translations used:
// - "reset-password.title"
// - "reset-password.subtitle"
```
