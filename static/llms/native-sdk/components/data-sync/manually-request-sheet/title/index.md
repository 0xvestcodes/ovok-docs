---
title: ManuallyRequestSheet.Title
description: Themed title text for a health permission prompt
---

# `ManuallyRequestSheet.Title`

Render a title inside a
[`ManuallyRequestSheet.Container`](/native-sdk/components/data-sync/manually-request-sheet/container). This is a themed React Native
Paper `Text` component with a centered title style.

~~~tsx
<DataSync.ManuallyRequestSheet.Title accessibilityRole="header">
  Connect health data
</DataSync.ManuallyRequestSheet.Title>
~~~

The component accepts React Native Paper `TextProps`. It defaults to the
`titleLarge` variant, centered text, a 20-point font size, semibold weight, and
the theme's `onSurface` color. Pass `variant`, `style`, or any supported text
prop to customize it.

See [ManuallyRequestSheet](/native-sdk/components/data-sync/manually-request-sheet) for the full request flow.
