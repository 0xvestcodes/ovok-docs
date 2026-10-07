---
title: SignIn.Header.Title
description: Title component for the sign-in header section
---

# SignIn.Header.Title

Title component for the sign-in header section that displays the main heading with localization support.

## Quick Example

```tsx
import { SignIn } from "@ovok/native";
import React from "react";

const TitleExample = () => {
  return (
    <SignIn.Header>
      <SignIn.Header.Title>Welcome Back</SignIn.Header.Title>
    </SignIn.Header>
  );
};

export default TitleExample;
```

## Props

| Prop       | Type                                                                                                    | Required | Default              | Description        |
| ---------- | ------------------------------------------------------------------------------------------------------- | -------- | -------------------- | ------------------ |
| `children` | `React.ReactNode`                                                                                       | -        | `t("sign-in.title")` | Title text         |
| `variant`  | [`MD3TypescaleKey`](https://github.com/callstack/react-native-paper/blob/main/src/types.tsx?#L145-L165) | -        | `undefined`          | Typography variant |
| `style`    | `StyleProp<TextStyle>`                                                                                  | -        | `undefined`          | Custom text styles |

## Localization

The component uses the following translation keys:

```json
{
  "sign-in": {
    "title": "Sign In"
  }
}
```

### Default Behavior

When no `children` prop is provided, the component automatically displays the localized title:

```tsx
<SignIn.Header.Title />
```

This renders the value of `t("sign-in.title")` which defaults to "Sign In".

## Related Components

- [SignIn.Header](index.md) - Header container component
- [SignIn.Header.Description](/native-sdk/components/auth/sign-in/header/description) - Description text component
- [SignIn](/native-sdk/components/auth/sign-in) - Main sign-in component
