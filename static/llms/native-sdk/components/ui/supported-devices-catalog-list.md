---
title: SupportedDevicesCatalogList
description: Display the supported-device catalog with connection declarations and measurement metadata.
---

# SupportedDevicesCatalogList

`SupportedDevicesCatalogList` renders the richer SDK device catalog as cards with artwork, manufacturer, measurement types, image credits, and an optional manual link.

Import it from `@ovok/native/ui`.

~~~tsx
import { SupportedDevicesCatalogList } from "@ovok/native/ui";

<SupportedDevicesCatalogList
  onSelect={(device) => {
    if (device.acceptedDevices.length > 0) {
      chooseAcceptedDevices(device.acceptedDevices);
    }
  }}
/>;
~~~

By default the component reads `SUPPORTED_DEVICES`. Each `SupportedDeviceDefinition` includes an ID, display metadata, declared measurement types, optional manual URL, and an `acceptedDevices` array. Some catalog entries have no SDK device declaration. Treat an empty array as display-only and do not pass it as a supported Bluetooth connection.

## Props

| Prop | Purpose |
| --- | --- |
| `devices` | Optional catalog subset; defaults to `SUPPORTED_DEVICES`. |
| `onSelect` | Called with the selected catalog definition. It does not pair or connect. |
| `renderPhoto`, `renderCredit` | Replace the default image or attribution content. |
| `renderMeasurementTypes` | Replace the default measurement summary. |
| `renderManual` | Replace the default manual action for entries that have a manual URL. |
| `renderPairingTips` | Replace the default pairing guidance. |
| `labelForMeasurementType` | Convert a measurement type key to app-facing copy. |
| `theme`, `slots` | Apply the shared UI theme or replace its Button, Card, and Text primitives. |
| `testID` | Set the list identifier and per-device card IDs. |

Use the selected definition's `acceptedDevices` to configure `BTProvider` and keep that provider list stable. For the older static catalog display, see [SupportedDeviceList](/native-sdk/components/bt-device/supported-device-list).

See [supported-device definitions](/native-sdk/components/bt-management/supported-devices) and the [Bluetooth guide](/native-sdk/guide/bluetooth).
