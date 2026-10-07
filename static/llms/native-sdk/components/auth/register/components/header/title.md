# Register.Header.Title

The title component displays the main heading for the registration page.

## Usage

### Default Title

```tsx
import React from "react";
import { Register } from "@ovok/native";

const DefaultTitle = () => {
  return <Register.Header.Title />;
};

export default DefaultTitle;
```

## Props

Extends all `TextProps` from `react-native-paper` except `children`.

| Prop       | Type        | Default                         | Description         |
| ---------- | ----------- | ------------------------------- | ------------------- |
| `children` | `ReactNode` | Translation: `"register.title"` | Custom title text   |
| `style`    | `TextStyle` | Default title styles            | Custom text styling |

## Default Styles

```tsx
const styles = {
  fontSize: 24,
  fontFamily: "DMSans_700Bold",
  fontWeight: "600",
  lineHeight: 38.4,
};
```

## Features

- **Default Content**: Uses `"register.title"` translation key
- **Custom Content**: Supports custom title text via children
- **Typography**: Consistent font family and sizing
- **Accessibility**: Proper heading semantics for screen readers
- **Theme Integration**: Works with app's typography system

## Localization

The default title uses the translation key `"register.title"`. Make sure this key is defined in your translation files:

```json
{
  "register": {
    "title": "Create Account"
  }
}
```
