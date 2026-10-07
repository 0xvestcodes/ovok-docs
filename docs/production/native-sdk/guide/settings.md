---
title: Settings lists
description: Build grouped settings screens with the SettingList components
sidebar_position: 24
---

# Settings lists

Use `SettingList` to render grouped settings rows with section headers and custom
items. The SDK handles the list presentation; the app owns setting values, updates,
permissions, and persistence.

```tsx
import { SettingList } from "@ovok/native/setting";

<SettingList
  data={[
    "Account",
    { title: "Language", onPress: openLanguageSettings },
    { title: "Notifications", onPress: openNotifications },
  ]}
/>
```

Wire each row to a real action and reflect the saved value after the update succeeds.
For asynchronous changes, show progress and failure feedback in the screen. Use a
custom item when the setting needs a control such as a switch; do not make the row
look interactive if it has no action.

## References

- [SettingList](/native-sdk/components/setting/setting-list)
- [SettingListItem](/native-sdk/components/setting/setting-list-item)
- [ListHeader](/native-sdk/components/setting/list-header)
- [Setting component index](/native-sdk/components/setting)
