---
title: ManuallyRequestSheet.SkipButton
description: Text action button for a host-defined skip action
---

# `ManuallyRequestSheet.SkipButton`

Use this button for an app-defined secondary action, such as returning to the
previous screen or postponing the connection step.

~~~tsx
<DataSync.ManuallyRequestSheet.SkipButton onPress={handleSkip}>
  Not now
</DataSync.ManuallyRequestSheet.SkipButton>
~~~

The component accepts React Native Paper `ButtonProps` and defaults to
`mode="text"`. It only calls the `onPress` handler supplied by the app: it
does not dismiss the modal or change the provider's `skipRequest` state. If the
flow skips permission, make sure the app does not leave a sync component mounted
behind the dismissed prompt.

See [ManuallyRequestSheet](/native-sdk/components/data-sync/manually-request-sheet) for the full request flow.
