---
title: ManuallyRequestSheet.Image
description: Artwork slot for the health permission prompt
---

# `ManuallyRequestSheet.Image`

Show artwork inside the manual permission sheet. Use `for` to select one of the
bundled illustrations, or pass a custom React Native image `source`.

~~~tsx
<DataSync.ManuallyRequestSheet.Image for="apple" />
~~~

## Props

| Prop | Description |
| --- | --- |
| `for` | Bundled illustration key: `apple`, `google`, or `fitbit`. |
| `source` | Custom React Native `ImageSourcePropType`; used when `for` is not set. |
| `containerProps` | Props for the surrounding React Native `View`. |
| Other image props | Inherited from React Native `ImageProps`, including `style` and accessibility labels. |

The image is contained in a themed square view with a border. Keep important
information in text as well; the illustration is decorative context for the
permission choice.

See [ManuallyRequestSheet](/native-sdk/components/data-sync/manually-request-sheet) for the full request flow.
