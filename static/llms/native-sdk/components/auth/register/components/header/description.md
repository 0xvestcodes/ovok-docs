# Register.Header.Description

The description component displays subtitle text for the registration page.

## Usage

### Default Description

```tsx
import { Register } from "@ovok/native";
import React from "react";

const DefaultDescription = () => {
  return <Register.Header.Description />;
};

export default DefaultDescription;
```

## Props

Extends all `TextProps` from `react-native-paper` except `children`.

| Prop       | Type        | Default                            | Description             |
| ---------- | ----------- | ---------------------------------- | ----------------------- |
| `children` | `ReactNode` | Translation: `"register.subtitle"` | Custom description text |
| `style`    | `TextStyle` | Default description styles         | Custom text styling     |

## Default Styles

```tsx
const styles = {
  fontSize: 16,
  fontFamily: "DMSans_400Regular",
  lineHeight: 24,
  color: colors.onSurfaceDisabled, // From theme
};
```

## Features

- **Default Content**: Uses `"register.subtitle"` translation key
- **Custom Content**: Supports custom description text via children
- **Typography**: Consistent font family and line height
- **Theme Colors**: Uses theme's disabled text color for subtle appearance
- **Accessibility**: Proper text semantics for screen readers

## Localization

The default description uses the translation key `"register.subtitle"`. Make sure this key is defined in your translation files:

```json
{
  "register": {
    "subtitle": "Fill in your details to create your account"
  }
}
```
