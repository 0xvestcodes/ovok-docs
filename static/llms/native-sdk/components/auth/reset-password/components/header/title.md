# ResetPassword.Header.Title

The title component for the password reset header, displaying the main heading text.

## Usage

### Default Title

```tsx
import { ResetPassword } from "@ovok/native";
import React from "react";

const DefaultTitle = () => {
  return <ResetPassword.Header.Title />;
};

export default DefaultTitle;
```

## Props

Extends all `TextProps` from `react-native-paper`:

| Prop       | Type                   | Default                     | Description         |
| ---------- | ---------------------- | --------------------------- | ------------------- |
| `children` | `ReactNode`            | `t("reset-password.title")` | Custom title text   |
| `style`    | `StyleProp<TextStyle>` | -                           | Custom text styling |
| `variant`  | `MD3TypescaleKey`      | -                           | Typography variant  |
| `testID`   | `string`               | -                           | Test identifier     |

### Inherited Props

All props from `TextProps` are supported:

- `numberOfLines` - Limit number of lines
- `ellipsizeMode` - Text truncation behavior
- `onPress` - Touch handler
- `accessible` - Accessibility flag
- And all other `TextProps`

## Default Styles

The title uses these default styles:

```tsx
const defaultStyles = {
  fontSize: 24,
  fontFamily: "DMSans_700Bold",
  fontWeight: "600",
  lineHeight: 38.4,
};
```

## Features

### Typography

Uses consistent typography from the design system:

```tsx
// Default font: DMSans_700Bold
// Size: 24px
// Line height: 38.4px (1.6 ratio)
// Weight: 600 (semi-bold)
```

### Localization

Automatically uses translation key:

```tsx
// Default translation key: "reset-password.title"
// Fallback: Displays translation key if not found
```

### Theme Integration

Inherits text color from theme:

```tsx
// Uses theme.colors.onSurface by default
// Can be overridden with style prop
```

## Localization Keys

```json
{
  "reset-password": {
    "title": "Reset Password"
  }
}
```
