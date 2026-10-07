---
title: BTDeviceList
description: Render the SDK device rows and connection statuses from DeviceListProvider.
---

# BTDeviceList

`BTDeviceList` renders the current list from `DeviceListProvider` as a FlashList. Each default row shows the translated title and subtitle, a status label, an image, and an Instructions label. Provide `itemProps.onPress` to wire row taps to your instructions screen; the component does not navigate by itself.

Import it from `@ovok/native/bt-device`.

## Basic usage

~~~tsx
import {
  BTDeviceList,
  DeviceListProvider,
} from "@ovok/native/bt-device";

<DeviceListProvider>
  <BTDeviceList
    itemProps={{
      onPress: (item) => openInstructions(item.deviceType),
    }}
  />
</DeviceListProvider>;
~~~

The component owns its data source from the device-list context; you do not pass a `data` prop. It forwards the other FlashList props and accepts an optional custom `renderItem`.

## Props

| Prop | Purpose |
| --- | --- |
| FlashList props | All FlashList props except `data`, with an optional `renderItem` override. |
| `itemProps` | Touchable row props; `onPress(item, index)` is called when a default row is pressed. |
| `testID` | Used as the base for generated row test IDs. |

The default row is composed from the public compound parts on [BTDeviceItem](/native-sdk/components/bt-device/bt-device-item). The app can replace it with `renderItem` when it needs a different interaction or content layout.

For the richer catalog, use [SupportedDevicesCatalogList](/native-sdk/components/ui/supported-devices-catalog-list). For a plain catalog list, see [SupportedDeviceList](/native-sdk/components/bt-device/supported-device-list).
