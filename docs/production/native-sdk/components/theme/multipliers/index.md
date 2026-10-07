---
title: Multipliers
description: Configure spacing and border-radius calculation helpers
sidebar_position: 5
---

# Multipliers

`DEFAULT_MULTIPLIERS` is the exported convenience value:

```ts
const DEFAULT_MULTIPLIERS = {
  spacing: 4,
  borderRadius: 4,
} as const;
```

Pass the values explicitly to `ThemeProvider`:

```tsx
theme={{
  colors: DEFAULT_COLORS,
  dark: false,
  spacingMultiplier: DEFAULT_MULTIPLIERS.spacing,
  borderRadiusMultiplier: DEFAULT_MULTIPLIERS.borderRadius,
}}
```

The generated helpers are direct multiplication:

```ts
theme.spacing(4); // 16 with spacingMultiplier: 4
theme.borderRadius(2); // 8 with borderRadiusMultiplier: 4
```

The SDK does not choose responsive multipliers based on screen width. If an app
wants tablet or compact values, it owns that configuration and supplies a new
theme to the provider.
