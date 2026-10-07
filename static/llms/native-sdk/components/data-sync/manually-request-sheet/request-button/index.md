---
title: ManuallyRequestSheet.RequestButton
description: Contained action button for requesting health permissions
---

# `ManuallyRequestSheet.RequestButton`

Use this button to invoke the `requestAccess` callback supplied by the
authorization provider's `renderManualRequestUI` prop.

~~~tsx
<DataSync.ManuallyRequestSheet.RequestButton onPress={requestAccess}>
  Continue
</DataSync.ManuallyRequestSheet.RequestButton>
~~~

The component accepts React Native Paper `ButtonProps` and defaults to
`mode="contained"`. It does not connect to the authorization provider by
itself; pass the callback to `onPress`. The button does not close the sheet
automatically.

See [ManuallyRequestSheet](/native-sdk/components/data-sync/manually-request-sheet) for the full request flow.
