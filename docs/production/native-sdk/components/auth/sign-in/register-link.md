---
title: SignIn.RegisterLink
description: Localized link for navigating from sign-in to registration
---

# SignIn.RegisterLink

`SignIn.RegisterLink` renders the localized “don't have an account?” sentence and
calls `onPress` when the registration link is pressed.

## Example

```tsx
import { SignIn } from "@ovok/native";

<SignIn.RegisterLink onPress={() => router.push("/register")} />;
```

## Props

The component accepts the `react-native-paper` `TextProps` surface except
`children`, which it controls. The `onPress` callback is attached to the nested
registration link. The translation keys are `sign-in.dont-have-account` and
`register.title`.
