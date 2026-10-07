---
title: SignIn.EmailForm.Spacing
description: Layout spacing component for consistent vertical spacing in SignIn forms
---

# SignIn.EmailForm.Spacing

Layout spacing component that provides flexible vertical spacing using flex-based layout.

## Quick Example

```tsx
import { SignIn, useAppTheme } from "@ovok/native";
import React from "react";
import { StyleSheet } from "react-native";

// Static styles outside component
const styles = StyleSheet.create({
  customSpacing: {
    backgroundColor: "transparent",
  },
  container: {
    flexGrow: 1,
  },
});

const SpacingExample = () => {
  const theme = useAppTheme();

  return (
    <SignIn.EmailForm
      loginType="Patient"
      tenantCode="your-tenant-code"
      style={styles.container}
    >
      <SignIn.EmailForm.Inputs />
      <SignIn.EmailForm.Spacing
        percentage={2}
        style={[
          styles.customSpacing,
          {
            borderRadius: theme.borderRadius(1),
          },
        ]}
      />
      <SignIn.EmailForm.ForgotPassword />
      <SignIn.EmailForm.Spacing percentage={1} />
      <SignIn.EmailForm.SigninButton />
    </SignIn.EmailForm>
  );
};

export default SpacingExample;
```

## Props

| Prop         | Type     | Required | Default | Description                       |
| ------------ | -------- | -------- | ------- | --------------------------------- |
| `percentage` | `number` | ✓        | -       | Flex value for proportional space |

_Inherits all [`ViewProps`](https://reactnative.dev/docs/view#props) from react-native_

## Component Behavior

The component uses `flex: percentage` to create proportional spacing in flex layouts. Higher percentage values create more space relative to other flex items.

## Styling

### Theme Variables Used

- No specific theme variables used by default
- Inherits styling capabilities from React Native View component

## Related Components

- [SignIn.EmailForm](/native-sdk/components/auth/sign-in/form) - Email form provider that manages layout
- [SignIn.EmailForm.Inputs](/native-sdk/components/auth/sign-in/form/inputs) - Email and password input fields
- [SignIn.EmailForm.SigninButton](/native-sdk/components/auth/sign-in/form/signin-button) - Form submit button
