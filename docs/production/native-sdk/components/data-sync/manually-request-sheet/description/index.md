---
title: ManuallyRequestSheet.Description
description: Themed body copy for a health permission prompt
---

# `ManuallyRequestSheet.Description`

Use this themed React Native Paper `Text` component for the explanation below
the permission prompt title.

~~~tsx
<DataSync.ManuallyRequestSheet.Description>
  Your choice controls which health records this app can read.
</DataSync.ManuallyRequestSheet.Description>
~~~

It accepts React Native Paper `TextProps` and defaults to the `bodyMedium`
variant, centered alignment, 16-point text, and the theme's `onSurface` color.
Caller styles are merged after the defaults.

See [ManuallyRequestSheet](/native-sdk/components/data-sync/manually-request-sheet) for the full request flow.
