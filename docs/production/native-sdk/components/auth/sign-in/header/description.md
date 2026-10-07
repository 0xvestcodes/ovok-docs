---
title: SignIn.Header.Description
description: Description component for the sign-in header section
---

# SignIn.Header.Description

Description component for the sign-in header section that provides contextual information with localization support.

## Quick Example

```tsx
import { SignIn } from "@ovok/native";
import React from "react";

const DescriptionExample = () => {
  return (
    <SignIn.Header>
      <SignIn.Header.Description>
        Enter your credentials to continue
      </SignIn.Header.Description>
    </SignIn.Header>
  );
};

export default DescriptionExample;
```

## Props

| Prop       | Type                                                                                                    | Required | Default                 | Description        |
| ---------- | ------------------------------------------------------------------------------------------------------- | -------- | ----------------------- | ------------------ |
| `children` | `React.ReactNode`                                                                                       | -        | `t("sign-in.subtitle")` | Description text   |
| `variant`  | [`MD3TypescaleKey`](https://github.com/callstack/react-native-paper/blob/main/src/types.tsx?#L145-L165) | -        | `undefined`             | Typography variant |
| `style`    | `StyleProp<TextStyle>`                                                                                  | -        | `undefined`             | Custom text styles |

## Localization

The component uses the following translation keys:

```json
{
  "sign-in": {
    "subtitle": "Log in to your account to start using Actimi products."
  }
}
```

### Default Behavior

When no `children` prop is provided, the component automatically displays the localized subtitle:

```tsx
<SignIn.Header.Description />
```

This renders the value of `t("sign-in.subtitle")` which defaults to "Log in to your account to start using Actimi products."

## Related Components

- [SignIn.Header](index.md) - Header container component
- [SignIn.Header.Title](/native-sdk/components/auth/sign-in/header/title) - Title text component
- [SignIn](/native-sdk/components/auth/sign-in) - Main sign-in component
